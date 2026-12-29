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

## Browser replay

Chromium on f13bcfdd used [keyboard](keys.json) at 900 × 540 and [emulated touch](touch.json) at 390 × 844. The first frame used Performance at 240 × 144. After loading X3A, the input test suspended drawing during movement to isolate controls on the software renderer. It kept the real input handlers, player, collision and ground updates. The visual review used separate rendered views. No physical phone timing was measured.

Each start records X, Z, heading and pitch in degrees. Each subsequent array records X, Z, floor height, distance projected onto the outward direction and walkability. Each trial used one start, then W and S or the on-screen stick, reversing without a reset. Release samples precede any residual drift.

| Route | Keyboard out / return (m) | Touch out / return (m) |
| --- | ---: | ---: |
| Upper steps | 3.278 / 0.143 | 3.235 / 0.074 |
| Ramp | 3.245 / 0.080 | 3.232 / 0.111 |
| Lower control | 3.736 / 0.158 | 3.675 / 0.064 |
| Patio stop | 0.858 / 0.082 | 0.860 / −0.042 |

All endpoints remained walkable. Both upper approaches rose from +0.17 to +0.62 m and the lower control from −0.32 to +0.10 m. The patio stopped both attempts before 1.4 m. Both browser sessions reported zero page errors.

## Independent comparison

[Original crossing photo](../../../public/photos-ref/IMG_3202.jpg) · [Camera records](independent/cameras.json) · [Browser ray and player traces](independent/mesh.jsonl)

| Midday · Performance | Before | After |
| --- | --- | --- |
| From the foot | ![Uphill before](independent/before-up.jpg) | ![Uphill after](independent/after-up.jpg) |
| From the landing | ![Downhill before](independent/before-down.jpg) | ![Downhill after](independent/after-down.jpg) |
| Low approach | [Before](independent/before-low.jpg) | [After](independent/after-low.jpg) |
| Lower approach | [Before](independent/before-cross.jpg) | [After](independent/after-cross.jpg) |
| Lower reverse | [Before](independent/before-back.jpg) | [After](independent/after-back.jpg) |

The stationary views show the same three nosings, smooth strip and patio gate. The support change is visible in the floor trace while walking. The dark line near the upper landing remains visible in both downhill views. The lower reverse still shows a possible gap near the lamp wall.

[Independent verdict](independent/README.md) · [Base Layout](independent/base-upper-layout.jpg) · [Production checkpoint](https://github.com/daveyboyc/villacana-venture/issues/662)

| Additional controls | Before | After |
| --- | --- | --- |
| Crossing corner | [Midday](independent/before-corner.jpg) | [Midday](independent/after-corner.jpg) |
| Golden · Balanced | [Up](independent/before-sun-up.jpg) · [Down](independent/before-sun-down.jpg) | [Up](independent/sun-up.jpg) · [Down](independent/sun-down.jpg) |
| Golden · portrait Performance | [Up](independent/before-phone-up.jpg) · [Down](independent/before-phone-down.jpg) | [Up](independent/phone-up.jpg) · [Down](independent/phone-down.jpg) |
