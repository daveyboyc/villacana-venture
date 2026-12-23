# North Pool · source and pilot comparison

**#451 · Survey only · HOLD** at `2b30334609ac0676cd3df1bb30d26cdbcd1a4137`. Coordinates are metres east and south. The north-up diagram compares the master paths, registry buildings, terrace outlines, garden hedges, traced apron and water to pilot code. It does not establish access. The dotted blue rectangle is the raw garden envelope before clearance and collision. Red lines are the pilot hedge centrelines. The numbers locate the three northern patio openings.

![North Pool plan and conflicts](survey-map.png)

## Evidence and limits

- Reviewed project photographs in `public/photos-ref` and the saved Inspect Layout and Show details pairs in `docs/reviews/north-pool-north-frontage` and `docs/reviews/north-pool-station-details`. These are archived model views. The pilot has its own renderer. The model checks `check_north_pool_frontages.py`, `check_north_pool_gardens.py` and `check_raised_terraces.py` pass on this baseline.
- `data/photo_poses.json` puts IMG_2204, 2205 and 2206 at one elevated station (−170.286, 8.551, 36.593), yaw 333.29°, 3.93° and 299.63°. The first captures the courtyard looking northwest, the second the east tongue and facing houses looking nearly north, the third the west garden looking west-northwest. They share a viewpoint, so matching all three does not triangulate depth. IMG_2207 and 2208 have initial estimates only. Use them for the tiled foreground, yucca and southwest garden. H8 faces east and H17 west at visitor height.
- IMG_2363 from above and 2974 down the lane show the gateway. IMG_3170 supports the two lane covers, paired iron leaves, rounded white planter, pink border and private stair. IMG_3169 shows the lawn, slatted hatch border and branched yucca. IMG_3168 shows a curved deck, planting and shuttered houses. The area brief disputes some of these pins. Keep the ground views as visual references until independently registered. No new point is fixed by them.

## Baseline stills

The 360 × 480 midday H8 baseline shows two life rings, a ladder, squared pump, dark curving coping shadow and a very thin leaning crown against the house. At x 145–280, y 115–215 the repeated dark shutters and worn plaster dominate an almost bare frontage. The full-width straight turf edge beside the pump needs a low reverse check. H10 at x 112–248, y 175–237 shows a dark band below the far plaster, an exposed pale trunk and a sparse border above the fork. Keep the readable cover edges, gate shadow and white plaster when testing the connected garden light. These are diagnostic observations only.

## Perimeter findings

