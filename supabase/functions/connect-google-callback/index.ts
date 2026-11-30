import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders as _cors } from '../_shared/cors.ts';
import { exchangeCodeForTokens, decodeIdTokenPayload, GMAIL_SEND_SCOPE, CALENDAR_SCOPE, safeReturnTo } from '../_shared/google-oauth.ts';

// ⚠️ DEPLOY WITH --no-verify-jwt:
//   supabase functions deploy connect-google-callback --no-verify-jwt --project-ref odmwjhysvvbhxytyefhv
// Google redirects the user's BROWSER straight to this URL after consent — there is no
// Supabase session/Authorization header on that request (Google has never heard of our
// JWTs), so Supabase's default JWT verification would reject every real call before this
// code ever runs. This project has no supabase/config.toml (no per-function
// verify_jwt=false setting), so the flag has to be passed explicitly on deploy.
//
// Safety does NOT depend on the JWT check anyway — it depends entirely on the one-time
// `state` row consumed atomically below, which is the real CSRF/authorization guard here.
//
// A human's browser is on the other end of every response from this function, mid
// navigation — it must ALWAYS reply with a redirect (302 + Location), never a JSON body.

const corsHeaders = { ..._cors };

function appBaseUrl(): string {
  // Unlike connect-stripe-start (called via fetch FROM our own SPA, where the Origin
  // header is trustworthy), this request arrives via Google's redirect — there is no
  // Origin/Referer we can fall back on. APP_BASE_URL must be configured for this flow.
  const configured = Deno.env.get('APP_BASE_URL');
  if (!configured) throw new Error('APP_BASE_URL not set');
  return configured.replace(/\/+$/, '');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  let base: string;
  try {
    base = appBaseUrl();
  } catch (err) {
    // The one case that genuinely can't redirect: we don't know WHERE to send the
    // browser. Plain text is the most useful thing a human lands on here can get.
    console.error('[connect-google-callback] misconfigured:', (err as Error).message);
    return new Response('Google sign-in is not configured correctly. Please contact support.', {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'text/plain' },
    });
  }

  // WHERE to send the browser back to (§41). Settings is only the default: it is an admin
  // page, and a worker connecting their own calendar from My account was being redirected
  // onto a page adminGuard immediately threw them off, so their successful connection read
  // as a failure. The page that started the flow is recorded on the state row and read
  // below, once that row has been consumed. Only the cases with no readable state at all
  // (a missing or already-spent one) keep the default, because nothing says where they
  // came from — a refusal at the consent screen is NOT one of those and is handled after
  // the row is read, so it lands back on the page the person was on.
  let backTo = '/bookings/settings';
  const to = (qs: string) => new Response(null, { status: 302, headers: { ...corsHeaders, Location: `${base}${backTo}?${qs}` } });
  const fail = (reason: string) => to(`google=error&reason=${reason}`);

  try {
    const reqUrl = new URL(req.url);
    const denied = !!reqUrl.searchParams.get('error');
    const code = reqUrl.searchParams.get('code');
    const state = reqUrl.searchParams.get('state');
    // The state is what tells us which page this came from, so it is read BEFORE the
    // outcome is acted on — including a refusal at the consent screen. Google returns the
    // state on an error too, and someone who changes their mind should be put back where
    // they were rather than on the one page the old code knew about.
    if (!state) return denied ? to('google=denied') : fail('missing_params');

    const service = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    // Consume the state ATOMICALLY in one statement — UPDATE ... WHERE used_at IS NULL AND
    // expires_at > now() ... RETURNING org_id, user_id. Two requests racing on the same
    // state serialize on Postgres's row lock: whichever commits first flips used_at away
    // from NULL, so the second necessarily matches zero rows and lands on fail('state').
    // That makes this replay-safe with no separate lock or transaction block.
    const { data: consumed, error: consumeErr } = await service
      .from('google_oauth_states')
      .update({ used_at: new Date().toISOString() })
      .eq('state', state)
      .is('used_at', null)
      .gt('expires_at', new Date().toISOString())
      .select('org_id, user_id, staff_id, return_to')
      .maybeSingle();
    if (consumeErr || !consumed) return fail('state');

    // The org id comes ONLY from this row — resolved by looking up the opaque state WE
    // minted and stored in connect-google-start — never from the query string. That is the
    // actual CSRF guard: anyone can send this endpoint a `?state=` of their choosing, but
    // it only resolves to an org if it matches a row this app itself created for that org,
    // for a user who was authorized at start time.
    // staff_id says WHICH connection this was: a worker's own calendar (§28) or the
    // organisation's account. It comes from the stored state for the same CSRF reason the
    // org id does — never from the query string.
    const { org_id: orgId, user_id: userId, staff_id: staffId, return_to: returnTo } =
      consumed as { org_id: string; user_id: string; staff_id: string | null; return_to: string | null };

    // Re-validated here and not trusted as stored: this row may have been written by an
    // older deploy, and the value decides where a browser is sent next. An unrecognised
    // path falls back to the default rather than failing the connection, which is already
    // finished and stored by the time anyone looks at this.
    backTo = safeReturnTo(returnTo) ?? backTo;

    // Now that we know where they belong, the outcome. A refusal consumes its state like
    // any other finished attempt — it is one use of a one-time token, and the next try
    // starts a fresh one — so there is nothing left to replay.
    if (denied) return to('google=denied');
    if (!code) return fail('missing_params');

    // Must match connect-google-start's redirect_uri byte-for-byte (Google requires it).
    const redirectUri = `${Deno.env.get('SUPABASE_URL')!}/functions/v1/connect-google-callback`;
    const tokens = await exchangeCodeForTokens(code, redirectUri);

    if (!tokens.refresh_token) return fail('no_refresh_token');
    const scopes = tokens.scope.split(' ').filter(Boolean);
    // A WORKER must grant the diary; the mailbox stays their choice. gmail.send IS
    // requested (CONNECT_SCOPES) and IS used when granted — §37 sends their own jobs from
    // their own address — but requiring it here would reject a perfectly good calendar
    // connection from someone who would rather not hand over sending rights. Whichever
    // they granted is what gets stored, and `invoice_sender_status` reads the stored
    // scopes rather than assuming, falling back to the organisation's account.
    const required = staffId ? CALENDAR_SCOPE : GMAIL_SEND_SCOPE;
    if (!scopes.includes(required)) return fail('scope');

    const identity = decodeIdTokenPayload(tokens.id_token);
    if (!identity.email || !identity.sub) return fail('identity');

    const { error: storeErr } = staffId
      ? await service.rpc('staff_google_store_credentials', {
          p_staff: staffId,
          p_email: identity.email,
          p_sub: identity.sub,
          p_scopes: scopes,
          p_refresh_token: tokens.refresh_token,
          p_user: userId,
        })
      : await service.rpc('google_store_credentials', {
          p_org: orgId,
          p_email: identity.email,
          p_sub: identity.sub,
          p_scopes: scopes,
          p_refresh_token: tokens.refresh_token,
          p_user: userId,
        });
    if (storeErr) {
      console.error('[connect-google-callback] store failed:', storeErr.message);
      return fail('store_failed');
    }

    // Land back on the page the connection was started from, on the right tab when that
    // page has tabs. `tab=staff` is only meaningful on Settings — on My account it would
    // be a stray query param, and on the Staff page it is where you already are.
    const tab = staffId && backTo === '/bookings/settings' ? '&tab=staff' : '';
    return to(`google=connected${tab}`);
  } catch (err) {
    console.error('[connect-google-callback] failed:', (err as Error).message);
    return fail('unknown');
  }
});
