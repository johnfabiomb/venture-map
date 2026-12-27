-- ============================================================
-- Venture Map · 2026-12-27 · Community, XP for taking part, one level rule,
-- and the write holes closed.
--
-- Apply ONCE to the map project (gaivtfmxcngjndadaelz), then apply
-- supabase/map-places.sql (generated). Idempotent: safe to re-run.
-- schema.sql carries the same end state for a fresh database.
--
-- Do NOT re-run the whole schema.sql on the live database instead: its seed
-- section resets location_aggregate_stats to the baseline numbers.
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

CREATE OR REPLACE FUNCTION public.users_sync_level()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.level := public.level_for_xp(COALESCE(NEW.xp, 0));
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_users_sync_level ON public.users;
CREATE TRIGGER trg_users_sync_level
  BEFORE INSERT OR UPDATE OF xp ON public.users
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
  lon   DOUBLE PRECISION NOT NULL
);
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
  ('photo_posted',         25, FALSE, 3,    200, FALSE, 20, 'Post a photo (3 per place)'),
  ('place_reviewed',       30, TRUE,  NULL, NULL, FALSE, 30, 'Write a review (40+ characters)'),
  ('place_rated',          10, TRUE,  NULL, NULL, FALSE, 31, 'Rate a place'),
  ('like_received',         5, TRUE,  NULL, 50,  FALSE, 40, 'Someone likes your photo or review'),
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
                   'place_visited','place_visited_onsite','place_rated','place_reviewed','like_received');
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
  path       TEXT        NOT NULL UNIQUE,       -- place-photos bucket: {user_id}/{uuid}.webp
  width      INTEGER,
  height     INTEGER,
  caption    TEXT        NOT NULL DEFAULT '' CHECK (char_length(caption) <= 200),
  like_count INTEGER     NOT NULL DEFAULT 0,
  hidden_at  TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS place_photos_slug ON public.place_photos (slug, created_at DESC);
CREATE INDEX IF NOT EXISTS place_photos_recent ON public.place_photos (created_at DESC);

CREATE TABLE IF NOT EXISTS public.place_visits (
  slug       TEXT        NOT NULL,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  onsite     BOOLEAN     NOT NULL DEFAULT FALSE, -- checked in within 400 m of the spot
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (slug, user_id)
);
CREATE INDEX IF NOT EXISTS place_visits_user ON public.place_visits (user_id);

CREATE TABLE IF NOT EXISTS public.community_likes (
  user_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  target_type TEXT        NOT NULL CHECK (target_type IN ('review', 'photo')),
  target_id   UUID        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, target_type, target_id)
);

