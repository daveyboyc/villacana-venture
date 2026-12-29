# Picasso inherited from Base · #757 / #758

Builder evidence. Not an independent review, a placement approval or an area sign-off.

## Scope

The 64 `picasso` rows in the [gap table](../../coverage/geometry/gaps.csv) hold no building mass, wall or gate: X3 already draws those. This adds what Base has beyond them.

| Family | Added | Confidence |
| --- | --- | --- |
| `picasso-patios` | Beds, terracotta aprons and walks, tiled bench backs, hedges, lanterns, tables, pots, shrubs, trees and climbers behind the walls of 16 front patios on Calle de Picasso | inferred, style from IMG_3196 |
| `picasso-signs` | STOP, beach, no-entry and dead-end signs and the community board at the north entrance | estimated, Street View 03, 04, 07 and 08 |
| `picasso-trees` | 70 broadleaf trees and an umbrella pine in the garden east of Calle Pintor Picasso | inferred, aerial cover |

| View | Family off | Midday | Golden |
| --- | --- | --- | --- |
| North patios | ![](off/NORTH-midday.jpg) | ![](on/NORTH-midday.jpg) | ![](golden/NORTH-golden.jpg) |
| South patios | ![](off/SOUTH-midday.jpg) | ![](on/SOUTH-midday.jpg) | ![](golden/SOUTH-golden.jpg) |
| Along the path | ![](off/ALONG-midday.jpg) | ![](on/ALONG-midday.jpg) | ![](golden/ALONG-golden.jpg) |
| Entrance | ![](off/STOP-midday.jpg) | ![](on/STOP-midday.jpg) | ![](golden/STOP-golden.jpg) |
| Garden | ![](off/GARDEN-midday.jpg) | ![](on/GARDEN-midday.jpg) | |

[Middle patio](on/MIDDLE-midday.jpg) · [Over a hedge](on/BENCH-midday.jpg) · [Path from the south](on/BACK-midday.jpg) · [Entrance island](on/SIGNS-midday.jpg) · [Touch](touch/SOUTH-midday.jpg) · [Structure check](structure.json)

All nine cameras stand on walkable ground.

## Differences from Base

- Beds follow the slope of X3's path and walls. Base sets each patio flat.
- Hedges are the same runs in metre-long pieces. Base's single long piece leaves the middle bare.
- Nine climbers moved along their wall and were shortened, because at Base's position they hid a window X3 draws. The spans are in `CLEAR` in `picassoPatios.ts`.
- Lanterns stand on the piers X3 draws.
- Trees Base has within 1.5 m of the cypress hedge or 2.5 m of a tree X3 draws are left out.

## Access

- Base's patio wall and bench footprints and every shut gate leaf now block. So do the sign posts.
- One visible change: at the Cervantes crossing a visitor could step through the low verge wall of `picasso-patio-s1` (within about 0.8 m of its north end). That wall now blocks. The crossing beside it stays open.
- No point on the authored Calle de Picasso path is blocked (3,190 samples).

## Not inherited, and why

- **Corner patio `n0a`:** X3 has its own hedge, door and gate there, photographed in IMG_3131 (X3C).
- **Cars, accessible-bay sign and bollard:** X3 has its own set, with matching collision, at other positions.
- **Eucalyptuses and umbrella pine by the road:** X3 draws broadleaf and plane trees at or beside those points.
- **One palm (-115.7, -45.1) and one tree (-102.6, -16.6):** scattered by Base inside patios `n1` and `m1`, which have their own planting.

## Limits

- No photo shows most of these patios. Layout and furniture are Base's inference.
- IMG_3196 shows the hedges above low white walls and the tiled bench open to the path. X3's wall runs in front of the bench, so only its back shows. Opening it means editing X3's authored wall, which this does not do.
- X3's own low tiled bench stays inside each patio, mostly hidden by the hedge.
- Draw calls rise by up to 222 and triangles by up to 26% across the paired views (reports in `off/` and `on/`). Patio fittings drop out beyond 60 m. No handset was measured.
- Not run: the full #750 protected set and the Base Layout browser test. X3's meshes and Base's files are unchanged.

Roll back with `&disableFamily=picasso-patios&disableFamily=picasso-signs&disableFamily=picasso-trees`.
