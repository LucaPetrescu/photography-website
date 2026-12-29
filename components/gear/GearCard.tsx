import Image from "next/image";
import { useMessages } from "next-intl";
import type { GearItem } from "@/lib/gear";

export function GearCard({ item, index }: { item: GearItem; index: number }) {
  const { categories, specLabels, items } = useMessages().gearPage;
  const copy = items[item.id];

  const flip = index % 2 !== 0;
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`flex flex-col border-t border-border md:flex-row ${flip ? "md:flex-row-reverse" : ""}`}
    >
      {/* Image */}
      <div
        className="relative w-full flex-none bg-bg md:w-[55%]"
        style={{ minHeight: "340px" }}
      >
        <Image
          src={item.image}
          alt={copy.name}
          placeholder="blur"
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-8 py-10 md:px-12 md:py-14">
        <div>
          <span
            aria-hidden="true"
            className="block select-none font-display text-index font-light leading-none text-index-number"
          >
            {num}
          </span>
          <p className="mt-5 font-mono text-mono text-muted">
            {categories[item.category]}
          </p>
          <h3 className="mt-1.5 font-display text-h1 font-normal leading-tight">
            {copy.name}
          </h3>
          {copy.description && (
            <p className="mt-5 max-w-[36ch] text-body-sm leading-relaxed text-muted">
              {copy.description}
            </p>
          )}
        </div>

        {item.specs.length > 0 && (
          <dl className="mt-10 border-t border-border pt-5">
            {item.specs.map((spec) => (
              <div
                key={spec.labelKey}
                className="flex justify-between border-b border-border py-2.5 font-mono text-mono"
              >
                <dt className="text-muted">{specLabels[spec.labelKey]}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
