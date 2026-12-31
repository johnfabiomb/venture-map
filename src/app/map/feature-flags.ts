// ── Development defaults ───────────────────────────────────────────────────
// Used by `npm start` / `ng serve` only.
// Production and staging builds swap this file via fileReplacements in angular.json.
// Edit freely here — changes here never affect a deployed build.
// ROUTE_BUILDER: the /malta/plan itinerary page (route only matches while true).
// PROMOTIONS: partner pins, deals and experiences on the map and in lists.
// GROUPS: the Explore Together pages /malta/groups and /malta/groups/:id.
// EVENTS: the What's On page, event pins and nearby events on place pages.
export const FEATURES = {
  ROUTE_BUILDER: false,
  PROMOTIONS: true,
  GROUPS: false,       // retired 30 Dec 2026: unused, and the database side is locked (see CLAUDE.md)
  EVENTS: false,
};
