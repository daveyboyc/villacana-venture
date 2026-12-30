# Verified PRs and long-running handoff

[Queue #818](https://github.com/daveyboyc/villacana-venture/issues/818) assigns named sessions and issue order. [Merge rules](../AGENTS.md#merging) apply throughout. The [workflow](../.github/workflows/auto-merge.yml) is **off by default**. Builders never start a reviewer, approve or merge. Verifiers never push unless explicitly instructed. Nobody substitutes the shared GitHub login for independent review.

## Passing work between sessions

Start the assigned builders and a separate reviewer once. On start, after each step and on “continue”, read #818 and the open assignments. Keep the existing single [PR checkpoint](resort-coverage/WORKFLOW.md#resumable-checkpoint) current. Post a one-line queue update with session, PR link, full SHA, result link and next action on #818. Use the assigned order and existing claims, including the earlier `[long-run]` titles for that queue. A title never opts a PR in.

- **Builder** checks their open PRs for FAIL first. Compare the remote head with the checkpoint, repair on the same branch, rerun checks and push normally. Post a new READY after every change. Otherwise take the next unclaimed issue in the assigned lane from fresh `origin/main`. Include `Stacked on #N, merge #N first` in the PR body for each dependency. Retarget to main and resolve the stack before integration.
- **Reviewer** finds the oldest unreviewed READY for a current head in their lane. Check the actual head and CI, work independently in a detached checkout, inspect evidence before builder conclusions and follow [the full review cycle](WORKFLOW.md#build-verify-merge-and-record). Post findings and evidence in a separate PR comment. Only after finishing all checking, confirm the SHA again and post one verdict. Link a FAIL and its actionable findings back to the assigned builder on #818. Check the new READY independently.
- **When idle**, do another assigned job or save the checkpoint and stop. While running, Codex and Claude cloud sessions can check GitHub between steps or briefly poll within their remaining runtime. Neither can be relied on to wait indefinitely or wake the other by commenting. The simplest setup is a human reopening the named session with “continue” or pasting the FAIL link. A separate authorized scheduler would be needed for unattended restarts. Actions only reads the queue of opted-in PRs, never starts agents.

### PR conversation comments

Use separate top-level comments. Replace the example SHA with the complete lowercase head from `gh pr view NUMBER --json headRefOid --jq .headRefOid`. Use exactly two lines, no Markdown formatting around the verdict or hash.

```text
## Ready for independent verification
READY 0123456789abcdef0123456789abcdef01234567
```

```text
## Independent verification
PASS 0123456789abcdef0123456789abcdef01234567
```

```text
## Independent verification
FAIL 0123456789abcdef0123456789abcdef01234567
```

The latest verification heading in creation order wins, including foreign, malformed and stale verdicts, which block automation. Only a PASS posted by `daveyboyc` for the exact head counts. The standard Claude Code attribution footer is accepted. With a shared account GitHub cannot prove which session posted it. Keep reviewer identity and evidence in the checkpoint. To withdraw, add `hold` immediately and append FAIL. Never delete or edit away a verdict. A push always requires fresh verification.

## David’s switch

1. Review and land the automation manually under the same checks and independent review. Leave the repository variable unset until ready. Enable **Allow squash merging** in Settings → General. Keep branch protections, Actions and the two main-push workflows enabled.
2. Under Settings → Environments create `villacana-merge`. Restrict deployments to the **branch** `main` only, no tags. Create an expiring fine-grained personal access token for **only** `daveyboyc/villacana-venture` with **Contents** and **Pull requests** read/write and **Variables** read. The holder needs merge rights. Save as environment secret `AUTOMERGE_TOKEN` so PR workflows cannot read it. Never grant bypass. The read-only job token reads CI and PRs. The separate token reads the live switch, adds labels, marks ready and merges. A merge with `GITHUB_TOKEN` suppresses downstream push events. This token allows [Pages](../.github/workflows/pages.yml) and [shared indexes](../.github/workflows/shared-indexes.yml) to run. No built-in GitHub auto-merge setting is needed.
3. Create labels `automerge`, `hold`, `decision-needed` and `needs-villacana`. Audit existing opt-ins. Set **Settings → Secrets and variables → Actions → Variables** repository variable `AUTOMERGE_ENABLED` to exactly `true`. Apply `automerge` only to intended PRs. For a first trial choose one low-risk verified PR and watch Actions, both push workflows and the live checks. Record delivery on the issue.
4. Remove `automerge` or add `hold` to stop one PR. Set the variable to `false` and cancel in-flight runs to stop globally. The API pins the head, but labels, checks, base, switch and comments cannot be locked atomically with the merge. There is a small race even with the final comment read. Keep required checks enforced on GitHub.

## What runs

Every ten minutes subject to GitHub scheduling, or via **Auto-merge verified PRs** on main, one serialized sweep considers same-repository PRs into main, oldest first. It uses only the event’s trusted main revision. A qualifying draft is marked ready and rechecked on a later sweep. At most one clean head is squash-merged per sweep. A fixed commit message prevents skip-CI instructions in PR text.

The [policy](../scripts/auto_merge.py) checks current-head Actions runs, check runs and latest commit statuses. It requires the known jobs by workflow, including placement evidence and path-specific jobs. Only preview removal on an open PR is exempt. Missing checks, ambiguous stacks, incomplete file lists, errors and protected paths (including rename sources) cannot authorize a merge. Hand workflow, rule, placement and fault checker changes to Villacana or David. Keep `required_jobs` and `protected` current when CI or rules change. Run `python3 scripts/test_auto_merge.py` to test offline.

Three owner FAILs since the last valid PASS, a confirmed merge conflict or `decision-needed` on an opted-in PR trigger `needs-villacana` once and block merging. Keep earlier stop rules, including parking photo work after two failed rounds. Routine pending checks and repair rounds stay with the pair. Describe the decision on the PR. Villacana or David resolves the blocker, obtains a fresh PASS and clears escalation labels. With automation off, apply `needs-villacana` manually for stuck work.

Optional repository secrets `VILLACANA_WEBHOOK_URL` (HTTPS) and `VILLACANA_WEBHOOK_AUTH` (entire Authorization value, including scheme) enable one JSON POST with repository, number, SHA and reason when newly labelled. Prefer the same protected environment for sensitive values. Either missing skips delivery. No redirects or automatic retries. The label remains the queue if delivery fails.
