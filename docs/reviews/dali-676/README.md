# From Eva to the Calle Patricia ramp

[Issue #676](https://github.com/daveyboyc/villacana-venture/issues/676) · [PR #744](https://github.com/daveyboyc/villacana-venture/pull/744) · [Eva turn](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2E&pose=-164.08363,122.7668,154,-42) · [Dalí road](https://daveyboyc.github.io/villacana-venture/afterlight?cam=D2R&pose=-174.11664,123.39781,154,-9)

**Keep #676 open.** The historical gap was between an older model edge and a mapped lane. Today's Base landing reaches that lane in plan. The survey samples used for the ramp height are elsewhere. Afterlight still stops near Eva. Preserve the Eva turn, raised parking, island, drain and private thresholds. This investigation changes no geometry, permissions or grades.

[Inspect the ramp](independent/patricia/README.md) · [Independent review and both lights](independent/README.md) · [Reproduce both approaches](replay/README.md) · [Trace the Eva turn and return](replay/routes.json)

## Where the 3.7 m came from

Run `node docs/reviews/dali-676/mouth.mjs` after `npm ci`. The [probe](mouth.mjs) uses [Base's kerb frame](../../../src/door-sills.ts), with metres along Dalí towards Jorge (`s`) and across towards the houses (`c`). It inverts the rounded axes of `kerbPoint`. The coordinates below describe the model at `c169cf4`. The probe returned identical measurements at the `4709dfc` integration. The [street map](../../../data/street_layout.json) gives only about 1–2 m precision.

| Landmark | Station s | What to compare |
|---|---:|---|
| [Old end of the band](https://github.com/daveyboyc/villacana-venture/blob/cb1dba4cf933305ffd2842a8e4bbd830f598c4a0/data/door_sills.json) | 25.950 | [#93](https://github.com/daveyboyc/villacana-venture/pull/93) stopped by the old bay tip. The road start projects 3.804 m farther along the frontage. |
| [Current hatch and ramp](../../../data/door_sills.json) | 27.580–28.200 and 28.200–30.700 | [#375](https://github.com/daveyboyc/villacana-venture/pull/375) extended the paving. The old length now marks the beginning of the landing blend. The ramp descends from c 0.25 to 2.05. |
| Start of Calle Patricia, X −151.61, Z 154.91 | 29.754 | c 3.847 falls on the landing (2.05–4.85). The start is 0.304 m south along the frontage from the ramp midpoint at s 29.450. The two centres differ. |
| [First edge of the southern bays](../../../data/dali_cervantes.json) | 32.545 | The active `parking.bayRings[2]` starts beyond the ramp. The legacy `parking.ring` retains the old tip. |

The old band ends before the lane-start station. The current landing includes the lane start. Moving the ramp 3.7 m would apply the historical difference twice. This check gives no photographic placement approval.

## The stop near Eva is a different problem

The [#558 patrol, “Down from Eva”](../../coverage/areas/dali/README.md) stopped at X −163.2796, Z 124.0839. That point is at s −3.026, c 7.330. Its perpendicular projection falls 32% along the [straight leg after the Base curve](../../../data/eva_west_frontages.json), at c 2.710. The **4.619 m lateral distance** to that centreline exceeds the 1 m half-width of the [Base strip](../../../src/eva-west-frontages.ts). This compares one player position to one line. It gives neither the length of a missing path nor a surveyed shift. Trace the whole turn around the island before extending the tiles.

## A separate height conflict

The [levels record](../../../data/levels_survey.json) for `dali-patricia-mouth-ramp` puts its pin at X −147.0, Z 167.2. The nearest point on the Base ramp rectangle is **12.108 m away**, beyond the stated 3 m accuracy. The probe checks this mismatch and uses the model ramp centre as a control, with zero distance to the rectangle. Both terrain comparison points project to s 42.70–42.87. Their 0.207 m rise fits the recorded 0.20–0.30 m range, which explains why [the level check](../../../scripts/check_levels.py) can pass.

Sampling `siteY` plus the Base door-sill ground correction 1 cm inside each end of the descent gives drops of **0.133, 0.092 and 0.105 m** at s 28.35, 29.45 and 30.55. These are model ground samples. The [2 m terrain grid](../../../data/terrain.json) cannot resolve every edge of a 1.8 m ramp. Check the photo-backed location and sample the actual section before using a height in either scene. The [December fix](../../../data/discrepancies.json) reversed the old +0.12 m path assumption. The photo loop still requires evidence for `dali-eva-patricia-footpath-inverted`.

## Field guide for the existing [retaining kerb request](../../../data/photo_requests.json)

All nine linked full-size repository images need camera solves. They establish feature order and relative levels. Use overlapping public-side views with a measured tile or kerb width for scale.

1. **Eva curve.** [2552](../../../public/photos-ref/IMG_2552.jpg) and [2704](../../../public/photos-ref/IMG_2704.jpg) show the red cross drain, rounded white kerb and lamp with camera. From the opposite side of the turn include both drain ends, the lamp base and the first straight tile joints.
2. **Marta.** [2291](../../../public/photos-ref/IMG_2291.jpg) identifies the signed arch and its own threshold drain. [2292](../../../public/photos-ref/IMG_2292.jpg), [2556](../../../public/photos-ref/IMG_2556.jpg) and [2703](../../../public/photos-ref/IMG_2703.jpg) tie the side path to the sloping grass and flat cover. [2558](../../../public/photos-ref/IMG_2558.jpg) shows the change to a narrow planted bed below the white parking edge. Take low side views across the grass end and bed with asphalt and tile levels together.
3. **Patricia.** [2701](../../../public/photos-ref/IMG_2701.jpg) and [2293](../../../public/photos-ref/IMG_2293.jpg) show the angled green hatch, five tiles across, transverse grate and lamp. Capture both kerb feet and the hatch from two separated positions. Include the bay stripe and wall corner, then reverse from the lane towards the parking edge where permitted. Tie the grate to the same corners and measure the vertical fall.

Keep the Patricia-to-Jorge continuation under [#677](https://github.com/daveyboyc/villacana-venture/issues/677) and the Silvia crossing under [#644](https://github.com/daveyboyc/villacana-venture/issues/644). Before construction, check the current Base landing and both approaches against new evidence, then repeat both directions and the private-boundary controls.
