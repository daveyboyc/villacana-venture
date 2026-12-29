# T1 · Pilot ground capacity

[#405](https://github.com/daveyboyc/villacana-venture/issues/405) · [PR #428](https://github.com/daveyboyc/villacana-venture/pull/428) · initial pilot base `44ac0aa`

The old ground builder stopped writing at segment 16 even when the collision model kept going. Its two paving frames used global slots 1 and 4. The first mat also got a different aspect ratio solely because of its position. In the [reproduction revision](https://github.com/daveyboyc/villacana-venture/tree/c625287e8d2ce56af5a4b105570f5e66cddc6b5c), the new fixture sends the old shader 24 isolated segments, eight rectangles and four mats. Removing the lane table changed 256 of 256 centre pixels in each of cells 1–16 and zero in cells 17–24. All rectangles and mats were visible.

## Contract for neighbouring work

Use `groundUniforms([b0, ...neighbours])` for one active set. Give each section a unique ID and each feature a unique ID within its section and table. Keep the polyline points in physical travel order. Packing sorts lanes by ID within each section so a tie goes to the same lane after a shuffle. Earlier sections win lane ties. Later rectangles and mats take overlay priority. Distances start at zero for each lane. The B0 Elena grid uses the north lane's first span. The third Cervantes span starts at the [mapped drain](../B0/415/README.md) (−154.127, 58.085). Preserve those local anchors when subdividing either line.

| Table | Used | Limit | Policy |
| --- | ---: | ---: | --- |
| Lane segments | 15 | 24 | Count every consecutive point pair before upload. Two vectors per extra span cost 16 additional vectors for eight slots. |
| Paving rectangles | 7 | 8 | Three vectors each. Reject excess overlays. |
| Pebble mats | 3 | 4 | One record per mat plus explicit transverse half-widths. |
| Covered passages | 3 | 4 | Elena, inner return and Miguel. The first cover also defines the walkway lighting frame. |
| Shaft air volumes | 4 | 4 | Three covers plus the courtyard. A fifth needs a separate budget change. |
| Stucco stains | up to 24 | 24 | Deliberate nearest-source selection in architecture.ts. This decorative budget never selects floors. |

The [A1 paving contract](../A1/README.md) still owns the separate W1 and W2 mesh grids. T1 adds no playable ground. #406 owns selection and disposal of adjacent sections and must preflight the combined set. #411 can call the first check below without launching a browser. #410 owns physical device timings. Shader capacity alone cannot establish a safe new route, visual fidelity or surveyed placement.

## Reproduction

From the repo root with Node 22+, Chromium and npm ci, run the following. Use a separate terminal for Vite. The render fixture reads the colour attachment from a WebGL2 render target and compares a 16 by 16 patch per cell against a draw without that table. At least half the pixels must differ by more than two levels in an RGB channel.

```sh
node scripts/pilot_T1.cjs
npm run dev
export PILOT_BASE=http://127.0.0.1:4731 PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node scripts/pilot_T1_render.cjs
node scripts/pilot_A1.cjs /tmp/paving
node scripts/pilot_elena.cjs
node scripts/pilot_W2_route.cjs
node scripts/pilot_W1_views.cjs /tmp/w1 midday
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=3
node scripts/pilot_B0_views.cjs /tmp/candidate
node scripts/pilot_B0_joins.cjs /tmp/candidate
node scripts/pilot_B0_compare.cjs /tmp/candidate /tmp/base
```

Populate /tmp/base with the same B0 commands on the reviewed pilot base. See [B0](../B0/README.md), [W1](../W1/README.md) and [W2](../W2/README.md) for camera poses, source limits and ownership. IMG_2519 and IMG_2520 inform the estimated walkway mat, IMG_2262 the ramp, IMG_2264 the W1 clay courses and IMG_2711–12 the Eva ramp. No new photo placement is claimed.
