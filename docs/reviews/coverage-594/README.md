# Browser evidence after the north pool integration · #594

[Base inventory review](base.md) · [Walk observations](../../coverage/walk/report.json) · [Matched views and profiles](../../coverage/views/baseline.json) · [Earlier walks](../coverage-552/README.md) · [Earlier views](../coverage-553/README.md)

This refresh uses the scene on `4c5d650c` (#593). The walk used the empty claim `6a0ca7f9`. The matched view report recorded `3c8ac197` after documentation checkpoints. Both have identical runtime inputs. The observations retain failed comparisons, interrupted travel and unknown access. No area, placement, finish or device approval follows from this audit.

## Travel

The default probe sampled **8 of 202 edges**, up from four. All five public joins reached the intended build and returned by reversing input without a reset. **0 of 10 directions** were uninterrupted. The 232 nodes, candidate IDs, route metadata and 22 destination records agree with the previous report. The remaining 194 edges are untested. No active sample lost ground support. During the loading overlay, support could not be confirmed in 284 outward Eva samples and 158 outward Picasso samples.

Chromium 156.0.8078.79, keyboard at midday, Performance, HUD visible. The default viewport was 240 × 180 with 62° field of view, compared with the earlier 450 × 600 field captures at 78°. The JSON stores the start cameras, replay links and per-frame positions. The browser logged no errors.

| Public join | Outward build change | Largest ground change out / back (m) | Earlier result |
|---|---|---:|---|
| Eva gate | Elena → Eva | 0.0600 / 0.0600 | Same transition defect both ways |
| Picasso | Elena → Eva | **0.6434 / 0.6499** | Untested |
| Teodoro | Eva → Jorge | 0.0024 / 0.0028 | Untested |
| Lawn | Jorge → Coast | **0.2859 / 0.3702** | Untested |
| Promenade | Elena → Coast | **0.5941 / 0.5750** | Untested |

All six ground changes above 25 cm coincide with a build change. For example, [approach Picasso](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=-54.82054,47.81212,-120.37325,-12&hud=1&autostart=1&q=performance&t=midday) and hold W. At (−56.5547, 48.8284) under the overlay, the floor changed from −0.5658 to +0.0776 m at the same horizontal position. Compare the two local ground references before proposing any physical step. These values describe the scene.

- Silvia stalled 0.896 m short of the Patricia axis at (−111.0773, 128.9735), consistent with the earlier 0.90 m. The restricted MP2 control stopped at (−123.3958, 111.4629), as before. Both allowed retreat. Neither endpoint allowed an independent reverse start.
- Dalí required two separate approaches. Both crossed with an interruption. The longest strides were 1.981 m outward and 1.837 m inward, compared with roughly 1.84 m each way previously. Keep the abrupt relocation open. Timing can affect where a frame samples the approach.

[IMG_2664](../../../public/photos-ref/IMG_2664.jpg) shows the raised planted borders and terracotta lane looking towards the garden gate. It leaves the junction with Patricia out of frame. [IMG_2334](../../../public/photos-ref/IMG_2334.jpg) shows the reverse through two open leaves, with a step on the right and planted beds along the lane. Neither establishes public access into the recessed MP2 doorway. [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) shows a separate barred coastal gate beside a wire fence. Keep the access decision open even where the browser allows passage.

## Matched controls

Open a photo for the original and each pair for the earlier and refreshed captures. The portrait phone lenses differ from the 800 × 450, DPR 1 browser. Check the actual pose and 62° vertical lens in the JSON. Base uses Inspect daylight and its own standing height. Afterlight uses Performance and the first frame at each control, so exposure can still change.

| Camera | Original | Layout | Details | Midday | Golden hour |
|---|---|---|---|---|---|
| [H1](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&q=performance) | [IMG_2520](../../../public/photos-ref/IMG_2520.jpg) | [old](../coverage-553/H1-layout.jpg) / [new](captures/H1-layout.jpg) | [old](../coverage-553/H1-details.jpg) / [new](captures/H1-details.jpg) | [old](../coverage-553/H1-midday.jpg) / [new](captures/H1-midday.jpg) | [old](../coverage-553/H1-golden.jpg) / [new](captures/H1-golden.jpg) |
| [H9](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H9&t=midday&q=performance) | [IMG_2537](../../../public/photos-ref/IMG_2537.jpg) | [old](../coverage-553/H9-layout.jpg) / [new](captures/H9-layout.jpg) | [old](../coverage-553/H9-details.jpg) / [new](captures/H9-details.jpg) | [old](../coverage-553/H9-midday.jpg) / [new](captures/H9-midday.jpg) | [old](../coverage-553/H9-golden.jpg) / [new](captures/H9-golden.jpg) |
| [H2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H2&t=midday&q=performance) | [IMG_2459](../../../public/photos-ref/IMG_2459.jpg) | [old](../coverage-553/H2-layout.jpg) / [new](captures/H2-layout.jpg) | [old](../coverage-553/H2-details.jpg) / [new](captures/H2-details.jpg) | [old](../coverage-553/H2-midday.jpg) / [new](captures/H2-midday.jpg) | [old](../coverage-553/H2-golden.jpg) / [new](captures/H2-golden.jpg) |
| [H12](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H12&t=midday&q=performance) | [IMG_2800](../../../public/photos-ref/IMG_2800.jpg) | [old](../coverage-553/H12-layout.jpg) / [new](captures/H12-layout.jpg) | [old](../coverage-553/H12-details.jpg) / [new](captures/H12-details.jpg) | [old](../coverage-553/H12-midday.jpg) / [new](captures/H12-midday.jpg) | [old](../coverage-553/H12-golden.jpg) / [new](captures/H12-golden.jpg) |
| [H11](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H11&t=midday&q=performance) | [IMG_2286](../../../public/photos-ref/IMG_2286.jpg) | [old](../coverage-553/H11-layout.jpg) / [new](captures/H11-layout.jpg) | [old](../coverage-553/H11-details.jpg) / [new](captures/H11-details.jpg) | [old](../coverage-553/H11-midday.jpg) / [new](captures/H11-midday.jpg) | [old](../coverage-553/H11-golden.jpg) / [new](captures/H11-golden.jpg) |
| [H6](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H6&t=midday&q=performance) | [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | [old](../coverage-553/H6-layout.jpg) / [new](captures/H6-layout.jpg) | [old](../coverage-553/H6-details.jpg) / [new](captures/H6-details.jpg) | [old](../coverage-553/H6-midday.jpg) / [new](captures/H6-midday.jpg) | [old](../coverage-553/H6-golden.jpg) / [new](captures/H6-golden.jpg) |
| [X3A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&t=midday&q=performance) | [IMG_2444](../../../public/photos-ref/IMG_2444.jpg) | [old](../coverage-553/X3A-layout.jpg) / [new](captures/X3A-layout.jpg) | [old](../coverage-553/X3A-details.jpg) / [new](captures/X3A-details.jpg) | [old](../coverage-553/X3A-midday.jpg) / [new](captures/X3A-midday.jpg) | [old](../coverage-553/X3A-golden.jpg) / [new](captures/X3A-golden.jpg) |
| [X3B](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3B&t=midday&q=performance) | [IMG_3202](../../../public/photos-ref/IMG_3202.jpg) | [old](../coverage-553/X3B-layout.jpg) / [new](captures/X3B-layout.jpg) | [old](../coverage-553/X3B-details.jpg) / [new](captures/X3B-details.jpg) | [old](../coverage-553/X3B-midday.jpg) / [new](captures/X3B-midday.jpg) | [old](../coverage-553/X3B-golden.jpg) / [new](captures/X3B-golden.jpg) |
| [E2](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&t=midday&q=performance) | [IMG_2336](../../../public/photos-ref/IMG_2336.jpg) | [old](../coverage-553/E2-layout.jpg) / [new](captures/E2-layout.jpg) | [old](../coverage-553/E2-details.jpg) / [new](captures/E2-details.jpg) | [old](../coverage-553/E2-midday.jpg) / [new](captures/E2-midday.jpg) | [old](../coverage-553/E2-golden.jpg) / [new](captures/E2-golden.jpg) |
| [E2A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2A&t=midday&q=performance) | [IMG_2504](../../../public/photos-ref/IMG_2504.jpg) | [old](../coverage-553/E2A-layout.jpg) / [new](captures/E2A-layout.jpg) | [old](../coverage-553/E2A-details.jpg) / [new](captures/E2A-details.jpg) | [old](../coverage-553/E2A-midday.jpg) / [new](captures/E2A-midday.jpg) | [old](../coverage-553/E2A-golden.jpg) / [new](captures/E2A-golden.jpg) |

- **H1, H9, H2.** The refreshed midday tunnel is brighter. The paired pots, pebble panel, individual recessed entrances, grilles, mats and tiled thresholds remain distinguishable. The plaque “22” in IMG_2537 is hard to establish from H9. Three white risers remain beside the red ramp. The tread tiles now read orange in H2 and the photographed ramp texture is much finer.
- **H12, H11.** The name tiles and lantern now stand out against a lighter wall. IMG_2800 looks across the corner from another direction and shows a much denser fan palm. Preserve the question about the bed return. H11 still shows three steps right of the ramp and a transverse grate. The photographed blue flowers spill further over the edge. The exact drain position remains open.
- **H6 and saved note.** The white pier now shows distinct bands and the lane has darker scattered marks like the marks in IMG_2974. The distant gateway, lamp, grille, left planting and opposing doors remain visible. The right bed looks sparser, with exposed soil and short rows in place of a fuller green mass. The desktop note also shows more bare soil below the tree. Recheck planting coverage and the lamp attachment at the pier before deciding finish.
- **X3A, X3B.** The shaded parking approach retains the hedge over the left planter, right downpipe and barred opening. The reverse retains the pollard, lamp, utility covers and pebble strips. Compare the clipped white return below the hedge with IMG_3202. Its extent remains uncertain. The tree is smoother and the parking area less populated than in the originals.
- **E2, E2A.** Brighter skies make the missing backdrop easy to spot. The tiled axis, lamp and tree survive, but simple rounded forms still stand in for the layered growth in IMG_2336. IMG_2504 shows the upper storey beyond the gate, missing here.

**Comparison with #553.** All ten authored cameras and all 40 measured camera records match. Every Afterlight JPEG changed. In Base, 17 of 20 JPEGs match byte for byte. Decoded RGB differences in the remaining images occupy small regions of H11 Details (24 × 40 pixels), E2A Layout (41 × 18) and E2A Details (57 × 18), measured by the bounding box of Pillow’s absolute difference. The controls show no broad loss of Base coverage. Both H9 Base images are still a single colour, so verify that doorway separately. The X3A distant black band, X3B foreground dark wedges and the differences in the steps and planter between X3B Details and Afterlight remain open. In golden light H11 is particularly dark, while the H12 planting and sign stay visible. Use settled exposure for a final lighting decision.

## Eva crossing

[IMG_2340](../../../public/photos-ref/IMG_2340.jpg) shows a dark iron leaf on the left and a round cover in the tiled threshold. A hedge, glass fence, pool ladder and houses are already visible from this side.

| Profile | [Eva side](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&pose=-114.479684,82.776505,239.63,-10&t=midday&q=performance) | Middle pool side | [Saved pose fklb](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H6&pose=-155.195,34.840,179.4,-6&t=midday&q=performance) |
|---|---|---|---|
| Desktop | ![Eva](captures/desktop-eva.jpg) | ![Pool](captures/desktop-pool.jpg) | ![Saved pose](captures/desktop-note.jpg) |
| Touch emulation | ![Eva](captures/touch-emulation-eva.jpg) | ![Pool](captures/touch-emulation-pool.jpg) | ![Saved pose](captures/touch-emulation-note.jpg) |

Both profiles still show empty lawn until the transfer. The desktop view includes the iron leaf at left. The narrower touch crop misses it. Once the pool loads, the red path ends beside grass and meets only part of the diagonal paving. Preserve the missing backdrop and paving seam even though the walk reaches the other side.

The [earlier profiles](../coverage-553/README.md#eva-gate-and-saved-note) and this run both completed three round trips per profile with the loading overlay on every leg. The start was (−114.4797, 82.7765) facing 239.63°. The 350 ms desktop turn again had no effect. A held key moved the bearing to 243.07° in one frame. A touch swipe reached 253.38°. Both profiles reopened (−155.195, 34.840) facing 179.4°, at 62° desktop and 78° touch. No browser errors were recorded.

| Profile, DPR 1 | Cold load (ms) | Three round-trip p95 frame intervals (ms) | Worst interval (ms) | Longest overlay (ms) | Peak measured JS heap (MiB) |
|---|---:|---:|---:|---:|---:|
| Desktop 800 × 450 | 21,157 | 89,539 / 4,903 / 2,856 | 89,539 | 38,999 | 271.8 |
| Touch emulation 390 × 844 | 8,174 | 3,843 / 1,481 / 1,568 | 89,450 | 38,537 | 272.5 |

Cold loads and warmed p95 intervals fell below the [previous software thresholds](../../coverage/views/README.md#initial-observations-and-proposed-budgets), but measured JS heap exceeded 265 / 266 MiB. Rerun on an isolated host before attributing the difference to the renderer. Chromium used Mesa llvmpipe on shared CPUs with variable contention. The touch p95 obscures a pause of almost 90 seconds. Keep worst intervals alongside percentiles. A physical phone remains untested.

## Follow-up

The photo loop and wall candidate checks ran for Elena, Cervantes, Eva, middle pool, Dalí, Picasso, north lanes, seaward lanes, south pool, main pool and paseo. The [photo register](../../../data/photo_requests.json) still requests the Cervantes approach from Elena. The Patricia east request has received images. Check their sightlines before settling the endpoint. For #561 compare local floor values at the Picasso handoff before and after the overlay. Keep the blocked MP2 approach as a negative control. Before the next combined audit, check all three input digests following any shared renderer or graph change.

## Repeat

Use [walk setup](../../coverage/walk/README.md) and [matched view setup](../../coverage/views/README.md) with the same checkout serving Vite on 4594. Run each command to completion. Keep the earlier JPEGs in their own directories.

~~~bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
export WALK_MESA=1 VIEWS_MESA=1 EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
node --test tests/coverage/{walk,views}.test.cjs
node scripts/coverage/walk.cjs --url http://127.0.0.1:4594 --out /tmp/walk594.json
node scripts/coverage/views.cjs --url http://127.0.0.1:4594 --out /tmp/views594.json --images /tmp/captures594
node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json
~~~

The recorder writes the image directory relative to its JSON. The committed report points to [this capture set](captures/). All 13 fixtures passed, including the distinction between missing support on an active step and missing support under the loading overlay.

[Independent photo and browser review](independent/README.md) · [Base capture comparison](base.md)
