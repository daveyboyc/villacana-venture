# Change log — restaurant interiors

## 2026-12-06 — socket review

- 90 Miles table sockets were one row of 0.8 m tops 0.37 m apart. They now sit on a 0.9 m grid, so the footprints do not meet. Still placeholder.
- 90 Miles glazing, entrance and balcony yaw now runs the width axis along the glass. The bar yaw is unchanged. Enrique’s door was already along its wall.

## 2026-12-06 — layout greybox, review gate

- Added the greybox module `src/restaurant-interiors.ts` and `data/restaurant_interiors.json`.
- Cut public rooms into `6364501UF1366S_part5` and a door passage through `part6`. Roof footprints stay the registry rings.
- Wired collision, the street-sheet floor holes, the terrace walk offset and clubhouse glazing gaps. Walk controls were not edited.
- Froze `data/restaurant_anchor_contract.json` (36 anchors, version 0.1.0).
- Added the annotated plan, geometry tests and Inspect screenshots under `docs/reviews/restaurant-interiors/`.
- Recorded fitted sizes as inferred. Did not merge.

## Not in this change

- No new building shell.
- No concept-board or villacana.com image used as a texture.
- No venue-specific bar, piano or pendant mesh in the scene. Shared props are the other branch.
- No correction of the part4 level against the road.
