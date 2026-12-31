import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  getContactEmailConfig,
  isContactDeliveryConfigured,
} from "@/lib/contact-config";
import {
  CONTACT_LIMITS,
  contactSubmissionSchema,
} from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (
      Number.isFinite(contentLength) &&
      contentLength > CONTACT_LIMITS.maxRequestBytes
    ) {
      return NextResponse.json(
        { error: "Request payload exceeds the maximum allowed size." },
        { status: 413 }
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request payload." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > CONTACT_LIMITS.maxRequestBytes) {
    return NextResponse.json(
      { error: "Request payload exceeds the maximum allowed size." },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many contact requests. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  const validated = contactSubmissionSchema.safeParse(parsedJson);
  if (!validated.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validated.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (validated.data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission rejected by spam protection." },
      { status: 400 }
    );
  }

  if (!isContactDeliveryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Contact email delivery is not yet configured on this environment. Please use the direct email, phone, or LinkedIn options.",
      },
      { status: 503 }
    );
  }

  const { apiKey, fromEmail, toEmail } = getContactEmailConfig();
  const { fullName, email, subject, message } = validated.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: [
        `New portfolio message from ${fullName} <${email}>`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">New Portfolio Inquiry</h2>
          <p style="margin: 0 0 6px;"><strong>From:</strong> ${escapeHtml(fullName)} (${escapeHtml(email)})</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message at this moment. Please try again or reach out directly via email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Email service encountered an unexpected error. Please try again or email directly.",
      },
      { status: 502 }
    );
  }
}
