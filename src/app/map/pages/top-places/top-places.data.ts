// Data for the 30 Places pages (top-places.component.ts), the search dialog's suggestions and the place page badge
// (topPlaceNumber), the passport and Wrapped counts. Pure data and helpers: no services, no storage, no network.
// Which list is current, and the addresses: top-places.year.ts.
import { Difficulty, Island, Location } from '@map/core/models';
import { FilterId, formatArea, getIsland, matchesFilter } from '@map/core/utils/location-filter.util';
import { CURRENT_TOP_YEAR, TopPlacesYear } from './top-places.year';

export { CURRENT_TOP_YEAR, TOP_PLACES_PATH, topPlacesKey, isTopPlacesKey } from './top-places.year';
export type { TopPlacesYear } from './top-places.year';

/** One entry of the editorial list. Everything else is read from the location record. */
export interface TopPlaceEntry {
  num: number;
  /** The name used in the Instagram series, kept as is so the list matches the reels. */
  name: string;
  id: number;
}

export interface TopPlace {
  num: number;
  /** Two-digit rank as shown on the card, e.g. "07". */
  rank: string;
  name: string;
  slug: string;
  image: string;
  area: string;
  island: Island;
  difficulty: Difficulty;
  hidden: boolean;
  location: Location;
}

export type TopPlaceFilterId = 'all' | 'malta' | Extract<FilterId, 'gozo' | 'comino' | 'hidden' | 'cave' | 'beach' | 'easy'>;

export interface TopPlaceFilter {
  id: TopPlaceFilterId;
  label: string;
}

// The editorial lists: rank, the name used in the reels, and the id of the place in assets/locations.json. The order
// here is the order on the page, and the current list's first six are SUGGESTED in the search dialog.
// 2026: the series as filmed (Jan to Sep 2026); its page stays at /malta/30-places-2026 for old links, noindex.
export const TOP_PLACES_2026: readonly TopPlaceEntry[] = [
  { num: 1,  name: 'Xwejni Salt Pans',               id: 65 },
  { num: 2,  name: 'Ramla Bay',                      id: 66 },
  { num: 3,  name: 'Argotti Botanic Gardens',        id: 67 },
  { num: 4,  name: 'Qarraba Cliffs Trail',           id: 72 },
  { num: 5,  name: 'Hondoq ir-Rummien',              id: 68 },
  { num: 6,  name: 'Rdum il-Qammieħ Viewpoint',      id: 69 },
  { num: 7,  name: 'Wied il-Mielaħ Window',          id: 23 },
  { num: 8,  name: "Ta' Kalanka Sea Cave",           id: 49 },
  { num: 9,  name: 'Fomm ir-Riħ',                    id: 36 },
  { num: 10, name: "Ta' Marija Cave",                id: 44 },
  { num: 11, name: 'Tal-Mixta Cave',                 id: 41 },
  { num: 12, name: 'Wied il-Għasri',                 id: 63 },
  { num: 13, name: 'Hidden Rocky Beach near Ġnejna', id: 70 },
  { num: 14, name: 'Għar ir-Riħ',                    id: 3  },
  { num: 15, name: 'Blata tal-Melħ Rock Passage',    id: 71 },  // was 40 (the overhang rock nearby) until 31 Dec 2026
  { num: 16, name: 'Ix-Xaqqa Valley',                id: 24 },
  { num: 17, name: 'Wied Babu',                      id: 59 },
  { num: 18, name: "L-Għar ta' Bla Saqaf",           id: 16 },
  { num: 19, name: 'Xlendi Tower Coastal Path',      id: 73 },
  { num: 20, name: 'Mini Inland Sea',                id: 52 },
  { num: 21, name: 'Għar Ħanex Sea Cave',            id: 74 },
  { num: 22, name: 'Carolina Grotto',                id: 58 },
  { num: 23, name: 'Il-Kalanka',                     id: 75 },
  { num: 24, name: 'Paradise Bay',                   id: 55 },
  { num: 25, name: 'Imġiebaħ Beach',                 id: 76 },
  { num: 26, name: "L-Għar ta' Santa Katarina",      id: 77 },
  { num: 27, name: 'Tas-Simar Natural Arch',         id: 78 },
  { num: 28, name: 'Munxar Path',                    id: 8  },
  { num: 29, name: 'Dingli Cliffs',                  id: 19 },
  { num: 30, name: 'Hidden Pool',                    id: 79 },
];

