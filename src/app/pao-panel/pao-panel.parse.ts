import {
  PaoAlert, PaoChatsData, PaoCommentKind, PaoCommentState, PaoFollowersDay, PaoHealth, PaoHealthCheck,
  PaoHealthError, PaoHistoryComment, PaoHistoryState, PaoIdea, PaoInvites, PaoJob, PaoMirrorChat,
  PaoMirrorMessage, PaoPendingComment, PaoPlatform, PaoPost, PaoShot, PaoStateData, PaoStats,
} from './pao-panel.models';

/**
 * The snapshot is JSON written by a script on another machine. These functions keep only what
 * has the right shape, so a missing key or a wrong type costs one card instead of the whole
 * screen. They check containers and identifiers; individual text fields are read defensively
 * by the templates and the helpers in pao-panel.format.ts.
 */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Tells the compiler what the shape checks above already established. */
function cast<T>(value: unknown): T {
  return value as T;
}

function records(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? (value as unknown[]).filter(isRecord) : [];
}

function hasId(r: Record<string, unknown>): boolean {
  return typeof r['id'] === 'string' && r['id'] !== '';
}

function withId<T extends { id: string }>(value: unknown): T[] {
  return records(value).filter(hasId).map(r => cast<T>(r));
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? (value as unknown[]).filter((s): s is string => typeof s === 'string' && s.trim() !== '') : [];
}

const COMMENT_STATES: readonly PaoCommentState[] =
  ['generating', 'ready', 'queued', 'sending', 'failed', 'self', 'personal', 'answered_elsewhere'];
const COMMENT_KINDS: readonly PaoCommentKind[] = ['reply', 'personal', 'answered_elsewhere', 'error', 'skip'];
const HISTORY_STATES: readonly PaoHistoryState[] = ['published', 'answered', 'skipped', 'done'];
const PLATFORMS: readonly PaoPlatform[] = ['instagram', 'facebook'];

/** A field that must be a string. The text itself is never altered: emojis and spaces stay as sent. */
function str(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function oneOf<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : undefined;
}

/**
 * A comment waiting for a person. Every field is checked, so a `null` text (a sticker with no
 * words) or an unknown `state` from a newer Mac costs nothing more than that field.
 */
function parsePending(r: Record<string, unknown>): PaoPendingComment {
  return {
    id: cast<string>(r['id']),
    platform: oneOf(r['platform'], PLATFORMS),
    post_caption: str(r['post_caption']),
    post_link: str(r['post_link']),
    profile_link: str(r['profile_link']) ?? null,
    comment_link: str(r['comment_link']) ?? null,
    bs_link: str(r['bs_link']) ?? null,
    author: str(r['author']),
    text: str(r['text']),
    thread: strings(r['thread']),
    in_thread: r['in_thread'] === true,
    why: str(r['why']),
    option1: str(r['option1']),
    option2: str(r['option2']),
    seen_at: str(r['seen_at']),
    commented_at: str(r['commented_at']) ?? null,
    commented_exact: r['commented_exact'] === true,
    ago: str(r['ago']),
    state: oneOf(r['state'], COMMENT_STATES),
    kind: oneOf(r['kind'], COMMENT_KINDS),
    note: str(r['note']),
    has_shot: r['has_shot'] === true,
    shot_at: str(r['shot_at']) ?? null,
  };
}

function parseHistory(r: Record<string, unknown>): PaoHistoryComment {
  return {
    id: cast<string>(r['id']),
    platform: oneOf(r['platform'], PLATFORMS),
    post_caption: str(r['post_caption']),
    post_link: str(r['post_link']),
    profile_link: str(r['profile_link']) ?? null,
    author: str(r['author']),
    text: str(r['text']),
    final: str(r['final']),
    done_at: str(r['done_at']) ?? null,
    state: oneOf(r['state'], HISTORY_STATES),
  };
}

