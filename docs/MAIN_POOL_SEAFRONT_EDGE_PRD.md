# PRD: the big-pool seafront edge (gate, railing, paseo, inner path)

**Status:** written 3 December 2026 after Dave's "the gate to the coast path is a bit weird as is the
ramp to the right of it" (PR #356) and "what next" (this PRD). Area: `main-pool`.
**Owner:** Dave. **Delivery:** agents, one workstream per branch and PR. Workstreams A and B are done
(PR for this PRD); C and D are open and are in `data/build_queue.json`.

## 1. Intent

The lawn's sea corner should look in Inspect (Layout and Show details) like the photos: the arched
beach gate standing flush with the paving, a straight railing on its sandstone plinth with the clipped
hedge behind it, the stamped paseo outside at the surveyed levels, and the inner tiled path from the
foot of Calle Guillermo reaching the gate. Today the layout and levels are right to about 0.5-1 m (read
off the aerial and the laser survey); the aim is to measure them through solved photo cameras and to
close the corner by the kiosk.

Follow AGENTS.md's structure-first order: layout and levels (A-C) are reviewed before detail (D's
fittings, plumbago, signs) goes on.

## 2. Scope and where things live

| What | Data | Code | Check |
| --- | --- | --- | --- |
| Gate, ramp wall, railing | `data/seafront_fence.json` (turned frame) | `src/seafront-fence.ts` | `scripts/check_seafront_fence.py` |
| Paseo line | `data/paseo_wall.json` `route` (incl. `bends`), OSM ways | `scripts/build_seafront.py` → `public/map/skeleton.json` | `scripts/check_seafront.py` |
| Paseo levels, crossfall | `data/main_pool.json` `levels.seafront` (`profile`, `crossfall`) | `src/seaside.ts` | `scripts/check_pool_levels.py` |
| Lawn outline, hedge, paths | `data/ground_plan_main_pool.json` | `src/ground-plan.ts` | `scripts/check_ground_plan.py`, `check_main_pool_lawn.py` |
| Ground near the gate | `data/terrain.json` (generated) | `scripts/lidar_check.py grid` (`gate.surveyRadius`) | `scripts/check_terrain.py`, `check_levels.py` |
| Kiosk corner, lowered edge | `data/main_pool.json` `lowerArea`, `data/main_pool_lawn.json` | `src/main-pool-lawn.ts` | `check_lowered_lanes.py` |
| Props | `data/objects.json`, `data/beach_verge.json` | `scripts/build_skeleton.py` | `check_beach_verge.py` |

Frames: map metres x east, z south. The turned frame (fence, levels) is the map rotated by 26 degrees:
turned to map `(x cos + z sin, -x sin + z cos)`. Heights are metres above the middle-pool deck.

## 3. Workstreams

### A. Railing and paseo east of the gate: done

The paseo's lawn bend point (17.6, 109.2), which `check_seafront.py` has always expected, had been lost
when the history was squashed: the paseo used a raw OSM node about 0.6 m inland, so its edge ran under the
railing at turned x -46 to -40. Restored as data (`paseo_wall.json` `route.bends`, applied in
`build_seafront.py`), and one railing vertex that jutted 0.3 m seaward of its neighbours put back on the
plinth line the aerial shows. `check_seafront.py` and `check_seafront_fence.py`, red on `main`, pass.

### B. Paseo crossfall into the gate: done

The paseo was drawn level across its width, about 0.2 m above the gate threshold (-1.66). The survey
sampled every metre across the paving shows the inland edge 0.1-0.25 m below the centre from 1 m west
to 4 m east of the gate. `levels.seafront.crossfall` lowers the inland edge by 0.2 m there, tapering
over 2 m each side. The tilt is linear across the width (seaward edge at the profile, centre lowered by
half), because the paseo ribbon has one vertex per edge and the sand under it must stay below it; the
ribbon now takes each edge's own height, and the painted crossing's bars are draped corner by corner
(`src/barraka-frontage.ts`) instead of lying flat. Probe at the gate: inland edge -1.67, centre -1.58,
seaward edge -1.49 (survey -1.62, -1.46, -1.44).

### C. Measure the gate corner through solved cameras (queue: `main-pool-seafront-edge-measure`; the paseo line and levels have no feature ID yet, so its PR names `paseo_wall.json` route and `main_pool.json` seafront levels in words)

Goal: measured approval (docs/PLACEMENT_VERIFICATION.md "Measured approval") for the gate, the railing
from the gate to the lawn corner, the paseo edges and the lawn outline points 29-33.

