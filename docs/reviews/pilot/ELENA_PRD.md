# Villacana · One continuous walk from Calle Elena to Barraka

Product requirements · 15 December 2026 · Pilot baseline [eec3440](https://github.com/daveyboyc/villacana-venture/tree/eec3440) · [Live start](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=H1&t=midday) · [Tracker #381](https://github.com/daveyboyc/villacana-venture/issues/381)

## Product decision

A visitor starts under the beams in Calle Elena and eventually walks to the sea by recognising Villacana's actual streets, entrances and planting. The journey should look convincing when the visitor turns around, looks down or steps sideways. A camera preset is a review aid. Reaching another preset by reloading the scene does not count as walking there.

Keep the survey, 3D model and existing pilot work. Improve one adjoining stretch at a time, starting at the first missing connection or conspicuous visual defect a visitor encounters. Rework a failed stretch in place until it passes. Preserve approved geometry and compare every revision with the last accepted view. Avoid rebuilding the resort from scratch.

This document governs priority and acceptance for the photorealistic pilot. The whole-resort PRD retains the package boundaries, source inventory and engineering checks. This order supersedes its earlier parallel waves. Existing deployments remain available for diagnosis. Reassess them under the new standard before calling them complete.

## First milestone · Elena and the two nearby pools

Start at H1. Walk the covered hall to Miguel, visit the north pool and return. Follow the supported public route to the middle pool and Eva. Test the Cervantes–Dalí–Eva return loop in reverse as well. Record separate legs where the network branches. Never assume a shortcut across Miguel or a private court.

| Stretch | First defects to resolve | Evidence to capture |
|---|---|---|
| Covered Elena | Count every visible opening by side and order. Model the depth of recessed doors, reveals, thresholds, rafters and contact shadows. Preserve detail above the beams. | IMG_2520, H1, reverse view and an oblique doorway close-up |
| Elena–Miguel | Replace overlapping curb ends with one rounded plaster return. Separate soil, lawn and paving cleanly. Align grout through the junction and seat both drains flush. | H3, IMG_2459 where applicable, the reported corner from eye height and looking down |
| North pool | Check the waterline from the whole perimeter. Trim the underlying Dalí turf instead of relying permanently on the existing mask. Inspect deck edges, ladders and surrounding homes. | IMG_2204, H8 and H17, low view across the drain |
| Middle pool, Eva and Cervantes | Preserve the gate taper, check porch levels and trace branches to attached leaves. Resolve distant repeated crowns and all visible blank ends. | MP2, W1, W2, IMG_2549, 2706, 2709 and 2710 |

These are starting references. Confirm the subject and bearing of each image before using it to place geometry. Add a new reference when a starting image only shows context.

**Exit test.** A reviewer starts at H1 without using a map jump. They reach each agreed destination and return using normal movement, without a reload, visible terrain gap, snag, unexplained step or duplicate sound. They repeat the disputed joins at low speed, off centre and in reverse. Every visible stretch must also pass the visual review below. An unresolved link keeps the milestone open.

## How to choose the next stretch

1. **Audit before building.** Overlay the mapped public paths, model footprints, levels, entrances, photographic viewpoints and current pilot collision surfaces. Walk out from H1 until each branch fails. Save a north-up map and a gap register with coordinates, last reachable point, cause, nearest camera, owner and a reproducible test. Start with the twelve recent pilot deliveries. Preserve their technical results.
2. **Repair the first break.** Select the shortest useful stretch between recognisable features, typically a junction, gate, bend or frontage. Give it one owner. Include both sides, everything overhead and underfoot, and adjoining scenery visible from the path. Aim for 20–30 m of background beyond the boundary and extend to natural occlusion where the view is longer.
3. **Connect existing work.** Evaluate the Dalí–Patricia–Silvia–Jorge approach and the Eva east–Teodoro–Picasso approach against the map. Record the actual chain of public edges and choose the best supported route to the Paseo. Treat south pool, parking, other pools and northern branches as adjoining destinations. Do not force an arbitrary order or assume that separately loaded studies already meet.
4. **Reach the sea.** Join the coastal walk to the inland scene with continuous ground, lighting, audio and collision. Rework the Paseo, Barraka entrance, boardwalk and beach in both directions. Walk H1 to the beach and back in one session. Only then count the full journey.

Publish four labelled map states, with colour as a secondary cue. **Complete** (green) means reachable from H1 and visually accepted. **Playable** (amber) means reachable with visual work outstanding. **Provisional** (blue) means disconnected or dependent on an unresolved structural assumption. **Unbuilt** (grey) means absent. Label inferred features separately even on green stretches.

## Evidence and inference

**90% is a planning hypothesis about layout coverage.** Test it before relying on it. Freeze the proposed corridor and branch list. Split the centreline at material changes in evidence. Count each public edge once. Divide the length with a consistent mapped alignment, width, levels and supported endpoints by the total proposed length, including gaps. Record metres and percentage, the source revision and all conflicts. Report H1-reachable metres and visually accepted metres separately. No one of these measures proves the others.

| Evidence | Permitted action |
|---|---|
| Map and model agree, with consistent survey or photo support | Reuse the footprint, path, grade and structural anchors. Check them in Inspect Layout and Show details. Verify the pilot at walking height. |
| Layout is supported but detail is missing | Infer reversible details from the nearest photographed matching frontage. Record the analogue, dimensions, plausible range and how to replace it. Continue building while awaiting a photo. |
| Sources disagree on an opening, public access, pool edge, elevation or safe clearance | Model the best-supported visible context provisionally. Keep disputed access closed. Retain both interpretations, request the resolving evidence and continue on the supported side. |
| A later photo contradicts a previous choice | Reopen the affected span, correct only what changed and rerun both adjoining walks and matched views. Keep the prior still for comparison. |

Use photos for appearance, sequencing and sightlines. Prefer surveyed heights and solved views for dimensions. A single image rarely settles depth. Never count an invented shortcut as public access or upgrade an estimate to a surveyed measurement. Small cosmetic estimates may remain after visual approval if recorded and independently accepted.

### Photo request register

Use one shared list in the pilot review folder, linked to the map. Deduplicate against existing requests. Each record needs an ID, coordinates or landmark, view direction, missing fact, current assumption and confidence, impact on travel, requested framing, owner, status and retest. Group requests by walking route so David can collect several on one visit. Keep originals out of Git and avoid people and readable name plaques.

| Priority | Shot request | What can proceed meanwhile |
|---|---|---|
| First visit | From both ends of Elena's covered hall at eye height, then a side view across a recessed doorway with a known tile width in frame | Model every supported opening and estimate reveal depth from its nearest matching neighbour |
| First visit | At the Miguel lamp, face the lawn corner from each path. Add a low oblique that includes both drains and several full tiles | Round and join the curb using a nearby photographed return. Keep disputed levels provisional |
| Before connecting Eva east | From the last reachable gate, photograph towards Teodoro and back towards the pool from the same threshold, including both wall ends and paving | Finish the visible frontage on each side and keep the crossing closed until confirmed |
| Coastal visit | From the end of the green boards look back to the sign and restaurant. Reverse from the sign towards the sea. Include board ends, planter base, boat and first bed row | Detail the existing boardwalk. Estimate movable furniture by group and leave the endpoint adjustable |

## Barraka · Rework the existing pilot

[Existing review](https://github.com/daveyboyc/villacana-venture/tree/eec3440/docs/reviews/pilot/B3) · [Return from the sand](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=B3B&t=midday)

The earlier #393 delivery established a local route and surface transitions. Its pilot uses the reference façade, boardwalk and beach verge, omits seating and the lower room, forces opaque glazing and shares a flat sea plane with the coastal scene. Preserve the tested route, corrected window grouping and useful model anchors. The area remains provisional. Begin reference work now. Schedule construction when the connected walk reaches the coast.

| Pass | What must change | Proof of improvement |
|---|---|---|
| 1. Restaurant and approach | Give the terrace depth, shaded furniture, awning supports, believable glazing and visible recesses without building a playable interior. Restore pots, shelter, weathering and irregular grass. | B3D and return view against IMG_2604 and 2618. Show the façade obliquely as well as head-on. |
| 2. Sign and boardwalk | Finish the planter footing, soften plaster edges, root dense planting, vary timber wear, expose individual board edges and show sand collecting along the sides. | B3 and B3A against IMG_2616 and 2346–47. Repeat the bend, header and sand crossing tests after every geometry change. |
| 3. Beach and horizon | Build the photographed rows of blue and white loungers and thatched parasols, the boat and contact shadows. Add disturbed sand, a wet shoreline, wave movement and changing reflections. Preserve the sea sightline. | B3C seaward against IMG_2347 and 2225, keeping the cream timber beds distinct from the plastic rows in 2223. Use 2615 for the seaward wall detail and stacked loungers. B3B needs a new inland return from the sand. IMG_2618 supports the façade only. Include a stationary clip long enough to see waves. |

For every pass show the source photo, original 3D model, previous pilot and candidate at comparable camera poses. Record any mismatch in bearing or field of view. The beach must remain recognisable in neutral midday light. Golden grading cannot compensate for missing objects or flat surfaces. Keep the disputed rope line provisional. No people, names or copied photo backdrops.

## Review, rework and release

Four builders may work on one stretch under one issue owner. Divide work into architecture, ground and levels, planting and props, and materials and light. Use disjoint files and separate worktrees for concurrent edits. The owner reserves shared paths and integrates the results. Specialists must not each claim the same issue. Reviewers must be independent of the work they judge.

| Review | Decision required |
|---|---|
| A · Accuracy | Compare the plan, model, photos, reverse views and evidence register. Sign coverage, layout, levels and replacement of generic geometry before detail. |
| B · Construction | Check every edge, underside, joint, opening, water boundary and contact point. Test new and adjacent routes in both directions, including low and lateral views. |
| V · Visual quality | Score the exact candidate from matched midday, golden hour, reverse and close views, plus an uncut walk. Identify where the candidate improves on the model and previous pilot, and what still looks artificial. |
| C · Final integration | Keep the existing queue's final reviewer role. Check A, B and V evidence, regressions, required CI and the exact base, head and tree. Withhold approval on any missing or stale visual decision. |

**Required visual threshold.** Before work, freeze a shot list with positions, directions, FOV and reference IDs for the approach, reverse, close detail, every disputed join from low and off-centre angles and every named view for the stretch. Repeat at midday and golden hour and include the uncut round trip. Missing evidence for a signature feature, public link, structural dimension or required comparison is a HOLD for the affected span. Only documented minor reversible estimates may pass with independent acceptance.

Score each required view from 0 to 10 in five categories with equal weight. Assess architectural form and recesses, surfaces and wear, planting and objects, light and shadows, and fidelity to the photographed scene. Require a mean of at least 8 for each view and no category below 7. Use 5 for recognisable but generic, 7 for convincing with visible simplifications and 9 for close photographic agreement at walking distance. Use Afterlight for lighting and finish, Villacana photographs for local truth. Explain each score with visible evidence. Missing reference coverage must be declared.

A visible placeholder, floating plant, open wall end, broken paving grid, missing signature feature, blocked public path, false connection or camera reload on the claimed route is an automatic hold regardless of score. Return a failed candidate to its owner with a marked frame, position, expected result and retest. Fix the highest-impact defect first, recapture the same views and repeat until passing. After two failed attempts at the same defect, identify the missing measurement or technical cause and change approach. Keep the draft open. Only a genuinely external dependency needs David's input.

**Dispatch and merge.** The coordinator checks the live tracker, reserves one eligible connected issue atomically and uses one numbered branch and integration worktree. Unregistered follow-ups require a reviewed queue scope before dispatch. If automatic priority would claim a disconnected build, pause that dispatch and reconcile the backlog first. This is a coordination rule. The existing script cannot evaluate photographic quality or reachability.

Keep the pilot separate from Roam. Use only the pilot allowlist. Keep residents' plaques blank, all scenes unoccupied and all pools free of glass barriers, fence proxies and invisible perimeter walls. Preserve water collision, touch and desktop controls, settings, Save still, quiet surf and birds. Verify audio once per scene, shadows during movement and the same route at both lighting presets. Physical phone and desktop measurements remain explicit work under #410. Target 30 fps in performance mode and at most 10% p95 frame-time regression on matched devices.

Run the established build, generated-file restoration, placement, route, layout and CI checks. Record unrelated failures and hold any affected span. Recheck the latest combined tree after each pilot advance. Only the queue may land a passing change into pilot/afterlight-villacana. Verify the live #377 assets and repeat the walk before closing and releasing. Never force-push or merge to main. No routine owner approval is required after independent sign-off.

## Backlog at the baseline

Eight open child issues remain under #381. The parent is excluded. These tickets measure the original backlog. They omit the new visual work.

| Work | Existing issues |
|---|---|
| Dalí, parking and Patricia–Silvia connections | #434 (draft PR #435), #389, #391 |
| Main and toddler pools, Picasso and northern approaches | #395, #396, #397 |
| Coverage and physical-device checks | #398, #410 |

**Stage the inventory.** #398 starts with a read-only checkpoint on the issue. Publish the frozen edges, sources, two-way results and unresolved links there without claiming or closing the whole registry. Final reconciliation of all assets and exclusions follows all area reviews. Give any interim repository delivery its own reviewed, numbered scope. Never use the inventory claim to land unrelated work.

**Dispatch at this baseline.** The queue orders by P1–P3 then script order. #410 can precede #398, which comes last within P3. Check tracker children, labels, dependencies, existing branches and live reservations again before claiming. Preserve #434 and draft #435 even though #434 is absent from the baseline scope table. Its D2 reservation conflicts with #389 and #391. Do not edit reserved queue scripts or dispatch competing work. Reconcile eligibility and obtain reviewed scopes before construction. Unnumbered #448 stays draft without a queue landing path.

**First dispatch proposal.** Scope the H1 reachability map and gap audit under #398. Record the existing claim on #434 without duplicating it. Prepare separate follow-ups for the Elena hallway, Miguel curb and drainage, pool perimeter, and Barraka passes above. These are proposed tasks, not newly opened issues. Reuse existing evidence from completed tickets. Report verified metres, open gaps and visual holds alongside ticket counts at each handover.
