# Independent review of the coverage refresh · #594

**TLDR.** Pass for the refreshed audit inputs and [builder review](../README.md) at `133b0a1ff8578f6c1d52333eaf4a6be480e09eae`. The combined report accepts the evidence and still reports incomplete coverage. I compared the evidence commit `88efe0efe7b7f78fe1c14b9d96f33c4e11c4711a` to the independent capture tree. Only the walk report, the view baseline and its 46 images changed.

I checked the detached tree at `e1b00f70` on port 4694 against main `4c5d650c`. The runtime is identical on these two commits. I opened the 14 original 1200 × 1600 photographs listed below before looking at the new builder review. The old images show the #553 baseline before the renderer work. The independent images show the current renderer. This review concerns audit inputs only. It grants no area, placement, access or device approval.

## Base inventory

I ran [the exporter](../../../../scripts/coverage/base.cjs) in a separate Chromium session with Mesa. My full export and the builder's match exactly after removing the three run fields (`timestamp`, `revision`, `base`). I checked the input digest against this tree. I also recomputed the [manifest](../../../coverage/report/inventories.json) from both archived exports. For each I first verified the old key, then replaced the input digest and added [surfaces.ts](../../../../src/pilot/render/materials/surfaces.ts#L4) to the four source input lists for `cervantes_garden_door.json`. That file is imported directly. These substitutions alone reproduce both new hashes. No component, instance, alias, finding or gap had to be changed.

| Representation | Old key prefix | New key prefix | Components | Layout | Details |
|---|---|---|---:|---:|---:|
| Crossed cards, also seen in both fresh runs | 80bd4beb | 3b882ea7 | 16,804 | 7,183 | 1,008,360 |
| Loaded models, checked from the #554 archive | 27f1ed1f | d7984a5b | 16,808 | 7,183 | 1,008,364 |

There are still 892 source features and 1,385 named records. The 352 unmatched sources and 9,804 unmatched components remain findings. These counts cannot establish physical parity.

## Eye-level comparisons

I used the current named cameras in [Afterlight](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&q=performance) at midday and Performance quality, 800 × 450 at DPR 1. Poses are actual X, Y, Z in metres, bearing and pitch in degrees with 62° vertical field of view. The poses matched within 2 cm and 0.2°. Original photos have different lenses and framing.

