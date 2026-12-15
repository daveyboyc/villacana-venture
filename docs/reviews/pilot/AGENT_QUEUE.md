# Starting the Villacana pilot queue

Use one Codex session per worker. Run `python3 scripts/pilot_queue.py status` to check the live queue. No persistent service or GitHub Actions change is required. GitHub must allow atomic pushes and merge commits. Use Git, Python 3.10+ and an authenticated GitHub CLI with repository access.

## Select the next stretch

Follow the [Elena PRD](ELENA_PRD.md) before claiming. The script checks resources and issue priority only. The coordinator must align the eligible queue with the selected stretch before dispatch. If a race assigns another scope, report the claim and pause construction for reconciliation. Never abandon a claim or start a duplicate. Use one owner and one numbered PR for the stretch.

The queue verifies the numbered branch, ownership, reserved paths, hashes, applicable CI and the first line of C’s decision. It cannot authenticate reviewers, check A/B/V evidence, evaluate a walk or enforce photographic thresholds. The coordinator and C must verify those independently. A read-only #398 checkpoint needs no claim. Keep #398 open through final reconciliation. Unnumbered proposals remain in draft without an authorised queue path.

## Copy into each new session

> Work one coordinator-selected eligible issue from daveyboyc/villacana-venture #381. Read AGENTS.md, docs/reviews/pilot/AGENT_QUEUE.md and both docs/reviews/pilot/ELENA_PRD.md and docs/reviews/pilot/RESORT_PRD.md on the latest pilot/afterlight-villacana. Claim atomically in a fresh worktree. After success, title this chat “#N · Area · Short task” and repeat it in the first update after claiming. If renaming is unavailable, use that heading in updates and the PR. State the main risk and how you’ll check it. Reserve shared files, check photos, map and model, run tests and independent A/B reviews, visual review V for visible changes and final C review, then use the queue to merge only into the pilot when safe. Verify deployment, close and release. Respect holds and never push to main. End with a two-line TL;DR giving status, result, evidence or preview, remaining risk and next step.

## Chat title and handover

1. Wait for a successful reservation. Check the issue number against your branch and the live claim. A candidate shown by `status` can go to another worker. When resuming, check the existing claim first. Never claim a second issue just to create a title.
2. Read the ticket. Use **#N · Area · Short task** for this worker's chat and PR. Put the number first for narrow sidebars. Use the street or pool name, or the shared system for work across areas. Avoid generic project names and unexplained package codes. Keep the title stable. Only rename your own worker chat when the host offers a title tool. If unavailable, use the exact heading in your claim update, PR and final reply. A Git branch or PR title cannot change the chat sidebar.
3. In the first update after claiming, give the heading, one sentence describing the intended change, and the main risk with the check that will address it. Include branch and base in the issue record. If waiting, name the dependency, what can proceed and what must wait. Update the same handover when the state changes.
4. Link the issue, PR and evidence in the final reply. For visible work include the camera link. Distinguish a draft preview from a verified deployment. Keep logs in the evidence report. End every completion, hold or blocked handover with **TL;DR** and at most two brief lines. Give the status and result first, then the most important unresolved risk and next action. Say when no action is needed. A merged PR alone does not establish that a change is live.

Examples of distinct titles

- `#385 · Pintor Dalí · Connect Cervantes and Eva`
- `#424 · Middle pool · Restore south gate gardens`
- `#405 · Ground renderer · Prevent missing paths`
- `#411 · Walkthrough tests · Check area seams`

Example of a blocked handover

> **#385 · Pintor Dalí · Connect Cervantes and Eva**
>
> **TL;DR**
>
> Waiting for #405 and #424 before integration. Survey work can continue.
>
> The approaches may meet at different heights. Recheck both crossings on the combined build.

## One-time setup

Use the same version of the tool across all workers. Publish it to the pilot through one reviewed setup PR before dispatch. Authorise the reserved ledger branch `pilot/coordination` and numbered `pilot/issue-N` branches. Keep other work off those refs. The ledger has no files. Its commit messages hold the issue markers, reserved resources and waiting order. Never check it out as a base.

The coordinator runs `python3 scripts/pilot_queue.py init --manual 382=pilot/B0-baseline --manual 383=pilot/W1-383-planter` once to seed existing work. Open manual tickets hold their scopes until GitHub shows the issue as closed. Repeating init leaves the ledger unchanged. Refresh the pilot and repeat final review if a manual merge changes the base.

