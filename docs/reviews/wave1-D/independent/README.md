# Independent Juan Gris review, #733 and #734

Reviewed 537937633ea8750c0d20e78c0b36dcc27910142b in a detached worktree. This is a review of the four inherited pergolas and their immediate supports. It does not certify Calle de Juan Gris as an accessible street or as complete at Elena quality.

## Originals

Inspected 1200 × 1600 originals under public/photos-ref. The source cameras are unsolved. They support orientation and sequence but cannot establish exact depth, beam counts under foliage, heights, or hidden support details.

* IMG_3135 and 3136 show dark rafters resting on the white boundary and a bearer across the lane, with a narrow terracotta strip.
* IMG_3146 and 3147 show a longer, close-spaced run, camera on its leading edge, vine trunks and white planters.
* IMG_3149 and 3152 show the raised grille sill with planting, a shorter overhead group and another group beyond.
* IMG_3153 and 3155 show a much lower tiled sill, pink growth and a bright opening beyond a final shaded run.

The six Elena controls IMG_2520, 2537, 2459, 2800, 2286 and 2974 show the standard for tile borders, mats, ramp and stair profiles, drainage, signed walls, ironwork and planting.

## Source and support

Ran base.mjs under Vite in Node with a texture-loading stub. The previous 77d20fee Base Loira wrapper and current wrapper both emitted 85 meshes. Their digests match for all vertex attributes, indices, transforms, names, material colours and roughness, shadow flags and collision rings. See base.log. The earlier Base Layout and Details views for #731 provide the matching camera controls.

Ran check.mjs against the complete X3 builder, including the authored east wall. See check.log for five downward samples across each post and along each wall cap at −48%, −25%, centre, +25% and +48% of the full length. The eight post centres are within 2.3 mm of terrain. Each cap centre seats between 33.7 mm and 84.0 mm into masonry. The west cap's eastern end diverges from the sloping top by 45.1 mm at the last probe. This inherited discrepancy would be missed by a centre-only test.

Rechecked 9bde9a55746c01f95fb0e3844068aea214778229. The inset plaster bed leaves 1.5 mm overlap at the last cap probe. Fifty-one rays along the bed centreline excluding the bed itself show at least 14.1 mm of intersection with the underlying wall. See bed.mjs, bed.log and unit.log. This support repair passes without moving any inherited part or touching Base.

## Browser inspection on the repaired revision

Playwright with Chromium and software WebGL, local Vite, performance tier. See on.json and off.json for the exact SHA, URL switch state, camera lens, position, heading, pitch, light, walkability, support rays and visible part IDs. The 768 × 432 viewport used a 512 × 288 canvas. WebGL preserveDrawingBuffer was enabled for capture. The six Elena controls and X3A / X3C use their named coordinates with fixed 62° FOV. Their details remain in place, including the portal ramp and steps, door surrounds, arch, palms, lamp, hedge, pool approach and north barrier.

East, middle, grille and west repeat the Base reference X/Z and heading at local paving plus 1.62 m, pitch +9°. The Base viewer reports a different eye datum. Look for the same overhead sequence and location, not a pixel match. The reverse, 0.78 m low view and west-seat close-up check the other approach, the beam underside and repaired join. These inspection poses were teleported off route with no edits to movement or access. Midday and golden show all four structures with their supports. The middle camera fixture, planting and richer lane context visible in Base Details have not been inherited by this feature family. A thin seam at the western plaster bed remains visible at close range. The west group is clearer in Afterlight than from the partly obstructed Base Details camera. This is structural coverage with estimated placement, below Elena finish.

The publicly walkable view at `afterlight?cam=X3C&pose=-115.75,-62,245.84,3&t=midday&q=performance` shows the eastern rafters down the lane above the hedge, left of the Calle de Juan Gris sign. See on-mouth-midday.jpg. The farther groups require inspection cameras.

## Rollback and movement

At ten matching midday poses I compared the default scene and `inheritance=off` using a fresh browser page for each setting. Position, heading, pitch, FOV, tier and walkability all match. The switch removes all 38 unique inherited part IDs and the added support strip while preserving the authored Picasso frontage and barrier. No page or HTTP errors. Sampling the same 35,532 points on a half-metre grid (−230 ≤ x < −104, −70 ≤ z ≤ 0) yielded identical hashes for the 990 walkable locations in each scene. The browser rays at the three wall stations per cap and the eight foot centres were all outside the walkable area. Midday and golden on the default scene show the western plaster seat intact.

Desktop W/S from the north at x −107.8, z −66 reached the closed barrier at z −62.951 and returned to −65.808 without resetting. All frames remained walkable on the same side of the barrier. See on.json.

Chromium touch emulation at 390 × 754 with the visible thumbstick and 78° FOV, x −107.7, z −60.4, approached from the south, stopped at −62.331, and returned to −60.244 without a reset or page error. See after-touch-south.json and the start, out and back images. Physical phone behaviour remains untested.

## Decision

PASS for the scoped inheritance on 9bde9a55 after the bedding repair. Preserve the unsolved, estimated status, keep the lane closed and track its missing frontage detail separately. Keep the end probes in the regression suite. The centre test alone accepted the earlier unsupported end.
