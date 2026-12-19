# Play Mode Feedback Notes

This folder stores screenshots and notes autosaved from Villacana's **Play → Notes** mode (`?view=fps&mode=notes`).

Each subfolder (`<timestamp>_<area>_<rand>/`) contains:

- `annotated.png` — Screenshot with the user's box and/or freehand highlight drawn on top.
- `clean.png` — Unmarked screenshot from the exact same frame so pixels can be inspected clearly.
- `note.json` — Structured context for agents: comment text, nearest area ID, camera position/look target/FOV/yaw/pitch, player position, normalized highlight geometry, raycasted 3D world hit bounds, hit mesh names, and deep links back into Inspect.
- `README.md` — Human-readable summary with the embedded annotated screenshot.
