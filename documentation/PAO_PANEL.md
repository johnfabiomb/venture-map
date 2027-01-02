# Pao panel

A private control panel for one client's Instagram/Facebook account (Paola Bedoya, @soypaolabedoya). It lets her and the people helping her approve comment replies, give feedback on content ideas, pause or run the automated jobs, read the numbers, see whether everything is healthy, and talk to Claude, all from a phone.

- **Route:** `/pao-panel-7q4m` (`PAO_PANEL_PATH` in `src/app/pao-panel/pao-panel.config.ts`). Hidden: not linked anywhere, not in `sitemap.xml`, not in `prerender-routes.txt`, `noindex`. It is served by the SPA fallback (`docs/404.html`) like the booking app.
- **Language:** Spanish (Colombia). Mobile first (one hand, phone keyboard), adapts to tablet and desktop.
- **Lives in:** the JM Booking Supabase project (jm-bookings, ref `odmwjhysvvbhxytyefhv`), sharing its login. The SQL is `supabase/pao-panel-schema.sql`.
- **Status:** written, builds, **not deployed and the SQL has not been run.** Nothing here is live until the steps under "Setup runbook" are done.

---

## How it works

The panel never talks to the Mac directly, and the Mac never holds a service-role key. The database is the mailbox between them.

```
 Browser panel (signed-in person, RLS applies)          Mac script (anon key + bridge token)
 ---------------------------------------------          ------------------------------------
 reads   pao_snapshot   'state', 'chats' (+ one         <--  rpc pao_bridge_push(token, id, json)
         'shot:...' row per capture, on demand)         <--  rpc pao_bridge_drop(token, 'shot:...')
 inserts pao_commands   (buttons)                   -->  rpc pao_bridge_pull(token)       new commands
 reads   pao_commands   (own)                       <--  rpc pao_bridge_done(token, id, 'done'|'failed', result)
 inserts pao_messages   (free text, author 'user')  -->  rpc pao_bridge_inbox(token)      new chat messages
 reads   pao_messages                               <--  rpc pao_bridge_status(token, id, status)   ticks
                                                    <--  rpc pao_bridge_say(token, text, reply_to)  Claude's replies
```

- **Snapshots** are whole-picture rows the Mac rewrites every minute or so. The panel renders what is there and never computes business data.
- **Buttons** (approve a reply, pause a job, stop everything, idea feedback, new chat) become rows in `pao_commands`. The Mac pulls `status = 'new'` rows, does the work, and closes each with `done` or `failed` plus a result line. The panel shows that line under the button ("En cola", "Hecho", "Falló").
- **Free text** goes to `pao_messages`, not to commands. The chat screen shows the mirrored conversation from the `chats` snapshot plus the panel's own messages that the mirror does not contain yet, with delivery ticks.
- **Security on the browser side** is only RLS and column grants: a panel user can read the three tables and insert rows as themselves, with `status` fixed by defaults/policy. Nobody can UPDATE or DELETE anything from the browser. **Security on the Mac side** is the bridge token: every `pao_bridge_*` function calls `pao_bridge_check`, which compares the SHA-256 of the token with the hash in `pao_bridge_secret` (RLS on, no policy, no grant: unreadable through the API) and raises `forbidden` otherwise.

### Access

Anyone may open the URL and see a login form (Google or magic link, the same `BookingsAuthService` as the booking admin). After signing in the panel asks `pao_panel_users` whether that person is on the list. If not, they see "Sin acceso" and nothing else; RLS returns empty sets to them anyway. Being a booking-app admin gives no access to the panel, and the reverse is also true.

### Health and the Mac chip

Health lives in ONE place per screen, so the same fact is never shown twice:

