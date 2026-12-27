# Combined coverage report · #554

[Example report](summary.md) · [Photo and browser checks](../../reviews/coverage-554/README.md) · [Coverage rules](../../resort-coverage/PRD.md) · [Area workflow](../../resort-coverage/WORKFLOW.md)

## Run an audit

Use a clean checkout with `origin/main` fetched, project dependencies, Python 3 and Playwright Chromium installed. For system Chromium set `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium`. Run from the repository root. The first command starts a temporary local Vite server on port 4554, captures [Base](../base/README.md) Layout and Details in Chromium, and joins the checked [travel report](../walk/README.md) and [matched views](../views/README.md). Leave that port free. Use the second command for [seaward lanes](https://github.com/daveyboyc/villacana-venture/issues/555) or replace the ID with any entry from [areas.json](../../../data/areas.json).

~~~sh
npm run audit:coverage
npm run audit:coverage -- --base layout-checks.local/coverage/base.json --area seaward-lanes
node --test tests/coverage/*.cjs
~~~

For an independent area run with its own fresh browser capture, use `npm run audit:coverage -- --area eva`. For a previously verified full A export, use `--base /path/to/base.json`. Supply the full file even for an area audit. The small A summary lacks the instance ledger. The exporter revision must match this checkout and its current origin/main, or the exact pinned A revision and base in [summary.json](../base/summary.json).

Generated files stay in `layout-checks.local/coverage/`. The first command writes `base.json`, `global.json` and `global.md`. The second reads that Base capture and writes `seaward-lanes.json` and `seaward-lanes.md`. No command rewrites evidence, scene data, authored decisions or public indexes. For independently measured routes and photos repeat the linked B and C procedures, including desktop and touch. D reuses their observations.

## Read the result

The run exits unsuccessfully on invalid inputs. An exit code of zero means the observations can be reconciled. Check each summary's `complete` flag and missing IDs before making claims about coverage.

- The initial 0/892 means no physical matches approved yet. Each distinct A feature remains in scope until reviewed. Overlapping candidates appear once globally and in each affected area. The thirteen areas share a `whole-resort` reconciliation queue. Review unnamed geometry, authored children and individual instances before deciding what each feature covers. Never sum their counts. The report indexes component counts by mode. Use that ID in A for individual instance keys, levels and bounds.
- `summaries` includes `missingParity`, exclusions with reasons, `missingDirections`, `missingDestinations`, `unknownAccess`, `untested`, `restrictedFailures`, `unplaced`, shared IDs and findings grouped by type. `records` carries source links, provisional confidence, neighbours and camera observations. `problems` identifies invalid evidence and open findings. Follow the ID to `walk.edges` for original samples, failures and return attempts. Keep `gaps`, `profiles` and visual findings in area reviews even where their ownership is uncertain.
- Five known public crossings require ten directions. Eva passes physically with a recorded defect in each direction. Both still fail the uninterrupted-travel test. Unknown access stays visible outside public fractions. A missing reverse attempt counts as untested. A zero denominator is unassessed. Finish and access have independent verdicts. Preserve existing richer Afterlight-only objects in the area evidence alongside their controls. A camera match alone cannot award Elena finish.
- The review fingerprint covers current runtime dependencies and the committed B and C observations. Changed evidence invalidates earlier decisions. B and C files must match the candidate's Git versions, and C rechecks capture hashes. To refresh stale inputs, regenerate and review the source reports before running D again.

## Base inventory checks

[The two recognised captures](inventories.json) differ in when the [plant loader](../../../src/sprites.ts) replaces two crossed-card meshes with six 3D banana parts. The first builder run failed the original count check with 16,808 components. The second produced 16,804, matching A. Comparing component IDs located the substitutions near the Dalí patios and the second banana planting. These are alternative observations of the same two placements. Keep the exact IDs and mode totals for the state observed.

The manifest keys are SHA-256 of JSON.stringify on the complete A object after removing only `timestamp`, `revision` and `base`. The header and dependency digest are checked separately. Any other substitution, including one preserving the counts, fails validation. Investigate differences against an earlier A export before updating the manifest in a reviewed dependency refresh. Never whitelist an unexplained count change.

## Area decisions

Keep the signed findings in `docs/coverage/areas/<area>/decisions.json` as a version 1 object with a `decisions` array. Omit the file during evidence gathering. Write each decision once under the primary owner. Use the namespaced record ID from D. Every entry needs the following fields.

| Fields | Meaning |
|---|---|
| `id`, `author`, `reviewer`, `reviewedSha`, `fingerprint` | Unique record, distinct builder and verifier identities, full review commit in this branch's history and current report fingerprint |
| `reason`, `evidence`, `issue`, `pr` | Reason, nonempty list of repository evidence paths, positive GitHub issue and PR numbers. Include uncertainty, open questions, live camera and last verified revision in the cited review. |
| Feature `confidence`, `result` | Copy confidence exactly. Results are `unknown`, `missing`, `wrong`, `duplicate`, `equivalent`, `richer` or `reviewed non-physical`. Only retired or non-standing records without observed components qualify for exclusion. |
| Matched feature `afterlight`, `finish` | List actual implementation references such as `src/pilot/areas/X3/architecture.ts#buildThujaPlanter`. Document split or joined parts in evidence. Reserve `elena` for independent finish approval. |
| Public destination `access`, `routes` | Use `public` with an ordered, connected list of public edge IDs, passed both ways, ending within its bounds. Restricted destinations remain restricted. |
| Boundary `access` | Use `restricted` only for an established restricted edge with a demonstrated stop and a blocked or unavailable reverse. |

Reviewers still need to inspect the cited evidence and physical relation between parts. The checks validate paths and identifiers, and cannot establish that a reference proves the physical claim. Keep disputed classifications and unobserved routes open for the next evidence pass.
