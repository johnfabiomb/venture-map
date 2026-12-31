# Deployment Guide

## TL;DR

| Goal | Command | Pushes to live? |
|---|---|---|
| Dev server (local only) | `npm start` | No |
| Test a build locally (staging) | `npm run preview` | No |
| Deploy to staging (`/test/`) | `npm run staging` → push | Yes — `/test/` only |
| Deploy to production | `npm run deploy` → push | Yes — root site |

---

## Environments

### Production — `johnfabiomb.com/`
- Output folder: `docs/`
- Minified, prerendered, Analytics + AdSense active
- Version auto-bumped on each deploy (patch: `1.1.1` → `1.1.2`)

### Staging — `johnfabiomb.com/test/`
- Output folder: `docs/test/`
- Not minified, prerendered (same routes as production), **no Analytics, no AdSense**
- `noindex` on every page — Google cannot crawl or index it
- Version is **not** bumped
- Deep-link refresh works (each route has its own `index.html`)

---

## Development → Staging

```bash
npm start                  # 1. code & test locally (dev flags, nothing written to docs/)
npm run preview:staging    # 2. optional — build + serve staging locally at localhost:4201/test/
npm run staging            # 3. build → docs/test/ using staging flags
git add docs/test
git commit -m "chore: staging build"
git push                   # 4. live at johnfabiomb.com/test/ in ~1 min
```

Feature flags file: `src/environments/feature-flags.staging.ts`

---

## Development → Production

```bash
npm start                  # 1. code & test locally (dev flags, nothing written to docs/)
npm run preview            # 2. optional — build + serve prod locally to verify before shipping
npm run deploy             # 3. sitemap + places SQL, version bump, production build → docs/, offline worker stamp,
                           #    404 page, share pages, then the staging build → docs/test/
git add docs package.json src/sitemap.xml supabase/map-places.sql
git commit -m "chore: deploy vX.X.X"
git push                   # 4. live at johnfabiomb.com/ in ~1 min
```

Feature flags file: `src/environments/feature-flags.production.ts`

> `npm run deploy` auto-bumps the patch version. If you already edited `package.json` manually it detects that and skips the bump.

---

## What NOT to do

| Don't | Why |
|---|---|
| `npm run build` or `ng build` for a live deploy | Both default to **staging** — output goes to `docs/test/`, never `docs/`. Safe locally, wrong for production. |
| `git add docs` after `npm run staging` only | Would push staging output to `docs/test/` — fine, but make sure you didn't accidentally build prod at the same time |
| `git push` after `npm start` | `npm start` never touches `docs/`, so nothing changes — but double-check `git status` before every push |
| Run `npm run deploy` while testing locally | It bumps the version and overwrites `docs/` — only run it when you're actually ready to ship |

---

## Checking what's about to go live

Before any `git push`, run:

```bash
git status
git diff --stat HEAD
```

- Only `docs/`, `package.json` (version bump) and, when places changed, `src/sitemap.xml` and `supabase/map-places.sql` should appear for a production deploy
- Only `docs/test/` should appear for a staging deploy
- Source files (`src/`) should **never** be the only thing you push — a build must always accompany them if the live site needs to change

---

## Generated files (`prebuild`, `predeploy`)

`prebuild` runs `convert-to-webp.js` (WebP, thumbnails, cards, the 500 KB / 1920 px photo cap), `generate-sitemap.js` and `generate-places-sql.js` (`supabase/map-places.sql`, the places the map database accepts posts for) before **`npm run build`**. `npm run deploy` runs `predeploy` instead: the sitemap and the places SQL, **not** the image conversion (it rewrites images and `locations.json`, so it stays a step you run and check yourself after adding photos). `npm run staging` runs neither. When places changed, apply `supabase/map-places.sql` to the map database before the deploy goes out.

`scripts/stamp-sw.js` runs after the production build: it writes the release version into the cache name of the offline worker (`docs/sw.js`), so every visitor's phone drops the old app shell on the next visit instead of opening a stale one.

Map database changes ship as dated files in `supabase/map-migrations/` and are applied to the live map project (gaivtfmxcngjndadaelz) **before** the build that needs them is pushed: a page calling an RPC the database does not have yet fails for every visitor.

---

## Place photos Worker (Cloudflare)

Every photo explorers upload (place photos and profile photos) is stored in Cloudflare R2 by the Worker in `cloudflare/place-photos` (Cloudflare account of johnfabiomb@gmail.com, account id in `wrangler.toml`). It deploys on its own, not with `npm run deploy`, with Node 24 (`~/.nvm/versions/node/v24.22.2/bin` first on the PATH; Wrangler 4 needs Node 22.19 or newer, the site builds with 22.12):

```bash
cd cloudflare/place-photos
npx wrangler@4 deploy                    # code + wrangler.toml vars; the R2 bucket binding is in wrangler.toml
npx wrangler@4 secret put PROOF_SECRET   # only when setting or rotating the key (same value as Vault's place_photo_proof)
```

First-time setup: `npx wrangler@4 login`, `npx wrangler@4 r2 bucket create malta-map-place-photos`, the secret in both places (see CLAUDE.md, "Place photos on Cloudflare R2"), then `supabase/map-migrations/2026-12-27-place-photos-on-r2.sql`. Check it after a deploy: `curl -I https://malta-map-photos.johnfabiomb.workers.dev/x` answers 404 from the Worker, and an `OPTIONS /photos` with `Origin: https://johnfabiomb.com` answers 204.

**A release that changes the Worker AND the database goes in this order**, each step only once the one before is checked:

1. `npx wrangler@4 deploy` in `cloudflare/place-photos`. Worker routes are only ever added, so the app already live keeps working with the new Worker.
2. The new files in `supabase/map-migrations/`, oldest first, each tried inside `BEGIN; ... ROLLBACK;` on the live database before it is applied. Between this step and step 4 the live app is calling the old signatures, so keep that gap to minutes.
3. Data that has to move with it (e.g. 29 Dec 2026: the six profile photos still in the Supabase `avatars` bucket, moved by `map-refresh/switch/move-avatars.py`, which copies, reads each one back through the Worker and only then repoints the accounts; it lists the plan without `--run`).
4. `npm run deploy`, commit, push to `page-final`, then `node tests/live-check.mjs` (it reads the version from `package.json`).
5. Only after the live site is confirmed: delete the emptied Supabase buckets (`place-photos`, then `avatars`).

---

## Build outputs at a glance

```
docs/                  ← production (johnfabiomb.com/)
docs/test/             ← staging   (johnfabiomb.com/test/)
```

Both folders are committed to git and served by GitHub Pages.

---

## Version history

The version lives in `package.json` → `"version"`. `npm run deploy` bumps the patch
number automatically. If you need a minor or major bump, edit it manually **before**
running deploy (the script will detect the change and skip the auto-bump).

```
1.0.x  — patch: bug fixes, content updates, small tweaks
1.x.0  — minor: new features (e.g. provider cards, staging env)
x.0.0  — major: full redesigns or architecture changes
```
