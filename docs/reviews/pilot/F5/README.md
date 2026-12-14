# F5 · Combined pilot regression

[Issue #411](https://github.com/daveyboyc/villacana-venture/issues/411) · pilot/issue-411 → pilot/afterlight-villacana · starting base `44ac0aa0c2173ad45772cceb1671ddf60017dc6f`

## Reproduce for reviewer C

From the root of the clean candidate with Git history, Node, Chromium and the pilot remote available, run the following. A single-branch clone may need the explicit destination shown here.

```sh
git fetch origin pilot/afterlight-villacana:refs/remotes/origin/pilot/afterlight-villacana
npm ci
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node scripts/pilot_F5.cjs > /tmp/F5.log 2>&1
```

Check the exit status and the final F5 PASS tree. The first JSON record identifies both branches, both commits and the candidate tree. The pilot must be an ancestor. F5 starts its own loopback Vite server, writes W1 stills outside the checkout and rechecks the revision and clean status at exit. Run after restoring build outputs. Attach the log to the PR and compare its IDs with the current remote pair before signing [the queue decision](../AGENT_QUEUE.md). A base or head change requires a fresh run and review. The runner never signs or merges.

## Before and after

[PR #380](https://github.com/daveyboyc/villacana-venture/pull/380) corrected a W1 start that hit the grille despite a clear centreline. At the starting base the area scripts run separately. W1 already tests the forward stop. The Eva route builds its own world and the Elena test does not assert forward progress from H1. The new test loads each published camera, checks its position and heading, then advances the actual player at 60 Hz with no steering. It reverses without resetting, then tests a separate crossing from −0.4 to +0.4 m. The three paths remain independent.

| Start and source | Forward m | Reverse m | Lateral m | Downward rays |
| --- | ---: | ---: | ---: | ---: |
| [H1](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=H1&t=midday) · IMG_2520 | 5.190 | 5.013 | 0.804 | 60 |
| [W1](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=W1&t=midday) · IMG_2468 | 26.700 | 30.852 | 0.804 | 420 |
| [W2-2706](https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html?cam=W2-2706&t=midday) · IMG_2706 | 23.623 | 23.447 | 0.804 | 495 |

Initial combined run on `dda94251f4bc693d2482be4db76bdbd22a7d1818`, tree `5b4e7938bc171d14c6c4ad74f1f09f8940708c4a`. W1 stops at x −192.7323, z 81.0893 (station 2.2004 m). See the PR for the final run after review. The baseline scene, [B0 stills](../B0/README.md), [W1](../W1/README.md) and [W2](../W2/README.md) remain unchanged.

Each negative control must fail with its own reason and finite x/y/z. In fixture metres two planes at (0.1, 0, 0.2) overlap, a ray at (2, 0, 0.2) misses the plane, and an upward ray at (0.1, 0, 0.2) sees no back face. A player with all movement denied remains at (−169.79521, 0.6, 67.423385). These use the same assertions as the live scene. The W1 painted underside should be at (−178.66924, 2.86, 73.82445).

## Scope and ownership

- The sweep samples at 20 cm intervals on three tracks. It checks visible ground finishes and Eva clay and drain strips within 18 mm of the walk height. The closest two hits within 0.2 mm flag coincidence. The sample offset avoids exact triangle boundaries. The Elena backing slab and raised drain fittings are separate construction. Smaller gaps, new materials and shader-only omissions need separate coverage.
- F5 runs Elena, A1 paving, W1 views and W2 route checks. Their native diagnostics and exit codes are retained. T1 #405 owns shader capacity. When its scripts arrive, F5 requires both packing and rendered checks. Until then W2 has the legacy capacity guard. No unmerged T1 code is imported.
- F5 owns the camera and mesh selections. Area owners should update the controls alongside intentional changes, particularly the D2 stop (#385). B0 owns the entrance levels. The porch-facing Eva camera is unsuitable for a straight walk. Follow the W2 route test around the bend.
- Software Chromium checks correctness only. F4 #410 owns physical-device performance. No geometry, photo placement, route acceptance, Roam or survey changes. The wider layout suite still reports the baseline South Dalí rise of 0.16 m.
