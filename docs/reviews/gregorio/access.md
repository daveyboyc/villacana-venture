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
