# Independent audit sample · #568 / #610

I opened the full local originals and made new browser captures in a detached checkout at `8f9b709d54d23fda07313becd474bb18a760cb1f` before reading the submission. The only difference from `e7864e8db35273b346532285c575fde8fef3d629` was documentation. This review samples evidence for the gap register. It does not certify construction, measured placement, sitewide parity or phone performance.

## What must remain visible

- [2612](../../../../public/photos-ref/IMG_2612.jpg) places the pink walk beside a raised stone corner, wire fence, trees, signs and lamp. The reverse views [2613](../../../../public/photos-ref/IMG_2613.jpg) and [3067](../../../../public/photos-ref/IMG_3067.jpg) show the striped bollard at the grate, a kerbed white frontage and a raised platform opposite. Temporary bikes and sacks vary. [3069](../../../../public/photos-ref/IMG_3069.jpg) and [3071](../../../../public/photos-ref/IMG_3071.jpg) distinguish the **other**, narrow drain in the stamped walk beside rounded masonry and green railings.
- [2346](../../../../public/photos-ref/IMG_2346.jpg) and [2347](../../../../public/photos-ref/IMG_2347.jpg) show the planted Barraka lettering and boat to the left of a weathered green boardwalk, pots to the right, then parasols and sea.
- [2188](../../../../public/photos-ref/IMG_2188.jpg), [3033](../../../../public/photos-ref/IMG_3033.jpg) and the [northwest view](../../../../reference/web/south-pool-03-lawn-from-north-west.jpg) show a lawn enclosed by shuttered fronts and hedges, a curved raised flower bed, glass around water, safety fittings and a palm. These are context references. They do not locate the software transition or establish its height.

## Reproduction

Run Vite on 4668. Open the path in each JSON on localhost, taken from [walk/report.json](../../walk/report.json) forward replay. Chromium 156.0.8078.79 on Linux, software Mesa, DPR 1, midday, performance tier. Use W then S at 768 × 432 or touch the upper then lower part of the left joystick at 390 × 754 (Chromium mobile emulation, CDP touchStart/touchEnd). Keep heading fixed and hold through the region switch. Reverse on the same page without resetting. JSON shots give measured player and eye XYZ, lens and direction. Trace arrays give frame, player X/Y/Z, distance from start, region, walkability, loading text and page time in ms. An empty string during reverse can still indicate a veil. Null distance marks the switch.

In my [initial touch test](early-touch-lawn.json) I released on a browser animation callback limit. The [outbound](early-touch-lawn-out.jpg) and [reverse](early-touch-lawn-back.jpg) captures both showed “Opening the Paseo”. The player was stationary at rendered frame 28 during the reverse attempt. This reproduces an interruption, but cannot establish a one-way trap. I repeated the test waiting for the renderer to resume. The initial trace has only the first seven fields.

| Route and profile | Start → coast → return | Out / return distance from start (m) | Player Y change at switch (m) | Sample interval across switch (ms) |
|---|---|---|---|---|
| [Promenade keyboard](keys-promenade.json) | [Elena](keys-promenade-start.jpg) → [coast](keys-promenade-out.jpg) → [Elena](keys-promenade-back.jpg) | 3.008 / 0.224 | +0.593 / −0.576 | 27,193 / 1,003 |
| [Promenade touch](touch-promenade.json) | [Elena](touch-promenade-start.jpg) → [coast](touch-promenade-out.jpg) → [Elena](touch-promenade-back.jpg) | 3.328 / 0.160 | +0.593 / −0.576 | 21,786 / 221 |
| [Lawn keyboard](keys-lawn.json) | [Jorge](keys-lawn-start.jpg) → [coast](keys-lawn-out.jpg) → [Jorge](keys-lawn-back.jpg) | 2.858 / 0.075 | −0.286 / +0.364 | 19,195 / 2,175 |
| [Lawn touch](touch-lawn.json) | [Jorge](touch-lawn-start.jpg) → [coast](touch-lawn-out.jpg) → [Jorge](touch-lawn-back.jpg) | 3.180 / 0.136 | −0.287 / +0.368 | 16,328 / 1,291 |

All four returned without a reset. No fallback, walkability loss on sampled movement, page or console error or HTTP ≥400. **All eight legs fail continuity.** Each interval runs from the first moving flag to the first resumed sample. This differs from timing CSS visibility, varies with host contention and supplies no physical-device baseline. The jumps are measured player changes, with some horizontal travel. Within each approach the same test sees ordinary movement with no region switch or veil.

