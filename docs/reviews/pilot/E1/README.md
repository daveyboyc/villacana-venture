# Cervantes east through Alberto

[#386](https://github.com/daveyboyc/villacana-venture/issues/386) · [Draft #436](https://github.com/daveyboyc/villacana-venture/pull/436) · builder A1 · base `03a73ccdbd3452407ec6e368852a650e3ad835d8` · provisional route excluded from verified totals.

## Read the street from west to east

[Esri aerial, skeleton and proposed limits](plan.jpg). Stations use the W1 normalized frame from (-194.62, 82.22), eastbound heading 59.2°, offsets positive south. The B0 painted stub reaches s71.706, o+0.05. Its former walking limit at s64.2 now overlaps E1. The 1.90 m visual strip includes shoulders. The closest southern registry frontage at s97.60–108.61 lies at o+0.86. A foundation closes the vertical gap down to the new grade. No registry footprint changed. The legacy ground plane has a single local inset occupied by E1 verges and the lane substrate. No additional shader table slots.

| Join | x, z in m | Pilot floor | Crossing and ownership |
|---|---|---|---|
| B0–E1 s71.70 | −133.030, 45.510 | 0 | 1.12 m movement envelope west, 1.22 m east. A narrow aggregate break covers the change from the B0 grid. South wall at o+1.25. |
| Alberto crest s91.20 | −116.280, 35.526 | 0 | Slope on south, north steps split at o−0.02. North bed and south wall end at s93.6 and s93 respectively. |
| Alberto foot s93.60 | −114.219, 34.297 | −0.27 | Square clay, 0.40 m pitch, origin s93.60 o−0.02. First aggregate band. |
| E1–N4 s95.60 o−2 | −113.525, 31.555 | −0.27 | Heading 329.2°. E1 owns crossing and 2 m wide mouth from s94.6 to 96.6. Movement s94.85–96.35 ends 0.24 m short. N4 takes north continuation, no current through link. The skeleton ends on the centreline at s95.84. |
| Octagons s96.60 | −111.642, 32.761 | −0.27 | Second aggregate band. Origin s96.6 o−0.20, pitch 0.40 m. West-to-east phase estimated. |
| E1–Picasso limit s123 | −88.964, 19.245 | −0.27 | Collision stops at s122.65. s123–128 is sightline context only, to be replaced by the Picasso owner. Private steps stay closed. |

## Sources and limits

* [IMG_2448](../../../../public/photos-ref/IMG_2448.jpg) and [2449](../../../../public/photos-ref/IMG_2449.jpg) face uphill west. Two white risers with aggregate noses on the right, ramp on the left. Square landing between two transverse bands. [Alberto source](../../../../data/cervantes_alberto_steps.json) sets the tread offsets 0.45 and 0.95 m from the foot. Survey fixes the rise better than the exact break points.
* [IMG_2446](../../../../public/photos-ref/IMG_2446.jpg) looks across the north grass to a ramped kerb and closed garden door. [2442](../../../../public/photos-ref/IMG_2442.jpg) and [3203](../../../../public/photos-ref/IMG_3203.jpg) show the seat, brick treads, meter hatch and branching cacti. [3202](../../../../public/photos-ref/IMG_3202.jpg) is Picasso context. [Structure](../../../../data/cervantes_east_structure.json), [beds](../../../../data/cervantes_lane_edges.json), [garden](../../../../data/cervantes_east_details.json) and [south doors](../../../../data/lane_walls.json) give estimated offsets. The lawn starts at the paving edge to avoid covering the outer 0.23 m. Keep the additional flight near s114 unasserted. The seat flight rises north from o−0.95 at s119.42–120.18. Three assumed 0.15 m steps end at local +0.18. That rise is unsurveyed.
* [PNOA 2020–21 centre and lateral samples](../../cervantes-lane-edges/survey-profile.txt) from the 1 m ground model, interpreted with [the lane review](../../../CERVANTES_LANE_EDGES.md) and [photo levels](../../../../data/levels_survey.json). Centre s90,91,92,93,94,95 reads +0.54, +0.51, +0.48, +0.37, +0.28, +0.27 relative to middle pool. B0 zero corresponds locally to +0.54. Two 0.135 m risers pass through −0.135 to −0.27. The adjacent ramp falls 0.27 in 2.4 m. This approximates a rise of 0.22–0.32 m. The flat continuation is 0.05 m high at s119 and 0.09 m high at s123. The archived profile was used because lidar_check.py grid requires an exported model and local survey tiles. No new survey.
* [Inspect Layout and Show details comparisons](../../cervantes-lane-edges/) and [coverage](../../../../public/photo-coverage.json) checked against the full repository web copies. No camera solution for the target views. ELENA-ROOF-2026-11-17 and IMG_2205/2220/2358 constrain other features. Originals unavailable here. Approximate uncertainty 1 m along, 0.2 m across. No held-out residual, placement edge or photographic acceptance. E1 needs calibrated views from the crest facing east across both bands and from directly opposite the seat showing the upper landing. The concealed south return, extra flight, distant facades and garden density remain open for E1. No inferred public exits.

## Reproduce

Run Vite on 4811. Use `PILOT_BASE=http://localhost:4811` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium`. Run `python3 scripts/pilot_E1_map.py`, `node scripts/pilot_E1_route.cjs` and `node scripts/pilot_E1.cjs docs/reviews/pilot/E1 midday`. For baseline, point the capture script at the base server and append `before`. Station and offset in metres, compass yaw, pitch, 62° vertical field, still eye height 1.55 m except low views. Chromium software rendering measures correctness only.

| View | Pose | Before | After |
|---|---|---|---|
| [E1 approach](https://daveyboyc.github.io/villacana-venture/pr-436/pilot.html?cam=E1) | 89, 0, 59°, −22° | [Stub](before-approach.jpg) | [Ramp](after-approach.jpg) |
| [E1R uphill](https://daveyboyc.github.io/villacana-venture/pr-436/pilot.html?cam=E1R) | 97, 0, 239°, −20° | [Ground](before-reverse.jpg) | [2448](after-reverse.jpg) |
| [E1S seat](https://daveyboyc.github.io/villacana-venture/pr-436/pilot.html?cam=E1S) | 122, 0.48, 259°, −21° | [Ground](before-seat.jpg) | [3203](after-seat.jpg) |
| Low | 94.8, 0.35, 254°, −31°, 0.41 m | [Ground](before-low.jpg) | [Noses](after-low.jpg) |
| B0 | 69, 0, 59°, −25° | [Stub](before-join.jpg) | [Join](after-join.jpg) |
| Lawn | 97, 0.25, 39°, −12° | [Ground](before-lawn.jpg) | [2446](after-lawn.jpg) |
| Downward | 120.6, 0.32, 301°, −45° | — | [Private treads](after-down.jpg) |
| Oblique | 97.6, 0.38, 246°, −21°, 0.28 m | — | [Octagon transition](after-seam.jpg) |

Reviewer A (accuracy) passed provisional coverage at 3ec1926 and constructed layout, levels and filler at d58ec2f. No generic instance closed the crossing. After review the corner bed follows separate crest and tread stations, the lane shader uses a single metric frame, and upper verges meet existing foundations.
