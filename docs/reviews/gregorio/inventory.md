# Gregorio area inventory

[Current off-grid review return](contours.md) supersedes the earlier walking-surface measurements.

Latest [walking-surface return](surface.md) supersedes the earlier ground and material observations.

See the [Luz transition return](edge.md) and the [second review follow-up](return.md) for updated ground, island and walk evidence. The area finish remains open.

Scope is the exterior visible from Loira, the car park and the Bolivia approach. #838 brings in the Base exterior. The next draft should improve the complete public view after that repair lands. Keep #640 and #656 open. Nothing here establishes permission to enter.

## Photographic evidence

Opened the originals at their published resolutions. No camera is solved.

- [Wide front](https://gregoriobeach.com/wp-content/uploads/2023/05/Restaurante-Camper-park-Gregorio-Beach.jpg), [near front](https://gregoriobeach.com/wp-content/uploads/2023/05/restaurante-secundaria.jpg), [terrace looking out](https://gregoriobeach.com/wp-content/uploads/2023/05/terraza-restaurante.jpg) and [court](https://gregoriobeach.com/wp-content/uploads/2023/05/restaurante-galeria.jpg) show the two ramp openings, grouped chairs, pale tables, terracotta surface, arches, roof, flower beds and shade. The terrace photo is evidence for exterior detail only.
- [Entrance](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada.jpg), [pier close-up](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada-camping.jpg) and [reverse across parking](https://gregoriobeach.com/wp-content/uploads/2023/05/parking-galeria.jpg) show the branching trees, mirror, coping, drainage, yellow/white blocks and street context. Reconcile dates before placing road furniture.
- Local originals [3130](../../../public/photos-ref/IMG_3130.jpg) shows the roof and mirror through planting from the car park. [3131](../../../public/photos-ref/IMG_3131.jpg) shows the separate Picasso barrier. [3125](../../../public/photos-ref/IMG_3125.jpg) and [3129](../../../public/photos-ref/IMG_3129.jpg) show the service road and approach walls. Avoid duplicating them. The private October 2024 Street View screenshots cited in Base are unavailable here.
- [Building](../../../data/gregorio_restaurant.json) and [surroundings](../../../data/gregorio_surroundings.json) record Catastro, aerial, terrain and LiDAR evidence. Keep their coordinates and relative levels. The furnished terrace is the open part of part2. The turret postdates the early scan. Neither the turret nor individual fixtures have measured placement.

## What remains at visitor distance

| Category | Built | Wrong or missing | Not photographed or unresolved |
| --- | --- | --- | --- |
| Fronts | Hall, stone skirt, brick surrounds, dark door, arched front lights, side windows, awnings, fascia, roof and turret | Applied dark faces lack the depth of the doorway and arched reveals. Separate the timber frames, sills and shadows. Tile texture needs rounded lower ends, ridge and corner returns, awning seams and fascia depth. | Rear and SW elevations, recent service extension width and hidden openings |
| Ground | Grey setts, terrace finish, Luz asphalt, painted blocks | Coarse backing visible outside the paving. Match the sett pattern, borders, rain grate across Luz, cover at the pier, drainage recess and small white terrace insets. Restore contact and broken tree shadows. | Exact drain dimensions, full Loira surface transition and utility positions |
| Levels | Raised slab, two slopes, planted islands and grade change | Recheck ramp lips, brick returns and the small white drainage upstand in low views. Preserve surveyed grades. | Both ramp profiles, hidden landings and kerb sections |
| Boundaries | Stone retaining runs, brick caps, white railing, pier, barrier and monument | Cap joints, dressed irregular stone, curved white return, brick ends and baluster sections need more definition. Confirm where the sign wall turns behind the pier. | Reverse of monument, rear fence, gate hardware measurements and access rights |
| Covered passages | Shaded facade below eaves and three awnings | Add local bracket and soffit depth and shade under the projecting edges. No public tunnel evidenced. | Undersides behind awnings and interior beyond glass |
| Planting | Palms, trees, Norfolk pines, lawns and shrubs | Too little branching, layered foliage and understorey. Add the photographed rock edging, yellow and red flowers, clipped planting along Luz, pots and portal climbers. Resolve broadleaf forks and feather palm silhouettes. | Species, stem coordinates and occluded planting depth are estimates |
| Fittings | Nine table groups, brick piers, lamp forms, monument, arrow, turret text and boom | Solid chair backs lack photographed slots and arms. Match pale tops, dark legs, grouped spacing, wall lantern glass and bases, pier plaques, readable sign surround and lettering. Check mirror and no-entry sign against adjoining assets before adding anything. | Counts, lettering sizes, backs of signs, lamp wiring and seasonal furniture layout |
| Pools | None evidenced on this frontage | No pool work | No claim about private grounds |

## Repair evidence

Fresh main at 201b18f and the repair use the same 390 × 844 touch viewport, X3C, midday and performance quality. Each row has identical map coordinates, yaw and pitch across the two renders. The low row uses a diagnostic 0.78 m eye at a supported public point. The linked photos above show related subjects from different places and dates. They do not establish a pixel match.

| Subject and pose | Main | Repaired |
| --- | --- | --- |
| Terrace −117,−68,310,4 | ![](main-front.jpg) | ![](repair-front.jpg) |
| Monument −115,−69,279,4 | ![](main-sign.jpg) | ![](repair-sign.jpg) |
| Luz −115,−69,35.3,−25 | ![](main-luz.jpg) | ![](repair-luz.jpg) |
| Low apron −119,−70,310,−28 | ![](main-low.jpg) | ![](repair-low.jpg) |
| Across road −106,−74.5,289,4 | ![](main-road.jpg) | ![](repair-road.jpg) |
| Car park −107.8,−61.9,307,4 | ![](main-entry.jpg) | ![](repair-entry.jpg) |
| Bolivia −106,−74.5,110,−6 | ![](main-return.jpg) | ![](repair-return.jpg) |

The four review rays now read 1.2705, 1.3200, 1.3863 and 1.2825 m at (−113.3,−71.4), (−119,−70), (−120,−70) and (−112.4,−75.3). The first two hit the unchanged backing height, then setts and asphalt. The Player follows the public side via the car park and returns from Bolivia without resetting. The maximum moving discrepancy on that route fell from 149 mm on main to 92 mm on this branch at the X3 change of grade. The comparison measures settled walking height against visible ground, excluding overhead objects and hidden backing. Keep the wider Loira road transition open.

Run `PILOT_BASE=http://127.0.0.1:4640 node scripts/coverage/gregorio.cjs` against Vite. This covers the actual walk, both sides of the mount cycle, the apron grid, restricted points, table and plant supports. Whole-area parity, connectivity and Elena finish each need independent evidence.

## Finish comparison and next draft

The original pilot views are controls for workmanship. Compare the [tunnel](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H1) and [doorways](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H9) to Gregorio's flat-looking dark arch faces. Elena separates each threshold, frame and recessed leaf and carries the paving and light under cover. Compare the [entrance](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H2) and [steps](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H11) to the low apron. Gregorio lacks that clarity at edges, drains and changes of material. Compare [the corner](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H12) and [north](https://daveyboyc.github.io/villacana-venture/pilot.html?cam=H6) to the monument and car park. The bare ground, repeated ball shrubs, smooth trunks and sparse crowns leave little depth around the sign and wall lamps.

After #838 lands, start a separate Gregorio detail draft from current main. Reuse the Base terrace, surveyed forms, openings, masonry runs and placements. Adapt available area kit geometry for the roof edge, layered glazing, slotted chairs, lamp hardware, graded beds and plants against the local originals. Check each join in both directions and in low light before requesting a separate whole-area review. Request a continuous public-side Loira approach in both directions, close-ups of both ramp feet and heads, drainage and pier returns, and a current permitted reverse view of the side and rear. Keep unobserved interiors and rear changes out.

### Surface limitations

The new shoulder between the traced Luz road and X3's entrance is inferred and visual only. The road follows the higher of the local walking surface and the one-metre backing interpolation where they cross. This prevents the aerial showing through without excavating exposed margins. A separate 10 cm grid sampled 2,900 road/backing overlaps near the mouth. None exposed the backing. The largest walking-height difference there was about 165 mm near (−110.7,−73.1), on the stepped transition away from the four reported points. Check that transition separately before signing off broader connectivity or finish. No grade or collision adjustment is included.

From Bolivia a dark side face remains along the raised Luz edge against lower X3 ground. The new mouth shoulder and lateral edges are visually plain. Neither is a final material or drainage treatment.

## Published JPEG manifest

These are the seven saved public files used above. The links identify their origin. Availability from the reviewer's network is unverified. Compare the published JPEG bytes before resizing or recompression. No original images are attached here.

| Source | Pixels | SHA-256 |
|---|---|---|
| [Restaurante-Camper-park-Gregorio-Beach.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/Restaurante-Camper-park-Gregorio-Beach.jpg) | 1150 × 500 | `c2e8a42f22f719f932105f1e94ba84d07238ba429da27dd73c0e993720a2f3ee` |
| [restaurante-secundaria.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/restaurante-secundaria.jpg) | 300 × 300 | `8e40ea02d8aeb00cad1aaf64f3c6785faf4f9b1ffc68c4b035dd8e6355925057` |
| [terraza-restaurante.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/terraza-restaurante.jpg) | 300 × 300 | `18b44bca1f6752e2afa2f64f24cfac34e944a6022bdff8910c91b91368f0d6d1` |
| [restaurante-galeria.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/restaurante-galeria.jpg) | 500 × 500 | `ca70d7e32a4d6c70d93cf7b5ba56ac26203a228a066d45521791f53b805047e8` |
| [Galeria-entrada.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada.jpg) | 500 × 500 | `77ec3e746e4f5a3cf85fb718c39688666cab6d854bc70f8a40c7e5e50afa6fd3` |
| [Galeria-entrada-camping.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/Galeria-entrada-camping.jpg) | 500 × 500 | `b632bb0c355cdda274d1f74fcefa1a0414bac773a44f32e65bc7a85c39c9a568` |
| [parking-galeria.jpg](https://gregoriobeach.com/wp-content/uploads/2023/05/parking-galeria.jpg) | 500 × 500 | `19c16d207e7e5fb726c1e2a4b19c78d6e1d81ce6967fc2608fe04f65a710a76f` |
