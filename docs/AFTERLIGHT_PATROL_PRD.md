# Afterlight Roam and resort QA swarm

> Historical design for the local shared page. For the current walkthrough, active checks and patrol follow-up see the [Codex handover](CODEX_AFTERLIGHT_HANDOVER.md).

**Goal** — Let a visitor explore Villacana, point to a problem at ground level, and reopen that spot on the 3D model. Give builders a short, reproducible list of problems before changing a wall, level or prop.

## Phase 3 · One model, two lighting settings

[Start at Calle Elena](https://daveyboyc.github.io/villacana-venture/shared.html?cam=H1). The covered hall is H1. H11 faces the Cervantes steps and H14 looks down Elena south. All 15 starts use the same detailed Inspect model. Choosing another start drawn from the 3D map moves the camera without loading another world; the others open the original Afterlight. **V** or the two lighting buttons change the light and sky without replacing a canvas, pose or obstacle. Switch **Sound** on to hear the pilot’s procedural ambience, including passage reverb, birds, cicadas, breeze, footsteps and nearby pools.

Move with WASD or the stick, drag or use arrow keys to look, hold Shift to run, press C for crouch and R to return to the selected start. The locator spans 60 m, north up. **Mini map** toggles the locator. **Game** opens first-person Play. **3D map** opens the overhead model with the current position and heading. The **Afterlight Roam** link there reads the orbit centre. Invalid or blocked points fall back to the selected start. Reproduce a pose with `shared.html?cam=H1&mode=model&pose=-155.33,38.82,240.29,-10`. Coordinates are east and south in metres, followed by clockwise heading from north and upward pitch in degrees.

### What is shared

* `src/roam-locator.ts` owns input, camera pose and the locator. One local `slice.html` uses the existing detailed scene and its exact standing-height callback. `src/photo-camera.ts` applies that pose, batching and Play’s distance limits. `src/roam-atmosphere.ts` adapts the pilot’s golden sky, 241° sun at 7.5° elevation, haze, warm bounce and cool sky fill. That is the fallback: once the model is ready, `src/finish/` draws it with the pilot’s passes (docs/FINISHES.md). The torch stays in the standalone preview.
* `src/roam-camera.ts` queries the model’s registry ground parts, holes, wall and barrier factories through the existing Solids resolver. It keeps passage floors open. The two lighting settings share one camera clearance query. Roam uses a 26 cm radius, 8 cm maximum substeps, 45 cm maximum rise or drop, no swimming and a closed coastal gate. Walk and Play are unchanged. Keep the set of outline factories aligned with `src/slice.ts` when new features land.
* The arrow opens the [independent pilot](https://github.com/daveyboyc/villacana-venture/pull/377). Only that link and the legacy audits depend on its preview. The soundscape comes from pilot revision `3882769`. The pilot’s H4 is inside registry part 6265801UF1366N_part5 on main. The camera now stands at the nearest point on the mapped Cervantes centreline. The Miguel passage remains unplaced (`path-tunnel:miguel-source`). No wall or building has been moved.

### Run the patrol

Install with `npm ci` and `npx playwright install chromium`, then run `npm run build`. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium.

| Command | Purpose |
| --- | --- |
| `npm run audit:shared` | Probe the built scene and write `layout-checks.local/shared/report.json` |
| `node scripts/test_shared_browser.mjs` | Capture both lighting settings, walk, switch, reset, change starts, check mobile widths and return to Inspect |
| `node scripts/test_shared_patrol.mjs` | Exercise traps, corner shuffling, one-way obstructions, a blocked gate, wall breaks and prop reports |
| `npm run audit:roam` and `npm run audit:resort` | Legacy comparisons against the published pilot, Elena alone or all four pilot scenes |

The private patrol page enables `?qa=1` to query the same movement function as the player, without moving the visitor. Resolve each finding’s `compare` and `inspect` links relative to the app root. Review observations before acting. A failed probe or missing adapter should fail the run. No issue is posted automatically.

| Check | Coverage | Limits |
| --- | --- | --- |
| Exploration | All named starts, 20 decisions each. Probe all eight headings using actual wall sliding, then follow an open heading for six 12 cm strides. | Short trials can miss rare traps. Distances include repeated ground. |
| Routes | Elena north and south clearance guides, open north gateway, covered passage and garden approach. Test each both ways with no intermediate reset. Separately check the public gate and two closed private thresholds. | The clearance guides are provisional. A route between arbitrary starts has not been proved. |
| Walls | Compare the four Elena runs in `data/lane_walls.json` against named wall faces and camera clearance every 25 cm, skipping tips and door spans. Flag adjacent misses. | Single-height tests miss small cracks. Main has no exception for the standalone pilot’s low lamp plinth. |
| Support | Check the two transformed pot bases in the passage and the clipped trees and cypresses at Elena junction against standing height. Flag clearance above 8 cm. | Limited to these props. Check raised beds, supports and photos before moving a prop. |

### Extend the patrol

Extend wall and support probes to the next area only after checking its openings and support types. Expand along Cervantes, Dalí, Eva and the pool approaches. Keep guide failures separate from confirmed traps. Compare the same camera under both lights and verify any proposed physical change in Inspect with Layout and Show details. Check mobile frame time and memory on a physical device before claiming a performance target.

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
