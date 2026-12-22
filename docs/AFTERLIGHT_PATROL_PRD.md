# Afterlight Roam and resort QA swarm

**Goal** — Let a visitor explore Villacana, point to a problem at ground level, and reopen that spot on the 3D model. Give builders a short, reproducible list of problems before changing a wall, level or prop.

## Same-place comparison

Use **Afterlight Roam** beside Play. A matching Inspect area selects a pilot camera. Otherwise start at Calle Elena. The selector offers 15 starts. Changing it loads a new scene. A camera jump says nothing about whether two areas are connected. The arrow opens the standalone pilot.

Press **V** or tap **3D model** and **Afterlight** to compare a place at eye level. [Start at North pool in model view](https://daveyboyc.github.io/villacana-venture/roam.html?cam=H8&mode=model). Move in either view. The first switch loads the detailed Inspect renderer. Subsequent switches keep both scenes in memory and pause the inactive renderer. Use **V** while the pointer is locked.

The player, touch stick, audio and collision belong to Afterlight throughout. The model reads that player's x, z, heading, pitch, roll, field of view and eye height above local ground. Each renderer supplies its own floor height. A wall may obstruct the model camera where the pilot permits movement. Record the location and verify it against photos before changing either world. A 3D model view cannot validate model collision.

Use **Inspect here** to orbit the same point overhead. Return with **Afterlight Roam** to resume at the orbit centre and heading. Near a different start the link can select another pilot scene. A non-walkable point falls back to a named start with a notice. For reproductions use `roam.html?cam=H8&mode=model&pose=-183.1,24.6,78,-7`. Pose fields are east and south in metres, clockwise heading from north and upward pitch in degrees.

The north-up locator draws the current model’s buildings, courtyards, lanes, pool rings and sea from `public/map/skeleton.json`. One square spans 60 m. Use the shared metre frame, east positive x and south positive z, with no display rotation. On the shared Pages origin the player arrow tracks the pilot. **Inspect here** opens the 3D model at those coordinates. Vite proxies the published pilot during development and local preview. On an unrelated origin show a stationary dot and **Inspect start**. A browser cannot read the other origin’s live pose. Keep coordinates separate from floor heights. The pilot sets Elena to zero and the main model has its own terrain.

The [standalone pilot](https://github.com/daveyboyc/villacana-venture/pull/377) is still under review. Keep its development branch, Play Notes, Walk, saved settings and evidence graph independent. The preview will disappear when #377 closes. Before closing it, publish an approved version to a stable same-origin path, switch both the page and patrol URL, and rerun the round trip. If the pilot is unavailable, visitors must still be able to open Inspect.

### Run a patrol

After `npm ci` and `npx playwright install chromium`, use these commands from the main checkout. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium.

| Command | Purpose |
| --- | --- |
| `npm run audit:roam` | Test Elena in a private browser tab |
| `npm run audit:resort` | Run all four scenes in sequence, including Elena’s wall and support checks |
| `npm run audit:roam -- http://127.0.0.1:4732/pilot.html` | Test a running pilot checkout on port 4732 |
| `node scripts/test_roam_patrol.mjs` | Exercise synthetic traps, escapes, openings, wall profiles and prop contact |
| `npm run build && node scripts/test_roam_browser.mjs` | Check navigation and coordinate handoff offline against a simulated pilot |
| `LIVE_PILOT=1 node scripts/test_roam_browser.mjs` | Use the published pilot and verify the actual Inspect camera after building |

Read `layout-checks.local/patrol/report.json` for Elena or `layout-checks.local/resort/report.json` for the four scene reports and their JPEGs. Null counts mean that check did not run. The report records the source, loaded entry script, per-trial path, headings, travel distance, visited one-metre cells, checks and observations. Resolve each `inspect` or `compare` link against the main app root to review a finding overhead or swap views from the patrol camera. The screenshot camera uses the nearest sampled route point. Check its distance and possible obstructions. A missing asset or broken adapter should fail the run. Observations alone do not fail a build or send reports to GitHub.

| Check | Implemented scope | Limit |
| --- | --- | --- |
| Movement | Eight Elena starts, two in Eva, two in Jorge and three on the coast. Up to 56 decisions per start. The pilot player takes 34 fixed steps at 60 Hz per heading. Prefer unexplored cells. Test all eight compass directions after progress falls below 8 cm. | A blocked spawn is separate from a failed escape. Free roaming can miss narrow traps and unreachable roads. Summed distance includes repeats. |
| Walls | Compare the four Elena walls and west Cervantes garden wall in `data/lane_walls.json` with visible masonry. Cast both ways every 25 cm within 60 cm of the line, skipping door spans and tips. Review two consecutive misses. | Single-height sampling misses small cracks. Offsets and material naming can produce false alarms. The Elena south lamp plinth from pilot `scene/south.ts` is reported separately when low rays confirm the expected profile. |
| Support | Cast down at five points beneath individual floor props in the pilot’s props group, including pots and the bench. Flag clearance above 8 cm on every ray. Missing support within 3 m has a null clearance. | Excludes merged beds, signs, very thin pieces, trees and other batches. Add support types before testing furniture on platforms. |

## Next releases

### 1. Share the model area by area

1. Publish the approved pilot at a stable address. Replace the temporary same-origin frame hooks in `src/roam-locator.ts` and `src/photo-camera.ts` with a shared camera and explicit renderer lifecycle. Keep the current same-position browser test as a regression check.
2. Pilot one shared block at Calle Elena. Build both displays from the same measured floors, walls, doorways and collision surfaces. Keep the Afterlight atmosphere as a lighting and material option on those surfaces. Record before and after views from identical cameras.
3. Expand only after both displays agree on the block and its boundary. Test traversal in both directions, review the model with references and check frame time and memory on a phone. Replace each duplicate block as it passes. Retire the second renderer when a single scene can switch appearance without swapping geometry.

Start at H1, the covered hall. Follow Elena to the north gate, then Cervantes, Dalí, Eva and the middle pool. Track the south pool, promenade and Barraka as separate starts until a continuous return is demonstrated. Align with [the pilot route plan](https://github.com/daveyboyc/villacana-venture/blob/pilot/afterlight-villacana/docs/reviews/pilot/ELENA_PRD.md) and [path inventory](../public/path-network.json).

Give each span one owner and one set of model IDs for outlines, openings, levels, support surfaces and evidence. Compare the main and pilot versions before replacing any local approximation. Record discrepancies in metres and preserve disputed spans. Generate visual geometry and collision from the same accepted outline. Let each renderer own lighting, foliage density and camera effects. Verify Layout, Show details and the same pose in the pilot. Leave a span provisional if no photo resolves it.

### 2. Assign independent patrols

| Agent | Input and job | Required output |
| --- | --- | --- |
| Coordinator | Pin main and pilot commits, build hash, area, start, direction, seed, test device and lighting. Partition work by span and deduplicate reservations. | Manifest, time budget, untested spans and an owner per finding |
| Route scout | Follow public edges both ways from H1, then try oblique approaches, stairs, ramps and wall sliding. Repeat with touch and keyboard. | Input trace, nearest reachable point, failed escapes and unique metres reached |
| Wall inspector | Sample low, eye and coping heights. Compare front and rear faces, ends, joins, collision and known openings against mapped walls and `npm run audit:walls`. | Missing segment or conflicting surface, expected opening, coordinates and low reverse views |
| Support inspector | Check individual transformed instances, footprints and actual feet against terraces, steps, soil, planters and deck surfaces. Exempt hanging or wall-mounted assets. | Support ID, contact points, clearance and evidence image |
| Visual reviewer | Compare matched midday and golden-hour frames, reverse passes and close-ups with full-size sources. Look for seams, clipping, flicker, missing faces and repeated filler. | Marked image, reference ID, confidence, suspected cause and expected appearance |
| Independent verifier | Replay against baseline and candidate on the same device. Inspect neighbouring spans and check placement evidence. | Reproduced, intentional, unresolved or fixed, with reasons and before/after views |

Begin with two browser workers, one GPU-heavy capture at a time. Shard across machines before increasing concurrency. Cancel stale jobs when either build changes. Retry infrastructure failures once. Never count a crashed or skipped job as coverage. Keep movement and rendering off the visitor’s device.

### 3. Triage, repair and release

1. Group by detector, area, feature and position within 0.5 m. Preserve independent viewpoints and the worst clearance. Prioritise trapped players or missing floors, then open boundaries, then visual defects. Keep intentional gates, water edges, private thresholds and raised beds as negative tests.
2. Each issue needs the pinned build, input replay, location, heading, observed and expected behaviour, source or missing evidence, screenshot, owner and retest. Add reviewed findings to the existing discrepancy workflow. Never auto-fill walls, move geometry, publish screenshots or close issues from a score alone.
3. Require [placement verification](PLACEMENT_VERIFICATION.md) for physical changes. Independent review checks the original photo, layout, levels and details. Re-run the failed trace, reverse direction and adjacent joins. Reopen on recurrence. Keep profile exceptions narrow and tied to an evidence source.
4. Pilot launch criteria are zero reproducible traps on claimed public spans, all claimed edges traversed both ways without a reset, all planted test defects caught, all intentional fixtures clear, and every untested area listed. Before enabling nightly sweeps, review the first 30 unique alerts and target at least 80% confirmed actionable. Track false positives by detector. Retain local evidence until reviewed and redact identifying details before any publication.

A working route establishes movement only. Photo fidelity, surveyed dimensions and physical-phone performance need their own checks.
