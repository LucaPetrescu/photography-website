import { z } from "zod";

export const PROJECT_TYPES = [
  "Private Session",
  "Events",
  "Personalized Offer",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Please make sure you enter a valid name.")
    .max(50, "That name is a little too long."),
  email: z
    .email("Please enter a valid email address.")
    .max(254, "That email address is a little too long."),
  projectType: z.enum(PROJECT_TYPES, "Please choose what this is about."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a short message so I know how to help.")
    .max(5000, "That message is a little too long."),
});

export type ContactInput = z.infer<typeof contactSchema>;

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
