// src/app/map/pages/top-places/top-places.year.ts
var CURRENT_TOP_YEAR = 2027;
function topPlacesKey(year) {
  return `30-places-${year}`;
}
var TOP_PLACES_PATH = `/malta/${topPlacesKey(CURRENT_TOP_YEAR)}`;
function isTopPlacesKey(value) {
  return value === "30-places-2026" || value === "30-places-2027";
}

export {
  CURRENT_TOP_YEAR,
  topPlacesKey,
  TOP_PLACES_PATH,
  isTopPlacesKey
};
//# sourceMappingURL=chunk-7GAP36IM.js.map
