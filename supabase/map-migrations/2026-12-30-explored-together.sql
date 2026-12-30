-- ============================================================
-- Venture Map · 2026-12-30 · Explored together: tag who you were with.
--
-- An explorer posting a photo (of a place, a spot, or a photo added to a spot) tags who was with
-- them: their Malta Mates, or anyone through an invite link (someone who is not a mate, or not on
-- the map yet; whoever opens it and says yes is tagged and becomes their mate). A tag counts once
-- the tagged explorer says yes AND the photo is approved: then the tagged explorer gets the place
-- as a verified visit with its visit XP, and both get +40 XP for exploring together, once per pair
-- and place. Photos show who was in them; passports show who someone explores with, the places two
-- explorers explored together, and the Top 8 puts the mates you explored the most places with
-- first, after the creator. An admin removing a photo takes back what its tags paid.
--
-- Apply AFTER 2026-12-29-top-mates-faces.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================

-- ── 1. The XP rule ───────────────────────────────────────────
INSERT INTO public.xp_rules (action, xp, once_per_ref, per_ref_cap, daily_cap, client_awardable, sort_order, label) VALUES
  ('explored_together',    40, TRUE,  NULL, 200, FALSE, 24, 'Explore together: tag a mate in your photo, they say yes, you both earn it')
ON CONFLICT (action) DO UPDATE SET
  xp = EXCLUDED.xp, once_per_ref = EXCLUDED.once_per_ref, per_ref_cap = EXCLUDED.per_ref_cap,
  daily_cap = EXCLUDED.daily_cap, client_awardable = EXCLUDED.client_awardable,
  sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;
DROP INDEX IF EXISTS public.xp_events_once;
CREATE UNIQUE INDEX xp_events_once ON public.xp_events (user_id, action, ref_id)
  WHERE action IN ('location_viewed','location_saved','place_shared','group_joined','group_created',
                   'group_completed','daily_active','friend_referred','joined_via_referral',
                   'place_visited','place_visited_onsite','place_visit_verified','photo_featured','place_rated','place_reviewed','like_received',
                   'quest_completed','spot_added','spot_photo_added','explored_together');

