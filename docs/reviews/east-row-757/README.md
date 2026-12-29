# East row houses · #757

Builder evidence. #789, which this builds on, is now on main. Not an independent review, a placement approval or an area sign-off.

## Scope

Registry parcels 6465512 to 6465514 are the largest #757 cluster in the [gap table](https://github.com/daveyboyc/villacana-venture/blob/main/docs/coverage/geometry/gaps.csv) after the north courtyard, which #790 owns. IDs are listed in [houseBlocks.ts](../../../src/pilot/coverage/houseBlocks.ts).

- **Seven new house shells:** both parts of 6465512, 6465513 and 6465514, and 6465511 part 2. X3 skips parts starting east of x = 44, so that last one was missing too. The gap table does not flag it.
- **Openings only on five parts X3 already draws:** 6465509, 6465510 and 6465511 part 1. X3 leaves walls east of x = 34 blank.
- **Ground:** X3's terrain stops at x = 36, so its own neighbouring houses stood over a void.

| View | Family off | Midday | Golden |
| --- | --- | --- | --- |
| South fronts | ![](off/ERSOUTH-midday.jpg) | ![](on/ERSOUTH-midday.jpg) | ![](on/ERSOUTH-golden.jpg) |
| Gap between the rows | ![](off/ERGAP-midday.jpg) | ![](on/ERGAP-midday.jpg) | ![](on/ERGAP-golden.jpg) |
| Along the row | ![](off/EREAST-midday.jpg) | ![](on/EREAST-midday.jpg) | ![](on/EREAST-golden.jpg) |

[North fronts](on/ERNORTH-midday.jpg) · [Beside X3's houses](on/ERWEST-midday.jpg) · [Touch](touch/ERSOUTH-midday.jpg) · Measurements [on](on/report.json), [off](off/report.json), [touch](touch/report.json)

## How it is built

- `houseBlock.ts` is a general builder that follows #790's method: Base's `addBuildings`, facade kit and porches, at Base's levels. A further block needs an ID list, a ground rectangle and one line in `world.ts`. #790 can move to it later.
- **Stray path:** the shared ground shader paints the eastern Eva path as an endless ray (`surfaces.ts`, `dot(east,axis)>-0.5`). It crossed the new ground. The new ground uses a copy of the material with that test off. The shared shader is unchanged, so the ray still crosses X3's own terrain.
- Roll back with `&disableFamily=east-row-houses&disableFamily=east-row-ground`.

## Checks at `05f24a31`

- Structure: wall feet at least 0.35 m into the ground, ground seam within 4 mm, each shell drawn once, no new walkable ground, one copy after unload and reload, no WebGL errors on desktop or emulated touch.
- Typecheck, production bundle, 8 loader tests, Elena walk, placement change gate and source geometry (6 known failures) passed locally.
- Protected views: 13 cameras in both lights. Eye height and walkability match #750, and so do all 18 authored meshes. Eight of the 13 were also shot twice on #789's head: the branch differs from it by no more than about the variation between those two runs. The images differ from #750's stored JPEGs, which came from another renderer. This is not the full #750 set.

## Limits

- No photograph in the catalogue shows these houses. Footprints are registry. Every opening and porch is Base's generated one, so inferred.
- Below the Calle Elena standard: bare ground, plain flat roofs, no planting or street fittings.
- All five review cameras are off the walkable route. Visibility from the public route was not checked.
- The void continues south of z = 2 and east of x = 36, under X3's 6465548 to 6465550. Not changed here.