- **The header chip** ("Mac en línea", "Hay problemas", "Mac sin conexión desde HH:MM") is coloured by the worst light and opens a bottom sheet "Estado" with the list. Comentarios, Ideas, Números and Chat show nothing else about health.
- **Trabajos** keeps the same list as a card at the top (it is where a failing job is fixed), using the same component (`ui/pao-health-card`, `flat` inside the sheet).
- **Rows come from `health.checks` when the Mac sends any**, and only then: each is `{ id, label, ok, detail, at }`. Without `checks`, the five derived rows are built from the other `health` fields (Mac encendido y conectado, Claude responde, sesión de Facebook abierta, sin advertencias de Meta, trabajos sin fallas). The "Mac encendido y conectado" row always carries the "Última señal hace N min" line.
- The Mac counts as **offline** once the `state` snapshot is older than **3 minutes** (`MAC_ONLINE_MS`). The chip then reads "Mac sin conexión desde HH:MM", the Mac row becomes "El Mac no responde desde HH:MM: puede estar apagado, dormido o sin internet. Tus órdenes quedan en fila." and every other row is shown muted as "Dato de antes de que el Mac dejara de responder" instead of green.
- A failing row has a button "Pedirle a Claude que lo revise" that opens the main chat with a prefilled message.

---

## Data contract: snapshot rows

Everything is optional. The Mac is a script and versions of it come and go, so the panel renders what is present and drops anything with the wrong shape (`pao-panel.parse.ts`). The typed contract is `src/app/pao-panel/pao-panel.models.ts`.

### Row `state`

```json
{
  "generated_at": "2027-01-02T10:15:00Z",
  "stop_all": false,
  "comments": {
    "pending": [{
      "id": "instagram:0123456789abcdef", "platform": "instagram", "post_caption": "...", "post_link": "https://...",
      "profile_link": "https://...", "comment_link": "https://... or null", "bs_link": "https://... or null",
      "author": "@alguien", "text": "...", "thread": ["name: text"], "in_thread": true, "why": "...",
      "option1": "...", "option2": "...", "seen_at": "2027-01-02 08:39",
      "commented_at": "2027-01-01T09:12:00-05:00 or null", "commented_exact": true, "ago": "2d",
      "state": "generating | ready | queued | sending | failed | self | personal | answered_elsewhere",
      "kind": "reply | personal | answered_elsewhere | error | skip (older Mac versions)", "note": "...",
      "has_shot": true, "shot_at": "2027-01-02T08:44:03-05:00"
    }],
    "history": [{ "id": "c0", "platform": "facebook", "post_caption": "...", "post_link": "...",
                  "profile_link": "https://...", "author": "...", "text": "...", "final": "what was posted",
                  "done_at": "...", "state": "published | answered | skipped | done" }]
  },
  "jobs": [{ "id": "j1", "name": "...", "what": "...", "schedule": "...", "paused": false,
             "state": "idle | running | waiting | failed", "last_run": "...", "last_result": "...", "next_run": "..." }],
  "invites": { "today": 12, "goal": 40, "total": 900,
               "last_sitting": { "at": "...", "invited": 20, "stopped": "reason or true" },
               "by_day": [{ "day": "2027-01-01", "n": 35 }] },
  "stats": { "updated_at": "...",
             "followers": { "instagram": 1000, "facebook": 500 },
             "followers_by_day": [{ "day": "2027-01-01", "instagram": 990, "facebook": 498 }],
             "posts": [{ "platform": "instagram", "caption": "...", "link": "...", "published": "...",
                         "views": 0, "likes": 0, "comments": 0, "shares": 0, "saves": 0, "follows": 0 }] },
  "ideas": [{ "id": "i1", "date": "...", "title": "...", "hook": "...", "why": "...", "how": "...",
              "references": [{ "url": "https://...", "label": "..." }],
              "status": "new | liked | disliked | made", "feedback": "..." }],
  "alerts": [{ "level": "info | warn | urgent", "text": "...", "at": "..." }],
  "learned": ["a lesson Claude keeps"],
  "health": {
    "mac_seen_at": "...", "satura_running": true,
    "claude_ok_at": "...", "claude_ok": true,
    "facebook_signed_in": true, "warning": null,
    "checks": [{ "id": "x", "label": "...", "ok": true, "detail": "...", "at": "..." }],
    "errors": [{ "job": "j1", "text": "...", "at": "..." }]
  }
}
```

