// The signed-in person's own record and everything derived from it: role, XP, level, saved places, e-mail preferences, phone,
// invite code, plus the "+N XP" pill and the level-up toast. Reads and writes the users table directly (column grants allow
// only display_name, photo_url, saved_locations, receive_updates, phone, email_tags); XP always goes through the RPC award_xp.
// Storage: localStorage vm_ud_<uid> (24 h copy of the record, cleared on sign-out), vm_saved_guest (a guest's saves),
// vm_saved_pending (saves not yet confirmed by the database). Used by almost every page; admin.guard.ts waits on whenLoaded().
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, firstValueFrom, of, timeout } from 'rxjs';
import { supabase } from '@map/core/config/supabase.config';
import { AuthService } from '@map/core/services/auth.service';
import { NotificationService } from '@map/core/services/notification.service';
import { PhotoStoreService } from '@map/core/services/photo-store.service';
import { UserRole } from '@map/core/models';
import { LevelDefinition, getLevel, getLevelForXp, getNextLevel, levelProgress } from '@map/core/utils/level.utils';
import { XpResult } from '@map/core/models';
import { passportLink } from '@map/core/utils/passport.util';

interface CachedUserData {
  savedLocations: string[];
  role: UserRole;
  level: number;
  xp: number;
  receiveUpdates: boolean;
  /** Email me when a mate tags me (absent in caches written before it existed). */
  emailTags?: boolean;
  createdAt: number | null;
  featureAccess?: { groups?: boolean };
  referralCode?: string | null;
  phone?: string | null;
}

// The record is shown from this cache first and refreshed from the database right after, so a cold open is instant.
const CACHE_KEY = 'vm_ud';
const CACHE_TTL = 24 * 60 * 60 * 1000;
/** A guest's saved places live on their phone until they sign in, then join the account. */
const GUEST_SAVED_KEY = 'vm_saved_guest';
/**
 * A signed-in person's saved list not yet confirmed by the database, per account. Written on
 * every change and cleared once the write lands, so a reload, a closed tab or a phone that
 * suspends the page inside the save debounce cannot lose a save: the next load sends it.
 * Deliberately not under CACHE_KEY, which signing out clears.
 */
const PENDING_SAVED_KEY = 'vm_saved_pending';

/** The "+30 XP" pill: why, how much, and an id so the same amount twice still re-shows. */
export interface XpToast { gained: number; reason: string; id: number; }

@Injectable({ providedIn: 'root' })
export class UserDataService {
  private readonly authService       = inject(AuthService);
  private readonly platformId        = inject(PLATFORM_ID);
  private readonly notificationService = inject(NotificationService);
  private readonly photoStore        = inject(PhotoStoreService);

  readonly savedLocations = signal<Set<string>>(new Set());
  readonly role           = signal<UserRole>(UserRole.Explorer);
  readonly level          = signal<number>(1);
  readonly xp             = signal<number>(0);
  readonly receiveUpdates = signal<boolean>(true);
  /** An email when a mate tags you in a photo; the tag also waits on Me either way. */
  readonly emailTags = signal<boolean>(true);
  readonly createdAt      = signal<number | null>(null);
  readonly referralCode   = signal<string | null>(null);
  readonly phone          = signal<string | null>(null);
  readonly levelUpToast   = signal<LevelDefinition | null>(null);
  readonly xpToast        = signal<XpToast | null>(null);

  readonly needsDisplayName = computed(() =>
    this.authService.isLoggedIn() &&
    !this.authService.user()?.user_metadata?.['full_name']
  );

  // groups !== false: Explore Together is open to everyone unless the user's feature_access says groups:false.
  private readonly _featureAccess = signal<{ groups?: boolean } | null>(null);
  readonly groupsUnlocked = computed(() => this._featureAccess()?.groups !== false);
  readonly isAdmin        = computed(() => this.role() === UserRole.Admin);
  readonly isGuide        = computed(() => this.role() === UserRole.Guide);
  readonly canSetPrice    = computed(() => this.isAdmin() || this.isGuide());

