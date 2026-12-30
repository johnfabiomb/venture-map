-- ============================================================
-- Venture Map · 2026-12-29 · A Top 8 of faces.
--
-- A passport's Top 8 showed the oldest friendships first. On the creator's passport (everyone is
-- his mate) that meant the oldest accounts, some without a name or a photo, shown as empty
-- "Explorer" circles. Now the creator leads every Top 8 (everyone's first mate), then mates with
-- a face and a name, the most XP first, then the oldest friendships.
--
-- Apply AFTER 2026-12-29-malta-mates.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================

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
    -- The Top 8: the creator first (everyone's first mate), then mates with a face and a name, the most
    -- XP first, so a passport never opens on empty "Explorer" circles while real faces wait behind them.
    'top_mates', COALESCE((SELECT jsonb_agg(_author(t.mate_id) ORDER BY t.rank) FROM (
                             SELECT m.mate_id, row_number() OVER (
                                      ORDER BY m.mate_id = _creator() DESC,
                                               (NULLIF(mu.photo_url, '') IS NOT NULL AND NULLIF(trim(mu.display_name), '') IS NOT NULL) DESC,
                                               mu.xp DESC, m.since, m.mate_id) AS rank
                             FROM _mates_of(u.id) m JOIN users mu ON mu.id = m.mate_id
                             ORDER BY rank LIMIT 8) t), '[]'::jsonb)
  ) FROM u;
$$;
REVOKE EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.explorer_passport(UUID, TEXT) TO anon, authenticated;
