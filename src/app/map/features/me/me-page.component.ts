// Route /malta/me (a side panel on the map, prerendered shell): the account page. Signed in: level and
// XP (UserDataService), my counts, visited places and spots found (RPC my_community), Malta Mates and
// who added me (my_mates), mates' tags waiting for my yes (my_tags), the invite link, the two email
// switches (users.receive_updates, users.email_tags through UserDataService), notifications count,
// Edit profile and Sign out. Writes: answer_tag, add_mate / remove_mate, the switches. A guest gets
// the sign-in pitch (explorer faces, benefits) plus the places saved on this phone.
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, Location, Mate, MyCommunity, MyMates, WaitingTag } from '@map/core/models';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { BenefitsListComponent } from '@map/ui/benefits-list/benefits-list.component';
import { ExplorerFacesComponent } from '@map/ui/explorer-faces/explorer-faces.component';
import { AppModalComponent } from '@map/ui/modal/app-modal.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { NotificationService } from '@map/core/services/notification.service';
import { LevelsModalService } from '@map/core/services/levels-modal.service';
import { EditProfileModalService } from '@map/core/services/edit-profile-modal.service';
import { SeoService } from '@map/core/services/seo.service';
import { getNextLevel } from '@map/core/utils/level.utils';
import { WRAPPED_YEAR, wrappedOpen } from '@map/core/utils/wrapped.util';
import { version } from '../../../../../package.json';

const ALL = locations as Location[];
const BY_SLUG = new Map(ALL.map(l => [l.slug, l]));
const FACEBOOK_GROUP = 'https://www.facebook.com/groups/880861094358776';

/**
 * "Me": everything about you in one place. Your level and how to climb, what you have
 * done on the map, your saved and visited places, inviting a friend, and the account
 * settings that used to hide in the footer's pop-up. A guest gets the reasons to sign
 * in and the places they saved on this phone.
 */
