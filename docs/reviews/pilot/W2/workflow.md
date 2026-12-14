# Residential experiment and proposed PRD amendments

## What to reuse

**Measure the section before choosing a facade.** The two opposing registry planes and the 1.72 m tile band ruled out the unchanged route axis more quickly than the camera pins. The sequence reveals where a lawn ends, where a wall steps back and where a single house door replaces the garden wall. The return view distinguishes the small gate from the double gate. Full-size Drive crops were most useful for the drain, iron covers, blue corner inserts and the planted lip. The map projection is the fastest way to expose a collision. It cannot prove the gate taper.

**Kit candidates.** In details.ts, parameterise the joinery width, sill height, facing normal, glazing, shutter slat spacing, iron bar pattern, stile width, hinges and lintel depth. The recessed court needs independently positioned jambs, head, floor, stair count, ramp side and sill. Reuse a two-sided mesh builder for the other orientation instead of rotating a complete house. Preserve the distinction between a wall entrance, a private recess and a through passage. Existing sign generation is adequate for street names. Leave resident plates blank.

**What needs bespoke work.** Keep each frontage schedule hand-authored, keyed to the measured wall segment and the image showing the opening. Vary the actual number of bays, private wall offsets, direction of gates, roof termination and depth of shade. Repeating and recolouring one door module would miss the NW lawn return, SE low crest, paired cypresses, twin risers, the terminal mailbox and the change to insert paving. The particular gate vine, individual tree forks and canopy above the passage need silhouettes checked from both directions. Upper openings and roofs here remain interpretive.

**Plant construction.** A main stem with progressively smaller branches, leaf clusters rooted on branch segments and folded leaf surfaces gives a more intelligible silhouette at eye height than detached random leaves. Sweeping a midrib in nine sections makes broad Strelitzia blades read differently from the narrow date-palm-like leaflets and the clipped edging. Wall-trained stems should rise at the wall, fork and drape from a supported horizontal shoot. The first diagonal gate stem showed why a plausible root and endpoint alone are insufficient. Check each intervening point. Sample the actual soil top, including any step or grade. A three-centimetre air gap survived several normal eye-height stills. Thin stems and regular spray spacing remain visible in W2.

**Materials.** Keep shared timber, glass, rubber, iron and the pilot lighting pipeline. The original heavy wall relief looked like dark masonry in shade on this orientation. W2 reduces high-frequency relief, moves splash darkening to the local grade, gives loose soil its own grain, and carries the same UVs across all graded strips. Use one lattice for the lane, reserve blue inserts for the private landing, and distinguish seams in photographed material from renderer seams. The shadowed bed needed a local reflected-light term even with correct albedo. The proposed common shader change has a spatial fade and honours Bounce. Check W1 and B0 separately before adopting it. Enlarging the shadow fit can trade sharpness on other routes for coverage at Dalí.

## Geometry cost

Headless Chromium with software WebGL on the Cloud Linux machine. Each row is an isolated W2 build using the pilot materials in the same browser. CPU times are single observations during concurrent checks. Attribute and index byte counts exclude JS objects, temporary arrays, renderer state, shadows, materials and shared meshes.

| Foliage setting | Indexed triangles | Attribute and index bytes | Mesh batches | CPU construction |
|---|---:|---:|---:|---:|
| 0.50 performance | 346,150 | 28,822,140 | 21 | 441 ms |
| 0.80 balanced | 381,714 | 31,793,316 | 21 | 465 ms |
| 1.00 high | 390,402 | 32,519,580 | 21 | 760 ms |

Full density adds 44,252 triangles and 3,697,440 bytes over performance. The geometry count rises 12.8% without increasing the number of material batches. Those 21 batches are not the renderer’s total draw calls. Multiple passes, in particular shadows, can submit geometry again. The module currently stays resident. Before repeating it across entire streets, split plant batches at frontage boundaries, instance leaf sprays and reuse branch profiles with a reduced distant tier. Profile the same route, lights, preset and resolution on a physical phone and desktop. Neither a safe frame-time threshold nor the PRD 30 fps / 10% p95 target was established here.

## Better review instructions

The most productive request was “try to cross every side connection from the last metre of the old route, sample every five centimetres and give the failed coordinates.” It exposed the Miguel gap despite three successful return walks along Eva. Request a camera facing the other direction from the same corner, a low view under each planter, an audit of leaf roots against the soil formula and a straight-down view on both sides of each material join. Ask the reviewer to distinguish a wrong camera from a missing asset. A generic realism score hid the unsupported vine direction and the shift in tile orientation.

For the next PRD revision propose these additions.

1. Require a signed cross-section at every narrow point with both registry faces, tile edges, centre joint, legal player centre and uncertainty. Publish joins with adjacent owners before closing paving.
2. Require source-qualified frontage schedules. Use separate fields for observed opening order, approximate depths, confirmed through access and replacement of filler.
3. Add a transverse player test for every retained side route and a down-ray check of each landing. Verify empty space at eye height and floor support separately.
4. Reset camera metering before comparing two isolated stills. Also walk continuously with adaptation enabled to check transitions. Record a physical device, p95 frame time, shadow-pass cost and peak resident bytes before declaring a performance budget.
5. Treat an unfinished neighbouring backdrop as an explicit visual dependency. Keep the handoff photograph in the report until the neighbouring package passes. Do not hide missing streets with decorative foliage.
