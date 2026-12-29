# Limit Afterlight walking to David’s outline and inherit Base ground

Task `afterlight-walkable-boundary` · area **The whole resort** · priority P1 · geometry

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/whole-resort.md` and the contact sheet `reference/contact-sheets/whole-resort.jpg`
- docs: `docs/ELENA_STANDARD.md`, `docs/OVERVIEW.md`, `docs/LAYOUT_ACCURACY.md`, `docs/TERRAIN.md`, `docs/SPEC.md`, `docs/LEVELS.md`, `docs/LANTERN_POST.md`
- data: `data/terrain.json`, `data/levels_survey.json`
- src: `src/slice-ground.ts`, `src/terrain.ts`, `src/lantern-post.ts`

## Photos to build from


## Build

Use the #783 outline and Base ground between authored floors. See docs/reviews/walkable-boundary for both marked maps and overlays.

## Do not

Do not move the trace or open private gates.

## Done when

- [ ] Check all five joins and repeat the boundary flood
- [ ] Independent placement review of the visitor limit
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `afterlight-walkable-boundary` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them
