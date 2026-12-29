# Independent review of Juan Gris extraction (#731, PR #735)

Reviewed 2ef89fe31de99c63f7844f99f9c7daa0d1c5d12f against 77d20fee in a clean detached worktree.

## Source and regression

Loaded the previous Base wrapper and candidate independently via Vite with real siteY and a texture loader stub. Both produced the same digest over the source, mesh position attributes, transforms, names, shadow flags, material colours and roughness and the ordered eight post rings (regression.json). The 38 meshes include four walls, four bearers, eight posts and 22 rafters. The new metadata retains estimated confidence, evidence and distinct part IDs. Changing the ground datum by −0.54 m preserved XZ and changed heights by that same offset.

Both shared entry points rejected a single rafter, fractional rafter count, blank or duplicate ID and coincident wall endpoints. The two committed tests also passed via `node --test scripts/juanGrisPergolas.test.mjs`, including an injected post width and extra beam.

## Reference review

Compared originals under public/photos-ref with my Base views looking west along the lane.

* IMG_3135–36 show the eastern dark rafters, white support opposite the white wall and tile strip.
* IMG_3146–47 show denser overhead beams, camera, flowering growth and pots in the middle.
* IMG_3149 and 3152 show the grille, vine and shorter beam run.
* IMG_3153 and 3155 show the low grille sill, hedge, magenta flowers and brighter western opening.

The grouped rafters, white wall, piers and lane orientation fit these cues. The simplified model omits much of the planting and small fittings. Exact spacing, hidden supports and dimensions remain estimates. Elena control originals IMG_2520, 2537, 2459, 2800, 2286 and 2974 show finer door, plaque, mat, step, ramp, lamp, drainage and planting detail. No Elena geometry or access changes in this extraction.

## Integration conditions for D

Keep all four existing estimated placements with their Loira wall, paving and terrain. In plan the cap endpoints follow the wall within 3 mm. The eight post axes are 0.851–0.865 m from the paving centreline, outside the 0.68 m half-width. Keep supporting verge terrain beneath them. The western pair has different foot elevations (1.63346 and 1.26938 m in Base). Preserve the per-foot terrain sample and transform the wall and ground to the same datum. Recheck the supports in the actual Afterlight consumer. These visual placements confer no travel or survey authority.

## Browser verdict

PASS for the extraction and carrying forward these estimated positions under the conditions above. Chromium ran the embedded Base slice in Inspect mode (compare=roam, batch=0, ao=0, debugScene=1) at 640×360, 1.62 m eye and 62° field of view. The Layout and Details images show all four groups at matching camera poses. Details adds the camera, vines and hedge, with the western rafters partly screened by the overhead texture. The two modes yielded identical support probes and 38 unique visible-group members. All four cap centre rays intersect the Loira wall 0.0337–0.084 m above the cap bottom. All eight centre foot rays hit ground at zero offset to four decimal places. No page errors or HTTP failures were recorded.

See browser.json for poses, confirmed modes, support probes and SHA-256 hashes of the adjacent JPEGs. The optional lighting captures reported light=afterlight on the Base canvas but were byte-identical to Details. They provide no independent evidence of lighting differences or Afterlight scene coverage.
