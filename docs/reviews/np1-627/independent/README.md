# Independent check of #627

A separate reviewer inspected the detached worktree and took the views below on port 4827. The baseline is `f9cb834a9f7afc08658efb30509ddfd1663fe583`. The input run used `2f56297e8515e22aa47c6e53e1ec667fbfeb3333`. I checked out the survey candidate `c7d6f5bb6207e0abf427fc15f87facc72abde651` after these tests. The application source, raised terraces and Elena geometry are identical across all three revisions. I reused one set of captures, with hot reload suspended during checkout, and ran inputs on port 5173.

## What the photographs establish

Opened the six Elena reference views and the full repository images before reviewing the builder’s conclusions. Also checked the relevant details at native resolution on the manifest-matched Drive originals of 3167, 3169, 3170 and 2974.

* [IMG_3169](../../../../public/photos-ref/IMG_3169.jpg) separates the narrow closed brown door and grass stepping stones from the iron gateway. The yucca trunks, bin, flowers and hedge obscure the near patio entrance.
* [IMG_3170](../../../../public/photos-ref/IMG_3170.jpg) shows three white risers with irregular stone tops beside a rounded white planter, leading towards a separate red threshold. From the lawn, the left iron leaf spans part of the lane while the right one is turned. [IMG_2974](../../../../public/photos-ref/IMG_2974.jpg) looks back from Elena with the leaves folded wider. A sheet on the lane side is partly obscured and too blurred to read. The photographs support different gate positions at different moments. They cannot establish a permanent leaf angle or the access rules for the patio.
* [IMG_3167](../../../../public/photos-ref/IMG_3167.jpg) shows a second stair between hedge runs through the transparent pool screen. A dark hanging U-shape overlaps chairs above the treads. Its supports, depth and function are unclear. [IMG_2207](../../../../public/photos-ref/IMG_2207.jpg) confirms the relative positions of the hedge, wrapped umbrella, chiminea and dining chairs. The roof cuts off the west threshold. Obtain a straight view of the landing and both ends of that loop before treating it as a barrier.
* A full-width reverse from an authorised position should include both stair openings and their returns, both iron leaves and the separate brown door. A straight-on close view should make the notice legible. Identify who may use each patio opening separately from the Elena route.

## Independent captures

The image logs record actual camera XYZ in metres, bearing, pitch and vertical field of view in degrees. The local Performance view in Chromium used software Mesa, a 600 × 360 canvas and a 62° vertical field of view. I suppressed idle redraws partway through. Each new view used the application renderer. The standard hero views retain their light overrides, including H17 at 24° elevation and 213° azimuth. The low views use a diagnostic camera at 0.58 m. Pose comparisons are visual and unsolved.

[Actual poses](base-poses.json) · Elena controls [H1](base-H1-midday.jpg) · [H9](base-H9-midday.jpg) · [H2](base-H2-midday.jpg) · [H12](base-H12-midday.jpg) · [H11](base-H11-midday.jpg) · [H6](base-H6-midday.jpg)

| View | Midday | Golden |
|---|---|---|
| NP7 | [midday](base-NP7-midday.jpg) | [golden](base-NP7-golden.jpg) |
| NP6 | [midday](base-NP6-midday.jpg) | [golden](base-NP6-golden.jpg) |
| east | [midday](base-east-midday.jpg) | [golden](base-east-golden.jpg) |
| east-low | [midday](base-east-low-midday.jpg) | [golden](base-east-low-golden.jpg) |
| east-return | [midday](base-east-return-midday.jpg) | [golden](base-east-return-golden.jpg) |
| west | [midday](base-west-midday.jpg) | [golden](base-west-golden.jpg) |
| west-low | [midday](base-west-low-midday.jpg) | [golden](base-west-low-golden.jpg) |
| west-return | [midday](base-west-return-midday.jpg) | [golden](base-west-return-golden.jpg) |
| NP5 | [midday](base-NP5-midday.jpg) | [golden](base-NP5-golden.jpg) |
| H10 | [midday](base-H10-midday.jpg) | [golden](base-H10-golden.jpg) |
| H17 | [midday](base-H17-midday.jpg) | [golden](base-H17-golden.jpg) |

At NP6 the three white risers, stone paving, curved planter, lawn cover and through lane appear in the expected order. Compared with IMG_3170 the render opens both metal leaves wider, shows more bare soil below the hedge, and lacks the large trunk and pink flowers in the immediate right foreground. This is a framing and foliage discrepancy. The full width of the entrance in this render cannot be inferred from the partial view in the photo.