| Sector | Evidence | Difference and retest |
| --- | --- | --- |
| East approach | `site.ts` pool-link runs from (−164.75,18.93) to (−168.60,19.70). The apron at z 19.70 begins near x −170.56. Subtracting estimated rounded end radius 1.16 m leaves about 0.80 m turf on this east-west section. IMG_2205 shows lawn around the housing. | Keep grass. A walking rectangle ending at −168.30 cannot locate the stone edge. The central sightline meets the pump exclusion. Cross obliquely south of the pump. Check low along both edges and reverse. |
| Pump and services | The rotated pump o4 at (−171.28,19.60) matches the master fit. Separate `np-east-deck-hatch` at (−169.65,18.10), 1.18 × 0.84 m at 20°, has stone infill and slatted white border. Four dark lawn covers are listed separately in `data/north_pool_frontages.json`. | Baseline `pool.ts` only builds the casing in addition to the common kit. North `poolPlan.ts` has no showers, covers or drains. The generic circular cover cannot stand in for the rectangular hatch. Check for grass piercing the hatch. Keep the paired Elena covers distinct. |
| Shower conflict | The east shower point (−171.17,19.19) transforms to pump-local (+0.348,−0.243) after undoing the 40.1° turn. This lies **inside** the ±0.55 × ±0.45 m casing. The recorded 0.32 m agreement cannot resolve the interference. | Do not instantiate through the casing. Measure from a side-on view. Separately verify the twin north posts at (−178.65,14.55) and (−178.15,14.30) against deck edge, orientations and the approach to steps o1. Preserve the two ladders o2/o3, three life rings and water collision. |
| North row | IMG_2204/2205 and `raised_terraces.json` show the low white plinth with two-riser openings centred near (−178.44,9.99), (−174.61,10.02) and (−170.26,9.40). Widths 1.20, 1.15 and 1.15 m. The master rise is 0.40 m within the 0.25–0.40 m survey range. | `foliage.ts` places a straight hedge at z 11.10 from x −183.8 to −171.3, crossing the paving near x −179.35 and ending before opening 3. Use separate runs behind the traced plinth. Keep each opening visible and private. Check low across edges 4 and 5 to (−167.21,8.97). The model also leaves the east end short for the lane. |
| Facing homes | West to east in the upper station views are a tiled balcony, narrow moulded French opening with iron rails, arched recess above blue stripes, alley canopy, parasol house with trimmed window, shutter bank, second tiled balcony, arched windows and recessed porches. Grey and white retractable awnings shelter seating. Bougainvillea at (−187.6,11.31), (−184.5,9.42) and (−177.8,5.76). | `architecture.ts` lines 745–746 choose awnings and balconies probabilistically. The pilot does not consume `north_pool_frontages.json`. Verify each bay before replacing generated pieces. Check the grey awning against the bare forked pollard o12 (−175.35,7.0), currently a leafy tree call. H10 and H8 must retain readable wall feet and dark shutters. |
| Northeast tree | Feathery tree o9 (−168.46,11.70) is on the lawn. `objects.json` permits canopy overhang. | `foliage.ts` line 1837 returns before generating the tree or its obstacle because `architecture.ts` onPaving counts the entire garden rectangle plus 0.30 m. A different short palm is generated at (−169.9,11.6). Check a trunk-only exclusion and verify the adjacent path before altering collision. |
| West | IMG_2206 shows a curved white retaining wall, clipped hedge, mature tree, oleander and six patterned risers with a rail near (−189.27,17.8). Model rise 1.0 m within 0.9–1.1 m, estimated width 1.32 m. Rear houses 6165501UF1366N_part5 and part1 have unresolved floor connections. | The straight pilot hedge x −184.5 from z 11.4 to 26.8 crosses the model path around z 14.7. The path reaches x −187.8 beyond the pilot envelope. Keep the west lane, tiled stair and north alley separate. Trace the curved edge before introducing private returns. |
| Southwest and south | IMG_2204, 2206 and 2208 show Strelitzia o7/o8 at the apron, hibiscus and pale kerb, two capped brown gates at (−187.0,31.08) and (−182.37,31.22), plumbago, bougainvillea and the terracotta patio. The roof station looks down over weathered tile coping. | The two Strelitzia anchors match. The pilot hedge z 28.85 cuts across the model path near (−176.44,28.85). The white wall from x −185 to −168.3 at z 29.50 presents another visual obstruction. The long photographed hedge runs diagonally from about (−175.3,29.8) to (−168.2,25.7). Keep the unseen passage closed pending reciprocal evidence and #434 coordination. |
| Gate return | IMG_3169/3170 show multiple rooted trunks, a bin and broad leaves under the yucca, dense low pink blooms, hedge, recessed dark door, ironwork and three private rises beside the round planter. | Retain the gate and both covers. Treat the proposed stair toe from local GATE (−3.75,1.79) to (−4.43,2.24) as provisional until the upper landing, facade and rise are measured together. Do not connect a private threshold. |

## Measurements still needed

The LiDAR comparison in `docs/reviews/lidar-levels` places the north deck about 0.80 m above the middle deck. The later master ground is about +0.82 m. The pilot uses local Elena zero at the pool and water −0.16 m. Do not add the master offset to isolated pilot assets. Rerun the survey and align datums before changing levels. The older 1.0–1.2 m roof discrepancy was attributable to ground height.

1. From both sides of the pump, take overlapping low and standing views showing casing corners, shower base, hatch, turf, path tip and coping with a scale. Repeat for the northern shower bases, ladder sockets and submerged treads.
2. From the north path, look squarely at each plinth opening and back from both obliques. Include hedge ends, sill lines, awning anchors and the Calle Isabel end. From the gate garden photograph the private stair side-on with its landing visible. Stay on public ground.
3. From the west curve, include the entire stair and adjacent wall. Repeat the southwest approach towards Dalí and back, including the two gates, path split and hedge ends. Consolidate with `north-pool-west-stair`, `north-pool-north-row-ground` and `north-pool-dali-approach` in the existing request register.

Geometry corrections need at least two solved cameras or one solved camera and the georeferenced aerial, ≤0.30 m RMS on changed points, held-out errors, independent overlay review and current scoped placement evidence. Preserve disputed edges, record estimates and do not promote survey or movement checks to photographic approval.

## First pilot comparison

The survey above describes the pre-change scene. Coordinator owns #451 on
`pilot/issue-451` at marker `2bf3281c` from `3882769d`. The other input
is #449, draft #460. Keep the drafts separate and review the combined scene
before either can land. Do not edit D2 or the master evidence.

Independent A reviewed the original Layout and detail captures, aerial and
IMG_2204/2205 at 3882769d and 2b303346. Scoped provisional reuse only.
Both views share an elevated station. They cannot establish independent depth.

* Reuse the north shower pair from north_pool_frontages at the recorded
  10° turn. Feet lie 0.235 and 0.327 m inside the apron. The 2.21 m swan neck,
  0.38 m projection and fittings approximate build_north_pool_kit.py. Replace
  from side and frontal measurements. Keep the east post omitted.
* A held a raised hatch. The model's 1.18 × 0.84 m frame at 20° contains
  apron points (−170.16,17.93) and (−170.23,18.14). Use a flush inlay with
  depth bias, preserving grass and slab boundaries, grade and walking surface.
  The 77 mm rim, 26 mm slot spacing and aggregate are low-confidence estimates.
  Replace after a scaled close-up of the full frame and stone pattern.
