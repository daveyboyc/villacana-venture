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
| Door positions | Chosen so a 1.4 m opening crosses the shell and, for Enrique’s, part6. The 90 Miles sphere shows glass doors in the terrace front. | The terrace front is photographed as glazed doors. The 1.4 m width is inferred. | 90 Miles’ terrace door stays on the pool front. Enrique’s has that terrace door and a second 1.4 m door on the back wall, toward the car park. |
| Balcony window line and canopy | Owner's Google Maps aerial, Imagery © Google, saved at `docs/reviews/restaurant-interiors/owner-aerial-canopy.png`. Bistro Enrique's is on the left, 90 Miles on the right, the pool below. The interior sphere below shows the same covering from inside. | The line and the covering are photographed. The 2.8 m depth is inferred. | The grey band is read as a canopy over the balcony walkway, 2.8 m deep, not as a floor. The windows follow that curve in one run (shell edges 19–27). Tables on the open terrace sit beyond the band, on the existing part4 roof. |
| 90 Miles interior photo sphere | Google Maps photo sphere, Imagery © Google, taken inside 90 Miles. David: 36.4544888, −5.050191, view heading about 325°. Saved at `docs/specs/villacana-restaurant-spec/references/90-miles-360.jpg`. The file also carries a Guru360 watermark. | Photographed for what is in the frame. Not a solved camera and not a survey. | See the check below. The published coordinate projects to about (−17.1, 79.2), on the terrace side of 90 Miles, about 9 m outside shell edge 20. It does not fall inside the room. GPS locates the camera pin, not the walls. |
| Bar on the far wall, stage to the left, balcony to the right | Spec A2 and `references/90-miles-concept.png`. The sphere shows the bar, the glass, and the terrace covering. | The bar, the terrace glass, and the covering are photographed. The far-wall arrangement, the stage, and the 12 × 8 proportion stay inferred. | The public room is that plan at scale 1.15 (13.80 × 9.20 m). Leftover marked floor is back-of-house. The sphere was not used to move the bar, the column, or the door. |
| Dining to the right of the bar | Spec A3 and `references/enriques-concept.png`. | Inferred. | The photos do not fix which side the dining room is on. The public room keeps the 17 × 8 proportion (12 m bar room, 5 m dining) at scale 0.85, 14.45 × 6.80 m, because a larger copy does not fit the bent floor. |
| Materials (terracotta, plaster, dark ceiling, cream ceiling) | Concept boards, as colour direction only. The 90 Miles sphere shows the floor and the ceiling. | 90 Miles floor and ceiling are photographed. The greybox colours are still placeholders. | The sphere shows a light wood-effect floor and a dark ceiling. The greybox floor is still the concept-board terracotta. Not used as textures. |
| Column, eight stools, four pendants, table counts | Concept board. The sphere shows square columns, red bar stools, and glass-topped tables. | Columns are photographed as square. Count and position stay placeholder. | The greybox still has one round column just left of centre. Enrique's eight stools and four pendants are not in this sphere. No lights were added. |
| Survey or measured drawing of either interior | None in the repo. | Absent. | This is the highest source the spec asks for, and it is missing. |

## Explicitly not used as truth

- `docs/specs/villacana-restaurant-spec/references/90-miles-concept.png`
- `docs/specs/villacana-restaurant-spec/references/enriques-concept.png`, including the map inset
- villacana.com photographs

Those images were read as design intent. They fix the relative arrangement and the aspect of each public room. They are not textures and they are not surveyed metres. The metres are the largest uniform copy of that plan that fits the marked floor.

`references/90-miles-360.jpg` is a photograph and is used. It is not a measured drawing.

## 90 Miles photo sphere — visible and inferred

Checked against the current greybox (13.80 × 9.20 m, bar 9.20 m on the far wall, one column, terrace door on the near side, windows on the curved front). The room was not moved.

Visible in the sphere:

- A long bar with a bottle back-bar and a row of red stools. The bar is on a different wall from the terrace glass.
- Full-height glass doors and windows opening onto the terrace. That is the window line on the terrace side, not a separate side wall.
- A retractable awning or canopy just outside that glass, over the terrace. This is the covering already read from the aerial. The photo shows that it can retract.
- Square columns. More than one is in the frame.
- A stone-clad wall with an arched opening.
- A dark ceiling, with downlights and one large square ceiling vent.
- White and black dining chairs at glass-topped tables.
- A light wood-effect floor.

Still inferred, because this sphere does not measure them:

- The 13.80 × 9.20 m size and the 12 × 8 proportion.
- The bar on the far wall, at two thirds of that wall. The sphere shows a bar. It does not solve which wall that is. The far-wall place stays the concept-board reading.
- The stage and the piano. They are not identifiable in this frame.
- One round column just left of centre. The photo shows square columns, and not a count or a surveyed position.
- The single 1.4 m terrace door. The photo shows a run of glass doors. The greybox opening is the simplified door.
- The canopy depth of 2.8 m and the fixed slab. The photo shows the covering and that it retracts.
- The window run continuing from this room into Enrique's. This frame is inside 90 Miles only.
- The shared wall, the back-of-house split, and the car-park door. None of those are in this frame.
- The terracotta floor colour. The photographed floor is light wood-effect. The greybox colour is still the concept board.

## Ground surfaces

PR #368 (ground-surface overlap) is open, not merged. This greybox still follows it: room floors replace the street sheet inside the carved rings, the terrace keeps the single existing roof, and the stage is a 0.20 m walk offset with no second floor mesh. A future merge of that check should not see a new stack from these rooms.
