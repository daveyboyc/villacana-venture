# MP1 · Middle pool west bank (#423)

Pilot base be5a70fa8914b5775113afadf1bf5222473afe11. Queue worker pilot/issue-423. **Provisional terrain**, ready for technical review. No new through route or surveyed placement. Compare [MP1](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=MP1&t=midday&q=performance), [reverse](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=MP1R&t=midday&q=performance) and [southwest](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=H20&t=midday&q=performance).

## Scope and evidence

The pilot had two isolated flights on a flat plane. The new surface rises from the back of middle-pool-west-planter and its short return to the upper approaches. It supports the sides of middle-pool-north-white-steps and meets middle-pool-sw-steps at the W2 landing. The registry and [B0](../B0/README.md) path, west wall, cap, pergola, door, pool rings, drainage, W2 tile grid and riser positions stay fixed. The NW flight now ends on a 0.65 m landing, with 0.22 m left at its far edge. No route beyond it, no Miguel opening or pool barrier.

[Esri aerial, zoom 19](aerial.jpg) · [Inspect Layout](layout.jpg) · [Show details](details.jpg) · [W2 aerial and registry](../W2/plan.jpg) · [middle pool notes](../../../MIDDLE_POOL.md) · [W2 verification](../W2/verification.md). The Elena south line passes east of the L-shaped bed. Inspect shows a planted stone strip and upper tiled surface to its west. The pilot models their grade with the existing ground shader. The outer slope returns to local ground within the modelled patch. Its sharp NW crease, the upper finish and concealed frontage line remain estimates.

IMG_2331 (repository copy) shows the fork and white noses on the right. Full-size Drive IMG_2332 shows the lower stone path, drain, high hedge and north return. IMG_2333 shows rough steps to the right of the tiled ramp. IMG_2711 and 2712 look back down across the split, margins and stone transition. No solved pose among these five. No original images in this change. No new filler or architectural details. W2 retains the 56 mm registry conflict from #384 and #408 owns tread and porch finishes.

## Heights in metres

[Survey analysis](../../lidar-levels/README.md) and data/terrain.json use PNOA-LiDAR 2020–21 MDT 1 m, © IGN Spain via REDIAM, CC BY 4.0. The reference zero is 5.05 m orthometric. The deck estimates differ by 0.05 m between surveys. Plan uncertainty is about 1 m and the grid softens individual risers. These are limits on comparison, not per-tread accuracy.

| Flight | Survey foot → top | Photo rise range from levels_survey | B0 foot → top | Rise residual | Top residual |
|---|---|---|---|---|---|
| SW | .16 → .69 | .45–.55 | 0 → .50 | −.03 | −.19 |
| NW | .40 → .92 | .30–.55 | 0 → .50 | −.02 | −.42 |

Both flights have three equal local risers. NW at 1.65, 2.45 and 3.25 m from (−138.65,88.72) toward (−142.90,90.30), width .82. SW at .05, .50 and .95 m from (−135.63,100.42) toward (−137.85,101.77), alongside a 2.60 m ramp. Keep the two local foot datums separately pinned. Adding the survey heights would break the deck path and W2. The survey's .23 m difference between heads remains unresolved. MP1 needs a continuous level traverse from the drain past both feet and heads to the gate, and reciprocal photographs along the rear wall from each landing showing the door sill and both wall ends. Recheck against the 0.30 m RMS placement criterion with held-out points before claiming measurement.

Cross-sections follow the rear edge from (−139.29,90.67) to (−135.75,98.50). Sample east toward the path along (+.911,−.412) and west in the opposite direction. The last column samples the transition back into the surrounding pilot.

| Fraction | Path +1.9 | Rear wall | West 1 | West 2 | West 3 | West 4 |
|---|---|---|---|---|---|---|
| North | 0 | 0 | .108 | .281 | .454 | .419 |
| ¼ | 0 | 0 | .129 | .254 | .427 | .319 |
| ½ | 0 | 0 | .129 | .259 | .400 | .368 |
| ¾ | 0 | 0 | .129 | .259 | .388 | .416 |
| South | 0 | 0 | .076 | .151 | .328 | .406 |

For comparison, reference siteY at the midpoint gives .02, .15, .39, .67, .88 and .97 m. The survey supports the direction of rise. The pilot compresses it to B0's existing landings. No shared terrain or confidence changes.

## Reproduction and review

With Vite running, set PILOT_BASE to its origin. Run node scripts/pilot_MP1_views.cjs base against the base and repeat with final against the candidate. It writes /tmp images using fixed poses listed in the script, 62° vertical field, 560 × 315, Chromium software WebGL, midday performance preset. These are matched pilot comparisons at estimated viewpoints. Left column before, right after.

[North views](nw.jpg) show approach, reverse, low tread and an elevated diagnostic along the back. [South views](sw.jpg) show IMG_2333 approach, IMG_2711–12 reverse, downward join and IMG_2332 lower path. The elevated diagnostic is outside the playable route.

Run node scripts/pilot_MP1_route.cjs for 905 samples including both directions on both flights, ramp, bank sections and the tapered margin. Maximum difference between rendered contact and floor height was 6 mm at the step lip. The deck and water ring points keep zero datum. W2 route checks covered 735 crossings with unchanged retained counts. Physical performance remains with #410.

* Reviewer A (accuracy) checked coverage, layout, levels and filler at d98ee4aa and all eight matched comparisons at 9f4b6e4c. Provisional pass. The most valuable next measurement is the longitudinal tie to the obscured western frontage.
* Reviewer B (construction) held 06f4b6b0 for a 25 mm gap and 253 mm drop at EVA station 3.025. MP1 now uses the exact W2 corner and planter return. At 9f4b6e4c the reviewer passed all eight views, 1,001 independent seam samples and reciprocal NW checks every centimetre. No overlapping projected triangles. Retest both margins when W2 changes.
* Final review and deployment belong on the PR and issue. No physical-device or photographic sign-off.