**What each comment field does on the card**

| Field | On the card |
|---|---|
| `state` | The chip and which buttons exist. `ready` Por aprobar; `generating` Generando opciones (the box shows a skeleton, Publicar is off); `queued` En cola; `sending` Publicando; `failed` Falló (`note` is shown in red, the box stays editable, Publicar retries); `self` La respondes tú (no box, only "Volver a la lista"); `personal` Para ti; `answered_elsewhere` Ya tenía respuesta (Publicar becomes "Publicar de todas formas", sent as `comment_force`). Without `state` the older `kind` is mapped (`personal`, `answered_elsewhere`, `error` becomes `failed`, anything else `ready`). An unknown value from a newer Mac is ignored, not fatal. |
| `profile_link` | The `@author` is the link (opens in a new tab). No link: plain text. |
| `comment_link`, `bs_link` | "Ver comentario" when `comment_link` is set (Facebook). Otherwise "Ver en Business Suite" when `bs_link` is set (Instagram has no link to one comment). Neither: no button. Only `http(s)` is ever linked. |
| `commented_at`, `commented_exact`, `ago` | Top right. Exact (`commented_exact: true` with a `commented_at`): "hoy 14:05", "ayer 09:12" or "1 ene 14:05" (Colombia time). Not exact: the network's own `ago`, shown as "hace 2 d". No `ago`: the day and time from `commented_at`. Nothing at all: "visto hace N min" from `seen_at`, in italics. `seen_at` may be ISO or the Mac's "YYYY-MM-DD HH:MM". |
| `in_thread`, `thread` | A grey "En un hilo" badge, and "Ver el hilo (n)" expanding the lines above the comment. |
| `post_caption`, `post_link` | A small grey strip: the caption (two lines at most, cut by CSS so an emoji can never be split) and "Ver video". |
| `why` | One small muted line under the strip. |
| `has_shot`, `shot_at` | The "Ver captura" button (see the next section). |
| `option1`, `option2` | The two tabs of the single reply box. |

**Counts.** "Por aprobar (n)" and the red badge on the Comentarios tab count only the cards that wait for a person (`ready`, `personal`, `answered_elsewhere`, `failed`). Cards already in motion (`generating`, `queued`, `sending`, `self`) are listed below them but not counted.

`health` is described under "Health and the Mac chip".

### Rows `shot:<instagram|facebook>:<16 hex>`

The evidence behind a comment: a picture of its thread as read in Business Suite.

```json
{ "image": "data:image/jpeg;base64,...", "taken_at": "2027-01-02T08:44:03-05:00" }
```

- The id is the comment's id (`instagram:0123456789abcdef`) prefixed with `shot:`. `pao_bridge_push` accepts only `state`, `chats` and ids of exactly this shape, and **refuses a capture over 600 KB** (`length(p_data::text) > 614400`), so a screenshot must be a JPEG of that size or less.
- The panel never downloads them in bulk. Its realtime subscription on `pao_snapshot` is filtered to `id=in.(state,chats)` and the polling reads only `state` and `chats`. A row is fetched **only when someone taps "Ver captura"**, then held in memory until the viewer closes.
- The viewer is full screen on a dark ground: the picture fits the width and scrolls, pinch zoom works natively on a phone, the + / - buttons zoom in steps on a computer, and the top says "Tomada hoy 08:44". It shows "Cargando la captura..." while it loads and "No se pudo cargar" with "Reintentar" when it cannot. The panel validates the data URI (`data:image/(jpeg|png|webp);base64,...`) before it reaches an `<img>`.
- The Mac sets `has_shot` and `shot_at` on the comment, and deletes the row with `pao_bridge_drop` once the comment is done.

### Row `chats`

A mirror of the project's chats in the desktop app (Satura, project "Paola bedoya"), newest message last, about 60 per chat:

```json
{ "generated_at": "...",
  "chats": [{ "id": "abc", "name": "Comentarios de la semana", "updated_at": "...",
              "main": false,
              "messages": [{ "role": "user | assistant", "text": "markdown allowed", "at": "..." }] }] }
```

The panel always shows a pinned "principal" chat (messages written with `chat_id = NULL`). If the Mac flags one mirrored chat with `"main": true`, the panel shows that chat's name and messages under "principal" so the two are one conversation. `main` is an addition of this panel, optional.

Claude's text may use paragraphs, **bold**, lists and links. Only `http(s)` links are rendered as links. Long messages are collapsed behind "Ver más".

---

## Data contract: commands and messages

`pao_commands.kind`, `target`, `payload`:

| kind | target | payload |
|---|---|---|
| `comment_approve` | comment id | `{ option: 1 \| 2, text }` publish that answer. `text` is exactly what was in the box when "Sí, publicar" was tapped (edited or not); `option` is the tab that was open |
| `comment_force` | comment id | `{ option, text }` the same, for a comment that already had an answer elsewhere ("Publicar de todas formas") |
| `comment_skip` | comment id | `{}` "No responder" |
| `comment_self` | comment id | `{}` "Lo respondo yo": the person answers it herself. Set the comment's `state` to `self`; the card leaves on its own once she has |
| `comment_reopen` | comment id | `{}` "Volver a la lista": put a `self` comment back to `ready` |
| `comment_edit` | comment id | `{ option1, option2 }` still accepted by the table, **no longer sent**: edits live in the browser until Publicar |
| `job_pause` / `job_resume` | job id | `{}` |
| `job_run` | job id | `{}` run now. Also what the reload buttons send: `pao-comments` (Comentarios) and `pao-daily` (Ideas, Números) |
| `refresh` | none | `{}` the reload button of Trabajos and Chat: push `state` and `chats` now |
| `stop_all` / `resume_all` | none | `{}` |
| `idea_feedback` | idea id | `{ vote: 'up' \| 'down', reason }` |
| `chat_new` | none | `{ name, text }` start a new chat in the project |
| `order`, `feedback` | none | accepted by the table, no longer sent by the panel (free text goes to `pao_messages`) |

The allowed `kind` values are one named, re-runnable constraint (`pao_commands_kind_check`) near the top of the SQL file: a new kind means editing that list and running the file again.

**The Mac's result line is shown to the person.** When a reload button's order is closed, its `result` becomes a toast ("arrancó", "ya está corriendo: lo nuevo aparece solo", "ahora no: ..."), so write it in plain Spanish; a `failed` order shows its result in red. The button spins until the order is closed (at most 90 s, `RELOAD_WAIT_MS`, then "El Mac todavía no contesta. La orden sigue en fila."). If the Mac is offline the order is queued and the toast says so at once. After any order the panel reads the snapshot again within about 2.5 s (`CATCH_UP_MS`), so push a new `state` promptly after closing an order.

`pao_messages`: `author` is `user` (panel), `claude` or `system` (bridge only). `chat_id` is an id from the `chats` mirror, NULL = the main chat. `status` moves `sent -> seen -> working -> answered` (or `failed`) through `pao_bridge_status`; the panel shows these as "Enviado", "Claude lo vio", "Trabajando", "Respondido". `pao_bridge_say` inherits `chat_id` from the message it answers and marks that message `answered`.

---

## The Mac side (what the bridge script needs)

Only two things: the **publishable (anon) key** of jm-bookings (already public, see `src/environments/supabase.bookings.production.ts`) and the **bridge token**. Every call is a PostgREST RPC:

```
POST https://odmwjhysvvbhxytyefhv.supabase.co/rest/v1/rpc/<function>
apikey: <publishable key>
Authorization: Bearer <publishable key>
Content-Type: application/json
```

