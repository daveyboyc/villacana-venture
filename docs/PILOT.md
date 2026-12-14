# Villacana pilot · Calle Elena

The standalone Three.js walkthrough starts at the entrance steps. From the lane, walk west through the passage to the private gates, then turn back to reach the north pool or Cervantes. The pilot uses its own scene, player and renderer.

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
