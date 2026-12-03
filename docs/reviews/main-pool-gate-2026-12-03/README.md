# main-pool gate, ramp and objects: Inspect before and after (2026-12-03)

Dave: "the gate to the coast path is a bit weird as is the ramp to the right of it, check if the
trees and objects are in the right place."

Affected features: `seafront_fence.json:guillermo-beach-gate`, `seafront_fence.json:main-pool-lawn-railing`,
`ground_plan_main_pool.json:main-lawn` (outline points 23-33), `main_pool.json` seafront profile
(turned x -70 to -56), the terrain grid within 6.5 m of the gate, and props `main-pool-3, 4, 5, 9, 10, 11,
18, 19, 20, 21, 34, 35, 36` plus three `beach_verge.json` palms.

Renders are `scripts/shoot_inspect.cjs` orbit views (map metres, `x,z,distance,pitch,bearing`), not photo
cameras: `gate-b0` (-5,133,25,35,0) from the beach, `gate-b90` from the east along the paseo, `gate-b180`
from the lawn, `gate-top` (-10,128,45,80,0) from above; `g-se`, `g-w`, `g-e`, `g-in` are close views
with Show details. Aerial overlays are the georeferenced ground image (`public/map/ground.jpg`) with the
fence pieces (white/yellow walls, green railing, red gate), paseo centreline (magenta), ground-plan lines
(cyan/orange) and props (palms red, yuccas orange, loungers blue, parasols white).

## What was weird and what changed

1. **Gate on a plinth.** The gate's arch stood on the paseo ramp's height (-1.22), about 0.9 m above a
   lawn that the terrain grid held level (-2.14 to -2.29) right up to it, so from the lawn it stood on a
   raised base with a smeared flagstone apron straddling two ground sheets (`gate-b180-*-before`,
   `g-in-details-before`). The PNOA 2021 survey has the lawn rising from -2.2 (z 124) to about -1.8 just
   inside the gate, the gate line at -1.66 and the paseo centre at -1.5. Now `lidar_check.py grid` takes
   the survey (not the flattened lawn) within `gate.surveyRadius` 6.5 m of the gate, and the arch stands
   on `gate.floor` -1.66. Only the 236 grid cells that rule changes were written into `data/terrain.json`:
   regenerating the whole grid from today's inputs also moves cells by up to 0.7 m by the north pool
   and the south pool, which is stale input outside this task.
2. **Leaf.** The leaf was drawn swung open at about 65 degrees; IMG_2602, IMG_2759 and IMG_2766 show it
   shut. Drawn shut (`gate.leaf: "closed"`).
3. **The ramp to the right.** East of the gate the railing jogged inland to (-1.8, 126.4) before
   turning along the lawn edge, leaving a bare sloping wedge and a stepped plinth between the paseo and
   the lawn (`gate-b90-layout-before`, `aerial-gate-before`). IMG_2761 (from the lawn), IMG_2484 and
   IMG_3074 show one straight run of bars on a plinth from the gate's east wing along the paseo, and on
   the aerial the lawn's dark edge runs straight there. Railing points 1-3 and lawn outline points
   31-33 moved onto that line (`aerial-gate-after`). The paseo ramp was one straight fall from turned x
   -70 to -56 that put the gate halfway down it; refitted to the survey at 1 m steps, the steep part
   (about 20 %) is the 6 m west of the gate and the paving eases to lawn level 6 m east of it.
   `check_pool_levels.py` now allows up to 23 % on that surveyed stretch only.
4. **Objects** (`aerial-objects-before` / `-after`):
   - removed `main-pool-4` (palm) and `main-pool-9/10/11` (yuccas) in the open lawn east of the pink
     path: placed from October web views not in the repo; IMG_2764, IMG_2760 and IMG_3077 show open
     grass there;
   - removed `main-pool-5` (palm on the sand at (-6.4, 148.9)) and three `beach_verge.json` palms west
     of Barraka: IMG_2226 and IMG_2481 show bare sand;
   - removed `main-pool-35/36` (parasols) that stood on the paseo outside the railing;
   - moved loungers `main-pool-18..21` and parasol `main-pool-34` from the lane and the private gardens
     into the lounger patch the aerial shows west of the pool (x -21 to -14, z 118 to 127).
   - kept: the tall palm on the right of the pink path (19 Nov, photographed), `main-pool-1` (on the
     lane; the route guard drops it at runtime), `6-8`.

## Independent review and follow-up

A reviewer agent that did not make the change checked the renders, the aerial overlays, the full-size
photos and the survey (sampled every 1 m along the paseo: the new profile within about 0.1 m, worst 0.14 m
at turned x -59; about 22 % from -70 to -66). It approved the gate, the railing line, the ramp and levels,
and the object removals and moves, with one thing to fix before detail: the lawn outline sat only 0.35 m
inland of the railing, and the hedge, drawn 0.7 m wide just outside the outline, poked through onto the
paseo. Fixed: outline points 23-33 now stand at least 0.9 m from the railing's centreline
(`g-e-details-after2.jpg`, `gate-b90-details-after2.jpg`). It also flagged `main-pool-3`, a palm from the
same October web views standing on the paseo paving in front of Barraka with no tree on the aerial; removed.

Still open from the review: the paseo is drawn level across its width, so at the gate face it is about
0.2 m above the -1.66 threshold, where the survey and IMG_2766 show it falling flush into the gate; and the
aerial shows a second round parasol mark near (-15, 124.6) with no parasol built.

Photo-camera renders (`shoot_views.cjs --pose --initial --details`, hand-set starting poses, not solved):
IMG_2766 shows the gate shut at paseo level; IMG_2761 shows one straight level railing behind the hedge
with the remaining beach palms beyond it, as the photo does. These are diagnostics, not measurements.

## Limits

Positions are read off the aerial (registered to about 1-2 m; read to about 0.5-1 m) and through
hand-set photo poses, not measured through two solved cameras, so this is not measured approval.
The inner tiled path's line from the foot of Calle Guillermo and the kiosk corner stay estimated.
Pre-existing failures unchanged by this work: `check_seafront_fence.py` (railing over the paseo edge at
turned x -46 to -40, 17 m east of the gate) and `check_seafront.py` (lawn bend of the paseo).
