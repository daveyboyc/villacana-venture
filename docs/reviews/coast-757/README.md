# Barraka, paseo and seaward lanes · #757 / #758

[Draft #798](https://github.com/daveyboyc/villacana-venture/pull/798) covers exactly the 19 candidates in these three **area** rows of the [gap list](../../coverage/geometry/gaps.csv). The 53 flagged parts are inspection leads. A successful walk cannot establish placement or visual parity.

## Eye-level review

| Camera | Inherited and retained | Compare |
| --- | --- | --- |
| B3B, B3C | Timber deck, fascia, four white rail runs, terrace dining. B3 retains the boardwalk, sign planter and boat. | [IMG_2606](../../../public/photos-ref/IMG_2606.jpg), [IMG_2346](../../../public/photos-ref/IMG_2346.jpg) |
| B3, B3A | One 6364501UF1366S_part8 shell, lower room and floor. Keep the authored triplets of three windows, door and two slots. | [IMG_2618](../../../public/photos-ref/IMG_2618.jpg) |
| B3D | Dining under the awnings, seven rope posts, six spans, two sofas, four pods, menu, easel, parasol and three planted pots. P2 still owns the crossing. | [IMG_2604](../../../public/photos-ref/IMG_2604.jpg), [IMG_2609](../../../public/photos-ref/IMG_2609.jpg), [IMG_2631](../../../public/photos-ref/IMG_2631.jpg) |
| E2C, J2, P2F, P2A | Four seaward ground-cover anchors in both lane worlds, four paseo and four Barraka backdrop anchors on dry ground. | [Base scatter](../../../src/slice-ground.ts), [aerial trees](../../../data/backdrop.json) |

The deck follows all five mapped corners. The estimated aisle edge cut into the boards. The adapter trims it back by 0.22–0.33 m to clear the 1.65 m boardwalk, 15 cm guard and half the rail width. The return from sand cannot enter the dining floor. The route, gates, shoreline, registry and Base data stay unchanged. Initially a post missed the deck by 47 mm. Sampling the triangulated deck reduced the maximum observed difference to 2.2 mm over 42 posts.

## Review correction · 29 December

[Review of 59a9ffb0](https://github.com/daveyboyc/villacana-venture/pull/798#issuecomment-8203049510) found two public sightlines with intersecting furniture and plants. From (17.9, 110.7), look toward (19.5, 112.5). The adapter omits the chair in the first pot and moves its table about 0.37 m east, leaving 6 cm between their bounds. The 13 tables, 25 chairs and three pots keep clear of the lounge and verge.

From (10.5, 119.9), look toward the sofas. While the lounge is mounted, its footprints hide the shrub at (16.26, 124.24) and the agaves at (13.83, 121.32), (17.81, 117.21) and (19.61, 112.18). Leaving restores all four. Base and the other verge plants stay unchanged.

## Unresolved

The terrace depth and parapet remain estimates. Keep the deck-from-sand and approach-wall requests open. The inherited lounge positions retain the existing setback discrepancy in check_barraka_frontage.py (3.30 m against an expected 1.90–2.50 m). The public path clearance guard still applies. See the [earlier audit](../../coverage/areas/barraka-beach/README.md).

## Barraka tree decisions · 29 December

Dropped all five from Afterlight’s selection. The [Base generator](../../../scripts/build_backdrop.py) classifies dark green pixels as canopy and assigns species from a mix. All five have source `aerial`. The [Esri World Imagery aerial](../../../public/map/ground.jpg) at [map scale](../../../public/map/ground.json) shows water at these points and no corresponding canopy on the neighbouring beach. The Barraka frontage photos do not locate trees on this distant stretch. Moving them inland would invent positions. The Base data and shoreline are unchanged.

Pixels below are rounded from the Base tree feet in the 1792 × 1792 image, measured from the top left. The distance is the horizontal distance to the nearest edge of exposed sand, measured by clipping the loaded P2 triangles at sea Y −3.60 m. Two points even project to the same edge location. None of those edges has evidence of a tree.

| Base anchor dropped | East, south (m) | Aerial pixel | Sand Y (m) | Nearest dry edge (m) |
| --- | --- | --- | --- | --- |
| anchor:5185f3a51c338e0a55dc3caa | −291.8, 313.1 | 169, 1713 | −3.82 | 1.20 |
| anchor:3b9059c66575df955cee3d6d | −292.8, 321.1 | 164, 1747 | −4.14 | 7.79 |
| anchor:fc097fd2720c586f78e344a4 | −284.8, 320.1 | 198, 1742 | −3.99 | 4.32 |
| anchor:4314ae178101bd699faf502b | −296.8, 328.1 | 148, 1776 | −4.45 | 15.82 |
| anchor:b55277bc02cdad113ab458c0 | −278.8, 317.1 | 223, 1730 | −3.79 | 0.90 |

## Collision on the opened verge

The #791 ground made 40 centres walkable around the original terrace solid.
Each dining or lounge piece now contributes a footprint at its final position
before batching. Its radius comes from the same Base placement guard, with
14 cm of the 15 cm margin for player clearance. Rotated bounding boxes had
clipped the paseo. The actual walk must reject all 52 centres when mounted
and accept all 52 when the loader releases the deck and furniture together.
The test samples 21 tracks across both the boardwalk and the nearby paseo.

## Repeat

Run Vite on port 4858 and `node scripts/coverage/coast.cjs` with the repository browser setup. This checks desktop and touch-sized builds, mount, repeat mount, removal, re-entry, opening counts, rail support, collision, dining and lounge bounds against each other and the visible verge, plant restoration, planted positions, tree feet above sea level and full-width board clearance. Run `npm run test:afterlight` for the actual player and `python3 scripts/check_walkable_boundary.py` for the boundary.

Compare the same camera and time with `&inheritance=off`. Individual switches are `disableFamily=barraka-terrace`, `barraka-lounge`, `seaward-lane-trees` and `coast-backdrop`. The existing shell and P2 crossing stay visible. Independent review and live replay remain pending.
