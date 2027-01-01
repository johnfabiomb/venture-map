# Malta Map: the full picture

How the Malta Map at johnfabiomb.com/malta works, from a visitor's tap to the database row, and where each piece lives.
Written from a line by line audit on 30 and 31 Dec 2026 (version 2.6.0 plus the audit fixes in the CHANGELOG's
Unreleased section). The booking app (JM Booking) shares this repo and its `index.html` but is not covered here: see
BOOKING_SETUP.md.

Other docs: ADDING_LOCATIONS.md (add a place), EXPERIENCES.md (partners and coupons), DEPLOYMENT.md (release steps),
CHANGELOG.md (what changed when), CLAUDE.md at the repo root (rules for whoever edits the code).

---

## 1. What it is, for whom

1. **Visitors to Malta** open the map from an Instagram reel or Google, find a place (69 places on Malta, Gozo and
   Comino, each with photos, a route on the map, tips and a Google Maps pin), and save the ones they want.
2. **Explorers** (signed in) build a Malta Passport: visits, reviews, photos (approved by an admin), spots they found
   themselves, Malta Mates, weekly quests, a yearly Wrapped and "explored together" tags. All of it pays XP and climbs
   six levels.
3. **John** sells his creator and drone pilot work from the landing page at `/`, runs the 30 Places series
   (`/malta/30-places-2027` is the current list; `/malta/30-places-2026` still opens for old links), and moderates
   from `/malta/admin`.
4. **Partners** (experiences and providers) show as pins and deals, with coupons and a Book Now step.

## 2. Stack in one paragraph

Angular 19 with standalone components and signals, prerendered at build time (no server at run time: `ssr: false`, no
hydration, so Angular redraws each page on load). OpenLayers draws the map on OpenStreetMap tiles. Supabase is the
database and sign-in (project `gaivtfmxcngjndadaelz`). Place photos live in a Cloudflare R2 bucket behind the Worker
`malta-map-photos`. GitHub Pages serves the committed `docs/` folder from the `page-final` branch. Google Analytics 4
(property "Malta Map", p439117103) counts visits; Search Console reads the sitemap.

## 3. A visit, step by step

1. **Boot.** `src/main.ts` starts `AppComponent` and, after `load`, registers the hand written offline worker
   `/sw.js`. `app.routes.ts` tries the booking routes, then the landing page at exactly `/`, then lazy loads
   `src/app/map/map.routes.ts` under `MapRootComponent`.
2. **MapRootComponent** (wrapper of every map page) hosts the sign-in modal, welcome popup, XP toast, profile card,
   levels and edit-profile dialogs and the install card. On start it stores an invite code (`?ref=`), then rescues old
   links (`?locationId`, `?title`, `#/` routes, `?redirect`).
3. **The shell.** `/malta/*` pages render inside `MapShellComponent`: the map stays put, the page swaps in a panel
   (a 380 px column on desktop, a bottom sheet on phones up to 768 px wide). The shell provides one
   `MapBridgeService` for its subtree.
4. **The bridge.** A page tells the map what to show through bridge signals: `enterExploreMode`, `enterLocationMode`
   or `enterPanelMode`, then filters, selected place, pins, nearby places, spots, pick mode. The map answers through
   Subjects (`locationSelected$`, `coordPicked$` and others) that the active page subscribes to.
5. **The map** (`features/map/map/map.component.ts`) reads the bundled `assets/locations.json` and paints every pin on
   canvas. Below zoom 12 places group into one photo bubble per locality; from 12 each place is a photo teardrop.
   Experience and event pins merge into count clusters. Opening a place hides the clusters and draws its route(s) or a
   large hero pin, then frames it (pending fit point, Nearby view, route, the place with its neighbours, or zoom 14).
   A tap on empty map, a long press (550 ms) or a right click opens "Found something here?" for a new spot.
6. **Location** is asked for only from the locate button, or at once when the browser already allows it. The blue dot
   (`LocationTracker`) feeds `bridge.reportGps`; the compass listens only while compass mode is on.
7. **Signing in** (Google or an email link) is asked for at the moment it matters ("Sign in to post your photo"). The
   welcome popup offers an account after the third distinct place page (or on the second page of a later visit), once
   per device, never on 30 Places, Me or legal pages.
