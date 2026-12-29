/**
 * Pure string formatting, deliberately kept out of `lib/localImages.ts` so
 * client components can import it without pulling in that module's
 * node:fs/node:path/probe-image-size dependencies into the browser bundle.
 */

/** "people" -> "People", "studio-jobs" -> "Studio Jobs" */
export function folderToLabel(folder: string): string {
  return folder
    .replace(/\/$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Look up a gallery category label from the translated `gallery.categories`
 * map, keyed by the folder's first path segment (e.g. "people" or the
 * "events" segment of "events/Vlad & Ilinca"). Falls back to formatting the
 * folder name so adding a new folder never breaks the UI.
 */
export function categoryLabelFromMap(
  folder: string,
  labels: Record<string, string>,
): string {
  const slug = folder.split("/")[0] ?? folder;
  return labels[slug] ?? folderToLabel(folder);
}
