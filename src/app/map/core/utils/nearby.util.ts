// Distance-based "nearby" helpers over locations.json: closest places on the same island, the place a tapped point sits at, and the
// distance label. Used by the map bridge (Nearby chip and pins), the map shell, place and spot pages and the add-spot flow. Pure, no storage.
import { Location } from '@map/core/models';
import { haversineKm } from '@map/core/utils/geo.utils';
import { getIsland } from '@map/core/utils/location-filter.util';

/** A place near another one, and how far it is as the crow flies. */
export interface NearbyPlace {
  location: Location;
  km: number;
}

/** How far around an open place the map looks for neighbours, and how many it shows at most. */
export const NEARBY_MAP_KM = 5;
export const NEARBY_MAP_LIMIT = 6;
/** A place with no route is framed with its closest neighbours within this distance, so it never sits alone. */
export const NEARBY_FRAME_KM = 2.5;
export const NEARBY_FRAME_COUNT = 2;
/** "Make a half day of it": the place and its closest neighbours within an easy hop. */
export const HALF_DAY_KM = 3;
export const HALF_DAY_EXTRA = 2;

/**
 * The places closest to `origin`, nearest first. Same island only: a place across the water
 * is a ferry away, not a short hop, however close it looks on the map.
 */
export function closestPlaces(origin: Location, all: readonly Location[], limit: number, withinKm = Infinity): NearbyPlace[] {
  const island = getIsland(origin);
  return all
    .filter(l => l.id !== origin.id && getIsland(l) === island)
    .map(location => ({ location, km: haversineKm(origin.lat, origin.lon, location.lat, location.lon) }))
    .filter(n => n.km <= withinKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}

/** A tapped point counts as "at" a place within this distance: close enough that a photo there is a photo of it. */
export const AT_PLACE_KM = 0.3;

/** The place closest to a point within `withinKm`, if any (any island: the point is where someone is, not a place). */
export function placeAt(lat: number, lon: number, all: readonly Location[], withinKm = AT_PLACE_KM): NearbyPlace | null {
  let best: NearbyPlace | null = null;
  for (const location of all) {
    const km = haversineKm(lat, lon, location.lat, location.lon);
    if (km <= withinKm && (!best || km < best.km)) best = { location, km };
  }
  return best;
}

/** "450 m" under a kilometre (to the nearest 50 m), "1.2 km" above. */
// Under 1 km in steps of 50 m (never under 50 m); the rounding is decided first, so 0.98 km reads "1.0 km", not "1000 m".
export function formatKm(km: number): string {
  const m = Math.max(50, Math.round(km * 20) * 50);
  return m < 1000 ? `${m} m` : `${km.toFixed(1)} km`;
}
