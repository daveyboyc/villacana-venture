# Wave 1 A · protect richer Afterlight components

[Dispatch and recovery](../../resort-coverage/INHERITANCE.md) · [registry](../../../src/pilot/coverage/registry.ts) · [independent review](independent/README.md).

The registry freezes the Base contract, gives every part one owner and rejects conflicting, stale and partial claims. It does not infer physical access. An explicit replacement must carry the full original contract. The coverage comparison and human review still need to prove that its renderer actually produces those parts.

Run `node --test scripts/coverage/registry.test.mjs`. Four Juan Gris groups supply 38 parts, including eight post footprints. A missing rafter in a replacement fails. An unrelated fully inherited group must remain present.

## Baseline

No renderer imports this module in A. The same browser views apply before and after the policy and registry change. [Cameras, image hashes and errors](views.json) cover Base Layout, Details, Inspect lighting and both Afterlight lights for [X3C](https://daveyboyc.github.io/villacana-venture/afterlight?cam=X3C) and X3A. [IMG_3131](../../../public/photos-ref/IMG_3131.jpg) shows the nearby barrier, bollard and brick edge. The existing wall and barrier stay in place. [IMG_3135](../../../public/photos-ref/IMG_3135.jpg) and [IMG_3136](../../../public/photos-ref/IMG_3136.jpg) show the overhead beams further along the lane. Their appearance and positions are separate checks in B–D.

[Baseline frames](captures/) include Elena H1, H9, H2, H12, H11 and H6. The original arch, tiled lane, mats, doorways, steps and planting remain. No placement, coverage, device or access certification from this PR. The sparse checkout initially omitted historical images. Full evidence checkout restored the build. Regenerated context hashes after adding the new module. See [#737](https://github.com/daveyboyc/villacana-venture/pull/737) for the final checks.
