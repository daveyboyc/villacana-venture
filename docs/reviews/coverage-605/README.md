# Coverage after the North Pool step change · #605

[Base inventory](base.md) · [Earlier review](../coverage-594/README.md) · [Walk](../../coverage/walk/report.json) · [Views](../../coverage/views/baseline.json) · [Capture set](captures/)

The new step material in #603 changed shared runtime inputs. This audit uses the scene at `c626e675`. It leaves the scene, access classifications, placement evidence and area decisions untouched. The observations below test specific approaches and sightlines. Area coverage, finish and physical placement still need separate review.

## North Pool gateway

[NP6](https://daveyboyc.github.io/villacana-venture/afterlight?cam=NP6&t=midday) looks from the pool side. [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) shows a darker stone lip above each white riser, to the right of the curved bed. Compare the existing Balanced midday [before](../north-pool-step-edges/before-NP6-midday.jpg) and [after](../north-pool-step-edges/after-NP6-midday.jpg) from [the step review](../north-pool-step-edges/README.md). Repeated paving joints across the lip give way to a continuous mottled edge. The photo shows one leaf across part of the opening while the renders show both leaves swung out. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) shows how the yucca masks the flight from farther back. [IMG_3167](../../../public/photos-ref/IMG_3167.jpg) shows tiled edges near a different view towards the glass pool fence. Keep that finish separate. Exact wear, hidden patio limits and gate clearance remain unverified. The ten routine views include H6 from the lane, which cannot resolve the stair faces.

The two extra browser captures used midday Performance, HUD off, 1024 × 458 and DPR 1 on the same local server at `59ad2490`. Open the linked camera, wait for at least three rendered frames, then compare the actual camera in the browser. Both rendered at 62° and logged no page or HTTP errors. NP6 is authored at 55°, so the fresh image has a wider field than the earlier step review.

| Local browser | Photo | Actual X, Y, Z (m) · yaw, pitch | Observation |
|---|---|---|---|
| [NP6](NP6.jpg) | [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) | −162.35, 1.62, 22.56 · 170°, −8° | All three pale risers and the continuous darker edge are visible. The hedge ends inside the curved planter with more exposed soil than in the photo. |
| [H10](H10.jpg) · [open lane](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H10&t=midday&q=performance) | [IMG_3165](../../../public/photos-ref/IMG_3165.jpg) · [IMG_2974](../../../public/photos-ref/IMG_2974.jpg) | −157.55, 1.62, 31.29 · 330°, −7° | The arched opening, change from tile to stone and garden ahead fit the sightline from IMG_2974. The authored IMG_3165 shows glass ahead, grilles on both sides and signs on the right. H10 shows a tree, a plain right wall and notice on the left. Check the gate identity before treating these as missing details. |

The photo loop and wall checks ran for North Pool, Elena, Cervantes, Eva, middle pool, Picasso, Dalí, north and seaward lanes, south and main pools and paseo. North Pool has four solved cameras and 24 unresolved or limited ones. Its five wall gaps still require review. Keep [the west patio request](../../../data/photo_requests.json) `north-pool-gateway-patio-west` open for the second hedge gap and end of the wall.

## Walking probes

On the empty claim `185b5009`, Chromium 156.0.8078.79 used keyboard input at midday, Performance, HUD on, 240 × 180 and 62° vertical FOV. All 232 nodes, 22 destinations and route metadata match #594. Of 202 edges the default run sampled eight, leaving 194 untested. The outcomes and defect types match in both directions on every sampled edge. No page or HTTP error was recorded.

**All five public joins allowed return without a reset. None of the ten directions was uninterrupted.** No active step failed ground support. The ray could not establish support during 289 outward Eva samples and 58 outward Picasso samples beneath the loading overlay, previously 284 and 158.

| Crossing | Build change | Largest ground change out / back (m) | #594 out / back (m) |
|---|---|---:|---:|
| Eva gate | Elena → Eva | 0.0600 / 0.0600 | 0.0600 / 0.0600 |
| Picasso | Elena → Eva | 0.6434 / 0.6498 | 0.6434 / 0.6499 |
| Teodoro | Eva → Jorge | 0.0024 / 0.0028 | 0.0024 / 0.0028 |
| Lawn | Jorge → Coast | 0.2859 / 0.3611 | 0.2859 / 0.3702 |
| Promenade | Elena → Coast | 0.5935 / 0.5763 | 0.5941 / 0.5750 |

Every change over 25 cm occurred across builds. Hold W at [Picasso](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP2R&pose=-54.82054,47.81212,-120.37325,-12&hud=1&autostart=1&q=performance&t=midday). Local ground switched from −0.5658 to +0.0776 m at (−56.5547, 48.8284) without horizontal movement. Investigate the two local floor references before interpreting this as a physical step.

- Silvia stalled at (−111.0818, 128.9761), 0.896 m short of the Patricia target. The restricted MP2 doorway stopped the visitor at (−123.3958, 111.4629). Both allowed retreat and neither allowed an independent reverse start. [IMG_2664](../../../public/photos-ref/IMG_2664.jpg) and [IMG_2334](../../../public/photos-ref/IMG_2334.jpg) show raised beds flanking the tiled lane, the open double gate and stone paving outside it. They leave the Patricia junction and permission to enter the doorway unresolved.
- Dalí interrupted travel on both separate approaches. The longest stride was 1.837 m each way, previously 1.981 m outward and 1.837 m back. [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) shows a barred gate by the beach fence. Access remains unknown and the jump remains open.
