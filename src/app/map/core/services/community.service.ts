// Everything the community layer reads and writes: place reviews, photos, "been here" marks, likes, explorer spots, Explored Together tags,
// Malta Mates, rankings, the weekly quest, Wrapped, passports and the admin moderation queue. All of it is a Supabase RPC (named at each call);
// the only direct table read is xp_rules. Rows come back in snake_case and are mapped to the models in core/models/community.model.ts.
// Cached in memory only: ratings 10 min, map spots 5 min, XP rules, visits and quest once per session or account. XP comes back inside
// each write answer and is handed to UserDataService.applyXpResult. Callers: place pages, Explorers, Me, Passport, Together, spots, admin panel.
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { supabase } from '@map/core/config/supabase.config';
import { PHOTO_MESSAGES, PhotoStoreService } from '@map/core/services/photo-store.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import {
  CommunityAuthor, CommunityError, ExplorerFace, ExplorerPassport, FeedItem, FeedSpot, FeedSpotPhoto, LeaderboardEntry, MadeTag, MapSpot, Mate,
  MateStatus, ModerationItem, MyCommunity, MyMates, PlaceCommunity, PlacePhoto, PlaceRating, PlaceReview, PlaceVisit, PostType,
  SpotComment, SpotDetail, SpotPhoto, TagTarget, TogetherPlace, TogetherTag, TopDuo, WaitingTag, WeeklyQuest, WrappedYear, XpResult, XpRule,
} from '@map/core/models';

type Row = Record<string, unknown>;

// In-memory lifetimes of the two shared lists, and how many avatar faces the sign-in prompts show.
const RATINGS_TTL = 10 * 60 * 1000;
const SPOTS_TTL = 5 * 60 * 1000;
const FACES = 5;

