import { z } from "zod";

/** Minimum time a person plausibly needs to fill the form in. */
export const MIN_FILL_TIME_MS = 2500;

/**
 * One schema for both sides: React Hook Form validates with it in the browser
 * and the API route validates the same shape again on the server.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(254, "Email is too long."),
  subject: z.string().trim().min(3, "Please add a subject.").max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters.")
    .max(4000, "Message is too long (4000 characters maximum)."),
  /** Honeypot: hidden from people, so any value means an automated submission. */
  company: z.string().max(0),
  /** Milliseconds between the form appearing and being submitted. */
  elapsedMs: z.number().int().nonnegative(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Response body of POST /api/contact. */
export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      code: "invalid" | "spam" | "rate_limited" | "not_configured" | "send_failed";
      message: string;
    };
