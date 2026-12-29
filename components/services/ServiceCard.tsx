import { useMessages } from "next-intl";
import type { Service } from "@/lib/services";

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const copy = useMessages().servicesPage.items[service.id];
  const num = String(index + 1).padStart(2, "0");
  const Icon = service.icon;

  return (
    <div className="flex flex-col border-t border-border px-1 py-10 md:flex-row md:gap-12 md:py-14">
      <div className="flex flex-none items-start gap-4 md:w-[38%]">
        <span
          aria-hidden="true"
          className="select-none font-display text-index font-light leading-none text-index-number"
        >
          {num}
        </span>
        <div className="mt-1.5 flex items-center gap-2.5">
          <Icon
            size={18}
            strokeWidth={1.5}
            className="text-muted"
            aria-hidden="true"
          />
          <h2 className="font-display text-h2 font-normal">{copy.name}</h2>
        </div>
      </div>

      <div className="mt-6 max-w-[52ch] md:mt-0">
        <p className="text-body-lg text-muted">{copy.description}</p>

        {/* Price block — DESIGN.md "Service Pricing" (Option B).
            Always visible at rest, never a hover-only reveal. */}
        <div className="mt-6 w-fit min-w-[180px] rounded-md border border-border bg-surface p-4">
          {copy.priceTag ? (
            <p className="text-eyebrow uppercase text-subtle">
              {copy.priceTag}
            </p>
          ) : null}
          <p className="mt-1.5 font-display text-price font-normal text-text">
            {copy.priceLabel}
          </p>
          {copy.priceMeta ? (
            <p className="mt-1.5 text-body-sm text-muted">{copy.priceMeta}</p>
          ) : null}
        </div>

        <ul className="mt-6 grid gap-2">
          {copy.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2 text-[0.875rem] text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 flex-none bg-muted"
              />
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
