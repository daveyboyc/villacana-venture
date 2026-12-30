# WIP · North Pool, west path and curved wall

Handoff note, 30 December 2026. Unfinished, no PR. Branched from main at `74ab988a`. Replace this file with the review README when the group is finished.

## Done

- **Path:** the paving and lawn west of the pool are walkable again and drawn at their own level. Before, a dead band along the pool deck's west edge (x about -185.4) cut them off and showed the raised aerial sheet. See `westPath` and `westOnly` in `src/pilot/areas/NP5/plan.ts`.
- **Wall:** the terrace's front wall is one smooth curve through the mapped outline in `data/raised_terraces.json`, in place of straight boxes. The outline has not moved.
- **Plaster:** the shared stucco takes along-the-wall coordinates on curved walls (`CURVED_SEED` in `surfaces.ts`), because the normal-based mapping smeared.
- **Sign:** round no-dogs sign on the wall.
- **Camera and check:** NP11, and `scripts/check_west_path.cjs`, registered as `west-path` in the Afterlight walks and CI.

## Tested

- Typecheck is clean and `check_west_path` passes: 1,000 cells, narrowest way 4.35 m.
- The check was seen to fail when the wall is wound inside out and when the terrace floor pokes through the wall.
- `roof.jpg`, `path.jpg` and `south.jpg` here show before and after with the current code.

## Not tested or not done

- Never run in CI. Not run on this commit: production build, placement gate, geometry check, layout test, boundary checks, the other Afterlight walks, and the 120 North Pool review captures. The stair and west views should change.
- `surfaces.ts` is shared, so protected views need comparing with main.
- Reachable cells have not been compared with main. Do this: #802 failed review for missing it.
- No review README, STATUS or RUN_LOG entry, and no independent review.
- Main has moved on. Merge it first. Expect small conflicts with #802 in `afterlight.yml`, `check_afterlight_walks.cjs`, `area.ts` and `world.ts`; keep both sides.

## Photos used

- IMG_2206 and IMG_2204, through their solved cameras. Both stand at the same roof station, so together they fix direction, not depth.
- They put the sign about 0.92 m along edge 7 of the outline and 0.59 to 0.69 m up, about 0.21 m across. Graded estimated.
- They also show the wall's foot 1 to 2 m nearer the pool than the mapped outline. That matches the open discrepancy `north-west-terrace-extents` and needs a measured correction.

## Left out

- The terrace's own lawn and terracotta patio, still drawn as crazy paving.
- The terrace and its stair stay closed to visitors, as decided earlier.
- The lawn behind the hibiscus hedge, south of the deck, is still cut off by the same kind of dead band.
