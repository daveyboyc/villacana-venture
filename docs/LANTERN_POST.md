# The lantern post

Task `lantern-post-asset` (11 November 2026). `src/lantern-post.ts` is one shared model of the
resort's traditional lamp post. Afterlight now instances the same five parts from the [street inventory](../data/street_lanterns.ts).

## The real fitting

Read from close crops of four photos:

| Photo | Shows |
| --- | --- |
| IMG_2552 | The whole post and lantern at the Eva / Dalí corner, with a camera clamped below the head |
| IMG_2336 | The lantern against the sky: frosted glass, the pale lamp inside, the weathered roof |
| IMG_2597 | The post beside the CALLE DE JORGE plinth |
| IMG_2503 | The square base plate with four bolts, on the Eva lawn |

The fitting has:

- a bottle-green tapered steel post, with a thicker sleeve at the foot, on a bolted square plate;
- a collar and a ball near the top, then four curved arms cradling the lantern;
- a four-sided black lantern, taller than wide and wider at the top, with frosted glass and a
  pale tubular lamp inside;
- a straight-sided pyramid roof in weathered black, with a vent chimney, a wider cap and a finial.

## The model

- Built from numbers in the browser, with drawn textures: no photo pixels and no downloaded
  model.
- Geometry and materials are built once and shared by every post.
- About 3.5 m to the finial by default. The Dalí lanterns keep their recorded 3.2 m.
- Materials respond to the scene's sky lighting: painted metal for the post, weathered paint
  for the roof, and reflective frosted glass.
- The lamp inside glows only faintly, as in daylight photos. Night lighting is not modelled.

`docs/reviews/lantern-post-asset/asset-sheet.jpg` puts the November model beside the photo crops.

## Where it is used

The [street light audit](reviews/street-lanterns/README.md) lists the original models, coordinates, photos and open questions.
Base uses the kit in Jorge and Guillermo, Eva lane and lawn, Dalí and the generic `lamp_post` prop.
Afterlight batches six traditional posts around Elena, Cervantes and Picasso, twelve on Dalí, four in Eva and five in Jorge and Guillermo.
The North Elena entrance belongs to a separate portal assembly (#740).
Passage, bracket, wall, bollard, solar and flat-headed lights keep their own shapes.

## Adding a station

Read the existing record in [data/street_lanterns.ts](../data/street_lanterns.ts) in its original coordinate frame.
Use the existing collection for repeated stations. Dalí points and Jorge and Guillermo arrays automatically reach the renderer.
For a new coordinate frame, convert its points and support height in
[streetLanterns.ts](../src/pilot/scene/streetLanterns.ts) and attach the batch once to the owning world.
Avoid emitting a second post inside a streamed planting or facade section.
Provide the source photo IDs, check the support and update the browser inventory expectation.
The registry records the placement as estimated or, for the inherited Teodoro sighting, inferred.

## Fitting and checks

The December pass narrows the lower sleeve, seats the lamp on the holder, simplifies the curved cradle and adds a scalloped edge.
Eva west and Jorge west retain their separate camera fittings. Sizes come from photo proportions.
The glass has a single outward face per pane. The day presets use a gently emissive bulb without adding point lights.

- Run `python3 scripts/check_lantern_post.py` for the five Base users, shared kit, evidence and Dalí radius.
- With `npm run dev -- --port 4749 --strictPort` running, use `node scripts/check_street_lanterns.cjs` to count instances,
  compare all five transforms, test the ground beneath each plate and check stations against the painted bays.
  Set `PILOT_BASE` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for a different port or browser.
- The original four Base photo diagnostics are in `docs/reviews/lantern-post-asset/` and `data/photo_checks.json`.
  For the current Afterlight views run `node scripts/street_lantern_views.cjs ../lantern-captures`.
