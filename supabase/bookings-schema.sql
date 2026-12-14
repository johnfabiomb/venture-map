-- ============================================================================
-- JM BOOKINGS — FULL SCHEMA (MULTI-TENANT)  ·  single source of truth
-- ============================================================================
-- This one file builds the entire booking database, multi-tenant from day one,
-- and seeds the first organization (johnfabiomb) with John Montaño as the only
-- worker and two services. It is the single source of truth — all columns are
-- defined inline on their tables (no incremental ALTERs).
--
-- ⚠️  Running the RESET section DROPS every booking table (all data). Review
--     before applying to a live project.
--
-- Tenancy model:
--   organizations → org_members (owner|admin|staff) + platform_admins
--   staff (workers, one shared calendar each) → staff_services (M2M, per-pairing
--   working hours) → services (fixed duration + price)
--   clients / bookings / payments / booking_links all carry org_id.
--   Double-booking is prevented PER WORKER (staff_id) — services on the same
--   worker share the calendar; different workers may overlap.
-- ============================================================================

-- ── 0. RESET (comment out to keep data) ────────────────────────────────────
DROP VIEW  IF EXISTS public.booking_summary CASCADE;
DROP TABLE IF EXISTS public.deliveries      CASCADE;
DROP TABLE IF EXISTS public.invoice_lines   CASCADE;   -- before invoices (FK)
DROP TABLE IF EXISTS public.invoice_counters CASCADE;
DROP TABLE IF EXISTS public.invoices        CASCADE;
DROP TABLE IF EXISTS public.work_items      CASCADE;
DROP TABLE IF EXISTS public.tasks           CASCADE;
DROP TABLE IF EXISTS public.payments        CASCADE;
DROP TABLE IF EXISTS public.booking_links   CASCADE;
DROP TABLE IF EXISTS public.booking_slots   CASCADE;
DROP TABLE IF EXISTS public.bookings        CASCADE;
DROP TABLE IF EXISTS public.clients         CASCADE;
DROP TABLE IF EXISTS public.staff_services  CASCADE;
DROP TABLE IF EXISTS public.services        CASCADE;
DROP TABLE IF EXISTS public.staff           CASCADE;
DROP TABLE IF EXISTS public.org_members     CASCADE;
DROP TABLE IF EXISTS public.platform_admins CASCADE;
DROP TABLE IF EXISTS public.organizations   CASCADE;


-- ── 1. Extensions & enums ──────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS btree_gist;

DO $$ BEGIN CREATE TYPE booking_status AS ENUM
  ('draft','pending','hold','booked','in_progress','done','cancelled','expired');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN CREATE TYPE payment_type AS ENUM ('deposit','full');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN CREATE TYPE payment_status AS ENUM
  ('pending','processing','completed','failed','refunded');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;


-- ── 2. Tenancy tables ──────────────────────────────────────────────────────
CREATE TABLE public.organizations (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug           TEXT UNIQUE NOT NULL,
  name           TEXT NOT NULL,
  timezone       TEXT NOT NULL DEFAULT 'Europe/Malta',
  currency       TEXT NOT NULL DEFAULT 'EUR',
  booking_params JSONB NOT NULL DEFAULT
    '{"hold_minutes":15,"min_lead_minutes":120,"buffer_minutes":0,"deposit_percent":30,"cash_allowed":true}',
  -- Feature flags (e.g. work_board) and the printable-invoice identity (legal_name,
  -- address, vat_number, vat_rate, invoice_prefix, invoice_footer …) — both per-org JSONB.
  features       JSONB NOT NULL DEFAULT '{}',
  invoice_details JSONB NOT NULL DEFAULT '{}',
  -- Invoicing BEHAVIOUR + email sending: payment_terms_days, email_from,
  -- email_from_name, email_reply_to, email_bcc_self, templates{invoice,reminder}.
  --
  -- Deliberately a SEPARATE blob from invoice_details, and this is load-bearing:
  -- private._invoice_bundle returns `org.invoice_details` WHOLESALE, and
  -- get_invoice_by_token is GRANT EXECUTE … TO anon — so every key in invoice_details
  -- is readable by anyone holding a share link. Nothing in invoice_settings is ever
  -- returned by a token RPC. Keep it that way.
  invoice_settings JSONB NOT NULL DEFAULT '{}',
  -- Stripe Connect: the org's connected account + onboarding flags + optional platform
  -- fee (basis points). These are payout-critical → service-role-write-only (see §14).
  -- NULL stripe_account_id ⇒ charge on the platform account (single-account fallback).
  stripe_account_id        TEXT,
  stripe_charges_enabled   BOOLEAN NOT NULL DEFAULT false,
  stripe_details_submitted BOOLEAN NOT NULL DEFAULT false,
  application_fee_bps      INT NOT NULL DEFAULT 0 CHECK (application_fee_bps BETWEEN 0 AND 10000),
  status         TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','suspended')),
  created_at     TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.platform_admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.org_members (
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role       TEXT NOT NULL CHECK (role IN ('owner','admin','staff')),
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (org_id, user_id)
);

CREATE TABLE public.staff (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name        TEXT NOT NULL,
  email       TEXT,
  is_bookable BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now(),
  deleted_at  TIMESTAMPTZ             -- soft delete (see §18); NULL = live
);
CREATE UNIQUE INDEX staff_org_user_key ON public.staff(org_id, user_id) WHERE user_id IS NOT NULL;

CREATE TABLE public.services (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  -- Variable-duration pricing. Exact tiers + a flat rate for hours beyond the top tier:
  --   price(H) = tier[H].price  OR  (largest tier <= H).price + (H - that tier) * extra_hour_price
  -- e.g. Drone: tiers 1=100,2=190,3=270,4=350 + 80/extra ;  Camera: tier 1=80 + 80/extra (flat 80/h)
  pricing     JSONB NOT NULL DEFAULT '{"tiers":[{"hours":1,"price":0}],"extra_hour_price":0}',
  min_hours   INT NOT NULL DEFAULT 1 CHECK (min_hours > 0),
  max_hours   INT NOT NULL DEFAULT 8 CHECK (max_hours >= min_hours),
  is_active   BOOLEAN NOT NULL DEFAULT true,
  task_template JSONB NOT NULL DEFAULT '[]',  -- default Work-board checklist seeded onto a card
  created_at  TIMESTAMPTZ DEFAULT now(),
  deleted_at  TIMESTAMPTZ
);

-- Which worker offers which service, with that pairing's bookable window.
-- working_hours shape: { "default":[{"start":8,"end":18}], "0".."6":..., "overrides":{...} }
CREATE TABLE public.staff_services (
  staff_id      UUID NOT NULL REFERENCES public.staff(id) ON DELETE CASCADE,
  service_id    UUID NOT NULL REFERENCES public.services(id) ON DELETE CASCADE,
  working_hours JSONB,
  deleted_at    TIMESTAMPTZ,
  PRIMARY KEY (staff_id, service_id)
);


-- ── 3. Domain tables ───────────────────────────────────────────────────────
CREATE TABLE public.clients (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id         UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name            TEXT NOT NULL,
  email           TEXT,
  phone           TEXT,
  company         TEXT,
  vat_number      TEXT,
  billing_address TEXT,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT now(),
  deleted_at      TIMESTAMPTZ
);
CREATE UNIQUE INDEX clients_org_user_key ON public.clients(org_id, user_id) WHERE user_id IS NOT NULL;

CREATE TABLE public.bookings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  staff_id        UUID NOT NULL REFERENCES public.staff(id) ON DELETE RESTRICT,
  service_id      UUID REFERENCES public.services(id) ON DELETE SET NULL,
  -- A booking identifies its customer EITHER by a real client row (client_id — the
  -- reusable, invoiceable CRM relationship with company/VAT) OR by a one-off typed
  -- name (contact_name — a "walk-in"/quick booking never persisted to the clients
  -- table). The booking_has_name CHECK enforces exactly that for new/edited rows;
  -- external (imported calendar) blocks are exempt — they're nameless time holds.
  client_id       UUID REFERENCES public.clients(id) ON DELETE SET NULL,
  contact_name    TEXT,
  booking_ref     TEXT NOT NULL,
  title           TEXT NOT NULL,
  description     TEXT,
  location        TEXT,
  start_at        TIMESTAMPTZ NOT NULL,
  end_at          TIMESTAMPTZ NOT NULL,
  price_total     NUMERIC(10,2) NOT NULL DEFAULT 0,
  price_expenses  NUMERIC(10,2) NOT NULL DEFAULT 0,
  status          booking_status NOT NULL DEFAULT 'booked',
  hold_expires_at TIMESTAMPTZ,
  created_by      TEXT NOT NULL DEFAULT 'admin' CHECK (created_by IN ('admin','client')),
  -- Which payment options the client sees on the /book/:token link. "Pay later"
  -- (in-person: cash/Revolut/bank) is ALWAYS a request the admin confirms; paying by
  -- card auto-confirms. A booking created tentative (status 'pending', created_by
  -- 'admin') is held until the admin confirms it.
  allow_card      BOOLEAN NOT NULL DEFAULT true,
  allow_inperson  BOOLEAN NOT NULL DEFAULT true,
  google_event_id TEXT,
  is_external     BOOLEAN NOT NULL DEFAULT false,
  -- §44. Sold by this business, carried out by somebody outside it. A real job in
  -- every other respect (client, price, invoice, delivery owed) that spends none of
  -- the team's hours, so its slots do not reserve the worker. See §44 for why this is
  -- a flag here rather than a status, and why `blocking` is still never set by hand.
  outsourced      BOOLEAN NOT NULL DEFAULT false,
  notes           TEXT,
  -- Per-booking deposit override; NULL ⇒ inherit the org default (booking_params).
  -- deposit_percent is whole-percent; deposit amount = price_total * pct/100.
  deposit_percent INT     CHECK (deposit_percent BETWEEN 1 AND 100),
  deposit_allowed BOOLEAN,
  -- Work board: needs_production opts the booking in; production_status is the stage
  -- (mirrored onto the linked work_items card for the calendar "Progress" line).
  needs_production  BOOLEAN NOT NULL DEFAULT false,
  production_status TEXT CHECK (production_status IN ('to_edit','editing','to_deliver','delivered')),
  -- How much this job's Google Calendar event is allowed to say.
  --   full    — everything: client, total, payment state, progress, internal notes.
  --   minimal — the work brief, service, location and ref ONLY.
  -- A Google event has ONE description shared by every attendee, so the moment you invite a
  -- second shooter or the client to the event they read whatever is in it. 'minimal' is what
  -- makes that safe. Defaults from organizations.booking_params.calendar_detail.
  --
  -- TEXT + CHECK rather than a boolean ON PURPOSE: a boolean cannot grow. Adding a third
  -- level later (say 'client_facing') is one value in this CHECK, not a column migration on
  -- data that is already in use.
  calendar_detail TEXT NOT NULL DEFAULT 'full'
    CHECK (calendar_detail IN ('full','minimal')),
  -- §45. How much of a SHARED job's money the other people on it may read:
  --   full — the whole breakdown: client total, every deduction, everyone's share.
  --   own  — their own share and their own deductions, nothing of anyone else's.
  --   none — the time and the brief; no money at all.
  -- Per job for the same reason calendar_detail is: one shoot is a true partnership and
  -- the next is a day rate the other person has no business auditing. Admins see all.
  share_detail TEXT NOT NULL DEFAULT 'own'
    CHECK (share_detail IN ('full','own','none')),
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now(),
  deleted_at      TIMESTAMPTZ,            -- soft delete (see §18); cascades to children
  UNIQUE (org_id, booking_ref),
  CONSTRAINT booking_has_name CHECK (client_id IS NOT NULL OR contact_name IS NOT NULL OR is_external)
);

-- Concurrency is enforced PER WORKER on booking_slots: a booking occupies one or more
-- time blocks, and booking_slots_no_overlap (below) forbids overlapping blocking slots
-- for a worker. bookings.start_at/end_at is the ENVELOPE (earliest start → latest end).
CREATE TABLE public.booking_slots (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  -- Nullable since §23: a slot belongs to a booking OR to a work item (reserved
  -- post-production time). Exactly one, enforced by booking_slots_owner_one_of.
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  work_item_id UUID REFERENCES public.work_items(id) ON DELETE CASCADE,
  staff_id   UUID NOT NULL REFERENCES public.staff(id) ON DELETE RESTRICT,
  start_at   TIMESTAMPTZ NOT NULL,
  end_at     TIMESTAMPTZ NOT NULL,
  blocking   BOOLEAN NOT NULL DEFAULT true,   -- mirrors booking status (reserves the worker)
  -- What this block IS — "Pre-shoot planning", "Filming day", "Editing". Free text, not an
  -- enum, deliberately: a fixed list would be wrong the first time a job doesn't fit it, and
  -- the calendar only needs a human-readable name. Surfaced in the event TITLE, so a job with
  -- several blocks stops showing as identical "(1/2)" / "(2/2)" entries.
  label      TEXT,
  google_event_id TEXT,                       -- per-slot Google Calendar event
  created_at TIMESTAMPTZ DEFAULT now(),
  deleted_at TIMESTAMPTZ                       -- soft delete; a deleted slot frees the time
);
CREATE INDEX booking_slots_booking_idx ON public.booking_slots(booking_id);
CREATE INDEX booking_slots_staff_idx   ON public.booking_slots(staff_id);

-- A slot reserves the worker while its booking is in a blocking status OR it's an
-- ADMIN-created tentative booking (status 'pending', created_by 'admin'): the admin
-- deliberately picked that time, so it's held until they confirm/decline. Self-serve
-- client cash-requests (created_by 'client') stay NON-blocking — many clients may
-- request the same slot and the first one approved wins.
CREATE OR REPLACE FUNCTION public.slot_set_blocking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  SELECT (status IN ('hold','booked','in_progress','done')
          OR (status = 'pending' AND created_by = 'admin')) INTO NEW.blocking
    FROM public.bookings WHERE id = NEW.booking_id;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS booking_slots_blocking ON public.booking_slots;
CREATE TRIGGER booking_slots_blocking BEFORE INSERT ON public.booking_slots
  FOR EACH ROW EXECUTE FUNCTION public.slot_set_blocking();

-- Status change on a booking frees/reserves all its slots.
CREATE OR REPLACE FUNCTION public.bookings_sync_slot_blocking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  UPDATE public.booking_slots
     SET blocking = (NEW.status IN ('hold','booked','in_progress','done')
                     OR (NEW.status = 'pending' AND NEW.created_by = 'admin'))
   WHERE booking_id = NEW.id;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS bookings_blocking_after ON public.bookings;
CREATE TRIGGER bookings_blocking_after AFTER UPDATE OF status ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.bookings_sync_slot_blocking();

-- A worker can't be double-booked across any slot. SQLSTATE 23P01 on conflict.
ALTER TABLE public.booking_slots ADD CONSTRAINT booking_slots_no_overlap
  EXCLUDE USING gist (staff_id WITH =, tstzrange(start_at, end_at, '[)') WITH &&)
  WHERE (blocking AND deleted_at IS NULL);   -- a soft-deleted booking frees its slot

ALTER TABLE public.booking_slots ENABLE ROW LEVEL SECURITY;
CREATE POLICY bs_admin ON public.booking_slots FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_slots TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_slots TO service_role;  -- Edge Functions (calendar sync, cancel, purge)

-- ── §45 tables: a job two people share ────────────────────────────────────
-- Defined here, beside the other tables, because booking_summary (§9) reads them.
-- Their policies, triggers and every function that divides the money are in §45.
-- One row per person per booking. The booking keeps its single `staff_id` (the LEAD:
-- whose job it is, who invoices it, whose mailbox it leaves from) because a hundred
-- things depend on it; these rows say how the money divides, which is a different
-- question and deliberately a different table.
--
-- Hard-deleted and re-inserted on save, like `booking_slots` — these are the job's
-- current arrangement, not a ledger. The money itself lives in invoices and payments,
-- which are soft-deleted and keep their history.
CREATE TABLE IF NOT EXISTS public.booking_shares (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  -- RESTRICT, never CASCADE: removing someone from the roster must not silently
  -- re-divide money on jobs already done. The share has to be settled by hand first.
  staff_id   UUID NOT NULL REFERENCES public.staff(id) ON DELETE RESTRICT,
  share_pct  NUMERIC(5,2) NOT NULL CHECK (share_pct >= 0 AND share_pct <= 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (booking_id, staff_id)
);
CREATE INDEX IF NOT EXISTS booking_shares_booking_idx ON public.booking_shares(booking_id);
CREATE INDEX IF NOT EXISTS booking_shares_staff_idx   ON public.booking_shares(staff_id);

-- What comes off before the division, and whose it is.
--
-- `staff_id` IS THE WHOLE POINT:
--   NULL      → SHARED. Comes off the job total first, so everyone carries it together.
--               €1,000 job, €150 shared, 50/50 → €425 each.
--   a worker  → PERSONAL. Comes off that one person's share after the division.
--               €1,000 job, 50/50 → €500 each, then their €150 leaves them €350.
-- The same €150 therefore means two different things depending on this column, which is
-- precisely the distinction the owner asked for ("the tax is on my side").
--
-- `amount` OR `pct`, never both: tax is a rate, a fuel bill is a number, and forcing
-- either into the other shape is how a 18% line silently stops following the price.
-- A pct resolves against the JOB TOTAL (the base below), not against the pot, because
-- that is what a tax rate means.
--
-- NOT the expenses ledger (§22), deliberately. An expense answers "what did the business
-- spend" and belongs in the P&L whether or not anybody shares the job. A deduction here
-- answers "what comes off before we divide", which is a question only a shared job has.
-- Recording a real cost in both is a legitimate thing to do and means both are true.
CREATE TABLE IF NOT EXISTS public.booking_deductions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  label      TEXT NOT NULL CHECK (btrim(label) <> ''),
  amount     NUMERIC(10,2) CHECK (amount >= 0),
  pct        NUMERIC(5,2)  CHECK (pct >= 0 AND pct <= 100),
  staff_id   UUID REFERENCES public.staff(id) ON DELETE RESTRICT,
  position   INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT booking_deduction_one_measure CHECK (num_nonnulls(amount, pct) = 1)
);
CREATE INDEX IF NOT EXISTS booking_deductions_booking_idx ON public.booking_deductions(booking_id);

-- Atomic create/update of a booking + its slots (envelope = min/max of slots).
-- p_slots = [{ "start": iso, "end": iso }, …]. SQLSTATE 23P01 propagates on overlap.
CREATE OR REPLACE FUNCTION public.create_booking(p_booking jsonb, p_slots jsonb)
RETURNS TABLE (id uuid, booking_ref text)
LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE v_id uuid; v_org uuid; v_staff uuid; v_start timestamptz; v_end timestamptz; v_slot jsonb;
BEGIN
  v_org := (p_booking->>'org_id')::uuid; v_staff := (p_booking->>'staff_id')::uuid;
  SELECT min((e->>'start')::timestamptz), max((e->>'end')::timestamptz) INTO v_start, v_end
    FROM jsonb_array_elements(p_slots) e;
  IF v_start IS NULL THEN RAISE EXCEPTION 'no_slots'; END IF;
  INSERT INTO bookings (org_id, staff_id, service_id, client_id, contact_name, title, description,
    start_at, end_at, price_total, price_expenses, status, created_by,
    allow_card, allow_inperson, deposit_allowed, deposit_percent, needs_production, is_external,
    outsourced, location, notes,
    calendar_detail, calendar_color_id)
  VALUES (v_org, v_staff, (p_booking->>'service_id')::uuid, (p_booking->>'client_id')::uuid,
    NULLIF(p_booking->>'contact_name',''),
    p_booking->>'title', p_booking->>'description', v_start, v_end,
    (p_booking->>'price_total')::numeric, COALESCE((p_booking->>'price_expenses')::numeric, 0),
    COALESCE(p_booking->>'status','booked')::booking_status, COALESCE(p_booking->>'created_by','admin'),
    COALESCE((p_booking->>'allow_card')::boolean, true), COALESCE((p_booking->>'allow_inperson')::boolean, true),
    COALESCE((p_booking->>'deposit_allowed')::boolean, true), COALESCE((p_booking->>'deposit_percent')::int, 30),
    COALESCE((p_booking->>'needs_production')::boolean, false), COALESCE((p_booking->>'is_external')::boolean, false),
    COALESCE((p_booking->>'outsourced')::boolean, false),
    p_booking->>'location', p_booking->>'notes',
    -- Explicit value wins; otherwise the org's default; otherwise 'full' (today's behaviour,
    -- so nothing changes for a caller that knows nothing about this field).
    COALESCE(NULLIF(p_booking->>'calendar_detail',''),
             (SELECT o.booking_params->>'calendar_detail' FROM organizations o WHERE o.id = v_org),
             'full'),
    -- NULL means "the org default", resolved when the event is written (§32) rather than
    -- frozen here — but an explicit choice is stored and wins for ever.
    NULLIF(p_booking->>'calendar_color_id',''))
  RETURNING bookings.id INTO v_id;
  FOR v_slot IN SELECT e FROM jsonb_array_elements(p_slots) e LOOP
    -- §45. The block's OWN worker when one is named, the booking's otherwise — which is
    -- byte-for-byte what this did before. booking_slots_no_overlap is partitioned by
    -- staff_id, so a second person on the same hours is a second reservation, not a clash.
    INSERT INTO booking_slots (org_id, booking_id, staff_id, start_at, end_at, label)
    VALUES (v_org, v_id, COALESCE(NULLIF(v_slot->>'staff_id','')::uuid, v_staff),
            (v_slot->>'start')::timestamptz, (v_slot->>'end')::timestamptz,
            NULLIF(v_slot->>'label',''));
  END LOOP;
  RETURN QUERY SELECT v_id, b.booking_ref FROM bookings b WHERE b.id = v_id;
END $$;
GRANT EXECUTE ON FUNCTION public.create_booking(jsonb,jsonb) TO authenticated;

-- Returns the google_event_ids of OLD time blocks no longer in the new slot set — the caller
-- (sync-booking-event) deletes them so a moved/removed block doesn't leave a stale calendar event.
CREATE OR REPLACE FUNCTION public.update_booking(p_booking_id uuid, p_booking jsonb, p_slots jsonb)
RETURNS text[] LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE v_org uuid; v_staff uuid; v_start timestamptz; v_end timestamptz; v_slot jsonb; v_old jsonb; v_orphans text[];
        v_was_client uuid; v_was_contact text; v_was_staff uuid;
BEGIN
  -- Captured BEFORE the UPDATE below overwrites them: §43 needs to know what the
  -- booking's identity USED to be to tell an invoice that was following it from one
  -- deliberately pointed somewhere else.
  SELECT org_id, client_id, contact_name, staff_id
    INTO v_org, v_was_client, v_was_contact, v_was_staff
    FROM bookings WHERE id = p_booking_id;
  v_staff := (p_booking->>'staff_id')::uuid;
  SELECT min((e->>'start')::timestamptz), max((e->>'end')::timestamptz) INTO v_start, v_end
    FROM jsonb_array_elements(p_slots) e;
  IF v_start IS NULL THEN RAISE EXCEPTION 'no_slots'; END IF;
  -- Snapshot the slot→event mapping so unchanged blocks keep their Google Calendar event
  -- (matched by exact start/end) instead of being recreated/orphaned on every edit.
  -- §45: keyed on the WORKER too. Two people filming the same hours are two blocks with
  -- identical start/end, and matching on time alone handed both of them the same event id.
  SELECT COALESCE(jsonb_agg(jsonb_build_object('s', start_at, 'e', end_at, 'w', staff_id,
                                               'g', google_event_id)), '[]'::jsonb)
    INTO v_old FROM booking_slots WHERE booking_id = p_booking_id;
  -- Events for OLD blocks not present in the NEW slot set → orphans for the caller to delete.
  SELECT COALESCE(array_agg(o->>'g'), '{}') INTO v_orphans
    FROM jsonb_array_elements(v_old) o
    WHERE o->>'g' IS NOT NULL
      AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(p_slots) e
        WHERE (e->>'start')::timestamptz = (o->>'s')::timestamptz
          AND (e->>'end')::timestamptz = (o->>'e')::timestamptz
          -- Taking a person OFF a shared job orphans THEIR event and leaves the other
          -- person's alone, which is the only reading that empties the right diary.
          AND COALESCE(NULLIF(e->>'staff_id','')::uuid, v_staff) = (o->>'w')::uuid);
  DELETE FROM booking_slots WHERE booking_id = p_booking_id;
  UPDATE bookings SET staff_id=v_staff, service_id=(p_booking->>'service_id')::uuid,
    client_id=(p_booking->>'client_id')::uuid, contact_name=NULLIF(p_booking->>'contact_name',''),
    title=p_booking->>'title', description=p_booking->>'description',
    start_at=v_start, end_at=v_end, price_total=(p_booking->>'price_total')::numeric,
    allow_card=COALESCE((p_booking->>'allow_card')::boolean,true), allow_inperson=COALESCE((p_booking->>'allow_inperson')::boolean,true),
    deposit_allowed=COALESCE((p_booking->>'deposit_allowed')::boolean,true), deposit_percent=COALESCE((p_booking->>'deposit_percent')::int,30),
    needs_production=COALESCE((p_booking->>'needs_production')::boolean,false), is_external=false,
    location=p_booking->>'location', notes=p_booking->>'notes',
    -- Patch-style: only overwritten when the caller actually sends a value, so an edit from
    -- a screen that doesn't know about this field can't silently reset it to 'full' and
    -- re-expose the money on a job the owner had deliberately made minimal.
    calendar_detail=COALESCE(NULLIF(p_booking->>'calendar_detail',''), calendar_detail),
    -- PATCHED, not replaced: an edit that does not mention the colour must not clear a
    -- choice already made, which is how every other field on this UPDATE behaves.
    calendar_color_id=CASE WHEN p_booking ? 'calendar_color_id'
                           THEN NULLIF(p_booking->>'calendar_color_id','')
                           ELSE calendar_color_id END,
    -- §44. PATCHED for the same reason: a screen that does not know about outsourcing
    -- must not quietly bring a handed-on job back onto the owner's own hours. Setting
    -- it back to false re-reserves the time and can fail with 23P01 if that time has
    -- since been sold — which refuses the edit, and is the right answer.
    outsourced=CASE WHEN p_booking ? 'outsourced'
                    THEN COALESCE((p_booking->>'outsourced')::boolean, false)
                    ELSE outsourced END
  WHERE id=p_booking_id;

  -- ── §43. THE INVOICE FOLLOWS THE BOOKING'S CLIENT AND WORKER ───────────
  -- An invoice carries its OWN client_id/staff_id/contact_name, seeded from the booking
  -- by save_invoice and never touched again: the booking form sends only line items, and
  -- save_invoice PATCHES. So changing a booking's client left its invoice billing the
  -- previous one for good — wrong name, wrong VAT number, wrong billing address, and the
  -- send dialog pre-filling the previous client's email. Worse for the worker, because
  -- that is who the job's earnings count toward and, under §37, whose mailbox it goes
  -- out from.
  --
  -- The invoice carrying its own copy is deliberate and stays (it is what lets a detached
  -- invoice still name who it bills). What was missing is keeping them in step while the
  -- booking still exists.
  --
  -- ⚠ Only invoices that were still TRACKING the booking are moved: `IS NOT DISTINCT
  -- FROM` the value the booking held a moment ago. An invoice deliberately pointed at
  -- another client or credited to another worker has diverged on purpose and is left
  -- exactly where it is — per field, so re-pointing the client never also re-credits the
  -- worker.
  --
  -- ⚠ Not a void invoice (withdrawn: it is the historical record of what was withdrawn)
  -- and not one already PAID (someone has settled it; who it billed is now a fact, not a
  -- preference). Both are visible on the Invoices page, so a drift left behind here is
  -- one the owner can see and fix by hand.
  --
  -- The record_history trigger logs this like any other change, so an invoice that moves
  -- says so in its own history rather than appearing to have always been that way.
  IF (p_booking->>'client_id')::uuid        IS DISTINCT FROM v_was_client
     OR NULLIF(p_booking->>'contact_name','') IS DISTINCT FROM v_was_contact
     OR v_staff                              IS DISTINCT FROM v_was_staff THEN
    UPDATE invoices i SET
      client_id    = CASE WHEN i.client_id IS NOT DISTINCT FROM v_was_client
                          THEN (p_booking->>'client_id')::uuid ELSE i.client_id END,
      contact_name = CASE WHEN i.client_id IS NOT DISTINCT FROM v_was_client
                          THEN NULLIF(p_booking->>'contact_name','') ELSE i.contact_name END,
      staff_id     = CASE WHEN i.staff_id  IS NOT DISTINCT FROM v_was_staff
                          THEN v_staff ELSE i.staff_id END
    WHERE i.booking_id = p_booking_id
      AND i.deleted_at IS NULL
      AND i.status <> 'void'
      AND NOT EXISTS (SELECT 1 FROM payments p
                       WHERE p.invoice_id = i.id AND p.status = 'completed'
                         AND p.deleted_at IS NULL);
  END IF;

  FOR v_slot IN SELECT e FROM jsonb_array_elements(p_slots) e LOOP
    INSERT INTO booking_slots (org_id, booking_id, staff_id, start_at, end_at, label, google_event_id)
    VALUES (v_org, p_booking_id, COALESCE(NULLIF(v_slot->>'staff_id','')::uuid, v_staff),
      (v_slot->>'start')::timestamptz, (v_slot->>'end')::timestamptz,
      NULLIF(v_slot->>'label',''),
      (SELECT o->>'g' FROM jsonb_array_elements(v_old) o
        WHERE (o->>'s')::timestamptz = (v_slot->>'start')::timestamptz
          AND (o->>'e')::timestamptz = (v_slot->>'end')::timestamptz
          AND (o->>'w')::uuid = COALESCE(NULLIF(v_slot->>'staff_id','')::uuid, v_staff)
          AND o->>'g' IS NOT NULL LIMIT 1));
  END LOOP;
  RETURN v_orphans;
END $$;
GRANT EXECUTE ON FUNCTION public.update_booking(uuid,jsonb,jsonb) TO authenticated;

CREATE TABLE public.payments (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id                   UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  -- Nullable since §15: a payment may settle a standalone invoice with no booking.
  -- `invoice_id` + the payments_has_parent CHECK are added in §15c (invoices is
  -- defined later). Every Edge Function still inserts booking_id only — the
  -- set_payment_invoice trigger fills invoice_id in, which is precisely why none
  -- of the Stripe/webhook/calendar functions needed changing.
  booking_id               UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  amount                   NUMERIC(10,2) NOT NULL,
  type                     payment_type   NOT NULL,
  status                   payment_status NOT NULL DEFAULT 'pending',
  method                   TEXT NOT NULL DEFAULT 'card' CHECK (method IN ('card','cash','revolut','bank','other')),
  note                     TEXT,                          -- free label for manual payments ("deposit", "final", …)
  stripe_payment_intent_id TEXT UNIQUE,
  stripe_account_id        TEXT,
  paid_at                  TIMESTAMPTZ,
  created_at               TIMESTAMPTZ DEFAULT now(),
  deleted_at               TIMESTAMPTZ
);

-- A booking can have many payments (deposit + partials + final). total_paid in
-- booking_summary sums all completed ones; outstanding = price_total − total_paid.

CREATE TABLE public.booking_links (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  token      TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'),
  expires_at TIMESTAMPTZ,
  is_active  BOOLEAN NOT NULL DEFAULT true,
  opened_at  TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  deleted_at TIMESTAMPTZ
);


-- ── 4. Indexes ─────────────────────────────────────────────────────────────
CREATE INDEX bookings_org_idx        ON public.bookings(org_id);
CREATE INDEX bookings_staff_idx      ON public.bookings(staff_id);
CREATE INDEX bookings_start_idx      ON public.bookings(start_at);
CREATE INDEX bookings_status_idx     ON public.bookings(status);
-- Cover the client/service FKs (booking_summary joins + ON DELETE SET NULL scans).
CREATE INDEX bookings_client_idx     ON public.bookings(client_id);
CREATE INDEX bookings_service_idx    ON public.bookings(service_id);
CREATE INDEX clients_org_idx         ON public.clients(org_id);
CREATE INDEX payments_booking_idx    ON public.payments(booking_id);
CREATE INDEX booking_links_token_idx ON public.booking_links(token);
CREATE INDEX booking_links_booking_idx ON public.booking_links(booking_id);  -- lookup link by booking
CREATE INDEX services_org_idx        ON public.services(org_id);
CREATE INDEX staff_org_idx           ON public.staff(org_id);
CREATE INDEX staff_services_service_idx ON public.staff_services(service_id);  -- reverse of the (staff_id,service_id) PK


-- ── 5. Triggers ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER
LANGUAGE plpgsql AS $$ BEGIN NEW.updated_at := now(); RETURN NEW; END $$;

DROP TRIGGER IF EXISTS bookings_updated_at ON public.bookings;
CREATE TRIGGER bookings_updated_at BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Per-ORG booking ref (BK-YYYY-NNN, numbered within the org).
-- SECURITY DEFINER so the MAX scan sees ALL bookings incl. soft-deleted ones — otherwise the
-- restrictive hide_deleted RLS hides them and a deleted row's ref gets reused → UNIQUE violation.
CREATE OR REPLACE FUNCTION public.set_booking_ref() RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public AS $$
DECLARE y TEXT := to_char(now(),'YYYY'); seq INT;
BEGIN
  IF NEW.booking_ref IS NULL OR NEW.booking_ref = '' THEN
    SELECT COALESCE(MAX(CAST(SPLIT_PART(booking_ref,'-',3) AS INT)),0)+1 INTO seq
      FROM public.bookings WHERE org_id = NEW.org_id AND booking_ref LIKE 'BK-'||y||'-%';
    NEW.booking_ref := 'BK-'||y||'-'||LPAD(seq::text,3,'0');
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS bookings_set_ref ON public.bookings;
CREATE TRIGGER bookings_set_ref BEFORE INSERT ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_booking_ref();


-- ── 6. Membership & helper functions (SECURITY DEFINER) ────────────────────
CREATE OR REPLACE FUNCTION public.is_platform_admin() RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT EXISTS (SELECT 1 FROM platform_admins WHERE user_id = auth.uid());
$$;

CREATE OR REPLACE FUNCTION public.current_org_ids() RETURNS SETOF UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT org_id FROM org_members WHERE user_id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.is_org_member(p_org UUID) RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT EXISTS (SELECT 1 FROM org_members WHERE org_id=p_org AND user_id=auth.uid());
$$;

CREATE OR REPLACE FUNCTION public.is_org_admin(p_org UUID) RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT EXISTS (SELECT 1 FROM org_members
                 WHERE org_id=p_org AND user_id=auth.uid() AND role IN ('owner','admin'));
$$;

CREATE OR REPLACE FUNCTION public.current_staff_id(p_org UUID) RETURNS UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT id FROM staff WHERE org_id=p_org AND user_id=auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.current_client_id(p_org UUID) RETURNS UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT id FROM clients WHERE org_id=p_org AND user_id=auth.uid();
$$;


-- ── 7. Availability (per worker — shared calendar across services) ─────────
CREATE OR REPLACE FUNCTION public.get_busy_ranges(
  p_staff_id UUID, range_start TIMESTAMPTZ, range_end TIMESTAMPTZ
) RETURNS TABLE (start_at TIMESTAMPTZ, end_at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT s.start_at, s.end_at FROM booking_slots s JOIN bookings b ON b.id = s.booking_id
  WHERE s.staff_id = p_staff_id AND s.deleted_at IS NULL AND b.deleted_at IS NULL
    AND ( b.status IN ('booked','in_progress','done')
          OR (b.status = 'hold' AND b.hold_expires_at > now()) )
    AND s.start_at < range_end AND s.end_at > range_start;
$$;


-- ── 8. Client RPCs (org-scoped, server-authoritative) ──────────────────────
CREATE OR REPLACE FUNCTION public.upsert_my_client(
  p_org UUID, p_name TEXT, p_email TEXT, p_company TEXT, p_vat TEXT, p_address TEXT
) RETURNS UUID
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_uid UUID := auth.uid(); v_cid UUID;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  SELECT id INTO v_cid FROM clients WHERE org_id=p_org AND user_id=v_uid;
  IF v_cid IS NULL THEN
    SELECT id INTO v_cid FROM clients
      WHERE org_id=p_org AND user_id IS NULL AND lower(email)=lower(p_email)
      ORDER BY created_at LIMIT 1;
    IF v_cid IS NOT NULL THEN UPDATE clients SET user_id=v_uid WHERE id=v_cid; END IF;
  END IF;
  IF v_cid IS NULL THEN
    INSERT INTO clients (org_id, user_id, name, email, company, vat_number, billing_address)
      VALUES (p_org, v_uid, p_name, p_email, NULLIF(p_company,''), NULLIF(p_vat,''), NULLIF(p_address,''))
      RETURNING id INTO v_cid;
  ELSE
    UPDATE clients SET name=p_name, email=p_email, company=NULLIF(p_company,''),
      vat_number=NULLIF(p_vat,''), billing_address=NULLIF(p_address,'') WHERE id=v_cid;
  END IF;
  RETURN v_cid;
END $$;

-- Price for a service at a given number of hours (server-authoritative).
-- Exact tier match wins; otherwise (largest tier <= hours) + extra-hour rate.
CREATE OR REPLACE FUNCTION public.service_price(p_service UUID, p_hours INT)
RETURNS NUMERIC
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE pr JSONB; base_hours INT; base_price NUMERIC; extra NUMERIC;
BEGIN
  SELECT pricing INTO pr FROM services WHERE id = p_service;
  IF pr IS NULL THEN RETURN NULL; END IF;
  SELECT (t->>'price')::numeric INTO base_price
    FROM jsonb_array_elements(pr->'tiers') t WHERE (t->>'hours')::int = p_hours;
  IF base_price IS NOT NULL THEN RETURN base_price; END IF;
  SELECT (t->>'hours')::int, (t->>'price')::numeric INTO base_hours, base_price
    FROM jsonb_array_elements(pr->'tiers') t WHERE (t->>'hours')::int <= p_hours
    ORDER BY (t->>'hours')::int DESC LIMIT 1;
  IF base_price IS NULL THEN RETURN NULL; END IF;       -- below the minimum tier
  extra := COALESCE((pr->>'extra_hour_price')::numeric, 0);
  RETURN base_price + (p_hours - base_hours) * extra;
END $$;

-- Cash request: hours + price come from the service (client can't tamper).
CREATE OR REPLACE FUNCTION public.create_booking_request(
  p_org UUID, p_staff UUID, p_service UUID, p_start TIMESTAMPTZ, p_hours INT, p_notes TEXT DEFAULT NULL
) RETURNS TABLE (id UUID, booking_ref TEXT)
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_client UUID; v_price NUMERIC; v_name TEXT; v_min INT; v_max INT;
BEGIN
  v_client := public.current_client_id(p_org);
  IF v_client IS NULL THEN RAISE EXCEPTION 'no client profile'; END IF;
  IF p_start <= now() THEN RAISE EXCEPTION 'start must be in the future'; END IF;
  SELECT s.name, s.min_hours, s.max_hours INTO v_name, v_min, v_max
    FROM services s WHERE s.id=p_service AND s.org_id=p_org AND s.is_active;
  IF v_name IS NULL THEN RAISE EXCEPTION 'invalid service'; END IF;
  IF p_hours < v_min OR p_hours > v_max THEN RAISE EXCEPTION 'invalid duration'; END IF;
  IF NOT EXISTS (SELECT 1 FROM staff_services ss JOIN staff s ON s.id=ss.staff_id
                 WHERE ss.staff_id=p_staff AND ss.service_id=p_service AND s.org_id=p_org) THEN
    RAISE EXCEPTION 'worker does not offer this service';
  END IF;
  v_price := public.service_price(p_service, p_hours);
  RETURN QUERY
  INSERT INTO bookings (org_id, staff_id, service_id, client_id, title, start_at, end_at,
                        price_total, status, created_by, notes)
  VALUES (p_org, p_staff, p_service, v_client, v_name || ' (' || p_hours || 'h)', p_start,
          p_start + make_interval(hours => p_hours), v_price, 'pending', 'client', p_notes)
  RETURNING bookings.id, bookings.booking_ref;
END $$;


-- ── 9. Admin dashboard view (org admins only) ──────────────────────────────
CREATE VIEW public.booking_summary AS
SELECT
  b.id, b.org_id, b.booking_ref, b.staff_id, b.service_id, b.client_id,
  b.title, b.start_at, b.end_at, b.price_total, b.price_expenses,
  -- price_expenses is the legacy column: nothing has ever written it and no UI can. Real
  -- costs live in `expenses` (§22). Both are subtracted so an old value, if one ever
  -- appeared, still counts rather than silently inflating revenue.
  b.price_total - b.price_expenses
    - (SELECT COALESCE(SUM(e.amount),0) FROM public.expenses e
        WHERE e.booking_id = b.id AND e.deleted_at IS NULL) AS price_revenue,
  b.status, b.google_event_id, b.is_external, b.created_by,
  st.name AS staff_name, s.name AS service_name,
  COALESCE(c.name, b.contact_name) AS client_name, c.email AS client_email,
  (SELECT COUNT(*) FROM public.booking_slots bs WHERE bs.booking_id = b.id AND bs.deleted_at IS NULL) AS slot_count,
  COALESCE(SUM(p.amount) FILTER (WHERE p.status='completed' AND p.deleted_at IS NULL),0) AS total_paid,
  CASE
    WHEN b.is_external THEN 'external'
    WHEN COALESCE(SUM(p.amount) FILTER (WHERE p.status='completed' AND p.deleted_at IS NULL),0) >= b.price_total
         AND b.price_total > 0 THEN 'paid'
    WHEN COALESCE(SUM(p.amount) FILTER (WHERE p.status='completed' AND p.deleted_at IS NULL),0) > 0 THEN 'partial'
    ELSE 'unpaid'
  END AS payment_status,
  -- The block that MATTERS NOW. start_at/end_at span the whole booking, so a job with
  -- planning on Tuesday and filming on Friday reported Tuesday all week.
  COALESCE(ns.start_at, b.start_at) AS next_start_at,
  COALESCE(ns.end_at,   b.end_at)   AS next_end_at,
  (SELECT COUNT(*) FROM public.booking_slots bs
     WHERE bs.booking_id = b.id AND bs.deleted_at IS NULL AND bs.end_at > now()) AS upcoming_slot_count,
  -- What this job COST. Drives profit-per-job on the booking page.
  (SELECT COALESCE(SUM(e.amount),0) FROM public.expenses e
     WHERE e.booking_id = b.id AND e.deleted_at IS NULL) AS expenses_total,
  -- Where the job happens. "Where" is a core fact of a filming job and was the one thing
  -- the summary could not answer, so the detail page had no way to show it.
  b.location,
  -- Post-production at a glance. Reads work_item_bookings, so a job covered by a single
  -- "edit the whole week" task counts it — work_items.booking_id could only ever name one.
  (SELECT COUNT(*) FROM public.work_item_bookings wb
     JOIN public.work_items wi ON wi.id = wb.work_item_id AND wi.deleted_at IS NULL
    WHERE wb.booking_id = b.id) AS work_count,
  -- The LEAST advanced stage, because that is what is still owed. A job whose edit is
  -- delivered but whose grade has not started is not "delivered".
  (SELECT wi.production_status FROM public.work_item_bookings wb
     JOIN public.work_items wi ON wi.id = wb.work_item_id AND wi.deleted_at IS NULL
    -- Ordered by the STAGE's own sort (§24), not a hardcoded list: stages are rows now
    -- and a new one would otherwise sort last and be reported as the outstanding work.
    LEFT JOIN public.work_stages ws
           ON ws.org_id = wi.org_id AND ws.key = wi.production_status AND ws.deleted_at IS NULL
    WHERE wb.booking_id = b.id
    ORDER BY COALESCE(ws.sort, 999)
    LIMIT 1) AS work_status,
  -- Who entered this booking. An INTERNAL audit trail only — see §26; nothing about it
  -- reaches the client's invoice.
  b.created_by_user,
  public.creator_label(b.org_id, b.created_by_user) AS created_by_name,
  -- §44. Sold and handed on. Appended like every other column added here, because
  -- CREATE OR REPLACE VIEW can only add at the end.
  b.outsourced,
  -- §45. Carried out and divided with somebody else on the team. Appended for the same
  -- reason; the list needs it to tell a shared job apart at a glance.
  EXISTS (SELECT 1 FROM public.booking_shares sh WHERE sh.booking_id = b.id) AS is_shared
FROM public.bookings b
LEFT JOIN public.staff    st ON st.id = b.staff_id
LEFT JOIN public.services s  ON s.id  = b.service_id
LEFT JOIN public.clients  c  ON c.id  = b.client_id
LEFT JOIN public.payments p  ON p.booking_id = b.id
LEFT JOIN LATERAL (
  SELECT bs.start_at, bs.end_at
    FROM public.booking_slots bs
   WHERE bs.booking_id = b.id AND bs.deleted_at IS NULL
   ORDER BY (bs.end_at > now()) DESC,
            CASE WHEN bs.end_at > now() THEN bs.start_at END ASC,
            bs.start_at DESC
   LIMIT 1
) ns ON TRUE
WHERE (public.is_org_admin(b.org_id) OR public.is_platform_admin()) AND b.deleted_at IS NULL
GROUP BY b.id, st.id, s.id, c.id, ns.start_at, ns.end_at;


-- ── 10. Row-Level Security ─────────────────────────────────────────────────
ALTER TABLE public.organizations   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.org_members     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_services  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_links   ENABLE ROW LEVEL SECURITY;

-- organizations: members read their org; org admin updates it; platform admin all
CREATE POLICY org_read   ON public.organizations FOR SELECT
  USING (public.is_org_member(id) OR public.is_platform_admin());
CREATE POLICY org_update ON public.organizations FOR UPDATE
  USING (public.is_org_admin(id) OR public.is_platform_admin());

-- platform_admins: read own row only
CREATE POLICY pa_read ON public.platform_admins FOR SELECT USING (user_id = auth.uid());

-- org_members: read own membership; org admins manage their org's members
CREATE POLICY mem_read ON public.org_members FOR SELECT
  USING (user_id = auth.uid() OR public.is_org_admin(org_id) OR public.is_platform_admin());
CREATE POLICY mem_admin ON public.org_members FOR ALL
  USING (public.is_org_admin(org_id) OR public.is_platform_admin())
  WITH CHECK (public.is_org_admin(org_id) OR public.is_platform_admin());

-- staff / services / staff_services: org members read; org admins manage
CREATE POLICY staff_read  ON public.staff FOR SELECT USING (public.is_org_member(org_id));
CREATE POLICY staff_admin ON public.staff FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
CREATE POLICY svc_read    ON public.services FOR SELECT USING (public.is_org_member(org_id));
CREATE POLICY svc_admin   ON public.services FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
CREATE POLICY ss_read     ON public.staff_services FOR SELECT
  USING (EXISTS (SELECT 1 FROM staff s WHERE s.id=staff_id AND public.is_org_member(s.org_id)));
CREATE POLICY ss_admin    ON public.staff_services FOR ALL
  USING (EXISTS (SELECT 1 FROM staff s WHERE s.id=staff_id AND public.is_org_admin(s.org_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM staff s WHERE s.id=staff_id AND public.is_org_admin(s.org_id)));

-- clients: org admin all; a client reads/updates/inserts their own row
CREATE POLICY cl_admin   ON public.clients FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
CREATE POLICY cl_self_r  ON public.clients FOR SELECT USING (user_id = auth.uid());
CREATE POLICY cl_self_u  ON public.clients FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY cl_self_i  ON public.clients FOR INSERT WITH CHECK (user_id = auth.uid());

-- bookings: org admin all; staff read own; client read own; client insert pending/hold; token read
CREATE POLICY bk_admin   ON public.bookings FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
CREATE POLICY bk_staff_r ON public.bookings FOR SELECT
  USING (staff_id = public.current_staff_id(org_id));
CREATE POLICY bk_client_r ON public.bookings FOR SELECT
  USING (client_id = public.current_client_id(org_id));
CREATE POLICY bk_client_i ON public.bookings FOR INSERT
  WITH CHECK (client_id = public.current_client_id(org_id)
              AND created_by = 'client' AND status IN ('pending','hold'));
-- NOTE: there is deliberately NO token-read policy here. RLS cannot see the client's
-- `.eq('token', …)` filter, so any such policy is token-LESS in practice — it once let
-- anyone with the publishable key enumerate every booking behind an active link. Public
-- token access goes through get_booking_by_token / get_invoice_by_token /
-- get_delivery_by_token (SECURITY DEFINER), where the token IS a predicate.

-- payments: org admin all; client reads payments on their own bookings
CREATE POLICY pay_admin  ON public.payments FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
-- Two arms, because a payment can belong to a booking, an invoice, or both. The invoice
-- arm is load-bearing: delete_booking(keep) and any future detach set payments.booking_id
-- to NULL, and `NULL IN (…)` is NULL → false, so a booking-only policy silently locked a
-- client out of reading their OWN payment (their /pay/success receipt went blank).
-- Names are qualified — the unqualified form is the tautology class documented at §15.
CREATE POLICY pay_client_r ON public.payments FOR SELECT
  USING (
    booking_id IN (SELECT b.id FROM public.bookings b
                    WHERE b.client_id = public.current_client_id(b.org_id))
    OR invoice_id IN (SELECT i.id FROM public.invoices i
                       WHERE i.client_id = public.current_client_id(i.org_id))
  );

-- booking_links: org admin only. No token policy — see the note above bookings; the
-- public pay flow resolves tokens inside SECURITY DEFINER functions instead.
CREATE POLICY bl_admin ON public.booking_links FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));


-- ── 11. Grants ─────────────────────────────────────────────────────────────
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON
  public.organizations, public.org_members, public.staff, public.services,
  public.staff_services, public.clients, public.bookings, public.payments,
  public.booking_links TO authenticated;
GRANT SELECT ON public.platform_admins, public.booking_summary TO authenticated;

-- anon gets NO table grants. Everything public is served through SECURITY DEFINER RPCs
-- (get_booking_by_token / get_invoice_by_token / get_delivery_by_token, get_busy_ranges,
-- service_price) or Edge Functions running as service_role. Granting anon SELECT on
-- bookings/booking_links is what made pay-link tokens enumerable — don't reintroduce it.
-- (On an existing database: REVOKE SELECT ON public.bookings, public.booking_links FROM anon;)

GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

GRANT EXECUTE ON FUNCTION
  public.is_platform_admin(), public.current_org_ids(), public.is_org_member(UUID),
  public.is_org_admin(UUID), public.current_staff_id(UUID), public.current_client_id(UUID),
  public.upsert_my_client(UUID,TEXT,TEXT,TEXT,TEXT,TEXT),
  public.create_booking_request(UUID,UUID,UUID,TIMESTAMPTZ,INT,TEXT)
  TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_busy_ranges(UUID,TIMESTAMPTZ,TIMESTAMPTZ) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.service_price(UUID,INT) TO anon, authenticated;


-- ── 12. SEED — first organization: johnfabiomb ─────────────────────────────
-- John's auth user id (creator@johnfabiomb.com), verified in the live project.
DO $$
DECLARE
  v_uid    UUID := '4594a5c1-ad28-40e3-a166-0d641544b3cc';
  v_org    UUID;
  v_staff  UUID;
  v_drone  UUID;
  v_camera UUID;
BEGIN
  INSERT INTO organizations (slug, name) VALUES ('johnfabiomb','John F. Montaño')
    RETURNING id INTO v_org;

  INSERT INTO platform_admins (user_id) VALUES (v_uid) ON CONFLICT DO NOTHING;
  INSERT INTO org_members (org_id, user_id, role) VALUES (v_org, v_uid, 'owner');

  INSERT INTO staff (org_id, user_id, name, email)
    VALUES (v_org, v_uid, 'John Montaño', 'creator@johnfabiomb.com')
    RETURNING id INTO v_staff;

  -- Drone: 1h 100, 2h 190, 3h 270, 4h 350, then +80/extra hour.
  INSERT INTO services (org_id, name, description, pricing, min_hours, max_hours)
    VALUES (v_org, 'Drone Pilot Filming', 'Aerial / FPV drone filming.',
      '{"tiers":[{"hours":1,"price":100},{"hours":2,"price":190},{"hours":3,"price":270},{"hours":4,"price":350}],"extra_hour_price":80}',
      1, 8)
    RETURNING id INTO v_drone;
  -- Camera: flat 80/hour.
  INSERT INTO services (org_id, name, description, pricing, min_hours, max_hours)
    VALUES (v_org, 'Camera Filming', 'On-the-ground camera filming.',
      '{"tiers":[{"hours":1,"price":80}],"extra_hour_price":80}',
      1, 12)
    RETURNING id INTO v_camera;

  -- John offers both. Drone = daytime only; Camera = 24h. (Same shared calendar.)
  INSERT INTO staff_services (staff_id, service_id, working_hours) VALUES
    (v_staff, v_drone,  '{"default":[{"start":8,"end":18}]}'),
    (v_staff, v_camera, '{"default":[{"start":0,"end":24}]}');
END $$;


-- ── 13. Work board (production to-do) ──────────────────────────────────────
-- The Work board (to_edit → editing → to_deliver → delivered) is a list of
-- work_items (§13a); a card may link to a booking or stand alone. Tasks are a
-- checklist on a card. (Columns bookings.needs_production/production_status,
-- services.task_template and organizations.features are defined on their tables.)
CREATE TABLE public.tasks (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  is_done    BOOLEAN NOT NULL DEFAULT false,
  due_at     TIMESTAMPTZ,
  sort       INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  done_at    TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ
);
CREATE INDEX tasks_org_idx     ON public.tasks(org_id);
CREATE INDEX tasks_booking_idx ON public.tasks(booking_id);
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY tasks_admin ON public.tasks FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tasks TO authenticated;

-- A booking joins the Work board only when explicitly marked `needs_production`
-- (and never if it's an imported/external calendar event). Clearing the flag
-- (or it being external) removes it from the board.
CREATE OR REPLACE FUNCTION public.set_production_status() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.is_external OR NOT COALESCE(NEW.needs_production, false) THEN
    NEW.production_status := NULL;
  ELSIF NEW.status IN ('booked','in_progress','done') AND NEW.production_status IS NULL THEN
    NEW.production_status := 'to_edit';
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS bookings_production_before ON public.bookings;
CREATE TRIGGER bookings_production_before BEFORE INSERT OR UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_production_status();


-- ── 13a. Work items (the Work board's unit) ────────────────────────────────
-- The Work board is its own list of cards (Trello-style). A card MAY link to a
-- booking (carrying its client/service/date) or stand alone (a personal reminder
-- with no booking). This replaces the old "one card per needs_production booking"
-- coupling: cards are now created/deleted explicitly, so deleting a card never
-- touches the booking, and you can make your own cards with no job attached.
CREATE TABLE public.work_items (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id            UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id        UUID REFERENCES public.bookings(id) ON DELETE CASCADE,   -- null = standalone
  title             TEXT NOT NULL,
  production_status TEXT NOT NULL DEFAULT 'to_edit'
                    CHECK (production_status IN ('to_edit','editing','to_deliver','delivered')),
  -- Backlog vs board: NULL = in the Backlog (waiting); set = pulled onto the active
  -- board. A card is also "active" once its booking has ended (computed in work_board),
  -- so future shoots sit in the Backlog and surface automatically when they're over.
  activated_at      TIMESTAMPTZ,
  assignee_id       UUID REFERENCES public.staff(id) ON DELETE SET NULL,  -- Trello-style owner
  due_at            TIMESTAMPTZ,                                          -- deliver-by date
  sort              INT NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ DEFAULT now(),
  deleted_at        TIMESTAMPTZ
);
CREATE INDEX work_items_org_idx      ON public.work_items(org_id);
CREATE INDEX work_items_booking_idx  ON public.work_items(booking_id);
CREATE INDEX work_items_assignee_idx ON public.work_items(assignee_id);
ALTER TABLE public.work_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY work_items_admin ON public.work_items FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_items TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_items TO service_role;  -- created after the blanket service_role grant, so grant explicitly

-- The board reads tasks by work_item_id; booking_id stays for back-compat. (Added
-- after work_items so the FK target exists.)
ALTER TABLE public.tasks ADD COLUMN work_item_id UUID REFERENCES public.work_items(id) ON DELETE CASCADE;
CREATE INDEX tasks_work_item_idx ON public.tasks(work_item_id);

-- Create a card (optionally linked to a booking, whose service task-template is
-- seeded once). SECURITY INVOKER so RLS still scopes writes to the caller's org.
CREATE OR REPLACE FUNCTION public.create_work_item(p_org uuid, p_booking uuid, p_title text)
RETURNS public.work_items LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE v_item public.work_items; v_btitle text; v_svc uuid; tmpl jsonb; t text;
BEGIN
  IF p_booking IS NOT NULL THEN
    SELECT title, service_id INTO v_btitle, v_svc FROM bookings WHERE id = p_booking AND org_id = p_org;
  END IF;
  -- Standalone to-do → straight onto the board; booking-linked → Backlog until the
  -- shoot passes (work_board auto-activates it then) or it's pulled in manually.
  INSERT INTO work_items (org_id, booking_id, title, activated_at)
  VALUES (p_org, p_booking, COALESCE(NULLIF(btrim(p_title),''), v_btitle, 'Untitled'),
          CASE WHEN p_booking IS NULL THEN now() ELSE NULL END)
  RETURNING * INTO v_item;

  -- ⚠ The join row is NOT optional. `work_items.booking_id` records the ORIGINATING
  -- booking, but every reader of "which jobs does this task cover" uses the many-to-many
  -- `work_item_bookings` (§23): the work editor's job picker, the calendar event's "For:"
  -- list, and booking_summary.work_count. §23 backfilled the join table once from
  -- booking_id and this function was never updated to keep writing it — so a card created
  -- from a booking carried booking_id, showed NO linked job in its own editor, and left
  -- the job off its calendar event. Live on BK-2026-113.
  IF p_booking IS NOT NULL THEN
    INSERT INTO work_item_bookings (org_id, work_item_id, booking_id)
    VALUES (p_org, v_item.id, p_booking)
    ON CONFLICT DO NOTHING;
  END IF;

  IF v_svc IS NOT NULL THEN
    SELECT task_template INTO tmpl FROM services WHERE id = v_svc;
    FOR t IN SELECT jsonb_array_elements_text(COALESCE(tmpl,'[]'::jsonb)) LOOP
      INSERT INTO tasks (org_id, work_item_id, booking_id, title) VALUES (p_org, v_item.id, p_booking, t);
    END LOOP;
  END IF;
  RETURN v_item;
END $$;
GRANT EXECUTE ON FUNCTION public.create_work_item(uuid,uuid,text) TO authenticated;

-- Board read model: each card with its booking date, whether it's active (on the board
-- vs Backlog), and resolved client/service/assignee names. is_active is dynamic — a
-- future shoot's card flips to active the moment its booking ends, with no cron.
CREATE OR REPLACE VIEW public.work_board AS
SELECT
  w.id, w.org_id, w.booking_id, w.title, w.production_status, w.sort,
  w.activated_at, w.assignee_id, w.due_at, w.created_at,
  b.start_at AS booking_start_at, b.end_at AS booking_end_at,
  (w.activated_at IS NOT NULL OR (b.end_at IS NOT NULL AND b.end_at < now())) AS is_active,
  COALESCE(c.name, b.contact_name) AS client_name,
  s.name  AS service_name,
  st.name AS assignee_name
FROM public.work_items w
LEFT JOIN public.bookings b  ON b.id  = w.booking_id
LEFT JOIN public.clients  c  ON c.id  = b.client_id
LEFT JOIN public.services s  ON s.id  = b.service_id
LEFT JOIN public.staff    st ON st.id = w.assignee_id
WHERE (public.is_org_admin(w.org_id) OR public.is_platform_admin()) AND w.deleted_at IS NULL;
GRANT SELECT ON public.work_board TO authenticated;


-- ── 14. Stripe Connect — payout-critical column security ───────────────────
-- The connected-account columns are defined on `organizations` (§2). Each org
-- connects its OWN Standard account; charges go directly on it with an optional
-- platform fee. The platform secret key stays an Edge Function secret — never
-- stored here. stripe_account_id IS NULL ⇒ charge on the platform account.
--
-- SECURITY: org admins must NOT be able to write payout-critical fields.
-- The org_update RLS policy lets an admin UPDATE their org row, and `authenticated`
-- held a TABLE-level UPDATE grant — together that allowed an admin to set
-- `stripe_account_id` (redirecting every payout to an account they control) or flip
-- `stripe_charges_enabled` to bypass onboarding. Postgres RLS is row-level only, so
-- we enforce column-level privileges instead: revoke the blanket UPDATE and grant it
-- back ONLY on the safe, admin-editable columns. The stripe_* / fee columns are then
-- writable solely by `service_role` (Edge Functions via the service key, which holds
-- GRANT ALL above and bypasses RLS). Defence-in-depth: even a compromised admin JWT
-- cannot touch where the money lands.
REVOKE UPDATE ON public.organizations FROM authenticated;
GRANT  UPDATE (name, timezone, currency, booking_params, features, invoice_details,
               invoice_settings, calendar_id, calendar_mirror)
  ON public.organizations TO authenticated;
-- ⚠ ADDING A COLUMN HERE IS NOT OPTIONAL. The blanket UPDATE was revoked above, so a new
-- organizations column is invisible to admin writes until it is named in this list — and
-- the failure is SILENT: PostgREST updates zero rows and returns no error, so Settings
-- reports "saved" while nothing persists.


-- ── Notes on deposit & invoicing config (columns defined on their tables) ──
-- Deposit policy has two layers: the ORG DEFAULT (booking_params.deposit_percent +
-- deposit_allowed, JSONB) and a PER-BOOKING override (bookings.deposit_percent /
-- deposit_allowed; NULL ⇒ inherit). The override is stored explicitly so changing the
-- org default later never alters an existing payment link.
-- organizations.invoice_details (JSONB) holds the printable-invoice identity:
--   { legal_name, address, phone, email, vat_number, vat_registered, vat_rate (def 18),
--     invoice_prefix (def 'INV'), invoice_footer }. Invoice no. = booking_ref with the
--   prefix swapped (BK-2026-007 → INV-2026-007). When vat_registered is false (Article 11)
--   no VAT is charged; when true, prices are VAT-inclusive and the net/VAT/gross breakdown
--   shows. Admins may edit invoice_details (§14 grant); stripe_* stays service-role-only.


-- ── 15. Invoices — the money record ────────────────────────────────────────
-- An invoice is the unit of MONEY; a booking is the unit of WORK IN THE CALENDAR.
-- An invoice MAY link to a booking (the common case, still 1:1) or stand alone —
-- work billed with no time slot, which is how a self-employed owner actually
-- works. It carries its own client / worker / service / date so it survives its
-- booking being deleted, and so earnings can be reported per worker and per
-- service. `booking_id` is therefore NULLABLE.
--
-- `line_items` JSONB is the LEGACY representation and is still dual-written by
-- save_invoice, because _invoice_bundle, the public invoice page and
-- payment-success all read it. `invoice_lines` (§15b) is the normalised truth
-- used for per-service reporting. Don't drop the JSONB until every reader moves.
CREATE TABLE public.invoices (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id  UUID REFERENCES public.bookings(id) ON DELETE CASCADE,   -- NULL = standalone
  -- The invoice's own identity, denormalised so it outlives the booking.
  client_id   UUID REFERENCES public.clients(id)  ON DELETE SET NULL,
  staff_id    UUID REFERENCES public.staff(id)    ON DELETE SET NULL,  -- money survives a worker row going away
  service_id  UUID REFERENCES public.services(id) ON DELETE SET NULL,  -- header-level attribution (reporting groups by LINE)
  contact_name TEXT,                                -- one-off customer, mirrors bookings.contact_name
  title        TEXT,
  service_date DATE,                                -- when the work happened (drives "work done" earnings)
  line_items  JSONB NOT NULL DEFAULT '[]'::jsonb,   -- legacy mirror of invoice_lines
  notes       TEXT,
  issue_date  DATE,
  -- When payment is expected. MATERIALISED at issue time by save_invoice from
  -- organizations.invoice_settings.payment_terms_days, not computed on read — changing
  -- the org's default terms later must never move the due date on a document a client
  -- already holds. NULL on a draft (nothing has been issued to anyone yet).
  due_date    DATE,
  amount_expenses NUMERIC(10,2) NOT NULL DEFAULT 0, -- the seam a future expenses/VAT module plugs into
  -- One continuous series per org+year (INV-YYYY-NNN), assigned by save_invoice.
  -- NULL until issued, so drafts never consume a number.
  number_year INT,
  number_seq  INT,
  status      TEXT CHECK (status IS NULL OR status IN ('draft','issued','void')),
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now(),
  -- NOTE: deliberately NO unique constraint on booking_id. A booking can carry SEVERAL
  -- invoices — a deposit and a final, or a supplementary one raised when scope grows
  -- after the first was already sent (an issued invoice is a document the client holds;
  -- you don't edit it, you issue another). Dropping it was only safe once the PostgREST
  -- .upsert({onConflict:'booking_id'}) that relied on it as an arbiter had been replaced
  -- by the save_invoice RPC. Everything resolving "the booking's invoice" takes the
  -- OLDEST, so existing links keep pointing at the original document.
  -- (One invoice still belongs to at most one booking; consolidated billing across
  -- several jobs would need a join table and is deliberately not built.)
  deleted_at  TIMESTAMPTZ
);
CREATE INDEX invoices_org_idx     ON public.invoices(org_id);
CREATE INDEX invoices_booking_idx ON public.invoices(booking_id);
CREATE INDEX invoices_client_idx  ON public.invoices(client_id);
CREATE INDEX invoices_staff_idx   ON public.invoices(staff_id);
CREATE INDEX invoices_service_idx ON public.invoices(service_id);
CREATE UNIQUE INDEX invoices_number_key ON public.invoices(org_id, number_year, number_seq)
  WHERE number_seq IS NOT NULL AND deleted_at IS NULL;

ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
-- WITH CHECK also verifies the booking belongs to org_id, so an admin of org A
-- can't attach an invoice to org B's booking (cross-tenant integrity).
-- ⚠️ Both halves of this matter:
--   * Names are QUALIFIED. The previous version compared `b.org_id = org_id`, and
--     inside the subquery both names bound to `bookings` → `b.org_id = b.org_id`,
--     a tautology: the cross-tenant guard never actually ran.
--   * `booking_id IS NULL OR …` — without it a standalone invoice evaluates
--     `b.id = NULL` → no rows → EXISTS false → every insert rejected.
CREATE POLICY inv_admin ON public.invoices FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND (booking_id IS NULL
                   OR EXISTS (SELECT 1 FROM public.bookings b
                               WHERE b.id = invoices.booking_id
                                 AND b.org_id = invoices.org_id)));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invoices TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invoices TO service_role;  -- created after the blanket service_role grant, so grant explicitly
CREATE TRIGGER invoices_updated BEFORE UPDATE ON public.invoices
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ── 15b. invoice_lines — normalised charges (per-service reporting) ────────
-- Per-service earnings must group by LINE: one invoice can mix services, so an
-- invoice-level service_id would mis-attribute it. `amount` is frozen at pick
-- time; `service_id` is attribution only and NEVER re-prices the line.
CREATE TABLE public.invoice_lines (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  invoice_id  UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  amount      NUMERIC(10,2) NOT NULL DEFAULT 0,
  service_id  UUID REFERENCES public.services(id) ON DELETE SET NULL,
  hours       NUMERIC(6,2),
  sort        INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now(),
  deleted_at  TIMESTAMPTZ
);
CREATE INDEX invoice_lines_invoice_idx ON public.invoice_lines(invoice_id);
CREATE INDEX invoice_lines_org_idx     ON public.invoice_lines(org_id);
CREATE INDEX invoice_lines_service_idx ON public.invoice_lines(service_id);
ALTER TABLE public.invoice_lines ENABLE ROW LEVEL SECURITY;
CREATE POLICY il_admin ON public.invoice_lines FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invoice_lines TO authenticated;
GRANT ALL ON public.invoice_lines TO service_role;


-- ── 15c. payments → invoices (added here: invoices must exist first) ───────
-- This is the single change that keeps EVERY Edge Function byte-identical: they
-- all insert a payment with booking_id only, and the trigger below fills in
-- invoice_id. Do not "improve" the Stripe functions to write invoice_id.
ALTER TABLE public.payments
  ADD COLUMN invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL;
CREATE INDEX payments_invoice_idx ON public.payments(invoice_id);
ALTER TABLE public.payments ADD CONSTRAINT payments_has_parent
  CHECK (booking_id IS NOT NULL OR invoice_id IS NOT NULL);

-- A payment inserted with only booking_id adopts that booking's invoice.
-- The ordering is DELIBERATE, not incidental: with a deposit invoice and a final
-- invoice on one booking, a bare `LIMIT 1` would attach money to whichever the planner
-- happened to return first. Rule: the OLDEST invoice that still has something
-- outstanding; if all are settled, the oldest. (A client paying a specific invoice link
-- already carries its invoice_id, so this only governs the booking-keyed fallback that
-- every Edge Function uses.)
CREATE OR REPLACE FUNCTION public.set_payment_invoice() RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
BEGIN
  IF NEW.invoice_id IS NULL AND NEW.booking_id IS NOT NULL THEN
    SELECT i.id INTO NEW.invoice_id
      FROM invoices i
     WHERE i.booking_id = NEW.booking_id AND i.deleted_at IS NULL
     ORDER BY
       (COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                   WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0)
        - COALESCE((SELECT SUM(p.amount) FROM payments p
                     WHERE p.invoice_id = i.id AND p.status = 'completed'
                       AND p.deleted_at IS NULL), 0)) > 0 DESC,   -- unsettled first
       i.created_at ASC                                            -- then oldest
     LIMIT 1;
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS payments_set_invoice ON public.payments;
CREATE TRIGGER payments_set_invoice BEFORE INSERT ON public.payments
  FOR EACH ROW EXECUTE FUNCTION public.set_payment_invoice();

-- The reverse race: payments recorded BEFORE the booking's invoice row existed.
-- Restricted to the case it was written for — the booking's ONLY invoice. Without that
-- guard, raising a supplementary invoice on a booking would sweep up and STEAL payments
-- that belong to the original.
CREATE OR REPLACE FUNCTION public.adopt_booking_payments() RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
BEGIN
  IF NEW.booking_id IS NOT NULL
     AND (SELECT count(*) FROM invoices i
           WHERE i.booking_id = NEW.booking_id AND i.deleted_at IS NULL) = 1 THEN
    UPDATE payments SET invoice_id = NEW.id
     WHERE booking_id = NEW.booking_id AND invoice_id IS NULL;
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS invoices_adopt_payments ON public.invoices;
CREATE TRIGGER invoices_adopt_payments AFTER INSERT ON public.invoices
  FOR EACH ROW EXECUTE FUNCTION public.adopt_booking_payments();


-- ── 15d. Invoice numbering ─────────────────────────────────────────────────
-- UPDATE … RETURNING takes a row lock, so two concurrent issues can't collide.
-- (set_booking_ref's MAX()+1 still has that race; this deliberately doesn't
-- repeat it.) Reachable ONLY through next_invoice_seq — no grants on the table.
CREATE TABLE public.invoice_counters (
  org_id   UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  year     INT  NOT NULL,
  last_seq INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (org_id, year)
);
ALTER TABLE public.invoice_counters ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.next_invoice_seq(p_org UUID, p_year INT)
RETURNS INT
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_seq INT;
BEGIN
  INSERT INTO invoice_counters (org_id, year, last_seq)
  VALUES (p_org, p_year, 0) ON CONFLICT (org_id, year) DO NOTHING;
  UPDATE invoice_counters SET last_seq = last_seq + 1
   WHERE org_id = p_org AND year = p_year
  RETURNING last_seq INTO v_seq;
  RETURN v_seq;
END $$;
REVOKE ALL ON FUNCTION public.next_invoice_seq(UUID,INT) FROM PUBLIC;


-- ── 15e. save_invoice — the ONLY write path for invoices ───────────────────
-- Replaces the old PostgREST .upsert({onConflict:'booking_id'}), which could only
-- write line_items/notes/issue_date keyed on a booking. An invoice now has its own
-- identity, may have no booking, and its lines must land in invoice_lines in the
-- SAME transaction.
--
-- PATCH SEMANTICS: on update, only keys PRESENT in p_invoice are written. An absent
-- key leaves its column alone; a key present with null clears it. This is load-
-- bearing — booking-form.component.ts sends only line items/notes/issue date, and
-- without it every booking edit would wipe client_id/staff_id/title/service_date.
-- Likewise p_lines = null means "don't touch the lines".
--
-- p_invoice: { id?, booking_id?, new_invoice?, client_id?, staff_id?, service_id?,
--              contact_name?, title?, service_date?, notes?, issue_date?,
--              amount_expenses?, status? }
-- p_lines:   [ { description, amount, serviceId?, hours? }, … ]   (array order = sort)
--
-- `new_invoice: true` raises an ADDITIONAL invoice against a booking that already has
-- one (the supplementary/variation invoice). Without it, a call carrying a booking_id
-- updates that booking's OLDEST invoice — which is what keeps booking-form's
-- every-edit save writing to the original document rather than a later one.
CREATE OR REPLACE FUNCTION public.save_invoice(p_org uuid, p_invoice jsonb, p_lines jsonb)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_id uuid; v_booking uuid; v_status text; v_year int; v_seq int; v_new boolean;
BEGIN
  IF NOT public.is_org_admin(p_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  v_id      := NULLIF(p_invoice->>'id','')::uuid;
  v_booking := NULLIF(p_invoice->>'booking_id','')::uuid;
  v_new     := COALESCE((p_invoice->>'new_invoice')::boolean, false);

  -- Cross-tenant integrity (the guard the old RLS tautology never enforced).
  IF v_booking IS NOT NULL AND NOT EXISTS (
       SELECT 1 FROM bookings b
        WHERE b.id = v_booking AND b.org_id = p_org AND b.deleted_at IS NULL) THEN
    RAISE EXCEPTION 'booking not in org' USING errcode = '42501';
  END IF;

  -- Resolve which invoice to write: the booking's OLDEST. Never the newest, or editing
  -- a booking would start silently overwriting a supplementary invoice.
  IF v_id IS NULL AND v_booking IS NOT NULL AND NOT v_new THEN
    SELECT id INTO v_id FROM invoices
     WHERE booking_id = v_booking AND deleted_at IS NULL
     ORDER BY created_at ASC LIMIT 1;
  END IF;

  IF v_id IS NULL THEN
    INSERT INTO invoices (org_id, booking_id, client_id, staff_id, service_id, contact_name,
                          title, service_date, line_items, notes, issue_date,
                          amount_expenses, status, due_date)
    VALUES (p_org, v_booking,
            -- A new invoice INHERITS the booking's identity when the caller doesn't
            -- supply one. booking-form sends only line items, so without this every
            -- invoice it creates would have no client, title or date of its own — and
            -- those are exactly the fields that must outlive the booking if it is ever
            -- detached (delete_booking with "keep the invoice").
            COALESCE(NULLIF(p_invoice->>'client_id','')::uuid,
                     (SELECT b.client_id FROM bookings b WHERE b.id = v_booking)),
            COALESCE(NULLIF(p_invoice->>'staff_id','')::uuid,
                     (SELECT b.staff_id FROM bookings b WHERE b.id = v_booking)),
            NULLIF(p_invoice->>'service_id','')::uuid,
            COALESCE(NULLIF(p_invoice->>'contact_name',''),
                     (SELECT b.contact_name FROM bookings b WHERE b.id = v_booking)),
            COALESCE(NULLIF(p_invoice->>'title',''),
                     (SELECT b.title FROM bookings b WHERE b.id = v_booking)),
            COALESCE(NULLIF(p_invoice->>'service_date','')::date,
                     (SELECT (b.start_at AT TIME ZONE o.timezone)::date
                        FROM bookings b JOIN organizations o ON o.id = b.org_id
                       WHERE b.id = v_booking)),
            COALESCE(p_lines,'[]'::jsonb),
            NULLIF(p_invoice->>'notes',''),
            NULLIF(p_invoice->>'issue_date','')::date,
            COALESCE(NULLIF(p_invoice->>'amount_expenses','')::numeric, 0),
            COALESCE(NULLIF(p_invoice->>'status',''), 'issued'),
            -- An explicitly supplied due date wins; otherwise the issue date plus the
            -- org's payment terms (14 days if the org has never set any).
            COALESCE(
              NULLIF(p_invoice->>'due_date','')::date,
              COALESCE(NULLIF(p_invoice->>'issue_date','')::date, current_date)
                + COALESCE((SELECT (o.invoice_settings->>'payment_terms_days')::int
                              FROM organizations o WHERE o.id = p_org), 14)))
    RETURNING id INTO v_id;
  ELSE
    UPDATE invoices SET
      booking_id      = COALESCE(v_booking, booking_id),
      client_id       = CASE WHEN p_invoice ? 'client_id'
                             THEN NULLIF(p_invoice->>'client_id','')::uuid ELSE client_id END,
      staff_id        = CASE WHEN p_invoice ? 'staff_id'
                             THEN NULLIF(p_invoice->>'staff_id','')::uuid ELSE staff_id END,
      service_id      = CASE WHEN p_invoice ? 'service_id'
                             THEN NULLIF(p_invoice->>'service_id','')::uuid ELSE service_id END,
      contact_name    = CASE WHEN p_invoice ? 'contact_name'
                             THEN NULLIF(p_invoice->>'contact_name','') ELSE contact_name END,
      title           = CASE WHEN p_invoice ? 'title'
                             THEN NULLIF(p_invoice->>'title','') ELSE title END,
      service_date    = CASE WHEN p_invoice ? 'service_date'
                             THEN NULLIF(p_invoice->>'service_date','')::date ELSE service_date END,
      notes           = CASE WHEN p_invoice ? 'notes'
                             THEN NULLIF(p_invoice->>'notes','') ELSE notes END,
      issue_date      = CASE WHEN p_invoice ? 'issue_date'
                             THEN NULLIF(p_invoice->>'issue_date','')::date ELSE issue_date END,
      -- Patch-guarded like its neighbours. This matters: booking-form.component.ts saves
      -- only line items / notes / issue date on EVERY booking edit, so an unguarded
      -- assignment here would wipe the due date of an invoice the client already holds.
      due_date        = CASE WHEN p_invoice ? 'due_date'
                             THEN NULLIF(p_invoice->>'due_date','')::date ELSE due_date END,
      amount_expenses = CASE WHEN p_invoice ? 'amount_expenses'
                             THEN COALESCE(NULLIF(p_invoice->>'amount_expenses','')::numeric, 0)
                             ELSE amount_expenses END,
      status          = CASE WHEN p_invoice ? 'status'
                             THEN COALESCE(NULLIF(p_invoice->>'status',''), status) ELSE status END,
      line_items      = CASE WHEN p_lines IS NOT NULL THEN p_lines ELSE line_items END
    WHERE id = v_id AND org_id = p_org;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'invoice not found in org' USING errcode = '42501';
    END IF;
  END IF;

  -- NOTE: invoice_lines is NOT written here. The invoices_sync_lines trigger (§15f)
  -- projects line_items -> invoice_lines on every write, so there is exactly ONE
  -- writer and the two representations cannot drift apart.

  -- Read the stored status back, so numbering reflects what was actually persisted.
  SELECT status INTO v_status FROM invoices WHERE id = v_id;

  -- Numbering stays DORMANT until invoice_counters is seeded (the Phase 2 backfill).
  -- Before that, invoice numbers are still derived from the booking ref, so issuing
  -- one here must not consume a sequence value and collide with a derived number.
  IF v_status = 'issued'
     AND EXISTS (SELECT 1 FROM invoice_counters WHERE org_id = p_org) THEN
    SELECT number_seq INTO v_seq FROM invoices WHERE id = v_id;
    IF v_seq IS NULL THEN
      -- Year comes from the ISSUE date (falling back to today), NOT the service date.
      -- The series must stay continuous: every historical number was formed from the
      -- year the record was created, and job dates span 2025-2027 while all refs read
      -- 2026. Numbering by service date would hand a 2027 shoot booked today a
      -- JFMB-2027-001 sitting next to JFMB-2026-125 — a second, parallel series.
      v_year := EXTRACT(YEAR FROM COALESCE(
                  NULLIF(p_invoice->>'issue_date','')::date, current_date))::int;
      v_seq  := public.next_invoice_seq(p_org, v_year);
      UPDATE invoices SET number_year = v_year, number_seq = v_seq WHERE id = v_id;
    END IF;
  END IF;

  -- Materialise the due date the first time an invoice is ISSUED. Two reasons this is
  -- here rather than computed on read: an invoice that exists only as a draft has no
  -- payment expectation yet, and once the client holds the document, changing the org's
  -- default terms must never silently move its due date. Only fills a NULL, so an
  -- explicit per-invoice date set by the owner always survives.
  IF v_status = 'issued' THEN
    UPDATE invoices
       SET due_date = COALESCE(issue_date, current_date)
                    + COALESCE((SELECT (o.invoice_settings->>'payment_terms_days')::int
                                  FROM organizations o WHERE o.id = p_org), 14)
     WHERE id = v_id AND due_date IS NULL;
  END IF;

  RETURN v_id;
END $$;
GRANT EXECUTE ON FUNCTION public.save_invoice(uuid, jsonb, jsonb) TO authenticated;


-- ── 15f. invoice_lines is a PROJECTION of line_items ───────────────────────
-- `line_items` JSONB stays the write target (every existing caller writes it, and
-- _invoice_bundle / the public invoice page / payment-success all still read it).
-- This trigger keeps the normalised `invoice_lines` in lockstep, which means the two
-- representations CANNOT drift no matter who writes — save_invoice, a plain table
-- upsert from an older deployed frontend, or a manual fix in SQL. That's why
-- save_invoice deliberately does not write invoice_lines itself.
-- service_id is resolved via a lookup rather than a cast, so a serviceId pointing at
-- a service that no longer exists degrades to NULL instead of failing the FK.
CREATE OR REPLACE FUNCTION public.sync_invoice_lines() RETURNS TRIGGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
BEGIN
  IF NEW.deleted_at IS NOT NULL THEN RETURN NULL; END IF;   -- don't revive a deleted invoice's lines
  DELETE FROM invoice_lines WHERE invoice_id = NEW.id;
  INSERT INTO invoice_lines (org_id, invoice_id, description, amount, service_id, hours, sort)
  SELECT NEW.org_id, NEW.id,
         COALESCE(e.value->>'description',''),
         COALESCE((e.value->>'amount')::numeric, 0),
         (SELECT s.id FROM services s WHERE s.id = NULLIF(e.value->>'serviceId','')::uuid),
         NULLIF(e.value->>'hours','')::numeric,
         e.ordinality - 1
    FROM jsonb_array_elements(COALESCE(NEW.line_items,'[]'::jsonb)) WITH ORDINALITY AS e(value, ordinality);
  RETURN NULL;
END $f$;
DROP TRIGGER IF EXISTS invoices_sync_lines ON public.invoices;
CREATE TRIGGER invoices_sync_lines AFTER INSERT OR UPDATE OF line_items ON public.invoices
  FOR EACH ROW EXECUTE FUNCTION public.sync_invoice_lines();


-- ── 15g. invoice_list — the invoice-rooted read model ──────────────────────
-- Mirrors work_board's shape deliberately: drives FROM the entity (invoices) and
-- LEFT JOINs outward, so a standalone invoice keeps its row and the booking-derived
-- columns degrade to NULL. Driving from bookings — as the old Invoices page did —
-- is precisely what made a bookingless invoice impossible to display.
-- A VIEW BYPASSES RLS, so per §18 this carries BOTH the authorization check and
-- every deleted_at filter in its own WHERE/JOINs.
CREATE OR REPLACE VIEW public.invoice_list AS
SELECT
  i.id, i.org_id, i.booking_id,
  (i.booking_id IS NOT NULL AND b.id IS NOT NULL)        AS has_booking,
  i.status, i.title, i.service_date, i.issue_date, i.notes,
  i.number_year, i.number_seq,
  -- Formatted ONCE here rather than in three frontend places. The prefix is per-org
  -- config (organizations.invoice_details.invoice_prefix), NOT a hardcoded 'INV'.
  CASE WHEN i.number_seq IS NULL THEN NULL
       ELSE COALESCE(UPPER(NULLIF(o.invoice_details->>'invoice_prefix','')), 'INV')
            || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0')
  END                                                    AS invoice_number,
  -- Identity: the invoice's OWN fields win, falling back to the booking's — this is
  -- what lets an invoice outlive the booking it came from.
  i.client_id, i.staff_id, i.service_id,
  COALESCE(cl.name, i.contact_name, bcl.name, b.contact_name) AS client_name,
  st.name AS staff_name,
  sv.name AS service_name,
  -- Booking-derived; NULL for a standalone invoice.
  b.booking_ref, b.start_at AS booking_start_at, b.status AS booking_status,
  -- Gross is the sum of the LINES — never a stored total, which would be the second
  -- source of truth this restructure exists to remove.
  gross.amount_gross,
  gross.amount_gross - COALESCE(i.amount_expenses, 0)    AS amount_net,
  i.amount_expenses,
  paid.amount_paid,
  -- Floored at zero PER INVOICE: one client's overpayment must never cancel out
  -- another client's debt. A VOID invoice owes nothing (§33): it was withdrawn, so it
  -- must not count as outstanding anywhere, nor be chased.
  -- A DRAFT owes nothing either, for a different reason than a void one: it has no
  -- number and the client has never been handed it, so it is not a bill yet. It used to
  -- read 'unpaid' with a full balance, which the Invoices page summed into Outstanding
  -- while get_earnings and client_summary (both 'issued' only) ignored it. The same
  -- money was therefore owed on two pages and not owed on two others.
  CASE WHEN i.status IN ('void', 'draft') THEN 0
       ELSE GREATEST(0, gross.amount_gross - paid.amount_paid) END AS balance_due,
  CASE
    WHEN i.status = 'void'                              THEN 'void'
    WHEN i.status = 'draft'                             THEN 'draft'
    WHEN gross.amount_gross > 0
     AND paid.amount_paid >= gross.amount_gross - 0.005 THEN 'paid'
    WHEN paid.amount_paid > 0                           THEN 'partial'
    ELSE 'unpaid'
  END                                                    AS payment_status,
  -- ── appended for due dates / overdue ──────────────────────────────────────
  -- APPEND ONLY. `CREATE OR REPLACE VIEW` permits adding columns at the end and nothing
  -- else; reordering, renaming or retyping forces a DROP, which silently discards the
  -- `GRANT SELECT … TO authenticated` below and 403s the entire Invoices page. If a drop
  -- ever becomes unavoidable, re-issue that grant in the same transaction.
  i.due_date,
  -- The send dialog prefills recipients from here; the view carried no email before.
  cl.email                                               AS client_email,
  -- Overdue is computed ON READ, deliberately: there is no pg_cron in this project, so a
  -- stored flag would have nothing to keep it true. Issued, past its date, and still owed.
  (i.status = 'issued'
   AND i.due_date IS NOT NULL
   AND i.due_date < current_date
   AND GREATEST(0, gross.amount_gross - paid.amount_paid) > 0.005) AS is_overdue,
  -- GREATEST ignores NULLs in Postgres, so an invoice with no due date reads 0, not NULL.
  GREATEST(0, current_date - i.due_date)                 AS days_overdue,
  i.created_by,
  public.creator_label(i.org_id, i.created_by) AS created_by_name
FROM public.invoices i
LEFT JOIN LATERAL (
  SELECT COALESCE(SUM(l.amount), 0) AS amount_gross FROM public.invoice_lines l
   WHERE l.invoice_id = i.id AND l.deleted_at IS NULL) gross ON true
LEFT JOIN LATERAL (
  SELECT COALESCE(SUM(p.amount), 0) AS amount_paid FROM public.payments p
   WHERE p.invoice_id = i.id AND p.status = 'completed' AND p.deleted_at IS NULL) paid ON true
LEFT JOIN public.organizations o   ON o.id   = i.org_id
LEFT JOIN public.bookings      b   ON b.id   = i.booking_id AND b.deleted_at IS NULL
LEFT JOIN public.clients       cl  ON cl.id  = i.client_id  AND cl.deleted_at IS NULL
LEFT JOIN public.clients       bcl ON bcl.id = b.client_id  AND bcl.deleted_at IS NULL
LEFT JOIN public.staff         st  ON st.id  = i.staff_id   AND st.deleted_at IS NULL
LEFT JOIN public.services      sv  ON sv.id  = i.service_id AND sv.deleted_at IS NULL
WHERE (public.is_org_admin(i.org_id) OR public.is_platform_admin())
  AND i.deleted_at IS NULL;
GRANT SELECT ON public.invoice_list TO authenticated;


-- ── 15h. get_earnings — ONE definition of the money ────────────────────────
-- The dashboard reads these numbers rather than deriving its own. There are already
-- four divergent payment_status implementations in this codebase; a fifth money
-- calculation in the client would repeat exactly that mistake.
--
-- Two bases, deliberately BOTH returned (the owner asked to see each):
--   * work_done — issued invoices bucketed by SERVICE DATE (when the work happened)
--   * cash      — completed payments bucketed by PAYMENT DATE (when money arrived)
-- The old dashboard chart said "Collected · last 6 months" but bucketed by booking
-- start_at: its total was right while every bar sat in the wrong month.
--
-- There is deliberately NO p_service filter. A payment settles an invoice, not a line,
-- so a service filter could only apply honestly to the work-done half — and a filter
-- that silently doesn't affect one of the numbers on screen is worse than none.
-- Per-service is returned as a BREAKDOWN, grouped by LINE (an invoice can mix services).
CREATE OR REPLACE FUNCTION public.get_earnings(
  p_org   uuid,
  p_from  date DEFAULT NULL,
  p_to    date DEFAULT NULL,
  p_staff uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_tz text; v_result jsonb;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT timezone INTO v_tz FROM organizations WHERE id = p_org;
  v_tz := COALESCE(v_tz, 'UTC');

  WITH inv AS (
    SELECT i.id, i.staff_id, i.service_date, i.amount_expenses,
           COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                      WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0) AS gross,
           COALESCE((SELECT SUM(p.amount) FROM payments p
                      WHERE p.invoice_id = i.id
                        AND p.status = 'completed' AND p.deleted_at IS NULL), 0) AS paid
      FROM invoices i
     WHERE i.org_id = p_org
       AND i.deleted_at IS NULL
       AND i.status = 'issued'
       AND (p_staff IS NULL OR i.staff_id = p_staff)
       AND (p_from  IS NULL OR i.service_date >= p_from)
       AND (p_to    IS NULL OR i.service_date <= p_to)
  ),
  pay AS (
    -- Joined through the invoice so the worker filter and org scoping apply;
    -- payments carry no worker of their own.
    SELECT p.amount,
           ((COALESCE(p.paid_at, p.created_at) AT TIME ZONE v_tz))::date AS cash_date,
           i.staff_id
      FROM payments p
      JOIN invoices i ON i.id = p.invoice_id
     WHERE i.org_id = p_org
       AND p.status = 'completed'
       AND p.deleted_at IS NULL
       AND i.deleted_at IS NULL
       AND i.status = 'issued'
       AND (p_staff IS NULL OR i.staff_id = p_staff)
  ),
  pay_scoped AS (
    SELECT * FROM pay
     WHERE (p_from IS NULL OR cash_date >= p_from)
       AND (p_to   IS NULL OR cash_date <= p_to)
  )
  SELECT jsonb_build_object(
    'totals', jsonb_build_object(
      'work_done_gross', COALESCE((SELECT SUM(gross) FROM inv), 0),
      'work_done_net',   COALESCE((SELECT SUM(gross - COALESCE(amount_expenses,0)) FROM inv), 0),
      'cash',            COALESCE((SELECT SUM(amount) FROM pay_scoped), 0),
      -- Floored PER INVOICE: one client's overpayment must never cancel out another's debt.
      'outstanding',     COALESCE((SELECT SUM(GREATEST(0, gross - paid)) FROM inv), 0),
      'invoices',        (SELECT count(*) FROM inv)
    ),
    'work_done_by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('month', m, 'amount', amt) ORDER BY m)
        FROM (SELECT to_char(date_trunc('month', service_date), 'YYYY-MM') AS m, SUM(gross) AS amt
                FROM inv WHERE service_date IS NOT NULL GROUP BY 1) t), '[]'::jsonb),
    'cash_by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('month', m, 'amount', amt) ORDER BY m)
        FROM (SELECT to_char(date_trunc('month', cash_date), 'YYYY-MM') AS m, SUM(amount) AS amt
                FROM pay_scoped GROUP BY 1) t), '[]'::jsonb),
    -- Grouped by LINE, never by invoice. Lines with no service land in a single
    -- "unattributed" bucket (service_id null) rather than being hidden.
    'by_service', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'service_id', sid, 'service_name', sname, 'amount', amt) ORDER BY amt DESC)
        FROM (SELECT l.service_id AS sid, s.name AS sname, SUM(l.amount) AS amt
                FROM invoice_lines l
                JOIN inv ON inv.id = l.invoice_id
                LEFT JOIN services s ON s.id = l.service_id
               WHERE l.deleted_at IS NULL
               GROUP BY l.service_id, s.name) t), '[]'::jsonb),
    'by_worker', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'staff_id', wid, 'staff_name', wname, 'gross', wgross, 'cash', wcash) ORDER BY wgross DESC)
        FROM (SELECT inv.staff_id AS wid, st.name AS wname, SUM(inv.gross) AS wgross,
                     COALESCE((SELECT SUM(ps.amount) FROM pay_scoped ps
                                WHERE ps.staff_id IS NOT DISTINCT FROM inv.staff_id), 0) AS wcash
                FROM inv
                LEFT JOIN staff st ON st.id = inv.staff_id
               GROUP BY inv.staff_id, st.name) t), '[]'::jsonb)
  ) INTO v_result;

  RETURN v_result;
END $$;
GRANT EXECUTE ON FUNCTION public.get_earnings(uuid, date, date, uuid) TO authenticated;


-- ── 15i. delete_booking — deleting a job ≠ writing off the money ───────────
-- Removing a job from the calendar and discarding its invoice are different
-- decisions, so the app ASKS at the moment of the action rather than applying a
-- fixed policy.
--
-- HOW KEEPING WORKS (and why it needs no session variable / GUC):
-- cascade_soft_delete_booking hides children by `booking_id`, so an invoice that has
-- already been DETACHED (booking_id = NULL) is simply not seen by it.
--
-- The subtlety: that same cascade also hides PAYMENTS by booking_id. Detaching only
-- the invoice would leave its payments to be soft-deleted, and the kept invoice would
-- silently read as UNPAID — its balance jumping back to the full amount. So the
-- payments are detached too; `payments_has_parent` permits a null booking_id
-- precisely because invoice_id is set.
--
-- A kept invoice becomes standalone: same number, status, lines and payments, and it
-- still displays because §15's denormalised client/worker/title/service_date outlive
-- the booking. That is why this must never ship before the backfill has run.
CREATE OR REPLACE FUNCTION public.delete_booking(
  p_booking      uuid,
  p_keep_invoice boolean DEFAULT false
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
-- Handles N invoices: a booking may carry a deposit invoice, a final one, and a
-- supplementary one. Keeping detaches EVERY one of them.
DECLARE v_org uuid; v_ids uuid[]; v_kept int := 0;
BEGIN
  SELECT org_id INTO v_org FROM bookings WHERE id = p_booking AND deleted_at IS NULL;
  IF v_org IS NULL THEN                                   -- already gone → no-op
    RETURN jsonb_build_object('ok', true, 'kept_invoice', false, 'kept_count', 0);
  END IF;

  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT array_agg(id) INTO v_ids
    FROM invoices WHERE booking_id = p_booking AND deleted_at IS NULL;

  IF p_keep_invoice AND v_ids IS NOT NULL THEN
    -- Order matters: detach BEFORE deleted_at fires the cascade. The payments must be
    -- detached too — the cascade hides them by booking_id, and a "kept" invoice whose
    -- payments were hidden reads as UNPAID with its full balance owing.
    UPDATE payments SET booking_id = NULL
     WHERE invoice_id = ANY(v_ids) AND booking_id = p_booking AND deleted_at IS NULL;
    UPDATE invoices SET booking_id = NULL WHERE id = ANY(v_ids);
    v_kept := array_length(v_ids, 1);
  END IF;

  -- SECURITY DEFINER bypasses the restrictive hide_deleted policy, which would
  -- otherwise reject this UPDATE (the row becomes invisible to the writer → 42501).
  UPDATE bookings SET deleted_at = now() WHERE id = p_booking AND deleted_at IS NULL;

  RETURN jsonb_build_object('ok', true, 'kept_invoice', v_kept > 0, 'kept_count', v_kept,
                            'invoice_ids', to_jsonb(COALESCE(v_ids, '{}')));
END $$;
GRANT EXECUTE ON FUNCTION public.delete_booking(uuid, boolean) TO authenticated;

-- ── 15j. Invoice-rooted bundle + share links that address an INVOICE ───────
-- An invoice can be printed and shared on its own, with no booking.
--
-- THREE DELIBERATE SAFETY CHOICES — do not "simplify" any of them:
--
-- 1. The bundle lives in a `private` schema that PostgREST does NOT expose. It is the
--    one function here with no internal authorization, and it was reachable only
--    because of a single REVOKE line. Any future edit that re-created it would restore
--    EXECUTE to PUBLIC and hand anon the org's bank details, every client's address and
--    VAT number, and the full payment history. Schema-level unreachability survives a
--    forgotten grant; a REVOKE does not. (This DB has no ALTER DEFAULT PRIVILEGES, so
--    every new function starts with EXECUTE to PUBLIC — hence the explicit REVOKEs.)
-- 2. public._invoice_bundle(UUID) is KEPT as a thin wrapper. Changing its signature
--    would mean DROP + CREATE, which resets privileges — the hazard above. Wrapping
--    leaves get_invoice and get_invoice_by_token untouched, so every pay link already
--    in a customer's hands keeps working byte for byte.
-- 3. Every RECORD is assigned by an UNCONDITIONAL `SELECT INTO`. In PL/pgSQL a record
--    never assigned raises 55000 on first field access — it is NOT implicitly NULL.
--    Assigning `b` inside `IF p_booking IS NOT NULL` would throw on every standalone
--    invoice: a 100% failure on exactly the case this exists for.
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;

-- A SEPARATE table from booking_links, not a widening of it: a booking_links token is a
-- PAY link (it unlocks card payment and the delivery paywall), so reusing it to share an
-- invoice would hand the recipient more capability than "look at this invoice". Separate
-- tables keep the capability sets disjoint by construction, and mean create-payment-intent
-- and accept-inperson — which read `link.bookings` with no null check — need no edits.
CREATE TABLE public.invoice_links (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
  token      TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'),
  expires_at TIMESTAMPTZ,
  is_active  BOOLEAN NOT NULL DEFAULT true,
  opened_at  TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  deleted_at TIMESTAMPTZ
);
CREATE INDEX invoice_links_invoice_idx ON public.invoice_links(invoice_id);
-- No separate token index: UNIQUE(token) already provides one.
ALTER TABLE public.invoice_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY ilink_admin ON public.invoice_links FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND EXISTS (SELECT 1 FROM public.invoices i
                           WHERE i.id = invoice_links.invoice_id
                             AND i.org_id = invoice_links.org_id));
-- SELECT ONLY to authenticated. `token` has a DEFAULT, not a constraint: with INSERT
-- granted a client could CHOOSE its value and plant a token matching another org's live
-- pay link, hijacking that org's circulated URL (UNIQUE is per-table, so no violation
-- would fire). It also removes the ability to UPDATE deleted_at back to NULL and
-- un-revoke a revoked link. Every write goes through the SECURITY DEFINER RPCs below.
GRANT SELECT ON public.invoice_links TO authenticated;
GRANT ALL    ON public.invoice_links TO service_role;  -- created after the blanket grant

CREATE OR REPLACE FUNCTION private._invoice_bundle(p_invoice UUID, p_booking UUID)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  i RECORD; b RECORD; org RECORD; cl RECORD;
  v_booking UUID; v_org UUID; v_prefix TEXT;
  items JSONB; total NUMERIC; paid NUMERIC; pays JSONB;
BEGIN
  SELECT id, org_id, booking_id, client_id, staff_id, contact_name, title,
         service_date, issue_date, due_date, notes, line_items, status,
         number_year, number_seq, amount_expenses
    INTO i FROM invoices
   WHERE deleted_at IS NULL
     AND ((p_invoice IS NOT NULL AND id = p_invoice)
       OR (p_invoice IS NULL AND p_booking IS NOT NULL AND booking_id = p_booking))
   ORDER BY created_at
   LIMIT 1;

  v_booking := COALESCE(i.booking_id, p_booking);

  SELECT id, org_id, client_id, contact_name, booking_ref, title, description, location,
         start_at, end_at, price_total, price_expenses, status, deposit_percent
    INTO b FROM bookings WHERE id = v_booking AND deleted_at IS NULL;

  v_org := COALESCE(i.org_id, b.org_id);
  IF v_org IS NULL THEN RETURN NULL; END IF;   -- neither an invoice nor a live booking

  SELECT name, currency, invoice_details INTO org FROM organizations WHERE id = v_org;
  v_prefix := COALESCE(UPPER(NULLIF(org.invoice_details->>'invoice_prefix','')), 'INV');

  -- The invoice's OWN client wins, falling back to the booking's — this is what lets a
  -- detached invoice still name who it bills.
  SELECT name, company, vat_number, billing_address, email, phone
    INTO cl FROM clients
   WHERE id = COALESCE(i.client_id, b.client_id) AND deleted_at IS NULL;

  IF i.line_items IS NOT NULL AND jsonb_array_length(i.line_items) > 0 THEN
    items := i.line_items;
  ELSIF b.id IS NOT NULL THEN
    items := jsonb_build_array(jsonb_build_object(
      'description', COALESCE(NULLIF(b.description, ''), b.title),
      'amount', GREATEST(0, b.price_total - COALESCE(b.price_expenses, 0))));
    IF COALESCE(b.price_expenses, 0) > 0 THEN
      items := items || jsonb_build_object('description', 'Travel & expenses', 'amount', b.price_expenses);
    END IF;
  ELSE
    items := '[]'::jsonb;
  END IF;

  SELECT COALESCE(SUM((e->>'amount')::numeric), 0) INTO total FROM jsonb_array_elements(items) e;
  -- Money keyed on the INVOICE when one exists, else the booking. invoice_list (§15g) and
  -- get_earnings (§15h) key on invoice_id; keying this on booking_id made the printable
  -- receipt disagree with the admin list the moment delete_booking(keep) detached a
  -- payment. The arms are mutually exclusive, so nothing is counted twice.
  SELECT COALESCE(SUM(p.amount), 0) INTO paid FROM payments p
   WHERE p.status = 'completed' AND p.deleted_at IS NULL
     AND ((i.id IS NOT NULL AND p.invoice_id = i.id)
       OR (i.id IS NULL     AND p.booking_id = v_booking));
  SELECT COALESCE(jsonb_agg(jsonb_build_object('amount', p.amount, 'method', p.method, 'paid_at', p.paid_at)
            ORDER BY COALESCE(p.paid_at, p.created_at)), '[]'::jsonb)
    INTO pays FROM payments p
   WHERE p.status = 'completed' AND p.deleted_at IS NULL
     AND ((i.id IS NOT NULL AND p.invoice_id = i.id)
       OR (i.id IS NULL     AND p.booking_id = v_booking));

  RETURN jsonb_build_object(
    'org', jsonb_build_object('name', org.name, 'currency', org.currency,
                              'invoice_details', org.invoice_details),
    'client', CASE
        WHEN cl.name IS NOT NULL THEN jsonb_build_object(
          'name', cl.name, 'company', cl.company, 'vat_number', cl.vat_number,
          'billing_address', cl.billing_address, 'email', cl.email, 'phone', cl.phone)
        WHEN COALESCE(i.contact_name, b.contact_name) IS NOT NULL THEN jsonb_build_object(
          'name', COALESCE(i.contact_name, b.contact_name), 'company', NULL, 'vat_number', NULL,
          'billing_address', NULL, 'email', NULL, 'phone', NULL)
        ELSE NULL END,
    -- NULL for a standalone invoice. Every consumer must null-check this.
    'booking', CASE WHEN b.id IS NULL THEN NULL ELSE jsonb_build_object(
        'id', b.id, 'booking_ref', b.booking_ref, 'location', b.location,
        'start_at', b.start_at, 'end_at', b.end_at, 'status', b.status,
        'price_total', b.price_total, 'deposit_percent', b.deposit_percent) END,
    'invoice', jsonb_build_object(
        'id',          i.id,
        'line_items',  items,
        'notes',       i.notes,
        -- The invoice's OWN title (falling back to the booking's). Needed by the email
        -- templates' {invoiceTitle} — "your invoice for <what>" reads as a form letter
        -- without it. Already selected INTO i; it just wasn't being returned.
        'title',       COALESCE(i.title, b.title),
        'issue_date',  i.issue_date,
        'customized',  (i.line_items IS NOT NULL AND jsonb_array_length(i.line_items) > 0),
        'total',       total,
        -- Formatted once, server-side, from the org's prefix. The booking-ref fallback
        -- keeps every pre-existing invoice rendering exactly as it does today.
        'number',      CASE
                         WHEN i.number_seq IS NOT NULL
                           THEN v_prefix || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0')
                         WHEN b.booking_ref IS NOT NULL
                           THEN v_prefix || '-' || SUBSTRING(b.booking_ref FROM POSITION('-' IN b.booking_ref) + 1)
                         ELSE NULL END,
        'service_date', COALESCE(i.service_date, b.start_at::date),
        -- The printed document states when payment is expected. Safe to expose through
        -- the anon token RPC: it is the client's own due date, on their own invoice.
        'due_date',     i.due_date,
        'status',       i.status),
    'total_paid', paid, 'payments', pays);
END $$;
REVOKE ALL ON FUNCTION private._invoice_bundle(UUID, UUID) FROM PUBLIC;

-- Thin wrapper: same signature as before, so no DROP and no privilege reset.
CREATE OR REPLACE FUNCTION public._invoice_bundle(p_booking UUID)
RETURNS JSONB
LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$ SELECT private._invoice_bundle(NULL, p_booking); $$;
REVOKE ALL ON FUNCTION public._invoice_bundle(UUID) FROM PUBLIC;

-- Authed accessor keyed on the INVOICE: org admin of its org, OR the invoice's own
-- client (by the invoice's client_id, or its booking's — a detached invoice keeps the
-- first, which is why §15's denormalised identity matters).
CREATE OR REPLACE FUNCTION public.get_invoice_by_id(p_invoice UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org UUID; v_client UUID; v_booking_client UUID; v_booking UUID;
BEGIN
  SELECT org_id, client_id, booking_id INTO v_org, v_client, v_booking
    FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN NULL; END IF;

  SELECT client_id INTO v_booking_client FROM bookings
   WHERE id = v_booking AND deleted_at IS NULL;

  IF NOT (public.is_org_admin(v_org)
          OR (COALESCE(v_client, v_booking_client) IS NOT NULL
              AND COALESCE(v_client, v_booking_client) = public.current_client_id(v_org))) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN private._invoice_bundle(p_invoice, NULL);
END $$;
-- The REVOKE is NOT optional: this database has no ALTER DEFAULT PRIVILEGES, so a newly
-- created function starts with EXECUTE granted to PUBLIC and the GRANT below would
-- restrict nothing. Same for the two functions after this one.
REVOKE ALL ON FUNCTION public.get_invoice_by_id(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_invoice_by_id(UUID) TO authenticated;

-- Mint (or reuse) a share token for an invoice. Reuse-or-mint so pressing "Copy link"
-- repeatedly doesn't accumulate live tokens for the same invoice.
CREATE OR REPLACE FUNCTION public.create_invoice_link(p_invoice UUID)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org UUID; v_token TEXT;
BEGIN
  SELECT org_id INTO v_org FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF v_org IS NULL THEN RAISE EXCEPTION 'invoice not found' USING errcode = '42501'; END IF;
  IF NOT public.is_org_admin(v_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT token INTO v_token FROM invoice_links
   WHERE invoice_id = p_invoice AND is_active AND deleted_at IS NULL
     AND (expires_at IS NULL OR expires_at > now())
   ORDER BY created_at DESC LIMIT 1;
  IF v_token IS NOT NULL THEN RETURN v_token; END IF;

  INSERT INTO invoice_links (org_id, invoice_id) VALUES (v_org, p_invoice)
  RETURNING token INTO v_token;
  RETURN v_token;
END $$;
REVOKE ALL ON FUNCTION public.create_invoice_link(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_invoice_link(UUID) TO authenticated;

-- Revoke every share link for an invoice (a leaked link, or work withdrawn).
CREATE OR REPLACE FUNCTION public.revoke_invoice_links(p_invoice UUID)
RETURNS INT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org UUID; v_n INT;
BEGIN
  SELECT org_id INTO v_org FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN 0; END IF;
  IF NOT public.is_org_admin(v_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  UPDATE invoice_links SET is_active = false, deleted_at = now()
   WHERE invoice_id = p_invoice AND deleted_at IS NULL;
  GET DIAGNOSTICS v_n = ROW_COUNT;
  RETURN v_n;
END $$;
REVOKE ALL ON FUNCTION public.revoke_invoice_links(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.revoke_invoice_links(UUID) TO authenticated;

-- Authed accessor: org admin of the booking's org OR the booking's own client.
CREATE OR REPLACE FUNCTION public.get_invoice(p_booking UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org UUID; v_client UUID;
BEGIN
  SELECT org_id, client_id INTO v_org, v_client FROM bookings WHERE id = p_booking;
  IF v_org IS NULL THEN RETURN NULL; END IF;
  IF NOT (public.is_org_admin(v_org) OR (v_client IS NOT NULL AND v_client = public.current_client_id(v_org))) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN public._invoice_bundle(p_booking);
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_invoice(UUID) TO authenticated;

-- Token accessor: anon-safe. A valid active pay link already grants access to that
-- booking's pay page, so it can also fetch the invoice (for the success page + the
-- printable invoice opened by a customer who isn't signed in).
CREATE OR REPLACE FUNCTION public.get_invoice_by_token(p_token TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_invoice UUID; v_booking UUID;
BEGIN
  -- Probe invoice_links FIRST (a share link addresses the invoice), then fall back to
  -- booking_links so every pay link already in a customer's hands is unaffected. A token
  -- cannot collide across the two tables because neither is client-writable.
  SELECT il.invoice_id INTO v_invoice
    FROM invoice_links il
    JOIN invoices i ON i.id = il.invoice_id AND i.deleted_at IS NULL
                   AND i.org_id = il.org_id
   WHERE il.token = p_token AND il.is_active AND il.deleted_at IS NULL
     AND (il.expires_at IS NULL OR il.expires_at > now());
  IF v_invoice IS NOT NULL THEN
    RETURN private._invoice_bundle(v_invoice, NULL);
  END IF;

  -- `deleted_at IS NULL` matters: this is SECURITY DEFINER, so it bypasses the
  -- restrictive hide_deleted policy (§18). Without it a soft-deleted pay link
  -- still resolved and served its invoice.
  SELECT booking_id INTO v_booking FROM booking_links
   WHERE token = p_token AND is_active
     AND deleted_at IS NULL
     AND (expires_at IS NULL OR expires_at > now());
  IF v_booking IS NULL THEN RETURN NULL; END IF;
  RETURN private._invoice_bundle(NULL, v_booking);
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_invoice_by_token(TEXT) TO anon, authenticated;

-- Token accessor for the PAY PAGE (/book/:token). Replaces the old anon SELECT on
-- bookings/booking_links: RLS cannot see the client's `.eq('token', …)` filter, so a
-- token-less policy plus an anon table grant let anyone with the publishable key
-- enumerate every active pay link platform-wide. Resolution happens in here instead,
-- where the token IS a predicate. Returns exactly the fields the page renders — built
-- with an explicit jsonb_build_object (never to_jsonb(row)) so a future column can't
-- silently start leaking. Also filters both soft-delete flags, so a deleted booking's
-- link correctly reads as invalid.
CREATE OR REPLACE FUNCTION public.get_booking_by_token(p_token TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE b RECORD;
BEGIN
  SELECT bk.booking_ref, bk.title, bk.description, bk.location,
         bk.start_at, bk.end_at, bk.price_total, bk.price_expenses,
         bk.allow_card, bk.allow_inperson, bk.deposit_percent, bk.deposit_allowed,
         bk.status, bk.google_event_id
    INTO b
    FROM booking_links bl
    JOIN bookings bk ON bk.id = bl.booking_id AND bk.deleted_at IS NULL
   WHERE bl.token = p_token
     AND bl.is_active
     AND bl.deleted_at IS NULL
     AND (bl.expires_at IS NULL OR bl.expires_at > now());
  IF NOT FOUND THEN RETURN NULL; END IF;

  RETURN jsonb_build_object(
    'booking_ref', b.booking_ref, 'title', b.title, 'description', b.description,
    'location', b.location, 'start_at', b.start_at, 'end_at', b.end_at,
    'price_total', b.price_total, 'price_expenses', b.price_expenses,
    'allow_card', b.allow_card, 'allow_inperson', b.allow_inperson,
    'deposit_percent', b.deposit_percent, 'deposit_allowed', b.deposit_allowed,
    'status', b.status, 'google_event_id', b.google_event_id);
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_booking_by_token(TEXT) TO anon, authenticated;


-- ── 16. Org creation & membership (platform-admin gated) ───────────────────
-- Orgs are NOT self-serve: only a platform admin can create one. The creator
-- becomes its owner (so it appears in their switcher). Org admins (or platform
-- admins) then add members by email — the invitee must have signed in once
-- (exists in auth.users) since there's no email-invite infra yet. All gated &
-- org-scoped; auth.users is only reachable here via SECURITY DEFINER.
CREATE OR REPLACE FUNCTION public.create_org(p_name TEXT, p_slug TEXT, p_timezone TEXT DEFAULT 'Europe/Malta', p_currency TEXT DEFAULT 'EUR')
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_org UUID; v_uid UUID := auth.uid();
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'not signed in'; END IF;
  IF NOT public.is_platform_admin() THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  INSERT INTO public.organizations (slug, name, timezone, currency)
    VALUES (lower(trim(p_slug)), trim(p_name), p_timezone, upper(p_currency)) RETURNING id INTO v_org;
  INSERT INTO public.org_members (org_id, user_id, role) VALUES (v_org, v_uid, 'owner');
  RETURN v_org;
END $$;
GRANT EXECUTE ON FUNCTION public.create_org(TEXT, TEXT, TEXT, TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION public.add_org_member(p_org UUID, p_email TEXT, p_role TEXT)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_uid UUID;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  IF p_role NOT IN ('owner','admin','staff') THEN RAISE EXCEPTION 'bad_role'; END IF;
  SELECT id INTO v_uid FROM auth.users WHERE lower(email) = lower(trim(p_email));
  IF v_uid IS NULL THEN RETURN 'no_user'; END IF;   -- they must sign in once first
  INSERT INTO public.org_members (org_id, user_id, role) VALUES (p_org, v_uid, p_role)
    ON CONFLICT (org_id, user_id) DO UPDATE SET role = EXCLUDED.role;
  RETURN 'ok';
END $$;
GRANT EXECUTE ON FUNCTION public.add_org_member(UUID, TEXT, TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION public.remove_org_member(p_org UUID, p_user UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  IF (SELECT role FROM public.org_members WHERE org_id = p_org AND user_id = p_user) = 'owner'
     AND (SELECT count(*) FROM public.org_members WHERE org_id = p_org AND role = 'owner') <= 1 THEN
    RAISE EXCEPTION 'last_owner';
  END IF;
  DELETE FROM public.org_members WHERE org_id = p_org AND user_id = p_user;
END $$;
GRANT EXECUTE ON FUNCTION public.remove_org_member(UUID, UUID) TO authenticated;

CREATE OR REPLACE FUNCTION public.list_org_members(p_org UUID)
RETURNS TABLE(user_id UUID, email TEXT, role TEXT) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  RETURN QUERY
    SELECT m.user_id, u.email::TEXT, m.role
    FROM public.org_members m JOIN auth.users u ON u.id = m.user_id
    WHERE m.org_id = p_org ORDER BY m.role, u.email;
END $$;
GRANT EXECUTE ON FUNCTION public.list_org_members(UUID) TO authenticated;


-- ── 17. Client deliveries ──────────────────────────────────────────────────
-- What the client GETS after the job: a free-text message and/or N labelled links
-- (Drive / WeTransfer / gallery). Keyed 1:1 to the booking and edited as a whole on
-- the booking-detail screen — same shape as invoices (§15). No file uploads.
-- `links` shape: [{ "label": text, "url": text }, …].
-- VISIBILITY: the client sees it on /book/:token only when the booking is paid in full
-- OR `released_at` is set (goodwill early delivery, and €0-comped bookings which can
-- never be "paid in full"). Enforced server-side in get_delivery_by_token below —
-- locked content NEVER reaches the browser.
CREATE TABLE public.deliveries (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id  UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  message     TEXT,
  links       JSONB NOT NULL DEFAULT '[]'::jsonb,
  released_at TIMESTAMPTZ,                       -- manual override: visible regardless of payment
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now(),
  deleted_at  TIMESTAMPTZ,
  UNIQUE (booking_id)                            -- also provides the booking_id index
);
CREATE INDEX deliveries_org_idx ON public.deliveries(org_id);

ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;
-- WITH CHECK also verifies the booking belongs to org_id, so an admin of org A can't
-- attach a delivery to org B's booking (cross-tenant integrity) — mirrors inv_admin.
-- Names QUALIFIED — the previous version's `b.org_id = org_id` bound both sides to
-- `bookings` inside the subquery (`b.org_id = b.org_id`), so the cross-tenant guard
-- never ran. Same bug as the old inv_admin (§15).
CREATE POLICY del_admin ON public.deliveries FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND EXISTS (SELECT 1 FROM public.bookings b
                           WHERE b.id = deliveries.booking_id
                             AND b.org_id = deliveries.org_id));

GRANT SELECT, INSERT, UPDATE, DELETE ON public.deliveries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.deliveries TO service_role;  -- created after the blanket service_role grant
-- deliberately NOTHING to anon: the public page reads via get_delivery_by_token only.

CREATE TRIGGER deliveries_updated BEFORE UPDATE ON public.deliveries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Token accessor: anon-safe. Returns the delivery behind an active pay link. Content
-- (message + links) is returned ONLY when unlocked; when locked it still reports
-- `exists` + `link_count` + `remaining` so the page can render a teaser without ever
-- receiving the content. SECURITY DEFINER bypasses RLS, so every table it reads
-- filters deleted_at itself (§18 rule).
CREATE OR REPLACE FUNCTION public.get_delivery_by_token(p_token TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  b RECORD; d RECORD;
  v_paid NUMERIC; v_has BOOLEAN; v_unlocked BOOLEAN;
BEGIN
  SELECT bk.id, bk.price_total INTO b
    FROM booking_links bl
    JOIN bookings bk ON bk.id = bl.booking_id AND bk.deleted_at IS NULL
   WHERE bl.token = p_token
     AND bl.is_active
     AND bl.deleted_at IS NULL
     AND (bl.expires_at IS NULL OR bl.expires_at > now());
  IF NOT FOUND THEN RETURN NULL; END IF;                 -- unresolved / expired token

  SELECT id, message, links, released_at, updated_at INTO d
    FROM deliveries WHERE booking_id = b.id AND deleted_at IS NULL;

  -- "Attached" means there is something to show — a cleared row must look like no row.
  v_has := d.id IS NOT NULL
       AND (NULLIF(btrim(COALESCE(d.message, '')), '') IS NOT NULL
            OR jsonb_array_length(COALESCE(d.links, '[]'::jsonb)) > 0);
  IF NOT v_has THEN RETURN jsonb_build_object('exists', false); END IF;

  SELECT COALESCE(SUM(amount), 0) INTO v_paid
    FROM payments
   WHERE booking_id = b.id AND status = 'completed' AND deleted_at IS NULL;

  -- Paid in full (card OR admin-recorded cash/bank — same ledger), or manually released.
  v_unlocked := d.released_at IS NOT NULL
             OR (v_paid >= b.price_total AND b.price_total > 0);

  RETURN jsonb_build_object(
    'exists',     true,
    'unlocked',   v_unlocked,
    'remaining',  GREATEST(0, ROUND(b.price_total - v_paid, 2)),
    'link_count', jsonb_array_length(COALESCE(d.links, '[]'::jsonb)),
    'message',    CASE WHEN v_unlocked THEN d.message ELSE NULL END,
    'links',      CASE WHEN v_unlocked THEN COALESCE(d.links, '[]'::jsonb) ELSE '[]'::jsonb END,
    'updated_at', CASE WHEN v_unlocked THEN d.updated_at ELSE NULL END);
END;
$$;
GRANT EXECUTE ON FUNCTION public.get_delivery_by_token(TEXT) TO anon, authenticated;


-- ── 18. Soft delete (DB-enforced) ──────────────────────────────────────────
-- Items are never hard-deleted: every item table has `deleted_at` (defined inline
-- above), and deleting sets it. Reads exclude deleted rows at the DB level via a
-- RESTRICTIVE SELECT policy per table — a restrictive policy is AND-ed with every
-- permissive read policy, so ALL paths (admin/staff/client/token/anon) hide deleted
-- rows automatically; service_role (Edge Functions) has BYPASSRLS and still sees them
-- (for restore/cascade). The booking_summary/work_board views and the SECURITY DEFINER
-- functions (get_busy_ranges, _invoice_bundle) bypass RLS, so they filter `deleted_at`
-- explicitly (above). The no-overlap EXCLUDE is `WHERE (blocking AND deleted_at IS NULL)`
-- so a deleted booking frees its slot.
-- RULE: a new item table MUST get `deleted_at` + a hide_deleted policy here; a new
-- SECURITY DEFINER reader MUST filter `deleted_at IS NULL` itself.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['bookings','booking_slots','booking_links','payments','invoices','invoice_lines',
                           'invoice_links','deliveries','clients','services','staff','staff_services',
                           'tasks','work_items'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS hide_deleted ON public.%I', t);
    EXECUTE format('CREATE POLICY hide_deleted ON public.%I AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL)', t);
  END LOOP;
END $$;

-- Soft-deleting a booking cascade-soft-deletes its children (mirrors the old ON DELETE
-- CASCADE, but reversible and audit-preserving).
CREATE OR REPLACE FUNCTION public.cascade_soft_delete_booking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.deleted_at IS NOT NULL AND OLD.deleted_at IS NULL THEN
    UPDATE public.booking_slots SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.booking_links SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.payments      SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.invoices      SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.deliveries    SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.tasks         SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.work_items    SET deleted_at = NEW.deleted_at WHERE booking_id = NEW.id AND deleted_at IS NULL;
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS bookings_cascade_soft_delete ON public.bookings;
CREATE TRIGGER bookings_cascade_soft_delete AFTER UPDATE OF deleted_at ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.cascade_soft_delete_booking();

-- Soft-deleting an invoice hides its lines AND kills its share links. Without the
-- second UPDATE a revoked invoice's token keeps resolving — the exact bug already
-- recorded once for booking links.
CREATE OR REPLACE FUNCTION public.cascade_soft_delete_invoice() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.deleted_at IS NOT NULL AND OLD.deleted_at IS NULL THEN
    UPDATE public.invoice_lines SET deleted_at = NEW.deleted_at
     WHERE invoice_id = NEW.id AND deleted_at IS NULL;
    UPDATE public.invoice_links SET deleted_at = NEW.deleted_at, is_active = false
     WHERE invoice_id = NEW.id AND deleted_at IS NULL;
    -- The send history goes with it. Leaving it visible would keep listing emails for an
    -- invoice the owner has removed, and the "every address ever used" union would keep
    -- resurrecting recipients from a document that no longer exists.
    UPDATE public.invoice_sends SET deleted_at = NEW.deleted_at
     WHERE invoice_id = NEW.id AND deleted_at IS NULL;
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS invoices_cascade_soft_delete ON public.invoices;
CREATE TRIGGER invoices_cascade_soft_delete AFTER UPDATE OF deleted_at ON public.invoices
  FOR EACH ROW EXECUTE FUNCTION public.cascade_soft_delete_invoice();

-- Soft-deleting a work_item (board card) hides its checklist tasks too.
CREATE OR REPLACE FUNCTION public.cascade_soft_delete_work_item() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.deleted_at IS NOT NULL AND OLD.deleted_at IS NULL THEN
    UPDATE public.tasks SET deleted_at = NEW.deleted_at WHERE work_item_id = NEW.id AND deleted_at IS NULL;
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS work_items_cascade_soft_delete ON public.work_items;
CREATE TRIGGER work_items_cascade_soft_delete AFTER UPDATE OF deleted_at ON public.work_items
  FOR EACH ROW EXECUTE FUNCTION public.cascade_soft_delete_work_item();

-- Soft-delete WRITE path. A direct `UPDATE ... SET deleted_at = now()` from the app is
-- rejected by the restrictive hide_deleted SELECT policy (the new row becomes invisible,
-- which Postgres re-checks during the update → 42501). So all app soft-deletes go through
-- this SECURITY DEFINER RPC: it bypasses RLS for the write while still authorizing the
-- caller against the row's own org. Reads stay protected by the restrictive policies above.
-- Cascade triggers (booking → children, work_item → tasks) still fire on the UPDATE.
CREATE OR REPLACE FUNCTION public.soft_delete(p_table text, p_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $f$
DECLARE v_org uuid;
BEGIN
  -- NOTE re 'deliveries': allowed here for completeness/manual use, but the app must NOT
  -- wire a delete button to it — an upsert(onConflict:booking_id) can't resolve its conflict
  -- target against a soft-deleted row (hide_deleted hides it), so "Remove" clears in place.
  IF p_table NOT IN ('bookings','payments','services','staff','work_items','tasks',
                     'deliveries','invoices','invoice_lines','invoice_sends','expenses',
                     'documents') THEN
    RAISE EXCEPTION 'soft_delete: table % not allowed', p_table USING errcode = '42501';
  END IF;
  EXECUTE format('SELECT org_id FROM public.%I WHERE id = $1 AND deleted_at IS NULL', p_table)
    INTO v_org USING p_id;
  IF v_org IS NULL THEN RETURN; END IF;                 -- already gone / not found → no-op
  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  EXECUTE format('UPDATE public.%I SET deleted_at = now() WHERE id = $1 AND deleted_at IS NULL', p_table)
    USING p_id;
END $f$;
-- Every function here is created EXECUTE-able by PUBLIC (this database has no ALTER
-- DEFAULT PRIVILEGES for functions), so the REVOKE is what keeps `anon` out. The body is
-- gated on is_org_admin so an anon caller only ever got 'forbidden', but a
-- SECURITY DEFINER function should not be callable by the public at all.
REVOKE ALL ON FUNCTION public.soft_delete(text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.soft_delete(text, uuid) TO authenticated;


-- ── 19. Automatic Google Calendar purge on delete/cancel ───────────────────
-- A booking's Google Calendar event must be removed when the booking is soft-deleted
-- or cancelled, regardless of which client did it (a stale frontend, a bulk action, a
-- direct DB change). Postgres can't call Google, so this trigger fires an async HTTP
-- POST (pg_net) to the `purge-booking-events` Edge Function, which deletes the event(s)
-- (booking row + every slot) and clears the ids. Idempotent: if the frontend already
-- removed them via cancel-booking, the function finds nothing to do.
-- One-time setup (NOT re-runnable from this file — secret value is not stored here):
--   CREATE EXTENSION IF NOT EXISTS pg_net;
--   CREATE EXTENSION IF NOT EXISTS supabase_vault;
--   SELECT vault.create_secret('<random>', 'purge_secret', 'shared secret for purge-booking-events');
--   -- set the SAME value as the PURGE_SECRET env secret on the Edge Function.
CREATE OR REPLACE FUNCTION public.purge_booking_calendar() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
DECLARE v_secret text;
BEGIN
  IF (NEW.deleted_at IS NOT NULL AND OLD.deleted_at IS NULL)
     OR (NEW.status = 'cancelled' AND OLD.status IS DISTINCT FROM 'cancelled') THEN
    SELECT decrypted_secret INTO v_secret FROM vault.decrypted_secrets WHERE name = 'purge_secret';
    PERFORM net.http_post(
      url     := 'https://odmwjhysvvbhxytyefhv.supabase.co/functions/v1/purge-booking-events',
      headers := jsonb_build_object('Content-Type','application/json','x-purge-secret', v_secret),
      body    := jsonb_build_object('bookingId', NEW.id)
    );
  END IF;
  RETURN NEW;
END $f$;
DROP TRIGGER IF EXISTS bookings_purge_calendar ON public.bookings;
CREATE TRIGGER bookings_purge_calendar AFTER UPDATE OF deleted_at, status ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.purge_booking_calendar();


-- ── 20. Invoice email — send log, draft logging, and the per-org Google account ──
-- Two separable concerns that share a section because they exist for one feature:
--   (a) invoice_sends  — what was sent, to whom, and whether it actually went.
--   (b) the Google credential that lets us send as the organisation at all.
--
-- Nothing here is ever returned by a token RPC. Contrast organizations.invoice_details,
-- which _invoice_bundle hands out wholesale to anon — which is exactly why the email
-- configuration lives in organizations.invoice_settings and not in that blob.

-- ── 20a. invoice_sends — the send log ──────────────────────────────────────
-- This table IS the "remember every address" feature. A reminder pre-fills with the
-- union of to_emails||cc_emails across an invoice's rows, so sending a one-off copy to
-- a new address automatically includes that address in the next reminder.
--
-- It is also the idempotency guard: the unique (org_id, idempotency_key) means a
-- double-clicked Send, a retried invoke or a browser retry cannot charge the client's
-- inbox twice.
CREATE TABLE public.invoice_sends (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  invoice_id      UUID NOT NULL REFERENCES public.invoices(id)      ON DELETE CASCADE,
  kind            TEXT NOT NULL CHECK (kind    IN ('invoice','reminder')),
  -- 'mailto' = composed into the owner's own mail client. It is logged even though we
  -- cannot observe delivery, because the recipient MEMORY must survive that path too.
  channel         TEXT NOT NULL CHECK (channel IN ('gmail','mailto')),
  -- 'drafted' is deliberately distinct from 'sent': we never claim a delivery we did
  -- not make. The UI labels it "Drafted in your mail app".
  status          TEXT NOT NULL CHECK (status  IN ('sending','sent','failed','drafted')),
  to_emails       TEXT[] NOT NULL DEFAULT '{}',
  cc_emails       TEXT[] NOT NULL DEFAULT '{}',
  bcc_emails      TEXT[] NOT NULL DEFAULT '{}',
  from_email      TEXT,
  subject         TEXT,
  body_preview    TEXT,                -- first ~500 chars; the log is an audit trail, not an archive
  had_attachment  BOOLEAN NOT NULL DEFAULT false,
  share_url       TEXT,
  provider_message_id TEXT,
  provider_thread_id  TEXT,
  error           TEXT,
  idempotency_key TEXT,
  sent_by         UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now(),
  deleted_at      TIMESTAMPTZ
);
CREATE INDEX invoice_sends_invoice_idx ON public.invoice_sends(invoice_id, created_at DESC);
CREATE INDEX invoice_sends_org_idx     ON public.invoice_sends(org_id);
CREATE UNIQUE INDEX invoice_sends_idem_key ON public.invoice_sends(org_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

ALTER TABLE public.invoice_sends ENABLE ROW LEVEL SECURITY;
-- Template: `deliveries` (§17). The column names in the WITH CHECK subquery are
-- TABLE-QUALIFIED on purpose — an unqualified `org_id` there binds to the INNER table
-- and silently becomes `i.org_id = i.org_id`, a tautology. That exact bug shipped twice
-- in this schema (inv_admin and del_admin) before it was caught.
CREATE POLICY isend_admin ON public.invoice_sends FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND EXISTS (SELECT 1 FROM public.invoices i
                           WHERE i.id     = invoice_sends.invoice_id
                             AND i.org_id = invoice_sends.org_id));

-- hide_deleted is declared HERE rather than appended to the §18 array loop, because
-- that loop runs before this table exists on a from-scratch build. Same policy, same
-- RESTRICTIVE semantics — see §18 for the rule.
DROP POLICY IF EXISTS hide_deleted ON public.invoice_sends;
CREATE POLICY hide_deleted ON public.invoice_sends
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);

-- READS only for admins. Every write goes through a definer RPC or service_role: a
-- browser that could INSERT freely could claim channel='gmail', status='sent' for an
-- email that was never sent, which would corrupt the one record of what the client got.
GRANT SELECT ON public.invoice_sends TO authenticated;
GRANT ALL    ON public.invoice_sends TO service_role;   -- created after §11's blanket grant

CREATE TRIGGER invoice_sends_updated BEFORE UPDATE ON public.invoice_sends
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── 20b. log_invoice_draft — the ONLY write path open to the browser ───────
-- The draft/mailto path has no server leg: the browser opens the user's mail client.
-- So the browser must be able to record it — but only as a draft. channel and status
-- are hardcoded here, not taken from the caller.
CREATE OR REPLACE FUNCTION public.log_invoice_draft(
  p_invoice uuid, p_kind text, p_to text[], p_cc text[],
  p_subject text, p_body text, p_share_url text, p_attached boolean)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_org uuid; v_id uuid;
BEGIN
  SELECT org_id INTO v_org FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF v_org IS NULL THEN RAISE EXCEPTION 'invoice not found' USING errcode = '42501'; END IF;
  IF NOT public.is_org_admin(v_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  IF p_kind NOT IN ('invoice','reminder') THEN
    RAISE EXCEPTION 'bad kind' USING errcode = '22023';
  END IF;

  INSERT INTO invoice_sends (org_id, invoice_id, kind, channel, status,
                             to_emails, cc_emails, subject, body_preview,
                             had_attachment, share_url, sent_by)
  VALUES (v_org, p_invoice, p_kind,
          'mailto',            -- hardcoded: a browser may never claim it sent via Gmail
          'drafted',           -- hardcoded: delivery here is unobservable, so never 'sent'
          -- Lowercased + de-duplicated so the "every address ever used" union doesn't
          -- treat Client@x.com and client@x.com as two different people.
          COALESCE((SELECT array_agg(DISTINCT lower(btrim(e))) FROM unnest(p_to) e
                     WHERE btrim(e) <> ''), '{}'),
          COALESCE((SELECT array_agg(DISTINCT lower(btrim(e))) FROM unnest(COALESCE(p_cc,'{}')) e
                     WHERE btrim(e) <> ''), '{}'),
          left(COALESCE(p_subject,''), 200),
          left(COALESCE(p_body,''), 500),
          COALESCE(p_attached, false), p_share_url, auth.uid())
  RETURNING id INTO v_id;
  RETURN v_id;
END $$;
REVOKE ALL ON FUNCTION public.log_invoice_draft(uuid,text,text[],text[],text,text,text,boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.log_invoice_draft(uuid,text,text[],text[],text,text,text,boolean) TO authenticated;


-- ── 20c. org_google_accounts — the per-org sending credential ──────────────
-- WHY THE REFRESH TOKEN IS NOT IN THIS TABLE.
-- A Gmail-send refresh token is an IMPERSONATION credential: whoever holds it can send
-- mail as the business owner, indefinitely, until it is revoked at Google. A plain TEXT
-- column would put it in every `SELECT *`, every pg_dump, every Studio table view and
-- every point-in-time backup. It goes in Supabase Vault (already in use — see §19's
-- purge_secret) and this table keeps only the secret's id.
--
-- RLS is enabled with NO POLICIES and grants to service_role ONLY. That is the point:
-- an org ADMIN must not be able to read their own org's token either, because the
-- Settings page never needs it — google_connection_status returns status, not secrets.
-- Precedent for a policy-less, grant-less config table: invoice_counters (§15d).
--
-- No deleted_at: this is a credential, not an item, so the §18 soft-delete rule does
-- not apply. Disconnecting REVOKES at Google and deletes the row outright — a
-- soft-deleted credential that still works at Google would be a trap.
CREATE TABLE public.org_google_accounts (
  org_id            UUID PRIMARY KEY REFERENCES public.organizations(id) ON DELETE CASCADE,
  google_email      TEXT NOT NULL,          -- the account that consented; NOT necessarily the From
  google_sub        TEXT,
  scopes            TEXT[] NOT NULL DEFAULT '{}',
  refresh_secret_id UUID NOT NULL,          -- vault.secrets.id — never the token itself
  access_token      TEXT,                   -- short-lived cache; see google_send_credentials
  access_expires_at TIMESTAMPTZ,
  connected_by      UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  connected_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_used_at      TIMESTAMPTZ,
  last_error        TEXT,                   -- surfaced in Settings so a dead connection is visible
  updated_at        TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.org_google_accounts ENABLE ROW LEVEL SECURITY;   -- deliberately no policies
GRANT ALL ON public.org_google_accounts TO service_role;
-- nothing to authenticated, nothing to anon.
CREATE TRIGGER org_google_accounts_updated BEFORE UPDATE ON public.org_google_accounts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── 20d. google_oauth_states — CSRF state for the connect flow ─────────────
-- The callback reads the org id from THIS TABLE, never from the query string. That is
-- the actual CSRF guard: without it, a forged callback could bind an attacker's Google
-- account to someone else's organisation, and every invoice would then be sent from it.
CREATE TABLE public.google_oauth_states (
  state      TEXT PRIMARY KEY,
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES auth.users(id)           ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT now() + interval '15 minutes',
  used_at    TIMESTAMPTZ                      -- set once; a replayed callback finds it non-null
);
ALTER TABLE public.google_oauth_states ENABLE ROW LEVEL SECURITY;   -- deliberately no policies
GRANT ALL ON public.google_oauth_states TO service_role;

-- ── 20e. Credential accessors ──────────────────────────────────────────────
-- Store: called by connect-google-callback (service_role) after a successful exchange.
CREATE OR REPLACE FUNCTION public.google_store_credentials(
  p_org uuid, p_email text, p_sub text, p_scopes text[],
  p_refresh_token text, p_user uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_secret_id uuid;
BEGIN
  SELECT refresh_secret_id INTO v_secret_id FROM org_google_accounts WHERE org_id = p_org;

  IF v_secret_id IS NULL THEN
    v_secret_id := vault.create_secret(
      p_refresh_token, 'google_refresh_' || p_org::text, 'Gmail send refresh token');
  ELSE
    -- REPLACE the existing secret rather than creating a second one. Google keeps a
    -- limited number of refresh tokens per client/user and silently revokes the oldest,
    -- so accumulating orphaned secrets would eventually revoke the one in use.
    PERFORM vault.update_secret(v_secret_id, p_refresh_token);
  END IF;

  INSERT INTO org_google_accounts (org_id, google_email, google_sub, scopes,
                                   refresh_secret_id, connected_by, last_error,
                                   access_token, access_expires_at)
  VALUES (p_org, p_email, p_sub, COALESCE(p_scopes,'{}'), v_secret_id, p_user, NULL, NULL, NULL)
  ON CONFLICT (org_id) DO UPDATE SET
    google_email      = EXCLUDED.google_email,
    google_sub        = EXCLUDED.google_sub,
    scopes            = EXCLUDED.scopes,
    refresh_secret_id = EXCLUDED.refresh_secret_id,
    connected_by      = EXCLUDED.connected_by,
    connected_at      = now(),
    last_error        = NULL,   -- a fresh consent clears any stale failure
    access_token      = NULL,   -- and invalidates the cached access token
    access_expires_at = NULL;
END $$;
REVOKE ALL ON FUNCTION public.google_store_credentials(uuid,text,text,text[],text,uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.google_store_credentials(uuid,text,text,text[],text,uuid) TO service_role;

-- Read: service_role ONLY. This is the one function that hands out the decrypted token.
CREATE OR REPLACE FUNCTION public.google_send_credentials(p_org uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g RECORD; v_token text;
BEGIN
  SELECT * INTO g FROM org_google_accounts WHERE org_id = p_org;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT decrypted_secret INTO v_token FROM vault.decrypted_secrets WHERE id = g.refresh_secret_id;
  RETURN jsonb_build_object(
    'refresh_token',     v_token,
    'google_email',      g.google_email,
    'scopes',            g.scopes,
    'access_token',      g.access_token,
    'access_expires_at', g.access_expires_at);
END $$;
-- The REVOKE is not optional: this database has no ALTER DEFAULT PRIVILEGES, so every
-- new function is created EXECUTE-able by PUBLIC. Without it, any signed-in user could
-- call this and read another organisation's Gmail token.
REVOKE ALL ON FUNCTION public.google_send_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.google_send_credentials(uuid) TO service_role;

-- Status: what the Settings page is allowed to know. No token, ever.
CREATE OR REPLACE FUNCTION public.google_connection_status(p_org uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g RECORD;
BEGIN
  IF NOT public.is_org_admin(p_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  SELECT * INTO g FROM org_google_accounts WHERE org_id = p_org;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('connected', false);
  END IF;
  RETURN jsonb_build_object(
    'connected',    true,
    'email',        g.google_email,
    -- can_send is what the UI actually branches on. A connection that predates the
    -- gmail.send scope is "connected" but cannot send, and must prompt a reconnect
    -- rather than failing at the moment the owner tries to email a client.
    'can_send',     ('https://www.googleapis.com/auth/gmail.send' = ANY(g.scopes)),
    'scopes',       to_jsonb(g.scopes),
    'connected_at', g.connected_at,
    'last_used_at', g.last_used_at,
    'last_error',   g.last_error);
END $$;
REVOKE ALL ON FUNCTION public.google_connection_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.google_connection_status(uuid) TO authenticated;

-- Disconnect: drop the credential AND its Vault secret in one atomic step.
-- Exists because the alternative is deleting from `vault.secrets` over PostgREST, which
-- depends on the vault schema being exposed — it is not, by default. Leaving the secret
-- behind would also orphan an encrypted row nothing references, forever.
-- Revoking at GOOGLE is the Edge Function's job: Postgres cannot make that call.
CREATE OR REPLACE FUNCTION public.google_delete_credentials(p_org uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_secret_id uuid;
BEGIN
  SELECT refresh_secret_id INTO v_secret_id FROM org_google_accounts WHERE org_id = p_org;
  DELETE FROM org_google_accounts WHERE org_id = p_org;
  IF v_secret_id IS NOT NULL THEN
    DELETE FROM vault.secrets WHERE id = v_secret_id;
  END IF;
END $$;
REVOKE ALL ON FUNCTION public.google_delete_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.google_delete_credentials(uuid) TO service_role;


-- ── 21. Restore — undoing a soft delete ────────────────────────────────────
-- Soft delete has always meant nothing is really destroyed (§18), but until now there was
-- no way back: `hide_deleted` is a RESTRICTIVE SELECT policy, so an admin cannot even SEE
-- a deleted row, let alone revive one. A job cancelled because the client went quiet was
-- effectively gone the moment they came back.
--
-- THE KEY IDEA: the delete cascade stamps every child with the PARENT'S OWN deleted_at
-- timestamp. Matching on that timestamp makes restore an exact reverse of one delete —
-- anything the owner had removed SEPARATELY beforehand carries a different timestamp and
-- correctly stays deleted. A blanket "un-delete everything under this booking" would
-- silently resurrect those too.
--
-- These are SECURITY DEFINER because they must read and write rows that RLS hides.

CREATE OR REPLACE FUNCTION public.restore_booking(p_booking uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_org uuid; v_deleted timestamptz; v_slot RECORD;
  v_ok int := 0; v_clash jsonb := '[]'::jsonb;
BEGIN
  SELECT org_id, deleted_at INTO v_org, v_deleted FROM bookings WHERE id = p_booking;
  IF v_org IS NULL THEN RAISE EXCEPTION 'booking not found' USING errcode = '42501'; END IF;
  IF NOT public.is_org_admin(v_org) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  IF v_deleted IS NULL THEN
    RETURN jsonb_build_object('restored', false, 'reason', 'not_deleted');
  END IF;

  UPDATE bookings SET deleted_at = NULL WHERE id = p_booking;

  -- is_active is reset alongside deleted_at on both link tables: the delete path switched
  -- it off, and a link that is "not deleted" but still inactive would resolve to nothing.
  UPDATE booking_links SET deleted_at = NULL, is_active = true
   WHERE booking_id = p_booking AND deleted_at = v_deleted;
  UPDATE payments   SET deleted_at = NULL WHERE booking_id = p_booking AND deleted_at = v_deleted;
  UPDATE deliveries SET deleted_at = NULL WHERE booking_id = p_booking AND deleted_at = v_deleted;
  UPDATE tasks      SET deleted_at = NULL WHERE booking_id = p_booking AND deleted_at = v_deleted;
  UPDATE work_items SET deleted_at = NULL WHERE booking_id = p_booking AND deleted_at = v_deleted;

  -- An invoice DETACHED at delete time (delete_booking with "keep the invoice") has
  -- booking_id NULL and was never stamped, so it is untouched here — correct: it is a
  -- standalone document now, possibly with its own payments, and must not be re-attached.
  UPDATE invoices SET deleted_at = NULL WHERE booking_id = p_booking AND deleted_at = v_deleted;
  UPDATE invoice_lines l SET deleted_at = NULL FROM invoices i
   WHERE i.booking_id = p_booking AND l.invoice_id = i.id AND l.deleted_at = v_deleted;
  UPDATE invoice_links k SET deleted_at = NULL, is_active = true FROM invoices i
   WHERE i.booking_id = p_booking AND k.invoice_id = i.id AND k.deleted_at = v_deleted;
  UPDATE invoice_sends s SET deleted_at = NULL FROM invoices i
   WHERE i.booking_id = p_booking AND s.invoice_id = i.id AND s.deleted_at = v_deleted;

  -- Slots go back ONE AT A TIME. That time may have been sold to another job since, and
  -- booking_slots_no_overlap would abort the entire restore on the first clash. Each slot
  -- gets its own subtransaction so a conflict is REPORTED rather than silently dropped or
  -- taking the whole booking down with it.
  FOR v_slot IN SELECT id, start_at, end_at, label FROM booking_slots
                 WHERE booking_id = p_booking AND deleted_at = v_deleted
                 ORDER BY start_at LOOP
    BEGIN
      UPDATE booking_slots SET deleted_at = NULL WHERE id = v_slot.id;
      v_ok := v_ok + 1;
    EXCEPTION WHEN exclusion_violation THEN
      v_clash := v_clash || jsonb_build_object(
        'start_at', v_slot.start_at, 'end_at', v_slot.end_at, 'label', v_slot.label);
    END;
  END LOOP;

  RETURN jsonb_build_object('restored', true,
                            'slots_restored', v_ok,
                            'slots_conflicted', v_clash);
END $$;
REVOKE ALL ON FUNCTION public.restore_booking(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.restore_booking(uuid) TO authenticated;

-- Standalone invoice (or one whose booking is staying deleted).
CREATE OR REPLACE FUNCTION public.restore_invoice(p_invoice uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_org uuid; v_deleted timestamptz;
BEGIN
  SELECT org_id, deleted_at INTO v_org, v_deleted FROM invoices WHERE id = p_invoice;
  IF v_org IS NULL THEN RAISE EXCEPTION 'invoice not found' USING errcode = '42501'; END IF;
  IF NOT public.is_org_admin(v_org) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  IF v_deleted IS NULL THEN
    RETURN jsonb_build_object('restored', false, 'reason', 'not_deleted');
  END IF;

  UPDATE invoices      SET deleted_at = NULL WHERE id = p_invoice;
  UPDATE invoice_lines SET deleted_at = NULL WHERE invoice_id = p_invoice AND deleted_at = v_deleted;
  UPDATE invoice_links SET deleted_at = NULL, is_active = true
   WHERE invoice_id = p_invoice AND deleted_at = v_deleted;
  UPDATE invoice_sends SET deleted_at = NULL WHERE invoice_id = p_invoice AND deleted_at = v_deleted;

  -- A restored invoice that never got a due date (it was deleted when §20's backfill ran)
  -- would sit unpaid forever without ever reading as overdue. Fill it the same way
  -- save_invoice would, from the org's payment terms.
  UPDATE invoices SET due_date = COALESCE(issue_date, service_date, created_at::date)
                    + COALESCE((SELECT (o.invoice_settings->>'payment_terms_days')::int
                                  FROM organizations o WHERE o.id = v_org), 14)
   WHERE id = p_invoice AND due_date IS NULL AND status = 'issued';

  RETURN jsonb_build_object('restored', true);
END $$;
REVOKE ALL ON FUNCTION public.restore_invoice(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.restore_invoice(uuid) TO authenticated;

-- ── 21a. Reading what is deleted ───────────────────────────────────────────
-- Needed because `hide_deleted` is RESTRICTIVE: an admin's own SELECT can never return a
-- deleted row, so the "Deleted" view has to come through a definer function.
CREATE OR REPLACE FUNCTION public.list_deleted_bookings(p_org uuid)
RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_org_admin(p_org) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  RETURN COALESCE((
    SELECT jsonb_agg(x ORDER BY x->>'deleted_at' DESC) FROM (
      SELECT jsonb_build_object(
        'id', b.id, 'booking_ref', b.booking_ref, 'title', b.title, 'status', b.status,
        'start_at', b.start_at, 'price_total', b.price_total, 'deleted_at', b.deleted_at,
        'client_name', COALESCE(c.name, b.contact_name)) AS x
        FROM bookings b LEFT JOIN clients c ON c.id = b.client_id
       WHERE b.org_id = p_org AND b.deleted_at IS NOT NULL) s), '[]'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.list_deleted_bookings(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_deleted_bookings(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.list_deleted_invoices(p_org uuid)
RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_org_admin(p_org) THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
  RETURN COALESCE((
    SELECT jsonb_agg(x ORDER BY x->>'deleted_at' DESC) FROM (
      SELECT jsonb_build_object(
        'id', i.id, 'status', i.status, 'title', i.title,
        'invoice_number', CASE WHEN i.number_seq IS NULL THEN NULL
          ELSE COALESCE(UPPER(NULLIF(o.invoice_details->>'invoice_prefix','')), 'INV')
               || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0') END,
        'service_date', i.service_date, 'deleted_at', i.deleted_at,
        'has_booking', i.booking_id IS NOT NULL,
        'client_name', COALESCE(c.name, i.contact_name),
        'amount_gross', COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                                   WHERE l.invoice_id = i.id), 0)) AS x
        FROM invoices i
        LEFT JOIN clients c       ON c.id = i.client_id
        LEFT JOIN organizations o ON o.id = i.org_id
       WHERE i.org_id = p_org AND i.deleted_at IS NOT NULL) s), '[]'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.list_deleted_invoices(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_deleted_invoices(uuid) TO authenticated;


-- ═══ 22. Expenses — what the work COST ══════════════════════════════════════
-- bookings.price_expenses and invoices.amount_expenses have existed since the start with
-- no way to put a number in either, so every "net of expenses" figure on screen was
-- identical to the gross figure beside it. This is the table behind them.
--
-- ONE table for both kinds, booking_id nullable:
--   * linked     — a cost incurred FOR a job (second shooter, fuel, parking, props)
--   * standalone — an overhead belonging to no job (software, insurance, gear)
-- Two tables would mean two answers to "what did I spend in October", and they would
-- drift the first time one was written without the other.
CREATE TABLE IF NOT EXISTS public.expenses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  -- ON DELETE SET NULL, never CASCADE: money really spent stays in the P&L even if the
  -- job it was for is removed. A cancelled shoot's parking ticket was still paid.
  booking_id  UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
  category    TEXT NOT NULL DEFAULT 'Other',
  description TEXT NOT NULL,
  amount      NUMERIC(10,2) NOT NULL CHECK (amount >= 0),
  -- The date the money left, which is what a P&L buckets by — not when the row was typed.
  spent_on    DATE NOT NULL DEFAULT CURRENT_DATE,
  vendor      TEXT,
  notes       TEXT,
  -- Rebilled to the client on the invoice? Lets profit-per-job separate a cost absorbed
  -- from one passed on.
  billable    BOOLEAN NOT NULL DEFAULT false,
  created_by  UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at  TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS expenses_org_date_idx ON public.expenses(org_id, spent_on DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS expenses_booking_idx  ON public.expenses(booking_id)            WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS expenses_category_idx ON public.expenses(org_id, category)      WHERE deleted_at IS NULL;

DROP TRIGGER IF EXISTS expenses_updated ON public.expenses;
CREATE TRIGGER expenses_updated BEFORE UPDATE ON public.expenses
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

-- Admin only, and NOTHING to anon. An expense row states what you paid your second
-- shooter and therefore what your margin is; get_invoice_by_token is granted to anon, so
-- a client holding a share link must never be able to reach this table.
-- WITH CHECK column names are TABLE-QUALIFIED on purpose: an unqualified `org_id` in the
-- subquery binds to the INNER table and silently becomes a tautology (see §20a).
DROP POLICY IF EXISTS exp_admin ON public.expenses;
CREATE POLICY exp_admin ON public.expenses FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND (expenses.booking_id IS NULL
                   OR EXISTS (SELECT 1 FROM public.bookings b
                               WHERE b.id = expenses.booking_id
                                 AND b.org_id = expenses.org_id)));

-- Declared here, not in the §18 array loop: that loop runs before this table exists on a
-- from-scratch build. Same RESTRICTIVE semantics.
DROP POLICY IF EXISTS hide_deleted ON public.expenses;
CREATE POLICY hide_deleted ON public.expenses
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.expenses TO authenticated;
GRANT ALL ON public.expenses TO service_role;


-- ── 22b. get_profit — income vs what it cost ───────────────────────────────
-- Companion to get_earnings, which answers "what did I bill". This answers "what did I
-- keep", which needs the expenses table and therefore could not exist before §22.
--
-- Income uses the WORK-DONE basis (issued invoices by service_date) because expenses are
-- bucketed by spent_on. Pairing accrual income against cash-dated costs would make every
-- month wrong in both directions.
CREATE OR REPLACE FUNCTION public.get_profit(
  p_org   uuid,
  p_from  date DEFAULT NULL,
  p_to    date DEFAULT NULL,
  p_staff uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_result jsonb;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  WITH inc AS (
    SELECT i.id, i.service_date AS d, b.client_id,
           COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                      WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0) AS amount
      FROM invoices i
      LEFT JOIN bookings b ON b.id = i.booking_id
     WHERE i.org_id = p_org AND i.deleted_at IS NULL AND i.status = 'issued'
       AND (p_staff IS NULL OR i.staff_id = p_staff)
       AND (p_from IS NULL OR i.service_date >= p_from)
       AND (p_to   IS NULL OR i.service_date <= p_to)
  ),
  exp AS (
    -- A standalone expense has no booking and therefore no client: it lands in the
    -- Unattributed bucket rather than being dropped, because an overhead is still money
    -- that left the business.
    SELECT e.id, e.spent_on AS d, e.category, e.amount, e.billable, e.invoice_id, b.client_id
      FROM expenses e
      LEFT JOIN bookings b ON b.id = e.booking_id
     WHERE e.org_id = p_org AND e.deleted_at IS NULL
       -- Worker scope: only costs on that worker's jobs. Overheads (b.staff_id IS NULL
       -- because there is no booking) fall out here, which is the whole point.
       AND (p_staff IS NULL OR b.staff_id = p_staff)
       AND (p_from IS NULL OR e.spent_on >= p_from)
       AND (p_to   IS NULL OR e.spent_on <= p_to)
  ),
  months AS (
    SELECT m, SUM(i_amt) AS income, SUM(e_amt) AS expenses
      FROM (
        SELECT to_char(date_trunc('month', d),'YYYY-MM') AS m, amount AS i_amt, 0::numeric AS e_amt
          FROM inc WHERE d IS NOT NULL
        UNION ALL
        SELECT to_char(date_trunc('month', d),'YYYY-MM'), 0::numeric, amount FROM exp
      ) u
     GROUP BY m
  )
  SELECT jsonb_build_object(
    -- 'org' → the total is Profit. 'worker' → it is Contribution, overheads excluded.
    'scope', CASE WHEN p_staff IS NULL THEN 'org' ELSE 'worker' END,
    'totals', jsonb_build_object(
      'income',   COALESCE((SELECT SUM(amount) FROM inc), 0),
      'expenses', COALESCE((SELECT SUM(amount) FROM exp), 0),
      'profit',   COALESCE((SELECT SUM(amount) FROM inc), 0) - COALESCE((SELECT SUM(amount) FROM exp), 0),
      -- Costs ACTUALLY charged to a client, keyed on invoice_id rather than the billable
      -- flag: a cost can be marked billable and still not be charged, because its invoice
      -- was already issued and could not be changed. Those are genuinely absorbed, and
      -- counting them here would claim income that was never billed.
      -- A charged cost is already inside `income` as an invoice line, so it is REPORTED
      -- separately and never subtracted twice.
      'billable_expenses', COALESCE((SELECT SUM(amount) FROM exp WHERE invoice_id IS NOT NULL), 0)
    ),
    'by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'month', m, 'income', income, 'expenses', expenses, 'profit', income - expenses
             ) ORDER BY m) FROM months), '[]'::jsonb),
    'by_category', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('category', category, 'amount', amt) ORDER BY amt DESC)
        FROM (SELECT category, SUM(amount) AS amt FROM exp GROUP BY category) t), '[]'::jsonb),
    'by_client', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'client_id', cid, 'client_name', cname,
               'income', cinc, 'expenses', cexp, 'profit', cinc - cexp
             ) ORDER BY (cinc - cexp) DESC)
        FROM (
          SELECT k.cid, COALESCE(c.name, 'Unattributed') AS cname,
                 COALESCE((SELECT SUM(amount) FROM inc WHERE inc.client_id IS NOT DISTINCT FROM k.cid), 0) AS cinc,
                 COALESCE((SELECT SUM(amount) FROM exp WHERE exp.client_id IS NOT DISTINCT FROM k.cid), 0) AS cexp
            FROM (SELECT client_id AS cid FROM inc UNION SELECT client_id FROM exp) k
            LEFT JOIN clients c ON c.id = k.cid
        ) t), '[]'::jsonb)
  ) INTO v_result;

  RETURN v_result;
END $$;

-- SECURITY DEFINER over the whole org's money. Every new function here starts life as
-- EXECUTE TO PUBLIC, so anon could call it; the is_org_admin gate above would reject it,
-- but the grant is removed rather than relied upon.

-- SECURITY DEFINER over the whole org's money; every new function starts
-- EXECUTE TO PUBLIC, so the grant is removed rather than relied upon.
REVOKE ALL ON FUNCTION public.get_profit(uuid, date, date, uuid) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.get_profit(uuid, date, date, uuid) TO authenticated;


-- Which invoice this cost was actually charged on.
--
-- `billable` alone was only a LABEL: ticking it changed no invoice, so a cost marked
-- "rebilled to the client" never reached the client. This column records the charge that
-- was really made, which is also what stops a second line being added when the cost is
-- edited again.
--
-- NULL means the cost has not been charged — either it is absorbed, or its invoice was
-- already issued and therefore could not be changed.
ALTER TABLE public.expenses
  ADD COLUMN IF NOT EXISTS invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS expenses_invoice_idx
  ON public.expenses(invoice_id) WHERE deleted_at IS NULL AND invoice_id IS NOT NULL;


-- ═══ 23. Work blocks — post-production as real, reserved time ═══════════════
-- A work item (editing, colour grading, delivery) takes hours that are already owed.
-- Until now it had no time at all, so "what is available" counted only shoots and the
-- owner was left hoping there would be enough evening left to edit.
--
-- Work blocks live in `booking_slots`, NOT in a table of their own. That is the whole
-- design: `booking_slots_no_overlap` is
--     EXCLUDE (staff_id WITH =, tstzrange(start_at,end_at) WITH &&) WHERE (blocking AND …)
-- — it never mentions booking_id, so it covers any row in this table. A separate
-- work_slots table would carry its OWN constraint, and two constraints cannot see each
-- other: a shoot could still be booked straight over editing time, which is precisely
-- what this feature exists to stop. One table, one constraint, one answer about who is
-- free. `get_busy_ranges` and the admin picker read this table too, so both learn about
-- reserved work time without knowing it exists.
ALTER TABLE public.booking_slots ALTER COLUMN booking_id DROP NOT NULL;

ALTER TABLE public.booking_slots
  ADD COLUMN IF NOT EXISTS work_item_id UUID REFERENCES public.work_items(id) ON DELETE CASCADE;

-- Exactly one owner. A slot belonging to both, or to neither, is meaningless and would
-- make every "whose block is this?" query ambiguous.
ALTER TABLE public.booking_slots DROP CONSTRAINT IF EXISTS booking_slots_owner_one_of;
ALTER TABLE public.booking_slots
  ADD CONSTRAINT booking_slots_owner_one_of
  CHECK (num_nonnulls(booking_id, work_item_id) = 1);

CREATE INDEX IF NOT EXISTS booking_slots_work_idx
  ON public.booking_slots(work_item_id) WHERE work_item_id IS NOT NULL;

-- A work block always reserves the worker. John's decision, and the point of the
-- feature: the hours are already committed, so they are unavailable to clients and
-- warned about for him, exactly like a shoot.
--
-- ⚠ This predicate is mirrored in `supabase/functions/_shared/booking-event.ts`
-- (BLOCKING_STATUSES + heldUnconfirmed), which decides whether the booking appears in
-- Google Calendar. The two must agree: whatever reserves a slot here has to be visible in
-- the diary, or the owner sees a free day that is already promised. If you change the
-- statuses below, change them there too.
CREATE OR REPLACE FUNCTION public.slot_set_blocking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.work_item_id IS NOT NULL THEN
    NEW.blocking := true;
    RETURN NEW;
  END IF;
  SELECT (status IN ('hold','booked','in_progress','done')
          OR (status = 'pending' AND created_by = 'admin')) INTO NEW.blocking
    FROM public.bookings WHERE id = NEW.booking_id;
  RETURN NEW;
END $f$;

-- Public availability must see reserved work time, or a client books over the evening
-- already promised to editing. The join becomes LEFT because a work slot has no booking.
CREATE OR REPLACE FUNCTION public.get_busy_ranges(
  p_staff_id UUID, range_start TIMESTAMPTZ, range_end TIMESTAMPTZ
) RETURNS TABLE (start_at TIMESTAMPTZ, end_at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT s.start_at, s.end_at
    FROM booking_slots s
    LEFT JOIN bookings   b ON b.id = s.booking_id
    LEFT JOIN work_items w ON w.id = s.work_item_id
   WHERE s.staff_id = p_staff_id
     AND s.deleted_at IS NULL
     AND s.start_at < range_end AND s.end_at > range_start
     AND (
       -- reserved post-production time
       (s.work_item_id IS NOT NULL AND s.blocking AND w.deleted_at IS NULL)
       -- or a shoot in a status that holds the worker
       OR (s.booking_id IS NOT NULL AND b.deleted_at IS NULL
           AND ( b.status IN ('booked','in_progress','done')
                 OR (b.status = 'hold' AND b.hold_expires_at > now()) ))
     );
$$;
GRANT EXECUTE ON FUNCTION public.get_busy_ranges(UUID,TIMESTAMPTZ,TIMESTAMPTZ) TO anon, authenticated;

-- One task can cover several shoots (a week's edit), and one shoot can need several
-- tasks (edit, grade, deliver). work_items.booking_id could only ever say one thing.
CREATE TABLE IF NOT EXISTS public.work_item_bookings (
  work_item_id UUID NOT NULL REFERENCES public.work_items(id)   ON DELETE CASCADE,
  booking_id   UUID NOT NULL REFERENCES public.bookings(id)     ON DELETE CASCADE,
  org_id       UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (work_item_id, booking_id)
);
-- No deleted_at on purpose: this is a re-creatable LINK, not an item, so it follows the
-- same rule as staff_services unassign and org_members removal (§18) and is hard-deleted.
CREATE INDEX IF NOT EXISTS wib_booking_idx ON public.work_item_bookings(booking_id);
CREATE INDEX IF NOT EXISTS wib_org_idx     ON public.work_item_bookings(org_id);

ALTER TABLE public.work_item_bookings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS wib_admin ON public.work_item_bookings;
-- Table-qualified in the WITH CHECK on purpose: an unqualified org_id binds to the INNER
-- table and silently becomes a tautology (that bug shipped twice in this schema).
CREATE POLICY wib_admin ON public.work_item_bookings FOR ALL
  USING (public.is_org_admin(org_id))
  WITH CHECK (public.is_org_admin(org_id)
              AND EXISTS (SELECT 1 FROM public.work_items w
                           WHERE w.id = work_item_bookings.work_item_id
                             AND w.org_id = work_item_bookings.org_id)
              AND EXISTS (SELECT 1 FROM public.bookings b
                           WHERE b.id = work_item_bookings.booking_id
                             AND b.org_id = work_item_bookings.org_id));

GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_item_bookings TO authenticated;
GRANT ALL ON public.work_item_bookings TO service_role;

-- Backfill from the single FK so nothing is lost. work_items.booking_id is KEPT as the
-- originating booking (the work_board view and the card UI read it); the join table is
-- the full picture.
INSERT INTO public.work_item_bookings (work_item_id, booking_id, org_id)
SELECT w.id, w.booking_id, w.org_id
  FROM public.work_items w
 WHERE w.booking_id IS NOT NULL AND w.deleted_at IS NULL
ON CONFLICT DO NOTHING;


-- ═══ 24. Work stages — the board's columns, per organization ════════════════
-- The four stages were a CHECK constraint, so renaming one or adding "Client review"
-- meant a schema migration. They are rows now.
--
-- work_items.production_status keeps holding the stage KEY (text), so there is no data
-- migration and every existing row stays valid — the CHECK is simply dropped and the
-- seeded keys match what is already stored.
CREATE TABLE IF NOT EXISTS public.work_stages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  -- Stable slug stored on work_items. The LABEL can be renamed freely; the key must not
  -- change, or every card sitting in that column would be orphaned.
  key        TEXT NOT NULL,
  label      TEXT NOT NULL,
  sort       INT  NOT NULL DEFAULT 0,
  -- Terminal stage: work finished. Drives "still owed" logic rather than a hardcoded
  -- comparison with the string 'delivered'.
  is_done    BOOLEAN NOT NULL DEFAULT false,
  -- Google Calendar's own event colour (1–11). Stored as Google's id rather than a hex
  -- so the calendar and the board cannot disagree — Google has no arbitrary colours.
  color_id   TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS work_stages_org_key
  ON public.work_stages(org_id, key) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS work_stages_org_idx ON public.work_stages(org_id, sort);

ALTER TABLE public.work_stages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS work_stages_admin ON public.work_stages;
CREATE POLICY work_stages_admin ON public.work_stages FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
DROP POLICY IF EXISTS hide_deleted ON public.work_stages;
CREATE POLICY hide_deleted ON public.work_stages
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_stages TO authenticated;
GRANT ALL ON public.work_stages TO service_role;

-- Seed every org with exactly what the CHECK used to allow, so nothing moves.
INSERT INTO public.work_stages (org_id, key, label, sort, is_done, color_id)
SELECT o.id, v.key, v.label, v.sort, v.is_done, v.color_id
FROM public.organizations o
CROSS JOIN (VALUES
  ('to_edit',    'To edit',    1, false, '5'),
  ('editing',    'Editing',    2, false, '5'),
  ('to_deliver', 'To deliver', 3, false, '5'),
  ('delivered',  'Delivered',  4, true,  '2')
) AS v(key, label, sort, is_done, color_id)
WHERE NOT EXISTS (
  SELECT 1 FROM public.work_stages ws
   WHERE ws.org_id = o.id AND ws.key = v.key AND ws.deleted_at IS NULL);

-- The constraints that made stages fixed.
ALTER TABLE public.work_items DROP CONSTRAINT IF EXISTS work_items_production_status_check;
ALTER TABLE public.bookings   DROP CONSTRAINT IF EXISTS bookings_production_status_check;

-- Deleting a stage must not strand the cards sitting in it. The caller names where they
-- go, and the move + the delete happen together — doing it in the app would leave cards
-- pointing at a stage that no longer exists if the second call failed.
CREATE OR REPLACE FUNCTION public.delete_work_stage(p_stage uuid, p_move_to uuid)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org uuid; v_key text; v_target text; v_moved int; v_left int;
BEGIN
  SELECT org_id, key INTO v_org, v_key FROM work_stages
   WHERE id = p_stage AND deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'not_found'); END IF;
  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  -- The last remaining stage cannot go: the board would have nowhere to put a card.
  SELECT count(*) INTO v_left FROM work_stages
   WHERE org_id = v_org AND deleted_at IS NULL AND id <> p_stage;
  IF v_left = 0 THEN RETURN jsonb_build_object('ok', false, 'error', 'last_stage'); END IF;

  SELECT key INTO v_target FROM work_stages
   WHERE id = p_move_to AND org_id = v_org AND deleted_at IS NULL AND id <> p_stage;
  IF v_target IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'bad_target'); END IF;

  UPDATE work_items SET production_status = v_target
   WHERE org_id = v_org AND production_status = v_key AND deleted_at IS NULL;
  GET DIAGNOSTICS v_moved = ROW_COUNT;

  -- A booking mirrors its card's stage for the calendar description; keep them in step.
  UPDATE bookings SET production_status = v_target
   WHERE org_id = v_org AND production_status = v_key AND deleted_at IS NULL;

  UPDATE work_stages SET deleted_at = now() WHERE id = p_stage;
  RETURN jsonb_build_object('ok', true, 'moved', v_moved, 'to', v_target);
END $$;
REVOKE ALL ON FUNCTION public.delete_work_stage(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_work_stage(uuid, uuid) TO authenticated;


-- ═══ 25. Work tasks — type, description, and the Delivered archive ══════════
-- Three gaps the board had:
--   1. No DESCRIPTION. A card title is one line; the brief, the client's notes and the
--      "don't forget the drone shot at 0:42" had nowhere to live, so they lived in the
--      owner's head.
--   2. No WORK TYPE. The calendar event's first line read "Work: To edit" — which is the
--      BOARD COLUMN, not the kind of work. Nothing recorded whether an evening was an
--      edit, a grade or an export, so the calendar could not say.
--   3. No ARCHIVE. Everything ends in a terminal stage and stays there forever, so the
--      Delivered column grows without limit and buries this week's work.
ALTER TABLE public.work_items ADD COLUMN IF NOT EXISTS description TEXT;
-- The work_types KEY (not its label) — same rule as production_status: labels are
-- renameable, keys are referenced.
ALTER TABLE public.work_items ADD COLUMN IF NOT EXISTS work_type TEXT;
-- When the card ENTERED a terminal stage. Maintained by a trigger, never by the app:
-- the archive countdown must not restart because something else on the card was saved.
ALTER TABLE public.work_items ADD COLUMN IF NOT EXISTS done_at TIMESTAMPTZ;

-- ── The vocabulary of work, per organization ───────────────────────────────
-- A TABLE rather than a TypeScript constant, because the calendar also needs the label:
-- a constant would have to be duplicated into the Edge Function, and the two would drift
-- the first time a type was renamed. Same shape as work_stages (§24) so the existing
-- stage manager can be generalised to manage these too, with no migration.
-- No colour: the calendar event's colour comes from the STAGE, and two sources for one
-- colour is one too many.
CREATE TABLE IF NOT EXISTS public.work_types (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id     UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  key        TEXT NOT NULL,
  label      TEXT NOT NULL,
  sort       INT  NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS work_types_org_key
  ON public.work_types(org_id, key) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS work_types_org_idx ON public.work_types(org_id, sort);

ALTER TABLE public.work_types ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS work_types_admin ON public.work_types;
CREATE POLICY work_types_admin ON public.work_types FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
DROP POLICY IF EXISTS hide_deleted ON public.work_types;
CREATE POLICY hide_deleted ON public.work_types
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_types TO authenticated;
GRANT ALL ON public.work_types TO service_role;

-- Seeded from what this studio actually does in a week. Nothing references these keys
-- yet, so they are safe to rename or replace.
INSERT INTO public.work_types (org_id, key, label, sort)
SELECT o.id, v.key, v.label, v.sort
FROM public.organizations o
CROSS JOIN (VALUES
  ('edit',      'Video edit',        1),
  ('grade',     'Colour grade',      2),
  ('photo',     'Photo edit',        3),
  ('export',    'Export & deliver',  4),
  ('revision',  'Client revisions',  5),
  ('prep',      'Prep & planning',   6),
  ('admin',     'Admin & invoicing', 7),
  ('travel',    'Travel',            8),
  ('other',     'Other',             9)
) AS v(key, label, sort)
WHERE NOT EXISTS (
  SELECT 1 FROM public.work_types wt
   WHERE wt.org_id = o.id AND wt.key = v.key AND wt.deleted_at IS NULL);

-- ── done_at, maintained by the database ────────────────────────────────────
-- "Terminal" is the stage's own is_done flag, never the literal 'delivered' — the owner
-- can rename or add terminal columns, and a hardcoded string would stop matching.
CREATE OR REPLACE FUNCTION public.work_items_track_done()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_done boolean;
BEGIN
  SELECT is_done INTO v_done FROM work_stages
   WHERE org_id = NEW.org_id AND key = NEW.production_status AND deleted_at IS NULL;
  IF COALESCE(v_done, false) THEN
    -- Only stamp the FIRST arrival: editing a delivered card, or dragging it within the
    -- column, must not push its archive date three more days into the future.
    IF NEW.done_at IS NULL THEN NEW.done_at := now(); END IF;
  ELSE
    -- Moved back out of a terminal stage — it is live work again.
    NEW.done_at := NULL;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS work_items_track_done ON public.work_items;
CREATE TRIGGER work_items_track_done
  BEFORE INSERT OR UPDATE OF production_status ON public.work_items
  FOR EACH ROW EXECUTE FUNCTION public.work_items_track_done();

-- Backfill: cards already sitting in a terminal stage have no recorded arrival time and
-- there is no history to recover one from. Dated from created_at — so a card that has
-- been Delivered for months archives immediately, which is the point — rather than
-- now(), which would hold the entire existing backlog on the board for another 3 days.
UPDATE public.work_items w
   SET done_at = w.created_at
  FROM public.work_stages s
 WHERE s.org_id = w.org_id AND s.key = w.production_status
   AND s.deleted_at IS NULL AND s.is_done
   AND w.done_at IS NULL AND w.deleted_at IS NULL;

-- ── Board read model, extended ─────────────────────────────────────────────
-- CREATE OR REPLACE VIEW can only APPEND columns, so every existing one is repeated in
-- its original position and order.
-- is_archived is computed ON READ, like is_active — this project has no cron, and a card
-- must drop off the board on the day it ages out, not the next time something runs.
CREATE OR REPLACE VIEW public.work_board AS
SELECT
  w.id, w.org_id, w.booking_id, w.title, w.production_status, w.sort,
  w.activated_at, w.assignee_id, w.due_at, w.created_at,
  b.start_at AS booking_start_at, b.end_at AS booking_end_at,
  (w.activated_at IS NOT NULL OR (b.end_at IS NOT NULL AND b.end_at < now())) AS is_active,
  COALESCE(c.name, b.contact_name) AS client_name,
  s.name  AS service_name,
  st.name AS assignee_name,
  w.description,
  w.work_type,
  wt.label AS work_type_label,
  ws.label AS stage_label,
  COALESCE(ws.is_done, false) AS stage_is_done,
  w.done_at,
  -- Terminal AND aged out. Reading is_done from the stage (not from done_at alone) makes
  -- this self-correcting: un-flag a stage as terminal and its cards return to the board
  -- immediately, without touching any row.
  (COALESCE(ws.is_done, false) AND w.done_at IS NOT NULL
   AND w.done_at < now() - make_interval(days =>
         GREATEST(COALESCE((o.booking_params->>'work_archive_days')::int, 3), 0))) AS is_archived,
  w.created_by,
  public.creator_label(w.org_id, w.created_by) AS created_by_name
FROM public.work_items w
LEFT JOIN public.bookings      b  ON b.id  = w.booking_id
LEFT JOIN public.clients       c  ON c.id  = b.client_id
LEFT JOIN public.services      s  ON s.id  = b.service_id
LEFT JOIN public.staff         st ON st.id = w.assignee_id
LEFT JOIN public.organizations o  ON o.id  = w.org_id
LEFT JOIN public.work_stages   ws ON ws.org_id = w.org_id AND ws.key = w.production_status
                                 AND ws.deleted_at IS NULL
LEFT JOIN public.work_types    wt ON wt.org_id = w.org_id AND wt.key = w.work_type
                                 AND wt.deleted_at IS NULL
WHERE (public.is_org_admin(w.org_id) OR public.is_platform_admin()) AND w.deleted_at IS NULL;
GRANT SELECT ON public.work_board TO authenticated;

-- Deleting a type must not leave cards pointing at one that is gone. Unlike a stage, a
-- type is OPTIONAL — a card with no type is a valid card — so there is nothing to ask the
-- caller: the cards are simply cleared. One transaction, because clearing the cards in the
-- app would leave them holding a dead key if the second call failed, and `work_type` has
-- no FK to stop that (it stores the KEY, like production_status, so a rename is free).
CREATE OR REPLACE FUNCTION public.delete_work_type(p_type uuid)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org uuid; v_key text; v_cleared int;
BEGIN
  SELECT org_id, key INTO v_org, v_key
    FROM work_types WHERE id = p_type AND deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'not_found'); END IF;
  -- SECURITY DEFINER bypasses RLS, so the org check has to be made here explicitly.
  IF NOT public.is_org_admin(v_org) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'forbidden');
  END IF;

  UPDATE work_items SET work_type = NULL
   WHERE org_id = v_org AND work_type = v_key AND deleted_at IS NULL;
  GET DIAGNOSTICS v_cleared = ROW_COUNT;

  UPDATE work_types SET deleted_at = now() WHERE id = p_type;
  RETURN jsonb_build_object('ok', true, 'cleared', v_cleared);
END $$;
REVOKE ALL ON FUNCTION public.delete_work_type(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_work_type(uuid) TO authenticated;


-- ═══ 26. Ownership trail + multi-tenant governance ═════════════════════════
-- Two separate jobs in one section, because they are the same question asked twice:
-- "who is allowed to do this, and who actually did it".
--
-- WHO ACTUALLY DID IT — `created_by` on the records a person creates.
-- Deliberately an INTERNAL audit trail and nothing more. An invoice's legal issuer is the
-- ORGANIZATION, not an employee: Maltese VAT law cares about the registered business, so a
-- person's name must NOT appear on the document. What it is for is the moment there is a
-- second person in the org and someone asks "who entered this €200?".
--
-- `DEFAULT auth.uid()` means the app never sends it and therefore can never forge it —
-- the value comes from the verified JWT inside the database. An Edge Function running on
-- the service key has no auth.uid(), so its rows record NULL, which correctly reads as
-- "the system did this" (a Stripe webhook, not a person).
--
-- ON DELETE SET NULL, never CASCADE: removing a user account must never delete the
-- bookings, invoices or payments they happened to enter. Money records outlive staff.
-- ⚠ NAME CLASH, and it is a trap worth naming: `bookings.created_by` ALREADY EXISTS as
-- TEXT holding 'admin' | 'client'. It is not an audit field at all — it decides whether a
-- tentative booking BLOCKS its slot (§5 slot_set_blocking) and gates the bk_client_i
-- policy, and `booking_summary` already exposes it. Overloading that name would have
-- broken double-booking prevention, so the audit column on bookings is `created_by_user`.
-- `ADD COLUMN IF NOT EXISTS` hid this: it silently did nothing and the view then failed
-- on creator_label(uuid, TEXT), which is the only reason it surfaced at all.
ALTER TABLE public.bookings   ADD COLUMN IF NOT EXISTS created_by_user UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();
ALTER TABLE public.invoices   ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();
ALTER TABLE public.payments   ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();
ALTER TABLE public.work_items ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();
ALTER TABLE public.clients    ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();
-- expenses (§22) already declared the column but with no default, so every cost recorded
-- so far has a NULL creator. Give it the same default as the rest.
ALTER TABLE public.expenses   ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.expenses   ALTER COLUMN created_by SET DEFAULT auth.uid();
-- NOT backfilled. Every existing row was created by the owner working alone, but writing
-- his id onto them would be inventing an audit trail, and an audit trail you invented is
-- worth nothing. NULL means "before we recorded this", and the UI says exactly that.

-- Resolve a creator to something human. Prefers the person's STAFF name ("John Montaño")
-- over their login email, because a name is what the owner recognises.
-- SECURITY DEFINER only to reach auth.users. It cannot be used to enumerate anyone: it
-- returns a value only when that user is a member of the org passed in, and RLS already
-- stops a caller naming an org they are not in.
CREATE OR REPLACE FUNCTION public.creator_label(p_org uuid, p_user uuid)
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT s.name FROM staff s
      WHERE s.org_id = p_org AND s.user_id = p_user AND s.deleted_at IS NULL LIMIT 1),
    (SELECT u.email::text FROM auth.users u
       JOIN org_members m ON m.user_id = u.id AND m.org_id = p_org
      WHERE u.id = p_user LIMIT 1)
  ) WHERE p_user IS NOT NULL;
$$;
REVOKE ALL ON FUNCTION public.creator_label(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.creator_label(uuid, uuid) TO authenticated;

-- ── WHO IS ALLOWED TO DO THIS ──────────────────────────────────────────────
-- `is_org_admin` treats owner and admin identically, which is right for day-to-day work
-- and wrong for one thing: granting the owner role. Without this an ADMIN could call
-- add_org_member with their own email and role 'owner' and promote themselves, then
-- remove the real owner (remove_org_member only protects the LAST owner, and by then
-- there would be two). Privilege escalation in one call.
CREATE OR REPLACE FUNCTION public.is_org_owner(p_org uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM org_members
                  WHERE org_id = p_org AND user_id = auth.uid() AND role = 'owner');
$$;
REVOKE ALL ON FUNCTION public.is_org_owner(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_org_owner(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.add_org_member(p_org uuid, p_email text, p_role text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_uid UUID;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  IF p_role NOT IN ('owner','admin','staff') THEN RAISE EXCEPTION 'bad_role'; END IF;
  -- Only an owner may create another owner. See the note above.
  IF p_role = 'owner' AND NOT (public.is_org_owner(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'owner_only' USING errcode = '42501';
  END IF;
  SELECT id INTO v_uid FROM auth.users WHERE lower(email) = lower(trim(p_email));
  IF v_uid IS NULL THEN RETURN 'no_user'; END IF;
  -- An admin must not be able to demote or re-role the OWNER either.
  IF EXISTS (SELECT 1 FROM public.org_members
              WHERE org_id = p_org AND user_id = v_uid AND role = 'owner')
     AND NOT (public.is_org_owner(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'owner_only' USING errcode = '42501';
  END IF;
  INSERT INTO public.org_members (org_id, user_id, role) VALUES (p_org, v_uid, p_role)
    ON CONFLICT (org_id, user_id) DO UPDATE SET role = EXCLUDED.role;
  RETURN 'ok';
END $$;
REVOKE ALL ON FUNCTION public.add_org_member(uuid, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.add_org_member(uuid, text, text) TO authenticated;

-- ── Link a bookable worker to their login ──────────────────────────────────
-- `staff.user_id` is what `current_staff_id()` resolves, and the `bk_staff_r` policy
-- ("a worker may read their own bookings") is built on it — but NOTHING could ever write
-- it: saveStaff() never sent the column, so every staff row but the seeded owner's had
-- user_id NULL. A second worker was therefore un-linkable: a name on the roster with no
-- connection to the person who logs in.
-- The link is by EMAIL of an existing org member, so a worker can only ever be joined to
-- someone who already has access to this organization — never to an arbitrary account.
CREATE OR REPLACE FUNCTION public.link_staff_user(p_staff uuid, p_email text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org uuid; v_uid uuid; v_taken uuid;
BEGIN
  SELECT org_id INTO v_org FROM staff WHERE id = p_staff AND deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'not_found'); END IF;
  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'forbidden');
  END IF;

  -- Clearing the link is a legitimate action (a worker leaves, the account is reused).
  IF p_email IS NULL OR btrim(p_email) = '' THEN
    UPDATE staff SET user_id = NULL WHERE id = p_staff;
    RETURN jsonb_build_object('ok', true, 'linked', false);
  END IF;

  SELECT u.id INTO v_uid
    FROM auth.users u
    JOIN org_members m ON m.user_id = u.id AND m.org_id = v_org
   WHERE lower(u.email) = lower(btrim(p_email));
  IF v_uid IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'not_a_member'); END IF;

  -- staff_org_user_key is UNIQUE(org_id, user_id); say which worker holds it rather than
  -- letting the caller see a raw 23505.
  SELECT id INTO v_taken FROM staff
   WHERE org_id = v_org AND user_id = v_uid AND id <> p_staff AND deleted_at IS NULL;
  IF v_taken IS NOT NULL THEN
    RETURN jsonb_build_object('ok', false, 'error', 'already_linked',
                              'staff_id', v_taken,
                              'staff_name', (SELECT name FROM staff WHERE id = v_taken));
  END IF;

  UPDATE staff SET user_id = v_uid WHERE id = p_staff;
  RETURN jsonb_build_object('ok', true, 'linked', true);
END $$;
REVOKE ALL ON FUNCTION public.link_staff_user(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.link_staff_user(uuid, text) TO authenticated;

-- Which org members are not yet linked to a worker — drives the picker in Settings → Staff.
CREATE OR REPLACE FUNCTION public.org_member_emails(p_org uuid)
RETURNS TABLE(user_id uuid, email text, role text, staff_name text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT m.user_id, u.email::text, m.role,
           (SELECT s.name FROM staff s
             WHERE s.org_id = p_org AND s.user_id = m.user_id AND s.deleted_at IS NULL LIMIT 1)
      FROM org_members m JOIN auth.users u ON u.id = m.user_id
     WHERE m.org_id = p_org
     ORDER BY m.role, u.email;
END $$;
REVOKE ALL ON FUNCTION public.org_member_emails(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.org_member_emails(uuid) TO authenticated;

-- ── Over-granted TRUNCATE ──────────────────────────────────────────────────
-- A blanket GRANT ALL left anon and authenticated holding TRUNCATE on every table. RLS
-- does NOT apply to TRUNCATE — it is table-level — so the privilege sidesteps every
-- policy in this file: one statement would empty invoice_counters (destroying every
-- org's invoice numbering) or org_google_accounts (disconnecting everyone's Google).
-- Not reachable through PostgREST, which has no TRUNCATE verb, so this is defence in
-- depth rather than an open door — but a privilege nobody needs should not be held.
REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
-- ⚠ The line above is not enough on its own, and finding that out is the useful part:
-- `REVOKE … ON ALL TABLES` only touches tables that exist when it runs, and this database
-- has a DEFAULT PRIVILEGE (`ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public`)
-- granting `Dxtm` — TRUNCATE, REFERENCES, TRIGGER, MAINTAIN — on every NEW table. Two
-- tables created minutes later in §27/§28 had it straight back. So the default itself has
-- to change, or this is a chore that silently undoes itself on every migration.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE ON TABLES FROM anon, authenticated;
-- Note for whoever reads this next: the same default also grants MAINTAIN (PG17+), which
-- allows CLUSTER/REINDEX and therefore exclusive locks. Left alone deliberately — it
-- cannot destroy data and is not reachable through PostgREST, and narrowing privileges
-- Supabase's own tooling may rely on is not worth doing blind. TRUNCATE is revoked because
-- it DOES destroy data and bypasses RLS. A table created by `supabase_admin` (e.g. from
-- the dashboard SQL editor) inherits a far wider default — full read/write to anon — so
-- create tables through this file, not the dashboard.

-- ── May this org charge on the PLATFORM's Stripe account? ───────────────────
-- Replaces the PLATFORM_FALLBACK_ORG_ID Edge Function secret. Same rule, but the answer
-- lives where both the server and the UI can read it: with the identity hidden in an env
-- var the admin screens could not tell "this org has no Stripe account and cannot charge"
-- apart from "this org has no Stripe account and charges on the platform's" — so they
-- could not warn a new organization that card payments were off, which is the whole
-- problem being solved.
--
-- Defaults to FALSE: a new organization must connect its own Stripe account. The single
-- grandfathered org is the platform owner's, flipped below.
--
-- ⚠ NOT added to the §14 column-level UPDATE grant, deliberately. `authenticated` has no
-- blanket UPDATE on organizations, so leaving this column out of that list makes it
-- writable by `service_role` only — an org admin must not be able to grant themselves
-- the right to charge on someone else's Stripe account. Same reasoning as stripe_*.
ALTER TABLE public.organizations
  ADD COLUMN IF NOT EXISTS platform_charges_allowed BOOLEAN NOT NULL DEFAULT false;

COMMENT ON COLUMN public.organizations.platform_charges_allowed IS
  'May charge on the platform Stripe account when it has no connected account of its own. service_role-write-only; see §26.';


-- ═══ 27. Invitations — set someone up BEFORE they have an account ══════════
-- `add_org_member` resolves an email against auth.users and returns 'no_user' when it
-- finds nothing, so the only way to give someone access was: tell them to go and sign in,
-- wait for them to hit a bare "no access" screen, then go back into Settings and add them.
-- Three steps, two of them in the wrong order, and a confusing dead end in the middle.
--
-- An invitation is the record that they are EXPECTED. It is written first, sits waiting,
-- and is claimed by the account that signs in with that address — so the new person's
-- very first page load already has their access and, if the invite says so, their worker
-- row too.
-- Needed by apply_invite_staff below; the colour is what §28 paints a worker's jobs with
-- on the shared organisation calendar.
ALTER TABLE public.staff ADD COLUMN IF NOT EXISTS calendar_color_id TEXT;

CREATE TABLE IF NOT EXISTS public.org_invites (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  -- Stored lowercased and trimmed; matched the same way. Google and magic-link sign-ins
  -- can differ in case from whatever the owner typed.
  email       TEXT NOT NULL CHECK (email = lower(btrim(email)) AND position('@' in email) > 1),
  role        TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('owner','admin','staff')),
  -- Optional: also make them a bookable worker on acceptance. This is the "set up straight
  -- away" part — without it the owner still has to go and create the worker row by hand
  -- after they arrive, which is the manual step the invitation exists to remove.
  staff_name  TEXT,
  staff_color TEXT,                       -- Google event colour id 1–11 for their jobs
  invited_by  UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- A forgotten invitation should not grant access years later.
  expires_at  TIMESTAMPTZ NOT NULL DEFAULT now() + interval '30 days',
  accepted_at TIMESTAMPTZ,
  accepted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);
-- One OPEN invitation per address per org. Accepted ones are kept as history, so the
-- index is partial rather than a plain unique constraint.
CREATE UNIQUE INDEX IF NOT EXISTS org_invites_open_email
  ON public.org_invites(org_id, email) WHERE accepted_at IS NULL;
CREATE INDEX IF NOT EXISTS org_invites_email_idx ON public.org_invites(email) WHERE accepted_at IS NULL;

ALTER TABLE public.org_invites ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS invites_admin ON public.org_invites;
CREATE POLICY invites_admin ON public.org_invites FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
-- Nothing for the INVITEE: at claim time they are not a member yet, so no policy could
-- match them anyway. Claiming goes through claim_org_invites(), which is SECURITY DEFINER
-- and keys off the caller's own verified email — never off anything they can pass in.
GRANT SELECT, INSERT, UPDATE, DELETE ON public.org_invites TO authenticated;
GRANT ALL ON public.org_invites TO service_role;

-- Invite someone. Mirrors add_org_member's authorisation exactly, including the rule that
-- only an owner may hand out 'owner' — an invitation must not be a way around §26.
CREATE OR REPLACE FUNCTION public.invite_org_member(
  p_org uuid, p_email text, p_role text DEFAULT 'admin',
  p_staff_name text DEFAULT NULL, p_staff_color text DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_email text := lower(btrim(p_email)); v_uid uuid; v_id uuid;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  IF p_role NOT IN ('owner','admin','staff') THEN RAISE EXCEPTION 'bad_role'; END IF;
  IF p_role = 'owner' AND NOT (public.is_org_owner(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'owner_only' USING errcode = '42501';
  END IF;
  IF position('@' in v_email) < 2 THEN RETURN jsonb_build_object('ok', false, 'error', 'bad_email'); END IF;

  -- Already has an account? Then there is nothing to wait for — add them now and say so,
  -- rather than leaving an invitation that will never be claimed because they are already
  -- signed in and will never hit the claim path again.
  SELECT id INTO v_uid FROM auth.users WHERE lower(email) = v_email;
  IF v_uid IS NOT NULL THEN
    INSERT INTO public.org_members (org_id, user_id, role) VALUES (p_org, v_uid, p_role)
      ON CONFLICT (org_id, user_id) DO UPDATE SET role = EXCLUDED.role;
    PERFORM public.apply_invite_staff(p_org, v_uid, p_staff_name, p_staff_color);
    RETURN jsonb_build_object('ok', true, 'added_now', true, 'email', v_email);
  END IF;

  INSERT INTO public.org_invites (org_id, email, role, staff_name, staff_color, invited_by)
  VALUES (p_org, v_email, p_role, NULLIF(btrim(p_staff_name),''), p_staff_color, auth.uid())
  ON CONFLICT (org_id, email) WHERE accepted_at IS NULL
  DO UPDATE SET role = EXCLUDED.role, staff_name = EXCLUDED.staff_name,
                staff_color = EXCLUDED.staff_color, invited_by = EXCLUDED.invited_by,
                created_at = now(), expires_at = now() + interval '30 days'
  RETURNING id INTO v_id;
  RETURN jsonb_build_object('ok', true, 'added_now', false, 'invite_id', v_id, 'email', v_email);
END $$;
REVOKE ALL ON FUNCTION public.invite_org_member(uuid, text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.invite_org_member(uuid, text, text, text, text) TO authenticated;

-- Create / link the worker row an invitation asked for. Shared by both paths above so
-- "invite someone who already has an account" and "invite someone who doesn't" cannot
-- drift into doing different things.
CREATE OR REPLACE FUNCTION public.apply_invite_staff(
  p_org uuid, p_user uuid, p_staff_name text, p_staff_color text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_staff uuid;
BEGIN
  IF p_staff_name IS NULL OR btrim(p_staff_name) = '' THEN RETURN NULL; END IF;
  -- Already linked to a worker in this org? Leave it alone: re-inviting someone must not
  -- create a duplicate roster entry, and staff_org_user_key would reject it anyway.
  SELECT id INTO v_staff FROM staff
   WHERE org_id = p_org AND user_id = p_user AND deleted_at IS NULL LIMIT 1;
  IF v_staff IS NOT NULL THEN RETURN v_staff; END IF;

  INSERT INTO staff (org_id, user_id, name, email, is_bookable, calendar_color_id)
  SELECT p_org, p_user, btrim(p_staff_name), u.email, true, p_staff_color
    FROM auth.users u WHERE u.id = p_user
  RETURNING id INTO v_staff;
  RETURN v_staff;
END $$;
REVOKE ALL ON FUNCTION public.apply_invite_staff(uuid, uuid, text, text) FROM PUBLIC;
-- Not granted to authenticated: it is a helper for the two functions above, both of which
-- do their own authorisation. Exposing it would let any caller attach a worker row.

-- Claim whatever is waiting for the signed-in user. Called by the app on sign-in.
-- Keys off auth.uid() and that user's OWN email from auth.users — an invitation can never
-- be claimed by passing in someone else's address.
CREATE OR REPLACE FUNCTION public.claim_org_invites()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_uid uuid := auth.uid(); v_email text; v_inv RECORD; v_count int := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN jsonb_build_object('claimed', 0); END IF;
  SELECT lower(email) INTO v_email FROM auth.users WHERE id = v_uid;
  IF v_email IS NULL THEN RETURN jsonb_build_object('claimed', 0); END IF;

  FOR v_inv IN
    SELECT * FROM org_invites
     WHERE email = v_email AND accepted_at IS NULL AND expires_at > now()
     ORDER BY created_at
  LOOP
    INSERT INTO org_members (org_id, user_id, role) VALUES (v_inv.org_id, v_uid, v_inv.role)
      ON CONFLICT (org_id, user_id) DO UPDATE SET role = EXCLUDED.role;
    PERFORM public.apply_invite_staff(v_inv.org_id, v_uid, v_inv.staff_name, v_inv.staff_color);
    UPDATE org_invites SET accepted_at = now(), accepted_by = v_uid WHERE id = v_inv.id;
    v_count := v_count + 1;
  END LOOP;
  RETURN jsonb_build_object('claimed', v_count);
END $$;
REVOKE ALL ON FUNCTION public.claim_org_invites() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_org_invites() TO authenticated;

-- Open invitations, for the Team tab. Admin-gated like list_org_members.
CREATE OR REPLACE FUNCTION public.list_org_invites(p_org uuid)
RETURNS TABLE(id uuid, email text, role text, staff_name text, created_at timestamptz,
              expires_at timestamptz, expired boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT i.id, i.email, i.role, i.staff_name, i.created_at, i.expires_at,
           (i.expires_at <= now()) AS expired
      FROM org_invites i
     WHERE i.org_id = p_org AND i.accepted_at IS NULL
     ORDER BY i.created_at DESC;
END $$;
REVOKE ALL ON FUNCTION public.list_org_invites(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_org_invites(uuid) TO authenticated;


-- ═══ 28. Calendars — one per worker, plus a shared organisation overview ═══
-- The calendar was ONE Google account, held in three env vars
-- (GOOGLE_OAUTH_REFRESH_TOKEN, GOOGLE_CALENDAR_ID, and CALENDAR_ORG_ID to stop it
-- leaking across tenants). That is a single person's diary, so:
--   * a second worker's jobs landed on the OWNER's calendar, not their own;
--   * a second organisation got no calendar at all, silently.
--
-- TWO LEVELS, and the distinction between them is the whole design:
--
-- 1. THE WORKER'S OWN CALENDAR — their real diary. It is the only calendar ever read for
--    AVAILABILITY, and it receives their own jobs.
--
-- 2. THE ORGANISATION'S SHARED CALENDAR — an overview of everyone, each worker's jobs in
--    their own colour. It is WRITE-ONLY and is **never** read for availability.
--
-- ⚠ That read rule is not a detail, it is the correctness of the whole feature. A shared
-- calendar holds every worker's jobs, so two workers shooting at the same time appear on
-- it as an overlap — they are not one. Reading it for availability would report the whole
-- company busy whenever any one person was busy, and would get worse with every hire.
-- Overlaps on the shared calendar are EXPECTED and mean nothing. Double-booking is
-- prevented where it is actually true: `booking_slots_no_overlap`, which is partitioned
-- by staff_id, plus that one worker's own Google calendar.

-- Which calendar on the org's connected Google account receives the overview.
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS calendar_id TEXT NOT NULL DEFAULT 'primary';
-- Mirroring is OFF by default, and that default is load-bearing. The platform owner's
-- org already has a connected Google account (for Gmail) whose primary calendar is the
-- very calendar the legacy env vars write to — switching mirroring on for everyone would
-- have written every existing booking to that calendar a second time.
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS calendar_mirror BOOLEAN NOT NULL DEFAULT false;

-- The event on the SHARED calendar, kept apart from booking_slots.google_event_id (which
-- is the worker's own, or the legacy one). Two ids because one slot can legitimately
-- appear on two calendars, and deleting a booking has to clear both.
ALTER TABLE public.booking_slots ADD COLUMN IF NOT EXISTS org_event_id TEXT;

-- ── 28a. The worker's own Google credential ────────────────────────────────
-- Same rules as org_google_accounts (§20c), for the same reasons: RLS on with NO
-- policies and grants to service_role ONLY, so not even an org admin can read a worker's
-- token. The refresh token itself lives in Vault; this table holds only its id.
-- No deleted_at: a credential is disconnected, not soft-deleted — a hidden row that still
-- works at Google would be a trap.
CREATE TABLE IF NOT EXISTS public.staff_google_accounts (
  staff_id          UUID PRIMARY KEY REFERENCES public.staff(id) ON DELETE CASCADE,
  org_id            UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  google_email      TEXT NOT NULL,
  google_sub        TEXT,
  scopes            TEXT[] NOT NULL DEFAULT '{}',
  refresh_secret_id UUID NOT NULL,
  calendar_id       TEXT NOT NULL DEFAULT 'primary',
  access_token      TEXT,
  access_expires_at TIMESTAMPTZ,
  connected_by      UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  connected_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_used_at      TIMESTAMPTZ,
  last_error        TEXT,
  updated_at        TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS staff_google_org_idx ON public.staff_google_accounts(org_id);
ALTER TABLE public.staff_google_accounts ENABLE ROW LEVEL SECURITY;   -- deliberately no policies
GRANT ALL ON public.staff_google_accounts TO service_role;
-- nothing to authenticated, nothing to anon.
DROP TRIGGER IF EXISTS staff_google_accounts_updated ON public.staff_google_accounts;
CREATE TRIGGER staff_google_accounts_updated BEFORE UPDATE ON public.staff_google_accounts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- The OAuth state now says WHICH connection is being made. Nullable: an org-level connect
-- leaves it null. The callback reads this row, never the query string (§20d).
ALTER TABLE public.google_oauth_states
  ADD COLUMN IF NOT EXISTS staff_id UUID REFERENCES public.staff(id) ON DELETE CASCADE;

-- ── 28b. Credential accessors (mirrors of §20e) ────────────────────────────
CREATE OR REPLACE FUNCTION public.staff_google_store_credentials(
  p_staff uuid, p_email text, p_sub text, p_scopes text[],
  p_refresh_token text, p_user uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_secret uuid; v_old uuid; v_org uuid;
BEGIN
  SELECT org_id INTO v_org FROM staff WHERE id = p_staff;
  IF v_org IS NULL THEN RAISE EXCEPTION 'staff_not_found'; END IF;

  SELECT refresh_secret_id INTO v_old FROM staff_google_accounts WHERE staff_id = p_staff;
  v_secret := vault.create_secret(
    p_refresh_token,
    'staff_google_refresh_' || p_staff::text || '_' || extract(epoch from now())::bigint::text,
    'Google refresh token for staff ' || p_staff::text);

  INSERT INTO staff_google_accounts (staff_id, org_id, google_email, google_sub, scopes,
                                     refresh_secret_id, connected_by, last_error)
  VALUES (p_staff, v_org, p_email, p_sub, COALESCE(p_scopes,'{}'), v_secret, p_user, NULL)
  ON CONFLICT (staff_id) DO UPDATE SET
    org_id = EXCLUDED.org_id, google_email = EXCLUDED.google_email,
    google_sub = EXCLUDED.google_sub, scopes = EXCLUDED.scopes,
    refresh_secret_id = EXCLUDED.refresh_secret_id, connected_by = EXCLUDED.connected_by,
    connected_at = now(), access_token = NULL, access_expires_at = NULL, last_error = NULL;

  -- Reconnecting replaces the token; the previous secret is removed so Vault does not
  -- accumulate live impersonation credentials nobody is using.
  IF v_old IS NOT NULL AND v_old <> v_secret THEN
    DELETE FROM vault.secrets WHERE id = v_old;
  END IF;
END $$;
REVOKE ALL ON FUNCTION public.staff_google_store_credentials(uuid,text,text,text[],text,uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_google_store_credentials(uuid,text,text,text[],text,uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.staff_calendar_credentials(p_staff uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g RECORD; v_token text;
BEGIN
  SELECT * INTO g FROM staff_google_accounts WHERE staff_id = p_staff;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT decrypted_secret INTO v_token FROM vault.decrypted_secrets WHERE id = g.refresh_secret_id;
  RETURN jsonb_build_object(
    'refresh_token', v_token, 'google_email', g.google_email,
    'calendar_id', g.calendar_id, 'scopes', g.scopes);
END $$;
REVOKE ALL ON FUNCTION public.staff_calendar_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_calendar_credentials(uuid) TO service_role;

-- The org's calendar credential, as a sibling of google_send_credentials so the calendar
-- path never has to know about Gmail's.
CREATE OR REPLACE FUNCTION public.org_calendar_credentials(p_org uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g RECORD; o RECORD; v_token text;
BEGIN
  SELECT calendar_id, calendar_mirror INTO o FROM organizations WHERE id = p_org;
  IF NOT FOUND OR NOT o.calendar_mirror THEN RETURN NULL; END IF;
  SELECT * INTO g FROM org_google_accounts WHERE org_id = p_org;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT decrypted_secret INTO v_token FROM vault.decrypted_secrets WHERE id = g.refresh_secret_id;
  RETURN jsonb_build_object(
    'refresh_token', v_token, 'google_email', g.google_email,
    'calendar_id', COALESCE(o.calendar_id,'primary'), 'scopes', g.scopes);
END $$;
REVOKE ALL ON FUNCTION public.org_calendar_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.org_calendar_credentials(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.staff_google_delete_credentials(p_staff uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_old uuid;
BEGIN
  SELECT refresh_secret_id INTO v_old FROM staff_google_accounts WHERE staff_id = p_staff;
  DELETE FROM staff_google_accounts WHERE staff_id = p_staff;
  IF v_old IS NOT NULL THEN DELETE FROM vault.secrets WHERE id = v_old; END IF;
END $$;
REVOKE ALL ON FUNCTION public.staff_google_delete_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_google_delete_credentials(uuid) TO service_role;

-- What the admin UI is allowed to know about a worker's calendar. No token, ever.
-- Returns one row per bookable worker so the Staff page can show the whole roster's
-- connection state at once instead of asking per row.
CREATE OR REPLACE FUNCTION public.staff_calendar_status(p_org uuid)
RETURNS TABLE(staff_id uuid, staff_name text, calendar_color_id text,
              connected boolean, google_email text, can_calendar boolean,
              calendar_id text, connected_at timestamptz, last_used_at timestamptz,
              last_error text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT s.id, s.name, s.calendar_color_id,
           (g.staff_id IS NOT NULL),
           g.google_email,
           COALESCE('https://www.googleapis.com/auth/calendar' = ANY(g.scopes), false),
           g.calendar_id, g.connected_at, g.last_used_at, g.last_error
      FROM staff s
      LEFT JOIN staff_google_accounts g ON g.staff_id = s.id
     WHERE s.org_id = p_org AND s.deleted_at IS NULL
     ORDER BY s.name;
END $$;
REVOKE ALL ON FUNCTION public.staff_calendar_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_calendar_status(uuid) TO authenticated;

-- Record a failure against the credential so a dead connection is visible in Settings
-- instead of silently producing no events. Called by the Edge Functions.
CREATE OR REPLACE FUNCTION public.staff_calendar_note_error(p_staff uuid, p_error text)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE staff_google_accounts
     SET last_error = p_error, last_used_at = now()
   WHERE staff_id = p_staff;
$$;
REVOKE ALL ON FUNCTION public.staff_calendar_note_error(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_calendar_note_error(uuid, text) TO service_role;


-- ═══ 29. Change history — who changed WHAT, not just who created it ═══════
-- §26 records who CREATED a record. It cannot answer "who changed this price from €200 to
-- €150", which is the question that actually gets asked once more than one person can edit.
--
-- A generic history table rather than an `updated_by` column per table, because a column
-- only ever remembers the LAST person — it overwrites the very history it is being asked
-- about. "Who last touched this" is then just the newest row here, so the column would be
-- a less useful duplicate of data this table already holds.
--
-- Only CHANGED fields are stored, as a {field: {from, to}} diff. Storing whole row
-- snapshots would multiply the database's size by its edit count for no extra answer.
CREATE TABLE IF NOT EXISTS public.record_history (
  id          BIGSERIAL PRIMARY KEY,
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  table_name  TEXT NOT NULL,
  record_id   UUID NOT NULL,
  action      TEXT NOT NULL CHECK (action IN ('insert','update','delete')),
  -- NULL = the system did it (an Edge Function on the service key has no auth.uid()),
  -- which is a meaningful answer, not missing data: a Stripe webhook is not a person.
  changed_by  UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  changed_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  changes     JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS record_history_record_idx ON public.record_history(table_name, record_id, changed_at DESC);
CREATE INDEX IF NOT EXISTS record_history_org_idx    ON public.record_history(org_id, changed_at DESC);

ALTER TABLE public.record_history ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS history_read ON public.record_history;
-- READ ONLY, even for an admin. An audit trail that the people being audited can edit is
-- not an audit trail; the trigger below is SECURITY DEFINER and is the only writer.
CREATE POLICY history_read ON public.record_history FOR SELECT
  USING (public.is_org_admin(org_id) OR public.is_platform_admin());
GRANT SELECT ON public.record_history TO authenticated;
GRANT ALL ON public.record_history TO service_role;

-- Columns whose changes are noise. `updated_at` moves on every write by definition, and
-- recording a cached access token's rotation would write the audit log more often than
-- anything a person did.
CREATE OR REPLACE FUNCTION public.history_ignored_column(p_col text)
RETURNS boolean LANGUAGE sql IMMUTABLE AS $$
  SELECT p_col IN ('updated_at','created_at','access_token','access_expires_at','last_used_at');
$$;

CREATE OR REPLACE FUNCTION public.record_history_trg()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_org    uuid;
  v_id     uuid;
  v_action text;
  v_old    jsonb;
  v_new    jsonb;
  v_diff   jsonb := '{}'::jsonb;
  k        text;
BEGIN
  IF TG_OP = 'DELETE' THEN
    v_action := 'delete'; v_old := to_jsonb(OLD); v_new := '{}'::jsonb;
    v_org := (v_old->>'org_id')::uuid; v_id := (v_old->>'id')::uuid;
  ELSIF TG_OP = 'INSERT' THEN
    v_action := 'insert'; v_old := '{}'::jsonb; v_new := to_jsonb(NEW);
    v_org := (v_new->>'org_id')::uuid; v_id := (v_new->>'id')::uuid;
  ELSE
    v_action := 'update'; v_old := to_jsonb(OLD); v_new := to_jsonb(NEW);
    v_org := (v_new->>'org_id')::uuid; v_id := (v_new->>'id')::uuid;
    FOR k IN SELECT jsonb_object_keys(v_new) LOOP
      IF NOT public.history_ignored_column(k)
         AND COALESCE(v_old->>k,'∅') <> COALESCE(v_new->>k,'∅') THEN
        v_diff := v_diff || jsonb_build_object(k, jsonb_build_object(
          'from', v_old->k, 'to', v_new->k));
      END IF;
    END LOOP;
    -- Nothing a person would recognise as a change (a no-op save, or only ignored
    -- columns moved). Writing it would bury the real entries.
    IF v_diff = '{}'::jsonb THEN RETURN NULL; END IF;
  END IF;

  -- A soft delete is reported as a DELETE, because that is what it is to the person
  -- reading the history. Without this it appears as "changed deleted_at", which nobody
  -- would scan a list for.
  IF v_action = 'update' AND v_diff ? 'deleted_at' THEN
    IF (v_new->>'deleted_at') IS NOT NULL THEN v_action := 'delete';
    ELSE v_action := 'update'; END IF;
  END IF;

  IF v_org IS NULL OR v_id IS NULL THEN RETURN NULL; END IF;

  INSERT INTO public.record_history (org_id, table_name, record_id, action, changed_by, changes)
  VALUES (v_org, TG_TABLE_NAME, v_id, v_action, auth.uid(),
          CASE WHEN v_action = 'insert' THEN '{}'::jsonb ELSE v_diff END);
  RETURN NULL;   -- AFTER trigger; the return value is ignored
END $$;
REVOKE ALL ON FUNCTION public.record_history_trg() FROM PUBLIC;

-- The tables worth auditing: money, commitments and the client record. Deliberately NOT
-- booking_slots (a time edit already shows as a change on its booking and would otherwise
-- write three rows for one drag) and NOT the credential tables (nothing there is a
-- business fact, and their tokens must never reach a readable table).
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['bookings','invoices','payments','expenses','work_items','clients','services','staff']
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS %I ON public.%I', 'history_' || t, t);
    EXECUTE format(
      'CREATE TRIGGER %I AFTER INSERT OR UPDATE OR DELETE ON public.%I
         FOR EACH ROW EXECUTE FUNCTION public.record_history_trg()',
      'history_' || t, t);
  END LOOP;
END $$;

-- One record's history, newest first, with the person resolved to a name.
CREATE OR REPLACE FUNCTION public.record_history_for(p_table text, p_record uuid, p_limit int DEFAULT 50)
RETURNS TABLE(id bigint, action text, changed_at timestamptz, changed_by uuid,
              changed_by_name text, changes jsonb)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_org uuid;
BEGIN
  SELECT h.org_id INTO v_org FROM record_history h
   WHERE h.table_name = p_table AND h.record_id = p_record LIMIT 1;
  IF v_org IS NULL THEN RETURN; END IF;   -- nothing recorded; not an error
  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT h.id, h.action, h.changed_at, h.changed_by,
           public.creator_label(h.org_id, h.changed_by), h.changes
      FROM record_history h
     WHERE h.table_name = p_table AND h.record_id = p_record
     ORDER BY h.changed_at DESC, h.id DESC
     LIMIT GREATEST(COALESCE(p_limit, 50), 1);
END $$;
REVOKE ALL ON FUNCTION public.record_history_for(text, uuid, int) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_history_for(text, uuid, int) TO authenticated;


-- ═══ 30. A time block can BE the work ticket ══════════════════════════════
-- `needs_production` was a checkbox that flagged a booking and created an EMPTY card:
-- no type, no brief, no deadline and no reserved time. The flag was set here and the
-- actual ticket had to be filled in somewhere else, later — which is how cards ended up
-- with none of it.
--
-- The model that already works on this form is the INVOICE: you enter the line items and
-- the invoice exists when the booking does. Post-production now works the same way. While
-- picking time blocks you mark one as post-production; that block stops belonging to the
-- booking and becomes the ticket's RESERVED TIME, and the ticket is filled in there and
-- then.
--
-- No new storage was needed for the block itself: `booking_slots.work_item_id` (§23) and
-- the `booking_slots_owner_one_of` CHECK have always allowed a block to belong to a work
-- item instead of a booking, and `booking_slots_no_overlap` already covers both — so a
-- reserved editing evening genuinely blocks, exactly like a shoot.
--
-- Atomic on purpose. Creating the booking and then the ticket from the app would leave a
-- booking whose ticket half-exists if the second call failed, and the form would have no
-- sane way to recover.
DROP FUNCTION IF EXISTS public.create_booking(jsonb, jsonb);
CREATE OR REPLACE FUNCTION public.create_booking(
  p_booking jsonb, p_slots jsonb, p_work jsonb DEFAULT NULL)
RETURNS TABLE (id uuid, booking_ref text)
LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE
  v_id uuid; v_org uuid; v_staff uuid; v_start timestamptz; v_end timestamptz; v_slot jsonb;
  v_item public.work_items; v_wstaff uuid;
BEGIN
  v_org := (p_booking->>'org_id')::uuid; v_staff := (p_booking->>'staff_id')::uuid;
  -- The envelope is the SHOOT only. p_slots excludes post-production blocks, so booking a
  -- Thursday edit for a Tuesday shoot must not stretch the job to three days — the dates
  -- on the invoice and in every list would be wrong.
  SELECT min((e->>'start')::timestamptz), max((e->>'end')::timestamptz) INTO v_start, v_end
    FROM jsonb_array_elements(p_slots) e;
  IF v_start IS NULL THEN RAISE EXCEPTION 'no_slots'; END IF;

  INSERT INTO bookings (org_id, staff_id, service_id, client_id, contact_name, title, description,
    start_at, end_at, price_total, price_expenses, status, created_by,
    allow_card, allow_inperson, deposit_allowed, deposit_percent, needs_production, is_external,
    outsourced, location, notes,
    calendar_detail, calendar_color_id)
  VALUES (v_org, v_staff, (p_booking->>'service_id')::uuid, (p_booking->>'client_id')::uuid,
    NULLIF(p_booking->>'contact_name',''),
    p_booking->>'title', p_booking->>'description', v_start, v_end,
    (p_booking->>'price_total')::numeric, COALESCE((p_booking->>'price_expenses')::numeric, 0),
    COALESCE(p_booking->>'status','booked')::booking_status, COALESCE(p_booking->>'created_by','admin'),
    COALESCE((p_booking->>'allow_card')::boolean, true), COALESCE((p_booking->>'allow_inperson')::boolean, true),
    COALESCE((p_booking->>'deposit_allowed')::boolean, true), COALESCE((p_booking->>'deposit_percent')::int, 30),
    -- Kept only so the legacy trigger and older rows still make sense; the form no longer
    -- offers it. A ticket now exists because one was asked for, not because a flag was set.
    COALESCE((p_booking->>'needs_production')::boolean, false), COALESCE((p_booking->>'is_external')::boolean, false),
    COALESCE((p_booking->>'outsourced')::boolean, false),
    p_booking->>'location', p_booking->>'notes',
    COALESCE(NULLIF(p_booking->>'calendar_detail',''),
             (SELECT o.booking_params->>'calendar_detail' FROM organizations o WHERE o.id = v_org),
             'full'),
    -- NULL means "the org default", resolved when the event is written (§32) rather than
    -- frozen here — but an explicit choice is stored and wins for ever.
    NULLIF(p_booking->>'calendar_color_id',''))
  RETURNING bookings.id INTO v_id;

  FOR v_slot IN SELECT e FROM jsonb_array_elements(p_slots) e LOOP
    -- §45. The block's OWN worker when one is named, the booking's otherwise — which is
    -- byte-for-byte what this did before. booking_slots_no_overlap is partitioned by
    -- staff_id, so a second person on the same hours is a second reservation, not a clash.
    INSERT INTO booking_slots (org_id, booking_id, staff_id, start_at, end_at, label)
    VALUES (v_org, v_id, COALESCE(NULLIF(v_slot->>'staff_id','')::uuid, v_staff),
            (v_slot->>'start')::timestamptz, (v_slot->>'end')::timestamptz,
            NULLIF(v_slot->>'label',''));
  END LOOP;

  -- ── The work ticket, if any block was marked post-production ──────────────
  IF p_work IS NOT NULL AND jsonb_array_length(COALESCE(p_work->'slots','[]'::jsonb)) > 0 THEN
    -- Through create_work_item, not a bare INSERT: it writes BOTH work_items.booking_id
    -- and the work_item_bookings join row (the two must never be split — see §13a) and
    -- seeds the service's task template.
    v_item := public.create_work_item(v_org, v_id, NULLIF(btrim(p_work->>'title'),''));

    -- The editor defaults to whoever is shooting, but may be someone else entirely.
    v_wstaff := COALESCE(NULLIF(p_work->>'assignee_id','')::uuid, v_staff);
    UPDATE work_items SET
      assignee_id = v_wstaff,
      description = NULLIF(btrim(p_work->>'description'),''),
      work_type   = NULLIF(p_work->>'work_type',''),
      due_at      = NULLIF(p_work->>'due_at','')::timestamptz
    WHERE work_items.id = v_item.id;

    -- Deliberately left in the BACKLOG (create_work_item's default for a booking-linked
    -- card). `work_board.is_active` promotes it the moment the shoot ends, so editing
    -- booked for next month does not clutter this week's board — and no Status field is
    -- needed on the booking form to say so.
    FOR v_slot IN SELECT e FROM jsonb_array_elements(p_work->'slots') e LOOP
      INSERT INTO booking_slots (org_id, work_item_id, staff_id, start_at, end_at, label)
      VALUES (v_org, v_item.id, v_wstaff,
              (v_slot->>'start')::timestamptz, (v_slot->>'end')::timestamptz,
              NULLIF(v_slot->>'label',''));
    END LOOP;
  END IF;

  RETURN QUERY SELECT v_id, b.booking_ref FROM bookings b WHERE b.id = v_id;
END $$;
-- Every new function in this database is created EXECUTE-able by PUBLIC (no ALTER
-- DEFAULT PRIVILEGES for functions), and the DROP above discarded the old grants. The
-- REVOKE is what keeps `anon` out — public self-serve booking goes through
-- create_booking_request, never this. (SECURITY INVOKER means RLS would stop an anon
-- caller anyway; this is the belt to that braces.)
REVOKE ALL ON FUNCTION public.create_booking(jsonb,jsonb,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_booking(jsonb,jsonb,jsonb) TO authenticated;


-- ═══ 31. Documents — one store for what you GIVE and what you GET SIGNED ═══
-- Two needs that look different and are the same record:
--   * documents you HAND THE CLIENT — public liability insurance, a flight permit, your
--     UAS registration. Clients ask for these, so they are kept once and attached when
--     needed rather than hunted for in email every time.
--   * documents the CLIENT SIGNS — the letter of engagement Transport Malta wants.
-- Both are "a file, of a type, belonging to an organisation, attached to bookings,
-- possibly with an expiry, shareable by link". Building them separately would mean two
-- storage paths, two attach screens and two places to look, so there is ONE table and the
-- signing columns simply stay null on a file.
--
-- `kind` is the fork: 'file' is uploaded, 'letter' is generated from a template and can be
-- sent for signature.

-- ── 31a. The kinds of document this organisation deals in ─────────────────
-- A table, not a constant, for the same reason work_types is (§25): the labels are shown
-- to people, the set differs per business, and a drone operator's list is not a
-- photographer's.
CREATE TABLE IF NOT EXISTS public.document_types (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  key         TEXT NOT NULL,
  label       TEXT NOT NULL,
  kind        TEXT NOT NULL DEFAULT 'file' CHECK (kind IN ('file','letter')),
  -- Does this type normally carry an expiry? Insurance does; a signed letter does not.
  -- Drives whether the form asks, and whether the document can go stale.
  tracks_expiry BOOLEAN NOT NULL DEFAULT false,
  -- Offered by default when a client asks "send me your paperwork".
  is_standard BOOLEAN NOT NULL DEFAULT false,
  sort        INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at  TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS document_types_org_key
  ON public.document_types(org_id, key) WHERE deleted_at IS NULL;

ALTER TABLE public.document_types ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS doctypes_admin ON public.document_types;
CREATE POLICY doctypes_admin ON public.document_types FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
DROP POLICY IF EXISTS hide_deleted ON public.document_types;
CREATE POLICY hide_deleted ON public.document_types
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.document_types TO authenticated;
GRANT ALL ON public.document_types TO service_role;

INSERT INTO public.document_types (org_id, key, label, kind, tracks_expiry, is_standard, sort)
SELECT o.id, v.key, v.label, v.kind, v.tracks_expiry, v.is_standard, v.sort
FROM public.organizations o
CROSS JOIN (VALUES
  ('insurance',         'Public liability insurance',   'file',   true,  true,  1),
  ('uas_registration',  'UAS operator registration',    'file',   true,  true,  2),
  ('pilot_licence',     'Remote pilot certificate',     'file',   true,  true,  3),
  ('permit',            'Flight permit / authorisation','file',   true,  false, 4),
  ('risk_assessment',   'Risk assessment',              'file',   false, false, 5),
  ('engagement_letter', 'Letter of engagement',         'letter', false, false, 6),
  ('contract',          'Contract / terms',             'file',   false, false, 7),
  ('other',             'Other',                        'file',   false, false, 8)
) AS v(key, label, kind, tracks_expiry, is_standard, sort)
WHERE NOT EXISTS (
  SELECT 1 FROM public.document_types dt
   WHERE dt.org_id = o.id AND dt.key = v.key AND dt.deleted_at IS NULL);

-- ── 31b. The documents ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.documents (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id        UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  kind          TEXT NOT NULL DEFAULT 'file' CHECK (kind IN ('file','letter')),
  doc_type      TEXT,                      -- document_types.key; free-form so a renamed type never orphans a file
  title         TEXT NOT NULL,
  -- A REUSABLE org document (your insurance certificate) rather than one belonging to a
  -- single job. Library documents are attached to bookings through booking_documents, so
  -- one certificate serves fifty jobs without fifty copies of the file.
  is_library    BOOLEAN NOT NULL DEFAULT false,
  client_id     UUID REFERENCES public.clients(id) ON DELETE SET NULL,

  -- The stored file. Path is {org_id}/{document_id}/{filename} — the leading org id is
  -- what the storage policy checks, so it is load-bearing, not decoration.
  file_path     TEXT,
  file_name     TEXT,
  file_size     BIGINT,
  mime_type     TEXT,
  -- Proves a copy is the original. Set for generated letters; optional for uploads.
  file_sha256   TEXT,

  -- Validity. An expired insurance certificate attached to next week's job is worse than
  -- none, because it looks handled.
  issued_on     DATE,
  expires_on    DATE,

  notes         TEXT,
  created_by    UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid(),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at    TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS documents_org_idx     ON public.documents(org_id);
CREATE INDEX IF NOT EXISTS documents_library_idx ON public.documents(org_id, is_library) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS documents_expiry_idx  ON public.documents(org_id, expires_on) WHERE expires_on IS NOT NULL AND deleted_at IS NULL;

ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS documents_admin ON public.documents;
CREATE POLICY documents_admin ON public.documents FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
DROP POLICY IF EXISTS hide_deleted ON public.documents;
CREATE POLICY hide_deleted ON public.documents
  AS RESTRICTIVE FOR SELECT USING (deleted_at IS NULL);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.documents TO authenticated;
GRANT ALL ON public.documents TO service_role;

DROP TRIGGER IF EXISTS documents_updated ON public.documents;
CREATE TRIGGER documents_updated BEFORE UPDATE ON public.documents
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ── 31c. Which bookings a document is attached to ─────────────────────────
-- Many-to-many, exactly like work_item_bookings (§23): one insurance certificate belongs
-- to every job a client asked for it on. A re-creatable LINK, so no deleted_at.
CREATE TABLE IF NOT EXISTS public.booking_documents (
  org_id      UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  booking_id  UUID NOT NULL REFERENCES public.bookings(id)      ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES public.documents(id)     ON DELETE CASCADE,
  attached_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  attached_by UUID REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid(),
  PRIMARY KEY (booking_id, document_id)
);
CREATE INDEX IF NOT EXISTS booking_documents_doc_idx ON public.booking_documents(document_id);

ALTER TABLE public.booking_documents ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS bookdocs_admin ON public.booking_documents;
-- Table-qualified on purpose: an unqualified `org_id` inside the EXISTS binds to the
-- INNER table and silently becomes a tautology — a bug this schema has shipped twice.
CREATE POLICY bookdocs_admin ON public.booking_documents FOR ALL
  USING (public.is_org_admin(booking_documents.org_id))
  WITH CHECK (public.is_org_admin(booking_documents.org_id)
              AND EXISTS (SELECT 1 FROM public.bookings b
                           WHERE b.id = booking_documents.booking_id
                             AND b.org_id = booking_documents.org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_documents TO authenticated;
GRANT ALL ON public.booking_documents TO service_role;

-- ── 31d. Storage ──────────────────────────────────────────────────────────
-- PRIVATE. These are insurance certificates, permits and signed contracts; a public
-- bucket would make every one of them readable by anyone who guessed a path. Reads go
-- through short-lived signed URLs.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('documents', 'documents', false, 26214400,   -- 25 MB
        ARRAY['application/pdf','image/png','image/jpeg','image/webp','image/heic'])
ON CONFLICT (id) DO UPDATE
  SET public = false, file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

-- The first path segment IS the org id, and this is what enforces it. The regex guard is
-- not optional: `(storage.foldername(name))[1]::uuid` on a non-uuid path raises instead of
-- returning false, which would make the policy error rather than deny.
DROP POLICY IF EXISTS documents_org_read ON storage.objects;
CREATE POLICY documents_org_read ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'documents'
         AND (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
         AND public.is_org_admin(((storage.foldername(name))[1])::uuid));

DROP POLICY IF EXISTS documents_org_write ON storage.objects;
CREATE POLICY documents_org_write ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'documents'
         AND (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
         AND public.is_org_admin(((storage.foldername(name))[1])::uuid));

DROP POLICY IF EXISTS documents_org_delete ON storage.objects;
CREATE POLICY documents_org_delete ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'documents'
         AND (storage.foldername(name))[1] ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
         AND public.is_org_admin(((storage.foldername(name))[1])::uuid));


-- ═══ 32. Calendar colour for a shoot ══════════════════════════════════════
-- Work already had one: `work_stages.color_id`, seeded Banana, so editing time is yellow.
-- A BOOKING had none at all — createCalendarEvent was called without a colorId, so Google
-- fell back to the calendar's own default and every shoot came out the same blue. With
-- shoots and post-production now sharing one calendar, "which of these is editing" was
-- answerable only by reading each title.
--
-- Two levels, same shape as every other default in this schema: an organisation default,
-- and a per-booking override that wins. The override is stored explicitly rather than
-- inherited at read time, so changing the org default later never repaints a job whose
-- colour was chosen deliberately.
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS calendar_color_id TEXT;

COMMENT ON COLUMN public.bookings.calendar_color_id IS
  'Google event colour id (1-11) for this booking''s events. NULL = the org default in '
  'booking_params.booking_color_id, which itself falls back to 9 (Blueberry). See §32.';

-- Seed the org default to a blue, which is what shoots have looked like all along — so
-- nothing visibly changes for existing jobs; they simply become deliberate rather than
-- accidental.
UPDATE public.organizations
   SET booking_params = COALESCE(booking_params, '{}'::jsonb)
                        || jsonb_build_object('booking_color_id', '9')
 WHERE booking_params->>'booking_color_id' IS NULL;


-- ── 33. VOID INVOICES ──────────────────────────────────────────────────────
-- An issued invoice is a document the client holds, so it is never deleted: an invoice
-- for a job that fell through is VOIDED, which keeps its number in the series (the
-- accounts need the gap explained, not hidden). `status = 'void'` was allowed by the §15
-- CHECK from the start, but nothing ever set it, so an invoice whose booking was
-- cancelled counted as owed and overdue for ever (live: JFMB-2026-133).
--
-- A void invoice: owes nothing (invoice_list.balance_due = 0, payment_status 'void'), is
-- never overdue (is_overdue already requires 'issued'), is not earnings (get_earnings
-- counts 'issued' only), and cannot be paid (create-invoice-payment-intent and the public
-- page both require 'issued').

-- (a) The one writer. Voiding is refused once money has moved (completed, or a card
--     payment still processing): a paid invoice is settled by editing or refunding, never
--     by making the money it carries disappear from the books. It is also refused while
--     the invoice's booking is still on: that booking's total and its client page come
--     from the invoice, so the job is cancelled (which voids it, see (b)) or edited instead.
CREATE OR REPLACE FUNCTION public.set_invoice_void(p_invoice uuid, p_void boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
DECLARE
  v        public.invoices%ROWTYPE;
  v_bstat  text;
BEGIN
  SELECT * INTO v FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION 'invoice_not_found' USING errcode = 'P0002'; END IF;
  IF NOT is_org_admin(v.org_id) THEN RAISE EXCEPTION 'not_allowed' USING errcode = '42501'; END IF;

  IF NOT p_void THEN
    IF v.status = 'void' THEN UPDATE invoices SET status = 'issued' WHERE id = v.id; END IF;
    RETURN;
  END IF;

  IF v.status = 'void' THEN RETURN; END IF;
  -- A draft was never issued to anyone and has no number: it is deleted, not voided.
  IF v.status IS DISTINCT FROM 'issued' THEN RAISE EXCEPTION 'not_issued' USING errcode = '22023'; END IF;
  IF EXISTS (SELECT 1 FROM payments p
              WHERE p.invoice_id = v.id AND p.deleted_at IS NULL
                AND p.status IN ('completed','processing')) THEN
    RAISE EXCEPTION 'has_payments' USING errcode = '22023';
  END IF;
  IF v.booking_id IS NOT NULL THEN
    SELECT b.status::text INTO v_bstat FROM bookings b WHERE b.id = v.booking_id AND b.deleted_at IS NULL;
    IF v_bstat IS NOT NULL AND v_bstat NOT IN ('cancelled','expired') THEN
      RAISE EXCEPTION 'booking_active' USING errcode = '22023';
    END IF;
  END IF;
  UPDATE invoices SET status = 'void' WHERE id = v.id;
END $f$;
REVOKE ALL ON FUNCTION public.set_invoice_void(uuid, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_invoice_void(uuid, boolean) TO authenticated;

-- (b) A job that is cancelled or expires voids its UNPAID invoices by itself, whatever
--     cancelled it: the owner, a declined request, a lapsed card hold, any Edge Function.
--     Doing it in the database rather than in one button is the point: an invoice left
--     owed by the path nobody thought of is exactly the bug this section fixes.
--     An invoice with money on it is left alone (a kept deposit stays on the books).
--     cancel-booking refunds BEFORE it sets the status, so a refunded payment no longer
--     counts as money on the invoice by the time this runs. Bringing a booking back does
--     not un-void: which invoices it voided cannot be told apart from ones voided by hand.
CREATE OR REPLACE FUNCTION public.void_unpaid_invoices_on_cancel() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
BEGIN
  UPDATE invoices i SET status = 'void'
   WHERE i.booking_id = NEW.id AND i.status = 'issued' AND i.deleted_at IS NULL
     AND NOT EXISTS (SELECT 1 FROM payments p
                      WHERE p.invoice_id = i.id AND p.deleted_at IS NULL
                        AND p.status IN ('completed','processing'));
  RETURN NULL;
END $f$;
DROP TRIGGER IF EXISTS bookings_void_unpaid_invoices ON public.bookings;
CREATE TRIGGER bookings_void_unpaid_invoices AFTER UPDATE OF status ON public.bookings
  FOR EACH ROW WHEN (NEW.status IN ('cancelled','expired') AND OLD.status IS DISTINCT FROM NEW.status)
  EXECUTE FUNCTION public.void_unpaid_invoices_on_cancel();



-- ── 34. get_earnings_detail — WHAT IS BEHIND A MONTH ───────────────────────
-- §15h answers "how much"; a bar on the dashboard was therefore a number with no way
-- to ask where it came from. This answers "which documents", for exactly one month of
-- exactly one basis.
--
-- ⚠ Its filters MIRROR get_earnings line for line (issued, not deleted, org, optional
-- worker; cash joined through the invoice and bucketed in the ORG'S timezone). That is
-- the whole contract: `total` here must equal that month's bar, or the drill-down is
-- telling a different story from the chart it opened. Change one, change both.
CREATE OR REPLACE FUNCTION public.get_earnings_detail(
  p_org   uuid,
  p_month text,                        -- 'YYYY-MM'
  p_basis text DEFAULT 'work',         -- 'work' (by service date) | 'cash' (by payment date)
  p_staff uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $f$
DECLARE
  v_tz    text;
  v_start date;
  v_end   date;
  v_rows  jsonb;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  IF p_basis NOT IN ('work','cash') THEN
    RAISE EXCEPTION 'bad_basis' USING errcode = '22023';
  END IF;
  IF p_month !~ '^\d{4}-\d{2}$' THEN
    RAISE EXCEPTION 'bad_month' USING errcode = '22023';
  END IF;

  SELECT timezone INTO v_tz FROM organizations WHERE id = p_org;
  v_tz   := COALESCE(v_tz, 'UTC');
  v_start := to_date(p_month || '-01', 'YYYY-MM-DD');
  v_end   := (v_start + interval '1 month')::date - 1;

  IF p_basis = 'work' THEN
    -- One row per INVOICE, carrying its lines, because the lines are what the
    -- amount is made of: "why is October 6,220" is answered by the charges, not
    -- by a list of totals.
    SELECT COALESCE(jsonb_agg(r ORDER BY (r->>'service_date') DESC, r->>'invoice_number'), '[]'::jsonb)
      INTO v_rows
      FROM (
        SELECT jsonb_build_object(
                 'invoice_id',     i.id,
                 'invoice_number', CASE WHEN i.number_seq IS NULL THEN NULL
                                        ELSE COALESCE(UPPER(NULLIF(o.invoice_details->>'invoice_prefix','')), 'INV')
                                             || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0') END,
                 'title',          i.title,
                 'client_name',    COALESCE(cl.name, i.contact_name, bcl.name, b.contact_name),
                 'staff_name',     st.name,
                 'service_date',   i.service_date,
                 'booking_id',     b.id,
                 'booking_ref',    b.booking_ref,
                 'amount',         gross.amount_gross,
                 'paid',           paid.amount_paid,
                 'balance',        GREATEST(0, gross.amount_gross - paid.amount_paid),
                 'expenses',       COALESCE(i.amount_expenses, 0),
                 'lines',          COALESCE(lines.arr, '[]'::jsonb)
               ) AS r
          FROM invoices i
          LEFT JOIN LATERAL (
            SELECT COALESCE(SUM(l.amount), 0) AS amount_gross FROM invoice_lines l
             WHERE l.invoice_id = i.id AND l.deleted_at IS NULL) gross ON true
          LEFT JOIN LATERAL (
            SELECT COALESCE(SUM(p.amount), 0) AS amount_paid FROM payments p
             WHERE p.invoice_id = i.id AND p.status = 'completed' AND p.deleted_at IS NULL) paid ON true
          LEFT JOIN LATERAL (
            SELECT jsonb_agg(jsonb_build_object(
                     'description', l.description, 'amount', l.amount,
                     'hours', l.hours, 'service_name', sl.name) ORDER BY l.sort, l.created_at) AS arr
              FROM invoice_lines l
              LEFT JOIN services sl ON sl.id = l.service_id
             WHERE l.invoice_id = i.id AND l.deleted_at IS NULL) lines ON true
          LEFT JOIN organizations o   ON o.id   = i.org_id
          LEFT JOIN bookings      b   ON b.id   = i.booking_id AND b.deleted_at IS NULL
          LEFT JOIN clients       cl  ON cl.id  = i.client_id  AND cl.deleted_at IS NULL
          LEFT JOIN clients       bcl ON bcl.id = b.client_id  AND bcl.deleted_at IS NULL
          LEFT JOIN staff         st  ON st.id  = i.staff_id   AND st.deleted_at IS NULL
         WHERE i.org_id = p_org
           AND i.deleted_at IS NULL
           AND i.status = 'issued'
           AND (p_staff IS NULL OR i.staff_id = p_staff)
           AND i.service_date BETWEEN v_start AND v_end
      ) t;
  ELSE
    -- One row per PAYMENT. `paid_at` falls back to created_at exactly as §15h does,
    -- and the date shown is the one it was BUCKETED by, so a payment cannot appear
    -- under a month its own displayed date contradicts.
    SELECT COALESCE(jsonb_agg(r ORDER BY (r->>'paid_on') DESC), '[]'::jsonb)
      INTO v_rows
      FROM (
        SELECT jsonb_build_object(
                 'payment_id',     p.id,
                 'amount',         p.amount,
                 'method',         p.method,
                 'type',           p.type,
                 'note',           p.note,
                 'paid_on',        ((COALESCE(p.paid_at, p.created_at) AT TIME ZONE v_tz))::date,
                 'invoice_id',     i.id,
                 'invoice_number', CASE WHEN i.number_seq IS NULL THEN NULL
                                        ELSE COALESCE(UPPER(NULLIF(o.invoice_details->>'invoice_prefix','')), 'INV')
                                             || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0') END,
                 'title',          i.title,
                 'client_name',    COALESCE(cl.name, i.contact_name, bcl.name, b.contact_name),
                 'staff_name',     st.name,
                 'booking_id',     b.id,
                 'booking_ref',    b.booking_ref
               ) AS r
          FROM payments p
          JOIN invoices i ON i.id = p.invoice_id
          LEFT JOIN organizations o   ON o.id   = i.org_id
          LEFT JOIN bookings      b   ON b.id   = i.booking_id AND b.deleted_at IS NULL
          LEFT JOIN clients       cl  ON cl.id  = i.client_id  AND cl.deleted_at IS NULL
          LEFT JOIN clients       bcl ON bcl.id = b.client_id  AND bcl.deleted_at IS NULL
          LEFT JOIN staff         st  ON st.id  = i.staff_id   AND st.deleted_at IS NULL
         WHERE i.org_id = p_org
           AND p.status = 'completed'
           AND p.deleted_at IS NULL
           AND i.deleted_at IS NULL
           AND i.status = 'issued'
           AND (p_staff IS NULL OR i.staff_id = p_staff)
           AND ((COALESCE(p.paid_at, p.created_at) AT TIME ZONE v_tz))::date BETWEEN v_start AND v_end
      ) t;
  END IF;

  RETURN jsonb_build_object(
    'basis', p_basis,
    'month', p_month,
    'count', jsonb_array_length(v_rows),
    -- Summed from the SAME rows that are listed, so the heading can never disagree
    -- with the list under it.
    'total', COALESCE((SELECT SUM((e->>'amount')::numeric) FROM jsonb_array_elements(v_rows) e), 0),
    'rows',  v_rows
  );
END $f$;
REVOKE ALL ON FUNCTION public.get_earnings_detail(uuid, text, text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_earnings_detail(uuid, text, text, uuid) TO authenticated;


-- ── 35. client_summary — the CRM read model ────────────────────────────────
-- The Clients page had nothing to filter on: a `clients` row is a name and an address,
-- so "who still owes me" and "who have I not worked with this year" could not be asked
-- there at all. Those answers live in invoices and bookings, and the money rule is that
-- they are computed ONCE, in SQL.
--
-- Shaped like invoice_list (§15g): it drives FROM the entity and LEFT JOINs outward, so
-- a client with no work keeps their row with zeroes rather than vanishing. Like that
-- view it runs with the owner's rights and therefore carries its OWN org check and its
-- own `deleted_at` filters.
CREATE OR REPLACE VIEW public.client_summary AS
SELECT
  c.id, c.org_id, c.name, c.email, c.phone, c.company, c.vat_number,
  c.billing_address, c.notes, c.created_at,
  COALESCE(j.jobs, 0)                                    AS jobs,
  j.last_job_at,
  COALESCE(m.billed, 0)                                  AS billed,
  COALESCE(m.paid, 0)                                    AS paid,
  -- Floored PER INVOICE inside `m`, never on the client total: an overpayment on one
  -- invoice must not cancel out what is still owed on another.
  COALESCE(m.outstanding, 0)                             AS outstanding,
  COALESCE(m.overdue, 0)                                 AS overdue,
  -- "Can I actually invoice this client" in one flag, which is what the billing
  -- details are FOR. A name alone cannot be put on a document a company will pay.
  (c.email IS NOT NULL AND btrim(c.email) <> ''
   AND c.billing_address IS NOT NULL AND btrim(c.billing_address) <> '') AS billable
FROM public.clients c
LEFT JOIN LATERAL (
  SELECT count(*) AS jobs, MAX(b.start_at) AS last_job_at
    FROM public.bookings b
   WHERE b.client_id = c.id AND b.deleted_at IS NULL
     AND b.status IN ('booked', 'in_progress', 'done')) j ON true
LEFT JOIN LATERAL (
  SELECT SUM(g.gross)                                   AS billed,
         SUM(g.paid)                                    AS paid,
         SUM(GREATEST(0, g.gross - g.paid))             AS outstanding,
         SUM(CASE WHEN g.is_overdue THEN GREATEST(0, g.gross - g.paid) ELSE 0 END) AS overdue
    FROM (
      SELECT
        COALESCE((SELECT SUM(l.amount) FROM public.invoice_lines l
                   WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0) AS gross,
        COALESCE((SELECT SUM(p.amount) FROM public.payments p
                   WHERE p.invoice_id = i.id AND p.status = 'completed'
                     AND p.deleted_at IS NULL), 0)                         AS paid,
        (i.due_date IS NOT NULL AND i.due_date < current_date)             AS is_overdue
        FROM public.invoices i
       WHERE i.client_id = c.id AND i.deleted_at IS NULL
         -- Issued only, exactly as get_earnings counts it: a draft was never sent and
         -- a void invoice was withdrawn (§33), so neither is money anyone owes.
         AND i.status = 'issued'
    ) g) m ON true
WHERE (public.is_org_admin(c.org_id) OR public.is_platform_admin())
  AND c.deleted_at IS NULL;
GRANT SELECT ON public.client_summary TO authenticated;


-- ── 36. ISSUING A DRAFT ────────────────────────────────────────────────────
-- `+ Add` on a booking creates a DRAFT deliberately: an extra fee is written before it
-- is sent, and save_invoice has always numbered an invoice the moment its status reads
-- 'issued'. Nothing in the app ever set it. A draft could be edited, emailed or deleted
-- and never become a document, so the series simply skipped it: live on BK-2026-157,
-- whose EUR 180 supplementary fee sat unnumbered and unbillable.
--
-- Numbering is NOT reimplemented here. This dates the document and delegates to
-- save_invoice, which owns the series (year from the issue date, next_invoice_seq, due
-- date materialised once). A second numbering writer is exactly how two parallel series
-- start, which is the thing §15d exists to prevent.
--
-- Not symmetrical with set_invoice_void on purpose: un-issuing does not exist. Once a
-- number is handed out the document is in the series, and taking it back would leave a
-- hole. An invoice issued by mistake is VOIDED, which keeps the number and says so.
CREATE OR REPLACE FUNCTION public.set_invoice_issued(p_invoice uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $f$
DECLARE
  v      public.invoices%ROWTYPE;
  v_date date;
  v_num  text;
BEGIN
  SELECT * INTO v FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION 'invoice_not_found' USING errcode = 'P0002'; END IF;
  IF NOT is_org_admin(v.org_id) THEN RAISE EXCEPTION 'not_allowed' USING errcode = '42501'; END IF;

  -- A void invoice already holds a number: it comes back by being un-voided, never by
  -- being issued again, which would consume a second one.
  IF v.status = 'void'   THEN RAISE EXCEPTION 'is_void'        USING errcode = '22023'; END IF;
  IF v.status = 'issued' THEN RAISE EXCEPTION 'already_issued' USING errcode = '22023'; END IF;

  -- An empty document is not an invoice. This checks for LINES rather than for an
  -- amount: a zero total is legitimate (goodwill, a fully discounted job), a zero
  -- CHARGES invoice is a blank page with a number on it.
  IF NOT EXISTS (SELECT 1 FROM invoice_lines l WHERE l.invoice_id = v.id) THEN
    RAISE EXCEPTION 'no_lines' USING errcode = '22023';
  END IF;

  -- Issuing IS the act that dates the document, so a draft that never carried a date
  -- takes today's. One set by hand survives, and the number's year follows it.
  v_date := COALESCE(v.issue_date, current_date);

  PERFORM public.save_invoice(
    v.org_id,
    jsonb_build_object('id', v.id::text, 'status', 'issued', 'issue_date', v_date::text),
    NULL);                                  -- NULL lines: leave the charges alone

  -- Formatted the same way invoice_list formats it, so the toast cannot name the
  -- invoice differently from the row the owner is looking at.
  SELECT CASE WHEN i.number_seq IS NULL THEN NULL
              ELSE COALESCE(UPPER(NULLIF(o.invoice_details->>'invoice_prefix','')), 'INV')
                   || '-' || i.number_year || '-' || LPAD(i.number_seq::text, 3, '0')
         END
    INTO v_num
    FROM invoices i JOIN organizations o ON o.id = i.org_id
   WHERE i.id = v.id;

  RETURN jsonb_build_object('id', v.id, 'invoice_number', v_num, 'issue_date', v_date);
END $f$;
REVOKE ALL ON FUNCTION public.set_invoice_issued(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_invoice_issued(uuid) TO authenticated;

-- ═══ 37. WHO AN EMAIL GOES OUT AS ════════════════════════════════════════════════
-- §20 gave the ORGANISATION one Gmail account, and every invoice has left from it since.
-- With two people working in one organisation that is wrong in both directions: the client
-- hears from an address that did not do their job, and their reply lands in a mailbox that
-- cannot answer it.
--
-- Nothing new has to be asked of a worker. They already connect their own Google account
-- for their calendar (§28), and CONNECT_SCOPES has always requested gmail.send alongside
-- the calendar scope -- so the credential needed to send AS them exists the moment they
-- connect, and the same button now gives them both halves of their own identity.
--
-- ⚠ The precedence lives HERE, once. Two implementations of it (one that decides, one that
-- displays) is how a dialog starts promising one sender while the function uses another.
-- The Edge Function and the send dialog both read it from this file.
CREATE OR REPLACE FUNCTION public.invoice_sender_status(p_invoice uuid)
RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  inv RECORD; org RECORD; st RECORD; g RECORD;
  v_settings jsonb; v_base jsonb; v_reply text;
BEGIN
  SELECT id, org_id, staff_id INTO inv
    FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF NOT FOUND THEN
    -- A signed-in caller gets the same answer as "not yours", so a guessed id cannot be
    -- used to probe whether an invoice exists (the convention send-invoice-email already
    -- follows). An Edge Function, which has no JWT, gets the honest error.
    IF auth.uid() IS NOT NULL THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
    RAISE EXCEPTION 'invoice_not_found' USING errcode = 'P0002';
  END IF;

  -- A signed-in caller must be an admin of the invoice's org. A caller with no JWT is
  -- service_role (an Edge Function), which is trusted; `anon` cannot reach this at all
  -- because EXECUTE is revoked from PUBLIC below.
  IF auth.uid() IS NOT NULL
     AND NOT (public.is_org_admin(inv.org_id) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT name, invoice_settings INTO org FROM organizations WHERE id = inv.org_id;
  v_settings := COALESCE(org.invoice_settings, '{}'::jsonb);

  -- What is true whoever sends it. The archive address is the organisation's own copy of
  -- everything that leaves, which is the whole point of having one while the senders differ.
  v_base := jsonb_build_object(
    'org_id',      inv.org_id,
    'staff_id',    inv.staff_id,
    'archive_bcc', NULLIF(v_settings->>'email_archive_bcc', ''),
    -- Read as a string compare rather than a cast: a bad value in a JSONB blob must not
    -- raise and take the send down with it.
    'bcc_self',    COALESCE(v_settings->>'email_bcc_self', '') = 'true');

  -- The worker who did the job, if they can send. `can_send` is the stored SCOPE, not the
  -- presence of a row: a worker who connected before gmail.send was asked for has a live
  -- calendar credential that Gmail would reject, and must fall back rather than fail.
  IF inv.staff_id IS NOT NULL THEN
    SELECT s.name, s.email INTO st
      FROM staff s WHERE s.id = inv.staff_id AND s.deleted_at IS NULL;
    SELECT a.google_email INTO g
      FROM staff_google_accounts a
     WHERE a.staff_id = inv.staff_id
       AND 'https://www.googleapis.com/auth/gmail.send' = ANY(a.scopes);
    IF FOUND AND st.name IS NOT NULL THEN
      -- Reply-to only when it adds something: their contact address, when that is not
      -- already the mailbox the message comes from.
      v_reply := CASE WHEN LOWER(COALESCE(st.email, '')) IN ('', LOWER(g.google_email))
                      THEN NULL ELSE st.email END;
      RETURN v_base || jsonb_build_object(
        'kind', 'worker', 'staff_name', st.name,
        'from_email', g.google_email, 'from_name', st.name, 'reply_to', v_reply);
    END IF;
  END IF;

  -- The organisation's own account, with the sender identity §20 already configured.
  -- Scope-checked for the same reason as the worker above: a connection that cannot send
  -- must read as "nothing can send this", not produce a message Gmail rejects.
  SELECT a.google_email INTO g
    FROM org_google_accounts a
   WHERE a.org_id = inv.org_id
     AND 'https://www.googleapis.com/auth/gmail.send' = ANY(a.scopes);
  IF NOT FOUND THEN
    RETURN v_base || jsonb_build_object(
      'kind', 'none', 'staff_name', NULL,
      'from_email', NULL, 'from_name', NULL, 'reply_to', NULL);
  END IF;

  RETURN v_base || jsonb_build_object(
    'kind', 'org', 'staff_name', NULL,
    'from_email', COALESCE(NULLIF(v_settings->>'email_from', ''), g.google_email),
    'from_name',  COALESCE(NULLIF(v_settings->>'email_from_name', ''), org.name),
    'reply_to',   NULLIF(v_settings->>'email_reply_to', ''));
END $$;
REVOKE ALL ON FUNCTION public.invoice_sender_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.invoice_sender_status(uuid) TO authenticated, service_role;

-- The same answer, plus the token to act on it. service_role ONLY: this is the second
-- function in the file that hands out a decrypted refresh token, and it hands out a
-- WORKER'S, which not even an org admin may read (§28a).
CREATE OR REPLACE FUNCTION public.invoice_mail_credentials(p_invoice uuid)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s jsonb; a RECORD; v_token text;
BEGIN
  s := public.invoice_sender_status(p_invoice);
  IF s->>'kind' = 'worker' THEN
    SELECT * INTO a FROM staff_google_accounts WHERE staff_id = (s->>'staff_id')::uuid;
  ELSIF s->>'kind' = 'org' THEN
    SELECT * INTO a FROM org_google_accounts WHERE org_id = (s->>'org_id')::uuid;
  ELSE
    RETURN s;
  END IF;
  SELECT decrypted_secret INTO v_token FROM vault.decrypted_secrets WHERE id = a.refresh_secret_id;
  RETURN s || jsonb_build_object(
    'refresh_token', v_token,
    'access_token', a.access_token,
    'access_expires_at', a.access_expires_at);
END $$;
REVOKE ALL ON FUNCTION public.invoice_mail_credentials(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.invoice_mail_credentials(uuid) TO service_role;

-- Record a send failure against whichever credential was used, so a dead connection is
-- visible on the page that owns it rather than only in the function logs.
CREATE OR REPLACE FUNCTION public.staff_google_note_error(p_staff uuid, p_error text)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE staff_google_accounts
     SET last_error = p_error, last_used_at = now()
   WHERE staff_id = p_staff;
$$;
REVOKE ALL ON FUNCTION public.staff_google_note_error(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_google_note_error(uuid, text) TO service_role;

-- The Staff page has to show BOTH halves of a connection now: a worker connected before
-- gmail.send was requested gets a calendar but no mailbox, and the only honest way to say
-- so is to report the scopes separately. Dropped and recreated because a column cannot be
-- appended to a RETURNS TABLE in place; old callers ignore the extra column.
DROP FUNCTION IF EXISTS public.staff_calendar_status(uuid);
CREATE FUNCTION public.staff_calendar_status(p_org uuid)
RETURNS TABLE(staff_id uuid, staff_name text, calendar_color_id text,
              connected boolean, google_email text, can_calendar boolean,
              calendar_id text, connected_at timestamptz, last_used_at timestamptz,
              last_error text, can_send boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT s.id, s.name, s.calendar_color_id,
           (g.staff_id IS NOT NULL),
           g.google_email,
           COALESCE('https://www.googleapis.com/auth/calendar' = ANY(g.scopes), false),
           g.calendar_id, g.connected_at, g.last_used_at, g.last_error,
           COALESCE('https://www.googleapis.com/auth/gmail.send' = ANY(g.scopes), false)
      FROM staff s
      LEFT JOIN staff_google_accounts g ON g.staff_id = s.id
     WHERE s.org_id = p_org AND s.deleted_at IS NULL
     ORDER BY s.name;
END $$;
REVOKE ALL ON FUNCTION public.staff_calendar_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_calendar_status(uuid) TO authenticated;


-- ═══ 38. ONE BUSINESS, OR EACH PERSON THEIR OWN ══════════════════════════════════
-- §28 gave a worker their own calendar and §37 their own sending address, each with the
-- same hard-coded precedence: the person's own if they have one, else the organisation's.
-- That is one of two businesses. The other runs a single diary, a single mailbox and a
-- single bank account for everybody, and for that business a worker connecting their own
-- Google is a mistake waiting to happen rather than a feature.
--
-- So the precedence becomes a SETTING, per capability, and `person` mode extends to money:
-- a worker can connect their own Stripe account and the card payments for the jobs they do
-- land there instead of in the organisation's account.
--
-- ⚠ DEFAULTS ARE TODAY'S BEHAVIOUR, NOT A PREFERENCE. calendar_mode and email_mode default
-- to 'person' because that is exactly what §28/§37 already do, and a migration must never
-- quietly change where a live organisation's events and invoices go. payments_mode defaults
-- to 'org' for the same reason: today every charge lands on the organisation's account, and
-- moving money is the one change that must be chosen explicitly.
ALTER TABLE public.organizations
  ADD COLUMN IF NOT EXISTS calendar_mode TEXT NOT NULL DEFAULT 'person'
    CHECK (calendar_mode IN ('org','person')),
  ADD COLUMN IF NOT EXISTS email_mode    TEXT NOT NULL DEFAULT 'person'
    CHECK (email_mode    IN ('org','person')),
  ADD COLUMN IF NOT EXISTS payments_mode TEXT NOT NULL DEFAULT 'org'
    CHECK (payments_mode IN ('org','person'));

COMMENT ON COLUMN public.organizations.calendar_mode IS
  'org = one business diary for everyone; person = each worker their own (§28 behaviour).';
COMMENT ON COLUMN public.organizations.email_mode IS
  'org = every invoice leaves from the business address; person = the worker who did the job sends it (§37 behaviour).';
COMMENT ON COLUMN public.organizations.payments_mode IS
  'org = all card payments to the business Stripe account; person = to the worker''s own connected account when it is ready.';

-- These three ARE admin-editable, unlike the stripe_* columns beside them: choosing
-- "each person their own" cannot name an account, it can only defer to one the person
-- onboarded themselves through Stripe. §14's blanket REVOKE means a column is invisible
-- to admin writes until it is named here, and the failure is silent.
GRANT UPDATE (calendar_mode, email_mode, payments_mode) ON public.organizations TO authenticated;


-- ── 38a. The worker's own Stripe account ───────────────────────────────────
-- Mirrors organizations.stripe_* (§2/§14). Standard Connect account, minted by
-- connect-stripe-start and onboarded by the WORKER at Stripe — so the id can never be an
-- account somebody else typed in.
ALTER TABLE public.staff
  ADD COLUMN IF NOT EXISTS stripe_account_id        TEXT,
  ADD COLUMN IF NOT EXISTS stripe_charges_enabled   BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS stripe_details_submitted BOOLEAN NOT NULL DEFAULT false;

-- ⚠ THE SAME HOLE §14 CLOSED ON `organizations`, NOW OPEN ON `staff`.
-- `staff_admin` is an RLS policy FOR ALL and `authenticated` held a TABLE-level UPDATE
-- grant, so without this an org admin could PATCH staff.stripe_account_id straight over
-- PostgREST and point every one of that worker's card payments at an account they own.
-- RLS is row-level only, so the fix is column-level privileges: revoke the blanket write
-- and grant it back on the columns the app actually writes.
--
-- Writes NOT in these lists and why they still work: `user_id` goes through
-- link_staff_user (SECURITY DEFINER, validated against org membership), `deleted_at`
-- through soft_delete (§18), and both stripe_* and the row created for a brand-new
-- worker from an invitation through SECURITY DEFINER functions, which ignore grants.
--
-- ⚠ ADDING A COLUMN HERE IS NOT OPTIONAL — same silent failure as §14: PostgREST updates
-- zero rows and returns no error, so the Staff page says "saved" and nothing persists.
-- `org_id` is deliberately absent from the UPDATE list: a worker must not be movable
-- between organisations by a column write.
REVOKE INSERT, UPDATE ON public.staff FROM authenticated;
GRANT  INSERT (org_id, name, email, is_bookable, calendar_color_id) ON public.staff TO authenticated;
GRANT  UPDATE (name, email, is_bookable, calendar_color_id)         ON public.staff TO authenticated;

-- Written by connect-stripe-start / connect-stripe-status only. service_role, because
-- these are the columns that decide where money lands.
CREATE OR REPLACE FUNCTION public.staff_stripe_store(
  p_staff uuid, p_account_id text, p_charges_enabled boolean, p_details_submitted boolean)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE staff
     SET stripe_account_id        = COALESCE(p_account_id, stripe_account_id),
         stripe_charges_enabled   = COALESCE(p_charges_enabled, stripe_charges_enabled),
         stripe_details_submitted = COALESCE(p_details_submitted, stripe_details_submitted)
   WHERE id = p_staff AND deleted_at IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION 'staff_not_found'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.staff_stripe_store(uuid,text,boolean,boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_stripe_store(uuid,text,boolean,boolean) TO service_role;

-- What the admin UI may know about the roster's payment setup. The sibling of
-- staff_calendar_status (§28), and like it: one row per worker so the Staff page asks once.
-- `ready` is the only field the page should branch on — an account id with onboarding
-- unfinished takes no money, and showing it as connected is how an admin ends up
-- believing a worker is being paid when the charges are going somewhere else.
CREATE OR REPLACE FUNCTION public.staff_payment_status(p_org uuid)
RETURNS TABLE(staff_id uuid, staff_name text, connected boolean, ready boolean,
              details_submitted boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT s.id, s.name,
           (s.stripe_account_id IS NOT NULL),
           (s.stripe_account_id IS NOT NULL AND s.stripe_charges_enabled),
           s.stripe_details_submitted
      FROM staff s
     WHERE s.org_id = p_org AND s.deleted_at IS NULL
     ORDER BY s.name;
END $$;
REVOKE ALL ON FUNCTION public.staff_payment_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.staff_payment_status(uuid) TO authenticated;


-- ── 38b. The person's own page ─────────────────────────────────────────────
-- Everything "My account" needs, in ONE call, for whoever is signed in. It exists because
-- the alternative is a worker-role member reading `staff`, `staff_google_accounts` and
-- `staff` again for Stripe: three reads, two of which must stay closed to them, and a
-- fourth for the organisation's modes. Here the row is theirs by construction —
-- it is the roster row belonging to auth.uid() — so there is no id to pass and nothing to
-- authorise beyond membership of the organisation.
--
-- No tokens, ever (§28a). `can_send`/`can_calendar` are the stored SCOPES, the same
-- question invoice_sender_status asks, so the page cannot promise a half of the connection
-- that Google would refuse.
--
-- A signed-in person with no roster row is normal, not an error: an owner who set the
-- business up has an org_members row and no `staff` row until they put themselves on the
-- roster. `staff` comes back null and update_my_profile below creates it on first save.
-- ⚠ `current_staff_id` is NOT used to resolve the row in §38b/§38c, deliberately. It is
-- SECURITY DEFINER, so it bypasses RLS and therefore the restrictive `hide_deleted`
-- policy, and it carries no `deleted_at` filter of its own — it answers with a
-- soft-deleted roster row. A function built on that would show a removed worker their old
-- profile and let them write to it. §18's rule is that a SECURITY DEFINER reader adds the
-- filter itself, so these resolve the row directly.
CREATE OR REPLACE FUNCTION public.my_profile(p_org uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  o RECORD; s RECORD; g RECORD; v_role text; v_staff uuid;
  -- Built up rather than assembled in one CASE expression at the end, and that is a
  -- correctness point, not a style one: a `CASE WHEN v_staff IS NULL THEN NULL ELSE
  -- jsonb_build_object(..., s.id, ...) END` still EVALUATES `g.google_email` in its own
  -- WHEN condition, and with no roster row neither record was ever selected into — so
  -- plpgsql raises "record g is not assigned yet" for precisely the person this function
  -- exists to serve: someone opening their account page for the first time.
  v_staff_json  jsonb := NULL;
  v_google_json jsonb := NULL;
  v_stripe_json jsonb := NULL;
BEGIN
  IF NOT public.is_org_member(p_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT name, slug, calendar_mode, email_mode, payments_mode
    INTO o FROM organizations WHERE id = p_org;
  SELECT role INTO v_role FROM org_members WHERE org_id = p_org AND user_id = auth.uid();

  SELECT st.id INTO v_staff FROM staff st
   WHERE st.org_id = p_org AND st.user_id = auth.uid() AND st.deleted_at IS NULL;
  IF v_staff IS NOT NULL THEN
    SELECT id, name, email, calendar_color_id, is_bookable,
           (stripe_account_id IS NOT NULL) AS stripe_connected,
           (stripe_account_id IS NOT NULL AND stripe_charges_enabled) AS stripe_ready,
           stripe_details_submitted
      INTO s FROM staff WHERE id = v_staff;

    v_staff_json := jsonb_build_object(
      'id', s.id, 'name', s.name, 'email', s.email,
      'calendar_color_id', s.calendar_color_id, 'is_bookable', s.is_bookable);
    v_stripe_json := jsonb_build_object(
      'connected', s.stripe_connected, 'ready', s.stripe_ready,
      'details_submitted', s.stripe_details_submitted);

    SELECT google_email, scopes, connected_at, last_used_at, last_error
      INTO g FROM staff_google_accounts WHERE staff_id = v_staff;
    IF FOUND THEN
      -- The stored SCOPES, not the presence of a row: the same question
      -- invoice_sender_status asks (§37), so the page cannot offer a half of the
      -- connection that Google would refuse.
      v_google_json := jsonb_build_object(
        'email', g.google_email,
        'can_calendar', ('https://www.googleapis.com/auth/calendar' = ANY(g.scopes)),
        'can_send',     ('https://www.googleapis.com/auth/gmail.send' = ANY(g.scopes)),
        'connected_at', g.connected_at, 'last_used_at', g.last_used_at,
        'last_error', g.last_error);
    END IF;
  END IF;

  RETURN jsonb_build_object(
    'org', jsonb_build_object(
      'id', p_org, 'name', o.name, 'slug', o.slug,
      'calendar_mode', o.calendar_mode, 'email_mode', o.email_mode,
      'payments_mode', o.payments_mode),
    'role', v_role,
    'is_admin', v_role IN ('owner','admin'),
    'staff',  v_staff_json,
    'google', v_google_json,
    'stripe', v_stripe_json);
END $$;
REVOKE ALL ON FUNCTION public.my_profile(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.my_profile(uuid) TO authenticated;

-- The person edits their OWN roster line. Deliberately narrow: name, contact email and
-- their colour on the shared calendar, which is everything that is theirs to say.
--
-- `is_bookable` is NOT here and that is a product decision, not an omission: whether
-- clients can book someone is the business's call, it lives on the Staff page, and a
-- worker switching themselves off would silently stop the public booking page offering
-- them with nothing to explain why.
--
-- Creates the row when they have none, so an owner who was never on the roster can set
-- up their own calendar and payouts without an admin detour.
--
-- is_bookable is TRUE on a row created this way, and the reason is not convenience: the
-- flag is what the booking form filters on, so a false one is a worker nobody can assign
-- a job to, with nothing anywhere telling an admin to go and tick a box. It cannot put
-- them in front of a client either way - the public page lists workers through
-- staff_services, and only an admin assigns a service.
CREATE OR REPLACE FUNCTION public.update_my_profile(
  p_org uuid, p_name text, p_email text, p_color text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff uuid; v_name text;
BEGIN
  IF NOT public.is_org_member(p_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  v_name := btrim(COALESCE(p_name, ''));
  IF v_name = '' THEN RETURN jsonb_build_object('ok', false, 'error', 'name_required'); END IF;

  SELECT st.id INTO v_staff FROM staff st
   WHERE st.org_id = p_org AND st.user_id = auth.uid() AND st.deleted_at IS NULL;
  IF v_staff IS NULL THEN
    -- Removed from the roster, and still holding a login. The unique index on
    -- (org_id, user_id) does not exclude soft-deleted rows, so the insert below would
    -- fail with a bare constraint violation and the page would show "could not save".
    -- Answered instead of resurrected: an admin removed them, and undoing that from the
    -- removed person's own page is not a decision this function gets to make.
    IF EXISTS (SELECT 1 FROM staff
                WHERE org_id = p_org AND user_id = auth.uid() AND deleted_at IS NOT NULL) THEN
      RETURN jsonb_build_object('ok', false, 'error', 'removed_from_roster');
    END IF;
    INSERT INTO staff (org_id, user_id, name, email, is_bookable, calendar_color_id)
    VALUES (p_org, auth.uid(), v_name, NULLIF(btrim(COALESCE(p_email,'')),''), true,
            NULLIF(p_color,''))
    RETURNING id INTO v_staff;
    RETURN jsonb_build_object('ok', true, 'staff_id', v_staff, 'created', true);
  END IF;

  UPDATE staff
     SET name = v_name,
         email = NULLIF(btrim(COALESCE(p_email,'')),''),
         calendar_color_id = NULLIF(p_color,'')
   WHERE id = v_staff;
  RETURN jsonb_build_object('ok', true, 'staff_id', v_staff, 'created', false);
END $$;
REVOKE ALL ON FUNCTION public.update_my_profile(uuid,text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_my_profile(uuid,text,text,text) TO authenticated;


-- ── 38c. A worker's own jobs ───────────────────────────────────────────────
-- A worker-role member can sign in now, so they need to see the work that is theirs. One
-- SECURITY DEFINER read rather than new RLS policies on bookings/clients: the policies
-- would have to open `clients` to every org member to be useful (a job you cannot phone
-- about is not a job), and that is a wide door to open for a narrow need. Here the shape
-- of the answer IS the permission - their own bookings, with the client's contact and
-- nothing else from that client's record.
--
-- Admins use the ordinary bookings list, which already shows everything; this is for the
-- person whose only job on the platform is their own diary.
CREATE OR REPLACE FUNCTION public.my_jobs(
  p_org uuid, p_from timestamptz DEFAULT now() - interval '30 days',
  p_to timestamptz DEFAULT now() + interval '180 days')
RETURNS TABLE(id uuid, booking_ref text, title text, status text,
              start_at timestamptz, end_at timestamptz, price_total numeric,
              service_name text, client_name text, client_phone text, client_email text,
              location text, notes text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_staff uuid;
BEGIN
  IF NOT public.is_org_member(p_org) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  -- Aliased, and that is not style: this function RETURNS TABLE(id uuid, ...), so `id`,
  -- `status`, `title`, `notes` and the rest are plpgsql OUT VARIABLES. An unqualified
  -- `SELECT id FROM staff` collides with the variable of the same name and Postgres
  -- raises "column reference id is ambiguous" — at RUN time, from inside the function,
  -- with nothing failing at parse time to warn you.
  SELECT st.id INTO v_staff FROM staff st
   WHERE st.org_id = p_org AND st.user_id = auth.uid() AND st.deleted_at IS NULL;
  IF v_staff IS NULL THEN RETURN; END IF;   -- no roster row = no jobs, not an error

  RETURN QUERY
    SELECT b.id, b.booking_ref, b.title, b.status::text, b.start_at, b.end_at, b.price_total,
           sv.name,
           -- A quick booking has no client row, only a typed name (booking_has_name):
           -- without the fallback a walk-in job shows the worker a blank customer.
           COALESCE(c.name, b.contact_name), c.phone, c.email, b.location, b.notes
      FROM bookings b
      LEFT JOIN services sv ON sv.id = b.service_id
      LEFT JOIN clients  c  ON c.id  = b.client_id
     WHERE b.org_id = p_org
       AND b.staff_id = v_staff
       AND b.deleted_at IS NULL
       AND b.status NOT IN ('hold','expired')
       AND b.start_at >= p_from AND b.start_at <= p_to
     ORDER BY b.start_at;
END $$;
REVOKE ALL ON FUNCTION public.my_jobs(uuid,timestamptz,timestamptz) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.my_jobs(uuid,timestamptz,timestamptz) TO authenticated;


-- ── 38d. WHERE THE MONEY LANDS ─────────────────────────────────────────────
-- The sibling of invoice_sender_status (§37), and the same rule applies: the precedence
-- lives HERE, once. Two implementations of "which Stripe account" is how a settings page
-- starts telling a worker they are being paid directly while the charge goes elsewhere.
--
-- Precedence:
--   payments_mode = 'person' AND that worker's account is READY  → the worker's account
--   anything else                                                → the organisation's
--                                                                  (or the platform
--                                                                  fallback §26 allows)
--
-- ⚠ "READY" means onboarding finished at Stripe, and a worker who has not finished falls
-- through to the ORGANISATION rather than failing the payment. That is deliberate and it
-- is the opposite of §26's fail-closed rule, because it is a different question. §26 is
-- about another tenant's money reaching the PLATFORM owner's account, which is money in a
-- stranger's hands. This is a job the organisation sold, landing in the organisation's own
-- account, which it can settle with its worker afterwards. A refused card is the only
-- outcome here that cannot be put right later, and both the worker's own page and the
-- admin's Staff page say so in plain words while the account is unfinished.
CREATE OR REPLACE FUNCTION public.payee_for(p_org uuid, p_staff uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE o RECORD; s RECORD;
BEGIN
  SELECT payments_mode, stripe_account_id, stripe_charges_enabled,
         application_fee_bps, platform_charges_allowed
    INTO o FROM organizations WHERE id = p_org;
  IF NOT FOUND THEN RAISE EXCEPTION 'org_not_found' USING errcode = 'P0002'; END IF;

  IF o.payments_mode = 'person' AND p_staff IS NOT NULL THEN
    SELECT stripe_account_id, stripe_charges_enabled INTO s
      FROM staff
     WHERE id = p_staff AND org_id = p_org AND deleted_at IS NULL;
    IF FOUND AND s.stripe_account_id IS NOT NULL AND s.stripe_charges_enabled THEN
      RETURN jsonb_build_object(
        'kind', 'worker', 'staff_id', p_staff,
        'account_id', s.stripe_account_id,
        'charges_enabled', true,
        'fee_bps', o.application_fee_bps,
        -- Never relevant for a worker: there IS an account, so the platform fallback
        -- cannot be reached from this branch. Stated so the shape is the same either way.
        'platform_charges_allowed', false);
    END IF;
  END IF;

  RETURN jsonb_build_object(
    'kind', CASE WHEN o.stripe_account_id IS NULL THEN 'platform' ELSE 'org' END,
    'staff_id', NULL,
    'account_id', o.stripe_account_id,
    'charges_enabled', o.stripe_charges_enabled,
    'fee_bps', o.application_fee_bps,
    'platform_charges_allowed', o.platform_charges_allowed);
END $$;
REVOKE ALL ON FUNCTION public.payee_for(uuid, uuid) FROM PUBLIC;
-- service_role only. The money path is the only caller; the pages that need to EXPLAIN
-- where payments go read my_profile / staff_payment_status, which carry no account ids.
GRANT EXECUTE ON FUNCTION public.payee_for(uuid, uuid) TO service_role;


-- ── 38e. §37's sender, now a setting ───────────────────────────────────────
-- Unchanged from §37 except for one condition: the worker branch is only taken when the
-- organisation runs person-mode email. A business with one mailbox gets one sender even
-- when a worker has connected their own Google for their calendar - the whole point of
-- splitting the two scopes is that connecting a diary is not a request to become a sender.
CREATE OR REPLACE FUNCTION public.invoice_sender_status(p_invoice uuid)
RETURNS JSONB
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  inv RECORD; org RECORD; st RECORD; g RECORD;
  v_settings jsonb; v_base jsonb; v_reply text;
BEGIN
  SELECT id, org_id, staff_id INTO inv
    FROM invoices WHERE id = p_invoice AND deleted_at IS NULL;
  IF NOT FOUND THEN
    IF auth.uid() IS NOT NULL THEN RAISE EXCEPTION 'forbidden' USING errcode = '42501'; END IF;
    RAISE EXCEPTION 'invoice_not_found' USING errcode = 'P0002';
  END IF;

  IF auth.uid() IS NOT NULL
     AND NOT (public.is_org_admin(inv.org_id) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT name, invoice_settings, email_mode INTO org
    FROM organizations WHERE id = inv.org_id;
  v_settings := COALESCE(org.invoice_settings, '{}'::jsonb);

  v_base := jsonb_build_object(
    'org_id',      inv.org_id,
    'staff_id',    inv.staff_id,
    'email_mode',  org.email_mode,
    'archive_bcc', NULLIF(v_settings->>'email_archive_bcc', ''),
    'bcc_self',    COALESCE(v_settings->>'email_bcc_self', '') = 'true');

  IF inv.staff_id IS NOT NULL AND org.email_mode = 'person' THEN
    SELECT s.name, s.email INTO st
      FROM staff s WHERE s.id = inv.staff_id AND s.deleted_at IS NULL;
    SELECT a.google_email INTO g
      FROM staff_google_accounts a
     WHERE a.staff_id = inv.staff_id
       AND 'https://www.googleapis.com/auth/gmail.send' = ANY(a.scopes);
    IF FOUND AND st.name IS NOT NULL THEN
      v_reply := CASE WHEN LOWER(COALESCE(st.email, '')) IN ('', LOWER(g.google_email))
                      THEN NULL ELSE st.email END;
      RETURN v_base || jsonb_build_object(
        'kind', 'worker', 'staff_name', st.name,
        'from_email', g.google_email, 'from_name', st.name, 'reply_to', v_reply);
    END IF;
  END IF;

  SELECT a.google_email INTO g
    FROM org_google_accounts a
   WHERE a.org_id = inv.org_id
     AND 'https://www.googleapis.com/auth/gmail.send' = ANY(a.scopes);
  IF NOT FOUND THEN
    RETURN v_base || jsonb_build_object(
      'kind', 'none', 'staff_name', NULL,
      'from_email', NULL, 'from_name', NULL, 'reply_to', NULL);
  END IF;

  RETURN v_base || jsonb_build_object(
    'kind', 'org', 'staff_name', NULL,
    'from_email', COALESCE(NULLIF(v_settings->>'email_from', ''), g.google_email),
    'from_name',  COALESCE(NULLIF(v_settings->>'email_from_name', ''), org.name),
    'reply_to',   NULLIF(v_settings->>'email_reply_to', ''));
END $$;
REVOKE ALL ON FUNCTION public.invoice_sender_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.invoice_sender_status(uuid) TO authenticated, service_role;


-- ── 38f. The organisation's calendar as a PRIMARY, not only a mirror ───────
-- §28 only ever wanted the org calendar as an extra copy, so org_calendar_credentials
-- returned nothing unless `calendar_mirror` was on. In org mode that same calendar IS the
-- diary: the one every job is written to and the one read for availability. So the mirror
-- requirement becomes the caller's question.
--
-- The 1-arg form is DROPPED rather than kept alongside: Postgres would accept both and
-- then refuse the 1-arg call as ambiguous, which is a runtime failure in the calendar
-- path and not a compile-time one.
DROP FUNCTION IF EXISTS public.org_calendar_credentials(uuid);
CREATE OR REPLACE FUNCTION public.org_calendar_credentials(
  p_org uuid, p_require_mirror boolean DEFAULT true)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE g RECORD; o RECORD; v_token text;
BEGIN
  SELECT calendar_id, calendar_mirror INTO o FROM organizations WHERE id = p_org;
  IF NOT FOUND THEN RETURN NULL; END IF;
  IF p_require_mirror AND NOT o.calendar_mirror THEN RETURN NULL; END IF;
  SELECT * INTO g FROM org_google_accounts WHERE org_id = p_org;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT decrypted_secret INTO v_token FROM vault.decrypted_secrets WHERE id = g.refresh_secret_id;
  RETURN jsonb_build_object(
    'refresh_token', v_token, 'google_email', g.google_email,
    'calendar_id', COALESCE(o.calendar_id,'primary'), 'scopes', g.scopes);
END $$;
REVOKE ALL ON FUNCTION public.org_calendar_credentials(uuid, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.org_calendar_credentials(uuid, boolean) TO service_role;

-- Which way this organisation runs each capability, for the Edge Functions. One cheap
-- read instead of every function knowing the column names, and nothing secret in it.
CREATE OR REPLACE FUNCTION public.org_modes(p_org uuid)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'calendar_mode', calendar_mode, 'email_mode', email_mode, 'payments_mode', payments_mode)
    FROM organizations WHERE id = p_org;
$$;
REVOKE ALL ON FUNCTION public.org_modes(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.org_modes(uuid) TO service_role, authenticated;

-- ═══ 40. AN INVITATION YOU CAN SEND ══════════════════════════════════════════════
-- (§39 is the Calendar page — frontend only, no schema of its own.)
--
-- §27 built invitations around an EMAIL ADDRESS: the owner types it, the row waits, and
-- `claim_org_invites` matches it against the address the person actually signs in with.
-- That only works when the owner knows which address that will be, and it fails silently
-- when it is a different one — which is most of the time, because people have a personal
-- Google and a work Google and sign in with whichever is already open. The invitee sees
-- "no access", the owner sees an invitation still waiting, and neither can tell why.
--
-- This adds the other kind: a LINK. One long random token the owner sends by WhatsApp,
-- which the person opens and signs in behind with whatever address they like.
--
-- ⚠ A LINK IS A BEARER CREDENTIAL. Whoever holds it can join — that is what makes it
-- convenient and it is also the whole risk, so the limits are not optional:
--   * SINGLE USE  — `accepted_at` closes it the moment someone walks through.
--   * EXPIRING    — 14 days for a link, shorter than an email invitation's 30, because a
--                   forwarded message outlives the conversation it was sent in.
--   * REVOCABLE   — deletable from the Staff page at any time.
--   * NEVER 'owner' — an invitation must not be a way around §26, and ownership handed
--                   out by a forwarded message is not a decision anybody made.
ALTER TABLE public.org_invites
  ADD COLUMN IF NOT EXISTS token    TEXT,
  -- Which roster row this invitation is FOR, when it is "let this worker sign in" rather
  -- than "add a new person". Without it, inviting someone already on the roster creates a
  -- second worker row and their existing jobs stay attached to the first.
  ADD COLUMN IF NOT EXISTS staff_id UUID REFERENCES public.staff(id) ON DELETE SET NULL;

-- A link invitation has no address to be keyed on. NULL passes the email CHECK (a NULL
-- comparison is NULL, not false) and the partial unique index treats NULLs as distinct,
-- so several open link invitations can coexist — which is correct, they are not "one per
-- address" any more.
ALTER TABLE public.org_invites ALTER COLUMN email DROP NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS org_invites_token
  ON public.org_invites(token) WHERE token IS NOT NULL;

-- ── 40a. Minting a link ──────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.create_invite_link(
  p_org uuid, p_role text DEFAULT 'staff',
  p_staff_name text DEFAULT NULL, p_staff_color text DEFAULT NULL,
  p_staff_id uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_token text; v_id uuid; v_name text := btrim(coalesce(p_staff_name,''));
        v_color text := p_staff_color; v_expires timestamptz := now() + interval '14 days';
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  -- Deliberately narrower than invite_org_member, which an owner may use to hand over
  -- ownership deliberately. A link is forwardable, so it tops out at admin.
  IF p_role NOT IN ('admin','staff') THEN
    RETURN jsonb_build_object('ok', false, 'error', 'role_not_allowed');
  END IF;

  IF p_staff_id IS NOT NULL THEN
    -- Inviting someone already on the roster: take their details so the link cannot
    -- disagree with the row it is for, and refuse if that row already has a login.
    SELECT st.name, coalesce(v_color, st.calendar_color_id) INTO v_name, v_color
      FROM staff st
     WHERE st.id = p_staff_id AND st.org_id = p_org AND st.deleted_at IS NULL
       AND st.user_id IS NULL;
    IF v_name IS NULL THEN
      RETURN jsonb_build_object('ok', false, 'error', 'worker_unavailable');
    END IF;
  END IF;

  -- Two v4 UUIDs with the dashes taken out: 64 hex characters, ~244 bits of randomness.
  -- ⚠ NOT gen_random_bytes(): that is pgcrypto, which Supabase installs in the
  -- `extensions` schema, so a function pinned to `SET search_path = public` cannot see it
  -- and fails at RUN time with 42883 — long after CREATE FUNCTION accepted the body.
  -- gen_random_uuid() is built into Postgres, needs no extension, and draws from
  -- pg_strong_random, so it is the right source as well as the portable one. Hex keeps the
  -- token safe in a URL, a QR code and a chat preview with nothing to escape.
  v_token := replace(gen_random_uuid()::text, '-', '')
          || replace(gen_random_uuid()::text, '-', '');

  INSERT INTO public.org_invites (org_id, email, role, staff_name, staff_color,
                                  staff_id, token, invited_by, expires_at)
  VALUES (p_org, NULL, p_role, nullif(v_name,''), v_color,
          p_staff_id, v_token, auth.uid(), v_expires)
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('ok', true, 'token', v_token, 'invite_id', v_id,
                            'expires_at', v_expires);
END $$;
REVOKE ALL ON FUNCTION public.create_invite_link(uuid, text, text, text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_invite_link(uuid, text, text, text, uuid) TO authenticated;

-- ── 40b. What the link shows BEFORE anyone signs in ──────────────────────────────
-- Granted to `anon`: the sign-in page has to say what you are being invited to before you
-- have an account, or it is a bare login form asking you to trust it. It returns the
-- organisation's NAME and nothing else — no addresses, no ids, no membership — because
-- the caller is by definition unauthenticated and holding a token is the only claim they
-- have made. A wrong or spent token is simply 'unknown'/'used', never an error page.
CREATE OR REPLACE FUNCTION public.invite_preview(p_token text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v RECORD;
BEGIN
  IF p_token IS NULL OR btrim(p_token) = '' THEN
    RETURN jsonb_build_object('state','unknown');
  END IF;
  SELECT i.role, i.staff_name, i.accepted_at, i.expires_at, o.name AS org_name
    INTO v
    FROM org_invites i JOIN organizations o ON o.id = i.org_id
   WHERE i.token = p_token;
  IF NOT FOUND THEN RETURN jsonb_build_object('state','unknown'); END IF;
  IF v.accepted_at IS NOT NULL THEN RETURN jsonb_build_object('state','used'); END IF;
  IF v.expires_at <= now() THEN
    RETURN jsonb_build_object('state','expired', 'org_name', v.org_name);
  END IF;
  RETURN jsonb_build_object('state','open', 'org_name', v.org_name,
                            'role', v.role, 'staff_name', v.staff_name);
END $$;
REVOKE ALL ON FUNCTION public.invite_preview(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.invite_preview(text) TO anon, authenticated;

-- ── 40c. Walking through it ──────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.claim_invite_token(p_token text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_uid uuid := auth.uid(); v_inv RECORD; v_existing uuid; v_staff uuid;
BEGIN
  IF v_uid IS NULL THEN RETURN jsonb_build_object('ok', false, 'error','not_signed_in'); END IF;

  -- FOR UPDATE: two taps on the link in quick succession must not both walk through a
  -- single-use invitation. The second waits, then sees accepted_at set.
  SELECT * INTO v_inv FROM org_invites
   WHERE token = p_token AND accepted_at IS NULL AND expires_at > now()
   FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'error','invalid_or_used'); END IF;

  -- Already in this organisation? Nothing to do, and crucially the invitation is NOT
  -- spent: the owner opening their own link to see what it looks like is the likeliest
  -- first use of this feature, and burning the link would mean the person it was for
  -- gets "this invitation has been used" with no way to tell why.
  IF EXISTS (SELECT 1 FROM org_members m WHERE m.org_id = v_inv.org_id AND m.user_id = v_uid) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'already_a_member', 'org_id', v_inv.org_id);
  END IF;

  -- ⚠ DO NOTHING, never DO UPDATE SET role. Belt and braces behind the check above: an
  -- existing member must never be demoted to the role a link carries, which for an owner
  -- would mean locking themselves out of their own business with one tap and no way back
  -- without a second owner.
  INSERT INTO org_members (org_id, user_id, role)
  VALUES (v_inv.org_id, v_uid, v_inv.role)
  ON CONFLICT (org_id, user_id) DO NOTHING;

  -- Do they already have a roster row here? Then there is nothing to create or link:
  -- staff_org_user_key would reject a second one anyway.
  SELECT st.id INTO v_existing FROM staff st
   WHERE st.org_id = v_inv.org_id AND st.user_id = v_uid AND st.deleted_at IS NULL;

  IF v_existing IS NOT NULL THEN
    v_staff := v_existing;
  ELSIF v_inv.staff_id IS NOT NULL THEN
    -- "Let this worker sign in": attach the login to the row that already holds their
    -- jobs, rather than creating a second one beside it.
    UPDATE staff st
       SET user_id = v_uid,
           email = coalesce(st.email, (SELECT u.email FROM auth.users u WHERE u.id = v_uid))
     WHERE st.id = v_inv.staff_id AND st.org_id = v_inv.org_id
       AND st.deleted_at IS NULL AND st.user_id IS NULL
    RETURNING st.id INTO v_staff;
  ELSE
    v_staff := public.apply_invite_staff(v_inv.org_id, v_uid, v_inv.staff_name, v_inv.staff_color);
  END IF;

  UPDATE org_invites SET accepted_at = now(), accepted_by = v_uid WHERE id = v_inv.id;

  RETURN jsonb_build_object('ok', true, 'org_id', v_inv.org_id,
                            'role', v_inv.role, 'staff_id', v_staff);
END $$;
REVOKE ALL ON FUNCTION public.claim_invite_token(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_invite_token(text) TO authenticated;

-- ── 40d. The list, now carrying its links ────────────────────────────────────────
-- DROP first: a RETURNS TABLE signature cannot be widened by CREATE OR REPLACE.
DROP FUNCTION IF EXISTS public.list_org_invites(uuid);
CREATE OR REPLACE FUNCTION public.list_org_invites(p_org uuid)
RETURNS TABLE(id uuid, email text, role text, staff_name text, created_at timestamptz,
              expires_at timestamptz, expired boolean, token text, staff_id uuid)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;
  RETURN QUERY
    SELECT i.id, i.email, i.role, i.staff_name, i.created_at, i.expires_at,
           (i.expires_at <= now()) AS expired, i.token, i.staff_id
      FROM org_invites i
     WHERE i.org_id = p_org AND i.accepted_at IS NULL
     ORDER BY i.created_at DESC;
END $$;
REVOKE ALL ON FUNCTION public.list_org_invites(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.list_org_invites(uuid) TO authenticated;

-- ═══════════════════════════════════════════════════════════════════════════════
-- §41. BACK TO THE PAGE YOU STARTED FROM
-- ═══════════════════════════════════════════════════════════════════════════════
-- Google's consent flow leaves our app and comes back to connect-google-callback, which
-- then has to redirect the browser on to a page of ours. It always sent everyone to
-- /bookings/settings, from the days when the organisation's own Gmail account was the only
-- thing that could be connected and an owner was the only person who could connect it.
--
-- Since §38 a WORKER connects their own calendar, from their own page, and Settings is an
-- admin page: adminGuard correctly threw them straight back off it, so a connection that
-- had in fact succeeded looked to them like it had gone wrong and dumped them somewhere
-- random. (Reported from the owner's own first run of it, 28 Nov.)
--
-- So the page to come back to travels with the flow, on the state row that already carries
-- the org, the user and the worker, for the same reason those live there: the callback must
-- read it from a row THIS app wrote, never from Google's query string.
--
-- ⚠ The allow-list of acceptable paths is in _shared/google-oauth.ts (safeReturnTo), not
-- here, and is applied twice — when connect-google-start stores the row and again when
-- connect-google-callback reads it. The callback 302s the browser to whatever this
-- resolves to, so a free-text path would turn it into an open redirect wearing Google's
-- consent screen as credibility. NULL is normal and means "use the default".
ALTER TABLE public.google_oauth_states
  ADD COLUMN IF NOT EXISTS return_to TEXT;


-- ═══ 44. A JOB SOMEBODY ELSE IS DOING ════════════════════════════════════════
-- Every status that makes a job REAL also reserves the worker: `blocking` is derived
-- from the status by slot_set_blocking, never set by hand. That is right for work the
-- team does, and wrong for work it sells and hands on. An outsourced shoot is a real
-- job — it has a client, a price, an invoice and a delivery the business owes — but
-- nobody on the roster is standing there, so the hours are not spent and the evening
-- is still free. Without a way to say so the only routes were a lie in one direction
-- or the other: leave it `pending`/`cancelled` (the diary and the invoice stop agreeing
-- that the job is on) or let it reserve time that is not reserved, which then refuses
-- the job the owner really is doing that night.
--
-- So: ONE flag on the booking, and `blocking` keeps being derived — from the status AND
-- from this. Nothing sets `blocking` by hand, which is what kept the overlap guarantee
-- honest in the first place.
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS outsourced BOOLEAN NOT NULL DEFAULT false;

-- ⚠ Mirrored in supabase/functions/_shared/booking-event.ts, which decides what the diary
-- shows. The rule there stays "a reserved slot must be visible"; the inverse is not
-- required, so an outsourced job KEEPS its event (the business still owes the delivery
-- and the owner still has to know it is happening) and says in its title that it is
-- somebody else's hours.
CREATE OR REPLACE FUNCTION public.slot_set_blocking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  IF NEW.work_item_id IS NOT NULL THEN
    NEW.blocking := true;
    RETURN NEW;
  END IF;
  SELECT (NOT outsourced
          AND (status IN ('hold','booked','in_progress','done')
               OR (status = 'pending' AND created_by = 'admin'))) INTO NEW.blocking
    FROM public.bookings WHERE id = NEW.booking_id;
  RETURN NEW;
END $f$;

CREATE OR REPLACE FUNCTION public.bookings_sync_slot_blocking() RETURNS TRIGGER
LANGUAGE plpgsql AS $f$
BEGIN
  UPDATE public.booking_slots
     SET blocking = (NOT NEW.outsourced
                     AND (NEW.status IN ('hold','booked','in_progress','done')
                          OR (NEW.status = 'pending' AND NEW.created_by = 'admin')))
   WHERE booking_id = NEW.id;
  RETURN NEW;
END $f$;

-- ⚠ `UPDATE OF status` was enough while status was the only input. Taking the flag back
-- off has to re-reserve the time, and turning it on has to free it, so the trigger has to
-- fire on it too — otherwise the flag would only ever take effect on the next status
-- change. Re-reserving can legitimately FAIL with 23P01 when that time has since been
-- sold: the edit is refused, which is the correct answer.
DROP TRIGGER IF EXISTS bookings_blocking_after ON public.bookings;
CREATE TRIGGER bookings_blocking_after AFTER UPDATE OF status, outsourced ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.bookings_sync_slot_blocking();

-- Public availability is computed from the booking's STATUS, not from `blocking`, so it
-- needs telling separately or a client would still be refused a slot nobody is working.
CREATE OR REPLACE FUNCTION public.get_busy_ranges(
  p_staff_id UUID, range_start TIMESTAMPTZ, range_end TIMESTAMPTZ
) RETURNS TABLE (start_at TIMESTAMPTZ, end_at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT s.start_at, s.end_at
    FROM booking_slots s
    LEFT JOIN bookings   b ON b.id = s.booking_id
    LEFT JOIN work_items w ON w.id = s.work_item_id
   WHERE s.staff_id = p_staff_id
     AND s.deleted_at IS NULL
     AND s.start_at < range_end AND s.end_at > range_start
     AND (
       (s.work_item_id IS NOT NULL AND s.blocking AND w.deleted_at IS NULL)
       OR (s.booking_id IS NOT NULL AND b.deleted_at IS NULL AND NOT b.outsourced
           AND ( b.status IN ('booked','in_progress','done')
                 OR (b.status = 'hold' AND b.hold_expires_at > now()) ))
     );
$$;
GRANT EXECUTE ON FUNCTION public.get_busy_ranges(UUID,TIMESTAMPTZ,TIMESTAMPTZ) TO anon, authenticated;
-- The view and the two write RPCs above carry `outsourced` too (§9 booking_summary,
-- §30 create_booking, §5 update_booking) — edited in place rather than restated here,
-- because a second definition of either is how two of them start to drift.


-- ═══════════════════════════════════════════════════════════════════════════
-- 45. A JOB TWO PEOPLE SHARE
-- ═══════════════════════════════════════════════════════════════════════════
-- Two of us film the same wedding and divide what is left after tax. Until now the
-- model could not say that at all: a booking has ONE worker, and every euro of it is
-- credited to whoever `invoices.staff_id` names. The owner's own books therefore gave
-- a shared job entirely to one person and the other person could not even see it.
--
-- Three things were missing, and only one of them is new storage:
--
--  1. BOTH PEOPLE'S TIME. Already possible: `booking_slots.staff_id` is the block's own
--     worker, not a copy of the booking's, and `booking_slots_no_overlap` is partitioned
--     by it. Two people filming 19:00–23:00 are two reservations in two partitions, not
--     a clash. All that was missing was a way to SAY which block is whose, so the write
--     RPCs now read `staff_id` off each block (defaulting to the booking's worker, which
--     is exactly what they did before).
--
--  2. WHO GETS WHAT. New: `booking_shares` (a percentage per person) and
--     `booking_deductions` (what comes off, and whose it is).
--
--  3. WHO MAY SEE IT. New: `bookings.share_detail`, chosen per job, modelled on
--     `calendar_detail` (§32) for the same reason — how much a second person may read
--     is a property of the JOB, not a global preference. One shoot is a true 50/50
--     partnership, the next is a day rate the other person has no business auditing.
--
-- ⚠ OPT-IN, AND SILENT UNTIL USED. No share rows means "not a shared job", and every
-- number in this file then behaves exactly as it did before §45 — provably, because the
-- split functions return ZERO ROWS for such a booking and every caller falls back to the
-- single worker it already used. Nothing changes for the 100-odd bookings already here.

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS share_detail TEXT NOT NULL DEFAULT 'own'
    CHECK (share_detail IN ('full','own','none'));

COMMENT ON COLUMN public.bookings.share_detail IS
  'How much of a shared job''s money the OTHER people on it may read: full = the whole '
  'breakdown (client total, every deduction, everyone''s share), own = their own share '
  'and their own deductions only, none = the time and the brief, no money at all. '
  'Admins always see everything. Defaults to ''own''.';

-- ── 45a. The split itself ──────────────────────────────────────────────────
-- `booking_shares` and `booking_deductions` are defined UP WITH THE OTHER TABLES, not
-- here: `booking_summary` (§9) reads them, and a table created after the view that reads
-- it cannot be built from this file in order. Everything else about them is below.

DROP TRIGGER IF EXISTS booking_shares_updated ON public.booking_shares;
CREATE TRIGGER booking_shares_updated BEFORE UPDATE ON public.booking_shares
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS booking_deductions_updated ON public.booking_deductions;
CREATE TRIGGER booking_deductions_updated BEFORE UPDATE ON public.booking_deductions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- RLS: ADMIN ONLY on the tables themselves, nothing to a worker.
-- A worker reads their split through `get_booking_split` instead, which is the only
-- place `share_detail` can be honoured — a table policy cannot redact a column, and
-- "she may see her own share but not his" is exactly a column-level answer.
ALTER TABLE public.booking_shares     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_deductions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS bsh_admin ON public.booking_shares;
CREATE POLICY bsh_admin ON public.booking_shares FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
DROP POLICY IF EXISTS bdd_admin ON public.booking_deductions;
CREATE POLICY bdd_admin ON public.booking_deductions FOR ALL
  USING (public.is_org_admin(org_id)) WITH CHECK (public.is_org_admin(org_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_shares     TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_deductions TO authenticated;
GRANT ALL ON public.booking_shares     TO service_role;
GRANT ALL ON public.booking_deductions TO service_role;

-- ── 45b. ONE definition of the division ────────────────────────────────────
-- Everything that reports a shared job's money goes through here: the booking page, the
-- dashboard's per-worker breakdown, the P&L. This file already carries the scar of four
-- divergent payment_status implementations (§15h); a split computed once on screen and
-- again in SQL would be the fifth.
--
-- Returns NO ROWS for a booking with no shares. That is the fallback signal every caller
-- uses to mean "credit the single worker, exactly as before".
--
-- p_base is passed IN rather than looked up, because the right base differs by caller:
-- the booking page wants the job's price, while the dashboard is attributing one
-- INVOICE and must divide that invoice's gross, not the booking's list price.
--
-- ROUNDING: shares are rounded to the cent and the remainder (at most a cent or two)
-- goes to the LARGEST share, ties broken by staff_id so it is deterministic. The parts
-- therefore always add back up to the pot, which matters more than whose cent it is.
-- The maths, over PLAIN ARRAYS and nothing else. Split out from the table-reading
-- wrapper below for one reason: the booking form has to show what a division comes to
-- BEFORE it is saved, and a preview computed in TypeScript would be a second definition
-- of what somebody is owed. `preview_booking_split` calls this with the unsaved numbers,
-- so the figure on the form and the figure in the dashboard are the same function.
--
-- p_shares:     [{staff_id, share_pct}, …]
-- p_deductions: [{amount|null, pct|null, staff_id|null}, …]   staff_id null = shared
CREATE OR REPLACE FUNCTION public.split_amounts(
  p_base numeric, p_shares jsonb, p_deductions jsonb)
RETURNS TABLE (staff_id uuid, share_pct numeric, pot_share numeric, personal numeric, take numeric)
LANGUAGE sql IMMUTABLE AS $$
  WITH ded AS (
    SELECT NULLIF(e->>'staff_id','')::uuid AS who,
           COALESCE(NULLIF(e->>'amount','')::numeric,
                    round(p_base * NULLIF(e->>'pct','')::numeric / 100, 2), 0) AS amt
      FROM jsonb_array_elements(COALESCE(p_deductions, '[]'::jsonb)) e
  ),
  pot AS (SELECT p_base - COALESCE((SELECT SUM(amt) FROM ded WHERE who IS NULL), 0) AS amt),
  rows AS (
    SELECT (e->>'staff_id')::uuid AS who,
           (e->>'share_pct')::numeric AS pct,
           round((SELECT amt FROM pot) * (e->>'share_pct')::numeric / 100, 2) AS pot_share,
           COALESCE((SELECT SUM(d.amt) FROM ded d WHERE d.who = (e->>'staff_id')::uuid), 0) AS personal,
           row_number() OVER (ORDER BY (e->>'share_pct')::numeric DESC, (e->>'staff_id')::uuid) AS rn
      FROM jsonb_array_elements(COALESCE(p_shares, '[]'::jsonb)) e
  )
  SELECT r.who, r.pct, r.pot_share + r.fix, r.personal, r.pot_share + r.fix - r.personal
    FROM (SELECT rows.*,
                 -- The rounding remainder (a cent or two) goes to the LARGEST share, ties
                 -- broken by staff_id so it is deterministic. The parts therefore always
                 -- add back up to the pot, which matters more than whose cent it is.
                 CASE WHEN rows.rn = 1
                      THEN (SELECT amt FROM pot) - (SELECT COALESCE(SUM(x.pot_share),0) FROM rows x)
                      ELSE 0 END AS fix
            FROM rows) r
   ORDER BY r.pct DESC, r.who;
$$;
-- Pure arithmetic on numbers the caller already holds: it reads no table and takes no
-- booking id, so there is nothing here for it to leak.
GRANT EXECUTE ON FUNCTION public.split_amounts(numeric, jsonb, jsonb) TO authenticated;

-- What a SAVED job's division comes to. Returns NO ROWS for a booking with no shares —
-- the fallback signal every caller uses to mean "credit the single worker, as before".
--
-- p_base is passed IN rather than looked up, because the right base differs by caller:
-- the booking page wants the job's price, while the dashboard is attributing one INVOICE
-- and must divide that invoice's gross, not the booking's list price.
CREATE OR REPLACE FUNCTION public.booking_split_rows(p_booking uuid, p_base numeric)
RETURNS TABLE (staff_id uuid, share_pct numeric, pot_share numeric, personal numeric, take numeric)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT * FROM public.split_amounts(
    p_base,
    COALESCE((SELECT jsonb_agg(jsonb_build_object('staff_id', sh.staff_id, 'share_pct', sh.share_pct))
                FROM booking_shares sh WHERE sh.booking_id = p_booking), '[]'::jsonb),
    COALESCE((SELECT jsonb_agg(jsonb_build_object('amount', d.amount, 'pct', d.pct, 'staff_id', d.staff_id))
                FROM booking_deductions d WHERE d.booking_id = p_booking), '[]'::jsonb));
$$;
-- INTERNAL. SECURITY DEFINER and takes a booking id, so granting it would let any signed-in
-- worker read any job's division and walk straight past share_detail. Its callers are
-- themselves SECURITY DEFINER and gated.
REVOKE ALL ON FUNCTION public.booking_split_rows(uuid, numeric) FROM PUBLIC;

-- The form's live preview, on numbers that are not saved yet. Same maths, same function,
-- so what the form promises and what the dashboard later reports cannot disagree.
CREATE OR REPLACE FUNCTION public.preview_booking_split(
  p_base numeric, p_shares jsonb, p_deductions jsonb)
RETURNS jsonb LANGUAGE sql IMMUTABLE AS $$
  SELECT jsonb_build_object(
    'base', p_base,
    'shared_deducted', COALESCE((
      SELECT SUM(COALESCE(NULLIF(e->>'amount','')::numeric,
                          round(p_base * NULLIF(e->>'pct','')::numeric / 100, 2), 0))
        FROM jsonb_array_elements(COALESCE(p_deductions,'[]'::jsonb)) e
       WHERE NULLIF(e->>'staff_id','') IS NULL), 0),
    'workers', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'staff_id', r.staff_id, 'share_pct', r.share_pct,
               'pot_share', r.pot_share, 'personal', r.personal, 'take', r.take)
               ORDER BY r.share_pct DESC)
        FROM public.split_amounts(p_base, p_shares, p_deductions) r), '[]'::jsonb));
$$;
GRANT EXECUTE ON FUNCTION public.preview_booking_split(numeric, jsonb, jsonb) TO authenticated;

-- The job's money, for the booking page: what an issued invoice actually says if there
-- is one, otherwise the agreed price. Both are shown as such (`base_source`) rather than
-- quietly swapped, because "€650 agreed" and "€650 invoiced" are different facts.
CREATE OR REPLACE FUNCTION public.booking_base(p_booking uuid)
RETURNS numeric LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(
    NULLIF((SELECT COALESCE(SUM(l.amount), 0)
              FROM invoices i
              JOIN invoice_lines l ON l.invoice_id = i.id AND l.deleted_at IS NULL
             WHERE i.booking_id = p_booking AND i.deleted_at IS NULL AND i.status = 'issued'), 0),
    (SELECT b.price_total FROM bookings b WHERE b.id = p_booking),
    0);
$$;
REVOKE ALL ON FUNCTION public.booking_base(uuid) FROM PUBLIC;

-- One worker's fraction of a booking, or NULL when the job is not shared.
-- NULL is load-bearing: it is how every caller tells "not a shared job" (credit the
-- single worker) apart from "shared, and this person's fraction is zero".
CREATE OR REPLACE FUNCTION public.booking_worker_weight(p_booking uuid, p_worker uuid)
RETURNS numeric LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE WHEN COUNT(*) = 0 OR public.booking_base(p_booking) = 0 THEN NULL
              ELSE COALESCE(SUM(r.take) FILTER (WHERE r.staff_id = p_worker), 0)
                   / public.booking_base(p_booking) END
    FROM public.booking_split_rows(p_booking, public.booking_base(p_booking)) r;
$$;
REVOKE ALL ON FUNCTION public.booking_worker_weight(uuid, uuid) FROM PUBLIC;

-- ── 45c. Reading a job's split ─────────────────────────────────────────────
-- The ONE place share_detail is enforced. An admin sees everything; a worker on the job
-- sees what the job says they may; anybody else is refused outright.
CREATE OR REPLACE FUNCTION public.get_booking_split(p_booking uuid)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_org uuid; v_lead uuid; v_detail text; v_admin boolean; v_me uuid;
  v_base numeric; v_src text; v_shared numeric; v_count int; v_money boolean;
BEGIN
  SELECT b.org_id, b.staff_id, b.share_detail INTO v_org, v_lead, v_detail
    FROM bookings b WHERE b.id = p_booking AND b.deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN NULL; END IF;

  v_admin := public.is_org_admin(v_org) OR public.is_platform_admin();
  v_me    := public.current_staff_id(v_org);
  IF NOT v_admin THEN
    IF v_me IS NULL OR NOT (v_me = v_lead OR EXISTS (
         SELECT 1 FROM booking_shares sh WHERE sh.booking_id = p_booking AND sh.staff_id = v_me)) THEN
      RAISE EXCEPTION 'forbidden' USING errcode = '42501';
    END IF;
  END IF;

  SELECT COUNT(*) INTO v_count FROM booking_shares sh WHERE sh.booking_id = p_booking;
  -- 'none' hides the money from the other people on the job but never from an admin.
  v_money := v_admin OR v_detail <> 'none';

  v_base := public.booking_base(p_booking);
  SELECT CASE WHEN EXISTS (SELECT 1 FROM invoices i
                            WHERE i.booking_id = p_booking AND i.deleted_at IS NULL
                              AND i.status = 'issued')
              THEN 'invoice' ELSE 'booking' END INTO v_src;
  SELECT COALESCE(SUM(COALESCE(d.amount, round(v_base * d.pct / 100, 2))), 0) INTO v_shared
    FROM booking_deductions d WHERE d.booking_id = p_booking AND d.staff_id IS NULL;

  RETURN jsonb_build_object(
    'booking_id', p_booking,
    'shared',     v_count > 0,
    'detail',     v_detail,
    'can_edit',   v_admin,
    'base',       CASE WHEN v_money THEN v_base END,
    'base_source', CASE WHEN v_money THEN v_src END,
    'shared_deducted', CASE WHEN v_money THEN v_shared END,
    'pot',        CASE WHEN v_money THEN v_base - v_shared END,
    'deductions', CASE WHEN NOT v_money THEN '[]'::jsonb ELSE COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'id', d.id, 'label', d.label, 'amount', d.amount, 'pct', d.pct,
               'resolved', COALESCE(d.amount, round(v_base * d.pct / 100, 2)),
               'staff_id', d.staff_id, 'staff_name', st.name,
               'scope', CASE WHEN d.staff_id IS NULL THEN 'shared' ELSE 'personal' END)
               ORDER BY d.position, d.created_at)
        FROM booking_deductions d
        LEFT JOIN staff st ON st.id = d.staff_id
       WHERE d.booking_id = p_booking
         -- 'own': their own personal deductions and the shared ones that reduced the pot
         -- they are paid from. Never another person's private line.
         AND (v_admin OR v_detail = 'full'
              OR d.staff_id IS NULL OR d.staff_id = v_me)), '[]'::jsonb) END,
    'workers', CASE WHEN NOT v_money THEN '[]'::jsonb ELSE COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'staff_id', r.staff_id, 'staff_name', st.name,
               'share_pct', r.share_pct, 'pot_share', r.pot_share,
               'personal', r.personal, 'take', r.take,
               'is_lead', r.staff_id = v_lead)
               ORDER BY r.share_pct DESC)
        FROM public.booking_split_rows(p_booking, v_base) r
        LEFT JOIN staff st ON st.id = r.staff_id
       WHERE v_admin OR v_detail = 'full' OR r.staff_id = v_me), '[]'::jsonb) END);
END $$;
REVOKE ALL ON FUNCTION public.get_booking_split(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_booking_split(uuid) TO authenticated;

-- ── 45d. Writing a job's split ─────────────────────────────────────────────
-- Admin only, and atomic: the shares and the deductions are one arrangement, and a
-- half-applied one would divide money by numbers nobody agreed to.
--
-- p_shares: [{staff_id, share_pct}, …]  — empty array ⇒ the job stops being shared
-- p_deductions: [{label, amount|pct, staff_id|null}, …]
-- p_detail: 'full' | 'own' | 'none' | null (leave as it is)
CREATE OR REPLACE FUNCTION public.save_booking_split(
  p_booking uuid, p_shares jsonb, p_deductions jsonb DEFAULT '[]'::jsonb,
  p_detail text DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_org uuid; v_sum numeric; v_n int; v_e jsonb;
BEGIN
  SELECT b.org_id INTO v_org FROM bookings b WHERE b.id = p_booking AND b.deleted_at IS NULL;
  IF v_org IS NULL THEN RETURN jsonb_build_object('ok', false, 'error', 'not_found'); END IF;
  IF NOT (public.is_org_admin(v_org) OR public.is_platform_admin()) THEN
    RETURN jsonb_build_object('ok', false, 'error', 'forbidden');
  END IF;

  p_shares     := COALESCE(p_shares, '[]'::jsonb);
  p_deductions := COALESCE(p_deductions, '[]'::jsonb);
  v_n := jsonb_array_length(p_shares);

  IF v_n > 0 THEN
    -- Everyone named must be on THIS org's roster. Without this an admin could divide a
    -- job with somebody else's worker and credit another tenant's books.
    IF EXISTS (
      SELECT 1 FROM jsonb_array_elements(p_shares) e
       WHERE NOT EXISTS (SELECT 1 FROM staff s
                          WHERE s.id = (e->>'staff_id')::uuid AND s.org_id = v_org
                            AND s.deleted_at IS NULL)) THEN
      RETURN jsonb_build_object('ok', false, 'error', 'unknown_worker');
    END IF;
    -- Exactly 100. A split that does not add up is not a rounding question, it is money
    -- going nowhere, and it would be found months later in the dashboard.
    SELECT COALESCE(SUM((e->>'share_pct')::numeric), 0) INTO v_sum
      FROM jsonb_array_elements(p_shares) e;
    IF round(v_sum, 2) <> 100 THEN
      RETURN jsonb_build_object('ok', false, 'error', 'shares_must_total_100',
                                'total', round(v_sum, 2));
    END IF;
  END IF;

  -- Every deduction must name an amount or a rate, and a personal one must name
  -- somebody who is actually in the split: a deduction against a person who takes no
  -- share has nothing to come off.
  FOR v_e IN SELECT e FROM jsonb_array_elements(p_deductions) e LOOP
    IF num_nonnulls(NULLIF(v_e->>'amount','')::numeric, NULLIF(v_e->>'pct','')::numeric) <> 1 THEN
      RETURN jsonb_build_object('ok', false, 'error', 'deduction_needs_amount_or_pct',
                                'label', v_e->>'label');
    END IF;
    IF NULLIF(v_e->>'staff_id','') IS NOT NULL
       AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(p_shares) s
                        WHERE s->>'staff_id' = v_e->>'staff_id') THEN
      RETURN jsonb_build_object('ok', false, 'error', 'deduction_worker_not_in_split',
                                'label', v_e->>'label');
    END IF;
  END LOOP;

  DELETE FROM booking_deductions WHERE booking_id = p_booking;
  DELETE FROM booking_shares     WHERE booking_id = p_booking;

  IF v_n > 0 THEN
    INSERT INTO booking_shares (org_id, booking_id, staff_id, share_pct)
    SELECT v_org, p_booking, (e->>'staff_id')::uuid, (e->>'share_pct')::numeric
      FROM jsonb_array_elements(p_shares) e;

    INSERT INTO booking_deductions (org_id, booking_id, label, amount, pct, staff_id, position)
    SELECT v_org, p_booking, btrim(e->>'label'),
           NULLIF(e->>'amount','')::numeric, NULLIF(e->>'pct','')::numeric,
           NULLIF(e->>'staff_id','')::uuid, (i - 1)
      FROM jsonb_array_elements(p_deductions) WITH ORDINALITY AS t(e, i);
  END IF;

  IF p_detail IS NOT NULL THEN
    UPDATE bookings SET share_detail = p_detail WHERE id = p_booking;
  END IF;

  RETURN jsonb_build_object('ok', true, 'split', public.get_booking_split(p_booking));
END $$;
REVOKE ALL ON FUNCTION public.save_booking_split(uuid, jsonb, jsonb, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.save_booking_split(uuid, jsonb, jsonb, text) TO authenticated;

-- ── 45e. The other person can now SEE the job ──────────────────────────────
-- `bk_staff_r` let a worker read a booking only when they WERE its worker. On a shared
-- job led by somebody else that returned nothing: not on their jobs list, not on their
-- calendar, not on the booking they are about to go and film.
-- "Am I on this job?", and nothing else.
--
-- SECURITY DEFINER because it is read from a POLICY. `booking_shares` is admin-only, so
-- a plain EXISTS against it inside the policy is evaluated under the reader's own RLS,
-- finds no rows, and the policy can never be true — the worker it exists for is the one
-- person it would always refuse. Answering one boolean about the caller's own membership
-- leaks nothing the caller does not already know.
CREATE OR REPLACE FUNCTION public.shares_booking(p_booking uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM booking_shares sh
      JOIN bookings b ON b.id = sh.booking_id
     WHERE sh.booking_id = p_booking
       AND sh.staff_id = public.current_staff_id(b.org_id));
$$;
REVOKE ALL ON FUNCTION public.shares_booking(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.shares_booking(uuid) TO authenticated;

DROP POLICY IF EXISTS bk_staff_r ON public.bookings;
CREATE POLICY bk_staff_r ON public.bookings FOR SELECT
  USING (staff_id = public.current_staff_id(org_id)
         OR public.shares_booking(bookings.id));

-- booking_slots had NO staff policy at all, only `bs_admin` — so a worker could not read
-- even their OWN blocks and the Calendar page was empty for anyone but an admin. Their
-- own blocks, and nobody else's: the grid is coloured by worker and a second person's
-- hours are not theirs to read.
DROP POLICY IF EXISTS bs_staff_r ON public.booking_slots;
CREATE POLICY bs_staff_r ON public.booking_slots FOR SELECT
  USING (staff_id = public.current_staff_id(org_id));


-- ── 45f. The dashboard divides a shared job ────────────────────────────────
-- Two shapes do all the work here, and both are built so that NOTHING moves for a job
-- nobody shares:
--
--   w_all  — one row per invoice per person who earns from it. An unshared invoice
--            yields exactly one row (`solo`), its own worker, the whole gross: which is
--            what this function has always assumed without having to say so.
--   factor — that worker's fraction of one invoice, used by every scalar aggregate.
--            p_staff IS NULL → 1 (identical to before). Not shared → 1 or 0 on
--            i.staff_id, which IS the old `WHERE i.staff_id = p_staff` filter.
--
-- So the worker switcher in the sidebar now shows Posveda her half of a job John leads,
-- instead of nothing, and the totals still add up to the org's.
CREATE OR REPLACE FUNCTION public.get_earnings(
  p_org   uuid,
  p_from  date DEFAULT NULL,
  p_to    date DEFAULT NULL,
  p_staff uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_tz text; v_result jsonb;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  SELECT timezone INTO v_tz FROM organizations WHERE id = p_org;
  v_tz := COALESCE(v_tz, 'UTC');

  WITH inv_all AS (
    -- Deliberately NOT filtered by worker any more: the division happens below, and a
    -- shared invoice has to be visible here to be divided at all.
    SELECT i.id, i.booking_id, i.staff_id, i.service_date, i.amount_expenses,
           COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                      WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0) AS gross,
           COALESCE((SELECT SUM(p.amount) FROM payments p
                      WHERE p.invoice_id = i.id
                        AND p.status = 'completed' AND p.deleted_at IS NULL), 0) AS paid
      FROM invoices i
     WHERE i.org_id = p_org
       AND i.deleted_at IS NULL
       AND i.status = 'issued'
       AND (p_from  IS NULL OR i.service_date >= p_from)
       AND (p_to    IS NULL OR i.service_date <= p_to)
  ),
  w_all AS (
    SELECT a.id AS invoice_id, a.staff_id AS wid, a.gross AS amt, 0::numeric AS ded, true AS solo
      FROM inv_all a
     WHERE NOT EXISTS (SELECT 1 FROM public.booking_split_rows(a.booking_id, a.gross) r)
    UNION ALL
    SELECT a.id, r.staff_id, r.take, r.personal, false
      FROM inv_all a
      CROSS JOIN LATERAL public.booking_split_rows(a.booking_id, a.gross) r
  ),
  w_tot AS (SELECT invoice_id, SUM(amt) AS total FROM w_all GROUP BY invoice_id),
  inv AS (
    SELECT a.*,
           CASE
             WHEN p_staff IS NULL THEN 1::numeric
             -- A zero-gross invoice cannot be divided by its own total; fall back to the
             -- old all-or-nothing test so its presence in the count does not change.
             WHEN a.gross = 0 THEN CASE WHEN a.staff_id = p_staff THEN 1 ELSE 0 END
             ELSE COALESCE((SELECT SUM(w.amt) FROM w_all w
                             WHERE w.invoice_id = a.id AND w.wid = p_staff), 0) / a.gross
           END AS factor
      FROM inv_all a
  ),
  inv_f AS (SELECT * FROM inv WHERE factor <> 0),
  pay_all AS (
    SELECT p.amount,
           ((COALESCE(p.paid_at, p.created_at) AT TIME ZONE v_tz))::date AS cash_date,
           p.invoice_id
      FROM payments p
      JOIN inv_all a ON a.id = p.invoice_id
     WHERE p.status = 'completed'
       AND p.deleted_at IS NULL
  ),
  pay_scoped AS (
    SELECT * FROM pay_all
     WHERE (p_from IS NULL OR cash_date >= p_from)
       AND (p_to   IS NULL OR cash_date <= p_to)
  ),
  -- Money that ARRIVED, divided the same way the work was. A payment settles an invoice,
  -- so it is split in the same proportion as that invoice's shares rather than being
  -- credited whole to whoever the invoice names.
  cash_w AS (
    SELECT w.wid, SUM(ps.amount * CASE WHEN t.total <> 0 THEN w.amt / t.total
                                       WHEN w.solo THEN 1 ELSE 0 END) AS cash
      FROM pay_scoped ps
      JOIN w_all w ON w.invoice_id = ps.invoice_id
      JOIN w_tot t ON t.invoice_id = ps.invoice_id
     GROUP BY w.wid
  )
  SELECT jsonb_build_object(
    'totals', jsonb_build_object(
      'work_done_gross', COALESCE((SELECT SUM(gross * factor) FROM inv_f), 0),
      'work_done_net',   COALESCE((SELECT SUM((gross - COALESCE(amount_expenses,0)) * factor) FROM inv_f), 0),
      'cash',            COALESCE((SELECT SUM(ps.amount * f.factor)
                                     FROM pay_scoped ps JOIN inv f ON f.id = ps.invoice_id), 0),
      -- Floored PER INVOICE: one client's overpayment must never cancel out another's debt.
      'outstanding',     COALESCE((SELECT SUM(GREATEST(0, gross - paid) * factor) FROM inv_f), 0),
      'invoices',        (SELECT count(*) FROM inv_f)
    ),
    'work_done_by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('month', m, 'amount', amt) ORDER BY m)
        FROM (SELECT to_char(date_trunc('month', service_date), 'YYYY-MM') AS m,
                     SUM(gross * factor) AS amt
                FROM inv_f WHERE service_date IS NOT NULL GROUP BY 1) t), '[]'::jsonb),
    'cash_by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('month', m, 'amount', amt) ORDER BY m)
        FROM (SELECT to_char(date_trunc('month', ps.cash_date), 'YYYY-MM') AS m,
                     SUM(ps.amount * f.factor) AS amt
                FROM pay_scoped ps JOIN inv f ON f.id = ps.invoice_id GROUP BY 1) t), '[]'::jsonb),
    -- Grouped by LINE, never by invoice. Lines with no service land in a single
    -- "unattributed" bucket (service_id null) rather than being hidden.
    'by_service', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'service_id', sid, 'service_name', sname, 'amount', amt) ORDER BY amt DESC)
        FROM (SELECT l.service_id AS sid, s.name AS sname, SUM(l.amount * f.factor) AS amt
                FROM invoice_lines l
                JOIN inv_f f ON f.id = l.invoice_id
                LEFT JOIN services s ON s.id = l.service_id
               WHERE l.deleted_at IS NULL
               GROUP BY l.service_id, s.name) t), '[]'::jsonb),
    -- `gross` here is what that person EARNED from the job: their take on a shared one,
    -- the whole invoice on every other. The column keeps its name so the dashboard that
    -- reads it does not have to care which kind it is looking at.
    --
    -- ⚠ These rows sum to the org total MINUS every deduction, because a deduction is
    -- money neither person keeps. `deducted` is returned so the gap can be shown rather
    -- than looking like a rounding fault. This is exactly how `amount_expenses` already
    -- behaves between work_done_gross and work_done_net.
    'by_worker', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'staff_id', wid, 'staff_name', wname, 'gross', wgross,
               'cash', wcash, 'deducted', wded) ORDER BY wgross DESC)
        FROM (SELECT w.wid, st.name AS wname, SUM(w.amt) AS wgross, SUM(w.ded) AS wded,
                     COALESCE((SELECT c.cash FROM cash_w c WHERE c.wid IS NOT DISTINCT FROM w.wid), 0) AS wcash
                FROM w_all w
                LEFT JOIN staff st ON st.id = w.wid
               WHERE p_staff IS NULL OR w.wid = p_staff
               GROUP BY w.wid, st.name) t), '[]'::jsonb)
  ) INTO v_result;

  RETURN v_result;
END $$;
REVOKE ALL ON FUNCTION public.get_earnings(uuid, date, date, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_earnings(uuid, date, date, uuid) TO authenticated;

-- ── 45g. The P&L divides one too ───────────────────────────────────────────
-- Same `factor` idea, one level up: get_profit works on BOOKINGS (its costs come from
-- the expenses ledger, which has no invoice), so the weight is read from the booking.
-- A worker-scoped P&L therefore shows their share of a shared job's income AND their
-- share of what it cost, instead of all of it or none of it.
CREATE OR REPLACE FUNCTION public.get_profit(
  p_org   uuid,
  p_from  date DEFAULT NULL,
  p_to    date DEFAULT NULL,
  p_staff uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE v_result jsonb;
BEGIN
  IF NOT (public.is_org_admin(p_org) OR public.is_platform_admin()) THEN
    RAISE EXCEPTION 'forbidden' USING errcode = '42501';
  END IF;

  WITH inc0 AS (
    SELECT i.id, i.service_date AS d, b.client_id,
           COALESCE((SELECT SUM(l.amount) FROM invoice_lines l
                      WHERE l.invoice_id = i.id AND l.deleted_at IS NULL), 0) AS amount,
           CASE WHEN p_staff IS NULL THEN 1::numeric
                ELSE COALESCE(public.booking_worker_weight(i.booking_id, p_staff),
                              CASE WHEN i.staff_id = p_staff THEN 1 ELSE 0 END)
           END AS factor
      FROM invoices i
      LEFT JOIN bookings b ON b.id = i.booking_id
     WHERE i.org_id = p_org AND i.deleted_at IS NULL AND i.status = 'issued'
       AND (p_from IS NULL OR i.service_date >= p_from)
       AND (p_to   IS NULL OR i.service_date <= p_to)
  ),
  inc AS (SELECT id, d, client_id, amount * factor AS amount FROM inc0 WHERE factor <> 0),
  exp0 AS (
    -- A standalone expense has no booking and therefore no client: it lands in the
    -- Unattributed bucket rather than being dropped, because an overhead is still money
    -- that left the business.
    SELECT e.id, e.spent_on AS d, e.category, e.amount, e.billable, e.invoice_id, b.client_id,
           -- Worker scope: their share of the costs on their jobs. Overheads (no booking)
           -- fall out here, which is the whole point.
           CASE WHEN p_staff IS NULL THEN 1::numeric
                ELSE COALESCE(public.booking_worker_weight(e.booking_id, p_staff),
                              CASE WHEN b.staff_id = p_staff THEN 1 ELSE 0 END)
           END AS factor
      FROM expenses e
      LEFT JOIN bookings b ON b.id = e.booking_id
     WHERE e.org_id = p_org AND e.deleted_at IS NULL
       AND (p_from IS NULL OR e.spent_on >= p_from)
       AND (p_to   IS NULL OR e.spent_on <= p_to)
  ),
  exp AS (SELECT id, d, category, amount * factor AS amount, billable, invoice_id, client_id
            FROM exp0 WHERE factor <> 0),
  months AS (
    SELECT m, SUM(i_amt) AS income, SUM(e_amt) AS expenses
      FROM (
        SELECT to_char(date_trunc('month', d),'YYYY-MM') AS m, amount AS i_amt, 0::numeric AS e_amt
          FROM inc WHERE d IS NOT NULL
        UNION ALL
        SELECT to_char(date_trunc('month', d),'YYYY-MM'), 0::numeric, amount FROM exp
      ) u
     GROUP BY m
  )
  SELECT jsonb_build_object(
    -- 'org' → the total is Profit. 'worker' → it is Contribution, overheads excluded.
    'scope', CASE WHEN p_staff IS NULL THEN 'org' ELSE 'worker' END,
    'totals', jsonb_build_object(
      'income',   COALESCE((SELECT SUM(amount) FROM inc), 0),
      'expenses', COALESCE((SELECT SUM(amount) FROM exp), 0),
      'profit',   COALESCE((SELECT SUM(amount) FROM inc), 0) - COALESCE((SELECT SUM(amount) FROM exp), 0),
      -- Costs ACTUALLY charged to a client, keyed on invoice_id rather than the billable
      -- flag: a cost can be marked billable and still not be charged, because its invoice
      -- was already issued and could not be changed. Those are genuinely absorbed, and
      -- counting them here would claim income that was never billed.
      -- A charged cost is already inside `income` as an invoice line, so it is REPORTED
      -- separately and never subtracted twice.
      'billable_expenses', COALESCE((SELECT SUM(amount) FROM exp WHERE invoice_id IS NOT NULL), 0)
    ),
    'by_month', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'month', m, 'income', income, 'expenses', expenses, 'profit', income - expenses
             ) ORDER BY m) FROM months), '[]'::jsonb),
    'by_category', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('category', category, 'amount', amt) ORDER BY amt DESC)
        FROM (SELECT category, SUM(amount) AS amt FROM exp GROUP BY category) t), '[]'::jsonb),
    'by_client', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'client_id', cid, 'client_name', cname,
               'income', cinc, 'expenses', cexp, 'profit', cinc - cexp
             ) ORDER BY (cinc - cexp) DESC)
        FROM (
          SELECT k.cid, COALESCE(c.name, 'Unattributed') AS cname,
                 COALESCE((SELECT SUM(amount) FROM inc WHERE inc.client_id IS NOT DISTINCT FROM k.cid), 0) AS cinc,
                 COALESCE((SELECT SUM(amount) FROM exp WHERE exp.client_id IS NOT DISTINCT FROM k.cid), 0) AS cexp
            FROM (SELECT client_id AS cid FROM inc UNION SELECT client_id FROM exp) k
            LEFT JOIN clients c ON c.id = k.cid
        ) t), '[]'::jsonb)
  ) INTO v_result;

  RETURN v_result;
END $$;
REVOKE ALL ON FUNCTION public.get_profit(uuid, date, date, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_profit(uuid, date, date, uuid) TO authenticated;
