# Big-pool sea corner: solve the gate-corner photo cameras and measure the gate, railing, paseo edges and lawn edge

Task `main-pool-seafront-edge-measure` · area **Main pool** · priority P1 · structure

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/main-pool.md` and the contact sheet `reference/contact-sheets/main-pool.jpg`
- docs: `docs/MAIN_POOL.md`, `docs/SMOOTH_PATHS.md`
- data: `data/main_pool.json`, `data/guillermo_slope.json`, `data/seafront_fence.json`, `data/main_pool_lawn.json`, `data/ground_plan_main_pool.json`
- src: `src/main-pool.ts`, `src/pool-levels.ts`, `src/lowered-lanes.ts`, `src/seafront-fence.ts`, `src/main-pool-lawn.ts`, `src/ground-plan.ts`

## Photos to build from

- `public/photos-ref/IMG_2766.jpg`: Painted crossing and blue plumbago at a gated wall (ground — pin ±2.8 m; looks at the beach gateway with plumbago either side and the painted crossing in front of it)
- `public/photos-ref/IMG_2484.jpg`: Paseo near Calle Guillermo with painted crossing (ground — pin ±3.9 m; looks at Painted crossing across the paseo beside the beach gateway)
- `public/photos-ref/IMG_2761.jpg`: Lawn and pink path towards the seafront railing (ground — pin ±2.9 m; looks at lawn beside the pink path: square service lid, bin and bollard, the hedge along the sea railing)
- `public/photos-ref/IMG_2759.jpg`: Lawn path to a white gateway towards the sea (ground — pin ±18.5 m; looks at arched beach gateway at the end of the pink path, bin and bollard beside it)
- `public/photos-ref/IMG_2602.jpg`: Arched white gate pillar with iron gate, signs and bollard light at the lawn corner (ground — pin ±2.3 m; looks at coastal lawn gate pier and iron gate)
- `public/photos-ref/IMG_3074.jpg`: Paseo bending south-west with a crossing marking and the gateway of the lawn side (ground — pin ±2.6 m; looks at paseo bend and gate pillar)

## Build

docs/MAIN_POOL_SEAFRONT_EDGE_PRD.md workstream C. The gate, the railing from the gate to the lawn corner, the paseo's bend and edges, and lawn outline points 29-33 are read off the aerial and the survey (about 0.5-1 m). Mark controls (gate pier corners, plinth ends, zebra corners, kiosk and Barraka corners) on each listed photo, solve each camera with scripts/photo_pose.py keeping held-out checks, cast the changed points through two cameras or a camera and the aerial, move what disagrees by more than 0.3 m, and record photo checks and a reviewer agent's measured approval. One agent per photo may solve cameras in parallel; one agent integrates. Then model the paving the 3 m paseo ribbon misses: the strip to the railing plinth east of the gate and the 5 m apron at Barraka's corner (aerial), and restate check_barraka_frontage.py's rope-post rule against the paving edge (PRD section 6).

## Do not

No change to Walk. Do not regenerate the whole terrain grid (north and south pool inputs are stale); write only the cells a change needs. Detail waits for this task's review.

## Done when

- [ ] Each listed photo solved with held-out checks, or recorded as not solvable with the reason
- [ ] Changed points within 0.3 m rms with held-out points reported (docs/PLACEMENT_VERIFICATION.md Measured approval)
- [ ] Reviewer agent approval recorded in data/placement_reviews.json
- [ ] Photo checks recorded through the solved cameras; visible in Inspect in Layout and with Show details
- [ ] The paving reaches the plinth and the Barraka-corner apron is paved in Inspect; check_barraka_frontage.py passes
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `main-pool-seafront-edge-measure` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them
