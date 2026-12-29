# Elena junction lawns: five photos solved together (29 December 2026)

A diagnostic, not an approval. No camera here is stored in `data/photo_poses.json` yet, and nobody else has reviewed it.

IMG_2261 and IMG_2330 show the far walls face-on but had no solved camera. `solve.py` solves them with the three roof photos
(IMG_2220, IMG_2358, ELENA-ROOF-2026-11-17), sharing 19 points such as kerb corners, the lawn door's jamb and step, tree trunks and
the plaques on the house behind. It is tied to the registry house corners, the roof parapet, the pool edge, the lane edge and the
lawn and tile heights. IMG_2261 fits only as a 2x lens shot taken from about 6 m up. Most points fit within 3 pixels.

| Question | All five | Leaving out one photo at a time |
|---|---|---|
| West wall, east face at its far corner, against the model | 0.06 m west | 0.14 m west to 0.02 m east (uncertainty about 0.2 m) |
| Cypress wall's foot, against the model | 1.1 to 1.7 m further from the cross path | 0.5 to 1.7 m |

- **West wall** (`elena-south-lawn-west-wall`): the far length stands where the model has it, within the 0.3 m limit. This bears on
  the last open point of `elena-junction-west-wall-position`. Closing that report still needs an independent review.
- **Cypress wall** (`elena-south-cypress-wall`): it runs roughly parallel to the model's wall but springs from the corner of the
  house behind, near (-148.4, 76.5), and the west wall runs on to meet the house. The far lawn and its planted strip end too soon by
  the same amount. The distance is good to about 0.5 m.

Pixels were read by eye from gridded enlargements. The stored IMG_2220 match for house 39's corner misses by 40 pixels in this solve
and was left out. The wall's foot is assumed to stand at lawn level.
