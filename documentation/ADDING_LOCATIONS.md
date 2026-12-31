# Adding a New Location

This guide covers everything you need to do to add a new spot to the Malta map.

---

## Quick Checklist

- [ ] Drop images into `src/assets/images/places/your-location-name/`
- [ ] Add the entry to `src/assets/locations.json`
- [ ] Add the slug to `prerender-routes.txt`
- [ ] Run `node scripts/convert-to-webp.js` (converts images + generates thumbnail)
- [ ] Run `node scripts/generate-sitemap.js` (rebuilds sitemap.xml)
- [ ] Run `node scripts/generate-places-sql.js`, then apply `supabase/map-places.sql` to the map database (otherwise explorers cannot review, photograph or check in at the new place)

> All three run as `prebuild` before **`npm run build`**. `npm run deploy` runs `predeploy` first, which regenerates the sitemap and `map-places.sql` but **not** the image conversion, so run `node scripts/convert-to-webp.js` yourself after dropping new images. `map-places.sql` still has to be applied to the database by hand, before the site goes out.
>
> The place count in the page descriptions (`PLACE_COUNT` in `seo.config.ts`, also used on the About page) is counted from `locations.json`: nothing to edit. The landing page says "60+" on purpose.

---

## Step 1 — Drop the Images

A place with several photos gets a subfolder under `src/assets/images/places/` named after the location (14 places do,
e.g. `ras-il-hamrija-window/`); the older single-photo places use flat numbered files (`/assets/images/places/12.webp`).
Either works. For a new place, use a subfolder:

```
src/assets/images/places/my-spot/
  my-spot.png          ← main cover image (referenced in "img" field)
  my-spot-2.png        ← gallery (optional)
  my-spot-3.png        ← gallery (optional)
```

**Notes:**
- Use lowercase, hyphenated names (e.g. `my-spot.png`)
- JPG or PNG both work — the script converts them
- Landscape photos work best as the hero
- Do **not** create the thumbnail — the script generates it automatically and writes the `thumb` field into the JSON

---

## Step 2 — Add the JSON Entry

Open `src/assets/locations.json` and add a new object. Current max `id` is **79** (31 Dec 2026): use **80** for the next one.

```json
{
    "id": 80,
    "title": "Your Location Name",
    "aka": ["Other Name People Search"],
    "slug": "your-location-name",
    "description": "Write a description here. <b>Bold text is supported.</b>",
    "img": "/assets/images/places/my-spot/my-spot.png",
    "images": [
        "/assets/images/places/my-spot/my-spot.png",
        "/assets/images/places/my-spot/my-spot-2.png"
    ],
    "lon": 14.000000,
    "lat": 35.000000,
    "keywords": "Malta, location name, hiking, nature, FPV",
    "rating": 4.5,
    "difficulty": "moderate",
    "hidden": false,
    "tags": [
        "hiking",
        "viewpoint",
        "nature",
        "moderate"
    ],
    "locality": "Mellieħa",
    "showLabel": false,
    "routes": [
        {
            "label": "On foot",
            "icon": "footprints",
            "mapPoints": [
                {
                    "label": "Parking spot",
                    "description": "Park here before starting the hike.",
                    "lon": 14.000000,
                    "lat": 35.000000,
                    "type": "parking"
                },
                {
                    "label": "Your Location Name",
                    "description": "Open this exact spot in Google Maps.",
                    "lon": 14.001000,
                    "lat": 35.001000,
                    "type": "destination"
                }
            ]
        }
    ]
}
```

**Do not add a `thumb` or `card` field**: both are written automatically by the script.

---

## Field Reference

