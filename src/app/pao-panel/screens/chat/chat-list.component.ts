import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AutosizeDirective } from '@booking/ui/textarea/autosize.directive';
import { MAX_MESSAGE_LENGTH } from '../../pao-panel.config';
import { dayTime } from '../../pao-panel.format';
import { PaoCommand } from '../../pao-panel.models';
import { PaoPanelService } from '../../pao-panel.service';
import { codePointCount, firstGrapheme, graphemeCount } from '../../pao-panel.text';
import { PaoCommandStatusComponent } from '../../ui/pao-command-status.component';
import { PaoIconComponent } from '../../ui/pao-icon.component';
import { PaoScreenHeadComponent } from '../../ui/pao-screen-head.component';

const MAX_CHAT_NAME = 80;

/**
 * Chat: the list of the project's chats, mirrored from the desktop app, plus "Nuevo chat".
 * Opening one goes to the thread (chat/:chatId). The main chat is always first.
 */
@Component({
  selector: 'app-pao-chat-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, AutosizeDirective, PaoCommandStatusComponent, PaoIconComponent, PaoScreenHeadComponent],
  templateUrl: './chat-list.component.html',
  styleUrl: './chat-list.component.scss',
})
export class ChatListComponent {
  protected readonly panel = inject(PaoPanelService);

  protected readonly creating = signal(false);
  protected readonly name = signal('');
  protected readonly text = signal('');
  protected readonly sending = signal(false);

  protected readonly learned = computed(() => this.panel.state()?.learned ?? []);
  /** Characters left in the first message, counted the way the database counts them. Negative = too long. */
  protected readonly textLeft = computed(() => MAX_MESSAGE_LENGTH - codePointCount(this.text()));
  /** Characters left in the name, counted as a person counts them (an emoji is one). */
  protected readonly nameLeft = computed(() => MAX_CHAT_NAME - graphemeCount(this.name()));
  protected readonly canCreate = computed(() =>
    this.name().trim() !== '' && this.text().trim() !== '' && this.nameLeft() >= 0 && this.textLeft() >= 0 && !this.sending());

  protected when(at: number | null): string {
    return at === null ? '' : dayTime(at, this.panel.now());
  }

  protected pendingName(c: PaoCommand): string {
    const name = c.payload['name'];
    return typeof name === 'string' && name.trim() !== '' ? name.trim() : 'Chat nuevo';
  }

  /** The chat's initial: a whole character, so a name that starts with an emoji shows the emoji. */
  protected initial(name: string): string {
    return firstGrapheme(name).toUpperCase();
  }

  protected toggleCreating(): void {
    this.creating.update(v => !v);
  }

  protected async create(): Promise<void> {
    if (!this.canCreate()) return;
    this.sending.set(true);
    const ok = await this.panel.newChat(this.name().trim(), this.text().trim());
    this.sending.set(false);
    if (ok) {
      this.name.set('');
      this.text.set('');
      this.creating.set(false);
    }
  }

  protected giveFeedback(): void {
    this.panel.askClaude('Feedback sobre el panel: ');
  }
}
