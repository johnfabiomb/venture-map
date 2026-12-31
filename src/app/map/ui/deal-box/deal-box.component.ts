// Amber "tap to copy" discount card on provider-detail and experience-detail. Input: one
// ProviderDiscount (code, text, validUntil). Writes the code to the device clipboard only; emits
// couponCopied so the parent can log the analytics event. No database access.
import { Component, EventEmitter, Input, OnDestroy, Output, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ProviderDiscount } from '@map/core/models';
import { isDiscountValid } from '@map/core/utils/provider.utils';
import { copyText } from '@map/core/utils/share.util';

/**
 * Shared discount/coupon box — the amber "tap to copy" deal card used by both
 * provider-detail and experience-detail. Renders nothing for an expired/absent
 * discount. The code is shown to everyone: hiding it behind sign-in cost the partners
 * bookings and gave visitors a reason to leave, not to join.
 */
@Component({
  selector: 'app-deal-box',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deal-box.component.html',
  styleUrl: './deal-box.component.scss',
})
export class DealBoxComponent implements OnDestroy {
  @Input() discount!: ProviderDiscount;
  @Output() couponCopied = new EventEmitter<void>();

  private readonly platformId = inject(PLATFORM_ID);

  isCouponCopied = false;
  copyFailed = false;
  private copyTimer?: ReturnType<typeof setTimeout>;

  get isValid(): boolean { return !!this.discount && isDiscountValid(this.discount); }

  get expiry(): string | null {
    const v = this.discount?.validUntil;
    return v ? new Date(v).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : null;
  }

  // "Copied" only when the clipboard took the code; otherwise the hint asks to copy the code shown in the box.
  async copyCoupon(): Promise<void> {
    const code = this.discount?.coupon;
    if (!code || !isPlatformBrowser(this.platformId)) return;
    const ok = await copyText(code);
    clearTimeout(this.copyTimer);
    this.isCouponCopied = ok;
    this.copyFailed = !ok;
    this.copyTimer = setTimeout(() => { this.isCouponCopied = false; this.copyFailed = false; }, 2500);
    if (ok) this.couponCopied.emit();
  }

  ngOnDestroy(): void {
    clearTimeout(this.copyTimer);
  }
}
