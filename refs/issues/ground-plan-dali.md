# Calle Pintor Dalí: smooth paths, patios and green spaces with their edges and boundaries

Task `ground-plan-dali` · area **Calle Pintor Dalí** · priority P2 · detail

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/dali.md` and the contact sheet `reference/contact-sheets/dali.jpg`
- docs: `docs/DALI_CERVANTES.md`, `docs/LAYOUT_ACCURACY.md`, `docs/LEVELS.md`
- data: `data/dali_cervantes.json`, `data/dali_photo_reference.json`, `data/coastal_gate.json`, `data/levels_survey.json`, `data/door_sills.json`, `data/dali_street.json`, `data/dali_car_park_details.json`, `data/dali_coastal_patios.json`
- src: `src/coastal-gate.ts`, `src/dali-threshold.ts`, `src/door-sills.ts`, `src/dali-street.ts`, `src/dali-car-park-details.ts`, `src/dali-coastal-patios.ts`

## Photos to build from


## Levels from the photos

From `data/levels_survey.json` (check with `scripts/check_levels.py`).

- `dali-north-plateau-drop` (ramp): 0.4-0.58 m above the house-side footpath north of the northern arched gateway, medium confidence at (-203, 44) ±5 m. Model: **missing**, task `ground-plan-dali`. 2026-12-05 audit: PNOA-LiDAR shows the northern block (6165501UF1366N_part2-5 at +1.74..+1.79 m) sitting 0.55-0.58 m above the Cervantes block (6265201UF1366N_part2-4 at +1.15..+1.19 m), with the house-side footpath dropping 0.44 m between s=50 and s=64 m while the road stays ~+1.65..+1.72 m. The far background of IMG_2472, IMG_3089 and IMG_2267 shows the tiled footpath and its left white retaining kerb curving and climbing steeply northward past the northern arched gateway. Needs close-up ground photos (request dali-north-stretch-walk) to confirm ramp vs steps. (IMG_2472.jpg, IMG_3089.jpg, IMG_2267.jpg)
- `dali-north-arch-step` (steps): 0.15-0.2 m above the lower house-side footpath at the northern arched gateway, high confidence at (-196, 62.5) ±3 m. Model: **missing**, task `ground-plan-dali`. 2026-12-05 audit: IMG_2478 shows a crisp 1-riser step (~0.15-0.18 m, terracotta/brick nosing course) stepping down from the parking-level terracotta crossing apron to the lower house-side tiled footpath, with a full-width recessed slot drain across the archway sill and a sloping white cheek wall descending from the raised lawn bed on the right. (IMG_2478.jpg, IMG_2477.jpg)
- `dali-eva-corner-ramp` (ramp): 0.35-0.5 m above the sunken Dalí house-side footpath south of Calle Eva, high confidence at (-163.6, 124.2) ±3 m. Model: **missing**, task `ground-plan-dali`. 2026-12-05 audit: major plateau transition between the middle block (6265801UF1366N_part3 at +1.18 m) and the Calle Marta / Eva south block (6264401UF1366S_part3 at +0.63-0.69 m). PNOA-LiDAR drops 0.40 m in 4.3 m (-11.1% grade) right where IMG_2552 shows the terracotta footpath curving out of Calle Eva down a ramp to a recessed red slotted drain grate before turning south along the sunken footpath (IMG_2704). Needs an explicit terrain.json ramp and crisp curved kerbs. (IMG_2552.jpg, IMG_2551.jpg, IMG_2704.jpg)
- `dali-eva-patricia-parking-drop` (retaining-wall): 0.25-0.35 m above the Dalí house-side footpath beside CALLE MARTA 1-19, high confidence at (-157.5, 145.5) ±3 m. Model: **differs**, task `ground-plan-dali`. 2026-12-05 audit: PNOA-LiDAR (+0.20..+0.34 m) and six ground photos prove the Dalí parking asphalt stands 0.25-0.35 m ABOVE the house-side terracotta footpath from Calle Eva to Calle Patricia (not below it as door_sills.json dali-footpath-kerb currently models). Along the northern ~17 m (IMG_2704, IMG_2556) a narrow grass strip banks steeply down from the asphalt kerb to the footpath kerb; south of the grass strip (IMG_2558, IMG_2703) a vertical white retaining kerb wall holds up the parking bays with a sunken narrow flower bed along its foot. Needs a terrain.json steps breakline and reversal of dali-footpath-kerb. (IMG_2704.jpg, IMG_2556.jpg, IMG_2558.jpg, IMG_2703.jpg, IMG_2291.jpg, IMG_2292.jpg)
- `dali-patricia-mouth-ramp` (ramp): 0.2-0.3 m above Calle Patricia at the transverse slot drain, high confidence at (-147, 167.2) ±3 m. Model: **missing**, task `ground-plan-dali`. 2026-12-05 audit: IMG_2701 and IMG_2293 show a crisp 5-tile (~2.0 m) terracotta tiled ramp bounded by white kerbs descending 0.25-0.30 m from the raised Dalí parking asphalt down to the Calle Patricia terracotta lane (LiDAR diff +0.21 m across the 2 m grid). A sloped dark-green diamond-plate utility hatch steps down alongside its north kerb and a transverse recessed slot drain crosses the foot of the ramp. (IMG_2701.jpg, IMG_2293.jpg)

## Build

Trace the area's paths, patios and green spaces as smooth vector shapes from the georeferenced aerial and the photos, with what bounds each (kerb, brick border, planter wall, hedge, patio wall with openings, fence), and bring the existing features under the ground plan (dali threshold zones (data/dali_threshold.json)). The raster ground classes give way to the traced shapes. Photo-check from the area's best cameras. Follow data/levels_survey.json for every photographed and LiDAR-flagged ramp, step and retaining kerb along Pintor Dalí (dali-north-plateau-drop, dali-north-arch-step, dali-cervantes-apron downward ramp, dali-eva-corner-ramp, reversing the inverted dali-footpath-kerb into dali-eva-patricia-parking-drop with a terrain steps breakline, dali-patricia-mouth-ramp, and flush dali-jorge-mouth-entry).

## Do not

Do not move registry footprints or pool rings without a measured correction. Keep lanes and openings clear. Untraced edges become gaps or inferred, never repeated invented walls. Leave Walk alone.

## Done when

- [ ] check_ground_plan.py passes for the area
- [ ] Photo checks recorded
- [ ] Visible in Inspect Layout and with Show details
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `ground-plan-dali` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them

Depends on: `ground-plan-framework`
