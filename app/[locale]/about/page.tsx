import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { localeFromParams } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

import officeImage from "@/public/images/Luca_Petrescu_Office.jpg";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return buildMetadata({
    locale,
    path: "/about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default async function AboutPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const facts = [
    {
      label: t("facts.basedLabel"),
      value: t("facts.basedValue"),
      caption: t("facts.basedCaption"),
    },
  ];

  const bullets = [
    t("bullets.appointment"),
    t("bullets.invoice"),
    t("bullets.deposit"),
  ];

  return (
    <article className="pt-16">
      <Container className="pb-4 pt-12">
        <p className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 max-w-[18ch] font-display text-h1 font-normal">
          {t("heading")}
        </h1>
        <p className="mt-5 max-w-[var(--container-prose)] text-body-lg text-muted">
          {t("intro")}
        </p>
      </Container>

      <Container as="section" className="pb-16 pt-8 md:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-[96px]">
            <div
              className="relative overflow-hidden rounded-lg bg-surface-muted"
              style={{ aspectRatio: "3 / 4" }}
            >
              <Image
                src={officeImage}
                alt={t("imageAlt")}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="[&_p]:mb-5 [&_p]:max-w-[var(--container-prose)] [&_p]:leading-[1.7]">
              <p className="text-body-lg">{t("p1")}</p>
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>

              <h2 className="mb-4 mt-10 font-display text-h2 font-normal">
                {t("howIWorkHeading")}
              </h2>
              <p>{t("howIWorkP1")}</p>
              <p>{t("howIWorkP2")}</p>
              <ul className="my-6 grid max-w-[var(--container-prose)] gap-2.5">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 flex-none bg-muted"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
              <p>{t("pinterest")}</p>
              <p>{t("unsure")}</p>

              <Link
                href="/contact"
                className="group mt-2 inline-flex items-center gap-2 text-[0.8125rem] text-muted transition-colors hover:text-text"
              >
                {t("cta")}
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-[var(--dur-base)] group-hover:translate-x-0.5"
                />
              </Link>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-border py-8">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="mb-1 block text-eyebrow uppercase tracking-[0.15em] text-muted">
                      {fact.label}
                    </dt>
                    <dd>
                      <span className="block font-display text-[2rem] font-normal leading-none">
                        {fact.value}
                      </span>
                      <span className="mt-1.5 block text-body-sm text-muted">
                        {fact.caption}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
