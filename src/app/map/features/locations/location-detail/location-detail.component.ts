import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy, PLATFORM_ID, computed, inject, signal, viewChild } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ImageGalleryComponent } from '@map/ui/image-gallery/image-gallery.component';
import { ExperienceCardComponent } from '@map/features/experiences/experience-card/experience-card.component';
import { EventCardComponent } from '@map/features/events/event-card/event-card.component';
import { ShareButtonComponent } from '@map/ui/share-button/share-button.component';
import { ConfirmPopupComponent } from '@map/ui/confirm-popup/confirm-popup.component';
import { ActionSheetComponent } from '@map/ui/action-sheet/action-sheet.component';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { UserDataService } from '@map/core/services/user-data.service';
import { CommunityService } from '@map/core/services/community.service';
import { InteractionTrackingService } from '@map/core/services/interaction-tracking.service';
import { TipsService } from '@map/core/services/tips.service';
import { TipBubbleComponent } from '@map/ui/tip-bubble/tip-bubble.component';
import { GroupsSectionComponent } from '@map/features/groups/groups-section/groups-section.component';
import { Experience, Location, MaltaEvent, Provider, MapPoint, MapPointType, Route } from '@map/core/models';
import { googleMapsPinUrl, haversineM } from '@map/core/utils/geo.utils';
import { closestPlaces, formatKm, HALF_DAY_EXTRA, HALF_DAY_KM, NearbyPlace } from '@map/core/utils/nearby.util';
import { getExperiencesNearLocation } from '@map/core/utils/experience.utils';
import { getEventsNearLocation } from '@map/core/utils/event.utils';
import { difficultyColor, fmtStatCount, formatArea } from '@map/core/utils/location-filter.util';
import { topPlaceNumber } from '@map/pages/top-places/top-places.data';
import { IconComponent } from '@map/ui/icon/icon.component';
import { PlaceCommunityComponent } from '@map/features/community/place-community/place-community.component';
import { PostAuthorComponent } from '@map/features/community/post-author/post-author.component';
import { locations } from '@assets/locations.json';
import { providers } from '@assets/providers.json';
import { events } from '@assets/events.json';
import { FEATURES } from '../../../feature-flags';

/** How many neighbours the "Also near here" row offers. */
const ALSO_NEAR = 6;
/** Reading a place this long without saving it brings the "save it" tip. */
const SAVE_TIP_AFTER_MS = 10_000;
/** On the spot, as `mark_visited` counts it for its on-site bonus. */
const ONSITE_M = 400;

/** Shown as a badge or as the area line already, so not repeated as a tag. */
const HIDDEN_TAGS = new Set(['gozo', 'comino', 'easy', 'hard', 'hidden']);

/** One Google Maps button, built once per place so the template only renders it. */
interface GoogleMapsPin {
  label: string;
  hint: string;
  url: string;
  pointType: MapPointType;
}

@Component({
  selector: 'app-location-detail',
  standalone: true,
  imports: [RouterLink, ImageGalleryComponent, ExperienceCardComponent, EventCardComponent, ShareButtonComponent, ConfirmPopupComponent, ActionSheetComponent, GroupsSectionComponent, IconComponent, PlaceCommunityComponent, TipBubbleComponent, PostAuthorComponent],
  templateUrl: './location-detail.component.html',
  styleUrl: './location-detail.component.scss',
})
export class LocationDetailComponent implements OnChanges, OnDestroy {
  @Input() location: Location | null = null;
  @Input() userLat: number | null = null;
  @Input() userLon: number | null = null;

  @Input() activeRouteIndex: number = -1;
  /** Open the "Been here?" choices as the place opens (the map's tap card sent them here to add a photo). */
  @Input() askBeenHere = false;

  @Output() close = new EventEmitter<void>();
  @Output() experienceSelected = new EventEmitter<Experience>();
  @Output() eventSelected = new EventEmitter<MaltaEvent>();

  readonly userDataService  = inject(UserDataService);
  private readonly community = inject(CommunityService);
  private readonly tracking  = inject(InteractionTrackingService);

  readonly features         = FEATURES;
  readonly difficultyColor  = difficultyColor;
  readonly formatKm         = formatKm;
  readonly halfDayKm        = HALF_DAY_KM;

