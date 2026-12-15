# Pintor Dalí car park · placement inventory and draft checks

[#434](https://github.com/daveyboyc/villacana-venture/issues/434) · D2P · evidence stage · pilot base `0f63780e9d2e501142ca50e52461ab5af826efaa`

The road belongs to [#385](https://github.com/daveyboyc/villacana-venture/issues/385). This inventory compares the reference model against [the proposed road](https://github.com/daveyboyc/villacana-venture/tree/c8160f8600337617f72e0f31861605928b10be04/src/pilot/areas/D2). The host landed in #433 at `03a73cc`. The draft integrates D2P with the host after its ground is built. No placement approval.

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

## Draft implementation

The four vehicles use the procedural reference kit with external loading disabled. The full vehicle length including both bumpers is capped at 4.18 m. The centres sit 4.29 m inland. The forward and reverse orientations follow the reference inventory, with the road slope rotated into each vehicle's local frame.

Projected metres in the D2 frame using the reference dimensions, bumper and mirror extents, scale cap and road grade. These calculations need the rendered mesh checks below.

| Bay | Station | Near bumper | Far bumper | Mirror to stripe centre | Floor height |
|---|---:|---:|---:|---:|---:|
| 2 | 8.200 | 2.200 | 6.380 | 0.310 | 0.844 |
| 5 | 15.640 | 2.230 | 6.350 | 0.260 | 0.837 |
| 9 | 25.560 | 2.200 | 6.380 | 0.316 | 0.828 |
| 13 | 35.480 | 2.230 | 6.350 | 0.260 | 0.818 |


Existing high lanterns, kerbs, tree screen and collision remain with D2. Two estimated hedge gaps expose mesh at stations 12–17 and 35–38 m. The five low globe lights follow the reference stations at 8.75 m inland. Three clumps of folded leaves stand at 6.4, 13.5 and 19.7 m on the grass strip. Their roots sample the actual host lawn. Confirm ground contact, sightlines, shadows and the spacing of the lamp bases in both lighting modes. Keep additional Eva corner fittings and the distant seaward details pending field confirmation.

## Reproduction and remaining gates

Run the following against Vite in a clean checkout. For baseline pictures use the same runner against the unchanged #433 merge at `03a73cc` with `before` in place of `after`.

```sh
export PILOT_BASE=http://127.0.0.1:4731
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node scripts/pilot_D2P.cjs /tmp/dali midday after
node scripts/pilot_D2P.cjs /tmp/dali golden after
node scripts/pilot_F5.cjs
```


The capture script records eight views, five synchronised frame samples per view and draw calls after warm-up. Compare before and after on the same system. Software rendering alone cannot verify mobile performance. The script checks four tyre contacts per car and runs the existing D2 player checks after capture. The F5 suite covers adjacent routes.

A reviewed coverage, layout, host levels and existing filler provisionally. B reviewed source changes. The integrated renders, Inspect with details, frame deltas, route checks and final independent decisions are pending.