-- ── 2. Tags ──────────────────────────────────────────────────
-- Explored together (2026-12-30-explored-together.sql): who else was there, tagged by a photo's
-- author. A tag names one of their Malta Mates, or is an open invite link (tagged_id NULL) for
-- someone who is not a mate or not on the map yet, claimed by whoever opens it and says yes.
-- It counts once the tagged explorer says yes and the photo is approved: then it pays.
CREATE TABLE IF NOT EXISTS public.photo_tags (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id      UUID        REFERENCES public.place_photos(id) ON DELETE CASCADE,  -- one of these three
  spot_id       UUID        REFERENCES public.spots(id)        ON DELETE CASCADE,  -- (a spot's own photo)
  spot_photo_id UUID        REFERENCES public.spot_photos(id)  ON DELETE CASCADE,
  tagger_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  tagged_id     UUID        REFERENCES public.users(id) ON DELETE CASCADE,        -- NULL = an invite nobody claimed yet
  token         TEXT        NOT NULL UNIQUE DEFAULT replace(gen_random_uuid()::text, '-', ''),  -- the link that asks them
  confirmed_at  TIMESTAMPTZ,                     -- they said yes, they were there
  declined_at   TIMESTAMPTZ,                     -- they said no (or took themselves out later)
  settled_at    TIMESTAMPTZ,                     -- yes + approved photo: paid
  xp_tagger     INTEGER     NOT NULL DEFAULT 0,  -- what it paid each (an admin removal takes it back)
  xp_tagged     INTEGER     NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(photo_id, spot_id, spot_photo_id) = 1),
  CHECK (tagged_id IS DISTINCT FROM tagger_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS photo_tags_once ON public.photo_tags (COALESCE(photo_id, spot_id, spot_photo_id), tagged_id)
  WHERE tagged_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS photo_tags_photo      ON public.photo_tags (photo_id)      WHERE photo_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS photo_tags_spot       ON public.photo_tags (spot_id)       WHERE spot_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS photo_tags_spot_photo ON public.photo_tags (spot_photo_id) WHERE spot_photo_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS photo_tags_tagged     ON public.photo_tags (tagged_id, created_at DESC);
CREATE INDEX IF NOT EXISTS photo_tags_tagger     ON public.photo_tags (tagger_id, created_at DESC);
ALTER TABLE public.photo_tags ENABLE ROW LEVEL SECURITY;
-- No policy: a token is the key to a tag, so every read and write goes through the RPCs below.
REVOKE ALL ON public.photo_tags FROM anon, authenticated;

-- ── 3. Helpers ───────────────────────────────────────────────
-- What a tag is about: a place photo (kind 'place') or a spot or a photo of one (kind 'spot'),
-- with its title, its page, its file, whose it is and whether everyone can see it.
CREATE OR REPLACE FUNCTION public._tag_subject(p_photo UUID, p_spot UUID, p_spot_photo UUID)
RETURNS TABLE (kind TEXT, place_slug TEXT, spot UUID, title TEXT, url TEXT, path TEXT, width INTEGER, height INTEGER,
               owner UUID, approved BOOLEAN, visible BOOLEAN)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT 'place', p.slug, NULL::UUID, COALESCE(pl.title, p.slug), '/malta/locations/' || p.slug, p.path, p.width, p.height,
         p.user_id, p.approved_at IS NOT NULL, p.hidden_at IS NULL
  FROM place_photos p LEFT JOIN places pl ON pl.slug = p.slug WHERE p_photo IS NOT NULL AND p.id = p_photo
  UNION ALL
  SELECT 'spot', s.near_slug, s.id, _spot_title(s.name, s.near_slug), '/malta/spot?id=' || s.id, s.path, s.width, s.height,
         s.user_id, s.approved_at IS NOT NULL, s.hidden_at IS NULL
  FROM spots s WHERE p_spot IS NOT NULL AND s.id = p_spot
  UNION ALL
  SELECT 'spot', s.near_slug, s.id, _spot_title(s.name, s.near_slug), '/malta/spot?id=' || s.id, f.path, f.width, f.height,
         f.user_id, f.approved_at IS NOT NULL AND s.approved_at IS NOT NULL, f.hidden_at IS NULL AND s.hidden_at IS NULL
  FROM spot_photos f JOIN spots s ON s.id = f.spot_id WHERE p_spot_photo IS NOT NULL AND f.id = p_spot_photo;
$$;
REVOKE ALL ON FUNCTION public._tag_subject(UUID, UUID, UUID) FROM PUBLIC, anon, authenticated;

-- The together bonus is paid once per pair and place (or spot): this is its ledger ref.
CREATE OR REPLACE FUNCTION public._together_ref(p_kind TEXT, p_slug TEXT, p_spot UUID, p_other UUID)
RETURNS TEXT LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE p_kind WHEN 'place' THEN 'place:' || p_slug ELSE 'spot:' || p_spot END || ':' || p_other;
$$;
REVOKE ALL ON FUNCTION public._together_ref(TEXT, TEXT, UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Who else is in a photo: the explorers its author tagged who said yes.
CREATE OR REPLACE FUNCTION public._with(p_photo UUID, p_spot UUID, p_spot_photo UUID)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(_author(t.tagged_id) ORDER BY t.confirmed_at, t.id), '[]'::jsonb)
  FROM photo_tags t
  WHERE t.tagged_id IS NOT NULL AND t.confirmed_at IS NOT NULL AND t.declined_at IS NULL
    AND ((p_photo IS NOT NULL AND t.photo_id = p_photo)
      OR (p_spot IS NOT NULL AND t.spot_id = p_spot)
      OR (p_spot_photo IS NOT NULL AND t.spot_photo_id = p_spot_photo));
$$;
REVOKE ALL ON FUNCTION public._with(UUID, UUID, UUID) FROM PUBLIC, anon, authenticated;

-- Everywhere someone explored with someone else: each paid tag they are in (as its author or
-- the one tagged), with the other explorer and where. `ref` tells places and spots apart.
CREATE OR REPLACE FUNCTION public._together_of(p_uid UUID)
RETURNS TABLE (other UUID, ref TEXT, kind TEXT, slug TEXT, spot UUID, title TEXT, path TEXT, at TIMESTAMPTZ)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE WHEN t.tagger_id = p_uid THEN t.tagged_id ELSE t.tagger_id END,
         CASE s.kind WHEN 'place' THEN 'place:' || s.place_slug ELSE 'spot:' || s.spot END,
         s.kind, s.place_slug, s.spot, s.title, s.path, t.settled_at
  FROM photo_tags t, LATERAL _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id) s
  WHERE (t.tagger_id = p_uid OR t.tagged_id = p_uid)
    AND t.settled_at IS NOT NULL AND t.declined_at IS NULL AND s.visible;
$$;
REVOKE ALL ON FUNCTION public._together_of(UUID) FROM PUBLIC, anon, authenticated;

-- Pay a tag once both sides said yes and its photo is public: the tagged explorer gets the place
-- as a verified visit (the photo shows they were there, and they said so) with its visit XP, and
-- each of the two the together bonus, once per pair and place. Returns what the tagged explorer
-- got; NULL when it is not ready, or was paid before.
CREATE OR REPLACE FUNCTION public._settle_tag(p_tag UUID)
RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  t        public.photo_tags;
  s        RECORD;
  v_tagged INTEGER := 0;
  v_tagger INTEGER;
BEGIN
  SELECT * INTO t FROM photo_tags WHERE id = p_tag FOR UPDATE;
  IF NOT FOUND OR t.tagged_id IS NULL OR t.confirmed_at IS NULL OR t.declined_at IS NOT NULL OR t.settled_at IS NOT NULL THEN
    RETURN NULL;
  END IF;
  SELECT * INTO s FROM _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id);
  IF NOT FOUND OR NOT s.approved OR NOT s.visible THEN RETURN NULL; END IF;

  IF s.kind = 'place' THEN
    INSERT INTO place_visits (slug, user_id, verified) VALUES (s.place_slug, t.tagged_id, TRUE)
    ON CONFLICT (slug, user_id) DO UPDATE SET verified = TRUE;
    v_tagged := _grant_xp(t.tagged_id, 'place_visited', s.place_slug)
              + _grant_xp(t.tagged_id, 'place_visit_verified', s.place_slug);
  END IF;
  v_tagged := v_tagged + _grant_xp(t.tagged_id, 'explored_together', _together_ref(s.kind, s.place_slug, s.spot, t.tagger_id));
  v_tagger := _grant_xp(t.tagger_id, 'explored_together', _together_ref(s.kind, s.place_slug, s.spot, t.tagged_id));
  UPDATE photo_tags SET settled_at = now(), xp_tagger = v_tagger, xp_tagged = v_tagged WHERE id = p_tag;
  RETURN v_tagged;
