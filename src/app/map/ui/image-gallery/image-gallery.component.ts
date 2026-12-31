// Photo carousel of a place (location-detail) and of provider / experience pages: a stack of cards
// that auto-advances, swipes and taps, with dots and a full-screen lightbox (zoom, swipe, double
// tap). Input is a list of image URLs plus an optional "Photo by ..." credit per index (the
// explorers' photos of a place). Reads no database; the parent decides which photos come in.
import { Component, Input, OnDestroy, HostListener, ViewChild, TemplateRef, ApplicationRef, EmbeddedViewRef, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';

// Time between automatic slides, and how long auto-play stays paused after the visitor touches it.
const AUTO_MS = 2500;
const RESUME_MS = 5000;

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-gallery.component.html',
  styleUrl: './image-gallery.component.scss'
})
export class ImageGalleryComponent implements OnDestroy {
  @Input() set src(value: string[]) {
    const next = value ?? [];
    // galleryImages returns [loc.img] — a new array reference every CD cycle for single-image
    // locations. Skip the reset when URLs haven't actually changed so loadedImgs isn't wiped.
    if (next.length === this.images.length && next.every((u, i) => u === this.images[i])) return;

    // Explorers' gallery photos arrive after the place's own: added at the end, the carousel
    // carries on where it is instead of jumping back to the first photo.
    const extends_ = this.images.length > 0 && next.length > this.images.length && this.images.every((u, i) => u === next[i]);
    this.images = next;
    if (!extends_) {
      this.active = 0;
      this.loadedImgs.clear();
    }

    // setInterval and Image probing are browser-only — in SSR they prevent app stabilization.
    if (!isPlatformBrowser(this.platformId)) return;

    this.restartAuto();

    // (load) does not fire for cached images — probe each URL after current frame
    const toCheck = [...new Set(this.images)];
    setTimeout(() => {
      toCheck.forEach(url => {
        const probe = new Image();
        probe.src = url;
        if (probe.complete && probe.naturalWidth > 0) {
          this.markLoaded(url);
        }
      });
    }, 0);
  }

  /** Who took each photo, by index (null for the place's own photos): "Photo by Maria". */
  @Input() credits: (string | null)[] = [];
  /** What the photos show (the place, spot or partner name): screen readers hear "Name, photo 2 of 5". */
  @Input() label = '';

  /** The alt text of photo i ("" without a label, so screen readers skip it rather than read the file name). */
  altFor(i: number): string {
    if (!this.label) return '';
    return this.images.length > 1 ? `${this.label}, photo ${i + 1} of ${this.images.length}` : this.label;
  }

  images: string[] = [];
  active = 0;
  loadedImgs = new Set<string>();

  markLoaded(img: string): void { this.loadedImgs.add(img); }
  isLoaded(img: string): boolean { return this.loadedImgs.has(img); }

  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private resumeTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartX = 0;

  // ── Auto-play ─────────────────────────────────────────────

  private restartAuto(): void {
    this.clearTimers();
    if (this.images.length > 1) {
      this.autoTimer = setInterval(() => {
        this.active = (this.active + 1) % this.images.length;
      }, AUTO_MS);
    }
  }

  private pauseAndResume(): void {
    this.clearTimers();
    this.resumeTimer = setTimeout(() => this.restartAuto(), RESUME_MS);
  }

  private clearTimers(): void {
    if (this.autoTimer)   { clearInterval(this.autoTimer);  this.autoTimer  = null; }
    if (this.resumeTimer) { clearTimeout(this.resumeTimer); this.resumeTimer = null; }
  }

  ngOnDestroy(): void {
    this.clearTimers();
    this.destroyLightboxView();
  }

  // ── Navigation ────────────────────────────────────────────

  next(): void {
    if (!this.canNavigate) return;
    this.active = (this.active + 1) % this.images.length;
    this.pauseAndResume();
  }

  prev(): void {
    if (!this.canNavigate) return;
    this.active = (this.active - 1 + this.images.length) % this.images.length;
    this.pauseAndResume();
  }

  goTo(index: number): void {
    if (index === this.active) {
      this.openLightbox(index);
      return;
    }
    if (!this.canNavigate) return;
    this.active = index;
    this.pauseAndResume();
  }

