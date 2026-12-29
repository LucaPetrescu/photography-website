import { listFolders, listPhotos, type Photo } from "./localImages";
import { listEvents } from "./events";

export type GallerySeries = {
  slug: string;
  cover: Photo;
  count: number;
};

/**
 * Gallery index rows. The "events" category is an archive of event folders,
 * so its cover/count come from the event collections rather than from files
 * sitting directly in public/assets/events.
 *
 * Labels are resolved in the page from `gallery.categories` so this module
 * stays locale-agnostic.
 */
export async function listGallerySeries(): Promise<GallerySeries[]> {
  const folders = listFolders().filter((folder) => folder !== "events");
  const [events, photosByFolder] = await Promise.all([
    listEvents(),
    Promise.all(folders.map((folder) => listPhotos(folder))),
  ]);

  const series: GallerySeries[] = [];
  const eventPhotos = events.flatMap((event) => event.photos);
  const eventsCover = eventPhotos[0];

  if (eventsCover) {
    series.push({
      slug: "events",
      cover: eventsCover,
      count: eventPhotos.length,
    });
  }

  folders.forEach((folder, index) => {
    const cover = photosByFolder[index][0];
    if (!cover) return;
    series.push({
      slug: folder,
      cover,
      count: photosByFolder[index].length,
    });
  });

  return series;
}
