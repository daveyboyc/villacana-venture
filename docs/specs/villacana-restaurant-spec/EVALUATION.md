# Evaluation — restaurant greybox

Gate: layout review. Results below are what was run for this branch. They are not placement approval.

## Fitted result

The marked floors still fill the pool front. The public rooms are the concept-board plans scaled uniformly inside those floors. Terracotta is the public room. Grey is back-of-house.

- 90 Miles public room: 13.80 m by 9.20 m, the 12 × 8 plan at scale 1.15, bar 9.20 m along the far wall, stage 3.45 m by 2.88 m on the left, windows on the right. The marked floor is 235 m², about 23.4 m by 14.0 m on its own axes, not the length of the pool front. The door is on the terrace front. The solid mass part7 occupies the middle of that front, and the door does not open into it.
- Enrique’s public room: 14.45 m by 6.80 m, the 17 × 8 plan at scale 0.85, bar room 10.20 m, dining room 4.25 m on the right, bar 6.38 m on the back wall. A larger 17:8 rectangle does not fit the bent floor. The marked floor is 228 m², about 22.6 m by 16.8 m on its own axes. The door passes through the glazed wing.
- The two floors meet on a 0.35 m shared wall. Shell edges are inset by a strip along that edge, so the exterior wall remains and the shared wall is not cut away. Inland depth is capped at 12 m straight in from the front. Exact metres are inferred. Bar, back bar, table and stool footprints sit inside the floor, and the floor rings do not cross themselves.
- 90 Miles stage is 0.20 m high. The piano socket is 0.2 m up in both world and local height.
- 90 Miles is entered from the terrace door only.
- Hosts: part5 mass, part6 wing, part4 terrace roof.

## Checks run on this branch

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass, including the final note edit. |
| `npm run build` | Pass. Prebuild reported 687 references, 0 problems, then `tsc` and the Vite build. |
| `node scripts/test_restaurant_interiors.cjs` | Pass. Unique anchors, rooms inside the shell, each floor overlaps the carved shell solid by under 0.05 m², exterior wall kept beside the rooms, shared-wall gap between 0.25 m and 0.50 m, floor edges inside the shell and not self-crossing, door ≥ 1.2 m and not opening into part7, the glazed-wing door itself is open, route from the door to the bar with part7 in the collision, floors overlap the terrace by under 0.05 m² and do not overlap each other. Each bar, back bar, table and stool footprint overlaps the outside of the floor by under 0.01 m². The bar faces the terrace door. The stage footprint does not meet the bar. The piano socket is at the stage height. The partition sits on the dining edge. Walk height matches the host floor datum, and the stage adds 0.2 m. The middle-pool floor hole stays gated. |
| `python3 scripts/check_restaurant_contract.py` | Pass. 36 anchors, version 0.2.0, confidence stays inferred. |
| `python3 scripts/test_restaurant_assets.py` | Pass on the working tree. 11 props fit the sockets they claim. Those files ship on the assets branch, not in the greybox scene. |
| `python3 scripts/test_model_loop.py` | Pass (13). |
| `python3 scripts/test_reference_index.py` | Pass (17). |
| `python3 scripts/test_placement_verification.py` | Pass (31). |
| `python3 scripts/test_photo_assignment.py` | Pass (12). |
| `python3 scripts/test_path_network_inventory.py` | Pass (9). |
| `python3 scripts/test_drive_intake.py` | Pass (5). |
| `python3 scripts/build_reference_packs.py --check` and `test_reference_packs.py` | Pass (10). |
| `python3 scripts/test_path_network.py` | Fail, and it fails the same way on `origin/main`: `path-coverage:north-lanes` `sourceCount` is 46 in the committed file and the test still expects 2. This greybox did not change that count. |
| `python3 scripts/check_placement_changes.py --base origin/main` | Fail, 226 features. Editing `src/restaurant-interiors.ts` changes the model digest of every feature that lists that file as an input. No placement packet was invented. The interiors are inferred and are not a measured approval. |
| `node scripts/test_layout_browser.cjs` | Fail at the South Dalí approach: rise 0.16 m, survey band 0.05–0.12 m. The test's ground function does not call the restaurant walk offset, and that approach is not on this shell. The same suite already fails on `main` at this approach. |

