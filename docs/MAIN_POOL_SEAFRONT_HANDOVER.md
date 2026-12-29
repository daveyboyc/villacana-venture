# Handover: the big-pool seafront corner (PRD workstreams C and D)

Written 3 December 2026, after PR #356 and the A/B pass of `docs/MAIN_POOL_SEAFRONT_EDGE_PRD.md`. It covers:
- what stands now at the lawn's sea corner;
- how to start;
- task C, `main-pool-seafront-edge-measure`: measure the corner through solved cameras, then pave it;
- task D, `main-pool-gate-corner`: the inner path, the kiosk corner, then detail.

Read `AGENTS.md`, `docs/HANDOVER.md` and the PRD first. They hold the rules this note assumes: structure first,
Inspect not Walk, measured approval, `data/confidence.json`, area notes and merging your own PR.

## 1. Context

The corner is the south-east end of the big-pool lawn, where the arched beach gate opens from the lawn onto the
paseo. Calle Guillermo ends inside the wall, and the inner tiled path runs from the foot of the lane to the gate.
The kiosk stands at the corner and Barraka is to the east. PR #356 did four things:
- stood the gate on surveyed ground at `gate.floor` -1.66 (terrain within `gate.surveyRadius` 6.5 m now follows
  the survey), with the leaf drawn shut;
- straightened the railing east of the gate onto its plinth line and refitted the paseo ramp to the survey;
- moved the lawn outline (points 23-33) at least 0.9 m inland of the railing, so the hedge sits inside it;
- removed props with no photo or aerial support and moved loungers into the lounger patch.

The A/B pass then restored the paseo's lawn bend at (17.6, 109.2) (`data/paseo_wall.json` `route.bends`) and added
a crossfall that brings the paseo's inland edge down flush with the threshold (`levels.seafront.crossfall`).

Confidence: every position here is read off the aerial (registered to about 1-2 m, read to about 0.5-1 m) and the
laser survey. No camera at this corner is solved, so nothing is measured or placement-approved. Reviews:
`docs/reviews/main-pool-gate-2026-12-03/` and `docs/reviews/main-pool-seafront-edge-2026-12-03/`.

## 2. Starting checklist

1. **Branch.** One task per branch and PR, from `origin/main`: `git checkout -B task/<task-id> origin/main`
   (`docs/HANDOVER.md`). If the harness gives you a branch name, use it, but still keep one task per branch. In your
   first commit, set the task's `status` to `in-progress` and its `owner` in `data/build_queue.json`.
2. **Start.**
   ```bash
   python3 scripts/photo_loop.py --area main-pool
   python3 scripts/find_reference.py IMG_2766          # likewise for each photo; or: find_reference.py gate --area main-pool
   ```
   Then read `refs/areas/main-pool.md`, `refs/issues/<task-id>.md` and the contact sheet
   `reference/contact-sheets/main-pool.jpg`. Open every listed photo at full size from `public/photos-ref/`.
3. **Environment notes. Each of these caught us out.**
   - If Playwright cannot find a browser, set
     `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`. That path was checked
     on 3 Dec.
   - Each Inspect render (`node scripts/shoot_inspect.cjs ...`) takes about 1-2 minutes, so run batches in the
     background. **Never run renders alongside `npm run build`.** A Vite reload during a build produced blank renders.
   - Read heights in the running model with `node scripts/probe_ground.cjs x,z [x,z ...] --pool=main [--details]`.
     Read the survey with `python3 scripts/lidar_grid.py X0 X1 Z0 Z1 [STEP] [--surface]`. The tiles live in
     `layout-checks.local/lidar`, which git ignores. If they are missing, run `python3 scripts/lidar_check.py fetch`.
   - **`data/terrain.json` is generated, but do not regenerate all of it.** A full `lidar_check.py grid` also moves
     north- and south-pool cells by up to 0.7 m, because their inputs are stale. Instead:
     1. keep the original;
     2. run the grid;
     3. write back only the cells your rule changes (`cm[iz][ix]`, with `x0 -270`, `z0 -160` and `step 2`);
     4. say how many cells you wrote in the PR. PR #356 wrote 236.
   - **After `python3 scripts/build_skeleton.py`**, keep only the `public/map/skeleton.json` keys your change
     touches. `streets` and `boundaryReference` drift on regeneration.
   - **`python3 scripts/build_references.py --sheets` also rewrites `reference/contact-sheets/dali.jpg` and
     `north-lanes.jpg`.** Restore them with `git checkout -- reference/contact-sheets/dali.jpg
     reference/contact-sheets/north-lanes.jpg`.
   - Hand-formatted JSON (`data/build_queue.json`, `data/confidence.json`, `data/photo_checks.json`,
     `data/reference_tags.json`) keeps its own indentation. Insert blocks as text and confirm the file still parses.
