# North Pool · Calle Isabel gate · #802

One junction: the north-east corner, where the pool path meets the iron gate to Calle Isabel. Before, Afterlight had bare earth and an open gap there. Walking east of about x −168 also swapped the drawn lawn and paving for a blurred aerial sheet 0.8 m higher.

Open [the gate](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=NP10) once merged.

| View | Before and after, same camera |
| --- | --- |
| IMG_2205, through its solved camera | ![From the roof](roof.jpg) |
| Eye level from the pool path, and beside the gate (no photo from there) | ![From the path](path.jpg) |
| IMG_3168, the east lawn | ![East lawn](lawn.jpg) |

## Inventory

| In IMG_2205 | Built | Basis |
| --- | --- | --- |
| Black iron gate, both leaves folded back against the lane walls, scrolls at half height | Yes | Left leaf measured: 0.6 m wide, 1.98 m high. The right one is mostly hidden and copies it |
| White piers and a low curved head | Yes | Crown read at 2.2 to 2.55 m. Foliage hides most of the arch |
| White wall behind the left leaf, with a small dark plate | Yes | The plate's lettering is not legible, so it is blank |
| Lower white wall on the right, towards the east house | Yes | Top read at 1.7 to 1.9 m. Its far end is hidden and stops short of the mapped porch column |
| Wall from the house to the gate with a narrow brown door under a white hood | Yes | Door 0.8 m wide, crown about 2.5 m |
| Creeper over that wall, small pale shrub at its foot | Yes | Species unknown |
| White bed, two steps, and the last metre of the plinth and hedge | Yes | Step foot and plinth end cast onto the ground |
| Red threshold, crazy paving, round dark cover | Yes | Cover 0.6 m across |
| Corner house, patio side: arched brown-shuttered window left of the wall, two more above, clay sills | Yes | Measured on the mapped wall |
| Corner house, lane side: two moulded bays 0.45 m deep, tall brown shutters, small iron balcony on a clay floor | Yes | First bay measured. The foot and balcony of the second are behind the tree and copy the first |
| Wide arch in the east house, feathery tree | No | `gap:north-pool-isabel-archway` stays open. The tree's trunk is hidden |

## Positions and levels

IMG_2205's camera is solved, with an uncertainty of about 0.6 m along the view. Features were cast onto the ground and onto the two wall lines. This is one camera with no aerial check, so everything is **estimated** and no `data/` outline changes. The gate line came out parallel to the mapped front of the east house, 0.8 m in front of it.

`data/raised_terraces.json` stops the plinth a metre short to keep the mapped lane clear. The photo shows it reaching the step, and the mapped Calle Isabel line runs along the lane's north wall rather than its middle. Both need a measured correction in Base.

The corner house's openings were read on its mapped walls. Both of its visible corners fall within 0.15 m of the photo. The generated green shutters, plain windows, pipes and tiled eave on those two faces are off.

**Inferred:** everything behind the gate. No photo shows it. The aerial shows the lane running straight along the south houses to a cross passage about 26 m away, with a planted garden on its north side. So the crazy paving carries on to that passage and across it, and a clipped hedge stands along the garden edge. The hedge's height is a guess. The floor is level with the pool deck. The laser survey has it 0.05 to 0.15 m lower near the gate and up to about 0.3 m higher towards the passage.

## The floor under your feet

`world.ownFloor` is new. It marks ground that Afterlight draws itself but where Base's collision still decides who may pass. It covers the lawn, path, lane and the crossing at its far end.

## What visitors can no longer reach

An earlier version of this page said nothing was cut off. That was wrong. Compared with main, cell by cell, visitors lose about 120 m² and gain none:

| Closed on purpose | Area | Why |
| --- | --- | --- |
| The north row's raised patios, x −180.6 to −164.8 | 62 m² | Private terraces behind a plinth and hedge. On main, visitors could climb in at either end and stood on the raised aerial sheet |
| The garden court behind the side door, the hedge along the lane, and the new walls, bed and steps | 58 m² | Private garden and solid things |

No public route crosses either. The path below the plinth stays open, and the lane still leads through to the cross passage and out both ways. No open ground is sealed off by this work.

## Checks

`node scripts/check_afterlight_walks.cjs isabel-gate` builds the real meshes and tests:

- the visitor's own controller walks from the pool path down the lane to the crossing and back, inside `data/walkable_boundary.json`, never on the aerial sheet
- 1.4 m stays clear through the gate
- the drawn paving is within 30 mm of the walked height
- from the pool path and from three places in front of the gate, no line of sight through it meets bare ground or the aerial sheet
- every cell of the private ground is closed, no open ground is sealed off, and the crossing leads out both ways
- the five photographed openings are there, with nothing generated left on either face
- every piece rests on the ground or another piece, the creeper is rooted in its bed, and leaves are on branches
- placed things do not overlap, and no older prop or house detail cuts through them
- a lifted piece, a shifted bed and a stray sill are all caught