  /** The place's number in the 30 Places 2026 series, when it is one of them. */
  seriesNumber: number | null = null;
  /** "Xagħra, Gozo". */
  area = '';
  /** Tags worth showing beside the badges (the island and difficulty already have their own). */
  displayTags: string[] = [];
  private readonly slug = signal<string | null>(null);
  /** The explorers' rating, once at least one person has rated it. */
  readonly rating = computed(() => {
    const slug = this.slug();
    const r = slug ? this.community.ratings().get(slug) : undefined;
    return r && r.ratingAvg !== null && r.ratingCount > 0 ? r : null;
  });
  /** Real views across everyone, shown once there are enough to mean something. */
  readonly views = computed(() => {
    const slug = this.slug();
    const total = slug ? this.tracking.aggregateStatsFor(slug)?.totalViews ?? 0 : 0;
    return total >= 50 ? fmtStatCount(total) : null;
  });

  /** The explorers' section below: the bar's "Been here?" choices act through it. */
  readonly placeCommunity = viewChild(PlaceCommunityComponent);
  /** Who found the place: the creator until places get their own finders. */
  readonly foundBy = computed(() => this.placeCommunity()?.data()?.foundBy ?? null);
  /**
   * The bar's lead button: an invitation until you have been, then "share your visit", with
   * the best reward it leads to (a photo that verifies the visit pays the most).
   */
  readonly beenHere = computed(() => {
    const pc = this.placeCommunity();
    const photo = pc?.photoReward() ?? 0;
    const rate = pc?.rateReward() ?? 0;
    // On this week's quest places a photo also pays the quest, until it is done (in a together
    // week, once a mate tagged in it says yes).
    const q = this.community.quest();
    const quest = q && !q.done && q.slugs.includes(this.slug() ?? '') ? q.xp : 0;
    return {
      label: pc?.mine()?.visited ? 'Share your visit' : 'Been here?',
      hint: quest ? `${q!.together ? 'Together quest' : 'Quest photo'} · +${photo + quest} XP` : photo ? `Add your photo · +${photo} XP` : rate ? `Rate it · +${rate} XP` : 'Photo or review',
    };
  });
  /** The place's own photos, then the explorers' photos an admin picked, each credited. */
  private readonly ownImages = signal<string[]>([]);
  readonly gallery = computed(() => {
    const own = this.ownImages();
    const picked = this.placeCommunity()?.data()?.featured ?? [];
    return {
      src: [...own, ...picked.map(p => p.url)],
      credits: [...own.map(() => null), ...picked.map(p => `Photo by ${p.author.name}`)],
    };
  });
  /** Which bottom sheet is open: the "Been here?" choices or where to go in Google Maps. */
  sheet: 'been' | 'maps' | null = null;

  confirmingUnsave = false;
  private unsaveTimer?: ReturnType<typeof setTimeout>;

  get isSaved(): boolean {
    return !!this.location?.slug && this.userDataService.isLocationSaved(this.location.slug);
  }

  /** Saving needs no account: a guest's places are kept on the phone and merged in when they sign in. */
  onSaveClick(e: Event): void {
    e.stopPropagation();
    if (!this.location?.slug) return;
    if (this.isSaved) {
      this.confirmingUnsave = true;
      clearTimeout(this.unsaveTimer);
      this.unsaveTimer = setTimeout(() => { this.confirmingUnsave = false; }, 4000);
    } else {
      this.userDataService.toggleSaveLocation(this.location.slug);
      this.tracking.trackLocation(this.location.slug, 'saved');
      this.tips.acted('save-place');
    }
  }

  onShared(): void {
    if (!this.location) return;
    this.tracking.trackLocation(this.location.slug, 'shared');
    void this.userDataService.awardXp('place_shared', this.location.slug, 'Shared a place');
  }

  confirmUnsave(): void {
    if (!this.location?.slug) return;
    clearTimeout(this.unsaveTimer);
    this.confirmingUnsave = false;
    this.userDataService.toggleSaveLocation(this.location.slug);
  }

