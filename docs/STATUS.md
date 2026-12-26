# Status

Kept by the coordinator ([WORKFLOW.md](WORKFLOW.md)). Area progress is in the table in [ELENA_STANDARD.md](ELENA_STANDARD.md).
Updated 26 December 2026. The coordinator is not scheduled yet.
Taking over in another tool? Read [START_HERE.md](START_HERE.md) first.

## Being worked on

| Piece | Area | Where | State |
|---|---|---|---|
| Elena tunnel in the 3D model | elena | #509 | Merged 26 December; approved for appearance and structure, positions not proven |
| Pintor Picasso and the car park in Afterlight | picasso | #516 | Merged 26 December; approved against 11 photos, planting estimated by eye. Fixes to the long wall, hedge planter, drain and office sign follow |
| House fronts round the south pool, in Afterlight | south-pool | #525 | Draft; waiting for a verifier. What is left is in its description |
| Raised patio by the Elena gateway (note 3), in Afterlight | north-pool | #523 | Draft; second round. What is left is in its description |
| Ground levels, paths, north-west corner | middle-pool | #491, #497, #501, #504 | Merged 25 December |
| Triangular lawn, north path and its hedge | middle-pool | #508 | Merged 26 December |
| Lawn and tiled patios in front of the north row; duplicate wall retired | middle-pool | #511 | Merged 26 December; positions are estimates |
| Clean white walls in Afterlight: stains, damp, flaking and grime taken out of the shared wall paint | all areas | #517, merged with #521 | Merged 26 December; approved after merging. Rough midday plaster it flagged is fixed with the west fronts |
| North side of the middle pool in Afterlight, drawn from the model's path, lawn, patio, wall and hedge shapes | middle-pool | #521 | Merged 26 December; approved after merging, with follow-ups at the gate corner, wall end and east end |
| Middle pool house fronts, west side: traced doors, windows, tiled balcony, flat tops and climbers | middle-pool | #524 | Merged 26 December; approved with follow-ups, listed under Middle pool below |
| Middle pool house fronts, south and east sides | middle-pool | #522 | Merged 26 December; one broken window, listed below |
| House fronts on blank blocks, Afterlight | eva, seaward-lanes, paseo | #494, brought to `main` by #498 | Live |
| Path between the junction lawns | elena, cervantes | branch `claude/charming-hopper-4e63jr` | Approved with notes; placement check red |
| Approval for measured heights | checks | branch `claude/height-approval` | Draft, no tests yet; the path above waits for it |

## Next

1. The next Afterlight area in the ELENA_STANDARD.md table that nobody is working on.
2. The middle pool list below.

## Middle pool: what is left in Afterlight

In this order. Each came from a verifier comparing the live version with the photos.

| What | Where | What is known |
|---|---|---|
| Broken window: a white triangle covers half the glass | South row, upper window at `u` 6.95 (`frontPlan.ts`) | The wall's own surface is drawn across the opening: `plate()` in `fronts.ts` cuts the holes with `ShapeUtils.triangulateShape`, which gets this one wrong |
| White wall shows through the left leaf of the south house's door; a thin strip with a moulded cap by its corner | West side, `u` 0.35 to 1.7 | The gate lane's end wall (`areas/W2`, mesh `W2-lime`) stands 2 to 3 cm in front of the new wall, up to 6.2 m |
| Lanterns should be ornate and white, roof tiles more mottled, the corner climber wider | West side, `westFronts.ts`, `data/middle_pool_west_fronts.json` | IMG_2245, IMG_2679, IMG_2680 |
| Bare earth and an exposed wedge by the patio steps; no low white wall in front of the northern hedge | West side | IMG_2680 shows wall, hedge and lawn |
| Stone should wrap the gate corner about 3 m before the lawn's point | (-138.4, 82.6), view H15 | IMG_2331, IMG_2714; `data/ground_plan_middle_pool.json` |
| The low white wall should taper almost to the ground at the gate, and run as a smooth curve | North side, `data/raised_terraces.json` | IMG_2714 |
| Bare brown strips and the abrupt path end; two birds-of-paradise the photos do not show | (-126.4, 82.3), (-125 to -124, 82.4), (-119, 83.5); plants at (-123.85, 81.3), (-121.22, 81.9) | IMG_2505, IMG_2679 |
| Glass fence round the pool | Whole pool | The biggest gap left. Not started |
| Low wall and hedge right of the north-west gate, bollard light, bin | North side | IMG_2331 |
| House fronts on the north row | North side | Not started; west, south and east are done |

Smaller faults seen elsewhere:

- Faint tan flecks on upper walls at golden hour, all areas. Dave wants the walls clean and white.
- Small dark vertical marks on the Calle Jorge planter walls (view J2, IMG_2182, IMG_2230).
- `scripts/pilot_MP1_route.cjs` fails near (-137.6, 89.0) and (-135.8, 100.2). It is not one of the walks GitHub runs.
- `scripts/test_photo_coverage.py` fails on `main`, because `public/photo-coverage.json` is out of date.
- `limewash()` in `render/materials/weathering.ts` is unused, and would bring stains back if used.

## Answered by Dave

