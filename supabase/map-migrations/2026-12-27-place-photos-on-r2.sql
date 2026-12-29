-- ============================================================
-- Venture Map · 2026-12-27 · Explorers' photos move to Cloudflare R2.
--
-- Apply AFTER 2026-12-27-community-and-levels.sql, once the Worker
-- (cloudflare/place-photos) is deployed with its PROOF_SECRET and Vault holds
-- the same value under the name `place_photo_proof`:
--   SELECT vault.create_secret('<the key>', 'place_photo_proof',
--          'HMAC key the place-photos Worker signs uploads with');
-- The key itself is never written to a file in this repository.
-- Idempotent: safe to re-run. schema.sql carries the same end state.
-- ============================================================


-- ── 1. Register a photo only with the Worker's proof ─────────
-- The database cannot see R2, so the old "is it in storage.objects?" check has
-- no subject any more. The Worker returns an HMAC of the path it stored under
-- the shared key; a path without a valid proof was never uploaded, and posting
-- it must not pay photo XP.
DROP FUNCTION IF EXISTS public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT);
CREATE OR REPLACE FUNCTION public.add_place_photo(p_slug TEXT, p_path TEXT, p_width INTEGER, p_height INTEGER,
                                                  p_caption TEXT DEFAULT '', p_proof TEXT DEFAULT '')
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid    UUID := auth.uid();
  v_secret TEXT;
  v_id     UUID;
BEGIN
  IF v_uid IS NULL THEN RETURN '{"error":"unauthenticated"}'; END IF;
  IF NOT EXISTS (SELECT 1 FROM places WHERE slug = p_slug) THEN RETURN '{"error":"unknown_place"}'; END IF;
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
  RETURN _xp_result(v_uid, _grant_xp(v_uid, 'photo_posted', p_slug)) || jsonb_build_object('id', v_id);
END $$;
REVOKE EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT) FROM PUBLIC, anon;
GRANT  EXECUTE ON FUNCTION public.add_place_photo(TEXT, TEXT, INTEGER, INTEGER, TEXT, TEXT) TO authenticated;

COMMENT ON COLUMN public.place_photos.path IS
  'R2 key in the malta-map-place-photos bucket: {user_id}/{yyyymmdd}-{uuid}.webp (thumbnail: _t before the extension)';


-- ── 2. Retire the place-photos storage bucket ────────────────
-- Without policies nobody can upload to it or delete from it, so it can no
-- longer be used as free file hosting. It never held a photo; Supabase deletes
-- buckets only through its Storage API (protect_buckets_delete), so the empty
-- bucket itself can be removed from the dashboard.
DROP POLICY IF EXISTS "place-photos: public read" ON storage.objects;
DROP POLICY IF EXISTS "place-photos: upload own folder" ON storage.objects;
DROP POLICY IF EXISTS "place-photos: delete own or admin" ON storage.objects;
