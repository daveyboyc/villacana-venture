# Loira, Bolivia, Alberto and Isabel: full-source path, tunnel and boundary inventory

Task `path-network-inventory-north-lanes` · area **Loira, Bolivia, Alberto and Isabel** · priority P2 · audit

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/north-lanes.md` and the contact sheet `reference/contact-sheets/north-lanes.jpg`
- docs: `docs/STREET_LAYOUT.md`, `docs/reviews/calle-loira/README.md`
- data: `data/street_layout.json`, `data/loira_boundary.json`, `data/gregorio_restaurant.json`, `data/gregorio_surroundings.json`, `data/loira_north_outlines.json`, `data/lisa_shop_ne_outlines.json`, `data/lisa_shop_details.json`, `data/ground_plan_north_lanes.json`, `data/juan_gris_details.json`, `data/juan_gris_west_patios.json`
- src: `src/loira-boundary.ts`, `src/gregorio-restaurant.ts`, `src/gregorio-surroundings.ts`, `src/loira-north-outlines.ts`, `src/lisa-shop-ne-outlines.ts`, `src/lisa-shop-details.ts`, `src/juan-gris-details.ts`, `src/juan-gris-west-patios.ts`

## Photos to build from


## Build

Inspect every relevant full source and aerial; account for observed features, duplicates and unusable sources. Census covered connections, both path edges and wall/roof/enclosure interpretations; preserve unknowns and evidence requests.

## Do not

No guessed geometry, inferred public access, placement approval or completion from catalogue tags.

## Done when

- [ ] All available relevant full sources inspected with revision, reviewer, observations and limitations
- [ ] Every visible path, boundary and opening linked or named as a gap
- [ ] Both tunnel portals known or explicitly unresolved; aliases and identity evidence retained
- [ ] Labelled plan, annotations and tunnel sections linked; unresolved sources and tasks quantified
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `path-network-inventory-north-lanes` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them

Depends on: `path-network-baseline`