function parseInvites(value: unknown): PaoInvites | undefined {
  if (!isRecord(value)) return undefined;
  const invites = cast<PaoInvites>({ ...value });
  invites.by_day = records(value['by_day'])
    .filter(r => typeof r['day'] === 'string' && typeof r['n'] === 'number')
    .map(r => cast<{ day: string; n: number }>(r));
  if (!isRecord(value['last_sitting'])) invites.last_sitting = null;
  return invites;
}

function parseStats(value: unknown): PaoStats | undefined {
  if (!isRecord(value)) return undefined;
  const stats = cast<PaoStats>({ ...value });
  if (!isRecord(value['followers'])) delete stats.followers;
  stats.followers_by_day = records(value['followers_by_day'])
    .filter(r => typeof r['day'] === 'string')
    .map(r => cast<PaoFollowersDay>(r));
  stats.posts = records(value['posts']).map(r => cast<PaoPost>(r));
  return stats;
}

function parseHealth(value: unknown): PaoHealth | undefined {
  if (!isRecord(value)) return undefined;
  const health = cast<PaoHealth>({ ...value });
  health.checks = records(value['checks'])
    .filter(r => typeof r['id'] === 'string' && typeof r['label'] === 'string' && typeof r['ok'] === 'boolean')
    .map(r => cast<PaoHealthCheck>(r));
  health.errors = records(value['errors'])
    .filter(r => typeof r['text'] === 'string')
    .map(r => cast<PaoHealthError>(r));
  return health;
}

/** The 'state' snapshot row. */
export function parseStateData(raw: unknown): PaoStateData {
  if (!isRecord(raw)) return {};
  const out: PaoStateData = {};

  if (typeof raw['generated_at'] === 'string') out.generated_at = raw['generated_at'];
  if (typeof raw['stop_all'] === 'boolean') out.stop_all = raw['stop_all'];

  const comments = raw['comments'];
  if (isRecord(comments)) {
    out.comments = {
      pending: records(comments['pending']).filter(hasId).map(parsePending),
      history: records(comments['history']).filter(hasId).map(parseHistory),
    };
  }

  if (raw['jobs'] !== undefined) out.jobs = withId<PaoJob>(raw['jobs']);
  const invites = parseInvites(raw['invites']);
  if (invites) out.invites = invites;
  const stats = parseStats(raw['stats']);
  if (stats) out.stats = stats;
  if (raw['ideas'] !== undefined) out.ideas = withId<PaoIdea>(raw['ideas']);
  if (raw['alerts'] !== undefined) {
    out.alerts = records(raw['alerts']).filter(r => typeof r['text'] === 'string').map(r => cast<PaoAlert>(r));
  }
  if (raw['learned'] !== undefined) out.learned = strings(raw['learned']);
  const health = parseHealth(raw['health']);
  if (health) out.health = health;

  return out;
}

function parseMirrorMessages(value: unknown): PaoMirrorMessage[] {
  return records(value)
    .filter(r => (r['role'] === 'user' || r['role'] === 'assistant') && typeof r['text'] === 'string')
    .map(r => cast<PaoMirrorMessage>(r));
}

/** The 'chats' snapshot row. */
export function parseChatsData(raw: unknown): PaoChatsData {
  if (!isRecord(raw)) return { chats: [] };
  const chats = withId<PaoMirrorChat>(raw['chats']).map(c => ({ ...c, messages: parseMirrorMessages(c.messages) }));
  const out: PaoChatsData = { chats };
  if (typeof raw['generated_at'] === 'string') out.generated_at = raw['generated_at'];
  return out;
}

/** The snapshot row `shot:<comment id>`. Only a real image data URI is accepted, nothing else reaches an <img>. */
export function parseShot(raw: unknown): PaoShot | null {
  if (!isRecord(raw)) return null;
  const image = raw['image'];
  if (typeof image !== 'string' || !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) return null;
  return { image, taken_at: typeof raw['taken_at'] === 'string' ? raw['taken_at'] : undefined };
}
