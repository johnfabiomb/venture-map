// Your Malta Wrapped logic: which year it covers and until when it shows, the share link, the six explorer types, and the summary
// (opened places, type, "more than N% of explorers") from the my_wrapped RPC answer. Used by the Wrapped page and the Me page.
// The year (2026) and the end date (1 Feb 2027, Malta time) are typed constants: next year needs a code change.
import { BASE_URL } from '@map/core/services/seo.config';
import { IconName } from '@map/ui/icon/icon.component';
import { Location, WrappedYear } from '@map/core/models';

/** The year the Wrapped looks back on; the page and its banners show until the end of January after it. */
export const WRAPPED_YEAR = 2026;
export const WRAPPED_UNTIL = new Date('2027-02-01T00:00:00+01:00');

export function wrappedOpen(now = new Date()): boolean {
  return now < WRAPPED_UNTIL;
}

/** A shared Wrapped link: it opens the pitch to see your own, and carries the invite code. */
export function wrappedLink(code: string | null): string {
  return `${BASE_URL}/malta/wrapped/${code ? `?u=${encodeURIComponent(code)}` : ''}`;
}

export interface ExplorerType {
  id: string;
  name: string;
  line: string;
  icon: IconName;
  tags: readonly string[];
}

/** What kind of explorer the places you opened say you are. Tags come from locations.json. */
export const EXPLORER_TYPES: readonly ExplorerType[] = [
  { id: 'caves',   name: 'Cave Hunter',            icon: 'mountain',   tags: ['cave', 'sea-cave'],
    line: 'You go where the light ends. Caves and sea caves first, always.' },
  { id: 'sea',     name: 'Sea Seeker',             icon: 'waves',      tags: ['swimming', 'snorkeling', 'beach', 'bay', 'lagoon', 'kayak', 'boat-trip'],
    line: 'Clear water first, everything else later.' },
  { id: 'cliffs',  name: 'Cliff and Sunset Chaser', icon: 'sun',       tags: ['viewpoint', 'cliffs', 'sunset', 'natural-arch', 'rock-formation', 'photography'],
    line: 'Big views, high edges and the last light of the day.' },
  { id: 'trails',  name: 'Trail Hiker',            icon: 'footprints', tags: ['hiking', 'trail', 'coastal-walk', 'valley', 'nature'],
    line: 'Shoes on, phone in your pocket, Malta on foot.' },
  { id: 'history', name: 'History Buff',           icon: 'landmark',   tags: ['historical', 'cultural', 'landmark', 'fortification', 'tower'],
    line: 'Temples, towers and forts. You came for the stories.' },
  { id: 'islands', name: 'Island Hopper',          icon: 'sailboat',   tags: ['gozo', 'comino'],
    line: 'One island was never enough. Gozo and Comino called you.' },
];

export const FIRST_STEPS_TYPE: ExplorerType = {
  id: 'new', name: 'Malta Explorer', icon: 'compass', tags: [],
  line: 'Your Malta story is only starting. 2027 is the year to fill your passport.',
};

/**
 * The type whose places you opened most, compared with how common those places are on the
 * map (so the many viewpoints do not make everyone a Cliff Chaser). Ties go to the earlier type.
 */
export function explorerType(opened: readonly { location: Location; views: number }[], all: readonly Location[]): ExplorerType {
  const total = opened.reduce((n, o) => n + o.views, 0);
  if (!total) return FIRST_STEPS_TYPE;
  let best: ExplorerType = FIRST_STEPS_TYPE, bestScore = 0;
  for (const type of EXPLORER_TYPES) {
    const has = (l: Location) => (l.tags ?? []).some(t => type.tags.includes(t));
    const base = all.filter(has).length / all.length;
    if (!base) continue;
    const mine = opened.filter(o => has(o.location)).reduce((n, o) => n + o.views, 0) / total;
    const score = mine / base;
    if (mine > 0 && score > bestScore) { best = type; bestScore = score; }
  }
  return best;
}

export interface WrappedSummary {
  opened: { location: Location; views: number; saved: boolean }[];
  type: ExplorerType;
  /** Share of explorers who opened fewer places than you, 0..100; null when the year has too few explorers to say. */
  beat: number | null;
  saved: number;
  thirty: number;
  views: number;
}

/** Everything the page and the story picture show, from the database's answer and the place list. */
// `beat` is shown only when at least 20 explorers opened a place that year, so early on it is null. Places missing from locations.json are dropped.
export function summarise(year: WrappedYear, all: readonly Location[], thirty: ReadonlySet<string>): WrappedSummary {
  const bySlug = new Map(all.map(l => [l.slug, l]));
  const opened = year.places
    .map(p => ({ location: bySlug.get(p.slug), views: p.views, saved: p.saved }))
    .filter((o): o is { location: Location; views: number; saved: boolean } => !!o.location);
  return {
    opened,
    type: explorerType(opened, all),
    beat: year.explorers >= 20 && opened.length ? Math.round(year.fewer / year.explorers * 100) : null,
    saved: opened.filter(o => o.saved).length,
    thirty: opened.filter(o => thirty.has(o.location.slug)).length,
    views: opened.reduce((n, o) => n + o.views, 0),
  };
}
