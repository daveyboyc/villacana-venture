# Elena–Miguel lawn and ramp · #415

This is the first south lawn on the Elena branch beside the three Cervantes steps. The mapped foot is (−154.127, 58.085). The comparison uses pilot renders only.

| Before | Revised |
| --- | --- |
| ![Overlapping returns and two grates](beforeclose.jpg) | ![Swept rim and one channel](fixedclose.jpg) |
| ![Elena approach](beforelane.jpg) | ![Level edging along the lane](fixedlane.jpg) |

[Looking uphill](fixedramp.jpg) · [Looking back](fixedreturn.jpg)

## Reference checks

- IMG_2262, IMG_2263 and IMG_2342 show a continuous whitewashed turn and a low edge down the garden path. The original independent blocks overlapped at unequal heights. The revised sweep follows the lawn trace in frontage_divisions.json, with a rolled top and one bend. Only the ramp-facing part rises.
- IMG_2286, IMG_2328 and IMG_2355 show one slotted grate below the steps, two inspection covers, a narrow aggregate margin and paler joints. The grate is shaded on the ground. The ramp shoulder fills the gap to the lawn. The approach grid ends under the grate.
- IMG_2201 and IMG_2263 show three columns along Elena. Keep their spacing and blend the new mottled clay finish into the existing material. The generic mound at the entrance conflicted with the traced planter. Its random draws are preserved to avoid moving other gardens.

The 26 mm crown roll, width of mortar, tile colours, wear and drain dimensions are visual estimates. The map, reference data, route and collision levels are unchanged. A physical iPhone comparison remains useful for judging aliasing.

## Reproduce

Use midday, performance quality, HUD off and a 520 × 690 viewport from H3. Pass the following values to window.__pilot.player.teleport in x, z, yaw, pitch order.

| View | x | z | yaw | pitch |
| --- | ---: | ---: | ---: | ---: |
| Close | -152.32 | 58.66 | 249 | -54 |
| Lane | -154 | 57.35 | 149 | -23 |
| Return | -152.3 | 60.4 | 318 | -43 |
| Ramp | -152.8 | 57.4 | 239 | -25 |

Look for a single crown, no wedge at the garden door, no exposed turf on the ramp shoulder and no clipped strip of tile between the paving and drain. Existing pilot views H11 and H14 cover the approaches.
