-- ============================================================
-- Venture Map — Supabase Schema (idempotent — safe to re-run)
-- Run this entire file in: Supabase Dashboard → SQL Editor → Run
-- ============================================================


-- ── Tables ───────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL,
  display_name    TEXT,
  photo_url       TEXT,
  role            TEXT DEFAULT 'explorer' CHECK (role IN ('explorer', 'admin', 'guide')),
  level           INTEGER DEFAULT 1 CHECK (level BETWEEN 1 AND 6),
  xp              INTEGER NOT NULL DEFAULT 0,
  saved_locations TEXT[] DEFAULT '{}',
  receive_updates BOOLEAN DEFAULT TRUE,
  feature_access  JSONB DEFAULT '{"groups": true}',
  referral_code   TEXT UNIQUE,
  referred_by     UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.users ALTER COLUMN receive_updates SET DEFAULT TRUE;

-- groups.leader_* profile columns removed — JOIN user_profiles view instead
CREATE TABLE IF NOT EXISTS public.groups (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  spot_slug       TEXT,
  spot_title      TEXT,
  spot_lat        DOUBLE PRECISION,
  spot_lon        DOUBLE PRECISION,
  date            TIMESTAMPTZ NOT NULL,
  time            TEXT NOT NULL,
  description     TEXT,
  difficulty      TEXT CHECK (difficulty IN ('easy', 'moderate', 'hard')),
  max_members     INTEGER,
  price_eur       DECIMAL(8,2),
  status          TEXT DEFAULT 'open' CHECK (status IN ('open','full','exploring','cancelled','completed')),
  leader_id       UUID REFERENCES public.users(id),
  member_count    INTEGER DEFAULT 0,
  member_previews JSONB DEFAULT '[]',
  meeting_point   JSONB,
  pinned_message  JSONB,
  completed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- group_members profile columns removed — JOIN user_profiles view instead
CREATE TABLE IF NOT EXISTS public.group_members (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id      UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  uid           UUID REFERENCES public.users(id),
  role          TEXT DEFAULT 'member' CHECK (role IN ('leader','member')),
  joined_at     TIMESTAMPTZ DEFAULT NOW(),
  last_active   TIMESTAMPTZ DEFAULT NOW(),
  muted_until   TIMESTAMPTZ,
  contact_phone TEXT,
  UNIQUE(group_id, uid)
);

-- group_messages profile columns are kept as snapshots (high-frequency realtime)
CREATE TABLE IF NOT EXISTS public.group_messages (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id     UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  uid          UUID REFERENCES public.users(id),
  display_name TEXT,
  photo_url    TEXT,
  text         TEXT NOT NULL,
  is_system    BOOLEAN DEFAULT FALSE,
  level        INTEGER,
  is_admin     BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.xp_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  action      TEXT NOT NULL,
  ref_id      TEXT,
  xp_gained   INTEGER NOT NULL,
  earned_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ── Existing-DB column migration ─────────────────────────────
-- Adds new columns; drops denormalized leader/member profile columns
-- that are now served by the user_profiles JOIN view.
-- Safe to re-run — all statements are IF EXISTS / IF NOT EXISTS.

-- users: new XP/referral columns
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS xp            INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS referral_code TEXT    UNIQUE;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS referred_by   UUID    REFERENCES public.users(id) ON DELETE SET NULL;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone         TEXT    NULL;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone         TEXT    NULL;

-- users: extend role to include 'guide'
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE public.users ADD CONSTRAINT users_role_check CHECK (role IN ('explorer', 'admin', 'guide'));

-- groups: guide tour pricing
ALTER TABLE public.groups ADD COLUMN IF NOT EXISTS price_eur DECIMAL(8,2) NULL;

-- groups: drop denormalized leader profile columns
ALTER TABLE public.groups DROP COLUMN IF EXISTS leader_name;
ALTER TABLE public.groups DROP COLUMN IF EXISTS leader_photo;
ALTER TABLE public.groups DROP COLUMN IF EXISTS leader_is_admin;
ALTER TABLE public.groups DROP COLUMN IF EXISTS leader_level;

-- group_members: drop denormalized member profile columns
ALTER TABLE public.group_members DROP COLUMN IF EXISTS display_name;
ALTER TABLE public.group_members DROP COLUMN IF EXISTS photo_url;

-- group_members: contact info for paid tour members
ALTER TABLE public.group_members ADD COLUMN IF NOT EXISTS contact_phone TEXT NULL;

-- groups: extend status to include 'archived' (soft-delete for admin cleanup)
ALTER TABLE public.groups DROP CONSTRAINT IF EXISTS groups_status_check;
ALTER TABLE public.groups ADD CONSTRAINT groups_status_check
  CHECK (status IN ('open','full','exploring','cancelled','completed','archived'));


-- ── Indexes ──────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_groups_date         ON public.groups (date ASC);
CREATE INDEX IF NOT EXISTS idx_groups_status       ON public.groups (status);
CREATE INDEX IF NOT EXISTS idx_groups_leader       ON public.groups (leader_id);
CREATE INDEX IF NOT EXISTS idx_members_group_id    ON public.group_members (group_id);
CREATE INDEX IF NOT EXISTS idx_members_uid         ON public.group_members (uid);
CREATE INDEX IF NOT EXISTS idx_messages_group_date ON public.group_messages (group_id, created_at DESC);
CREATE INDEX IF NOT EXISTS xp_events_daily
  ON public.xp_events (user_id, action, earned_at);


-- ── user_profiles view (public-safe subset of users) ─────────
-- Owned by postgres (superuser) so it bypasses users RLS.
-- Exposes only non-sensitive fields needed for JOINs.
-- Lets group/member queries JOIN live profile data without
-- exposing email, saved_locations, feature_access, etc.

CREATE OR REPLACE VIEW public.user_profiles AS
  SELECT id, display_name, photo_url, level, role FROM public.users;


-- ── Auto-create user profile on first sign-in ────────────────

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, display_name, photo_url, receive_updates, feature_access)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url',
    TRUE,
    '{"groups": true}'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ── Trigger: auto-generate referral_code on INSERT ───────────

CREATE OR REPLACE FUNCTION public.set_referral_code()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.referral_code := UPPER(SUBSTR(MD5(NEW.id::text), 1, 8));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_set_referral_code ON public.users;
CREATE TRIGGER trg_set_referral_code
  BEFORE INSERT ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_referral_code();

-- Backfill referral codes for existing users (safe — skips rows that already have one)
UPDATE public.users SET referral_code = UPPER(SUBSTR(MD5(id::text), 1, 8))
WHERE referral_code IS NULL;


-- ── RPC: join_group ──────────────────────────────────────────
-- Server looks up the caller's profile from users directly —
-- no client-supplied name/photo, preventing spoofing.

CREATE OR REPLACE FUNCTION public.join_group(p_group_id UUID, p_phone TEXT DEFAULT NULL)
RETURNS VOID AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_name  TEXT;
  v_photo TEXT;
  v_group public.groups%ROWTYPE;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'unauthenticated'; END IF;

  SELECT display_name, photo_url INTO v_name, v_photo
  FROM public.users WHERE id = v_uid;

  SELECT * INTO v_group FROM public.groups WHERE id = p_group_id FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'group_not_found';
  END IF;

  IF v_group.status IN ('cancelled', 'completed', 'exploring') THEN
    RAISE EXCEPTION 'group_not_accepting';
  END IF;

  IF v_group.max_members IS NOT NULL AND v_group.member_count >= v_group.max_members THEN
    RAISE EXCEPTION 'group_full';
  END IF;

  INSERT INTO public.group_members (group_id, uid, contact_phone)
  VALUES (p_group_id, v_uid, p_phone)
  ON CONFLICT (group_id, uid) DO NOTHING;

  UPDATE public.groups
  SET member_count    = member_count + 1,
      member_previews = CASE
        WHEN jsonb_array_length(member_previews) < 5
        THEN member_previews || jsonb_build_object(
          'uid', v_uid::text, 'displayName', v_name, 'photoURL', v_photo
        )
        ELSE member_previews
      END,
      status          = CASE
        WHEN max_members IS NOT NULL AND member_count + 1 >= max_members THEN 'full'
        ELSE status
      END,
      updated_at      = NOW()
  WHERE id = p_group_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- ── RPC: leave_group ─────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.leave_group(
  p_group_id UUID,
  p_uid      UUID
) RETURNS VOID AS $$
DECLARE
  v_new_count INTEGER;
BEGIN
  DELETE FROM public.group_members
  WHERE group_id = p_group_id AND uid = p_uid;

  UPDATE public.groups
  SET member_count    = GREATEST(member_count - 1, 0),
      member_previews = (
        SELECT COALESCE(jsonb_agg(elem ORDER BY ordinality), '[]'::jsonb)
        FROM jsonb_array_elements(member_previews) WITH ORDINALITY AS t(elem, ordinality)
        WHERE elem->>'uid' != p_uid::text
      ),
      status          = CASE WHEN status = 'full' THEN 'open' ELSE status END,
      updated_at      = NOW()
  WHERE id = p_group_id
  RETURNING member_count INTO v_new_count;

  IF v_new_count = 0 THEN
    DELETE FROM public.groups WHERE id = p_group_id;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- ── Admin helper ─────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;


-- ── Row Level Security ────────────────────────────────────────

ALTER TABLE public.users          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_events      ENABLE ROW LEVEL SECURITY;

-- Users (restricted — use user_profiles view for public profile reads)
DROP POLICY IF EXISTS "users: read own or admin reads all" ON public.users;
CREATE POLICY "users: read own or admin reads all"
  ON public.users FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "users: insert own" ON public.users;
CREATE POLICY "users: insert own"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "users: update own" ON public.users;
CREATE POLICY "users: update own"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Groups
DROP POLICY IF EXISTS "groups: public read" ON public.groups;
CREATE POLICY "groups: public read"
  ON public.groups FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "groups: authenticated can create" ON public.groups;
CREATE POLICY "groups: authenticated can create"
  ON public.groups FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "groups: leader or admin can update" ON public.groups;
CREATE POLICY "groups: leader or admin can update"
  ON public.groups FOR UPDATE
  USING (auth.uid() = leader_id OR public.is_admin());

-- Group members
DROP POLICY IF EXISTS "members: public read" ON public.group_members;
CREATE POLICY "members: public read"
  ON public.group_members FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "members: own or admin can write" ON public.group_members;
CREATE POLICY "members: own or admin can write"
  ON public.group_members FOR ALL
  USING (auth.uid() = uid OR public.is_admin());

-- Group messages
DROP POLICY IF EXISTS "messages: authenticated read" ON public.group_messages;
CREATE POLICY "messages: authenticated read"
  ON public.group_messages FOR SELECT
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "messages: insert own" ON public.group_messages;
CREATE POLICY "messages: insert own"
  ON public.group_messages FOR INSERT
  WITH CHECK (auth.uid() = uid);

DROP POLICY IF EXISTS "messages: delete own or admin" ON public.group_messages;
CREATE POLICY "messages: delete own or admin"
  ON public.group_messages FOR DELETE
  USING (auth.uid() = uid OR public.is_admin());


-- ── Grants ────────────────────────────────────────────────────

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT               ON public.users          TO anon;
GRANT SELECT                 ON public.users        TO authenticated;  -- INSERT/UPDATE are column grants (Community section)

GRANT SELECT               ON public.user_profiles  TO anon, authenticated;

GRANT SELECT               ON public.groups         TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.groups TO authenticated;

GRANT SELECT               ON public.group_members  TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.group_members TO authenticated;

GRANT SELECT               ON public.group_messages TO anon;
GRANT SELECT, INSERT, DELETE ON public.group_messages TO authenticated;

GRANT SELECT               ON public.xp_events      TO authenticated;

GRANT EXECUTE ON FUNCTION public.is_admin()                TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.join_group(UUID, TEXT)    TO authenticated;
GRANT EXECUTE ON FUNCTION public.leave_group(UUID, UUID)   TO authenticated;


-- ── Table: user_interaction_stats ────────────────────────────

CREATE TABLE IF NOT EXISTS public.user_interaction_stats (
  user_id           UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  entity_type       TEXT        NOT NULL CHECK (entity_type IN ('location', 'provider')),
  entity_id         TEXT        NOT NULL,
  view_count        INTEGER     NOT NULL DEFAULT 0,
  save_count        INTEGER     NOT NULL DEFAULT 0,
  share_count       INTEGER     NOT NULL DEFAULT 0,
  book_now_count    INTEGER     NOT NULL DEFAULT 0,
  coupon_copy_count INTEGER     NOT NULL DEFAULT 0,
  first_viewed_at   TIMESTAMPTZ,
  last_viewed_at    TIMESTAMPTZ,
  last_saved_at     TIMESTAMPTZ,
  last_shared_at    TIMESTAMPTZ,
  last_booked_at    TIMESTAMPTZ,
  PRIMARY KEY (user_id, entity_type, entity_id)
);

ALTER TABLE public.user_interaction_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "own interaction stats" ON public.user_interaction_stats;
CREATE POLICY "own interaction stats" ON public.user_interaction_stats
  FOR ALL USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_interaction_stats_user
  ON public.user_interaction_stats (user_id, entity_type, last_viewed_at DESC);

GRANT ALL ON public.user_interaction_stats TO authenticated;


-- ── Table: location_aggregate_stats ──────────────────────────

CREATE TABLE IF NOT EXISTS public.location_aggregate_stats (
  slug         TEXT        PRIMARY KEY,
  total_views  INTEGER     NOT NULL DEFAULT 0,
  total_saves  INTEGER     NOT NULL DEFAULT 0,
  total_shares INTEGER     NOT NULL DEFAULT 0,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.location_aggregate_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public read aggregate stats" ON public.location_aggregate_stats;
CREATE POLICY "public read aggregate stats" ON public.location_aggregate_stats
  FOR SELECT USING (true);

GRANT SELECT ON public.location_aggregate_stats TO anon, authenticated;
GRANT ALL    ON public.location_aggregate_stats TO service_role;


-- ── RPC: track_interaction ────────────────────────────────────
-- Anon users: increments location_aggregate_stats for viewed/shared only.
-- Auth users: increments both aggregate and per-user user_interaction_stats.
-- Saves always require auth (UI enforces; RPC double-checks via v_uid).

CREATE OR REPLACE FUNCTION public.track_interaction(
  p_entity_type TEXT,
  p_entity_id   TEXT,
  p_event       TEXT
) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_uid UUID                             := auth.uid();
  v_row public.user_interaction_stats;
  v_agg public.location_aggregate_stats;
BEGIN

  -- ── Aggregate (locations only; anon-safe for viewed + shared) ──
  IF p_entity_type = 'location'
     AND p_event IN ('viewed', 'shared')
     OR (p_entity_type = 'location' AND p_event = 'saved' AND v_uid IS NOT NULL)
  THEN
    INSERT INTO public.location_aggregate_stats (slug)
    VALUES (p_entity_id)
    ON CONFLICT (slug) DO NOTHING;

    UPDATE public.location_aggregate_stats
    SET
      total_views  = total_views  + CASE WHEN p_event = 'viewed' THEN 1 ELSE 0 END,
      total_saves  = total_saves  + CASE WHEN p_event = 'saved'  THEN 1 ELSE 0 END,
      total_shares = total_shares + CASE WHEN p_event = 'shared' THEN 1 ELSE 0 END,
      updated_at   = NOW()
    WHERE slug = p_entity_id
    RETURNING * INTO v_agg;
  END IF;

  -- ── Per-user stats (authenticated only) ──
  IF v_uid IS NOT NULL THEN
    INSERT INTO public.user_interaction_stats (user_id, entity_type, entity_id)
    VALUES (v_uid, p_entity_type, p_entity_id)
    ON CONFLICT (user_id, entity_type, entity_id) DO NOTHING;

    UPDATE public.user_interaction_stats
    SET
      view_count        = view_count        + CASE WHEN p_event = 'viewed'      THEN 1 ELSE 0 END,
      save_count        = save_count        + CASE WHEN p_event = 'saved'       THEN 1 ELSE 0 END,
      share_count       = share_count       + CASE WHEN p_event = 'shared'      THEN 1 ELSE 0 END,
      book_now_count    = book_now_count    + CASE WHEN p_event = 'book_now'    THEN 1 ELSE 0 END,
      coupon_copy_count = coupon_copy_count + CASE WHEN p_event = 'coupon_copy' THEN 1 ELSE 0 END,
      first_viewed_at   = CASE WHEN p_event = 'viewed' AND first_viewed_at IS NULL
                               THEN NOW() ELSE first_viewed_at END,
      last_viewed_at    = CASE WHEN p_event = 'viewed'      THEN NOW() ELSE last_viewed_at  END,
      last_saved_at     = CASE WHEN p_event = 'saved'       THEN NOW() ELSE last_saved_at   END,
      last_shared_at    = CASE WHEN p_event = 'shared'      THEN NOW() ELSE last_shared_at  END,
      last_booked_at    = CASE WHEN p_event = 'book_now'    THEN NOW() ELSE last_booked_at  END
    WHERE user_id = v_uid AND entity_type = p_entity_type AND entity_id = p_entity_id
    RETURNING * INTO v_row;
  END IF;

  RETURN jsonb_build_object(
    'stats', CASE WHEN v_uid IS NOT NULL THEN jsonb_build_object(
      'view_count',        v_row.view_count,
      'save_count',        v_row.save_count,
      'share_count',       v_row.share_count,
      'book_now_count',    v_row.book_now_count,
      'coupon_copy_count', v_row.coupon_copy_count,
      'first_viewed_at',   v_row.first_viewed_at,
      'last_viewed_at',    v_row.last_viewed_at
    ) ELSE NULL END,
    'aggregate', CASE WHEN v_agg.slug IS NOT NULL THEN jsonb_build_object(
      'total_views',  v_agg.total_views,
      'total_saves',  v_agg.total_saves,
      'total_shares', v_agg.total_shares
    ) ELSE NULL END
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.track_interaction(TEXT, TEXT, TEXT) TO authenticated, anon;


-- ── Reports ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.reports (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  reporter_id   UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  reporter_name TEXT        NOT NULL DEFAULT '',
  group_id      TEXT        NOT NULL,
  group_title   TEXT        NOT NULL DEFAULT '',
  message_id    TEXT        NOT NULL,
  message_text  TEXT        NOT NULL DEFAULT '',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (reporter_id, message_id)
);
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reports: insert own"   ON public.reports FOR INSERT WITH CHECK (reporter_id = auth.uid());
CREATE POLICY "reports: admin read"   ON public.reports FOR SELECT USING (public.is_admin());
CREATE POLICY "reports: admin delete" ON public.reports FOR DELETE USING (public.is_admin());

GRANT INSERT                ON public.reports TO authenticated;
GRANT SELECT, DELETE        ON public.reports TO authenticated;


-- ── Seed: location_aggregate_stats ───────────────────────────
-- Initial values for all locations.
-- GA-sourced slugs use real page-view data; all others use deterministic
-- hash values matching the UI fallback (so the display never jumps on seed).
-- Re-running this is safe: ON CONFLICT resets to baseline values.
-- After seeding, the RPC auto-increments from these numbers onward.

INSERT INTO public.location_aggregate_stats (slug, total_views, total_saves, total_shares) VALUES
  ('blue-grotto', 971, 45, 29),
  ('il-mara', 1516, 96, 29),
  ('ghar-ir-rih', 2439, 71, 53),
  ('ras-il-mignuna-window', 528, 286, 47),
  ('ras-id-dawwara', 2387, 77, 52),
  ('popeye-village', 1944, 90, 39),
  ('elephant-rock', 2424, 260, 81),
  ('munxar-path', 26845, 1542, 612),
  ('munxar-window', 33219, 2074, 987),
  ('hofriet-window', 561, 137, 16),
  ('bighi-cot-lift', 1587, 101, 98),
  ('wied-il-ghasel', 1585, 261, 15),
  ('coral-lagoon', 663, 45, 42),
  ('il-gebla-l-imtaqqba', 1338, 204, 13),
  ('natural-window', 1883, 149, 94),
  ('mistra-bay', 982, 298, 52),
  ('dingli-cliffs', 628, 124, 17),
  ('st-marks-tower', 1247, 287, 82),
  ('ghar-ic-comb', 1538, 160, 49),
  ('fungus-rock', 2155, 211, 32),
  ('birgu-vittoriosa', 1575, 129, 88),
  ('wied-il-mielah-window', 51634, 3102, 1847),
  ('fort-of-st-angelo', 581, 201, 42),
  ('shrine-of-our-lady-of-mount-carmel', 1211, 35, 44),
  ('la-guardiola', 1943, 111, 75),
  ('mdina-the-silent-city', 2074, 114, 60),
  ('victoria-lines-top-of-the-world', 2387, 167, 43),
  ('migra-l-ferha', 1031, 75, 55),
  ('ras-id-dawwara-cave', 2015, 159, 11),
  ('fomm-ir-rih', 1104, 106, 83),
  ('ghajn-tuffieha-cave', 1086, 156, 10),
  ('inland-sea', 1499, 39, 31),
  ('blata-tal-melh', 820, 284, 66),
  ('tal-mixta-cave', 1368, 166, 28),
  ('secret-spot-cliffside-cave-above-pullicino-s-cove', 1970, 70, 33),
  ('lower-kalkara-gardens', 729, 129, 20),
  ('ta-marija-cave', 84391, 5217, 2843),
  ('cave-facing-fungus-rock', 816, 150, 17),
  ('chinese-garden-of-serenity', 572, 140, 90),
  ('ta-kalanka-sea-cave', 20156, 1247, 531),
  ('xlendi-bay', 1016, 76, 54),
  ('l-ghar-ta-bla-saqaf', 1517, 195, 67),
  ('mini-inland-sea', 49837, 2963, 1421),
  ('st-michael-bastion', 1903, 289, 22),
  ('l-ghawseg', 1276, 146, 98),
  ('paradise-bay', 797, 241, 80),
  ('anchor-bay-popeye-cliffs', 1086, 96, 73),
  ('carolina-grotto', 1612, 248, 45),
  ('babu-valley', 15243, 28, 9),
  ('ghar-hasan-trail-irdum-ta-hal-far', 846, 222, 48),
  ('hidden-sea-cave-near-fort-ricasoli', 643, 151, 41),
  ('ix-xaqqa', 1539, 73, 36),
  ('santa-maria-caves-comino', 584, 190, 48),
  ('wied-il-ghasri', 38492, 2317, 891),
  ('cittadella-victoria-gozo', 1052, 92, 60),
  ('gozo-salt-pans-xwejni', 2362, 86, 83),
  ('ramla-bay-gozo', 1475, 89, 50),
  ('argotti-botanic-gardens', 743, 293, 11),
  ('hondoq-ir-rummien', 43847, 2841, 1203),
  ('rdum-il-qammieh-viewpoint', 29731, 1683, 743),
  ('hidden-rocky-beach-near-gnejna', 10483, 631, 247),
  ('blata-tal-melh-rock-passage', 1857, 99, 28),
  ('qarraba-cliffs', 729, 235, 79),
  ('xlendi-tower-coastal-path', 857, 61, 58),
  ('ghar-hanex', 631, 41, 14)
ON CONFLICT (slug) DO UPDATE SET
  total_views  = EXCLUDED.total_views,
  total_saves  = EXCLUDED.total_saves,
  total_shares = EXCLUDED.total_shares,
  updated_at   = now();


-- ── Avatar storage bucket ────────────────────────────────────────────────────
-- Run once in Supabase SQL Editor to enable profile photo uploads.
-- Files are stored at: avatars/{user_id}/avatar.webp

INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "avatars: public read"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "avatars: upload own"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avatars' AND owner = auth.uid());

CREATE POLICY "avatars: update own"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'avatars' AND owner = auth.uid());

CREATE POLICY "avatars: delete own"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'avatars' AND owner = auth.uid());


-- ── Notifications ─────────────────────────────────────────────────────────────
-- Run this block in Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.notifications (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  target_user  UUID        REFERENCES public.users(id) ON DELETE CASCADE,
  type         TEXT        NOT NULL DEFAULT 'info'
                           CHECK (type IN ('info','level_up','achievement','new_location','deal','announcement')),
  title        TEXT        NOT NULL,
  body         TEXT,
  action_url   TEXT,
  action_label TEXT,
  image_url    TEXT,
  created_by   UUID        REFERENCES public.users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at   TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS notifications_target_user_idx ON public.notifications (target_user);
CREATE INDEX IF NOT EXISTS notifications_created_at_idx  ON public.notifications (created_at DESC);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications: read own or broadcast"
  ON public.notifications FOR SELECT
  USING (auth.uid() IS NOT NULL AND (target_user = auth.uid() OR target_user IS NULL));

CREATE TABLE IF NOT EXISTS public.notification_reads (
  notification_id UUID        NOT NULL REFERENCES public.notifications(id) ON DELETE CASCADE,
  user_id         UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  read_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (notification_id, user_id)
);

ALTER TABLE public.notification_reads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notification_reads: own"
  ON public.notification_reads FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Fetch notifications for the current user (personal + broadcasts after their join date)
CREATE OR REPLACE FUNCTION public.get_my_notifications(p_limit INTEGER DEFAULT 30)
RETURNS TABLE (
  id           UUID, target_user UUID, type TEXT, title TEXT, body TEXT,
  action_url   TEXT, action_label TEXT, image_url TEXT, created_by UUID,
  created_at   TIMESTAMPTZ, expires_at TIMESTAMPTZ,
  is_read      BOOLEAN, read_at TIMESTAMPTZ
)
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT
    n.id, n.target_user, n.type, n.title, n.body,
    n.action_url, n.action_label, n.image_url, n.created_by,
    n.created_at, n.expires_at,
    (nr.read_at IS NOT NULL), nr.read_at
  FROM notifications n
  LEFT JOIN notification_reads nr ON nr.notification_id = n.id AND nr.user_id = auth.uid()
  WHERE auth.uid() IS NOT NULL
    AND (n.target_user = auth.uid() OR n.target_user IS NULL)
    AND (n.expires_at IS NULL OR n.expires_at > NOW())
    AND (n.target_user IS NOT NULL OR n.created_at >= (SELECT created_at FROM users WHERE id = auth.uid()))
  ORDER BY n.created_at DESC
  LIMIT p_limit;
$$;
GRANT EXECUTE ON FUNCTION public.get_my_notifications(INTEGER) TO authenticated;

-- Mark a single notification read
CREATE OR REPLACE FUNCTION public.mark_notification_read(p_notification_id UUID)
RETURNS VOID LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO notification_reads (notification_id, user_id)
  VALUES (p_notification_id, auth.uid())
  ON CONFLICT (notification_id, user_id) DO NOTHING;
$$;
GRANT EXECUTE ON FUNCTION public.mark_notification_read(UUID) TO authenticated;

-- Mark all unread notifications read
CREATE OR REPLACE FUNCTION public.mark_all_notifications_read()
RETURNS VOID LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO notification_reads (notification_id, user_id)
  SELECT n.id, auth.uid()
  FROM notifications n
  LEFT JOIN notification_reads nr ON nr.notification_id = n.id AND nr.user_id = auth.uid()
  WHERE (n.target_user = auth.uid() OR n.target_user IS NULL)
    AND (n.expires_at IS NULL OR n.expires_at > NOW())
    AND nr.notification_id IS NULL
  ON CONFLICT (notification_id, user_id) DO NOTHING;
$$;
GRANT EXECUTE ON FUNCTION public.mark_all_notifications_read() TO authenticated;

-- Admin: create a notification (broadcast or personal)
CREATE OR REPLACE FUNCTION public.admin_create_notification(
  p_type         TEXT,
  p_title        TEXT,
  p_body         TEXT        DEFAULT NULL,
  p_target_user  UUID        DEFAULT NULL,
  p_action_url   TEXT        DEFAULT NULL,
  p_action_label TEXT        DEFAULT NULL,
  p_image_url    TEXT        DEFAULT NULL,
  p_expires_at   TIMESTAMPTZ DEFAULT NULL
)
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id UUID;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  INSERT INTO notifications (target_user, type, title, body, action_url, action_label, image_url, created_by, expires_at)
  VALUES (p_target_user, p_type, p_title, p_body, p_action_url, p_action_label, p_image_url, auth.uid(), p_expires_at)
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_create_notification(TEXT,TEXT,TEXT,UUID,TEXT,TEXT,TEXT,TIMESTAMPTZ) TO authenticated;

-- System: create a personal notification (level-up etc.) — only for the caller themselves
CREATE OR REPLACE FUNCTION public.create_system_notification(
  p_user_id    UUID,
  p_type       TEXT,
  p_title      TEXT,
  p_body       TEXT DEFAULT NULL,
  p_action_url TEXT DEFAULT NULL
)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR auth.uid() != p_user_id THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  INSERT INTO notifications (target_user, type, title, body, action_url, created_by)
  VALUES (p_user_id, p_type, p_title, p_body, p_action_url, p_user_id);
END;
$$;
GRANT EXECUTE ON FUNCTION public.create_system_notification(UUID,TEXT,TEXT,TEXT,TEXT) TO authenticated;


-- ── Notifications: enable realtime + harden RPC ───────────────────────────────
-- Run this block in Supabase SQL Editor (fixes badge not appearing live).

-- 1. Add notifications to the realtime publication (idempotent)
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 2. Harden get_my_notifications: COALESCE guards against a NULL users.created_at
--    (early/admin accounts) which would otherwise hide all broadcasts.
CREATE OR REPLACE FUNCTION public.get_my_notifications(p_limit INTEGER DEFAULT 30)
RETURNS TABLE (
  id           UUID, target_user UUID, type TEXT, title TEXT, body TEXT,
  action_url   TEXT, action_label TEXT, image_url TEXT, created_by UUID,
  created_at   TIMESTAMPTZ, expires_at TIMESTAMPTZ,
  is_read      BOOLEAN, read_at TIMESTAMPTZ
)
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT
    n.id, n.target_user, n.type, n.title, n.body,
    n.action_url, n.action_label, n.image_url, n.created_by,
    n.created_at, n.expires_at,
    (nr.read_at IS NOT NULL), nr.read_at
  FROM notifications n
  LEFT JOIN notification_reads nr ON nr.notification_id = n.id AND nr.user_id = auth.uid()
  WHERE auth.uid() IS NOT NULL
    AND (n.target_user = auth.uid() OR n.target_user IS NULL)
    AND (n.expires_at IS NULL OR n.expires_at > NOW())
    AND (n.target_user IS NOT NULL
         OR n.created_at >= COALESCE((SELECT created_at FROM users WHERE id = auth.uid()), '1970-01-01'::timestamptz))
  ORDER BY n.created_at DESC
  LIMIT p_limit;
$$;
GRANT EXECUTE ON FUNCTION public.get_my_notifications(INTEGER) TO authenticated;


-- ============================================================
-- Community, XP rules, levels and write-hole fixes (2026-12-27).
-- Same statements as supabase/map-migrations/2026-12-27-community-and-levels.sql,
-- which is what was applied to the live database. Then apply map-places.sql.
-- ============================================================

-- ── 1. Close the write holes ─────────────────────────────────
-- users had a TABLE-level UPDATE grant under an "update own row" policy, so any
-- signed-in person could PATCH their own role (admin), xp and level over the API.
-- The app only ever writes these columns; everything else goes through
-- SECURITY DEFINER functions. Assigning a column outside the grant fails the
-- whole statement with 42501, so a new column the app writes must be added here.
REVOKE INSERT, UPDATE ON public.users FROM authenticated;
GRANT INSERT (id, email, display_name, photo_url, saved_locations, receive_updates)
  ON public.users TO authenticated;
GRANT UPDATE (display_name, photo_url, saved_locations, receive_updates, phone)
  ON public.users TO authenticated;

-- The XP ledger is written only by _grant_xp(); a client insert could not move
-- users.xp, but it could forge history the leaderboard reads per month.
REVOKE INSERT, UPDATE, DELETE ON public.xp_events FROM authenticated;
DROP POLICY IF EXISTS "xp_events: own" ON public.xp_events;
DROP POLICY IF EXISTS "xp_events: read own" ON public.xp_events;
CREATE POLICY "xp_events: read own" ON public.xp_events FOR SELECT USING (user_id = auth.uid());

-- These two were SECURITY DEFINER with no admin check and executable by PUBLIC,
-- so anyone, signed in or not, could make any email a guide.
CREATE OR REPLACE FUNCTION public.activate_groups_access(p_email TEXT)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_user_id UUID;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  SELECT id INTO v_user_id FROM public.users WHERE email = p_email LIMIT 1;
  IF NOT FOUND THEN RETURN 'not_found'; END IF;
  UPDATE public.users SET feature_access = feature_access || '{"groups": true}'::jsonb WHERE id = v_user_id;
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.activate_guide_role(p_email TEXT)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_user_id UUID;
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  SELECT id INTO v_user_id FROM public.users WHERE email = p_email LIMIT 1;
  IF NOT FOUND THEN RETURN 'not_found'; END IF;
  UPDATE public.users SET role = 'guide' WHERE id = v_user_id;
  RETURN 'ok';
END $$;

REVOKE EXECUTE ON FUNCTION public.activate_groups_access(TEXT) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.activate_guide_role(TEXT)    FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.activate_groups_access(TEXT) TO authenticated;
GRANT  EXECUTE ON FUNCTION public.activate_guide_role(TEXT)    TO authenticated;

-- A leftover overload from before the profile columns moved to user_profiles:
-- SECURITY DEFINER, PUBLIC, and it adds ANY uid to ANY group.
DROP FUNCTION IF EXISTS public.join_group(UUID, UUID, TEXT, TEXT);


-- ── 2. One level rule ────────────────────────────────────────
-- The level is a function of XP and nothing else, kept on the row by a trigger so
-- every path that moves XP (award, referral, moderation) keeps it right. The app
-- used to add day gates and a "New" first day on top, so it showed a different
-- level than the database stored and the leaderboard ranked by.
CREATE OR REPLACE FUNCTION public.level_for_xp(p_xp INTEGER)
RETURNS INTEGER LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE
    WHEN p_xp >= 10000 THEN 6
    WHEN p_xp >=  4000 THEN 5
    WHEN p_xp >=  1500 THEN 4
    WHEN p_xp >=   500 THEN 3
    WHEN p_xp >=   150 THEN 2
    ELSE 1
  END;
$$;

-- The one exception: the map's creator (role 'admin') has been to every place and always
-- holds the top level (2026-12-29-creator-is-legend.sql).
CREATE OR REPLACE FUNCTION public.users_sync_level()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.level := CASE WHEN NEW.role = 'admin' THEN 6 ELSE public.level_for_xp(COALESCE(NEW.xp, 0)) END;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_users_sync_level ON public.users;
CREATE TRIGGER trg_users_sync_level
  BEFORE INSERT OR UPDATE OF xp, role ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.users_sync_level();


-- ── 3. Places the database knows ─────────────────────────────
-- The place list lives in locations.json; this is its server copy (slug + spot),
-- generated into supabase/map-places.sql by scripts/generate-places-sql.js.
-- It lets the server refuse XP for slugs that do not exist and check an on-site
-- visit by distance instead of trusting the browser.
CREATE TABLE IF NOT EXISTS public.places (
  slug  TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  lat   DOUBLE PRECISION NOT NULL,
  lon   DOUBLE PRECISION NOT NULL,
  found_by UUID REFERENCES public.users(id) ON DELETE SET NULL
);
COMMENT ON COLUMN public.places.found_by IS
  'Who found this place. NULL = the map''s creator (_creator()), who found every place the map started with';
ALTER TABLE public.places ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "places: public read" ON public.places;
CREATE POLICY "places: public read" ON public.places FOR SELECT USING (true);
REVOKE ALL ON public.places FROM anon, authenticated;
GRANT SELECT ON public.places TO anon, authenticated;


-- ── 4. XP rules + the one XP writer ──────────────────────────
-- What each action is worth, readable by the app so "how to earn XP" can never
-- show a number the server does not pay. Taking part (visiting, rating, reviewing,
-- photos, being liked) is worth far more than opening the app, which used to be
-- half of all XP ever earned.
CREATE TABLE IF NOT EXISTS public.xp_rules (
  action           TEXT PRIMARY KEY,
  xp               INTEGER NOT NULL,
  once_per_ref     BOOLEAN NOT NULL DEFAULT FALSE,  -- paid once per (user, action, ref)
  per_ref_cap      INTEGER,                         -- or at most N times per ref
  daily_cap        INTEGER,                         -- max XP per rolling 24 h from this action
  client_awardable BOOLEAN NOT NULL DEFAULT FALSE,  -- award_xp() may pay it; the rest only server paths
  sort_order       INTEGER NOT NULL DEFAULT 100,
  label            TEXT NOT NULL DEFAULT ''          -- shown in "how to earn XP"; '' = not listed
);
ALTER TABLE public.xp_rules ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "xp_rules: public read" ON public.xp_rules;
CREATE POLICY "xp_rules: public read" ON public.xp_rules FOR SELECT USING (true);
REVOKE ALL ON public.xp_rules FROM anon, authenticated;
GRANT SELECT ON public.xp_rules TO anon, authenticated;

INSERT INTO public.xp_rules (action, xp, once_per_ref, per_ref_cap, daily_cap, client_awardable, sort_order, label) VALUES
  ('place_visited_onsite', 30, TRUE,  NULL, 300, FALSE, 10, 'Check in on the spot (bonus)'),
  ('place_visited',        20, TRUE,  NULL, 200, FALSE, 11, 'Mark a place as visited'),
  ('place_visit_verified', 30, TRUE,  NULL, 300, FALSE, 12, 'Your photo is approved: verified visit (bonus)'),
  ('photo_posted',         25, FALSE, 3,    200, FALSE, 20, 'Post a photo, once approved (3 per place)'),
  ('photo_featured',       50, TRUE,  NULL, 500, FALSE, 21, 'Your photo is picked for the place''s gallery'),
  ('spot_added',           60, TRUE,  NULL, 300, FALSE, 22, 'Add a new spot to the map, once approved'),
  ('spot_photo_added',     20, TRUE,  NULL, 100, FALSE, 23, 'Add your photo to a spot someone found, once approved'),
  ('quest_completed',      50, TRUE,  NULL, NULL, FALSE, 25, 'Weekly quest: your photo from one of its places is approved'),
  ('place_reviewed',       30, TRUE,  NULL, NULL, FALSE, 30, 'Write a review (40+ characters)'),
  ('place_rated',          10, TRUE,  NULL, NULL, FALSE, 31, 'Rate a place'),
  ('like_received',         5, TRUE,  NULL, 50,  FALSE, 40, 'Someone likes your photo or review, or recommends your spot'),
  ('friend_referred',     120, TRUE,  NULL, NULL, FALSE, 50, 'A friend joins with your link'),
  ('joined_via_referral',  30, TRUE,  NULL, NULL, FALSE, 51, ''),
  ('group_created',        80, TRUE,  NULL, NULL, TRUE,  60, 'Start an Explore Together group'),
  ('group_joined',         60, TRUE,  NULL, NULL, TRUE,  61, 'Join a group'),
  ('group_completed',      50, TRUE,  NULL, NULL, TRUE,  62, 'Finish a group trip'),
  ('place_shared',         10, TRUE,  NULL, 50,  TRUE,  70, 'Share a place'),
  ('location_saved',       10, TRUE,  NULL, 100, TRUE,  71, 'Save a place'),
  ('location_viewed',       5, TRUE,  NULL, 50,  TRUE,  72, 'Open a new place'),
  ('daily_active',         20, TRUE,  NULL, NULL, TRUE,  73, 'Come back on a new day'),
  ('message_sent',          2, FALSE, NULL, 10,  TRUE,  74, ''),
  ('moderation',            0, FALSE, NULL, NULL, FALSE, 99, '')
ON CONFLICT (action) DO UPDATE SET
  xp = EXCLUDED.xp, once_per_ref = EXCLUDED.once_per_ref, per_ref_cap = EXCLUDED.per_ref_cap,
  daily_cap = EXCLUDED.daily_cap, client_awardable = EXCLUDED.client_awardable,
  sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;
-- session_active (5 XP every 10 minutes a tab stayed open) is retired: it paid for
-- a forgotten tab. Its past events stay in the ledger.
DELETE FROM public.xp_rules WHERE action = 'session_active';

-- Backstop for the once-only actions (the writer checks first, under a row lock).
DROP INDEX IF EXISTS public.xp_events_once;
CREATE UNIQUE INDEX xp_events_once ON public.xp_events (user_id, action, ref_id)
  WHERE action IN ('location_viewed','location_saved','place_shared','group_joined','group_created',
                   'group_completed','daily_active','friend_referred','joined_via_referral',
                   'place_visited','place_visited_onsite','place_visit_verified','photo_featured','place_rated','place_reviewed','like_received',
                   'quest_completed','spot_added','spot_photo_added');
CREATE INDEX IF NOT EXISTS xp_events_month ON public.xp_events (earned_at, user_id);

-- Every XP change goes through here: the ledger row and users.xp move together,
-- and the rule's limits are applied in one place. Returns the XP actually paid.
-- p_amount overrides the rule (moderation takes XP back with a negative amount).
CREATE OR REPLACE FUNCTION public._grant_xp(p_uid UUID, p_action TEXT, p_ref TEXT, p_amount INTEGER DEFAULT NULL)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  r      public.xp_rules;
  v_gain INTEGER;
  v_sum  INTEGER;
  v_n    INTEGER;
BEGIN
  SELECT * INTO r FROM xp_rules WHERE action = p_action;
  IF NOT FOUND THEN RETURN 0; END IF;
  v_gain := COALESCE(p_amount, r.xp);
  IF v_gain = 0 THEN RETURN 0; END IF;

  -- One XP write per user at a time, so two requests cannot both pass a cap.
  PERFORM 1 FROM users WHERE id = p_uid FOR UPDATE;
  IF NOT FOUND THEN RETURN 0; END IF;

  IF r.once_per_ref AND EXISTS (
    SELECT 1 FROM xp_events WHERE user_id = p_uid AND action = p_action AND ref_id IS NOT DISTINCT FROM p_ref
  ) THEN RETURN 0; END IF;

  IF r.per_ref_cap IS NOT NULL THEN
    SELECT count(*) INTO v_n FROM xp_events
    WHERE user_id = p_uid AND action = p_action AND ref_id IS NOT DISTINCT FROM p_ref;
    IF v_n >= r.per_ref_cap THEN RETURN 0; END IF;
  END IF;

  IF r.daily_cap IS NOT NULL AND v_gain > 0 THEN
    SELECT COALESCE(sum(xp_gained), 0) INTO v_sum FROM xp_events
    WHERE user_id = p_uid AND action = p_action AND earned_at >= now() - INTERVAL '1 day';
    IF v_sum >= r.daily_cap THEN RETURN 0; END IF;
    v_gain := LEAST(v_gain, r.daily_cap - v_sum);
  END IF;

  INSERT INTO xp_events (user_id, action, ref_id, xp_gained)
  VALUES (p_uid, p_action, p_ref, v_gain)
  ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN RETURN 0; END IF;

  UPDATE users SET xp = GREATEST(0, xp + v_gain) WHERE id = p_uid;
  RETURN v_gain;
END $$;
REVOKE ALL ON FUNCTION public._grant_xp(UUID, TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- The XP answer every write RPC returns, so the app can show "+30 XP" and a level-up.
CREATE OR REPLACE FUNCTION public._xp_result(p_uid UUID, p_gained INTEGER)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('gained', p_gained, 'xp', u.xp, 'level', u.level)
  FROM users u WHERE u.id = p_uid;
$$;
REVOKE ALL ON FUNCTION public._xp_result(UUID, INTEGER) FROM PUBLIC, anon, authenticated;

-- The app's entry point for the actions it can witness itself. The ref is checked
-- against real data, so a console loop of made-up slugs or group ids pays nothing.
CREATE OR REPLACE FUNCTION public.award_xp(p_action TEXT, p_ref_id TEXT DEFAULT NULL)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid  UUID := auth.uid();
  v_ok   BOOLEAN;
  v_gain INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM xp_rules WHERE action = p_action AND client_awardable) THEN
    RETURN '{"error":"unknown_action"}';
  END IF;

  v_ok := CASE
    WHEN p_action IN ('location_viewed', 'location_saved', 'place_shared') THEN
      EXISTS (SELECT 1 FROM places WHERE slug = p_ref_id)
    WHEN p_action = 'daily_active' THEN
      p_ref_id IN (to_char((now() AT TIME ZONE 'UTC') - INTERVAL '1 day', 'YYYY-MM-DD'),
                   to_char( now() AT TIME ZONE 'UTC',                    'YYYY-MM-DD'),
                   to_char((now() AT TIME ZONE 'UTC') + INTERVAL '1 day', 'YYYY-MM-DD'))
    WHEN p_action = 'group_created' THEN
      EXISTS (SELECT 1 FROM groups WHERE id::text = p_ref_id AND leader_id = v_uid)
    WHEN p_action = 'group_joined' THEN
      EXISTS (SELECT 1 FROM group_members WHERE group_id::text = p_ref_id AND uid = v_uid)
    WHEN p_action = 'group_completed' THEN
      EXISTS (SELECT 1 FROM groups g JOIN group_members m ON m.group_id = g.id
              WHERE g.id::text = p_ref_id AND m.uid = v_uid AND g.status = 'completed')
    ELSE TRUE
  END;
  IF NOT v_ok THEN RETURN '{"error":"invalid_ref"}'; END IF;

  v_gain := _grant_xp(v_uid, p_action, p_ref_id);
  IF v_gain = 0 THEN
    RETURN _xp_result(v_uid, 0) || '{"duplicate":true}';
  END IF;
  RETURN _xp_result(v_uid, v_gain);
END $$;
REVOKE EXECUTE ON FUNCTION public.award_xp(TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.award_xp(TEXT, TEXT) TO authenticated;

-- Referrals never paid: the app looked the code up in users, whose RLS only shows
-- your own row, so the lookup always came back empty. The code is resolved here.
DROP FUNCTION IF EXISTS public.process_referral(UUID);
CREATE OR REPLACE FUNCTION public.process_referral(p_code TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid      UUID := auth.uid();
  v_referrer UUID;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  SELECT id INTO v_referrer FROM users WHERE referral_code = upper(trim(p_code));
  IF v_referrer IS NULL THEN RETURN '{"error":"unknown_code"}'; END IF;
  IF v_referrer = v_uid THEN RETURN '{"error":"self_referral"}'; END IF;

  -- Only a new account can be referred, and only once.
  UPDATE users SET referred_by = v_referrer
  WHERE id = v_uid AND referred_by IS NULL AND created_at > now() - INTERVAL '7 days';
  IF NOT FOUND THEN RETURN '{"duplicate":true}'; END IF;

  PERFORM _grant_xp(v_referrer, 'friend_referred', v_uid::text);
  RETURN _xp_result(v_uid, _grant_xp(v_uid, 'joined_via_referral', v_referrer::text));
END $$;
REVOKE EXECUTE ON FUNCTION public.process_referral(TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.process_referral(TEXT) TO authenticated;


-- ── 5. Community: reviews, photos, visits, likes, reports ────
-- Nothing here is written by the client directly: every write is an RPC below,
-- which checks the place, the limits and pays the XP in the same transaction.
CREATE TABLE IF NOT EXISTS public.place_reviews (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug       TEXT        NOT NULL,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  rating     SMALLINT    NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body       TEXT        NOT NULL DEFAULT '' CHECK (char_length(body) <= 1000),
  like_count INTEGER     NOT NULL DEFAULT 0,
  hidden_at  TIMESTAMPTZ,                       -- moderation: 3 reports or an admin
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (slug, user_id)
);
CREATE INDEX IF NOT EXISTS place_reviews_slug ON public.place_reviews (slug, created_at DESC);
CREATE INDEX IF NOT EXISTS place_reviews_recent ON public.place_reviews (created_at DESC);

CREATE TABLE IF NOT EXISTS public.place_photos (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug       TEXT        NOT NULL,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  path       TEXT        NOT NULL UNIQUE,       -- R2 key: {user_id}/{yyyymmdd}-{uuid}.webp
  width      INTEGER,
  height     INTEGER,
  caption    TEXT        NOT NULL DEFAULT '' CHECK (char_length(caption) <= 200),
  like_count INTEGER     NOT NULL DEFAULT 0,
  hidden_at  TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,                      -- NULL = waiting for an admin; only approved photos are public
  approved_by UUID       REFERENCES public.users(id) ON DELETE SET NULL,
  xp_paid    INTEGER     NOT NULL DEFAULT 0,    -- what approving it paid (an admin removal takes it back)
  featured_at TIMESTAMPTZ,                      -- picked for the place's own gallery, shown with the author's name
  featured_by UUID       REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS place_photos_slug ON public.place_photos (slug, created_at DESC);
CREATE INDEX IF NOT EXISTS place_photos_recent ON public.place_photos (created_at DESC);
CREATE INDEX IF NOT EXISTS place_photos_waiting ON public.place_photos (created_at) WHERE approved_at IS NULL;
CREATE INDEX IF NOT EXISTS place_photos_featured ON public.place_photos (slug, featured_at) WHERE featured_at IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.place_visits (
  slug       TEXT        NOT NULL,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  onsite     BOOLEAN     NOT NULL DEFAULT FALSE, -- checked in within 400 m of the spot
  verified   BOOLEAN     NOT NULL DEFAULT FALSE, -- an admin approved a photo of it by this person
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (slug, user_id)
);
CREATE INDEX IF NOT EXISTS place_visits_user ON public.place_visits (user_id);

CREATE TABLE IF NOT EXISTS public.community_likes (
  user_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  target_type TEXT        NOT NULL CHECK (target_type IN ('review', 'photo', 'spot')),
  target_id   UUID        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, target_type, target_id)
);

CREATE TABLE IF NOT EXISTS public.community_reports (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  target_type TEXT        NOT NULL CHECK (target_type IN ('review', 'photo', 'spot', 'spot_photo', 'comment')),
  target_id   UUID        NOT NULL,
  reason      TEXT        NOT NULL DEFAULT '' CHECK (char_length(reason) <= 300),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (reporter_id, target_type, target_id)
);

ALTER TABLE public.place_reviews     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.place_photos      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.place_visits      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_likes   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "place_reviews: visible, own or admin" ON public.place_reviews;
CREATE POLICY "place_reviews: visible, own or admin" ON public.place_reviews FOR SELECT
  USING (hidden_at IS NULL OR user_id = auth.uid() OR public.is_admin());
DROP POLICY IF EXISTS "place_photos: visible, own or admin" ON public.place_photos;
CREATE POLICY "place_photos: visible, own or admin" ON public.place_photos FOR SELECT
  USING ((hidden_at IS NULL AND approved_at IS NOT NULL) OR user_id = auth.uid() OR public.is_admin());
DROP POLICY IF EXISTS "place_visits: own" ON public.place_visits;
CREATE POLICY "place_visits: own" ON public.place_visits FOR SELECT USING (user_id = auth.uid());
DROP POLICY IF EXISTS "community_likes: own" ON public.community_likes;
CREATE POLICY "community_likes: own" ON public.community_likes FOR SELECT USING (user_id = auth.uid());
DROP POLICY IF EXISTS "community_reports: admin" ON public.community_reports;
CREATE POLICY "community_reports: admin" ON public.community_reports FOR SELECT USING (public.is_admin());

REVOKE ALL ON public.place_reviews, public.place_photos, public.place_visits,
              public.community_likes, public.community_reports FROM anon, authenticated;
GRANT SELECT ON public.place_reviews, public.place_photos TO anon, authenticated;
GRANT SELECT ON public.place_visits, public.community_likes, public.community_reports TO authenticated;

-- Photo files live in Cloudflare R2 (bucket malta-map-place-photos), written and served by the
-- place-photos Worker (cloudflare/place-photos); the database keeps only their paths. Vault holds
-- `place_photo_proof`, the HMAC key the Worker signs each uploaded path with (see add_place_photo).
COMMENT ON COLUMN public.place_photos.path IS
  'R2 key in the malta-map-place-photos bucket: {user_id}/{yyyymmdd}-{uuid}.webp (thumbnail: _t before the extension)';

-- Spots (2026-12-29-explorer-spots.sql): a photo of somewhere in Malta that is not one of the
-- map's places, pinned where it was taken by the explorer who found it, with an optional name
-- and note. Waits for an admin like a place photo; then on everyone's map with its author's name.
CREATE TABLE IF NOT EXISTS public.spots (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name        TEXT        CHECK (name IS NULL OR char_length(name) BETWEEN 2 AND 60),
  note        TEXT        NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  lat         DOUBLE PRECISION NOT NULL CHECK (lat BETWEEN 35.77 AND 36.10),   -- Malta, Gozo and Comino
  lon         DOUBLE PRECISION NOT NULL CHECK (lon BETWEEN 14.15 AND 14.60),
  near_slug   TEXT,                                 -- the closest map place within 3 km, worked out here
  path        TEXT        NOT NULL UNIQUE,          -- R2 key, the same shape as a place photo's
  width       INTEGER,
  height      INTEGER,
  like_count  INTEGER     NOT NULL DEFAULT 0,
  hidden_at   TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,                          -- NULL = waiting for an admin; only approved spots are public
  approved_by UUID        REFERENCES public.users(id) ON DELETE SET NULL,
  xp_paid     INTEGER     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS spots_user    ON public.spots (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS spots_recent  ON public.spots (created_at DESC);
CREATE INDEX IF NOT EXISTS spots_waiting ON public.spots (created_at) WHERE approved_at IS NULL;

CREATE TABLE IF NOT EXISTS public.spot_comments (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  spot_id    UUID        NOT NULL REFERENCES public.spots(id) ON DELETE CASCADE,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  body       TEXT        NOT NULL CHECK (char_length(body) BETWEEN 1 AND 500),
  hidden_at  TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS spot_comments_spot ON public.spot_comments (spot_id, created_at);
CREATE INDEX IF NOT EXISTS spot_comments_user ON public.spot_comments (user_id, created_at DESC);

ALTER TABLE public.spots         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spot_comments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "spots: visible, own or admin" ON public.spots;
CREATE POLICY "spots: visible, own or admin" ON public.spots FOR SELECT
  USING ((hidden_at IS NULL AND approved_at IS NOT NULL) OR user_id = auth.uid() OR public.is_admin());
DROP POLICY IF EXISTS "spot_comments: visible, own or admin" ON public.spot_comments;
CREATE POLICY "spot_comments: visible, own or admin" ON public.spot_comments FOR SELECT
  USING (hidden_at IS NULL OR user_id = auth.uid() OR public.is_admin());
REVOKE ALL ON public.spots, public.spot_comments FROM anon, authenticated;
GRANT SELECT ON public.spots, public.spot_comments TO anon, authenticated;

COMMENT ON COLUMN public.spots.path IS
  'R2 key in the malta-map-place-photos bucket: {user_id}/{yyyymmdd}-{uuid}.webp (thumbnail: _t before the extension)';

-- More photos of the same spot, by anyone who has been there. A second explorer at a spot adds
-- their photo to it instead of pinning a copy of it; each photo is credited to its author and
-- waits for an admin, as the spot did.
CREATE TABLE IF NOT EXISTS public.spot_photos (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  spot_id     UUID        NOT NULL REFERENCES public.spots(id) ON DELETE CASCADE,
  user_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  path        TEXT        NOT NULL UNIQUE,          -- R2 key, the same shape as a spot's own photo
  width       INTEGER,
  height      INTEGER,
  caption     TEXT        NOT NULL DEFAULT '' CHECK (char_length(caption) <= 200),
  hidden_at   TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,                          -- NULL = waiting for an admin
  approved_by UUID        REFERENCES public.users(id) ON DELETE SET NULL,
  xp_paid     INTEGER     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS spot_photos_spot    ON public.spot_photos (spot_id, created_at);
CREATE INDEX IF NOT EXISTS spot_photos_user    ON public.spot_photos (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS spot_photos_waiting ON public.spot_photos (created_at) WHERE approved_at IS NULL;
ALTER TABLE public.spot_photos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "spot_photos: visible, own or admin" ON public.spot_photos;
CREATE POLICY "spot_photos: visible, own or admin" ON public.spot_photos FOR SELECT
  USING ((hidden_at IS NULL AND approved_at IS NOT NULL) OR user_id = auth.uid() OR public.is_admin());
REVOKE ALL ON public.spot_photos FROM anon, authenticated;
GRANT SELECT ON public.spot_photos TO anon, authenticated;

-- Malta Mates (2026-12-29-malta-mates.sql). One row per "add": user_id added mate_id. Two
-- rows, one each way, make them mates. Written only through add_mate / remove_mate.
CREATE TABLE IF NOT EXISTS public.mates (
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  mate_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mate_id),
  CHECK (user_id <> mate_id)
);
CREATE INDEX IF NOT EXISTS mates_of ON public.mates (mate_id, created_at);
ALTER TABLE public.mates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "mates: own" ON public.mates;
CREATE POLICY "mates: own" ON public.mates FOR SELECT USING (user_id = auth.uid() OR mate_id = auth.uid());
REVOKE ALL ON public.mates FROM anon, authenticated;
GRANT SELECT ON public.mates TO authenticated;


-- ── 6. Community RPCs ────────────────────────────────────────

-- Who wrote it, in the shape every read below returns.
CREATE OR REPLACE FUNCTION public._author(p_uid UUID)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('id', u.id, 'name', COALESCE(NULLIF(trim(u.display_name), ''), 'Explorer'),
                            'photo', u.photo_url, 'level', u.level, 'admin', u.role = 'admin')
  FROM users u WHERE u.id = p_uid;
$$;
REVOKE ALL ON FUNCTION public._author(UUID) FROM PUBLIC, anon, authenticated;

-- The map's creator: its first admin. Found every place so far, and is everyone's first mate.
CREATE OR REPLACE FUNCTION public._creator()
RETURNS UUID LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM users WHERE role = 'admin' ORDER BY created_at, id LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public._creator() FROM PUBLIC, anon, authenticated;

-- Where two explorers stand: 'mates' (both added), 'added' (a added b), 'added_you' (b added a),
-- 'self' or 'none'. Since when two mates are mates: the later of the two adds.
CREATE OR REPLACE FUNCTION public._mate_status(p_a UUID, p_b UUID)
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN p_a IS NULL OR p_b IS NULL THEN 'none'
    WHEN p_a = p_b THEN 'self'
    ELSE CASE (EXISTS (SELECT 1 FROM mates WHERE user_id = p_a AND mate_id = p_b))::int * 2
            + (EXISTS (SELECT 1 FROM mates WHERE user_id = p_b AND mate_id = p_a))::int
      WHEN 3 THEN 'mates' WHEN 2 THEN 'added' WHEN 1 THEN 'added_you' ELSE 'none' END
  END;
$$;
REVOKE ALL ON FUNCTION public._mate_status(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Someone's mates (both ways), oldest friendship first: the creator leads everyone's list.
CREATE OR REPLACE FUNCTION public._mates_of(p_uid UUID)
RETURNS TABLE (mate_id UUID, since TIMESTAMPTZ) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT a.mate_id, GREATEST(a.created_at, b.created_at)
  FROM mates a JOIN mates b ON b.user_id = a.mate_id AND b.mate_id = a.user_id
  WHERE a.user_id = p_uid
  ORDER BY GREATEST(a.created_at, b.created_at), a.mate_id;
$$;
REVOKE ALL ON FUNCTION public._mates_of(UUID) FROM PUBLIC, anon, authenticated;

-- How many of today's writes of one kind a person has made (anti-spam limits).
CREATE OR REPLACE FUNCTION public._writes_today(p_uid UUID, p_kind TEXT)
RETURNS INTEGER LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE p_kind
    WHEN 'review'     THEN (SELECT count(*) FROM place_reviews WHERE user_id = p_uid AND updated_at > now() - INTERVAL '1 day')
    WHEN 'photo'      THEN (SELECT count(*) FROM place_photos  WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'spot'       THEN (SELECT count(*) FROM spots         WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'spot_photo' THEN (SELECT count(*) FROM spot_photos   WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'comment'    THEN (SELECT count(*) FROM spot_comments WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'report'     THEN (SELECT count(*) FROM community_reports WHERE reporter_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'like'       THEN (SELECT count(*) FROM community_likes WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    ELSE 0 END::INTEGER;
$$;
REVOKE ALL ON FUNCTION public._writes_today(UUID, TEXT) FROM PUBLIC, anon, authenticated;

-- Notification bodies are shown as HTML, so anything a person typed (a name) is escaped.
CREATE OR REPLACE FUNCTION public._html(p_text TEXT)
RETURNS TEXT LANGUAGE sql IMMUTABLE AS $$
  SELECT replace(replace(replace(COALESCE(p_text, ''), '&', '&amp;'), '<', '&lt;'), '>', '&gt;');
$$;
REVOKE ALL ON FUNCTION public._html(TEXT) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._notify(p_uid UUID, p_type TEXT, p_title TEXT, p_body TEXT, p_url TEXT, p_label TEXT)
RETURNS VOID LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
  VALUES (p_uid, p_type, p_title, p_body, p_url, p_label, auth.uid());
$$;
REVOKE ALL ON FUNCTION public._notify(UUID, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- Approve one waiting photo: it becomes public, the place counts as a verified visit, and
-- the author is paid the photo, the visit and the verified-visit bonus (each within its
-- own rule's limits, so a second photo of the same place pays only the photo). Returns
-- the XP paid; 0 for a photo that was already approved.
CREATE OR REPLACE FUNCTION public._approve_photo(p_id UUID, p_by UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid  UUID;
  v_slug TEXT;
  v_gain INTEGER;
BEGIN
  UPDATE place_photos SET approved_at = now(), approved_by = p_by
  WHERE id = p_id AND approved_at IS NULL
  RETURNING user_id, slug INTO v_uid, v_slug;
  IF NOT FOUND THEN RETURN 0; END IF;

  INSERT INTO place_visits (slug, user_id, verified) VALUES (v_slug, v_uid, TRUE)
  ON CONFLICT (slug, user_id) DO UPDATE SET verified = TRUE;

  v_gain := _grant_xp(v_uid, 'photo_posted', v_slug)
          + _grant_xp(v_uid, 'place_visited', v_slug)
          + _grant_xp(v_uid, 'place_visit_verified', v_slug);
  UPDATE place_photos SET xp_paid = v_gain WHERE id = p_id;
  RETURN v_gain;
END $$;
REVOKE ALL ON FUNCTION public._approve_photo(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Put an approved, visible photo in the place's gallery and pay its author the bonus
-- (once per photo, so taking it out and back in pays nothing new; added to xp_paid, so
-- an admin removal takes it back too). NULL when nothing changed.
CREATE OR REPLACE FUNCTION public._feature_photo(p_id UUID, p_by UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid  UUID;
  v_gain INTEGER;
BEGIN
  UPDATE place_photos SET featured_at = now(), featured_by = p_by
  WHERE id = p_id AND featured_at IS NULL AND approved_at IS NOT NULL AND hidden_at IS NULL
  RETURNING user_id INTO v_uid;
  IF NOT FOUND THEN RETURN NULL; END IF;
  v_gain := _grant_xp(v_uid, 'photo_featured', p_id::text);
  UPDATE place_photos SET xp_paid = xp_paid + v_gain WHERE id = p_id;
  RETURN v_gain;
END $$;
REVOKE ALL ON FUNCTION public._feature_photo(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Metres between two points (haversine), for "the closest place to this spot".
CREATE OR REPLACE FUNCTION public._metres(p_lat1 DOUBLE PRECISION, p_lon1 DOUBLE PRECISION,
                                          p_lat2 DOUBLE PRECISION, p_lon2 DOUBLE PRECISION)
RETURNS DOUBLE PRECISION LANGUAGE sql IMMUTABLE AS $$
  SELECT 2 * 6371000 * asin(sqrt(
      power(sin(radians(p_lat2 - p_lat1) / 2), 2)
    + cos(radians(p_lat1)) * cos(radians(p_lat2)) * power(sin(radians(p_lon2 - p_lon1) / 2), 2)));
$$;
REVOKE ALL ON FUNCTION public._metres(DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION) FROM PUBLIC, anon, authenticated;

-- What a spot is called on screen when its author gave it no name.
CREATE OR REPLACE FUNCTION public._spot_title(p_name TEXT, p_near TEXT)
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(p_name, 'A spot near ' || (SELECT title FROM places WHERE slug = p_near), 'A spot in Malta');
$$;
REVOKE ALL ON FUNCTION public._spot_title(TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- Approve one waiting spot: on everyone's map, and its author is paid. 0 if it was already approved.
CREATE OR REPLACE FUNCTION public._approve_spot(p_id UUID, p_by UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid  UUID;
  v_gain INTEGER;
BEGIN
  UPDATE spots SET approved_at = now(), approved_by = p_by
  WHERE id = p_id AND approved_at IS NULL
  RETURNING user_id INTO v_uid;
  IF NOT FOUND THEN RETURN 0; END IF;
  v_gain := _grant_xp(v_uid, 'spot_added', p_id::text);
  UPDATE spots SET xp_paid = v_gain WHERE id = p_id;
  RETURN v_gain;
END $$;
REVOKE ALL ON FUNCTION public._approve_spot(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Approve one waiting photo of a spot: public, credited to its author, who is paid once per
-- spot (never for more photos of their own spot), and the spot's author hears about it.
CREATE OR REPLACE FUNCTION public._approve_spot_photo(p_id UUID, p_by UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID;
  v_spot  UUID;
  v_host  UUID;
  v_title TEXT;
  v_gain  INTEGER := 0;
BEGIN
  UPDATE spot_photos SET approved_at = now(), approved_by = p_by
  WHERE id = p_id AND approved_at IS NULL
  RETURNING user_id, spot_id INTO v_uid, v_spot;
  IF NOT FOUND THEN RETURN 0; END IF;
  SELECT user_id, _spot_title(name, near_slug) INTO v_host, v_title FROM spots WHERE id = v_spot;
  IF v_host IS DISTINCT FROM v_uid THEN
    v_gain := _grant_xp(v_uid, 'spot_photo_added', v_spot::text);
    UPDATE spot_photos SET xp_paid = v_gain WHERE id = p_id;
    PERFORM _notify(v_host, 'info', 'A new photo of your spot',
      format('<p><strong>%s</strong> added a photo to %s.</p>',
             _html(COALESCE(NULLIF(trim(u.display_name), ''), 'An explorer')), _html(v_title)),
      '/malta/spot?id=' || v_spot, 'See it')
    FROM users u WHERE u.id = v_uid;
  END IF;
  RETURN v_gain;
END $$;
REVOKE ALL ON FUNCTION public._approve_spot_photo(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- The photo Worker asks this before deleting a file: one the map still shows stays.
CREATE OR REPLACE FUNCTION public.photo_in_use(p_path TEXT)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM place_photos WHERE path = p_path)
      OR EXISTS (SELECT 1 FROM spots WHERE path = p_path)
      OR EXISTS (SELECT 1 FROM spot_photos WHERE path = p_path);
$$;
REVOKE EXECUTE ON FUNCTION public.photo_in_use(TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.photo_in_use(TEXT) TO authenticated;

-- One place's community block: who found it, the summary, my state, photos, the gallery picks, reviews.
CREATE OR REPLACE FUNCTION public.place_community(p_slug TEXT, p_limit INTEGER DEFAULT 30)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'found_by', (SELECT _author(COALESCE(pl.found_by, _creator())) FROM places pl WHERE pl.slug = p_slug),
    'summary', jsonb_build_object(
      'rating_avg',   (SELECT round(avg(rating)::numeric, 1) FROM place_reviews WHERE slug = p_slug AND hidden_at IS NULL),
      'rating_count', (SELECT count(*) FROM place_reviews WHERE slug = p_slug AND hidden_at IS NULL),
      'photo_count',  (SELECT count(*) FROM place_photos  WHERE slug = p_slug AND hidden_at IS NULL AND approved_at IS NOT NULL),
      'visit_count',  (SELECT count(*) FROM place_visits  WHERE slug = p_slug)
    ),
    'mine', CASE WHEN auth.uid() IS NULL THEN NULL ELSE jsonb_build_object(
      'review',   (SELECT jsonb_build_object('id', r.id, 'rating', r.rating, 'body', r.body)
                   FROM place_reviews r WHERE r.slug = p_slug AND r.user_id = auth.uid()),
      'visited',  EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = p_slug AND v.user_id = auth.uid()),
      'onsite',   EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = p_slug AND v.user_id = auth.uid() AND v.onsite),
      'verified', EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = p_slug AND v.user_id = auth.uid() AND v.verified),
      'pending_photos', (SELECT count(*) FROM place_photos f
                         WHERE f.slug = p_slug AND f.user_id = auth.uid() AND f.approved_at IS NULL),
      'photo_xp_left', GREATEST(0, 3
        - (SELECT count(*) FROM xp_events e WHERE e.user_id = auth.uid() AND e.action = 'photo_posted' AND e.ref_id = p_slug)
        - (SELECT count(*) FROM place_photos f WHERE f.slug = p_slug AND f.user_id = auth.uid() AND f.approved_at IS NULL))
    ) END,
    'photos', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', p.id, 'path', p.path, 'width', p.width, 'height', p.height,
               'caption', p.caption, 'like_count', p.like_count, 'created_at', p.created_at,
               'pending', p.approved_at IS NULL, 'featured', p.featured_at IS NOT NULL,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'author', _author(p.user_id)) AS x
      FROM place_photos p
      WHERE p.slug = p_slug AND p.hidden_at IS NULL AND (p.approved_at IS NOT NULL OR p.user_id = auth.uid())
      ORDER BY p.created_at DESC LIMIT LEAST(p_limit, 60)) t), '[]'::jsonb),
    'featured', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'featured_at') FROM (
      SELECT jsonb_build_object('id', p.id, 'path', p.path, 'width', p.width, 'height', p.height,
               'caption', p.caption, 'like_count', p.like_count, 'created_at', p.created_at,
               'featured_at', p.featured_at, 'featured', true, 'author', _author(p.user_id)) AS x
      FROM place_photos p
      WHERE p.slug = p_slug AND p.featured_at IS NOT NULL AND p.approved_at IS NOT NULL AND p.hidden_at IS NULL
      ORDER BY p.featured_at LIMIT 12) t), '[]'::jsonb),
    'reviews', COALESCE((SELECT jsonb_agg(x ORDER BY (x->>'like_count')::int DESC, x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', r.id, 'rating', r.rating, 'body', r.body, 'like_count', r.like_count,
               'created_at', r.created_at, 'edited', r.updated_at > r.created_at + INTERVAL '1 minute',
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'review' AND l.target_id = r.id),
               'visited', EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = r.slug AND v.user_id = r.user_id),
               'verified', EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = r.slug AND v.user_id = r.user_id AND v.verified),
               'author', _author(r.user_id)) AS x
      FROM place_reviews r WHERE r.slug = p_slug AND r.hidden_at IS NULL
      ORDER BY r.created_at DESC LIMIT LEAST(p_limit, 60)) t), '[]'::jsonb)
  );
$$;
REVOKE EXECUTE ON FUNCTION public.place_community(TEXT, INTEGER) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.place_community(TEXT, INTEGER) TO anon, authenticated;

-- Community rating + visits per place, for lists and the map (one small call per session).
CREATE OR REPLACE FUNCTION public.place_ratings()
RETURNS TABLE (slug TEXT, rating_avg NUMERIC, rating_count BIGINT, visit_count BIGINT, photo_count BIGINT)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.slug,
         (SELECT round(avg(r.rating)::numeric, 1) FROM place_reviews r WHERE r.slug = p.slug AND r.hidden_at IS NULL),
         (SELECT count(*) FROM place_reviews r WHERE r.slug = p.slug AND r.hidden_at IS NULL),
         (SELECT count(*) FROM place_visits  v WHERE v.slug = p.slug),
         (SELECT count(*) FROM place_photos  f WHERE f.slug = p.slug AND f.hidden_at IS NULL AND f.approved_at IS NOT NULL)
  FROM places p;
$$;
REVOKE EXECUTE ON FUNCTION public.place_ratings() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.place_ratings() TO anon, authenticated;

-- The feed gained a third argument; the two-argument one would make every call ambiguous.
DROP FUNCTION IF EXISTS public.community_feed(INTEGER, TIMESTAMPTZ);
-- The newest photos, reviews, spots and photos added to spots across Malta (the Explorers feed);
-- `p_mates`: only what the caller's mates posted.
CREATE OR REPLACE FUNCTION public.community_feed(p_limit INTEGER DEFAULT 30, p_before TIMESTAMPTZ DEFAULT NULL,
                                                 p_mates BOOLEAN DEFAULT FALSE)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(x ORDER BY x->>'created_at' DESC), '[]'::jsonb) FROM (
    SELECT x FROM (
      SELECT jsonb_build_object('type', 'photo', 'id', p.id, 'slug', p.slug, 'path', p.path,
               'width', p.width, 'height', p.height, 'caption', p.caption, 'like_count', p.like_count,
               'created_at', p.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'author', _author(p.user_id)) AS x, p.created_at AS at, p.user_id AS uid
      FROM place_photos p
      WHERE p.hidden_at IS NULL AND p.approved_at IS NOT NULL AND (p_before IS NULL OR p.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'review', 'id', r.id, 'slug', r.slug, 'rating', r.rating,
               'body', r.body, 'like_count', r.like_count, 'created_at', r.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'review' AND l.target_id = r.id),
               'author', _author(r.user_id)), r.created_at, r.user_id
      FROM place_reviews r
      WHERE r.hidden_at IS NULL AND (p_before IS NULL OR r.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'spot', 'id', s.id, 'slug', s.near_slug, 'path', s.path,
               'width', s.width, 'height', s.height, 'title', _spot_title(s.name, s.near_slug), 'caption', s.note,
               'like_count', s.like_count, 'created_at', s.created_at,
               'comment_count', (SELECT count(*) FROM spot_comments c WHERE c.spot_id = s.id AND c.hidden_at IS NULL),
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'spot' AND l.target_id = s.id),
               'author', _author(s.user_id)), s.created_at, s.user_id
      FROM spots s
      WHERE s.hidden_at IS NULL AND s.approved_at IS NOT NULL AND (p_before IS NULL OR s.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'spot_photo', 'id', f.id, 'spot_id', f.spot_id, 'slug', s.near_slug,
               'path', f.path, 'width', f.width, 'height', f.height, 'title', _spot_title(s.name, s.near_slug),
               'caption', f.caption, 'like_count', 0, 'created_at', f.created_at, 'liked', false,
               'author', _author(f.user_id)), f.created_at, f.user_id
      FROM spot_photos f JOIN spots s ON s.id = f.spot_id
      WHERE f.hidden_at IS NULL AND f.approved_at IS NOT NULL AND s.hidden_at IS NULL AND s.approved_at IS NOT NULL
        AND (p_before IS NULL OR f.created_at < p_before)
    ) u
    WHERE NOT p_mates OR u.uid IN (SELECT mate_id FROM _mates_of(auth.uid()))
    ORDER BY at DESC LIMIT LEAST(p_limit, 60)
  ) t;
$$;
REVOKE EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ, BOOLEAN) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ, BOOLEAN) TO anon, authenticated;

-- One person's own footprint: visited places, what they posted and the spots they added (the Me page).
CREATE OR REPLACE FUNCTION public.my_community()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'visited', COALESCE((SELECT jsonb_agg(jsonb_build_object('slug', v.slug, 'onsite', v.onsite, 'verified', v.verified, 'at', v.created_at)
                                          ORDER BY v.created_at DESC)
                         FROM place_visits v WHERE v.user_id = auth.uid()), '[]'::jsonb),
    'reviews', (SELECT count(*) FROM place_reviews WHERE user_id = auth.uid()),
    'photos',  (SELECT count(*) FROM place_photos  WHERE user_id = auth.uid() AND approved_at IS NOT NULL),
    'photos_pending', (SELECT count(*) FROM place_photos WHERE user_id = auth.uid() AND approved_at IS NULL),
    'spots',   COALESCE((SELECT jsonb_agg(jsonb_build_object('id', s.id, 'path', s.path,
                                 'title', _spot_title(s.name, s.near_slug), 'pending', s.approved_at IS NULL,
                                 'hidden', s.hidden_at IS NOT NULL, 'like_count', s.like_count,
                                 'comment_count', (SELECT count(*) FROM spot_comments c WHERE c.spot_id = s.id AND c.hidden_at IS NULL),
                                 'created_at', s.created_at) ORDER BY s.created_at DESC)
                         FROM spots s WHERE s.user_id = auth.uid()), '[]'::jsonb),
    'likes',   (SELECT COALESCE(sum(like_count), 0) FROM (
                  SELECT like_count FROM place_reviews WHERE user_id = auth.uid()
                  UNION ALL SELECT like_count FROM place_photos WHERE user_id = auth.uid()
                  UNION ALL SELECT like_count FROM spots WHERE user_id = auth.uid()) t)
  ) WHERE auth.uid() IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION public.my_community() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_community() TO authenticated;

-- One explorer's public footprint (the Malta Passport a shared link opens), by account id or invite code.
-- A visit's date is only its month: an exact time beside "on the spot" tells a stranger where someone was.
-- The spots they added are public anyway (each is on the map with their name), and so are their
-- mates, the way a Top 8 always was; who added whom without being added back is not.
CREATE OR REPLACE FUNCTION public.explorer_passport(p_user UUID DEFAULT NULL, p_code TEXT DEFAULT NULL)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH u AS (
    SELECT id, xp, created_at, referral_code FROM users
    WHERE (p_user IS NOT NULL AND id = p_user)
       OR (p_user IS NULL AND p_code IS NOT NULL AND referral_code = upper(trim(p_code)))
    LIMIT 1
  )
  SELECT jsonb_build_object(
    'author', _author(u.id),
    'code',   u.referral_code,
    'xp',     u.xp,
    'since',  u.created_at,
    'visited', COALESCE((SELECT jsonb_agg(jsonb_build_object('slug', v.slug, 'onsite', v.onsite, 'verified', v.verified, 'at', date_trunc('month', v.created_at))
                                          ORDER BY v.verified DESC, v.created_at DESC)
                         FROM place_visits v WHERE v.user_id = u.id), '[]'::jsonb),
    'photos', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', p.id, 'slug', p.slug, 'path', p.path, 'width', p.width, 'height', p.height,
               'caption', p.caption, 'like_count', p.like_count, 'created_at', p.created_at,
               'featured', p.featured_at IS NOT NULL,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'author', _author(p.user_id)) AS x
      FROM place_photos p
      WHERE p.user_id = u.id AND p.approved_at IS NOT NULL AND p.hidden_at IS NULL
      ORDER BY p.created_at DESC LIMIT 24) t), '[]'::jsonb),
    'photo_count', (SELECT count(*) FROM place_photos p WHERE p.user_id = u.id AND p.approved_at IS NOT NULL AND p.hidden_at IS NULL),
    'reviews',     (SELECT count(*) FROM place_reviews r WHERE r.user_id = u.id AND r.hidden_at IS NULL),
    'spots', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', s.id, 'path', s.path, 'title', _spot_title(s.name, s.near_slug),
               'like_count', s.like_count, 'created_at', s.created_at) AS x
      FROM spots s
      WHERE s.user_id = u.id AND s.approved_at IS NOT NULL AND s.hidden_at IS NULL
      ORDER BY s.created_at DESC LIMIT 24) t), '[]'::jsonb),
    'spot_count', (SELECT count(*) FROM spots s WHERE s.user_id = u.id AND s.approved_at IS NOT NULL AND s.hidden_at IS NULL),
    'places_found', (SELECT count(*) FROM places pl WHERE COALESCE(pl.found_by, _creator()) = u.id),
    'mate_status', _mate_status(auth.uid(), u.id),
    'mate_count', (SELECT count(*) FROM _mates_of(u.id)),
    'top_mates', COALESCE((SELECT jsonb_agg(_author(m.mate_id) ORDER BY m.since, m.mate_id)
                           FROM (SELECT * FROM _mates_of(u.id) LIMIT 8) m), '[]'::jsonb)
  ) FROM u;
