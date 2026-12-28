# Resort evidence refresh · #688

Changing foliage and the concurrent Play Notes update changed the input hashes used by the [resort register](../../coverage/whole-resort/README.md). The capture revision is `948c83a6005bd2e1c08a6ef73adc9a5f51b37ef8` on main `1210db6`. The interim observations on `318f5a4` preceded the Play Notes merge and are excluded from the published coverage reports. See the new [routes and matched views](coverage/README.md) and [North Pool comparison](README.md).

## Base

The normal exporter observed crossed cards. A second local run waited for six instanced meshes named `plant:banana` before the Details scan. Both runs use the same exporter and scanner. The loaded model run supplies the committed summary and the full local input for the combined report. The transient full ledgers remain outside Git.

| Initial display | Components | Layout instances | Details instances | Previous key | Current key |
|---|---:|---:|---:|---|---|
| Crossed cards | 16,804 | 7,183 | 1,008,360 | 0dea43f2 | 548db6fe |
| Loaded models | 16,808 | 7,183 | 1,008,364 | bc4dd1d1 | d49d2972 |

For each observation, hashing a comparison copy of the full ledger with the earlier input digest reproduced the entire earlier inventory key. The [current keys](../../coverage/report/inventories.json) use the unmodified fresh observations. As a separate control, a fresh loaded scan on `4b29f8b` reproduced the published [#568](https://github.com/daveyboyc/villacana-venture/pull/610) report and its 19,319-row register in a clean worktree.
