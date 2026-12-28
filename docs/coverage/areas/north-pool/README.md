# North pool · Z10 · #564

[H17 east lawn](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H17&t=midday&q=balanced&v=4c5d650) · [H8 west deck](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H8&t=golden&q=performance&v=4c5d650) · [H10 Elena gate](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H10&t=midday&q=performance&v=4c5d650) · [Base](https://daveyboyc.github.io/villacana-venture/base?view=map&photo=IMG_2205)

**The east shower is missing in Afterlight.** The mapped shower foot falls inside the rendered pump. Moving it by eye risks blocking a narrow deck. The public access and Elena finish verdicts remain open.

## Production baseline

Read-only audit at main `4c5d650c6a55cf1f94bd3251865eaea4d2947696`. [#451](https://github.com/daveyboyc/villacana-venture/issues/451) tracks [#593](https://github.com/daveyboyc/villacana-venture/pull/593), which brought pilot `b627f41` into the connected walkthrough. Keep [the integration evidence](../../../reviews/afterlight-north-integration/README.md) and the existing wave motion, mosaic and coping, submerged ladder treads, private and public planting, turf, paving, gate and footstep variations. The water itself is protected. Keep glass, fences and proxy obstacles out under #451 even though the glass is visible in the photographs. The earlier review leaves physical-phone thermal performance, stair striping, soft turf and waterline shimmer open.

## Coverage and discrepancies

[Inventory](inventory.json) includes the local ground plan, frontage groups, canopies, terraces, Elena gateway and neighbouring object anchors in the box −195 < x < −154, 8 < z < 31. The box provides context only. Keep cross-boundary IDs under their shared owner for #568. Retain the original source estimates and confidence overrides. [All 32 source files](photos.md) were decoded at full resolution. Camera suggestions remain unverified. The comparisons below concern specific features and give no placement approval.

| Local evidence | Afterlight finding and remaining check |
|---|---|
| [IMG_2205](../../../../public/photos-ref/IMG_2205.jpg) shows a white louvred pump beside a separate metal shower and a pair across the water. | [Pool construction](../../../../src/pilot/scene/pool.ts) instantiates `np-shower-north-w` and `np-shower-north-e` only. `np-shower-east` at (−171.17, 19.19) is 0.4245 m from `o4` at (−171.28, 19.60). Inverting the pump's 40.1° rotation gives local (0.348, −0.243) m, inside the core spanning ±0.55 by −0.45 to +0.402 m. The lid extends further. |
| [IMG_3169](../../../../public/photos-ref/IMG_3169.jpg) shows the drain border around the hatch, curved path, bin under the yucca, bollard, hedge and iron gate. | Preserve `np-east-deck-hatch`, separate covers, planted screen and the paving join. A visible gate or gap in a hedge gives no right to enter the garden. Confirm the ground seam from both sides. |
| [IMG_2204](../../../../public/photos-ref/IMG_2204.jpg) and IMG_2205 show water steps, handrails, ladders and rings. | [Basin plan](../../../../src/pilot/scene/poolPlan.ts) has one submerged stair, two ladders and three lifering anchors. Keep rim clearance, ladder contacts and the 0.38 m water margin. The high photo cannot settle deck toe heights. |
| North wall openings, western gallery, hedge and terrace edges | Preserve the timber gallery in [architecture](../../../../src/pilot/scene/architecture.ts) and the [patio geometry](../../../../src/pilot/scene/northPatios.ts). Distinguish the private 1.0 m west terrace and six steps from the lower 0.40 m north row and 0.45 m gateway floor. Those are model rises. Keep private grounds in visual coverage. |
| Public interfaces | #567 owns Elena outside the garden gate. #557 owns the Isabel continuation. Coordinate the east view with #561 and the parking approach with #558. Keep Miguel and Cervantes returns with #560. The pool audit cannot grant access through homes or classify unresolved side lanes by appearance. |

## Proposed repair for #568

Measure the east shower and pump together. Obtain a lateral deck view showing both feet and the edge, compare against IMG_2204 and IMG_2205, and resolve the anchor conflict before installing the fixture. Check the corrected clearance in both directions including crouched approaches, water exclusion, pump collision and lifering contacts. Preserve the two northern shower heads. Request additional views if the bases remain hidden.

## Reproduce

Start Vite on 127.0.0.1 port 4564. Use the [combined report instructions](../../report/README.md) with `--area north-pool`. Record any invalid inputs. Run the following commands from the root of the same checkout.

~~~bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
export NORTH_OUTPUT="$(mktemp -d)"
python3 docs/coverage/areas/north-pool/inventory.py "$NORTH_OUTPUT"
node docs/coverage/areas/north-pool/audit.cjs --preflight
node docs/coverage/areas/north-pool/audit.cjs
~~~

Review the resulting images, actual camera positions and path samples before replacing any evidence. No scene, calibration, exclusion, test threshold or approval was changed.

## Combined report and travel

The original capture on `39e6ade3` failed dependency checks after #593. [The #594 refresh](../../../reviews/coverage-594/README.md) restored valid Base, walk and camera inputs. The [updated inventory](inventory.json) uses a valid D run at `406c8a5c` on production `5ee89cff` with the 16,804-component Base capture. It has 1,551 open findings, no exclusions and zero of 120 features signed off. The report contains 2,019 rows, including 88 authored records, 120 features, 1,810 components and one destination. Access for `walk:pool-surround:north` remains unknown. There are no D edge rows for this area. This is a limitation of the catalogue. None of these counts qualifies as an approved coverage fraction.

[Travel samples](traces.json) use the actual `Player` and `buildWorld` in Chromium with performance quality. The preflight runs those modules directly, separate from the rendered page. The player starts each circuit once, walks to each target within 0.11 m, then retraces the route without teleporting. Samples give x, z, ground in metres.

- The deck and lawn circuit from H8 completed all 26 legs including return. The straight southern line from (−173, 25.5) to (−180, 25.5) stalled near (−174.75, 25.5). The reverse also stopped. The successful path bends via (−174, 26.1) and (−177.55, 25.41). Do not clear the obstruction based on the straight line alone.
- The approach from H6 through H10 to the lawn, west deck, north side and back completed all 32 nonzero legs. The water control towards (−176.66, 20.09) stopped at (−182.47, 24.16) and allowed retreat. The four boundary rays stopped and returned. These rays test constrained movement and do not assign private status.
- Object lookup in the live scene graph found `np-shower-north-e` and `np-shower-north-w`. The east ID was absent, consistent with the explicit filter in the renderer.

## Browser views

[Camera manifest](views.json) · [H8 west deck](captures/H8-layout.jpg) · [H17 east lawn](captures/H17-layout.jpg) · [H10 Elena opening](captures/H10-layout.jpg)

Fresh Base Layout at 640 × 360 in Chromium shows the curved basin, both ladder positions, the west stair rising behind the pool and the path through the gateway. H8 faces the indent in the deck on the pump side. Layout suppresses detail, so absence of equipment here cannot demonstrate a missing fitting. Base uses a different vertical datum. Compare x, z, heading and pitch before interpreting a height.

The [production H8](../../../reviews/afterlight-north-integration/after-H8.jpg), [H17](../../../reviews/afterlight-north-integration/after-H17.jpg) and [gate](../../../reviews/afterlight-north-integration/final-H10.jpg) are prior integration references only. Keep those separate from the fresh audit captures.

On desktop the actual `/afterlight?cam=H8&q=performance&t=midday` page reproduced the 18 individual segment checks with identical samples to the preflight. No browser errors were observed through those traces. The circuit checks above run in preflight only. The input vectors drive the player directly. They do not verify touch gestures. Append `--routes` to the last command to isolate page travel from the separate image pass.

[H8 Details](captures/H8-details.jpg) shows the isolated shower rising over the pump in projection. [H17 Details](captures/H17-details.jpg) shows the two northern posts and the tiled western stair. [H10 Details](captures/H10-details.jpg) shows the garden bollard through the gateway. [H8 Inspect lighting](captures/H8-lighting.jpg) preserves the same sightline. The independent check caught the repeated end of the gate route. The probe now rejects duplicate consecutive targets and the rerun counts only nonzero journeys.

[Independent evidence](independent/README.md) includes original digests, ray hits on the pump and two northern showers, H17 desktop and emulated touch, and the recheck of the corrected circuit lengths on `26ac8376`. The independent reviewer confirmed the scoped shower finding. The combined report and the overall area still await verification.

[Emulated touch at H17](captures/H17-touch.jpg) used Chromium landscape at 384 × 234, midday Performance. Touch events on the visible thumbstick moved the camera 0.98 m towards the water and back to within 0.05 m of the starting point. All three recorded positions were walkable, and the water centre remained blocked. The same 18 player segment probes in this touch context returned identical samples to the desktop and preflight checks. Only the H17 thumbstick round trip used touch events. This does not measure physical phone performance.

For a new Afterlight-only pass on unchanged Base, copy the existing `views.json`, `traces.json` and `captures/` into a fresh output directory, then run the last command with `--afterlight`. This preserves the Base captures while refreshing Afterlight on touch and desktop sequentially.

### Matched Afterlight comparison

Fresh 640 × 360 Performance renders from the unchanged scene. The Base and Afterlight captures below share horizontal position, heading, pitch and 62° field of view. The renderers use different floor datums. Each actual eye position is recorded separately in the manifest.

| Base Details | Afterlight at midday | Observed from these poses |
|---|---|---|
| [H8](captures/H8-details.jpg) | [West deck](captures/H8-midday.jpg) | The swan neck visible above the east pump in Base is absent in Afterlight. The ladder and mounted ring remain separate. Compare with IMG_2205. |
| [H17](captures/H17-details.jpg) | [East lawn](captures/H17-midday.jpg) | The two north showers remain on the right. The western stair, handrails, white border and hedge remain visible across the water. |
| [H10](captures/H10-details.jpg) | [Elena gate](captures/H10-midday.jpg) | The path continues through the opening in both. Retain Afterlight's gate frame, sign, planted bed and the bollard beside the path. |

[NP4](captures/NP4-midday.jpg) looks from the apron towards the private tiled stair, gallery, gate and hedge. [NP7](captures/NP7-midday.jpg) looks towards the gateway and planted fork in IMG_3169. The bin, multi-trunk yucca, low wall and bollard are individually visible. The photo has a fuller clump and an irregular fan of trunks. The screenshot projection alone cannot prove their exact offsets.

The six midday controls show the finish target. Compare the [tunnel](captures/H1-midday.jpg), [door recesses](captures/H9-midday.jpg), [entrance steps](captures/H2-midday.jpg), [junction](captures/H12-midday.jpg), [Cervantes steps](captures/H11-midday.jpg) and [north lane](captures/H6-midday.jpg). All use a fixed 62° field of view for this comparison. The source photos and some authored presets have different lenses.

At golden hour compare the [deck](captures/H8-golden.jpg), [lawn](captures/H17-golden.jpg) and [gateway](captures/H10-golden.jpg). The missing east post remains apparent at H8. The west front is darker from the lawn, and the gateway remains open to view. These lighting checks describe this capture tier.

The sequential run completed with zero page or HTTP errors. All 22 builder images decoded and matched their hashes. Desktop poses matched the requested horizontal coordinates to 2 cm and heading and pitch to 0.2°. The emulated thumbstick movement is recorded separately. The inventory refresh changes no geometry. The original review predates the refreshed inputs.

[Final independent review](independent/renewed/README.md)
