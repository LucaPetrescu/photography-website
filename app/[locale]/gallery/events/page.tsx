import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { listEvents } from "@/lib/events";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoWall } from "@/components/gallery/PhotoWall";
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
    path: "/gallery/events",
    title: t("eventsTitle"),
    description: t("eventsDescription"),
  });
}

function pad(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export default async function EventsPage({ params }: Props) {
  const locale = await localeFromParams(params);
  setRequestLocale(locale);

  const [events, t, tCommon] = await Promise.all([
    listEvents(locale),
    getTranslations("eventsPage"),
    getTranslations("common"),
  ]);

  return (
    <main id="main" className="pt-16">
      <Container className="pb-2 pt-12">
        <p className="text-eyebrow uppercase text-muted">{t("eyebrow")}</p>
        <h1 className="mt-4 font-display text-h1 font-normal">
          {t("heading")}
        </h1>
        <p className="mt-5 max-w-[var(--container-prose)] text-body-lg text-muted">
          {t("intro")}
        </p>
      </Container>

      {events.length > 0 ? (
        <>
          <Container as="section" className="pb-4 pt-10 md:pt-14">
            <div className="flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.15em] text-subtle">
              <span>{t("index")}</span>
              <span>{t("nameDate")}</span>
            </div>

            <ol className="mt-4 border-t border-border">
              {events.map((event, index) => (
                <li key={event.id}>
                  <a
                    href={`#${event.id}`}
                    className="group flex items-center gap-3 border-b border-border py-4 md:gap-5"
                  >
                    <span className="w-6 flex-none font-mono text-mono text-subtle">
                      {pad(index)}
                    </span>
                    <span className="font-display text-[1.0625rem] leading-tight text-text">
                      {event.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-1 min-w-8 flex-1 border-b border-dotted border-border-subtle"
                    />
                    <span className="flex-none font-mono text-mono uppercase tracking-[0.08em] text-muted">
                      {event.dateLabel}
                    </span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="flex-none text-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-text"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </Container>

          {events.map((event, index) => (
            <section
              key={event.id}
              id={event.id}
              className="scroll-mt-24 pt-20 md:pt-28"
            >
              <Container>
                <Reveal className="border-t border-border pt-6 md:pt-8">
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-4 md:gap-6">
                      <span
                        aria-hidden="true"
                        className="select-none font-display text-[clamp(2.5rem,6vw,4rem)] font-light leading-none tracking-[-0.02em] text-index-number"
                      >
                        {pad(index)}
                      </span>
                      <h2 className="flex flex-wrap items-baseline gap-x-2 gap-y-2 pt-1 font-display text-h2 font-normal md:pt-2">
                        <span>{event.name}</span>
                        <span className="text-subtle">@</span>
                        <span className="inline-flex items-center rounded-full border border-border-subtle px-3 py-1 font-mono text-[0.8125rem] font-normal uppercase leading-none tracking-[0.14em] text-muted">
                          {event.dateLabel}
                        </span>
                      </h2>
                    </div>

                    <p className="flex-none font-mono text-mono text-muted md:pt-3">
                      {tCommon("photoCount", { count: event.photos.length })}
                    </p>
                  </div>
                </Reveal>
              </Container>

              <div className="mt-8 md:mt-10">
                <PhotoWall
                  photos={event.photos}
                  label={event.name}
                  layout="event"
                  eagerCount={index === 0 ? 6 : 0}
                />
              </div>
            </section>
          ))}
        </>
      ) : (
        <Container className="pt-12">
          <p className="text-body-lg text-muted">{t("empty")}</p>
        </Container>
      )}

      <Container className="pb-16 pt-20 md:pb-24 md:pt-28">
        <Reveal className="flex flex-col items-start gap-4 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-body-lg">{t("ctaText")}</p>
          <Button href="/contact" className="h-12 flex-none">
            {t("ctaButton")}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </main>
  );
}
