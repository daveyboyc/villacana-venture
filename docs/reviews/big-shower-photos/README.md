# Big Pool shower · photo comparison after #848

[Reservation](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8250981685) · [walk to the live wing](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2E&pose=-6.7,129.4,128,-9&q=performance&t=midday) · [inspect the draft](https://daveyboyc.github.io/villacana-venture/pr-852/afterlight?cam=P2E&pose=-6.7,129.4,128,-9&q=performance&t=midday)

Dave could see the shower after deployment but found it below the required standard. The live frames below are from the production site serving pilot-B2q76mKt.js, with the #848 shower present. Use the uncropped files for context and zoom in on 2761 for the metalwork and mosaic.

| Uncropped original | Production #848 | Candidate |
|---|---|---|
| ![2759 gate approach](../../../public/photos-ref/IMG_2759.jpg) | ![Live gate](live-2759.jpg) | ![Candidate for 2759](draft-2759.jpg) |
| ![2761 gate at right](../../../public/photos-ref/IMG_2761.jpg) | ![Live wing](live-2761.jpg) | ![Candidate for 2761](draft-2761.jpg) |
| ![3077 towards pool](../../../public/photos-ref/IMG_3077.jpg) | ![Live return](live-reverse.jpg) | ![Candidate for 3077](draft-reverse.jpg) |
| ![2766 from paseo](../../../public/photos-ref/IMG_2766.jpg) | ![Live exterior](live-outside.jpg) | ![Candidate for 2766](draft-outside.jpg) |

### Inspect the hardware at walking distance

[Open the oblique view in the unfinished draft](https://daveyboyc.github.io/villacana-venture/pr-852/afterlight?cam=P2E&pose=-6.7,132,93,-11&q=performance&t=midday). The metalwork is only a few pixels wide from the original approach. These closer checks use the same camera on the two builds. No close-up of the actual fittings was available. The controls, including their profiles and finishes, remain visual estimates.

| View | Production | Candidate |
|---|---|---|
| Close, aerial on | ![Live close](live-close.jpg) | ![Candidate close](draft-close.jpg) |
| Across wing, aerial off | ![Live side](live-oblique.jpg) | ![Candidate side](draft-oblique.jpg) |
| Low | ![Live foot](live-low.jpg) | ![Candidate foot](draft-low.jpg) |
| Apron to clubhouse | ![Live apron](live-3077.jpg) | ![Candidate apron](draft-3077.jpg) |
| From crossing | ![Live crossing](live-2766.jpg) | ![Candidate crossing](draft-2766.jpg) |

## What differs

- **Tile field and border.** The original top course has roughly 21 dark cells, including corners. The 16-column live grid makes the band about 6.3% of the width instead of about 4.8%. The strong repeating checks look blue-green and black in this shade. Use a quieter, warmer grey field with varied individual tiles, dark border cells and narrow light joints. Keep the photographed three-sided outline.
- **Panel and wall.** The original plaster strip above the tiles is about one tile high. The live margin looks wider. Bring the top closer to the existing cap and retain the buried foot. Keep the estimated Base centre, yaw and width. The live gate arch is taller relative to the wing, its plaster corners sharper and its opening plainer. The real short curved-top return masks part of the right border and lower panel. Its end and depth remain unverified.
- **Fittings.** In 2761 the centres are roughly 38% and 78% down the tiled face. The upper has a pale rim and central button. The smaller lower fitting has a dark projecting end. The identical metal pegs in #848 lose these differences. Use a raised upper ring and central button and a smaller lower collar and tip.
- **Head and riser.** The original bell spans about one seventh of panel width. The live cone covers about one fifth and sits high above the cap on a thick pipe. Thin the pipe, drop the bell on a longer neck and add the visible cylindrical lip and dark underside. Preserve the attachment and arm reach. The casing is bright at its edges in the photo and the underside is dark. Lighten the shaded metal and separate the dark faces. No running water.
- **Setting.** 2759 and 2761 show a continuous low clipped hedge in front of tall narrow fencing, a bin, bollard and lamp. The game shows sparse planting, a lighter railing and a bare path. The gate-side white walls and turf edge are incomplete. These remain open outside the shower edit.
- **Base and return.** In 3077 the pink strip meets a pink shower pad bounded by a narrow grating on two visible sides. The live return shows a truncated flat strip, and the close view exposes the aerial seam instead of that junction. The two visible corners do not give the hidden perimeter, falls or reveal where the short wall ends. 2766 shows blue-flowered plumbago outside, a layered arch and the red and white crossing. The exterior is much barer in the game. The outside face stays free of shower fittings.

## Evidence needed

Obtain one front view that includes the cap, both fittings, the foot, the entire grate and both jambs. Include a tile count or a measured tile pitch. Add an oblique along the wall that shows where the short return starts and ends, with the wall depth or gate width measured. A level from the plaster foot to each grate corner and the path junction is needed to establish drainage and the step. The Base flat tray would float in part of the existing grade. Neither it nor the hidden walls are extended here.

These are estimated details on the same [Base anchor](../../../data/main_pool_lawn.json), without survey or placement approval. The photos have no solved scale for this panel. The existing [whole-area assessment](../big-gate-shower/README.md#whole-area-still-open) stays open. Compare H1 and H9 for real depth and edge definition, H2 and H11 for the unresolved ground and drain contact, H12 and H6 for the missing planting. No alteration to the #806 pools, access, stair dependencies, no-glass decision or the separate #849 planting draft.

## Camera method

The frames use the live mobile renderer, performance, midday, 480 × 640, HUD off. Lens 67.32° vertical approximates the 1201.8 px starting focal length on a 1600 px frame. Close uses the usual 78° phone lens. The four originals are uncropped, as are the game captures. The comparisons use the built-in camera in a test tab, fixing its transform after player motion to avoid head bob. No post-processing, geometry changes or extra light in the test. For ordinary play the URL uses the game's phone lens.

These are approximate reconstructions. The [camera notes](../../../data/photo_poses.json) contain starting estimates, not solved poses. The 2759 composition keeps the initial x, y and z, with pitch and yaw adjusted to the arch and horizon. For 2761 move the diagnostic camera forward to reproduce the right-edge placement and angular size of the tiles. Neither seed is a legal P2 spawn. For those two shots the player stays on the inner gate apron and only the camera moves. Do not use these coordinates to extend the walk. There is no calibrated 3077 camera. The two returns bracket the direction of the wave roof and grass. Use the farther paseo angle for 2766 to compare the full crossing.

| Capture | x, z, yaw, pitch | Eye height |
|---|---|---|
| 2759 | −12.56, 119.9, 148.1, −12.4 | Seed world Y −0.76, camera only |
| 2761 | −13, 122.9, 112.7, −14.8 | Seed world Y −0.79, camera only |
| 3077 from apron | −6.7, 132, 344, −10 | 1.62 m |
| 3077 from lawn | −4.9, 131.55, 9, −9 | 1.62 m |
| 2766 gate | −1.6, 132.5, 243, −8 | 1.62 m |
| 2766 paseo | −0.4, 132.1, 239, −12 | 1.62 m |
| Close | −6.7, 129.4, 128, −9 | 1.62 m |
| Oblique | −6.7, 132, 93, −11 | 1.62 m |
| Low | −5.4, 130.2, 134, −21 | 1.06 m |
