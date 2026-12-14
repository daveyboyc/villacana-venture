# W2 · Calle Eva west

Agent 2 · 14 December 2026 · PR #377 · base `e6dac00` · local work only

**Provisional visual reconstruction. Keep out of verified totals.** The modeled walk runs from the west face of the southwest pool gate to the tangent where the path turns toward Dalí. It replaces the part of the 15.8 m stub above the gate. Of the 34.64 m along the proposed centre, the last 5.14 m approaching the gate reconcile conflicting traces. The curb, street, parked vehicles, opposite backdrop, bend and Patricia fork need D2. Looking out over the unfinished western end is an integration failure until then.

[Compare the photographs and renders](compare.html) · [Aerial overlay](plan.jpg) · [Inspect Layout](views/inspect0.png) · [Show details](views/clear1.png) · [Reviews](reviews.md) · [Workflow experiment](workflow.md)

## Coordinator handoff

Apply the scoped changes to the pilot base in a clean integration tree. Then check and apply the **separate** coordinator.patch. It adjusts only pilot assembly, hero list and shadow bounds, the local bounce term, procedural facade suppression and the stub’s surface, collision and filler. Do not apply the same changes twice. W2 adds no audio, player, pool or shared data changes. If rejected, leave the base pilot active. No shared patch is active in the package checkout.

| Join | World x, z and floor (metres) | Direction into W2 | Boundary |
|---|---|---|---|
| B0–W2 | −138.577754, 102.212553, +0.50644 | ~229° toward Dalí on the taper, then 238.83° | B0 station 3.45, 0.15 beyond gate centre. B0 owns the gate, full head, leaves, ramp, steps and landing levels. The coordinator patch lets W2 finish the 0.85 m landing from B0 station 2.60 to 3.45 with the same paving. It tapers the landing half-width from 1.05 to 1.00 m inside the piers. Opening 1.70 m, usable player centre ±0.61 m at gate. |
| W2–D2 | −167.692, 120.859, +0.810 | 58.83° toward pool | Stop at station zero. D2 owns the surveyed tangent continuation, arc, curb and fork. Confirm level before connecting. |
| Miguel side opening | −149.129859, 108.629374, +0.600 | cross lane from NW | Original inferred outlet projects to s 22.212, c −0.857. Keep existing passage only as a provisional exit. The opening in the W2 facade spans s 20.78–23.61. |
| E2 | no direct overlap | via B0 | Middle pool courtyard and east gate remain outside this package. |

For the straight span use **P = (−167.692,120.859) + s (0.855634,−0.517582) + c (0.517582,0.855634)**. Stations count toward the pool. The lane edges are c ±1 m, the usable walking strip ±0.77 m. From s 29.5 subtract 0.885521 × (s−29.5)/5.062193 from c. Chainage remains projected. The edge at the gate differs from the B0 normal by about 0.13°. Dimensions in plan.ts and index.ts are authoritative for this proposal.

Four 0.40 m terracotta tiles plus pale 0.03 m joints, pitch 0.43 m. The longitudinal joint origin is s 34.64219 and the centre grout runs on c 0. The last 2.56 m blend the cross grid to B0’s 0.42 m pitch and 20 mm grout shift. Aggregate strips occupy 0.86–1 m. The small insert pattern belongs inside the porch only. The second drain sits at s 26.08, independent of s 0.45 at Dalí. Neither is a new step. The curb outside the drain remains open.

## Evidence inventory and walking sequence

Read the numbered IMG originals in the Villacana Drive folder, including 2550, 2555 and 2704 discovered from the wider sequence. The contact sheet, tags, pins, Inspect and laser grid help locate the sequence. The comparison page uses existing repository web copies. No original is included. Positions below are working estimates. Facing the pool the left is NW and right SE. Reverse those sides to walk west.