$$;
REVOKE EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) TO anon, authenticated;

-- Your Malta Wrapped (2026-12-29-malta-wrapped.sql): an explorer's year on the map.
-- Read only, and only the caller's own year: the places they opened (with how often,
-- whether they saved or shared them), their stamps, approved photos and XP. How they
-- compare with everyone else is returned as two counts, never anyone else's rows.

CREATE OR REPLACE FUNCTION public.my_wrapped(p_year INTEGER DEFAULT 2026)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH span AS (
    SELECT make_timestamptz(p_year, 1, 1, 0, 0, 0, 'Europe/Malta')     AS t0,
           make_timestamptz(p_year + 1, 1, 1, 0, 0, 0, 'Europe/Malta') AS t1
  ),
  -- A place counts for the year when it was opened during it.
  seen AS (
    SELECT s.user_id, s.entity_id AS slug, s.view_count, s.save_count, s.share_count
    FROM user_interaction_stats s, span
    WHERE s.entity_type = 'location' AND s.view_count > 0
      AND s.entity_id IN (SELECT slug FROM places)
      AND COALESCE(s.first_viewed_at, s.last_viewed_at) <  span.t1
      AND COALESCE(s.last_viewed_at, s.first_viewed_at) >= span.t0
  ),
  per_user AS (SELECT user_id, count(*) AS n FROM seen GROUP BY user_id),
  me AS (SELECT COALESCE((SELECT n FROM per_user WHERE user_id = auth.uid()), 0) AS n)
  SELECT CASE WHEN auth.uid() IS NULL THEN NULL ELSE jsonb_build_object(
    'year',   p_year,
    'since',  (SELECT created_at FROM users WHERE id = auth.uid()),
    'places', COALESCE((SELECT jsonb_agg(jsonb_build_object('slug', slug, 'views', view_count,
                                'saved', save_count > 0, 'shared', share_count > 0) ORDER BY view_count DESC, slug)
                        FROM seen WHERE user_id = auth.uid()), '[]'::jsonb),
    'explorers', (SELECT count(*) FROM per_user),
    'fewer',     (SELECT count(*) FROM per_user, me WHERE per_user.n < me.n),
    'visits',    (SELECT count(*) FROM place_visits v, span WHERE v.user_id = auth.uid() AND v.created_at >= span.t0 AND v.created_at < span.t1),
    'verified',  (SELECT count(*) FROM place_visits v, span WHERE v.user_id = auth.uid() AND v.verified AND v.created_at >= span.t0 AND v.created_at < span.t1),
    'photos',    (SELECT count(*) FROM place_photos p, span WHERE p.user_id = auth.uid() AND p.approved_at IS NOT NULL AND p.hidden_at IS NULL
                                                         AND p.created_at >= span.t0 AND p.created_at < span.t1),
    'xp',        (SELECT COALESCE(sum(e.xp_gained), 0) FROM xp_events e, span WHERE e.user_id = auth.uid() AND e.xp_gained > 0
                                                         AND e.earned_at >= span.t0 AND e.earned_at < span.t1)
  ) END
  FROM me;
