# Evidence register — restaurant interiors

Confidence here is the layout register. It is not a `placement-verified-by` approval and it does not grade the interiors as photographed.

| Item | Source | Confidence | Notes |
| --- | --- | --- | --- |
| Shell identity | Registry building `6364501UF1366S` in `public/map/skeleton.json`. part5 street-level mass, part6 glazed wing, part4 terrace volume. | Inferred for the interior use. The footprints are the existing model. | Reused. Not duplicated. Concept-board map inset was not used. |
| Pool-side glazing and the Enrique sign | `data/main_pool.json` `clubhouseFront`. Photos cited there: IMG_2765, IMG_2764, IMG_3076, IMG_3073, IMG_3077. | Photographed for the exterior front. | The interior behind that glass is not in those photos. |
| Enrique steps and shop awning | `levels.enriqueSteps`, `data/main_pool_lawn.json` shop. Photos IMG_2775, IMG_2776, IMG_2777. | Estimated for the shop front. | The storey behind the awning is `gap:enrique-shop-storey`. This greybox does not invent that storey. |
| 90 Miles sign | `data/picasso_forecourt.json`. Photos IMG_3118, IMG_3105, IMG_3106. Area trust: estimated, no solved camera on the forecourt. | Estimated for the sign. | The upper sign block is left unchanged. |
| 90 Miles lower front | `gap:picasso-90-miles-front`. IMG_3118 shows a one-storey front; the model draws part4 about 2.8 m below the road. | Known gap. | Not corrected in this greybox. |
| Terrace is a raised roof, not a patio | Spec and the photos of the pool front. part4 is `poolTerraceRing`. | Inferred as the walking surface outside these doors. | No tunnel paving and no enclosing patio walls were added. Rails and a labelled terrace band follow the spec. The 2 m and 2.5 m depths are illustrative. |
| Room extents | Owner's marked screenshot of the live greybox plan (`slice.html?pool=main&details=0&restaurantPlan=1`, Whole resort, top-down), saved at `docs/reviews/restaurant-interiors/owner-marked-extents.png`. | Owner-confirmed extents. Exact metres still inferred. | The mark is read as both venues filling the pool front of `6364501UF1366S_part5` (edges 19–27) and meeting on a shared wall. Which room is which, the midpoint of that wall, and the inland edge are inferences from the ink. Each shell edge is inset by a 0.35 m strip, so the exterior wall stays and the shared wall is not cut away. 90 Miles opens onto the terrace. The solid part7 along the middle of the front is left intact. The metres are read off the registry ring. |
| Door positions | Chosen so a 1.4 m opening crosses the shell and, for Enrique’s, part6. | Inferred. | 90 Miles’ terrace door stays on the pool front. Enrique’s has that terrace door and a second 1.4 m door on the back wall, toward the car park. |
| Balcony window line and canopy | Owner's Google Maps aerial, Imagery © Google, saved at `docs/reviews/restaurant-interiors/owner-aerial-canopy.png`. Bistro Enrique's is on the left, 90 Miles on the right, the pool below. | Inferred. The aerial fixes the arrangement, not surveyed metres. | The grey band is read as a canopy over the balcony walkway, 2.8 m deep, not as a floor. The windows follow that curve in one run (shell edges 19–27). Tables on the open terrace sit beyond the band, on the existing part4 roof. |
| Bar on the far wall, stage to the left, balcony to the right | Spec A2 and `references/90-miles-concept.png`. | Placeholder / inferred blockout. | Relative arrangement and the 12 × 8 proportion. The board is not a survey. The public room is that plan at scale 1.15 (13.80 × 9.20 m). Leftover marked floor is back-of-house. |
| Dining to the right of the bar | Spec A3 and `references/enriques-concept.png`. | Inferred. | The photos do not fix which side the dining room is on. The public room keeps the 17 × 8 proportion (12 m bar room, 5 m dining) at scale 0.85, 14.45 × 6.80 m, because a larger copy does not fit the bent floor. |
| Materials (terracotta, plaster, dark ceiling, cream ceiling) | Concept boards, as colour direction only. | Placeholder. | Not used as textures. Procedural colours in the greybox and in the shared material swatches. |
| Column, eight stools, four pendants, table counts | Concept board. | Placeholder. | Counts and positions are not a measured fit-out. Pendants are sockets. No lights were added. |
| Survey or measured drawing of either interior | None in the repo. | Absent. | This is the highest source the spec asks for, and it is missing. |

## Explicitly not used as truth

- `docs/specs/villacana-restaurant-spec/references/90-miles-concept.png`
- `docs/specs/villacana-restaurant-spec/references/enriques-concept.png`, including the map inset
- villacana.com photographs

Those images were read as design intent. They fix the relative arrangement and the aspect of each public room. They are not textures and they are not surveyed metres. The metres are the largest uniform copy of that plan that fits the marked floor.

## Ground surfaces

PR #368 (ground-surface overlap) is open, not merged. This greybox still follows it: room floors replace the street sheet inside the carved rings, the terrace keeps the single existing roof, and the stage is a 0.20 m walk offset with no second floor mesh. A future merge of that check should not see a new stack from these rooms.
