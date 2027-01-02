/**
 * Text helpers that cannot damage an emoji.
 *
 * What a person sees as one character is often several UTF-16 units: a flag is two code points,
 * a skin tone adds one, a family is seven joined by invisible ZWJ characters, and a keycap like 1
 * followed by FE0F and 20E3 is three. `slice`, `substring`, `charAt` and `maxlength` count UTF-16
 * units and cut straight through them, leaving a broken box or half a family. Anything in the panel
 * that measures or shortens text goes through here, so the cut always falls between whole
 * characters ("grapheme clusters", via Intl.Segmenter).
 *
 * The reply a person writes is never touched at all: it travels exactly as typed.
 */

const segmenter: Intl.Segmenter | null =
  typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

/**
 * The characters of `text`, lazily. Without Intl.Segmenter (very old browsers) it falls back to
 * code points: a flag or a single emoji still stays whole, only a joined family could be split.
 */
function* characters(text: string): Generator<string> {
  if (segmenter) {
    for (const part of segmenter.segment(text)) yield part.segment;
  } else {
    yield* text;
  }
}

/** How many characters a person would count in `text`. */
export function graphemeCount(text: string): number {
  let n = 0;
  for (const part of characters(text)) { void part; n++; }
  return n;
}

/** The first character, whole (an emoji stays an emoji), or '' for empty text. */
export function firstGrapheme(text: string): string {
  for (const part of characters(text)) return part;
  return '';
}

/**
 * `text` limited to `max` characters. Longer text is cut between characters and ends with
 * `ellipsis`, which counts toward the limit. It stops reading as soon as it knows the text is
 * longer than `max`, so a huge message costs no more than a short one.
 */
export function clipGraphemes(text: string, max: number, ellipsis = '…'): string {
  const keep = ellipsis ? Math.max(0, max - 1) : Math.max(0, max);
  const head: string[] = [];
  let n = 0;
  for (const part of characters(text)) {
    if (n === max) return `${head.slice(0, keep).join('').trimEnd()}${ellipsis}`;
    head.push(part);
    n++;
  }
  return text;
}

/**
 * Length the way the database counts it: by Unicode code point (Postgres `length()`), not by
 * UTF-16 unit and not by grapheme. Use it to check a limit that lives in the database, so a
 * message full of emoji is neither refused early nor refused by the server.
 */
export function codePointCount(text: string): number {
  let n = 0;
  for (const point of text) { void point; n++; }
  return n;
}
