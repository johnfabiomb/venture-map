import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { dayTime, toMs } from '../pao-panel.format';
import { PaoPendingComment, PaoShot } from '../pao-panel.models';
import { PaoPanelService } from '../pao-panel.service';
import { PaoIconComponent } from './pao-icon.component';
import { PaoSheetComponent } from './pao-sheet.component';

const ZOOMS = [1, 1.6, 2.4, 3.5] as const;

/**
 * The evidence behind a comment: a screenshot of its thread as read in Business Suite, full
 * screen on a dark ground. It is read only when someone opens it (the captures are large), shows
 * a spinner while it loads and "No se pudo cargar" with a retry if it cannot.
 *
 * The picture fits the width and scrolls. Pinching zooms natively on a phone (the page allows it);
 * the + and - buttons zoom it in steps on a computer.
 */
@Component({
  selector: 'app-pao-shot-viewer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoSheetComponent, PaoIconComponent],
  template: `
    <app-pao-sheet [open]="comment() !== null" variant="full" title="Captura del comentario"
                   [subtitle]="taken()" (closed)="closed.emit()">
      @if (comment()) {
        @if (shot(); as s) {
          <div class="tools">
            <button type="button" class="tool" aria-label="Alejar" [disabled]="level() === 0" (click)="zoom(-1)">
              <app-pao-icon name="minus" [size]="20" />
            </button>
            <span class="tools__level" aria-live="polite">{{ percent() }}%</span>
            <button type="button" class="tool" aria-label="Acercar" [disabled]="level() === last" (click)="zoom(1)">
              <app-pao-icon name="plus" [size]="20" />
            </button>
          </div>
          <div class="scroll">
            <img class="shot" [src]="s.image" alt="Captura del hilo del comentario" [style.width.%]="percent()" />
          </div>
        } @else if (failed()) {
          <div class="state" role="alert">
            <strong>No se pudo cargar</strong>
            <p>Revisa tu conexión e inténtalo de nuevo.</p>
            <button type="button" class="btn btn--primary" (click)="load()">Reintentar</button>
          </div>
        } @else {
          <div class="state" role="status"><span class="spin" aria-hidden="true"></span><p>Cargando la captura…</p></div>
        }
      }
    </app-pao-sheet>
  `,
  styles: [`
    :host { display: contents; }
    .tools { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 4px 0 8px; flex: none; }
    .tools__level { min-width: 48px; text-align: center; font-size: 13px; color: rgba(255, 255, 255, 0.75); font-variant-numeric: tabular-nums; }
    .tool {
      width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
      border: 1.5px solid rgba(255, 255, 255, 0.25); border-radius: 50%; background: none; color: #fff; cursor: pointer;
    }
    .tool:disabled { opacity: 0.35; cursor: default; }

    /* pan and pinch are left to the browser */
    .scroll { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; touch-action: pan-x pan-y pinch-zoom; -webkit-overflow-scrolling: touch; }
    .shot { display: block; max-width: none; height: auto; margin: 0 auto; background: #fff; }

    .state { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 24px; text-align: center; color: #fff; }
    .state p { margin: 0; color: rgba(255, 255, 255, 0.75); }
    .spin { width: 32px; height: 32px; border: 3px solid rgba(255, 255, 255, 0.25); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 0.7s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spin { animation-duration: 2s; } }
  `],
})
export class PaoShotViewerComponent {
  private readonly panel = inject(PaoPanelService);

  /** The comment whose capture to show; null keeps the viewer closed. */
  readonly comment = input<PaoPendingComment | null>(null);
  readonly closed = output<void>();

  protected readonly shot = signal<PaoShot | null>(null);
  protected readonly failed = signal(false);
  protected readonly level = signal(0);
  protected readonly last = ZOOMS.length - 1;
  protected readonly percent = computed(() => Math.round(ZOOMS[this.level()] * 100));

  protected readonly taken = computed(() => {
    const at = toMs(this.shot()?.taken_at ?? this.comment()?.shot_at);
    return at === null ? '' : `Tomada ${dayTime(at, this.panel.now())}`;
  });

  private seq = 0;

  constructor() {
    // Opening a different comment starts over; closing forgets the picture so memory is released.
    effect(() => {
      const c = this.comment();
      untracked(() => {
        this.level.set(0);
        this.shot.set(null);
        this.failed.set(false);
        if (c) void this.load();
      });
    });
  }

  protected async load(): Promise<void> {
    const c = this.comment();
    if (!c) return;
    const seq = ++this.seq;
    this.failed.set(false);
    const shot = await this.panel.loadShot(c.id, c.shot_at ?? null);
    if (seq !== this.seq) return;
    if (shot) this.shot.set(shot);
    else this.failed.set(true);
  }

  protected zoom(step: 1 | -1): void {
    this.level.update(l => Math.min(this.last, Math.max(0, l + step)));
  }
}
