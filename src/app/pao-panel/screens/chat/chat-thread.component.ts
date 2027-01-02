import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AutosizeDirective } from '@booking/ui/textarea/autosize.directive';
import { map } from 'rxjs';
import { MAIN_CHAT_PARAM, MAX_MESSAGE_LENGTH, PAO_PANEL_PATH } from '../../pao-panel.config';
import { clock, dayTime } from '../../pao-panel.format';
import { PaoMessageStatus, PaoThreadItem } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { codePointCount } from '../../pao-panel.text';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoMarkdownComponent } from '../../ui/pao-markdown.component';
import { PaoReloadButtonComponent } from '../../ui/pao-reload-button.component';

const STATUS_LABELS: Record<PaoMessageStatus, string> = {
  sent: 'Enviado',
  seen: 'Claude lo vio',
  working: 'Trabajando',
  answered: 'Respondido',
  failed: 'No se pudo procesar',
};

/** Close enough to the bottom that a new message should pull the view down with it. */
const NEAR_BOTTOM_PX = 320;

/**
 * One chat: the mirrored messages (people on one side, Claude on the other) followed by what
 * was typed in the panel and the Mac has not copied over yet, with its delivery ticks. The
 * box at the bottom writes pao_messages for this chat.
 */
@Component({
  selector: 'app-pao-chat-thread',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, AutosizeDirective, PaoIconComponent, PaoMarkdownComponent, PaoReloadButtonComponent],
  templateUrl: './chat-thread.component.html',
  styleUrl: './chat-thread.component.scss',
})
export class ChatThreadComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly panel = inject(PaoPanelService);

  protected readonly listLink = ['/', PAO_PANEL_PATH, 'chat'];
  protected readonly sending = signal(false);
  /** Touch screens keep Enter for a new line; the send button sends. */
  private readonly touchScreen = window.matchMedia('(pointer: coarse)').matches;

  protected readonly param = toSignal(
    this.route.paramMap.pipe(map(p => p.get('chatId') ?? MAIN_CHAT_PARAM)),
    { initialValue: MAIN_CHAT_PARAM },
  );

  protected readonly thread = computed(() => this.panel.thread(this.param()));
  protected readonly title = computed(() => this.thread()?.summary.name ?? 'Chat');
  protected readonly items = computed(() => this.thread()?.items ?? []);
  protected readonly draft = computed(() => this.panel.draft(this.param()));
  /**
   * Characters left, counted the way the database counts them (by Unicode character). There is no
   * `maxlength` on the box: it counts UTF-16 units and can cut an emoji in two while pasting.
   */
  protected readonly left = computed(() => MAX_MESSAGE_LENGTH - codePointCount(this.draft()));
  protected readonly canSend = computed(() => this.draft().trim() !== '' && this.left() >= 0 && !this.sending());

  /** Claude has picked up one of the panel's messages and has not answered yet. */
  protected readonly working = computed(() => this.items().some(i => i.source === 'panel' && i.status === 'working'));

  /** A string key, so effects that watch it do not re-run when an unrelated signal changes the thread object. */
  private readonly lastKey = computed(() => this.items().at(-1)?.key ?? '');

  private readonly end = viewChild<ElementRef<HTMLElement>>('end');
  private firstLoad = true;

  constructor() {
    // Opening a chat, and every new message while it is open, counts as reading it.
    effect(() => {
      this.lastKey();
      const param = this.param();
      untracked(() => this.panel.markChatRead(param));
    });

    // Keep the newest message in view, unless the person has scrolled up to read.
    effect(() => {
      this.lastKey();
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - NEAR_BOTTOM_PX;
      const mineLast = this.items().at(-1)?.mine === true;
      const follow = this.firstLoad || nearBottom || mineLast;
      const behavior: ScrollBehavior = this.firstLoad ? 'auto' : 'smooth';
      if (this.items().length > 0) this.firstLoad = false;
      if (follow) setTimeout(() => this.scrollToEnd(behavior));
    });
  }

  private scrollToEnd(behavior: ScrollBehavior): void {
    this.end()?.nativeElement.scrollIntoView({ behavior, block: 'end' });
  }

  // ── Display ──────────────────────────────────────────────────────────────────

  protected statusLabel(item: PaoThreadItem): string {
    return item.status ? STATUS_LABELS[item.status] : '';
  }

  /** Two ticks once Claude has seen it, one while it is only sent. */
  protected ticks(item: PaoThreadItem): 1 | 2 {
    return item.status === 'seen' || item.status === 'working' || item.status === 'answered' ? 2 : 1;
  }

  protected stamp(item: PaoThreadItem): string {
    if (item.at === null) return '';
    const now = this.panel.now();
    return new Date(item.at).toDateString() === new Date(now).toDateString() ? clock(item.at) : dayTime(item.at, now);
  }

  // ── Writing ──────────────────────────────────────────────────────────────────

  protected setDraft(text: string): void {
    this.panel.setDraft(this.param(), text);
  }

  protected onEnter(event: Event): void {
    const e = event as KeyboardEvent;
    if (e.shiftKey || e.isComposing || this.touchScreen) return;
    e.preventDefault();
    void this.send();
  }

  protected async send(): Promise<void> {
    const text = this.draft().trim();
    const summary = this.thread()?.summary;
    if (!text || !summary || this.sending()) return;

    this.sending.set(true);
    const ok = await this.panel.sendMessage(text, summary.chatId);
    this.sending.set(false);
    if (ok) {
      this.panel.setDraft(this.param(), '');
      setTimeout(() => this.scrollToEnd('smooth'));
    }
  }
}