On the Picasso approach the tiled foreground ends at an empty patch, sea and blank side wall. The plank walk, sign, planted tiers and upper windows appear on transfer, then disappear in reverse. On Jorge, plain blocks flank bare lawn. The pool, rings, shutters, hedges, palm and curved raised bed appear together on transfer, then disappear on return. Ground remained visible in the settled views. Access alone cannot resolve the loss of scenery.

Additional desktop views used the named camera controls in a separate session. [P2F](keys-P2F-start.jpg) retains a striped post and dark cross strip but loses the detailed lane, kerbs and opposite platform. [B3](keys-B3-start.jpg), [B3A](keys-B3A-start.jpg) and [B3C](keys-B3C-start.jpg) show the green path, boat and simplified planter, with no comparable run of pots, shade structures or loungers. [L3P](keys-L3P-start.jpg) and [L3D](keys-L3D-start.jpg) retain the pool outline, ladders, rings, hedge masses and railings. The photo glass remains subject to the existing project exclusion. None of these angles settles measured placement. A matched, level Jorge station 39 view towards the pool, with both sides of the crossing in frame and a reverse shot, is still needed.

## Independent checks on the submission

Detached `f7e8abd170594a014135f9a000bc23bf0363b251` differs from the capture checkout only under docs. I ran the following from the checkout root.

~~~sh
npm run audit:coverage -- --base /workspace/scratch/zones/base605.json
node docs/coverage/whole-resort/register.cjs
node --test docs/coverage/whole-resort/register.test.cjs
~~~

Valid inputs, 19,319 rebuilt records, eight tests passed. I separately removed each of `from`, `to`, `forward` and `reverse` from one local copy at a time on Picasso/Paseo and south-pool/seaward-lanes, called `network` and restored the field. All 16 deletions failed. The unchanged network returned 232 junctions.

Across the 13 area files I counted 1,794 Base references to 849 distinct IDs. The full capture contributes 43 more, giving 892. The 946 authored references resolve to 574 IDs plus 811 outside the named lists. I counted 15,209 distinct local component keys before reconciling two obsolete card keys. The full capture has 16,808 components. The register retains 2,468 records solely tagged whole-resort. The walk file has 196 unknown edges, five public and one restricted, plus 22 unknown destinations. Along with ten views these totals reconcile. No parity or reachable destination approval follows.

The [device table](../devices.md) agrees with my nearest-rank recalculation across both trip legs for all six trips in [the raw profiles](../../views/baseline.json), captured at `a3943f8c` on `398e71d0`. Peak JS heaps round upward to 272.29 and 272.61 MiB. All 12 legs had a veil. The MacBook Air M2 and iPhone 13 thresholds are proposed. Neither was tested here.

## Decision after correction

I flagged misplaced Middle Pool instructions, including patio furniture in the southwest ramp task. The revised submission `1f9703a41453c348f970191cb62c0f2a090fa548` changes the briefs, tests and documentation only. I reran the full command sequence above and my 16 endpoint and direction checks. **Pass for the audit register and repair order.** Valid inputs, identical register and nine passing tests. The repaired #615–620 and #628–630 briefs now identify the relevant sites and photo evidence, including IMG_2333 for the ramp. #622 retains its L3C and IMG_2980 branch. I checked 85 distinct ranked issue links and rollback entries, 77 new and eight reused. The 62 distinct camera names in the briefs occur in the camera sources, including four generated W2 names. This was a local check of links and reservations. The coordinator checked GitHub issue state. Start with #569 subject to dependencies. The three Barraka issues remain on hold under #452 and #102.

**Negative control.** In a [separate run](keys-L3D.json) W from L3D stalled at the [pool edge](keys-L3D-out.jpg) after 6.42 m. Frames 89–92 held X/Z at −89.115, 190.861. S [returned](keys-L3D-back.jpg) within 0.19 m. The sample remained on walkable surfaces without a transfer or page error. This tests one protected line only.

**Coverage and finish.** The register preserves the Base ID set and the runtime is unchanged. No new physical equivalence, placement, Elena or continuous-access approval. The [standard](../../../reviews/elena-standard/standard.jpg) and desktop controls show the separate recessed doors and sills in [H1](keys-H1-start.jpg) and [H9](keys-H9-start.jpg), actual stepped levels and ramp in [H2](keys-H2-start.jpg), planted corner in [H12](keys-H12-start.jpg), path and level treatment in [H11](keys-H11-start.jpg), and framed garden lane in [H6](keys-H6-start.jpg). The sampled approaches lose entire façades, garden or beach furnishings during ordinary travel. Recheck both directions after any change. Keep the loading interval separate from a blocked route when counting movement failures.
