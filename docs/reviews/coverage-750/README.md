# Before construction · protected Afterlight views

[Camera pairs by area](cameras.md) · [Base candidates](candidates.md) · [How to reproduce and measure](../../coverage/views-v2/README.md) · [Issue #750](https://github.com/daveyboyc/villacana-venture/issues/750) · [PR #786](https://github.com/daveyboyc/villacana-venture/pull/786)

The visitor scene is unchanged. The [capture manifest](../../coverage/views-v2/baseline.json) pairs the original controls with actual cameras in Base Layout, Base Details and Afterlight, each at midday and golden hour. Review the original alongside the three views before replacing anything. Keep disputed objects visible until independently resolved. No placement, photo, access, route or area grade changes.

## Six Elena controls

| Camera and original | What a replacement must preserve |
|---|---|
| [H1](frames/H1-afterlight-midday.jpg) · [IMG_2520](../../../public/photos-ref/IMG_2520.jpg) | Patterned walk, recessed thresholds, opposing windows, mat and two full pots before the arch. Look through to the gates. |
| [H9](frames/H9-afterlight-midday.jpg) · [IMG_2537](../../../public/photos-ref/IMG_2537.jpg) | Separate shutter, single door, grille, mat and double doors. [Layout](frames/H9-layout-midday.jpg) and [Details](frames/H9-details-golden.jpg) hit a wall. The four Base rows are blocked even when the wall has a gradient. |
| [H2](frames/H2-afterlight-midday.jpg) · [IMG_2459](../../../public/photos-ref/IMG_2459.jpg) | Three white risers alongside the red ramp and a continuous tiled landing. |
| [H12](frames/H12-afterlight-midday.jpg) · [IMG_2800](../../../public/photos-ref/IMG_2800.jpg) | Lamp, name tiles, layered fan palms and raised corner kerb. Foliage can mask the letters. |
| [H11](frames/H11-afterlight-midday.jpg) · [IMG_2286](../../../public/photos-ref/IMG_2286.jpg) | Drain across the foot of the ramp and steps, separate hedge and lawn edges. |
| [H6](frames/H6-afterlight-midday.jpg) · [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | Window and lantern on the lane, planting and a garden gate beyond. The long axis is a different view from the west passage. |

## Open investigations

**Cervantes at Miguel, #765.** [Saved camera](frames/note13-afterlight-golden.jpg) · [Low](frames/Miguel-low-afterlight-midday.jpg) · [Reverse](frames/Miguel-return-afterlight-midday.jpg) · [Approach](frames/H18-afterlight-golden.jpg) · [Interior](frames/H4-afterlight-midday.jpg) · [Return](frames/H5-afterlight-midday.jpg) · [Handoff](https://github.com/daveyboyc/villacana-venture/issues/746#issuecomment-8185423687)

[IMG_3094](../../../public/photos-ref/IMG_3094.jpg) places three covers beside the paving change, a potted palm inside the pier and a tall projecting grille above a reddish sill outside. The exterior still has a generated pair with plants in front. The visible end of the kerb lacks a transverse return. Keep W1 stations 28.24, 28.60 and 29.14 m and the four segment 4 side −1 plant stations in the manifest. [IMG_2541](../../../public/photos-ref/IMG_2541.jpg) shows the actual interior pairs, sign, pendant, pebble mat and bench. H4/H5 are essential where the Base camera looks through the building. Separate the clipped bay from the two storeys of registry edge 29. The planter length, reveal and heights remain unmeasured.

**Middle Pool north, #769 and #770.** [Saved patio](frames/note17-afterlight-midday.jpg) · [Base Details](frames/note17-details-midday.jpg) · [Opposite view](frames/note18-afterlight-midday.jpg) · [West](frames/hedge-west-afterlight-midday.jpg) · [East](frames/hedge-east-afterlight-midday.jpg) · [Across](frames/hedge-across-afterlight-midday.jpg) · [Handoff](https://github.com/daveyboyc/villacana-venture/issues/746#issuecomment-8184925551)

[IMG_2713](../../../public/photos-ref/IMG_2713.jpg) and [IMG_2332](../../../public/photos-ref/IMG_2332.jpg) show dark leaves under the first shallow arch. The hedge, chair and parasol hide the foot. Preserve the model's parasol, hedge, white wall and upper opening while investigating the small ground window. At edge 70 → 71, bay 0, storeys 0 and 1 share XZ. Base Details includes a generated window below a door, with a different small-screen variant. Keep the patio private. The opposite note points across paving. Retain the paired Base shower as unresolved. The North Pool shower meshes cannot answer #770. Check [H15](frames/H15-afterlight-midday.jpg) and [H16](frames/H16-afterlight-midday.jpg) for context.

**Other holds.** Keep #766 (lawn kerb), #767 (wall return) and #768 (paving joint) distinct. Revisit the twelve saved Afterlight notes at their own poses before closing any. The [Bolivia frontage](frames/Bolivia-details-midday.jpg) still faces [a close wall](frames/Bolivia-afterlight-midday.jpg) in Afterlight. Preserve that blocked pair. A distant rendering of a gate or a camera inside a closed boundary never verifies access. Keep #569 and its existing pool owner, both Guillermo approaches, Silvia and the Dalí gate under their existing holds.

## Rollback and maps

On `aa760321`, desktop and emulated touch each selected access and finish for all 13 areas (26 selections per profile) and found all 51 referenced originals in the map index. These checks verify navigation and reference availability. The notes and area audits supply the open questions.

Compare [H1](rollback/H1-afterlight-midday.jpg), [X3C](rollback/X3C-afterlight-midday.jpg), [Juan Gris west](rollback/JG-west-afterlight-midday.jpg) and [return](rollback/JG-return-afterlight-midday.jpg) with the [enabled views](cameras.md). The H1 pots and mat remain. The patio pergola drops out behind the trees. Check the [eight frames and receipts](rollback) with the following command.

```sh
node scripts/coverage/views.cjs --v2 --check --rollback --out docs/reviews/coverage-750/rollback
```

The first assertion expected all 18 sampled Elena meshes to survive. It caught the two light batches that the same [inheritance switch](../../../src/pilot/scene/streetLanterns.ts) intentionally removes. The revised guard requires both batches (6 and 12 instances) and all 38 pergola parts to disappear, and the other 16 sampled meshes to remain unchanged. All four cameras kept their eye level and walkability in both lights. A separate negative fixture removes the W1 pot. This is a camera and mesh control. It does not approve any path through the patio.

## Builder checks

Visual collection ran on `42d7e570`, followed by map and rollback captures at `aa760321`. The visitor runtime, datasets and three shared indexes match `db4f253f`. The [software timings](../../coverage/views-v2/README.md) use the same visitor runtime. The changes after collection affect the checks and records only.

| Check | Observed result |
|---|---|
| V2 frozen and collected checks | 71 poses × 6 images. Of 426 frames, 414 were captured, six blocked and six diagnostic. The collected frames match the copies stored here. The lawn and both deck poses fail the walkthrough standing test. |
| Negative and positive fixtures | Ten tests passed, including a wrong eye, wrong light, blank JPEG, hidden prop, duplicated prop, changed geometry, retained lamp and missing pot. |
| `npm run typecheck` and `npm --ignore-scripts run build` | Dashboard check, TypeScript and Vite passed. Large chunk warning remains. Skipped index-writing lifecycle hooks while #725 holds the slot. |
| `python3 scripts/check_placement_changes.py --base origin/main` | Passed. No geometry changes submitted for approval. |
| `python3 scripts/geometry_check.py --only source` and `--only scene --base origin/main` | 56 of 62 source checks passed with six known failures. 133 scene faults reported, zero new or worse. No baseline adjustment. |
| `npm run test:layout` | 21 routes in both directions, 482 segments, both gate states and material groups passed. No browser errors. |
| `npm run test:afterlight` | Elena, Middle Pool, joins, Eva, Jorge, South Pool, paseo and beach passed. Ten directed crossings and both closed Dalí returns succeeded. P2E remains cut off behind the private Guillermo gate. Picasso → Eva took 180,381 ms in this separate software walk. The #749 graph remains independent. |
| Protected controls | Six Elena views plus H8, NP1, NP6 and NP7 in both lights. Eight tests in `python3 scripts/test_review_north.py` passed. No scene or shared renderer edits to trigger the separate 120-frame production review. No new visual score. |
| `--v2 --certify` | Rejected the missing physical handset measurements. The loading veil appeared on 12 of 12 measured legs. No construction clearance. |

## Independent captures

A fresh reviewer used detached `aa76032147f559d33949553f5995ceef1056f266` on port 5875. The [32 independent images and camera receipts](independent) cover the six Elena controls and saved notes 13 and 17 in Afterlight, plus H1, H9 and both notes in Layout and Details, always in both lights. See the [PR discussion](https://github.com/daveyboyc/villacana-venture/pull/786) for the exact revision reviewed and independent verdict.

- Compare [H1](independent/H1-layout-midday.jpg) with [H9](independent/H9-layout-midday.jpg) and its [golden wall](independent/H9-layout-golden.jpg). Moving the blank H9 frame to H1 must fail even after recomputing the digest.
- [H11 in the shorter replay](independent/H11-afterlight-golden.jpg) is darker than [the full run](frames/H11-afterlight-golden.jpg). The drain, steps and ramp remain visible in the same places. H6 and H12 are context views. These images cannot establish a brightness regression or photographic pose alignment.
- Compare [Miguel](independent/note13-afterlight-golden.jpg) and [the patio](independent/note17-afterlight-midday.jpg) with their originals above. The same disputed features remain. These checks preserve the questions for the area owners.

All 32 camera records and sightline classifications matched their corresponding builder rows, including four blocked Base frames. Twelve JPEGs were byte-identical. The Base and Afterlight cameras use separate vertical datums. At H1 the two Y readings were 2.482 and 1.753 m, at H9 2.661 and 2.107 m, at #765 2.859 and 2.222 m, and at #769 1.795 and 1.623 m. Preserve those differences when interpreting occlusion.
