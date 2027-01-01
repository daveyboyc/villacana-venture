# Which public routes in Afterlight join up · #749

> **Not yet approved. Independent verification failed `898f1b33`. Read these corrections before using this page. The text, plan and JSON below are not fixed yet.**
>
> 1. **Wrong wall and owner.** The wall a visitor walks through at (−36.7, 27.5) is `picasso-recess-wall`, not the long car park wall. It belongs with #668, which reserves its data file, and #663 as neighbour. It does not belong with #666.
> 2. **"13 of 25 streets are whole" is too high.** 11 can be walked end to end. `dali-coastal-access` is cut by the closed Dalí gate, and `silvia-north` stops 0.91 m short. The 13 only have reachable ground beside them all the way.
> 3. **"45 drawn walls" is too high.** At least 8 are trunks, plants, posts or a pipe, and about 16 are gate-pier edges. The number counts places, not walls.
> 4. IMG_2664 looks back up Silvia and does not show the Patricia crossing. #572 covers loading at joins, so it is a weak owner for the lawn island and the height jumps.

[Issue #749](https://github.com/daveyboyc/villacana-venture/issues/749) · [Plan of the findings](../../coverage/walk/connectivity.svg) · [Every row](../../coverage/walk/connectivity.json) · [How to repeat it](../../coverage/walk/README.md#survey-the-whole-resort)

**A visitor who starts at the normal entry can cross between all four Afterlight builds and get back, and is never trapped. Large parts of the mapped streets are still missing: 13 of 25 are whole, and 1,376 of 2,296 m has ground a visitor can reach.** This is a report. No access, ground, wall or gate was changed. It certifies no area, and nobody has confirmed public access for any mapped street, so "connected" means walkable in the game and nothing more.

![Plan of connected ground, gaps, islands and joins](../../coverage/walk/connectivity.svg)

## What holds

- **Joins.** Five joins, all ten directions work. No landing is off the ground.
- **Reached places.** 12 of 22: the north, middle and south pools, both car parks, four garden gates, the beach, the restaurant and the paseo. The visitor's own movement code walked to each of these, both sides of every join and every reached camera, and back again: 228 of 228 journeys arrived, none through a drawn wall.
- **Closed ground.** The private MP2 threshold, the Dalí sea gate and the lower Guillermo gate all hold from both sides.
- **The check itself.** An island, a one-way trap and an opened private threshold, each added to a copy of the survey, were all noticed.

## Where streets break

| Place | Missing | Owner |
|---|---:|---|
| Loira, from Dalí to the main car park | 136 m | #650, #651, #656 |
| Dalí, north of Cervantes | 91 m | #679 |
| Alberto | 87 m | #652 |
| Dalí, Eva to Jorge | 73 m, cuts the street | #676, #677, #683 |
| Dalí, Jorge to the coastal turning area | 18 m, cuts the street | #678 |
| Guillermo, Eva to (−33.9, 103.6) | 57 m, cuts the street | #611 |
| Guillermo, lower bend | 8 m | #645 |
| Patricia, three stretches | 46, 34 and 41 m; the middle one cuts the street | #644, #646, #676, #677 |
| Silvia south | 36 m | #644 |
| Isabel | 40 m | #653 |
| West Eva footpath | 35 m | #676 |
| Dalí shared footpath, both ends | 17 and 16 m | #680 |
| Eva, west end | 4 m | #676 |
| Paseo east, past the Picasso mouth | 179 m | #632 |
| Paseo west, last step | 2 m | #632 |

**Places not reached:** the main pool and toddler pool (surrounds 9 and 12 m away), Bistro Enrique's (27 m) and 90 Miles (17 m), all with #569, and six mapped garden-gate pins with #642 and #643. The pins mark gates that may be private, so not reaching them is not a fault.

**The two known breaks, reproduced on current main**

| | The visitor stops at | Short by | Owner |
|---|---|---:|---|
| Silvia to Patricia | (−111.08, 128.98), Elena build | 0.90 m | #644 |
| Lower Guillermo | (−17.92, 129.73), Jorge build | 7 m of an 11 m probe | #645 |

IMG_2599 and IMG_2600 show the Guillermo tiles running on round the bend, so the lane continues there. IMG_2664 is the source for the Silvia join.

## Ground nobody can reach

| Where | Size | What it is |
|---|---:|---|
| Lawn north of Jorge, (−103.9, 169.1), coast build | 74 m² | An island 0.3 m from connected ground. No join leads in. #572 owns the lawn handover. |
| Inside the lower Guillermo gate, (−6.5, 131.9) | 5 m² | Camera P2E stands here. The gate is closed on purpose. Keep it shut. |
| Past the lawn join, (−97.7, 170.9) | 35 m² | Not a fault. The next build takes over first. |

104 more specks are under 0.1 m² each.

## Ground the walk should not lean on

**Drawn walls a visitor can walk through.** There are 45 such places, 44 of them in the Picasso and paseo part of the Elena build. No street, join or reached place depends on one. Only 26 m² does.

| Keyboard walk through the long car park wall | |
|---|---|
| ![Facing the wall](captures/picasso-car-park-wall-entry.jpg) | ![On the other side](captures/picasso-car-park-wall-exit.jpg) |

- At (−36.7, 27.5) the visitor passes through the long white wall and falls 1.16 m to a strip of pavement. IMG_3123 and IMG_3124 show a solid wall and parapet. #666 already asks for a solid wall here and should take this.
- The same happens at gate piers, plant-room walls and doorways. [Eye-level views](captures/walls.jpg) of four places show real walls and piers. The rest are listed in the report and were not opened one by one.

**Steep steps.** The game has no limit on step height. Four places use one over 25 cm.

| Where | Height | Matters because | Owner |
|---|---:|---|---|
| Ramp foot, south pool arch (−123.1, 217.5) | 0.27 m | It is the only way to 197 m² at the coastal end of the Dalí car park | #674, PR #725 |
| Picasso wall (−36.7, 27.5) | 1.16 m | See above | #666 |
| Elena build (−155.5, 58.8) | 0.33 m | Nothing depends on it | **None found** |
| Elena build, by the Eva gateway (−136.6, 100.9) | 0.33 m | Nothing depends on it | **None found** |

**Jumps at joins.** The two builds disagree about the ground height at the Picasso (0.65 m), promenade (0.65 m) and lawn (0.47 m) joins. #631 owns the promenade and #572 the handovers.

**Unconfirmed access.** The North Pool gateway patio is part of the connected ground, although nobody has confirmed the public may use it. #627 owns that question. #784 (David's marked-up walkable boundary) could settle access for the whole map.

## Walked with the visitor's own controls

[replay.cjs](replay.cjs) walks five places with real keys, then with the on-screen stick. Rows: [keyboard](keyboard.json) · [touch](touch.json).

| Place | Predicted | Keyboard | Touch |
|---|---|---|---|
| Silvia to Patricia | stops | stopped, walked back | same |
| Lower Guillermo | stops | stopped, walked back | same |
| Lawn island | cannot be left | stopped, walked back | same |
| Picasso car park wall | passes through | passed through, walked back | same |
| South pool ramp foot | arrives over 0.27 m | arrived, walked back | same |

| Silvia | Guillermo | Lawn island |
|---|---|---|
| ![Silvia stop](captures/silvia-patricia-exit.jpg) | ![Guillermo stop](captures/guillermo-lower-exit.jpg) | ![Lawn island edge](captures/silvia-lawn-island-exit.jpg) |

## What this cannot say

- Mapped streets are good to 1 to 2 m. A gap or a connection within that margin is not measured.
- Eleven tunnels in the path network have no placed ends, so they were not tested: TUN-001 to TUN-008, Silvia, Jorge and the Miguel source.
- The wall check slices at one height and skips see-through materials and repeated copies such as rails, so it can miss walls.
- It ran in the performance setting at midday. Collision comes from the same code at every setting and light, but only this one was measured.
- Base has no walkable ground of its own here. It supplies the mapped streets and places the survey is judged against.
- Earlier [report.json](../../coverage/walk/report.json) says the Dalí gate can be crossed. That was true before #717. The gap register pins that file, so it is left as recorded.
