# W1 review ledger · e6dac00 · isolated pilot
Independent survey subagent, coverage and proposal (14 December 2026). Provisional pass with corrections. The plan overlays the Esri ground raster using ground.json bounds and the inverse lane transform, 30 px/m. Cyan registry, yellow zones, pink B0 Miguel sides and red breaks. No measured placement approval.

* IMG_2262/64/65 are Elena controls. IMG_2263 looks across lawns. IMG_2274 faces east with banana north, lantern south. IMG_2471 and 2289 show the ascent to Dalí, a white litter box and green post. The full-resolution 2471 crop overturned the first count of four tiles. Five on the apron and four up the lane. The dark square is a patterned service hatch. Short north grate and separate red drain at planter, no full-lane Elena grate.
* Preserve B0 Miguel, whose corners in lane coordinates are (25.655,0.816) and (29.061,1.624). Centre 27.358 versus registry 26.335. Do not duplicate the opening. Preserve transverse path at s≈10–11.5. Sign on south wall before the house, not a door.
* Independent level check against the centre samples in levels.csv. Relative to the 6.255 m upper lane median at pilot +0.60, the proposed profile differs by about 0.048 m RMS, worst +0.105 m near s=10. The survey resolves neither individual kerbs nor grate height. Use 0.38 m drop from crest, review the drain in profile. This is a fit to the source, not a held-out measurement.

## Second reviewer · structure, levels, generated filler
Independent structure subagent, e6dac00 plus the proposed W1 integration, 14 December. Checked the six Drive views 2471, 2266, 3090, 3091, 3093 and 2468, archival Inspect comparisons in docs/reviews/cervantes-lane-edges, plan, profile and implementation. New Inspect attempt initially showed a loading screen. Provisional pass conditional on two corrections.

1. The separate red grate extended past the slab. Added an aggregate shoulder under the whole grate at the north planter.
2. The clay grid switched to the rotated B0 shader just before the covers at Miguel. Continue the grid across Miguel to a narrow transverse joint east of its far jamb. Keep the inset flooring inside the passage.
3. The parking lip was 12 cm above the road. Taper to the surveyed grade with a 23 mm rim. The crest falls towards the lane. B0’s ramp is untouched.
4. B0 walk ends at local 17.206, W1 collision overlaps by 0.284 m. B0 mesh intersects s=17.140 at RAMP 30. Level fit passes provisionally, no second stairs.

The early broad counts in the inventory are refined by the full 2266 crop. The southmost apron column is cut. The raised white wall has a litter bin, not a residential letter box.

## Independent visual review 1 · revise

Fresh visual reviewer on the e6dac00 W1 integration in the isolated worktree. Compared original crops, eight rendered views (including join and drain), baseline 2275, 2468, 3090, and Inspect Layout. The reviewer found the slope direction plausible and the four-column join continuous. No definite detached leaves in the supplied views. These observations do not cover every possible viewing angle.

|Rank|Basis|Expected versus observed|Owner and retest|
|---|---|---|---|
|1|3091|Left-to-right ivory lettering. First sign mirrored and cropped.|W1 reverse order and atlas orientation, recapture looking 107°.|
|2|2471, 2275|Asphalt and hedge opposite. Bare terrain, exposed ends of side strips.|D2 street required before acceptance. W1 supports separate red grate and holds side opening clear.|
|3|Appearance|Dark foliage and grout in shade, sharp edge of shadow.|W1 meter each camera, add local reflected light from white walls. Check golden hour.|
|4|2468|Low rim changes size and position at B0 seam.|W1 taper to B0 section, show arch in reverse.|
|5|3091,3093|Louvres in place of a single raised shutter, grille needs a solid breast.|W1 single panel, scalloped trim, inset sill, paired rails.|
|6|2275,3086|Bare stems instead of overhanging growth at the toe of the north bed.|W1 add cycad and lower flowering sprays on rooted branches.|
|7|3088|Pale tiles lack pale joints, hatch contrast and mineral wear.|W1 strengthen mortar and wear, raised ribs on service lid.|
|8|2468|Pair of utility covers bright instead of dark iron.|W1 switch to green-black iron and recess lines.|
|9|Appearance|Repeated rectangular blocks below wall and near belt course, apparent beam over lane.|Check shadow and plaster close up. Do not assume a structural beam.|
|10|Framing|Missing banana and arch, access lid cropped.|Move 2274 west and 2468 east toward Miguel, step back for 2275.|

## Independent visual review 2 · corrected direction, appearance still provisional

The same reviewer compared all eight new stills with original crops. The new sign reads correctly, the covers are dark, the four columns continue across the B0 join, the grate is on the correct side and the banana is visible. No obvious floating leaves. Reviewer retained concerns about a flickering sill, square plaster stains, radial branches, the north kerb, hatch wear, the hood profile and the overhead projection. The initial fresh Details view was obstructed.

Final changes following that review
* Lift the shutter cap 11 mm above the scallops and give the waved hood a second lip. Remove the two generic hard-cutoff sill drips from these wall surfaces and anchor the weathering to the upper lane. The original material assumed ground zero.
* Fork the tree into three leaders and smaller angled limbs, vary the length of banana leaves, broaden the striped blades and taper the last 0.83 m of the low north kerb.
* Check the apparent beam by casting vertical rays at o=0.34 from s=16 to 31 in 0.2 m increments. First overhead intersection at 25.8 is the B0 Miguel soffit at y=6.36. Same result in the baseline. Retain the B0 eave pending coordinator review. The hatch still lacks some abrasion.
* Preserve generator order. Simply deleting generic beds and climbers changed candidate counts from 378/70 to 308/64 and moved unrelated seeded plants. Retain the original candidate order and roll back the affected geometry and instances. The final architecture probe returned 378/70, and the same nearby climber start stations as baseline.

## Independent walk · integrated second iteration
A separate reviewer exercised the actual Player on 224 × 336 Chromium with touch emulation. Starting at s=41, walking west to s=2.2003 and back to 41.005 at 1.4 m/s and 30 Hz, offsets −0.64, −0.35, 0 and +0.35 passed in both directions. Peak eye smoothing difference 9.59 mm, maximum frame height change 4.79 mm. Ground rays within 0.00223 mm near s=17.14. These values measure consistency, not accuracy against Villacana.

One reverse run hugging o=+0.64 caught the B0 Miguel jamb guard at s=25.501. The reviewer found only 7.5 cm at the projecting grille near 22.83. Keep the B0 guard. The final integration patch limits the player centre to +0.54 within 0.86 m of that grille and +0.67 within 0.93 m of the first one. Test the centre corridor and the tighter edge separately. The player must steer around projections. The review used simulated movement, not real gestures or a physical phone. No through walk on D2.

## Reference model cross-check
The final overhead [Details](inspect-details.jpg) retry from inspect=-181,74.1,26,79,31 resolves the earlier obstruction. Compare [Layout](inspect-layout.jpg) and the [aerial overlay](plan.jpg). These are Roam reference views. The continuous clay strip in Details projects into the carriageway, the side path is open on both sides and the tall bed wall ends near the crossing. Use the opening and wall return as context. Stop the W1 walking surface at the approach edge, take the drain and the change in pavement from the photos, and leave road surfacing to D2. The overhead model cannot resolve the grille offsets or sill heights.
