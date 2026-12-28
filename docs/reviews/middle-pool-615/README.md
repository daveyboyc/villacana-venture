# Middle Pool · reconnect the stone circuit · #615

**Stage: built, waiting for independent verification.** Starting main `5cd65927`.

The drawn stone path along the south side stops the visitor after about 0.6 m east of the south gate.

## What the evidence shows so far

- `public/map/ground.jpg` (Esri World Imagery): a pale track runs right round the pool. On the south-east side it passes
  between the lawn and the south row's gardens, then turns north between two hedges towards the east gate.
- `reference/photos/02-pool-from-upper-floor-2020-12.png`: the stone path continues east past the south gate, between the
  gardens' lawn strip and the lawn by the glass fence.
- IMG_2192 (inside the south gate): the stone meets the lawn and turns both left and right.
- IMG_2711: stone crosses the foot of the south-west ramp.
- IMG_2193: stone between the lawn and a hedge.

- IMG_2678 (through the east gate): stone in front of the gate, a clipped hedge on its far side and another on the left.
  The December 2020 view shows a thick trunk standing on the pool side of the path, hiding its far end.

## Measured

- **Camera.** `solve_upstairs.py` solves the December 2020 view from 14 points on the pool-deck edge, the house corner and
  three points on the house front. Five deck points held out: 0.17 m rms (worst 0.33 m). The house corner itself misses by
  0.93 m and the house front by up to 0.41 m, so the far left of the picture is weaker.
- **Aerial.** Moved (1.1, -1.1) m, the shift that puts its deck edge on the model's (docs/MIDDLE_POOL_RAISED_PATIOS.md).
- **Path, south gate to bend.** The two centre lines agree to 0.35 m or better. Both edges in the photo give 1.05 m width.
- **Bend to east gate.** Aerial only, about 0.5 m. No solved camera sees this part: it stays estimated.
- The earlier line was about right along the south, and wrong at the bend and east of it, by up to about 1 m.

## Changed (Afterlight only)

- The path follows the measured line and carries on to the east gate; walking follows the stone.
- One hedge and two strelitzias stood on the path. The aerial and IMG_2678 show two hedges beside it, so there are now two;
  IMG_2193, IMG_2194 and IMG_2678 show no strelitzias there.
- The pollarded tree moved 1.8 m, off the stone to the pool side (about 1 m).
- The meter box moved to the pool-side hedge's end (IMG_2193, IMG_2194). Lawn fills bare soil beside the stone.

## Check

`node scripts/check_afterlight_walks.cjs middle-pool` walks 717 points across three lines. Starting main fails with 348 of 396
blocked. Water, both hedges, the tree and both patios stay closed; the older detour stays open.

## Left

- Independent verifier against the full-size photos.
- Not built: the branch east from the bend to a house door, seen on the aerial and in IMG_2711.
