/**
 * Malta Map · every photo explorers upload, on Cloudflare R2: place photos and profile photos.
 *
 *   GET    /{uid}/{day}-{id}.webp          a place photo (and `_t` thumbnail), public and cached for a year
 *   POST   /photos                         signed-in upload: `photo` + `thumb` (multipart), returns { path, proof }
 *   DELETE /{uid}/{day}-{id}.webp          the author or an admin, once the place photo or spot is gone from the map database
 *   GET    /avatars/{uid}/{day}-{id}.webp  a profile photo, public and cached for a year
 *   POST   /avatar                         signed-in profile photo: `photo` (multipart), returns { url };
 *                                          it replaces the person's previous one
 *
 * The map database never sees R2, so an upload comes back with `proof`: an HMAC of the path under
 * PROOF_SECRET, the same key Vault holds as `place_photo_proof`. add_place_photo() only registers a
 * path with a valid proof, so nobody earns photo XP for a file that was never stored.
 *
 * Who is asking is answered by the map project itself (/auth/v1/user with the caller's token), so the
 * Worker holds no Supabase secret; the publishable key is public.
 */

interface R2HTTPMetadata { contentType?: string; cacheControl?: string }
interface R2Object { key: string; size: number; httpEtag: string; httpMetadata?: R2HTTPMetadata }
interface R2ObjectBody extends R2Object { body: ReadableStream }
interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  head(key: string): Promise<R2Object | null>;
  put(key: string, value: ArrayBuffer, options?: { httpMetadata?: R2HTTPMetadata }): Promise<R2Object>;
  delete(keys: string | string[]): Promise<void>;
  list(options?: { prefix?: string; limit?: number }): Promise<{ objects: R2Object[] }>;
}

export interface Env {
  PHOTOS: R2Bucket;
  SUPABASE_URL: string;
  SUPABASE_KEY: string;
  /** Comma-separated origins allowed to upload and delete (reading is open to everyone). */
  ALLOWED_ORIGINS: string;
  PROOF_SECRET: string;
}

/** The app encodes to ~450 KB (2048 px) and ~30 KB (640 px); these leave room without inviting abuse. */
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_THUMB_BYTES = 300 * 1024;
/** A profile photo leaves the app as a 300 px WebP of ~20-40 KB. */
const MAX_AVATAR_BYTES = 300 * 1024;
/** Uploads per person per UTC day. The database caps registered photos at 20; a few spare cover retries. */
const DAILY_UPLOADS = 30;
const YEAR = 'public, max-age=31536000, immutable';

const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const FILE_RE  = new RegExp(`^(${UUID})/(\\d{8})-(${UUID})(_t)?\\.(webp|jpg)$`);
const AVATAR_RE = new RegExp(`^avatars/(${UUID})/(\\d{8})-(${UUID})\\.(webp|jpg)$`);
const TYPES: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg' };

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url  = new URL(req.url);
    const cors = corsHeaders(req, env);
    // A malformed escape ("/%E0") makes decodeURIComponent throw, which would end the request with a Worker error (500).
    let path: string;
    try { path = decodeURIComponent(url.pathname.slice(1)); } catch { return json({ error: 'not_found' }, 404, cors); }

    // Origin checks only steer browsers (preflight and the CORS headers); a script can send any Origin
    // header, so the real gate for uploads and deletes is the bearer token (callerId).
    if (req.method === 'OPTIONS') return new Response(null, { status: cors ? 204 : 403, headers: cors ?? {} });
    if ((req.method === 'GET' || req.method === 'HEAD') && (FILE_RE.test(path) || AVATAR_RE.test(path))) return serve(req, env, path);
    if (req.method === 'POST' && path === 'photos') return upload(req, env, cors);
    if (req.method === 'POST' && path === 'avatar') return avatar(req, env, cors);
    if (req.method === 'DELETE' && FILE_RE.test(path) && !path.includes('_t.')) return remove(req, env, path, cors);
    return json({ error: 'not_found' }, 404, cors);
  },
};

