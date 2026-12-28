# North pool · independent audit evidence

Detached worktree on `f028a68f479296d870718d0e8eeacea251eec94c` (runtime from `4c5d650c`). The reviewer collected these observations independently before reading the builder’s findings. This is a check of audit evidence. It grants no placement approval.

## Originals and comparison

[Original inventory](originals.tsv) records dimensions and digests for all 32 local sources in the area brief, including camera suggestions. The last twelve require judgement. For example 3160 and 3163 show the Elena passage, while 3169 and 3170 show the garden edge. Several roof and upper-floor images repeat the same station. They do not provide independent depth measurements.

- [IMG_2204](../../../../../public/photos-ref/IMG_2204.jpg) shows the clover pool, white wall, stepped north entry and handrails. The barrier is intentionally excluded under #451. [IMG_2205](../../../../../public/photos-ref/IMG_2205.jpg) at pixels (455,651)–(905,930) shows a separate curved shower and louvred pump housing on the east apron. Their relative depth remains uncertain.
- [IMG_3169](../../../../../public/photos-ref/IMG_3169.jpg) shows the slatted bin in front of the multi-trunk yucca by the hedge and gate. The bollard and bin are separate fittings. Neither anchors the exact lawn boundary.
- H8 and H17 are opposing eye-level checks. The elevated 2204/2205 station cannot be matched by those cameras. The photographs set the comparison for content, not surveyed position.

## Independent controls

[World probe](probe.json) ran the performance world in Chromium on Vite port 4664. For each fixture at the listed east/south coordinates, query `world.group.getObjectsByProperty("name", id)` and cast down recursively from local height 2.6 m for 2.8 m. Each ray row gives mesh, parent and hit Y. Count named groups separately from the ray, since a collidable point alone could be the wrong fixture.

The east shower anchor (−171.17, 19.19) has zero named groups. The top hit at 0.57 m matches the pump cap in `src/pilot/scene/pool.ts`, which explicitly omits this shower pending separation of its base. Both north shower controls have one named group and a hit around 2.118 m. This rules out wholesale shower loss. Keep the east shower unresolved and request a view showing both feet before moving the pump. The pool centre control (−176.66, 20.09) remains blocked. The two fittings by the garden are also blocked.

The probe additionally stepped a Player in each camera heading for 120 frames forward and 120 backward at 60 Hz. Values are leg endpoints. Zero blocked samples means no frame placed the player on forbidden ground. It does not prove that a complete perimeter trip is possible.

## Browser comparison

[Desktop H17](desktop-H17.jpg) · [desktop state](desktop.json). In Chromium at 640 × 360, `/afterlight?cam=H17&q=performance&t=midday&autostart=1` opened at (−170, 1.622, 21.5), yaw 278°, pitch −12°, FOV 62°. At eye level the curved pool edge, western hedge wall, steps, two ring posts and the near corner of the pump all render. The pump lies at the right edge, so use the world probe for shower identification. No page errors during the capture. The separate desktop W/S sequence did not complete within the available software rendering budget. The bidirectional desktop checks here use the actual Player in Chromium (above), without claiming keyboard verification.

Compared the six [Elena controls](../../../../reviews/elena-standard/standard.jpg) against IMG_2520, 2537, 2459, 2800, 2286 and 2974. The standard distinguishes separate openings, planter edges, steps and materials. H17's plain upper elevations and the absent east shower do not establish that level of completion. The hardware, finish and position of neighbouring homes are outside this local check.

## Candidate review

After the independent captures, checked `54d2c8327b5a43c5482966c0009550d0e8ecc2aa` in the detached checkout. The diff from `f028a68f` is confined to the north-pool report paths. All 32 source digests match the submitted inventory. The east shower finding is reproduced. Preserve the evidence request for both feet.

**Correction requested.** The approach's 34 legs include two zero-length targets. Point pairs 4–5 and 29–30 both repeat (−169, 19), and each corresponding leg has only one sample. The 26-leg perimeter has no repeated adjacent point. Check that every leg has distinct adjacent targets and actual displacement before counting a successful trip.

The submitted D report has `valid: false`. Recheck against refreshed #594 inputs before closing #564. No coverage certification, whole-area finish or placement approval follows from the scoped fixture comparison. The runtime diff is empty, so the report itself removes no existing Base or Afterlight content.

**Correction verified on `26ac8376342a870bb047044ba3baa5cdbe078a44`.** The builder removed the redundant waypoint. Independently compared target pairs and first/last sample displacement for every submitted leg. Both target lists reverse exactly. The approach has 32 nonzero legs and the perimeter 26. Every leg reached its target with at least 0.727 m of movement. The circuits returned within 0.081 m and 0.067 m of their starts respectively. Runtime unchanged from the independent captures. [Base H8 Details](../captures/H8-details.jpg) shows the shower over the pump in projection. [Base H17 Details](../captures/H17-details.jpg) and independent [Afterlight H17](desktop-H17.jpg) agree on the curved pool and western stair. The fixture discrepancy and corrected trace counts pass this review. Recheck the combined report separately.

**Possible lesson.** Require nonzero first-to-last displacement for each leg in future audits. Trial the check on the 34-leg draft (two false successes) and the corrected 32-leg version (none).

[Emulated touch H17](touch-landscape-H17.jpg) · [touch state](touch-landscape.json). Same URL, light, tier, lens and heading, 384 × 234 landscape. Chromium dispatched touch on the visible stick, first at 8% then 92% of its height, horizontally centred, each held for at least four frames. The camera travelled 0.983 m towards the pool and returned to within 0.023 m of its start without reset. All three logged positions remained walkable, the water remained blocked, and no page errors were recorded. This checks a short trip on an emulated screen, with no physical handset performance claim.

[Final review after the #594 refresh](renewed/README.md)
