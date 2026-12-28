# Height approval: trial on the Elena lawn path

**Stage: tooling trial, 28 December 2026. This approves nothing.** The rule is in `docs/PLACEMENT_VERIFICATION.md`.

`elena-path-trial.json` measures `frontage_divisions.json:cervantes-lawn-door-path` before and after the unmerged Elena path
fix (commit `bbef8609`, branch `claude/charming-hopper-4e63jr`), which sets `lift` to 0.27.

| Survey zero taken from | New height misses by | Old height misses by | Result |
| --- | --- | --- | --- |
| Elena south's drawn tiles, beside the path | 0.016 m rms | 0.248 m rms | New height passes; the old one is refused |
| The ground sheet under and beside the lane | 0.292 m rms | 0.049 m rms | Wrong way round, so the rule now refuses this reference |

The tiles are drawn about 0.25 to 0.33 m above that sheet, which a visitor does not see. The path's height is therefore right relative to
the lane; how high the lane itself stands was not tested.

Not tested on real data: heights seen by two cameras (`raise` and the like). Those have synthetic tests only, so the first real
use needs a careful reviewer. The fix's walls and kerb still need that evidence; the survey cannot show them.
