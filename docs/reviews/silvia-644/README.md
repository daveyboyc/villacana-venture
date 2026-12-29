# Silvia across Patricia · #644

**Hold the crossing.** The approaches stop on opposite sides of a gap in both the walk and the evidence. Keep the two lateral passages, the private doorway and any gates restricted pending survey and access review. No geometry, transfer, collision or route status changed here.

See the [placement review](placement/README.md) and [independent replay](independent/README.md).

## What a visitor reaches

Local Chromium replay on the runtime at `523ffb5`, midday, 420 × 260, 62° vertical field of view. Each row used one start, forward input until stopped and reverse input in the same world. Metres east and south. The JSON links include URL, camera, every sampled position and surface check.

| Approach | Forward stop | Return | View at stop |
| --- | --- | --- | --- |
| [MP2R to Patricia](captures/pool.json) | −111.478, 129.215 on ground, about 0.91 m short of the target | [Reached start](captures/pool-back.jpg) | [Tiles end before bare ground and open horizon](captures/pool-out.jpg) |
| [J2 towards Patricia](captures/jorge.json) | −96.716, 164.383 on Silvia, about 4.75 m from Jorge | [Reached start](captures/jorge-back.jpg) | [Grass between house fronts beyond the tiles](captures/jorge-out.jpg) |
| [Private threshold](captures/private.json) | −123.396, 111.463 on ground, 1.34 m from lane centre and 1.11 m short of the target | [Reached start](captures/private-back.jpg) | [Close view of blank wall at the threshold](captures/private-out.jpg) |

[Map samples](captures/map.json) include both endpoints at intervals of at most 10 cm. Each count below uses that world's collision predicate at the same coordinates. An open point does not establish a connected walk.

| Active world | North open / 335 | Offset open / 52 | South open / 417 |
| --- | ---: | ---: | ---: |
| MP2R | 326 | 0 | 0 |
| J2 | 0 | 0 | 48 at Jorge |
| [L3 coast](captures/coast.json) | 0 | 0 | 3 at Jorge |

[L3](../../../src/pilot/areas/L3/index.ts) already draws a strip over the hinterland. In the coast scene 416 of 417 vertical rays intersected the visible `lane-silvia-south` mesh within 30 cm of ground height, with maximum absolute difference 3.31 cm rounded up. Only two of those hits were walkable. This measures geometry in the scene irrespective of camera occlusion. It gives no reason to add another layer of paving.

## Registration and missing evidence

* [S1](../../../src/pilot/areas/S1/plan.ts) ends at 29.70 m in the [gate frame](../../../data/middle_pool_south_gate.json), short of Patricia at 30.37 m even before player clearance. [IMG_2664](../../../public/photos-ref/IMG_2664.jpg) and [2671](../../../public/photos-ref/IMG_2671.jpg) look back along four courses of terracotta between planted borders and grilles. They support the existing approach. Compare the [Elena finish](../elena-standard/standard.jpg) before extending it.
* [IMG_2661](../../../public/photos-ref/IMG_2661.jpg) and [2662](../../../public/photos-ref/IMG_2662.jpg) share a cracked wall by a brown door, paving bands and a trolley. The covers and wall returns are useful tie points. Neither view fixes both turns. [2669](../../../public/photos-ref/IMG_2669.jpg) shows the 2–20 plaque, red studded ramp, stairs and gate. Public passage there remains unproved.
* The [mapped](../../../data/street_layout.json) endpoints (−110.64, 129.76) and (−114.93, 132.39) require a 5.032 m offset. The line between them is a diagnostic chord. [J2](../../../src/pilot/areas/J2/index.ts) station 50.94 agrees with the mapped southern end to 6 mm within the same plan. That agreement gives no independent registration of the fork or the crossing.
* The [area ledger](../../coverage/areas/seaward-lanes/README.md) and photo loop leave the fork unresolved. [IMG_2651](../../../public/photos-ref/IMG_2651.jpg) and [2653](../../../public/photos-ref/IMG_2653.jpg) show green mesh and oleander. The nearby solved pool views 2245, 2711 and 2188 do not tie these arms to both streets. The wall audit found 18 open setbacks and two wall gaps across the area. Neither count establishes an opening for visitors.

Use [photo requests](../../../data/photo_requests.json) and [evidence records](../../../data/evidence_requests.json) `silvia-patricia-corners` for reciprocal views, tile scale and the numbered passages, and `silvia-south-fork` for both arms, both gate leaves, access and hours. Continue to the existing `jorge-silvia-junction` request. Register the returns and paving edges against independent controls, check held-out points and obtain measured review before changing the walk.

## Repeat from the repository root

Run `npm ci` and start `npm run dev -- --port 4644 --strictPort` for the local test. Use Playwright Chromium with WebGL, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to a working Chromium launcher. These captures used Mesa with EGL and software rendering.

```sh
export SILVIA_OUTPUT="$(mktemp -d)"
node docs/reviews/silvia-644/probe.cjs
export SILVIA_OUTPUT="$(mktemp -d)"
PILOT_BASE=https://daveyboyc.github.io/villacana-venture node docs/reviews/silvia-644/probe.cjs
```

Append `pool`, `jorge`, `private` or `coast` for one case. Use a matching checkout for the map and Three.js library. The probe rejects fallback starts, disabled controls, missing walking support within 3 cm, unexpected transfers, lost private restriction and failed returns. Its exit status covers diagnostic integrity. Check the public forward reasons, stops and collision spans separately. Even two arrivals would still need continuous travel in both directions and an independent placement and finish review.
