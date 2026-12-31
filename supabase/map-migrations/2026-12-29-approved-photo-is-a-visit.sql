-- ============================================================
-- Venture Map · 2026-12-29 · An approved photo is a verified visit.
--
-- A photo now waits for an admin before anyone else sees it (its author sees
-- it at once, marked as waiting). Approving it pays the photo XP, marks the
-- place as visited and verified, and pays the visit and the verified-visit
-- bonus: the photo is the explorer's proof of having been there. Admins are
-- told about each new photo, and the author about the decision, through the
-- notifications they already have. An admin's own photo needs nobody's
-- approval. An admin can also pick an approved photo for the place's own
-- gallery, where it shows with its author's name (+50 XP for them).
--
-- Apply AFTER 2026-12-27-place-photos-on-r2.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================


-- ── 1. Waiting, approved, and what a photo paid ──────────────
-- approved_at NULL = waiting for an admin. xp_paid is what approving it paid its
-- author, so removing it as an admin takes back exactly that. Photos posted
-- before this existed were public at once and paid on upload, so they count as
-- approved (only on the run that adds the columns, never again).
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                 WHERE table_schema = 'public' AND table_name = 'place_photos' AND column_name = 'approved_at') THEN
    ALTER TABLE public.place_photos
      ADD COLUMN approved_at TIMESTAMPTZ,
      ADD COLUMN approved_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
      ADD COLUMN xp_paid     INTEGER NOT NULL DEFAULT 0;
    UPDATE public.place_photos
    SET approved_at = created_at,
        xp_paid = COALESCE((SELECT xp FROM public.xp_rules WHERE action = 'photo_posted'), 0);
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS place_photos_waiting ON public.place_photos (created_at) WHERE approved_at IS NULL;

-- A visit an admin has seen proof of (an approved photo).
ALTER TABLE public.place_visits ADD COLUMN IF NOT EXISTS verified BOOLEAN NOT NULL DEFAULT FALSE;

-- Picked by an admin for the place's own gallery, shown there with the author's name.
ALTER TABLE public.place_photos ADD COLUMN IF NOT EXISTS featured_at TIMESTAMPTZ;
ALTER TABLE public.place_photos ADD COLUMN IF NOT EXISTS featured_by UUID REFERENCES public.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS place_photos_featured ON public.place_photos (slug, featured_at) WHERE featured_at IS NOT NULL;

-- Only approved photos are public; the author and admins also see the waiting ones.
DROP POLICY IF EXISTS "place_photos: visible, own or admin" ON public.place_photos;
CREATE POLICY "place_photos: visible, own or admin" ON public.place_photos FOR SELECT
  USING ((hidden_at IS NULL AND approved_at IS NOT NULL) OR user_id = auth.uid() OR public.is_admin());


-- ── 2. XP: the photo pays once approved, plus a verified visit ─
INSERT INTO public.xp_rules (action, xp, once_per_ref, per_ref_cap, daily_cap, client_awardable, sort_order, label) VALUES
  ('place_visit_verified', 30, TRUE,  NULL, 300, FALSE, 12, 'Your photo is approved: verified visit (bonus)'),
  ('photo_posted',         25, FALSE, 3,    200, FALSE, 20, 'Post a photo, once approved (3 per place)'),
  ('photo_featured',       50, TRUE,  NULL, 500, FALSE, 21, 'Your photo is picked for the place''s gallery')
ON CONFLICT (action) DO UPDATE SET
  xp = EXCLUDED.xp, once_per_ref = EXCLUDED.once_per_ref, per_ref_cap = EXCLUDED.per_ref_cap,
  daily_cap = EXCLUDED.daily_cap, client_awardable = EXCLUDED.client_awardable,
  sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;

DROP INDEX IF EXISTS public.xp_events_once;
CREATE UNIQUE INDEX xp_events_once ON public.xp_events (user_id, action, ref_id)
  WHERE action IN ('location_viewed','location_saved','place_shared','group_joined','group_created',
                   'group_completed','daily_active','friend_referred','joined_via_referral',
                   'place_visited','place_visited_onsite','place_visit_verified','photo_featured','place_rated','place_reviewed','like_received');


-- ── 3. Helpers ───────────────────────────────────────────────
-- Notification bodies are shown as HTML, so anything a person typed (a name) is escaped.
CREATE OR REPLACE FUNCTION public._html(p_text TEXT)
RETURNS TEXT LANGUAGE sql IMMUTABLE AS $$
  SELECT replace(replace(replace(COALESCE(p_text, ''), '&', '&amp;'), '<', '&lt;'), '>', '&gt;');
