# North Pool technical review · Wave 1 D

**Technical packet passes with a draw-call concern.** The optional control applies to `44360791fa3afbd8374daa89e3b6c0673d7c70e0` only. `python3 -B scripts/review_north.py ../D-north --check` verified the full receipt and all 120 frames. Both lights include 13 Balanced, 13 Performance and 15 portrait gates each. The other 38 frames cover H6, direct ladders and water. Poses, ordering, preset, dimensions and sample timing matched. All JPEG hashes differ from #593 at `4c5d650c`. Hashes alone cannot establish visual regressions.

| Gates across both lights | Median call change | H10 calls in either light | Median triangle change |
|---|---:|---:|---:|
| Balanced (26) | +6 | 119 → 205 | +15,589 |
| Performance (26) | +5 | 149 → 235 | −101,419 |
| Portrait Performance (30) | +4 | 98 → 158 | −273,848 |

Calls rose in every capture. H10 rose by 86 calls on desktop and 60 in portrait. Portrait H6 also rose by 61. The largest triangle increase was 16,576 at Balanced H10, about 0.23%. Performance triangles fell throughout. The reference predates intervening changes. These deltas cannot be charged to D alone. Profile H10 and H6 with inheritance on and off on the same build before extending the family. Chromium 156 portrait emulation does not establish handset FPS or frame pacing.

All six water sequences had four distinct frames at 5, 5.5, 6 and 6.5 seconds with wind 1. Adjacent desktop frames changed more in the sampled water patch than on the deck. Balanced samples show shifting caustics beside a stable rail and coping. This supports active water animation, without proving fluid motion between samples or ladder accuracy.

No North Pool shader, shared renderer or pilot scene file changed against `8cb8a4d2`. This technical verdict does not score the 82 visual gates. Record the independent visual minimum separately. Under the protected workflow a new candidate SHA needs fresh evidence.
