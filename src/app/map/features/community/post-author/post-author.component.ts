// The author line above every post and photo (explorers feed, place pages, spot pages, the photo
// viewer). Input is a CommunityAuthor (id, name, photo, level, admin) already prepared by the
// server; the name links to /malta/passport?id=<user id>. Reads and writes no data.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommunityAuthor } from '@map/core/models';
import { RouterLink } from '@angular/router';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { IconComponent } from '@map/ui/icon/icon.component';
import { getLevel } from '@map/core/utils/level.utils';
import { timeAgo } from '@map/core/utils/time.utils';

/** Who posted it: avatar, name (a link to their Malta Passport), level badge (the perk levels give) and when. */
@Component({
  selector: 'app-post-author',
  standalone: true,
  imports: [RouterLink, UserAvatarComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-user-avatar [photoURL]="author().photo ?? ''" [displayName]="author().name"
      [level]="author().level" [isAdmin]="author().admin" size="sm" [clickable]="false" />
    <span class="pa__text">
      <a class="pa__name" routerLink="/malta/passport" [queryParams]="{ id: author().id }">{{ author().name }}</a>
      <span class="pa__meta">
        <span class="pa__badge" [class]="'pa__badge pa__badge--' + (author().admin ? 'creator' : 'l' + author().level)">
          <app-icon [name]="author().admin ? 'pin' : level().icon" [size]="10" [stroke]="2.4" />
          {{ author().admin ? 'Map creator' : level().name }}
        </span>
        @if (at()) { <span class="pa__time">{{ when() }}</span> }
      </span>
    </span>
  `,
  styles: [`
    :host { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .pa__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .pa__name { font-size: 13px; font-weight: 600; color: var(--color-text-base); text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pa__name:hover { text-decoration: underline; }
    .pa__meta { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--color-text-muted); }
    .pa__badge {
      display: inline-flex; align-items: center; gap: 3px;
      font-size: 10px; font-weight: 600; letter-spacing: 0.02em;
      padding: 1px 6px 1px 5px; border-radius: 999px;
      background: var(--color-bg-muted); color: var(--color-text-secondary);
    }
    .pa__badge--l2 { background: #eef6ee; color: #2f6b3a; }
    .pa__badge--l3 { background: #e9f1fb; color: #24548f; }
    .pa__badge--l4 { background: #fdf3dc; color: #8a5a00; }
    .pa__badge--l5 { background: #fdebe3; color: #a2401b; }
    .pa__badge--l6, .pa__badge--creator { background: var(--color-charcoal); color: var(--color-primary); }
  `],
})
export class PostAuthorComponent {
  readonly author = input.required<CommunityAuthor>();
  readonly at = input<string | null>(null);

  readonly level = computed(() => getLevel(this.author().level));
  readonly when = computed(() => this.at() ? timeAgo(this.at()!) : '');
}
