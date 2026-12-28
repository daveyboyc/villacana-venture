# Villacana Afterlight · project dashboard

[Play Afterlight](https://daveyboyc.github.io/villacana-venture/afterlight) · [Access map](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=access#seaward-lanes) · [Finish map](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=finish#elena) · [Start a new session](START_HERE.md#paste-into-a-fresh-codex-session)

**Where we left off · 28 December 2026, 22:07 UTC.** The North Pool ladder rails and the planting work are live. All nine uploaded notes were accounted for. The closed Dalí gate now stops the player in both directions on the reviewed build. Check the delivery record below for the public revision. Check ownership of the Silvia crossing at Patricia next. The Main Pool work needs two photos. The larger goal is one connected resort in Afterlight, using Base geometry and keeping the richer Afterlight details. That integration is still in progress.

**Check live changes** · [Open claims and drafts][claims] · [Open photo notes][notes] · [Upload inbox][inbox] · [Latest deployments][deploy] · [Resort tracker #549][tracker]

## What you can try

| Delivered | Evidence and limits |
| --- | --- |
| North Pool ladders · [east](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H8&pose=-171.76,16.25,218,-45&t=midday&q=performance&v=15bfe3d) and [south](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H8&pose=-177.87,23.68,0,-54&t=midday&q=balanced&v=15bfe3d) | [#707](https://github.com/daveyboyc/villacana-venture/pull/707) · [15bfe3d](https://github.com/daveyboyc/villacana-venture/commit/15bfe3d) · [rail comparisons](reviews/north-706/README.md). Smoother bends on both ladders. Independent reviewers scored all 82 protected views and 38 additional views at least 8/10 across midday and golden light, Performance and Balanced. Triangle and draw counts were unchanged in every matched view. Handset frame rates remain unmeasured. |
| [Middle Pool](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-138.3,89.4,171,-32), [Eva](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2D&pose=-85.362,65.711,106,-40) and [Teodoro](https://daveyboyc.github.io/villacana-venture/afterlight?cam=E2D&pose=-82.535,105.144,192.18,-39) | Released in [5cd65927](https://github.com/daveyboyc/villacana-venture/commit/5cd65927) · [#709](https://github.com/daveyboyc/villacana-venture/pull/709) · [before and after](reviews/planting-708/README.md). All 11 public camera positions checked. |
| [Elena south edging](https://daveyboyc.github.io/villacana-venture/afterlight?pose=-149.472,65.071,120.18,-19.44) and resort planting | [#704](https://github.com/daveyboyc/villacana-venture/pull/704) · [close views](reviews/planting-703/README.md). Joined the edging and corrected soil, leaves and trunks through walls. Some side texture repetition and chunky flowers remain at Middle Pool. |
| [Coverage map in the game](reviews/coverage-571/README.md) | In **Camera & light**, enable **Show area status and map links**. Access and Finish are separate. The map shows the last audit. It does not update after each repair. |

## Dalí sea gate · #675

[Inside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-122.60561,232.18811,-115.89365,-12&autostart=1) · [Outside](https://daveyboyc.github.io/villacana-venture/afterlight?cam=P2&pose=-125.39439,233.54189,64.10635,-12&autostart=1) · [Independent comparison](reviews/gate-675/README.md) · [Delivery record](https://github.com/daveyboyc/villacana-venture/issues/675)

Hold forward until the leaf stops you, then back away. Both approaches remain available. Keep the gate closed until access is confirmed. Production replay was pending when [#717](https://github.com/daveyboyc/villacana-venture/pull/717) was prepared. Check the issue for the deployed revision.

## Photo notes

**Elena update · 28 December 2026, 23:16 UTC.** [Twelve uploads](https://github.com/daveyboyc/villacana-venture/tree/2a6394db/feedback/play-notes) include three later notes. See [#724](https://github.com/daveyboyc/villacana-venture/pull/724) for the planter end by the north steps (#721), [#726](https://github.com/daveyboyc/villacana-venture/pull/726) for the missing southern passage (#722) and [#723](https://github.com/daveyboyc/villacana-venture/issues/723) for the MP1 paving overlap. Keep #713 and the North Pool fronts in #715 parked pending evidence. Check the current claims before touching the Silvia crossing (#719) or Alberto (#720).

At the previous checkpoint, nine folders on [play-notes at 1263fd80](https://github.com/daveyboyc/villacana-venture/tree/1263fd80/feedback/play-notes) had JSON and both pictures. All nine were in the [note ledger](STATUS.md#notes). The intake queue was empty then. The three recovered notes [#697](https://github.com/daveyboyc/villacana-venture/issues/697), [#698](https://github.com/daveyboyc/villacana-venture/issues/698) and [#699](https://github.com/daveyboyc/villacana-venture/issues/699) closed after [#700](https://github.com/daveyboyc/villacana-venture/pull/700). The remaining edging offset shipped in #704.

The [intake job](https://github.com/daveyboyc/villacana-venture/actions/workflows/photo-notes.yml) is scheduled every 15 minutes and can run late. It files issues for complete uploads. A person still starts Codex to investigate and fix them. Only the originating browser can report a note still waiting to upload. Check the inbox even if the issue list is empty.

## Reserved work at the checkpoint

[Refresh the claim list][claims] before assigning anything. These are branch reservations. A draft alone cannot tell you whether an agent is running. Read its latest checkpoint, comments and head before resuming. Leave other sessions’ branches and worktrees intact.

| PR and branch | Scope | Resume or hold |
| --- | --- | --- |
| [#694](https://github.com/daveyboyc/villacana-venture/pull/694) · `codex/main-deck` | Main and toddler pools · #569 | **Parked** after two rejected reviews. The paving join shows grass and P2M is disconnected. Obtain the two views below before retrying. |
| [#713](https://github.com/daveyboyc/villacana-venture/pull/713) · `coverage/issue-615` | Middle Pool stone circuit · #615 | Reserved for the MP1 patios and walking limits. Check the handoff before touching neighbouring beds or ramps. |
| [#718](https://github.com/daveyboyc/villacana-venture/pull/718) · `claude/west-door-overlap-1798495338` | West door shutters and white wall specks | Coordinate W2 and shared surfaces with this owner. |
| [#715](https://github.com/daveyboyc/villacana-venture/pull/715) · `claude/north-pool-east-southwest-1798492935` | North Pool east house fronts and south-west walled patio · #451 | Reserved for NP2. Coordinate shared architecture, foliage and world changes with this owner. |
| [#696](https://github.com/daveyboyc/villacana-venture/pull/696) · `codex/review-modes` | Clay and Material views, shared builders and proposed workflow | Check for new instructions on main after integration. Draft instructions do not govern other sessions. |

**Photos that would unblock Main Pool.** From the bottom of Enrique’s steps, include the last tread, parapets, mat, ring, nearest ladder, coping and lawn kerb. Take the reverse view beside the ladder with the ring and kerb corner visible. Include a tile or mat width for scale. See the [parked checkpoint](https://github.com/daveyboyc/villacana-venture/pull/694) and [photo requests](../data/photo_requests.json).

## Alberto evidence · 28 December 2026, 23:42 UTC

[#652](https://github.com/daveyboyc/villacana-venture/issues/652) remains open. [#720 and its two field requests](reviews/alberto-652/README.md) document the blocked turn. Keep the north connection on hold pending the reverse and both continuous margins. The two routes along Cervantes still work. Check the separate #133 and #156 surveys before changing access.

## What to do next

1. Resume any unfinished claim owned by this coordinator. Check new uploads and [notes][notes] against their saved cameras and route them to the area owner.
2. Recheck the [repair order](coverage/whole-resort/repairs.md). The 13-area audit and [gap register #568](coverage/whole-resort/README.md) are published. #569 is parked. [Picasso #710](reviews/picasso-661/README.md) and [white paint #714](reviews/white-paint-714/README.md) merged. See [#661](https://github.com/daveyboyc/villacana-venture/issues/661) for the Picasso delivery record. Keep #675 closed to travel pending evidence of permission, operation from both sides, the latch, sill and promenade reverse.
3. Check [#644 · Silvia across Patricia](https://github.com/daveyboyc/villacana-venture/issues/644) against the current evidence and owners. Respect dependencies. The shared transfer work in [#572](https://github.com/daveyboyc/villacana-venture/issues/572) waits on #569. Keep garden polish separate from access repairs.

**What patrol passes mean.** [The pre-Picasso gate patrol](https://github.com/daveyboyc/villacana-venture/actions/runs/52391244997) covered ten directional crossings, two closed-gate returns and 116,369 grid points without the gate shortcut. P2E is excluded behind the private Guillermo gate. The [register](coverage/whole-resort/README.md) still records continuity defects in all ten directions at five joins. Passing a walk does not certify seamless travel, public access, every imported asset or physical phone performance.

## Keep this page useful

At handoff, refresh this snapshot with the verified live revision, notes checked, changed reservations, holds and next eligible issue. Preserve unrelated owners’ entries. Put detailed evidence in [STATUS](STATUS.md) and [RUN_LOG](RUN_LOG.md). During work the [pushed PR checkpoint](resort-coverage/WORKFLOW.md#resumable-checkpoint) holds the exact restart step. After merge, record the deployment and live checks on the tracking issue. If sources disagree, use current main, GitHub and the deployed build to correct this page.

[claims]: https://github.com/daveyboyc/villacana-venture/pulls?q=is%3Apr+is%3Aopen
[notes]: https://github.com/daveyboyc/villacana-venture/issues?q=is%3Aissue+is%3Aopen+in%3Atitle+%22Photo+note%22
[inbox]: https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes
[deploy]: https://github.com/daveyboyc/villacana-venture/actions/workflows/pages.yml
[tracker]: https://github.com/daveyboyc/villacana-venture/issues/549
