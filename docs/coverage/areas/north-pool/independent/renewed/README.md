# Independent recheck · North pool · #564

Detached `f07e59520382c8bc183da1c23ec6f3f6e096f389` on port 4664. **Pass for the documentary audit.** No scene change relative to integrated main in `src`, `public` or `data`. The same runtime supplies both sides of this comparison. No claim of complete Base parity, public access, Elena finish or placement approval.

## Source and visual check

Before consulting the submitted assessment I viewed the [six Elena controls](../../../../../reviews/elena-standard/standard.jpg), the [local brief](../../../../../../refs/areas/north-pool.md), contact sheet and full local [2204](../../../../../../public/photos-ref/IMG_2204.jpg), [2205](../../../../../../public/photos-ref/IMG_2205.jpg), [3169](../../../../../../public/photos-ref/IMG_3169.jpg), [3170](../../../../../../public/photos-ref/IMG_3170.jpg), [3168](../../../../../../public/photos-ref/IMG_3168.jpg) and [2363](../../../../../../public/photos-ref/IMG_2363.jpg). I also captured H8 and H17 independently. The roof views establish subjects but cannot be pixel matched from eye level. The lawn fork in 3169 and the gate in 3170 agree with 2363 on the curved paving, planting, arch and adjacent door. A camera suggestion alone cannot identify a pool.

* [H8 Details](../../captures/H8-details.jpg) shows the separate shower above the pump. [H8 golden](desk-H8.jpg) shows the box alone. The northern pair remain in [H17](desk-H17.jpg), a positive control for missing fittings. The scene graph agrees and `src/pilot/scene/pool.ts` filters for the northern pair. The local east anchor sits 0.4245 m from the pump centre, at pump-local (+0.348, −0.243) m inside the solid core. A new lateral photo of the feet and deck edge is needed before fitting the missing post. Keep #451's glass and fence exclusion.
* The western staircase, gallery, hedge, handrails and rings survive in H17. The arch and stone path are readable from [H10](../../captures/H10-midday.jpg) and the opposite [NP7](desk-NP7.jpg). The bin and low border are distinct but the yucca has a narrower fan than in 3169. The six controls show why the layered planting, recessed openings, riser faces and continuous edge detailing still need separate scrutiny here.

## Reproduction

`npm run audit:coverage -- --base /workspace/scratch/zones/base594.json --area north-pool` produced valid inputs and fingerprint `5fb3abc98cb2c67a606530bb61d252312539b07206569fa39e2ba299b7d709f6`. The 2,019 records comprise 88 authored rows, 120 features, 1,810 components and a destination. D still reports 0/120 signed off, 1,551 findings, unknown access and no assessed directions. I ran [inventory.py](../../inventory.py) to a temporary directory. All 32 source records matched byte for byte in [photos.md](../../photos.md). Only `combinedReport.revision` differed in the regenerated JSON. All 22 submitted JPEGs decoded and matched SHA-256. All desktop manifest poses agree within 0.02 m horizontally and 0.2° angularly. At H8, H17 and H10 Base eyes are 2.500, 2.4975 and 2.3739 m respectively against Afterlight's 1.62 m, with 62° FOV throughout. Preserve the datum difference.

The [traces](../../traces.json) contain identical preflight, desktop and touch arrays for the 18 individual probes. The continuous perimeter has 26 legs (927 samples), the approach has 32 (1,355). The shortest target separation is 0.808 m. Every join keeps the preceding end sample, the reverse sequence mirrors the outward one, and maximum arrival error is under 0.109 m. All floor readings are zero on this route. The straight ring7 chord stops both ways. Bending south via (−174, 26.1) and (−177.55, 25.41) gets round it. Water stopped the player at (−182.474, 24.162). The four additional rays stopped and permitted retreat, without classifying the land beyond.

## Fresh /afterlight browser checks

One Mesa Chromium 156.0.8078.79 process. Performance tier, golden light, measured vertical FOV 62° on desktop and 78° on touch. The hero presets select each starting location. I used the Explore action to unfreeze movement, then dispatched W and S key events on desktop and thumbstick touch events on emulated mobile. Each out-and-back pair stays on the same page without a reset. Each outbound and return held input for four animation frames at H8 and five at H17 and NP7, then coasted for three frames. Sampled positions below use metres, x and z on the ground. Eye heights include idle sway. These short walks exercise controls separately from the longer deterministic tests.

| Desktop 960 × 600 | Actual start x, y, z | Yaw, pitch | Outward stop x, z | Returned x, z |
|---|---|---|---|---|
| [West deck](desk-H8.jpg) | −183.10, 1.622, 24.60 | 78°, −7° | −182.343, 24.439 | −183.100, 24.600 |
| [East lawn](desk-H17.jpg) | −170, 1.616, 21.50 | 278°, −12° | −170.974, 21.363 | −170, 21.500 |
| [Gateway](desk-NP7.jpg) | −165.09, 1.617, 18.70 | 165°, −4° | −164.836, 19.650 | −165.090, 18.700 |
| [Pump inspection](desk-pump.jpg) | −169.40, 1.616, 20.60 | 298°, −9° | Separate still | |

The app settled the requested low eye of 0.97 m to normal standing height on the pump view. The walkable H17 and NP7 points and (−174, 12) serve as open controls. Water (−177, 20), the pump centre, east post anchor, (−164, 25) and (−178, 10) were blocked. The last two checks establish collision only.

| Emulated touch 390 × 844 | Actual start x, y, z | Yaw, pitch | Outward stop x, z | Returned x, z |
|---|---|---|---|---|
| [West deck](touch-H8.jpg) | −183.10, 1.623, 24.60 | 78°, −7° | −182.434, 24.458 | −183.100, 24.600 |
| [East lawn](touch-H17.jpg) | −170, 1.616, 21.50 | 278°, −12° | −170.857, 21.380 | −170, 21.500 |
| [Gateway](touch-NP7.jpg) | −165.09, 1.623, 18.70 | 165°, −4° | −164.866, 19.536 | −165.090, 18.700 |
| [Pump inspection](touch-pump.jpg) | −169.40, 1.623, 20.60 | 298°, −9° | [Crouch control](touch-low.jpg) lowered the eye to 1.071 | |

No page or console errors. Every short-walk sample was walkable and had an upward-facing ray hit at the local ground height of zero to four decimals. H17 changed surface labels from tile to deck and back. Portrait crops the northern posts at H17. They remain visible in the pump view. Synthetic thumbstick events at 88% deflection exercised the app input handlers. Physical-phone performance remains open.

I independently drove a separate real Player against the loaded browser world at 50 ms per update, steering toward each listed target and preserving motion across joins. All 4,689 samples from both circuits and the 18 probes matched the submitted coordinates to 0.00005 m, all walkable. From the pump view, 16 forward updates stopped at (−170.457, 20.026) and 16 reverse updates retreated to (−169.161, 20.715), ground zero. Downward rays from y = 3 at both the pump centre and east shower anchor hit the same 0.570 m lid height. The two northern rays hit the named posts at 2.118 m. Together these reproduce the missing fitting and rule out a blanket failure to detect showers.

For #568 retain the conflicting anchors and unknown access as open findings. No geometry or confidence edits. This verification covers the audit only.
