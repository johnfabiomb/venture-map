// Flag values of the production build: angular.json fileReplacements swaps this in for src/app/map/feature-flags.ts.
// Keep the keys identical in the three flag files.
export const FEATURES = {
  ROUTE_BUILDER: false,
  PROMOTIONS: true,
  GROUPS: false,       // retired 30 Dec 2026: unused, and the database side is locked (see CLAUDE.md)
  EVENTS: false,       // off until events.json lists events again (see Feature Flags in CLAUDE.md)
};
