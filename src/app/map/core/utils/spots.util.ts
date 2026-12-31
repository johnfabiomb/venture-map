// Finds the explorer spot already near a tapped point (used by the map tap card and add-spot, so a second photo goes on the existing spot).
import { MapSpot } from '@map/core/models';
import { haversineM } from '@map/core/utils/geo.utils';

/**
 * Two points this close are the same spot: tapping here offers the spot that is already on the
 * map (add your photo, recommend it) rather than pinning a copy. The admin queue flags copies
 * from 150 m, a looser net for a person to judge.
 */
export const SAME_SPOT_M = 80;

/** The closest spot within `withinM` of a point, and how far it is (whole metres). Waiting spots count only for their author. */
export function spotAt(lat: number, lon: number, spots: readonly MapSpot[], withinM = SAME_SPOT_M): { spot: MapSpot; m: number } | null {
  let best: { spot: MapSpot; m: number } | null = null;
  for (const spot of spots) {
    if (spot.pending && !spot.mine) continue;
    const m = haversineM(lat, lon, spot.lat, spot.lon);
    if (m <= withinM && (!best || m < best.m)) best = { spot, m: Math.round(m) };
  }
  return best;
}
