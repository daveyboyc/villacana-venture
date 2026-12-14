# A2 · Closed walls and returns · #400

Pilot base 44c091f, runtime 499a888. This is a construction check. The reference model, map, paving, camera list, collision, survey and Roam stay unchanged.

## Reference and limits

Compare [Inspect Layout](../W1/inspect-layout.jpg), [details](../W1/inspect-details.jpg), [W1 plan](../W1/plan.jpg) and [W2 plan](../W2/plan.jpg). IMG_2267/2268, 2281 and 2275 locate the Dalí approach and crossing. IMG_2274/2468 show planted cover and four columns of paving along Cervantes. They cannot fix the concealed soil section. IMG_3091 shows the Miguel lettering, shutter and curved hood. IMG_3093 shows the projecting grille. IMG_2708/2709 separate the W2 raised porch and drain from a through route. #153 supports finite returns and consistent corner heights. Its Elena dimensions do not transfer here.

* Keep #383 placement under its defect owner. Carry separate closed soil and rim sections through W1 stations 11.50, 24.95 and 25.78 m. Soil continues to 29.65. Model rim rises from .707 to .800 over the last .83 m with soil at .690 and route at .600. Compare the taper from each end below. No intervening end caps or visible break at the station.
* The W1 window panels use explicit openings. Reviewer B reproduced two coincident undersides .52 m above (s 14.30, c 1.049, y 1.94). A perimeter notch lets the first curved hood own its soffit. The same upward ray now hits once at 2.46. Repeat-closed outlines also use the normalized vertex list for triangulation.
* W2 reuses the extracted solids. Preserve the inferred Miguel passage at s 20.78–23.61 below 3.66 m. W2 owns confirmation of that opening and the 56 mm gate discrepancy from #384. W1 levels still differ by 70 mm at the crest-to-slot drop (.45 vs .38 m). Both are unresolved survey questions. Obtain opposing low views with a common taped corner, recheck sections and rerun both routes before changing levels.
* #423 covers the missing middle-pool slopes and #424 the three front gardens. Their shared queue locks coordinate work at the gate. Neither feature is built here.

## Midday comparison

Identical W1 view script and lens (78° field of view, 1.62 m eye height) on both builds. Poses are local station, offset, yaw and pitch in metres and degrees. Ordinary views should remain visually stable. The ray checks isolate hidden surfaces.

| View | Base | Candidate |
|---|---|---|
| 2275 · 16.05, 0, 239, -13 | ![before](before/2275.jpg) | ![after](after/2275.jpg) |
| 2468 · 28.9, 0.5, 236, -11 | ![before](before/2468.jpg) | ![after](after/2468.jpg) |
| planterEast · 24.1, -0.43, 30, -43 | ![before](before/planterEast.jpg) | ![after](after/planterEast.jpg) |
| planterWest · 26.8, -0.43, 268, -41 | ![before](before/planterWest.jpg) | ![after](after/planterWest.jpg) |
| planterMiddle · 25.4, -0.52, 329, -67 | ![before](before/planterMiddle.jpg) | ![after](after/planterMiddle.jpg) |
| planterEnd · 25.9, -0.52, 329, -67 | ![before](before/planterEnd.jpg) | ![after](after/planterEnd.jpg) |
| eave · 20,-.42,123,59 | ![before](before/eave.jpg) | ![after](after/eave.jpg) |

## Single-sided diagnostic renders

The blue background should show through the window and door only within their intended outlines. Opposite elevations show the ledge, exposed thickness, stopped ends, continuous mitre and underside. No exposed back or apparent gap in these views. Still images cannot exclude temporal shimmer at phone resolution.

| Example | Approach | Reverse from below |
|---|---|---|
| Window and sill | ![front](fixtures/straight-front.png) | ![back](fixtures/straight-back.png) |
| Sloping coping | ![front](fixtures/taper-front.png) | ![back](fixtures/taper-back.png) |
| Corner | ![front](fixtures/return-front.png) | ![back](fixtures/return-back.png) |
| Stepped opening | ![front](fixtures/step-front.png) | ![back](fixtures/step-back.png) |

## Reproduce

With dependencies installed and Vite on port 4734, run the following. For the before column run the W1 command against the base checkout in a separate directory.

```sh
export PILOT_BASE=http://localhost:4734 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node scripts/pilot_A2.cjs /tmp/fixtures
node scripts/pilot_W1_views.cjs /tmp/views midday
node scripts/pilot_W2_route.cjs
node scripts/pilot_elena.cjs
node scripts/pilot_A1.cjs
node scripts/pilot_P2_route.cjs
python3 scripts/pilot_queue_test.py
python3 scripts/check_placement_changes.py --base origin/main
npm run build
npm run test:layout
```

A2 passed paired directed-edge checks on 140 fixture triangles, 157 fixture rays and 139 W1 rays including tops, ends, openings and undersides. Independent B passed 164 construction rays, 2,808 floor probes and 18 route legs. Build, placement, queue and the seven source checks (Dalí threshold, Eva lane, Silvia tunnel, Paseo wall, Cervantes lane edges and patio walls, Middle Pool) passed. Layout stops at the known South Dalí approach rise of .16 m outside this change. The layout owner should resolve the survey conflict and rerun the remaining assertions. Physical phone motion at the thin coping remains a visual follow-up for A2.
