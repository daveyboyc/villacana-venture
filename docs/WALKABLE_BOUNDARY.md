# Walkable boundary

The area David wants a visitor to be able to walk in, traced from his pen lines on two Apple Maps 3D screenshots ([#783](https://github.com/daveyboyc/villacana-venture/issues/783)). Afterlight now stops a visitor at this line, even with the overlay off. The boundary alone grants no placement or access approval.

## Placement checks

The ground PR removes `walkable_boundary.json` from `WORKFLOW_DATA` in `scripts/placement_verification.py`. The affected feature is `walkable_boundary.json:walkable-boundary`, declared by the geometry task `afterlight-walkable-boundary`. The ring and control points are unchanged. Seven provisional sections still need confirmation. Follow the [shared index policy](WORKFLOW.md#shared-indexes). [David accepted this outline as an estimate](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005). The [digest pair](PLACEMENT_VERIFICATION.md#original-visit-boundary--791) covers only this transition from overlay to barrier. The [author comparison](reviews/walkable-boundary/placement/comparison.md) still lacks physical placement evidence. Retain all five open questions and correct the estimate when David's answers or photographs warrant it.

## Movement and measurement

Within the line, authored walking surfaces and the five join strips take precedence. A wall, closed gate or other reserved obstruction on authored ground cannot become an opening just because Base has terrain underneath. Elsewhere Afterlight uses the same ground and solid inputs as Base. Fallback also checks upright faces of Afterlight walls and clipped hedges. It checks the visitor radius, the water and the height of each step. A temporary surface uses the existing map image in unfinished parts of the resort. The overlay toggle only controls the line.

Start `npm run dev -- --port 4792 --strictPort` and run the following from another shell.

```sh
node scripts/check_boundary_ground.cjs
node scripts/check_pool_approaches.cjs
node scripts/probe_walkable_boundary.cjs --geometry
python3 scripts/check_walkable_boundary.py --write
python3 scripts/check_walkable_boundary.py
```

The geometry option constructs the actual four worlds in Chromium without drawing frames. Omit it for a normal WebGL boot. Both versions sample the same 25 cm grid. The report counts connected cells once across overlapping scenes. It does not test step heights, direction, comfort or visual finish. See the [ground comparison](reviews/walkable-boundary/ground.md) for the separate checks.

## See it

Add `boundary=1` to an Afterlight link, or tick **Walkable boundary** on the coverage map (`/coverage?boundary=1`). Teal is sure. Orange needs David's confirmation. While a lookout is open the visitor stands still; press **Walk** to go back to walking.

| View | Link |
|---|---|
| Coverage map | `/coverage?boundary=1` |
| North road | `/afterlight?cam=X3A&boundary=1&at=north-road&t=midday` |
| West road at the beach | `/afterlight?cam=P2A&boundary=1&at=west-road&t=midday` |
| Dune line | `/afterlight?cam=P2A&boundary=1&at=dunes&t=midday` |
| Eastern barrier | `/afterlight?cam=X3A&boundary=1&at=east-barrier&t=midday` |
| Paseo fence | `/afterlight?cam=P2F&boundary=1&at=fence&t=midday` |
| Bridge end | `/afterlight?cam=P2F&boundary=1&at=bridge&t=midday` |

## Files

| File | Holds |
|---|---|
| `data/walkable_boundary.json` | The closed outline in map metres (+x east, +z south), its segments, control points, errors and open questions. Generated |
| `scripts/build_walkable_boundary.py` | The control points, pen pixels and method. Edit here, then run it with `--overlay` |
| `scripts/probe_walkable_boundary.cjs` | Measures where Afterlight can be walked now. Needs a dev server |
| `scripts/check_walkable_boundary.py` | The test, run in CI by the geometry check. `--write` rebuilds the report |
| [`REPORT.md`](reviews/walkable-boundary/REPORT.md) | Routes, joins, gates and places inside or outside, and what is blocked |

## Method and error

Each screenshot is fitted to the map with one ground-plane homography, using buildings, courts and roads already in Base. Leaving each control point out in turn and predicting it gives a held-out error of 1.7 m rms for the first screenshot (worst 3.4 m) and 2.9 m rms for the second (worst 6.1 m, at the bridge). The pen line is several metres wide, so where it plainly follows a mapped road, fence or wall the outline uses that feature. Each segment records its own error. The waterline is good to about 12 m in the west and 22 m in the east, because the pictures were taken at different states of the beach.

The keyboard route walker ([#749](https://github.com/daveyboyc/villacana-venture/issues/749)) decides whether a route can really be walked both ways.
