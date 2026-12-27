# Base inventory sample · #551

[Regenerate the audit](../../coverage/base/README.md) · [Machine-readable totals](../../coverage/base/summary.json)

The tool observes the existing scene. The builder checkout starts at 5a50a8ad. The earlier control captures at 2f653203 have the same runtime inputs. Verify with `git diff --exit-code 2f653203 HEAD -- src public data`. The draft adds no model, navigation or placement changes. No physical phone was connected.

| Full photograph | Visitor camera |
|---|---|
| [![Elena tunnel](../../../public/photos-ref/thumbs/IMG_2520.jpg)](../../../public/photos-ref/IMG_2520.jpg) | [![H1](H1-midday.jpg)](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H1&q=performance&t=midday) |
| [![Cervantes approach](../../../public/photos-ref/thumbs/IMG_2444.jpg)](../../../public/photos-ref/IMG_2444.jpg) | [![X3A baseline](../resort-coverage/X3A.png)](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&q=performance&t=midday) |
| [![Reverse](../../../public/photos-ref/thumbs/IMG_3202.jpg)](../../../public/photos-ref/IMG_3202.jpg) | [![X3B baseline](../resort-coverage/X3B.png)](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3B&q=performance&t=midday) |

## Follow the IDs

- **Tunnel.** [elena_walkway.json](../../../data/elena_walkway.json) references registry passage `6265201UF1366N_part5`. Inspect builds the [tiled floor and mat](../../../src/elena-walkway.ts) as parts of `base:elena_walkway.json:elena-walkway-floor`. In Afterlight [B0](../../../src/pilot/scene/b0Ground.ts) reads the same pebble mat dimensions. H1 reached (−155.33, 1.753, 38.82) looking 240.29°, pitch −10°, actual FOV 62° in the builder's desktop Chromium session. The midday visitor capture above is shared with the #553 builder. IMG_2520 shows a white arch, flower mat, patterned clay tiles, recessed openings and pots. The rendered court is brighter and the pattern and gate spacing remain uncertain. Preserve the open placement dispute and estimated confidence.
- **Planter.** `base:cervantes_lane_edges.json:cervantes-east-north-thuja-planter` starts in [cervantes_lane_edges.json](../../../data/cervantes_lane_edges.json). [Base](../../../src/cervantes-lane-edges.ts) builds kerb walls and soil, then adds planting in Details. [X3](../../../src/pilot/areas/X3/plan.ts) selects the same ID for [the white planter](../../../src/pilot/areas/X3/architecture.ts) and [the hedge](../../../src/pilot/areas/X3/planting.ts). IMG_2444 shows the white lane face below the hedge opposite the grille and downpipe. IMG_3202 shows the corner from the car park. The pale return appears longer in the photo than in the baseline. The pollard, lamp and service covers distinguish the reverse approach. The model is darker. Keep the return unresolved pending a low oblique photograph along the lawn edge. The hedge does not establish its hidden footprint.
- **Controls.** Check the H9 side door recesses, H2 red ramp and white step noses, H12 signs and planting, H11 drain and turning kerb, and H6 passage opening alongside H1. These references establish the protected detail. They do not transfer Elena approval to another area.

## Scope and negative checks

The unbatched browser scan uses the completed Base scene, including the facade kit, before animation. It reads Layout and Details separately. The report keeps candidate links apart from reviewed feature decisions. An estimated item must stay estimated, even with both named meshes present. The fixture removes one kerb and repeats a generated instance in Details only. Layout remains the negative control. The opposite walls' east hatches both survive.

The photo loop and wall-candidate scans for Elena and Cervantes identified open questions about gateway distance, garden edges and hidden returns. The sparse checkout omitted archived review images, so the photo-loop index check also reported missing archive files. Its local derived changes were discarded. Use a full checkout for the evidence check before merge.

## Builder observations

At 16522a5f the 960 × 600 desktop scan found 6,640 geometry groups in Layout and 15,550 in Details. Across both modes there were 16,804 distinct component signatures. Counts in the summary include every instance, down to leaves. They cannot be used as counts of physical features. The eight named controls passed. Each mode contained four named planter walls, one soil surface, three floor mesh groups and a pebble mat. The floor and mat shared a Base height near 1.167 m. Across both modes the planter and its planting spanned 0.154 to 2.157 m in Base world coordinates.

Keep the 352 unlinked source features, 810 unlinked nested IDs, 9,804 unlinked runtime components and 57 ambiguous links visible to the area auditors. Five groups were skipped with reasons. For example, both modes contained an empty `main-pool-lawn/main-pool-deck-tiles` mesh. Check other rendered surfaces at the site before declaring the deck absent. The 27 repeated component signatures and six repeated instance signatures need individual review, including the clubhouse mullion. No mesh was deleted.

The six midday Elena controls and [X3A](X3A-midday.jpg) were also inspected from the parallel #553 builder's Chromium session at 800 × 450, Performance, 62° vertical field of view, HUD off. Both checkouts share the scene. The first frames can differ in exposure while the renderer settles, especially X3A. H1 and X3A here are builder evidence only. A fresh reviewer must obtain independent captures.

## Touch and both approaches

On 488e6106, open [X3A](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3A&q=performance&t=midday&hud=1) in Chromium touch emulation, 390 × 844 CSS pixels, Performance, midday, HUD enabled. The actual camera was (−88.50, 1.346, 19.00), bearing 59°, vertical FOV 78°. Holding the upper movement stick until X exceeded −88 and releasing it advanced 0.83 m to (−87.789, 1.344, 18.573) on the same heading. The planter remains left of the tiled lane and the grille and downpipe remain on the right. No page exceptions appeared.

| Start | After touch | Reverse desktop control from #553 |
|---|---|---|
| ![At rest](mobile-start.jpg) | ![After advancing](mobile-walk.jpg) | ![Looking back](X3B-midday.jpg) |

For the movement check select each [named start](../../../src/pilot/areas/X3/views.ts) independently. On the active visitor page run 222 forward player updates of 1/30 second at walking speed per leg and test `world.walkable` after each update. X3A ended at (−75.377, 11.115). X3B ended at (−88.323, 18.885). All 444 samples passed. The camera matrix immediately after selecting a new start still described the previous frame, so the leg results use player coordinates. Only the settled captures above support a visual comparison. These short legs do not demonstrate continuous travel between regions.

## Review repair

Reprocessed the same browser observations at 85d6613f. The runtime and browser extraction are unchanged. The corrected source lookup resolves 32 additional short IDs including `objects.json:o1`. Four new regression tests failed before the repair. All eight now pass. A copied instance in another group raises a duplicate finding, distinct interiors survive identical envelopes, and removing an edge instance reports its ID even when the parent bounds change. Swapping the groups does not cause a removal.
