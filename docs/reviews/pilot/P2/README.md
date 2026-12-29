# P2 · Dalí coastal gate to Picasso

[Issue #388](https://github.com/daveyboyc/villacana-venture/issues/388) · [PR #421](https://github.com/daveyboyc/villacana-venture/pull/421) · [Start at the coastal gate](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=P2&t=midday) · [Walk east](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=P2B&t=midday)

Codex claimed P2 and promenade at 3479eba21035971fc1e04e3872663ad4a559efda. The integration includes A1 at 8d59b92bb615a8f02e81a86e933b61f3817789bb. This is a provisional, separately loaded section. Select P2A to start outside the closed gate. P2 and P2E allow inspection from inside. Choosing an inland scene reloads the pilot. The coastal scene has its own bounds and one soundscape. It adds no segments to the shared shader tables.

## Evidence and limits

[Plan overlay](plan.svg) · [Esri aerial](../../../../public/map/ground.jpg) · [Camera poses, pitch, yaw and vertical FOV](../../../../src/pilot/areas/P2/views.ts)

Open the SVG locally for the linked Esri World Imagery z19 layer. The vector traces also work independently. Registry massing is context. No registry or survey data changed. The previous pilot had no coastal geometry. The before column shows the structural iterations during this PR. Early P2D–F captures froze the sky dome away from the player, causing black sky in those diagnostics. The integrated captures track the camera. No originals are included. Use pilot.html?cam=P2B&t=midday&hud=0&q=performance with the indicated camera ID for stills.

| View | Photo interpretation | Before detail | Integrated |
| --- | --- | --- | --- |
| P2 | 2282, 2284, 2297 looking out from the car park. White wall, mesh turn, shut pedestrian leaf and yellow kerb. | [Layout](before/P2.jpg) | [Inside](after/P2.jpg) |
| P2A | Reverse diagnostic of 2297 from the exterior apron. The outside face is partly inferred. | [Layout](before/P2A.jpg) | [Outside](after/P2A.jpg) |
| P2B | 2350 toward the east. Sandstone inland, timber edge seaward. 2349 looks across the mesh at the south lawn. | [Layout](before/P2B.jpg) | [Approach](after/P2B.jpg) |
| P2C | 2352 westward, 2354 down toward the cover. 2637 and 2638 show the apron end. | [Layout](before/P2C.jpg) | [Reverse](after/P2C.jpg) |
| P2D | 2766 and 2485 from the Paseo. Private plaque kept blank. 2484 shows the eight flush stripes. | [Earlier framing](before/P2D.jpg) | [Outside](after/P2D.jpg) |
| P2E | 2602 and 2759 from the garden. Closed rings and hood, flagstone landing. | [Layout](before/P2E.jpg) | [Inside](after/P2E.jpg) |
| P2F | 2613 and 3066–67 toward Picasso. Blue bollard, grate and lane opening. | [Earlier framing](before/P2F.jpg) | [Mouth](after/P2F.jpg) |

The cited pictures support subject, direction and assembly. They provide no solved stereo measurement for these thresholds. Reviewer A used web copies, the aerial, reference code and archived Inspect renders after a live Inspect attempt ran short of resources. No placement approval, physical-device performance certification or through-route credit. Request a square-on exterior view of the Dalí leaf including the mesh bend, its reciprocal with a scale at the sill, and a side-on view of the west apron meeting the timber edge. For #137 the landward face near Barraka and continuation beyond Picasso remain separate evidence work.

## Boundaries and levels

World x east and z south in metres. Heights relative to the middle deck. Angles clockwise from north. See coastal_gate, paseo_wall, paseo_details, seafront_fence, main_pool, levels_survey and the skeleton at the integration base. The committed profile incorporates earlier PNOA checks. No new laser tile fit was performed.

* **D2** owns the inland route up to (-124.00, 232.865), heading 233° outwards. P2 owns the 1.145 m closed leaf between (-124.25, 232.35) and (-123.75, 233.38), west wall and mesh return to (-113.55, 227.35). The parking surface uses siteY + 0.274 m. The outer apron drops from the gate onto the 3 m ribbon at (-117.90, 239.90), heading 44°. Its last 2 m blend under the paving. [Low seam view](after/join.jpg) at (-114.16, 235.185), yaw 45°, pitch −60°, FOV 65°.
* **B3** starts at the seaward offset of 1.5 m from the mapped centreline. Sand and sea are context only. Along the 134 m western wall, keep 2.2 m clear beyond the lamp row. The stamped surface uses the ribbon's accumulated arc from (-121.26, 242.45), transverse origin at the inland edge, repeat 3 m and nominal course 0.20 m. Wall heights follow ground behind the coping, roughly 0.3–1 m. #40's earlier 3 m reading is superseded by the garden fall. The western photo profile still differs from LiDAR by about 1 m west of turned x −110.
* **Guillermo** at (-5.023, 133.414), outward heading 135°, has a 1.25 m shut leaf. No opening on the ramp. The −1.66 m survey datum and −0.20 m crossfall at the inland edge inform the threshold. A sloping sill closes a gap under the leaf. The garden camera is isolated. The through walk stays outside.
* **X3** takes the inland lane at the 4 × 0.45 m grate centred (27.15, 95.75), bearing about 327° inland. The lane is nominally 3.2 m. The bollard at (26.9, 96.25) blocks a 0.32 m radius. P2 stops at the Picasso mouth, centreline sample (28.87, 96.28), about −1.95 m. No claim beyond this junction. Ends and approach widths are estimates.

## Reproduction and review

Run Vite, set PILOT_BASE to its origin, and run `node scripts/pilot_P2_route.cjs`. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE for a system browser. At fd7c354 the two directions totalled 4,406 samples with maximum 0.02589 m change per 0.10 m. The test also checks the camera starts, closed leaves, Guillermo sill and lateral apron overlap. Run scripts/check_paseo_wall.py, check_seafront.py and check_seafront_fence.py with Python. All three passed. Build, layout, placement, deployment and final hashes are tracked on the PR.

* Reviewer A (accuracy) checked coverage, layout, levels, filler and detail. The earlier exposed inland water and missing approach were corrected. The Guillermo sill retest over 1,067 rays found no gaps and at most 3.44 cm edge mismatch. Four lamps and two palm trunks are rooted.
* Reviewer B (construction) walked the route in both directions with the actual player at 20 Hz. The initial centreline passed, but a lateral sweep found a 17.6 cm step at the apron. The blend and regression test address that failure. At fd9bfca the backing ground is also lowered. An independent 12.5 cm sweep found zero lawn or sand intrusions above 5 mm and maximum 3.19 cm adjacent change at Dalí. Both gates separate the inside and outside walkable regions.
* Remaining visual work belongs to P2 and M3 for the small grass sliver (up to 1.71 cm) near the private apron, X3 for minor grate flecks, and adjacent area owners for the plain registry façades, planting and street continuation. D2 must verify the western datum before joining. No gate may be treated as unlocked on the strength of the route trace.
