# Travel checks for #552

[Procedure](../../coverage/walk/README.md) · [Machine-readable observations](../../coverage/walk/report.json)

The before and candidate runtime are identical. There are no edits to scene, placement, restrictions or Base data in this audit. The comparisons concern what the browser probe can report. They confer no area completion or placement approval.

## Source photographs

| Full-size image | What it supports | What remains open |
|---|---|---|
| [IMG_2340](../../../public/photos-ref/IMG_2340.jpg) | Middle pool seen through a curved white gateway. Open iron leaf on the left, notices on the right, tiled approach and hedge beyond. | Camera is on the Eva side facing the pool. A view through the opening cannot establish seamless scene loading. |
| [IMG_2664](../../../public/photos-ref/IMG_2664.jpg) | The lane back towards the garden has a plain clay-tiled field, raised white borders with thick planting, shuttered openings and the gateway beyond. | The opposite end and lateral links to Patricia are outside this view. The nominal 0.67 m difference between paving endpoint and mapped axis is insufficient evidence of a physical gap. |
| [IMG_2334](../../../public/photos-ref/IMG_2334.jpg) | Reverse along the lane from the open double gate. The raised planted borders break beside the house fronts. | MP2's private side threshold is restricted by the current model. The photos do not establish the exact limit or a closed door leaf. |
| [IMG_2297](../../../public/photos-ref/IMG_2297.jpg) | The separate Dalí coastal gate has a black barred leaf between a white wall and a short pier with a wire fence beyond it. | A closed photographed leaf does not by itself establish restrictions on visitors or what happens during a crossing. |

## Browser evidence

Chromium 156.0.8078.79, 450 × 600, performance at midday, HUD on, field of view 78°, pitch −12°. Each entry below gives the camera, x and z in metres and yaw in degrees. The report contains the exact replay URLs, camera heights, keyboard samples and collision results. The browser reported no errors. This run measured four of 202 candidate edges across 232 nodes. The other 198 edges remain untested. The 22 Base destinations are an inventory only.

| Approach | Start | Observed travel and photo comparison |
|---|---|---|
| Eva [entry](eva-gate-forward-entry.jpg) → [exit](eva-gate-forward-exit.jpg) | MP2R −116.33460, 83.86361, 59.62675° | W entered Eva at −113.7197, 82.3311. S returned to Elena at −116.3023, 83.8447. Both legs have a transition defect. The floor changes by 6 cm. From the pool side the open leaf is on the right, consistent with reversing IMG_2340. The square opening and abrupt change from bare ground to lawn and hedges need review. |
| Silvia towards Patricia [entry](silvia-patricia-forward-entry.jpg) → [stop](silvia-patricia-forward-exit.jpg) | MP2R −111.87465, 127.73899, 148.55904° | W stalled at −111.0818, 128.9761, about 0.90 m short. The tile ends at bare terrain. IMG_2664 gives context for the lane but cannot confirm access at this end. Check registration and obtain endpoint evidence before connecting. |
| MP2 private control [entry](mp2-threshold-forward-entry.jpg) → [stop](mp2-threshold-forward-exit.jpg) | MP2R −122.26792, 110.73941, −121.44096° | W stopped at −123.3958, 111.4629 as expected. The break between planters resembles the frontage pattern in IMG_2334. The precise threshold remains unverified. |
| Dalí outward [entry](dali-gate-forward-entry.jpg) → [exit](dali-gate-forward-exit.jpg) | P2 −122.60561, 232.18811, −115.89365° | W crossed with a transition and a 1.84 m jump. The closed bars agree broadly with IMG_2297. Passage through that leaf needs review. |
| Dalí inward [entry](dali-gate-reverse-entry.jpg) → [exit](dali-gate-reverse-exit.jpg) | P2 −125.39439, 233.54189, 64.10635° | A separate W approach reproduced the transition and jump facing the parking area. This is a different gate from Eva. |

At both stops S returned safely. Neither opposite starting point was walkable, so both reverse directions remain unavailable. The report makes no one-way finding there.

For the Elena quality reference I inspected existing #548 controls at 2f653203. H1 and H9 show recessed doors and mats, H2 the white stepped ramp, H12 layered planting, H11 the kerb and drain, and H6 the grille. These are reused comparisons. The candidate has no changes under src, data or public from those controls. The four measurements above cover keyboard travel only. Touch and independent patrol checks are separate.

## Capture and classification

The source run used 9969d244e2a205cfdf770936c423367c76a99420 with visitor controls enabled. Earlier trials with a hidden HUD froze input. The capture counts distinct active frames so a long loading veil cannot exhaust the walking budget.

The raw JSON SHA-256 was `8049e65ec3f6c3fa1fb6e819ca02693798bfb6bccff7745b554a50086f8ecedf`. The report records its revision and input digest as `captureRevision` and `captureInputDigest`. I reapplied `classify` to each recorded direction and retreat and recomputed `oneWay` at ef4c51595932f5ff46c0099d0f28fea05988dfc2. The report's `revision` and `inputDigest` describe that classifier. The original timestamp and all traces are preserved. Serialized trace equality was checked against the raw run. No second capture was used for this change.

On the Eva outward leg 375 of 395 samples lacked support during the loading veil. All active samples had support. A transition still prevents a clean pass in each direction. All nine fixtures passed, including a long veil, a veil without mesh support and an active unsupported step.