END $$;
REVOKE ALL ON FUNCTION public._settle_tag(UUID) FROM PUBLIC, anon, authenticated;

-- An admin removing a photo takes back what its tags paid, as it takes back the author's own:
-- the together bonus from both, and the visit from the tagged explorer, whose stamp stays gold
-- only with another proof (an approved photo of their own there, or another paid tag there).
CREATE OR REPLACE FUNCTION public._unsettle_tags(p_type TEXT, p_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  t      RECORD;
  v_slug TEXT;
BEGIN
  FOR t IN
    SELECT g.* FROM photo_tags g
    WHERE g.settled_at IS NOT NULL
      AND ((p_type = 'photo' AND g.photo_id = p_id)
        OR (p_type = 'spot' AND (g.spot_id = p_id OR g.spot_photo_id IN (SELECT f.id FROM spot_photos f WHERE f.spot_id = p_id)))
        OR (p_type = 'spot_photo' AND g.spot_photo_id = p_id))
  LOOP
    IF t.xp_tagger > 0 THEN PERFORM _grant_xp(t.tagger_id, 'moderation', 'tag:' || t.id, -t.xp_tagger); END IF;
    IF t.xp_tagged > 0 THEN PERFORM _grant_xp(t.tagged_id, 'moderation', 'tag:' || t.id, -t.xp_tagged); END IF;
    UPDATE photo_tags SET xp_tagger = 0, xp_tagged = 0, settled_at = NULL, declined_at = COALESCE(declined_at, now()) WHERE id = t.id;
    IF t.photo_id IS NOT NULL THEN
      SELECT slug INTO v_slug FROM place_photos WHERE id = t.photo_id;
      UPDATE place_visits SET verified = FALSE
      WHERE slug = v_slug AND user_id = t.tagged_id
        AND NOT EXISTS (SELECT 1 FROM place_photos f WHERE f.slug = v_slug AND f.user_id = t.tagged_id AND f.approved_at IS NOT NULL)
        AND NOT EXISTS (SELECT 1 FROM photo_tags o JOIN place_photos f ON f.id = o.photo_id
                        WHERE o.tagged_id = t.tagged_id AND o.id <> t.id AND o.settled_at IS NOT NULL AND o.declined_at IS NULL
                          AND f.slug = v_slug AND f.id <> t.photo_id);
    END IF;
  END LOOP;
END $$;
REVOKE ALL ON FUNCTION public._unsettle_tags(TEXT, UUID) FROM PUBLIC, anon, authenticated;

-- ── 4. Photos say who was in them; passports say who explored together ──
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
               'with', _with(p.id, NULL, NULL), 'author', _author(p.user_id)) AS x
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
               'with', _with(p.id, NULL, NULL), 'author', _author(p.user_id)) AS x, p.created_at AS at, p.user_id AS uid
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
               'with', _with(NULL, s.id, NULL), 'author', _author(s.user_id)), s.created_at, s.user_id
      FROM spots s
      WHERE s.hidden_at IS NULL AND s.approved_at IS NOT NULL AND (p_before IS NULL OR s.created_at < p_before)
      UNION ALL
      SELECT jsonb_build_object('type', 'spot_photo', 'id', f.id, 'spot_id', f.spot_id, 'slug', s.near_slug,
               'path', f.path, 'width', f.width, 'height', f.height, 'title', _spot_title(s.name, s.near_slug),
               'caption', f.caption, 'like_count', 0, 'created_at', f.created_at, 'liked', false,
               'with', _with(NULL, NULL, f.id), 'author', _author(f.user_id)), f.created_at, f.user_id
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
    'author', _author(s.user_id), 'with', _with(NULL, s.id, NULL),
    'near', (SELECT jsonb_build_object('slug', p.slug, 'title', p.title, 'm', round(_metres(s.lat, s.lon, p.lat, p.lon)))
             FROM places p WHERE p.slug = s.near_slug),
    'photos', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                   'id', f.id, 'path', f.path, 'width', f.width, 'height', f.height, 'caption', f.caption,
                   'created_at', f.created_at, 'pending', f.approved_at IS NULL,
                   'mine', f.user_id = auth.uid(), 'with', _with(NULL, NULL, f.id), 'author', _author(f.user_id)) ORDER BY f.created_at)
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