$$;

REVOKE EXECUTE ON FUNCTION public.my_wrapped(INTEGER) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_wrapped(INTEGER) TO authenticated;

-- This week in Malta (2026-12-29-weekly-quests.sql): a short list of places a week. A photo
-- posted that week at one of them pays the quest XP (quest_completed) once it is approved.
CREATE TABLE IF NOT EXISTS public.weekly_quests (
  week_start DATE   PRIMARY KEY CHECK (extract(isodow FROM week_start) = 1),  -- a Monday
  title      TEXT   NOT NULL,
  blurb      TEXT   NOT NULL,
  slugs      TEXT[] NOT NULL CHECK (cardinality(slugs) BETWEEN 2 AND 8)
);
ALTER TABLE public.weekly_quests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "weekly_quests: public read" ON public.weekly_quests;
CREATE POLICY "weekly_quests: public read" ON public.weekly_quests FOR SELECT USING (true);
REVOKE ALL ON public.weekly_quests FROM anon, authenticated;
GRANT SELECT ON public.weekly_quests TO anon, authenticated;

-- Winter and spring 2027: walks, caves on foot, sunsets, forts and Gozo; no "swim here"
-- until the sea warms up. Every slug must be a place the map knows (checked below).
INSERT INTO public.weekly_quests (week_start, title, blurb, slugs) VALUES
  ('2026-12-28', 'Last sunsets of the year',      'Watch one of the last sunsets of 2026, or the first of 2027, from the cliffs of the west coast.',
     ARRAY['dingli-cliffs','migra-l-ferha','rdum-il-qammieh-viewpoint','qarraba-cliffs','ras-id-dawwara']),
  ('2027-01-04', 'Caves you can walk into',       'No boat and no swim: caves you reach on foot, perfect for a winter morning.',
     ARRAY['ghar-ir-rih','ghajn-tuffieha-cave','ras-id-dawwara-cave','secret-spot-cliffside-cave-above-pullicino-s-cove','ghar-ic-comb']),
  ('2027-01-11', 'Valley walks',                  'Malta is at its greenest in winter. Walk one of these valleys and ridges while it lasts.',
     ARRAY['wied-il-ghasel','babu-valley','wied-il-ghasri','victoria-lines-top-of-the-world','munxar-path']),
  ('2027-01-18', 'Fortress week',                 'Bastions, forts and harbour views: the stories behind the walls.',
     ARRAY['fort-of-st-angelo','birgu-vittoriosa','st-michael-bastion','la-guardiola','cittadella-victoria-gozo']),
  ('2027-01-25', 'Windows and arches',            'Rock windows, arches and passages the sea carved out over thousands of years.',
     ARRAY['ras-il-mignuna-window','wied-il-mielah-window','tas-simar-natural-arch','blata-tal-melh-rock-passage','ghar-hanex']),
  ('2027-02-01', 'A day in Gozo',                 'Take the ferry: a citadel, salt pans, a coastal path and a cave with a view.',
     ARRAY['cittadella-victoria-gozo','gozo-salt-pans-xwejni','fungus-rock','xlendi-tower-coastal-path','tal-mixta-cave']),
  ('2027-02-08', 'North west cliff walks',        'High cliffs, wide views and hardly anyone around in February.',
     ARRAY['anchor-bay-popeye-cliffs','rdum-il-qammieh-viewpoint','qarraba-cliffs','blata-tal-melh','ras-id-dawwara']),
  ('2027-02-15', 'The wild south east',           'Cliffs, a wind cave and quiet coves on the side of Malta most visitors miss.',
     ARRAY['munxar-path','il-mara','ghar-ir-rih','ghar-hasan-trail-irdum-ta-hal-far','il-kalanka']),
  ('2027-02-22', 'Gardens and quiet corners',     'Slow down: gardens, a harbour lift and the best benches over the water.',
     ARRAY['argotti-botanic-gardens','lower-kalkara-gardens','chinese-garden-of-serenity','la-guardiola','bighi-cot-lift']),
  ('2027-03-01', 'Mġarr''s wild coast',           'Hidden caves, a rock passage and empty beaches below the Mġarr cliffs.',
     ARRAY['ghajn-tuffieha-cave','secret-spot-cliffside-cave-above-pullicino-s-cove','hidden-rocky-beach-near-gnejna','fomm-ir-rih','blata-tal-melh-rock-passage']),
  ('2027-03-08', 'Old towns and towers',          'Walk the old streets and climb to the towers that watched the coast.',
     ARRAY['mdina-the-silent-city','cittadella-victoria-gozo','birgu-vittoriosa','st-marks-tower','xlendi-tower-coastal-path']),
  ('2027-03-15', 'Comino in the quiet season',    'Comino without the crowds: take the ferry and walk the island.',
     ARRAY['elephant-rock','il-gebla-l-imtaqqba','natural-window','l-ghar-ta-bla-saqaf','santa-maria-caves-comino']),
  ('2027-03-22', 'Viewpoints over the sea',       'The highest, widest views of the islands. Go for the light at the end of the day.',
     ARRAY['dingli-cliffs','victoria-lines-top-of-the-world','ix-xaqqa','rdum-il-qammieh-viewpoint','babu-valley']),
  ('2027-03-29', 'Gozo''s west',                  'Dwejra and the valleys around it: a rock, a cave that faces it and a fjord.',
     ARRAY['fungus-rock','cave-facing-fungus-rock','inland-sea','wied-il-mielah-window','wied-il-ghasri']),
  ('2027-04-05', 'Spring walks',                  'Wild flowers on the paths: the best walks before the summer heat.',
     ARRAY['wied-il-ghasel','victoria-lines-top-of-the-world','munxar-path','xlendi-tower-coastal-path','qarraba-cliffs']),
  ('2027-04-12', 'Sea caves from the cliffs',     'See the famous sea caves from above, and plan the swim for summer.',
     ARRAY['ghar-hanex','mini-inland-sea','ta-kalanka-sea-cave','coral-lagoon','blue-grotto']),
  ('2027-04-19', 'Spring sunsets',                'Longer days, warmer evenings: the best spots for an April sunset.',
     ARRAY['migra-l-ferha','dingli-cliffs','ras-id-dawwara','rdum-il-qammieh-viewpoint','xlendi-tower-coastal-path']),
  ('2027-04-26', 'Pick your summer bay',          'Walk the bays while they are still empty and choose your spot for the summer.',
     ARRAY['paradise-bay','mistra-bay','imgiebah-beach','hondoq-ir-rummien','ramla-bay-gozo'])