$$;
REVOKE ALL ON FUNCTION public._html(TEXT) FROM PUBLIC, anon, authenticated;

-- Internal: adds one row to a person's notification list. Definer because the table has no insert
-- policy; closed to every client role, so only the other definer functions and triggers call it.
-- created_by is whoever is signed in when it runs (the person who caused the notification).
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


-- ── 4. Posting a photo: it waits, the admins hear about it ────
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
     OR p_path !~ '^[0-9a-f-]{36}/[0-9]{8}-[0-9a-f-]{36}\.(webp|jpg)$' THEN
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


-- ── 5. The admin's decision ──────────────────────────────────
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


-- ── 6. Reads count only approved photos ──────────────────────
-- A place page: approved photos for everyone, plus the caller's own waiting ones
-- (marked pending). "mine" says whether the visit is verified and how many photos
-- still wait; photo_xp_left counts waiting photos as already spoken for. "featured"
-- are the photos an admin picked for the place's gallery, in the order picked.
CREATE OR REPLACE FUNCTION public.place_community(p_slug TEXT, p_limit INTEGER DEFAULT 30)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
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
    ) u ORDER BY at DESC LIMIT LEAST(p_limit, 60)
  ) t;
$$;
REVOKE EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.community_feed(INTEGER, TIMESTAMPTZ) TO anon, authenticated;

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
    'likes',   (SELECT COALESCE(sum(like_count), 0) FROM (
                  SELECT like_count FROM place_reviews WHERE user_id = auth.uid()
                  UNION ALL SELECT like_count FROM place_photos WHERE user_id = auth.uid()) t)
  ) WHERE auth.uid() IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION public.my_community() FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.my_community() TO authenticated;


-- ── 7. Removing, liking and the admin queue know about waiting photos ─
-- An admin removal takes back what the post paid (a photo: what its approval paid), and a
-- removed photo no longer verifies the visit unless another approved photo of the same
-- place still does.
CREATE OR REPLACE FUNCTION public.delete_post(p_type TEXT, p_id UUID)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid   UUID := auth.uid();
  v_owner UUID;
  v_slug  TEXT;
  v_path  TEXT;
  v_paid  INTEGER := 0;
  v_back  INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF p_type = 'review' THEN
    SELECT user_id, slug INTO v_owner, v_slug FROM place_reviews WHERE id = p_id;
  ELSIF p_type = 'photo' THEN
    SELECT user_id, slug, path, xp_paid INTO v_owner, v_slug, v_path, v_paid FROM place_photos WHERE id = p_id;
  ELSE RETURN '{"error":"invalid_type"}'; END IF;
  IF v_owner IS NULL THEN RETURN '{"error":"not_found"}'; END IF;
  IF v_owner <> v_uid AND NOT is_admin() THEN RETURN '{"error":"forbidden"}'; END IF;

  IF v_owner <> v_uid THEN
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

  DELETE FROM community_likes   WHERE target_type = p_type AND target_id = p_id;
  DELETE FROM community_reports WHERE target_type = p_type AND target_id = p_id;
  IF p_type = 'review' THEN DELETE FROM place_reviews WHERE id = p_id;
  ELSE DELETE FROM place_photos WHERE id = p_id; END IF;
  RETURN jsonb_build_object('ok', true, 'path', v_path);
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

-- Waiting photos first (oldest first, so nobody waits longest), then reported and hidden
-- posts, then the rest, newest first.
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
    ) u ORDER BY (x->>'pending')::boolean DESC, at DESC LIMIT LEAST(p_limit, 200)) t), '[]'::jsonb);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_community_queue(INTEGER) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.admin_community_queue(INTEGER) TO authenticated;


-- ── 8. A verified visit stays ────────────────────────────────
-- An admin saw the photo, so "I haven't been" cannot take it back; it answers
-- verified so the page shows why it is still marked.
CREATE OR REPLACE FUNCTION public.unmark_visited(p_slug TEXT)
RETURNS JSONB LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  DELETE FROM place_visits WHERE slug = p_slug AND user_id = auth.uid() AND NOT verified;
  SELECT CASE WHEN EXISTS (SELECT 1 FROM place_visits WHERE slug = p_slug AND user_id = auth.uid())
    THEN '{"visited":true,"verified":true}'::jsonb ELSE '{"visited":false}'::jsonb END;
$$;
REVOKE EXECUTE ON FUNCTION public.unmark_visited(TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.unmark_visited(TEXT) TO authenticated;
