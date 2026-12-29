# South pool house fronts: inventory

26 December 2026. Builder's inventory, before building. Not placement approval.

## How each house was matched to its photos

Cameras were solved with `scripts/photo_pose.py` (`data/photo_poses.json`) from the upright corners of the registry footprints.
The corners only fit one way round, so the match is a measurement, not a guess.

| Photo | Solved camera | Fit | Sees |
|---|---|---|---|
| IMG_3033, IMG_3034 (one spot) | (-77.9, 205.4) ±0.6 m | controls 0.04-0.12 m; held-out corners 0.10, 0.18 and 0.43 m | all three rows |
| IMG_2645 | (-77.1, 200.8); 2 m from the pin | controls 0.05-0.13 m; held-out 0.16 m | west row |
| IMG_2635 | (-72.8, 201.9); the pin was 19 m out | held-out 0.42 m at 28 m | west row, seaward half |
| IMG_2349 | (-80.3, 205.7), on the paseo | held-out 0.30 and 0.46 m | north row, both north ends |
| IMG_2188 | (-88.3, 165.4); weak, ±4.6 m | controls to 0.33 m | west row, seaward half |
| IMG_2642 | arcade gate; held there by hand, weak | controls 0.26 m | east row |

IMG_2643, 2644 and 2350 are not solved. They were matched by the cactus, the turret and the outside stair, which appear in the solved photos too.
Pictures in `reference/web/` were only looked at, to settle the order of openings.

Ids: **West** `6263501UF1366S_part1`, **East** `6364801UF1366S_part2`, **North** `6264601UF1366S_part1`. "Wall n" runs from footprint corner n to n+1.
Every wall below had generated openings, so "wrong" means the model showed something else there.
Heights are above the ground at the wall. Colour is the same everywhere: white walls, dark brown timber, black ironwork, ochre tiles.

## West row (facing the pool), from the sea northwards. Certainty of match: high

| Wall | What the photos show | Photos | Before |
|---|---|---|---|
| 34 | Two storeys, flat roof. Upper: pair of arched shuttered windows with a slim column between. Ground: one-storey block projecting onto the lawn, moulded parapet with pyramid finials, one wide arched shuttered door under a hood, white wall lantern, climber at the seaward corner; one more door on its north side | 2635, 2645, 2188 | wrong; projection missing from the footprint |
| 32 | Taller blank wall. Upper: tall glazed double door in an arched sunk panel, small iron balcony; one small square window. Ground: shuttered window behind a standing iron grille with a moulded head | 2645, 2635, 3033 | wrong |
| 30 | Arcade bay. Six brown shutters across the whole upper floor, tiled eave above; two pilasters with pyramid finials, two string mouldings, wide round arch with a green iron gate, two black lanterns | 2645, 2635, 3033, 2978 | arch too narrow, no pilasters, eave or lanterns |
| 28, 27 | Square chimney with a vented cap. Upper: wide shuttered door under a moulded hood, onto a terrace with a black iron railing. Ground: three arched shuttered doors between four slim columns, on one step | 2645, 2635, 3033 | wrong |
| 25 | Upper: brown timber balcony, four posts, tiled roof, three arched shuttered doors behind. Ground: projecting wall, one wide arched shuttered door, two white lanterns | 2645, 2635, 3033 | wrong |
| 23, south half | Moulded cornice. Upper: arched shuttered door, iron balcony, climber. Ground: arched window with open shutters | 2645, 3033, 2349 | wrong |
| 23 north half, 21 | Upper: pair of arched shuttered windows, then a single one. Ground: shallow projection with a moulded top, two arched openings, a closed awning | 3033, 2349 | wrong |
| 20, 18 (north end) | not photographed from the ground | none | generated |
| 35 (sea end) | not photographed; hedge and screen hide it in 2352 | none | generated |

In front: clipped hedges about 0.9 m high with gaps at the arcade path and the terrace steps.

## East row (facing the pool), from the sea northwards. Certainty of match: high

