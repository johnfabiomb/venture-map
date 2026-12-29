-- Venture Map · 2026-12-29 · This week in Malta: a weekly quest.
-- Apply after 2026-12-29-malta-wrapped.sql. Idempotent.
--
-- Every week (Monday to Sunday, Malta time) a short list of places with a theme. A photo
-- posted that week at one of them pays the quest XP once it is approved (once a week, so the
-- reason to come back is the next quest, not more photos of the same one). The rows are the
-- plan: edit or add weeks in the dashboard; a week without a row shows no quest.

CREATE TABLE IF NOT EXISTS public.weekly_quests (
  week_start DATE   PRIMARY KEY CHECK (extract(isodow FROM week_start) = 1),  -- a Monday
  title      TEXT   NOT NULL,
  blurb      TEXT   NOT NULL,
  slugs      TEXT[] NOT NULL CHECK (cardinality(slugs) BETWEEN 2 AND 8)
);
ALTER TABLE public.weekly_quests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "weekly_quests: public read" ON public.weekly_quests;
CREATE POLICY "weekly_quests: public read" ON public.weekly_quests FOR SELECT USING (true);
REVOKE ALL ON public.weekly_quests FROM anon, authenticated;
GRANT SELECT ON public.weekly_quests TO anon, authenticated;

-- Winter and spring 2027: walks, caves on foot, sunsets, forts and Gozo; no "swim here"
-- until the sea warms up. Every slug must be a place the map knows (checked below).
INSERT INTO public.weekly_quests (week_start, title, blurb, slugs) VALUES
  ('2026-12-28', 'Last sunsets of the year',      'Watch one of the last sunsets of 2026, or the first of 2027, from the cliffs of the west coast.',
     ARRAY['dingli-cliffs','migra-l-ferha','rdum-il-qammieh-viewpoint','qarraba-cliffs','ras-id-dawwara']),
  ('2027-01-04', 'Caves you can walk into',       'No boat and no swim: caves you reach on foot, perfect for a winter morning.',
     ARRAY['ghar-ir-rih','ghajn-tuffieha-cave','ras-id-dawwara-cave','secret-spot-cliffside-cave-above-pullicino-s-cove','ghar-ic-comb']),
  ('2027-01-11', 'Valley walks',                  'Malta is at its greenest in winter. Walk one of these valleys and ridges while it lasts.',
     ARRAY['wied-il-ghasel','babu-valley','wied-il-ghasri','victoria-lines-top-of-the-world','munxar-path']),
  ('2027-01-18', 'Fortress week',                 'Bastions, forts and harbour views: the stories behind the walls.',
     ARRAY['fort-of-st-angelo','birgu-vittoriosa','st-michael-bastion','la-guardiola','cittadella-victoria-gozo']),
  ('2027-01-25', 'Windows and arches',            'Rock windows, arches and passages the sea carved out over thousands of years.',
     ARRAY['ras-il-mignuna-window','wied-il-mielah-window','tas-simar-natural-arch','blata-tal-melh-rock-passage','ghar-hanex']),
  ('2027-02-01', 'A day in Gozo',                 'Take the ferry: a citadel, salt pans, a coastal path and a cave with a view.',
     ARRAY['cittadella-victoria-gozo','gozo-salt-pans-xwejni','fungus-rock','xlendi-tower-coastal-path','tal-mixta-cave']),
  ('2027-02-08', 'North west cliff walks',        'High cliffs, wide views and hardly anyone around in February.',
     ARRAY['anchor-bay-popeye-cliffs','rdum-il-qammieh-viewpoint','qarraba-cliffs','blata-tal-melh','ras-id-dawwara']),
  ('2027-02-15', 'The wild south east',           'Cliffs, a wind cave and quiet coves on the side of Malta most visitors miss.',
     ARRAY['munxar-path','il-mara','ghar-ir-rih','ghar-hasan-trail-irdum-ta-hal-far','il-kalanka']),
  ('2027-02-22', 'Gardens and quiet corners',     'Slow down: gardens, a harbour lift and the best benches over the water.',
     ARRAY['argotti-botanic-gardens','lower-kalkara-gardens','chinese-garden-of-serenity','la-guardiola','bighi-cot-lift']),
  ('2027-03-01', 'Mġarr''s wild coast',           'Hidden caves, a rock passage and empty beaches below the Mġarr cliffs.',
     ARRAY['ghajn-tuffieha-cave','secret-spot-cliffside-cave-above-pullicino-s-cove','hidden-rocky-beach-near-gnejna','fomm-ir-rih','blata-tal-melh-rock-passage']),
  ('2027-03-08', 'Old towns and towers',          'Walk the old streets and climb to the towers that watched the coast.',
     ARRAY['mdina-the-silent-city','cittadella-victoria-gozo','birgu-vittoriosa','st-marks-tower','xlendi-tower-coastal-path']),
  ('2027-03-15', 'Comino in the quiet season',    'Comino without the crowds: take the ferry and walk the island.',
     ARRAY['elephant-rock','il-gebla-l-imtaqqba','natural-window','l-ghar-ta-bla-saqaf','santa-maria-caves-comino']),
  ('2027-03-22', 'Viewpoints over the sea',       'The highest, widest views of the islands. Go for the light at the end of the day.',
     ARRAY['dingli-cliffs','victoria-lines-top-of-the-world','ix-xaqqa','rdum-il-qammieh-viewpoint','babu-valley']),
  ('2027-03-29', 'Gozo''s west',                  'Dwejra and the valleys around it: a rock, a cave that faces it and a fjord.',
     ARRAY['fungus-rock','cave-facing-fungus-rock','inland-sea','wied-il-mielah-window','wied-il-ghasri']),
  ('2027-04-05', 'Spring walks',                  'Wild flowers on the paths: the best walks before the summer heat.',
     ARRAY['wied-il-ghasel','victoria-lines-top-of-the-world','munxar-path','xlendi-tower-coastal-path','qarraba-cliffs']),
  ('2027-04-12', 'Sea caves from the cliffs',     'See the famous sea caves from above, and plan the swim for summer.',
     ARRAY['ghar-hanex','mini-inland-sea','ta-kalanka-sea-cave','coral-lagoon','blue-grotto']),
  ('2027-04-19', 'Spring sunsets',                'Longer days, warmer evenings: the best spots for an April sunset.',
     ARRAY['migra-l-ferha','dingli-cliffs','ras-id-dawwara','rdum-il-qammieh-viewpoint','xlendi-tower-coastal-path']),
  ('2027-04-26', 'Pick your summer bay',          'Walk the bays while they are still empty and choose your spot for the summer.',
     ARRAY['paradise-bay','mistra-bay','imgiebah-beach','hondoq-ir-rummien','ramla-bay-gozo'])
