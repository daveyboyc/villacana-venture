# #387 · Silvia north · Trace the route from the middle pool

[Issue](https://github.com/daveyboyc/villacana-venture/issues/387) · [MP2 handoff](../MP2/README.md) · [Pool inventory #126](https://github.com/daveyboyc/villacana-venture/issues/126) · [Lane inventory #135](https://github.com/daveyboyc/villacana-venture/issues/135)

Worker B1 at 03a73ccdbd3452407ec6e368852a650e3ad835d8, claim 5b61a02. This change continues the plain four-column paving for 13.5 m towards Patricia. The route is provisional and excluded from verified totals. It does not establish a pool-to-tunnel connection. To try the approach, start at [MP2 on the pilot](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=MP2&t=midday), walk straight through the gate and turn back before Patricia. The link tracks the integration branch.

## Evidence and limits

No solved camera in data/photo_poses.json covers the cited views. The web copies in public/photos-ref are the image sources. Phone headings constrain direction only. The street trace has roughly 1–2 m precision. No held-out points, measured alignment or placement approval. The main model and evidence graph stay unchanged.

* IMG_2192 faces the deck over stone and a drain. IMG_2334 looks out through the gate to plain tiles. IMG_2335 locates the seat and tiled panel inside. Neither the drain nor these borders identify the lateral portals.
* IMG_2664 looks back along four courses between planting. IMG_2665 shows a projecting grille beside a recessed arch. IMG_2666 faces the pool with an opening on each side and red surfacing on the left. IMG_2671 shows the remaining strip back towards the white gate. IMG_2189 agrees on plain joints. The uninterrupted run is an estimate across obscured edges.
* IMG_2190–91 and 2667–68 show the 1–15 flush mouth, paired pots, recessed entrances, decorated floor, hanging light and garden arch beyond. IMG_2672 looks through towards planting. Heading 55–56° for 2668 and 2190 puts this type likely east. From the lane the shallow outer recesses precede the deeper inner pair in the [door study](../../../../data/silvia_tunnel.json). Looking back from the garden would reverse this order. No ramp is visible here. No independent return from the far garden fixes its exit or confirms a route.
* IMG_2669–70 at 242° and 239° show the opposite 2–20 entrance. Looking in, the red studded ramp is left, three white-edged risers right, brown doors recessed beyond and a gate at the far arch. Looking back from the garden gate towards the lane, the door bays would precede the descent with the three steps on the left and ramp on the right. That reverse view is inferred. The step rise and recess depths remain estimates. The similar 22–44 in IMG_2656–58 is separate.
* [Existing transform](../../../../data/silvia_map.json) starts at (−121.79,118.12), gate coordinates (14.62,3.44), heading about 239°. Its axis fits 2–20 much better than 1–15. Do not transfer the flat study or cut the registry on this basis. [Ramp study](../../silvia-ramp-passages/README.md) and [mapped study](../../silvia-main-integration/README.md) describe the competing interpretations.

![Aerial, registry, streets and route](plan.png)

Replot with python3 scripts/pilot_S1_map.py using the Esri aerial, registry, street trace and proposed bounds. Yellow axes use the shared Google Maps satellite, roadmap and walking-route cross-check of 12 October 2026. The aerial resolves the alignment between blocks but cannot show the hidden openings.

## Handoff

Coordinates in metres east and south. From gate (−126.48,103.85), add a × (0.521620,0.853178) and c × (−0.853178,0.521620). Heading 148.56°. The shader retains MP2’s grid origin at a 0.15, c −0.80, 0.60 m pitch along and four equal courses across. One ground plane, no overlay. Player centres stay 0.23 m inside both edges. No changes to beds, walls, gate or side collision outside the strip.

| Section | a | c range | Width |
|---|---:|---:|---:|
| MP2–S1, axis (−118.030,117.671) |16.20|−0.615 to 1.50|2.115|
| East house ends near a 26.12, c −0.53 |26.00|−0.45 to 1.50|1.95|
| S1–S2, paving midpoint (−111.436,129.463) |29.70|−0.45 to 1.50|1.95|

S1 ends from (−110.604,128.955) to (−112.268,129.972). Last player centre a 29.47. Patricia’s centreline is 0.665 m beyond the paving. The curb is unresolved. Silvia north’s mapped axis ends at (−110.64,129.76), south begins at (−114.93,132.39), 5.03 m apart. S2 owns that offset and the crossing.

[Laser report](../../lidar-levels/README.md) and [measurements](../../lidar-levels/measurements.json) from scripts/lidar_check.py put north Silvia’s endpoint samples at −0.10 and −0.02 m, range −0.10 to +0.24 m, relative to the 5.05 m deck. The reference model’s median and worst misses are 0.07 and 0.22 m. No specific main-lane riser in data/levels_survey.json. Keep MP2’s estimated y = 0 throughout, with possible local error up to 0.24 m against that survey range. This does not resolve the side flights.

## Pilot comparisons

Run PILOT_BASE=http://localhost:4812 node scripts/pilot_S1.cjs /tmp/s1 against Vite. Use the same script with a trailing before on the base. The script teleports for comparisons, including beyond the old stop, then tests real player travel on the candidate. Midday, performance, 720 × 540, 62° vertical field of view, c 0.4, eye 1.62 m unless stated.

| View and reference, a / yaw / pitch | Base | Candidate |
|---|---|---|
| Approach, 2334 direction, 14 / 148.56 / −14 | ![](before/approach.jpg) | ![](after/approach.jpg) |
| Reverse, 2664, 29 / 329 / −11 | ![](before/reverse.jpg) | ![](after/reverse.jpg) |
| Toward entrances, 2666, 20 / 329 / −15 | ![](before/mouths.jpg) | ![](after/mouths.jpg) |
| Seam, 2671 floor, 17 / 330 / −58 | ![](before/down.jpg) | ![](after/down.jpg) |
| Low seam, 2334 direction, 15.1 / 151 / −10, eye 0.55 | ![](before/low.jpg) | ![](after/low.jpg) |

## Remaining discrepancies

* **Blocks photographic acceptance.** The generic facades lack the two mouths, recesses, grille and dense planted borders. No new filler or detailed work is proposed. S1 needs opposing views from each garden exit back to the lane and a scaled transverse shot including both jambs. Recheck 2666 and 2669 before opening either side.
* **Blocks through travel.** At a 29.7, the scene ends in bare ground with an incomplete distant backdrop. The existing 170 m plane ends at z 135, over 5 m beyond the southernmost S1 paving at z 129.972. The gap is visible beyond the route. S2 needs a shot at Patricia facing the pool and a reciprocal view with a scale at the curb. Retest across the offset from both directions before lifting the stop.
* **Visual follow-up.** The pilot joints are cleaner and paving less weathered than 2664. S1 should recheck wear and edge cuts after measuring width. Hardware performance and touch remain untested.

## Independent checks

Both reviewers inspected the working candidate on marker 5b61a02 with Git blobs 6caefb75296edfd900550b83e329931ef0f76e3a (MP2 plan) and 5fb96265e1b4aa43f6b683012353a74b4035a382 (S1 plan).

**A · Accuracy, provisional pass.** Reviewer night_b1/accuracy checked coverage, footprint against registry polygons, laser report, Inspect and comparison views. No footprint overlap. The continuous four courses are defensible. Photographic acceptance remains on hold for both facades, gate silhouette, borders and Patricia. Prioritise reciprocal scaled photographs before revising the fronts.

[Inspect Layout](layout.jpg) and [Show details](details.jpg) at /slice.html?pool=middle&view=overview&inspect=-120,115,26,68,0&export=1 with details=0 and 1. The reference model shows the lane between buildings. Its side-passage interpretation remains disputed.

**B · Construction, provisional pass.** Reviewer night_b1/construction independently tested six walks, eight lateral approaches, 150 boundary probes and 60 downward floor checks. The player kept 1.62 m eye height and stopped at a 29.47. The seam held in midday and golden hour. Highest priority is the [visible ground limit](limit.jpg) at a 28, yaw 149°, pitch −13°. Recheck at the S2 handoff.

## Reproduction log

Chromium on Linux, software WebGL, Vite port 4812. Set PILOT_BASE=http://localhost:4812 and PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium.

* python3 scripts/check_silvia_tunnel.py and python3 scripts/check_silvia_ramp_passages.py passed for the unplaced studies.
* node scripts/pilot_S1.cjs /tmp/s1 passed 405 floor samples and six walks. The three previously inaccessible camera positions now return zero floor height and allow movement. No side route or crossing opened.
* node scripts/pilot_MP2.cjs /tmp/mp2 passed 699 samples, six legs and 30 roots. node scripts/pilot_elena.cjs passed the adjoining route checks.
* LIGHT=golden node scripts/pilot_S1.cjs /tmp/s1gold also passed all 405 samples and walks. [Reverse at golden hour](golden.jpg).
* npm run build passed with a chunk size warning. Restored the four generated files. python3 scripts/check_placement_changes.py --base origin/main passed.
* npm run test:layout stops at the PRD’s existing South Dalí approach check, with a rise of 0.16 m against 0.05–0.12 m. No change to that route or the shared model. D2 owns the follow-up.
