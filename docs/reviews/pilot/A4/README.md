# #402 · Joinery · Build recessed doors, passages and shutters

Worker B2 on pilot/issue-402, pilot source 5d02847809b077f44b50aad4ccafec5ee86891e9. The kit lives in [joinery.ts](../../../../src/pilot/util/joinery.ts). The only example schedule lives in [the test](../../../../scripts/pilot_A4.cjs). No new site placement, named plaque, passage permission, terrain, camera, route or collision change.

## What the photos support

Reviewed the 1200 × 1600 web copies. No original-resolution survey or solved-camera depth assumed. [W1 plan](../W1/plan.jpg), [Inspect Layout](../W1/inspect-layout.jpg), [Show details](../W1/inspect-details.jpg) and [W2 plan](../W2/plan.jpg) give frontage context. None measures these example openings.

* IMG_2520 looks through a rounded arch. Raised private thresholds are on the sides, separate from the through floor. Deep shutter reveals have projecting red sills.
* [Eva IMG_2709 pilot context](../W2/views/2709.jpg) and the photo distinguish a two-riser edge from the adjoining red ramp. Ironwork projects over a sill. Foliage obscures the fixings. The isolated ramp below demonstrates cheeks only, without implying a connection to the door.
* IMG_3091 shows a lower dark panel **above a sill** and partially screened upper louvres. Do not turn that lower panel into a private entrance. The grille and shutter combination is illustrative. The curved hood, tiled inscription, hardware and planting are outside this example.

## Assembly and limits

Replace the entire blank bay with one frontage. Do not layer it over a backing wall. Supply a unit frame, with increasing across into the building. A2 wallPanel cuts the actual void and slab closes the returns. Stations and heights are in metres. Private leaves include opaque backing. Each area owner must supply its own dimensions, materials, end conditions, floor and collision, including private closure. Check the outermost step, kerb and grille against lane clearance. Only use the passage type for independently established public openings.

These local samples use a synthetic zero datum. The door rises 2 × 150 mm, with 320 mm treads and 270 mm reveal. The arch spans 1.80 m with spring at 1.95 and crown at 2.70. The shutter starts at 0.90 m, with 210 mm reveal, 180 mm sill projection and 125 mm grille projection. The 1.10 m clear ramp rises 230 mm over 1.50 m. No surveyed levels or filler replacements. Before adoption, Elena, Eva and Cervantes owners should obtain square-on and reciprocal taped views at each threshold showing both landings, reveal, iron supports and sill. Recheck slopes against survey and laser data, placement against two solved views or one plus aerial, then walk both ways. Eva porch finishes remain with #408.

## Reproduce

Start Vite on port 4822. Run `PILOT_BASE=http://localhost:4822 node scripts/pilot_A4.cjs /tmp/A4`. Chromium with SwiftShader renders single-sided geometry at 960 × 540 with vertical FOV 44°. The script records every pose and uses identical illumination throughout. The blue background makes holes visible. Before shows the blank A2 control, after shows the kit in the same camera. These are isolated construction views. The [existing W2 camera](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=W2&t=midday) remains unchanged.

| Control | Fitted bays |
|---|---|
| ![Blank](before.jpg) | ![Approach](after.jpg) |
| ![Reverse](reverse.jpg) | ![Sill from below](low.jpg) |
| ![Ramp and steps from above](high.jpg) | Separate test sections end in air to expose the returns. |

46 ray checks include bidirectional clearance over a 1.46 m sample width at 2.20 m, opaque door hits from both sides, the underside at 0.875 m, grille depth, ramp, cheek and treads. Three invalid profiles must throw. Software rendering cannot establish physical-device performance or photographic agreement.

## Independent review

* A passed the isolated coverage, layout, levels and filler proposal at 4ce1ecca, then checked the detail views at f8d67e700da2d2253fb2781aae9a53aa56ba7b7f. Grille and sill projections are independent. Obtain a measured side view of the Eva ramp and landing before use.
* B independently passed construction at the same f8d67e7 revision, reproduced 46 rays and three invalid profiles, and checked the reverse, low and overhead views. Faint vertical lines remain at touching bay ends under diagnostic lighting. Area owners should check oblique angles in a rotated frontage and reconcile the two returns before adoption.
* Build, placement against origin/main, A2, A4, Elena and W2 passed locally on Chromium with software WebGL. The PR tracks the final combined checks and C decision separately. No photographic placement acceptance.
* W1 midday views and Save still passed on 722e6ff. Layout reproduced the [existing South Dalí rise](../S1/README.md) of 0.16 m against 0.05–0.12 m. D2 owns the discrepancy. A4 changes no runtime geometry. Integration base after #436 is f1e8f6ff23e7f19983a436bb3f4616a83c128438.
