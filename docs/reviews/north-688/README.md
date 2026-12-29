# North Pool hedge and mobile review · #688

Compare the hedge, NP7 gateway and nearby H8 and H17 views with the scene on e7864e8. The previous packet at 9ac516e has identical pilot source. Check against IMG_3170, IMG_3169, IMG_2204 and IMG_2205. Keep #626 separate from any change to the planting.

## Gate hedge

The foliage along the gate in [IMG_3170](../../../public/photos-ref/IMG_3170.jpg) has lighter tips over darker, cooler interior layers. The renderer uses how far the blade extends along the surface normal as a proxy for exposure. The 12–59 mm transition is provisional. The colour is calculated when building the hedge, with unchanged blade positions, random sequence, shaders and draw batches.

## Performance

Keep the 8 m ordering of static parts and split each cell into four 4 m squares. A whole piece belongs to the square containing its centre. Its box extends to every vertex, including overhang. This trims more offscreen triangles at the two ends of each batch. The two stationary bark batches join the trunks and foliage cores. The shadow pass still uses all triangles. A 2 m subdivision roughly doubled the box count again for little additional landscape saving in the CPU trial.

To reproduce the [24-angle test](../north-mobile-607/check.js), include `elena-east-wood` and `cervantes-trained-wood` in the mesh names alongside `trunks` and `foliage-cores`. The extra bounds trade a small amount of CPU work for fewer submitted triangles. Camera counts exclude reflections and shadow passes. These results do not measure physical phone frame rates or battery use.

## Eastern shower · #626

The [audit](../../coverage/areas/north-pool/README.md) identifies an isolated shower beyond the ladder, distinct from the two northern showers. Its model centre lies inside the pump. A provisional deck elevation of +0.82 m projects the apparent foot in [IMG_2204](../../../public/photos-ref/IMG_2204.jpg) at (1297,933) to (−170.817,22.252) m and in [IMG_2205](../../../public/photos-ref/IMG_2205.jpg) at (653,900) to (−170.970,22.397) m. Both use the same roof station, so the apparent agreement cannot confirm depth. IMG_3167 hides the foot. Preserve the pump and northern posts while [#626](https://github.com/daveyboyc/villacana-venture/issues/626) awaits the [lateral views](../../../data/photo_requests.json#L1494). Recheck clearance both ways before installation.

## Portrait detail comparison

Performance at 390 × 844, Chrome on software Mesa. Both sides use the standard phone sequence through H17.

| Camera | Before | After |
|---|---|---|
| hedge-midday | ![hedge-midday before](hedge-midday-before.jpg) | ![hedge-midday after](hedge-midday-after.jpg) |
| hedge-golden | ![hedge-golden before](hedge-golden-before.jpg) | ![hedge-golden after](hedge-golden-after.jpg) |
| stair-midday | ![stair-midday before](stair-midday-before.jpg) | ![stair-midday after](stair-midday-after.jpg) |
| NP7-golden | ![NP7-golden before](NP7-golden-before.jpg) | ![NP7-golden after](NP7-golden-after.jpg) |
