# Middle Pool · first north patio by the pergola

[Photo note #769](https://github.com/daveyboyc/villacana-venture/issues/769) · [Draft #774](https://github.com/daveyboyc/villacana-venture/pull/774) · [Wave 2 dispatch](../../resort-coverage/WAVE_2.md#dispatch-and-completion)

**Built in Afterlight · independent replay pending.** The first arch behind the white parasol has four closed louvred leaves and white wall lanterns. The private patio stays closed. Keep #769 open until Villacana checks David’s camera on the final head. [Unfinished PR preview](https://daveyboyc.github.io/villacana-venture/pr-774/afterlight?cam=H1&pose=-134.610,86.510,-8.70,-16.28&autostart=1&q=performance&t=golden)

## Builder comparison

| David’s saved camera | Main c054507e | Candidate ce90a973 |
| --- | --- | --- |
| Performance · golden | [Barred window](main/note-performance-golden.jpg) | [Patio doors](after/note-performance-golden.jpg) |
| Performance · midday | [Barred window](main/note-performance-midday.jpg) | [Patio doors](after/note-performance-midday.jpg) |
| Balanced · golden | [Investigation baseline](before/note-balanced-golden.jpg) | [Patio doors](after/note-balanced-golden.jpg) |
| Balanced · midday | [Investigation baseline](before/note-balanced-midday.jpg) | [Patio doors](after/note-balanced-midday.jpg) |

The [west](after/west.jpg) and [east](after/east.jpg) views show the opening beside the gate. Balanced foliage hides more of the right leaves than Performance. From [across the water](after/across.jpg) the first arch sits behind the low white wall. [H15](after/H15.jpg), [H16](after/H16.jpg) and the [reverse view for #770](after/control-performance-golden.jpg) retain the entry and pool. The shower and paving remain separate work.

[Camera readings](after/observations.json) cover 13 views. Performance before images were refreshed on c054507e. The Balanced before images are from the earlier investigation. The after run used one frozen frame per pose, resetting exposure and changing light in the same scene. Compare the geometry, allowing for differences in exposure and water. Performance uses touch emulation. No physical device test.

[Front plan](../../../src/pilot/areas/MP1/frontPlan.ts) · [Recess and joinery](../../../src/pilot/areas/MP1/fronts.ts) · [Generator](../../../src/pilot/scene/architecture.ts) · [Measured scene intersections](after/inspection.json)

* **Geometry.** The wall now wraps a shallow arch on edge 70. The generated ground window, reja, sill and backing plaster are gone. Keeping the original random draws preserves the upper window, angled shutters, downpipe and flowering climber. IMG_2341 shows the left lamp behind the small tree. IMG_2332 shows its counterpart to the right of the arch.
* **Estimates.** The arch spans 1.84 m, reaches 2.35 m above local zero and returns 170 mm into the wall. Four leaves, blade spacing, light positions and threshold profile are provisional. The clay top at 69 mm stands 47 mm above the tiles. Its 80 mm projection carries it past their rear edge by about 44 mm. A low oblique showing both feet and a tile of known size would help resolve the unseen joint. No Base, footprint, level or placement approval.
* **Support and occlusion.** At the marked offset a normal ray now finds a slat 129.6 mm inside the face, then dark timber. All 20 samples on the four leaves hit only wood. Both jambs are solid. At 50 mm from the wall the centre and both ends show clay, white riser and patio tile in order. All 1,620 indexed upper timber, glazing and terracotta vertex positions matched main.
* **Access.** The assembled Performance world rejected all 4,284 patio grid points including the public join test. No new route or change to collision. The hedge and parasol still obscure part of the opening from the path.

Reproduce with `node scripts/test_mp1_front.mjs` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium node docs/reviews/middle-pool-769/inspect.mjs c054507e`. The [scene comparison](inspect.mjs) loads the three original renderer modules in a separate Vite session. It compares indexed triangles so discarded procedural vertices cannot count. The [original investigation](https://github.com/daveyboyc/villacana-venture/tree/c0c8cc64/docs/reviews/middle-pool-769) and its independent review below apply to the baseline only.

**Checks and integration.** The MP1 test, typecheck, production build, Middle Pool checks, placement on regenerated evidence, source gate (six known failures) and scene gate (133 faults, none new or worse) passed on ce90a973. The scene retry used system Chromium because the bundled browser was absent. The original evidence check failed because the isolated build changed three indexes. Since [#793](https://github.com/daveyboyc/villacana-venture/pull/793), CI rebuilds generated evidence for testing and the bot publishes it on main after merge. See the [PR checkpoint](https://github.com/daveyboyc/villacana-venture/pull/774) for the latest checks and review status.

## Baseline investigation · c0c8cc64

The following records the original investigation before construction. The independent reviewer assessed the diagnosis only.

## Which opening

[David’s clean frame](https://github.com/daveyboyc/villacana-venture/blob/ca5e13a7c80be879fd83406c7a7a45f5d9e8b98b/feedback/play-notes/2026-12-29T10-45-28Z_elena-south_ajkz/clean.png) · [Marked frame](https://github.com/daveyboyc/villacana-venture/blob/ca5e13a7c80be879fd83406c7a7a45f5d9e8b98b/feedback/play-notes/2026-12-29T10-45-28Z_elena-south_ajkz/annotated.png) · [Camera and rays](https://github.com/daveyboyc/villacana-venture/blob/ca5e13a7c80be879fd83406c7a7a45f5d9e8b98b/feedback/play-notes/2026-12-29T10-45-28Z_elena-south_ajkz/note.json) · [Public camera](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-134.610,86.510,-8.70,-16.28&autostart=1&q=performance&t=golden)

David wrote “Patio doors are missing” on build `b746d65`. The Elena south label describes the player’s vicinity. Use the saved **753 × 1295** image dimensions, vertical FOV 78°, Y 1.622984 and the link pitch −16.28°. The JSON also records a 420 × 372 viewport and a rounded −16.2°. Those do not reproduce the stored portrait framing.

* [Registry](../../../src/pilot/data/registry.ts) and [Base skeleton](../../../public/map/skeleton.json) agree on `6265601UF1366N_part1`, zero-based edge **70 → 71**, (−134.17, 78.50) to (−138.19, 80.85). It is the last long face before the gate return, separated from edge 68 by a 0.283 m jog. Keep the other faces out of scope.
* At 4.65649 m long the face has **one generated bay**, index 0, centred at u = 2.32825 m, XZ (−136.180, 79.675). Project the marked glass hit (−136.102, 1.330, 79.636) minus corner 70 onto the unit edge and its pool-facing normal (dz, −dx) / length. It falls at u = 2.24122 m and +0.00570 m, consistent with the 6 mm outer glass face. The 87 mm difference from centre is where the ray landed, not a placement correction.
* The centre ray stops at foliage at 2.56 m. Another hits patio wood near (−134.565, 80.465). The [patio plan](../../../src/pilot/areas/MP1/patioPlan.ts) runs the other way from the gate, across several faces. Its first table and white parasol at (3.30, 1.55) transform to (−134.567, 80.445). Do not use that furniture position as the door centre.

## Photographic registration

| Source at repository resolution | What fixes the bay | Limit |
| --- | --- | --- |
| [IMG_2713](../../../public/photos-ref/IMG_2713.jpg) | From the west path, follow the pergola opening right past the small tree to the first shallow arch. The parasol crosses dark leaves. A white lantern is to the right, below the flowering band and first upstairs shutters. | The hedge above the low white wall cuts across the feet. |
| [IMG_2715](../../../public/photos-ref/IMG_2715.jpg) | At the fork the same tree partly covers the left jamb. Horizontal slats and vertical stiles are visible beyond the gate hedge. | Canopy across the head. The floor is hidden. |
| [IMG_2332](../../../public/photos-ref/IMG_2332.jpg) | Without the open parasol, the broad curved reveal and several tall dark leaves read together below the first upper opening. The next bay is beyond the lantern and divider. | A chair and clipped hedge obscure the threshold. |
| [IMG_2341](../../../public/photos-ref/IMG_2341.jpg) | Reverse oblique past the trunks shows a deep white return, reddish lip and short white riser by the small tree. | Only part of the sill is visible. The trunk and divider hide the joint at the leaves. |
| [IMG_2505](../../../public/photos-ref/IMG_2505.jpg) and [IMG_2679](../../../public/photos-ref/IMG_2679.jpg) | Looking back along the curved white wall, two tall trees and a clipped divider separate the near dining area from the gate-side parasol. | The nearer dining set belongs to a different bay. Parasol colour and deployment vary between photos and model. |
| [IMG_2193](../../../public/photos-ref/IMG_2193.jpg) | The grass break, wall termination and east-end openings locate the far side of the row. | Context only. Do not transfer that threshold height. |

**Confidence.** Strong evidence for this bay, dark louvres, a white recessed arch and a low tiled threshold. Full height is supported by the side return and other openings. No primary view measures the feet. None of the seven has a solved camera in [photo_poses.json](../../../data/photo_poses.json). A provisional comparison envelope is 1.6–1.9 m wide, crown 2.2–2.4 m above paving and four narrow leaves, based on the visible divisions and MP1’s existing shutter bays. Treat the 0.17 m reveal and a few centimetres of sill rise as test values only. Leaf articulation, width, depth and rise are unmeasured. No placement or height approval.

## Construction dependencies at baseline

[MP1’s north garden](../../../src/pilot/areas/MP1/northGarden.ts) reads [middle-pool-north-front-patio](../../../data/ground_plan_middle_pool.json) and the separate [middle-pool-north-terrace](../../../data/raised_terraces.json). The [patio renderer](../../../src/pilot/areas/MP1/patios.ts) draws the deck-side garden tiles at local Y 0.022. The +0.60 m soil strip under the hedge is a different surface. The two rear patio points project about 36 mm outside the wall plane. The standard MP1 sill extends only 20 mm outward. Probe that potential 16 mm gap at both jambs and the centre before accepting a sill. Preserve the floor, paths, pool, existing furniture and hedge.

[frontOn](../../../src/pilot/areas/MP1/frontPlan.ts) currently has no entry here. [architecture.ts](../../../src/pilot/scene/architecture.ts) seeds `detailFacade` with `-134.17,78.50`. The first draw (0.62781) produces a 0.60 m barred window at Y 1.25–1.85. Upstairs is a 0.90 m glazed window at 3.55–4.85 with angled shutters. The single-bay generator has no carriage lantern at b = 0. The photographed wall lantern needs an ownership check separate from the patio parasol.

**Matching just the ground door in the front plan would lose the upper opening.** The scene replaces the entire wall quad with [photographedFront](../../../src/pilot/areas/MP1/fronts.ts), rolls back generated facade indices and lanterns, and hides the generated climber while consuming its random draws. A generic upper MP1 window has a different head, bars and shutter angles. Preserve the exact upper assembly and account for the climber and downpipe before selecting a local adapter. Coordinate any shared hook first. Keep measured changes in shared data for both renderers.

[The existing test](../../../scripts/test_mp1_front.mjs) covers the split **south** front. On construction dispatch add north probes for both wall directions and adjacent false matches. Count distinct leaves, frames, sill and lantern owners before batching. Ray through each leaf near the foot, middle and crown, reject backing plaster, old grille and duplicate glass, and require solid jambs. Compare the upstairs mesh and both shutter angles to baseline. Probe the assembled scene as well as the local builder so procedural duplicates cannot pass. Repeat the private boundary and #770 control.

[Wave 2 #746](https://github.com/daveyboyc/villacana-venture/issues/746) needs #748 inventory and #750 protected views, then #755 ranking and a disjoint assignment under #757 or a follow-up. This audit reserves only this evidence directory. #741 is on main. #742 holds patioPlan.ts, patios.ts and shared surroundings. #696 touches shared architecture, #775 covers #765 in Cervantes, and #771 owns the notes ledger. Recheck ownership before changing anything. No routes claimed.

## Matched browser views before construction

[Independent verdict](independent/verification.md) · [Camera readings and probes](before/observations.json) · [Capture script](capture.mjs)

| Camera at X −134.610, Z 86.510 | Midday | Golden |
| --- | --- | --- |
| #769 Balanced | [Facing the patio](before/note-balanced-midday.jpg) | [Facing the patio](before/note-balanced-golden.jpg) |
| #769 Performance | [Facing the patio](before/note-performance-midday.jpg) | [Facing the patio](before/note-performance-golden.jpg) |
| #770 Balanced | [Facing the pool](before/control-balanced-midday.jpg) | [Facing the pool](before/control-balanced-golden.jpg) |
| #770 Performance | [Facing the pool](before/control-performance-midday.jpg) | [Facing the pool](before/control-performance-golden.jpg) |

All eight use a fixed 753 × 1295 portrait camera with vertical FOV 78°, DPR 1 and eye Y 1.622984. Performance uses emulated touch. The #770 control turns to 117.08°, −19.03° with the same fixed eye to isolate direction. Its separate save has 6.6 mm less breathing height. The pool edge, paired uprights and ring are controls only.

The grille is easiest to see on golden Performance. Balanced puts more of the flowering climber across it. In both lights the projecting tiled ledge is well above the hedge. The [west view](before/west.jpg) includes the gate and upper shutters. Check it beside the [east view](before/east.jpg) and [across the water](before/across.jpg). Keep [H15](before/H15.jpg) for the entry and [H16](before/H16.jpg) for the pool. These five landscape controls use Balanced midday at 1200 × 750, 62°. The [low view](independent/v-performance-low.jpg) demonstrates why a public shot alone cannot establish contact at the sill.

At 87 mm from bay centre a wall-normal ray starting 0.50 m out meets plaster at 0.50 m for Y 0.10, 0.65 and 2.05. At Y 1.33 and 3.84 the ray meets glass at 0.494 m and backing plaster at 0.50 m. Preserve the upper control. From the saved eye to Y 0.10 the first hit is foliage at 2.92 m. A low public sightline will miss defects in the wall behind it.

The [independent probe](independent/runtime.json) rejected all 4,284 sampled points within the mapped tiled patio. Both lateral approaches stopped and allowed a return. The saved pose also stops on approach, earlier than the visible hedge. No public route is implied by this opening.

## What Base supplies

[Layout](base/layout.jpg) · [Details](base/details.jpg) · [Small-screen Details](base/small.jpg) · [Mesh bounds](base/base.json) · [Inspect comparison script](base.mjs)

There is no traced ground door for edge 70. [Base](../../../src/slice.ts) uses the building mass in Layout. The [facade kit](../../../src/facade-kit.ts) in Details exports two **generated** parts at the same XZ (−136.170, 79.692). The export lacks storey. Subtracting the building datum (0.696222 m) from the observed world bounds puts the shutter-window at Y 0.930–2.400 and the shutter-door at Y 2.940–5.395. The latter belongs upstairs. At 640 CSS pixels wide the [flat fallback](../../../src/slice-buildings.ts) produces two 1.15 × 1.80 m planes, centred at Y 1.30 and 4.30 before terrain offsets. Both are windows. A match by XZ alone would give false credit for the missing door.

## Reproduction and limits

From the repository root after `npm ci`, use fresh output directories. The current Afterlight capture uses port 4768. Base and the mesh comparison each use 4769, so run those separately. Both capture scripts use Chromium and Mesa llvmpipe. The Base comparison retains the model’s standing surface and eye Y 1.798184. Captures are diagnostic and do not measure physical phone performance.

```sh
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node docs/reviews/middle-pool-769/capture.mjs ../replay-769
node docs/reviews/middle-pool-769/base.mjs ../base-769
```

The starting main was `29c99b4b`. Reservation `9f14d785` has the identical tree. The independent reviewer rendered that checkout before reading and accepting the identification at `1b4f7d59`. Their findings are in `b6602e77`. All subsequent changes are evidence only. No shared rendering change triggered North Pool review. No after frames, upgraded frontage test or construction verdict exist. Refresh this baseline on the dispatched revision before building.

## Checks on the unchanged runtime

| Command | Result |
| --- | --- |
| `python3 scripts/photo_loop.py --area middle-pool` and `python3 scripts/audit_wall_candidates.py --area middle-pool` | Three solved area cameras, 39 needing work or a limitation. Existing west-front gap is separate. |
| `node scripts/test_mp1_front.mjs` and `python3 scripts/check_middle_pool.py` | Passed for the existing scope. Neither catches this missing north door. |
| `python3 scripts/geometry_check.py --area middle-pool` | Passed with a known 0.12 m² south gate surface clash at (−128.6, 103.9). |
| `node scripts/check_afterlight_walks.cjs middle-pool` and `node scripts/check_afterlight_walks.cjs elena` | Both passed. Middle Pool recorded 1,653 route and 432 stone samples, zero blocks, steps, gaps or leaks in its circuit. |
| `npm run typecheck` and `npm run build` | Passed, including reference and dashboard checks. Vite warned about legacy script tags and large chunks. |
| `python3 scripts/check_placement_changes.py --base origin/main` | Passed. No geometry edits or placement credit. |
| `python3 scripts/geometry_check.py --only source` and `python3 scripts/geometry_check.py --only scene --base origin/main` | Passed baseline gates. Six known source failures, 133 scene faults and zero new or worse. |
| `npm run test:layout` | First run under SwiftShader timed out waiting for reference pins. Retried with the same test using Mesa Chromium. Passed 21 routes both ways, 482 segments, 224 Dalí samples and both gate states. |
| `npm run test:afterlight` | All eight suites passed. Joins reached 116,704 grid points. P2E remains excluded. |

The first SwiftShader screenshot run stalled and was stopped. The Mesa capture completed. The dev server warned about imports of public/map/skeleton.json. The Afterlight run reported no page exceptions. For the Layout retry the Chromium launcher used the Mesa options in [the MP1 helper](../../../scripts/pilot_MP1_views.cjs) with two software threads.

The original evidence handoff was at c0c8cc64. Construction resumed from c054507e for #769 by direct request. The updated review above supersedes that handoff.

**Workflow lesson.** Include storey and observed vertical bounds in the inventory key for stacked openings. Use edge 70 as a negative test. An upstairs shutter-door sharing the window’s XZ must never satisfy a missing ground door.
