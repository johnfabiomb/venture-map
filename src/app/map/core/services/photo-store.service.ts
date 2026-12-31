// Client side of the photo server (config/photos.config.ts): shrinks and re-encodes a picked photo on the device (WebP by libwebp
// wasm), uploads it with the person's Supabase access token as bearer, and deletes files again. Used by CommunityService
// (place photos, spots, spot photos, deletes) and UserDataService (profile photo, route "avatar").
// It writes no database rows: the callers register the returned path and proof with their own RPC.
import { Injectable } from '@angular/core';
import { supabase } from '@map/core/config/supabase.config';
import { PHOTOS_URL } from '@map/core/config/photos.config';
import { CommunityError } from '@map/core/models';

/** The photo server's refusals (the same codes as the RPCs) → what the visitor reads. */
export const PHOTO_MESSAGES: Record<string, string> = {
  unauthenticated: 'Sign in to take part.',
  forbidden:       'Only the author can do that.',
  too_many:        "That's a lot for one day. Try again tomorrow.",
  too_big:         'That photo is too big. Try one under 50 MB.',
  invalid_upload:  "This photo couldn't be prepared. Try another one.",
  unsupported:     "This photo format can't be read here. Try a JPG or PNG.",
};
const UPLOAD_FAILED = 'The photo could not be uploaded. Check your connection and try again.';

/** Long edge of an uploaded photo (full screen on a phone), and of its grid thumbnail (sharp at 3x). */
const PHOTO_EDGE = 2048;
const THUMB_EDGE = 640;
/**
 * libwebp quality. Measured on 24 MP iPhone shots: 85 looks like the original at screen size and
 * averages ~430 KB (the 4-7 MB original, 92% lighter); a very busy scene over PHOTO_CEILING is
 * re-encoded at 80. Thumbnails ~30 KB.
 */
const PHOTO_QUALITY = 85;
const PHOTO_QUALITY_BUSY = 80;
const PHOTO_CEILING = 700 * 1024;
const THUMB_QUALITY = 75;
/** Refused before decoding: a 48 MP iPhone photo is well under this, a RAW file or a video is not. */
const MAX_ORIGINAL_BYTES = 50 * 1024 * 1024;

type WebpEncode = (data: ImageData, options: { quality: number; use_sharp_yuv: number }) => Promise<ArrayBuffer>;

/** A photo the server stored: its address, the proof the database checks, and its size. */
export interface UploadedPhoto {
  path: string;
  proof: string;
  width: number;
  height: number;
}

/**
 * Every photo explorers upload (place photos, spots and profile photos) lives in Cloudflare R2
 * behind the photo server, a Worker (cloudflare/place-photos). This is the one door to it:
 * photos are shrunk on the device and sent as the signed-in person, refusals turned into sentences.
 */
@Injectable({ providedIn: 'root' })
export class PhotoStoreService {
  private webpEncode?: Promise<WebpEncode>;

  url(path: string): string {
    return `${PHOTOS_URL}/${path}`;
  }

  /** The grid-sized copy stored beside every photo. */
  thumbUrl(path: string): string {
    return this.url(path.replace(/(\.\w+)$/, '_t$1'));
  }

  /**
   * Shrinks a photo on the device and stores it with its thumbnail. A 5 MB iPhone photo leaves
   * as ~430 KB, so it uploads in seconds on mobile data. The caller registers the returned path
   * with its RPC, and deletes it again if that fails (a file nothing points at is never shown).
   */
  async uploadPhoto(file: File): Promise<UploadedPhoto> {
    if (file.size > MAX_ORIGINAL_BYTES) throw new CommunityError('too_big', PHOTO_MESSAGES['too_big']);
    const image = await this.decode(file);
    const big   = this.resize(image, PHOTO_EDGE);
    const small = this.resize(big, THUMB_EDGE);
    const full  = await this.encode(big, PHOTO_QUALITY, PHOTO_QUALITY_BUSY, PHOTO_CEILING);
    const thumb = await this.encode(small, THUMB_QUALITY);
    [big, small].forEach(c => { c.width = 0; c.height = 0; });  // hand iOS its canvas memory back now
    if (full.ext !== thumb.ext) throw new CommunityError('invalid_upload', PHOTO_MESSAGES['invalid_upload']);

    const form = new FormData();
    form.append('photo', full.blob, `photo.${full.ext}`);
    form.append('thumb', thumb.blob, `thumb.${thumb.ext}`);
    const { path, proof } = (await this.request<{ path: string; proof: string }>('POST', 'photos', form))!;
    return { path, proof, width: full.width, height: full.height };
  }

