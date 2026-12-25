import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { localePath } from "@/lib/localePath";
import type { Locale } from "@/i18n/routing";

type BuildMetadataArgs = {
  locale: Locale;
  /** Unlocalized path, e.g. "/about". */
  path: string;
  title: string;
  description: string;
  /** Use the title verbatim (home page) instead of the layout's `%s · brand` template. */
  absoluteTitle?: boolean;
};

/**
 * Per-page localized metadata: title/description, canonical URL, hreflang
 * alternates for every locale, and matching Open Graph / Twitter cards.
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
}: BuildMetadataArgs): Metadata {
  const toUrl = (loc: Locale) =>
    new URL(localePath(loc, path), siteConfig.url).toString();

  const url = toUrl(locale);
  const enUrl = toUrl("en");
  const roUrl = toUrl("ro");
  const fullTitle = absoluteTitle ? title : `${title} · ${siteConfig.brand}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        ro: roUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.brand,
      title: fullTitle,
      description,
      url,
      locale: locale === "ro" ? "ro_RO" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
