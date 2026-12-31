// Used by action-sheet, photo-viewer and post-menu. Browser only (the server render leaves the
// element in place); touches no data.
import { Directive, ElementRef, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/**
 * Moves a full-screen layer (a sheet, the photo viewer) to the end of <body>. Inside the
 * map's side panel it stays in the panel's stacking layer (z-index 300), under the tab bar
 * (400), whatever its own z-index: the tab bar covered Cancel and the bottom of the photo.
 * Bindings and styles keep working; the element is removed with the component.
 */
@Directive({ selector: '[appOnTop]', standalone: true })
export class OnTopDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    if (isPlatformBrowser(inject(PLATFORM_ID))) inject(DOCUMENT).body.appendChild(this.el);
  }

  ngOnDestroy(): void {
    this.el.remove();
  }
}