| Station | Left toward pool | Right toward pool | Sources and confidence |
|---|---|---|---|
| W01 · 0–5 | Lamp, hatches, green bollard, lawn. The road and car bays sit beyond. | Kerbed soil and clipped box, roses, wall behind. | 2552, 2553, 2704–06. Drain and boundary observed. Arc outside scope. |
| W02 · 5–11.7 | Strelitzia, tiled turn, side door on cross wall and a separate lane door by the street sign. | Timber garden gate and spur, patio dividers behind wall at s 6.5 and 10.84, climbers. | 2705–07, 2551, 2553, 2555. Individual frontage order supported. Garden depths, brows, upper shutters and exact leaf forms estimated. |
| W03 · 11.7–20.78 | Wall at c −1.8 then −1.5, metal grilles, raised planter and broadleaf tree. | Wall at c 3.6 to s 15.19, returns to 4.62. Palm, columnar planting and double gate in setback. | 2549 **faces west**, 2706, 2707. 2550 likely this double door by matching ironwork and paired cypresses. Door identity and station remain estimates. |
| W04 · 20.78–29.54 | Provisional Miguel opening, second planter and grilles. | Return at s 24.24, low wall and crowned gate beside grate, white plinth and private steps toward a second recessed door. | 2549, 2708, 2248. Neither measured connection nor surveyed doorway depth. 2702 and 2703 show another stretch by Dalí. |
| W05 · 29.54–34.562 | Private arched porch, two clay-topped steps with ramp on pool side, pot, blue inserts, lamp, raised flowers under grille. | Utility covers, last entry, mailbox, tapering wall to gate. | 2708–10, reverse 2248. Exact taper, hatch sizes and recess depth inferred. No image proves the porch connects to Miguel. |
| W06 · B0 | Gate with climber, steps to the left going down. | Ramp on the right going down. | 2711–12 look into the garden. 2333 looks back up. 2339 and eva_walled_lawn belong to the east gateway and are excluded. |

## Placement limits and requests

Affected reference IDs for comparison are eva-lane-west, eva-west-frontages and their child features, 6265801UF1366N_part5, 6264401UF1366S_part3, middle-pool-sw-gateway and middle-pool-sw-steps. The latter two are controls. Shared registry, survey and graph remain read-only. The proposed cuts apply only to the pilot mass generator.

The nearest NW registry face projects to c −1.45…−1.52 at s 16.28–29.53, the SE face to +1.00…+1.03 at s 24.24–32.93. Centring on the mapped c ≈−0.90 would put the NW paving edge at −1.90 inside the house. On the reference tile axis the planter fits with only centimetres to spare. The gate centre, however, falls back at c ≈−0.886. The straight sightlines of 2248 and 2708 do not establish the bend used here. Canopy hides the crucial edge on Esri World Imagery. The 25 Eva structural features are seen only. There are zero solved controls for these views, zero fixed or measured grades, no defensible RMS, worst residual or held-out error, and no placement-verified-by edge.

The frozen lidar_check.py grid in data/terrain.json uses the 2020–21 PNOA 1 m MDT resampled at 2 m. Reference deck zero is 5.05 m orthometric. SW foot +0.16 and rise +0.53 put its landing at +0.69. B0 uses 0 and +0.50. Retain the three B0 rises of 1/6 m and the 2.60 m ramp. The 30 mm rise discrepancy lies within the 0.45–0.55 photo range. The roughly 19 cm datum difference persists. The W2 profile follows the broad fall and ties to B0 and the provisional Miguel height. It does not adopt the reference model’s separate +0.35 offset again.

| s | 0 | 10 | 18 | 22.212 | 29.5 | 34.562 |
|---|---:|---:|---:|---:|---:|---:|
| Survey grid | .957 | .982 | .773 | .763 | .714 | .747 |
| Pilot | .810 | .800 | .610 | .600 | .550 | .506 |

