# Villacana Venture — restaurant interiors implementation specification

**Scope:** Bistro Enrique’s and 90 Miles piano bar, Villacana, Estepona, Spain  
**Target:** Existing browser-based Three.js game; asset pipeline should also permit later Godot/Unreal reuse.  
**Status:** v0.1 — reference-led reconstruction, not a measured architectural survey.

## 1. Objective

Create recognisable, walkable interiors for the two adjacent restaurants, integrated into the existing Villacana world, rather than generic restaurant rooms. Match the actual location and exterior envelope as closely as available evidence allows; recreate the distinctive bars, furnishings, lighting and terrace connections. Keep architecture and decorative assets independent so geometry can be corrected later without rebuilding furniture.

Deliver in two separately reviewable workstreams:

- **A — Layout building:** building placement, coordinate system, room geometry, entrances, floor levels, structural features, windows, balcony/terrace, collisions and navigation. Use simple proxy geometry first.
- **B — Asset building:** reusable detailed models, materials, furniture, bars, instruments, props and lighting fixtures. Build independently against the agreed dimensions and sockets from A.

Do not replace the existing game engine, world or control scheme. Inspect the repository first and reuse its conventions. The specification does not assume an exact source file structure, dependency version or existing coordinate scale.

## 2. Visual references and evidence

### 90 Miles — concept board

![90 Miles inferred layout and render concept](references/90-miles-concept.png)

### 90 Miles — interior photo sphere

![90 Miles interior, equirectangular photo sphere](references/90-miles-360.jpg)

A Google Maps photo sphere taken inside 90 Miles (Imagery © Google). David gives it as 36.4544888, −5.050191, view heading about 325°. The file also carries a Guru360 watermark. It is a photograph of the room, not a measured plan. The evidence register says what it shows and what it does not fix.

### 90 Miles — entrance and hallway

![90 Miles arched entrance](references/90-miles-360-entrance.jpg)

![90 Miles entrance hall and toilets](references/90-miles-360-hallway.jpg)

The entrance sphere and the hallway sphere are the same door, outside and then inside (Imagery © Google). The hall greybox is that sequence: garden door, slate hall, two toilet half-doors, arch into the dining room. All three sphere links, with lat, lng and heading, are in [photo-spheres.md](photo-spheres.md). The same pins are on the photo map and open the Google Maps links.

### Bistro Enrique’s — concept board

![Bistro Enrique’s inferred layout and render concept](references/enriques-concept.png)

**Both boards are AI-generated interpretations, not photographs, cadastral drawings or measured plans.** Use them as targets for character, spatial arrangement and material palette. Where the boards conflict with genuine photos or the owner's recollection, the genuine evidence takes priority. The generated satellite inset on Enrique's board is illustrative and must not be used for world placement. The boards contain approximate dimensions, furniture positions and other invented details; do not treat these as verified. Do not use the boards themselves as in-game textures.

### Source links

| Reference | URL / purpose |
|---|---|
| Enrique’s community page | https://villacana.com/enrique/ — photographs and context |
| Enrique’s bar | https://villacana.com/wp-content/uploads/2024/02/enrique-3.jpeg — bar and seating area |
| Enrique’s back bar | https://villacana.com/wp-content/uploads/2024/02/enrique-2.jpeg — shelving and equipment |
| Enrique’s exterior | https://villacana.com/wp-content/uploads/2024/02/enrique-1.jpeg |
| Enrique’s dining room | https://villacana.com/wp-content/uploads/2024/02/enrique-4.jpeg |
| 90 Miles community page | https://villacana.com/90miles/ |
| 90 Miles interior | https://villacana.com/wp-content/uploads/2024/02/90miles1.jpg |
| 90 Miles terrace | https://villacana.com/wp-content/uploads/2024/02/90miles2.jpg |
| 90 Miles historical photographs | https://www.myguidemarbella.com/nightlife/90-miles-piano-bar |
| Enrique’s 2019 event coverage | https://pinsapos.blogspot.com/2019/12/ — photos/videos may reveal additional room angles |
| Enrique’s Google Maps | https://www.google.com/maps/search/?api=1&query=Bistro+Enriques+Villacana+Estepona |
| 90 Miles Google Maps | https://www.google.com/maps/search/?api=1&query=90+Miles+Villacana+Estepona |
| Villacana satellite view | https://www.google.com/maps?q=Villacana+Estepona+Spain&t=k&z=19 |

