# W1 · Architectural completion review

The original implementation is 72d7c57 and the first playable integration is 185e3ac. The reviews below compare that integration with the subsequent completion work. The plan, level fit, location uncertainty and scope at the street remain as in [the handoff](README.md).

## Walkthrough

Run the Vite dev server and use these paths. The two new poses are implemented in src/pilot/area.ts. Camera centres are in map metres. Angle estimates are in degrees. The eye follows the floor at 1.62 m. The actual FOV varies by viewport.

|Entry|Pose|Action|
|---|---|---|
|`/pilot.html?cam=W1&t=midday&q=performance`|x −169.539214, z 67.852880, yaw 236, pitch −11|Start at Miguel. Step right about 0.5 m to centre on the lane at yaw 239.2 and walk west past both grilles, the sign, transverse path and drainage slot to the crest. Stop at the road edge.|
|`/pilot.html?cam=W1E&t=golden&q=performance`|x −180.182720, z 73.824325, yaw 59, pitch −8|Walk back through the transition to the original pilot. Check the planting edge, soffits and paired covers.|
|`/pilot.html?cam=H11&t=midday&q=performance`|Existing Elena approach|Check the original ramp, then follow the tile grid west. The three risers are on the right. The street threshold is beyond Miguel.|

Use mouse look and WASD or the touch controls. Keep clear of grille projections and the existing Miguel jamb. Use the pilot's settings to change lighting, then Save still to capture the current view.

## Independent findings

Reviewer A examined the original Drive images, map and survey, daylight and reverse renders, close details and the 17-frame downward path. Reviewer B independently reviewed the mesh and material generation and the same walk, including oblique wall views from both ends. Both requested corrections. Neither established metric placement. Photo refs use IMG numbers from [the inventory](photos.md).

|Reviewer and evidence|Location and defect|Correction and retest target|
|---|---|---|
|A and B · 2264, 3094|s=29.5. The inherited three-column grid clipped the fourth column across the lane. A rectangular patch appeared beside the jamb.|Continue the lane lattice over both meshes to the actual upper landing at s≈44.14. Limit inlaid paving to the passage side of the aggregate strip. Check floor00–03, portal and approach0–7.|
|B · ground intersection|Miguel strip started inside the upper lane at a height difference of 1 mm.|Solve the two oblique edges independently at the B0 south edge. Start exactly at +0.60 m. Cast 378 rays through the crossing and require one surface per ray.|
|A · 3094, 2468|Two square lids sat west of the portal. A third was missing.|Place paired ribbed castings at s=28.24 and 28.60 and the smaller cover at 29.14. Offset +0.36, based on the joint visible in 3094. Recheck lids and floor01. Mount frames and raised ribs down to their support surfaces.|
|A and B · 2471, 2266, 3086|s=11.5. Apron grid restarted mid-row. No transverse aggregate beneath the slot at 10.1. Dark ramp and weak joints.|Use fine mottled aggregate headers at both boundaries, lighter worn ramp tiles with irregular joints and a flush margin at s=2. Check floor10–16, drain and reverse.|
|B · section through north outlet|s=10.1–11.5. Thin unsupported side extension under the red grate. Exposed ends at the width change, incline and road.|Start shoulder at slot datum, close fascia and exposed steps in width. Close both kerb ends. Extend grass base to datum. Check rim, reverse, floor11 and floor16.|
|A and B · 2468, 2274|North planting edge was too tall. Taper at s=24.95 overlapped soil at the same height.|Lower and narrow rim. Stop soil box at taper and join to a single trapezoidal surface. Close the end face. Check join and north-facing sweeps.|
|A and B · 3091|Sign wall had an exaggerated dark stripe. The material changed halfway along the south return at o=1.92.|Reduce tide, damp and splash staining locally. Carry the same datum around both terminal returns. Add coping to the returns. Check 3091, returnSouth and returnNorth.|
|B · underside inspection|Oriented boxes had no bottom, leaving open ledges, window heads, sills and eaves. Lantern cap plates left horizontal gaps.|Add local underside faces, closed hard rod ends and sloping lantern roof facets. Verify upward rays at s=17.48, 18 and 20. Inspect eave, ledge and south views.|
|A and B · 3093, 2273|Grille bases lacked projection. Pipe at s=19.63 ended above the paving and lacked fixing points.|Give both grilles a full breast and step, continue pipe to ground and attach collars to the house. Review both directions and repeat clearance probes.|
|B · garden section|Trunk base at s=13.75, o=2.33 began 10 cm above datum.|Extend to soil datum. No planting added to conceal gaps. Check behind shutter and at top of return.|

## Lessons for the coordinator

A straight-down sweep caught defects that disappeared in standing reference views. Include the whole adjacent floor in the sweep whenever a shared material changes. Use oblique upward rays for every exposed type of ledge. A box helper intended for walls standing on grade can silently leave projecting elements open. Match covers by counting grout lines from the nearest fixed jamb. Require the shared edge to have one floor hit even if a depth offset hides the second plane.

