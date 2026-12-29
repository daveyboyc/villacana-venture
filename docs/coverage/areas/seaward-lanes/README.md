# The walk stops short of Patricia

[Issue #555](https://github.com/daveyboyc/villacana-venture/issues/555) · [PR #582](https://github.com/daveyboyc/villacana-venture/pull/582) · [Open the approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=-113.34448,126.29344,148.56,-12&q=performance&t=midday) · [Face back towards the pool](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=-111.57097,129.19425,328.56,-10&q=performance&t=midday)

**Access incomplete. Base parity and Elena finish unverified.** From the middle pool, Silvia ends in bare ground. The player stops about 90 cm before the mapped junction. Turning around works. Beyond it the map offsets Silvia by another 5.03 m along Patricia. The return from the Jorge end also has a short stub. A single straight extension would miss the offset and the intervening side entrances.

![Approaching the end in Afterlight](captures/S1-midday.jpg)

## What the counts mean

The [inventory](inventory.json) extracts D at `fed970ae`, with unchanged runtime from `27537010`. See [the command and precise inputs](../../report/README.md), the [full local reference catalogue](photos.md) and [browser observations](traces.json). The inventory stores the source hashes, review fingerprint and the two-card variant of the Base export. No placements or access exclusions were approved.

| Scope | Result before review |
|---|---|
| Base | 0/113 verified equivalents or richer replacements. Every ID under `features` remains open. 16 belong to seaward-lanes and 97 to whole-resort. No exclusions. |
| Detail and source links | 36 authored rows and 2,286 runtime component IDs. 1,952 unmatched components, 52 unmatched sources, two ambiguous links, eight duplicate candidates and five instance-count flags. A duplicate flag alone cannot establish double drawing. |
| Public crossings | 0/4 directions verified in D. Both ways of `walk:teodoro` and `walk:lawn` lack D measurements. 12 more edges have unknown access. All 14 edges lack at least one traversal. |
| Destinations | D returned zero destination records. Reachability is unassessed. The local destinations below need reconciliation in #568. Neither tunnel has a placed edge. Zero restricted failures in D supplies no boundary approval. |

Each feature keeps D's owner, candidate areas, evidence, bounds, confidence and component links with a separate inspection lead. The compact component rows identify each Layout and Details count, height range and unresolved flag. Use its ID in the full D export for materials and in A for individual instance keys. The 2,238 shared records across categories recur in other reports. Count each once. The eight duplicate flags concern four unnamed shapes, three Enrique palms and a clubhouse mullion. Pass the latter four to #556 and resolve the unnamed shapes with #568. The estimates in D stay in force, including inferred benches and wall returns.

## Physical checks

The [Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2664) street and boundary-road points agree with [street_layout](../../../../data/street_layout.json) on all six lines. [Google Maps street and satellite references](../../../../reference/README.md) (Imagery © Google, checked October 2026, image dates unknown) put Patricia north of Jorge and Silvia west of Teodoro. Apple Maps 04 shows the intervening blocks and pools. Views 10 and 11 show the Guillermo lane beside the main deck, falling towards the paseo. Roof imagery cannot settle covered connections, lock states or riser heights. Compare those lines with the [actual Afterlight joins](../../../../src/pilot/joins.ts). There is no transfer here from S1 to Jorge, or directly from Guillermo to the coast.

**Reproduce the stop.** Start at the approach link, walk forward and check the actual position. [S1](../../../../src/pilot/areas/S1/plan.ts) finishes the four tile courses at station 29.70. [MP2](../../../../src/pilot/areas/MP2/plan.ts) subtracts 0.23 m of clearance. The mapped north endpoint (−110.64, 129.76) projects to 30.3683 in that frame. The paving lead is 0.6683 m. At 29.47 the interior samples stand. At 29.48 all seven fail. At 30.37 the player cannot start on that axis.

* The new 20 Hz player trace starts at station 26, offset 0.50. Forward input stalls at (−111.5019, 129.2328), station 29.469. Turning 180° and continuing returns past the start to 25.2697 without a reset. Ground stays at 0 m. See `regions.elena.travel` for direction, frame index, X, Z, station, offset, ground and player Y. The clearance columns in `tests` use offsets −1, −0.2, 0, 0.5, 1, 1.5 and 2 m.
* D's earlier centre attempt, `walk:silvia-patricia`, stops at (−111.0818, 128.9761) with tile support and a 0 m worst step. It backs out. The independent reverse start is unavailable. That distinction matters when testing a repair.
* The positive control is clear paving before the limit. The lateral samples at offsets −1 and 1.5 stay outside at 26 m. Keep the residential thresholds closed. An inaccessible unclassified route remains unknown. The separate [B threshold control](../../walk/report.json), owned by the middle pool and outside the 14-edge subtotal, records `walk:mp2-threshold` stopping at (−123.3958, 111.4629) and rejects the reverse entry. Preserve that stop while repairing the lane.

The following is a separate check in each active browser world. `regions.*.runs` stores the open and blocked intervals along each mapped segment at spacing ≤0.10 m, including each end. Crossing another path can produce a few clear samples. A clear point alone proves neither support nor continuous travel.

| D edge suffix under `walk:path-segment:` | Behaviour and destination | Adjacent owner |
|---|---|---|
| `silvia-north:1` | Elena admits 326/335 points from the pool. The last nine fail. Keep the curved gate, four-column paving, individual grilles and planted beds. | #562 middle pool |
| `patricia:1`, `:2` | Neither Elena nor Jorge admits any of 1,275 samples. Eva admits seven near a crossing. Check both the Dalí drain and the east fork. | #558 Dalí, #559 Eva |
| `silvia-south:1` | From (−114.93, 132.39) towards Jorge, only the last 48/417 samples stand in Jorge, beginning at (−96.6574, 164.4025). L3 also draws a clipped lane behind the pool. Coast admits only the last three samples. | #563 south pool |
| `jorge:1` | 1,358/1,364 in Jorge. The first six fail by the Dalí mouth. Coast overlaps 302 points across the lawn. The western flags, portal at 28 m, inferred second portal at 55.8 m, eastern benches and junction are separate checks. | #558, #563 |
| `teodoro-rojo:1` | 801/845 in Eva and 58/845 in Jorge, overlapping by the join. Retain the square-to-octagon transition at E2 transverse station 46.2, octagonal J2 mouth, drain slots, kerb and lamp. | #559 |
| `guillermo:1`, `:2`, `:3` | 297/995 in Jorge from (−33.3332, 104.5992) to (−18.0068, 129.765). Blocked from (−17.955, 129.85) through the bend and lower end. Four Eva samples are incidental. Coast admits none of the line. | #556 owns deck and threshold, #566 paseo, this report covers lane approaches |

### Local support and boundary patrol

In a separate Chromium pass the real J2 and E2 builders ran without the renderer or transfer controller. `patrol` in [traces](traces.json) records 4,820 samples at 20 Hz as X, Z, player ground and downward ray hit height. Each direction starts independently. All ten legs reached the target with a support hit at every sample. The maximum support mismatch was under 0.00015 m. These local checks cannot certify either public crossing.

| World and local endpoints | Round-trip sample count | Largest ground step |
|---|---:|---:|
| J2 Jorge station 0.65 to 136.16 | 2,586 | 0.01866 m |
| J2 Guillermo offsets −24.6 to 4.6 | 562 | 0.00051 m |
| J2 Silvia and Teodoro stubs, offsets 0 to −4.6 | 184 | 0 m |
| E2 Teodoro transverse 1.1 to 78.9 | 1,488 | 0.00298 m |

All twelve off-path probes rejected standing. These include the two private brick thresholds at stations 112.95 and 115.25, both portal sides, both Guillermo ends and Silvia offset −5. The bench link at (115.05, 2) and house-front path at (110.4, 4.3) are visually present but inaccessible. Classify these before changing collision. The mesh census retains all 154 J2 and 113 E2 parent/name groups, including neighbouring scenery, counting instances in each group. Do not add these to the distinct Base denominator.

### Unmapped branches and exclusions

* **Silvia.** Treat `walk:path-tunnel:silvia` as unresolved. IMG_2190/2191/2668 show the level, patterned 1–15 passage. Keep the confirmed single brown doors, knob, recesses, pots and asymmetric exit beds distinct from the two flights. Base uses an inferred western host 6264401UF1366S_part2/part3. The opposing camera headings and IMG_2672–74 cast doubt on that host. No placed match found for the exit planting, path or right planter in S1. The ramp study has no world transform.
* **22–44 versus 2–20.** [IMG_2656](../../../../public/photos-ref/IMG_2656.jpg) looks past the blue number tiles, brown double doors, barred windows, mat and lanterns to a planted court. [IMG_2669](../../../../public/photos-ref/IMG_2669.jpg) instead ends at two pots and an iron gate. IMG_2657/58 and 2574/75 support three rises beside a studded red ramp. The study's 0.15 m rises and 1.7 m ramp run remain estimates. The doors are private. Record the gate separately and confirm its operation before permitting travel.
* **Patricia.** IMG_2561–70 show the signed arch, pebble mats, loggia, planting and lawn ramp. The route may relate to 22–44 but the pins depart from the line by roughly 20 m. Keep `gap:patricia-covered-passage` and the fork by the green mesh in 2571–73 and 2651–54 unresolved. The [survey](../../../../data/levels_survey.json) gives `dali-patricia-mouth-ramp` a 0.20–0.30 m rise over 1.8–2.4 m. Its recorded location differs from the street endpoint. Do not splice these stations without registration.
* **Jorge.** `walk:path-tunnel:jorge` can refer to the unplaced 27–35 sequence (2185–87). A material mask on 6364801UF1366S_part3 proves no opening. The separate 39–67 arcade to Dalí is built in L3, with its lawn gate supplied by the frontage. Check both gate states in 2978–79, the side court and branch between 55 and 57 in 2980–82, and the lawn ramp in 2983–84. Its continuation towards Silvia is unknown. Keep 2557 and 2792 out of this identification. The latter is Alberto. At the west end `dali-jorge-mouth-entry` is flush within 0–0.10 m, with reported laser difference +0.035 m.
* **Secondary destinations.** Test both flagged cross-paths before the west gateway, the lawn at station 39, Silvia at 50.94, Teodoro at 93.415, the bench link at 115.05, the house-front spur starting at 108.2 and the east plinth separately. Rendered side walks may lead to homes. Protect the brick entrances, garden walls, door sills, pool water, planter and private lawn edges. Keep access to unclassified spurs open as a question. Guillermo's lower drain and bend (2488, 2599–2601, 2822–23) need a lane-to-paseo check independent of access to the pool building steps (2775–76).

## Compare the same views

The browser used 800 × 450, DPR 1, 62° vertical field of view at Performance quality. Read actual X, Y, Z, compass bearing, pitch, world and time in [traces](traces.json). Base uses its own standing height. The photo column gives context. Only Return looks towards the same gateway as 2664 and 2671. S1 and End look away from it. J2E reverses the patio view. These are matched renderer poses, without photogrammetric registration or a claim that the phone lens matches.

| Camera | Local photo | Base Layout | Base Details | Afterlight midday | Golden |
|---|---|---|---|---|---|
| S1 | [IMG_2664](../../../../public/photos-ref/IMG_2664.jpg) | [layout](captures/S1-layout.jpg) | [details](captures/S1-details.jpg) | [midday](captures/S1-midday.jpg) | [golden](captures/S1-golden.jpg) |
| Return | [IMG_2671](../../../../public/photos-ref/IMG_2671.jpg) | [layout](captures/Return-layout.jpg) | [details](captures/Return-details.jpg) | [midday](captures/Return-midday.jpg) | [golden](captures/Return-golden.jpg) |
| End | [IMG_2664](../../../../public/photos-ref/IMG_2664.jpg) | [layout](captures/End-layout.jpg) | [details](captures/End-details.jpg) | [midday](captures/End-midday.jpg) | [golden](captures/End-golden.jpg) |
| J2 | [IMG_2182](../../../../public/photos-ref/IMG_2182.jpg) | [layout](captures/J2-layout.jpg) | [details](captures/J2-details.jpg) | [midday](captures/J2-midday.jpg) | [golden](captures/J2-golden.jpg) |
| J2A | [IMG_2697](../../../../public/photos-ref/IMG_2697.jpg) | [layout](captures/J2A-layout.jpg) | [details](captures/J2A-details.jpg) | [midday](captures/J2A-midday.jpg) | [golden](captures/J2A-golden.jpg) |
| J2B | [IMG_2234](../../../../public/photos-ref/IMG_2234.jpg) | [layout](captures/J2B-layout.jpg) | [details](captures/J2B-details.jpg) | [midday](captures/J2B-midday.jpg) | [golden](captures/J2B-golden.jpg) |
| J2C | [IMG_2773](../../../../public/photos-ref/IMG_2773.jpg) | [layout](captures/J2C-layout.jpg) | [details](captures/J2C-details.jpg) | [midday](captures/J2C-midday.jpg) | [golden](captures/J2C-golden.jpg) |
| J2D | [IMG_2823](../../../../public/photos-ref/IMG_2823.jpg) | [layout](captures/J2D-layout.jpg) | [details](captures/J2D-details.jpg) | [midday](captures/J2D-midday.jpg) | [golden](captures/J2D-golden.jpg) |
| J2E | [IMG_2230](../../../../public/photos-ref/IMG_2230.jpg) | [layout](captures/J2E-layout.jpg) | [details](captures/J2E-details.jpg) | [midday](captures/J2E-midday.jpg) | [golden](captures/J2E-golden.jpg) |

**Base to Afterlight.** Both Base modes show a cross lane and a building straight ahead in S1. Details adds shuttered windows and a balcony. End shows the bright lane margins terminating at the junction. In Afterlight the paving ends on bare ground and the opposing mass is absent in both lights. Return retains a narrow passage between buildings but the side openings and boundaries disagree. Base's drawn lines alone cannot establish clearance. The low view is a downward pitch at standing height.

In J2A Base Details has a parked car, palm and flowering wall beside the flags. In J2C Base shows the main pool, club frontage and wall planting missing from the Jorge world. In J2D the Base course continues past the bend where the Jorge build stops. The bench, two threshold gaps and covers in J2 and J2E survive at both light settings. Golden hour adds a strong reflection on the covers. Check support separately from their brightness.

The [Elena controls](../../../reviews/coverage-553/README.md) set the comparison. H1/H9 separate recessed doors, mats and sills. H2/H11 resolve each rise and the ramp. H12 and H6 show individual openings, planting and paving turning into the next space. Keep those criteria, with the local photographic details below.

* **Return.** The four courses survive in Afterlight. IMG_2664 shows white planters at different heights, a red cover, dense growth and a small side stair. IMG_2671 shows projecting grilles, jade plants and the curved gateway. From the southern end, Afterlight shows long bare strips and repeated openings. Preserve MP2's nearer grille pair, `south-lane-left-border`, `south-lane-right-near-bed`, `south-lane-right-far-bed` and tiled reveal while resolving the southern gap.
* **J2, J2E.** The white bench, diagonal side walk, threshold gaps, covers and hedge are present. IMG_2182/2230 show a much fuller garden, tall wall with utility cabinet and lantern, clipped edging, individual balconies and climbers. Recheck the bench station at 112 m against the alternative 106.5 m mark. Three other benches at 64.3, 79.2 and 122.3 remain inferred. Preserve the `jorge-garden-east-wall` and inferred patio returns at 117.5 and 124.5 m. No closure at 111.1 m until `jorge-planter-gaps-vs-aerial` is resolved.
* **J2A, J2B.** Keep the flags, clipped trees, lantern, gateway leaves, lamp on the kerb turn, square-to-octagon break and drainage. The west view lacks the parked-car framing, barred windows and flowering frontage in 2697. At the Teodoro branch, 2234 shows the tiled street plaque, trained climber, balcony brackets and dense hedge up against the turn. The scene has a broad bare strip and plain arched doors instead.
* **J2C, J2D.** The yellow planted edge, square-to-octagon change and covers survive. Looking inland, the clubhouse, overlooking deck, detailed patio wall and plants in 2773 are missing or simplified in this build. Looking seawards, 2823 shows the square-tile descent turning at a white wall, a slot drain, window and tall planting. J2 ends in grass beyond the planter.
* **Source checks.** [J2](../../../../src/pilot/areas/J2/index.ts) draws the shared Jorge kit, then replaces the lawn and longitudinal courses, splits the border and adds a planter return with seven flower clones. It suppresses `jorge-sign-letters` (Base component `d64a65f36f04c0cbedf64d25`), both `jorge-plaque` instances, olive and several climber and strelitzia groups. Check the plinth against IMG_2597. Check mural planting before adding any overlapping substitute. Of 52 candidate building parts, 38 pass the J2 extrusion filter. Roof, rear face, sill and support correspondence remain open even where the same ring is used. Respect [P2 dressing exclusions](../../../../src/pilot/areas/P2/houses.ts), including the disputed Silvia canopy.

### Evidence limits

The [photo pack](../../../../refs/areas/seaward-lanes.md) contains 159 photographs. Only IMG_2642 has a solved entry. Its [pose](../../../../data/photo_poses.json) faces the south lawn at bearing 63.817°, control RMS 6.6 px, no held-out RMS and large position uncertainty. It cannot fix the other mouths. The other 158 files lack a solved pose, including files with initial guesses. The local copies were decoded at full stored dimensions. The photo comparisons above use the named local sources. The remaining catalogue entries supply context and leads.

The wall audit's seaward row reports 18 setbacks (338 m), zero untraced zero-storey enclosures and two wall gaps, six candidates for measurement and 14 for estimates. Preserve the four local D gaps including the separately logged Silvia lawn corner and Patricia passage. The [open requests](../../../../data/photo_requests.json) include `jorge-gateway`, `jorge-middle-lawn`, `jorge-silvia-junction`, `jorge-houses-56-86`, `jorge-27-35-passage`, `jorge-east-square-on` and `jorge-benches`. Request an uninterrupted ground sequence across both offset corners with plaques, each flight and its return visible, plus paired views of either end of the 55–57 side lane. No photograph here authorises a shortcut through a garden.

## Proposed tickets for #568

These are proposed scopes. Preserve the listed controls at both light settings, test the outbound journey and return without moving the camera by hand, check floor contact, and block private thresholds. Revert the individual slice and invalidate its evidence if a protected route, control or gate regresses.

| Priority and scope | Reproduction, evidence and acceptance | Proposed reservation and dependency |
|---|---|---|
| 1 · Complete the offset at `walk:silvia-patricia` | From [MP2R](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R) walk to both corners, the fork and Jorge branch 50.94, then back. Replace the dead end with supported paving along the confirmed route. Keep the photographed private step closed. Use 2664/2671 and the new crossing sequence. | #562 and #563 agree endpoints first. Reserve S1, MP2 plan and J2 branch separately from any shared join. Recheck #391's historical proposal against current main. |
| 1 · Guillermo lower approach, `walk:path-segment:guillermo:2` and `:3` | [J2D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2D) to the drain and bend, return from the mapped lower lane. Follow 2822/23 and 2488. Require a supported turn, planter continuity and evidence of any gate before connecting to [P2D](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2D). | J2 profile and P2 boundary after #556 and #566 resolve the actual exit. Keep the deck, wall and closed gaps protected. |
| 2 · Separate the two `walk:path-tunnel` records into identified mouths | [S1 return](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R) and [J2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2A) are safe approaches. Resolve 1–15, 2–20, 22–44, Patricia, 27–35 and 39–67 independently. Test every confirmed accessible mouth to court and back. Keep closed doors and gates solid. | Evidence pack first. Split measured corrections to silvia_map, seaward_paving and south_pool_passage between owners #558 and #563. Never move all masks together. |
| 2 · Crossings and spurs | [J2B](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2B) to Eva and back via Teodoro, then Jorge station 39 to the lawn and back. Record both directions in B, reject displacement or loading interruptions. Classify side paths against 2182/2234/2697/2982. | #559 and #563 coordinate one joins owner. Collect evidence before changing behaviour. |
| 3 · Recover suppressed Jorge details | [J2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2) to [J2C](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2C) and back. Restore the two plaque faces and sign lettering on confirmed supports, one copy each. Match 2234 and 2597. Review private sill, planting and canopy clearance separately. | J2 filter and dressing after frontage registration. Keep inferred benches provisional. |

## Repeat

Run the [D procedure](../../report/README.md) in a clean checkout. To reproduce the same inventory variant supply the verified full A export whose hash matches `inventory.inventoryHash`. Use a disposable worktree for new captures. The last three commands below run in another shell at the root, with Vite still running. On a software host use the [Mesa Chromium settings](../../views/README.md) in a launcher selected by `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.

~~~sh
python3 scripts/photo_loop.py --area seaward-lanes
python3 scripts/audit_wall_candidates.py --area seaward-lanes
npm run audit:coverage -- --base /tmp/base551.json --area seaward-lanes
npm run dev -- --port 4555 --strictPort

node docs/coverage/areas/seaward-lanes/probe.cjs
node docs/coverage/areas/seaward-lanes/probe.cjs --patrol
node docs/coverage/areas/seaward-lanes/probe.cjs --check
~~~

The last command works alone on the saved evidence. It checks local source digests, counts, stop and retreat, image checksums and camera alignment. When the generated D file is present it also reconciles all 2,449 record IDs and both directions of each edge against the captured variant. It deliberately rejects an incomplete capture set. Movement traces use the real Player integrator with synthetic forward input. The matched images are desktop Chromium. Neither emulated touch nor desktop establishes phone performance.


[Independent photo and browser review](independent/README.md)
