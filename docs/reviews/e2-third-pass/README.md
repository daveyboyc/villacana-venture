# Patricia and Teodoro Rojo · E2 third pass

Codex E2-Jan02 · [claim](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8304764089) · starting at 46d166c6. Keep [the previous inventory](../e2-garden-returns/README.md), #830, #831 and [#863’s review](https://github.com/daveyboyc/villacana-venture/pull/863#issuecomment-8294872463) together. [Six Elena controls](../elena-standard/standard.jpg) and [local references](../../../refs/areas/seaward-lanes.md).

## Starting checklist

| Category | Built | Missing, wrong or not photographed |
| --- | --- | --- |
| House fronts | Teodoro grilles and shutters, 13 Patricia bays | Blank ends, repeating silhouettes. Individual openings not registered. |
| Ground | Square and octagonal courses, aprons and grates | Broad turf at Patricia differs from the enclosed lanes in the photos. Exact limits unknown. |
| Levels | Private steps and raised sills | Inherited differences between turf and feet off the tiles. Preserve walking grade. |
| Boundaries | Hedges, closed private approaches | Incomplete returns and overhead shade. Avoid both the doors and their landings. |
| Covered passages | Closed | Signed arch, doors, courts, ramp and fork unlocated. Keep #644 and #646 open. |
| Planting | Two tubs, clipped rows and trees | Boxy edges, bare walls, limited branching and flowers. |
| Fittings | Bench, lanterns, drains | Few individual wall fittings. Sign and seat positions unknown. |
| Pools | Outside this run | Preserve water and access. |

## One inferred kit group · E2 garden finish

The E2 mount is local to the Eva scene. Station d runs from Eva to Jorge, s increases east along Patricia. [Street layout](../../../data/street_layout.json) identifies the two axes. It does not register individual gates. The [placement list](../../../src/pilot/areas/E2/gardenFinish.ts) uses the #831 ring edges and #863 hedge centres. [Foliage](../../../src/pilot/areas/E2/gardenPlants.ts) uses the E2 grade and seeded branching. This group adds no Base feature IDs. No registry, kit, transfer, terrain, clearance or boundary file changes. All new details are inferred and placement remains unverified.

| Run and source | Builder comparison and limits |
| --- | --- |
| Eva end to d 28 · [2240](../../../public/photos-ref/IMG_2240.jpg), [2241](../../../public/photos-ref/IMG_2241.jpg), [2501](../../../public/photos-ref/IMG_2501.jpg) | Keep Eva 58, its gate and the square course. Add evergreen tufts, yuccas, a high grille, flowers and white hedge cheeks. The existing balconies and shutter shapes still repeat. No new door. |
| Teodoro bend d 28–39 · [2492](../../../public/photos-ref/IMG_2492.jpg), [2493](../../../public/photos-ref/IMG_2493.jpg), [2494](../../../public/photos-ref/IMG_2494.jpg), [2495](../../../public/photos-ref/IMG_2495.jpg) | The turn now has climbers over the two tubs, hatch seams, a downpipe and iron rings. Keep the lamp, risers, grates and original grille depth. Steps still face plaster. The signed step, ramp and interior in [2496](../../../public/photos-ref/IMG_2496.jpg) and [2497](../../../public/photos-ref/IMG_2497.jpg) lack a secure host. |
| Patricia west, 6264501 part 1 edges 16–31 and opposite 6364201 returns · [2559](../../../public/photos-ref/IMG_2559.jpg), [2560](../../../public/photos-ref/IMG_2560.jpg), [2662](../../../public/photos-ref/IMG_2662.jpg) | Alternate short tile courses and timber shade over the upper bays. The white returns carry loose crowns. A succulent and new trees break the exposed skyline. House order and door widths remain as in #831. The distant horizon remains visible and the garden is wider and greener than the paved lane. |
| Patricia east, 6365101 part 2 and 6364401 parts 1 and 6 · [2489](../../../public/photos-ref/IMG_2489.jpg), [2491](../../../public/photos-ref/IMG_2491.jpg), [2498](../../../public/photos-ref/IMG_2498.jpg), [2499](../../../public/photos-ref/IMG_2499.jpg), [2500](../../../public/photos-ref/IMG_2500.jpg), [2663](../../../public/photos-ref/IMG_2663.jpg) | Projecting rafters with angled brackets, low white walls turning into the beds, and two levels of foliage beyond the bench. The bench remains an inference. These photos support the character of shade and private planting, not the location of a particular pergola or gate. |
| Ground on both sides · [2661](../../../public/photos-ref/IMG_2661.jpg), [2675](../../../public/photos-ref/IMG_2675.jpg) | Short square-tile aprons by the seat and nine outer doors. Leave the four nearest slope-sensitive door pads alone. No continuous cross-path or new permission. Retain different grass backings, square to octagon change and all original walking heights. |
| Teodoro d 46–79 · [2234](../../../public/photos-ref/IMG_2234.jpg), [2235](../../../public/photos-ref/IMG_2235.jpg), [2236](../../../public/photos-ref/IMG_2236.jpg), [2237](../../../public/photos-ref/IMG_2237.jpg), [2238](../../../public/photos-ref/IMG_2238.jpg), [2239](../../../public/photos-ref/IMG_2239.jpg) | Pipes, a high grille, hedge returns, shade over the cottage and fans above the clipped cores. The tiles and join are unchanged. The southern backdrop and gate positions remain unresolved. The private grass path and gate are not public links. |
| Held passage · [2561](../../../public/photos-ref/IMG_2561.jpg)–[2572](../../../public/photos-ref/IMG_2572.jpg) | [2565](../../../public/photos-ref/IMG_2565.jpg)–[2567](../../../public/photos-ref/IMG_2567.jpg) inform planting layers and timber or clay detail only. The signed arch, paired doors, mats, courts, ramp and mesh fork are not registered here. Keep #644, #646, the Silvia turns and all unlocated connections closed. No pools in this scope. |

## Repeat the checks

Start with the six Elena controls and original photos. Compare the same phone poses on the baseline and draft at 390 × 844, Performance. Reverse along Teodoro at 150° and 330° at d 1.5, 10, 19, 27, 33, 39.7, 45, 51, 59, 66, 73 and 78. Check low at d 4, 15, 28, 38.5, 42, 48, 62 and 75 with a 0.48 m eye. Look along both gardens from s 0 and ±5. Use the PR for matched links, draw counts and outcomes. Close inspection off the public line does not imply access.

For each of the thirteen #831 bays check both leaves and the low 1.34 m landing out to 3.08 m along the exterior normal, with obliques at ±1.65 m. Check return ends, pipe feet and trunks against drawn ground and the hatches against their shells. Test the actual Player against the installed collision index and the new solids in isolation. Include leave and remount. Keep the earlier turf versus survey mismatch open at (−3,42) and (−2.25,56).

Correct with the outstanding [patricia-teodoro-garden request](../../../data/photo_requests.json) and overlapping views connecting each side to a known frontage. The lawn extent, planting species, heights, individual openings, drainage, tile limits and street signs remain provisional. No independent verdict, area-wide parity or passage approval is implied.
