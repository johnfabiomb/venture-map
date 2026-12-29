-- Venture Map · 2026-12-29 · Your Malta Wrapped: an explorer's year on the map.
-- Apply after 2026-12-29-malta-passport.sql. Idempotent.
--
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
