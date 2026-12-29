# Afterlight access probe

**What joins up?** [Plan](connectivity.svg) · [Every finding](connectivity.json) · [What it means and who owns each break](../../reviews/coverage-749/README.md). See [Survey the whole resort](#survey-the-whole-resort) to repeat it. The rest of this page covers the single-route probe behind [report.json](report.json).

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

## Survey the whole resort

[Issue #749](https://github.com/daveyboyc/villacana-venture/issues/749). The probe above tests one line at a time. This one asks every build where a visitor can stand, starting from the normal entry, and takes about three minutes.

~~~bash
node --test tests/coverage/walk.test.cjs tests/coverage/walk-graph.test.cjs
node scripts/coverage/walk.cjs --connectivity --url http://127.0.0.1:4552 \
  --out docs/coverage/walk/connectivity.json --map docs/coverage/walk/connectivity.svg
~~~

Add `--survey /tmp/survey.json` to keep the slow part. A second run reuses it, and refuses if any input changed. Use `--quality balanced` to repeat with the denser planting. Add `--touch` to the single-route probe to use the on-screen stick.

**How it works.** It opens `/afterlight` with no camera, loads the four builds, and tests each build's own collision every 10 cm, and halfway between, across the mapped resort. It then follows [joins.ts](../../../src/pilot/joins.ts) in each direction. Nothing in the scene is changed. A camera button is used only to load a build and never counts as arriving.

| In the report | Meaning |
|---|---|
| `connected` | Reached from the entry on foot, with a way back. |
| `isolated` | Ground a visitor could stand on, with no way in. |
| `trap` | A way in and no way out. |
| `past-a-join` | Ground beyond a handover. The next build takes over before a visitor gets there. |
| `streets` | Each mapped street once, with the stretches that have no connected ground beside them. `between` cuts a street in two. `end` is where it stops. |
| `routes` | The same streets by segment, followed in both directions. `stops-short` gives the last spot reached. |
| `joins` | Whether each direction works, and how far the ground jumps when the build changes. |
| `drops` | Single 10 cm steps of more than 25 cm. The game has no limit on step height, so it lets a visitor take them. `beyondDrops` is the ground reached only that way. |
| `throughWalls` | Open steps that pass through a drawn wall, sliced a metre above the ground. Faces under 0.6 m high, see-through materials and repeated copies such as rails and leaves are left out. `beyondWalls` is the ground reached only that way. |
| `barriers`, `unconfirmed` | Closed gates and private thresholds that must hold, and ground the walk reaches without evidence that the public may use it. |
| `probes` | Off-route checks. They never count towards what is reached. |
| `journeys` | The visitor's own movement code walked from the entry to every reached place, join and camera, and back, without drawing. Their routes pass through no drawn wall. |
| `controls` | A closed ring, a build with no exit and an opened private threshold, each added to a copy of the survey. The run fails if one goes unnoticed. |

**Limits.** Mapped streets are good to 1 to 2 m, so ground within 1.5 m, or half the nominal width if that is more, counts as the street's. Patches under about 0.4 m across can be missed. The open beach beyond the mapped resort is outside the survey. Reaching a place says nothing about how it looks, whether its ground is drawn, or whether the public may go there: access to every mapped street is still `unknown`. [report.json](report.json) is pinned by the [gap register](../whole-resort/README.md) and is left as #568 recorded it.
