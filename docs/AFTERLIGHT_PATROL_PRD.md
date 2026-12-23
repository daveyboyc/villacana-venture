# Afterlight Roam and resort QA swarm

**Goal** — Let a visitor explore Villacana, point to a problem at ground level, and reopen that spot on the 3D model. Give builders a short, reproducible list of problems before changing a wall, level or prop.

## Phase 3 · One model, two lighting settings

[Start at Calle Elena](https://daveyboyc.github.io/villacana-venture/roam.html?cam=H1). The covered hall is H1. H11 faces the Cervantes steps and H14 looks down Elena south. All 15 starts use the same detailed Inspect model. Choosing another start moves the camera without loading another world. **V** or the two lighting buttons change the light and sky without replacing a canvas, pose or obstacle. Switch **Sound** on to hear the pilot’s procedural ambience, including passage reverb, birds, cicadas, breeze, footsteps and nearby pools.

Move with WASD or the stick, drag or use arrow keys to look, hold Shift to run, press C for crouch and R to return to the selected start. The locator spans 60 m, north up. **Mini map** toggles the locator. **Game** opens first-person Play. **3D map** opens the overhead model with the current position and heading. The **Afterlight Roam** link there reads the orbit centre. Invalid or blocked points fall back to the selected start. Reproduce a pose with `roam.html?cam=H1&mode=model&pose=-155.33,38.82,240.29,-10`. Coordinates are east and south in metres, followed by clockwise heading from north and upward pitch in degrees.

### What is shared

* `src/roam-locator.ts` owns input, camera pose and the locator. One local `slice.html` uses the existing detailed scene and its exact standing-height callback. `src/photo-camera.ts` applies that pose, batching and Play’s distance limits. `src/roam-atmosphere.ts` adapts the pilot’s golden sky, 241° sun at 7.5° elevation, haze, warm bounce and cool sky fill. This first lighting pass leaves the pilot’s custom post-processing and torch in the standalone preview.
* `src/roam-camera.ts` queries the model’s registry ground parts, holes, wall and barrier factories through the existing Solids resolver. It keeps passage floors open. The two lighting settings share one camera clearance query. Roam uses a 26 cm radius, 8 cm maximum substeps, 45 cm maximum rise or drop, no swimming and a closed coastal gate. Walk and Play are unchanged. Keep the set of outline factories aligned with `src/slice.ts` when new features land.
* The arrow opens the [independent pilot](https://github.com/daveyboyc/villacana-venture/pull/377). Only that link and the legacy audits depend on its preview. The soundscape comes from pilot revision `3882769`. The pilot’s H4 is inside registry part 6265801UF1366N_part5 on main. The camera now stands at the nearest point on the mapped Cervantes centreline. The Miguel passage remains unplaced (`path-tunnel:miguel-source`). No wall or building has been moved.

## Phase 4 · Check the approaches and the Dalí ground

Roam indexes the actual Dalí paving triangles before batching. The camera and patrol read the same heights in both lights. The index covers the parking apron, grassy bank, lower footpath, kerbs, Patricia ramp, flagstones and grooved threshold. The road and apron overlap along a narrow strip where the higher surface wins. The six-metre slope runs from station 3.7 to 9.7. Measuring to the asphalt a metre beyond the toe wrongly included more terrain. Inside the Jorge passage, the existing walking datum continues. A separate discrepancy tracks one twisted interior tile corner.

The route scout checks every intermediate vertex on both passes, including loops, without a reset. Each trace records the actual steps, height, distance and last point reached. Failed directions retain their own approaches. Five negative controls verify water stays inaccessible, including the toddler pool. The test does not change access or grant permission to pass a private gate.

## Phase 5 · Eva, walls and supports

The expanded guides include Eva’s lane, east and west approaches and west footpath. Each wall ray is limited to its named segment group and stops at the centre plane. A single intact face cannot hide a missing back. The sample heights follow the same terrain datum as the wall builder. Measure support on the active transformed instance, including detail groups outside the camera’s current view. Explicitly list catalogue entries missing from the built scene. A raised bed, intentional route clearance or mobile proxy can explain an apparent discrepancy.

## Phase 6 · Replay and retest

Use the chain button in Roam to copy the current position, heading, tilt, start and light. The link returns at standing height. It omits QA parameters. No issues or screenshots are sent.

Open `layout-checks.local/shared/index.html` after a patrol. Choose an area and a guide or free start. Use Replay or drag the slider. The reverse button loads the separately measured reverse trace. Select a finding to inspect its coordinates or replay the approach. The live links use the published resort, which can change after a recorded run.

Save the JSON before testing a repair. Run `npm run audit:shared -- --baseline=/path/to/previous.json` to compare, or `npm run report:shared -- current.json previous.json review.html` to rebuild a review from saved files in the matching checkout. The manifest records the built JS files, their hashes, Git revision, input digest, browser and capture settings. Findings within 50 cm are grouped by detector, feature and segment. All observations are retained. A prior failed guide is marked as passed on retest only if the same direction completed and went within 15 cm of the earlier stop. Other missing findings remain unverified. Retest does not close an issue or approve placement. Use `--strict` on the audit to fail when observations remain. Browser errors and missing required probes always fail.

### Run the patrol

Install with `npm ci` and `npx playwright install chromium`, then run `npm run build`. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium.

| Command | Purpose |
| --- | --- |
| `npm run audit:shared` | Write `report.json` and an offline `index.html` replay in `layout-checks.local/shared/` |
| `npm run test:roam` | Capture both lighting settings, walk, switch, reset, change starts, check mobile widths and return to Inspect |
|  `npm run test:patrol` | Exercise traps, corner shuffling, one-way obstructions, a blocked gate, wall breaks and prop reports |
| `npm run audit:roam` and `npm run audit:resort` | Legacy comparisons against the published pilot, Elena alone or all four pilot scenes |

The private patrol page enables `?qa=1` to query the same movement function as the player, without moving the visitor. Resolve each finding’s `compare` and `inspect` links relative to the app root. Review observations before acting. A failed probe or missing adapter should fail the run. No issue is posted automatically.

| Check | Coverage | Limits |
| --- | --- | --- |
| Exploration | All named starts, 20 decisions each. Probe all eight headings using actual wall sliding, then follow an open heading for six 12 cm strides. | Short trials can miss rare traps. Distances include repeated ground. |
| Routes | 38 two-way guides across Elena, Cervantes, Dalí, Eva and four pool areas. Check the open gate, two closed thresholds and five water controls separately. | The clearance guides are provisional. A route between arbitrary starts has not been proved. |
| Walls | Check the ten Elena, Cervantes and Dalí walls in `data/lane_walls.json` every 25 cm from each side at three heights. Flag consecutive misses. | Excludes tips and known door spans. Small or isolated defects can escape detection. |
| Support | Check the passage pots, junction trees, cypresses, pool pump boxes and freestanding parasols against standing height. Flag clearance above 8 cm. | Confirm the actual support by independent rays. The mobile lounger proxy has no legs. Suspended and wall-mounted objects require different checks. |

### Extend the patrol

Extend wall and support probes to the next area only after checking its openings and support types. Keep guide failures separate from confirmed traps. Compare the same camera under both lights and verify any proposed physical change in Inspect with Layout and Show details. Check mobile frame time and memory on a physical device before claiming a performance target.

### Assign independent patrols

| Agent | Input and job | Required output |
| --- | --- | --- |
| Coordinator | Pin main and pilot commits, build hash, area, start, direction, seed, test device and lighting. Partition work by span and deduplicate reservations. | Manifest, time budget, untested spans and an owner per finding |
| Route scout | Follow public edges both ways from H1, then try oblique approaches, stairs, ramps and wall sliding. Repeat with touch and keyboard. | Input trace, nearest reachable point, failed escapes and unique metres reached |
| Wall inspector | Sample low, eye and coping heights. Compare front and rear faces, ends, joins, collision and known openings against mapped walls and `npm run audit:walls`. | Missing segment or conflicting surface, expected opening, coordinates and low reverse views |
| Support inspector | Check individual transformed instances, footprints and actual feet against terraces, steps, soil, planters and deck surfaces. Exempt hanging or wall-mounted assets. | Support ID, contact points, clearance and evidence image |
| Visual reviewer | Compare matched midday and golden-hour frames, reverse passes and close-ups with full-size sources. Look for seams, clipping, flicker, missing faces and repeated filler. | Marked image, reference ID, confidence, suspected cause and expected appearance |
| Independent verifier | Replay against baseline and candidate on the same device. Inspect neighbouring spans and check placement evidence. | Reproduced, intentional, unresolved or fixed, with reasons and before/after views |

Begin with two browser workers, one GPU-heavy capture at a time. Shard across machines before increasing concurrency. Cancel stale jobs when either build changes. Retry infrastructure failures once. Never count a crashed or skipped job as coverage. Keep movement and rendering off the visitor’s device.

### Triage, repair and release

1. Group by detector, area, feature and position within 0.5 m. Preserve independent viewpoints and the worst clearance. Prioritise trapped players or missing floors, then open boundaries, then visual defects. Keep intentional gates, water edges, private thresholds and raised beds as negative tests.
2. Each issue needs the pinned build, input replay, location, heading, observed and expected behaviour, source or missing evidence, screenshot, owner and retest. Add reviewed findings to the existing discrepancy workflow. Never auto-fill walls, move geometry, publish screenshots or close issues from a score alone.
3. Require [placement verification](PLACEMENT_VERIFICATION.md) for physical changes. Independent review checks the original photo, layout, levels and details. Re-run the failed trace, reverse direction and adjacent joins. Reopen on recurrence. Keep profile exceptions narrow and tied to an evidence source.
4. Pilot launch criteria are zero reproducible traps on claimed public spans, all claimed edges traversed both ways without a reset, all planted test defects caught, all intentional fixtures clear, and every untested area listed. Before enabling nightly sweeps, review the first 30 unique alerts and target at least 80% confirmed actionable. Track false positives by detector. Retain local evidence until reviewed and redact identifying details before any publication.

A working route establishes movement only. Photo fidelity, surveyed dimensions and physical-phone performance need their own checks.