4. **Checks already red.** `for f in scripts/check_*.py; do timeout 180 python3 $f >/dev/null 2>&1 || echo $f; done`
   on the working tree at `b30e151` (3 Dec) lists these:

   | Script | Why |
   | --- | --- |
   | `check_barraka_frontage.py` | rope posts 3.30 m from the paseo centreline, rule wants 1.9-2.5 m. **Task C fixes this** |
   | `check_dali_street.py` | bare `AssertionError` (other area) |
   | `check_lane_walls.py` | `juan-gris-middle-bed: coping crosses Juan Gris paving` (other area) |
   | `check_map.py` | `expected 230 from the registry, found 234` buildings |
   | `check_picasso_beach_lane.py` | `lane details are Show-details only` |
   | `check_picasso_front_patios.py` | `expected 15 patios, got 17` |
   | `check_picasso_service_frontage.py` | `bin store details are Show-details only` |
   | `check_placement_changes.py` | only because the loop omits the required `--base`. Run it as `--base origin/main` |

   The PRD also notes that `scripts/test_path_network.py` (north-area source count) fails on `main`. Re-run the
   loop before you start: whatever is red then and is not caused by your change goes in the one PR comment (section 6).

## 3. Task C: `main-pool-seafront-edge-measure` (structure, P1)

**Goal:** measured approval for the gate, the railing from the gate to the lawn corner, the paseo's edges and bend,
and lawn outline points 29-33. Then pave what the 3 m paseo ribbon misses, and make `check_barraka_frontage.py` pass.

**Frames.**
- Map metres: x east, z south. The ground plan, objects, paseo route and `barraka_frontage.json` use them.
- The turned frame (`seafront_fence.json`, `main_pool.json` levels) is the map rotated 26°:
  - turned to map: `(x cos + z sin, -x sin + z cos)`;
  - map to turned: `(x cos - z sin, x sin + z cos)`.
- Heights are metres above the middle-pool deck (5.00 m in the survey).

**Features and files.** The features are `seafront_fence.json:guillermo-beach-gate`,
`seafront_fence.json:main-pool-lawn-railing`, `ground_plan_main_pool.json:main-lawn`,
`barraka_frontage.json:paseo-painted-crossing` and `barraka_frontage.json:barraka-lounge-garden`. The paseo line
(`data/paseo_wall.json` `route`) and the seafront levels (`data/main_pool.json` `levels.seafront`) have no feature
ID, so name them in words in the PR.

**Points to measure (map metres).**

| Point | Where | Data |
| --- | --- | --- |
| Gate `at` | (-5.02, 133.41) | `seafront_fence.json` `gate.at` = turned (-63.0, 117.71) |
| Railing vertices 0-5 | (-3.14, 131.51), (-2.10, 129.75), (0.10, 127.20), (2.30, 124.50), (4.30, 121.90), (6.55, 119.58) | `railing.points[0..5]` (turned) |
| Lawn outline 29-33 | (7.55, 117.11) to (-2.79, 129.10) | `ground_plan_main_pool.json` `main-lawn.outline[29..33]` |
| Paseo bend and edges | bend (17.6, 109.2); 3 m ribbon | `paseo_wall.json` `route` |

**Cameras.** All six have only a hand-set `initial` pose in `data/photo_poses.json`, with no `points`, except
IMG_3074, which has **no entry yet** (create it with `python3 scripts/photo_pose.py init IMG_3074`). The pins below
come from `find_reference.py`.

| Photo | Pin (±) / starting pose | Can fix | Cannot fix |
| --- | --- | --- | --- |
| IMG_2766 | pin (1.0, 128.9) ±2.8. Pose (-2.06, 131.83), set from content: paseo, 3 m north-east of the gate | gate piers, threshold, zebra, ramp-wall plinth | the railing east (behind the camera) |
| IMG_2484 | pin and pose (-8.5, 142.2) ±3.9, heading 17: paseo south-west of the gate, looking north-east | ramp wall, gate, zebra, paseo edges | the lawn |
| IMG_2761 | pin and pose (-12.4, 117.2) ±2.9: pink path on the lawn, looking south-east | railing and hedge line, gate wing, shower | the paseo (hidden by the hedge) |
| IMG_2759 | pin (5.2, 109.2) ±18.5, unusable. Pose (-12.56, 119.9), set from content: pink path about 15 m from the gate | gate wing, shower, bins | positions beyond 20 m |
| IMG_2602 | pin and pose (-7.5, 135.1) ±2.3: inner path looking at the gate from inside | gate from inside, the inner path's end and edges, the hedge's end | the railing east |
| IMG_3074 | pin (10.9, 116.3) ±2.6, looking south-west (`looksAt` (-10, 128)): paseo at the lawn bend | the paseo's bend and edges, plinth line, zebra, gate | the lawn |

