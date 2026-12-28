# Resort map · #570

[Issue](https://github.com/daveyboyc/villacana-venture/issues/570) · [PR](https://github.com/daveyboyc/villacana-venture/pull/695) · [Access](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=access#seaward-lanes) · [Finish](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=finish#elena)

## Reading the plan

Open Coverage map from Afterlight settings. Use the area list for crowded markers, zoom for short links and the path list for gaps without coordinates. Access and finish are independent. The source layer describes confidence in Base. Off keeps the underlying plan.

The [register](../../coverage/whole-resort/README.md) records the 1210db6f baseline. Current inputs differ. The hatched question marks mean there is no current verification. Historical badges and counts retain the earlier failures. The recorded 0 of 892 Base items signed off measures verification progress. The map makes no new placement or access decisions. The ten garden gates still lack evidence to classify them. No unresolved gate grants permission to enter.

## Browser evidence

| Layer | Desktop keyboard | Touch emulation |
|---|---|---|
| Walking | [1280 × 900](access-1280.jpg) | [390 × 844](access-390.jpg) |
| Finish | [1280 × 900](finish-1280.jpg) | [390 × 844](finish-390.jpg) |

With the Vite server running, substitute its root URL below. The browser check covers all 13 area pins and 85 tickets, a failed crossing, deep links, layer selection and clearing the overlay. The development-only fixture intercepts the data module in a separate browser context for a reviewed private garden and a returned public street with Base finish. It does not change the archive or the deployed map.

~~~sh
npm run check:dashboard
CHROMIUM=/usr/bin/chromium node scripts/dashboard-browser.mjs http://127.0.0.1:4571/
~~~

The 390 × 754 [negative control](touch-P2E-start.jpg) requests an invalid pose at (399,399). The [actual camera](touch-P2E.json) stays at the P2E gate (−7.30,131.30) facing 133°, consistent with [IMG_2602](../../../public/photos-ref/IMG_2602.jpg). This is the lawn gate fallback, not a view of both basins. Add `&coverageView=1` to the recorded launch paths for the dismissible arrival notice. The camera records use Performance at midday. Touch uses Chromium emulation, physical phone performance remains unverified.

## Elena controls

Compare the archived [independent starts](../../coverage/whole-resort/independent/) with each new 768 × 432 start. Body position, yaw, pitch and 62° field agree for all six. Idle eye height differs by under 8 mm. H1 opens with the replay notice. The following controls use the game's camera switch after dismissing it. No scene or placement edits.

| View | Source | Capture | Observation |
|---|---|---|---|
| H1 | [2520](../../../public/photos-ref/IMG_2520.jpg) | [Walkway](keys-H1-start.jpg) | Arch, paired pots and tile inset remain visible. |
| H9 | [2537](../../../public/photos-ref/IMG_2537.jpg) | [Doorway](keys-H9-start.jpg) | Recess and patterned floor retained. |
| H2 | [2459](../../../public/photos-ref/IMG_2459.jpg) | [Steps](keys-H2-start.jpg) | White nosings beside the red ramp. |
| H12 | [2800](../../../public/photos-ref/IMG_2800.jpg) | [Corner](keys-H12-start.jpg) | Bed wall and planting still frame the turn. |
| H11 | [2286](../../../public/photos-ref/IMG_2286.jpg) | [Cervantes](keys-H11-start.jpg) | Ramp and stair remain separate. |
| H6 | [2974](../../../public/photos-ref/IMG_2974.jpg) | [Lane](keys-H6-start.jpg) | Narrow tiled route between walls preserved. |

## Both directions and the closed gate

Select `walk:dali-gate` on Access. Follow each replay link independently using 390 × 754 touch emulation. Hold the virtual stick forward to the opposite endpoint. Midday Performance, pitch −12°, vertical FOV 78°. The replay notice and initial coordinates agree. No page errors.

| Start | Yaw | Arrival | Trace |
|---|---|---|---|
| [Inside](dali-forward-start.jpg) −122.60561, 232.18811 | −115.89365° | [Outside](dali-forward-end.jpg) −125.39946, 233.54435 | [3.106 m](dali-forward.json) |
| [Outside](dali-reverse-start.jpg) −125.39439, 233.54189 | 64.10635° | [Inside](dali-reverse-end.jpg) −122.60054, 232.18565 | [3.106 m](dali-reverse.json) |

[IMG_2297](../../../public/photos-ref/IMG_2297.jpg) gives sea-facing street context. It does not certify passage through the closed gate. The jump and transition remain [#675](https://github.com/daveyboyc/villacana-venture/issues/675). Only the links and arrival reporting are accepted here.

## Independent decision

The detached reviewer approved dashboard behaviour at 2190b2fe with only three regenerated indexes at e88172f1. See [independent captures](independent/) and [poses](independent/replay.log). Keyboard at 1320 × 900 and touch at 375 × 780 covered the layers and test fixtures. The 720 × 420 Silvia replay matched the recorded pose, showing bare terrain where [2664](../../../public/photos-ref/IMG_2664.jpg) shows a tiled lane. The 375 × 700 MP2 replay preserved the threshold pose. [2334](../../../public/photos-ref/IMG_2334.jpg) shows the surrounding gate approach, not the precise private boundary. Walking forward and back returned within 24 mm and 2 mm respectively. Keep #644 and the existing access restrictions. No geometry, access rights or finish grades approved.