| Field | Required | Description |
|---|---|---|
| `id` | Yes | Next number in sequence. Current max is **79**. |
| `title` | Yes | Display name. Changing it does NOT change the URL. |
| `aka` | No | Other names people search for the place (the Maltese name, the name on Google Maps, an old name), most searched first. The first goes into the page title as "Title (aka)"; all of them go into keywords, the JSON-LD `alternateName`, the map search and an "Also called" line on the page. Check Search Console queries before adding one. |
| `slug` | Yes | URL segment for `/malta/locations/:slug`. Freeze it immediately — never change after publishing. |
| `description` | Yes | Full description. HTML `<b>` tags are supported. |
| `img` | Yes | Path to the main cover image (PNG/JPG — converted to WebP by the script). |
| `images` | No | Gallery image array. If omitted only `img` is shown. |
| `lon` / `lat` | Yes | Map pin position. Malta is lat ~35.8–36.1, lon ~14.2–14.6. |
| `keywords` | Yes | Comma-separated keywords for `<meta name="keywords">`. |
| `rating` | Yes | 0 to 5 (e.g. `4.7`). Only orders the list ("Top rated") until explorers have rated the place; the page shows the explorers' rating from the database. |
| `difficulty` | Yes | `"easy"`, `"moderate"`, or `"hard"`. |
| `hidden` | Yes | `true` for secret or lesser-known spots. Shows a "hidden gem" badge and makes the page title "Name - Malta Hidden Gem"; `false` gives "Name, Malta: Route & Photos". |
| `tags` | Yes | Filter chips and route builder scoring. Always include the difficulty as a tag. |
| `locality` | No | Used to group map pins into locality clusters. |
| `showLabel` | No | `true` renders a name pill above the map pin. Defaults to `false`. |
| `clusterPriority` | No | `true` means this location's image is used as the cluster representative. |
| `routes` | No | Array of route objects (replaces `mapPoints` when multiple routes exist). |
| `mapPoints` | No | Single-route waypoints. Use `routes` instead if you have more than one route. |
| `thumb` | — | **Do not set manually.** Auto-generated by `node scripts/convert-to-webp.js`. |
| `card` | — | **Do not set manually.** 600×750 portrait crop for photo lists (30 Places page), auto-generated by the same script. |
| `url` | No | Unused — the Instagram embed was removed. Omit on new entries. |

---

## difficulty

| Value | When to use |
|---|---|
| `"easy"` | Paved or well-marked paths, no physical challenge |
| `"moderate"` | Some uneven terrain, light hiking, basic fitness needed |
| `"hard"` | Scrambling, cliff edges, remote access, or serious hike required |

---

## tags

Always include one difficulty tag matching `difficulty`. Add `gozo` or `comino` if not on Malta mainland.

| Tag | Use for |
|---|---|
| `easy` / `moderate` / `hard` | Always include one to match `difficulty` |
| `gozo` / `comino` | Island (Malta needs no island tag) |
| `hidden` | Secret or off-the-beaten-path spots |
| `beach` | Sandy or pebble beaches |
| `swimming` | Good swimming spots |
| `snorkeling` | Snorkeling spots |
| `diving` | Scuba diving sites |
| `cliff-jumping` | Cliff jump spots |
| `boat-trip` | Accessible by boat |
| `kayak` | Kayaking spots |
| `cave` | Land or sea caves |
| `sea-cave` | Sea-level caves specifically |
| `rock-formation` | Notable rock features |
| `natural-arch` | Sea or rock arches |
| `cliffs` | Coastal cliffs |
| `viewpoint` | Scenic viewpoints |
| `sunset` | Good sunset spots |
| `hiking` | Hiking locations |
| `trail` | Marked trails |
| `coastal-walk` | Walks along the coastline |
| `scenic-walk` | Scenic walking routes |
| `urban-walk` | City / town walking routes |
| `valley` | Valleys |
| `lagoon` | Lagoons / enclosed bays |
| `bay` | Open bays |
| `nature` | General nature spots |
| `landscape` | Wide landscape views |
| `adventure` | General adventure spots |
| `photography` | Exceptionally photogenic |
| `historical` | Historical sites or ruins |
| `cultural` | Cultural sites |
| `religious` | Churches, chapels, shrines |
| `fortress` | Major fortresses / citadels |
| `fortification` | Bastions, towers, walls |
| `tower` | Watchtowers |
| `bastion` | Bastions |
| `landmark` | Well-known landmarks |
| `city` | City centres or urban areas |
| `waterfront` | Harbours, promenades, waterfronts |
| `park` | Parks and gardens |
| `garden` | Formal gardens |
| `family` | Family-friendly spots |
| `film-set` | Locations used in film/TV |

