# Middle Pool · reconnect the stone circuit · #615

**Stage: round three, taken over with Dave's go-ahead (28 December 2026).** Starting main `5cd65927`.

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

## Round one: rejected at `46e578a2`

The route was open and free of leaks, but three views scored below 8. The meter box stood bare in the east gate's view (5/10);
the stone met the gate tiles in two bites; the stone strip from the pool deck to the bend was missing; square lawn edges cut
into the stone at the south gate; the tree's error was understated. **Lesson:** the walk check passed while the view through
the gate was wrong. For a path that ends at a gate, render from the gate photo's own standing point.

## Round two: rejected at `047a1f0c`

Every round one fault was confirmed fixed. The route is open both ways by keyboard. IMG_2193, 2194, 2195 and 2711 (stone only)
score 8; IMG_2678 and IMG_2192 score 7. Left to fix:

1. **The new bin can be walked through** at (-119.40, 85.55), and so can the very end of the pool-side hedge at (-118.95, 85.80).
   Make both solid and add them to the check's closed list. The check passed because they were not in it.
2. **East gate, IMG_2678:** the pool-side hedge stops short and the bin stands too far left, by about 1 m (0.6 to 1.4 m, by eye).
3. **Bare soil beside the east gate tiles**, about (-116.5, 82.6) and (-115.3, 84.6). The photo shows hedges tight to the kerb.
4. **South gate, IMG_2192:** grass between the stone and the hedge about (-125.4, 104.3). The photo shows a kerb with the hedge
   directly behind it, running back beside the tiles.
5. Small: slightly lobed stone corners at the east gate; the bin's lid is a dark lattice (IMG_2505).

**Photo that would settle 2:** the bin and the hedge end, taken from the stone just inside the east gate, with the gate post and
the pool edge both in the frame. Faults 1, 3 and 4 need no new photo.

**Lesson:** when a round adds a solid object, add its centre to the walk check's closed list.

## Round three

Each picture: photo, round two, round three.

![East gate](round3-east-gate.jpg)
![South gate](round3-south-gate.jpg)

1. **Nothing solid can be walked through.** The bin, the meter box and every hedge end now stop you. The real cause was in
   `src/pilot/joins.ts`: the strip that links the pool to Calle Eva ignores solid things and ran from the deck through the
   hedge corner. It now starts on the stone. All of them are in the check's closed list.
2. **East gate:** the pool-side hedge turns along the stone for another 1.1 m and the bin stands at its new end. Placed by eye
   from IMG_2678, so good to about 0.5 m.
3. **East gate, bare soil:** a clipped hedge now stands tight to the kerb on each side of the tiles (IMG_2678).
4. **South gate, IMG_2192 and IMG_2334:** a plain low kerb with a hedge directly behind it replaces the grass. The stone now
   runs beside them to the house line, where the tiles start, with the drain grille set in it. Earlier rounds said "beside the
   tiles"; IMG_2334 shows tiles only beyond the gate. The gate line is estimated, 1 to 2 m.
5. The bin's lid is a dark lattice (IMG_2505): [picture](round3-bin.jpg).

**First look rejected at `cb2df4b7`:** a white lid, and tiles where the photos show stone. Both fixed above.

**Lesson:** when something solid can be walked through, look for an override first. `onJoin` wins over every obstacle.

## Changed (Afterlight only)

- **One stone surface** joins the north path, the south path, both gates and two links, with flared corners (IMG_2192):
  - from the south-west ramp to the south gate. The lawn edge and the white wall's foot are read from the December 2020 view at
    five and three points; the middle is hidden by the strelitzia;
  - from the pool deck by the shower to the bend (IMG_2193, IMG_2194, IMG_2711), placed on the aerial, about 0.5 m.
- **East gate:** the tiles meet the stone in one straight line with a pebble strip (IMG_2678). The old single hedge and two
  strelitzias stood on the path; two hedges now stand beside it. The meter box is on the pool side of the hedge (IMG_2195) and
  the slatted bin at its gate end (IMG_2678).
- **Pollarded tree** moved off the stone to the pool side. Its foot is hidden in the upstairs view and the two sources differ, so
  its place is good to about 1.5 m.
- **One lawn** between the stone and the pool deck replaces two shades and bare soil.

## Check

`node scripts/check_afterlight_walks.cjs middle-pool` walks 1,221 points on the path and its links. The first version, on the path
alone, failed the starting main with 348 of 396 blocked. Water, both hedges, the tree, both patios and the west bank stay closed;
the older detour stays open.

## Not built

- The short branch from the bend to a house door (aerial, IMG_2711).
- The planted bank behind the white wall between the ramp and the south gate, still bare soil (#618).
- The big strelitzia on the pool-side lawn by the south gate (IMG_2192, December 2020 view).
- The manhole covers and drain grille on the stone (IMG_2678, IMG_2192).
