# Base coverage comes first

Decision of 29 December 2026 · [tracker #549](https://github.com/daveyboyc/villacana-venture/issues/549). This supersedes the audit-first dispatch and the single Main Pool dependency for inheritance work. The audits remain evidence. No parked release is approved by this decision.

## Wave 1 assignments

| Issue and review | Builder scope | Independent challenge |
|---|---|---|
| [#730](https://github.com/daveyboyc/villacana-venture/issues/730) · [#737](https://github.com/daveyboyc/villacana-venture/pull/737) | A · component registry, ownership rules and this policy | Reject a duplicate, a partial replacement and a stale claim. Keep richer work and confidence. |
| [#731](https://github.com/daveyboyc/villacana-venture/issues/731) · [#735](https://github.com/daveyboyc/villacana-venture/pull/735) | B · extract shared geometry and supports from Base | Compare the original and shared layout, details and footprints. Change one fixture input and observe both consumers. |
| [#732](https://github.com/daveyboyc/villacana-venture/issues/732) · [#736](https://github.com/daveyboyc/villacana-venture/pull/736) | C · compare actual rendered components to their source | Reproduce a missing part, duplicate, moved support and passing control. Fail closed on an empty capture. |
| [#733](https://github.com/daveyboyc/villacana-venture/issues/733) · [#734](https://github.com/daveyboyc/villacana-venture/pull/734) | D · first inherited family, all four Juan Gris pergolas and support context | Verify the complete set, seams, visibility, ownership, rollback and unchanged access in the browser. |

Start in parallel with one builder worktree and one fresh detached verifier worktree per issue. Integrate serially A, B, C, D. Check shared inputs after each merge. D can prepare baseline views immediately and must consume the reviewed interfaces. Keep #650 and #651 open for the remaining lane. Continue #569 separately when its Main Pool evidence permits. #694 and #696 contain prior work. Inspect and reconcile those branches with their owners before editing their shared files. Preserve open PRs and parked verdicts.

## How to transfer an area

1. Start with the Base inventory, Layout and Details including procedural and rear geometry. List the parts, physical supports, datum, materials, access and uncertainty per component. Recheck stale records at current main. A missing reader is an outstanding gap.
2. Register source components before emission. Inherit by default. Render each part once in the loaded scene, with one owner for any collision. Preserve an authored replacement only for its explicit, verified scope. Split the source into smaller components where only part is replaced. Never suppress an entire block to keep a better door.
3. Reuse source geometry, placements, estimates and restrictions. Adapt renderer materials and local vertical datum. Check actual surfaces under posts, steps and paths, including the highest crossing surface. Keep estimates labelled. Existing Base geometry can be inherited with existing evidence. Missing photographs block unsupported relocation, new travel and finish approval. They need not block displaying that geometry.
4. Compare the browser scenes against each other and full originals. Include both lights, six Elena controls, close and reverse views, desktop and touch, protected boundaries and real out-and-back routes. Follow the protected review when triggered. Treat missing supports, duplicated meshes, lost richer details, access changes, invisible geometry and unacceptable resource costs as failures. Keep a switch or narrowly reversible change per family.
5. Track visual equivalence, public reachability and Elena finish separately. A passing test covers only its listed IDs, variants and revision. Preserve failed and unknown rows. New Base inventory entries need inherited coverage or explicit verified replacements before sign-off. Recheck affected rows after every source change. Keep physical mobile validation and continuity gates for final certification.

After Wave 1, assign separate owners for buildings and openings, ground and levels, walls and gates, pools and leisure, vegetation, and street fittings. Use the same contract across the four regions. Prioritise the largest absent areas and disconnected established routes before cosmetic polish. Do not certify a district from a single family.

## Recovery and handoff

The starting main is `77d20fee64b0081b4ccc8ae4abddb1afdac53128`. The following remote draft tips were pinned locally at dispatch. These are recovery references, not instructions to reset anyone's branch.

- [#694](https://github.com/daveyboyc/villacana-venture/commit/78969e4577e41aed21bf3bf734377a6266985569) · `78969e4577e41aed21bf3bf734377a6266985569`
- [#696](https://github.com/daveyboyc/villacana-venture/commit/fe333d39ce59a61c1238b1868ee64d19a62f7219) · `fe333d39ce59a61c1238b1868ee64d19a62f7219`
- [#713](https://github.com/daveyboyc/villacana-venture/commit/cb2df4b7d13c303c1c28ac979c6533bc5f4759cd) · `cb2df4b7d13c303c1c28ac979c6533bc5f4759cd`
- [#715](https://github.com/daveyboyc/villacana-venture/commit/8e13a3c1f1eead4fcdbe21c2d6e0e0a2fa121d6d) · `8e13a3c1f1eead4fcdbe21c2d6e0e0a2fa121d6d`
- [#725](https://github.com/daveyboyc/villacana-venture/commit/bfd7b783ae68b6b33a46d4a64f8db8c1432562d8) · `bfd7b783ae68b6b33a46d4a64f8db8c1432562d8`
- [#728](https://github.com/daveyboyc/villacana-venture/commit/b62ffccfd3546361e61d920e4233c4b26ccb3ca5) · `b62ffccfd3546361e61d920e4233c4b26ccb3ca5`
- [#729](https://github.com/daveyboyc/villacana-venture/commit/bd619b6515de19c5efb49f7dc49e5200a430c771) · `bd619b6515de19c5efb49f7dc49e5200a430c771`

- Check worktree status, remote heads, claims, saved notes and the live PR checkpoint before editing. Leave other agents' working copies and untracked files alone. Make a new worktree from the checked commit.
- Commit scoped changes and evidence at every working milestone. Push without force, confirm the remote SHA, and update the same PR body before a dependency wait, agent handoff or interruption. Include base, head, tested and independently reviewed revisions, commands, failures and next action. A local branch or chat alone cannot recover unpushed work on another machine.
- On restart, fetch the PR head and latest main, compare them with the checkpoint and inspect any local changes first. Recover an older snapshot in a new branch with `git worktree add -b recovery/issue-N ../recover-N <saved-commit>`. Compare with `git range-diff` or `git diff` before integrating missing changes. Never reset a shared checkout or discard another owner's work.
- Resolve source conflicts first and refresh other evidence from the combined data. Exclude the [three bot-owned indexes](../WORKFLOW.md#shared-indexes). Require the independent verdict and green final head before squash. Retain the reviewed head and merge SHA in the checkpoint. Verify the production revision and public replay. If a regression appears, disable the affected family where supported, reopen its issue and submit a reviewed revert of its merge commit. Keep other families, source data and evidence intact.
