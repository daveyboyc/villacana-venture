# Calle Elena · planter at the north steps

[Note 3313](https://github.com/daveyboyc/villacana-venture/tree/2a6394db/feedback/play-notes/2026-12-28T23-06-19Z_elena-north_3313) marks the gap at the end of the bed beside the covered walkway. The generated white kerb stopped at the front of the bed, leaving brown ground exposed between it and the pier. [IMG_3173](../../../public/photos-ref/IMG_3173.jpg) shows the low white edge reaching the pier and grey paving alongside the terracotta. [IMG_2517](../../../public/photos-ref/IMG_2517.jpg) provides the reverse angle. The grey strip at the foot of the steps remains visible.

A short white return meets the existing pier behind the kerb. The model uses a provisional 120 mm width, 200 mm height and 250 mm length including roughly 18 mm inside the pier. The photographs do not resolve those dimensions. The pier, lane, steps, planting, ground material and walking limits are unchanged. The open photo request `elena-north-portal-pier` still applies to the precise alignment.

## Checking the repair

Run `node scripts/test_elena_planter.cjs` from the repository root. It casts vertical rays onto the painted repair mesh at three stations, checking the low edge, higher pier and lane clearance. The top of the pier trim projects beyond the pier base.

For the paired captures, use [pilot_H1.cjs](../../../scripts/pilot_H1.cjs) with the phone viewport set to the uploaded PNG size of 753 × 1295. Add the following rows to worldViews and use their vertical fields of view in fovs. Use NORTH_REVIEW=1, PHONE=1, PATIO=1, FOLIAGE_STATS=1, QUALITY=performance, VIEWS=marked,detail,reverseGap and TIMES=midday,golden. X, Z and eye height are metres. Angles are degrees.

| View | X | Z | Yaw | Pitch | Eye | FOV |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| marked | −153.79171857566726 | 36.53220426356646 | 170.619 | −24.851 | 1.6188138335764133 | 78 |
| detail | −153.79171857566726 | 36.53220426356646 | 180 | −22 | 1.05 | 38 |
| reverseGap | −152.5 | 40.9 | 333 | −38 | 1.62 | 68 |

See [PR #724](https://github.com/daveyboyc/villacana-venture/pull/724) for the independent review and deployment record. The earlier build is 523ffb5. The camera pose uses the saved position and viewing direction rounded to a thousandth of a degree.

## Performance preset · matched cameras

The return adds ten triangles to the painted batch. Draw counts matched across all six pairs. These software renders cannot measure sustained phone frame rate.

| View | Before | After |
|---|---|---|
| marked-midday | ![before marked-midday](before-marked-midday.jpg) | ![after marked-midday](after-marked-midday.jpg) |
| marked-golden | ![before marked-golden](before-marked-golden.jpg) | ![after marked-golden](after-marked-golden.jpg) |
| detail-midday | ![before detail-midday](before-detail-midday.jpg) | ![after detail-midday](after-detail-midday.jpg) |
| detail-golden | ![before detail-golden](before-detail-golden.jpg) | ![after detail-golden](after-detail-golden.jpg) |
| reverseGap-midday | ![before reverseGap-midday](before-reverseGap-midday.jpg) | ![after reverseGap-midday](after-reverseGap-midday.jpg) |
| reverseGap-golden | ![before reverseGap-golden](before-reverseGap-golden.jpg) | ![after reverseGap-golden](after-reverseGap-golden.jpg) |
