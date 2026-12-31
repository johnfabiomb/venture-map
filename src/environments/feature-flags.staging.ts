// Flag values of the staging build (docs/test/): swapped in for src/app/map/feature-flags.ts by angular.json.
// Keep the keys identical in the three flag files.
export const FEATURES = {
  ROUTE_BUILDER: false,
  PROMOTIONS: true,    // ← staging: always on for preview
  GROUPS: false,       // retired 30 Dec 2026 (see CLAUDE.md)
  EVENTS: false,
};
