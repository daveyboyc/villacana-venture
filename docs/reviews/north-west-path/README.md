# North Pool · west path, curved wall and terrace floor · #815

The west side of the pool, below and on the raised terrace. Before, a dead band beside the pool deck cut the path off and showed the raised aerial sheet. The terrace was crazy paving from end to end.

Open [the path](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=NP11) once merged.

| View | Before and after, same camera |
| --- | --- |
| Eye level on a phone, from the path (no photo from there) | ![Path](path.jpg) |
| IMG_2204 and IMG_2206, through their solved cameras | ![From the roof](roof.jpg) |
| The terrace floor from above the hedge, for checking only | ![Terrace floor](terrace.jpg) |

## Inventory

| In IMG_2204 and IMG_2206 | Built | Basis |
| --- | --- | --- |
| Crazy-paved path along the foot of the wall, lawn beside it | Yes, and open to walk | Existing outlines in `data/ground_plan_north_pool.json` |
| One smooth curved white wall with a rounded top | Yes | A curve through the mapped points in `data/raised_terraces.json`. It bows out 30 mm at most |
| Round no-dogs sign north of the stair | Yes | Two solved cameras. 0.92 m along edge 7, 0.64 m up, 0.21 m across. Estimated |
| Lawn behind the hedge, from the south end to the head of the stair | Yes | Estimated |
| Square-tiled terracotta patio under the dining set | Yes | Estimated. 3.1 m along the house, right and front margins read from the photos |
| Crazy paving in front of the balcony house and on to the north | Yes, kept | Its front edge is estimated |
| Rounded bush between the two patios, shrubs and blue cover at the south end | No | Left for a planting pass |
| Glass pool screen | No | Outside this piece |

## Positions

The terrace outline has not moved and no `data/` file changes, so the placement gate needs no new estimate record. The new floor edges are **estimates**, kept in `src/pilot/areas/NP5/plan.ts`.

- **How they were read.** Floor corners in both photos were cast through the solved cameras onto the terrace level. The two sets disagree by up to 3 m in raw position, so they were compared by their distance from the photographed stair head. That leaves 0.6 to 1.6 m between them. The floor edges run parallel to the house front in both.
- **Known misfit.** The mapped terrace is shallower than the photos show. The lawn between the stair and the stone is 0.4 to 1.2 m deep here, against 1.2 to 2 m photographed. The patio front stands 1.8 m nearer the pool than the stone's edge, against about 0.4 m. It follows the modelled dining set, which was already moved in to clear the terrace's estimated west end.
- **Open.** `north-west-terrace-extents` stays open. The photos also put the wall's foot 1 to 2 m nearer the pool than the map. Both need a measured correction, helped by the photos asked for in `north-west-stair-views`.

## Closed on purpose

The terrace and its stair are closed from every side. On main the fault check could reach four cells of the stair, 0.64 m², but not the terrace itself. The west house's garden and the walled patio stay closed.

The lawn south of the deck, behind the hibiscus hedge, is **not** part of this. It looked like the same dead band. In Afterlight a continuous hedge and a white wall stand between it and the path, and most of it is drawn as bare earth. IMG_2206 and IMG_2208 show gaps in the hedge there, so it needs the hedges and that wall retraced first.

## Checks

- `scripts/check_west_path.cjs` walks the path, checks the wall, sign and floor finishes, and scans the whole terrace to confirm it is closed. It runs with the Afterlight walks.
- `npm run check:afterlight` flagged three new items, all intended and recorded in `scripts/faults/exceptions.json`: the sign is fixed to the wall rather than standing on the ground, the terrace stair is closed, and the west house's garden gate is closed. A reviewer should judge those three.
- Results for the exact revision are in the checkpoint and comments on #815.