ON CONFLICT (week_start) DO NOTHING;

DO $$
DECLARE v_bad TEXT;
BEGIN
  SELECT string_agg(DISTINCT s, ', ') INTO v_bad
  FROM weekly_quests q, unnest(q.slugs) s WHERE s NOT IN (SELECT slug FROM places);
  -- (skipped while the place list is still empty, as when the schema is built before map-places.sql)
  IF v_bad IS NOT NULL AND EXISTS (SELECT 1 FROM places) THEN RAISE EXCEPTION 'weekly_quests name places the map does not know: %', v_bad; END IF;
END $$;

-- This week's quest, or null. The week runs Monday to Sunday in Malta.
CREATE OR REPLACE FUNCTION public.current_quest()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('week_start', q.week_start, 'title', q.title, 'blurb', q.blurb, 'slugs', to_jsonb(q.slugs),
           'xp', (SELECT xp FROM xp_rules WHERE action = 'quest_completed'),
           'done', auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM xp_events e WHERE e.user_id = auth.uid()
                     AND e.action = 'quest_completed' AND e.ref_id = q.week_start::text))
  FROM weekly_quests q
  WHERE q.week_start = date_trunc('week', (now() AT TIME ZONE 'Europe/Malta'))::date;
$$;
REVOKE EXECUTE ON FUNCTION public.current_quest() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.current_quest() TO anon, authenticated;

