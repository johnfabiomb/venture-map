import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutosizeDirective } from '@booking/ui/textarea/autosize.directive';
import {
  authorLabel, chipFor, commentLink, historyChip, isEditable, isLocked, needsPerson, platformName, writtenLabel,
} from '../../pao-comments.util';
import { relativeTime, safeUrl, toMs } from '../../pao-panel.format';
import { PaoCommentCard, PaoHistoryComment, PaoPendingComment, PaoPlatform } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { PaoReplyDrafts, ReplyTab } from '../../pao-reply-drafts';
import { PaoCommandStatusComponent } from '../../ui/pao-command-status.component';
import { PaoEmptyComponent } from '../../ui/pao-empty.component';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoScreenHeadComponent } from '../../ui/pao-screen-head.component';
import { PaoSheetComponent } from '../../ui/pao-sheet.component';
import { PaoShotViewerComponent } from '../../ui/pao-shot-viewer.component';

/** What the reply box shows for a card: the open tab and the exact text in it. */
interface Box { tab: ReplyTab; text: string; }

/** The answer the person is about to confirm. Captured when she taps Publicar, and sent as is. */
interface Confirmation {
  id: string;
  option: ReplyTab;
  text: string;
  /** Post although it already had an answer. */
  force: boolean;
  author: string;
  platform: PaoPlatform | undefined;
  original: string;
}

const HISTORY_LIMIT = 60;

/**
 * Comentarios: the replies waiting for a yes. Each card has ONE reply box with two tabs (Claude's
 * two suggestions), edited freely; "Publicar" asks for a last look and then sends exactly the text
 * in the box. The card then follows the Mac: Publicando, and gone once it is posted.
 *
 * What is typed is never changed: no trimming, no normalising, no length limit, so emojis (flags,
 * skin tones, families, keycaps) arrive as they were written. It is also never lost: see
 * PaoReplyDrafts for how edits outlive refreshes and reloads.
 */
@Component({
  selector: 'app-pao-comments',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule, AutosizeDirective, PaoScreenHeadComponent, PaoCommandStatusComponent, PaoEmptyComponent,
    PaoIconComponent, PaoSheetComponent, PaoShotViewerComponent,
  ],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss',
})
export class CommentsComponent {
  protected readonly panel = inject(PaoPanelService);
  private readonly drafts = inject(PaoReplyDrafts);

  protected readonly view = signal<'pending' | 'history'>('pending');
  protected readonly tabs: readonly ReplyTab[] = [1, 2];
  protected readonly placeholders = [1, 2];

  /** The answer being confirmed (the sheet is open while this is set). */
  protected readonly confirming = signal<Confirmation | null>(null);
  protected readonly publishing = signal(false);
  /** The comment whose capture is open. */
  protected readonly shotFor = signal<PaoPendingComment | null>(null);

  protected readonly safeUrl = safeUrl;
  protected readonly chipFor = chipFor;
  protected readonly commentLink = commentLink;
  protected readonly isEditable = isEditable;
  protected readonly isLocked = isLocked;
  protected readonly platformName = platformName;

  protected readonly history = computed<PaoHistoryComment[]>(() => {
    const list = [...(this.panel.state()?.comments?.history ?? [])];
    return list.sort((a, b) => (toMs(b.done_at) ?? 0) - (toMs(a.done_at) ?? 0));
  });
  protected readonly historyShown = computed(() => this.history().slice(0, HISTORY_LIMIT));

  // ── Words on a card ───────────────────────────────────────────────────────────

  protected author(c: { author?: string; platform?: PaoPlatform }): string {
    return authorLabel(c.author, c.platform);
  }

  protected written(c: PaoPendingComment): ReturnType<typeof writtenLabel> {
    return writtenLabel(c, this.panel.now());
  }

  protected doneWhen(h: PaoHistoryComment): string {
    return relativeTime(toMs(h.done_at), this.panel.now());
  }

  protected chipOfHistory(h: PaoHistoryComment): ReturnType<typeof historyChip> {
    return historyChip(h);
  }

  /** The face of a card's comment: a sticker or an image arrives with no words at all. */
  protected hasText(c: { text?: string }): boolean {
    return (c.text ?? '').trim() !== '';
  }

  // ── The reply box ─────────────────────────────────────────────────────────────

  private suggestion(c: PaoPendingComment, tab: ReplyTab): string | undefined {
    return tab === 1 ? c.option1 : c.option2;
  }

  /**
   * What the box holds. While an order is on its way it shows what was ordered (the tab and the
   * text that were published); otherwise the open tab with the person's edit or Claude's suggestion.
   */
  protected boxOf(card: PaoCommentCard): Box {
    const order = card.command;
    if (isLocked(card.state) && order && (order.kind === 'comment_approve' || order.kind === 'comment_force')) {
      const sent = order.payload['text'];
      if (typeof sent === 'string') return { tab: order.payload['option'] === 2 ? 2 : 1, text: sent };
    }
    const id = card.comment.id;
    const tab = this.drafts.tab(id);
    return { tab, text: this.drafts.text(id, tab, this.suggestion(card.comment, tab)) };
  }

  /** The box differs from Claude's suggestion, so there is something to go back to. */
  protected edited(card: PaoCommentCard, box: Box): boolean {
    return isEditable(card.state) && box.text !== (this.suggestion(card.comment, box.tab) ?? '');
  }

  protected canPublish(card: PaoCommentCard, box: Box): boolean {
    return needsPerson(card.state) && box.text.trim() !== '';
  }

  protected selectTab(card: PaoCommentCard, tab: ReplyTab): void {
    this.drafts.setTab(card.comment.id, tab);
  }

  protected type(card: PaoCommentCard, tab: ReplyTab, value: string): void {
    this.drafts.setEdit(card.comment.id, tab, value);
  }

  protected restore(card: PaoCommentCard, tab: ReplyTab): void {
    this.drafts.restore(card.comment.id, tab);
  }

  /** The order line under the box, while an order is moving or when it failed. */
  protected showOrder(card: PaoCommentCard): boolean {
    const status = card.command?.status;
    return status === 'new' || status === 'failed' || (status === 'done' && isLocked(card.state));
  }

  // ── Actions ───────────────────────────────────────────────────────────────────

  /** First step: a last look at exactly what will be posted, and where. Nothing is sent yet. */
  protected publish(card: PaoCommentCard, box: Box): void {
    if (!this.canPublish(card, box)) return;
    const c = card.comment;
    this.confirming.set({
      id: c.id,
      option: box.tab,
      text: box.text,
      force: card.state === 'answered_elsewhere',
      author: this.author(c),
      platform: c.platform,
      original: c.text ?? '',
    });
  }

  /** Second step: "Sí, publicar". The text goes out as it was when the button was tapped. */
  protected async confirmPublish(): Promise<void> {
    const cf = this.confirming();
    if (!cf || this.publishing()) return;
    this.publishing.set(true);
    const ok = cf.force
      ? await this.panel.forceComment(cf.id, cf.option, cf.text)
      : await this.panel.approveComment(cf.id, cf.option, cf.text);
    this.publishing.set(false);
    // On a failure the sheet stays open (a toast already said so) and nothing was typed over.
    if (ok) this.confirming.set(null);
  }

  protected selfAnswer(c: PaoPendingComment): Promise<boolean> {
    return this.panel.selfComment(c.id);
  }

  protected skip(c: PaoPendingComment): Promise<boolean> {
    return this.panel.skipComment(c.id);
  }

  protected reopen(c: PaoPendingComment): Promise<boolean> {
    return this.panel.reopenComment(c.id);
  }
}
