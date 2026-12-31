// Payment page at /pay (linked to clients). Shows the Stripe buy-button web component (the Stripe script is
// loaded in index.html; CUSTOM_ELEMENTS_SCHEMA lets Angular accept the tag) and an optional "Amount to pay"
// banner from the ?amount= query parameter. Card data never touches this app. No Supabase, no storage.
import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '@map/core/services/seo.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent implements OnInit {
  amount: number | null = null;

  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  // The amount is display only: the Stripe buy button below is a fixed product (buy-button-id in the template), so it does not charge ?amount=.
  ngOnInit(): void {
    this.seo.setPage('pay');
    this.amount = this.parseAmount(this.route.snapshot.queryParamMap.get('amount'));
  }

  get formattedAmount(): string {
    if (this.amount === null) return '';
    return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(this.amount);
  }

  // ?amount= accepts a comma or a dot, 0.50 to 999999, rounded to cents; anything else is ignored (no banner).
  private parseAmount(raw: string | null): number | null {
    if (!raw) return null;
    const value = parseFloat(raw.replace(',', '.'));
    if (isNaN(value) || value < 0.5 || value > 999999) return null;
    return Math.round(value * 100) / 100;
  }
}