CREATE TABLE IF NOT EXISTS public.community_reports (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  target_type TEXT        NOT NULL CHECK (target_type IN ('review', 'photo')),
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
  USING (hidden_at IS NULL OR user_id = auth.uid() OR public.is_admin());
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

-- Photos: a public bucket, each person writes only inside their own folder.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('place-photos', 'place-photos', TRUE, 3145728, ARRAY['image/webp', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE SET public = TRUE,
  file_size_limit = EXCLUDED.file_size_limit, allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "place-photos: public read" ON storage.objects;
CREATE POLICY "place-photos: public read" ON storage.objects FOR SELECT
  USING (bucket_id = 'place-photos');
DROP POLICY IF EXISTS "place-photos: upload own folder" ON storage.objects;
CREATE POLICY "place-photos: upload own folder" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'place-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "place-photos: delete own or admin" ON storage.objects;
CREATE POLICY "place-photos: delete own or admin" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'place-photos'
         AND ((storage.foldername(name))[1] = auth.uid()::text OR public.is_admin()));


-- ── 6. Community RPCs ────────────────────────────────────────

-- Who wrote it, in the shape every read below returns.
CREATE OR REPLACE FUNCTION public._author(p_uid UUID)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('id', u.id, 'name', COALESCE(NULLIF(trim(u.display_name), ''), 'Explorer'),
                            'photo', u.photo_url, 'level', u.level, 'admin', u.role = 'admin')
  FROM users u WHERE u.id = p_uid;
$$;
REVOKE ALL ON FUNCTION public._author(UUID) FROM PUBLIC, anon, authenticated;

-- How many of today's writes of one kind a person has made (anti-spam limits).
CREATE OR REPLACE FUNCTION public._writes_today(p_uid UUID, p_kind TEXT)
RETURNS INTEGER LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE p_kind
    WHEN 'review' THEN (SELECT count(*) FROM place_reviews WHERE user_id = p_uid AND updated_at > now() - INTERVAL '1 day')
    WHEN 'photo'  THEN (SELECT count(*) FROM place_photos  WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'report' THEN (SELECT count(*) FROM community_reports WHERE reporter_id = p_uid AND created_at > now() - INTERVAL '1 day')
    WHEN 'like'   THEN (SELECT count(*) FROM community_likes WHERE user_id = p_uid AND created_at > now() - INTERVAL '1 day')
    ELSE 0 END::INTEGER;
$$;
REVOKE ALL ON FUNCTION public._writes_today(UUID, TEXT) FROM PUBLIC, anon, authenticated;

-- Everything one place page needs, in one call.
CREATE OR REPLACE FUNCTION public.place_community(p_slug TEXT, p_limit INTEGER DEFAULT 30)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'summary', jsonb_build_object(
      'rating_avg',   (SELECT round(avg(rating)::numeric, 1) FROM place_reviews WHERE slug = p_slug AND hidden_at IS NULL),
      'rating_count', (SELECT count(*) FROM place_reviews WHERE slug = p_slug AND hidden_at IS NULL),
      'photo_count',  (SELECT count(*) FROM place_photos  WHERE slug = p_slug AND hidden_at IS NULL),
      'visit_count',  (SELECT count(*) FROM place_visits  WHERE slug = p_slug)
    ),
    'mine', CASE WHEN auth.uid() IS NULL THEN NULL ELSE jsonb_build_object(
      'review',  (SELECT jsonb_build_object('id', r.id, 'rating', r.rating, 'body', r.body)
                  FROM place_reviews r WHERE r.slug = p_slug AND r.user_id = auth.uid()),
      'visited', EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = p_slug AND v.user_id = auth.uid()),
      'onsite',  EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = p_slug AND v.user_id = auth.uid() AND v.onsite),
      'photo_xp_left', GREATEST(0, 3 - (SELECT count(*) FROM xp_events e
                         WHERE e.user_id = auth.uid() AND e.action = 'photo_posted' AND e.ref_id = p_slug))
    ) END,
    'photos', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', p.id, 'path', p.path, 'width', p.width, 'height', p.height,
               'caption', p.caption, 'like_count', p.like_count, 'created_at', p.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'author', _author(p.user_id)) AS x
      FROM place_photos p WHERE p.slug = p_slug AND p.hidden_at IS NULL
      ORDER BY p.created_at DESC LIMIT LEAST(p_limit, 60)) t), '[]'::jsonb),
    'reviews', COALESCE((SELECT jsonb_agg(x ORDER BY (x->>'like_count')::int DESC, x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', r.id, 'rating', r.rating, 'body', r.body, 'like_count', r.like_count,
               'created_at', r.created_at, 'edited', r.updated_at > r.created_at + INTERVAL '1 minute',
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'review' AND l.target_id = r.id),
               'visited', EXISTS (SELECT 1 FROM place_visits v WHERE v.slug = r.slug AND v.user_id = r.user_id),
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
         (SELECT count(*) FROM place_photos  f WHERE f.slug = p.slug AND f.hidden_at IS NULL)
  FROM places p;
$$;
REVOKE EXECUTE ON FUNCTION public.place_ratings() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.place_ratings() TO anon, authenticated;

-- The newest photos and reviews across Malta (the Explorers feed).
CREATE OR REPLACE FUNCTION public.community_feed(p_limit INTEGER DEFAULT 30, p_before TIMESTAMPTZ DEFAULT NULL)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(x ORDER BY x->>'created_at' DESC), '[]'::jsonb) FROM (
    SELECT * FROM (
      SELECT jsonb_build_object('type', 'photo', 'id', p.id, 'slug', p.slug, 'path', p.path,
               'width', p.width, 'height', p.height, 'caption', p.caption, 'like_count', p.like_count,
               'created_at', p.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'author', _author(p.user_id)) AS x, p.created_at AS at
      FROM place_photos p
      WHERE p.hidden_at IS NULL AND (p_before IS NULL OR p.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'review', 'id', r.id, 'slug', r.slug, 'rating', r.rating,
               'body', r.body, 'like_count', r.like_count, 'created_at', r.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'review' AND l.target_id = r.id),
               'author', _author(r.user_id)), r.created_at
      FROM place_reviews r
      WHERE r.hidden_at IS NULL AND (p_before IS NULL OR r.created_at < p_before)
    ) u ORDER BY at DESC LIMIT LEAST(p_limit, 60)
  ) t;
