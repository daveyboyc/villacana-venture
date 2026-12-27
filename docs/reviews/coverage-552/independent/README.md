# Independent visitor probe review · #552

**Pass for the scoped read-only probe at `f9a691ac824c6b31f9dda6498ede27f820b4b26b`.** The final classifier separates unavailable support behind a veil from missing ground during travel. All nine fixtures passed. See [final checks](#final-checks) for the replay of my own traces. The findings about Silvia and the interruptions remain open.

First reviewed detached `84fb26d41525512bf857ab7fab9a9a1bd11acdf8` against `5a50a8ad09967d2467c1042565052108772f9e19`. Three new files only, comprising two audit scripts and a fixture suite. Base, Afterlight, access rules, confidence and evidence data are byte-identical between those revisions. The same renders apply to both. This review makes no placement approval or whole-area finish claim.

## Full-size local originals

Opened all four 1200 × 1600 originals before reading any builder report. These are visual comparisons with the public approaches. The poses are diagnostic, without solved-camera registration.

* [IMG_2340](../../../../public/photos-ref/IMG_2340.jpg) looks from Eva toward the pool. The open black iron leaf, curved cap, notices, circular cover and tiled approach support a passable opening. A stopped player here needs investigation.
* [IMG_2664](../../../../public/photos-ref/IMG_2664.jpg) looks back along terracotta paving between planted edges toward an arch and lawn. It cannot establish how or where the opposite end meets Patricia. A matched shot looking out of Silvia and a return shot from Patricia are still needed.
* [IMG_2334](../../../../public/photos-ref/IMG_2334.jpg) shows two open leaves, stone meeting terracotta, a grate and a raised bed interrupted by an entrance along the right. The restricted MP2 probe targets the lateral entrance, separate from the open double gate. The precise depth and private enclosure remain estimates.
* [IMG_2297](../../../../public/photos-ref/IMG_2297.jpg) shows a closed pedestrian gate beside the mesh fence, kerb and beach. It gives no evidence of automatic through-travel.

## First code and fixture review

`node --test tests/coverage/walk.test.cjs` passed 5/5. Cases cover a stalled trace, restricted breach, missing or mismatched support, one-way stop, veiled jump, ordinary public arrival, and retention of unplaced and off-network seeds. These fixtures supply the stop reasons themselves. They cannot detect an input failure affecting every real attempt.

## Earlier candidates · resolved defects

1. In the first candidate a named camera with `hud=0` freezes player updates under `src/pilot/main.ts`. The first [Eva entry](eva-gate-forward-entry.jpg) came from running the unmodified CLI in system Chromium with SwiftShader. Actual camera (−116.3346, 1.62, 83.86361), heading 59.62675°, pitch −12°, performance midday, portrait 450 × 600, 78° vertical. I interrupted the original run at ten minutes before an exit frame was saved. The controls defect was established by code review.
2. Retested detached `e2fe49fc88adc5065276928a7ab76a2f9f3f903e`. The new replay URL and stationary-trace guards address the first problem. All seven fixture tests passed. However, `trace.length > limit` counts the loading veil against allowed movement. Independent touch captured 559 consecutive moving samples at the Eva join. The 3 m probe allows 550 samples. An active visitor can still be close to a metre short when the first frame after loading falsely ends the attempt. Retain these observations but count active travel frames separately.

### Touch reproduction

Actual Chromium touch events on the visible stick at ±82% deflection, Playwright mobile emulation, Mesa software, 360 × 512 DPR 1, 180 × 256 internal scene, 78° vertical, performance midday. Each trial starts at its own MP2R pose with HUD visible. Return is the opposite stick movement in the same session. This measures behaviour, not physical phone performance.

* Eva [entry](touch-eva-entry.jpg) → [east](touch-eva-end.jpg) → [return](touch-eva-return.jpg), heading 59.62675°, pitch −12°. Actual camera XYZ (−116.335, 1.616, 83.864) → (−113.569, 1.678, 82.243) → (−116.603, 1.623, 84.021). The open leaf is on the right as expected looking away from the pool. Both transitions interrupted the view. The east scene changed planting, path edges and façades. No stride over 0.173 m. This is the control that must not be classified as blocked.
* Silvia [entry](touch-silvia-entry.jpg) → [stop](touch-silvia-end.jpg) → [return](touch-silvia-return.jpg), heading 148.55904°, pitch −12°. Actual XYZ (−111.875, 1.616, 127.739) → (−111.081, 1.623, 128.973) → (−111.952, 1.616, 127.550). I could advance to the end of the tiles then go no farther along the axis. Facing away from IMG_2664's arch reveals bare ground and open water in the distance. No connected junction is visible. Backing away worked. This reproduces the local gap without establishing what lies there in reality.

## Active-frame fix · 9969d244e2a205cfdf770936c423367c76a99420

All 8 tests passed. I also replayed my own unmodified forward touch observations through `driveLeg` with the MP2R start plus 3 m along its 59.62675° heading as the goal. The recorded positions, frames, region and veil flag drove the decision. I supplied zero speed only to finish immediately after key release. The normal budget of 550 yielded arrival at 20 active frames. Reducing the budget to 14 forced the expected limit at exactly 14 active frames. Both cases kept the 559 veil observations and generated one keydown and one keyup. Only the probe scripts and tests changed since the first review. No rendering, player, source or data changes affect the earlier touch comparison.

### Desktop replay on the corrected code

System Chromium 156.0.8078.79 with Mesa software rendering, performance midday, 320 × 240 DPR 1, 62° vertical. I ran `sites`, `inventory`, `attempt` and `classify` from this detached checkout against its own Vite instance on port 4652. Each forward and return pair used real W/S handlers in one uninterrupted visit. The [trace file](corrected/desktop.csv) preserves every sample. XYZ camera positions are in metres. Stop points below are player XZ. There were no page errors or missing HTTP resources in these walks.

* Eva [entry](corrected/eva-gate-forward-entry.jpg) → [exit](corrected/eva-gate-forward-exit.jpg) → [return](corrected/eva-gate-return.jpg). MP2R with heading 59.62675° and pitch −12°, camera (−116.3346, 1.6160, 83.8636). Arrived at (−113.7140, 82.3277) in 16 active frames and returned in 14 to camera (−116.2966, 1.6160, 83.8413). Maximum sampled stride 0.211 m rounded up. The veil interrupted both passes.
* Interpret the raw `unsupported` outbound result carefully. All 238 null support readings occurred at the same suspended frame 18 with `moving=true`, after the build changed to Eva at (−114.6005, 82.8473). Before the switch Elena had support at 0 m. The next active frame 19 hit Eva's course at +0.06 m, matching the floor. Every active sample had support. This is a transient observation during loading. It does not prove a physical hole. The cached return reported `passable-with-defect` for the transition alone.
* Silvia [entry](corrected/silvia-patricia-forward-entry.jpg) → [stop](corrected/silvia-patricia-forward-exit.jpg) → [return](corrected/silvia-patricia-return.jpg). MP2R, heading 148.55904° and pitch −12°, camera (−111.8747, 1.6236, 127.7390). Stalled after 20 active frames at (−111.0818, 128.9761), matching the touch stop within 0.004 m. Backed away in seven frames to camera (−111.8135, 1.6226, 127.7794). Ground support was present. The mapped far endpoint was unwalkable, so there was no reverse launch across the missing connection. A successful retreat from the obstruction does not establish a Patricia-to-Silvia route.

### MP2 restricted entrance

On the corrected checkout, I repeated the same touch setup at heading −121.44096°, pitch −12°. [Approach](touch-threshold-entry.jpg) → [stop](touch-threshold-end.jpg) → [return](touch-threshold-return.jpg), actual camera XYZ (−122.268, 1.620, 110.739) → (−123.429, 1.624, 111.422) → (−122.154, 1.620, 110.643). The approach runs between two planted beds toward a plain white surface. It stopped after about 1.35 m of the 2.45 m requested, staying stationary from frames 20 through 29. The player could back out on the same tiles. No page or resource errors. The protected endpoint remained inaccessible. This confirms collision behaviour only. The distant doorway in IMG_2334 cannot validate the blank face or its exact depth.

## Elena controls and matched lane views

My own named camera captures at 9969d244 used the still-photo setting, performance midday, 480 × 320, 62° vertical. The table lists actual XYZ and heading/pitch in degrees. I used the camera menu only for these separate stills.

| View | XYZ | Heading / pitch | Comparison |
|---|---|---|---|
| [H1](control-H1.jpg) | −155.33, 1.753, 38.82 | 240.29 / −10 | Patterned tiles, mat, paired pots and gate beyond the arch |
| [H9](control-H9.jpg) | −158.10, 2.107, 42.68 | 330.29 / −13 | Separate recessed entrances, tiled sill, individual mats |
| [H2](control-H2.jpg) | −153.56, 1.620, 38.15 | 240.29 / −21 | Three white risers with red ramp alongside |
| [H12](control-H12.jpg) | −145.35, 1.620, 52.76 | 308 / −4 | Street tiles, lamp, layered planting and turning kerb |
| [H11](control-H11.jpg) | −151.80, 1.620, 56.70 | 239 / −11 | Drain across the foot of the ramp and steps |
| [H6](control-H6.jpg) | −153.77, 1.620, 38.905 | 325 / −8 | Shutters, grille, lamp, signs, planted edges |
| [MP2](control-MP2.jpg) | −127.236, 1.620, 102.613 | 148.56 / −12 | Looking along IMG_2334's tiled lane, the planted edges and barred window read clearly. The photographed double gate does not frame this view. |
| [MP2R](control-MP2R.jpg) | −120.340, 1.620, 114.161 | 329 / −11 | Looking back as in IMG_2664, the garden edges, shutters and plant layers are much sparser than the photograph. The gateway is indistinct. |

## Final checks

The capture implementation at 9969d244 is unchanged at f9a691ac. I reapplied the final classifier to my own desktop observations. Eva now reports `passable-with-defect` for both directions and keeps the transition. The outbound `veilSupportUnavailable` count is 238 and inbound zero. No active misses. For a negative control, I replaced support with null on a copy of frame 19, the first active Eva frame. It reported `unsupported` with both missing support and transition defects, identifying frame 19. Silvia remained blocked with a successful retreat.

I verified the saved [report](../../../coverage/walk/report.json) input digest, checked each recorded direction and retreat against the raw run for trace equality, and checked the final direction outcomes. The separate builder run counted 375 unavailable samples during Eva loading, also with no active misses. Different callback counts did not change either arrival. Its MP2 stop agrees with my touch control.

For Dalí I checked the builder's [outbound](../dali-gate-forward-entry.jpg) and [inbound](../dali-gate-reverse-entry.jpg) images, exits and both recorded traces alongside the original photo. These are separate approaches. I did not independently drive that gate. Closed bars are visible as in IMG_2297. The visitor runtime automatically relocates through them, resulting in a 1.837 m stride and a transition in each direction. The probe records both and leaves access unknown.

**Scope.** The read-only diagnostic preserves Base and Afterlight. It reproduces a real blocked lead, distinguishes a protected threshold and identifies transitions. Four sampled edges do not establish resort access. Eva and the approaches to Patricia do not meet the Elena finish standard. No grade, placement, private access or physical device performance is approved.
