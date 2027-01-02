import { dayTime, relativeTime, safeUrl, toMs } from './pao-panel.format';
import {
  PaoCommand, PaoCommandKind, PaoCommentCard, PaoCommentState, PaoHistoryComment, PaoHistoryState,
  PaoPendingComment, PaoPlatform,
} from './pao-panel.models';

/**
 * What a comment card is and can do, as pure functions: the snapshot says where a comment is, the
 * person's last button press moves it forward at once, and from that come the chip, the sort order
 * and which buttons exist. Screens and the tab badge read the same answer from here.
 */

export type ChipTone = 'attention' | 'progress' | 'wait' | 'warning' | 'danger' | 'success' | 'info' | 'muted';

export interface Chip { label: string; tone: ChipTone; pulse: boolean; }

const STATE_CHIPS: Record<PaoCommentState, Chip> = {
  generating: { label: 'Generando opciones', tone: 'wait', pulse: true },
  ready: { label: 'Por aprobar', tone: 'attention', pulse: false },
  queued: { label: 'En cola', tone: 'progress', pulse: false },
  sending: { label: 'Publicando', tone: 'progress', pulse: true },
  failed: { label: 'Falló', tone: 'danger', pulse: false },
  self: { label: 'La respondes tú', tone: 'wait', pulse: false },
  personal: { label: 'Para ti', tone: 'attention', pulse: false },
  answered_elsewhere: { label: 'Ya tenía respuesta', tone: 'warning', pulse: false },
};

const HISTORY_CHIPS: Record<PaoHistoryState, Chip> = {
  published: { label: 'Publicado', tone: 'success', pulse: false },
  answered: { label: 'Ya respondido', tone: 'info', pulse: false },
  skipped: { label: 'Sin responder', tone: 'muted', pulse: false },
  done: { label: 'Listo', tone: 'muted', pulse: false },
};

export function chipFor(state: PaoCommentState): Chip {
  return STATE_CHIPS[state];
}

/** A finished comment's chip. Older snapshots carry no `state`, so it is read from what was posted. */
export function historyChip(h: PaoHistoryComment): Chip | null {
  if (h.state) return HISTORY_CHIPS[h.state];
  return h.final?.trim() ? HISTORY_CHIPS.published : null;
}

// ── Where a comment really is ───────────────────────────────────────────────────

/** The snapshot's own answer, with the older `kind` field as the fallback for an older Mac. */
export function baseState(c: PaoPendingComment): PaoCommentState {
  if (c.state) return c.state;
  switch (c.kind) {
    case 'personal': return 'personal';
    case 'answered_elsewhere': return 'answered_elsewhere';
    case 'error': return 'failed';
    default: return 'ready';
  }
}

const PUBLISH_KINDS: readonly PaoCommandKind[] = ['comment_approve', 'comment_force'];

/** States in which the snapshot can still be "behind" a button that was just pressed. */
const OPEN_STATES: readonly PaoCommentState[] = ['ready', 'personal', 'answered_elsewhere', 'failed', 'generating', 'self'];

/**
 * The card's state once the person's last button is counted.
 *
 * Until the Mac takes an order, the card already shows it (Publicar reads "Publicando" at once).
 * After the Mac has finished it, the card keeps showing it until a snapshot written AFTER that
 * arrives; that snapshot is then trusted again, so a comment the Mac puts back on the list
 * (reopened, or failed and retried) is not held hostage by an old order.
 */
export function effectiveState(base: PaoCommentState, last: PaoCommand | undefined, snapshotAt: number | null): PaoCommentState {
  if (!last || base === 'sending') return base;
  const publishing = PUBLISH_KINDS.includes(last.kind);

  if (last.status === 'new') return publishing ? 'sending' : 'queued';

  const doneAt = toMs(last.done_at);
  const snapshotIsOlder = doneAt !== null && (snapshotAt === null || snapshotAt < doneAt);
  if (!snapshotIsOlder || !OPEN_STATES.includes(base)) return base;

  if (last.status === 'done') return publishing ? 'sending' : 'queued';
  return base === 'ready' || base === 'personal' || base === 'answered_elsewhere' ? 'failed' : base;
}

/** Waiting on a person's decision: these are what "Por aprobar" counts. */
export function needsPerson(state: PaoCommentState): boolean {
  return state === 'ready' || state === 'personal' || state === 'answered_elsewhere' || state === 'failed';
}

/** The box can be written in and the card has buttons. */
export function isEditable(state: PaoCommentState): boolean {
  return needsPerson(state);
}

/** An order is on its way: the card shows what was sent and offers nothing else. */
export function isLocked(state: PaoCommentState): boolean {
  return state === 'queued' || state === 'sending';
}

