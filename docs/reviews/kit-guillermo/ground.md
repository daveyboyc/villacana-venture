# Guillermo ground at the Jorge crossing

[Review finding](https://github.com/daveyboyc/villacana-venture/pull/833#issuecomment-8234106111) on `b0d87274`. Use the regular /afterlight controls at 390 × 844, midday, Performance. The original climb and lawn images are from the earlier planting stage.

| J2C pose | Before | Repair |
|---|---|---|
| −17.972, 130.282, 308, −7 | [Aerial under roots](before-approach.jpg) | [Approach](after-approach.jpg) |
| −18.323, 129.676, 308, −7 | [Full lawn](before-inside.jpg) | [Inside](after-inside.jpg) |
| Back to first pose | [Aerial returns](before-return.jpg) | [Return](after-return.jpg) |
| −17.571, 130.975, 330, −12 | [Tile penetration](before-south.jpg) | [South](after-south.jpg) |
| −33.355, 103.715, 330, −15 | [Shop turn](before-landing.jpg) | [Landing](after-landing.jpg) |

The survey patch replaces the wide J2 lawn on the first and third views. Walk the 70 cm segment in both directions. Check the bases of the four stems across the lawn, then the four uphill. The repair retains a local turf surface over both backings. The landing still uses Enrique's treads. Distant aerial imagery remains beyond the shop. Turf extent is inferred from the existing J2 lawn and paving, with IMG_2773, IMG_2774 and IMG_2823 for context. No new access or measured placement.

For each vine, take its lowest rendered vertex within 30 cm of its anchor. Cast vertically through the visible ground meshes only, excluding hidden parents. The four lawn gaps were 234.8, 222.5, 209.4 and 184.8 mm on approach. At map (−19.21, 126.15) the old aerial rose 56 mm through a square. In the repair the square is 40 mm above the turf and 155 mm above the aerial.

A second check sampled five tracks in Jorge coordinates at s = 135.1, 135.6, 136.16, 136.45 and 137.2 m. For each of the four distinct camera positions, compare the highest visible Guillermo paving or Enrique tread against the local turf and active aerial at 10 cm spacing from d = 4.9 through −33.4 m. All 1,920 samples per position cleared the backing by at least 39 mm. Walking permissions are checked separately.

The repair replay used the visitor thumbstick via touch events, followed by the reverse movement to the original position. The displayed backing changed from aerial to authored lawn and back. In the same order, the full-frame WebGL draw counts were 145, 144 and 145. The eight lowest vertices were 19, 33, 23, 13, 13, 11, 15 and 10 mm below visible turf in all three samples, rounded to the nearest millimetre. The Silvia strip still followed the survey backing. No vine was moved.

## South return · 31 December

[Second finding](https://github.com/daveyboyc/villacana-venture/pull/833#issuecomment-8237014612) on `fca35e0d`. The comparison above describes the first repair. At J2C (−16.765, 129.965), (−16.679, 130.342) and (−17.640, 130.908) the old turf stood 293, 259 and 100 mm above the player. Look down at 160°, −47° at the planter, then out along the lane at 150°, −17°. Return facing 330°.

IMG_2823 supports octagonal paving beyond the planter. The repair continues the existing texture, phase and width to the building return near Jorge d = 11 m. This extent and the adjoining turf are inferred. Keep the same walking limits. The return samples the existing terrain after mount. Its grid follows the discrete offsets in `baseGround.ts` near the end of the authored floor. Recheck the join if those offsets change.

For each of the inside and south camera states, cast down through visible ground meshes with visible ancestors. Sample Jorge s = 134.85 through 138.10 and d = 4.701 through 7.951 at 5 cm intervals. Of 2,949 walkable samples in each state, 2,478 hit the octagons first and 471 hit turf. The highest ground was 6–44 mm below the player grade. This checks sampled support only. The aerial remains beyond the buildings outside the local repair. The greenery is inferred and more regular than the originals. Whole-area finish remains open.

Matched J2C frames at 390 × 844, midday Performance, with controls. Before is fca35e0d. After is 24ec16c, before restoring the original octagon mesh name for Jorge’s floor lookup. The player followed the lane out to the east verge and back using movement inputs.

| Pose | Before | After |
|---|---|---|
| −16.765, 129.965, 160, −47 | [Before](planter-old.jpg) | [After](planter-new.jpg) |
| −16.679, 130.342, 160, −47 | [Before](east-old.jpg) | [After](east-new.jpg) |
| −17.640, 130.908, 150, −17 | [Before](centre-old.jpg) | [After](centre-new.jpg) |
| −17.571, 130.975, 150, −17 | [Before](out-old.jpg) | [After](out-new.jpg) |
| −18.323, 129.676, 150, −17 | [Before](lane-old.jpg) | [After](lane-new.jpg) |