$$;
REVOKE EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) TO anon, authenticated;

-- One person's own footprint: visited places and what they posted (the Me page).
CREATE OR REPLACE FUNCTION public.my_community()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'visited', COALESCE((SELECT jsonb_agg(jsonb_build_object('slug', v.slug, 'onsite', v.onsite, 'at', v.created_at) ORDER BY v.created_at DESC)
                         FROM place_visits v WHERE v.user_id = auth.uid()), '[]'::jsonb),
    'reviews', (SELECT count(*) FROM place_reviews WHERE user_id = auth.uid()),
    'photos',  (SELECT count(*) FROM place_photos  WHERE user_id = auth.uid()),
    'likes',   (SELECT COALESCE(sum(like_count), 0) FROM (
                  SELECT like_count FROM place_reviews WHERE user_id = auth.uid()
                  UNION ALL SELECT like_count FROM place_photos WHERE user_id = auth.uid()) t)
  ) WHERE auth.uid() IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION public.my_community() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_community() TO authenticated;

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

-- Register a photo already uploaded to the person's own folder in place-photos.
CREATE OR REPLACE FUNCTION public.add_place_photo(p_slug TEXT, p_path TEXT, p_width INTEGER, p_height INTEGER, p_caption TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_id  UUID;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM places WHERE slug = p_slug) THEN RETURN '{"error":"unknown_place"}'; END IF;
  IF p_path IS NULL OR split_part(p_path, '/', 1) <> v_uid::text THEN RETURN '{"error":"invalid_path"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM storage.objects WHERE bucket_id = 'place-photos' AND name = p_path) THEN
    RETURN '{"error":"not_uploaded"}';
  END IF;
  IF _writes_today(v_uid, 'photo') >= 20 THEN RETURN '{"error":"too_many"}'; END IF;

  INSERT INTO place_photos (slug, user_id, path, width, height, caption)
  VALUES (p_slug, v_uid, p_path, p_width, p_height, left(trim(COALESCE(p_caption, '')), 200))
  RETURNING id INTO v_id;
  RETURN _xp_result(v_uid, _grant_xp(v_uid, 'photo_posted', p_slug)) || jsonb_build_object('id', v_id);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT) TO authenticated;

