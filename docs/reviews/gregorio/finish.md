# Gregorio · visitor finish

Codex builder “Finish Gregorio to Elena standard” · `kit/gregorio-elena` · inherited from #838 on 7dbcc4b6. See the [inventory by category](inventory.md), [survey and surface limitations](surface.md) and [transition checks](contours.md). Keep #640 and #656 open.

## Photo register before construction

The [seven subjects in the manifest](inventory.md#published-jpeg-manifest) are numbered in file order below. I opened 2–7 from the restaurant site and gallery, and the site's [1024 × 445 banner](https://gregoriobeach.com/wp-content/uploads/2023/05/Restaurante-Camper-park-Gregorio-Beach-1024x445.jpg) for 1. The original 1150 × 500 was unavailable. No byte comparison or solved camera. [Tables](https://gregoriobeach.com/wp-content/uploads/2023/05/mesas-restaurante.jpg) also shows the chair backs and dark feet.

### Originals available in the repository

* [Loira entrance](../../../reference/google-maps/03-street-view-loira-entry-barrier-2024-10.jpg) and [Bolivia exit](../../../reference/google-maps/04-street-view-bolivia-exit-barrier-2024-10.jpg) show the asphalt, kerbs and neighbouring car park barriers. Google Street View, October 2024. Imagery © Google 2026.
* [IMG_3125](../../../public/photos-ref/IMG_3125.jpg), [IMG_3129](../../../public/photos-ref/IMG_3129.jpg), [IMG_3130](../../../public/photos-ref/IMG_3130.jpg) and [IMG_3131](../../../public/photos-ref/IMG_3131.jpg) cover the approach, distant roof and separate Picasso barrier.

These views provide street context only. The seven restaurant and entrance JPEGs in the [manifest](inventory.md#published-jpeg-manifest) are external sources. No tracked JPEG matches their published hashes. Full-image verification of those subjects remains open.

### Features by source

* 1, 2, 4 · The existing hall has the five front bays, awnings, turret and terrace. Missing depth in the brick reveals, dark frames, white soffits, curved tile ends, shade and rails. The openings under the awnings are exterior only. No through passage or pool shown.
* 1, 3, 4 · Two pale ramps interrupt the raised dining edge. Preserve both. The diamond insets, lower brick courses, rock rims, warm and yellow flowers, grouped slotted chairs, square pale tables, palms and climbers need clearer separation.
* 5, 6 · Compare the rising grey setts, cap courses, clipped verge, branching trees, little lamps, control box, low white drainage return, square cover, transverse grate and contrasting kerb. Keep the newer barrier and sign from the inherited October 2024 interpretation. Their reverse and fittings are estimates.
* 7 and the four [field images](inventory.md#photographic-evidence) · IMG_3130 shows the roof and mirror beyond planting. IMG_3125 and 3129 show the service road, IMG_3131 the separate Picasso boom. Do not duplicate the adjacent entrance.

Affected features are `gregorio_restaurant.json:gregorio-restaurant` and `gregorio_surroundings.json:gregorio-surroundings`. Keep the mapped rings, datum, access and surveyed approach unchanged. No fitted camera, placement approval or access inference. Still needed under #640 and #656 are a continuous public Loira–Luz sequence in both directions through Bolivia, drainage and pier close-ups, both ramp feet and heads in profile, and permitted reverse elevations.

## Finish and open checks

The two existing confidence records remain **estimated**. The table separates what the sources show from inferred construction. The only new shapes are finishes of those assemblies. The #838 player boundary, sign collision inputs, five inherited plant anchors and nine additional anchors stay in place. Keep both requests open for corrections. No placement or height approval requested here.

| Category | Work against the originals | Limitation and correction needed |
|---|---|---|
| Fronts | 1, 2, 4. Recessed timber lights under radial brick arches, door behind two returns with handles, sills, side glazing, tiled hips, soffits and projecting eaves. | Side shutter leaves use FrontKit by inference. Fan bars and tile profiles are estimates. Need both corners and side and rear elevations. Rear service extent remains unresolved. |
| Ground | 5–7. Grey setts with broken joints and header, pier cover and grated channel draped on the existing mesh. Road, margin and shoulder use X3's world-space surface. Larger pale diamonds on the terrace. | Grate location, slots, cover pattern, paving sizes and shoulder extent are inferred. Need a kerb-to-kerb photograph and views along the join both ways. |
| Levels | 1, 3, 4, 6. Retained the two inclined slabs and raised dining floor. Added nosings, narrow lips and transverse grip strips. Painted blocks bed down into their existing grade. | Ramp sections and bed depths are estimated. No evidence for another flight. Need both feet and heads with a scale, plus a continuous side view of the crossfall. |
| Boundaries | 1, 4–6. Turned white balusters, cap moulding, stone returns with mitred coping, wall lamps seated on the sloping cap, closed boom with cabinet trim and rest fasteners. | Inferred joints, hardware and section. No new gap or route. Need a close reverse of the pier, return and barrier rest. |
| Covered passages | 1–4. Three cream shades with fabric ribs, articulated supports and lower edge. Kept the opaque hall behind the openings. | The linkage is inferred. No public passage through the restaurant is documented. Need an under-canopy view facing the doors. |
| Planting | 1, 3–6 and IMG_3130. Mixed red and yellow clusters, a second course of rocks, kit leaves and climbing stems, forked boughs over the banks and fuller palm and Norfolk models at existing positions. | Branch habit, foliage depth and flower distribution are inferred. Need unobstructed views down both lawns. Keep private planting behind the existing closure. |
| Fittings | 1, 3–6 and the table photo. Slotted backs and rails, pale table tops with dark aprons, framed lamps, hood tiles, sign and camper arrow fixings, service plate and hatch. | Lamp section, fasteners and chair construction are inferred. Plate text unreadable. The separate Picasso barrier is outside this scope. The mirror in IMG_3130 still needs a located close-up. |
| Pools | None observed in the Gregorio sources. | No water or pool access inferred. |

### Independent review route

Use `/afterlight?cam=X3C&q=performance&t=midday&pose=` with the poses below on the control and draft. Walk the same route back. The restaurant and terrace are exterior subjects viewed across the closure. A diagnostic camera above the private slab is not a visitor destination.

| Subject | Pose | Compare with |
|---|---|---|
| Oblique and reverse | `-110.7,-73.1,145,-33` and `-108.1,-70.6,298,-32` | 5–7, H2 and H11 for continuity of surface and level |
| Loira and car park | `-117,-68,310,4` and `-107.8,-61.9,307,4` | 1, 4, 5 and IMG_3130, H12 and H6 for planting and roof depth |
| Barrier and Bolivia | `-106,-74.5,289,4` and `-106,-74.5,110,-6` | 5–7, IMG_3125 and IMG_3129 |
| Pier and return | `-115,-71,315,0` and `-112,-75,335,-4` | 5 and 6, H1 and H9 for framing, light fittings and reveals |
| Low edge | `-119,-70,310,-22` with a diagnostic eye height of 0.78 m | 5 and 6, H11 for flush metalwork and joints |

The builder's checks do not close Base parity, public connectivity or whole-area Elena finish. Review those separately on the PR head.
