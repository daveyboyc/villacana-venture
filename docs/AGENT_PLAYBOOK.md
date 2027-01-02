# Villacana agent playbook

Read this with [AGENTS.md](../AGENTS.md) at the start of every session. If they differ, AGENTS.md wins, including its session limits, fresh-session rules and [merge rules](../AGENTS.md#merging).

Read your area's brief ([refs/](../refs/README.md)), open the [Elena standard](ELENA_STANDARD.md), use the [shared street kit](STREET_KIT.md), and follow [placement verification](PLACEMENT_VERIFICATION.md). The current area plan, owners, holds and newest directions are on [issue #818](https://github.com/daveyboyc/villacana-venture/issues/818); the [original area split and conflict rules](https://github.com/daveyboyc/villacana-venture/issues/818#issuecomment-8285299664) are there too. Read newer comments on #818 before relying on that older split.

Install dependencies with \`bash scripts/codex-setup.sh\` (safe to rerun).

## Every session

- Use this session only for the assigned job and, if you are its builder or reviewer, fixes or re-verification of that same PR. The coordinator starts every session, including reviewers. Never use or wake the retired session "Verify PR #814 independently".
- Only the coordinator merges, under [the merge rules](../AGENTS.md#merging). Never force-push, push to main, or approve your own work. Update a branch from main by merging, not by rewriting history.
- Do not touch other builders' branches, PRs, areas or paused work. Do not change baselines to hide a failure.
- Finish the assigned task in one go. Decide routine choices yourself and note them. If you truly need a decision, end your turn with a final line starting \`QUESTION FOR VILLACANA:\` that asks it and gives your recommendation.
- Keep at least 10% of Codex weekly usage in reserve. At that point save your work and hand off. Builders push checkpoints after each substantial stage; if stopping early, push unfinished work worth keeping to your branch (or \`wip/<short-name>\`) with a handoff note. End with the [completion report](WORKFLOW.md#agent-completion-report).

## Builder

1. **Claim one area.** Work on one non-overlapping area, using the shared kit, in **one draft PR against main**. Before editing, check open PRs and #818 for overlapping claims; if another active builder owns the area, stop and report it. Resume an existing assigned PR after comparing its remote head. Otherwise start a fresh branch from current \`origin/main\`. Post a short claim on #818 naming your session, branch and files, and open the draft PR early (title starts with \`[kit]\` for kit work).
2. **Respect the frozen files.** Edit only the area files assigned to you, allowed new area-local files, and your own \`docs/reviews/<area>/\` notes. Do not change the shared kit \`src/pilot/kit/\`, \`src/pilot/area.ts\`, \`src/pilot/baseGround.ts\`, \`src/pilot/scene/\`, \`src/pilot/coverage/\`, \`scripts/street_placements.py\`, \`scripts/assign_photo_map.py\`, or files imported by other areas. Those include these files under \`src/pilot/areas/\`: \`W1/forms.ts\`, \`W1/plan.ts\`, \`P2/materials.ts\`, \`P2/houses.ts\`, \`P2/flight.ts\`, \`P2/index.ts\`, \`MP1/patios.ts\`, \`MP1/frontPlan.ts\`, \`S1/plan.ts\`, \`W2/plan.ts\`, \`W2/surfaces.ts\` and \`X3/plan.ts\`. Import kit parts; request any new shared piece or change in the PR and on #818, then continue with the rest, unless your assignment names a specific exception.
3. **Limit shared data edits.** In \`data/\` registries (\`placement_reviews.json\`, \`confidence.json\`, \`photo_requests.json\`, \`areas.json\`, \`reference_tags.json\`, \`middle_pool.json\`, \`raised_terraces.json\`), add only your own records beside records for the same area. Do not edit, reorder or reformat anyone else's. Do not edit \`docs/STATUS.md\`, \`docs/RUN_LOG.md\`, \`AGENTS.md\`, CI, placement checkers or merge rules. Never commit generated files or [shared indexes](../scripts/shared_evidence.sh), even if a build rewrites them; authored review evidence in your own area's notes is fine.
4. **Build in passes.** Inventory the whole area against every [Elena category](ELENA_STANDARD.md#what-an-area-must-show-in-afterlight) and capture starting phone views. Fix structure, access and the largest visible gaps first, then add detail. Compare phone-portrait views (390×844) forward and reverse, at eye level and low angles, at midday and golden hour, with the full-size photos and Elena views. Make a second pass on anything still clearly below the standard before asking for review. Batch expensive checks at the end of substantial passes.
5. **Use evidence.** Follow the placement rules. Where photos are thin, use restrained typical kit layouts marked inferred, with a basis, and group estimates into as few placement packets as possible under [Afterlight detail photo estimates](PLACEMENT_VERIFICATION.md#afterlight-detail-photo-estimates). Preserve water boundaries, private closures, reviewed work, walking grades, access and the walkable boundary unless the assignment explicitly changes them. Don't restyle finished areas. Every new solid object must stand on supported ground and block the actual Player, tested from several off-centre approaches. Keep phone performance in mind and report draw calls.
6. **Check before review.** Commit your work, then run the pre-submit checks and the applicable commands under [Tests](#tests). Fix new findings. Confirm the branch merges cleanly with current main. Wait for GitHub CI if practical and fix failures caused by your change.
7. **Hand off.** Put the scope, inferred estimates, checks run and skipped (with reasons), and two or three game view links with \`cam\` and \`pose\` in the PR description. Say whether any changed scenery is visible from North Pool or Calle Elena. Keep a single [PR checkpoint](resort-coverage/WORKFLOW.md#resumable-checkpoint). Post one PR comment starting \`Ready for independent verification\` with the full head SHA and a view link, add one line on #818, leave the PR as a draft, release your builder slot and stop.

If a review fails, the builder fixes the required items on the same PR, reruns the checks and posts a new ready comment with the new full SHA.

## Reviewer

- Be independent: you did not build the PR. Start a fresh detached checkout of the exact head and confirm \`git rev-parse HEAD\` matches it. Do not push, edit the branch, mark the PR ready or merge.
- Before reading the builder's conclusions, open the original full-size photos and the six Elena views and make your own captures. Check the whole changed area at eye level and low angles, forward and reverse, at midday and golden hour.
- Check placement evidence, ground and levels, joins with neighbouring areas, private closures, and walking access in mounted, fallback and remounted states. Test that new solid objects are supported and have collision. Confirm only permitted area files changed. Run the applicable [North Pool and Calle Elena review](PILOT.md#north-pool-review). Check clean merging with current main and every applicable check on the exact head.
- For docs or tooling, check the diff against the requested scope, verify commands and links, and run relevant tests instead of scene captures.
- Don't repeat checks unnecessarily, but complete every required check. Post the verdict only when finished, as one PR comment beginning exactly like this, with the full 40-character head SHA:

\`\`\`markdown
## Independent verification

**PASS** · \`0123456789abcdef0123456789abcdef01234567\`
\`\`\`

Use \`**FAIL**\` in the same format when required fixes remain. Then list required fixes separately from non-blocking notes, and report scoped correctness separately from whole-area Elena finish. List remaining defects and missing features by category and keep unknowns open. A green check or a passing walk alone is not visual approval. Any new push needs a new verdict. Add one line on #818 linking the verdict, and stop.

## Tests

Run from the repository root. The local [pre-submit checks](../scripts/presubmit/README.md) are required before requesting review of scene changes:

\`\`\`sh
git fetch origin main
git worktree add --detach ../local-control origin/main
(cd ../local-control && npm ci)
node scripts/presubmit/run.mjs --control ../local-control --fixture /tmp/<area>.json <walk-names>
\`\`\`

Create the temporary fixture for the changed surfaces from \`scripts/presubmit/elena.json\` or \`luz.json\`. Read the printed logs. Fix findings caused by your work, and show identical results on main for any existing failure. A green focused run does not prove that every route is reachable.

| Command | Use |
| --- | --- |
| \`npm run typecheck\` | TypeScript |
| \`npm run build\` | Dashboard check, TypeScript and production build |
| \`python3 scripts/check_placement_changes.py --base origin/main\` | Placement gate; run after \`npm run build\` |
| \`npm run check:afterlight\` | Afterlight faults |
| \`npm run test:afterlight -- <walk-names>\` | Walks; names are in \`scripts/check_afterlight_walks.cjs\`; omit names for all |
| \`npm run check:geometry\` | Geometry, floating objects and clashes |
| \`npm run test:layout\` | Layout browser regression |
| \`node --test scripts/presubmit/test.cjs\` | Pre-submit script tests |
| \`git diff --check origin/main...HEAD\` | Whitespace errors |
