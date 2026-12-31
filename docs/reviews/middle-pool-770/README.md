# Middle Pool · #770 apron

[Saved note and highlight](https://github.com/daveyboyc/villacana-venture/tree/ca5e13a7c80be879fd83406c7a7a45f5d9e8b98b/feedback/play-notes/2026-12-29T10-46-10Z_elena-south_1r58) · [live approach](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&pose=-134.610,86.510,117.08,-19.03&autostart=1&q=performance&t=golden) · [area inventory](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8238518626)

The box hits ground at (-132.207, 88.270). [2332](../../../public/photos-ref/IMG_2332.jpg) and [2195](../../../public/photos-ref/IMG_2195.jpg) show pale, lightly textured slabs with thin transverse joints around the curved pool. The irregular stone walk lies across the grass. The old staggered rectangular grid crossed the apron. Only the apron gets a fine mineral finish here. Thirty cuts approximate the spacing using normals to the existing outer curve. Count, finish and joint widths are visual estimates.

[2679](../../../public/photos-ref/IMG_2679.jpg), [2193](../../../public/photos-ref/IMG_2193.jpg) and [2194](../../../public/photos-ref/IMG_2194.jpg) support the east shower pair by the life ring about 10.7 m away. Keep #770 open. A wide view including the west ladder, coping, drain and post base would help locate any nearer shower.

## Comparison

Left is main 3ae7d8ba, right is the draft. Production builds on local ports 4770 and 4771 (repeat on 4772), Chromium mobile emulation, performance quality. The saved image is portrait (753 × 1295) despite the note's 420 × 372 viewport. Use 420 × 722 and 78° vertical FOV, saved position and direction for both times. The rounded live URL pitch differs slightly.

| Pair | x, absolute y, z | yaw, pitch (degrees) |
| --- | --- | --- |
| [Golden](golden.jpg) and [midday](midday.jpg) | −134.60992, 1.61634, 86.50981 | 117.0801, −18.9152 |
| [Low](low.jpg) | −134.61, 0.52, 86.51 | 117.08, −9 |
| [Return from mark](return.jpg) | −132.207, 1.616, 88.27 | 306, −32 |
| [Looking back along the curve](back.jpg) | −130.96, 1.62, 87.55 | 230, −30 |

![User angle in golden light](golden.jpg)
![View back to the ladder](back.jpg)

[H16 Middle Pool](H16.jpg) · [H8 North](H8.jpg) · [Main](main.jpg) · [L3D South](L3D.jpg) · [H1](H1.jpg) · [H9](H9.jpg) · [H2](H2.jpg) · [H12](H12.jpg) · [H11](H11.jpg) · [H6](H6.jpg)

Landscape checks use 512 × 288 at midday. Use the named preset x/z, yaw, pitch and FOV from area.ts at ground + 1.62 m, H1 scene lighting for both sides. Main uses (−4.85, −1.21, 87.3), 273°, −12°, 62°. L3D loads the coast separately at (−91, 1.83, 197), 17°, −9°, 62°. Renderer time 42, dt 0. Ambient motion still advances between captures. Use the isolated test below for exact ground comparisons.

## Reproduction and scope

From repository root with dependencies installed and base commit available, run

```sh
python3 scripts/photo_loop.py --area middle-pool
python3 scripts/audit_wall_candidates.py --area middle-pool
npm run build
python3 scripts/check_placement_changes.py --base 3ae7d8bae271561438f7f4f308e4ca91650edddc
D=docs/reviews/middle-pool-770
python3 "$D/check.py"
node "$D/walk.mjs"
node "$D/material.mjs"
# Serve dist locally on 4771 before the input check
node "$D/controls.mjs" http://127.0.0.1:4771/
```

The area loop lists 3 solved cameras and 39 requiring a solve or limitation. This is a saved visitor pose comparison. No new camera solve or measured position. Wall inventory remains outstanding.

* **Base parity** — No geometry or level change. The green channel of the existing Middle tile in poolPlan.ts selects the deck after the water discard. Inside kind 3 the only shared changes are the import and guarded call. check.py removes those lines and compares the entire source to main. All 30 normal segments hit the water before leaving the outer boundary, with no intersections and maximum angular offset 1.557 stations inside the shader search.
* **Walkability** — Player.update with the actual performance world at 25 ms, forward magnitudes 1 and 0.8. Both traversed note → mark → east along the edge → mark → note with no invalid steps. Negative checks at (−128,91), (−117,101), (−113.5,88) and (−133.33,89.4) stayed blocked. The latter was excluded as a visitor camera. No changes to #806, access, water or the separately pending #842.
* **Elena finish** — Only the deck material portion of the eight-category inventory changes. Keep the remaining entries and dependencies open, including the circuit, Eva view, private arch, ramp, retaining bed and west seam. Neither whole-area parity nor finish signed off.

## Render results

The saved view loses the rectangular grid. The finer joints read most clearly in shade and in the return view, faintly in full sun. H16 retains its coping and ladder. No visible new change to the protected controls. All 15 published pairs matched on walkable status, ground height, size, calls and triangle count with zero GL errors. Golden used 163 calls and 1,693,072 triangles each. No new texture, mesh, sampler or draw.

An initial local draft capture had black sky and clipped whites across regions despite no GL error. Repeating on the identical build in fresh Chromium with the GPU watchdog disabled and three warm-up frames restored the sky. Cause unconfirmed. Check cold start independently. The pictures include moving water and vegetation. The separate 192 × 192 orthographic ground probe changed 8,278 pixels at Middle and zero at North and Elena. It alternates shader order with synchronous readback. Timings are diagnostic, not phone frame rates.

The mobile event test reached the mark with camera (−132.357, 1.648, 88.173) and returned to (−134.465, 1.650, 86.614). controls.mjs steers yaw and dispatches browser input to the game while suppressing intermediate draws. It uses no position resets after load. Physical handset performance and independent approval remain outstanding.