The chips read these tags (`location-filter.util.ts`): Caves = `cave` or `sea-cave`; Beaches = `beach` or `bay`;
Historical = `historical`, `religious`, `fortress`, `fortification` or `cultural`; Gozo = `gozo`; Comino = `comino`.
Other tags in use only help search: `adventure`, `bastion`, `church`, `city`, `coastal-walk`, `engineering`,
`entertainment`, `hiking`, `lagoon`, `landmark`, `landscape`, `nature`, `park`, `photography`, `scenic-walk`, `sunset`,
`tower`, `trail`, `urban-walk`, `valley`, `waterfront`.

---

## routes vs mapPoints

Use `routes` (array of route objects) when you have GPS-tracked paths or multiple ways to reach the location. Use `mapPoints` only for simple single-route locations with no recorded trail.

### Point types

The code knows three types (`MapPointType` in `core/models/enums.ts`):

| Type | Shown on the page | When to use |
|---|---|---|
| `parking` | A pin under "Getting there" (its `label`, opens Google Maps there) | Start of the route: where to leave the car or the kayak |
| `destination` | The place's own pin, and the Google Maps button in the bar | The spot itself |
| `waypoint` | Nothing in the panel | Trail coordinates that draw the path on the map |

### Multiple routes

When a location has more than one way to get there, use the `routes` array. Each route gets a `label`, an `icon` (a name from the map's line-icon set in `ui/icon/`: `footprints` on foot, `waves` by kayak or boat; never an emoji), and its own `mapPoints`. The last point (destination) should use the exact same `lat`/`lon` across all routes so they share a single end pin.

```json
"routes": [
    {
        "label": "On foot",
        "icon": "footprints",
        "mapPoints": [ ... ]
    },
    {
        "label": "By kayak",
        "icon": "waves",
        "mapPoints": [ ... ]
    }
]
```

For water/kayak routes, add `"lineStyle": "dashed"` to each waypoint to render a dashed line.

### Getting hidden waypoint coords

Record the walk with a GPS app and export its points, or right-click points along the path in Google Maps (the first line
of the menu is the coordinate, a click copies it). Keep about one point every 20 to 40 m on bends, fewer on straights.

---

## Step 3 — Add to `prerender-routes.txt`

Add one line:

```
/malta/locations/your-slug
```

---

## Step 4 — Convert Images & Generate Thumbnail

```bash
node scripts/convert-to-webp.js
```

This does everything in one pass:
- Converts all PNG/JPG → WebP at quality 85, deletes originals
- Updates every `.png`/`.jpg` reference across all `.ts`, `.html`, `.json`, `.scss` files
- Generates a `120×120` thumbnail → `your-location-name-thumb.webp`
- Writes the `thumb` field back into `locations.json` automatically
- Generates a `600×750` smart-cropped card image → `your-location-name-card.webp` and writes the `card` field
- Shrinks any full-size photo over **500 KB** or longer than **1920 px** (re-encoded at quality 78), so a phone never downloads a camera original. (24 photos were 1 to 3 MB each before this cap.)

---

## Step 5 — Regenerate the Sitemap

```bash
node scripts/generate-sitemap.js
```

Rebuilds `src/sitemap.xml` from `locations.json` automatically. No manual XML editing needed.

---

## Step 6 — Build and Deploy

First apply `supabase/map-places.sql` to the map database (trial in a transaction first, see DEPLOYMENT.md), so
explorers can post at the new place the moment it is live. Then:

```bash
npm run deploy
```

The new marker appears on the map automatically. Clustering, thumbnails, and icon preloading all handle themselves — no code changes needed.

---

## How to Get Coordinates

1. Open **Google Maps** on desktop
2. Right-click on the exact point
3. Click the coordinates at the top of the context menu — they copy automatically
4. Format is `lat, lon` — put them in the right fields
