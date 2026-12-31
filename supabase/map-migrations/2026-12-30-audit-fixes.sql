-- 2026-12-30-audit-fixes.sql: closes what the 30 Dec 2026 code audit found in the map database.
-- Apply AFTER 2026-12-30-together-loop.sql. Safe to run twice (tests/db-test.mjs applies every migration twice).
--
-- 1. Groups are retired (FEATURES.GROUPS false; 2 archived groups from May and June, nobody uses them). Their
--    tables were writable straight from the browser: any signed-in person could delete any group through
--    leave_group, put themselves in a full group, forge admin chat lines and farm 190 XP per fake group, and
--    members' phone numbers were readable without signing in. The tables and their rows stay; only the service
--    role touches them now. Bringing groups back means server-side RPCs first (CLAUDE.md, "Groups (retired)").
-- 2. Old SECURITY DEFINER functions get a fixed search_path.
-- 3. track_interaction counts only real places (any text used to create a counter row).
-- 4. daily_active pays once per 20 hours (yesterday, today and tomorrow were three separate 20 XP claims).
-- 5. The legacy Supabase "avatars" bucket loses its upload policies (profile photos live on the R2 worker).
-- 6. users.display_name is capped at 60 characters and users.photo_url must point at Google's photo host or the
--    map's own photo worker (it took any address, a tracking pixel shown to everyone on Rankings).

-- ── 1. Groups retired ───────────────────────────────────────────────────────────────────────────────────────
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.groups, public.group_members, public.group_messages FROM anon, authenticated;
REVOKE SELECT ON public.group_members, public.group_messages FROM anon, authenticated;

DO $$
DECLARE f TEXT;
BEGIN
  FOREACH f IN ARRAY ARRAY['public.join_group(uuid)', 'public.join_group(uuid, text)', 'public.leave_group(uuid, uuid)'] LOOP
    IF to_regprocedure(f) IS NOT NULL THEN
      EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM PUBLIC, anon, authenticated', f);
      EXECUTE format('ALTER FUNCTION %s SET search_path = public', f);
    END IF;
  END LOOP;
END $$;