  // ── Lightbox — rendered in document.body to escape iOS overflow clipping ──

  @ViewChild('lightboxTpl') private lightboxTpl!: TemplateRef<any>;
  private appRef    = inject(ApplicationRef);
  private document  = inject(DOCUMENT);
  private platformId = inject(PLATFORM_ID);
  private lightboxViewRef: EmbeddedViewRef<any> | null = null;

  lightboxIndex = 0;
  lightboxScale = 1;
  private lbTouchStartX = 0;
  private lbLastTap = 0;

  get lightboxOpen(): boolean { return this.lightboxViewRef !== null; }

  openLightbox(index: number): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.lightboxIndex = index;
    this.lightboxScale = 1;
    this.destroyLightboxView();
    const viewRef = this.lightboxTpl.createEmbeddedView({});
    this.appRef.attachView(viewRef);
    viewRef.rootNodes.forEach((n: Node) => this.document.body.appendChild(n));
    this.lightboxViewRef = viewRef;
  }

  closeLightbox(): void {
    this.lightboxScale = 1;
    this.destroyLightboxView();
  }

  private destroyLightboxView(): void {
    if (!this.lightboxViewRef) return;
    this.lightboxViewRef.rootNodes.forEach((n: Node) => {
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    this.appRef.detachView(this.lightboxViewRef);
    this.lightboxViewRef.destroy();
    this.lightboxViewRef = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.lightboxOpen) this.closeLightbox();
  }

  zoomIn(): void {
    this.lightboxScale = Math.min(+(this.lightboxScale * 1.5).toFixed(2), 4);
  }

  zoomOut(): void {
    this.lightboxScale = Math.max(+(this.lightboxScale / 1.5).toFixed(2), 1);
  }

  lightboxPrev(): void {
    this.lightboxIndex = (this.lightboxIndex - 1 + this.images.length) % this.images.length;
    this.lightboxScale = 1;
  }

  lightboxNext(): void {
    this.lightboxIndex = (this.lightboxIndex + 1) % this.images.length;
    this.lightboxScale = 1;
  }

  onLightboxTouchStart(e: TouchEvent): void {
    this.lbTouchStartX = e.touches[0].clientX;
  }

  // Under 10 px of movement is a tap: two taps within 300 ms toggle 2x zoom. A swipe of more than
  // 40 px changes photo, but only while not zoomed in (a zoomed photo is for looking).
  onLightboxTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.lbTouchStartX;
    const now = Date.now();
    if (Math.abs(dx) < 10) {
      if (now - this.lbLastTap < 300) {
        this.lightboxScale = this.lightboxScale > 1 ? 1 : 2;
        this.lbLastTap = 0;
        return;
      }
      this.lbLastTap = now;
    } else if (this.lightboxScale === 1 && Math.abs(dx) > 40) {
      dx < 0 ? this.lightboxNext() : this.lightboxPrev();
    }
  }

  // ── Touch ─────────────────────────────────────────────────

  onTouchStart(e: TouchEvent): void {
    this.touchStartX = e.touches[0].clientX;
    this.clearTimers();
  }

  onTouchEnd(e: TouchEvent): void {
    const delta = e.changedTouches[0].clientX - this.touchStartX;
    if (this.canNavigate && Math.abs(delta) > 40) {
      delta < 0 ? this.next() : this.prev();
    } else {
      this.pauseAndResume();
    }
  }

  // ── Helpers ───────────────────────────────────────────────

  // One photo is drawn three times so the card stack still looks like a stack.
  get stackImages(): string[] {
    return this.images.length === 1
      ? [this.images[0], this.images[0], this.images[0]]
      : this.images;
  }

  /** The credit of a card in the stack (a single photo is shown three times). */
  creditAt(index: number): string | null {
    return this.credits[this.images.length === 1 ? 0 : index] ?? null;
  }

  get canNavigate(): boolean {
    return this.images.length > 1;
  }

  // Signed distance of a card from the active one, the short way round the loop (written to
  // data-offset, which the stylesheet uses to place each card).
  circularOffset(index: number): number {
    const n = this.stackImages.length;
    let d = index - this.active;
    if (d > Math.floor(n / 2)) d -= n;
    if (d < -Math.floor(n / 2)) d += n;
    return d;
  }
}
