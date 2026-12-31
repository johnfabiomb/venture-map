// Place page (route /malta/locations/:slug), the most visited screen: a panel over the persistent map shell.
// Resolves the place from assets/locations.json (slug, retired slug alias or numeric id, then redirects to the
// canonical slug), sets SEO, awards the 'location_viewed' XP, records a 'viewed' interaction, and puts the place
// on the map through bridge.enterLocationMode. The place content itself is LocationDetailComponent.
// Query params read: backTo (label of the Back button), been=1 (open "Been here?" at once, then removed from the URL).
// The same component instance is reused when only :slug changes, so ngOnInit wires the bridge once and the
// paramMap subscription reloads the place. Unknown slug: /not-found with the address kept.
import { Component, DestroyRef, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { BackButton } from '@map/core/services/map-bridge.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { LocationDetailComponent } from '@map/features/locations/location-detail/location-detail.component';
import { SeoService } from '@map/core/services/seo.service';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { NavigationService } from '@map/core/services/navigation.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { InteractionTrackingService } from '@map/core/services/interaction-tracking.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { Experience, Location as AppLocation, MaltaEvent, Provider } from '@map/core/models';
import { getExperiencePins } from '@map/core/utils/experience.utils';
import { locations } from '@assets/locations.json';
import { providers } from '@assets/providers.json';
import { isTopPlacesKey } from '@map/pages/top-places/top-places.year';

@Component({
  selector: 'app-location-page',
  standalone: true,
  imports: [CommonModule, PanelShellComponent, LocationDetailComponent],
  template: `
    <app-panel-shell
      [title]="location?.title ?? ''"
      (closeRequested)="onClose()"
      (dragStart)="bridge.panel.onDragStart($event)"
      (dragMove)="bridge.panel.onDragMove($event)"
      (dragEnd)="bridge.panel.onDragEnd($event)"
      (bodyDragStart)="bridge.panel.startDrag($event)"
      (bodyDragMove)="bridge.panel.onDragMove($event)"
      (bodyDragEnd)="bridge.panel.onDragEnd($event)">

      <app-location-detail
        *ngIf="location"
        [location]="location"
        [userLat]="userLat"
        [userLon]="userLon"
        [activeRouteIndex]="bridge.activeRouteIndex()"
        [askBeenHere]="askBeenHere"
        (experienceSelected)="openExperience($event)"
        (eventSelected)="openEvent($event)">
      </app-location-detail>

    </app-panel-shell>
  `,
  styles: [`:host { display: contents; }`],
})
export class LocationPageComponent implements OnInit {
  location: AppLocation | null = null;
  userLat: number | null = null;
  userLon: number | null = null;
  /** Opened with ?been=1 ("Photo of this place" on the map's tap card): ask "Been here?" at once. */
  askBeenHere = false;

  private readonly route      = inject(ActivatedRoute);
  private readonly router     = inject(Router);
  private readonly nav        = inject(NavigationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly seo        = inject(SeoService);
  private readonly userData   = inject(UserDataService);
  readonly bridge             = inject(MapBridgeService);
  private readonly tracking   = inject(InteractionTrackingService);
  private readonly analytics  = inject(AnalyticsService);

  ngOnInit(): void {
    // Wire bridge events once — component is reused across slug navigations
    if (isPlatformBrowser(this.platformId)) {
      const gps = this.bridge.lastGps();
      if (gps) { this.userLat = gps.lat; this.userLon = gps.lon; }
      this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.navigateBack());

      this.bridge.providerPinSelected$.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(p => this.router.navigate(['/malta/providers', p.id], {
          queryParams: this.buildProviderParams(),
        }));

      this.bridge.gpsCoord$.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(coord => {
          this.userLat = coord.lat;
          this.userLon = coord.lon;
        });

      this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(loc => { if (loc) this.router.navigate(['/malta/locations', loc.slug]); });
    }

    // Fires on first load and on every slug-to-slug navigation
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => this.loadLocation(params.get('slug') ?? ''));
  }

  private loadLocation(slug: string): void {
    // Resolve by canonical slug, a retired slug alias, or numeric id (lingering old links)
    const numId = parseInt(slug, 10);
    this.location = isNaN(numId)
      ? (locations as AppLocation[]).find(l => l.slug === slug || l.slugAliases?.includes(slug)) ?? null
      : (locations as AppLocation[]).find(l => l.id === numId) ?? null;

    if (!this.location) {
      // Keep the dead address in the bar: the not-found page reads it to suggest the place.
      this.router.navigate(['/not-found'], { skipLocationChange: true });
      return;
    }

    // Canonical redirect: numeric id or an old slug alias → the canonical slug URL
    // (paramMap fires again with the canonical slug, which then loads normally).
    if (slug !== this.location.slug) {
      this.router.navigate(
        ['/malta/locations', this.location.slug],
        { replaceUrl: true, queryParamsHandling: 'preserve' },
      );
      return;
    }

    this.seo.updateMetaData(this.location);

    if (!isPlatformBrowser(this.platformId)) return;

    // Read once, then dropped from the address so a reload or a shared link opens the plain page.
    this.askBeenHere = this.route.snapshot.queryParamMap.get('been') === '1';
    if (this.askBeenHere) {
      this.router.navigate([], { relativeTo: this.route, queryParams: { been: null }, queryParamsHandling: 'merge', replaceUrl: true });
    }

    void this.userData.awardXp('location_viewed', this.location.slug);
    this.tracking.trackLocation(this.location.slug, 'viewed');
    // The base of every place funnel in Google Analytics (8,380 of them in 2026 before it went missing in 2.x).
    this.analytics.event('location_view', {
      location_title: this.location.title, location_id: this.location.id, location_tags: this.location.tags.join(','),
    });
    this.bridge.enterLocationMode(this.location, this.resolveBackBtn());
    this.showExperiencePins();
  }

  onClose(): void {
    this.navigateBack();
  }

  openEvent(event: MaltaEvent): void {
    this.router.navigate(['/malta/events'], { queryParams: { venue: event.venue } });
  }

  openExperience(experience: Experience): void {
    this.router.navigate(['/malta/experiences', experience.id], {
      queryParams: this.buildProviderParams(),
    });
  }

  // Query params that let the provider/experience page send the visitor back to this place:
  // fromLocation = this slug, locationBackTo = where this place itself was opened from.
  private buildProviderParams(): Record<string, string> {
    const params: Record<string, string> = {
      fromLocation: this.location!.slug,
      backTo: 'location',
    };
    const upstream = this.route.snapshot.queryParamMap.get('backTo');
    if (upstream) params['locationBackTo'] = upstream;
    return params;
  }

  private navigateBack(): void {
    this.nav.back(this.route.snapshot.queryParamMap);
  }

  private resolveBackBtn(): BackButton {
    const backTo = this.route.snapshot.queryParamMap.get('backTo');
    if (isTopPlacesKey(backTo))      return { label: 'Back to list', accent: true };
    if (backTo === 'list')           return { label: 'Back', accent: true };
    return { label: 'Back' };
  }

  private showExperiencePins(): void {
    // Map shows experience pins (not provider pins).
    this.bridge.providerPins.set([]);
    this.bridge.experiencePins.set(getExperiencePins(providers as Provider[]));
  }
}
