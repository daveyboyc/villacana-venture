# #394 · South pool · Build passage and garden

Pilot worker C3 from 30a5eb7. Provisional local walk in the P2 coastal world. This adds no verified route or placement approval. The Dalí roadway and J2 remain separate. #127 is an open inventory, with no evidence of a public opening between this garden and the Paseo.

## Evidence and limits

* IMG_2283/2294 face the Dalí entrance. IMG_2984 reverses onto the flagstone ramp. Its foot at (-122.78,217.89) starts the local route. Follow 58° to (-114.15,212.45), 1.36–2.24 m clear between white kerbs. door_sills.approach gives 8 cm total, the last 6 m rise 6 cm towards the arch and the last 3.7 m are level. The [laser comparison](../../lidar-levels/README.md) and levels_survey.dali-south-approach supersede the old visual rise.
* IMG_2978–84 and 2639–42 show open iron leaves, two covered bays and a sky court. Reuse south_pool_passage through 6263501UF1366S_part1, 2.1 m shell, 1.66 m clear arch, exit (-96.89,201.58). The 20.4 m length and equal bay split are estimates within about 2 m. The tiled grid starts on the arch axis at station zero with a 3.2 m repeat. The gate apron ends at (-94.18,199.87), with 2.4 m stone width. Take the grass around the southern planter end. Do not infer an entrance to mapped Jorge 28 m away. IMG_2981/82 side lane remains unresolved.
* Inspect Layout, skeleton and ground aerial agree on the clover silhouette and host. Reuse all 472 water vertices and 240 deck vertices, deck +0.12 m versus laser +0.11 m, relative to middle pool. The water, mosaic, rolled edge, two ladder sets, stair rails and rescue rings use the pool kit. Hardware based on south-pool-1 through 7, local anchor offsets and depth estimated. Glass and related posts and collision omitted. The west garden opening follows south_pool.walls with the second return shortened about 1.5 m to clear the deck. Lawn and paths remain approximate within about 2 m.
* IMG_2188 looks across the open lawn at the sea. Retain P2's east coastal palm as provisional silhouette given the conflicting 4 m readings in SOUTH_POOL.md. The distinct cross-path palm is south-pool-9. IMG_3033/34 show curved white beds and flowers. IMG_2349 confirms one sandstone retaining wall around 1 m above the promenade, shared with P2. No duplicate wall. P2's hedge hides more of the deck from the promenade than in the photo. P2 should compare hedge height at IMG_2349 before any change.
* No solved pair establishes passage depth or bed endpoints. Request reciprocal level views with a scale from the gate towards the west planter, the side opening of the court looking north, and the eastern lawn back to the palm with the deck in frame. L3 owns fitting offsets, missing court mosaic and inset tiles, sparse facade context and planting depth. Recheck the same cameras. Physical phone and desktop timing remain pending.

## Checks and review

Run Vite on port 4833. Set PILOT_BASE=http://localhost:4833 and PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium. Use node scripts/pilot_L3.cjs and node scripts/pilot_P2_route.cjs, then node scripts/pilot_elena.cjs. Chromium software WebGL, midday. Camera presets L3, L3C, L3R, L3D, L3P and L3S use 62° vertical field at landscape aspect. See src/pilot/areas/L3/views.ts for the exact poses.

* L3 passed 1,060 reciprocal route samples, max step 2.71 cm, rendered height error 2.30 cm maximum. All 472 water segments stopped movement. Tested 240 apron points allowing mapped rescue ring footprints. Ramp 0.08 m. P2 passed 4,406 adjacent samples. Elena passed.
* check_south_pool_level.py and check_south_pool_passage.py passed. npm run build passed with chunk warnings. Placement change gate against origin/main passed. npm run test:layout reproduces the known Roam error of 0.16 m at South Dalí. The pilot uses approachSurface directly and the independent local rise test above. Roam remains unchanged.
* A (accuracy) passed source, layout, levels and filler provisionally after the tiled court was widened. B (construction) walked the 32.7 m route both ways at centre and ±0.32 m. All 28 lateral seam probes and 480 walking points passed with maximum height difference 2.93 cm.

B initially held unsupported roots, including the lawn-side hedge and eleven plants on the western returns. The revised stems extend below the lowest supporting face. B retested all 152 roots against the rendered triangles within 1 mm with zero unsupported. The principal remaining improvement is to replace plain background building shells with photographed apertures after their levels and frontage positions are established.

## Matched views

[Dalí approach](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=L3&t=midday) · [Lawn gate](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=L3R&t=midday) · [Deck](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=L3D&t=midday) · [Palm and sea](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=L3P&t=midday)

The first four rows pair the prior coastal scene (left) with L3 (right). Rows show the ramp, courtyard, clover deck and low gate transition (-98,202.3) at yaw 58°, pitch −45°. The last two rows show the new reverse view beside the palm sightline, then the view inland from the Paseo and the Inspect Layout reference model. These are estimated comparisons. The gate, court, ladder rails and beds remain provisional.

![Matched pilot views and Inspect Layout](views.jpg)

B3 integration passed 1,248 samples with tile, deck and pebble audio surfaces. Neither the waterline nor the local passage imports an audio emitter. A further A review of pilot detail identified the sparse palm crown and blank terrace on the right in L3P. Keep photo acceptance open until the terrace, hedge and garden can be compared through calibrated cameras.
