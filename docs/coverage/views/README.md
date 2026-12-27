# Matched cameras and Eva crossing baseline

[Audit #553](https://github.com/daveyboyc/villacana-venture/issues/553) · [Captured values](baseline.json) · [Photographs and review](../../reviews/coverage-553/README.md)

## Reproduce

Start from a clean, committed checkout, with Node, Python 3, Pillow and Playwright Chromium installed per [local setup](../../START_HERE.md#run-locally). Keep the server and the command in the same checkout. The default browser uses SwiftShader. Point `PLAYWRIGHT_CHROMIUM_EXECUTABLE` at a system Chromium if required.

```sh
npm run dev -- --port 4553 --strictPort
```

In a second terminal run the fixture tests and check the frozen baseline. The last command makes **fresh** images under /tmp/views.json.images with a new report. Leave the frozen baseline intact for comparisons.

```sh
node --test tests/coverage/views.test.cjs
node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json
node scripts/coverage/views.cjs --url http://localhost:4553 --out /tmp/views.json
```

Use `--images PATH` to override the capture folder. Do not open concurrent performance tests on a shared machine for device sign-off. Shader compilation and rendering can take minutes in a software browser.

## Read the evidence

- `version` 1, `revision` and `inputHash` identify the source. The module exports `fingerprint()` for the current Git tree. It hashes the tracked tree entries for source, data, public assets, pages, Vite configuration, lockfile and the exporter. A documentation-only change outside these inputs leaves the baseline current. Check the script against the same input revision as its Vite server.
- `views` contains the six [Elena controls](../../ELENA_STANDARD.md#what-it-looks-like), the two approaches to the Cervantes car park and two Eva views. Camera IDs identify observations. They do not certify individual physical features. Keep the original author’s photo, nominal lens and per-view overrides in `authored`. The actual lens, position and light are in `captures[].camera`.
- `pose` gives map X east, Z south in metres, compass yaw clockwise and pitch up in degrees. The camera positions include Y between X and Z. Afterlight uses its local ground and Base uses its own standing surface. Compare horizontal coordinates and heading directly. Investigate floor discrepancies before treating Y as comparable.
- The two Base captures use the existing Inspect scene (`slice.html`) in daylight via the comparison camera in `photo-camera.ts`. Layout runs with Details off and Details waits for completion. Afterlight uses its named camera function at midday and golden hour at the Performance tier. All matched images are desktop 800 × 450 at DPR 1 with a 62° vertical field of view. H1 is authored at 65° but actually renders at 62°. The reference phone photos have their own lenses.
- `profiles` records Chromium desktop and emulated touch separately. Start 0.65 m inside the Eva side of the gate at E2 local coordinate −16.25, bearing 239.63°. Use W then S or the upper then lower part of the touch stick across the boundary three times without a reset. Release input once the transfer begins and wait for the destination build to finish. Capture both sides, drag to look on touch, then follow the [saved Base note](https://github.com/daveyboyc/villacana-venture/blob/play-notes/feedback/play-notes/2026-12-24T20-23-47Z_elena-north_fklb/note.json) at its coordinates via the Afterlight pose link. The legacy note has a 70° lens, a 1440 × 652 viewport at DPR 2 and positive downward pitch. Its +6° becomes −6°. Afterlight reopens with its own lens, 62° desktop or 78° touch. This tests reopening the pose and does not write feedback.
- `coldLoadMs` measures navigation to two rendered frames in a new browser context. Each leg records intervals between changed Afterlight frame counters, excluding the first partial interval. These include periods with no rendered frame. `veilMs` separately measures the loading overlay’s visible class, including its intentional delay. `jsHeapBytes` uses Chromium’s approximate JS heap when available. It excludes GPU memory. Percentiles use nearest rank. Three short trips provide a regression sample with a small tail, sensitive to CPU load.
- `--check` validates camera position within 2 cm, angles within 0.2°, FOV, source and capture presence, capture checksums, mode, route sequence, saved-note reopen and staleness. A successful command can still report a known continuity failure. Keep `findings` visible and review the pictures. A rendered frame alone cannot certify pavement underfoot or public access. The recorder uses Pillow to check dimensions and flag single-colour files. An entry with `flat: true` remains unverified even when all file checks pass.

### Repeating the Linux software benchmark

The frozen run uses system Chromium via ANGLE GL/EGL with Mesa. Set the following before the recording command to select that path on the same host. Run the controller from the repository root. No new dependencies are required by the exporter.

```sh
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
export VIEWS_MESA=1 EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2
```

### Open evidence

Run `python3 scripts/photo_loop.py --area AREA` and `python3 scripts/audit_wall_candidates.py --area AREA` in a full checkout. At 5a50a8ad Elena had 16 solved and 101 uncalibrated or limited cameras, Cervantes 4 and 85, Eva 1 and 60, middle pool 3 and 39. The lane and gate comparisons are visual. They do not settle the open requests for the Elena walkway ceiling, the corner of the fan palm bed or the drain at the ramp. A new view down Cervantes from Elena toward Picasso would strengthen the eastbound control. Retain the open wall candidates, photo requests and confidence values.

### Interpreting input under load

The short desktop test presses ArrowRight for 350 ms after the third return. On this host an entire press can fall between frames. Preserve both measured headings in `look` and keep a missed turn as an open observation. The independent `heldTurn` check starts a new desktop context at the original Eva position and holds ArrowRight until another rendered frame changes the heading by at least one degree, with a two-minute timeout. It records the actual cameras, frame count and elapsed time. Touch uses a right-side swipe and checks the actual heading after rendering.

The test host shared four CPU cores among multiple simultaneous headless browsers and used software rendering. The first crossing includes building and compiling the full Elena region. Elapsed intervals can reach **minutes** here. They cannot predict either a physical desktop GPU or a phone. This run can expose discontinuities, missing assets and input that depends on frame timing. For approval repeat on isolated target hardware. Keep cold and repeated trips separate.

## Initial observations and proposed budgets

Browser Chromium 156.0.8078.79 on Linux with Mesa. Desktop and simulated touch shared the host with other software renderers. Times include contention and compilation. All values are milliseconds except heap.

| Profile | Cold load | Trip 1 p95 | Trip 2 p95 | Trip 3 p95 | Max frame interval | Longest veil | Peak observed JS heap, MiB |
|---|---:|---:|---:|---:|---:|---:|---:|
| desktop | 28813 | 310623.8 | 14256.4 | 13482.1 | 310623.8 | 120509 | 265 |
| touch-emulation | 42382 | 18427.8 | 7019.5 | 6232.1 | 205992.4 | 94058 | 266 |

Both profiles crossed from Eva to the middle pool and back three times on actual input. Every crossing showed the loading veil. The first desktop round trip had 18 frame intervals. Its nearest-rank p95 is the maximum. The touch p95 masks a much larger stall, so check both columns. The 350 ms desktop tap did not turn the visitor. Holding ArrowRight changed yaw from 239.63° to 249.94° in one rendered frame over 4.156 s. The swipe changed it from 239.63° to 253.38°. Both browsers reopened the saved note at (−155.195, 34.840), yaw 179.4°.

**Software regression screen.** For a repeat with the same headless host, tier, browser, viewport, Mesa and comparable contention, investigate a cold load above 28.813 s desktop or 42.382 s emulated touch. For the two warmed journeys use the worse measured p95 as the provisional ceiling, 14.257 s desktop and 7.020 s touch. Investigate a measured heap above 265 or 266 MiB respectively. Repeat an outlier in isolation before attributing it to a scene change. These numbers expose how slow this test machine was. They are unusable as release targets.

**Proposed device test for #568.** Run the same three trips on a MacBook Air M2 with Chrome and an iPhone 13 with Safari. Record OS, browser version, actual DPR and tier. Neither has been tested here. Start with a 60 Hz desktop frame budget of 16.7 ms and 30 Hz phone budget of 33.3 ms at p95 on warmed trips. Measure initial load, the longest pause and peak memory on those devices before agreeing their budgets. Require zero visible loading overlays, context losses, missed sustained input or fallback poses. Retain the cold and warmed measurements separately. Do not sign off mobile or continuity from this run.
