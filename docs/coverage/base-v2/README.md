# Base inventory v2 · Wave 2, #748

[Producer totals](summary.json) · [IDs and memberships](inventory.json.gz) · [Photo and earlier inventory cross-check](evidence.json) · [Review](../../reviews/coverage-748/README.md)

This inventory enumerates attached geometry in three Inspect configurations and four Afterlight worlds. It keeps unsupported associations visible. There is **no certified physical denominator**, ownership change or route verdict. Review the unresolved list and unmatched sources before assigning any work to a batch. The old [#551 exporter](../../../scripts/coverage/base.cjs) remains available without `--v2`.

## Reproduce

Use a checkout with history, installed dependencies, the indexed source files and Chromium. Start Vite on loopback. Chromium uses the Playwright installation or `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. Run from the repository root. Keep the checkout fixed. Allow several GB of memory and use a fresh output path.

```sh
npm run dev -- --host 127.0.0.1 --port 4848 --strictPort
```

In another terminal run the capture and then the compact export. The second command writes the two versioned index files in this directory.

```sh
node --max-old-space-size=6500 scripts/coverage/base.cjs --v2 \
  --url http://127.0.0.1:4848 --out /tmp/base-748.ndjson.gz \
  --summary docs/coverage/base-v2/summary.json
node --max-old-space-size=6200 scripts/coverage/base-inventory-index.cjs /tmp/base-748.ndjson.gz
node --test scripts/coverage/base-inventory.test.cjs tests/coverage/base.test.cjs
```

For a change check add `--previous docs/coverage/base-v2/inventory.json.gz` to the capture and use a different output and summary path. A prior full v2 stream also works. Review `changes` for additions and removals in producers, source features, physical candidates, parts and mode membership. A null delta means there was no prior v2 comparison. The registration delta always uses the [initial manifest](registrations-b746d658.txt) from `src/slice-areas.ts` at `b746d658`. It does not constrain the current count.

## Read the data

* The first line of the gzipped NDJSON gives the revision, origin/main, input digest, digest of the photo records, units and column names. It is followed by observation groups, the named record sets and one final summary. A failed or partial capture is unusable. The tool rejects missing modes, lost registrations, duplicate producers, changed hooks, registration drift and unattached producer attribution. Nonfatal discrepancies survive in `issues`. Never infer approval from exit status.
* Each group carries producer, mode, scene path, visibility, geometry and material information. Its tuples give candidate ID, part ID, variant, all possible source IDs, XYZ min/max world bounds (metres, rounded to 1 mm), column-major world matrix, and optional facade slot. Native Y datums differ. The slot contains building, edge, bay or along-edge position, storey, part and origin. Small-screen fallback, generated kit, traced placements and far representations remain distinguishable. An explicitly tagged part keeps its source ID. Repeated aliases with identical geometry resolve once and raise a duplicate finding within a mode.
* The compact gzip is one JSON object. Each `candidates[].parts` pair has a part ID and a bit mask, with Layout = 1, desktop Details = 2 and touch-sized Details = 4. Combine with bitwise OR. `observed` includes every occurrence, even duplicate copies. The global part total counts unique part IDs. The index checks memberships and observation counts against the full stream. Regenerate that stream for per-instance matrices and individual min/max heights.
* The compact `afterlight` object indexes attached groups by actual region, including hidden members. A lone part string abbreviates an unresolved candidate named `unresolved:` plus that part ID. Other members give candidate, part and source candidates. Names, positions and tags are diagnostic links. A merged mesh can contain several physical features. Observations in Afterlight neither add to the Base denominator nor grant replacement credit.
* `evidence.json` counts every non-excluded observation by its single source feature, ambiguous sources or missing link, and checks those sums for each mode. Each source row includes evidence and historical photo diagnostics. An empty observation set is meaningful. Each area lists prior IDs missing globally, spatial candidates, a ledger digest and the originals it covers. Digest matching uses the first 16 SHA-256 hex digits. For a link without a digest, compare Git file contents at the most recent ledger commit. A filename alone cannot pass. These are file checks only.
* `features` includes all legacy records and the eight west patios. `authoredRecords` keeps named data records separately because they may overlap source IDs or describe instructions. `summary.producers` lists runtime hooks including non-drawing dependencies, direct builders and procedural families. `collisions` records observed solid rings by module. Do not assign a ring or supporting floor to a candidate by proximity. Missing support and collision IDs stay null. Access stays unknown. Existing locks remain in force.
* Stable source names and building slots survive mode changes. Plant members share a parent or instance anchor where available. Unlabelled parts use truncated SHA-256 over producer, canonical path, geometry descriptors, materials, slot, bounds and transform. These signatures survive reordering but can change with geometry, materials or procedural output. Identical descriptors cannot prove two meshes have identical vertices. Reconcile duplicate and unresolved entries explicitly. `hashBasis` distinguishes a feature file from a fallback hash of producer registrations. The full input digest covers the implementation and data. Recheck after any input change.
* Preserve source area tags. The raw locator honours graph tags but can disagree with other explicit data tags. The evidence file lists these cases under `areaDisagreements`. In particular #756 must check the declared north-lanes patios against their spatial candidates before dispatch. Elsewhere the v1 pool, street and lot heuristics are combined with actual coastal rings and path segments. Multiple or absent hits retain `whole-resort` ownership with all candidate neighbours listed. A region suggestion is a search hint. It cannot establish who owns a feature or whether the player can reach it.

## Boundaries of the scan

[Browser instrumentation](../../../scripts/coverage/base-inventory-browser.cjs) wraps served Vite modules only. It reads the actual registry, callback invocation, deferred model loads and emitted children. Inspect uses the unbatched parent groups and iterates every instance, including hidden LODs. Desktop is 960 × 600, small is touch-enabled 390 × 844. The four performance-tier Afterlight entry points are X3C, E2D, J2D and P2. The scan covers the attached world group at each entry. It does not guarantee visibility, include unloaded optional worlds, or reconstruct logical parts already fused into a geometry.

Route diagnostics, sky, distant ridge, the legacy avatar and registry outline strokes have explicit nonphysical reasons in the stream. Excluded observations remain in mode totals. A retired or disputed registry object stays in the source records pending review. The fallback `addSeafront` branch is inactive with the current seafront data. `addSeafrontOutlines` is the active path. The lowered-lane structure callback emitted no attached geometry. Keep these findings, the empty instancers and empty geometries visible on the next run. None of them licenses dropping a source ID.

## Captured totals

At tool revision `6b90de3f`, all 59 initial module IDs were present. We found 49 structure callbacks, 19 detail callbacks, 43 dependency entries and 41 standalone producers. Roles overlap. Three modules supply only dependencies. The 152 role records and 808 observed solid rings have different meanings.

| Scan | Observations | Excluded | Hidden |
|---|---:|---:|---:|
| Layout | 7,183 | 1,471 | 0 |
| Desktop Details | 1,008,940 | 254 | 0 |
| Touch-sized Details | 1,004,954 | 254 | 0 |
| Elena | 493,104 | 0 | 0 |
| Eva | 4,062 | 0 | 688 |
| Jorge | 93,812 | 0 | 502 |
| Coast | 156,814 | 0 | 1,306 |

The Base scans yielded 17,792 candidate IDs and 1,017,026 distinct part IDs. Of the candidates, 3,695 have one source link and 14,097 remain unresolved. Ownership is still shared or unassigned for 10,879. These groups overlap. Of 900 source features, 298 have no runtime link. Of 1,385 authored records, 802 have no source alias. There are also 19 repeated-part findings, five exclusions requiring review and six skipped objects. See `issues` and `unresolved` in the compact file for the exact IDs and mode. Preserve these rows in the #751 comparison and carry the public route assessment separately through #749.
