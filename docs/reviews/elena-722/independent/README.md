# Independent review · Calle Elena 25 · #722

**Pass the audit and diagnostic through 97043ac. The in-game entrance still fails the photo comparison and Elena finish standard.** I inspected original images and made my own renders before reviewing the builder's evidence. I rendered detached 521f8df. Runtime files match 523ffb5 through d5ce3df. Integration 97043ac adds an unrelated Elena north planter from cc02023. The audit changes no runtime files against that base. Existing coverage survives, including this gap. No placement approval.

[2507](../../../../public/photos-ref/IMG_2507.jpg) shows projecting arch trim, potted planting and a flush transition to patterned tiles. [2508](../../../../public/photos-ref/IMG_2508.jpg) shows CALLE ELENA 25, opposing recessed doors, a lantern, dark floor inset and a second arch framing a garden gate. The stepped northern [H1](desktop-midday-H1.jpg) / H2 passage is distinct. I checked the six Elena controls and their originals, IMG_2505–2510 and [H14](desktop-midday-H14.jpg) / [H15](desktop-midday-H15.jpg) against IMG_2330/2331. Neither the adjacent views nor the roof aerial registers both arch feet.

## Player

Chromium, Mesa, Performance, local Afterlight port 4822. Both j5q0 PNGs show a filled bay. I replayed the URL pose at 78° and fit the [touch render](touch-midday-exact.jpg) to the saved 753 × 1295 frame. The note's 420 × 372 viewport field would produce a landscape lens. Actual midday camera (−145.313, 1.624, 72.647), yaw 48.33°, pitch −12.299°. The [low view](touch-midday-low.jpg), both [junction](desktop-midday-north-side.jpg) and [pool](desktop-midday-south-side.jpg) approaches and [golden desktop](desktop-golden-j5q0.jpg) confirm an uninterrupted planted kerb and wall.

At 62° on desktop the whole-scene ray hit foliage at 2.018 m. The architecture-only ray hit stucco at (−143.7434, 1.1619, 71.2500), 2.1505 m away. Touch walkability changed between 1.4 and 1.5 m. Removing the wall or making its sampled point walkable should fail this reproduction. The open lane is the control.

## Routes without reset

| Input | South X, Z | North X, Z | Return X, Z | Distance to start |
|---|---|---|---|---|
| [Desktop W/S and D/A strafing](desktop-full.jsonl) | −143.818, 73.181 | −146.000, 70.729 | −144.935, 71.926 | 0.81 m |
| [Emulated thumbstick, swipe and crouch](touch-full.jsonl) | −143.734, 74.196 | −145.698, 71.022 | −144.934, 72.257 | 0.54 m |

All 45 keyboard and 47 touch samples stayed on walkable tile at ground 0 m. Touch turned to [look north](touch-midday-look-north.jpg) and [look south](touch-midday-look-south.jpg). Separate photo poses followed the returns. Two 150 s cold starts timed out. Compact 352 × 220 desktop and 320 × 550 touch runs reached the player after 196 and 186 s. These are browser checks with emulated touch.

## Next

The rounded URL projects to station 17.0143 m. The diagram anchors align to 8.180 m inward and 0.112 m along the frontage. Those are model distances. Retain #722 and both existing photo requests for overlapping views of both arch feet with neighbouring doors, and the far end and reverse where permitted. Verify public access separately.
