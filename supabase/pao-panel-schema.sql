-- ============================================================
-- Pao panel: private control panel for @soypaolabedoya (Paola Bedoya)
-- Idempotent, safe to re-run.  NOT applied by any build or deploy.
--
-- TARGET PROJECT: jm-bookings (odmwjhysvvbhxytyefhv). The panel reuses the JM Booking
-- login, so these tables must live next to that project's auth.users.
-- Run this entire file in: Supabase Dashboard -> SQL Editor -> Run
-- (or `sbsql < supabase/pao-panel-schema.sql`).  See documentation/PAO_PANEL.md.
--
-- How the pieces talk:
--
--   Browser panel (/pao-panel-7q4m)        Mac script (no service role key)
--   signed-in panel user, RLS applies       anon/publishable key + long bridge token
--   -------------------------------        ----------------------------------------
--   SELECT  pao_snapshot (state, chats,    rpc pao_bridge_push   -> writes row 'state', 'chats' or 'shot:...'
--           and one row per capture)       rpc pao_bridge_drop   -> deletes a 'shot:...' row
--   INSERT  pao_commands  (buttons)         rpc pao_bridge_pull   -> reads new commands
--   SELECT  pao_commands  (own)             rpc pao_bridge_done   -> marks command done/failed
--   INSERT  pao_messages  (chat, author=user)
--   SELECT  pao_messages                    rpc pao_bridge_inbox  -> reads new chat messages
--                                           rpc pao_bridge_status -> seen / working / answered
--                                           rpc pao_bridge_say    -> Claude's replies
--
-- The Mac can only ever call the seven pao_bridge_* functions, and each one refuses unless the
-- caller proves it knows the bridge token (only its SHA-256 is stored, in pao_bridge_secret,
-- which no client role can read).  Nothing else in the database is reachable with it.
--
-- The panel's chat is a MIRROR of the project's chats in the desktop app (Satura, project
-- "Paola bedoya"): the Mac pushes them as snapshot row 'chats'; what people type in the panel
-- travels as pao_messages (chat_id = the target chat, NULL = the main chat) and a brand new
-- chat as a 'chat_new' command.
--
-- These are NOT booking-domain item tables: no org_id, no soft delete.  pao_commands and
-- pao_messages are append-only logs (clients have no UPDATE or DELETE); status changes are
-- made only by the bridge functions below.
-- ============================================================

-- pgcrypto provides digest() for the token check.  Supabase keeps extensions in the
-- `extensions` schema; the functions below call extensions.digest explicitly.
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;


-- ── Tables ───────────────────────────────────────────────────

-- Who may open the panel.  Add people here (see the commented examples at the bottom).
CREATE TABLE IF NOT EXISTS public.pao_panel_users (
  user_id  UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  added_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Rows written by the Mac (see pao_bridge_push):
--   id = 'state': the whole picture the panel renders (comments, jobs, numbers, ideas, health...)
--   id = 'chats': the mirror of the project's chats {generated_at, chats: [{id, name,
--                 updated_at, messages: [{role: 'user'|'assistant', text, at}]}]}
--   id = 'shot:<instagram|facebook>:<16 hex>': the capture of one comment's thread, as read in
--                 Business Suite: {image: 'data:image/jpeg;base64,...', taken_at: <iso>}.  The panel
--                 reads one only when someone taps "Ver captura" (never all of them); the Mac
--                 removes it with pao_bridge_drop once the comment is done.
CREATE TABLE IF NOT EXISTS public.pao_snapshot (
  id         TEXT PRIMARY KEY,
  data       JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Button presses from the panel (approve a reply, pause a job, idea feedback, stop all...).
-- The Mac reads status = 'new' rows and marks each 'done' or 'failed' with a result line.
CREATE TABLE IF NOT EXISTS public.pao_commands (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID DEFAULT auth.uid(),
  kind       TEXT NOT NULL,                      -- allowed values: pao_commands_kind_check, below
  target     TEXT,
  payload    JSONB NOT NULL DEFAULT '{}',
  status     TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'done', 'failed')),
  result     TEXT,
  done_at    TIMESTAMPTZ
);

