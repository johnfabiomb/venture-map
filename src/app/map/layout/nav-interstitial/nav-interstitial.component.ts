import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IconComponent } from '@map/ui/icon/icon.component';

/**
 * The card between Book Now and the provider's site: whatever the caller projects
 * (the coupon to quote) above one button. It never delays the visitor.
 */
@Component({
  selector: 'app-nav-interstitial',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './nav-interstitial.component.html',
  styleUrl: './nav-interstitial.component.scss',
})
export class NavInterstitialComponent {
  @Input() url!: string;
  @Input() buttonLabel = 'Open website';
  @Input() openNewTab = false;
  @Output() closed = new EventEmitter<void>();

  open(): void {
    if (this.openNewTab) {
      window.open(this.url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = this.url;
    }
    this.closed.emit();
  }

  dismiss(): void {
    this.closed.emit();
  }
}
