// Route /malta/passport (public, prerendered shell): one explorer's passport, found by ?u=<invite code>
// (shared links) or ?id=<user id> (in-app links); with neither it is the signed-in person's own, or
// the pitch for a guest. Reads RPC explorer_passport through CommunityService.passport (callable by
// anyone, signed in or not): author, invite code, XP, join date, every place they marked visited (with
// month only), up to 24 approved photos and spots, Top 8 mates, places explored together and, for a
// signed-in viewer, "with me". Writes: add / remove Malta Mate, like, delete own photo, report.
// Browser-side: a ?u= code is kept in localStorage (vm_ref, 7 days) for a guest so the owner is paid
// the referral XP when they join, and the story picture is drawn in a canvas (passport-card.util).
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, effect, inject, signal, untracked } from '@angular/core';
import { DatePipe, DecimalPipe, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, ExplorerPassport, Location, PlacePhoto } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { getLevel } from '@map/core/utils/level.utils';
import { nextMilestone, passportLink } from '@map/core/utils/passport.util';
import { renderPassportCard } from '@map/core/utils/passport-card.util';
import { renderTogetherCard } from '@map/core/utils/together-card.util';
import { rememberReferral } from '@map/core/utils/referral.util';
import { CURRENT_TOP_YEAR, TOP_PLACES, TOP_PLACES_PATH, TOP_PLACES_SIZE } from '@map/pages/top-places/top-places.data';
import { IconComponent } from '@map/ui/icon/icon.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { PhotoViewerComponent } from '@map/features/community/photo-viewer/photo-viewer.component';
import { PostMenuComponent } from '@map/features/community/post-menu/post-menu.component';
import { QuestCardComponent } from '@map/ui/quest-card/quest-card.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';

const ALL = locations as Location[];
const BY_SLUG = new Map(ALL.map(l => [l.slug, l]));
const BY_ID = new Map(ALL.map(l => [l.id, l]));
// Slugs of the current "30 Places" list (top-places.year.ts), for the "X of 30" count on the passport. Only the places
// revealed so far are in it, so the count is out of 30 while the list fills up.
const THIRTY = new Set(TOP_PLACES[CURRENT_TOP_YEAR].map(p => BY_ID.get(p.id)?.slug).filter((s): s is string => !!s));

/**
 * The Malta Passport: one explorer's stamps (every place they marked, gold once an approved
 * photo verified it), their photos and level. Yours to share as a story picture, which is
 * why it exists: a link to it is also your invitation, so a friend who joins from it pays
 * you the referral XP. `?u=` is an invite code (shared links), `?id=` an account (in-app
 * links); with neither it is your own, or the pitch to start one.
 */
