# Status

Kept by the coordinator ([WORKFLOW.md](WORKFLOW.md)). Area progress is in the table in [ELENA_STANDARD.md](ELENA_STANDARD.md).
Updated 25 December 2026. The coordinator is not scheduled yet.

## Being worked on

| Piece | Area | Where | State |
|---|---|---|---|
| Elena tunnel in the 3D model | elena | branch `local/elena-walkway`, not pushed | Returned twice, second fixes built; waiting for the third check. Placement check red |
| Ground levels | middle-pool | #491 | Merged 25 December |
| House fronts on blank blocks, Afterlight | eva, seaward-lanes, paseo | #494 | Open |
| Path between the junction lawns | elena, cervantes | branch `claude/charming-hopper-4e63jr` | Approved with notes; placement check red |
| Approval for measured heights | checks | branch `claude/height-approval` | Draft, no tests yet; the path above waits for it |

## Next

1. Notes 1, 2 and 5 below, once the tunnel session finishes: they are all at the tunnel's north end.
2. Note 3, the enclosed patio: trial run in progress on `claude/elena-raised-patio`. #499 held only its photo notes.
3. The rest of the Elena inventory.

## Notes

| # | Note | Said | State |
|---|---|---|---|
| 1 | `2026-12-19T19-20-30Z_elena-north_f070` | Looks like floating objects; should have solid corners | Open. Built: solid piers, and the walls and house fronts beside the arch reach the ground. `after-note-1.jpg` in `docs/reviews/elena-walkway-standard/` waits for the verifier |
| 2 | `2026-12-19T19-20-47Z_elena-north_xs6b` | Missing planters and plants | Open, not started. Photos show kerbed shrub beds, climbers and white planters along that wall; next piece |
| 3 | `2026-12-23T12-22-14Z_elena-north_9v5v` | Should be an enclosed patio, with large double doors from the ground where the windows are | Open |
| 4 | `2026-12-23T12-33-41Z_elena-north_6gs1` | Sync test only | Closed, no change asked for |
| 5 | `2026-12-24T20-22-45Z_elena-north_6ew7` | Why is the top of the entrance floating? | Open. Built: the arch stands on full piers with solid side walls. `after-note-5.jpg` waits for the verifier |
| 6 | `2026-12-24T20-23-47Z_elena-north_fklb` | The model does not match Afterlight; it should be its clay version | Answered by ELENA_STANDARD.md; open until the tunnel matches. `after-note-6.jpg` waits for the verifier |

## Parked

| Piece | Why | Needs |
|---|---|---|
| Garden-door bed soil, Cervantes | Two failed reviews | Photo request logged |
| Six wall gaps, Cervantes | No camera is accurate enough to move a wall end | Photo requests logged |

## For Dave

- AGENTS.md says a red placement check does not hold up a merge, and also that any failed check does. The stricter rule is
  being followed, so shape changes with only estimated positions cannot merge.
- Pull requests nobody has touched for over two weeks, to close or revive: #108, #169, #184, #302, #322, #358, #366, #368,
  #371, #376.
- 65 tasks in `data/build_queue.json` say "in progress". Those with no open branch or pull request should go back to open.
- The live site publishes only when `gh-pages` is quiet: every preview push cancels the publish in progress. With several
  sessions pushing on 25 December it ran about 20 minutes behind. More builders will make this worse.
