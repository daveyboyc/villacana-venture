# Afterlight zoom trial · #809

Open `/afterlight?zoom=1&cam=E2&q=performance` with the normal HUD. Tap **Zoom out**, rotate the phone, then **Zoom in** (keyboard **Z**). The red marker marks the paused walk. Repeat after walking through a join. Record device, browser, quality and the panel in each view, including a second visit.

## Builder sample

Chromium, Mesa llvmpipe software rendering, Vite dev server, 390 × 844 touch viewport, DPR 1, Performance. One run per camera. The Layout check overlapped Elena. These are startup and short frame samples, unsuitable for predicting handset speed.

| Start | Walk load / first zoom (ms) | Walk calls / triangles | Overview ms/frame | JS heap walk → overview (MiB) |
| --- | ---: | ---: | ---: | ---: |
| Eva E2 | 23,796 / 1,226 | 470 / 570,043 | 17.2 | 80 → 76 |
| Jorge J2 | 14,447 / 3,398 | 430 / 893,129 | 23.5 | 83 → 75 |
| Coast P2 | 28,966 / 676 | 85 / 206,396 | 64.6 | 203 → 150 |
| Elena H1 | 140,164 / 5,444 | 165 / 2,625,720 | 36.9 | 404 → 412 |

In these samples the software-rendered walk ranged from 1,450 to 10,966 ms/frame. All four overviews drew **6 calls and 13,576 triangles**. Eva added six geometries and no textures on first zoom. Its second overview still reported 681 geometries and 31 textures. Reproduce with `MESA=1 PILOT_BASE=http://localhost:4731 node scripts/check_afterlight_zoom.cjs` against `npm run dev`.

Load measures navigation to first walking frame submission. Map measures first tap to first overview submission, including lazy loading. Frame time averages animation frame intervals over at least 0.5 s. Counts include all passes on the last sampled frame. These are neither GPU timings nor the camera-only #593 counts. JS heap is approximate, varies with garbage collection and shows n/a when unavailable. Geometry and texture counts cover the renderer, including retained walking resources. GPU bytes and total device memory are unknown.

## Decision

Keep the four walking builds for now. One light overview fits alongside the current build without opening three others. It clips shared footprints, lanes, water and beach to David’s ring and filters trees by origin. It flattens terrain and omits detailed fronts, interiors and access restrictions. It switches to an overhead camera for the zoom. It cannot prove visual parity, route continuity or the cost of seamless flight.

For continuous zoom, give each physical feature one shared placement and provide batched distant geometry plus streamed local detail. Keep collision independent of camera distance. Measure repeated joins and peak memory on a real phone before retiring the Base UI. Keep its shared ground and map data.