One camera fixes a direction, not a depth, so each point needs a pair:

| Points | Pair |
| --- | --- |
| Gate | IMG_2766 + IMG_2484; IMG_2602 and IMG_3074 as cross-checks |
| Railing 0-5 | IMG_2761 + IMG_3074 (IMG_2484 for the west end) |
| Lawn 29-33 | IMG_2761 + the aerial (`public/map/ground.jpg`, bounds in `public/map/ground.json`) |
| Paseo edges | IMG_3074 + IMG_2484, or either one + the aerial |

### C1. Solve the cameras (parallel: one agent per photo)

Each solver touches **only its own photo's entry** in `data/photo_poses.json` and its own review files, and changes
no geometry. To avoid conflicts in that one JSON file, solvers hand their entry and their residual table to the
integrator rather than merging. Every solver uses the same model export: run `--pool=main` and do not edit geometry
while solves run.

1. Check the starting pose against the photo. `node scripts/shoot_views.cjs <IMG> --pose --initial --pool=main`
   renders through it and writes `layout-checks.local/model.json`. If the pose is wrong, fix `initial` by hand and
   say why in `initialBasis`.
2. `python3 scripts/photo_pose.py guide <IMG>` prints the photo with numbered model corners, plus a plan with the
   same labels. Use them to choose controls.
3. Mark the matches in the entry's `points` (formats are in `docs/PHOTO_ALIGNMENT.md`).
   - Prefer things you trust as `control`: registry corners of the kiosk, Barraka and the pool building as upright
     edges (`building:<id>:<i>:corner`, IDs from `guide`), and `vertical` pairs.
   - Gate piers, plinth ends and zebra corners are model features under test. A point that fits a camera cannot
     also measure itself through that camera. If you use one as a control here, it must be a `check` in the other
     camera of its pair.
   - Keep at least three `check` points.
   - Where the fence is not exported as an `edge:` label, use `world:x,y,z` (convert from the turned frame).
4. `python3 scripts/photo_pose.py solve <IMG> --write`. Record the control and check rms in pixels and metres,
   and the `sigma`.
   - If the held-out error at the subject is over 0.3 m, the camera stays **unsolved**. Record the reason in the
     entry's `initialBasis` or a `note`, and in your report.
   - IMG_2759 and IMG_2761 also serve task `main-pool-lawn-cameras`; say so in their notes.
5. `node scripts/shoot_views.cjs <IMG> --pose --details --pool=main --task=main-pool-seafront-edge-measure --as=before`
   and `python3 scripts/photo_pose.py overlay <IMG> --task=main-pool-seafront-edge-measure`.

Subagent prompt for a solver:
> Work in /home/user/villacana-venture. Read AGENTS.md, docs/PHOTO_ALIGNMENT.md and docs/MAIN_POOL_SEAFRONT_HANDOVER.md
> section 3. Solve the camera of <IMG> for task main-pool-seafront-edge-measure (step C1). Edit only that photo's entry in
> data/photo_poses.json and files under docs/reviews/main-pool-seafront-edge-measure/; do not commit. Report the entry's
> JSON, control/check residuals (px and m), sigma, which points are controls and which checks, and whether it is solved.

### C2. Integrate (one agent, the task's branch)

1. Apply every solver's entry and re-run `photo_pose.py solve <IMG> --write` for each, so the stored solves match
   the current model.
2. Cast the changed points (railing 0-5, gate `at`, lawn 29-33, the paseo edges) through two solved cameras, or
   one camera plus the aerial. Where the sources disagree with the data by more than 0.3 m, move the data. After
   any lawn move, keep the lawn outline at least 0.9 m inland of the railing's centreline, or the hedge pokes
   through onto the paseo.
3. Report the rms, the worst point and the held-out residuals, before and after. Render
   `shoot_views.cjs <IMG> --pose --details --task=... --as=after` and the overlays.