ON CONFLICT (week_start) DO NOTHING;

DO $$
DECLARE v_bad TEXT;
BEGIN
  SELECT string_agg(DISTINCT s, ', ') INTO v_bad
  FROM weekly_quests q, unnest(q.slugs) s WHERE s NOT IN (SELECT slug FROM places);
  -- (skipped while the place list is still empty, as when the schema is built before map-places.sql)
  IF v_bad IS NOT NULL AND EXISTS (SELECT 1 FROM places) THEN RAISE EXCEPTION 'weekly_quests name places the map does not know: %', v_bad; END IF;
END $$;

-- This week's quest, or null. The week runs Monday to Sunday in Malta.
CREATE OR REPLACE FUNCTION public.current_quest()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('week_start', q.week_start, 'title', q.title, 'blurb', q.blurb, 'slugs', to_jsonb(q.slugs),
           'xp', (SELECT xp FROM xp_rules WHERE action = 'quest_completed'),
           'done', auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM xp_events e WHERE e.user_id = auth.uid()
                     AND e.action = 'quest_completed' AND e.ref_id = q.week_start::text))
  FROM weekly_quests q
  WHERE q.week_start = date_trunc('week', (now() AT TIME ZONE 'Europe/Malta'))::date;
$$;
REVOKE EXECUTE ON FUNCTION public.current_quest() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.current_quest() TO anon, authenticated;

-- ── XP: once a week, for an approved photo posted that week at one of its places ──
INSERT INTO public.xp_rules (action, xp, once_per_ref, per_ref_cap, daily_cap, client_awardable, sort_order, label) VALUES
  ('quest_completed', 50, TRUE, NULL, NULL, FALSE, 25, 'Weekly quest: your photo from one of its places is approved')
ON CONFLICT (action) DO UPDATE SET
  xp = EXCLUDED.xp, once_per_ref = EXCLUDED.once_per_ref, per_ref_cap = EXCLUDED.per_ref_cap,
  daily_cap = EXCLUDED.daily_cap, client_awardable = EXCLUDED.client_awardable,
  sort_order = EXCLUDED.sort_order, label = EXCLUDED.label;

DROP INDEX IF EXISTS public.xp_events_once;
CREATE UNIQUE INDEX xp_events_once ON public.xp_events (user_id, action, ref_id)
  WHERE action IN ('location_viewed','location_saved','place_shared','group_joined','group_created',
                   'group_completed','daily_active','friend_referred','joined_via_referral',
                   'place_visited','place_visited_onsite','place_visit_verified','photo_featured','place_rated','place_reviewed','like_received',
                   'quest_completed');

-- Whichever way a photo becomes approved (an admin approving it, or an admin's own photo
-- approved at once), the week it was posted decides the quest.
CREATE OR REPLACE FUNCTION public.place_photos_quest()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_quest weekly_quests%ROWTYPE;
  v_gain  INTEGER;
BEGIN
  IF NEW.approved_at IS NULL OR NEW.hidden_at IS NOT NULL THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.approved_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT * INTO v_quest FROM weekly_quests
  WHERE week_start = date_trunc('week', (NEW.created_at AT TIME ZONE 'Europe/Malta'))::date AND NEW.slug = ANY(slugs);
  IF NOT FOUND THEN RETURN NEW; END IF;
  v_gain := _grant_xp(NEW.user_id, 'quest_completed', v_quest.week_start::text);
  IF v_gain > 0 THEN
    PERFORM _notify(NEW.user_id, 'achievement', format('Weekly quest done: +%s XP', v_gain),
      format('<p>Your photo of %s completed this week''s quest, <strong>%s</strong>. A new quest starts on Monday.</p>',
             _html((SELECT title FROM places WHERE slug = NEW.slug)), _html(v_quest.title)),
      '/malta/passport', 'My passport');
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.place_photos_quest() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_place_photos_quest ON public.place_photos;
CREATE TRIGGER trg_place_photos_quest
  AFTER INSERT OR UPDATE OF approved_at ON public.place_photos
  FOR EACH ROW EXECUTE FUNCTION public.place_photos_quest();
