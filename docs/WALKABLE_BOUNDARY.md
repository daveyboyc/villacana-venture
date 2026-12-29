# Walkable boundary

The area David wants a visitor to be able to walk in, traced from his pen lines on two Apple Maps 3D screenshots ([#783](https://github.com/daveyboyc/villacana-venture/issues/783)). It is a target and a reporting tool. It does not stop or allow walking, and it approves no placement or access.

## Placement checks

`data/walkable_boundary.json` supplies the optional Afterlight overlay, the coverage map and the report. The walk probe reads the existing collision map. At the north entrance the visitor can cross the displayed line and continue to the physical limit.

Any PR that uses this outline to build barriers or control walking or collision must first remove `walkable_boundary.json` from `WORKFLOW_DATA` in `scripts/placement_verification.py`. Restore placement checks in that PR, follow the [shared index policy](WORKFLOW.md#shared-indexes), declare the affected features and obtain independent placement review.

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
| `scripts/probe_walkable_boundary.cjs` | Measures where Afterlight can be walked now. Needs a dev server; about 90 seconds |
| `scripts/check_walkable_boundary.py` | The test, run in CI by the geometry check. `--write` rebuilds the report |
| [`REPORT.md`](reviews/walkable-boundary/REPORT.md) | Routes, joins, gates and places inside or outside, and what is blocked |

## Method and error

Each screenshot is fitted to the map with one ground-plane homography, using buildings, courts and roads already in Base. Leaving each control point out in turn and predicting it gives a held-out error of 1.7 m rms for the first screenshot (worst 3.4 m) and 2.9 m rms for the second (worst 6.1 m, at the bridge). The pen line is several metres wide, so where it plainly follows a mapped road, fence or wall the outline uses that feature. Each segment records its own error. The waterline is good to about 12 m in the west and 22 m in the east, because the pictures were taken at different states of the beach.

A probe measures ground, not comfort. The keyboard route walker ([#749](https://github.com/daveyboyc/villacana-venture/issues/749)) decides whether a route can really be walked both ways.