Links are carried forward from the research conversation; they have not been revalidated for this package. The 90 Miles photo sphere above is the owner's copy of a Google Maps photo sphere and is kept with this spec. It is not a game texture. Inspect these references when accessible; log unavailable links and conflicts. Use externally sourced imagery only as permitted; do not scrape or redistribute proprietary Google imagery or restaurant photos as game textures without appropriate rights.

### Evidence hierarchy

1. Measured site survey, actual architectural drawings, on-site measurements (not currently available).
2. User's direct recollection and genuine photographs/video, cross-checked for date and viewpoint.
3. Map imagery and existing world model for external position, orientation and footprint (not reliable for interior partition walls).
4. Generated concept boards and typical furniture dimensions: modelling hypotheses only.

Record each important spatial claim with `source`, `confidence` (confirmed / inferred / placeholder), and `notes`. Historical photographs may depict different renovation eras; aim for the appearance shown in the community photos, using older photographs where compatible. Flag conflicting features instead of combining them silently.

## 3. Shared world placement

Both restaurants are adjacent within Villacana's main poolside restaurant area. Exact unit boundaries, elevation, entrances, georeferenced footprint, and shared-wall geometry are **not established** in this package. Do not infer them from the generated map. 

A1 placement tasks:

1. Inspect current Villacana scene, map coordinates, buildings, terrain, pools and pedestrian paths. Identify the existing candidate restaurant structure; do not duplicate it.
2. Compare the real map pins, satellite footprint and exterior photographs with the current model. Use stable landmarks (main pool, building corners, paths, terrace edge) to establish correspondence. Record source coordinates and the world-coordinate transform where known.
3. Create one shared parent for the restaurant complex, with independent child transforms for each venue. Retain the existing exterior geometry where appropriate and integrate interior openings rather than leaving overlapping shells.
4. Place provisional unit boundaries, terrace floor elevations, and entries. If exact registration cannot be established, make the world transforms adjustable and label placement provisional. Do not report a confirmed positional match based solely on a map pin.
5. Produce a top-down debug view with named rooms, entrances, terrace, pool, north/world axes, and dimension annotations. Record uncertainties and screenshots before detailing.

## 4. Layout workstream (A)

### A2. 90 Miles — public bar room

**User-confirmed relative arrangement:** standing facing the far wall, the main bar is along that far wall; the small stage and piano are to the left; windows and balcony are to the right. The entrance is not confirmed. The concept assumes entry from the near side only for initial blockout.

```
                  FAR WALL
       ┌───────────────────────────┐
       │        MAIN BAR           │
       │ stage /                   │
       │ piano    tables           │ windows
       │          column?          │ / balcony
       │          tables           │
       └───── entry? ──────────────┘
```

| Component | Initial proxy dimensions / positioning | Evidence status |
|---|---|---|
| Main room clear envelope | 12 × 8 m | Illustrative, resize after evidence |
| Ceiling height | 2.8 m | Placeholder |
| Bar | 8 m long × 0.65 m deep front counter; 1.1 m counter height; back-bar/service aisle separate | Far-wall placement confirmed; extent and dimensions inferred |
| Stage | 3 × 2.5 m, 0.2 m high, left side | Left-side stage confirmed; shape/height inferred |
| Piano | White piano on or by stage | Position and colour supported by recollection/historical reference; exact model TBD |
| Column | Cylinder, diameter 0.45 m, provisional mid-room | Presence referenced in historical photograph; position/size TBD |
| Glazing | Right-hand frontage, opening to balcony | Side confirmed; exact bay arrangement TBD |
| Balcony | Placeholder depth 2 m outside clear interior envelope | Existence/side confirmed; dimensions and railing TBD |
| Entrance | Provisional opening on near wall, 1.4 m clear | Unconfirmed |
| Seating | Start with 5–6 loose tables; leave clear main routes | Flexible placeholder; no verified capacity |

Geometry requirements: dark ceiling, tiled floor, bar and back-bar volume, stage platform, structural column, walls, windows/door frames, balcony floor and perimeter rail, plausible threshold connection to existing exterior. Main seating is an unobstructed zone, not a fixed architectural partition. Do not model unseen kitchen, storage or toilets as accurate spaces; use closed placeholder doors only where supported by evidence.

