// The explorers' section of a place page (mounted by location-detail). Reads RPC place_community
// through CommunityService.getPlace (rating, reviews, approved photos, "mine": my visit, review and
// waiting photos) and the XP rules. Writes through CommunityService: mark_visited (sends my GPS fix,
// the server measures the distance), post_review, uploadPhoto (R2 worker, then RPC add_place_photo)
// with tag_mates for the tagged mates, like, delete and report. All XP numbers shown are the
// server's rules (xp_rules); the server decides what is really paid. A photo with approved_at
// empty is only returned to its own author, so "mine.pendingPhotos" counts waiting photos while
// the public list shows approved ones.
import { ChangeDetectionStrategy, Component, ElementRef, Injector, OnDestroy, PLATFORM_ID, afterNextRender, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommunityService } from '@map/core/services/community.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { TipsService } from '@map/core/services/tips.service';
import { TipBubbleComponent } from '@map/ui/tip-bubble/tip-bubble.component';
import { CommunityError, MadeTag, PlaceCommunity, PlacePhoto, PlaceReview, PostType } from '@map/core/models';
import { haversineM } from '@map/core/utils/geo.utils';
import { IconComponent } from '@map/ui/icon/icon.component';
import { StarRatingComponent } from '@map/ui/star-rating/star-rating.component';
import { PostAuthorComponent } from '@map/features/community/post-author/post-author.component';
import { PhotoViewerComponent } from '@map/features/community/photo-viewer/photo-viewer.component';
import { PostMenuComponent } from '@map/features/community/post-menu/post-menu.component';
import { TagMatesComponent } from '@map/features/community/tag-mates/tag-mates.component';
import { TogetherSheetComponent } from '@map/features/community/together-sheet/together-sheet.component';

/** Matches the server's on-site radius in mark_visited(). */
const ONSITE_M = 400;
// Characters a review needs for the "words" XP: the same 40 the server checks in post_review.
const REVIEW_XP_CHARS = 40;

interface MenuTarget { type: PostType; id: string; own: boolean; }

/**
 * "From explorers" on a place page: the community rating, your photo (the proof of a
 * visit: once an admin approves it, the place counts as a verified visit), "I've been
 * here" (with an on-the-spot bonus), a review, photos and likes. Guests see everything;
 * any action asks them to sign in, saying what for. The place page's "Been here?" bar
 * button drives the same actions through choosePhoto(), startRating() and markVisited().
 */
