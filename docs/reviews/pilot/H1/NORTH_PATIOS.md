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
