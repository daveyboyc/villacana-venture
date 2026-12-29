# Guillermo from the drain to the bend · #645

**The lane still stops before the turn.** From Jorge you can walk to the last octagons and back. Grass appears where the tiled passage and white planter should continue. A separate gate faces the paseo. It remains closed. The plan, access, geometry and coverage ratings are unchanged.

[Independent replay and verdict](independent/README.md) · [Placement decision and aerial](placement/README.md)

[Field guide](https://daveyboyc.github.io/villacana-venture/guillermo-645.html) · [Jorge start](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2D&pose=-23.58395,120.58982,149.92816,-12&t=midday&q=performance&autostart=1) · [Paseo](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2D&pose=-3.99100,134.43263,-45.39553,-12&t=midday&q=performance&autostart=1)

## Eye level

| Jorge approaching the junction | Stopped short of the turn |
| --- | --- |
| ![White planter beside the lane and grass beyond](captures/jorge-start.jpg) | ![Grass through the gap between buildings](captures/jorge-out.jpg) |

Local Chromium replay launched on `420a2d3` using the probe in `e63a4d0` before formatting. The runtime is unchanged between `f9cb834` and `77d20fe`. Each trial starts once, walks forward until stopped and backs away in the same world. The gate trials start perpendicular to the leaf, 1.45 m from its centre. P2E is an isolated inside view. No public route to that position was demonstrated.

| Keyboard trace | Stop (east, south in metres) | Return |
| --- | --- | --- |
| [J2D toward the sea](captures/jorge.json) | [−18.108, 129.841](captures/jorge-out.jpg) | [Jorge](captures/jorge-back.jpg) |
| [P2D from the crossing](captures/outside.json) | [−4.636, 133.807](captures/outside-out.jpg) | [Paseo](captures/outside-back.jpg) |
| [P2E from the lawn](captures/inside.json) | [−5.322, 133.075](captures/inside-out.jpg) | [Inside](captures/inside-back.jpg) |

## What the map tests

The [sampler](probe.cjs) checks [centre lines](captures/map.json) at intervals of at most 10 cm, including both endpoints per segment. Shared vertices count on each segment. These static tests ask where standing is allowed. The player traces above separately check the surface underfoot.

| [Guillermo](../../../data/street_layout.json) | Jorge allowed | Coast allowed |
| --- | ---: | ---: |
| Segment 1 to the junction | 255 / 854 | 0 / 854 |
| Segment 2 toward the bend | 42 / 113 | 0 / 113 |
| Segment 3 to the foot | 0 / 28 | 0 / 28 |

On segment 2 the last permitted sample is (−18.007, 129.765). The first refused is (−17.955, 129.850). The player follows the [J2 local axis](../../../src/pilot/areas/J2/views.ts), slightly offset from the mapped line. [J2](../../../src/pilot/areas/J2/index.ts) limits travel to 4.75 m beyond the junction, 25 cm inside the end of the [paving](../../../data/jorge_lane.json). The planter return ends at the same station as the paving. The remaining length along the mapped line from the first refusal to the foot is approximately 9.63 m. That length inherits the map's 1–2 m uncertainty.

Jorge and Coast both refuse the 72 samples of the [inner path](../../../data/ground_plan_main_pool.json), 82 along the planter centre, 14 along the [gate sill](../../../data/seafront_fence.json), 426 along the deck band, 89 on [Enrique’s steps and 54 on the other flight](../../../data/main_pool.json). These checks guard against accidental access from these two regions. They say nothing about the whole deck or every private opening.

All 175 outward and reverse trace samples had visible mesh support within 3 cm of the simulated ground. Each trial returned within 18 cm of its start. Zero page errors. This includes the initial and settling samples for each leg.

## What to photograph

After checking the full local images, these are the useful overlapping features for [#135](https://github.com/daveyboyc/villacana-venture/issues/135). The two open [photo requests](../../../data/photo_requests.json) are `guillermo-lane-walk` and `guillermo-foot-closure`. The first pin is well inland. Use the landmarks below for this lower section.

1. **Cover and drain.** [IMG_2822](../../../public/photos-ref/IMG_2822.jpg) and [2823](../../../public/photos-ref/IMG_2823.jpg) share a small rectangular grille, round cover in damaged octagons, change to square tiles, transverse slot and rectangular lid against the house. [2488](../../../public/photos-ref/IMG_2488.jpg) looks back with the slot, lid and wall box on the left and a flowered planter on the right. The replay crosses octagons, squares and then octagons before stopping. The meshes do not reproduce the lower square run, drain and bend together. Photograph both ways with the drain ends, cover, planter corner and house kerb in the same sequence. Measure the paving width and tile pitch.
2. **Planter and wall.** [2599](../../../public/photos-ref/IMG_2599.jpg) shows cut tiles fanning around the return opposite holes in the white wall. [2600](../../../public/photos-ref/IMG_2600.jpg) and [2601](../../../public/photos-ref/IMG_2601.jpg) show lower beds, a triangular grass edge, mesh and hedge with the path turning left. In [photo poses](../../../data/photo_poses.json) the last two have initial positions with zero control points. Capture shifted views back to the slot and forward past the hedge. Measure both wall returns, clear widths and grade. Reserve independent check points.
3. **Fence to gate.** [2602](../../../public/photos-ref/IMG_2602.jpg) shows the square path meeting a red apron, a keypad and a keep-shut notice. [2766](../../../public/photos-ref/IMG_2766.jpg) shows the iron rings, blue flowers and striped crossing outside. Follow the turns continuously to the jambs in both directions and record the threshold and signs. Only document operation if witnessed with permission. Leave the gate closed and exclude entry codes. Confirm who may pass. The wall across the lane and the gate along the inner path are distinct.

Keep the [superseded slope estimate](../../../data/guillermo_slope.json) out of the lane. The pool deck drop and stair flights are separate. Reconcile the [Main Pool](../../coverage/areas/main-pool/README.md) and [Paseo](../../coverage/areas/paseo/README.md) audits with measured placement review before extending paving, planting or access. A supported turn and continuous planter remain unverified.

## Reproduce

Run Vite on port 4646 after `npm ci`. In another shell at the repository root, with Playwright Chromium installed, run

```sh
export GUILLERMO_OUTPUT="$(mktemp -d)"
node docs/reviews/guillermo-645/probe.cjs
```

Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for a system Chromium or Mesa wrapper. Set `PILOT_BASE=https://daveyboyc.github.io/villacana-venture` for production. Append `jorge`, `outside` or `inside` to run just one case. Each trace records the URL, actual start, camera and field of view, bundle, page errors and floor samples at midday, 420 × 260. The probe rejects fallback starts, disabled controls, unexpected transfers, missing support within 3 cm, failed returns, an open sill or entry onto the sampled planter, deck and stair lines. Inspect the Jorge stop and mapped intervals separately. A passing diagnostic does not certify a through walk, a physical phone or an Elena finish.
