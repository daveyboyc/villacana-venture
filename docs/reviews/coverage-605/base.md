# Base inventory after the North Pool stair finish

## Before foliage culling

I captured Layout and Details with the [Base exporter](../../coverage/base/README.md) on the empty claim `185b5009` over main `c626e675`. The [earlier summary](https://github.com/daveyboyc/villacana-venture/blob/42cbef10/docs/coverage/base/summary.json) contains 892 features, 1,385 named records, 16,804 components and 7,183 Layout and 1,008,360 Details instances. The change in #603 affects the NP1 shader and generated dependency indexes. It leaves the measured Base geometry unchanged.

For each loader state I checked the complete archived inventory against [the previous keys](https://github.com/daveyboyc/villacana-venture/blob/d5cd2914/docs/coverage/report/inventories.json) using the [#594 comparison procedure](../coverage-594/base.md). I then recomputed the expected key by changing **only** the dependency digest to the freshly exported value. The complete new crossed-card capture agreed with that expected key, including every component, source, finding, dimension and control. The exact keys are in the [manifest](../../coverage/report/inventories.json).

The loaded banana variant at that stage was a prediction from the earlier capture with 16,808 components and 1,008,364 Details instances. A future run must match its entire expected inventory to be recognised. A count match alone is insufficient. No geometry, access or placement decision follows from this check.

## After #608 and #609

A new Layout and Details export on `a3943f8c` over main `398e71d0` loaded both banana models. The [new summary](../../coverage/base/summary.json) has 892 features, 1,385 named records, 16,808 components, 7,183 Layout and 1,008,364 Details instances. The extra four components and four Details instances reflect the loader state. The two physical plants are the same.

I repeated the complete comparison above for both archived representations. The actual loaded-model inventory matched the expected loaded-model key `bc4dd1d1` in full. The corresponding crossed-card key begins `0dea43f2`. Only the loaded-model state was observed in this export. Both full hashes are in the [manifest](../../coverage/report/inventories.json). Compare like loader states when reconciling the older local inventories.

### Reconciling the area inventories

These are Details render records under the whole-resort owner. Keep the current IDs and carry the earlier coverage obligations forward. The differences are reproducible by comparing the two recognised exports by component ID and checking bounds and area tags. The rest of the component ID set is identical.

| Earlier component | Loaded components | Overlap |
|---|---|---|
| `component:0cb88c62c43ef44245d3c150` | `component:16e467ac627727d3d3c4cc1e`, `component:790ecb602211f1da4e8be79e`, `component:b8471b3e38b4fb492bd61b07` | Barraka and Paseo include all three. South Pool includes only the first two. |
| `component:471288711bdecfb4ef4ec9fd` | `component:38547d2956f7ac6e45c55c4e`, `component:96195c08eacedef9501348c2`, `component:aa58eacd0008087611a840b6` | Barraka, Cervantes and Dalí include all three. |

The net change is four globally, four in Barraka, two each in Paseo, Cervantes and Dalí and one in South Pool. Do not add the area counts together. Carry the unmatched findings for all six current records. No physical feature has been signed off.