-- Whichever way a photo becomes approved (an admin approving it, or an admin's own photo
-- approved at once), the week it was posted decides the quest.
CREATE OR REPLACE FUNCTION public.place_photos_quest()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_quest weekly_quests%ROWTYPE;
  v_gain  INTEGER;
BEGIN
  IF NEW.approved_at IS NULL OR NEW.hidden_at IS NOT NULL THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.approved_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT * INTO v_quest FROM weekly_quests
  WHERE week_start = date_trunc('week', (NEW.created_at AT TIME ZONE 'Europe/Malta'))::date AND NEW.slug = ANY(slugs);
  IF NOT FOUND THEN RETURN NEW; END IF;
  v_gain := _grant_xp(NEW.user_id, 'quest_completed', v_quest.week_start::text);
  IF v_gain > 0 THEN
    PERFORM _notify(NEW.user_id, 'achievement', format('Weekly quest done: +%s XP', v_gain),
      format('<p>Your photo of %s completed this week''s quest, <strong>%s</strong>. A new quest starts on Monday.</p>',
             _html((SELECT title FROM places WHERE slug = NEW.slug)), _html(v_quest.title)),
      '/malta/passport', 'My passport');
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.place_photos_quest() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_place_photos_quest ON public.place_photos;
CREATE TRIGGER trg_place_photos_quest
  AFTER INSERT OR UPDATE OF approved_at ON public.place_photos
  FOR EACH ROW EXECUTE FUNCTION public.place_photos_quest();