// 2027: thirty places that were not on the 2026 list (its page promised "a brand new list of 30"), picked 31 Dec 2026
// from 2026 page views, Google searches and photo strength, with a place 80 m from a 2026 one left out. The names are
// the place titles until a reel names one differently: then change it here. Ordered for the page: strong photos first,
// islands and kinds of place mixed, the Blue Grotto last.
export const TOP_PLACES_2027: readonly TopPlaceEntry[] = [
  { num: 1,  name: 'Santa Maria Caves',                     id: 62 },
  { num: 2,  name: 'Coral Lagoon',                          id: 13 },
  { num: 3,  name: 'Cave Facing Fungus Rock',               id: 46 },
  { num: 4,  name: 'Mistra Bay',                            id: 18 },
  { num: 5,  name: 'Mdina, the Silent City',                id: 31 },
  { num: 6,  name: 'Għajn Tuffieħa Cave',                   id: 37 },
  { num: 7,  name: 'Comino Natural Window',                 id: 17 },
  { num: 8,  name: 'Victoria Lines, Top of the World',      id: 32 },
  { num: 9,  name: 'Hofriet Window',                        id: 10 },
  { num: 10, name: 'Cittadella',                            id: 64 },
  { num: 11, name: 'Il-Mara',                               id: 2  },
  { num: 12, name: 'Anchor Bay & Popeye Cliffs',            id: 57 },
  { num: 13, name: 'Għar iċ-Ċomb',                          id: 22 },
  { num: 14, name: 'Inland Sea',                            id: 38 },
  { num: 15, name: 'Shrine of Our Lady of Mount Carmel',    id: 33 },
  { num: 16, name: 'Ras id-Dawwara Cave',                   id: 35 },
  { num: 17, name: 'Elephant Rock',                         id: 7  },
  { num: 18, name: 'Għar Ħasan Trail',                      id: 60 },
  { num: 19, name: 'Xlendi Bay',                            id: 50 },
  { num: 20, name: 'Miġra l-Ferħa',                         id: 34 },
  { num: 21, name: 'Birgu (Vittoriosa)',                    id: 26 },
  { num: 22, name: "Cliffside Cave above Pullicino's Cove", id: 42 },
  { num: 23, name: 'Il-Ġebla l-Imtaqqba',                   id: 14 },
  { num: 24, name: 'L-Għawseġ',                             id: 54 },
  { num: 25, name: 'Chinese Garden of Serenity',            id: 47 },
  { num: 26, name: "St Mark's Tower",                       id: 21 },
  { num: 27, name: 'Wied il-Għasel',                        id: 12 },
  { num: 28, name: 'Fort St Angelo',                        id: 27 },
  { num: 29, name: 'Lower Kalkara Gardens',                 id: 43 },
  { num: 30, name: 'Blue Grotto',                           id: 1  },
];

export const TOP_PLACES: Record<TopPlacesYear, readonly TopPlaceEntry[]> = {
  2026: TOP_PLACES_2026,
  2027: TOP_PLACES_2027,
};

export const TOP_PLACE_FILTERS: readonly TopPlaceFilter[] = [
  { id: 'all',    label: 'All' },
  { id: 'malta',  label: 'Malta' },
  { id: 'gozo',   label: 'Gozo' },
  { id: 'comino', label: 'Comino' },
  { id: 'hidden', label: 'Hidden gems' },
  { id: 'cave',   label: 'Caves' },
  { id: 'beach',  label: 'Beaches' },
  { id: 'easy',   label: 'Easy to reach' },
];

/**
 * Joins the editorial list with the location records. An entry whose location is
 * missing is dropped (and logged) rather than rendered as a dead card.
 */
export function resolveTopPlaces(entries: readonly TopPlaceEntry[], locations: readonly Location[]): TopPlace[] {
  const byId = new Map(locations.map(l => [l.id, l]));
  return entries.flatMap(entry => {
    const location = byId.get(entry.id);
    if (!location) {
      console.warn(`30 Places: location ${entry.id} (#${entry.num} ${entry.name}) not found`);
      return [];
    }
    return [{
      num: entry.num,
      rank: String(entry.num).padStart(2, '0'),
      name: entry.name,
      slug: location.slug,
      image: location.card ?? location.img,
      area: formatArea(location),
      island: getIsland(location) ?? Island.Malta,
      difficulty: location.difficulty,
      hidden: !!location.hidden,
      location,
    }];
  });
}

/** The place's number in a year's list (the current one by default), or null when it is not one of the 30. */
export function topPlaceNumber(locationId: number, year: TopPlacesYear = CURRENT_TOP_YEAR): number | null {
  return TOP_PLACES[year].find(e => e.id === locationId)?.num ?? null;
}

// "malta" means the main island only; the other filters reuse the map's matchesFilter.
export function matchesTopPlaceFilter(place: TopPlace, filter: TopPlaceFilterId): boolean {
  switch (filter) {
    case 'all':   return true;
    case 'malta': return place.island === Island.Malta;
    default:      return matchesFilter(place.location, filter);
  }
}
