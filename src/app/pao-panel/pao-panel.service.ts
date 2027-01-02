import { DestroyRef, Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { bookingsDb } from '@booking/core/db/supabase.bookings';
import { AuthState, BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { RealtimeHandle, subscribeToChanges } from '@booking/core/utils/realtime.util';
import { ToastService } from '@booking/ui/toast/toast.service';
import { buildChatSummaries, buildThread, PaoThread } from './pao-chat.util';
import { buildCommentCards, needsPerson } from './pao-comments.util';
import {
  CATCH_UP_MS, CLOCK_TICK_MS, MAC_ONLINE_MS, MAIN_CHAT_PARAM, PAO_PANEL_PATH, POLL_MS, RELOAD_JOB, RELOAD_WAIT_MS,
} from './pao-panel.config';
import { toMs } from './pao-panel.format';
import { buildHealthItems, overallLevel } from './pao-panel.health';
import {
  PaoAccess, PaoAlert, PaoChatsData, PaoCommand, PaoCommandKind, PaoMessage, PaoShot, PaoStateData,
} from './pao-panel.models';
import { parseChatsData, parseShot, parseStateData } from './pao-panel.parse';
import { loadJson, saveJson } from './pao-panel.storage';
import { firstGrapheme } from './pao-panel.text';

/** Commands that act on the same thing share one status line (the newest of them wins). */
export type CommandFamily = 'comment' | 'comment_edit' | 'job' | 'idea' | 'stop' | 'chat_new' | 'refresh' | 'other';

/** What a reload button asks the Mac for: read and draft comments, re-read the day's numbers, or just push the state now. */
export type ReloadTarget = 'comments' | 'daily' | 'state';

function familyOf(kind: PaoCommandKind): CommandFamily {
  switch (kind) {
    case 'comment_approve': case 'comment_skip': case 'comment_force': case 'comment_self': case 'comment_reopen':
      return 'comment';
    case 'comment_edit': return 'comment_edit';
    case 'job_pause': case 'job_resume': case 'job_run': return 'job';
    case 'idea_feedback': return 'idea';
    case 'stop_all': case 'resume_all': return 'stop';
    case 'chat_new': return 'chat_new';
    case 'refresh': return 'refresh';
    default: return 'other';
  }
}

const SHOTS_KEPT = 6;

/** "arrancó" becomes "Arrancó": the Mac's words, first letter raised (an emoji first stays whole). */
function sentence(text: string): string {
  const t = text.trim();
  const first = firstGrapheme(t);
  return `${first.toUpperCase()}${t.slice(first.length)}`;
}

interface SnapshotMeta { id: string; updated_at: string; }
interface SnapshotBody { data: unknown; }

const READ_KEY = 'pao.panel.chatRead';
const DISMISSED_KEY = 'pao.panel.alertsDismissed';
const DISMISSED_MAX = 100;
const RECENT_NEW_CHAT_MS = 30 * 60 * 1000;

function alertKey(a: PaoAlert): string {
  return `${a.at ?? ''}|${a.text}`;
}

/**
 * Everything the Pao panel knows and does, for one open panel.
 *
 * Provided by PaoPanelShellComponent (not root), so the channels and timers below live exactly
 * as long as the panel is open. The screens are dumb: they read the signals and call the
 * methods here.
 *
 * Data flow: the Mac writes two snapshot rows and reads our commands and messages (all through
 * the bridge functions in supabase/pao-panel-schema.sql). We read the snapshot and insert
 * commands and messages, under the signed-in user's own Row Level Security.
 */
@Injectable()
export class PaoPanelService {
  private readonly auth = inject(BookingsAuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  // ── Access ─────────────────────────────────────────────────────────────────
  readonly access = signal<PaoAccess>('checking');
  readonly accessError = signal<string | null>(null);
  readonly userId = signal<string | null>(null);
  readonly userEmail = signal<string | null>(null);
  private readonly userName = signal<string | null>(null);
  /** Who the chat shows as the sender: the account's name, else the start of its email. */
  readonly userLabel = computed(() => this.userName() ?? this.userEmail()?.split('@')[0] ?? 'Yo');

  // ── Data ───────────────────────────────────────────────────────────────────
  readonly state = signal<PaoStateData | null>(null);
  private readonly stateStamp = signal<string | null>(null);
  readonly chats = signal<PaoChatsData | null>(null);
  readonly commands = signal<PaoCommand[]>([]);
  readonly messages = signal<PaoMessage[]>([]);
  /** False until the first load finishes, so screens can tell "loading" from "empty". */
  readonly loaded = signal(false);
  /** Set when the last refresh failed; cleared by the next one that works. */
  readonly syncError = signal<string | null>(null);

  /** Re-evaluated on a timer so "hace 3 min" and the Mac chip stay honest between refreshes. */
  readonly now = signal(Date.now());

  // ── Mac and health ─────────────────────────────────────────────────────────
  readonly lastSeen = computed(() => toMs(this.state()?.generated_at) ?? toMs(this.stateStamp()));
  readonly macOnline = computed(() => {
    const seen = this.lastSeen();
    return seen !== null && this.now() - seen < MAC_ONLINE_MS;
  });
  readonly stopAll = computed(() => this.state()?.stop_all === true);
  readonly healthItems = computed(() => buildHealthItems({
    state: this.state(), lastSeen: this.lastSeen(), macOnline: this.macOnline(), now: this.now(),
  }));
  readonly healthLevel = computed(() => overallLevel(this.healthItems()));

  // ── Comments: the cards, and how many of them wait for a person ─────────────────
  /**
   * The open comments with their real state (the snapshot's, moved forward by a button just
   * pressed), in reading order. Compared against the snapshot row's own write time, which is the
   * database clock like the orders' `done_at`, so the two never disagree about what came first.
   */
  readonly commentCards = computed(() => buildCommentCards(
    this.state()?.comments?.pending ?? [],
    id => this.latestCommand('comment', id),
    toMs(this.stateStamp()),
  ));
  /** "Por aprobar": what is waiting on a decision. The Comentarios tab badge and its chip show this same number. */
  readonly commentsToApprove = computed(() => this.commentCards().filter(c => needsPerson(c.state)).length);

  // ── Commands: the newest one per thing, so cards can show "En cola / Hecho / Falló" ───
  private readonly latest = computed(() => {
    const map = new Map<string, PaoCommand>();
    for (const c of this.commands()) {
      const key = `${familyOf(c.kind)}:${c.target ?? ''}`;
      const prev = map.get(key);
      if (!prev || (toMs(c.created_at) ?? 0) > (toMs(prev.created_at) ?? 0)) map.set(key, c);
    }
    return map;
  });

  /** "Parando" / "Reanudando" while a stop_all or resume_all has not been picked up yet. */
  readonly stopState = computed<'idle' | 'stopping' | 'resuming'>(() => {
    const c = this.latest().get('stop:');
    if (!c || c.status !== 'new') return 'idle';
    return c.kind === 'stop_all' ? 'stopping' : 'resuming';
  });

  /** Chats being created (or that failed to be) and not in the mirror yet. */
  readonly newChatCommands = computed(() => this.commands().filter(c =>
    c.kind === 'chat_new'
    && this.now() - (toMs(c.created_at) ?? 0) < RECENT_NEW_CHAT_MS
    && (c.status === 'new' || c.status === 'failed')));

  // ── Chat ───────────────────────────────────────────────────────────────────
  private readonly chatRead = signal<Record<string, number>>(loadJson<Record<string, number>>(READ_KEY, {}));
  readonly chatSummaries = computed(() =>
    buildChatSummaries(this.chats(), this.messages(), this.chatRead(), this.userId()));
  readonly chatUnreadCount = computed(() => this.chatSummaries().filter(c => c.unread).length);
  private readonly drafts = signal<Record<string, string>>({});

  // ── Alerts (dismissed ones are remembered on this device) ────────────────────
  private readonly dismissed = signal<string[]>(loadJson<string[]>(DISMISSED_KEY, []));
  readonly alerts = computed(() => {
    const gone = new Set(this.dismissed());
    return (this.state()?.alerts ?? []).filter(a => !gone.has(alertKey(a)));
  });

  // ── Live plumbing ───────────────────────────────────────────────────────────
  private handles: RealtimeHandle[] = [];
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;
  private verifying: Promise<void> | null = null;
  private verifiedFor: string | null = null;
  private snapshotSeq = 0;
  private commandSeq = 0;
  private messageSeq = 0;
  private readonly appliedStamp = new Map<string, string>();
  private catchUpTimer: ReturnType<typeof setTimeout> | null = null;
  /** Cancels for every reload still waiting on the Mac, so a closed panel leaves no timer behind. */
  private readonly waits = new Set<() => void>();
  private readonly shots = new Map<string, PaoShot>();
  private readonly reloadingNow = signal<ReadonlySet<ReloadTarget>>(new Set());

  private readonly onVisible = (): void => {
    if (document.visibilityState === 'visible') void this.refreshAll();
  };

  constructor() {
    void this.auth.initialize();
    // The auth service settles asynchronously (cache, then session, then membership), so the
    // gate follows its state rather than reading it once.
    effect(() => {
      const state = this.auth.state();
      untracked(() => { void this.onAuthState(state); });
    });
    this.destroyRef.onDestroy(() => this.stopLive());
  }

  // ═══ Access ═══════════════════════════════════════════════════════════════════

  private async onAuthState(state: AuthState): Promise<void> {
    if (state === 'loading') {
      if (this.access() !== 'granted') this.access.set('checking');
      return;
    }
    if (state === 'signed-out') {
      this.reset();
      this.access.set('signed-out');
      return;
    }
    // 'member' or 'no-access': there is a session. Whether it may open THIS panel is a
    // different question from the booking studio's, answered by pao_panel_users.
    await this.verifyMembership();
  }

  /** Ask again after an error ("No se pudo comprobar el acceso"). */
  retryAccess(): void {
    this.verifiedFor = null;
    this.access.set('checking');
    void this.verifyMembership();
  }

  signOut(): Promise<void> {
    return this.auth.signOut();
  }

  private verifyMembership(): Promise<void> {
    this.verifying ??= this.doVerifyMembership().finally(() => { this.verifying = null; });
    return this.verifying;
  }

  private async doVerifyMembership(): Promise<void> {
    const { data: { session } } = await bookingsDb.auth.getSession();
    const user = session?.user;
    if (!user) {
      this.reset();
      this.access.set('signed-out');
      return;
    }
    if (this.verifiedFor === user.id && this.access() === 'granted') return;

    const meta: Record<string, unknown> = user.user_metadata ?? {};
    const name = [meta['full_name'], meta['name']].find((v): v is string => typeof v === 'string' && v.trim() !== '');
    this.userId.set(user.id);
    this.userEmail.set(user.email ?? null);
    this.userName.set(name?.trim() ?? null);

    const { data, error } = await bookingsDb
      .from('pao_panel_users').select('user_id').eq('user_id', user.id).maybeSingle();

    if (error) {
      // Most often the SQL has not been run yet (table missing), or the network dropped.
      this.accessError.set(error.message);
      this.access.set('error');
      return;
    }
    if (!data) {
      this.access.set('denied');
      return;
    }

    this.accessError.set(null);
    this.verifiedFor = user.id;
    this.access.set('granted');
    await this.startLive(user.id);
  }

  private reset(): void {
    this.stopLive();
    this.verifiedFor = null;
    this.userId.set(null);
    this.userEmail.set(null);
    this.userName.set(null);
    this.state.set(null);
    this.stateStamp.set(null);
    this.chats.set(null);
    this.commands.set([]);
    this.messages.set([]);
    this.loaded.set(false);
    this.syncError.set(null);
    this.appliedStamp.clear();
    this.shots.clear();
  }

  // ═══ Live data ═════════════════════════════════════════════════════════════════

  private async startLive(uid: string): Promise<void> {
    this.stopLive();

    // Subscribe first, fetch second: a change landing between the two would otherwise be missed.
    this.handles = [
      // Only the two rows the panel follows: the captures are big and are read on demand.
      subscribeToChanges('pao-snapshot',
        [{ table: 'pao_snapshot', filter: 'id=in.(state,chats)' }], () => { void this.refreshSnapshots(); }, 300),
      // Own commands only: the filter runs on the server.
      subscribeToChanges(`pao-commands-${uid}`,
        [{ table: 'pao_commands', filter: `created_by=eq.${uid}` }], () => { void this.refreshCommands(); }, 200),
      subscribeToChanges('pao-messages', ['pao_messages'], () => { void this.refreshMessages(); }, 250),
    ];
    // Realtime can miss events (a phone that slept, a flaky connection), so poll as well, and
    // catch up the moment the page becomes visible again.
    this.pollTimer = setInterval(() => { if (document.visibilityState === 'visible') void this.refreshAll(); }, POLL_MS);
    this.clockTimer = setInterval(() => this.now.set(Date.now()), CLOCK_TICK_MS);
    document.addEventListener('visibilitychange', this.onVisible);

    await this.refreshAll(true);
    this.loaded.set(true);
  }

  private stopLive(): void {
    for (const h of this.handles) h.destroy();
    this.handles = [];
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (this.clockTimer) clearInterval(this.clockTimer);
    if (this.catchUpTimer) clearTimeout(this.catchUpTimer);
    for (const cancel of [...this.waits]) cancel();
    this.pollTimer = null;
    this.clockTimer = null;
    this.catchUpTimer = null;
    document.removeEventListener('visibilitychange', this.onVisible);
  }

  private refreshAll(force = false): Promise<unknown> {
    return Promise.all([this.refreshSnapshots(force), this.refreshCommands(), this.refreshMessages()]);
  }

  /**
   * Both snapshot rows. A cheap look at the timestamps first, and the (large) JSON only for a
   * row that actually changed: the poll runs every 30 seconds and the Mac may be quiet.
   */
  private async refreshSnapshots(force = false): Promise<void> {
    const seq = ++this.snapshotSeq;
    const metaRes = await bookingsDb.from('pao_snapshot').select('id, updated_at').in('id', ['state', 'chats']);
    if (seq !== this.snapshotSeq) return;
    if (metaRes.error) { this.syncError.set(metaRes.error.message); return; }

    const rows = (metaRes.data ?? []) as SnapshotMeta[];
    for (const row of rows) {
      if (!force && this.appliedStamp.get(row.id) === row.updated_at) continue;
      const res = await bookingsDb.from('pao_snapshot').select('data').eq('id', row.id).maybeSingle();
      if (seq !== this.snapshotSeq) return;
      if (res.error) { this.syncError.set(res.error.message); return; }
      const body = res.data as SnapshotBody | null;
      if (!body) continue;

      if (row.id === 'state') {
        this.state.set(parseStateData(body.data));
        this.stateStamp.set(row.updated_at);
      } else {
        this.chats.set(parseChatsData(body.data));
      }
      this.appliedStamp.set(row.id, row.updated_at);
    }
    this.syncError.set(null);
    this.seedChatRead();
  }

  private async refreshCommands(): Promise<void> {
    const uid = this.userId();
    if (!uid) return;
    const seq = ++this.commandSeq;
    const { data, error } = await bookingsDb
      .from('pao_commands').select('*').eq('created_by', uid)
      .order('created_at', { ascending: false }).limit(300);
    if (seq !== this.commandSeq) return;
    if (error) { this.syncError.set(error.message); return; }

    const next = (data ?? []) as PaoCommand[];
    const before = new Map(this.commands().map(c => [c.id, c.status]));
    this.commands.set(next);
    // The Mac writes a fresh snapshot after finishing an order: look for it now, not at the next poll.
    if (next.some(c => c.status !== 'new' && before.get(c.id) === 'new')) void this.refreshSnapshots();
  }

  private async refreshMessages(): Promise<void> {
    const seq = ++this.messageSeq;
    const { data, error } = await bookingsDb
      .from('pao_messages').select('*').order('created_at', { ascending: false }).limit(300);
    if (seq !== this.messageSeq) return;
    if (error) { this.syncError.set(error.message); return; }
    this.messages.set(((data ?? []) as PaoMessage[]).reverse());
    this.seedChatRead();
  }

  // ═══ Commands ═════════════════════════════════════════════════════════════════

  /** The newest command for a thing, for the "En cola / Hecho / Falló" line on its card. */
  latestCommand(family: CommandFamily, target = ''): PaoCommand | undefined {
    return this.latest().get(`${family}:${target}`);
  }

  private async enqueue(kind: PaoCommandKind, target: string | null, payload: Record<string, unknown>): Promise<PaoCommand | null> {
    const { data, error } = await bookingsDb
      .from('pao_commands').insert({ kind, target, payload }).select('*').single();
    if (error || !data) {
      this.toast.error('No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.');
      return null;
    }
    const created = data as PaoCommand;
    this.commands.update(list => [created, ...list.filter(c => c.id !== created.id)]);
    this.catchUpSoon();
    return created;
  }

  /** Whatever was just asked changes something on the Mac: read the snapshot again shortly. */
  private catchUpSoon(): void {
    if (this.catchUpTimer) clearTimeout(this.catchUpTimer);
    this.catchUpTimer = setTimeout(() => { this.catchUpTimer = null; void this.refreshAll(); }, CATCH_UP_MS);
  }

  private async send(kind: PaoCommandKind, target: string | null, payload: Record<string, unknown>): Promise<boolean> {
    return (await this.enqueue(kind, target, payload)) !== null;
  }

  /** Publish exactly `text` as the answer (it is sent as typed: no trimming, no changes). */
  approveComment(id: string, option: 1 | 2, text: string): Promise<boolean> {
    return this.send('comment_approve', id, { option, text });
  }

  /** Post even though the comment was already answered somewhere else. */
  forceComment(id: string, option: 1 | 2, text: string): Promise<boolean> {
    return this.send('comment_force', id, { option, text });
  }

  skipComment(id: string): Promise<boolean> {
    return this.send('comment_skip', id, {});
  }

  /** The person answers it herself: the card waits and leaves on its own. */
  selfComment(id: string): Promise<boolean> {
    return this.send('comment_self', id, {});
  }

  /** Put a comment she meant to answer herself back on the list. */
  reopenComment(id: string): Promise<boolean> {
    return this.send('comment_reopen', id, {});
  }

  jobCommand(kind: 'job_pause' | 'job_resume' | 'job_run', id: string): Promise<boolean> {
    return this.send(kind, id, {});
  }

  async stopEverything(): Promise<boolean> {
    const ok = await this.send('stop_all', null, {});
    if (ok) this.toast.info('Orden enviada: parar todo.');
    return ok;
  }

  async resumeEverything(): Promise<boolean> {
    const ok = await this.send('resume_all', null, {});
    if (ok) this.toast.info('Orden enviada: reanudar todo.');
    return ok;
  }

  ideaFeedback(id: string, vote: 'up' | 'down', reason: string): Promise<boolean> {
    return this.send('idea_feedback', id, { vote, reason });
  }

  async newChat(name: string, text: string): Promise<boolean> {
    const ok = await this.send('chat_new', null, { name, text });
    if (ok) this.toast.info('Creando el chat. Aparecerá en un momento.');
    return ok;
  }

  // ═══ Reload buttons ════════════════════════════════════════════════════════════

  isReloading(target: ReloadTarget): boolean {
    return this.reloadingNow().has(target);
  }

  /**
   * What the reload button in a screen's header does. `comments` and `daily` run that job now
   * (`job_run`), `state` asks the Mac to push its state now (`refresh`). The button spins until the
   * Mac closes the order, and the Mac's own result line ("arrancó", "ya está corriendo: lo nuevo
   * aparece solo", "ahora no: ...") is shown as a toast.
   */
  async reload(target: ReloadTarget): Promise<void> {
    if (this.isReloading(target)) return;
    this.reloadingNow.update(set => new Set(set).add(target));
    try {
      const order = target === 'state'
        ? await this.enqueue('refresh', null, {})
        : await this.enqueue('job_run', RELOAD_JOB[target], {});
      if (!order) return;

      if (!this.macOnline()) {
        this.toast.info('El Mac no está en línea. La orden queda en fila y se hace apenas vuelva.');
        return;
      }
      const closed = await this.waitForOrder(order.id, RELOAD_WAIT_MS);
      if (!closed) {
        this.toast.info('El Mac todavía no contesta. La orden sigue en fila.');
      } else if (closed.status === 'failed') {
        this.toast.error(closed.result?.trim() ? sentence(closed.result) : 'No se pudo hacer. Inténtalo de nuevo.', 6500);
      } else {
        const text = closed.result?.trim() ? sentence(closed.result) : 'Listo';
        this.toast.info(text, text.length > 60 ? 6500 : 3800);
      }
    } finally {
      this.reloadingNow.update(set => { const next = new Set(set); next.delete(target); return next; });
    }
  }

  /** Resolves with the order once the Mac has closed it, or null after `timeoutMs` (or when the panel closes). */
  private waitForOrder(id: string, timeoutMs: number): Promise<PaoCommand | null> {
    return new Promise(resolve => {
      const started = Date.now();
      let lastPull = started;
      const finish = (order: PaoCommand | null): void => {
        clearInterval(timer);
        this.waits.delete(cancel);
        resolve(order);
      };
      const cancel = (): void => finish(null);
      const timer = setInterval(() => {
        const order = this.commands().find(c => c.id === id);
        if (order && order.status !== 'new') return finish(order);
        if (Date.now() - started > timeoutMs) return finish(null);
        // Realtime normally delivers the change; this covers a socket that dropped meanwhile.
        if (Date.now() - lastPull > 4000) { lastPull = Date.now(); void this.refreshCommands(); }
      }, 500);
      this.waits.add(cancel);
    });
  }

  // ═══ Captures ═════════════════════════════════════════════════════════════════

  /**
   * The capture of one comment's thread (snapshot row `shot:<comment id>`), read only when someone
   * asks for it. `version` is the comment's `shot_at`: a new capture of the same comment is a new
   * entry. Null when it cannot be read.
   */
  async loadShot(commentId: string, version: string | null): Promise<PaoShot | null> {
    const key = `${commentId}|${version ?? ''}`;
    const cached = this.shots.get(key);
    if (cached) return cached;

    const { data, error } = await bookingsDb
      .from('pao_snapshot').select('data').eq('id', `shot:${commentId}`).maybeSingle();
    if (error || !data) return null;
    const shot = parseShot((data as SnapshotBody).data);
    if (!shot) return null;

    if (this.shots.size >= SHOTS_KEPT) this.shots.delete(this.shots.keys().next().value as string);
    this.shots.set(key, shot);
    return shot;
  }

  // ═══ Chat ═════════════════════════════════════════════════════════════════════

  /** Write to a chat. `chatId` null = the main chat. */
  async sendMessage(text: string, chatId: string | null): Promise<boolean> {
    const { data, error } = await bookingsDb
      .from('pao_messages')
      .insert({ author: 'user', chat_id: chatId, text, user_label: this.userLabel() })
      .select('*').single();
    if (error || !data) {
      this.toast.error('No se pudo enviar el mensaje. Inténtalo de nuevo.');
      return false;
    }
    const created = data as PaoMessage;
    this.messages.update(list => [...list.filter(m => m.id !== created.id), created]);
    return true;
  }

  thread(param: string): PaoThread | null {
    return buildThread(param, this.chats(), this.messages(), this.chatRead(), this.userId());
  }

  draft(param: string): string {
    return this.drafts()[param] ?? '';
  }

  setDraft(param: string, text: string): void {
    this.drafts.update(d => ({ ...d, [param]: text }));
  }

  /** Open the main chat with `text` already in the box: what "Pedirle a Claude que lo revise" does. */
  askClaude(text: string): void {
    this.setDraft(MAIN_CHAT_PARAM, text);
    void this.router.navigate([PAO_PANEL_PATH, 'chat', MAIN_CHAT_PARAM]);
  }

  markChatRead(param: string): void {
    this.chatRead.update(r => ({ ...r, [param]: Date.now() }));
    saveJson(READ_KEY, this.chatRead());
  }

  /** A chat this device has never seen starts out read, so old history is not "new". */
  private seedChatRead(): void {
    const read = this.chatRead();
    const unseen = this.chatSummaries().filter(c => read[c.param] === undefined);
    if (unseen.length === 0) return;
    const now = Date.now();
    this.chatRead.update(r => ({ ...r, ...Object.fromEntries(unseen.map(c => [c.param, now])) }));
    saveJson(READ_KEY, this.chatRead());
  }

  // ═══ Alerts ═══════════════════════════════════════════════════════════════════

  dismissAlert(alert: PaoAlert): void {
    this.dismissed.update(list => [...list, alertKey(alert)].slice(-DISMISSED_MAX));
    saveJson(DISMISSED_KEY, this.dismissed());
  }
}
