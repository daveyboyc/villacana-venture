# Silvia across Patricia · placement review on 5fc276f

**Hold new placement and travel.** Physical paving and several open gates are visible. Existing shared references give a plausible route. I cannot verify continuous shared access across the offset and on to Jorge, or provide the required ≤0.30 m RMS with held-out points for any new edges. No approval edge.

## Reproduction

Run `python3 docs/reviews/silvia-644/placement/check.py /tmp/silvia-screen` from the repository root with Pillow, NumPy and Shapely. Compare the [original crop](bare.jpg) with the [annotated aerial](map.png).

![Mapped axes at the two turns and Jorge](map.png)

Esri World Imagery z19, public/map/ground.json registration, north up, native 0.240 m/px enlarged 4×. Yellow shows positive-storey registry rings, cyan the mapped axes. N and S are the two Patricia turns, J the Jorge junction. ? is a midpoint probe only. The pale turns are discernible but planting, roofs, shadow and blur obscure the exact ground returns. A 0.30 m tolerance spans just 1.25 native pixels.

* N (−110.64,129.76) and S (−114.93,132.39) project onto Patricia at 48.074 and 43.042 m with transverse offsets 0.004 and 0.001 m. Offset 5.032 m. MP2 frame at N gives (30.368,0.001). S1 paving ends at 29.70 and MP2 clearance ends at 29.47, short by 0.668 and 0.898 m. The north axis comes within 0.533 m of 6264501UF1366S_part1, so simply centring a 1.20 m strip along the entire axis would overlap that footprint. Preserve the asymmetric existing four-course lane and closed threshold.
* S to J (−94.33,168.48) is 41.555 m. L3/index.ts lines 312–315 render the same 1.20 m boundary road. Its whole buffered line falls within HINTERLAND, but walk() does not grant travel along this road by ID. J projects to (50.9394,−0.0058) in J2. The last 4.75 m stay within 0.029 m laterally of 50.94. J2 draws a 5 m branch including the main path and permits −4.75 < d < 0 within ±0.36 m. These are internal agreements from the same approximate street source (1–2 m), with no independent accuracy implied.
* Screened the 29 solved records by nominal horizontal field of view and straight ground rays crossing positive-storey registry polygons. This simplified screening ignores roll, pitch, openings and foreground clutter. No surviving candidates for either turn or the south midpoint. J has IMG_2349 at 39.8 m, 0.39 m held-out RMS on other features, looking through a fence over the pool without a readable junction. IMG_2645 concerns another arch. No common georeferenced control set on the changed edges. Route RMS and held-outs unavailable.

## Full-size sources and next action

IMG_2664, 2666 and 2671 show four courses, grilles, side recesses and a curved open gate looking toward the pool. IMG_2669 shows a lateral 2–20 studded ramp, three rises and iron gates beyond. Keep these separate. IMG_2659–60 show a three-course approach terminating against a white wall. IMG_2661–62 share the trolley, cracked wall and door beside four courses and a planter. The former frames the slab and red cover at a turn, the latter looks away along the lane. IMG_2663 shows a corner with an AED arrow, drain, slab and obscured plaque consistent with Patricia. Neither return pair can be measured in a common frame. IMG_2646–47 and 2650 show open double leaves in both directions and notices toward the pool. They do not identify the mapped Jorge junction or establish through access. IMG_2572, 2651 and 2654 show a two-course side spur to a garden T. Their pins project to south stations 20.72–21.72 m, 1.92–3.40 m off axis with 2.6–3.4 m uncertainties.

Obtain overlapping forward and reverse views linking both returns to the plaque, cover and drain, with measured kerb corners, widths and levels. Continue past the green mesh and ramp mouths to the gate notices and both directions of Jorge. Confirm which ways visitors may pass. Retain private steps, side passages and garden paths as restricted pending evidence. Record independent check points separately. A rendered road or an open leaf alone cannot establish a public connection.
