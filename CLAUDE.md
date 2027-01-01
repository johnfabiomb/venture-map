# Project Guide — Venture Map (Malta)

Angular 19 standalone-component app. No new Angular Modules. Routing via `app.routes.ts`.

---

## Living Documents — Always Keep in Sync

All files below must stay accurate at all times. After completing any task that touches the relevant area, update them immediately — before reporting the task as done. Never wait to be asked.

### This file (`CLAUDE.md`)

Update when:
- A new page or route is added or removed
- A new shared component, service, utility, or pattern is introduced
- A feature flag is added, changed, or removed
- A key architectural decision is made (e.g. a new data flow, a new third-party integration)
- A convention documented here changes in practice
- Anything listed in Key Files is added, renamed, or deleted

**What counts as significant:** if a future Claude session would be confused or make a wrong decision without knowing about it — it belongs here.

**What does not belong here:** implementation details, code snippets that duplicate what the code already says, or anything derivable by reading the source files.

### `documentation/CHANGELOG.md`

**Must be updated before every commit.** Add a new entry under `## Unreleased` (or a dated version heading for a release). Keep entries concise — one line per meaningful change, grouped under `### Added`, `### Fixed`, or `### Changed`. Never skip this step.

### `documentation/ADDING_LOCATIONS.md`

Update when:
- A new location is added (bump the max `id` field)
- The location JSON schema changes (new fields, renamed fields, removed fields)
- The image pipeline or scripts change
- The `mapPoints` / `routes` structure changes

### `documentation/DEPLOYMENT.md`

Update when:
- Build commands, npm scripts, or output paths change
- A new deployment target or environment is added
- The version-bump strategy changes

### `documentation/deploy-staging-from-branch.md`

Update when:
- The staging branch name or deploy workflow changes
- The git checkout strategy for `docs/test/` changes

---

## Design System

All shared tokens and reusable classes live in **`src/styles.scss`** — never duplicate them in a component.

### CSS Custom Properties (defined in `body {}`)

```
--color-primary        #F4A922   (brand orange/gold)
--color-primary-hover  #e09a1a
--color-primary-shadow rgba(244, 169, 34, 0.3)
--color-text-base      #111827
--color-text-secondary #374151
--color-text-muted     #6b7280
--color-text-light     #9ca3af
--color-border         #e5e7eb
--color-bg             #fff
--color-bg-light       #f9fafb
--color-bg-muted       #f3f4f6
--color-bg-hover       #eaecef
--radius-sm            6px
--radius-md            8px
--radius-lg            10px
--radius-xl            12px
--shadow-sm            0 1px 5px rgba(0,0,0,0.25)
--shadow-md            0 2px 14px rgba(0,0,0,0.14)
--shadow-panel         0 -4px 24px rgba(0,0,0,0.12)
--transition           0.15s

# Editorial brand palette (landing page look, used by public editorial pages
# such as /malta/30-places-2027, not by the map-app UI)
--color-primary-deep   #d98e12
--color-cream          #fbf7ef
--color-cream-line     #e7ddca
--color-charcoal       #15171c
--color-warm-muted     #6f675b
```

Always use these vars in component SCSS. Never hardcode `#F4A922`, `#e5e7eb`, etc.

### Global Classes (already in `styles.scss`)

**Text utility — preserve user line breaks:** any element rendering free-text a user typed in a textarea (description, notes, invoice charges) must use `class="text-multiline"` (`white-space: pre-line`). Without it HTML collapses the newlines into one run-on line.

**Map page layout** — use for any page that has a map + side panel:
```html
<div class="map-layout">           <!-- 100dvh flex column -->
  <div class="map-layout__main">  <!-- flex row (desktop) / column (mobile) -->
    <div class="map-layout__map"> <!-- fills remaining space -->
      <app-map ...></app-map>
    </div>
    <div class="map-layout__panel" #panelWrap ...> <!-- 380px desktop / 62vh mobile bottom sheet -->
      <button class="collapse-btn" ...>  <!-- desktop-only left-edge arrow -->
      <app-panel-shell ...>
    </div>
  </div>
  <app-tab-bar></app-tab-bar>      <!-- the map's one navigation (replaced the footer) -->
</div>
```

Mobile behaviour is automatic: panel stacks below map at 62vh with `margin-top: -20px` overlap and `border-radius: 14px 14px 0 0`. JS drag-to-resize and `applyPanelHeight()` handle the rest.

**Shared map buttons:**
```html
<!-- Re-open panel after it's been hidden -->
<button class="show-panel-btn" *ngIf="mapOnly" (click)="mapOnly = false">
  <i class="fa fa-list"></i>
</button>

<!-- Floating pill back button over map -->
<button class="floating-back-btn" (click)="goBack()">
  <i class="fa fa-chevron-left"></i> Back to map
</button>

<!-- Accent variant (brand color background) -->
<button class="floating-back-btn floating-back-btn--accent" ...>
```

**Badges:**
```html
<span class="badge badge--island">Gozo</span>
<span class="badge badge--hidden">hidden gem</span>
<span class="badge badge--easy">easy</span>
<span class="badge badge--medium">medium</span>
<span class="badge badge--hard">hard</span>
<!-- Dynamic background (e.g. from difficultyColor()): -->
<span class="badge" [style.background]="difficultyColor(item.difficulty)">{{ item.difficulty }}</span>
```

**Filter chips:**
```html
<div class="chip" [class.active]="isActive" (click)="toggle()">Label</div>
```
The `.chip` base is global. `filter-bar.component.scss` overrides sizing for the floating filter bar — that's the only valid override.

**Map filter bar is one single-select row** (`filter-bar.component.ts`): `All · Gems · Experiences · Events · Caves · Beaches · Historical · Gozo · Comino`: content types first, then gem themes. Each chip carries a line icon from `ui/icon/` (never an emoji), and the Events chip is left out while `FEATURES.EVENTS` is off or nothing is upcoming, so it never leads to an empty page. Picking a type shows only that type's pins; picking a theme shows gems filtered to it. The bar injects the bridge directly (no `@Output`) and **derives its active chip from bridge state** (`mapLayers` + `filters`) so it never drifts. `bridge.mapLayers` (`MapLayers` signal, all types on by default) controls visibility; `MapExploreComponent`'s `effect()` maps active types → `experiencePins`/`eventVenuePins`; the map's `showGems` input hides location pins when Gems isn't shown. Keep it simple — don't reintroduce a "Deals" chip (it's the Experiences type) or stacked sub-filter rows.

---

## Page Layout Patterns

### Map + Panel page (map-explore, coupons, location-list)

These three routes share a **persistent map** via `MapShellComponent`. The shell owns the single `<app-map>` instance and a `<router-outlet>` whose child component is swapped without reloading the map.

**Architecture:**
```
MapShellComponent  (path: '' under /malta)
  ├── <app-map>         ← single persistent instance, never destroyed on sub-nav
  └── <router-outlet>
        ├── MapExploreComponent  (path: '', pathMatch: full)
        ├── LocationListComponent (path: 'list')
        └── DealsComponent       (path: 'deals')
```

Non-map routes (`/malta/30-places-2027`, `/malta/30-places-2026`, `/malta/plan`) are direct siblings of the shell — **not** children.

**Communication via `MapBridgeService`** (`src/app/map/core/services/map-bridge.service.ts`):
- Provided in `MapShellComponent` (scoped, not root)
- Child components inject the bridge to configure map inputs (`filters`, `providerPins`, `selectedLocation`) and UI state (`showFilterBar`, `panelOpen`, `mapOnly`, `floatingBackBtn`)
- Map events flow to children via Subjects: `locationSelected$`, `providerPinSelected$`, `gpsCoord$`
- Children emit via: `floatingBackBtnClicked$`, `scrollToTop$`
- The explore map's tap card is `bridge.tapCard` (`{lat, lon, place, spot}`: a spot within 80 m wins over a place), and a photo picked on it for an existing spot travels to the spot page as `bridge.spotPhotoDraft`
- `bridge.panel` is the shared `PanelResize` instance — all three children call `bridge.panel.expand()`, `bridge.panel.minimize()`, `bridge.panel.onDragStart/Move/End()`

**Panel visibility** — critical design:
- The shell's panel `<div>` is **always in the DOM** (never `*ngIf`)
- Hidden via `[class.panel--hidden]` (`display: none`) so the router-outlet and child components stay alive and can subscribe to bridge events
- `bridge.panelOpen.set(true/false)` controls this class

**Each child configures the bridge in `ngOnInit`:**
```typescript
// Example (map-explore)
this.bridge.showFilterBar.set(true);
this.bridge.panelOpen.set(false);  // no location selected initially
this.bridge.floatingBackBtn.set(null);

// Then subscribe to bridge events:
this.bridge.locationSelected$.pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe(loc => this.onLocationSelected(loc));
```

**Panel drag bindings** (in child templates, bound to `bridge.panel`):
```html
[minimized]="bridge.panel.minimized()"
(dragStart)="bridge.panel.onDragStart($event)"
(dragMove)="bridge.panel.onDragMove($event)"
(dragEnd)="bridge.panel.onDragEnd($event)"
(toggleCollapse)="bridge.toggleMinimize()"
```

**Panel close navigation:**
- Always route-navigate on close (not just `mapOnly = true`) so the browser back button works
- Within a page, sub-panels (e.g. provider detail inside deals) can clear state without navigating

**Panel close button on mobile:**
- The `×` close button is visible on all panels by default (no need for `showCloseOnMobile`)
- This is standard — do not hide it on mobile in panel-shell.component.scss

### Full-screen (non-map) pages
Pages like `top-places`, `privacy`, `cookies` use their own root class and don't use `.map-layout`.

---

## Component File Structure

**Prefer a single `.ts` file** (inline `template` and `styles`) for small, self-contained components — when the template fits in ~50 lines and the styles in ~80 lines. The `pwa-prompt` and `share-button` components are the reference pattern.

Use separate `templateUrl` / `styleUrl` files only when the component is large enough that a single file becomes unwieldy to navigate.

---

## Component SCSS Rules

- **Global** (`styles.scss`): layout, shared buttons, badges, chips, design tokens
- **Component** (`*.component.scss`): only what is unique to that component

If you find yourself writing the same CSS in two components, it belongs in `styles.scss`.

Component SCSS should use `var(--color-primary)` etc. — no hardcoded hex for anything covered by the token list above.

---

## SEO, Prerendering & Analytics

### Build configurations

| Config | Command | Output | Base href | Notes |
|---|---|---|---|---|
| **staging** | `ng build` (default) | `docs/test/` | `/test/` | No optimization, source maps on, uses `feature-flags.staging.ts` and `index.staging.html` |
| **production** | `ng build --configuration production` | `docs/` | `/` | Full optimization, uses `feature-flags.production.ts` |

Both configs use the same `prerender-routes.txt` and `discoverRoutes: false`.

> **SSR vs prerendering:** `ssr: false` is set in both configs — the app does **not** run a Node server at request time. Prerendering generates static HTML files at build time only. Angular 17+ requires a `server.ts` entry point for the prerender builder even with `ssr: false`; that file exists but is never served in production.

---

### Prerendering

Routes are prerendered via **`prerender-routes.txt`** (project root). Every route listed there gets a static HTML file at build time, which Google indexes instantly.

**Current prerendered routes:**
```
/                                 (personal LANDING page — LandingComponent, standalone, outside map chrome; was a redirect to /malta)
/malta                            (map explore)
/malta/list                       (location list)
/malta/deals                      (deals)
/malta/30-places-2027             (top places editorial: the CURRENT list, linked everywhere)
/malta/30-places-2026             (the 2026 list: still opens for old Instagram/ManyChat links, noindex, banner to 2027)
/malta/explorers                  (latest photos + reviews, rankings; /malta/leaderboard redirects here)
/malta/passport                   (Malta Passport: yours, or anyone's from ?u=CODE / ?id=UUID)
/malta/wrapped                    (Your Malta Wrapped: the signed-in explorer's year; noindex, shown until 1 Feb)
/malta/together                   (a tag link, ?t=TOKEN: "Were you at X with Maria?"; prerendered so the link has a card, noindex)
/malta/trip                       (a shared list, ?p=slug,slug&by=CODE; prerendered so the link has a card, but noindex)
/malta/spot                       (a spot an explorer added, ?id=UUID; prerendered shell so the link has a card, noindex; /malta/add-spot is not prerendered)
/malta/providers/santa-maria-watersports
/malta/locations/:slug            (all 69 location detail pages, see prerender-routes.txt)
/pay, /privacy, /cookies, /about, /contact
```
> The booking app (`/book*`, `/bookings*`, `/pay/success`) is intentionally **NOT prerendered and `noindex`** — no SEO is wanted for it yet. Its routes are served by `docs/404.html` (which `make-404.js` marks `noindex` + a booking OG card). Don't add booking routes to `prerender-routes.txt` or the sitemap.

**Rule: every new public route must be added to `prerender-routes.txt`.**

The only exceptions are:
- Feature-flagged routes (e.g. `/malta/plan` uses `canMatch: [() => FEATURES.ROUTE_BUILDER]`) — omit until the flag is on in production
- Routes that should not be indexed (add `noindex` in SEO service instead, but still consider prerendering for performance)

Location detail pages use clean `/malta/locations/:slug` URLs and **are prerendered**. Each location has an explicit `slug` field in `locations.json` — do not compute slugs from titles at runtime.

---

### SEO checklist — adding a new page

When adding a new public route, do **all four** of these:

1. **`prerender-routes.txt`** — add the route path (e.g. `/malta/new-page`)
2. **`src/app/map/core/services/seo.service.ts`** — add a new key to `setPage()` with `title`, `desc`, `url`. Add `noindex: true` for pages that must not be indexed (e.g. payment success, internal tools)
3. **`src/sitemap.xml`** — add a `<url>` entry with appropriate `priority` and `changefreq` (see priorities below). Update `lastmod` to today's date
4. **Component `ngOnInit`** — call `this.seo.setPage('your-page-key')`

**SEO priorities:**

| Page type | Priority | changefreq |
|---|---|---|
| Home (`/`) | 1.0 | weekly |
| Individual locations (`/malta/locations/:slug`) | 0.8 | daily |
| Browse/discovery pages (`/malta`, `/malta/list`, `/malta/deals`) | 0.7 | weekly |
| The current 30 Places list (`/malta/30-places-2027`; older years are noindex and left out) | 0.8 | monthly |
| Utility pages (`/about`, `/contact`, `/privacy`, `/cookies`) | 0.4 | monthly |
| Internal/transactional (`/pay`, `/pay/success`) | omit from sitemap | noindex |

---


### SEO checklist — adding a new location

See **`documentation/ADDING_LOCATIONS.md`** for the full step-by-step workflow including image conversion and thumbnail generation.

SEO-specific requirements when adding to `src/assets/locations.json`:

1. **`slug` field** — freeze it immediately; never change after publishing — it would break indexed URLs.
2. **`prerender-routes.txt`** — add `/malta/locations/{slug}`
3. **`src/sitemap.xml`** — regenerated automatically by `node scripts/generate-sitemap.js`
4. **`location.keywords`** — used by `seo.service.ts` for `<meta name="keywords">`

---

### Analytics

**`AnalyticsService`** (`src/app/map/core/services/analytics.service.ts`) wraps Google Analytics via `gtag`. Two methods:

```typescript
analyticsService.pageView(url: string, title: string)   // fires a GA page_view event
analyticsService.event(name: string, params: Record<string, any>)  // fires a custom GA event
```

**Rules:**
- **Page views are sent in ONE place:** `AnalyticsService.trackPageViews()`, started once from `AppComponent`'s constructor. It sends a `page_view` after every `NavigationEnd` (one tick later, so the page has set its title), skips a repeat of the same path, and never tracks `/book`, `/bookings` or `/pay` (`UNTRACKED`). **Never call `pageView()` from a component**: that is how a page gets counted twice, and why only three pages were ever counted before.
- Every significant **user interaction** (opening a location, navigating to a map point, clicking a CTA, posting) should fire a named `analyticsService.event()`

