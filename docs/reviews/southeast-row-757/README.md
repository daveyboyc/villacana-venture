# South-east rows behind the hotel · #757

From the beach at B3B, turn north-northeast to see the row beyond Barraka.
[Unfinished PR view](https://daveyboyc.github.io/villacana-venture/pr-797/afterlight?cam=B3B&pose=45,117.25,20,0&hud=0&q=performance&t=midday)
· [Patio fronts, off route](https://daveyboyc.github.io/villacana-venture/pr-797/afterlight?cam=SESOUTH&hud=0&q=performance&t=midday)

| Eye position | New families disabled | Enabled |
| --- | --- | --- |
| Beach, 45 / 117.25, bearing 20° | ![Beach before](beach-before.jpg) | ![Beach after](beach-after.jpg) |
| X3 join, SEWEST | ![Blank wall and terrain edge](join-before.jpg) | ![Shutters and patios](join-after.jpg) |

[South fronts](patios.jpg) · [Golden return](return.jpg) · [Emulated touch](portrait.jpg)

## Selection and access

The [area audit](../../coverage/geometry/progress.md) and [gap list](../../coverage/geometry/gaps.csv) flag seven masses and four openings here. After #790 and #792 this was the largest remaining cluster of missing registry shells. The other flagged mass, the hotel tower, already has a custom X3 replacement. X3H, X3J and P2F sightlines towards these rows hit intervening buildings. The beach has a clear view towards the eastern houses, so the same block mounts in P2.

[The selection](../../../src/pilot/coverage/houseBlocks.ts) covers both parts of 6465541–6465550. X3 omits eight standing parts including 6465547 part 2, which the mass scan missed. Three neighbours retain their X3 shells and gain openings. P2 needs all eleven. Both scenes reuse Base’s nine tiled patio floors. The skeleton has no garden wall or gate in these rows. Solid rings follow only the standing parts. No path, gate state, ground permission or boundary changes. The SE cameras are for inspection only.

[IMG_3052](../../../public/photos-ref/IMG_3052.jpg) shows neighbouring houses beyond a fence and [IMG_2628](../../../public/photos-ref/IMG_2628.jpg) looks along the paseo. Neither fixes a particular opening here. Footprints come from the registry, levels from Base and openings and porches are inferred. The plain ground, roofs and planting remain below the Elena finish. No placement or access approval.

## Builder checks

- The first beach probe found a wall foot 2.00 m above the distant backing. Continuing the coastal lawn from its last row brought the shallowest wall foot 0.424 m below ground. X3 has 0.350 m minimum cover and a maximum sampled terrain seam of 0.003 m.
- The probe checks solid centres, clear patio centres, X3 neighbour ownership, openings, unload and remount, the Guillermo gate and public beach and paseo samples. The two beach frames cost 20 extra calls and 21,352 extra triangles each on desktop Performance.
- With Vite on 4858, set PILOT_BASE=http://127.0.0.1:4858 and PLAYWRIGHT_CHROMIUM_EXECUTABLE to Chromium. Run the following from the repo root.

```sh
node scripts/coverage/eastRow.cjs layout-checks.local/on --southeast
node scripts/coverage/eastRow.cjs layout-checks.local/off --southeast --off
node scripts/coverage/eastRow.cjs layout-checks.local/beach --coast
node scripts/coverage/eastRow.cjs layout-checks.local/beach-off --coast --off
node scripts/coverage/eastRow.cjs layout-checks.local/touch --southeast --touch --views=SESOUTH
```

Rollback query for either scene: `&disableFamily=southeast-row-ground&disableFamily=southeast-row-houses`.