### A3. Bistro Enrique’s — bar room and adjoining dining room

From the earlier photo interpretation: long light-coloured masonry bar with black countertop, turquoise patterned front, bar stools and brass pendant lighting; large windows, terracotta flooring, window-side seating, column(s), adjoining dining area and terrace. Relative placement of adjacent rooms, exterior entrances and partitions is less certain than at 90 Miles. The generated board assumes a side dining room and a glazed frontage facing the pool/terrace. These are blockout choices to verify.

```
                    BACK WALL
        ┌────────────────────────┬─────────────┐
        │        LONG BAR        │             │
        │        bar stools      │ adjoining   │
        │                        │ dining room?│
        │   seating    column?   │             │
 entry? ├────────────────────────┴─────────────┤
        │        glazed frontage / doors       │
        └──────────────────────────────────────┘
                    TERRACE / POOL SIDE
```

| Component | Initial proxy dimensions / positioning | Evidence status |
|---|---|---|
| Main bar room | 12 × 8 m | Placeholder |
| Adjoining dining zone | 5 × 8 m alongside main room | Illustrative; side/connection TBD |
| Combined clear interior width | 17 m, before walls | Illustrative; constrain to real shell |
| Ceiling height | 2.8 m | Placeholder |
| Bar | 7.5 m long × 0.65 m deep front counter; 1.1 m high | Form/materials supported by reference; length TBD |
| Bar stools | 8 proxies, adjustable spacing | Approximate count from previous photo interpretation |
| Back bar | Shelving, mirrors, service counter/fridge volumes | Reference-led, positions TBD |
| Windows | Glazed frontage with window-side seating | Photo-supported; exact orientation/bays TBD |
| Column(s) | One initial proxy in bar room; additional columns only with evidence | Presence photo-supported, number/location TBD |
| Terrace | 2.5 m provisional depth, connect to existing exterior levels | Existence supported; footprint, rail/stairs TBD |
| Entrance | Provisional side opening; adjust after site placement | Unconfirmed |

Do not force a 17 m width if the existing footprint is smaller. Prioritise the main public bar space; keep the dining room and terrace as separate geometry groups. Allow the dining room's side and connection to change without altering the bar assets.

### A4. Implementation contract

- Prefer existing engine units and transforms. If one unit is one metre, document this; otherwise explicitly convert. For local authoring, define X left/right, Y up, Z depth, with a consistent room-facing orientation. Document which local direction corresponds to the far wall. Exporters must preserve scale and orientation.
- Keep venue footprints, openings, bar/stage anchors, terrace extents and furniture zones in editable configuration or existing scene data rather than hard-coding them across rendering files.
- Use distinct named groups for exterior shell, interior structural geometry, openings, terrace, collision proxies, asset anchors, and lighting. Preserve independent editing of both venues.
- Provide stable anchor IDs for front bar, back bar, stage, piano, glazing, table positions and pendant lights. Suggested IDs: `90miles.bar`, `90miles.stage`, `90miles.piano`, `enriques.bar`, `enriques.backbar`, `enriques.dining`, `enriques.terrace`. The actual naming should follow the repository's conventions.
- Generate geometry and collision data from the same dimensions where practical. Use simple colliders, not detailed meshes, for walls, columns, counter and terrace barriers. Keep doors walkable, prevent crossing glazing or falling from balcony, and handle stage/threshold steps using the existing movement system.
- Target a 1.0–1.2 m clear main route as a provisional gameplay guideline; secondary routes must accommodate the existing player collider. Counter staff area need not be accessible unless the existing game supports it. Do not represent these choices as regulatory compliance.
- No decorative geometry, custom detailed props or photoreal lighting required for A review. Greybox screenshots should show the complete spatial structure without decoration.

### A5. Layout acceptance gate

- Both venues appear in the existing world, not in isolated demo scenes only.
- The player can enter/exit each public room via a connected route and reach its appropriate terrace/balcony; no overlap with existing buildings, floors or pool.
- From the 90 Miles entrance/near-side viewpoint, the bar is ahead, stage left, balcony right.
- Enrique's long bar, window-side seating and adjoining room are readable as separate zones.
- Debug floorplan, camera screenshots and evidence register clearly label inferred dimensions/placement. Show both venues in one exterior view.
- Collision and navigation checks pass for entries, walls, counters, steps and balcony railings. Existing movement and unrelated locations remain unchanged.
- Freeze a versioned anchor/layout contract for B; retain the ability to revise it later.

