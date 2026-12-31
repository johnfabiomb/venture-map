// Typo-tolerant place search for the map search box and list: every typed word must match the title (or another name the
// place goes by, `aka`), area or kind of place.
// The index of normalised words is built once per locations array (WeakMap cache). Pure and offline.
import { Location } from '@map/core/models';
import { normalizeForSearch } from '@map/core/utils/location-filter.util';

/** Words that say what kind of place it is, so "cave gozo" or "beach" find places too. */
const TAG_WORDS: Record<string, string[]> = {
  'beach': ['beach', 'beaches', 'sand', 'swim'],
  'bay': ['bay', 'bays'],
  'cave': ['cave', 'caves', 'grotto'],
  'sea-cave': ['cave', 'caves', 'grotto', 'sea'],
  'historical': ['historic', 'historical', 'history', 'old'],
  'religious': ['church', 'chapel', 'religious'],
  'fortress': ['fort', 'fortress', 'tower'],
  'fortification': ['fort', 'fortress', 'tower'],
  'hidden': ['hidden', 'secret', 'gem'],
  'gozo': ['gozo'],
  'comino': ['comino'],
};

/** `names`: the title and the other names people know the place by (`aka`, "Wied Babu"), all scored as the title. */
interface Indexed { location: Location; names: string[]; titleWords: string[]; words: string[]; }

const cache = new WeakMap<readonly Location[], Indexed[]>();

function index(locations: readonly Location[]): Indexed[] {
  let built = cache.get(locations);
  if (!built) {
    built = locations.map(location => {
      const names = [location.title, ...(location.aka ?? [])].map(normalizeForSearch);
      const titleWords = names.flatMap(n => n.split(/[^a-z0-9]+/)).filter(Boolean);
      const area = normalizeForSearch(location.locality ?? '').split(/[^a-z0-9]+/).filter(Boolean);
      const tags = location.tags.flatMap(t => TAG_WORDS[t] ?? [t]);
      return { location, names, titleWords, words: [...titleWords, ...area, ...tags] };
    });
    cache.set(locations, built);
  }
  return built;
}

/**
 * Letters to add, drop, change or swap to turn `a` into `b` (optimal string alignment),
 * giving up as soon as it must exceed `max`: only "is it close?" matters, never how far.
 */
function editsApart(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
      row.push(d);
      best = Math.min(best, d);
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

/** How many typing mistakes a typed word may carry: none when short, two once it is long. */
// Typo budget by word length: 0 below 4 letters, 1 at 4, 2 from 5.
const allowedEdits = (q: string) => (q.length >= 5 ? 2 : q.length >= 4 ? 1 : 0);

/** How well one typed word matches one word of the place: 0 is no match. */
function wordScore(q: string, w: string): number {
  if (w === q) return 4;
  if (w.startsWith(q)) return 3;
  const max = allowedEdits(q);
  if (max) {
    // Against the whole word, and against its start (a typo in a word still being typed).
    const d = Math.min(editsApart(q, w, max), editsApart(q, w.slice(0, q.length + 1), max));
    if (d <= max) return d === 1 ? 2 : 1;
  }
  if (q.length >= 3 && w.includes(q)) return 1;
  return 0;
}

/**
 * Places matching what someone typed, best first. Every typed word must match the
 * title, the area or the kind of place; Maltese letters are optional (ħ = h, għ = gh)
 * and typing mistakes are forgiven in longer words ("grota" finds the Blue Grotto).
 */
export function searchLocations(locations: readonly Location[], query: string, limit = 20): Location[] {
  const words = normalizeForSearch(query).split(/[^a-z0-9]+/).filter(Boolean);
  if (!words.length) return [];
  const phrase = words.join(' ');

  const scored: { location: Location; score: number }[] = [];
  for (const item of index(locations)) {
    let score = 0;
    let all = true;
    for (const q of words) {
      const inTitle = Math.max(0, ...item.titleWords.map(w => wordScore(q, w)));
      const anywhere = inTitle || Math.max(0, ...item.words.map(w => wordScore(q, w)));
      if (!anywhere) { all = false; break; }
      score += inTitle ? inTitle * 2 : anywhere;
    }
    if (!all) continue;
    if (item.names.some(n => n.startsWith(phrase))) score += 6;
    else if (item.names.some(n => n.includes(phrase))) score += 3;
    scored.push({ location: item.location, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.location.title.localeCompare(b.location.title))
    .slice(0, limit)
    .map(s => s.location);
}
