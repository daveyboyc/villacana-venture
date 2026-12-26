# The Calle Elena standard

Dave, 25 December 2026: *"What I want is the standard to be what calle Elena is, with the junction with
Cervantes and the Elena tunnel. This is what I want the entire map to be like … build out the rest of the 3d
model in preparation to make it so the whole thing is what that standard is."* He means Calle Elena in the
**original Afterlight** (`pilot.html`).

Every area of the resort is to reach that level.

**Afterlight first (Dave, 26 December 2026):** *"base has enough of a 'base' already and the remaining parts can be fixed when
we get to afterlight version"*. Build each area in Afterlight. The 3D model gives positions, outlines and levels, and is
corrected only where the area being built needs it.

## What it looks like

![The standard: Calle Elena in the original Afterlight](reviews/elena-standard/standard.jpg)

Open these before starting any area, and compare your area with them, not with the rest of the model.

| View | Look at |
|---|---|
| [Tunnel](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H1) | Recessed double doors, side windows with tiled sills, white kerbs, patterned floor, mat, full pots, gates beyond the arch |
| [Tunnel doorways](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H9) | Every door and window separate, set back, with its own step or mat |
| [Tunnel entrance](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H2) | Three white-edged steps and the red ramp, each a real level |
| [Cervantes junction, Elena corner](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H12) | Name tiles, lamp, layered planting, continuous kerbs and paving |
| [Cervantes steps](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H11) | Steps beside the ramp, drain, beds, kerbs that turn the corner |
| [Elena north](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H6) | Shuttered openings, garden walls, planters, a tree with a real trunk and branches |

It is a standard of completeness and finish, not a pattern to copy. Do not repeat Elena's doors, tiles or plants
elsewhere: each area gets what its own photos show. The photos also outrank Afterlight where the two differ.

## What an area must show in Afterlight

From eye level, looking both ways:

1. **House fronts.** Every door, window, shutter, balcony, awning and arch the photos show, in the right order and
   place, with recess depth. No blank wall where a photo shows an opening. Generated filler is replaced or switched off.
2. **Ground.** Paving type and edges, kerbs, drains, mats and changes of surface, with clean joins.
3. **Levels.** Steps, ramps, sills and raised beds as real heights, checked against the laser survey.
4. **Boundaries.** Walls, gates, railings, pergolas and their openings, with closed ends and corners.
5. **Covered passages.** Ceiling, arches, side openings and what is seen beyond them.
6. **Planting.** Beds, hedges, climbers, pots and trees by the right kind, size and position.
7. **Fittings.** Lamps, name tiles, benches, signs, hatches, pool ladders and rings.
8. **Pools,** where there is one: outline, coping, deck, steps, ladders and surroundings.

Put measured shapes in `data/`, where Afterlight and the 3D model both read them. Record what is estimated or inferred
(`docs/CONFIDENCE.md`) and ask for a photo rather than inventing. Residents' names stay off plaques.

## Order of work

An area moves through these steps, and each needs its own reviewer:

1. **Inventory.** List every item above from the area's full-size photos, by house and side, marked built, wrong,
   missing or not photographed in Afterlight. Note where the 3D model's position or level is wrong.
2. **Structure, then detail**, in Afterlight: fronts, ground, levels and walls before fittings and planting. Where the model
   is wrong, correct its `data/` in the same piece, under the placement rules.
3. **Finish:** light, materials and planting, up to the six views above. Walls stay clean and white, with no stains, wear or tint.
4. **Verify.** A verifier who built none of it finds no missing or wrong item that a photo shows, and lists what still waits
   for photos. The area can still be walked: run the pilot tests.

An area meets the standard when a reviewer puts its eye-level views beside the Elena views and the photos and
finds none that looks less complete. "Better than before" does not count.

## Where each area stands (26 December 2026)

![Not yet: Eva east, Jorge, south pool and the paseo](reviews/elena-standard/not-yet.jpg)

"Afterlight now" was judged by eye from 25 named views. "Facade parts traced" and photo requests are from
`refs/SCORECARD.md` and `data/photo_requests.json`; the scorecard was last measured on 17 November, so check it.

| Order | Area | Afterlight now | 3D model: facade parts traced from photos | Photo requests open |
|---|---|---|---|---|
| 1 | Calle Elena and the tunnel | **The standard** | 0 of 71; tunnel lacks recesses, side windows, kerbs, full pots | 7 |
| 1 | Cervantes, Elena junction | **The standard** | 0 of 147 for the whole street | 10 |
| 2 | Middle pool | Close; west, south and east fronts traced from photos in Afterlight, north row not. What is left is in STATUS.md | 0 of 40 | 2 |
| 3 | South pool | Pool; houses carry the model's generated fronts, not traced from photos | 0 of 27 | 1 |
| 4 | North pool | Close | 26 of 108 | 3 |
| 5 | Calle Eva | West part-finished; east has generated fronts | 0 of 146 | 1 |
| 6 | Cervantes, away from the junction | Part-finished | as above | as above |
| 7 | Calle Pintor Dalí | Part-finished | 0 of 127 | 4 |
| 8 | Jorge, Teodoro, Patricia, Silvia, Guillermo | Generated fronts on some; rest not built | 0 of 597 | 13 |
| 9 | Paseo | Path and railings; houses have generated fronts | 0 of 106 | 1 |
| 10 | Barraka and the beach | Simple shapes | none in the kit | 3 |
| 11 | Main pool | Not built | 0 of 32 | 8 |
| 12 | Loira, Bolivia, Alberto, Isabel | Mostly not built | 4 of 253 | 8 |
| 13 | Picasso and the car park | Finished version live (#516); office front, palms and cars still short of the photos | 0 of 274 | 12 |

What is being worked on now is in [STATUS.md](STATUS.md). The order follows how much is photographed. The model column shows
where Afterlight has little measured detail to read, not a list of work to do first.

## Instructions for agents

Work in builder and verifier pairs (`AGENTS.md`), at most three at once, one area each.

**Builder**
> Read `AGENTS.md` and `docs/ELENA_STANDARD.md`, then take the first area in its table that nobody is working on.
> Check open PRs and branches first. Open the six Elena views, then every full-size photo of your area. Write the
> inventory, then build one small group of items (one house front, one passage or one junction) in Afterlight
> (`src/pilot/`) from the photos, reading shapes from `data/` and correcting them there if wrong. Follow the placement
> rules, show before and after beside the photo from the same viewpoint, and hand it to a verifier. Never approve your own work.

**Verifier**
> Start fresh and do not edit anything. Open the photos and the six Elena views before the builder's notes. Make
> your own renders from eye level in both directions. List every item the photos show that is missing, wrong,
> flat, floating or cut off. Answer two questions separately: is it right against the photos, and is it as
> complete as Elena? Approve only if the first is yes for this change; for the second, list what is left.

After two failed rounds, park the item with a specific photo request and move to the next. When an area's status
changes, update its row above in the same PR.