`public/patio-walls.json` is rewritten by `build_patio_walls.py` with area tags that are empty in the committed file. That happens from a clean tree too, so it is not part of this change and was restored.

## Extent screenshots (2026-12-08)

Same Inspect camera for before and after: `inspect=-24,68,48,68,90`, `pool=main`, `details=0`, `restaurantPlan=1`. Phone is 390×844 with the phone header. Desktop is 1400×900. Before is the proportional layout. After adds Enrique's back door, the one window line, and the canopy. The canopy view is `inspect=-28,76,32,46,15`.

- `docs/reviews/restaurant-interiors/extents-before-phone.png`
- `docs/reviews/restaurant-interiors/extents-before-desktop.png`
- `docs/reviews/restaurant-interiors/extents-after-phone.png`
- `docs/reviews/restaurant-interiors/extents-after-desktop.png`
- `docs/reviews/restaurant-interiors/balcony-canopy-desktop.png` (the window line and the canopy, from the terrace side)
- `docs/reviews/restaurant-interiors/owner-marked-extents.png` (the marked screenshot)
- `docs/reviews/restaurant-interiors/owner-aerial-canopy.png` (Imagery © Google)

## Screenshots

Inspect, `pool=main`, embedded. Phone is 390×844. Desktop is 1400×900. Plan views hide the two restaurant roofs so the rooms can be seen, and draw the room outlines. A pitch of 88° looks straight up (the camera sits on the vertical), so the plan shots use 70–72°.

- `docs/reviews/restaurant-interiors/exterior-pool-desktop.png`
- `docs/reviews/restaurant-interiors/exterior-pool-phone.png`
- `docs/reviews/restaurant-interiors/topdown-plan-desktop.png`
- `docs/reviews/restaurant-interiors/topdown-plan-phone.png`
- `docs/reviews/restaurant-interiors/miles-plan-desktop.png`
- `docs/reviews/restaurant-interiors/miles-plan-phone.png`
- `docs/reviews/restaurant-interiors/enrique-plan-desktop.png`
- `docs/reviews/restaurant-interiors/enrique-plan-phone.png`
- `docs/reviews/restaurant-interiors/miles-entrance-desktop.png`
- `docs/reviews/restaurant-interiors/miles-entrance-phone.png`
- `docs/reviews/restaurant-interiors/miles-entrance-details-desktop.png`
- `docs/reviews/restaurant-interiors/miles-piano-desktop.png`
- `docs/reviews/restaurant-interiors/miles-piano-phone.png`
- `docs/reviews/restaurant-interiors/enrique-bar-desktop.png`
- `docs/reviews/restaurant-interiors/enrique-bar-phone.png`
- `docs/reviews/restaurant-interiors/enrique-bar-details-desktop.png`
- `docs/reviews/restaurant-interiors/enrique-terrace-desktop.png`
- `docs/reviews/restaurant-interiors/enrique-terrace-phone.png`
- `docs/reviews/restaurant-interiors/terrace-reentry-desktop.png`
- `docs/reviews/restaurant-interiors/terrace-reentry-phone.png`

Annotated plan, independent of the camera: `docs/reviews/restaurant-interiors/floorplan.svg`.

In the app: `slice.html?pool=main&details=0&restaurantPlan=1&inspect=<x>,<z>,<distance>,<pitchDeg>,<bearingDeg>`. Show-details frames are taken once the interior proxies are in the scene. The resort-wide detail queue keeps loading after that, so those frames are the restaurants, not a finished load of every plant on the site.

## Still assumptions

- Which existing room is 90 Miles and which is Enrique’s, beyond the signs on the outside.
- Every interior length, including the ones that now fit the shell.
- Dining on the right, the column, the stage and the piano.
- That the part4 roof is the terrace people walk out onto at these doors. The level disagreement with the road is untouched.
- No solved camera looks into either room.
