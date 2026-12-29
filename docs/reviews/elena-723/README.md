# Middle Pool · stone fork at the north pergola

[Upload 12](https://github.com/daveyboyc/villacana-venture/tree/2a6394db/feedback/play-notes/2026-12-28T23-07-29Z_elena-south_exqv) was labelled Calle Elena south. The marked triangle is part of the Middle Pool patio surface. The path was already walkable on 8cb8a4d, but its two stone branches ended separately over the terracotta. The ground between them still showed tiles.

[IMG_2331](../../../public/photos-ref/IMG_2331.jpg) and [IMG_2714](../../../public/photos-ref/IMG_2714.jpg) show continuous stone at the entrance and paths around a lawn island. The new approach joins the existing patio surface at the [pergola posts](../../../data/middle_pool_north.json) and follows the lane to the cross-path. The post registration is provisional to about 0.7 m. No post, collision boundary or terrace level moves.

## Verification

Run `PILOT_BASE=http://127.0.0.1:4871 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium node scripts/check_middle_pool_circuit.cjs` against Vite. The test samples both branches of the rendered stone, the lawn island and the tiled approach as well as the walk and solid boundaries. A route check alone could pass with the old overlap.

For the direct comparison, use [pilot_H1.cjs](../../../scripts/pilot_H1.cjs) at the uploaded 753 × 1295 image size with NORTH_REVIEW=1, PHONE=1, PATIO=1, FOLIAGE_STATS=1 and TIMES=midday,golden. Add these worldViews and vertical fields of view in fovs. Angles are degrees and distances are model metres. Capture exqv and low in that order, then check turnBack and H15.

| View | X | Z | Yaw | Pitch | Eye | FOV |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| exqv | −139.260687 | 80.392004 | 161.64 | −25.40 | 1.617378 | 78 |
| low | −139.260687 | 80.392004 | 163 | −23 | 0.92 | 52 |
| turnBack | −138.05 | 84.9 | 338 | −28 | 1.62 | 72 |

[PR #741](https://github.com/daveyboyc/villacana-venture/pull/741) records the tested revision, independent reviews and deployment. Browser counts cannot establish sustained handset frame rate.

## Portrait · Performance

| Camera | Before | After |
| --- | --- | --- |
| exqv midday | ![before-exqv-midday.jpg](before-exqv-midday.jpg) | ![after-exqv-midday.jpg](after-exqv-midday.jpg) |
| exqv golden | ![before-exqv-golden.jpg](before-exqv-golden.jpg) | ![after-exqv-golden.jpg](after-exqv-golden.jpg) |
| low midday | ![before-low-midday.jpg](before-low-midday.jpg) | ![after-low-midday.jpg](after-low-midday.jpg) |
| low golden | ![before-low-golden.jpg](before-low-golden.jpg) | ![after-low-golden.jpg](after-low-golden.jpg) |

## Gate posts and route

The first mesh extended the stone to the posts over a single edge. The reverse view exposed a sharp point on either side. The revised outline eases that change over a provisional 1.5 m. The circuit check covered 1,653 positions with no blocked samples or unexpected steps. All 432 stone probes passed, including 200 that failed on the old surface. In the matched Performance captures the new surface added 62 triangles and no draws.

| Reverse · Performance | Independent replay · Balanced |
| --- | --- |
| ![Looking back through the posts](reverse.jpg) | ![Golden light at the saved view](independent.jpg) |

These checks cover the entrance paving. The photographed pool barrier is absent and the planter steps still need a separate support check.
