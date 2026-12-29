# Running a whole-resort coverage issue

**Current priority · Wave 2** · Follow the [full Base inheritance PRD](WAVE_2.md) and [tracker #746](https://github.com/daveyboyc/villacana-venture/issues/746) under #549. Wave 1 verified the pergolas only. Account for all Base content and protect richer work. Score geometry, public connectivity and Elena finish independently. A passing walk never proves visual parity. Defer new finish-only work. Preserve existing claims and follow the [recovery plan](INHERITANCE.md).

[Product requirements](PRD.md) · [Dispatch queue](BACKLOG.md) · [Project workflow](../WORKFLOW.md) · [Merge rules](../../AGENTS.md#merging)

## Dispatch from the Wave 2 tracker

The coordinator reads [START_HERE](../START_HERE.md), [STATUS](../STATUS.md), the lessons and last three [run log](../RUN_LOG.md) entries. Check saved notes, open drafts and recent branches. Finish existing claims before starting new ones. Use the [current dependencies](WAVE_2.md#dispatch-and-completion). Reuse the existing audit and update affected results. Keep evidence collection separate from changing the scene.

Run up to **three builder and verifier pairs** on disjoint scopes. One issue, one builder branch and one draft PR per piece. Reserve shared files individually, including terrain, shared data, map controls and region joins. A crossing needs agreement from both sides and one editor. Serialize work if owners overlap. Keep reports separate by issue. The coordinator integrates shared status and log entries.

## Cross-agent coordination

Codex and Claude Code can build or independently verify. Keep each below 90% usage. Check available budget before dispatch and reserve capacity for review and repairs. Reduce parallelism or hand off a pushed checkpoint before reaching the limit. Never assume another tool's remaining budget. Antigravity must follow the same reservations when working concurrently.

Keep all claims and checkpoints in this GitHub repository. Link the draft from its issue. Record tool, owner, verifier, UTC, exact IDs, shared files, ports, evidence, pushed and reviewed revisions, blockers, next step and explicit handoff or release. A local folder, chat or inactive session is insufficient. Confirm transfer with the coordinator. Reserve the shared integration slot before regenerating indexes or editing shared logs. During integration, other workers can continue in isolated worktrees.

## Shared index queue

Dave’s designated merge coordinator maintains one queue on [#746](https://github.com/daveyboyc/villacana-venture/issues/746) for `public/path-network.json`, `public/reference-index.json` and `refs/graph.json` together. Record the ordered PRs, sole active PR and builder, base SHA and UTC grant or release. Wait for an explicit grant before regenerating any of the three files.

The holder syncs main, reconciles source with owners, regenerates all three from source, pushes and repeats affected checks and review. If main changes, recheck before merging. Keep the slot through merge or explicit coordinator release. Record the outcome before granting the next PR. Other builders continue isolated work without touching the indexes.

## Claim and isolate

Run the commands in a fresh Bash shell at the repository root with GitHub CLI authenticated. Stop on any error. Use a separate port per running server.

~~~bash
set -e
git fetch origin main
gh pr list --state open --limit 100 --json number,isDraft,title,headRefName,body
git ls-remote --heads origin
git fetch origin play-notes
git ls-tree --name-only FETCH_HEAD feedback/play-notes/
issue=748  # Replace with the selected ticket number
gh issue view "$issue"
~~~

Inspect overlapping files with `gh pr view NUMBER --json files`. After confirming ownership, edit the draft body to name the area, feature and route IDs, owner, files, photographs, cameras, neighbour checks and dependencies.

~~~bash
root=$(git rev-parse --show-toplevel)
branch="coverage/issue-$issue"
build="$root/../coverage-$issue"
review="$root/../verify-$issue"
claim=$(mktemp)
echo "Refs #$issue" > "$claim"
gh issue view "$issue" --json body -q .body >> "$claim"
# Fill in the checkpoint fields, files, port, evidence and neighbour checks in "$claim" before continuing.
git worktree add -b "$branch" "$build" origin/main
cd "$build"
git commit --allow-empty -m "Claim resort coverage issue #$issue"
git push -u origin "$branch"
echo "Pushed head $(git rev-parse HEAD)" >> "$claim"
gh pr create --draft --base main --head "$branch" --body-file "$claim" \
  --title "NOT BUILT · #$issue · $(gh issue view "$issue" --json title -q .title)"
gh pr list --state open --limit 100
~~~

Confirm the draft exists before building. If another claim overlaps, the lower PR number wins. Stop overlapping edits and release or rescope the later claim. On restart, fetch the existing branch and resume its checkpoint. Keep other agents' changes intact. Push each stage with the last tested commit, open questions and next action in the PR.

## Resumable checkpoint

From the first draft, refresh the heartbeat at each checkpoint. A stale heartbeat never transfers ownership. Record the outgoing and incoming sessions and coordinator confirmation before another builder takes over. After each stage, push the branch and update one checkpoint in the draft body. Keep the claim and review history intact. Do this before pausing, switching agents or waiting on a dependency. Include blocked and rejected work. Keep verifier conclusions separate until the fresh reviewer has made independent captures.

~~~text
Checkpoint · UTC · issue / PR · owner / role · branch · stage
Active builder (tool and session) · last heartbeat (UTC) · transfer (none / requested / confirmed from → to by coordinator at UTC)
Base SHA · pushed head · last tested SHA or untested · reviewed SHA or pending
Owned files / port / neighbours · evidence paths · commands and actual results
Blocker or open question · who owns it · condition to resume
Next action · exact command or named review · remaining checks
~~~

After merge, carry the delivery result into the tracking issue or its existing handover thread. See the [North Pool production checkpoint](https://github.com/daveyboyc/villacana-venture/issues/451#issuecomment-8147156792). Include the merged and deployed revisions, permanent camera links, live checks, remaining uncertainties and next action. Keep a pending deployment distinct from verified delivery.

On restart, read the latest issue comments with `gh issue view "$issue" --json state,body,comments`. A production checkpoint resumes on current main containing the merge. For unfinished work, confirm ownership with the coordinator. From the repo root inspect the existing claim and check that the branch still matches the advertised head. Replace the example number with the PR number.

~~~bash
set -e
pr=123
read -r -p "Pushed SHA from the latest PR checkpoint: " checkpoint_sha
gh pr view "$pr" --json state,headRefName,headRefOid,body,files,comments
test "$(gh pr view "$pr" --json state -q .state)" = OPEN
branch=$(gh pr view "$pr" --json headRefName -q .headRefName)
git fetch origin main
git fetch origin "refs/heads/$branch"
candidate=$(git rev-parse FETCH_HEAD)
test "$candidate" = "$checkpoint_sha"
test "$candidate" = "$(gh pr view "$pr" --json headRefOid -q .headRefOid)"
git worktree list
git log -4 --oneline "$candidate"
git diff --stat origin/main..."$candidate"
~~~

Before any session resumes, compare the fetched head with the checkpoint, GitHub and existing worktree HEAD. Stop on any mismatch and reconcile with the owner before editing or pushing. Reuse your existing builder worktree after checking its status. On a fresh clone with no local builder branch, use `git worktree add -b "$branch" "../resume-$pr" "$candidate"`. Preserve dirty work. If ownership, head, base or dependencies changed, reconcile with the owner and recheck affected evidence before continuing. A verifier gets a separate detached checkout and the limited brief below. Never open a duplicate claim to recover work.

## Build and verify

The builder sets up the checkout with `npm ci` and uses a dedicated port for Vite. The builder records the starting main SHA, captures the baseline and makes a reproducible failing check for a defect. For each affected area run `python3 scripts/photo_loop.py --area AREA` and `python3 scripts/audit_wall_candidates.py --area AREA`. Review inventory, structure and levels before detail. Reuse shared shape and level data in both consumers. Follow [placement verification](../PLACEMENT_VERIFICATION.md) and retain explicit estimates, discrepancies and missing-photo requests.

After the builder pushes, the coordinator creates the verifier checkout from the same shell. Give a fresh verifier only scope, SHA, cameras and source IDs initially.

~~~bash
set -e
read -r -p "Pushed SHA from the latest PR checkpoint: " checkpoint_sha
git fetch origin "$branch"
candidate=$(git rev-parse FETCH_HEAD)
test "$candidate" = "$checkpoint_sha"
git worktree add --detach "$review" "$candidate"
git -C "$review" rev-parse HEAD
~~~

Use [local setup](../START_HERE.md#run-locally) in each checkout. The verifier makes independent captures without editing code. Both checks below are required before merge.

| Check | Evidence and decision |
|---|---|
| Photos | Open the six [Elena controls](../ELENA_STANDARD.md#what-it-looks-like) and local full-size originals before reading builder conclusions. Compare matched before and after views with the original, both approaches and a low close-up. Record pose, actual camera position, lens, light, tier and source IDs. Revisit saved notes at their own cameras. State separately whether the scoped change matches the photos, whether Base coverage survives and whether Elena finish is reached. |
| Browser | Exercise the affected flow on desktop and touch in `/afterlight`. Check both directions, adjoining paths, the nearest protected boundary, return without a reset, actual camera position, page errors and missing surfaces. Check Base Layout, Details and Inspect lighting where shared features are involved. For UI changes check controls on and off, map links and movement after closing the UI. For audits and tools independently reproduce a reported result against the actual browser and photographs, including a known gap. |

Keep the original photo beside before and after captures in `docs/reviews/<piece>/`. Link to the original if it already exists. Include the verifier’s own captures, real route and phone results, a specific defect that the test would catch and a control where it must not fire. For a purely documentary PR, verify the cited photo and reproduce a representative browser example on the unchanged runtime. Clearly distinguish this from an area verdict.

For missing views keep the corresponding claim unverified and request the specific angle. For a visual rejection, allow one repair and fresh review. After two failures follow the [parking procedure](../WORKFLOW.md). A passing route does not prove physical placement or complete coverage.

## Integrate one PR at a time

1. Fetch latest main. If it advanced, merge it into the builder branch, resolve source conflicts with the owners and regenerate derived files only in the [assigned slot](#shared-index-queue) following [Close the run](../START_HERE.md#close-the-run). Recheck both sides of joins. Never resolve generated conflicts by discarding another area's source.
2. In the builder worktree at the candidate commit, run the checks below on the integrated revision plus issue-specific tests. Keep failure logs. Compare generated diffs and commit required outputs. A failing baseline gets a separate repair first.
3. Recheck the candidate SHA and base SHA before merge. Repeat affected photo and browser checks after any relevant change. If only evidence changed, record the reviewed revision and prove the runtime diff is empty. Renew approvals when evidence or behaviour changed. Record the verifier's verdict and links in the draft. The builder and coordinator cannot sign off their own work.
4. Update [STATUS](../STATUS.md), [RUN_LOG](../RUN_LOG.md) and the area standard if its grade changed. Mark ready after review. Require all applicable GitHub checks on the final head, including all walk suites. Only Dave’s designated merge coordinator may merge a reviewed, green head. Use `gh pr merge "$pr" --squash --match-head-commit "$sha"` with the PR number and exact checked SHA, targeting `main`. Never force-push. Confirm Pages deployed the intended revision, open the live camera and retest the changed route before marking delivery complete. If the live check fails, reopen the issue and record the regression.

~~~bash
npm run typecheck
npm run build
python3 scripts/check_placement_changes.py --base origin/main
python3 scripts/geometry_check.py --only source
python3 scripts/geometry_check.py --only scene --base origin/main
npm run test:layout
npm run test:afterlight
git diff --check origin/main...HEAD
git status --short
~~~

See the [worked photo and browser example](../reviews/resort-coverage/README.md) for the planning check.

## PR handover template

~~~markdown
- Issue, owner, area, IDs, files, dependencies and exclusions
- Starting main, integrated base, reviewed SHA, final head and any differences
- Expected Base inventory, actual Afterlight result and existing detail protected
- Original photos and matched captures under docs/reviews/<piece>/
- Desktop and touch browser, tier, poses, route both ways, negative control, errors
- Commands, results, failed attempts, CI links and preview URL
- Independent verifier, pass or reject, coverage, finish and placement verdicts
- Estimates, placement flags, discrepancies, requests and next action
- After merge, deployed SHA, live camera URL and result
~~~


End the handover with the [agent completion report](../WORKFLOW.md#agent-completion-report). Preserve the detailed evidence above.