-- The chat with Claude.  Free text goes here; buttons go through pao_commands.
-- chat_id is the id of the chat the text is for (an id from the 'chats' mirror); NULL = the main chat.
CREATE TABLE IF NOT EXISTS public.pao_messages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  author     TEXT NOT NULL CHECK (author IN ('user', 'claude', 'system')),
  chat_id    TEXT CHECK (chat_id IS NULL OR length(chat_id) <= 100),
  user_id    UUID DEFAULT auth.uid(),
  user_label TEXT CHECK (user_label IS NULL OR length(user_label) <= 120),
  text       TEXT NOT NULL CHECK (length(text) <= 8000 AND btrim(text) <> ''),
  reply_to   UUID REFERENCES public.pao_messages(id),
  status     TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent', 'seen', 'working', 'answered', 'failed'))
);

-- The bridge token's SHA-256 (single row).  RLS on, NO policies, no grants to client roles:
-- nobody can read it through the API.  Set it once by hand, see the bottom of this file.
CREATE TABLE IF NOT EXISTS public.pao_bridge_secret (
  id         INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  token_hash TEXT NOT NULL
);

-- The allowed command kinds, in one place.  CREATE TABLE IF NOT EXISTS never touches a table that
-- already exists, so the list is (re)applied as a named constraint: drop + add keeps this file
-- re-runnable and lets a later version add a kind.  Payloads:
--   comment_approve / comment_force  {option: 1|2, text}      publish exactly `text`
--   comment_self                     {}   the person answers it herself; the card waits and leaves on its own
--   comment_reopen                   {}   put a 'self' comment back on the list
--   comment_skip                     {}   do not answer
--   comment_edit                     {option1, option2}       (no longer sent by the panel)
--   refresh                          {}   the Mac pushes its state (and chats) now
--   chat_new                         {name, text}
ALTER TABLE public.pao_commands DROP CONSTRAINT IF EXISTS pao_commands_kind_check;
ALTER TABLE public.pao_commands ADD CONSTRAINT pao_commands_kind_check CHECK (kind IN (
  'comment_approve', 'comment_skip', 'comment_force', 'comment_edit', 'comment_self', 'comment_reopen',
  'job_pause', 'job_resume', 'job_run',
  'stop_all', 'resume_all',
  'order', 'idea_feedback', 'feedback',
  'refresh',
  'chat_new'));

CREATE INDEX IF NOT EXISTS pao_commands_new_idx      ON public.pao_commands (created_at) WHERE status = 'new';
CREATE INDEX IF NOT EXISTS pao_commands_by_user_idx  ON public.pao_commands (created_by, created_at DESC);
CREATE INDEX IF NOT EXISTS pao_messages_created_idx  ON public.pao_messages (created_at DESC);
CREATE INDEX IF NOT EXISTS pao_messages_chat_idx     ON public.pao_messages (chat_id, created_at DESC);
CREATE INDEX IF NOT EXISTS pao_messages_inbox_idx    ON public.pao_messages (created_at) WHERE author = 'user' AND status = 'sent';


-- ── Row Level Security ───────────────────────────────────────

ALTER TABLE public.pao_panel_users  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pao_snapshot     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pao_commands     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pao_messages     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pao_bridge_secret ENABLE ROW LEVEL SECURITY;   -- and deliberately no policy

-- A user may see only their own membership row (this is how the panel asks "am I in?").
DROP POLICY IF EXISTS "pao_panel_users: read own" ON public.pao_panel_users;
CREATE POLICY "pao_panel_users: read own"
  ON public.pao_panel_users FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- Everything else: panel users only.  The membership subquery reads pao_panel_users under the
