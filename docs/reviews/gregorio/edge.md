# Luz entrance margin · visible support

Follow-up to [the second review repair](return.md). The standing reviewer returned the 98 mm deviation on eff84cd34de3e4b52e2d950b9944e311ad38404b without issuing a formal verdict. Main for this comparison is c223e554363cd1a7fa987489892aeb89eb9e9d09.

At the curved end of Bolivia beside the straight X3 entrance, a triangle can have three low corners while a higher strip of walking grade crosses it. In the Gregorio margin only, sample the midpoint of each apparently level edge. When the existing terrain callback reveals a hidden band, share a midpoint between the adjoining faces and apply the existing edge fitting to both halves. Check both sides of the line between cuts and refine inside the triangle where the line misses the turn. The walking function, Base ribbon, island solid, surveyed heights, private closures and X3 remain unchanged. The [source manifest](inventory.md#published-jpeg-manifest) identifies the saved reference JPEGs. None establishes a new survey level.

## Movement and support

Walk from (−110.7, −73.1) to (−109.4, −71.3), continue to (−108.1, −70.6) and reverse. The Player reached the middle stop from both directions within 0.001 mm without a reset. The regression tests repeat the crossing after remount. Signed values are visible support minus walking grade, positive above feet.

| At (−109.4, −71.3) | Backing active | Backing inactive |
|---|---:|---:|
| Main | −35.94 mm | −443.96 mm |
| Returned | −98.18 mm | −98.18 mm |
| Repair | +0.36 mm | +0.36 mm |

The normal backing at this point is active. Walking grade remains 0.853462 m.

## Adjacent support and remaining limits

Sampled the highest visible ground triangle in world space, checking ancestors and materials with the backing both active and inactive. Tested in-browser against main and the returned geometry. The comparison excludes roofs, signs and walls. These finite grids cannot establish continuous coverage between samples.

- The 25 mm scan covered x −113.5 to −107 and z −74.5 to −68.5. Of 62,901 positions, 37,401 intersected Luz surfaces. Only 17 changed by more than 0.001 mm from the returned geometry in either state. All 17 are public, within x −109.45 to −109.35 and z −71.375 to −71.225. The worst changed residual was −20.70 mm at (−109.4, −71.275), previously −96.94 mm and −35.96 mm on main with backing active.
- A finer 5 mm scan covered x −109.5 to −109.3 and z −71.45 to −71.15. The 2,498 Luz positions in this window span −20.70 to +48.75 mm in both states. At (−109.375, −71.3) the error fell from −97.18 to −0.09 mm.
- Outside the changed triangles, the 25 mm scan found 23 positions with absolute error above 60 mm with backing active and 24 inactive. Seven exceeded 100 mm in both states. These are unchanged from eff84cd. Some are worse than main. The existing fallback selects discrete grades on either side of an edge. This narrow return does not change that function or establish support at every step.

| Other 25 mm grid positions | Main active, mm | Returned and current active, mm |
|---|---:|---:|
| −111.375, −74.325 | +51 | +135 |
| −110.775, −74.325 | +75 | +138 |
| −109.65, −71.275 | −117 | −148 |
| −109.975, −71.25 | −232 | −143 |
| −109.65, −71.25 | −117 | −144 |
| −110, −70.925 | +85 | +108 |
| −111.2, −69.825 | −163 | −120 |

On the original 100 mm scan, all 4,044 restricted samples had visible cover in both states. Of 6,917 public samples, seven exceed 60 mm with normal backing (eight on eff84cd) and four with backing inactive. No sample on this coarser grid exceeds 100 mm. Only the returned point changed on that grid. Two unchanged margin samples warrant review against main at (−110.9, −70.1) and (−112.1, −69.6), now +63 and +60 mm compared with −22 and +33 mm on main.

## Matched phone views

Performance at midday, 390 × 844 with walk controls. The stepped shading along the wider X3 transition remains visible. These are rendered comparisons, not photographs or evidence of new access. Keep #640 and #656 open.

| Camera | Main | Repair |
|---|---|---|
| [oblique](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.7,-73.1,145,-33&q=performance&t=midday) | ![Main oblique](edge-main-oblique.jpg) | ![Repair oblique](edge-fix-oblique.jpg) |
| [reverse](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-108.1,-70.6,298,-32&q=performance&t=midday) | ![Main reverse](edge-main-reverse.jpg) | ![Repair reverse](edge-fix-reverse.jpg) |
| [step](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-109.4,-71.3,310,-28&q=performance&t=midday) | ![Main step](edge-main-step.jpg) | ![Repair step](edge-fix-step.jpg) |
