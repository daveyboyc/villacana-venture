# Pintor Dalí car park · initial inventory

[#434](https://github.com/daveyboyc/villacana-venture/issues/434) · D2P · evidence stage · pilot base `0f63780e9d2e501142ca50e52461ab5af826efaa`

The road belongs to [#385](https://github.com/daveyboyc/villacana-venture/issues/385). This inventory compares the reference model against [the proposed road](https://github.com/daveyboyc/villacana-venture/tree/c8160f8600337617f72e0f31861605928b10be04/src/pilot/areas/D2). Recheck the integrated road before placing anything. No placement approval or new scene assets in this first pass.

## Cervantes to Eva

[IMG_2269](../../../../public/photos-ref/IMG_2269.jpg) looks south with parked vehicles to the left. [IMG_2270](../../../../public/photos-ref/IMG_2270.jpg) shows the reverse view, open spaces and a covered vehicle. Keep a mix of orientations and gaps. [IMG_2276](../../../../public/photos-ref/IMG_2276.jpg) and [2277](../../../../public/photos-ref/IMG_2277.jpg) show the row ending near a lamp and path. [2554](../../../../public/photos-ref/IMG_2554.jpg) shows how far noses project beside the curved verge. These are visual references, not a surveyed occupancy plan.

The five cars from ring 1 of [the reference inventory](../../../../data/dali_car_park_details.json) would be too close to one side of each marked space if copied directly. Indices are zero-based. Stations are metres south along the proposed aisle.

| Index | Reference vehicle | Reference station | Pilot bay centre | First pass |
| ---: | --- | ---: | ---: | --- |
| 2 | Dark SUV | 7.181 | 8.200 | Check width including mirrors |
| 5 | Pale hatchback | 14.681 | 15.640 | Try nose toward houses |
| 9 | Grey sedan | 24.681 | 25.560 | Try nose toward aisle |
| 13 | Blue hatchback | 34.681 | 35.480 | Check verge and lamp clearance |
| 16 | Pale SUV | 42.181 | 42.920 | Leave empty at Eva for now |

To reproduce, use [buildDaliBaySlots](../../../../src/dali-car-park-details.ts) with [the mapped parking rings](../../../../data/dali_cervantes.json). Take ring 1 after the crossing and walk exclusions. Subtract (−194.62, 82.22) from each centre and project onto the unit vector along (22.77, 45.73). The reference uses 2.50 m spacing. The proposed shader paints lines at 2 + 2.48 × n. The centre between adjacent lines is 3.24 + 2.48 × n. Matching by index is a design candidate only.

The last stripe lands at 44.16 m. The straight shoulder ends at 44 m. Check the actual triangle edge at the taper before using the final space. For each candidate, test the full vehicle footprint against the painted sides, aisle and kerb, then raycast under each tyre. The D2 height query deliberately excludes parking interiors. Use the asphalt mesh for support. Keep the walking and collision rules unchanged.

## Other details and open evidence

- D2 already provides markings, hedge, tree screen and lamps. Compare the mesh and plinth openings in IMG_2269/2270 and foliage in IMG_2987/2988 before adding short exposed fence sections or individual trees. Check for duplicate trunks, lamps and floating bases. Use IMG_3082/3086 for the planted strip and bollards.
- [#389](https://github.com/daveyboyc/villacana-venture/issues/389) owns the other road sections. Defer placement there until the corresponding bay outlines and levels exist. Preserve the coastal pedestrian gate and check the turning area against IMG_2284/2296/2989.
- [Photo requests](../../../../data/photo_requests.json) remain open for the northern stretch, north arch step, Eva–Patricia retaining kerb and west patios. [#131](https://github.com/daveyboyc/villacana-venture/issues/131) owns the wider source audit.
- Next review requires original-image and Inspect comparisons, plan overlays and level checks. Reserve D2 and shared integration files before changing the host. Recheck both directions and the Eva fork with the D2 and F5 runners.
