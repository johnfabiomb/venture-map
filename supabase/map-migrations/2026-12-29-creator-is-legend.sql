-- Venture Map · 2026-12-29 · The map creator is a Legend.
-- Apply after 2026-12-27-community-and-levels.sql. Idempotent.
--
-- The level stays a function of XP for every explorer. The one exception is the map's
-- creator (role 'admin'), who has been to every place and always holds the top level.
-- The app already showed it on the creator's own Me page (UserDataService.levelInfo);
-- the stored level is what the passport, posts and rankings read, so it is kept here.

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

-- Bring the stored levels in line with the rule (only rows that differ are touched).
UPDATE public.users
SET level = CASE WHEN role = 'admin' THEN 6 ELSE public.level_for_xp(COALESCE(xp, 0)) END
WHERE level IS DISTINCT FROM CASE WHEN role = 'admin' THEN 6 ELSE public.level_for_xp(COALESCE(xp, 0)) END;
