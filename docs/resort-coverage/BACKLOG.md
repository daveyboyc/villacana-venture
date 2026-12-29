# Coverage delivery queue

**Current priority · Wave 2** · Follow the [full Base inheritance PRD](WAVE_2.md) and [tracker #746](https://github.com/daveyboyc/villacana-venture/issues/746) under #549. Wave 1 verified the pergolas only. Account for all Base content and protect richer work. Score geometry, public connectivity and Elena finish independently. A passing walk never proves visual parity. Defer new finish-only work. Preserve existing claims and follow the [recovery plan](INHERITANCE.md).

[Live tracker](https://github.com/daveyboyc/villacana-venture/issues/549) · [Requirements](PRD.md) · [Claim, verify and merge](WORKFLOW.md)

## Active dispatch

Use the [Wave 2 dependency table](WAVE_2.md#dispatch-and-completion). Check the three starting issues for existing claims. Main Pool #569 remains scoped to that family.

## Historical audit and construction order

**Historical audit wave** — After #548, dispatch A, B and C in separate worktrees. Each produces a read-only tool, a reproducible fixture and a demonstrated result. They can read the same model but must only edit their own paths. Agree the [record format](PRD.md#coverage-records) before merging. D owns the combined command.

**Area audit** — After D, take up to three unclaimed areas at once. Start with Z01–Z03 if available. Nominate one owner per boundary, even for audit findings. A neighbour can supply observations without editing that record. Each audit covers the entire referenced area. E also reconciles the whole-resort records.

**Construction** — E publishes the prioritised repair issues. F pilots shared geometry on one confirmed gap. Use it for the remaining repairs where appropriate. G and H explain the gaps to visitors. I and J test continuity and performance. K requires all resulting parity and route repairs, including later discoveries. Keep visual refinement on its own queue.

The dependency column lists prerequisites, not active claims. Check the current tracker and PRs before starting. Each issue links to its scope, test cases and evidence requirements. A PR also updates status and run log through the coordinator.

| Issue | One PR | After | Owned scope |
|---|---|---|---|
| A [#551](https://github.com/daveyboyc/villacana-venture/issues/551) | Inventory the Base world and match stable feature IDs | PR #548 | scripts/coverage/base*, tests/coverage/base*, docs/coverage/base/ |
| B [#552](https://github.com/daveyboyc/villacana-venture/issues/552) | Probe public access from Afterlight using the actual player | PR #548 | scripts/coverage/walk*, tests/coverage/walk*, docs/coverage/walk/ |
| C [#553](https://github.com/daveyboyc/villacana-venture/issues/553) | Freeze the visual reference and mobile baseline | PR #548 | scripts/coverage/views*, tests/coverage/views*, docs/coverage/views/ |
| D [#554](https://github.com/daveyboyc/villacana-venture/issues/554) | Combine the three audits into one reproducible coverage report | A, B, C | scripts/coverage/report*, tests/coverage/report*, docs/coverage/report/, package.json |
| Z01 [#555](https://github.com/daveyboyc/villacana-venture/issues/555) | Audit Silvia, Patricia, Jorge, Teodoro and Guillermo | D | docs/coverage/areas/seaward-lanes/ only |
| Z02 [#556](https://github.com/daveyboyc/villacana-venture/issues/556) | Audit Main pool and toddler pool | D | docs/coverage/areas/main-pool/ only |
| Z03 [#557](https://github.com/daveyboyc/villacana-venture/issues/557) | Audit Loira, Bolivia, Alberto and Isabel | D | docs/coverage/areas/north-lanes/ only |
| Z04 [#558](https://github.com/daveyboyc/villacana-venture/issues/558) | Audit Pintor Dalí | D | docs/coverage/areas/dali/ only |
| Z05 [#559](https://github.com/daveyboyc/villacana-venture/issues/559) | Audit Calle Eva | D | docs/coverage/areas/eva/ only |
| Z06 [#560](https://github.com/daveyboyc/villacana-venture/issues/560) | Audit Miguel de Cervantes | D | docs/coverage/areas/cervantes/ only |
| Z07 [#561](https://github.com/daveyboyc/villacana-venture/issues/561) | Audit Picasso and car park | D | docs/coverage/areas/picasso/ only |
| Z08 [#562](https://github.com/daveyboyc/villacana-venture/issues/562) | Audit Middle pool | D | docs/coverage/areas/middle-pool/ only |
| Z09 [#563](https://github.com/daveyboyc/villacana-venture/issues/563) | Audit South pool | D | docs/coverage/areas/south-pool/ only |
| Z10 [#564](https://github.com/daveyboyc/villacana-venture/issues/564) | Audit North pool | D | docs/coverage/areas/north-pool/ only |
| Z11 [#565](https://github.com/daveyboyc/villacana-venture/issues/565) | Audit Barraka and beach | D | docs/coverage/areas/barraka-beach/ only |
| Z12 [#566](https://github.com/daveyboyc/villacana-venture/issues/566) | Audit Paseo | D | docs/coverage/areas/paseo/ only |
| Z13 [#567](https://github.com/daveyboyc/villacana-venture/issues/567) | Audit Calle Elena | D | docs/coverage/areas/elena/ only |
| E [#568](https://github.com/daveyboyc/villacana-venture/issues/568) | Publish the resort-wide gap register and order the repair queue | Z01, Z02, Z03, Z04, Z05, Z06, Z07, Z08, Z09, Z10, Z11, Z12, Z13 | docs/coverage/whole-resort/ |
| F [#569](https://github.com/daveyboyc/villacana-venture/issues/569) | Prove shared Base geometry in one missing Afterlight slice | E | src/pilot/coverage/ and one audited area chosen in E |
| G [#570](https://github.com/daveyboyc/villacana-venture/issues/570) | Add separate access and finish layers to the coverage map | E | Coverage map module and layer integration. Reserve shared map files first. |
| H [#571](https://github.com/daveyboyc/villacana-venture/issues/571) | Show optional area status during exploration | G | src/pilot coverage HUD and settings integration |
| I [#572](https://github.com/daveyboyc/villacana-venture/issues/572) | Remove visible loading interruptions at region crossings | F | src/pilot/main.ts and joins, one editor |
| J [#573](https://github.com/daveyboyc/villacana-venture/issues/573) | Verify mobile performance without losing coverage | F | Mobile profiling harness and area-local detail policy. Coordinate shared render edits. |
| K [#574](https://github.com/daveyboyc/villacana-venture/issues/574) | Certify public exploration and publish the Elena finish queue | G, H, I, J | docs/coverage/release/ and release patrol manifest |

## Dispatch prompt

> Take issue NUMBER from tracker #549. Confirm dependencies, current main, latest notes, neighbouring owners and conflicting drafts. Use docs/resort-coverage/WORKFLOW.md. Open one NOT BUILT draft on main from its own worktree. Give the verifier a fresh detached checkout and the scope, photo IDs, cameras and candidate SHA. Leave the verdict, checks, unresolved evidence and next action in the PR. The coordinator alone integrates the reviewed changes and verifies delivery.
