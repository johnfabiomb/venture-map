import { safeUrl } from './pao-panel.format';

/**
 * A deliberately small markdown reader for chat messages: paragraphs, headings, bold, italic,
 * inline code, code fences, bullet and numbered lists, and links.
 *
 * It returns plain data and the template renders it, so no HTML string is ever built and
 * nothing from a message can become markup. Links are limited to http(s) by safeUrl().
 */

export type MdInline =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'italic'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'link'; text: string; href: string };

export type MdBlock =
  | { kind: 'p'; inline: MdInline[] }
  | { kind: 'h'; inline: MdInline[] }
  | { kind: 'ul'; items: MdInline[][] }
  | { kind: 'ol'; items: MdInline[][] }
  | { kind: 'pre'; text: string };

// One pass over the text. Order matters: code first (its content is literal), then markdown
// links, then bold before italic, then bare URLs.
const INLINE =
  /(`[^`\n]+`)|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|__([^_\n]+)__|\*([^*\s][^*\n]*?)\*|(https?:\/\/[^\s<>]+)/g;

const TRAILING_PUNCTUATION = /[.,;:!?)\]]+$/;

export function parseInline(text: string): MdInline[] {
  const out: MdInline[] = [];
  let last = 0;

  const pushText = (value: string): void => {
    if (value) out.push({ kind: 'text', text: value });
  };

  for (const m of text.matchAll(INLINE)) {
    const start = m.index ?? 0;
    pushText(text.slice(last, start));
    last = start + m[0].length;

    if (m[1]) {
      out.push({ kind: 'code', text: m[1].slice(1, -1) });
    } else if (m[2] !== undefined) {
      const href = safeUrl(m[3]);
      if (href) out.push({ kind: 'link', text: m[2], href });
      else pushText(m[0]);
    } else if (m[4] !== undefined) {
      out.push({ kind: 'bold', text: m[4] });
    } else if (m[5] !== undefined) {
      out.push({ kind: 'bold', text: m[5] });
    } else if (m[6] !== undefined) {
      out.push({ kind: 'italic', text: m[6] });
    } else if (m[7]) {
      // A URL at the end of a sentence should not swallow the full stop.
      const tail = TRAILING_PUNCTUATION.exec(m[7])?.[0] ?? '';
      const url = tail ? m[7].slice(0, -tail.length) : m[7];
      const href = safeUrl(url);
      if (href) out.push({ kind: 'link', text: url, href });
      else pushText(url);
      pushText(tail);
    }
  }
  pushText(text.slice(last));
  return out;
}

const BULLET = /^\s*[-*•]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
const HEADING = /^\s*#{1,6}\s+(.*)$/;

export function parseMarkdown(source: string): MdBlock[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  let paragraph: string[] = [];

  const flushParagraph = (): void => {
    if (paragraph.length) blocks.push({ kind: 'p', inline: parseInline(paragraph.join('\n')) });
    paragraph = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (/^\s*```/.test(line)) {
      flushParagraph();
      const code: string[] = [];
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) code.push(lines[i]);
      blocks.push({ kind: 'pre', text: code.join('\n') });
      continue;
    }

    if (line.trim() === '') { flushParagraph(); continue; }

    const heading = HEADING.exec(line);
    if (heading) { flushParagraph(); blocks.push({ kind: 'h', inline: parseInline(heading[1]) }); continue; }

    const bullet = BULLET.exec(line);
    const numbered = bullet ? null : NUMBERED.exec(line);
    if (bullet || numbered) {
      flushParagraph();
      const ordered = !!numbered;
      const pattern = ordered ? NUMBERED : BULLET;
      const items: MdInline[][] = [];
      for (; i < lines.length; i++) {
        const item = pattern.exec(lines[i]);
        if (!item) { i--; break; }
        items.push(parseInline(item[1]));
      }
      blocks.push(ordered ? { kind: 'ol', items } : { kind: 'ul', items });
      continue;
    }

    paragraph.push(line);
  }
  flushParagraph();
  return blocks;
}