  // The token is read from the cached session: if it expired offline, the Worker answers an error that surfaces as a generic upload failure.
  // Every non-OK answer without a known code becomes the "check your connection" message, even a real server fault.
  async request<T>(method: 'POST' | 'DELETE', route: string, body?: FormData): Promise<T | null> {
    const token = (await supabase.auth.getSession()).data.session?.access_token;
    if (!token) throw new CommunityError('unauthenticated', PHOTO_MESSAGES['unauthenticated']);
    let res: Response;
    try {
      res = await fetch(this.url(route), { method, body, headers: { authorization: `Bearer ${token}` } });
    } catch {
      throw new CommunityError('upload', UPLOAD_FAILED);
    }
    if (res.status === 204) return null;
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    const code = data['error'];
    if (!res.ok) throw new CommunityError(typeof code === 'string' ? code : 'upload', PHOTO_MESSAGES[code as string] ?? UPLOAD_FAILED);
    return data as T;
  }

  private decode(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new CommunityError('unsupported', PHOTO_MESSAGES['unsupported'])); };
      img.src = url;
    });
  }

  /**
   * Down to `edge` on the long side, halving first while the picture is more than twice
   * the target. One big drawImage skips pixels (Safari ignores imageSmoothingQuality), which
   * broke fine detail into jaggies: SSIM 0.86 one-step vs 0.96 halved on 24 MP iPhone
   * shots in WebKit. Halving also keeps every canvas far under iOS's 16.7 MP limit.
   */
  private resize(src: HTMLImageElement | HTMLCanvasElement, edge: number): HTMLCanvasElement {
    const sw = src instanceof HTMLImageElement ? src.naturalWidth : src.width;
    const sh = src instanceof HTMLImageElement ? src.naturalHeight : src.height;
    const scale = Math.min(1, edge / Math.max(sw, sh));
    const width = Math.round(sw * scale);
    const height = Math.round(sh * scale);
    let from: HTMLImageElement | HTMLCanvasElement = src;
    let w = sw;
    let h = sh;
    while (w / 2 >= width && h / 2 >= height) {
      w = Math.round(w / 2);
      h = Math.round(h / 2);
      const step = this.draw(from, w, h);
      if (from !== src && from instanceof HTMLCanvasElement) { from.width = 0; from.height = 0; }
      from = step;
    }
    const out = this.draw(from, width, height);
    if (from !== src && from instanceof HTMLCanvasElement) { from.width = 0; from.height = 0; }
    return out;
  }

  private draw(src: CanvasImageSource, width: number, height: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext('2d')!;
    g.imageSmoothingQuality = 'high';
    g.drawImage(src, 0, 0, width, height);
    return canvas;
  }

  /**
   * Re-encoded on the device, which also strips the phone's EXIF (GPS of their home, camera
   * serial) before anything leaves it. WebP by libwebp in every browser: Safari cannot encode
   * WebP from a canvas, so every iPhone photo used to leave as a JPEG twice the size. If the
   * encoder cannot load, the browser's own: WebP where it can, else JPEG (Safari answers a
   * WebP request with PNG, so the type is checked).
   */
  private async encode(canvas: HTMLCanvasElement, quality: number, busyQuality = quality, ceiling = Infinity):
      Promise<{ blob: Blob; ext: string; width: number; height: number }> {
    const { width, height } = canvas;
    try {
      const encode = await this.webpEncoder();
      const data = canvas.getContext('2d')!.getImageData(0, 0, width, height);
      let buf = await encode(data, { quality, use_sharp_yuv: 1 });
      if (buf.byteLength > ceiling) buf = await encode(data, { quality: busyQuality, use_sharp_yuv: 1 });
      return { blob: new Blob([buf], { type: 'image/webp' }), ext: 'webp', width, height };
    } catch {
      const toBlob = (type: string, q: number) => new Promise<Blob | null>(r => canvas.toBlob(r, type, q));
      const webp = await toBlob('image/webp', quality / 100);
      if (webp?.type === 'image/webp') return { blob: webp, ext: 'webp', width, height };
      const jpeg = await toBlob('image/jpeg', quality / 100);
      if (!jpeg) throw new CommunityError('unsupported', PHOTO_MESSAGES['unsupported']);
      return { blob: jpeg, ext: 'jpg', width, height };
    }
  }

  /** libwebp as WebAssembly (~115 KB gzipped), fetched on the first upload only; the wasm ships in /wasm. */
  private webpEncoder(): Promise<WebpEncode> {
    this.webpEncode ??= import('@jsquash/webp/encode').then(async m => {
      await m.init({ locateFile: (file: string) => new URL(`wasm/${file}`, document.baseURI).href });
      return m.default as WebpEncode;
    });
    this.webpEncode.catch(() => { this.webpEncode = undefined; });  // a failed fetch may work next time
    return this.webpEncode;
  }
}
