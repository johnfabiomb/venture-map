import { AfterViewInit, Component, computed, DestroyRef, effect, ElementRef, HostListener, OnDestroy, ViewChild, inject, untracked } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { FilterBarComponent } from '@map/features/map/filter-bar/filter-bar.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { TabBarComponent } from '@map/layout/tab-bar/tab-bar.component';
import { MapComponent } from '@map/features/map/map/map.component';
import { NavInterstitialComponent } from '@map/layout/nav-interstitial/nav-interstitial.component';
import { CouponReminderComponent } from '@map/layout/coupon-reminder/coupon-reminder.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { Location, MapSpot, Route } from '@map/core/models';
import { locations } from '@assets/locations.json';
import { PanelResize } from '@map/core/utils/panel-resize.util';
import { ROUTE_COLORS } from '@map/core/utils/route-drawing';
import { activeDiscount } from '@map/core/utils/provider.utils';
import { formatKm, NearbyPlace, placeAt } from '@map/core/utils/nearby.util';
import { spotAt } from '@map/core/utils/spots.util';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { TipsService } from '@map/core/services/tips.service';
import { TipBubbleComponent } from '@map/ui/tip-bubble/tip-bubble.component';
import { version } from '../../../../../../package.json';

/** Time on the explore map before the "any point can be a spot" hint. */
const MAP_TIP_AFTER_MS = 20_000;

/**
 * MapShellComponent: the frame of every /malta page (route component of the map routes, see
 * map.routes.ts). It provides ONE MapBridgeService for the whole subtree and lays out: the map
 * (app-map, bound to bridge signals), the floating controls over it (filter bar, back button,
 * pick hints, route tabs, Nearby chip and preview, "found something here?" tap card, map tip,
 * offline pill, developer About popup), the side/bottom panel holding the router-outlet that
 * renders the active page, and the tab bar.
 * Data: community.loadMapSpots() (explorer spots, reloaded on every sign-in or out); everything
 * else is read from bridge signals. Writes: analytics events (map_tap_card, nearby_pin_tap, ...)
 * and bridge signals (tapCard, draftPin, nearbyPreview, spotPhotoDraft). No localStorage here
 * (the map tip is remembered by TipsService).
 */
@Component({
  selector: 'app-map-shell',
  standalone: true,
  providers: [MapBridgeService],
  imports: [CommonModule, RouterOutlet, RouterLink, MapComponent, FilterBarComponent, NavInterstitialComponent, CouponReminderComponent, TabBarComponent, IconComponent, TipBubbleComponent],
  templateUrl: './map-shell.component.html',
  styleUrl: './map-shell.component.scss',
})
export class MapShellComponent implements AfterViewInit, OnDestroy {
  @ViewChild('panelWrap') private panelWrap?: ElementRef<HTMLDivElement>;
  @ViewChild(MapComponent) private mapComp?: MapComponent;

