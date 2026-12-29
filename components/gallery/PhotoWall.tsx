"use client";

import { useState } from "react";
import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import type { Photo } from "@/lib/localImages";
import { categoryLabelFromMap } from "@/lib/folderLabel";
import { Lightbox } from "./Lightbox";

const ease = "cubic-bezier(0.16,1,0.3,1)";

// Above-the-fold tiles load eagerly and get fetch priority; the rest wait
// for next/image's built-in lazy-load threshold so requests don't all fire at once.
const DEFAULT_EAGER_COUNT = 6;

type PhotoWallProps = {
  photos: Photo[];
  /** Album/event name for alt text and the lightbox caption. */
  label?: string;
  /** Event walls stay at two/three columns; category walls add a fourth. */
  layout?: "default" | "event";
  eagerCount?: number;
};

export function PhotoWall({
  photos,
  label,
  layout = "default",
  eagerCount = DEFAULT_EAGER_COUNT,
}: PhotoWallProps) {
  const t = useTranslations("lightbox");
  const categoryLabels = useMessages().gallery.categories;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div
        className={
          layout === "event"
            ? "columns-2 md:columns-3"
            : "columns-2 md:columns-3 lg:columns-4"
        }
        style={{ columnGap: "12px" }}
      >
        {photos.map((photo, idx) => {
          const seriesLabel = categoryLabelFromMap(
            photo.folder,
            categoryLabels,
          );
          const alt = label
            ? t("photoAltAlbum", { label })
            : t("photoAltSeries", { series: seriesLabel });
          return (
            <button
              key={photo.url}
              type="button"
              onClick={() => setOpenIndex(idx)}
              aria-label={alt}
              className="group block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--color-focus)]"
              style={{
                breakInside: "avoid",
                display: "block",
                marginBottom: "12px",
                animation: `fadeInUp 700ms ${ease} ${Math.min(idx * 50, 400)}ms both`,
              }}
            >
              <Image
                src={photo.url}
                alt={alt}
                width={photo.width}
                height={photo.height}
                sizes={
                  layout === "event"
                    ? "(min-width: 768px) 33vw, 50vw"
                    : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                }
                priority={idx < eagerCount}
                loading={idx < eagerCount ? "eager" : "lazy"}
                style={{ width: "100%", height: "auto", display: "block" }}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          );
        })}
      </div>

      <Lightbox
        photos={photos}
        index={openIndex}
        label={label}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </>
  );
}
