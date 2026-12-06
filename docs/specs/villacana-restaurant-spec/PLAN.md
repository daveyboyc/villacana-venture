# Implementation plan — restaurant interiors

Status: owner marked the room extents on 2026-12-06. Exact interior metres stay inferred.

Two workstreams stay independent. A is the greybox on this branch. B is shared props on `feature/villacana-restaurant-assets`, built against `data/restaurant_anchor_contract.json` and not fitted into the scene.

## What this round builds

A. Cut two public rooms into the existing registry shell `6364501UF1366S` and make them reviewable in Inspect, Layout and Show details. The player can enter, cross, and leave with the controls that already exist. The Walk camera and controller are unchanged.

B. In parallel, and on its own branch, build the shared props and plain materials the contract names. Venue-specific bars, the piano and the pendants stay sockets until the owner accepts the layout.

## Placement

The host is the street-level mass `6364501UF1366S_part5`, beside the main pool. `part6` is the glazed wing on Enrique’s pool front. `part4` is the raised terrace roof (`poolTerraceRing`), already drawn from the pool deck up to street level. The 90 MILES sign block in `data/picasso_forecourt.json` stays as it is.

The concept-board map inset is not a source. No second shell is added. Registry footprints are not moved.

## How the greybox is fitted

The owner marked both rooms to fill the restaurant block. `extent` in `data/restaurant_interiors.json` is the fit: pool-front edges, the shared-wall fraction, and the inland depth cap. Bar lengths stay the configured targets.

| Venue | Earlier greybox | After the marked extents | How the metres were read |
| --- | --- | --- | --- |
| 90 Miles | 10.00 m × 5.00 m, bar 8.00 m | 26.64 m along the pool front × 20.32 m in its frame, 235 m², bar 8.00 m, stage 3.00 × 2.50 m | Half of the pool front up to the 0.35 m shared wall. Shell edges inset by a local strip. Door on the terrace front. |
| Enrique’s | 8.00 m bar room, 3.25 m dining, 7.20 m deep | 24.55 m along the pool front × 15.57 m in its frame, 228 m², dining 4.50 m, bar 6.50 m | The other half of the same front. Frame depth is longer than the 12 m inland cap because the front kinks. Door through the glazed wing. |

Local axes, both venues: +Z faces the bar, +X is to the right of someone facing the bar, Y is up. Both terrace doors are on the pool front. The bar is on the inland wall. Dining stays to the right when facing Enrique’s bar. That side is still a blockout.

## Playable geometry

- Walls are the existing shell with the room and a door tongue removed (the same boolean cut the Jorge arcade uses). The roof slab keeps the original footprint from 2.7 m to the 3.0 m storey.
- One floor mesh fills a hole of the same ring in the street ground sheet. Nothing is stacked on that sheet.
- The terrace walking surface is the existing part4 roof. No new terrace floor. A walk offset cancels the pool-deck drop only where that roof still reports the lowered lawn, and it leaves the Enrique steps alone.
- The stage is 0.20 m, applied as a walk offset, not a second ground mesh and not a solid.
- Bars, the back bar, the column, the dining partition and the outer terrace rails are solids. Tables, stools and the piano proxy appear only with Show details.
- Clubhouse glazing is split around the new door gaps. Sills and transoms stay.

## Asset contract

`data/restaurant_anchor_contract.json` is the frozen list of anchor ids, sizes, yaw and confidence. Props use project yaw (`0` looks north). They do not apply the survey drape; the host group already does. Venue-specific hero meshes are not in this round.

## What waits for the owner

Door positions, the dining room’s side, bar lengths, the column, the stage and the near-wall entrance (not opened: that wall is still inside the shell). After approval, B fits the venue-specific pieces onto these anchors. Until then both pull requests stay open.