4. **Paving** (PRD section 6):
   - Model the strip between the ribbon's inland edge and the railing plinth east of the gate (0.2-2 m wide, now
     drawn as green ground), from the measured paving edge.
   - Model the apron about 5 m deep at Barraka's corner, between the plinth's curve and the lounge garden's rope
     posts, from the measured edge and the aerial.
   - Use either a paved surface in `data/ground_plan_main_pool.json` (with a confidence entry and `above` where it
     overlaps) or a paseo width that varies along the route.
   - Then restate `check_barraka_frontage.py`'s rule (`1.9 <= to_paseo(p) <= 2.5`, line 46) against the paving
     edge, not the centreline. Do not move the centreline out to the posts: that only widens the green strip.
5. Record one `data/photo_checks.json` entry per photo (`matches`, or `differs` with an open `followUp`).
6. Set confidence: measured pieces stay `photographed` with the cameras named; the apron is `estimated` if it rests
   on the aerial alone. Add a dated `main-pool` note in `data/areas.json`. Close or update the open photo
   discrepancies on the gate and the inner path (`find_reference.py` lists them).
7. **Measured approval.** Write a `measuredApprovals` entry in `data/placement_reviews.json`, modelled on
   `measured-north-pool-ring-tongues`. It holds `feature`, `alsoAffects`, `task`, `author`, `cameras`,
   `residuals` (`fit`, `held-out`, `unchanged`), `residualsBefore`, `limitations` and `artifacts`. Leave out
   `reviewer`. Then start a reviewer subagent that did not make the change. It inspects the overlays, renders,
   full-size photos and aerial, adds the `reviewer` block (`kind: "agent"`, `id`, `date`, `verdict`,
   `sourcesInspected`) and writes `docs/reviews/main-pool-seafront-edge-measure/REVIEW.md`. The pattern is in
   `docs/reviews/pool-deck-outline/`. Never approve your own change, and never invent a reviewer.

**Accept** (queue entry): each photo solved with held-out checks, or recorded as not solvable with the reason;
changed points within 0.3 m rms, held-out points reported; the reviewer's approval recorded; photo checks recorded
through the solved cameras; visible in Inspect in Layout and with Show details; paving to the plinth and the apron
paved; `check_barraka_frontage.py` passing.

## 4. Task D: `main-pool-gate-corner`

**Features:** `ground_plan_main_pool.json:lawn-inner-path` (centreline (-12.2, 137.4) to (-6.6, 134.0), 1.6 m wide),
`seafront_fence.json:guillermo-beach-gate` and `main_pool_lawn.json:lawn-kiosk-plain`. The threshold step this task
used to list is closed by PR #356.

**Now (levels, independent of C; merge this before C2 starts):**
1. The lowered area's edge at the kiosk's north corner is `data/main_pool.json` `levels.lowerArea`, vertices
   turned (-72.676, 104.296), (-70.13, 108.431) and (-68.399, 111.723), which are map (-19.6, 125.6),
   (-15.5, 128.2) and (-12.5, 130.4). It leaves street-level ground about 1 m above the lawn, where IMG_2762 shows
   level lawn.
2. Sample the survey every metre across it (`lidar_grid.py`, with `--frame` along the edge) and compare with
   `probe_ground.cjs`.
3. Move `lowerArea` only if the survey agrees with the photo, and write back only the affected terrain cells
   (section 2).
4. Accept: within 0.3 m of the survey. Run `check_lowered_lanes.py`, `check_terrain.py` and `check_levels.py`.

**After C solves IMG_2602 (layout):** cast the inner path's edges and end through IMG_2602. If IMG_2759 is solved,
cast the kiosk's faces through it too. Otherwise leave them `estimated` and say so.

**Waits for photos:** the requests `guillermo-foot-closure` (P1), `kiosk-faces` (P2) and `beach-gateway` (P1) in
`data/photo_requests.json` are open. Until they arrive, do not trace where the lane stops or how the path turns at
its foot, the kiosk doors, the lawn round the kiosk, or the gateway square-on.

**Detail (Show details only, after C's review is recorded):**
- plumbago either side of the gate;
- the fence's sandstone-and-mesh face south-west of the gate (IMG_2766, IMG_2767, IMG_2484);
- the kiosk's louvred doors (needs `kiosk-faces`);
- the second parasol the aerial shows near (-15, 124.6). Mind the route-clearance guard.

**Accept:** photo checks from IMG_2600, IMG_2601, IMG_2763 and IMG_2766 match; the result is visible in Inspect with
Show details; the lowered edge is within 0.3 m of the survey.

## 5. Order and file ownership

This matches the PRD's order (PRD steps C 0-3 are C1 here, C 4-6 are C2, D step 1 is D's levels step):
- C1's solves can start at once, in parallel. D's levels step can run alongside them, on its own branch.
- **D's levels step merges before C2 starts editing data files.** C2 waits for that merge and for the solves.
  D's layout step waits for C's IMG_2602 solve. D's detail waits for C's recorded review.
