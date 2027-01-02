# Villacana project direction

For the day-to-day builder and reviewer workflow, test commands and environment setup, see the [agent playbook](docs/AGENT_PLAYBOOK.md).

## Goal · Finish Afterlight area by area (Dave, 30 December 2026)

Every area in `/afterlight` should look as complete as **Calle Elena, its tunnel and the Cervantes junction in the original Afterlight**. Base reuse, geometry parity, passing walks and accepted PRs are milestones. Close an area only with current evidence for [all three decisions](docs/resort-coverage/WAVE_2.md#three-independent-decisions), including a separate independent whole-area Elena verdict.

**Parallel areas · David, 1 January 2027.** This goal takes precedence over temporary construction priorities. Wave 2 still requires full Base coverage and public connectivity across the resort. Run **up to 3 Codex builders**, each on its own non-overlapping area using the shared kit, with **one PR per area**. Use **at most 2 independent reviewers**. Start a **fresh reviewer session for each new PR**, and reuse a reviewer only to re-verify the same PR after fixes. Use a fresh builder session for each new job, and reuse a builder only for fixes to its own PR. Shared kit and shared files are frozen for builders or have a single owner, as in the [five-builder plan on #818](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8285299664). This overrides older pair limits. Keep all claim, transfer, parking, evidence, placement, CI, age and [merge rules](#merging), including independent PASS on the exact head.

- **Owners.** The [Gregorio builder](https://github.com/daveyboyc/villacana-venture/pull/838) owns Gregorio and the [South Pool builder](https://github.com/daveyboyc/villacana-venture/pull/839) owns South Pool across scoped PRs. Respect existing reservations. Carry the same inventory and handoff through each [PR checkpoint](docs/resort-coverage/WORKFLOW.md#resumable-checkpoint). Keep working through supported gaps until complete or a specific missing source blocks all remaining work. Request the exact missing view and leave unresolved claims open.
- **Inventory.** Open every local full-size photo. Mark each feature **built / wrong / missing / not photographed** under the [eight categories](docs/ELENA_STANDARD.md#what-an-area-must-show-in-afterlight) — house fronts, ground, levels, boundaries, covered passages, planting, fittings and pools where present. Link sources and keep estimates and inferences labelled.
- **Compare.** Open [H1, H9, H2, H12, H11 and H6](docs/ELENA_STANDARD.md#what-it-looks-like). Walk both directions at visitor eye level. Show matched before and after views beside local originals and include a low close-up. Reuse and adapt parts to local evidence. Never copy another location’s distinctive features as facts.
- **Independent review.** Before reading builder conclusions, open the originals and six controls and make your own captures. Report scoped correctness separately from whole-area visual finish. List every identifiable remaining defect and missing feature by category. Keep unknowns open.

The coordinator updates one entry per area in the existing [#818](https://github.com/daveyboyc/villacana-venture/issues/818) status comment using the [existing ratings](docs/resort-coverage/PRD.md#independent-map-layers).

> Area · current owner · revision · Base parity (verified IDs/total) · public walkability (destinations reached/total, directed traversals passed/total) · Elena finish (independent verdict)
>
> Visible gaps by category · next action or specific missing source · links to checkpoint, inventory, photos, views and review

## Street construction · David, 30 December 2026

For unfinished Afterlight streets this takes priority over earlier batch sizes, finish deferrals and per-house reviews below. Reuse the [shared kit](docs/STREET_KIT.md), complete one street per draft PR and keep placements in one street file. Where photos are thin, use typical kit layouts marked **inferred**, with an explicit basis and one independent review of the whole street on the exact head. No self-review. Preserve protected areas, finished and reviewed work, private closures, registry and walkable boundary. Existing placement rules still govern model and evidence edits. Run the 120-frame North Pool review only when the change is visible from there. Leave shared status and run logs to the coordinator.

**Current priority · Wave 2** · Follow the [full Base inheritance PRD](docs/resort-coverage/WAVE_2.md) and [tracker #746](https://github.com/daveyboyc/villacana-venture/issues/746) under #549. Wave 1 verified the pergolas only. Account for all Base content and protect richer work. Score geometry, public connectivity and Elena finish independently. A passing walk never proves visual parity. New finish-only work follows the parallel-areas rule above. Preserve existing claims and follow the [recovery plan](docs/resort-coverage/INHERITANCE.md).

Taking over from another agent? [Start here](docs/START_HERE.md) for setup, the Afterlight code map and the restart checklist.

Resume from the [existing PR checkpoint](docs/resort-coverage/WORKFLOW.md#resumable-checkpoint) before claiming new work. Every agent ends its job with the [completion report](docs/WORKFLOW.md#agent-completion-report) covering TLDR, evidence, next action and possible workflow lesson.

Use [Build, verify, merge and record](docs/WORKFLOW.md#build-verify-merge-and-record) for every improvement. Keep a single PR checkpoint. Apply the protected [North Pool review](docs/PILOT.md#north-pool-review) to changes visible from North Pool.

Use the [coordinator dashboard](docs/COORDINATOR.md) to find the last verified release, holds and live queues. Refresh its dated summary at handoff when these change. The active PR checkpoint remains the restart record.

## Current focus · whole-resort coverage (Dave, 27 December 2026)

Follow the [whole-resort PRD](docs/resort-coverage/PRD.md), [issue order](docs/resort-coverage/BACKLOG.md) and [worktree guide](docs/resort-coverage/WORKFLOW.md).
Use the completed resort audit to guide construction. Preserve all Base content and richer Afterlight work. Prioritise connected public exploration in
Afterlight, then bring unfinished areas to the Elena standard. The earlier restrictions on legacy Walk still apply to that mode.
Keep the photo, independent verification, placement and merge rules below. Use one scoped issue per PR.

For Wave 2, dispatch at most three non-overlapping pairs. Start with #748, #749 and #750 after #747 lands. Each PR needs a bounded set of IDs and files, a builder worktree and a separate detached verifier. Preserve estimates, closed boundaries and prior approvals. Push checkpoints before handoff. Report remaining physical IDs and directed route failures to #746. A batch cannot certify an area. Use the Wave 2 order wherever older area or audit instructions conflict.

## Area work (Dave, 26 December 2026)

Dave: *"base has enough of a 'base' already and the remaining parts can be fixed when we get to afterlight version"*.
**Build in Afterlight** (`src/pilot/`, `/afterlight`), one area at a time, up to the Calle Elena standard
(`docs/ELENA_STANDARD.md`). The 3D model (`/base`) supplies positions, outlines and levels. Correct it only where the area
being built in Afterlight needs it: put the shape in `data/`, have both read it, and do both in the same piece. Do not start
work that only shows in Base.

- A piece is done when it can be seen on the live `/afterlight` from eye level. Send Dave a link that opens on it.
- Every Afterlight PR goes to `main`. Nothing merged into `pilot/afterlight-villacana` reaches the live site.
- Where the sections below say to finish the model first, or judge work only in Inspect, this section wins. They still apply
  to any change made to the model, as do the placement rules, evidence rules and merging rules.

## Working on the 3D model (Dave, 2026-11-10; structure first 2026-11-16)

The work is a 3D model with detailed assets, matched to the map and the reference
photos, and judged in **Inspect**. Walk is not being worked on. Do not build or
tune walking, the Walk camera, collision for its own sake, or route connectivity,
and leave Walk as it is. A change is not done until it can be seen in Inspect,
in Layout and with **Show details**, without switching to Walk.

**Structure first (Dave, 2026-11-16).** In each area, get the layout and levels
right before adding detail. Work in this order and have a reviewer subagent sign
off each stage in Inspect (Layout) against the full-size photos before the next:

1. **Photo coverage.** List the area's solved cameras and what they can and
   cannot fix; one camera position fixes direction, not depth. Request missing
   ground-level viewpoints (`data/photo_requests.json`) before building.
2. **Layout.** House fronts, pool rings, paths (centreline and width), walls and
   boundaries with their openings, patio and lawn outlines. Run
   `python3 scripts/audit_wall_candidates.py [--area <id>]` to list untraced
   zero-storey enclosures, open lane setbacks and recorded wall/patio gaps
   before tracing. Measure them through solved cameras on known planes and
   against the aerial.
3. **Levels.** Floors, steps, ramps and stairs, checked against the laser survey
   (`scripts/lidar_check.py`) and `data/levels_survey.json`.
4. **Generated filler.** Switch off generated hedges, awnings, balconies, garden
   walls and gates where the photos show something else, with a photo-backed record.
5. **Detail.** Photographed fittings, furniture, planting and facade ornament,
   reviewed with **Show details**.

Detail goes only on structure that has passed its review. Read
`docs/WORKFLOW_LESSONS.md` for why: most rework in the north-pool sessions was
detail sitting on wrong structure. The aim stays an Inspect view close to the
photos: pools, materials and surfaces, facades, planting and small built details.

**Builder and verifier pairs (Dave, 2026-12-24).** The 3D map is the reference for
Afterlight, so improve it zone by zone, starting with Zone A: Elena, middle pool and
south pool. One agent builds a small fix; a second, which starts fresh and does not edit
the model, makes its own renders and compares them with the full-size photos before
reading the builder's notes. After two failed rounds, park the fix with a specific photo
request. Accuracy is judged in Inspect (Layout, then Details); the last look is Inspect's
**Afterlight** view, for lighting, gaps and floating objects. Walk stays out of scope. Add
the other areas, in the order in `docs/ELENA_STANDARD.md`, only after reviewing what
Zone A's verifier caught, and run at most three pairs at once.

**Calle Elena is the standard for the whole map (Dave, 2026-12-25; replaces #487's note).** Every area is to
look as complete as Calle Elena, its tunnel and the Cervantes junction do in the original Afterlight
(`pilot.html?cam=H1`). Read `docs/ELENA_STANDARD.md` before any area work: it has the views to match, what the
3D model must hold, the order of areas and the instructions for builders and verifiers. The work now is Afterlight
itself, area by area (see Current focus). The photos stay the evidence; do not copy Elena's features to other places. Shapes,
levels and positions stay in the model's `data/` files and follow the placement rules below. Walls stay clean and
white, as photographed. Inspect's **Afterlight** view is the last look at a model change; `/afterlight` is the last look at an area. Visitors are not sent to
the shared page (`shared.html`).

**Two links (Dave, 2026-12-25).** Give people `/afterlight` (the walkthrough) and `/base` (the 3D model), which are
`pilot.html` and `index.html` under permanent names. The old pages (`pilot`, `slice`, `shared`, `roam`,
`blueprint`, `photos`, `silvia-ramp`) send visitors to one of the two (`public/old-page.js`); on localhost they still open. Base opens with details
by default (Dave, 2026-12-26); add `details=0` for the plain Layout when checking structure. A `pr-<number>/` link is only for checking unfinished work: say so when you share one.

**How work is picked, claimed and handed over** is in `docs/WORKFLOW.md`; what is happening now is in `docs/STATUS.md`.
Read both before starting. The coordinator updates status.

Read `docs/LAYOUT_ACCURACY.md` for the current layout view, sources and remaining
uncertainties; `docs/PHOTO_MAP_WORKFLOW.md` explains camera pins and evidence.

- Keep map, 3D geometry and collision consistent. Preserve original registry
  house/pool footprints unless a specific evidence-backed correction is intended.
- GPS locates a camera, not the photographed subject. Source citations and passed
  movement tests do not prove photographic fidelity or surveyed dimensions.
- Follow `docs/PLACEMENT_VERIFICATION.md` before changing geometry. Declare the
  task's affected feature IDs; save measured overlays/comparisons, keep open
  discrepancies, and obtain independent review of actual maps/full-size photos.
  Only a current `placement-verified-by` graph edge grants scoped placement
  approval. Photo diagnostics and earlier task completion cannot grant it.
- **Measured approval (Dave, 2026-11-01).** Agents may change geometry, including
  registry pool rings, footprints and prop positions, when the change is measured:
  it lines up with at least two solved photo cameras, or one solved camera plus the
  georeferenced aerial, to within 0.3 m rms on the changed edges or points, with
  held-out points reported; and a second agent that did not make the change
  reviews the overlays and records its approval. That counts as independent review
  (see "Measured approval" in `docs/PLACEMENT_VERIFICATION.md`). Do not hold back a
  measured correction because no human reviewer exists. The photo-to-model loop
  (`docs/PHOTO_LOOP_PRD.md`) is how discrepancies are found and closed.
- **Height approval (Dave, 2026-12-25).** A changed `lift`, `ground`, `raise`, `raiseStart`, `height` or `rise` is approved on
  laser survey or two-camera evidence within 0.15 m rms and a second agent's review (see "Height approval" in
  `docs/PLACEMENT_VERIFICATION.md`). It covers that height only, never position.
- **Afterlight detail photo estimates.** [David's standing decision of 30 December 2026](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8213330420)
  covers changed and new detail, including South Pool. Follow [the estimate procedure](docs/PLACEMENT_VERIFICATION.md#afterlight-detail-photo-estimates).
  Record each feature's source photos, basis, render comparison, limitations, exact change and open correction request.
  Only a separate reviewer session may record acceptance after checking each full-size photo against its own renders.
  Keep confidence estimated, placement unverified and discrepancies open. Correct the detail when evidence arrives.
- Run `python3 scripts/check_placement_changes.py --base origin/main` after `npm run build`.
  Fix every Evidence graph failure your change can fix. A red placement
  gate blocks the merge. Say in the PR what it flags.
  Do not bypass a disputed/stale placement by deleting reports, inventing review
  identities, changing task kind or treating unavailable calibration as a match.
- Distinguish photo-supported wall/opening arrangements from estimated extents,
  untraced enclosure boundaries and likely passages. Do not invent repeated walls
  or gates as substitutes for tracing.
- Every feature has a confidence level shown by the map/Overview "Sure / unsure"
  overlay (`docs/CONFIDENCE.md`): photographed, estimated, inferred, plus known gaps.
  When you build or change a feature, set its level and reason in `data/confidence.json`.
  Structure that is plainly there but only partly visible or seen only on the aerial
  may be built as `inferred` (orange) instead of being left out; never grade it
  photographed. Record anything left out under `gaps`. Respect Dave's decisions there:
  `accepted` means leave it alone, `needs-photos` means improve it when photos arrive.
- Check the model in Inspect. Layout is the clear structural view; **Show details**
  is where photo-backed fittings must be visible. Generic clutter stays off Layout.
  Decorative objects must respect the shared route-clearance guard, including
  their visible footprint. Exception (Dave, 2026-11-16): a photographed tree or
  tall plant whose canopy overhangs a route may stand where the photo shows it;
  mark it `canopyOverhangs` in `data/objects.json` and only its trunk (0.3 m)
  keeps the clearance. Do not treat a Walk view as the check.
- Buildings keep a level datum, opaque materials and extrusion material groups.
  Terrain refinement is for ground surfaces and must preserve drawable groups.
- For geometry/collision/terrain changes, run relevant source and route checks,
  production build and the layout browser regression test. Summarise the observed
  outcome and remaining accuracy limits rather than claiming the whole resort is
  fully verified.
- Google imagery (satellite, Street View, photorealistic 3D tiles, map screenshots) may
  be used as a source, traced from, and published in this repo and on the site (Dave,
  2026-10-31). Credit it where it is shown ("Imagery © Google" with the year) and
  record which Google product and date it came from. Keep Google keys in ignored
  private environment files, and never publish API keys, signed download URLs or
  original photo metadata blobs.

## Merging

Villacana (David’s coordinator bot), or a coordinator David delegated such as Dot, may merge into `main` under the same rules. Codex sessions, builders and verifiers never merge PRs. This rule supersedes older instructions to self-merge or accept a red placement check.

The coordinator merges only when every applicable check on the current head has finished and passed, none has failed, GitHub reports the PR mergeable, and an independent verifier's PASS naming that exact head SHA is recorded on the PR. A new push needs a new pass. This includes the placement evidence check. Hold pending or failed work, even for unrelated failures. Fix existing main failures separately. Never weaken evidence, force-push or push straight to main.

Leave [generated evidence](docs/WORKFLOW.md#shared-indexes) out of builder PRs. Only the index workflow may push [these outputs](scripts/shared_evidence.sh) directly to main. Builders do not regenerate them or wait for a reservation.

Every [checkpoint](docs/resort-coverage/WORKFLOW.md#resumable-checkpoint) names the active builder, last UTC heartbeat and explicit transfer status. Compare the remote head before resuming.

## Build queue

Start an area run with `python3 scripts/photo_loop.py --area <id>` and follow
`docs/CONTINUOUS_LOOP.md`. Record findings in `data/discrepancies.json`; flag
specific missing photos/maps/measurements in `data/evidence_requests.json`.
Missing evidence blocks only its declared scope: keep working on other supported
features. Acceptance follows `docs/ACCEPTANCE_STANDARD.md`, with independent
review and current evidence; an empty queue or green work light is not approval.

Work is split into tasks in `data/build_queue.json` (shown by priority in
`refs/QUEUE.md`, one issue body per task in `refs/issues/`). Follow
`docs/HANDOVER.md` to take one: one task per branch and PR, and its
definition of done.

## Reference photos and maps

Use the canonical app root (`/?view=map`) for maps and photos, not separate
worlds. Find sources by ID/place/visible subject with
`python3 scripts/find_reference.py <query> [--area <id>] [--json]` or search
`public/reference-index.json`. It includes private and unplaced references and
stable `?view=map&photo=<ID>` links. Open full images at the returned source path;
a thumbnail, citation or camera pin is not proof of the pictured location.
Do not revive the retired OSM default or simplified photo-map renderer.

Before a new scene build, use `docs/REFERENCE_PACK_WORKFLOW.md` to inventory
visible openings, covered connections, levels and boundaries with numbered source
references. Keep uncertain identities/connections explicit. A material citation
does not account for an entire structure. Update an existing pack when applicable.

All reference material is catalogued by area. Before changing anything in an
area, read `refs/README.md`, then that area's brief in `refs/areas/<id>.md`, and
look at its contact sheet in `reference/contact-sheets/<id>.jpg`. The brief lists the area's photos, map
screenshots, docs, data and source files, known facts and open questions.
For cross-cutting work (slopes, paving, planting) use `refs/topics/<id>.md`.
Heights (slopes, steps, raised patios) are in `data/levels_survey.json`, read
from the photos; see `docs/LEVELS.md` and check with `scripts/check_levels.py`.

- Areas and topics are fixed in `data/areas.json`. Do not invent new ids in a
  tag; add the area there first if one is genuinely missing.
- What a picture shows goes in `data/reference_tags.json` (`shows`,
  `viewpoint`, `useFor`, `looksAt`, `subject`, `note`). Tag only after looking at the image. A
  camera position is only a suggestion: roof and upper-floor shots stand
  inside a building and show areas far away.
- After building something from a photo, cite it in that feature's
  `evidence`, and add any new fact or open question to the area's `notes`.
- A citation is not a check. Render the build from each photo's camera
  (`scripts/shoot_views.cjs --task=<id> --as=after`), compare it with the photo,
  and record the result in `data/photo_checks.json`; a done task with an
  unchecked photo fails `build_references.py --check`. These remain photographic
  diagnostics, separate from the measured placement gate and its limitations.
- To measure rather than eyeball, solve the photo's camera and render through it
  (`docs/PHOTO_ALIGNMENT.md`: `scripts/photo_pose.py`, `shoot_views.cjs --pose`).
  Held-out checks give the model's misfit in metres; they are not placement approval.
- Each area's scorecard (`docs/SCORECARD.md`, `refs/SCORECARD.md`, a panel in the game, colours
  on the map) is red while photos are wanted there (`data/photo_requests.json`), amber while photos
  or build work wait, green when nothing is open, and counts what is measured there. Add a photo
  request instead of guessing when a build needs a view nobody has taken. Re-run
  `scripts/build_scorecard.py measure` after changing ground, footprints or the facade kit;
  it is a summary, not placement approval.
- Photo coverage (`docs/PHOTO_COVERAGE_PRD.md`): `scripts/photo_coverage.py` grades every feature unseen,
  seen, located, fixed or measured from what the solved cameras can see, and the map's **Photo coverage**
  layer shows it with the photo requests. Use it to list an area's photo coverage (stage 1) and re-run it
  after solving a camera. It says what the photos could support, not what is measured.
- Geometry check (`docs/GEOMETRY_CHECK.md`): `python3 scripts/geometry_check.py [--area <id>]` finds clashing surfaces,
  floating, missing or gapped walls, walls on paths and steps in paths, and runs every `scripts/check_*.py`. CI fails on any
  fault that is new or worse than `data/geometry_baseline.json`. After a fix run it with `--update`; never raise the baseline.
- Afterlight walks: `node scripts/check_afterlight_walks.cjs [elena|joins|eva|jorge|south-pool|paseo|beach]` walks Afterlight's routes in a browser.
  CI runs them all, because Afterlight reads some `data/` files and a 3D model change can block a route there. If one fails, fix Afterlight in the same PR.
- Candidate-wall audit (`docs/PATIO_WALLS.md`): run `python3 scripts/audit_wall_candidates.py [--area <id>]`
  (or `npm run audit:walls`, with `--md` / `--json` for checklists) to find untraced zero-storey registry
  enclosures, open lane setbacks with no traced wall/lawn/planter, and recorded wall/patio gaps, ranked by
  area and readiness (`ready_to_measure`, `ready_for_estimate`, `needs_photos`). Read-only triage tool,
  not placement approval.
- Ground levels, street slopes and roof heights can be measured against the national
  laser survey (`scripts/lidar_check.py`, docs/reviews/lidar-levels). Check a level or
  height change there before building it.
- Commit all other generated evidence. For contact sheet changes use `python3 scripts/build_references.py --sheets --check` and include the updated `reference/contact-sheets/`. Exclude the bot outputs even when a local build rewrites them.
- New photos: follow "Intake for a new Drive batch" in
  `docs/PHOTO_MAP_WORKFLOW.md`.
