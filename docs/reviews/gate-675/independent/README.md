# Independent check · Dalí closed gate · #675

Reviewed runtime `89e63d523ca4b8c9035c86ebfb93db36f3ffa27e` in a separate detached checkout. Compared with `15bfe3daead1cf098c3fe9b9e748884c3ea859e6` on the same machine. Local Vite ports 4676 and 4677. Renewed movement, gate visuals and Base on integrated `72b47c4f4d439850071e9cf04dffeb8e2ae77e37` at 4678 after #714 changed shared white paint. No model edits. Local evidence only.

## Scope of the photographs

Opened all four full-size 1200 × 1600 originals and the [six Elena controls](/docs/reviews/elena-standard/standard.jpg) before reviewing the implementation.

- [IMG_2282](/public/photos-ref/IMG_2282.jpg) shows the asphalt turn, mesh bend, white base, signs and narrow wall-foot return. [IMG_2297](/public/photos-ref/IMG_2297.jpg) resolves the closed barred leaf, short white pier and tall adjoining wall. Compare the wide, inside and low images. These are diagnostic viewpoints, without solved depth or latch dimensions.
- [IMG_2637](/public/photos-ref/IMG_2637.jpg) and [IMG_2638](/public/photos-ref/IMG_2638.jpg) show pink paving meeting paler ground, green mesh over tan stone and a cover near the transition. Compare the return view. Neither supplies the opposite gate face during operation. Keep the gate closed pending confirmation of access, both directions in operation, latch and sill close-up and a reverse from the paseo. No measured placement or operation approval.

## Reproduction

After `npm ci` and starting the three Vite servers, run the scripts with Node from a checkout root so Playwright resolves. Output goes beside the scripts. Use `node /path/to/walk.cjs old` then `keys` and `touch` as separate arguments, then run `summarize.cjs`, `photos.cjs` and `base.cjs`. Repeat photos.cjs with INTEGRATED_PORT=4678 for the integrated gate images. Each route starts independently from the stated pose. Only the initial pose is supplied by URL. Subsequent case setup uses Player.teleport. Each forward and backward leg runs on the same Player without resets, using W/S (Shift on the apron) or Chromium touch events at the actual thumbstick. Phone emulation, no hardware test.

The route JSON files give each requested pose in metres and degrees, vertical FOV, tier, time, turn sample index and one row per animation frame. Columns are player X, Z, ground Y, actual camera X, Y, Z, nearest visible non-instanced downward ray hit Y minus ground Y, walkable, transfer or veil, region and hit label. A missing hit is null. Rays start half a metre above the floor and extend one metre. Summary distances are metres. The original replay only goes forward to expose the defect.

## View comparison

[Original build metadata](before.json) and [reviewed build metadata](after.json) record camera position, lens, pose, light and tier. Chromium 156 on Mesa llvmpipe. Visual frames are 448 × 268. Initial SwiftShader attempts timed out at 150 s for Elena and the outside replay. Reran serially on Mesa. All retained evidence is from Mesa.

| View | Midday | Golden |
|---|---|---|
| Turn and mesh | [Before](before-wide-midday.jpg) · [After](after-wide-midday.jpg) | [Before](before-wide-golden.jpg) · [After](after-wide-golden.jpg) |
| Road side | [Before](before-inside-midday.jpg) · [After](after-inside-midday.jpg) | [Before](before-inside-golden.jpg) · [After](after-inside-golden.jpg) |
| Gravel side | [Before](before-outside-midday.jpg) · [After](after-outside-midday.jpg) | [Before](before-outside-golden.jpg) · [After](after-outside-golden.jpg) |
| Sill, camera lowered 0.95 m | [Before](before-low-midday.jpg) · [After](after-low-midday.jpg) | [Before](before-low-golden.jpg) · [After](after-low-golden.jpg) |
| Paseo looking back | [Before](before-return-midday.jpg) · [After](after-return-midday.jpg) | [Before](before-return-golden.jpg) · [After](after-return-golden.jpg) |

**Photo comparison passes for retaining the closed boundary.** Both lights preserve the barred leaf in its narrow opening, separate white pier, mesh on a low plinth and yellow-edged terracotta return. No lost geometry or fittings visible between revisions. The perspective through the bars still shows the opposite surface. The sill close-up cannot verify height from the photographs.

**Finish remains below Elena.** The road side lacks the prominent shrub, plaque and rich edge detail of IMG_2297. The return still reads as flat patches beside the pink surface. The stonework, cover and hedge in IMG_2637–38 lack comparable definition here. An exact camera match for that stretch remains open.

**Baseline defect reproduced.** [Old keyboard run](old.json) on the two issue poses crossed the leaf plane in each direction with one veil sample and a 1.83678 m stride both ways. The downward hit changed from parking to outer apron and vice versa. A test of only local collision would miss this frame-driven transfer.

