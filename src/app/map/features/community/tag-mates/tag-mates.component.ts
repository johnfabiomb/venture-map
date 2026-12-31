// The "Who were you with?" picker of the photo forms (place-community, spot-page, add-spot). Reads
// the signed-in person's Malta Mates (CommunityService.myMates, RPC my_mates) and the XP rules
// (xp_rules via loadRules) to word the promise; writes nothing: the host form sends the ticked ids
// (selected) and the invite flag with the photo (RPC tag_mates). Everyone starts with the creator
// as first mate (trigger trg_users_first_mate), so the list is rarely empty.
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject, input, model, signal, untracked } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Mate } from '@map/core/models';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { IconComponent } from '@map/ui/icon/icon.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';

/** Mates one photo can name, as `tag_mates` allows. */
export const MAX_TAGGED = 5;

/**
 * "Who were you with?" under a photo about to be posted: your Malta Mates as faces to tick, and
 * "Someone else" for a friend not on the map yet (they get a link to claim it). Nothing is written
 * here; the host sends `selected` and `invite` with the photo. Shown only to a signed-in explorer.
 */
@Component({
  selector: 'app-tag-mates',
  standalone: true,
  imports: [IconComponent, UserAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (auth.isLoggedIn()) {
      @if (titled()) { <p class="tm__title"><app-icon name="users" [size]="15" /> Who were you with?</p> }
      <p class="tm__sub">{{ sub() }}</p>
      @if (quest()) {
        <p class="tm__quest"><app-icon name="flag" [size]="13" [stroke]="2.4" /> Together quest this week: when a mate you tag says yes, you both get +{{ quest() }} XP more</p>
      }
      <div class="tm__chips">
        @for (m of mates(); track m.id) {
          <button type="button" class="tm__chip" [class.tm__chip--on]="isOn(m.id)" [attr.aria-pressed]="isOn(m.id)"
                  [disabled]="full() && !isOn(m.id)" (click)="toggle(m.id)">
            <app-user-avatar [photoURL]="m.photo ?? ''" [displayName]="m.name" [level]="m.level" [isAdmin]="m.admin" size="xs" [clickable]="false" />
            <span>{{ first(m.name) }}</span>
            @if (isOn(m.id)) { <app-icon name="check" [size]="13" [stroke]="2.6" /> }
          </button>
        }
        <button type="button" class="tm__chip tm__chip--invite" [class.tm__chip--on]="invite()" [attr.aria-pressed]="invite()" (click)="invite.set(!invite())">
          <span class="tm__plus"><app-icon [name]="invite() ? 'check' : 'userPlus'" [size]="13" /></span>
          <span>Someone else</span>
        </button>
      </div>
      @if (invite()) {
        <p class="tm__note">After you post you get a link to send them. They join the Malta Map{{ stamp() ? ', get the stamp' : '' }} and you both get the XP.</p>
      } @else if (loaded() && !mates().length) {
        <p class="tm__note">Add your friends as Malta Mates to tag them here.</p>
      }
    }
  `,
  styles: [`
    :host { display: block; }
    :host(:empty) { display: none; }
    .tm__title { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 13.5px; font-weight: 700; color: var(--color-text-base); }
    .tm__title app-icon { color: var(--color-primary-deep); }
    .tm__sub { margin: 2px 0 0; font-size: 12.5px; color: var(--color-text-muted); }
    .tm__quest {
      display: flex; align-items: flex-start; gap: 6px; margin: 6px 0 0; padding: 7px 10px; border-radius: 10px;
      background: #fdf6e7; font-size: 12.5px; font-weight: 600; line-height: 1.4; color: var(--color-text-base);
      app-icon { flex: none; margin-top: 2px; color: var(--color-primary-deep); }
    }
    .tm__chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .tm__chip {
      display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 3px 11px 3px 4px;
      border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-bg);
      font: inherit; font-size: 13px; font-weight: 500; color: var(--color-text-secondary); cursor: pointer;
      transition: background var(--transition), border-color var(--transition);
    }
    .tm__chip:hover:not(:disabled) { border-color: var(--color-primary); }
    .tm__chip:disabled { opacity: 0.45; cursor: default; }
    .tm__chip--on { border-color: var(--color-primary); background: #fdf6e7; color: var(--color-text-base); font-weight: 600; }
    .tm__chip--on app-icon { color: var(--color-primary-deep); }
    .tm__plus { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--color-bg-muted); color: var(--color-text-secondary); }
    .tm__chip--on .tm__plus { background: var(--color-primary); color: var(--color-charcoal); }
    .tm__note { margin: 8px 0 0; font-size: 12px; line-height: 1.4; color: var(--color-text-muted); }
  `],
})
export class TagMatesComponent {
  readonly auth = inject(AuthService);
  private readonly community = inject(CommunityService);

  /** Mates ticked (user ids). */
  readonly selected = model<string[]>([]);
  /** "Someone else": make an invite link for a friend not on the map. */
  readonly invite = model(false);
  /** The photo is of a map place, so a yes also gives them its stamp. */
  readonly stamp = input(false);
  /** Off where the host's own form heading already asks the question. */
  readonly titled = input(true);
  /** The quest XP a tag would add: the photo is of a place on this week's together quest. */
  readonly quest = input(0);

  private readonly list = signal<Mate[] | null>(null);
  readonly loaded = computed(() => this.list() !== null);
  /** The creator is everyone's mate, so he goes last: the friends you came with come first. */
  readonly mates = computed(() => [...(this.list() ?? [])].sort((a, b) => Number(a.admin) - Number(b.admin)));
  readonly full = computed(() => this.selected().length >= MAX_TAGGED);

  readonly sub = computed(() => {
    const xp = this.community.rules().find(r => r.action === 'explored_together')?.xp ?? 0;
    const pay = xp ? `you both get +${xp} XP` : 'it counts for you both';
    return this.stamp() ? `Tag them: once they say yes, ${pay} and the stamp goes in their passport` : `Tag them: once they say yes, ${pay}`;
  });

  // A different account (sign-in, sign-out) starts clean: the mate list is reloaded and any ticks
  // from the previous person are dropped.
  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    void this.community.loadRules();
    effect(() => {
      const uid = this.auth.userId();
      untracked(() => {
        this.list.set(null);
        this.selected.set([]);
        if (uid) void this.community.myMates().then(r => this.list.set(r.mates)).catch(() => this.list.set([]));
      });
    });
  }

  isOn(id: string): boolean {
    return this.selected().includes(id);
  }

  toggle(id: string): void {
    this.selected.update(s => s.includes(id) ? s.filter(x => x !== id) : s.length >= MAX_TAGGED ? s : [...s, id]);
  }

  first(name: string): string {
    return name.split(/\s+/)[0];
  }
}
