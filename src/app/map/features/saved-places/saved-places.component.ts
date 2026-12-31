// Route /malta/saved (a side panel): the places the visitor bookmarked. The list comes from
// UserDataService.savedLocations (a Set of slugs: kept on this phone for a guest, in the account
// when signed in) and is mapped to locations.json. Writes nothing; "Share this list" builds a
// /malta/trip link (with the sender's invite code when signed in) and sends it through the share
// sheet or the clipboard. Reached from the Me page; Back returns there.
import { Component, DestroyRef, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { Location } from '@map/core/models';
import { tripLink } from '@map/core/utils/passport.util';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { PlaceRowComponent } from '@map/ui/place-row/place-row.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { SeoService } from '@map/core/services/seo.service';

@Component({
  selector: 'app-saved-places',
  standalone: true,
  imports: [PanelShellComponent, IconComponent, PlaceRowComponent],
  templateUrl: './saved-places.component.html',
  styleUrl: './saved-places.component.scss',
})
export class SavedPlacesComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  readonly bridge = inject(MapBridgeService);
  readonly authService = inject(AuthService);
  readonly userDataService = inject(UserDataService);

  readonly savedLocations = computed(() => {
    const slugs = this.userDataService.savedLocations();
    return (locations as Location[]).filter(loc => loc.slug && slugs.has(loc.slug));
  });

  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);

  readonly copied = signal(false);

  /** A link that opens this list on a friend's map, with a "Save all"; signed in, it is also your invitation. */
  async shareList(): Promise<void> {
    const places = this.savedLocations();
    const url = tripLink(places.map(l => l.slug), this.userDataService.referralCode());
    const text = `My Malta list: ${places.length} ${places.length === 1 ? 'place' : 'places'} on the Malta Map`;
    try {
      if (navigator.share) await navigator.share({ title: 'My Malta list', text, url });
      else {
        await navigator.clipboard.writeText(url);
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
      }
      this.analytics.event('trip_shared', { places: places.length });
    } catch { /* share sheet closed */ }
  }

  ngOnInit(): void {
    this.seo.setPage('saved');
    if (!isPlatformBrowser(this.platformId)) return;
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => {
        if (loc) this.router.navigate(['/malta/locations', loc.slug], { queryParams: { backTo: 'saved' } });
      });
  }

  // The panel's Back arrow: despite the name it goes to the Me page, where this list is opened from.
  goToMap(): void { this.router.navigate(['/malta/me']); }
  browseAll(): void { this.router.navigate(['/malta/list']); }
}
