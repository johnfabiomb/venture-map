import { CalendarEntry, CalendarView } from '@booking/core/interfaces/calendar.interface';

/**
 * Grid maths for the calendar page (§39).
 *
 * Everything here works in the viewer's LOCAL time, deliberately and consistently: a slot
 * is an instant, and a calendar is a wall-clock object. Comparing ISO strings instead (the
 * mistake `period.util` documents) files a 00:30 job under the previous day, which on a
 * month grid is a job that visibly sits in the wrong square.
 *
 * The week starts on MONDAY, matching Google Calendar's default in Europe and the screen
 * the owner compares this page against.
 */

const DAY_MS = 86_400_000;

/** Midnight local, as a new Date. */
export const startOfDay = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const addDays = (d: Date, n: number): Date =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const sameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const isToday = (d: Date): boolean => sameDay(d, new Date());

/** Monday of the week containing `d`. getDay() is 0=Sunday, so Sunday walks back six. */
export function startOfWeek(d: Date): Date {
  const day = startOfDay(d);
  const shift = (day.getDay() + 6) % 7;
  return addDays(day, -shift);
}

/**
 * The six-week block a month view draws: always 42 cells, so the grid never changes height
 * as you page through months (a grid that reflows between 5 and 6 rows makes every click
 * move the row you were reading).
 */
export function monthGrid(ref: Date): Date[] {
  const first = new Date(ref.getFullYear(), ref.getMonth(), 1);
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}

export function weekGrid(ref: Date): Date[] {
  const start = startOfWeek(ref);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

/**
 * The window to FETCH for a view. Deliberately wider than what is drawn: a month view
 * shows parts of two neighbouring months, and a job that starts before the window but runs
 * into it still has to appear.
 */
export function rangeFor(view: CalendarView, ref: Date): { from: Date; to: Date } {
  if (view === 'day') return { from: startOfDay(ref), to: addDays(ref, 1) };
  if (view === 'week') {
    const start = startOfWeek(ref);
    return { from: start, to: addDays(start, 7) };
  }
  const grid = monthGrid(ref);
  return { from: grid[0], to: addDays(grid[41], 1) };
}

/** What the header says you are looking at. */
export function titleFor(view: CalendarView, ref: Date): string {
  if (view === 'day') {
    return ref.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  if (view === 'week') {
    const days = weekGrid(ref);
    const a = days[0], b = days[6];
    const sameMonth = a.getMonth() === b.getMonth();
    const left = a.toLocaleDateString(undefined, { day: 'numeric', month: sameMonth ? undefined : 'short' });
    const right = b.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    return `${left} to ${right}`;
  }
  return ref.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

/** Step one view-unit forwards or backwards. */
export function step(view: CalendarView, ref: Date, dir: 1 | -1): Date {
  if (view === 'day') return addDays(ref, dir);
  if (view === 'week') return addDays(ref, 7 * dir);
  return new Date(ref.getFullYear(), ref.getMonth() + dir, 1);
}

/** The entries touching one day, soonest first. An entry spanning midnight appears on
 *  BOTH days, which is what a calendar shows and what Google does. */
export function entriesOn(entries: CalendarEntry[], day: Date): CalendarEntry[] {
  const from = startOfDay(day).getTime();
  const to = from + DAY_MS;
  return entries
    .filter(e => new Date(e.start).getTime() < to && new Date(e.end).getTime() > from)
    .sort((a, b) => a.start.localeCompare(b.start));
}

/** One entry positioned inside a day column, as percentages of the 24h height. */
export interface PositionedEntry {
  entry: CalendarEntry;
  /** % from the top of the day, and % of the day's height. */
  top: number;
  height: number;
  /** Side-by-side placement for overlapping entries, as a fraction of the column. */
  left: number;
  width: number;
}

/**
 * Lay a day's entries out in columns so overlapping ones sit side by side instead of on
 * top of each other.
 *
 * Entries are grouped into CLUSTERS of things that actually overlap, and each cluster is
 * divided by its own widest point. Dividing the whole day by its busiest moment instead
 * would squeeze a lone morning job into a third of the width because the afternoon has
 * three overlapping ones.
 */
export function layoutDay(entries: CalendarEntry[], day: Date): PositionedEntry[] {
  const dayStart = startOfDay(day).getTime();
  const clamp = (v: number) => Math.max(0, Math.min(1, v));

  const items = entriesOn(entries, day).map(entry => {
    const s = clamp((new Date(entry.start).getTime() - dayStart) / DAY_MS);
    const e = clamp((new Date(entry.end).getTime() - dayStart) / DAY_MS);
    // A zero-length or sub-15-minute block still has to be clickable.
    const height = Math.max(e - s, 0.0104);
    return { entry, start: s, end: s + height };
  });

  const out: PositionedEntry[] = [];
  let cluster: typeof items = [];
  let clusterEnd = -1;

  const flush = () => {
    if (!cluster.length) return;
    // Greedy column packing: the first column whose last entry has already finished.
    const columns: number[] = [];
    const placed = cluster.map(it => {
      let col = columns.findIndex(end => end <= it.start + 1e-9);
      if (col === -1) { col = columns.length; columns.push(it.end); }
      else columns[col] = it.end;
      return { it, col };
    });
    const width = 1 / columns.length;
    placed.forEach(({ it, col }) => out.push({
      entry: it.entry,
      top: it.start * 100,
      height: (it.end - it.start) * 100,
      left: col * width * 100,
      width: width * 100,
    }));
    cluster = [];
    clusterEnd = -1;
  };

  for (const it of items) {
    if (cluster.length && it.start >= clusterEnd - 1e-9) flush();
    cluster.push(it);
    clusterEnd = Math.max(clusterEnd, it.end);
  }
  flush();
  return out;
}

/** 00:00 … 23:00 for the hour gutter. */
export const HOURS: readonly number[] = Array.from({ length: 24 }, (_, i) => i);

export const hourLabel = (h: number): string =>
  new Date(2000, 0, 1, h).toLocaleTimeString(undefined, { hour: 'numeric' });

export const timeLabel = (iso: string): string =>
  new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
