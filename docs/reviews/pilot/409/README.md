# #409 · Cervantes and Eva · Fill beds and connect canopies

Pilot worker D3, from 385862338003596c04393039df85d6e650ecd946 on pilot/issue-409. Planting detail within the two existing gardens. Coordinates below use [W1 stations](../W1/README.md) or [W2 stations](../W2/README.md) in metres. Layout, elevation, player bounds and B0 and Dalí joins are unchanged.

## Evidence

[Matched comparison](views.jpg) with the original pilot on the left and the revised garden on the right. The IDs link to repository web copies. The comparison uses the established estimated cameras at 1.62 m eye height and performance quality. The first five rows use midday light.

| Photo | Station, offset, yaw, pitch, vertical FOV in degrees | Reading and response |
| --- | --- | --- |
| [2468](../../../../public/photos-ref/IMG_2468.jpg) | W1 28.9, +0.5, 236, −11, 78 | Opposite the porch, broaden the individual striped fans while keeping the banana and finished planter return. |
| [2274](../../../../public/photos-ref/IMG_2274.jpg) | W1 16.7, +0.18, 59, −8, 78 | Add leaves down the lower forks, fill the trained crown and leave visible white wall in between. |
| [3090](../../../../public/photos-ref/IMG_3090.jpg) | W1 11.76, −0.12, 60, −10, 78 | Raise the near shoulder of the bed at 12–14 m. Retain the sign return and paved crossing. |
| [2549](../../../../public/photos-ref/IMG_2549.jpg) | W2 21, 0, 239, −11, 68 | A leaning broadleaf above a planted lip. Raise the upper leaders, widen the leaf sprays and leave ironwork visible. |
| [2706](../../../../public/photos-ref/IMG_2706.jpg) | W2 4.2, 0, 59, −13, 68 | Increase box edging and vine cover. Preserve earth behind the box and breaks at private entrances and the public fork. |

[W1 aerial](../W1/plan.jpg), [Layout](../W1/inspect-layout.jpg), [details](../W1/inspect-details.jpg), [profile](../W1/levels.csv), [W2 aerial](../W2/plan.jpg), [Layout](../W2/views/inspect0.png) and [details](../W2/views/clear1.png) bound the work. These archived Inspect pairs describe the reference model. Neither aerial nor lane photography establishes individual branch depths. No solved reciprocal controls, held-out residual or placement approval. Reviewer A passed coverage, existing layout, levels and filler at da2be5a784683b6dba794b784fcd6133785c3300 for detail only.

## Reproduction

Run against Vite with PILOT_BASE and PLAYWRIGHT_CHROMIUM_EXECUTABLE set. Repeat captures on the starting revision for the left column, adding the argument `before` to the W1 command.

```sh
node scripts/pilot_409.cjs
ONLY=2468,2274,3090,rim,planterEast node scripts/pilot_W1_views.cjs /tmp/409 midday
PREFIX=409- node scripts/pilot_W2_views.cjs 2549 2706 88
TIME=golden PREFIX=409-gold- node scripts/pilot_W2_views.cjs 2549
node scripts/pilot_W2_route.cjs
node scripts/pilot_D2.cjs
node scripts/pilot_elena.cjs
npm run test:layout
```

The geometry test uses the emitted indexed meshes at densities 0.5, 0.8 and 1. Each distinct basal midrib point must lie within 20 mm of bark or root directly in one of the two Eva strap-leaf beds. This proximity check catches detached sprays but cannot prove the parent of every branch. A second check requires all leaf and stem vertices below 1.87 m above lane grade to clear the centreline by 0.8 m. It caught low fan and cycad tips and trailing porch and gate shoots. The revised geometry retrains those at their attachment points. The underside views supplement the automated check.

The sixth row shows Eva’s underside at s16.6, yaw 350°, pitch +47° and the porch at s26.2, yaw 96°, pitch −13°. Use the W2 views script with those poses inserted alongside 2706, at offset 0. The seventh row shows 3090 and 2549 at golden hour. The extra downward porch check is s27.1, yaw 122°, pitch −41°. The original PR #377 camera presets W1E and W2-2549 are useful for navigation but may use a different crop.

## Findings and review

* Reviewer A held 54f1ac3 for an out-of-pocket porch root. At 50dfd98 it reached the soil but the wall concealed the cane, leaving disconnected tips. The final shallow sprays run in front of the wall, rooted at s27.60, c0.94, y0.94. The test now checks a bark edge crosses the pocket soil and no low cane or leaf vertices enter the wall or coping.
* The three density presets produced 40,545, 67,116 and 67,431 distinct basal points across both gardens, no support misses and minimum lateral clearances 0.864 m (W1) and 0.869 m (W2). These figures cover the garden modules only. An individual silhouette can still lose subpixel twigs against bright plaster.
* The five published photos are useful for order, foliage layers and the street-facing outline. The exact species, pruning date, crown height and hidden roots remain estimates. W1 and W2 owners should obtain perpendicular level views from opposite the western cycad and Eva grille, including kerb and wall top, for the next comparison.
* [Dalí #389](https://github.com/daveyboyc/villacana-venture/issues/389) owns the distant, repeated rounded crowns still visible beyond the lane exits in rows 1 and 4. See the overlapping instanced crown clusters in [D2](../../../../src/pilot/areas/D2/index.ts). Compare the reverse approaches after replacing the clusters with branched silhouettes. These trees are outside W1 and W2.
* Keep both lanes provisional. No change to openings, levels, collision, audio, water or camera list. Physical phone performance and sustained frame times remain untested.

## Publication checks

Reviewer A passed provisional detail at e7a03bf3307904dc8a863de796e7007c9a958e56 after retesting both porch angles. A calibrated view across Eva’s crown would improve the depth estimate.

| Check | Result |
| --- | --- |
| Source checks for Dalí threshold, Eva lane, Silvia tunnel and Paseo wall | Pass. No source, threshold or survey edit. |
| W1 midday | Both directions and grille limits passed. Worst floor difference 0.000003 m. Sound toggle restored and Save still downloaded. |
| W2 | 735 crossing checks, maximum difference 0.006992 m. Start and end counts 20/69/15. |
| D2 and Elena | Dalí 1,906 samples and two loops, 6,746 player steps. Elena controls and boundaries passed. |
| Build and placement | Production build passed with the existing chunk-size warning. Generated inventory changes restored and placement gate passed against origin/main. |
| Layout | Stops at the [existing South Dalí check](../W2/README.md), 0.16 m rise vs 0.05–0.12 m. This is the same failure recorded in the PRD. The pilot garden edits do not affect that slope. Leave follow-up to the reference model owner. |

Reviewer B passed construction and integration at e7a03bf3307904dc8a863de796e7007c9a958e56 against 385862338003596c04393039df85d6e650ecd946. B independently reran the six garden checks, Eva’s six traversals and Dalí’s two loops, then checked midday and golden images. The strongest remaining improvement is the Dalí crown handoff above. Independent C reviews the subsequent combined pilot revision and CI in the PR.
