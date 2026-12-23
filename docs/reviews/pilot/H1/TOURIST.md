# Calle Elena robot tourist

[Issue #449](https://github.com/daveyboyc/villacana-venture/issues/449) · [Draft #460](https://github.com/daveyboyc/villacana-venture/pull/460)

The diagnostic walks from H1, through the garden gate and past both drain covers to the pool fork. It turns around and returns to H1. It uses the pilot player, collisions and 60 Hz inputs. After the initial spawn there are no teleports, camera changes or exposure resets. The route is deliberately local to Elena.

## Reproduce

Start the pilot with `npm ci` and `npm run dev`. Use a separate shell for the commands below. The modules used by the runner require Vite dev mode. For a custom browser set PLAYWRIGHT_CHROMIUM_EXECUTABLE. The default is /usr/bin/chromium with SwiftShader. On a working Mesa EGL host use MESA=1 for both captures.

```sh
node --test scripts/pilot_tourist_test.cjs
REVISION=$(git rev-parse HEAD) LIGHT=golden FPS=2 node scripts/pilot_tourist.cjs ../elena-golden
REVISION=$(git rev-parse HEAD) LIGHT=midday FPS=2 node scripts/pilot_tourist.cjs ../elena-midday
OFFSET=-0.15 node scripts/pilot_tourist.cjs ../elena-east --movement-only
VIEWS=H1,H7,H8,H9,H10 node scripts/pilot_H1.cjs ../elena-stills
```

Give each run a new directory outside Git. FPS sets the render sampling rate (default 4, range 1–60). OFFSET moves the route up to 0.25 m either side of centre. Positive values move west. For a paired test leave the runner unchanged and set PILOT_BASE to the other revision’s dev server. Supply its actual REVISION label. Compare the two golden walks with identical settings.

```sh
node scripts/pilot_tourist.cjs --compare ../elena-before ../elena-golden
```

The comparison rejects incomplete walks, camera or input changes and mismatched settings. It reports only shared shadow samples for the fork. A missing median means no comparison was possible. Low sample rates under-sample iris adaptation because the renderer caps the per-frame adaptation step at 0.1 s. Use these runs for matched diagnostics only. Full-speed flicker and performance need a real device.

## Read a failure

* **run.json** records the build label and settings. **frames.jsonl** records the exact inputs, time, camera, player position, direction of travel, image, exposure and measured patches. Images and frames start at zero. Route station is northward distance from GATE. The lighting shader uses a separate coordinate system along the surveyed lane from (-164.75, 18.93) towards the hall. E and W refer to the east and west sides of the stone.
* **summary.json** gives the round trip, blocking failures, fork samples and review flags. A stalled player, departure from the walkable map, timeout, missed fork or incomplete return fails the walk. Missing required ground samples fails a rendered run. The regression test includes a deliberately blocked player.
* For each frame a diagnostic pass uses the depth buffer to locate visible surfaces within 25 mm of grade. It measures median linear luminance before exposure and the shader’s direct-sun visibility. It separates the two iron covers from the central stone. It does not directly measure individual sources of reflected light.
* **Fork test.** Compare the 2.25 m and 1.00 m patches on each side, requiring at least 25 pixels per patch and median direct visibility at most 0.05. A fourfold rise (two stops) triggers review. This is a local diagnostic heuristic. No photograph specifies the golden-hour target.
* **Temporal flags.** Inspect consecutive frames where the same patch changes by over 35% of the brighter reading and more than 0.03 linear units with similar median sun visibility. Changes in viewing angle, texture and visible area can also trigger a flag. Inspect the adjacent frames before assigning a defect.

## First experiment

The original draft at 96f4b139 and the revised shader (common.ts blob 31d6a445) used Chromium 156, Mesa, 320 × 240, Performance, golden hour and 2 samples/s. All 63 pairs matched in pose and inputs. The 52.15 m walk ended 5.2 cm from H1. Both sides first triggered the fork test on frame 20 in the original.

| Median shaded stone luminance ratio | Original | Revised | Matched pairs |
|---|---:|---:|---:|
| East | 5.89× | 2.68× | 8 |
| West | 4.59× | 1.96× | 7 |

The change spreads the low-sun reflected light over a longer stretch of the approach, including the flush outer cover. Direct-light visibility remains low on the measured patches. Exposure still adapts to the changed image. Compare frames 18, 21 and 23 outbound and 33, 37 and 39 on return. The temporal flags at E4.25 (22) and E6.75 (39) occur in both builds. Retest those positions at full rate.

Independent photo review found the stone seams, iron covers and transition from clay still visible. IMG_2974 and IMG_3170 support the material sequence. IMG_2204 gives context for the pool from a different height and direction. The gate remains bright on return and the distant homes remain dark. H8 has its own sun settings. Neither the five control views in two lights nor the local route clears the full visual review, wider route, physical-device or publication holds.

## North Pool survey from the Elena gate

The default `ROUTE=fork` retains the short diagnostic and its original turns. Use the same runner against both revisions, with fresh directories. For the longer walk set `ROUTE=north`. Use `SLOW=1` to limit stick input to half speed. `OFFSET` moves the lane and lawn approach only. The narrow apron uses the same centreline in all runs.

```sh
ROUTE=north FPS=2 LIGHT=golden REVISION=$(git rev-parse HEAD) node scripts/pilot_tourist.cjs ../north-golden
ROUTE=north FPS=2 LIGHT=midday REVISION=$(git rev-parse HEAD) node scripts/pilot_tourist.cjs ../north-midday
ROUTE=north SLOW=1 OFFSET=-0.15 node scripts/pilot_tourist.cjs ../north-slow --movement-only
```

From the rounded pool-link end (−168.60, 19.70), follow the public lawn south of the pump to (−171.65, 20.95), circle clockwise, retrace counterclockwise and return through the gate. The visitor strafes to keep the pool in view. The straight sightline encounters the pump collision radius before the apron, so following that line on foot is inappropriate. IMG_2205 shows the pump and lawn from above. IMG_2204 supports the surrounding deck outline. Both views are elevated. The precise walking line is a diagnostic choice. There is no inferred new pavement, private passage or collision change.

At each physics tick test the actual player against the pilot walkable map, the registry water outline plus 0.38 m and, during the circuits, the 240-point traced apron. The trace records target index, leg, ground height, apron membership and accumulated distance ending on deck. This last estimate includes the crossing tick when entering and excludes it when leaving. The test cannot establish the position of an unmodelled object.

The rendered meter records link0.00 through link6.75 every 0.25 m from (−164.75, 18.93) towards (−168.60, 19.70) and beyond, using visible points within 0.22 m either side. See run.json for model centre positions and summary.json for the most populated frame per bin. Missing samples mean insufficient visible floor. Surface labels estimate the rounded stone end from a 1.16 m radius and use the traced apron for deck. The roughly 0.8 m intervening grass is provisional. Bins can mix surfaces near a seam. Check original frames before attributing a change to lighting. Repeat on receipt of a measured tip-to-apron section and low side photos of the pump.

Movement-only browser regression on 2b303346 at 60 Hz reached both circuits and returned to H1 without snags. Centre 142.38 m in 79.47 s including 82.84 m on deck, slow 140.87 m in 144.47 s including 81.55 m on deck, −0.25 m offset 143.36 m and +0.25 m offset 141.54 m. These totals include both directions. They do not measure unique mapped metres or confer visual acceptance. A trial line inside the southern life ring stalled at (−178.40, 24.35). The tested route goes around its outer side within the apron.
