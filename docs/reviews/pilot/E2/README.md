# #390 · Eva east · Build the Teodoro Rojo junction

**Provisional pilot only.** E2 starts in its own scene as J2 does. No connection to the pool, Jorge or Picasso is included in verified route totals. Select E2 from Photo views or [open Eva](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=E2&t=midday). Branch pilot/issue-390 from cbdcfe4ed9d12ebe72534950f55ef719d077e5f3. Worker C2. Related inventory [#134](https://github.com/daveyboyc/villacana-venture/issues/134), [#135](https://github.com/daveyboyc/villacana-venture/issues/135).

## What fixes the route

[Registry and paving overlay](plan.svg) · [Before and after](views.jpg). The grey line is the map trace. The Esri aerial in public/map/ground.jpg supports the lawns, pale path corridors and blocks. It does not resolve the bench positions or individual paving joints. The reference model in Inspect Layout has a dressed approach followed by generic paving. Use the preserved middle_pool.json gateway, eva_walled_lawn.json return and eva_lane.json first run. The middle_pool_lane_frontages.json beds are at the **south** gate. The IMG_2792 porch is off Alberto at −106.94,47.03, outside this walk. No copied porch, repeated private doors or gates, people or plaque lettering.

The photo loop has no accepted Eva features. Coverage grades the initial paving and disputed edges seen. No solved pair fixes these changes, no held-out RMS or placement approval. Web copies were available, original camera files unavailable. E2 keeps the registry intact, removes generic filler from its scene and uses estimates for edges, beds and private setbacks. Preserve the discrepancy ce33b7d08fa2ed9c. Additional evidence needed from −60,51 looking SW to the benches and reciprocal views with a scale across the change on Teodoro around −77,114. Trace the E2 ends again before opening them.

| Camera | IMG | s,d m | yaw / pitch ° | Observation and limitation |
|---|---|---|---|---|
| E2 | 2336 | −11.96,0 | 59.6 / −11 | Flush lawn NW, clipped bed SE, one lawn lamp. |
| E2A | 2504 | .045,0 | 239.6 / −12 | 2676/7 confirm 4 squares, margins and door spur. 2244/2340 show open iron leaf. Pool interior beyond remains outside E2. |
| E2B | 2727 | 38.4,0 | 235 / −20 | Bench SE and private brick steps opposite in 2728/9. Three rises estimated, never applied to public lane. |
| E2C | 2493 | 0,40 | 329.6 / −15 | Squares between close walls, with an estimated planter, step, grate and grille from 2493–95. The porch in 2496–97 stays unresolved. |
| E2D | 2732 | 18.8,0 | 218 / −45 | 2730/1 and 2788 support the bench, grille, narrow wall and change after the T. Bench count and station inferred, allow several metres. |
| E2E | 2235 | 0,78 | 329.6 / −12 | 2237/9 support southern octagons. Extent estimated. |

All cameras use 62° vertical at landscape aspect. Directions and framing approximate. Blank registry elevations, simplified clipped crowns, hidden entrances and missing climbers remain visual gaps for E2. Do not infer access from the spur, garden treads or grass. Unseen roofs and eaves retain massing only.

## Handoffs

Local origin −100.46,74.56 is the mapped Teodoro junction. Positive s faces 59.6° towards Picasso, positive d faces 149.6° towards Jorge. These perpendicular axes differ slightly from the mapped Teodoro bearing. Elevations are relative to the middle pool deck. No step at the east gate per levels_survey.json. The existing lidar_check.py grid in terrain.json gives −.03 at the gateway, −.25 at the T, approximately −.22 on the east plateau rising to −.04 by the end. Teodoro falls to −.32, rises to −.16 around d55 and falls back towards −.30. Smooth those trends and include the paving lift. The final 9 m ease up to match J2, about .17 m above terrain plus .09. The gridded data cannot resolve individual risers.

| Join | x,z and y m | Paving, collision and responsibility |
|---|---|---|
| B0 east | −114.40,82.73 +.06 | 1.50 opening. Wall at s−16.35 from d−4.70 to 1.91, NW return to s−12.15. Stop at s−16.1. B0 must supply the pool side. |
| E2 T | −100.46,74.56 −.14 | .43 grid about T, four squares with .14 margins, narrowing after s2.15 to three. At s16.77 change to five .24 octagons. Centre limit ±.56 then ±.36 from s0. |
| X3 | −55.381,48.141 +.088 | Stop at s52. Access path landing near +.20 requires a level check by X3. |
| E2 south | −60.414,142.890 −.036 | 1.20 width, .40 squares from d1, .24 octagons after d46.2, centre ±.34 stops at d79. J2 owns the last 5 m before −57.569,147.201. Check lateral offset and close the J2 skirt before connecting. |

## Verification

With Vite running set PILOT_BASE to its origin and PLAYWRIGHT_CHROMIUM_EXECUTABLE to Chromium, then run each script with Node.

- pilot_E2.cjs under scripts exercised 12,666 player updates and 8,874 floor samples on three lines each way. A first run missed one ray at d1 because of rounded plane endpoints. Reusing the exact boundary coordinates fixed it. Worst rise over 10 cm was 3.75 mm. Worst mesh versus player error was 0.138 mm rounded up. All six camera starts and private exclusions passed.
- pilot_J2.cjs passed 10,512 samples. pilot_W2_route.cjs and pilot_elena.cjs passed. No scene-to-scene walking claim. Both check_eva_lane.py and check_eva_walled_lawn.py passed.
- npm run build passed, generated outputs restored, check_placement_changes.py --base origin/main passed. The separate npm run test:layout stopped at the known South Dalí 0.16 m approach rise. No Dalí, layout or Roam source change.
- A (accuracy) approved provisional source coverage at 32ad520. Layout, levels and filler at 0f8e3bd passed after correcting the gateway wing endpoints, camera offsets and warm inlays. Gate 5 at 96d3a8e passed provisionally. The strongest remaining request was to dress the narrow Teodoro lane.
- B (construction) reviewed 96d3a8e. A separate 6,322-ray sweep over nine cuts found zero misses and at most .142 mm error. Midday and golden low views showed no disconnected growth or open returns. Touch emulation moved both ways with sound toggled. Save still wrote a 28,598-byte JPEG. Physical phone, frame rates and audible quality remain untested. B flagged the missing ramp beside the private treads.
- Follow-up added the closed side ramp, margins, brick doorstep, two vine tubs, grille, lamp and drain on the photographed wall. The clipped hedges still read too uniformly. Confirm doorstep positions and exact ramp slope from a measured side-on view before upgrading confidence.

View sheet in reading order. Structural previews from 0f8e3bd (initial approach and narrow lane), then E2 / E2A, E2B / E2D, E2C / E2E low obliques across the T and Teodoro transition, then the private ramp and steps. The approach was moved forward after structural review. The street plan is a trace comparison, not a surveyed overlay.

A and B passed the follow-up at 1632a02 (index.ts blob 9766a15e). The private ramp joins the nosings and tiled band, and the Teodoro wall planting has physical support. The east wall, vine silhouette and raised lawn sides remain provisional. The outermost brick projects about 5 cm beyond the registry corner estimate. Repeat after tracing that return. Show details in reference Inspect timed out at full size. The six pilot views and construction follow-ups rendered in Chromium using software WebGL.
