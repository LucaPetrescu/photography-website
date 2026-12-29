import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { GearSection } from "@/components/gear/GearSection";
import { CameraAnnotationCard } from "@/components/gear/CameraAnnotationCard";
import { Reveal } from "@/components/ui/Reveal";
import { getGearGroups } from "@/lib/gear";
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
    path: "/gear",
    title: t("gearTitle"),
    description: t("gearDescription"),
  });
}

export default async function GearPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);
  const t = await getTranslations("gearPage");
  const groups = getGearGroups();

  return (
    <div className="pt-16">
      <Container as="section" className="pb-4 pt-12">
        <p className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-h1 font-normal">
          {t("heading")}
        </h1>
        <p className="mt-4 max-w-[54ch] text-body-lg text-muted">
          {t("intro")}
        </p>
      </Container>

      <Container className="pb-16 md:pb-24">
        <Reveal>
          <CameraAnnotationCard />
        </Reveal>

        {groups.map((group) => (
          <GearSection key={group.category} group={group} />
        ))}

        <p className="mt-10 max-w-[60ch] border border-border p-5 text-[0.875rem] text-muted">
          <strong className="font-medium text-text">{t("noteTitle")}</strong>{" "}
          {t("noteBody")}
        </p>
      </Container>
    </div>
  );
}
