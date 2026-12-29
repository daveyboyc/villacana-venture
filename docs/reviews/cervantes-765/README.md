# Cervantes at Calle Miguel · #765

**P1 · Photographic investigation on 29c99b4b. Construction pending.** The first exterior bay on the Elena side of the arch should have a tall projecting grille, terracotta sill and white base. The generated two-leaf entrance occupies that bay. The planter stops without a transverse return and the generated plants continue across the threshold. Keep the timber pairs inside Miguel.

[David’s note and original PNGs](https://github.com/daveyboyc/villacana-venture/tree/ca5e13a7c80be879fd83406c7a7a45f5d9e8b98b/feedback/play-notes/2026-12-29T10-43-01Z_cervantes_2u3z) · [Afterlight replay](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-171.716,68.125,91.59,-23.79&autostart=1&q=performance&t=golden) · [Prior area audit](../../coverage/areas/cervantes/README.md)

## David’s camera · before

| [Midday](saved-753-midday.jpg) | [Golden](saved-753-golden.jpg) |
|---|---|
| ![Midday, door and open planted end behind the covers](saved-753-midday.jpg) | ![Golden, same open end beside Miguel](saved-753-golden.jpg) |

Both full canvas frames use the saved position (−171.7161379, 2.2222120, 68.1253008) and direction from note.json, yaw 91.594946°, pitch −23.822413° including the saved tilt. Performance, 753 × 1295, 78° vertical, headless Chromium 158, H1, motion off. The capture harness drew on demand and used the time selector for each pass. In both lights the leaves cross the threshold and the white rim ends beside the narrow lid. Pale striping is visible on the door. Remove the whole generated assembly and check for remaining overlapping faces when dispatched. The independent link replay below uses the rounded pose.

The [low midday](low-753-midday.jpg) and [low golden](low-753-golden.jpg) frames show the gap from the top of the kerb across to the tiled doorstep. The [reverse midday](reverse-753-midday.jpg) and [reverse golden](reverse-753-golden.jpg) frames place that doorstep outside the pier. The signed mouth, pot and second timber edge are deeper in the scene. These four Performance captures use the same portrait setup and the poses in panels 2 and 3 below.

### Performance comparisons · six cameras, two lights, two sizes

Each sheet retains the native frame sizes. Midday is on the left and golden on the right. The six portrait originals above and these 18 frames cover all 24 before views. The capture log confirmed Performance, the selected light and a walkable origin at every pose. The viewport determines the vertical field of view for these lit renders.

| Sheet | Rows from top | What to preserve |
|---|---|---|
| [Desktop approach](desktop-approach.jpg) · 1280 × 720, 62° | Saved, low, reverse | The three lids and tiled entrance meet beside the kerb. The white bands across the false door change with angle. Protect the pot inside the arch and the separate small grille. |
| [Portrait controls](portrait-controls.jpg) · 753 × 1295, 78° | H18, H4, H5 | At H18 the pier separates the erroneous leaf from the true recessed doors. H4 shows the mat, bench and lane. At H5 the pots flank the way back. |
| [Desktop controls](desktop-controls.jpg) · 1280 × 720, 62° | H18, H4, H5 | The wider H4 and H5 frames show both opposing pairs. The pendant and arch remain visible from the return. The golden beam crosses the patterned floor. |

## What registers the opening

| Source | Observation and limit |
|---|---|
| [1 · IMG_3094](../../../public/photos-ref/IMG_3094.jpg) | Looking towards Elena, two broad lids followed by a shorter ribbed cover sit on plain square paving. Across the grey strip the inset tiles start at the pier. A potted palm sits under the arch. Just beyond its foot, beneath the wall lantern, a tall dark grille projects above a red sill on a stepped white plinth. A second grille follows. Paving is visible at the near plinth. |
| [2 · IMG_2468](../../../public/photos-ref/IMG_2468.jpg) | Reverse towards Dalí. The arch, two large lids, potted shrub, lantern and barred fronts are on the left, banana and striped bed on the right. The windows receding towards Dalí are the **other** flank. They corroborate the construction type, without fixing the east sill or proving a symmetrical return. |
| [3 · IMG_2469](../../../public/photos-ref/IMG_2469.jpg) | Inside the arch, the pots, vent and numbered CALLE MIGUEL plaque precede a recess and timber pair. Patterned paving separates them from the lane. |
| [4 · IMG_2288](../../../public/photos-ref/IMG_2288.jpg) and [5 · IMG_2541](../../../public/photos-ref/IMG_2541.jpg) | Both pairs face one another inside the passage. The pendant, dark pebble rectangle, right bench, smaller barred windows, far arch and planted lane give the depth order. Preserve these views even where the rendered fittings differ. |
| [6 · IMG_2545](../../../public/photos-ref/IMG_2545.jpg) | An enclosed white planter, tree, drain and round lid in the inner tiled lane. Useful as a construction example only. Its rectangle cannot determine the exterior bed. |

The saved clean and annotated frames show the same unobstructed target, with a location label in the annotated image and no highlight box. Build b746d65 recorded a timber hit at (−167.507, 0.363, 68.243). Use the PNG extent 753 × 1295 and vertical 78°, not the 420 × 372 drawer viewport. A ray through the low panel identifies the mesh. It does not measure ground level.

## Model inventory

![Local plan comparing the registry edge, generated frontage, kerb, plants, covers and saved ray](plan.svg)

Coordinates are metres east/south. W1 station s increases from Dalí towards Elena, o is positive towards the houses on this side. The generated lane's accumulated distance runs the other way. Numbers below identify current model parts only. They are local selectors for #748, pending canonical part IDs.

| Owner and identity | Finding on main |
|---|---|
| [Base registry](../../../public/map/skeleton.json) · `base:building:6265801UF1366N_part5`, zero-based outer edge 29 | Two floors. (−170.31,68.49) → (−165.96,65.93), length 5.047. In W1 coordinates (27.912,0.653) → (32.959,0.681). Edge 30 steps back to o 1.104, edge 31 continues east. The adjacent one-storey `6265801UF1366N_part4` occupies the notch. Neither is a registered Miguel cut in [passages](../../../data/passages.json). Keep #157 and #158 open. |
| [Base façade kit](../../../src/facade-kit.ts) and [slice](../../../src/slice.ts) | No traced part5 edge 29 in [facade_kit](../../../data/facade_kit.json) or [frontage divisions](../../../data/frontage_divisions.json). Ordinary desktop Details computes one ground shutter-window candidate at (−168.145,67.193), hash 0.523. Layout and narrow screens use separate rules. Neither the distant [plain face](../../../data/plain_fronts.json) nor [pool-facing records](../../../data/middle_pool_west_fronts.json) describe this bay. Do not transplant a Base kit door or infer a portal from this footprint. |
| [Afterlight architecture](../../../src/pilot/scene/architecture.ts) · clipBuffers → buildArchitecture → detailFacade | Union and lane clearance at 1.90 m plus the Miguel cut create a new 8.10654 m edge (−168.74124,69.00417) → (−161.77836,64.85276). Its outward test classifies it as lane. Seed string `-168.74,69.00`. **Bay 0 of 3**, u 1.35109, centre (−167.58076,68.31227), W1 (30.347,1.897). First draw 0.536626 selects door, second 0.836286 selects 1.40 m, third selects timber. The hit lies at s 30.446. Preserve bay 1 at 33.049 (small barred light), bay 2 at 35.751, lantern, upper storey and roof. |
| [W1 plan](../../../src/pilot/areas/W1/plan.ts), [forms](../../../src/pilot/areas/W1/forms.ts), [garden](../../../src/pilot/areas/W1/garden.ts) | replaceFront requires 14 < s < 25.7 on this side. replaceBeds requires s < 25.6. Neither applies. The grilles at 17.48 and 22.83 and opposite planting are protected. [Lane edges](../../../data/cervantes_lane_edges.json) supplies the axis. Its 14 beds contain no south bed here. |
| Generated kerb and [foliage](../../../src/pilot/scene/foliage.ts) | Cervantes segment 4, side −1. flushK emits the 0–7.8 m run, width 0.12, top Y 0.80. Mouth end (−169.035,67.910) or W1 (29.304,0.807). The 0.30 m samples stop near the passage mask. No transverse closure. Four nearby bed centres at lane distances 40.152, 40.752, 41.352, 41.952 map to W1 s 31.554, 30.954, 30.354, 29.754 at o ≈1.397. Current array indices 153–156 are diagnostics only. 154 and 156 emit soil and agaves. [narrowBed](../../../src/pilot/scene/bedFit.ts) moves these clusters 0.12 m towards the kerb and compresses their depth, without limiting along-lane spread. |
| [W1 fittings](../../../src/pilot/areas/W1/detail.ts) | Protect the two 0.308 × 0.510 lids at s 28.24 and 28.60 and the 0.190 × 0.360 box at 29.14, all o 0.36. Keep the separate s 13.35 lid untouched. |
| [Site](../../../src/pilot/scene/site.ts), [world](../../../src/pilot/scene/world.ts) and architecture section 3 | `miguel` has estimated origin (−170.75,68.45), direction (0.3,0.954) normalised, start 1.15, length 7.40 and half-width 1.45. Keep both piers, walkable strip, Y 0.60 tiles, paired doors at a 2.24–3.96 on **both** walls, windows beyond, `miguel-inner` and `miguel-return`. No claim on the signed passage's surveyed identity or the separate gated group. |

## Bounded implementation for dispatch

1. After #748 and #750, await #755 ranking and explicit #746 selection for #757 or a residual ticket. Recheck prior architecture (#696) and foliage (#742) reservations. Queue only `src/pilot/scene/architecture.ts` and `src/pilot/scene/foliage.ts` for this frontage ahead of #766. Coordinate any change in #769 scope. Leave #764 fittings, #771 ledger and shared indexes to their owners.
2. Match both oriented endpoints and bay 0. Use the existing ground checkpoint to consume the original draws then discard the entire door assembly, including surround, threshold, coir, plaque, handles and switch. Keep the later lamp and upper draws. Reuse windowUnit and reja with a solid stepped painted plinth. Start from W1's estimated 1.18 m opening, sill about 0.53 m above paving, head about 2.26 m above paving. These are comparison dimensions only. Keep the glazing closed and clear of the arch.
3. End the bed on the **far side of the plinth** so it cannot run in front of the glass. Trial the existing 0.12 m rim returning at approximately s 31.1–31.3, from o 0.81 to the plinth face. Shorten the lane-facing run to meet it. Preserve the tiled mouth and expose hard support below the sill. Check the seam from below. No photo fixes that end or proves a raised bed right beside the grille. A square cap beside the covers alone leaves the wrong footprint.
4. Keep every bed candidate and original draw. Suppress the three portal-side visual batches with the local visual checkpoint, retaining obstacle pins. Fit the s 31.554 cluster, including soil, stems and blade bases, inside the new end. Check neighbouring distribution and collisions before and after. No global mask, seed or lane clearance edit.
5. If a shared correction is required, register one estimated, source-cited part5 edge 29 opening with separate Base and clipped-wall transforms, replacing the affected generated part once per consumer. Coordinate that data and confidence entry before editing. Do not reuse the 1.90 m offset as a registry correction. The six sources have no solved poses in [photo_poses](../../../data/photo_poses.json). No RMS, held-out points, placement edge or height approval. Obtain a perpendicular sill-to-bed view with both plinth ends and known scale plus a shifted reverse showing the foot and lids. Require measured position and height review under [placement rules](../../PLACEMENT_VERIFICATION.md).

## Reproduce the defect

Run `npm run dev -- --port 4765 --strictPort` and set PLAYWRIGHT_CHROMIUM_EXECUTABLE if using system Chromium. Run `node docs/reviews/cervantes-765/check.cjs --baseline` on this evidence head. Omit `--baseline` to demand a repair. [The diagnostic](check.cjs) checks referenced opening geometry, samples a transverse painted top and casts nine rays per cover through the two structural builders. It cannot certify soil, foliage, contact at hidden faces or photo likeness. Re-evaluate its search limits against any measured return before accepting a repair.

## Baseline checks

The structural check found the generated timber leaves from Y 0 to 2.12, the low threshold and the mat. It found no tall glass or grille and no continuous painted top spanning the strip. Both opposed interior timber pairs were detected by lateral rays at Miguel a 2.6 and Y 1.96. All 27 casting samples were clear of structure. The baseline mode passed. The default repair check failed on both assertions as intended.

[Player observations](traversal.csv) · The browser started at the mouth (−170.75,68.45), facing along the authored axis. Each input had one starting placement, then an uninterrupted advance past a 7.4 and a retreat. The desktop run held W then S at 1280 × 720. The portrait run used touch events on the actual stick at 82% travel, 753 × 1295. Chromium 158 headless, Performance, midday, normal app input, speed, collision and support. For this separate movement diagnostic the browser skipped WebGL precompilation and frame drawing in memory. No code on disk changed. This is neither a handset performance measurement nor a rendered journey.

| Input | Frames | Furthest a | Return a | Largest frame displacement | Invalid positions |
|---|---:|---:|---:|---:|---:|
| Keyboard | 274 | 7.863 | −0.008 | 0.210 | 0 |
| Emulated touch | 323 | 8.293 | −0.200 | 0.172 | 0 |

Every floor sample was Y 0.60. The trace covers the authored hall and first landing, without extending access claims along the inner lane or attributing the portal to a particular registry strip.

The [area audit's H18 Layout](../../coverage/areas/cervantes/images/H18-layout.jpg) shows the close wall. [Details](../../coverage/areas/cervantes/images/H18-details.jpg) adds a shutter. [H4](../../coverage/areas/cervantes/images/H4-details.jpg) has exposed sky and [H5](../../coverage/areas/cervantes/images/H5-details.jpg) a transverse panel in Base. Keep Afterlight's richer passage. These are historical comparisons, not current captures.

Checks on the [first evidence commit](https://github.com/daveyboyc/villacana-venture/commit/b1aa4622bedf96bdcf3dc636c1e2da1f0e17d000) passed for [all eight patrols](https://github.com/daveyboyc/villacana-venture/actions/runs/52514783822), [source and scene](https://github.com/daveyboyc/villacana-venture/actions/runs/52514783870), [placement](https://github.com/daveyboyc/villacana-venture/actions/runs/52514783807) and [preview build](https://github.com/daveyboyc/villacana-venture/actions/runs/52514783953). Locally, the lane check passed for 14 beds and the Elena 0.8 plant scan reported 2,004 contact leads, zero flagged failures. The photo loop still lists cervantes-bounded-structure as waiting. The wall audit lists four other gaps. Typecheck passed. The initial area scene scan (280 s) and local Elena (180 s) and joins (240 s) browser waits timed out during software rendering. No local pass is inferred from CI.

## Independent review · 29 December 2026

The verifier worked from detached `15f94ccf` (same runtime as `29c99b4b`) on port 4865, opened the originals and made separate captures before reading the investigation at [a233625c](https://github.com/daveyboyc/villacana-venture/commit/a233625c1f8b83b409e554d0f09956832dd2ed40).

**Technical verdict · pass for the investigation.** The verifier independently recomputed the eye, hit, registry edge and bay coordinates, both travel summaries and [ray intersections](independent/rays.json). The full saved ray hits architecture timber face 31032 at (−167.506716, 0.362948, 68.242509), distance 4.603242 m. The rounded replay selects that same triangle. The model reports support Y 0.60 there. The ray test skipped shader compilation and drawing. The [301°](independent/base-0-301.jpg) and [121°](independent/base-0-121.jpg) Base Layout orbits at (−170.75,68.15) show the blank wall and the bed across the lane. They do not supply an opening to copy.

**Photographic verdict · pass for the diagnosis, fail for the present frontage and Elena finish.** The [independent golden capture](independent/H1-golden.jpg) uses the link pose, eye Y 2.222212, 753 × 1295, vertical FOV 78°, Performance and EV +0.45. The shading is darker than the submitted PNG. The two large covers and smaller casting lead to the tiled mouth, square end of the long white kerb and double door behind the planting. IMG_3094 instead shows the stepped pier, paving and projecting barred windows. The proposed bed end remains a trial. The second small grille, simplified lamp, plain pier and sparse potted planting remain open outside this repair. No approval of construction, placement, height, route, coverage or finish.

For comparison the earlier #560 audit used desktop Performance at 840 × 480. In both lights [H18 midday](../../coverage/areas/cervantes/images/H18-midday.jpg) and [golden](../../coverage/areas/cervantes/images/H18-golden.jpg) separate the foreground leaf from the pair beyond the pier. [H4 midday](../../coverage/areas/cervantes/images/H4-midday.jpg) and [golden](../../coverage/areas/cervantes/images/H4-golden.jpg) frame the bench, mat and onward lane. [H5 midday](../../coverage/areas/cervantes/images/H5-midday.jpg) and [golden](../../coverage/areas/cervantes/images/H5-golden.jpg) look back between two pairs beneath the pendant. These archived lighting controls predate later work in the generators. Repeat all controls on the construction head.

## Integration and handoff

The [reviewed head](https://github.com/daveyboyc/villacana-venture/commit/a233625c1f8b83b409e554d0f09956832dd2ed40) passed [Afterlight walks including Elena and joins](https://github.com/daveyboyc/villacana-venture/actions/runs/52517955581), [geometry](https://github.com/daveyboyc/villacana-venture/actions/runs/52517955672), [placement](https://github.com/daveyboyc/villacana-venture/actions/runs/52517955563) and [preview build](https://github.com/daveyboyc/villacana-venture/actions/runs/52517955597). Local production build, reference check, placement and source gate passed (56 clean and six known source failures). The placement check against updated main also named unrelated North Pool files. Main reached c82daf05 with #728 and #778 and no change to the scoped frontage sources.

Keep [#765](https://github.com/daveyboyc/villacana-venture/issues/765) open. [#746 handoff](https://github.com/daveyboyc/villacana-venture/issues/746#issuecomment-8184806265) awaits part IDs from #748, protected camera registration from #750, ranking in #755 and coordinator assignment. Refresh shared claims and rerun the baseline on the selected integration head before editing. Once eligible, repeat the saved, low, reverse and H18/H4/H5 views at midday and golden in desktop and portrait Performance, both player traces, the repair assertions, full integration and the protected North Pool review. Require fresh technical and photographic review of the actual change. No after image or visual acceptance exists on this evidence branch.

## Current geometry comparisons

[Portrait sheet](portrait.jpg) · [Landscape sheet](desktop.jpg). Read across each row in order. Both sheets use the same poses to compare structure independent of crop.

| Panel | View | Check |
|---|---|---|
| 1 | David’s full saved position and direction | The large exterior pair lines up with the near plinth site. Two wide lids precede the narrow lid and open end. |
| 2 | Low, (−170.60,1.65,67.90), yaw 94°, pitch −7° | The kerb ends square with no bridge to the threshold. Plant cores occupy the strip in front. |
| 3 | Reverse, (−165.80,2.22,65.05), 220°, −11° | The smaller barred light is a separate neighbour. The incorrect pair precedes the pier when looking back. |
| 4 | H18 | The pier separates the exterior leaf in the foreground from a timber pair deeper inside. |
| 5 | H4 | Both interior fronts frame the bench, pot and inner opening. |
| 6 | H5 | The pendant and two entrance pots frame the return between the same pairs. |

These are material diagnostics from the current Performance scene on `a233625c`. A separate Three.js pass drew nearby non-instanced geometry at 753 × 1295 and 1280 × 720. The first three panels hold vertical FOV 78° and the last three hold 62° at both sizes. This differs from the automatic FOV when the viewport changes. Timber is rust, iron blue, painted trim white and plant cores green. The pass substitutes flat colours with simple lighting and draws both sides. Parallel surfaces may show stripes. It omits shader finishes, instanced blades and tile patterns. Use these sheets only for structural comparison. See the Performance comparisons above for the matching lit baseline. The independent Base Details run was inconclusive.

The local full-scene retry passed with 133 reported faults, 129 baseline entries and zero new or worse. The focused baseline passed again on 196910d9. Main subsequently reached f75d2a5d (#764). Its W1 fittings change moves the s 9.58 lamp to the shared lantern system. The three covers and scoped architecture, planting, site and plan sources are unchanged. Refresh the controls on the new base before construction.

All CI workflows passed at 196910d9, including [the complete walk suite](https://github.com/daveyboyc/villacana-venture/actions/runs/52519881982). The local Layout browser test wrote the map and timed out after 90 s waiting for the reference pin. The redundant local patrol rerun was stopped after CI passed. The captures in this evidence update share the reviewed runtime. Production and shared indexes remain untouched.
