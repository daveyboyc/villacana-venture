# Middle pool raised patios and beds — issue #55

`data/raised_terraces.json` adds bounded fragments through the existing shared
raised-terrace geometry, blueprint, collision and Details planting.

- IMG_2193/2194 show the north patio behind a white rendered wall and hedge.
  Its floor is estimated at +0.6 m (survey 0.3–0.6 m; the laser survey reads 0.6 m behind its west end); the wall top is +0.8 m,
  independently of the floor. The east end stops before the photographed
  opening, which has a stone floor and lawn behind it. The image does not establish stairs through that opening.
- IMG_2246/2247 show the narrow oleander bed beside crazy paving and terracotta
  paving. It stands on the upper level, north-west of the lane, from the west planter
  to the gate (IMG_2333, 2711, 2712, 2245). Its soil/kerb top is +0.2 m over that ground (survey 0.1–0.3 m). Only the visible side
  gets a coped white face; the remaining cut ends are plain estimated floor ends.
- IMG_2341 shows the north patio's own white wall and hedge from close by: the same two feathery trees,
  bougainvillea and patio chairs stand behind that wall in IMG_2505 and IMG_2679. Its camera pin is ±47 m, so until
  26 December 2026 it was built a second time as a "short curved hedge patio" near (-123, 80). IMG_2193 and IMG_2194
  show lawn there. The copy is marked `retired`: its record stays, and nothing draws it.

North patio position follows the aerial gap between the unchanged north-row
registry front and the middle-pool deck. The southwest bed stood in the triangular
planted area south of Calle Eva until 25 December 2026, on the wrong side of the lane
and at pool level; the photos put it above the steps, on the other side. The photographed
kerb is kept off the protected tiled paths. The existing west planter, gateways,
terrain, registry buildings and pool footprint remain separate. No hidden
enclosing walls, doors, stairs or access permissions are inferred. All private
fragments are nonwalkable and their closed faces use the same collision outlines
as the blueprint. Plain cut ends close bounded floor fragments at soil/floor
height; they are explicitly dashed on the blueprint and do not claim photographed
boundary walls. Planting is Details only.

The source photos were inspected at their full public resolution, alongside the
private middle-pool contact sheet and Apple Maps southern-half screenshot and
the georeferenced Esri `ground.jpg` (bounds in `ground.json`). Exact curve,
heights, extent and placement remain estimates; source citations and movement
checks do not establish a survey. Original images and map imagery are not copied
into the review artifacts.

Independent review checked the full-size source photos, private contact sheets,
the georeferenced aerial and paired renders in `docs/reviews/issue-55/`. It
accepted these bounded fragments, including the central opening (then recorded as grass; its floor is stone) and
separate floor/wall heights. Placement and hidden extents remain estimates.

## Ground under these beds (25 December 2026)

The laser survey reads raised beds and patios as ground. The terrain generator used to hold the
ground under every raised terrace near a pool at deck level, so its rise was not counted twice. At
the middle pool that dug a pit up to 0.7 m deep beside the south-west steps and a 0.3 m trough at
the north patios. A terrace marked `"ground": "survey"` in `data/raised_terraces.json` keeps the
surveyed ground, and its floor stands just over it. Rebuild only this area with
`python3 scripts/lidar_check.py grid --box -146 70 -112 114`; a full rebuild also moves other areas.

`middle-pool-sw-hedge-bed` is the low white wall and tall hedge along the south-east side of the
ramp (IMG_2333, 2711, 2712). The west planter has one level top about 0.6 m over the path, its rounded north end included
(0.54-0.62 m through the solved cameras of IMG_2245 and IMG_2711, both loose).

Each flight in `data/terrain.json` also shapes the ground beside it. Both flights here pulled it down
up to 5 m to each side, 0.4-0.5 m under the survey beside the oleander bed. A flight's own
`"ground": {"halfWidth", "blend"}` now limits that to the steps and ramp. The north-west steps start
at the pool path, not 1.65 m behind it, and `middle-pool-nw-hedge-bed` is the white wall and hedge
from them to the pergola gate (IMG_2332, 2331, 2713).

**North-west corner (25 December 2026).** The gate, the door wall beside it, the path, both hedge walls, the
steps and the planter's north end were moved together. The gate stood about 3 m too near the pool and the steps
about 1.5 m too far from it. Evidence: the forked paths and triangular lawn on the aerial, shifted (1.1, -1.1) m so
its water lies on the registry pool; a joint camera fit of IMG_2331 and IMG_2714 on the pool deck edge; the raw 1 m
laser survey, which falls smoothly from 0.69 m at the gate to 0.11 m by the planter on the new line. Good to about
0.7 m, so this is not a measured placement. A photo from just outside the gate looking in would tighten it.
The north hedge now runs from the gate to the wall, and from about a metre past the wall to the east gate. IMG_2194
and IMG_2193 show an opening in between, in front of a house door; a short stone spur runs into it from the path, with
lawn beyond
(`data/ground_plan_middle_pool.json`, with the triangular lawn and the stone path). The hedge bed ends flush against the steps (IMG_2331).
Open: faint dark hatching shows close up on the path at the foot of the steps (nothing overlaps there; cause not found).

The paths and step treads are irregular stone (`data/stone_paths.json`): stretches of `elena-south` and
`eva` between the gates; the lanes outside the gates keep their terracotta.

Paths around this pool are drawn at their surveyed level, about level with the pool deck (IMG_2713,
IMG_2332), since `data/lane_levels.json` lowers the lane paving by 0.21 m here and blends it back over
2.2 m at the gates. Elsewhere lanes are still drawn 0.27 m over the ground (`src/boundaries.ts`), with
kerbs, walls and gates set to that height: `paths-drawn-above-ground` stays open for the other areas.

Still open: the drawn ground is up to about 0.3 m under the survey within 1-2 m of these walls, where
a 2 m grid smooths the drop, and 0.4 m on the south-west ramp, which fits the 1.4 m position question
(`middle-pool-sw-steps-position`). IMG_2714 shows the north patio wall tapering out toward the gate;
the model stops it square.

## North garden (26 December 2026)

Behind the hedges the photos show open lawn, level with terracotta patios against the house fronts (IMG_2505, 2679,
2194, 2341). The aerial shows the paving as one pale strip about 2.5-3 m deep along the whole front. Both are now in
`data/ground_plan_middle_pool.json`, in place of a generated strip of stone. The north bed behind the white wall is
cut to the strip of soil under its hedge. Extents are good to about 0.5 m, so all of it is `estimated`.
Not built yet: the tall hedges between neighbours, the two feathery trees, the patio furniture, and the west, east
and south fronts. The aerial in `docs/reviews/middle-pool-north-garden/` is Esri World Imagery, shifted (1.1, -1.1) m;
its cyan and yellow lines are the model before this change.

The first review found that this change had let generated walls, bushes and an arched gate back onto the lawn in Details:
the old wide platform had been hiding them. `clearGenerated` on `middle-pool-north-garden` now switches them off, because
IMG_2505 and IMG_2679 show open lawn there. The 2D map now draws ground surfaces in the same order as the 3D model.

Still uncertain: whether the soil strip stands above the lawn behind it (`middle-pool-north-bed-back-step`); IMG_2341 shows
greyish paving at the western door and IMG_2714 pale paving through the hedge, where the model has terracotta; and a thin
tiled strip remains along the corner house near (-121, 76).
