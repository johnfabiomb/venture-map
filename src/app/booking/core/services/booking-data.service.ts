import { Injectable, OnDestroy, computed, inject, signal } from '@angular/core';
import { bookingsDb } from '@booking/core/db/supabase.bookings';
import { BookingsAuthService } from '@booking/core/services/bookings-auth.service';
import { onScopeChange } from '@booking/core/utils/scope-reload.util';
import { BookingSummary, BookingSlot, BookingTab, Client, ClientSummary, EditableBooking, Payment, PaymentMethod, PaymentTarget, WorkerBusy } from '@booking/core/interfaces/booking.interface';
import { LineItem, InvoiceListRow, EditableInvoice, InvoiceInput, InvoiceSend, GoogleConnection, DeletedBooking, DeletedInvoice, RestoreResult } from '@booking/core/interfaces/invoice.interface';
import { CalendarBusy } from '@booking/core/interfaces/availability.interface';
import { CalendarEntry } from '@booking/core/interfaces/calendar.interface';
import { BookingSplit, SplitInput, SplitPreview } from '@booking/core/interfaces/split.interface';
import { Expense, ExpenseInput, ExpenseRow, BillOutcome } from '@booking/core/interfaces/expense.interface';
import { Profit } from '@booking/core/interfaces/profit.interface';
import { Delivery, DeliveryLink } from '@booking/core/interfaces/delivery.interface';
import { Earnings, EarningsBasis, EarningsDetail } from '@booking/core/interfaces/earnings.interface';
import { PeriodState } from '@booking/core/interfaces/list-filter.interface';
import { widen } from '@booking/core/utils/period.util';
import { subscribeToChanges, RealtimeHandle } from '@booking/core/utils/realtime.util';

// Scoped to PlatformShellComponent — provided there, not root.
// Lifetime matches the admin session; destroyed when user leaves /bookings.
/** The work ticket a booking form can create alongside the booking (§30). */
export interface NewBookingWork {
  title: string;
  description: string | null;
  workType: string | null;
  dueAt: string | null;
  /** null = whoever is doing the shoot. */
  assigneeId: string | null;
  slots: { start: string; end: string; label: string | null }[];
}

@Injectable()
export class BookingDataService implements OnDestroy {
  private readonly auth = inject(BookingsAuthService);
  constructor() {
    // The shared caches follow the scope on their own. The shell used to call load() from
    // ngOnInit and again from the worker switcher; owning it here means there is exactly
    // one trigger, and a page that only reads `bookings()` needs no scope logic at all.
    onScopeChange(this.auth, () => void this.load());
  }

  readonly bookings = signal<BookingSummary[]>([]);
  readonly clients  = signal<Client[]>([]);
  readonly loading  = signal(false);
  readonly syncing  = signal(false);
  readonly syncResult = signal<string | null>(null);

  // Realtime: the list refreshes live when bookings/payments change.
  private realtime: RealtimeHandle | null = null;

