# W1 · Calle de Miguel to Pintor Dalí
Agent 1, 14 December 2026. Baseline PR 377 branch pilot/afterlight-villacana at e6dac00e12140d6e33259010032ff84e750de3fb. Dedicated branch pilot/W1-cervantes-west. See the [architectural completion pass](completion.md) for the latest corrections. Earlier reviews and cameras are retained as historical evidence. No changes to Roam, registry, shared survey, evidence graph or assignment queue.

Read [the inventory](photos.md), [plan](plan.jpg), [profile](levels.csv) and [reviews](review.md), [checks and camera pairs](checks.md) and [lessons](lessons.md). All photographic matches are estimated. The placement gate checks for forbidden source changes. There is no W1 placement-verified-by edge.

## Handoff
The branch includes both the original implementation (72d7c57) and integration (185e3ac). Check out the branch as a unit. The historical integration.patch was applied in the second commit. Do not apply it again. Run `npm ci` then `npm run dev` and open [/pilot.html?cam=W1&t=midday&q=performance](http://localhost:4731/pilot.html?cam=W1&t=midday&q=performance). The reverse view is `cam=W1E`. The only two new camera entries reuse existing photo thumbnails. Coordinate shared scene and shader changes with W2. B0 owns Miguel and the Elena stair. D2 owns the street, bays, opposite hedge and onward lateral footways. The only permitted new route is to the inset at the asphalt. Do not count this as a through route.

Coordinates in map metres. For exact points use plan.ts. Normalize (.859,−.512) to A. R=(−Az,Ax). Position = (−194.62,82.22) + sA + oR. Heading 59.20° increasing eastward, 239.20° toward the street. Positive o is south. Elena lower lane zero. Distances are implementation precision only.

|ID|s|x, z centre|floor|boundary|
|---|---:|---|---:|---|
|W1–D2|2|−192.90202, 81.19601|0.85|2.06 m gross, lips inside at ±0.99, walk stops at s=2.20|
|parking crest|6.4|−189.12247, 78.94324|0.95|raised planter north, grass and taper south|
|slot|10.1|−185.94421, 77.04886|0.57|main o=−0.91…0.045, small red outlet o=−1.28…−1.04|
|cross path east edge|11.5|−184.74162, 76.33207|0.57|both sides open from 10.1 to 11.5, D2 to meet at o=±1.03 except north grate shoulder o=−1.50|
|W1–B0|17.140024|−179.89690, 73.44442 at o=0|0.60|actual seam uses B0 RAMP a=30, c=±1.12, with 0.01942 m centre offset to south|

For assembly use the actual north and south edge points in (x,z). D2 runs from (−193.429375,80.311254) to (−192.374668,82.080772). B0 runs from (−180.461001,72.499395) to (−179.312919,74.422805) with centre (−179.886960,73.461100). The projected centre above is for stationing. The grille guards cap positive offsets at 0.67 m within 0.93 m of s=17.48 and 0.54 m within 0.86 m of s=22.83.

Player centre limit ±0.78 to s=11.45 then ±0.69 to 17.49. Existing B0 resumes before that. Four 0.36 m columns from s=11.50, o=−0.72. Apron grid origin s=10.10, o=−0.92, pitch 0.40. Narrow grey aggregate sides. White bed kerb s=11.5…25.78 at o=−0.91…−0.99, garden wall centre o=−2 continuing the B0 wall from 13.5. South wall s=11.52…15.42 at o=0.99 has a shutter, no public door. House fronts s=15.42…19.72 at 1.13 and 19.72…25.65 at 0.97. Window stations and reveal heights in index.ts are inferred from oblique photographs, not a count of concealed windows. No additional entrance justified. Fit stops at B0 Miguel jamb.

## Confidence and requests
Affected features are cervantes-parking-crossing, dali-cervantes-apron, cervantes-north-bed-west, cervantes-north-garden-wall-west, cervantes-patio-north-1 and frontages 6265801UF1366N_part4/part5. Keep 6265201UF1366N_part4 behind the north wall. The coverage index grades the crossing, bed, garden wall and part5 as seen. The 2196, 2327, 2287 and roof solves constrain Elena, not these ground planes. No solved reciprocal W1 view. No two-camera RMS or held-out registration errors are available. The plan uses the original Esri zoom-19 raster without local warping. Its obscured edges do not grant metric approval.

* Estimated lane direction and setback from skeleton, threshold rings and registry. The source describes 1–2 m plan uncertainty. B0 clips facades to 1.9 m, leaving excess depth for a generated bed. The registry approaches o=0.74. Preserve enough clearance for projecting grilles and resolve the exact facade with a perpendicular calibrated view from the north kerb.
* PNOA-LiDAR 2020–21 MDT sampled with scripts/lidar_check.py Survey.at at offsets −1,0,+1. CSV survey columns are absolute orthometric metres, pilot_y is local. Resolution 1 m. Prefer the December note in levels_survey over the stale 0–0.15 m field. No surveyed drain invert. Request a staff reading at the asphalt, crest, slot and house sill.
* Request a level, lens-recorded sequence looking east from the street edge with both kerbs, then back west from the first grille with slot and bin visible. Include a side view from each end of the north bed towards the opposing reveal. Confirm the arch position, number of upper openings, hidden returns and the transverse change of tile phase. Do not infer private layouts from tree cover.
