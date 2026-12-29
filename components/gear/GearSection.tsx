import { useMessages } from "next-intl";
import type { GearGroup } from "@/lib/gear";
import { GearCard } from "@/components/gear/GearCard";
import { Reveal } from "@/components/ui/Reveal";

export function GearSection({ group }: { group: GearGroup }) {
  const { categories } = useMessages().gearPage;
  const label = categories[group.category];
  const headingId = `gear-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={headingId}>
      <Reveal>
        <h2
          id={headingId}
          className="mb-6 border-t border-border pt-8 font-display text-h2 font-normal"
        >
          {label}
        </h2>
      </Reveal>
      <div>
        {group.items.map((item, i) => (
          <Reveal key={item.id} delay={i * 150} className="reveal-fly">
            <GearCard item={item} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