This is a cooperative protocol. GitHub permissions, required checks and protected branches are unchanged. Writers that bypass this tool can still interfere. Keep all pilot merges in this queue. There is no automatic job creation or background monitoring. A running worker handles its own job.

## Claim

Use a clean clone at the latest `origin/pilot/afterlight-villacana`. Each worker needs a separate worktree path. Run from the checkout root.

```sh
git fetch origin pilot/afterlight-villacana
git switch pilot/afterlight-villacana
git merge --ff-only origin/pilot/afterlight-villacana
python3 scripts/pilot_queue.py status
python3 scripts/pilot_queue.py claim --path ../my-worker
cd ../my-worker
```

Status is advisory. Only a successful atomic push grants the claim. Claims use the open, unassigned, unblocked issues in the tracker, their GitHub priority and the resource table in the script. The tool skips unknown IDs until they have a reviewed scope. It skips existing numbered branches. If another worker wins, it retries with fresh state. The empty marker commit is intentional. Never rewrite history or force-push.

Confirm ownership in the ledger. Mark the ticket in progress with the branch and starting SHA. Check for earlier work under nonstandard branch names. Do not create a duplicate PR. Before touching shared code, reserve its exact repository-relative filename. Area directories under src/pilot/areas and public/pilot/areas use the case-sensitive area ID instead. Include all additional resources in one call from the clean claimed branch. The initial claim also accepts repeated resource flags.

```sh
python3 scripts/pilot_queue.py reserve --resource src/pilot/scene/world.ts --resource src/pilot/area.ts
```

Use the actual files needed. If busy, do not edit them. Work on an independent part or wait. Report persistent contention. Hold no unnecessary resources. If two builders would wait on each other, move the common change to one integration owner.

## Review and merge

1. Follow the PRD for sources, scope, tests and reviewers A and B. Never commit originals. Run the build and placement gate, restore generated files and test adjoining routes. Push the numbered branch and open a playable draft targeting only `pilot/afterlight-villacana`. Keep the marker in history.
2. Merge the latest pilot into the issue branch when needed. Resolve conflicts, retest, push and mark the PR ready. Wait for the applicable CI checks. For visible changes, require an independent V pass on the combined candidate under the Elena PRD. C must hold if the visual scorecard is missing, stale or failing. Give independent reviewer C the scorecard or reason it does not apply, base SHA, head SHA, tree, PR, evidence and test logs. C must record their decision outside the repo. For a pass the exact first line is `SAFE FOR PILOT PR_NUMBER BASE_SHA HEAD_SHA TREE_SHA` with the numeric PR and full hashes substituted. Include the reviewer and evidence below. A hold goes back to the builder. Never author your own approval.
3. Run the following with the reviewed fields and report. This is an actual merge request. The hashes must come from the review. The file is an attestation, not proof of identity.

```sh
python3 scripts/pilot_queue.py land --pr "$PR" --reviewed-base "$BASE_SHA" --reviewed-head "$HEAD_SHA" --review "$REPORT"
```

The worker waits in FIFO order, rechecks the open issue, PR and applicable CI, and requests a merge commit pinned to the reviewed head. The GitHub merge API does not atomically pin the base. Serial execution protects cooperating workers. An advanced base requires an updated branch and a fresh review. An unexpected result tree requires inspection. Do not blindly retry a failed network request. Check the actual PR first.

4. After landing, verify PR #377 serves the intended build. Record the merge SHA, preview and evidence. Close the completed issue, then run `python3 scripts/pilot_queue.py finish` in the original worktree. The tool requires a closed issue and merged history. The topic branch may be retained for audit. Do not delete the ledger.

## Recovery

A stopped worker keeps its claim. This avoids duplicate construction. Resume its worktree. If a push succeeded but checkout failed, fetch the numbered remote branch and restore the worktree from that branch. Check that its history includes the marker from status. If a worker dies during landing, verify it has stopped, inspect the PR and run `python3 scripts/pilot_queue.py leave` from the owning branch. This clears only its waiting slot. If the topic was deleted after merging, recreate a local branch with the original name at its reviewed PR head and run finish after deployment and closure. Do not discard unmerged work. A paused task can be transferred with its existing worktree and branch.

For local checks run `python3 scripts/pilot_queue_test.py`. Tests use disposable Git remotes and simulated GitHub responses. Deliberately rejected competing pushes are expected.
