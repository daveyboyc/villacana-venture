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

## Second review, 29 December 2026

The merged version (`d5f70ce4`) was refused for first use, before any height had been approved with it:

- A merged height approval went stale at the feature's next edit and could then never be cleared. It now lapses.
- Only the ground sheet was refused as a hidden surface, though six other pairs of surfaces are drawn one over the other, and
  open ground with nothing on it was refused too. The evidence now records what is drawn above each spot, and that decides.
- One measurement could serve two heights if they were put in separate records. That is refused.
- A reversed outline passed beside an approved height, and a review `id` that was not text crashed the check.

The third review refused that repair (`534adcaa`) too: putting a corrected height back to its old value revived the old, lapsed
approval. An approval now covers only the pull request that brings it. A camera foot hidden by paving also passed when the measured
object itself was listed first, and a thick slab was judged by its underside alone. Both are refused.

The fourth review (`b7dff6e8`) found that a foot directly under a wall still passed, because the paving stops at the wall's face and
only hidden ground is drawn beneath it; the foot must now stand beside the object. It also found that `placement_packet.py` gave a
feature another fingerprint than the graph for most features, so a record made from its template never matched. It now agrees.

The fifth review (`d342a861`) refused both routes for one cause: the second repair had let open ground through as a reference. Over
the resort the survey stands 5.06 m (median) above open base ground but 4.77 m above paving, so open ground reversed the Elena path's
answer, and a foot on a bare strip beside a wall was 0.15 to 0.4 m too low. The ground sheet is refused everywhere again. Features
that meet only bare ground must wait for another method.

Each has a test. `elena-path-trial.json` was written by the first version and lacks the new `above` list, so it would be refused.
