// Shared bottom sheet (title, projected choices, Cancel). Used by location-detail ("Been to ...?",
// "Open in Google Maps") and together-sheet. Holds no data: the caller owns what is open and
// what each choice does. appOnTop moves it to <body> so the tab bar never covers Cancel.
import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { OnTopDirective } from '@map/ui/on-top/on-top.directive';

/**
 * A sheet that slides up from the bottom of the screen with a title and a few choices
 * (projected by the caller, which styles its own items), and Cancel. A tap outside,
 * Cancel or Escape closes it.
 */
@Component({
  selector: 'app-action-sheet',
  standalone: true,
  imports: [OnTopDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="as" appOnTop (click)="closed.emit()">
      <div class="as__sheet" (click)="$event.stopPropagation()" role="dialog" aria-modal="true" [attr.aria-label]="heading()">
        <p class="as__title">{{ heading() }}</p>
        @if (subtitle()) { <p class="as__sub">{{ subtitle() }}</p> }
        <div class="as__items"><ng-content /></div>
        <button type="button" class="as__cancel" (click)="closed.emit()">Cancel</button>
      </div>
    </div>
  `,
  styles: [`
    .as { position: fixed; inset: 0; z-index: 9600; background: rgba(0,0,0,0.4); display: flex; align-items: flex-end; justify-content: center; }
    .as__sheet {
      width: 100%; max-width: 440px; max-height: 85vh; overflow-y: auto; box-sizing: border-box;
      background: #fff; border-radius: 18px 18px 0 0;
      padding: 16px 14px calc(10px + env(safe-area-inset-bottom)); display: flex; flex-direction: column;
      animation: asUp 0.18s ease;
    }
    @keyframes asUp { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
    .as__title { margin: 0 4px; font-size: 16px; font-weight: 700; color: var(--color-text-base); letter-spacing: -0.01em; }
    .as__sub { margin: 3px 4px 0; font-size: 13px; color: var(--color-text-muted); }
    .as__items { display: flex; flex-direction: column; gap: 6px; margin-top: 12px; }
    .as__cancel {
      margin-top: 6px; min-height: 46px; border: none; background: none; border-radius: 12px;
      font: inherit; font-size: 14px; font-weight: 500; color: var(--color-text-muted); cursor: pointer;
    }
  `],
})
export class ActionSheetComponent {
  readonly heading = input.required<string>();
  readonly subtitle = input('');

  readonly closed = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closed.emit(); }
}
