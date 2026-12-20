# Picasso car park outline: east edge off the service road

Work item `picasso-car-park-ring-over-road`, task `ground-plan-picasso`, 20 December 2026.

The original finding was that `street_layout.json` `mainParkingRing` ran its east edge over
Calle Pintor Picasso and the hotel garden: about 11 m east of the long wall at the north end,
closing to about 3 m at z=0. The east edge should follow the wall, with the road outside it.

## What the sources show

- **IMG_3125.jpg** and **IMG_3129.jpg**: from the service road, a plain white wall with no
  openings. The car park is behind the wall. The asphalt road and cypress hedge are outside it.
- **IMG_3124.jpg**: the wall's south end at the white utility / bin-store building. The road
  continues south-east beside that wall face.
- **map:ground** (Esri World Imagery zoom 19, `public/map/ground.jpg`): the wall is a straight
  bright line from about (-91.4, -67.8) to (-35.7, 23.9). The original ring (red on the
  overlays) crosses the road and garden. The current ring (cyan) follows the wall.

No camera in this area is solved (`data/photo_poses.json`). `photo_loop.py --render` therefore
cannot shoot solved cameras. Unsolved pin poses (`shoot_views.cjs --pose --initial`) do not
match the road-side photos, so those renders are diagnostics only. IMG_3124 has no pose.

## Current model (remeasured, geometry unchanged)

The 24 November estimate already put the east edge on the wall's inner face, from
(-89.95, -65.17) to (-35.81, 23.96). This pass remeasured that edge rather than moving it
again:

| Station z | Wall x | Current east edge x | Offset | Original east edge x | Original offset |
| --- | --- | --- | --- | --- | --- |
| -60 | -86.66 | -86.81 | 0.15 m west | -75.44 | 11.23 m east |
| -45 | -77.55 | -77.70 | 0.15 m west | -68.12 | 9.43 m east |
| -30 | -68.44 | -68.59 | 0.15 m west | -60.81 | 7.63 m east |
| -15 | -59.33 | -59.48 | 0.15 m west | -53.49 | 5.84 m east |
| 0 | -50.22 | -50.36 | 0.15 m west | -46.17 | 4.04 m east |
| 10 | -44.14 | -44.29 | 0.15 m west | -40.53 | 3.62 m east |

Held-out stations z=-45, -15 and 10 agree with the same 0.15 m inner-face offset. Along the
whole east edge the offset from the wall centreline is 0.125-0.126 m. The Picasso centreline
is about 3.25 m east of the ring, so the 6 m road stays outside. Bay stripe ends stay inside
the ring and west of the wall.

Inspect Layout from above shows the car-park asphalt stopping at the long wall, with the
service road and hotel garden outside. Show details, including the 390x844 phone viewport,
shows the same relationship; roadside trees partly hide the wall from the garden side.
Numbers: [east-edge-measures.json](east-edge-measures.json).
`python3 scripts/check_picasso_car_park_ring.py` locks this relationship.

This is an aerial check to about 1 m, not 0.3 m measured placement approval. The finding stays
open until a solved camera can measure it (`picasso-car-park-ring-east-edge-measure`).
Geometry files are unchanged in this pass, so no new placement packet is written.

Before and after Inspect views are the same files copied, because the ring was already on
the wall when this pass started.

An independent reviewer inspected the photos, aerial overlays and Inspect views and agreed
the current east edge no longer covers the road or garden, that geometry should stay
unchanged, and that the finding stays open until a solved camera can measure it.

## Overlays and Inspect

| View | File |
| --- | --- |
| Aerial, whole car park | [aerial-ring-overlay.jpg](aerial-ring-overlay.jpg) |
| Aerial, east edge | [aerial-east-edge-overlay.jpg](aerial-east-edge-overlay.jpg) |
| Aerial, north end | [aerial-north-end-overlay.jpg](aerial-north-end-overlay.jpg) |
| Aerial, south end | [aerial-south-end-overlay.jpg](aerial-south-end-overlay.jpg) |
| Inspect overhead, Layout, before | [cp-overhead-before-layout.png](cp-overhead-before-layout.png) |
| Inspect overhead, Layout, after | [cp-overhead-after-layout.png](cp-overhead-after-layout.png) |
| Inspect overhead, Show details, before | [cp-overhead-before-details.png](cp-overhead-before-details.png) |
| Inspect overhead, Show details, after | [cp-overhead-after-details.png](cp-overhead-after-details.png) |
| Inspect overhead, phone 390x844 Layout, before | [cp-overhead-phone-before-layout.png](cp-overhead-phone-before-layout.png) |
| Inspect overhead, phone 390x844 Layout, after | [cp-overhead-phone-after-layout.png](cp-overhead-phone-after-layout.png) |
| Inspect overhead, phone 390x844 Show details, before | [cp-overhead-phone-before-details.png](cp-overhead-phone-before-details.png) |
| Inspect overhead, phone 390x844 Show details, after | [cp-overhead-phone-after-details.png](cp-overhead-phone-after-details.png) |
| Inspect east wall, Layout, before | [cp-east-wall-before-layout.png](cp-east-wall-before-layout.png) |
| Inspect east wall, Layout, after | [cp-east-wall-after-layout.png](cp-east-wall-after-layout.png) |
| Inspect east wall, Show details, before | [cp-east-wall-before-details.png](cp-east-wall-before-details.png) |
| Inspect east wall, Show details, after | [cp-east-wall-after-details.png](cp-east-wall-after-details.png) |
| Unsolved pin pose, IMG_3125 | [IMG_3125-before.png](IMG_3125-before.png) / [IMG_3125-after.png](IMG_3125-after.png) |
| Unsolved pin pose, IMG_3129 | [IMG_3129-before.png](IMG_3129-before.png) / [IMG_3129-after.png](IMG_3129-after.png) |

Imagery on the aerial overlays: Esri World Imagery zoom 19 (`map:ground`).
