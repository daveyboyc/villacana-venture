# Protected views · Wave 2A3

[Browse by area and camera](../../reviews/coverage-750/README.md) · [Capture records](baseline.json) · [Journey samples](performance.json) · [Issue #750](https://github.com/daveyboyc/villacana-venture/issues/750) · [Earlier #553 baseline](../views/README.md)

These controls preserve the scene before construction. A capture means the requested camera rendered. It cannot establish photographic accuracy, replacement ownership, public access or Elena finish. No model, route or access decision changes here.

## Reproduce

Use the project prerequisites (Node 22+, Pillow and Chromium), a clean commit, and a Vite server in that same checkout. Run each browser job alone. Keep the versioned evidence intact. Run from the repository root.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4875 --strictPort
```

In a second shell, reproduce the Linux software profile or omit the Mesa settings for SwiftShader. The first two commands after setup run offline.

```sh
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
export VIEWS_MESA=1 EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3
node --test tests/coverage/views.test.cjs scripts/coverage/protected/check.test.cjs
node scripts/coverage/views.cjs --v2 --check
node scripts/coverage/views.cjs --v2 --phase maps
node scripts/coverage/views.cjs --v2 --phase performance --out layout-checks.local/metrics
node scripts/coverage/views.cjs --v2 --phase all --out layout-checks.local/fresh
node scripts/coverage/views.cjs --v2 --check --out layout-checks.local/fresh
node scripts/coverage/views.cjs --v2 --phase afterlight --rollback --ids H1,X3C,JG-west,JG-return --out layout-checks.local/off
node scripts/coverage/views.cjs --v2 --check --rollback --out layout-checks.local/off
```

For a short diagnostic use `--phase afterlight --ids H1,H9,note13,note17`, or substitute `layout` or `details`. The three phases can write sequentially to the same fresh directory. `--phase assemble --out layout-checks.local/fresh` builds a candidate manifest there. Never mix rollback captures with the enabled run. Check both profiles and review image differences before proposing an update. A new baseline needs independent review. The fresh check writes `differences.json`, ordered by the largest average absolute channel difference in a 24 × 16 grid. Review the original images even for a small score. The grid only orders the work.

For visual comparisons rerun the full ordered matrix with the same host and browser. The collector samples the first displayed frame after a camera change. It retains the active region’s lighting, including any hero-specific settings when moving to a custom pose. Exposure, foliage, water and the preceding view can affect the pixels. A short run can reproduce a blocked view or a missing object, but cannot establish a brightness change on its own. Compare the two H11 golden frames in the review before attributing differences to construction.

## Reading the evidence

- The [pinned heroes](../../../scripts/coverage/protected/heroes.json) preserve the original composition options and nominal lens. The actual desktop vertical field is 62° at 800 × 450. Each camera has a source link, access and finish maps. These links navigate to a vicinity. The captures use exact diagnostic poses, including locations that may fall back in the visitor player.
- The [twelve Afterlight notes](../../../scripts/coverage/protected/notes.json) retain the source build, eye position, direction, drawer viewport, PNG dimensions and both image digests. The older Base note 6 remains in the crossing test. For notes 7–18 use the clean frame's 753 × 1295, 78° lens and direction vector. Rounded link angles can differ slightly from the saved direction. Preserve the two opposing views at the same patio location. These portrait renders use a desktop context at DPR 1.
- Coordinates are east X, vertical Y and south Z in metres. Bearings run clockwise, pitch up is positive. Inspect uses the local standing surface plus 1.62 m (1.05 m for Miguel-low). Afterlight uses its own height or the saved absolute Y. Compare XZ, lens and angles, then inspect both heights separately. A Y discrepancy between renderers is not a survey measurement.
- Inspect uses the comparison host in both modes, with Layout details off and Details complete. Golden requires Inspect's actual Afterlight finish. A daylight frame or the transitional sky alone fails. The walkthrough uses Performance. Match by ID, mode and light. The checker reopens JPEGs, checks dimensions, contrast and digest, and verifies camera, tier and lighting. A known obstructed view stays blocked, outside usable evidence.
- The inventory join retains all candidate part IDs, mode masks, source hashes, confidence, observation counts and selected Afterlight group members from [#780](../base-v2/README.md). Its input digest differs on current main. Between its base and the merged tree #773 changed the notes UI and storage. Use the links as leads for #751 and #753. No physical ID is retired.
- A browser probe checks attached geometry for authored fittings across all four regions. It records full paths, counts, effective visibility, world transforms, draw ranges and position, index and instance buffer hashes. A missing pot or an altered merged batch must trigger review. Attached geometry alone cannot establish visibility from a particular camera. Compare the pictures for occlusion, materials, moving foliage and lighting. A changed digest alone is not an aesthetic verdict.

## Comparison limits for #754

System Chromium 156.0.8078.79 on a Linux x64 Intel Xeon Platinum 8573C, four logical CPUs available, ANGLE Mesa llvmpipe LLVM 19.1.7, Performance, midday, DPR 1. The collector ran at `3280b231`. The separate runtime digest was computed on that same revision. After three Eva → Elena → Eva journeys per profile without resets, use the following observed maxima only for a repeat on the same host. Investigate increases by alternating baseline and candidate. The software measurements cannot approve construction on phones.

| Profile | Cold ms | Pooled p95 ms | Worst warm trip p95 ms | Longest frame ms | Longest veil ms | Peak JS bytes | Max calls | Max triangles |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop 800 × 450 | 13,752 | 4,451.1 | 4,451.1 | 81,258.7 | 36,999 | 303,158,188 | 793 | 9,717,414 |
| Emulated touch 390 × 844 | 6,485 | 2,379.5 | 2,379.5 | 84,678.1 | 44,708 | 330,737,070 | 790 | 8,898,007 |

A new context measures navigation to two rendered frames. Start at E2 local −16.25 m facing 239.63°, pitch −10°. Hold W then S or the touch stick across the transition, release at handoff and wait for the destination. The first trip includes building Elena. Keep that trip separate from the two warm returns. Frame times exclude the first partial interval and use nearest rank. Calls and triangles sum all passes per rendered frame before taking independent maxima. Heap is the highest sampled end-of-leg JS value, excluding GPU memory.

**Continuity failed.** The veil interrupted both profiles. Desktop returned within 0.068 m and emulated touch within 0.126 m of the start. The 350 ms turn tap produced no desktop turn. Holding the key succeeded. Touch look and both saved-note reopens passed. There is no directed graph verdict here.

**Physical performance remains open.** The [device protocol](../whole-resort/devices.md) names iPhone 13 Safari and MacBook Air M2 Chrome. Neither is connected to this host. Before construction, the device reviewer must record three cold starts and the same three trips on each physical target, native DPR, browser and OS build, thermal state, worst warm p95, longest pause, memory if available, calls and triangles. Use zero visible interruptions and the published targets separately from these software figures. No handset limit is inferred. The additional `--certify` check must stay red without handset measurements.
