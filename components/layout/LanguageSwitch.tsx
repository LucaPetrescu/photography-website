"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { localePath } from "@/lib/localePath";
import { cn } from "@/lib/cn";

// Remembers the locale a visitor just switched to, so the live region can
// announce the change once the new messages are active. Module scope survives
// the [locale] segment remount; it resets on a hard page load (no announcement).
let announcedLocale: Locale | null = null;

function announceLocaleSwitch(locale: Locale) {
  announcedLocale = locale;
  // Keep <html lang> and next-intl's locale cookie in sync immediately; the
  // layout also renders lang and the middleware reads the cookie on requests.
  document.documentElement.lang = locale;
  document.cookie = `NEXT_LOCALE=${locale}; path=/; SameSite=Lax`;
}

type LanguageSwitchProps = {
  /** "touch" is the 44px-tall mobile drawer variant (46×34px options). */
  variant?: "desktop" | "touch";
  /** Called after a switch (e.g. close the mobile drawer). */
  onSwitch?: () => void;
  className?: string;
};

/**
 * Compact EN / RO segmented switch — DESIGN.md "Language Switch (EN / RO)".
 * Flips the current page between locales via next-intl (sets the NEXT_LOCALE
 * cookie, updates the URL prefix, preserves the path and scroll position).
 */
export function LanguageSwitch({
  variant = "desktop",
  onSwitch,
  className,
}: LanguageSwitchProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("a11y");
  const [, startTransition] = useTransition();
  const [optimisticLocale, setOptimisticLocale] = useOptimistic(
    locale,
    (_current: Locale, next: Locale) => next,
  );

  const touch = variant === "touch";
  const activeIndex = routing.locales.indexOf(optimisticLocale);

  const handleSwitch = (next: Locale) => {
    if (next === optimisticLocale) return;

    announceLocaleSwitch(next);
    onSwitch?.();

    const search = typeof window === "undefined" ? "" : window.location.search;
    // Build the target URL ourselves (no forcePrefix): English stays
    // unprefixed, Romanian gets /ro, matching localePrefix "as-needed".
    const href = `${localePath(next, pathname)}${search}`;

    startTransition(() => {
      setOptimisticLocale(next);
      router.replace(href, { scroll: false });
    });
  };

  const metrics = touch
    ? { thumbW: 46, thumbH: 34, baseLeft: 5, offset: 48 }
    : { thumbW: 36, thumbH: 22, baseLeft: 3, offset: 36 };
  const translate = activeIndex === 1 ? metrics.offset : 0;
  const centerX = metrics.baseLeft + metrics.thumbW / 2;

  // Ghost bubbles trail behind the thumb: smaller (62 / 40 / 24% of its
  // height), progressively slower and delayed, fading as they stretch out.
  const trails = [
    { ratio: 0.62, duration: 440, delay: 10, opacity: 0.5 },
    { ratio: 0.4, duration: 540, delay: 24, opacity: 0.32 },
    { ratio: 0.24, duration: 640, delay: 44, opacity: 0.18 },
  ] as const;

  return (
    <div
      role="group"
      aria-label={t("localeSwitcher")}
      className={cn(
        "relative inline-flex flex-none items-center rounded-full border border-[color-mix(in_oklab,var(--color-text)_18%,transparent)] bg-[color-mix(in_oklab,var(--color-bg)_42%,transparent)] backdrop-blur-[16px] backdrop-saturate-[130%]",
        touch ? "h-11 w-[106px]" : "h-[30px] w-20",
        className,
      )}
    >
      {/* Bubble trails — hidden under the thumb at rest, peeled out on switch. */}
      {trails.map((trail) => {
        const size = metrics.thumbH * trail.ratio;
        return (
          <span
            key={trail.duration}
            aria-hidden="true"
            className="language-switch-trail pointer-events-none absolute top-1/2 rounded-full"
            style={{
              left: `${centerX - size / 2}px`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: "var(--color-text)",
              opacity: trail.opacity,
              transform: `translate(${translate}px, -50%)`,
              transitionProperty: "transform",
              transitionDuration: `${trail.duration}ms`,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              transitionDelay: `${trail.delay}ms`,
            }}
          />
        );
      })}

      {/* Active thumb — glossy solid bubble, glides between options. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 rounded-full transition-transform duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          touch ? "left-[5px] h-[34px] w-[46px]" : "left-[3px] h-[22px] w-9",
        )}
        style={{
          transform: `translate(${translate}px, -50%)`,
          backgroundColor: "var(--color-text)",
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 44%, rgba(0,0,0,0.03) 56%, rgba(0,0,0,0.16) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 2px rgba(0,0,0,0.18)",
        }}
      />

      <div
        className={cn(
          "relative z-10 grid h-full w-full grid-cols-2",
          touch ? "items-center gap-[2px] px-[5px]" : "p-[3px]",
        )}
      >
        {routing.locales.map((loc) => {
          const active = loc === optimisticLocale;
          return (
            <button
              key={loc}
              type="button"
              lang={loc}
              aria-pressed={active}
              onClick={() => handleSwitch(loc)}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-full font-sans text-[0.75rem] font-medium uppercase leading-none tracking-[0.14em] transition-[color] duration-[160ms] ease-out motion-reduce:transition-none",
                touch ? "h-11" : "h-full",
                active
                  ? "text-bg delay-[160ms]"
                  : "text-muted delay-[0ms] hover:text-text focus-visible:text-text",
              )}
            >
              {loc.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Site-wide polite live region that announces the resulting page language
 * once the switch completes. Render once in the always-mounted header.
 */
export function LanguageSwitchAnnouncement() {
  const locale = useLocale();
  const t = useTranslations("a11y");

  const message =
    announcedLocale === locale
      ? t("localeAnnouncement", { language: t("localeName") })
      : "";

  return (
    <span role="status" aria-live="polite" className="sr-only">
      {message}
    </span>
  );
}
