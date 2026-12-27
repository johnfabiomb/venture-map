import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { supabase } from '@map/core/config/supabase.config';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import {
  CommunityAuthor, CommunityError, FeedItem, LeaderboardEntry, MyCommunity, PlaceCommunity,
  PlacePhoto, PlaceRating, PlaceReview, PostType, XpResult, XpRule,
} from '@map/core/models';

type Row = Record<string, unknown>;

const BUCKET = 'place-photos';
/** Long edge of an uploaded photo, and of its grid thumbnail. */
const PHOTO_EDGE = 1600;
const THUMB_EDGE = 480;
const RATINGS_TTL = 10 * 60 * 1000;

/** Server refusal codes → what the visitor reads. */
const MESSAGES: Record<string, string> = {
  unauthenticated: 'Sign in to take part.',
  unknown_place:   'Posting about this place opens soon.',
  invalid_rating:  'Pick from 1 to 5 stars.',
  too_many:        "That's a lot for one day. Try again tomorrow.",
  not_uploaded:    'The photo did not finish uploading. Try again.',
  own_post:        "You can't like your own post.",
  forbidden:       'Only the author can do that.',
  not_found:       'That post is gone.',
  unsupported:     "This photo format can't be read here. Try a JPG or PNG.",
};

/**
 * Reviews, photos, visits, likes and rankings. Every write is a server RPC that
 * checks the place and the limits and pays the XP in the same transaction; this
 * service only shapes the answers and hands the XP to UserDataService for the toast.
 */
@Injectable({ providedIn: 'root' })
export class CommunityService {
  private readonly auth       = inject(AuthService);
  private readonly userData   = inject(UserDataService);
  private readonly analytics  = inject(AnalyticsService);
  private readonly platformId = inject(PLATFORM_ID);

  /** What each action pays, from the server, for "how to earn XP". */
  readonly rules = signal<XpRule[]>([]);
  /** Community rating per place slug, for lists and pins. */
  readonly ratings = signal<ReadonlyMap<string, PlaceRating>>(new Map());

  private rulesLoaded = false;
  private ratingsAt = 0;

  // ── Reads ──────────────────────────────────────────────────────────────────

  async loadRules(): Promise<void> {
    if (this.rulesLoaded || !isPlatformBrowser(this.platformId)) return;
    const { data, error } = await supabase.from('xp_rules')
      .select('action, xp, label').neq('label', '').order('sort_order');
    if (error || !data) return;
    this.rulesLoaded = true;
    this.rules.set((data as Row[]).map(r => ({ action: r['action'] as string, xp: r['xp'] as number, label: r['label'] as string })));
  }

