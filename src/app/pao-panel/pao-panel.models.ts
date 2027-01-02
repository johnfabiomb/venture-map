/**
 * Data contract between the panel and the Mac script.
 *
 * Everything in the snapshot is optional: the Mac is a script and older/newer versions of it may
 * omit keys, so the panel renders what is present. `parseStateData` / `parseChatsData` in
 * pao-panel.parse.ts drop anything that is not the right shape before it reaches a template.
 * The SQL side lives in supabase/pao-panel-schema.sql.
 */

export type PaoPlatform = 'instagram' | 'facebook';

// ── Snapshot row 'state' ─────────────────────────────────────────────────────

/** Older field the Mac still sends next to `state`; only read when `state` is missing. */
export type PaoCommentKind = 'reply' | 'personal' | 'answered_elsewhere' | 'error' | 'skip';

/**
 * Where a comment is in its life, as the Mac reports it. The panel adds the optimistic steps
 * (a button just pressed) on top, see pao-comments.util.ts.
 */
export type PaoCommentState =
  | 'generating'          // Claude is still writing the options
  | 'ready'               // waiting for a person: Por aprobar
  | 'queued'              // approved, waiting its turn to be posted
  | 'sending'             // being posted right now
  | 'failed'              // posting failed, see `note`
  | 'self'                // the person answers it herself; the card waits and leaves on its own
  | 'personal'            // needs the person herself: Para ti
  | 'answered_elsewhere'; // it already has an answer somewhere else

export interface PaoPendingComment {
  id: string;
  platform?: PaoPlatform;
  post_caption?: string;
  post_link?: string;
  /** Link to the author's profile. */
  profile_link?: string | null;
  /** Direct link to the comment itself. Facebook only: Instagram has none. */
  comment_link?: string | null;
  /** The comment's thread in Business Suite: the way to it when `comment_link` is empty. */
  bs_link?: string | null;
  author?: string;
  text?: string;
  /** The conversation above this comment, oldest first ("name: text"). */
  thread?: string[];
  in_thread?: boolean;
  why?: string;
  option1?: string;
  option2?: string;
  /** When the Mac saw it. */
  seen_at?: string;
  /** When the comment was WRITTEN, if known. With `commented_exact` false it is only approximate. */
  commented_at?: string | null;
  commented_exact?: boolean;
  /** How long ago it was written, as the network says it: "5h", "2d". */
  ago?: string;
  state?: PaoCommentState;
  kind?: PaoCommentKind;
  note?: string;
  /** A capture of the thread exists as snapshot row `shot:<id>`. */
  has_shot?: boolean;
  shot_at?: string | null;
}

export type PaoHistoryState = 'published' | 'answered' | 'skipped' | 'done';

export interface PaoHistoryComment {
  id: string;
  platform?: PaoPlatform;
  post_caption?: string;
  post_link?: string;
  profile_link?: string | null;
  author?: string;
  text?: string;
  final?: string;
  done_at?: string | null;
  state?: PaoHistoryState;
}

/** Snapshot row `shot:<comment id>`: the thread of one comment as read in Business Suite. */
export interface PaoShot {
  image: string;
  taken_at?: string;
}

export type PaoJobState = 'idle' | 'running' | 'waiting' | 'failed';

export interface PaoJob {
  id: string;
  name?: string;
  what?: string;
  schedule?: string;
  paused?: boolean;
  state?: PaoJobState;
  last_run?: string | null;
  last_result?: string | null;
  next_run?: string | null;
}

export interface PaoInvites {
  today?: number;
  goal?: number;
  total?: number;
  /** `stopped` is whatever the Mac says stopped the sitting: a reason, or just true. */
  last_sitting?: { at?: string; invited?: number; stopped?: string | boolean | null } | null;
  by_day?: { day: string; n: number }[];
}

export interface PaoPost {
  platform?: PaoPlatform;
  caption?: string;
  link?: string;
  published?: string;
  views?: number;
  likes?: number;
  comments?: number;
  shares?: number;
  saves?: number;
  follows?: number;
}

export interface PaoFollowersDay {
  day: string;
  instagram?: number;
  facebook?: number;
}

export interface PaoStats {
  updated_at?: string;
  followers?: Partial<Record<PaoPlatform, number>>;
  followers_by_day?: PaoFollowersDay[];
  posts?: PaoPost[];
}

export type PaoIdeaStatus = 'new' | 'liked' | 'disliked' | 'made';

export interface PaoIdeaReference {
  url: string;
  label?: string;
}

export interface PaoIdea {
  id: string;
  date?: string;
  title?: string;
  hook?: string;
  why?: string;
  how?: string;
  references?: PaoIdeaReference[];
  status?: PaoIdeaStatus;
  feedback?: string | null;
}

