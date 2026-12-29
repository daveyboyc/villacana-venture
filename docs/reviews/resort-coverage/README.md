# Worked example · photo and browser evidence

[Review procedure](../../resort-coverage/WORKFLOW.md) · [Previous change with before and after pictures](../pilot/X3/THUJA.md) · [Elena controls](../../ELENA_STANDARD.md#what-it-looks-like)

**Decision** — The independent reviewer could reproduce the two approaches and identify differences from the photos. This sample verifies the review procedure only. The documentation PR #548 changes no runtime inputs. The browser scene is identical before and after the plan. For a scene PR, include separate baseline and candidate images and verify the exact final geometry.

## Approach and return

| Source, click for the original | Independent browser capture at midday |
|---|---|
| [![Cervantes east end](../../../public/photos-ref/thumbs/IMG_2444.jpg)](../../../public/photos-ref/IMG_2444.jpg) | [![X3A looking east](X3A.png)](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&t=midday&q=performance) |
| [![Looking back from the car park](../../../public/photos-ref/thumbs/IMG_3202.jpg)](../../../public/photos-ref/IMG_3202.jpg) | [![X3B looking west](X3B.png)](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3B&t=midday&q=performance) |

The source and browser views face the same stretch. Their lenses are not calibrated to one another. The eastbound view shows the white planter, hedge, tiled lane, window grille and downpipe. The reverse shows the lamp, service covers, pebble bands and pollard. The lane looks darker, trees and cars are simpler, and the extent of the white return beneath the hedge remains uncertain. Preserve that finding even if the route passes.

## Reproduce the check

- **Revision** — Main 2f653203 and planning candidate b2c2720c have identical scene sources. Use `git diff --exit-code 2f653203 HEAD -- src data public scripts` to verify a documentation-only comparison.
- **Browser** — Use Chromium at 880 × 500 with Performance, midday, no HUD. Run `npm run dev -- --port 4888 --strictPort` and open `/afterlight?cam=X3A&q=performance&t=midday&hud=0`. Check H1, H9, H2, H12, H11 and H6 and then the two named views. Record actual positions and verify there was no fallback.
- **Movement** — On the two [X3 starts](../../../src/pilot/areas/X3/views.ts), the verifier advanced the actual player straight ahead at walking speed for 222 updates at 1/30 s in each direction. The start for the reverse was selected independently. Test walkability after each update. These two short legs cannot certify a continuous trip or every public branch.
- **Observed** — X3A started at (−88.50, 19.00), bearing 59°, and ended near (−75.38, 11.11). X3B started at (−75.20, 11.00), bearing 239°, and ended near (−88.32, 18.89). All 444 samples were walkable. These are map metres east and south.
- **Negative control for a production audit** — A fixture with a missing path surface must fail even if the player can cross it. Keep known uncertainty visible. Track map support, restricted boundaries, placement, photo fidelity and phone performance independently.

## Touch smoke check

At 390 × 844 in Chromium touch emulation, open the same X3A start with the HUD enabled. Press the upper part of the movement stick and release after the visitor begins moving. The verifier saw the player move 1.01 m while retaining a bearing of 59°, with no page errors. This does not measure performance on a physical phone.

| At rest | After touch input |
|---|---|
| ![X3A mobile start](mobile-start.png) | ![X3A after moving](mobile-walk.png) |