Photos to solve. All but IMG_3074 have a hand-set starting pose in `data/photo_poses.json` and no matches
yet; IMG_3074 has no entry and needs `photo_pose.py init` first:

| Photo | Stands | Can fix | Cannot fix |
| --- | --- | --- | --- |
| IMG_2766 | paseo, 3 m north-east of the gate | gate piers, threshold, zebra, ramp-wall plinth | the railing east (behind the camera) |
| IMG_2484 | paseo south-west of the gate, looking north-east to it | ramp wall, gate, zebra, paseo edges | the lawn |
| IMG_2761 | pink path on the lawn, looking south-east | railing and hedge line, gate wing, shower | the paseo (hidden by the hedge) |
| IMG_2759 | on the pink path about 15 m from the gateway (pin +-18.5 m; pose set from content) | gate wing, shower, bins | positions beyond 20 m |
| IMG_2602 | the inner tiled path, looking at the gate from inside (pin and pose at (-7.5, 135.1); settle from the photo which side of the wall it stands) | gate from inside, the inner path's end and edges, the hedge's end | the railing east |
| IMG_3074 | paseo at the lawn bend (10.9, 116.3), looking south-west to the gate | the paseo's bend and edges, plinth line, zebra, gate | the lawn |

One camera fixes a direction, not a depth: every changed point needs two solved cameras, or one camera
plus the aerial, and the camera pairs above are chosen so each point is seen from two of them.

Steps, per photo (one agent per photo is fine; each touches only its own `photo_poses.json` entry):

0. IMG_3074 only: `python3 scripts/photo_pose.py init IMG_3074`. Then, for every photo,
   `node scripts/shoot_views.cjs <IMG> --pose --initial` (writes `layout-checks.local/model.json`, which
   `guide` reads).
1. `python3 scripts/photo_pose.py guide <IMG>` and mark controls on fixed, surveyed features: gate pier
   corners at the threshold, plinth ends, the zebra's corners, building corners of the kiosk and
   Barraka, the pool-building corner. Keep at least three as held-out checks.
2. `python3 scripts/photo_pose.py solve <IMG> --write`; record rms on controls and checks (pixels and
   metres). A camera whose held-out error is over 0.3 m at the subject stays unsolved, with the reason.
3. `node scripts/shoot_views.cjs <IMG> --pose --details --task=main-pool-seafront-edge-measure --as=before`.

Then one integrating agent:

4. Casts the changed points (railing vertices 0-5, gate `at`, lawn outline 29-33, paseo edge) through
   two cameras or a camera and the aerial; moves the data where they disagree by more than 0.3 m;
   reports rms, worst point and held-out residuals; renders `--as=after` and overlays
   (`photo_pose.py overlay`).
5. Models the paving the paseo ribbon misses (section 6): the strip to the railing plinth east of the
   gate and the apron at Barraka's corner, from the measured paving edge and the aerial, and restates
   `check_barraka_frontage.py`'s rope-post rule against that paving edge so it passes.
6. Records photo checks in `data/photo_checks.json` and asks a reviewer agent, which did not make the
   change, to record its approval in `data/placement_reviews.json` (`reviewer.kind: "agent"`).

Accept: each listed photo solved or recorded as not solvable with a reason; changed points within
0.3 m rms with held-out points reported; reviewer approval recorded; the paving reaches the plinth and
the apron is paved in Inspect; checks in section 5 pass, and `check_barraka_frontage.py` too.

### D. Inner path and kiosk corner (queue: `main-pool-gate-corner`, existing)

What is still estimated: where the inner tiled path from the foot of Calle Guillermo meets the gate
(IMG_2600/2601 look along it but not to its end); the paving drawn round the kiosk where IMG_2762/2763
show lawn up to its walls; and the lowered area's edge at the kiosk's north corner
(`main_pool.json` `lowerArea`, about (-19.6, 125.6) to (-12.5, 130.4)), which leaves street-level ground
about 1 m above the lawn where IMG_2762 shows level lawn.

1. **Now, levels:** check the kiosk-corner edge against the survey (`scripts/lidar_check.py`; sample a
   grid every metre as section 3B did) and move `lowerArea` there if the survey agrees with the photo.
   Regenerate only the affected `data/terrain.json` cells (see section 4).
2. **Now, layout:** IMG_2602 already shows the inner path's last metres reaching the gate from inside
   (tiles, hedge on the right, lawn on the left). Once C solves it, cast the path's edges and end through
   it, and the kiosk's faces through IMG_2759 if solved; otherwise leave them estimated.
