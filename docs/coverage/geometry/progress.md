# Afterlight geometry by area

[Method and limits](README.md) · [All ranked candidates with gaps](gaps.csv) · [Route draft](https://github.com/daveyboyc/villacana-venture/pull/779)

Base and Afterlight at `40b50356ab17b603e2cda4f239fa7e592c7f5fc0`. Rows count candidates once. A gap means one or more parts fail the world envelope test. Zero gaps does not establish parity. Breaks are provisional segment or probe findings from #749 at `6dbd48f9907faa5c61fdba1dcdbd9045d397be94`.

| Area | Gaps / IDs | Inherited | Unverified IDs without detected gaps | Gap parts / parts | Draft breaks |
|---|---:|---:|---:|---:|---:|
| dali | 133 / 758 | 0 | 625 | 434 / 29290 | 46 |
| seaward-lanes | 4 / 284 | 0 | 280 | 4 / 31356 | 9 |
| eva | 2 / 35 | 0 | 33 | 2 / 5531 | 2 |
| north-lanes | 47 / 462 | 4 | 411 | 764 / 45141 | 7 |
| paseo | 5 / 77 | 0 | 72 | 15 / 42551 | 7 |
| whole-resort | 862 / 10867 | 0 | 10005 | 2977 / 696191 | 0 |
| picasso | 64 / 1926 | 0 | 1862 | 113 / 120669 | 0 |
| barraka-beach | 10 / 125 | 0 | 115 | 34 / 1543 | 0 |
| main-pool | 8 / 1988 | 0 | 1980 | 15 / 9565 | 0 |
| middle-pool | 6 / 40 | 0 | 34 | 48 / 304 | 0 |
| north-pool | 3 / 176 | 0 | 173 | 5 / 7062 | 0 |
| south-pool | 0 / 963 | 0 | 963 | 0 / 9769 | 0 |
| elena | 0 / 33 | 0 | 33 | 0 / 5897 | 0 |
| cervantes | 0 / 58 | 0 | 58 | 0 / 12157 | 0 |
| Total | 1144 / 17792 | 4 | 16644 | 4411 / 1017026 | 71 |

## Construction leads

Check both ends of each of these provisional internal street breaks before assigning a crossing. Access remains unknown.

- `path-route:dali` · 73.49 m · -172.55, 126.54 → -139.37, 192.11
- `path-route:dali` · 17.99 m · -137.47, 196.19 → -130.34, 212.71
- `path-route:patricia` · 33.92 m · -109.53, 129.07 → -80.62, 111.33
- `path-route:guillermo` · 57.24 m · -63.69, 54.75 → -33.92, 103.64

### #756

- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-1` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-1 · 11 / 32 parts flagged · -224.4, 4.5
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-5` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-5 · 12 / 51 parts flagged · -209.8, -4.2
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-8` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-8 · 6 / 51 parts flagged · -198.5, -10.3
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-7` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-7 · 4 / 38 parts flagged · -202.5, -8.3
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-3` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-3 · 0 / 40 parts flagged · -217.4, 0.7
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-6` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-6 · 0 / 34 parts flagged · -205.9, -5.9
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-2` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-2 · 0 / 51 parts flagged · -221.3, 2.4
- north-lanes · `base:juan_gris_west_patios.json:jg-west-patio-4` · area/juan-gris-west-patios/detail · juan-gris-west-patios/jg-west-patio-4 · 0 / 32 parts flagged · -213.8, -1.9


### #757

- whole-resort · `base:building:6465301UF1366N_part4` · addBuildings · building:6465301UF1366N_part4 · 1 / 1 parts flagged · 2.8, 27.5
- whole-resort · `base:building:6265401UF1366N_part4/edge/33/bay/0/storey/1/porch` · addPorches · BoxGeometry · 3 / 18 parts flagged · -126.1, 21.3
- whole-resort · `base:building:6265401UF1366N_part4/edge/42/bay/0/storey/1/porch` · addPorches · BoxGeometry · 4 / 18 parts flagged · -119.4, 32.6
- whole-resort · `base:building:6165501UF1366N_part4/edge/13/bay/0/storey/1/porch` · addPorches · BoxGeometry · 1 / 18 parts flagged · -208.9, -2.7
- north-lanes · `base:building:6165502UF1366N_part1/edge/1/bay/0/storey/0/opening` · addFacadeKit · facade-kit/facade-kit:shutter-window · 5 / 6 parts flagged · -201.6, -16.5


### #758

- whole-resort · `unresolved:part:dbe1fbfc3ca286453d9e4b15` · area/boundary-reference/structure · CylinderGeometry · 1 / 1 parts flagged · -138.8, 199.6
- dali · `unresolved:part:0ba7d0e682fd08607c5a7426` · area/boundary-reference/structure · CylinderGeometry · 1 / 1 parts flagged · -145.8, 185.1
- whole-resort · `unresolved:part:41a0c5775eab1d0d8520e0f8` · area/boundary-reference/structure · CylinderGeometry · 1 / 1 parts flagged · -143.6, 189.5
- whole-resort · `unresolved:part:6432c608b3f71bb82e1a76c1` · area/boundary-reference/structure · CylinderGeometry · 1 / 1 parts flagged · -140.8, 195.0
- whole-resort · `unresolved:part:6de9e82ef89cfeee0c157d2d` · area/boundary-reference/structure · CylinderGeometry · 1 / 1 parts flagged · -142.4, 191.8


### #759

- whole-resort · `unresolved:part:7e29888d1758cb24657d208b` · addGroundPlan · ground-plan/north-pool-lawn-hedge · 1 / 1 parts flagged · -177.8, 29.0


### #754

- whole-resort · `base:loira_north_outlines.json:loira-north-outlines` · area/loira-north-outlines/structure · loira-north-outlines/nilo-west-structure-outline · 126 / 375 parts flagged · -225.7, -145.9
- whole-resort · `base:lisa_shop_ne_outlines.json:lisa-shop-ne-outlines` · area/lisa-shop-ne-outlines/structure · lisa-shop-ne-outlines/macd-pool-canopy-outline · 57 / 472 parts flagged · -108.9, -187.1
- dali · `base:dali_street.json:dali-west-hedge` · area/dali-street/structure · dali-street-scene/dali-west-hedge/dali-west-hedge · 54 / 260 parts flagged · -184.3, 109.9
- dali · `base:dali_car_park_details.json:dali-car-park-details` · area/dali-car-park-details/detail · dali-car-park-details/dali-car-r0-b15/external-car-model/compact-hatchback-car-paint · 19 / 415 parts flagged · -165.0, 131.5
- dali · `base:dali_street.json:dali-house-lanterns` · area/dali-street/structure · dali-street-scene/dali-house-lanterns/dali-house-lanterns/dali-house-lanterns-post · 3 / 60 parts flagged · -182.4, 94.4


### #761

- north-pool · `base:north_pool_frontages.json:np-porch-dining-d` · area/north-pool-frontages/detail · np-porch-dining-d · 1 / 41 parts flagged · -167.4, 2.1
- main-pool · `base:main_pool_lawn.json:enrique-shop-front` · addMainPoolLawn · main-pool-lawn/enrique-shop-front/enrique-menu · 2 / 5 parts flagged · -39.5, 96.4
- whole-resort · `unresolved:part:7f784fc429ee281a502f44a1` · addMainPoolLawn · main-pool-lawn/enrique-lantana · 1 / 1 parts flagged · -29.6, 100.3
- whole-resort · `unresolved:part:8c977814992b700397596ffe` · addPoolAccess · BufferGeometry · 1 / 1 parts flagged · -5.9, 67.0
- whole-resort · `unresolved:part:6f329e2109c9da0c6e2ab410` · addPoolAccess · BufferGeometry · 1 / 1 parts flagged · -31.4, 105.6


### #762

- paseo · `base:barraka_frontage.json:barraka-lounge-garden` · addBarrakaFrontage · barraka-frontage/barraka-lounge-garden/barraka-lounge-rope · 2 / 55 parts flagged · 15.1, 118.7
- whole-resort · `base:objects.json:o34` · addProps · plant:palm · 1 / 3 parts flagged · -122.7, 82.0
- whole-resort · `base:objects.json:dali-strelitzia-4` · addProps · plant:bird_of_paradise · 4 / 4 parts flagged · -171.4, 108.2
- main-pool · `base:objects.json:main-pool-6` · addProps · plant:bird_of_paradise · 4 / 4 parts flagged · -4.3, 86.8
- whole-resort · `base:objects.json:o8` · addProps · plant:bird_of_paradise · 1 / 4 parts flagged · -178.0, 26.3

