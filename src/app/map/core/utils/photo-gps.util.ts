/**
 * Where a JPEG was taken, from its EXIF GPS block, or null. Read on the device before the photo
 * is re-encoded (which drops every tag), so a spot can be pinned where its photo was shot.
 * Only JPEG: an iPhone hands browsers a JPEG copy anyway, and most phones' pickers strip the
 * location unless the person allowed it, so this is a head start, never the only way to place a spot.
 */
export async function photoGps(file: File): Promise<{ lat: number; lon: number } | null> {
  try {
    const view = new DataView(await file.slice(0, HEAD_BYTES).arrayBuffer());
    return readJpegGps(view);
  } catch {
    return null;
  }
}

/** EXIF sits in APP1 right after the JPEG start; 256 KB holds it even behind a big embedded preview. */
const HEAD_BYTES = 256 * 1024;

const TAG_GPS_IFD = 0x8825;
const TAG_LAT_REF = 0x0001;
const TAG_LAT = 0x0002;
const TAG_LON_REF = 0x0003;
const TAG_LON = 0x0004;

function readJpegGps(view: DataView): { lat: number; lon: number } | null {
  if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return null;
  let offset = 2;
  while (offset + 4 <= view.byteLength) {
    const marker = view.getUint16(offset);
    const size = view.getUint16(offset + 2);
    if ((marker & 0xff00) !== 0xff00 || size < 2) return null;
    // APP1 "Exif\0\0"
    if (marker === 0xffe1 && offset + 10 <= view.byteLength && view.getUint32(offset + 4) === 0x45786966 && view.getUint16(offset + 8) === 0) {
      return readTiffGps(view, offset + 10);
    }
    if (marker === 0xffda) return null;  // start of the picture data: no EXIF before it
    offset += 2 + size;
  }
  return null;
}

function readTiffGps(view: DataView, tiff: number): { lat: number; lon: number } | null {
  const little = view.getUint16(tiff) === 0x4949;
  const u16 = (at: number) => view.getUint16(at, little);
  const u32 = (at: number) => view.getUint32(at, little);
  const entries = (ifd: number) => {
    const out = new Map<number, number>();
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const at = ifd + 2 + i * 12;
      out.set(u16(at), at);
    }
    return out;
  };

  const ifd0 = entries(tiff + u32(tiff + 4));
  const gpsAt = ifd0.get(TAG_GPS_IFD);
  if (gpsAt === undefined) return null;
  const gps = entries(tiff + u32(gpsAt + 8));

  const ref = (tag: number) => {
    const at = gps.get(tag);
    return at === undefined ? '' : String.fromCharCode(view.getUint8(at + 8));
  };
  const degrees = (tag: number) => {
    const at = gps.get(tag);
    if (at === undefined || u16(at + 2) !== 5 || u32(at + 4) !== 3) return null;  // three RATIONALs
    const data = tiff + u32(at + 8);
    const part = (i: number) => {
      const den = u32(data + i * 8 + 4);
      return den ? u32(data + i * 8) / den : 0;
    };
    return part(0) + part(1) / 60 + part(2) / 3600;
  };

  const lat = degrees(TAG_LAT);
  const lon = degrees(TAG_LON);
  if (lat === null || lon === null || (lat === 0 && lon === 0)) return null;
  return {
    lat: ref(TAG_LAT_REF) === 'S' ? -lat : lat,
    lon: ref(TAG_LON_REF) === 'W' ? -lon : lon,
  };
}
