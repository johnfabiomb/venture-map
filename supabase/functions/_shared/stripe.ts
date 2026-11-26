import Stripe from 'https://esm.sh/stripe@17?target=deno';
import { SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Centralizes "which Stripe account does this org charge on, and what platform fee".
// Every money function (start-card-booking, create-payment-intent, cancel-booking)
// resolves payments through here so the connected-account decision is made in ONE
// place — never ad hoc. The platform SECRET key lives only in the Edge Function env;
// it is never stored in the DB or sent to the client.

export interface OrgStripe {
  /** Which org this is. Needed because the platform-account fallback is permitted for
   *  exactly ONE org and refused for every other — see chargeRouting. */
  orgId: string;
  /** The org's connected Standard account, or null = charge on the platform account. */
  accountId: string | null;
  /** Onboarding finished and the account can accept charges. */
  chargesEnabled: boolean;
  /** Platform application fee in basis points (0 = none). */
  feeBps: number;
  /** May this org charge on the PLATFORM's Stripe account when it has none of its own?
   *  service_role-write-only in the DB (§26) — an org admin cannot grant it to itself. */
  platformChargesAllowed: boolean;
}

/** A Stripe client bound to the platform secret key. */
export function platformStripe(): Stripe {
  const key = Deno.env.get('STRIPE_SECRET_KEY');
  if (!key) throw new Error('STRIPE_SECRET_KEY not set');
  return new Stripe(key);
}

/** Load an org's Connect state. Throws if the org is missing. */
export async function resolveOrgStripe(service: SupabaseClient, orgId: string): Promise<OrgStripe> {
  const { data, error } = await service
    .from('organizations')
    .select('stripe_account_id, stripe_charges_enabled, application_fee_bps, platform_charges_allowed')
    .eq('id', orgId)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('org_not_found');
  return {
    orgId,
    accountId: (data.stripe_account_id as string | null) ?? null,
    chargesEnabled: Boolean(data.stripe_charges_enabled),
    feeBps: Number(data.application_fee_bps ?? 0),
    platformChargesAllowed: Boolean(data.platform_charges_allowed),
  };
}

export interface ChargeRouting {
  /** Extra PaymentIntent.create params (application fee on direct charges). */
  intentParams: { application_fee_amount?: number };
  /**
   * Per-request options — `{ stripeAccount }` for direct charges, or `undefined` for
   * the platform account. It MUST be undefined (never `{}`) when there's no connected
   * account: the Stripe SDK rejects an empty options object with
   * "Unknown arguments ([object Object])".
   */
  requestOptions?: Stripe.RequestOptions;
}

/**
 * Decide how to route a charge of `amountCents` for an org.
 * - Connected + charges enabled → DIRECT charge on the connected account, platform fee applied.
 * - Connected but onboarding NOT complete → reject (don't silently charge the platform).
 * - No connected account → permitted ONLY when the org's `platform_charges_allowed` flag
 *   is set; everyone else is rejected.
 *
 * ⚠ That last rule is the whole point of this function. The fallback used to be
 * unconditional, which was correct while there was one tenant and is catastrophic with
 * two: a second organization that had not connected Stripe would take its clients' card
 * payments **into the platform owner's Stripe account**. Nothing would error — the money
 * would simply land in the wrong bank account, and the org would have no way to refund it.
 *
 * It FAILS CLOSED: the flag defaults to false, so a new organization is refused until it
 * connects its own account — "refuse the payment" is recoverable and "paid the wrong
 * person" is not. The permission is an explicit per-org flag rather than something
 * inferred from "the oldest org" or "the org with no Stripe account", both of which
 * silently re-open the hole the moment the data changes.
 *
 * It is a DB column and not an env var so that the admin UI can read the same answer and
 * warn an organization that its card payments are off. An env var is invisible to the
 * app, which is how you end up with a settings screen that cannot tell the truth.
 */
export function chargeRouting(org: OrgStripe, amountCents: number): ChargeRouting {
  if (!org.accountId) {
    if (!org.platformChargesAllowed) throw new Error('payment_setup_incomplete');
    return { intentParams: {} }; // platform fallback — NO requestOptions (undefined)
  }
  if (!org.chargesEnabled) {
    throw new Error('payment_setup_incomplete');
  }
  const intentParams: { application_fee_amount?: number } = {};
  if (org.feeBps > 0) {
    intentParams.application_fee_amount = Math.round((amountCents * org.feeBps) / 10000);
  }
  return { intentParams, requestOptions: { stripeAccount: org.accountId } };
}

export interface Payee extends OrgStripe {
  /** Whose account this is: the worker who does the job, the organisation, or the platform. */
  kind: 'worker' | 'org' | 'platform';
  /** Set only for `kind: 'worker'` — the worker being paid. */
  staffId: string | null;
}

/**
 * WHOSE Stripe account a charge for this job lands on (§38).
 *
 * ⚠ The precedence is NOT here. `payee_for` in the schema decides, next to the comment
 * explaining why an unfinished worker account falls back to the organisation instead of
 * refusing the card, and the admin UI reads its own status from the same place. A second
 * copy of that rule in TypeScript is how a worker's Settings page starts saying "paid
 * directly to you" while the charge goes to the business.
 *
 * Falls back to the organisation when the RPC is not there (an old database, or Edge
 * Functions deployed ahead of the schema). That fallback is exactly today's behaviour and
 * exactly what every org gets by default, so a deploy in the wrong order cannot send money
 * anywhere new — it can only fail to honour person mode, loudly, in the logs.
 */
export async function resolvePayee(
  service: SupabaseClient, orgId: string, staffId: string | null,
): Promise<Payee> {
  const { data, error } = await service.rpc('payee_for', { p_org: orgId, p_staff: staffId });
  if (error || !data) {
    console.error('[stripe] payee_for unavailable, charging the organisation:', error?.message);
    const org = await resolveOrgStripe(service, orgId);
    return { ...org, kind: org.accountId ? 'org' : 'platform', staffId: null };
  }
  const p = data as {
    kind: 'worker' | 'org' | 'platform'; staff_id: string | null; account_id: string | null;
    charges_enabled: boolean; fee_bps: number; platform_charges_allowed: boolean;
  };
  return {
    orgId,
    kind: p.kind,
    staffId: p.staff_id,
    accountId: p.account_id ?? null,
    chargesEnabled: Boolean(p.charges_enabled),
    feeBps: Number(p.fee_bps ?? 0),
    platformChargesAllowed: Boolean(p.platform_charges_allowed),
  };
}

/**
 * The account to REFUND on: the one the charge was actually made on.
 *
 * Read from the payment row, never re-derived from the org. Once a worker can be paid
 * directly, "where does this org charge today" is a different question from "where did
 * this money go in March", and re-deriving it would aim the refund at an account that
 * never held the charge — Stripe answers "No such payment_intent", and the client stays
 * out of pocket. `payments.stripe_account_id` was an unwritten column before §38; it is
 * written at charge time now, and NULL still means the platform account, as it always did.
 */
export function refundOptionsFor(
  payment: { stripe_account_id?: string | null }, fallback: OrgStripe,
): Stripe.RequestOptions | undefined {
  const account = payment.stripe_account_id ?? fallback.accountId;
  return account ? { stripeAccount: account } : undefined;
}

/** Per-request options for an org, or undefined for the platform account (never `{}`). */
export function orgRequestOptions(org: OrgStripe): Stripe.RequestOptions | undefined {
  return org.accountId ? { stripeAccount: org.accountId } : undefined;
}

/**
 * Is this a "this organization cannot take card payments yet" refusal rather than a
 * server fault? A configuration problem is a 400 the page can explain to the customer,
 * not a 500 that reads as "the site is broken" and invites them to retry forever.
 */
export function isSetupError(err: unknown): boolean {
  const m = (err as Error | null)?.message;
  return m === 'payment_setup_incomplete' || m === 'org_not_found';
}
