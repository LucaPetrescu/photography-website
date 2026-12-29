import { z } from "zod";

/**
 * Canonical values submitted by the contact form and validated on the server.
 * Display labels live in the translation catalogs (`contactForm.projectTypes`)
 * so the stored/sent value never depends on the visitor's language.
 */
export const PROJECT_TYPES = [
  "private-session",
  "events",
  "personalized",
  "not-sure",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const CONTACT_ERROR_KEYS = [
  "firstNameRequired",
  "firstNameTooLong",
  "lastNameRequired",
  "lastNameTooLong",
  "emailInvalid",
  "emailTooLong",
  "phoneRequired",
  "phoneTooLong",
  "phoneInvalid",
  "projectTypeRequired",
  "messageTooShort",
  "messageTooLong",
] as const;

export type ContactErrorKey = (typeof CONTACT_ERROR_KEYS)[number];

export type ContactErrorMessages = Record<ContactErrorKey, string>;

export type ContactInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: ProjectType;
  message: string;
};

/**
 * Build the contact schema with localized error messages. Used both on the
 * client (instant field feedback) and in the server action (authoritative).
 */
export function createContactSchema(messages: ContactErrorMessages) {
  return z.object({
    firstName: z
      .string()
      .trim()
      .min(1, messages.firstNameRequired)
      .max(50, messages.firstNameTooLong),
    lastName: z
      .string()
      .trim()
      .min(1, messages.lastNameRequired)
      .max(50, messages.lastNameTooLong),
    email: z.email(messages.emailInvalid).max(254, messages.emailTooLong),
    phone: z
      .string()
      .trim()
      .min(1, messages.phoneRequired)
      .max(20, messages.phoneTooLong)
      .regex(/^\+?[\d\s().-]+$/, messages.phoneInvalid)
      .refine((value) => {
        const digits = value.replace(/\D/g, "").length;
        return digits >= 7 && digits <= 15;
      }, messages.phoneInvalid),
    projectType: z.enum(PROJECT_TYPES, messages.projectTypeRequired),
    message: z
      .string()
      .trim()
      .min(10, messages.messageTooShort)
      .max(5000, messages.messageTooLong),
  });
}

export type ContactValues = Record<keyof ContactInput, string>;

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string[]>>;

export type ContactState =
  | { ok: true }
  | {
      ok: false;
      errors: ContactFieldErrors;
      formError?: string;
      values?: ContactValues;
    };

export const contactInitialState: ContactState = {
  ok: false,
  errors: {},
};
