import { clipGraphemes } from './pao-panel.text';

/**
 * Pure formatting helpers for the Pao panel. Spanish (Colombia), 24 hour clock.
 * Every function tolerates missing or wrongly typed input: the snapshot comes from a script.
 */

const LOCALE = 'es-CO';
const DAY_MS = 24 * 60 * 60 * 1000;

const numberFormat = new Intl.NumberFormat(LOCALE);
const monthShort = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' });
const clockFormat = new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit', hour12: false });

/**
 * A time from the Mac to epoch ms, or null when it is not a valid date. Besides ISO it takes the
 * Mac's plain local form "2027-01-02 08:17" (no T): Safari refuses that one, so the T is put in.
 * A time with no offset is read as the viewer's local time.
 */
export function toMs(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const t = Date.parse(value.replace(/^(\d{4}-\d{2}-\d{2}) (?=\d{2}:\d{2})/, '$1T'));
  return Number.isNaN(t) ? null : t;
}

/** "14:05" */
export function clock(ms: number): string {
  return clockFormat.format(ms);
}

function startOfDay(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Whole calendar days from `ms` to `now` (0 = same day, 1 = yesterday, -1 = tomorrow). */
function daysBetween(ms: number, now: number): number {
  return Math.round((startOfDay(now) - startOfDay(ms)) / DAY_MS);
}

/** "ahora mismo", "hace 5 min", "hace 2 h", "ayer 14:05", "12 ene 14:05" */
export function relativeTime(ms: number | null, now: number): string {
  if (ms === null) return '';
  const diff = now - ms;
  if (diff < 45_000) return 'ahora mismo';
  const minutes = Math.round(diff / 60_000);
  if (minutes < 60) return `hace ${minutes} min`;
  const days = daysBetween(ms, now);
  if (days === 0) return `hace ${Math.round(diff / 3_600_000)} h`;
  return dayTime(ms, now);
}

/** "hoy 14:05", "ayer 14:05", "mañana 09:00", "12 ene 14:05" */
export function dayTime(ms: number | null, now: number): string {
  if (ms === null) return '';
  const days = daysBetween(ms, now);
  const time = clock(ms);
  if (days === 0) return `hoy ${time}`;
  if (days === 1) return `ayer ${time}`;
  if (days === -1) return `mañana ${time}`;
  return `${monthShort.format(ms).replace('.', '')} ${time}`;
}

/** "12 ene" */
export function shortDate(ms: number | null): string {
  return ms === null ? '' : monthShort.format(ms).replace('.', '');
}

/** "1.234" */
export function num(value: unknown): string {
  return typeof value === 'number' && Number.isFinite(value) ? numberFormat.format(value) : '0';
}

/** A 'YYYY-MM-DD' day as a local date (new Date('2027-01-02') would be UTC and can slip a day). */
export function localDay(day: unknown): number | null {
  if (typeof day !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(day);
  if (!m) return toMs(day);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
}

/** Only http(s) links are ever rendered as links. Everything else returns null. */
export function safeUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const url = value.trim();
  return /^https?:\/\/[^\s]+$/i.test(url) ? url : null;
}

/** "@maria" and "maria" both become "maria", so the template can prefix one "@". */
export function handle(author: unknown): string {
  return typeof author === 'string' ? author.trim().replace(/^@+/, '') : '';
}

/** Text with the markdown punctuation removed, for one-line previews. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#>]+/g, '')
    .replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** `text` cut at `max` characters with an ellipsis, never through an emoji. */
export function clip(text: string, max: number): string {
  return clipGraphemes(text, max);
}
