import fs from "node:fs";
import path from "node:path";
import { listImageFiles, listPhotos, type Photo } from "./localImages";
import { readExifCaptureDate } from "./exifDate";

const EVENTS_ROOT = path.join(process.cwd(), "public", "assets", "events");
const EVENT_FOLDER_PREFIX = "events";

/**
 * Curated archive order. Folders not listed here fall in after these,
 * alphabetically, so adding an event folder never breaks the page.
 */
const EVENT_ORDER = [
  "ITP Flow",
  "Vlad & Ilinca",
  "Digital Series April",
  "Digital Series November",
] as const;

export type EventCollection = {
  /** Verbatim folder name — the Verbatim Name Rule. */
  name: string;
  /** URL-safe anchor for the in-page index. */
  id: string;
  year: number | null;
  monthIndex: number | null;
  /** "MAY 2025" when EXIF gives a month, otherwise "2025" / "MAY". */
  dateLabel: string;
  photos: Photo[];
};

function listEventFolders(): string[] {
  if (!fs.existsSync(EVENTS_ROOT)) return [];

  const folders = fs
    .readdirSync(EVENTS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const rank = new Map<string, number>(
    EVENT_ORDER.map((name, index) => [name, index]),
  );

  return folders.sort((a, b) => {
    const aRank = rank.get(a) ?? Number.MAX_SAFE_INTEGER;
    const bRank = rank.get(b) ?? Number.MAX_SAFE_INTEGER;
    return aRank === bRank ? a.localeCompare(b) : aRank - bRank;
  });
}

function idFromName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "event"
  );
}

/** Earliest EXIF capture date in the folder — the source of month and year. */
function earliestCapture(
  eventName: string,
): { year: number; monthIndex: number } | null {
  const folder = `${EVENT_FOLDER_PREFIX}/${eventName}`;
  let files: string[];
  try {
    files = listImageFiles(folder);
  } catch {
    return null;
  }

  let earliest: Date | null = null;
  for (const file of files) {
    const date = readExifCaptureDate(path.join(EVENTS_ROOT, eventName, file));
    if (date && (!earliest || date < earliest)) earliest = date;
  }

  return earliest
    ? { year: earliest.getFullYear(), monthIndex: earliest.getMonth() }
    : null;
}

/** Month abbreviation in the active locale, uppercased ("MAY" / "MAI"). */
function monthLabel(locale: string, monthIndex: number): string {
  return new Intl.DateTimeFormat(locale, { month: "short" })
    .format(new Date(2020, monthIndex, 1))
    .replace(/\.$/, "")
    .toUpperCase();
}

function dateLabel(
  locale: string,
  year: number | null,
  monthIndex: number | null,
): string {
  const month = monthIndex !== null ? monthLabel(locale, monthIndex) : null;
  if (month && year !== null) return `${month} ${year}`;
  if (year !== null) return `${year}`;
  if (month) return month;
  return "—";
}

export async function listEvents(
  locale: string = "en",
): Promise<EventCollection[]> {
  const folders = listEventFolders();

  return Promise.all(
    folders.map(async (name) => {
      const capture = earliestCapture(name);
      const year = capture?.year ?? null;
      const monthIndex = capture?.monthIndex ?? null;
      const photos = await listPhotos(`${EVENT_FOLDER_PREFIX}/${name}`);

      return {
        name,
        id: idFromName(name),
        year,
        monthIndex,
        dateLabel: dateLabel(locale, year, monthIndex),
        photos,
      } satisfies EventCollection;
    }),
  );
}
