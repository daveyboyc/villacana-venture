# #406 · World assembly · Load adjacent areas

[Issue](https://github.com/daveyboyc/villacana-venture/issues/406) · [Pilot requirements](../RESORT_PRD.md) · Codex pilot worker · initial control `03a73cc` · [PR #438](https://github.com/daveyboyc/villacana-venture/pull/438) · renewed control `f1e8f6f` after #436 and #437 · candidate code `1f8e189` on `777babc`. The only intervening source on the pilot is the isolated joinery fixture from #439.

## Scope and evidence

The first streaming proof follows west Cervantes through Pintor Dalí to Eva. Keep every existing player query, camera, pool edge and route height. This change selects existing garden meshes and expands rendering coverage. It grants no new walkable length or placement confidence.

- Follow [B0 measurements](../B0/README.md), the [Cervantes plan](../W1/plan.jpg), [Inspect Layout](../W1/inspect-layout.jpg), [Inspect details](../W1/inspect-details.jpg), [Dalí junction table](../D2/README.md) and [Eva plan](../W2/plan.jpg). The crossing points on the existing grids are W1 station 2 at (−192.902, 81.196), +0.850 m and Eva station 0 at (−167.692, 120.859), +0.810 m. The Dalí grade and existing oblique seam to B0 remain authoritative for this regression test.
- Repository views IMG_2468, 2269, 2270 and 2709 show the clipped west planting, hedge beside the aisle from both ends and Eva porch. Their physical registration is provisional. Rendered stills below follow the route, without claiming a solved pose or a new measurement from a camera pin. Original files are excluded. Consult the [W1 photo inventory](../W1/photos.md), [D2 gaps](../D2/README.md) and [Eva evidence](../W2/README.md) before changing geometry. The fork to Patricia still needs reverse coverage from the last bay and a measured section. The D2 follow-up owns this.
- The paved spine, walls, tall banana, shared foliage and local emitters stay resident. Each short-range garden has one owner. Load within 26 m of its area bounds and release beyond 32 m to avoid repeated changes on a single threshold. Each release drops only its own buffers and leaf material. Shared bark, soil and pots remain available. Neither garden creates audio nodes. One Soundscape keeps the bird schedule, nearest-pool panner and reverb state across area changes.
- Project the corners of each resident route separately for the receivers and include the backdrop in the caster envelope. A membership change refreshes the cached shadow map without moving the shadow camera. Only B0 currently uses the [T1 surface table](../T1/README.md). Existing mesh floors take no additional lane slots.

## Reproduction

Run Vite and set `PILOT_BASE` to its origin. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to Chromium. Run the same script with `--baseline` against the control checkout and without it against the candidate. Set `T2_OUT` separately for each run. The script uses Vite source imports.

```sh
node scripts/pilot_T2.cjs
node scripts/pilot_T1.cjs
node scripts/pilot_T1_render.cjs
node scripts/pilot_E1_route.cjs
node scripts/pilot_S1.cjs /tmp/check-silvia
ONLY=2468,2274,join,drain node scripts/pilot_W1_views.cjs /tmp/check-west midday
node scripts/pilot_D2.cjs
node scripts/pilot_W2_route.cjs
node scripts/pilot_elena.cjs
```

The candidate test first switches between W1, W2-2709 and H8 with lighting fixed to test immediate camera starts, actual disposal events and duplicate prevention. Each round uses the existing Player from W1 station 23 toward station zero, down the aisle to 46.1 m, then along Eva from zero to 28 m and back. Three continuous round trips use no intervening teleport. The test casts down every eighth update and checks collision and outdoor cover throughout. At each turn it records scene objects, renderer geometry and texture counts, draw calls across all passes and elapsed time through pixel readback. It checks the sun projection and counts persistent Web Audio loops. Timings on shared software WebGL include shader compilation and scheduling delays. They cannot certify hardware frame rates or subjective audio quality. Physical desktop and phone p95 remain with #410.

## Control

[Frame data](before/report.json) on Chromium 156.0.8078.79, performance mode, SwiftShader, 320 × 240 at midday. The northbound view now starts at Dalí station 46.1, facing station zero. The control records W1 as a named planting group. W2 planting is permanently batched into Eva on the control, so its separate group count is zero throughout. This changes after splitting the batches. Across 11,185 updates the largest height difference was 8 mm and no sampled player position fell outside the midday projection. That test alone cannot prove the projection covers neighbouring reaches at other sun angles.

| Stop | Control | Candidate |
|---|---|---|
| W1 station 23 toward Dalí | ![Cervantes before](before/W1.jpg) | ![Cervantes after](after/W1.jpg) |
| South along Dalí | ![Dalí before](before/D2.jpg) | ![Dalí after](after/D2.jpg) |
| Eva station 28 toward the road | ![Eva before](before/W2.jpg) | ![Eva after](after/W2.jpg) |
| North along Dalí | ![Return before](before/D2R.jpg) | ![Return after](after/D2R.jpg) |

[West approach IMG_2468](2468.jpg) · [Return IMG_2274](2274.jpg) · [Low paving join](join.jpg) · [Drain detail IMG_2471](drain.jpg). These W1 midday checks at `a53d639` use the poses from the W1 script. The line of mortar stays continuous through the join and the planting is seated behind the rim. The later MP2 extent correction affects the south gate, with no change to W1 geometry.

## Integration and limits

- The rectangular ground extends from (−250, −35) to (−70.964, 145.972). It contains the former plane and the existing downhill opening. The placement gate checks changes to protected sources. It cannot establish photographic accuracy. The support floor still uses the same world-space surface shader.
- A checked the initial control at `1741b28`, then the wired runtime at `a53d639`. The W2 split preserved the original world vertices across 22 material groups. The E1 cutout comparison had no differences at 7,616 samples. A found the two sides of the MP2 envelope were paired at different stations. The error stayed inside the existing margin. Recomputing both sides at each station restored the exact 4 m margin. A passed `1f8e189` after checking 3,840 MP2 and S1 projections across 96 sun directions. All were inside the shadow fit.
- B independently checked 3,727 floor rays on a golden-hour downward sweep at `a53d639`. Muted outbound and enabled return gave 11 persistent loops, 69 emitters and no duplicated garden. Touch emulation used synthetic player input. The maximum floor difference was 8 mm. A physical listening test remains pending.
- The E1 check logged 1,874 floor samples and six walks. The D2 check logged 1,906 samples and 6,746 player steps. The W2 route retained 19 area meshes and 69 emitters. T1 covered all 24 lane segments, eight rectangles and four mats on the GPU. The Elena route and W1 still download passed. Layout continues to flag the [existing 0.16 m South Dalí approach rise](../F1/README.md), outside the proof route. No survey change or coverage extension here.
- B passed the `1f8e189` correction separately at 2,020 edge samples with the minimum margin exactly 4 m. The Silvia check covered 405 samples without errors. W1, W2, Dalí, E1 and audio behavior were unchanged by this correction.

## Three round trips

The [candidate frame log](after/report.json) captures 11,185 player updates, 8 mm peak difference, no sampled locations outside the midday shadow fit, all 14 expected disposal events, 11 persistent audio loops and 69 emitters. Both pools remain in the same soundscape. The four views preserve the visible tiled floor, hedge and parking edges. Compare the two records at each stop in laps two and three. Object counts, renderer resources, draw counts and garden membership repeat exactly. The W2 garden is retained within the walking buffer when returning to W1. A direct H8 camera switch releases both.

| Last lap | Control draws | Candidate draws | Draws after refresh | Objects | Geometries | Textures |
|---|---:|---:|---:|---:|---:|---:|
| W1 | 90 | 233 | 90 | 217 | 172 | 36 |
| Dalí south | 108 | 108 | No refresh | 217 | 172 | 36 |
| W2 | 94 | 233 | 93 | 213 | 169 | 36 |
| Dalí north | 137 | 134 | No refresh | 213 | 169 | 36 |

The control retained 215 objects, 167 geometries and 36 textures. Splitting the batches raised peak geometry count by five. Cached shadow updates add a one-frame cost on swaps. Final-lap W1 and W2 readbacks took 11,075 and 10,776 ms on the shared software renderer, then 4,386 and 7,575 ms at the same poses. Control frames took 3,743 and 5,087 ms under different machine load. The accelerated test batches multiple seconds of travel into each render. Check for a perceptible hitch during ordinary movement and compare p95 on the same physical hardware under #410 before expanding streaming to other sections.

[W1](https://daveyboyc.github.io/villacana-venture/pr-438/pilot.html?cam=W1&hud=0&q=performance&t=midday) · [Eva](https://daveyboyc.github.io/villacana-venture/pr-438/pilot.html?cam=W2-2709&hud=0&q=performance&t=midday) on the draft. See the issue for the final review, tested revision and deployment record.