@Component({
  selector: 'app-place-community',
  standalone: true,
  imports: [FormsModule, IconComponent, StarRatingComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent, TipBubbleComponent, TagMatesComponent, TogetherSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './place-community.component.html',
  styleUrl: './place-community.component.scss',
})
export class PlaceCommunityComponent implements OnDestroy {
  readonly slug  = input.required<string>();
  readonly title = input.required<string>();
  readonly lat   = input.required<number>();
  readonly lon   = input.required<number>();
  /** The visitor's position when the map has a GPS fix. */
  readonly userLat = input<number | null>(null);
  readonly userLon = input<number | null>(null);

  private readonly community  = inject(CommunityService);
  readonly auth               = inject(AuthService);
  private readonly userData   = inject(UserDataService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector   = inject(Injector);

  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');
  private readonly sectionEl = viewChild<ElementRef<HTMLElement>>('section');
  private readonly rateEl    = viewChild<ElementRef<HTMLElement>>('rateBox');
  private readonly draftEl   = viewChild<ElementRef<HTMLElement>>('draftBox');

  readonly data    = signal<PlaceCommunity | null>(null);
  readonly loading = signal(true);
  readonly failed  = signal(false);
  readonly busy    = signal<'visit' | 'review' | 'photo' | null>(null);
  /** One line under the actions: what just happened, or what went wrong. */
  readonly notice  = signal<{ text: string; error: boolean } | null>(null);

  readonly draftRating = signal(0);
  readonly draftBody   = signal('');
  readonly writing     = signal(false);

  readonly photoDraft = signal<{ file: File; preview: string } | null>(null);
  readonly photoCaption = signal('');
  /** Who the photo's author was with (mate ids), and whether to make an invite link for a friend. */
  readonly tagMates = signal<string[]>([]);
  /** This week's together quest is on this place: the XP a tag that gets a yes adds for you both. */
  readonly togetherQuest = computed(() => {
    const q = this.community.quest();
    return q?.together && !q.done && q.slugs.includes(this.slug()) ? q.xp : 0;
  });
  readonly tagInvite = signal(false);
  /** The tags just made, offered as links to send. */
  readonly together = signal<{ tags: MadeTag[]; pending: boolean } | null>(null);

  readonly viewerIndex = signal<number | null>(null);
  readonly menu = signal<MenuTarget | null>(null);
  /** Briefly true when "Rate it" was picked from the bar, to point at the stars. */
  readonly rateCalled = signal(false);

  readonly isAdmin = this.userData.isAdmin;
  readonly myId = computed(() => this.auth.user()?.id ?? null);

  readonly near = computed(() => {
    const la = this.userLat(), lo = this.userLon();
    return la !== null && lo !== null && haversineM(la, lo, this.lat(), this.lon()) <= ONSITE_M;
  });

  /** XP an action pays, from the server's rules (hidden until they load). */
  readonly xp = computed(() => {
    const m = new Map(this.community.rules().map(r => [r.action, r.xp]));
    return (action: string) => m.get(action) ?? 0;
  });

  readonly bodyLeft = computed(() => Math.max(0, REVIEW_XP_CHARS - this.draftBody().trim().length));
  readonly mine = computed(() => this.data()?.mine ?? null);
  readonly tips = inject(TipsService);

  /**
   * What my next photo pays once approved: the photo (three per place), plus, the first
   * time, the visit (unless already marked) and the verified-visit bonus. A photo already
   * waiting has the bonus spoken for.
   */
  readonly photoReward = computed(() => {
    const x = this.xp(), m = this.mine();
    const photo = !m || m.photoXpLeft > 0 ? x('photo_posted') : 0;
    if (m && (m.verified || m.pendingPhotos > 0)) return photo;
    return photo + (m?.visited ? 0 : x('place_visited')) + x('place_visit_verified');
  });
  /** What "I've been here" pays now: the visit, plus the on-the-spot bonus within 400 m. */
  readonly visitReward = computed(() => {
    const x = this.xp(), m = this.mine();
    if (m?.visited) return m.onsite || !this.near() ? 0 : x('place_visited_onsite');
    return x('place_visited') + (this.near() ? x('place_visited_onsite') : 0);
  });
  readonly rateReward = computed(() => this.mine()?.review ? 0 : this.xp()('place_rated'));
  /** My photo would verify the visit: nothing verified it yet and none of mine is waiting. */
  readonly photoVerifies = computed(() => { const m = this.mine(); return !m || (!m.verified && !m.pendingPhotos); });
  /** Reviews with words first: a bare star rating says less than a sentence. */
  readonly reviews = computed(() => (this.data()?.reviews ?? []).filter(r => r.body.trim()));
  readonly menuNoun = computed(() => this.menu()?.type ?? 'photo');

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private rateTimer?: ReturnType<typeof setTimeout>;
  private loadSeq = 0;
  private loadedSlug: string | null = null;

  constructor() {
    if (isPlatformBrowser(this.platformId)) void this.community.loadRules();
    // Reload when the place or the signed-in person changes ("mine" depends on both).
    effect(() => {
      const slug = this.slug();
      this.auth.userId();
      untracked(() => void this.load(slug));
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.noticeTimer);
    clearTimeout(this.rateTimer);
    this.tips.leave('rate-after-visit');
    const draft = this.photoDraft();
    if (draft) URL.revokeObjectURL(draft.preview);
  }

  /** Scrolls the section into view: what the bar's actions just did shows here. */
  reveal(): void {
    this.scrollTo(this.sectionEl(), 'start');
  }

  async load(slug = this.slug()): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const seq = ++this.loadSeq;
    this.failed.set(false);
    // A different place starts from the skeleton; a refresh of the same one keeps what is on screen.
    if (this.loadedSlug !== slug) { this.data.set(null); this.loading.set(true); this.writing.set(false); this.cancelPhoto(); }
    try {
      const data = await this.community.getPlace(slug);
      if (seq !== this.loadSeq) return;
      this.loadedSlug = slug;
      this.data.set(data);
      const review = data.mine?.review;
      if (!this.writing()) {
        this.draftRating.set(review?.rating ?? 0);
        this.draftBody.set(review?.body ?? '');
      }
    } catch {
      if (seq === this.loadSeq) this.failed.set(true);
    } finally {
      if (seq === this.loadSeq) this.loading.set(false);
    }
  }

  // ── Been here ──────────────────────────────────────────────────────────────

  async markVisited(): Promise<void> {
    if (!this.signedIn(`Sign in to mark ${this.title()} as visited`)) return;
    this.busy.set('visit');
    try {
      const coords = await this.locate();
      const { onsite } = await this.community.markVisited(this.slug(), coords);
      this.say(onsite ? 'Checked in on the spot. Enjoy it!' : 'Marked as visited.');
      await this.load();
      // Just been there, the best moment to ask how it was (only if they have not rated it yet).
      if (!this.mine()?.review) this.tips.offer('rate-after-visit');
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(null);
    }
  }

  async unmarkVisited(): Promise<void> {
    this.busy.set('visit');
    try {
      const { verified } = await this.community.unmarkVisited(this.slug());
      if (verified) this.say('Your approved photo shows you were here, so this visit stays.');
      await this.load();
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(null);
    }
  }

  /**
   * The map's GPS fix when it has one; otherwise ask the browser (the visitor just
   * tapped "I've been here", so a location prompt makes sense). No fix in 6 s, or a
   * refusal, still marks the visit, just without the on-site bonus.
   */
  private locate(): Promise<{ lat: number; lon: number } | null> {
    const la = this.userLat(), lo = this.userLon();
    if (la !== null && lo !== null) return Promise.resolve({ lat: la, lon: lo });
    if (!navigator.geolocation) return Promise.resolve(null);
    return new Promise(resolve => navigator.geolocation.getCurrentPosition(
      p => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 120000 },
    ));
  }

  // ── Review ─────────────────────────────────────────────────────────────────

  /** "Rate it" from the bar: brings the stars into view and points at them. */
  rateFromTip(): void {
    this.tips.acted('rate-after-visit');
    this.startRating();
  }

  startRating(): void {
    if (!this.signedIn(`Sign in to rate ${this.title()}`)) return;
    clearTimeout(this.rateTimer);
    this.rateCalled.set(true);
    this.rateTimer = setTimeout(() => this.rateCalled.set(false), 1600);
    this.scrollTo(this.rateEl(), 'center');
  }

  pickRating(n: number): void {
    if (!this.signedIn(`Sign in to rate ${this.title()}`)) return;
    this.draftRating.set(n);
    this.writing.set(true);
  }

  cancelReview(): void {
    const review = this.mine()?.review;
    this.draftRating.set(review?.rating ?? 0);
    this.draftBody.set(review?.body ?? '');
    this.writing.set(false);
  }

  async submitReview(): Promise<void> {
    if (!this.signedIn(`Sign in to review ${this.title()}`)) return;
    if (this.draftRating() < 1) { this.say('Tap the stars to rate it first.', true); return; }
    this.busy.set('review');
    try {
      await this.community.postReview(this.slug(), this.draftRating(), this.draftBody());
      this.writing.set(false);
      this.say('Thanks! Your review is up.');
      await this.load();
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(null);
    }
  }

  // ── Photos ─────────────────────────────────────────────────────────────────

  choosePhoto(): void {
    if (!this.signedIn(`Sign in to post your photo of ${this.title()}`)) return;
    this.fileInput()?.nativeElement.click();
  }

  onPhotoPicked(e: Event): void {
    const el = e.target as HTMLInputElement;
    const file = el.files?.[0];
    el.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) { this.say('That is not a photo.', true); return; }
    const old = this.photoDraft();
    if (old) URL.revokeObjectURL(old.preview);
    this.photoDraft.set({ file, preview: URL.createObjectURL(file) });
    this.photoCaption.set('');
    this.tagMates.set([]);
    this.tagInvite.set(false);
    // Picked from the bar, the draft may be far below: bring "Post photo" into view.
    afterNextRender(() => this.scrollTo(this.draftEl(), 'center'), { injector: this.injector });
  }

  cancelPhoto(): void {
    const draft = this.photoDraft();
    if (draft) URL.revokeObjectURL(draft.preview);
    this.photoDraft.set(null);
  }

  async postPhoto(): Promise<void> {
    const draft = this.photoDraft();
    if (!draft) return;
    this.busy.set('photo');
    // Taken before the upload: afterwards the data reloads and the "first photo" bonus is spoken for.
    const reward = this.photoReward();
    try {
      const { id, pending } = await this.community.uploadPhoto(this.slug(), draft.file, this.photoCaption());
      const mates = this.tagMates(), invite = this.tagInvite();
      this.cancelPhoto();
      // The line under the actions already says it waits for approval and what that brings.
      if (!pending) this.say('Photo posted. Thanks for sharing it!');
      else this.say(`Thanks for sharing it!${reward ? ` +${reward} XP once it is approved.` : ''}`, false, 6000);
      // The photo is up whatever happens to the tags: a refused tag is said, never a lost photo.
      if (mates.length || invite) {
        try {
          const tags = await this.community.tagPhoto('photo', id, mates, invite);
          if (tags.length) this.together.set({ tags, pending });
        } catch (e) {
          this.fail(e);
        }
      }
      await this.load();
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(null);
    }
  }

  // ── Likes, menu ────────────────────────────────────────────────────────────

  async toggleLike(type: PostType, item: PlacePhoto | PlaceReview): Promise<void> {
    if (!this.signedIn('Sign in to like posts')) return;
    if (item.author.id === this.myId()) { this.say("That's your own post.", true); return; }
    const before = { liked: item.liked, likeCount: item.likeCount };
    this.patch(type, item.id, { liked: !before.liked, likeCount: before.likeCount + (before.liked ? -1 : 1) });
    try {
      this.patch(type, item.id, await this.community.toggleLike(type, item.id));
    } catch (e) {
      this.patch(type, item.id, before);
      this.fail(e);
    }
  }

  openMenu(type: PostType, item: PlacePhoto | PlaceReview): void {
    if (!this.signedIn('Sign in to report a post')) return;
    this.menu.set({ type, id: item.id, own: item.author.id === this.myId() });
  }

  async deletePost(): Promise<void> {
    const m = this.menu();
    if (!m) return;
    this.menu.set(null);
    this.viewerIndex.set(null);
    try {
      await this.community.deletePost(m.type, m.id);
      if (m.type === 'review' && m.own) this.cancelReview();
      this.say(m.type === 'photo' ? 'Photo deleted.' : 'Review deleted.');
      await this.load();
    } catch (e) {
      this.fail(e);
    }
  }

  async reportPost(reason: string): Promise<void> {
    const m = this.menu();
    if (!m) return;
    this.menu.set(null);
    try {
      await this.community.report(m.type, m.id, reason);
      this.say('Thanks, I will take a look.');
    } catch (e) {
      this.fail(e);
    }
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  private patch(type: PostType, id: string, change: { liked: boolean; likeCount: number }): void {
    const d = this.data();
    if (!d) return;
    this.data.set(type === 'photo'
      ? { ...d, photos: d.photos.map(p => p.id === id ? { ...p, ...change } : p) }
      : { ...d, reviews: d.reviews.map(r => r.id === id ? { ...r, ...change } : r) });
  }

  private signedIn(reason: string): boolean {
    if (this.auth.isLoggedIn()) return true;
    this.auth.openLoginModal(reason);
    return false;
  }

  private say(text: string, error = false, ms = error ? 5000 : 3500): void {
    clearTimeout(this.noticeTimer);
    this.notice.set({ text, error });
    this.noticeTimer = setTimeout(() => this.notice.set(null), ms);
  }

  private scrollTo(el: ElementRef<HTMLElement> | undefined, block: ScrollLogicalPosition): void {
    el?.nativeElement.scrollIntoView({ behavior: 'smooth', block });
  }

  private fail(e: unknown): void {
    if (e instanceof CommunityError && e.code === 'unauthenticated') { this.auth.openLoginModal(); return; }
    this.say(e instanceof CommunityError ? e.message : 'Something went wrong. Try again.', true);
  }
}
