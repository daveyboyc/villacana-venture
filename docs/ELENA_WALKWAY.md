# Calle Elena covered walkway

Task `elena-tunnel-structure-correction` (25 Dec 2026), after `elena-walkway-details` (4 Nov 2026). Data
`data/elena_walkway.json`, module `src/elena-walkway.ts` with its pictures in `src/elena-walkway-canvas.ts`, check
`scripts/check_elena_walkway.py`. The item-by-item inventory and the before and after images are in
`docs/reviews/elena-walkway-standard/`; `docs/reviews/elena-walkway-details/` holds the November renders.

## Two sets of numbers in the data file

- `measured` is what the photos show, measured together. The 3D model, the map and the check read it.
- `level`, `arches`, `pebbleMat`, `doors`, `signs`, `hatch`, `lantern` and `kerb` are November's single-photo
  estimates. The original Afterlight (`src/pilot/`) still reads them, so they are unchanged. The model takes only the
  0.40 m rise from them. Move Afterlight to `measured` when that area is finished there, then delete the old fields.

## How it was measured

Twelve photos (IMG_2203, 2255, 2459, 2518, 2519, 2520, 2537, 2538, 2689, 2690, and 2806 and 2974 from the street) were
solved together from 262 shared points: 4.6 px rms at 1200 x 1600, and 1 to 3 cm between neighbouring features. The cameras,
with held-out points, are in `data/photo_poses.json`. The solution has no scale of its own.
The one used gives doors 2.06 m high, 0.198 m tiles and a 9.17 m walkway against the registry's 9.05 m. It could be
about 4 % out. The registry strip itself is 1 to 1.5 m uncertain. This is not a placement approval.

## What is built

Everything is structure, shown in Layout, unless marked "Details".

"Measured" below means shape and size relative to the walkway itself, not position on the map.

| Part | Status (relative to the walkway) |
| --- | --- |
| Plaster walls 2.80 m apart inside the 3.2 to 3.4 m registry strip | measured |
| Three steps, side ledges, red studded ramp | measured; rise kept at 0.40 m (photos 0.43 m) |
| Offset tile floor with round crests and a panel of mixed motifs, plain border rows | measured pattern, motifs redrawn |
| Pebble mat with ring and six-petal flower | measured |
| Raised tiled door recess with white face, both sides | measured |
| Two double doors | measured |
| South-west and north-west entrance bays with arched single doors; number 22 on the north-west | measured |
| South-east and north-east entrance bays | bay measured, door inferred |
| Two shuttered windows with red sills | measured |
| Arches on piers with plinth and impost, and the stepped street face of the east arch | measured |
| Street sign, blank house-name tiles, hatches, floor covers | measured |
| Lantern, door mats, switches, vents, warning triangle, pot foliage (Details) | measured; mat patterns simplified |
| White kerbs with returned ends, soil beyond the west arch, and hedges (Details) | estimated; the 1.2 m gap between the north beds could be 0.8 to 1.8 m |
| Slim dracaena in the south bed (Details; `ownModel` in `data/objects.json`) | estimated; so are the two pots under the west arch |

The neighbouring houses `part3` and `part4` have holes drawn in their walkway walls for the bays and windows
(`openElenaWalkwayWalls`). Their footprints, roofs and collision do not change. Nothing in the walkway is solid.

## Not settled

- **Ceiling.** The photos measure 2.50 m above the floor. The storey above leaves 2.27 m, so the arch crowns, bay
  arches, vents and lantern sit up to 0.2 m low. Fixing it means raising the underside of the upper floor.
- **36 / 34 gates.** They measure 15.4 to 16.8 m from the lane portal, against 13 m in `data/elena_gated_entry.json`.
- **East bay doors.** No photo looks in. Requested as `elena-walkway-east-bays`.
- IMG_2541 to 2547 show the separate Cervantes to Eva walk-through, and IMG_3163 a passage by the north pool.
