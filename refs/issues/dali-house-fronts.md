# Pintor Dalí: trace the house arches, palms and the seaward lamp

Task `dali-house-fronts` · area **Calle Pintor Dalí** · priority P2 · facades

## Read first

- `AGENTS.md`, `docs/HANDOVER.md`
- `refs/areas/dali.md` and the contact sheet `reference/contact-sheets/dali.jpg`
- docs: `docs/DALI_CERVANTES.md`, `docs/LAYOUT_ACCURACY.md`, `docs/LEVELS.md`
- data: `data/dali_cervantes.json`, `data/dali_photo_reference.json`, `data/coastal_gate.json`, `data/levels_survey.json`, `data/door_sills.json`, `data/dali_street.json`, `data/dali_car_park_details.json`, `data/dali_coastal_patios.json`, `data/dali_frontages.json`
- src: `src/coastal-gate.ts`, `src/dali-threshold.ts`, `src/door-sills.ts`, `src/dali-street.ts`, `src/dali-car-park-details.ts`, `src/dali-coastal-patios.ts`, `src/dali-frontages.ts`

## Photos to build from

- `public/photos-ref/IMG_2279.jpg`: Pintor Dalí: houses, lamps and parking bays (ground — pin ±3.4 m; looks at A black lantern and the white house frontage beside the parking bays)
- `public/photos-ref/IMG_2280.jpg`: Pintor Dalí: flagstone pedestrian entrance (ground — pin ±2.0 m; looks at The flagstone pedestrian entrance, with a black lantern and white curbs)
- `public/photos-ref/IMG_2281.jpg`: Pintor Dalí seaward end: turning area and fence (ground — pin ±2.0 m)
- `public/photos-ref/IMG_2291.jpg`: Pintor Dalí: arched entrance and white facade (ground — pin ±5.6 m)
- `public/photos-ref/IMG_2477.jpg`: House frontage on Dalí with arched entry and bougainvillea (ground — pin ±2.8 m; looks at white house frontage with arched entry on the east side of Dalí)
- `public/photos-ref/IMG_2478.jpg`: White arched gateway with lanterns into a planted passage (ground — pin ±2.9 m; looks at arched white gateway from Dalí footpath)
- `public/photos-ref/IMG_2552.jpg`: Curved kerbed footpath meeting the Dali car park aisle (ground — pin ±3.1 m; looks at Eva west end: the tiled path curving onto the Dali footpath between white kerbs, slot drain, lawn and lantern)
- `public/photos-ref/IMG_2555.jpg`: Dali car park edge with lawn islands and white house with brown gate (ground — pin ±2.6 m)
- `public/photos-ref/IMG_2556.jpg`: Footpath along the west side of the block, house with grilled windows (ground — pin ±2.5 m)
- `public/photos-ref/IMG_2558.jpg`: Terracotta footpath with kerbed planters leading to a brown gate (ground — pin ±2.6 m)
- `public/photos-ref/IMG_2292.jpg`: Pintor Dalí: continuous tiled footpath and lawns (ground — pin ±2.7 m)
- `public/photos-ref/IMG_2293.jpg`: Pintor Dalí: lane entrance, ramp and drain (ground — pin ±5.0 m)
- `public/photos-ref/IMG_2700.jpg`: Dali car park aisle with white kerbs and frontage planters (ground — pin ±5.5 m)
- `public/photos-ref/IMG_2701.jpg`: Small tiled forecourt at the Dali kerb with a lantern (ground — pin ±2.8 m)
- `public/photos-ref/IMG_2696.jpg`: Crazy-paving path from the Dali parking into a garden lane (ground — pin ±5.6 m; looks at the flagged west entrance of Calle Jorge from the Dalí car park)

## Build

The aisle curb, plinth, hedge and black lanterns are in. Trace the arches, shuttered windows, balcony grilles, palms and bougainvillea that the house-side photos actually show, and the modern flat lamp at the turning area. Leave a house plain where no photo shows its front. Include the photographed Dalí architectural and street assets audited 5 Dec 2026: twin moulded passage archways with pyramidal finials, upper tiled loggias, coach lanterns and slot drains (IMG_2477/2478 north arch & IMG_2291/2556 CALLE MARTA 1-19), curved-pediment wooden garden doors, wrought-iron window grilles (rejas) & Juliette balconies, upper dark-timber verandas/balconies, stepped white street-side planter boxes south of Patricia (IMG_2700), flush/angled metal utility hatches, CCTV-equipped corner lantern poles (IMG_2554, IMG_2698), T-capped white parking bay lines, ceramic street plaques, and candelabra cactus at the Patricia corner (IMG_2293).

## Do not

Do not repeat one porch along every house. Do not move registry footprints. Do not close the coastal pedestrian gate.

## Done when

- [ ] Each new front cites the photo that shows it
- [ ] Untraced fronts stay listed under confidence gaps
- [ ] Standard checks in `docs/HANDOVER.md` pass (source checks, build, both browser tests)
- [ ] New features cite their photos in `evidence`; area notes updated; `build_references.py --check` passes
- [ ] `data/build_queue.json`: `dali-house-fronts` set to done
- [ ] Geometry work declares changed feature IDs in `features`; each has a fresh measured placement packet with independent approval; discrepancies resolved in `data/placement_reviews.json`
- [ ] Before/after renders from each photo's camera (`scripts/shoot_views.cjs <photos> --task=<id> --as=before|after`), each compared with its photo and recorded in `data/photo_checks.json` (matches, or differs with an open follow-up task); `--check` fails without them

Depends on: `dali-street-scene`
