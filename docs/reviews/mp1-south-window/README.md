# Middle pool south window

[Open the path in Afterlight](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP1&t=midday&pose=-123.5,96.2,149,19&q=performance) and look at the upper window above the double door, immediately right of the balcony.

[PR #534](https://github.com/daveyboyc/villacana-venture/pull/534) fixes a triangle of plaster across the glazing on `middle-pool-south-west-fronts`, at 6.95 m along the front. The [December 2020 photograph](../../../reference/photos/02-pool-from-upper-floor-2020-12.png) shows two glazed leaves with a shallow arch, shutters at the sides and two lanterns flanking the door below. The photo was taken upstairs across the pool. The comparisons below use eye height.

![South row from the upper floor, December 2020](south-row.jpg)

| Camera | Main at `fef2389` | Candidate at `e3d4728` |
|---|---|---|
| Path | ![Plaster covers the left side](before-path.jpg) | ![Clear glazing above the door](after-path.jpg) |
| Close inspection | ![Diagonal through the opening](before-near.jpg) | ![Continuous arched opening](after-near.jpg) |
| From the right | ![Right approach before](before-right.jpg) | ![Right approach after](after-right.jpg) |

The path pose is walkable. The close and right views are diagnostic cameras outside the walkable route. Their poses in east, south, heading and pitch are (−120.2, 99.26, 149, 43) and (−123, 100, 111, 28). A tree obscured the left approach. Both sets use the same 1120 × 720 performance render at midday. Each pair uses identical crops to exclude the missing sky in direct captures.

## What failed

The mapped balcony cut splits this front into two faces. Each received the full opening list, including holes outside its own wall. Triangulation left plaster over the glass. The two faces also drew the same fittings twice.

Each current opening fits wholly within one face. Its outline and recess now use that face alone. The bay, balcony and lights are drawn once each. The four unsplit front plans produced identical geometry buffers and lamp entries before and after. If a future seam crosses an opening, both faces will need a cut at that edge.

Run `node scripts/test_mp1_front.mjs` after `npm ci`. On main a ray at 7.27 m along the wall and 4.85 m high hit plaster inside the window. The test checks glazing on both sides, solid plaster outside the opening and one lantern per planned position.

## Limits

The existing [front plan](../../../src/pilot/areas/MP1/frontPlan.ts) retains the photographed arrangement. The single view leaves reveal depth and shutter angles estimated. The glass remains darker than in the photograph, and the pointed white trim below the sill is missing. No opening dimensions, model coordinates, levels, shared feature records or placement approvals changed.

## Independent review

The verifier approved the opening and fittings on `e3d4728` in round one. Their own rays found all 17 openings clear across the five fronts, six lamps in total, and solid wall 1 cm either side of the split at four heights. They checked both face orientations, the public pose, both approaches and a low view. The east-side tree obscures much of the window. This confirms the rendering correction only. It does not certify placement or the area's overall finish.

![Independent eye-level view in the running walkthrough](verifier.jpg)
