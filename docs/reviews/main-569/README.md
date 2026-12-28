# Main and toddler pools · #569

[PR #694](https://github.com/daveyboyc/villacana-venture/pull/694) resumes the [Z02 audit](../../coverage/areas/main-pool/README.md). P2M is an isolated diagnostic pose. The gate stays shut and the lawn and street approaches remain unverified. Keep the inland approach in #611, lawn in #612, east steps in #613 and restaurant interiors in #614. No change to the Barraka hold, North Pool restrictions or #626.

## Evidence at intake

Initial main b26eeff8 and draft 243d45d1. The next draft revisions refreshed generated references and disabled the mismatched lawn overlay on P2M at 49484b0e. The diagnostic camera stayed at X −4.85, Z 87.3, yaw 273°, pitch −12°. A direct request for the unwalkable lawn at X −13, Z 119.2 on main fell back to X −7.3, Z 131.3, yaw 133°, pitch −4°, FOV 62°. Retain this failed approach.

[Estimated deck and Base points](plan.png) · [Ground plan](../../../data/ground_plan_main_pool.json) · [Apple 05](../../../reference/apple-maps/05-top-down-main-pool-and-lawn.png)

* [IMG_2764](../../../public/photos-ref/IMG_2764.jpg) gives lawn context, pale surround and clubhouse. It does not match P2M or locate the deck perimeter precisely.
* [IMG_2777](../../../public/photos-ref/IMG_2777.jpg) shows the stair finish, terracotta squares, green mat and a ring. The original Base routine rejected every paving segment before drawing. The stair foot, patch extent and mat ends are estimates. Keep the glass fence omitted per the ground plan decision.
* [IMG_3077](../../../public/photos-ref/IMG_3077.jpg) and the aerial give context for the separate small basin. Preserve both registry outlines. A visible neck does not establish safe passage between them.
* [IMG_2602](../../../public/photos-ref/IMG_2602.jpg), [IMG_2766](../../../public/photos-ref/IMG_2766.jpg) and [IMG_2613](../../../public/photos-ref/IMG_2613.jpg) locate the gate faces and lane. The gate is a protected boundary.

The main-pool photo loop on b26eeff8 found 0 solved cameras and 39 needing a solution or recorded limitation. Wall triage found one enclosure, two setback runs and four recorded gaps, all estimate-only. Obtain the step return from below, last lawn path and palm foot together, east deck edge and Picasso wall, kiosk returns and Calle Guillermo junction. No measured placement or Elena finish approval follows from a walk.

## Regression method

From a clean checkout with Vite running, use the project Chromium installation or set PLAYWRIGHT_CHROMIUM_EXECUTABLE. Run these commands from the repository root.

```sh
node scripts/check_main_deck.mjs http://localhost:5178
node docs/reviews/main-569/shared.cjs http://localhost:5178
node docs/reviews/main-569/plan.cjs http://localhost:5178
```

The browser comparison intercepts the same skeleton response for each consumer and shifts vertex 3 of both water rings 1 cm east in memory. It checks the water geometry for exactly one match per basin before and after and requires both old vertices to disappear. The control never edits the published registry. For future slices keep one authority for each ring, support, finish and obstacle. Exercise actual consumer geometry, preserve authored replacements, and keep public access and visual review separate.

## Independent review

[First review of 243d45d1](round1/ROUND1.md) rejected the plain deck, stepped raster perimeter and missing rings. [P2M](round1/P2M.jpg) and [Enrique](round1/stairs.jpg) preserve the rejected views. The original Base one-metre snap limit also left two ladder anchors off the lip. The reviewer identified both from their original pins. The existing web photo notes for main-pool-15 to 17 specify steel rails at the pool edge. Project only those estimated Main ladders to the nearest wall. Keep the raw source coordinates for comparison and the unresolved longitudinal positions under `main-deck-fittings-and-finish`.

For the matched stills run `node docs/reviews/main-569/match.cjs http://127.0.0.1:5180 /path/to/output` against each checkout. This diagnostic uses the normal renderer once for each still and records the camera, permission and light. It cannot measure performance or continuity. Diagnostic moves to unsupported positions confer no access.