8. **After sign-in** the tab the link opened goes back to the page the visitor left (`AuthService.returnAfterSignIn`;
   Google keeps the path in sessionStorage for 15 minutes, the email link in localStorage for an hour because it opens a
   new tab). A stored invite code goes to `process_referral` and is cleared only once the server has answered.

## 4. Pages

| Path | What | Notes |
|---|---|---|
| `/` | Landing: John as creator and drone pilot, 30 Places call to action, reels, services, contact | Forwards old map links to `/malta` |
| `/malta` | Explore: chips (All, Gems, Experiences, Spots, Caves, Beaches, Historical, Gozo, Comino) and search | Events chip only with `FEATURES.EVENTS` and an upcoming event |
| `/malta/list` | All places as a list, Near me sorting | |
| `/malta/locations/:slug` | Place page: photos, route, facts, "Also called", tips, explorers section (photos, reviews, visits), Nearby | Title carries `aka` names |
| `/malta/deals` | Partner deals and coupons | `FEATURES.PROMOTIONS` |
| `/malta/providers/:id`, `/malta/experiences/:id` | Partner pages with Book Now | |
| `/malta/30-places-2027` | The current 30 Places list, progress card when signed in | Linked everywhere, `TOP_PLACES_PATH` |
| `/malta/30-places-2026` | The 2026 list as filmed | Opens for old links, noindex, banner to 2027 |
| `/malta/explorers` | Rankings (top 50), community feed | |
| `/malta/passport`, `?u=` | A Malta Passport (own or shared) | Visits are public by design (privacy policy) |
| `/malta/wrapped` | The year in Malta, share card | noindex |
| `/malta/together/:id` | An "explored together" tag answer page | noindex |
| `/malta/spot`, `/malta/add-spot` | Explorer spots | noindex |
| `/malta/me`, `/malta/saved`, `/malta/notifications` | Own pages | noindex |
| `/malta/admin` | Moderation, notifications, SEO, roles | `adminMatch` guard; every action is checked again by the database |
| `/malta/events`, `/malta/plan`, `/malta/groups` | Switched off (`FEATURES.EVENTS`, `ROUTE_BUILDER`, `GROUPS` false) | |
| `/pay` | Booking payment links | noindex |

## 5. Code map

```
src/app/map/
  map.routes.ts, map-root.component.ts, feature-flags.ts
  core/
    config/     supabase.config.ts (one client), photos.config.ts (Worker URL)
    guards/     admin.guard.ts
    models/     location, provider, event, group, community models, enums
    services/   auth, user-data, community, analytics, seo (+ seo.config.ts), photo-store, notification,
                interaction-tracking, tips, navigation, in-app-browser, map-bridge, modal state services
    utils/      geo, level, location-filter, location-search, nearby, spots, passport, referral, wrapped,
                share (copyText), local-store, photo-gps, panel-resize, location-tracker, photo-pins,
                route-drawing, story/passport/together/wrapped card painters
  features/
    map/        map (OpenLayers), shell, explore, filter-bar, map-search, list, deals
    community/  place-community (explorers section), quest-card, tag-mates, xp toast and friends
    locations/  location-detail (place page), top-places (30 Places)
    experiences/, providers/, events/ (off), route-builder/ (off), groups/ (off)
  pages/        me, saved, passport, wrapped, explorers, notifications, spot, add-spot, together, admin, legal
  layout/       tab bar, welcome popup, pwa prompt, auth modal
  ui/           app-modal, user-avatar, buttons and shared pieces
src/assets/locations.json     the 69 places (source of truth for the map, sitemap, SQL list and prerender)
src/sw.js                     offline worker (hand written)
supabase/                     schema.sql (whole database), map-places.sql (generated), map-migrations/ (applied live)
cloudflare/place-photos/      the photo Worker
scripts/                      build helpers (section 11)
```

Every file starts with a comment saying what it is, who uses it and what it reads or writes.

## 6. Places data

1. `src/assets/locations.json` holds every place: `id`, `slug`, `title`, `aka` (other names people search, optional),
   `locality`, `lat`/`lon`, `mapPoints` (the route: parking, path, the spot), `images`/`img`/`thumb`/`card`,
   `description`, `difficulty`, `tags`, `keywords`, `hidden` (a true hidden gem: changes the page title), `rating`,
   `showLabel`, `url`.
