# Walkable area tool · #781

[How it works](../../WALKABLE_BOUNDARY.md) · [PR #782](https://github.com/daveyboyc/villacana-venture/pull/782)

Emulated iPhone 13 in Chromium at 390 px wide, with real multi-touch events. The relay was replaced, so nothing was published. The outline in these pictures is a test shape and not David's.

| Drawing | Pinched in | Crossed line, cannot save |
|---|---|---|
| ![Drawing](2-drawing.png) | ![Zoomed](3-zoomed.png) | ![Crossed](4-crossed.png) |

| Closed | Saving | After a reload |
|---|---|---|
| ![Closed](5-closed.png) | ![Saving](6-save.png) | ![Reloaded](7-reloaded.png) |

The verifier's own captures are in [independent](independent). The verdict and tested SHA are on the PR.

**Not proven** · A real iPhone, the live relay and the scheduled intake. The first save from the live site is the first real delivery. Known places come from the 28 December audit, 11 covered ways have no recorded position, and stairs are placed by eye to within 1 to 6 m.

Reproduce with `node scripts/test_walkable_boundary_browser.cjs --shots DIR --afterlight`.
