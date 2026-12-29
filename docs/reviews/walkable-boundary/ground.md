# Afterlight ground inside David’s boundary

[Draft #791](https://github.com/daveyboyc/villacana-venture/pull/791) · [Unfinished phone preview on Calle Loira](https://daveyboyc.github.io/villacana-venture/pr-791/afterlight?cam=H1&pose=-200,-23.4,66,-8&q=performance) · [Report](REPORT.md) · [Reproduce](../../WALKABLE_BOUNDARY.md)

## From the entrance

The outline covers 99,360 m² including buildings, water and private land. The grid uses a 25 cm spacing. Both runs start at H1, count each map cell once and follow the four builds' own walking rules. The first run used the normal WebGL boot on a clean checkout. The second used the same world builders with drawing disabled.

| Measurement | Fresh main `6c6ba822` | Ground `a593f4f0` |
|---|---:|---:|
| Inside, connected to entry | 7,285 m² | 73,013 m² |
| Outside, connected to entry | 14 m² | 0 m² |
| Joins open | 5 of 5 | 5 of 5 |
| Mapped routes with gaps | 11 of 25 | 1 of 25 |

The five joins are the Eva gate, Picasso, Teodoro, lawn and promenade. The report checks within 60 cm of join points and 1.5 m of mapped routes. It floods in four directions without testing the player's step height or proving that a transfer works in both directions. Keep these results separate from keyboard walks.

[Whole-resort walk on a593f4f0](https://github.com/daveyboyc/villacana-venture/actions/runs/52592141474/job/162736293552) passed all ten directed join crossings and both approaches to the closed Dalí gate. No camera started across a join. Only P2E, behind the private Guillermo gate, was isolated in the keyboard suite's separate named-view check. The Elena and Eva-to-beach suites, scene, source, validation and preview build also passed on that runtime.

Lower Guillermo still has an 8 m gap near the turn ([#645](https://github.com/daveyboyc/villacana-venture/issues/645)). The Main Pool terrace and lawn have standing ground cut off from H1. Preserve the private doorway and both closed coastal gates. A pin near reachable ground grants no permission to enter a garden.

A separate diagnostic seeded a four-neighbour flood on Loira at (−200, −23.4) using just the Base-derived dry ground predicate, closed gates and the outline. It reached about 77,489 m², including (−15.13, 117.13) on the isolated component. This omits authored collision and step-height tests. It cannot establish legal access. In particular the [Jorge regression](../../../scripts/pilot_J2.cjs) explicitly treats local (136.16, 5) and (136.16, −25) as private. Do not remove these stops to increase the total.

## Movement and controls

Afterlight uses Base's building parts, wall rings, holes, terrace clearance, registered ground offsets and passage heights. The authored scene retains its floors and collision. The fallback checks the visitor radius, excludes water and stops changes of level above 45 cm. The line clips movement regardless of whether it is drawn. The temporary terrain patch uses the existing Base map image. Unfinished surroundings still need their own scenery.

The player test walked the Loira road and beach in both directions and rejected all ten blocked samples in every build. It also matched the 53 protected mesh records from #750. The probe matched walkability at all 71 protected Afterlight camera positions. The ten protected-view tests passed. The stored capture check flags stale H1 on both fresh main and this branch. The historical images remain intact. Fresh pixel comparisons and a North Pool visual verdict remain open.

## Placement hold

The only new placement scope is `walkable_boundary.json:walkable-boundary`. The two marked Apple Maps views, overlays, control errors and seven provisional segments remain as recorded in #783. No ring point moved. The boundary is subject to placement checks again and the task is in progress. The 59 placement tests passed. An existing graph cannot approve this new use. CI requires regenerated evidence. Villacana must coordinate the index slot after #742, #789 and #774 and arrange independent placement and exact-head review.