-- leave_group stays closed, but no longer trusts the uid it is given: a caller leaves only themselves (an admin may
-- remove anyone), the count drops only when a row really went, and a group with no members left is archived,
-- never deleted (deleting it took its whole chat with it).
CREATE OR REPLACE FUNCTION public.leave_group(p_group_id UUID, p_uid UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_gone INTEGER;
BEGIN
  IF auth.uid() IS NULL OR (p_uid IS DISTINCT FROM auth.uid() AND NOT is_admin()) THEN
    RAISE EXCEPTION 'not allowed' USING ERRCODE = '42501';
  END IF;
  DELETE FROM group_members WHERE group_id = p_group_id AND uid = p_uid;
  GET DIAGNOSTICS v_gone = ROW_COUNT;
  IF v_gone = 0 THEN RETURN; END IF;

  UPDATE groups g
  SET member_count    = (SELECT count(*) FROM group_members m WHERE m.group_id = g.id),
      member_previews = (
        SELECT COALESCE(jsonb_agg(elem ORDER BY ordinality), '[]'::jsonb)
        FROM jsonb_array_elements(g.member_previews) WITH ORDINALITY AS t(elem, ordinality)
        WHERE elem->>'uid' <> p_uid::text
      ),
      status          = CASE WHEN g.status = 'full' THEN 'open' ELSE g.status END,
      updated_at      = now()
  WHERE g.id = p_group_id;
  UPDATE groups SET status = 'archived', updated_at = now() WHERE id = p_group_id AND member_count = 0;
END $$;
REVOKE EXECUTE ON FUNCTION public.leave_group(UUID, UUID) FROM PUBLIC, anon, authenticated;

-- The three group actions can no longer be claimed from the browser, and the levels screen stops listing them
-- (CommunityService.loadRules skips rules with an empty label).
UPDATE public.xp_rules SET client_awardable = FALSE, label = ''
WHERE action IN ('group_created', 'group_joined', 'group_completed');

-- ── 2. search_path on the oldest SECURITY DEFINER functions ─────────────────────────────────────────────────
ALTER FUNCTION public.handle_new_user() SET search_path = public;
ALTER FUNCTION public.is_admin() SET search_path = public;

-- ── 3. track_interaction: real places only ─────────────────────────────────────────────────────────────────
-- Same body as before plus the place check at the top, so a script can no longer create counter rows for made-up
-- slugs. Callable without signing in (views and shares of guests are counted); per-user rows need a session.
CREATE OR REPLACE FUNCTION public.track_interaction(p_entity_type TEXT, p_entity_id TEXT, p_event TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.user_interaction_stats;
  v_agg public.location_aggregate_stats;
BEGIN
  IF p_entity_type = 'location' AND NOT EXISTS (SELECT 1 FROM places WHERE slug = p_entity_id) THEN
    RETURN jsonb_build_object('stats', NULL, 'aggregate', NULL);
  END IF;

  -- Aggregate (locations only; anon-safe for viewed + shared)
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

  -- Per-user stats (authenticated only)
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
END $$;

-- ── 4. award_xp: daily_active once per 20 hours ────────────────────────────────────────────────────────────
-- The ref may still be yesterday, today or tomorrow in UTC (a visitor's own date can sit on either side of UTC),
-- but a claim within 20 hours of the last one answers like a duplicate instead of paying again.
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
    ELSE TRUE
  END;
  IF NOT v_ok THEN RETURN '{"error":"invalid_ref"}'; END IF;
  IF p_action = 'daily_active' AND EXISTS (
    SELECT 1 FROM xp_events WHERE user_id = v_uid AND action = 'daily_active' AND earned_at > now() - INTERVAL '20 hours'
  ) THEN
    RETURN _xp_result(v_uid, 0) || '{"duplicate":true}';
  END IF;

  v_gain := _grant_xp(v_uid, p_action, p_ref_id);
  IF v_gain = 0 THEN
    RETURN _xp_result(v_uid, 0) || '{"duplicate":true}';
  END IF;
  RETURN _xp_result(v_uid, v_gain);
END $$;

-- ── 5. Legacy avatars bucket: no more uploads ──────────────────────────────────────────────────────────────
-- Nothing in the app uses it (profile photos go to the R2 worker); the empty bucket itself can only be deleted
-- from the Supabase dashboard.
DROP POLICY IF EXISTS "avatars: public read" ON storage.objects;
DROP POLICY IF EXISTS "avatars: upload own"  ON storage.objects;
DROP POLICY IF EXISTS "avatars: update own"  ON storage.objects;
DROP POLICY IF EXISTS "avatars: delete own"  ON storage.objects;

-- ── 6. Names and profile photo addresses ───────────────────────────────────────────────────────────────────
-- A Google sign-in copies the Google photo; the app's own uploads live on the photo worker (PHOTOS_URL in
-- src/app/map/core/config/photos.config.ts). Moving the worker to another address means updating this check.
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_display_name_len;
ALTER TABLE public.users ADD CONSTRAINT users_display_name_len CHECK (display_name IS NULL OR char_length(display_name) <= 60);
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_photo_url_host;
ALTER TABLE public.users ADD CONSTRAINT users_photo_url_host CHECK (
  photo_url IS NULL OR photo_url = ''
  OR photo_url ~ '^https://[a-z0-9-]+\.googleusercontent\.com/'
  OR photo_url ~ '^https://malta-map-photos\.johnfabiomb\.workers\.dev/'
);

-- The sign-up trigger must never fail on the check above: a photo from anywhere else (or a name over 60
-- characters) is left out or shortened rather than blocking the new account.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_photo TEXT := NEW.raw_user_meta_data->>'avatar_url';
BEGIN
  IF v_photo IS NOT NULL AND v_photo !~ '^https://[a-z0-9-]+\.googleusercontent\.com/' THEN
    v_photo := NULL;
  END IF;
  INSERT INTO public.users (id, email, display_name, photo_url, receive_updates, feature_access)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    left(NEW.raw_user_meta_data->>'full_name', 60),
    v_photo,
    TRUE,
    '{"groups": true}'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;