-- Rate a place, with or without words. One review per person per place; posting
-- again edits it. Stars pay once, words (40+ characters) pay once more.
CREATE OR REPLACE FUNCTION public.post_review(p_slug TEXT, p_rating INTEGER, p_body TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid  UUID := auth.uid();
  v_body TEXT := left(trim(COALESCE(p_body, '')), 1000);
  v_id   UUID;
  v_gain INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM places WHERE slug = p_slug) THEN RETURN '{"error":"unknown_place"}'; END IF;
  IF p_rating IS NULL OR p_rating NOT BETWEEN 1 AND 5 THEN RETURN '{"error":"invalid_rating"}'; END IF;
  IF _writes_today(v_uid, 'review') >= 15 THEN RETURN '{"error":"too_many"}'; END IF;

  INSERT INTO place_reviews (slug, user_id, rating, body)
  VALUES (p_slug, v_uid, p_rating, v_body)
  ON CONFLICT (slug, user_id) DO UPDATE
    SET rating = EXCLUDED.rating, body = EXCLUDED.body, updated_at = now()
  RETURNING id INTO v_id;

  v_gain := _grant_xp(v_uid, 'place_rated', p_slug);
  IF char_length(v_body) >= 40 THEN
    v_gain := v_gain + _grant_xp(v_uid, 'place_reviewed', p_slug);
  END IF;
  RETURN _xp_result(v_uid, v_gain) || jsonb_build_object('id', v_id);
END $$;
REVOKE EXECUTE ON FUNCTION public.post_review(TEXT, INTEGER, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.post_review(TEXT, INTEGER, TEXT) TO authenticated;

-- A file registered as a spot or a photo of a spot cannot also be a place photo (same rule, the other way round).
CREATE OR REPLACE FUNCTION public.add_place_photo(p_slug TEXT, p_path TEXT, p_width INTEGER, p_height INTEGER,
                                                  p_caption TEXT DEFAULT '', p_proof TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_secret TEXT;
  v_id     UUID;
  v_title  TEXT;
  v_admin  BOOLEAN := is_admin();
  v_gain   INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  SELECT title INTO v_title FROM places WHERE slug = p_slug;
  IF NOT FOUND THEN RETURN '{"error":"unknown_place"}'; END IF;
  IF p_path IS NULL OR split_part(p_path, '/', 1) <> v_uid::text
     OR p_path !~ '^[0-9a-f-]{36}/[0-9]{8}-[0-9a-f-]{36}\.(webp|jpg)$'
     OR EXISTS (SELECT 1 FROM spots WHERE path = p_path)
     OR EXISTS (SELECT 1 FROM spot_photos WHERE path = p_path) THEN
    RETURN '{"error":"invalid_path"}';
  END IF;
  SELECT decrypted_secret INTO v_secret FROM vault.decrypted_secrets WHERE name = 'place_photo_proof';
  IF v_secret IS NULL OR p_proof IS NULL
     OR encode(extensions.hmac(p_path, v_secret, 'sha256'), 'hex') <> lower(p_proof) THEN
    RETURN '{"error":"not_uploaded"}';
  END IF;
  IF _writes_today(v_uid, 'photo') >= 20 THEN RETURN '{"error":"too_many"}'; END IF;

  INSERT INTO place_photos (slug, user_id, path, width, height, caption)
  VALUES (p_slug, v_uid, p_path, p_width, p_height, left(trim(COALESCE(p_caption, '')), 200))
  RETURNING id INTO v_id;

  IF v_admin THEN
    v_gain := _approve_photo(v_id, v_uid);
  ELSE
    INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
    SELECT u.id, 'info', 'A photo is waiting for your approval',
           format('<p><strong>%s</strong> posted a photo of %s.</p>',
                  _html(COALESCE(NULLIF(trim(me.display_name), ''), 'An explorer')), _html(v_title)),
           '/malta/admin', 'Review it', v_uid
    FROM users u, users me
    WHERE u.role = 'admin' AND me.id = v_uid;
  END IF;
  RETURN _xp_result(v_uid, v_gain) || jsonb_build_object('id', v_id, 'pending', NOT v_admin);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT) TO authenticated;

-- Add your photo to a spot someone found (or more of your own): the same proof and checks as
-- any photo, on an approved spot only, up to 5 per person per spot. It waits for an admin like
-- the spot did; an admin's own photo is approved at once.
CREATE OR REPLACE FUNCTION public.add_spot_photo(p_spot UUID, p_path TEXT, p_width INTEGER, p_height INTEGER,
                                                 p_proof TEXT, p_caption TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_secret TEXT;
  v_title  TEXT;
  v_id     UUID;
  v_admin  BOOLEAN := is_admin();
  v_gain   INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  SELECT _spot_title(name, near_slug) INTO v_title FROM spots
  WHERE id = p_spot AND approved_at IS NOT NULL AND hidden_at IS NULL;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  IF p_path IS NULL OR split_part(p_path, '/', 1) <> v_uid::text
     OR p_path !~ '^[0-9a-f-]{36}/[0-9]{8}-[0-9a-f-]{36}\.(webp|jpg)$'
     OR EXISTS (SELECT 1 FROM place_photos WHERE path = p_path)
     OR EXISTS (SELECT 1 FROM spots WHERE path = p_path)
     OR EXISTS (SELECT 1 FROM spot_photos WHERE path = p_path) THEN
    RETURN '{"error":"invalid_path"}';
  END IF;
  SELECT decrypted_secret INTO v_secret FROM vault.decrypted_secrets WHERE name = 'place_photo_proof';
  IF v_secret IS NULL OR p_proof IS NULL
     OR encode(extensions.hmac(p_path, v_secret, 'sha256'), 'hex') <> lower(p_proof) THEN
    RETURN '{"error":"not_uploaded"}';
  END IF;
  IF _writes_today(v_uid, 'spot_photo') >= 20
     OR (SELECT count(*) FROM spot_photos WHERE spot_id = p_spot AND user_id = v_uid) >= 5 THEN
    RETURN '{"error":"too_many"}';
  END IF;

  INSERT INTO spot_photos (spot_id, user_id, path, width, height, caption)
  VALUES (p_spot, v_uid, p_path, p_width, p_height, left(trim(COALESCE(p_caption, '')), 200))
  RETURNING id INTO v_id;

  IF v_admin THEN
    v_gain := _approve_spot_photo(v_id, v_uid);
  ELSE
    INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
    SELECT u.id, 'info', 'A photo of a spot is waiting for your approval',
           format('<p><strong>%s</strong> added a photo to %s.</p>',
                  _html(COALESCE(NULLIF(trim(me.display_name), ''), 'An explorer')), _html(v_title)),
           '/malta/admin', 'Review it', v_uid
    FROM users u, users me
    WHERE u.role = 'admin' AND me.id = v_uid;
  END IF;
  RETURN _xp_result(v_uid, v_gain) || jsonb_build_object('id', v_id, 'pending', NOT v_admin);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_spot_photo(UUID, TEXT, INTEGER, INTEGER, TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_spot_photo(UUID, TEXT, INTEGER, INTEGER, TEXT, TEXT) TO authenticated;

-- ── 4. Adding a spot ─────────────────────────────────────────
-- The same proof as a place photo: the Worker signed the path it stored. One uploaded
-- file is a place photo, a spot or a photo of a spot, never two of them (it would pay twice).
CREATE OR REPLACE FUNCTION public.add_spot(p_lat DOUBLE PRECISION, p_lon DOUBLE PRECISION, p_path TEXT,
                                           p_width INTEGER, p_height INTEGER, p_proof TEXT,
                                           p_name TEXT DEFAULT NULL, p_note TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_secret TEXT;
  v_name   TEXT := NULLIF(left(regexp_replace(trim(COALESCE(p_name, '')), '\s+', ' ', 'g'), 60), '');
  v_near   TEXT;
  v_id     UUID;
  v_admin  BOOLEAN := is_admin();
  v_gain   INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_lat IS NULL OR p_lon IS NULL OR p_lat NOT BETWEEN 35.77 AND 36.10 OR p_lon NOT BETWEEN 14.15 AND 14.60 THEN
    RETURN '{"error":"outside_malta"}';
  END IF;
  IF p_path IS NULL OR split_part(p_path, '/', 1) <> v_uid::text
     OR p_path !~ '^[0-9a-f-]{36}/[0-9]{8}-[0-9a-f-]{36}\.(webp|jpg)$'
     OR EXISTS (SELECT 1 FROM place_photos WHERE path = p_path)
     OR EXISTS (SELECT 1 FROM spot_photos WHERE path = p_path) THEN
    RETURN '{"error":"invalid_path"}';
  END IF;
  SELECT decrypted_secret INTO v_secret FROM vault.decrypted_secrets WHERE name = 'place_photo_proof';
  IF v_secret IS NULL OR p_proof IS NULL
     OR encode(extensions.hmac(p_path, v_secret, 'sha256'), 'hex') <> lower(p_proof) THEN
    RETURN '{"error":"not_uploaded"}';
  END IF;
  IF _writes_today(v_uid, 'spot') >= 10 THEN RETURN '{"error":"too_many"}'; END IF;
  IF char_length(v_name) < 2 THEN v_name := NULL; END IF;

  SELECT slug INTO v_near FROM places
  WHERE _metres(p_lat, p_lon, lat, lon) <= 3000
  ORDER BY _metres(p_lat, p_lon, lat, lon) LIMIT 1;

  INSERT INTO spots (user_id, name, note, lat, lon, near_slug, path, width, height)
  VALUES (v_uid, v_name, left(trim(COALESCE(p_note, '')), 500), p_lat, p_lon, v_near, p_path, p_width, p_height)
  RETURNING id INTO v_id;

  IF v_admin THEN
    v_gain := _approve_spot(v_id, v_uid);
  ELSE
    INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
    SELECT u.id, 'info', 'A new spot is waiting for your approval',
           format('<p><strong>%s</strong> added %s.</p>',
                  _html(COALESCE(NULLIF(trim(me.display_name), ''), 'An explorer')), _html(_spot_title(v_name, v_near))),
           '/malta/admin', 'Review it', v_uid
    FROM users u, users me
    WHERE u.role = 'admin' AND me.id = v_uid;
  END IF;
  RETURN _xp_result(v_uid, v_gain) || jsonb_build_object('id', v_id, 'pending', NOT v_admin);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_spot(DOUBLE PRECISION, DOUBLE PRECISION, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_spot(DOUBLE PRECISION, DOUBLE PRECISION, TEXT, INTEGER, INTEGER, TEXT, TEXT, TEXT) TO authenticated;

-- ── 5. Reading spots ─────────────────────────────────────────
-- Every spot on the map: everyone's approved ones, and the caller's own waiting ones.
CREATE OR REPLACE FUNCTION public.map_spots()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'id', s.id, 'lat', s.lat, 'lon', s.lon, 'path', s.path, 'name', s.name,
           'title', _spot_title(s.name, s.near_slug), 'near_slug', s.near_slug,
           'like_count', s.like_count, 'pending', s.approved_at IS NULL, 'mine', s.user_id = auth.uid())
         ORDER BY s.created_at DESC), '[]'::jsonb)
  FROM (SELECT * FROM spots
        WHERE hidden_at IS NULL AND (approved_at IS NOT NULL OR user_id = auth.uid())
        ORDER BY created_at DESC LIMIT 1000) s;
$$;
REVOKE EXECUTE ON FUNCTION public.map_spots() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.map_spots() TO anon, authenticated;

-- One spot's page: the spot, who found it, the place it is near, the photos other explorers
-- added (and the caller's own waiting ones), and its comments.
-- NULL when the caller may not see it (waiting or hidden, and not theirs).
CREATE OR REPLACE FUNCTION public.spot_detail(p_id UUID)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'id', s.id, 'lat', s.lat, 'lon', s.lon, 'path', s.path, 'width', s.width, 'height', s.height,
    'name', s.name, 'title', _spot_title(s.name, s.near_slug), 'note', s.note,
    'like_count', s.like_count, 'created_at', s.created_at,
    'pending', s.approved_at IS NULL, 'hidden', s.hidden_at IS NOT NULL, 'mine', s.user_id = auth.uid(),
    'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'spot' AND l.target_id = s.id),
    'author', _author(s.user_id),
    'near', (SELECT jsonb_build_object('slug', p.slug, 'title', p.title, 'm', round(_metres(s.lat, s.lon, p.lat, p.lon)))
             FROM places p WHERE p.slug = s.near_slug),
    'photos', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                   'id', f.id, 'path', f.path, 'width', f.width, 'height', f.height, 'caption', f.caption,
                   'created_at', f.created_at, 'pending', f.approved_at IS NULL,
                   'mine', f.user_id = auth.uid(), 'author', _author(f.user_id)) ORDER BY f.created_at)
                 FROM spot_photos f
                 WHERE f.spot_id = s.id AND f.hidden_at IS NULL
                   AND (f.approved_at IS NOT NULL OR f.user_id = auth.uid())), '[]'::jsonb),
    'comments', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                   'id', c.id, 'body', c.body, 'created_at', c.created_at,
                   'mine', c.user_id = auth.uid(), 'author', _author(c.user_id)) ORDER BY c.created_at)
                 FROM (SELECT * FROM spot_comments c
                       WHERE c.spot_id = s.id AND (c.hidden_at IS NULL OR c.user_id = auth.uid())
                       ORDER BY c.created_at DESC LIMIT 200) c), '[]'::jsonb)
  )
  FROM spots s
  WHERE s.id = p_id
    AND ((s.approved_at IS NOT NULL AND s.hidden_at IS NULL) OR s.user_id = auth.uid() OR is_admin());
$$;
REVOKE EXECUTE ON FUNCTION public.spot_detail(UUID) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.spot_detail(UUID) TO anon, authenticated;

