# NP1 · Afterlight replay for #627

[Survey](../README.md) · [Diagnostic](../../../../scripts/check_np1_627.cjs) · [Keyboard data](keyboard.json) · [Emulated touch data](touch.json)

## Observed in the model

The probe at `c7d6f5b` passed all ten round trips on each input in Chromium 156.0.8078.79 with Mesa software rendering (`GALLIVM_PERF=nopt`). Both flights climbed from grade through 0.15 and 0.30 m to the 0.45 m patio, then descended in reverse order. Main and west returns finished within 9.2 cm and 1 cm of the respective starts. The lawn and lane stayed level. No sampled position was blocked, and neither run reported browser or request errors.

The straight NP6 line to (−164, 25) stopped at the pier. The main stair line to (−164.0694, 26.1912) passed. Keyboard retreat from the pier had the largest return offset, 24.07 cm. Both walls, the two house doors and the water boundary stopped movement as expected. The east door allowed a step to 0.60 m at its sill. The west approach stayed at 0.45 m. These results describe model collision only. Permission to use either flight remains unknown.

## Reproduce

From the repo root, use Vite and Chromium. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` if using a local browser.

```sh
npx vite --port 4627 --strictPort
# In another shell
PILOT_BASE=http://127.0.0.1:4627 node scripts/check_np1_627.cjs /tmp/np1
```

One touch-capable Chromium page opens `/afterlight?cam=NP6&q=performance&t=midday&hud=1&autostart=1`. Keyboard uses a 384 × 216 landscape viewport and touch uses 320 × 520 portrait. Both sets of walks run at midday. Each pair places the player once, drives forward with synthetic W or a thumbstick touch, coasts and backs up toward the start with S or the opposite thumbstick input. It adjusts heading for any sideways deflection before reversing. The app's own loop handles events, movement, collision, ground and camera updates. To reduce software rendering cost, the test skips draw calls during input sampling and while crouching into position. Set `DRAW_EVERY_FRAME=1` to draw while moving. All recorded views use the normal renderer. Frame timing affects endpoints and head sway.

A stair pass requires each of the three 0.15 m changes in order on ascent and descent. A stop requires a blocked target, movement toward it, slowing with a blocked point one collision substep (8 cm) ahead, and a clear retreat. Every route must return within 25 cm on its starting level. JSON records actual camera XYZ in metres, yaw, pitch and vertical field of view in degrees, ground, surface and remaining distance to each goal. Ground is the local walking level. The camera eases over steps.

## Capture index

The main flight is beside the gateway in [IMG_3170](../../../../public/photos-ref/IMG_3170.jpg). The planting in [IMG_3169](../../../../public/photos-ref/IMG_3169.jpg) obscures the approach. The west notch is a separate, more distant feature in [IMG_3167](../../../../public/photos-ref/IMG_3167.jpg). The raised views and low crouches are diagnostic viewpoints. NP6 faces the arched gate. The route labelled `gateway` repeats the [#605](../../coverage-605/north-pool/README.md) lane segment on its lawn side and ends short of the arch.

Compare the primary stair approaches and returns at standing eye height. The landing conceals the lower treads on the way back. In the supplementary golden views the camera was still rising from crouch at NP6 (1.51 m) and H8 (1.5983 m). For a matched NP6 comparison use the independent [midday](../independent/base-NP6-midday.jpg) and [golden](../independent/base-NP6-golden.jpg) views.

| View | Keyboard · midday | Keyboard · golden | Touch · midday |
|---|---|---|---|
| Main approach | [midday](keyboard-main-foot-midday.jpg) | [golden](keyboard-main-foot-golden.jpg) | [midday](touch-main-foot-midday.jpg) |
| Main return | [midday](keyboard-main-raised-midday.jpg) | [golden](keyboard-main-raised-golden.jpg) | [midday](touch-main-raised-midday.jpg) |
| Main close-up | [midday](keyboard-main-low-midday.jpg) | [golden](keyboard-main-low-golden.jpg) | — |
| West approach | [midday](keyboard-west-foot-midday.jpg) | [golden](keyboard-west-foot-golden.jpg) | [midday](touch-west-foot-midday.jpg) |
| West return | [midday](keyboard-west-raised-midday.jpg) | [golden](keyboard-west-raised-golden.jpg) | [midday](touch-west-raised-midday.jpg) |
| West close-up | [midday](keyboard-west-low-midday.jpg) | [golden](keyboard-west-low-golden.jpg) | — |
| NP6 gateway | [midday](keyboard-NP6-midday.jpg) | [golden](keyboard-NP6-golden.jpg) | — |
| H17 lawn | [midday](keyboard-H17-midday.jpg) | [golden](keyboard-H17-golden.jpg) | — |
| H8 deck | [midday](keyboard-H8-midday.jpg) | [golden](keyboard-H8-golden.jpg) | — |
