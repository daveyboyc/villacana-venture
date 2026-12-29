# F1 · Which rise does the south Dalí test measure?

[Issue #407](https://github.com/daveyboyc/villacana-venture/issues/407) · Pilot base `fad8806e3f4aaa91da2f9b54ae623b8ed5398434` · Queue branch `pilot/issue-407` · Evidence only

**Keep the W1 profile.** The failing check spans the south Jorge arch approach and another metre of asphalt. At those exact coordinates the 1 m laser grid also rises 0.16 m. The same grid gives 0.11 m to the modelled foot. The survey record allows 0.05–0.12 m. Its description and the test use different landmarks, so the failure alone cannot justify a change in grade. The original assertion remains red.

## Locate the samples

[Layout test](../../../../scripts/test_layout_browser.cjs#L525-L528) measures player ground at two points on the centreline of [dali-south-arch-approach](../../../../data/door_sills.json). Map coordinates are metres east and south. Station t increases **away** from the arch along (−0.846, 0.533) from (−114.15, 212.45). Keep that vector as stored. Rise is the inner height minus the outer height.

| Landmark | t | x | z | Laser above middle deck (m) |
|---|---:|---:|---:|---:|
| Test upper sample | 0.6 | −114.6576 | 212.7698 | 0.52 |
| End of landing | 3.7 | −117.2802 | 214.4221 | 0.50 |
| End of main slope | 9.7 | −122.3562 | 217.6201 | 0.45 |
| Model foot | 10.2 | −122.7792 | 217.8866 | 0.41 |
| Test lower sample | 11.2 | −123.6252 | 218.4196 | 0.36 |

PNOA-LiDAR 2020–21 MDT, 1 m cells, Instituto Geográfico Nacional de España via REDIAM, Junta de Andalucía (CC BY 4.0). The middle deck median is 5.05 m orthometric. Coordinates reproduce the software samples, with no claim to equivalent field precision. The 6 m main slope alone reads 0.05 m. The last metre beyond the foot adds another 0.05 m. [levels_survey.json](../../../../data/levels_survey.json) records a 5–6 m run, medium confidence, +0.47 to +0.53 m and about 0.06–0.08 m rise. Its precise sample pair is unspecified. The older 0.25 m estimate in [the area brief](../../../../refs/areas/dali.md) predates this interpretation. Neither the raster nor photographs resolve the lips of the grooved strip.

## Separate the two approaches

[IMG_2283](../../../../public/photos-ref/IMG_2283.jpg) shows flared kerbs and an irregular flagstone approach to an arch. [IMG_2985](../../../../public/photos-ref/IMG_2985.jpg) shows the grooves at the asphalt. [IMG_2471](../../../../public/photos-ref/IMG_2471.jpg) looks across a transverse drain up a tiled apron towards the hedge at Cervantes. These are subject checks using repository web copies. No new camera solve, survey approval or change to placement.

Project the two test points with [W1 station](../../../../src/pilot/areas/W1/plan.ts) and [W2 locate](../../../../src/pilot/areas/W2/plan.ts). Their cross offsets are respectively +153.08/+153.34 m and +106.09/+106.28 m. Both miss the pilot strips by over 100 m. The W1 road seam (−192.90, 81.20) and W2 western end (−167.692, 120.859) bound the proposed D2 link well north of the check.

On [W1](../W1/README.md) the Elena lower lane is zero. Travelling inland, the asphalt seam at s=2 is +0.85 m, the crest at 6.4 is +0.95 m, the slot at 10.1 is +0.57 m and the cross path stays level to 11.5. The B0 join is +0.60 m. That is a 0.38 m descent from crest to slot, or 0.28 m net down from the road. Reverse travel climbs the same profile. Compare differences within each datum. Do not transfer the south arch tolerance or subtract absolute W1 heights from the laser table.

## Reproduce

Run at the pinned pilot base and again at the PR head. Use Node 22+ with `npm ci`, Playwright Chromium (or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the installed Chromium), and Python with the dependencies listed in [lidar_check.py](../../../../scripts/lidar_check.py). Run the complete `npm run test:layout` separately. The following diagnostic runs just its world setup on the blueprint page. It prints t, x, z, terrain, door-sill offset, base ground, player ground, W1 cross offset and W2 cross offset, in metres. The extraction depends on this revision of the test.

```bash
{
  sed -n '1,136p' scripts/test_layout_browser.cjs
  cat <<'JS'
    const w1 = await import("/src/pilot/areas/W1/plan.ts");
    const w2 = await import("/src/pilot/areas/W2/plan.ts");
    return [0.6, 3.7, 9.7, 10.2, 11.2].map(t => {
      const pt = sills.approachPoint(t, 0);
      return [t, ...pt, siteY(...pt), sills.doorSillsGroundOffset(...pt),
        baseGround(...pt), world.groundHeight(...pt),
        w1.station(...pt)[1], w2.locate(...pt)[1]].map(n => +n.toFixed(6));
    });
  }, threeUrl);
  console.table(r);
  await b.close();
  await server.close();
})().catch(e => { console.error(e); process.exit(1); });
JS
} | node
```

For the independent laser comparison, cache just the three 2020–21 ground tiles locally and use the repository's cell sampler.

```bash
PYTHONPATH=scripts python3 - <<'PY'
import json
from pathlib import Path
import numpy as np
import lidar_check as l
def read(path):
    return json.loads(Path(path).read_text())
a = read('data/door_sills.json')['approach']
pool = next(p for p in read('public/map/skeleton.json')['pools'] if p['id']=='middle')
l.SOURCES = {'mdt2021': l.SOURCES['mdt2021']}
l.fetch()
g = l.Survey('mdt2021', l.to_utm())
zero = np.median(g.inside(pool['ring'], 4.0))
print('middle deck', zero)
for t in [0.6, a['level'], a['slope'], a['foot'], a['foot'] + 1]:
    x,z = np.array(a['arch']) + t*np.array(a['outward'])
    print(t, x, z, round(g.at(x,z)-zero, 3))
PY
```

## Before and after

Player heights include the local visible-surface datum. Compare them with each other, not directly with bare-earth laser heights.

| t | Roam siteY | Base player | F1 player |
|---:|---:|---:|---:|
| 0.6 | 0.532071 | 0.804071 | 0.804071 |
| 3.7 | 0.494774 | 0.766773 | 0.766773 |
| 9.7 | 0.423350 | 0.703106 | 0.703106 |
| 10.2 | 0.411087 | 0.683167 | 0.683167 |
| 11.2 | 0.377006 | 0.649006 | 0.649006 |

Both runs give **0.155065 m** at displayed precision, 0.035065 m above the 0.12 m ceiling. The failure message rounds to `South Dalí approach rise 0.16 m is outside the survey`. Even the modelled foot comparison gives 0.120904 m, just above the limit before rounding. Neither substituting that point nor rounding first is a valid fix.

[door-sills.ts](../../../../src/door-sills.ts) defines a 0.08 m target relative to terrain at the foot. At t=0.6 that would be 0.491087 m before the surface offset, below the terrain at 0.532071 m. The non-negative approach correction clamps to zero. At 11.2 the approach has already ended. Both samples get 0.212 m from the datum adjustment plus 0.06 m from reference ground. The passage override does not alter either result. Thus the terrain difference survives unchanged. A successful `check_levels.py` validates other constraints and cannot clear this browser assertion.

## Handoff

* **Shared model and survey** · Keep the discrepancy open with the door-sills owner. Tie the arch landing, grooved strip and asphalt one metre out to a single level run. From the asphalt facing the Jorge arch, include both flared kerbs and a staff on the strip. Repeat looking out from the landing. Resolve the sample definition and terrain clamp together, then retest the original assertion, visible surface and collision in each direction. [#143](https://github.com/daveyboyc/villacana-venture/issues/143) tracks browser reliability separately.
* **Pilot** · [#385](https://github.com/daveyboyc/villacana-venture/issues/385) can assess the W1–W2 link independently. Keep the inverted Eva–Patricia footpath record and capacity checks open. [#389](https://github.com/daveyboyc/villacana-venture/issues/389) and [#131](https://github.com/daveyboyc/villacana-venture/issues/131) must reconcile the southern extent before using this approach. No new span, verified route or change to Roam is included.