| Function | Body | Returns |
|---|---|---|
| `pao_bridge_push` | `{ p_token, p_id, p_data }` with `p_id` = `'state'`, `'chats'` or `'shot:(instagram\|facebook):<16 hex>'` | nothing; any other `p_id` is refused, and so is a `shot:` row whose JSON is over 600 KB |
| `pao_bridge_drop` | `{ p_token, p_id: 'shot:...' }` | nothing; deletes that capture. Any id that does not start with `shot:` is refused, so `state` and `chats` can never be deleted this way |
| `pao_bridge_pull` | `{ p_token }` | commands with `status = 'new'`, oldest first, at most 100 |
| `pao_bridge_done` | `{ p_token, p_id, p_status: 'done' \| 'failed', p_result }` | nothing (result kept to 2000 chars) |
| `pao_bridge_inbox` | `{ p_token }` | user messages with `status = 'sent'`, oldest first, at most 100 |
| `pao_bridge_status` | `{ p_token, p_id, p_status: 'seen' \| 'working' \| 'answered' \| 'failed' }` | nothing |
| `pao_bridge_say` | `{ p_token, p_text, p_reply_to? }` | the new message id |

A wrong or missing token returns HTTP 403 (`forbidden`). Push `state` and `chats` on every cycle, and within a minute of anything the person is waiting on, so the chat feels live.

**What the Mac script must add or honour for this version of the panel**

1. Put `state` on every pending comment (`generating`, `ready`, `queued`, `sending`, `failed`, `self`, `personal`, `answered_elsewhere`) and on every history item (`published`, `answered`, `skipped`, `done`). The card follows it; the panel only adds the optimistic step between a button press and the Mac's next push.
2. Send the new comment fields when known: `profile_link`, `comment_link` (Facebook), `bs_link`, `commented_at` with `commented_exact`, `ago`, `in_thread`, `thread`, `has_shot`, `shot_at`.
3. Handle the new orders: `comment_self` (comment becomes `self`), `comment_reopen` (back to `ready`), `comment_force`, `job_run` for the ids `pao-comments` and `pao-daily`, and `refresh` (push `state` and `chats` now). Close each with `done` or `failed` and a short Spanish result line.
4. Publish exactly `payload.text` for `comment_approve` and `comment_force`: the panel keeps emojis and spacing untouched and the Mac must not trim, normalise or re-encode them. Send and store the JSON as UTF-8.
5. Capture rows: push `shot:<comment id>` (JPEG data URI, 600 KB at most) and call `pao_bridge_drop` when the comment is done. Supabase Realtime also sees these writes, so keep them small.
6. Send `health.checks` with an `at` per check (the panel shows only those when present), and push `state` at least every 3 minutes or the panel says the Mac is offline.

---

## Setup runbook (for the owner; nothing below has been done)

1. **Review and merge the work.** It is on branch `pao-panel` in the worktree `~/Desktop/John/fpv-pilot-page-pao-panel` (nothing is committed). Merge it the way you normally bring work into `page-final`.
2. **Run the SQL.** Supabase Dashboard -> SQL Editor -> paste `supabase/pao-panel-schema.sql` -> Run (or `sbsql < supabase/pao-panel-schema.sql`). It is idempotent. Then run its sanity checks (bottom of the file): `pgcrypto` must be in the `extensions` schema, `pg_publication_tables` must list 3 `pao_%` tables, and `select pao_bridge_pull('wrong');` must fail with `forbidden`.
3. **Create the bridge token** on the Mac (for example `openssl rand -hex 32`) and keep it only in the Mac script's own config. Compute its hash without a trailing newline: `printf %s "$TOKEN" | shasum -a 256`. Insert **only the hash**, as a separate statement, and never commit either value:
   `insert into pao_bridge_secret(token_hash) values ('<sha256 hex>');`
