# The missing entrance on Calle Elena south

[Photo note #722](https://github.com/daveyboyc/villacana-venture/issues/722) · [Original and marked screenshots](https://github.com/daveyboyc/villacana-venture/tree/2a6394db/feedback/play-notes/2026-12-28T23-07-00Z_elena-south_j5q0) · [Replay](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C&pose=-145.313,72.647,48.33,-12.20&autostart=1) · [Elena audit](../../coverage/areas/elena/README.md)

**A generated garden wall and planting fill the likely entrance bay.** The photo evidence supports a separate passage signed Calle Elena 25. This audit locates a candidate bay for a survey. The wall remains in the game and #722 stays open.

## Evidence for the opening

| [IMG_2507](../../../public/photos-ref/IMG_2507.jpg) | [IMG_2508](../../../public/photos-ref/IMG_2508.jpg) |
|---|---|
| ![Street arch](../../../public/photos-ref/IMG_2507.jpg) | ![Looking down the hall](../../../public/photos-ref/IMG_2508.jpg) |
| The white arch has projecting trim, pots and patterned tiles flush with the plain paving. Only one foot is fully in view. | The name tiles read CALLE ELENA 25. Doors with raised sills flank the passage. Beyond the mat and pendant a second arch frames red paving and ironwork. |

The north 18–36 walkway has three risers and a ramp at H2. Its geometry and the private 36/34 garden gates are separate. The six [Elena controls](../../ELENA_STANDARD.md) show the expected finish. The missing south entrance has neither photo parity nor that finish.

## Where to measure

Project each X,Z pair onto the first straight of [elena-south](../../../public/map/skeleton.json) from (−153.67, 57.81) toward (−141.24, 77.90). Station increases toward Middle Pool. Positive offset here means the east side. These numbers locate **model** features.

| Feature | Station, m | East offset, m |
|---|---:|---:|
| Saved player | 17.014 | −0.700 |
| Saved centre hit on stucco | 16.652 | 1.370 |
| Outer recess lips of 6265601UF1366N_part1, ring[0] and ring[-3] | 14.881–18.044 | 0.883–0.901 |
| Recess back, ring[-1] and ring[-2] | 14.886–18.089 | 2.032–1.943 |
| Inner courtyard edge, holes[0][21–22] | 14.850–18.202 | 9.063–9.082 |

The [lane generator](../../../src/pilot/scene/architecture.ts) fills setbacks with a 1.85 m stucco wall and climbers where its test at 1.52 m misses the building. The face sits at [SOUTH_LANE.front](../../../src/pilot/scene/site.ts), 1.37 m, between the lips and the back. A separate generated kerb and beds run in front. The [traced hedge](../../../data/elena_south_beds.json) ends at 9.85 m and is outside this bay.

The candidate centre is (−144.25, 71.34), station 16.46 m. Across the building, (−137.26, 67.09) lies about 8.18 m inward, 0.11 m off the recess normal. That axis is worth checking at the far arch. The 3.16 m recess span bounds the search **if** it is this bay. It gives neither a measured arch width nor a confidence interval. The [aerial](../../../public/map/ground.jpg) shows roof and garden, with no view underneath. Both [camera pins](../../../public/photos-ref/manifest.json) have 2.5–2.6 m reported accuracy and neither is a solved view. The note identifies the rendered obstruction only.

## What would unlock a repair

Retain [elena-25-from-lane and elena-25-far-end](../../../data/photo_requests.json). Capture the whole arch from about eight metres back with both feet, adjacent doors, tile joints and a scale. Repeat at least a metre to one side with the same anchors. From the far arch where permitted, photograph the garden gate and the reverse to the lane. Confirm access separately. Keep the recess, far alignment and courtyard connection unverified pending measured review with held-out points. [passages.json](../../../data/passages.json) opens entire registry parts. Applying it to this multi-house block would remove ground-floor barriers far beyond the candidate. A repair needs a bounded shared opening, underside and floor, coordinated with the local wall, kerb, planting and collision.

[Candidate plan](plan.png) · [Reproduce the plan](plan.py) · [Browser diagnostic](../../../scripts/check_elena_722.cjs)

Start Vite on port 4722. Run `node scripts/check_elena_722.cjs ../elena-722-captures` with Chromium installed. The diagnostic asserts the current obstruction so a future opening will require a fresh review.
