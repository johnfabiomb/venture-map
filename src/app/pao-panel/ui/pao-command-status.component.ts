import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PaoCommand } from '../pao-panel.models';

function describe(c: PaoCommand): string {
  switch (c.kind) {
    case 'comment_approve': return `Publicar opción ${String(c.payload['option'] ?? '')}`.trim();
    case 'comment_force': return 'Publicar de todas formas';
    case 'comment_skip': return 'No responder';
    case 'comment_self': return 'Lo respondo yo';
    case 'comment_reopen': return 'Volver a la lista';
    case 'comment_edit': return 'Guardar cambios';
    case 'refresh': return 'Actualizar';
    case 'job_pause': return 'Pausar';
    case 'job_resume': return 'Reanudar';
    case 'job_run': return 'Correr ahora';
    case 'idea_feedback': return 'Tu opinión';
    case 'stop_all': return 'Parar todo';
    case 'resume_all': return 'Reanudar todo';
    case 'chat_new': return 'Nuevo chat';
    case 'order': return 'Orden';
    default: return 'Mensaje';
  }
}

const LABELS = { new: 'En cola', done: 'Hecho', failed: 'Falló' } as const;

/** A reply goes out as soon as the Mac takes it, so while it waits the honest word is not "en cola". */
function statusLabel(c: PaoCommand): string {
  if (c.status === 'new' && (c.kind === 'comment_approve' || c.kind === 'comment_force')) return 'Publicando';
  return LABELS[c.status];
}

/**
 * The live "En cola / Hecho / Falló" line a card shows after a button is pressed. It only
 * renders; the parent passes the newest command for that card (PaoPanelService.latestCommand).
 */
@Component({
  selector: 'app-pao-command-status',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (command(); as c) {
      <div class="cs" [class.cs--new]="c.status === 'new'" [class.cs--done]="c.status === 'done'"
           [class.cs--failed]="c.status === 'failed'" role="status">
        <span class="cs__dot"></span>
        <span class="cs__text">
          <strong>{{ what() }}: {{ label() }}</strong>
          @if (c.result) { <span class="cs__result">{{ c.result }}</span> }
        </span>
      </div>
    }
  `,
  styles: [`
    .cs {
      display: flex; align-items: flex-start; gap: 8px;
      padding: 8px 10px; border-radius: var(--radius-md); font-size: 13px; line-height: 1.35;
      border: 1px solid transparent;
    }
    .cs__dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 5px; flex: none; background: currentColor; }
    .cs__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
    .cs__result { font-weight: 400; opacity: 0.9; }
    .cs--new { color: var(--color-warning); background: var(--color-warning-bg); border-color: var(--color-warning-border); }
    .cs--new .cs__dot { animation: cs-pulse 1.4s ease-in-out infinite; }
    .cs--done { color: var(--color-success); background: var(--color-success-bg); border-color: var(--color-success-border); }
    .cs--failed { color: var(--color-danger-dark); background: var(--color-danger-bg); border-color: var(--color-danger-border); }
    @keyframes cs-pulse { 50% { opacity: 0.3; } }
    @media (prefers-reduced-motion: reduce) { .cs--new .cs__dot { animation: none; } }
  `],
})
export class PaoCommandStatusComponent {
  readonly command = input<PaoCommand | undefined>();
  protected readonly what = computed(() => { const c = this.command(); return c ? describe(c) : ''; });
  protected readonly label = computed(() => { const c = this.command(); return c ? statusLabel(c) : ''; });
}
