# Ramp foot at the south pool arch · #674

The flagstone ramp met the Pintor Dalí asphalt with a 0.27 m jump and a strip of green backing between them. [IMG_2985](../../../public/photos-ref/IMG_2985.jpg) and [IMG_2986](../../../public/photos-ref/IMG_2986.jpg) show a level concrete strip with three grooves.

**Cause.** Base draws the ramp, arch and asphalt 0.272 m above the survey (`daliSurface` in `data/door_sills.json`). Afterlight used that lift for the asphalt and left it off the ramp.

**Change.** The ramp and the west end of the arcade floor use the same lift. The grooved strip is drawn between the kerbs and laps 4 cm onto the road. The garden beside the kerbs returns to its own ground level. The house block, its openings, the gate and the asphalt are unchanged. No shared data or Base geometry changed.

| | Before | After |
|---|---|---|
| Looking down at the foot | ![](before-low.jpg) | ![](after-low.jpg) |
| Walking out | ![](before-out.jpg) | ![](after-out.jpg) |
| Coming back | ![](before-back.jpg) | ![](after-back.jpg) |
| From the road, left of the kerb | ![](before-side.jpg) | ![](after-side.jpg) |

**Measured.** `pilot_L3.cjs` now starts on the asphalt and samples every centimetre from 9.5 to 11 m at five positions across the ramp. The largest step at the foot is 0.274 m on the old code, which fails, and 0.002 m on the new.

**Estimates.** The strip's depth and groove positions come from Base and are not surveyed. The arcade floor now falls about 0.13 m from the arch to the lawn. It rose 0.14 m before. No level survey covers the inside of the passage. The lawn left of the ramp is still drawn where the photos show parking. That belongs to the parking issues #678 and #684.
