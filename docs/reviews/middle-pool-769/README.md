# Middle Pool · first north patio by the pergola

[Photo note #769](https://github.com/daveyboyc/villacana-venture/issues/769) · [Draft #774](https://github.com/daveyboyc/villacana-venture/pull/774) · [Wave 2 dispatch](../../resort-coverage/WAVE_2.md#dispatch-and-completion)

**Evidence only.** The saved view shows a small barred window where the photos show dark louvred patio doors. The model is unchanged. Keep the note open and the patio private.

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

## Construction dependencies

[MP1’s north garden](../../../src/pilot/areas/MP1/northGarden.ts) reads [middle-pool-north-front-patio](../../../data/ground_plan_middle_pool.json) and the separate [middle-pool-north-terrace](../../../data/raised_terraces.json). The [patio renderer](../../../src/pilot/areas/MP1/patios.ts) draws the deck-side garden tiles at local Y 0.022. The +0.60 m soil strip under the hedge is a different surface. The two rear patio points project about 36 mm outside the wall plane. The standard MP1 sill extends only 20 mm outward. Probe that potential 16 mm gap at both jambs and the centre before accepting a sill. Preserve the floor, paths, pool, existing furniture and hedge.

[frontOn](../../../src/pilot/areas/MP1/frontPlan.ts) currently has no entry here. [architecture.ts](../../../src/pilot/scene/architecture.ts) seeds `detailFacade` with `-134.17,78.50`. The first draw (0.62781) produces a 0.60 m barred window at Y 1.25–1.85. Upstairs is a 0.90 m glazed window at 3.55–4.85 with angled shutters. The single-bay generator has no carriage lantern at b = 0. The photographed wall lantern needs an ownership check separate from the patio parasol.

**Matching just the ground door in the front plan would lose the upper opening.** The scene replaces the entire wall quad with [photographedFront](../../../src/pilot/areas/MP1/fronts.ts), rolls back generated facade indices and lanterns, and hides the generated climber while consuming its random draws. A generic upper MP1 window has a different head, bars and shutter angles. Preserve the exact upper assembly and account for the climber and downpipe before selecting a local adapter. Coordinate any shared hook first. Keep measured changes in shared data for both renderers.

[The existing test](../../../scripts/test_mp1_front.mjs) covers the split **south** front. On construction dispatch add north probes for both wall directions and adjacent false matches. Count distinct leaves, frames, sill and lantern owners before batching. Ray through each leaf near the foot, middle and crown, reject backing plaster, old grille and duplicate glass, and require solid jambs. Compare the upstairs mesh and both shutter angles to baseline. Probe the assembled scene as well as the local builder so procedural duplicates cannot pass. Repeat the private boundary and #770 control.

[Wave 2 #746](https://github.com/daveyboyc/villacana-venture/issues/746) needs #748 inventory and #750 protected views, then #755 ranking and a disjoint assignment under #757 or a follow-up. This audit reserves only this evidence directory. #741 is on main. #742 holds patioPlan.ts, patios.ts and shared surroundings. #696 touches shared architecture, #775 covers #765 in Cervantes, and #771 owns the notes ledger. Recheck ownership before changing anything. No routes claimed.
