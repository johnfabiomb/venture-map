import { ChangeDetectionStrategy, Component, booleanAttribute, computed, inject, input, output } from '@angular/core';
import { PaoHealthItem } from '../pao-panel.models';
import { PaoPanelService } from '../pao-panel.service';

const SUMMARY = {
  ok: 'Todo en orden',
  warn: 'Hay avisos',
  bad: 'Hay problemas',
  unknown: 'Sin datos todavía',
} as const;

/**
 * "Estado": is the Mac there, does Claude answer, is Facebook signed in, has Meta warned us,
 * are jobs failing. One line each, green / amber / red, and a button on every failing line
 * that opens the chat with the problem already written.
 *
 * It sits as a card on Trabajos and, with `flat`, inside the bottom sheet the header's Mac chip
 * opens (the sheet is already the frame, and already titled).
 */
@Component({
  selector: 'app-pao-health-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hc" [class.hc--flat]="flat()" aria-labelledby="hc-title">
      <header class="hc__head">
        @if (!flat()) { <h2 id="hc-title" class="hc__title">Estado</h2> }
        <span class="hc__sum" [attr.id]="flat() ? 'hc-title' : null">
          <span class="dot" [class]="'dot dot--' + panel.healthLevel()"></span>{{ summary() }}
        </span>
      </header>

      <ul class="hc__list">
        @for (item of panel.healthItems(); track item.id) {
          <li class="hc__row" [class.hc__row--stale]="item.stale">
            <span class="dot" [class]="'dot dot--' + item.level"></span>
            <div class="hc__text">
              <strong>{{ item.label }}</strong>
              @if (item.detail) { <span>{{ item.detail }}</span> }
              @if (item.stale) { <em>Dato de antes de que el Mac dejara de responder.</em> }
            </div>
            @if (item.reviewText && item.level !== 'ok') {
              <button type="button" class="btn btn--ghost btn--sm hc__ask" (click)="review(item)">
                Pedirle a Claude que lo revise
              </button>
            }
          </li>
        }
      </ul>
    </section>
  `,
  styleUrl: './pao-health-card.component.scss',
})
export class PaoHealthCardComponent {
  protected readonly panel = inject(PaoPanelService);
  protected readonly summary = computed(() => SUMMARY[this.panel.healthLevel()]);

  /** No card frame and no title: for use inside the bottom sheet. */
  readonly flat = input(false, { transform: booleanAttribute });
  /** The person asked Claude about a failing line: the chat opened, so a sheet around this should close. */
  readonly asked = output<void>();

  protected review(item: PaoHealthItem): void {
    if (!item.reviewText) return;
    this.panel.askClaude(item.reviewText);
    this.asked.emit();
  }
}
