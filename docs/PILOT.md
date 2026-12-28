# Villacana pilot · Calle Elena

The standalone Three.js walkthrough starts at the entrance steps. From the lane, walk west through the passage to the private gates, then turn back to reach the north pool or Cervantes. The pilot uses its own scene, player and renderer.

[Whole-resort PRD](reviews/pilot/RESORT_PRD.md) · [Parallel area assignments](reviews/pilot/area-queue.csv)

## One walk through four builds

The resort is made of four builds on one map: Elena (with the pools, Cervantes, Miguel and Picasso), Eva and Teodoro, Jorge, and the coast (south pool, Dalí gate, paseo and beach). Only the one you stand in is drawn. `src/pilot/joins.ts` lists where they meet. Walking over a join fades to the next build at the same spot and heading; each build is made on the first visit and then kept.

- **Joins:** middle pool to Eva at the open gate, Eva to Picasso, Teodoro to Jorge, Jorge to the south pool lawn, Picasso beach lane to the paseo.
- **Dalí gate:** photographed closed, so it stays closed. Walking into it brings you out on the other side.
- **Not reachable on foot:** P2E, behind the private Guillermo gate.
- Two builds need not look alike at a join. To move or add one, edit `joins.ts` and run `node scripts/pilot_joins.cjs`, which walks every join both ways and checks that the whole resort is one connected walk.

## Compare the passage

Run `npm run dev` and visit these views.

