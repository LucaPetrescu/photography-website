import { CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/siteConfig";

export async function ContactSuccess() {
  const t = await getTranslations("contactSuccess");

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-start gap-4 rounded-sm border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)] bg-accent-subtle p-8"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--color-success)_18%,transparent)] text-success">
        <CheckCircle2 size={26} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <h2 className="font-display text-h2 font-normal">{t("heading")}</h2>
      <p className="max-w-[48ch] text-muted">
        {t.rich("body", {
          email: siteConfig.email,
          mail: (chunks) => (
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent underline underline-offset-2"
            >
              {chunks}
            </a>
          ),
        })}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-transparent bg-accent px-6 py-3 text-body-sm font-medium text-bg transition-[background-color,transform] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:bg-accent-hover active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          {t("sendAnother")}
        </Link>
        <Link
          href="/gallery"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-subtle px-6 py-3 text-body-sm font-medium transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          {t("backToGallery")}
        </Link>
      </div>
    </div>
  );
}