-- One explorer's public footprint (the Malta Passport a shared link opens), by account id or invite code.
-- A visit's date is only its month: an exact time beside "on the spot" tells a stranger where someone was.
-- The spots they added are public anyway (each is on the map with their name), and so are their
-- mates, the way a Top 8 always was; who added whom without being added back is not. Explored
-- together: the people they were tagged with (both said yes, the photo is public), how many places,
-- and for a signed-in visitor the places the two of them explored together.
CREATE OR REPLACE FUNCTION public.explorer_passport(p_user UUID DEFAULT NULL, p_code TEXT DEFAULT NULL)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH u AS (
    SELECT id, xp, created_at, referral_code FROM users
    WHERE (p_user IS NOT NULL AND id = p_user)
       OR (p_user IS NULL AND p_code IS NOT NULL AND referral_code = upper(trim(p_code)))
    LIMIT 1
  ),
  tog AS (SELECT t.* FROM u, _together_of(u.id) t),
  tog_by AS (SELECT other, count(DISTINCT ref) AS n, max(at) AS last FROM tog GROUP BY other)
  SELECT jsonb_build_object(
    'author', _author(u.id),
    'code',   u.referral_code,
    'xp',     u.xp,
    'since',  u.created_at,
    'visited', COALESCE((SELECT jsonb_agg(jsonb_build_object('slug', v.slug, 'onsite', v.onsite, 'verified', v.verified,
                                          'together', EXISTS (SELECT 1 FROM tog WHERE tog.kind = 'place' AND tog.slug = v.slug),
                                          'at', date_trunc('month', v.created_at))
                                          ORDER BY v.verified DESC, v.created_at DESC)
                         FROM place_visits v WHERE v.user_id = u.id), '[]'::jsonb),
    -- Their own photos and the ones they were tagged in (and said yes to).
    'photos', COALESCE((SELECT jsonb_agg(x ORDER BY x->>'created_at' DESC) FROM (
      SELECT jsonb_build_object('id', p.id, 'slug', p.slug, 'path', p.path, 'width', p.width, 'height', p.height,
               'caption', p.caption, 'like_count', p.like_count, 'created_at', p.created_at,
               'featured', p.featured_at IS NOT NULL,
               'liked', EXISTS (SELECT 1 FROM community_likes l WHERE l.user_id = auth.uid() AND l.target_type = 'photo' AND l.target_id = p.id),
               'with', _with(p.id, NULL, NULL), 'author', _author(p.user_id)) AS x
      FROM place_photos p
      WHERE (p.user_id = u.id
             OR EXISTS (SELECT 1 FROM photo_tags g WHERE g.photo_id = p.id AND g.tagged_id = u.id
                          AND g.confirmed_at IS NOT NULL AND g.declined_at IS NULL))
        AND p.approved_at IS NOT NULL AND p.hidden_at IS NULL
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
    -- The Top 8: the creator first (everyone's first mate), then the mates they explored the most
    -- places with, then mates with a face and a name, the most XP first, so a passport never opens
    -- on empty "Explorer" circles while real faces wait behind them.
    'top_mates', COALESCE((SELECT jsonb_agg(_author(t.mate_id) ORDER BY t.rank) FROM (
                             SELECT m.mate_id, row_number() OVER (
                                      ORDER BY m.mate_id = _creator() DESC, COALESCE(tb.n, 0) DESC,
                                               (NULLIF(mu.photo_url, '') IS NOT NULL AND NULLIF(trim(mu.display_name), '') IS NOT NULL) DESC,
                                               mu.xp DESC, m.since, m.mate_id) AS rank
                             FROM _mates_of(u.id) m JOIN users mu ON mu.id = m.mate_id
                             LEFT JOIN tog_by tb ON tb.other = m.mate_id
                             ORDER BY rank LIMIT 8) t), '[]'::jsonb),
    'together_count', (SELECT count(DISTINCT ref) FROM tog),
    'explored_with', COALESCE((SELECT jsonb_agg(_author(w.other) || jsonb_build_object('places', w.n) ORDER BY w.n DESC, w.last DESC, w.other)
                               FROM (SELECT * FROM tog_by ORDER BY n DESC, last DESC, other LIMIT 8) w), '[]'::jsonb),
    'with_me', CASE WHEN auth.uid() IS NOT NULL AND auth.uid() <> u.id THEN (
                 SELECT jsonb_build_object('count', count(*), 'places', COALESCE(jsonb_agg(jsonb_build_object(
                          'kind', w.kind, 'slug', w.slug, 'spot_id', w.spot, 'title', w.title, 'path', w.path) ORDER BY w.at DESC), '[]'::jsonb))
                 FROM (SELECT DISTINCT ON (ref) ref, kind, slug, spot, title, path, at FROM tog
                       WHERE other = auth.uid() ORDER BY ref, at DESC) w) END
  ) FROM u;
$$;
REVOKE EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) TO anon, authenticated;

-- An admin removal of a photo also takes back what its tags paid (_unsettle_tags).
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
    IF p_type IN ('photo', 'spot', 'spot_photo') THEN PERFORM _unsettle_tags(p_type, p_id); END IF;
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

-- ── 5. Tagging, invite links, answers ────────────────────────
-- Tag who you were with in your photo (a place photo, a spot or a photo of a spot): your Malta
-- Mates, five people a photo at most. Each is asked "were you there?" with a link, and counts only
-- once they say yes. Returns each new tag with its link's token.
CREATE OR REPLACE FUNCTION public.tag_mates(p_type TEXT, p_id UUID, p_mates UUID[])
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  s       RECORD;
  v_mates UUID[];
  v_mate  UUID;
  v_name  TEXT;
  v_xp    INTEGER;
  v_id    UUID;
  v_token TEXT;
  v_out   JSONB := '[]';
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type NOT IN ('photo', 'spot', 'spot_photo') THEN RETURN '{"error":"invalid_type"}'; END IF;
  SELECT * INTO s FROM _tag_subject(CASE WHEN p_type = 'photo' THEN p_id END, CASE WHEN p_type = 'spot' THEN p_id END,
                                    CASE WHEN p_type = 'spot_photo' THEN p_id END);
  IF NOT FOUND OR s.owner <> v_uid OR NOT s.visible THEN RETURN '{"error":"not_found"}'; END IF;
  SELECT array_agg(DISTINCT m) INTO v_mates FROM unnest(COALESCE(p_mates, '{}')) m WHERE m IS NOT NULL AND m <> v_uid;
  IF v_mates IS NULL THEN RETURN '{"ok":true,"tags":[]}'; END IF;
  IF EXISTS (SELECT 1 FROM unnest(v_mates) m WHERE _mate_status(v_uid, m) <> 'mates') THEN RETURN '{"error":"not_mates"}'; END IF;
  IF (SELECT count(*) FROM photo_tags WHERE tagged_id IS NOT NULL
        AND COALESCE(photo_id, spot_id, spot_photo_id) = p_id AND tagged_id <> ALL (v_mates)) + cardinality(v_mates) > 5
     OR (SELECT count(*) FROM photo_tags WHERE tagger_id = v_uid AND created_at > now() - INTERVAL '1 day') + cardinality(v_mates) > 30 THEN
    RETURN '{"error":"too_many_tags"}';
  END IF;

  SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_name FROM users WHERE id = v_uid;
  SELECT xp INTO v_xp FROM xp_rules WHERE action = 'explored_together';
  FOREACH v_mate IN ARRAY v_mates LOOP
    INSERT INTO photo_tags (photo_id, spot_id, spot_photo_id, tagger_id, tagged_id)
    VALUES (CASE WHEN p_type = 'photo' THEN p_id END, CASE WHEN p_type = 'spot' THEN p_id END,
            CASE WHEN p_type = 'spot_photo' THEN p_id END, v_uid, v_mate)
    ON CONFLICT DO NOTHING
    RETURNING id, token INTO v_id, v_token;
    IF NOT FOUND THEN CONTINUE; END IF;
    PERFORM _notify(v_mate, 'info', format('%s tagged you at %s', v_name, s.title),
      format('<p>Were you there together? Say yes and you both get <strong>+%s XP</strong>%s.</p>', v_xp,
             CASE WHEN s.kind = 'place' THEN format(', and %s goes in your Malta Passport', _html(s.title)) ELSE '' END),
      '/malta/together?t=' || v_token, 'Were you there?');
    v_out := v_out || jsonb_build_array(jsonb_build_object('id', v_id, 'token', v_token, 'mate', _author(v_mate)));
  END LOOP;
  RETURN jsonb_build_object('ok', true, 'tags', v_out);
END $$;
REVOKE EXECUTE ON FUNCTION public.tag_mates(TEXT, UUID, UUID[]) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.tag_mates(TEXT, UUID, UUID[]) TO authenticated;

-- A link for someone who was there but is not your mate, or not on the map yet: whoever opens it
-- and says yes is tagged and becomes your Malta Mate. Five open links a photo, twenty a day.
CREATE OR REPLACE FUNCTION public.invite_to_photo(p_type TEXT, p_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  s       RECORD;
  v_token TEXT;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type NOT IN ('photo', 'spot', 'spot_photo') THEN RETURN '{"error":"invalid_type"}'; END IF;
  SELECT * INTO s FROM _tag_subject(CASE WHEN p_type = 'photo' THEN p_id END, CASE WHEN p_type = 'spot' THEN p_id END,
                                    CASE WHEN p_type = 'spot_photo' THEN p_id END);
  IF NOT FOUND OR s.owner <> v_uid OR NOT s.visible THEN RETURN '{"error":"not_found"}'; END IF;
  IF (SELECT count(*) FROM photo_tags WHERE tagged_id IS NULL AND COALESCE(photo_id, spot_id, spot_photo_id) = p_id) >= 5
     OR (SELECT count(*) FROM photo_tags WHERE tagger_id = v_uid AND tagged_id IS NULL AND created_at > now() - INTERVAL '1 day') >= 20 THEN
    RETURN '{"error":"too_many_tags"}';
  END IF;
  INSERT INTO photo_tags (photo_id, spot_id, spot_photo_id, tagger_id)
  VALUES (CASE WHEN p_type = 'photo' THEN p_id END, CASE WHEN p_type = 'spot' THEN p_id END,
          CASE WHEN p_type = 'spot_photo' THEN p_id END, v_uid)
  RETURNING token INTO v_token;
  RETURN jsonb_build_object('ok', true, 'token', v_token);
END $$;
REVOKE EXECUTE ON FUNCTION public.invite_to_photo(TEXT, UUID) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.invite_to_photo(TEXT, UUID) TO authenticated;

-- What a tag link shows: whose photo, of where, whom it asks and where it stands, and what saying
-- yes pays the reader. Anyone holding the link may read it (it was sent to them), but a photo
-- still waiting for approval shows only to its author and admins, as everywhere else on the map:
-- a link must never put an unmoderated picture in front of whoever it reaches (the page shows the
-- place's own picture meanwhile). Only the explorer it names, or anyone for an open invite, can
-- answer it.
CREATE OR REPLACE FUNCTION public.together_tag(p_token TEXT)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'id', t.id,
    'tagger', _author(t.tagger_id),
    'code', (SELECT referral_code FROM users WHERE id = t.tagger_id),
    'tagged', CASE WHEN t.tagged_id IS NOT NULL THEN _author(t.tagged_id) END,
    'state', CASE WHEN t.declined_at IS NOT NULL THEN 'declined'
                  WHEN t.settled_at  IS NOT NULL THEN 'settled'
                  WHEN t.confirmed_at IS NOT NULL THEN 'confirmed'
                  WHEN t.tagged_id IS NULL THEN 'open' ELSE 'asked' END,
    'expired', t.tagged_id IS NULL AND t.created_at < now() - INTERVAL '30 days',
    'kind', s.kind, 'slug', s.place_slug, 'spot_id', s.spot, 'title', s.title,
    'path', CASE WHEN s.visible AND (s.approved OR s.owner = auth.uid() OR is_admin()) THEN s.path END,
    'width', s.width, 'height', s.height,
    'approved', s.approved,
    'with', _with(t.photo_id, t.spot_id, t.spot_photo_id),
    'mine', t.tagged_id IS NOT DISTINCT FROM auth.uid() AND auth.uid() IS NOT NULL,
    'own', t.tagger_id = auth.uid(),
    'xp', (SELECT xp FROM xp_rules WHERE action = 'explored_together'),
    'reward', (SELECT xp FROM xp_rules WHERE action = 'explored_together')
      + CASE WHEN s.kind <> 'place' THEN 0 ELSE
          (SELECT COALESCE(sum(r.xp), 0) FROM xp_rules r
           WHERE r.action IN ('place_visited', 'place_visit_verified')
             AND NOT EXISTS (SELECT 1 FROM xp_events e WHERE e.user_id = auth.uid() AND e.action = r.action AND e.ref_id = s.place_slug))
        END
  )
  FROM photo_tags t, LATERAL _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id) s
  WHERE t.token = p_token;
$$;
REVOKE EXECUTE ON FUNCTION public.together_tag(TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.together_tag(TEXT) TO anon, authenticated;

-- Answer a tag: yes, I was there with them; or no. An open invite is claimed by whoever says yes
-- (never its author, nor someone already in the photo), and the two become Malta Mates. A yes on
-- an approved photo pays at once, on one still waiting once it is approved; the author hears it.
-- A no later on takes you out of the photo; what it paid stays, as a verified visit does.
CREATE OR REPLACE FUNCTION public.answer_tag(p_token TEXT, p_yes BOOLEAN)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  t       public.photo_tags;
  s       RECORD;
  v_gain  INTEGER;
  v_name  TEXT;
  v_new   BOOLEAN := FALSE;
  v_paid  INTEGER;
  v_state TEXT;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  SELECT * INTO t FROM photo_tags WHERE token = p_token FOR UPDATE;
  IF NOT FOUND THEN RETURN '{"error":"tag_gone"}'; END IF;
  IF t.tagger_id = v_uid THEN RETURN '{"error":"own_tag"}'; END IF;
  SELECT * INTO s FROM _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id);
  IF NOT FOUND OR NOT s.visible THEN RETURN '{"error":"tag_gone"}'; END IF;

  IF t.tagged_id IS NULL THEN
    -- Someone else's invite: a no leaves it open for the person it was meant for.
    IF NOT p_yes THEN RETURN '{"ok":true,"state":"open"}'; END IF;
    IF t.created_at < now() - INTERVAL '30 days' THEN RETURN '{"error":"tag_expired"}'; END IF;
    IF EXISTS (SELECT 1 FROM photo_tags o WHERE o.tagged_id = v_uid
                 AND COALESCE(o.photo_id, o.spot_id, o.spot_photo_id) = COALESCE(t.photo_id, t.spot_id, t.spot_photo_id)) THEN
      RETURN '{"error":"already_tagged"}';
    END IF;
    UPDATE photo_tags SET tagged_id = v_uid WHERE id = t.id;
    t.tagged_id := v_uid;
    v_new := _mate_status(v_uid, t.tagger_id) <> 'mates';
    INSERT INTO mates (user_id, mate_id) VALUES (v_uid, t.tagger_id), (t.tagger_id, v_uid) ON CONFLICT DO NOTHING;
  ELSIF t.tagged_id <> v_uid THEN
    RETURN '{"error":"not_your_tag"}';
  END IF;

  IF NOT p_yes THEN
    UPDATE photo_tags SET declined_at = COALESCE(declined_at, now()) WHERE id = t.id;
    RETURN '{"ok":true,"state":"declined"}';
  END IF;

  UPDATE photo_tags SET confirmed_at = COALESCE(confirmed_at, now()), declined_at = NULL WHERE id = t.id;
  v_gain := _settle_tag(t.id);
  SELECT CASE WHEN settled_at IS NOT NULL THEN 'settled' ELSE 'confirmed' END, xp_tagger
  INTO v_state, v_paid FROM photo_tags WHERE id = t.id;

  IF t.confirmed_at IS NULL THEN  -- the first yes: tell the author
    SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_name FROM users WHERE id = v_uid;
    PERFORM _notify(t.tagger_id, 'achievement', format('%s says yes: you explored %s together', v_name, s.title),
      format('<p>%s%s</p>',
             CASE WHEN v_state = 'settled' AND v_paid > 0 THEN format('You earned <strong>+%s XP</strong>.', v_paid)
                  WHEN v_state = 'settled' THEN 'It is on both your passports.'
                  ELSE 'You both get the XP once your photo is approved.' END,
             CASE WHEN v_new THEN ' You are Malta Mates now.' ELSE '' END),
      '/malta/passport?id=' || v_uid, 'See their passport');
  END IF;
  RETURN _xp_result(v_uid, COALESCE(v_gain, 0)) || jsonb_build_object('ok', true, 'state', v_state, 'new_mate', v_new);
END $$;
REVOKE EXECUTE ON FUNCTION public.answer_tag(TEXT, BOOLEAN) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.answer_tag(TEXT, BOOLEAN) TO authenticated;

-- Tags waiting for my answer, newest first (the Me page).
CREATE OR REPLACE FUNCTION public.my_tags()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'id', t.id, 'token', t.token, 'tagger', _author(t.tagger_id),
           'kind', s.kind, 'slug', s.place_slug, 'spot_id', s.spot, 'title', s.title,
           'path', CASE WHEN s.approved THEN s.path END,  -- a waiting photo is its author's and the admins' only
           'approved', s.approved, 'created_at', t.created_at) ORDER BY t.created_at DESC), '[]'::jsonb)
  FROM photo_tags t, LATERAL _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id) s
  WHERE auth.uid() IS NOT NULL AND t.tagged_id = auth.uid()
    AND t.confirmed_at IS NULL AND t.declined_at IS NULL AND s.visible;
