# Pool approaches and Eva · #800

Scope is the 19 candidates (70 flagged parts) in the four assigned areas of [gaps.csv](../../coverage/geometry/gaps.csv) at 6bd909bd. These are camera leads. A box centre can be several metres from an object's foot. Base data, confidence, access grants and placement approvals are unchanged. No new measured positions or finish scores are claimed.

## Geometry

| Area | Candidates | Source and decision |
| --- | ---: | --- |
| Main Pool | 8 | Reuse the three Strelitzias (`main-pool-6` to `8`), ring post (`14`) and ladder models (`16`, `17`) from the web pool views. Keep the aerial umbrella pine at (34.2, 32.1), anchor `651174a7ddb76fdf89661501`. Attach the two menu boards and lantern from `enrique-shop-front` to the end of 6364501UF1366S_part6. |
| Middle Pool | 6 | Retain the open south gate, bench, planter, cabinet, return and drain already built from the current gate file. The [#742 correction](../south-gate-617/README.md) moved the gate approximately 3.2 m after the scan. The five hedge leads (83dba738, 610ef44b, 6af349af, 70cf2e9c, 7676a89d) are already within the MP1 south hedge at the corrected transform. No second gate or hedge at the former position. |
| North Pool | 3 | Use Base's `np-porch-dining-d` with its six chairs at (−167.4, 2.1), and palm `0337252aa6701031c2e59f40` at (−169.6, −10.4). Hold `706d477adcb289b2801ef105` at (−163.6, −13.6). Its foot is 0.39 m **inside** 6266601UF1366N_part4 and the rendered roof crosses it. IMG_2205 does not locate a replacement foot. |
| Eva | 2 | Read back the two Base vegetation cells (62,51) and (63,51). Their coordinates reproduce `eaed065d27a4a14a1f534792` and `e8453ef89ce345213d537646`. Keep both trees across E2 and the adjoining Elena scene. |

The ladder markers sit about 2.1 m outside and 2.3 m inside the registry edge respectively. Use the closest wall and its inward normal, at approximately (−8.36, 96.52) and (−28.66, 82.91). The ring supplies water and coping to support the fittings on the current #791 ground. The opaque surface covers the fallback sheet. At the terrace the patch runs below the existing mass so that interpolation cannot project triangles across the west ladder. The roof remains the upper walking surface and the stair cutout follows #791. The rim width beyond the coping is illustrative. This does not adopt the held #694 build, add a Main Pool route, change the toddler pool or certify either basin.

IMG_2775 and IMG_2776 show the boards and bracket on a wall at the stair head. Base's estimated marker leaves them suspended over the approach. The adapter centres the existing assembly on the nearest end face of the restaurant wing and fits the bracket below the roof. Printed marks suggest the column layout only. No lettering was inferred. Keep the existing X3 mass with Base's corridor cut, the terrace stair opening and the richer neighbouring facades. The fit and ladder positions are estimates pending review.

## Walking and appearance

- Keep #791's boundary and pool exclusion. Register solid feet and furniture through #789. Match the temporary ground to NP1's zero datum under the dining set, easing back to the existing terrain within 7 m. This correction leaves with the family. No private entrance is opened.
- Compare IMG_2204–05 at North Pool, IMG_2192 and IMG_2334–35 at MP2, IMG_2775–76 at the shop and IMG_2727 and IMG_2732 along Eva. The palm bearing, vegetation heights, chair setback and exact shop identity remain provisional. Full photo parity, independent North scoring and live replay remain open.
- From a running Vite server use `PILOT_BASE=http://127.0.0.1:4858 node scripts/coverage/pools.cjs` and `node scripts/check_boundary_ground.cjs http://127.0.0.1:4858`. Compare with `inheritance=off` or disable one family with `disableFamily` using `north-pool-porch`, `eva-lawn-trees`, `main-pool-pine`, `main-pool-fittings` or `enrique-shop-front`. The corrected X3 backing and shell remain part of the authored world.
- Eye-level poses for inspection in Afterlight are `-170,6,34,-18` (porch), `-4,99,306,-17` (east ladder), `-26,79,212,-17` (west ladder) and `-43,95,60,-8` (shop). Use MP2 for the south gate and E2B/E2D for Eva. Check the protected views and walks independently.
