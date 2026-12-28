# North Pool gate planter · #701

[IMG_3170](../../../public/photos-ref/IMG_3170.jpg) shows the shadowed bed below the clipped hedge above the curved white lip. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) shows how little of the bed is visible on the approach. These are provisional material matches. The photographs do not measure the aggregate size, soil colour or shadow depth.

## Earth beneath the existing hedge

The default soil has isolated tan chips and white pebbles that look oversized at the planter lip. Mark only this soil face with material seed 3172, then reset the seed. Reuse three noise samples to break up the loam and fade the smallest grain with distance. Reduce ambient light under the existing stem row. The geometry and hedge remain as approved on b26eeff. No new material, texture fetch or draw is needed. The shader adds arithmetic, so measure actual handset cost separately under #573.

## Why the stems stayed put

[The earlier stem trial](https://github.com/daveyboyc/villacana-venture/tree/6409755/docs/reviews/north-692) scored 7.0 at the low angle. Its repair removed the bright strip but still scored 7.8 because two stems resembled parallel supports. Both versions are excluded. The [photo request](../../../data/photo_requests.json) north-pool-gate-hedge-forks asks for the first forks, soil and white lip from the path and stair. Keep [#692](https://github.com/daveyboyc/villacana-venture/issues/692) parked pending that pair.

## Direct checks

Run the existing [capture script](../../../scripts/pilot_H1.cjs) on Afterlight with NORTH_REVIEW=1, PATIO=1, PHONE=1 and FOLIAGE_STATS=1. Add the following poses to gateViews in a temporary copy. Each row is a diagnostic camera in the GATE frame, separate from the standard protected packet.

| Camera | Along, across (m) | Yaw | Pitch | Eye height | Preset |
|---|---|---:|---:|---:|---|
| hedgeLow | −2.34, 0.68 | 235° | −9° | 0.69 m | Performance |
| hedgeStep | −2.34, 0.68 | 235° | −41° | 1.14 m | Performance |
| hedgeNose | −4.85, 2.35 | 152° | −4° | 0.69 m | Balanced |

Use the order hedgeLow, hedgeStep, hedge, stair and NP7 for Performance and hedgeNose alone for Balanced, midday then golden light. Compare matching 390 × 844 frames with b26eeff. See the [checkpoint](https://github.com/daveyboyc/villacana-venture/pull/702) for the tested revision, independent scores and deployment.

## Planter comparison

| Camera and light | Before | After |
|---|---|---|
| hedgeLow · midday | ![Before hedgeLow midday](hedgeLow-midday-before.jpg) | ![After hedgeLow midday](hedgeLow-midday-after.jpg) |
| hedgeLow · golden | ![Before hedgeLow golden](hedgeLow-golden-before.jpg) | ![After hedgeLow golden](hedgeLow-golden-after.jpg) |
| hedgeStep · midday | ![Before hedgeStep midday](hedgeStep-midday-before.jpg) | ![After hedgeStep midday](hedgeStep-midday-after.jpg) |
| hedgeStep · golden | ![Before hedgeStep golden](hedgeStep-golden-before.jpg) | ![After hedgeStep golden](hedgeStep-golden-after.jpg) |
| hedgeNose · midday | ![Before hedgeNose midday](hedgeNose-midday-before.jpg) | ![After hedgeNose midday](hedgeNose-midday-after.jpg) |
| hedgeNose · golden | ![Before hedgeNose golden](hedgeNose-golden-before.jpg) | ![After hedgeNose golden](hedgeNose-golden-after.jpg) |

All twelve diagnostic frames retained camera settings, triangles and draw calls on the isolated material revision 8887a7c.

## Dependency and inventory checks

The isolated soil packet used ee90260. All 120 frames had the same triangle and draw counts as the approved #689 packet. The independent diagnostic review scored hedgeLow 8.2, hedgeStep 8.3 and stair 8.4 in each light. Concurrent #700 then changed planting along a different lane. Integration at 19c3c3b uses the same two material source files and includes #700 in its main baseline. The [coverage evidence](coverage/README.md) uses that combined runtime on 76dd5a6.

[Base](../../coverage/base/README.md) observed both supported plant-loading states. The first card run differed from the previous ledger in the order of ten of the 186 component IDs for cervantes-east-details. The sorted lists agreed and no other feature differed. That observation did not pass the strict ledger comparison and was excluded. A natural retry observed the loaded models. For the card observation, the local browser delayed the banana.glb response during Details. For the loaded control it waited for six banana meshes before the scan. The unmodified scans supply the new [inventory keys](../../coverage/report/inventories.json). For comparison only, hashing copies with the earlier input digest reproduced the entire corresponding key from #689.

| Observed state | Components | Earlier key prefix | New key prefix |
|---|---:|---|---|
| Two crossed cards | 16,804 | 548db6fe | 9e11074b |
| Two loaded models | 16,808 | d49d2972 | 595a50bd |

The [inventory summary](../../coverage/base/summary.json) uses the loaded state. The ordering difference can recur when models load concurrently. Preserve strict checking and inspect membership before accepting a new order.

The [combined observations](coverage/README.md) and register describe the runtime at 19c3c3b, before the coverage dashboard landed. After #695 the dashboard treats this snapshot as archived. To reproduce the register use the clean checkout at 9175c22 and the loaded Base variant. The final North Pool command is separate and runs on the integrated dashboard build. See the PR for its exact head and verdict.
