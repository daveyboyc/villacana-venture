# Clean white walls in Afterlight

Rule (AGENTS.md, and Dave directly): walls stay clean and white, as photographed.

The shared plaster and white paint in `src/pilot/render/materials/surfaces.ts` drew rust runs, drips, a damp band,
flaking, scuffs and grime on every wall. Those are gone, with the code that placed runs under sills and postboxes. The
dirt band on the Calle Eva lime (`areas/W2/surfaces.ts`) and the stains on the white rim of the Elena lawns
(`scene/materials.ts`) are gone too. Trowel relief, contact shadow and light are kept. No shape or position changed.

- `elena-before-after.jpg`: cameras H1, H12, H6. `middle-pool-before-after.jpg`: north path, H16, west side. Before is on
  the left. Rendered at the performance setting while the view was still fading in, so both sides are darker than live.
  Taken before the Calle Eva and lawn rim edits.
- Not changed: the scuffed step edges on the Elena walkway and private steps, which cite photos, and Pintor Picasso's own plaster.
