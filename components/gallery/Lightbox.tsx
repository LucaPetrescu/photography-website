"use client";

import { useCallback, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import type { Photo } from "@/lib/localImages";
import { categoryLabelFromMap } from "@/lib/folderLabel";

type LightboxProps = {
  photos: Photo[];
  index: number | null;
  /** Album/event name; falls back to the photo's folder label. */
  label?: string;
  onClose: () => void;
  onNavigate: (next: number) => void;
};

export function Lightbox({
  photos,
  index,
  label,
  onClose,
  onNavigate,
}: LightboxProps) {
  const t = useTranslations("lightbox");
  const categoryLabels = useMessages().gallery.categories;
  const open = index !== null;
  const photo = index !== null ? photos[index] : null;
  const seriesLabel = photo
    ? categoryLabelFromMap(photo.folder, categoryLabels)
    : "";
  const albumLabel = label ?? seriesLabel;
  const photoAlt = label
    ? t("photoAltAlbum", { label })
    : t("photoAltSeries", { series: seriesLabel });

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % photos.length);
  }, [index, photos.length, onNavigate]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, goPrev, goNext]);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-[2px] data-[state=open]:animate-[fadeIn_var(--dur-slow)_var(--ease-out)]" />
        <Dialog.Content
          aria-label={t("viewerLabel")}
          aria-roledescription={t("viewerRoleDescription")}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 focus:outline-none"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          tabIndex={-1}
        >
          {photo && index !== null ? (
            <>
              <Dialog.Title className="sr-only">{photoAlt}</Dialog.Title>
              <Dialog.Description className="sr-only">
                {t("viewerDescription", {
                  current: index + 1,
                  total: photos.length,
                })}
              </Dialog.Description>

              <Dialog.Close
                aria-label={t("close")}
                className="fixed right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={22} strokeWidth={2} aria-hidden="true" />
              </Dialog.Close>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={t("previous")}
                    className="fixed left-4 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:left-8"
                  >
                    <ChevronLeft size={24} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={t("next")}
                    className="fixed right-4 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-8"
                  >
                    <ChevronRight
                      size={24}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}

              <figure className="flex max-w-[92vw] flex-col items-center gap-4">
                <Image
                  src={photo.url}
                  alt={photoAlt}
                  width={photo.width}
                  height={photo.height}
                  sizes="92vw"
                  priority
                  className="max-h-[80vh] w-auto rounded-lg object-contain shadow-[var(--shadow-lg)]"
                />
              </figure>

              <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-5 left-1/2 flex max-w-[92vw] -translate-x-1/2 items-center gap-3"
              >
                {albumLabel ? (
                  <span className="truncate font-mono text-mono uppercase tracking-[0.12em] text-white/60">
                    {albumLabel}
                  </span>
                ) : null}
                <span className="h-3 w-px flex-none bg-white/25" />
                <span className="flex-none font-mono text-mono text-white/70">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
              </div>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
