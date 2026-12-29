# Replaying the Eva and Dalí stops

[Field guide](../README.md) · [Independent Inspect comparison](../independent/patricia/README.md) · [#676](https://github.com/daveyboyc/villacana-venture/issues/676) · [Original Dalí audit](../../../coverage/areas/dali/README.md)

The [browser check](check.cjs) expects **two failed approaches and two successful retreats**. A successful test reproduces these limits. It grants no walking access.

## Run it

Use the checkout's dependencies and Chromium. Start Vite with `npm run dev -- --port 4676 --strictPort`. In a second shell at the project root, choose a fresh output directory.

```bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
export DALI_OUTPUT="$(mktemp -d)"
# On Linux with Mesa installed, use the software renderer from the Views audit
export VIEWS_MESA=1 EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
check=docs/reviews/dali-676/replay/check.cjs
node "$check" walk
node "$check" compare
node "$check" base
```

For a public replay use only `walk`, with `PILOT_BASE=https://daveyboyc.github.io/villacana-venture`. The [mapped lines and image checks](local.cjs) use Vite source imports and the local Inspect comparison host.

* **Walk.** Chromium sends W then S, and separately sends touch events to the on-screen stick. Each input test starts at the [Eva descent](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2E&pose=-164.08363,122.7668,154,-42) and checks the [Dalí aisle](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2R&pose=-174.11664,123.39781,154,-9) as a second independent pose in that scene. No reset between going out and backing up. Check position and camera direction, reject a region change, probe the top opaque upward-facing surface on ordinary meshes within 40 cm of floor level, and require support within 3 cm at each sample. Stop after five intervals with under 1 mm displacement. Retreat must pass within 23 cm of the start. The rendering resolution is reduced for input tests. Touch is emulated.
* **Input diagnostic.** `node "$check" walk --input-only --trace` omits the pipeline's render call on slow software GPUs. It exercises the same controls, collision, camera updates and mesh tests. It cannot evaluate appearance or frame rate. Omit `--trace` on the public site.
* **Compare.** Capture W2-2549, the two approaches and six Elena controls at midday and golden hour. Trace the mapped lines and the turn from W2 station 21 through 0 and back with the actual player stepped at 20 Hz. A separate reverse requires a walkable start. An out-and-back continues from wherever the first attempt ended. These traces isolate the loaded Elena scene and exclude frame-driven transfers.
* **Base.** Check Layout and Details, then Inspect lighting from the two approaches and the [Patricia audit viewpoint](../../../coverage/areas/dali/captures/patricia-details.jpg). This last pose is a comparison camera only. Connect Roam and wait for the actual Afterlight finish. The canvas can report the requested light before that finish loads.

## Results at b173f2b

[Player traces](routes.json) in the Elena scene reproduced the #558 findings. On the W2-2549 route, 554 updates took the player from Eva station 21 through station 0 to the descent, up against the missing extension, then back by the same way. The largest floor change on that trip was 0.00952 m per 50 ms update.

| Line | Forward result in X, Z metres | Back from stop | Separate reverse |
|---|---|---|---|
| Dalí 5 | Stops at −173.22519, 125.09416 | Reaches start | Unavailable |
| Dalí 6, Dalí 7 and Eva west footpath 1 | No start | — | Unavailable |
| W2 station 2.1 to cross-offset 4.8 | Reaches | Reaches start | Reaches |
| From that offset toward Patricia | Stops at −163.27957, 124.08392 | Reaches start | Unavailable |
| Across the Patricia ramp | No start | — | Unavailable |
| Into the parking bays at Dalí station 20 | Stops at −184.18811, 99.32107 | Reaches start | Unavailable |

The [Marta arch centre](../../../../data/dali_frontages.json) is also unavailable. This checks one point, not individual gate leaves. The diagonal below Eva is a diagnostic heading, distinct from the mapped axis.

## Browser input

Chromium 156 ran the input diagnostic at midday on Performance. Keyboard used `b173f2b` and emulated touch used the same scene during the documentation checkpoint at `fdb5059`. Both read the same runtime and data. The 131 movement samples had no missing surfaces or support differences of 1 mm or more. No page errors were recorded. The stick tests used a 390 × 844 viewport at 78° and keyboard used 720 × 420 at 62°. The return distance below is the closest approach to the start during retreat. Input release can come several frames later.

| Pose and input | Stop X, Z in metres | Distance from start | Nearest on return |
|---|---|---:|---:|
| [Eva · keys](D2E-keys.json) | −163.350, 124.134 | 1.551 m | 0.073 m |
| [Eva · stick](D2E-touch.json) | −163.394, 124.159 | 1.553 m | 0.011 m |
| [Dalí · keys](D2R-keys.json) | −173.205, 125.079 | 1.913 m | 0.129 m |
| [Dalí · stick](D2R-touch.json) | −173.269, 125.120 | 1.919 m | 0.012 m |

The first rendered trial exceeded the 300 s wait for three frames. The first input diagnostic completed the keyboard and mapped checks but stalled switching contexts. The touch retry ran in a separate browser. The checker now starts a new browser per device. These movement tests omitted the image pass and give no visual or physical handset verdict.

## Rendered comparison at 8d14356

Separate from the input diagnostic, Chromium 156 rendered the unchanged scene at 720 × 420, 62° vertical field, Performance. The SwiftShader retry had no capture after 8½ minutes. The first Mesa frame took about 17 minutes on shared CPUs. The [actual camera log](afterlight.json) records single frames at estimated viewpoints. All 18 cameras matched, with no recorded page errors. The repeated route trace after the last frame was identical to [the earlier trace](routes.json). Exposure can vary between frames. The photos locate features, with different angles from the two stop cameras.

| View | Source | Earlier audit | Midday | Golden | Read |
|---|---|---|---|---|---|
| W2 station 21 | [2549](../../../../public/photos-ref/IMG_2549.jpg) | [Eva](../../../coverage/areas/eva/captures/W2-2549-midday.jpg) | [W2-2549](W2-2549-midday.jpg) | [W2-2549](W2-2549-golden.jpg) | The central tile run, white bed edges and grille on the right remain visible. The canopy is sparser than in the photo. |
| Eva descent | [2552](../../../../public/photos-ref/IMG_2552.jpg) | [Last tiles](../../../coverage/areas/dali/captures/low-midday.jpg) | [D2E](D2E-midday.jpg) | [D2E](D2E-golden.jpg) | The tiles end between two white edges. The ground immediately beyond reads as grass. |
| Dalí aisle | [2556](../../../../public/photos-ref/IMG_2556.jpg) | [South](../../../coverage/areas/dali/captures/south-midday.jpg) | [D2R](D2R-midday.jpg) | [D2R](D2R-golden.jpg) | Asphalt appears to continue past the collision stop. The lower path beside the grass remains unresolved. |

All six Elena controls loaded on walkable ground in both lights. At golden hour the arch in H1 is bright and the H9 shutter lies in deep shade. The [camera log](afterlight.json) checks each heading and position independently of the image. These are continuity checks on the unchanged runtime.

| Camera | Photo | Midday | Golden | Landmark |
|---|---|---|---|---|
| H1 | [2520](../../../../public/photos-ref/IMG_2520.jpg) | [Corridor](H1-midday.jpg) | [Corridor](H1-golden.jpg) | Runner and two pots at the arch |
| H9 | [2537](../../../../public/photos-ref/IMG_2537.jpg) | [Doorways](H9-midday.jpg) | [Doorways](H9-golden.jpg) | Recessed entrances and shutter |
| H2 | [2459](../../../../public/photos-ref/IMG_2459.jpg) | [Portal](H2-midday.jpg) | [Portal](H2-golden.jpg) | White step edges and red ramp |
| H12 | [2800](../../../../public/photos-ref/IMG_2800.jpg) | [Corner](H12-midday.jpg) | [Corner](H12-golden.jpg) | Fan palms below the street sign |
| H11 | [2286](../../../../public/photos-ref/IMG_2286.jpg) | [Cervantes](H11-midday.jpg) | [Cervantes](H11-golden.jpg) | Drain across the foot of ramp and steps |
| H6 | [2974](../../../../public/photos-ref/IMG_2974.jpg) | [North](H6-midday.jpg) | [North](H6-golden.jpg) | Open view to the gate past the side grille |

## Inspect at the turn and the ramp

The [Inspect camera log](base.json) records the rendered mode, lens, bearing and position. At the two stops the same X/Z and angles show different ground. Each scene uses its own standing surface and vertical datum. Use the [field checks](../README.md) to resolve levels. All nine frames matched without page errors. The three lighting checks confirmed the Afterlight finish on the detailed scene. Low sunlight throws long shadows across the Eva tiles and puts the Patricia grate in shade.

| View | Layout | Details | Lighting | What to compare |
|---|---|---|---|---|
| Eva descent | [D2E](D2E-layout.jpg) | [D2E](D2E-details.jpg) | [D2E](D2E-lighting.jpg) | Broad diagonal paving and a raised bed with two bushes at right. The player stops at the short run of tiles in Afterlight. |
| Dalí aisle | [D2R](D2R-layout.jpg) | [D2R](D2R-details.jpg) | [D2R](D2R-lighting.jpg) | The lower strip and verge run along the left towards a lamp and parked cars. The dashed line in Layout gives no evidence of walking access. |
| Patricia | [Mouth](Patricia-layout.jpg) | [Mouth](Patricia-details.jpg) | [Mouth](Patricia-lighting.jpg) | The green hatch lies between the lamp and the ramp. A transverse grate spans the white edges. Compare [2701](../../../../public/photos-ref/IMG_2701.jpg) and [2293](../../../../public/photos-ref/IMG_2293.jpg). |


## Integration checks

A fresh browser at `bfd0642` after the North Pool changes repeated both input diagnostics and the mapped trace. The full trace matched [routes.json](routes.json) byte for byte. The later Picasso steps and Juan Gris integrations change X3. All 13 Dalí, Patricia and Eva west footpath records still match at `4709dfc`. The frames above belong to the named earlier checkouts. See [the issue](https://github.com/daveyboyc/villacana-venture/issues/676) for the production build and replay.