-- Remove a review or a photo: its author, or an admin. An admin removal takes the
-- XP it earned back, so posting junk to farm XP costs what it paid. Returns the
-- storage path of a removed photo so the caller can delete the file.
CREATE OR REPLACE FUNCTION public.delete_post(p_type TEXT, p_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_owner UUID;
  v_slug  TEXT;
  v_path  TEXT;
  v_back  INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type = 'review' THEN
    SELECT user_id, slug INTO v_owner, v_slug FROM place_reviews WHERE id = p_id;
  ELSIF p_type = 'photo' THEN
    SELECT user_id, slug, path INTO v_owner, v_slug, v_path FROM place_photos WHERE id = p_id;
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF v_owner IS NULL THEN RETURN '{"error":"not_found"}'; END IF;
  IF v_owner <> v_uid AND NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;

  IF v_owner <> v_uid THEN
    v_back := CASE p_type
      WHEN 'review' THEN COALESCE((SELECT sum(xp_gained) FROM xp_events
                          WHERE user_id = v_owner AND action IN ('place_rated', 'place_reviewed') AND ref_id = v_slug), 0)
      ELSE (SELECT xp FROM xp_rules WHERE action = 'photo_posted') END;
    IF v_back > 0 THEN PERFORM _grant_xp(v_owner, 'moderation', p_type || ':' || p_id, -v_back); END IF;
  END IF;

  DELETE FROM community_likes   WHERE target_type = p_type AND target_id = p_id;
  DELETE FROM community_reports WHERE target_type = p_type AND target_id = p_id;
  IF p_type = 'review' THEN DELETE FROM place_reviews WHERE id = p_id;
  ELSE DELETE FROM place_photos WHERE id = p_id; END IF;
  RETURN jsonb_build_object('ok', true, 'path', v_path);
END $$;
REVOKE EXECUTE ON FUNCTION public.delete_post(TEXT, UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.delete_post(TEXT, UUID) TO authenticated;

-- Like or unlike. The author earns XP the first time each person likes a post;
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
  ELSIF p_type = 'photo' THEN SELECT user_id INTO v_author FROM place_photos WHERE id = p_id AND hidden_at IS NULL;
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

  IF p_type = 'review' THEN
    UPDATE place_reviews SET like_count = (SELECT count(*) FROM community_likes WHERE target_type = 'review' AND target_id = p_id)
    WHERE id = p_id RETURNING like_count INTO v_count;
  ELSE
    UPDATE place_photos SET like_count = (SELECT count(*) FROM community_likes WHERE target_type = 'photo' AND target_id = p_id)
    WHERE id = p_id RETURNING like_count INTO v_count;
  END IF;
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
  IF p_type NOT IN ('review', 'photo') THEN RETURN '{"error":"invalid_type"}'; END IF;
  IF _writes_today(v_uid, 'report') >= 30 THEN RETURN '{"error":"too_many"}'; END IF;
  INSERT INTO community_reports (reporter_id, target_type, target_id, reason)
  VALUES (v_uid, p_type, p_id, left(trim(COALESCE(p_reason, '')), 300))
  ON CONFLICT (reporter_id, target_type, target_id) DO NOTHING;

  SELECT count(*) INTO v_n FROM community_reports WHERE target_type = p_type AND target_id = p_id;
  IF v_n >= 3 THEN
    IF p_type = 'review' THEN UPDATE place_reviews SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id;
    ELSE UPDATE place_photos SET hidden_at = COALESCE(hidden_at, now()) WHERE id = p_id; END IF;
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
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF NOT p_hidden THEN DELETE FROM community_reports WHERE target_type = p_type AND target_id = p_id; END IF;
  RETURN '{"ok":true}';
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_set_post_hidden(TEXT, UUID, BOOLEAN) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_set_post_hidden(TEXT, UUID, BOOLEAN) TO authenticated;

-- Admin: the moderation queue, newest first, reported and hidden posts on top.
CREATE OR REPLACE FUNCTION public.admin_community_queue(p_limit INTEGER DEFAULT 60)
RETURNS JSONB LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT is_admin() THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  RETURN COALESCE((SELECT jsonb_agg(x ORDER BY (x->>'reports')::int DESC, at DESC) FROM (
    SELECT * FROM (
      SELECT jsonb_build_object('type', 'photo', 'id', p.id, 'slug', p.slug, 'path', p.path, 'caption', p.caption,
               'created_at', p.created_at, 'hidden', p.hidden_at IS NOT NULL, 'author', _author(p.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'photo' AND c.target_id = p.id)) AS x,
             p.created_at AS at
      FROM place_photos p
      UNION ALL
      SELECT jsonb_build_object('type', 'review', 'id', r.id, 'slug', r.slug, 'rating', r.rating, 'body', r.body,
               'created_at', r.created_at, 'hidden', r.hidden_at IS NOT NULL, 'author', _author(r.user_id),
               'reports', (SELECT count(*) FROM community_reports c WHERE c.target_type = 'review' AND c.target_id = r.id)),
             r.created_at
      FROM place_reviews r
    ) u ORDER BY at DESC LIMIT LEAST(p_limit, 200)) t), '[]'::jsonb);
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
CREATE OR REPLACE FUNCTION public.unmark_visited(p_slug TEXT)
RETURNS JSONB LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  DELETE FROM place_visits WHERE slug = p_slug AND user_id = auth.uid();
  SELECT '{"visited":false}'::jsonb;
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
