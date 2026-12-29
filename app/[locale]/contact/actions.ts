"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { Resend } from "resend";
import { hasLocale } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/siteConfig";
import { localePath } from "@/lib/localePath";
import { renderIntakeEmail, renderReceiptEmail } from "@/lib/emailTemplates";
import {
  CONTACT_ERROR_KEYS,
  createContactSchema,
  type ContactErrorMessages,
  type ContactFieldErrors,
  type ContactState,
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

function localeFromFormData(formData: FormData): Locale {
  const value = formData.get("locale");
  return typeof value === "string" && hasLocale(routing.locales, value)
    ? value
    : routing.defaultLocale;
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const locale = localeFromFormData(formData);

  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return { ok: true };
  }

  const [tForm, tErrors] = await Promise.all([
    getTranslations({ locale, namespace: "contactForm" }),
    getTranslations({ locale, namespace: "contactForm.errors" }),
  ]);

  const errorMessages = Object.fromEntries(
    CONTACT_ERROR_KEYS.map((key) => [key, tErrors(key)]),
  ) as ContactErrorMessages;
  const schema = createContactSchema(errorMessages);

  const parsed = schema.safeParse({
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

  const [tEmails, messages] = await Promise.all([
    getTranslations({ locale, namespace: "emails" }),
    getMessages({ locale }),
  ]);
  const projectTypeLabel: string =
    messages.contactForm.projectTypes[
      projectType as keyof typeof messages.contactForm.projectTypes
    ] ?? projectType;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      errors: {},
      formError: tForm("submitErrors.notConfigured", {
        email: siteConfig.email,
      }),
      values: submittedValues(formData),
    };
  }

  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  const resend = new Resend(apiKey);

  try {
    const intake = await renderIntakeEmail(
      {
        firstName,
        lastName,
        email,
        phone,
        projectType: projectTypeLabel,
        message,
      },
      locale,
    );

    const { error } = await resend.emails.send({
      from: `${siteConfig.brand} <${from}>`,
      to,
      replyTo: email,
      subject: tEmails("intakeSubject", {
        projectType: projectTypeLabel,
        name: `${firstName} ${lastName}`,
      }),
      html: intake.html,
      text: intake.text,
    });

    if (error) {
      return {
        ok: false,
        errors: {},
        formError: tForm("submitErrors.sendFailed", {
          email: siteConfig.email,
        }),
        values: submittedValues(formData),
      };
    }
  } catch {
    return {
      ok: false,
      errors: {},
      formError: tForm("submitErrors.sendFailed", {
        email: siteConfig.email,
      }),
      values: submittedValues(formData),
    };
  }

  if (!from.endsWith("@resend.dev")) {
    try {
      const receipt = await renderReceiptEmail(
        { projectType: projectTypeLabel, message },
        locale,
      );

      const { error } = await resend.emails.send({
        from: `${siteConfig.brand} <${from}>`,
        to: email,
        replyTo: siteConfig.email,
        subject: tEmails("receiptSubject", { brand: siteConfig.brand }),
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

  redirect(localePath(locale, "/contact?sent=1"));
}
