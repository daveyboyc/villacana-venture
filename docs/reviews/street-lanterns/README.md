# Street lights · #549 / #764

## Before · b746d658

The best starting asset is [Base’s five-part post](../../../src/lantern-post.ts). Compare the [earlier detail sheet](../lantern-post-asset/asset-sheet.jpg) with [IMG_2552](../../../public/photos-ref/IMG_2552.jpg) (whole post, camera, narrow sleeve), [2336](../../../public/photos-ref/IMG_2336.jpg) (four-sided taper, translucent panes, pale lamp and weathered cap), [2597](../../../public/photos-ref/IMG_2597.jpg) (Jorge plinth and shaft) and [2503](../../../public/photos-ref/IMG_2503.jpg) (plate and bolts). On 2552 the foot to cap is about 690 pixels, sleeve about 110, glazing about 60. Perspective affects those ratios. These photographs establish appearance. They do not survey individual locations.

Coordinates below are metres in Base X,Z except where identified as source stations. Heights, edge offsets and repeated intervals remain estimates. Unless otherwise stated, IDs and coordinates refer to the JSON files under data/. An indexed list counts from zero.

| Source and position | Afterlight on main | Evidence and uncertainty |
|---|---|---|
| elena_junction_details.lamp at s 1.5, o −1.12 in elena_south_beds (−151.93,58.50) | B0 south.ts has a detailed custom cast pedestal, four panes and finial, solid glass and no cradle | IMG_2196, 2330, 2358, 2367. Keep the hedge-bed support and local height. |
| objects → calle-elena-12 (−152.5,59.3) | No separate mesh. Same junction, side and IMG_2196 as above. Likely legacy observation within 1 m of the bed post | IMG_2252, 2196, 2220. Treat as one until a reverse photograph shows two feet together. |
| W1 detail.ts s 9.58, o −1.88 on the pad | Tapered rod, oversized foot, box lamp. Pilot only | IMG_3086, 2471. Keep the pad. |
| cervantes_east_details.furtherNorthLawn.lantern s 97.2, o −1.15 | E1 eight-sided ceramic head, pole plus head exceeds Base height | IMG_2446 |
| cervantes_east_details.junctionLantern (−78.3,10.3) | X3 hexagonal head, duplicate mounting details in architecture and planting | IMG_3202, 2444. Retain the white support. |
| picasso_entrance_details.lantern (−117.27,−60.24) | X3 same six-sided substitute | IMG_3131. Position beside the entrance is estimated. |
| eva_lane.runs[1].lamps[0] s 1.8, c −2.4 | W2 uses −1.76, box head, stepped cap and steel block | IMG_2551, 2552. Base camera is in eva_west_frontages. |
| eva_walled_lawn.evaLawn.lamp (−102.556,74.225) | E2 box at local (−3.4,−1.9) = (−104.35,74.64), about 1.85 m west of Base | IMG_2336, 2503. One lawn post only. |
| E2 index.ts (15.7,1.02), (32.95,1.04), (1.4,60) in the Eva frame | Three existing square heads, no separate Base point records | IMG_2727, 2732 support lamps near the benches. Teodoro is inferred. Request a continuous view to the Jorge plaque showing all bases and bench ends. |
| jorge_lane.lamp (−25.25,127.1), west.lamp (7, hedge 1.6), lamps.along (95, hedge 1.45), guillermoWest.lamps (134.2,11.9) and (134.2,21.6) | J2 already carries all five Base kits via addJorgeLane. Browser confirmed five groups including both adjusted Guillermo feet. Preserve the west CCTV. | IMG_2597, 2280, 2697, 2234, 2773, 2774. Estimated. |
| dali_street.lanterns.points[0..4] (−226.99,5.43), (−219.57,20.51), (−209.69,37.95), (−201.97,54.21), (−194.25,70.48) | Absent | IMG_2269, 2270. Disputed spacing. |
| [5..7] (−186.42,86.57), (−178.4,102.68), (−173.2,113.1) | D2 repeats these numbers but moves posts from r ≈ 5.4 to 6.78 beyond its kerb. Box heads. | IMG_2276, 2278. The bay and verge disagree with Base. |
| [8..11] (−164.08,135.77), (−155.1,151.41), (−145.91,167.26), (−137.78,183.32) | Absent | IMG_2279, 2280. Request overlapping views of the feet relative to bay ends and house paths. All 12 records retained despite prose saying ten. Context only beyond the walking limit. |

