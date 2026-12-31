// Small geography helpers shared by the app: great-circle distance (km and m), the Google Maps pin link, and the Malta bounding box.
const EARTH_RADIUS_KM = 6371;

function haversineRad(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  return EARTH_RADIUS_KM * haversineRad(lat1, lon1, lat2, lon2);
}

export function haversineM(lat1: number, lon1: number, lat2: number, lon2: number): number {
  return EARTH_RADIUS_KM * 1000 * haversineRad(lat1, lon1, lat2, lon2);
}

/**
 * A pin on the coordinates in Google Maps (the app on a phone), never a route.
 * A directions link starts wherever the visitor is, which for someone planning
 * from abroad is a route across Europe; the pin lets them choose the mode there.
 */
export function googleMapsPinUrl(lat: number, lon: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
}

/** The box a spot must sit in: Malta, Gozo and Comino with their coast. Mirrors the CHECK on `spots.lat/lon` in the map database. */
// Same box as the CHECK on the spots table and the range test in the add-spot RPC (supabase/schema.sql); it also contains open sea.
const SPOT_BOUNDS = { minLat: 35.77, maxLat: 36.10, minLon: 14.15, maxLon: 14.60 };

export function inMalta(lat: number, lon: number): boolean {
  return lat >= SPOT_BOUNDS.minLat && lat <= SPOT_BOUNDS.maxLat && lon >= SPOT_BOUNDS.minLon && lon <= SPOT_BOUNDS.maxLon;
}
