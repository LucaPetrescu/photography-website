"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * Overview hero CTAs — two glass pills under the tagline.
 * Spec: DESIGN.md "Hero CTAs (Overview)".
 */

const shell =
  "group relative isolate flex h-[52px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border border-[color-mix(in_oklab,var(--color-text)_16%,transparent)] bg-[color-mix(in_oklab,var(--color-bg)_24%,transparent)] px-6 text-[0.8125rem] font-medium text-text backdrop-blur-[16px] backdrop-saturate-[130%] transition-colors duration-300 active:translate-y-px motion-reduce:transition-none sm:w-auto sm:justify-start";

export function HeroActions() {
  const t = useTranslations("home");

  return (
    <div className="mt-8 flex w-full max-w-[320px] flex-col gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
      <Link
        href="/gallery"
        className={`${shell} hover:bg-[#0a0a0a] hover:text-white`}
      >
        <span className="relative">{t("heroCtaGallery")}</span>
        <span
          aria-hidden="true"
          className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--color-text)_35%,transparent)] transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0a0a0a]"
        >
          <ArrowRight
            size={15}
            strokeWidth={1.75}
            className="transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none"
          />
        </span>
      </Link>

      <Link href="/services" className={`${shell} hover:text-bg`}>
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 origin-left scale-x-0 bg-text transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <span className="relative">{t("heroCtaServices")}</span>
        <ArrowRight
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="relative flex-none transition-transform duration-300 group-hover:translate-x-[3px] motion-reduce:transition-none"
        />
      </Link>
    </div>
  );
}
