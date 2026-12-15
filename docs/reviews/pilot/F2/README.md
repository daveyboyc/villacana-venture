# #408 · Eva · Repair porch and step finishes

Pilot worker D2, branch `pilot/issue-408`. Initial pilot `028e5dfb15e4427b434a84fd691b741ca0382a8d`. Finish candidate `b3a07cb`. Applies to the private porch on Eva west and the public split stair and ramp at the southwest middle pool gate. No change to the route, registry, survey, gate, player or collision.

[Before](before.jpg) · [After](after.jpg) · [Golden hour](golden.jpg) · [Porch camera](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=W2-2709&t=midday&hud=0&q=performance) · [Gate camera](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=W2-2710&t=midday&hud=0&q=performance)

### Views

The first row shows IMG_2709, then a closer downward view and the return from the gate. The second shows IMG_2710 toward the pool, IMG_2248 looking uphill along Eva and IMG_2333 from the pool. The last row in the daylight sheets looks down across the landing, split and lower steps. The 68° vertical field and camera poses in [the capture script](../../../../scripts/pilot_W2_views.cjs) are estimates. The original photos stay outside Git.

| Reference and feature | Observation and change | Remaining difference |
| --- | --- | --- |
| IMG_2709, eva-west-frontages | A vivid red sheet ran flush into the verge. A dusty square-studded skin now has a closed 15 mm toe and solid backing. Narrow collars become one band above a supported plinth. Aggregate continues under the stair overhang. A closed cast lid has concentric and square relief. | Mat thickness, crosshatch pitch, pier proportions and ageing are estimates. The photo shows more of the side of the wedge. |
| IMG_2710, eva-lane-west | Keep four tiles across, the aggregate margins and the width change through the gate. | Gate planting, occlusion and lane taper affect the perspective. Leave alignment with #384 and planting with #409. |
| IMG_2333, middle-pool-sw-steps | Painted bars extended 6 mm above each tread. Rough dark stone now ends flush above white risers. Close the exposed ramp cheek, stair sides and landing shoulders. Keep clay on the ramp and flagstones on the stair. | Weathering is procedural. Individual cracks, slab outlines and mortar repairs need a closer measured photo. F2 owns these visual differences. |

### Evidence limits

See the [W2 aerial](../W2/plan.jpg), [Inspect Layout](../W2/views/inspect0.png), [Show details](../W2/views/clear1.png) and [join table](../W2/README.md). The original pilot end remains at −138.578, 102.213 and +0.506 m. No new ground or suppression of generated buildings. Coverage is incomplete, with no solved depth for these views. The canopy hides the edge. Ask for a low photo square to the ramp lip from across Eva, including the cast lid and both pier feet, plus a scale at the risers looking back from the pool. No new RMS estimate or placement approval.

The [survey](../../../../data/levels_survey.json) gives three rises totalling 0.45–0.55 m and approximate location ±3 m. The [laser comparison](../../lidar-levels/) gives 0.53 m. No local laser tile export was available for a new comparison. Retain the 0.50 m pilot rise at stations 0.05, 0.50 and 0.95 m, ending at 2.60 m per [the step record](../../../../data/middle_pool_steps.json). The survey's estimated 1.5–2 m run does not independently establish the ramp length. The split remains at +0.02 m in the EVA frame. No verified route mileage added.

### Reproduce on either branch

Run Vite, then use the same port for each script. F2 tests the new meshes and runs only on the updated branch.

```sh
export PILOT_BASE=http://localhost:4824 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
PREFIX=eva- node scripts/pilot_W2_views.cjs 2709 80 81 2710 2248 2333 93
SWEEP=1 PREFIX=eva- node scripts/pilot_W2_views.cjs 123 124
TIME=golden PREFIX=gold- node scripts/pilot_W2_views.cjs 2709 80 81 2710 2248 2333
node scripts/pilot_F2.cjs
node scripts/pilot_W2_route.cjs
node scripts/pilot_elena.cjs
python3 scripts/check_eva_lane.py
npm run test:layout
npm run build
git restore public/patio-walls.json public/path-network.json public/reference-index.json refs/graph.json
python3 scripts/check_placement_changes.py --base origin/main
```

### Checks and review

* Independent reviewer A passed gates 1–4 for finish-only work on `80f682f`, retaining all levels and alignment. Source review used the full repository web copies of IMG_2709, 2710 and 2333.
* The first 65 mm nose replaced a surface sampled by the original W2 route test. A 51 mm square section preserves those samples. The F2 regression checks both sides of the nose seams, split and landing. All 720 probes passed with maximum floor error below 0.001 mm. Six additional probes check the mat toe and lane. The lid centre region was also checked.
* W2 passed 735 crossing checks, 40 edge checks and 60 stair, ramp and landing checks. Three round trips retained the same counts. The worst visible W2 offset was 7 mm including fittings. No new hardware performance claim. Chromium with software rendering checks appearance only.
* Reviewer A passed provisional gate 5 at `b3a07cb` across nine daylight and six golden-hour frames. The apparent grout step on the outside of frame 124 is inherited. At EVA stations 0.30, 0.60 and 1.20, rays 5 mm inside the −0.64 edge hit the ramp at +58, +115 and +231 mm. Rays 5 mm outside hit level ground. The outer surface is beyond the −0.60 player limit. A low oblique showing the ramp cheek and ground treatment would help the shared paving owner match the lower course.
* Eva source, Elena player, A1 paving (215 probes), production build and placement gate passed. The unmodified reference layout test still reports the known South Dalí rise of 0.16 m outside survey. That model and its levels remain outside this pilot finish patch.
* Independent reviewer B passed construction and integration at `b3a07cb`. B reran F2, W2 and A1, walked from EVA −0.48 at cross −0.30 and +0.27 to W2 27.7 and back, and shot five horizontal rays 2 mm below the ramp edge. All hit the closed cheek at −0.64 within 0.001 mm. No new foliage defects. B recommends checking the lower strip and the missing hedge against IMG_2333 with the planting owner. Photographic acceptance remains provisional.
* Emulated touch in Chromium at W2-2709 started directly, toggled Hurry and Sound off/on, saved a 480 × 640 JPEG and resumed. Listening quality and physical phone speed remain untested.

[Low obliques by B](oblique.jpg), 68° vertical. Read left to right by row. Each tuple gives station, cross, yaw, pitch and lens height relative to deck zero (EVA) or local floor (W2). Use the camera procedure in [A1](../../../../scripts/pilot_A1.cjs), refreshing loaded sections at each position.

| Outside cheek | Porch toe |
| --- | --- |
| EVA (0.12, −1.20, 260°, 0°, 0.26) | W2 (30.07, 0, 12°, −4°, 0.17) |
| W2 (32.5, 0, 285°, −4°, 0.24) | EVA (−0.42, −0.12, 238°, 1°, 0.195) |

### Combined pilot

After #440 and #441, rebuilt `e780620` on `05b29ba` and refreshed the daylight and golden-hour sheets above. The low obliques remain B's original inspection at `b3a07cb`. The Eva source, 720 F2 probes, 735 W2 crossing checks, A1, Elena, build and placement passed again. Layout reproduced the same South Dalí failure. See [PR #442](https://github.com/daveyboyc/villacana-venture/pull/442) for exact head, CI and independent merge decision.
