# North Pool · Performance review · #607

The comparison uses the approved North Pool and Calle Elena views on c626e67. Check the yucca, clipped hedge and flowers in IMG_3169 and IMG_3170 and the pool edge in IMG_2204. The mobile proxy is Chromium at 390 × 844 on the Performance preset. Main-camera triangle and draw counts exclude shadow and reflection passes. They cannot measure sustained phone frame rate or temperature.

[PR #608](https://github.com/daveyboyc/villacana-venture/pull/608) carries the exact review and deployment checkpoint. The spatial grouping uses 8 m cells and a 1 mm bounds margin. Both are provisional rendering choices. No physical dimensions or plant locations were inferred. Cells between the first and last visible cells stay in the draw. The Performance preset uses the same triangles for visible pieces, shadow passes receive the full batches and moving leaves keep their original instance order.

## Reproduction

Start Vite for each revision. With PILOT_BASE pointing at the local server, use this targeted sample in the same order on both revisions. Choose a fresh output directory each time.

```sh
NORTH_REVIEW=1 VIEWS=NP7,NP5,H17,H8,H10,stair,hedge PHONE=1 QUALITY=performance TIMES=midday PATIO=1 FOLIAGE_STATS=1 node scripts/pilot_H1.cjs ../gate-sample
```

Run [check.js](check.js) in the browser console on the local Performance NP7 view. It rotates a cloned camera through 24 angles, checks each excluded triangle against the six clip planes and checks that full ranges return after rendering and before shadows. For all gates run the [complete comparison](../../PILOT.md#north-pool-review). The standard traversal streams the scene in a different order, so compare like with like.

## Midday portrait sample

Across seven matching views the main camera submitted 11.64% fewer triangles with unchanged draw counts.

| View | Before | After | Draws |
|---|---:|---:|---:|
| NP7 | 3918666 | 3810850 | 249 |
| NP5 | 3415734 | 3259636 | 164 |
| H17 | 1485675 | 1069547 | 63 |
| H8 | 2088608 | 1696452 | 139 |
| H10 | 2135780 | 1785354 | 98 |
| stair | 3143997 | 2929635 | 189 |
| hedge | 1832110 | 1372196 | 77 |

| Reference | Before | After |
|---|---|---|
| ![IMG_3169](../../../public/photos-ref/IMG_3169.jpg) | ![NP7 before](NP7-before.jpg) | ![NP7 after](NP7-after.jpg) |
| ![IMG_2204](../../../public/photos-ref/IMG_2204.jpg) | ![H17 before](H17-before.jpg) | ![H17 after](H17-after.jpg) |
| ![IMG_3170](../../../public/photos-ref/IMG_3170.jpg) | ![hedge before](hedge-before.jpg) | ![hedge after](hedge-after.jpg) |
