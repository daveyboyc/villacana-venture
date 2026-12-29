# Walkable area

David draws one closed line on the coverage map. Inside is where a visitor should be able to walk. The line is the barrier. It records intent. It does not prove a gate, stair or lane is open, and it changes no walking, collision, geometry or access grade. Tracked in #781.

## For David

1. Open [the drawing page](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=access&draw=1).
2. Tap to place points round the edge, or drag to draw. Two fingers zoom and move the map. **Move map** lets one finger do it.
3. Tap the yellow first point, or **Close loop**.
4. Drag a point to adjust it. Tap the line to add a point. Tap a point to delete it. **Undo** takes back one step.
5. Press **Save**, check the name, then **Save and send**. Wait for "Sent to Villacana".
6. Press **See it in Afterlight**. The line is a pink curtain about a metre high, and the label says which side you are on.

An unfinished line stays in that browser. With no signal, a saved line also stays there and is sent the next time the page opens. Until a builder imports it, other devices still show the previous outline.

## For builders

| Step | What happens |
|---|---|
| Save | One Play Note goes through the existing public relay to `play-notes`, with the outline in `note.json` under `boundary`. No pairing, and nothing reaches main. |
| Issue | The photo note intake files "Photo note · walkable-boundary · ID". |
| Import | On a branch from main, run `node scripts/walkable_boundary.mjs import ID`. It checks the upload and writes [the data file](../data/walkable_boundary.json). Open a PR for Villacana. The new outline changes the shared index digests, so ask for the [index slot](resort-coverage/WORKFLOW.md#shared-index-queue) before regenerating them. |
| Confirm | The inbox is public and the name on a note is not proof. Check the marked picture with David before merging. |

`npm run report:boundary` lists every known route, join, gate, stair and destination as inside, outside, across or unplaced. Across gives the coordinates where the line cuts it. Anything within 1 m of the line is flagged for a person to confirm. Add `-- --json` for other tools, or import `report()` from [the script](../scripts/walkable_boundary.mjs). IDs match the walk audit, so #749 can join on them. Stairs come from `data/levels_survey.json` as `level:` rows with approximate positions.

`?boundary=1` on any `/afterlight` link shows the newest outline: this browser's own if it is later than the one in the build.

Tests: `npm run check:boundary` (also part of the build) and `node scripts/test_walkable_boundary_browser.cjs --afterlight`. The browser test replaces the relay, so it publishes nothing.