/** 0: a person must look first. 1: the normal queue. 2: already in motion. */
function rank(state: PaoCommentState): number {
  switch (state) {
    case 'personal': case 'failed': case 'answered_elsewhere': return 0;
    case 'ready': case 'generating': return 1;
    default: return 2;
  }
}

/** When the comment was written, else when the Mac saw it: what "newest first" sorts by. */
function sortTime(c: PaoPendingComment): number {
  return toMs(c.commented_at) ?? toMs(c.seen_at) ?? 0;
}

/**
 * The open comments as cards, in reading order. The ranks are coarse on purpose: a card
 * finishing its options (generating to ready) must not jump past the ones around it while
 * somebody is reading or typing.
 */
export function buildCommentCards(
  pending: PaoPendingComment[], latestFor: (id: string) => PaoCommand | undefined, snapshotAt: number | null,
): PaoCommentCard[] {
  return pending
    .map(comment => {
      const command = latestFor(comment.id);
      return { comment, command, state: effectiveState(baseState(comment), command, snapshotAt) };
    })
    .sort((a, b) => rank(a.state) - rank(b.state) || sortTime(b.comment) - sortTime(a.comment));
}

// ── Words on the card ─────────────────────────────────────────────────────────────

const PLATFORM_NAMES: Record<PaoPlatform, string> = { instagram: 'Instagram', facebook: 'Facebook' };

export function platformName(platform: PaoPlatform | undefined): string {
  return platform ? PLATFORM_NAMES[platform] : '';
}

export interface CommentLink { url: string; label: string; }

/**
 * Where to look at the comment itself: its own link when the network gives one (Facebook), else
 * its thread in Business Suite (Instagram has no link to a single comment). Null when neither exists.
 */
export function commentLink(c: Pick<PaoPendingComment, 'comment_link' | 'bs_link'>): CommentLink | null {
  const direct = safeUrl(c.comment_link);
  if (direct) return { url: direct, label: 'Ver comentario' };
  const suite = safeUrl(c.bs_link);
  return suite ? { url: suite, label: 'Ver en Business Suite' } : null;
}

/** "@maria" for Instagram handles, a plain name for Facebook people. */
export function authorLabel(author: string | undefined, platform: PaoPlatform | undefined): string {
  const name = (author ?? '').trim().replace(/^@+/, '');
  if (!name) return 'Alguien';
  return platform === 'facebook' || /\s/.test(name) ? name : `@${name}`;
}

const AGO_UNITS: { match: RegExp; one: string; many: string }[] = [
  { match: /^(?:s|seg)$/, one: 's', many: 's' },
  { match: /^(?:m|min)$/, one: 'min', many: 'min' },
  { match: /^(?:h|hr|hrs)$/, one: 'h', many: 'h' },
  { match: /^d$/, one: 'd', many: 'd' },
  { match: /^(?:w|sem)$/, one: 'sem', many: 'sem' },
  { match: /^(?:mo|mes|meses)$/, one: 'mes', many: 'meses' },
  { match: /^(?:y|a|año|años)$/, one: 'año', many: 'años' },
];

/** "5h" becomes "hace 5 h", "2d" becomes "hace 2 d". Anything unrecognised is shown as sent. */
export function agoLabel(ago: string | undefined): string {
  const text = (ago ?? '').trim().toLowerCase();
  if (!text) return '';
  const m = /^(\d+)\s*([a-zñ]+)\.?$/.exec(text);
  const unit = m ? AGO_UNITS.find(u => u.match.test(m[2])) : undefined;
  if (!m || !unit) return (ago ?? '').trim();
  return `hace ${m[1]} ${Number(m[1]) === 1 ? unit.one : unit.many}`;
}

export interface WrittenLabel {
  text: string;
  /** True when the time is only "seen by the Mac", not when it was written. */
  seen: boolean;
}

/**
 * When the comment was written: the exact time ("hoy 14:05", "ayer 09:12", "1 ene 14:05") when the
 * network gave one, else how long ago ("hace 2 d"), else when the Mac first saw it.
 */
export function writtenLabel(c: PaoPendingComment, now: number): WrittenLabel | null {
  const at = toMs(c.commented_at);
  if (c.commented_exact && at !== null) return { text: dayTime(at, now), seen: false };
  const ago = agoLabel(c.ago);
  if (ago) return { text: ago, seen: false };
  if (at !== null) return { text: dayTime(at, now), seen: false };
  const seen = toMs(c.seen_at);
  return seen === null ? null : { text: `visto ${relativeTime(seen, now)}`, seen: true };
}
