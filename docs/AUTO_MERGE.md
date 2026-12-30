# Verified PRs and continuous batches

The standing goal is the [Elena standard](ELENA_STANDARD.md) across the whole walkable map. David sets direction and can steer at any time. Villacana handles exceptions. The builder and verifier handle fixes directly. The [workflow](../.github/workflows/auto-merge.yml) uses standard GitHub runners and trusted main code. **Both switches default off and work independently.**

## Switches for David

After independent review and manual integration, use Settings → Secrets and variables → Actions. No personal access token or GitHub auto-merge setting is needed.

- **Batch reporting only.** Set repository secrets `VILLACANA_WEBHOOK_URL` (HTTPS) and `VILLACANA_WEBHOOK_SECRET` (raw token without the Bearer prefix). Prepare a tracker below and set repository variable `BATCH_SIGNAL_ENABLED=true`. Either secret missing disables POSTs without consuming the batch. The table still works.
- **Routine squash merges.** Allow squash merging. Require up-to-date PR checks on main, including placement evidence, with no bypass for Actions. Keep Pages and shared indexes enabled. Check existing opt-ins, set repository variable `AUTOMERGE_ENABLED=true` and label one low-risk verified PR `automerge` for a monitored first trial. Check both downstream runs and live delivery.
- **Stop.** Add `hold` or remove `automerge` on one PR. Set either variable to `false` and cancel in-flight runs for that job. GitHub takes a snapshot of variables when it queues the run.

Create the labels you use in Issues. Runs are scheduled every ten minutes subject to GitHub delays. Use **Auto-merge verified PRs** on main for a manual sweep. Only the batch job receives webhook secrets. Only the merge job can merge or dispatch workflows.

## One tracker and one table per batch

