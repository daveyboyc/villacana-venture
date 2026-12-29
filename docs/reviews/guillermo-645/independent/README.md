# Independent check · Guillermo #645

Originals and browser runs from detached `f9cb834a9f7afc08658efb30509ddfd1663fe583`, before reading the builder’s report. Positions are east and south in metres. The [Elena reference](../../elena-standard/standard.jpg) sets the finish standard.

## What the photos establish

I opened the 1200 × 1600 originals. All eight positions in the [catalogue](../../../../refs/catalog.json) are phone locations with 2.3–4.7 m reported accuracy. They cannot fix a pair of edges to 30 cm. The photographs support a sequence of features, including two changes of direction. They do not establish the length of the missing stretch or permission to go through the gate.

- [2823](../../../../public/photos-ref/IMG_2823.jpg) and [2822](../../../../public/photos-ref/IMG_2822.jpg) show a small grate and round cover in octagons, then a change to squares **before** the transverse drain. A rectangular cover sits beside that drain on the house side. The low wall on the opposite side carries yellow flowers under broad leaves. [2488](../../../../public/photos-ref/IMG_2488.jpg) reverses the drain, raised edge and planted wall, looking inland past a lamp. There are no lane steps visible here. Do not connect pool steps to fill the gap.
- [2599](../../../../public/photos-ref/IMG_2599.jpg) shows a fan of tile cuts and small wall outlets. [2600](../../../../public/photos-ref/IMG_2600.jpg) and [2601](../../../../public/photos-ref/IMG_2601.jpg) show another fan and a triangular lawn strip as the path turns along the hedge. The fence closes the direct line to the sea. This is stronger evidence than extending the lane straight through the fence.
- [2602](../../../../public/photos-ref/IMG_2602.jpg) shows a pink apron, a keypad and a notice to keep the door shut. [2766](../../../../public/photos-ref/IMG_2766.jpg) shows the opposite face with white stripes, blue flowers and the shut iron leaf. These views do not show a continuous walk to the bend or establish visitor access.

## Reproduce

Run Vite on port 4647. From the repository root with the locked dependencies installed, set `GUILLERMO_OUTPUT` to a fresh scratch directory. Optionally set `ROOT` to the matching deployment with a trailing slash and `CHROME` to Chromium or a Mesa wrapper. The scripts adapt the [Silvia reviewer’s harness](../../silvia-644/independent). Reruns replace the corresponding files in the output directory.

```sh
dir=docs/reviews/guillermo-645/independent
node "$dir/check.cjs" keys touch visual
node "$dir/summary.cjs" keys touch
node "$dir/base.cjs"
```

Each movement trial begins with its own verified URL pose. The drain trial starts one metre seaward of the Jorge centreline. The gate trial starts two metres out from the gate on its normal. W/S or the emulated touch stick moves the player to the stop and back, without a reset. The visual comparisons separately set viewpoints. Each JSONL records actual player and camera positions, vertical FOV, light, tier and errors. Movement trace rows contain player xyz, camera xyz, walkability, floor Y, ray hit Y and mesh name. Rays use the matching Three module and local visible non-instanced surfaces within 28 cm above and below the ground. They cannot establish access beyond the sampled stretch.

## Lane comparison

At [J2D](visual-J2D.jpg), the left planter and right fork are identifiable. [The approach](keys-drain-in.jpg) shows a second transition to octagons. In 2822 and 2823 the last tiles ahead of the slot drain are square. At [the stop](keys-drain-stop.jpg) the player looks out onto grass where the house return, drain and white planter should continue to the tiled turn. The visible yellow planting ends abruptly. [Golden light](visual-drain-golden.jpg) confirms the same cut. Do not register that grass edge as the photographed drain. No continuous planter or supported turn is verified.

Using endpoints and about 10 cm spacing on each of the last two mapped segments, Jorge admitted 42/113 and 0/28 samples. These counts sample the approximate centreline, whereas the player trial follows a parallel line in the local Jorge frame. Different last positions across these two tests are expected.

## Gate comparison

