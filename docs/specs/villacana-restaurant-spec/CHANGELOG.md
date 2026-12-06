# Change log — restaurant interiors

## 2026-12-06 — owner extent mark

- David marked the live plan and said both rooms were too small. The marked screenshot is `docs/reviews/restaurant-interiors/owner-marked-extents.png`.
- 90 Miles and Enrique's now fill the pool front of the existing shell (edges 19–27) and meet on a 0.35 m shared wall at the middle of that front. The outdoor world and the terrace roof are unchanged.
- Fitted frame sizes, the floor's extent along its own axes and not a measurement of the pool front: 90 Miles 26.64 m by 20.32 m, 235 m², bar 8.00 m, stage 3.00 m by 2.50 m. Enrique's 24.55 m by 15.57 m, 228 m², bar 6.50 m, dining zone 4.50 m. The rooms meet on the 0.35 m shared wall. Each shell edge is inset by a strip of that same thickness, so the exterior wall stays and the inset does not eat the shared wall. Inland depth is capped at 12 m measured straight in from the front; the frame depths are longer because the front kinks. These metres are inferred from the registry ring. The bar, back bar, tables and stools sit fully inside the floor. 90 Miles' bar and back bar moved 0.25 m further inland: a corner check had left 0.175 m² of the back bar across a concave floor edge.
- 90 Miles' door is on the terrace front (part4). The middle of the pool front is the solid mass part7, so the door is not cut into that part. Enrique's door still passes through the glazed wing, part6.
- The extent stays in `data/restaurant_interiors.json` (`extent.frontEdges`, `extent.splitAlong`, `extent.depthCap`). Anchor contract is version 0.2.0, status `owner-extents`. Venue confidence stays inferred.
- Assumptions. On the screenshot the top-left room is Enrique's and the bottom-right room is 90 Miles. The shared wall is the midpoint of the pool front, which is where the scribble crosses the cream roof. The long line beside the red roof is the inland edge, so the rooms stop 12 m in and do not take the deep back wing. Bar lengths stay the configured targets.

## 2026-12-06 — greybox review

- The ceiling used the opposite rotation from the floor, so it sat on the mirrored side of the room. It now uses the floor's rotation and is drawn from below, so a plan view still shows the floor.
- The 90 Miles stage overlapped the counter. It is now 2.50 m deep by 1.95 m along the glass and stops short of the bar. The recalled 3 m by 2.5 m platform does not fit. Still inferred.
- The piano proxy and its socket now sit on the stage top (0.2 m), not through the platform. Local height uses that same contact, because the venue frame has no vertical offset.
- Enrique's partition used 38% of the room width. It now sits on the fitted dining edge (3.25 m).
- Table and stool proxies use the bar yaw, the same orientation as their sockets.
- Walking inside either room uses the host floor datum, so the player stands on the flat floor. Measured site height at the 90 Miles centre was about 1 m below that datum. The terrace offset and the Enrique steps are unchanged.
- Bars, partitions, columns, the stage and the rails are marked structural so the existing walk-camera ray stops on them. The walk camera and controller were not edited.
- The glazed-wing doorway check now fails if the door itself is still solid.
- A middle-pool view no longer cuts Enrique’s floor out of the ground sheet. The host is 101 m from that view’s centre and outside the 85 m building cutoff, while one corner of the fitted floor still crossed the sheet. The floor hole, the fixture collision and the walk offset now follow the same decision as the drawn host.

## 2026-12-06 — socket review

- 90 Miles table sockets were one row of 0.8 m tops 0.37 m apart. They now sit on a 0.9 m grid, so the footprints do not meet. Still placeholder.
- 90 Miles glazing, entrance and balcony yaw now runs the width axis along the glass. The bar yaw is unchanged. Enrique’s door was already along its wall.

## 2026-12-06 — layout greybox, review gate

- Added the greybox module `src/restaurant-interiors.ts` and `data/restaurant_interiors.json`.
- Cut public rooms into `6364501UF1366S_part5` and a door passage through `part6`. Roof footprints stay the registry rings.
- Wired collision, the street-sheet floor holes, the terrace walk offset and clubhouse glazing gaps. Walk controls were not edited.
- Froze `data/restaurant_anchor_contract.json` (36 anchors, version 0.1.0).
- Added the annotated plan, geometry tests and Inspect screenshots under `docs/reviews/restaurant-interiors/`.
- Recorded fitted sizes as inferred. Did not merge.

## Not in this change

- No new building shell.
- No concept-board or villacana.com image used as a texture.
- No venue-specific bar, piano or pendant mesh in the scene. Shared props are the other branch.
- No correction of the part4 level against the road.
