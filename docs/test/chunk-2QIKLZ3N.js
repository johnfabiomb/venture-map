import {
  Difficulty,
  Island
} from "./chunk-4REJZHZU.js";

// src/app/map/core/utils/location-filter.util.ts
function normalizeForSearch(str) {
  return str.toLowerCase().replace(/għ/gi, "gh").replace(/ħ/gi, "h").normalize("NFD").replace(/[̀-ͯ]/g, "");
}
var FILTER_OPTIONS = [
  { id: "deals", label: "Deals", icon: "tag" },
  { id: "hidden", label: "Hidden Gems", icon: "gem" },
  { id: "cave", label: "Caves", icon: "mountain" },
  { id: "beach", label: "Beaches", icon: "sun" },
  { id: "historical", label: "Historical", icon: "landmark" },
  { id: "easy", label: "Easy", icon: "footprints" },
  { id: "hard", label: "Hard", icon: "flame" },
  { id: "gozo", label: "Gozo", icon: "sailboat" },
  { id: "comino", label: "Comino", icon: "anchor" }
];
function matchesFilter(location, filter, ctx) {
  const tags = location.tags;
  switch (filter) {
    case "deals":
      return ctx?.dealLocationIds?.has(location.id) ?? false;
    case "beach":
      return tags.includes("beach") || tags.includes("bay");
    case "cave":
      return tags.includes("cave") || tags.includes("sea-cave");
    case "historical":
      return tags.includes("historical") || tags.includes("religious") || tags.includes("fortress") || tags.includes("fortification") || tags.includes("cultural");
    case "hidden":
      return tags.includes("hidden");
    case "easy":
      return tags.includes("easy");
    case "hard":
      return tags.includes("hard");
    case "gozo":
      return tags.includes("gozo");
    case "comino":
      return tags.includes("comino");
  }
}
function getIsland(location) {
  if (location.tags.includes("gozo"))
    return Island.Gozo;
  if (location.tags.includes("comino"))
    return Island.Comino;
  return null;
}
function getIslandLabel(location) {
  const island = getIsland(location);
  if (island === Island.Gozo)
    return "Gozo";
  if (island === Island.Comino)
    return "Comino";
  return null;
}
function formatArea(location) {
  const island = getIslandLabel(location) ?? "Malta";
  const place = (location.locality ?? "").replace(/^(Gozo|Comino)-/, "").trim();
  return !place || place === island ? island : `${place}, ${island}`;
}
function difficultyColor(difficulty) {
  switch (difficulty) {
    case Difficulty.Easy:
      return "#22c55e";
    case Difficulty.Hard:
      return "#ef4444";
    case Difficulty.Moderate:
      return "#f59e0b";
  }
}
function fmtStatCount(n) {
  return n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(n);
}

export {
  normalizeForSearch,
  FILTER_OPTIONS,
  matchesFilter,
  getIsland,
  getIslandLabel,
  formatArea,
  difficultyColor,
  fmtStatCount
};
//# sourceMappingURL=chunk-2QIKLZ3N.js.map