export type PaoAlertLevel = 'info' | 'warn' | 'urgent';

export interface PaoAlert {
  level?: PaoAlertLevel;
  text: string;
  at?: string;
}

export interface PaoHealthCheck {
  id: string;
  label: string;
  ok: boolean;
  detail?: string;
  at?: string;
}

export interface PaoHealthError {
  job?: string;
  text: string;
  at?: string;
}

export interface PaoHealth {
  mac_seen_at?: string | null;
  satura_running?: boolean;
  claude_ok_at?: string | null;
  claude_ok?: boolean;
  facebook_signed_in?: boolean | null;
  warning?: string | null;
  checks?: PaoHealthCheck[];
  errors?: PaoHealthError[];
}

export interface PaoStateData {
  generated_at?: string;
  stop_all?: boolean;
  comments?: { pending: PaoPendingComment[]; history: PaoHistoryComment[] };
  jobs?: PaoJob[];
  invites?: PaoInvites;
  stats?: PaoStats;
  ideas?: PaoIdea[];
  alerts?: PaoAlert[];
  learned?: string[];
  health?: PaoHealth;
}

// ── Snapshot row 'chats' (mirror of the project's chats in the desktop app) ─────

export interface PaoMirrorMessage {
  role: 'user' | 'assistant';
  text: string;
  at?: string;
}

export interface PaoMirrorChat {
  id: string;
  name?: string;
  updated_at?: string;
  /** Optional: the Mac may flag the chat that "the main chat" (chat_id NULL) stands for. */
  main?: boolean;
  messages: PaoMirrorMessage[];
}

export interface PaoChatsData {
  generated_at?: string;
  chats: PaoMirrorChat[];
}

// ── pao_commands ─────────────────────────────────────────────────────────────

export type PaoCommandKind =
  | 'comment_approve' | 'comment_skip' | 'comment_force' | 'comment_edit' | 'comment_self' | 'comment_reopen'
  | 'job_pause' | 'job_resume' | 'job_run'
  | 'stop_all' | 'resume_all'
  | 'order' | 'idea_feedback' | 'feedback'
  | 'refresh'
  | 'chat_new';

export type PaoCommandStatus = 'new' | 'done' | 'failed';

export interface PaoCommand {
  id: string;
  created_at: string;
  created_by: string | null;
  kind: PaoCommandKind;
  target: string | null;
  payload: Record<string, unknown>;
  status: PaoCommandStatus;
  result: string | null;
  done_at: string | null;
}

// ── pao_messages (the chat) ──────────────────────────────────────────────────

export type PaoMessageAuthor = 'user' | 'claude' | 'system';
export type PaoMessageStatus = 'sent' | 'seen' | 'working' | 'answered' | 'failed';

export interface PaoMessage {
  id: string;
  created_at: string;
  author: PaoMessageAuthor;
  chat_id: string | null;
  user_id: string | null;
  user_label: string | null;
  text: string;
  reply_to: string | null;
  status: PaoMessageStatus;
}

// ── Panel-side view models ───────────────────────────────────────────────────

export type PaoAccess = 'checking' | 'signed-out' | 'denied' | 'granted' | 'error';

export type PaoHealthLevel = 'ok' | 'warn' | 'bad' | 'unknown';

/** One comment as a card shows it: the snapshot item plus where it really is right now. */
export interface PaoCommentCard {
  comment: PaoPendingComment;
  /** The snapshot's state, moved forward by a button that was just pressed. */
  state: PaoCommentState;
  /** The newest order sent for this comment, if any. */
  command: PaoCommand | undefined;
}

export interface PaoHealthItem {
  id: string;
  label: string;
  level: PaoHealthLevel;
  detail: string;
  /** What the "Pedirle a Claude que lo revise" button puts in the chat box. Null = no button. */
  reviewText: string | null;
  /** True when the data behind it is from before the Mac went quiet. */
  stale: boolean;
}

export interface PaoChatSummary {
  /** Route param: MAIN_CHAT_PARAM for the main chat, otherwise the mirrored chat's id. */
  param: string;
  /** Value written to pao_messages.chat_id (null = the main chat). */
  chatId: string | null;
  name: string;
  preview: string;
  at: number | null;
  unread: boolean;
  isMain: boolean;
}

export interface PaoThreadItem {
  key: string;
  side: 'user' | 'claude';
  text: string;
  at: number | null;
  /** Sender's name; only panel messages carry one. */
  label: string | null;
  mine: boolean;
  /** Delivery ticks; only for the panel's own pending messages. */
  status: PaoMessageStatus | null;
  /** Short quote of the message a reply answers. */
  quote: string | null;
  source: 'mirror' | 'panel';
}