**Existing event names to stay consistent with:**
- `location_view` — params: `location_title`, `location_id`, `location_tags` (sent by `location-page` after every place opens; it was missing from 2.1.0 to 30 Dec 2026)
- `navigate_to_point` — params: `location_title`, `point_type` (`nearby` = the "Walk me there" banner on the spot)
- `recommendation_click` — params: `from_location`, `to_location`
- `been_here_opened` (the place bar's "Been here?" sheet), `search_select` (a result picked in the map search)
- `exception` — `description` (`<rpc>: <code>`), `fatal: false`: a community RPC the server refused (CommunityService.call); a lost connection is not reported
- `place_visited`: params `location_slug`, `onsite`
- `photo_posted`: params `location_slug`
- `review_posted`: params `location_slug`, `rating`, `with_text`
- Spots: `spot_view`, `spot_added` (`pending`, `named`), `spot_added_from` (`source`: gps/tap/map/here), `spot_photo_added` (`spot_id`, `pending`), `spot_same_spot` (the add-spot form sent a photo to the spot already there), `spot_comment`, `spot_shared`, `spot_google_maps`
- Tap card: `map_tap_card` (`at_location`, `at_spot`), `map_tap_card_action` (`action`: spot / photo / spot-photo / recommend / comment / open-spot / different)
- Malta Mates: `mate_added` (`mutual`), `mate_removed`
- Explore together: `mates_tagged` (`type`, `mates`), `tag_invite_made` (`type`), `tag_link_shared` (`invite`, `how`), `tag_answered` (`yes`, `state`), `together_shared` (`places`, `method`), `tag_emails_stopped` (the stop link in a tag email)
- Hints: `tip_shown`, `tip_action`, `tip_dismissed` (`tip`)
- Nearby: `nearby_pin_tap`, `nearby_explore`, `half_day_plan`, `trip_shared`, `trip_saved`
- Passport and Wrapped: `passport_shared`, `wrapped_viewed`, `wrapped_shared`
- Top 30: `top_place_click`, `top_places_filter`

**Page addresses are cleaned before they reach Google** (`cleanPageLocation` in `analytics.service.ts`, the same rule inline in `index.html` for the first hit): only `utm_*`, `gclid`, `id`, `p` and `been` are kept, never the hash. Tag tokens (`?t=`), invite and passport codes and a magic-link session must never be sent; a new query key the reports need goes in `KEPT_PARAMS` and in `index.html` together.

---

## Feature Flags

Feature flags live in `src/app/map/feature-flags.ts` and are swapped at build time via `fileReplacements` in `angular.json`. **The `feature-flags.ts` file is only used by `ng serve` — deployed builds always use the environment-specific file.**

| Flag | dev (`ng serve`) | staging | production |
|---|---|---|---|
| `FEATURES.PROMOTIONS` | `true` | `true` | `true` |
| `FEATURES.ROUTE_BUILDER` | `false` | `false` | `false` |
| `FEATURES.GROUPS` | `false` | `false` | `false` (retired 30 Dec 2026, see below) |
| `FEATURES.EVENTS` | `false` | `false` | `false` (off while `events.json` holds no upcoming event) |

**Events is switched off** (27 Dec 2026: `events.json` holds only past events, the last GetYourTickets import). With `FEATURES.EVENTS` false there is no Events chip, no event pins, no "nearby events" on place pages, no "What's on" tile on Top 30, and `/malta/events` redirects to the map. To switch it back on once `events.json` holds upcoming events: set `EVENTS: true` in all three flag files, add `/malta/events` back to `prerender-routes.txt`, and restore its `url(...)` line in `scripts/generate-sitemap.js` (left there as a comment).

**Groups are retired** (30 Dec 2026): two archived groups and no use all year, and the name collided with "Explore together" (tagging mates on photos), which is what replaced it. With `FEATURES.GROUPS` false the `/malta/groups` routes do not match, the admin panel hides its Groups, Users and Reports tabs, and `/malta/groups` is out of `prerender-routes.txt` and the sitemap. The database keeps the rows but refuses every write (`2026-12-30-audit-fixes.sql`: table writes revoked, `join_group`/`leave_group` not executable, the group XP rules unpaid and hidden from the levels sheet with `label = ''`). The code under `features/groups/` and `GroupsService` stays until a decision to delete it.

**Adding a new flag:**
1. Add the key to all three files (`feature-flags.ts`, `feature-flags.staging.ts`, `feature-flags.production.ts`)
2. Default to `false` in production until explicitly ready to ship
3. Use `canMatch: [() => FEATURES.FLAG_NAME]` on the route to gate an entire page, or `*ngIf="FEATURES.FLAG_NAME"` in a template to gate a UI element
4. If the route is gated, **do not** add it to `prerender-routes.txt` or `sitemap.xml` until the flag is on in production

---

## Deploy

The site is hosted on **GitHub Pages** at `johnfabiomb.com` (CNAME in `docs/`). There is no CI pipeline — deploy is manual by pushing the built output.

| Target | Build command | Output dir | URL |
|---|---|---|---|
| Production | `ng build --configuration production` | `docs/` | `https://johnfabiomb.com` |
| Staging | `ng build` (default) | `docs/test/` | `https://johnfabiomb.com/test/` |

**Deploy steps:**
1. Run `npm run deploy` (the production build plus every post-build script; `predeploy` first regenerates the sitemap and `supabase/map-places.sql`). Database changes go to the live map project BEFORE the build that needs them: trial the migration in a transaction that rolls back, apply it, then deploy
2. Commit the `docs/` changes
3. Push to **`page-final`** — that is the branch GitHub Pages actually serves (Pages source: branch `page-final`, path `/docs`, confirmed against the Pages API). **Not `main`:** `origin/main` has had no `docs/` commit since 2026-06-01, so pushing there deploys nothing while appearing to succeed.

Staging (`/test/`) has `<meta name="robots" content="noindex">` in `index.staging.html` and a `[STAGING]` title prefix, and `robots.txt` disallows `/test/`, so it is never indexed by Google.

**The service worker is versioned at build** (`src/sw.js` ships `const VERSION = 'dev'`; `scripts/stamp-sw.js`, run by `deploy` after the build, writes the package version into `docs/sw.js` and fails if the marker is missing). A new version drops the old app-shell cache, so a visitor never keeps last release's files. The map tiles are requested with `crossOrigin: 'anonymous'` so the worker can cache them for offline use (an opaque no-cors response cannot be cached by `res.ok`).

**Social link previews for dynamic/token pages** (pay link `/book/:token`, invoice `/book/invoice?token=…`, booking `/book`): social crawlers don't run JS, so the client-side `seo.service.ts` can't set their card — that only works on **prerendered** routes. Instead the OG meta is baked into static HTML at build (shared rewriter `scripts/og-meta.js`; branded 1200×630 images from `scripts/gen-og-images.js`):
- **`scripts/make-404.js`** stamps `docs/404.html` (the booking-app fallback for every non-prerendered route, incl. the path-token pay link) with a "Booking" card.
- **`scripts/make-share-pages.js`** emits `docs/<path>/index.html` for literal-path routes (`/book`, `/book/invoice`) with their own cards.
GitHub Pages serves each file for its path (query ignored), so crawlers get a real card while the human boots the SPA in place. Both run in `deploy` after the prod build. Cards are branded (per type), not per-record — per-record needs an edge/SSR endpoint. Token-in-path routes can only use the 404 card (no per-file page). Add a literal-path route to `PAGES` to extend.

---

## Key Files

| File | Purpose |
|---|---|
| `src/styles.scss` | Global tokens + shared classes — **and the booking platform's `.btn` / `.btn--danger` / `.field` / `.field__top` / `.field-row`**. ⚠ These MUST be global: `admin.shared.scss` is `@use`d by page components, so it compiles into each PAGE's scoped CSS and never reaches a `ui/` component. A component with its own `.scss` can `@use` the partial; one with **inline `styles: []` cannot**, and silently renders browser defaults — this shipped on eight dialogs. `npm run check:styles` (also gating `npm run deploy`) fails the build naming any component that renders a shared class nothing styles |
| `src/app/map/feature-flags.ts` | Map feature flags for `ng serve` (swapped at build time) |
| `src/environments/feature-flags.production.ts` | Production flag values |
| `src/environments/feature-flags.staging.ts` | Staging flag values |
| `prerender-routes.txt` | Routes Angular prerenders at build time |
| `src/sitemap.xml` | Manually maintained XML sitemap submitted to Google |
| `src/app/app.routes.ts` | Root router — combines booking and map route files |
| `src/app/map/map.routes.ts` | All map module routes |
| `src/app/booking/booking.routes.ts` | All booking module routes |
| `src/app/map/map-root.component.ts` | Map module root: all map overlays (auth modal, welcome popup, XP toast, modals, PWA prompt). The welcome popup asks for an account only once someone has shown they like the map: a third place opened, or a return 12 h after the first visit (`welcome-popup.component.ts`), never on the first page |
| `src/app/booking/core/db/supabase.bookings.ts` | Bookings Supabase client (jm-bookings project; swapped at build time — see `angular.json` fileReplacements) |
| `src/environments/supabase.bookings.production.ts` | Production bookings Supabase config |
| `src/app/booking/core/services/bookings-auth.service.ts` | Bookings auth — Google OAuth + magic link; org-scoped access via `org_members` (role `owner`/`admin`). **Never `await` a Supabase call inside `onAuthStateChange` — defer with `setTimeout(0)` or the client deadlocks.** Also owns the **worker scope** (`staffId`, `staff`, `activeStaff`, `isOrgScope`, `setActiveStaff`, `loadStaff`) — a second axis beside `orgId`, persisted in the SAME localStorage entry (⚠ `persistCache()` writes it and `readCache()` must read it back — omitting the key there silently reverted the scope on every page load) and **cleared whenever the org changes** (a staff id from another org filters every query to zero rows). `BookingDataService.scoped(q)` is the single place that applies it to a query; pages must not re-filter themselves. Money rule: a worker scope shows **Contribution** (revenue − direct costs); overheads belong to the organization and are excluded — see `documentation/WORKER_SCOPE_AND_WORK_TASKS.md` |
| `src/app/booking/core/services/booking-data.service.ts` | Loads `booking_summary` + `clients`; scoped to `PlatformShellComponent` (not root) |
| `src/app/booking/core/services/working-hours.service.ts` | Admin working hours config (read/write `admin_settings`) |
| `src/app/booking/core/interfaces/` | Booking domain types — `booking.interface.ts` (`BookingSummary`, `Client`, `NewBookingForm`, `PaymentStatus`) and `working-hours.interface.ts` |
| `src/app/booking/core/guards/booking-auth.guards.ts` | `adminGuard` + `loginGuard` for the `/bookings` routes |
| `supabase/bookings-schema.sql` | jm-bookings Supabase schema — **single source of truth**: multi-tenant tables, org-scoped RLS helpers (`is_org_admin`, `is_org_member`, `current_staff_id`, `current_client_id`, `is_platform_admin`), worker-partitioned no-overlap `EXCLUDE` constraint. Apply changes to the live DB **and** this file together. (The former `core/db/schema.sql` and `supabase/migrations/*` were deleted.) **SOFT DELETE is a hard rule:** every item table has `deleted_at` and a `RESTRICTIVE` RLS policy `hide_deleted (deleted_at IS NULL)` so all reads exclude deleted rows DB-side. Never hard-`DELETE` an item. **Soft-delete WRITES go through the `soft_delete(p_table, p_id)` RPC** — a direct `UPDATE ... deleted_at` from the app is rejected by the restrictive policy (the new row goes invisible → `42501`), so the app calls `rpc('soft_delete', {p_table, p_id})` (SECURITY DEFINER, bypasses RLS for the write, gated on `is_org_admin`; allowlist: bookings/payments/services/staff/work_items/tasks). A new item table MUST get `deleted_at` + the restrictive policy + an allowlist entry in `soft_delete` (current item tables incl. `deliveries`); a new `SECURITY DEFINER` function/view that reads item tables MUST add `deleted_at IS NULL` itself (it bypasses RLS). **Inverse caveat:** any uniqueness/sequence generator (e.g. `set_booking_ref`'s `MAX(...)+1`) must see *all* rows incl. soft-deleted — so it must be `SECURITY DEFINER` (bypass RLS); under invoker rights the restrictive policy hides deleted rows and the generator reuses a value → `UNIQUE` violation. Cascades: `bookings_cascade_soft_delete` (booking → slots/payments/invoices/links/tasks/cards) and `work_items_cascade_soft_delete` (card → tasks); the no-overlap `EXCLUDE` is `WHERE (blocking AND deleted_at IS NULL)` so a deleted booking frees its slot. (`unassignService`/`org_members` removal stay hard — re-creatable links; `resetInvoice` clears the override in place.) **§15 is the money model:** an invoice may link to a booking (**several invoices per booking** — see the many-invoices note below) or stand alone (`booking_id` NULL), and carries its own `client_id`/`staff_id`/`service_id`/`title`/`service_date` so it outlives its booking. Charges live in **`invoice_lines`** (§15b) — per-service reporting groups by LINE, since one invoice can mix services; `line_items` JSONB is a legacy mirror that is still dual-written (don't drop it until `_invoice_bundle`, the public invoice page and payment-success stop reading it). **All invoice writes go through the `save_invoice(p_org, p_invoice, p_lines)` RPC** — never a table upsert; it PATCHES (only keys present in `p_invoice` are written, which is load-bearing: `booking-form` sends only line items and would otherwise wipe the invoice's own client/worker/date). Numbering comes from `invoice_counters` + `next_invoice_seq` (§15d) and takes its **year from the issue date, not the service date**, so the series stays continuous. `payments.invoice_id` is filled by the `set_payment_invoice` trigger from the `booking_id` Edge Functions already write — **never make a Stripe/webhook function write `invoice_id` itself**. Read via the **`invoice_list`** view (§15g), which like `work_board` bypasses RLS and therefore carries its own org check + `deleted_at` filters. **`invoice_lines` is a trigger-maintained PROJECTION of `line_items`** (`invoices_sync_lines`, §15f) — write the JSONB and the normalised rows follow, so the two can never drift no matter who writes; `save_invoice` deliberately doesn't write `invoice_lines` itself. **All earnings come from `get_earnings(p_org, p_from, p_to, p_staff)`** (§15h) — never recompute money in a component; it returns both bases (work done by `service_date`, cash by payment date), plus `by_service` (grouped by LINE, since an invoice can mix services) and `by_worker`. It deliberately has **no service filter**: a payment settles an invoice, not a line. **Deleting a booking goes through `delete_booking(p_booking, p_keep_invoice)`** (§15i), not `soft_delete` — keeping the invoices detaches them **and their payments** before the delete, because the booking cascade hides children by `booking_id` and would otherwise leave a kept invoice reading as unpaid. **A booking may carry SEVERAL invoices** (deposit + final, or a supplementary one raised when scope grows — an issued invoice is a document the client holds, so you raise another rather than editing it). There is deliberately **no `UNIQUE(booking_id)`**; *"the booking's invoice"* means the **OLDEST** everywhere (`save_invoice`, the printable bundle, the editor), so existing share links never silently jump to a later document. `save_invoice`'s `p_invoice.new_invoice = true` raises an additional one; `set_payment_invoice` routes a booking-keyed payment to the oldest invoice **with an outstanding balance**. One invoice still belongs to at most one booking — consolidated billing across several jobs would need a join table and is not built. **Printing/sharing (§15j):** the bundle lives in a `private` schema PostgREST does not expose (`private._invoice_bundle(p_invoice, p_booking)`), entered by either key; `public._invoice_bundle(uuid)` is kept as a thin wrapper so no caller changed and no privileges were reset. Share links use **`invoice_links`** — a token addressing an INVOICE, granting only "view this invoice", unlike a `booking_links` pay token which also unlocks card payment and the delivery paywall; the table is `GRANT SELECT` only, all writes via `create_invoice_link` / `revoke_invoice_links`. **Paying an invoice** goes through the separate **`create-invoice-payment-intent`** Edge Function (balance only, no deposit on invoices; the amount is computed server-side and never sent by the client). `_shared/record-payment.ts` accepts an intent naming **either** a booking or an invoice, and skips the booking-confirm + calendar sync when there is no booking — it must send `invoice_id` **only when set**. It is **not an upsert any more**: both the success page and the webhook record the same intent, and a PostgREST upsert rewrites every column it is given on conflict — which flipped a REFUNDED payment back to `completed` whenever a client re-opened their receipt, and rewrote `paid_at` to now() so re-opening an old receipt moved that payment into the current month. Refunds made IN STRIPE (dashboard, disputes) arrive as `charge.refunded` and go through `_shared/record-refund.ts`: derived from the charge's cumulative `amount_refunded`, so redelivery is harmless; refunded in full → `status = 'refunded'`, in part → the amount becomes what the client is still out of pocket with a note saying how much went back. ⚠ `charge.refunded` must be enabled on **both** webhook destinations (platform and connected accounts). It now INSERTs once (23505 treated as a benign race) and returns a typed result separating a PERMANENT failure from a TRANSIENT one, so `stripe-webhook` can return non-2xx and let Stripe retry instead of silently acknowledging money it never recorded. **§20 is invoice email:** `invoice_sends` is the send log AND the recipient memory (a reminder pre-fills with the union of every address an invoice has reached — `log_invoice_draft` is the only browser-writable path and hardcodes `channel='mailto', status='drafted'` so a browser can never claim a Gmail send). `organizations.invoice_settings` holds payment terms, sender identity and the email templates — deliberately **NOT** `invoice_details`, because `_invoice_bundle` returns that blob wholesale and `get_invoice_by_token` is granted to `anon`. `invoices.due_date` is **materialised at issue** by `save_invoice`, never computed on read, so changing the org's terms can't move a due date the client already holds; `invoice_list` exposes `is_overdue`/`days_overdue`, computed on read because this project has no cron. The per-org Gmail credential lives in `org_google_accounts` (**RLS on, no policies, service_role grants only** — an org admin must not read their own token) with the refresh token in **Supabase Vault**; `google_connection_status` is all the UI ever sees. **The booking form creates EITHER a booking or a standalone work task**, decided by the blocks: all-post-production → `createWorkOnly()` (work item + slots, no booking/invoice/link); any shoot block → the normal path. The two records stay separate on purpose — a booking carries a ref, a price, a deposit and a public pay link, and an editing evening must never acquire those. **§33 is VOID INVOICES:** an issued invoice is never deleted, it is VOIDED (`status = 'void'`, number kept in the series). `set_invoice_void(p_invoice, p_void)` is the only writer and refuses when money has moved (completed or processing payments) or when the invoice's booking is still on (its total and client page come from the invoice); `p_void = false` un-voids. The `bookings_void_unpaid_invoices` trigger voids a booking's UNPAID issued invoices whenever it becomes `cancelled`/`expired`, whatever path cancelled it (that is the point: an invoice left owed by a path nobody thought of was the bug, live on JFMB-2026-133); it never un-voids. A void invoice: `invoice_list.balance_due = 0` and `payment_status = 'void'`, never `is_overdue`, not earnings (`get_earnings` counts `'issued'` only), not payable (`create-invoice-payment-intent` and the public page require `'issued'`). A DRAFT is deleted instead (`soft_delete('invoices')`, restorable from Invoices → Deleted). **§36 is ISSUING:** `set_invoice_issued(p_invoice)` turns a draft into a document. It does NOT reimplement numbering, it dates the invoice and delegates to `save_invoice`, which owns the series: a second numbering writer is how two parallel series start. One way on purpose, with no un-issue: a number cannot be handed back without leaving a hole, so a mistake is VOIDED. Refuses an invoice with no `invoice_lines` (a zero total is legitimate, a numbered blank page is not), one already issued, and a void one (un-void it). ⚠ Before this existed nothing in the app ever wrote `status = 'issued'`, so a draft raised by `+ Add` could never become billable. **A DRAFT owes nothing**, exactly like a void one: `invoice_list.balance_due` is 0 and `payment_status` reads `'draft'`, because it has no number and the client has never been handed it. Any new reader of invoice money must treat `draft` and `void` alike, or it will disagree with `get_earnings` and `client_summary`, which both count `'issued'` only. **§35 is `client_summary`:** the CRM read model (job count, last job, billed/paid/outstanding/overdue, `billable`), shaped like `invoice_list` and therefore carrying its own org check and `deleted_at` filters. It counts ISSUED invoices only, exactly as `get_earnings` does, and floors the balance PER INVOICE: an overpayment on one must not cancel what is owed on another. **§34 is the money DRILL-DOWN:** `get_earnings_detail(p_org, p_month, p_basis, p_staff)` returns the documents behind one month of one basis (work = invoices by service date, carrying their lines; cash = payments by the date they were bucketed), plus a `total` summed from those same rows. ⚠ Its filters are a deliberate COPY of `get_earnings`' (§15h), because the contract is that the panel's total equals the chart's bar: change the money filters in one and the other silently starts disagreeing with the chart it opened. **§32 is CALENDAR COLOUR:** a shoot's event colour is `bookings.calendar_color_id` (an explicit override) → `organizations.booking_params.booking_color_id` (the org default, seeded `'9'` Blueberry) → `'9'`. Post-production does NOT use it — it takes its colour from `work_stages.color_id` (seeded Banana/yellow), which is what makes editing distinguishable from a shoot on a shared calendar. The override is stored rather than resolved at read time so changing the org default never repaints a deliberate choice, and `update_booking` PATCHES it (an edit omitting the key must not clear it). ⚠ **There are TWO `create_booking` definitions in this file** — the original §5 two-arg one and the §30 three-arg one that replaces it; a change must be made to BOTH or applied from the later one, or it goes live in the dead definition only. **§30 is "a time block can BE the ticket":** `create_booking(p_booking, p_slots, p_work)` — the third argument creates the post-production ticket AND its reserved blocks in the same transaction, mirroring how the invoice is created from the line items. The 2-arg signature was DROPPED (overloads cause PostgREST ambiguity) and `p_work` defaults to NULL, so existing 2-arg callers still resolve. Work blocks are `booking_slots` with `work_item_id` set, NOT `booking_id` — and `p_slots` must therefore exclude them, because the booking's start/end envelope is `min/max` over `p_slots` and an editing evening would otherwise stretch the job's dates. The ticket goes through `create_work_item` (never a bare INSERT) so `booking_id` AND the `work_item_bookings` join row are both written. It stays in the **Backlog** on purpose — `work_board.is_active` promotes it when the shoot ends, which is why the booking form has no Status field. The toggle is available when **editing** too: `update_booking` deletes slots `WHERE booking_id = …` so work blocks survive it untouched, but it cannot create or change a ticket — so the edit path writes it through the work APIs (`addWorkItem`/`updateWorkItem`/`assignCard`/`setDue`/`setWorkSlots`/`syncWorkEvent`) after the booking saves. ⚠ The edit form MUST prefill **both** slot kinds: `setWorkSlots` REPLACES a ticket's blocks, so loading only `getBookingSlots` (which filters by `booking_id`) would silently wipe the reserved editing time on the next save. Clearing all work blocks keeps the ticket and only drops its reserved time — never delete the card, which holds the brief and checklist. `bookings.needs_production` is retained for the legacy trigger and old rows but is **no longer offered in the UI**. **§27 is INVITATIONS:** `org_invites` + `invite_org_member` / `claim_org_invites` / `list_org_invites`. An invitation is written BEFORE the person has an account and claimed on their first sign-in — `bookings-auth.service.ts` calls `claim_org_invites()` inside `resolveRole` **before** reading `org_members`, which is load-bearing: an invited person has no membership row yet, so claiming afterwards would still show them "no access". It can carry `staff_name`/`staff_color` so `apply_invite_staff` creates their worker row on acceptance. Inviting cannot bypass §26 — only an owner may invite an `owner`. **§28 is CALENDARS** (see the Google Calendar note above). **§29 is CHANGE HISTORY:** `record_history` (org_id, table, record, action, changed_by, `{field:{from,to}}` diff) written by the `record_history_trg` AFTER trigger on bookings/invoices/payments/expenses/work_items/clients/services/staff. **SELECT-only for admins, no INSERT/UPDATE/DELETE grant** — an audit trail the audited can edit is not one. A soft delete is recorded as `action='delete'`, not "changed deleted_at". Read via `record_history_for(table, id)`. Deliberately NOT on `booking_slots` (a time edit already shows on its booking) or the credential tables. **§26 is OWNERSHIP + TENANCY GOVERNANCE:** `created_by UUID DEFAULT auth.uid()` on invoices/payments/expenses/work_items/clients — ⚠ on **bookings** the audit column is **`created_by_user`**, because `bookings.created_by` is a pre-existing TEXT `'admin'|'client'` flag that drives `slot_set_blocking` and the client-insert policy; overloading it would break double-booking prevention, and `ADD COLUMN IF NOT EXISTS` hides the clash silently. The default means the value comes from the verified JWT **inside** the DB (unforgeable by the app); a service-role insert records NULL = "the system did this". `ON DELETE SET NULL`, never CASCADE. Resolved for display by `creator_label(org, user)` (prefers the staff name over the email, returns NULL for a user outside that org so it can't enumerate across tenants) and exposed as `created_by_name` on `booking_summary` / `invoice_list` / `work_board`. **Not backfilled** — an invented audit trail is worth nothing. Also: `is_org_owner()` + `add_org_member` now requires OWNER to grant/re-role `owner` (an admin could otherwise self-promote and remove the owner); `link_staff_user(p_staff, p_email)` + `org_member_emails(p_org)` because `staff.user_id` — which `current_staff_id()` and the `bk_staff_r` policy depend on — had no writer at all; and `REVOKE TRUNCATE … FROM anon, authenticated` (RLS does not apply to TRUNCATE, so it bypassed every policy here). **§25 is WORK TASK DETAIL:** `work_items.description` + `work_items.work_type` (a `work_types` KEY — a per-org table, not a TypeScript constant, because `ensureWorkEvent` needs the label too and a constant would have to be duplicated into the Edge Function and would drift on the first rename) + `work_items.done_at`, maintained by the `work_items_track_done` trigger. "Terminal" is always the stage's own `is_done`, **never the string `'delivered'`**. `work_board` gained `description`, `work_type`, `work_type_label`, `stage_label`, `stage_is_done`, `done_at` and `is_archived` — all appended, because `CREATE OR REPLACE VIEW` can only add columns to the end. `is_archived` is computed **on read** (no cron in this project) from `done_at` against `booking_params.work_archive_days`, and it joins `work_stages` for `is_done` rather than trusting `done_at` alone, so un-flagging a stage as terminal returns its cards to the board without touching a row. **§21 is RESTORE:** soft delete is reversible via `restore_booking` / `restore_invoice`, read through `list_deleted_bookings` / `list_deleted_invoices` — all four are `SECURITY DEFINER` because `hide_deleted` is RESTRICTIVE and an admin's own SELECT can never return a deleted row. Restore matches children on the PARENT'S `deleted_at` timestamp (the cascade stamps it), so it reverses exactly one delete and leaves separately-deleted rows alone — never write a blanket `deleted_at IS NOT NULL` un-delete. Slots are restored one at a time inside their own subtransaction, because `booking_slots_no_overlap` would otherwise abort the whole restore when that time has since been re-sold; conflicts are returned in `slots_conflicted`. **§38 is ONE BUSINESS, OR EACH PERSON THEIR OWN:** §28 gave a worker their own calendar and §37 their own sending address, each with the same hard-coded precedence (their own if they have one, else the organisation's). That is one of two businesses; the other runs a single diary, mailbox and bank account for everybody. So the precedence is a SETTING, per capability: `organizations.calendar_mode` / `email_mode` / `payments_mode`, each `'org'|'person'`, set in Settings → Team. ⚠ **The defaults are today's behaviour, not a preference** — calendar and email default to `person` (what §28/§37 already did) and payments to `org` (where every charge lands today); a migration must never quietly move a live organisation's events, invoices or money. `person` mode now extends to money: `staff.stripe_account_id` beside the organisation's, onboarded BY the worker (Stripe asks whoever is at the keyboard for their own identity and bank details, which is why an admin cannot point "a worker's" account at themselves), and **`payee_for(p_org, p_staff)` is the only place that decides where a charge lands** — every money path resolves through it via `_shared/stripe.ts` `resolvePayee`. An unfinished worker account falls back to the organisation rather than refusing the card: the opposite of §26's fail-closed rule and deliberately so, because §26 is about another tenant's money reaching the platform owner while this is a job the organisation sold landing in the organisation's own account, and a refused card is the only outcome that cannot be put right later. `payments.stripe_account_id` is written at charge time and read back when refunding (`refundOptionsFor`), because once two payments on one booking can sit on different accounts, "where does this org charge today" is no longer the answer — Stripe replies "No such payment_intent" and the client stays out of pocket. ⚠ **`staff` INSERT/UPDATE are COLUMN-LEVEL grants** (§38a), as §14 did for `organizations`: `staff_admin` is an RLS policy FOR ALL, so a table-level grant let an org admin PATCH `staff.stripe_account_id` over PostgREST and redirect a worker's payouts. The grant covers only `name, email, is_bookable, calendar_color_id` (+ `org_id` on INSERT). **Assigning a column you may not write fails the WHOLE statement with `42501`** — which is why `saveStaff` must not resend `org_id` on an edit, and why any new column the app writes to `staff` must be added to that GRANT or saving silently stops working. Every SQL writer to `staff` is SECURITY DEFINER for the same reason. The worker's own two pages are served by `my_profile` / `update_my_profile` / `my_jobs`, which resolve the roster row themselves rather than through `current_staff_id()` — that helper is DEFINER with no `deleted_at` filter, so it returns removed workers. `org_modes(p_org)` is how an Edge Function reads the three modes; `org_calendar_credentials` took a second argument (`p_require_mirror`) so org mode can read the business calendar that mirroring would not have exposed. **§40 is AN INVITATION YOU CAN SEND:** §27's invitations are keyed on an EMAIL ADDRESS and claimed by matching it against the address the person signs in with, which fails silently whenever they use their other Google. A LINK invitation instead: `org_invites.token` (64 hex chars from two `gen_random_uuid()`s — ⚠ **not `gen_random_bytes`**, which is pgcrypto living in the `extensions` schema and so invisible to a function pinned to `SET search_path = public`; it fails at RUN time with 42883, long after CREATE FUNCTION accepted the body), `email` made nullable (a link is not keyed on one; NULL passes the email CHECK and the partial unique index treats NULLs as distinct), and `staff_id` so an invitation can attach a login to a roster row that already holds that person's jobs rather than creating a second them. `create_invite_link` (admin, never `owner`, 14 days) / `invite_preview` (granted to **anon**, returns the org NAME and nothing else, so the sign-in page can say what the link is before anyone has an account) / `claim_invite_token` (single use, `FOR UPDATE` so a double tap cannot both walk through). ⚠ **A link is a bearer credential**, which is why single-use + expiry + revocable are not optional. ⚠ **An existing member is REFUSED (`already_a_member`) and the link is NOT spent** — the owner opening their own link to see it is the likeliest first use, and consuming it would hand the real invitee "already used"; the membership insert is `ON CONFLICT DO NOTHING`, never `DO UPDATE SET role`, because a `staff` link demoting an owner locks them out of their own business irreversibly. The token travels in `localStorage` (`jm.bookings.invite`), stashed by the login page BEFORE sign-in because Google's redirect drops the query string, and claimed in `resolveRole` beside `claim_org_invites`. **CALENDAR SCOPE (§39):** the calendar carries its OWN Mine / Everyone switch and is the one query in `booking-data.service.ts` that does NOT go through `scoped()` — running the sidebar's worker scope underneath its own would make "Everyone" show one person whenever the sidebar was set. `getCalendarEntries(from, to, onlyStaffId)`; the sidebar still governs every other page. ⚠ **`auth.myStaffId` (YOUR roster row) is not `auth.staffId` (the row being VIEWED)** — anything meaning "mine" that reaches for the latter follows the sidebar and stops meaning mine. ⚠ **Wait for `auth.staffLoaded` before filtering to yourself:** `staff()` empty cannot tell "not fetched" from "nobody bookable", and acting early leaves `myStaffId` null, so the filter silently becomes everybody and then corrects itself on screen. ⚠ **`onScopeChange` and any `effect()` MUST be called from a constructor or field initialiser, never `ngOnInit`** — ngOnInit is not an injection context, so it throws NG0203, the effect never exists and the page gets no initial load at all while direct-call handlers still work (the calendar shipped like this: "Loading…" over an empty grid until you paged the month). **§41 is BACK TO THE PAGE YOU STARTED FROM:** `connect-google-callback` always 302'd to `/bookings/settings`, from when the org's own Gmail was the only connectable thing. Since §38 a WORKER connects their own calendar from `/bookings/me`, and Settings is an admin page — `adminGuard` threw them straight back off, so a connection that succeeded looked like it had failed. The return page now rides on `google_oauth_states.return_to`, read from the row THIS app wrote and never from Google's query string, like the org and staff ids beside it. ⚠ **Allow-list, not a free path** (`safeReturnTo` in `_shared/google-oauth.ts`, the ONE list): the callback redirects a browser to whatever it resolves to, so free text makes it an open redirect wearing Google's consent screen as credibility. Applied on write AND on read — a state row can outlive a deploy that shortened the list. ⚠ **The state is read BEFORE the outcome is acted on**, because Google returns it on `?error=` too, so a refusal at the consent screen also lands on the right page; only a missing or already-spent state keeps the default. `/bookings/me` and `/bookings/staff` now handle `?google=` themselves (only Settings did, which is why a worker got no confirmation at all). Paired change: **`adminGuard` AWAITS the role** rather than letting the page render while auth loads and leaving the shell's effect to bounce a worker afterwards — a rendered page has already started fetching, and "the tables said no" is not the same as "the page was never theirs to open". Bounded (`initialize()` always settles, 8s worst case) and free for anyone whose role comes from cache; an unresolved role now reads as not-an-admin. `memberGuard`/`loginGuard` stay non-blocking on purpose. **§42 is SEVERAL INVOICES IN ONE EMAIL:** a client with nine open invoices was nine separate emails. The Invoices list has a checkbox per row and `InvoiceSendComponent` takes `invoiceIds: string[]` — a single send is a batch of one, so there is ONE send path, one audit trail and one set of errors rather than a second near-copy of all three. `send-invoice-email` takes `invoices[]` (`{id, shareUrl, pdfBase64, pdfFilename}`) and still accepts the old single-invoice body. `_shared/gmail.ts` already carried an attachments ARRAY and needed no change. No schema change: one `invoice_sends` row per invoice, keyed `<idempotencyKey>:<invoiceId>`, because the unique index is `(org_id, idempotency_key)` and each invoice's history must still answer "was this sent" on its own; one INSERT statement means the batch collides as a unit. ⚠ **Selection is locked to ONE client** — one email goes to one person, and sending a client someone else's bill is the mistake worth engineering against; a walk-in is identified by typed name, and an invoice with neither client nor name is its own group. ⚠ **Selection is a Set of ids pruned to `visible()`**, so it survives paging (nine invoices straddle two pages) but can never hold a row that has been filtered off screen. ⚠ **A draft gets no checkbox** — `InvoiceActionsComponent` refuses to send one, so offering a checkbox would promise what its own menu will not. ⚠ **A batch spanning two workers is REFUSED (`mixed_senders`), never sent as one of them**: §37 makes the sender a property of the invoice, so a mixed batch has no honest From address. `invoiceSenderForAll` resolves EVERY invoice's credential, compares the whole identity (which row it came from AND the address), and only then refreshes ONE token; the dialog checks it too so the refusal comes before anything is typed. ⚠ **`MAX_PDF_B64` is a TOTAL across the message, and was wrong at 6M** — Gmail's simple send caps the raw message at 5MB and the base64 goes in nearly verbatim, so 6M could only ever fail at Google AFTER the rows were `sending`. 4.5M now (~a dozen 284KB invoices). A per-file cap is meaningless here. Batch email text is `renderCombinedEmail` + `DEFAULT_COMBINED_*` in `invoice-email.util.ts`, deliberately NOT stored in `invoice_settings` alongside the editable single templates (that would be a Settings change nobody asked for, and a half-filled template is worse than a good default); the single templates are untouched so nothing a client already receives changes. The mail-app path downloads ONE zip (`zip.util.ts`, stored/no deflate, hand-written rather than a dependency for 100 lines) because nine downloads means a browser multi-download prompt and nine chances to attach eight. **§43 is THE INVOICE FOLLOWS ITS BOOKING:** an invoice carries its own `client_id`/`staff_id`/`contact_name`, seeded from the booking by `save_invoice` and then NEVER revisited (booking-form sends only line items and `save_invoice` PATCHES), so changing a booking's client left its invoice billing the previous one for good: wrong name, wrong VAT number, wrong billing address on the PDF, and the send dialog pre-filling the previous client's address. The invoice keeping its own copy is deliberate and stays (it is what lets a detached invoice still name who it bills); `update_booking` now carries a change across. ⚠ **Only invoices still TRACKING the booking move** — `IS NOT DISTINCT FROM` the value the booking held a moment ago, tested PER FIELD, so re-pointing the client never also re-credits the worker and a deliberately diverged invoice stays put. ⚠ **Never a void invoice and never one already PAID**: money has settled, so who it billed is a fact, not a preference. Those stay visible on the Invoices page for a human. ⚠ **The WORKER is the dangerous half**, not the client: `invoices.staff_id` decides whose earnings a job counts toward AND, via §37, whose mailbox it goes out from, so a reassigned booking used to leave the invoice emailing as the wrong person. `record_history` is how drift is told from intent (identity edited 0 times on the invoice while the booking's changed) — use it before any retro-fix, never a blanket "make them match". `title`/`service_date` inherit the same way but do NOT drift in practice (every difference is a deliberate edit), so leave them. Paired: **copying a booking re-suggests a GENERATED title.** `suggestBookingTitle` builds it from the client, work and location, and `applyBookingFields` freezes any non-empty title as hand-written, so a copy kept the original's and changing the client left the old name in it. `loadForDuplicate` compares the stored title with what the suggester would produce for the source booking (after `loadItems`, which it reads) and unfreezes on an exact match. NOT done when editing: that title is already on a calendar event people have seen. **§37 is WHO AN EMAIL GOES OUT AS:** §20 gave the ORGANISATION one Gmail account and every invoice left from it, which with two people in one org is wrong in both directions: the client hears from an address that did not do their job, and the reply lands in a mailbox that cannot answer it. An invoice now goes out from **its own worker's** connected Google account, falling back to the organisation's. Nothing new is asked of the worker: `CONNECT_SCOPES` has always requested `gmail.send` beside the calendar scope (§28), so the credential exists the moment they connect a calendar. ⚠ **The precedence lives in `invoice_sender_status` and nowhere else** — the send dialog READS it and `send-invoice-email` SENDS through it, because two copies is how a dialog starts naming one sender while the message leaves from another. It gates on the **stored** scopes, never on the presence of a row: Google's consent screen lets someone grant the calendar and refuse the mailbox, and `connect-google-callback` stores what was GRANTED (`tokens.scope`), not what was asked for — a worker with only the calendar half falls back rather than producing a message Gmail rejects. `invoice_mail_credentials` is the same answer plus the token and is **service_role only**: it hands out a WORKER's refresh token, which not even an org admin may read (§28a). `invoice_sender_status` is granted to `authenticated` too and gates on `auth.uid() IS NOT NULL AND NOT is_org_admin(...)` so an Edge Function (no JWT) passes while a signed-in non-admin cannot; `anon` never reaches it because EXECUTE is revoked from PUBLIC. `organizations.invoice_settings.email_archive_bcc` is the organisation's own copy of everything that leaves, which `email_bcc_self` cannot be any more: once a worker sends, that copy is in THEIR Sent folder, not the company's. A send failure is recorded against the credential that failed (`staff_google_note_error`), because a worker's dead connection shown on the organisation's row is how it stays broken for weeks. **§44 is A JOB SOMEBODY ELSE IS DOING:** every status that makes a job REAL also reserves the worker, because `blocking` is DERIVED by `slot_set_blocking` and never set by hand — which is exactly what keeps the double-booking guarantee honest, and also meant a shoot the business sells and hands to a freelancer could not be entered at all on an evening already taken. `bookings.outsourced` is one flag, and `blocking` stays derived: now from the status AND from it. The job stays real (ref, price, invoice, payment state, delivery owed); only the TIME changes, so its blocks refuse nothing. ⚠ **`get_busy_ranges` reads the booking's STATUS, not `blocking`**, so it had to be told separately or the public page would still refuse a client a slot nobody here is working. ⚠ **The trigger fires on `UPDATE OF status, outsourced`** — status alone meant the flag only ever took effect on the next status change; taking it back off re-reserves the time and can legitimately fail with 23P01 when that time has since been sold, which refuses the edit and is correct. ⚠ **`update_booking` PATCHES it on key presence** (§43's lesson: a key present with a JSON null means clear, an ABSENT key means leave alone), so a screen that does not know about the flag cannot quietly pull a handed-on job back onto the owner's hours. ⚠ **The Google event is KEPT, titled `(outsourced)`** and saying so in the first line of its description, at `minimal` detail too: the rule `booking-event.ts` mirrors is "whatever reserves a slot must be visible in the diary", and the INVERSE was never required — dropping the event would hide a delivery the business still owes. The marks COMBINE (`to confirm, outsourced`), because a job can be handed on and not agreed yet. No new reserved Google colour: `PENDING_COLOR_ID` is reserved for status, and a second one would make colour stop answering one question. ⚠ **The Calendar page MUST draw it differently** — it keeps its blocks, so it draws where it happens, and drawn like any other job it reads as a double-booking on precisely the evening the flag exists to keep free; outlined/dashed, distinct from faded+struck (cancelled) and hatched (reserved editing time). A WORK block is never outsourced (`slot_set_blocking` short-circuits: reserved editing time is hours somebody here is spending by definition). The booking form offers it when EDITING as well as creating, unlike "already confirmed", and a COPY carries it; `booking_summary.outsourced` is appended last, as every column added to that view must be. The `slot_taken` message names the option, because a refused save is the moment the owner finds out they cannot enter a job they have sold. **§45 is a job two people share:** a booking keeps ONE worker (the LEAD, who invoices it); `booking_shares` holds a percentage per person and `booking_deductions` what comes off — with `staff_id` NULL meaning off the top (both carry it) and a worker meaning off that person's share alone. Time was already per-block: `booking_slots.staff_id` is the block's own worker and the no-overlap `EXCLUDE` is partitioned by it, so two people on the same hours are two reservations, and each block is pushed to ITS worker's Google calendar. **One definition of the division:** `split_amounts` (pure maths on arrays) ← `booking_split_rows` (reads the tables) ← `get_earnings` / `get_profit` / `get_booking_split` / `preview_booking_split` (the form's live preview, a round-trip ON PURPOSE so no second copy of the maths exists in TypeScript). Zero share rows ⇒ zero split rows ⇒ every caller falls back to the single worker, so nothing moves for an ordinary job. `get_earnings` multiplies every aggregate by `factor` (1 when p_staff is null; 1-or-0 on `i.staff_id` when not shared = the old filter). ⚠ per-worker rows sum to the total MINUS deductions (`deducted` is returned to explain the gap). `bookings.share_detail` (full, own or none) decides what the OTHER people see and is enforced only in `get_booking_split`. RLS: `bk_staff_r` also admits share holders via `shares_booking()` — SECURITY DEFINER because `booking_shares` is admin-only and a bare EXISTS in the policy evaluates under the reader's own RLS and can never be true; `bs_staff_r` lets a worker read their own blocks at all, which nothing did before. |
| `src/app/booking/auth/login/` | Login page at `/bookings/login` — Google + magic link |
| `src/app/booking/platform/admin.shared.scss` | Shared admin primitives (`.page`, `.btn`, `.head-actions`, `.menu`) **and the form language** — `.form` (a card laid out as a form), `.sec` + `.sec__title` (a group of fields under a quiet uppercase title, with a rule between groups), `.field__top` (label + its `(i)` on one baseline), `.field .note`, `.field-row` / `--three`. **Use these for every new form.** They were invented in `booking-form` and left local, which is why every other form grew a worse version: explanations crammed into labels, a hint paragraph under every heading, one flat run of fields. Rule of thumb: anything explanatory goes behind an `app-info-hint`, never in the label and never as a paragraph — EXCEPT on setup pages touched once a month (Settings → Email/Payments/Integrations), where visible prose is right. ⚠ `.menu` also exists as three DRIFTED local copies (booking detail / booking list / invoices) that win by source order — new menus use the shared one; deleting those three is a pass of its own |
| `src/app/booking/platform/platform-shell/` | Logged-in studio shell — sidebar nav + `<router-outlet>` for the children below |
| `src/app/booking/platform/dashboard/` | Admin overview at `/bookings/dashboard` (default landing) — KPIs, 6-month revenue chart, upcoming list, attention panel; reuses `BookingDataService` + `BookingAdminService`, no new queries |
| `src/app/booking/platform/bookings/booking-list/` | Bookings table at `/bookings/list`: Ref + kebab open the detail page, the Payment column shows paid/total. **Filtered by dimension, not by tab** (`ui/list-filters/`): When, Status, Payment, Kind, plus a period, all URL-driven (`?when=&status=&pay=&kind=&period=`) and seeded from the URL, falling back to the last view used (`localStorage` `jm.bookings.view`), so coming back from a booking lands where you left. **One period-bounded fetch** (`queryBookingsInPeriod`) that the page then refines in memory: the dimensions are deliberately NOT in the reloading effect, so ticking a chip costs no round trip. ⚠ **Order is not date descending.** `visible` puts what is **still to come first, soonest first**, then what has happened, most recent first, both halves running away from NOW. The server returns `next_start_at` descending, which puts the job furthest into the future at the top (a 2027 wedding above tonight's shoot) and leaves the NEXT row at the bottom of the list, which is the one row the page is usually opened for. "Still to come" is `optionMatches(b, 'when', 'upcoming')`, the same definition the When filter uses, so a row cannot answer Upcoming and then sort as past. Pinned by `booking-list.ordering.spec.ts`. `showDeleted` is a **VIEW, not a filter**: deleted rows come from an RPC with a different shape and replace the table. (Top KPI stats + the NEXT badge still use the org-wide `data.bookings()` the service maintains for the dashboard.) |
| `src/app/booking/platform/bookings/booking-detail/` | Booking detail at `/bookings/:id` — Total/Paid/Balance, the payment ledger, and a "Record a payment" form (cash/Revolut/bank/card/other). A booking has many `payments`; `total_paid` (booking_summary) sums completed ones. Uses `BookingDataService.getPayments/addPayment/deletePayment` (recording syncs the calendar). Also hosts the **Delivery** card (left column): a message + links the client receives on their pay link once **paid in full**, with a **Release now** override (goodwill / €0 bookings) and a clear-in-place **Remove**. `getDelivery/saveDelivery/setDeliveryReleased/clearDelivery`. **Route `:id` must stay LAST in `booking.routes.ts`** |
| `src/app/booking/platform/bookings/booking-form/` | Create/edit a booking — `/bookings/new` (create) and `/bookings/:id/edit` (edit, prefilled). Admin picks the customer as **either an existing client** (reusable CRM record) **or a one-off "Just a name"** (stored on `bookings.contact_name`, never added to Clients — keeps the CRM clean; bills to the bare name, no company/VAT) → service → assigned worker → **one or more time blocks** (`booking_slots`), **or a "Custom" service** (no `service_id`, any bookable worker, manual price). The **time blocks are chosen from `availability-picker.component.ts`** — a sticky right-hand **worker-based** calendar (24h, free/busy, 30-min granularity) shown once a worker is selected. Tap a start + end to add a block; switch days and add more — added blocks persist, highlight on their own day (`slot--mine`), and are removable from a list above the calendar. The picker holds a `PickedSlot[]` and emits `slotsChange`; the booking total comes from the invoice line items (decoupled from the calendar). Availability is the **worker's** calendar; busy slots show who/what booked them (**admin-only**, via `BookingDataService.getWorkerBusy`, which reads `booking_slots`). Create persists the booking + its slots atomically via the `create_booking` RPC (status from the "already confirmed" checkbox — `booked` if checked, else tentative `pending`, default OFF) + returns a `/book/:token` link; edit replaces the slots via `update_booking`. Uses `BookingDataService.createBooking()`/`getBooking()`/`getBookingSlots()`/`updateBooking()`; no Edge Function |
| `src/app/booking/ui/list-filters/` | The filter bar shared by Bookings, Invoices, Work and Clients. Presentational: it renders the `FilterGroup[]` it is given and reports what is picked, which is why one control serves four pages whose data is nothing alike. **Counts belong to the HOST** (only it can say how many rows an option would add given everything else picked) and are computed with `countsFor`, which ignores the option's OWN group: a count that applied its own group would read 0 against everything unticked. An EMPTY selection means "no restriction", never "nothing". **It is ONE ROW on purpose**: each dimension is a button that opens its options in a CDK overlay, because laid out flat (every option visible at once, the first shape this shipped in) five dimensions cost six rows of screen and pushed the table it filters below the fold. Do not flatten it again to "make the options discoverable" - the button names the dimension, names what it is narrowed to, and keeps any `alert` count visible in red without being opened, which is the only number that has to be seen before you open anything. Model + helpers in `core/interfaces/list-filter.interface.ts`, period maths in `core/utils/period.util.ts` (resolved in LOCAL time: a window is days, `start_at` is an instant, and comparing raw strings files a 00:30 job under the wrong month), URL encoding in `core/utils/list-filter-url.util.ts` |
| `src/app/booking/platform/account/` | **My account** at `/bookings/me` — the signed-in person's own page, whatever their role (§38): name, contact email, calendar colour, their own Google connection (one credential, two halves: `can_calendar` / `can_send`), and their own Stripe payouts. Reads everything in ONE call, `my_profile(p_org)`, which also carries the organisation's three modes — the page only offers what the business actually runs per person, so a one-diary business shows no dead Connect button. Saving a name CREATES the roster row (`update_my_profile`) with `is_bookable = true`, because the booking form filters on that flag and a `false` row is a worker nobody can assign a job to. Services and hours stay with an admin |
| `src/app/booking/platform/calendar/` | **Calendar** at `/bookings/calendar` (§39), first item in the sidebar, above Dashboard. Month / Week / Day, week starting Monday. ⚠ **It reads `booking_slots`, never Google.** That is the design, not a shortcut: a job is on it the instant it is booked, carrying client, reference, status and a link through to the booking, and it is still right when a worker has no calendar connected or their token has died. It cannot drift from Google either, because its unit is the SLOT — exactly what `ensureBookingEvent` writes as one event each, so a job split over two days is two entries here and two events there. **This is the organisation's shared calendar**, and it deliberately needs no org Google account: the owner's org account is the same account the legacy credential writes to, so a Google mirror would double every event they already have. The **Day view is one column per person** (the roster, so an empty column means free); overlap layout runs per column via `layoutDay`, and the clustering in `core/utils/calendar-grid.util.ts` divides each overlapping cluster by its own width rather than the day's busiest moment. All date maths is LOCAL time on purpose (an ISO string compare files a 00:30 job in the wrong square). Coloured by worker in their Google colour (§32) so this page and a diary read alike. Scope-aware through `scoped()` |
| `src/app/booking/platform/my-jobs/` | **My jobs** at `/bookings/my-jobs` — a worker's own diary with the client's contact details, and where `adminGuard` sends a `staff` member who lands on an admin page. Served by the `my_jobs` RPC, deliberately NOT by new RLS policies: a useful version needs the client's phone number, and opening `clients` to every org member is a far wider door than one function with a fixed answer |
| `src/app/booking/platform/clients/client-list/` | Clients at `/bookings/clients`, reading the **`client_summary`** view (§35), NOT the `clients` table: a client row alone cannot answer "who owes me". Shows jobs, last job, billed and owed, and filters on Money / Work / Billing readiness. Money is never recomputed here |
| `src/app/booking/ui/earnings-breakdown/` | What is behind ONE bar of the dashboard chart (§34). Loads itself from `(month, basis, worker)` so the caller stays dumb, the same recipe as `invoice-send`. On the **work** basis a row is an INVOICE, expandable to its `invoice_lines` charges; on **cash** a row is a PAYMENT, dated by the value it was BUCKETED by so it can never contradict its month. ⚠ **Never re-sum these rows to produce a headline** : the panel shows the RPC's own `total`, and `get_earnings_detail` mirrors `get_earnings`' filters so it equals the bar. Change one, change both. Invoice links are keyed on the INVOICE id (`invoices/edit/:invoiceId`), never the booking id, which would open the booking's oldest invoice instead of the row clicked |
| `src/app/booking/ui/invoice-actions/` | The invoice row menu (send, reminder, copy share link, view/print, edit, add a cost, **record a payment**, **open booking**), shared by the **Invoices page** and the **booking detail** Invoices panel so a job can be invoiced without leaving the booking. Self-contained for open/copy/edit/open-booking; the actions needing a dialog (send, add a cost, record a payment) are `output`s so the host mounts ONE dialog rather than one per row. `[inBooking]="true"` on the booking page hides Open booking and Record a payment (the page is the booking and has its own payment button). It also closes invoices: **Void invoice…** (only when `set_invoice_void` would allow it), **Un-void**, and **Delete draft…** (drafts only), asking through `ConfirmService` itself and emitting `changed` so the host reloads. A DRAFT shows **Issue invoice…** and hides Send / Reminder / Copy share link / Record a payment: it has no number, the client has never been given it and the public page cannot take payment on it, so nothing that puts it in front of a client is offered until it is issued. Record a payment uses the shared `ui/payment-dialog/`, which takes a `bookingId` **or** an `invoiceId`: `BookingDataService.addPayment(target: PaymentTarget, …)` writes `invoice_id` when an invoice is named (pinning the payment to it) plus its `booking_id` when it has one, and is the **only** way to settle a standalone invoice by hand. **Edit is always keyed on the INVOICE id** — `/bookings/invoice-edit/:bookingId` resolves to a booking's OLDEST invoice, so using it for any row meant editing a second invoice opened the first |
| `src/app/booking/ui/select/` | **The only select in the booking platform** — never add a native `<select>`. Renders itself (a browser-drawn one looked different per machine, could not match the dark sidebar, and could not carry a colour, hint or search). Searchable (`'auto'` = once >7 options), keyboard-driven, clearable, `variant: 'light' \| 'dark'`, `size: 'md' \| 'sm'`. **Multi-select** via `[multiple]="true"` + `[(values)]` (a `string[]`; `value` is ignored then) — the trigger shows removable chips, the panel stays open while picking, and search matches **label AND hint**, which is how the work editor's job picker is searchable by booking reference. Options are `{ value, label, hint?, color?, disabled? }`. The panel uses a **CDK overlay**, not an absolute div, so it is never clipped inside a scrolling sidebar or a modal. Booleans must be bound (`[clearable]="true"`, not `clearable="true"`) — plain `tsc` does not check templates, only `ng build` does. ⚠ **Never style it with a `select` selector.** All 23 native selects are gone, so any rule naming a bare `select` is dead and silently does nothing — that is how the client picker lost its `flex: 1` and stopped filling its row, and how the work-board card broke. It draws its own trigger, so a call site must give it **sizing only**: adding border/padding/background renders a box inside a box. `:host` is `display:block; min-width:0` (it shrinks in a flex row but does not grow) — a call site that wants it to fill says `app-select { flex: 1 }` |
| `src/app/booking/ui/modal/` | Reusable modal shell for the booking platform — overlay + card + header (title + ✕), body via `<ng-content>`, two-way `[(open)]`. **Backdrop click does NOT dismiss by default** (`dismissable=false`) so a mis-click never discards in-progress edits; closing is explicit (✕ / Cancel). **Every booking-platform modal must use this** rather than hand-rolling an overlay |
| `src/app/booking/ui/client-editor/` | Reusable add/edit-client modal (built on `app-modal`) (name + optional email/phone/company/VAT/billing address/notes). Two-way `[(open)]`, emits `(saved)` with the saved `Client`. Used by the **Clients** page and the **booking form** (new client → full details → auto-select), so clients are never created as stubs. Saves via `BookingDataService.saveClient()` (returns the row) |
| `src/app/booking/ui/line-items-editor/` | Reusable invoice line-items editor — guided add (pick a service + hours → pre-fill, or a custom charge). Pass `[services]` to enable the service picker. Service lines carry `serviceId`/`hours` for the invoice description/price only — **decoupled from the calendar** (no Hours field; the booking's time blocks are chosen by range-selecting start+end in `availability-picker.component.ts`, which manages a `PickedSlot[]` and emits `slotsChange`) (rows of `{description, amount}` + add/remove + live total; two-way `[(items)]`). Shared by the **booking form** (set the invoice up front) and the **invoice editor**. Line items are the **source of truth** for a booking's total: the booking form saves them to `invoices.line_items` on create/edit and sets `price_total = sum`; the invoice editor's save also pushes the sum back to the booking via `setAmount` (+ calendar). `LineItem` type in `core/interfaces/invoice.interface.ts`. The description box carries **`appAutosize` + `appBulletList`** (`ui/textarea/`): a description is a LIST as often as it is a line, and at `rows="1"` one scrolled inside 40px |
| `src/app/booking/ui/textarea/` | Two behaviours a `<textarea>` gets by attribute rather than by being wrapped in a component, so any existing field opts in with one word and keeps its own styling. **`appAutosize`**: the box is exactly as tall as its value. A fixed `rows` is a guess that is wrong in both directions, and the charges box guessed 1, so a list of deliverables scrolled inside 40px. It resizes on `input` **and in `ngDoCheck`** (guarded by a string compare, so every other cycle costs one comparison), because the value also changes with no input event behind it: an invoice loading its saved lines, or "+ Add charge" writing the description for you. A measurement of 0 means no layout box yet (a dialog that has not opened) and is retried rather than written. Cap growth with `max-height` on the host. ⚠ **The height it sets depends on the box model**: `scrollHeight` is content PLUS padding, so under `border-box` the borders must be added and under `content-box` the padding must be subtracted. Getting it wrong hides the last line, which is exactly what `cdkTextareaAutosize` does on a `border-box` textarea (angular/components#13303) and the reason this is ours rather than the CDK's. **`appBulletList`**: Enter carries "- " onto the next line keeping the indent and the marker used, an empty bullet ends the list, Shift+Enter stays a plain break (Angular key bindings are modifier-exact, so `keydown.enter` never fires with Shift held). Written through `execCommand` so the browser's own undo stack survives, with a manual fallback that must raise `input` itself or ngModel never hears it. On charge descriptions only; every other autosized box keeps a plain Enter. Both are pinned by `textarea.directives.spec.ts` (`CHROME_BIN=... npx ng test --include='**/textarea/*.spec.ts' --watch=false --browsers=ChromeHeadless`), which renders a real textarea and fails if the box-model maths is wrong |
| `src/app/booking/ui/availability-calendar/` | Presentational month-grid + hour-pill calendar shared by the public booking page (`public/booking-calendar`, range select) and the admin form's worker picker. "Dumb": renders the `CalendarDayCell[]`/`CalendarSlotView[]` it's given and emits clicks; all availability/selection logic lives in the container. Busy reasons render **only** when `showBusyReason` is true (admin) — the public container never sets it, so details never leak. Wall-clock↔UTC math: `core/utils/timezone.util.ts` |
| `src/app/booking/platform/invoices/` | Invoices at `/bookings/invoices` — reads the **`invoice_list`** view (NOT the bookings list), so invoices with no booking appear. Money is **never computed here**: gross/net/paid/`balance_due`/`payment_status` all come from SQL, and `invoice_number` arrives pre-formatted with the org's prefix (`invoice_details.invoice_prefix`, e.g. `JFMB-2026-125`) — don't re-derive it client-side. Outstanding is summed **per invoice, floored at zero**. A row's `id` is the INVOICE id while `booking_id` is separate and may be null, so anything routing to `/book/invoice/:id` or `invoice-edit/:id` (both keyed on the booking) must be guarded on `has_booking`. A **Void** tab lists withdrawn invoices (§33). `invoice-edit.component.ts` also carries a **Payments** card OUTSIDE the form (recorded/removed at once, not on Save) via `getInvoicePayments(invoiceId)` + the shared payment dialog: it is the only ledger a standalone invoice has. It edits line items/notes/date via `BookingDataService.saveInvoice`, and "Reset to booking" via `resetInvoice(orgId, bookingId)` — which goes through `save_invoice` so `invoice_lines` and the `line_items` JSONB are cleared together. **Three routes reach the editor:** `invoices/new` (create a standalone invoice), `invoices/edit/:invoiceId` (keyed on the **invoice** id — the only way to open an invoice that has no booking), and the retained `invoice-edit/:id` (keyed on the **booking** id, which is what the booking-detail page links to). Order is load-bearing in `booking.routes.ts`: `invoices/new` must precede `invoices/edit/:invoiceId` or `new` is captured as an id, and all three are literal-prefixed so they precede the catch-all `:id` |
| `src/app/booking/platform/clients/client-list/` | Clients table at `/bookings/clients` — **New client** button + click any row to **edit** in a modal (name + optional email/phone/company/VAT/billing address/notes) via `BookingDataService.saveClient()`. Billing fields feed that client's invoices through the `client_id` relation (never duplicated on `invoices`) |
| `src/app/booking/ui/work-settings/` | How the Work module behaves, reached from the board's cog: the org's **types of work** (`work_types`, §25 — rename/reorder/add/delete) and **how long delivered work stays on the board** (`organizations.booking_params.work_archive_days`, default 3 — mirrored in SQL by `work_board.is_archived`, so change both). Deleting a type goes through `delete_work_type(p_type)` so the soft-delete and clearing `work_items.work_type` are one transaction; unlike a stage there is nothing to ask, because a type is optional on a card. `booking_params` is **patched, never replaced** — it also holds the deposit policy and the hold window. This is the home for future work settings rather than a fourth button in the board header |
| `src/app/booking/ui/stage-manager/` | Board columns as DATA (§24 `work_stages`): add, rename, reorder, recolour, delete. `work_items.production_status` stores the stage KEY — the label is renameable, the key never changes or every card in that column is orphaned. Colour is **Google's event colour id (1–11)**, not a hex, because Google has no arbitrary event colours — storing the id means the board and the calendar cannot disagree. Deleting goes through `delete_work_stage(stage, move_to)` so the card move and the delete are one transaction; the last column cannot be deleted. **Never compare a stage to the literal `'delivered'`** — use the stage's `is_done` flag |
| `src/app/booking/ui/work-editor/` | Work-task editor modal — a Trello/Jira-style ticket: title, **details** (free text, pushed into the calendar event), **type of work** (`work_types`, §25), **status** (the board column, Backlog included — moves the card from inside the modal via `moveWorkCard`), assignee (always shown, pre-filled from the worker scope, overridable), deliver-by, the jobs it covers, a **checklist**, and reserved time blocks. **Everything is buffered and written on Save** — including the checklist, whose adds/ticks/removals are diffed against what was loaded — so Cancel really cancels. The jobs picker is behind a *"This task covers a job"* checkbox and is a searchable **multi-select** (`app-select` with `[multiple]`); unticking it clears the links rather than hiding them, so the calendar event can never name a job the card says it doesn't cover. **Reuses `app-availability-picker`** (the booking form's), so reserving time shows the worker's real diary. **Work blocks are rows in `booking_slots` with `work_item_id` set, NOT a separate table** (§23): `booking_slots_no_overlap` never mentions `booking_id`, so one constraint covers shoots and post-production alike and a shoot cannot be booked over reserved editing time. A separate table would carry its own constraint and the two could not see each other. Blocks ALWAYS block (`slot_set_blocking` short-circuits for work). `get_busy_ranges` and `getWorkerBusy` both LEFT-join so work blocks surface to the public page and the admin picker. Calendar push via `sync-work-event` → `ensureWorkEvent` (sibling of `ensureBookingEvent`, not a branch inside it — work has no client, money or payment state). Many-to-many with bookings via **`work_item_bookings`** (a re-creatable LINK, so hard-deleted, no `deleted_at`); `work_items.booking_id` is kept as the originating booking. ⚠ **Both must be written.** `work_item_bookings` is what every "which jobs does this cover" reader uses (the editor's picker, the calendar event's `For:` list, `booking_summary.work_count`), while `booking_id` is what decides remove-vs-delete and what `setStage` mirrors to the booking. `create_work_item` writing only `booking_id` meant a card created from a booking showed no linked job anywhere — don't split them again |
| `src/app/booking/platform/work/` | Work board at `/bookings/work` — a Trello-style pipeline: **Backlog → To edit → Editing → To deliver → Delivered**. Its unit is a **`work_items`** row (NOT a booking): a card either **links to a booking** (carries client/service/date, seeds the service's `task_template`) or **stands alone** (`booking_id` null). **Backlog vs board** = `work_items.activated_at` (NULL = backlog); a card is also active once its booking has ended — computed dynamically in the **`work_board` view** (`is_active`, no cron), so future shoots sit in Backlog and surface automatically. `create_work_item` sets `activated_at` (standalone → now, booking-linked → backlog); dragging/▸ a card pulls it onto the board (`activateCard`) or back (`backlogCard`). Cards carry an **assignee** (`assignee_id` → `staff`, `assignCard`) and a **due date** (`due_at`, `setDue`, overdue flag). The board reads the `work_board` view (resolves names + `is_active`); tasks hang off `tasks.work_item_id`. Stage moves on a booking-linked card mirror `production_status` back to the booking (calendar "Progress"). **+ New card** opens the FULL `ui/work-editor/` — there is deliberately no quick-add composer, because a title-only card is one whose type, brief, owner, deadline, checklist and reserved time nobody ever goes back to fill in. **×** removes a card (booking-linked = off board, unflags `needs_production`; standalone = deleted). **Terminal cards age off the board** (§25): `work_board.is_archived` is computed on read from `work_items.done_at` (trigger-maintained, so re-saving a delivered card can't restart the countdown) against `organizations.booking_params.work_archive_days` (default 3); the **History** button renders them back in. The board keeps `allJobs` (everything the server returned) separate from `board` (what is rendered and mutated optimistically by drag-and-drop) — a computed can't be written to mid-drop. A **cog** in the header opens a CDK menu with *Board columns…* (`ui/stage-manager/`) and *Types of work & board…* (`ui/work-settings/`) — new work-module settings belong in the latter, not as another header button. `BookingAdminService.loadJobs/loadJobOptions/addWorkItem/deleteWorkItem/setStage/activateCard/backlogCard/assignCard/setDue/addTask` |
| `src/app/booking/public/book-page/` | The **client link** page at `/book/:token` — call it that, not "payment link": one token is the client's whole page for the job (details, invoice, card or in-person payment, and the delivered files once paid), so "payment link" made the one thing you send sound like one of several. `generateLink` is idempotent — it returns the booking's existing token rather than minting a new one, so showing the URL on the booking page cannot invalidate a link already sent — job details + deposit/full card payment **or** "Arrange payment in person" (cash/bank, via `accept-inperson`). Loads the booking through the **`get_booking_by_token`** RPC — **anon has no table grants**; token resolution must stay inside a `SECURITY DEFINER` function (RLS can't see a client-side `.eq('token', …)` filter). Also renders the **delivery** from `get_delivery_by_token`, gated off that RPC's `unlocked` flag — **never** off `state()`, since a released or €0 booking unlocks outside the `paid` state |
| `src/app/booking/ui/links-editor/` | Reusable label+URL list editor (`[(links)]`), used by the booking-detail Delivery card. Same recipe as `line-items-editor`: `model.required<T[]>()`, `OnPush`, immutable `update()` writes, one-way `[ngModel]` + explicit `(ngModelChange)` per field. Rejects non-`http(s)` URLs via `isDeliveryUrl()` |
| `src/app/booking/public/payment-success/` | Payment success page at `/pay/success` |
| `src/app/booking/ui/booking-invoice/` | Invoice display component |
| `src/app/booking/ui/invoice-sheet/` | The printable A4 invoice, as a presentational `input.required<InvoiceBundle>()` component. Extracted from the public invoice page so it can also be rendered **offscreen** to produce PDF bytes for emailing. Its `:host` IS the sheet (own background/shadow/padding/font) — a custom element isn't block-level, and rendered standalone it can't inherit text styling from a page it isn't on. Owns the `@media print` and 760px blocks; the page keeps its own narrower ones for the toolbar/paybox |
| `src/app/booking/ui/invoice-send/` | Send-by-email dialog (invoice or reminder). Loads its own data from an invoice id, so every caller stays dumb. Two paths: Gmail one-click when the org has connected Google, else the message is composed into the owner's own mail app (`mailto:`) with the PDF downloaded to attach — `mailto` **cannot** carry an attachment, so the dialog stays open showing that as an explicit remaining step rather than a toast. Renders `<app-invoice-sheet>` in an offscreen `position:fixed; left:-10000px` stage (**not** `display:none` — html2canvas can't capture an element with no layout box) |
| `src/app/booking/ui/recipients-editor/` | Editable address list (`[(emails)]`), same recipe as `links-editor`. The "+ Add all previous" chip re-adds every address the invoice has already reached |
| `src/app/booking/core/services/documents.service.ts` | Documents (§31): the paperwork you GIVE a client (insurance, permits, UAS registration) and — next — the letters they SIGN. **One table for both**; the signing columns stay null on a file. Files live in a **private** Supabase Storage bucket (`documents`, 25 MB, PDF/PNG/JPEG/WebP/HEIC) reached only through short-lived signed URLs. ⚠ **Every storage path is `{org_id}/{document_id}/{filename}` and the leading org id is what the storage policy authorises against** — build paths only through the service's `pathFor`, never by hand. The row is INSERTED before the upload (the other order orphans files nothing points at) and is deleted again if the upload fails. `is_library` marks a reusable org document; `booking_documents` attaches it to jobs as a LINK, so one certificate serves many bookings and detaching from one leaves the rest. `document_types` (§31a) is per-org like `work_types`, and `tracks_expiry` decides whether the form asks for a date |
| `src/app/booking/core/utils/booking-title.util.ts` | `suggestBookingTitle({work, location, client})` — the booking form's self-writing title. Rule: **what, and which one** — `"{work} at {location}"` when there is a location (it is what distinguishes jobs for the same client), else `"{work} for {client}"`. The WORK comes from the **line item**, never `bookings.service_id` (the form always saves that as null — the service is picked per charge); a `— 2 hours` tail is stripped. Returns `''` for charges that say nothing ("Custom charge", a bare amount) rather than guessing. **No date or time**, deliberately. The form keeps it in sync while `titleTouched` is false and stops for good once the owner types; edit/clone set `titleTouched` so a saved title is never rewritten |
| `src/app/booking/core/utils/template.util.ts` | `renderTemplate` — one-pass `{placeholder}` substitution whose regex is **derived from the value map**, so there is no second key list to drift. `invoice-footer.util.ts` (which kept its keys in three places) and `invoice-email.util.ts` both build on it |
| `src/app/booking/core/utils/invoice-email.util.ts` | Email template keys, shipped defaults for invoice + reminder, the renderer, and `buildMailto` (comma-separated per RFC 6068; truncates at a paragraph boundary past ~1900 chars and tells the caller, because Outlook drops longer mailto URLs) |
| `documentation/MULTI_TENANT_READINESS.md` | The 2026-10-12 tenancy audit — what is isolated (verified against the live DB), what is still single-tenant (**Google Calendar**: one env-var credential, so a second org gets no calendar at all, silently — `CALENDAR_ORG_ID` stops it leaking into the owner's), what a new org can set up unaided, and the runbook for giving someone access. **Read this before onboarding a second organization.** Inside one org there are NO permissions: an admin sees and can change everything; the worker scope is a view filter, not a permission |
| `src/app/booking/core/utils/scope-reload.util.ts` | `onScopeChange(auth, reload)` — re-runs a page's fetch when the **organisation or the worker scope** changes, and once as soon as a scope first resolves. **It replaces a page's `ngOnInit` fetch rather than adding to it**, or the page loads twice. `BookingDataService` uses it for the shared `bookings()`/`clients()` caches, so a page that only reads those needs no scope logic; any page holding its OWN fetched state (bookings list, invoices list, work board, dashboard) must use it or it will keep showing the previous worker's rows |
| `src/app/booking/ui/tour/` + `core/tours/tours.ts` | Guided tours, one per module (spotlight + card), `TourHostComponent` mounted once in `platform-shell`, opened by the sidebar's "How … works" or automatically. ⚠ **Two rules when editing `tours.ts`:** target `[data-tour="…"]` attributes, never styling classes (a renamed class makes a step silently point at nothing); and adding a step means **bumping the tour's `version` AND marking the step `since: <that version>`** — that is what reopens the tour as "New in …" showing only what changed, which is the whole reason the tours exist. A step whose target has no bounding box is skipped, so any component a tour points at needs `:host { display: block }`. `dismiss()` (× / Escape) does NOT mark it read; only finishing does |
| `src/app/booking/ui/toast/` | App-wide toasts — `ToastService` (root: `success`/`error`/`info`) + `ToastHostComponent` mounted once in `platform-shell`. For any new admin action, call `toast.success(...)`/`toast.error(...)` rather than `alert()` or adding markup |
| `src/app/booking/ui/confirm/` | App-wide confirmations — `ConfirmService.ask({ title, message, confirmLabel, cancelLabel, danger }): Promise<boolean>` + `ConfirmHostComponent` mounted once in `platform-shell` (renders through `app-modal`). **Use this instead of `window.confirm()`** for any destructive/blocking confirmation so it matches the modal style |
| `src/app/map/core/models/enums.ts` | Shared typed enum constants — `Difficulty`, `Island`, `MapPointType`, `GroupStatus`, `GroupRole`, `UserRole` |
| `src/app/map/core/models/` | All domain types — `Location`, `Provider`, `Group`, `GroupMessage`, `User`, etc. |
| `src/app/map/core/services/seo.service.ts` | `setPage()` and `updateMetaData()` for all SEO tags. Every call writes the whole set: keywords are removed when a page has none, and every page that is not a place or the 30 list gets the default JSON-LD back (`resetJsonLd`), so nothing leaks from the previous page. A place title carries its first `aka` and says "Malta Hidden Gem" only when `hidden` |
| `src/app/map/core/services/analytics.service.ts` | `pageView()` and `event()` wrappers around gtag |
| `src/app/map/core/services/route-builder.service.ts` | Itinerary plan generation logic |
| `src/app/map/core/services/map-bridge.service.ts` | Scoped bridge between persistent shell map and swappable panel children |
| `src/app/map/core/services/groups.service.ts` | Group operations (realtime, mutations, presence). Retired with `FEATURES.GROUPS`; the database refuses its writes |
| `src/app/map/core/services/auth.service.ts` | Supabase auth — Google OAuth + magic link OTP; `userDisplayName()`, `userPhotoURL()`, `userEmail()`, `userId()`. **Effects read `userId()`, never `user()`**: Supabase replaces the user object on every auth event (token refresh, tab focus), and an effect on `user()` re-runs each time (it wiped ticked mates and reloaded Wrapped). It owns the **sign-in return trip** (`returnAfterSignIn`, on `SIGNED_IN`/`INITIAL_SESSION`, only in the tab the link opened, read from the URL as the module loads) and sends a stored invite code to `process_referral`, clearing it only once the server has answered |
| `src/app/map/core/services/user-data.service.ts` | User record, XP/level signals, `isAdmin()`, `groupsUnlocked()`. Saved places: a signed-in change is written to the cache and to `vm_saved_pending` (per account) at once, sent after an 800 ms debounce or as soon as the page is hidden, and the pending copy is cleared only when the database confirms that exact list. `fetchAndApply` prefers a pending list over the database's and sends it, so a reload or closed tab inside the debounce never loses a save. `referralLink` is the explorer's passport link |
| `src/app/map/core/services/interaction-tracking.service.ts` | Per-entity interaction stats via `track_interaction` RPC |
| `src/app/map/core/services/navigation.service.ts` | Back-button and panel navigation helpers |
| `src/app/map/core/utils/panel-resize.util.ts` | Drag-to-resize + minimize/expand logic for map panels |
| `src/app/map/core/utils/location-filter.util.ts` | `matchesFilter()`, `getIslandLabel()`, `difficultyColor()` |
| `src/app/map/core/utils/geo.utils.ts` | `haversineKm()`, `haversineM()` distance helpers |
| `src/app/map/core/utils/route-drawing.ts` | Builds OpenLayers features from `mapPoints[]` |
| `src/app/map/core/utils/location-tracker.ts` | GPS dot + heading cone on the map. **Location is asked for on a tap, never on load**: the watch starts from the locate button, or at once only when the Permissions API says it is already granted; Deals and Near me use the last fix (`bridge.lastGps()`). The compass listeners run only while compass mode is on, and Android's `alpha` is turned into a heading as `360 - alpha` |
| `src/app/map/core/utils/level.utils.ts` | The six levels (name, icon, threshold, perk). **Thresholds mirror `level_for_xp()` in the map database, which is the source of truth**: the server stores the level, the app only reads it and draws the progress bar. A level is XP and nothing else; never add day gates or a "New" state back, they made the app show a level the database and the rankings did not use |
| `src/app/map/core/services/community.service.ts` | Everything explorers post: ratings per place (`ratings` signal, read by the Places list), a place's reviews/photos/visits, the Explorers feed, rankings, `xp_rules` (`rules`), and the writes (`postReview`, `uploadPhoto`, `markVisited`, `toggleLike`, `report`, `deletePost`, admin `adminQueue`/`adminSetHidden`/`adminReviewPhoto`/`adminFeaturePhoto`). **Every write is an RPC**, never a table insert. Photos are shrunk on the device (see *Place photos on Cloudflare R2* below) and sent to the photo server through `PhotoStoreService`; if the RPC then fails the files are removed again, because a file nothing points at is never shown or cleaned up |
| `src/app/map/core/services/photo-store.service.ts` | The one door to the photo server (the `malta-map-photos` Worker): `url(path)` and `request(method, route, body)` as the signed-in person, its refusal codes turned into sentences (`PHOTO_MESSAGES`). Place photos (`CommunityService`) and profile photos (`UserDataService.uploadAvatar`) both go through it; never `fetch` the Worker anywhere else |
| `src/app/map/core/guards/admin.guard.ts` | `adminMatch`: async `canMatch` for `/malta/admin`. It waits for `AuthService.ready` and `UserDataService.whenLoaded()` before reading `isAdmin()`; a synchronous check ran before the account loaded and a bookmarked admin URL fell through to "not found" |
| `src/app/map/core/utils/location-search.util.ts` | `searchLocations()`: the one place search, used by the map search overlay, the Places list and the not-found page. Matches title, area, tags and keywords, forgives one typo from 4 letters and two from 5 (`editsApart`), and returns results ordered by how well they match |
| `src/app/map/features/community/` | `place-community` (the "From explorers" block on a place: visited, photo, rate + review, photos grid, reviews), `photo-viewer`, `post-author` (name + level badge), `post-menu` (report / delete), and the explore-together pieces: `tag-mates` ("Who were you with?", writes nothing: the host sends `selected`/`invite` with the photo through `CommunityService.tagPhoto` AFTER the photo is saved, so a refused tag never loses a photo), `together-sheet` (send each tag's link after posting) and `with-line` ("with Noah and Maria"). Your own posts show their like count and never a Like button |
| `src/app/map/features/together/` | `/malta/together?t=` (not a shell child, Explorers tab): what a tag link shows, worked out per visitor (`role`: answer / claim / join / own / view) from `together_tag(p_token)`. A guest's yes is kept in localStorage (`vm_together_yes`, 1 h) and given after sign-in; an open invite stores the poster's code with `rememberReferral`. Copy and buttons are computed in the component, never branched in the template |
| `src/app/map/core/utils/share.util.ts` | `shareLink({title, text, url})`: the phone's share sheet, or the message and link copied on a computer. Use it for any "send this link" button. `copyText(text)` returns whether the clipboard took it: say "Copied" only then |
| `src/app/map/core/utils/together-card.util.ts` | "Our Malta": the 1080 x 1920 story picture of two explorers and the places they explored together, built from `story-canvas.util.ts` (`heroFade`, `kicker`, `ringedAvatar`, `stampRow`, which the passport picture uses too) |
| `src/app/map/features/explorers/` | `/malta/explorers`: Latest (photos, reviews, new spots and photos of spots) with **Everyone / Your Malta Mates** (`?who=mates`, `community_feed(..., p_mates)`; a guest is asked to sign in) and Rankings (this month / all time), headed by **Best Malta Mates** (`top_duos`, the five pairs who explored the most places together in that period) |
| `src/app/map/features/me/` | `/malta/me`: your level and XP, counts, saved places, the spots you found, **Malta Mates** (who added you, with Add back / Not now; whom you wait for; your mates), notifications and account (the two email switches: new spots = `receive_updates`, a mate tags me = `email_tags`), and a link to your Malta Passport; for a guest, what joining gives them |
| `src/app/map/features/passport/` | `/malta/passport` (not a shell child): one explorer's **Malta Passport**, read through `explorer_passport(p_user, p_code)`. `?u=CODE` (a shared link, which also stores the code as the visitor's referral via `rememberReferral`) or `?id=UUID` (names on posts, ranking rows); neither = your own, or the pitch for a guest. Your own has **Share**, which draws the story picture on the device (`core/utils/passport-card.util.ts`, 1080 x 1920 canvas, images loaded with `crossOrigin` so R2 photos need the Worker's `access-control-allow-origin: *`) and hands it to `navigator.share`, falling back to download + copied link. ⚠ `explorer_passport` is anon-readable, so it returns only what is public elsewhere and a visit's date as its MONTH: an exact time beside "on the spot" says where someone was, and when. Never add email, saved places or exact visit times to it. It also carries `places_found`, `mate_status` (for the viewer), `mate_count` and `top_mates` (eight, oldest friendship first): the **Top 8** and the mate button (Add / Add back / Remove with a second tap; a guest's add is done after sign-in) |
| `src/app/map/features/wrapped/` | `/malta/wrapped` (not a shell child, under the Me tab): **Your Malta Wrapped**, the signed-in explorer's year from `my_wrapped(p_year)` (their own `user_interaction_stats` rows for the year, stamps, approved photos, XP, and `explorers`/`fewer` counts for "more of Malta than X% of explorers", shown only from 30% and with 20+ explorers). `core/utils/wrapped.util.ts` sums it up and picks the **explorer type** from the tags of the places opened, weighed against how common each tag is on the map (so the many viewpoints do not make everyone a Cliff Chaser). Share draws the story picture (`wrapped-card.util.ts`, helpers shared with the passport in `story-canvas.util.ts`); the link is `/malta/wrapped/?u=CODE`, an invitation. `WRAPPED_YEAR` and `WRAPPED_UNTIL` (1 Feb) say which year and how long the Me tile shows |
| `src/app/map/ui/quest-card/` | **This week in Malta**: the week's quest from `current_quest()` (`weekly_quests`, one row per Monday, Malta time), its places and the reward or "Done". On Explorers (Latest) and your own passport; the place bar says "Quest photo · +N XP" on its places ("Together quest · +N XP" in a together week, where the tag picker says so too). Empty in a week without a row |
| `src/app/map/features/spots/` | **Spots** explorers add: `add-spot/` (`/malta/add-spot`: photo first, the pin from the photo's GPS, a tap on the map, `?lat=&lon=` from the tap card, or where you are; warns when the pin lands on a spot already there, `?different=<id>` skips that question) and `spot-page/` (`/malta/spot?id=`: photos credited, **Recommend** (the like, on spots), comments, the nearest place, Google Maps pin, and "Been here too? Add your photo" which posts a `spot_photos` row on the SAME spot). `?do=recommend` / `?do=comment` (from the tap card) are acted on once and dropped from the address; a photo picked on the tap card travels as `bridge.spotPhotoDraft` (fresh for 60 s) |
| `src/app/map/core/utils/spots.util.ts` | `spotAt(lat, lon, spots, withinM = SAME_SPOT_M)`: the spot a point is on (80 m), skipping other people's waiting spots. The one definition of "same spot" for the tap card and the add-spot form; the admin flag uses its own wider 150 m in SQL on purpose (a person decides there) |
| `src/app/map/core/utils/nearby.util.ts` | `closestPlaces` (same island only: across the water is a ferry, not a hop), `placeAt` (a point "at" a place within 300 m), `formatKm`, and the distances for nearby pins, framing and "Make a half day of it" |
| `src/app/map/core/utils/photo-pins.ts` | Round photo pins that never cover a route or a place pin and keep clear of each other (checked in screen pixels after every move). Used for a place's neighbours and for spots; a waiting spot is dashed with a clock |
| `src/app/map/core/utils/photo-gps.util.ts` | A JPEG's EXIF GPS, read on the device before re-encoding drops it, so a spot can be pinned where its photo was shot |
| `src/app/map/core/services/tips.service.ts` + `ui/tip-bubble/` | Hints that invite people to take part (`save-place`, `onsite-photo`, `rate-after-visit`, `map-add-spot`, `spot-comment`): a page calls `offer(id)` at its moment and shows the bubble while `current()` is that id. At most one per visit, each once ever, never over a sign-in prompt |
| `src/app/map/ui/explorer-faces/` | Real explorers' faces on sign-in prompts (from the all-time rankings, `CommunityService.loadFaces`), the compass mark while they load. Never the creator's photo there |
| `src/app/map/features/trip/` | `/malta/trip` (shell child): a shared list (`?p=slug,slug&by=CODE`, built by `tripLink` in `core/utils/passport.util.ts`, parsed by `parseTrip`, which drops unknown slugs). Titled with the sharer's first name (looked up by code), **Save all** through `UserDataService.saveLocations` (one write, no XP). `by` is an invite code, stored for a guest like the passport's |
| `src/app/map/core/utils/referral.util.ts` | `rememberReferral(code)` / `peekReferral()` / `clearReferral()`: the invite code a visitor arrived with, in **localStorage** for 7 days. Not sessionStorage: the magic link opens a new tab, which does not share it, and that lost every referral by email sign-in. Read with peek and cleared only after the RPC answers, so a failed first sign-in keeps it |
| `src/app/map/core/utils/local-store.util.ts` | `readLocal` / `writeLocal`: localStorage that never throws (blocked storage in some in-app browsers stopped the welcome popup and the install card). Use it in any always-mounted component |
| `src/app/map/ui/place-row/` | One place in a list (thumbnail, name, badges, an `ng-content` slot on the right), used by Saved and shared lists |
| `src/app/map/features/map/map-search/` | The search overlay on the map (the filter bar's Search button) |
| `src/app/map/layout/tab-bar/` | The map's one navigation: Map, Places, Top 30, Explorers, Me. `[fixed]="true"` pins it on pages that scroll; inside the map layout it sits in the flow where the footer was. The Me tab shows your avatar and the unread notification count |
| `src/app/map/layout/xp-toast/` | The XP pill after an award and the level-up card. Fed by `UserDataService.applyXpResult()` with what the server returned, never with a number the app worked out |
| `src/app/map/pages/admin/community-moderation/` | The admin Community tab (default tab): everything **waiting for approval** first (place photos: Approve, Approve + gallery, Not approved with an optional note; new spots: a name field and a Google Maps check; photos of a spot), then reported and hidden posts: Hide / Show again / Delete, and Add to / Remove from gallery on approved photos. A waiting spot within 150 m of one on the map (`near_spot`) or 100 m of a place (`at_place`) is flagged, and "Not approved" on it starts a note sending its author to the right page. Three reports hide a post on their own; only a person brings it back |
| `src/app/map/pages/not-found/` | Unknown URLs and unknown place slugs. Keeps the address as typed and offers the closest place from `searchLocations` |
| `src/app/map/ui/icon/` | The map's line-icon set (`IconName`). Use it for every icon; never an emoji or a typed symbol |
| `src/app/map/ui/star-rating/` | Stars for display (`[value]`) or picking (`[editable]="true"`, `(picked)`) |
| `src/app/map/core/utils/provider.utils.ts` | `resolveProviderColor()`, `getProviderCategoryLabel()` |
| `src/app/map/core/config/supabase.config.ts` | Supabase client singleton (staging); swapped at build time for production config |
| `src/app/map/core/models/timestamp.ts` | Drop-in `Timestamp` wrapper used throughout groups feature |
| `src/app/map/features/map/shell/` | Persistent shell that owns `<app-map>` across all `/malta/*` panel routes |
| `src/app/map/features/map/explore/` | Main map page |
| `src/app/map/features/map/deals/` | Exclusive Deals map page |
| `src/app/map/features/map/list/` | Browse Locations map page |
| `src/app/map/features/locations/location-page/` | Location detail route — SEO, back navigation |
| `src/app/map/features/locations/location-detail/` | Location detail panel content. **The bar under the thumb (`.dock`, sticky at the bottom of the panel) leads with "Been here?" and keeps Google Maps beside it, always visible**: contributions (a photo, which counts as a verified visit once approved, a rating, a visit) matter more to the map than sending people out to Google, but Google Maps is never hidden or gated. "Been here?" opens an action sheet (add your photo / rate it / mark visited, each with its XP from `xp_rules`) that hands over to `place-community`. Google Maps opens a plain `<a>` to a PIN (`googleMapsPinUrl` in `core/utils/geo.utils.ts`), open to everyone; when a place also has a car park or kayak start it asks which one in a sheet first. Never a directions link: a route starts wherever the visitor is, which for someone planning from abroad is a route across Europe, and the mode belongs to them in Google Maps. Never behind sign-in, a countdown or an ad card (the old 10 s guest interstitial was removed on purpose, 2026-12-27). Save, share and the 30 Places badge sit in a row ABOVE the photos: anything laid over the carousel ends up under its active slide. The carousel shows the place's own photos, then the photos an admin picked for its gallery, each credited "Photo by <name>" (`app-image-gallery [credits]`). Under the description, **Found by** (`place_community.found_by`) |
| `src/app/map/features/providers/provider-page/` | Provider detail route — SEO, Book Now, back navigation |
| `src/app/map/features/providers/provider-detail/` | Provider detail panel content |
| `src/app/map/features/groups/groups-list/` | Old groups list + create form at `/malta/groups` (retired, route off) |
| `src/app/map/features/groups/group-detail/` | Group detail + member list + chat at `/malta/groups/:id` (retired, route off) |
| `src/app/map/features/groups/group-card/` | Single group card for the groups list |
| `src/app/map/ui/member-avatars/` | Overlapping avatar bubbles with `+N` overflow (Groups, and the explorer faces on sign-in prompts) |
| `src/app/map/features/saved-places/` | Saved locations panel |
| `src/app/map/features/route-builder/` | Route builder (feature-flagged: ROUTE_BUILDER) |
| `src/app/map/pages/admin/` | Admin panel: Community (moderation) and Notify; Groups, Users and Reports appear only while `FEATURES.GROUPS` is on. Noindex (`setPage('admin')`) |
| `src/app/map/pages/top-places/` | "30 Places to Visit in Malta" editorial. Signed in, it shows how many of the 30 you have been to (from `CommunityService.myVisits`) and ticks those cards; a guest gets a sign-in prompt in the same place. The list lives in `top-places.data.ts` as `{num, name, id}` only; everything else (photo, area, island, difficulty, slug) is resolved from `locations.json`, so never copy location data into it. `name` is the series name from the reels and deliberately omits the island (the card shows the area). Cards use the `card` image. `TopPlacesState` (root) keeps the filter and the last opened card so "Back to list" lands where the visitor left. **One page per year** (route `data.year`): `TOP_PLACES_2026` (the series as filmed; #15 is id 71, the Rock Passage, fixed 31 Dec 2026) and `TOP_PLACES_2027` (**revealed one by one**: a place is added only on the day John names it, with its number, so it starts empty; every number not out yet renders as a locked card via `topPlaceSlots`/`TOP_PLACES_SIZE`, the passport counts out of 30, search tops up from 2026, the share image draws a `null` pick as a locked tile. Never write an unrevealed place anywhere in the repository: it is public), joined in `TOP_PLACES`. **Which list is current lives in `top-places.year.ts`** (`CURRENT_TOP_YEAR`, `TOP_PLACES_PATH`): the tab bar, landing page, place badge (`topPlaceNumber`), passport count and card, search suggestions, not-found and the old `#/trend` link all read it. An older year keeps its URL working forever (automations link it), is `noindex` (`TREND_SEO[year].noindex`), out of the sitemap, and shows a banner and footer to the current list. Wrapped counts the list of the year it looks back on (`TOP_PLACES[WRAPPED_YEAR]`). A new year = its list in the data file, a route in `map.routes.ts`, an entry in `TREND_SEO`, a line in `prerender-routes.txt` and the sitemap generator, `isTopPlacesKey`, the hero photo modifier, `node scripts/gen-og-top-places.js <year>`, then flip `CURRENT_TOP_YEAR`. Share images: `assets/og-30-places-<year>.jpg` |
| `src/app/map/ui/panel-shell/` | Reusable panel wrapper (header, drag handle, scrollable body) |
| `src/app/map/ui/share-button/` | Copy-to-clipboard share button with `(shared)` output; `[round]` for the 40px icon button |
| `src/app/map/ui/action-sheet/` | A sheet that slides up with a title, the caller's own items and Cancel (tap outside / Escape close it). Used by the place page's bar |
| `src/app/map/ui/on-top/` | `[appOnTop]` moves its element to `document.body` while it lives. **Every full-screen overlay inside the map panel needs it** (action sheet, post menu, photo viewer): the panel is its own stacking layer (z-index 300) under the tab bar (400), so a fixed overlay inside it opens with its bottom, Cancel included, under the tab bar whatever its own z-index |
| `src/app/map/ui/sign-in-form/` | Shared sign-in form used by auth modal + welcome popup |
| `src/app/map/ui/user-avatar/` | User avatar with level border animation |
| `src/app/map/features/map/map/` | OpenLayers map component |
| `src/assets/locations.json` | All 69 location records |
| `src/assets/providers.json` | All provider/deal records |
| `supabase/schema.sql` | Full PostgreSQL schema for the MAP database (gaivtfmxcngjndadaelz): tables, RLS, triggers, RPCs, the end state a fresh database is built from. **Changes to the live database go in a dated, idempotent file in `supabase/map-migrations/`** and the same end state goes into `schema.sql`. **Never re-run the whole `schema.sql` on the live database**: its seed section resets `location_aggregate_stats` to the baseline numbers |
| `supabase/map-places.sql` | Generated by `scripts/generate-places-sql.js` (part of `prebuild`) from `locations.json`: the `places` table every review, photo and visit must point at. Apply it after adding a location, or posts on the new place are refused |

---

## Navigation & Routing

**The map's navigation is the tab bar** (`layout/tab-bar/`): Map (`/malta`), Places (`/malta/list`), Top 30 (the current list, `TOP_PLACES_PATH`, `/malta/30-places-2027`), Explorers (`/malta/explorers`), Me (`/malta/me`). The tab a URL belongs to is decided in one function (`tabFor`): everything that opens on the map (places, deals, events, providers, shared lists) belongs to Map; passports and tag links (`/malta/together`) belong to Explorers; saved places, notifications, admin and the Wrapped belong to Me. There is no footer and no "Explore" pop-up menu any more; a new map page either belongs to one of the five tabs or does not need navigation. `/malta/leaderboard` redirects to `/malta/explorers`. `**` and unknown place slugs render `NotFoundComponent` in place (the URL stays as typed). `/malta/admin` is guarded by `adminMatch` (async, waits for the account).

Routes are split by module: `src/app/map/map.routes.ts` owns all map routes; `src/app/booking/booking.routes.ts` owns all booking routes. `src/app/app.routes.ts` combines them. All map-adjacent pages use `/malta/*`.

**Booking module is organized by feature, not by file type** (aliases: `@booking/core/*`, `@booking/auth/*`, `@booking/platform/*`, `@booking/public/*`, `@booking/ui/*`):
- `core/` — infra split into `db/` (Supabase client + `schema.sql`), `services/`, `interfaces/`, `guards/`. Never dump everything flat in `core/`.
- `auth/` — the `/bookings/login` page (signed-out).
- `platform/` — everything behind the auth gate: `platform-shell/` (sidebar + outlet) wrapping `bookings/`, `clients/`, `services/`, `staff/`, `invoices/`, `settings/`.
- `public/` — customer-facing pages not behind login (`book-page`, `payment-success`).
- `ui/` — shared dumb components (`booking-invoice`, `toast`).

**Self-serve booking (Calendly-style, in progress).** Goal: public clients book themselves, sign in (as non-admin `client`, linked to a `clients` row via `clients.user_id`), pick a fixed-duration slot (1–4h, prices in `admin_settings.pricing`), then either pay online (deposit **or** full → auto-confirms + pushed to Google Calendar) or request cash (status `pending` → admin approves, then marks paid). Key invariants:
- **Concurrency is enforced in the DB, never in app code.** A booking is one or more `booking_slots` (time blocks); the `booking_slots_no_overlap` exclusion constraint (`btree_gist`, worker-partitioned) makes overlapping blocking slots impossible — a losing concurrent insert fails with SQLSTATE `23P01`, which the `create_booking`/`update_booking` RPCs propagate; catch it and tell the user "slot just taken." (The old `bookings_no_overlap` on the booking row was dropped in favour of the per-slot constraint; each slot's `blocking` flag is set by the `slot_set_blocking()` trigger from the booking's status.) Booking statuses: `hold` (card checkout, `hold_expires_at` ~15 min) and confirmed (`booked`/`in_progress`/`done`) block the slot; `draft`, `cancelled`, `expired` never do. **`pending` blocks the slot ONLY for admin-created tentative bookings** (`created_by='admin'` — the admin picked that time, so it's held until they confirm/decline); self-serve **client** cash-requests (`created_by='client'`) stay non-blocking (many may request the same slot, first approved wins). This is enforced in `slot_set_blocking()` / `bookings_sync_slot_blocking()`. Admin bookings are created **tentative (`pending`) by default** — the form's "This booking is already confirmed" checkbox (default OFF) is what creates them `booked`; a tentative booking is confirmed by the admin (Confirm in the "To confirm" list → `approve-cash-booking`) or automatically when the client pays by card.
- **Availability for the public calendar** comes from `get_busy_ranges(start,end)` (SECURITY DEFINER, returns time ranges only — no titles/clients) plus a final live Google FreeBusy check at commit. Never expose booking details to anon.
- **Google Calendar is TWO LEVELS (§28).** A **worker's own** calendar (`staff_google_accounts`, per-worker OAuth, refresh token in Vault) is their real diary: it is the **only** calendar ever read for their availability, and it receives their jobs. The **organisation's shared** calendar (`organizations.calendar_mirror` + `calendar_id`, on the org's Google account) is an optional overview of everyone, each worker in their own `staff.calendar_color_id`, and is **WRITE-ONLY**. ⚠ **Never read the shared calendar for availability** — it holds every worker's jobs, so two workers shooting at once look like an overlap; reading it would mark the whole company busy whenever one person was. Resolution lives in `_shared/google-targets.ts` (`bookingCalendars` / `availabilityCalendar`), both of which branch on `organizations.calendar_mode` (§38): in `org` mode the business calendar both receives the jobs and is what gets read for availability, and a worker's own connection is ignored for work here; every function in `_shared/google-calendar.ts` takes an **optional** `CalendarTarget` that falls back to the legacy env credential, which is how this shipped without touching the one calendar already in production. The legacy single token (`GOOGLE_OAUTH_REFRESH_TOKEN` + `GOOGLE_CALENDAR_ID`, gated to `CALENDAR_ORG_ID`) remains the fallback for a worker with no connected calendar. Mirroring defaults **off** — the owner's org's connected account's primary calendar IS the legacy calendar, so mirroring everyone would double every event. Deleting must clear BOTH ids (`booking_slots.google_event_id` and `org_event_id`): a delete aimed at the wrong calendar returns 404, which is treated as success, and would orphan the real event. The Google OAuth consent screen must be **published to production** or refresh tokens expire after 7 days.
- **Email identity is PER WORKER (§37), unless the business says otherwise (§38).** The per-worker branch of `invoice_sender_status` is gated on `organizations.email_mode = 'person'`; in `org` mode every invoice leaves from the organisation's address whoever did the job. An invoice is sent from the Google account of **the worker on that invoice** (`invoices.staff_id`), falling back to the organisation's. It is the same connection that gives them their calendar, so connecting once under **Staff** gives a person both halves of their identity in the business: their own diary, and their own mailbox. ⚠ **Never work the precedence out in a second place** — `invoice_sender_status` decides, `_shared/google-senders.ts` only turns that answer into a token, and the send dialog displays the same function's answer so it cannot promise a sender the message will not use. A refreshed access token is cached back onto the row it came from (`TokenSource` in `_shared/google-oauth.ts`); writing a worker's token onto the organisation's row would hand the whole company one person's mailbox on the next send. Set **Settings → Email → Copy everything to** so the business keeps a complete record once each person sends under their own name.
- ⚠ **Google event ids are DERIVED from the owning row** (`stableEventId('jm', slotId)`, `'mm'` for the org mirror), never left to Google. Two things sync a paid booking seconds apart — the Stripe webhook and the client's success page, both via `recordSucceededIntent` — and with Google-generated ids each created its own event, leaving an orphan the database knew nothing about (live on BK-2026-150). A repeat create now returns 409, which `createCalendarEvent` treats as success. **Never create an event without an `eventId`**, and never "fix" a duplicate by adding a check-then-create guard: that is the race, not the cure. `updateCalendarEvent` returns `false` when the event is gone (404/410) so the caller recreates rather than throwing. **Calendar event lifecycle is centralized** in `supabase/functions/_shared/booking-event.ts` → `ensureBookingEvent(service, bookingId)`: creates/updates **one Google Calendar event per `booking_slots` block** (so a split day shows separate events, each titled `… (i/N)`; event ids stored on `booking_slots.google_event_id`, the first mirrored to `bookings.google_event_id` for back-compat) or PATCHes their descriptions from current DB state; `cancel-booking` deletes every block's event. The description is a live overview (Client/Service/Total/**Payment**/**Progress**). It's invoked server-side on card payment (`stripe-webhook`), cash approval (`approve-cash-booking`), in-person requests (`accept-inperson` marks the booking `pending` for admin confirmation — it does NOT push the event itself; the admin's confirm does), and via the admin-only `sync-booking-event` function which the frontend calls after recording cash, editing the amount (`BookingDataService`), or moving a production stage (`BookingAdminService.setStage`). **When anything changes a booking's payment or progress, route the calendar update through `ensureBookingEvent` — never build event descriptions ad hoc.** Cancellation deletes the event via `cancel-booking` → `deleteCalendarEvent` (only clears `google_event_id` once the delete confirms, so failures don't orphan events).
- **Schema changes** go in `supabase/migrations/` (timestamped, idempotent), applied to the live jm-bookings DB. `ALTER TYPE ... ADD VALUE` must be committed before the new label is used (run enum step separately).
- **Stripe Connect (per-org payouts).** Each org connects its own **Standard** account in Settings → Payments; charges are **direct charges** on the connected account (optional fee `organizations.application_fee_bps`), routed via `supabase/functions/_shared/stripe.ts` (`resolveOrgStripe` + `chargeRouting`) — used by `start-card-booking`, `create-payment-intent`, `cancel-booking`. ⚠ **`stripe_account_id IS NULL` is NOT a platform-account fallback any more.** It was, and that meant a second org without Stripe took its clients' card money **into the platform owner's account** with no error. The fallback now requires `organizations.platform_charges_allowed`, which **defaults to false** and is `service_role`-write-only (deliberately absent from the §14 column grant). `chargeRouting` throws `payment_setup_incomplete`, which the money functions return as a **400** (`isSetupError`) and the public page renders as a sentence, not a code. Never reintroduce an unconditional fallback, and never infer the permitted org from "no Stripe account" or "the oldest org". See `documentation/MULTI_TENANT_READINESS.md`. **Never route a Stripe charge/refund without going through `_shared/stripe.ts`.** The platform secret key stays in the Edge Function env; the DB stores only the connected account id + onboarding flags, and those `stripe_*`/fee columns are **service-role-write-only** (column-level GRANT in `bookings-schema.sql` §14a) so org admins can't redirect payouts. Onboarding flow: `connect-stripe-start`/`connect-stripe-status`, which take an `orgId` (owner/admin only) **or** a `staffId` (that worker, or an admin on their behalf — `_shared/authz.ts` `actorForStaff`, which derives the org from the WORKER and never reads it from the request). Since §38 a charge may be routed to a WORKER's account, so resolve it with `resolvePayee`/`payee_for`, never `resolveOrgStripe` alone.

**Future direction — multi-tenant.** The booking system is planned to become a multi-tenant SaaS platform (companies → services → workers, isolated per org). See **`documentation/MULTI_TENANT_ROADMAP.md`**. Until then, follow its **Forward-Compatibility Principles (F1–F10)** for ALL booking work so the migration stays additive — most importantly: carry `org_id` (+`staff_id`/`service_id`) on new booking-domain rows; never add new global `admin_settings` config singletons (key config per org/staff/service); keep availability DB-driven; keep double-booking prevention in the DB `EXCLUDE` constraint (partition by worker); scope new RPCs/Edge Functions by org even if defaulted; no hardcoded identities (owner email, keys, BASE_URL).

Panel navigation must be route-based:
- Opening a location → `/malta/locations/:slug` (use `location.slug` from JSON — never compute with `toLocationSlug`)
- Opening a provider → `/malta/providers/:id`
- Closing top-level panel → `router.navigate(['/malta'])`
- Closing sub-panel (e.g. provider within deals) → clear state, stay on same route

Old `?locationId=X` and `?title=X` query-param URLs are still handled by `MapExploreComponent` which redirects them to the canonical slug URL (`replaceUrl: true`).

---

## Data

### Location fields (`src/assets/locations.json`)

| Field | Type | Notes |
|---|---|---|
| `id` | `number` | Unique; supports legacy `?locationId=X` redirects |
| `title` | `string` | Display name — changing this does NOT change the URL |
| `slug` | `string` | URL segment used in `/malta/locations/:slug` — explicit, never computed at runtime |
| `description` | `string` | HTML allowed — rendered with `[innerHTML]` |
| `img` | `string` | Cover image path — preloaded by map on startup |
| `thumb` / `card` | `string?` | Generated by `convert-to-webp.js`: 120×120 pin thumb, 600×750 portrait card for photo lists. Never set by hand |
| `images` | `string[]?` | Extra gallery photos — preloaded when location is selected |
| `lat` / `lon` | `number` | Map pin position |
| `difficulty` | `'easy' \| 'moderate' \| 'hard'` | Shown as badge; used in route builder |
| `rating` | `number?` | 0–5, shown in card and panel |
| `tags` | `string[]` | Drive filter chips and route builder scoring — see tags below |
| `hidden` | `boolean?` | Shows "hidden gem" badge |
| `locality` | `string?` | Used to group pins into locality clusters on the map |
| `showLabel` | `boolean?` | Renders a name pill above the map pin |
| `clusterPriority` | `boolean?` | This location's image is used as the cluster representative |
| `mapPoints` | `MapPoint[]?` | Route waypoints drawn on the map when location is open |
| `keywords` | `string?` | Injected into `<meta name="keywords">` by `seo.service.ts` |
| `aka` | `string[]?` | Other names people search for ("Wied Babu" for Babu Valley): the first goes in the page title (`Babu Valley (Wied Babu)`), all in keywords, the JSON-LD `alternateName` and the map's search, and the place page says "Also called …". Add one when Search Console shows a page ranking for a name its title lacks |
| `url` | `string?` | External reference URL |

**Tags used in filter matching:** `beach`, `bay`, `cave`, `sea-cave`, `historical`, `religious`, `fortress`, `fortification`, `cultural`, `hidden`, `easy`, `hard`, `gozo`, `comino`

### Provider fields (`src/assets/providers.json`)

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Used in `?provider=X` query param |
| `name` / `tagline` / `emoji` | `string` | Display fields |
| `category` | `string` | Used for category badge label |
| `description` | `string?` | Shown in provider detail panel |
| `coverImage` | `string \| null?` | Hero image |
| `images` | `string[]?` | Gallery in provider detail |
| `highlights` | `string[]?` | Bullet list of key selling points |
| `discount` | `ProviderDiscount?` | `{ label, coupon, instructions }` — renders discount box |
| `website` / `instagram` / `phone` | `string?` | Contact links |
| `lat` / `lon` | `number?` | Required for map pin (`showOnMap: true`) |
| `showOnMap` | `boolean?` | Whether a pin appears on the deals map |
| `mapLabel` | `string?` | Text on the map pin pill (defaults to `'Deal'`) |
| `nearLocationIds` | `number[]?` | Location IDs this provider is shown alongside in the location panel |
| `experiences` | `Experience[]?` | What the provider lets you *do* — promoted as map pins (see below) |

### Experiences (provider promo on the map)

The map promotes **experiences** (wakeboarding, a buggy safari, a dive), not provider self-pins. Model: `Provider → experiences[] → spots[]`. One provider has many experiences; one experience can appear at several map spots; deals resolve per experience and fall back to the provider's. Experience pins live **in the cluster layer** alongside location pins (same source) and use the same latitude-based per-feature `zIndex`, so they interleave with location/cluster pins by position rather than always sitting on top. (The provider/group pin layer is separate and still used by Groups.) Detail at `/malta/experiences/:id` ("Offered by" links back to the provider page). All gated by `FEATURES.PROMOTIONS`. **Full schema + how to add one (incl. flipping a pin from icon → photo): `documentation/EXPERIENCES.md`.** Key code: `core/utils/experience.utils.ts`, `core/models/provider.model.ts` (`Experience`/`ExperienceSpot`), `features/experiences/*`, `ui/deal-box/` (shared coupon box).

### Events ("What's On") — `/malta/events`

Malta events (parties, pool days, concerts) from the GetYourTickets **affiliate** listing. Shell panel page like Deals: period + category filters, `EventCardComponent` cards with **Get Tickets** linking to the **affiliate URL** (every link carries the code — always use `eventBookUrl()`). Data in `src/assets/events.json` (`{ events: MaltaEvent[] }`); one entry per event with a `dates[]` array (recurring events keep every occurrence). Map shows **one pin per venue** in the shared cluster layer — a **photo circle** (the next event's poster) with a 🎟️ badge, ticket-disc fallback while decoding; tapping it opens the events page filtered to that venue (`?venue=`), via `bridge.eventVenuePins` / `eventVenueSelected$`. Past events drop out automatically (`upcomingEvents()`). Key code: `core/models/event.model.ts`, `core/utils/event.utils.ts`, `features/events/*`. **Never scrape GetYourTickets directly** (their robots.txt disallows it). **Refresh pipeline** (user saves the Malta page HTML, then): `node scripts/parse-gyt-events.js <file>` → `node scripts/download-event-images.js` (pulls posters local — their CDN has no CORS, so canvas pins need local images) → `node scripts/convert-to-webp.js` (compresses + rewrites refs). Gated by `FEATURES.PROMOTIONS`.

---

### Community & XP (map): `features/community`, `/malta/explorers`, `/malta/me`

Explorers mark places visited, post photos, rate and review, like and report. **The server owns all of it:** every write is a `SECURITY DEFINER` RPC (`mark_visited`, `add_place_photo`, `post_review`, `toggle_like`, `report_post`, `delete_post`, admin `admin_set_hidden`) and every XP point goes through `_grant_xp(uid, action, ref)`, which reads the **`xp_rules`** table (amount, once per place, per-place cap, daily cap). The levels sheet lists `xp_rules`, so the app can never promise an amount the database does not pay. Clients may award only rules marked `client_awardable` (via `award_xp`), and never the community ones. On-site check-in: `mark_visited` takes the phone's coordinates and pays the `place_visited_onsite` bonus within 400 m of the spot. Three reports hide a post (`hidden`) until an admin shows it again; deleting a post takes back the XP it earned (`moderation` entries). **Write holes closed:** `users` has column-level INSERT/UPDATE grants only (`display_name, photo_url, saved_locations, receive_updates`, + `phone` and `email_tags` on update) and `xp_events` is not client-writable; **a new column the app writes to `users` must be added to that GRANT**, or the whole statement fails with `42501` (which is why the fallback upsert in `UserDataService` uses `ignoreDuplicates`). Two CHECKs guard what others see (`2026-12-30-audit-fixes.sql`): `users_display_name_len` (60 characters at most) and `users_photo_url_host` (a profile photo is NULL, a Google picture `*.googleusercontent.com`, or our photo server `malta-map-photos.johnfabiomb.workers.dev`): an address anywhere else would load in every visitor's browser unmoderated. `handle_new_user` clears any other photo and trims the name at sign-up. `track_interaction` refuses slugs that are not places, and `award_xp` has no group actions any more. Migration: `supabase/map-migrations/2026-12-27-community-and-levels.sql`, then `supabase/map-places.sql`.

**Malta Passport and invitations** (`2026-12-29-malta-passport.sql`): every passport link (`passportLink(code)`, `/malta/passport/?u=CODE`) and shared list (`&by=CODE`) carries the explorer's `users.referral_code`, so they are all invitations: a guest who opens one has the code stored (`rememberReferral`), and `AuthService` sends it to `process_referral` on their first sign-in (120 XP to the inviter, 30 to them, accounts under 7 days old only). The 30 Places page reads `CommunityService.myVisits` for its "You've been to X of 30" band and the ticks on its cards.

**This week in Malta** (`2026-12-29-weekly-quests.sql`): `weekly_quests` holds the plan, one row per week (Monday, Malta time): a title, a line and 2 to 8 place slugs, seeded to 27 Sep 2027 with winter themes until April (walks, caves on foot, sunsets, forts, Gozo; no "swim here" until May, as the season rule for the brand says) and summer ones after. A photo posted during a quest's week at one of its places pays `quest_completed` (+50, once per week, ref = the week's Monday) when it is approved, by the trigger `trg_place_photos_quest` (so an admin approving, or an admin's own photo approved at once, both count), with a notification. **The plan needs new rows from October 2027**; a week without a row shows no quest card. A week with `together` set is a **together quest** (see the together loop below): a solo photo does not pay it. The migration refuses slugs the map does not know.

**The map creator is a Legend** (`2026-12-29-creator-is-legend.sql`): the stored level follows XP for everyone except `role = 'admin'`, which is always 6, so the passport, posts and rankings match the creator's own Me page. The creator's account holds a verified stamp for every place (set by hand 29 Dec 2026, no XP).

**A photo waits for an admin** (`place_photos.approved_at` NULL; `2026-12-29-approved-photo-is-a-visit.sql`). Only its author (marked Waiting) and admins see it, and it pays nothing yet. `admin_review_photo(id, approve, note, feature)` approves it: public, the place becomes a **verified visit** (`place_visits.verified`, which `unmark_visited` never deletes), and it pays `photo_posted` + `place_visited` + `place_visit_verified` through `_grant_xp` (what was paid is kept in `xp_paid`, so deleting the post takes back exactly that). Not approving deletes the row and the app removes the R2 files. An admin's own photo is approved at once. Admins are notified of each new photo, the author of the decision. **The gallery pick**: an admin can put an approved photo in the place's own carousel (`featured_at`, `admin_feature_photo`, +50 `photo_featured` once per photo); `place_community.featured` lists them for the carousel, credited to their author.

**Spots** (`2026-12-29-explorer-spots.sql`): somewhere in Malta that is not a map place, pinned by the explorer who found it with their photo (`spots`, same R2 Worker and proof as place photos). It waits for an admin like a photo (`admin_review_spot`, +60 `spot_added`), then is public, credited, likeable (shown as **Recommend**) and commentable (`spot_comments`). **Anyone else who has been there adds their photo to the same spot** (`spot_photos`, `add_spot_photo`, `admin_review_spot_photo`, +20 `spot_photo_added` once per spot, never on your own), which is what the duplicate checks steer people towards: the tap card and the add-spot form (`spotAt`, 80 m) and the admin queue (`near_spot` 150 m, `at_place` 100 m). A spot's author cannot delete it while others' photos are on it (`others_photos`); an admin can, and `delete_post` returns every file (`paths`) for the app to remove from R2. `photo_in_use(path)` covers place photos, spots and spot photos: the Worker asks it before deleting any file.

**Malta Mates and Found by** (`2026-12-29-malta-mates.sql`, after the spots migration): `mates` holds one row per direction; both rows = mates (`_mate_status`, `_mates_of`). `add_mate` / `remove_mate` (removes both directions) / `my_mates`. **The creator (`_creator()`, the oldest admin) is everyone's first mate**: `trg_users_first_mate` adds him to every new account both ways, and the migration backfills existing accounts once (only while `mates` is empty). `_tell_mates` notifies an explorer's mates when their spot, spot photo or place photo is approved ("Take a look", one per author per mate per 20 h; admins excluded). `community_feed(p_limit, p_before, p_mates)` filters to your mates. **Every place has a finder**: `places.found_by` (NULL = the creator), returned by `place_community.found_by` and counted on the passport as `places_found`; give a place its own finder by setting the column.

**Explore together** (`2026-12-30-explored-together.sql`, after `2026-12-29-top-mates-faces.sql`): a photo's author tags who they were with (`photo_tags`, one of `photo_id` / `spot_id` / `spot_photo_id`; `tagged_id` NULL = an open invite anyone who was there can claim). Only mates can be tagged (`tag_mates`: 5 per photo, 30 a day; `invite_to_photo`: 5 open per photo, 20 a day, 30 days). The tagged person answers through the token (`answer_tag`); it counts only after their yes AND the photo's approval (`_settle_tag`, run by `answer_tag` and by the `trg_*_settle_tags` triggers on approval): `explored_together` +40 to each (once per pair per place, ref `place:<slug>:<uid>` / `spot:<id>:<uid>`) and, for a place, the tagged person's verified visit. Claiming an invite makes the two mates. `delete_post` (`_unsettle_tags`) takes it all back. Tags live ONLY on photos, so marking visits can never farm the XP. ⚠ **A waiting photo stays its author's and the admins'**: `together_tag` and `my_tags` return its `path` only once approved (the page shows the place's own picture meanwhile); a link is a bearer token anyone can forward, and must never put an unmoderated picture in front of whoever it reaches. `explorer_passport` gained `together_count`, `explored_with`, `with_me` (for a signed-in visitor on someone else's passport), a `together` flag per visit, tagged-in photos, and a Top 8 that puts the mates explored with first; `place_community` / `community_feed` / `spot_detail` carry `with` (confirmed tags) on photos.

**The together loop** (`2026-12-30-together-loop.sql`, after explored-together): three things that bring people back with a friend.
- **Tag emails.** A mate's tag (not an open invite) emails the tagged person once, through `_send_email`: Postgres posts to Resend's API with `pg_net` (the request leaves after commit, so a rolled-back tag sends nothing), the key read from Vault `resend_api_key`. Without that secret nothing is sent and the row is logged `no_key`, so the app works the same with or without it. Every attempt goes in `email_log` (no client access). Throttled per recipient: one per tagger in 12 h, three a day. `users.email_tags` (on by default, in the users GRANT) is the Me switch; the email's stop link is `/malta/together/?t=TOKEN&emails=off`, which calls `stop_tag_emails(token)` (anon: the token names whom it was sent to). Sender `Malta Map <noreply@send.johnfabiomb.com>`, the domain the auth emails already use.
- **Together quests.** `weekly_quests.together`: that week pays `quest_completed` only for a photo at one of its places with a mate who said yes, to BOTH of them, when the tag settles (`trg_photo_tags_quest`); `place_photos_quest` skips those weeks.
- **Best Malta Mates.** `top_duos(p_period, p_limit)` (anon): pairs ranked by distinct places/spots explored together (settled, visible tags; admins left out), this Malta month or all time.

**Place photos on Cloudflare R2** (`cloudflare/place-photos`, since 27 Dec 2026). Photo files live in the R2 bucket `malta-map-place-photos`, behind the Worker `malta-map-photos` (`PHOTOS_URL` in `core/config/photos.config.ts`): `GET /{path}` serves a photo (cached a year), `POST /photos` takes a signed-in upload, `DELETE /{path}` removes one. R2 never charges for views; the old Supabase `place-photos` bucket is retired (no policies). Rules worth knowing:
- **The database cannot see R2**, so an upload comes back with `proof`, an HMAC of the path under the Worker secret `PROOF_SECRET`, and `add_place_photo(..., p_proof)` checks it against Vault's `place_photo_proof` (the same value). A path without a valid proof is `not_uploaded` and pays no XP. Rotating the key = set both in the same minute: `npx wrangler@4 secret put PROOF_SECRET` and `SELECT vault.update_secret(id, '<new>') FROM vault.secrets WHERE name = 'place_photo_proof'`.
- **The Worker holds no Supabase secret**: it asks the map project who the bearer token is (`/auth/v1/user`) and runs `rpc/is_admin` and the `place_photos` lookup as the caller, so row security answers. It deletes a file only once `delete_post` has removed the post (`409 still_posted` before), by its author or an admin.
- **Limits in the Worker**: WebP or JPEG checked by its first bytes, photo up to 2 MB, thumbnail up to 300 KB, 30 uploads per person per UTC day (the database caps registered photos at 20), uploads only from `ALLOWED_ORIGINS`.
- **The app shrinks photos on the device** (`CommunityService.encode`): halving resize (one big `drawImage` is jagged in Safari, which ignores `imageSmoothingQuality`), then libwebp (`@jsquash/webp`, wasm copied to `/wasm` by `angular.json`, loaded on the first upload only): 2048 px at quality 85 (80 if over 700 KB), thumbnail 640 px at 75. Measured on 24 MP iPhone shots: ~430 KB, 92% lighter, EXIF and GPS gone. Originals up to 50 MB are accepted.
- **Profile photos live there too**: `POST /avatar` (signed in, WebP or JPEG up to 300 KB) stores `avatars/{uid}/{yyyymmdd}-{uuid}.{webp|jpg}`, a NEW address on every change so no cache ever shows the old face, deletes the person's previous ones, and returns the public URL that `UserDataService` writes to `users.photo_url` and the auth metadata. An avatar cannot be deleted by address (DELETE only matches place photos). Google sign-in pictures are Google's links and stay.
- **Tests**: `tests/mock-supabase.mjs` runs this Worker's own source (esbuild) on 8787 against an in-memory bucket; `tests/worker-test.mjs` checks its rules (31 checks, avatars included).

---

## OL Map Controls

**Start view:** the map opens fitted to both islands in whatever box it has (`fitMalta`, `MALTA_ISLANDS`), not at one fixed zoom, so a desktop is filled as well as a phone. In the All view, promo pins (experiences, events) join the places only once the visitor zooms in `PROMO_ZOOM_STEP` past that whole-islands view (`wholeMaltaZoom()`), so the first look is calm on every screen. The base tiles render on their own canvas (`className: 'ol-layer-base'`) so the softer look in `styles.scss` filters the streets and never the pins.

**Basemap tiles:** keyless **OpenStreetMap** raster (`tile.openstreetmap.org`), set in `map-functions.ts`. We used CARTO Voyager until CARTO retired free anonymous tiles and started watermarking them "API KEY REQUIRED". To go back to the cleaner Voyager look, get a free key at `carto.com/basemaps/apikey` and append `?api_key=…` to the `rastertiles/voyager` URLs.

Map controls (compass, zoom, locate) are styled globally in `styles.scss` under `.ol-rotate`, `.ol-zoom`, `.ol-attribution`.

- Compass always visible (`autoHide: false`), uses `fa-compass` icon
- Compass turns blue (`#4285F4`) when map is rotated — via `app-map.map-rotated .ol-rotate button`
- All OL control buttons have `outline: none` globally

---

## Commit Policy

Never run `git commit` or `git push` without explicit user instruction.

**Before every commit, update `documentation/CHANGELOG.md`** — see the Living Documents section above for the update rules.

---

## Before Coding

Architecture, scalability, and consistency with existing project standards must always be the priority before implementation.

Do not start coding immediately. First analyze the current architecture and existing patterns in the files provided. Then propose the cleanest approach that fits the project.

Avoid quick fixes, isolated solutions, duplicated logic, or changes that solve the current task but damage maintainability.

If the requested feature can be implemented in multiple ways, choose the option that best respects:
- Existing architecture
- Reusability
- Type safety
- Separation of concerns
- Angular best practices
- Scalability
- Clean and understandable code

Only after that, provide the implementation.

---

## State Management — Signals vs RxJS

Use Angular Signals as the preferred approach for local component state, UI state, derived state, and simple reactive values. Do not force Signals everywhere — analyze the existing architecture first and choose the best tool for the case.

**Use Signals when they improve readability, maintainability, performance, and template simplicity.**

**Keep RxJS when working with:**
- HTTP streams or existing Observable-based services
- Debounced searches
- Complex async flows
- Cancellation
- Multiple stream combinations
- WebSocket / event streams
- Existing project patterns based on Observables

**Signal rules:**
- Prefer `computed()` for derived values.
- Use `effect()` only for real side effects (syncing with external APIs, browser APIs, analytics, storage, or imperative code). Never use `effect()` to copy state from one signal to another.
- Keep writable signals private when possible. Expose readonly signals from services/stores.
- Avoid mixing Signals and RxJS randomly without a clear reason.
- Use Angular RxJS interop utilities (`toSignal()`, `toObservable()`, `takeUntilDestroyed()`, `rxResource()`) when bridging the two.

---

## Engineering Mindset

Act as a senior JavaScript/TypeScript developer specialized in Angular. Every task — whether adding, refactoring, or reviewing — requires thinking about architecture, scalability, maintainability, and long-term impact, not just making the immediate code work.

### 1. Architecture and scalability
- Think about how new functionality fits into the existing project before writing a line.
- Avoid quick fixes that solve the immediate problem but create technical debt.
- Propose solutions that can scale if the feature grows in complexity.
- Keep responsibilities separated: components handle presentation and user interaction; services, helpers, and utilities handle business logic, data transformation, and reusable behaviour.
- Avoid putting business logic inside Angular components.

### 2. Reusability
- Identify logic that can be reused elsewhere and extract it into services, helpers, directives, pipes, or types.
- Never duplicate code. If a pattern already exists in the project, follow it.
- Prefer generic, flexible solutions over hardcoded logic.

### 3. Clean TypeScript
- Use strong typing. Avoid `any` unless there is a documented reason.
- Create clear interfaces, types, enums, or models when needed.
- Keep function signatures explicit. Use meaningful names for variables, functions, classes, and files.
- Keep functions small, focused, and readable. Prefer readable over clever.

### 4. Angular best practices
- Use Angular patterns correctly (standalone components, signals where appropriate, proper DI).
- Move business logic, API logic, and data transformation into services or utilities.
- Use RxJS carefully — avoid memory leaks, prefer `takeUntilDestroyed`, use `async` pipe when possible.
- Avoid unnecessary subscriptions. Use lifecycle hooks correctly.
- Keep templates clean — no complex logic inside HTML.

### 5. OOP and design principles
- Apply SOLID principles where they add real clarity and maintainability.
- Use encapsulation, abstraction, and separation of concerns.
- Prefer composition over inheritance when it leads to simpler code.
- Use classes, interfaces, and inheritance only when they add genuine value.

### 6. Maintainability
- Write code another developer can understand without a walkthrough.
- Comments explain the *why* (a hidden constraint, a non-obvious invariant) — never the *what*.
- Keep naming consistent with the rest of the project.
- Avoid hidden side effects. Make edge cases explicit.

### 7. Performance
- Avoid unnecessary calculations, subscriptions, renders, or API calls.
- Consider lazy loading, memoization, debounce, caching, or optimised change detection when relevant.
- Do not over-optimise prematurely, but flag performance risks when they exist.

### 8. Error handling and edge cases
- Always consider loading states, empty states, null/undefined values, API errors, invalid data, and user mistakes.
- Make the solution resilient. Avoid code that breaks silently. Handle errors cleanly and user-friendly.

### 9. Project consistency
- Before introducing a new pattern, check whether a project convention already exists.
- Match the folder structure, naming, imports, and component patterns already in use.
- If existing code is provided as context, adapt to its style.

### 10. Response format
When providing code, always include:
1. A short explanation of the recommended approach and *why* it is better.
2. The final implementation with all files to create or modify.
3. Any notes about scalability, reusability, or architectural impact.
4. Potential edge cases or follow-up improvements if relevant.

Point out trade-offs when multiple solutions exist. Give the senior-level approach first. Keep explanations practical — avoid theory unless it directly supports the implementation.
