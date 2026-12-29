# Afterlight ground inside David’s boundary

[Draft #791](https://github.com/daveyboyc/villacana-venture/pull/791) · [Unfinished phone preview on Calle Loira](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=H1&pose=-200,-23.4,66,-8&q=performance) · [Report](REPORT.md) · [Reproduce](../../WALKABLE_BOUNDARY.md)

[Unfinished preview from Guillermo](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=J2D&q=performance&autostart=1) · [Unfinished preview towards Enrique’s](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=J2C&q=performance&autostart=1)

## From the entrance

The outline covers 99,360 m² including buildings, water and private land. The grid uses a 25 cm spacing. All runs start at H1, count each map cell once and follow the four builds' own walking rules. The first run used the normal WebGL boot on a clean checkout. Later runs used the same world builders with drawing disabled.

| Measurement | Fresh main `6c6ba822` | First fallback `a593f4f0` | Approaches `8b5d6d98` | Drawn solids `aa34a037` | Tagged solids `befd81f1` |
|---|---:|---:|---:|---:|---:|
| Inside, connected to entry | 7,285 m² | 73,013 m² | 75,474 m² | 75,155 m² | **74,561 m²** |
| Outside, connected to entry | 14 m² | 0 m² | 0 m² | 0 m² | 0 m² |
| Joins open | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| Mapped routes with gaps | 11 of 25 | 1 of 25 | 0 of 25 | 0 of 25 | 0 of 25 |

The five joins are the Eva gate, Picasso, Teodoro, lawn and promenade. The report checks within 60 cm of join points and 1.5 m of mapped routes. It floods in four directions without testing the player's step height or proving that a transfer works in both directions. Keep these results separate from keyboard walks.

The earlier approach fix connected another 2,461 m². Both Main Pool destinations are reached. The Guillermo gate remains closed with both sides reachable independently. [Whole-resort walk on 8b5d6d98](https://github.com/daveyboyc/villacana-venture/actions/runs/52601518053/job/162768346338) passed all ten directed join crossings and both approaches to the closed Dalí gate. The other two regional walk suites passed too.

## X3 collision review · 29 December

[Failure on 48ef6e3a](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8201738646) · [Unfinished phone preview facing the gate](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=X3G&pose=-52.9,-14.79,58.72,-12&q=performance&autostart=1) · [Player regression](../../../scripts/check_pool_approaches.cjs)

The rerun on `befd81f1` reached 67,276 m² more than the original run. It reached 594 m² less than the previous head after the main merge and collision changes. All mapped routes and joins still connect. The report lists isolated patches, including 117.56 m² around (−93.63, −3.88). It does not establish a public entrance to each patch.

The car park's timber gate and cypress hedge had the same generic label as many unrelated batches. The builders now set `userData.walkSolid` when they make the meshes. The collision index reads that flag only. X3 opts in every static material batch except loose leaves, continuous terrain and sea. The existing upright-face and player-height tests still apply. The inherited Base families keep their live collision when mounted.

- The Player approaches the reported pier (−51.5, −16.5), centre of the leaf (−50.88, −16.02), cypress hedge (−69.8, −47.9), slatted service gate and the ironwork, timber and painted return near (−178.5, 53.5) from both sides. It also checks the grey service gate and the E1 cactus trunk. The earlier X3 plaster start fell inside a sandstone fence. The test now checks the fence and approaches the plaster directly from the opposite gap.
- Across 869 sections at 10 cm intervals, the cypress runs, piers and gate left no straight crossing. A second check reads the static X3 triangles without consulting collision tags. It sampled 73,091 near-vertical faces at least 50 cm tall. No sampled face centre within player height was on fallback ground. This test cannot rule out every oblique approach or gap between samples.
- The newly tagged plaster exposed another full registry extrusion of `6364501UF1366S_part4` in X3 across the Main Pool terrace. X3 now uses Base’s existing cut ring and lower level like J2 and P2. [IMG_2777](../../../public/photos-ref/IMG_2777.jpg) shows the open stair approach. The terrace, lawn, Guillermo bend and flight pass in both directions. The largest step is 17 cm. The separate Bistro Enrique’s map pin (−41.9, 78.3) remains cut off despite access to the terrace and flight.

## Earlier corrections after the first review

[Independent findings on 14e67c4c](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8199713883) · [All movement jobs on aa34a037](https://github.com/daveyboyc/villacana-venture/actions/runs/52614659452) · [Unfinished phone preview near the west beach](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=P2A&pose=-165.07,275.70,143,-12&q=performance&autostart=1)

The flood on `aa34a037` removed 319 m² from the previous total. All five joins remain open and both Main Pool destinations are reached. This is the net change after the main merge and collision corrections. The grid has no step test, so use the separate Player runs to judge the beach.

- **Walls and hedges.** The fallback checks upright triangles of structural batches in the loaded scene, transformed to world space. It uses P2’s 23 cm clearance around faces that intersect the player’s height. A whole-batch bounding box would close passages. The [Player regression](../../../scripts/check_pool_approaches.cjs) runs from accessible fallback positions at the Jorge gateway wall and hedge, house front 6263501UF1366S_part1, South Pool hedge, Dalí hedge and post, W1 stucco, NP2 patio and X3 plaster. The Player stopped at all nine targets including both sides of the two reported keyboard crossings. The suite runs in CI with the whole-resort walk.
- **Enrique’s.** The first collision run correctly stopped at a drawn wall through the flight. Jorge and P2 had extruded the complete registry block 6364501UF1366S_part4 above the steps. Both now use Base’s existing cut terrace ring and lower datum. [IMG_2777](../../../public/photos-ref/IMG_2777.jpg) shows the open flight. The four approaches below pass both ways with a maximum 17 cm step. The gate, sides, rails, planter and water protections remain.
- **West beach.** Beyond the last paving, the sign of radial distance to the endpoint flipped across open sand. Afterlight now uses perpendicular distance to the end tangent for both the rendered sand and the fallback floor. There is no new paving or change to the shoreline. The existing [seafront profile](../../../data/main_pool.json) describes the gradual descent. The continuation west is an estimate. At 13, 32, 55, 84, 112 and 116 m west along the tangent the Player completed all twelve 8 m crossings. The largest vertical change was 8 mm per 25 ms update.
- **Limits.** This protects the structural meshes identified in the current builds. New builders need explicit collision tags and face tests. Some Base restrictions still lack visible scenery and the reviewer’s patch rebuild timings remain a phone performance risk. No physical phone measurement or new visual approval. The stale H1 historical capture remains unchanged.

## Why the two approaches stopped

The original dry-ground diagnostic from Loira found standing ground behind the cut-offs. That test omitted authored collision and step heights. The [Jorge regression](../../../scripts/pilot_J2.cjs) groups the ends of the isolated paving with private checks. The first handoff mistook that grouping for evidence of two real gates. The original isolated build and its tests still stop at their edges. The combined walkthrough now tests Base support there.

### Lower Guillermo · #645

[IMG_2822](../../../public/photos-ref/IMG_2822.jpg) shows octagons continuing to square tiles, the drain and a turn between white walls. [IMG_2488](../../../public/photos-ref/IMG_2488.jpg) looks back across the same slot. [IMG_2600](../../../public/photos-ref/IMG_2600.jpg) shows a tiled bend **inside** the mesh. [IMG_2602](../../../public/photos-ref/IMG_2602.jpg) shows the separate closed metal gate, keypad and keep-shut notice. There is no opening through the mesh.

At (−17.955, 129.850), Base returned clear ground at −0.426 m. The Jorge build ended at local d = 4.75 m while its exclusion of Base ran to 5.00 m. The resulting 25 cm strip disconnected a much longer mapped stretch. The same inset existed inland. Only the centre of the existing paving can now fall back to Base at the ends. The side margins and the projecting planter stay blocked. The route follows the mapped bend to (−12.2, 137.4), then the inner path and lawn, without crossing the gate.

### Main Pool terrace and lawn

[IMG_2775](../../../public/photos-ref/IMG_2775.jpg) and [IMG_2776](../../../public/photos-ref/IMG_2776.jpg) show the open approach beside the planter, the shop steps and the intermediate landing. [IMG_2777](../../../public/photos-ref/IMG_2777.jpg) looks down the separate flight between white side walls to the deck. [IMG_2764](../../../public/photos-ref/IMG_2764.jpg) shows the deck, stair foot and pink path from the lawn.

The restaurant model generates fall rails on exposed terrace edges. One ran along the street-side entrance and another passed directly through the top of Base’s existing `main-pool-ramp` at (−34.996, 97.510). Afterlight trims the two crossing spans to the existing flight width. The rest of the rails, side walls, buildings and pool exclusions remain. At the foot, the lane overlaps the lower steps in plan. Sampling the lane across the planter lifted a lower tread from −2.349 m to −1.481 m. The Jorge blend now rejects neighbours beyond the allowed step height. The height data, stair geometry and legacy Base movement are unchanged.

The lane width, turn, landing and stair geometry remain estimates. The [placement review](../guillermo-645/placement/README.md) and requests for the lower bend, gate operation and shop frontage remain open. This change uses existing Base surfaces. It does not retrace walls, place new steps, establish public access to rooms or clear any visual or placement review.

### Player checks on `8b5d6d98`

The [approach test](../../../scripts/check_pool_approaches.cjs) uses the real player at 25 ms per update in Chromium. It follows Base data through the existing worlds with drawing disabled and checks the receiving floor at each transfer. Run `node scripts/check_afterlight_walks.cjs main-pool` or use the [dev server instructions](../../WALKABLE_BOUNDARY.md).

| Trip | Out and back | Largest vertical step on either leg |
|---|---|---:|
| J2D through the bend and inner path to the deck | Pass | 4.9 cm |
| Street landing to terrace | Pass | 1.6 cm |
| Pink path to lawn | Pass | 0.4 cm |
| Guillermo to the landing and down Enrique’s stairs to the deck | Pass | 17.0 cm |

The player stops against the leaf from both sides and retreats. The test checks the adjoining fence, planter, west paving edge, remaining rails, stair cheeks and both basins. At the west stair foot the upper Jorge floor is more than two metres above the projected lower wall. The test rejects a lateral step between the levels. The terrace walk ends at (−34.85, 92), within the report’s 2 m destination radius. The pin at (−34, 92) itself stays blocked by the rail. The stair flight narrows beside the estimated planter near its foot. The test follows its clear side. Neither these tests nor the flood establish the true width or visual finish.

## Movement and controls

Afterlight uses Base's building parts, wall rings, holes, terrace clearance, registered ground offsets and passage heights. The authored scene retains its floors and collision. The fallback checks the visitor radius, excludes water and stops changes of level above 45 cm. The line clips movement regardless of whether it is drawn. The temporary terrain patch uses the existing Base map image. Unfinished surroundings still need their own scenery.

The player test walked the Loira road and beach in both directions and rejected all ten blocked samples in every build. It also matched the 53 protected mesh records from #750. The probe matched walkability at all 71 protected Afterlight camera positions. The ten protected-view tests passed. The stored capture check flags stale H1 on both fresh main and this branch. The historical images remain intact. Fresh pixel comparisons and a North Pool visual verdict remain open.

## Owner-approved estimate and measurement limits

[David's 29 December decision](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005) accepts this exact outline pending correction. The [registered pair](../../PLACEMENT_VERIFICATION.md#original-visit-boundary--791) binds the pre-existing overlay to its first movement use. The five questions about the entrance box, Gregorio junction, red roof, dunes and bridge remain open. The bridge-end photo request records the inferred closure. No physical placement, access or finish grade changes.

### Earlier packet at `d70c5b5f`

The boundary task covers `walkable_boundary.json:walkable-boundary`. The follow-up changes fallback collision beside `jorge_lane.json:jorge-lane-guillermo-paving`, `jorge_lane.json:jorge-lane-guillermo-planter`, `main-pool-ramp` and the generated terrace rails for `6364501UF1366S_part4`. No source footprint, surveyed height, gate or confidence grade changed. The two marked Apple Maps views, overlays, control errors and seven provisional segments remain as recorded in #783. No ring point moved. The boundary is subject to placement checks again and the task is in progress. The 59 placement tests passed. An existing graph cannot approve this new use.

[Earlier author packet and reviewer checklist](placement/comparison.md) · Before the owner decision, the rebuilt graph flagged missing verified placement. The author trace reproduces all 66 vertices and the runtime matches the overlay. The physical uncertainty of every section exceeds 2 m. Use this evidence for field correction. The renderer fingerprint predates #789 and the packet has no independent signature. [#793](https://github.com/daveyboyc/villacana-venture/pull/793) covers every stale generated file listed in the failed review.
