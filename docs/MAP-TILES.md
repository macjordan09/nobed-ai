# Map tiles: current demo setup and production notes

## Current setup

The maps (`src/components/landing/LiveCapacityMap.tsx` and `MapView` / `HospitalMap`)
load raster tiles from the standard OpenStreetMap tile server:

```
https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png   (subdomains a,b,c)
```

Tiles are requested client-side by Leaflet in the user's browser, only for the
current viewport. The dark "command-centre" look is a CSS filter on the tile
layer (`.nobed-tiles-dark` in `globals.css`), not a separate dark basemap.
Attribution ("© OpenStreetMap contributors") is shown next to every map.

### Why not CARTO

We previously used `basemaps.cartocdn.com`. CARTO now requires an API key for
use outside its own platform and watermarks keyless tiles ("API KEY REQUIRED").
The keyless service was **not** retired; a free key (approx. 5M tiles/month,
non-commercial) would also work. We chose key-less OSM to avoid managing a key
in the demo.

## OpenStreetMap tile usage policy

Source: https://operations.osmfoundation.org/policies/tiles/ (verified; the live
page is authoritative — check it before relying on specific numbers).

It is **not** a blanket ban on production use or on websites. Normal interactive
viewing by a person, where the client requests only the current viewport's tiles
and revisits come from the browser cache, is the intended, allowed use. The
requirements are:

- Use the HTTPS endpoint.
- Send a valid, identifying `User-Agent` (do not fake another app's, and do not
  rely on a library's default) and a valid `Referer`.
- Do not send no-cache headers; honour the returned cache headers (cache each
  tile at least 7 days if you cannot read them).
- No bulk downloading or pre-seeding, no building tile archives (e.g. .mbtiles),
  no automated high-zoom (z≥14) scraping, no headless bots panning/zooming.

Limitations to be aware of:

- **Heavy use is not allowed.** The policy names "distributing an app that pulls
  tiles from openstreetmap.org" as an example of heavy use that needs prior
  permission from the Operations Working Group.
- **No SLA.** Access can be throttled or blocked without notice if usage is
  judged to degrade the service.

### Does the current configuration meet the policy?

For the demo, **yes.** It is a normal website viewed in a browser: HTTPS, the
browser sends a real `User-Agent` and `Referer`, no no-cache headers, the browser
cache honours cache headers, and Leaflet fetches only current-viewport tiles with
no pre-seeding or bulk download. That is the allowed "normal interactive viewing"
case, and the attribution is present.

## Reliability and scaling (separate from policy compliance)

Policy compliance is not the same as a reliable, scalable basemap:

- There is no SLA, so the public server can be slow or unavailable, which is why
  `LiveCapacityMap` shows a readable fallback when tiles fail and capacity is also
  available as cards and on `/capacity` (never map-only).
- If traffic grows into "heavy use", the public OSM server is no longer an
  appropriate source and should be replaced, in order of preference:
  1. **Self-hosted tiles** (planetiler/OpenMapTiles + a tile server) — full control.
  2. **Commercial keyed provider** (CARTO free/non-commercial key, MapTiler,
     Stadia, Protomaps on your own CDN) — store the key in an env var, never commit.

When migrating, keep the attribution, the tile-failure fallback, and the
"capacity is never map-only" rule.
