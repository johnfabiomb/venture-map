// Route /malta/spot?id=<spot id> (public, prerendered shell; a side panel over the map). Reads RPC
// spot_detail through CommunityService.spot (callable by anyone: a waiting or hidden spot, and a
// waiting photo, only come back for their author or an admin) and map_spots for the map pins. Writes:
// toggle_like (shown as "Recommend"), add_spot_comment, add_spot_photo (R2 upload, then RPC) with
// tag_mates, delete (spot, photo, comment) and report_post. Talks to the map through MapBridgeService:
// spotsShown, focusSpot, extraSpot (a waiting spot only its author or an admin can open) and
// spotPhotoDraft (a photo picked on the map's tap card). Text is shown as interpolations, with line
// breaks kept by the text-multiline class.
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, OnDestroy, OnInit, PLATFORM_ID, computed, inject, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommunityError, MadeTag, PostType, SpotComment, SpotDetail, SpotPhoto } from '@map/core/models';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { SeoService } from '@map/core/services/seo.service';
import { TipsService } from '@map/core/services/tips.service';
import { TipBubbleComponent } from '@map/ui/tip-bubble/tip-bubble.component';
import { googleMapsPinUrl } from '@map/core/utils/geo.utils';
import { formatKm } from '@map/core/utils/nearby.util';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { ImageGalleryComponent } from '@map/ui/image-gallery/image-gallery.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { ShareButtonComponent } from '@map/ui/share-button/share-button.component';
import { PostAuthorComponent } from '@map/features/community/post-author/post-author.component';
import { PostMenuComponent } from '@map/features/community/post-menu/post-menu.component';
import { TagMatesComponent } from '@map/features/community/tag-mates/tag-mates.component';
import { TogetherSheetComponent } from '@map/features/community/together-sheet/together-sheet.component';
import { WithLineComponent } from '@map/features/community/with-line/with-line.component';
import { BASE_URL } from '@map/core/services/seo.config';

/** Time on someone's spot before the invitation to comment. */
const COMMENT_TIP_AFTER_MS = 8_000;
/** A photo picked on the map's tap card is picked up only by the spot page that opens right after. */
const DRAFT_FRESH_MS = 60_000;

/** The "..." menu is open on the spot itself, one of its photos or one of its comments. */
interface MenuTarget { type: Extract<PostType, 'spot' | 'spot_photo' | 'comment'>; id: string; own: boolean; canDelete: boolean; }

/**
 * One spot an explorer added (`/malta/spot?id=…`): their photo and every photo other explorers
 * added to it, each credited, where it is on the map, the recommendations and the conversation
 * under it. Waiting spots open only for their author and admins, who see that it is waiting;
 * photos, recommendations and comments open once it is approved. `?do=recommend|comment` (the
 * map's tap card) does that as the page opens.
 */
