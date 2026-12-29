# X3 · Calle Miguel de Cervantes east to Main Car Park & Calle Pintor Picasso

[#396](https://github.com/daveyboyc/villacana-venture/issues/396) · Branch `pilot/issue-396` · Base `pilot/afterlight-villacana` (`3882769d01038925b4e71b2a2b43f5376f2d8df9`) · Atomic marker `0d8dee86179e9ca1154be8308d0f4d018308602e` · **Provisional build (photographic review in progress)**.

## Scope & Continuous Route

Extends the shared `buildWorld` (`B0` / `E1`) continuous walkthrough east from the Calle Miguel de Cervantes `E1` handoff (`s123`, `(-88.964, 19.245)`) across Calle de Picasso, through the 4.0 m west-retaining-wall opening into the Main Car Park, around the circular palm & euphorbia island, south to the accessible bays / formal garden / bin store front, north out through the car-park entrance barriers onto Calle Bolivia & Calle Pintor Picasso, and south-east along the full 107.3 m long white car-park wall, bin store street face, Ormazabal substation, hotel lower wing, white 3-slit tower, 90 MILES forecourt, and 35.5 m concrete beach lane to the Paseo drain grate and blue-white bollard (`(26.90, 96.25)`), plus full two-way return without reloading or teleporting.

### Datum & External Joins

| Join / Landmark | World `(x, z)` m | Survey `y_MP` m | Pilot `y_B0 = y_MP - 0.54` m | Handoff & Ownership |
|---|---:|---:|---:|---|
| **E1–X3** (`Cervantes s123`) | `(-88.964, 19.245)` | `+0.247` *(E1 `+0.270`)* | **`-0.270`** *(blended over `s123..128`)* | Seamless paving & walkability handoff from `E1/plan.ts`; 23 mm survey delta blended over 5 m. |
| Cervantes × Calle de Picasso (`s135.5`) | `(-78.205, 12.832)` | `+0.215` | `-0.325` | T-junction with pebble bands, hatches, kerb lawn & pollarded tree (`IMG_3202`, `IMG_2444`). |
| Car-park west retaining wall gap | `(-74.340, 10.440)` | `+0.100` | `-0.440` | 4.0 m opening between `westRows` north/south spans into main car park. |
| Circular palm island | `(-55.90, 10.80)` | `+0.270` | `-0.270` | `r = 5.3 m`, `h = 0.18 m` white kerb, clipped hedge, tall palm & euphorbia (`IMG_3100`). |
| South accessible bays & azulejo steps | `(-55.2, 29.8) → (-42.7, 23.2)` | `-0.07 → -0.19` | `-0.61 → -0.73` | 2 accessible bays, kerb ramp, 2 blue-white triangular ceramic tile risers (`IMG_3097`, `3098`, `3189`). |
| **E2–X3** (`Calle de Picasso` south) | `(-55.381, 48.141)` | `-0.041` *(E2 `+0.088`)* | `-0.581` | Provisional footway stop; `E2` currently runs as standalone scene in `y_MP`. |
| North entrance gatehouse & barriers | `(-100.40, -66.20)` | `+1.392` | `+0.852` | Dual red-white barriers, plinth, gatehouse (`IMG_3131`, Google Street View Oct 2024 © Google). |
| Long east wall (N → S) | `(-91.4,-67.8) → (-35.7,23.9)` | `+1.24 → -0.44` | `+0.70 → -0.98` | Level top `y_MP = +2.57` (`y_B0 = +2.03`), height `1.33 → 3.01 m` (`IMG_3125`, `3129`). |
| Service road: bin door → substation | `(-33.03,22.28) → (-26,34)` | `-0.64 → -0.84` | `-1.18 → -1.38` | Flat `+0.12 m` west concrete footway, sliding green door, Ormazabal substation (`IMG_3123`, `3124`, `3105`). |
| Forecourt: white tower & 90 MILES | `(-16.4,54.7)` / `(-11.0,65.0)` | `-0.63` / `-0.93` | `-1.17` / `-1.47` | Tapered white tower (`top y_B0 = +9.06 m`, 3 slits + TV aerial), 90 MILES block (`IMG_3118`, `3119`). |
| **P2–X3** (`Beach lane mouth`) | `(27.15, 95.75)` / `(26.90, 96.25)` | `-2.000` | `-2.540` | Transverse drain grate, blue-white bollard, east red-coped terrace & cantilevered eaves (`IMG_2613`, `3067`). |

## Frozen Camera Views (`X3A`–`X3L`)

All views share the main `buildWorld` scene (no reloads), 62° vertical FOV, and 1.55 m eye height (except low seam check `X3L` at 0.38 m). Dynamic local shadow fitting in `src/pilot/main.ts` switches between two overlapping X3 shadow boxes (`X3_CARPARK_SHADOW` north/car-park and `X3_SOUTH_SHADOW` lower service road/beach lane) with hysteresis (`player.x > -95 || player.z < -25`, returning below `x < -103 && z > -15`) while keeping `sections.ts` `horizon` and `receivers` untouched so B0/Elena shadows remain bit-for-bit identical to baseline.

| Cam | Subject | World `(x, z)` m | Yaw° / Pitch° | Reference Photo(s) |
|---|---|---:|---:|---|
| `X3A` | Cervantes → Car park approach | `(-88.5, 19.0)` | `59° / -8°` | `IMG_2444` |
| `X3B` | Cervantes east reverse | `(-75.2, 11.0)` | `239° / -10°` | `IMG_3202` |
| `X3C` | Car park north entrance | `(-107.8, -61.9)` | `258° / -12°` | `IMG_3131` + Google SV `03` |
| `X3D` | Main car park palm island | `(-42.5, 22.0)` | `312° / -8°` | `IMG_3100` |
| `X3E` | South accessible bays & garden | `(-56.0, 21.5)` | `168° / -12°` | `IMG_3097`, `3098`, `3189` |
| `X3F` | Bin store front & 4F hotel | `(-48.5, 20.8)` | `94° / -6°` | `IMG_3099` |
| `X3G` | Calle Pintor Picasso long wall | `(-36.2, 15.3)` | `326° / -5°` | `IMG_3125`, `3129` |
| `X3H` | Bin door, recess & substation | `(-25.0, 32.5)` | `308° / -8°` | `IMG_3124`, `3123` |
| `X3I` | Service road SE toward sea | `(-31.5, 26.5)` | `145° / -6°` | `IMG_3105`, `3106` |
| `X3J` | Forecourt, white tower & 90 MILES | `(4.5, 70.5)` | `315° / -5°` | `IMG_3118`, `3119` |
| `X3K` | Beach lane mouth looking NNW | `(27.6, 98.1)` | `321° / -11°` | `IMG_2613`, `3067` |
| `X3L` | Low oblique E1–X3 seam (`s123`) | `(-89.8, 19.7)` | `59° / -24°` | `IMG_2444` (construction check) |

## Provisional Estimates, Confidence & Open Evidence Gaps

- **Solved cameras:** 0 solved in `picasso` (`data/photo_poses.json`). Every X3 feature is **`estimated`** or **`inferred`** (zero measured `placement-verified-by` edges). All registry footprints in `public/map/skeleton.json` are preserved unchanged.
- **Privacy & safety compliance:** All villa resident plaques and parked car number plates are strictly blank; scenes are unoccupied; public municipal/community/commercial signs (`CALLE DE PICASSO`, `CALLE DE JUAN GRIS`, `P`, `EXTINTOR`, `RUBBISH COLLECTION`, `COMUNIDAD VILLACANA / OFICINAS`, `90 miles`) use clean procedural signage; no glass barriers, substitute pool fences, or invisible perimeter walls; original photos stay out of Git.
- **Documented provisional / inferred spans (reversible until ground photos arrive):**
  1. `Calle de Picasso` (`picasso-access`) step+ramp flights (`picasso_path_steps.json`), west retaining wall coping/finish (`picasso_west_lawn.json`), and 17 west front patios (`picasso_front_patios.json`, style inferred from `IMG_3196`).
  2. North & central car-park interior bay layout, parked-car fleet, and inner face of the long east wall (no interior north car-park photo; aligned to Esri zoom-19 aerial & `picasso_car_park.json`).
  3. Formal parterre centre fountain & lower courtyard south-east of the community office (`IMG_3184` covers NW corner only).
  4. Bin-yard interior far wall depth (~7 m apparent in `IMG_3103` vs 8.8 m traced) and recessed light-well behind the low white service-road box.
  5. 90 MILES lower front (`6364501UF1366S_part4`), forecourt east enclosure, and middle stretch of the 35.5 m beach lane.
  6. Google Street View (`03, 04, 06–08`, Oct 2024) and 3D top-down (`05`, 2026) used as reference for north car-park entrance geometry (*Imagery © Google*).

## Reproduce & Verify

```sh
node --test scripts/pilot_X3_test.cjs
PILOT_BASE=http://localhost:4731 node scripts/pilot_X3.cjs docs/reviews/pilot/X3/views midday
PILOT_BASE=http://localhost:4731 node scripts/pilot_X3.cjs docs/reviews/pilot/X3/views golden
REVISION=$(git rev-parse HEAD) LIGHT=midday FPS=1 node scripts/pilot_X3_tourist.cjs ../x3-midday
REVISION=$(git rev-parse HEAD) LIGHT=golden FPS=1 node scripts/pilot_X3_tourist.cjs ../x3-golden
```

## Review Cycles & Visual Scorecards

_Populated after live preview build and independent A, B, V, and C reviews._