1. From the gate centre photograph west along the centre joint to the drain, then from the drain photograph the same line back. Include a tape perpendicular to the porch and both facade bases. Measure gate jambs to the central grout and first and last planter corners. This resolves taper versus an offset registry or gateway.
2. At each planter end take two displaced obliques 3–5 m apart including the opposite entrance sill. At the Miguel exit photograph the porch and drainage line together. Repeat looking back through the covered space to the courtyard. This tests continuity and distinguishes the arch from the private porch.
3. Level from the middle pool deck through the foot, both ramp heads, gate, both grates and D2 curb. Record a tile and joint separately and the height at each private sill. The known inverted parking/footpath issue remains with D2.
4. From the lawn bollard face the upper shutters, roof edge and full door return. From the opposite bed take a second oblique of the presumed 2550 double gate. These fix uncertain window counts, coping profiles and the spur width.

## Verification

Reviewed geometry `6085284` on `e6dac00` with coordinator.patch SHA-256 `f503c01b7005dce6eaa596c8c0cac27128605c8b1ce2fc3140f2c890692b5ffd`. The final documentation commit also adds coverage to the local test. No shared code is in the scoped commit. No deploy or push. The comparison script uses a 480 × 640 portrait viewport and a fixed-time capture. It resets exposure between views. The five new views use +0.64 EV. The B0 check uses zero bias. The existing interactive viewer uses its responsive FOV, so use the capture script to reproduce framing exactly.

Run in a disposable integrated checkout with dependencies installed. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE to your Chromium binary. Start Vite with `npm run dev` and set PILOT_BASE to its origin. Example links are [Eva gardens](http://localhost:4731/pilot.html?cam=W2-2706&t=midday), [Porch](http://localhost:4731/pilot.html?cam=W2-2709&t=midday), [Reverse](http://localhost:4731/pilot.html?cam=W2-2549&t=golden) and [B0](http://localhost:4731/pilot.html?cam=H20&t=midday).

```sh
node scripts/pilot_W2_route.cjs
node scripts/pilot_elena.cjs
PREFIX=w2- node scripts/pilot_W2_views.cjs
TIME=golden PREFIX=sun- node scripts/pilot_W2_views.cjs 2706 2708 2549 2710 2709
python3 scripts/pilot_W2_map.py
```

| Test | Observed result |
|---|---|
| Production build | Passed TypeScript and Vite. Large chunk warning. Isolated build regenerated public/patio-walls.json, restored after the run. |
| check_eva_lane, check_eva_walled_lawn, check_levels, check_dali_threshold | Passed. Only source checks. |
| build_references.py --check | 687 references, 645 reviewed, 0 problems. |
| test_reference_index and test_placement_verification | 17 and 31 tests passed. |
| check_placement_changes.py --base origin/main | Passed for scoped and integrated trees. No new approved placements. |
| npm run test:layout | **Fails** at the same South Dalí approach rise of 0.16 m on the untouched baseline and integrated build. Outside W2. The test stops there. |
| pilot_elena | Passed including existing gate, water exclusion, passage sightlines and three B0 risers at 1/6, 2/6 and 0.5 m. |
| pilot_W2_route | Three completed B0 return walks, independent Miguel out-and-back and 31 transverse checks. 723 ground rays, max absolute difference 11.1 mm including covers. 51 extra landing rays within 2 mm. Torso rays on three tracks and private limits passed. Counts remained 21 W2 meshes, 80 world emitters, 10 world children. 15 lane and 7 rectangle slots. Synthetic excess rejected by test. |
| Controls | Touch-emulated Chromium opened W2-2706, switched Sound on → off → on and downloaded a valid 360 × 540 JPEG via Save still. This was before the last planting and landing pass. No changes to settings or the surf and birdsong implementation. Audible balance, real touch hardware and sustained performance remain unverified. |

No full H1–H20 visual rerun, streaming lifecycle, deployed preview or physical device timings are claimed. Keep coordinator acceptance pending the neighbouring geometry, shadow-fit checks, baseline layout failure and missing measurement evidence.
