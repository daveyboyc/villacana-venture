# Calle Eva east · first return at 58

The first incomplete frontage back from the Middle Pool gate on the east arm is the long planted flank and the corner at Teodoro. [Plan and evidence](../../../data/eva_east_fronts.json) · [draft eye level](https://daveyboyc.github.io/villacana-venture/pr-821/afterlight?cam=E2A&pose=-96.146,72.032,227,-4&t=midday&q=performance).

## Phone comparisons

390 × 844, midday, performance, no HUD. Same player positions on main faa99a61 and the candidate, checked walkable before capture. Distances are local to [E2](../../../src/pilot/areas/E2/views.ts).

| Look | Main | Candidate | What to inspect |
|---|---|---|---|
| E2 toward the lane | [before](e2-before.jpg) | [after](e2-after.jpg) | Planting against the flank at right, then Teodoro. The next generated row still shows beyond it. |
| E2A toward the pool | [before](e2a-before.jpg) | [after](e2a-after.jpg) | False doors behind the hedge, lawn return and the horizon through the gate. |
| 5 m, yaw 227°, pitch −4° | [before](door-before.jpg) | [after](door-after.jpg) | House 58, upper shutter pair and rail, projecting bay and entrance behind the hedge. |
| −9 m, yaw 245°, pitch −8° | [before](gate-before.jpg) | [after](gate-after.jpg) | The opening, hedge and sightline beyond. |

Extra checks of the [high opening](arch-after.jpg) from −10 m, yaw 201°, pitch 39°, and the [entrance](return-after.jpg) from 3 m, yaw 211°, pitch 6°. The number, shutter and opening can be read separately. The hedge still partly masks the gate signs. The pool surface is mostly screened from this side.

## Photo inventory

1. [IMG_2336](../../../public/photos-ref/IMG_2336.jpg) looking away from the gate and [IMG_2504](../../../public/photos-ref/IMG_2504.jpg) back toward it. The low bed follows a planted white flank. No evidence for regularly repeated ground-floor doors here. The opposite lawn has a clipped transverse hedge, a path and timber entrances.
2. [IMG_2677](../../../public/photos-ref/IMG_2677.jpg) shows a small curved opening high on the flank, folded ironwork and the far white block above the gate. The hedge hides the bottom of the wall. The private garden extent is uncertain.
3. [IMG_2788](../../../public/photos-ref/IMG_2788.jpg) shows the number tile, a timber gate under a shaped cap, a narrower entrance behind, a projecting two-storey bay and a shallow iron rail. [IMG_2785](../../../public/photos-ref/IMG_2785.jpg) checks the order from farther up the path. Retain the stepped outline of 6264501UF1366S_part2. Suppress generated dressing on edges 10–15 only.
4. [IMG_2340](../../../public/photos-ref/IMG_2340.jpg) from the pool threshold. Through the gate there is paving, clipped planting, water, broad leaves and houses. The scene previously ended in grass and sky. In E2 the existing 6265801UF1366N_part5 shell and its pool-facing windows give the view depth. This is a partial backdrop. The pool scene still owns the courtyard and the transition stays in place. The E2 view uses the single folded leaf seen in MP2 and the sign artwork and offsets from middle_pool.json.

## Limits for review

Use the repository photos at their largest available size. These comparisons use sightlines and the existing contours, without a solved two-camera measurement. The new opening offsets, short returns, hedge, gate detailing, planting and backdrop are estimates. Sills, grille and shutter depth are applied to opaque shells. No shell cuts, surveyed heights, changed routes, new access through private doors or claim about hidden interiors. Existing E2 paving, grade and boundary controls remain authoritative. Confirm the two estimates independently before merge.

## Builder checks

During comparison the second iron leaf projected into the pool approach. The full grid caught a lost strip and an isolated cell behind the pier even though the named walk still worked. Kept one leaf as in the pool model. The garden gates have separate posts and seated lintels. The cap is solid to the header, with no strip of sky below it. Window components carry their registry parent. Lawn walls, hedge cores and folded ironwork contribute their own solid triangles.

The local Eva-only object comparison reported zero new faults after the panel adjustment. Use the PR's full Afterlight comparison for cross-region reachability. Production build and Eva planter geometry were checked locally. The standalone planter script needs a canvas in Node for the lanterns, so the geometry-only run used an uncommitted canvas stub. The pictures use Chromium with real materials. No placement signatures included.
