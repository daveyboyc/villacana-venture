# Calle Elena tunnel: inventory against the photos

Task `elena-tunnel-structure-correction`, discrepancy `elena-covered-walkway-less-complete-than-pilot`.
Building `6265201UF1366N_part5`. Verifiers: make your own renders and lists before reading past the inventory.

"North" is on the right looking west from the lane. "Before" is the model at `291efbf`. Photo numbers are `IMG_`.
Every item marked built is in `data/elena_walkway.json` under `measured`, with its photos and how sure it is.

## Both ends and the middle, east to west

| Item | Photos | Before | Now |
|---|---|---|---|
| East portal: round arch on square piers with impost band and plinth | 2203, 2538, 2456, 2806, 2974 | wrong: flat ellipse, no piers | built, crown 0.2 m low |
| Three white risers, long tiles on each edge, square tiles behind | 2459, 2518, 2689, 2807 | wrong: treads 0.50 m, one tile size | built |
| Red studded ramp beside the steps | 2459, 2518, 2689 | wrong: 0.3 m short, runs to the wall | built |
| Tiled ledges at floor level beside steps and ramp, white sides | 2459, 2518, 2689, 2203 | missing | built |
| White flat ceiling | 2255, 2690, 2203 | wrong: grey, 0.23 m too low | colour built; height is a gap |
| Offset tile floor with blue-and-white inserts; plain row along the walls and round the mat | 2255, 2519, 2520, 2690, 2809 | wrong: tiles too large, plain motifs, no border rows | built; motif order not copied |
| Pebble mat with ring and six-petal flower | 2457, 2520, 2690 | wrong: too small, 2 m too far east, diamond motif | built |
| One black lantern over the mat | 2255, 2690, 2520, 2975 | wrong: 2.2 m too far east, shapeless | built, Details; chain left out for want of height |
| West arch with corner strips, imposts and plinths | 2520, 2255, 2521, 2202 | wrong: flat ellipse, no piers | built, crown 0.2 m low |
| Two full schefflera pots inside the west arch | 2520, 2255, 2690, 2202, 2811 | wrong: sparse; south pot 0.5 m out | built, Details |
| Hedges behind low white kerbs either side of the path beyond | 2202, 2521, 2520, 2811, 2812 | missing | built, Details; bed ends estimated |
| Spiky dracaena in the south bed | 2202, 2255, 2521, 2811 | wrong: 1 m too far south, 1.4 m too far west | moved to the photographed spot |
| Paired gates 36 / 34 | 2202, 2520, 2690, 2811, 2361 | wrong: 3.5 m too near | gap: see below |

## South wall, east to west

| Item | Photos | Before | Now |
|---|---|---|---|
| Water hatch by the steps | 2459 | missing | built |
| Round red floor cover on the ledge | 2459, 2203 | missing | built |
| Deep entrance bay: raised tiled floor, tile-bordered dark mat, light switch | 2690, 2808, 2203, 2519 | missing | built |
| Door at the back of that bay | none looks in | not photographed | built, inferred |
| Raised tiled threshold with white face past all the doors | 2691, 2690, 2520, 2255 | wrong: kerb box along the whole wall | built |
| Double door, two panels a leaf, warning triangle | 2691, 2690, 2519 | wrong: flat, narrow, 1.5 m out of place | built |
| Deep entrance bay with arched single door, green grille, brass knob, mat with red dots | 2692, 2813, 2522, 2523, 2811, 2537 | missing | built |
| Shuttered window set back, red tiled sill | 2520, 2256, 2812, 2521 | missing | built |
| Low square hatch, square red floor cover, small high vent | 2520, 2521, 2256 | missing | built |

## North wall, east to west

| Item | Photos | Before | Now |
|---|---|---|---|
| CALLE ELENA 18 36 tile sign | 2518, 2689, 2538 | wrong: too long, 0.3 m too high | built |
| AGUA POTABLE hatch, round red floor cover | 2518, 2689, 2203 | wrong: 0.6 m out; cover missing | built |
| Deep entrance bay: raised floor, brown mat, start of an arched head, light switch | 2518, 2689, 2807 | missing | built |
| Door at the back of that bay | none looks in | not photographed | built, inferred |
| House-name tiles on the return | 2518, 2689 | wrong: on the wall, shows a name | built, blank |
| Raised tiled threshold with white face | 2255, 2520, 2537 | wrong, as south | built |
| Double door | 2255, 2518, 2689, 2537 | wrong: flat, narrow, 1.9 m out of place | built |
| Deep entrance bay with arched single door, number 22, lettered mat | 2537, 2520, 2255 | missing | built |
| House-name tiles on its west return | 2519, 2520, 2255 | missing | built, blank |
| Shuttered window set back, red tiled sill | 2537, 2520, 2255 | missing | built |
| Low square hatch, square red floor cover, small high vent | 2537, 2520 | missing | built |

`IMG_3163` was offered as evidence but is another passage: its pin is by the north pool, 45 m away, and it has two
lanterns and different planting. `IMG_2458` and `IMG_2460` show the lane outside. None is used.

Residents' names are left off the house-name tiles.

## Images

`before-*` is `291efbf`, `after-*` is this build. Same cameras, 720 px wide. "Layout", "details" and "afterlight" are the
three Inspect views. `pair-*` puts the photo on the left and the model through that photo's solved camera on the right.

- `eye-west`: from the lane, looking in. `eye-west-in`: from the top of the steps, looking west. `eye-east`: from the
  west arch, looking back to the lane. `eye-north`, `eye-south`: each wall square on. `eye-gates`: beyond the west arch.
- `pair-IMG_2537` is taken from inside the south-west doorway, so that door was hidden for this one render.

# Builder's notes

Verifiers: stop here until your own renders are done.

**Measuring.** Ten photos were solved together, 207 shared points, 4.5 px rms at 1200 x 1600. The points were picked by
hand and all of them were used in the solve, so there are no held-out points. That makes this a consistent measurement,
not the measured approval that `docs/PLACEMENT_VERIFICATION.md` describes. Scale is about 4 % uncertain. Position on the
map is still the registry strip's.

**Walls.** The photographed walkway is 2.80 m wide and the registry strip 3.2 to 3.4 m. The plaster lining stands inside
the strip. The two houses only have holes drawn in their walkway walls where the bays and windows go in.

**Known differences from the photos**

1. Ceiling 2.27 m above the floor, photographed 2.50 m. Arch crowns, bay arches, vents and lantern are up to 0.2 m low.
   The fix is to raise the underside of the storey above, which was outside this task.
2. The paired 36 / 34 gates measure about 16.5 m from the portal and stand at 13 m in the model. The hedge beds stop short of
   the model's gates, so they are shorter than photographed.
3. Both east bay doors are assumed to match the west ones.
4. The west arch measures 8.92 m along and is built at 8.80 m, to end where the registry block ends.
5. Floor rise 0.40 m, photographed 0.43 m, to meet the surveyed ground at the west end.
6. The tree and wall seen east through the portal, and the paving west of the arch, belong to other features and are unchanged.
7. Small motifs, lettering on the door mat, and mat colours are simplified. The set-back of the bay arches is an estimate.
8. The ledges beside the steps and ramp are drawn, but the walk ground does not follow them.

**Records from before.** `data/photo_checks.json` still holds November's checks of the older build. They do not describe
this one. No new check or approval has been written here: that is for the verifier.
