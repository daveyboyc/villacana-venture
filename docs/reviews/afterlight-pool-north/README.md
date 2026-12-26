# Middle pool, north side, in Afterlight

The stone path, triangular lawn, garden lawn, tiled patios, white wall, soil strip and hedge now come from the 3D model's
data (`data/ground_plan_middle_pool.json`, `data/raised_terraces.json`) through `src/pilot/areas/MP1/northGarden.ts`.
Afterlight's separate copy of those shapes is gone. Furniture, hedges between neighbours and trees stay in `patioPlan.ts`.

- `after.jpg`: from the east end of the path, the gate end, across the pool, and camera H15. Performance setting, during the opening fade.
- Compared by the builder with IMG_2505, IMG_2714 and IMG_2331. Two bird-of-paradise clumps stood on the corrected path
  and moved about 1 m back; their positions are by eye.
- Every point along the path's three lines can be walked.

Known differences: the white wall tapers almost to the ground at its gate end in IMG_2714 but keeps its full height here
and in the 3D model. Wall height, bed depth and patio depth are estimates.

Already on `main`: `scripts/pilot_MP1_route.cjs` fails beside the north-west planter steps near (-137.6, 89.0) and at
(-135.83, 100.19), where the floor's height differs from the expected one. The same points fail with and without this change.
