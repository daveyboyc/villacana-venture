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

## Passes 9 and 10 · stair frontage and patio tree

[Pass 8 review](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-8008489783). #449 51acd36e and 322d073e are the successive runtime changes. Use only pool.ts from #466 at 14bc8f6b for paired tests. The paired local revisions are b5ddf5bb and d457a95b with trees ba980c14 and ccd2b39e. Final review and physical validation remain open.

* IMG_2204 and 2206 show dark louvres, narrow rail ornament and a pale arched head. On 6165501UF1366N_part5 edges 33 and 37 the seven 98 × 188 mm lozenges per guard are provisional. The two 850 mm lights retain their anchors. The applied arch rises 92 mm. Estimated cap projection is 242 mm. B found all 56 half-lozenge endpoints on bars. Remove these finish estimates when the upper storey can be rebuilt separately.
* The generated west annexe combines two levels. The timber gallery belongs on edge 39, while the timber canopy in the pilot sits over 37. The iron guard centre projects near x486 y412 in IMG_2204 versus about x540 y380. Do not stretch the hood into the soffit or move one opening in isolation. A traced the second blue shade in NP4 x141–208 y210–219 to the procedural annexe. Neither reference shows this extra sheet. With the recorded 1 m floor its valance would have only 813 mm headroom. Pass 10 suppresses the generated sheet and arms while retaining the registered shade and all random draws.
* The o12 pollard follows the five kit axes at (−175.35, 7) with the recorded 25° turn. IMG_2205 x465–534 supports bare weathered forks. Local fluting, scars, pale cut centres and healed collars are cosmetic estimates. The master onTerrace flag requires the same 0.40 m patio datum as the furniture. Carry the wood and buds together. This corrects the buried trunk without changing plan location or collision. A projects the main cuts to y441 and y430 in 2205, still below the photo near y420 and y400. B measured 80 mm root embedment, at least 129 mm clearance in front of the grey sheet and 391 mm to the dining set.
* At westPan07 x120–196 y222–247 the shoots appeared detached in pass 8. Half of each group now branches lower on its stem. The end foliage, size and tint are inferred from IMG_2206 near the cheek. Recheck the opening under wind. Only lawn pixels on the western crescent receive the mixed dry and green turf already used by the pump. Overlap the two masks at full strength at x −179. Leave the path and soil boundaries in place.
* In golden H17 from pass 7 to 8 the metered exposure rose from 0.13928 to 0.14404. With the earlier 0.16992 exposure held fixed, water and deck returned to 59.90 and 80.70 on the 8-bit scale. This isolates camera response. It supplies no photographic target. Keep H8, H10, H17, the two pans and both full walks in the retest.

## Pass 11 · western landing

[Coordinator record for passes 9 and 10](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-8008740436). Pair #460 runtime e1ce2beb with #466 pool.ts at 14bc8f6b for local cbed93d8, tree e94a986e. This corrects the low single generated grille left behind at NP4. It does not resolve the upper mass or grant access.

IMG_2204 and IMG_2206 show paired wooden fronts on 6165501UF1366N_part1 edge 4 beneath the gallery. data/facade_kit.json records centres at 0.4 and 2.3 m. The master clamps the 1.20 m spans inside the 2.681 m wall, giving centres at 0.600 and 2.081 m. At y2.02 m plus the 0.82 m conversion these project to x402 and x339 in 2204 and x1133 and x1073 in 2206. Furniture partly hides the threshold. These images share a station.

The master surround would extend 120 mm past each corner and the crown would penetrate the pilot balcony. Fit a closed 990 mm dark backing and paired louvres within a 1.16 m plaster surround with a 105 mm segmental rise. Estimated overall height 2.15 m and projection 145 mm. The 1 m terrace leaves 50 mm under the slab and 20 mm to each corner. These are model clearances. Replace this removable finish once a low oblique establishes the true openings and gallery arrangement. Retain existing access, door count and slab until another independently checked structural correction is supported.

Compare the timber and shutter feet on westSteps, then pan from westReturn to westSteps at both times. Check H17 across the water. Run `NORTH_SWEEP=1` with the 18 named views to append both standing pans after each set of stills. Review these separately from the sampled H1 walk.

## Pass 12 · underside checks

