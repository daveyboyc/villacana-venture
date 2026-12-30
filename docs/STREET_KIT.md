# Afterlight street kit

David's 30 December 2026 decision covers common Afterlight details on unfinished streets. Build a street per draft PR, reuse the kit and keep the photographed exceptions. Aim for the [Elena finish](ELENA_STANDARD.md). A typical arrangement stays **inferred** even after review.

## Place a street

Use one file at `data/streets/<street>.json`. Vite picks it up on build. This example illustrates the schema only.

```json
{
  "street": "eva",
  "scene": "E2",
  "confidence": "inferred",
  "basis": "Typical bays on existing shells. Exact openings and planting unknown.",
  "fronts": [
    {"building": "6365101UF1366N_part9", "edge": 18, "bays": ["gallery"], "mirror": true}
  ],
  "pieces": [
    {"kind": "shrub", "x": 37, "z": 2, "width": 0.8, "height": 0.55}
  ]
}
```

Use the scene group's metres. In E2, x runs east along Eva and z toward Jorge. In J2 they are map x and z. Positive Z faces out, yaw is degrees about Y (90 faces positive X). Width runs along local X. Lift adds metres above sampled grade. Mount with `addStreetKit(group, ground)` before collision indexing. Pass registry, map-to-group transform and protected edges for generated fronts as in E2. Exclude the returned edges from both generated openings and porches. Other scenes need their own mount and ground function before accepting data. The same frame must be used for drawn solids and ground. Keep out of live routes and check both approaches.

| Kind | Use |
|---|---|
| bench | Jorge IMG_2232 curved white back, blue skirt and ceramic inlay. Default width 1.45 m. Anchor at centre back, allow 0.82 m in front. |
| planter, wall, hedge | Sloped runs centred on the line. Heights default to 0.42 m to soil, 0.78 m and 0.72 m. Planters include clipped foliage. Split at breaks in grade and gates. |
| shrub, vine | Leafy mound or wall-trained climber. Set width and height. Keep roots on the ground or use lift for raised soil. |
| window, door | Arched hood, recessed glazing, grille and sill, or shuttered double leaf with threshold. Width sets the opening. Mount against a shell. |
| gate, arch | Closed iron bars between piers or an open arch with 0.25 m jambs. Width spans the opening and jambs for arches. Never infer access. |
| balcony, lamp | Returned iron rail and slab or bracket lantern. Height sets the floor or mount level. |
| cottage, terrace, gallery | One-storey door and grille, two-storey terrace with shutters, or arched entrance and glazed balcony. Narrow bays use a single axis. Narrow terraces have upper shutters instead of a projecting balcony. |

Use the three layouts in `fronts`. Set `upperOnly: true` on a terrace or gallery row to leave the ground floor blank where existing climbers cover the wall. Add any clear ground-floor window separately in `pieces`. Each zero-based edge is divided equally in ring order. Adjacent bays alternate hands. A front claims the entire edge. Keep plain walls that evidence requires, traced openings, bespoke work, protected areas and previous reviews intact. The facade sits against an opaque existing shell. Recesses do not make interiors. Put specific fittings in `pieces`. Grounded pieces extend to the low side or follow grade. Large height changes require separate runs. The solid batch uses Afterlight's upright triangle clearance, leaving overhead work, leaves and the arch opening clear. Textured slats and tiles share separate batches. Inspect the actual scene for collisions, including private approaches.

## Check and hand off

1. Document the street limits, known work, photo coverage, inference and blind spots in the PR. Only use this path for new kit detail. Keep model edits, levels, boundaries, evidence history and changes to reviewed features under the existing placement policy.
2. Run `npm run build`, `python3 scripts/check_placement_changes.py --base origin/main`, `npm run check:afterlight` and relevant Afterlight walks. Keep generated indexes out of the commit. The placement check validates the inferred group and reports independent review outstanding. It cannot grant placement verification.
3. Walk both directions, check side views and joins, compare portrait renders at matching poses and record steady full-frame draw calls. Run the 120-frame North Pool check only for work visible there. Save selected before and after views. With Vite running, `node scripts/street_kit.cjs` checks the pieces on a 6% slope. An optional directory receives [fixture views](reviews/street-kit/). These illustrate the kit outside the resort.
4. One separate reviewer checks the whole street against evidence and their own renders. Record the group, inference limits and PASS or FAIL with the exact head SHA on the PR. The coordinator requires that PASS and green CI before merge. A push requires a fresh verdict. Builders never approve or merge. No review upgrades confidence.
