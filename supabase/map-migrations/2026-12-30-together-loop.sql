-- ============================================================
-- Venture Map · 2026-12-30 · The together loop: tag emails, together quests, top duos.
--
-- Three things that make exploring together spread the map on its own:
--   1. A mate tagged in a photo gets an EMAIL asking "were you there?", not only a note they
--      see the next time they open the map. Sent through Resend (the same domain the sign-in
--      emails come from) with pg_net, straight from the transaction that made the tag, so a tag
--      that is rolled back never emails anyone. One email per tagger and mate in 12 hours and
--      three a day at most per person; a switch on Me and a link in every email turn them off.
--      The Resend key lives in Vault as `resend_api_key`: until it is there nothing is sent and
--      each email that would have gone is logged as `no_key`.
--   2. TOGETHER QUESTS: some weeks of "This week in Malta" count only for a photo of one of their
--      places with a mate tagged who says yes, and then they count for both of them.
--   3. TOP DUOS: the pairs of explorers who explored the most places together, this month and of
--      all time, for the Explorers rankings.
--
-- Apply AFTER 2026-12-30-explored-together.sql. Idempotent: safe to re-run.
-- schema.sql carries the same end state.
-- ============================================================

-- pg_net sends the emails (already on in the live project; a database without it skips this).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_available_extensions WHERE name = 'pg_net') THEN
    CREATE EXTENSION IF NOT EXISTS pg_net;
  END IF;
END $$;

-- ── 1. Tag emails ────────────────────────────────────────────
-- Whether someone wants an email when a mate tags them (on by default; Me has the switch, and
-- every tag email links to stop_tag_emails). Marketing stays on receive_updates, apart.
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS email_tags BOOLEAN NOT NULL DEFAULT TRUE;
GRANT UPDATE (email_tags) ON public.users TO authenticated;

