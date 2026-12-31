# Elena 25 · passage and gated patios

Refs #722, #794, #836, #567 and #147. Compare [the three original uploads](https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes) against the [registry survey](../elena-722/README.md). #814 is a different passage.

| [IMG_2507](../../../public/photos-ref/IMG_2507.jpg) | [IMG_2508](../../../public/photos-ref/IMG_2508.jpg) |
|---|---|
| White curved reveal, projecting impost, flush patterned threshold and potted foliage | Calle Elena 25 name tiles, opposing doors, pendant, mat and distant garden arch |

All three uploads identify the generated garden barrier in front of the east recess of 6265601UF1366N_part1. The first version stopped at a dark wall 5.92 m in. David rejected it on 31 December: too short, without the recessed doors or the gated patios. The aerial, David confirmed, shows one long passage divided by four central gated patios.

## Current layout · [estimates approved by David](https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8251637712), 31 December

The passage reuses the Elena 18–36 parts: `recessedDoors` and `pairedGates` in `architecture.ts`, the pendant, tiles, pots and far arch. IMG_2255, IMG_2202 and IMG_2508 show the same arrangement. The 18–36 triangles are identical to main.

| Part | Estimate | Basis |
|---|---|---|
| Hall | 8.18 m long, 3.10 m wide, 2.65 m high | Street face at 0.88 m and mapped courtyard edge at 9.06 m from the lane centre |
| Doors each side | Recessed doors at 1.72 and 4.38 m, 1.2 m double door at 3.05 m, window at 6.30 m from the face | IMG_2508 order, 18–36 spacing |
| Far arch | 2.30 m wide, 2.57 m crown | 18–36 west arch |
| Twin gates | 17.6 m from the lane centre | IMG_2508 at 26 mm with the far arch as scale gives 16.9–18.2 m. The mapped court narrows at 14.1–18.6 m |
| Middle wall | 23.05 m, 2.2 m high | IMG_2508 gives 22.4–25.3 m. The mapped court is symmetrical about 23.05 m |

The two Elena-side patios are built. The two Alberto-side patios and the CALLE ALBERTO 22–40 mouth (IMG_2792, IMG_2793) are the same passage from the other end and stay with #670. Planting, divider and bed widths are inferred. The collision boundary is unchanged, so visitors look in from the lane and cannot enter. Neither photo is solved. Keep elena-25-from-lane, elena-25-far-end and gap:elena-25-courtyard open.

The independent review of `cee396f4` failed on a sign buried in the pier, leaves through the arch and overlapping surfaces. The sign now starts 15 cm further in and is 5 cm narrower, [approved by David](https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8253607524). The other faults were fixed without changing a measurement.

[proposal.json](proposal.json) and the registered owner estimate pin this exact layout. Any change to it needs a new approval. Placement stays unverified.

## Intake handoff for the coordinator

On 30 December at 21:16 UTC the script saw 23 complete uploads, 16 bot markers and 18 STATUS IDs. Six early ledger-only entries (f070, xs6b, 9v5v, 6gs1, 6ew7, fklb) are intentionally skipped. The [last scheduled run](https://github.com/daveyboyc/villacana-venture/actions/runs/52797006957) began at 16:57, before 3eev. [Manual recovery](https://github.com/daveyboyc/villacana-venture/actions/runs/52841707617) filed only #836. Repeat dry run returned zero new issues. No parser failure reproduced.

| Missing STATUS ID | Area and next check |
|---|---|
| 2026-12-29T17-28-35Z_cervantes_pk2n | #794 · Cervantes anchor, stucco hit at (−144.253, 1.130, 70.426) in the #722 Elena recess |
| 2026-12-29T23-46-12Z_middle-pool_01a4 | #803 · Middle Pool, [independent original camera replay](https://github.com/daveyboyc/villacana-venture/pull/806) |
| 2026-12-29T23-48-53Z_middle-pool_ua04 | #804 · Middle Pool, same #806 review |
| 2026-12-30T13-07-47Z_elena-north_iday | #834 · Elena north, inspect path texture transition at (−163.148, 22.137) |
| 2026-12-30T17-34-26Z_elena-south_3eev | #836 · Elena south, repeat of #722 at another angle |

Also reconcile open #765 / #823, #766 / #824, #767 / #820 and #769 / #774 against the original uploads and independent PR evidence. Do not infer completion of #768 or #770 from neighbouring work or an intake-tool replay. No issue closed here.
