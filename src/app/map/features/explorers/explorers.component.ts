// Route /malta/explorers (public, prerendered shell): the Latest feed and the Rankings board. The tab,
// period and Mates filter live in the URL (?tab=rankings&period=all&who=mates), so every view is a
// shareable link and the browser Back button works. Reads through CommunityService: community_feed
// (RPC, 30 newest posts per page, optionally only my Malta Mates'), get_leaderboard (top 50, month or
// all time) and top_duos (best Malta Mate pairs). Writes: like, delete (own, or any as admin) and
// report. A guest can read everything; every action opens the sign-in prompt first.
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, FeedItem, LeaderboardEntry, Location, PlacePhoto, PostType, TopDuo } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { LevelsModalService } from '@map/core/services/levels-modal.service';
import { getLevel } from '@map/core/utils/level.utils';
import { IconComponent } from '@map/ui/icon/icon.component';
import { StarRatingComponent } from '@map/ui/star-rating/star-rating.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { PostAuthorComponent } from '@map/features/community/post-author/post-author.component';
import { PhotoViewerComponent } from '@map/features/community/photo-viewer/photo-viewer.component';
import { PostMenuComponent } from '@map/features/community/post-menu/post-menu.component';
import { WithLineComponent } from '@map/features/community/with-line/with-line.component';
import { QuestCardComponent } from '@map/ui/quest-card/quest-card.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';

type View = 'latest' | 'rankings';
type Period = 'month' | 'all';
/** Whose posts Latest shows: everyone's, or only your Malta Mates'. */
type Who = 'all' | 'mates';

const TITLES = new Map((locations as Location[]).map(l => [l.slug, l.title]));

/** Duos shown above the explorers' board. */
const DUOS = 5;

/**
 * Explorers: what people are posting from around the islands (newest first), and who
 * is exploring most, this month and of all time. The month board exists so a newcomer
 * can reach the top: all time alone is won once and then frozen. Above it, the Malta Mates
 * who explored the most places together: a race you can only run with a friend.
 */
