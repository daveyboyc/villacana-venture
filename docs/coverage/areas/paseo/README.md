# Z12 · The paseo from Dalí to Barraka

[Issue #566](https://github.com/daveyboyc/villacana-venture/issues/566) · [PR #600](https://github.com/daveyboyc/villacana-venture/pull/600) · [East](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2B&t=midday&q=performance) · [West](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2C&t=midday&q=performance) · [Guillermo](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2D&t=midday&q=performance) · [Picasso](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2F&t=midday&q=performance)

**Access incomplete. Finish below Elena.** Both ends stop on visible paving. At Guillermo the private-zone sign disappears in Afterlight. A player can get through the closed Dalí gate by a jump. The floor changes by over half a metre at Picasso. Both approaches interrupt access from the resort. No fixes, classifications, confidence changes, new placement approvals or dated regression claims in this audit.

| Looking northeast | Returning southwest |
|---|---|
| ![P2B](captures/P2B-midday.jpg) | ![P2C](captures/P2C-midday.jpg) |
| [IMG_2350](../../../../public/photos-ref/IMG_2350.jpg) · [Layout](captures/P2B-layout.jpg) · [Details](captures/P2B-details.jpg) · [Inspect lighting](captures/P2B-lighting.jpg) · [Golden](captures/P2B-golden.jpg) | [IMG_2352](../../../../public/photos-ref/IMG_2352.jpg) · [Layout](captures/P2C-layout.jpg) · [Details](captures/P2C-details.jpg) · [Golden](captures/P2C-golden.jpg) |

### The missing private-zone sign

| Base Layout | Afterlight midday |
|---|---|
| ![Lettering beside the gate](captures/P2D-layout.jpg) | ![Blank white wing at the same station](captures/P2D-midday.jpg) |
| [Base Details](captures/P2D-details.jpg) · [IMG_2485](../../../../public/photos-ref/IMG_2485.jpg) | [Afterlight golden hour](captures/P2D-golden.jpg) · [IMG_2766](../../../../public/photos-ref/IMG_2766.jpg) |

On the right of the Guillermo gate, IMG_2485 shows black lettering and a red leaf above blue flowers. Base shows a simplified emblem with “COMUNIDAD VILLACANA” and a private-zone line. [The shared constructor](../../../../src/seafront-fence.ts#L135) supplies the texture. [The coast builder](../../../../src/pilot/areas/P2/index.ts#L90) assigns a plain material, so the mesh still appears under guillermo-beach-gate/comunidad-villacana-sign in the catalogue. A name-only check misses the failure. The sign supports a private boundary. It does not settle guest permissions or justify stepping through a locked gate.

## Coverage ledger

[Inventory](inventory.json) uses the loaded-model export after #608 and #609. The original audit on 42de8628 used two crossed cards. The [component correspondence](../../../reviews/coverage-605/base.md) explains the two additional unmatched Details rows. Its 6,648 records include 5,539 shared rows. Count each once across areas. All bounds are present, including broad overlaps. Source IDs, confidence reasons, material and level observations, input hashes and all unresolved IDs remain available under records and summaries. The runtime is unchanged across these documentation commits. The same captures represent baseline and candidate.

| Observation | Result |
|---|---|
| Base | 0/280 independently matched. All 280 in `missingParity`, 22 owned here and 258 by whole-resort. Registry 155, estimated 48, unknown 48, inferred 23 and photographed 6. Zero approved exclusions. |
| Buildings | `supplement.parts` has 151 rings. 97 one-storey, 32 two-storey, eight three-storey, one five-storey and 13 zero-storey. Retain zero-storey outlines for review. Preserve the separate [registry corrections](../../../../data/registry_corrections.json) for 6465801UF1366N_part5 and part6 at Barraka, with no new solids on the sand. |
| Components | 6,186 component records and 105 authored rows. `supplement.extra` lists 14 references without direct D feature or authored source ID matches, including two appearances of dali-coastal-access. Gate, wall, rail, openings and rope may have parent or route coverage. No denominator increase. |
| D findings | 5,290 flags in `byProblem`. 5,011 unmatched components, 103 unmatched sources, 74 untested edges, nine possible duplicates, five instance-count flags, three ambiguous links, two defective transfers and one exclusion review. |
| Travel | 0/2 public directions passed (walk:promenade). Public destination count 0/0, unassessed. Of 76 edges and one destination, 76 records have unknown access, including walk:dali-gate and walk:seafront:paseo. No recorded restricted failures. A successful local probe cannot resolve legal access. |

Split the timber child from the retaining parent in component:42f9151ad7e018095a14e233. Match the other two ambiguous east terrace components with #561. Check the suspected duplicate at the Dalí mesh bend (−119.35, 234.25) with #558, Enrique palm and clubhouse details with #556 and shapes near (−116,120) with #562 and #567. Keep the disputed middle-pool-curved-hedge-patio and all five broad instance flags for reconciliation in #568. A name or bounding box match cannot verify rear faces, supports or duplication.

## Map, photographs and levels

[Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2227) · [Path map](../../../../public/path-network.json) · [Afterlight coast](../../../../src/pilot/areas/P2/index.ts) · [Region crossings](../../../../src/pilot/joins.ts)

The skeleton's 71-point, 3 m ribbon includes both tails. The playable coast uses points 1 through 64 inclusive, zero-based, plus apron, beach and limited inland surfaces. The path map splits the west approach, wall run and eastern extension into 2, 58 and 10 segments. Its wall-side route follows a different offset from the skeleton centre. Keep the 2.2 m clear band beyond the lamp line. Apple Maps 03 shows the pool above the shore, 10 and 11 the turn from Guillermo. None establishes access through a gate or a precise sill height. The eastern OSM alignment may be about 2 m landward of the strip centre east of Barraka.

[104 reference files](photos.md) were decoded at repository resolution, checked by contact sheet and native crops, with full frames for the principal comparisons. The repository supplies local copies. Drive originals remain separate. The photo loop reports 4 solved and 97 unresolved cameras, plus three Apple Maps views. IMG_2349 has 0.39 m held-out RMS and weak station depth. IMG_3033 and 3034 share a station with 0.31 and 0.18 m held-out RMS. IMG_2642 lacks a held-out check and has broad pose uncertainty. None solves the length of the promenade. The camera names below describe comparable subjects. They are uncalibrated.

[IMG_2227](../../../../public/photos-ref/IMG_2227.jpg) shows a long, low sandstone band with changing hedge and screen sections, white lamps, staggered two-storey fronts and palm crowns. It does not reveal the garden cross-section. The [survey](../../../../data/levels_survey.json) estimates 0.9–1.1 m beneath the south lawn, lower towards Dalí. Preserve the later garden fall decision near Guillermo instead of restoring the older 3 m conjecture. The [brief](../../../../refs/areas/paseo.md) cites a 12% ramp and 37 of 38 eastern samples within 0.25 m. The western profile beyond turned x −110 still differs from the laser survey by about 1 m. Request `paseo-wall-east-end` side-on with a person showing foot, coping and garden, plus the lawn face at Barraka. Wall triage reports 15.7 m free edges across 6465542UF1366N_part1 through 6465545UF1366N_part1, no setbacks and gap:beach-gate-plumbago. All five are estimates to investigate. No evidence here authorises closing those edges.

**Map discrepancy at the lawn bend.** [Source](../../../../data/paseo_wall.json) moves (13.48, 113.38) to (17.60, 109.20). [The generator](../../../../scripts/build_seafront.py) replaces that vertex on the combined route but constructs the eastern protection path from the original tail. D walk:path-segment:paseo-east:2 and :3 still meet at the old bend. The node shift of 5.87 m includes travel along the path. Projecting the old vertex onto segment 61–62 gives (13.935, 113.747), only 0.584 m away. The new vertex sits 1.123 m from the nearest old segment. Test both alignments around the lawn rail and check occupied width along each approach.

## Approaches and support

The [traces](traces.json) record the coast region with `player.update` at 50 ms steps, full forward input and steering to each target. Each sample is [east, south, ground] in metres, with world Y up. The player resets only between separate tests. Each link attempts forward travel, immediate retreat from the reached or stopped position, and a separate reverse start. Reached means within 0.11 m. No start means the intended endpoint was outside support. The `trip` array follows the full point list `out` and its reverse in one attempt. Local tests deliberately bypass the page's transfer loop. Transfers in links are predictions at sampled positions, separate from the keyboard patrols in inventory.supplement.crossings. The catalogue counts coast parent/mesh labels and includes repeated or anonymous labels. Support rays sample non-instanced meshes at each of the 71 skeleton stations. A ray can hit a visible surface beyond legal walking limits.

| Transfer | Player and page behaviour |
|---|---|
| walk:dali-gate | The integrated KeyW patrol reached the other side in both directions with a veil and 1.913 m / 1.979 m longest strides. [throughGate](../../../../src/pilot/joins.ts) checks proximity and facing before [walkOver](../../../../src/pilot/main.ts) relocates. [IMG_2282](../../../../public/photos-ref/IMG_2282.jpg) shows the low plinth, mesh bend, signs and right-hand pier against the sea. IMG_2297 isolates the shut leaf. Visitors' rights and actual operation unresolved. Keep the mesh solid. |
| walk:promenade | The KeyW patrol reached coast and returned from that arrival without a manual reset. Maximum floor steps 0.5946 m out and 0.5745 m back, with transitions. Compare the X3 floor −2.5127 m to coast −1.9376 m near the two ends. The visible lane continuation in one region alone cannot certify continuous support in both. |

**Both tails stop on visible paving.** The centreline trip from Dalí's outer apron via the 64 playable stations and the Barraka boardwalk to (43,115) and back completed 68 legs each way, 2,367 and 2,368 samples including shared endpoints. Worst ground increments 0.0273 and 0.0338 m. The 71 station rays hit paseo-stamped-walk within 1 cm of ground at points 0–65 inclusive. No such match at 66–70. At 66–67 there were no nearby mesh hits. The last three returned only distant backing. A finite fallback height does not prove physical ground.

| Local test | Result in the coast region |
|---|---|
| 65/76 D edges reached both ways | All 58 wall segments, paseo-west:2, paseo-east:1–4 and dali-coastal-access:3–4. Both versions of the lawn bend pass these centre tests. The grade at stations 13, 60, 61, 62 and 64 reads −0.960, −0.260, −1.980, −2.212 and −1.939 m respectively on the runtime datum. Preserve the slope. |
| [East at point 64](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2F&pose=28.87,96.28,83,-10&autostart=1&q=performance) | paseo-east:5 stopped at (30.0603,96.1304) before point 65 (34.28,95.71). No reverse start. Neither endpoint available on :6–10. Turn back to B3 via the timber aisle, which remains available. |
| [Southwest at point 1](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2B&pose=-117.9,239.9,233,-10&autostart=1&q=performance) | paseo-west:1 reverse stopped at (−118.8326,240.6394) before point 0 (−121.26,242.45). No forward start. Returned to point 1. |
| Four other D edges | dali-coastal-access:1 forward and :2 reverse stopped at the closed approach. Their shared point (−124,232.87) was unavailable. walk:dali-gate stopped on both faces near x −123.753 and −124.247 without relocation. walk:promenade has no coast start at the X3 end, reverse stopped at (27.9071,95.5129) after the page would already have triggered the join. |
| Additional controls | Both Guillermo approaches stopped, inside (−5.329,133.083) and outside (−4.649,133.820). P2E's inland attempt stopped at (−7.751,130.778). The free-standing inside viewpoint gives no public through route. Both mesh approaches stopped. At point 13 both the retaining wall and open dirt verge stopped the player. Check public sand access separately from solid wall policy. The longer Picasso attempt also encountered the join. All available immediate retreats passed. |

These coast tests report local movement. Unknowns include the ends beyond the resort, rights on the verge, the private lawn and gate operation. Keep water, house thresholds, railings and fenced gardens protected. Nothing here proves access to every point of the beach or to the main pool. The south-pool side is served through Jorge and the inland passage while the seafront wall remains solid. See [the earlier P2 review](../../../reviews/pilot/P2/README.md) for the apron sweep, grass sliver by the private apron and grate flecks. Centre tests do not close those observations.

## Visual comparison

[View register](views.json) · [Image directory](captures/) · [Elena reference standard](../../../ELENA_STANDARD.md)

| Station | Visible comparison and ownership |
|---|---|
| P2 and P2A | Keep the shut gate, plinth, corner mesh, palm, yellow edge and blended apron. Compare the clipped shrub, dense hedge, sign discs and finer wire in IMG_2282, 2284 and 2297 with the sparse parking approach. The stepped rough end, square service cover and round inlay at the western termination in IMG_2637/2638 need their own check. The single named cover on the walk does not account for those. |
| P2B, P2C and low | The pink stamped ribbon bends between a timber edge and a stone wall with dark posts and green screening. Preserve four solar lamps with dark underside, the utility cover and the hedge and windbreak runs. [Details code](../../../../src/pilot/areas/P2/details.ts) builds the latter as unnamed half-metre sections. Regular block joints, sparse verge, coarse fence and repeated brown openings fall short of IMG_2350–2354 and 2481–2483. Compare the curved shutters, roof tiles, iron balcony, agaves and layered garden silhouettes. Verify the garden openings individually against IMG_2227. |
| Ramp, P2D and P2E | Keep the fall, sill, changing plinth, mesh-to-bars transition, hood, iron rings, red/white crossing and green lawn rail. IMG_2484, 2485 and 2766 show blue-flowering shrubs climbing both wings, a keypad and fittings. In the outer view the wings read as blank. Keep the inside walls, lawn paths and apron distinct from full main-pool access (#556). |
| B3D to P2F | The rail bends round the lawn. Preserve the glazed front, red awning, grass wedge and beach planting. [B3](../../../../src/pilot/areas/B3/index.ts) deliberately leaves out [the Base lounge](../../../../src/barraka-frontage.ts), including rope and posts, two sofas, four pods, table, parasol, menu stand, easel and pots. IMG_2604, 2607–2609 and 2631 support the arrangement, with seasonal placement estimated to about 3 m. Do not count the shared #565 finding twice. The blue/white bollard and dark drain at P2F survive. Base Details carries an asphalt lane and raised footway inland. The coast view stops at a brown patch and blank walls. Compare IMG_2613 and 3067. |
| East and B3 | IMG_3064 looks back along the pink walk beside chain-link on stone. Use 3054–3065 for the eastern fence and pavilion, 3036–3049 for the timber continuation, red posts, pickets and pink wall. Beyond the playable endpoint the rendered strip curves beside bare ground. The green Barraka aisle, two planter tiers and boat serve a different direction. Keep that route and the restaurant separately owned by #565. |

Base Details also shows a clipped shrub and pier panel at P2, a bin and shower at P2E, and striped awnings and flowers at P2B that are absent in the corresponding coast frames. Check the bare corner at east against the tiled Base return. The blue Layout markers are guides. Preserve the B3 planter, lettering and timber treatment in both consumers.

The six midday controls show recessed openings and thresholds (H1, H9), contrasting risers and ramp (H2), turning kerbs, planted beds and a lantern (H11, H12), and varied garden walls and foliage (H6). The coast's simplified façades, blank gate wings and verge lack the same local distinctions, especially in the low sun. Finish remains unverified.

`supplement.coastNames` checks all 280 Base source suffixes against coast mesh and immediate parent names. There are 66 name candidates, including 57 standing building IDs, the retaining wall, timber edge, four lamps, cover, verge and north-row terrace. The remaining 214 include 81 standing building IDs and 13 zero-storey outlines. The unmatched rows include anonymous stripes, groups, objects in other regions, broad street bounds and features with alternate names. Check the five south-pool records assigned here with #563, including both balcony sources, north hedge, bougainvillea and climber. Resolve Picasso gardens and steps with #561, Jorge patio edges with #555, and pool-related records with #556, #562 and #563. Treat neither the 66 as verified nor the 214 as confirmed missing.

## Proposed tickets for #568

After the combined report, split the following work. Reproduce against this record first and rerun the matched images, both directions, touch and nearby negative controls on each change. Revert the individual patch and invalidate affected evidence if a protected route, edge, collision, pose or richer view regresses.

1. **Match support across walk:promenade with Picasso #561.** Enter from [the lane](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=27.54970,95.03938,140.31455,-12&autostart=1&q=performance) to B3, return via P2F. Compare IMG_2613, 3067 and 3071. Survey the grate, bollard and both paving lips on one datum. Reserve P2/context.ts and the Picasso lane reader with one editor for shared support. Check centre and margins without a floor jump or bollard bypass. Separately reserve pilot/main.ts and joins.ts for continuous transitions without a veil, preserving the exact lateral position.
2. **Resolve walk:dali-gate policy with #558.** Approach [from parking](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-122.60561,232.18811,-115.89365,-12&autostart=1&q=performance), reverse from P2A. IMG_2282 and 2297 show a closed boundary. Request an authorised passage demonstration and opening clearance. Reserve the gate handler in pilot/joins.ts and pilot/main.ts after the transition work. Retain a solid leaf until operation is established. Require continuous legal travel or an explicit restriction with a return on each side. No relocation through the mesh.
3. **Settle the two tails of walk:seafront:paseo with #565.** Walk southwest from P2B via point 1 and northeast from P2F via point 64, then return to the same points. Confirm public limits, tie down the bend and locate the pink-to-timber change using reciprocal photos at each end and the fence turn. Use IMG_2637, 2989, 3054, 3064 and 3036–3045. Reserve seafront data, its reader and P2/index.ts. Require player support for the confirmed extent both ways with no entry to fenced properties or water. Keep the Barraka aisle and offshore boardwalk distinct from the red-railed promenade extension.
4. **Recover the disputed lounge with #565.** From [B3D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=B3D) approach the terrace, look back from B3. Compare IMG_2604, 2607–2609 and 2631. Resolve the rope return and seats against a reverse sand-side view before reserving data/barraka_frontage.json and B3/index.ts. Match guarded Base instances once, verify the clear band and preserve the landing.
5. **Finish the wall and gate as separate photo tasks.** From P2A to P2C and back, measure the stepped return, square cover, round light, lamp bases and timber edge using IMG_2354, 2637 and 2638. Reserve paseo_wall and paseo_details data plus P2/details.ts with #558 and #563. From P2D and P2E verify both piers, plumbago and garden support with #556 using IMG_2485, 2602 and 2766. Reserve seafront_fence data and reader only after the missing side views. Keep the closed threshold and rail collision. Check Layout before fittings, both light settings, and held-out measurements before placement review.
6. **Synchronise the lawn bend protection line.** After the spatial review with #565 and #556, reserve scripts/build_seafront.py and its check. Test the two old legs and the corrected centreline at B3D using IMG_2604 and 2610. Rebuild derived map and path data from the shared source. Require consistent width protection, no paving under the rail and no unexpected movement of seating, posts or crossing.

7. **Restore comunidad-villacana-sign independently of planting.** From the ramp walk east across the paint, face P2D and return west. Reserve P2/index.ts after the route work. Preserve the shared texture once at midday and golden hour, keeping the sign on the outer face only. Verify against IMG_2485 and the P2E reverse view, keep collision closed and the paint flush. No new geometry required.

## Reproduction

From the repository root, start Vite on 4566 with strictPort. Use [A](../../base/README.md) for a matching validated export, or substitute the refreshed #605 loaded-model JSON. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE for system Chromium where needed. Save fresh evidence separately from this record.

~~~sh
python3 scripts/photo_loop.py --area paseo
python3 scripts/audit_wall_candidates.py --area paseo
node scripts/coverage/base.cjs --url http://localhost:4566 --out /tmp/base.json
npm run audit:coverage -- --base /tmp/base.json --area paseo
probe=docs/coverage/areas/paseo/probe.cjs
node "$probe" --check
export PASEO_OUTPUT="$(mktemp -d)"
node "$probe"
node "$probe" --index
node "$probe" --check
~~~

The saved run used Mesa software rendering in Chromium 156.0.8078.79 at 840 × 480 CSS pixels, DPR 1. [Views](views.json) records actual position, yaw, pitch, lens, tier, light and file hashes. The actual field of view was 62° for all pilot and Layout images. P2 and P2A had camera Y about 0.211 and 0.186 m higher in Afterlight than Layout. Check the parking and blended apron support separately. All other midday differences were at most 0.052 m. [Probe](probe.cjs) uses the live Afterlight camera, then the embedded Base Inspect comparison reader at matching horizontal pose and direction with each scene's own ground. Breathing, head motion and vertical differences preclude a pixel overlay. Recheck exposure, shadows and surface support separately. The assertions deliberately detect this baseline's defects and should change with future repairs. The independent browser review owns touch. No physical phone claim.

All 55 files passed the camera, digest, dimensions and image-variation checks. No recorded page errors or failed HTTP responses. P2B Inspect reported the Afterlight lighting request, but the finish marker was absent and the frame still looks like daylight. Use the two actual pilot captures for the lighting comparison. The additional Inspect frame does not verify a completed lighting switch. The initial offline retreat assertion used a nonexistent forward return on paseo-west:1. The dedicated SW test starts from its accessible end and confirms that retreat. The final check uses that trace.

## Evidence after the North Pool stair change

The current [inventory](inventory.json) uses the [#605 refresh](../../../reviews/coverage-605/README.md) after #603 changed the entrance stair material and #608 changed foliage rendering. Its inputs supersede the original dependency hashes. The physical feature set is unchanged. Original photo and browser comparisons retain their capture dates. The change affects the appearance of North Pool steps and leaves geometry, collision and camera definitions unchanged.


[Independent photo and browser review](independent/README.md)
