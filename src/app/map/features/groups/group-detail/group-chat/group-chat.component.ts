// Chat tab of a group page. Used only by GroupDetailComponent, which passes the group, whether the viewer is a
// member / muted / allowed to pin, and chatClosesAt (null while the group is active, a timestamp after it ends).
// Data: GroupsService (table group_messages: live window `messages()`, older pages `allMessages()`, send, pin and
// unpin on groups.pinned_message, report into reports). Sending rules shown here (5 s cooldown after each send,
// the spam mute, the closed-chat state) are enforced in the browser by GroupsService.sendMessage.
// The emoji picker is the <emoji-picker> custom element from the emoji-picker-element package, imported lazily.
import {
  AfterViewChecked, CUSTOM_ELEMENTS_SCHEMA, Component, ElementRef, HostListener,
  Input, OnDestroy, OnInit, PLATFORM_ID, ViewChild, effect, inject, signal,
} from '@angular/core';
import { CommonModule, DatePipe, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { ConfirmPopupComponent } from '@map/ui/confirm-popup/confirm-popup.component';
import { GroupsService } from '@map/core/services/groups.service';
import { AuthService } from '@map/core/services/auth.service';
import { CooldownError, Group, GroupMessage, SpamMutedError } from '@map/core/models/group.model';
import { IconComponent } from '@map/ui/icon/icon.component';

@Component({
  selector: 'app-group-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, UserAvatarComponent, ConfirmPopupComponent, IconComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './group-chat.component.html',
  styleUrl: './group-chat.component.scss',
})
export class GroupChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesEnd')       private messagesEnd!: ElementRef<HTMLDivElement>;
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('textareaRef')       private textareaRef!: ElementRef<HTMLTextAreaElement>;
  @ViewChild('emojiWrap')         private emojiWrap!: ElementRef<HTMLElement>;

  @Input({ required: true }) groupId!: string;
  @Input({ required: true }) group!: Group;
  @Input() canPin          = false;
  @Input() isMember        = false;
  @Input() isMuted         = false;
  @Input() mutedMinutesLeft = 0;
  // null = always open (active group); 0 = archived immediately (cancelled); N = ms epoch when chat closes
  @Input() chatClosesAt: number | null = null;

  readonly groupsService = inject(GroupsService);
  readonly authService   = inject(AuthService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly messageText      = signal('');
  readonly sendingMessage   = signal(false);
  readonly hoveredMessageId = signal<string | null>(null);
  readonly pinnedExpanded   = signal(false);
  readonly confirmingPinMsg = signal<GroupMessage | null>(null);
  readonly cooldownSecs     = signal(0);
  readonly chatError        = signal<string | null>(null);
  readonly chatOpen         = signal(true);
  readonly countdownText    = signal('');
  readonly showEmojiPicker  = signal(false);
  readonly reportedIds      = signal<Set<string>>(new Set());

  get messages()     { return this.groupsService.allMessages(); }
  get currentUser()  { return this.authService.user(); }
  get pinnedNeedsTruncation(): boolean {
    const t = this.group.pinnedMessage?.text ?? '';
    return t.length > 80 || t.includes('\n');
  }

  private shouldScrollToBottom = false;
  private cooldownTimer:   ReturnType<typeof setInterval> | null = null;
  private countdownTimer:  ReturnType<typeof setInterval> | null = null;

  // Scroll when new messages arrive in the live window.
  // ngOnInit handles the initial "switch to chat" scroll.
  private readonly _scrollEffect = effect(() => {
    this.groupsService.messages();
    if (this.isNearBottom()) this.shouldScrollToBottom = true;
  });

  ngOnInit(): void {
    this.shouldScrollToBottom = true;
    this.initChatCountdown();
    if (isPlatformBrowser(this.platformId)) {
      // No dataSource is set on the element, so the library fetches its emoji list from cdn.jsdelivr.net.
      import('emoji-picker-element'); // registers <emoji-picker> custom element lazily
    }
  }

  ngOnDestroy(): void {
    this.clearCooldownTimer();
    this.clearCountdownTimer();
  }

  // Reads chatClosesAt once at init (it is not re-read if the group completes while the tab is already open).
  // Ticks every second to show the "chat closes in" text and to lock the input when time runs out.
  private initChatCountdown(): void {
    if (this.chatClosesAt === null) {
      this.chatOpen.set(true);
      return;
    }
    this.tickCountdown();
    this.countdownTimer = setInterval(() => this.tickCountdown(), 1_000);
  }

  private tickCountdown(): void {
    const remaining = (this.chatClosesAt ?? 0) - Date.now();
    if (remaining <= 0) {
      this.chatOpen.set(false);
      this.countdownText.set('');
      this.clearCountdownTimer();
      return;
    }
    this.chatOpen.set(true);
    const h = Math.floor(remaining / 3_600_000);
    const m = Math.floor((remaining % 3_600_000) / 60_000);
    const s = Math.floor((remaining % 60_000) / 1_000);
    if (h > 0) {
      this.countdownText.set(`${h}h ${m}m ${s}s`);
    } else if (m > 0) {
      this.countdownText.set(`${m}m ${s}s`);
    } else {
      this.countdownText.set(`${s}s`);
    }
  }

  private clearCountdownTimer(): void {
    if (this.countdownTimer !== null) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
  }


  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.messagesEnd?.nativeElement?.scrollIntoView({ behavior: 'smooth' });
      this.shouldScrollToBottom = false;
    }
  }

  // Within 100 px of the end of the list: only then does a new message auto-scroll (so reading history is not interrupted).
  private isNearBottom(): boolean {
    const el = this.messagesContainer?.nativeElement;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight < 100;
  }

  async sendMessage(): Promise<void> {
    const text = this.messageText().trim();
    if (!text || this.sendingMessage() || this.cooldownSecs() > 0 || this.isMuted || !this.chatOpen()) return;
    this.chatError.set(null);
    this.sendingMessage.set(true);
    try {
      await this.groupsService.sendMessage(this.groupId, text);
      this.messageText.set('');
      this.shouldScrollToBottom = true;
      // 5 s between messages; the service enforces its own cooldown too (CooldownError below)
      this.startCooldown(5);
    } catch (e) {
      if (e instanceof CooldownError) {
        this.startCooldown(e.secondsLeft);
      } else if (e instanceof SpamMutedError) {
        this.chatError.set(`You've been muted for ${e.minutesLeft} min${e.minutesLeft === 1 ? '' : 's'} for sending too many messages.`);
      } else {
        this.chatError.set('Could not send message. Check your connection and try again.');
      }
    } finally {
      this.sendingMessage.set(false);
    }
  }

  onMessageKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.sendMessage();
    }
  }

  loadEarlier(): void {
    this.groupsService.loadEarlierMessages(this.groupId);
  }

  toggleEmojiPicker(): void {
    this.showEmojiPicker.update(v => !v);
  }

  onEmojiClick(event: Event): void {
    const emoji = (event as CustomEvent).detail?.emoji?.unicode as string | undefined;
    if (!emoji) return;
    const el    = this.textareaRef?.nativeElement;
    const text  = this.messageText();
    const start = el?.selectionStart ?? text.length;
    const end   = el?.selectionEnd   ?? start;
    this.messageText.set(text.slice(0, start) + emoji + text.slice(end));
    // restore cursor position after Angular updates the textarea value
    setTimeout(() => {
      el?.focus();
      el?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.showEmojiPicker()) return;
    if (!this.emojiWrap?.nativeElement.contains(e.target as Node)) {
      this.showEmojiPicker.set(false);
    }
  }

  // Inserts a row into the reports table for the admin panel. The catch below also hides a real failure: the
  // report is then lost and the message is not marked as reported.
  async reportMessage(msg: GroupMessage): Promise<void> {
    const id = msg.id;
    if (this.reportedIds().has(id)) return;
    try {
      await this.groupsService.reportMessage(this.groupId, this.group.title, id, msg.text);
      this.reportedIds.update(s => new Set([...s, id]));
    } catch { /* silent — duplicate reports are fine to ignore */ }
  }

  async pinMessage(msg: GroupMessage): Promise<void> {
    try {
      await this.groupsService.pinMessage(this.groupId, msg);
      this.pinnedExpanded.set(false);
    } catch { /* silent */ }
  }

  async unpinMessage(): Promise<void> {
    try { await this.groupsService.unpinMessage(this.groupId); }
    catch { /* silent */ }
  }

  private startCooldown(seconds: number): void {
    this.cooldownSecs.set(seconds);
    this.clearCooldownTimer();
    this.cooldownTimer = setInterval(() => {
      const remaining = this.cooldownSecs() - 1;
      if (remaining <= 0) {
        this.cooldownSecs.set(0);
        this.clearCooldownTimer();
      } else {
        this.cooldownSecs.set(remaining);
      }
    }, 1000);
  }

  private clearCooldownTimer(): void {
    if (this.cooldownTimer !== null) {
      clearInterval(this.cooldownTimer);
      this.cooldownTimer = null;
    }
  }
}
