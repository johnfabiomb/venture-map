import {
  normalizeForSearch
} from "./chunk-CGQMASCW.js";

// src/app/map/core/utils/location-search.util.ts
var TAG_WORDS = {
  "beach": ["beach", "beaches", "sand", "swim"],
  "bay": ["bay", "bays"],
  "cave": ["cave", "caves", "grotto"],
  "sea-cave": ["cave", "caves", "grotto", "sea"],
  "historical": ["historic", "historical", "history", "old"],
  "religious": ["church", "chapel", "religious"],
  "fortress": ["fort", "fortress", "tower"],
  "fortification": ["fort", "fortress", "tower"],
  "hidden": ["hidden", "secret", "gem"],
  "gozo": ["gozo"],
  "comino": ["comino"]
};
var cache = /* @__PURE__ */ new WeakMap();
function index(locations) {
  let built = cache.get(locations);
  if (!built) {
    built = locations.map((location) => {
      const names = [location.title, ...location.aka ?? []].map(normalizeForSearch);
      const titleWords = names.flatMap((n) => n.split(/[^a-z0-9]+/)).filter(Boolean);
      const area = normalizeForSearch(location.locality ?? "").split(/[^a-z0-9]+/).filter(Boolean);
      const tags = location.tags.flatMap((t) => TAG_WORDS[t] ?? [t]);
      return { location, names, titleWords, words: [...titleWords, ...area, ...tags] };
    });
    cache.set(locations, built);
  }
  return built;
}
function editsApart(a, b, max) {
  if (Math.abs(a.length - b.length) > max)
    return max + 1;
  let prev2 = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d = Math.min(d, prev2[j - 2] + 1);
      row.push(d);
      best = Math.min(best, d);
    }
    if (best > max)
      return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}
var allowedEdits = (q) => q.length >= 5 ? 2 : q.length >= 4 ? 1 : 0;
function wordScore(q, w) {
  if (w === q)
    return 4;
  if (w.startsWith(q))
    return 3;
  const max = allowedEdits(q);
  if (max) {
    const d = Math.min(editsApart(q, w, max), editsApart(q, w.slice(0, q.length + 1), max));
    if (d <= max)
      return d === 1 ? 2 : 1;
  }
  if (q.length >= 3 && w.includes(q))
    return 1;
  return 0;
}
function searchLocations(locations, query, limit = 20) {
  const words = normalizeForSearch(query).split(/[^a-z0-9]+/).filter(Boolean);
  if (!words.length)
    return [];
  const phrase = words.join(" ");
  const scored = [];
  for (const item of index(locations)) {
    let score = 0;
    let all = true;
    for (const q of words) {
      const inTitle = Math.max(0, ...item.titleWords.map((w) => wordScore(q, w)));
      const anywhere = inTitle || Math.max(0, ...item.words.map((w) => wordScore(q, w)));
      if (!anywhere) {
        all = false;
        break;
      }
      score += inTitle ? inTitle * 2 : anywhere;
    }
    if (!all)
      continue;
    if (item.names.some((n) => n.startsWith(phrase)))
      score += 6;
    else if (item.names.some((n) => n.includes(phrase)))
      score += 3;
    scored.push({ location: item.location, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.location.title.localeCompare(b.location.title)).slice(0, limit).map((s) => s.location);
}

export {
  searchLocations
};
//# sourceMappingURL=chunk-JM3KI47J.js.map
