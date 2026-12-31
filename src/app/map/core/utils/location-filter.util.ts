// Place list helpers: the filter chips (matchesFilter reads each place's tags), island and area labels, difficulty colours and the
// search normaliser that makes Maltese letters optional. Used by the list, search, place pages and the 30 Places page.
import type { IconName } from '@map/ui/icon/icon.component';
import { Difficulty, Island, Location } from '@map/core/models';

// No caller anywhere (grep toLocationSlug): dead code. Slugs come ready-made from locations.json.
export function toLocationSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/ħ/g, 'h')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[''`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Strips Maltese-specific characters so users can search with a plain English
// keyboard. Għ→gh and Ħ→h must be replaced before NFD decomposition.
// NFD + combining-mark removal then handles Ċ→c, Ġ→g, Ż→z automatically.
// Applied to both the query AND the candidate title — originals are never changed.
export function normalizeForSearch(str: string): string {
  return str
    .toLowerCase()
    .replace(/għ/gi, 'gh')
    .replace(/ħ/gi, 'h')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export interface FilterOption {
  id: FilterId;
  label: string;
  icon: IconName;
}

export interface FilterContext {
  dealLocationIds?: Set<number>;
}

export type FilterId = 'deals' | 'beach' | 'cave' | 'historical' | 'hidden' | 'easy' | 'hard' | 'gozo' | 'comino';

export const FILTER_OPTIONS: FilterOption[] = [
  { id: 'deals',      label: 'Deals',       icon: 'tag' },
  { id: 'hidden',     label: 'Hidden Gems', icon: 'gem' },
  { id: 'cave',       label: 'Caves',       icon: 'mountain' },
  { id: 'beach',      label: 'Beaches',     icon: 'sun' },
  { id: 'historical', label: 'Historical',  icon: 'landmark' },
  { id: 'easy',       label: 'Easy',        icon: 'footprints' },
  { id: 'hard',       label: 'Hard',        icon: 'flame' },
  { id: 'gozo',       label: 'Gozo',        icon: 'sailboat' },
  { id: 'comino',     label: 'Comino',      icon: 'anchor' },
];

// Filters use the tags array only (not the difficulty field); "hidden" is the tag behind the "Hidden Gems" chip. The deals chip needs the caller to pass the place ids that have deals.
export function matchesFilter(location: Location, filter: FilterId, ctx?: FilterContext): boolean {
  const tags = location.tags;
  switch (filter) {
    case 'deals':      return ctx?.dealLocationIds?.has(location.id) ?? false;
    case 'beach':      return tags.includes('beach') || tags.includes('bay');
    case 'cave':       return tags.includes('cave') || tags.includes('sea-cave');
    case 'historical': return tags.includes('historical') || tags.includes('religious')
                           || tags.includes('fortress') || tags.includes('fortification')
                           || tags.includes('cultural');
    case 'hidden':     return tags.includes('hidden');
    case 'easy':       return tags.includes('easy');
    case 'hard':       return tags.includes('hard');
    case 'gozo':       return tags.includes('gozo');
    case 'comino':     return tags.includes('comino');
  }
}

// Island is not a field: a place counts as Gozo or Comino only if it carries that tag, otherwise null (Malta).
export function getIsland(location: Location): Island | null {
  if (location.tags.includes('gozo'))   return Island.Gozo;
  if (location.tags.includes('comino')) return Island.Comino;
  return null;
}

export function getIslandLabel(location: Location): string | null {
  const island = getIsland(location);
  if (island === Island.Gozo)   return 'Gozo';
  if (island === Island.Comino) return 'Comino';
  return null;
}

/** "Gozo-Xagħra" → "Xagħra, Gozo"; "Mellieħa" → "Mellieħa, Malta"; "Comino" → "Comino". */
export function formatArea(location: Location): string {
  const island = getIslandLabel(location) ?? 'Malta';
  const place = (location.locality ?? '').replace(/^(Gozo|Comino)-/, '').trim();
  return !place || place === island ? island : `${place}, ${island}`;
}

export function difficultyColor(difficulty: Difficulty): string {
  switch (difficulty) {
    case Difficulty.Easy:     return '#22c55e';
    case Difficulty.Hard:     return '#ef4444';
    case Difficulty.Moderate: return '#f59e0b';
  }
}

/** 1234 → "1.2K". */
export function fmtStatCount(n: number): string {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(n);
}
