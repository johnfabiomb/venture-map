import { MAIN_CHAT_PARAM } from './pao-panel.config';
import { clip, plainText, toMs } from './pao-panel.format';
import { clipGraphemes } from './pao-panel.text';
import {
  PaoChatSummary, PaoChatsData, PaoMessage, PaoMirrorChat, PaoMirrorMessage, PaoThreadItem,
} from './pao-panel.models';

/**
 * The panel's chat is a mirror of the project's chats in the desktop app, plus the messages
 * people typed in the panel (pao_messages) that the mirror has not caught up with yet.
 *
 * Everything here is pure: the service feeds it the two rows and the message list, and gets
 * back the chat list and one chat's thread.
 */

/** The mirror is written after the message was sent, but clocks are two machines apart. */
const CLOCK_SLACK_MS = 2 * 60 * 1000;

interface ChatDef {
  param: string;
  /** Value for pao_messages.chat_id when writing (null = the main chat). */
  chatId: string | null;
  /** Id of the mirrored chat behind it, if any. */
  mirrorId: string | null;
  name: string;
  isMain: boolean;
  mirror: PaoMirrorMessage[];
  updatedAt: number | null;
}

function definitions(data: PaoChatsData | null): ChatDef[] {
  const chats: PaoMirrorChat[] = data?.chats ?? [];
  const mainMirror = chats.find(c => c.main === true) ?? null;

  // The main chat always exists, even before the Mac has mirrored anything, so the panel can
  // talk to Claude from the first day. If the Mac flags one mirrored chat as the main one it
  // takes that chat's name and messages.
  const defs: ChatDef[] = [{
    param: MAIN_CHAT_PARAM,
    chatId: null,
    mirrorId: mainMirror?.id ?? null,
    name: mainMirror?.name?.trim() || 'Chat con Claude',
    isMain: true,
    mirror: mainMirror?.messages ?? [],
    updatedAt: toMs(mainMirror?.updated_at),
  }];

  for (const c of chats) {
    if (c === mainMirror) continue;
    defs.push({
      param: c.id,
      chatId: c.id,
      mirrorId: c.id,
      name: c.name?.trim() || 'Chat sin nombre',
      isMain: false,
      mirror: c.messages,
      updatedAt: toMs(c.updated_at),
    });
  }
  return defs;
}

function normalize(text: string): string {
  return text.replace(/\s+/g, ' ').trim().toLowerCase();
}

/** Has the mirror already got this panel message (same words, sent by the same side, after it)? */
function isMirrored(pm: PaoMessage, mirror: PaoMirrorMessage[]): boolean {
  const role = pm.author === 'user' ? 'user' : 'assistant';
  const created = toMs(pm.created_at);
  const key = clipGraphemes(normalize(pm.text), 120, '');
  if (!key) return false;

  return mirror.some(m => {
    if (m.role !== role) return false;
    const at = toMs(m.at);
    if (at !== null && created !== null && at < created - CLOCK_SLACK_MS) return false;
    const text = normalize(m.text);
    // The Mac may add a prefix when it forwards a panel message, so longer texts match by
    // containment; a very short one ("ok") must match whole or it would match anything.
    return key.length < 12 ? text === key : text.includes(key);
  });
}

/** Is this panel message older than everything the mirror still holds (so it is history already)? */
function precedesMirror(pm: PaoMessage, mirror: PaoMirrorMessage[]): boolean {
  const created = toMs(pm.created_at);
  if (created === null) return false;
  const times = mirror.map(m => toMs(m.at)).filter((t): t is number => t !== null);
  return times.length > 0 && created < Math.min(...times) - CLOCK_SLACK_MS;
}

function belongsTo(pm: PaoMessage, def: ChatDef): boolean {
  return (def.mirrorId !== null && pm.chat_id === def.mirrorId) || (def.isMain && pm.chat_id === null);
}

function threadFor(def: ChatDef, messages: PaoMessage[], userId: string | null): PaoThreadItem[] {
  const items: PaoThreadItem[] = [];

  let carry: number | null = null;
  def.mirror.forEach((m, index) => {
    // A message with no time stays where the Mac put it, right after the one before.
    const at = toMs(m.at) ?? carry;
    carry = at;
    items.push({
      key: `m${index}`,
      side: m.role === 'user' ? 'user' : 'claude',
      text: m.text,
      at,
      label: null,
      mine: false,
      status: null,
      quote: null,
      source: 'mirror',
    });
  });

  const panel = messages.filter(pm => pm.author !== 'system' && belongsTo(pm, def));
  const byId = new Map(panel.map(pm => [pm.id, pm]));

  for (const pm of panel) {
    if (isMirrored(pm, def.mirror) || precedesMirror(pm, def.mirror)) continue;
    const isUser = pm.author === 'user';
    const replied = pm.reply_to ? byId.get(pm.reply_to) : undefined;
    items.push({
      key: `p${pm.id}`,
      side: isUser ? 'user' : 'claude',
      text: pm.text,
      at: toMs(pm.created_at),
      label: isUser ? (pm.user_label ?? 'Alguien') : 'Claude',
      mine: isUser && userId !== null && pm.user_id === userId,
      status: isUser ? pm.status : null,
      quote: replied ? clip(plainText(replied.text), 70) : null,
      source: 'panel',
    });
  }

  // Array.sort is stable, so items without a time keep the order they were added in.
  return items.sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
}

function summarize(def: ChatDef, items: PaoThreadItem[], read: Record<string, number>): PaoChatSummary {
  const last = items[items.length - 1];
  const readAt = read[def.param];
  // A chat with no stored read time has never been opened on this device. It starts out read:
  // the service stamps it on first load, so old history does not light up as new.
  const unread = readAt !== undefined && items.some(i => i.side === 'claude' && (i.at ?? 0) > readAt);
  const who = last ? (last.side === 'user' ? 'Tú: ' : '') : '';
  return {
    param: def.param,
    chatId: def.chatId,
    name: def.name,
    preview: last ? `${who}${clip(plainText(last.text), 90)}` : 'Escribe el primer mensaje',
    at: last?.at ?? def.updatedAt,
    unread,
    isMain: def.isMain,
  };
}

/** The chat list: the main chat pinned first, then the rest, most recent activity first. */
export function buildChatSummaries(
  data: PaoChatsData | null, messages: PaoMessage[], read: Record<string, number>, userId: string | null,
): PaoChatSummary[] {
  const all = definitions(data).map(def => summarize(def, threadFor(def, messages, userId), read));
  const [main, ...rest] = all;
  return [main, ...rest.sort((a, b) => (b.at ?? 0) - (a.at ?? 0))];
}

export interface PaoThread {
  summary: PaoChatSummary;
  items: PaoThreadItem[];
}

/** One chat, by route param. Null when the param matches nothing (an old link, a deleted chat). */
export function buildThread(
  param: string, data: PaoChatsData | null, messages: PaoMessage[], read: Record<string, number>, userId: string | null,
): PaoThread | null {
  const def = definitions(data).find(d => d.param === param);
  if (!def) return null;
  const items = threadFor(def, messages, userId);
  return { summary: summarize(def, items, read), items };
}
