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

## Unresolved

The terrace depth and parapet remain estimates. Keep the deck-from-sand and approach-wall requests open. The inherited lounge positions retain the existing setback discrepancy in check_barraka_frontage.py (3.30 m against an expected 1.90–2.50 m). The public path clearance guard still applies. See the [earlier audit](../../coverage/areas/barraka-beach/README.md).

Five Barraka tree anchors hit submerged sand below the −3.60 m water plane. Keep them out until the distant coast and aerial placements agree. No new land is inferred.

| Base anchor | East, south (m) | Sand Y (m) |
| --- | --- | --- |
| anchor:5185f3a51c338e0a55dc3caa | −291.8, 313.1 | −3.82 |
| anchor:3b9059c66575df955cee3d6d | −292.8, 321.1 | −4.14 |
| anchor:fc097fd2720c586f78e344a4 | −284.8, 320.1 | −3.99 |
| anchor:4314ae178101bd699faf502b | −296.8, 328.1 | −4.45 |
| anchor:b55277bc02cdad113ab458c0 | −278.8, 317.1 | −3.79 |

## Repeat

Run Vite on port 4858 and `node scripts/coverage/coast.cjs` with the repository browser setup. This checks desktop and touch-sized builds, mount, repeat mount, removal, re-entry, opening counts, rail support, collision, planted positions and full-width board clearance. Run `npm run test:afterlight` for the actual player and `python3 scripts/check_walkable_boundary.py` for the boundary.

Compare the same camera and time with `&inheritance=off`. Individual switches are `disableFamily=barraka-terrace`, `barraka-lounge`, `seaward-lane-trees` and `coast-backdrop`. The existing shell and P2 crossing stay visible. Independent review and live replay remain pending.
