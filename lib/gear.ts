import type { StaticImageData } from "next/image";
import tamron2470 from "@/public/images/Tamron24-70.png";
import tamron70200 from "@/public/images/Tamron70-200.png";
import nikkor50 from "@/public/images/Nikkor50.png";

export type GearId = "tamron-24-70" | "tamron-70-200" | "nikkor-50";
export type GearCategoryKey = "lenses";
export type GearSpecKey = "focal" | "aperture";

/**
 * Confirmed kit. Each item has a required image and NO outbound link (no
 * affiliate links). Names, descriptions, categories and spec labels live in
 * the translation catalogs under `gearPage`. To add an item: add an entry
 * here, its copy to both catalogs, and a matching image in `public/images/`.
 */
export type GearItem = {
  id: GearId;
  category: GearCategoryKey;
  image: StaticImageData;
  specs: { labelKey: GearSpecKey; value: string }[];
};

export const gearItems: GearItem[] = [
  {
    id: "tamron-24-70",
    category: "lenses",
    image: tamron2470,
    specs: [
      { labelKey: "focal", value: "24-70mm" },
      { labelKey: "aperture", value: "f/2.8" },
    ],
  },
  {
    id: "tamron-70-200",
    category: "lenses",
    image: tamron70200,
    specs: [
      { labelKey: "focal", value: "70-200mm" },
      { labelKey: "aperture", value: "f/2.8" },
    ],
  },
  {
    id: "nikkor-50",
    category: "lenses",
    image: nikkor50,
    specs: [
      { labelKey: "focal", value: "50mm" },
      { labelKey: "aperture", value: "f/1.8" },
    ],
  },
];

export type GearGroup = {
  category: GearCategoryKey;
  items: GearItem[];
};

export function getGearGroups(items: GearItem[] = gearItems): GearGroup[] {
  const order: GearCategoryKey[] = [];
  const map = new Map<GearCategoryKey, GearItem[]>();
  for (const item of items) {
    if (!map.has(item.category)) {
      map.set(item.category, []);
      order.push(item.category);
    }
    map.get(item.category)!.push(item);
  }
  return order.map((category) => ({ category, items: map.get(category)! }));
}
