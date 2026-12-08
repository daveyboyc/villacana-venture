# Change log — restaurant interiors

## 2026-12-08 — the balcony line, the covering, and Enrique's door

David looked at the live plan and said the layout was clearly wrong. Compared with his aerial and the three 90 Miles spheres:

- The balcony glass followed two registry returns (shell edges 21 and 24) that head about 70° off the rest of the front, so the window line zigzagged. Those returns are no longer glazed. The remaining glass is one run along the curved front, from Enrique's to 90 Miles. The public rooms are still 13.80 × 9.20 m and 14.45 × 6.80 m.
- The canopy was a union of overlapping slabs, and the corners grew triangular spikes. It is now one covering, 2.8 m deep, on the same edges as the glass, with a short overlap only where two kept edges meet. It still covers the walkway. It is not a floor.
- Grey boxes along the terrace edges facing the doors stood in that walkway as disconnected walls. They are not drawn. The walkway under the canopy is open, as the aerial shows it.
- The car-park door drawn at about (−43.6, 85.1) opens west, toward the next roof. The aerial puts the car park on Calle Pintor Picasso, beside 90 Miles. Enrique's half of this shell has no exterior face on that side, so the door is removed. The only street entrance stays the 90 Miles garden door.

## 2026-12-08 — entrance hall and the three photo spheres

The hallway sphere (36.4544757, −5.0501225, heading 336.9°) is the entrance sequence: glass garden door, slate hall, two saloon toilet doors on one wall, then an arch into the dining room. The greybox follows that order on the leftover floor. The public rooms stay 13.80 × 9.20 m and 14.45 × 6.80 m. The door is on shell edge 19 under the parapet sign. That station, the hall length, and the 1.6 m arch are inferred. The three Google Maps links, with lat, lng and heading, are in `photo-spheres.md`, and the same three pins are on the photo map. Each pin opens its Google Maps link. None of the stated cameras falls inside the shell.

## 2026-12-08 — 90 Miles photo sphere

David's Google Maps photo sphere from inside 90 Miles is saved at `docs/specs/villacana-restaurant-spec/references/90-miles-360.jpg` (Imagery © Google; the file also carries a Guru360 watermark). Stated position 36.4544888, −5.050191, view heading about 325°. That pin projects to about (−17.1, 79.2), on the terrace side of the room, about 9 m outside the front wall. It is not a solved camera. The greybox was not moved. The evidence register records what the frame shows and what stays inferred.

## 2026-12-08 — car-park door, one window line, balcony canopy

David's aerial (Imagery © Google, saved at `docs/reviews/restaurant-interiors/owner-aerial-canopy.png`): Bistro Enrique's on the left, 90 Miles on the right, the pool below. Three corrections. The public rooms are unchanged: 90 Miles 13.80 × 9.20 m, Enrique's 14.45 × 6.80 m, leftover still grey back-of-house.

- Enrique's has a 1.4 m entrance on the back wall, the exterior face toward the car park (about −43.6, 85.1). 90 Miles' existing entrance is left where it is. The terrace doors are unchanged.
- The balcony windows are one run along the curved pool front, shell edges 19–27, from Enrique's to 90 Miles. The old bars, one on 90 Miles' right wall and one on Enrique's near wall, are gone. Glazing on the part6 and part7 faces that step off that curve is not drawn.
- The grey band outside that line is a canopy, 2.8 m deep and 0.14 m thick, at 2.85 m. It covers the balcony walkway. It is not a floor and it is not added to the walk. The open terrace beyond it is still the part4 roof.

## 2026-12-06 — proportional rooms inside the marked extents

David's review of the grown rooms: the floors filled the block, and the interior layout was stretched out of the approved plan. Each public room is again the concept-board plan, scaled uniformly, with the leftover floor drawn as back-of-house.

- 90 Miles public room: the 12 × 8 m plan at scale 1.15, so 13.80 × 9.20 m. Bar 9.20 m along the far wall (two thirds of that wall). Stage 3.45 × 2.88 m, 0.20 m high, on the left. Windows and the balcony sill on the right. Column just left of centre. Five tables in the middle. Entrance on the near side, onto the terrace. The marked floor is still 235 m², about 23.4 × 14.0 m on the room axes. The rest is back-of-house.
- Enrique's public room: the 17 × 8 m plan (12 m bar room and 5 m dining room) at scale 0.85, so 14.45 × 6.80 m. A larger copy of that 17:8 plan does not sit inside the bent floor. Bar room 10.20 m on the left, bar 6.38 m and the back bar on its back wall, eight stools. Dining room 4.25 m on the right. Glazed front and the entrance on the near side, onto the terrace, through the glazed wing. The marked floor is still 228 m², about 22.6 × 16.8 m on the room axes. The rest is back-of-house.
- Where the pool front kinks, a short threshold joins the terrace door to the near wall. It does not move the bar, the stage, or the tables. 90 Miles stays at the edge-19 end. The terrace roof is unchanged.
- Plan sizes live in `data/restaurant_interiors.json` (`venues.*.plan`). Vertical sizes stay the spec: ceiling 2.7 m, bar 1.1 m, stage 0.2 m.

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
