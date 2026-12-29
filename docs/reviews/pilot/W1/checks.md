# W1 first implementation · reproducibility and limits

These figures describe 185e3ac. For the later review and new tests see [completion.md](completion.md).

Start two Vite dev servers, one on unmodified e6dac00 and one on the integrated branch. Run from the patched checkout, with Playwright and a Chromium executable available. The checks import Three through Vite. Use the dev server for this reason.

```sh
PILOT_BASE=http://localhost:4731 node scripts/pilot_W1_views.cjs /tmp/before midday before
PILOT_BASE=http://localhost:4733 node scripts/pilot_W1_views.cjs /tmp/mid midday
ONLY=2274,2275,3090,2468,join,drain PILOT_BASE=http://localhost:4733 node scripts/pilot_W1_views.cjs /tmp/gold golden
```

The script fixes the camera and resets metering for each still. Poses are in the script, with s, o, yaw and pitch in that order. Camera Y is 2.22 m for the standing comparisons, preserving the same pose over both versions even where the surface moves by a few centimetres. The two low checks use 1.08 and 1.02 m relative to the +0.60 m datum. The moving player follows the floor with 1.62 m eye height. The pilot uses 78° vertical FOV at 480 × 640 for these frames. These are visual correspondences only. Refer to the Drive IDs in photos.md for originals. No originals in Git.

|Subject|Before|After|Golden hour|
|---|---|---|---|
|2468|[before](views/before/2468.jpg)|[midday](views/midday/2468.jpg)|[golden](views/golden/2468.jpg)|
|2275|[before](views/before/2275.jpg)|[midday](views/midday/2275.jpg)|[golden](views/golden/2275.jpg)|
|2471|[before](views/before/2471.jpg)|[midday](views/midday/2471.jpg)|—|
|3091|[before](views/before/3091.jpg)|[midday](views/midday/3091.jpg)|—|
|2274|[before](views/before/2274.jpg)|[midday](views/midday/2274.jpg)|[golden](views/golden/2274.jpg)|
|3090|[before](views/before/3090.jpg)|[midday](views/midday/3090.jpg)|[golden](views/golden/3090.jpg)|
|join|[before](views/before/join.jpg)|[midday](views/midday/join.jpg)|[golden](views/golden/join.jpg)|
|drain|[before](views/before/drain.jpg)|[midday](views/midday/drain.jpg)|[golden](views/golden/drain.jpg)|

## Verification
* Three round trips at 60 simulation steps per second per lighting run. The player leaves s=32, stops inside the asphalt boundary and returns. 435 downward rays from s=2.22 to 16.62 at three offsets. Worst mesh versus collision Y difference 0.00000266 m or less. The test also checks the south grille, side wall and road limit. See review.md for the separate mobile simulation and B0 jamb limitation.
* Performance preset on headless Chromium with Mesa software rendering. At 2274, renderer memory counters went from 86 geometries and 32 textures to 106 and 33. The postprocessing pass resets draw counters. This is neither a whole-frame draw count nor a device FPS test. Multiple simultaneous software renders took seconds per capture. Verify sustained FPS, touch controls, sound output and thermal behaviour on hardware before release.
* The live Afterlight scene did not reach a usable walkthrough here. Only its published iris/afterlight.jpg illustration was available as a visual benchmark. The west skyline is conspicuously empty pending D2. Vegetation, plaster and shadow transitions still look synthetic in some views.
* Python source checks passed for cervantes_lane_edges, cervantes_patio_walls, dali_threshold, dali_street, levels, elena_walkway and elena_gated_entry. The e6dac00 main-game layout test still reports the documented South Dalí approach rise of 0.16 m outside its expected range. The tested changes affect only the pilot. No adjustment to that survey test or to Roam.
* Integrated production build passed with Vite chunk-size warnings. The reference check counted 687 references, 645 reviewed and zero problems. `python3 scripts/check_placement_changes.py --base origin/main` passed. This does not verify W1 against independent ground control.
* The final midday and golden-hour captures both toggled and restored sound and downloaded Save still JPEGs. These checks used the performance preset and the original pilot controls.
* The existing node scripts/pilot_elena.cjs regression passed against the integrated Vite server with Chromium on headless EGL. It checked the existing steps, ramp, gates, bays, Miguel clearance and sightline.
