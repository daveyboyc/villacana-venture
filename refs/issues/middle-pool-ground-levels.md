# Middle pool: ground levels against the laser survey, and the beds beside the south-west steps

Task `middle-pool-ground-levels` · area **Middle pool** · priority P1 · levels

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/middle-pool.md` and the contact sheet `reference/contact-sheets/middle-pool.jpg`
- docs: `docs/MIDDLE_POOL.md`, `docs/LEVELS.md`, `docs/MIDDLE_POOL_SOUTH_GATE.md`, `docs/MIDDLE_POOL_SW_GATEWAY.md`, `docs/MIDDLE_POOL_RAISED_PATIOS.md`, `docs/REFERENCE_PACK_WORKFLOW.md`
- data: `data/middle_pool.json`, `data/objects.json`, `data/levels_survey.json`, `data/middle_pool_south_gate.json`, `data/middle_pool_north.json`, `data/middle_pool_steps.json`, `data/middle_pool_sw_gateway.json`, `data/terrain.json`, `data/raised_terraces.json`, `data/reference_packs/entrance.json`, `data/middle_pool_lane_frontages.json`, `data/middle_pool_garden.json`, `data/entrance_planters.json`
- src: `src/middle-pool.ts`, `src/slice-ground.ts`, `src/water.ts`, `src/middle-pool-south-gate.ts`, `src/middle-pool-north.ts`, `src/middle-pool-sw-gateway.ts`, `src/ramp-steps.ts`, `src/raised-terraces.ts`, `src/middle-pool-lane-frontages.ts`, `src/middle-south-planting.ts`, `src/entrance-planters.ts`

## Photos to build from

- `public/photos-ref/IMG_2333.jpg`: Middle pool south-west: stone steps up a tiled path to a gate (ground — pin ±3.0 m)
- `public/photos-ref/IMG_2711.jpg`: Through the gate: tiled path into the middle pool garden (ground — pin ±2.5 m)
- `public/photos-ref/IMG_2712.jpg`: Where the terracotta path meets the crazy paving (ground — pin ±2.5 m)
- `public/photos-ref/IMG_2245.jpg`: Middle pool lobe, deck and glass fence close up (ground — pin ±2.3 m)
- `public/photos-ref/IMG_2246.jpg`: Oleander bed and pollarded tree by the middle pool (ground — pin ±2.3 m)

## Build

Compare every ground point at the middle pool with the 2020-21 laser survey and remove what the photos and the survey do not show: the pit south-east of the steps and the trough at the north patios. Put the oleander bed on the upper level north-west of the steps, build the walled hedge on the other side of the ramp, and lower the west planter to its photographed height.

## Do not

No change to house or pool footprints, lanes, the photographed flights or Walk. Rewrite only the middle pool's part of data/terrain.json.

## Done when

- [ ] Ground within 0.05 m of the smoothed survey outside photographed steps
- [ ] Structure signed off by a reviewer subagent in Inspect
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `middle-pool-ground-levels` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them

Depends on: `middle-pool-raised-patios`
