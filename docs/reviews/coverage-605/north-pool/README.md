# North Pool · #564 verification after #603

I checked detached `978543ba6cad18ec9e36d04a329b568e08d7670e` against the [previous verification](../../../coverage/areas/north-pool/independent/renewed/README.md). The only change under `src` and `data` since `f07e5952` is the [gateway material](../../../../src/pilot/areas/NP1/index.ts) in merged #603. This check covers the effect on the documentary audit. No new rendering change, placement approval, complete visual score or access approval is proposed.

## Photo check

I reopened [IMG_3170](../../../../public/photos-ref/IMG_3170.jpg), [IMG_2204](../../../../public/photos-ref/IMG_2204.jpg) and [IMG_2205](../../../../public/photos-ref/IMG_2205.jpg) full size. Compare the [before](../../north-pool-step-edges/before-NP6steps-midday.jpg) and [after](../../north-pool-step-edges/after-NP6steps-midday.jpg) views with the new captures below. The three risers are pale with a narrow buff edge. Paving joints no longer continue down the cut faces. Close-up wear and hedge shape remain provisional. The photograph shows a partially shut gate and a trunk hiding part of the steps. The runtime shows both leaves open and a clearer stair sightline. The roof photos are subject references for the pool views.

| Subject | x, z | Yaw, pitch, vertical FOV | Desktop | Emulated touch |
|---|---|---|---|---|
| NP6 | −162.35, 22.56 | 170°, −8°, 55° | [Gateway](desktop-NP6.jpg) | [Portrait crops steps](touch-NP6.jpg) |
| NP6 turned toward steps | −162.35, 22.56 | 205°, −21°, 55° | [Steps](desktop-steps.jpg) | [Steps](touch-steps.jpg) |
| H17 | −170, 21.5 | 278°, −12°, 62° | [East lawn](desktop-H17.jpg) | [East lawn](touch-H17.jpg) |
| H8 | −183.1, 24.6 | 78°, −7°, 62° | [West deck](desktop-H8.jpg) | [West deck](touch-H8.jpg) |

The pump box, opposite stairs, rings, ladder and west frontage remain visible across the views. Both north posts remain in the scene graph. The east shower is still absent. The [earlier pump inspection](../../../coverage/areas/north-pool/independent/renewed/touch-low.jpg) and request for a lateral view remain relevant.

## Movement and boundary checks

Chromium 156.0.8078.79 with Mesa on port 4664, actual `/afterlight?cam=NP6&q=performance&t=midday&autostart=1&hud=1`. Same browser, successive [720 × 405 desktop](desktop.json) and [390 × 668 touch](touch.json) contexts. The scene canvas captures use the listed lens in both orientations. JSON records actual camera positions including sway. Each hero sets a new start. The short input checks use synthetic W/S or thumbstick events alternately for three frames, then two frames to coast. Each pair reverses without a reset. Variable frame timing can carry the player past the start. The independent route tests below use fixed 50 ms updates in a separate Player in the same browser world.

**Access finding for #568.** The blocked point (−164, 25) beside the flight does not establish that the gateway patio is excluded. From NP6 the player actually climbed the three steps, reached (−164.064, 26.180) and walked back to (−162.389, 22.641). The 23 samples counted in `rays[0].issues` trigger a diagnostic that counts either blocked positions or any nonzero ground. Replaying the same motion against [NP1's plan](../../../../src/pilot/areas/NP1/plan.ts) reproduced both endpoints and identified 58 level samples, 6 at 0.15 m, 7 at 0.30 m and 10 at 0.45 m, with zero blocked positions. This matches the [earlier gateway record](../../afterlight-gateway-patio/README.md). Retain the distinction between traversable geometry and permission to enter. Keep patio access unclassified pending evidence.

The short inputs produced movement in both directions at all three starts. Largest final offset was 0.318 m. Both contexts produced identical fixed-step probes, with no console, page or HTTP errors. H8 toward water stopped at (−182.474, 24.162), then retreated within 0.026 m of the start. The water centre and pump centre were blocked. The H17 lawn link and adjacent Elena gateway route both reached their targets and returned within 0.10 m on level ground. `node scripts/check_gateway_soil.cjs` and `node scripts/check_gateway_details.cjs` passed.

**Verdict for 978543ba** — pass for the affected evidence in #564. No regression observed in these views and controls. The earlier step-striping note is superseded by #603 at the main opening. Retain unknown access and the shower conflict for #568. The check used emulation and did not test physical phone performance or certify placement.

## Main changed again · #608 foliage

I repeated the visual checks on detached `92ede01e70d68ce258d17a2992fca9a3c67bed00`. Its only difference under `src` and `data` from the capture above is the offscreen draw optimization in `src/pilot/scene/foliage.ts`. Same daytime Performance settings, cameras and dimensions, plus a view of the planting in [IMG_3169](../../../../public/photos-ref/IMG_3169.jpg).

| Camera | Desktop | Touch |
|---|---|---|
| NP6 | [Landscape](foliage-desktop-NP6.jpg) | [Portrait](foliage-touch-NP6.jpg) |
| steps | [Landscape](foliage-desktop-steps.jpg) | [Portrait](foliage-touch-steps.jpg) |
| H17 | [Landscape](foliage-desktop-H17.jpg) | [Portrait](foliage-touch-H17.jpg) |
| H8 | [Landscape](foliage-desktop-H8.jpg) | [Portrait](foliage-touch-H8.jpg) |
| NP7 | [Landscape](foliage-desktop-NP7.jpg) | [Portrait](foliage-touch-NP7.jpg) |

NP7 uses x −165.09, z 18.70, yaw 165°, pitch −4° and FOV 60°. Its trunks, flowers, bin and hedge remain distinct. The trunk fan remains narrower than photographed. I found no newly absent trees or gaps in the hedge around the steps or opposite pool bank. Camera sway and water motion differ between frames. [Desktop](foliage-desktop.json) and [emulated touch](foliage-touch.json) repeated the four fixed-step route and boundary probes with identical results to 978543ba and zero errors. The short keyboard and thumbstick checks above were carried forward. **Pass for the affected audit views and probes after #608.** This limited comparison does not certify frame rate or a new scene build.

## Final combined report · #605 inputs

On detached `9b2d40521031b72f25a3c802f06d4a9773bfd6fc` over `398e71d0`, I ran `npm run audit:coverage -- --base /workspace/scratch/zones/base605.json --area north-pool`. Input validation passed. The new fingerprint is `193c8d3f9c5e5c25ab9b3a5976acfab630c7bc2ee8fb35d7c3a28823a8224918`. This revision changes no files under `src`, `data` or `public` relative to its integrated main. The only source changes since the #608 browser pass concern photo notes. I carried those browser results forward for the unchanged scene.

I compared the resulting JSON with `combinedReport` in `docs/coverage/areas/north-pool/inventory.json` from #564, merged by #597 at `c56ee4e7`. The historical inventory is unchanged. The refreshed whole-resort Base export has 16,808 components instead of 16,804 and two loaded banana models in place of two crossed cards. The input metadata, capture location, profiles and fingerprint changed. The North Pool summary, all 2,019 records, all 1,551 findings, gaps, walk data and visual findings match exactly.

**Final verdict — pass for the #564 audit evidence.** Zero of 120 Base features are signed off, no exclusions are recorded, and the sole destination `walk:pool-surround:north` still has unknown access. No edge rows establish a public route fraction. Keep access and Elena finish open, including the gateway patio access question and the missing east shower. This comparison does not certify a repair or grant placement approval.