[P2D](visual-P2D.jpg) shows the striped crossing, ironwork and white hood. The [midday](visual-gate.jpg) and [golden](visual-gate-golden.jpg) approaches show the pink path behind the closed leaf. The flowers, signs, keypad and detailed returns in 2602 and 2766 are missing or indistinct. The coast map admits the isolated P2E position while rejecting the gate centre, all 113 samples towards the bend and all 28 on the final segment. The [close view](keys-gate-stop.jpg) shows why the lawn behind the bars must stay separate.

## Candidate and field guide

I checked the candidate at `8c0e294`. The outside link is 1.45 m seaward of the gate centre on its normal, inside the interval walked in the independent 2 m trial. The builder’s [outside](../captures/outside.json) and [Jorge](../captures/jorge.json) traces start at the linked locations. The [inside trace](../captures/inside.json) is a separate trial. The three traces contain 175 supported samples with maximum floor discrepancy under 1 mm. The planter, deck, step, sill and inner path line counts agree with the diagnostic report. [Jorge’s grass gap](../captures/jorge-out.jpg) matches the independent replay. No runtime or layout data changed from the baseline.

The [guide](../../../../public/guillermo-645.html) was checked at `bd619b6` after adding 12 mm print margins. Run `node "$dir/guide.cjs"` with the same environment against a checkout containing the guide. I tested a static server on port 4650. The [320 px phone](guide-320.jpg) and [desktop](guide-1280.jpg) keep all three shot groups in order. [All six originals](guide.json) loaded at 320, 390 and 1280 px, without page errors or horizontal overflow. [A4 print preview](print.png) fits on one page with the access warning intact. The pairing of 2601 and 2602 correctly leaves their alignment open.

## Independent movement trials

| Trial | Drain progress | Gate progress | Supported samples |
|---|---:|---:|---:|
| [Keyboard 560 × 320](keys.jsonl) | 3.750 m | 1.448 m | 124/124 |
| [Emulated touch 400 × 530](touch.jsonl) | 3.749 m | 1.446 m | 160/160 |

Both modes stopped about 4.75 m seaward of the Jorge axis and about 0.55 m outside the separate gate. The [touch lane stop](touch-drain-stop.jpg) and [gate stop](touch-gate-stop.jpg) match the keyboard views. Every return passed within 11 cm of the starting position, with the touch player settling up to 30 cm beyond it. Maximum vertical ray residual was 9 mm, horizontal camera sway about 12 mm. Neither run logged a page or HTTP error. This is emulation, with no physical device verdict.

The summary checks the known gap at segment 3 and the closed sill. It also requires positive travel, support, the nominal extent on the open approach, and the return. For example, rejecting the entire Jorge approach would preserve both closed controls but fail the positive checks. A deliberate repair changing those extents would need fresh evidence and a revised baseline.

## Base and finish

At centre (−18, 129), [Layout](base-drain-layout.jpg), [Details](base-drain-details.jpg) and [Inspect lighting](base-drain-afterlight.jpg) show the tiled spine running between buildings towards the inner path. The adjacent lawn and pink path remain separate from the strip at the drain. The difference between Base and Afterlight is visible even before measuring the turn. The [three records](base.jsonl) show the same viewpoint and no errors. I stopped the extended run after these three captures as a second optional angle began loading. The replay script retains the checked angle only. The Base outline cannot establish exact widths, collision or the gate’s access policy.

[H1](visual-H1.jpg), [H9](visual-H9.jpg) and [H2](visual-H2.jpg) retain the arch and paired pots, individual door thresholds, patterned paving, steps and ramp. [H12](visual-H12.jpg), [H11](visual-H11.jpg) and [H6](visual-H6.jpg) retain the planted returns, drainage, steps and shuttered frontage. All six controls loaded without page or HTTP errors. Guillermo lacks that continuous kerb, planting and surface detail.

**Scoped pass for the field guide and diagnostics at 8c0e294.** The guide matches the source landmarks. Base coverage is unchanged. The known gap remains reproducible. I checked the summary with the unaltered keyboard log and a temporary copy with gate admission set to one. It rejected the synthetic opening and accepted the original. No placement, through access or Elena finish approval. Next obtain reciprocal scaled frames linking the slot, both wall returns and the gate apron. Preserve the distinction between a reachable entrance and a camera positioned inside it.
