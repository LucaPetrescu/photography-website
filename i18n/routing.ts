import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ro"],
  defaultLocale: "en",
  // English stays at the existing unprefixed URLs; Romanian lives under /ro.
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
