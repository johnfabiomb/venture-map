// Which "30 places to visit in Malta" list is the current one, and its address. Every link in the app (tab bar,
// landing page, place badges, passport, search, Wrapped's pitch, not-found) points at the current list through
// TOP_PLACES_PATH, so a new year is one line here plus its list in top-places.data.ts, its route in map.routes.ts and
// its SEO entry in seo.config.ts. Earlier lists keep working at their own address (Instagram and ManyChat automations
// still send people there) but are noindex, out of the sitemap and linked from nowhere but their own page.
// No imports: the landing page and the tab bar read this without pulling the list data in.

export type TopPlacesYear = 2026 | 2027;

/** The list visitors are sent to. */
export const CURRENT_TOP_YEAR: TopPlacesYear = 2027;

/** Route segment and `?backTo=` value of a list: "30-places-2027". */
export function topPlacesKey(year: TopPlacesYear): string {
  return `30-places-${year}`;
}

export const TOP_PLACES_PATH = `/malta/${topPlacesKey(CURRENT_TOP_YEAR)}`;

/** The `?backTo=` values a place page accepts for its "Back to list" button: every list that has a page. */
export function isTopPlacesKey(value: string | null | undefined): boolean {
  return value === '30-places-2026' || value === '30-places-2027';
}
