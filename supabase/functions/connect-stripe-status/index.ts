import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { platformStripe } from '../_shared/stripe.ts';
import { actorForStaff, isOrgAdmin } from '../_shared/authz.ts';

// Reads a Stripe Connect account's real state and caches it back onto the row, for an
// ORGANISATION (orgId) or ONE WORKER (staffId, §38). Called when the page loads and again
// when the person returns from Stripe's hosted onboarding, which is the moment
// charges_enabled actually changes.
//
// The cache is what the money path reads (payee_for), so this is also the function that
// decides when a worker starts being paid directly. It never writes the account id — only
// the two flags Stripe owns.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: corsHeaders });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return json({ error: 'auth required' }, 401);
    const { orgId, staffId } = await req.json() as { orgId?: string; staffId?: string };
    if (!orgId && !staffId) return json({ error: 'orgId or staffId required' }, 400);

    const url = Deno.env.get('SUPABASE_URL')!;
    const service = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: authHeader } } });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ error: 'not signed in' }, 401);

    // Which row we are reporting on, and whether this caller may see it.
    let accountId: string | null = null;
    let cached = { charges: false, details: false };
    if (staffId) {
      const actor = await actorForStaff(service, user.id, staffId);
      if (!actor.ok) return json({ error: actor.error }, actor.error === 'unknown_worker' ? 404 : 403);
      const { data: staff } = await service.from('staff')
        .select('stripe_account_id, stripe_charges_enabled, stripe_details_submitted')
        .eq('id', staffId).maybeSingle();
      if (!staff) return json({ error: 'unknown_worker' }, 404);
      accountId = staff.stripe_account_id as string | null;
      cached = {
        charges: Boolean(staff.stripe_charges_enabled),
        details: Boolean(staff.stripe_details_submitted),
      };
    } else {
      if (!await isOrgAdmin(service, user.id, orgId!)) return json({ error: 'forbidden' }, 403);
      const { data: org } = await service.from('organizations')
        .select('stripe_account_id, stripe_charges_enabled, stripe_details_submitted')
        .eq('id', orgId!).maybeSingle();
      if (!org) return json({ error: 'org_not_found' }, 404);
      accountId = org.stripe_account_id as string | null;
      cached = {
        charges: Boolean(org.stripe_charges_enabled),
        details: Boolean(org.stripe_details_submitted),
      };
    }

    if (!accountId) {
      return json({ connected: false, chargesEnabled: false, detailsSubmitted: false });
    }

    const stripe = platformStripe();
    const account = await stripe.accounts.retrieve(accountId);
    const chargesEnabled = Boolean(account.charges_enabled);
    const detailsSubmitted = Boolean(account.details_submitted);

    // Cache the latest state so the money path doesn't hit Stripe on every charge.
    if (chargesEnabled !== cached.charges || detailsSubmitted !== cached.details) {
      if (staffId) {
        await service.rpc('staff_stripe_store', {
          p_staff: staffId, p_account_id: null,
          p_charges_enabled: chargesEnabled, p_details_submitted: detailsSubmitted,
        });
      } else {
        await service.from('organizations')
          .update({ stripe_charges_enabled: chargesEnabled, stripe_details_submitted: detailsSubmitted })
          .eq('id', orgId!);
      }
    }

    return json({ connected: true, accountId, chargesEnabled, detailsSubmitted });
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
});
