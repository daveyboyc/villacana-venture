# North and west pool gardens · draft, held for photographic review

[Coordinator checkpoint, passes 5–6](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-7998225562) · [Original trial](NORTH_POOL_REVIEW.md) · [Walk protocol](TOURIST.md)

The review uses two numbered drafts. #460 owns the common architecture, lighting and planting. #466 owns the two north shower fittings and pump hatch. For the local comparison only, use #460 with src/pilot/scene/pool.ts from #466 at 14bc8f6b. Keep the claims separate.

| Comparison | Local commit | Tree | Purpose |
|---|---|---|---|
| Control | a8e7cb36 | 4daf7aa4 | Prior pollard and grey awning |
| 5 | d163eca7 | 141bd19c | Three northern patio cuts, seating, blue bay, outdoor diffuse return |
| 6 | ea226d5a | 4cbbaeb9 | #460 at 6c75bbf1 with #466 fittings. Two upper banks, western terrace and stair, hedge correction and parasol |
| 7 | bdd26785 | 4fd1d341 | #460 at 652fdb75 with #466 fittings. Alley canopy, revised vine, sky occlusion and three east faces |

## Review positions

Use pilot.html?cam=NP1&t=midday or replace the camera and time in the URL. NP1 and NP3 share one standing mark, NP2 and NP4 another. These are public apron positions from the tourist trace. Both source photographs are elevated. Use the 62° vertical field and 360 × 480 Performance capture for comparison. The interactive camera adapts its field to the screen.

| View | Capture key | x, z in m | Heading, pitch |
|---|---|---|---|
| NP1 | northRow | −173.77, 14.33 | 350°, 4° |
| NP2 | westReturn | −182.98, 21.72 | 343°, 6° |
| NP3 | northPier | −173.77, 14.33 | 316°, 5° |
| NP4 | westSteps | −182.98, 21.72 | 302°, −2° |

## Evidence and uncertainty

* A compared IMG_2204 and IMG_2205 through their solved roof cameras with 0.82 m added to pilot y. Both cameras have the same centre. Check residuals are 33.54 and 45.39 pixels. The former middle opening at x408 in IMG_2205 coincided with the vine at x415. The two retained banks project to x488–562 and x242–312. Their centres differ from the apparent photo centres by 30–45 px. Keep those registry bays pending a second station.
* The source for both raised floors is data/raised_terraces.json. Transfer only the rises above pilot soil. The three northern private flights rise 0.40 m in two steps. The western curved plinth rises 1.00 m in six steps within the survey range 0.90–1.10 m. Trace curvature, hidden returns and absolute elevation are provisional. The original tree base is at 1.93 m master. A uniform local rise puts it 0.11 m below a direct datum translation. Use a continuous level survey before altering the whole platform. The hedge follows the recorded face breaks.
* IMG_2205 and data/north_pool_frontages.json fix the grey shade, six-seat table, armchair and square parasol by subject and plan. Furniture depth and pole position are inferred. The provisional 0.79 m canopy half-span leaves 114 mm or more below the stepped sill. The western blue shade follows the shared local floor. Shutter rails, arch trim and the 95 mm crown rise are cosmetic estimates.
* The thin alley roof is at IMG_2204 x835–922. Keep the 1.847 m span, 0.90 m depth, 2.50 m spring and 0.40 m rise. Estimated 74 mm posts clear the plinth where the model's 90 mm width entered it. The 40 mm sheet follows the return with a 2 mm joint. The photo does not establish public passage.
* Sampled golden-hour return on the lighting-only trial increased shaded linear luminance by 2.10–2.21 times over 31 quarter-metre bins. The 44 cm centre strip retained identical direct-sun visibility. In pass 7 the actual inclined sheet and valance reduce the estimated diffuse sky at their wall centre by 42.5% at eye height. Fourteen numerical comparisons against quadrature agreed within 0.001. No exposure target can be derived from the midday photographs.

## Decision and retest

Independent B at 4bbe153e checked all four standing marks, pole contacts, vine clearance and both 60 Hz runs. The later bdd26785 changes only two shader files. The new trace matches all 4,769 normal and 8,669 slow poses of pass 6. Neither route traverses a private floor. B sampled 53,610 northern and 4,081 western private positions on pass 6. All were excluded. The 142.38 m route includes 82.84 m on the traced apron and finishes 52 mm from H1.