/** Server refusal codes → what the visitor reads (the photo server's own come from PHOTO_MESSAGES). */
const MESSAGES: Record<string, string> = {
  ...PHOTO_MESSAGES,
  unknown_place:   'Posting about this place opens soon.',
  invalid_rating:  'Pick from 1 to 5 stars.',
  not_uploaded:    'The photo did not finish uploading. Try again.',
  own_post:        "You can't like your own post.",
  not_found:       'That post is gone.',
  outside_malta:   'Spots need to be in Malta, Gozo or Comino. Move the pin onto the islands.',
  invalid_path:    'The photo did not finish uploading. Try again.',
  empty:           'Write something first.',
  already_approved: 'That photo is already approved. Remove it instead.',
  not_approved:    'Approve the photo before adding it to the gallery.',
  hidden:          'A hidden photo cannot go in the gallery.',
  others_photos:   'Other explorers have added their photos to this spot, so it stays on the map for them. You can still remove your own photos.',
  invalid_mate:    "That's you!",
  not_mates:       'You can tag your Malta Mates. For anyone else, send them an invite link.',
  too_many_tags:   'That is as many people as one photo can have.',
  tag_gone:        'This photo is gone, so its tag is too.',
  tag_expired:     'This invite has run out. Ask for a new one.',
  already_tagged:  "You're already tagged in this photo.",
  not_your_tag:    'This tag is for someone else.',
  own_tag:         "That's your own photo.",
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

  /** Spots on the map: everyone's approved ones and the signed-in explorer's own waiting ones. */
  readonly mapSpots = signal<MapSpot[]>([]);
  private spotsAt = 0;
  private spotsOwner: string | null | undefined;

  /** A few real explorers with a profile photo, the community's face on sign-in prompts. */
  readonly faces = signal<ExplorerFace[]>([]);
  private facesLoading?: Promise<void>;

  private rulesLoaded = false;
  private ratingsAt = 0;

  // ── Reads ──────────────────────────────────────────────────────────────────

  // Direct table read of xp_rules (public SELECT policy). A failed read is silent and retried on the next call.
  async loadRules(): Promise<void> {
    if (this.rulesLoaded || !isPlatformBrowser(this.platformId)) return;
    const { data, error } = await supabase.from('xp_rules')
      .select('action, xp, label').neq('label', '').order('sort_order');
    if (error || !data) return;
    this.rulesLoaded = true;
    this.rules.set((data as Row[]).map(r => ({ action: r['action'] as string, xp: r['xp'] as number, label: r['label'] as string })));
  }

  // ratingsAt is set before the call so parallel callers do not repeat it, and reset to 0 if it fails.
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
      foundBy: data['found_by'] ? this.toAuthor(data['found_by'] as Row) : null,
    };
  }

  /** The Explorers feed; `mates`: only what my Malta Mates posted. */
  async feed(before?: string, mates = false): Promise<FeedItem[]> {
    const rows = await this.call<Row[]>('community_feed', { p_limit: 30, p_before: before ?? null, p_mates: mates });
    return (rows ?? []).map(r => this.toFeedItem(r));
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
      spots:   ((data['spots'] as Row[]) ?? []).map(r => ({
        id: r['id'] as string,
        thumbUrl: this.photoStore.thumbUrl(r['path'] as string),
        title: r['title'] as string,
        pending: !!r['pending'],
        hidden: !!r['hidden'],
        likeCount: Number(r['like_count'] ?? 0),
        commentCount: Number(r['comment_count'] ?? 0),
        createdAt: r['created_at'] as string,
      })),
    };
  }

  /** Loads myVisits once per account; a different account (or none) starts from empty. */
  // myCommunity() also loads reviews, photos and spots, but only the visits are kept here.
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
    // Loaded once per account, and again once the loaded week has ended (a tab left open over Sunday night).
    const stale = !!this.quest() && Date.parse(this.quest()!.weekStart + 'T00:00:00Z') + 7 * 86_400_000 < Date.now();
    if (!force && !stale && this.questOwner === uid) return;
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
        together: !!d['together'],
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
      spots: ((data['spots'] as Row[]) ?? []).map(r => ({
        id: r['id'] as string, thumbUrl: this.photoStore.thumbUrl(r['path'] as string),
        title: r['title'] as string, likeCount: Number(r['like_count'] ?? 0),
      })),
      spotCount: Number(data['spot_count'] ?? 0),
      placesFound: Number(data['places_found'] ?? 0),
      mateStatus: (data['mate_status'] as MateStatus | undefined) ?? 'none',
      mateCount: Number(data['mate_count'] ?? 0),
      topMates: ((data['top_mates'] as Row[]) ?? []).map(a => this.toAuthor(a)),
      togetherCount: Number(data['together_count'] ?? 0),
      exploredWith: ((data['explored_with'] as Row[]) ?? []).map(a => ({ ...this.toAuthor(a), places: Number(a['places'] ?? 0) })),
      withMe: data['with_me'] ? {
        count: Number((data['with_me'] as Row)['count'] ?? 0),
        places: (((data['with_me'] as Row)['places'] as Row[]) ?? []).map(p => this.toTogetherPlace(p)),
      } : null,
    };
  }

  // ── Explored together ──────────────────────────────────────────────────────

  /**
   * Tags who was there in a photo I just posted: my mates (each is asked, with a link) and, when
   * `invite`, an open link for someone who is not a mate or not on the map yet. Returns every tag
   * made, the invite last, so the caller can offer to send each link.
   */
  // Two RPCs in a row: if the invite call fails after the mates call worked, the error is thrown and the tags already made are not returned.
  async tagPhoto(type: TagTarget, id: string, mates: string[], invite: boolean): Promise<MadeTag[]> {
    const made: MadeTag[] = [];
    if (mates.length) {
      const r = await this.call<Row>('tag_mates', { p_type: type, p_id: id, p_mates: mates });
      for (const t of (r['tags'] as Row[]) ?? []) {
        made.push({ id: t['id'] as string, token: t['token'] as string, mate: this.toAuthor(t['mate'] as Row) });
      }
      this.analytics.event('mates_tagged', { type, mates: made.length });
    }
    if (invite) {
      const r = await this.call<Row>('invite_to_photo', { p_type: type, p_id: id });
      made.push({ id: null, token: r['token'] as string, mate: null });
      this.analytics.event('tag_invite_made', { type });
    }
    return made;
  }

  /** What a tag link shows; null when the link is wrong or its photo is gone. */
  async togetherTag(token: string): Promise<TogetherTag | null> {
    const r = await this.call<Row | null>('together_tag', { p_token: token });
    if (!r) return null;
    const path = (r['path'] as string | null) ?? null;
    return {
      id: r['id'] as string,
      tagger: this.toAuthor(r['tagger'] as Row),
      code: (r['code'] as string | null) ?? null,
      tagged: r['tagged'] ? this.toAuthor(r['tagged'] as Row) : null,
      state: r['state'] as TogetherTag['state'],
      expired: !!r['expired'],
      kind: r['kind'] as TogetherTag['kind'],
      slug: (r['slug'] as string | null) ?? null,
      spotId: (r['spot_id'] as string | null) ?? null,
      title: r['title'] as string,
      url: path ? this.photoUrl(path) : null,
      width: (r['width'] as number | null) ?? null,
      height: (r['height'] as number | null) ?? null,
      approved: !!r['approved'],
      with: this.toAuthors(r['with']),
      mine: !!r['mine'],
      own: !!r['own'],
      xp: Number(r['xp'] ?? 0),
      reward: Number(r['reward'] ?? 0),
    };
  }

  /** Yes (I was there with them) or no. A yes on an approved photo pays at once and shows the XP. */
  async answerTag(token: string, yes: boolean): Promise<{ state: TogetherTag['state']; newMate: boolean }> {
    const r = await this.call<Row>('answer_tag', { p_token: token, p_yes: yes });
    if (yes && r['gained'] !== undefined) this.userData.applyXpResult(this.toXp(r), 'Explored together');
    this.analytics.event('tag_answered', { yes, state: r['state'] as string });
    return { state: r['state'] as TogetherTag['state'], newMate: !!r['new_mate'] };
  }

  /** The tags waiting for my answer, newest first. */
  async myTags(): Promise<WaitingTag[]> {
    const rows = await this.call<Row[]>('my_tags', {});
    return (rows ?? []).map(t => ({
      id: t['id'] as string,
      token: t['token'] as string,
      tagger: this.toAuthor(t['tagger'] as Row),
      kind: t['kind'] as WaitingTag['kind'],
      slug: (t['slug'] as string | null) ?? null,
      spotId: (t['spot_id'] as string | null) ?? null,
      title: t['title'] as string,
      thumbUrl: t['path'] ? this.photoStore.thumbUrl(t['path'] as string) : null,
      createdAt: t['created_at'] as string,
    }));
  }

  /** The link in a tag email: no more emails when a mate tags them, without signing in. */
  async stopTagEmails(token: string): Promise<void> {
    await this.call('stop_tag_emails', { p_token: token });
    this.analytics.event('tag_emails_stopped', {});
  }

  /** The pairs who explored the most places together, this month or of all time. */
  async topDuos(period: 'all' | 'month', limit = 10): Promise<TopDuo[]> {
    const rows = await this.call<Row[]>('top_duos', { p_period: period, p_limit: limit });
    return (rows ?? []).map(d => ({
      rank: Number(d['rank']),
      a: this.toAuthor(d['a'] as Row),
      b: this.toAuthor(d['b'] as Row),
      places: Number(d['places'] ?? 0),
    }));
  }

  // ── Malta Mates ────────────────────────────────────────────────────────────

  async myMates(): Promise<MyMates> {
    const r = await this.call<Row | null>('my_mates', {});
    const list = (k: string): Mate[] => ((r?.[k] as Row[]) ?? []).map(a => ({ ...this.toAuthor(a), since: a['since'] as string }));
    return { mates: list('mates'), addedYou: list('added_you'), added: list('added') };
  }

  /** Resolves where the two of you stand now: `mates` when they had already added you. */
  async addMate(userId: string): Promise<MateStatus> {
    const r = await this.call<Row>('add_mate', { p_user: userId });
    const status = r['status'] as MateStatus;
    this.analytics.event('mate_added', { mutual: status === 'mates' });
    return status;
  }

  /** Removes a mate, or turns down someone who added me: no link either way afterwards. */
  async removeMate(userId: string): Promise<void> {
    await this.call('remove_mate', { p_user: userId });
    this.analytics.event('mate_removed', {});
  }

  /** The most active explorers who have a photo, read once per visit (a sign-in prompt never waits on it). */
  // Reuses the all-time rankings (get_leaderboard, open to guests) and keeps the first five with a photo.
  loadFaces(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return Promise.resolve();
    this.facesLoading ??= this.leaderboard('all')
      .then(rows => this.faces.set(rows
        .filter(r => r.photoUrl)
        .slice(0, FACES)
        .map(r => ({ uid: r.userId, displayName: r.displayName, photoURL: r.photoUrl! }))))
      .catch(() => { this.facesLoading = undefined; });
    return this.facesLoading;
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
  async uploadPhoto(slug: string, file: File, caption: string): Promise<{ id: string; pending: boolean }> {
    if (!this.auth.user()) throw new CommunityError('unauthenticated', MESSAGES['unauthenticated']);
    const { path, proof, width, height } = await this.photoStore.uploadPhoto(file);
    try {
      const r = await this.call<Row>('add_place_photo', {
        p_slug: slug, p_path: path, p_width: width, p_height: height, p_caption: caption, p_proof: proof,
      });
      const pending = !!r['pending'];
      if (!pending) this.userData.applyXpResult(this.toXp(r), 'Photo posted');
      this.analytics.event('photo_posted', { location_slug: slug, pending });
      return { id: r['id'] as string, pending };
    } catch (e) {
      // A file nothing points at is never shown and never cleaned up, so take it back.
      await this.photoStore.request('DELETE', path).catch(() => undefined);
      throw e;
    }
  }

  // The database row goes first; the photo files are then deleted from the photo server and a failure there is ignored (an orphan file stays in storage).
  async deletePost(type: PostType, id: string): Promise<void> {
    const r = await this.call<Row>('delete_post', { p_type: type, p_id: id });
    // A spot hands back its own file and its photos' (an admin may delete them all).
    const paths = (r['paths'] as string[] | undefined) ?? (r['path'] ? [r['path'] as string] : []);
    // The post is already gone from the map; a file left behind is only unreachable clutter.
    await Promise.all(paths.map(path => this.photoStore.request('DELETE', path).catch(() => undefined)));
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
  // The coordinates are the browser's own claim: the RPC cannot check them, so the on-site XP bonus can be claimed with made-up coordinates by calling the RPC directly.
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

  // ── Spots ──────────────────────────────────────────────────────────────────

  /** Reloaded when the account changes (a waiting spot is only its author's) or after `SPOTS_TTL`. */
  async loadMapSpots(force = false): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const uid = this.auth.user()?.id ?? null;
    if (!force && uid === this.spotsOwner && Date.now() - this.spotsAt < SPOTS_TTL) return;
    this.spotsOwner = uid;
    this.spotsAt = Date.now();
    try {
      const rows = await this.call<Row[]>('map_spots', {});
      if ((this.auth.user()?.id ?? null) !== uid) return;
      this.mapSpots.set((rows ?? []).map(r => this.toSpot(r)));
    } catch {
      this.spotsAt = 0;  // try again next time
    }
  }

  /** A spot's page; null when it is gone, or waiting and not the caller's. */
  async spot(id: string): Promise<SpotDetail | null> {
    const r = await this.call<Row | null>('spot_detail', { p_id: id });
    if (!r) return null;
    const near = r['near'] as Row | null;
    return {
      ...this.toSpot(r),
      url: this.photoUrl(r['path'] as string),
      width: (r['width'] as number | null) ?? null,
      height: (r['height'] as number | null) ?? null,
      note: (r['note'] as string) ?? '',
      createdAt: r['created_at'] as string,
      hidden: !!r['hidden'],
      liked: !!r['liked'],
      author: this.toAuthor(r['author'] as Row),
      with: this.toAuthors(r['with']),
      near: near ? { slug: near['slug'] as string, title: near['title'] as string, m: Number(near['m'] ?? 0) } : null,
      photos: ((r['photos'] as Row[]) ?? []).map(f => this.toSpotPhoto(f)),
      comments: ((r['comments'] as Row[]) ?? []).map(c => this.toComment(c)),
    };
  }

  /**
   * Adds a spot: the photo goes to the photo server, then the spot to the map. Resolves
   * `pending: true` when it waits for an admin (anyone but an admin): it pays once approved.
   */
  async addSpot(file: File, at: { lat: number; lon: number }, name: string, note: string): Promise<{ id: string; pending: boolean }> {
    if (!this.auth.user()) throw new CommunityError('unauthenticated', MESSAGES['unauthenticated']);
    const { path, proof, width, height } = await this.photoStore.uploadPhoto(file);
    try {
      const r = await this.call<Row>('add_spot', {
        p_lat: at.lat, p_lon: at.lon, p_path: path, p_width: width, p_height: height, p_proof: proof,
        p_name: name.trim() || null, p_note: note.trim(),
      });
      const pending = !!r['pending'];
      if (!pending) this.userData.applyXpResult(this.toXp(r), 'Spot added');
      this.analytics.event('spot_added', { pending, named: !!name.trim(), with_note: !!note.trim() });
      void this.loadMapSpots(true);
      return { id: r['id'] as string, pending };
    } catch (e) {
      await this.photoStore.request('DELETE', path).catch(() => undefined);
      throw e;
    }
  }

  /**
   * Adds my photo to a spot that is already on the map, credited to me. Resolves `pending: true`
   * when it waits for an admin (anyone but an admin); it pays once approved, once per spot.
   */
  async addSpotPhoto(spotId: string, file: File, caption: string): Promise<{ id: string; pending: boolean }> {
    if (!this.auth.user()) throw new CommunityError('unauthenticated', MESSAGES['unauthenticated']);
    const { path, proof, width, height } = await this.photoStore.uploadPhoto(file);
    try {
      const r = await this.call<Row>('add_spot_photo', {
        p_spot: spotId, p_path: path, p_width: width, p_height: height, p_proof: proof, p_caption: caption.trim(),
      });
      const pending = !!r['pending'];
      if (!pending) this.userData.applyXpResult(this.toXp(r), 'Photo added');
      this.analytics.event('spot_photo_added', { spot_id: spotId, pending });
      return { id: r['id'] as string, pending };
    } catch (e) {
      await this.photoStore.request('DELETE', path).catch(() => undefined);
      throw e;
    }
  }

  async commentOnSpot(spotId: string, body: string): Promise<SpotComment> {
    const r = await this.call<Row>('add_spot_comment', { p_spot: spotId, p_body: body });
    this.analytics.event('spot_comment', { spot_id: spotId });
    return this.toComment(r['comment'] as Row);
  }

  /** Removing a spot also takes it off the map at once. */
  async deleteSpot(id: string): Promise<void> {
    await this.deletePost('spot', id);
    this.mapSpots.update(list => list.filter(s => s.id !== id));
  }

  // ── Moderation (admin) ─────────────────────────────────────────────────────

  async adminQueue(): Promise<ModerationItem[]> {
    const rows = await this.call<Row[]>('admin_community_queue', { p_limit: 100 });
    return (rows ?? []).map(r => {
      const flags = { hidden: !!r['hidden'], reports: Number(r['reports'] ?? 0) };
      if (r['type'] === 'comment') {
        return {
          type: 'comment' as const, ...flags,
          id: r['id'] as string, spotId: r['spot_id'] as string, body: (r['body'] as string) ?? '',
          title: (r['title'] as string) ?? 'A spot', createdAt: r['created_at'] as string,
          author: this.toAuthor(r['author'] as Row),
        };
      }
      if (r['type'] === 'spot') {
        const nearSpot = r['near_spot'] as Row | null;
        const atPlace = r['at_place'] as Row | null;
        return {
          ...(this.toFeedItem(r) as FeedItem & { type: 'spot' }), ...flags,
          name: (r['name'] as string | null) ?? null, lat: Number(r['lat']), lon: Number(r['lon']),
          nearSpot: nearSpot ? { id: nearSpot['id'] as string, title: nearSpot['title'] as string, m: Number(nearSpot['m'] ?? 0) } : null,
          atPlace: atPlace ? { slug: atPlace['slug'] as string, title: atPlace['title'] as string, m: Number(atPlace['m'] ?? 0) } : null,
        };
      }
      return { ...this.toFeedItem(r), ...flags } as ModerationItem;
    });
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

  /**
   * An admin's decision on a waiting spot. Approved: on everyone's map with its author's name, and
   * their XP (`name` names or renames it). Not approved: removed, the author told why, the files deleted.
   */
  async adminReviewSpot(id: string, approve: boolean, note = '', name = ''): Promise<{ title?: string }> {
    const r = await this.call<Row>('admin_review_spot', { p_id: id, p_approve: approve, p_note: note, p_name: name.trim() || null });
    const path = r['path'] as string | undefined;
    if (path) await this.photoStore.request('DELETE', path).catch(() => undefined);
    void this.loadMapSpots(true);
    return { title: r['title'] as string | undefined };
  }

  /**
   * An admin's decision on a waiting photo of a spot. Approved: public, credited, its author paid
   * (once per spot) and told. Not approved: removed, its author told why, the files deleted.
   */
  async adminReviewSpotPhoto(id: string, approve: boolean, note = ''): Promise<void> {
    const r = await this.call<Row>('admin_review_spot_photo', { p_id: id, p_approve: approve, p_note: note });
    const path = r['path'] as string | undefined;
    if (path) await this.photoStore.request('DELETE', path).catch(() => undefined);
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  photoUrl(path: string): string {
    return this.photoStore.url(path);
  }

  /** One RPC call; a refusal in the JSON (`{error}`) and a transport error both throw. */
  // The only error handling for all RPCs above: the real error object (permission, server fault, timeout) is dropped, never logged, and always shown as "check your connection".
  private async call<T>(fn: string, args: Record<string, unknown>): Promise<T> {
    const { data, error, status } = await supabase.rpc(fn, args);
    if (error) {
      // Status 0 = the request never reached the server (offline, blocked, timed out): the only case where "check your
      // connection" is true. Anything else is ours (a refused permission, a function missing after a deploy), so it is
      // reported to Analytics as an exception with the function and code, and the visitor is not told to fix their Wi-Fi.
      if (status === 0) throw new CommunityError('network', 'No connection. Check your connection and try again.');
      this.analytics.event('exception', { description: `${fn}: ${error.code || status}`, fatal: false });
      throw new CommunityError(error.code || 'server', 'That did not work on our side. Try again in a moment.');
    }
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
    return { slug: v['slug'] as string, onsite: !!v['onsite'], verified: !!v['verified'], at: v['at'] as string, together: !!v['together'] };
  }

  private toAuthors(list: unknown): CommunityAuthor[] {
    return ((list as Row[] | null) ?? []).map(a => this.toAuthor(a));
  }

  private toTogetherPlace(p: Row): TogetherPlace {
    const path = (p['path'] as string | null) ?? null;
    return {
      kind: p['kind'] as TogetherPlace['kind'],
      slug: (p['slug'] as string | null) ?? null,
      spotId: (p['spot_id'] as string | null) ?? null,
      title: p['title'] as string,
      thumbUrl: path ? this.photoStore.thumbUrl(path) : null,
    };
  }

  private toPhoto(r: Row, slug: string): PlacePhoto {
    const path = r['path'] as string;
    return {
      id: r['id'] as string, slug, path,
      url: this.photoUrl(path),
      thumbUrl: this.photoStore.thumbUrl(path),
      width: (r['width'] as number | null) ?? null,
      height: (r['height'] as number | null) ?? null,
      caption: (r['caption'] as string) ?? '',
      likeCount: Number(r['like_count'] ?? 0),
      createdAt: r['created_at'] as string,
      liked: !!r['liked'],
      pending: !!r['pending'],
      featured: !!r['featured'],
      author: this.toAuthor(r['author'] as Row),
      with: this.toAuthors(r['with']),
    };
  }

  private toFeedItem(r: Row): FeedItem {
    const slug = r['slug'] as string;
    if (r['type'] === 'photo') return { type: 'photo', ...this.toPhoto(r, slug) };
    if (r['type'] === 'spot') {
      const spot: FeedSpot = { ...this.toPhoto(r, slug), title: r['title'] as string, commentCount: Number(r['comment_count'] ?? 0) };
      return { type: 'spot', ...spot };
    }
    if (r['type'] === 'spot_photo') {
      const photo: FeedSpotPhoto = { ...this.toPhoto(r, slug), spotId: r['spot_id'] as string, title: r['title'] as string };
      return { type: 'spot_photo', ...photo };
    }
    return { type: 'review', ...this.toReview(r, slug) };
  }

  private toSpot(r: Row): MapSpot {
    const path = r['path'] as string;
    return {
      id: r['id'] as string,
      lat: Number(r['lat']),
      lon: Number(r['lon']),
      path,
      thumbUrl: this.photoStore.thumbUrl(path),
      name: (r['name'] as string | null) ?? null,
      title: r['title'] as string,
      nearSlug: (r['near_slug'] as string | null) ?? null,
      likeCount: Number(r['like_count'] ?? 0),
      pending: !!r['pending'],
      mine: !!r['mine'],
    };
  }

  private toSpotPhoto(f: Row): SpotPhoto {
    const path = f['path'] as string;
    return {
      id: f['id'] as string,
      url: this.photoUrl(path),
      thumbUrl: this.photoStore.thumbUrl(path),
      width: (f['width'] as number | null) ?? null,
      height: (f['height'] as number | null) ?? null,
      caption: (f['caption'] as string) ?? '',
      createdAt: f['created_at'] as string,
      pending: !!f['pending'],
      mine: !!f['mine'],
      author: this.toAuthor(f['author'] as Row),
      with: this.toAuthors(f['with']),
    };
  }

  private toComment(c: Row): SpotComment {
    return {
      id: c['id'] as string,
      body: (c['body'] as string) ?? '',
      createdAt: c['created_at'] as string,
      mine: !!c['mine'],
      author: this.toAuthor(c['author'] as Row),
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
}
