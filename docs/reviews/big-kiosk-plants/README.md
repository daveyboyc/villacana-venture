# Big Pool · two plants at the kiosk

[Reservation](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8250300882) · [walk to the kiosk](https://daveyboyc.github.io/villacana-venture/pr-849/afterlight?cam=P2E&pose=-9.9,122.8,197,0&q=performance&t=midday) · [existing eight-category assessment and Elena controls](../big-gate-shower/README.md#whole-area-still-open)

[IMG_2762](../../../public/photos-ref/IMG_2762.jpg) shows a tall fan of broad green blades against white plaster, with a separate silver-grey mound in front on turf. The right edge of [2759](../../../public/photos-ref/IMG_2759.jpg) shows foliage above the wall and the low shrub by the grass. [2763](../../../public/photos-ref/IMG_2763.jpg) shows the other side of the kiosk and the turn to the fence. [2765](../../../public/photos-ref/IMG_2765.jpg) looks away towards the pool. These last two constrain the surroundings only.

## Placement limits

The [two Base records](../../../data/main_pool_lawn.json) under `lawn-white-rooms` stay **estimated**, with about 4 m uncertainty per [confidence](../../../data/confidence.json). The open discrepancies [listed for this feature](../../../refs/areas/main-pool.md) stand. The camera is a hand-set seed without calibration. To resolve the placement, obtain a measured diagonal from the north corner of 6364501UF1366S_part2 to each stem base and an oblique with the wall top, feet, door jamb and path edge visible together.

| Plant | Position x, z | Adaptation |
|---|---|---|
| lawn-strelitzia | −11.6, 128.4 | Reuse the bird_of_paradise model. At the Base uniform scale of 0.55 the fan can enter the registry corner. Turn it 200° and use 0.50 across and 0.75 vertically for the tall habit in 2762. Bed the root 20 mm into turf. |
| lawn-silver-bush | −11.1, 127.8 | Use Base looseShrub, seed 17, six stems and the original nominal 1.50 × 1.10 × 0.45 m dimensions. The first pass looked black with white dots in shade. Use four times the leaf density, 65 × 45 mm cards and a silver-green core. |

No building, door, soil patch, border, access, ground, plant solid or path changes. These are soft planting on walkable lawn. The mainPool renderer follows the same family as its turf in P2 and J2. No edits to either selector.

## Matched public views

Mobile Chromium at 390 × 700 on Afterlight P2E, performance, midday. Main eb09e44 and candidate used the same walkable poses in x, z, yaw, pitch order, with the usual 1.62 m eye except where marked. The 2762 view uses the photo seed's horizontal pose and the game's walking height and lens.

| View | Main | Candidate |
|---|---|---|
| IMG_2762 · −9.9,122.8,197,0 | ![Before from lawn](front-before.jpg) | ![Fan behind silver leaves](front.jpg) |
| Gate return · −6.7,132,313,−7 · aerial off | ![Before from gate](gate-before.jpg) | ![Kiosk at left of return](gate.jpg) |
| Oblique · −9,126,229,−5 | ![Before across lawn](cross-before.jpg) | ![Stems and separate low shrub](cross.jpg) |
| 1.06 m eye · −9.4,129,295,−15 | ![Low before](low-before.jpg) | ![Low after](low.jpg) |

The green fan remains smaller against the tall registry block than in 2762. The actual white return and louvred doorway are unresolved. The abrupt aerial and lawn joins are visible in the baseline too. No correction to those surfaces, the nearby path, the gate shower or the surrounding walls here.

## Verification

Run [contact.js](contact.js) on the Vite P2E page. It checks visible ancestry, the number of beds, the nearest non-plant surface at each anchor, vertex clearance against both registry faces and root contact with the draped turf in both aerial states. Check the plain side of the kiosk as a negative control. For the strelitzia, clipping all 2,420 triangles of the transformed GLB against the intersection of the two wall half-planes returned zero intersections. The [gate fixture](../big-gate-shower/check.mjs) exercises approach and return on each side of the private boundary.

Coverage remains partial. Walkability and existing closed boundaries are preserved. Elena finish remains incomplete. The [existing comparison against H1/H9/H2/H12/H11/H6](../big-gate-shower/README.md#matched-phone-captures) still applies, particularly the missing structure and planting depth at the lawn edge. This is a two-plant comparison only.

In both states the top surfaces under the two plants were main-deck-surround at −2.010 and −2.048 m. The deepest sampled root vertices reached 27 and 16 mm below those local triangles respectively. No dependence on the hidden aerial for support. The location estimates, crown height, leaf density, fan angle and shade response remain subject to independent review.
