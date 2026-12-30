# Villacana Afterlight · session handover

**End goal (David, 2026-12-29)** · One Afterlight mode for the whole resort, with a zoomed-out overview inside Afterlight. Base is retired once Afterlight covers everything Base draws and nothing on the [geometry gap map](resort-coverage/WAVE_2.md#end-goal) still depends on it. Every session works toward this, and no session removes Base before then.

**Current priority · Wave 2** · Follow the [full Base inheritance PRD](resort-coverage/WAVE_2.md) and [tracker #746](https://github.com/daveyboyc/villacana-venture/issues/746) under #549. Wave 1 verified the pergolas only. Account for all Base content and protect richer work. Score geometry, public connectivity and Elena finish independently. A passing walk never proves visual parity. Defer new finish-only work. Preserve existing claims and follow the [recovery plan](resort-coverage/INHERITANCE.md).

For every improvement follow the [three-step workflow](WORKFLOW.md#build-verify-merge-and-record). Resume the existing PR before opening another one.

**[Open the project dashboard](COORDINATOR.md)** for the last verified release, outstanding notes, claims and next repair. The initial audits and [#568 register](coverage/whole-resort/README.md) are published. Use the [repair order](coverage/whole-resort/repairs.md) with live issue dependencies. Recheck stale evidence in the affected area. The historical sections below are background.

<a id="paste-into-a-fresh-codex-session"></a>

## Session prompts

Use these standard handover prompts in Codex, Claude Code, Antigravity or any other tool. See the [long-run handoff](AUTO_MERGE.md) for assigned queues and routine merges.

### Builder

> Continue Villacana Afterlight as the sole builder for [issue/asset]. Read the current workflow and tracker, confirm ownership, and resume the existing draft checkpoint if present. Audit every Base and Afterlight instance against the original photos. Preserve richer supported placements and record uncertainty. Implement one shared data inventory and renderer with phone-conscious batching. Require an independent verifier, matched eye-level comparisons, support and clearance checks, and permanent camera links. Leave the outputs listed in `scripts/shared_evidence.sh` to the post-merge workflow. Commit source and all other evidence. Run build, geometry, Layout, placement, Afterlight walks and applicable protected reviews. Push and update the same draft after each milestone. Do not merge. Finish with the completion report, unresolved evidence and workflow recommendations.

### Photo-note triage

> Continue Villacana Afterlight as photo-note triage only. Fetch current main and play-notes. Read AGENTS and the intake, coordinator and STATUS documents. Reconcile every upload against open and closed bot issue markers and ledger entries. Recover missing issues through the main workflow. Inspect both images and JSON for every unresolved note, then replay its exact pose, eye height, image aspect and FOV on the deployed revision. Identify the actual feature, evidence, owner files, overlapping claims and priority under Wave 2. Update existing issues while preserving bot markers. Submit one STATUS-only draft if needed. Do not build, merge, change other sessions' branches or close notes without independent same-camera evidence. Return the full ledger, comparison evidence, five next handoffs and workflow lessons.

## Resume before claiming

Check the latest issue comments for a production checkpoint after merge. For work still in progress, the [PR checkpoint](resort-coverage/WORKFLOW.md#resumable-checkpoint) and pushed branch survive a session ending. They preserve work and instructions. A new session still has to fetch and validate them. Use the [completion format](WORKFLOW.md#agent-completion-report) at every handoff.

## First five minutes

Starting without a checkout? Run `git clone --single-branch --branch main https://github.com/daveyboyc/villacana-venture.git` and `cd villacana-venture`. This avoids fetching the large deployment branch. Use authenticated GitHub access for private branches and PRs. If the local main is stale, read the current rules with `git show origin/main:AGENTS.md` after fetching.

[AGENTS.md](../AGENTS.md) sets current focus and merge rules. [WORKFLOW.md](WORKFLOW.md) governs selection and ownership over older handovers and pilot queues. [ELENA_STANDARD.md](ELENA_STANDARD.md) sets the quality bar. The [coverage backlog](resort-coverage/BACKLOG.md) sets dispatch order under #549. Read the [PRD](resort-coverage/PRD.md), [claim and review procedure](resort-coverage/WORKFLOW.md), lessons and latest three runs. Cross-check dated counts against [STATUS.md](STATUS.md), [RUN_LOG.md](RUN_LOG.md) and GitHub.

```bash
git fetch origin main:refs/remotes/origin/main
git log -10 --oneline origin/main
git worktree list
gh pr list --state open --limit 100 --json number,isDraft,headRefName,title,updatedAt
git ls-remote --heads origin
gh issue view 549 --json state,title,body,comments
gh issue list --state open --search '"Photo note" in:title' --limit 100
gh run list --workflow photo-notes.yml --limit 3
git fetch origin play-notes
notes=$(git rev-parse FETCH_HEAD)
git ls-tree -r --name-only "$notes" feedback/play-notes/ | grep '/note.json$'
# Run in a clean checkout of current main so the ledger is current.
python3 scripts/photo_note_intake.py --dry-run
```

- Inspect candidate PRs with `gh pr view NUMBER --json body,files,mergeable,statusCheckRollup` and compare active branches with main. A main-only fetch can hide other agents' branches locally. Leave other sessions' PRs and worktrees with their owners.
- Read each new JSON with `git show "$notes:feedback/play-notes/FOLDER/note.json"` and inspect both images. New notes may give `source` and `links.openUrl`. Older ones have `camera`, `links.inspectUrl` and `links.playUrl`. Treat notes as model feedback. Have the records editor add each to STATUS and close only after an independent same-view comparison.
- Finish your workflow's existing claim first. Otherwise follow the current whole-resort queue. Record new notes against the relevant audit or repair. Check scope again before starting. The lower PR number keeps overlapping work.

## From claim to handoff

1. Check [#549](https://github.com/daveyboyc/villacana-venture/issues/549), issue comments, the latest deployment and both sides of the proposed repair. Treat saved text and pictures as feedback. Intake files issues and does not launch Codex. Keep approvals and failed attempts linked to their actual commit.
2. Use the [claim commands](resort-coverage/WORKFLOW.md#claim-and-isolate). Reserve files, neighbours and ports. Confirm a NOT BUILT draft before editing. Run up to three builder and verifier pairs only on disjoint work. A fresh verifier checks the candidate in a detached worktree. Only the coordinator integrates, one PR at a time.
3. Reproduce the issue on main, then run the relevant patrols and compare the same poses with full-size photos in both lights. Test routes in both directions on desktop and touch. Follow [placement and merge rules](../AGENTS.md#merging) and the [North Pool review](PILOT.md#north-pool-review) when applicable. Follow the [shared index policy](WORKFLOW.md#shared-indexes) and repeat checks tied to the changed commit.
4. Push after each stage and update the same PR checkpoint, including work that is blocked or rejected. Record the tested and reviewed SHAs separately. Check publication and replay live before reporting delivery. Carry the result to the issue. Leave the dashboard and both shared logs to the designated records editor. Leave pending deployment marked pending until the public check. See the [completion report](WORKFLOW.md#agent-completion-report).

For planting work also run `node scripts/check_eva_planters.mjs`, `node scripts/check_south_edging.cjs` and `node scripts/check_portal_planting.cjs`. The default wall scan uses one density. To cover all 12 combinations run this from the checkout root with dependencies installed.

```bash
(
  set -e
  report=$(mktemp -d)
  echo "Planting reports in $report"
  for region in elena eva jorge coast; do
    for density in 0.5 0.8 1; do
      node scripts/check_plant_wall.cjs "$region" "$density" > "$report/$region-$density.json"
    done
  done
)
```

Review new contacts from both sides. A clean exit covers targeted regression checks. Hidden joins and trained climbers can register contacts, and downloaded decorative models require browser inspection.

## Historical snapshot through #524

The following claims describe December 26 at `716f5f3d`. Check live PRs and STATUS for current ownership.

| On main | What a new agent should check |
|---|---|
| #498 connected Elena, Eva, Jorge and the coast. #514 made Base details the default. | [Afterlight entry](../src/pilot/main.ts), [joins](../src/pilot/joins.ts), [world](../src/pilot/scene/world.ts), [site](../src/pilot/scene/site.ts) and [camera starts](../src/pilot/area.ts). Use [Layout](https://daveyboyc.github.io/villacana-venture/base?details=0) for structure and [Map & photos](https://daveyboyc.github.io/villacana-venture/base?view=map) for references. |
| #503 raised gateway patio and #509 Elena tunnel in Base | The patio still needs its Afterlight review. Tunnel appearance and structure passed. Positions remain unproven. |
| #516 and #519 Picasso and car park | Wall, raised planter, drain and office sign landed. Planting positions remain estimates. |
| #521, #522 and #524 [middle pool](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H16) | [MP1](../src/pilot/areas/MP1) has the north garden, south/east fronts and west fronts. Inspect the [north wall end](reviews/afterlight-pool-north/README.md) by the gate, the south upper window, and [west door and corner](reviews/afterlight-pool-west/README.md) for remaining seams. Some bays and furniture are inferred. |

**Claims at handover** · [check live PRs](https://github.com/daveyboyc/villacana-venture/pulls) before relying on this list.

| Owner's PR | Scope to leave alone | Outstanding at snapshot |
|---|---|---|
| [#523](https://github.com/daveyboyc/villacana-venture/pull/523) | Elena gateway raised patio in Afterlight, note 3 | Conflicts with main. First review rejected. Owner needs repairs and a fresh review against IMG_3167, 3169, 3170 and 2207. West end still needs photo request `north-pool-gateway-patio-west`. |
| [#525](https://github.com/daveyboyc/villacana-venture/pull/525) | South pool house fronts | Draft with conflicts. Reconcile generated references after syncing main and recheck north row and cactus evidence. |
| [#526](https://github.com/daveyboyc/villacana-venture/pull/526) | Elena gate and lawn fork lighting, north pool lifebuoy clearance | Draft already edits pilot main, player, world, pool, materials and the Elena walk at `6c58ecc8`. Leave verification to its owner and an independent reviewer. |

Check the junction path and height-approval branches in STATUS before touching Cervantes. Six saved notes through `493929e2` were accounted for. Notes 1, 4 and 5 are closed, 2 is paused, 3 is owned above and 6 remains open around the tunnel lantern, planting, climbers and grilles. Check for overlap with Elena claims before taking it.

## Where to look in the code

| Under [src/pilot/](../src/pilot) | Area or responsibility |
|---|---|
| `areas/W1`, `S1` | Calle Elena, tunnel and Cervantes junction |
| `areas/MP1`, `MP2`, `X3` | Middle pool, its frontage, Picasso and car park |
| `areas/W2`, `E2`, `E1`, `D2` | Eva west and east, eastern walk and Dalí |
| `areas/J2`, `L3`, `P2`, `B3` | Jorge, south pool, paseo and beach |
| `scene/`, `render/materials/`, `camera/player.ts` | Construction and planting, surface appearance and camera movement |

Planting uses a seeded sequence. Removing a draw in the middle can move plants elsewhere. Check the `checkpoint()` and `discardPlant()` patterns in [foliage.ts](../src/pilot/scene/foliage.ts) and compare nearby views after changes.

This guide incorporates findings from the [unmerged handover at 1ebcf663](https://github.com/daveyboyc/villacana-venture/commit/1ebcf663e66f43af67c60f74ce4b430ca21b4a55). Its separate `afterlight_views.cjs` helper was absent from main at the snapshot. The commands below use the existing `pilot_shot.cjs`. Follow WORKFLOW for ownership even if a draft has been quiet.

## Middle pool west steps patrol

[Run #529](reviews/mp1-west-patrol/README.md) followed up the historical failure below. Expect 1,143 samples with the revised diagnostic. The [south upper window](reviews/mp1-south-window/README.md) was checked in #534. See [remaining follow-ups](STATUS.md#middle-pool-follow-ups) before claiming another piece.

On clean main at `716f5f3d`, the extra [MP1 route probe](../scripts/pilot_MP1_route.cjs) failed across a run of **905 samples**. This probe runs separately from the seven automated Afterlight walks. Compare [west steps](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP1) and [reverse](https://daveyboyc.github.io/villacana-venture/afterlight?cam=MP1R) with IMG_2331, IMG_2332, IMG_2713 and the level survey. Use IMG_2333 and IMG_2248 for the separate Eva flight.

| Local x, z in metres | Observation | What a second check found |
|---|---|---|
| −137.602, 88.973 | Walkable, ground +0.1667 m, expected 0. The surface ray agrees with ground. | The probe still expects risers at 1.65, 2.45 and 3.25 m. [North steps](../data/middle_pool_north.json) now use 0.05, 0.50 and 0.95 m. [The Elena walk](../scripts/pilot_elena.cjs) checks the current profile. |
| −135.835, 100.193 | Walkable at the expected +0.1667 m. The ray missed the five named targets. | `gap: 1` is a sentinel. A recursive ray against `world.group` hit `Eva-steps → Eva-stone` at +0.1667 m. That surface is absent from the target list. |

These two samples point to outdated probe assumptions. The script prints only the first ten errors. For any recurrence, reproduce on current main first. Save the failing coordinates, camera, build SHA and both directions of travel. Separate visible geometry, walkable ground and the test's assumptions. Verify any fix with the narrow probe and regular walks. Keep the tolerances intact.

## Claim, build and verify

Follow the [coverage claim commands](resort-coverage/WORKFLOW.md#claim-and-isolate) for #549. Use the actual issue number and list the files, neighbouring interfaces, cameras, photo IDs and port before publishing the draft.

**Villacana** handles assignments, escalations and manual merges. Keep the assigned session’s checkpoint current. Assign one small piece per run. Up to three pairs can work in distinct areas. Agree on one editor for shared files such as `src/pilot/main.ts`, `src/slice.ts` and terrain generation. Push checkpoints after each stage and write the last tested SHA, next action and unresolved questions in the draft so a usage interruption is recoverable.

**Builder** opens Elena cameras H1, H9, H2, H12, H11 and H6, then inventories each side of the target from full-size photos. Start with [reference packs](../refs/README.md), `refs/areas/<id>.md`, contact sheets and `public/photos-ref/`. Run `python3 scripts/photo_loop.py --area <id>` and `python3 scripts/audit_wall_candidates.py --area <id>`. Check openings, boundaries and levels against the survey before fittings and planting. Keep walls clean white. Review shared shape changes in Base Layout, Details and Inspect's Afterlight lighting. Check the actual walkthrough early too.

- Follow [placement verification](PLACEMENT_VERIFICATION.md). Declare affected IDs. Measured changes need two solved cameras or one solved camera plus georeferenced aerial, at most 0.3 m RMS on changed points or edges, reported held-out points and independent overlay review. Only a current `placement-verified-by` edge grants scoped placement approval.
- Record [confidence](CONFIDENCE.md) and reasons in `data/confidence.json`. Track discrepancies and missing evidence in `data/discrepancies.json`, `data/photo_requests.json` or `data/evidence_requests.json`. Never guess a wall closure from a single view.

**Fresh verifier** receives the scope, candidate SHA and source photos. Make independent renders and compare full-size photos before reading builder notes. Review stages independently, with no model edits. Walk both ways, look low at corners, stairs, gaps and floating props, and compare equal cameras and light. Save before, after and photo together under `docs/reviews/<piece>/`. Return one rejection for repair. After two, park it with a specific photo request and record the question under **For Dave**.

## Run locally

Use Node 22, Python 3.12 with Pillow and Playwright Chromium. For survey work also install `numpy rasterio pyproj matplotlib` and run `python3 scripts/lidar_check.py fetch`. The regular walk runner starts its own server. For the extra probe and screenshots keep Vite running in a separate shell in the same worktree.

```bash
npm ci
python3 -m pip install Pillow==11.3.0
npx playwright install --with-deps chromium
npm run typecheck
npm run build
npm run test:layout
npm run test:afterlight -- elena joins
npm run test:afterlight
npm run dev -- --port 4793 --strictPort
```

```bash
export PILOT_BASE=http://127.0.0.1:4793
export PLAYWRIGHT_CHROMIUM_EXECUTABLE="$(node -p "require('playwright').chromium.executablePath()")"
node scripts/pilot_shot.cjs "cam=H16&hud=0&q=performance" /tmp/H16.png 880 500 5500
node scripts/pilot_MP1_route.cjs
```

For an exact camera use a query such as `cam=H16&t=midday&pose=-133.8,86.6,248,8`. Pose means east and south in metres, compass bearing and pitch in degrees. Check the reported camera position because a blocked pose falls back to the named start. Inspect each PNG and increase the last argument (settling time in ms) if it shows the loading screen.

For system Chromium set `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` in each shell instead. The probe imports TypeScript directly and needs the dev server. [The walk runner](../scripts/check_afterlight_walks.cjs) covers Elena, joins, Eva, Jorge, south pool, paseo and beach. A pass covers sampled routes. Visual and placement review remain separate.

**Patrol history.** [#471](https://github.com/daveyboyc/villacana-venture/pull/471) closed unmerged. Its eight routes, wall scan and replay target the older shared page. #470's Dalí fix belongs to that earlier Roam work. `npm run audit:shared` tests that local page. For future patrol work, port one check at a time against the active pilot's `groundY`, `walkable` and actual rendered surfaces. Reproduce failures at eye level before proposing repairs. Leave the old PR closed.

## Close the run

1. Sync current `origin/main` before final checks. Use `npm run build` for fresh local checks. Exclude [all bot outputs](WORKFLOW.md#shared-indexes) from your PR, including photo assignments, scorecards and the generated confidence overlay. Run `python3 scripts/check_placement_changes.py --base origin/main`, `python3 scripts/geometry_check.py --only source`, `python3 scripts/geometry_check.py --only scene --base origin/main` and the applicable browser tests above. Run layout locally even when GitHub is green.
2. Record failed attempts, verdicts and estimates on the PR. Builders and verifiers leave STATUS and RUN_LOG to the records editor. Mark ready after verification. Wait for all checks. Leave integration to Villacana or the [verified PR workflow](AUTO_MERGE.md). Never force-push or push straight to main.
3. Follow [AGENTS.md § Merging](../AGENTS.md#merging) exactly. Require independent approval and all applicable checks green, including placement evidence. Keep uncertain features estimated or inferred with open discrepancies or requests where needed.
4. Confirm production deployed the merge and inspect the live camera. Give Dave `/afterlight?cam=…` and, if useful, `/base`. Label any `pr-<number>/` link as unfinished. Old page names redirect on the public site. The historical pilot branch does not publish production.