The pass 11 reviewer found that rays from the terrace missed the balcony underside. The shared box builder omits bottom faces. On this annexe only, 32b317c4 adds three downward painted quads beneath the existing 1.7 × 0.55 m balcony at y3.20 and the two 35 mm projecting lips at y3.11. The paired revision aee694b6, tree e877f1a7, substitutes only pool.ts from #466 at 14bc8f6b. The six added triangles change no opening, roof, support or collision.

Independent construction review traced 9,350 upward rays inside the slab and 812 per cornice, with back-face culling. All 10,974 met their expected height. All 4,081 stair and 7,811 wall and landing samples stayed closed. The 4,769 normal and 8,669 slow 60 Hz route samples matched pass 11 byte for byte. Retain the elevated-view and registration caveats. Review the visible shutter surfaces and the projected rail crossing on the west pan. Full-rate motion, devices, photographic fidelity and final integration still need separate decisions.

## Shared lighting and hardware retest

The hashes under pass 12 describe the isolated local underside comparison. The #460 draft advanced with the [independently checked western light mask](https://github.com/daveyboyc/villacana-venture/issues/449#issuecomment-8009053611) while those checks ran. The same three faces are now on top of 83d41a09 at 7d77a2cd. Use this revision for reproducing the current runtime. The earlier local build that began during work on the soffit is excluded from comparisons.

