// The "with ..." line under a photo (explorers feed, spot page, Together page, photo viewer). The
// people come from the server already filtered to the tags that were accepted. Reads and writes
// no data; a tapped name opens /malta/passport?id=<user id>.
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommunityAuthor } from '@map/core/models';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';

// Names spelled out before "N more" takes over (up to NAMED + 1 people are all named).
const NAMED = 2;

/**
 * "with Noah and Maria" under a photo: the explorers its author tagged who said yes, their faces
 * and first names, each a tap from their Malta Passport. Nothing when nobody is tagged.
 */
@Component({
  selector: 'app-with-line',
  standalone: true,
  imports: [RouterLink, UserAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (people().length) {
      <span class="wl__faces" aria-hidden="true">
        @for (p of faces(); track p.id) {
          <app-user-avatar [photoURL]="p.photo ?? ''" [displayName]="p.name" [level]="p.level" [isAdmin]="p.admin" size="xs" [clickable]="false" />
        }
      </span>
      <span class="wl__text">with
        @for (p of named(); track p.id; let i = $index) {
          <a class="wl__name" routerLink="/malta/passport" [queryParams]="{ id: p.id }" (click)="opened.emit()">{{ first(p.name) }}</a>{{ joiner(i) }}
        }
        @if (more()) { {{ more() }} more }
      </span>
    }
  `,
  styles: [`
    :host { display: flex; align-items: center; gap: 7px; min-width: 0; font-size: 12.5px; color: var(--color-text-muted); }
    :host(:empty) { display: none; }
    .wl__faces { display: flex; flex-shrink: 0; }
    .wl__faces app-user-avatar { margin-left: -6px; border-radius: 50%; box-shadow: 0 0 0 2px var(--wl-ring, #fff); }
    .wl__faces app-user-avatar:first-child { margin-left: 0; }
    .wl__text { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wl__name { font-weight: 600; color: var(--color-text-base); text-decoration: none; }
    .wl__name:hover { text-decoration: underline; }
  `],
})
export class WithLineComponent {
  readonly people = input.required<CommunityAuthor[]>();
  /** A name was tapped (a viewer closes itself before the passport opens). */
  readonly opened = output<void>();

  readonly faces = computed(() => this.people().slice(0, 3));
  readonly named = computed(() => this.people().slice(0, this.people().length > NAMED + 1 ? NAMED : NAMED + 1));
  readonly more = computed(() => this.people().length - this.named().length);

  /** ", " and " and " between names, as a sentence reads. */
  joiner(i: number): string {
    const left = this.named().length - 1 - i;
    if (this.more()) return left > 0 ? ', ' : ' and';
    return left > 1 ? ', ' : left === 1 ? ' and ' : '';
  }

  first(name: string): string {
    return name.split(/\s+/)[0];
  }
}
