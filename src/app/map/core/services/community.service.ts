import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { supabase } from '@map/core/config/supabase.config';
import { PHOTO_MESSAGES, PhotoStoreService } from '@map/core/services/photo-store.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import {
  CommunityAuthor, CommunityError, ExplorerPassport, FeedItem, LeaderboardEntry, MyCommunity, PlaceCommunity,
  PlacePhoto, PlaceRating, PlaceReview, PlaceVisit, PostType, WeeklyQuest, WrappedYear, XpResult, XpRule,
} from '@map/core/models';

type Row = Record<string, unknown>;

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
const RATINGS_TTL = 10 * 60 * 1000;

type WebpEncode = (data: ImageData, options: { quality: number; use_sharp_yuv: number }) => Promise<ArrayBuffer>;

/** Server refusal codes → what the visitor reads (the photo server's own come from PHOTO_MESSAGES). */
const MESSAGES: Record<string, string> = {
  ...PHOTO_MESSAGES,
  unknown_place:   'Posting about this place opens soon.',
  invalid_rating:  'Pick from 1 to 5 stars.',
  not_uploaded:    'The photo did not finish uploading. Try again.',
  own_post:        "You can't like your own post.",
  not_found:       'That post is gone.',
  unsupported:     "This photo format can't be read here. Try a JPG or PNG.",
  already_approved: 'That photo is already approved. Remove it instead.',
  not_approved:    'Approve the photo before adding it to the gallery.',
  hidden:          'A hidden photo cannot go in the gallery.',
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
  private readonly photoStore = inject(PhotoStoreService);
  private readonly platformId = inject(PLATFORM_ID);

  /** What each action pays, from the server, for "how to earn XP". */
  readonly rules = signal<XpRule[]>([]);
  /** Community rating per place slug, for lists and pins. */
  readonly ratings = signal<ReadonlyMap<string, PlaceRating>>(new Map());
  /**
   * The signed-in person's "been here" marks by slug, for ticks on lists (the 30 Places page).
   * Loaded on demand for the account it belongs to, and kept current by markVisited/unmarkVisited.
   */
  readonly myVisits = signal<ReadonlyMap<string, PlaceVisit>>(new Map());
  private visitsOwner: string | null = null;

  private rulesLoaded = false;
  private ratingsAt = 0;
  private webpEncode?: Promise<WebpEncode>;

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
        verified: !!mine['verified'],
        pendingPhotos: Number(mine['pending_photos'] ?? 0),
        photoXpLeft: Number(mine['photo_xp_left'] ?? 0),
      } : null,
      photos: ((data['photos'] as Row[]) ?? []).map(r => this.toPhoto(r, slug)),
      featured: ((data['featured'] as Row[]) ?? []).map(r => this.toPhoto(r, slug)),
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
      visited: ((data['visited'] as Row[]) ?? []).map(v => this.toVisit(v)),
      reviews: Number(data['reviews'] ?? 0),
      photos:  Number(data['photos'] ?? 0),
      photosPending: Number(data['photos_pending'] ?? 0),
      likes:   Number(data['likes'] ?? 0),
    };
  }

  /** Loads myVisits once per account; a different account (or none) starts from empty. */
  async loadMyVisits(force = false): Promise<void> {
    const uid = this.auth.user()?.id ?? null;
    if (uid !== this.visitsOwner) { this.myVisits.set(new Map()); this.visitsOwner = null; }
    if (!uid || (!force && this.visitsOwner === uid)) return;
    const mine = await this.myCommunity().catch(() => null);
    if (!mine || this.auth.user()?.id !== uid) return;
    this.visitsOwner = uid;
    this.myVisits.set(new Map(mine.visited.map(v => [v.slug, v])));
  }

  /** This week's quest (null when there is none), read once per account so "done" is theirs. */
  readonly quest = signal<WeeklyQuest | null>(null);
  private questOwner: string | null | undefined;

  async loadQuest(force = false): Promise<void> {
    const uid = this.auth.user()?.id ?? null;
    if (!force && this.questOwner === uid) return;
    this.questOwner = uid;
    try {
      const d = await this.call<Row | null>('current_quest', {});
      if ((this.auth.user()?.id ?? null) !== uid) return;
      this.quest.set(d ? {
        weekStart: d['week_start'] as string,
        title: d['title'] as string,
        blurb: d['blurb'] as string,
        slugs: (d['slugs'] as string[]) ?? [],
        xp: Number(d['xp'] ?? 0),
        done: !!d['done'],
      } : null);
    } catch {
      this.questOwner = undefined;  // try again next time
    }
  }

  /** The signed-in explorer's year on the map; null for a guest. */
  async wrapped(year: number): Promise<WrappedYear | null> {
    const data = await this.call<Row | null>('my_wrapped', { p_year: year });
    if (!data) return null;
    return {
      year: Number(data['year'] ?? year),
      since: (data['since'] as string | null) ?? null,
      places: ((data['places'] as Row[]) ?? []).map(p => ({
        slug: p['slug'] as string, views: Number(p['views'] ?? 0), saved: !!p['saved'], shared: !!p['shared'],
      })),
      explorers: Number(data['explorers'] ?? 0),
      fewer: Number(data['fewer'] ?? 0),
      visits: Number(data['visits'] ?? 0),
      verified: Number(data['verified'] ?? 0),
      photos: Number(data['photos'] ?? 0),
      xp: Number(data['xp'] ?? 0),
    };
  }

  /** An explorer's passport by account id or invite code; null when nobody matches. */
  async passport(who: { id?: string; code?: string }): Promise<ExplorerPassport | null> {
    const data = await this.call<Row | null>('explorer_passport', { p_user: who.id ?? null, p_code: who.code ?? null });
    if (!data) return null;
    return {
      author: this.toAuthor(data['author'] as Row),
      code: (data['code'] as string | null) ?? null,
      xp: Number(data['xp'] ?? 0),
      since: data['since'] as string,
      visited: ((data['visited'] as Row[]) ?? []).map(v => this.toVisit(v)),
      photos: ((data['photos'] as Row[]) ?? []).map(r => this.toPhoto(r, r['slug'] as string)),
      photoCount: Number(data['photo_count'] ?? 0),
      reviews: Number(data['reviews'] ?? 0),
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

  /**
   * Resolves `pending: true` when the photo waits for an admin (anyone but an admin): it pays,
   * and counts as a verified visit, once approved. An admin's own photo is approved at once.
   */
  async uploadPhoto(slug: string, file: File, caption: string): Promise<{ pending: boolean }> {
    if (!this.auth.user()) throw new CommunityError('unauthenticated', MESSAGES['unauthenticated']);
    if (file.size > MAX_ORIGINAL_BYTES) throw new CommunityError('too_big', MESSAGES['too_big']);

    // Shrunk on the device: a 5 MB iPhone photo leaves as ~430 KB, so it uploads in seconds on mobile data.
    const image = await this.decode(file);
    const big   = this.resize(image, PHOTO_EDGE);
    const small = this.resize(big, THUMB_EDGE);
    const full  = await this.encode(big, PHOTO_QUALITY, PHOTO_QUALITY_BUSY, PHOTO_CEILING);
    const thumb = await this.encode(small, THUMB_QUALITY);
    [big, small].forEach(c => { c.width = 0; c.height = 0; });  // hand iOS its canvas memory back now
    if (full.ext !== thumb.ext) throw new CommunityError('invalid_upload', MESSAGES['invalid_upload']);

    const form = new FormData();
    form.append('photo', full.blob, `photo.${full.ext}`);
    form.append('thumb', thumb.blob, `thumb.${thumb.ext}`);
    const { path, proof } = (await this.photoStore.request<{ path: string; proof: string }>('POST', 'photos', form))!;

    try {
      const r = await this.call<Row>('add_place_photo', {
        p_slug: slug, p_path: path, p_width: full.width, p_height: full.height, p_caption: caption, p_proof: proof,
      });
      const pending = !!r['pending'];
      if (!pending) this.userData.applyXpResult(this.toXp(r), 'Photo posted');
      this.analytics.event('photo_posted', { location_slug: slug, pending });
      return { pending };
    } catch (e) {
      // A file nothing points at is never shown and never cleaned up, so take it back.
      await this.photoStore.request('DELETE', path).catch(() => undefined);
      throw e;
    }
  }

  async deletePost(type: PostType, id: string): Promise<void> {
    const r = await this.call<Row>('delete_post', { p_type: type, p_id: id });
    const path = r['path'] as string | null;
    // The post is already gone from the map; a file left behind is only unreachable clutter.
    if (path) await this.photoStore.request('DELETE', path).catch(() => undefined);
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
    if (this.visitsOwner) this.myVisits.update(m => new Map(m).set(slug, { slug, onsite, verified: m.get(slug)?.verified ?? false, at: new Date().toISOString() }));
    return { onsite };
  }

  /** A visit an approved photo verified stays: resolves `verified: true` when it was kept. */
  async unmarkVisited(slug: string): Promise<{ verified: boolean }> {
    const r = await this.call<Row>('unmark_visited', { p_slug: slug });
    void this.loadRatings(true);
    const verified = !!r?.['verified'];
    if (!verified && this.visitsOwner) this.myVisits.update(m => { const next = new Map(m); next.delete(slug); return next; });
    return { verified };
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

  /**
   * An admin's decision on a waiting photo. Approved: public, the author's verified visit and XP
   * (`feature` also puts it in the place's gallery). Not approved: removed, the author told why
   * (`note`, or a kind default), the files deleted.
   */
  async adminReviewPhoto(id: string, approve: boolean, note = '', feature = false): Promise<void> {
    const r = await this.call<Row>('admin_review_photo', { p_id: id, p_approve: approve, p_note: note, p_feature: feature });
    const path = r['path'] as string | undefined;
    if (path) await this.photoStore.request('DELETE', path).catch(() => undefined);
    void this.loadRatings(true);
  }

  /** An approved photo into the place's gallery (shown with its author's name), or out of it. */
  async adminFeaturePhoto(id: string, featured: boolean): Promise<void> {
    await this.call('admin_feature_photo', { p_id: id, p_featured: featured });
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  photoUrl(path: string): string {
    return this.photoStore.url(path);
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

  private toVisit(v: Row): PlaceVisit {
    return { slug: v['slug'] as string, onsite: !!v['onsite'], verified: !!v['verified'], at: v['at'] as string };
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
      pending: !!r['pending'],
      featured: !!r['featured'],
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
      verified: !!r['verified'],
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
      if (!jpeg) throw new CommunityError('unsupported', MESSAGES['unsupported']);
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