@Component({
  selector: 'app-spot-page',
  standalone: true,
  imports: [RouterLink, PanelShellComponent, ImageGalleryComponent, IconComponent, ShareButtonComponent, PostAuthorComponent, PostMenuComponent, TipBubbleComponent, TagMatesComponent, TogetherSheetComponent, WithLineComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './spot-page.component.html',
  styleUrl: './spot-page.component.scss',
})
export class SpotPageComponent implements OnInit, OnDestroy {
  private readonly route      = inject(ActivatedRoute);
  private readonly router     = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  private readonly analytics  = inject(AnalyticsService);
  private readonly seo        = inject(SeoService);
  private readonly isBrowser  = isPlatformBrowser(inject(PLATFORM_ID));
  readonly bridge             = inject(MapBridgeService);
  readonly auth               = inject(AuthService);
  readonly userData           = inject(UserDataService);
  readonly tips               = inject(TipsService);
  private readonly composer   = viewChild<ElementRef<HTMLTextAreaElement>>('composer');

  readonly spot    = signal<SpotDetail | null>(null);
  readonly state   = signal<'loading' | 'ready' | 'missing' | 'error'>('loading');
  readonly draft   = signal('');
  readonly sending = signal(false);
  readonly notice  = signal<string | null>(null);
  readonly menu    = signal<MenuTarget | null>(null);

  /** My photo of the spot, picked and not sent yet. */
  readonly photoFile    = signal<File | null>(null);
  readonly photoPreview = signal<string | null>(null);
  readonly photoCaption = signal('');
  readonly photoSending = signal(false);
  /** Who I was there with, sent with my photo, and the tags it made, offered as links to send. */
  readonly tagMates  = signal<string[]>([]);
  readonly tagInvite = signal(false);
  readonly together  = signal<{ tags: MadeTag[]; pending: boolean } | null>(null);

  readonly myId    = computed(() => this.auth.user()?.id ?? null);
  readonly isMine  = computed(() => !!this.spot() && this.spot()!.author.id === this.myId());
  /** Likes and comments need an approved spot that is on the map. */
  readonly open    = computed(() => !!this.spot() && !this.spot()!.pending && !this.spot()!.hidden);
  /** The finder's photo first, then everyone else's, each credited (my waiting ones say so). */
  readonly gallery = computed(() => {
    const s = this.spot();
    if (!s) return { src: [] as string[], credits: [] as string[] };
    return {
      src: [s.url, ...s.photos.map(p => p.url)],
      credits: [`Photo by ${s.author.name}`, ...s.photos.map(p => (p.pending ? 'Your photo, waiting for approval' : `Photo by ${p.author.name}`))],
    };
  });
  /** What an approved spot pays its finder, from xp_rules. */
  readonly spotXp = computed(() => this.community.rules().find(r => r.action === 'spot_added')?.xp ?? 0);
  /** What a photo of this spot still pays me: once per spot, and never on my own spot. */
  readonly photoXp = computed(() => {
    const s = this.spot();
    if (!s || this.isMine() || s.photos.some(p => p.mine)) return 0;
    return this.community.rules().find(r => r.action === 'spot_photo_added')?.xp ?? 0;
  });
  readonly mapsUrl = computed(() => (this.spot() ? googleMapsPinUrl(this.spot()!.lat, this.spot()!.lon) : ''));
  readonly shareUrl = computed(() => `${BASE_URL}/malta/spot/?id=${this.spot()?.id ?? ''}`);
  readonly formatKm = formatKm;

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private tipTimer?: ReturnType<typeof setTimeout>;
  private requestedId: string | null = null;

  ngOnInit(): void {
    this.seo.setPage('spot');
    if (!this.isBrowser) return;
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.spotsShown.set('always');
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => { if (loc) void this.router.navigate(['/malta/locations', loc.slug]); });
    // Dropping ?do= from the address (runAction) fires this again with the same id: the spot already shown is not reloaded.
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(q => {
        const id = q.get('id');
        if (id && id === this.requestedId && this.state() === 'ready') return;
        void this.load(id, q.get('do'));
      });
  }

  /** The page's "Try again": the id asked for, which a failed load has not forgotten. */
  retry(): void {
    void this.load(this.requestedId);
  }

  ngOnDestroy(): void {
    clearTimeout(this.noticeTimer);
    clearTimeout(this.tipTimer);
    this.tips.leave('spot-comment');
    this.clearPhoto();
  }

  // Starts by clearing the spot, so the page shows the skeleton while it loads.
  async load(id: string | null, action: string | null = null): Promise<void> {
    this.requestedId = id;
    this.state.set('loading');
    this.spot.set(null);
    this.menu.set(null);
    this.clearPhoto();
    if (!id) { this.state.set('missing'); return; }
    try {
      await this.auth.ready;
      const spot = await this.community.spot(id);
      if (!spot) { this.state.set('missing'); this.bridge.focusSpot.set(null); return; }
      this.spot.set(spot);
      this.state.set('ready');
      // Someone else's waiting or hidden spot (an admin checking it) is not in the map's list: add it while open.
      const listed = this.community.mapSpots().some(s => s.id === spot.id);
      this.bridge.extraSpot.set(listed ? null : spot);
      this.bridge.focusSpot.set({ id: spot.id, lat: spot.lat, lon: spot.lon });
      this.analytics.event('spot_view', { spot_id: spot.id, pending: spot.pending });
      this.scheduleCommentTip();
      this.takeDraft(spot.id);
      if (action) this.runAction(action);
    } catch {
      this.state.set('error');
    }
  }

  /** A photo picked on the map's tap card for this spot: ready to send here. */
  private takeDraft(spotId: string): void {
    const d = this.bridge.spotPhotoDraft();
    if (!d) return;
    this.bridge.spotPhotoDraft.set(null);
    if (d.spotId === spotId && Date.now() - d.at < DRAFT_FRESH_MS && this.open()) this.pickPhoto(d.file);
  }

  /** The tap card's Recommend and Comment, done as the page opens; the address is left clean. */
  private runAction(action: string): void {
    void this.router.navigate([], { queryParams: { do: null }, queryParamsHandling: 'merge', replaceUrl: true });
    const s = this.spot();
    if (!s || !this.open() || this.isMine()) return;
    if (action === 'recommend' && !s.liked) void this.toggleLike();
    if (action === 'comment') setTimeout(() => this.commentNow(), 300);
  }

  private commentNow(): void {
    if (!this.auth.isLoggedIn()) { this.signInToComment(); return; }
    const el = this.composer()?.nativeElement;
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    el?.focus({ preventScroll: true });
  }

  /** A while on someone else's spot without having said anything: invite a comment. */
  private scheduleCommentTip(): void {
    clearTimeout(this.tipTimer);
    this.tips.leave('spot-comment');
    this.tipTimer = setTimeout(() => {
      const s = this.spot();
      if (s && this.open() && !this.isMine() && !s.comments.some(c => c.mine)) this.tips.offer('spot-comment');
    }, COMMENT_TIP_AFTER_MS);
  }

  commentFromTip(): void {
    this.tips.acted('spot-comment');
    this.commentNow();
  }

  /** A like on a spot reads as a recommendation: "Recommended by 3 explorers". */
  async toggleLike(): Promise<void> {
    const s = this.spot();
    if (!s) return;
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to recommend the spots explorers find'); return; }
    try {
      const r = await this.community.toggleLike('spot', s.id);
      this.spot.set({ ...s, liked: r.liked, likeCount: r.likeCount });
      if (r.liked) this.say(`You recommend ${s.title}. Thanks!`);
    } catch (e) { this.say(e); }
  }

  // ── My photo of the spot ────────────────────────────────────────────────────

  onPhotoPicked(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) this.pickPhoto(file);
  }

  private pickPhoto(file: File): void {
    if (!file.type.startsWith('image/')) { this.say('Pick a photo.'); return; }
    this.clearPhoto();
    this.photoFile.set(file);
    this.photoPreview.set(URL.createObjectURL(file));
  }

  clearPhoto(): void {
    const url = this.photoPreview();
    if (url) URL.revokeObjectURL(url);
    this.photoFile.set(null);
    this.photoPreview.set(null);
    this.photoCaption.set('');
    this.tagMates.set([]);
    this.tagInvite.set(false);
  }

  async sendPhoto(): Promise<void> {
    const s = this.spot();
    const file = this.photoFile();
    if (!s || !file || this.photoSending()) return;
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to add your photo, with your name on it'); return; }
    this.photoSending.set(true);
    try {
      const { id, pending } = await this.community.addSpotPhoto(s.id, file, this.photoCaption());
      const mates = this.tagMates(), invite = this.tagInvite();
      this.clearPhoto();
      this.say(pending ? 'Thanks! Your photo shows here once it is approved.' : 'Your photo is on the spot.');
      // The photo is in whatever happens to the tags: a refused tag is said, never a lost photo.
      if (mates.length || invite) {
        try {
          const tags = await this.community.tagPhoto('spot_photo', id, mates, invite);
          if (tags.length) this.together.set({ tags, pending });
        } catch (e) { this.say(e); }
      }
      const fresh = await this.community.spot(s.id);
      if (fresh) this.spot.set(fresh);
    } catch (e) { this.say(e); }
    finally { this.photoSending.set(false); }
  }

  async send(): Promise<void> {
    const s = this.spot();
    const body = this.draft().trim();
    if (!s || !body || this.sending()) return;
    this.sending.set(true);
    try {
      const comment = await this.community.commentOnSpot(s.id, body);
      this.spot.set({ ...s, comments: [...s.comments, comment] });
      this.draft.set('');
      this.tips.acted('spot-comment');
    } catch (e) { this.say(e); }
    finally { this.sending.set(false); }
  }

  signInToComment(): void {
    this.auth.openLoginModal('Sign in to join the conversation');
  }

  openSpotMenu(): void {
    const s = this.spot();
    if (!s) return;
    this.menu.set({ type: 'spot', id: s.id, own: this.isMine(), canDelete: this.isMine() || this.userData.isAdmin() });
  }

  /** A photo of the spot: its author (or an admin) removes it, anyone else can report it. */
  openPhotoMenu(p: SpotPhoto): void {
    this.menu.set({ type: 'spot_photo', id: p.id, own: p.mine, canDelete: p.mine || this.userData.isAdmin() });
  }

  /** The spot's author may also remove comments on their own spot (the server checks it too). */
  openCommentMenu(c: SpotComment): void {
    this.menu.set({ type: 'comment', id: c.id, own: c.mine, canDelete: c.mine || this.isMine() || this.userData.isAdmin() });
  }

  async deletePost(): Promise<void> {
    const m = this.menu();
    const s = this.spot();
    this.menu.set(null);
    if (!m || !s) return;
    try {
      if (m.type === 'spot') {
        await this.community.deleteSpot(s.id);
        this.bridge.extraSpot.set(null);
        void this.router.navigate(['/malta']);
        return;
      }
      await this.community.deletePost(m.type, m.id);
      if (m.type === 'spot_photo') this.spot.set({ ...s, photos: s.photos.filter(p => p.id !== m.id) });
      else this.spot.set({ ...s, comments: s.comments.filter(c => c.id !== m.id) });
    } catch (e) { this.say(e); }
  }

  async reportPost(reason: string): Promise<void> {
    const m = this.menu();
    this.menu.set(null);
    if (!m) return;
    try {
      await this.community.report(m.type, m.id, reason);
      this.say('Thanks. We will take a look.');
    } catch (e) { this.say(e); }
  }

  onShared(): void {
    this.analytics.event('spot_shared', { spot_id: this.spot()?.id });
  }

  onMapsOpened(): void {
    this.analytics.event('spot_google_maps', { spot_id: this.spot()?.id });
  }

  close(): void {
    void this.router.navigate(['/malta']);
  }

  private say(e: unknown): void {
    const text = typeof e === 'string' ? e : e instanceof CommunityError ? e.message : 'Something went wrong. Try again.';
    this.notice.set(text);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 3500);
  }
}
