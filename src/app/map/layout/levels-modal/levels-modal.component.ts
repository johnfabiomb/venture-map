// The "levels" sheet: the visitor's level and progress, the ladder of levels (LEVELS) and what each
// action pays in XP. Opened through LevelsModalService.open() (profile card, XP toast, Me page) and
// rendered by map-root.component. Reads UserDataService (xp, level) and public.xp_rules. No storage.
import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AppModalComponent } from '@map/ui/modal/app-modal.component';
import { UserAvatarComponent } from '@map/ui/user-avatar/user-avatar.component';
import { IconComponent, IconName } from '@map/ui/icon/icon.component';
import { UserDataService } from '@map/core/services/user-data.service';
import { AuthService } from '@map/core/services/auth.service';
import { CommunityService } from '@map/core/services/community.service';
import { LEVELS, getNextLevel } from '@map/core/utils/level.utils';

/** How each XP action is drawn; an action the app does not know yet still shows, with a spark. */
const ACTION_ICONS: Record<string, IconName> = {
  place_visited_onsite: 'pin',
  place_visited:        'footprints',
  photo_posted:         'camera',
  place_reviewed:       'message',
  place_rated:          'star',
  like_received:        'heart',
  friend_referred:      'gift',
  group_created:        'users',
  group_joined:         'users',
  group_completed:      'checkCircle',
  place_shared:         'share',
  location_saved:       'bookmark',
  location_viewed:      'eye',
  daily_active:         'sun',
};

/**
 * Your level, how far to the next, and what pays XP. The list of actions is read from
 * the server's xp_rules, the same table that grants the XP, so this screen can never
 * promise a number the server does not pay.
 */