| Wall | What the photos show | Photos | Before |
|---|---|---|---|
| 57-72 | **Round turret**, two storeys. Upper: arched shutters all round between slim columns, moulded sill, plain frieze, tiled cone. Ground: the same rhythm, some shutters folded open | 3034, 2644, 2350, 2643 | turret plain, no roof |
| 73, 74 | One-storey corner with a terrace on top, moulded parapet, outside stair with a brown railing up to the roof. Main block's side wall: arched shuttered door under a hood. Below: opening behind the cactus, awning | 3034, 2643, 2642 | wrong; built two storeys high |
| 0, south half | Upper: large square picture window, moulded hood and sill. Ground: wide arched glazed door, awning box | 2642, 3034 | wrong |
| 0, north half | Upper: pair of arched shuttered doors, column between, iron balcony on a moulded slab. Ground: wide arched shuttered door, awning box, climber | 2642, 3034 | wrong |
| 2 | Loggia: tiled roof on white columns, iron railings between them | 3034, 2349 | wrong |
| 4 | Upper: arched shuttered door with small balcony; arched window under a curved hood. Ground: shallow moulded projection, arched openings half hidden by the hedge | 3034, 2349 | wrong |
| 5-9 (north end) | not photographed | none | generated |
| 50-55 (paseo side) | Balcony with brown railing, tiled eaves, arched shutters; mostly behind the yuccas | 2350, 3034 | generated; order of openings not readable |

In front: clipped hedges along the row, low white planter boxes, the large candelabra cactus, lantana, bougainvillea on the turret.

## North row (far side of the lawn). Certainty of match: good, seen at 45 m

| Wall | What the photos show | Photos | Before |
|---|---|---|---|
| 16 | Upper: one wide shuttered door, iron balcony | 2349, 3033 | wrong |
| 12 | Upper: two pairs of arched shuttered doors on two iron balconies. Ground: one wide and two narrower arched openings, awning box | 2349, 3033 | wrong |
| 10 | Upper: glazed double door, then a wide shuttered door, one long balcony; roof block behind. Ground: two wide arched doors. Climbers and a cactus | 2349 | wrong |

## Rows north-east of the lawn

`6364201UF1366S` parts 4, 6 and 9 show at the right of IMG_2349, cut up by the fence and plants. Roof steps fit, but which opening belongs
to which house cannot be told. **Not to be built** without a photo from the lawn's north-east corner.

## Footprints that look wrong (left as they are)

- West wall 34: the one-storey projection is not in the footprint. It stands about 2 m forward and 4.6 m wide.
- West walls 21-23 and 25-28: ground floors project 0.7 to 1.5 m past the footprint.
- East wall 0 has a 0.2 m step 4.4 m from its seaward end that the footprint does not have.
- East: the registry gives the corner behind wall 74 two storeys; it has one.
- The arch on wall 30 is about 2.7 m wide. The model's passage is 2.1 m wide with a 1.66 m clear arch.
- Lawn level: the survey puts the ground 0.6 m high at the west wall. IMG_2645 suggests about 0.35 m. Not changed.

## What was built (26 December 2026)

All walls listed above except those marked generated. Shapes are in `data/south_pool_fronts.json`; Afterlight builds them in
`src/pilot/areas/L3/fronts.ts`, and the 3D model puts its nearest doors, windows and balconies in the same places.
Compare views L3W (IMG_2645), L3E (IMG_3034), L3H (IMG_3033), L3G (IMG_2642) and L3N (IMG_2349) with their photos.

Differences still visible:

- The flower beds by the arcade path are not where the photos show them (`south-pool-arcade-bed-position`).
- Roofs of the west row look 0.2 to 0.3 m high against IMG_2645, because the fronts stand on the survey's higher ground (`south-pool-west-lawn-height`).
- Shutters on the turret are all closed; in the photos some stand open.
- Not built: awning cloths, garden furniture, bollard lights, the yuccas, roof aerials and the small roof vents.
- L3N stands on the lawn, inside the fence. IMG_2349 was taken outside it.

## Fixes after the first check (26 December 2026)

- **North row ground.** The walls and the walking height were right; the ground itself was missing. The drawn lawn stopped
  about 4 m short of the row, and behind it the view fell through to the far backdrop at -3.25 m, which looked like a lawn 1.2 m
  too low. The laser survey (`data/terrain.json`) gives 0.55 to 0.63 m along the row, level with the doors.
  Ground is now drawn at that level as far as Calle Silvia and Calle Jorge. The paved strip along the row
  (`northTerrace` in `data/south_pool_fronts.json`) shows on the aerial photo only: its outline and stone are inferred.
  `data/levels_survey.json` has no entry for this lawn. A photo from the row itself is still wanted.
- **Corners.** The solid block now forms the last 8 cm of each wall, so no joint shows down the corners.
- **Climbers** have trunks, branches and an uneven outline, and stay out of balcony floors. Their exact shape is by eye.
- **Turret** foot is closed. **Wall 23**'s open ground-floor shutter now folds away from the projecting wall.
- **Candelabra cactus** position is estimated: the camera of IMG_2642 is only weakly solved.
- **Left:** faint upright shadow stripes under the east corner awning at midday. They come from the sill moulding above it, lit
  almost edge-on, at the resolution of the shared shadow map.
