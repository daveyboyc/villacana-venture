# What to repair next · #755

Builder triage on [faa99a61](https://github.com/daveyboyc/villacana-venture/commit/faa99a61fe722a7eb866b4f1bb2498756618fe0c) · [ID breakdown and lookup](owners.md) · [Historical scan](../../coverage/geometry/README.md)

The old top nine all hit the **same Dalí fence**, already owned by [#799](https://github.com/daveyboyc/villacana-venture/pull/799#issuecomment-8213359325). Keep the closed crossing closed. There is no confirmed public unlock among the four old street leads.

## Dispatch order

1. **Confirmed public obstruction first.** No new one established here. The 17.99 m Dalí segment works both ways in the coast scene. Keep the other three with the [route investigation](https://github.com/daveyboyc/villacana-venture/pull/779) below. Require public access evidence, a valid approach and a failed walk through the live scene transitions before dispatching a repair.
2. **Visible from the public path.** Replay David’s [north Elena paving note](https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes/2026-12-30T13-07-47Z_elena-north_iday) at [the marked spot](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-163.148,22.137,-30.51,-34.57&t=midday&q=performance). The ray hit `ground`, owned by site.ts. Check the paving transition with the north path owner before touching shared ground. Keep [#767](https://github.com/daveyboyc/villacana-venture/issues/767) and [#765](https://github.com/daveyboyc/villacana-venture/issues/765) with A.
3. **Calle Eva east, nearest first.** E2 and P2's house renderer own the lane views. First compare `6264501UF1366S_part2` edge 10 and its eastern return against [IMG_2677](../../../public/photos-ref/IMG_2677.jpg) and [IMG_2788](../../../public/photos-ref/IMG_2788.jpg). Look for the planted side, small high opening and shuttered corner beyond the hedge. Next compare `6365101UF1366N_part9` edges 2–5 opposite `6365201UF1366N_part1` edge 5 against [IMG_2785](../../../public/photos-ref/IMG_2785.jpg). The recessed windows, climbing plants and plain opposite wall matter more here than adding distant trees. Keep the [two Eva tree anchors](../pools-eva-800/README.md). These frontage defects fall outside the old height test.
4. **Near-path evidence checks.** Reconcile the eight `area/raised-terraces/structure` pieces with MP1 and [#806](../pools-806/README.md) at the two west hedge beds before tracing anything. Test the garden gate `6ba7b1c80d00709c3849eb53` at (−188.26, 28.50) with the North Pool owner. Its box gives no opening permission. For the four surviving registry porches run `python3 docs/reviews/gaps-755/owners.py "check porch"` and verify each public sightline before building.
5. **Scenery last.** Start with the Lisa stair and wings only if a walkable view shows them. Preserve [#796's](../north-lanes-796/README.md) Bolivia villa. Keep Gregorio, outlying outlines, #808 and unobserved tree rows off the immediate build list.

## Old street leads, replayed in both directions

Use the [published rounded endpoint pairs](../../coverage/geometry/progress.md#construction-leads), in order. For each region call `measureWorld` from [boundary_world.ts](../../../scripts/boundary_world.ts) on the dev server. Reject a start outside `world.walkable`. Otherwise aim a fresh Player at the other endpoint, advance forward at 0.05 s per step, stop within 0.10 m or on no further progress. No forced starts, regional transfers or pathfinding. These are straight local diagnostics only.

| Segment | First to second | Second to first |
|---|---|---|
| Dalí 73.49 m | Elena stopped at −140.68, 189.37 | Jorge stopped at −141.56, 187.93 |
| Dalí 17.99 m | Coast within 2 cm | Coast within 2 cm |
| Patricia 33.92 m | No valid start | No valid start |
| Guillermo 57.24 m | No valid start | Jorge stopped at −36.06, 100.26 |

The shorter Dalí line also stalls from its first endpoint in Elena and Jorge at −137.09, 196.98. This illustrates why choosing the right scene matters. All other unlisted starts were blocked. The table does not certify the approach from a named entrance or a right to enter a gate.

This refresh rechecks the archived leads and adds public photo evidence. The 17,792 candidate denominator and 16,644 unknowns in the old comparison remain historical. No new whole-resort score, route release or placement approval.

## Walkable phone views

Two E2A captures at 390 × 844, midday, performance, looking back through the gate. [Before](before.jpg) and [after the ranking edit](after.jpg) have the same scene inputs. No visual change intended. The empty grass and horizon through the gate and the repeated openings behind the hedge conflict with [IMG_2504](../../../public/photos-ref/IMG_2504.jpg).

- [First return](door.jpg) · 5 m along the E2 axis, yaw 227°, pitch −4°. The blank corner at 58 is close to the camera. Replace the false long-wall openings and include the background through the gate.
- [Bench return](bench.jpg) · 22 m, yaw 230°, pitch −9°. The overhanging roof, generic shutter modules and grass beside the white wall are visible at walking height. Check the flower bed and the next row together.

An optional fresh capture timed out in the production scene on the local software renderer. I stopped the companion Base capture after Layout. The lookup uses the published gaps, current source owners and separate live walk probes. It does not mix partial scans into the old totals.

## Next-section candidates for the Elena standard

These are **inventory and comparison scopes** on the walkable map. Start at the linked public view in the [repair briefs](../../coverage/whole-resort/repairs.json). Reproduce the gap against the current scene before building. Preserve existing owners and skip anything already present. No scope authorizes new access, invented returns or unmeasured levels.

The [picker](../../../scripts/next_batch.py) reads this table. Tier 2 follows the north Elena note, tier 3 the east Eva leads and tier 4 the west beds and other public near-path comparisons. Tier 1 stays empty until a public obstruction is proven. Within a tier use the [Elena order](../../ELENA_STANDARD.md), then the repair rank. Only open rows with current evidence and free files can be proposed. Photo numbers mean full-size IMG_ files. Extra reservations supplement the brief.

| Tier | Issue | Status | Visible section | Photos | Extra reservations |
|---|---|---|---|---|---|
| 2 | #637 | open | North Elena paving beside the hedged beds and closed garden spur | 2199 2200 2201 2974 | src/pilot/scene/site.ts src/pilot/scene/foliage.ts |
| 2 | #767 | done | Elena south lawn return in #820 | — | — |
| 3 | #672 | in-progress | Eva east first return and bench row owned by #821 and #825 | 2677 2785 2788 | — |
| 4 | #619 | open | Middle Pool west hedge beds at the pergola after #806, compare retained edges only | 2332 2713 | src/pilot/scene/foliage.ts |
| 4 | #618 | open | Middle Pool southwest ramp retaining face and hedge from H20 | 2333 2711 | — |
| 4 | #620 | paused | Middle Pool west residential seam from MP1, visible wall faces only | 2245 2678 | — |
| 4 | #625 | needs-photos | South Pool row ends awaiting square views | 3034 | — |
| 4 | #626 | needs-photos | North Pool shower and pump awaiting survey | — | — |
| 4 | #673 | open | West Eva visible planting at the gate, exclude hidden hedge feet | 2248 2706 2708 | — |
| 4 | #657 | open | Alberto crossing plaque and public covers on Cervantes | 2448 2449 | — |
| 4 | #658 | open | Cervantes seat pillar and brick step margins, exclude opposite gutter | 2442 2443 | — |
| 4 | #685 | open | Dalí north arch from the footpath, retain the registered fence | 2477 2478 | — |
| 4 | #686 | open | Marta and Patricia frontage on the public Dalí approach | 2291 2556 | — |
| 4 | #649 | open | Jorge and Teodoro plaques from the tiled path | 2234 2597 | — |
| 4 | #633 | open | Paseo stepped wall and light bases between P2A and P2C | 2354 2637 2638 | — |
| 4 | #667 | paused | Picasso formal garden reserved by #808 | — | — |
| 4 | #668 | open | Picasso bin store visible frontage from the public aisle | 3099 3101 | — |
| 4 | #669 | open | Forecourt view of the upper 90 Miles frontage | 3118 3119 | — |
