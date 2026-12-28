# Device budgets before construction

Start at [Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2&t=midday&q=performance&pose=-114.4797,82.7765,239.63,-10) and cross to the middle pool and back three times in the same session. Also repeat at [the promenade](review.md) and the Jorge lawn. Keep the first trip separate from the two warm returns. On each device record browser and OS build, GPU, viewport, DPR, cold navigation to first usable input, frame intervals, longest pause, veil, peak memory where measurable, end pose, sustained movement and Note response. Retest after ten minutes of travel to expose throttling. Record an unavailable counter as unknown.

## Physical targets for #573

| Target device | Browser and Performance tier | Warm frame p95 | Cold load | Longest transition frame | Peak memory |
|---|---|---:|---|---|---|
| MacBook Air M2 | Chrome, 1440 × 900 target, native DPR | ≤16.7 ms | ≤1.00× baseline | ≤1.00× baseline | ≤1.00× baseline |
| iPhone 13 | Safari, portrait 390 × 844 target, native DPR | ≤33.3 ms | ≤1.00× baseline | ≤1.00× baseline | ≤1.00× baseline |

These are proposed targets. Neither physical device was measured. Before a change, establish a same-device baseline at the parent revision on a fixed network and thermal state. Use the slowest of three cold starts, the worst per-trip warm p95, the longest frame and peak measured bytes. Investigate any increase by alternating parent and candidate on the same device. Keep both measurements. Require zero visible loading interruptions, lost contexts, missing ground, dropped sustained input and reset poses on every leg. These controls apply even if all times meet budget. A short tap also needs a separate response check. Preserve feature coverage, reflections, planting, labels and shadows during optimisation.

## Software rendering baseline

[Recorded profiles](../views/baseline.json) on main `398e71d0` used Chromium 156.0.8078.79 with Mesa llvmpipe at DPR 1 and midday Performance. Durations below are milliseconds. Each cell in the trip columns shows median / nearest-rank p95 / maximum. Use these observed maxima as comparison limits only on the same host under comparable contention.

| Profile | Cold | First | Warm 1 | Warm 2 | Longest veil | Peak JS heap |
|---|---:|---|---|---|---:|---:|
| Desktop 800 × 450 | 22,011 | 340.4 / 123,531 / 123,531 | 355.2 / 4,585.3 / 4,585.3 | 528.3 / 4,233.6 / 4,233.6 | 45,004 | 272.29 MiB |
| Emulated touch 390 × 844 | 10,725 | 219.8 / 8,988 / 91,858.3 | 413.8 / 2,060.1 / 2,883.5 | 582.1 / 6,231.1 / 6,371.8 | 37,448 | 272.61 MiB |

**Continuity failed on all 12 legs.** Touch p95 hides a 91.86 s stall. The previous [software screen](../views/README.md) flagged heap above 265 and 266 MiB. Both profiles exceed that screen. Repeat in isolation before attributing the increase to the scene. JS heap excludes GPU memory. Preserve the raw samples and the [control and photo review](../../reviews/coverage-605/README.md). Never use these software timings to approve a phone.