// Reads need no sign-in and no origin: anyone holding the exact URL gets the file, even a photo still
// waiting for approval (its name holds a random id, which is the only protection).
async function serve(req: Request, env: Env, path: string): Promise<Response> {
  const obj = req.method === 'HEAD' ? await env.PHOTOS.head(path) : await env.PHOTOS.get(path);
  if (!obj) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  const headers = {
    'content-type': obj.httpMetadata?.contentType ?? TYPES[path.split('.').pop()!],
    'cache-control': YEAR,
    'etag': obj.httpEtag,
    'access-control-allow-origin': '*',
    // Served as the image type it was checked as on upload, never sniffed into something a browser would run.
    'x-content-type-options': 'nosniff',
  };
  if (req.headers.get('if-none-match') === obj.httpEtag) return new Response(null, { status: 304, headers });
  return new Response('body' in obj ? obj.body : null, { headers });
}

async function upload(req: Request, env: Env, cors: Record<string, string> | null): Promise<Response> {
  if (!cors) return json({ error: 'forbidden' }, 403, null);
  const uid = await callerId(req, env);
  if (!uid) return json({ error: 'unauthenticated' }, 401, cors);
  // Early refusal from the declared size (16 KB of slack for the multipart boundaries). A body sent without
  // a content-length skips this check; the per-file limits in imageOf() apply after the form is parsed.
  if (Number(req.headers.get('content-length') ?? 0) > MAX_PHOTO_BYTES + MAX_THUMB_BYTES + 16 * 1024) {
    return json({ error: 'too_big' }, 413, cors);
  }

  let form: FormData;
  try { form = await req.formData(); } catch { return json({ error: 'invalid_upload' }, 400, cors); }
  const photo = await imageOf(form.get('photo'), MAX_PHOTO_BYTES);
  const thumb = await imageOf(form.get('thumb'), MAX_THUMB_BYTES);
  if (!photo || !thumb || photo.ext !== thumb.ext) return json({ error: 'invalid_upload' }, 400, cors);

  const day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  // Daily cap by listing today's files (each photo has a thumbnail, so twice the cap plus two spare keys
  // lists them all). The check and the put are not atomic: parallel uploads can each pass it.
  const today = await env.PHOTOS.list({ prefix: `${uid}/${day}-`, limit: 2 * DAILY_UPLOADS + 2 });
  if (today.objects.filter(o => !o.key.includes('_t.')).length >= DAILY_UPLOADS) {
    return json({ error: 'too_many' }, 429, cors);
  }

  const id   = crypto.randomUUID();
  const key  = `${uid}/${day}-${id}.${photo.ext}`;
  const meta = { contentType: TYPES[photo.ext], cacheControl: YEAR };
  await env.PHOTOS.put(key, photo.bytes, { httpMetadata: meta });
  await env.PHOTOS.put(thumbKey(key), thumb.bytes, { httpMetadata: meta });
  return json({ path: key, proof: await sign(env.PROOF_SECRET, key) }, 201, cors);
}

/**
 * A new profile photo under a new name (each URL is cached for a year, so a replaced photo
 * must not keep the old address), then the person's older ones are deleted: one each.
 */
async function avatar(req: Request, env: Env, cors: Record<string, string> | null): Promise<Response> {
  if (!cors) return json({ error: 'forbidden' }, 403, null);
  const uid = await callerId(req, env);
  if (!uid) return json({ error: 'unauthenticated' }, 401, cors);
  if (Number(req.headers.get('content-length') ?? 0) > MAX_AVATAR_BYTES + 16 * 1024) {
    return json({ error: 'too_big' }, 413, cors);
  }

  let form: FormData;
  try { form = await req.formData(); } catch { return json({ error: 'invalid_upload' }, 400, cors); }
  const photo = await imageOf(form.get('photo'), MAX_AVATAR_BYTES);
  if (!photo) return json({ error: 'invalid_upload' }, 400, cors);

  const prefix = `avatars/${uid}/`;
  const before = await env.PHOTOS.list({ prefix, limit: 50 });
  const day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const key = `${prefix}${day}-${crypto.randomUUID()}.${photo.ext}`;
  await env.PHOTOS.put(key, photo.bytes, { httpMetadata: { contentType: TYPES[photo.ext], cacheControl: YEAR } });
  if (before.objects.length) await env.PHOTOS.delete(before.objects.map(o => o.key));
  return json({ url: `${new URL(req.url).origin}/${key}` }, 201, cors);
}

