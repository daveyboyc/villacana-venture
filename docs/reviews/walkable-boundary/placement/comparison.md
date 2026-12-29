# Boundary author assessment · draft #791

**Hold placement.** This is a check of the trace and its implementation. The feature is `walkable_boundary.json:walkable-boundary` under `afterlight-walkable-boundary`. It has no independent approval. Keep the draft out of `data/placement_reviews.json` until the missing observations are supplied, the error bounds are supported and a different reviewer approves the completed packet. No ring, registration or confidence changes are proposed.

## What can be reproduced

[The 66-point draft](packet.json) uses metres east and south. [Preparation](prepare.py) rebuilds the two homographies and compares the ring, sections and controls with [the data](../../../../data/walkable_boundary.json). It reads the actual model inventory, renderer context and source hashes. [The movement test](trace.cjs) compares each stored vertex with the nearest horizontal position in the rendered overlay geometry. It probes the two sides of each edge midpoint 5 cm away in the normal direction. At `aa34a037`, all 66 pairs straddled the visitor limit and the largest vertex difference was 0.00001245 m from float storage. These are implementation checks only.

[Original west and north](../markup-1.jpg) · [Eastern extension](../markup-2-paseo-east.jpg) · [First overlay](../overlay-markup-1.jpg) · [Second overlay](../overlay-markup-2.jpg) · [Esri aerial](../../../../public/map/ground.jpg) · [Aerial overlay](../overlay-aerial.jpg) · [Current model map](coverage.png) · [West-road render](west-road.png)

The plan view is the coverage dashboard’s registry map with the boundary enabled (north up, 50 m bar). The west fence turns into the dunes before reaching the coast, the north-west box lies outside, and the bridge-to-sea line closes over an area without registry buildings. The aerial overlay runs out of underlying imagery at both ends. The map renderer and the movement check share one outline. Neither can fill the missing source coverage.

The Afterlight capture uses the P2A west-road lookout at midday on Performance, with the overlay on. The teal fence turns into the amber dune section west of the white blocks. This agrees with the turn on the overlay. Beyond the blocks the view is largely blank, without the trees and boardwalk needed to locate the dune strokes. The two renders cannot independently confirm their ground positions.

The Apple Maps 3D markup fits have leave-one-out RMS errors of 1.74 m and 2.91 m, with worst misses of 3.37 m and 6.12 m. They reconstruct David’s marks using perspective transforms. Applying those transforms to the same marks again cannot independently establish physical position. Check the black strokes against the teal and amber sections, including the Loira kerb offset, omitted entrance box, bridge closure and alternate dune strokes. Teal denotes the source interpretation, without placement approval.

## Independent checks against the map frame

The unadjusted Esri World Imagery frame is 1792 × 1792 pixels. Scale each axis separately from [ground.json](../../../../public/map/ground.json). Read the water edge at the named pool extremum against the pale coping. The identification allowance is three pixels rounded up to 0.73 m for the blurred water edge. These landmarks test registration without refitting the frame. They do not locate the visitor boundary.

| Use | Water extremity | Image pixel | Registry difference |
|---|---|---|---:|
| Control | North Pool west | 620, 507 | 1.06 m |
| Control | Middle Pool south | 849, 813 | 1.22 m |
| Control | South Pool north | 997, 1174 | 1.07 m |
| Held out | Toddler pool south | 1340, 769 | 0.80 m |
| Held out | South Pool west | 988, 1205 | 0.68 m |

RMS is 1.12 m on controls and 0.74 m held out. The largest residual plus allowance is 1.95 m. The 2 m test here is the most permissive placement ceiling. A tighter threshold would also fail on the outline.

For ring points 38–43 the aerial shows a dark strip at the surf. At each original transect column, scan from 40 pixels inland for the first three consecutive rows whose 5 × 5 median luminance is below 120 on an 8-bit scale. At columns 1500, 1400, 1300, 1200, 1100 and 1000 the resulting rows are 1294, 1364, 1448, 1479, 1553 and 1648. Offsets from the stored line range from 3 to 12 pixels (0.72–2.88 m). This is a reproducible indicator of the dark band in one image. Tide, foam and the choice of wet edge remain unresolved. Preserve the 12 m western shore uncertainty and the eastern 22 m limit. The runtime separately rejects water.

The three road or yard pixels at 3, 23 and 24 are existing construction inputs. Treat their small residuals as circular. The other 57 entries have null observations. Seventeen are beyond the aerial at indices 8–13, 29–36 and 46–48. The remaining 40 lack independently identified physical corners. Do not back-project model vertices into source pixels. All twelve section errors are 3–22 m. No signature by itself can close this gap.

## Independent review requested

1. Inspect both full-size marked originals, both overlays, the aerial with its bounds, the current render and the [open questions](../README.md). Review the seven tentative sections separately with David. Check the road past Gregorio, north-east link, hotel road, bridge-to-sea closure, eastern waterline and both dune sections. Preserve private gates.
2. Recheck the landmark identities, controls and held-out observations on the native pixels. Review each of the 66 points in map order, including the closing edge. Obtain independent georeferenced coverage for the missing extents and identifiable source points for the intended line. A virtual access choice with no visible landmark needs an explicit owner decision on its treatment. Do not silently classify it as surveyed.
3. Check the task scope, field changes, snapshot hashes, model points and renderer alongside the map. Re-run the tests below. Keep the gate blocked if any point is unobserved, disputed or exceeds tolerance including uncertainty.
4. Only after the evidence is complete, regenerate the author digest. A different reviewer must supply identity, decision, date, exact digest, inspected sources and a hashed review record. Require a current `placement-verified-by` edge and a passing placement check on rebuilt evidence. Villacana separately arranges independent review of the pushed head.

Run from the root with NumPy and Pillow and the project Vite server on port 4792. The preparation command reports validation objections on stderr. Matching files establish reproducibility only.

```sh
p=docs/reviews/walkable-boundary/placement
python3 "$p/prepare.py" > /tmp/791-author.json
diff -u "$p/packet.json" /tmp/791-author.json
python3 scripts/placement_packet.py digest "$p/packet.json"
node "$p/trace.cjs"
```
