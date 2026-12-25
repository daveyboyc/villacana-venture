# #393 · Barraka · Connect the Paseo to the beach

[Issue](https://github.com/daveyboyc/villacana-venture/issues/393) · [Plan](plan.svg) · [Camera poses](../../../../src/pilot/areas/B3/views.ts) · [Return from sand](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=B3B&t=midday)

Codex C1, pilot baseline 05b29ba8dfa61f5e3efacdf1ed8a382f440e4500. Provisional B3 joins the existing P2 coastal scene at its Picasso end, with no scene reload or new sound engine. It does not connect to the inland pilot or count toward verified route totals.

## Evidence and scope

Reviewed [#136](https://github.com/daveyboyc/villacana-venture/issues/136), [#102](https://github.com/daveyboyc/villacana-venture/issues/102), [prior original-photo review](../../barraka-planter-placement/independent-source-review.md), the local photo copies, reference model and Esri map. Open plan.svg locally for the linked aerial. Coordinates are metres east and south. No solved pair or held-out points establish the new apron or end. Phone pins stay unchanged. Dimensions are estimates, with several metres of possible error. No measured placement approval is claimed.

| Camera and source | Observation and remaining difference |
| --- | --- |
| B3 · IMG_2616 | The green boards meet pink paving, with the planter on the left facing inland. Potted plants by the wall and the shelter left of the sign are absent. |
| B3A · IMG_2346, 2347, 2223 | Two planted tiers, boat beyond and aisle on the viewer's right. The sign at (36,102) and boat at (39,105.7) use the corrected NE flank. The lower lettering is partly hidden. Foliage reads dark and sparse. |
| B3B · IMG_2615, 2618 | Reverse diagnostic from sand. 2615 looks seaward. The NE wall sits left on return. 2618 shows three groups of three, two vents below the band and a black door. The pilot overrides the shared six-window approximation locally. Stacked beds and exact window stations remain open. |
| B3C · IMG_2347, 2225 | Sea visible over sand. The timber endpoint is conjectural. The paired cream wooden beds are distant context. They cannot stand in for the blue and white plastic rows in 2223. |
| B3D · IMG_2604, 2482, 2631 | Red awnings, glass shopfront, palms and grass. Opaque treatment keeps the interior closed. Verge extent, dry patches and planting are approximate. Roped lounge omitted pending a corrected trace. |

[Comparison](views.jpg) shows B3 through B3D in order, before, midday and golden hour. All use 62° vertical FOV. Before uses P2 at baseline with camera moves to the future poses and its own ground query. Poses are interpretive, without camera calibration.

## Join and levels

P2 station 64 at (28.87,96.28), y −1.939, leads southeast at 156° across a pink apron to (31,101), y −1.940. A timber header laps the first board by 12 mm. The 1.65 m aisle runs at 140° via (36,107), y −1.745, to (43,115), y −2.002, then sand at (45,117.25), y −2.090. Timber courses originate at the header with a pitch up to 230 mm. The apron has no asserted grid. Centre clearance is ±0.78 m on the apron, ±0.72 m on timber and ±1.35 m on the short sand spur. The public route stops before open beach exploration. No restaurant entry, gate or invented passage.

Elevations are relative to the middle deck, sampled from rendered surfaces. The intermediate rise follows existing triangles. The low-confidence beach-fall entry in levels_survey estimates 1–2 m over 30–50 m to water. It does not constrain individual boards. The lidar_check survey uses a 1 m ground grid and older 2 m roof data. The older roof high of 3.67 m conflicts with the photo-derived 4.8 m parapet. Keep the registry ring and the latter model height pending measurement.

B3 owns a reciprocal request from the sand looking inland along the entire aisle, including the door, sign and first plank, plus a scaled side view of the last board and a level profile across both joins. Retest at B3, B3B and B3C. The frontage source owner should check the rope and terrace against a square-on view from the Paseo before adding furniture. X3 owns any continuation into Picasso.

## Reproduction

Use Vite at PILOT_BASE, with PLAYWRIGHT_CHROMIUM_EXECUTABLE pointing to Chromium. Run node scripts/pilot_B3.cjs, node scripts/pilot_P2_route.cjs and node scripts/pilot_elena.cjs. Use npm run test:layout, npm run build, restore generated outputs and run python3 scripts/check_placement_changes.py --base origin/main.

The first pass caught a 67 mm header discontinuity. With the lap, 1,248 samples across three tracks gave a maximum 34.6 mm change. Rendered floor rays agreed within 1 mm. The player returned from B3B and retraced the route without teleporting. Tile, deck and pebble footfalls share the P2 surf bed. P2 passed 4,406 samples with maximum 25.9 mm change. Chromium SwiftShader verifies behaviour only. Physical phone, desktop frame budgets and acoustic quality remain pending.

The boardwalk, facade, beach verge, Paseo details and wall source checks pass. Two unchanged checks fail outside this span. check_barraka_frontage.py places the first rope post 3.30 m from the path against a 1.90–2.50 m constraint. check_picasso_beach_lane.py expects a literal details-only source string in the reference app. Neither assertion was altered.

## Independent review

The bottom row of the comparison shows the header, bend and sand from low obliques. Midday and obliques were captured before the hidden backing correction, golden hour after. The displayed board meshes did not change.

* Accuracy reviewer A (/root/resume_c1/accuracy) passed provisional gates 1–5 on 8f85663, then rechecked the corrected B3 source blob 2667c1c. The 27.57 mm overlap covers a 19.88 mm wedge at the outer edge. A prioritises the reciprocal camera pair before extending the aisle.
* Construction reviewer B (/root/resume_c1/construction) held 8f85663 after finding a 61 mm jump at (35.473,107.460). The revised underlay and 765-point regression sweep fixed it. B passed the corrected blob 2667c1c and test 4c5f020 on retest. All 2,295 fine samples across header, bend and end were walkable, with a maximum change of 19.1 mm at the sand. From B3B to (25,99.2) with sound on and back muted, maximum eye lag was 18.1 mm. B3 should trim the exposed planter footing and weather the face. Recheck at (32.65,102.8), yaw 82°, pitch −8°, eye 0.72 m.
* Layout browser test reproduces the PRD baseline South Dalí approach rise failure of 0.16 m. No Dalí geometry or survey changes. Integration approval belongs to the exact candidate review on the PR.

The reviewed correction is eb78127fac2b1046cf9d4e901f0b314ad2a5635c. Build, placement and Elena regression passed. Elena used a stable server after hot reload interrupted the first runs.
