/**
 * FilterBarComponent: the search pill and the row of filter chips over the map (shown when the
 * bridge's showFilterBar is on, i.e. on the explore map). Single select. Reads and writes only
 * MapBridgeService signals (mapLayers, filters); calls bridge.fitVisiblePins() after a tap. Reads
 * assets/events.json to decide whether the Events chip shows. Opens MapSearchComponent.
 */
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MapBridgeService, MapLayers } from '@map/core/services/map-bridge.service';
import { MaltaEvent } from '@map/core/models';
import { upcomingEvents } from '@map/core/utils/event.utils';
import { events } from '@assets/events.json';
import { IconComponent, IconName } from '@map/ui/icon/icon.component';
import { MapSearchComponent } from '@map/features/map/map-search/map-search.component';
import { FEATURES } from '../../../feature-flags';

interface Chip { id: string; icon: IconName; label: string; requiresPromotions?: boolean; }

/** One simple single-select row. Content types first, then a few gem themes. */
const CHIPS: Chip[] = [
  { id: 'all',         icon: 'map',       label: 'All' },
  { id: 'gems',        icon: 'gem',       label: 'Gems' },
  { id: 'experiences', icon: 'waves',     label: 'Experiences', requiresPromotions: true },
  { id: 'events',      icon: 'ticket',    label: 'Events',      requiresPromotions: true },
  { id: 'spots',       icon: 'camera',    label: 'Spots' },
  { id: 'cave',        icon: 'mountain',  label: 'Caves' },
  { id: 'beach',       icon: 'sun',       label: 'Beaches' },
  { id: 'historical',  icon: 'landmark',  label: 'Historical' },
  { id: 'gozo',        icon: 'sailboat',  label: 'Gozo' },
  { id: 'comino',      icon: 'anchor',    label: 'Comino' },
];

// Chip ids that switch map layers; any other id is a gem theme (cave, beach, ...) and filters the Gems layer instead.
const TYPE_IDS = ['all', 'gems', 'experiences', 'events', 'spots'];

/** Each type chip shows that type alone; a theme shows gems filtered to it. */
const LAYERS: Record<string, MapLayers> = {
  all:         { gems: true,  experiences: true,  events: true,  spots: true },
  gems:        { gems: true,  experiences: false, events: false, spots: false },
  experiences: { gems: false, experiences: true,  events: false, spots: false },
  events:      { gems: false, experiences: false, events: true,  spots: false },
  spots:       { gems: false, experiences: false, events: false, spots: true },
};

/**
 * The search pill and the filter chips over the map. Events only appear when there is
 * something on: an empty Events filter was a dead end that showed a blank map. Spots (what
 * explorers added) always have a chip: an empty one still says where your own will go.
 */
@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [IconComponent, MapSearchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.scss',
})
export class FilterBarComponent {
  readonly bridge = inject(MapBridgeService);

  // The Events chip is hidden while the EVENTS flag is off or no event is upcoming (evaluated once, when the bar is built).
  private readonly hasEvents = FEATURES.EVENTS && upcomingEvents(events as MaltaEvent[], new Date()).length > 0;
  readonly chips: Chip[] = CHIPS.filter(c =>
    (FEATURES.PROMOTIONS || !c.requiresPromotions) && (c.id !== 'events' || this.hasEvents));

  readonly searching = signal(false);

  /** Derived from bridge state so the bar always reflects the map (survives re-creation). */
  get selected(): string {
    const f = this.bridge.filters();
    if (f.length) return f[0]; // a gem theme is active
    const l = this.bridge.mapLayers();
    const match = Object.entries(LAYERS).find(([, v]) =>
      v.gems === l.gems && v.experiences === l.experiences && v.events === l.events && v.spots === l.spots);
    return match?.[0] ?? 'all';
  }

  isActive(id: string): boolean { return this.selected === id; }

  // Writes mapLayers + filters on the bridge (the map and explore page react), then frames the pins that are now visible.
  select(id: string): void {
    const isTheme = !TYPE_IDS.includes(id);
    this.bridge.mapLayers.set(LAYERS[isTheme ? 'gems' : id]);
    this.bridge.filters.set(isTheme ? [id] : []);
    // Frame whatever is now visible — zoom to fit that layer, no more, no less.
    this.bridge.fitVisiblePins();
  }
}