-- caller's own RLS, which is exactly "own row", so a non-member sees an empty set.
DROP POLICY IF EXISTS "pao_snapshot: panel users read" ON public.pao_snapshot;
CREATE POLICY "pao_snapshot: panel users read"
  ON public.pao_snapshot FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) IN (SELECT user_id FROM public.pao_panel_users));

DROP POLICY IF EXISTS "pao_commands: panel users read" ON public.pao_commands;
CREATE POLICY "pao_commands: panel users read"
  ON public.pao_commands FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) IN (SELECT user_id FROM public.pao_panel_users));

-- Insert only as yourself, only as a fresh 'new' command with no result yet.
DROP POLICY IF EXISTS "pao_commands: panel users insert own" ON public.pao_commands;
CREATE POLICY "pao_commands: panel users insert own"
  ON public.pao_commands FOR INSERT
  TO authenticated
  WITH CHECK (
    created_by = (SELECT auth.uid())
    AND status = 'new'
    AND result IS NULL
    AND done_at IS NULL
    AND (SELECT auth.uid()) IN (SELECT user_id FROM public.pao_panel_users)
  );

DROP POLICY IF EXISTS "pao_messages: panel users read" ON public.pao_messages;
CREATE POLICY "pao_messages: panel users read"
  ON public.pao_messages FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) IN (SELECT user_id FROM public.pao_panel_users));

-- A person can write only as themselves, only as 'user', only as a fresh 'sent' message.
-- 'claude' and 'system' rows can only come from the bridge functions.
DROP POLICY IF EXISTS "pao_messages: panel users insert own" ON public.pao_messages;
CREATE POLICY "pao_messages: panel users insert own"
  ON public.pao_messages FOR INSERT
  TO authenticated
  WITH CHECK (
    author = 'user'
    AND user_id = (SELECT auth.uid())
    AND status = 'sent'
    AND (SELECT auth.uid()) IN (SELECT user_id FROM public.pao_panel_users)
  );
-- No UPDATE / DELETE policies anywhere: clients cannot change or remove a row.


-- ── Grants ───────────────────────────────────────────────────
-- This database has no ALTER DEFAULT PRIVILEGES (see bookings-schema.sql), so every grant is
-- explicit.  anon gets nothing on these tables.
REVOKE ALL ON public.pao_panel_users, public.pao_snapshot, public.pao_commands,
              public.pao_messages, public.pao_bridge_secret FROM PUBLIC, anon;
REVOKE ALL ON public.pao_bridge_secret FROM authenticated;

GRANT SELECT ON public.pao_panel_users, public.pao_snapshot TO authenticated;
GRANT SELECT ON public.pao_commands, public.pao_messages    TO authenticated;

-- Column-level INSERT: a panel user can supply only these columns.  created_by, status and
-- user_id come from their defaults (auth.uid() / 'new' / 'sent'), and result / done_at can
-- never be written from the browser.
GRANT INSERT (kind, target, payload)                     ON public.pao_commands TO authenticated;
GRANT INSERT (author, chat_id, text, user_label, reply_to) ON public.pao_messages TO authenticated;

-- Edge Functions / admin tooling with the service role (it bypasses RLS but still needs grants).
-- pao_bridge_secret is intentionally left out: only the SQL editor (postgres) touches it.
GRANT ALL ON public.pao_panel_users, public.pao_snapshot, public.pao_commands,
             public.pao_messages TO service_role;


-- ── Realtime ─────────────────────────────────────────────────
-- Idempotent: each ADD is a no-op if the table is already published.
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.pao_snapshot;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.pao_commands;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.pao_messages;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;


-- ── Bridge functions (what the Mac calls with the anon key + token) ──────────
-- All SECURITY DEFINER with a pinned search_path.  EXECUTE is revoked from PUBLIC first
-- (a new function starts with EXECUTE for PUBLIC in this database) and then granted to the
-- two API roles; the token check inside is the real gate.

