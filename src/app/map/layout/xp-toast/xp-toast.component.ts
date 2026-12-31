// Used by map-root.component (one instance for the whole map). Reads the UserDataService signals
// xpToast and levelUpToast; a tap on the level-up card opens LevelsModalService. No storage.
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UserDataService } from '@map/core/services/user-data.service';
import { LevelsModalService } from '@map/core/services/levels-modal.service';
import { IconComponent } from '@map/ui/icon/icon.component';

/**
 * The feedback every action that pays XP gets: a small "+25 XP · Photo posted" pill,
 * and a bigger card when that action crossed a level. Both read the server's answer
 * (UserDataService.applyXpResult), so what pops up is what was really granted.
 */
@Component({
  selector: 'app-xp-toast',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (userData.levelUpToast(); as level) {
      <button type="button" class="lvl" (click)="levels.open()" aria-live="polite">
        <span class="lvl__icon"><app-icon [name]="level.icon" [size]="22" [stroke]="2" /></span>
        <span class="lvl__text">
          <span class="lvl__kicker">Level up</span>
          <span class="lvl__name">You're a {{ level.name }}</span>
          <span class="lvl__perk">{{ level.perk }}</span>
        </span>
      </button>
    } @else if (userData.xpToast()) {
      @let t = userData.xpToast()!;
      <div class="xp" role="status">
        <span class="xp__gain"><app-icon name="sparkles" [size]="13" [stroke]="2.2" /> +{{ t.gained }} XP</span>
        <span class="xp__reason">{{ t.reason }}</span>
      </div>
    }
  `,
  styles: [`
    :host {
      position: fixed; left: 50%; transform: translateX(-50%);
      bottom: calc(var(--map-bottom-inset, 0px) + 18px + env(safe-area-inset-bottom));
      z-index: 9000; display: flex; justify-content: center; pointer-events: none;
      width: max-content; max-width: calc(100vw - 24px);
    }
    .xp, .lvl { pointer-events: auto; animation: pop 0.22s cubic-bezier(.2,.9,.3,1.2); }
    @keyframes pop { from { opacity: 0; transform: translateY(10px) scale(0.94); } to { opacity: 1; transform: none; } }
    .xp {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 7px 14px 7px 8px; border-radius: 999px;
      background: var(--color-charcoal); color: #fff;
      box-shadow: 0 6px 22px rgba(0,0,0,0.22); font-size: 13px; white-space: nowrap;
    }
    .xp__gain {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 8px; border-radius: 999px;
      background: var(--color-primary); color: var(--color-charcoal); font-weight: 800; font-size: 12px;
    }
    .xp__reason { font-weight: 500; overflow: hidden; text-overflow: ellipsis; }
    .lvl {
      display: flex; align-items: center; gap: 12px; text-align: left;
      padding: 12px 18px 12px 12px; border: none; border-radius: 18px; cursor: pointer;
      background: var(--color-charcoal); color: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.28);
      font: inherit;
    }
    .lvl__icon {
      display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
      background: var(--color-primary); color: var(--color-charcoal); flex-shrink: 0;
      box-shadow: 0 0 0 4px rgba(244, 169, 34, 0.25);
    }
    .lvl__text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .lvl__kicker { font-size: 10.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-primary); }
    .lvl__name { font-size: 15px; font-weight: 700; }
    .lvl__perk { font-size: 12px; color: rgba(255,255,255,0.72); }
  `],
})
export class XpToastComponent {
  readonly userData = inject(UserDataService);
  readonly levels = inject(LevelsModalService);
}
