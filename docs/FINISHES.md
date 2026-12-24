# Clay, Details, Afterlight

Inspect has a three-way switch (`src/finish/finish-switch.ts`). All three show the **same measured
model**; there is no second scene to keep in step.

| Finish | Link | What it is for |
| --- | --- | --- |
| Clay | `details=0&finish=clay` | Layout in one plain colour. Judge shape, levels, walls and openings before any detail goes on. |
| Details | `details=1` | The model with its own materials and photographed details. |
| Afterlight | `details=1&finish=afterlight` | The same model in the Afterlight pilot's golden-hour light. |

Without `finish`, Layout and Show details look exactly as before. Clay hides the blue route markers and
leaves pool water, cut-out planting cards and the distant hills as they are.

Details and Afterlight swap in place. Clay stands on Layout, which is built differently, so switching to
or from it loads the model again at the same view.

## How it works

A finish changes only how materials compile and what light falls on them, and is undone when switched
off. It never reads or changes geometry, heights, collision or data. Afterlight borrows the scene for one
frame at a time and hands its sun, sky and light back. Its passes come from the pilot (#377 at `3882769`):
soft shadows, occlusion, bloom, auto exposure, film curve, sun flare. Left out: the pilot's reflections,
light shafts, lens distortion, grain, and its own scenery and materials. The sun is 16 degrees up instead of the pilot's 7.5,
because Inspect looks down on roofs and ground that a lower sun barely lights.

Phones render fewer pixels and no occlusion pass. If a browser cannot run Afterlight, the button is disabled and
Details stays. Play, Roam and exports are unaffected.

`node scripts/test_finishes_browser.cjs` (after `npm run build`) checks the switch. Clay and Afterlight are ways of
looking at the model, not evidence: neither is placement approval.
