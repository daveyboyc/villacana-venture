# Asset library: 3D models

Every 3D model the game loads lives in this folder, one `.glb` per asset. Each one is built
headless in Blender (`pip install bpy==5.2.3`) by the script named below. Do not edit the
`.glb` files by hand: change the script and rebuild. Every build is seeded, so a rebuild gives
byte-identical files. The models are original procedural models, not scans or downloads.

Conventions: metres, standing on the origin, y up in the glTF file. Plants and trees are sized to
the card they replace (`SPRITE_SIZE` in `src/sprites.ts`). Small screens keep the flat cards.

Before modelling something new, look here first, then read `docs/REUSABLE_ASSETS_PRD.md`.

## Plants (`plants/`)

The map kind is the `kind` used in `data/objects.json` and `data/kinds.json`. `src/sprites.ts` (`MODELS`) maps each kind to its model.

| Model | Map kind | What it is | Built by | Photos |
| --- | --- | --- | --- | --- |
| `strelitzia.glb` | `bird_of_paradise` | Giant white bird of paradise (Strelitzia nicolai) clump | `scripts/build_plants.py` | IMG_2204, IMG_2206, IMG_3083 |
| `palm.glb` | `palm` | Canary date palm | `scripts/build_plants.py` | north pool |
| `yucca.glb` | `yucca` | Many-headed yucca | `scripts/build_plants.py` | IMG_2205 |
| `hedge.glb`, `hibiscus-hedge.glb` | `hedge`, `hibiscus_hedge` | Clipped hedge piece, plain and with red flowers | `scripts/build_plants.py` | IMG_2204-2206 |
| `banana.glb` | `banana` | Banana plant (Musa) with its hanging bunch and purple bud. Leaf and bunch colour are cut from IMG_3092. | `scripts/build_banana.py` | IMG_3092, IMG_3090 (review: `docs/reviews/banana-asset/`) |
| `banana-bunch.glb` | (none yet) | The photographed banana bunch on its own: stalk, two clusters of hands, rachis, bud and lifted bract. Origin at the top of the stalk. | `scripts/build_banana.py` | IMG_3092 |
| `fan-palm-clump.glb` | `fan_palm` | Mediterranean fan palm (Chamaerops humilis), multi-trunked clump | `scripts/build_garden_plants.py` | IMG_3087, IMG_3088 |
| `cycad.glb` | `cycad` | Sago cycad (Cycas revoluta) | `scripts/build_garden_plants.py` | IMG_3086 |
| `bougainvillea.glb`, `bougainvillea-arch.glb` | `bougainvillea` | Climbing bougainvillea shrub and sweeping arch garland (magenta bracts sampled from photos; mobile uses `villacana-vegetation.png` card) | `scripts/build_resort_assets.py` | IMG_2462, IMG_2640, IMG_2196, IMG_2205 |

## Props, furniture & lamps (`props/`)

Built deterministically by `scripts/build_resort_assets.py` (pure Python glTF 2.0 `.glb` exporter, no external dependencies; CC0-1.0 project originals). Small screens keep lightweight stand-in primitives.

| Model | Map kind / hook | What it is | Built by | Photos |
| --- | --- | --- | --- | --- |
| `parasol.glb`, `parasol-thatch.glb`, `parasol-furled.glb` | `parasol` (`src/slice.ts`) | Ribbed octagonal market parasol with stone base, beach thatched palm parasol with topknot, and wrapped folded patio parasol | `scripts/build_resort_assets.py` | IMG_2205, IMG_2206, IMG_2207, IMG_2608, IMG_2225, IMG_2617 |
| `sun-lounger.glb`, `sun-lounger-timber.glb` | `blue_sun_lounger`, `sun_lounger` (`src/slice.ts`) | White resin contoured sling lounger (cobalt blue or taupe mesh) and dark-timber beach sunbed with sand cushion | `scripts/build_resort_assets.py` | IMG_2614, IMG_2617, IMG_2205, IMG_2225 |
| `terracotta-pot.glb`, `terracotta-pot-banded.glb`, `terracotta-pot-empty.glb` | `plant_pot` (`src/slice.ts`) | Rolled-rim terracotta pot with saucer and Schefflera, relief-banded planter with Strelitzia, and soil-only pot | `scripts/build_resort_assets.py` | IMG_2507, IMG_2667, IMG_2614, IMG_2608 |
| `paseo-solar-lamp.glb`, `dali-cctv-lamp.glb` | `paseo-details.ts` (`lamp`) | Tapered white paseo mast with bolted gusset base & cantilevered solar LED head; Dalí dark-green twin-CCTV pole | `scripts/build_resort_assets.py` | IMG_2480, IMG_2604, IMG_2628, IMG_2554 |

## Vehicles (`cars/`)

Built deterministically by `scripts/build_resort_assets.py` (`+x` forward, standing on `y = 0`, `car-paint` material dynamically tinted per bay in `src/car-park-cars.ts`; small screens keep the extruded procedural car fallback).

