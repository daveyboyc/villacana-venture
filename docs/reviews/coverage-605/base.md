# Base inventory after the North Pool stair finish

I captured Layout and Details with the [Base exporter](../../coverage/base/README.md) on the empty claim `185b5009` over main `c626e675`. The [summary](../../coverage/base/summary.json) contains 892 features, 1,385 named records, 16,804 components and 7,183 Layout and 1,008,360 Details instances. The change in #603 affects the NP1 shader and generated dependency indexes. It leaves the measured Base geometry unchanged.

For each loader state I checked the complete archived inventory against [the previous keys](https://github.com/daveyboyc/villacana-venture/blob/d5cd2914/docs/coverage/report/inventories.json) using the [#594 comparison procedure](../coverage-594/base.md). I then recomputed the expected key by changing **only** the dependency digest to the freshly exported value. The complete new crossed-card capture agreed with that expected key, including every component, source, finding, dimension and control. The exact keys are in the [manifest](../../coverage/report/inventories.json).

The loaded banana variant is still a prediction from the earlier capture with 16,808 components and 1,008,364 Details instances. A future run must match its entire expected inventory to be recognised. A count match alone is insufficient. No geometry, access or placement decision follows from this check.
