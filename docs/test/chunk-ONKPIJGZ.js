import {
  BookingsAuthService
} from "./chunk-W7FCH62T.js";
import {
  bookingsDb
} from "./chunk-6BGAY6QJ.js";
import {
  effect,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-NRF74OSI.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/booking/core/utils/scope-reload.util.ts
function onScopeChange(auth, reload) {
  let lastKey = "";
  effect(() => {
    const org = auth.orgId();
    const key = `${org ?? ""}:${auth.staffId() ?? ""}`;
    if (!org || key === lastKey)
      return;
    lastKey = key;
    reload();
  });
}

// src/app/booking/core/utils/period.util.ts
var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var endOfMonth = (y, m) => new Date(y, m + 1, 0);
var PERIOD_LABELS = [
  { value: "all", label: "All time" },
  { value: "this_month", label: "This month" },
  { value: "last_month", label: "Last month" },
  { value: "this_quarter", label: "This quarter" },
  { value: "this_year", label: "This year" },
  { value: "last_year", label: "Last year" },
  { value: "custom", label: "Custom range\u2026" }
];
function resolvePeriod(preset, current, ref = /* @__PURE__ */ new Date()) {
  const y = ref.getFullYear(), m = ref.getMonth();
  switch (preset) {
    case "all":
      return __spreadProps(__spreadValues({}, current), { preset, from: null, to: null });
    case "this_month":
      return __spreadProps(__spreadValues({}, current), { preset, from: iso(new Date(y, m, 1)), to: iso(endOfMonth(y, m)) });
    case "last_month":
      return __spreadProps(__spreadValues({}, current), { preset, from: iso(new Date(y, m - 1, 1)), to: iso(endOfMonth(y, m - 1)) });
    case "this_quarter": {
      const q = Math.floor(m / 3) * 3;
      return __spreadProps(__spreadValues({}, current), { preset, from: iso(new Date(y, q, 1)), to: iso(endOfMonth(y, q + 2)) });
    }
    case "this_year":
      return __spreadProps(__spreadValues({}, current), { preset, from: iso(new Date(y, 0, 1)), to: iso(new Date(y, 11, 31)) });
    case "last_year":
      return __spreadProps(__spreadValues({}, current), { preset, from: iso(new Date(y - 1, 0, 1)), to: iso(new Date(y - 1, 11, 31)) });
    case "custom":
      return __spreadProps(__spreadValues({}, current), { preset });
  }
}
function periodLabel(p) {
  if (p.preset === "all")
    return "All time";
  if (p.preset !== "custom") {
    return PERIOD_LABELS.find((x) => x.value === p.preset)?.label ?? "";
  }
  const fmt = (s) => s ? (/* @__PURE__ */ new Date(s + "T00:00:00")).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" }) : "";
  if (p.from && p.to)
    return `${fmt(p.from)} to ${fmt(p.to)}`;
  if (p.from)
    return `From ${fmt(p.from)}`;
  if (p.to)
    return `Up to ${fmt(p.to)}`;
  return "All time";
}
function inPeriod(value, p) {
  if (p.preset === "all" || !p.from && !p.to)
    return true;
  if (!value)
    return false;
  const day = value.length >= 10 ? value.slice(0, 10) : value;
  if (p.from && day < p.from)
    return false;
  if (p.to && day > p.to)
    return false;
  return true;
}
var localDay = (value) => value ? new Date(value).toLocaleDateString("sv-SE") : null;
var inPeriodAt = (ts, p) => inPeriod(localDay(ts), p);
function widen(p, days = 1) {
  const shift = (s, by) => {
    if (!s)
      return null;
    const d = /* @__PURE__ */ new Date(s + "T00:00:00");
    d.setDate(d.getDate() + by);
    return d.toLocaleDateString("sv-SE");
  };
  return { from: shift(p.from, -days), to: shift(p.to, days) };
}

// src/app/booking/core/utils/realtime.util.ts
function subscribeToChanges(channelName, tables, onChange, debounceMs = 400) {
  let timer = null;
  const debounced = () => {
    if (timer)
      clearTimeout(timer);
    timer = setTimeout(onChange, debounceMs);
  };
  let channel = bookingsDb.channel(channelName);
  for (const table of tables) {
    channel = channel.on("postgres_changes", { event: "*", schema: "public", table }, debounced);
  }
  channel.subscribe();
  return {
    destroy: () => {
      if (timer)
        clearTimeout(timer);
      bookingsDb.removeChannel(channel);
    }
  };
}

// src/app/booking/core/services/booking-data.service.ts
var BookingDataService = class _BookingDataService {
  constructor() {
    this.auth = inject(BookingsAuthService);
    this.bookings = signal([]);
    this.clients = signal([]);
    this.loading = signal(false);
    this.syncing = signal(false);
    this.syncResult = signal(null);
    this.realtime = null;
    this.hiddenByScope = signal(0);
    onScopeChange(this.auth, () => void this.load());
  }
  load() {
    return __async(this, null, function* () {
      if (this.auth.role() && !this.auth.isAdmin()) {
        this.bookings.set([]);
        this.clients.set([]);
        this.loading.set(false);
        return;
      }
      this.loading.set(true);
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          if (attempt > 0)
            yield new Promise((r) => setTimeout(r, 3e3));
          yield Promise.race([
            Promise.all([this.fetchBookings(), this.fetchClients()]),
            new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 15e3))
          ]);
          this.loading.set(false);
          this.subscribeRealtime();
          return;
        } catch (err) {
          console.warn(`[BookingData] attempt ${attempt + 1} failed:`, err.message);
        }
      }
      console.error("[BookingData] all retries failed \u2014 Supabase project may be paused");
      this.loading.set(false);
    });
  }
  /** Create or update a client with full billing details (everything but the name is optional). Returns the saved row. */
  saveClient(orgId, c) {
    return __async(this, null, function* () {
      const row = {
        name: c.name.trim(),
        email: c.email?.trim() || null,
        phone: c.phone?.trim() || null,
        company: c.company?.trim() || null,
        vat_number: c.vat_number?.trim() || null,
        billing_address: c.billing_address?.trim() || null,
        notes: c.notes?.trim() || null
      };
      const { data, error } = c.id ? yield bookingsDb.from("clients").update(row).eq("id", c.id).select("*").single() : yield bookingsDb.from("clients").insert(__spreadValues({ org_id: orgId }, row)).select("*").single();
      if (error)
        return { error: error.message };
      yield this.fetchClients();
      return { client: data };
    });
  }
  /** Create a client on behalf of the admin (no auth user yet — claimed by email on first sign-in). */
  createClient(orgId, name, email) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("clients").insert({ org_id: orgId, name, email }).select("*").single();
      if (error) {
        console.error("[BookingData] createClient:", error);
        return null;
      }
      yield this.fetchClients();
      return data;
    });
  }
  /**
   * Create a confirmed booking manually (admin agreed the job; client pays via the link).
   * Status `booked` reserves the worker's slot — the DB exclusion constraint rejects
   * overlaps on the same worker (SQLSTATE 23P01 → `slot_taken`). Ref + production tasks
   * are set by DB triggers.
   */
  createBooking(input) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("create_booking", {
        p_booking: {
          org_id: input.orgId,
          staff_id: input.staffId,
          service_id: input.serviceId,
          client_id: input.clientId,
          contact_name: input.contactName ?? null,
          title: input.title,
          description: input.description,
          price_total: input.priceTotal,
          // Confirmed → 'booked' (reserved + calendar). Tentative → 'pending': held for the
          // admin (created_by 'admin' makes pending block the slot) until they confirm.
          status: input.confirmed ? "booked" : "pending",
          created_by: "admin",
          allow_card: input.allowCard,
          allow_inperson: input.allowInperson,
          deposit_allowed: input.depositAllowed,
          deposit_percent: input.depositPercent,
          needs_production: input.needsProduction,
          is_external: false,
          outsourced: input.outsourced ?? false,
          location: input.location ?? null,
          notes: input.notes ?? null,
          // Omitted (null) means "use the org default" — create_booking resolves it.
          calendar_detail: input.calendarDetail ?? null,
          calendar_color_id: input.calendarColorId ?? null
        },
        p_slots: input.slots,
        p_work: input.work ? {
          title: input.work.title,
          description: input.work.description,
          work_type: input.work.workType,
          due_at: input.work.dueAt,
          assignee_id: input.work.assigneeId,
          slots: input.work.slots
        } : null
      });
      if (error)
        return { error: this.overlapOr(error) };
      yield this.fetchBookings();
      const row = Array.isArray(data) ? data[0] : data;
      return { id: row.id, ref: row.booking_ref };
    });
  }
  /** Raw editable fields for a single booking (admin-only via RLS). */
  getBooking(id) {
    return __async(this, null, function* () {
      const { data } = yield bookingsDb.from("bookings").select("id, org_id, booking_ref, staff_id, service_id, client_id, contact_name, title, description, start_at, end_at, price_total, location, notes, status, allow_card, allow_inperson, deposit_percent, deposit_allowed, needs_production, outsourced, calendar_detail, share_detail, calendar_color_id").eq("id", id).maybeSingle();
      return data ?? null;
    });
  }
  /** A booking's time blocks (one or more), earliest first. */
  getBookingSlots(bookingId) {
    return __async(this, null, function* () {
      const { data } = yield bookingsDb.from("booking_slots").select("start_at, end_at, label").eq("booking_id", bookingId).order("start_at");
      const seen = /* @__PURE__ */ new Set();
      return (data ?? []).flatMap((s) => {
        const r = s;
        const key = `${r.start_at}|${r.end_at}|${r.label ?? ""}`;
        if (seen.has(key))
          return [];
        seen.add(key);
        return [{ start: r.start_at, end: r.end_at, label: r.label }];
      });
    });
  }
  /** Who actually has time reserved on this booking (§45) — distinct, in no order.
   *  The booking's own worker for an ordinary job; everyone turning up to a shared one. */
  slotWorkers(bookingId) {
    return __async(this, null, function* () {
      const { data } = yield bookingsDb.from("booking_slots").select("staff_id").eq("booking_id", bookingId);
      const ids = (data ?? []).map((r) => r.staff_id).filter((id) => !!id);
      return [...new Set(ids)];
    });
  }
  /** Update a booking + replace its slots (atomic). Overlap fails with 23P01 → `slot_taken`. */
  updateBooking(id, input) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("update_booking", {
        p_booking_id: id,
        p_booking: __spreadProps(__spreadValues({
          staff_id: input.staffId,
          service_id: input.serviceId,
          client_id: input.clientId,
          contact_name: input.contactName ?? null,
          title: input.title,
          description: input.description,
          price_total: input.priceTotal,
          allow_card: input.allowCard,
          allow_inperson: input.allowInperson,
          deposit_allowed: input.depositAllowed,
          deposit_percent: input.depositPercent,
          needs_production: input.needsProduction,
          location: input.location ?? null,
          notes: input.notes ?? null
        }, input.outsourced === void 0 ? {} : { outsourced: input.outsourced }), {
          // update_booking only overwrites this when a value is actually sent, so an edit
          // from a screen that doesn't expose the field can't reset it to 'full'.
          calendar_detail: input.calendarDetail ?? null,
          calendar_color_id: input.calendarColorId ?? null
        }),
        p_slots: input.slots
      });
      if (error)
        return { error: this.overlapOr(error) };
      this.syncBookingEvent(id, data ?? void 0);
      yield this.fetchBookings();
      return { ok: true };
    });
  }
  /** Map a Postgres exclusion-violation to `slot_taken`, else pass the message. */
  overlapOr(error) {
    return error.code === "23P01" || /no_overlap|exclusion/.test(error.message) ? "slot_taken" : error.message;
  }
  /**
   * A worker's blocking bookings overlapping [fromIso, toIso) — for the admin
   * availability picker, which shows WHY each slot is busy (client · title).
   * Admin-only by RLS (org-scoped). Statuses that don't reserve the slot
   * (pending/draft/cancelled/expired) are excluded, mirroring the DB constraint.
   */
  getWorkerBusy(staffId, fromIso, toIso) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("booking_slots").select("booking_id, work_item_id, start_at, end_at, google_event_id, bookings(title, status, clients(name)), work_items(title, production_status)").eq("staff_id", staffId).eq("blocking", true).lt("start_at", toIso).gt("end_at", fromIso).order("start_at");
      if (error) {
        console.error("[BookingData] getWorkerBusy:", error);
        return [];
      }
      return (data ?? []).map((r) => {
        const row = r;
        const one = (v) => Array.isArray(v) ? v[0] ?? null : v;
        if (row.work_item_id) {
          const w = one(row.work_items);
          return {
            kind: "work",
            id: row.work_item_id,
            start_at: row.start_at,
            end_at: row.end_at,
            title: w?.title ?? "Reserved work time",
            // Reserved time always holds the worker; it has no booking status of its own.
            status: "booked",
            clientName: null,
            googleEventId: row.google_event_id ?? null
          };
        }
        const bk = one(row.bookings);
        const client = bk ? one(bk.clients) : null;
        return {
          kind: "booking",
          id: row.booking_id,
          start_at: row.start_at,
          end_at: row.end_at,
          title: bk?.title ?? "",
          status: bk?.status ?? "booked",
          clientName: client?.name ?? null,
          googleEventId: row.google_event_id ?? null
        };
      });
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
  getCalendarEntries(fromIso, toIso, onlyStaffId = null) {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      const base = bookingsDb.from("booking_slots").select("id, start_at, end_at, label, booking_id, work_item_id, staff_id, bookings(booking_ref, title, status, contact_name, outsourced, clients(name)), work_items(title, production_status), staff(name, calendar_color_id)").eq("org_id", org).lt("start_at", toIso).gt("end_at", fromIso).order("start_at");
      const { data, error } = yield onlyStaffId ? base.eq("staff_id", onlyStaffId) : base;
      if (error) {
        console.error("[BookingData] getCalendarEntries:", error);
        return [];
      }
      const one = (v) => Array.isArray(v) ? v[0] ?? null : v ?? null;
      return (data ?? []).map((r) => {
        const row = r;
        const st = one(row.staff);
        if (row.work_item_id) {
          const w = one(row.work_items);
          return {
            id: row.id,
            kind: "work",
            start: row.start_at,
            end: row.end_at,
            title: row.label || w?.title || "Reserved work time",
            clientName: null,
            status: w?.production_status ?? null,
            bookingId: null,
            workItemId: row.work_item_id,
            staffId: row.staff_id,
            staffName: st?.name ?? null,
            colorId: st?.calendar_color_id ?? null,
            ref: null,
            // A work block ALWAYS reserves its hours (slot_set_blocking short-circuits for
            // one), so it is never outsourced — reserved editing time is time somebody here
            // is spending by definition.
            outsourced: false
          };
        }
        const bk = one(row.bookings);
        const client = one(bk?.clients);
        return {
          id: row.id,
          kind: "shoot",
          start: row.start_at,
          end: row.end_at,
          // The block's own label first: a job with several blocks is "Filming day" and
          // "Pre-shoot planning", not the same title twice.
          title: row.label || bk?.title || "Booking",
          // A one-off booking has no client record, only a name typed on the job.
          clientName: client?.name ?? bk?.contact_name ?? null,
          status: bk?.status ?? null,
          bookingId: row.booking_id,
          workItemId: null,
          staffId: row.staff_id,
          staffName: st?.name ?? null,
          colorId: st?.calendar_color_id ?? null,
          ref: bk?.booking_ref ?? null,
          outsourced: bk?.outsourced ?? false
        };
      });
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
  getCalendarBusy(staffId, fromIso, toIso) {
    return __async(this, null, function* () {
      if (!staffId)
        return null;
      const { data, error } = yield bookingsDb.functions.invoke("calendar-busy", { body: { staffId, from: fromIso, to: toIso } });
      if (error) {
        console.warn("[BookingData] getCalendarBusy:", error.message);
        return null;
      }
      const payload = data;
      if (!payload || payload.error) {
        console.warn("[BookingData] getCalendarBusy:", payload?.error);
        return null;
      }
      return payload.events ?? [];
    });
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
  getBookingSplit(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("get_booking_split", { p_booking: bookingId });
      if (error) {
        console.error("[BookingData] getBookingSplit:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /**
   * Replace a job's division. Admin only, atomic, and refused unless the percentages
   * total exactly 100 — a split that does not add up is money going nowhere, and it would
   * only be noticed months later in the dashboard.
   *
   * An empty `shares` array is how a job stops being shared.
   */
  saveBookingSplit(bookingId, input) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("save_booking_split", {
        p_booking: bookingId,
        p_shares: input.shares,
        p_deductions: input.deductions,
        p_detail: input.detail
      });
      if (error)
        return { ok: false, error: error.message };
      const res = data ?? {};
      if (!res.ok)
        return { ok: false, error: res.error ?? "save_failed" };
      yield this.fetchBookings();
      return { ok: true };
    });
  }
  /**
   * What a division WOULD come to, on numbers that are not saved yet.
   *
   * Goes to the server on purpose. The arithmetic is not hard, and that is exactly the
   * trap: a copy of it here would be a second definition of what somebody is owed, and
   * the form would eventually promise a number the dashboard disagreed with.
   */
  previewSplit(base, input) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("preview_booking_split", {
        p_base: base,
        p_shares: input.shares,
        p_deductions: input.deductions
      });
      if (error) {
        console.error("[BookingData] previewSplit:", error);
        return null;
      }
      return data ?? null;
    });
  }
  createBookingToken(bookingId) {
    return __async(this, null, function* () {
      const { data: bk } = yield bookingsDb.from("bookings").select("org_id").eq("id", bookingId).single();
      if (!bk)
        return null;
      const { data } = yield bookingsDb.from("booking_links").insert({ org_id: bk.org_id, booking_id: bookingId, expires_at: null }).select("token").single();
      return data?.token ?? null;
    });
  }
  /** The CLIENT LINK (`/book/:token`) — their whole page for this job: the details, the
   *  invoice, paying by card or in person, and the files once it is paid. Not a "payment
   *  link": that name made the one thing you send sound like one of several. Idempotent —
   *  returns the booking's existing token rather than minting a new one, so a link already
   *  sent to a client never stops working. */
  generateLink(bookingId) {
    return __async(this, null, function* () {
      const token = yield this.createBookingToken(bookingId);
      return token ? `${window.location.origin}/book/${token}` : null;
    });
  }
  /** Shareable invoice link (`/book/invoice?token=…`) — viewable by the client without logging in. */
  invoiceShareLink(bookingId) {
    return __async(this, null, function* () {
      const token = yield this.createBookingToken(bookingId);
      return token ? `${window.location.origin}/book/invoice?token=${token}` : null;
    });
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
  invoiceShareLinkById(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("create_invoice_link", { p_invoice: invoiceId });
      if (error) {
        console.error("[BookingData] invoiceShareLinkById:", error.message);
        return null;
      }
      return data ? `${window.location.origin}/book/invoice?token=${data}` : null;
    });
  }
  /** Revoke every share link for an invoice (a leaked link, or work withdrawn). */
  revokeInvoiceLinks(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("revoke_invoice_links", { p_invoice: invoiceId });
      if (error) {
        console.error("[BookingData] revokeInvoiceLinks:", error.message);
        return 0;
      }
      return data ?? 0;
    });
  }
  // ── Restore (undo a soft delete) ─────────────────────────────────────────
  /**
   * Rows for the Deleted tab. NOT served by queryBookings: that reads `booking_summary`,
   * and no amount of filtering there can surface a deleted row — the RESTRICTIVE
   * hide_deleted policy removes them before the query sees them.
   */
  listDeletedBookings() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      const { data, error } = yield bookingsDb.rpc("list_deleted_bookings", { p_org: org, p_staff: this.auth.staffId() });
      if (error) {
        console.error("[BookingData] listDeletedBookings:", error.message);
        return [];
      }
      return data ?? [];
    });
  }
  listDeletedInvoices() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      const { data, error } = yield bookingsDb.rpc("list_deleted_invoices", { p_org: org, p_staff: this.auth.staffId() });
      if (error) {
        console.error("[BookingData] listDeletedInvoices:", error.message);
        return [];
      }
      return data ?? [];
    });
  }
  /**
   * Bring a booking back, with its slots, invoice, payments and links.
   * Slots are restored individually — one whose time has since been given to another job
   * comes back in `slots_conflicted` instead of failing the whole restore.
   */
  restoreBooking(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("restore_booking", { p_booking: bookingId });
      if (error)
        return { restored: false, error: error.message };
      yield this.fetchBookings();
      return data ?? { restored: false };
    });
  }
  /**
   * Void an issued invoice (or, with `isVoid` false, bring a void one back). The rules live
   * in `set_invoice_void` (§33): nothing paid on it, and its booking, if any, cancelled.
   * Returns the refusal as a sentence the owner can act on.
   */
  setInvoiceVoid(invoiceId, isVoid) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.rpc("set_invoice_void", { p_invoice: invoiceId, p_void: isVoid });
      if (!error)
        return { ok: true };
      const why = {
        has_payments: "It has payments on it: remove or refund them first.",
        booking_active: "Its booking is still on: cancel the booking, or edit the invoice instead.",
        not_issued: "Only an issued invoice can be voided; a draft is deleted instead."
      };
      const key = Object.keys(why).find((k) => error.message.includes(k));
      return { error: key ? why[key] : error.message };
    });
  }
  /**
   * Issue a draft: it takes the next number in the org's series and becomes a document
   * the client can be sent and can pay. Rules in `set_invoice_issued` (§36). There is
   * deliberately no reverse: an invoice issued by mistake is voided, keeping its number.
   */
  setInvoiceIssued(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("set_invoice_issued", { p_invoice: invoiceId });
      if (!error)
        return { number: data?.invoice_number ?? null };
      const why = {
        no_lines: "Add at least one charge before issuing it.",
        already_issued: "This invoice is already issued.",
        is_void: "This invoice is void: un-void it instead."
      };
      const key = Object.keys(why).find((k) => error.message.includes(k));
      return { error: key ? why[key] : error.message };
    });
  }
  /** Delete a DRAFT invoice (never issued, so no number goes missing). Restorable from Invoices → Deleted. */
  deleteDraftInvoice(invoiceId) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.rpc("soft_delete", { p_table: "invoices", p_id: invoiceId });
      return error ? { error: error.message } : { ok: true };
    });
  }
  restoreInvoice(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("restore_invoice", { p_invoice: invoiceId });
      if (error)
        return { restored: false, error: error.message };
      return data ?? { restored: false };
    });
  }
  // ── Invoice email ────────────────────────────────────────────────────────
  /** Can this org send through Gmail? Status only — the refresh token never leaves the DB. */
  googleStatus(orgId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("google_connection_status", { p_org: orgId });
      if (error) {
        console.error("[BookingData] googleStatus:", error.message);
        return { connected: false };
      }
      return data ?? { connected: false };
    });
  }
  /** Everything this invoice has been sent as, newest first. */
  listInvoiceSends(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("invoice_sends").select("id, invoice_id, kind, channel, status, to_emails, cc_emails, subject, had_attachment, error, created_at").eq("invoice_id", invoiceId).order("created_at", { ascending: false });
      if (error) {
        console.error("[BookingData] listInvoiceSends:", error.message);
        return [];
      }
      return data ?? [];
    });
  }
  /**
   * Every address this invoice has ever gone to, deduped and lowercased.
   *
   * This is what makes a reminder pre-fill with everyone who already holds the invoice —
   * including an address used only for a one-off resend after the client asked for a copy
   * to go somewhere else. Failed sends are excluded: nobody received those, so they are
   * not people who "already have it".
   */
  priorRecipients(invoiceId) {
    return __async(this, null, function* () {
      const seen = /* @__PURE__ */ new Set();
      for (const s of yield this.listInvoiceSends(invoiceId)) {
        if (s.status === "failed")
          continue;
        for (const e of [...s.to_emails ?? [], ...s.cc_emails ?? []]) {
          const t = (e ?? "").trim().toLowerCase();
          if (t)
            seen.add(t);
        }
      }
      return [...seen];
    });
  }
  /** Record a mailto draft. The RPC hardcodes channel/status so the browser can't claim a send. */
  logInvoiceDraft(p) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.rpc("log_invoice_draft", {
        p_invoice: p.invoiceId,
        p_kind: p.kind,
        p_to: p.to,
        p_cc: p.cc,
        p_subject: p.subject,
        p_body: p.body,
        p_share_url: p.shareUrl,
        p_attached: p.attached
      });
      if (error)
        console.error("[BookingData] logInvoiceDraft:", error.message);
    });
  }
  /**
   * Send through Gmail via the Edge Function.
   *
   * Surfaces the function's OWN error code rather than supabase-js's generic
   * "Edge Function returned a non-2xx status code" — the dialog needs to distinguish
   * "reconnect Google" from "that From address isn't a verified alias".
   */
  sendInvoiceEmail(payload) {
    return __async(this, null, function* () {
      try {
        const { data, error } = yield bookingsDb.functions.invoke("send-invoice-email", { body: payload });
        if (error) {
          const body = yield error?.context?.json?.().catch(() => null);
          return { ok: false, error: body?.error ?? error.message };
        }
        const d = data ?? {};
        if (d.error)
          return { ok: false, error: d.error };
        return { ok: true, alreadySent: d.alreadySent, sendId: d.sendId };
      } catch (e) {
        return { ok: false, error: e.message };
      }
    });
  }
  syncCalendar() {
    return __async(this, null, function* () {
      this.syncing.set(true);
      this.syncResult.set(null);
      const { data: { session } } = yield bookingsDb.auth.getSession();
      if (!session) {
        this.syncing.set(false);
        return;
      }
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Sync timed out \u2014 Edge Function not deployed yet")), 1e4));
      const { data, error } = yield Promise.race([
        bookingsDb.functions.invoke("sync-calendar"),
        timeout
      ]).catch((e) => ({ data: null, error: e }));
      if (error) {
        this.syncResult.set(`Error: ${error.message}`);
      } else {
        const { pushed = 0, pulled = 0, push_errors = [], pull_errors = [] } = data ?? {};
        const parts = [];
        if (pushed)
          parts.push(`${pushed} pushed to Calendar`);
        if (pulled)
          parts.push(`${pulled} external events imported`);
        if (!pushed && !pulled)
          parts.push("Everything in sync");
        const errCount = push_errors.length + pull_errors.length;
        if (errCount)
          parts.push(`${errCount} error(s)`);
        this.syncResult.set(parts.join(" \xB7 "));
        yield this.fetchBookings();
      }
      this.syncing.set(false);
      setTimeout(() => this.syncResult.set(null), 5e3);
    });
  }
  // ── Admin actions: cash-request approvals + reconciliation ──────────
  /** Approve a pending cash request → booked + push to Google Calendar. */
  approveRequest(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.functions.invoke("approve-cash-booking", { body: { bookingId } });
      if (error)
        throw error;
      if (!data?.error)
        yield this.fetchBookings();
      return data ?? {};
    });
  }
  /** Decline a pending cash request (frees nothing — it wasn't blocking the slot). */
  declineRequest(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.functions.invoke("cancel-booking", { body: { bookingId, refund: false } });
      if (error) {
        yield bookingsDb.from("bookings").update({ status: "cancelled" }).eq("id", bookingId);
        yield this.fetchBookings();
        return { calendarCleared: false };
      }
      yield this.fetchBookings();
      return { calendarCleared: data?.calendar_cleared !== false };
    });
  }
  /** All payments recorded against a booking, newest first. */
  getPayments(bookingId) {
    return __async(this, null, function* () {
      const { data } = yield bookingsDb.from("payments").select("id, amount, method, note, status, paid_at, created_at, stripe_payment_intent_id").eq("booking_id", bookingId).order("paid_at", { ascending: true, nullsFirst: true }).order("created_at", { ascending: true });
      return data ?? [];
    });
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
  addPayment(target, input) {
    return __async(this, null, function* () {
      const invoiceId = target.invoiceId ?? null;
      let bookingId = target.bookingId ?? null;
      let orgId;
      if (invoiceId) {
        const { data: inv } = yield bookingsDb.from("invoices").select("org_id, booking_id").eq("id", invoiceId).single();
        const row = inv;
        orgId = row?.org_id;
        bookingId = bookingId ?? row?.booking_id ?? null;
      } else if (bookingId) {
        const { data: bk } = yield bookingsDb.from("bookings").select("org_id").eq("id", bookingId).single();
        orgId = bk?.org_id;
      }
      if (!orgId)
        return { error: "not_found" };
      const { error } = yield bookingsDb.from("payments").insert({
        org_id: orgId,
        booking_id: bookingId,
        invoice_id: invoiceId,
        amount: input.amount,
        type: "full",
        status: "completed",
        method: input.method,
        note: input.note ?? null,
        paid_at: input.paidAt ?? (/* @__PURE__ */ new Date()).toISOString()
      });
      if (error)
        return { error: error.message };
      if (bookingId)
        this.syncBookingEvent(bookingId);
      yield this.fetchBookings();
      return { ok: true };
    });
  }
  /** Remove a payment (e.g. recorded by mistake). Soft delete via RPC — the row is kept for audit.
   *  `bookingId` is null for a payment on a standalone invoice: there is no calendar to resync. */
  deletePayment(paymentId, bookingId) {
    return __async(this, null, function* () {
      yield bookingsDb.rpc("soft_delete", { p_table: "payments", p_id: paymentId });
      if (bookingId)
        this.syncBookingEvent(bookingId);
      yield this.fetchBookings();
    });
  }
  /**
   * An invoice's own payments, oldest first: what settled THIS document, whether or not it
   * has a booking. The booking page lists a booking's payments; a standalone invoice had
   * no ledger anywhere, so a payment on it (a card payment from its share link, or one
   * recorded by hand) could be neither seen nor undone.
   */
  getInvoicePayments(invoiceId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("payments").select("id, amount, method, note, status, paid_at, created_at, stripe_payment_intent_id, booking_id").eq("invoice_id", invoiceId).order("paid_at", { ascending: true, nullsFirst: true }).order("created_at", { ascending: true });
      if (error)
        console.error("[BookingData] getInvoicePayments:", error.message);
      return data ?? [];
    });
  }
  // ── Expenses ────────────────────────────────────────────────────────────
  // What the work COST. RLS (exp_admin) restricts these to org admins and nothing is
  // granted to anon, so an expense can never be reached through a client share link.
  /** A job's costs, oldest first. */
  getExpenses(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("expenses").select("id, org_id, booking_id, category, description, amount, spent_on, vendor, notes, billable, invoice_id, created_at").eq("booking_id", bookingId).order("spent_on", { ascending: true }).order("created_at", { ascending: true });
      if (error) {
        console.error("[BookingData] getExpenses:", error);
        return [];
      }
      return data ?? [];
    });
  }
  /** Insert or update one cost. */
  saveExpense(orgId, e) {
    return __async(this, null, function* () {
      const row = {
        booking_id: e.bookingId,
        category: e.category.trim() || "Other",
        description: e.description.trim(),
        amount: e.amount,
        spent_on: e.spentOn,
        vendor: e.vendor?.trim() || null,
        billable: e.billable
      };
      const { data, error } = e.id ? yield bookingsDb.from("expenses").update(row).eq("id", e.id).select("*").single() : yield bookingsDb.from("expenses").insert(__spreadValues({ org_id: orgId }, row)).select("*").single();
      if (error) {
        console.error("[BookingData] saveExpense:", error);
        return { error: error.message };
      }
      yield this.fetchBookings();
      return { expense: data };
    });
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
  chargeExpenseToInvoice(orgId, e) {
    return __async(this, null, function* () {
      if (!e.billable || !e.booking_id)
        return { kind: "none" };
      const invoices = yield this.listInvoicesForBooking(e.booking_id);
      if (invoices.length === 0)
        return { kind: "none" };
      if (e.invoice_id) {
        const on = invoices.find((i) => i.id === e.invoice_id);
        return { kind: "already", invoiceNumber: on?.invoice_number ?? "the invoice" };
      }
      const draft = invoices.find((i) => i.status !== "issued");
      if (!draft) {
        const latest = invoices[invoices.length - 1];
        return { kind: "issued", invoiceNumber: latest.invoice_number ?? "The invoice" };
      }
      const existing = yield this.getInvoiceItems(e.booking_id);
      const line = { description: e.description.trim(), amount: Number(e.amount) };
      const res = yield this.saveInvoice(orgId, e.booking_id, {
        lineItems: [...existing, line]
      });
      if (res.error) {
        console.error("[BookingData] chargeExpenseToInvoice:", res.error);
        return { kind: "none" };
      }
      yield bookingsDb.from("expenses").update({ invoice_id: draft.id }).eq("id", e.id);
      yield this.fetchBookings();
      return { kind: "charged", invoiceNumber: draft.invoice_number ?? "the draft invoice" };
    });
  }
  /** Soft delete — the row is kept, exactly like a removed payment. */
  deleteExpense(expenseId) {
    return __async(this, null, function* () {
      yield bookingsDb.rpc("soft_delete", { p_table: "expenses", p_id: expenseId });
      yield this.fetchBookings();
    });
  }
  /**
   * Every cost in a date range, job-linked and standalone alike, newest first.
   * The booking join is a LEFT one by nature: an overhead has no job, and dropping those
   * rows would quietly remove exactly the costs the P&L exists to surface.
   */
  listExpenses(orgId, from, to) {
    return __async(this, null, function* () {
      const staff = this.auth.staffId();
      let q = bookingsDb.from("expenses").select("id, org_id, booking_id, category, description, amount, spent_on, vendor, notes, billable, invoice_id, created_at, bookings(booking_ref, title, clients(name))").eq("org_id", orgId);
      if (staff)
        q = q.eq("bookings.staff_id", staff).not("booking_id", "is", null);
      if (from)
        q = q.gte("spent_on", from);
      if (to)
        q = q.lte("spent_on", to);
      const { data, error } = yield q.order("spent_on", { ascending: false }).order("created_at", { ascending: false });
      if (error) {
        console.error("[BookingData] listExpenses:", error);
        return [];
      }
      return (data ?? []).map((r) => {
        const row = r;
        const bk = Array.isArray(row.bookings) ? row.bookings[0] : row.bookings;
        const cl = bk && (Array.isArray(bk.clients) ? bk.clients[0] : bk.clients);
        return __spreadProps(__spreadValues({}, row), {
          booking_ref: bk?.booking_ref ?? null,
          booking_title: bk?.title ?? null,
          client_name: cl?.name ?? null
        });
      });
    });
  }
  /** Income vs costs for a period: totals, by month, by category, by client. */
  getProfit(orgId, from, to) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("get_profit", {
        p_org: orgId,
        p_from: from ?? null,
        p_to: to ?? null,
        // null = the whole organization (overheads included → Profit);
        // a worker = their jobs only (overheads excluded → Contribution).
        p_staff: this.auth.staffId()
      });
      if (error) {
        console.error("[BookingData] getProfit:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /** Shortcut: record the full outstanding balance as a cash payment. */
  recordCashPayment(bookingId, amount) {
    return __async(this, null, function* () {
      yield this.addPayment({ bookingId }, { amount, method: "cash", note: "Marked as paid" });
    });
  }
  /** Override the agreed price for a booking. */
  setAmount(bookingId, priceTotal) {
    return __async(this, null, function* () {
      yield bookingsDb.from("bookings").update({ price_total: priceTotal }).eq("id", bookingId);
      this.syncBookingEvent(bookingId);
      yield this.fetchBookings();
    });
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
  queryInvoices() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      const { data, error } = yield this.scoped(bookingsDb.from("invoice_list").select("*").eq("org_id", org).eq("status", "issued")).order("number_seq", { ascending: false, nullsFirst: false });
      if (error) {
        console.error("[BookingData] queryInvoices:", error);
        return [];
      }
      return data ?? [];
    });
  }
  /**
   * One invoice's editable columns, keyed on the INVOICE id.
   * Read straight from the table rather than through an RPC: org admins already have
   * RLS-scoped SELECT on `invoices`, so a `get_invoice_by_id` function would add a
   * SECURITY DEFINER surface for no gain. `get_invoice` can't serve this — it's keyed
   * on a booking, which a standalone invoice doesn't have.
   */
  getInvoiceById(id) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("invoices").select("id, org_id, booking_id, client_id, staff_id, service_id, contact_name, title, service_date, issue_date, due_date, notes, line_items, status, number_year, number_seq, amount_expenses").eq("id", id).maybeSingle();
      if (error) {
        console.error("[BookingData] getInvoiceById:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /** The invoice attached to a booking, or null if it has none yet. Used by the editor
   *  when it's opened from a booking, to load the invoice's OWN fields — `get_invoice`
   *  returns the printable bundle, not the invoice's client/worker/service columns. */
  getInvoiceByBooking(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("invoices").select("id, org_id, booking_id, client_id, staff_id, service_id, contact_name, title, service_date, issue_date, due_date, notes, line_items, status, number_year, number_seq, amount_expenses").eq("booking_id", bookingId).order("created_at", { ascending: true }).limit(1).maybeSingle();
      if (error) {
        console.error("[BookingData] getInvoiceByBooking:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /** Every invoice on a booking, original first. The per-booking half of "list the
   *  invoices for a job, and the job for an invoice". */
  listInvoicesForBooking(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("invoice_list").select("*").eq("booking_id", bookingId).order("number_seq", { ascending: true, nullsFirst: false });
      if (error) {
        console.error("[BookingData] listInvoicesForBooking:", error);
        return [];
      }
      return data ?? [];
    });
  }
  /**
   * Raise an ADDITIONAL invoice against a booking that already has one — the
   * supplementary/variation invoice you issue when scope grows after the first is
   * already sent. Returns the new invoice's id so the caller can open its editor.
   * Without `new_invoice`, save_invoice updates the booking's existing invoice.
   */
  addInvoiceToBooking(orgId, bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("save_invoice", {
        p_org: orgId,
        p_invoice: { booking_id: bookingId, new_invoice: true, status: "draft" },
        p_lines: []
      });
      if (error)
        return { error: error.message };
      return { id: data };
    });
  }
  /**
   * Create or update a full invoice — standalone (no `booking_id`) or booking-linked.
   * Returns the invoice id, which a freshly created invoice needs in order to route to
   * its own edit page. `lines` of `null` means "leave the lines alone".
   */
  saveInvoiceRecord(orgId, invoice, lines) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("save_invoice", {
        p_org: orgId,
        p_invoice: invoice,
        p_lines: lines
      });
      if (error)
        return { error: error.message };
      return { id: data };
    });
  }
  /** Populate `clients()` on its own — the invoice editor needs the client picker,
   *  not the org-wide bookings list that `load()` also fetches. */
  loadClients() {
    return __async(this, null, function* () {
      yield this.fetchClients();
    });
  }
  /**
   * Earnings for the dashboard, computed entirely in SQL.
   * `staffId` null = the whole organization; pass one to see a single worker.
   * Deliberately has no service filter: a payment settles an invoice, not a line, so
   * a service filter could only apply honestly to the work-done half. Per-service
   * comes back as a breakdown (`by_service`) instead.
   */
  getEarnings(orgId, staffId = null, from = null, to = null) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("get_earnings", {
        p_org: orgId,
        p_from: from,
        p_to: to,
        p_staff: staffId
      });
      if (error) {
        console.error("[BookingData] getEarnings:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /**
   * The documents behind ONE month of the dashboard chart (§34).
   * Separate from `getEarnings` on purpose: the chart needs six cheap buckets, and
   * this needs every row of one of them, so loading the rows up front would pay for
   * five months nobody opened.
   */
  getEarningsDetail(orgId, month, basis, staffId = null) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.rpc("get_earnings_detail", {
        p_org: orgId,
        p_month: month,
        p_basis: basis,
        p_staff: staffId
      });
      if (error) {
        console.error("[BookingData] getEarningsDetail:", error);
        return null;
      }
      return data ?? null;
    });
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
  saveInvoice(orgId, bookingId, input) {
    return __async(this, null, function* () {
      const invoice = { booking_id: bookingId };
      if (input.notes !== void 0)
        invoice["notes"] = input.notes;
      if (input.issueDate !== void 0)
        invoice["issue_date"] = input.issueDate;
      const { error } = yield bookingsDb.rpc("save_invoice", {
        p_org: orgId,
        p_invoice: invoice,
        p_lines: input.lineItems
      });
      if (error)
        return { error: error.message };
      return { ok: true };
    });
  }
  /** The invoice's line items (saved override, else a single line derived from the booking). Keeps service metadata. */
  getInvoiceItems(bookingId) {
    return __async(this, null, function* () {
      const { data } = yield bookingsDb.rpc("get_invoice", { p_booking: bookingId });
      const items = data?.invoice?.line_items ?? [];
      return items.map((i) => __spreadValues(__spreadValues({
        description: i.description,
        amount: Number(i.amount)
      }, i.serviceId ? { serviceId: i.serviceId } : {}), i.hours ? { hours: Number(i.hours) } : {}));
    });
  }
  /** Discard the customised invoice — revert to one derived live from the booking. Clears the
   *  override in place (keeps the 1:1 row, so re-editing just updates it; a soft delete would
   *  collide with UNIQUE(booking_id)). Routed through `save_invoice` so the `invoice_lines`
   *  rows are cleared with the `line_items` JSONB — a direct table update would empty one
   *  representation and leave the other behind. */
  resetInvoice(orgId, bookingId) {
    return __async(this, null, function* () {
      yield bookingsDb.rpc("save_invoice", {
        p_org: orgId,
        p_invoice: { booking_id: bookingId, notes: null, issue_date: null },
        p_lines: []
      });
    });
  }
  // ── Delivery (what the client receives once paid) ─────────────────────────
  // One row per booking. The client-facing read is the `get_delivery_by_token` RPC,
  // which applies the paid-in-full gate in SQL — never re-implement that check here.
  /** The delivery attached to a booking (admin view), or null if none. */
  getDelivery(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("deliveries").select("id, booking_id, message, links, released_at, updated_at").eq("booking_id", bookingId).maybeSingle();
      if (error) {
        console.error("[BookingData] getDelivery:", error.message);
        return null;
      }
      return data ?? null;
    });
  }
  /** Create or replace the delivery content. Deliberately does NOT send `released_at`:
   *  PostgREST's upsert only updates the columns supplied, so editing the message or
   *  links can never silently re-lock (or unlock) an already-released delivery. */
  saveDelivery(orgId, bookingId, input) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.from("deliveries").upsert({
        org_id: orgId,
        booking_id: bookingId,
        message: input.message,
        links: input.links
      }, { onConflict: "booking_id" });
      if (error)
        return { error: error.message };
      return { ok: true };
    });
  }
  /** Manual override — show the delivery before the booking is paid in full (goodwill
   *  early delivery, and €0/comped bookings which can never read as "paid"). */
  setDeliveryReleased(orgId, bookingId, released) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.from("deliveries").upsert({
        org_id: orgId,
        booking_id: bookingId,
        released_at: released ? (/* @__PURE__ */ new Date()).toISOString() : null
      }, { onConflict: "booking_id" });
      if (error)
        return { error: error.message };
      return { ok: true };
    });
  }
  /** Clear the delivery in place (content + release). The row is kept, like resetInvoice —
   *  and it must be: an upsert can't resolve its ON CONFLICT target against a
   *  soft-deleted row, since `hide_deleted` makes that row invisible. */
  clearDelivery(orgId, bookingId) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.from("deliveries").upsert({
        org_id: orgId,
        booking_id: bookingId,
        message: null,
        links: [],
        released_at: null
      }, { onConflict: "booking_id" });
      if (error)
        return { error: error.message };
      return { ok: true };
    });
  }
  /** Admin "confirm now": create/refresh this booking's Google Calendar event immediately
   *  (instead of waiting for the client to pay/confirm). Awaited so the caller knows it ran. */
  /** Returns whether Google was actually reached, so a caller that tells the owner
   *  "Calendar updated" is not just guessing. */
  pushToCalendar(bookingId) {
    return __async(this, null, function* () {
      const { error } = yield bookingsDb.functions.invoke("sync-booking-event", { body: { bookingId } });
      if (error) {
        console.warn("[BookingData] pushToCalendar:", error.message);
        return false;
      }
      return true;
    });
  }
  /** Fire-and-forget: re-sync the booking's calendar event(s) to its current slots/title.
   *  `deleteEventIds` removes events orphaned by an edit (moved/removed time blocks). */
  syncBookingEvent(bookingId, deleteEventIds) {
    void bookingsDb.functions.invoke("sync-booking-event", { body: { bookingId, deleteEventIds } }).then(({ error }) => {
      if (error)
        console.warn("[BookingData] calendar sync failed:", error.message);
    });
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
  deleteBooking(bookingId, removeCalendarEvent, keepInvoice = true) {
    return __async(this, null, function* () {
      let calendarCleared = true;
      if (removeCalendarEvent) {
        const { data: data2, error: error2 } = yield bookingsDb.functions.invoke("cancel-booking", { body: { bookingId, refund: false } });
        if (error2)
          return { error: error2.message };
        calendarCleared = data2?.calendar_cleared !== false;
      }
      const { data, error } = yield bookingsDb.rpc("delete_booking", {
        p_booking: bookingId,
        p_keep_invoice: keepInvoice
      });
      if (error)
        return { error: error.message };
      yield this.fetchBookings();
      return { ok: true, calendarCleared, keptInvoice: data?.kept_invoice === true };
    });
  }
  /** The invoice attached to a booking, with its money resolved — so the delete prompt
   *  can name it and show what's at stake before anything is removed. */
  getInvoiceSummary(bookingId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("invoice_list").select("*").eq("booking_id", bookingId).order("number_seq", { ascending: true, nullsFirst: false }).limit(1).maybeSingle();
      if (error) {
        console.error("[BookingData] getInvoiceSummary:", error);
        return null;
      }
      return data ?? null;
    });
  }
  /** Cancel a booking (frees the slot + removes the calendar event); optional Stripe refund. */
  cancelBooking(bookingId, refund) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.functions.invoke("cancel-booking", { body: { bookingId, refund } });
      if (error)
        throw error;
      if (!data?.error)
        yield this.fetchBookings();
      return data ?? {};
    });
  }
  // ── Realtime ────────────────────────────────────────────────────────
  subscribeRealtime() {
    if (this.realtime)
      return;
    this.realtime = subscribeToChanges("admin-bookings", ["bookings", "payments"], () => void this.fetchBookings());
  }
  ngOnDestroy() {
    this.realtime?.destroy();
  }
  fetchBookings() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org) {
        this.bookings.set([]);
        this.hiddenByScope.set(0);
        return;
      }
      const query = this.scoped(bookingsDb.from("booking_summary").select("*").eq("org_id", org));
      const { data, error } = yield query.order("next_start_at", { ascending: false });
      if (error)
        console.error("[BookingData] fetchBookings:", error);
      this.bookings.set(data ?? []);
      void this.countHiddenByScope(org);
    });
  }
  countHiddenByScope(org) {
    return __async(this, null, function* () {
      const staff = this.auth.staffId();
      if (!staff) {
        this.hiddenByScope.set(0);
        return;
      }
      const { count, error } = yield bookingsDb.from("booking_summary").select("id", { count: "exact", head: true }).eq("org_id", org).or(`staff_id.neq.${staff},staff_id.is.null`);
      if (error) {
        console.warn("[BookingData] countHiddenByScope:", error.message);
        this.hiddenByScope.set(0);
        return;
      }
      this.hiddenByScope.set(count ?? 0);
    });
  }
  static {
    this.ACTIVE = ["booked", "in_progress", "done"];
  }
  /** Apply a tab's filter + sort to a booking_summary query (server-side). */
  /**
   * Narrow a query to the active worker, or leave it org-wide.
   *
   * Every scoped list goes through this rather than each page remembering to filter:
   * one of them forgetting is how a worker view ends up showing someone else's money.
   */
  scoped(q, column = "staff_id") {
    const staff = this.auth.staffId();
    return staff ? q.eq(column, staff) : q;
  }
  applyTabFilter(q, tab, nowIso) {
    const A = _BookingDataService.ACTIVE;
    switch (tab) {
      // Upcoming = happening now or still to come (real OR external), soonest first.
      // 'pending' belongs here: it is a real job the client has asked for, it holds the
      // worker's slot, and it must be visible and editable alongside everything else.
      // It simply has not been confirmed yet — ensureBookingEvent already refuses to put
      // a non-booked status on the calendar, so showing it here cannot leak it there.
      case "upcoming":
        return q.in("status", ["booked", "in_progress", "pending"]).gte("end_at", nowIso).order("next_start_at", { ascending: true });
      case "past":
        return q.eq("is_external", false).in("status", A).lt("end_at", nowIso).order("next_start_at", { ascending: false });
      case "pending":
        return q.eq("status", "pending").order("next_start_at", { ascending: true });
      case "unpaid":
        return q.eq("is_external", false).in("status", A).in("payment_status", ["unpaid", "partial"]).order("next_start_at", { ascending: true });
      case "paid":
        return q.eq("is_external", false).in("status", A).eq("payment_status", "paid").order("next_start_at", { ascending: false });
      case "external":
        return q.eq("is_external", true).order("next_start_at", { ascending: true });
      case "cancelled":
        return q.in("status", ["cancelled", "expired"]).order("next_start_at", { ascending: false });
      case "all":
        return q.order("next_start_at", { ascending: false });
    }
  }
  /** Fresh rows for one tab, optionally matching a search term — fetched on demand. */
  queryBookings(tab, search = "") {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      if (tab === "deleted")
        return [];
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      let q = this.applyTabFilter(this.scoped(bookingsDb.from("booking_summary").select("*").eq("org_id", org)), tab, nowIso);
      const s = search.trim().replace(/[,()]/g, " ").trim();
      if (s)
        q = q.or(`booking_ref.ilike.%${s}%,client_name.ilike.%${s}%,title.ilike.%${s}%`);
      const { data, error } = yield q;
      if (error) {
        console.error("[BookingData] queryBookings:", error);
        return [];
      }
      return data ?? [];
    });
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
  queryBookingsInPeriod(period, search = "") {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      let q = this.scoped(bookingsDb.from("booking_summary").select("*").eq("org_id", org)).order("next_start_at", { ascending: false });
      const { from, to } = widen(period);
      if (from)
        q = q.gte("start_at", from);
      if (to)
        q = q.lte("start_at", `${to}T23:59:59.999Z`);
      const s = search.trim().replace(/[,()]/g, " ").trim();
      if (s)
        q = q.or(`booking_ref.ilike.%${s}%,client_name.ilike.%${s}%,title.ilike.%${s}%`);
      const { data, error } = yield q;
      if (error) {
        console.error("[BookingData] queryBookingsInPeriod:", error);
        return [];
      }
      return data ?? [];
    });
  }
  /** Per-tab counts (for the tab badges) — one HEAD count query per tab, in parallel. */
  bookingTabCounts() {
    return __async(this, null, function* () {
      const empty = { upcoming: 0, pending: 0, unpaid: 0, paid: 0, past: 0, external: 0, cancelled: 0, all: 0, deleted: 0 };
      const org = this.auth.orgId();
      if (!org)
        return empty;
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      const tabs = ["upcoming", "pending", "unpaid", "paid", "past", "external", "cancelled", "all"];
      const results = yield Promise.all(tabs.map((tab) => this.applyTabFilter(this.scoped(bookingsDb.from("booking_summary").select("*", { count: "exact", head: true }).eq("org_id", org)), tab, nowIso)));
      const counts = __spreadValues({}, empty);
      tabs.forEach((tab, i) => {
        counts[tab] = results[i].count ?? 0;
      });
      return counts;
    });
  }
  /**
   * Clients with their job count and what they owe, from `client_summary` (§35).
   * Org-wide on purpose, like the plain client list: a client record belongs to the
   * organisation, not to whoever happened to shoot for them.
   */
  getClientSummary() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org)
        return [];
      const { data, error } = yield bookingsDb.from("client_summary").select("*").eq("org_id", org).order("name");
      if (error) {
        console.error("[BookingData] getClientSummary:", error);
        return [];
      }
      return data ?? [];
    });
  }
  fetchClients() {
    return __async(this, null, function* () {
      const org = this.auth.orgId();
      if (!org) {
        this.clients.set([]);
        return;
      }
      const { data, error } = yield bookingsDb.from("clients").select("*").eq("org_id", org).order("name");
      if (error)
        console.error("[BookingData] fetchClients:", error);
      this.clients.set(data ?? []);
    });
  }
  static {
    this.\u0275fac = function BookingDataService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BookingDataService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BookingDataService, factory: _BookingDataService.\u0275fac });
  }
};

export {
  onScopeChange,
  PERIOD_LABELS,
  resolvePeriod,
  periodLabel,
  inPeriod,
  inPeriodAt,
  subscribeToChanges,
  BookingDataService
};
//# sourceMappingURL=chunk-ONKPIJGZ.js.map
