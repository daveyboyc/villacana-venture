# Gregorio exterior · #640

Base and main at 8d486946. The first Afterlight comparison is 7a18d20, before the supports, sign collision and fallback backing fix. The Base images use the detailed Inspect scene in a perspective camera, 62° vertical field, eye at survey plus 1.92 m. These are diagnostic views. Lighting, eye height and foliage LOD differ. Afterlight uses touch controls at 390 × 844 and midday performance quality.

| X3C pose | Base | Main | First port |
| --- | --- | --- | --- |
| -106,-74.5,289,4 | ![](base-road.jpg) | ![](road.jpg) | ![](first-road.jpg) |
| -107.8,-61.9,307,4 | ![](base-entry.jpg) | ![](entry.jpg) | ![](first-entry.jpg) |
| -96,-78.8,274,3 | ![](base-bend.jpg) | ![](bend.jpg) | ![](first-bend.jpg) |

[Monument](first-sign.jpg) · [Terrace](first-front.jpg) · [Return](first-return.jpg)

The existing two trees and three palms were the only Gregorio rows in northLanes. #325 supplies the exterior and nine dining sets. #326 supplies two Norfolk pines. The four backdrop rows removed from the paving by #333 are absent from the selection. #338 is neighbouring layout context only. The existing five anchors remain on the underlying terrain, with lower trunk sections embedded in the raised beds. The additional nine plants use ray hits on the actual draped lawns, paving and terrain. No interiors or new routes.

[Restaurant](https://gregoriobeach.com/wp-content/uploads/2023/05/restaurante-galeria.jpg) shows the tiled eaves, arches, front palms, chairs and grey setts. [Entrance](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada.jpg) and [camping approach](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada-camping.jpg) show the stepped planting, masonry pier, wall lamps and contrasting kerb. The field photos are unsolved. Coarse crowns and approximate sign artwork, table layout, heights, rear elevations, inferred hardware supports and wall details remain unverified. Keep the requests for both ramp profiles, street approaches and reverse views open under #640 and #656.

The first pass showed the aerial through the forecourt on the fallback walk. The visual backing now uses the existing floorAbove hook under these four draped surfaces only. The first comparison also caught unseated sign and barrier parts and passage through the projecting camper arrow. Local backing plates, mounting brackets and a bed under the rest plate support the kit. Collision follows the oriented sign components only. Access, Loira road grades and the surveyed boundary remain unchanged.

Run the local support and access checks with Vite at port 4640 using `PILOT_BASE=http://127.0.0.1:4640 node scripts/coverage/gregorio.cjs`. Check the phone approach and reverse independently before deciding placement or finish.
