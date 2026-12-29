import type { Metadata } from "next";
import Image from "next/image";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { listGallerySeries } from "@/lib/gallery";
import { categoryLabelFromMap } from "@/lib/folderLabel";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { localeFromParams } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildMetadata({
    locale,
    path: "/gallery",
    title: t("galleryTitle"),
    description: t("galleryDescription"),
  });
}

export default async function GalleryPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);

  const [series, messages, t, tCommon] = await Promise.all([
    listGallerySeries(),
    getMessages(),
    getTranslations("gallery"),
    getTranslations("common"),
  ]);
  const categoryLabels: Record<string, string> = messages.gallery.categories;

  return (
    <main id="main" className="pt-16">
      <Container className="pb-4 pt-12">
        <p className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-h1 font-normal">
          {t("heading")}
        </h1>
      </Container>

      <Container className="pb-16 pt-8 md:pb-24">
        <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
          {series.map((s, i) => {
            const label = categoryLabelFromMap(s.slug, categoryLabels);
            return (
              <Reveal as="li" key={s.slug} delay={i * 60}>
                <Link
                  href={`/gallery/${s.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden"
                  aria-label={tCommon("viewSeriesAria", {
                    label,
                    count: s.count,
                  })}
                >
                  <Image
                    src={s.cover.url}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100"
                  />
                  <div className="absolute bottom-6 left-6 opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100">
                    <h2 className="font-display text-h3 font-normal text-white">
                      {label}
                    </h2>
                    <p className="mt-1 text-[0.875rem] text-muted">
                      {tCommon("photoCount", { count: s.count })}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </main>
  );
}
