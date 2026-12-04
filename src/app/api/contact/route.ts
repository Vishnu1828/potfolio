import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getEmailConfig } from "@/features/contact/config";
import { isRateLimited } from "@/features/contact/rateLimit";
import { contactSchema, MIN_FILL_TIME_MS, type ContactResponse } from "@/features/contact/schema";

function respond(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return respond({ ok: false, code: "invalid", message: "The request could not be read." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    // A filled honeypot means an automated submission.
    const honeypot = (payload as { company?: unknown } | null)?.company;
    const isSpam = typeof honeypot === "string" && honeypot.length > 0;
    return isSpam
      ? respond({ ok: false, code: "spam", message: "This submission was rejected." }, 400)
      : respond({ ok: false, code: "invalid", message: "Please check the form fields and try again." }, 400);
  }

  const { name, email, subject, message, elapsedMs } = parsed.data;

  if (elapsedMs < MIN_FILL_TIME_MS) {
    return respond(
      { ok: false, code: "spam", message: "That was very fast. Please wait a moment and send again." },
      400,
    );
  }

  if (isRateLimited(clientKey(request))) {
    return respond(
      { ok: false, code: "rate_limited", message: "Too many messages from this connection. Please try again later." },
      429,
    );
  }

  const config = getEmailConfig();
  if (!config) {
    return respond(
      { ok: false, code: "not_configured", message: "Message delivery is not configured on this site yet." },
      503,
    );
  }

  try {
    const resend = new Resend(config.apiKey);
    const { error } = await resend.emails.send({
      from: config.from,
      to: config.to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("Contact email failed:", error.name, error.message);
      return respond({ ok: false, code: "send_failed", message: "The message could not be sent." }, 502);
    }
  } catch (error) {
    console.error("Contact email failed:", error);
    return respond({ ok: false, code: "send_failed", message: "The message could not be sent." }, 502);
  }

  return respond({ ok: true }, 200);
}
