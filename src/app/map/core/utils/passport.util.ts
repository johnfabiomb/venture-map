// Builds the three shareable links of the map (passport, trip list, tag) from the fixed site address, and reads a trip list back.
// Used by the passport, saved-places, trip and together pages and by user-data.service (referralLink). The tokens in these URLs
// (?t= on /malta/together/) are sent to Google Analytics as part of page_location (see analytics.service.ts).
import { BASE_URL } from '@map/core/services/seo.config';

/**
 * Shared links point at prerendered pages (/malta/passport, /malta/trip, /malta/together) on purpose: GitHub
 * Pages answers anything else with the 404 page, so a link preview would show the booking card.
 */

/** An explorer's passport; the code also makes the link their invitation. */
export function passportLink(code: string): string {
  return `${BASE_URL}/malta/passport/?u=${encodeURIComponent(code)}`;
}

/** A trip list: the places in the order they were saved, and who shared it when signed in. */
export function tripLink(slugs: readonly string[], code: string | null): string {
  const by = code ? `&by=${encodeURIComponent(code)}` : '';
  return `${BASE_URL}/malta/trip/?p=${slugs.map(encodeURIComponent).join(',')}${by}`;
}

/** A tag in a photo: the link asks "were you there together?" (or claims an invite). */
export function togetherLink(token: string): string {
  return `${BASE_URL}/malta/together/?t=${encodeURIComponent(token)}`;
}

/** The places a trip link names that the map knows, without repeats, in their order. */
export function parseTrip(param: string | null, known: ReadonlySet<string>): string[] {
  const seen = new Set<string>();
  for (const raw of (param ?? '').split(',')) {
    const slug = raw.trim().toLowerCase();
    if (known.has(slug)) seen.add(slug);
  }
  return [...seen];
}

/** Round numbers of places worth aiming for; the passport shows how far the next one is. */
const MILESTONES = [1, 5, 10, 15, 20, 30, 45, 60];

export function nextMilestone(visited: number, total: number): number | null {
  return [...MILESTONES, total].find(m => m > visited && m <= total) ?? null;
}