  readonly bridge     = inject(MapBridgeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router     = inject(Router);
  private readonly analytics  = inject(AnalyticsService);
  private readonly auth       = inject(AuthService);
  private readonly community  = inject(CommunityService);
  readonly tips               = inject(TipsService);
  private mapTipTimer?: ReturnType<typeof setTimeout>;
  /** A phone is tapped, a computer clicked: the map tip says which. */
  readonly mapTipText = `Found a spot that's not on the map? ${
    typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click'} anywhere on the map to add it.`;

  readonly version = version;
  // Read at load (a visitor who opens the installed map with no signal sees the pill at once), then kept current by the
  // window online/offline events. The prerender has no navigator and counts as online.
  isOnline = typeof navigator === 'undefined' || navigator.onLine !== false;
  showDevAbout = false;
  spotPickWrongTap = false;
  private spotPickWrongTapTimer?: ReturnType<typeof setTimeout>;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly isDeals = computed(() => this.currentUrl().includes('/malta/deals'));

  readonly routes = computed((): Route[] => this.bridge.selectedLocation()?.routes ?? []);
  readonly hasMultipleRoutes = computed(() => this.routes().length >= 2);
  readonly routeColors = ROUTE_COLORS;
  readonly formatKm = formatKm;
  readonly nearbyHighlightId = computed(() => this.bridge.nearbyPreview()?.location.id ?? null);

  /** Everyone's approved spots and your own waiting ones, plus one the list does not hold (an admin opening someone's waiting spot). */
  readonly spots = computed((): MapSpot[] => {
    const list = this.community.mapSpots();
    const extra = this.bridge.extraSpot();
    return extra && !list.some(s => s.id === extra.id) ? [...list, extra] : list;
  });

  // Two effects: (1) reload the map spots whenever the signed-in user changes; (2) restart the 20 s map-tip timer whenever tapToAdd changes.
  constructor() {
    // Spots depend on who is looking (your own waiting ones show only to you), so reload on every sign-in or out.
    effect(() => {
      this.auth.userId();
      untracked(() => void this.community.loadMapSpots());
    });
    // After a while on the explore map, the hint that any point can become a spot (once ever, like every tip).
    effect(() => {
      clearTimeout(this.mapTipTimer);
      if (!this.bridge.tapToAdd()) { this.tips.leave('map-add-spot'); return; }
      this.mapTipTimer = setTimeout(() => {
        if (this.bridge.tapToAdd() && !this.bridge.tapCard() && !this.bridge.nearbyPreview()) this.tips.offer('map-add-spot');
      }, MAP_TIP_AFTER_MS);
    });
  }

  readonly showPanelBtnIcon = computed(() => {
    const url = this.currentUrl();
    if (url.includes('/list'))  return 'fa-list';
    if (url.includes('/deals')) return 'fa-tag';
    return 'fa-info-circle';
  });

  // Route tabs (places with 2+ routes): "All" draws every route and lifts the panel; a single route is drawn and the panel drops so the map can be seen.
  onSelectAllRoutes(): void {
    this.bridge.activeRouteIndex.set(-1);
    this.bridge.drawAllRoutes();
    this.bridge.panel.expand();
  }

  onSelectRoute(index: number): void {
    const routes = this.routes();
    if (!routes[index]) return;
    this.bridge.activeRouteIndex.set(index);
    this.bridge.setRoute(routes[index].mapPoints);
    this.bridge.panel.minimize();
  }

  // Hands the panel element and the map to the bridge (so pages can scroll the panel or refit the map without a reference to this component).
  ngAfterViewInit(): void {
    this.bridge.registerPanelGetter(() => this.panelWrap);
    this.bridge.registerMap(this.mapComp!);

    this.bridge.scrollToTop$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.panelWrap?.nativeElement?.scrollTo({ top: 0 });
    });

