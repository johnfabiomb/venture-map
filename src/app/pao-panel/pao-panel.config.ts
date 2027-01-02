/**
 * The one hidden path the panel lives at. It is deliberately not linked from anywhere, not in
 * the sitemap and not in prerender-routes.txt. The path is only a courtesy: the real gate is the
 * Supabase login plus Row Level Security on the pao_* tables.
 */
export const PAO_PANEL_PATH = 'pao-panel-7q4m';

/** The account the panel runs. Display only. */
export const PAO_ACCOUNT = {
  name: 'Paola Bedoya',
  handle: '@soypaolabedoya',
} as const;

/** The Mac counts as offline when its snapshot is older than this. */
export const MAC_ONLINE_MS = 3 * 60 * 1000;

/** Fallback refresh, in case a realtime event is missed (sleeping phone, flaky network). */
export const POLL_MS = 30 * 1000;

/** How often "hace 3 min" style labels and the Mac chip re-evaluate. */
export const CLOCK_TICK_MS = 15 * 1000;

/**
 * The scheduled jobs a reload button runs now (ids of the entries in the snapshot's `jobs`).
 * Comentarios reads and drafts new comments; Ideas and Números re-read the day's numbers.
 */
export const RELOAD_JOB = { comments: 'pao-comments', daily: 'pao-daily' } as const;

/** A reload button stops waiting for the Mac's answer after this long (the order stays queued). */
export const RELOAD_WAIT_MS = 90 * 1000;

/** After any order, the snapshot is read again this soon, without waiting for the next poll. */
export const CATCH_UP_MS = 2500;

/** The chat the panel writes to when no specific chat is chosen (pao_messages.chat_id = null). */
export const MAIN_CHAT_PARAM = 'principal';

/** Longest message the pao_messages table accepts. */
export const MAX_MESSAGE_LENGTH = 8000;