3. **When photos arrive:** the open requests `guillermo-foot-closure`, `kiosk-faces` and `beach-gateway`
   in `data/photo_requests.json` fix the rest. Do not trace the path end or the kiosk doors before them.
4. **Then detail** (Show details only, after C's review): plumbago either side of the gate, the fence's
   sandstone-and-mesh face south-west of it, the kiosk's louvred doors, the second parasol the aerial
   shows near (-15, 124.6).

Accept: as in the queue task (photo checks from IMG_2600, 2601, 2763, 2766 match; visible in Inspect
with Show details), plus the lowered edge within 0.3 m of the survey.

## 4. Rules for every agent

- Declare affected feature IDs in the PR; set each feature's level and reason in `data/confidence.json`
  and add a dated note to `main-pool` in `data/areas.json`.
- `data/terrain.json` is generated. A full `lidar_check.py grid` from today's inputs also moves north-
  and south-pool cells by up to 0.7 m (stale inputs, separate task). Until that is fixed, write only the
  cells your rule changes, and say so in the PR.
- After changing `data/objects.json` or the paseo, run `python3 scripts/build_skeleton.py`, then keep
  only the skeleton keys your change touches (`streets` and `boundaryReference` currently drift on
  regeneration).
- `check_placement_changes.py` lists every feature over changed terrain or paseo as changed geometry.
  Fix what your change can fix; never invent reviews. Say in the PR what it flags.
- Shared files: `seafront_fence.json`, `ground_plan_main_pool.json`, `main_pool.json` and
  `terrain.json` are edited by one agent at a time. Claim a task by setting its `owner` and status
  `in-progress` in `data/build_queue.json` on `main` before editing them. Order: D step 1 (the kiosk-corner
  `lowerArea` edge and its terrain cells) merges before C's integrator (C steps 4-6) starts editing these
  files; C's per-photo solves (C steps 0-3) can run alongside it. `photo_poses.json` entries may be edited in parallel, one photo per agent; rebase
  before merging and regenerate `refs/` after the rebase.
- Hand the PR to Villacana under the [merge rules](../AGENTS.md#merging). Record checks that also fail on `main`
  in one PR comment.

## 5. Checks for each PR

```
python3 scripts/check_seafront_fence.py && python3 scripts/check_seafront.py
python3 scripts/check_pool_levels.py && python3 scripts/check_ground_plan.py
python3 scripts/check_main_pool_lawn.py && python3 scripts/check_terrain.py && python3 scripts/check_levels.py
python3 scripts/check_lowered_lanes.py && python3 scripts/check_paseo_wall.py && python3 scripts/check_beach_verge.py
npm run build && npm run test:layout
python3 scripts/build_references.py --sheets && python3 scripts/build_references.py --check
python3 scripts/check_placement_changes.py --base origin/main
```

Render the corner in Inspect before and after, both modes:
`node scripts/shoot_inspect.cjs g-se -5,133.4,13,22,30 g-in -6,133,13,30,200 bend 10,116,18,30,120 --pool=main --both`.
Save them with a README under `docs/reviews/<task>/`, and have a reviewer agent compare them with the
full-size photos before merging.

## 6. Known limits after A and B

- Positions east of the gate are read off the aerial (registered to about 1-2 m, read to 0.5-1 m).
- The survey grid is coarse (values repeat over 2 m), so the crossfall's shape is approximate; it is
  within about 0.1 m of the survey at the gate.
- The paseo is one 3 m ribbon, but the real paving is not one width. East of the gate the railing plinth
  stands 0.2-2 m beyond the ribbon's inland edge, and that strip draws as ground (green), where IMG_3074
  shows the stamped paving running to the plinth. At Barraka's corner the aerial shows the paving
  widening into an apron about 5 m deep, between the plinth's curve and the lounge garden's rope posts
  (`data/barraka_frontage.json`), which stand on its seaward edge. `scripts/check_barraka_frontage.py`
  expects those posts 1.9-2.5 m from the paseo centreline; they are 3.3-4.7 m (4.2-5.3 m on `main`
  before A), so it still fails. Moving the centreline out to the posts would only widen the green strip
  behind it. Add to C: measure the paving's inland edge and the apron outline, then model the apron as
  paving (a paved ground-plan surface, or a paseo width that varies along it) and restate the rope-post
  rule against the paving edge.
- `scripts/test_path_network.py` (north area source count) fails on `main`, unrelated to this area.