| Original | Before | Independent | XYZ · bearing, pitch | Visual check |
|---|---|---|---|---|
| [2520](../../../../public/photos-ref/IMG_2520.jpg) | [#553](../../coverage-553/H1-midday.jpg) | [H1](H1.jpg) | -155.33, 1.7533, 38.82 · 240.29, -10 | Pebble flower, staggered inserts, pots, recesses and arch survive. Bright gates beyond are hard to distinguish. Keep their spacing open. |
| [2537](../../../../public/photos-ref/IMG_2537.jpg) | [#553](../../coverage-553/H9-midday.jpg) | [H9](H9.jpg) | -158.1, 2.107, 42.68 · 330.29, -13 | Shutter slats now stand out beside the recessed door, tiled sill and step. I cannot see the photographed number 22. |
| [2459](../../../../public/photos-ref/IMG_2459.jpg) | [#553](../../coverage-553/H2-midday.jpg) | [H2](H2.jpg) | -153.56, 1.62, 38.15 · 240.29, -21 | Three white risers on the left and red ramp on the right. Tread colour changed. The ramp texture looks smoother than the photograph. |
| [2800](../../../../public/photos-ref/IMG_2800.jpg) | [#553](../../coverage-553/H12-midday.jpg) | [H12](H12.jpg) | -145.35, 1.62, 52.76 · 308, -4 | Name tiles, lamp, fan palms and flowering canopy mark the corner. This angle does not establish the bed return or drain location. |
| [2286](../../../../public/photos-ref/IMG_2286.jpg) | [#553](../../coverage-553/H11-midday.jpg) | [H11](H11.jpg) | -151.8, 1.62, 56.7 · 239, -11 | Visible grate, sloping left tiles and three steps at right. The photo has denser planting along the right wall. |
| [2974](../../../../public/photos-ref/IMG_2974.jpg) | [#553](../../coverage-553/H6-midday.jpg) | [H6](H6.jpg) | -153.77, 1.62, 38.905 · 325, -8 | The pillar now has visible horizontal bands. Lamp, gate and red ramp corner remain. The grille and planted edge on the left are less distinct than in the photo. |
| [2444](../../../../public/photos-ref/IMG_2444.jpg) | [#553](../../coverage-553/X3A-midday.jpg) | [X3A](X3A.jpg) | -88.5, 1.3471, 19 · 59, -8 | Raised white planter faces the downpipe and grille. The lane still looks very dark beside the car park. |
| [3202](../../../../public/photos-ref/IMG_3202.jpg) | [#553](../../coverage-553/X3B-midday.jpg) | [X3B](X3B.jpg) | -75.2, 1.2296, 11 · 239, -10 | The pollard, lamp and covers mark the junction. The lawn-side hedge goes dark down to the ground where IMG_3202 shows a longer white return. Keep this unresolved. |
| [2336](../../../../public/photos-ref/IMG_2336.jpg) | [#553](../../coverage-553/E2-midday.jpg) | [E2](E2.jpg) | -110.778, 1.68, 80.6073 · 59.6, -11 | Tiled lane, lawn and lamps remain. Repetitive hedge shapes, ball-like tree and blank walls lack the photographed detail. |
| [2504](../../../../public/photos-ref/IMG_2504.jpg) · [2340](../../../../public/photos-ref/IMG_2340.jpg) | [#553](../../coverage-553/E2A-midday.jpg) | [E2A](E2A.jpg) | -100.421, 1.48, 74.5372 · 239.6, -12 | The opening is visible beyond the left hedge. Missing pool garden backdrop, sparse right lawn and simplified frame compared with the open iron leaf and curved cap in IMG_2340. |

I used Inspect's comparison camera from [the view recorder](../../../../scripts/coverage/views.cjs), with the same X, Z, yaw, pitch and lens. Each renderer keeps its own standing height. Neither the Y differences nor the apparent sizes of objects in the photos establish a level error. There were no page or image errors during these captures.

| Base camera | Layout | Details | Actual Y in both modes | Visual check |
|---|---|---|---:|---|
| H1 | [Floor](H1-layout.jpg) | [Pots](H1-details.jpg) | 2.4823 | The mat and inserts survive both modes. Doors and arch line up along the corridor. Gate leaves look shut in Base. |
| H11 | [Steps](H11-layout.jpg) | [Beds](H11-details.jpg) | 2.2499 | Three risers, left ramp and grate remain. The bed has more exposed soil than in the photograph. |
| X3B | [Planter](X3B-layout.jpg) | [Hedge](X3B-details.jpg) | 1.8296 | Short white end below hedge. Dark cuts on either side of the near path and the extra steps at right remain questionable against 3202. |
| E2A | [Lane](E2A-layout.jpg) | [Garden](E2A-details.jpg) | 1.4313 | Base includes the background beyond the gate and a hedge across the lawn that the visitor view lacks. |

I also requested [Inspect Afterlight lighting at E2A](E2A-light.jpg). The canvas reported `light=afterlight` and `details=done`, but no finish flag and the view still looked like daylight. I used the visitor page above to judge Afterlight. I did not treat a lighting flag as proof of the finish.

## Travel checks

I used MP2R with the visitor HUD, midday and Performance quality. I set targets 0.81 m either side of the Eva line, moving from the pool towards Eva, bearing 59.62675°, pitch −19°. The separate MP2 threshold probe faces 238.55904°, pitch −19°. I used W then S on a 480 × 320 desktop viewport and the upper then lower touch stick on a 360 × 512 emulated phone. The small movement captures use half-resolution rendering. I sampled the player and ground, the transition state and a downward ray against the visible scene at animation frames. A retreat here means backing away in the same session.

| Input and route | Entry XYZ | Far side or stop XYZ | Return XYZ |
|---|---|---|---|
| desktop-eva | [-115.739, 1.624, 83.515](desktop-eva-entry.jpg) | [-114.345, 1.684, 82.697](desktop-eva-end.jpg) | [-115.676, 1.624, 83.478](desktop-eva-return.jpg) |
| desktop-threshold | [-122.268, 1.619, 110.739](desktop-threshold-entry.jpg) | [-123.396, 1.624, 111.463](desktop-threshold-end.jpg) | [-122.199, 1.623, 110.731](desktop-threshold-return.jpg) |
| touch-eva | [-115.739, 1.624, 83.515](touch-eva-entry.jpg) | [-114.157, 1.679, 82.587](touch-eva-end.jpg) | [-115.978, 1.618, 83.654](touch-eva-return.jpg) |
| touch-threshold | [-122.268, 1.616, 110.739](touch-threshold-entry.jpg) | [-123.429, 1.616, 111.422](touch-threshold-end.jpg) | [-122.007, 1.622, 110.553](touch-threshold-return.jpg) |

**Eva.** At 62° desktop and 78° touch, travel switched from Elena to Eva and back, without a reset. All four legs paused in the transition state. Nearest active samples were within 0.004 and 0.073 m of the targets on desktop and 0.027 and 0.081 m on touch. The table records the stopped cameras, including touch overshoot of 0.214 and 0.276 m. Local ground changed from 0 to 0.06 m and back. Bare ground and plain facades visible through the gate become hedges, grass and a tree after crossing. Keep this discontinuity red even though the visitor can cross.

**MP2 negative control.** [IMG_2334](../../../../public/photos-ref/IMG_2334.jpg) shows an open double gate and a separate side entry between raised beds. I tested the restricted side entry. Both approaches stopped at the white face between the planters 1.34 m (desktop) and 1.35 m (touch) along a 2.45 m probe. Backing away worked. This stop is expected. A breach would be a defect. The photo cannot confirm the exact recess depth or justify a blank wall.

**Scope of the walk report.** I compared `3c8ac197` with main. The input digest matches the current walk probe. All 232 nodes and 22 destinations are unchanged. Of 202 edges, four previously untested joins (Picasso, Teodoro, lawn and promenade) now have interrupted travel in both directions, like Eva. All ten public directions still fail continuous travel. I found no unsupported active samples in those traces. The other previous outcomes are preserved.

[IMG_2664](../../../../public/photos-ref/IMG_2664.jpg) faces down Silvia toward an arch. Keep the reported blockage and unavailable reverse open until views from the Patricia end and back are available. [IMG_2297](../../../../public/photos-ref/IMG_2297.jpg) shows a closed gate beside mesh fencing. Dalí remains unknown even though the probe passes with a defect in each direction. Neither location was part of my own movement sample.

No page or HTTP errors appeared on the walks. I saw no unsupported active sample against the 12 cm threshold. The largest sampled stride was 0.210 m desktop and 0.172 m touch. Samples during loading are inconclusive. These are shared-host Chromium checks with emulated touch only.


## Evidence check at 88efe0ef and final review at 133b0a1f

I ran `node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json` and verified all ten cameras, both browser profiles and their capture checksums. All 18 camera records in my sample (ten midday and four pairs in Base) match the [refreshed baseline](../../../coverage/views/baseline.json) exactly. I checked the midday and golden views and the crossing and saved-note images. The [Eva approach](../captures/desktop-eva.jpg) still shows a bare lawn where the [pool-side view](../captures/desktop-pool.jpg) loads the garden.

Compared with #553, all 40 matched camera records stayed fixed. All 20 Afterlight image hashes changed. Three Base files changed, H11 Details and both E2A views. Their mean absolute RGB channel differences from #553 were at most 0.005 on a 0–255 scale. [H9 Layout](../captures/H9-layout.jpg) and [H9 Details](../captures/H9-details.jpg) remain single colours, so both are unverified.

Both profiles completed three Eva round trips. All 12 legs showed the loading veil. The longest recorded veil was 38.999 s desktop and 38.537 s touch. The short desktop turn still failed, while sustained input and the swipe changed the heading. Both reopened the saved note at X −155.195, Z 34.840 and bearing 179.4°. These shared-host times cannot establish target device performance.

I ran `npm run audit:coverage -- --base /workspace/scratch/zones/base594.json` from the candidate with the full verified inventory. Input validation passed with review fingerprint `5fb3abc98cb2c67a606530bb61d252312539b07206569fa39e2ba299b7d709f6`. The global report keeps 0/892 approved matches, zero exclusions, 0/10 uninterrupted public directions, 218 unknown access records, 196 edges with untested directions, 11 unplaced records and 11,478 findings. Public destinations remain unassessed and Elena finish remains unverified.

The final checkout added the builder review and #596 handover material only. I repeated the view validation and combined report at `133b0a1f` with the same fingerprint and totals. All 13 walk and view fixtures passed. The builder's comparisons agree with my checks. In particular, the six ground changes exceeding 25 cm occurred at build changes. Picasso changed by 0.6434 m outward and 0.6499 m back. These are scene readings. They do not establish a physical step. The reported 194 wholly untested edges plus the two unavailable reverse starts explain the combined report’s 196 edges with untested directions.

**Next action.** The coordinator should finish the merge and deployment checks before using this refresh for #561. Keep the Eva transition, H9 obstruction and other open findings visible in area reviews.

**Possible lesson.** A camera can reach the expected pose and still return a single colour. Check the pixels as well as the pose when refreshing an audit.
