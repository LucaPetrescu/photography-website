"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { Resend } from "resend";
import { siteConfig } from "@/lib/siteConfig";
import { renderIntakeEmail, renderReceiptEmail } from "@/lib/emailTemplates";
import {
  contactSchema,
  type ContactState,
  type ContactFieldErrors,
  type ContactValues,
} from "@/lib/validation";

function submittedValues(formData: FormData): ContactValues {
  const read = (key: keyof ContactValues) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  return {
    firstName: read("firstName"),
    lastName: read("lastName"),
    email: read("email"),
    phone: read("phone"),
    projectType: read("projectType"),
    message: read("message"),
  };
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return { ok: true };
  }

  const parsed = contactSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    projectType: formData.get("projectType"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    return {
      ok: false,
      errors: flat.fieldErrors as ContactFieldErrors,
      values: submittedValues(formData),
    };
  }

  const { firstName, lastName, email, phone, projectType, message } =
    parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      errors: {},
      formError: `Email isn't configured yet. Please reach me directly at ${siteConfig.email}.`,
      values: submittedValues(formData),
    };
  }

  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  const resend = new Resend(apiKey);

  try {
    const intake = renderIntakeEmail({
      firstName,
      lastName,
      email,
      phone,
      projectType,
      message,
    });

    const { error } = await resend.emails.send({
      from: `${siteConfig.brand} <${from}>`,
      to,
      replyTo: email,
      subject: `[Portfolio] ${projectType} — ${firstName} ${lastName}`,
      html: intake.html,
      text: intake.text,
    });

    if (error) {
      return {
        ok: false,
        errors: {},
        formError: `Something went wrong sending your message. Please email me directly at ${siteConfig.email}.`,
        values: submittedValues(formData),
      };
    }
  } catch {
    return {
      ok: false,
      errors: {},
      formError: `Something went wrong sending your message. Please email me directly at ${siteConfig.email}.`,
      values: submittedValues(formData),
    };
  }

  if (!from.endsWith("@resend.dev")) {
    try {
      const receipt = renderReceiptEmail({ projectType, message });

      const { error } = await resend.emails.send({
        from: `${siteConfig.brand} <${from}>`,
        to: email,
        replyTo: siteConfig.email,
        subject: `Got your message — ${siteConfig.brand}`,
        html: receipt.html,
        text: receipt.text,
      });

      if (error) {
        console.warn(`Client confirmation failed: ${error.message}`);
      }
    } catch (cause) {
      console.warn("Client confirmation failed:", cause);
    }
  } else {
    console.warn(
      "Client confirmation skipped: CONTACT_FROM_EMAIL uses Resend's test sender. Verify a domain to enable it.",
    );
  }

  redirect("/contact?sent=1");
}