| Model | Hook | What it is | Built by | Photos |
| --- | --- | --- | --- | --- |
| `compact-hatchback.glb`, `sedan.glb`, `compact-suv.glb` | `carParkCar` (`src/car-park-cars.ts`) | Sculpted low-poly European hatchback, saloon and compact SUV with flared arches, 5-spoke alloys, recessed glass, lights and Spanish plates | `scripts/build_resort_assets.py` | IMG_2524, IMG_2525, IMG_2526, IMG_2554, IMG_3082, IMG_3086 |

## Trees (`trees/`)

Built by `scripts/build_trees.py`. The `-far` versions are lighter, for trees well beyond the resort.

| Model | Map kind |
| --- | --- |
| `broadleaf.glb`, `broadleaf-far.glb` | `tree` (also used for the Dalí loquat) |
| `spreading-tree.glb` | `feathery_tree` (jacaranda and similar) |
| `pollarded-tree.glb` | `pollarded_tree` |
| `gnarled-pollard.glb` | `gnarled_pollard` (built by `scripts/build_north_pool_kit.py`, IMG_2204, IMG_2205) |
| `umbrella-pine.glb`, `umbrella-pine-far.glb` | `umbrella_pine` |
| `norfolk-pine.glb`, `norfolk-pine-far.glb` | `norfolk_pine` |
| `eucalyptus.glb`, `eucalyptus-far.glb` | `eucalyptus` |
| `palm-far.glb` | distant `palm` |

## Facade kit (top level)

Built by `scripts/build_kit.py`; placed through `data/facade_kit.json` (`src/facade-kit.ts`).

`shutter-door.glb`, `shutter-window.glb`, `arched-window.glb`, `iron-balcony.glb`, `wood-balcony.glb`

## Pool and lawn fittings

- `pool/` (`ladder`, `step-rail`, `life-ring`): built by `scripts/build_pool_kit.py`, placed by `src/pool-kit.ts`.
- `pool/` (`shower-post`, `pump-box`, `roof-water-tanks`): built by `scripts/build_north_pool_kit.py`, placed by `src/pool-kit.ts`, `src/slice.ts` and `src/north-pool-frontages.ts` (IMG_2204, IMG_2205, IMG_2206).
- `lawn/` (`bollard`, `bin`, `cover`): built by `scripts/build_lawn_kit.py`, placed by `src/main-pool-lawn.ts` and `src/north-pool-frontages.ts`.

## Built in code (no `.glb`)

Some reusable assets are generated in TypeScript at load time instead of in Blender. Reuse these before writing a new one.

| Asset | Function | Options | Used by | Photos |
| --- | --- | --- | --- | --- |
| Candelabra Euphorbia (winged stems, scalloped edges, woody gnarled trunks) | `candelabraCactus` in `src/candelabra-cactus.ts` | `height`, `spread`, `seed`, `trunks`, `trunkRadius`, `stemScale` | Calle Jorge, Calle Miguel de Cervantes east | IMG_2183, IMG_2233, IMG_2442 |

## Restaurant review props (`restaurant/`)

Not loaded by the game. Shared stand-ins for the restaurant anchor contract (`data/restaurant_anchor_contract.json`, version 0.2.0). Built by `scripts/build_restaurant_props.py` with the same glTF writer as the north-pool kit: metres, y up, origin on the floor, local +z forward. No photograph is baked in. Venue bars, the piano and the pendants are not in this set; they wait until the layout is approved. Sizes are checked by `scripts/test_restaurant_assets.py`.

| File | What it is |
| --- | --- |
| `dining-table.glb` | 0.80 × 0.75 × 0.80 m timber table, the table-anchor socket |
| `dining-chair.glb` | Companion chair. No anchor fixes this size |
| `bar-stool.glb` | 0.40 m wide, seat top at 0.75 m |
| `rail-segment.glb` | One metre of rail, 1.05 m high |
| `window-bay.glb`, `door-bay.glb` | Reusable frames. The door outer size is 1.40 × 2.20 m |
| `planter.glb` | Shared planter, not placed |
| `terracotta-tile.glb`, `wall-plaster.glb`, `ceiling-dark.glb`, `ceiling-cream.glb` | Material swatches, not photos of either floor |

## Adding a plant

1. Write a builder function (reuse `Plant` from `scripts/build_plants.py`, as `build_garden_plants.py` does) and build it.
2. Add the kind to `SpriteKind`, `SPRITE_SIZE`, `PAINTERS` (the small-screen card) and `MODELS` in `src/sprites.ts`, and to `data/kinds.json`.
3. Place it in `data/objects.json` with its photo evidence. Mark a photographed tree whose canopy overhangs a route with `canopyOverhangs`.
4. Rebuild with `python3 scripts/build_skeleton.py`, then check it in Inspect with **Show details**.
5. Add a row to this table.

Other material lives elsewhere: surface textures in `public/textures/` (credits in `CREDITS.md`), the painted plant atlas and sky in `public/art/`.
