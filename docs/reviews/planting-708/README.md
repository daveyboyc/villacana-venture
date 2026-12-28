# Middle Pool, Eva and Teodoro · planting detail

Matched portrait views on the Performance preset in midday light. The comparisons use 390 × 844 simulated phone captures at the same position, angle and field of view. Each row links to the full source photo for planting character. The photos and diagnostic cameras differ in perspective.

The starting scene is 55c0489a. The candidate includes Middle Pool a2dc7718 and Eva 163450e2 with the culling refinement 9648286e. The branch containing those two changes is recorded in [#709](https://github.com/daveyboyc/villacana-venture/pull/709).

| Location and reference | Before | After |
| --- | --- | --- |
| Middle Pool west · [IMG_2245](../../../public/photos-ref/IMG_2245.jpg) | ![Middle Pool west before](strelitzia-before.jpg) | ![Middle Pool west after](strelitzia-after.jpg) |
| Hedge return, 77 cm eye height · [IMG_2679](../../../public/photos-ref/IMG_2679.jpg) | ![Hedge return, 77 cm eye height before](endLow-before.jpg) | ![Hedge return, 77 cm eye height after](endLow-after.jpg) |
| Eva by the white step · [IMG_2732](../../../public/photos-ref/IMG_2732.jpg) | ![Eva by the white step before](end-before.jpg) | ![Eva by the white step after](end-after.jpg) |
| Eva, 60 cm eye height · [IMG_2727](../../../public/photos-ref/IMG_2727.jpg) | ![Eva, 60 cm eye height before](endClose-before.jpg) | ![Eva, 60 cm eye height after](endClose-after.jpg) |
| Teodoro climbing vine · [IMG_2493](../../../public/photos-ref/IMG_2493.jpg) | ![Teodoro climbing vine before](tub-before.jpg) | ![Teodoro climbing vine after](tub-after.jpg) |

## Recheck

Use [Middle Pool](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-138.3,89.4,171,-32), [Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2D&pose=-85.362,65.711,106,-40) and [Teodoro](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2C&pose=-82.535,105.144,192.18,-39). The hedge bevel, leaf spacing and stem shapes are estimates. The plants retain the existing bed footprints.

Run `node scripts/check_eva_planters.mjs` for the 144 sections and 20 rounded ends. Run `node scripts/check_plant_wall.cjs` for the four builds, and repeat the Elena scan with `node scripts/check_plant_wall.cjs elena 0.8` and `node scripts/check_plant_wall.cjs elena 1` for denser foliage. The PR checkpoint records independent review and the measured cost of the extra detail.
