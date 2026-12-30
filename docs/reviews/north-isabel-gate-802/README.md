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
| Arched ground-floor window left of the wall, balcony window above | No | House front. Outside this junction |
| Wide arch in the east house, feathery tree | No | `gap:north-pool-isabel-archway` stays open. The tree's trunk is hidden |

## Positions and levels

IMG_2205's camera is solved, with an uncertainty of about 0.6 m along the view. Features were cast onto the ground and onto the two wall lines. This is one camera with no aerial check, so everything is **estimated** and no `data/` outline changes. The gate line came out parallel to the mapped front of the east house, 0.8 m in front of it.

`data/raised_terraces.json` stops the plinth a metre short to keep the mapped lane clear. The photo shows it reaching the step, and the mapped Calle Isabel line runs along the lane's north wall rather than its middle. Both need a measured correction in Base.

**Inferred:** the lane behind the gate. No photo shows its floor, so it has the same crazy paving with gravel margins, between the two mapped houses. The floor is level with the pool deck. The laser survey has it 0.05 to 0.15 m lower along the lane and up to 0.35 m higher beside the north row.

## The floor under your feet

`world.ownFloor` is new. It marks ground that Afterlight draws itself but where Base's collision still decides who may pass. It covers the lawn, path and lane here. No cell that was closed on main is open now, and nothing that was reachable is cut off. The new walls, bed, steps and private patio are closed.

## Checks

`node scripts/check_afterlight_walks.cjs isabel-gate` builds the real meshes and tests:

- the visitor's own controller walks from the pool path into the lane and back, inside `data/walkable_boundary.json`, never on the aerial sheet
- 1.4 m stays clear through the gate
- the drawn paving is within 30 mm of the walked height
- every piece rests on the ground or another piece, the creeper is rooted in its bed, and leaves are on branches
- placed things do not overlap, and no older prop or house detail cuts through them
- a lifted piece, a shifted bed and a stray sill are all caught
