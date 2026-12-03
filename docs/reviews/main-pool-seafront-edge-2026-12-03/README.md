# main-pool seafront edge, workstreams A and B (2026-12-03)

PRD: `docs/MAIN_POOL_SEAFRONT_EDGE_PRD.md`. Follows PR #356 (`docs/reviews/main-pool-gate-2026-12-03`), whose
"after" renders are the "before" here.

Affected: the paseo line (`data/paseo_wall.json` `route.bends`, `scripts/build_seafront.py`), the paseo
levels (`data/main_pool.json` `levels.seafront.crossfall`, `src/seaside.ts`),
`seafront_fence.json:main-pool-lawn-railing` (vertex 6), `ground_plan_main_pool.json:main-lawn` (point 29)
and `barraka_frontage.json:paseo-painted-crossing` (bars draped on the paving).

Renders are `scripts/shoot_inspect.cjs` orbit views, Show details unless named `layout`:
`g-se` (-5,133.4,13,22,30) from the beach, `g-e` (-3,132,13,20,100) along the paseo from the east,
`bend` (10,116,18,30,120) over the lawn bend, `gate-b90` (-5,133,25,35,90) in Layout.

- **A. Paseo bend.** `aerial-bend-old-magenta-new-cyan.jpg`: the old centreline (magenta) bent at a raw
  OSM node about 0.6 m inland of the line `scripts/check_seafront.py` expects; restored to (17.6, 109.2)
  (cyan; the thin lines are its edges). The railing (green) is now 1.75 m or more from the centreline
  everywhere (was 1.30 m), so the paving no longer runs under it (`bend-details-after.jpg`).
- **B. Crossfall.** Before, the paseo was level across, about 0.2 m above the gate threshold
  (`g-se-details-before.jpg`: the threshold sits in a slot below the paving). After, the inland edge falls
  0.2 m toward the gate (survey: 0.1-0.25 m) and the threshold is flush (`g-se`, `g-e` after). An
  intermediate version, which tilted only the inland half, let the sand show through the paving's middle;
  the tilt is now linear across the width. The crossing's bars, flat planes before, are draped on the
  paving so they do not cut into it.

Open: the paving at Barraka's corner is a 5 m apron on the aerial, which the 3 m paseo ribbon cannot show,
so `check_barraka_frontage.py`'s rope-post rule still fails (posts 3.3-4.7 m from the centreline, was
4.2-5.3 m); the PRD hands the apron to workstream C. Also open: the strip between the paseo's inland edge and the railing plinth east of the gate draws as
ground, where IMG_3074 shows paving to the plinth; positions are read off the aerial, not measured through
solved cameras (PRD workstream C).
