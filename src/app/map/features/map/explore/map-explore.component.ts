/**
 * MapExploreComponent: the page at /malta (the plain map). It renders nothing itself (empty
 * template); it only puts the shared MapBridgeService into explore mode and keeps the map's
 * pins in step with the filter chips. Taps on places go to /malta/locations/:slug.
 * Also redirects the old link formats ?locationId=<id> and ?title=<title> to the place page.
 * Data: assets/providers.json, locations.json and events.json (bundled). Bridge signals written:
 * showGems, experiencePins, eventVenuePins, spotsShown, plus enterExploreMode(). Route: /malta
 * (map.routes.ts). No localStorage, no Supabase.
 */
import { Component, DestroyRef, OnInit, PLATFORM_ID, effect, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { SeoService } from '@map/core/services/seo.service';
import { BackButton, MapBridgeService } from '@map/core/services/map-bridge.service';
import { NavigationService } from '@map/core/services/navigation.service';
import { Location, MaltaEvent, Provider } from '@map/core/models';
import { getExperiencePins } from '@map/core/utils/experience.utils';
import { getEventVenuePins, upcomingEvents } from '@map/core/utils/event.utils';
import { providers } from '@assets/providers.json';
import { locations } from '@assets/locations.json';
import { events } from '@assets/events.json';
import { FEATURES } from '../../../feature-flags';
import { isTopPlacesKey } from '@map/pages/top-places/top-places.year';

@Component({
  selector: 'app-map-explore',
  standalone: true,
  imports: [],
  template: '',
  styleUrl: './map-explore.component.scss',
})
export class MapExploreComponent implements OnInit {
  readonly mapProviders = (providers as Provider[]).filter(p => p.showOnMap && p.lat && p.lon);

  private readonly platformId  = inject(PLATFORM_ID);
  private readonly destroyRef  = inject(DestroyRef);
  private readonly seo         = inject(SeoService);
  readonly bridge              = inject(MapBridgeService);
  private readonly route       = inject(ActivatedRoute);
  private readonly router      = inject(Router);
  private readonly nav         = inject(NavigationService);

  // Effect: turns the bridge's mapLayers (set by the filter chips) into what the map shows. Past events drop out once, at construction (the list is not re-evaluated while the page stays open).
  constructor() {
    // Single source of truth for explore overlay pins (experiences + events): reflect which content types are shown.
    const allProviders = providers as Provider[];
    const allEvents = upcomingEvents(events as MaltaEvent[], new Date()); // past events drop out
    effect(() => {
      const layers = this.bridge.mapLayers();
      this.bridge.showGems.set(layers.gems);
      this.bridge.experiencePins.set(layers.experiences ? getExperiencePins(allProviders) : []);
      this.bridge.eventVenuePins.set(layers.events && FEATURES.EVENTS ? getEventVenuePins(allEvents) : []);
      // In the All view spots join once zoomed in, like the promo pins; their own chip shows them at every zoom.
      this.bridge.spotsShown.set(!layers.spots ? 'off' : layers.gems ? 'zoomed' : 'always');
    });
  }

  // Order: legacy-URL redirects first (they return early), then explore mode and the subscriptions. Taps on experience/event/provider pins are handled by the shell, not here.
  ngOnInit(): void {
    this.seo.setPage('map');

    if (!isPlatformBrowser(this.platformId)) return;

    const params = this.route.snapshot.queryParamMap;
    const locId   = params.get('locationId') ? parseInt(params.get('locationId')!, 10) : null;
    const title   = params.get('title');
    const backTo  = params.get('backTo');

    // Redirect old ?locationId=X → /malta/locations/:slug
    if (locId) {
      const loc = (locations as Location[]).find(l => l.id === locId) ?? null;
      if (loc) {
        const queryParams = backTo ? { backTo } : {};
        this.router.navigate(['/malta/locations', loc.slug], { replaceUrl: true, queryParams });
        return;
      }
    }

    // Note: params.get() already decodes the value, so comparing it to encodeURIComponent(title) only matches titles with no special characters; replace(' ', '-') swaps only the first space.
    // Redirect old ?title=X → /malta/locations/:slug
    if (title) {
      const loc = (locations as Location[]).find(l =>
        encodeURIComponent(l.title) === title ||
        encodeURIComponent(l.title.replace(' ', '-')) === title,
      ) ?? null;
      if (loc) {
        const queryParams = backTo ? { backTo } : {};
        this.router.navigate(['/malta/locations', loc.slug], { replaceUrl: true, queryParams });
        return;
      }
    }

    // Normal empty-map state
    this.bridge.enterExploreMode(this.mapProviders, this.resolveBackBtn(backTo));

    this.bridge.floatingBackBtnClicked$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.nav.back(params));

    // Provider / experience / event pin taps are handled globally by the persistent shell
    // (MapShellComponent) so a re-selection works from any panel, not just here.
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => { if (loc) this.router.navigate(['/malta/locations', loc.slug]); });
  }

  private resolveBackBtn(backTo: string | null): BackButton | null {
    if (isTopPlacesKey(backTo))      return { label: 'Back to list', accent: true };
    if (backTo === 'list')           return { label: 'Back', accent: true };
    return null;
  }
}
