# Status

Kept by the coordinator ([WORKFLOW.md](WORKFLOW.md)). Area progress is in the table in [ELENA_STANDARD.md](ELENA_STANDARD.md).
Updated 26 December 2026. The coordinator is not scheduled yet.

## Being worked on

| Piece | Area | Where | State |
|---|---|---|---|
| Elena tunnel in the 3D model | elena | #509 | Merged 26 December; approved for appearance and structure, positions not proven |
| Pintor Picasso and the car park in Afterlight | picasso | #516, #519 | Merged 26 December; approved against 11 photos, planting estimated by eye. Still short: office front and sign style (IMG_3098), palms and cars close up |
| House fronts from the photos, in Afterlight | south-pool | `claude/youthful-dijkstra-yioq8z` | #525. West and east rows approved; far north row sent back (doors stand above the drawn lawn), being fixed. Inventory in `docs/reviews/pilot/L3/FRONTS.md` |
| Ground levels, paths, north-west corner | middle-pool | #491, #497, #501, #504 | Merged 25 December |
| Triangular lawn, north path and its hedge | middle-pool | #508 | Merged 26 December |
| Lawn and tiled patios in front of the north row; duplicate wall retired | middle-pool | #511 | Merged 26 December; positions are estimates |
| Clean white walls in Afterlight: stains, damp, flaking and grime taken out of the shared wall paint | all areas | branch `claude/afterlight-middle-pool-1798276835` | Being checked against the photos |
| North side of the middle pool in Afterlight, drawn from the model's path, lawn, patio, wall and hedge shapes | middle-pool | branch `claude/afterlight-pool-north-1798277912` | Built; waiting for a verifier |
| Middle pool house fronts in Afterlight, side by side with the photos | middle-pool | same session, after the north side | Next |
| House fronts on blank blocks, Afterlight | eva, seaward-lanes, paseo | #494, brought to `main` by #498 | Live |
| Path between the junction lawns | elena, cervantes | branch `claude/charming-hopper-4e63jr` | Approved with notes; placement check red |
| Approval for measured heights | checks | branch `claude/height-approval` | Draft, no tests yet; the path above waits for it |

## Next

1. The next Afterlight area in the ELENA_STANDARD.md table that nobody is working on.
2. The raised patio by the Elena gateway (note 3) in Afterlight; Base has it since #503.

## Answered by Dave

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

## Known shortfalls in live Afterlight areas

Found by the reviewers and not yet fixed. Views open with `/afterlight?cam=<id>`; code is in `src/pilot/areas/<area>/`.

| Area | View | What still falls short | Photo |
|---|---|---|---|
| Picasso (X3) | X3E | Office sign should be pale letters on dark tiles over an arched entrance; the front is mostly bare | IMG_3098 |
| Picasso (X3) | X3A | Hedge runs about 0.3 m past the planter's east end, with a see-through slit there | IMG_2444 |
| Picasso (X3) | X3G | Road edge beside the hedge is lumpy | IMG_3124 |
| Picasso (X3) | X3J | The photographed garden wall on the left is missing | see `src/pilot/areas/X3/README.md` |
| Picasso (X3) | X3C, X3K, X3L | Barrier arm colours; drain grate pattern is finer in the photo; the X3L drain ends in a blunt step | IMG_2613 |
| Picasso (X3) | all | Palms, plane trees and cars are simple close up; leaves cover part of the Calle de Juan Gris sign | |
| South pool (L3) | L3W, L3G | Flower beds by the arcade path are not where the photos show them (older lawn data); west row roofs 0.2-0.3 m high | IMG_2642, IMG_2645 |
| South pool (L3) | L3E | Turret shutters all closed, some open in the photo; yuccas, bollard lights and garden furniture not built | IMG_3034 |
| South pool (L3) | L3N | Houses north-east of the lawn and the unphotographed row ends keep generated fronts | needs photos |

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
