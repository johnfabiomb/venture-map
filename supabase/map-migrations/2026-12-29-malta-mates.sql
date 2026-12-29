-- ============================================================
-- Venture Map · 2026-12-29 · Malta Mates, and who found each place.
--
-- Malta Mates: an explorer adds another as a mate, and once both have added each other they
-- are mates. Every explorer starts with the map's creator as their first mate (the friend of
-- everyone, the way MySpace had Tom) and can remove him like anyone else. A passport shows its
-- owner's Top 8 (the oldest friendships first, so the creator leads) and how many mates they
-- have, the Explorers feed can show only mates' posts, and a mate's newly approved spot or
-- photo is a notification (at most one a day from the same person; admins, who see every post
-- in their queue, are not told).
--
-- Who found each place: places.found_by. NULL means the map's creator, who found every place
-- on the map so far; a place found by someone else names them. Place pages say "Found by", as
-- spots do, and passports count the places someone found.
--
-- Apply AFTER 2026-12-29-explorer-spots.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================

-- ── 1. The map's creator, and who found each place ──────────
-- The map's creator: its first admin. Found every place so far, and is everyone's first mate.
CREATE OR REPLACE FUNCTION public._creator()
RETURNS UUID LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM users WHERE role = 'admin' ORDER BY created_at, id LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public._creator() FROM PUBLIC, anon, authenticated;

ALTER TABLE public.places ADD COLUMN IF NOT EXISTS found_by UUID REFERENCES public.users(id) ON DELETE SET NULL;
COMMENT ON COLUMN public.places.found_by IS
  'Who found this place. NULL = the map''s creator (_creator()), who found every place the map started with';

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


-- ── 2. Malta Mates ───────────────────────────────────────────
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

-- Everyone already on the map gets the creator as their first mate too. Only on the first run
-- (an empty table): re-running this file must not give back a mate someone has removed.
INSERT INTO public.mates (user_id, mate_id, created_at)
SELECT x.user_id, x.mate_id, x.at FROM (
  SELECT u.id AS user_id, c.id AS mate_id, u.created_at AS at FROM public.users u, (SELECT public._creator() AS id) c
  WHERE c.id IS NOT NULL AND u.id <> c.id
  UNION ALL
  SELECT c.id, u.id, u.created_at FROM public.users u, (SELECT public._creator() AS id) c
  WHERE c.id IS NOT NULL AND u.id <> c.id
) x
WHERE NOT EXISTS (SELECT 1 FROM public.mates)
ON CONFLICT DO NOTHING;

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


-- ── 3. Mates hear about each other's finds ───────────────────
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


-- ── 4. Passports and the feed know about mates ───────────────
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
