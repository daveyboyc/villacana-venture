# Gregorio · walking surface return

[Earlier margin repair](edge.md) at f78d2e52ab3adcfa7b9b36e9ac35d92429bbbe69 compared with main c223e554363cd1a7fa987489892aeb89eb9e9d09 and this revision. No new survey. The [seven published JPEGs](inventory.md#published-jpeg-manifest) establish context only. The shoulder finish and extent remain inferred. Independent access to those copies remains unconfirmed.

## What changed

The existing Base Luz ribbon, draped apron and inferred margin and shoulder keep their footprints. The local surface fitter tests the line joining each pair of grade cuts and subdivides where the line misses a curve. It uses the existing walking function to sample crossing faces in world coordinates, four intervals per 100 mm ribbon cell. This keeps steps aligned where the oblique grid alone misrepresented the grade. The exposed fill uses the existing Base road material. Lighting normals follow the continuous terrain under the sampled grade changes. No edits to walking heights, input data, X3, gates, ramp access, island solid or other areas.

## Reachability and visible support

Player walked from (−110.7, −73.1) across the two asphalt stops, back to the join, through the margin and the earlier repaired turn to (−108.1, −70.6), then reversed. No resets between stops. The fixture repeats after leave and remount. Both asphalt errors (+135.10 and +138.34 mm) and the margin error (−148.34 mm) reproduced in both directions on f78d2e5. All three are within 1 mm here.

Signed millimetres are highest visible ground triangle minus walking grade. Positive means the rendered surface is above the feet. Sampled world triangles with visible materials and ancestors, including X3, with the backing toggled by the actual ground patch. The 25 mm scan covered x −122 to −102, z −83 to −68. Of 174,741 Luz surface samples, 110,388 are public. All 64,353 restricted samples retain cover in both states. They do not establish visitor access.

| Public sample comparison | Signed range in mm | Absolute error over 60 mm | Over 100 mm |
|---|---:|---:|---:|
| Main, normal backing selection | −358.50 to +156.62 | 26,374 | 17,148 |
| f78d2e5, normal selection | −148.34 to +138.34 | 90 | 10 |
| Repair, normal selection | −20.70 to +82.24 | 61 | 0 |
| Repair, backing active | −20.70 to +82.24 | 61 | 0 |
| Repair, backing inactive | −20.70 to +15.07 | 0 | 0 |

On normal selection, the top visible asphalt ranged from −3.46 to +3.40 mm, margin −20.70 to +14.52 mm and shoulder −4.44 to +6.97 mm. All 61 remaining errors above 60 mm came from the coarse backing with unchanged results from f78d2e5. Of these, 54 match main and seven are closer than main. The seven are near (−105.05, −77.475). No change to the backing in this repair.

The only normal-selection samples with absolute error more than 5 mm worse than main are (−107.325, −76.55) at +6.43 mm and (−107.35, −76.55) at +5.72 mm, both +0.38 mm on main. No public sample worsened by more than 5 mm from f78d2e5 while exceeding 45 mm. Behind the boundary 157 shoulder samples moved by more than 1 mm, down at most 5 mm as the render follows the existing surface. No new access follows from the visible cover.

### All returned positions worse than main and over 60 mm

Normal selection, in mm. Values below 0.005 mm round to zero. At the three locations where the backing becomes visible again, the result matches main.

| x, z | Main | f78d2e5 | Repair |
|---|---:|---:|---:|
| -110.1, -75.85 | +75.21 | +134.93 | 0.00 |
| -110.1, -75.55 | +60.18 | +113.16 | 0.00 |
| -110.375, -75.475 | -111.57 | -137.31 | -0.14 |
| -110.2, -74.95 | +52.42 | +62.92 | 0.00 |
| -111.375, -74.325 | +51.37 | +135.10 | 0.00 |
| -110.775, -74.325 | +74.63 | +138.34 | 0.00 |
| -109.65, -71.275 | -117.02 | -148.34 | 0.00 |
| -109.65, -71.25 | -117.07 | -144.01 | 0.00 |
| -110.3, -70.95 | +45.28 | +64.40 | 0.00 |
| -110, -70.925 | +84.93 | +108.11 | 0.00 |
| -110.6, -70.675 | +16.17 | +83.97 | 0.00 |
| -110.3, -70.65 | +49.16 | +70.71 | 0.00 |
| -111.5, -70.45 | +28.52 | +73.30 | 0.00 |
| -111.5, -70.15 | +13.60 | +90.41 | 0.00 |
| -110.9, -70.1 | -21.53 | +62.68 | 0.00 |
| -111.5, -69.85 | +0.38 | +87.45 | +0.38 |
| -112.1, -69.6 | +32.84 | +60.35 | +32.84 |
| -111.8, -69.575 | +14.94 | +94.50 | +14.94 |
| -111.5, -69.55 | -11.68 | +84.12 | 0.00 |

A separate 25 mm grid shifted by 9 mm in x and 13 mm in z checked 7,449 reachable positions where a neighbouring Luz surface height differed by more than 40 mm. The inactive-backing range was −9.86 to +14.98 mm. With backing active, 35 exceeded 60 mm, all on the backing, with a maximum of +81.47 mm. Finite samples do not prove continuity at every angle. The discrete fallback grades still exist.

## Matched phone views

390 × 844, Performance, midday with walk controls. Compare f78d2e5 with this revision. The oblique view faces the X3 entrance, the reverse faces the barrier and the third starts on the earlier corrected crossing. The remaining material boundary is between Base asphalt and existing X3 textured paving. No physical kerb or extra pavement was inferred from the light and dark bands.

| Public start | Returned | Repair |
|---|---|---|
| [oblique](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.7,-73.1,145,-33&q=performance&t=midday) | ![Returned oblique](edge-fix-oblique.jpg) | ![Repair oblique](surface-oblique.jpg) |
| [reverse](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-108.1,-70.6,298,-32&q=performance&t=midday) | ![Returned reverse](edge-fix-reverse.jpg) | ![Repair reverse](surface-reverse.jpg) |
| [step](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-109.4,-71.3,310,-28&q=performance&t=midday) | ![Returned step](edge-fix-step.jpg) | ![Repair step](surface-step.jpg) |

This repair only addresses the safe walking surface of the inherited exterior. Complete Base parity and public connectivity remain unverified. The photographic finish, including paving texture, drainage, roof details, furnishings and planting, remains a separate pass. Keep #640 and #656 open.
