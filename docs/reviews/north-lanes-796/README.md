# North lanes · #796

The 47 rows with area exactly `north-lanes` in [gaps.csv](../../coverage/geometry/gaps.csv) on 8c39d155 divide into four groups.

| Rows | Source | Treatment |
| ---: | --- | --- |
| 6 | Juan Gris west patios 1, 5, 7, 8 and two plant groups | The scan predates #789. Its eight-patio loader already supplies the furniture, planting, planters and solid returns. Keep it as sole owner. |
| 4 | 6165502UF1366N_part1 edges 1 and 2, 6265501UF1366N_part1 edge 4 | Both registry shells, level roofs, solid footprints and generated Base house fronts. The four flagged openings are three windows and a shutter door. |
| 36 | 16 backdrop trees, 5 Gregorio trees and palms, 15 Lisa plant anchors | Instanced by species, using Base’s near model for all 16 broadleaf trees. The estimated Lisa palm 0 shifts 2.8 m west in Afterlight to clear the villa. Scales and all other anchors are unchanged. |
| 1 | lisa-shop-details | Partial. Reuse the detached bench, five cars, loungers and parasols. Preserve the overlapping X3 Bolivia villa, arch, balcony and garden wall from IMG_3125 and IMG_3129. The shop fittings require a separate reconciliation with that frontage. The east stair, separate wings, tennis net and other whole-resort rows are outside this batch. |

## Review

Use the unfinished PR preview with `/afterlight?cam=NLWEST&hud=0&t=midday`. Substitute NLEAST, NLLOIRA, NLBOLIVIA, NLCROWNS or NLSEAMS and repeat at golden hour. The cameras are inspection positions. They grant no access. Juan Gris IMG_3153 and IMG_3155 look along the lane and cannot establish the far side of the wall. Openings are inferred, planting and outdoor details estimated. No placement or finish approval is claimed.

With Vite running on port 4793, run the following from the repository root. Use the system Chromium executable if needed.

```sh
export PILOT_BASE=http://127.0.0.1:4793
node scripts/coverage/northLanes.cjs /tmp/north-on
node scripts/coverage/northLanes.cjs /tmp/north-off --off
node scripts/coverage/northLanes.cjs /tmp/north-touch --touch
```

Rollback disables only north-lanes-ground, north-lanes-houses and north-lanes-outdoors. Compare the same poses. Check the four opening anchors, ground at every building corner, solid interiors, and Calle Bolivia in both directions. Check H1, NP1, X3C, JG-west, JG-return and Bolivia for occlusion. Neither the survey ground nor the shutter door creates a new public route. No gate state or David boundary changes.

## Calle Bolivia recheck after 8eba1c53

Use NLCROWNS at (−103.5, −74.5) facing 308° and NLSEAMS at (−100, −72) facing 315°. Inspect the trunks, parapet and bank at both lights. The browser probe compares each broadleaf crown with its bark, all 26 tree and palm feet with the drawn triangles, and each vertex of the relocated palm with the villa’s west return. The terrain uses the same grid clipping as X3. Pairing triangle edges in 3D should leave only the 715.01 m plan perimeter exposed.
