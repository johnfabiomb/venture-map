// Opens after a photo is posted with mates tagged (place-community, spot-page, add-spot). Input is
// the tags the server just made (MadeTag: a bearer token, plus the mate if they are on the map).
// Each row shares /malta/together/?t=<token> through the phone's share sheet or the clipboard
// (shareLink); the link is the invitation, so keep tokens out of logs. Writes nothing; only
// analytics (tag_link_shared).
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { MadeTag } from '@map/core/models';
import { AnalyticsService } from '@map/core/services/analytics.service';
import { togetherLink } from '@map/core/utils/passport.util';
import { shareLink } from '@map/core/utils/share.util';
import { ActionSheetComponent } from '@map/ui/action-sheet/action-sheet.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';

/**
 * After a photo is posted with mates tagged: one row per tag to send its link on WhatsApp,
 * Instagram or Messages. A mate already has a note on the map, so their row is the nudge; an
 * invite has no other way to reach the friend, so it comes first. The link is the invitation.
 */
@Component({
  selector: 'app-together-sheet',
  standalone: true,
  imports: [ActionSheetComponent, IconComponent, UserAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-action-sheet [heading]="heading()" [subtitle]="subtitle()" (closed)="closed.emit()">
      @for (t of rows(); track t.token) {
        <button type="button" class="sheet-item" [class.sheet-item--lead]="!t.mate" (click)="send(t)">
          @if (t.mate; as m) {
            <app-user-avatar [photoURL]="m.photo ?? ''" [displayName]="m.name" [level]="m.level" [isAdmin]="m.admin" size="md" [clickable]="false" />
          } @else {
            <span class="sheet-item__icon"><app-icon name="userPlus" [size]="18" /></span>
          }
          <span class="sheet-item__text">
            <span class="sheet-item__label">{{ t.mate ? 'Send ' + first(t.mate.name) + ' the link' : 'Send the invite to your friend' }}</span>
            <span class="sheet-item__hint">{{ hint(t) }}</span>
          </span>
          <span class="ts__state" [class.ts__state--done]="sent()[t.token]">
            <app-icon [name]="sent()[t.token] ? 'check' : 'share'" [size]="17" />
          </span>
        </button>
      }
    </app-action-sheet>
  `,
  styles: [`
    .ts__state { display: grid; place-items: center; width: 30px; height: 30px; flex-shrink: 0; border-radius: 50%; color: var(--color-text-light); }
    .ts__state--done { background: var(--color-primary); color: var(--color-charcoal); }
  `],
})
export class TogetherSheetComponent {
  private readonly analytics = inject(AnalyticsService);

  readonly tags = input.required<MadeTag[]>();
  /** The place or spot the photo is of. */
  readonly title = input.required<string>();
  /** The photo still waits for an admin (it counts for them once approved). */
  readonly pending = input(false);
  readonly closed = output<void>();

  /** What each row did last: 'shared', or 'copied' on a computer. */
  readonly sent = signal<Record<string, 'shared' | 'copied'>>({});

  readonly rows = computed(() => [...this.tags()].sort((a, b) => Number(!!a.mate) - Number(!!b.mate)));
  readonly heading = computed(() => {
    const mates = this.tags().filter(t => t.mate).length;
    if (!mates) return 'Send your friend the invite';
    return mates === 1 ? `You tagged ${this.first(this.tags().find(t => t.mate)!.mate!.name)}` : `You tagged ${mates} mates`;
  });
  readonly subtitle = computed(() => {
    const mates = this.tags().some(t => t.mate);
    const note = mates ? 'They have a note on the map. Send the link too, so they see it now.' : 'They join the Malta Map from it and say yes.';
    return this.pending() ? `${note} It counts once your photo is approved.` : note;
  });

  hint(t: MadeTag): string {
    const s = this.sent()[t.token];
    if (s === 'copied') return 'Link copied: paste it in a chat';
    if (s === 'shared') return 'Sent';
    return t.mate ? 'They say yes, you both get XP' : 'They claim the photo and you both get XP';
  }

  async send(t: MadeTag): Promise<void> {
    const text = t.mate
      ? `I tagged you in my photo of ${this.title()} on the Malta Map. Say yes and we both get XP:`
      : `I tagged you in my photo of ${this.title()} on the Malta Map. Join and claim it, we both get XP:`;
    const r = await shareLink({ title: 'Malta Map', text, url: togetherLink(t.token) });
    if (r === 'shared' || r === 'copied') {
      this.sent.update(s => ({ ...s, [t.token]: r }));
      this.analytics.event('tag_link_shared', { invite: !t.mate, how: r });
    }
  }

  first(name: string): string {
    return name.split(/\s+/)[0];
  }
}
