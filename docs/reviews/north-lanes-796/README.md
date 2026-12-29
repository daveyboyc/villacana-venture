# North lanes · #796

The 47 rows with area exactly `north-lanes` in [gaps.csv](../../coverage/geometry/gaps.csv) on 8c39d155 divide into four groups.

| Rows | Source | Treatment |
| ---: | --- | --- |
| 6 | Juan Gris west patios 1, 5, 7, 8 and two plant groups | The scan predates #789. Its eight-patio loader already supplies the furniture, planting, planters and solid returns. Keep it as sole owner. |
| 4 | 6165502UF1366N_part1 edges 1 and 2, 6265501UF1366N_part1 edge 4 | Both registry shells, level roofs, solid footprints and generated Base house fronts. The four flagged openings are three windows and a shutter door. |
| 36 | 16 backdrop trees, 5 Gregorio trees and palms, 15 Lisa plant anchors | Source placements and scales, instanced by species using Base's distant models where available. Heights follow the supporting terrain. |
| 1 | lisa-shop-details | Partial. Reuse the detached bench, five cars, loungers and parasols. Preserve the overlapping X3 Bolivia villa, arch, balcony and garden wall from IMG_3125 and IMG_3129. The shop fittings require a separate reconciliation with that frontage. The east stair, separate wings, tennis net and other whole-resort rows are outside this batch. |

## Review

Use the unfinished PR preview with `/afterlight?cam=NLWEST&hud=0&t=midday`. Substitute NLEAST, NLLOIRA or NLBOLIVIA and repeat at golden hour. The cameras are inspection positions. They grant no access. Juan Gris IMG_3153 and IMG_3155 look along the lane and cannot establish the far side of the wall. Openings are inferred, planting and outdoor details estimated. No placement or finish approval is claimed.

With Vite running on port 4793, run the following from the repository root. Use the system Chromium executable if needed.

```sh
export PILOT_BASE=http://127.0.0.1:4793
node scripts/coverage/northLanes.cjs /tmp/north-on
node scripts/coverage/northLanes.cjs /tmp/north-off --off
node scripts/coverage/northLanes.cjs /tmp/north-touch --touch
```

Rollback disables only north-lanes-ground, north-lanes-houses and north-lanes-outdoors. Compare the same poses. Check the four opening anchors, ground at every building corner, solid interiors, and Calle Bolivia in both directions. Check H1, NP1, X3C, JG-west, JG-return and Bolivia for occlusion. Neither the survey ground nor the shutter door creates a new public route. No gate state or David boundary changes.
