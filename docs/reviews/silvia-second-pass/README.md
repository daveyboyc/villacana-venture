# South Calle Silvia · J2

[Draft #867](https://github.com/daveyboyc/villacana-venture/pull/867) · [claim](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8289055527) · baseline `1b1b5371` · one [inferred group](../../../data/streets/silvia.json). Scope runs from the Jorge T to the last Silvia-facing bay of #832. No solved camera on `street:silvia-south`. All 13 pin cameras are leads only. None ties the garden fork, ramp mouths and junction together. Keep [#644](../silvia-644/README.md), `silvia-south-fork`, `silvia-patricia-corners` and `jorge-silvia-junction` open.

## Inventory and comparison

Use the [six Elena controls](../../ELENA_STANDARD.md#what-it-looks-like) for density and construction. Photo numbers below refer to [the local originals](../../../public/photos-ref/). The pairings compare details from the same kind of lane. They cannot establish matching camera positions.

| Category | Evidence and scope |
| --- | --- |
| House fronts | Built in #832. From Jorge, the right gallery is 6364201UF1366S_part4 edge 2. Opposite it the left return and upper run are 6264601UF1366S_part1 edges 9, 7 and 6. Keep the five doors, grilles, upper shutters, rails and brackets. The order of individual houses is not photographed continuously. |
| Ground | Built short square tile run and rounded flower return. Missing pale edge at the garden hedge. Keep the lawn clear and edge the hedge beyond the near gallery. [2575](../../../public/photos-ref/IMG_2575.jpg)–77 and [2659](../../../public/photos-ref/IMG_2659.jpg)–60 show narrow white surrounds and covers. Exact hatch positions are unknown. The visible change to grass after the last course remains unresolved. |
| Levels | Built existing branch grade, sills and steps. [2574](../../../public/photos-ref/IMG_2574.jpg)–75, [2655](../../../public/photos-ref/IMG_2655.jpg)–58 and [2669](../../../public/photos-ref/IMG_2669.jpg)–70 show red ramps and tiled stairs. Their locations against these bays are unknown. No grade or rise change. |
| Boundaries | [2571](../../../public/photos-ref/IMG_2571.jpg)–73, [2648](../../../public/photos-ref/IMG_2648.jpg)–54 show a screened planted fork. [2646](../../../public/photos-ref/IMG_2646.jpg)–47 and [2650](../../../public/photos-ref/IMG_2650.jpg) show gate leaves. No evidence ties a gate to this branch or grants passage. Keep private closures and the public limit. |
| Covered passages | Built MP2 side and reviewed tunnel. [2189](../../../public/photos-ref/IMG_2189.jpg)–91, [2334](../../../public/photos-ref/IMG_2334.jpg) and [2664](../../../public/photos-ref/IMG_2664.jpg)–68 distinguish that end from the two ramp passages. No inferred connection across Patricia. |
| Planting | Missing layered edges. Use the clipped greens of [2572](../../../public/photos-ref/IMG_2572.jpg)–73, the low grille bed of [2659](../../../public/photos-ref/IMG_2659.jpg) and the climbing stems of [2671](../../../public/photos-ref/IMG_2671.jpg). Leave breaks at doorways and returns. Species, flowers, mesh and irrigation are unresolved. |
| Fittings | Built bracket lights at the bays. The near gallery corner was bare. [2665](../../../public/photos-ref/IMG_2665.jpg) shows the projecting dark lantern beside a grille. No evidence for a freestanding light, bench, bollard or address at this corner. |
| Pools | No pool in this section. Water, coping, decks, pool gardens and gates outside the street scope stay unchanged. |

## Reopen at visitor height

Use 390 × 844, midday, Performance. Before refers to the pre-merge game. For an immutable baseline, open the same query on a detached `1b1b5371` build. Preview links are temporary.

| Comparison | Before | Draft | Related original |
| --- | --- | --- | --- |
| From Jorge | [Main](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2&pose=-94.3266,168.4847,330,-7&t=midday&q=performance) | [Preview](https://daveyboyc.github.io/villacana-venture/pr-867/afterlight?cam=J2&pose=-94.3266,168.4847,330,-7&t=midday&q=performance) | [IMG_2575](../../../public/photos-ref/IMG_2575.jpg) |
| Grille and hedge | [Main](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2&pose=-95.1033,167.1433,330,-9&t=midday&q=performance) | [Preview](https://daveyboyc.github.io/villacana-venture/pr-867/afterlight?cam=J2&pose=-95.1033,167.1433,330,-9&t=midday&q=performance) | [IMG_2659](../../../public/photos-ref/IMG_2659.jpg) |
| Last tiles | [Main](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2&pose=-96.6316,164.5039,330,-6&t=midday&q=performance) | [Preview](https://daveyboyc.github.io/villacana-venture/pr-867/afterlight?cam=J2&pose=-96.6316,164.5039,330,-6&t=midday&q=performance) | [IMG_2651](../../../public/photos-ref/IMG_2651.jpg) |
| Return to the T | [Main](https://daveyboyc.github.io/villacana-venture/afterlight?cam=J2&pose=-96.6316,164.5039,150,-12&t=midday&q=performance) | [Preview](https://daveyboyc.github.io/villacana-venture/pr-867/afterlight?cam=J2&pose=-96.6316,164.5039,150,-12&t=midday&q=performance) | [IMG_2578](../../../public/photos-ref/IMG_2578.jpg) |

For the low detail, use `-96.1556,165.326,26,-26` and an eye height of 1.06 m. Check the near grille bed here. The kit wall serves as a short kerb farther back at the garden hedge. Keep the full lawn beside the rounded flower return clear. The current branch stops before visitors reach the farther doors. The extra views at `-97.4334,163.1192` (330° and 150°) test the separate survey backing. They do not establish a through walk.

## Recheck

- Compare the mouth and last tiles in both directions. Keep the visible ends of both borders separate from the thresholds and off the terracotta. Test the path at J2 station 50.94 and offsets ±0.15 and ±0.29 m. Check the reverse to Jorge and the adjacent ground past the tile end.
- Raycast the bed bases and hedge corners with the lawn on, then with the ground patch active. A passing test on the lawn alone missed an exposed bottom under the grille. The lamp bracket should enter the wall. Try the solid objects with the mounted Player from displaced starts. For remote solids also test each piece with its own drawn clearance and the real Player so the visitor stop cannot hide a missing collision.
- The presubmit ground probe defaults to Elena. Use a temporary J2 copy with `measureWorld("jorge")`, label the region accordingly and keep the comparison unchanged. Include Silvia, tiles, edge, mortar, lawn and lane-silvia-south. Compare both backing states with the same routes, cross sections and patch centres on main and the candidate.

Independent verification and the whole-area Elena verdict remain open. See [the PR checkpoint](https://github.com/daveyboyc/villacana-venture/pull/867) for the tested revision, results and remaining limitations.
