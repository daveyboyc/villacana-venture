# Run log

One entry per coordinator run ([WORKFLOW.md](WORKFLOW.md)), newest first. Read the lessons before starting a run, and add
an entry at the end of every run, including one that failed or built nothing.

Write what happened, not what was hoped for. A lesson goes in the list only if it changes what the next run does. Change
or remove a lesson when a later run shows it is wrong, and say which run showed it.

## Lessons

From run 1 (25 December 2026):

- **Search the photos before calling a note unprovable.** Use camera position and heading, then look at a contact sheet. The
  photos that settled this one, IMG_3167 to IMG_3170, had no useful titles or tags.
- **Say "NOT BUILT" in the title of a claim.** The first draft was marked ready and merged while it held only photo notes. A
  description saying "do not merge" was not enough.
- **After adding a walkable terrace, rebuild the ground under it** (`scripts/lidar_check.py grid` with a tight `--box`), then
  set its height. The laser survey reads a raised patio as ground.
- **The builder runs `npm run test:layout` before handing over.** GitHub does not run it, so a green pull request can still
  fail it. If it fails away from the work, run it on plain `main` before looking for the cause.
- **Look at Afterlight in the first round.** It paints some of the 3D model's data files, so a new surface can turn up there
  on its own.
- **After any fix to a shape, look again at everything it touches.** Each round's worst fault was made by the work itself, and
  the second passed every automatic check.
- **Read what a red placement check names before acting on it.** If `main` moved while the checks were starting, it can blame
  the pull request for someone else's change. Merging `main` again clears that.
- **Check generated evidence before placement.** #503 left later PRs with a stale photo index. Under [#793](https://github.com/daveyboyc/villacana-venture/pull/793), CI refreshes [generated placement evidence](WORKFLOW.md#shared-indexes) and checks the remaining evidence before placement.
- **Turn a verifier's catch into a check** when a script can see it, and run that check on the old code to prove it fails there.
- **Commit and push after each stage.** The usage limit stopped the builder twice.
- **Sync `main` before the last checks.** Resolve conflicts in source. Leave shared indexes to the bot.

## Entry format

```markdown
### <date>: <piece> (<area>)
- **Asked for:** the note, fault or list item
- **Evidence:** photos used, what each settled, what none of them shows
- **Built:** features added or changed; pull request
- **Verifier:** rounds, verdict, what it caught that the builder missed
- **Checks:** passed, failed, not run
- **Time:** start to finish, and the slowest step
- **Went wrong:** wasted work, wrong turns, tools that failed
- **Left open:** what still waits, and for whom
```

## Entries

### 30 December 2026 · Verified PR handoff (#818)

