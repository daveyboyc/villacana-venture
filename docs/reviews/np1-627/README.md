# North Pool · two ways up to the patio

[Main approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=NP6&pose=-162.35,22.56,205.85,-18&q=performance&t=midday&autostart=1) · [West approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=NP6&pose=-171.4514,27.2117,147.42,-38&q=performance&t=midday&autostart=1) · [Lane gate](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H10&q=performance&t=midday&autostart=1) · [Issue and production record](https://github.com/daveyboyc/villacana-venture/issues/627)

**Both openings lead to a raised house patio in Afterlight. Public access remains unconfirmed at each one.** The separate iron gate is on Calle Elena. Seeing that gate open tells us nothing about who may use the patio. Keep the current movement rules and the existing route around the pool. Do not count either stair as a new public connection.

![Plan of the openings and garden boundary](photos/openings.png)

## What we can identify

| Opening | Evidence | Still unknown |
| --- | --- | --- |
| Main steps, beside the curved planter | [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) shows three white risers with stone treads. The red sill is farther back at the house. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) locates the yucca and hedge but hides the steps. | Width, precise level and who may climb the flight. The model width is 1.141 m. The earlier visual estimate was 0.7–1.0 m. |
| West steps, beneath the louvred doors | [IMG_3167](../../../public/photos-ref/IMG_3167.jpg) shows a second break in the hedge, step edges and furniture. [IMG_2207](../../../public/photos-ref/IMG_2207.jpg) shows paving behind the hedge. | Count and depth of the treads, the end wall, the dark loop near the chairs and who may use the opening. Keep [the west discrepancy](../../../data/confidence.json) open under `gap:gateway-patio-second-steps`. |
| Iron gate on the tiled lane | [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) shows two open leaves and a notice. IMG_3170 shows one leaf across part of the lane. The brown lawn door is separate again. | Wording and scope of the notice. No readable text in the original links it to either stair. |

[Full photo comparison and plan key](photos/README.md) · [Earlier hand fit](../elena-north-pool-patio/README.md) · [Whole-area controls](../../coverage/areas/north-pool/README.md). The four original shots were matched by the Drive IDs in the repository manifest. Filenames alone returned unrelated images. Their camera pins cannot fix the landing geometry. Preserve the estimated placement and the inferred west bed.

## What to photograph

The [field list](../../../data/photo_requests.json) separates the two vantage points.

1. **Pool path** · `north-pool-gateway-patio-reverse`. Frame each flight from paving to landing, both cheeks, any barrier and signs. Shift sideways to separate the dark loop from the furniture. Have an authorised occupant photograph back down each stair. Reuse `north-pool-gateway-patio-west` for the scale, wall end and door sill.
2. **Calle Elena** · `north-pool-elena-gate-notice`. Include both gate leaves, jambs and sill, then take a readable close-up of the notice. Repeat from the pool path with the planter in view. Leave the gate as found.

