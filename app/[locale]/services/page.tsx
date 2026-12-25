import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/services";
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
    path: "/services",
    title: t("servicesTitle"),
    description: t("servicesDescription"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");

  return (
    <div className="pt-16">
      <Container className="pb-4 pt-12">
        <p className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 max-w-[20ch] font-display text-h1 font-normal">
          {t("heading")}
        </h1>
        <p className="mt-5 max-w-[var(--container-prose)] text-body-lg text-muted">
          {t("intro")}
        </p>
      </Container>

      <Container as="section" className="pb-12 pt-8 md:pb-16">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 100}>
            <ServiceCard service={service} index={i} />
          </Reveal>
        ))}
      </Container>

      <Container className="pb-16 md:pb-24">
        <Reveal className="flex flex-col items-start gap-4 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-body-lg">{t("ctaText")}</p>
          <Button href="/contact" className="h-12 flex-none">
            {t("ctaButton")}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </div>
  );
}