## 5. Asset workstream (B)

Begin shared prop modelling in parallel with A. Final fitted bar assemblies, window spans and stage shapes must use A's approved anchor/dimension contract. Prioritise distinctive restaurant-specific assets over generic clutter.

### B1. Asset inventory

| ID / family | Venue | Priority | Visual target and modularity |
|---|---|---|---|
| `bar90_front` | 90 Miles | P0 | Deep red/burgundy counter, rounded ends only if reference supports; separate front, top and end modules |
| `bar90_back` | 90 Miles | P0 | Illuminated shelving and circular wine storage; reusable shelf segments |
| `piano_white` | 90 Miles | P0 | White piano, bench optional; exact type/shape to verify; stage anchor |
| `stage_wood` | 90 Miles | P0 | Dark timber platform finish; structural dimensions driven by A |
| `bar_enrique_front` | Enrique’s | P0 | White masonry, black worktop, turquoise tile motif; modular straight segments and optional end caps |
| `bar_enrique_back` | Enrique’s | P0 | Mirrors/shelving, bottles, drinks equipment, undercounter appliances; reference-led |
| `pendant_brass` | Enrique’s | P0 | Warm brass pendant; fixture mesh separate from light source |
| `stool` variants | Both | P0 | Venue-specific seat/leg materials; 0.7–0.8 m seat height proxy |
| `dining_table` / `chair` | Both | P0 | Square wood tables, 0.75 m nominal height; 90 Miles grey/red seating and Enrique’s wicker-style seating where supported |
| `terracotta_tile` | Both | P0 | Tileable PBR material, repeat scale adjustable; verify each venue's flooring |
| `wall_plaster` / `ceiling` | Both | P0 | Warm white/cream plaster and dark ceiling variant for 90 Miles |
| `window_door_rail` | Both | P0 | Reusable glazing, frames, door panels, balcony/terrace railing; fitted by A |
| `bottles_glasses` | Both | P1 | Generic bottles, glassware and bar accessories; atlas/instancing; avoid branded logos unless authorised |
| `bar_equipment` | Both | P1 | Beer taps, fridge, coffee machine, register, sink; only visible props where supported |
| `speaker_tv_mic` | 90 Miles | P1 | PA speakers, TV, mic stand if supported by reference |
| `planter_bougainvillea` | Both | P1 | Mediterranean greenery, terrace pots; reusable world assets where available |
| `signage` | Both | P1 | Distinctive venue names, reference-based styling, no unlicensed logo artwork |
| `tableware_decor` | Both | P2 | Plates, napkins, candle lamps, frames; avoid filling every table identically |

P0 = recognisability and basic gameplay; P1 = detail; P2 = polish. Do not invent a grand piano, fixed stage shape, arched shelving, or exact chair upholstery merely because the concept renders show it; verify with photographs when possible and note any artistic choices.

### B2. Asset production contract

- Prefer repository-native asset workflow. If none exists, use Blender or compatible source authoring and export glTF 2.0 binary (`.glb`). Preserve editable sources when practical, and keep texture and asset manifests versioned.
- Author meshes at realistic metre scale with consistent upright orientation, applied transforms, meaningful mesh names, and pivots on the floor/contact surface or module origin. Include collision bounds separately when required. Test exports with the project's actual loader.
- Use PBR base colour, roughness, metallic, normal maps where useful; baked AO optional. Choose repeatable tile materials and reuse material instances. Set colour space correctly; do not bake lighting into base colour textures.
- Use instancing or shared geometry/materials for repeated chairs, stools, bottles, tiles and tables; use texture atlases and LODs where worthwhile. Avoid oversized unique textures for small props. Prefer 512–1024px maps for ordinary props and up to 2048px for hero or shared architectural textures as a starting budget, then profile.
- Avoid dozens of independent real-time shadow lights. Use emissive back-bar strips and practical fixtures, selective real lights and existing scene lighting. Give 90 Miles warm, dim entertainment lighting; Enrique’s brighter daytime ambience. Avoid overexposed windows and excessive transparent layers.
- Reuse existing world plants, furniture and materials when visually appropriate. Do not copy or redistribute copyrighted images/models without permission. Record provenance, licence and attribution for third-party assets.
- Keep all restaurant assets independently replaceable; no venue shell permanently baked into a decorative asset. Asset IDs should be stable even if model file names change.