  async load(): Promise<void> {
    // A worker-role member (§38) has no business-wide caches to fill: RLS gives them their
    // own bookings and nothing from `clients`, so this would spend the page's first two
    // round trips fetching a list nobody shows them and half of one that comes back empty.
    // Their own work is loaded by `my_jobs` on its own page.
    // `role()` and not `!isAdmin()`: a role that has not resolved yet is also not admin,
    // and an admin whose cached session predates §38 (so carries no role) would otherwise
    // skip this one load and never retry — the scope key is unchanged when the role lands,
    // so nothing would re-trigger it, and they would sit in front of an empty Bookings
    // page until they reloaded the browser.
    if (this.auth.role() && !this.auth.isAdmin()) {
      this.bookings.set([]);
      this.clients.set([]);
      this.loading.set(false);
      return;
    }
    this.loading.set(true);
    // Retry up to 3 times with 15 s per attempt — PostgREST on the free tier can
    // take 10-15 s to serve the first query after a period of inactivity.
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        if (attempt > 0) await new Promise(r => setTimeout(r, 3_000));
        await Promise.race([
          Promise.all([this.fetchBookings(), this.fetchClients()]),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('timeout')), 15_000)
          ),
        ]);
        this.loading.set(false);
        this.subscribeRealtime();
        return;
      } catch (err) {
        console.warn(`[BookingData] attempt ${attempt + 1} failed:`, (err as Error).message);
      }
    }
    console.error('[BookingData] all retries failed — Supabase project may be paused');
    this.loading.set(false);
  }

  /** Create or update a client with full billing details (everything but the name is optional). Returns the saved row. */
  async saveClient(orgId: string, c: {
    id?: string; name: string; email: string | null; phone: string | null;
    company: string | null; vat_number: string | null; billing_address: string | null; notes: string | null;
  }): Promise<{ client?: Client; error?: string }> {
    const row = {
      name: c.name.trim(), email: c.email?.trim() || null, phone: c.phone?.trim() || null,
      company: c.company?.trim() || null, vat_number: c.vat_number?.trim() || null,
      billing_address: c.billing_address?.trim() || null, notes: c.notes?.trim() || null,
    };
    const { data, error } = c.id
      ? await bookingsDb.from('clients').update(row).eq('id', c.id).select('*').single()
      : await bookingsDb.from('clients').insert({ org_id: orgId, ...row }).select('*').single();
    if (error) return { error: error.message };
    await this.fetchClients();
    return { client: data as Client };
  }

  /** Create a client on behalf of the admin (no auth user yet — claimed by email on first sign-in). */
  async createClient(orgId: string, name: string, email: string | null): Promise<Client | null> {
    const { data, error } = await bookingsDb
      .from('clients')
      .insert({ org_id: orgId, name, email })
      .select('*')
      .single();
    if (error) { console.error('[BookingData] createClient:', error); return null; }
    await this.fetchClients();
    return data as Client;
  }

  /**
   * Create a confirmed booking manually (admin agreed the job; client pays via the link).
   * Status `booked` reserves the worker's slot — the DB exclusion constraint rejects
   * overlaps on the same worker (SQLSTATE 23P01 → `slot_taken`). Ref + production tasks
   * are set by DB triggers.
   */
  async createBooking(input: {
    orgId: string; staffId: string; serviceId: string | null; clientId: string | null; contactName?: string | null;
    title: string; description: string; slots: BookingSlot[]; priceTotal: number;
    allowCard: boolean; allowInperson: boolean;
    depositAllowed: boolean; depositPercent: number; needsProduction: boolean;
    confirmed: boolean;
    /** §44 — somebody outside the team does this one, so its blocks reserve nobody.
     *  Independent of `confirmed`: a handed-on job is still agreed, invoiced and owed. */
    outsourced?: boolean;
    location?: string | null; notes?: string | null;
    /** How much the Google Calendar event may disclose. Omit to take the org default. */
    calendarDetail?: 'full' | 'minimal';
    /** Google event colour id (1–11) for this booking's events. Omit for the org default. */
    calendarColorId?: string | null;
    /**
     * The post-production ticket, when a time block was marked for it (§30). Created in
     * the SAME transaction as the booking, exactly as the invoice is created from the
     * line items — so a booking can never exist with a half-made ticket.
     */
    work?: NewBookingWork | null;
  }): Promise<{ id?: string; ref?: string; error?: string }> {
    const { data, error } = await bookingsDb.rpc('create_booking', {
      p_booking: {
        org_id: input.orgId, staff_id: input.staffId, service_id: input.serviceId,
        client_id: input.clientId, contact_name: input.contactName ?? null,
        title: input.title, description: input.description, price_total: input.priceTotal,
        // Confirmed → 'booked' (reserved + calendar). Tentative → 'pending': held for the
        // admin (created_by 'admin' makes pending block the slot) until they confirm.
        status: input.confirmed ? 'booked' : 'pending', created_by: 'admin',
        allow_card: input.allowCard, allow_inperson: input.allowInperson,
        deposit_allowed: input.depositAllowed, deposit_percent: input.depositPercent,
        needs_production: input.needsProduction, is_external: false,
        outsourced: input.outsourced ?? false,
        location: input.location ?? null, notes: input.notes ?? null,
        // Omitted (null) means "use the org default" — create_booking resolves it.
        calendar_detail: input.calendarDetail ?? null,
        calendar_color_id: input.calendarColorId ?? null,
      },
      p_slots: input.slots,
      p_work: input.work ? {
        title: input.work.title,
        description: input.work.description,
        work_type: input.work.workType,
        due_at: input.work.dueAt,
        assignee_id: input.work.assigneeId,
        slots: input.work.slots,
      } : null,
    });
    if (error) return { error: this.overlapOr(error) };
    await this.fetchBookings();
    const row = (Array.isArray(data) ? data[0] : data) as { id: string; booking_ref: string };
    return { id: row.id, ref: row.booking_ref };
  }

  /** Raw editable fields for a single booking (admin-only via RLS). */
  async getBooking(id: string): Promise<EditableBooking | null> {
    const { data } = await bookingsDb
      .from('bookings')
      .select('id, org_id, booking_ref, staff_id, service_id, client_id, contact_name, title, description, start_at, end_at, price_total, location, notes, status, allow_card, allow_inperson, deposit_percent, deposit_allowed, needs_production, outsourced, calendar_detail, share_detail, calendar_color_id')
      .eq('id', id)
      .maybeSingle();
    return (data as EditableBooking) ?? null;
  }

  /** A booking's time blocks (one or more), earliest first. */
  async getBookingSlots(bookingId: string): Promise<BookingSlot[]> {
    const { data } = await bookingsDb
      .from('booking_slots').select('start_at, end_at, label').eq('booking_id', bookingId).order('start_at');
    // DE-DUPLICATED by time (§45). A job two people share holds one row PER PERSON per
    // block, and the picker is about WHEN the job happens, not who is on it — without
    // this, opening a shared booking would show every block twice and saving it would
    // double them again. Who is on it comes back through `slotWorkers`.
    const seen = new Set<string>();
    return (data ?? []).flatMap(s => {
      const r = s as { start_at: string; end_at: string; label: string | null };
      const key = `${r.start_at}|${r.end_at}|${r.label ?? ''}`;
      if (seen.has(key)) return [];
      seen.add(key);
      return [{ start: r.start_at, end: r.end_at, label: r.label }];
    });
  }

  /** Who actually has time reserved on this booking (§45) — distinct, in no order.
   *  The booking's own worker for an ordinary job; everyone turning up to a shared one. */
  async slotWorkers(bookingId: string): Promise<string[]> {
    const { data } = await bookingsDb
      .from('booking_slots').select('staff_id').eq('booking_id', bookingId);
    const ids = (data ?? []).map(r => (r as { staff_id: string | null }).staff_id)
      .filter((id): id is string => !!id);
    return [...new Set(ids)];
  }

  /** Update a booking + replace its slots (atomic). Overlap fails with 23P01 → `slot_taken`. */
  async updateBooking(id: string, input: {
    staffId: string; serviceId: string | null; clientId: string | null; contactName?: string | null;
    title: string; description: string; slots: BookingSlot[]; priceTotal: number;
    allowCard: boolean; allowInperson: boolean;
    depositAllowed: boolean; depositPercent: number; needsProduction: boolean;
    location?: string | null; notes?: string | null;
    calendarDetail?: 'full' | 'minimal';
    calendarColorId?: string | null;
    /** §44. Sent only when the caller actually knows about it — `update_booking` PATCHES
     *  on key presence, so omitting it leaves a handed-on job handed on. */
    outsourced?: boolean;
  }): Promise<{ ok?: boolean; error?: string }> {
    const { data, error } = await bookingsDb.rpc('update_booking', {
      p_booking_id: id,
      p_booking: {
        staff_id: input.staffId, service_id: input.serviceId,
        client_id: input.clientId, contact_name: input.contactName ?? null,
        title: input.title, description: input.description, price_total: input.priceTotal,
        allow_card: input.allowCard, allow_inperson: input.allowInperson,
        deposit_allowed: input.depositAllowed, deposit_percent: input.depositPercent,
        needs_production: input.needsProduction,
        location: input.location ?? null, notes: input.notes ?? null,
        ...(input.outsourced === undefined ? {} : { outsourced: input.outsourced }),
        // update_booking only overwrites this when a value is actually sent, so an edit
        // from a screen that doesn't expose the field can't reset it to 'full'.
        calendar_detail: input.calendarDetail ?? null,
        calendar_color_id: input.calendarColorId ?? null,
      },
      p_slots: input.slots,
    });
    if (error) return { error: this.overlapOr(error) };
    // `data` = google_event_ids orphaned by moved/removed time blocks → delete them while
    // re-syncing so the calendar matches the new slots (no stale or duplicate events).
    this.syncBookingEvent(id, (data as string[] | null) ?? undefined);
    await this.fetchBookings();
    return { ok: true };
  }

  /** Map a Postgres exclusion-violation to `slot_taken`, else pass the message. */
  private overlapOr(error: { code?: string; message: string }): string {
    return error.code === '23P01' || /no_overlap|exclusion/.test(error.message) ? 'slot_taken' : error.message;
  }

  /**
   * A worker's blocking bookings overlapping [fromIso, toIso) — for the admin
   * availability picker, which shows WHY each slot is busy (client · title).
   * Admin-only by RLS (org-scoped). Statuses that don't reserve the slot
   * (pending/draft/cancelled/expired) are excluded, mirroring the DB constraint.
   */
  async getWorkerBusy(staffId: string, fromIso: string, toIso: string): Promise<WorkerBusy[]> {
    const { data, error } = await bookingsDb
      .from('booking_slots')
      // LEFT joins, not `!inner`: a work block has no booking, and an inner join would
      // silently drop exactly the reserved editing time this is meant to surface.
      .select('booking_id, work_item_id, start_at, end_at, google_event_id, bookings(title, status, clients(name)), work_items(title, production_status)')
      .eq('staff_id', staffId)
      .eq('blocking', true)
      .lt('start_at', toIso)
      .gt('end_at', fromIso)
      .order('start_at');
    if (error) { console.error('[BookingData] getWorkerBusy:', error); return []; }
    return (data ?? []).map(r => {
      const row = r as unknown as { booking_id: string | null; work_item_id: string | null;
        start_at: string; end_at: string; google_event_id: string | null;
        bookings: { title: string; status: string; clients: { name: string } | { name: string }[] | null }
                | { title: string; status: string; clients: { name: string } | { name: string }[] | null }[] | null;
        work_items: { title: string; production_status: string } | { title: string; production_status: string }[] | null };
      const one = <T,>(v: T | T[] | null): T | null => (Array.isArray(v) ? v[0] ?? null : v);

      if (row.work_item_id) {
        const w = one(row.work_items);
        return {
          kind: 'work' as const, id: row.work_item_id,
          start_at: row.start_at, end_at: row.end_at,
          title: w?.title ?? 'Reserved work time',
          // Reserved time always holds the worker; it has no booking status of its own.
          status: 'booked' as WorkerBusy['status'],
          clientName: null, googleEventId: row.google_event_id ?? null,
        };
      }
      const bk = one(row.bookings);
      const client = bk ? one(bk.clients) : null;
      return { kind: 'booking' as const, id: row.booking_id!, start_at: row.start_at, end_at: row.end_at,
        title: bk?.title ?? '', status: (bk?.status ?? 'booked') as WorkerBusy['status'],
        clientName: client?.name ?? null, googleEventId: row.google_event_id ?? null };
    });
  }

  /**
   * Every time block in a window, for the calendar page (§39).
   *
   * The unit is a `booking_slots` row rather than a booking, because that is the unit
   * Google receives: a job split over two days is two events there and must be two
   * entries here, or the page and the diary it mirrors disagree about where the job is.
   *
   * LEFT joins, never `!inner`: a work block has no booking and an inner join would
   * silently drop every reserved editing evening — the half of a busy week that explains
   * why there is no room for another shoot.
   *
   * ⚠ Does NOT use `scoped()`, unlike every other list here. The calendar carries its own
   * Mine / Everyone switch, so it asks for exactly one person or for the whole
   * organisation and says which on screen. Running the sidebar's worker scope underneath
   * that would mean "Everyone" quietly showed one person whenever the sidebar was set, and
   * the page would be lying about what it is showing. The sidebar still governs every
   * other page; the calendar governs itself.
   *
   * `onlyStaffId` is that choice: an id for one person's jobs, null for all of them.
   * Narrowing beyond what the viewer may see is not this parameter's job — RLS decides
   * that, as it does for every other query in this file.
   */
  async getCalendarEntries(fromIso: string, toIso: string,
                           onlyStaffId: string | null = null): Promise<CalendarEntry[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    const base = bookingsDb
      .from('booking_slots')
      .select('id, start_at, end_at, label, booking_id, work_item_id, staff_id, ' +
              'bookings(booking_ref, title, status, contact_name, outsourced, clients(name)), ' +
              'work_items(title, production_status), ' +
              'staff(name, calendar_color_id)')
      .eq('org_id', org)
      // Overlap, not containment: a job that began before this window and runs into it is
      // still on screen, and a month grid always shows the tail of the previous month.
      .lt('start_at', toIso)
      .gt('end_at', fromIso)
      .order('start_at');
    const { data, error } = await (onlyStaffId ? base.eq('staff_id', onlyStaffId) : base);

    if (error) { console.error('[BookingData] getCalendarEntries:', error); return []; }

    const one = <T,>(v: T | T[] | null | undefined): T | null => (Array.isArray(v) ? v[0] ?? null : v ?? null);

    return (data ?? []).map((r: unknown) => {
      const row = r as {
        id: string; start_at: string; end_at: string; label: string | null;
        booking_id: string | null; work_item_id: string | null; staff_id: string | null;
        bookings: unknown; work_items: unknown; staff: unknown;
      };
      const st = one(row.staff as { name?: string; calendar_color_id?: string | null } | null);

      if (row.work_item_id) {
        const w = one(row.work_items as { title?: string; production_status?: string } | null);
        return {
          id: row.id, kind: 'work' as const,
          start: row.start_at, end: row.end_at,
          title: row.label || w?.title || 'Reserved work time',
          clientName: null,
          status: w?.production_status ?? null,
          bookingId: null, workItemId: row.work_item_id,
          staffId: row.staff_id, staffName: st?.name ?? null,
          colorId: st?.calendar_color_id ?? null, ref: null,
          // A work block ALWAYS reserves its hours (slot_set_blocking short-circuits for
          // one), so it is never outsourced — reserved editing time is time somebody here
          // is spending by definition.
          outsourced: false,
        };
      }

      const bk = one(row.bookings as {
        booking_ref?: string; title?: string; status?: string; contact_name?: string | null;
        outsourced?: boolean; clients?: unknown } | null);
      const client = one(bk?.clients as { name?: string } | null);
      return {
        id: row.id, kind: 'shoot' as const,
        start: row.start_at, end: row.end_at,
        // The block's own label first: a job with several blocks is "Filming day" and
        // "Pre-shoot planning", not the same title twice.
        title: row.label || bk?.title || 'Booking',
        // A one-off booking has no client record, only a name typed on the job.
        clientName: client?.name ?? bk?.contact_name ?? null,
        status: bk?.status ?? null,
        bookingId: row.booking_id, workItemId: null,
        staffId: row.staff_id, staffName: st?.name ?? null,
        colorId: st?.calendar_color_id ?? null,
        ref: bk?.booking_ref ?? null,
        outsourced: bk?.outsourced ?? false,
      };
    });
  }

  /**
   * Live Google Calendar entries in a range — what is actually in the owner's diary,
   * without waiting for a manual Sync Calendar.
   *
   * Returns `null` when the check could NOT be made. Callers must render that as
   * "unknown", never as "free": silently showing a failed lookup as empty is exactly
   * how a double booking slips through unnoticed.
   */
  /**
   * One WORKER's live Google busy entries. `staffId` is required: with per-worker
   * calendars (§28) "the calendar" is no longer a single thing, and asking without saying
   * whose would mean showing one person's diary against another person's availability.
   *
   * Returns `null` for "could not check" — never an empty array, which would render as
   * "free" and is how a double booking happens.
   */
  async getCalendarBusy(staffId: string, fromIso: string, toIso: string): Promise<CalendarBusy[] | null> {
    if (!staffId) return null;
    const { data, error } = await bookingsDb.functions
      .invoke('calendar-busy', { body: { staffId, from: fromIso, to: toIso } });
    if (error) { console.warn('[BookingData] getCalendarBusy:', error.message); return null; }
    const payload = data as { events?: CalendarBusy[]; error?: string; configured?: boolean } | null;
    if (!payload || payload.error) { console.warn('[BookingData] getCalendarBusy:', payload?.error); return null; }
    // No calendar connected for this worker is a definite, correct answer — there is
    // nothing to warn about — so it is an empty list, not a failure.
    return payload.events ?? [];
  }

  /** Mint a booking-link token (anon-accessible) for this booking. */
  // ── §45. A job two people share ──────────────────────────────────────
  /**
   * How one job divides, and who may read it.
   *
   * Every figure is computed by `get_booking_split`, which is the same SQL the dashboard
   * divides a shared job with. Nothing is recalculated on screen: two definitions of what
   * somebody is owed is precisely the kind of drift this file already carries scars from.
   * A worker who may not read the job gets a refusal from the RPC, reported here as null.
   */
  async getBookingSplit(bookingId: string): Promise<BookingSplit | null> {
    const { data, error } = await bookingsDb.rpc('get_booking_split', { p_booking: bookingId });
    if (error) { console.error('[BookingData] getBookingSplit:', error); return null; }
    return (data as BookingSplit) ?? null;
  }

  /**
   * Replace a job's division. Admin only, atomic, and refused unless the percentages
   * total exactly 100 — a split that does not add up is money going nowhere, and it would
   * only be noticed months later in the dashboard.
   *
   * An empty `shares` array is how a job stops being shared.
   */
  async saveBookingSplit(bookingId: string, input: SplitInput): Promise<{ ok: true } | { ok: false; error: string }> {
    const { data, error } = await bookingsDb.rpc('save_booking_split', {
      p_booking: bookingId,
      p_shares: input.shares,
      p_deductions: input.deductions,
      p_detail: input.detail,
    });
    if (error) return { ok: false, error: error.message };
    const res = (data ?? {}) as { ok?: boolean; error?: string; total?: number };
    if (!res.ok) return { ok: false, error: res.error ?? 'save_failed' };
    await this.fetchBookings();
    return { ok: true };
  }

  /**
   * What a division WOULD come to, on numbers that are not saved yet.
   *
   * Goes to the server on purpose. The arithmetic is not hard, and that is exactly the
   * trap: a copy of it here would be a second definition of what somebody is owed, and
   * the form would eventually promise a number the dashboard disagreed with.
   */
  async previewSplit(base: number, input: SplitInput): Promise<SplitPreview | null> {
    const { data, error } = await bookingsDb.rpc('preview_booking_split', {
      p_base: base, p_shares: input.shares, p_deductions: input.deductions,
    });
    if (error) { console.error('[BookingData] previewSplit:', error); return null; }
    return (data as SplitPreview) ?? null;
  }

  private async createBookingToken(bookingId: string): Promise<string | null> {
    const { data: bk } = await bookingsDb.from('bookings').select('org_id').eq('id', bookingId).single();
    if (!bk) return null;
    const { data } = await bookingsDb
      .from('booking_links')
      .insert({ org_id: (bk as { org_id: string }).org_id, booking_id: bookingId, expires_at: null })
      .select('token')
      .single();
    return data?.token ?? null;
  }

  /** The CLIENT LINK (`/book/:token`) — their whole page for this job: the details, the
   *  invoice, paying by card or in person, and the files once it is paid. Not a "payment
   *  link": that name made the one thing you send sound like one of several. Idempotent —
   *  returns the booking's existing token rather than minting a new one, so a link already
   *  sent to a client never stops working. */
  async generateLink(bookingId: string): Promise<string | null> {
    const token = await this.createBookingToken(bookingId);
    return token ? `${window.location.origin}/book/${token}` : null;
  }

  /** Shareable invoice link (`/book/invoice?token=…`) — viewable by the client without logging in. */
  async invoiceShareLink(bookingId: string): Promise<string | null> {
    const token = await this.createBookingToken(bookingId);
    return token ? `${window.location.origin}/book/invoice?token=${token}` : null;
  }

  /**
   * Shareable link for an INVOICE — the only way to send one that has no booking.
   *
   * Deliberately a different token namespace from `invoiceShareLink`: that one mints a
   * `booking_links` PAY token, which also unlocks card payment and the delivery paywall.
   * An `invoice_links` token grants exactly one capability — view this invoice — so
   * sending someone a bill doesn't hand them the pay page and the deliverables too.
   * The RPC reuses an existing active token rather than accumulating a new one per click.
   */
  async invoiceShareLinkById(invoiceId: string): Promise<string | null> {
    const { data, error } = await bookingsDb.rpc('create_invoice_link', { p_invoice: invoiceId });
    if (error) { console.error('[BookingData] invoiceShareLinkById:', error.message); return null; }
    return data ? `${window.location.origin}/book/invoice?token=${data as string}` : null;
  }

  /** Revoke every share link for an invoice (a leaked link, or work withdrawn). */
  async revokeInvoiceLinks(invoiceId: string): Promise<number> {
    const { data, error } = await bookingsDb.rpc('revoke_invoice_links', { p_invoice: invoiceId });
    if (error) { console.error('[BookingData] revokeInvoiceLinks:', error.message); return 0; }
    return (data as number) ?? 0;
  }

  // ── Restore (undo a soft delete) ─────────────────────────────────────────
  /**
   * Rows for the Deleted tab. NOT served by queryBookings: that reads `booking_summary`,
   * and no amount of filtering there can surface a deleted row — the RESTRICTIVE
   * hide_deleted policy removes them before the query sees them.
   */
  async listDeletedBookings(): Promise<DeletedBooking[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    const { data, error } = await bookingsDb.rpc('list_deleted_bookings', { p_org: org, p_staff: this.auth.staffId() });
    if (error) { console.error('[BookingData] listDeletedBookings:', error.message); return []; }
    return (data ?? []) as DeletedBooking[];
  }

  async listDeletedInvoices(): Promise<DeletedInvoice[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    const { data, error } = await bookingsDb.rpc('list_deleted_invoices', { p_org: org, p_staff: this.auth.staffId() });
    if (error) { console.error('[BookingData] listDeletedInvoices:', error.message); return []; }
    return (data ?? []) as DeletedInvoice[];
  }

  /**
   * Bring a booking back, with its slots, invoice, payments and links.
   * Slots are restored individually — one whose time has since been given to another job
   * comes back in `slots_conflicted` instead of failing the whole restore.
   */
  async restoreBooking(bookingId: string): Promise<RestoreResult & { error?: string }> {
    const { data, error } = await bookingsDb.rpc('restore_booking', { p_booking: bookingId });
    if (error) return { restored: false, error: error.message };
    await this.fetchBookings();
    return (data ?? { restored: false }) as RestoreResult;
  }

  /**
   * Void an issued invoice (or, with `isVoid` false, bring a void one back). The rules live
   * in `set_invoice_void` (§33): nothing paid on it, and its booking, if any, cancelled.
   * Returns the refusal as a sentence the owner can act on.
   */
  async setInvoiceVoid(invoiceId: string, isVoid: boolean): Promise<{ ok?: boolean; error?: string }> {
    const { error } = await bookingsDb.rpc('set_invoice_void', { p_invoice: invoiceId, p_void: isVoid });
    if (!error) return { ok: true };
    const why: Record<string, string> = {
      has_payments: 'It has payments on it: remove or refund them first.',
      booking_active: 'Its booking is still on: cancel the booking, or edit the invoice instead.',
      not_issued: 'Only an issued invoice can be voided; a draft is deleted instead.',
    };
    const key = Object.keys(why).find(k => error.message.includes(k));
    return { error: key ? why[key] : error.message };
  }

  /**
   * Issue a draft: it takes the next number in the org's series and becomes a document
   * the client can be sent and can pay. Rules in `set_invoice_issued` (§36). There is
   * deliberately no reverse: an invoice issued by mistake is voided, keeping its number.
   */
  async setInvoiceIssued(invoiceId: string): Promise<{ number?: string | null; error?: string }> {
    const { data, error } = await bookingsDb.rpc('set_invoice_issued', { p_invoice: invoiceId });
    if (!error) return { number: (data as { invoice_number?: string | null })?.invoice_number ?? null };
    const why: Record<string, string> = {
      no_lines: 'Add at least one charge before issuing it.',
      already_issued: 'This invoice is already issued.',
      is_void: 'This invoice is void: un-void it instead.',
    };
    const key = Object.keys(why).find(k => error.message.includes(k));
    return { error: key ? why[key] : error.message };
  }

  /** Delete a DRAFT invoice (never issued, so no number goes missing). Restorable from Invoices → Deleted. */
  async deleteDraftInvoice(invoiceId: string): Promise<{ ok?: boolean; error?: string }> {
    const { error } = await bookingsDb.rpc('soft_delete', { p_table: 'invoices', p_id: invoiceId });
    return error ? { error: error.message } : { ok: true };
  }

  async restoreInvoice(invoiceId: string): Promise<RestoreResult & { error?: string }> {
    const { data, error } = await bookingsDb.rpc('restore_invoice', { p_invoice: invoiceId });
    if (error) return { restored: false, error: error.message };
    return (data ?? { restored: false }) as RestoreResult;
  }

  // ── Invoice email ────────────────────────────────────────────────────────
  /** Can this org send through Gmail? Status only — the refresh token never leaves the DB. */
  async googleStatus(orgId: string): Promise<GoogleConnection> {
    const { data, error } = await bookingsDb.rpc('google_connection_status', { p_org: orgId });
    if (error) { console.error('[BookingData] googleStatus:', error.message); return { connected: false }; }
    return (data as GoogleConnection) ?? { connected: false };
  }

  /** Everything this invoice has been sent as, newest first. */
  async listInvoiceSends(invoiceId: string): Promise<InvoiceSend[]> {
    const { data, error } = await bookingsDb
      .from('invoice_sends')
      .select('id, invoice_id, kind, channel, status, to_emails, cc_emails, subject, had_attachment, error, created_at')
      .eq('invoice_id', invoiceId)
      .order('created_at', { ascending: false });
    if (error) { console.error('[BookingData] listInvoiceSends:', error.message); return []; }
    return (data ?? []) as InvoiceSend[];
  }

  /**
   * Every address this invoice has ever gone to, deduped and lowercased.
   *
   * This is what makes a reminder pre-fill with everyone who already holds the invoice —
   * including an address used only for a one-off resend after the client asked for a copy
   * to go somewhere else. Failed sends are excluded: nobody received those, so they are
   * not people who "already have it".
   */
  async priorRecipients(invoiceId: string): Promise<string[]> {
    const seen = new Set<string>();
    for (const s of await this.listInvoiceSends(invoiceId)) {
      if (s.status === 'failed') continue;
      for (const e of [...(s.to_emails ?? []), ...(s.cc_emails ?? [])]) {
        const t = (e ?? '').trim().toLowerCase();
        if (t) seen.add(t);
      }
    }
    return [...seen];
  }

  /** Record a mailto draft. The RPC hardcodes channel/status so the browser can't claim a send. */
  async logInvoiceDraft(p: {
    invoiceId: string; kind: 'invoice' | 'reminder';
    to: string[]; cc: string[]; subject: string; body: string;
    shareUrl: string | null; attached: boolean;
  }): Promise<void> {
    const { error } = await bookingsDb.rpc('log_invoice_draft', {
      p_invoice: p.invoiceId, p_kind: p.kind, p_to: p.to, p_cc: p.cc,
      p_subject: p.subject, p_body: p.body, p_share_url: p.shareUrl, p_attached: p.attached,
    });
    // Non-fatal by design: the email itself is already on its way to the owner's mail
    // client. Losing the log entry must not look like a failed send.
    if (error) console.error('[BookingData] logInvoiceDraft:', error.message);
  }

  /**
   * Send through Gmail via the Edge Function.
   *
   * Surfaces the function's OWN error code rather than supabase-js's generic
   * "Edge Function returned a non-2xx status code" — the dialog needs to distinguish
   * "reconnect Google" from "that From address isn't a verified alias".
   */
  async sendInvoiceEmail(payload: Record<string, unknown>): Promise<{
    ok: boolean; error?: string; alreadySent?: boolean; sendId?: string;
  }> {
    try {
      const { data, error } = await bookingsDb.functions.invoke('send-invoice-email', { body: payload });
      if (error) {
        const body = await (error as { context?: { json?: () => Promise<{ error?: string }> } })
          ?.context?.json?.().catch(() => null);
        return { ok: false, error: body?.error ?? (error as Error).message };
      }
      const d = (data ?? {}) as { ok?: boolean; error?: string; alreadySent?: boolean; sendId?: string };
      if (d.error) return { ok: false, error: d.error };
      return { ok: true, alreadySent: d.alreadySent, sendId: d.sendId };
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
  }

  async syncCalendar(): Promise<void> {
    this.syncing.set(true);
    this.syncResult.set(null);

    const { data: { session } } = await bookingsDb.auth.getSession();
    if (!session) { this.syncing.set(false); return; }

    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Sync timed out — Edge Function not deployed yet')), 10_000),
    );
    const { data, error } = await Promise.race([
      bookingsDb.functions.invoke('sync-calendar'),
      timeout,
    ]).catch(e => ({ data: null, error: e as Error }));

    if (error) {
      this.syncResult.set(`Error: ${error.message}`);
    } else {
      const { pushed = 0, pulled = 0, push_errors = [], pull_errors = [] } = (data ?? {}) as Record<string, unknown> & { pushed?: number; pulled?: number; push_errors?: string[]; pull_errors?: string[] };
      const parts: string[] = [];
      if (pushed)  parts.push(`${pushed} pushed to Calendar`);
      if (pulled)  parts.push(`${pulled} external events imported`);
      if (!pushed && !pulled) parts.push('Everything in sync');
      const errCount = push_errors.length + pull_errors.length;
      if (errCount) parts.push(`${errCount} error(s)`);
      this.syncResult.set(parts.join(' · '));
      await this.fetchBookings();
    }

    this.syncing.set(false);
    setTimeout(() => this.syncResult.set(null), 5000);
  }

  // ── Admin actions: cash-request approvals + reconciliation ──────────
  /** Approve a pending cash request → booked + push to Google Calendar. */
  async approveRequest(bookingId: string): Promise<{ ok?: boolean; error?: string }> {
    const { data, error } = await bookingsDb.functions.invoke('approve-cash-booking', { body: { bookingId } });
    if (error) throw error;
    if (!data?.error) await this.fetchBookings();
    return (data ?? {}) as { ok?: boolean; error?: string };
  }

  /** Decline a pending cash request (frees nothing — it wasn't blocking the slot). */
  async declineRequest(bookingId: string): Promise<{ calendarCleared: boolean }> {
    // `refund: false` is not a judgement call: a card payment moves a booking to 'booked',
    // so anything still declinable has nothing to refund.
    const { data, error } = await bookingsDb.functions.invoke('cancel-booking', { body: { bookingId, refund: false } });
    // The function is the only thing that can reach Google. If it could not be called at
    // all, fall back to cancelling in the database — freeing the slot matters more than the
    // calendar being tidy — and report that the event is still out there.
    if (error) {
      await bookingsDb.from('bookings').update({ status: 'cancelled' }).eq('id', bookingId);
      await this.fetchBookings();
      return { calendarCleared: false };
    }
    await this.fetchBookings();
    return { calendarCleared: (data as { calendar_cleared?: boolean } | null)?.calendar_cleared !== false };
  }

  /** All payments recorded against a booking, newest first. */
  async getPayments(bookingId: string): Promise<Payment[]> {
    const { data } = await bookingsDb
      .from('payments')
      .select('id, amount, method, note, status, paid_at, created_at, stripe_payment_intent_id')
      .eq('booking_id', bookingId)
      .order('paid_at', { ascending: true, nullsFirst: true })
      .order('created_at', { ascending: true });
    return (data ?? []) as Payment[];
  }

  /**
   * Record a manual payment (cash / Revolut / bank / other) of any amount, against a
   * booking, an invoice, or an invoice of a booking.
   *
   * Taking an invoice is what lets a STANDALONE invoice be marked paid at all: it has no
   * booking, and this used to accept only a booking. Naming the invoice pins the payment
   * to that document (`set_payment_invoice` only routes payments that name none, to the
   * booking's oldest unsettled invoice); its booking, when it has one, is written too so
   * the booking's paid total and its calendar event follow.
   */
  async addPayment(target: PaymentTarget, input: {
    amount: number; method: PaymentMethod; note?: string | null; paidAt?: string | null;
  }): Promise<{ ok?: boolean; error?: string }> {
    const invoiceId = target.invoiceId ?? null;
    let bookingId = target.bookingId ?? null;
    let orgId: string | undefined;
    if (invoiceId) {
      const { data: inv } = await bookingsDb.from('invoices').select('org_id, booking_id').eq('id', invoiceId).single();
      const row = inv as { org_id: string; booking_id: string | null } | null;
      orgId = row?.org_id;
      bookingId = bookingId ?? row?.booking_id ?? null;
    } else if (bookingId) {
      const { data: bk } = await bookingsDb.from('bookings').select('org_id').eq('id', bookingId).single();
      orgId = (bk as { org_id: string } | null)?.org_id;
    }
    if (!orgId) return { error: 'not_found' };
    const { error } = await bookingsDb.from('payments').insert({
      org_id: orgId, booking_id: bookingId, invoice_id: invoiceId, amount: input.amount,
      type: 'full', status: 'completed', method: input.method,
      note: input.note ?? null,
      paid_at: input.paidAt ?? new Date().toISOString(),
    });
    if (error) return { error: error.message };
    if (bookingId) this.syncBookingEvent(bookingId);
    await this.fetchBookings();
    return { ok: true };
  }

  /** Remove a payment (e.g. recorded by mistake). Soft delete via RPC — the row is kept for audit.
   *  `bookingId` is null for a payment on a standalone invoice: there is no calendar to resync. */
  async deletePayment(paymentId: string, bookingId: string | null): Promise<void> {
    await bookingsDb.rpc('soft_delete', { p_table: 'payments', p_id: paymentId });
    if (bookingId) this.syncBookingEvent(bookingId);
    await this.fetchBookings();
  }

  /**
   * An invoice's own payments, oldest first: what settled THIS document, whether or not it
   * has a booking. The booking page lists a booking's payments; a standalone invoice had
   * no ledger anywhere, so a payment on it (a card payment from its share link, or one
   * recorded by hand) could be neither seen nor undone.
   */
  async getInvoicePayments(invoiceId: string): Promise<Payment[]> {
    const { data, error } = await bookingsDb
      .from('payments')
      .select('id, amount, method, note, status, paid_at, created_at, stripe_payment_intent_id, booking_id')
      .eq('invoice_id', invoiceId)
      .order('paid_at', { ascending: true, nullsFirst: true })
      .order('created_at', { ascending: true });
    if (error) console.error('[BookingData] getInvoicePayments:', error.message);
    return (data ?? []) as Payment[];
  }

  // ── Expenses ────────────────────────────────────────────────────────────
  // What the work COST. RLS (exp_admin) restricts these to org admins and nothing is
  // granted to anon, so an expense can never be reached through a client share link.

  /** A job's costs, oldest first. */
  async getExpenses(bookingId: string): Promise<Expense[]> {
    const { data, error } = await bookingsDb
      .from('expenses')
      .select('id, org_id, booking_id, category, description, amount, spent_on, vendor, notes, billable, invoice_id, created_at')
      .eq('booking_id', bookingId)
      .order('spent_on', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) { console.error('[BookingData] getExpenses:', error); return []; }
    return (data ?? []) as Expense[];
  }

  /** Insert or update one cost. */
  async saveExpense(orgId: string, e: ExpenseInput): Promise<{ expense?: Expense; error?: string }> {
    const row = {
      booking_id: e.bookingId,
      category: e.category.trim() || 'Other',
      description: e.description.trim(),
      amount: e.amount,
      spent_on: e.spentOn,
      vendor: e.vendor?.trim() || null,
      billable: e.billable,
    };
    const { data, error } = e.id
      ? await bookingsDb.from('expenses').update(row).eq('id', e.id).select('*').single()
      : await bookingsDb.from('expenses').insert({ org_id: orgId, ...row }).select('*').single();
    if (error) { console.error('[BookingData] saveExpense:', error); return { error: error.message }; }
    // price_revenue is derived from these rows, so the cached list is now stale.
    await this.fetchBookings();
    return { expense: data as Expense };
  }

  /**
   * Put a billable cost onto the job's invoice as a charge.
   *
   * An ISSUED invoice is never touched. The client already holds that document and may
   * have paid against it, so silently adding a line would change a record they have in
   * their hands — the same reason the Invoices card tells you to raise another invoice
   * rather than edit the original. In that case the cost is recorded and the caller is
   * told, so it can say so instead of pretending the client was charged.
   */
  async chargeExpenseToInvoice(orgId: string, e: Expense): Promise<BillOutcome> {
    if (!e.billable || !e.booking_id) return { kind: 'none' };

    const invoices = await this.listInvoicesForBooking(e.booking_id);
    if (invoices.length === 0) return { kind: 'none' };

    // Already on an invoice → never add a second line for the same cost.
    if (e.invoice_id) {
      const on = invoices.find(i => i.id === e.invoice_id);
      return { kind: 'already', invoiceNumber: on?.invoice_number ?? 'the invoice' };
    }

    const draft = invoices.find(i => i.status !== 'issued');
    if (!draft) {
      const latest = invoices[invoices.length - 1];
      return { kind: 'issued', invoiceNumber: latest.invoice_number ?? 'The invoice' };
    }

    // save_invoice PATCHES and rewrites the whole line set, so the existing lines are
    // read first and the new charge appended — sending only the new one would wipe them.
    const existing = await this.getInvoiceItems(e.booking_id);
    const line: LineItem = { description: e.description.trim(), amount: Number(e.amount) };
    const res = await this.saveInvoice(orgId, e.booking_id, {
      lineItems: [...existing, line],
    });
    if (res.error) { console.error('[BookingData] chargeExpenseToInvoice:', res.error); return { kind: 'none' }; }

    await bookingsDb.from('expenses').update({ invoice_id: draft.id }).eq('id', e.id);
    await this.fetchBookings();
    return { kind: 'charged', invoiceNumber: draft.invoice_number ?? 'the draft invoice' };
  }

  /** Soft delete — the row is kept, exactly like a removed payment. */
  async deleteExpense(expenseId: string): Promise<void> {
    await bookingsDb.rpc('soft_delete', { p_table: 'expenses', p_id: expenseId });
    await this.fetchBookings();
  }

  /**
   * Every cost in a date range, job-linked and standalone alike, newest first.
   * The booking join is a LEFT one by nature: an overhead has no job, and dropping those
   * rows would quietly remove exactly the costs the P&L exists to surface.
   */
  async listExpenses(orgId: string, from?: string, to?: string): Promise<ExpenseRow[]> {
    // In a worker scope only costs attached to THAT worker's jobs are theirs. Overheads
    // (no booking, no worker) are the business's and stay in the organization view —
    // see the two-level P&L in documentation/WORKER_SCOPE_AND_WORK_TASKS.md. Showing
    // them in every worker view would double-count one insurance payment the moment two
    // workers were compared.
    const staff = this.auth.staffId();
    let q = bookingsDb
      .from('expenses')
      .select('id, org_id, booking_id, category, description, amount, spent_on, vendor, notes, billable, invoice_id, created_at, bookings(booking_ref, title, clients(name))')
      .eq('org_id', orgId);
    if (staff) q = q.eq('bookings.staff_id', staff).not('booking_id', 'is', null);
    if (from) q = q.gte('spent_on', from);
    if (to) q = q.lte('spent_on', to);
    const { data, error } = await q.order('spent_on', { ascending: false }).order('created_at', { ascending: false });
    if (error) { console.error('[BookingData] listExpenses:', error); return []; }
    return (data ?? []).map(r => {
      const row = r as unknown as Expense & {
        bookings: { booking_ref: string; title: string; clients: { name: string } | { name: string }[] | null }
                | { booking_ref: string; title: string; clients: { name: string } | { name: string }[] | null }[] | null;
      };
      const bk = Array.isArray(row.bookings) ? row.bookings[0] : row.bookings;
      const cl = bk && (Array.isArray(bk.clients) ? bk.clients[0] : bk.clients);
      return {
        ...row,
        booking_ref: bk?.booking_ref ?? null,
        booking_title: bk?.title ?? null,
        client_name: cl?.name ?? null,
      } as ExpenseRow;
    });
  }

  /** Income vs costs for a period: totals, by month, by category, by client. */
  async getProfit(orgId: string, from?: string, to?: string): Promise<Profit | null> {
    const { data, error } = await bookingsDb.rpc('get_profit', {
      p_org: orgId, p_from: from ?? null, p_to: to ?? null,
      // null = the whole organization (overheads included → Profit);
      // a worker = their jobs only (overheads excluded → Contribution).
      p_staff: this.auth.staffId(),
    });
    if (error) { console.error('[BookingData] getProfit:', error); return null; }
    return (data ?? null) as Profit | null;
  }

  /** Shortcut: record the full outstanding balance as a cash payment. */
  async recordCashPayment(bookingId: string, amount: number): Promise<void> {
    await this.addPayment({ bookingId }, { amount, method: 'cash', note: 'Marked as paid' });
  }

  /** Override the agreed price for a booking. */
  async setAmount(bookingId: string, priceTotal: number): Promise<void> {
    await bookingsDb.from('bookings').update({ price_total: priceTotal }).eq('id', bookingId);
    this.syncBookingEvent(bookingId);
    await this.fetchBookings();
  }

  // ── Invoices (invoice-rooted read model) ─────────────────────────────────
  /**
   * Rows for the Invoices page, from the `invoice_list` view.
   *
   * The view drives FROM invoices and LEFT JOINs outward, so an invoice with no
   * booking still returns a row — which is the entire point, and impossible with
   * the old booking-rooted list. It is also the single definition of gross / net /
   * paid / balance / payment status, all computed in SQL.
   *
   * Only `issued` invoices are listed: a draft has no number and isn't revenue yet.
   */
  async queryInvoices(): Promise<InvoiceListRow[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    const { data, error } = await this.scoped(bookingsDb
      .from('invoice_list')
      .select('*')
      .eq('org_id', org)
      .eq('status', 'issued'))
      .order('number_seq', { ascending: false, nullsFirst: false });
    if (error) { console.error('[BookingData] queryInvoices:', error); return []; }
    return (data ?? []) as InvoiceListRow[];
  }

  /**
   * One invoice's editable columns, keyed on the INVOICE id.
   * Read straight from the table rather than through an RPC: org admins already have
   * RLS-scoped SELECT on `invoices`, so a `get_invoice_by_id` function would add a
   * SECURITY DEFINER surface for no gain. `get_invoice` can't serve this — it's keyed
   * on a booking, which a standalone invoice doesn't have.
   */
  async getInvoiceById(id: string): Promise<EditableInvoice | null> {
    // NB: the column list must be ONE string literal — supabase-js parses it at compile
    // time to type the result, and a concatenated expression degrades to GenericStringError.
    const { data, error } = await bookingsDb
      .from('invoices')
      .select('id, org_id, booking_id, client_id, staff_id, service_id, contact_name, title, service_date, issue_date, due_date, notes, line_items, status, number_year, number_seq, amount_expenses')
      .eq('id', id)
      .maybeSingle();
    if (error) { console.error('[BookingData] getInvoiceById:', error); return null; }
    return (data as EditableInvoice) ?? null;
  }

  /** The invoice attached to a booking, or null if it has none yet. Used by the editor
   *  when it's opened from a booking, to load the invoice's OWN fields — `get_invoice`
   *  returns the printable bundle, not the invoice's client/worker/service columns. */
  async getInvoiceByBooking(bookingId: string): Promise<EditableInvoice | null> {
    const { data, error } = await bookingsDb
      .from('invoices')
      .select('id, org_id, booking_id, client_id, staff_id, service_id, contact_name, title, service_date, issue_date, due_date, notes, line_items, status, number_year, number_seq, amount_expenses')
      .eq('booking_id', bookingId)
      // A booking can carry several invoices (deposit + final, or a supplementary one
      // when scope grows). "The booking's invoice" is always the OLDEST — the original
      // document — so existing links and booking-form saves never jump to a later one.
      // `.limit(1)` is load-bearing: `.maybeSingle()` alone THROWS on two rows.
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();
    if (error) { console.error('[BookingData] getInvoiceByBooking:', error); return null; }
    return (data as EditableInvoice) ?? null;
  }

  /** Every invoice on a booking, original first. The per-booking half of "list the
   *  invoices for a job, and the job for an invoice". */
  async listInvoicesForBooking(bookingId: string): Promise<InvoiceListRow[]> {
    const { data, error } = await bookingsDb
      .from('invoice_list')
      .select('*')
      .eq('booking_id', bookingId)
      // invoice_list carries no created_at; number_seq orders the issued ones in the
      // sequence they were raised and puts unnumbered drafts last, which is the order wanted.
      .order('number_seq', { ascending: true, nullsFirst: false });
    if (error) { console.error('[BookingData] listInvoicesForBooking:', error); return []; }
    return (data ?? []) as InvoiceListRow[];
  }

  /**
   * Raise an ADDITIONAL invoice against a booking that already has one — the
   * supplementary/variation invoice you issue when scope grows after the first is
   * already sent. Returns the new invoice's id so the caller can open its editor.
   * Without `new_invoice`, save_invoice updates the booking's existing invoice.
   */
  async addInvoiceToBooking(orgId: string, bookingId: string): Promise<{ id?: string; error?: string }> {
    const { data, error } = await bookingsDb.rpc('save_invoice', {
      p_org: orgId,
      p_invoice: { booking_id: bookingId, new_invoice: true, status: 'draft' },
      p_lines: [],
    });
    if (error) return { error: error.message };
    return { id: data as string };
  }

  /**
   * Create or update a full invoice — standalone (no `booking_id`) or booking-linked.
   * Returns the invoice id, which a freshly created invoice needs in order to route to
   * its own edit page. `lines` of `null` means "leave the lines alone".
   */
  async saveInvoiceRecord(orgId: string, invoice: InvoiceInput, lines: LineItem[] | null): Promise<{ id?: string; error?: string }> {
    const { data, error } = await bookingsDb.rpc('save_invoice', {
      p_org: orgId, p_invoice: invoice, p_lines: lines,
    });
    if (error) return { error: error.message };
    return { id: data as string };
  }

  /** Populate `clients()` on its own — the invoice editor needs the client picker,
   *  not the org-wide bookings list that `load()` also fetches. */
  async loadClients(): Promise<void> { await this.fetchClients(); }

  /**
   * Earnings for the dashboard, computed entirely in SQL.
   * `staffId` null = the whole organization; pass one to see a single worker.
   * Deliberately has no service filter: a payment settles an invoice, not a line, so
   * a service filter could only apply honestly to the work-done half. Per-service
   * comes back as a breakdown (`by_service`) instead.
   */
  async getEarnings(orgId: string, staffId: string | null = null,
                    from: string | null = null, to: string | null = null): Promise<Earnings | null> {
    const { data, error } = await bookingsDb.rpc('get_earnings', {
      p_org: orgId, p_from: from, p_to: to, p_staff: staffId,
    });
    if (error) { console.error('[BookingData] getEarnings:', error); return null; }
    return (data as Earnings) ?? null;
  }

  /**
   * The documents behind ONE month of the dashboard chart (§34).
   * Separate from `getEarnings` on purpose: the chart needs six cheap buckets, and
   * this needs every row of one of them, so loading the rows up front would pay for
   * five months nobody opened.
   */
  async getEarningsDetail(orgId: string, month: string, basis: EarningsBasis,
                          staffId: string | null = null): Promise<EarningsDetail | null> {
    const { data, error } = await bookingsDb.rpc('get_earnings_detail', {
      p_org: orgId, p_month: month, p_basis: basis, p_staff: staffId,
    });
    if (error) { console.error('[BookingData] getEarningsDetail:', error); return null; }
    return (data as EarningsDetail) ?? null;
  }

  // ── Invoice overrides (edit an invoice WITHOUT touching the booking) ─────
  /**
   * Persist a customised invoice for a booking (line items / notes / date).
   * Goes through the `save_invoice` RPC rather than a PostgREST upsert: an invoice
   * now carries its own client/worker/service/date and may have no booking at all,
   * and its lines must land in `invoice_lines` in the same transaction.
   * The RPC PATCHES — only the keys passed here are written, so a caller that sends
   * just the line items can never blank out the invoice's own client/worker/date.
   */
  async saveInvoice(orgId: string, bookingId: string, input: {
    lineItems: LineItem[]; notes?: string | null; issueDate?: string | null;
  }): Promise<{ ok?: boolean; error?: string }> {
    // ⚠ ONLY the keys actually supplied are sent, because save_invoice's patch test is
    // `p_invoice ? 'field'` — true for a key present with a JSON null. So `notes: null`
    // does not mean "leave it alone", it means "clear it", exactly as InvoiceInput says.
    //
    // This helper used to send `notes` and `issue_date` unconditionally, and all three of
    // its callers pass nulls meaning "I'm only changing the lines". So every save from the
    // booking form silently wiped the invoice's issue date and its notes. That is where 94
    // issued invoices lost their issue date and started printing TODAY's date on a document
    // that was raised weeks earlier (found 30 Nov, after a repair was undone within the
    // hour by ordinary booking edits).
    const invoice: Record<string, unknown> = { booking_id: bookingId };
    if (input.notes !== undefined) invoice['notes'] = input.notes;
    if (input.issueDate !== undefined) invoice['issue_date'] = input.issueDate;
    const { error } = await bookingsDb.rpc('save_invoice', {
      p_org: orgId,
      p_invoice: invoice,
      p_lines: input.lineItems,
    });
    if (error) return { error: error.message };
    return { ok: true };
  }

  /** The invoice's line items (saved override, else a single line derived from the booking). Keeps service metadata. */
  async getInvoiceItems(bookingId: string): Promise<LineItem[]> {
    const { data } = await bookingsDb.rpc('get_invoice', { p_booking: bookingId });
    const items = (data as { invoice?: { line_items?: LineItem[] } } | null)?.invoice?.line_items ?? [];
    return items.map(i => ({
      description: i.description, amount: Number(i.amount),
      ...(i.serviceId ? { serviceId: i.serviceId } : {}),
      ...(i.hours ? { hours: Number(i.hours) } : {}),
    }));
  }

  /** Discard the customised invoice — revert to one derived live from the booking. Clears the
   *  override in place (keeps the 1:1 row, so re-editing just updates it; a soft delete would
   *  collide with UNIQUE(booking_id)). Routed through `save_invoice` so the `invoice_lines`
   *  rows are cleared with the `line_items` JSONB — a direct table update would empty one
   *  representation and leave the other behind. */
  async resetInvoice(orgId: string, bookingId: string): Promise<void> {
    await bookingsDb.rpc('save_invoice', {
      p_org: orgId,
      p_invoice: { booking_id: bookingId, notes: null, issue_date: null },
      p_lines: [],
    });
  }

  // ── Delivery (what the client receives once paid) ─────────────────────────
  // One row per booking. The client-facing read is the `get_delivery_by_token` RPC,
  // which applies the paid-in-full gate in SQL — never re-implement that check here.

  /** The delivery attached to a booking (admin view), or null if none. */
  async getDelivery(bookingId: string): Promise<Delivery | null> {
    const { data, error } = await bookingsDb
      .from('deliveries')
      .select('id, booking_id, message, links, released_at, updated_at')
      .eq('booking_id', bookingId)
      .maybeSingle();
    if (error) { console.error('[BookingData] getDelivery:', error.message); return null; }
    return (data as Delivery) ?? null;
  }

  /** Create or replace the delivery content. Deliberately does NOT send `released_at`:
   *  PostgREST's upsert only updates the columns supplied, so editing the message or
   *  links can never silently re-lock (or unlock) an already-released delivery. */
  async saveDelivery(orgId: string, bookingId: string, input: {
    message: string | null; links: DeliveryLink[];
  }): Promise<{ ok?: boolean; error?: string }> {
    const { error } = await bookingsDb.from('deliveries').upsert({
      org_id: orgId, booking_id: bookingId,
      message: input.message, links: input.links,
    }, { onConflict: 'booking_id' });
    if (error) return { error: error.message };
    return { ok: true };
  }

  /** Manual override — show the delivery before the booking is paid in full (goodwill
   *  early delivery, and €0/comped bookings which can never read as "paid"). */
  async setDeliveryReleased(orgId: string, bookingId: string, released: boolean): Promise<{ ok?: boolean; error?: string }> {
    const { error } = await bookingsDb.from('deliveries').upsert({
      org_id: orgId, booking_id: bookingId,
      released_at: released ? new Date().toISOString() : null,
    }, { onConflict: 'booking_id' });
    if (error) return { error: error.message };
    return { ok: true };
  }

  /** Clear the delivery in place (content + release). The row is kept, like resetInvoice —
   *  and it must be: an upsert can't resolve its ON CONFLICT target against a
   *  soft-deleted row, since `hide_deleted` makes that row invisible. */
  async clearDelivery(orgId: string, bookingId: string): Promise<{ ok?: boolean; error?: string }> {
    const { error } = await bookingsDb.from('deliveries').upsert({
      org_id: orgId, booking_id: bookingId, message: null, links: [], released_at: null,
    }, { onConflict: 'booking_id' });
    if (error) return { error: error.message };
    return { ok: true };
  }

  /** Admin "confirm now": create/refresh this booking's Google Calendar event immediately
   *  (instead of waiting for the client to pay/confirm). Awaited so the caller knows it ran. */
  /** Returns whether Google was actually reached, so a caller that tells the owner
   *  "Calendar updated" is not just guessing. */
  async pushToCalendar(bookingId: string): Promise<boolean> {
    const { error } = await bookingsDb.functions.invoke('sync-booking-event', { body: { bookingId } });
    if (error) { console.warn('[BookingData] pushToCalendar:', error.message); return false; }
    return true;
  }

  /** Fire-and-forget: re-sync the booking's calendar event(s) to its current slots/title.
   *  `deleteEventIds` removes events orphaned by an edit (moved/removed time blocks). */
  private syncBookingEvent(bookingId: string, deleteEventIds?: string[]): void {
    void bookingsDb.functions.invoke('sync-booking-event', { body: { bookingId, deleteEventIds } })
      .then(({ error }) => { if (error) console.warn('[BookingData] calendar sync failed:', error.message); });
  }

  /**
   * Soft-delete a booking (mainly for imported/external events). The row is kept and the
   * DB cascade-soft-deletes its slots/payments/invoices/links/tasks/cards — all hidden by
   * RLS, nothing destroyed, the slot is freed. When `removeCalendarEvent` is true its Google
   * Calendar event is removed first (via cancel-booking, no refund). `calendarCleared`
   * reports whether Google actually accepted the removal — `false` means the booking is
   * gone from the platform but its event still sits on the calendar (e.g. expired Google
   * token), so the caller can warn instead of falsely claiming success.
   */
  async deleteBooking(bookingId: string, removeCalendarEvent: boolean, keepInvoice = true): Promise<{ ok?: boolean; error?: string; calendarCleared?: boolean; keptInvoice?: boolean }> {
    let calendarCleared = true;
    if (removeCalendarEvent) {
      const { data, error } = await bookingsDb.functions.invoke('cancel-booking', { body: { bookingId, refund: false } });
      if (error) return { error: error.message };
      calendarCleared = (data as { calendar_cleared?: boolean } | null)?.calendar_cleared !== false;
    }
    // `delete_booking` rather than the generic `soft_delete`: deleting the job and
    // discarding its invoice are separate decisions. When the invoice is kept it's
    // DETACHED first (along with its payments), so the booking's cascade can't hide
    // it — it simply becomes a standalone invoice, number and payments intact.
    const { data, error } = await bookingsDb.rpc('delete_booking', {
      p_booking: bookingId, p_keep_invoice: keepInvoice,
    });
    if (error) return { error: error.message };
    await this.fetchBookings();
    return { ok: true, calendarCleared, keptInvoice: (data as { kept_invoice?: boolean } | null)?.kept_invoice === true };
  }

  /** The invoice attached to a booking, with its money resolved — so the delete prompt
   *  can name it and show what's at stake before anything is removed. */
  async getInvoiceSummary(bookingId: string): Promise<InvoiceListRow | null> {
    const { data, error } = await bookingsDb
      .from('invoice_list')
      .select('*')
      .eq('booking_id', bookingId)
      // `.limit(1)` is load-bearing: with two invoices on the booking `.maybeSingle()`
      // THROWS, which would break the delete prompt outright.
      .order('number_seq', { ascending: true, nullsFirst: false })
      .limit(1)
      .maybeSingle();
    if (error) { console.error('[BookingData] getInvoiceSummary:', error); return null; }
    return (data as InvoiceListRow) ?? null;
  }

  /** Cancel a booking (frees the slot + removes the calendar event); optional Stripe refund. */
  async cancelBooking(bookingId: string, refund: boolean): Promise<{ ok?: boolean; refunded?: number; calendar_cleared?: boolean; error?: string }> {
    const { data, error } = await bookingsDb.functions.invoke('cancel-booking', { body: { bookingId, refund } });
    if (error) throw error;
    if (!data?.error) await this.fetchBookings();
    return (data ?? {}) as { ok?: boolean; refunded?: number; calendar_cleared?: boolean; error?: string };
  }

  // ── Realtime ────────────────────────────────────────────────────────
  private subscribeRealtime(): void {
    if (this.realtime) return;
    this.realtime = subscribeToChanges('admin-bookings', ['bookings', 'payments'], () => void this.fetchBookings());
  }

  ngOnDestroy(): void { this.realtime?.destroy(); }

  private async fetchBookings(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) { this.bookings.set([]); this.hiddenByScope.set(0); return; }
    const query = this.scoped(
      bookingsDb.from('booking_summary').select('*').eq('org_id', org));
    const { data, error } = await query.order('next_start_at', { ascending: false });
    if (error) console.error('[BookingData] fetchBookings:', error);
    this.bookings.set((data ?? []) as BookingSummary[]);
    void this.countHiddenByScope(org);
  }

  /**
   * How many live bookings the worker scope is currently hiding.
   *
   * Exists because the scope now survives a reload, and a filter you cannot see is
   * indistinguishable from data loss: a job assigned to the other worker simply was not
   * there, tab after tab, with nothing on screen explaining why. Counted on the server
   * rather than inferred from the rows on screen, which are already filtered.
   */
  readonly hiddenByScope = signal(0);

  private async countHiddenByScope(org: string): Promise<void> {
    const staff = this.auth.staffId();
    if (!staff) { this.hiddenByScope.set(0); return; }
    // `neq` alone would miss unassigned jobs: SQL says NULL <> x is unknown, not true, so
    // they would be hidden by the scope and absent from the count that reports it.
    const { count, error } = await bookingsDb.from('booking_summary')
      .select('id', { count: 'exact', head: true })
      .eq('org_id', org)
      .or(`staff_id.neq.${staff},staff_id.is.null`);
    // Zero rather than left alone on failure: the banner still appears and still says the
    // view is filtered, it just drops the number. A stale count is worse than no count.
    if (error) { console.warn('[BookingData] countHiddenByScope:', error.message); this.hiddenByScope.set(0); return; }
    this.hiddenByScope.set(count ?? 0);
  }

  // ── Tabbed list: each tab is a fresh server-side query (no local filtering) ──
  private static readonly ACTIVE = ['booked', 'in_progress', 'done'];

  /** Apply a tab's filter + sort to a booking_summary query (server-side). */
  /**
   * Narrow a query to the active worker, or leave it org-wide.
   *
   * Every scoped list goes through this rather than each page remembering to filter:
   * one of them forgetting is how a worker view ends up showing someone else's money.
   */
  private scoped(q: any, column = 'staff_id'): any {
    const staff = this.auth.staffId();
    return staff ? q.eq(column, staff) : q;
  }

  private applyTabFilter(q: any, tab: BookingTab, nowIso: string): any {
    const A = BookingDataService.ACTIVE;
    switch (tab) {
      // Upcoming = happening now or still to come (real OR external), soonest first.
      // 'pending' belongs here: it is a real job the client has asked for, it holds the
      // worker's slot, and it must be visible and editable alongside everything else.
      // It simply has not been confirmed yet — ensureBookingEvent already refuses to put
      // a non-booked status on the calendar, so showing it here cannot leak it there.
      case 'upcoming':  return q.in('status', ['booked', 'in_progress', 'pending']).gte('end_at', nowIso).order('next_start_at', { ascending: true });
      case 'past':      return q.eq('is_external', false).in('status', A).lt('end_at', nowIso).order('next_start_at', { ascending: false });
      case 'pending':   return q.eq('status', 'pending').order('next_start_at', { ascending: true });
      case 'unpaid':    return q.eq('is_external', false).in('status', A).in('payment_status', ['unpaid', 'partial']).order('next_start_at', { ascending: true });
      case 'paid':      return q.eq('is_external', false).in('status', A).eq('payment_status', 'paid').order('next_start_at', { ascending: false });
      case 'external':  return q.eq('is_external', true).order('next_start_at', { ascending: true });
      case 'cancelled': return q.in('status', ['cancelled', 'expired']).order('next_start_at', { ascending: false });
      case 'all':       return q.order('next_start_at', { ascending: false });
    }
  }

  /** Fresh rows for one tab, optionally matching a search term — fetched on demand. */
  async queryBookings(tab: BookingTab, search = ''): Promise<BookingSummary[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    // 'deleted' can never be served from here: this reads `booking_summary`, and the
    // RESTRICTIVE hide_deleted policy strips deleted rows before any filter applies.
    // The Deleted tab uses listDeletedBookings() instead.
    if (tab === 'deleted') return [];
    const nowIso = new Date().toISOString();
    let q = this.applyTabFilter(
      this.scoped(bookingsDb.from('booking_summary').select('*').eq('org_id', org)), tab, nowIso);
    // PostgREST `or` uses commas/parens as syntax — strip them from the user term.
    const s = search.trim().replace(/[,()]/g, ' ').trim();
    if (s) q = q.or(`booking_ref.ilike.%${s}%,client_name.ilike.%${s}%,title.ilike.%${s}%`);
    const { data, error } = await q;
    if (error) { console.error('[BookingData] queryBookings:', error); return []; }
    return (data ?? []) as BookingSummary[];
  }

  /**
   * Rows for one PERIOD, with the status dimensions deliberately NOT applied.
   *
   * The list used to run one server query per tab, which worked while a tab was a
   * single question. It cannot answer "pending AND unpaid", because the dimensions
   * combine, and costing one round trip per chip per keystroke would be worse than
   * useless. So the server bounds the data (org, worker scope, period, search) and
   * the page refines it, which also makes every chip's count free.
   *
   * The window is WIDENED by a day: `start_at` is an instant in UTC while a period is
   * a window of local days, and the exact test runs in the browser, which is the only
   * place that knows the reader's timezone.
   */
  async queryBookingsInPeriod(period: PeriodState, search = ''): Promise<BookingSummary[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    let q = this.scoped(bookingsDb.from('booking_summary').select('*').eq('org_id', org))
      .order('next_start_at', { ascending: false });

    const { from, to } = widen(period);
    if (from) q = q.gte('start_at', from);
    if (to)   q = q.lte('start_at', `${to}T23:59:59.999Z`);

    // PostgREST `or` uses commas/parens as syntax — strip them from the user term.
    const s = search.trim().replace(/[,()]/g, ' ').trim();
    if (s) q = q.or(`booking_ref.ilike.%${s}%,client_name.ilike.%${s}%,title.ilike.%${s}%`);

    const { data, error } = await q;
    if (error) { console.error('[BookingData] queryBookingsInPeriod:', error); return []; }
    return (data ?? []) as BookingSummary[];
  }

  /** Per-tab counts (for the tab badges) — one HEAD count query per tab, in parallel. */
  async bookingTabCounts(): Promise<Record<BookingTab, number>> {
    // `deleted` is present but always 0 here: these are HEAD counts against
    // booking_summary, which cannot see a deleted row. The caller overlays the real
    // number from listDeletedBookings().
    const empty: Record<BookingTab, number> =
      { upcoming: 0, pending: 0, unpaid: 0, paid: 0, past: 0, external: 0, cancelled: 0, all: 0, deleted: 0 };
    const org = this.auth.orgId();
    if (!org) return empty;
    const nowIso = new Date().toISOString();
    const tabs: BookingTab[] = ['upcoming', 'pending', 'unpaid', 'paid', 'past', 'external', 'cancelled', 'all'];
    const results = await Promise.all(tabs.map(tab =>
      this.applyTabFilter(
        this.scoped(bookingsDb.from('booking_summary').select('*', { count: 'exact', head: true }).eq('org_id', org)),
        tab, nowIso)));
    const counts = { ...empty };
    tabs.forEach((tab, i) => { counts[tab] = results[i].count ?? 0; });
    return counts;
  }

  /**
   * Clients with their job count and what they owe, from `client_summary` (§35).
   * Org-wide on purpose, like the plain client list: a client record belongs to the
   * organisation, not to whoever happened to shoot for them.
   */
  async getClientSummary(): Promise<ClientSummary[]> {
    const org = this.auth.orgId();
    if (!org) return [];
    const { data, error } = await bookingsDb.from('client_summary')
      .select('*').eq('org_id', org).order('name');
    if (error) { console.error('[BookingData] getClientSummary:', error); return []; }
    return (data ?? []) as ClientSummary[];
  }

  private async fetchClients(): Promise<void> {
    const org = this.auth.orgId();
    if (!org) { this.clients.set([]); return; }
    const { data, error } = await bookingsDb.from('clients').select('*').eq('org_id', org).order('name');
    if (error) console.error('[BookingData] fetchClients:', error);
    this.clients.set((data ?? []) as Client[]);
  }
}