  /** XP is the only input: the same rule the database uses to store `level`. */
  // Admins always show the top level (6) whatever their XP.
  readonly levelInfo = computed((): LevelDefinition =>
    this.isAdmin() ? getLevel(6) : getLevelForXp(this.xp()));

  readonly xpProgress = computed(() => this.isAdmin() ? 1 : levelProgress(this.xp()));

  readonly nextLevelXp = computed((): number | null => {
    const next = getNextLevel(this.levelInfo().id);
    return next && !this.isAdmin() ? Math.max(0, next.minXp - this.xp()) : null;
  });

  readonly referralLink = computed(() => {
    const code = this.referralCode();
    return code ? passportLink(code) : null;
  });

  private saveDebounceTimer: ReturnType<typeof setTimeout> | null = null;
  private xpToastTimer?: ReturnType<typeof setTimeout>;
  private loadedUserId: string | null = null;
  /** The user whose record (role, XP, saves) has been applied, from the cache or the server. */
  private readonly loadedFor = signal<string | null>(null);
  private readonly loadedFor$ = toObservable(this.loadedFor);

  // Browser only. The effect below is the single place that loads or clears the record, keyed on the signed-in user's id.
  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Hidden is the last moment a phone reliably runs the page (app switch, tab close).
      document.addEventListener('visibilitychange', () => {
        const uid = this.loadedUserId;
        if (document.visibilityState === 'hidden' && uid && this.saveDebounceTimer !== null) void this.flushSaved(uid);
      });
      // A guest's phone-saved places show from the first frame; sign-in replaces them.
      this.savedLocations.set(this.readGuestSaved());
      effect(() => {
        const user = this.authService.user();
        const uid = user?.id ?? null;

        // React only to a change of *identity* (login / logout / account switch).
        // Supabase fires USER_UPDATED on every profile metadata edit (avatar,
        // display name), which re-runs this effect with the SAME user. Reloading
        // then would overwrite in-memory state (saved locations, XP, level) from
        // cache/DB — racing the 800ms save debounce and silently dropping recent
        // saves. The mutating methods already keep the signals + cache in sync.
        if (uid === this.loadedUserId) return;
        this.loadedUserId = uid;

        if (user) {
          this.loadUserData(user.id);
        } else {
          // Sign-out: `phone` and `loadedFor` are not reset here, unlike the fields below (phone stays in memory until the next record is applied).
          this.clearAllCaches();
          this.savedLocations.set(this.readGuestSaved());
          this.role.set(UserRole.Explorer);
          this.level.set(1);
          this.xp.set(0);
          this.receiveUpdates.set(true);
          this.emailTags.set(true);
          this.createdAt.set(null);
          this.referralCode.set(null);
          this._featureAccess.set(null);
        }
      });
    }
  }

  private readCache(uid: string): CachedUserData | null {
    try {
      const raw = localStorage.getItem(`${CACHE_KEY}_${uid}`);
      if (!raw) return null;
      const { data, ts } = JSON.parse(raw);
      if (Date.now() - ts > CACHE_TTL) return null;
      return data as CachedUserData;
    } catch { return null; }
  }

  private writeCache(uid: string, data: CachedUserData): void {
    try {
      localStorage.setItem(`${CACHE_KEY}_${uid}`, JSON.stringify({ data, ts: Date.now() }));
    } catch {}
  }

  private clearAllCaches(): void {
    try {
      Object.keys(localStorage)
        .filter(k => k.startsWith(CACHE_KEY))
        .forEach(k => localStorage.removeItem(k));
    } catch {}
  }

  private applyData(data: CachedUserData): void {
    this.savedLocations.set(new Set(data.savedLocations));
    this.role.set(data.role);
    this.level.set(data.level);
    this.xp.set(data.xp ?? 0);
    this.receiveUpdates.set(data.receiveUpdates);
    this.emailTags.set(data.emailTags ?? true);
    this.createdAt.set(data.createdAt);
    this._featureAccess.set(data.featureAccess ?? null);
    this.referralCode.set(data.referralCode ?? null);
    this.phone.set(data.phone ?? null);
  }

  // Throws when the database refuses the new address, so the dialog shows the failure instead of a photo nobody else sees.
  async uploadAvatar(file: File): Promise<void> {
    const user = this.authService.user();
    if (!user) throw new Error('Not authenticated');

    // On the photo server with every other uploaded photo (Cloudflare R2). Each upload gets a
    // new address, so nobody keeps seeing the old one from their cache; the old file is deleted.
    const form = new FormData();
    const compressed = await this.compressAvatar(file);
    form.append('photo', compressed, compressed.type === 'image/webp' ? 'avatar.webp' : 'avatar.jpg');
    const { url } = (await this.photoStore.request<{ url: string }>('POST', 'avatar', form))!;

    // The database first: it is what posts and passports read, and it checks the photo's host (users_photo_url_host).
    const { error } = await supabase.from('users').update({ photo_url: url }).eq('id', user.id);
    if (error) throw new Error('Could not save the photo');
    // Update auth user_metadata so userPhotoURL() signal refreshes everywhere
    await supabase.auth.updateUser({ data: { avatar_url: url } });
  }

  // Canvas-based compression: center-crop to 300×300, WebP @ 80% quality
  // Matches project thumbnail pipeline (convert-to-webp.js: quality 80, fit cover)
  private compressAvatar(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const SIZE = 300;
        const canvas = document.createElement('canvas');
        canvas.width = SIZE;
        canvas.height = SIZE;
        const ctx = canvas.getContext('2d')!;
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2;
        const sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, SIZE, SIZE);
        // Safari answers a WebP request with a PNG, which the photo server refuses: JPEG then.
        canvas.toBlob(webp => {
          if (webp?.type === 'image/webp') { resolve(webp); return; }
          canvas.toBlob(jpeg => jpeg ? resolve(jpeg) : reject(new Error('Compression failed')), 'image/jpeg', 0.85);
        }, 'image/webp', 0.80);
      };
      img.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('Image load failed')); };
      img.src = objectUrl;
    });
  }

  // Writes the name twice: users.display_name first (throws if refused), then the auth metadata.
  async updateProfile(data: { displayName: string; phone?: string | null }): Promise<void> {
    const user = this.authService.user();
    if (!user) throw new Error('Not authenticated');

    const name = data.displayName.trim();
    if (!name) throw new Error('Name is required');

    // The database first (posts, passports and rankings read users.display_name, which is capped at 60 characters),
    // and the auth metadata only once it is saved, so the header never shows a name nobody else sees.
    const update: Record<string, unknown> = { display_name: name };
    if (data.phone !== undefined) update['phone'] = data.phone || null;
    const { error } = await supabase.from('users').update(update).eq('id', user.id);
    if (error) throw new Error('Could not save the profile');

    // Update auth user_metadata so userDisplayName() signal updates everywhere
    await supabase.auth.updateUser({ data: { full_name: name } });

    if (data.phone !== undefined) this.phone.set(data.phone || null);
  }

  /**
   * Resolves once the signed-in person's record is applied, so `isAdmin()` and friends are
   * answers rather than defaults. Immediate for a guest; gives up after 8 s (offline), at
   * which point the defaults stand.
   */
  whenLoaded(): Promise<unknown> {
    const uid = this.authService.user()?.id;
    if (!uid) return Promise.resolve();
    return firstValueFrom(this.loadedFor$.pipe(
      filter(id => id === uid),
      timeout({ first: 8000, with: () => of(null) }),
    ));
  }

  // With a cache, the person is "loaded" at once and the refresh runs unawaited (its errors are swallowed); without one, loadedFor is set only after the fetch ends, even if it failed.
  private async loadUserData(uid: string): Promise<void> {
    const cached = this.readCache(uid);
    if (cached) {
      this.applyData(cached);
      this.loadedFor.set(uid);
      this.fetchAndApply(uid).catch(() => {});
      return;
    }
    try { await this.fetchAndApply(uid); } finally { this.loadedFor.set(uid); }
  }

  // Runs on every sign-in or page load (identity change). Error path: returns silently and keeps whatever is already shown.
  private async fetchAndApply(uid: string): Promise<void> {
    const { data, error } = await supabase
      .from('users')
      .select('saved_locations, role, level, xp, receive_updates, email_tags, feature_access, created_at, referral_code, phone')
      .eq('id', uid)
      .maybeSingle();

    // A query error (e.g. missing column) must never fall through to the upsert
    // path below — that upsert hardcodes role=Explorer and would overwrite admin.
    if (error) return;

    if (data) {
      const createdAt  = data['created_at'] ? new Date(data['created_at']).getTime() : null;
      const xp         = (data['xp'] as number) ?? 0;
      // A save the database never received (the page went away first) is newer than its copy.
      const pending    = this.readPendingSaved(uid);
      const savedSlugs = pending ?? (data['saved_locations'] as string[]) ?? [];

      const userData: CachedUserData = {
        savedLocations: savedSlugs,
        role:           (data['role'] as UserRole) ?? UserRole.Explorer,
        level:          data['level'] ?? 1,
        xp,
        receiveUpdates: data['receive_updates'] ?? true,
        emailTags:      data['email_tags'] ?? true,
        createdAt,
        featureAccess:  data['feature_access'] as { groups?: boolean } | undefined,
        referralCode:   (data['referral_code'] as string | null) ?? null,
        phone:          (data['phone'] as string | null) ?? null,
      };
      this.applyData(userData);
      this.writeCache(uid, userData);
      if (pending) void this.flushSaved(uid);

      // Fires one award_xp call per saved place at once (for an old account with 0 XP and a long list). Results are not shown as a toast.
      // Retroactive XP migration: award XP for already-saved locations (one-time)
      if (xp === 0 && savedSlugs.length > 0) {
        await Promise.all(
          savedSlugs.map(slug => supabase.rpc('award_xp', { p_action: 'location_saved', p_ref_id: slug })),
        );
        const { data: refreshed } = await supabase
          .from('users').select('xp, level').eq('id', uid).maybeSingle();
        if (refreshed) {
          const newXp    = (refreshed['xp'] as number) ?? 0;
          const newLevel = (refreshed['level'] as number) ?? 1;
          this.xp.set(newXp);
          this.level.set(newLevel);
          this.writeCache(uid, { ...userData, xp: newXp, level: newLevel });
        }
      }

      await this.mergeGuestSaved(uid, userData);

      // Daily active XP: once per calendar day (UTC, as the server checks it)
      // The server also dedupes this per day, so calling it on every load is harmless.
      const today = new Date().toISOString().split('T')[0];
      void this.awardXp('daily_active', today, 'Welcome back');
    } else {
      // handle_new_user trigger normally creates this row — upsert as fallback
      const user = this.authService.user()!;
      const now  = Date.now();
      const userData: CachedUserData = {
        savedLocations: [], role: UserRole.Explorer, level: 1, xp: 0, receiveUpdates: true, createdAt: now,
      };
      // role/level/xp are server-owned (column grants): the defaults apply. Insert-if-missing,
      // never a merge: a merge would ask to UPDATE id and email, which the grant refuses, and
      // Postgres checks that privilege even when the row turns out not to exist.
      await supabase.from('users').upsert({
        id:              uid,
        email:           user.email ?? '',
        display_name:    user.user_metadata?.['full_name'] ?? null,
        photo_url:       user.user_metadata?.['avatar_url'] ?? null,
        saved_locations: [],
        receive_updates: true,
      }, { onConflict: 'id', ignoreDuplicates: true });
      this.applyData(userData);
      this.writeCache(uid, userData);
    }
  }

  /**
   * Places saved as a guest join the account on sign-in (union, nothing lost), and
   * each newly saved one earns its XP like a save made while signed in.
   */
  private async mergeGuestSaved(uid: string, userData: CachedUserData): Promise<void> {
    const guest = this.readGuestSaved();
    if (!guest.size) return;
    const merged = [...new Set([...userData.savedLocations, ...guest])];
    const added = merged.filter(slug => !userData.savedLocations.includes(slug));
    this.writeGuestSaved(new Set());
    if (!added.length) return;
    this.savedLocations.set(new Set(merged));
    await supabase.from('users').update({ saved_locations: merged }).eq('id', uid);
    this.writeCache(uid, { ...userData, savedLocations: merged });
    for (const slug of added) await this.awardXp('location_saved', slug);
  }

  private readGuestSaved(): Set<string> {
    if (!isPlatformBrowser(this.platformId)) return new Set();
    try { return new Set(JSON.parse(localStorage.getItem(GUEST_SAVED_KEY) ?? '[]') as string[]); }
    catch { return new Set(); }
  }

  private writeGuestSaved(slugs: Set<string>): void {
    try {
      if (slugs.size) localStorage.setItem(GUEST_SAVED_KEY, JSON.stringify([...slugs]));
      else localStorage.removeItem(GUEST_SAVED_KEY);
    } catch {}
  }

  /** For actions the app witnesses itself (open, save, share, a new day). */
  // Errors and server refusals ("error" in the answer) are silent: no XP is shown and nothing is retried.
  async awardXp(action: string, refId?: string, reason?: string): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.authService.user()) return;

    const { data, error } = await supabase.rpc('award_xp', {
      p_action: action,
      p_ref_id: refId ?? null,
    });
    const r = data as Record<string, unknown> | null;
    if (error || !r || r['error']) return;
    this.applyXpResult(
      { gained: Number(r['gained'] ?? 0), xp: Number(r['xp'] ?? this.xp()), level: Number(r['level'] ?? this.level()) },
      reason,
    );
  }

  /**
   * Every XP-paying answer from the server comes through here: the signals and cache
   * follow the server's numbers, the "+N XP" pill shows when there is a reason to say,
   * and a new level gets its own moment and a notification.
   */
  // Not called for the XP read at sign-in (applyData sets the signals directly), so a login never produces a level-up toast.
  applyXpResult(result: XpResult, reason?: string): void {
    const user = this.authService.user();
    if (!user) return;
    const prevLevel = this.levelInfo().id;

    this.xp.set(result.xp);
    this.level.set(result.level);
    const cached = this.readCache(user.id);
    if (cached) this.writeCache(user.id, { ...cached, xp: result.xp, level: result.level });

    if (result.gained > 0 && reason) {
      clearTimeout(this.xpToastTimer);
      this.xpToast.set({ gained: result.gained, reason, id: Date.now() });
      this.xpToastTimer = setTimeout(() => this.xpToast.set(null), 2600);
    }

    const now = this.levelInfo();
    if (now.id > prevLevel && !this.isAdmin()) {
      this.levelUpToast.set(now);
      setTimeout(() => { if (this.levelUpToast()?.id === now.id) this.levelUpToast.set(null); }, 4000);
      void this.notificationService.createLevelUpNotification(now);
    }
  }

  // Guests: saved on the phone only. Signed in: the slug earns XP when added (the server decides if it pays), then the whole list is written back (debounced).
  async toggleSaveLocation(slug: string): Promise<void> {
    const user = this.authService.user();
    const isSaved = this.savedLocations().has(slug);
    this.savedLocations.update(s => {
      const n = new Set(s);
      isSaved ? n.delete(slug) : n.add(slug);
      return n;
    });

    if (!user) { this.writeGuestSaved(this.savedLocations()); return; }

    if (!isSaved) {
      void this.awardXp('location_saved', slug, 'Place saved');
    }

    this.persistSaved(user.id);
  }

  /**
   * Adds several places at once (a trip list a friend shared): one write, and no XP, which
   * is for choosing a place yourself, not for copying someone's list. Returns how many were new.
   */
  saveLocations(slugs: string[]): number {
    const before = this.savedLocations();
    const added = slugs.filter(s => !before.has(s));
    if (!added.length) return 0;
    this.savedLocations.set(new Set([...before, ...added]));
    const user = this.authService.user();
    if (user) this.persistSaved(user.id);
    else this.writeGuestSaved(this.savedLocations());
    return added.length;
  }

  /**
   * Debounced: a run of taps becomes one write of the whole list. The list is kept on the
   * device at once (cache + pending), so nothing waits on the timer to survive a reload.
   */
  // The whole list is written each time, so two tabs or devices saving at once overwrite each other (last write wins).
  private persistSaved(userId: string): void {
    const slugs = [...this.savedLocations()];
    this.writePendingSaved(userId, slugs);
    const cached = this.readCache(userId);
    if (cached) this.writeCache(userId, { ...cached, savedLocations: slugs });
    if (this.saveDebounceTimer !== null) clearTimeout(this.saveDebounceTimer);
    this.saveDebounceTimer = setTimeout(() => void this.flushSaved(userId), 800);
  }

  /** Sends the saved list now. A failed write keeps it pending, to be sent on the next load. */
  private async flushSaved(userId: string): Promise<void> {
    if (this.saveDebounceTimer !== null) { clearTimeout(this.saveDebounceTimer); this.saveDebounceTimer = null; }
    const slugs = [...this.savedLocations()];
    const { error } = await supabase.from('users').update({ saved_locations: slugs }).eq('id', userId);
    if (error) return;
    // Only clear what this write carried: a tap made while it was in flight is still pending.
    if (JSON.stringify(this.readPendingSaved(userId)) === JSON.stringify(slugs)) this.writePendingSaved(userId, null);
  }

  private readPendingSaved(uid: string): string[] | null {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SAVED_KEY) ?? '{}') as Record<string, string[]>;
      return Array.isArray(all[uid]) ? all[uid] : null;
    } catch { return null; }
  }

  private writePendingSaved(uid: string, slugs: string[] | null): void {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SAVED_KEY) ?? '{}') as Record<string, string[]>;
      if (slugs) all[uid] = slugs; else delete all[uid];
      if (Object.keys(all).length) localStorage.setItem(PENDING_SAVED_KEY, JSON.stringify(all));
      else localStorage.removeItem(PENDING_SAVED_KEY);
    } catch { /* private mode: the debounced write still runs */ }
  }

  isLocationSaved(slug: string): boolean {
    return this.savedLocations().has(slug);
  }

  // Optimistic, and put back if the database refuses, so the switch never shows a choice that was not saved.
  async setReceiveUpdates(value: boolean): Promise<void> {
    const user = this.authService.user();
    if (!user || this.receiveUpdates() === value) return;
    this.receiveUpdates.set(value);
    const { error } = await supabase.from('users').update({ receive_updates: value }).eq('id', user.id);
    if (error) { this.receiveUpdates.set(!value); return; }
    const cached = this.readCache(user.id);
    if (cached) this.writeCache(user.id, { ...cached, receiveUpdates: value });
  }

  async setEmailTags(value: boolean): Promise<void> {
    const user = this.authService.user();
    if (!user || this.emailTags() === value) return;
    this.emailTags.set(value);
    const { error } = await supabase.from('users').update({ email_tags: value }).eq('id', user.id);
    if (error) { this.emailTags.set(!value); return; }
    const cached = this.readCache(user.id);
    if (cached) this.writeCache(user.id, { ...cached, emailTags: value });
  }
}
