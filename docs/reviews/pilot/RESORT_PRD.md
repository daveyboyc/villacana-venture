# Villacana photorealistic walkthrough · Whole-resort PRD

**Read [One continuous walk from Calle Elena to Barraka](ELENA_PRD.md) first.** It governs dispatch order, inference, visual rework and acceptance. The package inventory below remains the engineering reference.

Original scope and release requirements · 14 December 2026 · Pilot baseline `d0edf5a` · [Assignment queue](area-queue.csv) · [Existing views and controls](../../PILOT.md)

## What a visitor should be able to do

Recognise Villacana from eye level, navigate by familiar landmarks and compare a saved still to a photograph. The first milestone is a continuous walk from Elena along Cervantes, out to Dalí, back along Eva to the middle pool and home via Elena south. Walk it in reverse too. A visitor must be able to complete it without teleporting or using the inferred Miguel shortcut. If field evidence contradicts a link, publish the verified sections separately and document the gap.

Ultimately connect the public lanes, all five pools, parking approaches, promenade and beach. Preserve daylight and golden hour, settings, photo viewpoints, Save still, desktop and touch controls, quiet surf and intermittent birds. Keep private thresholds closed, plaques blank and scenes unoccupied. **No glass barriers, perimeter posts for omitted barriers or invisible fence lines at any pool.** Water can stop movement. Restaurant interiors, combat, changes to Roam and revisions to shared survey data are outside this pilot.

## Where to start

Give priority to a photographed sequence with a mapped route, structural anchors and an existing endpoint. Use photo volume to schedule evidence work. Use measured geometry and independent review to decide what can ship. No area currently has `enough=true` in the coverage index.

| Photo-map area | Ground photos | Ground tagged layout | Fixed + measured / structural |
|---|---:|---:|---:|
| Seaward lanes |159|133|0 / 86|
| Paseo |100|90|0 / 40|
| Elena |99|81|9 / 55|
| Cervantes |81|70|6 / 78|
| Barraka and beach |78|51|0 / 10|
| Dalí |67|62|1 / 40|
| Eva |61|55|0 / 25|
| Main pool |39|37|0 / 24|
| Middle pool |34|31|0 / 25|
| Picasso |27|24|0 / 29|
| South pool |23|23|0 / 4|
| North lanes |14|14|0 / 37|
| North pool |4|4|3 / 29|
| Whole-resort context |17|14|13 / 452|

Snapshot of 646 records in `public/photo-map.json`. For each area ID count photos where `s` contains the ID and `v` is ground, then the subset with layout in `u`. The final column sums the fixed and measured grades from `public/photo-coverage.json` areas. Tags overlap. Whole-resort is a context tag. Never sum rows or equate phone pins, photo reviews or fixed grades with measured approval.

The CSV gives each package a starting set of source files under `data/` (append `.json`), bounded work and indexed photo leads. The citation count is the number of distinct IMG identifiers found in those files and in the photo map. Some are context or conflicting evidence. Screen each for subject, date, direction and occlusion. Recompute when the baseline changes. Check `public/photo-loop.json`, `public/reference-index.json`, outstanding photo requests and relevant open PRs before claiming work. Pin source revisions and keep unmerged alternatives separate.

## Original package inventory

The waves below describe the original decomposition only. Assign specialists to the same connected stretch under the Elena PRD.

**Wave 0 — establish the controls.** One integrator owns shared code. A separate B0 reviewer reproduces H1–H20 at midday and golden hour, records baseline performance and compares the Elena junction and north deck with measured evidence. Mark all uncertain joins, especially Miguel to Eva. Publish the exact boundary points before builders work on adjoining surfaces. Evidence teams can begin immediately.

**Wave 1 — six independent investigations.** Start W1, W2 and D2 together for the first loop. With more capacity start S1, P2 and E1 in parallel. Reserve independent review capacity before adding builders. Each row is one assignment. Only the named owner builds a shared threshold.