Confirm the rules for each opening separately with management. [#627](https://github.com/daveyboyc/villacana-venture/issues/627) stays open. Any change to access follows [#569](https://github.com/daveyboyc/villacana-venture/issues/569), fresh evidence and independent review with [#451](https://github.com/daveyboyc/villacana-venture/issues/451) and [#543](https://github.com/daveyboyc/villacana-venture/issues/543).

## Independent movement check

[Photographic verdict and traces](independent/README.md) · [Keyboard](independent/keys.json) · [Emulated touch](independent/touch.json) · [Surface contacts](independent/surfaces.json)

| Main flight | West flight |
| --- | --- |
| ![Main steps, with the curved planter and rounded pier](independent/base-east-midday.jpg) | ![Western break in the clipped hedge](independent/base-west-midday.jpg) |
| [Back towards the lawn](independent/base-east-return-golden.jpg) | [Back towards the pool](independent/base-west-return-golden.jpg) |

Both full routes climbed through 0, 0.15, 0.30 and 0.45 m and returned in reverse order on keyboard and emulated touch. The independent traces reached within 0.09 m of the starts. All 18 samples on the treads and landings matched the walking height. The six approach samples hit the paving 12 mm above walking grade. One additional short touch return recorded duplicate frames and ended early. The separate full NP6 trace recorded distinct frames in both directions.

The lane gate was passable both ways at grade. The east sill reached 0.60 m. Neither house could be entered. The walls and water blocked the tests. The lawn door could not be reached from the tested path, so the leaf itself remains untested. The rendered leaves stand wider than in IMG_3170, the foreground planting differs and the west landing looks clearer than in IMG_3167. No height, placement, access or Elena finish approval.

## How to reproduce the survey

From the main approach, follow the steps just to the left of the rounded pier. From the west approach, centre the opening between the two hedges. Back down each flight without resetting. These are model checks only. A straight line from NP6 to (−164, 25) meets the pier. The line toward (−164.0694, 26.1912) enters the stair. A single blocked point would miss the usable line.

The [shared terrace](../../../data/raised_terraces.json) sets the floor 0.45 m above the path. The [level survey](../../../data/levels_survey.json) gives a 0.35–0.55 m interval. [NP1](../../../src/pilot/areas/NP1/plan.ts) uses the main opening on edge 0 and the inset steps on edge 20. The latter start 0.60 m out from the edge. [World collision](../../../src/pilot/scene/world.ts) consults `patioWalk` before the general lane and deck checks. A standing point on a step has positive ground height and can still be walkable.

Run Vite on port 4627 and use [the probe](../../../scripts/check_np1_627.cjs) in another shell.

```sh
npm run dev -- --port 4627 --strictPort
# Second shell
PILOT_BASE=http://127.0.0.1:4627 node scripts/check_np1_627.cjs /tmp/np1-627
```

The probe uses keyboard and emulated stick events, starts each pair at its own control point and returns without a reset. It omits intermediate GPU draws during input sampling by default. Set `DRAW_EVERY_FRAME=1` to render them. Screenshots use normal rendering. This cannot measure phone performance.

## Base views

[Camera positions, lens and image hashes](base/views.json) · 640 × 360, 62° vertical field of view, following the [North Pool comparison harness](../../coverage/areas/north-pool/audit.cjs). The positions below are model X and Z in metres. Base follows a different height datum. Compare the shape of the cheeks, the tread edges and the breaks in the hedge, not the raw camera Y between apps.

| Sightline | Layout | Details | Inspect lighting |
| --- | --- | --- | --- |
| Main from NP6 · −162.35, 22.56 | [Steps and curved corner](base/captures/main-layout.jpg) | [Hedge and paving](base/captures/main-details.jpg) | [House front](base/captures/main-lighting.jpg) |
| Main reverse · −164.48, 27.04 | [Return](base/captures/main-return-layout.jpg) | [Landing](base/captures/main-return-details.jpg) | [Lawn](base/captures/main-return-lighting.jpg) |
| West · −172.16, 26.10 | [Inset treads](base/captures/west-layout.jpg) | [Hedge gap](base/captures/west-details.jpg) | [Louvred door](base/captures/west-lighting.jpg) |
| West reverse · −170.10, 29.33 | [Pool sightline](base/captures/west-return-layout.jpg) | [Ladders and lawn](base/captures/west-return-details.jpg) | [Pool edge](base/captures/west-return-lighting.jpg) |
| Lane · −161, 25.4 | [Tiled threshold](base/captures/lane-layout.jpg) | [Arch](base/captures/lane-details.jpg) | [Lane](base/captures/lane-lighting.jpg) |

Both openings appear in Base. The reverse views show the hedge ends and the path beyond the landing. The hedge hides the lower treads from above. Base's lane view does not resolve the folds of the two iron leaves. These are visual checks in Inspect, with no claims about movement in legacy Walk.