@Component({
  selector: 'app-levels-modal',
  standalone: true,
  imports: [DecimalPipe, AppModalComponent, UserAvatarComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-modal label="Levels and XP" (closeRequested)="closeRequested.emit()">
      <div class="lm-hero">
        <app-user-avatar [photoURL]="auth.userPhotoURL()" [displayName]="auth.userDisplayName()"
          size="xl" shape="circle" [level]="level().id" [isAdmin]="userData.isAdmin()" />
        <p class="lm-name">{{ auth.userDisplayName() }}</p>
        <div class="lm-badge"><app-icon [name]="level().icon" [size]="13" [stroke]="2.4" /> {{ level().name }} · Level {{ level().id }}</div>
        <p class="lm-desc">{{ level().description }}</p>
      </div>

      @if (next(); as n) {
        <div class="lm-progress">
          <div class="lm-progress__labels">
            <span><strong>{{ userData.xp() | number }}</strong> XP</span>
            <span>{{ toGo() | number }} XP to {{ n.name }}</span>
          </div>
          <div class="lm-progress__bar" role="progressbar" [attr.aria-valuenow]="pct()" aria-valuemin="0" aria-valuemax="100">
            <div class="lm-progress__fill" [style.width.%]="pct()"></div>
          </div>
        </div>
      } @else {
        <div class="lm-maxed"><app-icon name="crown" [size]="16" /> You've reached the top. Legend for good.</div>
      }

      @if (rules().length) {
        <h3 class="lm-h">How to earn XP</h3>
        <ul class="lm-xp">
          @for (r of rules(); track r.action) {
            <li class="lm-xp__row">
              <span class="lm-xp__icon"><app-icon [name]="icon(r.action)" [size]="15" /></span>
              <span class="lm-xp__label">{{ r.label }}</span>
              <span class="lm-xp__val">+{{ r.xp }}</span>
            </li>
          }
        </ul>
      }

      <h3 class="lm-h">Levels</h3>
      <ol class="lm-levels">
        @for (lvl of levels; track lvl.id) {
          <li class="lm-level" [class.lm-level--done]="lvl.id < level().id" [class.lm-level--current]="lvl.id === level().id"
              [class.lm-level--locked]="lvl.id > level().id">
            <span class="lm-level__icon"><app-icon [name]="lvl.icon" [size]="16" /></span>
            <span class="lm-level__info">
              <span class="lm-level__name">{{ lvl.name }}</span>
              <span class="lm-level__perk">{{ lvl.perk }}</span>
            </span>
            <span class="lm-level__req">
              @if (lvl.id <= level().id) { <app-icon name="check" [size]="14" [stroke]="2.6" /> }
              @else { {{ lvl.minXp | number }} XP }
            </span>
          </li>
        }
      </ol>
    </app-modal>
  `,
  styles: [`
    .lm-hero { display: flex; flex-direction: column; align-items: center; gap: 8px; margin-bottom: 18px; padding-top: 4px; text-align: center; }
    .lm-name { margin: 4px 0 0; font-size: 15px; font-weight: 700; color: var(--color-text-base); }
    .lm-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--color-charcoal); color: #fff;
      font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;
      app-icon { color: var(--color-primary); }
    }
    .lm-desc { margin: 0; font-size: 13px; color: var(--color-text-muted); }

    .lm-progress { margin-bottom: 18px; }
    .lm-progress__labels { display: flex; justify-content: space-between; font-size: 12px; color: var(--color-text-muted); margin-bottom: 6px; strong { color: var(--color-text-base); } }
    .lm-progress__bar { height: 9px; border-radius: 999px; background: var(--color-bg-muted); overflow: hidden; }
    .lm-progress__fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--color-primary), var(--color-primary-deep)); transition: width 0.6s ease; }
    .lm-maxed {
      display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 18px;
      padding: 10px; border-radius: var(--radius-lg); background: var(--color-bg-light);
      font-size: 13px; font-weight: 600; color: var(--color-text-base);
      app-icon { color: var(--color-primary-deep); }
    }

    .lm-h { margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-text-light); }
    .lm-xp { list-style: none; margin: 0 0 18px; padding: 0; display: flex; flex-direction: column; gap: 2px; }
    .lm-xp__row { display: flex; align-items: center; gap: 10px; padding: 6px 2px; font-size: 13px; }
    .lm-xp__icon { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--color-bg-muted); color: var(--color-primary-deep); flex-shrink: 0; }
    .lm-xp__label { flex: 1; color: var(--color-text-secondary); }
    .lm-xp__val { font-weight: 800; color: var(--color-text-base); font-variant-numeric: tabular-nums; }

    .lm-levels { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
    .lm-level { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: var(--radius-lg); border: 1px solid transparent; }
    .lm-level__icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--color-bg-muted); color: var(--color-text-muted); flex-shrink: 0; }
    .lm-level__info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    .lm-level__name { font-size: 13.5px; font-weight: 700; color: var(--color-text-base); }
    .lm-level__perk { font-size: 11.5px; color: var(--color-text-muted); }
    .lm-level__req { font-size: 12px; font-weight: 700; color: var(--color-text-light); white-space: nowrap; }
    .lm-level--done .lm-level__icon { background: #eef6ee; color: #2f6b3a; }
    .lm-level--done .lm-level__req { color: #2f6b3a; }
    .lm-level--current { border-color: var(--color-primary); background: #fdf6e7; }
    .lm-level--current .lm-level__icon { background: var(--color-primary); color: var(--color-charcoal); }
    .lm-level--current .lm-level__req { color: var(--color-primary-deep); }
    .lm-level--locked { opacity: 0.72; }
  `],
})
export class LevelsModalComponent {
  readonly closeRequested = output<void>();

  readonly auth      = inject(AuthService);
  readonly userData  = inject(UserDataService);
  private readonly community = inject(CommunityService);

  readonly levels = LEVELS;
  readonly rules  = this.community.rules;
  readonly level  = this.userData.levelInfo;
  readonly next   = computed(() => getNextLevel(this.level().id));
  readonly toGo   = computed(() => Math.max(0, (this.next()?.minXp ?? 0) - this.userData.xp()));
  readonly pct    = computed(() => Math.round(this.userData.xpProgress() * 100));

  // Loads the XP rules table once (CommunityService.loadRules reads public.xp_rules: action, xp, label).
  constructor() {
    void this.community.loadRules();
  }

  icon(action: string): IconName {
    return ACTION_ICONS[action] ?? 'sparkles';
  }
}
