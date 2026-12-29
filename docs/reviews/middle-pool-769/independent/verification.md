# Independent evidence review · #769

Codex verifier, detached `9f14d785a377c9bb1a7523b87ba6e746edd20332` at port 4869. The checkout has the same tree as `29c99b4`. I compared the six Elena controls, full local JPGs and both saved images before receiving builder findings. This is a documentary baseline review.

## Which opening

In IMG_2332 the open pedestrian gate separates the brown timber door in the garden wall on the left from two dark, low-arched shuttered openings on the right. The nearer opening sits below the projecting white band and flowering climber. The hedge divides the patios. IMG_2713 shows the parasol across the first arch. IMG_2715 shows slatted leaves through the gap between tree and parasol. The first arch right of the gate is the probable subject. Keep the neighbouring opening separate. The broad note box does not locate jambs or specify leaf count.

The hedge cuts across the bottoms in all three views. IMG_2341, from the opposite side, adds a sliver of red paving above white edging at the left return of the recess. A trunk and hedge interrupt the view. IMG_2505 and IMG_2679 help distinguish the neighbouring terraces. They do not fix the leaf feet, floor transition, width, depth or levels. Seek overlapping public obliques with the gate, both returns, threshold and a scale visible.

## Saved note and replay

I used the 753 × 1295 PNG dimensions and 78° vertical FOV. The note’s 420 × 372 metadata would give a different projection. The H1 link reopens at (−134.610, 1.620, 86.510). I froze the camera at the recorded eye height 1.622984 with link angles −8.70°, −16.28°. Minor differences in breathing, pitch and lighting from saved build `b746d65` are expected.

The [golden](v-performance-golden.jpg) view aligns closely with the saved frame. [Midday](v-performance-midday.jpg) adds stronger shadows. Both reproduce the barred window, flowering climber and continuous white wall behind the open parasol. The [west](v-performance-west.jpg) and [east](v-performance-east.jpg) shifts expose plaster beneath the window ledge and beside the furniture where the taller opening should read. The [low](v-performance-low.jpg) view loses the foot behind the hedge but shows the upper shutters and downpipe that need protection.

[Camera log](v-performance.json) · [Capture script](mesa.cjs). I ran `npm ci`, started local Vite on 4869 and ran `node <path-to-script>/mesa.cjs` from the checkout. Two SwiftShader attempts stalled and were stopped. Chromium with Mesa llvmpipe completed all five 753 × 1295 Performance captures in portrait touch emulation at DPR 1. One frame per view with a reset exposure. No recorded page exceptions or HTTP errors.

## Runtime controls

[Probe](probe.cjs) and [results](runtime.json) use the current Elena build, Performance settings and the join-aware public movement test. Run `node <path-to-probe>/probe.cjs` from the checkout with Vite on 4869 and system Chromium. The ray through (417, 578) first hits foliage at (−134.862, 1.120, 84.007), within 6 mm vertically of the saved hit. At (307, 398) the ray hits the grille then glass. The ray at (305, 473) finds the terra ledge. (418, 404) and (542, 414) reach stucco on the registry edge from (−134.17, 78.50) to (−138.19, 80.85) of `6265601UF1366N_part1`. The hedge alone cannot explain the blank upper wall. The grille and high sill distinguish the small window from a shuttered patio opening.

No point in a 0.1 m grid inside `middle-pool-north-front-patio` admitted movement (0/4,284). At X −137 and −132.5 the player moved north on the public path, stopped at Z 83.101 and 85.117 respectively and could reverse without resetting. From the saved spot the player stopped earlier at Z 86.306, before reaching the hedge. A stop from the note alone cannot establish patio protection. These are sampled player and geometry checks, excluding a full route or device-input test.

## Verdict

**Evidence passes.** After making my independent captures I checked the builder’s report at `1b4f7d595db27377bf7eb91b5399d6f3a6b4752c`. Only the evidence README changed from the detached test revision. The report matches the originals, the replay and the probe. I independently obtain a 4.65649 m model edge and the marked glass at u = 2.24122 m, 5.70 mm in front of that plane. The mapped patio’s two rear points project 36.1 and 36.0 mm forward. The proposed sill gap needs checking at construction. Four leaves and all trial opening dimensions remain provisional.

 **Implementation** · Unresolved. No repair or after image exists here. No placement, height, access, Base coverage or area approval follows. The unchanged window and surrounding wall fall short of Elena finish here. Keep the patio private and #769 open pending a scoped build and independent replay.
