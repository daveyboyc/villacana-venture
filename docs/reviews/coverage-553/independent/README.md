# Independent visual and device check · #553

I used a detached checkout of `d40a8604` on port 4653. Against main `5a50a8ad`, the runtime, registry, access rules, saved camera handling and confidence data are unchanged. The same runtime supplies the before and after baseline. These captures come from a separate browser run. No geometry or source code was edited.

I opened the [six Elena controls](../../elena-standard/standard.jpg), three local 1200 × 1600 originals and the [saved note](https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes/2026-12-24T20-23-47Z_elena-north_fklb) with its two screenshots. H1 and H9 show the depth and separation of openings and mats. H2 isolates the red ramp and stair nosings. H12, H11 and H6 show the corner lettering, transitions between beds, kerbs and drain, and individual tree limbs and shutters.

| Source | Base Layout | Base Details | Afterlight at midday |
| --- | --- | --- | --- |
| [IMG_2444](../../../../public/photos-ref/IMG_2444.jpg) · X3A | ![Layout](X3A-layout.jpg) | ![Details](X3A-details.jpg) | ![Approach](X3A.jpg) |
| [IMG_3202](../../../../public/photos-ref/IMG_3202.jpg) · X3B | ![Layout](X3B-layout.jpg) | ![Details](X3B-details.jpg) | ![Reverse](X3B.jpg) |
| Elena north note | ![Layout](note-layout.jpg) | ![Details](note-details.jpg) | ![Note](desktop-note.jpg) |
| H9 doorway control | ![Layout](H9-layout.jpg) | ![Details](H9-details.jpg) | ![Doorways](H9.jpg) |

Base used the Inspect comparison camera on daylight, ambient occlusion disabled, eye 1.62 m above its own floor. Afterlight used Performance. The 800 × 450 desktop view has a 62° vertical field of view, including [H1](H1.jpg) whose authored metadata says 65°. The 390 × 844 touch viewport uses 78°. Both use DPR 1. The legacy note uses 70°, 1440 × 652 and a positive-down pitch, so I preserved the sightline by using −6° in Afterlight. This replays the pose, without reproducing the old framing or resolving the note.

## What the cameras show

* **X3A** at (−88.5, 19), yaw 59°, pitch −8°. The white planter, dark hedge, pollard, downpipe, barred opening and parking lamp are identifiable. The lane is much darker than IMG_2444. The clipped greenery and distant trees have less variation.
* **X3B** at (−75.2, 11), yaw 239°, pitch −10°. The lamp base, paving insets, covers, lawn, pollard and candelabra read in the expected order. The [crouched inspection](corner.jpg) at (−81.9, 15), yaw 271°, pitch −17°, camera Y 0.719 m, shows the closed planter corner and hedge resting within the paved edge. The white base ends while the hedge continues along the lawn. IMG_3202 shows white below the return. Keep that extent open and estimated. The lawn furniture and shutter detail also fall short of the original. Neither image fixes the dimensions.
* **Eva and middle pool** in [IMG_2340](../../../../public/photos-ref/IMG_2340.jpg). The open gate should frame the paved path, clipped hedge, foliage, ladder and ring. At the transition the desktop shows a leaf of the gate but the view beyond is bare grass. On the narrower touch view the gate itself is outside the frame. The pool, paths and ring pop into view after the switch. A visibly abrupt change and the loading veil both fail continuity, despite successful movement.

| Input | Before crossing | Pool side | Return | Look | Reopened note |
| --- | --- | --- | --- | --- | --- |
| Keyboard | [Eva](desktop-eva.jpg) | [Pool](desktop-pool.jpg) | [Eva](desktop-return.jpg) | [Right](desktop-look.jpg) | [Elena](desktop-note.jpg) |
| Touch emulation | [Eva](touch-eva.jpg) | [Pool](touch-pool.jpg) | [Eva](touch-return.jpg) | [Swipe](touch-look.jpg) | [Elena](touch-note.jpg) |

## Verification