-- The single gate.  Not callable from the API: the public functions below call it as the
-- function owner.  Compares SHA-256 hex of the token with the stored hash; anything else,
-- including an empty pao_bridge_secret, is 'forbidden' (SQLSTATE 42501 -> HTTP 403).
CREATE OR REPLACE FUNCTION public.pao_bridge_check(p_token TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  IF p_token IS NULL OR NOT COALESCE(
       encode(extensions.digest(p_token, 'sha256'), 'hex')
         = (SELECT lower(token_hash) FROM public.pao_bridge_secret WHERE id = 1),
       FALSE)
  THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_check(TEXT) FROM PUBLIC, anon, authenticated;


-- Replace one snapshot row: 'state' (the dashboard), 'chats' (the mirror of the project's chats)
-- or 'shot:<instagram|facebook>:<16 hex>' (the capture of one comment's thread, a JPEG as a data
-- URI, at most 600 KB of JSON text).  Any other id is refused.
CREATE OR REPLACE FUNCTION public.pao_bridge_push(p_token TEXT, p_id TEXT, p_data JSONB)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  IF p_id IS NULL OR NOT (p_id IN ('state', 'chats') OR p_id ~ '^shot:(instagram|facebook):[0-9a-f]{16}$') THEN
    RAISE EXCEPTION 'invalid id (state, chats or shot:<instagram|facebook>:<16 hex>)' USING ERRCODE = '22023';
  END IF;
  IF p_id LIKE 'shot:%' AND length(p_data::text) > 614400 THEN
    RAISE EXCEPTION 'shot too large (600 KB at most)' USING ERRCODE = '22023';
  END IF;
  INSERT INTO public.pao_snapshot (id, data, updated_at)
  VALUES (p_id, p_data, NOW())
  ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_push(TEXT, TEXT, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_push(TEXT, TEXT, JSONB) TO anon, authenticated;


-- Remove a capture once its comment is done.  Only 'shot:%' rows can be deleted this way: the
-- 'state' and 'chats' rows are never reachable by it.
CREATE OR REPLACE FUNCTION public.pao_bridge_drop(p_token TEXT, p_id TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  IF p_id IS NULL OR p_id NOT LIKE 'shot:%' THEN
    RAISE EXCEPTION 'invalid id (only shot:... rows can be dropped)' USING ERRCODE = '22023';
  END IF;
  DELETE FROM public.pao_snapshot WHERE id = p_id AND id LIKE 'shot:%';
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_drop(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_drop(TEXT, TEXT) TO anon, authenticated;


-- New commands, oldest first, at most 100 per call.
CREATE OR REPLACE FUNCTION public.pao_bridge_pull(p_token TEXT)
RETURNS SETOF public.pao_commands
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  RETURN QUERY
    SELECT * FROM public.pao_commands
    WHERE status = 'new'
    ORDER BY created_at ASC
    LIMIT 100;
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_pull(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_pull(TEXT) TO anon, authenticated;


-- Close a command: 'done' or 'failed', with a result line (kept to 2000 characters).
CREATE OR REPLACE FUNCTION public.pao_bridge_done(p_token TEXT, p_id UUID, p_status TEXT, p_result TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  IF p_status IS NULL OR p_status NOT IN ('done', 'failed') THEN
    RAISE EXCEPTION 'invalid status (done or failed)' USING ERRCODE = '22023';
  END IF;
  UPDATE public.pao_commands
     SET status = p_status, result = left(p_result, 2000), done_at = NOW()
   WHERE id = p_id;
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_done(TEXT, UUID, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_done(TEXT, UUID, TEXT, TEXT) TO anon, authenticated;


-- Chat: new messages from people, oldest first (at most 100 per call).
CREATE OR REPLACE FUNCTION public.pao_bridge_inbox(p_token TEXT)
RETURNS SETOF public.pao_messages
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  RETURN QUERY
    SELECT * FROM public.pao_messages
    WHERE author = 'user' AND status = 'sent'
    ORDER BY created_at ASC
    LIMIT 100;
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_inbox(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_inbox(TEXT) TO anon, authenticated;


-- Chat: move a person's message along (the ticks under it in the panel).
CREATE OR REPLACE FUNCTION public.pao_bridge_status(p_token TEXT, p_id UUID, p_status TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  IF p_status IS NULL OR p_status NOT IN ('seen', 'working', 'answered', 'failed') THEN
    RAISE EXCEPTION 'invalid status (seen, working, answered or failed)' USING ERRCODE = '22023';
  END IF;
  UPDATE public.pao_messages SET status = p_status WHERE id = p_id AND author = 'user';
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_status(TEXT, UUID, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_status(TEXT, UUID, TEXT) TO anon, authenticated;


-- Chat: Claude speaks.  Inserts an author = 'claude' message (text kept to 8000 characters);
-- when it answers a message, that message becomes 'answered' and Claude's reply lands in the
-- SAME chat (chat_id is inherited from the message being answered).  Returns the new id.
CREATE OR REPLACE FUNCTION public.pao_bridge_say(p_token TEXT, p_text TEXT, p_reply_to UUID DEFAULT NULL)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_id      UUID;
  v_chat_id TEXT;
BEGIN
  PERFORM public.pao_bridge_check(p_token);
  IF p_text IS NULL OR btrim(p_text) = '' THEN
    RAISE EXCEPTION 'empty text' USING ERRCODE = '22023';
  END IF;

  IF p_reply_to IS NOT NULL THEN
    SELECT chat_id INTO v_chat_id FROM public.pao_messages WHERE id = p_reply_to;
  END IF;

  INSERT INTO public.pao_messages (author, chat_id, user_id, user_label, text, reply_to, status)
  VALUES ('claude', v_chat_id, NULL, 'Claude', left(p_text, 8000), p_reply_to, 'sent')
  RETURNING id INTO v_id;

  IF p_reply_to IS NOT NULL THEN
    UPDATE public.pao_messages SET status = 'answered' WHERE id = p_reply_to AND author = 'user';
  END IF;

  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION public.pao_bridge_say(TEXT, TEXT, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.pao_bridge_say(TEXT, TEXT, UUID) TO anon, authenticated;


-- ── Manual steps (commented: run by hand, never commit a value) ─────────────

-- 1. The bridge token.  Make a long random token on the Mac, keep the token in the Mac's own
--    config, and store ONLY its SHA-256 here:
-- insert into pao_bridge_secret(token_hash) values ('<sha256 hex of the bridge token>');  -- run separately, never commit the value
--    To rotate it later:
--    insert into pao_bridge_secret(id, token_hash) values (1, '<new sha256 hex>')
--      on conflict (id) do update set token_hash = excluded.token_hash;

-- 2. Who may open the panel.  The person must sign in to the panel ONCE first (they will see
--    "Sin acceso"), so that their auth.users row exists; then add them by email:
-- insert into pao_panel_users(user_id) select id from auth.users where email = '...';
--    To remove someone:
--    delete from pao_panel_users where user_id = (select id from auth.users where email = '...');

-- 3. Sanity checks after running this file:
--    select extname, extnamespace::regnamespace from pg_extension where extname = 'pgcrypto';  -- expect: extensions
--    select tablename from pg_publication_tables where pubname = 'supabase_realtime' and tablename like 'pao_%';  -- expect 3 rows
--    select pao_bridge_pull('wrong');   -- expect: ERROR forbidden
--    select pao_bridge_drop('wrong', 'shot:instagram:0123456789abcdef');   -- expect: ERROR forbidden
--    select pg_get_constraintdef(oid) from pg_constraint where conname = 'pao_commands_kind_check';   -- expect: comment_self, comment_reopen, refresh in the list
