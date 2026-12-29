import {
  BASE_URL
} from "./chunk-IDTAEG77.js";

// src/app/map/core/utils/wrapped.util.ts
var WRAPPED_YEAR = 2026;
var WRAPPED_UNTIL = /* @__PURE__ */ new Date("2027-02-01T00:00:00+01:00");
function wrappedOpen(now = /* @__PURE__ */ new Date()) {
  return now < WRAPPED_UNTIL;
}
function wrappedLink(code) {
  return `${BASE_URL}/malta/wrapped/${code ? `?u=${encodeURIComponent(code)}` : ""}`;
}
var EXPLORER_TYPES = [
  {
    id: "caves",
    name: "Cave Hunter",
    icon: "mountain",
    tags: ["cave", "sea-cave"],
    line: "You go where the light ends. Caves and sea caves first, always."
  },
  {
    id: "sea",
    name: "Sea Seeker",
    icon: "waves",
    tags: ["swimming", "snorkeling", "beach", "bay", "lagoon", "kayak", "boat-trip"],
    line: "Clear water first, everything else later."
  },
  {
    id: "cliffs",
    name: "Cliff and Sunset Chaser",
    icon: "sun",
    tags: ["viewpoint", "cliffs", "sunset", "natural-arch", "rock-formation", "photography"],
    line: "Big views, high edges and the last light of the day."
  },
  {
    id: "trails",
    name: "Trail Hiker",
    icon: "footprints",
    tags: ["hiking", "trail", "coastal-walk", "valley", "nature"],
    line: "Shoes on, phone in your pocket, Malta on foot."
  },
  {
    id: "history",
    name: "History Buff",
    icon: "landmark",
    tags: ["historical", "cultural", "landmark", "fortification", "tower"],
    line: "Temples, towers and forts. You came for the stories."
  },
  {
    id: "islands",
    name: "Island Hopper",
    icon: "sailboat",
    tags: ["gozo", "comino"],
    line: "One island was never enough. Gozo and Comino called you."
  }
];
var FIRST_STEPS_TYPE = {
  id: "new",
  name: "Malta Explorer",
  icon: "compass",
  tags: [],
  line: "Your Malta story is only starting. 2027 is the year to fill your passport."
};
function explorerType(opened, all) {
  const total = opened.reduce((n, o) => n + o.views, 0);
  if (!total)
    return FIRST_STEPS_TYPE;
  let best = FIRST_STEPS_TYPE, bestScore = 0;
  for (const type of EXPLORER_TYPES) {
    const has = (l) => (l.tags ?? []).some((t) => type.tags.includes(t));
    const base = all.filter(has).length / all.length;
    if (!base)
      continue;
    const mine = opened.filter((o) => has(o.location)).reduce((n, o) => n + o.views, 0) / total;
    const score = mine / base;
    if (mine > 0 && score > bestScore) {
      best = type;
      bestScore = score;
    }
  }
  return best;
}
function summarise(year, all, thirty) {
  const bySlug = new Map(all.map((l) => [l.slug, l]));
  const opened = year.places.map((p) => ({ location: bySlug.get(p.slug), views: p.views, saved: p.saved })).filter((o) => !!o.location);
  return {
    opened,
    type: explorerType(opened, all),
    beat: year.explorers >= 20 && opened.length ? Math.round(year.fewer / year.explorers * 100) : null,
    saved: opened.filter((o) => o.saved).length,
    thirty: opened.filter((o) => thirty.has(o.location.slug)).length,
    views: opened.reduce((n, o) => n + o.views, 0)
  };
}

export {
  WRAPPED_YEAR,
  wrappedOpen,
  wrappedLink,
  summarise
};
//# sourceMappingURL=chunk-BJSKQO6A.js.map
