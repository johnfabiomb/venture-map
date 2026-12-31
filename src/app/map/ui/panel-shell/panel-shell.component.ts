// The frame of every side-panel screen (saved places, trip, me, notifications, add-spot, spot page,
// provider / experience / group pages ...): a header with a drag handle, a Back arrow, the title
// and an X to the map, then the scrolling body. The parent handles the drag-to-close gestures
// through the drag* / bodyDrag* outputs. Touches no data. The body remembers its scroll per URL
// (see the constructor).
import { AfterViewInit, afterNextRender, Component, DestroyRef, ElementRef, Injector, Input, Output, EventEmitter, ViewChild, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-panel-shell',
  standalone: true,
  imports: [],
  templateUrl: './panel-shell.component.html',
  styleUrl: './panel-shell.component.scss',
})
export class PanelShellComponent implements AfterViewInit {
  @Input() title = '';

  @Output() closeRequested = new EventEmitter<void>();
  @Output() dragStart      = new EventEmitter<TouchEvent>();
  @Output() dragMove       = new EventEmitter<TouchEvent>();
  @Output() dragEnd        = new EventEmitter<TouchEvent>();

  /** Fired only when user pulls down on content that is already scrolled to the top. */
  @Output() bodyDragStart = new EventEmitter<number>();
  @Output() bodyDragMove  = new EventEmitter<TouchEvent>();
  @Output() bodyDragEnd   = new EventEmitter<TouchEvent>();

  @ViewChild('panelBody') private panelBody!: ElementRef<HTMLDivElement>;

  private readonly scrollCache = new Map<string, number>();
  private isPopstate = false;
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  readonly router = inject(Router);

  // Scroll memory: the scroll position is saved per URL when a navigation starts, and put back after
  // a back/forward (popstate); any other navigation lands at the top. The cache lives in this
  // instance, so it only helps a shell that stays alive across the navigation.
  constructor() {
    this.router.events
      .pipe(filter(e => e instanceof NavigationStart), takeUntilDestroyed(this.destroyRef))
      .subscribe((e: NavigationStart) => {
        this.isPopstate = e.navigationTrigger === 'popstate';
        this.scrollCache.set(this.router.url, this.panelBody?.nativeElement?.scrollTop ?? 0);
      });

    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        afterNextRender(() => {
          const target = this.isPopstate ? (this.scrollCache.get(this.router.url) ?? 0) : 0;
          this.panelBody?.nativeElement?.scrollTo({ top: target, behavior: 'instant' });
        }, { injector: this.injector });
      });
  }

  ngAfterViewInit(): void {
    const body = this.panelBody.nativeElement;
    let touchStartY = 0;
    let startScrollTop = 0;
    let isIntercepting = false;

    const onStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      startScrollTop = body.scrollTop;
      isIntercepting = false;
    };

    const onMove = (e: TouchEvent) => {
      const dy = e.touches[0].clientY - touchStartY;

      // Only intercept a downward pull when the content was ALREADY at the top
      // when the touch started. If the user started scrolling from further down
      // and reached the top mid-gesture, let the native scroll finish — do not
      // hijack into a panel drag.
      if (dy > 0 && startScrollTop <= 0 && body.scrollTop <= 0) {
        e.preventDefault();
        if (!isIntercepting) {
          isIntercepting = true;
          this.bodyDragStart.emit(e.touches[0].clientY);
        }
        this.bodyDragMove.emit(e);
      }
    };

    const onEnd = (e: TouchEvent) => {
      if (isIntercepting) {
        isIntercepting = false;
        this.bodyDragEnd.emit(e);
      }
    };

    body.addEventListener('touchstart', onStart, { passive: true });
    body.addEventListener('touchmove', onMove, { passive: false });
    body.addEventListener('touchend', onEnd, { passive: true });

    this.destroyRef.onDestroy(() => {
      body.removeEventListener('touchstart', onStart);
      body.removeEventListener('touchmove', onMove);
      body.removeEventListener('touchend', onEnd);
    });
  }
}