-- Every email the map sends from the database: what it was, to whom, and whether it went.
-- The tag email's limits read it. Nobody reads it through the API.
CREATE TABLE IF NOT EXISTS public.email_log (
  id         BIGINT      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  kind       TEXT        NOT NULL,                 -- 'tag'
  ref        UUID,                                 -- the tag
  sender     UUID        REFERENCES public.users(id) ON DELETE SET NULL,  -- whose action sent it
  status     TEXT        NOT NULL CHECK (status IN ('sent', 'no_key', 'failed')),
  request_id BIGINT,                               -- pg_net's request (its reply: net._http_response)
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS email_log_user ON public.email_log (user_id, kind, created_at DESC);
ALTER TABLE public.email_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.email_log FROM anon, authenticated;

-- Sends one email through Resend. Returns pg_net's request id, or NULL when there is no key
-- yet. The request leaves only once the transaction commits.
CREATE OR REPLACE FUNCTION public._send_email(p_to TEXT, p_subject TEXT, p_html TEXT, p_text TEXT,
                                              p_unsubscribe TEXT, p_idempotency TEXT)
RETURNS BIGINT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_key TEXT;
BEGIN
  SELECT decrypted_secret INTO v_key FROM vault.decrypted_secrets WHERE name = 'resend_api_key';
  IF v_key IS NULL OR v_key = '' OR p_to IS NULL THEN RETURN NULL; END IF;
  RETURN net.http_post(
    url     := 'https://api.resend.com/emails',
    body    := jsonb_build_object(
                 'from', 'Malta Map <noreply@send.johnfabiomb.com>',
                 'to', jsonb_build_array(p_to),
                 'subject', p_subject, 'html', p_html, 'text', p_text,
                 'headers', CASE WHEN p_unsubscribe IS NULL THEN '{}'::jsonb
                                 ELSE jsonb_build_object('List-Unsubscribe', '<' || p_unsubscribe || '>') END),
    headers := jsonb_build_object('Authorization', 'Bearer ' || v_key, 'Content-Type', 'application/json',
                                  'Idempotency-Key', p_idempotency),
    timeout_milliseconds := 10000);
END $$;
REVOKE ALL ON FUNCTION public._send_email(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;

-- "Maria tagged you at Blue Grotto": the email a new tag sends the mate it names. Never for an
-- open invite (it has no one to send to; its author shares that link). A mail problem never
-- stops the tag: anything failing here is logged and the tag stands.
CREATE OR REPLACE FUNCTION public._email_tag()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_to    TEXT;
  v_on    BOOLEAN;
  s       RECORD;
  v_name  TEXT;
  v_first TEXT;
  v_photo TEXT;
  v_xp    INTEGER;
  v_link  TEXT;
  v_stop  TEXT;
  v_pay   TEXT;
  v_head  TEXT;
  v_req   BIGINT;
BEGIN
  IF NEW.tagged_id IS NULL THEN RETURN NEW; END IF;
  SELECT COALESCE(NULLIF(trim(u.email), ''), a.email), u.email_tags INTO v_to, v_on
  FROM users u LEFT JOIN auth.users a ON a.id = u.id WHERE u.id = NEW.tagged_id;
  IF NOT COALESCE(v_on, FALSE) OR v_to IS NULL OR v_to !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN RETURN NEW; END IF;
  -- Out together, people post several photos: the first one asks, the rest wait on Me.
  IF EXISTS (SELECT 1 FROM email_log WHERE user_id = NEW.tagged_id AND kind = 'tag' AND sender = NEW.tagger_id
               AND status = 'sent' AND created_at > now() - INTERVAL '12 hours')
     OR (SELECT count(*) FROM email_log WHERE user_id = NEW.tagged_id AND kind = 'tag' AND status = 'sent'
           AND created_at > now() - INTERVAL '1 day') >= 3 THEN
    RETURN NEW;
  END IF;

  SELECT * INTO s FROM _tag_subject(NEW.photo_id, NEW.spot_id, NEW.spot_photo_id);
  IF NOT FOUND OR NOT s.visible THEN RETURN NEW; END IF;
  SELECT left(regexp_replace(COALESCE(NULLIF(trim(display_name), ''), 'An explorer'), '[[:cntrl:]]', ' ', 'g'), 60),
         CASE WHEN photo_url ~ '^https://[^"''<>\s]+$' THEN photo_url END
  INTO v_name, v_photo FROM users WHERE id = NEW.tagger_id;
  v_first := split_part(v_name, ' ', 1);
  SELECT xp INTO v_xp FROM xp_rules WHERE action = 'explored_together';
  v_link := 'https://johnfabiomb.com/malta/together/?t=' || NEW.token;
  v_stop := v_link || '&emails=off';
  v_pay  := format('you both get +%s XP', COALESCE(v_xp, 0))
         || CASE WHEN s.kind = 'place' THEN format(', and %s goes in your Malta Passport', s.title) ELSE '' END;
  v_head := format('Were you at %s with %s?', s.title, v_first);

  BEGIN
    v_req := _send_email(
      v_to,
      format('%s tagged you at %s', v_first, s.title),
      '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#fbf7ef;">'
      || '<div style="display:none;max-height:0;overflow:hidden;">' || _html(format('Say yes and %s.', v_pay)) || '</div>'
      || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf7ef;"><tr><td align="center" style="padding:32px 16px;">'
      || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:20px;font-family:-apple-system,BlinkMacSystemFont,''Segoe UI'',Roboto,Helvetica,Arial,sans-serif;color:#15171c;">'
      || '<tr><td style="padding:28px 28px 0;font-size:12px;font-weight:800;letter-spacing:2px;color:#d98e12;">MALTA MAP</td></tr>'
      || CASE WHEN v_photo IS NULL THEN ''
              ELSE '<tr><td style="padding:20px 28px 0;"><img src="' || v_photo || '" width="72" height="72" alt="" style="display:block;width:72px;height:72px;border-radius:36px;object-fit:cover;border:3px solid #F4A922;"></td></tr>' END
      || '<tr><td style="padding:16px 28px 0;font-size:24px;line-height:1.25;font-weight:800;">' || _html(v_head) || '</td></tr>'
      || '<tr><td style="padding:12px 28px 0;font-size:16px;line-height:1.5;color:#374151;">'
      || _html(format('%s tagged you in their photo on the Malta Map. Say yes and %s.', v_name, v_pay)) || '</td></tr>'
      || '<tr><td style="padding:24px 28px 0;"><a href="' || v_link || '" style="display:inline-block;padding:14px 22px;border-radius:999px;background:#F4A922;color:#15171c;font-size:16px;font-weight:800;text-decoration:none;">Yes, I was there</a></td></tr>'
      || '<tr><td style="padding:14px 28px 28px;font-size:13px;line-height:1.5;color:#6b7280;">Not you? Open the link and tap Not me.</td></tr>'
      || '</table>'
      || '<p style="max-width:480px;margin:16px auto 0;font-family:-apple-system,BlinkMacSystemFont,''Segoe UI'',Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#9ca3af;">'
      || _html(format('You get this because %s is your Malta Mate.', v_first))
      || ' <a href="' || v_stop || '" style="color:#9ca3af;">Stop emails when a mate tags me</a></p>'
      || '</td></tr></table></body></html>',
      format(E'%s\n\n%s tagged you in their photo on the Malta Map. Say yes and %s.\n\nYes, I was there: %s\n\nNot you? Open the link and tap Not me.\n\nStop emails when a mate tags me: %s',
             v_head, v_name, v_pay, v_link, v_stop),
      v_stop,
      'tag-' || NEW.id);
    INSERT INTO email_log (user_id, kind, ref, sender, status, request_id)
    VALUES (NEW.tagged_id, 'tag', NEW.id, NEW.tagger_id, CASE WHEN v_req IS NULL THEN 'no_key' ELSE 'sent' END, v_req);
  EXCEPTION WHEN OTHERS THEN
    INSERT INTO email_log (user_id, kind, ref, sender, status) VALUES (NEW.tagged_id, 'tag', NEW.id, NEW.tagger_id, 'failed');
  END;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public._email_tag() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_photo_tags_email ON public.photo_tags;
CREATE TRIGGER trg_photo_tags_email AFTER INSERT ON public.photo_tags
  FOR EACH ROW EXECUTE FUNCTION public._email_tag();

-- The "stop these emails" link in a tag email: the tag's own token names whom it was sent to,
-- so it works with one tap, without signing in. Me turns them back on.
CREATE OR REPLACE FUNCTION public.stop_tag_emails(p_token TEXT)
RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_uid UUID;
BEGIN
  SELECT tagged_id INTO v_uid FROM photo_tags WHERE token = p_token AND tagged_id IS NOT NULL;
  IF v_uid IS NULL THEN RETURN '{"error":"tag_gone"}'; END IF;
  UPDATE users SET email_tags = FALSE WHERE id = v_uid;
  RETURN '{"ok":true}';
END $$;
REVOKE EXECUTE ON FUNCTION public.stop_tag_emails(TEXT) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.stop_tag_emails(TEXT) TO anon, authenticated;

-- ── 2. Together quests ───────────────────────────────────────
-- A together week counts only for a photo of one of its places, posted that week, with a mate
-- tagged who says yes; then it counts for both (paid when the tag is, by trg_photo_tags_quest).
ALTER TABLE public.weekly_quests ADD COLUMN IF NOT EXISTS together BOOLEAN NOT NULL DEFAULT FALSE;

-- Caves are better in pairs, and a ferry day is better with friends: these weeks go together.
UPDATE public.weekly_quests SET together = TRUE,
  blurb = 'Caves are better explored in pairs: no boat and no swim, just a winter morning walk with a mate.'
  WHERE week_start = '2027-01-04';
UPDATE public.weekly_quests SET together = TRUE,
  blurb = 'Take the ferry together: a citadel, salt pans, a coastal path and a cave with a view.'
  WHERE week_start = '2027-02-01';
UPDATE public.weekly_quests SET together = TRUE,
  blurb = 'Slow down with someone: gardens, a harbour lift and the best benches over the water.'
  WHERE week_start = '2027-02-22';
UPDATE public.weekly_quests SET together = TRUE,
  blurb = 'Comino without the crowds: take the ferry with a friend and walk the island.'
  WHERE week_start = '2027-03-15';
UPDATE public.weekly_quests SET together = TRUE,
  blurb = 'Wild flowers on the paths: bring a friend on one of the best walks before the summer heat.'
  WHERE week_start = '2027-04-05';

-- May to September 2027: the sea is warm enough to say swim. Every third week or so goes together.
INSERT INTO public.weekly_quests (week_start, title, blurb, slugs, together) VALUES
  ('2027-05-03', 'First swim of the year',        'The sea is warming up. Brave the first swim of the year at an easy bay.',
     ARRAY['paradise-bay','mistra-bay','imgiebah-beach','ramla-bay-gozo','xlendi-bay'], FALSE),
  ('2027-05-10', 'Sea caves by kayak',            'Paddle into the caves with a friend: one steers, one takes the photo.',
     ARRAY['santa-maria-caves-comino','coral-lagoon','hidden-sea-cave-near-fort-ricasoli','ta-marija-cave','carolina-grotto'], TRUE),
  ('2027-05-17', 'Gozo''s quiet bays',            'Before the summer crowds: the calm bays and inlets of Gozo.',
     ARRAY['hondoq-ir-rummien','wied-il-ghasri','xlendi-bay','inland-sea','ramla-bay-gozo'], FALSE),
  ('2027-05-24', 'Hidden coves',                  'A walk down the cliffs to a cove most people never find.',
     ARRAY['l-ghawseg','fomm-ir-rih','hidden-rocky-beach-near-gnejna','il-kalanka','imgiebah-beach'], FALSE),
  ('2027-05-31', 'Sunset swim',                   'Swim with your mates, then watch the sun go down from the water.',
     ARRAY['fomm-ir-rih','hidden-rocky-beach-near-gnejna','wied-il-ghasri','inland-sea','xlendi-bay'], TRUE),
  ('2027-06-07', 'Clearest water',                'Mask on: the bays and caves with the clearest water on the islands.',
     ARRAY['blue-grotto','coral-lagoon','santa-maria-caves-comino','hondoq-ir-rummien','il-kalanka'], FALSE),
  ('2027-06-14', 'A day on Comino',               'Take the ferry with friends and explore the island beyond the lagoon.',
     ARRAY['elephant-rock','il-gebla-l-imtaqqba','natural-window','l-ghar-ta-bla-saqaf','santa-maria-caves-comino'], TRUE),
  ('2027-06-21', 'The longest days',              'The latest sunsets of the year, from the highest cliffs.',
     ARRAY['dingli-cliffs','migra-l-ferha','rdum-il-qammieh-viewpoint','qarraba-cliffs','ras-id-dawwara'], FALSE),
  ('2027-06-28', 'Early morning swims',           'Beat the heat and the crowds: be in the water before nine.',
     ARRAY['paradise-bay','mistra-bay','il-kalanka','imgiebah-beach','ramla-bay-gozo'], FALSE),
  ('2027-07-05', 'Gozo road trip',                'Share a car with friends and take in Gozo''s west in one day.',
     ARRAY['fungus-rock','inland-sea','wied-il-mielah-window','tas-simar-natural-arch','cittadella-victoria-gozo','gozo-salt-pans-xwejni'], TRUE),
  ('2027-07-12', 'Caves you swim into',           'Calm sea days only: the caves you reach by swimming in.',
     ARRAY['mini-inland-sea','ta-kalanka-sea-cave','hidden-pool-qala','l-ghar-ta-santa-katarina','ghar-hanex'], FALSE),
  ('2027-07-19', 'Evenings in the Three Cities',  'When the day cools down: bastions, a fort and the harbour lights.',
     ARRAY['birgu-vittoriosa','fort-of-st-angelo','st-michael-bastion','la-guardiola','bighi-cot-lift','lower-kalkara-gardens'], FALSE),
  ('2027-07-26', 'Boat day with friends',         'Share a boat: the caves and rocks you can only reach from the sea.',
     ARRAY['blue-grotto','santa-maria-caves-comino','elephant-rock','hofriet-window','inland-sea'], TRUE),
  ('2027-08-02', 'Gozo''s hidden swims',          'A pool in the rocks, a valley that ends in the sea and a cave with a view.',
     ARRAY['hidden-pool-qala','wied-il-ghasri','carolina-grotto','l-ghar-ta-santa-katarina','tas-simar-natural-arch'], FALSE),
  ('2027-08-09', 'Old towns after dark',          'Walk the old streets when the stone cools down and the lights come on.',
     ARRAY['mdina-the-silent-city','cittadella-victoria-gozo','birgu-vittoriosa','la-guardiola'], FALSE),
  ('2027-08-16', 'Swim with your mates',          'Pick a hidden cove, bring your friends and tag each other.',
     ARRAY['l-ghawseg','fomm-ir-rih','il-kalanka','mistra-bay','imgiebah-beach'], TRUE),
  ('2027-08-23', 'Snorkel Gozo',                  'The bays and inlets of Gozo, from under the water.',
     ARRAY['hondoq-ir-rummien','xlendi-bay','wied-il-ghasri','inland-sea','hidden-pool-qala'], FALSE),
  ('2027-08-30', 'End of summer sunsets',         'Gather your mates for one of the last long summer sunsets.',
     ARRAY['dingli-cliffs','migra-l-ferha','rdum-il-qammieh-viewpoint','qarraba-cliffs','ras-id-dawwara','xlendi-tower-coastal-path'], TRUE),
  ('2027-09-06', 'September swims',               'The sea is at its warmest and the crowds have gone home.',
     ARRAY['paradise-bay','ramla-bay-gozo','xlendi-bay','mistra-bay','hondoq-ir-rummien'], FALSE),
  ('2027-09-13', 'Windows by the sea',            'Rock windows and arches the waves carved out, seen from the coast.',
     ARRAY['ras-il-mignuna-window','wied-il-mielah-window','tas-simar-natural-arch','natural-window','hofriet-window'], FALSE),
  ('2027-09-20', 'Kayak the coast',               'Rent a double kayak: caves and coves from the water, with a friend.',
     ARRAY['ghar-hanex','coral-lagoon','santa-maria-caves-comino','carolina-grotto','ta-marija-cave','hidden-sea-cave-near-fort-ricasoli'], TRUE),
  ('2027-09-27', 'Back to the trails',            'Cooler mornings are back: the first walks of the autumn.',
     ARRAY['wied-il-ghasel','victoria-lines-top-of-the-world','munxar-path','babu-valley','il-mara'], FALSE)
ON CONFLICT (week_start) DO NOTHING;

DO $$
DECLARE v_bad TEXT;
BEGIN
  SELECT string_agg(DISTINCT s, ', ') INTO v_bad
  FROM weekly_quests q, unnest(q.slugs) s WHERE s NOT IN (SELECT slug FROM places);
  IF v_bad IS NOT NULL AND EXISTS (SELECT 1 FROM places) THEN RAISE EXCEPTION 'weekly_quests name places the map does not know: %', v_bad; END IF;
END $$;

-- This week's quest, or null; `together` says it needs a mate.
CREATE OR REPLACE FUNCTION public.current_quest()
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('week_start', q.week_start, 'title', q.title, 'blurb', q.blurb, 'slugs', to_jsonb(q.slugs),
           'together', q.together,
           'xp', (SELECT xp FROM xp_rules WHERE action = 'quest_completed'),
           'done', auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM xp_events e WHERE e.user_id = auth.uid()
                     AND e.action = 'quest_completed' AND e.ref_id = q.week_start::text))
  FROM weekly_quests q
  WHERE q.week_start = date_trunc('week', (now() AT TIME ZONE 'Europe/Malta'))::date;
$$;
REVOKE EXECUTE ON FUNCTION public.current_quest() FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.current_quest() TO anon, authenticated;

-- A photo alone completes a week, except a together week.
CREATE OR REPLACE FUNCTION public.place_photos_quest()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_quest weekly_quests%ROWTYPE;
  v_gain  INTEGER;
BEGIN
  IF NEW.approved_at IS NULL OR NEW.hidden_at IS NOT NULL THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' AND OLD.approved_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT * INTO v_quest FROM weekly_quests
  WHERE week_start = date_trunc('week', (NEW.created_at AT TIME ZONE 'Europe/Malta'))::date AND NEW.slug = ANY(slugs)
    AND NOT together;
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

-- A tag just paid (the mate said yes and the photo is approved): if the photo was posted during a
-- together week at one of its places, the quest is done for both of them.
CREATE OR REPLACE FUNCTION public._photo_tags_quest()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_photo place_photos%ROWTYPE;
  v_quest weekly_quests%ROWTYPE;
  v_title TEXT;
  v_pair  UUID[];
  v_gain  INTEGER;
BEGIN
  IF NEW.photo_id IS NULL OR NEW.tagged_id IS NULL OR NEW.settled_at IS NULL OR OLD.settled_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT * INTO v_photo FROM place_photos WHERE id = NEW.photo_id;
  IF NOT FOUND THEN RETURN NEW; END IF;
  SELECT * INTO v_quest FROM weekly_quests
  WHERE together AND week_start = date_trunc('week', (v_photo.created_at AT TIME ZONE 'Europe/Malta'))::date
    AND v_photo.slug = ANY(slugs);
  IF NOT FOUND THEN RETURN NEW; END IF;
  SELECT title INTO v_title FROM places WHERE slug = v_photo.slug;
  v_pair := ARRAY[NEW.tagger_id, NEW.tagged_id];
  FOR i IN 1..2 LOOP
    v_gain := _grant_xp(v_pair[i], 'quest_completed', v_quest.week_start::text);
    IF v_gain > 0 THEN
      PERFORM _notify(v_pair[i], 'achievement', format('Quest done together: +%s XP', v_gain),
        format('<p>You and %s explored %s together for this week''s quest, <strong>%s</strong>. A new quest starts on Monday.</p>',
               _html((SELECT COALESCE(NULLIF(trim(display_name), ''), 'your mate') FROM users WHERE id = v_pair[3 - i])),
               _html(v_title), _html(v_quest.title)),
        '/malta/passport', 'My passport');
    END IF;
  END LOOP;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public._photo_tags_quest() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_photo_tags_quest ON public.photo_tags;
CREATE TRIGGER trg_photo_tags_quest AFTER UPDATE OF settled_at ON public.photo_tags
  FOR EACH ROW EXECUTE FUNCTION public._photo_tags_quest();

-- ── 3. Top duos ──────────────────────────────────────────────
-- The pairs who explored the most places (and spots) together: this month (Malta time) or of all
-- time. Each place counts once per pair; first to reach their count ranks first. Like the
-- rankings, the map's admins are not on it. Only what passports already show publicly.
CREATE OR REPLACE FUNCTION public.top_duos(p_period TEXT DEFAULT 'month', p_limit INTEGER DEFAULT 10)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH paid AS (
    SELECT LEAST(t.tagger_id, t.tagged_id) AS a, GREATEST(t.tagger_id, t.tagged_id) AS b,
           CASE s.kind WHEN 'place' THEN 'place:' || s.place_slug ELSE 'spot:' || s.spot END AS ref,
           t.settled_at
    FROM photo_tags t, LATERAL _tag_subject(t.photo_id, t.spot_id, t.spot_photo_id) s
    WHERE t.tagged_id IS NOT NULL AND t.settled_at IS NOT NULL AND t.declined_at IS NULL AND s.visible
      AND (p_period <> 'month'
           OR t.settled_at >= date_trunc('month', now() AT TIME ZONE 'Europe/Malta') AT TIME ZONE 'Europe/Malta')
  ), duos AS (
    SELECT a, b, count(DISTINCT ref)::INTEGER AS places, max(settled_at) AS reached
    FROM paid p
    WHERE NOT EXISTS (SELECT 1 FROM users u WHERE u.id IN (p.a, p.b) AND u.role = 'admin')
    GROUP BY a, b
  ), ranked AS (
    SELECT a, b, places, ROW_NUMBER() OVER (ORDER BY places DESC, reached ASC, a, b) AS rank FROM duos
  )
  SELECT COALESCE(jsonb_agg(jsonb_build_object('rank', rank, 'a', _author(a), 'b', _author(b), 'places', places)
                            ORDER BY rank), '[]'::jsonb)
  FROM ranked WHERE rank <= LEAST(GREATEST(COALESCE(p_limit, 10), 1), 50);
$$;
REVOKE EXECUTE ON FUNCTION public.top_duos(TEXT, INTEGER) FROM PUBLIC;
GRANT  EXECUTE ON FUNCTION public.top_duos(TEXT, INTEGER) TO anon, authenticated;
