# #403 · Materials · Weather plaster, terracotta and iron

Worker A2 on pilot/issue-403, started from f1e8f6ff23e7f19983a436bb3f4616a83c128438. Integrated #439 and #438 through 028e5dfb15e4427b434a84fd691b741ca0382a8d. [Material controls](../../../../src/pilot/render/materials/weathering.ts) are opt-in, with [isolated comparisons](../../../../scripts/pilot_A5.cjs) on the real pilot meshes. No default shader, object, filler, camera, survey, route or collision edits.

## Source limits

* [W1 plan](../W1/plan.jpg), [Layout](../W1/inspect-layout.jpg), [details](../W1/inspect-details.jpg) and [levels](../W1/levels.csv) locate the sign wall beyond the crossing. IMG_3091 looks towards its recess. Fine irregular runoff trails down from the coping. The foot is lightly spotted, with no dark uniform stripe. Foliage obscures the far return. The example uses the actual 2.49 m cap underside, sharing a single wash volume across station 11.52 and offsets 0.99 to 3.28, including the earlier 1.92 cutoff. Lane datum runs from 0.57 to 0.60 m between station 11.50 and the B0 seam.
* [W2 plan](../W2/plan.jpg), [Layout](../W2/views/inspect0.png), [details](../W2/views/clear1.png) and [verification](../W2/verification.md) locate the porch before the garden gate. IMG_2709 shows cleaner white cheeks, pale rubbed clay edges, blue inserts behind the plain treads and a reddish cast cover beside the textured red ramp. Lane level falls from 0.55 to about 0.506 m between stations 29.5 and 34.562. Keep the 0.696 / 0.82 tread tops, red mat and iron rings. Use minimal wetting here.
* Reviewed repository web copies. No solved photo depth, measured colour chart or original exposure assumed. A5 owns material controls. W1 and #408 own local adoption and should obtain a dry oblique from the crossing along both return faces and a low side view across the ramp and cover with a neutral card. The patterns and intensities are estimates. No placement approval or new walkable length.

## Applying the controls

Pass two world (x,z,height) triples bracketing a single linear grade to limewash. Height clamps beyond the endpoints. Use matching endpoint levels across adjoining runs. Cap is an absolute world height. Damp, runoff, grain and castIron oxidation take fractions. The cover uses the same Eva grade with 3 and 7 mm relief limits from the casting mesh. The ribs are lighter at their crowns. Use the same profile throughout a continuous return. The fixture uses lane datum on nearby trim, so split off raised private landings before adopting it there. [A2](../A2/README.md) controls closed returns. The shader does not cap or move a surface.

Use wearClay in an [A1](../A1/README.md) shader with metric edge distance minus mortar half-width, pixel footprint and wear strength. Apply it before glazed inserts. The fixture injects that call into a fresh W2 material only for private treads and porch, retaining the original tile grid. Do not adopt the test substitutions wholesale on area-wide batches. Profiles are local to the documented views.

## Comparison

Start Vite and run `PILOT_BASE=http://localhost:4821 node scripts/pilot_A5.cjs`. Chromium 156 software WebGL (Mesa via ANGLE), performance preset, +1.15 view EV, 68° vertical field, fixed time and reset exposure. Each sheet pairs default on the left with the example on the right. Coordinates are local station, offset, yaw, pitch and eye height. Eva offsets include the existing taper.

| Row | View | Pose |
| --- | --- | --- |
| 1 | IMG_3091 approach | W1 11.38, −0.51, 107°, −12°, 1.62 |
| 2 | Low return | W1 10.55, 0.12, 113°, −10°, 1.02 |
| 3 | IMG_2709 porch | W2 28.6, 0, 17°, −23°, 1.62 |
| 4 | Reverse past ramp | W2 32.65, 0.18, 268°, −28°, 1.62 |
| 5 | Cover and treads | W2 30.4, 0.35, 302°, −58°, 0.86 |

[Midday pairs](midday.jpg) · [Golden hour pairs](golden.jpg)

## Tests and review

* A passed coverage, layout, levels and filler at 5c83028c5d7360701b0669282f7b5e678c69db0e for these isolated tests. The return needs a grazing view to catch a false stain cutoff.
* Source checks for the Dalí threshold, Eva lane, Silvia tunnel and Paseo wall passed. Elena passed with no blocked controls. W2 completed three out-and-back trips, worst 7 mm surface error. A1 passed 215 probes with under 0.004 mm phase error. The existing layout regression still reports the South Dalí rise of 0.16 m outside 0.05–0.12 m. D2 owns that discrepancy.
* Production build, placement gate against origin/main and W1 midday checks (3090, 3091, returnSouth, join) passed. The W1 pilot's hidden return ground is lower than the lane and exposes the foot beneath the datum. The new damp profile continues around both faces. The pilot's red mat is brighter than IMG_2709 and the casting has less fine relief. Keep both as appearance gaps for #408.
* At 6f7a8c59f0a38d2f29b04680b0269a982ce857a1 all ten pairs had zero pixels with all channels at or above 254 before JPEG encoding. Changed pixels (sum of absolute RGB differences over 12) by row were 27546, 78681, 11129, 11009, 16637 at midday and 27097, 68452, 10047, 9591, 16590 at golden hour. Both porch views are shaded. No physical-device timings or photographic acceptance claimed.
* Reviewer A passed isolated detail and B passed construction at c562cd8682d83584d3f2dbf9957285cb8ea939f0. B's initial review of b3bf402 caught base roughness overwriting wear. The fixture now sets roughness before applying wear and checks the requested light. Both reviewers called for measuring the W1 return's adjacent lower grade before adoption. Check the same grazing view for a residual band.
* After #438, the fixture updates nearby gardens and shadow maps on each direct camera start. A and B independently passed both refreshed sheets at 6f7a8c59f0a38d2f29b04680b0269a982ce857a1. Build, placement, Elena, W1, W2 (735 crossing checks) and A1 (215 probes) passed again. The same hidden grade remains open.
