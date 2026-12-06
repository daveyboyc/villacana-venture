# One ground surface per patch, tunnel patio floors, and white patio walls

Task `ground-surface-conflicts` · area **The whole resort** · priority P2 · structure

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/whole-resort.md` and the contact sheet `reference/contact-sheets/whole-resort.jpg`
- docs: `docs/OVERVIEW.md`, `docs/LAYOUT_ACCURACY.md`, `docs/TERRAIN.md`, `docs/SPEC.md`, `docs/LEVELS.md`, `docs/LANTERN_POST.md`
- data: `data/terrain.json`, `data/levels_survey.json`
- src: `src/world.ts`, `src/terrain.ts`, `src/lantern-post.ts`

## Photos to build from

- `public/photos-ref/IMG_2206.jpg`: North pool from above, west side terraces (upper-floor — pin ±4.7 m; looks at The north pool, west side)
- `public/photos-ref/IMG_2204.jpg`: North pool from above: whole courtyard, terraces, mountains behind (upper-floor — pin ±3.4 m; looks at The north pool)
- `public/photos-ref/IMG_2190.jpg`: Covered arched passage with potted plants, patterned tiles (ground — pin ±3.5 m)

## Build

Fix the single worst open discrepancy whose id starts with ground-. Rank a fresh `python3 scripts/ground_surfaces.py --json` by overlap area, then penetration, then open run. data/discrepancies.json only says which ids are still open; do not rank the stored measure if a fresh run disagrees. One conflict per pull request. Give each patch one surface and meet the neighbour on a clean edge, kerb or step. Switch a patio floor to the tunnel paving (silviaPavingMaterial in src/silvia-paving.ts) unless a floorException with catalogue photo evidence and a note is recorded on that patio. Close an open patio side with a white wall: the photographed height where it is measured, otherwise an inferred 1.5 m wall marked inferred. Leave a gap only where a photo shows an opening or a gate. A white wall already at least 0.5 m high counts; do not raise a photographed low wall to 1.5 m.

## Do not

Do not add conflicts to data/ground_surface_baseline.json to pass the check. Do not edit data/terrain.json by hand. Do not build or tune Walk. Do not delete a discrepancy; close it only with the loop review packet after the check no longer reports that id.

## Done when

- [ ] python3 scripts/test_ground_surfaces.py
- [ ] The fixed conflict id is absent from a fresh run, and no new conflict id appears
- [ ] Inspect, Layout, with Show details: the patch has one surface or the patio is walled
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] Leave `ground-surface-conflicts` open while any of its discrepancies are open. Set it to done only when a fresh run reports none.
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from cameras that show the conflict being fixed (that area's own brief, not only the photos listed on this standing task). Record them with `scripts/shoot_views.cjs <photos> --task=<id> --as=before|after` in `data/photo_checks.json`

Depends on: `ground-plan-framework`
