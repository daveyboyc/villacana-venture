# Middle Pool · south arch and double gate · #617

The gate at the pool end of Calle Silvia was an open gap in Afterlight. It now has the white curved head, two open iron
leaves, the bench planter with its tile picture, evergreens and geraniums, and the drain. Base and Afterlight read the same
record, `data/middle_pool_south_gate.json`.

| Photo and Afterlight | |
|---|---|
| ![IMG_2334](gate-IMG_2334.jpg) | ![IMG_2335](bench-IMG_2335.jpg) |
| ![IMG_2192](to-pool-IMG_2192.jpg) | ![Base](base.jpg) |

## The gate moved 3.2 m into the lane

The record had the gate at (-126.48, 103.85), good to 1 to 2 m. In IMG_2192 the square drain (0.65 m) gives the scale:
its near and far edges are 232 and 185 px wide in a 900 px frame, so the eye is 1.63 m up and the horizon at y 513.

| From the gate | Photo | Old position | New position |
|---|---:|---:|---:|
| Pool water, along the view | about 16 m (15 to 17) | 12 m | 15 m |

The phone's own position for IMG_2192 is 3 m into the lane, though only good to 5 m. With the gate at the house corners, the
kerb, hedge and drain lie along the approach, as in the photo. It also moved 0.2 m west, the most the mapped street line allows.
The lane and its window grilles have not moved; the lane now has its own `origin` in `data/middle_pool_lane_frontages.json`. Its tiles and
near right-hand bed start at the new gate instead of 3.2 m earlier.

## Estimated or left out

- Position: about 2 m along the lane, 0.3 m across it. One photo's scale, not a solved camera. A separate measurement by the reviewer gave the
  same direction, and a best fit of 3.2 m with a 0.65 m drain.
- The wall beside the right post is seen in IMG_2334. Its length and height are estimated.
- The figures on the tiles are simplified. The panel's far end is behind a cypress.
- **Left out:** the low planted border on the left beyond the gate (IMG_2334). The mapped street and the registry house leave
  about 15 cm there. The old record had it on the pool side of the gate, where IMG_2192 shows the hedge, so that
  record is marked `retired`.
- **Planter length:** IMG_2192 puts its far end about 6 to 7 m from the gate. It is built to 5 m, because the mapped Eva route crosses there.

## First review: four faults, fixed

1. Three metal ribs over the arch came from an old note in the record. No photo shows them. Removed from Base and Afterlight; a sparse
   bougainvillea stem now lies there, as in IMG_2334.
2. A see-through slit between the side wall and the west house: the wall now reaches the house.
3. The scrolls floated between the rails. The leaves now have a middle bar and a lozenge that reaches both rails.
4. The planter was about half its photographed length: 3.1 m, now 5 m, with the utility box standing in it.

## Second review, `fb32e010`: five faults

1. One owner decision could be reused for any feature. Decisions and their exact changes are now registered in the checker, with a test.
2. The owner's estimate hid the missing review of the retired left border. It is now required, so **the placement check stays red until
   a second agent records it**.
3. In Base, grass showed beside the right planter: the ground rises to 0.18 m there and the stone lay flat at 0.08 m. The stone now
   follows the ground and runs under the planter. The lane's tile rows keep the grid they had before the gate moved, in both views,
   and the joints no longer bend at the doorway.
4. In Base the stone met the lane tiles with a lip of up to 11 cm by the right post. It now rises to meet them, within 2 mm, and the
   layout test checks the visible surfaces across the opening and along the planter.
5. The gate's plants shifted the seeds of others. They now come last. Against main at half density, all 500,787 plants match except
   226 leaves of the gate hedge, which this change moves.

## Owner-approved estimate, 29 December 2026

David approved the gate at the best photo estimate, to be corrected if a photo or tape measurement shows otherwise
([decision](https://github.com/daveyboyc/villacana-venture/pull/742#issuecomment-8194740704)). **The gate stays where this PR has it, at (-124.981, 106.684).**

- **Along the lane:** IMG_2192 shows about 16 m (15 to 17) from gate to water. That is 15 m here and 12 m at the old position.
  IMG_2189 lands 0.4 m from here. Only IMG_2666 favours the old position, 3.8 m away.
- **Across the lane:** IMG_2666 and IMG_2189 both read 0.9 m further west. The gate was not moved there, because the registry
  house front leaves no room and has not been checked.

The record is `south-gate-617` under `ownerEstimates` in `data/placement_reviews.json`. It covers the 11 features below at their
present shape and nothing else. They stay unverified, their open reports stay open, and photo request `south-gate-position` stays
open until the gate is measured.

## Placement: tried and not proven, 29 December 2026

The lane photos IMG_2666 and IMG_2189 show the gate from outside, with the west house's porch. The porch corners in the registry
(`6264401UF1366S_part3`, corners 30 and 33, 3.1 m apart) give the scale. [The trial solve](lane_camera_attempt.py) lists every
pixel used. Distances are from the gate as now modelled: minus is towards the pool, plus is west.

| Camera | Gate along the lane | Gate centre across | Opening width |
|---|---:|---:|---:|
| IMG_2666 | -3.8 m, ± 1.2 | +0.9 m | 2.0 m |
| IMG_2189 | -0.4 m, ± 1.4 | +0.9 m | 1.7 m |
| Modelled now | 0 | 0 | 1.85 m |
| Position on main | -3.3 m | -0.2 m | 1.85 m |

- The cameras disagree by 3.4 m along the lane: one fits main's position, the other fits this one. The limit is 0.3 m rms.
- Both put the gate about 0.9 m **west** of the model. The photos show a planted strip on the east side that the registry outline
  leaves no room for. This is a lead, not a correction: the registry fronts have not been checked against the photos.
- IMG_2671 was not solved. It shows only one end of the porch, so it has no known length along the lane.
- No approval packet was written and no pose was saved.

### What each flagged feature is missing

| Feature | Missing |
|---|---|
| South gate | Its position from two solved cameras that agree. Report `middle-south-pool-spacing` is open. The changed bench, drain, box and planter are not outline points, so a measured approval does not cover them; the full packet does |
| Forecourt | Its ends and width are estimates, and the aerial shows them in shade. Report `middle-south-forecourt-trace` is open |
| East hedge | Its far end is hidden. Report `middle-south-hedge-continuation` is open |
| Hedge kerb | Four corners in two solved cameras. No solved camera sees any |
| Near bed, lane paving, apron | The new end by the gate depends on the gate's position. The paving edges have not been measured |
| Far bed, both grilles | Nothing moved. They are flagged because the shared `origin` was added to their file |
| Left border (retired) | A second agent's review of the retirement. A builder cannot give it |

Every packet also needs a second agent's approval.

### Photos that would settle it

1. From the pool lawn, 8 to 10 m back, looking straight at the gate, with both house corners and the ground at both gate posts in view.
2. The same from the lane, 6 to 8 m back, with the porch's two pier bases and both gate posts on the ground.
3. From an upstairs window or roof over the lane end, looking down on the gate, planter, drain and hedge kerb.
4. A tape measure: porch pier to gate post, gate post to each house corner, and the planter's length.
