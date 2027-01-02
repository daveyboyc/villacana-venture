# Gregorio public approach and terrace

Starting point is db921e5b on main after #838 and #873. David's 2 January 14:22 instruction opens the public driveway, restaurant exterior and terrace in Afterlight. The hall, rear, raised gardens, boom and neighbouring private ground remain closed. This supersedes the corresponding closure expectations in the [previous inventory](inventory.md).

## Reproduction plan

Use X3C and walk from the public side of the Luz boom, Loira, Bolivia and the car park. Cross the driveway mouth between the monument and entrance pier, pass both sides of the dining groups via the two visible ramp openings and retrace. Compare the actual Player with the displayed surface and the unloaded state. The long straight segment from (−173.52, −38.73) to (−110.85, −78.93) in David's December boundary crosses the driveway. Preserve that survey as the reference for the existing paving blend.

Affected IDs are gregorio-driveway-forecourt, gregorio-restaurant (exterior, terrace, ramps and furniture), gregorio-surroundings and calle-de-la-luz-road. Estimated geometry remains open for independent verification under #640 and #656.

## Main reproduction

On detached db921e5b, X3C, Performance, 390 × 844, midday, hold W facing 321° from (−119, −70). The [player stops on open setts](access-before.jpg) at (−120.97047, −72.43333), feet 1.541 m. The following traces used the actual Player with 30 Hz forward and look input. Each path converges on (−121, −73). No fall or rebound. The axis slide settles against a diagonal line. Unloaded and remounted stops repeat exactly.

| Start | Last x, z | Feet m | Terrain 5 cm ahead m | Paving there m |
|---|---|---:|---:|---:|
| Luz −112.4, −75.3 | −120.67618, −72.62647 | 1.523 | 1.527 | 1.533 |
| Loira −117, −68 | −120.87218, −72.49918 | 1.535 | 1.537 | 1.544 |
| Bolivia −106, −74.5 | −120.72151, −72.59682 | 1.526 | 1.529 | 1.535 |
| X3 −107.8, −61.9 | −120.82338, −72.52951 | 1.532 | 1.535 | 1.543 |

All four next points fail insideBoundary. None hits a mounted blocker. The 0.45 m step limit is irrelevant at this seam. Farther along, fallback heights of 2.240, 2.583 and 2.520 m at the court (−130, −76) and ramp feet (−139.07, −78.57) and (−135.36, −80.49) disagree with 1.910, 2.257 and 2.196 m rendered. Separate problems emerged after opening access. The ramp heads began 22 cm behind the slab face, the coarse backing broke through at (−137.556, −83.306), and the original nine sets left isolated pockets between chair backs.

## Structural choices

The shared exception in src/pilot/baseGround.ts extends only the mounted Elena world's December limit and grade lookup on supported Gregorio surfaces. Base clearance, reserved ground, family solids, canStep and the surveyed limit for all other ground still apply. The local index takes upward faces of the actual setts, ramps and slab in B0 metres. A remount replaces it. Disabled scenery grants no extra access. Keep the backing underneath the slab and grade the same two toes up to the slab face. Leave #873's asphalt projection intact.

The nine seasonal groups follow the three existing rows, with the inner tables drawn aside to clear a central aisle and the first row 30 cm farther from the rail. Treat each group including the pulled-out chairs as one solid with 23 cm shoulder clearance. Keep the raised island, palms, planter fronts, both rail returns, posts, enclosed buildings and boom out of the route. These are inferred gameplay clearances and estimates, pending field correction. The [older probe](../../../scripts/coverage/gregorio.cjs) explicitly requires this public court and both ramp feet to be private. It remains unchanged. Use the new [walk](../../../scripts/coverage/gregorioWalk.cjs) for January access.

With Vite running, use `PILOT_BASE=http://127.0.0.1:4640 node scripts/coverage/gregorioWalk.cjs`. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE for a system browser. Only initial street positions are teleported.

## Walk results

The repeatable walk starts at the four street positions above. It uses the production Player with forward, steering and release input at 30 Hz. It crosses the former limit, follows the setts, climbs one ramp, goes up the aisle to the closed door, comes down the other ramp and reverses the circuit to its original street. Luz also takes the northeast side and Loira takes the southwest. One centred and three offset lines test both gaps. The backed floor and the actual rendered triangles are sampled separately beyond the old boundary.

| Departure | Offset across ramps | Samples outside original limit | Return x, z |
|---|---:|---:|---|
| Luz | −16 cm | 2,624 | −112.4022, −75.2903 |
| Loira | centre | 2,935 | −117.0122, −68.0081 |
| Bolivia | +16 cm | 1,584 | −106.0020, −74.4884 |
| X3 | +9 cm | 1,587 | −107.8083, −61.8989 |

Four complete returns, then the same four after remount. Maximum target change per tick 20.31 mm, maximum moving foot difference 40.60 mm as the player settles on the incline. Each start recovered within 18 mm. Zero unsupported samples or backing protrusions on those paths. When the family leaves, all four stops match main exactly. Its island tip and camper arrow collision are removed and restored with their meshes. The test checks the nine table anchors, chair positions and representative closed points separately. No claim for all possible offsets or the rest of the resort.

The old Luz ground fixture drives into the raised island at (−115.58, −73.31). Main and candidate both stop there. Its nonzero result is recorded separately from the public walks above. No baseline changed.