V held every priority view in pass 5. The pass 6 midday means were 5.8 at northRow, 5.4 at westReturn, 5.6 at H17, 6.0 at H10 and 5.6 at H8. Compare the area behind the chairs at northRow x110–230 y232–289 and the gate strip at H10 x145–245 y208–230. Inspect the outside bank in NP3 and the stair cheeks in NP4. Review all original controls, the entire walk in both lights and both new poses before release.

Group one evidence request for the shaded patio behind the pollard, white shade soffit, private landing, western wall returns and pump side. A standing oblique from a second station would constrain the hidden door and shutter depths. The recorded white shade intersects timber at 0.223–0.850 m from the wall as well as iron, trim and foliage. Retraction leaves a conflict near the mounting line. Keep that shade absent and the disputed east shower on hold. No flight opens a new route. Physical device checks, inherited layout and placement failures, V and fresh C remain open.

## Pass 8 · reversible finishes and diffuse sky

[Pass 7 scorecard and outstanding gates](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-7998608923). Compare a4ba08f2 with 6440c110 for just the physical finishes and af3c76da for the shaded version. For the paired trial use af3c76da and only pool.ts from #466 at 14bc8f6b. Local combined 3942abdf has tree 9e490906224950931b3878a121e07ad22fdf75ba. None of the changes moves the survey, opens a private threshold or resolves a placement discrepancy.

| Subject | Evidence and decision | Provisional dimensions and replacement |
|---|---|---|
| Grey dining bay on edge 38 of 6266601UF1366N_part4 | IMG_2204 x1140–1232 and 2205 x463–555 show dark backing and folded wood beside the pollard. A projects the backing to x473–540 in 2205. It is an opaque finish anchored to np-awning-grey. Keep the existing solid wall. | Estimate 60% of cassette span, 1.819 × 2.21 m above the 0.40 m patio, a central stile, 12 mm backing and 118/135 mm head and sill. Remove diningScreen when separated obliques resolve the material, divisions, jambs and depth. |
| Upper bank over the parasol | IMG_2205 x250–392 shows a stepped sill and tapered cap. The existing sill projects to x225–337 at y441 versus the photo near y394. | At the existing opening, estimate three courses, 2.42 m width, 335 mm projection and a 1.42 m cap. Check the whole bank against a second station before adjusting it. |
| West landing | IMG_2204 and 2206 show six warm edges, patterned risers, one rail and an uneven hedge. The foot projects to x1092–1151 in 2206 versus x1050–1125 observed. Preserve the traced flight. | Estimate ten tiles per course, 33 mm clay band, 10 mm worn lip and 98 × 100 mm fixing shoes. Fine shoots use the existing bank. Two flowering accents follow np-terrace-oleander-1 and -2. Replace the pattern, crown heights and rail detail from a scaled landing view. |
| Courtyard light | IMG_2204 and 2205 constrain the two shades. The pass 7 exposure test isolated the darker H17 foreground to the iris. Avoid a global exposure change. | Treat the opposite row as 6 m eaves across 30 m. Reduce the sky contribution by the projected horizon fraction. Both awnings block additional sky using their deployed profiles. Include the painted grey trim within 140 mm only across its known span. Verify against repeatable golden and midday exposures. |

The photographs share one roof station. The listed pixels refer to 1600 × 1200 originals with the 0.82 m height conversion. A confirmed the subject matter and the grey trim bounds at af3c76da. Registration, concealed geometry and golden exposure remain open.

### Repeat the inspection

From the checkout serving the trial, run the normal H1 comparison with the same 18 poses in both lights. For just the extra views use a new output directory and the matching local Vite address.

```sh
PILOT_BASE=http://127.0.0.1:3000 NORTH_SWEEP=1 VIEWS='' MESA=1 PILOT_READY_TIMEOUT_MS=900000 node scripts/pilot_H1.cjs ../garden-pans
```

North pans from NP3 to NP1. West pans from NP2 to NP4. Each takes 17 samples at one fixed position over eight seconds of wind time. Inspect moving vine tips, the hood underside, canopy ends, rail feet, tile filtering and hedge tips. Each pan resets exposure at its start. The sparse samples cannot certify full-rate adaptation. Keep the continuous H1 return walk and the physical-device check separate.
