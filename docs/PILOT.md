# Villacana pilot · Calle Elena

The standalone Three.js walkthrough starts at the entrance steps. From the lane, walk west through the passage to the private gates, then turn back to reach the north pool or Cervantes. The pilot uses its own scene, player and renderer.

[Whole-resort PRD](reviews/pilot/RESORT_PRD.md) · [Parallel area assignments](reviews/pilot/area-queue.csv)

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
| [North pool gate](http://localhost:4731/pilot.html?cam=H10&t=midday) | IMG_2974, IMG_3170 | Look down the lane through both open iron leaves. Use the reverse photograph for the ironwork and the stone path at the lawn edge. |
| [Front patio](http://localhost:4731/pilot.html?cam=NP5&t=golden) | IMG_3167 | Compare the upper shutters, gallery tiles and two stepped openings. |
| [Gate steps](http://localhost:4731/pilot.html?cam=NP6&t=midday) | IMG_3170 | Check the curved white planter, paving and private stair. |
| [Gateway flowers](http://localhost:4731/pilot.html?cam=NP7&t=midday) | IMG_3169 | Check the narrow door, open ironwork, yucca and flowering border. |

The opening uses the intersection of the lane and gateway in `data/elena_north.json`. Its span and crown are estimates. The photographed metalwork and planters are fitted by eye. The garden path follows the pilot centreline and its bend towards the pool, with approximate lawn margins. The corner uses `data/lane_walls.json` and `data/elena_north_corner_details.json`.

The south patio follows the frontage of 6265201UF1366N parts 1 and 3. IMG_3167 locates the tiled gallery, doors and planter gaps. IMG_3169 and IMG_3170 show the yucca, bougainvillea, gate and hedge. IMG_2207 and IMG_2974 supply the wider context. The 450 mm terrace rise, three 150 mm risers, 1.17 m gallery roof rise over 2.06 m, gate angles and planting are provisional. The stair and dining area remain private. The pool glass is omitted in this pilot. Ambient light from the courtyard and its interruption by the roof, beams and leaves are estimates. The photographs do not calibrate golden-hour light.

For a repeatable walking-height review plus a low stair view, run the Vite server and set `PILOT_BASE` to its URL. Use `PATIO=1 VIEWS=NP7,NP6,stair,NP5,H10,H8,hedge,patioLeaves,yucca QUALITY=balanced TIMES=midday,golden node scripts/pilot_H1.cjs /tmp/north-patio` with a new output directory. Repeat with performance quality. Wider pool and overhead study views are for visual comparison only and sit outside the walking test.

The three close views check the gate bed (`hedge`, IMG_3170), the clipped patio shrubs (`patioLeaves`, IMG_3167) and the leaning crown (`yucca`, IMG_3169). For this foliage pass, score each of the three views separately in midday and golden hour on Balanced at 1024 × 458. All six scores must reach 8/10. Keep the same camera and exposure settings for both revisions. Compare the leaf silhouettes, veins, visible wood between shoots and the bark scales and blade edges on the yucca. Look for overly bright edges on the sunny side, blocked detail on the shaded side and a visible transition between the warm paving reflection and cooler sky on the two open bays. Leaf profiles, bark relief, wind response and indirect light are provisional. The views sample the public path at estimated positions.

### Mobile foliage review

Run the six close-ups under both Balanced and Performance. Use a fresh page for each preset so it builds the corresponding foliage. The in-session quality control changes postprocessing and resolution. Reload with the intended preset to update the plant density, local shading and distance groups. Each view must score at least 8/10 in each light on both presets. IMG_3167 and IMG_3170 guide the lower hedge and the shaded soil. IMG_3169 guides the dense skirt and overlapping leaves around the yucca crown. On Performance, local shading approximates the ambient occlusion missing from this preset.

For repeatable portrait measurements use the same Vite URL, Chromium version and script on the two revisions. Set `PILOT_BASE` and run the following with a new output directory.

```sh
PATIO=1 PHONE=1 FOLIAGE_STATS=1 QUALITY=performance TIMES=midday \
  VIEWS=hedge,patioLeaves,yucca,NP6,NP5,NP7,stair,H10,H8 \
  node scripts/pilot_H1.cjs /tmp/north-mobile
```

`PHONE=1` uses a 390 × 844 touch viewport. Omit it for 1024 × 458 landscape with `PATIO=1`. In `frames.json`, compare matching camera poses and the arithmetic mean of `totals` across views. The foliage counters cover the gate hedge, general leaves, flat hedge leaves, bougainvillea and flowers. The other counters cover the whole main camera. These are submitted triangles and draw calls after culling, excluding shadow and postprocessing passes. Measure frame time separately on hardware. More groups can increase draw calls even when fewer triangles reach the GPU.

Performance groups the plants into fixed cells. A group can leave the camera view without disappearing from the shadow map. At more than 4.5 m beyond a cell's bounding sphere, a shorter index list uses the same vertices, colours, normals and UVs. Shadow rendering retains full detail. Check a slow walk past the gate for shape changes and stray shadows in addition to reviewing the stills.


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

### Gate lawn and foliage bounds

At NP7 look left of the iron gate towards the narrow brown door. IMG_3169 shows separate pale treads crossing the grass to the threshold. IMG_3170 shows the threshold at the edge of the frame. The existing GATE frame from the Elena north model fixes the local direction. Four outlines, 0.40–0.46 m wide, their offsets 0.62–2.11 m from the wall, the 5 mm surface offset and the matching patio finish are provisional. These visual details leave the threshold, lane, collision and mapped footprints unchanged. Compare NP6 and NP7 in both lights and presets. Check for grass clipping, overlap with the public path and a visible break between stones.

In Performance the camera also tests the box enclosing the wind-expanded blades in each distance group that passed the sphere test. This can reject a long hedge just outside the view. It leaves the distance threshold and full shadow geometry unchanged. Compare the submission counts above and check the gate edges during turns. A lower draw count alone cannot establish sustained frame rates or thermal behaviour on a phone.

### Pool planting and lane-facing notice

Compare H8 with IMG_2204 and IMG_2206 for the two broad-leaved clumps at the edge of the deck. Both photos look down from upstairs while H8 is at deck level. The existing o7 and o8 roots in `data/objects.json` stay fixed. The two-camera estimates disagree by about 0.57 and 0.49 m respectively. Leaf lengths, angle, colour, height and the form of the basal sheaths are provisional. Check the two crowns against the sky and walls, their contact with the lawn, and the sightline to the ladder. Twenty folded blades share a single instanced mesh that can be culled independently. Their split edges, midribs and varying lean are estimates. This adds 1,920 triangles when visible. Compare main-camera counts separately from shadow costs.

At H10, IMG_2974 shows a pale sheet partly screened by planting on the left jamb when entering the garden from Calle Elena. The 1.50 m opening and lintel provide an approximate scale. The 0.22 × 0.36 m sheet at 1.575–1.935 m above the lane is provisional. The image resolves groups of lines without legible wording. Check separation from the ironwork and confirm that the panel does not appear on the reverse side at NP7. Keep the same cameras, exposure and nine poses from the mobile foliage review in both lights and both presets.

### North Pool ground contact, mosaic and Calle Elena drying marks

Use the nine mobile foliage views above, then append `H17,deckLow,ladderEast,H6` for the opposite bank, low deck, ladder and approach. Compare both lights and presets. Use H8 for the Strelitzia bases. The overhead photos and walking views have different sightlines.

- IMG_2204 and IMG_2206 show brown sheaths and exposed ground beneath the green stalks. The two roots stay at o7 and o8. The soil tapers towards the coping and extends between the clumps. A worn strip follows the line between their roots and fades into the turf over roughly 0.16–0.60 m from that line. The 18 mm soil crest, wear, colours and ageing of the outer sheaths are provisional. Check that the soil stops short of the cream deck and that the crowns stay separated.
- IMG_2204 and IMG_2205 show a dark blue course below the coping and a paler blue-green margin at the water. The model lip ends at −0.018 m and the water surface stays at −0.160 m. The 82 mm visible cobalt band, 60 mm lower strip and damp finish over the last 35 mm are estimates. Check continuity around the lobes and at the ladder. The Middle Pool keeps its previous finish.
- Compare H10 to IMG_2974 and check the reverse direction against IMG_3171 and IMG_3172. Darker areas break across the east and middle tile courses. Colour, intensity, drying state and the 0.48–4.65 m transition are provisional. The extra mottling inside the last rows fades over an estimated 2.78 m from the gate. Retain the three 420 mm courses, pale joints and aggregate edges.

The two soil patches share a mesh with the established gardens. The camera tests the original and added vertex bounds separately, then draws the required part of the index buffer. Both ranges remain available for shadows. Check H10, H17 and deckLow for accidental submission of distant garden soil. Three.js can count a zero-length draw when the combined bounds intersect but both parts are outside the view.

For extra 390 × 844 touch checks, keep the lighting, exposure and position of H8 and turn to yaw 111°, pitch −17° to see the roots. From H10 use yaw 330°, pitch −34° for the tiles.

To reproduce those two angles without changing the hero cameras, request the optional views by name. Use a new output directory for each run.

```sh
PATIO=1 PHONE=1 FOLIAGE_STATS=1 QUALITY=performance TIMES=midday,golden \
  VIEWS=H8,H10,hedge,patioLeaves,yucca,NP6,NP5,NP7,stair,H17,deckLow,ladderEast,H6,H8root,H10floor \
  node scripts/pilot_H1.cjs /tmp/north-turf-phone
```

Check for a continuous worn area between o7 and o8, clear stone coping, irregular patches within the tiles and clean grout. The photos establish the appearance of the marks but do not establish whether they are permanent.

### North Pool grass beside the pump

Compare the foreground in `deckLow` with IMG_2205 and IMG_3169. Look for short green and straw-coloured tips between the pump and the path, with clear paving at the lower right. Check the curved end of the path as well as the straight sides. The placement filter uses the mapped `pool-link` centreline and half-width plus the existing 0.36 m limestone border. The extra clearance of 70% of mown blade height for lean and movement is provisional. The filter runs after the random draws and preserves each surviving blade's original colour seed.

Blade spacing and contrast within the existing 1.6–3.4 m fade around the pump are provisional. The two fine patterns use the projected pixel footprint to soften distant detail. Compare both lighting conditions at both landscape presets and inspect the portrait Performance view for aliasing and gaps at the stone edge. Check that the hatch, coping and path still meet the grass at their original boundaries.

### North Pool coping and Calle Elena mortar

Use the same 13 landscape poses in each preset and the 15 portrait poses above at midday and golden hour. Keep the exposure, order and camera positions fixed.

- Compare the raised cream lip and darker return at H17 and ladderEast with IMG_2204 and IMG_2205. The crest above +16 mm, damp shading from −13 to +12 mm and thin deck-side joint are provisional finishes on the existing profile. The mosaic and water heights stay fixed. The North Pool uses a separate material from the Middle Pool.
- Check deckLow against IMG_3169 and IMG_2205 for fine green tips interspersed with pale dry grass. The crossed patterns have provisional spacing of roughly 4–9 mm. Check for streaks and distance shimmer. Keep the curved paving clear.
- Compare H10floor and H10 with IMG_2974 and IMG_3171/3172. The clay grid retains its 420 mm pitch and nominal 22 mm joints. Mortar extending up to 5 mm into worn corners and grey deposits near the lips are provisional. Check the approach from H6 for continuous joints.

### North Pool reflections and submerged ladders

Use the same cameras as the ground contact review. Compare H8 and H17 with IMG_2204/2205 for pale facades, dark planting and ripple breakup. The reflection outside the screen is an estimate. It uses the direction of the northern frontage in `data/north_pool_frontages.json`, a provisional 13 m enclosure half-width and a roof transition at 5.6–7.3 m. Balanced adds screen-space reflections. Performance uses the same local estimate. Neither the photos nor the model calibrate golden-hour brightness, wind or wave timing.

Six crossing waves drive reflection and refraction together. Their amplitudes of 0.36–3.8 mm and wavelengths of 0.16–1.12 m are provisional. The existing opaque material shades the submerged steel where a refracted ray meets the fitted shafts or treads. The anchor pairs come from o2 and o3 via `north.ladders`. Compare against `poolKit.ts` and the ladder model for the 22 mm shaft radius and the three tread centres 60, 320 and 580 mm beneath the surface. The straight shaft approximation, submerged positions and steel appearance are provisional. There is no change to the actual ladder geometry, water plane, basin outline or collision.

Set `WATER_SWEEP=1` to append four east ladder samples per light from the existing ladderEast position, yaw 272°, pitch −52°, eye height 0.88 m. Check the water entry of both rails and the three treads at 5.0, 5.5, 6.0 and 6.5 seconds. The first frame resets exposure. The next three preserve it. These are sparse samples and do not measure sustained frame rate or continuous shimmer.

```sh
PATIO=1 FOLIAGE_STATS=1 WATER_SWEEP=1 QUALITY=balanced TIMES=midday,golden \
  VIEWS=ladderEast node scripts/pilot_H1.cjs /tmp/pool-water-balanced
```
