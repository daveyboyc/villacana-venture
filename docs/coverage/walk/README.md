# Afterlight access probe

[Issue #552](https://github.com/daveyboyc/villacana-venture/issues/552) · [Browser and photo check](../../reviews/coverage-552/README.md) · [Observation file](report.json)

Run with a Vite dev server from the **same checkout**. The probe imports the active joins and local coordinate transforms. A production bundle alone cannot supply these source modules. Use an empty browser profile and choose a free port for each worktree.

~~~bash
npm ci
npm run dev -- --host 127.0.0.1 --port 4552 --strictPort
~~~

In a second shell at the repository root, run the fixtures and a fresh report. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` if using system Chromium. The default renderer is SwiftShader. For Linux hosts with Mesa set `WALK_MESA=1 EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LP_NUM_THREADS=2` in the environment.

~~~bash
node --test tests/coverage/walk.test.cjs
node scripts/coverage/walk.cjs --url http://127.0.0.1:4552 --out /tmp/walk.json
~~~

Default probes cover the five joins, the Silvia lead, the MP2 private doorway and Dalí. For the four field checks in the committed report, run

~~~bash
node scripts/coverage/walk.cjs --url http://127.0.0.1:4552 --out /tmp/field.json \
  --edge walk:eva-gate --edge walk:silvia-patricia --edge walk:mp2-threshold --edge walk:dali-gate \
  --captures /tmp/walk-stills
~~~

To test another placed candidate, choose a starting build explicitly. Its reverse also targets that build. Validate the interpretation with actual cameras before using the observation. A single probe never tests every route to the same destination.

~~~bash
node scripts/coverage/walk.cjs --url http://127.0.0.1:4552 --out /tmp/lane.json \
  --edge walk:path-segment:silvia-north:1 --region elena
~~~

## Read the observations

- The command reads public/path-network.json, public/map/skeleton.json and data/areas.json. Segment records inherit route access and owner, with additional areas in `neighbours`. Shared junction coordinates preserve source IDs and do not confer connectivity. Tunnels without registered portals retain null points and an unplaced reason. Base street axes that match the network carry a `baseStreet` reference. Different axes remain separate candidates. Off-network places, garden gates, parking, seafront landmarks and pool surrounds stay untested. A water outline locates a pool, never a safe walking surface.
- The JSON header carries the working revision, base, measurement time, units and input digest. Recompute with `require("./scripts/coverage/walk.cjs").fingerprint()` from the same root. The digest covers the tracked and nonignored source, data, probe and Vite inputs listed under `dependencies`. A documentation change alone leaves it stable. Use a clean checkout for evidence.
- `from` and `to` reference nodes. Bounds are [minX, minZ, maxX, maxZ]. `forward` and `reverse` always exist. The initial deep link is a request to stand at the entry. Browser fallback, a wrong build, a wrong heading or an unwalkable pose cannot count as travel. Follow `replay` on the same deployment and press W. When `continuedFromForward` is true, press S after arrival to return without a new start. Dalí requires facing the gate and gets a separate approach from each side. A retreat from a blockage is recorded separately from an actual reverse traversal. Unavailable starts stay unverified.
- The visitor's own keyboard listener, collision, sliding, gate and transition logic stay active. Every animation frame records the player, build, moving flag, ground, surface and an independent downward scene ray near the feet. The ray checks visible opaque upward mesh hits within 30 cm of local ground. During active travel a missing hit, discrepancy over 12 cm or loss of walkability flags unsupported travel. During a loading veil these samples count towards `veilSupportUnavailable` and stay in the trace. The transition itself remains a defect. Inspect each flagged point for false positives including plants, overlays and material cutouts. This diagnostic cannot prove a correct surface material, surveyed level or accessibility.
- Arrival requires the expected build and a frame within 18 cm of the target. Keep the HUD on because a named camera with the HUD off disables visitor movement. The travel budget counts distinct app frames while the visitor has control. Twelve consecutive active frames without 1 cm of improvement flag a stall. A frame limit is inconclusive. An arrival opposite a demonstrated stall flags a one-way trap. A loading veil or build switch, a stride over 25 cm (W is capped at 21 cm per update), or a ground step over 25 cm prevents a clean pass. A blocked restricted entrance is an expected control. A breach is a defect. Access intent, runtime behaviour, continuity, visual finish and reviewer approval remain separate.
- Unselected edges retain both untested directions. A successful process means the observation file was generated. Read outcomes, errors and unresolved items before drawing conclusions. It grants no area approval or public right of way.
