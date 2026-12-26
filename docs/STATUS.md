# Status

Kept by the coordinator ([WORKFLOW.md](WORKFLOW.md)). Area progress is in the table in [ELENA_STANDARD.md](ELENA_STANDARD.md).
Updated 26 December 2026. The coordinator is not scheduled yet.

## Being worked on

| Piece | Area | Where | State |
|---|---|---|---|
| Elena tunnel in the 3D model | elena | #509 | Merged 26 December; approved for appearance and structure, positions not proven |
| Pintor Picasso and the car park: the finish from #500 and #502, which had only reached the old Afterlight branch | picasso | `claude/youthful-dijkstra-yioq8z` | Being checked against the photos |
| House fronts traced from the photos, in Afterlight | south-pool | same branch, after Picasso | Next |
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

## Parked

| Piece | Why | Needs |
|---|---|---|
| Garden-door bed soil, Cervantes | Two failed reviews | Photo request logged |
| Six wall gaps, Cervantes | No camera is accurate enough to move a wall end | Photo requests logged |

## For Dave

- How often the coordinator should run. Run 1 suggests one piece a day at most.
- GitHub does not run `npm run test:layout`, so a fault it catches reached `main` with every check green (#504). Add it?
- Pull requests nobody has touched for over two weeks, to close or revive: #108, #169, #184, #302, #322, #358, #366, #368,
  #371, #376.
- 65 tasks in `data/build_queue.json` say "in progress". Those with no open branch or pull request should go back to open.
- The live site publishes only when `gh-pages` is quiet: every preview push cancels the publish in progress. With several
  sessions pushing on 25 December it ran about 20 minutes behind. More builders will make this worse.
