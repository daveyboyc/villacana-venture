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

**Measured.** `pilot_L3.cjs` now starts on the asphalt and samples every centimetre from 9.5 to 11 m at five positions across the ramp. The largest step at the foot is 0.274 m on the old code, which fails, and 0.003 m on the new.

**Independent review at `b2ac7c1a`.** The first round returned two faults, both repaired: a slot in the walking floor up to 7 mm wide at the joint, still 0.27 m deep, which centimetre samples had stepped over, and three shrubs by the house wall left 0.11–0.19 m above the ground. The shutters over the arch had also risen with the floor and are back at their own level. The walk test now takes half-millimetre steps across the joint and fails on that first version (0.276 m).

**Estimates.** The strip's depth and groove positions come from Base and are not surveyed. By eye, IMG_2283 and 2986 suggest a shallower strip (0.2–0.35 m, drawn 0.50 m) with grooves about 5 cm apart (drawn 11 cm). No camera is solved here, so the shared data is unchanged. The arcade floor now falls about 0.13 m from the arch to the lawn. It rose 0.14 m before. No level survey covers the inside of the passage. The lawn left of the ramp is still drawn where the photos show parking. That belongs to the parking issues #678 and #684.

**Recheck after merging main `6debd93d` (29 December 2026).** The ramp source did not conflict or change. The street lanterns from #764, the Picasso steps, the North Pool sides and the Middle Pool lamps came in with main. The extended south pool walk passes on the merged code and fails on unmodified main. All eight Afterlight walks, Layout (21 routes), the source checks and the scene scan (0 new or worse faults) pass. The earlier approval does not carry over. The review of the merged head is recorded on [PR #725](https://github.com/daveyboyc/villacana-venture/pull/725).
