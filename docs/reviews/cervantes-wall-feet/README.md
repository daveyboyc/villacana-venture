# Cervantes wall feet, 24 December 2026

Found by `scripts/geometry_check.py`: five Cervantes walls hung above the ground, and the soil in the two beds beside
the garden door was level with their kerb tops, so the two flickered.

**Cause.** The lane tiles are drawn 0.21 m above the bare ground beside them. Walls built up from lane level stopped
there, over lower patio ground. Their tops were right; only their feet were short.

**Change.** Feet run 0.1 m below the flat ground datum (`src/wall-foot.ts`). Tops, plan positions, openings and records
are unchanged. Soil and hedge in the two beds sit 3 cm below the kerb top, a modelling choice, not a measurement.

| Wall | Worst foot above ground, before | After |
|---|---|---|
| cervantes-north-partition-east | 0.283 m | 0.087 m below |
| cervantes-north-partition-middle | 0.284 m | 0.086 m below |
| cervantes-north-partition-west | 0.272 m | 0.098 m below |
| cervantes-east-south-wall | 0.057 m | 0.083 m below |
| cervantes-patio-south-1 | 0.078 m | 0.022 m below |

The same code also draws cervantes-patio-north-1, -south-2, -south-2-west, -south-3, cervantes-east-plumbago-kerb and
the four pergola posts, so their feet are 0.1 m or more deeper too.

## Independent review: approved with notes

A separate agent that did not make the change compared every mesh before and after (6096 in each, tops and plan
positions of changed walls equal to 0.0000 m), measured the feet above, and inspected these photos at full size:
IMG_2368, 2369, 2359, 2366, 2360, 2197, 2263, 2264, 2274, 2327, 2328, 2287, 2196. The hedge was lowered with its soil
after that review, at its suggestion.

This checks that the model fits together and does not contradict the photos. It is **not placement approval**.

- Not visible in the photos: the far partition feet, the pergola post feet, the east south door threshold and any step
  there, the soil itself, and patio-south-1, which could not be positively identified.
- Still open: the east end of cervantes-patio-north-1, near (-155.7, 58.0), has its foot 0.27 m above the ground
  (0.37 m before). The geometry check does not list it.
- At (-156.3, 58.1) cervantes-north-bed-west-soil overlaps the north bed's soil, 1 cm above it.

Pictures: before on the left, after on the right.
