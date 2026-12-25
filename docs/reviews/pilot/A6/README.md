# #404 · Pool decks · Package water and garden fittings

Worker night_b3 on pilot/issue-404, starting at 777babcac7bccbf4756c5fce47491ba7d27d81bf. Reuse only. No new resort placement, survey approval, ground, route or level change.

## Contract for #394 and #395

* Pass open x/z polygons in metres to [poolPlan](../../../../src/pilot/scene/poolPlan.ts). The deck is the outer apron, including water. Use simple rings without repeated vertices. The constructor normalises water winding. Keep the plan immutable after construction.
* Use the same plan for paintPool under a world-to-tile transform, buildPools for coping, mosaic, water and batched metalwork, and wet for collision. The ground mask reserves green for deck, red for water and blue for the lip shadow. The existing two atlas slots are still for north and middle only. Allocate a new tile and connect the local ground shader, ground query and obstacles when adding a new area. Do not draw overlapping decks.
* Deck y = 0 and water y = −0.16 m in this kit. Depths control optical absorption under the surface. Steps use three shader treads with matching stainless handrails. The straight option uses a unit forward vector and the curved option uses the middle pool's fixed northeast sector around the supplied bend. Other orientations, deck datums or tread profiles need separate evidence and adaptation. Shower heads face west. Ladders take two anchor points and a submerged midpoint. Ring hangers face the basin centre.
* There are no perimeter obstacles. Only individual fixtures and the separate north pump cabinet contribute solid footprints. As before, the player keeps 0.38 m centre clearance from water. Resolve passage and lawn levels in #394 and the shared main and toddler apron and IMG_2777 steps in #395. The circular test basin is synthetic and has no runtime placement.

## Evidence and limits

The [skeleton](../../../../public/map/skeleton.json) is authoritative for both water and deck rings. The north and middle camera inventory in public/photo-loop.json lists solved IMG_2204–06 from a single upper station and ELENA-ROOF-2026-11-17 respectively. The ground views do not establish depth. IMG_2204 shows the north outline and fixture arrangement. IMG_2195 shows the pale middle apron, curved treads and steel fittings. IMG_2193 shows the eastern approach. Omit photographed perimeter barriers by design. Compare the same rings in Inspect at /slice.html?pool=north&view=overview&inspect=-176,20,22,65,0&export=model&details=0 and middle at -128,92,22,65,0 with details=0 and 1.

#125 retains the squared north tongue discrepancy east of the steps. #126 retains the middle shower position uncertainty (approximately 1 m). Obtain a ground view from the east lawn facing west with shower feet, coping and nearest ladder visible together before refining them. Existing drain and cover anchors were retained. The kit does not resolve occluded fittings, physical depth or frontage detail.

## Reproduction

Run Vite and set PILOT_BASE to its origin. Run node scripts/pilot_A6.cjs /tmp/A6after for checks and captures. Run the same script against the starting server with /tmp/A6before before for baseline images. Set LIGHT=golden to change the light. Each frame uses a fixed 5 s clock, performance quality, 640 × 360 viewport, eye 1.62 m and 62° vertical field. The table gives x/z in metres and yaw/pitch in degrees.

| View | x | z | yaw | pitch |
|---|---:|---:|---:|---:|
| North H8 | −183.1 | 24.6 | 78 | −7 |
| North H17 | −170 | 21.5 | 278 | −12 |
| Middle H16 | −136.5 | 93 | 78 | −11 |
| Drain | −136.5 | 93 | 78 | −64 |
| Shower side | −121.8 | 92.2 | 285 | −22 |

[Before](before.jpg) · [After](after.jpg)

## Regression found during comparison

At H8 and H17 the original north pool appeared filled with grass. Downward rays at (−176.66,20.09), (−177,19) and (−178,22) found the ground at 0, D2 elena-turf at −0.12 and water at −0.16. The ground shader respected the cutout but the distant Dalí sightline skirt crossed above water. Middle probes (−134.1,92.55) and (−130,92) had no intermediate hit. The shared turf shader now samples the same cached texture at skirt elevation (±1 mm) and discards inside the same holes. There is no extra atlas, draw or change to collision. The backing mesh remains in ray and shadow geometry. The sun's 5 cm depth bias exceeds the 4 cm overlap. #389 should bound that skirt to the exposed terrain, then remove the turf guard and repeat both views.

The test also counts blue-green pixels in the bottom 60% of a 160 × 90 thumbnail. Baseline H8 and H17 JPEGs gave only 34 and 101 respectively, versus a minimum of 500 for each water view. This is a visibility regression check, not a colour calibration. The downward drain view is excluded.

Midday Chromium software rendering gave 3704, 2769, 3074 and 4256 water pixels in the four views. 18,723 mesh rays matched water collision and mask within the coping inset allowance. 366 bidirectional samples crossed the deck boundaries, including the isolated toddler example. The world returned walkable at all five camera starts. Elena route, production build and placement gate against origin/main passed. The shared layout test stopped at its known South Dalí 0.16 m rise assertion, outside this scope. Physical device performance remains unmeasured.

In the downward view, IMG_2332 and IMG_2713 support a curved apron against irregular stone and a taper of lawn. The shader now blends the narrow outer edge across atlas texels, keeping the original outline on one mesh. The dark loop beside the anchors follows the ladder shadow and clears in golden light. No surveyed path width or new fitting is inferred.

Reviewer A (night_b3/accuracy) passed reuse at b5c2395 after matching all 1,051 registry vertices. Retain the north shower as an outstanding difference from Inspect and treat submerged ladder ends as estimates. Follow up the D2 skirt under #389.
