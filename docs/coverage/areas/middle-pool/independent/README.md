# Independent review · Middle pool · #562

Detached `3c280aa9e625d02485e10c0ccf531b6fb061d03e`, compared with merge base `887b0b19a7525c8add2d1f790d7bdfcdfeee1fbe`. Only this area's audit directory changed. Base and Afterlight retain the same runtime before and after. No placement approval or new geometry.

## Reference review

Opened the [six Elena controls](../../../../reviews/elena-standard/standard.jpg) and the originals below before reading the audit conclusions. The controls show how paving, thresholds, kerbs, drains, recesses and planting should hold up at close range. Camera matches here compare subjects and approaches, with estimated sightlines.

**Fork and raised west edge** [IMG_2331](../../../../../public/photos-ref/IMG_2331.jpg) · [IMG_2332](../../../../../public/photos-ref/IMG_2332.jpg) · [IMG_2713](../../../../../public/photos-ref/IMG_2713.jpg) · [IMG_2714](../../../../../public/photos-ref/IMG_2714.jpg) → [H15](H15.jpg) · [fork](fork.jpg) · [MP1](MP1.jpg) · [MP1R](MP1R.jpg) · [low](low.jpg)

**Pool and south path** [IMG_2195](../../../../../public/photos-ref/IMG_2195.jpg) · [IMG_2244](../../../../../public/photos-ref/IMG_2244.jpg) · [IMG_2245](../../../../../public/photos-ref/IMG_2245.jpg) · [IMG_2679](../../../../../public/photos-ref/IMG_2679.jpg) → [H16](H16.jpg) · [desk-east](desk-east.jpg)

**Eva landing and ramp** [IMG_2333](../../../../../public/photos-ref/IMG_2333.jpg) · [IMG_2248](../../../../../public/photos-ref/IMG_2248.jpg) · [IMG_2710](../../../../../public/photos-ref/IMG_2710.jpg) · [IMG_2711](../../../../../public/photos-ref/IMG_2711.jpg) · [IMG_2712](../../../../../public/photos-ref/IMG_2712.jpg) → [H20](H20.jpg) · [W2-2710](W2-2710.jpg) · [desk-eva](desk-eva.jpg)

**South gate and bench** [IMG_2334](../../../../../public/photos-ref/IMG_2334.jpg) · [IMG_2335](../../../../../public/photos-ref/IMG_2335.jpg) → [MP2](MP2.jpg) · [MP2R](MP2R.jpg)

## Independent checks

- `npm run audit:coverage -- --base /tmp/base551.json --area middle-pool` returned valid inputs, 0/75 matched, 0/2 public directions, 2 unknown access, destinations unassessed, 1,195 findings. D measures submitted evidence. A zero does not establish physical absence.
- `PILOT_BASE=http://localhost:4662 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/mesa-chromium node scripts/pilot_MP1_route.cjs` passed 1,143 samples with 0 failures. Maximum surface discrepancy 5 mm. All five bank sections rose from 0 to 0.50 m.

## Browser method

Chromium, Mesa, `/afterlight?cam=H15&q=performance&t=midday&autostart=1` on port 4662. [Desktop](desktop.json) at 720 × 432 and [emulated touch](touch.json) at 390 × 760. Each pose array gives player x, z, ground height, walkability, actual camera x, y, z, heading, pitch and vertical field of view in degrees. Captures use the app canvas with exposure reset. The 50 ms frame driver skips drawing between checkpoints while the page's own input and collision loop runs. Each run starts at a separate test position. W then S, or opposite stick presses via Chromium touch events, move out and back without repositioning during a run. Each leg includes ten settling ticks. The trace key `glass` tests the water boundary. The photographed glass is intentionally omitted per the [reference register](../../../../../refs/areas/middle-pool.md).

### What the photographs support

- H15 and MP1R show a grass fork and stone paths. The raised white edge is recognizable, but the brown shoulder against the west flight reads as a sharp triangular cut. The treads look terracotta, unlike the rough stone in IMG_2331. Vegetation is sparse around the rounded return compared with IMG_2332 and 2713.
- H16 retains lobed water, coping, rails and a life ring. The bright blue water alone cannot establish the position or detail of submerged steps, depth markings or the twin showers. IMG_2244, 2245 and 2679 show denser planting and a more varied backdrop.
- H20 clearly separates the ramp from three risers. The broad bare patch left of the ramp should be checked against the continuous hedge in IMG_2333. The coarse pebble edges and stone texture in IMG_2712 are much less distinct in the render.
- W2-2710 has open leaves and flowers, but lacks the dense planting and legible notices of IMG_2710. MP2 and MP2R show the planted tiled lane with no enclosing gate like IMG_2334. The close tile panel from IMG_2335 is not established from these angles.
- The submitted [Base MP2 Details](../captures/MP2-details.jpg), [H20 Layout](../captures/H20-layout.jpg) and [MP1 Layout](../captures/MP1-layout.jpg) show the gate leaves and flanking retaining faces that are absent in my captures. The [west return](../captures/west-midday.jpg) agrees with my fork check. The builder's `probe.cjs --check` passed against my local D output.

### Route observations

The west flight and Eva ramp are the controls for a false blockage. They must climb and regain deck level. A sustained push along the stone branch east of MP2 should expose the existing stop short of (−125.27, 100.65). This branch is separate from the east Eva region transition. The protection test drives H16 toward the ladder, then backs away toward the planter. The ladder can stop movement before water collision, so this does not isolate the water rule.

| Input | West climb and return | Eva climb and return | South path stop | Ladder stop |
|---|---|---|---|---|
| Desktop | [4.97 m to +0.50 m](desk-west.jpg), back within 1 mm | [4.76 m to +0.516 m](desk-eva.jpg), back within 1 mm | [−126.982, 101.697](desk-east.jpg) | [−135.150, 92.720](desk-glass.jpg) |
| Touch | [4.38 m to +0.50 m](touch-west.jpg), back within 1 mm | [4.19 m to +0.511 m](touch-eva.jpg), back within 1 mm | [−126.970, 101.717](touch-east.jpg) | [−135.100, 92.513](touch-glass.jpg) |

Both devices stopped after about 0.63 m on visible paving, 2.01 m short of the target. Backing up passed the starting point by about 0.76 m. Neither test entered the water. Minimum sampled distances to the middleWater ring were 0.635 and 0.551 m respectively. No sampled frame left walkable ground. No visible floor holes in the controls, page exceptions or HTTP errors. Touch is emulated. The tests do not certify physical phones, a full circuit, the Eva region transfer or private access beyond the samples.

## Verdict

**Pass for audit #562** at detached `c77918217cd4f6a321acda31b793bb76dcad13c5`. The sole change from the captured runtime revision above is the area README. I verified the corrected H15, MP1 and MP1R links now match IMG_2331 in `src/pilot/area.ts` and repeated D and the submitted evidence check successfully. The photos and independent walk support the reported defects. Base remains unchanged. Afterlight parity remains unresolved and the area falls short of Elena finish. Keep the missing gate, bed ends and blocked stone branch open.
