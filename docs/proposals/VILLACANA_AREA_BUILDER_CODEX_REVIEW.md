# Villacana Afterlight · Codex review of PRD v0.2
31 December 2026 · [Main c223e554](https://github.com/daveyboyc/villacana-venture/tree/c223e554363cd1a7fa987489892aeb89eb9e9d09) · Advice for Dave

**Verdict — trial the workflow with two changes first.** Improve discovery in the existing gallery, then pilot Claude’s local comparison command. If only one substantial engineering effort fits, choose the comparison command. Delay passage extraction until two sites demonstrate a common missing part. The catalogue already works. The costly gap is knowing which implementation actually appears in Afterlight and whether it fits a particular site.

## Five changes in priority order

### 1. Trace reuse before counting it

I counted **33 families and 70 variants** in `data/asset_catalog.json`. The gallery already searches, previews and copies variant configuration. In the 176 files under `src/pilot/` I found no direct call to `buildCatalogAsset` and one direct import from `assets/catalog`. Dalí loads distant trees by path. Counting those calls would substantially understate reuse.

| Verified source example | What it establishes |
|---|---|
| `src/pilot/areas/W1/banana.ts:10`, `areas/L3/index.ts:104`, `coverage/poolEdge.ts:98–103` under the same pilot root | Exact model paths match banana/whole-plant, pool-shower-pump/shower-post, pool-ladder/ladder and life-ring/default. L3 also has fallback geometry. |
| `src/pilot/kit/streets.ts` and `kit/index.ts` | E1, E2 and J2 use the street kit. Cervantes, Eva and Teodoro specify vines. A procedural vine and a catalogue bougainvillea can serve similar needs without being interchangeable. |
| `src/materials.ts:40`, `src/pilot/render/materials/paving.ts`, `surfaces.ts` | Seven pilot files call surfaceTexture. Canvas textures, shader patterns and seeded stucco need different usage examples. |

Record **exact variant, shared producer, local adaptation, or unresolved** once per family in the existing handoff. A path match proves a reference. Confirm mounting, fallback, visibility and mobile cost in the scene before claiming adoption. No defensible resort-wide usage percentage follows from this static scan.

### 2. Extend the current search with one small pilot

I replayed the substring logic in `src/assets-gallery.ts:373–386`. “Climber” found bougainvillea. “Palm” also found fan-palm and parasol. “Mosaic shower”, “stepped white kerb” and “octagonal paving” returned nothing. Start with exact ID and alias ranking, then all-token matches. Label a shower post as a partial lead with unknown mosaic finish. Allow an explicit no-match for the stepped kerb.

**First PR if approved.** Add optional aliases and implementation links to the existing manifest. Under the same schema, allow a small optional list of surface recipes keyed by stable ID. Keep existing asset IDs, variants and copy behaviour. `src/assets/catalog.ts:16–54,268–311` expects object dimensions and a model or recognised builder. An unknown builder without a model can silently display fallback geometry. Give recipes a labelled sample image and source link in the same gallery, outside that object loader. Use one reserved editor and test all five queries, old previews, valid exports and a missing preview. Skip a CLI unless timed lookup still fails.

A builder searching **octagonal paving** should reach `src/seaward-paving.ts` → `seawardPavingCanvas("octagonal")` and `src/jorge-lane.ts:544–553`. The example repeats every four tile pitches. Reuse the pattern, fit local UV direction and joints, then verify edge support and collision on both backings. Keep placement IDs in the existing coverage registry. Never import code dynamically from search metadata or publish private originals.

### 3. Let “submit” assemble evidence without issuing a verdict

Pilot one saved visitor pose and one photo. Reuse `scripts/coverage/views.cjs` for /afterlight replay, `scripts/coverage/protected/capture.cjs` for frame and camera readback and `scripts/coverage/tunnel-views.cjs` for tunnel controls. `scripts/shoot_views.cjs --pose` opens /slice.html. Retain its calibration workflow. Adapt only representable poses, check actual eye, orientation, aspect, FOV, light, quality, revision and fallback against `src/pilot/main.ts`. Mark an unsolved or mismatched camera approximate or unusable.

Wrap existing tests locally and retain failures. Show the local original beside matched before/after frames, with six Elena examples separate. Add low, reverse and touch return checks. Flag buried signs, leaves through walls, colour drift and support gaps for human inspection. Reuse unchanged references by digest. Never automate photographic acceptance, placement signatures, publishing or merging. The independent reviewer captures fresh evidence before reading conclusions.

### 4. Validate the hall before generalising it

Claude reports three-file rework and a short first hall. I did not verify that history or review #837. Adopt the proposed aerial, photo and simple plan check first. Mark portals, full depth, openings, levels, host cuts and sightlines from both ends. `src/tunnel-kit.ts` already models dimensions, pattern, bays and ramp/step ends. `src/pilot/scene/tunnel.ts` supplies archWall, tunnelEnd and tunnelSide. `src/pilot/coverage/passages.ts` composes them with host-specific logic. South Pool has its own floor and building cuts in `src/south-pool-passage.ts`. After both halves land, compare a second site. Extract one repeated missing detail such as a recessed surround only if both retain appearance, shadows, collision and private closures. Keep gates and patios site-specific unless evidence supports sharing.

### 5. Resolve operating conflicts in one short runbook

AGENTS.md lines 3–24 already define the owners and pilot. Keep #818 linked to the PR checkpoint. Treat Pass 0 as the initial inventory plus a restart check for changed evidence. Use the three passes internally. Keep required full-size sources and independent review. Drop 0/1/2 and retain feature states, unknowns, existing denominators and separate whole-area approval. Preserve parking after two visual failures, protected checks, CI, exact-head PASS, age and coordinator-only merge.

The draft reports five builders plus one reviewer. Main says two plus one and older WAVE_2 and ELENA_STANDARD mention three pairs. Cite Dave’s latest explicit decision and reconcile these before dispatch. Confirm the 15-minute clock’s trigger. Keep existing claims, Gregorio’s support work first and Big Pool foliage diagnosis before additions. Resolve the stricter Google imagery language against AGENTS.md line 173. Keep the lightweight zoom trial separate from parity certification. Broader rollout and Base retirement require Dave’s approval.

The 30 December decision in `docs/PLACEMENT_VERIFICATION.md:125–151` covers eligible new or changed Afterlight detail with per-feature digests, photos, estimated confidence, open correction, separate reviewer acceptance and the placement gate. It gives no blanket authority for hall length, levels, registry changes or access. Use applicable measured, height or named owner approval paths and escalate unresolved consequential decisions. No routine sign-off on each sketch.

**Planning estimates.** Allow 4–8 engineering hours for a five-query gallery pilot and 1–2 days for one comparison packet assuming existing camera support. If eight searches fall from five minutes to one, that saves 32 minutes per batch. Time first usable examples against current lookup, count false hits, reviewer returns, CI reruns and unresolved defects. I inspected source and exercised metadata search only. No measured time, render, billing or token savings yet.
