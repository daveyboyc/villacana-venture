# Status

Kept by the coordinator ([WORKFLOW.md](WORKFLOW.md)). Area progress is in the table in [ELENA_STANDARD.md](ELENA_STANDARD.md).
Updated 26 December 2026. The coordinator is not scheduled yet.

## Being worked on

| Piece | Area | Where | State |
|---|---|---|---|
| Elena tunnel in the 3D model | elena | its own session | With a verifier |
| Ground levels | middle-pool | #491 | Merged 25 December |
| House fronts on blank blocks, Afterlight | eva, seaward-lanes, paseo | #494 | Open |
| Path between the junction lawns | elena, cervantes | branch `claude/charming-hopper-4e63jr` | Approved with notes; placement check red |
| Approval for measured heights | checks | branch `claude/height-approval` | Draft, no tests yet; the path above waits for it |

## Next

1. Notes 1, 2 and 5 below, once the tunnel session finishes: they are all at the tunnel's north end.
2. The rest of the Elena inventory.

## Answered by Dave

- 25 December: a PR may merge with only the placement check red, under the limits in AGENTS.md (Merging).

## Notes

| # | Note | Said | State |
|---|---|---|---|
| 1 | `2026-12-19T19-20-30Z_elena-north_f070` | Looks like floating objects; should have solid corners | Open, tunnel |
| 2 | `2026-12-19T19-20-47Z_elena-north_xs6b` | Missing planters and plants | Open, tunnel |
| 3 | `2026-12-23T12-22-14Z_elena-north_9v5v` | Should be an enclosed patio, with large double doors from the ground where the windows are | Built on #503, parked: see below and run 1 in [RUN_LOG.md](RUN_LOG.md) |
| 4 | `2026-12-23T12-33-41Z_elena-north_6gs1` | Sync test only | Closed, no change asked for |
| 5 | `2026-12-24T20-22-45Z_elena-north_6ew7` | Why is the top of the entrance floating? | Open, tunnel |
| 6 | `2026-12-24T20-23-47Z_elena-north_fklb` | The model does not match Afterlight; it should be its clay version | Answered by ELENA_STANDARD.md; open until the tunnel matches |

## Parked

| Piece | Why | Needs |
|---|---|---|
| Garden-door bed soil, Cervantes | Two failed reviews | Photo request logged |
| Raised patio beside the Elena gateway, #503 | Two failed reviews; the patio floor draws over the steps | Dave's go-ahead for a third round; no photo needed for this fault |
| Six wall gaps, Cervantes | No camera is accurate enough to move a wall end | Photo requests logged |

## For Dave

- #503, the raised patio: a third round to fix the floor drawn over the steps, or leave it parked?
- How often the coordinator should run. Run 1 suggests one piece a day at most.
- GitHub does not run `npm run test:layout`, so a fault it catches reached `main` with every check green (#504). Add it?
- Pull requests nobody has touched for over two weeks, to close or revive: #108, #169, #184, #302, #322, #358, #366, #368,
  #371, #376.
- 65 tasks in `data/build_queue.json` say "in progress". Those with no open branch or pull request should go back to open.
- The live site publishes only when `gh-pages` is quiet: every preview push cancels the publish in progress. With several
  sessions pushing on 25 December it ran about 20 minutes behind. More builders will make this worse.
