# Height approval: trial on the Elena lawn path

**Stage: tooling trial, 28 December 2026. This approves nothing.** The rule is in `docs/PLACEMENT_VERIFICATION.md`.

`elena-path-trial.json` measures `frontage_divisions.json:cervantes-lawn-door-path` before and after the unmerged Elena path
fix (commit `bbef8609`, branch `claude/charming-hopper-4e63jr`), which sets `lift` to 0.27.

| Survey zero taken from | New height misses by | Old height misses by | Result |
| --- | --- | --- | --- |
| Elena south's drawn tiles, beside the path | 0.016 m rms | 0.248 m rms | New height passes; the old one is refused |
| The ground sheet under and beside the lane | 0.269 m rms | 0.028 m rms | Wrong way round, so the rule now refuses this reference |

The two rows use spots `r1`-`r4` and `g0`-`g2`. The tiles are drawn about 0.25 to 0.33 m above that sheet, which a visitor does not see. The path's height is therefore right relative to
the lane; how high the lane itself stands was not tested.

## Independent review

The first version (`12bab194`) was rejected on 28 December 2026. It accepted evidence measured at another value, a new field of
any size, one measurement for two fields, repeated spots that moved the average, a camera foot on the hidden ground, held-out
points with no height, and a height record that cleared a stale placement approval. Each attack is now a test that must fail.

## Limits

Not tested on real data: heights seen by two cameras (`raise` and the like). Those have synthetic tests only, so the first real
use needs a careful reviewer. The fix's walls and kerb still need that evidence; the survey cannot show them.
