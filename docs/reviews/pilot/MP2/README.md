# Middle pool · the gardens outside the south gate

Pilot [#424](https://github.com/daveyboyc/villacana-venture/issues/424) from 44ac0aa. Open [pool to lane](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=MP2&t=midday) or [lane to pool](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=MP2R&t=midday) after integration. These are estimated sightlines. No placement approval or survey change.

## Reading the evidence

IMG_2334 faces out from the pool drain. The left kerb is low with mixed leaves. On the right the pale coping changes line under clipped planting and dark projecting bars. A break separates a shorter bed beyond. IMG_2335 locates the seat and tiles inside the gate. IMG_2192 looks back towards the pool and confirms the stone approach. IMG_2189 supports four plain columns of terracotta and straight bars. Its identity as a reverse view is uncertain. The decorated tunnel tiles do not extend into this lane.

[Map and photo traces](../../middle-pool-south-forecourt/lane-planters/README.md) · [aerial](../MP1/aerial.jpg) · [current model](../../silvia-outdoor-path/) · [frontages](../../../../data/middle_pool_lane_frontages.json) · [gate](../../../../data/middle_pool_south_gate.json) · [3D construction](../../../../src/middle-pool-lane-frontages.ts) · [map code](../../../../src/blueprint.ts) · [#126](https://github.com/daveyboyc/villacana-venture/issues/126) · [#135](https://github.com/daveyboyc/villacana-venture/issues/135)

| Inspect Layout | Same camera with Show details |
|---|---|
| ![Registry and approach](frontage-layout.png) | ![Planting and grilles](frontage-details.png) |

Inspect target −123.6, 108.8 m at distance 19 m, pitch 72°, bearing 148.56°. Layout distinguishes the offset house fronts from the gate. Details places the three beds on the existing boundaries. The aerial establishes orientation but cannot resolve hidden corners.

## Shared coordinates

Metres east and south. Along **a** follows heading 148.56°, across **c** is positive to the right leaving the pool. Add a × (0.521620, 0.853178) and c × (−0.853178, 0.521620) to the gate centre. Heights use the local pilot ground at 0 m throughout. The reference middle deck datum is 5.05 m.

| Join | a | Centre x, z | Width and treatment |
|---|---:|---|---|
| MP2–B0 approach | −7.60 | −130.444, 97.366 | 1.85 m corridor into the existing pool area |
| middle-pool-south-gate | 0 | −126.480, 103.850 | 1.85 m clear, 1.39 m for player centres |
| south-lane-four-column-paving | 0.15 | −126.402, 103.978 | grid begins at c −0.80, 2.52 m across, estimated 0.60 m rows |
| coping shift | 2.40 | −125.228, 105.898 | 2.52 to 2.45 m, edge cut then continuous joints |
| end of gardens | 11.40 | −120.534, 113.576 | 2.181 m, plain tile continues |
| MP2–S1 handoff | 16.20 | −118.030, 117.671 | 2.115 m wide, player stops at a 15.97 until S1 |

The ground shader follows the map sections on one floor. Player centres stay 0.23 m inside each side. The gate limit applies until a 0.35. Existing obstacle checks still apply. An inferred trunk at −126.07, 103.95 occupied the opening. It was removed and the conflicting hedge end shortened 0.74 m.

* **south-lane-left-border** spans a 0.35–2.90 and c −1.22 to −0.80 at 0.18 m high. It ends before the east house begins at a 3.334.
* **south-lane-right-near-bed** spans a 0.35–7.55, c 1.72 then 1.65 to 2.38 at 0.55 m high. The 70 mm offset has an integral return.
* **south-lane-right-far-bed** spans a 8.60–11.40 and c 1.50–2.10 at 0.48 m high. Both grilles follow the actual registry faces in (a,c) from (3.379,2.488) to (8.018,2.605) and (8.039,2.207) to (13.070,2.318). The 1.05 m gap stays open between beds. The second wall cuts the estimated c 2.45 apron short near c 2.21. The private wall stays closed.

## Matched pilot views

Run `PILOT_BASE=http://localhost:4742 node scripts/pilot_MP2.cjs /tmp/mp2` against Vite. Use the same script against the base with a trailing `before`. Both use performance quality, midday, 720 × 540 and 62° vertical field of view. Poses give a, c, yaw and pitch in the IMG_2334 frame at eye 1.62 m unless marked. Base views are inspection teleports outside its walkable area.

| Pose | 44ac0aa | MP2 |
|---|---|---|
| approach · -1.45, 0, 148.56, -12 | ![Before approach](before/approach.jpg) | ![After approach](after/approach.jpg) |
| lane · 0.65, 0.09, 152, -14 | ![Before lane](before/lane.jpg) | ![After lane](after/lane.jpg) |
| right · 3.1, -0.23, 191, -16 | ![Before right](before/right.jpg) | ![After right](after/right.jpg) |
| left · 2.62, 0.52, 39, -34 | ![Before left](before/left.jpg) | ![After left](after/left.jpg) |
| gap · 6.45, -0.14, 191, -33 | ![Before gap](before/gap.jpg) | ![After gap](after/gap.jpg) |
| reverse · 12, 0.14, 329, -11 | ![Before reverse](before/reverse.jpg) | ![After reverse](after/reverse.jpg) |
| down · 8.05, 0.13, 238, -61 | ![Before down](before/down.jpg) | ![After down](after/down.jpg) |
| low · 10.32, 0.7, 298, -5, 0.69 | ![Before low](before/low.jpg) | ![After low](after/low.jpg) |

## Findings and retests

* **Resolved, blocking.** The first far shutter shared its space with a generated frame, green shutters and a projecting sill. B's 25 mm ray sweep found the overlap away from the centre. The pilot now reserves the ground bay on the two exact faces while preserving upper windows and random draws. Repeating the sweep found zero generic hits on either face. The script checks the centres, jambs and sill region.
* **Resolved, visual.** At a 2.40 the initial width jump moved a grout line 52.5 mm mid-row. The edge cut now follows the kerb while the grid adjusts continuously to a 2.90. Check the oblique views in both directions.
* **Provisional, MP2.** Structure, heights, plant species, hidden lengths and projection depths remain estimates. B found a 22 mm leaf overhang and the balanced preset caught a leaf at a 8.59. Tapering the first far crown cleared the gap probes. No hard geometry joins the beds. The private threshold is plain. A measured reverse view showing both piers, sill, drain and coping would constrain the gap and levels. Recheck the two faces, gap and planting after any survey.
* **Open, B0 and S1.** The map shows an iron gate, tiled bench and drain. The pilot only clears the opening. B0 owns those structures. The current walk tests reach the provisional Silvia approach, with no through-tunnel claim. [S1 #387](https://github.com/daveyboyc/villacana-venture/issues/387) owns continuation. Repeat the bidirectional runs and downward sweep on handoff.
* **Open, levels.** Reference siteY at a 0, 2.90, 7.55, 11.40 and 16.20 is approximately −0.062, +0.016, +0.085, +0.130 and +0.170 m. This pilot uses the existing level ground. Tie the gate and approach to the adjoining grades before calling the slope measured. No added step or second surface.

## Test record

The route script drives six legs in both directions between a −7.40 and 15.80. It checks the ground and planter shells at 699 positions, all 30 planting centres, 14 coping edges, 15 private gap probes, both shutters and the fitted bars. The soil surface sits 52 mm below the rim. Roots start another 9 mm below it. B additionally swept 2,210 positions across the non-instanced geometry and drove eight offset legs. Each sampled route position had one floor. The garden group adds 62,916 triangles at performance and 106,116 at balanced before accounting for removed generic geometry. Browser tests use software rendering. Physical-device frame times remain unverified.

The source checks cover the garden lane, middle pool, Silvia, Dalí, Eva, Paseo and both Cervantes checks. See the linked PR for the exact build, regression results and independent decisions.
