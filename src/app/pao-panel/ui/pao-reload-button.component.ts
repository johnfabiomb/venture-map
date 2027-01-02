import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { PaoPanelService, ReloadTarget } from '../pao-panel.service';
import { PaoIconComponent } from './pao-icon.component';

const LABELS: Record<ReloadTarget, string> = {
  comments: 'Buscar comentarios nuevos',
  daily: 'Actualizar números e ideas',
  state: 'Actualizar ahora',
};

/**
 * The reload icon in a screen's header. It asks the Mac for fresh data (PaoPanelService.reload),
 * spins until the Mac answers, and the service shows the Mac's own result as a toast. The spinner
 * belongs to the service, so it keeps turning if the person changes screen while waiting.
 */
@Component({
  selector: 'app-pao-reload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoIconComponent],
  template: `
    <button type="button" class="rl" [disabled]="disabled()" [attr.aria-busy]="busy()"
            [attr.aria-label]="label()" [title]="label()" (click)="panel.reload(target())">
      @if (busy()) { <span class="rl__spin" aria-hidden="true"></span> } @else { <app-pao-icon name="refresh" [size]="20" /> }
    </button>
  `,
  styles: [`
    :host { display: inline-flex; flex: none; }
    .rl {
      width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
      border: 1.5px solid var(--color-border); border-radius: 50%; background: var(--color-bg);
      color: var(--color-text-secondary); cursor: pointer; transition: var(--transition);
    }
    .rl:hover:not(:disabled) { border-color: var(--color-text-light); color: var(--color-text-base); }
    .rl:disabled { opacity: 0.55; cursor: default; }
    .rl__spin {
      width: 20px; height: 20px; border: 2.5px solid var(--color-border); border-top-color: var(--color-primary);
      border-radius: 50%; animation: rl-spin 0.7s linear infinite;
    }
    @keyframes rl-spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .rl__spin { animation-duration: 2s; } }
  `],
})
export class PaoReloadButtonComponent {
  protected readonly panel = inject(PaoPanelService);

  readonly target = input.required<ReloadTarget>();

  protected readonly busy = computed(() => this.panel.isReloading(this.target()));
  /** Running a job while everything is stopped would be refused, so the button says so instead. */
  protected readonly stopped = computed(() => this.target() !== 'state' && this.panel.stopAll());
  protected readonly disabled = computed(() => this.busy() || this.stopped());
  protected readonly label = computed(() => this.stopped() ? 'Todo está parado' : LABELS[this.target()]);
}