### Keyboard comparison

From the same start and heading with the normal HUD, holding W crosses the old line. On the branch the capture at frame 23 reads (−121.07256, −72.55940) with feet at 1.556 m, 16 cm beyond the old stop. This is a snapshot in motion. The full Player circuits above prove continued travel.

| Main, stopped | Branch, moving |
|---|---|
| ![W on main](access-before.jpg) | ![W on branch](access-after.jpg) |

## Comparison after the second pass

Selected phone captures at 390 × 844, Performance. The street and terrace comparison started on 3fc1123e. The doorway and awning close-ups were repeated on 895a9339 after the only subsequent change, seating the mat on a 14 mm binding. The main set covers ten public poses. The candidate adds the court, door, aisle return, ramp, side, reverse and shade. Each has an eye and low view in both lights. Camera placement for these stills is separate from the input walks. The street pairs share position, heading, tilt, time and eye height. Use the original links for context. Their cameras are unsolved. Google Street View, October 2024. Imagery © Google 2026.

| Context | db921e5b | Gregorio branch |
|---|---|---|
| ![Loira entrance](../../../reference/google-maps/03-street-view-loira-entry-barrier-2024-10.jpg) · −117, −68, 310°, +4° | ![Loira before](jan-loira-before.jpg) | ![Loira and apron](jan-loira.jpg) |
| ![IMG_3130](../../../public/photos-ref/IMG_3130.jpg) · old stop looking toward the front, 321°, −4° | ![At the limit](jan-stop-before.jpg) | ![Front and palms](jan-stop.jpg) |
| ![Bolivia exit](../../../reference/google-maps/04-street-view-bolivia-exit-barrier-2024-10.jpg) · −106, −74.5, 289°, +4°, golden hour toward the boom | ![Before at the boom](jan-boom-before.jpg) | ![Boom and layered crowns](jan-boom.jpg) |

There was no corresponding public walk onto the terrace on main. The first two doorway views compare the adapted overnight detail with the second pass. The low shot is 42 cm above ground. The gallery covers different parts of the walk. The return through the piers is at golden hour.

| Door before second pass | Finished joinery | Low approach |
|---|---|---|
| ![First pass](jan-door-first.jpg) | ![Glass and handles](jan-door.jpg) | ![Grip and tile edge](jan-ramp-low.jpg) |

| Court | Ramp and aisle | Return through the piers |
|---|---|---|
| ![Court](jan-court.jpg) | ![Ramp](jan-ramp.jpg) | ![Return from terrace](jan-return.jpg) |

| Dining under the shade | Side rail | Return toward X3 |
|---|---|---|
| ![Chair backs and awning](jan-shade.jpg) | ![Tapering rail](jan-side.jpg) | ![Exit](jan-back.jpg) |

| Car park | Luz and painted kerb | Low view by the sign |
|---|---|---|
| ![X3](jan-corner.jpg) | ![Luz](jan-luz.jpg) | ![Apron edge](jan-sign-low.jpg) |

### What changed against the audit

Only the seven source changes between 1550f1a0 and 4da7a2c9 came across. The old access instructions and checkpoint on that branch no longer apply. For comparison use X3C in midday and golden hour, at 1.62 m and down at 42 cm. At −110.7, −73.1, heading 145° faces the road and parking signs. For the restaurant use 321° from the forecourt mouth.

* **Fronts and cover** · 1, 2, 4 and H1/H9. In shade the two panes now separate from the transom, pulls and lower panels. Added timber beads and fixings, muted reflection, a bound mat, shade pivots, seams, roll ends and an eaves groove. Mat, glazing treatment, lamp details and profiles inferred. The closed shell still has no interior. The repeated reflection is a material effect. The glass reads very dark at golden hour.
* **Ground and levels** · 3–7 and H2/H11. Narrower grout leaves the diamond corners distinct. Granular inclined slabs now meet the slab face. Setts, header, grated channel, slotted cover and drainage return read separately. The inferred asphalt apron extends about 2.7 m from the header and drops below the backing at its edges. At the sign a straight seam with the coarser approach is still visible from low down. Its extent needs a continuous Loira view. Leave the older #873 Luz projection and private paths alone.
* **Boundaries and fittings** · 1, 3–6, tables and H6/H9. Side rails follow the taper. Courses turn around the piers. Added lettering contrast, sign returns, lantern glass and finials. The nine sets have rounded edges, slotted backs and a clear aisle. Seasonal arrangement and construction details inferred. The existing stepped garden edge, cabinet and barrier stay in place.
* **Planting** · 1, 3–6, 3130 and H12/H6. Existing stems gain bark and the broadleaf trees have kit sprays on crown and fork surfaces. Flower clusters and rock faces break up the lower beds. Some angular cards and rounded shrubs remain conspicuous from the road. The side horizon beyond the hall is sparse. Keep the service boundary, mirror position and rear planting open until photographed.
* **Pools** · No evidence for a pool or water access here.

No measured placement, height acceptance or whole-area rating is implied. Review the public loop independently against [the audit](audit-0102.md), [full register](inventory.md) and [Elena controls](../elena-standard/standard.jpg), including the low side of the kerb and the return from the door. Keep the missing views in the audit open.