2. The same file feeds the map, the search (`location-search.util.ts` matches `title` and `aka`, typo tolerant and
   blind to Maltese letters), the sitemap, the prerender list and `supabase/map-places.sql` (the places the database
   accepts posts for). Adding a place: ADDING_LOCATIONS.md.
3. `top-places.data.ts` holds one list per year (`TOP_PLACES_2026`, `TOP_PLACES_2027`: rank, series name, place id);
   a missing id is dropped with a console warning. `top-places.year.ts` says which list is current; every link reads it.
   The 2027 list is **revealed one by one**: a place goes in only on the day John names it, so the list starts empty
   and the page shows every number not out yet as a locked card (`topPlaceSlots`, `TOP_PLACES_SIZE`). Never write an
   unrevealed place anywhere in the repository: it is public.

## 7. Accounts, XP and community (database)

1. **Accounts.** Supabase Auth makes `auth.users`; trigger `handle_new_user` copies id, email, Google name and photo
   into `public.users`, and `set_referral_code` gives an 8 character code. `users` is readable only by its owner and
   admins; everybody else reads the `user_profiles` view (id, name, photo, level, role). Names are capped at 60
   characters and profile photos must come from Google or the photo Worker.
2. **XP.** `xp_rules` is the price list (amount, once per reference, caps, whether the browser may ask). `_grant_xp`
   is the only writer; `award_xp` serves the few browser-witnessed actions and checks each reference against real data.
   Everything else is paid inside the RPC that proves it (reviews, visits, approved photos, quests, likes, tags,
   referrals). `level` follows XP by trigger: 150 / 500 / 1,500 / 4,000 / 10,000; admins are always level 6.
   `level.utils.ts` mirrors those numbers for the progress bar.
3. **Community writes** go only through SECURITY DEFINER RPCs (no table write policies), each checking limits and paying
   XP in the same transaction. Photos, spots and spot photos wait for an admin; approval pays XP, makes the visit
   verified, notifies the author and their mates, and settles "explored together" tags. Three different reporters
   hide a post until an admin decides.
4. **Public reads** (no sign-in): `place_community`, `community_feed`, `explorer_passport`, `get_leaderboard`,
   `current_quest`, `top_duos`.
5. **In the app** every RPC goes through `CommunityService.call`: no connection gives "No connection", a server refusal
   gives "That did not work on our side" and an `exception` event to Analytics.
6. **Saved places**: guests in localStorage `vm_saved_guest`; signed in, `users.saved_locations` written 800 ms after
   the last change, with `vm_saved_pending` so a closed tab never loses a save; guest saves merge on sign-in.
7. **Tag emails** (Explore Together loop): a `photo_tags` row fires `_email_tag`, which sends through Resend by
   `pg_net` (key in Vault `resend_api_key`) with limits per sender and day, logs to `email_log`, and offers a one-click
   stop. Until the Resend key is in Vault every mail is logged as failed and the tag still stands.
8. **Groups** are retired: the tables stay readable, every write is revoked, the pages are off.

## 8. Photos

1. The browser shrinks the photo (WebP, 2048 px long side, under 800 KB, EXIF and GPS removed, kept upright) and a
   640 px thumbnail (`photo-store.service.ts`), then posts both to the Worker with the Supabase access token.
2. The Worker (`cloudflare/place-photos/src/index.ts`) asks Supabase whose token it is, checks sizes and the first
   bytes, allows 30 uploads per person per UTC day, stores `{uid}/{yyyymmdd}-{uuid}.webp` plus `_t` thumbnail, and
   returns the path with an HMAC proof (secret `PROOF_SECRET`, the same value as Vault `place_photo_proof`).
3. `add_place_photo`, `add_spot` and `add_spot_photo` accept a path only when it starts with the caller's id and the
   proof matches. Deletes are allowed to the author or an admin once `photo_in_use()` says nothing shows it.
4. Reads are public and cached for a year (`nosniff`); a photo's name is its only protection while it waits.

## 9. Search engines and sharing

1. `SeoService.setPage(key)` applies an entry of `PAGE_SEO` (`seo.config.ts`): title, description, keywords,
   Open Graph, Twitter, robots, canonical, and resets the JSON-LD. Place pages build theirs from the place:
   "Babu Valley (Wied Babu) - Malta Hidden Gem | Malta Map" for hidden gems, "Dingli Cliffs, Malta: Route & Photos |
   Malta Map" for the rest, with `alternateName` from `aka`.
