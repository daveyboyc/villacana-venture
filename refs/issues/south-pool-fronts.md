# South pool: photographed house fronts in Afterlight

Task `south-pool-fronts` · area **South pool** · priority P1 · facade

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/south-pool.md` and the contact sheet `reference/contact-sheets/south-pool.jpg`
- docs: `docs/SOUTH_POOL.md`, `docs/HANDOVER_SOUTH_POOL.md`, `docs/LEVELS.md`, `docs/reviews/south-pool-dali-passage/README.md`, `docs/reviews/pilot/L3/FRONTS.md`
- data: `data/south_pool.json`, `data/south_pool_passage.json`, `proposals/south-pool.json`, `data/levels_survey.json`, `data/south_pool_fronts.json`, `data/south_pool_garden.json`
- src: `src/south-pool.ts`, `src/south-pool-passage.ts`, `src/pilot/areas/L3/fronts.ts`, `src/pilot/areas/L3/frontKit.ts`, `src/pilot/areas/L3/frontPlanting.ts`, `src/pilot/areas/L3/garden.ts`

## Photos to build from

- `public/photos-ref/IMG_2645.jpg`: South pool lawn and houses (ground — pin ±2.0 m)
- `public/photos-ref/IMG_3033.jpg`: South pool lawn from the beach-side grass: clover pool, flower bed and white terraced houses (ground — pin ±5.5 m; looks at south pool lawn and its seaward house row)
- `public/photos-ref/IMG_3034.jpg`: South pool lawn corner: white house with round tiled turret, tall cactus and clipped hedges (ground — pin ±4.7 m)
- `public/photos-ref/IMG_2642.jpg`: Open iron gate onto crazy-paving path and south pool lawn (ground — pin ±22.0 m)
- `public/photos-ref/IMG_2635.jpg`: White seafront houses seen over the south-pool sandstone wall, fence and hedge (ground — pin ±15.9 m)
- `public/photos-ref/IMG_2349.jpg`: From the paseo: sandstone retaining wall and fence below the south pool (ground — pin ±3.3 m)

## Build

Replace the generated doors, windows, balconies and roofs on the houses facing the south pool with the photographed ones: the arcade row, the row with the round turret, and the far row. Shapes are in data/south_pool_fronts.json; finish is in src/pilot/areas/L3. Remaining: an independent check against the full-size photos, then the fronts listed in gap:south-pool-unphotographed-fronts when photos arrive.

## Do not

No change to house footprints or pool rings. No glass barriers, no names on plaques.

## Done when

- [ ] A second agent compares views L3W, L3E, L3H, L3G and L3N with their photos
- [ ] check_afterlight_walks.cjs south-pool joins passes
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `south-pool-fronts` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them
