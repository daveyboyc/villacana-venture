# Local pre-submit pilot

For trusted revisions only. Use a POSIX host with `ps`, the usual project dependencies, Python/Pillow, Chromium and Git supporting merge-tree. Start in a clean candidate checkout. Fetch main first. Use an unused path for the clean detached comparison checkout and install its matching dependencies too.

```sh
git fetch origin main
git worktree add --detach ../local-control origin/main
(cd ../local-control && npm ci)
node scripts/presubmit/run.mjs --control ../local-control --fixture scripts/presubmit/elena.json elena tunnels joins
```

Run the script by absolute path from an older checkout to replay it. Supply its historical main with `--base <sha>` and check out that SHA in the control. Select walks by the names in scripts/check_afterlight_walks.cjs. Omitting names runs all walks. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE if needed. Set PRESUBMIT_PORT to an unused local port (default 4760). Run one invocation per checkout.

- `--only branch` needs no fixture/control. Git predicts conflicts without changing HEAD. The **branch** build runs in a temporary detached worktree with linked dependencies. Its prebuild refreshes the evidence graph for placement. The full fault comparison uses both commit archives. Walks and boundary probes run against the branch. A branch behind main may show unrelated differences. No combined scene is built or certified.
- `--only ground` runs the fixture on both clean checkouts. The default runs both groups. For a focused replay, select `--only placement` (build plus placement), `--only faults` (full comparison) or `--only routes` (walks plus boundary). Every mode includes conflict prediction. Inspect the printed layout-checks.local directory for IDs, seconds, exit codes, logs, raw samples and comparison. A nonzero exit preserves findings or execution errors for inspection. No review verdict, automatic approval or change to CI.

## Results and limits

**A green focused run cannot clear access.** The fixture only covers the named surfaces, sampled positions and routes. It can miss a closure between stops, an unintended opening elsewhere or a change outside the selected backing states. The diagnostic does not decide whether an access change is intentional. Review access separately and retain the existing placement, fault, route and independent checks.

Both `run.mjs` and `ground.cjs` use these exit codes. To repeat a comparison without launching Chromium, run `node scripts/presubmit/ground.cjs compare <output-directory>` with the saved `main.json` and `head.json`. A standalone capture (`ground.cjs <url> <fixture> <output.json>`) only collects data.

| Code | Meaning |
| --- | --- |
| 0 | The requested stages completed without findings. A successful capture still needs comparison. |
| 1 | A check reported a finding, including a predicted conflict or a ground finding below. |
| 2 | A tool error made the run incomplete. Examples include invalid arguments or pins, missing inputs or browser, launch or server failure, signals and timeouts. Errors take precedence over findings in either order. |

The wrapper keeps each child’s raw `code`, normalized `result`, command and elapsed time in `run.json` along with any execution error. Inspect individual logs even after exit 2. Existing checks generally use 1 for findings. The wrapper treats other nonzero codes as errors and recognizes common startup, dependency and timeout errors in logs from checks that also return 1 for those failures. Legacy checks can still report an indistinguishable 1 for an internal failure. Read the log before interpreting a finding.

Ground comparison pairs each occurrence in fixture order by kind, rounded x and z, and active backing state. Keep the fixture and its ordering identical. An extra occurrence on either side is unmatched. See `changes.json` for counts and individual changes.

- **Findings** include opening or closing a sample, unmatched samples, larger absolute public height errors, lost support, a blocked candidate route, unstable remounts on either side, or more candidate skirt hits.
- **Informational results** include unchanged or improved absolute errors, existing holes, new support, height changes on still-restricted margins, and equal or fewer skirt hits. A mesh, face, grade or signed error can change without increasing the absolute error. Inspect raw samples for those details. Unchanged scans are counted but omitted from the detailed changes.

Each command, including Git setup and cleanup, has a 60-minute timeout. Ground captures and the boundary probe have a tighter 15-minute limit including Vite startup where applicable, browser launch, navigation, sampling and shutdown. Existing multi-walk and fault commands run under the stage limit. Set `PRESUBMIT_STAGE_TIMEOUT_MS` and `PRESUBMIT_BROWSER_TIMEOUT_MS` to positive integer milliseconds to adjust these limits. The shorter limit wins for probes. The limits apply separately to each stage, so a run can continue with other checks after a timeout. Cleanup allows a short grace period for shutdown, then terminates remaining process groups, including detached browser groups identified with `ps`.

## Ground fixtures

- The two fixtures cover local portions of Elena 25 and Gregorio in the Elena region. Adapt mesh names and world-space x,z coordinates in metres to the changed footprint. Give public out-and-back routes, stops, short joins crossing changed faces and grade breaks, and patch centres. Each join has displaced half-step probes. Each patch spans 50 mm at 2.5 mm spacing. The optional sight line gives an approach, target and edge mesh to probe for exposed skirts.
- Like the boundary check, the CPU probe builds the performance world via measureWorld. Player walks use collision and settled feet, with one initial teleport per route. Static scans use designed grade for public points, record restricted margins without walking there, and toggle groundPatch from real public positions. They do not establish reachability. Leave/remount repeats walks and stops. For walks, `mm` is visible height minus settled feet in millimetres. Its two components are `surfaceMinusTargetMm` (visible geometry minus world.groundY) and `targetMinusFeetMm` (settling). Static probes have null feet and measure against the selected grade alone. Use `actual` for unrounded XZ, `onBase` for grade selection and `backingVisible` for the patch. A shared mesh and face can span different walking grades. A large jump in target with a nearly identical ray warrants ownership investigation. This probe cannot identify the correct owner. Compare absolute errors at matched points in the same state. Even tiny increases are reported without a new tolerance.
- Check surface selection and inspect the joins from visitor viewpoints. Rays start 0.5 m above local grade, use visible geometry and materials and cannot test shader displacement, colour, an entire resort or unseen features. Sight rays test selected surfaces only. The Elena hall's appearance still requires independent human review.

In `luz.json` the final route and two short cross-seam joins probe narrow transitions from [the later review](https://github.com/daveyboyc/villacana-venture/pull/838#issuecomment-8257126305). The tiny joins span ±0.065 mm around nominated breaks. They are static holdouts. No finite grid guarantees detection between samples. Run the classification tests with `node --test scripts/presubmit/test.cjs`.

To verify the five historical regressions and nearby control from the saved 450fd286 vs 47128694 ground run, set `LUZ_REPLAY` to its output directory when running the classification tests.