### Different fittings

* P2 reads paseo_details.features, paseo-white-lamp-1 through -4, with the existing clearance guard. Flat white heads, no traditional cage (IMG_2350, 2352, 2354). Base also has a separate modern seawardEnd.seawardLamp at (−121.4,235.1) in dali_car_park_details, absent in P2. See IMG_2281.
* X3 retains the directory solar post (IMG_3184, 3097) and the outreach light at (−18.6,36.2) (IMG_3105). W2's two low lights and the five Dalí lawnBollards (missing in D2) are bollards. None calls for a traditional head.
* North Elena entrance belongs to #740. B0 corner, passage and generated facade lights, W1 brackets, E2 wall fittings, X3 bin yard, five Juan Gris wall lanterns, two Dalí gateway lights, Gregorio wall lights, Picasso pier lights, Silvia passage pendants and NP1/NP2, MP1/MP2 and L3 facade and hanging fixtures are separate mountings. No additional standing street lantern found in those areas, S1 or B3. No change to access, wall lights or district grade.

## Candidate

All 27 traditional posts use the same five pieces. One kit builds 1,804 triangles per post,
with five instanced draws per batch (six local to Elena, twelve Dalí, four Eva, five Jorge).
These are geometry costs before culling, shadows and postprocessing. The portrait frame is an emulation.
There is no night preset. The lamp has a faint emission, with no per-post lights.
A narrower foot sleeve, seated pale tube, translucent outer panes, simplified cradle,
scalloped shadow under the eaves and weathered vent cap follow the four reference photographs.
See [adding a station](../../LANTERN_POST.md#adding-a-station) and the [inventory](../../../data/street_lanterns.ts).

* D2 keeps the longitudinal Base stations. The first candidate at ce308da5 put three feet on asphalt inside active stalls.
  Independent review caught the conflict with [IMG_2269](../../../public/photos-ref/IMG_2269.jpg).
  Indices 5–7 keep their original Afterlight turf pads at r 6.78 m, beyond the 6.58 m kerb. The other nine keep Base X,Z.
  A downward ray alone would accept asphalt, so the test also checks all stations and kerb clearance.
* Eva west keeps the camera at its Base offset. The Eva lawn foot meets the planted return.
  Two Guillermo plates previously buried by about 27–29 cm sit on the rendered J2 lawn.
  No road, collision shape, grade or access changed. The four existing flat coastal lamps keep their type.
  The fifth uses the seaward Base fixture and its clearance guard.
* Placement is estimated, including the lateral D2 mounts. Teodoro is inferred. Keep the photo requests above open.
  The generic Elena record is treated as an alias. North Elena entrance remains outside this rollout (#740).
* For a diagnostic comparison, add `&inheritance=off` to remove the new batches and seaward light.
  This preserves the original J2 groups and the four paseo lights. Use the baseline commit to see the retired stand-ins.

## Eye-level comparisons

Before at `b746d658`, after at `16e665c2`. The [capture script](../../../scripts/street_lantern_views.cjs)
recorded identical [camera metadata](poses.json) in both runs. Each starts on a walkable surface.
Frames use a fixed five-second clock and reset exposure. The live player adapts exposure and field of view to the device.
The draft preview shows unfinished work. Permanent links target the same cameras on production, which changes only after release.

| View | Before | After |
|---|---|---|
| Eva west and camera · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-162.558,117.754,270,2&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-162.558,117.754,270,2&t=midday&q=performance&autostart=1) | ![Eva west and camera before](before/west.jpg) | ![Eva west and camera after](after/west.jpg) |
| Cervantes east · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-115.163,34.861,45,3&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-115.163,34.861,45,3&t=midday&q=performance&autostart=1) | ![Cervantes east before](before/cervantes.jpg) | ![Cervantes east after](after/cervantes.jpg) |
| Dalí bay · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-191.5,88.486,67,2&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-191.5,88.486,67,2&t=midday&q=performance&autostart=1) | ![Dalí bay before](before/dali.jpg) | ![Dalí bay after](after/dali.jpg) |
| Dalí along the lane · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-190.067,79.506,36,6&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-190.067,79.506,36,6&t=midday&q=performance&autostart=1) | ![Dalí along the lane before](before/lane.jpg) | ![Dalí along the lane after](after/lane.jpg) |
| South Elena · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-149.472,65.071,340,2&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-149.472,65.071,340,2&t=midday&q=performance&autostart=1) | ![South Elena before](before/elena.jpg) | ![South Elena after](after/elena.jpg) |
| Picasso entrance · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=H1&pose=-115.75,-62,220,12&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-115.75,-62,220,12&t=midday&q=performance&autostart=1) | ![Picasso entrance before](before/picasso.jpg) | ![Picasso entrance after](after/picasso.jpg) |
| Eva lawn · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=E2&pose=-105.636,77.594,44,2&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&pose=-105.636,77.594,44,2&t=midday&q=performance&autostart=1) | ![Eva lawn before](before/eva.jpg) | ![Eva lawn after](after/eva.jpg) |
| Jorge plinth · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=J2&pose=-27.639,129.871,41,5&t=midday&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2&pose=-27.639,129.871,41,5&t=midday&q=performance&autostart=1) | ![Jorge plinth before](before/jorge.jpg) | ![Jorge plinth after](after/jorge.jpg) |
| Eva bench · portrait · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=E2D&pose=-90.538,68.745,74,3&t=golden&q=performance&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2D&pose=-90.538,68.745,74,3&t=golden&q=performance&autostart=1) | ![Eva bench · portrait before](before/phone.jpg) | ![Eva bench · portrait after](after/phone.jpg) |
| Eva lawn · reverse · [preview](https://daveyboyc.github.io/villacana-venture/pr-764/afterlight?cam=E2&pose=-100.46,74.56,279,22&t=golden&q=balanced&autostart=1) · [permanent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&pose=-100.46,74.56,279,22&t=golden&q=balanced&autostart=1) | ![Eva lawn · reverse before](before/reverse.jpg) | ![Eva lawn · reverse after](after/reverse.jpg) |

## Builder report · #549 / [draft #764](https://github.com/daveyboyc/villacana-venture/pull/764)

**TLDR** · Afterlight now shows the shared lantern at 27 traditional stations, including nine missing on Dalí, and inherits the separate flat-headed seaward lamp. This is a draft under review.

**Evidence** · [Independent review](independent/REVIEW.md) and [support measurements](support.json) cover the D2 correction and the linked regional inventory. Run `python3 docs/reviews/street-lanterns/independent/verify.py` to replay the measurements. The paired west Eva and Jorge images preserve both local CCTV fittings. IMG_2552 and IMG_2280 show lower clamp positions. The attachment heights remain estimated. The IMG_3202 access hatch is missing. No new placement measurements or access changes.

At ce308da5 the independent Eva approach fell from 440 to 418 main-camera calls. The bench went from 99 to 102 and Jorge went from 184 to 183, with 3,532 more triangles at Jorge from submitting the batch. [Frame counts](independent/validation.txt) exclude shadows and postprocessing. Phone emulation does not establish physical phone performance. The separate D2 verifier rendered the three corrected stations at 16e665c2, reproduced the failed bay case and walked the 38 m stretch out and back. The full H1 verifier timed out. The builder's H1 comparisons above include the adjoining scene.

At 51eb9f7c, after integrating #740 unchanged, build, placement, the regional inventory, GitHub geometry, all eight GitHub walks and validation passed. The local geometry run found no new or worse issues, with six known source check failures. Local `npm run test:afterlight` passed six and timed out at startup for middle-pool and joins. Local Layout also needed extra startup time. See the PR checkpoint for the final retry and protected review outcome. No production replay or physical mobile certification.

**Next** · The coordinator owns shared log integration under the Wave 2 workflow. Check the PR's final protected packet and look for the requested reverse views before promoting placement confidence. No district grade change. Keep #549 and the wider inventory open.

**Possible lesson** · The first contact-only probe passed on asphalt inside three painted stalls. Keeping the failed render and testing the plate against the kerb as well as the ground makes the old case fail and all three corrected mounts pass.
