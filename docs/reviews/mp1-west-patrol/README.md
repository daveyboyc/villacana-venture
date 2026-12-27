# Middle pool west steps patrol

[PR #529](https://github.com/daveyboyc/villacana-venture/pull/529) changes the diagnostic only. The scene is identical on `19d7c19` and `474130c`. The links open the [west steps](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP1) and [return](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP1R).

## Reproduce

Use the [dev server and Chromium setup](../../START_HERE.md#run-locally), then run `node scripts/pilot_MP1_route.cjs`. The probe samples the world directly, independently of the camera. Both flights run up and down at 5 cm intervals. The seven regular walks run separately.

On main, expanding the ten-error display to include every failure gave 393 failed assertions across 905 samples. The 34 blocked samples below are included in the 384 height failures.

| Check | Observation on main | Candidate |
|---|---|---|
| NW steps | 192 height mismatches each way. At (−137.602, 88.973) the ground and painted tread both read +0.1667 m, while the probe expected zero. | Read the riser stations from [the north plan](../../../data/middle_pool_north.json). Check one sixth of a metre per rise independently. |
| Planter | At lateral offset −0.23 m, 17 points each way enter the curved planter's clearance from station 0.657 to 1.457 m. | Require the 22 cm guard at the cap and check the adjacent −0.08 m line stays clear. Keep centre and opposite tracks. |
| Eva steps | At (−135.835, 100.193) the +0.1667 m ground was correct. The first nose on each of three steps escaped the ray targets in both directions. The old value 1 indicated a miss. | Include Eva-stone in the surface list. Keep independent step and ramp checks, including the W2 landing seam. |
| Bank | Three old sections assumed level ground where the current bank already rises. | Keep original coordinates for surface checks. Test five sections from the current planter edge to the provisional crest at 0, 0.125, 0.25, 0.375 and 0.5 m. |

At (−138.55, 92.30) the northern junction reads +0.261 m where the stair flank overlaps the bank. An initial attempt to extend the deck-level assumption through this corner failed. A separate section checks the uphill progression and surface agreement there. The exact junction, crest and hidden soil profile remain estimates.

The candidate passed 1,143 samples. Maximum vertical gap was 5 mm against the original 7 mm limit. The height and landing tolerances remain 0.1 and 2 mm. This checks the current model and grants no placement approval.

## Eye-level comparison

The baseline uses the walkthrough at 480 × 280. The verifier rendered the same midday cameras at 700 × 400 through the Afterlight pipeline. Differences in sky, framing and resolution come from capture settings. The photos show the area from different angles. Select a photo for full resolution.

| View | Main | Candidate | Reference |
|---|---|---|---|
| MP1 looking up | ![Before, looking up](MP1-before.png) | ![After, looking up](MP1-after.png) | [![Steps at fork](../../../public/photos-ref/thumbs/IMG_2331.jpg)](../../../public/photos-ref/IMG_2331.jpg) |
| MP1R looking down | ![Before, looking down](MP1R-before.png) | ![After, looking down](MP1R-after.png) | [![Path by planter](../../../public/photos-ref/thumbs/IMG_2332.jpg)](../../../public/photos-ref/IMG_2332.jpg) |
| Eva flight | Same geometry on both revisions | ![Eva ramp and stone steps](Eva.png) | [![Separate ramp and steps](../../../public/photos-ref/thumbs/IMG_2333.jpg)](../../../public/photos-ref/IMG_2333.jpg) |

[IMG_2713](../../../public/photos-ref/IMG_2713.jpg) also shows the planter return and path. At Eva the three stone noses beside the tiled ramp are distinct from the upper lane in [IMG_2248](../../../public/photos-ref/IMG_2248.jpg). The [level survey](../../../data/levels_survey.json) supports a rise towards the west. It cannot fix individual nosings.

The west tread material, exposed earth, triangular flank and abrupt lawn edges still need visual work. Eva lacks the photographed hedge and kerb finish. The [open discrepancy](../../../data/discrepancies.json) `middle-pool-sw-steps-position` needs a joint camera solution before shifting the group. Patrol success does not settle that discrepancy.
