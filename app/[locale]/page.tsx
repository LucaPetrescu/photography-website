import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { listGallerySeries } from "@/lib/gallery";
import { categoryLabelFromMap } from "@/lib/folderLabel";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/layout/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { localeFromParams } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

import heroImage from "@/public/images/Luca_Petrescu.jpg";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildMetadata({
    locale,
    path: "/",
    title: t("siteTitle"),
    description: t("description"),
    absoluteTitle: true,
  });
}

export default async function OverviewPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);

  const [projects, messages, t, tCommon] = await Promise.all([
    listGallerySeries(),
    getMessages(),
    getTranslations("home"),
    getTranslations("common"),
  ]);
  const categoryLabels = messages.gallery.categories;

  return (
    <main id="main">
      <Hero
        image={heroImage}
        imageAlt={t("heroImageAlt")}
        eyebrow={t("heroEyebrow")}
        headline="Luca Petrescu"
        lead={t("heroLead")}
      />

      {/* Centered text block — introduces the work, sits directly on the void. */}
      <Container className="py-24 md:py-32">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <h2 className="font-display text-h1 font-normal text-text">
            {t("aboutHeading")}
          </h2>
          <p className="mt-6 text-body-lg text-muted">{t("aboutBody")}</p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-[0.875rem] text-text transition-opacity hover:opacity-70"
          >
            {t("learnMore")}
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </Container>

      {/* Featured projects — full-bleed 2-column grid, hover reveals title + count. */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {projects.map((project) => {
          const label = categoryLabelFromMap(project.slug, categoryLabels);
          return (
            <Reveal key={project.slug} className="group">
              <Link
                href={`/gallery/${project.slug}`}
                className="relative block aspect-[3/2] w-full overflow-hidden rounded-lg"
                aria-label={tCommon("viewSeriesAria", {
                  label,
                  count: project.count,
                })}
              >
                <Image
                  src={project.cover.url}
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
                  <p className="font-display text-h3 font-normal text-white">
                    {label}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-muted">
                    {tCommon("photoCount", { count: project.count })}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Container className="py-16 text-center md:py-24">
        <Link
          href="/gallery"
          className="group inline-flex items-center gap-2 text-[0.875rem] text-text transition-opacity hover:opacity-70"
        >
          {t("viewAll")}
          <ArrowRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </Container>
    </main>
  );
}