| View | Photograph | Check |
| --- | --- | --- |
| [Passage in daylight](http://localhost:4731/pilot.html?cam=H1&t=midday&hud=0) | IMG_2520, IMG_3163 | White ceiling, paired recessed doors, lanterns, reflections, arch |
| [Entrance](http://localhost:4731/pilot.html?cam=H2&t=midday&hud=0) | IMG_2459, IMG_2518 | Three risers, red ramp on the right, service hatch and tile sign |
| [Opposite entrances](http://localhost:4731/pilot.html?cam=H9&t=midday&hud=0) | IMG_2537, IMG_2692 | Look from the south recess across to the north door, grille and mat |
| [North lane](http://localhost:4731/pilot.html?cam=H6&t=midday) | IMG_2201, IMG_2974 | Follow the three columns of paving across the entrance and inspect the trees |
| [Golden hour](http://localhost:4731/pilot.html?cam=H1) | IMG_2202, IMG_2521 | Walk toward the potted shrubs, through the arch and up to the gates |

Remove `hud=0` to move. The passage viewpoints share the same sun. Their framing is estimated. The source photos remain outside the pilot bundle.

## Which measurements carry over

- The mapped building in `public/map/skeleton.json` is `6265201UF1366N_part5`. Its centreline runs west-southwest from Calle Elena. The pilot reads the model's local frame from `data/elena_walkway.json` (9.05 × 3.30 m). The registry can be offset by roughly 1–1.5 m.
- That file also supplies the 0.40 m rise, 1.65 m ramp, three step positions, opposite doors, sign, service hatch and mosaic extent. The rise is a photographic estimate. IMG_2691 shows the door panels and IMG_2457 shows the pebble pattern.
- IMG_2518, IMG_2690, IMG_2203 and IMG_3163 show wall returns flanking both double panels. IMG_2537 looks across the passage from one recessed entrance to another. Each side now has two single entrances around the double panels. The pilot shifts the panels toward the arch to fit the first entrances beyond the ramp. The bay dimensions (0.94 m wide and deep) and the designs of the two eastern doors are inferred. IMG_2522, IMG_2523, IMG_2692 and IMG_2813 inform the grilles, knobs and tiled mat surrounds.
- IMG_2201 and `data/elena_lane_paving.json` show three columns of square clay paving with aggregate margins. A common grid runs across the entrance and junction. The tile pitch is estimated from the lane width.
- The paired gates use the endpoints in `data/elena_gated_entry.json` projected onto the passage axis. IMG_2361 and IMG_2202 support a short tiled court. The planting, glazing, lighting, recess depths, ceiling height and scenery beyond the gates are approximations. Residents' plaques stay blank.

## Checks

With the development server running, use `node scripts/pilot_elena.cjs` to exercise the player, check the stairs and ramp, and measure the visible depth of all four recesses by raycasting. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the Chromium binary if needed. Use `node scripts/pilot_shot.cjs 'cam=H1&t=midday&hud=0' /tmp/elena.png 900 1200` for a portrait still.

The source checks are `python3 scripts/check_elena_walkway.py` and `python3 scripts/check_elena_gated_entry.py`. They validate the shared model data. Review the rendered pilot separately.

## Exterior route

| View | Photograph | Check |
| --- | --- | --- |
| [Elena corner](http://localhost:4731/pilot.html?cam=H12&t=midday) | IMG_2800, IMG_2455 | Fan palms, bougainvillea, letter tiles and bracket lamp |
| [Cervantes rise](http://localhost:4731/pilot.html?cam=H11&t=midday) | IMG_2286, IMG_2355 | Drain, three right-hand steps and left ramp |
| [Miguel passage](http://localhost:4731/pilot.html?cam=H4&t=midday) | IMG_2541, IMG_2470 | Flat ceiling, paired doors, bench, inner arch |
| [Inner lane](http://localhost:4731/pilot.html?cam=H13&t=midday) | IMG_2544 | Look southeast through the arch. H5 looks back. |
| [North pool gate](http://localhost:4731/pilot.html?cam=H10&t=midday) | IMG_3164–67, IMG_3170 | Open iron leaves, terracotta sills and irregular stone path. Turn left onto the open pool deck. |

The opening uses the intersection of the lane and gateway in `data/elena_north.json`. Its span and crown are estimates. The photographed metalwork and planters are fitted by eye. The garden path follows the pilot centreline and its bend towards the pool, with approximate lawn margins. The corner uses `data/lane_walls.json` and `data/elena_north_corner_details.json`.

The pilot sets Elena at zero. The 0.60 m relative rise comes from the Cervantes laser survey. The drain, step spacing and run follow `data/cervantes_elena_steps.json`. The survey locates the rise roughly 2 m farther west. The private steps are separate, from `data/cervantes_garden_door.json`. Upper Cervantes and Miguel share a level in this study. Miguel's axis, length and fittings remain estimates from photo pins. No registry changes or placement approval are implied.

The pilot browser test also samples the exterior paths, compares collision heights against rendered treads and ramp, and checks sightlines through the Miguel and pool arches.

## Walk to the middle pool

| View | Photograph | Check |
| --- | --- | --- |
| [Elena south](http://localhost:4731/pilot.html?cam=H14&t=midday) | IMG_2330 | Level tiled lane between hedges and lawns |
| [Garden entrance](http://localhost:4731/pilot.html?cam=H15&t=midday) | IMG_2331 | Open pergola and stone paths around the lawn |
| [Middle pool](http://localhost:4731/pilot.html?cam=H16&t=midday) | IMG_2195 | West path and curved deck |
| [North pool](http://localhost:4731/pilot.html?cam=H17&t=midday) | IMG_2204 | Westward view from the lawn |
| [Miguel turn](http://localhost:4731/pilot.html?cam=H18&t=midday) | IMG_2469 | Approach the arch from Cervantes |
| [Miguel courtyard](http://localhost:4731/pilot.html?cam=H19&t=midday) | IMG_2546–49 | Continue through the second passage and turn left onto Eva |
| [Eva steps](http://localhost:4731/pilot.html?cam=H20&t=midday) | IMG_2333 | Look back at the three risers and parallel ramp |

The Elena route follows the mapped lane. The alternate Miguel connection uses the courtyard outline and photo pins. The far exit through the building, its connection to Eva and the grade between the two landings are estimates. Plant heights and distant gardens are visual approximations.

Both pools use registry outlines extracted by `scripts/pilot_extract.py`. Keep every pool free of glass barriers, posts and invisible perimeter fences. The water itself stops the player.

Click or tap the scene to enable audio on a direct camera link. Distant surf and intermittent birdsong are generated locally with Web Audio. The Sound toggle in Settings mutes the entire mix.

## North Pool integration on Afterlight

The North Pool and Calle Elena changes from the shared pilot through b627f41 are integrated into the connected resort. Use `/afterlight?cam=H17&t=midday` for the lawn or `/afterlight?cam=H8&t=golden` for the west deck. H6 retains the production approach. The optional H6pilot capture reproduces the earlier viewpoint.

- IMG_2204 and IMG_2205 show the cream coping, blue mosaic and reflections of white fronts above darker planting. The damp return, cobalt strip, 13 m off-screen enclosure, six wave amplitudes and frequencies, and golden illumination are provisional. The two ladder centres follow o2 and o3 via the existing kit. The shader approximates the bowed shafts and three treads at 60, 320 and 580 mm below the water. The model and water heights stay fixed.
- IMG_2204, IMG_2206 and IMG_3169 inform the split Strelitzia leaves at o7/o8, soil patches, fine turf and curved paving clearance. Shape, spacing, colour and wind allowance are provisional.
- IMG_2974 and IMG_3169–3172 inform the gate sheet, narrow door, four stepping stones and worn mortar. The small details and dry patches are estimates. The wording on the sheet is unresolved. The six tile sounds are synthesized.

### North Pool review

Use the existing issue and PR. Record which photos and routes may change. Keep the usual build, placement and walk checks. For a North Pool, Calle Elena or shared rendering change, run this from a clean candidate commit with npm dependencies, Pillow and Chromium installed. The command starts and stops its own local Vite server. Choose a fresh output folder outside Git.

```sh
python3 scripts/review_north.py /tmp/north-review
```

Use `--smoke` in a separate directory for a quick midday phone check of the planter and gate paving. It cannot clear the full review. On Linux with software Mesa set `MESA=1` if required. Chromium defaults to `/usr/bin/chromium`. Override with `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.

1. **Capture once.** The full run covers 82 gates across midday and golden hour (13 Balanced, 13 Performance and 15 portrait Performance per light). The other 38 frames cover production H6, direct ladder views and half-second water samples. A partial run cannot pass.
2. **Review independently.** Share the directory with the reviewers. Open `index.html` for reference photos, changed images first and draw count differences. The photos guide materials and form, with provisional camera matches. Check every gate at 8/10 or better, inspect moving water and compare neighbouring views. Byte differences can reflect browser or hardware variation. Counts cannot establish phone frame rate. The command never scores or approves a view.
3. **Record once.** On the PR record the tested SHA, evidence location, minimum score, independent visual and technical verdicts, performance changes, limitations and next action. Before using saved evidence, rerun the same command with `--check` on that commit. This verifies the local files without rendering. A changed head requires fresh evidence. Keep the existing merge and public deployment verification rules.

The approved reference is #593 at `4c5d650`. `scripts/north_baseline.json` stores poses (XYZ, yaw, pitch, FOV) and per-frame draw calls, triangles and JPEG SHA-256. Reproduce the baseline from the approved scene if side-by-side renders are needed. Baseline updates require separate independent review. Run `python3 scripts/test_review_north.py` for the fast checks.

### Gate review follow-up

The production patio apron and the adjoining ground now use the same world-space stone pattern. Relative to the gateway, the finish fades back to the pool path between 8.5 and 9.48 m. The hedge follows the curved bed with an estimated 9–60 cm lateral correction to the pilot planting. The surface wear, stair-edge shading, hedge profile and stem shapes remain provisional. IMG_3169 and IMG_3170 inform the gate, with IMG_2974 for the lane. No mapped outline or level changed.

The pilot lighting pipeline also changes the strength of edge darkening across Afterlight. Midday courtyard exposure follows the reconstructed surfaces, and the Performance preset approximates shade under the yucca crown. Existing porch shading, white walls, the mapped stair flights and production route joins are retained.
