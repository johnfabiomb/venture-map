-- ============================================================
-- Venture Map · 2026-12-29 · Spots explorers add to the map.
--
-- A spot is a photo of somewhere in Malta that is not one of the map's places
-- (a viewpoint, a quiet cove, a street corner), pinned where it was taken by
-- the explorer who found it. A name and a note are optional: a spot can be just
-- a photo of a place with no name, the way Google Maps keeps photos of an area.
--
-- Anyone else who has been there adds their photo to the same spot rather than pinning a copy
-- (spot_photos: credited to them, approved the same way, +20 XP once per spot), and on screen
-- the like is "Recommend". The admin queue flags a waiting spot that is close to one already
-- on the map, or to a map place.
--
-- It works like a place photo: the file is on R2 (same Worker, same proof), it
-- waits for an admin, only its author sees it until then (marked as waiting),
-- and approving it puts it on everyone's map with its author's name and pays
-- spot_added. Anyone signed in can like it (like_received for the author) and
-- comment on it; the author and everyone already in the conversation are told
-- about a new comment. Spots and comments can be reported (three reports hide
-- them) and removed by their author or an admin, who takes back what a removed
-- spot paid. A spot's author may also remove comments on their own spot.
--
-- The photo Worker asks photo_in_use() before deleting a file, so a file the
-- map still shows, as a place photo or as a spot, is never deleted.
--
-- Apply AFTER 2026-12-29-weekly-quests.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================


-- ── 1. Spots and their comments ──────────────────────────────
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

-- Likes and reports now also point at spots and spot comments.
ALTER TABLE public.community_likes   DROP CONSTRAINT IF EXISTS community_likes_target_type_check;
ALTER TABLE public.community_likes   ADD  CONSTRAINT community_likes_target_type_check
  CHECK (target_type IN ('review', 'photo', 'spot'));
ALTER TABLE public.community_reports DROP CONSTRAINT IF EXISTS community_reports_target_type_check;
ALTER TABLE public.community_reports ADD  CONSTRAINT community_reports_target_type_check
  CHECK (target_type IN ('review', 'photo', 'spot', 'spot_photo', 'comment'));


-- ── 2. What a spot pays ──────────────────────────────────────
INSERT INTO public.xp_rules (action, xp, once_per_ref, per_ref_cap, daily_cap, client_awardable, sort_order, label) VALUES
  ('spot_added',       60, TRUE, NULL, 300, FALSE, 22, 'Add a new spot to the map, once approved'),
  ('spot_photo_added', 20, TRUE, NULL, 100, FALSE, 23, 'Add your photo to a spot someone found, once approved')
ON CONFLICT (action) DO UPDATE SET
  xp = EXCLUDED.xp, once_per_ref = EXCLUDED.once_per_ref, per_ref_cap = EXCLUDED.per_ref_cap,
  daily_cap = EXCLUDED.daily_cap, client_awardable = EXCLUDED.client_awardable,
  sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;
UPDATE public.xp_rules SET label = 'Someone likes your photo or review, or recommends your spot' WHERE action = 'like_received';

DROP INDEX IF EXISTS public.xp_events_once;
CREATE UNIQUE INDEX xp_events_once ON public.xp_events (user_id, action, ref_id)
  WHERE action IN ('location_viewed','location_saved','place_shared','group_joined','group_created',
                   'group_completed','daily_active','friend_referred','joined_via_referral',
                   'place_visited','place_visited_onsite','place_visit_verified','photo_featured','place_rated','place_reviewed','like_received',
                   'quest_completed','spot_added','spot_photo_added');


-- ── 3. Helpers ───────────────────────────────────────────────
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


-- ── 7. Likes, reports, removal and hiding know about spots ────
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

-- Like or unlike a review, a photo or a spot. The author earns XP the first time each
-- person likes a post; liking your own does nothing, and unlike + like again pays nothing new.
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


-- ── 9. Spots in the feed, on the Me page and on the passport ──
-- The newest photos, reviews, spots and photos added to spots across Malta (the Explorers feed).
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
      WHERE p.hidden_at IS NULL AND p.approved_at IS NOT NULL AND (p_before IS NULL OR p.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'review', 'id', r.id, 'slug', r.slug, 'rating', r.rating,
               'body', r.body, 'like_count', r.like_count, 'created_at', r.created_at,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'review' AND l.target_id = r.id),
               'author', _author(r.user_id)), r.created_at
      FROM place_reviews r
      WHERE r.hidden_at IS NULL AND (p_before IS NULL OR r.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'spot', 'id', s.id, 'slug', s.near_slug, 'path', s.path,
               'width', s.width, 'height', s.height, 'title', _spot_title(s.name, s.near_slug), 'caption', s.note,
               'like_count', s.like_count, 'created_at', s.created_at,
               'comment_count', (SELECT count(*) FROM spot_comments c WHERE c.spot_id = s.id AND c.hidden_at IS NULL),
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'spot' AND l.target_id = s.id),
               'author', _author(s.user_id)), s.created_at
      FROM spots s
      WHERE s.hidden_at IS NULL AND s.approved_at IS NOT NULL AND (p_before IS NULL OR s.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'spot_photo', 'id', f.id, 'spot_id', f.spot_id, 'slug', s.near_slug,
               'path', f.path, 'width', f.width, 'height', f.height, 'title', _spot_title(s.name, s.near_slug),
               'caption', f.caption, 'like_count', 0, 'created_at', f.created_at, 'liked', false,
               'author', _author(f.user_id)), f.created_at
      FROM spot_photos f JOIN spots s ON s.id = f.spot_id
      WHERE f.hidden_at IS NULL AND f.approved_at IS NOT NULL AND s.hidden_at IS NULL AND s.approved_at IS NOT NULL
        AND (p_before IS NULL OR f.created_at < p_before)
    ) u ORDER BY at DESC LIMIT LEAST(p_limit, 60)
  ) t;
$$;
REVOKE EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) TO anon, authenticated;

-- One person's own footprint: visited places, what they posted and the spots they added.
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
-- The spots they added are public anyway (each is on the map with their name).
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
    'spot_count', (SELECT count(*) FROM spots s WHERE s.user_id = u.id AND s.approved_at IS NOT NULL AND s.hidden_at IS NULL)
  ) FROM u;
$$;
REVOKE EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) TO anon, authenticated;
