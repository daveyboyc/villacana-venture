# Afterlight: the enclosed patio by Calle Elena's north gateway

Owner's note, left standing in the gateway: "this needs to be an enclosed patio space, where the windows are needs large
double doors from the ground". The 3D model has had it since PR #503
([what each photo shows](../elena-north-pool-patio/README.md)); this builds it in Afterlight (`src/pilot/areas/NP1`).
The first review rejected the floating soil beside the main flight. This is the second candidate.

The existing patio and steps retain their recorded positions. The short western bed is a separate inferred record in `data/raised_terraces.json`.

## Built

| Part | Photo | Notes |
|---|---|---|
| Crazy-paved floor 0.45 m up, low white walls, curved planter, rounded pier | IMG_3170, 3169, 2207 | shapes from `raised_terraces.json` |
| Three steps at the main opening | IMG_3170 | walkable |
| Second opening and its steps | IMG_3167 | walkable here, though solid in the 3D model |
| Paving at the patio's foot | IMG_3169, 2207 | was held back in Afterlight until the patio existed |
| East doors: arched, recessed, glazed, shutters folded open, dark red threshold step | IMG_3170, 2207 | |
| West doors: arched, louvred, raised surround and curved moulded hood | IMG_3169, 3167 | |
| Arched shuttered windows above: one, and a pair with a slim column | IMG_3169, 3167 | |
| White pierced lanterns, ledge between floors | IMG_3169, 3167 | |
| Clipped hedges with a few red flowers, bare climber with some magenta | IMG_3170, 3169, 3167 | |
| Yucca in a bed of lantana and agave | IMG_3170, 3169 | bed not in the 3D model yet |
| Table, six chairs, folded parasol, chiminea, path light | IMG_3170, 3169, 2207, 2208 | |

Removed from Afterlight here, because the photos show otherwise: the balconies, small window and tiled eave on this front;
the lawn, clipped block of hedge, palm and strelitzia where the patio stands; the part of the pool deck's south wall and
hedge that ran into it.

## Estimated by eye

- Front: height to its flat top (about 7.4 m, enough to hide the pitched roof behind), window sills, ledge, hood and
  pediment sizes, recess depths, lantern shape. The render stands 0.14 m in front of the model's wall line, to cover the end
  of the neighbouring roof.
- Yucca bed: position, size and number of stems.
- Second opening: two treads and the floor edge. The photos show it only from far away.
- Chairs on the house side of the table, the hedges' exact swell, and the climber's branches.

## Missing or unsure

- **West end.** IMG_3167 shows the wall and hedge beyond the second opening. Their continuation is provisional. The hidden enclosure is still unknown, and the existing stop remains. See photo request `north-pool-gateway-patio-west`.
- The gateway itself was not changed. IMG_3170 shows a black iron gate and a flat-shouldered white arch, and suggests the
  gateway stands 1 to 1.5 m further west than it does now.
- The neighbouring house to the west has a timber balcony bay in IMG_3167; Afterlight still draws its generated front.
- The yucca, garden light and slatted bin now come from #528. The patio no longer adds a second fitting or tree.
- The front faces north-north-west, so it was in shade in both the midday and golden-hour renders; the photos are brighter overall.

## Gallery and terrace follow-up

[Stand facing the gallery](https://daveyboyc.github.io/villacana-venture/pr-523/afterlight?pose=-171,25,-176.96,13.33&t=midday) · [Stand at the second stair](https://daveyboyc.github.io/villacana-venture/pr-523/afterlight?pose=-169,24.4,-160.6,0&t=midday)

| View | Before | After | Reference |
|---|---|---|---|
| Gallery from the lawn | ![Original windows](old3-balcony.jpg) | ![Balcony](roof3-balcony.jpg) | ![IMG 3167](../../../public/photos-ref/IMG_3167.jpg) |
| Western stair | ![Earlier stair](before-west.jpg) | ![Gallery above the hedge](roof3-west.jpg) | ![IMG 3167](../../../public/photos-ref/IMG_3167.jpg) |
| At the top step | ![Original table](head-dining.jpg) | ![Grey boards](next3-dining.jpg) | ![IMG 2207](../../../public/photos-ref/IMG_2207.jpg) |
| Glazed doorway | ![Original vine](merged-door.jpg) | ![Winter vine](next3-door.jpg) | ![IMG 3170](../../../public/photos-ref/IMG_3170.jpg) |

These are shaded midday renders in performance mode with a single exposure frame. The photographs are taken from different positions. The stair baseline precedes the pool wall repair. The table and door views isolate the furniture and vine changes.

- IMG_3167 shows the gallery immediately beyond the two arched upper windows. The 3.83 m lip follows edge 1 of registry part 1 of 6265201UF1366N. The continuous rail and canopy stand in front of three recessed shuttered doors. Two lower shutter pairs sit beneath. This is a separate bay from the perimeter work in #530.
- The first pass placed the upper wall 1.90 m behind the lip. The return hid the third door from the lawn. The revised recess is an estimated 0.27 m. The sightline test now checks both public views. The upper wall terminates inside the canopy with a plaster return beside the adjoining bay. The assumed 3.17 m deck level, roof slope, tile count, shutter sizes and hidden sills are provisional. The original roof surface can shade the recess from above. The single-storey footprint and walking boundaries are unchanged.
- IMG_2207 informs the seven lengthwise boards and white chair arrangement. IMG_3170 and IMG_3167 inform the arching woody growth and hanging bracts. Material colours, seams and the shoot pattern are estimates.
- Run `node scripts/check_gateway_details.cjs` for the gallery face selection, five shutter pairs, rail continuity and tabletop underside. Run `node scripts/check_gateway_soil.cjs` for the two flights. The existing west bed still lacks verified placement. Keep the request `north-pool-gateway-patio-west` open for the wall return and step count.

## Second candidate

- At the main stair IMG_3170 shows stone right up to the white cheeks. Clip the soil inside both walls and test both flights with `node scripts/check_gateway_soil.cjs`. The test fails on f195cd5e with four hits up to 85 mm inside the flight. It also checks that the three existing beds retain soil.
- The first stone flares about 150 mm towards the curved planter over a matching white riser. Its 85 mm corner radius and the pier's rounded shoulder are estimates. Check the narrow green sliver formerly visible at the lower left.
- IMG_3167 shows the clipped hedge carrying on below the next shutters. The continuation follows the last wall direction for 2.2 m with a 1.27 m bed. These are inferred dimensions. The pool wall meets this face at an angle. The bed is private. No return across the lawn is inferred.
- The projecting bands above the door have closed undersides. Slat spacing, brown stain and climber thickness are estimated from IMG_3167, 3169 and 3170. The deck-side hedge retains its original collision pins beneath a rounded, leaf-covered crown.
- Independent recheck positions use `/afterlight?pose=-163.18,24.15,-150.38,-33.83&t=midday` for the steps and `/afterlight?pose=-169,24.4,-160.6,0&t=midday` for the western stair. Repeat in golden light. The current poses are diagnostic, not surveyed.

## First candidate pictures

Each is before, after, photo. `photo-*.jpg` stand roughly where the photo was taken (cameras by eye, not solved).
IMG_3167 was taken from a spot that lies inside a wall in Afterlight, so that comparison stands nearer the pool.
`view-*.jpg` are set views: from the gateway, the path, on the patio looking back, across the pool, each door, and the second
opening. The photo beside them shows the same part but not from the same place.
High quality, midday, rendered without a graphics card and with one exposure frame, so darker than live.

Drawing cost in these views: about 7 more draw calls (path view 233 to 240) and 5% more triangles (7.89 M to 8.31 M).
