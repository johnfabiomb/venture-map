import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { ensureBookingEvent } from '../_shared/booking-event.ts';
import { deleteCalendarEvent } from '../_shared/google-calendar.ts';
import { deleteEventFromAny } from '../_shared/google-targets.ts';

// Admin-only. Refreshes a booking's Google Calendar event description so it mirrors
// the current payment + production state. Called after the admin records a cash
// payment, edits the amount, or moves the job through production stages.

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
    const { bookingId, deleteEventIds } = await req.json() as { bookingId: string; deleteEventIds?: string[] };
    if (!bookingId) return json({ error: 'bookingId required' }, 400);

    const url = Deno.env.get('SUPABASE_URL')!;
    const service = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: authHeader } } });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ error: 'not signed in' }, 401);

    const { data: booking } = await service.from('bookings')
      .select('org_id, staff_id').eq('id', bookingId).maybeSingle();
    if (!booking) return json({ error: 'not_found' });

    const { data: member } = await service.from('org_members')
      .select('role').eq('org_id', booking.org_id).eq('user_id', user.id).maybeSingle();
    if (!member || !['owner', 'admin'].includes(member.role)) return json({ error: 'forbidden' }, 403);

    // Delete calendar events orphaned by an edit (time blocks that were moved or removed),
    // then re-sync so the remaining/new events match the booking's current slots + title.
    // An orphan id could be on the worker's own calendar OR the organisation's overview
    // (§28) and the caller does not know which, so both are tried. Deleting against only
    // one would return 404 — which reads as success — and leave the real event in place.
    // §45: an orphan from a shared job could be on EITHER person's diary, and by the time
    // we are called its block is already gone, so nothing says whose it was. Every worker
    // who still holds a block on this booking is tried, plus its lead. Extra attempts cost
    // one 404 each, which deleteCalendarEvent already treats as success; missing the right
    // calendar costs an event left on somebody's diary for ever.
    const { data: slotRows } = await service.from('booking_slots')
      .select('staff_id').eq('booking_id', bookingId);
    const owners = new Set<string | null>([booking.staff_id ?? null]);
    for (const r of (slotRows ?? []) as Array<{ staff_id: string | null }>) owners.add(r.staff_id ?? null);
    for (const eid of (deleteEventIds ?? [])) {
      if (!eid) continue;
      for (const owner of owners) {
        try {
          await deleteEventFromAny(service, booking.org_id, owner, eid, deleteCalendarEvent);
        } catch (e) { console.error('orphan event delete failed:', (e as Error).message); }
      }
    }
    const eventId = await ensureBookingEvent(service, bookingId);
    return json({ ok: true, event_id: eventId });
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
});
