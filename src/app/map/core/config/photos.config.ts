/**
 * Explorers' place photos live in Cloudflare R2 behind the place-photos Worker
 * (cloudflare/place-photos): it serves every photo at `${PHOTOS_URL}/{path}` and takes
 * signed-in uploads at `${PHOTOS_URL}/photos`. Photo views cost nothing there, which a
 * Supabase bucket would have charged for past its free 5 GB a month.
 */
export const PHOTOS_URL = 'https://malta-map-photos.johnfabiomb.workers.dev';
