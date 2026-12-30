## What happened to the 1,144 old leads?

Run `python3 docs/reviews/gaps-755/owners.py` from the root. Append a printed label in quotes, for example `"799 fence"`, to list its candidate IDs, positions and scene labels. This is a partition of the [archived CSV](../../coverage/geometry/gaps.csv) at a7f5e5c4 using the owners on faa99a61. Counts are unique candidate IDs. Several IDs can belong to one plant or fence. Ownership here means **do not build a duplicate**. A renderer or an earlier review alone cannot establish parity for every mesh.

| Disposition | IDs | How to check |
|---|---:|---|
| Existing owner or replacement | 364 | See below |
| Hold | 2 | #800 palm `706d477a…` lands in the villa. #806 removed the disputed shoulder rail `bc223527…` with the flight. Neither has a supported new position. |
| Compare with #795 | 49 | [Picasso](../picasso-757/README.md) planting, car park and aerial trees. Check against retained trees and proximity exclusions before adding anything. Leave #808 paused. |
| Defer | 490 | Whole-resort `addBackdropTrees` without a dedicated area. Promote individual IDs only with public sightline evidence. |
| Investigate | 239 | Includes 92 garden-wall fragments, one gate, four porch IDs and the partially inherited Lisa record. Keep unresolved parts and unknown access visible. |

### Existing owners

| IDs | Physical scope | Owner on main |
|---:|---|---|
| 26 | All boundary-reference flags, including all nine old P1s across two area labels | [#799](../dali-758/README.md) five mapped runs, plinth and hedge. All 26 centres match the 2.5 m post spacing within 1 cm in plan. |
| 121 | 17 plant fragments from Strelitzia south 2 and planters 1 and 5, two street rows and 102 Dalí tree anchors | [Dalí adapter](../../../src/pilot/coverage/dali.ts). Keep the four car park rows, fan palm and separate objects out of this credit. |
| 119 | 81 north court, 22 east, 11 south-east, four north lane, one hotel | Join the exact registry part before `/edge/` to [#790](../north-court-757/README.md), [#792](../east-row-757/README.md), [#797](../southeast-row-757/README.md) and [#796](../north-lanes-796/README.md). X3 already draws `6465301UF1366N_part4` as the balcony hotel in [architecture.ts](../../../src/pilot/areas/X3/architecture.ts). A 15 versus 14.99 m span is a poor reason to build it again. |
| 42 | Six Juan Gris patio and palm rows, 36 north-lane planting rows | [#789 and #796](../north-lanes-796/README.md). Keep the shifted Lisa palm and the X3 Bolivia frontage. |
| 15 | Four entrance, nine patio rows and two [exact garden anchors](../../../src/pilot/coverage/picassoTrees.ts) (33fc88e5 and f86db6d9) | [#795](../picasso-757/README.md) signs and patio families, with adjusted climbers. |
| 19 | Barraka, paseo and seaward lanes | [#798](../coast-757/README.md) including retained authored details and adjusted furniture. |
| 18 | Eight Main, six Middle, two North, two Eva | [#800](../pools-eva-800/README.md). The corrected MP1 gate and five hedge leads move together. Keep both Eva lawn anchors in E2 and Elena. |
| 4 | o5, o6, o29 and main-pool-12 | [poolPlan](../../../src/pilot/scene/poolPlan.ts) ring mounts and [mainDeck](../../../src/pilot/coverage/mainDeck.ts) post. |