| ID | Build and handoff | First review question |
|---|---|---|
| W1 | Extend the west Cervantes stub to Dalí. Own the Dalí threshold, slope and drain. Leave the Elena ramp with B0. D2 ends at its street edge. | Do reciprocal IMG_2262–70 and 2273–75 agree on the approach and which side rises? |
| W2 | Upgrade the existing 15.8 m Eva stub beyond B0’s steps and extend it to the Dalí curb. D2 owns the curb and footpath fork. | Walk IMG_2705–12 in order. Resolve the apparent offset between tiled strip and mapped line. Keep the Miguel exit provisional. |
| D2 | Build the Dalí span between W1 and W2 first. Then take the parking bays, Eva–Patricia footpath and coastal approach to P2 and remaining northern stretch up to Loira. | Resolve the recorded inverted footpath and check slopes against the survey before joining the two stubs. |
| S1 | Follow the middle pool south gate towards Silvia north. B0 owns the pool gate. Stop before Patricia. | Compare IMG_2190–92, 2334–35, 2664–66 and 2671. The Silvia map transform is approximate. Prove the pool connection before joining the tunnel. |
| P2 | Trace the Paseo wall and public openings from the Dalí end towards Picasso. Own the coastal gates. Stop at the seaward paving edge. | Compare wall height, gaps and steps from both sides. Check each opening before admitting a crossing. |
| E1 | Extend east Cervantes to the seat pillar via Alberto. Own the crossing and steps. | Check the two Alberto risers beside the ramp against IMG_2448–49 and the survey. Separately check the east lawns and three brick-edged steps beside the pillar in IMG_2442, 2446 and 3203. |

**Later waves.** Start source review early for dense areas. Join only to an agreed boundary. Waves specify priority. Verify each connection separately.

| Wave | Packages and dependencies | Release proof |
|---|---|---|
| 2 | E2 takes Eva east and Teodoro from B0. S2 owns the roughly 5 m lateral offset at Patricia between the two Silvia legs and meets D2 at the footpath. Check IMG_2656–58 on the south leg. J2 takes Jorge and Guillermo including Jorge crossings. | Exit the middle garden in both directions. Verify paving changes at Teodoro, ramp directions, Jorge planter gaps and the Guillermo slope. Show actual connectors before declaring a through route. |
| 3 | B3 continues P2 onto the boardwalk and beach. L3 owns the south pool from its passage mouth. M3 owns main and toddler decks, Bistro Enrique’s and 90 Miles exteriors. X3 links Picasso parking, service and beach approaches to E1/E2/P2 where supported. | Check each gate from inside and out, all water edges, sea sightlines and public access. Resolve Picasso wall and parking-row conflicts before placing cars or landscaping. |
| 4 | N4 takes Isabel, remaining Alberto, Loira, Bolivia and Juan Gris context from B0/E1. R4 audits the whole registry, path inventory, coast, backdrop and orphan features. | Check northern boundary and private gates. Account for every street, pool, building, prop, wall, gate and parking row as reviewed, context-only, excluded with reason or evidence needed. |

R4 starts an inventory in wave 0 using `public/map/skeleton.json` and `public/path-network.json`. Baseline totals include 234 buildings, 97 props, 19 street records and five pools. Path records are source inventory. They do not guarantee public access. No unexplained omissions at release. Report walkable, provisional and unavailable segments separately.

## Working in parallel without overwriting another area

Start each new #381 assignment with the [agent queue](AGENT_QUEUE.md). Respect existing claims and dependencies. Check Elena reachability before dispatch. Reserve shared paths before editing. Each worker owns one numbered branch and worktree through independent review, serial merge into the pilot, deployment verification and release.

