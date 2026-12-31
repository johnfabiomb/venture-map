// Route /malta/wrapped (prerendered shell): the signed-in explorer's year as a story picture. Reads
// RPC my_wrapped (signed-in only, the caller's own year: the places they OPENED on the map, from
// user_interaction_stats, plus visits, photos and XP of that year, and two counts to compare with
// everyone) and their own passport (for the invite code in the share link). A guest sees the pitch.
// A shared link carries ?u=<code>; a guest's code is kept in localStorage (vm_ref, 7 days) so the
// sharer is paid the referral XP if they join. WRAPPED_YEAR (core/utils/wrapped.util) picks the year.
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, ExplorerPassport, Location, WrappedYear } from '@map/core/models';
import { SeoService } from '@map/core/services/seo.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { WRAPPED_YEAR, summarise, wrappedLink } from '@map/core/utils/wrapped.util';
import { renderWrappedCard } from '@map/core/utils/wrapped-card.util';
import { rememberReferral } from '@map/core/utils/referral.util';
import { TOP_PLACES, TOP_PLACES_PATH, TopPlacesYear } from '@map/pages/top-places/top-places.data';
import { IconComponent } from '@map/ui/icon/icon.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';

const ALL = locations as Location[];
const BY_ID = new Map(ALL.map(l => [l.id, l]));
// Slugs of the 30 Places list of the year the Wrapped looks back on (2026 for Wrapped 2026), for the "X of 30" count.
const THIRTY = new Set(TOP_PLACES[WRAPPED_YEAR as TopPlacesYear].map(p => BY_ID.get(p.id)?.slug).filter((s): s is string => !!s));

/**
 * Your Malta Wrapped: the signed-in explorer's year on the map (places opened, the ones they
 * opened most, what kind of explorer that makes them, how they compare) and a story picture
 * of it. A shared link carries the sharer's invite code and opens the pitch to see your own.
 */
@Component({
  selector: 'app-wrapped',
  standalone: true,
  imports: [DecimalPipe, RouterLink, IconComponent, TabBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './wrapped.component.html',
  styleUrl: './wrapped.component.scss',
})
export class WrappedComponent implements OnInit {
  private readonly seo        = inject(SeoService);
  private readonly route      = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  private readonly analytics  = inject(AnalyticsService);
  private readonly isBrowser  = isPlatformBrowser(inject(PLATFORM_ID));
  readonly auth               = inject(AuthService);

  readonly year = WRAPPED_YEAR;
  /** "See the 30 places" for someone who opened none: the list they can start on now, the current one. */
  readonly topPlacesPath = TOP_PLACES_PATH;
  readonly totalThirty = THIRTY.size;

  readonly state    = signal<'loading' | 'ready' | 'guest' | 'error'>('loading');
  private readonly data = signal<WrappedYear | null>(null);
  private readonly me   = signal<ExplorerPassport | null>(null);
  readonly sharing  = signal(false);
  readonly notice   = signal<string | null>(null);

  readonly summary   = computed(() => { const d = this.data(); return d ? summarise(d, ALL, THIRTY) : null; });
  readonly top       = computed(() => this.summary()?.opened.slice(0, 3) ?? []);
  readonly firstName = computed(() => (this.me()?.author.name ?? this.auth.user()?.user_metadata?.['full_name'] ?? 'Explorer').split(/\s+/)[0]);
  // Only said when it flatters (30% or more); summarise() gives null until 20 explorers have opened a place.
  readonly beatLine  = computed(() => {
    const beat = this.summary()?.beat;
    return beat !== null && beat !== undefined && beat >= 30 ? `More of Malta than ${beat}% of explorers` : null;
  });

  constructor() {
    // Signing in on the pitch shows your year at once.
    effect(() => {
      const uid = this.auth.userId();
      untracked(() => void this.load(uid));
    });
  }

  ngOnInit(): void {
    this.seo.setPage('wrapped');
    if (!this.isBrowser) return;
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q => {
      // Someone's shared Wrapped brought this visitor: if they join, the sharer is paid for it.
      const code = q.get('u')?.trim();
      if (code && !this.auth.isLoggedIn()) rememberReferral(code);
    });
  }

  async load(uid: string | null): Promise<void> {
    if (!this.isBrowser) return;
    if (!uid) { this.data.set(null); this.me.set(null); this.state.set('guest'); return; }
    this.state.set('loading');
    try {
      const [year, me] = await Promise.all([
        this.community.wrapped(WRAPPED_YEAR),
        this.community.passport({ id: uid }).catch(() => null),
      ]);
      if (this.auth.user()?.id !== uid) return;
      this.data.set(year);
      this.me.set(me);
      this.state.set('ready');
      this.analytics.event('wrapped_viewed', { places: this.summary()?.opened.length ?? 0, type: this.summary()?.type.id ?? '' });
    } catch {
      this.state.set('error');
    }
  }

  retry(): void {
    void this.load(this.auth.user()?.id ?? null);
  }

  signIn(): void {
    this.auth.openLoginModal(`See your Malta ${WRAPPED_YEAR}`);
  }

  /** The story picture plus the link, through the phone's share sheet. */
  async share(): Promise<void> {
    const s = this.summary();
    if (!s || this.sharing()) return;
    this.sharing.set(true);
    const url = wrappedLink(this.me()?.code ?? null);
    const n = s.opened.length;
    const text = n
      ? `My Malta ${WRAPPED_YEAR}: ${n} ${n === 1 ? 'place' : 'places'} discovered on the Malta Map, and I'm a ${s.type.name}. What's yours?`
      : `How much of Malta will you explore in ${WRAPPED_YEAR + 1}?`;
    let method = 'link';
    try {
      const blob = await renderWrappedCard({
        year: WRAPPED_YEAR,
        firstName: this.firstName(),
        places: n,
        typeName: s.type.name,
        typeLine: s.type.line,
        beatLine: this.beatLine(),
        top: this.top().map(o => ({ img: o.location.card ?? o.location.img, title: o.location.title })),
        footer: "What's yours? johnfabiomb.com/malta/wrapped",
      });
      const file = new File([blob], `my-malta-${WRAPPED_YEAR}.jpg`, { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) {
        method = 'image';
        await navigator.share({ files: [file], title: `My Malta ${WRAPPED_YEAR}`, text: `${text} ${url}` });
      } else {
        method = 'download';
        this.download(blob);
        await navigator.clipboard?.writeText(url).catch(() => undefined);
        this.say('Picture saved and link copied. Post the picture and paste the link.');
      }
      this.analytics.event('wrapped_shared', { places: n, type: s.type.id, method });
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return;  // the share sheet was closed
      await navigator.clipboard?.writeText(url).catch(() => undefined);
      this.say(e instanceof CommunityError ? e.message : 'The picture could not be made. Your link is copied instead.');
    } finally {
      this.sharing.set(false);
    }
  }

  private download(blob: Blob): void {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `my-malta-${WRAPPED_YEAR}.jpg`;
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
