# Guillermo lower bend · placement decision

**Withhold placement approval.** Independent review on `f9cb834` for #645, segments `walk:path-segment:guillermo:2` and `:3`. A tiled return is visible inside the boundary. The opening through the mesh implied by a straight continuation is ruled out. The existing photos cannot locate both edges through the bend or establish public access at the gate. Keep collision, access, geometry and confidence unchanged.

![Model lines on the Esri aerial. The orange line stops at the foot. The inner path continues inside the fence.](screen.png)

[Unmarked aerial crop](aerial.jpg) · North up, metres east and south. Cyan shows J2's paving axis, green the J2 planter return, yellow the part of the mapped lower lane within the J2 walking envelope and orange the remainder. Lilac marks the inner path. Red follows the model boundary up to the gate wing. This compares existing plans. Trees, roof edges and blur obscure the wall feet in the aerial, even at a pixel spacing of 0.24 m.

## Where the dimensions disagree

Run `python3 docs/reviews/guillermo-645/placement/check.py /tmp/guillermo-map` from the repository root with Pillow and DejaVu Sans Bold. The [script](check.py) draws the raw lines before smoothing and prints the model distances. It uses the [Jorge frame](../../../../src/pilot/areas/J2/views.ts), [J2 walk limits](../../../../src/pilot/areas/J2/index.ts) and 26° [pool transform](../../../../src/pool-levels.ts).

* The [street map](../../../../data/street_layout.json) gives a 1.20 m strip with roughly 1–2 m alignment precision. [J2](../../../../data/jorge_lane.json) gives 2.34 m of paving with estimated widths and covers. Its planter centreline ends at (−16.869, 129.413). The width difference is 1.14 m. Neither value settles the clearance past the slot drain.
* The mapped Jorge waypoint already lies 0.655 m seaward of the Jorge axis. The strict J2 limit at 4.75 m seaward intersects the mapped line at (−17.999, 129.778), 4.096 m along that line from the waypoint. A sampled stop or keyboard approach can land slightly elsewhere. The remaining polyline measures 7.052 m to the bend, then another 2.664 m to the foot at (−12.2, 137.4).
* The [inner path](../../../../data/ground_plan_main_pool.json) starts at that foot. Its 6.728 m of straight segments lead onto the apron. The [gate centre](../../../../data/seafront_fence.json) at (−5.023, 133.414) is 8.209 m from the foot in a straight line. The path and gate are distinct features. Carrying the lane straight to the paseo would cross the fence. The superseding survey note in [guillermo_slope](../../../../data/guillermo_slope.json) puts the major fall on the paseo east of the foot. Do not infer a three-metre lane ramp.

## Full-size source check

* [2823](../../../../public/photos-ref/IMG_2823.jpg) and [2822](../../../../public/photos-ref/IMG_2822.jpg) show the same rectangular grate and round cover in octagons, then square paving, a transverse slot beside a rectangular lid and the yellow-flowered planter. [2488](../../../../public/photos-ref/IMG_2488.jpg) looks back with the slot, lid, wall hatch and planter on reversed sides. [2775](../../../../public/photos-ref/IMG_2775.jpg) shows a different slot in octagons at the marble-edged steps to Enrique’s. Do not use that slot to register this bend or connect the lane to the pool deck.
* [2599](../../../../public/photos-ref/IMG_2599.jpg), [2600](../../../../public/photos-ref/IMG_2600.jpg) and [2601](../../../../public/photos-ref/IMG_2601.jpg) share wall outlets, mesh, a low planted return and fan-cut tiles. The paving turns left beside the hedge. The fence continues across the direct line. These views do not show the full approach to the gate.
* [2602](../../../../public/photos-ref/IMG_2602.jpg) shows the inside face and keep-shut notice. [2766](../../../../public/photos-ref/IMG_2766.jpg) shows the closed leaf at the crossing, mesh on stone and blue flowers. [2485](../../../../public/photos-ref/IMG_2485.jpg) shows the community sign partly obscured by flowers. No observed operation or permission for public passage.

[Photo poses](../../../../data/photo_poses.json) contain no entries for 2488, 2599, 2822 or 2823. All six other views above have empty control arrays. Initial poses for 2600 and 2601 explicitly flag pins inside the kiosk. No solved pair, independent held-out residual or per-corner RMS can be reported.

## Field sequence for the existing requests

Use the [open requests](../../../../data/photo_requests.json) together with the #135 lane inventory. Stay on permitted ground.

1. **guillermo-lane-walk and guillermo-lawn-edge** · Include the octagon-to-square joint, rectangular lid, both ends of the lower slot and both wall feet in forward and reverse views. Measure clear width at the slot and the planter return. Keep the shop flight under **enrique-shop-front-square**.
2. **guillermo-foot-closure** · Take overlapping pairs from the slot past each fan of tiles, looking back at every turn. Include each wall return, the first mesh posts, hedge edge and the change to the gate apron. Record paving levels and measured corners. Space cameras at least 1 m apart and keep separate control points for independent checks.
3. **beach-gateway** · Show both jamb feet, threshold and crossing square-on. Obtain authorised views from each side showing leaf operation, latch and posted rules, plus confirmation of who may pass. Check with #556 and #566 before any connection.

Apply the [measured review rules](../../../PLACEMENT_VERIFICATION.md#measured-approval-dave-2026-11-01) to each corner on its known plane. Require two solved views or a solved view plus a clearly readable aerial, ≤0.30 m RMS per changed corner, separate held-out landmarks ≥0.50 m away with ≤0.60 m RMS, and independent review of the overlays.
