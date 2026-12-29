import { routing, type Locale } from "@/i18n/routing";

/**
 * Build the public pathname for a route in a given locale, matching the
 * `localePrefix: "as-needed"` routing config: default locale unprefixed,
 * other locales prefixed (e.g. `/ro/gallery`). Works for paths that include
 * a query string too (e.g. `/contact?sent=1`).
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === routing.defaultLocale) return path;
  if (path === "/" || path === "") return `/${locale}`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}