2. noindex: wrapped, together, trip, spot, add-spot, notifications, me, saved, admin, pay, not-found.
3. `scripts/generate-sitemap.js` writes `src/sitemap.xml` (trailing slashes, the form GitHub Pages serves without a
   redirect). `robots.txt` blocks the staging copy `/test/`.
4. `scripts/make-share-pages.js` and `og-meta.js` give shared links their own preview picture.

## 10. Analytics

1. `index.html` loads gtag with `send_page_view: false`; `AnalyticsService.trackPageViews` sends one `page_view` per
   page reached (skips booking paths and a repeat of the same path).
2. Page addresses keep only `utm_*`, `gclid`, `id`, `p` and `been`; tokens, invite codes and sign-in fragments never
   reach Google.
3. Events: `location_view` on every place page, plus about 50 named events (save, share, book_now, coupon copy,
   sign-in steps, exception and others).
4. Open: no Consent Mode default yet; ManyChat and Instagram links carry no UTM tags, so most social visits read as
   referral or direct.

## 11. Build, release and tests

1. `npm run build` (staging config) runs `prebuild` first: WebP conversion, sitemap, places SQL.
2. `npm run deploy` runs `predeploy` (sitemap and places SQL), the style check, a version bump, the production build
   into `docs/`, `stamp-sw.js` (gives the offline worker's cache the new version so old shells are dropped),
   `make-404.js` (the SPA fallback), `make-share-pages.js`, then the staging build into `docs/test/`.
3. Release order: database first (trial in a transaction, then apply), then the Worker when it changed, then the
   site (deploy, commit, push `page-final`), then a live check. DEPLOYMENT.md has the commands.
4. Tests live outside the repo in `~/Desktop/John/map-refresh/tests`: `db-test.mjs` (the real schema and migrations in
   PGlite, plain and `MODE=fresh`), `worker-test.mjs` (the real Worker, request by request), `ui-test.mjs` (a real
   headless Chrome tapping through the app against `mock-supabase.mjs`, phone and desktop), `live-check.mjs` (the
   published site). The mock keeps its data until it is restarted: restart it before a full screen run.

## 12. Offline

`src/sw.js` caches the app shell and `locations.json` at install, map tiles (cache first, 1,200 max, fetched with CORS
so they can be cached), images (300 max) and code (network first). Navigation falls back to the cached shell, and the
shell shows an offline pill. The cache name carries the release version (`stamp-sw.js`).

## 13. Switches

`src/app/map/feature-flags.ts` (development) and `src/environments/feature-flags.{staging,production}.ts` (swapped in
by angular.json): `ROUTE_BUILDER` false, `PROMOTIONS` true, `GROUPS` false, `EVENTS` false.

## 14. Local storage keys

All listed in the cookie policy (`/cookies`): `vm_ud_<id>` (profile cache, 24 h), `vm_saved_guest`, `vm_saved_pending`,
`vm_first_visit` and `vm_places_seen` (welcome popup), `vm_tips_seen` and `vm_tip_this_visit`, `vm_ref` (invite code,
7 days), `auth_return_path` and `vm_email_return` (sign-in return trip), `vm_together_yes`, `malta_plans_v1`,
`pwa-prompt-dismissed`. `local-store.util.ts` reads and writes them without throwing when storage is blocked.

## 15. Known open points (31 Dec 2026)

1. iPhone in-app browsers (Instagram) cannot keep an email link's session: a six digit code in the email would fix it
   (needs the Supabase email template).
2. The "on the spot" check-in trusts the coordinates the browser sends; junk reviews pay XP at once; referral codes are
   guessable from the user id. All capped, none abused so far.
3. 15 of the 2026 list have no walking route on the map, only the Google Maps pin: record the route while filming
   each 2027 place too, so it goes live with its reveal.
4. Coupons JOHNXSM26 and JOHNYIP26 end on 31 Dec 2026.
5. The map runs inside Angular's change detection (every pan re-checks the page); moving it outside would save battery.
6. Unused npm packages: `@angular/service-worker`, `@nguniversal/express-engine`, `@stripe/stripe-js` (check booking
   first), maybe `@angular/ssr`.
