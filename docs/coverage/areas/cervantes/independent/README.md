# Independent review · Cervantes · #560

Reviewed `05801ad56db12fbc18429439487ef0634e23ae02` detached on port 4660. The diff from `3347803581c0290100f76f97305e5621d7916904` contains only this area's audit files. The same application serves as both baseline and candidate. No Base, Afterlight, confidence, collision or access edits.

## Inventory checks

I ran `npm run audit:coverage -- --base /tmp/base551.json --area cervantes` and compared records by ID. All 2,444 unique output IDs were present and every original field agreed. The fingerprint, inputs and summary also agreed. I checked the SHA-256 and dimensions of all 89 distinct files in [photos.json](../photos.json). The photo comparisons below are a visual sample of those files.

D validated the inputs. It credits **0 of 101** Base matches, with 14 unknown access records and 14 edges with untested directions, one unplaced item and 1,112 open findings. These numbers measure verified evidence. A visible feature can still lack an approved match. Neither a navigable strip nor an uncertain side opening establishes public access.

## Visual comparisons

I opened the [Elena standard](../../../../reviews/elena-standard/standard.jpg) (H1, H9, H2, H12, H11 and H6) and full-size originals before reading the builder’s assessment. My [H1](desktop-H1.jpg) and [H9](desktop-H9.jpg) controls show patterned paving, inset doors, the two flanking pots at the far arch and separate entrance mats. Match by view and subject only. A landscape camera and portrait original do not provide a measured overlay.

| Originals | Independent Afterlight | Findings |
|---|---|---|
| [2286](../../../../../public/photos-ref/IMG_2286.jpg) [2327](../../../../../public/photos-ref/IMG_2327.jpg) [2800](../../../../../public/photos-ref/IMG_2800.jpg) | [H11](desktop-H11.jpg) [H12](desktop-H12.jpg) | Three nosings on the right, continuous ramp left, drain across the foot, blue flowers and lawn edge survive at H11. The two red door steps and sill in 2327 are separate in the [submitted close-up](../images/door-midday.jpg). H12 retains the tiled Elena sign, lantern, pink climber and palms. |
| [2288](../../../../../public/photos-ref/IMG_2288.jpg) [2469](../../../../../public/photos-ref/IMG_2469.jpg) [2541](../../../../../public/photos-ref/IMG_2541.jpg) [2544](../../../../../public/photos-ref/IMG_2544.jpg) | [H18](desktop-H18.jpg) [H4](desktop-H4.jpg) [H5](desktop-H5.jpg) | The bench, double doors, arch, inset tiles and hanging lantern read across the two directions. H4 substitutes a large rosette for the rectangular pebble mat. Its sightline gives little of the planted court and further arch. H18 has a clipped ball where 2469 shows mixed potted foliage. Retain the fittings. The [Base view](../images/H4-details.jpg) has exposed sky and thin partitions here. Neither view identifies the actual host. |
| [2468](../../../../../public/photos-ref/IMG_2468.jpg) [2274](../../../../../public/photos-ref/IMG_2274.jpg) [3091](../../../../../public/photos-ref/IMG_3091.jpg) | [W1](desktop-W1.jpg) [W1E](desktop-W1E.jpg) | Projecting ironwork and lantern remain clear on the reverse, with a broad banana above the opposite wall. The pair of iron covers in 2468 and the exterior inscription beside a shutter in 3091 are difficult to verify in this pair. Keep the exterior and porch plaques distinct. |
| [2450](../../../../../public/photos-ref/IMG_2450.jpg) [2451](../../../../../public/photos-ref/IMG_2451.jpg) [2452](../../../../../public/photos-ref/IMG_2452.jpg) | [wall](desktop-wall.jpg) | The second signed arch leads towards a closed metal gate in 2451–52. At W1 station 79.5 I see a wall end and exposed ground. This is a test of a candidate location only. Get both street corners and a reverse from the gate before placing an opening. |
| [2448](../../../../../public/photos-ref/IMG_2448.jpg) [2449](../../../../../public/photos-ref/IMG_2449.jpg) | [E1](desktop-E1.jpg) [E1R](desktop-E1R.jpg) [gap](desktop-gap.jpg) | Both originals face uphill like E1R. The two right steps, smooth left half and hedge read. The bare return and repeated flower strip lose the plaque, woody climber, grilles and crossing detail. E1 looks downhill. Turning north from the crossing reveals an abrupt end to paving. |
| [3203](../../../../../public/photos-ref/IMG_3203.jpg) | [E1S](desktop-E1S.jpg) | Octagons, a projecting seat and a separate brick flight are recognisable. Compare the stronger crest, panel and brick ends in [Base](../images/E1S-details.jpg). I cannot resolve the opposite gutter, hatch or second opening from E1S. |
| [2444](../../../../../public/photos-ref/IMG_2444.jpg) [3202](../../../../../public/photos-ref/IMG_3202.jpg) | [X3A](desktop-X3A.jpg) [X3B](desktop-X3B.jpg) [pollard](desktop-pollard.jpg) | The car park, hedge and cut branches read on approach. The reverse separates the bare tree and leafy tree, with the pole, covers and aggregate bands in front. The patio furniture is obscured or absent. At (−81.23342, 14.63684, 300°, −12°) the white planter ends short of the perpendicular hedge. The hedge meets grass directly. Preserve the clipped front and measure the return. |