  private getActiveMapPoints(): MapPoint[] {
    const loc = this.location;
    if (!loc) return [];
    if (loc.routes && loc.routes.length >= 2) {
      const idx = this.activeRouteIndex >= 0 ? this.activeRouteIndex : 0;
      return loc.routes[idx]?.mapPoints ?? [];
    }
    return loc.mapPoints ?? [];
  }

  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);

  confirmingClose = false;
  nearbyMode = false;
  showNearbyPrompt = false;
  /** The closest places on the same island, nearest first, for the "Also near here" row. */
  alsoNear: NearbyPlace[] = [];
  /** "Make a half day of it": this place and its closest neighbours, as a list to save or send. */
  halfDay: { slugs: string; count: number } | null = null;
  nearbyExperiences: { experience: Experience; provider: Provider }[] = [];
  nearbyEvents: MaltaEvent[] = [];
  readonly now = new Date();

  private prevLocationId: number | null = null;
  private dismissedNearby = false;

  // Built in ngOnChanges only when the place or the chosen route changes, never per CD cycle:
  // OL animations tick via rAF through zone.js at ~60fps, and *ngFor without stable
  // references destroys + recreates all DOM nodes every frame, saturating the JS thread
  // and making every button in the panel unresponsive.
  /** The place itself: every page gets this one, whatever routes it has. */
  spotPin: GoogleMapsPin | null = null;
  /** Where to leave the car or the kayak; one per route when they differ. */
  startPins: GoogleMapsPin[] = [];
  /** A walking path is drawn on our map, which a Google Maps pin cannot show. */
  pathDrawn = false;
  private prevRouteIndex: number | null = null;

  private readonly analyticsService = inject(AnalyticsService);
  readonly tips = inject(TipsService);
  private saveTipTimer?: ReturnType<typeof setTimeout>;

  ngOnChanges(): void {
    const location = this.location;
    if (location && location.id !== this.prevLocationId) {
      this.prevLocationId = location.id;
      this.scheduleSaveTip();
      this.confirmingClose = false;
      this.sheet = this.askBeenHere ? 'been' : null;
      this.nearbyMode = false;
      this.showNearbyPrompt = false;
      this.dismissedNearby = false;
      this.alsoNear = closestPlaces(location, locations as Location[], ALSO_NEAR);
      const hop = this.alsoNear.filter(n => n.km <= HALF_DAY_KM).slice(0, HALF_DAY_EXTRA);
      this.halfDay = hop.length
        ? { slugs: [location, ...hop.map(n => n.location)].map(l => l.slug).join(','), count: hop.length + 1 }
        : null;
      this.slug.set(location.slug);
      this.ownImages.set(location.images?.length ? location.images : [location.img]);
      this.seriesNumber = topPlaceNumber(location.id);
      this.area = formatArea(location);
      this.displayTags = location.tags.filter(t => !HIDDEN_TAGS.has(t)).slice(0, 3);
      if (FEATURES.PROMOTIONS) {
        // Only what is really around this spot. The old "closest anywhere" fallback put
        // a deal across the island on every page, which read as an advert, not a tip.
        this.nearbyExperiences = getExperiencesNearLocation(location, providers as Provider[]).slice(0, 2);
        this.nearbyEvents = FEATURES.EVENTS ? getEventsNearLocation(location, events as MaltaEvent[], this.now, 1) : [];
      } else {
        this.nearbyExperiences = [];
        this.nearbyEvents = [];
      }

      if (isPlatformBrowser(this.platformId)) {
        const srcs = location.images?.length ? location.images : [location.img];
        srcs.forEach(src => { new Image().src = src; });
        void this.community.loadRatings();
        void this.community.loadQuest();
      }

      this.prevRouteIndex = null;
    }
    if (location && this.activeRouteIndex !== this.prevRouteIndex) {
      this.prevRouteIndex = this.activeRouteIndex;
      this.buildGoogleMapsPins(location);
    }
    this.checkProximity();
    this.offerOnsiteTip();
  }

  /** Someone who has read a place for a while without saving it hears that it can be kept. */
  private scheduleSaveTip(): void {
    clearTimeout(this.saveTipTimer);
    this.tips.leave('save-place');
    if (!isPlatformBrowser(this.platformId)) return;
    this.saveTipTimer = setTimeout(() => {
      if (!this.isSaved && !this.sheet) this.tips.offer('save-place');
    }, SAVE_TIP_AFTER_MS);
  }

  /** Standing at the place (within what counts as on the spot): the photo they could take now earns XP. */
  private offerOnsiteTip(): void {
    const loc = this.location;
    if (!loc || this.userLat === null || this.userLon === null) return;
    if (haversineM(this.userLat, this.userLon, loc.lat, loc.lon) <= ONSITE_M) this.tips.offer('onsite-photo');
  }

  saveFromTip(): void {
    this.tips.acted('save-place');
    if (this.location?.slug && !this.isSaved) {
      this.userDataService.toggleSaveLocation(this.location.slug);
      this.tracking.trackLocation(this.location.slug, 'saved');
    }
  }

  /** Straight from the tap, so the phone still lets the photo picker open. */
  photoFromTip(): void {
    this.tips.acted('onsite-photo');
    this.beenHerePhoto();
  }

  private pendingLeave?: () => void;

  requestClose(onLeave?: () => void): void {
    this.pendingLeave = onLeave;
    if (this.nearbyMode) {
      this.confirmingClose = true;
    } else {
      this.executeLeave();
    }
  }

  confirmClose(): void {
    this.confirmingClose = false;
    this.executeLeave();
  }

  cancelClose(): void {
    this.confirmingClose = false;
    this.pendingLeave = undefined;
  }

  private executeLeave(): void {
    if (this.pendingLeave) {
      const action = this.pendingLeave;
      this.pendingLeave = undefined;
      action();
    } else {
      this.close.emit();
    }
  }

  activateHikingMode(): void {
    this.nearbyMode = true;
    this.showNearbyPrompt = false;
  }

  dismissNearbyPrompt(): void {
    this.dismissedNearby = true;
    this.showNearbyPrompt = false;
  }

  get shareUrl(): string {
    if (!this.location) return '';
    const origin = isPlatformBrowser(this.platformId) ? this.document.location.origin : 'https://johnfabiomb.com';
    return `${origin}/malta/locations/${this.location.slug}`;
  }

  onGoogleMapsOpened(pin: GoogleMapsPin): void {
    this.analyticsService.event('navigate_to_point', { location_title: this.location?.title, point_type: pin.pointType });
  }

  /** One place to go opens Google Maps straight away; a car park or kayak start as well asks which. */
  onMapsClick(e: Event): void {
    if (!this.startPins.length) { this.onGoogleMapsOpened(this.spotPin!); return; }
    e.preventDefault();
    this.sheet = 'maps';
  }

  /** The link itself opens Google Maps (a real link, so a phone hands it to the app). */
  mapsChoice(pin: GoogleMapsPin): void {
    this.onGoogleMapsOpened(pin);
    this.sheet = null;
  }

  openBeenHere(): void {
    this.sheet = 'been';
    this.analyticsService.event('been_here_opened', { location_title: this.location?.title });
  }

  /** Straight from the tap, so the phone still lets the photo picker open. */
  beenHerePhoto(): void {
    this.sheet = null;
    this.placeCommunity()?.choosePhoto();
  }

  beenHereRate(): void {
    this.sheet = null;
    this.placeCommunity()?.startRating();
  }

  beenHereVisit(): void {
    this.sheet = null;
    const pc = this.placeCommunity();
    if (!pc) return;
    pc.reveal();
    void pc.markVisited();
  }

  /**
   * With several routes and none picked, every route's start is offered, labelled by its
   * route; a start two routes share is offered once. A place with no destination point
   * still gets its own map pin, so no page is ever without the button.
   */
  private buildGoogleMapsPins(loc: Location): void {
    const routes = loc.routes ?? [];
    const sets: { points: MapPoint[]; route: Route | null }[] = routes.length >= 2 && this.activeRouteIndex < 0
      ? routes.map(route => ({ points: route.mapPoints, route }))
      : [{ points: this.getActiveMapPoints(), route: null }];
    const offered = (p: MapPoint) => p.showButton !== false;

    const spot = sets.flatMap(s => s.points).find(p => p.type === MapPointType.Destination && offered(p)) ?? loc;
    this.spotPin = {
      label: loc.title,
      hint: 'Pinned on the exact spot',
      url: googleMapsPinUrl(spot.lat, spot.lon),
      pointType: MapPointType.Destination,
    };

    const starts = new Map<string, { point: MapPoint; routes: Route[] }>();
    for (const { points, route } of sets) {
      for (const point of points.filter(p => p.type === MapPointType.Parking && offered(p))) {
        const key = `${point.lat},${point.lon}`;
        const seen = starts.get(key) ?? { point, routes: [] };
        if (route) seen.routes.push(route);
        starts.set(key, seen);
      }
    }
    this.startPins = [...starts.values()].map(({ point, routes: via }) => ({
      label: point.label,
      hint: via.length === 1 ? `${via[0].label} · start point` : 'Start point',
      url: googleMapsPinUrl(point.lat, point.lon),
      pointType: point.type,
    }));

    this.pathDrawn = sets.some(s => s.points.some(p => p.type === MapPointType.Waypoint));
  }

  /** The card is a real link (so it opens in a new tab and shows its URL); this only records the tap. */
  onRecommendation(loc: Location): void {
    this.analyticsService.event('recommendation_click', { from_location: this.location?.title, to_location: loc.title, via: 'panel' });
  }

  onHalfDay(): void {
    this.analyticsService.event('half_day_plan', { from_location: this.location?.title, places: this.halfDay?.count });
  }

  formatTag(tag: string): string {
    return tag.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  ngOnDestroy(): void {
    clearTimeout(this.unsaveTimer);
    clearTimeout(this.saveTipTimer);
    this.tips.leave('save-place');
    this.tips.leave('onsite-photo');
  }

  private checkProximity(): void {
    const location = this.location;
    if (!location || this.userLat === null || this.nearbyMode || this.dismissedNearby) return;
    const active = this.getActiveMapPoints();
    const points = active.length ? active : [location];
    this.showNearbyPrompt = points.some(
      p => haversineM(this.userLat!, this.userLon!, p.lat, p.lon) <= 500
    );
  }
}
