# B0 · Elena and pool controls

[Issue #382](https://github.com/daveyboyc/villacana-venture/issues/382) · 14 December 2026 · owner daveyboyc (Codex) · pilot base `ae9e0fcb3e32288475e0bb4d22ce5bd613bbe6bb`

These controls freeze the integrated [W1](../W1/README.md) and [W2](../W2/README.md) scene ahead of expansion. No pilot runtime, Roam, registry or survey edits. For the review decisions and CI see the linked PR on #382. Photographic placement remains provisional.

## Reproduce the views

Run `npm ci` and `npm run dev` in a full checkout. In a second terminal run

```sh
node scripts/pilot_B0_views.cjs /tmp/b0
node scripts/pilot_B0_joins.cjs /tmp/b0
node scripts/pilot_B0_compare.cjs /tmp/b0
node scripts/pilot_elena.cjs
node scripts/pilot_W2_route.cjs
node scripts/pilot_W1_views.cjs /tmp/w1 midday
```

Set `PILOT_BASE` to the Vite origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to Chromium. The B0 scripts use Vite source imports. For live navigation open [H10](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=H10&t=midday&hud=0&q=performance) and substitute the camera ID and time below. The live responsive field of view differs from the fixed portrait comparisons.

[Frame data](frames.json) lists the camera eye in x/y/z metres, compass yaw, pitch and vertical field in degrees, auto exposure and combined EV bias. Each view uses its preset field, zero motion, reset metering and a fixed five-second render clock. Golden hour keeps the authored sun overrides for H5, H8, H16 and H17. The source column identifies the camera's reference lead. All poses are estimates. Context views can face away from the original subject.

## What the sources support

- **Junction, H3/H11/H12.** The drain at (−154.127, 58.085) anchors three risers and the adjacent 3 m ramp. The 0.60 m rise agrees with the laser trend. The current [step record](../../../../data/cervantes_elena_steps.json) already includes the 2 m west correction tied to IMG_2262 and the measured lawn corner. The upper tread length remains estimated. Keep threshold clearance open under #148.
- **North, H8/H10/H17.** IMG_3165 shows open leaves and the transition to irregular stone. IMG_2204 looks down from a roof. Its 38 outer-edge picks and aerial check support the [deck outline](../../../../data/pool_decks.json). All 240 pilot deck vertices match the skeleton. The roughly 0.1 m pool control residual does not establish frontage accuracy. The registry omits the squared tongue east of the steps. [Frontage details](../../../../data/north_pool_frontages.json) are context. Track boundaries and deck corrections in #125 and #180.
- **South, H14–H16 and H20.** IMG_2358 and IMG_2367 look down on the [beds](../../../../data/elena_south_beds.json). IMG_2330 looks along the red lane with hedge left and lawn right. They do not fix concealed patio depths. IMG_2333 looks southwest from the courtyard, with rough steps right and a tiled ramp left. The [step foot](../../../../data/middle_pool_steps.json) is uncertain by about 1 m. H20 understates the dense left hedge. #126 owns missing boundary evidence.
- **Miguel, H4/H5/H13/H18/H19.** IMG_2544 looks down the inner lane as in H13. H5 faces back. IMG_2546 shows a courtyard arch. H19 simplifies the arch and planting. The alignment between the two arches and the Eva outlet remains inferred. Require overlapping ground-level views in both directions before counting a shortcut. W1 owns the exposed planter join (#383), W2 the taper (#384), D2 the unfinished link (#385).

## Cross sections

[Raw samples and edge coordinates](joins.json) use east-positive x, south-positive z, Elena floor y = 0 m. Headings follow each local axis clockwise from north. The script scans outward from centre to the last walkable centimetre on each side. These are contiguous player-centre widths. The physical opening includes additional margins. Three traces at −0.30, 0 and +0.30 m sample ±0.40 m along each axis in both orders at 5 cm intervals. These point queries complement the player tests.

| Cut and downward view | x, z (m) | y (m) | Heading | Centre width (m) | Grid origin (x, z) and pitch (m) | Owner |
|---|---|---:|---:|---:|---|---|
| [North gate](north.jpg) | −159.291, 28.300 | 0 | 151.95° | 1.00 | −164.75, 18.93 · 0.42 | B0 |
| [Miguel arch](miguel.jpg) | −168.575, 75.366 | 0.600 | 162.54° | 1.56 | −170.75, 68.45 · 0.06 cells | B0 |
| [Inferred return arch](return.jpg) | −149.629, 107.763 | 0.600 | 150.04° | 1.59 | −154.45, 99.40 · 0.06 cells | B0 |
| [Eva ramp end](landing.jpg) | −137.851, 101.771 | 0.500 | 238.70° | 1.22 | −135.63, 100.42 · 0.42 | B0 |
| [Eva seam](eva.jpg) | −138.578, 102.213 | 0.50644 | 238.70° | 1.21 | Same B0 grid through seam | B0 gate / W2 paving |

- **North.** The [wall](../../../../data/elena_north.json) runs from (−161.43, 29.44) to (−155.95, 26.52). Opening 1.50 m, collision cap ±0.51 m. The last accepted centimetre can fall just inside a floating-point boundary. Clay uses the lane axis with a 1.5-pitch transverse offset. The stone boundary is 0.14 m garden-side of the wall centre. H10 shows three clay columns and a deeper arch than IMG_3165. H14 also shows three columns where IMG_2330 suggests four.
- **Miguel.** Passage sides at ±1.45 m end at station 7.40. The 2.20 m arch spans the last 0.30 m. The return walls at ±1.27 m end 0.94 m before the inferred outlet (−149.130, 108.629), with a 2.10 m arch. Both elevated rectangles use 0.24 m clay on a staggered 17-cell lattice. The inner lane switches sharply to 0.24 m octagons from (−168.53, 75.51). H13 loses the varied thresholds and continuing staggered inlays in IMG_2544. Preserve the discrepancy for review.
- **Eva.** The ramp ends at station 2.60, gate centre 3.30, seam 3.45. The 1.70 m opening has 0.28 m piers. B0 adds 0.19 m plus 1.5 pitches across the axis. [W2](../../../../src/pilot/areas/W2/surfaces.ts) blends its 0.43 m pitch to 0.42 m at station 34.56219 from the opposite end. The outgoing W2 tangent is about 229°. A slight kink and finish change remain. Check the taper against #384 and the step finish against #408. No central floor void is apparent at the five sampled cuts.

## Comparison frames

Cloud Linux x86-64, Intel Xeon Platinum 8370C, Chromium 156.0.8078.79, ANGLE over Mesa llvmpipe, Performance, 360 × 480 at DPR 1. The five downward checks use 480 × 480 at −80°. Each time below is a single render plus synchronized one-pixel readback in milliseconds. It includes view changes such as shadow refresh and contention from concurrent checks. Median 3439.8 ms across 54 captures. These software timings are diagnostic only. Physical desktop and phone testing against 30 fps and p95 regression targets remains with #410.

| Camera | Reference lead | Midday · ms | Golden · ms |
|---|---|---:|---:|
| H1 | IMG_2520 | [3268.1](H1-midday.jpg) | [1773.7](H1-golden.jpg) |
| H2 | IMG_2459 | [2244](H2-midday.jpg) | [1827](H2-golden.jpg) |
| H3 | IMG_2540 | [4431.3](H3-midday.jpg) | [2622.1](H3-golden.jpg) |
| H4 | IMG_2541 | [5445](H4-midday.jpg) | [2982.9](H4-golden.jpg) |
| H5 | IMG_2544 | [5327](H5-midday.jpg) | [4759.2](H5-golden.jpg) |
| H6 | IMG_2974 | [3635.8](H6-midday.jpg) | [4731.2](H6-golden.jpg) |
| H7 | IMG_2461 | [2523.4](H7-midday.jpg) | [1624.6](H7-golden.jpg) |
| H8 | IMG_2204 | [3905.8](H8-midday.jpg) | [3156.3](H8-golden.jpg) |
| H9 | IMG_2537 | [3779.6](H9-midday.jpg) | [3277.1](H9-golden.jpg) |
| H10 | IMG_3165 | [1598.1](H10-midday.jpg) | [1282.9](H10-golden.jpg) |
| H11 | IMG_2286 | [2796.6](H11-midday.jpg) | [6976.6](H11-golden.jpg) |
| H12 | IMG_2800 | [2231.4](H12-midday.jpg) | [4344.2](H12-golden.jpg) |
| H13 | IMG_2544 | [3099](H13-midday.jpg) | [2713](H13-golden.jpg) |
| H14 | IMG_2330 | [3518.2](H14-midday.jpg) | [2832.7](H14-golden.jpg) |
| H15 | IMG_2331 | [794](H15-midday.jpg) | [1334.9](H15-golden.jpg) |
| H16 | IMG_2195 | [3610.6](H16-midday.jpg) | [21441.1](H16-golden.jpg) |
| H17 | IMG_2204 | [4677.1](H17-midday.jpg) | [7678.9](H17-golden.jpg) |
| H18 | IMG_2469 | [3409.4](H18-midday.jpg) | [6732.2](H18-golden.jpg) |
| H19 | IMG_2546 | [1419.5](H19-midday.jpg) | [3432.2](H19-golden.jpg) |
| H20 | IMG_2333 | [3447.3](H20-midday.jpg) | [2817.4](H20-golden.jpg) |
| W1 | IMG_2468 | [3928](W1-midday.jpg) | [4523.9](W1-golden.jpg) |
| W1E | IMG_2274 | [7750.1](W1E-midday.jpg) | [10466.8](W1E-golden.jpg) |
| W2-2706 | IMG_2706 | [4012](W2-2706-midday.jpg) | [6576.3](W2-2706-golden.jpg) |
| W2-2708 | IMG_2708 | [3177.8](W2-2708-midday.jpg) | [4627.4](W2-2708-golden.jpg) |
| W2-2709 | IMG_2709 | [3144.1](W2-2709-midday.jpg) | [18468.1](W2-2709-golden.jpg) |
| W2-2710 | IMG_2710 | [979](W2-2710-midday.jpg) | [5506.2](W2-2710-golden.jpg) |
| W2-2549 | IMG_2549 | [1834.4](W2-2549-midday.jpg) | [5240.1](W2-2549-golden.jpg) |

W1 and W2-2549 face unfinished Dalí. W2-2709 shows the red porch ramp under #408. Check planting support and the Miguel planter separately before treating them as complete.

## Regression check

These same frames apply before and after the evidence patch. Verify the unchanged scene with `git diff --exit-code ae9e0fcb3e32288475e0bb4d22ce5bd613bbe6bb HEAD -- src public data pilot.html vite.config.ts package.json package-lock.json`. The comparison command checks poses, exposure, source IDs and all sampled joins. It lists changed JPEGs for human inspection, since different drivers and encoders can change pixels. Keep the original controls when assessing a later area.
