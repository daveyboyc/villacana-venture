# Starting the Villacana pilot queue

Use one Codex session per worker. Run `python3 scripts/pilot_queue.py status` to check the live queue. No persistent service or GitHub Actions change is required. GitHub must allow atomic pushes and merge commits. Use Git, Python 3.10+ and an authenticated GitHub CLI with repository access.

## Copy into each new session

> Work on one eligible sub-issue of Villacana #381. Read docs/reviews/pilot/AGENT_QUEUE.md, the PRD and AGENTS.md from the latest pilot branch. Use the queue tool to claim one task in a fresh worktree and reserve shared paths before editing. Read the full ticket, related PRs and neighbouring evidence. Follow the independent A/B/C reviews, tests, queued pilot merge, deployment verification, issue closure and release. Never push to main or bypass a hold. Report the issue, PR, evidence and live camera link.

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
2. Merge the latest pilot into the issue branch when needed. Resolve conflicts, retest, push and mark the PR ready. Wait for the applicable CI checks. Give independent reviewer C the base SHA, head SHA, tree, PR, evidence and test logs. C must record their decision outside the repo. For a pass the exact first line is `SAFE FOR PILOT PR_NUMBER BASE_SHA HEAD_SHA TREE_SHA` with the numeric PR and full hashes substituted. Include the reviewer and evidence below. A hold goes back to the builder. Never author your own approval.
3. Run the following with the reviewed fields and report. This is an actual merge request. The hashes must come from the review. The file is an attestation, not proof of identity.

```sh
python3 scripts/pilot_queue.py land --pr "$PR" --reviewed-base "$BASE_SHA" --reviewed-head "$HEAD_SHA" --review "$REPORT"
```

The worker waits in FIFO order, rechecks the open issue, PR and applicable CI, and requests a merge commit pinned to the reviewed head. The GitHub merge API does not atomically pin the base. Serial execution protects cooperating workers. An advanced base requires an updated branch and a fresh review. An unexpected result tree requires inspection. Do not blindly retry a failed network request. Check the actual PR first.

4. After landing, verify PR #377 serves the intended build. Record the merge SHA, preview and evidence. Close the completed issue, then run `python3 scripts/pilot_queue.py finish` in the original worktree. The tool requires a closed issue and merged history. The topic branch may be retained for audit. Do not delete the ledger.

## Recovery

A stopped worker keeps its claim. This avoids duplicate construction. Resume its worktree. If a push succeeded but checkout failed, fetch the numbered remote branch and restore the worktree from that branch. Check that its history includes the marker from status. If a worker dies during landing, verify it has stopped, inspect the PR and run `python3 scripts/pilot_queue.py leave` from the owning branch. This clears only its waiting slot. If the topic was deleted after merging, recreate a local branch with the original name at its reviewed PR head and run finish after deployment and closure. Do not discard unmerged work. A paused task can be transferred with its existing worktree and branch.

For local checks run `python3 scripts/pilot_queue_test.py`. Tests use disposable Git remotes and simulated GitHub responses. Deliberately rejected competing pushes are expected.
