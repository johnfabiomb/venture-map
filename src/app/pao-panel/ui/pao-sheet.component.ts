import { ChangeDetectionStrategy, Component, ElementRef, effect, input, output, viewChild } from '@angular/core';
import { PaoIconComponent } from './pao-icon.component';

/**
 * A panel that rises from the bottom of the screen on a phone and sits in the middle on a
 * computer, over a dimmed page. `variant="full"` fills the whole screen on a dark ground (the
 * capture viewer).
 *
 * It is a native <dialog> opened with showModal(), so the browser already does what is easy to get
 * wrong by hand: focus stays inside, Escape closes, the page behind cannot be tapped, focus goes
 * back to the button that opened it. It is CONTROLLED: the parent owns `open` and must set it to
 * false in `(closed)`, which fires for every way out (the close button, a tap outside, Escape).
 * Put content that should only exist while open inside an `@if` in the parent.
 */
@Component({
  selector: 'app-pao-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PaoIconComponent],
  template: `
    <dialog #dlg class="sheet" [class.sheet--full]="variant() === 'full'" [attr.aria-label]="title()"
            (click)="onBackdrop($event)" (close)="closed.emit()">
      <div class="panel">
        <header class="bar">
          <div class="bar__text">
            <h2 class="bar__title">{{ title() }}</h2>
            @if (subtitle()) { <span class="bar__sub">{{ subtitle() }}</span> }
          </div>
          <button type="button" class="bar__close" aria-label="Cerrar" (click)="close()">
            <app-pao-icon name="x" [size]="22" />
          </button>
        </header>
        <div class="body"><ng-content /></div>
      </div>
    </dialog>
  `,
  styles: [`
    :host { display: contents; }

    /* The dialog is the whole screen and invisible: the part the panel does not cover is what a tap outside lands on. */
    dialog.sheet {
      position: fixed; inset: 0; margin: 0; padding: 0; border: 0;
      width: 100%; height: 100%; max-width: none; max-height: none;
      background: transparent; color: var(--color-text-base);
      font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif;
    }
    dialog.sheet[open] { display: flex; align-items: flex-end; justify-content: center; }
    dialog.sheet::backdrop { background: rgba(17, 24, 39, 0.55); }

    .panel {
      display: flex; flex-direction: column; width: 100%; max-height: min(90dvh, 760px);
      background: var(--color-bg); border-radius: 18px 18px 0 0; box-shadow: var(--shadow-panel);
      padding-bottom: env(safe-area-inset-bottom, 0px);
      animation: rise 0.22s ease-out;
    }
    @keyframes rise { from { transform: translateY(24px); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .panel { animation: none; } }

    .bar { display: flex; align-items: center; gap: 8px; padding: 6px 6px 2px 18px; flex: none; }
    .bar__text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .bar__title { margin: 0; font-size: 17px; font-weight: 700; line-height: 1.3; color: inherit; }
    .bar__sub { font-size: 12.5px; color: var(--color-text-muted); }
    .bar__close {
      width: 44px; height: 44px; flex: none; display: inline-flex; align-items: center; justify-content: center;
      border: 0; border-radius: 50%; background: none; color: inherit; cursor: pointer;
    }
    .bar__close:hover { background: var(--color-bg-muted); }

    .body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px 18px 18px; }

    /* Full screen, dark: the capture viewer. */
    dialog.sheet--full[open] { align-items: stretch; }
    .sheet--full .panel { max-height: none; height: 100%; border-radius: 0; background: var(--color-charcoal); color: #fff; }
    .sheet--full .bar { padding-top: calc(6px + env(safe-area-inset-top, 0px)); }
    .sheet--full .bar__sub { color: rgba(255, 255, 255, 0.7); }
    .sheet--full .bar__close:hover { background: rgba(255, 255, 255, 0.12); }
    .sheet--full .body { padding: 0; overflow: hidden; display: flex; flex-direction: column; }

    @media (min-width: 720px) {
      dialog.sheet:not(.sheet--full)[open] { align-items: center; }
      dialog.sheet:not(.sheet--full) .panel { width: 480px; border-radius: var(--radius-xl); max-height: 86dvh; }
    }
  `],
})
export class PaoSheetComponent {
  readonly open = input.required<boolean>();
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly variant = input<'sheet' | 'full'>('sheet');
  /** Fires however the sheet was closed. The parent answers by setting `open` to false. */
  readonly closed = output<void>();

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dlg');

  constructor() {
    effect(() => {
      const el = this.dialog()?.nativeElement;
      if (!el) return;
      if (this.open()) { if (!el.open) el.showModal(); }
      else if (el.open) el.close();
    });
  }

  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
