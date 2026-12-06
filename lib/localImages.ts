import fs from "node:fs";
import path from "node:path";
import probe from "probe-image-size";

export { folderToLabel } from "./folderLabel";

const ASSETS_ROOT = path.join(process.cwd(), "public", "assets");
const IMAGE_EXTENSION_PATTERN = /\.(jpe?g|png|webp|avif|gif)$/i;

// EXIF orientations 5-8 are rotated 90°/270° — browsers auto-rotate on
// display, so the rendered aspect ratio has width/height swapped.
const ROTATED_ORIENTATIONS = new Set([5, 6, 7, 8]);
const FALLBACK_ASPECT = { width: 3, height: 2 };

export type Photo = {
  photoId: number;
  url: string;
  width: number;
  height: number;
  /** The public/assets folder this photo came from — used for category-aware alt text. */
  folder: string;
};

/** Collection folders under public/assets — each one is a gallery category. */
export function listFolders(): string[] {
  return fs
    .readdirSync(ASSETS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function listImageFiles(folder: string): string[] {
  return fs
    .readdirSync(path.join(ASSETS_ROOT, folder))
    .filter((file) => IMAGE_EXTENSION_PATTERN.test(file))
    .sort();
}

function toPhoto(folder: string, file: string, photoId: number): Photo {
  // Encode each path segment. Folder names may contain spaces or "&", and
  // next/image single-encodes `src` again for the optimizer — leaving "&"
  // literal makes the optimizer reject the request.
  const encodedFolder = folder
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  const url = `/assets/${encodedFolder}/${encodeURIComponent(file)}`;

  try {
    const info = probe.sync(
      fs.readFileSync(path.join(ASSETS_ROOT, folder, file)),
    );
    if (!info) return { photoId, url, folder, ...FALLBACK_ASPECT };
    const rotated = ROTATED_ORIENTATIONS.has(info.orientation ?? 1);
    return {
      photoId,
      url,
      folder,
      width: rotated ? info.height : info.width,
      height: rotated ? info.width : info.height,
    };
  } catch {
    return { photoId, url, folder, ...FALLBACK_ASPECT };
  }
}

export async function listPhotos(folder: string): Promise<Photo[]> {
  return listImageFiles(folder).map((file, index) =>
    toPhoto(folder, file, index + 1),
  );
}
