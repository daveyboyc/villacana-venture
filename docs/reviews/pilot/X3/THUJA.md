# Cervantes east · white planter and hedge

The model feature is `cervantes_lane_edges.json:cervantes-east-north-thuja-planter`. Both the X3 planter and its planting take their bounds from the same record. The six-metre run, height and the end beside the lawn remain estimates. The three reference photos have no solved camera in `data/photo_poses.json`.

| View | What the photos show | What to check |
|---|---|---|
| [IMG_2444](../../../../public/photos-ref/IMG_2444.jpg) · X3A, looking east | A continuous white face on the left beside the octagonal tiles. The dense thuja ends at the corner with the lawn, just before the pollard. Opposite are a barred opening and downpipe. | The original foliage reached station 129.3 above a planter ending at 129. The two-part caps follow the bevel to close the wedges visible through the old ends. Check the white face, corner and tile edge from low down. |
| [IMG_3202](../../../../public/photos-ref/IMG_3202.jpg) · X3B, looking west | The clipped hedge turns behind the pollard, with a white base above the lawn. The corner is nearly square. | The return meets the main hedge inside the planter end. The length behind the tree remains provisional. The white base beyond the existing planter is missing from the shared outline. No wall was extended across the lawn. |
| [IMG_2443](../../../../public/photos-ref/IMG_2443.jpg) · lane context | White beds, clipped sides, the candelabra, meter pillar and brick steps farther west. | Useful for planting character. It does not locate the east corner. |

The walkway, planting outside this junction and registry outlines keep their existing positions. The cap repair also closes the same bevel seams on other open X3 hedges using the same mesh builder. The two adjusted hedge runs retain their combined 5,814 random draws.

Run `node --test scripts/pilot_X3_test.cjs` to check the hedge geometry, random sequence and route diagnostics. The test pairs oppositely wound triangle edges by position and checks the core and leaf vertices against the planter end and paving edge. These checks establish fit within the model. They cannot measure the real-world placement.