[Draft #822](https://github.com/daveyboyc/villacana-venture/pull/822) moves routine merge checks into a disabled workflow. A read-only replay recognized completed checks on #815 and held pending #819. Both fault and South Pool jobs use the name `compare`, so the gate also checks the workflow. Offline tests exercise verdict withdrawal and pinned squash requests. Independent review, David’s decision and a monitored first merge remain outstanding.

### 30 December 2026 · Covered passages (#807)

Extracted the Elena bays and end levels, mounted the numbered registry spans and Silvia, and adapted the existing Miguel and Jorge 39–67 passages. Ground rays caught a mismatch at the Cervantes landing. The view along tun-005 showed outdoor awnings through the wall. Both have regression checks in the [tunnel test](../scripts/coverage/tunnels.cjs). [Placement limits and render instructions](reviews/tunnel-kit/README.md). The first review found that axial checks missed an inaccessible approach and the camera-local ground sheet. Extend the probes past both ends, include the rendered backing mesh and sample the sun’s depth map. Silvia uses per-material batches. The second review showed that a mesh can exist behind another wall. Check the first hit from eye level and the ground support under each arch foot. The revised draft needs independent review.

### 30 December 2026 · South Pool lamp · #805

Villacana merged main at 659e5d8a into the draft, moved the lamp clear of the steps, removed flowers on the bare return and lowered the opposite border. [The two lawn views and the gate](reviews/pilot/L3-garden/README.md) now have visibility tests for both post and cap. The earlier gate-only test missed the block from the lawn. Keep the pixel offsets and all 23 unsigned estimates open for independent review.

### North Pool · #802 · Calle Isabel gate

[Draft #802](https://github.com/daveyboyc/villacana-venture/pull/802) closes the gap in the north-east corner. Most of the visible fault was the floor: anywhere without an authored walk, Afterlight hides its own ground and shows the aerial sheet. `world.ownFloor` lets an area keep its drawn ground without opening or closing anything. After #801's review, the check also compares new work with generated house detail. It caught a wall running into a porch column.

The first independent review failed it on three points: unfinished ground seen through the gate, generated windows beside it, and 62 m² of patios cut off while the notes said nothing was. The fixes carry the lane to its far crossing, build the photographed openings and close the private ground on purpose. Lesson: compare the set of reachable cells with main, and look through every new opening as well as at it.

### 30 December 2026 · South Pool response to independent review · #805

Villacana addressed the [four findings](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8213935096). The two lawn angles show louvres on both faces, the crown clears IMG_3034, the north hedge hides the light and the flags descend to the bed tip. The first walk caught a height discontinuity at the joint. After correction all 1,112 samples and 60 tread checks passed. Keep the 23 refreshed estimates unsigned for a new reviewer. Check the full projected crown and the reverse side of an open shutter whenever the photographs constrain what must stay out of view.

### 30 December 2026 · South Pool estimate review · #805

Villacana joined the gate kerbs to the beds, extended the clipped hedges and realigned the yucca. The [standing photo decision](PLACEMENT_VERIFICATION.md#afterlight-detail-photo-estimates) now has a separate review path. All 21 original records and both changed hedge ends await independent checks. The production build and 1,112 L3 route samples passed. Keep the draft on hold. Check the hedge endpoints in source data as well as in the render so the collision model follows any change.

### 30 December 2026 · South Pool · draft #805

Villacana reproduced the empty Jorge approach on 74ab988a. The [garden candidate](reviews/pilot/L3-garden/README.md) uses the coast garden from Jorge, separates the arcade beds and revises the visible fronts and planting. The independent baseline check retained #674. The hidden ends still need square-on photos. Keep placement and visual review open. Compare the grass mesh against the water from the approach as well as walking through the join.

### North Pool · #801 · alley gate

[Draft #801](https://github.com/daveyboyc/villacana-venture/pull/801) replaces a hoop over bare ground with the photographed gate junction. Two faults were invisible to type checks: the Elena renderer skips plain three.js materials without an error, and the coarse terrain sheet rose through a new floor when seen from fallback ground. `check_north_alley.cjs` now fails on the first. A new `floorAbove` hook on the world prevents the second.

### 30 December 2026 · Shared Afterlight checks (#809)

[Draft #810](https://github.com/daveyboyc/villacana-venture/pull/810) adds a separate comparison job. [Replaying the failed heads](AFTERLIGHT_FAULTS.md#failed-head-replays) found the 29 detached crowns on #799 and the 40 walk-through pieces on #798. An early version missed three pots because it treated their planting as separate furniture. The check now groups those bowls with their contents. Independent review failed on `1538cb54` because support rays missed plinths and decks and convex bounds covered open ground. The revision tests actual support and face geometry. Replay good placements as well as failed heads before handing off a new geometry check. The build and placement gate passed. No scene change or area approval. Independent recheck pending.

### 29 December 2026 · North lanes (#796)

The first eye-height check showed bare space below 6265501. Restoring the corner of the X3 terrain cutout and banking down to the horizon fixed it. The vertex mean also fell outside its concave footprint. The revised probe checks interior points, both terrain meshes at the feet, four facade anchors and three Bolivia road samples. Independent review pending. The frozen #750 H1 capture already reports stale on main.
### 29 December 2026 · Walking inside David’s boundary (#783)

- **[X3 review](reviews/walkable-boundary/ground.md#x3-collision-review--29-december)** · After the failed review of `48ef6e3a`, merged main through #774 and #790. Replaced collision name matching with construction tags. The Player stopped at the gate, hedge and ironwork. The terrace test exposed an extra full-height extrusion in X3. Using the existing Base cutout kept the stair approach open. Test the gate centre separately from its piers, and scan the geometry independently of the tags being tested.

- **Main integration** · Merged #789 and the automatic index update at `98592ec1`. Preserved the region loader, Juan Gris wall checks, eight off-route patio interiors and all 53 protected meshes. [David's estimate](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005) covers the original overlay and its first promotion to a barrier only. The placement suite rejects reuse. Keep the bridge photo request and all five questions open for field correction. Villacana owns independent review.

- **Failed review follow-up** · Afterlight now checks its own drawn walls and hedge cores on fallback ground. The regression caught a full-height terrace block across Enrique’s steps, now drawn using Base’s cutout. West sand follows the paseo end tangent. [New flood](reviews/walkable-boundary/REPORT.md) at aa34a037 reaches 75,155 m² inside, zero outside. The Player passed all 20 directed trips and stopped at nine collision targets. [Physical measurement limits](reviews/walkable-boundary/placement/comparison.md) persist independently of #793. Test drawn walls from both sides when extending terrain.

- **Follow-up** · [Photo comparison and collision tests](reviews/walkable-boundary/ground.md#why-the-two-approaches-stopped). Guillermo’s paving had a 25 cm exclusion at each end. Two generated rails obstructed the shop landing and pool steps. The combined player now completes all four trips both ways and stops at the closed gate from both sides. Keep the unresolved placement estimates. The earlier isolated paving check grouped both ends with private locations. Check the actual barrier and vertical support before interpreting a refusal as a private entrance.

- **Result** · [Draft #791](https://github.com/daveyboyc/villacana-venture/pull/791) shares Base ground and solids with Afterlight outside authored floors. The boundary clips movement with the display on or off.
- **Evidence** · [Measurements and limits](reviews/walkable-boundary/ground.md). All five joins passed in both directions. The beach walk caught a gap at the Barraka sign planter. Its existing geometry now blocks fallback walking. The #750 meshes and camera walkability match. Historical H1 is stale on main too.
- **Next** · Keep lower Guillermo #645 open for placement evidence. Villacana coordinates missing evidence and independent review. No merge or placement approval.
- **Possible lesson** · Check a blocked point beside every authored path when adding fallback terrain. A successful trip down the centre missed the planter.

### 29 December 2026 · South-east rows (#757)

- [Draft #797](https://github.com/daveyboyc/villacana-venture/pull/797) inherits parcels 6465541–6465550. [Builder evidence](reviews/southeast-row-757/README.md) includes the sightline from Barraka beach.
- The first coastal render left the rear houses above the backing. Extended the lawn and checked support in both builds. Build, placement, geometry and Layout passed. Independent review pending.
- Check visibility from the next public viewpoint when the nearest saved camera faces an obstruction.

### 29 December 2026 · Juan Gris west patio integration (#754, #756)
- [#789](https://github.com/daveyboyc/villacana-venture/pull/789) adds a per-region loader and all eight inferred west patios. [Lane and patio comparisons](reviews/juan-gris-754/README.md) include both rollback modes. The independent review passed inheritance on `1953ecfb` and left Elena finish open.
- Villacana granted the index slot after #742. Merged `e85ed226` into the builder branch. The source patch matches the reviewed patch. Regenerated the three shared indexes. Reference and placement checks passed. The archived #787 scene digest also fails its freshness test on unmodified `e85ed226`.
- The [PR checkpoint](https://github.com/daveyboyc/villacana-venture/pull/789) tracks the integrated head, CI, North Pool review and re-verification. No deployment claim.

### 29 December 2026 · Middle Pool south arch and gate (#617)
- **Asked for:** the missing arch, double gate and bench planter at the pool end of Calle Silvia.
- **Evidence:** IMG_2334, IMG_2335, IMG_2192.
- **Built:** arch, leaves, bench planter, tile picture, planting and drain in Afterlight. The gate moved 3.2 m into the lane in Base and Afterlight, from the shared record. [Comparison](reviews/south-gate-617/README.md).
- **Verifier:** first round rejected, four faults: metal ribs no photo shows (copied from an old note in the record), a slit beside the arch, floating scrolls, a planter half its photographed length. All fixed; second round in #742.
- **Possible lesson:** when a new piece and the model disagree, measure one photo with something of known size in it before choosing.
- **Went wrong:** the old walking corridor was tied to the gate's position, so moving it closed the lawn edge. The circuit test caught it.
- **Left open:** low border on the left beyond the gate; a solved camera for the gate's exact place.
- **Owner decision:** David approved the gate at the best photo estimate. Recorded as an [owner-approved estimate](PLACEMENT_VERIFICATION.md#owner-approved-estimate-david-2026-12-29) for 11 features, still unverified. Photo request `south-gate-position` stays open.

### 30 December 2026 · Dalí tree support (#758)

- [Draft #799](https://github.com/daveyboyc/villacana-venture/pull/799) reproduced the review finding at 29 anchors. [Matched aisle views](reviews/dali-758/README.md) and the instance probe now show contact at all 102 trees. The shared far model is unchanged. Fresh review pending.
- After the #791 sync, the whole-resort test caught a reverse approach into the D2 hedge. Extended collision to its outer face and tested both sides and rollback.
- Include a check for contact between separately instanced trunks and crowns when a distant model becomes visible from the street.

### 29 December 2026 · Dalí street inheritance (#758)

- [Draft #799](https://github.com/daveyboyc/villacana-venture/pull/799) inherits the west fence and garden fronts. [Builder checks](reviews/dali-758/README.md) covered fence endpoints, closed leaves, open crossings and 102 backdrop anchors. Build, placement and geometry passed. Independent review pending.
- Sampling the joints caught a leak at the final fence post. Include both endpoints when probing each barrier run.

### 29 December 2026 · Eva and Dalí toward Patricia (#676)

- **Result** · [#744](https://github.com/daveyboyc/villacana-venture/pull/744) distinguishes the old 3.804 m gap from the [current landing and survey pin](reviews/dali-676/README.md). The new evidence explains why extending the path by that amount would be wrong. No change to either scene or access. Keep [#676](https://github.com/daveyboyc/villacana-venture/issues/676) open.
- **Evidence** · Nine originals including IMG_2552, IMG_2291–93 and IMG_2701. The [player trace](reviews/dali-676/replay/routes.json) reproduced both stops, successful retreats and missing reverse starts on `b173f2b`. The first software render timed out. Keyboard and emulated touch checked 131 supported samples with drawing off. The first local Layout and scene scans timed out. A diagnostic log polluted the second scan’s JSON. With longer software renderer timeouts and clean output, Layout passed 21 routes and the scene scan found no new or worse faults. The [independent reviewer](reviews/dali-676/independent/README.md) confirmed support at 44 endpoints and reproduced both breaks at midday and golden hour. Survey accepted. No route, placement or Elena finish approval. The verifier also caught a requested light being mistaken for the rendered finish. The revised comparison checks the active finish. All 18 Afterlight views loaded on walkable ground and the route trace matched exactly. The [independent overhead](reviews/dali-676/independent/patricia/README.md) confirms the hatch, five-tile ramp and grate in all three Inspect modes. At 4709dfc both public stops and retreats passed on keys and emulated touch. See the PR for the latest visual verdict and delivery state.
- **Next** · Capture the [requested profiles](STATUS.md#for-dave), check the Eva curve around the island and register the ramp and drain together before construction. Do not infer a route to Jorge.
- **Possible lesson** · The survey builder found a passing rise sampled well beyond this ramp. Trial a location check for the comparison line against its named support. It should flag Patricia and accept an independently located control before anyone proposes a gate change.

### 29 December 2026 · Shared indexes (#746)

- [#793](https://github.com/daveyboyc/villacana-venture/pull/793) moves all prebuild outputs, including the stale photo references, scorecards, confidence and issue pages found on #791, to a serialized workflow on main. Placement passed locally with both graphs rebuilt. The dry run preserved both changes after a stale push and made no extra commit on rerun. See the PR for CI and independent review status. The first live bot push remains to be verified after merge.

### 29 December 2026 · Wave 2 planning (#746)

- Checked current claims and play notes at 2a6394db. Preserved existing reservations. The 59 module registrations at b746d658 are discovery inputs. The Juan Gris checker covers 38 parts in one family.
- [Requirements and dispatch](resort-coverage/WAVE_2.md) separate component, route and finish verdicts. #748–763 cover tools, shared loading, first batches and certification. B3 must assign the rest. No construction or release credit in #747.

### 29 December 2026 · Juan Gris release replay (#549)

- **Delivery** · The [#734 owner](https://github.com/daveyboyc/villacana-venture/pull/734) merged reviewed `4ddcee1` at `4709dfc` after all eight checks. The trees match. [Pages](https://github.com/daveyboyc/villacana-venture/actions/runs/52495928888) served `pilot-ByfWS9C5.js` with the published blob ID `87ab9f3e`.
- **Evidence** · [Originals and inspection views](reviews/wave1-D/README.md) support four groups. Separation and height are estimates. The public approach shows the first rafters. Independent reviewers passed 25 views, six Elena controls, 648 support probes, 2,523 Picasso tread samples and 14 focused tests. The owner recorded the protected 120-frame review.
- **Checks** · Typecheck, build, placement, source, scene, Layout and eight local walks passed. Middle Pool timed out during concurrent rendering and passed all 1,221 samples alone. [Hosted patrol](https://github.com/daveyboyc/villacana-venture/actions/runs/52495639987) passed. Production Layout, Details and Afterlight matched 38/38/38. Rollback matched 38/38/0. All 99,997 sampled walking decisions agreed. Touch emulation and keyboard stopped on opposite sides of the barrier and returned.
- **Handoff** · 09:33–10:13 UTC. Rechecking after #743 and waiting for Pages took most of the run. Compare the served file with the publication before replay. All 12 uploads at 2a6394db were complete. Hold #722 for evidence and leave #723 with #741. Keep #650 and #651 open. Physical phone performance remains unmeasured.

### 29 December 2026 · Elena to Middle Pool · #723

The approach was walkable while one stone branch cut diagonally across tile. [#741](https://github.com/daveyboyc/villacana-venture/pull/741) joins both branches at the existing pergola and records verification and deployment. [Saved camera comparisons](reviews/elena-723/README.md) show the threshold. Check the rendered support surface as well as collision at material transitions. The original surface missed 200 of 432 stone probes. The new surface covers all 432. Keep the post fit provisional.

### 29 December 2026 · Calle Elena entrance · note 6

[PR #740](https://github.com/daveyboyc/villacana-venture/pull/740) records the shared lantern and planting profile for #739. Compare [the saved Base camera](reviews/elena-739/README.md) against the finished entrance. Shared positions alone had allowed different support shapes and planting patterns. Preserve the Afterlight random sequence and test the longer return needed to touch the recessed pier in Base. Keep the scope local.

### 29 December 2026 · First full Base family (#731–733)

- B preserved all 38 parts and eight post footprints in Layout and Details. C proved that pre-integration Afterlight omitted all 38. D passed the same check with 38 present and the explicit rollback with zero. See [comparisons and review](reviews/wave1-D/README.md).
- Checked both directions at the existing barrier on keyboard and emulated touch. Walkability was identical at 35,532 samples. The exposed western end of a cap needed local bedding. Probe both ends of future supports on slopes.
- After #713 the integrated local build passed 21 two-way Layout routes and eight Afterlight patrols including Middle Pool. The extra North comparison passed at 44360791 with higher draw counts than historical #593. Check physical phone performance separately.
- Resolve generated conflicts by rebuilding from combined source. Check #549 and the individual PRs for deployment. Keep the other frontages, route permissions, estimates and finish separate from component presence.

### 29 December 2026 · Picasso west tread support (#662)

- **Scope** · Match support to the three existing slabs. Preserve the smooth side, patio boundary and flush crossing.
- **Evidence** · [Ray checks and replay](reviews/picasso-662/README.md) cover the 192 mm discrepancy. IMG_3202 constrains only the crossing.
- **Review** · [#743](https://github.com/daveyboyc/villacana-venture/pull/743) holds the independent verdict and exact checked revision. Confirm deployment on [#662](https://github.com/daveyboyc/villacana-venture/issues/662).
- **Lesson** · Check surface rays on both sides of a split path. A successful walk along the centre missed all three risers.
- **Open** · Scaled photos of both drops and the rounded path near the foot.

### 29 December 2026 · North Pool patio openings (#627)

- **TLDR** · [#728](https://github.com/daveyboyc/villacana-venture/pull/728) surveyed two flights up to the raised patio and the separate iron lane gate. No scene or access change. [#627](https://github.com/daveyboyc/villacana-venture/issues/627) remains open for the production record and field evidence.
- **Evidence** · [Photos and plan](reviews/np1-627/photos/README.md) · [Base](reviews/np1-627/README.md#base-views) · [Probe](reviews/np1-627/probe/README.md) · [Independent review](reviews/np1-627/independent/README.md). Both full approaches and returns passed on keyboard and emulated touch. All 18 stair samples matched. An oblique aim stays at grade. No entry through either house door or into water. One short touch return was inconclusive due to repeated observer samples. No physical handset, height, placement or Elena finish approval.
- **Checks** · Started from f9cb834, integrated 77d20fe, 8cb8a4d, c169cf4, defc6f9, 91099db, b514c16, bfd0642, 00e5ff0 and 4709dfc. Independent review passed all 82 gates at 8/10 or higher and 38 extra views on 9be9f0b, c0a8844 and 3ab53ec before the NP2 integration. Stopped the obsolete visual run at 09ddad7 when #713 landed. Reviewer checked c7d6f5b. The first full probe exceeded 480 seconds at startup. The compact retry passed 20 round trips. Local layout passed 21 routes in both directions and 482 segments with more startup time. Build, typecheck, references, levels, placement and scene passed. Six known source failures remain. The first coverage export detected changing requests. [Isolated runs](reviews/np1-627/README.md#coverage-baseline) reproduced the stale global inputs on main with no new area findings. The PR checkpoint tracks exact checks and deployment.
- **Next** · Obtain authorised reverse views, offset shots of the dark loop, a readable gate notice and confirmation of who may use each stair. Coordinate with #451 and #543 after #569. #729 documented Guillermo. Picasso #743 merged. Check #746 for Wave 2. Routed the six new saved views to Cervantes, Elena and Middle Pool in the ledger. #765–770 remain open.
- **Possible lesson** · Match originals by manifest ID before opening them. Pair a blocked point with an adjacent climb and a return. Capture coverage on a fixed revision while regenerating references elsewhere.

### 29 December 2026 · Full Base coverage and preservation (#730)

- Dispatched four independent builder and verifier pairs against 77d20fee. Recorded the seven existing draft tips in [the handover](resort-coverage/INHERITANCE.md).
- [A evidence](reviews/wave1-A/README.md) includes six Elena controls, X3 and 17 independent challenges. The registry is unused by the scene until D. No grade change.
- The initial sparse build omitted historic media. Restored the full checkout for generation. Serial browser runs recovered from GPU memory contention. Seven original patrols and 21 two-way Layout routes passed. Integrated #713 by rebuilding all three generated indexes, preserving the Middle Pool circuit and its extra patrol. Check PR #737 for final CI and deployment.

### 29 December 2026 · Lower Guillermo (#645)

- **TLDR** · [#729](https://github.com/daveyboyc/villacana-venture/pull/729) adds a [phone and print survey guide](https://daveyboyc.github.io/villacana-venture/guillermo-645.html) to the existing lower lane requests. The approach stops before the bend. The gate stays closed. [#645](https://github.com/daveyboyc/villacana-venture/issues/645) holds the delivery record and remains open.
- **Evidence** · [Three keyboard traces](reviews/guillermo-645/README.md) and [aerial comparison](reviews/guillermo-645/placement/README.md). The mapped lane runs 9.716 m past the walking limit. Ten photos lack solved placement controls. Neither a straight exit nor public access through the separate gate is established.
- **Review** · [Independent pass](reviews/guillermo-645/independent/README.md) at 8c0e294 for the guide and diagnostics only. Keyboard and emulated touch returned with all 284 samples supported. One paired Base angle, both lights, six Elena controls and A4 print checked. The 12 notes at 2a6394db were complete. Intake dry run empty.
- **Checks** · Photo loop and wall audits ran in the three adjoining areas. On the unchanged player, layout passed 21 routes and 482 segments with extra loading time. Typecheck, build, placement, source and scene passed at 6ad45d9. Six known source failures remain. No new or worse scene faults.
- **Integration** · All eight walks, both gate sides and the touch replay passed on 733ac5b after #713. The 1,221-point Middle Pool walk first timed out at startup, then passed individually and in the full rerun. The saved #723 view still shows the stone overlap. #741 has the repair.
- **Historical audit** · An additional resort export rejected stale walk, view and Base inventory inputs on both aeef887 and unchanged 77d20fe. All 19,315 records and 11,484 findings matched. Refresh those sources separately before changing grades.
- **Next** · Capture the slot, round cover, both turns, fence and separate gate with scale and reverse views. Record visitor permissions. Continue the reserved Base coverage work in #731–733 before older repairs.
- **Possible lesson** · Record a centreline limit separately from the first blocked grid sample. Test an approach with positive travel and a return so a completely closed route cannot pass a gate check.

### 28 December 2026 · Middle Pool stone circuit, round three (#615)
- **Asked for:** Dave approved a third round after two rejections, to fix the four listed faults.
- **Evidence:** IMG_2192, IMG_2505 and IMG_2678, with overhead drawings of both gate corners from the running scene.
- **Built:** solid bin, meter box and hedge ends; hedges tight to the kerb at the east gate; kerb and hedge at the south gate; #713.
- **Verifier:** first look rejected for a white bin lid and for tiles where IMG_2192 and IMG_2334 show stone at the south gate; both fixed. See #713 for the final verdict.
- **Possible lesson:** find a photo taken the other way before trusting an earlier note about where paving changes.
- **Went wrong before:** the bin could be walked through because the pool to Eva link in `joins.ts` overrides every obstacle.
- **Left open:** photo of the bin and hedge end from inside the east gate; the bank by the ramp (#618); the pool is not drawn from the Eva side (#572, #616).

### 28 December 2026 · Alberto turn at Cervantes (#652)

- **Asked for** · Connect station 95.5 to the next supported public node.
- **Evidence** · [Trace and paired views](reviews/alberto-652/README.md). IMG_2448–49 look west and IMG_3143–44 show the far junction. Neither pair locates both margins between them. The independent placement reviewer withheld clearance.
- **Built** · #720 documents the missing connection and requests the reverse and continuous margins. No route or geometry edits.
- **Verifier** · Scoped pass after correcting the sign name to CALLE DE ALBERTO. Both north lines stop. The steps and ramp passed both ways, with 375 ground checks across keyboard and emulated touch.
- **Checks** · Typecheck, build, placement, source with six known exceptions, scene, layout and seven walking patrols passed. See the PR for the integrated revision, CI and public replay.
- **Time and failures** · Started 23:10 UTC. The first keyboard run lost its GPU process under concurrent load. The repeated renderer used 336 × 189. The reviewer rechecked all ten Afterlight views after #724.
- **Left open** · #652, #133 and #156. Keep the failed reverse and avoid treating the 24 cm between the limit and the last paving as a connection.

### 28 December 2026 · Calle Elena 25, saved camera j5q0 (#722)

- **TLDR** · [PR #726](https://github.com/daveyboyc/villacana-venture/pull/726) locates the likely entrance bay. The arch is still missing in Afterlight. The lane works past the planted wall. [Delivery and live replay](https://github.com/daveyboyc/villacana-venture/issues/722) belong on the open issue.
- **Evidence** · [Photos, diagram and browser results](reviews/elena-722/README.md) · [Independent review](reviews/elena-722/independent/README.md). IMG_2507 and 2508 identify a second passage. The reviewer checked 45 keyboard and 47 touch samples on the 523ffb5 runtime. The saved ray hits generated stucco at station 16.65 m. The aligned courtyard edge is a survey lead. No measured opening, change to Base, access decision or finish upgrade.
- **Review** · Keyboard and emulated touch at 521f8df. Independent photo and technical pass through d5ce3df, including the corrected station label and longer diagnostic startup wait. The north planter in cc02023 is outside this bay. Typecheck, build, reference, placement and geometry gates passed on the original runtime with six known source failures. Concurrent browser runs timed out at the first scene and a layout pin. Layout passed with a longer wait, 21 routes and 482 segments. The first local joins retry reached crossing 7 before the runner limit. All GitHub walks passed at b06054d. See the PR for final retries and CI. No physical handset test.
- **Next** · #147 needs the two existing Elena 25 requests. Include a shifted street view, both arch feet, scale and the reverse. Preserve the gate until access is established. Coordinate #723 with #615.
- **Possible lesson** · The replay viewport in j5q0 would select a 62° lens while the saved portrait used 78°. Trial recording the exported image dimensions alongside the viewport and checking the actual lens and centre ray against the next portrait and landscape uploads.

### 28 December 2026 · Silvia across Patricia · #644

- **TLDR** · [#719](https://github.com/daveyboyc/villacana-venture/pull/719) records two disconnected approaches and two photo requests. No change to access or geometry. [#644](https://github.com/daveyboyc/villacana-venture/issues/644) remains open for construction and the delivery record.
- **Evidence** · [Diagnostic, captures and placement review](reviews/silvia-644/README.md). On 523ffb5, MP2 ends 0.898 m before the first mapped turn. The two turns are 5.032 m apart. The Jorge branch allows 4.75 m. The aerial and available photos cannot establish both edges or uninterrupted visitor access. The main patrol timed out in checkout and passed on retry.
- **Verification** · [Independent replay](reviews/silvia-644/independent/README.md) on 9346658, request review through 761ebbb. Keyboard and touch returned from both stops and the restricted step with support at all 456 samples. Typecheck, build, layout (21 routes and 482 segments), placement, source and scene checks passed on the unchanged runtime. Evidence CI caught missing generated files. Rebuilding both indexes and scorecards gave 687 references with zero problems. Corrected the gate description after review of IMG_2669.
- **Intake** · Verified twelve complete uploads through 2a6394db. Added #721–723 to the ledger. No additional reports in the dry run.
- **Next** · Obtain overlapping corner and fork views, confirm access and measure the paving with held-out checks. Keep the private step and unresolved routes closed.
- **Possible lesson** · Record rendered paving, standing permission and reachable distance separately for each region. A visible strip can exist in another region without supporting travel.

### 28 December 2026 · West door and white specks on the walls (middle pool, all areas)
- **Asked for:** clean white walls (Dave), and the west door follow-up in STATUS.
- **Evidence:** IMG_2245 and IMG_2678 show solid brown shutters and a plain corner. IMG_3165 shows even white render by the garden gate.
- **Built:** Eva's end wall and its cornice stop behind the corner house; shallower pits in `stucco()`; #718.
- **Verifier:** round 1 rejected: the cornice on the shortened wall had been left behind as a stub. Fixed; see #718 for round 2.
- **Checks:** the full 120-picture North Pool set and GitHub's checks. Not checked: a real phone or graphics card, moving cameras.
- **Went wrong:** three camera spots were blocked, so the first pictures showed the pool instead of the door. Read the position the picture tool prints.
- **Left open:** plain west lanterns, roof tiles and climber; angular pool-edge corners (`eastTreads`).

### 28 December 2026 · Ramp foot at the south pool arch (#674)

- **TLDR** · [#725](https://github.com/daveyboyc/villacana-venture/pull/725) removes the 0.27 m jump between the flagstone ramp and the asphalt and draws the grooved strip.
- **Evidence** · [Before, after and measurements](reviews/ramp-674/README.md). IMG_2985 and 2986. The extended walk test fails on the old code.
- **Next** · Parking beside the ramp (#678, #684). Recheck claims first.
- **Review** · Returned once: a 7 mm slot in the floor at the joint and three floating shrubs, both missed by the first checks.
- **Possible lesson** · The south pool walk started 20 cm inside the ramp, so it passed over this fault for days. Start a route test on the neighbouring surface. Trial: check the other area walks for the same gap.

### 28 December 2026 · Dalí gate stop and return (#675)

- **TLDR** · [#717](https://github.com/daveyboyc/villacana-venture/pull/717) removes the transfer through the closed gate from both approaches. [Production checkpoint](https://github.com/daveyboyc/villacana-venture/issues/675) follows deployment.
- **Evidence** · [Before, after and independent review](reviews/gate-675/README.md). The original patrol required a jump. Ten directional joins and two stops retain 116,369 connected samples. Local layout timed out waiting for a pin, then passed on Mesa with 21 routes and 482 segments. The extra SwiftShader recording ended before export.
- **Next** · Check #644 and the Silvia crossing owners. Keep operation unverified pending permission, both faces in use, latch and sill detail and a reverse from the promenade.
- **Possible lesson** · Test the actual frame loop and local collision separately. Save each leg immediately so an interrupted return cannot erase the outward trace.

### 28 December 2026 · Picasso lowered entry arm (#661)

- **Asked for** · Stop walking through the lowered barrier without losing the exit, booth or local paths.
- **Evidence** · [IMG_3131, Maps 03–08, IMG_2444, Elena controls and paired browser runs](reviews/picasso-661/README.md). Two new requests cover the island ends. No change to placement or access rights.
- **Built** · [#710](https://github.com/daveyboyc/villacana-venture/pull/710) shares the offset, angle and footprint between X3 rendering and collision. Tests probe real mesh faces and a raised control.
- **Verifier** · Independent placement check before edits. One scoped pass after edits. The detached reviewer found the old route endpoint overlaps a planter even where the ground ray passes. Check the highest visible surface too.
- **Checks** · Typecheck, build and page aliases, placement, source with six known failures, scene, 21 layout routes in both directions, dashboard, X3 tests and keyboard and touch replays passed. See the PR for final patrol, CI and live receipts.
- **Time** · Started 21:06 UTC. Software rendering dominated the first half hour. The initial 90 s launch timed out. Repeated with a longer startup allowance. Restarted patrols after merging the ladder change and rebuilding three conflicted indexes.
- **Left open** · Two missing views, bollard collision, small rest gap and planter overlap. Prior global capture absent from this worktree. The historical register remains stale.

### 28 December 2026 · Clean white paint on walls and ceilings (all areas)
- **Asked for:** Dave's standing rule that walls stay clean and white, as in the photos.
- **Evidence:** IMG_2203, 2520, 3163 and 3165 show clean white tunnel, gate and garden walls. IMG_3170 shows the soil line on the curved planter, which stays.
- **Built:** the scuff is removed from `paintedWhite()`; #714. #517 had cleaned `stucco()` only.
- **Verifier:** one round, approved. It found no stain left on white walls or ceilings, and the photographed step wear is kept.
- **Checks:** the full 120-picture North Pool set, plus GitHub's checks. Not checked: a real phone or graphics card, High quality, moving cameras.
- **Went wrong:** #707 and #712 merged while the checks ran, so the generated files conflicted and the checks had to run again.
- **Left open:** white glints on the right-hand garden wall at midday (H10), pale close pier in Performance (H6pilot), and angular pool-edge corners in the ladder close-ups (`eastTreads`). All three were there before.

### 28 December 2026 · Coordinator restart after #709

- **TLDR** · [#712](https://github.com/daveyboyc/villacana-venture/pull/712) links the [dashboard](COORDINATOR.md) and a short prompt from the repo entry points. No scene changes.
- **Evidence** · Main 5cd65927, notes 1263fd80. Nine folders contained both images and metadata. All nine were recorded, dry run empty, no open note issues. #568, #570 and #571 closed. #694 is parked.
- **Next** · Recheck open claims, notes and the repair order, then reproduce #675 if still available. Keep #572 dependency and access restrictions intact.
- **Possible lesson** · Give every dated queue a live link. #713 appeared while the handover was being written, and the previous prompt still asked for the published register.

### 28 December 2026 · Planting detail at Middle Pool, Eva and Teodoro

- **TLDR** · [#709](https://github.com/daveyboyc/villacana-venture/pull/709) covers the exposed hedge face with seeded leaves, gives the clipped rows woody forks and replaces stacked vine crowns with branching canes.
- **Evidence** · [Matched cameras](reviews/planting-708/README.md). The geometry patrol covered four regions at three densities. The 20 Eva returns remained clear. The Performance end-on ray grid found 608 bare core hits after the change, down from 1,530 of 1,540. See the PR for the independent verdict, desktop checks and publication status.
- **Next** · Compare any higher leaf density from the same seven Eva and Teodoro poses. Keep a close downward view as well as the length of the lane.
- **Possible lesson** · Measure submitted triangles as well as the total mesh size. Grouping leaves by row added 32,278 triangles in one downward phone view. Splitting the rows into stretches of at most 2.8 m cut that increase to 7,634 with all 14 portrait images unchanged.

### 28 December 2026 · Optional area status

- **TLDR** · [#705](https://github.com/daveyboyc/villacana-venture/pull/705) adds two map links to the walk when enabled. Stale evidence stays unverified. The four-metre grid gives approximate area boundaries.
- **Evidence** · [Photos, traces and independent checks](reviews/coverage-571/README.md). Reviewed 1a76b3ad and 4030663d. Integrated #702 and #704 and repeated on 7a80ae2e against 55c0489a. Photo loops, wall audits, typecheck, build, placement, geometry (six known source failures and no worse scene faults), 21 layout routes in both directions and seven Afterlight patrols passed. The first return harness overshot after collision slide. A rapid layer change stalled before the closing frame detached. The revised H15 runs passed. Short portrait Note overlap fixed. On short landscape screens Hurry moves beside Crouch when enabled. The earlier disabled layout still overlaps Saved Notes at 568 × 320. Real phone performance remains unverified.
- **Next** · Check the merged revision on Pages and retain the separate physical-device work. No access or placement decisions here.
- **Possible lesson** · The independent reviewer found the overlap by testing button quarters as well as centres. Repeat those hit checks after any touch layout change.

### 28 December 2026 · Resort planting and edging

- **TLDR** · [#704](https://github.com/daveyboyc/villacana-venture/pull/704) joins the Elena south edging and fits planting at the north grilles, Miguel, Cervantes, west garden, Eva, Teodoro, Jorge, Picasso and the coastal gate.
- **Evidence** · Use `check_south_edging.cjs` for the 201 joint samples, `check_eva_planters.mjs` for the rounded ends, `check_portal_planting.cjs` for both piers and `check_plant_wall.cjs` for the four builds. See the PR checkpoint for the reviewed commit, cameras, independent verdict and deployment.
- **Next** · Compare future patrol reports against the same build and density. Check decorative imports in the browser because the CPU scan skips their downloads. Include trunks in future scans. The Picasso wall hid a palm crossing until a front view revealed bark below a pot.
- **Lesson** · Sample the low reverse view as well as the walking direction. A centred soil strip can still cut through a rounded cap, and moving a shrub away from one wall can push its mound through the next pier.

### 28 December 2026 · Coverage map

- **TLDR** · [#695](https://github.com/daveyboyc/villacana-venture/pull/695) adds a plan for 13 areas and 202 paths, with separate source confidence, ten unclassified garden gates and a camera fallback notice.
- **Evidence** · [Browser and photo record](reviews/coverage-570/README.md). Independent reviewer approved 2190b2fe plus regenerated indexes e88172f1 on 76dd5a67. All area photo and wall checks, typecheck, build, placement, layout (21 routes in both directions), seven Afterlight patrols and dashboard checks passed. Source retains six known failures. No new or worse scene faults. Restarted the first capture with file watching off after index regeneration reloaded the page. No real phone or new coverage approval.
- **Next** · Confirm final CI and Pages before #571. Preserve the Dalí transition, Silvia gap and MP2 boundary findings pending separate repairs.
- **Possible lesson** · Use a watcher-free Vite server when reference rebuilds run during long WebGL checks. A six-view run then completed without a reload.

### 28 December 2026 · Elena planting

- **TLDR** · [#700](https://github.com/daveyboyc/villacana-venture/pull/700) tracks the three recovered [photo notes](STATUS.md#notes). Fit mounds and plant depth to narrow kerbs and keep the portal foliage off the two jambs.
- **Evidence** · Compare the saved cameras in #697, #698 and #699 against b26eeff8. Run `node scripts/test_bed_fit.mjs` and `node scripts/check_portal_planting.cjs`. The PR checkpoint holds the exact reviewed commit, visual results and deployment status.
- **Next** · Keep the wider Elena north garden work in #637 separate. Use #700 for the confirmation at the three cameras.
- **Lesson** · Compare camera and hit positions before assigning fixes. A Cervantes label and an Elena south label pointed at the same bed. Check both foliage densities because the opposite pier showed a separate contact on Performance.

### 28 December 2026 · Whole-resort audit and repair order

- **TLDR** · [#610](https://github.com/daveyboyc/villacana-venture/pull/610) reconciles 13 inventories into [19,319 unique records](coverage/whole-resort/README.md). The 11,482 findings and 85 scopes include unresolved evidence. No construction or access approval.
- **Evidence** · [Independent browser and photo checks](coverage/whole-resort/independent/README.md) on 1f9703a41453c348f970191cb62c0f2a090fa548. [Crossing replays](coverage/whole-resort/review.md) and deletion tests cover missing endpoints. See the PR for local and CI checks. Mobile emulation leaves physical testing open.
- **Next** · [Dispatch order](coverage/whole-resort/repairs.md) starts with #569. Keep safety and access separate from finish. Preserve the #452 hold.
- **Possible lesson** · Rechecking after #608 and #609 caught stale inputs before reconciliation. Compare IDs within each loader state before counting a model change. Require the corresponding negative tests on the next export and keep both ends of every crossing.

### 28 December 2026 · Paseo

- **Audit** — [#600](https://github.com/daveyboyc/villacana-venture/pull/600) includes [the #566 inventory and repair proposals](coverage/areas/paseo/README.md). The coast route works both ways, but both ends of the promenade block movement on visible paving. Guillermo’s private-zone sign loses its lettering.
Check IMG_2485 and IMG_2766 against P2D. The 6,648 records include 280 Base features. Preserve both private-gate stops. Coordinate the eastern approach with #565 and the western end with #558.
- **Checks** — [Independent desktop and touch review](coverage/areas/paseo/independent/README.md) of 7cabd958. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.
- **Next** — The #568 coordinator will reconcile the area evidence with its neighbours. **Possible lesson** — The #594 preflight trial confirmed current inputs before dispatch. Repeat it after any shared runtime change.

### 28 December 2026 · Calle Elena

- **Audit** — [#601](https://github.com/daveyboyc/villacana-venture/pull/601) includes [the #567 inventory and repair proposals](coverage/areas/elena/README.md). Eight mapped segments work both ways. The garden spur stops short and two possible tunnel locations remain unplaced. The Base view at H9 is almost blank.
The 1,581 records include 104 Base features. Compare IMG_2686 and IMG_2974 with the six benchmark cameras. Preserve private gates and check north garden planting with #564.
- **Checks** — [Independent desktop and touch review](coverage/areas/elena/independent/README.md) of 74b8eda8. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.
- **Next** — The #568 coordinator will reconcile the area evidence with its neighbours. **Possible lesson** — The #594 preflight trial confirmed current inputs before dispatch. Repeat it after any shared runtime change.

### 28 December 2026 · Coverage evidence after the North Pool stair update

- **Review** — [#606](https://github.com/daveyboyc/villacana-venture/pull/606) refreshes the [coverage inputs](reviews/coverage-605/README.md) invalidated by #603 and #608. [Final verifier review](reviews/coverage-605/independent/foliage/README.md) on 6613dc7666200e8d49eac5e18679d0b84bb78829. [Independent review](reviews/coverage-605/independent/README.md) at 9f4abcba3848cdc1dbf6585362ff989295358428. See the PR for integrated checks.
- **Possible lesson** — The #564, #566 and #567 coordinator found stale dependencies during integration. Try running the combined check before dispatch after a runtime merge. Record whether the next wave catches a stale dependency before browser work starts. The reviewer also found a flat H9 image at a correct pose. Check pixel variation alongside pose and record the longest stall alongside p95.
- **Next** — Use the new evidence for #564, #566 and #567. Keep all unresolved access and finish findings open. No area decisions or runtime edits.

### 28 December 2026 · North Pool audit

- **TLDR** · #564 in [PR #597](https://github.com/daveyboyc/villacana-venture/pull/597) documents the omitted east shower and overlap with the pump on the mapped footprint. No scene edits.
- **Evidence** · [Builder captures](coverage/areas/north-pool/README.md) at `d744b1ef` and [independent checks](coverage/areas/north-pool/independent/README.md) through `26ac8376`. All 32 original photo hashes matched. Desktop and emulated touch reproduced 18 segment probes. The independent keyboard replay was stopped. The initial combined report rejected stale inputs.
- **Next** · After #595 the combined inputs passed for 2,019 records. [Fresh independent review](coverage/areas/north-pool/independent/renewed/README.md) on f07e5952 repeated the browser and photo checks. Carry pump clearance and ownership into #568. See #597 for final checks.
- **Lesson** · The verifier found two identical consecutive waypoints counted as successful legs. The builder added a duplicate-target check and reproduced 32 approach legs and 26 perimeter legs. Trial the same check in other area patrols before reporting route counts.

### 28 December 2026 · Photo note delivery

- **TLDR** · [#609](https://github.com/daveyboyc/villacana-venture/pull/609) separates browser storage, upload receipts and review. It retries on resume and schedules issue intake from main.
- **Evidence** · The last published note was on 24 December. No relay backlog. A simulated interrupted queue with three notes recovered on desktop and emulated touch. The real intake dry run found no outstanding uploads. See the PR for final checks.
- **Next** · Check the originating browser for pairing, then reconcile receipts and issues. No access to local-only phone photos from the coordinator.
- **Possible lesson** · Test an offline save, interrupted tab, pairing and receipt together. A successful local write alone cannot verify delivery.

### 28 December 2026 · Barraka and beach

- **Audit** — [#599](https://github.com/daveyboyc/villacana-venture/pull/599) includes [the #565 inventory and repair proposals](coverage/areas/barraka-beach/README.md). The boardwalk works both ways. The approach to open sand is blocked, and the restaurant deck and rail are missing.
The inventory covers 367 Base features. Compare B3 and B3A–D with IMG_2223, IMG_2225 and the neighbouring frames. Preserve the hold on #452 and measure the terrace before proposing repairs.
- **Checks** — [Independent desktop and touch review](coverage/areas/barraka-beach/independent/README.md) of 4b69d10c. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.
- **Next** — The #568 coordinator will reconcile the area evidence with its neighbours. **Possible lesson** — The #594 preflight trial confirmed current inputs before dispatch. Repeat it after any shared runtime change.

### 28 December 2026 · Picasso and car park

- **Audit** — [#590](https://github.com/daveyboyc/villacana-venture/pull/590) includes [the #561 inventory and repair proposals](coverage/areas/picasso/README.md). The player can cross the lowered entry barrier. The upper stair rises about 19 cm above the player’s supporting surface, and part of the service footway is inaccessible.
The 2,627 records include 111 Base features. Compare X3C with IMG_3131 and X3A with IMG_2444. Keep the planter return from #540 unresolved and check both sides of the joins with Eva and the promenade.
- **Checks** — [Independent desktop and touch review](coverage/areas/picasso/independent/README.md) of 4a740818 after the #593 renderer update on 4c5d650c. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.
- **Next** — The coordinator will carry the barrier and stair findings to #568. The original D validation failed after #593. The #594 refresh restored valid inputs. **Possible lesson** — Follow the early validation trial recorded under #594.

### 28 December 2026 · Coverage evidence after the North Pool integration

- **Review** — [#595](https://github.com/daveyboyc/villacana-venture/pull/595) refreshes the [coverage inputs](reviews/coverage-594/README.md) invalidated by #593. [Independent review](reviews/coverage-594/independent/README.md) at 133b0a1f. See the PR for integrated checks.
- **Possible lesson** — The #561 coordinator found stale dependencies during integration. Try running the combined check before dispatch after a runtime merge. Record whether the next wave catches a stale dependency before browser work starts. The reviewer also found a flat H9 image at a correct pose. Check pixel variation alongside pose and record the longest stall alongside p95.
- **Next** — Use the new evidence for #561. Keep all unresolved access and finish findings open. No area decisions or runtime edits.

### 28 December 2026 · Coordinator handover

- **TLDR** · #596 updates the startup prompt, PR checkpoint and agent completion format for #549. Documentation only.
- **Evidence** · The prior prompt omitted the #568 construction dependency and its branch filter missed coverage branches. [Independent review](reviews/restart-596/README.md) approved recovery. Desktop and emulated touch reached H1. The capture retained desktop dimensions. Local layout timed out waiting for a pin during concurrent rendering. See #596 for retries and final gates.
- **Next** · Coordinator checks the current queue and existing checkpoints before assigning any issue.
- **Possible lesson** · Try a fresh mobile browser context and check image dimensions against the requested viewport before accepting portrait evidence.
- **Trial** · An independent reviewer recovered the exact #596 head from its draft in a detached checkout. Check the issue comments too when the PR already merged. #451 records the deployed version and open phone checks there.

### 28 December 2026 · South pool

- **Audit** — [#592](https://github.com/daveyboyc/villacana-venture/pull/592) includes [the #563 inventory and repair proposals](coverage/areas/south-pool/README.md). The pool is missing from the Jorge approach until the next area loads. The crossing works in both directions with a change in ground height.
The 983 records include 88 Base features. Compare IMG_2349 and IMG_2645 with L3N and L3W. Check the Jorge handover with #555 and the south arcade threshold with #558 before changing levels or public access.
- **Checks** — [Independent desktop and touch review](coverage/areas/south-pool/independent/README.md) of a2634144. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 28 December 2026 · Middle pool

- **Audit** — [#591](https://github.com/daveyboyc/villacana-venture/pull/591) includes [the #562 inventory and repair proposals](coverage/areas/middle-pool/README.md). The south stone path stops after about 60 cm. The deck detour reaches the gate approach both ways. The double gate and two planting beds are missing.
The 1,490 records include 75 Base features. Compare MP2 with IMG_2334 and H20 with IMG_2333. The MP1 west steps pass all 1,143 samples. Reconcile the east gate sightline with #559.
- **Checks** — [Independent desktop and touch review](coverage/areas/middle-pool/independent/README.md) of c7791821. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 28 December 2026 · Miguel de Cervantes

- **Audit** — [#588](https://github.com/daveyboyc/villacana-venture/pull/588) includes [the #560 inventory and repair proposals](coverage/areas/cervantes/README.md). All 13 mapped Cervantes segments work in both directions. The north turn at Alberto stalls and the identity of the signed Miguel passage remains open.
The 2,444 records include 101 Base features. Compare X3A with IMG_2444 and the return with IMG_3202. Reconcile the passage with IMG_2450–2452 and IMG_2469 before assigning access or changing the route.
- **Checks** — [Independent desktop and touch review](coverage/areas/cervantes/independent/README.md) of 05801ad5. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 28 December 2026 · Pintor Dalí

- **Audit** — [#586](https://github.com/daveyboyc/villacana-venture/pull/586) includes [the #558 inventory and repair proposals](coverage/areas/dali/README.md). Both parking loops work, but the road continues past walkable ground. The ground changes by about 27 cm where the south arcade meets the turning area.
The 5,210 records include 175 Base features. Compare D2 and D2R with IMG_2269 and IMG_2270. IMG_2985 and IMG_2986 show grooves at the L3 exit. Check the threshold with #563 and the sea gate transfer with #566.
- **Checks** — [Independent desktop and touch review](coverage/areas/dali/independent/README.md) of 1d5e9f5b. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 28 December 2026 · Calle Eva

- **Audit** — [#587](https://github.com/daveyboyc/villacana-venture/pull/587) includes [the #559 inventory and repair proposals](coverage/areas/eva/README.md). The east gate overlooks empty lawn until the middle pool loads. The west ramp towards Patricia stops short and allows retreat.
The 1,433 records include 59 Base features. Compare E2A with IMG_2340 and W2 with IMG_2708. Check the roughly 0.65 m difference between ground heights at the Picasso join with #561. It is a model discrepancy, and the height of the physical step is unknown.
- **Checks** — [Independent desktop and touch review](coverage/areas/eva/independent/README.md) of 0f0be953. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 27 December 2026 · Loira, Bolivia, Alberto and Isabel

- **Audit** — [#583](https://github.com/daveyboyc/villacana-venture/pull/583) includes [the #557 inventory and repair proposals](coverage/areas/north-lanes/README.md). The visitor passes through the lowered Picasso barrier. Bolivia works both ways, while the Loira continuation remains blocked.
The inventory includes 90 Base features and 14 candidate edges. IMG_3130, IMG_3131 and IMG_2448 support the approach comparison. Keep the collision repair separate from the unresolved lane extensions and lighting comparison.
- **Checks** — [Independent desktop and touch review](coverage/areas/north-lanes/independent/README.md) of e2f5bdd4. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 27 December 2026 · main pool and toddler pool

- **Audit** — [#584](https://github.com/daveyboyc/villacana-venture/pull/584) includes [the #556 inventory and repair proposals](coverage/areas/main-pool/README.md). The main and toddler basins are absent from the coast build. The promenade works in both directions and the closed gate blocks entry.
The inventory covers 111 Base features and two destinations. Compare IMG_2764, IMG_2777 and IMG_2766 with the gate and deck views. A fallback camera cannot confirm access to either basin. Preserve water restrictions and coordinate the Guillermo approach with #555.
- **Checks** — [Independent desktop and touch review](coverage/areas/main-pool/independent/README.md) of d768cbeb. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 27 December 2026 · Silvia, Patricia, Jorge, Teodoro and Guillermo

- **Audit** — [#582](https://github.com/daveyboyc/villacana-venture/pull/582) includes [the #555 inventory and repair proposals](coverage/areas/seaward-lanes/README.md). Silvia stops about 0.90 m short of the mapped Patricia axis. The return works. Guillermo also has an unresolved lower approach.
The 2,449 records include 113 Base features. IMG_2664, IMG_2671 and the adjacent views constrain the passage geometry but leave the exact offset open. Coordinate the Guillermo connection with #556.
- **Checks** — [Independent desktop and touch review](coverage/areas/seaward-lanes/independent/README.md) of b28bca9e. See the PR for integrated checks. The runtime is unchanged. Keep unresolved access, placement and finish findings open for #568.

### 27 December 2026 · Combined coverage report

- **Delivery** — [#580](https://github.com/daveyboyc/villacana-venture/pull/580) combines #551–553 with [npm run audit:coverage](coverage/report/README.md). The [report](coverage/report/summary.md) covers 13 areas plus shared and unassigned records. None of the 892 Base IDs yet has an approved parity decision. This is an audit queue, not a missing-feature count.
- **Review** — [Independent evidence](reviews/coverage-554/independent/README.md) uses IMG_2444, IMG_3202 and IMG_2340 for X3 and Eva. Review found invalid approvals based on displaced traces, disconnected destinations and unsupported matches. The repaired checks reject them. Two exact inventory signatures cover the Dalí banana cards and loaded models. All 45 fixtures and the fresh Chromium audit passed.
- **Next** — Claim separate area audits starting at #555–557. Keep boundary decisions and gaps visible through #568 before construction. A successful audit command grants no finish, access or placement approval.

### 27 December 2026 · Visual and mobile baseline

- **Delivery** — [#577](https://github.com/daveyboyc/villacana-venture/pull/577) records ten [matched controls](coverage/views/README.md) in Base Layout, Details and Afterlight at midday and golden hour for #553. The camera check excludes the reflected sea view. Three round trips on each browser profile preserved movement but showed the loading veil on all twelve legs.
- **Review** — [Independent captures](reviews/coverage-553/independent/README.md) compare X3A and X3B with IMG_2444 and IMG_3202 and the Eva crossing with IMG_2340. Touch, turn, saved note and return passed. H9 remained blank in both Base views. Verify the Inspect lighting separately. A short key tap was missed under load, while the held turn worked.
- **Next** — Keep the gate sightline, scene discontinuity and H9 gap visible in #554. Recheck performance on actual hardware. Emulation and shared software rendering cannot certify mobile performance.

### 27 December 2026 · Visitor walking probe

- **Delivery** — [#576](https://github.com/daveyboyc/villacana-venture/pull/576) adds a read-only [walking probe](coverage/walk/README.md) for #552. Of 202 candidate edges, four have browser observations. Both Eva legs crossed behind a loading veil. Silvia stopped before Patricia, the private MP2 threshold blocked entry and the closed Dalí gate shifted the visitor across.
- **Review** — [Independent photographs and captures](reviews/coverage-552/independent/README.md) compare IMG_2340, IMG_2664, IMG_2334 and the closed gate references. The first probe froze named cameras. The second counted loading samples as active travel. The corrected probe keeps the entire trace, identifies missing support during loading separately and never treats an unavailable reverse start as a successful return. Nine fixtures pass.
- **Next** — Carry the unresolved directions, the Eva change of scene and the missing reverse access into #554. No geometry, route or restriction changed.

### 27 December 2026 · Base feature inventory

- **Delivery** — [#575](https://github.com/daveyboyc/villacana-venture/pull/575) adds a read-only [Base inventory](coverage/base/README.md) for #551. It identifies 892 source features and 1,385 scoped authored records. Layout and Details yield 16,804 distinct component signatures. Instance observations do not certify feature matches.
- **Review** — [Independent evidence](reviews/coverage-551/independent/README.md) compares the Elena tunnel and X3 planter with IMG_2520, IMG_2444 and IMG_3202. Check the gate leaf position and white planter return during area review. The verifier caught 32 false unmatched records and missed cross-group instance changes. Eight fixtures pass after the repairs at 85d6613f.
- **Next** — Use the unresolved lists in #554. Keep unplaced, duplicate and non-standing candidates visible until each has a reviewed decision. No geometry or access changed.

### 27 December 2026 · Whole-resort coverage plan

- **Request** — Preserve all Base content, connect public walking throughout Afterlight and distinguish travel from Elena finish. See [#548](resort-coverage/PRD.md) and the [dispatch queue](resort-coverage/BACKLOG.md).
- **Baseline** — At 2f653203 the path inventory counts 25 routes and 183 segments. It marks no area inventory complete. The four-region walk test alone cannot close the audit. No scene, geometry or access changed.
- **Checks** — Layout passed 21 routes both ways, 482 segments, both gate states and 224 Dalí samples. Independent review passed the plan and [sample checks](reviews/resort-coverage/README.md). The reviewer caught malformed photo IDs in the first issue descriptions. All 13 area tickets were corrected and rechecked. See #548 for CI. This is a test of the procedure, not area approval.
- **Next** — Dispatch A, B and C after merge. E owns reconciliation before construction. Keep new photographic and travel findings separate.

### 27 December 2026 · Elena north photographic finish

- **Delivery update** — The owner authorised photo-based estimates. The latest H6 uses a reachable lane viewpoint, a fuller west hedge, the lawn yucca leaning above the path and a cut clay return to the 240 mm stair strip. See the final section of the camera comparisons. The pier and yucca root retain their mapped positions.

- **Scope** — [#544](https://github.com/daveyboyc/villacana-venture/pull/544) follows #538 in Afterlight. Planting, paving and architectural work started in separate worktrees at b12aa29. Integrated #542 and #540 at 2b30581.
- **Review** — [Photos and camera comparisons](reviews/elena-543/README.md). H6 exposed a missing pair of timber doors and the reverse view showed a thin bed return. The close-up of the grille revealed exposed hedge cores. At H2 the first stair cut into a generic shrub, corrected in ee051b3. The photo-camera follow-up restored both mapped window grilles and fitted the adjacent planting in d831b9b.
- **Checks** — The second pass cleared all five GitHub workflows. Rebuild the reference graph after every renderer edit. The later passes have an independent technical review including the stair and leaf clearances. The exact tile pitch, companion door and profiles remain provisional.
- **Resume** — The route test caught an 80 mm headroom regression. Retain 2.20 m at the centre of the gate with a 2.18 m spring. Passes nine and ten filled the patio canopy and cleared the wall below it. Pass eight matched the gate soffit from both sides (72c9214) and added the patio vine (80df7de). Compare IMG_2974 and IMG_2806 with the latest frames. Resolve the occluded grille and wide step margin together using the paired view requested in elena-north-portal-pier. Keep full photographic and measured acceptance separate. Track open items in #543.

### 27 December 2026 · Picasso approach at the Cervantes planter

- **Scope and evidence** — [#540, matched views](reviews/pilot/X3/THUJA.md). IMG_2444 shows the continuous white rim and clipped hedge. IMG_3202 shows the turn behind the pollard. IMG_2443 gives context farther along the lane. None locates the end precisely.
- **Built** — Both hedge runs meet inside the shared planter end. Two faces follow each end bevel to close the daylight slit. The 5,814 random draws stay in sequence. No surveyed shape, walkable boundary or registry footprint changed.
- **Independent review** — Approved on the first round from X3A, X3B, the approach, the bend, a low view and farther west. No slit or clipping was visible. The hedge remains dark and boxy. Verify the white base across the lawn before extending the wall.
- **Checks and failures** — Five Node tests and TypeScript passed. The X3 tourist lost the waypoint array when Playwright copied the route into the browser. The runner now sends it explicitly. Three junction runs at 0 and ±0.45 m and the 802.74 m return route matched the baseline without snags. These were movement checks. Separate stills cover the visuals. CI caught outdated context hashes on the first scene push. Rebuilding them cleared the placement check with 687 references and no reference errors. See the PR for the final layout and walk results.
- **Time** — Started at 10:31 UTC. Rendering on software and the final GitHub checks took longest.
- **Earlier reviews** — #538 passed an independent comparison of notes 2 and 6, both saved cameras and the reverse in Layout and Details. The two placements remain estimates. #539 merged into the shared pilot only. Its Balanced hedge, patio and yucca views scored 8.2, 8.0 and 8.0 at midday and 8.1, 8.2 and 8.1 at golden hour. Fine yucca tips show stepping.

### 27 December 2026 · Elena north, inbox notes 2 and 6

- **Scope** — [#538](https://github.com/daveyboyc/villacana-venture/pull/538) follows the two outstanding Base requests on main 281fc33. The gateway, enclosure and steps are already in the model. No note asked to change the sync test.
- **Evidence** — Compared the highlighted wall and entrance against IMG_2686, 2198, 2201, 2969, 2971, 2461, 2806 and 2974. Used the provisional kerbed strip from #376. The two boxes remain at their original positions. The trained cane follows Afterlight station 28.28. The lamp and western grille positions now come from a single file for both renderers.
- **Checks** — Run `node scripts/test_elena_notes.cjs` to test the planter meshes, path clearance and lamp contact. The first data change also flagged thirteen unrelated features because the fittings were a shared field. Recording them as their own feature keeps those existing positions unchanged. The bed and fittings still require measured placement. The stone shelf cannot yet be assigned to a window.


### 27 December 2026 · Elena bed layout check after #538

- **Failure** — Local layout on both main b12aa299 and #540 reported that the new lower bed was not solid. The vertex mean sits inside the bed near the house. Resolving from that impossible starting point against both surfaces moves the player only 0.287 m as the house pushes back.
- **Evidence** — IMG_2686 and IMG_2969 show the kerb facing the lane. With the house excluded the probe moves 0.834 m. Eleven diagnostic approaches from the lane in the complete model all stopped at the 0.42 m player radius.
- **Repair** — #542 retains an interior check and exercises the exposed kerb in the complete world. The geometry, route and player radius are unchanged. The original positions remain estimates. See the PR for the independent review and final layout results.

### 27 December 2026 · South pool integration and review

- [#525 comparisons and independent verdict](reviews/pilot/L3/REVIEW.md). The reviewer accepted the repaired north door bases, closed corners, west arcade and east turret against eleven full-size photos. The two cacti are distinct. The eastern one is estimated and the one by north wall 10 is missing.
- Integrated the south fronts with #534, #523 and #530. Kept both sets of photo requests and rebuilt the reference graph and patio inventory. The combined build passed with 687 references and zero reference problems.
- The first placement audit missed the backing terrace in the inventory. Added its outline from the aerial and downgraded 19 unproven positions. Only missing position packets remain for 13 masks and 41 south-front features, listed in the PR. Keep the terrace inferred and the other flags estimated. Check the requested north door views before refining the row.
- The north perimeter integration passed 14 independent midday and golden views and all 21 layout routes in both directions. The direct renders omitted sky. Service covers, alley paving, neighbouring fronts and contact shadows remain unfinished. See the PRs for final patrol and check results.

### 27 December 2026 · Gateway and north perimeter integration

- Merged the #523 gateway from main into #530. The wall generator respects both the gallery and the perimeter wall height. Planting keeps the patio exclusions, north hedge replacements and draw order. The bed beyond the stair remains inferred.
- The independent reviewer compared note 3 at its recorded camera against #523. The hedge and planter enclose the terrace, with floor-level double doors in place of the window. The direct render omits sky. This closes the note only for those two changes.
- Both stair flights, upper shutter sightlines, handrail and canopy checks passed. The first tourist run used a missing default server. All four tests passed on the integration server. Passes 23–25 below record the photo reviews. See #530 for the combined checks and review.

### 27 December 2026 · Striped bay and shower fittings

[Draft #530, passes 23–25](reviews/afterlight-north-pool/README.md). Pass 23 added the pale lanterns, spiky crowns and divergent shower heads. The first review found dark round clumps in the flowering branches and stripes that were too broad. Pass 24 replaced the cores with branching canes, leaves and flowers. Pass 25 used the higher resolution courtyard photo for the cloth pattern and curved hem. Independent review accepted those details. The complete west views still failed, chiefly on shadow contact and the landing. The glass fence is explicitly excluded by #451. The draft incorporates #534 and leaves #523 separate.

The earlier pass 22 layout timeout cleared on an unchanged run after the render jobs finished. Run the layout check separately from heavy software rendering.

### 27 December 2026 · North Pool perimeter in Afterlight

[Draft #530 and comparisons](reviews/afterlight-north-pool/README.md). Ported the north and west detail from pass 20 onto 19d7c191 with #526. The first evidence run identified stale indexes. Regeneration cleared it. An old west comparison position fell outside the walkable baseline, so the three affected views start with pass 20. The first independent review rejected the perimeter.

Pass 22 incorporated the #528 garden and rebuilt the timber gallery, shade, low-sun response, pollard and flowering return. The second review accepted those changes in golden and midday light. Full Elena parity remains open. The separate eastern shower estimate passed the deck checks but lacked a verified placement packet. It was excluded. New photo requests cover the shower and west wall end.

All eight active GitHub checks passed on the scene revision. The local layout run twice exceeded the wait for reference pins at the coastal gate. A local combination with the newer #523 patio compiled and matched both route traces. That patio remains separate. No release or merge.

### 27 December 2026 · Elena gateway gallery, dining terrace and vine

- **Scope** — [#523](https://github.com/daveyboyc/villacana-venture/pull/523), continuing 57d60c2. IMG_3167 shows three upper doors behind the rail west of the paired windows. This is part 1 of 6265201UF1366N, separate from the galleries in #530.
- **First pass** — The first gallery used the full registry setback. Front-on rays reached every shutter, but the return hid the third pair entirely from the lawn. The photo records all three. Rejected the first pass.
- **Revision** — Brought the upper face to an estimated 270 mm behind the lip, raised the openings and steepened the canopy. From the lawn the three shutter pairs now receive 8, 7 and 7 of 9 sightline probes. From the stair they receive 6, 6 and 5. The next render revealed an exposed wall and a sky slit above the gallery. The upper wall now ends inside the soffit with a short plaster return. The registry footprint is unchanged. Table seams now follow the long boards in IMG_2207. Woody shoots cross the doorway as in IMG_3170.
- **Checks** — [Matched views](reviews/afterlight-gateway-patio/README.md). The independent reviewer accepted the two corrected gallery views, tabletop and vine against the full-size photographs. The technical review checked the directed edge, gallery connections and mesh. The seven boards pass top and underside probes. Keep the western bed placement and the hidden end on the open evidence list. No full-area approval.


### 27 December 2026 · South upper window (middle pool)

- **Scope** — [#534](https://github.com/daveyboyc/villacana-venture/pull/534) followed #529 on `fef2389`. The six saved notes through `493929e2` were unchanged. No other claim covered the MP1 frontage.
- **Evidence** — [December 2020 photo and matching before/after cameras](reviews/mp1-south-window/README.md). Two glazed leaves beneath an arch. The live path view reproduced the plaster triangle. The left approach was obscured by a tree.
- **Change** — The balcony cut made two wall faces. Both used every opening and fitting. Restrict each cut, recess and fitting to its own face. The four unsplit fronts still produce identical buffers. No mapped position or feature dimensions changed.
- **Independent review** — Approved `e3d4728` in round one for the rendering fix. The verifier confirmed all 17 openings, six lamps and a solid seam. Placement remains unapproved.
- **Checks** — The new ray test failed against the old plaster at u=7.27 m and passed after the fix. MP1 passed 1,143 samples. Typecheck, production build, reference check, source, scene and placement gates passed after refreshing generated context hashes. See the PR for final layout and walk results.
- **Timing** — Claimed at 08:57 UTC. Review reached approval at 09:07. Software rendering took longest.
- **Open** — The glass is darker than the photo and the pointed trim below the sill is missing. Check the west door and capped corner strip next if unclaimed.

### 27 December 2026 · West steps patrol (middle pool)

- **Scope** — [#529](https://github.com/daveyboyc/villacana-venture/pull/529) took the unclaimed patrol on main `19d7c19`. Six saved notes through `493929e2` were already accounted for. No scene, placement or note status changed.
- **Evidence** — [Paired views and reproduction](reviews/mp1-west-patrol/README.md). IMG_2331, 2332 and 2713 show the fork by the planter. IMG_2333 and 2248 distinguish the Eva flight and upper lane. Neither flight has surveyed tread stations.
- **Change** — The old 905-sample probe reported 393 failures. Check the north plan's risers, planter clearance, adjacent clear line, Eva stone noses and bank profiles. The first bank revision incorrectly started the north junction at deck level. Check its separate rise and retain the original coordinates.
- **Independent review** — Approved `474130c` for patrol only in round one. Both directions, low corners and 155 additional ray checks supported the result. A temporary negative control caught all 34 incorrect guard expectations, six omitted Eva hits and 20 altered bank heights. Finish remains below Elena.
- **Checks** — 1,143 samples passed with a maximum 5 mm gap. Typecheck, build, references (687, zero problems), placement, source (six known failures), scene (no new or worse faults) and all seven walks in CI passed. The first sparse checkout lacked old photo evidence. Restoring the files cleared the failures. Local layout twice hit the 90 s reference-pin wait under software rendering. Layout passed with a 480 s local wait and unchanged assertions. The concurrent local joins walk reached 900 s. See the PR for the isolated retry and final checks.
- **Timing** — Claimed at 05:51 UTC. The independent review took until about 06:05. Software rendering and browser walks took longest.
- **Open** — Keep `middle-pool-sw-steps-position` open. Revisit the bank seams, exposed soil and tread finishes in a separate visual piece. Check the south upper window next if unclaimed.

### 27 December 2026 · North garden at the Calle Elena fork

- **Request** — Restore the missing garden light, slatted bin and planted yucca bed, findings C and D. See [#528 with photos and matched views](reviews/afterlight-north-garden/README.md).
- **Evidence** — IMG_2363, 3169, 3170, 2205 and 2207. The model supplies the east bollard and o13 trunk anchors. Offsets, dimensions and the arrangement of planting are estimated.
- **Independent review** — The bed and bin read clearly. The first bollard foot crossed onto the visible stone by 6 cm. The second pass leaves 10 cm of grass clear. The reviewer also found no access change in 10,878 positions.
- **Checks** — Build, placement and four robot tests passed. The new regression detected all three omissions on main. The updated scene passes all 183 lane samples and preserves the 56,000 surrounding access samples. None of ten longer lifebuoy returns or forty short approaches clipped.
- **Time** — About twelve minutes through the second render. Simultaneous shader compilation delayed the robot and the first layout test timed out on the Cervantes view. Recheck that view separately.
- **Follow-up** — The light stays unlit. The utility cover seen nearby in IMG_2363 has no matching anchor here. Leave it for separate review, along with the showers and meter alerts.
### 27 December 2026 · Elena north gateway, second candidate (#523)

- **Request** — Owner note 3, enclosed raised patio and floor-level double doors. Continue the rejected first version from f195cd5e.
- **Evidence** — IMG_3170 shows the stone steps and pier, IMG_3169 the hedge and yucca, IMG_3167 the row of shutters and the hedge continuing west. IMG_2207 shows the furniture. The photos do not resolve the western return.
- **Changes** — Reconcile the middle pool fronts and the Elena light and clearance work through c34a122, keeping the #528 bin, light and planting as the sole set at the fork. Restore uninterrupted treads, soften the pier and first step, close moulding undersides, revise shutters and plants, continue the short visible western bed and mitre the deck wall into it. [Estimates and retest views](reviews/afterlight-gateway-patio/README.md).
- **Independent checks** — The first version had four intersections over the main treads. The technical reviewer found a second conflict between the old pool wall and the extended bed, then verified both ends of the corrected mitre, both flights and the private stops. The reported grass point near (−170, 33.9) is inside the house footprint.
- **Checks** — The soil check, terrace geometry and source checks pass. The new inferred bed lacks a measured placement packet. Retain the placement finding and the existing request for a photograph of the western closure.
- **Timing** — Began at 05:54 UTC. Software rendering is the slowest check. See the PR for the latest independent visual decision, run outcomes and time.
- **Left open** — Keep the draft out of production pending independent acceptance and integration checks.

### 26 December 2026 · Golden-hour gate and lifebuoy clearance (Calle Elena to north pool)

- **Request** — Address the two approved robot findings along the same walk. See [#526 and the matched views](reviews/afterlight-elena-return/README.md).
- **Evidence** — IMG_2974, 3169 and 3170 show the gate, lawn and paving. IMG_2204 and 2205 show the pool. The low-sun light is estimated.
- **Changes** — Fade reflected light across the lawn and plaster. Allow glancing steps to slide around the three north lifebuoys without moving them. Add a two-way crouch regression to the Elena walk.
- **Independent review** — The first lighting pass left a vertical band from the far lawn. The second passed seven walkable golden-hour views. The reviewer also found no intersections or new isolated pockets on a 10 cm grid around the rings.
- **Checks** — Build, placement gate, layout browser regression, Elena route and four tourist tests passed. The 10 longer return walks all finished. The 40 short approaches went from 30 camera crossings to none.
- **Time** — About 14 minutes through visual review. Rendering matched walks and compiling shaders took longest.
- **Follow-up** — The old draft had closed, so the comparison uses a fresh main baseline. The first source push needed regenerated evidence hashes. Fixture placement, planting, the sampling alerts and a full-rate device check remain separate.

### 26 December 2026 · Codex handover for Afterlight

- Dave asked for a restart point after other sessions changed the workflow. Reviewed main through #524
  (`716f5f3d`), the six notes through `493929e2`, claims #523, #525 and #526, and the closure of #471.
- [Handover](START_HERE.md) and status reconciliation in #527. Documentation only.
  No geometry, photo verdict or placement approval changed.
- Checked public Afterlight H1, H16 and Base Layout responses. Captured H16 locally. Typecheck, the
  source gate (six known failures) and the Elena walk passed. The separate MP1 probe failed on the baseline.
- Incorporated the unmerged handover at `1ebcf663` and reproduced its stale public photo report (55 vs 82 requests).
- From the draft at 22:58 to the write-up at 23:09 UTC. Browser checks took longest. The old probe assumes
  superseded north risers. A wider ray found the Eva stone at the correct height where the probe
  reported `gap: 1`. Confirm the full route against current photos and levels before repairs.

### 25 December 2026: the Calle Elena tunnel in the 3D model (elena)
- **Asked for:** bring the model's covered walkway up to the original Afterlight; later, notes 1, 5 and 6
- **Evidence:** twelve photos solved together (IMG_2203, 2255, 2459, 2518 to 2520, 2537, 2538, 2689, 2690, 2806, 2974) for shape
  and size; 2202, 2521 and 2811 for the court beyond. None shows the two east bay doors or fixes the distance to the 36 / 34 gates
- **Built:** walls, bays, doors, windows, arches, floor, steps, fittings and court beds in `data/elena_walkway.json`. Pull request from
  `claude/youthful-dijkstra-yioq8z`
- **Verifier:** two rounds, returned both times. Round 1 caught a stock yucca in the path, open kerb ends and a flat street face on
  the lane arch. Round 2 caught a slit under the walls beside that arch, flicker above it and kerbs missing from Layout, and
  refused the kerb measurement as circular. Round 3 approved it for appearance and structure, not placement, and found the
  house walls farther along still hanging
- **Checks:** see the pull request; the placement check fails and is expected to
- **Time:** one day, with breaks. Slowest step: renders without a graphics card, 20 to 60 seconds each
- **Went wrong:** the usage limit stopped the work and the second set of fixes had to be started again, because nothing had been
  committed. The builder's own views looked straight at the arch and missed the gaps at its sides; Dave's notes had shown them.
  Rendering from the notes' viewpoints also showed the house walls hanging 0.3 to 0.5 m over the lane, which both rounds missed
- **Left open:** ceiling 0.2 m low, gates about 3 m too near, east bay doors (photo requests); note 2, the planting beside the entrance

### 25 December 2026, run 1: raised patio beside the Elena gateway (elena, north pool side)

Supervised trial. Rejected twice and parked; Dave asked for a third round, which was approved and merged (#503).

- **Asked for:** Dave's note `2026-12-23T12-22-14Z_elena-north_9v5v`: an enclosed patio, with large double doors from the
  ground where the windows are.
- **Evidence:** IMG_3170 settled the curved planter, the three steps and the glazed doors beside the gateway. IMG_3169 and
  IMG_3167 settled the second pair of doors, the long wall and hedge, the windows above, and that there is no balcony.
  IMG_2207 settled the furniture. No photo settles the patio's west end. None of the ground cameras is solved, so
  every position and height is an estimate.
- **Built:** `north-pool-gateway-patio`, `north-pool-gateway-planter`, two arched double doors, paving, windows and a climber,
  on `claude/elena-raised-patio` (#503). #499 was the first claim.
- **Verifier, round 1: rejected.** Stray paving in Afterlight, a second opening without its stone steps, and an old hedge
  through the new wall. The builder had reported the second and missed the other two.
- **Verifier, round 2: rejected.** Nearly everything from round 1 was fixed, but the reshaped planter made the patio floor draw
  over the main steps: the floor outline has a zero-width spike at (-163.12, 25.54), and `floorRing()` in
  `src/raised-terraces.ts` fails on it. It is a drawing fault and needs no new photo.
- **Verifier, round 3 (26 December): approved with notes,** by a fresh agent. `floorRing()` drops the spike, and the planter's soil,
  3.4 cm low, is level with the floor. The outlines of the seven other terraces came out identical.
- **Checks, round 2, on e846b2a8:** build, types, references and geometry check pass. Placement red, 56 lines, mostly neighbours that
  share a data file. The layout test stops at a middle pool fault that is also on `main` (from #504, repair in #508); with only
  that check skipped in a throwaway copy, the rest passes. The layout test also caught the steps and floor disagreeing in
  round 1. None of these checks saw the round 2 fault;
  the layout test now does, and was shown to fail on the old code. Round 3, on 2a1481db: all pass but placement, still 56 lines.
- **Time:** 13:55 to 00:09 UTC, of which about 2 h 50 min was work and the rest waiting for the usage limit, twice. The
  allowance was shared with other work. Slowest steps: verifying, about 48 minutes then 14, and the second round of fixes,
  about 50. Round 3 took about 25 minutes, fix, checks and verdict, because it was one named fault. Renders: Layout 15 to 30 s, details 40 to 170 s, Afterlight about 55 s to load and 50 s a view.
- **Went wrong:** the builder skipped the ground rebuild and the layout test the first time. The coordinator set up the
  verifier's folder over an old one, and ran one page test without a build. A placement check gave a false alarm twice.
- **Left open:** the west end (photo request `north-pool-gateway-patio-west`), the gates and the gateway's position, the doors' recess, and building the
  patio in Afterlight.
- **Pace:** one small piece used up the limit twice, so every three hours is too often. Start with one piece a day at most.

## Review workflow adoption · #598

Dave adopted the three-step process for all future improvements after the [trial](https://github.com/daveyboyc/villacana-venture/pull/598). Repeating the original traversal reduced differences on unchanged phone views from 28 to three. Keep the reference order fixed, use the smoke test early and verify the full packet on the stable head. The next application is #602.

## North Pool and Calle Elena · 28 December 2026

Integrated the visitor-facing changes from #545, #546, #550, #578, #579, #581, #585 and #589 into Afterlight for #451. Used the production scene as the base to retain the resort joins, shower fittings, ring clearances and existing patios. See [the comparison protocol and estimates](PILOT.md#north-pool-integration-on-afterlight).

## Calle Elena north · #721 · planter end

[PR #724](https://github.com/daveyboyc/villacana-venture/pull/724) records the exact build, verification and public links. [Matched cameras](reviews/elena-721/README.md) cover the marked station, low angle and reverse. The generated kerb stopped short of the pier. A provisional white return closes the exposed end within the existing painted batch. Use the uploaded image aspect ratio when it differs from the recorded viewport. The projecting trim is wider than the pier foot, so verify both heights before inferring contact. Leave #722 and #723 to their own area reviews.

## North Pool · #706 · ladder bends

[PR #707](https://github.com/daveyboyc/villacana-venture/pull/707) tracks verification and deployment. The [direct views](reviews/north-706/README.md) compare each rail against the previous mesh in both lights. The first low south camera fell outside walkable space, so the repeat uses the ladderSouth station with a narrower field of view. Check silhouettes in addition to triangle counts. The same 35 spans per rail can follow the existing curved shoulders more closely when spaced by curvature. Neither the physical dimensions nor sustained phone performance have been measured.

## North Pool · #701 · gate soil and held #692

[PR #702](https://github.com/daveyboyc/villacana-venture/pull/702) records the [gate soil comparison](reviews/north-701/README.md), tested revision, independent checks and deployment. [#693](https://github.com/daveyboyc/villacana-venture/pull/693) remains parked. The first low angle scored 7.0 and the second 7.8 despite the standard stair angle passing. The approved hedge is unchanged. The low view caught a bright opening beneath the canopy and implausible stems. Repeat this underside check when the lateral photos arrive. The separate planter material trial retained the same triangle and call counts across twelve matched frames.

## North Pool · #688 · hedge and mobile rendering

[PR #689](https://github.com/daveyboyc/villacana-venture/pull/689) records the tested head, coverage refresh, independent verdicts and live checks. The [comparison](reviews/north-688/README.md) shows the gate hedge at both lights. The mobile trial narrowed static batch ranges and checked the tradeoff between smaller cells and CPU cost. The first 22 portrait comparisons submitted 54,723,916 triangles against 55,966,808 previously, with 3,376 draws in each run. Measure sustained handset performance under #573. The eastern shower is still parked under #626. Two images from one station gave similar provisional flange estimates but cannot resolve depth. Check camera centres before treating image agreement as independent placement evidence.

## North Pool · #607 · mobile foliage

[PR #608](https://github.com/daveyboyc/villacana-venture/pull/608) tracks the tested revision, independent reviews and deployment. Performance skips offscreen ends of two large static batches. The [comparison](reviews/north-mobile-607/README.md) covers the gate and pool with matched phone views. No survey or planting changes. The mobile specialist's trial checks omitted triangles against clip planes and tests restoration before shadow passes. Keep that check with the photographs because a still image alone can miss an intermittent culling fault. Physical phone timing remains with #573.

## North Pool · #602 · entrance step edges

[PR #603](https://github.com/daveyboyc/villacana-venture/pull/603) separates cut stone from the horizontal joint pattern. The standard phone crop missed the steps. The independent reviewer kept the NP6 eye position and turned towards the flight for the [matched comparison](reviews/north-pool-step-edges/README.md). Include a direct view whenever the protected camera misses the changed detail. See the PR checkpoint for final checks and deployment.

The first #603 evidence job failed because the generated context digests were stale despite a passing placement check. Run `npm run build` before freezing the capture commit. Review and commit any regenerated evidence, then start the full set. Only context digests changed in this repair.

## North Pool · #715 · east fronts and south-west walled patio

Two independent reviews rejected the piece before the last fixes; Dave then allowed a third. The verdicts are on #715. Faults that passed every automatic check: overhanging boxes have no underside, so copings, balconies and parapets showed sky from below. Two walls butted at the same height let sky through in single pixels, so lap them. Look up at rooflines on a phone view in the first round.
