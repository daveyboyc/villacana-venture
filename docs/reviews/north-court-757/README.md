# North courtyard houses · #757

Builder evidence, stacked on #789. Not an independent review, a placement approval or an area sign-off.

## Scope

Registry parcels 6466326 to 6466350 hold most of the #757 gap parts in the [gap table](https://github.com/daveyboyc/villacana-venture/blob/main/docs/coverage/geometry/gaps.csv). X3 authors 24 of the block's 44 parts. This adds the other 20: 11 house shells and 9 zero-storey patio floors, listed by ID in [northCourt.ts](../../../src/pilot/coverage/northCourt.ts). X3's meshes are untouched.

| View | Family off | Midday | Golden |
| --- | --- | --- | --- |
| Two-storey fronts | ![](off/NCNORTH-midday.jpg) | ![](on/NCNORTH-midday.jpg) | ![](on/NCNORTH-golden.jpg) |
| Patio fronts | ![](off/NCEAST-midday.jpg) | ![](on/NCEAST-midday.jpg) | ![](on/NCEAST-golden.jpg) |
| Approach, on walkable ground | ![](off/NCAPPROACH-midday.jpg) | ![](on/NCAPPROACH-midday.jpg) | ![](on/NCAPPROACH-golden.jpg) |

[Rear](on/NCREAR-midday.jpg) · [West house beside X3's row](on/NCWEST-midday.jpg) · [Touch](touch/NCEAST-midday.jpg) · [Measurements on](on/report.json), [off](off/report.json), [touch](touch/report.json)

## How it is built

- `north-court-houses` runs Base's `addBuildings`, facade kit and porches on the 20 parts. Roofs and floors keep Base's levels. Walls run down to 0.35 m below the lowest ground at their foot.
- `north-court-ground` is new Afterlight ground, inferred from the survey. X3's terrain stops at z = -86 and there was nothing under the block. It meets X3 within 4 mm and banks down outside the block. It is not walkable.
- **Differs from Base:** the facade kit reads a zero-storey patio as the next house and leaves the wall behind it blank. Here the patio fronts get openings, as Base's flat shutters give them. Base itself is unchanged.
- Roll back with `&disableFamily=north-court-houses&disableFamily=north-court-ground`.

## Limits

- No photograph in the catalogue shows this block. Footprints are registry. Every opening, balcony and porch is Base's generated one, so inferred.
- Below the Calle Elena standard: bare ground, plain flat roofs, no planting or street fittings. On sloping ground some ground-floor doors sit slightly below or above the ground, as in Base.
- Base's two bougainvillea climbers here are left for #762. Lawn and paving belong to #759.
- Ground in golden light is very dark, on X3's existing terrain too. X3's neighbouring courtyard walls have no openings. Neither is changed here.
- The nearest view from walkable ground is about 75 m away. No access is added or implied.

## Reproduce

```sh
npm run dev -- --host 127.0.0.1 --port 4856 --strictPort
ANGLE=swiftshader node scripts/coverage/northCourt.cjs layout-checks.local/on   # add --off or --touch
```
