# Geometry check: does the model fit together?

`scripts/geometry_check.py` measures the whole-resort Layout scene and fails when a structural fault is new or
worse than `data/geometry_baseline.json`. It needs no photos. It says nothing about whether the model matches the
real place: that is placement verification (`docs/PLACEMENT_VERIFICATION.md`), and passing one never grants the other.

```bash
python3 scripts/geometry_check.py                 # everything, about half a minute
python3 scripts/geometry_check.py --area elena    # one area's faults, to pick work from
python3 scripts/geometry_check.py --update        # after a fix: lower the baseline and commit it
```

If Playwright cannot find its browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. To name the meshes at a reported
position use `scripts/probe_ground.cjs x,z --pool=north,middle,south,main`; its default `--pool=main` draws ground
round the main pool only. Look at the place with `scripts/shoot_inspect.cjs`.

| Fault | Meaning |
| --- | --- |
| `surface-clash` | Two level surfaces that look different lie within 5 mm of each other where they can be seen, so they flicker |
| `wall-floating` | A recorded wall's foot is more than 5 cm above the ground on one side |
| `wall-missing` | A recorded wall is not built there, or is under 40% of its height, outside its openings |
| `wall-on-path` | A wall stands inside a path's clearance |
| `wall-in-house` | A wall runs inside a house |
| `wall-gap` | A wall 0.5 m or higher stops 5 cm to 0.5 m short of the next wall or house |
| `path-step` | The ground along a path centreline jumps more than 0.22 m |

It also runs every `scripts/check_*.py`, which CI did not do before. A script listed under `source` may keep
failing only with the same message.

## Rules

- Fix the geometry, not the baseline. `--update` only lowers it, and CI compares it with the base revision by area and
  fault, so it cannot be raised. Renaming a mesh changes its key: move its line by hand; the total stays the same.
- When the check misreads something, add it to `accepted` with `key`, `reason`, `author` and a different `reviewer` who
  looked at it in Inspect.

## What it does not see

- Only the 55 walls recorded in `public/patio-walls.json` get the wall checks. Untraced walls are listed by
  `scripts/audit_wall_candidates.py`.
- Overlaps of surfaces that look the same, of upright faces, or of anything only in **Show details**.
- Surfaces are sampled on a 0.25 m grid, so a sliver narrower than that can be missed.
- A `wall-gap` may be a real opening that nobody recorded. Check the photos, then record the opening or close the gap.
