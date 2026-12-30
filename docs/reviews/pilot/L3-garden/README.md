# South Pool garden and approach

Draft [#805](https://github.com/daveyboyc/villacana-venture/pull/805) follows the [three-row inventory](../L3/FRONTS.md), [approach audit](../../../coverage/areas/south-pool/README.md) and [ramp repair](../../ramp-674/README.md). All new placements remain estimated. Keep review and placement open.

## Compare at eye level

Download the **South Pool views** artifact from the PR checks. Each strip shows the base, candidate and original photo. To reproduce with a separate baseline checkout, run `npm ci` in both trees and `node scripts/review_south_pool.cjs ../l3-baseline` here. The strips go to `layout-checks.local/south-pool`. Portrait uses the live 78° field of view, so image scale differs from the phone. The camera names below are for appearance checks.

| View | Photo | What to look for |
|---|---|---|
| L3W | [2645](../../../../public/photos-ref/IMG_2645.jpg) | Grille-house parapet, arcade eave, return, lamps, padded seat |
| L3G | [2642](../../../../public/photos-ref/IMG_2642.jpg) | The clipped hedge on the right gives way to the flower border. Leave the mouth clear. |
| L3H | [3033](../../../../public/photos-ref/IMG_3033.jpg) | Curved white edge below the terrace, with lawn before the deck |
| L3E | [3034](../../../../public/photos-ref/IMG_3034.jpg) | Folded leaves and glass, corner seat, first balcony beyond the turret |
| L3N | [2349](../../../../public/photos-ref/IMG_2349.jpg) | North cactus between the doors, recessed upper window in the gap on the right. The photo is outside the fence. |
| J2A, station 39 | [2188](../../../../public/photos-ref/IMG_2188.jpg) | Different viewpoint. Look for the clover before changing region. |

## Placement limits

- **Arcade.** Looking out, the old pool return finished at roughly −0.16 m across the passage axis. Its end now turns towards the north hedge. The new white curve starts on the right at about +1.6 m. Back-projecting the bed tip by the notice at pixels (754,810) in IMG_2645 and (714,816) in IMG_3033 gives about (−86.36,199.52) on the map. The two rays miss by about 0.09 m. Other stations along the curve are estimates. IMG_2642 has a weak pose with no held-out control. IMG_2977 shows two broad flagstone steps but does not fix the grade or width. Retain the request for a scaled side view.
- **West roofs.** Keep the +0.62 m building datum. The [laser report](../../lidar-levels/measurements.json) gives +0.65 m ground and a 5.81 m median roof, with the high sample at 6.69 m. The west tops fall 0.25 m, including the tiled eaves, their supports and the chimney. At corner 33 on the grille house, the new top projects to row 216 in IMG_2645 and 350 in IMG_2635, compared with roughly 217 and 350 on the photos. Before, it projected to rows 194 and 334. A separate check on corner 32 in IMG_2188 projects near (937,504), compared with (946,504). This does not measure every roof.
- **Fronts.** IMG_2349 shows the shaded lower opening and upper window on edge 1 of 6364201UF1366S_part4. Their depths and the adjacent terrace remain uncertain. IMG_2350 and IMG_3034 show the railing and tiled roof beyond the turret, assigned provisionally to edge 54. Preserve the unconfirmed generated ends on west 18, 20, 35 and east 5–9 until the north, east and west row requests are answered. The screen hides the west sea end in IMG_2352.
- **Garden.** IMG_2644 resolves the forked yucca and open upper bay. IMG_3034 and IMG_2350 partly hide the seat. IMG_2645 crops the west seat. The sea lamp centre at 0.4 m projects near columns 655 and 545 in IMG_2645 and IMG_3033, compared with roughly 666 and 547 on the photos. The bench and chair clear the neighbouring projections and their individual feet follow the rendered surface. Lamp and furniture offsets and the cactus spread are provisional. The photos do not establish the precise opening angles or a simultaneous shutter state.

## Review of the revised estimates

After the [independent review of d423cfb9](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8213935096), repeat these checks from both sides. The three additional strips use different angles from the reference photos.

- **Gate steps** at (−88.2, 196), yaw 211°. Look back along the two diagonal edges against [2977](../../../../public/photos-ref/IMG_2977.jpg). The flags now fan out from the 4.1 m throat to the bed tip, about 10 m along the gate axis. The white kerbs meet the existing bed walls. Both drops are provisionally 32 mm on the sloping lawn. Check L3G against IMG_2642 for continuous paving and a clear view over the grass. The left hedge still fills less of the view than in the photo and the rules sign is missing.
- **Turret west** at (−73.5, 196), yaw 35°, and **Turret east** at (−68.2, 191.8), yaw 22°. Compare [2644](../../../../public/photos-ref/IMG_2644.jpg) and IMG_3034. Both faces of each swung leaf carry slats. Look for two lower bays and one upper bay. The hedge still screens part of the chair.
- **Yucca and light.** Compare IMG_2350 down the fence with L3E. The clump now stands beyond the turret. Through the solved IMG_3034 camera the nearest projected crown vertex is at column 1227.8, outside the 1200 px frame. The live camera is wider. The east light follows the provisional intersection at (−73.2, 193.8). IMG_2642 shows the yucca to its right, while L3G largely hides it behind the cactus. The weaker gate bearing disagrees with the fence line and IMG_3034. Keep the request for a view along the roots.

The [standing procedure](../../../PLACEMENT_VERIFICATION.md#afterlight-detail-photo-estimates) applies to 23 pending records in `data/placement_reviews.json`. These include the original 21 changes and both gate hedges. Eleven IDs are new. The seaward datum remains unchanged despite the shared file change. Run `python3 scripts/placement_packet.py estimate-digests` to list pending records and all sources. Check each source at full size. The nine strips supplement the individual comparisons. All 23 records need independent review on the current head.

## Pool-side lamp after the [second review](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8214681042)

On 40295196 the short return concealed the lamp from the lawn. The new estimate (−93.42, 196.52) puts its foot on grass beside the lowest tread. The base footprint clears the diagonal paving edge by about 7 cm. The pool-side return is bare, with lower flowers on the opposite curve.

| View | What to check | Estimated cap pixel | Photo target |
|---|---|---|---|
| L3W · IMG_2645 | Green post and cream cap against the white return | (907, 734) | (808, 735) |
| L3H · IMG_3033 | Both parts visible beyond the foreground flowers, separate from the nearer lamp | (608, 756) | (565, 757) |
| L3G · IMG_2642 | North hedge screens the lamp from the gate | Hidden | Hidden |

The pixels use a point 0.41 m above the lamp foot through the solved photo cameras. Compare the live views by sightline because the portrait lens is wider. The cap is still roughly 99 and 43 px right of the targets. Keep `south-pool-gate-kerbs` open for a scaled view of the lamp foot relative to the tread and return. The position remains estimated.

## Regression checks

Run `node scripts/check_afterlight_walks.cjs south-pool jorge joins`. The L3 test compares the actual supporting triangles under every foot, trunk joints and crown roots, footprints, object stops, visitor boundary, covered approach, water, deck and both transfer levels. The existing five ramp tracks include half-millimetre sampling at the joint. Keep the public strip open and the private houses, gate restrictions and pool water closed. A walk does not certify placement or Elena finish.
