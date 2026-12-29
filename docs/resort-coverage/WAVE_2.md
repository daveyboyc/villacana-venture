# Wave 2 · Full Base inheritance and resort connectivity

[Master #746](https://github.com/daveyboyc/villacana-venture/issues/746) · [Parent #549](https://github.com/daveyboyc/villacana-venture/issues/549) · [Resort PRD](PRD.md) · [Recovery](INHERITANCE.md) · [Agent workflow](WORKFLOW.md)

## End goal

David decided on 2026-12-29 that Villacana Roam ends up with a single Afterlight mode you can zoom out of, and no separate Base mode. Wave 2 parity is the precondition. Retiring Base and adding the zoomed-out overview to Afterlight are a later, separate step. They start only after the gap map shows nothing in Base is left uncovered, and they need David's go-ahead.

## Visitor outcome

Walk from the normal Afterlight entrance along every established public route, see at least the physical content already modelled in Base, and return continuously. A visitor can use the map to identify missing scenery, broken connections and areas awaiting Elena detail independently. An attractive isolated courtyard still fails access. A walkable street with missing houses still fails geometry.

This extends the parent PRD. It takes precedence on dispatch, map layers and the timing of cosmetic work. Keep existing claims and fixes in flight. Defer new finish-only work until parity and connectivity pass. Wave 3 raises remaining areas to Elena quality. Legacy Walk, notes infrastructure and invented shortcuts are outside scope.

## Starting evidence and limits

At b746d658 the [Base registry](../../src/slice-areas.ts) has 59 literal module IDs. The [area audits](../coverage/areas) span 13 areas. Neither count measures physical coverage. Enumerate runtime registrations and other producers, including generated or batched geometry, shared skeleton, terrain, optional detail and region-specific objects. Report additions and removals at each revision. Never freeze 59 as the denominator.

[Wave 1](../reviews/wave1-D/README.md) verified 38 parts from four pergolas in both Base modes and Afterlight, with zero Afterlight parts when disabled. That establishes one family only. The same Base module has a separate detail callback. [Eight western patios](../../data/juan_gris_west_patios.json) use another module. Track slabs, furnishings and planting separately. Their positions and contents retain source confidence. [Lower Guillermo](../reviews/guillermo-645/README.md) illustrates a different failure. A walk can reach the bend while the mapped route continues beyond the playable surface. The gate remains restricted.

## Three independent decisions

| Measure | Required evidence on the deployed revision |
|---|---|
| Inventory completeness | Every emitter reconciled to physical IDs and parts or an audited nonphysical reason. Include unresolved and unlocated items. List excluded IDs, reviewer and reason. |
| Visual parity | 100% of distinct physical Base IDs inherited or explicitly replaced by verified richer equivalents. Require all expected parts and variants, placement, support, visibility and collision behaviour. Zero lost, duplicate, hidden, stale or unexplained entries. |
| Public connectivity | 100% of public destinations reachable from normal entry and 100% of required directed traversals passed, including returns. No unclassified access, untested public edge, one-way trap or protected-boundary leak. |
| Elena finish | Independent approval per area against its own originals and the six controls. Record outstanding detail and confidence separately. Retain all previously approved work. |

Count each physical ID once globally. Split cross-area ownership explicitly and reference neighbours. A component present in Layout and Details counts once and must pass both applicable views. Preserve detail-only variants. Show exact numerators, denominators, missing IDs, unverified counts and revision. Zero denominators are unassessed. Block false completion when evidence expires or the denominator shrinks without explanation.

## Geometry and access contracts

1. Extend the [inventory](../../scripts/coverage/base.cjs), [route probes](../../scripts/coverage/walk.cjs), [views](../../scripts/coverage/views.cjs) and [comparison](../../scripts/coverage/inheritance.cjs). Record producer, stable ID, part IDs, region, area, source fingerprint, variant, bounds, transforms, heights, supporting and collision IDs, restrictions, confidence and photo references. Record expected and observed ownership, failure reason, evidence, issue and tested build. A changed input invalidates affected results.
2. Resolve through the [ownership registry](../../src/pilot/coverage/registry.ts). Inherit by default from shared Base data and builders. A verified richer replacement names exactly the covered parts. Reject partial or stale claims and duplicate ownership. Keep existing rich work visible while a disputed replacement is investigated. Never draw both versions or grant credit for tags alone.
3. Adapt materials and vertical datum locally. Preserve source XZ, levels, tile patterns, shadows, openings and detail density. Inspect real world-space output before batching and in the production scene. Probe both ends, edges and highest support at slopes, steps and crossings. Include reverse eye-level views and occlusion. Repeated loading and unloading must preserve a single geometry and collision owner at seams.
4. Compare the route graph to the actual player. Record the first blocked coordinate, direction, support, owner and return for each break. Probe disconnected areas separately. A camera jump, navigation link or isolated walkable sample earns no reachability credit. For joins, verify keyboard and touch through both sides without teleporting. Keep confirmed private areas visible but locked. Preserve unknown access until supported by evidence.
5. Missing photographs need not prevent reuse of estimated Base content. Require evidence for relocation, changed access or finish upgrades. Keep the family reversible. Disabling it must preserve Base, unrelated families, authored replacements and protected boundaries. Retest the same poses and route after rollback.

## Visitor map and dashboard

Extend [coverage.html](../../coverage.html) and the existing inspection setting. Preserve access and finish links, colours and symbols. Add a geometry layer and a keyboard and touch accessible list with the same filters. Display missing components in red with ×, verified inherited content in yellow with a solid marker and reviewed replacements with a distinct symbol. Reserve green finish for independent Elena approval. Use an orange broken-link marker for disconnected areas alongside the existing access verdict. Show unknown or stale evidence with hatching and a question mark. Show locks separately.

Search and select by area, feature or route. Link to a reproducible Base view, Afterlight camera, evidence and issue. Show non-spatial rows in an explicit unlocated list. At resort scale show the worst failure and outstanding counts. Opening a geometry link must preserve the other two decisions. Keep normal exploration free of mandatory overlays. Test an isolated complete area, a reachable incomplete street, a locked visible patio and a stale result after a source edit.

## Dispatch and completion

The following issues are planning units for one PR each. Their order follows dependencies. Start A1, A2 and A3 together after #747 lands. Up to three disjoint builder and independent verifier pairs may run. The coordinator assigns unique worktrees, ports, file paths, physical IDs, neighbours and a single editor for any shared boundary. Check current branches, open PRs, issue comments and play notes before claiming. Reserve in a draft before editing. A ticket alone reserves nothing.

| Issue | Deliverable | After | Reserved at claim |
|---|---|---|---|
| [2A1 · #748](https://github.com/daveyboyc/villacana-venture/issues/748) | Enumerate every Base producer and physical ID | PR #747 | scripts/coverage/base.cjs and a versioned inventory export |
| [2A2 · #749](https://github.com/daveyboyc/villacana-venture/issues/749) | Find disconnected public routes and isolated walkable areas | PR #747 | scripts/coverage/walk.cjs and walk-browser.cjs, route report only |
| [2A3 · #750](https://github.com/daveyboyc/villacana-venture/issues/750) | Protect authored Afterlight areas and visual baselines | PR #747 | scripts/coverage/views.cjs and protected view fixtures |
| [2A4 · #751](https://github.com/daveyboyc/villacana-venture/issues/751) | Compare rendered geometry against the full inventory | A1, A3 | scripts/coverage/inheritance.cjs and comparison tests |
| [2A5 · #752](https://github.com/daveyboyc/villacana-venture/issues/752) | Publish the missing geometry map and progress table | A2, A4 | coverage.html and src/coverage-dashboard, read-only coverage data |
| [2B1 · #753](https://github.com/daveyboyc/villacana-venture/issues/753) | Resolve ownership for all Base components and replacements | A1, A3 | src/pilot/coverage/registry.ts and registry tests |
| [2B2 · #754](https://github.com/daveyboyc/villacana-venture/issues/754) | Load shared Base builders in each Afterlight region | B1, A4 | shared loader and region lifecycle, one integration owner |
| [2B3 · #755](https://github.com/daveyboyc/villacana-venture/issues/755) | Gate regressions and rank every remaining gap | A5, B2 | coverage report CLI, CI integration and residual issue manifest |
| [2C1 · #756](https://github.com/daveyboyc/villacana-venture/issues/756) | Inherit Juan Gris west patios and adjoining frontage | B2, A4 | juan-gris-west-patios adapter and local fixtures |
| [2C2 · #757](https://github.com/daveyboyc/villacana-venture/issues/757) | Inherit building masses and openings for the largest uncovered block | B3 | first ranked building batch, data and local adapter only |
| [2C3 · #758](https://github.com/daveyboyc/villacana-venture/issues/758) | Inherit boundary walls, gates and fences for the highest-impact gap | B3 | first ranked boundary batch, one crossing owner |
| [2D1 · #759](https://github.com/daveyboyc/villacana-venture/issues/759) | Inherit path surfaces, levels and support for the first broken public link | B3 | first ranked ground batch and shared height contract for that link |
| [2D2 · #760](https://github.com/daveyboyc/villacana-venture/issues/760) | Connect the first isolated public area and verify both returns | D1, A2 | matched route IDs and both sides of one region join |
| [2E1 · #761](https://github.com/daveyboyc/villacana-venture/issues/761) | Inherit pool and leisure structures outside reserved work | B3 | first unclaimed pool or leisure batch |
| [2E2 · #762](https://github.com/daveyboyc/villacana-venture/issues/762) | Inherit gardens, vegetation and street furniture | B3 | first unclaimed landscape batch |
| [2F1 · #763](https://github.com/daveyboyc/villacana-venture/issues/763) | Certify whole-resort parity and connectivity on production | B3, C1, C2, C3, D2, E1, E2 | final acceptance report, maps and tracker |

B3 must reconcile all 13 areas and shared boundaries. Assign each missing ID and broken public edge once. Prioritise protected regressions, then verified links that unlock the most destinations, then the largest visible omissions. Record ranking and scope in #746. C1 may demonstrate reuse while B3 is prepared. C2 through E2 each start with one bounded batch. Before accepting a batch, link a follow-up issue with exact IDs, owner, prerequisites, files, views and failure test for every remaining gap. Reuse existing issues where they cover the same work. F1 depends on every follow-up, even ones opened later.

Do not supersede Main Pool #569 or its #694 draft. Coordinate pool, Patricia, Elena and inspection work with their current owners. At dispatch consult the [dashboard](../COORDINATOR.md), including saved notes, and live claims. Verify lower Guillermo and Silvia against current evidence before changing anything. Unknown access never authorises construction of a shortcut.

## Review and release

- Before construction, use the parent [performance protocol](PRD.md#architecture-and-performance). A3 records named devices and measured limits. B2 compares like-for-like cold load, p95 frame time, pauses, memory and three repeated trips. Track calls and triangles separately. Never substitute emulation for physical phone certification.
- Follow the [review and merge workflow](WORKFLOW.md). Preserve original photo IDs, eye-height matched captures in both lights, return and neighbour views, desktop and touch traces and six Elena controls. Require full North Pool review where triggered. Exercise a known failure and a valid control for each tool. Run existing placement, geometry, build, Layout and Afterlight gates. Keep failures in the report.
- Push branch and checkpoint at each milestone. Record base, tested and reviewed SHA, reservations, findings, outstanding debt and next action. Integrate one green reviewed head at a time. Resolve shared source first and repeat affected checks. Leave [shared indexes](../WORKFLOW.md#shared-indexes) to the bot. Follow the [recovery procedure](INHERITANCE.md#recovery-and-handoff) if interrupted.
- F1 compares one deployed revision with the inventory, public graph and authored controls. Replay the production cameras, real out-and-back journeys, rollback and all map filters. Verify that a later superseding build actually contains the merge. Reopen failures and update #746 and #549. No unresolved public edge, unowned physical gap, protected regression or missing device test may pass certification.
