# The raised patio beside the Elena gateway, north pool side

Dave's note `2026-12-23T12-22-14Z_elena-north_9v5v`, looking south from (-160.0, 23.6): "this needs to be an enclosed patio
space, where the windows are needs large double doors from the ground." The model before: `note-before.png`.

House: `6265201UF1366N_part3`, the pool-facing front from about (-169.4, 34.2) to (-161.6, 29.3), west of the gateway
`elena-north-gateway`. Distances "along" run west from the house corner beside the gateway.

Builder's notes. No review has been recorded here.

## What the photos show

| Photo | Shows |
|---|---|
| IMG_3170 | Right of the iron gateway: a curved, low white planter wall with a tall clipped hedge; three shallow stone-topped, white-faced steps up to a raised crazy-paved patio; a short low white wall on the other side of the steps, then more hedge; the wide arched, glazed doors of the bay **beside the gateway**, with a climber to their left |
| IMG_3169 | The hedge runs on west along a low white wall, with crazy paving at its foot; the **second** bay's wide arched double door with louvred shutters under a curved moulding, a white lantern each side, and paired arched windows above; a folded parasol |
| IMG_3167 | The whole front from across the pool: one arched window over the first door, the pair over the second, no balcony on either bay; a second stepped opening in the hedge |
| IMG_2207 | From the roof: hedge, patio, table, chiminea, parasol and the second opening |
| IMG_3168 | **Not this front.** An earlier version of this page said it was. It looks east at a similar terrace on another side of the pool, and is not used |

## Built

| Piece | Where |
|---|---|
| Raised crazy-paved patio, low white wall, three steps, hedge | `data/raised_terraces.json` `north-pool-gateway-patio` |
| Curved white planter and hedge between gateway and steps | `data/raised_terraces.json` `north-pool-gateway-planter` |
| Crazy paving up to the gate, and along the wall's foot | `data/ground_plan_north_pool.json` `elena-gateway-approach-paving`, `north-pool-patio-front-paving` |
| Two arched double doors on the patio floor, with lanterns, and a moulding over the second | `data/north_pool_frontages.json` `gateway-patio-door-east`, `gateway-patio-door-west` |
| First-floor arched windows: one, then a pair | `data/facade_kit.json`, edges 25 and 24 |
| Climber by the first door | `data/north_pool_frontages.json` `gateway-patio-climber` |

The two hedges and the doors show in Layout, the hedges as plain blocks, because they enclose the space.

Moved: the lawn's south edge about 0.5 m out, the parasol, chiminea and table onto the patio, and the bollard east of the path.
Switched off, with their reasons in the data: the generated wooden balcony on the first bay (`plain_fronts.json`
`elena-gateway-bay`), the "no openings" box over the second bay, and a generated low wall and gate on the open lawn east of the path.

## Estimated

IMG_3169 and IMG_3170 were fitted by hand; neither camera is solved. The fits miss by about 7 px (IMG_3169) and 5 to 45 px (IMG_3170).

| Estimate | Likely error |
|---|---|
| Wall line, about 6.1 m out from the house | 0.3 to 0.5 m |
| Steps and planter outline | 0.5 m |
| Patio floor, 0.45 m above the path in three risers of 0.15 m | 0.1 m |
| Step opening 1.14 m wide | The photo reads 0.7 to 1.0 m; 1.14 m is the least the terrace check allows |
| Doors, along the front (centres 2.2 and 6.45 m) | 0.3 m |
| Second opening's steps: two stone treads 0.3 m deep, then the floor's edge | The count could be one more; depth 0.1 m, by eye |
| Step up to the first doors, 0.15 m | 0.05 m, by eye |
| Doors, 1.9 m (first) and 2.05 m high | 0.2 m, by eye; the first door's foot is partly visible in IMG_3170, the second's is hidden |
| First-floor windows | 0.2 to 0.3 m along; height is the facade kit's |
| Hedge height and depth | 0.2 m, by eye |

## Second round

After an independent look at the first build: the second opening got its stone steps; the old lawn hedge now ends clear of the white
wall; a generated curved wall behind the hedge (none in IMG_2208) was switched off; the planter and long wall are drawn as one
smooth plastered curve, the planter turning in beside the steps and a rounded pier west of them (IMG_3170); the gate path was
lowered to the level of the paving beside it (`data/lane_levels.json` `elena-gateway-approach`), so the two read as one surface;
the table is the long one in IMG_2207; the first doors stand on a white step with a dark red tread (IMG_3170).

Afterlight has no raised patio yet, so it leaves out the paving at the patio's foot (`src/pilot/scene/poolPlan.ts`).
`compare-afterlight.jpg` shows that front in Afterlight: before this work, after the first round, and now. `compare-west.jpg` shows the second opening and west end.

## Third round

The second round's smooth planter put the patio's last edge exactly along the side of the steps, so the floor's outline ran out to
the corner and straight back, and the floor was drawn over the steps. `floorRing` in `src/raised-terraces.ts` now drops such
a spike, and `scripts/test_layout_browser.cjs` fails if a terrace floor covers its steps.
The planter's soil sat 3.4 cm below the patio floor and showed the old ground between them; it is now level with the floor, and
its wall's top has not moved. `compare-steps.jpg`: second round, then now.

## Ground under the patio

The laser survey reads the raised patio as ground (1.1 to 1.3 m) and the path in front at 0.72 to 0.77 m, and the 2 m grid
smears that step across the foot of the steps. `data/terrain.json` was rebuilt under the patio only, by
`scripts/lidar_check.py grid --box -171 17 -161 33`: the ground there is now path level (0.74 to 0.82 m; the tool takes the
north pool deck's 0.82 m), and the patio stands on it. At the foot the paving runs within 5 cm of level over 1.2 m. The box stops short of
Calle Elena behind the gateway. West of the patio the garden stays near the survey's 1.2 m, about the patio's own level, except
for a shallow dip along its edge: about (-171.1, 32.4) the ground went from 1.21 to 1.09 m, which no photo supports.
A full rebuild of the grid would not keep those two limits.

## Left out, or not settled

- The patio's west end, in front of the wooden-balcony bay, is open. IMG_2208 shows the hedge going on to the gap path, but
  no photo shows how the paving and low wall end there (photo request `north-pool-gateway-patio-west`).
- The doors are drawn on the wall's face. The photos show them set deep into it; the wall is not cut.
- The wooden-balcony bay's balcony, arched openings and second parasol.
- The moulded band and window hood on the first bay, and the planted bed round the yucca.
- The gateway: the photos show green iron gates, and the fits put the opening about 1 to 1.5 m west of the modelled one. It was not moved.
- The yucca stands in front of IMG_3170's starting camera in the model, and hides the steps from there with details on.

## Pictures

`compare-IMG_3170.jpg` and `compare-IMG_3169.jpg`: photo, before, after in Layout, after with details, from the hand-fitted
cameras. `compare-note.jpg`: from beside Dave's note. `compare-over.jpg`: from above the pool side.
