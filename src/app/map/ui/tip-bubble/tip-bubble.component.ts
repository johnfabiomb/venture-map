// Used by map-shell, location-detail, place-community and spot-page. Holds no state: the page asks TipsService
// whether a tip is due and whether the visitor already dismissed it (stored in this browser), and
// wires `acted` / `dismissed` itself.
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent, IconName } from '@map/ui/icon/icon.component';

/**
 * A friendly hint in the flow of the page, next to what it is about (`arrow` points at it).
 * Dumb: the page decides when it shows (TipsService) and what its button does.
 */
@Component({
  selector: 'app-tip-bubble',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', '[class]': '"tip tip--" + arrow() + " tip--" + arrowSide()' },
  template: `
    <span class="tip__icon"><app-icon [name]="icon()" [size]="16" /></span>
    <span class="tip__text">{{ text() }}</span>
    @if (action()) {
      <button type="button" class="tip__action" (click)="acted.emit()">{{ action() }}</button>
    }
    <button type="button" class="tip__close" aria-label="Got it" (click)="dismissed.emit()">
      <app-icon name="close" [size]="13" [stroke]="2.6" />
    </button>
  `,
  styles: [`
    :host {
      position: relative; display: flex; align-items: center; gap: 8px;
      padding: 9px 8px 9px 10px; border-radius: var(--radius-xl);
      background: var(--color-charcoal); color: #fff;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
      font-size: 13px; line-height: 1.35;
      animation: tipIn 0.22s ease-out;
    }
    :host.tip--up::before, :host.tip--down::before {
      content: ''; position: absolute; border: 7px solid transparent;
    }
    :host.tip--end::before { right: var(--tip-arrow-offset, 22px); }
    :host.tip--start::before { left: var(--tip-arrow-offset, 22px); }
    :host.tip--up::before { bottom: 100%; border-bottom-color: var(--color-charcoal); }
    :host.tip--down::before { top: 100%; border-top-color: var(--color-charcoal); }
    .tip__icon { display: inline-flex; flex-shrink: 0; color: var(--color-primary); }
    .tip__text { flex: 1; min-width: 0; }
    .tip__action {
      flex-shrink: 0; min-height: 32px; padding: 0 12px; border: none; border-radius: 999px;
      background: var(--color-primary); color: var(--color-charcoal); font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer;
    }
    .tip__close {
      flex-shrink: 0; display: grid; place-items: center; width: 28px; height: 28px; border: none; border-radius: 50%;
      background: rgba(255, 255, 255, 0.12); color: #fff; cursor: pointer;
    }
    @keyframes tipIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
  `],
})
export class TipBubbleComponent {
  readonly text = input.required<string>();
  readonly icon = input<IconName>('sparkles');
  readonly action = input<string | null>(null);
  readonly arrow = input<'up' | 'down' | 'none'>('none');
  /** Which end the arrow sits at; `--tip-arrow-offset` on the host moves it over its target. */
  readonly arrowSide = input<'start' | 'end'>('end');

  readonly acted = output<void>();
  readonly dismissed = output<void>();
}