- Claim a task through the queue: set its `owner` and `status: in-progress` in `data/build_queue.json` in your
  first commit, and do not start a task someone else owns.
- Only one agent at a time edits `data/seafront_fence.json`, `data/ground_plan_main_pool.json`,
  `data/main_pool.json` or `data/terrain.json`:
  - D owns `main_pool.json` `levels.lowerArea` and the terrain cells near the kiosk until its levels step merges;
  - C2 then owns `seafront_fence.json`, `ground_plan_main_pool.json` and any `main_pool.json` seafront change;
  - if anyone else needs the same file, finish and merge one first.
- `data/photo_poses.json` is edited one photo per agent, and the C2 integrator writes the final entries.
- Other in-progress tasks touch this area: `beach-gate-verge`, `main-pool-lawn-ground`, `main-pool-lawn-details`
  (Cursor) and `ground-plan-main-pool`. Rebase onto `origin/main` before merging.
- Generated files (`refs/`, `public/photos-ref/*.json`, `public/reference-index.json`) are never hand-merged. Take
  either side and regenerate with `assign_photo_map.py` and `build_references.py --sheets`.

## 6. Definition of done and merging

Run the PRD's section 5 checks:
```bash
python3 scripts/check_seafront_fence.py && python3 scripts/check_seafront.py
python3 scripts/check_pool_levels.py && python3 scripts/check_ground_plan.py
python3 scripts/check_main_pool_lawn.py && python3 scripts/check_terrain.py && python3 scripts/check_levels.py
python3 scripts/check_lowered_lanes.py && python3 scripts/check_paseo_wall.py && python3 scripts/check_beach_verge.py
python3 scripts/check_barraka_frontage.py          # task C
npm run build && npm run test:layout
python3 scripts/build_references.py --sheets && python3 scripts/build_references.py --check
python3 scripts/check_placement_changes.py --base origin/main
```
Also run the rest of `docs/HANDOVER.md`'s "Definition of done" list.

Render Inspect before and after, in both modes (in the background, not during a build):
`node scripts/shoot_inspect.cjs g-se -5,133.4,13,22,30 g-in -6,133,13,30,200 bend 10,116,18,30,120 --pool=main --both`.
Add `g-e -3,132,13,20,100` for the strip to the plinth.

Save the renders, overlays and a README (affected features, what changed, residuals, limits) under
`docs/reviews/<task-id>/`. A reviewer subagent that did not make the change compares them with the full-size photos
and the aerial before you merge.

Set the task to `done` only when its `accept` list holds. Otherwise leave it `in-progress` and add new tasks for
what is left. Commit, open the PR (declare the feature IDs, the terrain cells written and what the placement gate
flags), and hand the PR to Villacana under the [merge rules](../AGENTS.md#merging). Checks that are also red on `main` (section 2) go in **one**
PR comment.

## 7. Open questions and traps

- **Which side of the wall IMG_2602 stands.** By the model's wall line, the pin and starting pose (-7.5, 135.1)
  are about 0.6 m inside the wall, on the inner path, but the pin is only ±2.3 m. Settle it from the photo
  before solving.
- **IMG_2759's pin is ±18.5 m.** Its pose comes from content only. Do not treat it as a located camera until solved.
- **A thin solve is not a measurement.** A camera that sees only the gate and the zebra has its distance and focal
  length tangled. Use `lensPrior` or `heightPrior` (`docs/PHOTO_ALIGNMENT.md`) and read the reported `sigma`.
- **The survey grid is coarse** (values repeat over 2 m). A spike in the surface model can be a palm or the hedge.
- **The placement gate stays red here.** `check_placement_changes.py` lists every feature over changed terrain or
  paseo, and `measuredApprovals` is not yet read by `placement_verification.py` (task `loop-measured-approval`).
  Say this in the PR. Never delete reports or invent reviews to make it pass.
- **Open questions.** Needing C's solved cameras: is the paving east of the gate one surface with the paseo, and
  where does the apron's seaward edge run? Needing the open photo requests: where does the inner path end at the
  gate, and is the kiosk surrounded by paving or lawn?