4. **Allow the sign-in redirect.** Supabase Dashboard -> Authentication -> URL Configuration -> add `https://johnfabiomb.com/pao-panel-7q4m` (and `https://johnfabiomb.com/test/pao-panel-7q4m` if you will try it on staging) to the redirect URLs. Without this Google and magic-link sign-in bounce back to the site root.
5. **Give the Mac script** the publishable key and the bridge token, and have it push `state` and `chats` and poll `pao_bridge_pull` / `pao_bridge_inbox` as described above.
6. **Add the people.** Each person opens `https://johnfabiomb.com/pao-panel-7q4m` and signs in once (they will see "Sin acceso"; that creates their account). Then:
   `insert into pao_panel_users(user_id) select id from auth.users where email = 'their@email';`
   To remove someone: `delete from pao_panel_users where user_id = (select id from auth.users where email = 'their@email');`. Their name in the chat comes from their account (name, else the part of the email before the @).
7. **Deploy the frontend** when you decide (`ng build --configuration production` then your normal deploy). Until then the page exists only in the branch. It is not in the prerender list, so the deploy also does not add an HTML file for it.
8. **Check it on a real phone** (see "Things nobody could see").

To **rotate the bridge token**: make a new token, then `insert into pao_bridge_secret(id, token_hash) values (1, '<new sha256 hex>') on conflict (id) do update set token_hash = excluded.token_hash;` and update the Mac script. The old token stops working at once.

---

## Code map