  async loadRatings(force = false): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!force && Date.now() - this.ratingsAt < RATINGS_TTL) return;
    this.ratingsAt = Date.now();
    const { data, error } = await supabase.rpc('place_ratings');
    if (error || !data) { this.ratingsAt = 0; return; }
    const map = new Map<string, PlaceRating>();
    for (const r of data as Row[]) {
      map.set(r['slug'] as string, {
        ratingAvg:   r['rating_avg'] === null ? null : Number(r['rating_avg']),
        ratingCount: Number(r['rating_count'] ?? 0),
        visitCount:  Number(r['visit_count'] ?? 0),
        photoCount:  Number(r['photo_count'] ?? 0),
      });
    }
    this.ratings.set(map);
  }

  async getPlace(slug: string): Promise<PlaceCommunity> {
    const data = await this.call<Row>('place_community', { p_slug: slug, p_limit: 30 });
    const summary = data['summary'] as Row;
    const mine = data['mine'] as Row | null;
    const review = mine?.['review'] as Row | null | undefined;
    return {
      summary: {
        ratingAvg:   summary['rating_avg'] === null ? null : Number(summary['rating_avg']),
        ratingCount: Number(summary['rating_count'] ?? 0),
        photoCount:  Number(summary['photo_count'] ?? 0),
        visitCount:  Number(summary['visit_count'] ?? 0),
      },
      mine: mine ? {
        review: review ? { id: review['id'] as string, rating: Number(review['rating']), body: (review['body'] as string) ?? '' } : null,
        visited: !!mine['visited'],
        onsite: !!mine['onsite'],
        photoXpLeft: Number(mine['photo_xp_left'] ?? 0),
      } : null,
      photos: ((data['photos'] as Row[]) ?? []).map(r => this.toPhoto(r, slug)),
      reviews: ((data['reviews'] as Row[]) ?? []).map(r => this.toReview(r, slug)),
    };
  }

  async feed(before?: string): Promise<FeedItem[]> {
    const rows = await this.call<Row[]>('community_feed', { p_limit: 30, p_before: before ?? null });
    return (rows ?? []).map(r => r['type'] === 'photo'
      ? { type: 'photo' as const, ...this.toPhoto(r, r['slug'] as string) }
      : { type: 'review' as const, ...this.toReview(r, r['slug'] as string) });
  }

  async myCommunity(): Promise<MyCommunity | null> {
    if (!this.auth.isLoggedIn()) return null;
    const data = await this.call<Row | null>('my_community', {});
    if (!data) return null;
    return {
      visited: ((data['visited'] as Row[]) ?? []).map(v => ({ slug: v['slug'] as string, onsite: !!v['onsite'], at: v['at'] as string })),
      reviews: Number(data['reviews'] ?? 0),
      photos:  Number(data['photos'] ?? 0),
      likes:   Number(data['likes'] ?? 0),
    };
  }

  async leaderboard(period: 'all' | 'month'): Promise<LeaderboardEntry[]> {
    const { data, error } = await supabase.rpc('get_leaderboard', { p_limit: 50, p_period: period });
    if (error || !data) throw new CommunityError('load', 'Could not load the rankings.');
    return (data as Row[]).map(r => ({
      rank:        Number(r['rank']),
      userId:      r['user_id'] as string,
      displayName: r['display_name'] as string,
      photoUrl:    (r['photo_url'] as string | null) ?? null,
      level:       Number(r['level'] ?? 1),
      xp:          Number(r['xp'] ?? 0),
    }));
  }

  // ── Writes (each returns the XP it paid and shows it) ──────────────────────

  async postReview(slug: string, rating: number, body: string): Promise<void> {
    const r = await this.call<Row>('post_review', { p_slug: slug, p_rating: rating, p_body: body });
    this.userData.applyXpResult(this.toXp(r), body.trim().length >= 40 ? 'Review posted' : 'Rating saved');
    this.analytics.event('review_posted', { location_slug: slug, rating, with_text: body.trim().length >= 40 });
    void this.loadRatings(true);
  }

  async uploadPhoto(slug: string, file: File, caption: string): Promise<void> {
    const uid = this.auth.user()?.id;
    if (!uid) throw new CommunityError('unauthenticated', MESSAGES['unauthenticated']);

    const image = await this.decode(file);
    const full  = await this.encode(image, PHOTO_EDGE);
    const thumb = await this.encode(image, THUMB_EDGE);
    const id    = crypto.randomUUID();
    const path  = `${uid}/${id}.${full.ext}`;
    const thumbPath = this.thumbPath(path);

    const store = supabase.storage.from(BUCKET);
    const up = await store.upload(path, full.blob, { contentType: full.blob.type, upsert: false });
    if (up.error) throw new CommunityError('upload', 'The photo could not be uploaded. Check your connection and try again.');
    // The thumbnail only makes the grid faster; the full photo stands in if it fails.
    await store.upload(thumbPath, thumb.blob, { contentType: thumb.blob.type, upsert: false });

    try {
      const r = await this.call<Row>('add_place_photo', {
        p_slug: slug, p_path: path, p_width: full.width, p_height: full.height, p_caption: caption,
      });
      this.userData.applyXpResult(this.toXp(r), 'Photo posted');
      this.analytics.event('photo_posted', { location_slug: slug });
    } catch (e) {
      // A file nothing points at is never shown and never cleaned up, so take it back.
      await store.remove([path, thumbPath]);
      throw e;
    }
  }

  async deletePost(type: PostType, id: string): Promise<void> {
    const r = await this.call<Row>('delete_post', { p_type: type, p_id: id });
    const path = r['path'] as string | null;
    if (path) await supabase.storage.from(BUCKET).remove([path, this.thumbPath(path)]);
    void this.loadRatings(true);
  }

  async toggleLike(type: PostType, id: string): Promise<{ liked: boolean; likeCount: number }> {
    const r = await this.call<Row>('toggle_like', { p_type: type, p_id: id });
    return { liked: !!r['liked'], likeCount: Number(r['like_count'] ?? 0) };
  }

  async report(type: PostType, id: string, reason: string): Promise<void> {
    await this.call('report_post', { p_type: type, p_id: id, p_reason: reason });
  }

  /** Coordinates when the browser has a fix: within 400 m of the spot pays the on-site bonus. */
  async markVisited(slug: string, coords: { lat: number; lon: number } | null): Promise<{ onsite: boolean }> {
    const r = await this.call<Row>('mark_visited', { p_slug: slug, p_lat: coords?.lat ?? null, p_lon: coords?.lon ?? null });
    const onsite = !!r['onsite'];
    this.userData.applyXpResult(this.toXp(r), onsite ? 'Checked in on the spot' : 'Marked as visited');
    this.analytics.event('place_visited', { location_slug: slug, onsite });
    void this.loadRatings(true);
    return { onsite };
  }

  async unmarkVisited(slug: string): Promise<void> {
    await this.call('unmark_visited', { p_slug: slug });
    void this.loadRatings(true);
  }

  // ── Moderation (admin) ─────────────────────────────────────────────────────

  async adminQueue(): Promise<(FeedItem & { hidden: boolean; reports: number })[]> {
    const rows = await this.call<Row[]>('admin_community_queue', { p_limit: 100 });
    return (rows ?? []).map(r => ({
      ...(r['type'] === 'photo'
        ? { type: 'photo' as const, ...this.toPhoto(r, r['slug'] as string) }
        : { type: 'review' as const, ...this.toReview(r, r['slug'] as string) }),
      hidden: !!r['hidden'],
      reports: Number(r['reports'] ?? 0),
    }));
  }

  async adminSetHidden(type: PostType, id: string, hidden: boolean): Promise<void> {
    await this.call('admin_set_post_hidden', { p_type: type, p_id: id, p_hidden: hidden });
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  photoUrl(path: string): string {
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  private thumbPath(path: string): string {
    return path.replace(/(\.\w+)$/, '_t$1');
  }

  /** One RPC call; a refusal in the JSON (`{error}`) and a transport error both throw. */
  private async call<T>(fn: string, args: Record<string, unknown>): Promise<T> {
    const { data, error } = await supabase.rpc(fn, args);
    if (error) throw new CommunityError('network', 'Something went wrong. Check your connection and try again.');
    const code = (data as Row | null)?.['error'];
    if (typeof code === 'string') throw new CommunityError(code, MESSAGES[code] ?? 'That did not work. Try again.');
    return data as T;
  }

  private toXp(r: Row): XpResult {
    return { gained: Number(r['gained'] ?? 0), xp: Number(r['xp'] ?? 0), level: Number(r['level'] ?? 1) };
  }

  private toAuthor(a: Row | undefined): CommunityAuthor {
    return {
      id:    (a?.['id'] as string) ?? '',
      name:  (a?.['name'] as string) ?? 'Explorer',
      photo: (a?.['photo'] as string | null) ?? null,
      level: Number(a?.['level'] ?? 1),
      admin: !!a?.['admin'],
    };
  }

  private toPhoto(r: Row, slug: string): PlacePhoto {
    const path = r['path'] as string;
    return {
      id: r['id'] as string, slug, path,
      url: this.photoUrl(path),
      thumbUrl: this.photoUrl(this.thumbPath(path)),
      width: (r['width'] as number | null) ?? null,
      height: (r['height'] as number | null) ?? null,
      caption: (r['caption'] as string) ?? '',
      likeCount: Number(r['like_count'] ?? 0),
      createdAt: r['created_at'] as string,
      liked: !!r['liked'],
      author: this.toAuthor(r['author'] as Row),
    };
  }

  private toReview(r: Row, slug: string): PlaceReview {
    return {
      id: r['id'] as string, slug,
      rating: Number(r['rating']),
      body: (r['body'] as string) ?? '',
      likeCount: Number(r['like_count'] ?? 0),
      createdAt: r['created_at'] as string,
      edited: !!r['edited'],
      liked: !!r['liked'],
      visited: !!r['visited'],
      author: this.toAuthor(r['author'] as Row),
    };
  }

  private decode(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new CommunityError('unsupported', MESSAGES['unsupported'])); };
      img.src = url;
    });
  }

  /**
   * Resized to `edge` on the long side and re-encoded, which also strips the phone's
   * EXIF (GPS of their home, camera serial) before anything leaves the device.
   * WebP where the browser can encode it; older Safari silently returns PNG for a
   * WebP request, so the result type is checked and JPEG used instead.
   */
  private async encode(img: HTMLImageElement, edge: number): Promise<{ blob: Blob; ext: string; width: number; height: number }> {
    const scale = Math.min(1, edge / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.round(img.naturalWidth * scale);
    const height = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
    const toBlob = (type: string, q: number) => new Promise<Blob | null>(r => canvas.toBlob(r, type, q));
    const webp = await toBlob('image/webp', 0.82);
    if (webp?.type === 'image/webp') return { blob: webp, ext: 'webp', width, height };
    const jpeg = await toBlob('image/jpeg', 0.84);
    if (!jpeg) throw new CommunityError('unsupported', MESSAGES['unsupported']);
    return { blob: jpeg, ext: 'jpg', width, height };
  }
}