    // Promo/provider pin taps navigate from the PERSISTENT shell, so a selection works from
    // any panel — including a detail page (experience/event) that keeps its pins visible,
    // where the explore child that used to own this is already destroyed. Detail pages then
    // react to their own route param, so tapping a second pin switches instead of sticking.
    // (Location taps stay per-page: location pins are hidden while a location panel is open,
    // so there's nothing to re-tap there.)
    this.bridge.experienceSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(e => this.router.navigate(['/malta/experiences', e.id]));
    this.bridge.eventVenueSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(pin => this.router.navigate(['/malta/events'], { queryParams: { venue: pin.venue } }));
    this.bridge.providerPinSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(p => this.router.navigate(['/malta/providers', p.id]));
  }

  ngOnDestroy(): void {
    clearTimeout(this.mapTipTimer);
    this.bridge.destroy();
    clearTimeout(this.spotPickWrongTapTimer);
  }

  @HostListener('window:online')
  onOnline(): void { this.isOnline = true; }

  @HostListener('window:offline')
  onOffline(): void { this.isOnline = false; }

  toggleDevAbout(e: Event): void {
    e.stopPropagation();
    this.onControlTapped();
    this.showDevAbout = !this.showDevAbout;
  }

  @HostListener('document:click')
  closeDevAbout(): void { this.showDevAbout = false; }

  onControlTapped(): void {
    if (this.bridge.panelOpen() && !this.bridge.panel.minimized()) {
      this.bridge.panel.minimize();
    }
  }

  /** A neighbour's pin: preview it over the map, so the place's route and panel stay put. */
  onNearbySelected(nearby: NearbyPlace): void {
    this.bridge.nearbyPreview.set(nearby);
    this.analytics.event('nearby_pin_tap', { from_location: this.bridge.nearbyOrigin()?.title, to_location: nearby.location.title });
  }

  onNearbyOpened(nearby: NearbyPlace): void {
    this.analytics.event('recommendation_click', { from_location: this.bridge.nearbyOrigin()?.title, to_location: nearby.location.title, via: 'map' });
  }

  /** Frames the place with all its neighbours, named; on a phone the panel steps down to give the map the room. */
  toggleNearby(): void {
    const on = !this.bridge.nearbyExplore();
    this.bridge.nearbyPreview.set(null);
    this.bridge.nearbyExplore.set(on);
    if (!on) return;
    this.analytics.event('nearby_explore', { from_location: this.bridge.nearbyOrigin()?.title, count: this.bridge.nearby().length });
    if (window.innerWidth <= 768 && this.bridge.panelOpen() && !this.bridge.panel.minimized()) this.bridge.panel.minimize();
  }

  // Tap rules in order: a tap that closes something only closes it; in spot-pick mode a tap off a pin shows the "tap a pin" warning for 2.2 s; on a phone with the panel open it only lowers the panel; otherwise it opens the tap card.
  onMapTapped(at: { lat: number; lon: number }): void {
    // A tap that closes something (the About card, a preview, the card itself) does only that.
    const closing = this.showDevAbout || !!this.bridge.nearbyPreview() || !!this.bridge.tapCard();
    this.showDevAbout = false;
    this.bridge.nearbyPreview.set(null);
    this.closeTapCard();
    if (this.bridge.spotPickMode()) {
      clearTimeout(this.spotPickWrongTapTimer);
      this.spotPickWrongTap = true;
      this.spotPickWrongTapTimer = setTimeout(() => { this.spotPickWrongTap = false; }, 2200);
      return;
    }
    if (window.innerWidth <= 768 && this.bridge.panelOpen() && !this.bridge.mapOnly() && !this.bridge.panel.minimized()) {
      this.bridge.panel.minimize();
      return;
    }
    if (!closing) this.openTapCard(at);
  }

  /**
   * "Found something here?" Like Waze asks about a point of the road: on the explore map, a tap on
   * an empty spot (or a long press anywhere) offers to add a spot there, or a photo of the place it
   * is at. Next to a spot already on the map it offers that spot instead (your photo, a
   * recommendation, a comment), so the same place is not pinned twice. Never while something else
   * is being picked on the map.
   */
  openTapCard(at: { lat: number; lon: number }): void {
    if (!this.bridge.tapToAdd() || this.bridge.pickMode() || this.bridge.spotPickMode()) return;
    const spot = spotAt(at.lat, at.lon, this.spots());
    const place = spot ? null : placeAt(at.lat, at.lon, locations as Location[])?.location ?? null;
    this.bridge.tapCard.set({ ...at, place, spot });
    this.bridge.draftPin.set(spot ? null : at);
    this.tips.acted('map-add-spot');
    this.analytics.event('map_tap_card', { at_location: place?.title ?? null, at_spot: spot?.spot.id ?? null });
  }

  closeTapCard(): void {
    if (!this.bridge.tapCard()) return;
    this.bridge.tapCard.set(null);
    this.bridge.draftPin.set(null);
  }

  /** The card's actions navigate, so the card closes with the explore page; this only counts which one was picked. */
  onTapCardAction(action: 'spot' | 'photo' | 'spot-photo' | 'recommend' | 'comment' | 'open-spot' | 'different'): void {
    const t = this.bridge.tapCard();
    this.analytics.event('map_tap_card_action', { action, at_location: t?.place?.title ?? null, at_spot: t?.spot?.spot.id ?? null });
  }

  /**
   * "Add your photo" on a spot nearby: the file is picked right here, in the tap (a page that
   * opened later could not open the picker by itself), and the spot's page takes it from there.
   */
  onTapCardPhoto(spot: MapSpot, event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.onTapCardAction('spot-photo');
    this.bridge.spotPhotoDraft.set({ spotId: spot.id, file, at: Date.now() });
    void this.router.navigate(['/malta/spot'], { queryParams: { id: spot.id } });
  }

  onSpotSelected(spot: MapSpot): void {
    this.router.navigate(['/malta/spot'], { queryParams: { id: spot.id } });
  }

  /** The coupon reminder only appears for a discount that is still valid. */
  hasLiveDiscount(): boolean {
    return !!activeDiscount(this.bridge.interstitialProvider()?.discount);
  }

  onInterstitialClosed(): void {
    this.bridge.clearInterstitial();
  }

}
