# Before construction · protected Afterlight views

[Camera pairs by area](cameras.md) · [How to reproduce and measure](../../coverage/views-v2/README.md) · [Issue #750](https://github.com/daveyboyc/villacana-venture/issues/750) · [PR #786](https://github.com/daveyboyc/villacana-venture/pull/786)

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
