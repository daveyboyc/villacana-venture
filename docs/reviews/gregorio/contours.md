# Gregorio · Luz crossing faces

Follow-up to [the independent return on 450fd28](https://github.com/daveyboyc/villacana-venture/pull/838#issuecomment-8255723149). Compare against main 47128694fe975eeffd4cc3941668311e37065fe6, including Elena 25. The merge kept Elena's cover and private reservation along with Gregorio's mounted fallback. No changes to access, surveyed heights, island collision or the private ramp. No changes to #853.

## What changed

A triangle of the Base ribbon can cross the translated round end of Bolivia and the straight entrance outline twice. Its vertices can all sample the same step even when the interior contains another step. The old 25 mm anchors missed those returns.

The local adapter uses X3's existing Bolivia segment, 2.3 m pedestrian radius, entrance ring and the cardinal search distances from extendGround to identify sides of the grade. It subdivides around the endpoint and reentrant corners, bisects crossing edges and checks both sides of each chord. New faces connect the two levels vertically. Positions relative to a nearby integer origin preserve the small offsets in Float32. The walking callback still supplies the levels. The endpoint assumptions depend on the current X3 outline and search order. These transitions represent discrete fallback heights, not surveyed kerbs.

## Player returns

Signed millimetres of visible support above walking grade. Negative values mean the feet are higher. The same Player followed the oblique approach, road stops, approach again and margin toward the reverse camera, then retraced the path. No intervening teleport. The [regression](../../../scripts/coverage/gregorio.cjs) includes both this route and the previous one.

| x, z | Main | 450fd28 | Refit |
|---|---:|---:|---:|
| −111.385, −74.300 | +48.23 | +82.48 | +0.61 |
| −110.3625, −75.4775 | −116.67 | −90.78 | −1.26 |
| −110.3975, −75.4575 | +28.86 | +87.75 | +0.40 |
| −109.635, −71.265 | −120.64 | −141.39 | −0.21 |
| −109.630, −71.265 | −121.83 | −146.70 | +0.02 |
| −109.365, −71.3075 | −44.35 | −95.27 | −0.02 |

Downward rays from 0.5 m above walking grade every third frame gave 654 moving samples per run. Range on main −350.00 to +136.73 mm, on 450fd28 −146.88 to +111.09 mm, on refit −10.15 to +8.94 mm. The reported stops repeated in reverse to the precision shown.

## Independent offsets

For each state, project world-space triangles from visible ground meshes with visible ancestors and materials. Select the highest covering triangle at each x,z. Activate the backing at (−115,−69) or deactivate at (−106,−74.5). Compare both to the same walking heights. These are builder checks. The standing reviewer still needs to verify the pushed head.

* Nine 100 mm squares with 2.5 mm spacing, 15,129 probes including overlapping windows. Centres are the five review stops plus (−110.775,−74.325), (−109.975,−71.25), (−110.5,−71.375), (−110.1,−75.85). Repeat shifted by (+0.83,+1.59) mm. Both states changed from 42 and 39 samples beyond ±60 mm on 450fd28 to zero. Unshifted range −26.13 to +58.07 mm, shifted −12.84 to +7.43 mm. The +58.07 mm at (−109.64,−71.255) is worse than +18.86 mm on main and +0.05 mm previously. This is close to the review threshold.
* 3,726 adjacent public x or z pairs with grade differences over 70 mm on the 25 mm strip. Sample across each at 2.5 mm intervals starting 0.9325 mm along and 0.67 mm perpendicular. Of 37,260 samples, 195 active backing readings exceeded 60 mm, all on base-walk-ground (170 unchanged, 25 improved against main). Active range −13.39 to +83.66 mm, inactive −13.39 to +42.39 mm. No new or worse reading above 60 mm.
* Three further offsets (along, across) in mm of (0.59,−1.14), (1.9725,+3.68) and (1.45,−5.88) over the same crossings. 111,780 probes in each state. Of 535 active readings above 60 mm, 534 are backing (451 unchanged and 83 improved). One on the margin at (−111.92614,−69.75941) improves from −104.20 to −80.98 mm. With backing off the same margin improves from −861.46 to −80.98 mm. Two additional inactive X3 readings at x −112.28088 and z −69.72855 and −69.72605 are unchanged at −859.54 mm. Both have backing within 31 mm when enabled. The worst increase against main ends at +54.78 mm in absolute magnitude. A narrower straight bevel reduced some errors but worsened other crossings above 60 mm and was discarded.
* Full [25 mm comparison](surface.md) of 110,388 public and 64,353 restricted positions. All 19 earlier failures remain clear. Active −13.63 to +82.24 mm, inactive −13.63 to +15.07 mm on public ground. The 61 active samples above 60 mm all match 450fd28 on existing backing (54 unchanged vs main, seven closer). Inactive has none. Counting increases in absolute error over 0.1 mm against main, 110 active and 106 inactive positions worsened, maximum resulting magnitude 9.99 and 4.42 mm respectively. Restricted positions changed by −0.07 to +0.16 mm versus 450fd28.

These finite scans cannot rule out arbitrarily narrow discrepancies on discontinuities. No source evidence for an alternative physical grade was introduced.

## Matched entry points

Phone 390 × 844, Performance, midday. Left image from 450fd28, right from the refit.

| Public start | Returned | Repair |
|---|---|---|
| [oblique](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.7,-73.1,145,-33&q=performance&t=midday) | ![Returned oblique](surface-oblique.jpg) | ![Repair oblique](contour-oblique.jpg) |
| [reverse](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-108.1,-70.6,298,-32&q=performance&t=midday) | ![Returned reverse](surface-reverse.jpg) | ![Repair reverse](contour-reverse.jpg) |
| [step](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-109.4,-71.3,310,-28&q=performance&t=midday) | ![Returned step](surface-step.jpg) | ![Repair step](contour-step.jpg) |

[Desktop oblique](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.7,-73.1,145,-33&t=golden&q=balanced) at 1280 × 720, Balanced, golden hour. Both starts were walkable with Gregorio mounted and 62° field of view. Local Chromium with SwiftShader, extended diagnostic wait of up to 720 seconds. This verifies entry, not normal startup performance.

| 450fd28 | Refit |
|---|---|
| ![Desktop before](contour-desktop-before.jpg) | ![Desktop after](contour-desktop-after.jpg) |

The stepped shadow and abrupt plain asphalt to textured X3 boundary remain apparent. The seven original JPEGs were checked independently and remain private. This return addresses the walking surface and integration only. Full Base parity, public connectivity and [Elena finish](inventory.md) remain open. No additional site detail or new public access inferred. Keep #640 and #656 open.
