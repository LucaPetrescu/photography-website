import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { listFolders } from "@/lib/localImages";
import { routing, type Locale } from "@/i18n/routing";
import { localePath } from "@/lib/localePath";

function localizedEntries(
  path: string,
  changeFrequency: "monthly" | "yearly",
  priority: number,
  lastModified: Date,
): MetadataRoute.Sitemap {
  const toUrl = (locale: Locale) =>
    new URL(localePath(locale, path), siteConfig.url).toString();

  const languages = {
    en: toUrl("en"),
    ro: toUrl("ro"),
    "x-default": toUrl("en"),
  };

  return routing.locales.map((locale) => ({
    url: toUrl(locale),
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const navPages = siteConfig.nav.flatMap((item) =>
    localizedEntries(item.href, "monthly", item.href === "/" ? 1 : 0.8, now),
  );

  const categoryPages = listFolders().flatMap((folder) =>
    localizedEntries(`/gallery/${folder}`, "yearly", 0.7, now),
  );

  return [...navPages, ...categoryPages];
}
