# North Pool · the alley gate · #801

One junction: where the north alley meets the pool path. Before, Afterlight drew bare ground between the houses under a thin hoop on two posts.

Open [the alley](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=NP8) or [the pool side](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=NP9) once merged.

| Photo | Before and after, same camera |
| --- | --- |
| IMG_3164, IMG_3165 | ![Alley](alley.jpg) |
| IMG_3167, then the gate from the pool path (no photo from there) | ![Apron and pool side](pool-side.jpg) |

Photo first, then before, then after. The eye-level cameras are matched by eye. IMG_3164 to IMG_3167 are not solved.

## Inventory

| In the photos | Built | Basis |
| --- | --- | --- |
| Arched white gate, green frame, two leaves open to the pool | Yes | IMG_3165, 3166 for proportions. IMG_2204 for the crown from the pool |
| Notice above two dog signs | Yes | IMG_3166. The small print is not legible, so it is drawn as lines |
| Square clay tiles, three columns, a fourth beside the west bed, two farther in | Yes | IMG_3164 to 3166. A 0.42 m pitch is assumed |
| Aggregate margins, dark grey on the west and a duller warm grey on the east | Yes | IMG_3164, 3165 |
| White beds with strap leaves, a jade plant, the old bougainvillea | Yes | IMG_3164, 3165. Species of the strap leaves unknown |
| Two tiled steps on the west wall | Yes | IMG_3165. The door they serve is out of frame, so none is drawn |
| Barred windows with clay sills, one each side of the bay | Yes | IMG_3165, 3166 |
| Stone apron, six burgundy covers | Yes | IMG_3167 |
| Clay-topped box and a tiled step against the terrace wall | Yes | IMG_3167 |
| Barred windows farther up, one each side, with the shuttered window set above the clay sill | Yes | IMG_3164. Placed by eye between the beds. The west one's shutters are out of frame and copied from the east one |
| Glass pool screen, hedge on the terrace wall | No | IMG_3167. Outside this junction |

Generated windows, sills, green shutters and a wall vent are switched off on the ground floor of both alley walls. Upper windows are unchanged, because no photo shows them.

## Positions and levels

Everything here is **estimated**. Wall lines, terrace, plinth and the arch's east foot come from the existing data and are unchanged. The floor follows the national laser survey along the centre line: 0.57 m above the pool deck at the far end, 0.09 m at the gate, level with the deck at the path.

`data/north_pool_frontages.json` still gives Base the hoop, 2.9 m high and 1.85 m wide. The photos suggest about 2.4 m high and wall to wall. That needs a measured correction with its own review, so Base is untouched.

Afterlight's H10 cites IMG_3165 for the Calle Elena gate. The photo's position, heading and contents all show this alley. H10 is a protected view and is unchanged.

## Checks

`node scripts/check_afterlight_walks.cjs north-alley` builds the real meshes and tests:

- the visitor's own controller walks the lane both ways, inside `data/walkable_boundary.json`
- at least 0.9 m stays clear at every 0.1 m
- the drawn floor is within 30 mm of the walked height
- every piece rests on the floor or another piece, and every leaf is on a branch
- beds, steps, cages, covers, box and gate do not overlap
- no generated window, sill or shutter shows below 3 m on the alley walls, and no older house detail cuts through the new work
- a lifted piece, a shifted bed and the old sill that showed through the west window are all caught

The gate stays open, as photographed. The alley was already walkable, so no access changes.

## First review

[The first review](https://github.com/daveyboyc/villacana-venture/pull/801#issuecomment-8205750809) failed `38db23b8` on three points: generated windows beside the photographed ones, an old sill showing through the west window by the gate, and pale margins. All three are fixed above. The east window by the gate also hid an old window, now removed. A photo square to each wall is requested as `north-alley-walls`.

## Limits

The gate wall looks grey from the alley at midday because the sun is behind it. The photos were exposed for the shade. Lighting is shared and was left alone.
