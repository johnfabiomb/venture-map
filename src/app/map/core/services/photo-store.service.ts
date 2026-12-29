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
};
const UPLOAD_FAILED = 'The photo could not be uploaded. Check your connection and try again.';

/**
 * Every photo explorers upload (place photos and profile photos) lives in Cloudflare R2
 * behind the photo server, a Worker (cloudflare/place-photos). This is the one door to it:
 * a call as the signed-in person, its refusals turned into sentences.
 */
@Injectable({ providedIn: 'root' })
export class PhotoStoreService {
  url(path: string): string {
    return `${PHOTOS_URL}/${path}`;
  }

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
}