* A supported o9 at its existing anchor in the shared #449 foliage pass.
  Check the trunk, contact, shadow and hatch grass clearance on that combination.

B independently walked #449 d5ec67a4. The first traced apron contact was
(−170.452,20.728), the last (−170.434,20.799). The centreline past the
rounded stone leaves about 0.818 m of provisional lawn. The tourist crosses
obliquely south of the pump. Both circuits stayed on the apron at local
zero. Minimum water separation was 0.404 m on return at (−181.549,20.001).
The 142.38 m round trip includes repeated travel. Visually accepted length
remains zero. Repeat after each change with the current #460 diagnostic.

Review H17, H8, pumpHatch, deckLow, ladderEast, ladderSouth and gateReturn
in both lights alongside the elbow, gate and H1 controls in scripts/pilot_H1.cjs
from #460. Camera presets use their own sun. Free poses inherit H1. Inspect
the hatch edge for z-fighting, look down at both shower bases and run
ROUTE=north for the complete return. The trial does not establish placement
approval, device performance or photographic acceptance.

### Hatch retest

V held the uniform centre in the first combined midday pumpHatch frame at
x 30–330, y 165–374. IMG_3169 lower right shows a pale banded stone,
a warm margin and several rows of small openings. The second trial replaces
the single slots with an estimated 24 × 9 mm grid and filters distant slots.
The roughly 50 mm warm shoulder and mineral pattern remain provisional.
Recheck from pumpHatch, gateReturn and a low oblique before approval.

### Drainage under oblique light

Retest c88934bd showed that averaging both axes together erased all visible
bars in pumpHatch at x 30–252 and y 245–375. Filter rows and bars separately
with their projected pixel sizes. Preserve the average open fraction at
distance and reduce contrast in the pale stone. Compare against the first
two trials under both lights. No change to location, outer profile or grade.

### Pump and metalwork retest

A compared IMG_2204 (x1234–1351, y780–853) and IMG_2205 (x591–688,
y754–831). Both show one broad, pale recessed vent below a stepped lid.
Retain o4 at (−171.28,19.60), turn 40.1°, 1.10 × .90 m body and .57 m
height. The master kit suggests nine horizontal blades. The .96 × .342 m
opening, blade section, pitch and toe are provisional. B measured all
18 blade ends seated 1 mm into the sides, with 3.47 mm rear clearance.
No second vent, divider or handles are established by the photos. The
hatch retains its position. Continue its short grille ends through both
corners and break up the warm margin as in IMG_3169.

B found a gap of at least 3.9 mm at the upper east tread. Restore
ladder.glb tread centres at −.22, −.48 and −.74 m, following the actual
tube rings at each level. All twelve ends now intersect their rails.
Tread tops lie 46, 306 and 566 mm below water. Northern socket profiles
and the reflected sky, building and deck bands on the steel are visual
estimates. Confirm with side views and measured socket sections. The
western ring foot remains on turf pending a survey. Neither the water
ring nor collision changes. The separate North finish adds one batch
and the rolled sockets add 3,312 triangles. Check cost on #410 devices.

V held both lights at local pair 76ce9d97 (draft #460 at 83d41a09 plus
these two pool sources). Compare ladderSouth x80–228 y170–420 for a
faceted return and grass showing inside the blue band. Inspect the
deck grout, shadow under o4 and grass along the hatch. The shared
ground and context materials belong to #449. Repeat the paired walk
before integration. The fitting close-ups do not approve the whole scene.

### Freestanding pump in shade

The paired H1 walk on 4b29c470 (31321130 plus both pool files at
a48e430e) showed a slate-coloured box in golden frames 14–16 and 59–62.
The shared painted plaster shader treats the casing as a doorway jamb,
limiting its secondary diffuse return. IMG_2204/2205 show a pale finish
in sun. A close golden-hour view is unavailable.

Compare the ordinary open-court receiver at trial 60aafea8 with the local
apron estimate at 7a35dff5. Both retain all anchors, geometry and lights.
For the latter, approximate cream stone across 45–73% of the projected
lower hemisphere, with a 64% sunlight contribution and an estimated
diffuse sky term. Subtract the corresponding clay return. This affects
only o4 and follows normal orientation, solar elevation, sun colour
and the bounce switch. The estimates are provisional, including enamel
roughness and the splash mark near the foot.

A and V preferred the stone return. At deckLow, x322–345 y152–202,
midday 8-bit luma changed from 39.7 through 45.7 to 66.5. Golden changed
from 48.8 through 72.0 to 79.4. Auto exposure also shifted in the golden
view. The slats retain separation but lose some contrast. Check their
recesses and the plinth against future scaled, exposure-matched obliques
at both times before calibrating this material. Keep the gate and H17
as controls. No claim of measured reflectance or photographic approval.
