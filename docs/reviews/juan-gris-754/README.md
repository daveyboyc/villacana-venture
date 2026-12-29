# Juan Gris west patios · #754 and #756

Builder evidence for [#789](https://github.com/daveyboyc/villacana-venture/pull/789). Starting main `c054507e`, runtime `bcc32327`. This is a local comparison. No deployment, survey approval or access change.

## Eye height

Use the [lane](https://daveyboyc.github.io/villacana-venture/pr-789/afterlight?cam=JG3155&hud=0&q=performance&t=midday), [return](https://daveyboyc.github.io/villacana-venture/pr-789/afterlight?cam=JGREVERSE&hud=0&q=performance&t=golden), [tunnel tiles](https://daveyboyc.github.io/villacana-venture/pr-789/afterlight?cam=JGPATIO&hud=0&q=performance&t=midday) and [octagons](https://daveyboyc.github.io/villacana-venture/pr-789/afterlight?cam=JGOCTAGON&hud=0&q=performance&t=midday) on the unfinished PR preview. Fixed HUD-off diagnostic cameras keep the off-route poses out of the visitor menu. The usual pose guard is unchanged.

| Source or angle | Family disabled | Midday | Golden |
| --- | --- | --- | --- |
| [IMG_3153](../../../public/photos-ref/IMG_3153.jpg) | ![](off/IMG_3153-midday.jpg) | ![](on/IMG_3153-midday.jpg) | ![](on/IMG_3153-golden.jpg) |
| [IMG_3155](../../../public/photos-ref/IMG_3155.jpg) | ![](off/IMG_3155-midday.jpg) | ![](on/IMG_3155-midday.jpg) | ![](on/IMG_3155-golden.jpg) |
| Return | ![](off/reverse-midday.jpg) | ![](on/reverse-midday.jpg) | ![](on/reverse-golden.jpg) |
| Patio 5 | ![](off/dining-midday.jpg) | ![](on/dining-midday.jpg) | ![](on/dining-golden.jpg) |
| Patio 6 | ![](off/octagon-midday.jpg) | ![](on/octagon-midday.jpg) | ![](on/octagon-golden.jpg) |
| Patio 7 | ![](off/terrace-midday.jpg) | ![](on/terrace-midday.jpg) | ![](on/terrace-golden.jpg) |

[Enabled measurements](on/report.json) · [Disabled measurements](off/report.json) · [Original main](before/IMG_3153-midday.jpg). Each view uses the same XZ, bearing and pitch across toggles, 1.62 m above the relevant paving. The IMG_3153 pin is approximate, with no solved control points. IMG_3155 is a nearby composition to see the grille and step. Both repository photographs show the narrow lane, succulents to the left, high white wall, right grille and pergola planting. The model recovers the enclosure and foreground beds. The foliage is still thinner, with less overhead bloom, and the ground and plaster lighting remain simpler than the Elena junction. Neither photograph sees through the wall. All eight patios remain inferred. Furniture and planting are illustrative.

## Implementation and limits

- The [v2 inventory](../../coverage/base-v2/README.md) identifies producers. At runtime load those builders, never the 27 MB audit file. Base retains its existing modes. Structure has eight slabs in Layout, Details and small-screen Details. Both Details profiles have 15,216 observations including plant instances. Source observations count the unbatched source meshes once, excluding generated batches. They do not establish unique physical ownership.
- Juan Gris uses the Elena region's X3 node. The patio group shifts vertically by the existing −0.54 m B0 offset. The pergola builder already calls `x3Y` and gets no second shift. The initial edge-only triangulation bridged a hollow by 104 mm. Splitting the same rings and UVs along the survey facets in Afterlight keeps all 35 detail anchors within 1 mm of a slab by downward ray. This checks group anchors, not every chair foot.
- Six hopscotch and two octagonal slabs, eight furniture groups, 16 pots, four palms or citrus and seven climbers. The 14 selected wall and kerb records contribute 18 original solid strips, including both ends and seven partitions. No new floor joins the walking graph. Eight post footprints stay with the four pergolas. The authored Picasso mouth stays outside both families.
- The first standard-material trial produced WebGL errors because the second draw buffer lacked normals. The coast material binder supplies them. Patio groups use Base static batching. Small detail groups drop out beyond 65 m from their centre. Structure stays present. A first octagonal view was occluded by the house, so the camera moved inside the same bay. The first light comparison updated only settings. These captures dispatch the time control to update the actual sky.

## Add another family

In the destination region builder return a `base` from [baseLayer](../../../src/pilot/coverage/baseLoader.ts), as in [world.ts](../../../src/pilot/scene/world.ts). Use an identity-transform parent. Add one descriptor per independent inventory module, including its ID, optional vertical offset and a build callback. Use `standardMaterials: true` for ordinary Three materials. Supply the source structure, details, explicit support selection and matching solid rings. Put borrowed materials, textures and geometries in `shared`. Build into the staging scene so a rejected module leaves authored work intact. Only the active layer owns the added objects. Region changes release them after the destination loads, keeping the authored region cache.

Use `&disableFamily=juan-gris-west-patios` for a patio-only rollback. `&inheritance=off` disables the wider inheritance controls too. Neither toggle changes Base. The three-cycle test checks disposal and fresh mounts. A separate failing builder exercises partial cleanup, borrowed materials and solid isolation.

```sh
npm run dev -- --host 127.0.0.1 --port 4854 --strictPort
# Second shell, Linux with Chromium and Mesa
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3
node --test --test-concurrency=1 scripts/coverage/{baseLoader,juanGris,registry}.test.mjs tests/coverage/views.test.cjs scripts/coverage/protected/check.test.cjs
node scripts/coverage/westPatios.cjs layout-checks.local/on
node scripts/coverage/westPatios.cjs layout-checks.local/off --off
```

## Local rendering cost

Chromium on shared Linux software rendering, Performance tier, DPR 1, six frozen cameras in two lights. Each capture records the elapsed wait for a render callback after moving the camera. The first camera in each light includes shadow work. The 12-sample nearest-rank p95 is the maximum. These single, contended samples include cold compilation and pauses. They cannot isolate the loader's cost or establish a handset budget.

| Case | To two frames, ms | Longest callback wait, ms | Peak calls | Peak triangles |
| --- | ---: | ---: | ---: | ---: |
| Desktop 800 × 600, patio family off | 73,554 | 29,396 | 202 | 2,668,369 |
| Desktop 800 × 600, on | 90,396 | 24,585 | 469 | 2,999,228 |
| [Emulated touch 390 × 844](touch/report.json), on | 83,498 | 12,017 | 440 | 2,682,288 |

At the IMG_3155 angle, with the shadow map already updated, desktop increased from 91 calls and 448,119 triangles to 231 calls and 614,377 triangles. The first unbatched patio trial took 660 calls here. The direct three-cycle probe observed disposal of 512 geometries, 184 materials, 98 instanced meshes and two canvas textures per patio unload. Disposal events show resource release requests, not a GPU memory measurement.

[Touch lane](touch/IMG_3155-midday.jpg) · [Touch dining set](touch/dining-golden.jpg). Disabling only the patio family removed all eight slabs and preserved all 38 pergola IDs. All eight centres remained blocked in both configurations.

## Controls and hold

Re-run these with the same browser environment and a clean source tree. The subset uses the #750 fixture poses, signatures and camera and frame checks directly.

```sh
export VIEWS_MESA=1
node scripts/coverage/views.cjs --v2 --url http://127.0.0.1:4854 --phase afterlight --ids H1,H9,H2,H12,H11,H6,X3C,JG-west,JG-return --out layout-checks.local/control
node scripts/coverage/westPatios.cjs layout-checks.local/control --controls
node scripts/coverage/views.cjs --v2 --url http://127.0.0.1:4854 --phase afterlight --rollback --ids H1,X3C,JG-west,JG-return --out layout-checks.local/rollback
node scripts/coverage/views.cjs --v2 --check --rollback --out layout-checks.local/rollback
```

All nine Afterlight poses in both lights retained their camera, sightline status and walkability. All 18 Elena-region mesh records matched #750 including the buffers and transforms. The 38 pergola IDs matched. Full rollback passed all eight frames with zero pergola parts, zero inherited lamp batches and 16 unchanged authored meshes. The six authored Elena controls and Picasso entrance remain visible. Compared the same poses on the starting main and reviewed both lights. The frozen full check reports `stale capture H1` on unmodified main and this branch because the audit pins a previous runtime. It first refused an uncommitted working tree. No baseline or checker changed. This subset cannot certify all 71 cameras.

Typecheck, 18 targeted tests, placement change gate, source geometry (six known failures), scene geometry (zero new or worse), production bundle and Layout passed locally. Layout retried with Mesa after a SwiftShader screenshot timeout. Used `npm --ignore-scripts run build` to avoid index regeneration in prebuild. The photo loop tried to write the reference catalogue and stopped on the read-only filesystem. The branch contains no generated index changes.

The Evidence graph job regenerates three shared indexes because the placement context hashes renderer source. [PR checkpoint](https://github.com/daveyboyc/villacana-venture/pull/789) requests the slot after #785. Keep draft until the coordinator grants it and checks pass. Full #750 recapture, the repeated Eva gate performance journey, physical devices, exact-head North Pool review, independent verdict and deployment remain open. No whole-area parity claim.
