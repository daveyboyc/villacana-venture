# Cervantes east · white planter and hedge

The model feature is `cervantes_lane_edges.json:cervantes-east-north-thuja-planter`. Both the X3 planter and its planting take their bounds from the same record. The six-metre run, height and the end beside the lawn remain estimates. The three reference photos have no solved camera in `data/photo_poses.json`.

| View | What the photos show | What to check |
|---|---|---|
| [IMG_2444](../../../../public/photos-ref/IMG_2444.jpg) · X3A, looking east | A continuous white face on the left beside the octagonal tiles. The dense thuja ends at the corner with the lawn, just before the pollard. Opposite are a barred opening and downpipe. | The original foliage reached station 129.3 above a planter ending at 129. The two-part caps follow the bevel to close the wedges visible through the old ends. Check the white face, corner and tile edge from low down. |
| [IMG_3202](../../../../public/photos-ref/IMG_3202.jpg) · X3B, looking west | The clipped hedge turns behind the pollard, with a white base above the lawn. The corner is nearly square. | The return meets the main hedge inside the planter end. The length behind the tree remains provisional. The white base beyond the existing planter is missing from the shared outline. No wall was extended across the lawn. |
| [IMG_2443](../../../../public/photos-ref/IMG_2443.jpg) · lane context | White beds, clipped sides, the candelabra, meter pillar and brick steps farther west. | Useful for planting character. It does not locate the east corner. |

The walkway, planting outside this junction and registry outlines keep their existing positions. The cap repair also closes the same bevel seams on other open X3 hedges using the same mesh builder. The two adjusted hedge runs retain their combined 5,814 random draws.

Run `node --test scripts/pilot_X3_test.cjs` to check the hedge geometry, random sequence and route diagnostics. The test pairs oppositely wound triangle edges by position and checks the core and leaf vertices against the planter end and paving edge. These checks establish fit within the model. They cannot measure the real-world placement.

## Matched views · 27 December 2026

Before uses main at b12aa299. After uses 08b89594. Both use Performance at 800 × 560, with the same lens, position and simulation time for each pair. Click the photo to inspect the full original. The two corner views use IMG_3202 for context and are closer to the planter than the photograph.

| View | Reference | Before | After |
|---|---|---|---|
| East approach | [![IMG_2444](../../../../public/photos-ref/thumbs/IMG_2444.jpg)](../../../../public/photos-ref/IMG_2444.jpg) | ![Before East approach](thuja-before-X3A.jpg) | ![After East approach](thuja-after-X3A.jpg) |
| East end at midday | [![IMG_3202](../../../../public/photos-ref/thumbs/IMG_3202.jpg)](../../../../public/photos-ref/IMG_3202.jpg) | ![Before East end at midday](thuja-before-corner.jpg) | ![After East end at midday](thuja-after-corner.jpg) |
| East end at golden hour | [![IMG_3202](../../../../public/photos-ref/thumbs/IMG_3202.jpg)](../../../../public/photos-ref/IMG_3202.jpg) | ![Before East end at golden hour](thuja-before-return.jpg) | ![After East end at golden hour](thuja-after-return.jpg) |
| From the car park | [![IMG_3202](../../../../public/photos-ref/thumbs/IMG_3202.jpg)](../../../../public/photos-ref/IMG_3202.jpg) | ![Before From the car park](thuja-before-X3B.jpg) | ![After From the car park](thuja-after-X3B.jpg) |

[Approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&t=midday) · [Corner](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&t=midday&pose=-81.9,15,271,-17) · [Reverse](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3B&t=midday)

The independent verifier approved the visible junction from six positions, including a low inspection along the bevel. The return beyond the planter, distant landscaping and the shape and density of the clipped leaves still fall short of the photographs.

For the movement check, run with a local Vite server at PILOT_BASE and Playwright Chromium installed. Use the full route once, then the junction at each offset.

```sh
FPS=2 node scripts/pilot_X3_tourist.cjs /tmp/x3-full --movement-only
for offset in 0 -0.45 0.45; do
  OFFSET=$offset FPS=2 node scripts/pilot_X3_tourist.cjs "/tmp/x3-$offset" --movement-only --junction-only
done
```
