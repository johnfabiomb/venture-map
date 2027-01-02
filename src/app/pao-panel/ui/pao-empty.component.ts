import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PaoIconComponent, PaoIconName } from './pao-icon.component';

/**
 * The three "there is nothing to list" situations, told apart so a screen never says "nada" when
 * the truth is "todavía no sé":
 *  - `loading`: the first read has not finished.
 *  - `waiting`: it finished, but the Mac has never sent anything yet.
 *  - `empty`: the Mac answered and the list really is empty (give it a `title`, a `text` and an `icon`).
 */
@Component({
  selector: 'app-pao-empty',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoIconComponent],
  template: `
    @let g = glyph();
    <div class="empty" [attr.role]="mode() === 'empty' ? null : 'status'">
      @if (mode() === 'loading') {
        <span class="spin" aria-hidden="true"></span>
      } @else if (g) {
        <app-pao-icon [name]="g" [size]="28" />
      }
      <strong>{{ heading() }}</strong>
      @if (body()) { <p>{{ body() }}</p> }
    </div>
  `,
  styles: [`
    :host { display: block; }
    .empty {
      display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center;
      padding: 28px 18px; background: var(--color-bg); border: 1px solid var(--color-border);
      border-radius: var(--radius-xl); color: var(--color-text-muted); font-size: 14px;
    }
    strong { color: var(--color-text-base); font-size: 15px; }
    p { margin: 0; max-width: 34ch; }
    .spin {
      width: 26px; height: 26px; border: 2.5px solid var(--color-border); border-top-color: var(--color-primary);
      border-radius: 50%; animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spin { animation-duration: 2s; } }
  `],
})
export class PaoEmptyComponent {
  readonly mode = input<'loading' | 'waiting' | 'empty'>('empty');
  readonly icon = input<PaoIconName | null>(null);
  readonly title = input('');
  readonly text = input('');

  protected readonly glyph = computed<PaoIconName | null>(() => this.mode() === 'waiting' ? 'clock' : this.icon());
  protected readonly heading = computed(() => {
    switch (this.mode()) {
      case 'loading': return 'Cargando…';
      case 'waiting': return 'Esperando al Mac';
      default: return this.title();
    }
  });
  protected readonly body = computed(() =>
    this.mode() === 'waiting' ? 'Todavía no ha enviado nada. En cuanto lo haga, aparecerá aquí.'
      : this.mode() === 'loading' ? '' : this.text());
}
