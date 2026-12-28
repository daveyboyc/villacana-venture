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
node docs/coverage/areas/north-pool/audit.cjs
~~~

Review the resulting images, actual camera positions and path samples before replacing any evidence. No scene, calibration, exclusion, test threshold or approval was changed.
