# Layout, Details, Afterlight

Inspect has a three-way switch (`src/finish/finish-switch.ts`), in the order an area is built. All three
show the **same measured model**; there is no second scene to keep in step.

| View | Link | What it is for |
| --- | --- | --- |
| Layout | `details=0` | Shape and levels only. Get these right first. |
| Details | `details=1` | The model with its materials and photographed details. |
| Afterlight | `details=1&finish=afterlight` | The detailed model in the Afterlight pilot's golden-hour light. |

The switch replaces the old "Layout · show details" chip in Inspect; Walk keeps the chip. Details and
Afterlight swap in place. Layout is built differently, so switching to or from it loads the model again at
the same view. A separate one-colour clay view was tried and dropped (Dave, 2026-12-24): Layout already
does that job, and its colours show which surface is which.

## How Afterlight works

It changes only how materials compile and what light falls on them, and is undone when switched off. It
never changes shapes, heights, collision or data. It borrows the scene for one frame at a time
and hands its sun, sky and light back. Its passes come from the pilot (#377 at `3882769`): soft shadows,
occlusion, bloom, auto exposure, film curve, sun flare. Left out: the pilot's reflections, light shafts,
lens distortion, grain, and its own scenery. The sun is 16 degrees up instead of the
pilot's 7.5, because Inspect looks down on roofs and ground that a lower sun barely lights.

### Surfaces and leaves

`surfaceTag` in `finish-materials.ts` recognises what a piece is from what the model already gives it (its
picture, plant kind, or plain matt white) and adds the pilot's version on top of the model's own colour:

- **Terracotta**: tone varies from tile to tile, worn edges, a slight shine in the middle and dull joints,
  lined up with the joints in the paving picture. On mapped ground it follows the ground's own mask.
- **Plaster and white masonry**: uneven limewash and shallow trowel marks. Marks finer than a pixel are left out.
- **Clay roofs**: tone and lichen.
- **Pool water**: the pilot's ripples, moving light on the floor, low sky and house fronts mirrored in it, and sun
  glints. Depth, colour and outline are the model's; the unlit pool tiles are dimmed to match. The mirrored fronts are
  a general warm band, not the actual houses, and no shadows fall on the water.
- **Leaves**: varied greens, and low sun shining through them.

`finish-leaves.ts` also covers the nearest modelled hedges, broadleaf, spreading and pollarded trees in small
leaves, in place of their square leaf cards. They sit on each plant's own surface: no plant is added, moved or resized.
It marks which corners belong to cards with an extra `aCard` attribute, which only Afterlight reads.

Not brought over: stains and damp the pilot painted on particular walls (this model has no record of them),
its hand-placed planting, and leaves on tall pines and eucalyptus. Garden walls keep the shapes they have.

Phones get the surfaces but not the added leaves, because they draw plants as flat pictures. Phones render fewer pixels and no occlusion pass. If a browser cannot run Afterlight, the button is
disabled and Details stays. Afterlight Roam uses it too, at the starts drawn from the 3D map (`shared.html`). Play and exports are unaffected.

`node scripts/test_finishes_browser.cjs` (after `npm run build`) checks the switch. Afterlight is a way of
looking at the model, not evidence: it is not placement approval.