@Component({
  selector: 'app-me-page',
  standalone: true,
  imports: [DecimalPipe, RouterLink, PanelShellComponent, UserAvatarComponent, IconComponent, BenefitsListComponent, AppModalComponent, ExplorerFacesComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './me-page.component.html',
  styleUrl: './me-page.component.scss',
})
export class MePageComponent implements OnInit {
  readonly bridge            = inject(MapBridgeService);
  readonly auth              = inject(AuthService);
  readonly userData          = inject(UserDataService);
  readonly notifications     = inject(NotificationService);
  readonly levelsModal       = inject(LevelsModalService);
  readonly editProfileModal  = inject(EditProfileModalService);
  private readonly community = inject(CommunityService);
  private readonly seo       = inject(SeoService);
  private readonly router    = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly version = version;
  readonly facebookGroup = FACEBOOK_GROUP;
  readonly totalPlaces = ALL.length;
  readonly wrappedYear = WRAPPED_YEAR;
  readonly wrappedOpen = wrappedOpen();

  readonly stats = signal<MyCommunity | null>(null);
  /** The counts could not load: the row is hidden rather than showing zeros that are not true. */
  readonly statsFailed = signal(false);
  /** My Malta Mates and who added me; null until loaded, and left out if it fails. */
  readonly mates = signal<MyMates | null>(null);
  readonly mateBusy = signal<string | null>(null);
  /** Mates who tagged me in a photo and wait for my yes. */
  readonly tagsWaiting = signal<WaitingTag[]>([]);
  readonly tagBusy = signal<string | null>(null);
  /** What the last answer did, under the list. */
  readonly tagNote = signal<string | null>(null);
  readonly copied = signal(false);
  readonly signOutState = signal<'idle' | 'busy' | 'done'>('idle');

  readonly level = this.userData.levelInfo;
  readonly next = computed(() => getNextLevel(this.level().id));
  readonly toGo = computed(() => Math.max(0, (this.next()?.minXp ?? 0) - this.userData.xp()));
  readonly pct = computed(() => Math.round(this.userData.xpProgress() * 100));

  readonly saved = computed(() =>
    [...this.userData.savedLocations()].map(s => BY_SLUG.get(s)).filter((l): l is Location => !!l));
  readonly visited = computed(() =>
    (this.stats()?.visited ?? []).map(v => ({ ...v, location: BY_SLUG.get(v.slug) }))
      .filter((v): v is typeof v & { location: Location } => !!v.location));
  readonly referXp = computed(() => this.community.rules().find(r => r.action === 'friend_referred')?.xp ?? 0);

  constructor() {
    // Signing in (or out) on this page swaps the guest view for yours without a reload.
    effect(() => {
      const signedIn = this.auth.isLoggedIn();
      untracked(() => signedIn
        ? (void this.loadStats(), void this.loadMates(), void this.loadTags())
        : (this.stats.set(null), this.statsFailed.set(false), this.mates.set(null), this.tagsWaiting.set([])));
    });
  }

  ngOnInit(): void {
    this.seo.setPage('me');
    if (!isPlatformBrowser(this.platformId)) return;
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => { if (loc) this.openPlace(loc); });
  }

  private async loadStats(): Promise<void> {
    this.statsFailed.set(false);
    try { this.stats.set(await this.community.myCommunity()); } catch { this.statsFailed.set(true); /* the rest of the page works without them */ }
  }

  private async loadMates(): Promise<void> {
    try { this.mates.set(await this.community.myMates()); } catch { this.mates.set(null); }
  }

  private async loadTags(): Promise<void> {
    try { this.tagsWaiting.set(await this.community.myTags()); } catch { this.tagsWaiting.set([]); /* the link in the note still works */ }
  }

  /** The tag's photo, or the place's own picture while the photo waits for approval. */
  tagThumb(t: WaitingTag): string | null {
    if (t.thumbUrl) return t.thumbUrl;
    const loc = t.slug ? BY_SLUG.get(t.slug) : undefined;
    return loc?.thumb ?? loc?.card ?? null;
  }

  async answerTag(t: WaitingTag, yes: boolean): Promise<void> {
    this.tagBusy.set(t.id);
    try {
      const r = await this.community.answerTag(t.token, yes);
      this.tagsWaiting.update(list => list.filter(x => x.id !== t.id));
      const who = this.firstOf(t.tagger.name);
      this.tagNote.set(!yes ? `Done. ${who} sees it was not you.`
        : r.state === 'settled' ? `You explored ${t.title} with ${who}.`
        : `Thanks. It counts once ${who}'s photo is approved.`);
      if (yes && t.kind === 'place') void this.loadStats();
    } catch (e) {
      this.tagNote.set(e instanceof CommunityError ? e.message : 'Something went wrong. Try again.');
      void this.loadTags();
    } finally {
      this.tagBusy.set(null);
    }
  }

  firstOf(name: string): string {
    return name.split(/\s+/)[0];
  }

  // A refused add (a CommunityError) shows no message: the row just stays. Only an unexpected
  // error reloads the list.
  async addBack(m: Mate): Promise<void> {
    this.mateBusy.set(m.id);
    try {
      const status = await this.community.addMate(m.id);
      this.mates.update(mm => mm && ({
        ...mm,
        addedYou: mm.addedYou.filter(x => x.id !== m.id),
        mates: status === 'mates' ? [...mm.mates, { ...m, since: new Date().toISOString() }] : mm.mates,
      }));
    } catch (e) {
      if (!(e instanceof CommunityError)) void this.loadMates();
    } finally {
      this.mateBusy.set(null);
    }
  }

  /** Turns the add down quietly: they are not told, and can add you again later. */
  async notNow(m: Mate): Promise<void> {
    this.mateBusy.set(m.id);
    try {
      await this.community.removeMate(m.id);
      this.mates.update(mm => mm && ({ ...mm, addedYou: mm.addedYou.filter(x => x.id !== m.id) }));
    } catch {
      void this.loadMates();
    } finally {
      this.mateBusy.set(null);
    }
  }

  openPlace(loc: Location): void {
    void this.router.navigate(['/malta/locations', loc.slug], { queryParams: { backTo: 'me' } });
  }

  close(): void {
    void this.router.navigate(['/malta']);
  }

  async copyInvite(): Promise<void> {
    const link = this.userData.referralLink();
    if (!link) return;
    try {
      if (navigator.share) { await navigator.share({ title: 'Malta Map', text: 'Explore Malta with me on the Malta Map', url: link }); return; }
      await navigator.clipboard.writeText(link);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch { /* share sheet dismissed */ }
  }

  toggleUpdates(): void {
    this.userData.setReceiveUpdates(!this.userData.receiveUpdates());
  }

  toggleTagEmails(): void {
    void this.userData.setEmailTags(!this.userData.emailTags());
  }

  async signOut(): Promise<void> {
    if (this.signOutState() !== 'idle') return;
    this.signOutState.set('busy');
    try {
      await this.auth.signOut();
      this.signOutState.set('done');
      setTimeout(() => this.signOutState.set('idle'), 1400);
    } catch {
      this.signOutState.set('idle');
    }
  }
}