## Browser evidence

I used local Chromium with Mesa on `/afterlight?cam=H1&t=midday&q=performance`, then the application’s camera presets or a direct pose. The [desktop data](desktop.json) and [touch data](phone.json) include the rendered camera XYZ in metres, player yaw and pitch in degrees, vertical lens angle, time, tier, W1 station and offset, ground height and walkability. The desktop controls H1/H9 are 768 × 432. Other desktop captures are 576 × 324. Emulated [E1R](phone-E1R.jpg) and [X3B](phone-X3B.jpg) are 480 × 270 and show the same two steps and return hedge. The images show the scene without interface overlays. All use midday Performance at 62°.

For movement I enabled the HUD, since a fixed camera with the HUD off freezes the player. I used Shift with W then S on desktop and pressed near the upper then lower rim of the on-screen stick in a mobile touch context. The smaller movement windows (220 × 145 desktop, 350 × 230 touch) test input and collision only. Each leg pair starts from a separately set pose. The return uses the actual finish, without resetting. Sample counts and the final overshoot depend on frame timing.

I also ran `node docs/coverage/areas/cervantes/capture.cjs --check` on the submission. It passed. I decoded all 85 captures across 23 positions and checked their hashes. I counted 10,463 player samples in 34 probes and successful forward, immediate return and reverse records for 13 placed segments. The Miguel source has no endpoints to test. Recomputing the largest difference between reported ground and nearest submitted ray hit gave 14 mm at station 123. This checks the supplied data. I have not independently surveyed the entire strip or the off-axis landings.

The fifteen common desktop poses agree with [submitted coordinates](../views.json) within 0.01 mm in X/Z. My two additional views face 329.2° at pitch −25°. Here `wall` means station 79.5 looking north towards the candidate gate, a different angle and location from the builder’s wall view. `gap` means station 95.5 facing the missing branch. Both start at offset zero.

The independent static probes at 95.5 include walkable offset −1.75 m and blocked offsets −1.8 through −5 m. At 79.5, −0.55 m is walkable and −0.70 m is blocked. The narrow margin here gives no evidence for inserting a public route through the photographed gate.

| Touch test | Actual approach and retreat, metres |
|---|---|
| Alberto north | Offset 0 → −1.760 → +0.606. The crossing remains traversable but no passage to −5 m exists. |
| Candidate gate north | Offset 0 → −0.610 → +0.604. The player stays within the lane. |
| Alberto centre (`steps` in phone log) | Station 92.600 → 95.034 → 92.604. This run follows the lower portion of the slope, starting partway down. |
| Picasso | Station 122.200 → 124.634 → 122.204 across the E1/X3 seam. |

| Desktop test | Actual approach and retreat, metres |
|---|---|
| Alberto north | Offset 0.000 → -1.760 → 0.016. |
| Candidate gate north | Offset 0.000 → -0.610 → 0.037. |
| Alberto steps (−0.32 m) | Station 90.900 → 93.883 → 90.604. |
| Alberto ramp (+0.32 m) | Station 90.900 → 94.195 → 90.916. |
| Picasso | Station 122.200 → 123.975 → 122.216. |
| Thuja planter north | Offset 0.000 → -0.680 → -0.034. |

**Positive and negative controls.** A walk failure should be reported for the attempted five-metre Alberto connection. Flagging the parallel lane as blocked would be a false positive. The two desktop tracks span the same 0.270 m change, with a distinct −0.135 m landing on the stair side and intermediate levels along the ramp. The solid thuja planter must reject passage. A stop there is protective. No sampled player position left the walkable mask, and neither run reported page exceptions or HTTP failures. These short probes establish local movement only. Physical phone performance and support beneath every visible surface remain unverified.

## Decision

**Approve the documentary audit at the reviewed SHA.** The sampled photos support the reported visual differences. The known gap reproduces in Afterlight. There is no runtime change or loss introduced by this diff. Area-wide Base parity remains unverified, Elena finish is incomplete and the two Miguel locations remain unresolved. This review grants no placement or public access approval. Keep the repair requests open.