### B3. Asset review gate

- Asset contact sheet and inventory indicate status, dimensions, file, anchor compatibility and provenance for each P0 model.
- Each hero asset is previewed in isolation, then integrated into the approved greybox at correct scale. No major clipping, floating props, incorrect texture colour space or missing textures.
- Recognisable differences between venues: red 90 Miles bar/white piano versus Enrique’s turquoise/black bar and brass lighting.
- Confirm furniture is not obstructing the required player routes. Reuse collision primitives from A where possible.
- Profile both venues in the integrated scene on the same test device/settings as the baseline. Record frame time, draw calls, triangles, texture memory where accessible, and asset transfer size. Starting target: maintain the existing project's performance budget; if none exists, aim for no more than 15% increase in median frame time in a matched representative run, with any exceptions documented and reviewed. This is a provisional engineering target, not a verified current benchmark.
- Lazy-load venue detail if compatible with the current game; gracefully fall back to proxy geometry if an asset fails to load. No regression in existing outdoor play.

## 6. Suggested delivery sequence and parallel tasks

| Phase | Layout workstream A | Asset workstream B | Exit checkpoint |
|---|---|---|---|
| 0 | Repo audit, site correspondence, evidence log | Audit existing assets and loaders | Plan and file touch list |
| 1 | Both room/terrace greyboxes, entrances, collisions | Shared chairs, tables, generic materials, hero asset research | Approve layout and anchor contract |
| 2 | Refine confirmed geometry, integrate debug floorplans | Venue-specific bars, back bars, stage/piano, glazing and pendants | Approve hero asset previews |
| 3 | Integration, collision and visual checks | Fit detailed assets, lighting, shared props and optimisation | Playable integrated interiors |
| 4 | Correct evidence-backed discrepancies | Polish and performance fixes | Review screenshots and tests |

Use separate branches or PRs if suitable: `feature/villacana-restaurant-layouts` and `feature/villacana-restaurant-assets`. Agree shared anchor/manifest files before both branches modify them, and avoid concurrent changes to the same scene registry. Layout PR can reference proxy assets; asset PR should build against the frozen contract and integrate after layout review.

## 7. Tests, logs and handoff

Use the existing repository test runner, build and lint workflow. Add tests appropriate to its architecture for transforms, unit scaling, unique anchors, asset manifest resolution, collision and transitions. If browser automation exists, add smoke tests covering entry, walk-through and exit for each venue, and record screenshot evidence. Do not claim tests have passed without executing them.

Maintain a small evidence/decision log (`evidence`, `assumption`, `confidence`, `verification_needed`), a change log, and evaluation records (baseline vs final performance, screenshots, test results). Use existing spec/log directories if present. Suggested screenshot views: exterior of both venues and pool, top-down greyboxes, each venue entrance facing the bar, 90 Miles piano area, Enrique’s bar and terrace, and outdoor re-entry.

Definition of done: layout and asset workstreams separately reviewable; both interiors integrated in the game; player navigation and relevant tests pass; references and assumptions documented; exact unverified geometry remains configurable; no unrelated engine rewrite, game-wide retexturing or deployment.

## 8. Cursor kickoff prompt

> Read this specification and inspect both PNG concept boards under `references/`. Audit the existing Villacana Venture repository before coding. Identify the scene, world scale, building placement, asset loader, collision/player controller, tests and existing assets. Review the source photograph links where available. Report which real-world claims can be verified and which remain assumptions. Create a concise implementation plan and evidence register for two separate workstreams: A (layout building) and B (asset building). Begin A with a playable greybox for both adjacent restaurants and stable asset anchors, using the existing engine and controls. Preserve the existing outdoor world. Keep exact unverified placement, room dimensions, entrances and partition geometry configurable. Do not implement decorative assets beyond proxies in the layout PR. B may proceed independently with reusable shared props and materials, then use A's anchor/dimension contract for venue-specific assets. Run existing checks and add targeted tests; provide screenshot evidence and a file-level handoff. Treat both AI concept images as illustrative, not measured floor plans, and do not use the generated map inset for georeferencing. Stop at the layout review gate before final fitting of the detailed assets. Do not deploy or merge automatically.
