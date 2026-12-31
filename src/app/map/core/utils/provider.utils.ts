// Helpers over providers.json (partner businesses): discount validity, booking links with dates and a promo code, brand colour and
// category labels. Used by the deals, partner and experience pages, the map pins and experience.utils.
import { Provider, ProviderDiscount } from '@map/core/models';

/** How close (km) an experience's spot or an event's venue must be to show on a place page. */
export const NEAR_LOCATION_KM = 8;

// A deal without validUntil never ends; one with it ends at the end of that day (the visitor's local time).
export function isDiscountValid(discount: ProviderDiscount): boolean {
  if (!discount.validUntil) return true;
  return new Date() <= new Date(discount.validUntil + 'T23:59:59');
}

/**
 * The discount to show or apply right now, or null once it has expired. Every place
 * that shows a coupon, badges a pin or puts a promo code in a booking link goes
 * through this, so an expired code can never be offered in one place and not another.
 */
export function activeDiscount(discount: ProviderDiscount | null | undefined): ProviderDiscount | null {
  return discount && isDiscountValid(discount) ? discount : null;
}

// Check-in is today plus checkInOffsetDays, taken from the UTC date (toISOString), so shortly after local midnight it can be a day early.
// The base URL must have no query string of its own: "?" is appended.
export function buildBookingUrl(provider: Provider): string | null {
  const cfg = provider.bookingConfig;
  if (!cfg) return provider.website ?? null;

  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + cfg.checkInOffsetDays);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + cfg.nights);

  const fmt = (d: Date) => d.toISOString().split('T')[0];
  const params = new URLSearchParams({
    checkInDate: fmt(checkIn),
    checkOutDate: fmt(checkOut),
  });

  const discount = activeDiscount(provider.discount);
  if (discount?.coupon) params.set('promocode', discount.coupon);

  return `${cfg.baseUrl}?${params}`;
}

const CATEGORY_COLORS: Record<string, string> = {
  'water-sports': '#0ea5e9',
  'tour':         '#8b5cf6',
  'hotel':        '#f59e0b',
  'restaurant':   '#ef4444',
  'experience':   '#10b981',
  'tours':        '#F4A300',
};

const CATEGORY_LABELS: Record<string, string> = {
  'water-sports': 'Water Sports',
  'tour':         'Boat Tour',
  'hotel':        'Hotel',
  'restaurant':   'Restaurant',
  'experience':   'Experience',
  'tours':        'Tours',
};

export function getProviderAccentColor(category: string): string {
  return CATEGORY_COLORS[category] ?? '#F4A922';
}

export function resolveProviderColor(provider: Provider): string {
  return provider?.color ?? getProviderAccentColor(provider?.category);
}

export function getProviderCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}