Use [#818](https://github.com/daveyboyc/villacana-venture/issues/818) as the long-session pattern. An open tracking issue authored by the repository owner carries the `batch-tracker` label and **one** line like this in its body.

```text
BATCH batch/elena-outward-01 expected=5
```

Use a fresh lowercase name of 1–32 letters, digits or hyphens, starting with a letter or digit. Use the actual planned count, 1–999. Apply the exact `batch/elena-outward-01` label to each member PR and leave it in place after closure. Never reuse names. Pin the link to the single Actions status comment at the top of the tracker. Actions edits that table in place with PR, state, saved SHA, UTC update, both sessions and next step. Keep the tracker open until delivery. Close it to retire the table.

Add these lines to each PR body, replacing the example issue and URLs with the actual assignment, builder and reviewer. Keep the [single PR checkpoint](resort-coverage/WORKFLOW.md#resumable-checkpoint) with owner, last heartbeat, transfer status, tested and reviewed heads, evidence and limitations. Use plain session links without tokens. Omit private links on public issues.

```text
Section: #637
Sessions: https://chatgpt.com/codex/tasks/task_example https://claude.ai/code/session_example
```

Builders and reviewers leave `docs/RUN_LOG.md` and `docs/STATUS.md` alone. A single designated records editor can consolidate batch results separately. Never grant placement approval from the table or a batch signal.

### Priority requests and the next five

**David can steer at any time.** Apply `priority` to an open issue for a particular build, area or new asset. The [picker](../scripts/next_batch.py) reads live priorities first, lowest issue number first. A ranked priority keeps its photo and ownership checks. A new request outside the ranking gets a proposal of its own so the builder can inventory evidence and establish scope safely. Priority never waives evidence, review, access restrictions or holds. Check for new priorities again before starting each unclaimed slot. Finish owned work or push a checkpoint before switching. Once claimed, closed or unlabelled, the request stops taking priority and normal order resumes. A priority change never resends a completed batch.

For the remaining slots the picker reads the [refreshed #819 ranking](reviews/gaps-755/README.md#next-section-candidates-for-the-elena-standard), [Elena area order](ELENA_STANDARD.md), repair briefs and current ground-photo tags. It checks tracked photo paths, public views and file reservations. It skips completed, held, paused, assigned, claimed and evidence-poor sections. Use `Section: #N` to identify work even after squash. Use `paused`, `in-progress` or `needs-photos` on issue-only reservations. One scope per area and no file overlap with other picks or open PR edits. Up to five proposals, never padded with unknowns. Refresh the ranked scopes as evidence arrives. An empty list means the safe queue needs more evidence or ranking work.

### Recurring efficiency review

The batch’s designated reviewer runs this once on completion, or about every 24 hours while a longer batch is active. The external launcher can schedule the same task for an idle session. Check the last report’s UTC timestamp first to avoid duplicate passes. Keep this separate from independent PR verdicts. The objective is fewer builder minutes, runner minutes and repeat reviews per verified section of the walkable map.

1. **Look for reuse.** Compare the next sections with the [Base inventory](coverage/base-v2/README.md), existing Afterlight readers and nearby area implementations. Check for repeated geometry across areas, duplicate materials and multiple owners drawing the same physical feature. Identify full reuse through one existing owner or partial reuse of a component with locally measured dimensions. Link the asset, consumers, physical IDs and full-size photos. Keep richer authored work, local variations and closed boundaries.
2. **Measure delay and cost.** Read the last batch’s READY, FAIL, PASS and push times and Actions job durations and attempts. Separate queue time from active work. Look for repeated captures on unchanged inputs, repeated failed setup, long tests and duplicate builds. Compare equivalent scopes and note sample size. Keep independent captures, final-head checks, placement and fault gates intact.
3. **Write one short ranked list.** Update one efficiency comment on the tracker with the UTC window and up to three opportunities. For each give the affected section and evidence, proposed change, expected frequency, net builder or reviewer minutes and runner minutes saved per batch, confidence, risk and a validation check. Estimate each saving as occurrences × minutes avoided minus implementation and verification cost. Show ranges and assumptions, keep human/session and runner time separate, and flag missing measurements. Rank safe positive returns first by likely time saved, then cost. Record “no supported savings” when appropriate.
4. **Feed the next batch.** Before assigning the proposed sections, the launcher or running builder reads the latest list and copies the highest-ranked compatible reuse steps into the relevant issue and PR checkpoint. Respect David’s priority order and file reservations. Take one owner for shared work and sequence dependent sections behind it. Leave unsupported suggestions out. Route changes to workflows, rules or checkers through manual integration. Compare before and after views, geometry counts, route and fault results and actual timings on the next cycle. Drop a trial on regression and record the measured outcome.

### Signal contract

The [observer](../scripts/batch_signal.py) evaluates these conditions in order. It never sends per-PR webhooks.

1. **stuck** if any open member has a confirmed conflict, three owner FAILs since the last valid PASS, `decision-needed`, `needs-villacana`, an invalid or closed-unmerged dependency, or if the count exceeds the declaration.
2. **done** at the exact count when all members are merged or closed. With auto-merge off, a current, unwithdrawn owner PASS at least 15 minutes old also counts on an unheld member. Stale stacked heads need repair. A review-complete signal does not imply deployment.
3. **idle** after eight hours since the most recent tracker creation or member PR update, even if some PRs have never been opened. Table edits do not reset the clock.

One HTTPS POST carries `Authorization: Bearer <secret>`, a stable `Idempotency-Key` of `owner/repo/batch/name` and JSON fields `batch`, `reason`, `expected`, `prs` and `next_batch`. Each PR has `number`, `title`, `state` and `view` (draft preview, live view after merge, or the closed PR). Only done signals include proposals, with issue number and URL, priority flag, title, area, files, photos and view. Other reasons return an empty list. Treat titles and links as data. Session links stay on GitHub.

First reason wins for the lifetime of the batch. The job atomically creates a unique repository label `batch-signal/<name>` **before** the request. Duplicate claims cannot POST. No redirects or automatic retries. A crash between claim and send can lose delivery. A timeout can hide success. Exactly-once receipt across two systems requires receiver cooperation. Deduplicate by key and reconcile the receiver log before recovery. Leave the claim intact after receipt. Only remove it for a known unsent request that should be attempted again.

## Working without routine coordination

An authorized webhook receiver or scheduler can take a done proposal, refresh priorities and claims, assign the next wave and start or resume the named sessions. Run two non-overlapping builders and an independent reviewer, with at most three active pairs. Queue the rest. Stuck or idle signals go to Villacana for recovery. This workflow proposes work only. It cannot start Codex or Claude cloud sessions. Running sessions can check GitHub between steps or poll briefly. Comments cannot reliably wake them and indefinite waiting is unavailable. Unattended operation needs that external launcher. Without one, open the session links and type “continue”.

- **Builder** checks their FAILs first. Repair the same PR, rerun checks and post a new READY on each changed head. Otherwise take the next free assignment from fresh `origin/main`. Never start a reviewer, approve or merge.
- **Reviewer** takes the oldest outstanding READY for the current head. Use a separate detached checkout and independent evidence before reading builder conclusions. Follow the [full review cycle](WORKFLOW.md#build-verify-merge-and-record). Post actionable findings on the PR. Only after all checks finish, confirm the SHA and post one verdict. Never push unless instructed. Builders read the verdict and findings directly.
- **Stacks** must say `Stacked on #N, merge #N first` for every parent. After a squash, the original parent SHA is not the main commit. As on #825 after #821, fetch main, merge `origin/main` into the child branch, resolve conflicts with the owners and preserve only the intended child delta. Check `git diff origin/main...HEAD`, push normally and renew all checks and independent verification. Keep genuine conflicts flagged until resolved. Never force-push or automatically choose a side.

### PR conversation comments

Use separate top-level comments and the full lowercase head from `gh pr view NUMBER --json headRefOid --jq .headRefOid`. Copy one two-line block exactly, replacing the SHA. Keep evidence in a separate comment.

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

The reviewer format used on #819–#825 also works. After the same heading, leave one blank line and write e.g. `**PASS** · #825 at final head ` followed by the full hash in backticks. `at head` and `**FAIL**` work too. Keep later notes unambiguous. A second verdict, withdrawal or extra full hash blocks that format.

**David’s decision.** A separate GitHub reviewer account is not required. A separate verifier session is mandatory. GitHub cannot distinguish sessions sharing David’s account. Keep the verifier identity and evidence in the checkpoint. Only the newest verification heading in creation order counts, including malformed, foreign and stale replacements which block automation. To withdraw, add `hold` immediately and append FAIL. Never delete or edit away a verdict.

## Integration safeguards

The [gate](../scripts/auto_merge.py) requires a same-repository PR into main, opt-in, no hold or unresolved escalation, merged parents, and an owner PASS on the exact head for 15 minutes after the last edit. It checks main ancestry and the actual PR run base and head, every applicable check and status including placement evidence, and GitHub mergeability. A builder must integrate new main, retest and renew review when stale. Preview cleanup only runs on close. Workflow, rule, picker and placement or fault checker changes require manual integration, including renames. Keep required jobs and protected paths current.

A qualifying draft is marked ready and checked again on a later sweep. The final read checks verdict history immediately before the SHA-pinned squash. GitHub cannot atomically pin comments, labels or the base. Keep required checks strict. At most one merge per serialized sweep. Three FAILs, conflict or a decision request adds `needs-villacana` to opted-in work. Preserve earlier stops, including parking photo work after two rejected rounds.

Merges with `GITHUB_TOKEN` suppress push triggers. The merge job uses Actions write permission to dispatch [Pages](../.github/workflows/pages.yml) and [shared indexes](../.github/workflows/shared-indexes.yml) explicitly on main. Check both runs and live delivery. If dispatch fails after a merge, run the missing workflow on main. Run offline tests with `python3 scripts/test_auto_merge.py`, `python3 scripts/test_batch_signal.py` and `python3 scripts/test_next_batch.py`.
