// Centred dialog card on a dark backdrop (z-index 9999) with an optional close button. Used by map-root
// (profile card), edit-profile-modal, levels-modal, me-page (sign-out notice) and the groups screens; the
// booking platform has its own modal (booking/ui/modal). Content is projected; a tap on the backdrop or the
// close button only emits closeRequested, the parent decides whether to close. No data.
// A real dialog for keyboards and screen readers: role="dialog", aria-modal, a name (`label`), Escape asks to close, focus moves
// into the card on open and back to where it was on close. The backdrop is moved to <body> (appOnTop), so a dialog opened inside
// the map panel is not under the tab bar.
import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { OnTopDirective } from '@map/ui/on-top/on-top.directive';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [OnTopDirective],
  template: `
    <div class="am-backdrop" appOnTop (click)="close()">
      <div #card class="am-card" role="dialog" aria-modal="true" [attr.aria-label]="label || null" tabindex="-1"
        [style.maxWidth]="maxWidth" (click)="$event.stopPropagation()">
        @if (showClose) {
          <button class="am-close" (click)="close()" aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2.5" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        }
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .am-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      padding: 20px;
      animation: amFade 0.2s ease;
    }

    .am-card {
      outline: none;
      background: var(--color-bg);
      border-radius: 22px;
      padding: 28px 24px 24px;
      width: 100%;
      max-height: 90dvh;
      overflow-y: auto;
      position: relative;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 4px 16px rgba(0, 0, 0, 0.1);
      animation: amSlide 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .am-close {
      position: absolute;
      top: 14px;
      right: 14px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      color: var(--color-text-muted);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background var(--transition);
      &:hover { background: var(--color-bg-muted); }
    }

    @keyframes amFade {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    @keyframes amSlide {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0)    scale(1); }
    }
  `],
})
export class AppModalComponent implements AfterViewInit, OnDestroy {
  @Input() maxWidth = '380px';
  @Input() showClose = true;
  /** What a screen reader announces for the dialog ("Edit profile"). */
  @Input() label = '';
  @Output() closeRequested = new EventEmitter<void>();
  @ViewChild('card') private card?: ElementRef<HTMLElement>;
  private returnFocus: HTMLElement | null = null;

  ngAfterViewInit(): void {
    if (typeof document === 'undefined') return;
    this.returnFocus = document.activeElement as HTMLElement | null;
    this.card?.nativeElement.focus({ preventScroll: true });
  }

  ngOnDestroy(): void {
    this.returnFocus?.focus?.({ preventScroll: true });
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.closeRequested.emit();
  }
}
