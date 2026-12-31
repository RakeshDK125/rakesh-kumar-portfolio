"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import React, { useState } from "react";
import {
  CONTACT_LIMITS,
  contactSubmissionSchema,
} from "@/lib/contact-schema";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactFormClient() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  function updateField(field: keyof FormState, next: string) {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const parsed = contactSubmissionSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setStatus("error");
        setFeedback(
          payload.error ||
            "Unable to send your message right now. Please try again or use direct email."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        payload.message || "Thank you. Your message has been sent successfully."
      );
      setValues(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred while sending your message. Please try again or email directly."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
    >
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        Send a Direct Message
      </h3>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Messages are delivered directly to Rakesh Kumar K.
      </p>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            Full Name
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            maxLength={CONTACT_LIMITS.fullNameMax}
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "error-fullName" : undefined
            }
            placeholder="Your full name"
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
          />
          {fieldErrors.fullName ? (
            <p
              id="error-fullName"
              className="mt-1 text-xs text-red-500"
              role="alert"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            placeholder="you@organization.com"
            className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
          />
          {fieldErrors.email ? (
            <p
              id="error-email"
              className="mt-1 text-xs text-red-500"
              role="alert"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          maxLength={CONTACT_LIMITS.subjectMax}
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
          placeholder="Internship, research collaboration, or role inquiry"
          className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
        />
        {fieldErrors.subject ? (
          <p
            id="error-subject"
            className="mt-1 text-xs text-red-500"
            role="alert"
          >
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={CONTACT_LIMITS.messageMax}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "error-message" : undefined}
          placeholder="Share context about the opportunity, project, or timeline..."
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
        />
        {fieldErrors.message ? (
          <p
            id="error-message"
            className="mt-1 text-xs text-red-500"
            role="alert"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {feedback ? (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
            status === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400"
          }`}
        >
          {status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="mt-5">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-action)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
