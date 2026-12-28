# Resort evidence refresh · #688

Changing foliage and the concurrent Play Notes update changed the input hashes used by the [resort register](../../coverage/whole-resort/README.md). The capture revision is `948c83a6005bd2e1c08a6ef73adc9a5f51b37ef8` on main `1210db6`. The interim observations on `318f5a4` preceded the Play Notes merge and are excluded from the published coverage reports. See the new [routes and matched views](coverage/README.md) and [North Pool comparison](README.md).

## Base

The normal exporter observed crossed cards. A second local run waited for six instanced meshes named `plant:banana` before the Details scan. Both runs use the same exporter and scanner. The loaded model run supplies the committed summary and the full local input for the combined report. The transient full ledgers remain outside Git.

| Initial display | Components | Layout instances | Details instances | Previous key | Current key |
|---|---:|---:|---:|---|---|
| Crossed cards | 16,804 | 7,183 | 1,008,360 | 0dea43f2 | 548db6fe |
| Loaded models | 16,808 | 7,183 | 1,008,364 | bc4dd1d1 | d49d2972 |

For each observation, hashing a comparison copy of the full ledger with the earlier input digest reproduced the entire earlier inventory key. The [current keys](../../coverage/report/inventories.json) use the unmodified fresh observations. As a separate control, a fresh loaded scan on `4b29f8b` reproduced the published [#568](https://github.com/daveyboyc/villacana-venture/pull/610) report and its 19,319-row register in a clean worktree.

## Full report comparison

The [combined report](../../coverage/report/summary.md) on `5d22a5c` passed validation using the current loaded inventory. Comparison against the independently reproduced report on `4b29f8b` found identical summaries, findings, problems, gaps, camera convention and datum. Only the capture field on the ten camera records changed among 19,319 records. The detailed route traces, browser profiles, capture path, source headers and evidence fingerprints reflect the new observations. The eight route outcomes and issue classes are unchanged. The [register](../../coverage/whole-resort/README.md) still reports incomplete coverage. No change to ownership assignments, test thresholds or repair priorities.

Independent review verified all 46 capture hashes per revision, with 22 changed hashes among the ten camera records. The promenade exit sample landed on the adjacent barraka apron instead of the stamped walk. Both still report the interruption. The two profile cold loads rose from 22.0 to 29.2 seconds and 10.7 to 14.1 seconds. Longest loading veils rose from 45.0 to 51.7 seconds and 37.4 to 48.1 seconds. Software rendering shared CPU time with other probes. These measurements are unsuitable for attributing a change to the foliage or predicting phone speed. Follow up under #573 with controlled device runs.
