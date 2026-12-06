import fs from "node:fs";

/**
 * Minimal EXIF reader for the one field the site needs: the capture date.
 * Runs at build time only; keeps the project free of an image-metadata
 * dependency. Returns null when the file has no readable DateTimeOriginal /
 * DateTime tag so callers can fall back to folder-derived metadata.
 */

function readU16(buf: Buffer, offset: number, littleEndian: boolean): number {
  return littleEndian ? buf.readUInt16LE(offset) : buf.readUInt16BE(offset);
}

function readU32(buf: Buffer, offset: number, littleEndian: boolean): number {
  return littleEndian ? buf.readUInt32LE(offset) : buf.readUInt32BE(offset);
}

/** Offset of the TIFF header inside the APP1 segment, or -1. */
function findTiffStart(buf: Buffer): number {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return -1;

  let offset = 2;
  while (offset + 4 <= buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = buf[offset + 1];
    // Standalone markers carry no length field.
    if (
      marker === 0xd8 ||
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd7)
    ) {
      offset += 2;
      continue;
    }
    if (marker === 0xda) return -1; // Start of scan: no EXIF beyond this point.

    const size = buf.readUInt16BE(offset + 2);
    if (size < 2) return -1;

    if (
      marker === 0xe1 &&
      buf.subarray(offset + 4, offset + 10).toString("ascii") === "Exif\0\0"
    ) {
      return offset + 10;
    }

    offset += 2 + size;
  }

  return -1;
}

function readIfdAscii(
  buf: Buffer,
  tiff: number,
  ifd: number,
  littleEndian: boolean,
  tag: number,
): string | null {
  if (ifd + 2 > buf.length) return null;

  const count = readU16(buf, ifd, littleEndian);
  for (let i = 0; i < count; i++) {
    const entry = ifd + 2 + i * 12;
    if (entry + 12 > buf.length) break;
    if (readU16(buf, entry, littleEndian) !== tag) continue;

    const type = readU16(buf, entry + 2, littleEndian);
    const length = readU32(buf, entry + 4, littleEndian);
    if (type !== 2 || length === 0 || length > 64) return null;

    const valueOffset =
      length <= 4 ? entry + 8 : tiff + readU32(buf, entry + 8, littleEndian);
    if (valueOffset + length > buf.length) return null;

    const slice = buf.subarray(valueOffset, valueOffset + length);
    const nul = slice.indexOf(0);
    return slice
      .subarray(0, nul === -1 ? slice.length : nul)
      .toString("ascii")
      .trim();
  }

  return null;
}

function parseExifDate(value: string): Date | null {
  const match = value.match(
    /^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/,
  );
  if (!match) return null;

  const [, year, month, day, hour, minute, second] = match.map(Number);
  const date = new Date(year, month - 1, day, hour, minute, second);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function readExifCaptureDate(filePath: string): Date | null {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(filePath);
  } catch {
    return null;
  }

  const tiff = findTiffStart(buf);
  if (tiff < 0 || tiff + 8 > buf.length) return null;

  const byteOrder = buf.subarray(tiff, tiff + 2).toString("ascii");
  if (byteOrder !== "II" && byteOrder !== "MM") return null;

  const littleEndian = byteOrder === "II";
  if (readU16(buf, tiff + 2, littleEndian) !== 42) return null;

  const ifd0 = tiff + readU32(buf, tiff + 4, littleEndian);
  if (ifd0 + 2 > buf.length) return null;

  let exifIfd: number | null = null;
  const ifd0Count = readU16(buf, ifd0, littleEndian);
  for (let i = 0; i < ifd0Count; i++) {
    const entry = ifd0 + 2 + i * 12;
    if (entry + 12 > buf.length) break;
    if (readU16(buf, entry, littleEndian) === 0x8769) {
      exifIfd = tiff + readU32(buf, entry + 8, littleEndian);
      break;
    }
  }

  const original =
    exifIfd !== null
      ? readIfdAscii(buf, tiff, exifIfd, littleEndian, 0x9003)
      : null;
  const fallback = readIfdAscii(buf, tiff, ifd0, littleEndian, 0x0132);
  const raw = original ?? fallback;

  return raw ? parseExifDate(raw) : null;
}