-- ── 6. Comments ──────────────────────────────────────────────
-- Comment on an approved spot. Its author and everyone who commented before are told
-- (never the person writing), so a conversation brings people back.
CREATE OR REPLACE FUNCTION public.add_spot_comment(p_spot UUID, p_body TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_body  TEXT := left(trim(COALESCE(p_body, '')), 500);
  v_spot  public.spots;
  v_id    UUID;
  v_me    TEXT;
  v_title TEXT;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF v_body = '' THEN RETURN '{"error":"empty"}'; END IF;
  SELECT * INTO v_spot FROM spots WHERE id = p_spot AND approved_at IS NOT NULL AND hidden_at IS NULL;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  IF _writes_today(v_uid, 'comment') >= 50 THEN RETURN '{"error":"too_many"}'; END IF;

  INSERT INTO spot_comments (spot_id, user_id, body) VALUES (p_spot, v_uid, v_body) RETURNING id INTO v_id;

  SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_me FROM users WHERE id = v_uid;
  v_title := _spot_title(v_spot.name, v_spot.near_slug);
  INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
  SELECT t.uid, 'info',
         CASE WHEN t.uid = v_spot.user_id THEN format('%s commented on your spot', v_me)
              ELSE format('%s also commented on %s', v_me, v_title) END,
         format('<p><strong>%s</strong>: %s</p>', _html(v_me),
                _html(CASE WHEN char_length(v_body) > 140 THEN left(v_body, 139) || '…' ELSE v_body END)),
         '/malta/spot?id=' || p_spot, 'Reply', v_uid
  FROM (SELECT v_spot.user_id AS uid
        UNION
        SELECT c.user_id FROM spot_comments c
        WHERE c.spot_id = p_spot AND c.hidden_at IS NULL
        GROUP BY c.user_id ORDER BY 1 LIMIT 20) t
  WHERE t.uid <> v_uid;

  RETURN jsonb_build_object('ok', true, 'comment', jsonb_build_object(
    'id', v_id, 'body', v_body, 'created_at', now(), 'mine', true, 'author', _author(v_uid)));
END $$;
REVOKE EXECUTE ON FUNCTION public.add_spot_comment(UUID, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_spot_comment(UUID, TEXT) TO authenticated;

-- Remove a review, a photo, a spot, a photo of a spot or a comment: its author, or an admin
-- (and for a comment, the author of the spot it is on). An admin removal takes back the XP
-- the post earned. Other explorers' photos of a spot are theirs, so its author cannot take
-- them down with it (an admin can, for a spot that should not be on the map). Returns the
-- storage paths of the removed files (`paths`; `path` is the first) for the caller to delete.
CREATE OR REPLACE FUNCTION public.delete_post(p_type TEXT, p_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_owner UUID;
  v_host  UUID;
  v_slug  TEXT;
  v_path  TEXT;
  v_paths TEXT[] := '{}';
  v_paid  INTEGER := 0;
  v_back  INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type = 'review' THEN
    SELECT user_id, slug INTO v_owner, v_slug FROM place_reviews WHERE id = p_id;
  ELSIF p_type = 'photo' THEN
    SELECT user_id, slug, path, xp_paid INTO v_owner, v_slug, v_path, v_paid FROM place_photos WHERE id = p_id;
  ELSIF p_type = 'spot' THEN
    SELECT user_id, path, xp_paid INTO v_owner, v_path, v_paid FROM spots WHERE id = p_id;
  ELSIF p_type = 'spot_photo' THEN
    SELECT user_id, path, xp_paid INTO v_owner, v_path, v_paid FROM spot_photos WHERE id = p_id;
  ELSIF p_type = 'comment' THEN
    SELECT c.user_id, s.user_id INTO v_owner, v_host FROM spot_comments c JOIN spots s ON s.id = c.spot_id WHERE c.id = p_id;
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF v_owner IS NULL THEN RETURN '{"error":"not_found"}'; END IF;
  IF v_owner <> v_uid AND v_host IS DISTINCT FROM v_uid AND NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;
  IF p_type = 'spot' AND NOT is_admin()
     AND EXISTS (SELECT 1 FROM spot_photos f WHERE f.spot_id = p_id AND f.user_id <> v_uid) THEN
    RETURN '{"error":"others_photos"}';
  END IF;

  IF v_owner <> v_uid AND p_type <> 'comment' AND is_admin() THEN
    v_back := CASE p_type
      WHEN 'review' THEN COALESCE((SELECT sum(xp_gained) FROM xp_events
                          WHERE user_id = v_owner AND action IN ('place_rated', 'place_reviewed') AND ref_id = v_slug), 0)
      ELSE v_paid END;
    IF v_back > 0 THEN PERFORM _grant_xp(v_owner, 'moderation', p_type || ':' || p_id, -v_back); END IF;
    IF p_type = 'photo' THEN
      UPDATE place_visits SET verified = FALSE
      WHERE slug = v_slug AND user_id = v_owner
        AND NOT EXISTS (SELECT 1 FROM place_photos f WHERE f.slug = v_slug AND f.user_id = v_owner
                          AND f.approved_at IS NOT NULL AND f.id <> p_id);
    END IF;
  END IF;

  IF v_path IS NOT NULL THEN v_paths := ARRAY[v_path]; END IF;
  IF p_type = 'spot' THEN
    v_paths := v_paths || ARRAY(SELECT path FROM spot_photos WHERE spot_id = p_id ORDER BY created_at);
    DELETE FROM community_reports WHERE target_type = 'comment' AND target_id IN (SELECT id FROM spot_comments WHERE spot_id = p_id);
    DELETE FROM community_reports WHERE target_type = 'spot_photo' AND target_id IN (SELECT id FROM spot_photos WHERE spot_id = p_id);
  END IF;
  DELETE FROM community_likes   WHERE target_type = p_type AND target_id = p_id;
  DELETE FROM community_reports WHERE target_type = p_type AND target_id = p_id;
  IF p_type = 'review' THEN DELETE FROM place_reviews WHERE id = p_id;
  ELSIF p_type = 'photo' THEN DELETE FROM place_photos WHERE id = p_id;
  ELSIF p_type = 'spot' THEN DELETE FROM spots WHERE id = p_id;       -- its photos and comments go with it
  ELSIF p_type = 'spot_photo' THEN DELETE FROM spot_photos WHERE id = p_id;
  ELSE DELETE FROM spot_comments WHERE id = p_id; END IF;
  RETURN jsonb_build_object('ok', true, 'path', v_path, 'paths', to_jsonb(v_paths));
END $$;
REVOKE EXECUTE ON FUNCTION public.delete_post(TEXT, UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.delete_post(TEXT, UUID) TO authenticated;

-- Like or unlike a review, a photo or a spot. The author earns XP the first time each person likes a post;
-- liking your own does nothing, and unlike + like again pays nothing new.
CREATE OR REPLACE FUNCTION public.toggle_like(p_type TEXT, p_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_author UUID;
  v_liked  BOOLEAN;
  v_count  INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type = 'review' THEN SELECT user_id INTO v_author FROM place_reviews WHERE id = p_id AND hidden_at IS NULL;
  ELSIF p_type = 'photo' THEN SELECT user_id INTO v_author FROM place_photos WHERE id = p_id AND hidden_at IS NULL AND approved_at IS NOT NULL;
  ELSIF p_type = 'spot' THEN SELECT user_id INTO v_author FROM spots WHERE id = p_id AND hidden_at IS NULL AND approved_at IS NOT NULL;
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF v_author IS NULL THEN RETURN '{"error":"not_found"}'; END IF;
  IF v_author = v_uid THEN RETURN '{"error":"own_post"}'; END IF;

  DELETE FROM community_likes WHERE user_id = v_uid AND target_type = p_type AND target_id = p_id;
  IF FOUND THEN
    v_liked := FALSE;
  ELSE
    IF _writes_today(v_uid, 'like') >= 200 THEN RETURN '{"error":"too_many"}'; END IF;
    INSERT INTO community_likes (user_id, target_type, target_id) VALUES (v_uid, p_type, p_id);
    v_liked := TRUE;
    PERFORM _grant_xp(v_author, 'like_received', v_uid::text || ':' || p_id::text);
  END IF;

  SELECT count(*) INTO v_count FROM community_likes WHERE target_type = p_type AND target_id = p_id;
  IF p_type = 'review' THEN UPDATE place_reviews SET like_count = v_count WHERE id = p_id;
  ELSIF p_type = 'photo' THEN UPDATE place_photos SET like_count = v_count WHERE id = p_id;
  ELSE UPDATE spots SET like_count = v_count WHERE id = p_id; END IF;
  RETURN jsonb_build_object('liked', v_liked, 'like_count', v_count);
END $$;
REVOKE EXECUTE ON FUNCTION public.toggle_like(TEXT, UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.toggle_like(TEXT, UUID) TO authenticated;

-- Report a post. Three different people reporting hides it until an admin decides.
CREATE OR REPLACE FUNCTION public.report_post(p_type TEXT, p_id UUID, p_reason TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_n   INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type NOT IN ('review', 'photo', 'spot', 'spot_photo', 'comment') THEN RETURN '{"error":"invalid_type"}'; END IF;
  IF _writes_today(v_uid, 'report') >= 30 THEN RETURN '{"error":"too_many"}'; END IF;
  INSERT INTO community_reports (reporter_id, target_type, target_id, reason)
  VALUES (v_uid, p_type, p_id, left(trim(COALESCE(p_reason, '')), 300))
  ON CONFLICT (reporter_id, target_type, target_id) DO NOTHING;

  SELECT count(*) INTO v_n FROM community_reports WHERE target_type = p_type AND target_id = p_id;
  IF v_n >= 3 THEN
    IF p_type = 'review' THEN UPDATE place_reviews SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id;
    ELSIF p_type = 'photo' THEN UPDATE place_photos SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id;
    ELSIF p_type = 'spot' THEN UPDATE spots SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id;
    ELSIF p_type = 'spot_photo' THEN UPDATE spot_photos SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id;
    ELSE UPDATE spot_comments SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id; END IF;
  END IF;
  RETURN jsonb_build_object('ok', true, 'hidden', v_n >= 3);
END $$;
REVOKE EXECUTE ON FUNCTION public.report_post(TEXT, UUID, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.report_post(TEXT, UUID, TEXT) TO authenticated;

-- Admin: hide or show a post again (show also clears its reports).
CREATE OR REPLACE FUNCTION public.admin_set_post_hidden(p_type TEXT, p_id UUID, p_hidden BOOLEAN)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_type = 'review' THEN
    UPDATE place_reviews SET hidden_at = CASE WHEN p_hidden THEN COALESCE(hidden_at, now()) END WHERE id = p_id;
  ELSIF p_type = 'photo' THEN
    UPDATE place_photos SET hidden_at = CASE WHEN p_hidden THEN COALESCE(hidden_at, now()) END WHERE id = p_id;
  ELSIF p_type = 'spot' THEN
    UPDATE spots SET hidden_at = CASE WHEN p_hidden THEN COALESCE(hidden_at, now()) END WHERE id = p_id;
  ELSIF p_type = 'spot_photo' THEN
    UPDATE spot_photos SET hidden_at = CASE WHEN p_hidden THEN COALESCE(hidden_at, now()) END WHERE id = p_id;
  ELSIF p_type = 'comment' THEN
    UPDATE spot_comments SET hidden_at = CASE WHEN p_hidden THEN COALESCE(hidden_at, now()) END WHERE id = p_id;
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF NOT p_hidden THEN DELETE FROM community_reports WHERE target_type = p_type AND target_id = p_id; END IF;
  RETURN '{"ok":true}';
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_set_post_hidden(TEXT, UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_set_post_hidden(TEXT, UUID, BOOLEAN) TO authenticated;

-- Approve: public, verified visit, XP, and the author is told (p_feature also puts it in
-- the place's gallery, in the same notification). Not approved: the post is removed (it
-- never paid anything) and the author is told why; the caller deletes the files with the
-- returned path. An approved photo is removed with delete_post instead.
CREATE OR REPLACE FUNCTION public.admin_review_photo(p_id UUID, p_approve BOOLEAN, p_note TEXT DEFAULT '',
                                                     p_feature BOOLEAN DEFAULT FALSE)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_photo public.place_photos;
  v_title TEXT;
  v_gain  INTEGER;
  v_feat  INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;
  SELECT * INTO v_photo FROM place_photos WHERE id = p_id FOR UPDATE;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  SELECT title INTO v_title FROM places WHERE slug = v_photo.slug;

  IF p_approve THEN
    IF v_photo.approved_at IS NOT NULL THEN
      RETURN jsonb_build_object('ok', true, 'approved', true, 'gained', 0);
    END IF;
    v_gain := _approve_photo(p_id, auth.uid());
    IF p_feature THEN v_feat := _feature_photo(p_id, auth.uid()); END IF;
    v_gain := v_gain + COALESCE(v_feat, 0);
    PERFORM _notify(v_photo.user_id, 'achievement',
      format(CASE WHEN v_feat IS NULL THEN 'Your photo of %s is approved' ELSE 'Your photo of %s is approved and in the gallery' END, v_title),
      CASE
        WHEN v_feat IS NOT NULL
          THEN format('<p>It is now one of the main photos of %s, with your name on it, and counts as a verified visit.%s</p>',
                      _html(v_title), CASE WHEN v_gain > 0 THEN format(' You earned <strong>+%s XP</strong>.', v_gain) ELSE '' END)
        WHEN v_gain > 0
          THEN format('<p>%s now counts as a verified visit. You earned <strong>+%s XP</strong>.</p>', _html(v_title), v_gain)
        ELSE format('<p>It is now on the %s page for everyone to see.</p>', _html(v_title)) END,
      '/malta/locations/' || v_photo.slug, 'See it');
    RETURN jsonb_build_object('ok', true, 'approved', true, 'featured', v_feat IS NOT NULL, 'gained', v_gain);
  END IF;

  IF v_photo.approved_at IS NOT NULL THEN RETURN '{"error":"already_approved"}'; END IF;
  DELETE FROM community_likes   WHERE target_type = 'photo' AND target_id = p_id;
  DELETE FROM community_reports WHERE target_type = 'photo' AND target_id = p_id;
  DELETE FROM place_photos WHERE id = p_id;
  PERFORM _notify(v_photo.user_id, 'info', format('Your photo of %s was not approved', v_title),
    format('<p>%s</p>', _html(COALESCE(NULLIF(trim(p_note), ''),
      'Photos need to show the place itself, taken by you. You are welcome to post another one.'))),
    '/malta/locations/' || v_photo.slug, 'Post another');
  RETURN jsonb_build_object('ok', true, 'approved', false, 'path', v_photo.path);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_review_photo(UUID, BOOLEAN, TEXT, BOOLEAN) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_review_photo(UUID, BOOLEAN, TEXT, BOOLEAN) TO authenticated;

-- An approved photo into the place's gallery (the author is told, +50 XP the first time),
-- or out of it again (the XP stays: it was a good photo).
CREATE OR REPLACE FUNCTION public.admin_feature_photo(p_id UUID, p_featured BOOLEAN)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_photo public.place_photos;
  v_title TEXT;
  v_gain  INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;
  SELECT * INTO v_photo FROM place_photos WHERE id = p_id FOR UPDATE;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  IF NOT p_featured THEN
    UPDATE place_photos SET featured_at = NULL, featured_by = NULL WHERE id = p_id;
    RETURN jsonb_build_object('ok', true, 'featured', false);
  END IF;
  IF v_photo.approved_at IS NULL THEN RETURN '{"error":"not_approved"}'; END IF;
  IF v_photo.hidden_at IS NOT NULL THEN RETURN '{"error":"hidden"}'; END IF;

  v_gain := _feature_photo(p_id, auth.uid());
  IF v_gain IS NOT NULL AND v_photo.user_id <> auth.uid() THEN
    SELECT title INTO v_title FROM places WHERE slug = v_photo.slug;
    PERFORM _notify(v_photo.user_id, 'achievement', format('Your photo of %s is in the gallery', v_title),
      format('<p>It is now one of the main photos of %s, with your name on it.%s</p>', _html(v_title),
             CASE WHEN v_gain > 0 THEN format(' You earned <strong>+%s XP</strong>.', v_gain) ELSE '' END),
      '/malta/locations/' || v_photo.slug, 'See it');
  END IF;
  RETURN jsonb_build_object('ok', true, 'featured', true, 'gained', COALESCE(v_gain, 0));
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_feature_photo(UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_feature_photo(UUID, BOOLEAN) TO authenticated;

-- ── 8. Admin review ──────────────────────────────────────────
-- Approve: on everyone's map, XP, and the author is told. p_name names (or renames) it,
-- for a spot its author left unnamed. Not approved: removed (it never paid anything), the
-- author is told why, and the caller deletes the files with the returned path. An
-- approved spot is removed with delete_post instead.
CREATE OR REPLACE FUNCTION public.admin_review_spot(p_id UUID, p_approve BOOLEAN, p_note TEXT DEFAULT '',
                                                    p_name TEXT DEFAULT NULL)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_spot  public.spots;
  v_name  TEXT := NULLIF(left(regexp_replace(trim(COALESCE(p_name, '')), '\s+', ' ', 'g'), 60), '');
  v_title TEXT;
  v_gain  INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;
  SELECT * INTO v_spot FROM spots WHERE id = p_id FOR UPDATE;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  IF char_length(v_name) >= 2 THEN UPDATE spots SET name = v_name WHERE id = p_id; v_spot.name := v_name; END IF;
  v_title := _spot_title(v_spot.name, v_spot.near_slug);

  IF p_approve THEN
    IF v_spot.approved_at IS NOT NULL THEN
      RETURN jsonb_build_object('ok', true, 'approved', true, 'gained', 0, 'title', v_title);
    END IF;
    v_gain := _approve_spot(p_id, auth.uid());
    IF v_spot.user_id <> auth.uid() THEN
      PERFORM _notify(v_spot.user_id, 'achievement', 'Your spot is on the map',
        format('<p>%s is now on the Malta map for everyone, with your name on it.%s</p>', _html(v_title),
               CASE WHEN v_gain > 0 THEN format(' You earned <strong>+%s XP</strong>.', v_gain) ELSE '' END),
        '/malta/spot?id=' || p_id, 'See it');
    END IF;
    RETURN jsonb_build_object('ok', true, 'approved', true, 'gained', v_gain, 'title', v_title);
  END IF;

  IF v_spot.approved_at IS NOT NULL THEN RETURN '{"error":"already_approved"}'; END IF;
  DELETE FROM community_likes   WHERE target_type = 'spot' AND target_id = p_id;
  DELETE FROM community_reports WHERE target_type = 'spot' AND target_id = p_id;
  DELETE FROM spots WHERE id = p_id;
  PERFORM _notify(v_spot.user_id, 'info', 'Your spot was not added to the map',
    format('<p>%s</p>', _html(COALESCE(NULLIF(trim(p_note), ''),
      'Spots need a photo you took of a place in Malta worth visiting. You are welcome to add another one.'))),
    '/malta/add-spot', 'Add another');
  RETURN jsonb_build_object('ok', true, 'approved', false, 'path', v_spot.path);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_review_spot(UUID, BOOLEAN, TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_review_spot(UUID, BOOLEAN, TEXT, TEXT) TO authenticated;

-- Admin: a waiting photo of a spot. Approve: public, credited, its author paid (once per spot)
-- and told, the spot's author told too. Not approved: removed, its author told why, and the
-- caller deletes the file with the returned path.
CREATE OR REPLACE FUNCTION public.admin_review_spot_photo(p_id UUID, p_approve BOOLEAN, p_note TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_photo public.spot_photos;
  v_title TEXT;
  v_gain  INTEGER;
BEGIN
  IF auth.uid() IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;
  SELECT * INTO v_photo FROM spot_photos WHERE id = p_id FOR UPDATE;
  IF NOT FOUND THEN RETURN '{"error":"not_found"}'; END IF;
  SELECT _spot_title(name, near_slug) INTO v_title FROM spots WHERE id = v_photo.spot_id;

  IF p_approve THEN
    IF v_photo.approved_at IS NOT NULL THEN RETURN '{"ok":true,"approved":true,"gained":0}'; END IF;
    v_gain := _approve_spot_photo(p_id, auth.uid());
    IF v_photo.user_id <> auth.uid() THEN
      PERFORM _notify(v_photo.user_id, 'achievement', 'Your photo is on the map',
        format('<p>Your photo of %s is up, with your name on it.%s</p>', _html(v_title),
               CASE WHEN v_gain > 0 THEN format(' You earned <strong>+%s XP</strong>.', v_gain) ELSE '' END),
        '/malta/spot?id=' || v_photo.spot_id, 'See it');
    END IF;
    RETURN jsonb_build_object('ok', true, 'approved', true, 'gained', v_gain);
  END IF;

  IF v_photo.approved_at IS NOT NULL THEN RETURN '{"error":"already_approved"}'; END IF;
  DELETE FROM community_reports WHERE target_type = 'spot_photo' AND target_id = p_id;
  DELETE FROM spot_photos WHERE id = p_id;
  PERFORM _notify(v_photo.user_id, 'info', 'Your photo was not added',
    format('<p>%s</p>', _html(COALESCE(NULLIF(trim(p_note), ''),
      'Photos of a spot need to be ones you took there. You are welcome to add another one.'))),
    '/malta/spot?id=' || v_photo.spot_id, 'Open the spot');
  RETURN jsonb_build_object('ok', true, 'approved', false, 'path', v_photo.path);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_review_spot_photo(UUID, BOOLEAN, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_review_spot_photo(UUID, BOOLEAN, TEXT) TO authenticated;

-- Admin: the moderation queue, waiting posts first (oldest first), then reported ones. A
-- waiting spot says when it may be a copy of one already on the map (`near_spot`, within
-- 150 m) or of a map place (`at_place`, within 100 m), so the admin can point its author
-- to adding their photo there instead.
CREATE OR REPLACE FUNCTION public.admin_community_queue(p_limit INTEGER DEFAULT 60)
RETURNS JSONB LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  RETURN COALESCE((SELECT jsonb_agg(x ORDER BY (x->>'pending')::boolean DESC,
                                      CASE WHEN (x->>'pending')::boolean THEN at END ASC,
                                      (x->>'reports')::int DESC, at DESC) FROM (
    SELECT * FROM (
      SELECT jsonb_build_object('type', 'photo', 'id', p.id, 'slug', p.slug, 'path', p.path, 'caption', p.caption,
               'width', p.width, 'height', p.height,
               'created_at', p.created_at, 'hidden', p.hidden_at IS NOT NULL, 'pending', p.approved_at IS NULL,
               'featured', p.featured_at IS NOT NULL, 'author', _author(p.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'photo' AND c.target_id = p.id)) AS x,
             p.created_at AS at
      FROM place_photos p
      UNION ALL
      SELECT jsonb_build_object('type', 'review', 'id', r.id, 'slug', r.slug, 'rating', r.rating, 'body', r.body,
               'created_at', r.created_at, 'hidden', r.hidden_at IS NOT NULL, 'pending', false,
               'author', _author(r.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'review' AND c.target_id = r.id)),
             r.created_at
      FROM place_reviews r
      UNION ALL
      SELECT jsonb_build_object('type', 'spot', 'id', s.id, 'slug', s.near_slug, 'path', s.path,
               'name', s.name, 'title', _spot_title(s.name, s.near_slug), 'note', s.note,
               'lat', s.lat, 'lon', s.lon, 'width', s.width, 'height', s.height,
               'created_at', s.created_at, 'hidden', s.hidden_at IS NOT NULL, 'pending', s.approved_at IS NULL,
               'author', _author(s.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'spot' AND c.target_id = s.id),
               'near_spot', CASE WHEN s.approved_at IS NULL THEN (
                 SELECT jsonb_build_object('id', o.id, 'title', _spot_title(o.name, o.near_slug),
                                           'm', round(_metres(s.lat, s.lon, o.lat, o.lon)))
                 FROM spots o
                 WHERE o.id <> s.id AND o.approved_at IS NOT NULL AND o.hidden_at IS NULL
                   AND _metres(s.lat, s.lon, o.lat, o.lon) <= 150
                 ORDER BY _metres(s.lat, s.lon, o.lat, o.lon) LIMIT 1) END,
               'at_place', CASE WHEN s.approved_at IS NULL THEN (
                 SELECT jsonb_build_object('slug', p.slug, 'title', p.title, 'm', round(_metres(s.lat, s.lon, p.lat, p.lon)))
                 FROM places p WHERE _metres(s.lat, s.lon, p.lat, p.lon) <= 100
                 ORDER BY _metres(s.lat, s.lon, p.lat, p.lon) LIMIT 1) END),
             s.created_at
      FROM spots s
      UNION ALL
      SELECT jsonb_build_object('type', 'spot_photo', 'id', f.id, 'spot_id', f.spot_id, 'slug', s.near_slug,
               'path', f.path, 'caption', f.caption, 'width', f.width, 'height', f.height,
               'title', _spot_title(s.name, s.near_slug),
               'created_at', f.created_at, 'hidden', f.hidden_at IS NOT NULL, 'pending', f.approved_at IS NULL,
               'author', _author(f.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'spot_photo' AND c.target_id = f.id)),
             f.created_at
      FROM spot_photos f JOIN spots s ON s.id = f.spot_id
      UNION ALL
      SELECT jsonb_build_object('type', 'comment', 'id', c.id, 'spot_id', c.spot_id, 'body', c.body,
               'title', (SELECT _spot_title(s.name, s.near_slug) FROM spots s WHERE s.id = c.spot_id),
               'created_at', c.created_at, 'hidden', c.hidden_at IS NOT NULL, 'pending', false,
               'author', _author(c.user_id),
               'reports', (SELECT count(*) FROM community_reports r WHERE r.target_type = 'comment' AND r.target_id = c.id)),
             c.created_at
      FROM spot_comments c
      WHERE c.hidden_at IS NOT NULL
         OR EXISTS (SELECT 1 FROM community_reports r WHERE r.target_type = 'comment' AND r.target_id = c.id)
    ) u ORDER BY (x->>'pending')::boolean DESC, at DESC LIMIT LEAST(p_limit, 200)) t), '[]'::jsonb);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_community_queue(INTEGER) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_community_queue(INTEGER) TO authenticated;

-- "I've been here". Checked in within 400 m of the spot (measured here, from the
-- server's copy of the place) pays the on-site bonus on top; marking it later from
-- the sofa pays the base. A later on-site check-in upgrades an earlier mark.
CREATE OR REPLACE FUNCTION public.mark_visited(p_slug TEXT, p_lat DOUBLE PRECISION DEFAULT NULL, p_lon DOUBLE PRECISION DEFAULT NULL)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_place  public.places;
  v_onsite BOOLEAN := FALSE;
  v_gain   INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  SELECT * INTO v_place FROM places WHERE slug = p_slug;
  IF NOT FOUND THEN RETURN '{"error":"unknown_place"}'; END IF;

  IF p_lat IS NOT NULL AND p_lon IS NOT NULL THEN
    v_onsite := 2 * 6371000 * asin(sqrt(
        power(sin(radians(p_lat - v_place.lat) / 2), 2)
      + cos(radians(v_place.lat)) * cos(radians(p_lat)) * power(sin(radians(p_lon - v_place.lon) / 2), 2)
    )) <= 400;
  END IF;

  INSERT INTO place_visits (slug, user_id, onsite) VALUES (p_slug, v_uid, v_onsite)
  ON CONFLICT (slug, user_id) DO UPDATE SET onsite = place_visits.onsite OR EXCLUDED.onsite;

  v_gain := _grant_xp(v_uid, 'place_visited', p_slug);
  IF v_onsite THEN v_gain := v_gain + _grant_xp(v_uid, 'place_visited_onsite', p_slug); END IF;
  RETURN _xp_result(v_uid, v_gain)
      || jsonb_build_object('visited', true,
                            'onsite', (SELECT onsite FROM place_visits WHERE slug = p_slug AND user_id = v_uid));
END $$;
REVOKE EXECUTE ON FUNCTION public.mark_visited(TEXT, DOUBLE PRECISION, DOUBLE PRECISION) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.mark_visited(TEXT, DOUBLE PRECISION, DOUBLE PRECISION) TO authenticated;

-- Undo "I've been here". The XP stays (and is never paid twice).
-- A visit verified by an approved photo stays: an admin saw the proof.
CREATE OR REPLACE FUNCTION public.unmark_visited(p_slug TEXT)
RETURNS JSONB LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  DELETE FROM place_visits WHERE slug = p_slug AND user_id = auth.uid() AND NOT verified;
  SELECT CASE WHEN EXISTS (SELECT 1 FROM place_visits WHERE slug = p_slug AND user_id = auth.uid())
    THEN '{"visited":true,"verified":true}'::jsonb ELSE '{"visited":false}'::jsonb END;
$$;
REVOKE EXECUTE ON FUNCTION public.unmark_visited(TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.unmark_visited(TEXT) TO authenticated;


-- ── 7. Leaderboard: all time or this month ───────────────────
-- All time favours whoever joined first (and, until today, whoever left a tab
-- open), so a month view gives a new explorer a race they can win.
DROP FUNCTION IF EXISTS public.get_leaderboard(INTEGER);
CREATE OR REPLACE FUNCTION public.get_leaderboard(p_limit INTEGER DEFAULT 50, p_period TEXT DEFAULT 'all')
RETURNS TABLE (rank BIGINT, user_id UUID, display_name TEXT, photo_url TEXT, level INTEGER, xp INTEGER)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH scored AS (
    SELECT u.id, u.display_name, u.photo_url, u.level, u.created_at,
           CASE WHEN p_period = 'month'
                THEN COALESCE((SELECT sum(e.xp_gained) FROM xp_events e
                               WHERE e.user_id = u.id AND e.earned_at >= date_trunc('month', now())), 0)::INTEGER
                ELSE u.xp END AS score
    FROM users u
    WHERE u.role <> 'admin'
  )
  SELECT ROW_NUMBER() OVER (ORDER BY score DESC, created_at ASC)::BIGINT,
         id, COALESCE(NULLIF(trim(display_name), ''), 'Explorer'), photo_url, level, score
  FROM scored
  WHERE score > 0
  ORDER BY score DESC, created_at ASC
  LIMIT LEAST(p_limit, 100);
$$;
REVOKE EXECUTE ON FUNCTION public.get_leaderboard(INTEGER, TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.get_leaderboard(INTEGER, TEXT) TO anon, authenticated;


-- ── Malta Mates (2026-12-29-malta-mates.sql) ─────────────────
-- Every new explorer starts with the creator as their first mate, both ways.
CREATE OR REPLACE FUNCTION public._first_mate()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_creator UUID := _creator();
BEGIN
  IF v_creator IS NOT NULL AND v_creator <> NEW.id THEN
    INSERT INTO mates (user_id, mate_id) VALUES (NEW.id, v_creator), (v_creator, NEW.id)
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public._first_mate() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_users_first_mate ON public.users;
CREATE TRIGGER trg_users_first_mate AFTER INSERT ON public.users
  FOR EACH ROW EXECUTE FUNCTION public._first_mate();

-- Add someone as a Malta Mate. They are told (an invitation to add back, or that you are now
-- mates), at most once a day for the same thing, so adding and removing never floods anyone.
CREATE OR REPLACE FUNCTION public.add_mate(p_user UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_name  TEXT;
  v_back  BOOLEAN;
  v_title TEXT;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_user IS NULL OR p_user = v_uid THEN RETURN '{"error":"invalid_mate"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM users WHERE id = p_user) THEN RETURN '{"error":"not_found"}'; END IF;
  IF EXISTS (SELECT 1 FROM mates WHERE user_id = v_uid AND mate_id = p_user) THEN
    RETURN jsonb_build_object('ok', true, 'status', _mate_status(v_uid, p_user));
  END IF;
  IF (SELECT count(*) FROM mates WHERE user_id = v_uid AND created_at > now() - INTERVAL '1 day') >= 50 THEN
    RETURN '{"error":"too_many"}';
  END IF;

  INSERT INTO mates (user_id, mate_id) VALUES (v_uid, p_user);
  v_back := EXISTS (SELECT 1 FROM mates WHERE user_id = p_user AND mate_id = v_uid);
  SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_name FROM users WHERE id = v_uid;
  v_title := CASE WHEN v_back THEN format('You and %s are Malta Mates', v_name)
                  ELSE format('%s added you as a Malta Mate', v_name) END;
  IF NOT EXISTS (SELECT 1 FROM notifications WHERE target_user = p_user AND created_by = v_uid
                   AND title = v_title AND created_at > now() - INTERVAL '1 day') THEN
    PERFORM _notify(p_user, CASE WHEN v_back THEN 'achievement' ELSE 'info' END, v_title,
      CASE WHEN v_back THEN '<p>You will hear when they find a new spot or post a photo, and see their finds under Mates on Explorers.</p>'
           ELSE '<p>Add them back and you are mates: you hear about each other''s new spots and photos.</p>' END,
      '/malta/passport?id=' || v_uid, CASE WHEN v_back THEN 'See their passport' ELSE 'Add them back' END);
  END IF;
  RETURN jsonb_build_object('ok', true, 'status', CASE WHEN v_back THEN 'mates' ELSE 'added' END);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_mate(UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_mate(UUID) TO authenticated;

-- Remove a mate, or turn down someone who added you: no link either way any more.
CREATE OR REPLACE FUNCTION public.remove_mate(p_user UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid();
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  DELETE FROM mates WHERE (user_id = v_uid AND mate_id = p_user) OR (user_id = p_user AND mate_id = v_uid);
  RETURN '{"ok":true,"status":"none"}';
END $$;
REVOKE EXECUTE ON FUNCTION public.remove_mate(UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.remove_mate(UUID) TO authenticated;

-- My mates (oldest friendship first), who added me and is waiting for me to add them back,
-- and whom I added who has not added me yet.
CREATE OR REPLACE FUNCTION public.my_mates()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'mates', COALESCE((SELECT jsonb_agg(_author(m.mate_id) || jsonb_build_object('since', m.since) ORDER BY m.since, m.mate_id)
                       FROM _mates_of(auth.uid()) m), '[]'::jsonb),
    'added_you', COALESCE((SELECT jsonb_agg(_author(a.user_id) || jsonb_build_object('since', a.created_at) ORDER BY a.created_at DESC)
                           FROM mates a
                           WHERE a.mate_id = auth.uid()
                             AND NOT EXISTS (SELECT 1 FROM mates b WHERE b.user_id = auth.uid() AND b.mate_id = a.user_id)), '[]'::jsonb),
    'added', COALESCE((SELECT jsonb_agg(_author(a.mate_id) || jsonb_build_object('since', a.created_at) ORDER BY a.created_at DESC)
                       FROM mates a
                       WHERE a.user_id = auth.uid()
                         AND NOT EXISTS (SELECT 1 FROM mates b WHERE b.user_id = a.mate_id AND b.mate_id = auth.uid())), '[]'::jsonb)
  ) WHERE auth.uid() IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION public.my_mates() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_mates() TO authenticated;

-- A spot, a photo of a spot or a place photo just went public: tell its author's mates, at most
-- one of these a day from the same person (told apart from comments and mate requests by their
-- button, 'Take a look'), and never the admins (their queue shows it all).
CREATE OR REPLACE FUNCTION public._tell_mates()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_name  TEXT;
  v_title TEXT;
  v_body  TEXT;
  v_url   TEXT;
BEGIN
  IF OLD.approved_at IS NOT NULL OR NEW.approved_at IS NULL OR NEW.hidden_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_name FROM users WHERE id = NEW.user_id;
  IF TG_TABLE_NAME = 'spots' THEN
    v_title := format('%s found a new spot', v_name);
    v_body  := format('<p>%s is on the map now.</p>', _html(_spot_title(NEW.name, NEW.near_slug)));
    v_url   := '/malta/spot?id=' || NEW.id;
  ELSIF TG_TABLE_NAME = 'spot_photos' THEN
    v_title := format('%s added a photo of a spot', v_name);
    SELECT format('<p>A new photo of %s.</p>', _html(_spot_title(s.name, s.near_slug))) INTO v_body FROM spots s WHERE s.id = NEW.spot_id;
    v_url   := '/malta/spot?id=' || NEW.spot_id;
  ELSE
    v_title := format('%s posted a photo', v_name);
    SELECT format('<p>A new photo of %s.</p>', _html(p.title)) INTO v_body FROM places p WHERE p.slug = NEW.slug;
    v_url   := '/malta/locations/' || NEW.slug;
  END IF;
  INSERT INTO notifications (target_user, type, title, body, action_url, action_label, created_by)
  SELECT m.mate_id, 'info', v_title, v_body, v_url, 'Take a look', NEW.user_id
  FROM _mates_of(NEW.user_id) m JOIN users r ON r.id = m.mate_id
  WHERE r.role IS DISTINCT FROM 'admin'
    AND NOT EXISTS (SELECT 1 FROM notifications n
                    WHERE n.target_user = m.mate_id AND n.created_by = NEW.user_id
                      AND n.action_label = 'Take a look' AND n.created_at > now() - INTERVAL '20 hours');
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public._tell_mates() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_spots_tell_mates ON public.spots;
CREATE TRIGGER trg_spots_tell_mates AFTER UPDATE OF approved_at ON public.spots
  FOR EACH ROW EXECUTE FUNCTION public._tell_mates();
DROP TRIGGER IF EXISTS trg_spot_photos_tell_mates ON public.spot_photos;
CREATE TRIGGER trg_spot_photos_tell_mates AFTER UPDATE OF approved_at ON public.spot_photos
  FOR EACH ROW EXECUTE FUNCTION public._tell_mates();
DROP TRIGGER IF EXISTS trg_place_photos_tell_mates ON public.place_photos;
CREATE TRIGGER trg_place_photos_tell_mates AFTER UPDATE OF approved_at ON public.place_photos
  FOR EACH ROW EXECUTE FUNCTION public._tell_mates();
