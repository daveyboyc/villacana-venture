# Gregorio · second review follow-up

Compare [reviewed head 5d9df7c](https://github.com/daveyboyc/villacana-venture/pull/838#issuecomment-8239943838) with this repair. Main for these measurements and captures is 5dca5a90f48443fd4c7ecf5588e79a9a57427f9d.

The Base raised lawn and retaining kerb stay at their authored heights. The mounted solid now uses the same NE island ring as the lawn. The Luz ribbon keeps the Base centreline and width. The road and apron follow the existing walking function, subdividing at steep X3 transitions. The margin material continues to the X3 entrance edge as an inferred shoulder instead of exposing the vertical side there. The coarse backing is locally lowered under cover. No edits to survey data, shared walking heights, access gates or private routes.

[Photo inventory](inventory.md) includes Galeria-entrada-camping.jpg and Galeria-entrada.jpg, checked again for the island, kerb and entrance context. They do not measure the shoulder, grade or retaining toe. Still needed are continuous public Loira–Luz approaches both ways, the NE tip and retaining toe, barrier shoulder and drains, both ramp ends and a reverse towards Bolivia. Keep #640 and #656 open. No claims of exact photo placement, interior access or Elena finish.

## Signed visible support

Positive means ground above feet. The regression in scripts/coverage/gregorio.cjs checks visible downward hits and actual Player motion from Loira to the toe, Luz, the car park and Bolivia and back. It presses into the island and retreats separately. It repeats after unload and remount. The 1,008 moving probes per pass span −40.7 to +32.8 mm. The same 55 stops and 1,008 moving samples on main span −355 to +140 mm. The four prior fixes still pass. The minimum overlap across 22,432 sett checks is 15.0 mm.

| x, z | Earlier result | Repair |
|---|---|---|
| −116.1363, −74.0191 and −116.1, −74 | Inside lawn by 250 mm | Both solid, lawn preserved |
| −110.7, −73.1 | Main +129 mm, failed +165 mm | −0.74 mm |
| −110.7115, −73.1273 | Failed +167 mm | −0.02 mm |
| −110.49, −72.58 | Failed +171 mm | −0.12 mm |
| −110.2, −77.1 beside the wedge | Main 1.260 or 0.344 m depending on backing | Shoulder 1.295 m in both states at 1.295 m grade |

Separate diagnostic sweep at 0.1 m spacing, x −124 through −102, z −83 through −66. Compared projected visible ground triangles in world space, including ancestor and material visibility, with groundPatch active and inactive. The 37,791 locations include 22,703 shared public positions with unchanged grade, zero gained and 120 excluded within the raised planting footprint.

Of 10,961 Luz road, margin and shoulder positions, all 4,044 inaccessible samples have visible cover in both states (3,358 road, 686 shoulder). They do not establish walkability. All 2,722 accessible asphalt samples hit asphalt in both states. Coarse backing still wins at 82 accessible outer joins with backing active.

| 6,917 accessible strip samples | Signed range in mm | Absolute error over 60 mm | Over 100 mm |
|---|---|---|---|
| Main, normal backing selection | −358 to +151 | 1,608 | 1,083 |
| Repair, normal selection | −98 to +80 | 8 | 0 |
| Repair, backing active | −98 to +80 | 8 | 0 |
| Repair, backing inactive | −98 to +63 | 5 | 0 |

The sweep is discrete. A residual at −109.4, −71.3 worsens from −36 to −98 mm across a grade step. The +80 mm at −105, −77.5 is also present on main. Check those boundaries independently. The walking sample range does not cover every crossing angle.

## Matched phone views

Performance, midday, 390 × 844. The low diagnostic uses a 0.78 m eye. The linked pose starts at walking height.

| Public pose | Main | Repair |
|---|---|---|
| [front](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-117,-68,310,4&q=performance&t=midday) | ![Main front](return-main-front.jpg) | ![Repair front](return-fix-front.jpg) |
| [bolivia](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-106,-74.5,289,4&q=performance&t=midday) | ![Main bolivia](return-main-bolivia.jpg) | ![Repair bolivia](return-fix-bolivia.jpg) |
| [luz](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-115,-69,35.3,-25&q=performance&t=midday) | ![Main luz](return-main-luz.jpg) | ![Repair luz](return-fix-luz.jpg) |
| [toe](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-115,-73,304,-24&q=performance&t=midday) | ![Main toe](return-main-toe.jpg) | ![Repair toe](return-fix-toe.jpg) |
| [reverse](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.7,-73.1,145,-33&q=performance&t=midday) | ![Main reverse](return-main-reverse.jpg) | ![Repair reverse](return-fix-reverse.jpg) |
| [low](https://daveyboyc.github.io/villacana-venture/pr-838/afterlight?cam=X3C&pose=-110.49,-72.58,311,-18&q=performance&t=midday) | ![Main low](return-main-low.jpg) | ![Repair low](return-fix-low.jpg) |

The Bolivia view no longer shows the exposed wedge at the barrier. The reverse and low views still show the stepped X3 transition in the shoulder shading. The oblique Luz view retains a visible surface boundary. These are review points, especially at grazing angles.
