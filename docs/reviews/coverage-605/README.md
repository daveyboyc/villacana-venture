# Coverage after the North Pool and photo note updates · #605

[Base inventory](base.md) · [Earlier review](../coverage-594/README.md) · [Walk](../../coverage/walk/report.json) · [Views](../../coverage/views/baseline.json) · [Capture set](captures/)

The current browser run uses `a3943f8c` on main `398e71d0`. It includes the step material in #603, Performance foliage culling in #608 and pending photo note recovery in #609. The [historical #605 run](https://github.com/daveyboyc/villacana-venture/tree/9f4abcba3848cdc1dbf6585362ff989295358428/docs/reviews/coverage-605) used the scene at `c626e675` before the latter two changes. Both use #594 as the earlier comparison.

This refresh checks what visitors can see at the same cameras and whether the saved pose still opens. The browser profiles neither submit a note nor test recovery of a pending upload. The audit leaves the scene, access classifications, placement evidence and area decisions untouched. The observations below test specific approaches and sightlines. Area coverage, finish and physical placement still need separate review.

## North Pool gateway

[NP6](https://daveyboyc.github.io/villacana-venture/afterlight?cam=NP6&t=midday) looks from the pool side. [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) shows a darker stone lip above each white riser, to the right of the curved bed. Compare the existing Balanced midday [before](../north-pool-step-edges/before-NP6-midday.jpg) and [after](../north-pool-step-edges/after-NP6-midday.jpg) from [the step review](../north-pool-step-edges/README.md). Repeated paving joints across the lip give way to a continuous mottled edge. The photo shows one leaf across part of the opening while the renders show both leaves swung out. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) shows how the yucca masks the flight from farther back. [IMG_3167](../../../public/photos-ref/IMG_3167.jpg) shows tiled edges near a different view towards the glass pool fence. Keep that finish separate. Exact wear, hidden patio limits and gate clearance remain unverified. The ten routine views include H6 from the lane, which cannot resolve the stair faces.

The two extra browser captures used midday Performance, HUD off, 1024 × 458 and DPR 1 on the local server at `a3943f8c`. Start at NP6, wait for at least three rendered frames and capture after two further animation callbacks. Switch to H10 with the named camera control and capture after two callbacks. Both rendered at 62° and logged no page or HTTP errors. NP6 is authored at 55°, so this image has a wider field than the earlier step review.

Compared with the historical [NP6](https://github.com/daveyboyc/villacana-venture/blob/9f4abcba3848cdc1dbf6585362ff989295358428/docs/reviews/coverage-605/NP6.jpg) and [H10](https://github.com/daveyboyc/villacana-venture/blob/9f4abcba3848cdc1dbf6585362ff989295358428/docs/reviews/coverage-605/H10.jpg) taken at `59ad2490`, both poses and lenses match. Mean absolute RGB differences are 1.40 and 1.64 on a 0–255 scale, respectively. NP6 retains the trunk to the left of the gate and the hedge along the curved bed. H10 retains the left planter, the flowering canopy and the tree through the arch. I see no missing trunk or hedge in these frames after #608. A still image cannot exclude clipping while turning.

| Local browser | Photo | Actual X, Y, Z (m) · yaw, pitch | Observation |
|---|---|---|---|
| [NP6](NP6.jpg) | [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) | −162.35, 1.62, 22.56 · 170°, −8° | All three pale risers and the continuous darker edge are visible. The hedge ends inside the curved planter with more exposed soil than in the photo. |
| [H10](H10.jpg) · [open lane](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H10&t=midday&q=performance) | [IMG_3165](../../../public/photos-ref/IMG_3165.jpg) · [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | −157.55, 1.62, 31.29 · 330°, −7° | The arched opening, change from tile to stone and garden ahead fit the sightline from IMG_2974. The authored IMG_3165 shows glass ahead, grilles on both sides and signs on the right. H10 shows a tree, a plain right wall and notice on the left. Check the gate identity before treating these as missing details. |

The photo loop and wall checks ran for all 13 areas at `e98c1a0c`, including Barraka and the beach. North Pool has four solved cameras and 24 unresolved or limited ones. Its five wall gaps still require review. Keep [the west patio request](../../../data/photo_requests.json) `north-pool-gateway-patio-west` open for the second hedge gap and end of the wall.

## Walking probes

On `a3943f8c`, Chromium 156.0.8078.79 used keyboard input at midday, Performance, HUD on, 240 × 180 and 62° vertical FOV. All 232 nodes, 22 destinations and route metadata match both the historical #605 run and #594. Of 202 edges the default run sampled eight, leaving 194 untested. The outcomes and defect types match in both directions on every sampled edge. No page or HTTP error was recorded.

**All five public joins allowed return without a reset. None of the ten directions was uninterrupted.** No active step failed ground support. The ray could not establish support during 221 outward Eva samples and 48 outward Picasso samples beneath the loading overlay. Historical counts were 289 and 58 on the initial #605 walk at `185b5009`, and 284 and 158 in #594.

| Crossing | Build change | Current max ground change out / back (m) | Historical #605 (m) | Historical #594 (m) |
|---|---|---:|---:|---:|
| Eva gate | Elena → Eva | 0.0600 / 0.0600 | 0.0600 / 0.0600 | 0.0600 / 0.0600 |
| Picasso | Elena → Eva | 0.6434 / 0.6490 | 0.6434 / 0.6498 | 0.6434 / 0.6499 |
| Teodoro | Eva → Jorge | 0.0024 / 0.0026 | 0.0024 / 0.0028 | 0.0024 / 0.0028 |
| Lawn | Jorge → Coast | 0.2832 / 0.3616 | 0.2859 / 0.3611 | 0.2859 / 0.3702 |
| Promenade | Elena → Coast | 0.5946 / 0.5745 | 0.5935 / 0.5763 | 0.5941 / 0.5750 |

Every change over 25 cm occurred across builds. Hold W at [Picasso](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=-54.82054,47.81212,-120.37325,-12&hud=1&autostart=1&q=performance&t=midday). Local ground switched from −0.5658 to +0.0776 m at (−56.5547, 48.8284) without horizontal movement. Investigate the two local floor references before interpreting this as a physical step.

- Silvia stalled at (−111.0806, 128.9756), 0.896 m short of the Patricia target. The historical #605 stop was (−111.0818, 128.9761), also 0.896 m short. The restricted MP2 doorway stopped the visitor at (−123.3958, 111.4629). Both allowed retreat and neither allowed an independent reverse start. [IMG_2664](../../../public/photos-ref/IMG_2664.jpg) and [IMG_2334](../../../public/photos-ref/IMG_2334.jpg) show raised beds flanking the tiled lane, the open double gate and stone paving outside it. They leave the Patricia junction and permission to enter the doorway unresolved.
- Dalí interrupted travel on both separate approaches. The longest strides were 1.913 m outward and 1.979 m back. Historical #605 recorded 1.837 m each way and #594 recorded 1.981 m outward and 1.837 m back. [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) shows a barred gate by the beach fence. Access remains unknown and the jump remains open.

## Matched views

Each pair links #594 and the current run. The [historical #605 captures](https://github.com/daveyboyc/villacana-venture/tree/9f4abcba3848cdc1dbf6585362ff989295358428/docs/reviews/coverage-605/captures) provide the intermediate comparison before #608 and #609. Both use Inspect daylight for Base Layout and Details, then Afterlight Performance at midday and golden hour. The matched browser viewport is 800 × 450 at DPR 1 with a 62° vertical field of view. H1 uses 62° despite its authored 65°. Read the camera positions in [the report](../../coverage/views/baseline.json) for each renderer's standing height. The portrait originals have a different lens and framing. The recorder samples the first frame after a camera change, so use a settled view for lighting judgements.

| Camera | Original | Layout | Details | Midday | Golden hour |
|---|---|---|---|---|---|
| [H1](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&q=performance) | [IMG_2520](../../../public/photos-ref/IMG_2520.jpg) | [old](../coverage-594/captures/H1-layout.jpg) / [new](captures/H1-layout.jpg) | [old](../coverage-594/captures/H1-details.jpg) / [new](captures/H1-details.jpg) | [old](../coverage-594/captures/H1-midday.jpg) / [new](captures/H1-midday.jpg) | [old](../coverage-594/captures/H1-golden.jpg) / [new](captures/H1-golden.jpg) |
| [H9](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H9&t=midday&q=performance) | [IMG_2537](../../../public/photos-ref/IMG_2537.jpg) | [old](../coverage-594/captures/H9-layout.jpg) / [new](captures/H9-layout.jpg) | [old](../coverage-594/captures/H9-details.jpg) / [new](captures/H9-details.jpg) | [old](../coverage-594/captures/H9-midday.jpg) / [new](captures/H9-midday.jpg) | [old](../coverage-594/captures/H9-golden.jpg) / [new](captures/H9-golden.jpg) |
| [H2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H2&t=midday&q=performance) | [IMG_2459](../../../public/photos-ref/IMG_2459.jpg) | [old](../coverage-594/captures/H2-layout.jpg) / [new](captures/H2-layout.jpg) | [old](../coverage-594/captures/H2-details.jpg) / [new](captures/H2-details.jpg) | [old](../coverage-594/captures/H2-midday.jpg) / [new](captures/H2-midday.jpg) | [old](../coverage-594/captures/H2-golden.jpg) / [new](captures/H2-golden.jpg) |
| [H12](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H12&t=midday&q=performance) | [IMG_2800](../../../public/photos-ref/IMG_2800.jpg) | [old](../coverage-594/captures/H12-layout.jpg) / [new](captures/H12-layout.jpg) | [old](../coverage-594/captures/H12-details.jpg) / [new](captures/H12-details.jpg) | [old](../coverage-594/captures/H12-midday.jpg) / [new](captures/H12-midday.jpg) | [old](../coverage-594/captures/H12-golden.jpg) / [new](captures/H12-golden.jpg) |
| [H11](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H11&t=midday&q=performance) | [IMG_2286](../../../public/photos-ref/IMG_2286.jpg) | [old](../coverage-594/captures/H11-layout.jpg) / [new](captures/H11-layout.jpg) | [old](../coverage-594/captures/H11-details.jpg) / [new](captures/H11-details.jpg) | [old](../coverage-594/captures/H11-midday.jpg) / [new](captures/H11-midday.jpg) | [old](../coverage-594/captures/H11-golden.jpg) / [new](captures/H11-golden.jpg) |
| [H6](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H6&t=midday&q=performance) | [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | [old](../coverage-594/captures/H6-layout.jpg) / [new](captures/H6-layout.jpg) | [old](../coverage-594/captures/H6-details.jpg) / [new](captures/H6-details.jpg) | [old](../coverage-594/captures/H6-midday.jpg) / [new](captures/H6-midday.jpg) | [old](../coverage-594/captures/H6-golden.jpg) / [new](captures/H6-golden.jpg) |
| [X3A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&t=midday&q=performance) | [IMG_2444](../../../public/photos-ref/IMG_2444.jpg) | [old](../coverage-594/captures/X3A-layout.jpg) / [new](captures/X3A-layout.jpg) | [old](../coverage-594/captures/X3A-details.jpg) / [new](captures/X3A-details.jpg) | [old](../coverage-594/captures/X3A-midday.jpg) / [new](captures/X3A-midday.jpg) | [old](../coverage-594/captures/X3A-golden.jpg) / [new](captures/X3A-golden.jpg) |
| [X3B](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3B&t=midday&q=performance) | [IMG_3202](../../../public/photos-ref/IMG_3202.jpg) | [old](../coverage-594/captures/X3B-layout.jpg) / [new](captures/X3B-layout.jpg) | [old](../coverage-594/captures/X3B-details.jpg) / [new](captures/X3B-details.jpg) | [old](../coverage-594/captures/X3B-midday.jpg) / [new](captures/X3B-midday.jpg) | [old](../coverage-594/captures/X3B-golden.jpg) / [new](captures/X3B-golden.jpg) |
| [E2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&t=midday&q=performance) | [IMG_2336](../../../public/photos-ref/IMG_2336.jpg) | [old](../coverage-594/captures/E2-layout.jpg) / [new](captures/E2-layout.jpg) | [old](../coverage-594/captures/E2-details.jpg) / [new](captures/E2-details.jpg) | [old](../coverage-594/captures/E2-midday.jpg) / [new](captures/E2-midday.jpg) | [old](../coverage-594/captures/E2-golden.jpg) / [new](captures/E2-golden.jpg) |
| [E2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2A&t=midday&q=performance) | [IMG_2504](../../../public/photos-ref/IMG_2504.jpg) | [old](../coverage-594/captures/E2A-layout.jpg) / [new](captures/E2A-layout.jpg) | [old](../coverage-594/captures/E2A-details.jpg) / [new](captures/E2A-details.jpg) | [old](../coverage-594/captures/E2A-midday.jpg) / [new](captures/E2A-midday.jpg) | [old](../coverage-594/captures/E2A-golden.jpg) / [new](captures/E2A-golden.jpg) |

- **Elena tunnel.** Both midday sets retain H1's paired pots, patterned tile and pebble panel. H9 shows a recessed door, grille and mat, though I cannot confirm the number 22 above the door as in IMG_2537. H2 shows three pale risers on the left and the red ramp on the right. The photographed ramp has a finer raised pattern.
- **Elena corner and lane.** The sign and lamp remain clear in H12. The fan palm is thinner than in IMG_2800, which views the corner from the other side. The bed return remains uncertain. H11 has the transverse drain and three steps to the right of the ramp, but the photographed blue flowers extend farther over the wall. The golden view is still very dark. H6 retains the banded pier and lantern, green grille, paired doors and marks on the tiled approach. The right bed and the equivalent foreground in the saved desktop pose still show bare earth. Keep planting coverage and lamp attachment open.
- **Cervantes.** X3A retains the white planter, shadowed paving, downpipe and barred opening. The car park has fewer vehicles than in IMG_2444. X3B shows the dark lamp post, two covers and pebble strips. The pollard is smoother and the clipped hedge return less clear than in IMG_3202.
- **Eva.** The narrow tiled lane, lamp and left tree in E2 survive. Repeated rounded forms still replace the layered vegetation in IMG_2336. In E2A the opening frames empty lawn and horizon, while IMG_2504 shows hedges and an upper storey.

All ten authored cameras and all forty measured camera records match the historical #605 run and #594. Compared with historical #605, all twenty Afterlight files and six profile images changed in bytes. H6 and H11 at golden hour had the largest mean absolute RGB differences among matched views (9.40 and 8.95 out of 255). H11 looks darker, but the hedge, tree, ramp and steps are still visible. The paired controls show no broad loss of foliage.

Eighteen of twenty Base JPEGs match both earlier runs byte for byte. Differences are confined to E2A. Pillow's absolute RGB difference gives bounding boxes of 57 × 18 pixels in Layout and 49 × 18 in Details against historical #605, or 57 × 18 and 48 × 18 against #594. The historical report at `b30ef380` recorded 48 × 18 and 56 × 18 against #594. H9 in both Base modes is still a single colour. The doorway remains unverified there. The dark band in X3A, wedges in X3B and differences between the Base steps and planter and their Afterlight counterparts remain open.

## Eva crossing and saved note

[Start at Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&pose=-114.479684,82.776505,239.63,-10&t=midday&q=performance) facing the middle pool at 239.63°. Follow W then S or the upper then lower stick. Compare the [saved lane view](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H6&pose=-155.195,34.840,179.4,-6&t=midday&q=performance) after returning.

| Profile | Eva | Pool | Saved fklb |
|---|---|---|---|
| Desktop | [old](../coverage-594/captures/desktop-eva.jpg) / [new](captures/desktop-eva.jpg) | [old](../coverage-594/captures/desktop-pool.jpg) / [new](captures/desktop-pool.jpg) | [old](../coverage-594/captures/desktop-note.jpg) / [new](captures/desktop-note.jpg) |
| Touch emulation | [old](../coverage-594/captures/touch-emulation-eva.jpg) / [new](captures/touch-emulation-eva.jpg) | [old](../coverage-594/captures/touch-emulation-pool.jpg) / [new](captures/touch-emulation-pool.jpg) | [old](../coverage-594/captures/touch-emulation-note.jpg) / [new](captures/touch-emulation-note.jpg) |

[IMG_2340](../../../public/photos-ref/IMG_2340.jpg) shows an open leaf on the left, a round cover in the tiled threshold and the hedge, glass, ladder and buildings already visible beyond. The desktop camera sees the iron leaf against empty lawn. After the transfer the red path meets only the tip of the angled stone paving with grass on either side.
The touch crop excludes the iron leaf but shows the same missing scene and paving gap. The new touch frame includes the temporary Eva–Teodoro label. At the pool both profiles retain the hedge, the broad leaves behind the lifebuoy and the trees beyond the water. Both profiles reopened the saved note facing the tunnel steps and red ramp. The portrait crop includes the lamp and pier but excludes most of the opposite flower bed.

Both profiles completed three round trips without a reset. **The loading overlay appeared on all twelve legs.** Both reopened (−155.195, 34.840) at yaw 179.4° with 62° desktop and 78° touch FOV. The desktop 350 ms ArrowRight tap again had no measurable effect. A sustained key changed yaw from 239.63° to 246.52° in one frame over 118 ms. The historical #605 run reached 249.94° in one frame over 1.938 s. A touch swipe reached 253.38°. No browser errors were recorded.

| Profile, DPR 1 | Cold load (ms) | Trip p95 intervals (ms) | Worst interval (ms) | Longest overlay (ms) | Peak measured JS heap (MiB) |
|---|---:|---:|---:|---:|---:|
| Current desktop 800 × 450 | 22,011 | 123,531 / 4,585.3 / 4,233.6 | 123,531 | 45,004 | 272.3 |
| Current touch emulation 390 × 844 | 10,725 | 8,988 / 2,060.1 / 6,231.1 | 91,858.3 | 37,448 | 272.6 |
| Historical #605 desktop 800 × 450 | 26,909 | 191,422.5 / 8,753.7 / 6,788.4 | 191,422.5 | 74,921 | 272.3 |
| Historical #605 touch emulation 390 × 844 | 18,428 | 14,020.2 / 3,824.6 / 5,022.4 | 208,187.1 | 75,544 | 273.3 |

The current worst pauses fell from the historical #605 values but still exceed 90 seconds. The first touch trip’s p95 hides a 91.9 s pause. Cold loads and warmed p95 stayed under the [provisional software ceilings](../../coverage/views/README.md#initial-observations-and-proposed-budgets), while JS heap again exceeded 265 and 266 MiB. Historical #605 had more than double the worst pauses of #594 and a host out-of-memory kill during that run. Both recorders completed on both occasions. Rerun in isolation before attributing differences to foliage culling.

## Repeat

Use the same clean checkout for Vite and the two recorders. Start `npm run dev -- --host 127.0.0.1 --port 4595 --strictPort` in a separate shell. Give every rerun its own image directory. The recorder stores paths relative to the report. To compare with #594, read both JSONs from `c626e675` using `git show c626e675:docs/coverage/walk/report.json` and `git show c626e675:docs/coverage/views/baseline.json`. For the historical #605 reports substitute `9f4abcba` for `c626e675`. The [earlier JPEGs](../coverage-594/captures/) remain available.

~~~bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium WALK_MESA=1 VIEWS_MESA=1
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
dir=$(mktemp -d)
node --test tests/coverage/{walk,views}.test.cjs
node scripts/coverage/walk.cjs --url http://127.0.0.1:4595 --out "$dir/walk.json"
node scripts/coverage/views.cjs --url http://127.0.0.1:4595 --out "$dir/views.json" --images "$dir/captures"
node scripts/coverage/views.cjs --check --out "$dir/views.json"
node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json
~~~

The renewed run used a Mesa launcher with a minimum Playwright default timeout of 600 seconds under contention. The commands above use the built-in Mesa flags and the standard timeouts. All 13 [Walk](../../coverage/walk/README.md) and [Views](../../coverage/views/README.md) fixtures passed. Repeat profiling on an idle machine for timing comparisons. This evidence run overlapped the recorders on four shared CPUs with Mesa llvmpipe. No physical phone was tested.

[Historical independent photo and browser review at 9f4abcba](independent/README.md) · [Base capture comparison](base.md)


## North Pool audit after #597

The [additional independent North Pool check](north-pool/README.md) covers the stair finish and offscreen foliage on desktop and emulated touch. The [merged audit](../../coverage/areas/north-pool/README.md) retains its original inventory. No gap disappeared in the recheck. From NP6 the player climbed the three 15 cm steps onto the raised gateway patio and returned. A different line stopped at (−164, 25). Treat access through the two openings as unresolved in #568. The live H17 check after #597 moved 0.77 m from (−170, 21.5) and returned within a millimetre without a page error.

[Final independent check after #608](independent/foliage/README.md)
