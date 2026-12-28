# North Pool ladder bends · #706

The steel rails show angular changes in direction at close range. [IMG_2204](../../../public/photos-ref/IMG_2204.jpg) and [IMG_2205](../../../public/photos-ref/IMG_2205.jpg) show the two ladder locations, coping and waterline. They do not resolve radii to millimetres. The render follows the [existing ladder plan](../../../src/pilot/scene/poolPlan.ts) and retains the provisional curve dimensions. Deviations measured in tests refer to the digital centreline, not a physical survey.

## Rail curvature and cost

Run `node scripts/test_north_ladder.cjs` from the repository root. The test builds all four rails and compares their bends with the same mathematical curve sampled at 8,193 positions. The measurements below are maxima on the upper section. Each rail still has 35 spans with ten sides, or 700 triangles. Each complete ladder has 2,300 triangles. Socket locations, the crown, lower rings and tread contacts are checked separately.

| Ladder | Before | After | Largest turn before | Largest turn after |
|---|---:|---:|---:|---:|
| South | 5.026 mm | 1.937 mm | 20.94° | 12.39° |
| East | 5.241 mm | 1.915 mm | 25.52° | 13.24° |

Across all 12 matched portrait views, the renderer submitted 11,467,952 triangles in 842 draws before and after. Counts matched individually at each pose and light.

## Reproducing the direct views

Use [the capture script](../../../scripts/pilot_H1.cjs) in a temporary copy with NORTH_REVIEW=1, PATIO=1, FOLIAGE_STATS=1, PHONE=1, QUALITY=performance and TIMES=midday,golden. Add these two diagnostic poses to worldViews. Coordinates are world X and Z in metres, yaw and pitch in degrees and eye height above the deck in metres.

| View | X | Z | Yaw | Pitch | Eye |
|---|---:|---:|---:|---:|---:|
| eastBend | −171.76 | 16.25 | 218 | −10 | 0.88 |
| southBend | −179.96 | 25.58 | 42 | −7 | 1.18 |

Set southBend to 22 degrees in the fovs map. The portrait order is ladderEast, eastBend, southBend, ladderSouth, eastFront and southFront. Both lights use the same sequence. The additional low views are diagnostic. Public pose links use normal standing height and a steeper pitch. See [PR #707](https://github.com/daveyboyc/villacana-venture/pull/707) for the checked revision, full photographic packet and public deployment.

## Portrait comparisons

Look along the outside edge where each rail rises from its deck socket and turns over the water. The phone captures use the Performance preset. Static rendering counts cannot establish sustained frame rate on a handset.

| View | Before | After |
|---|---|---|
| eastBend midday | ![before eastBend midday](before-eastBend-midday.jpg) | ![after eastBend midday](after-eastBend-midday.jpg) |
| eastBend golden | ![before eastBend golden](before-eastBend-golden.jpg) | ![after eastBend golden](after-eastBend-golden.jpg) |
| southBend midday | ![before southBend midday](before-southBend-midday.jpg) | ![after southBend midday](after-southBend-midday.jpg) |
| southBend golden | ![before southBend golden](before-southBend-golden.jpg) | ![after southBend golden](after-southBend-golden.jpg) |
| ladderEast midday | ![before ladderEast midday](before-ladderEast-midday.jpg) | ![after ladderEast midday](after-ladderEast-midday.jpg) |
| ladderEast golden | ![before ladderEast golden](before-ladderEast-golden.jpg) | ![after ladderEast golden](after-ladderEast-golden.jpg) |
| ladderSouth midday | ![before ladderSouth midday](before-ladderSouth-midday.jpg) | ![after ladderSouth midday](after-ladderSouth-midday.jpg) |
| ladderSouth golden | ![before ladderSouth golden](before-ladderSouth-golden.jpg) | ![after ladderSouth golden](after-ladderSouth-golden.jpg) |