| Path | What |
|---|---|
| `src/app/pao-panel/pao-panel.config.ts` | Route path, account name/handle, timings (online window 3 min, poll 30 s, clock 15 s) |
| `pao-panel.models.ts` | Typed contract for both snapshots, commands, messages and view models |
| `pao-panel.parse.ts` | Validates snapshot JSON before templates see it |
| `pao-panel.health.ts` | Health rows: `health.checks` when present, else five derived checks; offline handling and the "última señal" line |
| `pao-comments.util.ts` | Pure rules of a comment card: state chip, optimistic state from the last order, sort order, which buttons exist, time label, link choice |
| `pao-reply-drafts.ts` | The person's edits per comment and tab, kept in localStorage (`pao.panel.replyDrafts`); never stores Claude's suggestion |
| `pao-panel.text.ts` | Emoji-safe helpers on `Intl.Segmenter`: `graphemeCount`, `clipGraphemes`, `firstGrapheme`, `codePointCount` |
| `pao-panel.storage.ts` | `loadJson` / `saveJson` for localStorage that never throws |
| `pao-chat.util.ts` | Chat list and thread: mirror + pending panel messages, dedupe, unread |
| `pao-markdown.ts` | Safe markdown to plain data (no `innerHTML`); `ui/pao-markdown.component.ts` renders it |
| `pao-panel.format.ts` | Spanish (Colombia) dates, numbers, `safeUrl` |
| `pao-panel.service.ts` | Auth gate, snapshot/command/message loading, realtime, polling, command methods. Provided by the shell, not root |
| `pao-panel.routes.ts` | Lazy routes: `comentarios`, `ideas`, `trabajos`, `numeros`, `chat`, `chat/:chatId` |
| `shell/` | Gate states, header, Mac chip, "Parar todo", tab bar / side nav, banners, keyboard inset |
| `screens/` | `comments`, `ideas`, `jobs`, `numbers`, `chat` (list and thread) |
| `ui/` | Inline-SVG icon, sparkline, command status line, markdown, health card, `pao-sheet` (bottom sheet on phone, dialog on desktop, used for Estado, the publish confirmation and the capture), `pao-shot-viewer`, `pao-screen-head` and `pao-reload-button` (every screen's header), `pao-empty` (loading / waiting for the Mac / empty) |
| `pao-panel.shared.scss` | SCSS mixins that give every screen the same card/pill/textarea look |
| `supabase/pao-panel-schema.sql` | Tables, RLS, grants, realtime, bridge functions |

Shared code touched (all additive): `BookingsAuthService.signIn/signInWithGoogle(…, returnPath = '/bookings')`, `subscribeToChanges` (accepts `{ table, filter }`), `seo.config.ts` (`'pao-panel'` page key), `app.routes.ts` (spreads `paoPanelRoutes` after `bookingRoutes`).

---

## Decisions worth knowing

- **One reply box per card, two tabs.** "Opción 1 | Opción 2" switch what the single box shows. An edit is kept **per tab**, in the browser (`pao.panel.replyDrafts`, keyed by comment id, pruned by age and count), so it survives a snapshot refresh, realtime pushes and a reload. Only the person's typed edits are stored, never Claude's suggestion: a tab she has not touched always follows the newest suggestion, and one she has touched is never overwritten. "Restaurar" goes back to the suggestion.
- **Publicar asks first, then goes straight out.** Publicar opens a confirmation (bottom sheet on a phone, dialog on a computer): "¿Publicar esta respuesta?", the network ("@author en Instagram/Facebook"), the comment small, and the exact text large. Only "Sí, publicar" sends `comment_approve { option, text }`, with the text as it was when the button was tapped. The card then reads "Publicando" at once; the Mac picks the order up in about 5 s. The optimistic state is the snapshot plus the person's last order, and a snapshot written after the order closed is trusted again, so a comment the Mac reopens or fails is never held by an old order.
- **Emojis are never touched.** The text goes from the textarea to `payload.text` untouched: no trim, no normalisation, no escaping, no `maxlength`. Anything that counts or cuts user text (character counters, the chat avatar initial, previews) goes through `Intl.Segmenter` so a flag, a skin-tone hand or a family is one unit, and is rendered as text, never `innerHTML`. Captions are cut by CSS line-clamp, which cannot split an emoji.
- **Health is shown once** (see "Health and the Mac chip"), and the big Estado card that used to open Comentarios is gone: comments come first.
- **Every screen has a reload button** next to its title. Comentarios runs the `pao-comments` job now, Ideas and Números run `pao-daily`, Trabajos and Chat ask the Mac to push its state (`refresh`). It spins until the Mac closes the order and then shows the Mac's own result line.
- **Loading, waiting and empty are three different screens** (`ui/pao-empty`, skeleton cards on Comentarios): first read not finished, Mac has never sent anything ("Esperando al Mac"), and really empty ("Nada por aprobar ahora").

- **Own access list, not booking roles.** `pao_panel_users` is independent of `org_members`, so giving someone the panel never gives them the booking admin, and the booking tables' RLS is untouched.
- **Mirror, not a second chat system.** The panel does not store the conversation as the source of truth; the Mac's `chats` snapshot is. Panel-typed messages are shown beneath it until the mirror contains them (matched by author, normalized text and time, with a two-minute allowance), then they disappear from the panel's own list so nothing appears twice.
- **Snapshots are fetched cheaply.** The panel first reads only `id, updated_at` of the two rows and downloads `data` for a row only when its timestamp changed. Realtime triggers a refresh; a 30 s poll and a refresh on returning to the tab cover a dropped socket.
- **Append-only logs.** `pao_commands` and `pao_messages` have no UPDATE/DELETE for clients. Only the bridge functions change a status. These tables are not booking-domain item tables, so they carry no `org_id` and no soft delete on purpose.
- **Small additions beyond the brief:** `pao_messages.user_label` (length-capped) and a non-blank, 8000-character cap on `text`; `pao_bridge_inbox` and `pao_bridge_pull` return at most 100 rows per call; `pao_bridge_say` puts Claude's reply in the chat of the message it answers.

## Things nobody could see

The panel was driven in a hidden phone-size browser (390 px) against a fake database: the emoji round trip byte for byte, edits surviving refresh and reload, the confirmation, the optimistic Publicando, the capture viewer, the Estado sheet, the reload buttons and each card state were all looked at. Nobody has used it on a real phone against the real Mac. Please check on a real phone: the text box rising above the keyboard (it follows `window.visualViewport`), the tab bar hiding while the keyboard is open, card layouts at phone width, the numbers table turning into cards, and the login redirect landing back on the panel. Also: the shared confirmation dialog's close button has an English `aria-label` ("Close") because it is a component the booking app shares.