W2 should check shared generator order, ground material, camera list and player guards against its own branch. D2 still needs to supply the asphalt, lateral path continuation and opposing hedge. The open ground in the road-facing views is a known handoff. The arch's offset from the registry, facade depths, lid stations, vertical profile and exact tile pitches remain estimated. The shared four-column texture continues to the Elena landing. Its pitch and phase east of the jamb need coordinator review against B0. The ramp geometry, steps, pools and Roam are unchanged.

## Retest record

The first sweep used 185e3ac, including 17 overlapping downward frames, 28 oblique wall views and five detail poses. The correction sweep added eight views of the Elena approach. The 360 × 360 checks have 62° vertical FOV, downward pitch −58°, and stations spaced by 1.85 m. Oblique wall pairs look 33° off the lane from opposite offsets of 0.46 m. Original matched portraits use the [first review camera convention](checks.md). The square sweeps were recorded while preparing f0ee2a2. Final close-ups supersede those frames for the eave, planter, lid thickness and return finish. The six [golden-hour frames](views/completion/golden/) were recorded at f0ee2a2 before the last lamp footing and plaster change. No source photos are included in these sheets.

* [Paving before and after](views/completion/compare.jpg) and [25 downward views](views/completion/down.jpg). Reviewer A verified continuous columns through Miguel, three covers in the correct order and bands at both transverse breaks. Reviewer B found no remaining lane interruption in the sweep. A thin edge beside the existing east jamb and the angled end of its porch inset in [the lid close-up](views/completion/lids.jpg) still need review with B0. The divider and tread/ramp contrast at s=45.45 remain different from IMG_2264. The split itself is present in the photo.
* [North](views/completion/north.jpg) and [south](views/completion/south.jpg) wall pairs. Reviewer B verified that the [eave](views/completion/eave.jpg) no longer showed sky between the tile noses. Fitted continuous bedding behind them and used an integer barrel count per bay. The [terminal return](views/completion/returnSouth.jpg) no longer has a rectangular damp patch. The pipe, grille breast, ironwork and planter ends are supported. Reviewer A still found the north edging bright and prominent relative to IMG_2468. Its geometry remains a compromise between the existing B0 height and the exposed soil.
* [Matched west, approach, sign and east renders](views/completion/walk.jpg). Reviewer A gave a provisional pass and identified a remaining mismatch with IMG_3086 at the [lamp return](views/completion/rim.jpg). The last pass replaces the solid white plinth at s=9.12–10.10 with a kerb, turf and small bearing pad under the post. It also reduces the contrast of flaked limewash below the sign. Those two adjustments postdate the independent reviews.
* The view beyond the street edge remains incomplete. No D2 hedge or opposing gates have been substituted. Neither reviewer approved a surveyed placement or sustained frame rate. Check for temporal shimmer in motion on real hardware, especially around thin bars and lid ribs. Still frames and ray probes can identify interpenetrating floors but cannot certify a flicker-free walk.

## Reproduction

From the branch root with Vite on port 4731, set PLAYWRIGHT_CHROMIUM_EXECUTABLE if Chromium is not /usr/bin/chromium.

```sh
PILOT_BASE=http://127.0.0.1:4731 node scripts/pilot_elena.cjs
PILOT_BASE=http://127.0.0.1:4731 node scripts/pilot_W1_views.cjs /tmp/W1-day midday
PILOT_BASE=http://127.0.0.1:4731 SWEEP=1 node scripts/pilot_W1_views.cjs /tmp/W1-sweep midday
PILOT_BASE=http://127.0.0.1:4731 ONLY=2274,2275,2468,3090,join,drain node scripts/pilot_W1_views.cjs /tmp/W1-golden golden
```

## Verification results
* Production build and placement gate passed on the integrated completion code and again for 0a11d32. The production build reported large chunks. Reference preflight reported 687 entries, 645 reviewed, zero problems. The generated public/patio-walls.json diff was restored. Seven Python checks passed for the lane edges, patio walls, threshold, Dalí street, levels, Elena walkway and gated entrance.
* The final midday capture passed three out-and-back player walks, 435 ground samples with maximum height difference below 0.003 mm, all 378 intersection probes, three underside probes, grille clearances and road stop. Golden hour at f0ee2a2 passed the same W1 checks. Both lighting runs toggled and restored sound and saved a JPEG through the pilot UI. These measure internal consistency and control behaviour.
* `npm run test:layout` still fails at the documented pre-existing South Dalí approach rise of 0.16 m (expected 0.05–0.12 m). That is a separate Roam assertion. The W1 crossing uses its own surveyed profile. No Roam geometry or tests were changed.
* The unchanged pilot_elena.cjs passed on f0ee2a2, including its Elena stair, bay, gate, Miguel and headroom checks. The last changes affect the lamp bed and plaster shader. The final W1 regression then passed on those changes.
