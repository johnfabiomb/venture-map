// Route /malta/add-spot[?lat=&lon=] (a side panel over the map): the form for an explorer to add a new
// spot (photo, pin, optional name and note, optional mates). A guest can fill it in but must sign in
// to send. Reads: map_spots (to warn about a spot already near the pin), the photo's own GPS
// (photo-gps.util, EXIF read in the browser) and the phone's location. Writes: CommunityService.addSpot
// (R2 photo upload, then RPC add_spot; the spot is waiting until an admin approves it) and tag_mates
// for tagged mates. The form lives only in memory: reloading the page (a Google sign-in, for one)
// loses the photo and the pin. Talks to the map through MapBridgeService (pick mode, draftPin).
import { ChangeDetectionStrategy, Component, DestroyRef, OnDestroy, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { locations } from '@assets/locations.json';
import { CommunityError, Location, MadeTag } from '@map/core/models';
import { DEFAULT_PICK_LABEL, MapBridgeService } from '@map/core/services/map-bridge.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { SeoService } from '@map/core/services/seo.service';
import { inMalta } from '@map/core/utils/geo.utils';
import { photoGps } from '@map/core/utils/photo-gps.util';
import { placeAt } from '@map/core/utils/nearby.util';
import { spotAt } from '@map/core/utils/spots.util';
import { PanelShellComponent } from '@map/ui/panel-shell/panel-shell.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { TagMatesComponent } from '@map/features/community/tag-mates/tag-mates.component';
import { TogetherSheetComponent } from '@map/features/community/together-sheet/together-sheet.component';

/** Where the pin came from, said back to the explorer so they know whether to check it. */
type PinSource = 'tap' | 'photo' | 'gps' | 'map';

const SOURCE_LABEL: Record<PinSource, string> = {
  tap:   'Where you tapped on the map',
  photo: "From your photo's location",
  gps:   'Where you are now',
  map:   'Where you put it on the map',
};
const PICK_LABEL = 'Tap the map where the spot is';

/**
 * Add a spot (`/malta/add-spot`, optionally `?lat=&lon=` from the map's "Found something here?"
 * card): a photo, where it is, and optionally a name and a line about it. It goes on the
 * explorer's own map at once, marked waiting, and on everyone's once an admin approves it.
 */
@Component({
  selector: 'app-add-spot',
  standalone: true,
  imports: [RouterLink, PanelShellComponent, IconComponent, TagMatesComponent, TogetherSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-spot.component.html',
  styleUrl: './add-spot.component.scss',
})
export class AddSpotComponent implements OnInit, OnDestroy {
  private readonly route      = inject(ActivatedRoute);
  private readonly router     = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly community  = inject(CommunityService);
  private readonly analytics  = inject(AnalyticsService);
  private readonly seo        = inject(SeoService);
  private readonly isBrowser  = isPlatformBrowser(inject(PLATFORM_ID));
  readonly bridge             = inject(MapBridgeService);
  readonly auth               = inject(AuthService);

  readonly file     = signal<File | null>(null);
  readonly preview  = signal<string | null>(null);
  readonly point    = signal<{ lat: number; lon: number } | null>(null);
  readonly source   = signal<PinSource | null>(null);
  readonly picking  = signal(false);
  readonly locating = signal(false);
  readonly name     = signal('');
  readonly note     = signal('');
  readonly state    = signal<'form' | 'sending' | 'done'>('form');
  readonly added    = signal<{ id: string; pending: boolean } | null>(null);
  readonly error    = signal<string | null>(null);
  /** Who found it with me (mate ids) and a friend not on the map; the tags made, offered as links. */
  readonly tagMates  = signal<string[]>([]);
  readonly tagInvite = signal(false);
  readonly tags      = signal<MadeTag[]>([]);
  readonly sendOpen  = signal(false);

  readonly sourceLabel = computed(() => (this.source() ? SOURCE_LABEL[this.source()!] : null));
  readonly outside = computed(() => !!this.point() && !inMalta(this.point()!.lat, this.point()!.lon));
  /** A pin on top of a map place: a photo of that place belongs on its page, not as a new spot. */
  // The 0.1 is kilometres: 100 m (the default for a tapped point is AT_PLACE_KM, 300 m).
  readonly atPlace = computed(() => {
    const p = this.point();
    return p ? placeAt(p.lat, p.lon, locations as Location[], 0.1)?.location ?? null : null;
  });
  /**
   * A pin next to a spot already on the map: most likely the same one, where this photo belongs.
   * Sending a new spot stays possible (it may really be a different one); the admin sees the flag too.
   */
  readonly sameSpot = computed(() => {
    const p = this.point();
    const same = p ? spotAt(p.lat, p.lon, this.community.mapSpots()) : null;
    return same && same.spot.id !== this.differentFrom() ? same : null;
  });
  /** The spot the explorer already said this is not (on the tap card, or here): asked once only. */
  readonly differentFrom = signal<string | null>(null);
  readonly ready = computed(() => !!this.file() && !!this.point() && !this.outside() && this.state() === 'form');

  ngOnInit(): void {
    this.seo.setPage('add-spot');
    if (!this.isBrowser) return;
    void this.community.loadMapSpots();
    void this.community.loadRules();
    this.bridge.enterPanelMode([]);
    this.bridge.spotsShown.set('always');
    this.bridge.coordPicked$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(at => this.placePin(at, 'map'));

    const q = this.route.snapshot.queryParamMap;
    const lat = Number(q.get('lat'));
    const lon = Number(q.get('lon'));
    if (q.get('lat') && q.get('lon') && Number.isFinite(lat) && Number.isFinite(lon)) this.placePin({ lat, lon }, 'tap');
    this.differentFrom.set(q.get('different'));
  }

  ngOnDestroy(): void {
    this.stopPicking();
    this.bridge.draftPin.set(null);
    const url = this.preview();
    if (url) URL.revokeObjectURL(url);
  }

  /** What an approved spot pays, from xp_rules (never typed into the page). */
  readonly spotXp = computed(() => this.community.rules().find(r => r.action === 'spot_added')?.xp ?? 0);

  // A guest is asked for an account at the first tap, before anything is filled in: Google sign-in leaves the page, and a
  // picked photo cannot survive the trip (the return path keeps ?lat=&lon=, so the pin does).
  onPhotoTap(e: Event): void {
    if (this.auth.isLoggedIn()) return;
    e.preventDefault();
    this.signIn();
  }

  async onFile(input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    input.value = '';  // picking the same photo again still fires
    if (!file) return;
    // accept="image/*" is only a hint: a computer's "All files" choice gets past it.
    if (!file.type.startsWith('image/')) { this.error.set('Pick a photo.'); return; }
    this.error.set(null);
    const old = this.preview();
    if (old) URL.revokeObjectURL(old);
    this.file.set(file);
    this.preview.set(URL.createObjectURL(file));
    // The photo's own location wins over a guess, but never over a pin the explorer placed themselves.
    const gps = await photoGps(file);
    if (gps && inMalta(gps.lat, gps.lon) && this.source() !== 'map' && this.source() !== 'gps') this.placePin(gps, 'photo');
  }

  useMyLocation(): void {
    if (!navigator.geolocation) { this.error.set('This browser cannot tell where you are. Tap the map instead.'); return; }
    this.locating.set(true);
    this.error.set(null);
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.locating.set(false);
        const at = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        if (!inMalta(at.lat, at.lon)) { this.error.set("You don't seem to be in Malta right now. Tap the map where the spot is instead."); return; }
        this.placePin(at, 'gps');
      },
      () => {
        this.locating.set(false);
        this.error.set('Could not get your location. Allow it in your browser, or tap the map instead.');
      },
      // Wait up to 12 s for a GPS fix; a fix up to a minute old is fine for a pin.
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }

  /** The panel steps aside so the map can be tapped; the next tap places the pin and brings it back. */
  startPicking(): void {
    this.picking.set(true);
    this.bridge.pickLabel.set(PICK_LABEL);
    this.bridge.pickMode.set(true);
    this.bridge.panel.minimize();
  }

  stopPicking(): void {
    if (!this.picking()) return;
    this.picking.set(false);
    this.bridge.pickMode.set(false);
    this.bridge.pickLabel.set(DEFAULT_PICK_LABEL);
  }

  private placePin(at: { lat: number; lon: number }, source: PinSource): void {
    const wasPicking = this.picking();
    this.stopPicking();
    this.point.set(at);
    this.source.set(source);
    this.bridge.draftPin.set(at);
    if (wasPicking) this.bridge.panel.expand();
  }

  async submit(): Promise<void> {
    const file = this.file();
    const at = this.point();
    if (!this.ready() || !file || !at) return;
    if (!this.auth.isLoggedIn()) { this.auth.openLoginModal('Sign in to add your spot to the map'); return; }
    this.state.set('sending');
    this.error.set(null);
    try {
      const added = await this.community.addSpot(file, at, this.name(), this.note());
      this.added.set(added);
      this.state.set('done');
      this.bridge.draftPin.set(null);
      this.bridge.focusSpot.set({ id: added.id, ...at });
      this.analytics.event('spot_added_from', { source: this.source() });
      await this.tagSpot(added.id);
    } catch (e) {
      this.state.set('form');
      this.error.set(e instanceof CommunityError ? e.message : 'The spot could not be added. Check your connection and try again.');
    }
  }

  /** The spot is added whatever happens here: a refused tag is said on the done screen, never a lost spot. */
  private async tagSpot(id: string): Promise<void> {
    const mates = this.tagMates(), invite = this.tagInvite();
    if (!mates.length && !invite) return;
    try {
      const tags = await this.community.tagPhoto('spot', id, mates, invite);
      this.tags.set(tags);
      this.sendOpen.set(tags.length > 0);
    } catch (e) {
      this.error.set(e instanceof CommunityError ? e.message : 'Your mates could not be tagged. Try again from the spot.');
    }
  }

  signIn(): void {
    this.auth.openLoginModal('Sign in to add your spot to the map');
  }

  another(): void {
    const old = this.preview();
    if (old) URL.revokeObjectURL(old);
    this.file.set(null);
    this.preview.set(null);
    this.point.set(null);
    this.source.set(null);
    this.name.set('');
    this.note.set('');
    this.added.set(null);
    this.tagMates.set([]);
    this.tagInvite.set(false);
    this.tags.set([]);
    this.sendOpen.set(false);
    this.error.set(null);
    this.state.set('form');
    this.bridge.focusSpot.set(null);
  }

  /** The pin is on a spot already on the map: take the photo there (its page picks it up), credited the same way. */
  addToSameSpot(): void {
    const same = this.sameSpot();
    if (!same) return;
    const file = this.file();
    if (file && !same.spot.pending) this.bridge.spotPhotoDraft.set({ spotId: same.spot.id, file, at: Date.now() });
    this.analytics.event('spot_same_spot', { spot_id: same.spot.id, with_photo: !!file });
    void this.router.navigate(['/malta/spot'], { queryParams: { id: same.spot.id } });
  }

  close(): void {
    void this.router.navigate(['/malta']);
  }
}
