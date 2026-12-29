import { AfterViewInit, Component, computed, DestroyRef, ElementRef, HostListener, OnDestroy, ViewChild, inject } from '@angular/core';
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
import { Route } from '@map/core/models';
import { PanelResize } from '@map/core/utils/panel-resize.util';
import { ROUTE_COLORS } from '@map/core/utils/route-drawing';
import { activeDiscount } from '@map/core/utils/provider.utils';
import { version } from '../../../../../../package.json';

@Component({
  selector: 'app-map-shell',
  standalone: true,
  providers: [MapBridgeService],
  imports: [CommonModule, RouterOutlet, RouterLink, MapComponent, FilterBarComponent, NavInterstitialComponent, CouponReminderComponent, TabBarComponent, IconComponent],
  templateUrl: './map-shell.component.html',
  styleUrl: './map-shell.component.scss',
})
export class MapShellComponent implements AfterViewInit, OnDestroy {
  @ViewChild('panelWrap') private panelWrap?: ElementRef<HTMLDivElement>;
  @ViewChild(MapComponent) private mapComp?: MapComponent;

  readonly bridge     = inject(MapBridgeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router     = inject(Router);

  readonly version = version;
  isOnline = true;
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

  readonly showPanelBtnIcon = computed(() => {
    const url = this.currentUrl();
    if (url.includes('/list'))  return 'fa-list';
    if (url.includes('/deals')) return 'fa-tag';
    return 'fa-info-circle';
  });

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

  onMapTapped(): void {
    this.showDevAbout = false;
    if (this.bridge.spotPickMode()) {
      clearTimeout(this.spotPickWrongTapTimer);
      this.spotPickWrongTap = true;
      this.spotPickWrongTapTimer = setTimeout(() => { this.spotPickWrongTap = false; }, 2200);
      return;
    }
    if (window.innerWidth <= 768 && this.bridge.panelOpen() && !this.bridge.mapOnly() && !this.bridge.panel.minimized()) {
      this.bridge.panel.minimize();
    }
  }

  /** The coupon reminder only appears for a discount that is still valid. */
  hasLiveDiscount(): boolean {
    return !!activeDiscount(this.bridge.interstitialProvider()?.discount);
  }

  onInterstitialClosed(): void {
    this.bridge.clearInterstitial();
  }

}