@Component({
  selector: 'app-explorers',
  standalone: true,
  imports: [DecimalPipe, RouterLink, IconComponent, StarRatingComponent, UserAvatarComponent, PostAuthorComponent, PhotoViewerComponent, PostMenuComponent, TabBarComponent, QuestCardComponent, WithLineComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './explorers.component.html',
  styleUrl: './explorers.component.scss',
})
export class ExplorersComponent implements OnInit {
  private readonly seo        = inject(SeoService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly route      = inject(ActivatedRoute);
  private readonly router     = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  readonly auth               = inject(AuthService);
  readonly userData           = inject(UserDataService);
  readonly levelsModal        = inject(LevelsModalService);

  readonly view   = signal<View>('latest');
  readonly period = signal<Period>('month');
  readonly who    = signal<Who>('all');
  /** Which list the feed holds, so a switch reloads it and coming back to the tab does not. */
  private feedWho: Who | null = null;

  readonly feed        = signal<FeedItem[]>([]);
  readonly feedState   = signal<'loading' | 'ready' | 'error'>('loading');
  readonly feedMore    = signal(true);
  readonly loadingMore = signal(false);

  readonly board      = signal<LeaderboardEntry[]>([]);
  readonly boardState = signal<'loading' | 'ready' | 'error'>('loading');
  /** Null until loaded, and left null when it fails (the board below still shows). */
  readonly duos       = signal<TopDuo[] | null>(null);

  readonly viewer = signal<PlacePhoto | null>(null);
  readonly menu   = signal<{ type: PostType; id: string; own: boolean } | null>(null);
  readonly notice = signal<string | null>(null);

  readonly myId = computed(() => this.auth.user()?.id ?? null);
  readonly myRank = computed(() => this.board().find(e => e.userId === this.myId()) ?? null);

  ngOnInit(): void {
    this.seo.setPage('explorers');
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q => {
      this.view.set(q.get('tab') === 'rankings' ? 'rankings' : 'latest');
      this.period.set(q.get('period') === 'all' ? 'all' : 'month');
      this.who.set(q.get('who') === 'mates' ? 'mates' : 'all');
      if (!isPlatformBrowser(this.platformId)) return;
      if (this.view() === 'rankings') void this.loadBoard();
      else if (this.feedWho !== this.who()) void this.loadFeed();
    });
  }

  setView(view: View): void {
    void this.router.navigate([], { queryParams: { tab: view === 'rankings' ? 'rankings' : null, period: null }, replaceUrl: true });
  }

  /** The Mates list needs an account (it is your mates); a guest is asked to join instead. */
  setWho(who: Who): void {
    if (who === 'mates' && !this.auth.isLoggedIn()) {
      this.auth.openLoginModal('Sign in to add explorers as Malta Mates and see what they find');
      return;
    }
    void this.router.navigate([], { queryParams: { who: who === 'mates' ? 'mates' : null }, queryParamsHandling: 'merge', replaceUrl: true });
  }

  setPeriod(period: Period): void {
    void this.router.navigate([], { queryParams: { tab: 'rankings', period: period === 'all' ? 'all' : null }, replaceUrl: true });
  }

  async loadFeed(): Promise<void> {
    const who = this.who();
    this.feedWho = who;
    this.feedState.set('loading');
    try {
      const items = await this.community.feed(undefined, who === 'mates');
      if (this.feedWho !== who) return;
      this.feed.set(items);
      // 30 is the page size community_feed is asked for: a full page means there may be more.
      this.feedMore.set(items.length >= 30);
      this.feedState.set('ready');
    } catch {
      if (this.feedWho === who) this.feedState.set('error');
    }
  }

  async loadMore(): Promise<void> {
    const last = this.feed().at(-1);
    if (!last || this.loadingMore()) return;
    this.loadingMore.set(true);
    try {
      const items = await this.community.feed(last.createdAt, this.feedWho === 'mates');
      this.feed.update(f => [...f, ...items.filter(i => !f.some(x => x.type === i.type && x.id === i.id))]);
      this.feedMore.set(items.length >= 30);
    } catch {
      this.say('Could not load more. Try again.');
    } finally {
      this.loadingMore.set(false);
    }
  }

  async loadBoard(): Promise<void> {
    const period = this.period();
    this.boardState.set('loading');
    this.duos.set(null);
    void this.community.topDuos(period, DUOS)
      .then(d => { if (this.period() === period) this.duos.set(d); })
      .catch(() => undefined);
    try {
      this.board.set(await this.community.leaderboard(period));
      this.boardState.set('ready');
    } catch {
      this.boardState.set('error');
    }
  }

  first(name: string): string {
    return name.split(/\s+/)[0];
  }

  placeTitle(slug: string): string {
    return TITLES.get(slug) ?? slug;
  }

  levelOf(id: number) {
    return getLevel(id);
  }

  async toggleLike(item: FeedItem | PlacePhoto, type: PostType): Promise<void> {
    if (!this.auth.isLoggedIn()) {
      this.auth.openLoginModal(type === 'spot' ? 'Sign in to recommend the spots explorers find' : 'Sign in to like posts');
      return;
    }
    if (item.author.id === this.myId()) { this.say("That's your own post."); return; }
    const before = { liked: item.liked, likeCount: item.likeCount };
    this.patch(type, item.id, { liked: !before.liked, likeCount: before.likeCount + (before.liked ? -1 : 1) });
    try {
      this.patch(type, item.id, await this.community.toggleLike(type, item.id));
    } catch (e) {
      this.patch(type, item.id, before);
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    }
  }

  openMenu(item: FeedItem | PlacePhoto, type: PostType): void {
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to report a post'); return; }
    this.menu.set({ type, id: item.id, own: item.author.id === this.myId() });
  }

  async deletePost(): Promise<void> {
    const m = this.menu();
    if (!m) return;
    this.menu.set(null);
    this.viewer.set(null);
    try {
      await this.community.deletePost(m.type, m.id);
      this.feed.update(f => f.filter(i => !(i.type === m.type && i.id === m.id)));
      this.say(m.type === 'review' ? 'Review deleted.' : m.type === 'spot' ? 'Spot deleted.' : 'Photo deleted.');
    } catch (e) {
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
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
      this.say(e instanceof CommunityError ? e.message : 'Something went wrong.');
    }
  }

  private patch(type: PostType, id: string, change: { liked: boolean; likeCount: number }): void {
    this.feed.update(f => f.map(i => i.type === type && i.id === id ? { ...i, ...change } : i));
    const v = this.viewer();
    if (type === 'photo' && v?.id === id) this.viewer.set({ ...v, ...change });
  }

  private noticeTimer?: ReturnType<typeof setTimeout>;
  private say(text: string): void {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(null), 3500);
  }
}