$$;
REVOKE EXECUTE ON FUNCTION public.my_tags() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_tags() TO authenticated;

-- A photo with tags just went public: pay every tag its explorer already said yes to, tell each of
-- them, and tell the author once for the whole photo.
CREATE OR REPLACE FUNCTION public._settle_tags_on_approval()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  t       RECORD;
  s       RECORD;
  v_gain  INTEGER;
  v_from  TEXT;
  v_names TEXT[] := '{}';
  v_total INTEGER := 0;
  v_n     INTEGER;
BEGIN
  IF OLD.approved_at IS NOT NULL OR NEW.approved_at IS NULL OR NEW.hidden_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT COALESCE(NULLIF(trim(display_name), ''), 'An explorer') INTO v_from FROM users WHERE id = NEW.user_id;
  FOR t IN
    SELECT g.id, g.tagged_id, g.photo_id, g.spot_id, g.spot_photo_id FROM photo_tags g
    WHERE g.confirmed_at IS NOT NULL AND g.declined_at IS NULL AND g.settled_at IS NULL
      AND CASE TG_TABLE_NAME WHEN 'place_photos' THEN g.photo_id WHEN 'spots' THEN g.spot_id ELSE g.spot_photo_id END = NEW.id
    ORDER BY g.confirmed_at, g.id
  LOOP
    v_gain := _settle_tag(t.id);
    IF v_gain IS NULL THEN CONTINUE; END IF;
    SELECT * INTO s FROM _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id);
    v_names := v_names || (SELECT COALESCE(NULLIF(trim(display_name), ''), 'an explorer') FROM users WHERE id = t.tagged_id);
    v_total := v_total + (SELECT xp_tagger FROM photo_tags WHERE id = t.id);
    PERFORM _notify(t.tagged_id, 'achievement',
      CASE WHEN s.kind = 'place' THEN format('%s is in your Malta Passport', s.title)
           ELSE format('You explored %s with %s', s.title, v_from) END,
      format('<p>%s''s photo of you both is approved%s.%s</p>', _html(v_from),
             CASE WHEN s.kind = 'place' THEN ': a verified visit, explored together' ELSE '' END,
             CASE WHEN v_gain > 0 THEN format(' You earned <strong>+%s XP</strong>.', v_gain) ELSE '' END),
      s.url, 'See it');
  END LOOP;
  v_n := cardinality(v_names);
  IF v_n > 0 THEN
    PERFORM _notify(NEW.user_id, 'achievement',
      format('You explored %s with %s', s.title,
             CASE WHEN v_n = 1 THEN v_names[1]
                  ELSE array_to_string(v_names[1:v_n - 1], ', ') || ' and ' || v_names[v_n] END),
      CASE WHEN v_total > 0 THEN format('<p>Your photo is approved and they said yes. You earned <strong>+%s XP</strong> for exploring together.</p>', v_total)
           ELSE '<p>Your photo is approved and they said yes: it is on your passports.</p>' END,
      s.url, 'See it');
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public._settle_tags_on_approval() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_place_photos_settle_tags ON public.place_photos;
CREATE TRIGGER trg_place_photos_settle_tags AFTER UPDATE OF approved_at ON public.place_photos
  FOR EACH ROW EXECUTE FUNCTION public._settle_tags_on_approval();
DROP TRIGGER IF EXISTS trg_spots_settle_tags ON public.spots;
CREATE TRIGGER trg_spots_settle_tags AFTER UPDATE OF approved_at ON public.spots
  FOR EACH ROW EXECUTE FUNCTION public._settle_tags_on_approval();
DROP TRIGGER IF EXISTS trg_spot_photos_settle_tags ON public.spot_photos;
CREATE TRIGGER trg_spot_photos_settle_tags AFTER UPDATE OF approved_at ON public.spot_photos
  FOR EACH ROW EXECUTE FUNCTION public._settle_tags_on_approval();
