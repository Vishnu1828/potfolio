"use client";

import { useId, useState, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/components/ui/button";
import { contactSchema, type ContactInput, type ContactResponse } from "./schema";

interface ContactFormProps {
  /** Whether the server has email delivery configured. */
  deliveryConfigured: boolean;
  /** Direct email address to offer as an alternative, if one is public. */
  fallbackEmail: string | null;
}

type Status =
  | { kind: "idle" }
  | { kind: "success" }
  | { kind: "error"; message: string; offerEmail: boolean };

const fieldClass =
  "peer w-full border-[3px] border-line-strong bg-bg px-4 py-3 text-[0.9375rem] font-semibold text-fg placeholder:text-muted/60 transition-colors duration-200 hover:border-muted focus:border-accent focus:outline-none aria-invalid:border-[#ff8a8a]";

export function ContactForm({ deliveryConfigured, fallbackEmail }: ContactFormProps) {
  const id = useId();
  /** Event timestamp of the first interaction, used for the time-to-fill spam check. */
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", company: "", elapsedMs: 0 },
  });

  async function onSubmit(values: ContactInput, event?: BaseSyntheticEvent) {
    setStatus({ kind: "idle" });
    const elapsedMs = startedAt === null || !event ? 0 : Math.max(0, Math.round(event.timeStamp - startedAt));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs }),
      });
      const result = (await response.json()) as ContactResponse;

      if (response.ok && result.ok) {
        reset();
        setStartedAt(null);
        setStatus({ kind: "success" });
        return;
      }

      setStatus({
        kind: "error",
        message: result.ok ? "The message could not be sent." : result.message,
        offerEmail: !result.ok && (result.code === "not_configured" || result.code === "send_failed"),
      });
    } catch {
      setStatus({
        kind: "error",
        message: "The message could not be sent. Please check your connection and try again.",
        offerEmail: true,
      });
    }
  }

  const fields = [
    { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com" },
    { name: "subject", label: "Subject", type: "text", autoComplete: "off", placeholder: "What is this about?" },
  ] as const;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={(event) => {
        if (startedAt === null) setStartedAt(event.timeStamp);
      }}
      noValidate
      className="space-y-5"
    >
      {!deliveryConfigured ? (
        <p className="flex gap-3 border-l-[5px] border-accent bg-bg p-4 text-sm leading-relaxed font-semibold text-muted">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
          <span>
            Message delivery is not configured on this site yet, so this form cannot send.
            {fallbackEmail ? (
              <>
                {" "}
                Please email{" "}
                <a href={`mailto:${fallbackEmail}`} className="text-fg underline underline-offset-4">
                  {fallbackEmail}
                </a>{" "}
                instead.
              </>
            ) : null}
          </span>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const error = errors[field.name]?.message;
          return (
            <div key={field.name} className={field.name === "subject" ? "sm:col-span-2" : undefined}>
              <label htmlFor={`${id}-${field.name}`} className="label-mono mb-2 block text-[0.6875rem] text-muted">
                {field.label}
              </label>
              <input
                id={`${id}-${field.name}`}
                type={field.type}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-${field.name}-error` : undefined}
                className={fieldClass}
                {...register(field.name)}
              />
              {error ? (
                <p id={`${id}-${field.name}-error`} className="mt-1.5 text-sm text-[#ff8a8a]">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="label-mono mb-2 block text-[0.6875rem] text-muted">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          rows={6}
          placeholder="Tell me about the role or project."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn(fieldClass, "resize-y")}
          {...register("message")}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} className="mt-1.5 text-sm text-[#ff8a8a]">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: off screen, skipped by keyboard and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={isSubmitting || !deliveryConfigured}
          className={buttonStyles({ variant: "primary", size: "lg" })}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>

        <div aria-live="polite" className="min-h-6 flex-1 text-sm">
          <AnimatePresence mode="wait">
            {status.kind === "success" ? (
              <motion.p
                key="success"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-accent-text"
              >
                <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
                Message sent. Thank you, I will reply by email.
              </motion.p>
            ) : null}
            {status.kind === "error" ? (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-2 text-[#ff8a8a]"
              >
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {status.message}
                  {status.offerEmail && fallbackEmail ? (
                    <>
                      {" "}
                      You can email{" "}
                      <a href={`mailto:${fallbackEmail}`} className="underline underline-offset-4">
                        {fallbackEmail}
                      </a>{" "}
                      directly.
                    </>
                  ) : null}
                </span>
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
