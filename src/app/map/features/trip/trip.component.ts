// Route /malta/trip?p=slug,slug&by=CODE (public, prerendered shell): a list of places someone shared.
// Reads only the address (unknown slugs are dropped by parseTrip) and, for the sender's first name,
// RPC explorer_passport by invite code (anyone may call it). Writes: "Save all" adds the slugs to the
// visitor's saved places (UserDataService.saveLocations: this phone for a guest, the account when
// signed in); a guest's ?by= code is kept in localStorage (vm_ref, 7 days) for the referral XP.
// While open, the map behind shows only this list (MapBridgeService.onlyPlaces).
import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { Location } from '@map/core/models';
import { MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { SeoService } from '@map/core/services/seo.service';
import { parseTrip, tripLink } from '@map/core/utils/passport.util';
import { rememberReferral } from '@map/core/utils/referral.util';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { PlaceRowComponent } from '@map/ui/place-row/place-row.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { ShareButtonComponent } from '@map/ui/share-button/share-button.component';

const ALL = locations as Location[];
const BY_SLUG = new Map(ALL.map(l => [l.slug, l]));
const KNOWN = new Set(BY_SLUG.keys());
// [top, right, bottom, left]: no filter bar here, so less room on top than the explore map needs;
// enough for the photo pins (which stand above their point), the map buttons and the panel's edge.
const LIST_FIT_PADDING = [90, 70, 40, 50];

/**
 * A trip list someone shared (`/malta/trip?p=slug,slug&by=CODE`): their places on the map,
 * with "Save all" so the people they travel with can plan from the same list. `by` names the
 * person and is their invite code, so a friend who joins from it pays them the referral XP.
 */
@Component({
  selector: 'app-trip',
  standalone: true,
  imports: [PanelShellComponent, PlaceRowComponent, IconComponent, ShareButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trip.component.html',
  styleUrl: './trip.component.scss',
})
export class TripComponent implements OnInit {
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

  readonly slugs = signal<string[]>([]);
  readonly owner = signal<string | null>(null);
  readonly justSaved = signal<number | null>(null);

  readonly places = computed(() => this.slugs().map(s => BY_SLUG.get(s)!));
  readonly unsaved = computed(() => this.slugs().filter(s => !this.userData.savedLocations().has(s)));
  readonly title = computed(() => this.owner() ? `${this.owner()}'s Malta list` : 'A Malta list for you');
  /** Passing the list on carries the sender's own invite code, so it is their invitation now. */
  readonly shareUrl = computed(() => tripLink(this.slugs(), this.userData.referralCode()));

  ngOnInit(): void {
    this.seo.setPage('trip');
    if (!this.isBrowser) return;
    this.bridge.enterPanelMode([]);
    this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(loc => { if (loc) void this.router.navigate(['/malta/locations', loc.slug]); });
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q => {
      this.slugs.set(parseTrip(q.get('p'), KNOWN));
      // The map shows just this list, framed, instead of every place on the island.
      this.bridge.onlyPlaces.set(this.slugs().length ? this.slugs() : null);
      this.bridge.fitVisiblePins(LIST_FIT_PADDING);
      const by = q.get('by')?.trim() || null;
      if (by && !this.auth.isLoggedIn()) rememberReferral(by);
      void this.loadOwner(by);
    });
  }

  private async loadOwner(code: string | null): Promise<void> {
    this.owner.set(null);
    if (!code) return;
    const p = await this.community.passport({ code }).catch(() => null);
    if (p && p.author.id !== this.auth.user()?.id) this.owner.set(p.author.name.split(/\s+/)[0]);
  }

  onShared(): void {
    this.analytics.event('trip_shared', { places: this.slugs().length });
  }

  saveAll(): void {
    const added = this.userData.saveLocations(this.slugs());
    this.justSaved.set(added);
    this.analytics.event('trip_saved', { places: added });
  }

  close(): void {
    void this.router.navigate(['/malta']);
  }
}
