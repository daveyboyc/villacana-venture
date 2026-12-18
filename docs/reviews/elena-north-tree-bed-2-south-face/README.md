# Elena north tree bed 2: south face (18 December 2026)

Discrepancy `elena-north-tree-bed-2-south-face`. The ring in `data/elena_north.json` is unchanged. A solvable ground pair is requested in `data/evidence_requests.json` (`elena-north-tree-bed-2-south-face`).

## What the photos show

`IMG_2800.jpg` looks west along Cervantes. The corner bed's Cervantes foot, drawn through its outer corner at the drain (green) and extended toward the camera, passes through the near kerb corner of the hedged tree bed (yellow). See `IMG_2800-kerb-line.jpg`. That is the same reading as the 18 November structure review. `IMG_2799.jpg` shows the same two kerbs from further east. `IMG_2197.jpg`, from the mouth, shows the drain between the white corner and the hedge.

In the Cervantes lane frame the model south edge of `elena-north-tree-bed-2` is offset -1.50 m. `cervantes-elena-corner-bed`'s lane face is offset -0.95 m. The photographed corner sits on the corner bed's face, about 0.55 m south of the modelled edge.

## What cannot be measured

No solved camera sees the kerb. `IMG_2360.jpg` is solved and the whole ring projects inside the frame, onto bougainvillea and the near parapet (`IMG_2360-solved-overlay.jpg`; magenta is the modelled south edge). The other solved roof cameras leave the ring outside the frame.

The Esri World Imagery zoom 19 aerial (`public/map/ground.jpg`, `public/map/ground.json`, about 0.24 m per pixel) shows canopy over the bed. Photo coverage marks it `aerialSharp: false`. In `aerial-south-face.png` the red outline is the current ring, yellow is the south edge slid to offset -0.95 m, green is the corner bed, blue is the Elena arm, and magenta is the Cervantes axis. Imagery © Esri. The kerb is not a pickable edge, so both outlines sit in the same canopy and the aerial does not choose between them.

A placement packet would have to assign aerial pixels to concealed corners. The south face stays where it is.

## Photo that would settle it

Stand on the south side of Cervantes opposite the mouth, about (-145.3, 54.7), facing north so both south kerbs and the lane tiles are in frame. From about 4 m further east, about (-143.9, 54.1), look west along the corner bed's south kerb, with the tree-bed kerb corner on that line and a registry house corner or the Elena 24 garden-door wall in frame. Those two views can be solved. A roof shot stays under the canopy.

The stand point is in the evidence request. It is not a new pin in `data/photo_requests.json`: that file is hashed into the shared placement context, and a new pin fails `check_placement_changes.py` for every feature a task declares.
