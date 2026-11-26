import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { platformStripe } from '../_shared/stripe.ts';
import { actorForStaff, isOrgAdmin } from '../_shared/authz.ts';

// Stripe Connect onboarding, for an ORGANISATION or for ONE WORKER (§38).
//
//   orgId   → the business's own account. Owner/admin only: it is where the company's
//             money lands.
//   staffId → that worker's own account, so card payments for the jobs they do are paid
//             straight to them. The worker themselves or an admin may start it, and the
//             person completing Stripe's form is the one whose identity and bank details
//             it asks for — which is why an admin cannot quietly point "a worker's"
//             account at themselves.
//
// Either way we create a Standard connected account (once), store only its id, and return
// a Stripe-hosted onboarding link. No secret key ever reaches the browser, and the account
// id is minted HERE by Stripe rather than accepted from the caller.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: corsHeaders });

// Onboarding return/refresh URLs come from a TRUSTED configured base (or the
// browser Origin) — never arbitrary client input — to prevent open-redirect abuse.
function appBaseUrl(req: Request): string {
  const configured = Deno.env.get('APP_BASE_URL');
  if (configured) return configured.replace(/\/+$/, '');
  const origin = req.headers.get('Origin');
  if (origin) return origin.replace(/\/+$/, '');
  throw new Error('APP_BASE_URL not set');
}

// Where Stripe sends them back to. An ALLOWLIST of three in-app pages, not a path from the
// request: `return_url` is a redirect this function hands to Stripe, and a caller-supplied
// one is an open redirect with extra steps.
const RETURN_PAGES: Record<string, string> = {
  me: '/bookings/me',
  staff: '/bookings/staff',
  settings: '/bookings/settings',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return json({ error: 'auth required' }, 401);
    const { orgId: bodyOrg, staffId, returnTo } = await req.json() as
      { orgId?: string; staffId?: string; returnTo?: string };
    if (!bodyOrg && !staffId) return json({ error: 'orgId or staffId required' }, 400);

    const url = Deno.env.get('SUPABASE_URL')!;
    const service = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: authHeader } } });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ error: 'not signed in' }, 401);

    const stripe = platformStripe();
    let accountId: string | null = null;
    let returnPage = RETURN_PAGES[returnTo ?? ''] ?? null;

    if (staffId) {
      // Derives the org from the worker AND authorizes in one step — see authz.ts.
      const actor = await actorForStaff(service, user.id, staffId);
      if (!actor.ok) return json({ error: actor.error }, actor.error === 'unknown_worker' ? 404 : 403);

      const { data: staff } = await service.from('staff')
        .select('name, email, stripe_account_id').eq('id', staffId).maybeSingle();
      if (!staff) return json({ error: 'unknown_worker' }, 404);

      accountId = staff.stripe_account_id as string | null;
      if (!accountId) {
        const account = await stripe.accounts.create({
          type: 'standard',
          // Prefilled so the person is not asked for what we already know. Stripe treats
          // these as suggestions; whatever they confirm on their own form wins.
          ...(staff.email ? { email: staff.email as string } : {}),
          business_profile: { name: (staff.name as string) ?? undefined },
          metadata: { org_id: actor.orgId, staff_id: staffId },
        });
        accountId = account.id;
        // Through the RPC, not a column write: staff.stripe_account_id is service-role-only
        // for the same reason organizations.stripe_account_id is (§38a).
        const { error: storeErr } = await service.rpc('staff_stripe_store', {
          p_staff: staffId, p_account_id: accountId,
          p_charges_enabled: false, p_details_submitted: false,
        });
        if (storeErr) throw storeErr;
      }
      // Default: back to their own page when they started it, the roster when an admin did.
      returnPage ??= actor.isSelf ? RETURN_PAGES.me : RETURN_PAGES.staff;
    } else {
      const orgId = bodyOrg!;
      if (!await isOrgAdmin(service, user.id, orgId)) return json({ error: 'forbidden' }, 403);

      const { data: org } = await service.from('organizations')
        .select('stripe_account_id, name').eq('id', orgId).maybeSingle();
      if (!org) return json({ error: 'org_not_found' }, 404);

      accountId = org.stripe_account_id as string | null;
      if (!accountId) {
        const account = await stripe.accounts.create({
          type: 'standard',
          metadata: { org_id: orgId },
        });
        accountId = account.id;
        await service.from('organizations').update({ stripe_account_id: accountId }).eq('id', orgId);
      }
      returnPage ??= RETURN_PAGES.settings;
    }

    const base = appBaseUrl(req);
    const link = await stripe.accountLinks.create({
      account: accountId!,
      refresh_url: `${base}${returnPage}?stripe=refresh`,
      return_url: `${base}${returnPage}?stripe=return`,
      type: 'account_onboarding',
    });

    return json({ url: link.url });
  } catch (err) {
    // Surface the real Stripe/setup reason to the admin instead of a generic 500
    // (e.g. "Connect is not enabled" when the platform was only set up in test mode).
    const msg = (err as Error).message;
    console.error('[connect-stripe-start] failed:', msg);
    return json({ error: msg });
  }
});
