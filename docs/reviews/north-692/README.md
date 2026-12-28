# Gate hedge at the North Pool · #692

[IMG_3170](../../../public/photos-ref/IMG_3170.jpg) shows an uneven lower edge on the gate side. Short woody forks appear against dark earth above the white lip. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) checks the wider gate and sheltered planter. Neither is an exact match for the low diagnostic poses. Stem details and pruning heights remain provisional. The eastern shower is still awaiting the [lateral evidence](../../../data/photo_requests.json#L1494) in #626.

## What changed

In the first comparison the underside looked too open. The reviewer scored the lower and downward views 7.0 and 7.5. The corrective pass narrowed the cuts, filled the bright strip behind the stems and kept the rounded end clear. It retained the existing roots and branch tips, branched at varied heights and used the darker bark already present nearby. Only the gate planter gets finer, darker soil with reduced contrast on grit.

The mobile version omits some short sheltered leaves when grouping instances, keeping the original indices for shader variation. The geometry count measures main-camera work. It cannot predict sustained handset performance. A separate experiment grouping bounding boxes saved roughly 0.003 ms in the local CPU trial and did not justify the extra memory.

## Reproduce the direct checks

Use [pilot_H1.cjs](../../../scripts/pilot_H1.cjs) with PATIO=1, NORTH_REVIEW=1, PHONE=1 and FOLIAGE_STATS=1. Add the three diagnostic poses to gateViews in a temporary copy. The five fields give coordinates along and across GATE in metres, yaw, pitch and height above ground. The phone viewport is 390 × 844. Run both midday and golden light.

| Pose | GATE coordinates | Yaw | Pitch | Eye | Preset |
|---|---|---:|---:|---:|---|
| hedgeLow | −2.34, 0.68 | 235° | −9° | 0.69 m | Performance |
| hedgeStep | −2.34, 0.68 | 235° | −41° | 1.14 m | Performance |
| hedgeNose | −4.85, 2.35 | 152° | −4° | 0.69 m | Balanced |

The Performance run used hedgeLow, hedgeStep, hedge, stair and NP7 in that order. The Balanced run used hedgeNose alone. The before revision was b26eeff and the repaired runtime was 9df2f87. The [PR checkpoint](https://github.com/daveyboyc/villacana-venture/pull/693) records the final SHA and independent verification.

## Inspections

| Pose and light | Before | Second attempt (held) |
|---|---|---|
| hedgeLow · midday | ![Before hedgeLow midday](hedgeLow-midday-before.jpg) | ![After hedgeLow midday](hedgeLow-midday-after.jpg) |
| hedgeLow · golden | ![Before hedgeLow golden](hedgeLow-golden-before.jpg) | ![After hedgeLow golden](hedgeLow-golden-after.jpg) |
| hedgeStep · midday | ![Before hedgeStep midday](hedgeStep-midday-before.jpg) | ![After hedgeStep midday](hedgeStep-midday-after.jpg) |
| hedgeStep · golden | ![Before hedgeStep golden](hedgeStep-golden-before.jpg) | ![After hedgeStep golden](hedgeStep-golden-after.jpg) |
| hedgeNose · midday | ![Before hedgeNose midday](hedgeNose-midday-before.jpg) | ![After hedgeNose midday](hedgeNose-midday-after.jpg) |
| hedgeNose · golden | ![Before hedgeNose golden](hedgeNose-golden-before.jpg) | ![After hedgeNose golden](hedgeNose-golden-after.jpg) |

[Rejected low view](rejected.jpg) · The bright strip behind two exposed stems prompted a repair. Preserve this check when altering the hedge. The ten Performance images submitted 1,836 fewer main-camera triangles in total, about 0.009% less. Draw counts did not change.

**Parked after two rounds.** The second low inspection scored 7.8/10 in both lights. The strip and soil flecks cleared, but the path-facing stems still appeared too straight. Preserve the approved hedge on main. [Request](../../../data/photo_requests.json) north-pool-gate-hedge-forks asks for a pair of views from the path and stair.
