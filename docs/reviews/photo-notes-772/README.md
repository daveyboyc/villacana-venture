# Photo note capture and intake · #772

[Draft #773](https://github.com/daveyboyc/villacana-venture/pull/773) · [Unfinished preview](https://daveyboyc.github.io/villacana-venture/pr-773/afterlight) · [Original #768](https://github.com/daveyboyc/villacana-venture/issues/768)

## Try a note

Tap **Note**, box the problem or draw around it, then tap any combination of categories. Tap again to remove one. A comment works on its own. With categories alone, Save uses the labels as the comment so older relays accept it. On touch the keyboard stays down until you tap the text field. **Save publicly** posts the comment, location and both pictures to GitHub. Cancel to try the controls without publishing.

[Desktop](desktop.png) · [Phone](phone.png) · [Before JSON](before.note.json) · [After JSON](after.note.json)

The [original upload](https://github.com/daveyboyc/villacana-venture/tree/ca5e13a7/feedback/play-notes/2026-12-29T10-45-00Z_elena-south_7qjt) recorded a 420 × 372 window. Its clean PNG measures 753 × 1295. The before file is that public JSON formatted for reading. The after file is a local IndexedDB save at the [same rounded pose](https://daveyboyc.github.io/villacana-venture/pr-773/afterlight?cam=H1&pose=-137.721,85.122,160.99,-29.29&t=midday&q=performance) with test text and two categories. Its localhost links refer to the test server.

With a 420 × 722 CSS screen and 2× device scale, Performance produced two 753 × 1295 portrait PNGs. The test shrank the window to 420 × 372 before saving and read both PNG headers. The first hit was `MP1-patio-lawns`, physical ID `middle-pool-north-lawn` from `data/ground_plan_middle_pool.json`. The owner is Middle Pool in `src/pilot/areas/MP1/patios.ts`. The camera anchor remains `elena-south`. Another probe hit the stone path. The original note does not establish which preset was used. The replay used midday.

The desktop example is a 1024 × 680 [H11 view](https://daveyboyc.github.io/villacana-venture/pr-773/afterlight?cam=H11&pose=-153.55,58.01,148,-7&t=midday&q=performance). Both screenshots show test annotations. The phone image and JSON came from `5ae28bda` and the desktop image from `392f2a0c`. The intervening pool picking change identifies decking in the shared ground mesh (#770) and skips the invisible ground above water. Category controls did not change.

## What to read

| Field | Meaning |
| --- | --- |
| `area` | Nearest anchor to the camera or overview centre. Kept for old readers and folder names. |
| `target` | First valid sampled hit. The first probe uses the first box centre, stroke centroid or frame centre without marks. A miss across all probes gives `null`. |
| `target.featureId`, `partId`, `ownerArea`, `ownerFile`, `sourceFile` | Known physical source, component and implementation. Inspect `raycast.hits` for other surfaces under the mark. Face and instance indices apply only to that build. |
| `capture` | Actual saved PNG width, height and orientation after the long-edge limit. Afterlight includes the current time and quality presets. |
| `viewport` | CSS window size, device pixel ratio and phone flag when the picture was taken. |
| `camera` | Original pose, aspect, effective vertical FOV in degrees and Three.js lens in millimetres. First-person eye height is camera Y minus player Y in metres. |
| `categories` | Optional array. Empty when only text was used. |

A box can span several surfaces. For missing objects, the hit describes the visible surface behind the gap. Generic combined geometry can lack a physical ID or unique owner. Check the image and additional hit points. Do not assign the anchor as owner. Only explicit scene metadata and supported plan or registry matches identify a feature. These diagnostics grant no placement, coverage or route approval.

## Reconcile before triage

Run from a current main checkout with authenticated GitHub CLI.

```sh
python3 scripts/photo_note_intake.py --dry-run
```

The [scheduled and manually dispatchable workflow](../../../.github/workflows/photo-notes.yml) passes `--file` using its bot token. It compares the upload tree, all pages of open and closed bot markers, and the Note column under **Notes** in STATUS. A complete, readable upload with neither marker nor ledger row gets an issue. Keep the marker if you edit the issue. A historical row without a marker is reported and left alone. The job summary also identifies missing rows or folders, duplicate entries and partial uploads. The coordinator maintains the ledger. A mark, label or issue never closes a repair automatically.

On 29 December at inbox revision `ca5e13a7` all 18 saved JSON files produced issue bodies in an offline replay. The live dry run found 12 marked uploads and 12 ledger entries, with six older ledger-only notes and six missing rows (#765–770) on the builder base. A read-only comparison including [#771](https://github.com/daveyboyc/villacana-venture/pull/771)'s proposed rows left zero missing rows. Neither check published feedback or filed a test issue.

## Reproduce

Use the project dependencies and Playwright Chromium. For system Chromium set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` and `CHROMIUM_PATH`. Leave the upload endpoint unset. Browser tests use local saves or mock transports.

```sh
npm run build
npm run test:afterlight
npm run test:layout
python3 scripts/test_photo_note_intake.py
node scripts/test_note_target.cjs
node scripts/test_notes_afterlight_browser.cjs --keyboard
node scripts/test_note_capture.cjs
node scripts/test_elena_notes.cjs
node integrations/play-notes-relay/test-queue.mjs
node scripts/test_photo_note_recovery.cjs
node scripts/test_play_notes_relay.mjs
node scripts/test_notes_export.cjs
node scripts/test_play_notes_browser.cjs
node scripts/test_play_notes_mobile_browser.cjs
NOTE_EVIDENCE=docs/reviews/photo-notes-772 node scripts/test_notes_afterlight_browser.cjs
NOTE_EVIDENCE=docs/reviews/photo-notes-772 node scripts/test_notes_afterlight_browser.cjs --phone
```