- 25 December: walls stay clean and white like the photos: no stains, damp or wear, in any area.
- 26 December: all work in the repository must be able to continue later from Codex. How: [START_HERE.md](START_HERE.md).
- 26 December: build in Afterlight first; correct Base only where the area being built needs it (AGENTS.md, Current focus).
- 25 December: a PR may merge with only the placement check red, under the limits in AGENTS.md (Merging).
- 26 December: people use two pages, Base and Afterlight, and Base opens with details by default (#514).

## Notes

| # | Note | Said | State |
|---|---|---|---|
| 1 | `2026-12-19T19-20-30Z_elena-north_f070` | Looks like floating objects; should have solid corners | Closed: solid piers, and the walls beside the arch reach the ground. Verifier compared the same view, `after-note-1.jpg` in `docs/reviews/elena-walkway-standard/` |
| 2 | `2026-12-19T19-20-47Z_elena-north_xs6b` | Missing planters and plants | Paused 26 December: Base only, and Afterlight already has planting there. Photos show kerbed shrub beds, climbers and white planters along that wall |
| 3 | `2026-12-23T12-22-14Z_elena-north_9v5v` | Should be an enclosed patio, with large double doors from the ground where the windows are | Built in #503, approved on the third check; estimated positions. Still open to the west (photo request `north-pool-gateway-patio-west`), and not in Afterlight yet. See run 1 in [RUN_LOG.md](RUN_LOG.md) |
| 4 | `2026-12-23T12-33-41Z_elena-north_6gs1` | Sync test only | Closed, no change asked for |
| 5 | `2026-12-24T20-22-45Z_elena-north_6ew7` | Why is the top of the entrance floating? | Closed: the top rests on full piers and side walls. Verifier compared the same view, `after-note-5.jpg` |
| 6 | `2026-12-24T20-23-47Z_elena-north_fklb` | The model does not match Afterlight; it should be its clay version | Answered by ELENA_STANDARD.md; open. The tunnel now corresponds; still missing around it: lantern by the arch, planting and climbers on both sides, window grilles |

## Parked

| Piece | Why | Needs |
|---|---|---|
| Garden-door bed soil, Cervantes | Two failed reviews | Photo request logged |
| Six wall gaps, Cervantes | No camera is accurate enough to move a wall end | Photo requests logged |

## Unfinished work from closed pull requests

Closed on 26 December at Dave's word, to leave one copy of each page online. None of this is on `main`. Nothing was deleted:
each branch is still there, and `git fetch origin pull/<number>/head` gets the same commits. Bring over the useful part on a
new branch from `main` rather than merging the old one, check it against the photos as usual, and delete its row here.

| Work | Area | From | What is there, and what it still needs |
|---|---|---|---|
| Car park in Afterlight: four parked cars, wire panels in the hedge, path lights, planting | dali | #435, `pilot/issue-434` (`src/pilot/areas/D2P/`), issue #434 | Positions are estimates. Browser check, comparison with the photos and final review never done |
| North patios, planting and wall gaps by the north gate, in Afterlight | elena, north-pool | #460, `pilot/issue-449` (`src/pilot/scene/northPatios.ts`, `foliage.ts`), issue #449 | Held at photo review; frontage details provisional. Compare with the raised patio (#503) and the walls now on `main` first |
| Pair of showers and the lawn hatch, in Afterlight | north-pool | #466, `pilot/issue-451` (`src/pilot/scene/pool.ts`, `poolKit.ts`), issue #451 | Held at photo review. The east shower was left out because it would stand in the pump. Its pool survey is in `docs/reviews/pilot/NorthPool/` |
| Restaurant rooms scaled to the floors Dave marked | main-pool | #371, `cursor/fix-restaurant-extents-a0e9` | Follows Dave's comments on the plan. Outside unchanged. Needed when the restaurants are built in Afterlight |
| White-kerbed bed under the west windows | elena | #376, `loop/2026-12-09-elena-north-west-lower-bed` | Base only, estimated to 0.5-1 m. See note 2: check what Afterlight has there first |
| Phone touch: twist turns with the fingers, one finger always pans, no pull-to-refresh | Base | #358, `cursor/mobile-touch-camera-controls-ea90` | Small. Try it on a real phone; `test_mobile_browser.cjs` failed on `main` in a local run on 26 December |
| Shorter photo request list, with the spots shown in 3D | Base | #302, `feat/photo-requests-list-and-inspect` | Checked when written; written before the Base and Afterlight pages, so expect conflicts |
| Bluer daylight sky | Base | #322, `fix/bluer-daylight-sky` | Three colours in `src/backdrop.ts` and `src/slice.ts`. Dave's taste to decide |
| 52 north pool differences from IMG_2204 to 2206, and a tool that turns a photo pixel into a map position | north-pool | #184, `claude/zealous-galileo-4auuev` | Paused on 1 November; the pool has been rebuilt since. Recheck each difference before copying it to `data/discrepancies.json` |
| Check for stacked ground surfaces, patio floors and unclosed patios | checks | #368, `cursor/ground-surface-conflicts-df2a` | `geometry_check.py` now covers clashing surfaces. What it lacks is the test that a patio is closed on every side |
| Patrol of eight areas with a replay page | checks | #471, `feat/phase4` | Written for the shared page, which visitors no longer see. The routes and wall scan could be reused for Afterlight |

## For Dave

- How often the coordinator should run. Run 1 suggests one piece a day at most.
- GitHub does not run `npm run test:layout`, so a fault it catches reached `main` with every check green (#504). Add it?
- 65 tasks in `data/build_queue.json` say "in progress". Those with no open branch or pull request should go back to open.
- Every push to `gh-pages` now waits while a live-site update is publishing (`scripts/gh_pages_wait.py`), so previews no
  longer cancel it. A publish still takes about five minutes because the branch is 2.6 GB: each preview is a full 330 MB copy
  of the site. Closing the old pull requests above would remove theirs.
