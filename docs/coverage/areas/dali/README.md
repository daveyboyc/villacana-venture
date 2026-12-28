# Z04 · Pintor Dalí

[Issue #558](https://github.com/daveyboyc/villacana-venture/issues/558) · [PR #586](https://github.com/daveyboyc/villacana-venture/pull/586) · [From Cervantes](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2&t=midday&q=performance) · [Back from Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2R&t=midday&q=performance) · [Eva turn](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2E&t=midday&q=performance)

**Access incomplete. Finish below Elena.** The corridor between Cervantes and Eva has marked parking and a tree screen. The asphalt continues beyond the walkable limits. The two approaches to the sea gate are accessible locally, with a jump through a closed leaf. Neither that jump nor the long view down the road establishes a through journey.

| Looking towards Eva | Looking back towards Cervantes |
|---|---|
| ![Afterlight D2](captures/D2-midday.jpg) | ![Afterlight D2R](captures/D2R-midday.jpg) |
| [IMG_2269](../../../../public/photos-ref/IMG_2269.jpg) · [Layout](captures/D2-layout.jpg) · [Details](captures/D2-details.jpg) · [Golden](captures/D2-golden.jpg) | [IMG_2270](../../../../public/photos-ref/IMG_2270.jpg) · [Layout](captures/D2R-layout.jpg) · [Details](captures/D2R-details.jpg) · [Golden](captures/D2R-golden.jpg) |

## What was counted

The [inventory](inventory.json) preserves D's version, input digests, fingerprint, literal IDs, source joins, levels, bounds, materials, confidence, summaries and records. D ran on claim `5408bfa6ccd750d32605c93b824ca2308e281ddd` over main `3347803581c0290100f76f97305e5621d7916904`. The pinned A export at `85d6613f` uses two crossed banana cards. There are no changes under src, data or public from A to that main. These images represent both baseline and candidate. No geometry, access, grade, confidence or placement changes. No dated regression inferred.

| D record | Result |
|---|---|
| Features | **0/175 verified**. All remain in `summaries[0].missingParity`. 60 owned here, 115 whole-resort. 21 photographed, 42 estimated, 19 inferred, 37 registry, 56 unknown. Zero approved exclusions. |
| Buildings | `supplement.parts` lists all 37 footprints. Nine one-storey, 24 two-storey and three three-storey. Keep zero-storey `6265801UF1366N_part1` pending outline review. No approval of rear faces or supports. |
| Links | 119 authored rows and 4,860 components. 4,333 shared records across all categories. Count once in #568. All 5,210 records placed by D, including broad bounds that can intersect unrelated areas. |
| Findings | 4,275 flags under `byProblem`. 4,065 unmatched components, 87 unmatched sources, 54 untested edges, one defective crossing, five instance counts, three possible duplicates and three exclusion reviews. |
| Access | D classifies all 55 edges and `walk:parking:Dalí car park` as unknown access. Public destination and direction denominators both zero, **unassessed**. Zero recorded restricted failures gives no clearance. |
| Secondary index | `supplement.extra` lists 92 literal nested or container IDs lacking an exact feature/authored sourceId match across the ten inputs scanned by [probe.cjs](probe.cjs). File stems resolve under data/. Some have aliases, composite parents or a route instead. Do not add 92 to parity. |

Resolve the suspected BoxGeometry duplicate at (−119.35, 234.25), exactly the coastal mesh bend, with #566. Pass the Elena pot foliage and unnamed shape near (−117,118) to #567 and #562. Check three hedge instance counts and two unnamed primitives across areas in #568. Keep `cervantes-east-plumbago-kerb`, `cervantes-patio-north-east` and `middle-pool-curved-hedge-patio` in the denominator pending #560/#562 review. The supplemental index includes suppressed curb candidates. Do not draw the old `dali-curb-1-0` and `dali-curb-1-1` over the shared strip.

## Map and photo constraints

The [Base map](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2266) and [skeleton](../../../../public/map/skeleton.json) put Dalí on the west. Street and boundary-road points agree for Loira, Dalí, Cervantes, Eva, Patricia and Jorge. [Google Maps street and satellite references 01 and 02](../../../../reference/google-maps/) (Imagery © Google, reviewed October 2026, image dates unknown) and [Apple Maps 04 and 06](../../../../reference/apple-maps/) show the western parking strip, north turn and southern bend. They cannot resolve a sill or grant right of way. Compare [Afterlight's joins](../../../../src/pilot/joins.ts). None of the five region crossings runs down Dalí. The coastal gate transfer is separate. The labelled street west of the fence supplies no evidence for an opening.

[All 68 local photos](photos.md) were decoded at full repository resolution and checked by contact sheet and native-resolution detail crops, with whole frames opened for the principal comparisons. No solved Dalí camera. Named views are estimates. In particular IMG_2270 shows an arch and a covered motorcycle beside a raised planted corner. Its heading helps check the reverse view, but the D2R station cannot be inferred from that alone. IMG_2552 looks **out** from the curve. D2E looks **in**. IMG_2218 looks over roofs and supplies no ground clearance.

The [survey](../../../../data/levels_survey.json) distinguishes block plateaus around +1.74–1.79, +1.14–1.19 and +0.63–0.69 m. The road falls about 1.84 m overall. Do not subtract the pilot's local D2 grade (0.85 to 0.81) directly from these. [The photo loop](../../../../scripts/photo_loop.py) leaves `dali-eva-patricia-footpath-inverted` open. The old +0.12 m text conflicts with later Base work. [door-sills.ts](../../../../src/door-sills.ts) samples parking and lower path independently, then banks the lawn. Photos 2556/2558/2703/2704 and the survey support higher parking by roughly 0.25–0.35 m. The exact retaining section still needs side views and independent height review.

Wall triage found no local zero-storey enclosure candidates, two NE setbacks (16–36 m needs photos, 66–72 m estimated) and three recorded gaps. Hand `gap:jorge-silvia-lawn-wall` to #555/#563. Keep `gap:dali-house-fronts` and `gap:dali-north-plateau-drop` here. The four photo requests below stay open.

## Browser travel

[Traces](traces.json) store all 55 D edges and 22 extra lines in each of three relevant Afterlight builds. Each test uses the active page's Player at 20 Hz, with forward input and heading to goal. `a` and `b` are east X and south Z in metres. Sample triples add ground Y in the current world's datum. Arrival is within 0.11 m, stall is eight movements under 1 mm. `back` turns around **without resetting**, including after a stall. `reverse` attempts an independent start at B. A refused start has no trajectory. Straight-line failures need not preclude a bend. The catalogue records mesh labels intersecting the study rectangle by transformed geometry bounds, including background. Instanced geometry and unnamed batches cannot be located by label. Separate downward rays on ordinary meshes spot-check support.

These synchronous updates test collision in one world at a time. They bypass frame-driven transfers, input handling and visible loading. The gate has a separate real keyboard replay below. Do not add observations across builds or replace D's unknown access labels with sample counts.

| Site and replay | Observation |
|---|---|
| [Cervantes crossing](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2&pose=-184.31213,76.07608,239,-17) | W1 station 12 to road and back both ways. Worst sampled rise or fall 0.0108 m. Drain and red cover at foot of raised tiled apron. |
| [North](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2&pose=-194.17427,83.11517,334,-8) | `walk:path-segment:dali:1` through `:3` and the Loira, plateau and arch candidates have no start in Elena. `:4` stalls in reverse at (−195.298, 80.939). Continue from D2 on bearing 334° to reproduce. |
| D2 ↔ D2R | Stations 0–46.1 and offsets ±1.4 m succeed each way and return. Worst step 0.0001 m rounded. Separate `hedge` and `bays` tests at station 20 stop at (−187.317, 100.991) west and (−184.188, 99.321) east and back out. Preserve fence and vehicle boundaries. Empty bay exclusion is a collision observation, with intended access unresolved. |
| [South](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2R&pose=-174.11664,123.39781,154,-9) | `:5` stalls at (−173.225, 125.094) before the mapped Eva node (−171.85, 127.95). Returns. Reverse cannot start. D2R to station 55 stops nearby. At −8 and +55 the surface is 0.85 and 0.81 above zero ground. [D2](../../../../src/pilot/areas/D2/index.ts) deliberately draws road context from −70 to +105. At 0, 20 and 46 the rays agree with ground within 0.001 m. |
| Eva branch | A diagonal from D2R straight to W2 station 5 stops at (−172.5495, 122.696), then returns. Opposite direction reaches. This line cuts the margin. Preserve the turn via W2 station 0. Do not turn it into a one-way route finding. |
| [Down from Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2E&pose=-164.08363,122.7668,154,-42) | The ramp at W2 station 2.1 works both ways to cross-offset 4.8. Worst step 0.0096 m. Continuing towards Patricia stalls at (−163.2796, 124.0839), ground 0.4412. It backs out. The opposite end and the separate Patricia ramp cannot start. The pilot fall of 0.39 m ends on a temporary lawn. |
| House side | Of `walk:path-segment:dali-shared-footpath:1` through `:40`, only `:20` passes in both directions at the crossing. Reverse `:19` and forward `:21` stop at (−185.819, 76.070) and (−185.069, 77.434). Remaining segments have no start in Elena. Across the 110 D directions there, two reached, four stopped, 104 lacked a start. |

### Coastal gate

[Inside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-122.60561,232.18811,-115.89365,-12&autostart=1&q=performance&t=midday) · [Outside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-125.39439,233.54189,64.10635,-12&autostart=1&q=performance&t=midday) · [IMG_2297](../../../../public/photos-ref/IMG_2297.jpg)

Hold W in these views. The [B patrol](../../walk/report.json) preserved in `supplement.gate` crosses `walk:dali-gate` on both approaches. Largest stride **1.8368 m each way**, worst height change 0.0524 outward and 0.0507 inward. It flags jump and transition. [throughGate](../../../../src/pilot/joins.ts) selects a point 1.1 m opposite and [walkOver](../../../../src/pilot/main.ts) relocates the player behind a veil. The picture and [gate record](../../../../data/coastal_gate.json) show a closed leaf. The pedestrian opening must remain. Public operation and locking are unresolved despite #434's historical wording. Never infer permission to walk through a solid leaf or replace it with continuous fence.

Our continuous Player runs stop on **both** faces at (−123.753, 232.750) and (−124.247, 232.980), just as expected with no frame callback. `dali-coastal-access:1` and `:2` cannot start at the gate centre. The mesh control at X ≈ −120 stops either way. `:3`, `:4` and the direct outside-to-paseo link reach and return with ≤0.015 m ground change per sample. Keep the outer gravel and pink paving clear (#566). The test would catch opening the mesh or sealing the apron.

### Two different Jorge approaches

* [J2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2A&pose=-137.5446,193.5089,240,-12) looks back down the western flagstones when turned to 240°. Both local approaches from Jorge station 5 stop at (−137.964, 193.780), about 0.50 m short of (−138.41, 194.01). They return. No D edge starts in the Jorge build. Compare [#555](../seaward-lanes/README.md) and IMG_2280/2696–98. Keep `dali-jorge-mouth-entry` flush and the CCTV post outside the path.
* [L3](https://daveyboyc.github.io/villacana-venture/afterlight?cam=L3) is the separate 39–67 arcade through `6263501UF1366S_part1`. The player reaches the lawn side and returns, worst sampled change 0.0026 m. The estimated 20.4 m passage includes two covered bays and an open court. Check the gate and side openings with #563. Do not assume passage through private patios.
* In Coast, Dalí segments 9 and 10 work both ways through the turning area, as does `turn`. Segment 8 stalls heading inland at (−132.072, 214.539) and has no start at Jorge. Segments 6 and 7 have no start in any tested build. Coast's D subtotal is eight reached, five stopped, 97 unavailable. The three build totals describe local probes, not independent route counts.

**L3 threshold defect.** [Face out from L3](https://daveyboyc.github.io/villacana-venture/afterlight?cam=L3&pose=-120.92,216.71,238,-36&q=performance&t=midday). The player reaches the turning area, but `approach` jumps from (−122.7935, 217.6915, 0.4148) to (−122.8865, 217.7402, 0.6831). The independent reverse drops 0.2687 m. The immediate return drops 0.2695 m. [IMG_2985](../../../../public/photos-ref/IMG_2985.jpg) and [2986](../../../../public/photos-ref/IMG_2986.jpg) show grooves between the rounded kerbs and asphalt. No comparable riser is visible. This is a software height change, not a surveyed step. [L3](../../../../src/pilot/areas/L3/index.ts) supplies ground until the foot at 10.2 m from the arch. [P2](../../../../src/pilot/areas/P2/index.ts) then selects a surface hit or inland fallback.

[The low view](captures/threshold-midday.jpg) shows green ground between the flagstones and asphalt. The 27 downward rays in `regions.coast.threshold` use shared passage stations, at centre and ±0.20 m. At t=10.19 m player and visible ramp agree at 0.4115. At 10.21 m the parking mesh and player agree at 0.6848 on centre. The **0.2733 m discontinuity over 2 cm** also appears on the sides (0.2715–0.2737 m). At exactly 10.20 m the centre ray finds only the backing surface at 0.1562 while ground remains 0.4111. A single edge miss could reflect triangulation. Investigate that gap as well as the definite height change.

## Ground, corners and finish

[Camera manifest](views.json) records every requested pose, actual position, light, lens and image hash. Chromium 156.0.8078.79, 840 × 480 CSS pixels at DPR 1. Afterlight performance tier, midday and golden. Base uses Inspect's embedded comparison camera at 1.62 m, daylight Layout and Details with an extra [lighting pass](captures/D2-lighting.jpg). Horizontal positions, headings, pitch and 62° lens match across the twelve paired sites. Each renderer keeps its own ground. The blue dashed Base lines are aids. The arch and Patricia are Base-only diagnostic poses where no corresponding Afterlight start was established. There is no phone performance claim.

**Elena controls.** Compare [H1](captures/H1-midday.jpg), [H9](captures/H9-midday.jpg), [H2](captures/H2-midday.jpg), [H12](captures/H12-midday.jpg), [H11](captures/H11-midday.jpg) and [H6](captures/H6-midday.jpg). Separate recessed leaves, lit reveals, patterned floors, white nosings, kerbs around planting, layered lamps and drains remain legible. The single-colour H9 Base diagnostic in D concerns a different capture. Keep it open. Dalí lacks comparable face-by-face work.

| Site | What to preserve and what remains open |
|---|---|
| [Northern approach](captures/north-midday.jpg) · [arch in Base](captures/arch-details.jpg) | 6165501UF1366N and 6265201UF1366N frontage blocks. The apparent north climb and bend cannot establish a step count. Distinguish the missing plateau transition from the documented 0.16 m arch nosing. IMG_2477/2478 show a sloped return, threshold grate, paired pots and lanterns, patterned covered floor and gate beyond. Verify private versus shared access beyond the opening. Keep the inferred northern patio walls provisional. |
| [Cervantes](captures/apron-midday.jpg) · [north strip](captures/strip-midday.jpg) | IMG_2266/2275/2471 show the tile-to-asphalt join, red cover and slot. Preserve the inset and white edging. The pilot has a pier and lamp, then bare ground. Base [Layout](captures/strip-layout.jpg) continues the house path. IMG_2267/2472/3086–89 show tile border, high lawn, bin and pier, rejas and climbers. North retaining edge about 0.35 m. South kerb about 0.14 m. Preserve distinct lawn slopes. |
| [Eva](captures/D2E-midday.jpg) · [ramp foot](captures/low-midday.jpg) | Keep W2 grid, drain, planted corner, black lamp, low light and curved inset. Compare the full curve and grate in [Layout](captures/D2E-layout.jpg) and lamp camera, two covers and drain opposite in IMG_2552. The tiled branch ends abruptly. Base and pilot edges differ even at the same requested pose. |
| [Patricia](captures/patricia-details.jpg) · [south view](captures/south-midday.jpg) | IMG_2291–93, 2556–58, 2700–04 show Marta plaque, loggia, barred windows, grass then retaining kerb, five-tile mouth, angled hatch, red grate, shuttered niche and cactus. Resolve historical ~3.7 m mouth discrepancy before connection to #555. Keep the five stepped planters, eight wall pieces, four garden doors and upper balconies/verandas in the visual inventory. No through path across garden thresholds. |
| [Jorge](captures/J2A-midday.jpg) · [arcade](captures/L3-midday.jpg) | Keep irregular paving, garden edges, arcade arches, ceiling and court, upper shutters, climbing foliage and flared approach. IMG_2294/2295 show heavier planting, mouldings, mats, coach lamps and grille work. Estimated private W1–W3 west patios and W4 seating, SW garden, south seaward terraces S1–S4, walls, kerbs, striped shades and both palms count visually. No route through homes, beds, pool water or private gates. |
| [P2](captures/P2-midday.jpg) · [P2A](captures/P2A-midday.jpg) | Protect solid west wall, narrow gate, pier, bent mesh, wall-foot tile and yellow edge, blended outer apron and palm pair. IMG_2281–84/2296–97/2989 show a shrub, plaque, signs, curved yellow marking and modern lamp. The pilot gate view is bare at the pier. IMG_2637/2638 constrain the pink edge and stone return outside. |

### Parking detail by source bay

The current [Details data](../../../../data/dali_car_park_details.json) and component names contain **18 cars**, including the two later additions. All are estimated. Preserve their complete identities and styles in `supplement.parkedCars`. The D2 views show empty bays in both lights. Missing instances outside the matched views still need reconciliation. Keep some spaces clear and check tyre contact, unbranded plates, bumpers and mirrors at each crossing.

| Ring | Base component prefixes | Check |
|---|---|---|
| 0 | dali-car-r0-b1, dali-car-r0-b2, dali-car-r0-b5, dali-car-r0-b9, dali-car-r0-b13, dali-car-r0-b15, dali-car-r0-b17 | North through arch, IMG_2267/2477. Northern occupancy unknown. |
| 1 | dali-car-r1-b2, dali-car-r1-b5, dali-car-r1-b9, dali-car-r1-b13, dali-car-r1-b16 | Cervantes to Eva, IMG_2269/2270/2276–79/2524–26/2554. Protect final bay clearance. |
| 2 | dali-car-r2-b2, dali-car-r2-b6, dali-car-r2-b10, dali-car-r2-b14 | South of Patricia, IMG_2699/2700/2701. Clip paint around ramp and planters. |
| 3 | dali-car-r3-b2, dali-car-r3-b6 | Beyond Jorge, IMG_2280/2283/2294. Leave arcade foot and turning apron free. |

Protect D2's gritty asphalt, T paint, white toe, plinth, dark clipped hedge, three estimated lanterns and seeded `D2-west-screen` (16 trunks, 352 crowns). The continuous dark band misses the exposed rusty chain-link and drain gaps in IMG_2269/2524/2552. The trees read as repeated masses. Keep the clipped ivy reaches in IMG_2987/2988 distinct. Compare all 12 Base lantern stations, Eva CCTV, five `dali-lawn-bollard-0` through `dali-lawn-bollard-4` units and the Strelitzia, jacaranda, fan palms, cycad and loquat in IMG_2268/2290/3082–89. No evidence supports copying a generic line of lamps or gates.

## Repair proposals for #568

These are candidates for new main-branch tickets after the combined audit. [#389](https://github.com/daveyboyc/villacana-venture/issues/389) and [#434](https://github.com/daveyboyc/villacana-venture/issues/434) supply historical scope. Coordinate the source inventory with #131. Split the road at each junction. Each ticket should reuse the corresponding replay, IDs and photo row above, check Base Layout, Details and both lights, walk in and out on desktop and touch, and verify support and protected boundaries. Revert the scoped repair if a retained route, surface, fitting or exclusion regresses.

1. **L3 threshold with #563.** Reserve P2 and L3 ground interfaces for one editor. Reconcile `dali-south-arch-approach` with `dali-coastal-parking-end` without concealing the kerb or changing the estimated passage depth. Measure both sides of the grooves, compare actual rendered support to ground across the centre and shoulders, repeat `approach` and `arcade`. Keep closed side gardens.
2. **Eva to Patricia with #559/#555.** Extend from the [last supported tiles](captures/low-midday.jpg) along `dali-footpath-kerb` to `dali-patricia-mouth-ramp`. Reserve D2 plan and W2 edge together. Keep Eva drain and island, no residential access through Marta. Obtain `dali-eva-patricia-retaining-kerb` side profiles from Eva via Marta with hatch and five-tile drop. Register the junction first, then check both path and road, segments 5–7.
3. **Patricia to Jorge, then Jorge to Coast.** Coordinate D2/J2 with #555 at the flush flagstone mouth. Then assign one D2/P2 crossing owner with #563/#566 for segments 8–10. Keep the ramp foot, lamps, wall and vehicle clearances. Verify continuous handoff from both ends. Request `dali-west-patios-w1-w3` from the bays facing each entrance with steps and hedge ends.
4. **Cervantes to Loira and both house-side paths.** D2/W1 with #557/#560 and #564 at the arch. Restore segments 1–4 and all 40 side-path links around the existing apron. Trace the Juan Gris bend, preserve the fence, register gated openings separately. Request `dali-north-stretch-walk` in both directions along both sides including the 0.44 m footpath fall and 0.55–0.58 m block change. Obtain `dali-north-arch-step-side` low across nosing, drain and cheek wall. No invented northern staircase.
5. **Sea gate with #566/#565.** One joins and P2 editor after access confirmation. Request both sides during actual operation, latch and sill close-up and approach from the promenade. Preserve the photographed leaf, return mesh and access restriction. Test authorized operation without relocation or veil and confirm the negative mesh test still fails to cross.
6. **Finish by ring once host surfaces are reviewed.** D2 detail owner, then separate frontage and P2 detail tickets. Map every vehicle, west fence panel, lantern, planter and portal to existing shared data before supplying missing instances. Check the actual views against IMG_2266–70, 2478, 2552, 2701, 2294 and 2297. Protect the richer W1 and W2 corners, L3 passage, P2 palm pair and patio exclusions. Retain estimates until measured.

## Reproduce

Use the [D procedure](../../report/README.md) with the complete pinned A ledger. Replace the example temporary path with that file. Start Vite separately on 4558. The script writes only to the selected scratch directory. `--inventory` stops after the extraction and `--threshold` repeats the focused coast check on an existing capture set.

~~~sh
python3 scripts/photo_loop.py --area dali
python3 scripts/audit_wall_candidates.py --area dali
npm run audit:coverage -- --base /tmp/base551.json --area dali
# Separate terminal
npm run dev -- --port 4558 --strictPort
# Audit terminal
export PILOT_BASE=http://localhost:4558
export DALI_OUTPUT=$(mktemp -d)
node docs/coverage/areas/dali/probe.cjs
node scripts/pilot_D2.cjs
~~~

The regular D2 control passed both directions with 1,906 support samples, maximum discrepancy 3.85 × 10⁻⁷ m rounded up, 4,491 player updates. Its continuous loop takes the turn at W2 station 0 and returns via the pool approaches. Keep this route while addressing the separate diagonal stop. The captures used the local Mesa Chromium wrapper, one browser at a time. Run `node docs/coverage/areas/dali/probe.cjs --check` without DALI_OUTPUT to check the committed hashes, poses, edge inclusion and expected baseline failures. With DALI_OUTPUT set it checks the fresh scratch run. No captured page errors. The focused threshold pass was run separately after the main capture.

The comparisons also flag unresolved Base details. [Arch Layout](captures/arch-layout.jpg) has a rectangular opening and sightline. [Details](captures/arch-details.jpg) adds a dark portal, lamps and a pot out on the lawn, unlike IMG_2478's pair within the passage. Check occlusion and pot placement before reuse. [Patricia Layout](captures/patricia-layout.jpg) shows a hatch and grate, but the broad tiled sweep and its join to the house path need registration against IMG_2701. [P2 Details](captures/P2-details.jpg) includes the shrub and pier fitting absent from [Afterlight](captures/P2-midday.jpg). [J2A Details](captures/J2A-details.jpg) has a car next to the lamp where [Afterlight](captures/J2A-midday.jpg) has uninterrupted lawn. These are leads for review, with no new placement decisions.


[Independent photo and browser review](independent/README.md)
