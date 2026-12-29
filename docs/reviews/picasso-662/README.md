# Picasso west path · upper tread support · #662

[Stand below the steps](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&pose=-100.833,-24.231,329.16,-35&autostart=1) and walk straight uphill. Back down, then [try the ramp](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&pose=-100.077,-24.682,329.16,-35&autostart=1). At the [Cervantes crossing](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&pose=-78.62,12.13,329,-31&autostart=1), the paving should remain flush.

## Why the camera rose too slowly

The player followed smooth terrain beneath three visible slabs. The upper flight now supplies the same frame, span and tread heights to the ground builder and the player. The existing camera eases between steps. Sampling player support avoids confusing this easing with a missing step.

Run `node scripts/check_picasso_steps.cjs` after `npm ci`. The test casts rays into the built X3 ground mesh. Station and offset are metres along and across the [flight frame](../../../data/picasso_path_steps.json). Heights use Afterlight's local datum.

| Station 1.42 | Mesh | Support on 8cb8a4d2 | Support on f13bcfdd |
| --- | ---: | ---: | ---: |
| Steps at −0.44 | 0.628 m | 0.436 m | 0.628 m |
| Ramp at +0.44 | 0.444 m | 0.436 m | 0.436 m |

The baseline also fails at station 0.21, offset −0.91 by 119 mm. The candidate passes all 30 tread samples within 1 mm. The 100 controls retain their old support, including the lower path and ramp. The draped path still rounds the foot at station 0.10 by about 41 mm. The X3 ground vertex positions were identical in both builds. No walkable boundary changed.

## What remains inferred

[IMG_3202](../../../public/photos-ref/IMG_3202.jpg) shows continuous paving at the crossing. It cannot fix the position of either drop. The survey supports rises of about 0.45 and 0.42 m. It cannot establish the number or side of the steps. Base retains the inferred lower flight. Afterlight still omits it. No change to placement, access rights, coverage or finish grade.

Keep [picasso-west-path-drops](../../../data/photo_requests.json) open. At each drop, photograph the entire flight in both directions with a scale, the retaining face, hedge, patio gate and joins to the path. Include a side view linking the wall to the parking bays. Locate the lower drop independently before adding steps there. See [the original audit](../../coverage/areas/picasso/README.md) and [#662](https://github.com/daveyboyc/villacana-venture/issues/662).
