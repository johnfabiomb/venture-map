export type BookingStatus = 'draft' | 'pending' | 'hold' | 'booked' | 'in_progress' | 'done' | 'cancelled' | 'expired';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'external';
export type PaymentMethod = 'card' | 'cash' | 'revolut' | 'bank' | 'other';

/** The bookings-list tabs — each maps to a server-side filtered query (booking_summary). */
/** `deleted` is unlike the rest: its rows come from an RPC rather than `booking_summary`,
 *  because the hide_deleted RESTRICTIVE policy blocks a normal read of a deleted row. */
export type BookingTab = 'upcoming' | 'pending' | 'unpaid' | 'paid' | 'past' | 'external' | 'cancelled' | 'all' | 'deleted';

/** One payment against a booking. A booking can have many (deposit + partials + final). */
/**
 * What a manual payment settles: a booking, an invoice, or an invoice of a booking.
 * A standalone invoice has no booking, so it can only be named by its invoice id.
 */
export interface PaymentTarget {
  bookingId?: string | null;
  invoiceId?: string | null;
}

export interface Payment {
  id: string;
  amount: number;
  method: PaymentMethod;
  note: string | null;
  status: string;            // 'completed' | 'pending' | 'refunded'
  paid_at: string | null;
  created_at: string;
  stripe_payment_intent_id: string | null;
  /** Present when read by invoice (getInvoicePayments): what to resync after a removal. */
  booking_id?: string | null;
}

export interface BookingSummary {
  id: string;
  booking_ref: string;
  title: string;
  start_at: string;
  end_at: string;
  price_total: number;
  price_expenses: number;
  price_revenue: number;
  status: BookingStatus;
  payment_status: PaymentStatus;
  slot_count: number;        // number of time blocks (>1 = split across times/days)
  /** The block that matters NOW: the first one that hasn't finished, or the last one once
   *  they all have. `start_at`/`end_at` span the whole booking, so on a multi-block job
   *  they keep pointing at the first block long after it has been and gone. Display and
   *  sorting both use these. */
  next_start_at: string;
  next_end_at: string;
  /** Blocks still to come — 0 once the job is over. The "+N more" badge uses this; it
   *  cannot use slot_count, which never shrinks. */
  upcoming_slot_count: number;
  /** What this job cost — sum of its `expenses` rows. `price_revenue` is price_total
   *  minus this, so the two always agree. */
  expenses_total: number;
  total_paid: number;
  client_id: string | null;
  client_name: string | null;
  client_email: string | null;
  service_name: string | null;
  staff_name: string | null;
  is_external: boolean;
  /** Sold by the business, carried out by somebody outside it (§44). The job is real —
   *  client, price, invoice, delivery owed — but it spends none of the team's hours, so
   *  its time blocks do not reserve the worker and never refuse another job. */
  outsourced: boolean;
  google_event_id: string | null;
  /** Where the job happens. */
  location: string | null;
  /** How many work tasks cover this job (many-to-many via work_item_bookings). */
  work_count: number;
  /** The LEAST advanced stage across them — what is still owed. Null when none. */
  work_status: 'to_edit' | 'editing' | 'to_deliver' | 'delivered' | null;
  /** Who ENTERED this booking (§26) — an internal audit trail, never shown to a client.
   *  Null for anything created before the trail existed, or by the system (a webhook).
   *  NB `created_by` on the table is a different, pre-existing TEXT field ('admin' |
   *  'client') that drives slot blocking — this is `created_by_user`. */
  created_by_user: string | null;
  created_by_name: string | null;
  /** §45. Divided with somebody else on the team. */
  is_shared: boolean;
}

/** Raw editable columns of a booking — used by the admin edit form. */
export interface EditableBooking {
  id: string;
  org_id: string;
  booking_ref: string;
  staff_id: string;
  service_id: string | null;
  client_id: string | null;
  contact_name: string | null;   // one-off "quick" customer name when there's no client row
  title: string;
  description: string | null;   // client-facing work description (shown on the pay page + invoice)
  start_at: string;
  end_at: string;
  price_total: number;
  location: string | null;
  notes: string | null;
  status: BookingStatus;
  allow_card: boolean;
  allow_inperson: boolean;
  deposit_percent: number | null;   // per-booking override; null = inherit org default
  deposit_allowed: boolean | null;  // per-booking override; null = inherit org default
  needs_production: boolean;         // on the Work board (post-production) when true
  outsourced: boolean;               // §44 — somebody outside the team does it; reserves no time
  /**
   * How much the Google Calendar event may say.
   *   'full'    — client, total, payment state, progress, internal notes.
   *   'minimal' — work brief, client, service, ref only.
   * A calendar event has ONE description that every attendee reads, so this is what makes
   * it safe to invite a second shooter or the client to the event itself.
   */
  calendar_detail: 'full' | 'minimal';
  /** §45. How much of a SHARED job's money the other people on it may read. */
  share_detail: 'full' | 'own' | 'none';
  /** Google event colour id (1–11). Null = the organisation's default (§32). */
  calendar_color_id: string | null;
}

/** One time block of a booking (a booking can have several, across days). */
export interface BookingSlot {
  start: string;   // UTC ISO
  end: string;     // UTC ISO
  /** What this block is — "Pre-shoot planning", "Filming day". Optional; when set it
   *  becomes part of the Google Calendar event title so a multi-block job is readable. */
  label?: string | null;
  /** Who owns the block (§30): the booking, or the job's post-production ticket. Absent
   *  means 'shoot' — most callers only ever deal with the booking's own blocks. */
  kind?: 'shoot' | 'work';
  /** §45. WHOSE block this is, when a job is shared. Absent = the booking's own worker,
   *  which is every block that existed before shared jobs did. The no-overlap guard is
   *  partitioned by worker, so two people on the same hours are two reservations. */
  staff_id?: string | null;
}

/** A worker's occupied time range — feeds the admin availability picker's busy slots. */
export interface WorkerBusy {
  /** What is occupying the time. A work block is reserved post-production, not a job. */
  kind: 'booking' | 'work';
  id: string;
  start_at: string;
  end_at: string;
  title: string;
  status: BookingStatus;
  clientName: string | null;
  /** Set when this slot has already been pushed to (or imported from) Google. Used to
   *  dedupe a live Google read against what the DB already knows, so one event is never
   *  counted twice. */
  googleEventId: string | null;
}

export interface Client {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  vat_number: string | null;
  billing_address: string | null;
  notes: string | null;
  created_at: string;
}

/**
 * A client plus what they are WORTH and whether they owe anything, from the
 * `client_summary` view (§35).
 *
 * The money arrives computed: a component must never re-derive what is owed, or the
 * Clients page and the Invoices page start disagreeing about the same client.
 */
export interface ClientSummary extends Client {
  org_id: string;
  jobs: number;
  last_job_at: string | null;
  billed: number;
  paid: number;
  outstanding: number;
  overdue: number;
  /** Has enough on file (email + billing address) to actually send an invoice. */
  billable: boolean;
}
