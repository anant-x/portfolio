"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";

import { siteConfig } from "@/data/portfolio";
import type { ContactFormState } from "@/lib/contact-form-state";
import {
  contactInputFromFormData,
  contactSchema,
  type ContactInput,
} from "@/lib/validation/contact";

const minimumCompletionTime = 3_000;
const maximumCompletionTime = 24 * 60 * 60 * 1_000;

function buildMailto(
  input: Pick<ContactInput, "name" | "email" | "subject" | "message">,
) {
  const body = `Hi Anant,\n\n${input.message}\n\nFrom: ${input.name} (${input.email})`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(input.subject)}&body=${encodeURIComponent(body)}`;
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

function deliveryError(input: ContactInput): ContactFormState {
  return {
    status: "delivery-error",
    message:
      "Your message could not be delivered right now. Nothing was lost—continue in your email app or try again shortly.",
    mailtoHref: buildMailto(input),
  };
}

export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const rawInput = contactInputFromFormData(formData);

  if (rawInput.website) {
    return {
      status: "success",
      message: "Message delivered. Thank you for getting in touch.",
    };
  }

  const parsed = contactSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fields = parsed.error.flatten().fieldErrors;
    return {
      status: "field-error",
      message: "Please review the highlighted fields.",
      errors: {
        name: fields.name,
        email: fields.email,
        subject: fields.subject,
        message: fields.message,
      },
    };
  }

  const elapsed = Date.now() - parsed.data.formStartedAt;
  if (elapsed < minimumCompletionTime || elapsed > maximumCompletionTime) {
    return {
      status: "field-error",
      message:
        "Please refresh the page and take a moment before sending the form.",
    };
  }

  if (
    process.env.CONTACT_EMAIL_TEST_MODE === "1" &&
    process.env.NODE_ENV !== "production"
  ) {
    if (parsed.data.subject === "[Test] Delivery failure")
      return deliveryError(parsed.data);
    return {
      status: "success",
      message: "Message delivered. Thank you for getting in touch.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !toEmail || !fromEmail) {
    return {
      status: "fallback",
      message:
        "Direct delivery is not configured yet. Your message is ready to continue in your email app.",
      mailtoHref: buildMailto(parsed.data),
    };
  }

  const submittedAt = new Date().toISOString();
  const requestHeaders = await headers();
  const origin =
    parsed.data.origin || requestHeaders.get("referer") || siteConfig.url;
  const plainText = [
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    `Subject: ${parsed.data.subject}`,
    `Submitted: ${submittedAt}`,
    `Origin: ${origin}`,
    "",
    parsed.data.message,
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827"><h1 style="font-size:20px">New portfolio message</h1><p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}<br><strong>Email:</strong> ${escapeHtml(parsed.data.email)}<br><strong>Subject:</strong> ${escapeHtml(parsed.data.subject)}<br><strong>Submitted:</strong> ${escapeHtml(submittedAt)}<br><strong>Origin:</strong> ${escapeHtml(origin)}</p><hr style="border:0;border-top:1px solid #e5e7eb"><p style="white-space:pre-wrap">${escapeHtml(parsed.data.message)}</p></div>`;
  const idempotencyKey = createHash("sha256")
    .update(
      `${parsed.data.email}|${parsed.data.subject}|${parsed.data.message}|${Math.floor(parsed.data.formStartedAt / 60_000)}`,
    )
    .digest("hex")
    .slice(0, 32);

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send(
      {
        from: fromEmail,
        to: toEmail,
        replyTo: parsed.data.email,
        subject: `[Portfolio] ${parsed.data.subject}`,
        text: plainText,
        html,
      },
      { headers: { "Idempotency-Key": `portfolio-${idempotencyKey}` } },
    );
    if (error) {
      console.error("Resend contact delivery failed", {
        error,
        submittedAt,
        origin,
      });
      return deliveryError(parsed.data);
    }
    return {
      status: "success",
      message: "Message delivered. Thank you for getting in touch.",
    };
  } catch (error) {
    console.error("Unexpected contact delivery failure", {
      error,
      submittedAt,
      origin,
    });
    return deliveryError(parsed.data);
  }
}