[Elena control metadata](controls.json) · [H1](controls-H1-midday.jpg) and [H9](controls-H9-midday.jpg) show the arch, pot pair, recessed doors, mat and patterned paving. [H2](controls-H2-midday.jpg) separates ramp from stair. [H12](controls-H12-midday.jpg) and [H11](controls-H11-midday.jpg) show the planted junction and stair beside the path. [H6](controls-H6-midday.jpg) shows white returns, sign, lamp and grille. The prominent foreground tree of the historic control sheet is outside or absent from this H6 framing. The revision changes neither Elena assets nor cameras. These controls establish the finish comparison only.

## Integrated movement · pass

[Keyboard](keys.json) · [Emulated touch](touch.json) · [Distances and support](summary.json). Chromium desktop 420 × 260 and mobile 360 × 560 at DPR 1. The game rendered a fixed 280 × 168 view in both to keep software rendering tractable. The phone test checks touch input and movement, without assessing native portrait framing. Thumbstick centre (90,466), radius 64 px. Performance tier, midday, 62° vertical FOV. The front and back JPEGs are direct canvas captures. The [initial isolated inside run](earlier-inside.json) preceded the switch to the integrated server.

| Case | Keyboard stop X, Z or turn | Touch stop X, Z or turn | Closest return, keyboard / touch |
|---|---|---|---|
| Inside | [−123.731, 232.797](keys-inside-front.jpg) | [−123.728, 232.805](touch-inside-front.jpg) | [0.062](keys-inside-back.jpg) / [0.074 m](touch-inside-back.jpg) |
| Outside | [−124.268, 232.933](keys-outside-front.jpg) | [−124.272, 232.925](touch-outside-front.jpg) | [0.103](keys-outside-back.jpg) / [0.110 m](touch-outside-back.jpg) |
| Mesh from road | [−120.200, 233.889](keys-mesh-front.jpg) | [−120.200, 233.886](touch-mesh-front.jpg) | [0.010](keys-mesh-back.jpg) / [0.060 m](touch-mesh-back.jpg) |
| Mesh from apron | [−120.200, 234.573](keys-reverse-front.jpg) | [−120.200, 234.580](touch-reverse-front.jpg) | [0.033](keys-reverse-back.jpg) / [0.086 m](touch-reverse-back.jpg) |
| Gravel to pink | [−117.781, 239.980](keys-apron-front.jpg) | [−117.130, 240.420](touch-apron-front.jpg) | [0.168](keys-apron-back.jpg) / [0.019 m](touch-apron-back.jpg) |

Both gate approaches stayed on their initial side of the leaf, with maximum observed step 0.210 m keyboard and 0.181 m touch. Mesh stopped travel from both sides. The open control reached the stamped paseo and returned to outer apron on both devices. Its run speed gave a maximum step of 0.380 m and a maximum ground change of 0.0174 m. All sampled frames remained walkable in coast with visible surface Y matching ground Y to five decimal places. No veil, transfer, page errors or HTTP errors recorded on either device.

Closest return means distance to the start during retreat. Momentum and input release timing carried the player beyond it on some runs. Touch finished 0.350 m and 0.296 m from the two gate starts and 0.799 m beyond the apron start. The same player retreated and was never reset during a case.

## Paint integration

Rechecked [all ten fixed gate cameras](integrated.json) at the integrated SHA. Compare the [midday gate](integrated-wide-midday.jpg), [golden gate](integrated-wide-golden.jpg), [low sill](integrated-low-midday.jpg), [road side](integrated-inside-midday.jpg), [gravel side](integrated-outside-midday.jpg) and [paseo](integrated-return-midday.jpg). Same actual camera positions. White paint remains continuous around the opening and no visible loss of gate detail or ground appeared after #714. The three visual runs had no recorded page or HTTP errors.

## Base coverage · pass for preservation

[Base metadata](base.json) records Inspect's own camera and mode via the embedded comparison view. [Layout](layout-wide.jpg) separates the low mesh base, pier, dark pedestrian leaf and solid wall. [Details](details-wide.jpg) and [close-up](details-inside.jpg) retain the separate plaque and intercom, shrub and painted kerb. The [outer approach](details-return.jpg) includes a pole. [Inspect lighting](lighting-wide.jpg) and [reverse](lighting-outside.jpg) show the same arrangement. No page or HTTP errors recorded. The actual camera Y differs between Base and Afterlight by up to 0.214 m on the two issue poses. No shared elevation correction is implied.

The scoped change preserves Base. Afterlight still lacks some of those details, particularly the shrub and plaque. **Independent local verdict · pass #675 for preventing travel through the closed gate on integrated 72b47c4.** Keep finish, measured placement and operation open. The coordinator must repeat on the deployed revision.