NP7 restores the fork, bin, pink flowers, yucca and narrow brown lawn door. The straight, pale trunk group is less splayed and the path dominates more of the frame than in IMG_3169. The brown door is distinct from the through gate and from the house doors on the raised patio.

The main flight (east) has continuous stone tops, three white risers and a clear join with the curved planter. The raised view faces the yucca and path fork. The lower risers disappear from this angle. The west flight is narrower, with three treads, straight cheeks and a clear landing toward the shutters. Looking back, grass separates the paving from the water. In both lights the low views show no visible holes or floating parts at these joins. NP5 shows the west gap before the projecting gallery. The chairs and dark loop that overlap this gap in IMG_3167 are absent from this sightline. H10 keeps the notice to the left and both leaves open. H17 keeps the water edge, ladders and life rings.

I checked the builder’s [Base views](../README.md) in Layout, Details and Inspect lighting after the Afterlight check. The two breaks in the low wall, house fronts, paving, lawn and tiled lane align in broad outline. Layout isolates the stair widths. Details and lighting show the cover from the clipped hedges, with the pool still visible from the west landing. Base gives little evidence of the iron leaf angles. I tested movement in Afterlight only.

## Independent movement

[Keyboard](keys.json) · [Emulated touch](touch.json) · [Vertical surface samples](surfaces.json)

I used separate Chromium contexts for Playwright W/S at 800 × 480 and the on-screen stick at 390 × 716 with mobile touch emulation. Chromium sent touch starts near 5% or 95% of the stick height and releases. Each test starts with a pose on walkable ground. A successful outward leg is followed by reverse input from the actual endpoint. I kept the normal player, input, animation clock and collision handlers active. For speed I skipped the final GPU draw during traces, bypassed desktop shader warm-up on the rerun and set motion bob to zero. This checks controls and movement. It cannot establish phone performance.

| Check | Keyboard and touch result |
| --- | --- |
| Main from NP6 and west from the path | Both climb 0 → 0.15 → 0.30 → 0.45 m and descend in reverse without a reset. Nearest return samples fall within 0.09 m of the starts. |
| Lane | Crossed and returned at 0 m. |
| NP6 toward (−164, 25) | Stayed at grade. Closest samples were 0.077 and 0.091 m from the blocked target. A shift of aim to (−164.069, 26.191) reaches the main landing. |
| Adjacent walls and water | Both wall tracks stayed at grade. Sliding along a wall is possible. Both pool approaches stopped near X −172.32 at Z 22.75. |
| Doors | Neither house door admitted entry. The east sill reaches 0.60 m and the west approach stays at 0.45 m. The separate lawn door was unreachable from the legal approach sampled. The closest point was still 2.87 m away, so leaf contact is untested. |

All recorded positions remained walkable. At both flights I cast vertical rays onto NP1 paving at the centre and 0.12 m to either side. All 18 tread and landing samples match walking height. The six approach samples hit the stone finish 0.012 m above grade.

An early desktop trial cut off the lane return and used a blocked lawn-door start. I repeated the desktop checks with a longer stop condition and a walkable start. The extra short `east` touch pass climbed fully, but its return stopped recording at 0.30 m. The observer counted 80 samples in 40 frame ticks and could mistake duplicate positions for a stop. That return is inconclusive. The full `NP6` touch run recorded 81 outward and 132 return ticks, each sampled once. Both directions completed. The duplicated samples on the keyboard lane return do not affect its observed crossing.

In the logs, positions are X/Z metres. Each sample gives frame, player X/Z, ground height, camera XYZ and walkability. Initial angles give yaw, pitch and vertical field of view in degrees. `frames` counts samples. `crossed` means reaching the projected finish line within 0.08 m. `closest` measures nearest sampled distance to target, while `last` includes coast. A negative track ends on slowdown (`stopped`) or a fixed hold (`held`).

## Verdict

**Pass for the documentary survey, photo limits and technical movement check.** I reviewed the [probe](../../../../scripts/check_np1_627.cjs) and ran my own input traces. Its two modes share a touch-capable page and dispatch synthetic events. Its checks for valid endpoints, blocked controls, returns and step sequences fit this scope. The lane request isolates the notice, leaves and sill. The patio request separates the two permissions and seeks a reverse and offset views of the loop. The existing west scale request still covers dimensions.

**Keep #627 open.** The checked views preserve the Base route and key Elena landmarks. Hedge shape, bare soil, the west furnishings and the uncertain threshold still fall short of the six Elena controls for a finish decision. These checks grant no placement, height, access or finish approval. Obtain the missing views and confirm who may use each opening before changing collision.
