# Afterlight: the enclosed patio by Calle Elena's north gateway

Owner's note, left standing in the gateway: "this needs to be an enclosed patio space, where the windows are needs large
double doors from the ground". The 3D model has had it since PR #503
([what each photo shows](../elena-north-pool-patio/README.md)); this builds it in Afterlight (`src/pilot/areas/NP1`).
Not yet independently reviewed.

Positions, outlines and levels are read from the model's `data/` files; none were changed.

## Built

| Part | Photo | Notes |
|---|---|---|
| Crazy-paved floor 0.45 m up, low white walls, curved planter, rounded pier | IMG_3170, 3169, 2207 | shapes from `raised_terraces.json` |
| Three steps at the main opening | IMG_3170 | walkable |
| Second opening and its steps | IMG_3167 | walkable here, though solid in the 3D model |
| Paving at the patio's foot | IMG_3169, 2207 | was held back in Afterlight until the patio existed |
| East doors: arched, recessed, glazed, shutters folded open, dark red threshold step | IMG_3170, 2207 | |
| West doors: arched, louvred, raised surround and curved moulded hood | IMG_3169, 3167 | |
| Arched shuttered windows above: one, and a pair with a slim column | IMG_3169, 3167 | |
| White pierced lanterns, ledge between floors | IMG_3169, 3167 | |
| Clipped hedges with a few red flowers, bare climber with some magenta | IMG_3170, 3169, 3167 | |
| Yucca in a bed of lantana and agave | IMG_3170, 3169 | bed not in the 3D model yet |
| Table, six chairs, folded parasol, chiminea, path light | IMG_3170, 3169, 2207, 2208 | |

Removed from Afterlight here, because the photos show otherwise: the balconies, small window and tiled eave on this front;
the lawn, clipped block of hedge, palm and strelitzia where the patio stands; the part of the pool deck's south wall and
hedge that ran into it.

## Estimated by eye

- Front: height to its flat top (about 7.4 m, enough to hide the pitched roof behind), window sills, ledge, hood and
  pediment sizes, recess depths, lantern shape. The render stands 0.14 m in front of the model's wall line, to cover the end
  of the neighbouring roof.
- Yucca bed: position, size and number of stems.
- Second opening: two treads and the floor edge. The photos show it only from far away.
- Chairs on the house side of the table, the hedges' exact swell, and the climber's branches.

## Missing or unsure

- **West end:** no photo shows it. It is left as a plain low face with no wall, gate or hedge invented; walking stops there.
- The gateway itself was not changed. IMG_3170 shows a black iron gate and a flat-shouldered white arch, and suggests the
  gateway stands 1 to 1.5 m further west than it does now.
- The neighbouring house to the west has a timber balcony bay in IMG_3167; Afterlight still draws its generated front.
- The slatted litter bin by the yucca (IMG_3169) is not built.
- The front faces north-north-west, so it was in shade in both the midday and golden-hour renders; the photos are brighter overall.

## Pictures

Each is before, after, photo. `photo-*.jpg` stand roughly where the photo was taken (cameras by eye, not solved).
IMG_3167 was taken from a spot that lies inside a wall in Afterlight, so that comparison stands nearer the pool.
`view-*.jpg` are set views: from the gateway, the path, on the patio looking back, across the pool, each door, and the second
opening. The photo beside them shows the same part but not from the same place.
High quality, midday, rendered without a graphics card and with one exposure frame, so darker than live.

Drawing cost in these views: about 7 more draw calls (path view 233 to 240) and 5% more triangles (7.89 M to 8.31 M).
