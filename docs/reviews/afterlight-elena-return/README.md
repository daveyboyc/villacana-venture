# Calle Elena gate and north pool lifebuoys

[Afterlight #526](https://github.com/daveyboyc/villacana-venture/pull/526) · [Gate from the lawn](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=golden&pose=-164.26,19.21,149.37,-17) · [North deck](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&t=midday&pose=-169.50,17.1183,266.74,-15)

The first inspection ran on the former pilot draft. The current scene has different walls, planting and paving. We captured a fresh baseline on main at `716f5f3d` and used the same route and renderer on both builds.

## A · Golden hour

| View | Before | After |
|---|---|---|
| Looking out at the homes, frame 37 | ![Houses before](out-before.jpg) | ![Houses after](out-after.jpg) |
| Looking back at the gate, frame 75 | ![Gate before](gate-before.jpg) | ![Gate after](gate-after.jpg) |
| Wider independent check from the lawn | ![Lawn before](lawn-before.png) | ![Lawn after](lawn-after.png) |

[IMG_2974](../../../public/photos-ref/IMG_2974.jpg) and [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) show the approach, white plaster and stone. [IMG_3169](../../../public/photos-ref/IMG_3169.jpg) shows the lawn from the pool side. They do not set a golden-hour brightness target. The strength and spread of reflected light are estimates.

The first pass reduced the light but left the straight edges of the lane visible on the walls. The second uses the distance from the paving to soften that edge at low sun. The hall, sun settings and camera controls are unchanged.

| Golden-hour observation | Current main at capture | Revised |
|---|---:|---:|
| Homes in shade, frame 37 | 34 | 57 |
| Gate plaster, frame 75 | 205 | 169 |
| Adjacent recessed plaster, frame 75 | 92 | 117 |
| Shaded stone brightness ratio, frame 41 | 6.40× | 1.89× |

The first three rows are median 8-bit greyscale values from the same JPEG rectangles in both runs, including exposure adaptation. The pixel bounds are (77,29)–(117,54), (124,25)–(141,40) and (49,25)–(63,40), excluding the right and bottom edges. The last row divides linear luminance at E4.50 by E3.00 before exposure. Both paving samples remained in shade. This comparison measures the steep transition on this version of the path. The robot’s built-in fork test covers a different pair of stations.

## B · Crouched pass at the east ring

| Before | After |
|---|---|
| ![Near plane cutting through the lifebuoy](ring-before.jpg) | ![Camera staying outside the lifebuoy](ring-after.jpg) |

At simulation tick 2996 the original view cuts through the rim. The changed player has already started moving around it. These are time-matched samples, so the camera positions differ. [IMG_2204](../../../public/photos-ref/IMG_2204.jpg) and [IMG_2205](../../../public/photos-ref/IMG_2205.jpg) give deck context. Ring locations, water, ladders and visible meshes are unchanged. The movement check follows the full projected rim with clearance for the walker. The post still guards the back. The player checks any deflected step against the rest of the world.

Five offsets (−45, −35, 0, +35 and +40 cm) crossed the gate standing and crouched, continued to the east ring, turned and returned to H1. Both builds completed all ten. Camera segments intersected the ring on three of five crouched walks before and none after. None of the standing walks clipped. The centre crouch route went from 66.26 m to 66.54 m. The camera also crossed the orange mesh on 30 of 40 short approaches to the three north rings before and zero after. These are deliberately difficult approaches, not an estimate of how often a visitor would see a fault.

## Repeat

- Run `npm run test:afterlight -- elena` to check both sides of each north ring and the live player's crouched passage from (−169.50, 17.1183) to (−171.60, 17.2381) and back.
- Use the [original tourist](https://github.com/daveyboyc/villacana-venture/tree/d78bc5a0/scripts) with its route module from the same revision. Point `PILOT_BASE` at each Afterlight Vite server. Set `MESA=1 FPS=4 LIGHT=golden OFFSET=-0.2` and repeat with `LIGHT=midday OFFSET=0.2`. Supply the correct `REVISION` and a fresh output directory for each. Run `node scripts/pilot_tourist.cjs --compare BEFORE AFTER` separately for each light.
- The walking test uses 60 Hz player inputs. The 320 × 240 Performance captures sample four images per second. They test the local route and visible contrast. A full-rate run on a device is needed to assess flicker and performance.
