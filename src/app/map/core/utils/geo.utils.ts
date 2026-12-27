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
