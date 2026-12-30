# Missing geometry in Afterlight · #751 and #752

**[Current owner checks and ranked follow-ups · #755](../../reviews/gaps-755/README.md)** supersede the build order below. Keep the original observations for comparison.

## Archived scan at a7f5e5c4

[Area table and first IDs](progress.md) · [Original CSV](gaps.csv) · [Geometry map after deployment](https://daveyboyc.github.io/villacana-venture/coverage.html?layer=geometry) · [Source inventory](../base-v2/README.md) · [Protected views](../views-v2/README.md)

The scan flags **4,411 parts across 1,144 of 17,792 candidates**. Each has less vertical extent available in every sampled Afterlight world than its Base box requires. Treat these as inspection leads for exact reuse. A different silhouette, an offset, a distant representation or a rotated local box can also explain a difference. **16,644 more candidates lack sufficient evidence.** The only positive control is the four reviewed Juan Gris pergolas (38 parts). No area passes on this evidence.

## Original leads before #789–806

1. Protect the existing 53 authored meshes from #750. All matched the production scan including buffer hashes. Keep Main and toddler pools with #569 / #694. The old [repair queue](../whole-resort/repairs.md) includes documented omissions that even a height comparison can miss, particularly surfaces.
2. Recheck the four interior street breaks in [the table](progress.md) from both ends, especially Dalí and Patricia. The [#749 draft](https://github.com/daveyboyc/villacana-venture/pull/779) failed review. Its 68 interrupted segments (136 directions), three additional failed probes with unknown access and three islands are **provisional**. Access is unknown at these breaks. Protect the MP2 threshold, Guillermo gate and closed Dalí crossing. Never build a shortcut from these samples.
3. #754 needs #753 ownership contracts. For #756 the Base patio builder is absent from the pilot imports. Keep all eight inferred patios together, including furniture and planting that may have separate candidate IDs. Review IMG_3153 and IMG_3155 and both north-lanes and Dalí. The four patios without detected gaps still need comparison. For #757 check `base:building:6465301UF1366N_part4` between Picasso and Main Pool. For #758 verify the boundary-reference posts near Dalí's breaks against the actual crossing before choosing a batch. Respect the #755 dependencies.

The CSV sorts boundary or ground leads within 10 m of a draft internal break endpoint first, then structures, other source-linked gaps, unresolved gaps and finally unassigned candidates without any area hit. Longer XZ spans come first within each group. Issue numbers suggest the family to investigate. Neither proximity nor the count of mesh fragments establishes a cause or a number of destinations unlocked. No public unlock count is verified. Source area declarations win over sole spatial hints. The map retains spatial neighbours for review. Shared or unassigned rows count just once under whole-resort.

## Reading the map

Turn **Walkable boundary** on or off to compare the same Geometry selection with the outline. The map fits the current plan and expands for outlying search results. Search by source ID to see related records. For example, `bebe40922f23e10f42fb0052` has one spatial candidate under **Unverified** and three **Unlocated** findings. Select a row to copy its URL. Each diagnostic link includes the finding type, mode, source, part and occurrence within that group.

**Nearby Afterlight** links to the closest named visitor camera within 50 m in plan. Where the probe identified a world, the camera must belong to it. Otherwise the search spans all worlds. **Afterlight fallback** identifies a more distant camera or one outside the observed world. The link shows the world and distance. Records without a position or camera have no view. These links help orient a review. They cannot establish visibility or a walkable route.

## Evidence and limits

The [comparison](comparison.json.gz) records input hashes, per-candidate counts, example heights in metres, production labels, #748 issues, unresolved IDs, protection differences and checks. The [part overrides](parts.json.gz) map each candidate to tuples of part ID, #748 mode mask and finding. Join to [the complete index](../base-v2/inventory.json.gz) by candidate and part. Every omitted tuple has verdict unknown. The export requires zero additions and removals across IDs, parts, producers, sources and variants before using this sparse format. The 1,017,026 distinct parts include 1,010,820 unknown, 1,747 beyond grid bounds and 10 repeated Base parts. Retain all 19 duplicate observations across modes and worlds. Nonphysical exclusions, unmatched sources, records and skipped meshes remain separate from the candidate denominator.

The production probe uses the four #748 entry cameras at midday on Performance. It checks the scene attachment, captures transformed instances and stamps the XZ boxes of individual triangles of merged meshes into one-metre cells. Each cell retains its lowest and highest Y, including hidden geometry. For each Base part, compare the span across every overlapping cell in each region separately with 5 mm tolerance. A backdrop or neighbouring wall can hide a gap. Never grant credit for overlap. Unloaded scenes, other tiers, shader displacement, occlusion and photographic fidelity require separate checks. Missing owner, support, collision or replacement evidence stays unresolved. The coast had 156,816 members in both fresh scans, two more than the old #748 run.

The [enabled](on.json) and [rollback](off.json) controls exercise the existing strict checker. Only the inherited family uses a known −0.54 m datum. The production probe checks all three Base modes, labels, owner, world boxes, draw eligibility, unique retained post rings and actual strip contact within 3 mm at each post centre. The player cannot stand at the posts. Rings are retained for future collision work. See [Wave 1](../../reviews/wave1-D/README.md) for the separate wall, cap and photo review. A label on another family earns no credit.

## Reproduce

Use Node 22+, npm ci, Chromium and a fixed checkout. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE if using system Chromium. Run the two local servers separately. The build below skips the prebuild that writes shared indexes. Keep the #749 draft read-only. Replace it with a reviewed export after #779 and revisit rankings then.

```sh
npm run dev -- --host 127.0.0.1 --port 4851 --strictPort
npm run --ignore-scripts build
npm run preview -- --host 127.0.0.1 --port 4852 --strictPort
```

```sh
mkdir -p layout-checks.local
export PILOT_BASE=http://127.0.0.1:4852/
node --max-old-space-size=6500 scripts/coverage/base.cjs --v2 --url http://127.0.0.1:4851 --previous docs/coverage/base-v2/inventory.json.gz --out layout-checks.local/base.gz
node scripts/coverage/inheritance-production.cjs "$PILOT_BASE" layout-checks.local/prod.gz
node scripts/coverage/inheritance.cjs --inventory layout-checks.local/base.gz --production layout-checks.local/prod.gz --out docs/coverage/geometry
node scripts/coverage/inheritance.cjs --out=layout-checks.local/on.json
node scripts/coverage/inheritance.cjs --allow-absent --afterlight='afterlight?inheritance=off' --out=layout-checks.local/off.json
git fetch origin pull/779/head
git show 14403db0b504c0d8ee014c4e645be58b4fa82998:docs/coverage/walk/connectivity.json > layout-checks.local/749.json
node scripts/coverage/inheritance-map.cjs layout-checks.local/749.json
cp layout-checks.local/on.json layout-checks.local/off.json docs/coverage/geometry/
# Restart the dev server after regenerating the evidence and rebuild for preview.
npm run --ignore-scripts build
GEOMETRY_DEV=http://127.0.0.1:4851/coverage.html GEOMETRY_URL=http://127.0.0.1:4852/coverage.html node --test scripts/coverage/inheritance*.test.cjs scripts/coverage/juanGris.test.mjs
```