For the next combined check overlay **both** src/pilot/scene/pool.ts and src/pilot/scene/poolKit.ts from [#466 at a48e430e](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-8009320837). This supersedes the single-file instructions for earlier trials. The result is local ad32946a, tree 1a6e005419bfb0199d381642e6acd0dfb7391bed. Compare NP2 and H17 for wall contact, NP4 for the arch and shutter feet, the low ladder bays for water and hardware, and H10 on the return. Any later deck changes require a new comparison. Both claims and all outstanding approvals remain open.

## West terrace gallery and stair · four review rounds after 31321130

**Photographic HOLD.** Work under #449 only. The paired stage uses pool.ts and poolKit.ts from #466 (a48e430e for the control and rounds 1–2, 225aaf27 in rounds 3–4). They do not belong in this patch. The worktrees started from 5f211425 on main, with the pilot revisions loaded separately for comparison. No collision, public access, camera or survey file changes.

### Evidence and limitations

* IMG_2204 x254–440 and IMG_2206 x1014–1187 show two upper shutter bays, three posts, a timber guard, two knees and a shallow clay canopy. Part1 edge 4 defines the two lower fronts. The union extrusion had buried part5 edge 39. Step back the visible upper wall using its registered returns 38 and 40. Keep both kit centres (1.0 and 2.8 m). The upper cap follows the recessed wall. Only the western annexe loses its generic balcony.
* A projected the first gallery to y437 versus about 395 at the middle post in 2206. The adjacent iron balcony also projects to y442 versus about 401. Both photographs share a station. Their common offset cannot establish independent depth. Use a provisional 60 mm rise to align the floor with the neighbouring shutter sill at 3.40 m. Do not raise this gallery alone by a metre. The soffit is 3.26 m, with 110 mm over the lower crowns. The 1.94 m projection, 5.62/6.10 m canopy heights, 18 tile ends, seven rafters, knee rake and finish colours remain estimates.
* IMG_2206 x1040–1120 locates the square table, chair and folded white parasol. Keep the recorded parasol and bistro anchors. Shift the small table 200 mm poolward to clear shutter trim. Place the western dining set 860 mm along and 200 mm out from its model anchor to keep chairs inside the return. Its projected centre remains too far right (x979 versus the photographed group at x900–959). Chair spacing, folds and furniture dimensions are provisional.
* The clipped bank spans about 15 m. The blue flowering return, red oleander and irregular sprays follow IMG_2206 x800–1200. Their extent, stem geometry and colours are estimates. Keep the stair open. The climbing stem belongs on the positive terrace side of edge 16.
* At the stair the surface atlas ends before the retaining face. IMG_2206 shows limestone meeting the bottom riser with grass beyond. Follow the surveyed face with the recorded 1.30 m path width measured perpendicular to each straight run. Only the local finish changes. The joins towards the existing atlas, 40 mm wall tuck and worn verge are estimates.

### Review history and retest

1. First comparison against 31321130. V scored NP4 7/6/6/6/6. The full paving infill looked like an apron. B found three inward-facing gallery slab edges. The roof read as a thin sheet.
2. Closed the fascia, added the clay nosing and hollow tile returns, varied the planting and restored the narrower path. V scored NP4 8/7/6/6/7. B and A identified the flowering climber inside the house. Fix the setback before judging the planting.
3. Reversed the setback, grouped hanging sprays, added an oleander crown, shutter stain, knee supports and verge wear. Applied the 60 mm relative height correction. Retest against both photo references and the current paired head. The single-station roof views cannot certify eye-level appearance. V scored NP4 8/7/6/6/7 and noted horizontal rungs on the climber.
4. Branch from uneven positions along the main stem and fork the flowering tips. Fade grass wear outside the stone boundary and turn the provisional southern end back towards the path. A 15,201-section check found a 97 mm notch at the tip. The follow-up widens only the clipping limit by 250 mm to give at least 105 mm overlap. There is no independent survey of the southwest return. Do not infer a new gate or wall there.

Repeat NP4, NP2, NP3, NP1, H17, gateReturn, H8 and H10 in midday and golden. Additional world poses use the junction camera settings from scripts/pilot_H1.cjs. Coordinates are x, z, yaw, pitch and eye height.

| Pose | Coordinates |
|---|---|
| westPanDetail | −182.98, 21.72, 319, 5, 1.62 |
| westOblique | −184.50, 19.85, 298, 8, 1.62 |
| westLow | −184.50, 19.85, 298, 0, 0.75 |
| westSouth | −184.12, 22.70, 249, −3, 1.62 |

Check each launch in both presets. In the close view check the feet, overhead faces and planted return. In the reverse view check the southern join. Use the two full standing pans and uncut public walk for release review. Paired stills and deterministic CPU movement do not certify a continuous rendered walk or a phone. Keep the draft open until independent A/B/V, #410, placement, CI and the queue's integration review pass.

### Fifth round · adjacent trim, plumbago and light

V held the fourth trial. The overhang reads correctly, but the flowering return was too thin, the projecting white hood over the iron balcony was missing and the timber turned almost black in golden light. Keep the photographed absence of a tiled canopy on the iron bay, distinct from the timber gallery.

* Use a stepped white hood at the iron balcony and a 320 mm projected upper moulding on the striped bay. The depth and 74 mm lip are estimates from IMG_2204 and IMG_2206. Leave adjoining roof runs and the lower shutter seeds in place.
* The blue-white flowering shrub, irregular lobes, undergrowth and growth beside the awning are provisional. B found more than 140 mm clearance from chair footprints, 265 mm from brackets and 32 mm lateral margin at the shade. Independent geometry review identified a missing endpoint in the timber balcony parameter type. The corrected helper receives the complete existing EdgeInfo.
* Filter the short lawn texture with the projected footprint. Estimate low-sun reflected light on the upper courtyard timber only, weighting vertical surfaces facing the courtyard. Preserve direct light, exposure, plaster, the pool and the shadowed soffit. No golden photograph is available at these eye positions.

The four earlier passes used paired control and candidate renders. The fourth paired circuit used #466 225aaf27, both lighting presets, and one sample per second before the southern tip correction. It is motion evidence for that version only. Repeat an uncut visual walk on the exact review candidate before considering the photographic gate. Both the physical handset review and independent final review remain outstanding.

### Sixth round · striped bay parapet and flowering tips

The fifth paired review scored NP4 7.0, NP2 6.4 and westPanDetail 6.6 in both presets. WestOblique scored 7.2 midday and 7.0 golden. The awning growth connected and the upper timber became legible at golden hour. V still saw an unsupported triangular eave above NP2 and hard clumps below the gallery.

The source is the generated pitched eave at edge 32, overlapping the end of the neighbouring frontage. IMG_2204 x551–819, IMG_2206 x1304–1599 and the explicit flat roof entry in data/north_pool_frontages.json support continuing the existing parapet along edges 32–36. Do not infer the roof on the opposite gate from these views. The plumbago interior now has a smaller radius. Short stalks carry pale petals outside the leaf mass. Cluster sizes, colours and growth are provisional.

Retain the HOLD. Both photos share a station, and the measured elevation offset is common to adjacent houses. A low oblique showing the upper and lower openings, corner returns, gallery deck and stair together would constrain depth and alignment. Recheck the continuous route and the unchanged #410 and #461 dependencies at the exact paired revision. Keep the slope, boundary, evidence registry and private access unchanged.

### Seventh round · terrace contact and sightlines

Round six removed the triangular wedge above the striped bay. NP2 rose to 6.8 in both lights. NP4 remained at 7.0 and westOblique 7.2/7.0. The stronger upper form did not eliminate weak contact, sparse planting and indistinct low-level lawn grain.

* Model the soft loss of bounced light under table tops and near the chair feet, parasol foot and shallow gallery projection. These are local estimates. They do not replace direct shadows. Preserve the 1.30 m stair path and 1.32 m stair opening.
* The flowering return has asymmetric sprays. The blue shade retains its support locations and striped cloth. Shorten the youngest shoots only. From NP2, the sightline to the bistro table crosses the planted edge at y1.729 m and the chair at y1.817 m. The registered hedge reaches about 1.95 m. The elevated IMG_2204 view does not justify cutting a hole at standing height.
* For extra inspection only, use the NP2 standing location with an elevated eye at 5.60 m. The west view uses yaw 323 and pitch −12. The striped bay uses yaw 343 and pitch −13. These are diagnostic perspectives, not solved survey stations or new public cameras.

Check the tree and active claims before resuming. Keep #466 separate. Compare the registered house rows and terrain against a ground-level angle before changing the common elevation offset. The roof station alone does not resolve that discrepancy. Keep the photographic hold until the exact candidate and the full route pass independent review.

### Eighth round · one striped shade

The seventh round scored 7.0 at NP4 and 6.8 at NP2 in both lights. The oblique reached 7.2 at midday and 7.0 at golden hour. The elevated check confirmed the table and chair behind the hedge but revealed a second striped canopy under the narrow iron balcony. The white apron and recessed opening can be seen in IMG_2204 x470–612 and IMG_2206 x1202–1355. The stripe belongs to the neighbouring wide bay alone.

At part5 edge 37 retain all seeded draws, discard the generic ground treatment and add a closed shuttered opening with white jambs and an arched head under the iron balcony. Four leaves, 100 mm arch rise and stepped projection depths are provisional. The solid private wall and registered shade remain. Compare westElevated and shadeElevated at both times, then westPanDetail, NP2, NP4, westLow and westOblique at walking level or below. Retest the continuous route. Keep the hold for the shared elevation uncertainty, unresolved visual scores, uncut motion and external checks described above.

## North Pool after the western apron · paired tests 17–20

The numbers below refer to the [pass 16 review](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-8010607560) and its follow-ups. Parallel reviews use different numbering. Always check revisions. Keep #460 separate from #466. Local tests overlay pool.ts and poolKit.ts from 225aaf27.

* 17 compares 20308abf with da1d815c. The triangular wedge disappears from the roofline above NP2. The joint now follows the flat roof identified in IMG_2204 and IMG_2206.
* 18 adds the terrace treatment at 96aba732. Seated furniture remains behind the hedge in standing views.
* 19 isolates the northern leaves, bounced light and west wall correction on 96aba732. The paired captures at 2d4f8f39 precede removal of an unused helper argument. These changes were then replayed over 3487f084, preserving the single western striped shade.
* 20 tests 4fb77739 with the pump changes. Paired e591ad3d includes the two tanks and elbow adjustment. The elevated west and shade checks both use the NP2 station at 5.60 m as described above. They provide diagnostic views only.
### North dining bay · follow-up to 96aba732

IMG_2205 x455–534 shows four shutter leaves above the pollard. The dark field below the grey cassette at x463–555 is still obscured. Keep its opaque backing, the camera registration and the closed private threshold. Narrow stepped beads inside the existing jambs are provisional. Their estimated 24 mm and 18 mm face widths leave the reveal inside the jamb depth. The four upper and two lower shutter frames retain their 35 mm depth and original outlines. Model the estimated timber slats at 55 mm nominal pitch, with a 22 mm outward fall over each blade and 4 mm seating into each stile. That yields 20 slats per upper leaf and 37 per lower leaf. IMG_2205 supports the bank and rail pattern, but the angle, joinery and shaded opening depth still need a second station.

IMG_2205 x245–560 shows the parasol, single white chair, pollard and six-seat setting on the northern terrace. Reduce indirect light at their existing footprints only on the 0.40 m stone floor. Contact strength, the 84 mm falloff at the feet and the 190–380 mm root band are estimates. The 32 chair and table feet transformed back to the props.ts coordinates within 1e−12 m in a double-precision rotation check. The shader changes no light settings or placements.

Compare NP1 and NP3 in both presets and in the north standing pan. Look for uneven shimmer on the upper leaves, contact under the white seats, a distinct trunk foot and deep shade behind the pollard. Check that the upper leaves remain separately legible. The image evidence does not resolve a door, interior or access.

## Northern upper shutters and the shaded dining screen

The two exposed shutter banks in IMG_2205 are above the pollard and the parasol. The screen at the dining table is darker. These are daylight references taken from the roof and give no calibrated value for evening light. Pass 16 at NP1 lost almost all separation between the upper shutter and the backing under the cassette in golden hour. At NP3 the open leaves beside the upper glazing also lost detail.

For this trial use the same provisional low-sun courtyard return as the western upper woodwork, restricted to outward-facing dark timber on edge 38 of 6266601UF1366N_part4. The endpoints (−174.06, 3.53) and (−181.78, 8.14) follow greyShadeHost in architecture.ts. The two upper banks span elevations 3.40–4.86 m and project at most 71 mm. Weight is full through 80 mm from that plane and fades to zero by 140 mm. Fade out at each end over 240 mm, less than the nearest outer leaf clearance of 309 mm. Fade out vertically below 3.40 m and above 4.86 m, reaching zero at 3.20 and 5.10 m. This leaves the lower folded leaves, screen, glazing, tree, plaster, and western materials unchanged.

Estimate the opposite wall return at 3.8 times the existing courtyard tint and bounce control, weighted by the horizontal outward cosine, the existing low-sun transition and the western sun visibility and underside factors. Directly lit faces receive only a quarter of the supplement. No new sun, exposure control, texture or shadow sample. This is an irradiance approximation. A matched ground exposure at low sun or measured diffuse lighting could replace it.

### Repeat checks

Use Performance 360 × 480. Mean decoded JPEG grey of the following rectangles in extra16, measured from the upper left with exclusive end coordinates, should be compared with the isolated 96aba732 reference and candidate. The lower backing may also change with concurrent detail work. Recheck the metered H17 view.

| Pose and area | Rectangle | Golden | Midday |
|---|---|---:|---:|
| NP1 upper right leaves | 192,140–216,172 | 20.24 | 48.23 |
| NP3 outer left leaf | 132,154–138,187 | 20.28 | 58.83 |
| NP1 lower backing | 136,235–149,280 | 19.98 | 19.08 |

Keep the shutter divisions discernible. Keep the lower screen darker and check the upper leaves against the open glazing in the pan. Noon illumination should be stable for unchanged geometry. A regional lift alone cannot certify photographic fidelity or alignment. The lighting edit passed the whitespace check. Independent review and shader execution are separate.

### Western plaster and roof

At westSouth, rays from (−184.12, 3.05, 22.70) with headings 230°, 240° and 250° all reached the same plane on 6165501UF1366N_part2 edge 10. The horizontal starts of the vertical brown bars matched the two generic drip bands. Suppress the two generic bands on this front face alone. Leave marks associated with individual fittings, surface grain and ground damp. The correction concerns the rendering of blank plaster and does not establish the actual level of weathering.

IMG_2204 x620–699 and IMG_2206 x1404–1505 show the pair of white crowns. Use np-nw-roof-water-tanks from data/north_pool_frontages.json and the profile of build_roof_water_tanks in scripts/build_north_pool_kit.py. The registered centre is (−186.8, 9.4) at 30°. The 1.98 × 0.96 m base carries both tanks at ±0.48 m. The 6.35 m offset plus 0.963 m terrain minus the 0.82 m datum places the base at 6.493 m. Nine samples found the pilot roof at 6.19193 m. A provisional support extends down to 6.190 m to meet that roof. The 8-sided pipe has a 22 mm radius, with estimated 25 mm elbow covers and stub ends at 410 mm. Body, ribs and caps share a continuous 18-sided profile for the pilot.

At the solved roof station both cap centres project roughly 40–50 pixels right and below the IMG_2204 reference, comparable to the parapet discrepancy. Keep the registered coordinates and replace provisional support depth with a measured roof section when available. Confirm with an independent ground-level oblique of the gallery, parapet and shaded northern opening. Do not infer a change in elevation or access from two photographs sharing a station.

Acceptance remains open. Check the return at frame 68, the narrow ladder at 34, the western skyline at 46 and the full north and west pans on the actual candidate. Physical devices, display-rate motion, the inherited layout and placement findings, photographic approval and final integration review are still required.