The final reviewed candidate is `59c44ae4bdbfe5c19164e2c3122c4af1c9a3b9c2`. The only script difference since the independent run began was adding legacy note metadata. The browser inputs did not change. I ran the four view fixtures and five X3 checks, then verified the frozen report with `node scripts/coverage/views.cjs --check --out docs/coverage/views/baseline.json`. All passed. Against separate copies of the report I shifted X3A by 10 cm, pointed X3B at a nonexistent file, rotated the touch note by 1° and reversed one trip. Each produced its own failure. The untouched report had no errors. Recomputing nearest-rank p95 from the raw intervals reproduced all six reported trip values. Every one of the 12 legs recorded a loading veil. Trip 1 on touch reached 205,992.4 ms despite p95 of 18,427.8 ms.

I used a separate Playwright harness with Chromium 156.0.8078.79, ANGLE GL/EGL and Mesa on the shared Linux host. One real-input round trip per profile supplemented the recorded three. From E2 local (−16.25, 0), world (−114.480, 82.777), yaw 239.63°, pitch −10°, I held W and then S, or touched the upper and then lower stick. I released on transfer. Neither return used a reset. Afterward I held Right or swiped the right side. The centreline was walkable at stations −16.25, −14 and −12. The world rejected offsets ±1 m and ±2 m at each station in both profiles. This samples the adjacent boundary only.

| Profile | Cold load to two frames | Pool X,Z | Return X,Z | Veil out / back | Turn to | Peak sampled JS heap |
| --- | ---: | --- | --- | --- | ---: | ---: |
| Desktop | 31.611 s | −115.531, 83.393 | −114.674, 82.891 | 73.545 / 0.409 s | 255.10° | 262 MiB |
| Emulated touch | 12.662 s | −115.527, 83.390 | −114.312, 82.671 | 51.402 / 0.248 s | 253.66° | 264 MiB |

Both endpoints were walkable in each direction. Ground Y changed from 0.06 to 0 and back. The visible loading class duration excludes any stall after removal. The independent desktop cold load exceeded the provisional 28.813 s software threshold. Shared CPU load varied during this run, so repeat in isolation before attributing the difference to scene performance. No physical device was measured. The short desktop tap remains a separate open observation.

## Camera checks and verdict

The following X, Z and yaw values matched in both cameras. Base pitch matched the requested value. The measured Afterlight pitch includes slight head movement. Different local height references prevent reading Y differences as measured construction errors.

| View | X, Z | Yaw | Pitch requested / observed | Base Y | Afterlight Y |
| --- | --- | ---: | --- | ---: | ---: |
| X3A | −88.5, 19 | 59° | −8° / −7.95° | 1.923 | 1.345 |
| X3B | −75.2, 11 | 239° | −10° / −10.02° | 1.830 | 1.232 |
| H9 | −158.1, 42.68 | 330.29° | −13° / −13.11° | 2.661 | 2.031 |
| Saved note, desktop | −155.195, 34.840 | 179.4° | −6° / −6.04° | 2.354 | 1.622 |
| Saved note, touch | −155.195, 34.840 | 179.4° | −6° / −6.11° | — | 1.624 |

The note reopened on both profiles, showing the arch, steps, red ramp and lamp. Planting and entrance details still differ between Base and Afterlight. Base H9 was a single pale colour in Layout and Details even with the requested camera. It remains unverified. Afterlight H9 resolves the recessed doorways and mats. At X3A the Base planter, paving and wall survive. Details adds hedge, bars, downpipe and lamp. A black background strip remains by the parking area. The [Inspect lighting probe](sun-details.jpg) reported Afterlight but looked identical to daylight and did not confirm the full finish. X3B shows black gaps by the foreground edges and extra steps on the right. No page errors or failed image requests were observed.

**Pass for the #553 audit.** The controls preserve the unchanged runtime and reliably expose the observed photo discrepancies. Existing Base coverage survives this tooling change. Full parity remains unverified. The X3 return and Eva crossing fall short of Elena finish. The crossing passes movement and fails continuity. This grants no placement, device or area approval.
