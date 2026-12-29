# Walk the whole of Villacana

**Current priority · 29 December 2026** · [Full Base coverage and recovery plan](INHERITANCE.md). Check #549 and resume any unfinished Wave 1 checkpoint (#730–733). Once verified live, claim the next absent Base family under the recovery plan. Inherit every Base component by default and preserve verified richer replacements. Keep estimated geometry visible with its confidence. New access or relocation needs evidence. Site coverage, walking access and Elena finish are separate decisions. The parked Main Pool trial does not block unrelated inheritance. Preserve current worktrees and push a recoverable checkpoint at each milestone.

[Tracker #549](https://github.com/daveyboyc/villacana-venture/issues/549) · [PR queue](BACKLOG.md) · [Agent workflow](WORKFLOW.md)

**Decision, 27 December 2026.** Give visitors the whole resort in [Afterlight](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1). Everything modelled in [Base](https://daveyboyc.github.io/villacana-venture/base) is the minimum coverage. Preserve every richer Afterlight area. Make it easy to see what still needs [Calle Elena quality](../ELENA_STANDARD.md).

A visitor should be able to leave the Elena tunnel, choose a side lane, walk to a communal pool, continue to the beach and return by a different public route where one exists. They should never need a camera menu, a page switch or a reset to finish the trip. A reviewer should be able to reopen a specific defect at eye level, see its evidence and tell which part of the work remains.

## Delivery order

The 13-area inventory and register are complete. Stage 2 is active. Deliver shared construction in Wave 1, then migrate every remaining family across all regions. Keep public route validation independent of visual inheritance. No coverage credit for a report alone.

1. **Audit the whole resort.** First produce the comparison and baseline tools, then audit every area. Identify actual obstacles, features absent from either page, and areas below Elena. Publish the combined report and prioritised repair queue before starting new scene construction. A documented gap is a successful audit finding.
2. **Restore coverage and public access.** Prioritise broken protected routes, then links that unlock the most unreachable public destinations. Count features as well as paths. Opening one narrow corridor through empty scenery does not complete an area. Deliver working slices without waiting for the last pool or the last photographic detail.
3. **Make travel continuous and explain remaining work.** Validate every transition, both map layers, the optional status display and mobile performance. Keep existing authored regions during migration. Let measured shortcomings determine where loading changes are needed.
4. **Finish each area.** Queue precise follow-ups from its own photographs. Quality work can proceed alongside coverage after the audit if it has a separate owner and cannot delay an access fix. Continue to use the Elena standard for the final verdict.

This plan governs production `main`. It leaves the historical pilot branch, legacy Walk, the notes service and pairing alone. No release is implied by merging this document.

## What counts as covered

| Obligation | Acceptance test |
|---|---|
| All of Base | Account for every in-scope building part, opening, wall, edge, path, riser, ramp, tunnel, gate, pool ring, lawn, tree, planter, street fitting, parked vehicle and other visible instance. Include Details, procedural objects, rear faces, heights, materials and supports. Match each to a rendered equivalent or a verified richer replacement. A count or footprint alone cannot pass. |
| Existing Afterlight | Retain authored architecture, planting, lighting, silhouettes, routes, starts, controls and saved poses. Compare matched captures at midday and golden hour. Reject lost details, duplicates, floating objects and new clipping. |
| Access | Walk every public lane, branch, passage, connecting path, communal garden, pool surround, car park, promenade and beach approach. Enter each destination from the connected network and return. Test every public edge both ways. Keep private thresholds, solid walls, water and physically inaccessible ground restricted. Record real gate behaviour. Never open a shortcut through a wall to make a graph connect. |
| Continuous movement | Keep pose, heading, touch or keyboard input, camera height and lighting coherent while crossing. No manual switches, visible loading screens, abrupt relocation, forced resets or unloaded ground. An existing transition that disguises a jump remains an audit finding. |
| Mobile | A real phone must complete the same public journeys. Keep touch movement, turning, note capture and return from the map usable. Prefer batching, shared assets, distance detail and neighbour preparation. Retain visible mass, near detail, surfaces and collision at every tier. |

Private grounds still count towards visual coverage. Map annotations, non-standing registry outlines and authoring aids stay in the inventory with a reviewed reason for excluding them from physical geometry. Unknown access is never a private exclusion. Keep provisional features visible with their existing confidence. Escalate contradictory sources through [the project workflow](../WORKFLOW.md).

## How to establish the baseline

At `2f653203`, [joins.ts](../../src/pilot/joins.ts) connects four builds at five crossings. [The join patrol](../../scripts/pilot_joins.cjs) checks travel and reachability near known views. Neither defines the complete public network. [The generated path inventory](../../public/path-network.json) reports 25 route records, 183 segments, 11 tunnel candidates and zero fully inventoried areas. These are starting observations. Recompute them on current main. A candidate is not a confirmed public route.

Use [areas.json](../../data/areas.json) for 13 geographic area IDs. Reconcile cross-area and unassigned records in `whole-resort`. Count a shared feature once, recording all affected areas. Base Layout, Base Details, Inspect lighting, source data, manual and generated runtime geometry, route observations, [path inventories](../PATH_NETWORK_IMPLEMENTATION.md), [reference graph](../../refs/README.md), screenshots and saved notes all contribute. Check unnamed branches and passages independently of named starts.

**First field checks.** Compare Silvia's [provisional end at 29.70 m](../../src/pilot/areas/S1/plan.ts) with Patricia's mapped 30.37 m axis by walking both sides. The 0.67 m difference alone proves no obstruction. At the main pool verify the actual deck and approaches against Base before classifying anything as absent. Use the X3A hedge in [#540](../reviews/pilot/X3/THUJA.md) as a regression control. Its closed corner and unresolved return must receive separate findings.

## Coverage records

D combines the following contract. A, B and C each emit the relevant fields independently. Use versioned JSON and a readable report. Keep authored decisions separate from generated observations. Generate from source through the existing pipeline where appropriate. Never hand-edit `public/` indexes.

| Record | Required information |
|---|---|
| Common | Schema version, stable namespaced ID, kind, owner area, neighbours, source file and source ID, world bounds or explicit unplaced reason, base and candidate Git SHAs, input digests, timestamp and evidence links. Coordinates use map metres, east X and south Z. Record height datum and camera mode. |
| Feature | A supplies Base parts and Detail variants, material and level, confidence, Afterlight counterpart IDs, and one of equivalent, richer, missing, wrong, duplicate, unknown or reviewed non-physical. Explicitly map splits and joins. Keep Afterlight-only features in a protected list. |
| Travel | B supplies nodes, end IDs, boundary owner, intended access, evidence for restrictions, direction, continuous player samples, support heights and worst step, collision or stall location, outcome, reverse result and replay link. Keep both directions even when one failed. |
| View | C supplies photo IDs, actual and requested pose, field of view, time, tier, viewport, input method, device and browser, baseline and candidate images, capture errors and measured performance. Preserve unphotographed aspects as unresolved. |
| Decision | Independent reviewer, reviewed SHA, per-feature result, access and finish ratings, uncertainty, open discrepancy or evidence request, issue, PR, live link and last verified revision. A changed dependency makes affected decisions stale until reviewed again. |

Report exact counts and missing IDs per area and globally. Use distinct physical Base IDs as the parity denominator, including unplaced or unresolved physical items. The numerator is verified equivalent plus richer IDs. Show exclusions and reasons separately. For access report reachable public destinations / all public destinations and passed directed traversals / all required directed traversals. Report unknowns, untested edges, unresolved duplicates and restricted-boundary failures alongside these fractions. A zero denominator is unassessed. Never round a partial result to complete.

## Two independent map layers

The map offers a layer switch, text and symbol legends, and selectable areas, paths and defects. Unchecked, missing evidence and stale records use a distinct hatched question mark on either layer. Zooming out must preserve blockers and untested counts. Never hide a broken branch behind a good average.

| Walking layer | Meaning | Finish layer | Meaning |
|---|---|---|---|
| Green ✓ | Reached and returned by verified public routes | Green ✓ | Full parity and independent Elena approval |
| Orange ! | Passable with a recorded defect | Blue ◆ | Full parity with richer work still below Elena |
| Red × | Missing, blocked, one-way trap or disconnected | Yellow ● | Full Base coverage, refinement pending |
| Grey lock | Reviewed restricted boundary | Red × | Missing, misplaced, duplicated or lost content |

A green path can cross a yellow or red area. Photo confidence never follows from either colour. Show the most severe known issue and a separate count for unverified records. Only complete, current evidence permits green. Each selection opens the cause, confidence, photos, ticket and a safe matching visitor viewpoint. Always show if the camera fell back. Provide a list for unplaced findings.

Exploration starts without an area badge. An optional inspection setting shows the area, both ratings and a link to the same map selection. Keep it legible without colour, keyboard and touch accessible, clear of movement and Note controls, and stable across boundaries. Closing the map restores the exact pose. Preserve the preference on reload.

## Architecture and performance

Use existing authoritative feature data, shared transforms and common readers for supports, outlines, steps and restrictions. A Base correction needed for Afterlight goes through the shared source in one PR and is checked in both consumers. Build richer materials and authored detail on top. Assign one renderer per component, with explicit replacement IDs, so a fallback cannot draw through a better façade. Include a test that a source correction reaches both views without a duplicate. Do not replace the whole renderer to solve a local gap.

In C, identify a representative physical phone and desktop and record browser, tier, viewport, pixel ratio, cold load, frame-time distribution including p95, longest transition pause, memory where measurable, and repeated-route behaviour. Repeat the same journey at least three times per profile. E must publish numerical budgets and named test devices before construction. Use measured baseline limits until tighter targets are agreed. Compare like-for-like and investigate variance. A desktop touch viewport cannot certify phone performance. Context loss, unresponsive controls, disappearing ground or a visible loading interruption fails continuity regardless of average frame rate.

## Release decisions

- **Audit accepted** when all 13 inventories and their shared boundaries reconcile, all observations have owners, missing sources and unknowns are counted, each area has an independent browser and photo review, and E links prioritised, reproducible repair issues. Do not infer that the resort is walkable.
- **Whole resort walkable at Base coverage** when both access fractions and parity are 100% on the deployed revision, all physical IDs accounted for, no unclassified access or untested public segment remains, negative boundary checks pass, and no protected visuals or functionality regress. Require desktop, physical phone, repeated transition, two-layer map, inspection toggle and live checks. Yellow and blue areas remain visible in the finish queue.
- **Elena complete** requires a separate independent verdict against the six controls and each area's own full-size photographs. No estimates silently become measurements. Keep unknown finish claims open until evidence arrives.

Every repair ticket from E must name the smallest reproducible site, stable IDs, neighbouring owner, current and expected behaviour, route into and out of it, protected boundary, actual camera links, photo IDs or precise missing shot, file reservations, acceptance checks, dependencies and rollback. Split shared infrastructure from area edits. Revert or repair a regression in a reviewed PR and invalidate the affected report entries. Never quietly drop a failing route.
