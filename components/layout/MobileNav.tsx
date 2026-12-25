"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";

/**
 * Hamburger trigger + right-side slide-in drawer (Radix Dialog).
 * Radix handles focus trapping, Esc-to-close, scroll-lock, and focus return.
 */
export function MobileNav() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const links = siteConfig.nav.filter((item) => item.href !== "/contact");

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={tA11y("openNav")}
        className="inline-flex h-11 w-11 items-center justify-center text-text lg:hidden"
      >
        <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/30 data-[state=open]:animate-[fadeIn_var(--dur-base)_var(--ease-out)]" />
        <Dialog.Content
          aria-label={tA11y("mobileNav")}
          className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-xs flex-col bg-surface p-6 shadow-[var(--shadow-lg)] focus:outline-none data-[state=open]:animate-[slideInRight_var(--dur-base)_var(--ease-out)]"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-sm font-medium text-text">
              Luca Petrescu
            </Dialog.Title>
            <Dialog.Close
              aria-label={tA11y("closeNav")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-muted transition-colors hover:text-text"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            {tA11y("navDescription")}
          </Dialog.Description>

          {/* Utility row: localized language label + touch switch + theme. */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="text-[0.75rem] uppercase tracking-[0.15em] text-muted">
              {tA11y("localeSwitcher")}
            </span>
            <div className="flex items-center gap-3">
              <LanguageSwitch variant="touch" onSwitch={() => setOpen(false)} />
              <ThemeToggle className="inline-flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-text" />
            </div>
          </div>

          <nav
            className="mt-8 flex flex-1 flex-col gap-1"
            aria-label={tA11y("mobileNav")}
          >
            {links.map((item) => {
              const active = isActive(item.href);
              // "Services" nests under "Gallery" to hint at the desktop dropdown grouping.
              const nested = item.href === "/services";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "inline-flex min-h-11 items-center font-medium transition-colors",
                    nested ? "pl-4 text-base" : "text-lg",
                    active ? "text-text" : "text-muted hover:text-text",
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-sm bg-text text-sm font-medium uppercase tracking-[0.15em] text-bg transition-colors hover:bg-accent-hover"
          >
            {t("contact")}
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
