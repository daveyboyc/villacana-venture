# Calle Eva · Z05

[Issue #559](https://github.com/daveyboyc/villacana-venture/issues/559) · [PR #587](https://github.com/daveyboyc/villacana-venture/pull/587) · [D snapshot](inventory.json) · [Photo inventory](photos.md) · [Camera and movement data](traces.json)

**The east gate opens onto an empty lawn in the Eva build.** Look through it from [E2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2A&t=midday) and compare the hedge, pool fence and houses in [IMG_2340](../../../../public/photos-ref/IMG_2340.jpg). The middle pool exists on the other side of the region change. The recorded loading interruption and the missing view across the boundary are separate defects. Preserve the richer west approach and both open gates.

| Base Details | Afterlight at midday |
|---|---|
| ![East gate from Teodoro](captures/E2A-details.jpg) | ![Empty ground behind opening](captures/E2A-midday.jpg) |
| ![West approach](captures/W2-2708-details.jpg) | ![Planted frontage and drain](captures/W2-2708-midday.jpg) |

## Evidence and accounting

Starting main `3347803581c0290100f76f97305e5621d7916904`, capture revision `6bda8848f946012b2b2a02575ce22fbaa859e15d` (empty claim). Baseline and candidate share all runtime code. This report records existing defects and makes no placement, access or finish approvals. No runtime regression introduced.

* D accepted its inputs. **0/59** physical Base features have reviewed parity, zero exclusions, zero unplaced. The 59 literal IDs are in `summaries[0].missingParity`. Their source, confidence, materials where known, bounds, aliases and neighbours plus 25 authored rows, 1,337 component records, ten edges and two views are in `records`. Use each component ID in A for individual instance keys. The 1,277 findings include 1,213 unmatched components, 38 unmatched sources, five instance count discrepancies (three hedges, one box and one cylinder), a pending exclusion, one defective join and nine untested edges. See `byProblem` for exact sets. Unmatched items remain unknown unless further evidence establishes a specific loss.
* D public directions **0/6**. The gate passes physically with a loading veil in both directions on desktop and emulated touch. Picasso and Teodoro are untested in D. Seven more mapped edges have unknown access. Zero recorded restriction failures cannot clear untested boundaries. Public destinations **0/0** unassessed. Missing destination records include the middle pool garden, Dalí parking approach, Teodoro junction, east seating and Picasso mouth. Keep Patricia, courtyard access and the side garden provisional. No physical phone result.
* **Finish has red findings and remains unverified.** Compare [Elena H1/H9/H2/H12/H11/H6](../../../reviews/elena-standard/standard.jpg) for opening depth, floor joints, level changes, branching trees and layered beds. C flags flat H9 Base controls, a missed keyboard tap and gate loading. Keep these observations separate from Eva's new views.

### Feature reconciliation

The nine Eva-owned records and 50 shared records below partition the denominator. Candidate renderers identify where to inspect, without conferring equivalence. Count shared items only once in E.

| Group | What to keep and what is missing |
|---|---|
| West · 4 | `eva-lane-west`, `eva-lane-west-edges`, `eva-west-frontages`, `eva-west-south-row` → W2 and D2 mouth. Keep four-square clay, aggregate, inset metalwork, drain, curved kerbs, street plaques, timber and grilles, planted margins, canopy and ramp. Inspect NW raised bed and SE low border separately. Unlike IMG_2248/2549 the reverse is sparse below the leaning tree. Preserve the plain roof override on 6264401UF1366S_part3. Gate identity in IMG_2550 remains uncertain. |
| East · 3 | `eva-lane-east`, `eva-lane-east-edges`, `eva-walled-lawn` → E2 course, return, tree, lamp, clipped hedges and tiled spur. The broad lawn lacks IMG_2339's trained flowers and bollard composition. E2D shows a shaped bench, coloured diamond, grate and tile change. Keep both seats and octagons. The panel pattern, round and square covers, lateral drains, broad leaves and continuous wall at IMG_2727/2730/2731 are missing or simplified. Keep E2’s brick nosings, private ramp and raised lawn around s=31.9 m (IMG_2728/2729). Side walls, hedge depth and the far end remain uncertain. Respect the restricted edge. |
| Alberto · 2 | `calle-alberto-22-40-porch` estimated, `calle-alberto-22-40-route` inferred. [Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2792) draws a platform and piers, then a dashed line via blueprint.ts. Base Inspect builds the porch. E2 provides no corresponding traversable cut in 6265601UF1366N_part1. The dashed line establishes no public right of way. |
| Buildings · 16 | All positive-storey registry parts. E2 extrudes selected footprint rings and holes to 3 m per floor over a buried base and dresses houses procedurally. W2 uses authored walls and openings. Inspect generated arches, repeated shutters, balconies, rear elevations, roof supports and host cuts individually. Keep all 16 unknown pending part matching. |
| Pool · 19 | `middle-pool-east-gateway`, `middle-pool-sw-steps`, `pool:middle`, `middle-pool-curved-hedge-patio` plus o26 steps, o28 ladder, o29/30 rings, o32/33 broad leaves, o34 palm, o37/38 trees, o39–43 oleanders and o47 parasol. Middle-pool owner checks MP1 and the patio exclusion. E2 shows plain notices and a flat cap instead of the curved top and grouped pictograms. Retain the open iron leaf. H20 and W2-2710 show the separate west gate, hedge, flags, three stone risers and tiled ramp. Preserve water collision. |
| Roads and context · 15 | Eleven street IDs in the snapshot. Eva and its footpath need reconciliation below. Dalí owns its street and parking. Picasso owns its street, inferred access and patio s5/s6. Seaward lanes own Patricia, Guillermo, Silvia north and Teodoro. Cervantes and Elena south are backdrop candidates. Whole-resort reconciles the sea. None gains parity from spatial overlap. |

The [street plan](../../../../data/street_layout.json) and [path inventory](../../../../public/path-network.json) retain the mapped centreline. Base's west tile band shifts about 0.9 m southeast to clear the planter. W2 follows its own lane frame with a further taper after 29.5 m. E2 runs straight through Teodoro with a perpendicular branch, restricted lateral movement and a square-to-octagon change at 16.77 m. A path sample outside those strips does not by itself prove a disconnection. The Afterlight link to Base carries a pose, with no independent access verdict.

## Matched views

Desktop Chromium, 800 × 450, DPR 1, performance tier. Inspect's comparison camera uses the same horizontal coordinates, yaw, pitch and actual 62° vertical field at standing height. W2's authored portrait 68° differs from this landscape run. Each renderer keeps its own ground height. See `views` for measured XYZ, mode, light, hashes and requested poses. Photo compositions are estimates.

| Eye-level replay | Reference | Base Layout | Base Details | Midday | Golden |
|---|---|---|---|---|---|
| [E2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&t=midday&q=performance) | [IMG_2336](../../../../public/photos-ref/IMG_2336.jpg) | [layout](captures/E2-layout.jpg) | [details](captures/E2-details.jpg) | [midday](captures/E2-midday.jpg) | [golden](captures/E2-golden.jpg) |
| [E2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2A&t=midday&q=performance) | [IMG_2504](../../../../public/photos-ref/IMG_2504.jpg) | [layout](captures/E2A-layout.jpg) | [details](captures/E2A-details.jpg) | [midday](captures/E2A-midday.jpg) | [golden](captures/E2A-golden.jpg) |
| [E2B](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2B&t=midday&q=performance) | [IMG_2727](../../../../public/photos-ref/IMG_2727.jpg) | [layout](captures/E2B-layout.jpg) | [details](captures/E2B-details.jpg) | [midday](captures/E2B-midday.jpg) | [golden](captures/E2B-golden.jpg) |
| [E2D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2D&t=midday&q=performance) | [IMG_2732](../../../../public/photos-ref/IMG_2732.jpg) | [layout](captures/E2D-layout.jpg) | [details](captures/E2D-details.jpg) | [midday](captures/E2D-midday.jpg) | [golden](captures/E2D-golden.jpg) |
| [H20](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H20&t=midday&q=performance) | [IMG_2333](../../../../public/photos-ref/IMG_2333.jpg) | [layout](captures/H20-layout.jpg) | [details](captures/H20-details.jpg) | [midday](captures/H20-midday.jpg) | [golden](captures/H20-golden.jpg) |
| [W2-2706](https://daveyboyc.github.io/villacana-venture/afterlight?cam=W2-2706&t=midday&q=performance) | [IMG_2706](../../../../public/photos-ref/IMG_2706.jpg) | [layout](captures/W2-2706-layout.jpg) | [details](captures/W2-2706-details.jpg) | [midday](captures/W2-2706-midday.jpg) | [golden](captures/W2-2706-golden.jpg) |
| [W2-2708](https://daveyboyc.github.io/villacana-venture/afterlight?cam=W2-2708&t=midday&q=performance) | [IMG_2708](../../../../public/photos-ref/IMG_2708.jpg) | [layout](captures/W2-2708-layout.jpg) | [details](captures/W2-2708-details.jpg) | [midday](captures/W2-2708-midday.jpg) | [golden](captures/W2-2708-golden.jpg) |
| [W2-2710](https://daveyboyc.github.io/villacana-venture/afterlight?cam=W2-2710&t=midday&q=performance) | [IMG_2710](../../../../public/photos-ref/IMG_2710.jpg) | [layout](captures/W2-2710-layout.jpg) | [details](captures/W2-2710-details.jpg) | [midday](captures/W2-2710-midday.jpg) | [golden](captures/W2-2710-golden.jpg) |
| [W2-2549](https://daveyboyc.github.io/villacana-venture/afterlight?cam=W2-2549&t=midday&q=performance) | [IMG_2549](../../../../public/photos-ref/IMG_2549.jpg) | [layout](captures/W2-2549-layout.jpg) | [details](captures/W2-2549-details.jpg) | [midday](captures/W2-2549-midday.jpg) | [golden](captures/W2-2549-golden.jpg) |

## Physical checks

`regions` records 20 Hz updates of the running page's Player. Each pair starts at one specified point, turns and returns without a reset. The direct integrator test holds one build active. The 0.08 m arrival tolerance applies to movement targets only. Rows give east X, south Z, support and smoothed body height in metres. Worst is the largest adjacent support change. Each build uses its own vertical datum. These are collision samples without a surface ray or a phone performance result.

* W2 0.3 m to the tapered landing and back, maximum support change 0.0025 m. The Miguel branch reached 5 m inward and returned at +0.60 m. The adjacent SE wall test at station 18 stopped at (−151.8735, 112.1877) and returned. The H20 centre approach reached +0.506 m and returned via the ramp, maximum change 0.0202 m. This path misses the actual stair strip.
* E2 −15.7 to 51.6 m and back through Teodoro, maximum change 0.0040 m. The transverse route reached 78.6 m and returned, maximum 0.0030 m. At station −11.86 the NW tiled spur terminates for the player near (−110.9752, 80.0739). The rendered band continues from d=−1 to −4.45 m while the lateral walking limit is 0.56 m. Also blocked toward the SE planter at station 30. Both returned. The spur's intended access is unknown.
* Elena-side approaches to the eastern pool gate and Picasso return in the active world. Compare support at the same crossing in both regions before calling a change in height a real step.

### Crossings and mapped lines

`network` rebuilds Elena, Eva and Jorge in Chromium without a renderer, using their own player, onJoin and crossing functions. It transfers the player at the returned spot as the page does, without waiting for assets. Rows prepend the active region to the four columns above. Mesh names and counts identify candidates, including generated groups, without asserting individual parity. No page errors, fallback or failed image requests recorded. The earlier south-deck test tried an unreached waypoint on return. The saved run retraces only reached points.

| D edge | Supplemental result |
|---|---|
| walk:eva-gate | Both ends reached. At transfer the same point changes support from 0 to +0.06 m outward and back to 0 in reverse. D's loading defect still stands. |
| walk:picasso | Both ends reached. Support −0.567 to +0.079 m outbound, +0.086 to −0.566 m returning. Investigate this approximately 0.65 m discrepancy in a rendered crossing with the Picasso owner. It is a datum mismatch candidate, no measured physical riser or confirmed visual jump. |
| walk:teodoro | Both ends reached. Same-point differences under 0.001 m in both directions. Keep the Jorge mouth and its walls. |
| walk:path-segment:eva:1–2 | Dalí bend 33/105 and west 120/389 mapped points walkable across the three builds. Reconcile the offset with D2/W2 before moving any line. |
| walk:path-segment:eva:3–5 | South deck 22/60, 29/141, 6/92 respectively. A direct attempt from H20's nearby junction stopped at (−132.5699, 99.4787) on segment 3. Keep the middle-pool owner responsible for tracing the actual path around beds and the protected water. |
| walk:path-segment:eva:6 | 728/728 mapped points have support for walking in at least one build. The overlapping strips still require the crossing checks above. |
| walk:path-segment:eva-west-footpath:1 | 0/359. The separate playable ramp from W2 station 1.95 toward Patricia stops at (−163.353, 124.130) and allows retreat. No demonstrated through route. |

Counts use at most 0.10 m spacing including endpoints. `network.paths` preserves the exact spans, with an empty string for no walkable build. The stone strip at lateral +0.32 m passed both ways with 0.1667 m maximum change, unlike the ramp. The inner passage from Eva via LINK to (−168.53, 75.51) and back stayed level at +0.60 m. This does not locate the numbered doors in the passage photographs.

Base Layout exposes the margin and lawn at E2 and a much wider paved expanse with guide lines at E2B/D. Base Details adds dense greenery and a visible pool backdrop at E2A. W2-2708 replaces a largely blank Base pinch point with ironwork, wall returns and a threshold drain. Compare its flatter gate hood and sparse low flowers with IMG_2708. H20 lacks the photographed height of the left hedge and canopy draping over the gate in IMG_2333. The golden frames preserve the geometry but make recesses darker.

## Gaps, evidence and proposed tickets for E

Run the photo loop before changing these findings. It reports one solved camera (IMG_2711) and 60 unresolved frames. The local wall audit has zero untraced enclosures, four open setbacks totalling 70 m and two gaps. Check SE 58–76 m against pool evidence first. SE 100–140 and NW 120–126 and 132–138 m support estimates only. Keep `middle-pool-north-path-ends`, `south-lane-walk`, `guillermo-lane-walk` and `gap:eva-wall-climbers` open for their scopes. The latter concerns Base even though W2 has climbing plants. The [level survey](../../../../data/levels_survey.json) calls for a level east gateway and 0.5 m west rise. Retain the resolved sign correction in `dali-eva-patricia-footpath-inverted` and recheck the ramp and retaining kerb side-on.

1. **Crossings first.** Middle-pool and Eva owners with one shared editor for `src/pilot/main.ts` and `joins.ts`. Reproduce `walk:eva-gate` from E2A through the open leaf and back (IMG_2340, 2504, 2678). Preload visible neighbours and keep the pool hedge, glass, backing and ground at the doorway. Retain closed side walls and water collision. Confirm no veil, pop, reset or artificial step on repeated desktop and phone crossings, then repeat at Picasso and Teodoro. Resolve datum differences before sharing meshes.
2. **Patricia approach.** Dalí and seaward lanes owners, reserve D2/plan.ts and the shared footpath geometry separately. Follow W2-2549 to the curved mouth then turn toward Patricia and retrace `walk:path-segment:eva-west-footpath:1` (IMG_2552, 2556, 2558, 2701, 2703, 2704, 2291). Survey the whole lower path and confirm the public connection, keeping the kerb and garden gates closed. Test the ramp and five-tile Patricia drop both ways without walking on parking bays.
3. **Resolve passages before cutting.** Eva and north-lanes owners, reserve `data/alberto_passage.json` and its readers after measurement. [IMG_2793](../../../../public/photos-ref/IMG_2793.jpg) contradicts the porch-only wording in request `calle-alberto-22-40-inside`. It shows the plaque and hatch on the right, studded ramp, patterned floor, inset panel, raised door, pots and garden through the far arch. Pair with IMG_2792. Obtain the reverse through that arch and continuous ties to the street and courtyard before tracing `gap:calle-alberto-22-40-tunnel`. Preserve residential thresholds. Independently locate the similar IMG_2249/2250/2251, 2546–48 and partially named 2557 passages. Do not assume they are the same tunnel. Photograph the E2 door spur from its far end and document any public branch before changing collision.
4. **Finish two separate frontages.** Eva owner, separate E2 and W2 changes after boundary and level review. Use E2B/D and IMG_2727–32, 2785–91, 3005–07 for the ground fittings, panel, side garden and flanking openings. Recheck E2/A with IMG_2336–40 and 2501–04 for the return, trained flowers, lamp and hedge. Then review W2-2706 through W2-2710 and back against IMG_2248, 2549, 2553 and 2706–11. Preserve the inset drain, grille, porch, gates and H20 flight. Compare the six Elena controls for recesses, stems, plant density and contact shadows without copying them.

Each proposal depends on the combined audit, measured placement where shapes change, both Base modes, repeatable before/after camera and bidirectional checks and independent review. If a repair loses a protected view, route or restriction, revert that scoped repair through review and invalidate its decisions.

## Reproduction

Run from a clean checkout. [D](../../report/README.md) accepts a fresh export or the pinned full A object used here. Replace the example path as needed. Use a disposable checkout for regenerating captures. The browser script writes into this evidence folder.

~~~sh
python3 scripts/photo_loop.py --area eva
python3 scripts/audit_wall_candidates.py --area eva
npm run audit:coverage -- --base /tmp/base551.json --area eva
npm run dev -- --port 4559 --strictPort
# In a second terminal, set PLAYWRIGHT_CHROMIUM_EXECUTABLE if needed
node docs/coverage/areas/eva/probe.cjs
node docs/coverage/areas/eva/probe.cjs --network
node docs/coverage/areas/eva/probe.cjs --check
~~~

The final check alone tests the saved observations and image hashes. When D output is present it also compares records and summary. Refresh after a repair because the spur stop is an intentional check of the current defect.


[Independent photo and browser review](independent/README.md)