async function remove(req: Request, env: Env, path: string, cors: Record<string, string> | null): Promise<Response> {
  if (!cors) return json({ error: 'forbidden' }, 403, null);
  const uid = await callerId(req, env);
  if (!uid) return json({ error: 'unauthenticated' }, 401, cors);
  // The first path segment is the uploader's id: the author may delete; anyone else must be an admin
  // (is_admin() is asked of the database as the caller).
  if (path.split('/')[0] !== uid && !(await rest<boolean>(req, env, 'POST', 'rpc/is_admin'))) {
    return json({ error: 'forbidden' }, 403, cors);
  }
  // Only after delete_post(): a file the map still shows (as a place photo or a spot) stays where it is.
  const inUse = await rest<boolean>(req, env, 'POST', 'rpc/photo_in_use', { p_path: path });
  if (typeof inUse !== 'boolean') return json({ error: 'network' }, 502, cors);
  if (inUse) return json({ error: 'still_posted' }, 409, cors);
  await env.PHOTOS.delete([path, thumbKey(path)]);
  return new Response(null, { status: 204, headers: cors });
}

// ── Helpers ─────────────────────────────────────────────────────────────────

// The thumbnail sits beside the photo with `_t` before the extension: a.webp has a_t.webp.
function thumbKey(key: string): string {
  return key.replace(/(\.\w+)$/, '_t$1');
}

/** The signed-in person behind the request's bearer token, asked of the map project itself. */
async function callerId(req: Request, env: Env): Promise<string | null> {
  const auth = req.headers.get('authorization');
  if (!auth?.startsWith('Bearer ')) return null;
  const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { authorization: auth, apikey: env.SUPABASE_KEY } });
  if (!r.ok) return null;
  const id = ((await r.json()) as { id?: string }).id;
  return id && new RegExp(`^${UUID}$`).test(id) ? id : null;
}

/** A PostgREST call made as the caller, so the database's own row security answers it. */
async function rest<T>(req: Request, env: Env, method: string, route: string, body: object = {}): Promise<T | null> {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${route}`, {
    method,
    headers: { authorization: req.headers.get('authorization')!, apikey: env.SUPABASE_KEY, 'content-type': 'application/json' },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });
  return r.ok ? (await r.json()) as T : null;
}

/** A WebP or JPEG under `max` bytes, checked by its first bytes and not only by what it claims to be. */
async function imageOf(part: FormDataEntryValue | null, max: number): Promise<{ bytes: ArrayBuffer; ext: string } | null> {
  if (!part || typeof part === 'string' || part.size === 0 || part.size > max) return null;
  const bytes = await part.arrayBuffer();
  const b = new Uint8Array(bytes, 0, Math.min(12, bytes.byteLength));
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { bytes, ext: 'webp' };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { bytes, ext: 'jpg' };
  return null;
}

/** Hex HMAC-SHA256, the same as the database's encode(extensions.hmac(path, key, 'sha256'), 'hex'). */
async function sign(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(message)));
  return [...mac].map(x => x.toString(16).padStart(2, '0')).join('');
}

// CORS headers for an allowed browser origin (ALLOWED_ORIGINS in wrangler.toml), or null when the
// request has no Origin header or comes from any other site. Local dev (localhost) is not in the list.
function corsHeaders(req: Request, env: Env): Record<string, string> | null {
  const origin = req.headers.get('origin');
  if (!origin || !env.ALLOWED_ORIGINS.split(',').map(o => o.trim()).includes(origin)) return null;
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'POST, DELETE, OPTIONS',
    'access-control-allow-headers': 'authorization, content-type',
    'access-control-max-age': '86400',
    'vary': 'origin',
  };
}

function json(body: unknown, status: number, cors: Record<string, string> | null): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...(cors ?? {}) } });
}