After a successful claim, follow the [chat title and handover format](AGENT_QUEUE.md#chat-title-and-handover). Use `#N · Area · Short task` across the worker chat, updates and PR. State the main risk and its check up front. End the final reply with a two-line TL;DR covering the result, verification and remaining risk or next step.

1. The coordinator alone edits the CSV. Record assignee, source SHA, next review and blockers in the package report. Move the status from queued through evidence, layout, levels, filler, detail, integration and accepted. A blocked package records its last passed stage and the exact view or measurement needed. Other packages continue.
2. Street custody in the CSV means responsibility for checking the entire named line for missing or duplicated spans. Local construction follows the narrower bounds above. B0 retains already built sections. W1 checks all Cervantes joins with E1. W2 checks all Eva joins with E2. Each junction has one geometry owner and two reviewers from adjoining sections. Resolve overlap before editing.
3. At each join publish a shared ID, world x/z in metres (+x east, +z south), floor elevation and datum, heading, usable width, paving grid origin and pitch, wall endpoints, openings, collision limits, evidence IDs and confidence. Preserve survey offsets. Do not snap conflicting traces to hide disagreement.
4. Each builder starts from the recorded pilot SHA in an isolated worktree. Keep area work under `src/pilot/areas/<ID>/`, `public/pilot/areas/<ID>/`, `scripts/pilot_<ID>_*` and `docs/reviews/pilot/<ID>/`. Isolate essential shared wiring in a separate commit. Publish only to the assigned, authorised area branch and open a playable draft PR against `pilot/afterlight-villacana`. Include camera links, rendered comparisons, test results, reviewers, uncertainties and dependencies. Keep original photos out of Git. A private preview alone cannot serve as the handoff.
5. Integrate one package at a time and test both neighbours. If a join regresses, keep the last working package active and return the failing package with reproducing coordinates. Re-review neighbouring evidence whenever a boundary moves.

## Integrator requirements before enabling new ground

The current pilot has a local ground plane, fixed shadow bounds and a ground shader with room for 16 lane segments, eight rectangles and four mats. Appending the resort would silently lose geometry or surface detail.

- Provide a loader keyed by stable area and feature IDs. Each module declares bounds, joins, ground and height queries, collision, meshes, foliage, local emitters, camera presets and disposal. Keep a shared coordinate system and deterministic seeds. Use named axes for paving. Reject over-capacity data in tests before it reaches a shader.
- Load the active area and approaching neighbours. Share distant low-detail buildings and assets, load close detail before crossing, and discard unused meshes and audio nodes. Fit shadows to the visible route. Derive each pool's cutout and water collision from the same ring. Check overlapping and missing surfaces on every shared edge.
- Prove this with two adjacent packages before rolling out. Run a synthetic case exceeding 16 segments, revisit the same join three times and compare object counts, draw calls, memory and frame times. No missing tiles, growth in retained sections, doubled birdsong or visible shadow jumps.
- Proposed performance gate on the same physical desktop and phone, same quality, resolution and route as B0. Record device and browser. Target 30 fps or better on performance mode and at most 10% regression in p95 frame time on existing views. Report missing hardware tests as pending. Software WebGL is useful for correctness only.

## Evidence and independent review

Apply [project instructions](../../../AGENTS.md) and [placement verification](../../PLACEMENT_VERIFICATION.md). Review the reference model in Inspect Layout and with Show details. Compare the actual pilot separately at matched cameras. Store reports in the pilot folder. Shared data and evidence graphs remain read-only. A missing source correction or photo request goes into the report for separate follow-up.

| Gate | Required evidence before advancing |
|---|---|
| 1 · Coverage | Identify features, solved cameras, source planes, exact limits and blind spots. Read full-size originals where available. Record unavailable sources. Request a specific standing point, direction and landmark for missing views. A single image alone does not establish depth. |
| 2 · Layout | Overlay the skeleton, aerial, Inspect and matched pilot views. Trace openings, setbacks, path widths, patio boundaries and pool outlines. Preserve registry geometry. For proposed measured changes use two solved cameras or one solved camera plus georeferenced aerial, at most 0.30 m RMS, held-out errors and independent review. Only a current scoped placement-verified-by graph edge confers placement approval. |
| 3 · Levels | Check `data/levels_survey.json` and `scripts/lidar_check.py`. Report survey tolerance, rise, direction, count and landing elevations. Check visual surfaces against player height on both sides. Unknown heights remain estimates. |
| 4 · Filler | Identify generic walls, hedges, balconies and gates contradicted by photos. Suppress only the affected pilot instances. Record the reason and verify that no background wall closes an opening. |
| 5 · Detail | Match doors and recess depths, rooflines, beams, fixtures, plaster wear, planting silhouettes and paving. Check branches support visible leaves. Compare shadows and colour at midday before grading golden hour. Leave uncertain details explicitly labelled. |
| 6 · Integration | Repeat the walk from both directions with adjoining areas loaded. Check collision, eye height, audio transitions, controls, Save still and performance. Verify all relevant B0 views and the deployed pilot asset. |

A reviewer who did not build the package signs each gate at the reviewed SHA. A second subagent independently walks and critiques the integrated result. Supply at least the approach, reverse and close detail with photo IDs, camera pose, field of view and matching stills. Include one oblique or low view across each paving join. Keep originals out of Git. For every discrepancy record expected versus observed, location, severity, suggested improvement, owner and retest. Ask each reviewer for the highest-value remaining improvement, even on a pass.

Block acceptance on wrong connections, levels, occluded doorways, floating foliage, broken paving grids, missing structural landmarks, privacy violations or a regression to an accepted route. Minor appearance differences can remain listed with a follow-up owner. Label unsupported sections provisional and exclude them from verified route totals. A visual pass cannot upgrade survey confidence.

## Dispatch templates

**Area builder**

> Take package [ID] at [SHA]. Read the queue, the adjoining reports and the cited sources. Return a photo and feature list, map overlay, proposed join coordinates and conflicting evidence first. Stop at each gate for independent review. Build only the approved span. Return the patch, matched stills, route test, unresolved items and a proposed improvement. Publish the playable draft on your authorised area branch. Request the final independent check after corrections. Do not merge your own work.

**Independent accuracy reviewer**

> Review [ID] gate [number] at [SHA]. Reopen the original sources and Inspect independently. Compare the pilot from matched and reverse views. Look for a counterexample to the builder's interpretation. Return pass, revise or blocked with source IDs, observed deviations, measurements, the most important correction and how to reproduce it. Sign only work you inspected.

**Integration reviewer**

> Start one area before [ID] and leave through the next. Repeat in reverse on desktop and touch where available. Check seams at walking height and looking down, alternate lighting, muted and enabled audio, collision, private boundaries and performance. Return exact failed positions and a ranked improvement list.

## Final merge decision

The builder owns the review cycle. Reviewer A checks accuracy and reviewer B checks construction, including exposed ends and undersides, paving seams, foliage support and a downward sweep. Obtain an independent visual scorecard from reviewer V under the Elena PRD for every visible change. After corrections and a visual pass, delegate to a **fresh reviewer C** who did not build the candidate. Supply both PR and evidence links. No duplicate coordinator review is needed for unchanged work.

1. Fetch the current remote pilot base and record its SHA, all input heads, candidate SHA and tested tree. Use an isolated worktree. For related PRs, the designated integrator reconciles them on an authorised integration branch, keeps both evidence directories and submits one PR to the pilot. Never merge the separate drafts on top of that result.
2. Review the exact candidate against the base. Check the allowlist, shared camera list, shaders, generator ordering, imports, ground heights, joins and collision rules. Even automatically combined files can shadow a symbol or duplicate a helper. Test direct camera starts without steering, reverse travel, lateral crossings and rendered floor continuity. Verify the publication checks below. Reuse evidence only for the same tree and test environment.
3. Return **SAFE FOR PILOT** or **HOLD** with the SHAs, checks, blockers, reproductions and owners. Record photographic acceptance separately. Keep visually incomplete work in draft. A technical pass alone cannot authorise a visible change. It cannot certify surveyed placement or count an unfinished link as walkable. Send failures to the builder for correction and independent retest.
4. Only an authorised integration operator may merge. Wait for the candidate's required CI and recheck the remote base and head immediately before merging. Process one merge at a time. If either changed, test the new result and obtain a renewed decision. Confirm the resulting tree and the live pilot preview. Escalate only unresolved conflicts, failed checks or decisions that change scope.

### W1 and W2 handoff

The integration supersedes the original patch instructions in the [W1](W1/README.md) and [W2](W2/README.md) reports. Both areas are already wired in this candidate. W1 starts centred at yaw 239.2 degrees so forward travel clears the grille. Run `scripts/pilot_W1_views.cjs` and `scripts/pilot_W2_route.cjs` with Node against the same server as the Elena test. The planter transition near Miguel, the Eva gate taper, planting density and physical-device performance remain open. D2 owns the missing street connection. Keep both areas provisional pending photographic review.

## Publication checklist

The integrator runs applicable source checks such as `python3 scripts/check_dali_threshold.py`, `check_eva_lane.py`, `check_silvia_tunnel.py` and `check_paseo_wall.py` under scripts. Run the area tests, `node scripts/pilot_elena.cjs` against Vite with PILOT_BASE set, and `npm run test:layout`. Record baseline failures separately, including the existing South Dalí rise discrepancy at this snapshot. Resolve any affected discrepancy before accepting that span.

Run `npm run build` with zero TypeScript errors. Restore any build-generated changes to `public/patio-walls.json`, `public/path-network.json`, `public/reference-index.json` and `refs/graph.json` before committing. Require `python3 scripts/check_placement_changes.py --base origin/main` to exit zero. Limit staged changes to `pilot.html`, `src/pilot/**`, `public/pilot/**`, `scripts/pilot_*`, `docs/PILOT.md`, `docs/reviews/pilot/**` and `vite.config.ts`. Never edit `index.html`, `src/app.ts` or Roam files. Publish only to explicitly authorised branches. The sole integration target is `pilot/afterlight-villacana`. Never force-push. Do not merge to main without David’s approval. Confirm the PR preview serves the reviewed build and publish direct camera links, review status and known gaps.