@Component({
  selector: 'app-passport',
  standalone: true,
  imports: [DatePipe, DecimalPipe, RouterLink, IconComponent, UserAvatarComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent, QuestCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './passport.component.html',
  styleUrl: './passport.component.scss',
})
export class PassportComponent implements OnInit {
  private readonly seo        = inject(SeoService);
  private readonly route      = inject(ActivatedRoute);
  private readonly router     = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  private readonly analytics  = inject(AnalyticsService);
  private readonly isBrowser  = isPlatformBrowser(inject(PLATFORM_ID));
  readonly auth               = inject(AuthService);
  readonly userData           = inject(UserDataService);

  readonly totalPlaces = ALL.length;
  readonly totalThirty = TOP_PLACES_SIZE;
  readonly thirtyYear = CURRENT_TOP_YEAR;
  readonly thirtyPath = TOP_PLACES_PATH;

  /** Whose passport the address asks for; null = the visitor's own. */
  private readonly who = signal<{ id?: string; code?: string } | null>(null);
  private readonly paramsRead = signal(false);
  readonly passport = signal<ExplorerPassport | null>(null);
  readonly state    = signal<'loading' | 'ready' | 'missing' | 'guest' | 'error'>('loading');
  readonly viewer   = signal<number | null>(null);
  /** The place of the photo open in the viewer, which follows its swipes. */
  readonly viewerPlace = computed(() => {
    const i = this.viewer();
    const photo = i === null ? undefined : this.passport()?.photos[i];
    return photo ? this.placeTitle(photo.slug) : null;
  });
  readonly menu     = signal<{ photo: PlacePhoto; own: boolean } | null>(null);
  readonly sharing  = signal(false);
  readonly notice   = signal<string | null>(null);
  readonly mateBusy = signal(false);
  /** Removing a mate takes two taps: one tap is too easy to make by accident on a phone. */
  readonly confirmRemove = signal(false);
  /** A guest tapped "Add as Malta Mate": done as soon as they have signed in. */
  private pendingMate: string | null = null;

  readonly myId  = computed(() => this.auth.user()?.id ?? null);
  readonly own   = computed(() => !!this.passport() && this.passport()!.author.id === this.myId());
  readonly level = computed(() => getLevel(this.passport()?.author.level ?? 1));
  readonly firstName = computed(() => (this.passport()?.author.name ?? 'Explorer').split(/\s+/)[0]);

  readonly stamps = computed(() =>
    (this.passport()?.visited ?? []).map(v => ({ ...v, location: BY_SLUG.get(v.slug) }))
      .filter((v): v is typeof v & { location: Location } => !!v.location));
  readonly verified   = computed(() => this.stamps().filter(s => s.verified).length);
  readonly thirtyDone = computed(() => this.stamps().filter(s => THIRTY.has(s.slug)).length);
  readonly pct        = computed(() => Math.round(this.stamps().length / this.totalPlaces * 100));
  readonly milestone  = computed(() => nextMilestone(this.stamps().length, this.totalPlaces));
  readonly referXp    = computed(() => this.community.rules().find(r => r.action === 'friend_referred')?.xp ?? 0);

  /**
   * On someone else's passport: the places the visitor and they explored together, each with
   * a picture (a map place's own, a spot's photo) and where it opens.
   */
  readonly withMe = computed(() => {
    const w = this.passport()?.withMe;
    if (!w?.count) return null;
    const places = w.places.map(pl => {
      const loc = pl.slug ? BY_SLUG.get(pl.slug) : undefined;
      return {
        ...pl,
        thumb: loc ? (loc.thumb ?? loc.card ?? loc.img) : pl.thumbUrl,
        card: loc ? (loc.card ?? loc.img) : pl.thumbUrl,
        link: pl.kind === 'place' ? ['/malta/locations', pl.slug] : ['/malta/spot'],
        query: pl.kind === 'place' ? {} : { id: pl.spotId },
      };
    });
    return { count: w.count, places };
  });
  readonly sharingTogether = signal(false);

  constructor() {
    // One loader for both inputs: the address, and the account (signing in on the pitch shows
    // yours at once; on someone else's it refreshes what you liked).
    effect(() => {
      const who = this.who();
      const uid = this.myId();
      if (!this.paramsRead()) return;
      untracked(() => void this.load(who ?? (uid ? { id: uid } : null)));
    });
  }

  ngOnInit(): void {
    this.seo.setPage('passport');
    if (!this.isBrowser) return;
    void this.community.loadRules();
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q => {
      const code = q.get('u')?.trim() || undefined;
      const id = q.get('id')?.trim() || undefined;
      // Someone else's link brings them here: if this visitor joins, the owner is paid for it.
      if (code && !this.auth.isLoggedIn()) rememberReferral(code);
      this.who.set(code || id ? { code, id } : null);
      this.paramsRead.set(true);
    });
  }

  // No address and no account = the guest pitch. A missing passport (unknown id or code) is its own
  // state; a failed request is 'error'. After a guest signs in from "Add as Malta Mate" the pending
  // add is finished here, once the passport is back.
  async load(who: { id?: string; code?: string } | null): Promise<void> {
    if (!who) { this.passport.set(null); this.state.set('guest'); return; }
    this.state.set('loading');
    try {
      const p = await this.community.passport(who);
      this.passport.set(p);
      this.confirmRemove.set(false);
      this.state.set(p ? 'ready' : 'missing');
      if (p && this.pendingMate === p.author.id && this.myId() && p.mateStatus !== 'self') {
        this.pendingMate = null;
        if (p.mateStatus === 'none' || p.mateStatus === 'added_you') void this.addMate();
      }
    } catch {
      this.state.set('error');
    }
  }

  retry(): void {
    const uid = this.myId();
    void this.load(this.who() ?? (uid ? { id: uid } : null));
  }

  /** From a broken link to your own passport: the address loses the bad ?u= / ?id=, so a reload stays on yours. */
  openMine(): void {
    void this.router.navigate(['/malta/passport']);
  }

  startOwn(): void {
    this.auth.openLoginModal('Start your Malta Passport');
  }

  placeTitle(slug: string): string {
    return BY_SLUG.get(slug)?.title ?? slug;
  }

  firstOf(name: string): string {
    return name.split(/\s+/)[0];
  }

  /** The count on the card scrolls to the Top 8 (an anchor alone would change the address). */
  toMates(event: Event): void {
    event.preventDefault();
    document.getElementById('mates')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async addMate(): Promise<void> {
    const p = this.passport();
    if (!p || this.mateBusy()) return;
    if (!this.auth.isLoggedIn()) {
      this.pendingMate = p.author.id;
      this.auth.openLoginModal(`Join to add ${this.firstName()} as a Malta Mate`);
      return;
    }
    this.mateBusy.set(true);
    try {
      const status = await this.community.addMate(p.author.id);
      const count = p.mateCount + (status === 'mates' ? 1 : 0);
      this.passport.update(x => x && ({ ...x, mateStatus: status, mateCount: count }));
      this.say(status === 'mates' ? `You and ${this.firstName()} are Malta Mates.` : `Added. ${this.firstName()} gets a note to add you back.`);
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    } finally {
      this.mateBusy.set(false);
    }
  }

  async removeMate(): Promise<void> {
    const p = this.passport();
    if (!p || this.mateBusy()) return;
    if (!this.confirmRemove()) { this.confirmRemove.set(true); return; }
    this.mateBusy.set(true);
    try {
      await this.community.removeMate(p.author.id);
      const wasMates = p.mateStatus === 'mates';
      this.passport.update(x => x && ({
        ...x, mateStatus: 'none', mateCount: Math.max(0, x.mateCount - (wasMates ? 1 : 0)),
        topMates: x.topMates.filter(m => m.id !== this.myId()),
      }));
      this.say(wasMates ? 'Removed from your Malta Mates.' : 'Cancelled.');
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    } finally {
      this.mateBusy.set(false);
      this.confirmRemove.set(false);
    }
  }

  /** The story picture plus the link, through the phone's share sheet (Instagram, WhatsApp...). */
  async share(): Promise<void> {
    const p = this.passport();
    if (!p?.code || this.sharing()) return;
    this.sharing.set(true);
    const url = passportLink(p.code);
    const count = this.stamps().length;
    const text = count
      ? `I've explored ${count} ${count === 1 ? 'place' : 'places'} in Malta. Start your own Malta Passport:`
      : 'Start your own Malta Passport with me:';
    let method = 'link';
    try {
      const blob = await renderPassportCard({
        name: p.author.name,
        photo: p.author.photo,
        levelLine: `${this.level().name} · ${p.xp.toLocaleString('en')} XP`,
        visited: count,
        thirtyDone: this.thirtyDone(),
        thirtyYear: CURRENT_TOP_YEAR,
        stamps: this.stamps().map(s => s.location.card ?? s.location.img),
        hero: this.stamps()[0] ? (this.stamps()[0].location.card ?? this.stamps()[0].location.img) : '/assets/images/places/fomm.webp',  // a photo with no words on it, as the 30 Places page opens with
        footer: 'Start yours on johnfabiomb.com/malta',
      });
      const file = new File([blob], 'my-malta-passport.jpg', { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) {
        method = 'image';
        await navigator.share({ files: [file], title: 'My Malta Passport', text: `${text} ${url}` });
      } else {
        method = 'download';
        this.download(blob);
        await navigator.clipboard?.writeText(url).catch(() => undefined);
        this.say('Picture saved and link copied. Post the picture and paste the link.');
      }
      this.analytics.event('passport_shared', { places: count, method });
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return;  // the share sheet was closed
      await navigator.clipboard?.writeText(url).catch(() => undefined);
      this.say(e instanceof CommunityError ? e.message : 'The picture could not be made. Your link is copied instead.');
    } finally {
      this.sharing.set(false);
    }
  }

  /** "Our Malta": the two of you and the places you explored together, as a story picture. */
  async shareTogether(): Promise<void> {
    const p = this.passport(), w = this.withMe();
    if (!p || !w || this.sharingTogether()) return;
    this.sharingTogether.set(true);
    // My own passport link: a friend who joins from it pays me the referral.
    const url = this.userData.referralLink() ?? `${location.origin}/malta`;
    const text = `${this.firstName()} and I have explored ${w.count} ${w.count === 1 ? 'place' : 'places'} in Malta together. Start your Malta Passport:`;
    let method = 'link';
    try {
      const blob = await renderTogetherCard({
        a: { name: this.auth.userDisplayName() || 'Me', photo: this.auth.userPhotoURL() || null },
        b: { name: p.author.name, photo: p.author.photo },
        count: w.count,
        places: w.places.map(pl => pl.card).filter((src): src is string => !!src),
        footer: 'Explore Malta together on johnfabiomb.com/malta',
      });
      const file = new File([blob], 'our-malta.jpg', { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) {
        method = 'image';
        await navigator.share({ files: [file], title: 'Our Malta', text: `${text} ${url}` });
      } else {
        method = 'download';
        this.download(blob, 'our-malta.jpg');
        await navigator.clipboard?.writeText(url).catch(() => undefined);
        this.say('Picture saved and link copied. Post the picture and paste the link.');
      }
      this.analytics.event('together_shared', { places: w.count, method });
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return;
      await navigator.clipboard?.writeText(url).catch(() => undefined);
      this.say('The picture could not be made. Your link is copied instead.');
    } finally {
      this.sharingTogether.set(false);
    }
  }

  async copyLink(): Promise<void> {
    const code = this.passport()?.code;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(passportLink(code));
      this.say('Link copied.');
      this.analytics.event('passport_shared', { places: this.stamps().length, method: 'copy' });
    } catch {
      this.say('Could not copy. Long-press the address bar instead.');
    }
  }

  async toggleLike(photo: PlacePhoto): Promise<void> {
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to like photos'); return; }
    if (photo.author.id === this.myId()) { this.say("That's your own photo."); return; }
    try {
      const r = await this.community.toggleLike('photo', photo.id);
      this.passport.update(p => p && ({ ...p, photos: p.photos.map(x => x.id === photo.id ? { ...x, ...r } : x) }));
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    }
  }

  openMenu(photo: PlacePhoto): void {
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to report a photo'); return; }
    this.menu.set({ photo, own: photo.author.id === this.myId() });
  }

  async deletePhoto(): Promise<void> {
    const m = this.menu();
    if (!m) return;
    this.menu.set(null);
    this.viewer.set(null);
    try {
      await this.community.deletePost('photo', m.photo.id);
      this.passport.update(p => p && ({ ...p, photos: p.photos.filter(x => x.id !== m.photo.id), photoCount: p.photoCount - 1 }));
      this.say('Photo deleted.');
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    }
  }

  async reportPhoto(reason: string): Promise<void> {
    const m = this.menu();
    if (!m) return;
    this.menu.set(null);
    try {
      await this.community.report('photo', m.photo.id, reason);
      this.say('Thanks, I will take a look.');
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    }
  }

  private download(blob: Blob, name = 'my-malta-passport.jpg'): void {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private say(text: string): void {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 4000);
  }
}
