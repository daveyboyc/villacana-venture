# Calle Elena · entrance at note 6

[The original upload](https://github.com/daveyboyc/villacana-venture/tree/2a6394db/feedback/play-notes/2026-12-24T20-23-47Z_elena-north_fklb) compares the model to the finished walkthrough. [The first repair](../elena-north-notes/README.md) established the wall lantern and beds. It left a short upper bracket in Base and separate round shrubs under it. [IMG_2806](../../../public/photos-ref/IMG_2806.jpg) and [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) show the projecting lamp, ironwork and the planted edge.

## Saved camera in Base

| Before | Shared fittings and planting |
| --- | --- |
| ![Original upper mount and ball shrubs](before.jpg) | ![Scrolled iron and planted return](after.jpg) |

The [shared profile](../../../src/elena-portal-profile.ts) now defines the lamp body, curled support, two strap heights, thirteen root stations and branching pattern for both scenes. Base extends the straps around its recessed pier and uses simpler leaves. Afterlight retains its original light, materials and random sequence. The profile and mounting lengths are provisional estimates. The scope is the reported entrance. The rest of the resort still has differences between the two renderers.

## Reproduction

Run `node scripts/test_elena_notes.cjs` for planting clearance, supports and pier contacts. For Base, use the embedded comparison harness from [coverage views](../../../scripts/coverage/views.cjs) in Layout and Details. Reproduce the upload with a 1440 × 652 viewport, 70° vertical field, X −155.194622, Z 34.839982, yaw 179.42° and pitch −5.992° looking down. The 1.6 m eye height gives Y 2.3342 m on the Base terrain. Compare Afterlight at the same position relative to its local floor. Use the PNG aspect and saved camera rather than the overview link. See [PR #740](https://github.com/daveyboyc/villacana-venture/pull/740) for independent evidence, full gate results and deployment.

| Afterlight · midday | Afterlight · golden |
| --- | --- |
| ![Midday](note6-midday.jpg) | ![Golden](note6-golden.jpg) |

The registered arch and vegetation across the lane remain different in the two scenes. A shared lantern and planted return do not give identical scene geometry.
