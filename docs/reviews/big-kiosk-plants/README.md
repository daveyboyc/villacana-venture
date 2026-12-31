# Big Pool · two plants at the kiosk

[Reservation](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8250300882) · [walk to the kiosk](https://daveyboyc.github.io/villacana-venture/pr-849/afterlight?cam=P2E&pose=-9.9,122.8,197,0&q=performance&t=midday) · [existing eight-category assessment and Elena controls](../big-gate-shower/README.md#whole-area-still-open)

[IMG_2762](../../../public/photos-ref/IMG_2762.jpg) shows a tall fan of broad green blades against white plaster, with a separate silver-grey mound in front on turf. The right edge of [2759](../../../public/photos-ref/IMG_2759.jpg) shows foliage above the wall and the low shrub by the grass. [2763](../../../public/photos-ref/IMG_2763.jpg) shows the other side of the kiosk and the turn to the fence. [2765](../../../public/photos-ref/IMG_2765.jpg) looks away towards the pool. These last two constrain the surroundings only.

## Placement limits

The [two Base records](../../../data/main_pool_lawn.json) under `lawn-white-rooms` stay **estimated**, with about 4 m uncertainty per [confidence](../../../data/confidence.json). The open discrepancies [listed for this feature](../../../refs/areas/main-pool.md) stand. The camera is a hand-set seed without calibration. To resolve the placement, obtain a measured diagonal from the north corner of 6364501UF1366S_part2 to each stem base and an oblique with the wall top, feet, door jamb and path edge visible together.

| Plant | Position x, z | Adaptation |
|---|---|---|
| lawn-strelitzia | −11.6, 128.4 | Reuse the bird_of_paradise model. At the Base uniform scale of 0.55 the fan can enter the registry corner. Turn it 200° and use 0.50 across and 0.75 vertically for the tall habit in 2762. Bed the root 20 mm into turf. |
| lawn-silver-bush | −11.1, 127.8 | Use the same looseShrub, seed 17, small leaves, six stems, grey palette and nominal 1.50 × 1.10 × 0.45 m dimensions as Base. |

No building, door, soil patch, border, access, ground, plant solid or path changes. These are soft planting on walkable lawn. The mainPool renderer follows the same family as its turf in P2 and J2. No edits to either selector.
