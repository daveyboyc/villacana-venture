# Dalí between Cervantes and Eva

[#385](https://github.com/daveyboyc/villacana-venture/issues/385) · [pilot tracker](https://github.com/daveyboyc/villacana-venture/issues/381) · starting pilot `44ac0aa0c2173ad45772cceb1671ddf60017dc6f`

D2 takes the aisle from the end of W1 to the Eva mouth. The test starts on Elena, traverses Cervantes, Dalí, Eva, the middle pool approach and Elena south, then reverses without resetting the player. Miguel is outside this loop. Only the descending head of the Patricia fork is open. The continuations toward Loira, Patricia and the coast belong to [D2b](https://github.com/daveyboyc/villacana-venture/issues/389).

## Placement limits

The pilot uses metres east and south. Heights are relative to the lower Elena lane. Compare the [W1 aerial and trace](../W1/plan.jpg), [W2 aerial and trace](../W2/plan.jpg) and [registry](../../../../src/pilot/data/registry.ts). No new camera calibration, held-out RMS or measured placement approval. The repository web photos show the arrangements below. A Drive search did not return the originals. The full inventory under #131 remains open.

| Join | Axis and floor | Surface and access |
| --- | --- | --- |
| W1 to D2 | W1 station 2 at (−192.902, 81.196), +0.850, heading 239.2° out | 0.40 m apron grid from (−194.62, 82.22), ±1.03 m edge, ±0.77 m opening. Preserve both white returns, crest +0.95 and slot +0.57. |
| D2 aisle | (−194.62, 82.22) toward (−171.85, 127.95), heading 153.5°. Hold +0.85 to 2 m, blend to +0.81 at 44 m. | Asphalt in its own mesh. Collision runs from −1.45 to 47.75 m, 1.83 m west to 1.72 m east. No entry through parking or hedge. |
| D2 to W2 | Eva station 0 at (−167.692, 120.859), +0.810, heading 58.8° in | Existing Eva 0.43 m grid and grate at 0.45 m. ±1 m tile, ±0.76 m usable at the approach. |
| Eva fork | Between Eva stations 1.35 and 2.80 m, flaring to 0.97 beside the island. Descends 0.39 m from cross 1 to 5.30 m. | Tile phase continues from Eva. White sides, 0.20 m inset per side. Stop before cross 5.05. Garden beyond stays private. |

* [IMG_2269](../../../../public/photos-ref/IMG_2269.jpg) and [2277](../../../../public/photos-ref/IMG_2277.jpg) look south with stalls on the left. [2270](../../../../public/photos-ref/IMG_2270.jpg) looks north. [2276](../../../../public/photos-ref/IMG_2276.jpg) shows the end of a run. These support the kerb, hedge, tree screen and nose-in markings. Use roads[0] and bayRings[1] of [dali_cervantes](../../../../data/dali_cervantes.json). End the last complete bay near (−169.202, 118.687), clear of Eva. The older outer ring extends too far. The lamp stations follow the data. The 5.4 m offset falls inside the painted bays, so the bases sit on the verge at 6.78 m. Lamp and tree positions are estimates from [dali_street](../../../../data/dali_street.json) and [car park details](../../../../data/dali_car_park_details.json). Parked cars, wire mesh and individual trees are outside this pass.
* [2471](../../../../public/photos-ref/IMG_2471.jpg) shows the uphill apron toward the opposite hedge. The [strip levels](../../../../data/dali_strip_levels.json) place parking above the path. The lawn falls inland and the difference diminishes south. [F1](../F1/README.md) separates the southern Jorge arch from this segment. Its 0.16 m rise test is over 100 m away and includes a further metre of asphalt. The W1 slot is unchanged.
* [2552](../../../../public/photos-ref/IMG_2552.jpg), [2704](../../../../public/photos-ref/IMG_2704.jpg) and [2558](../../../../public/photos-ref/IMG_2558.jpg) support the Eva bend and lower footpath. The reported 0.35–0.50 m fall over 4–6 m contradicts the old positive 0.12 m footpath offset. Use the downhill sign. The station is uncertain by about 3 m. The pilot uses a curved entry and straight descent and cuts only the corresponding garden, rose border and kerb. D2b needs a reverse sequence from the final marked bay toward the Eva drain, a measured parking-to-path cross section and a view along the retaining edge toward Patricia before extending it.

## Reproduction

Run `npm ci` and `npm run dev`. In a second shell set `PILOT_BASE=http://localhost:4731` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` in the environment. The view script uses the performance preset, vertical field 62°, and a fixed eye 1.55 m above the stated floor. All poses are in the script. Point it at the starting pilot with the additional argument `before` for comparisons.

```sh
node scripts/pilot_D2.cjs
node scripts/pilot_D2_views.cjs /tmp/d2 midday
node scripts/pilot_D2_views.cjs /tmp/d2-golden golden
node scripts/pilot_W2_route.cjs
node scripts/pilot_W1_views.cjs /tmp/w1 midday
node scripts/pilot_elena.cjs
python3 scripts/check_dali_threshold.py
python3 scripts/check_eva_lane.py
npm run build
python3 scripts/check_placement_changes.py --base origin/main
npm run test:layout
```

## Independent trial review

Reviewer A compared the map, photographs, grades and generated views. The initial lamps fell inside parking stalls. The revised feet clear the painted kerb by 6 cm. On `d522d38` the reviewer passed provisional detail and the open turn. The effective fork width grows from 1.45 to 1.83 m across the first 0.56 m. A later finish correction carries the Eva mulch into the crescent. The rounded profile is still an estimate. No second drain was inferred.

Reviewer B found an exposed wedge beneath the road seen from Eva and two bare cuts around the W1 apron. The revised low, reverse and approach views passed the construction retest. B ran an additional 81 pairs of probes straddling the curved collision margin, nine longitudinal rays and both loops. All 1,987 floor samples passed in the isolated test. Repetition in the crowns and distant road scenery remains visible. The local tests used software Chromium. Physical phones and thermal performance remain untested.

## Integrated result

Scene revision `05c091f148b7d8036b3d0e15c721ee244b9a9ec3` includes the ground capacity and middle pool changes on pilot `0f63780e9d2e501142ca50e52461ab5af826efaa`. The dedicated D2 geometry adds no shared ground records. T1 capacity fixtures passed. The production build, placement check, Dalí threshold and Eva source tests passed. The separate layout suite stops at the previously documented 0.16 m Jorge arch result. Assertions after that point are unverified.

The actual pilot world completed both loops in 6,746 updates with one initial spawn, no resets. All 1,906 samples passed within 0.001 mm of player ground. This measures software agreement only. Eight torso rays, fork direction, lateral exclusions and unsteered motion passed. D2 and D2R travel at least 45 m. D2E travels at least 8 m. Run `node scripts/pilot_F5.cjs` on a clean branch to include the adjacent walkthroughs and shader tests. See [PR #433](https://github.com/daveyboyc/villacana-venture/pull/433) for the final tree and decisions.

| Direction | Starting pilot | Midday | Golden hour |
| --- | --- | --- | --- |
| south | [Before](views/before-south.jpg) | [Midday](views/after-south.jpg) | [Golden](views/golden-south.jpg) |
| north | [Before](views/before-north.jpg) | [Midday](views/after-north.jpg) | [Golden](views/golden-north.jpg) |
| W1 | [Before](views/before-W1.jpg) | [Midday](views/after-W1.jpg) | [Golden](views/golden-W1.jpg) |
| W2 | [Before](views/before-W2.jpg) | [Midday](views/after-W2.jpg) | [Golden](views/golden-W2.jpg) |
| fork | [Before](views/before-fork.jpg) | [Midday](views/after-fork.jpg) | [Golden](views/golden-fork.jpg) |
| inset | [Before](views/before-inset.jpg) | [Midday](views/after-inset.jpg) | [Golden](views/golden-inset.jpg) |
| return | [Before](views/before-return.jpg) | [Midday](views/after-return.jpg) | [Golden](views/golden-return.jpg) |
| low | No earlier low view | [Midday](views/after-low.jpg) | [Golden](views/golden-low.jpg) |
