# Whole-resort gap register · #568

[Machine register](register.json) · [Two crossing checks](review.md) · [Repair order](repairs.md) · [Device targets](devices.md) · [Coverage rules](../../resort-coverage/PRD.md)

**0 of 892 Base IDs have signed equivalence or richer coverage. None is excluded.** All five known public joins are passable with defects both ways. **0 of 10 directions** meet the continuity standard. All 22 destinations have unknown access, so public reachability is **unassessed (0/0)**. Every area's Elena finish remains unverified. These are gaps in assurance. Even a clearly visible improvement can lack a signed comparison.

The original audit reconciled 13 area inventories on main `e7864e8d`. The [North Pool refresh](../../reviews/north-688/inventory.md) uses [D](../report/README.md) at `5d22a5c` on main `1210db6`. Area membership, access decisions and findings are unchanged. Earlier browser and photo verdicts apply only at their own revisions. Keep all richer work, controls, approaches, private thresholds, walls, water, gates, silhouettes, materials, lighting and rear details through repair. Recheck invalidated claims on the integrated runtime before granting credit. Use the linked independent reports for their actual captures, rejected attempts and limits.

## Reproduce and challenge the snapshot

Use Node 22 or later and [D's setup](../report/README.md). From the checkout root run the following. A fresh capture requires port 4554. With an existing full loaded-model capture, replace the first line with `npm run audit:coverage -- --base /path/to/base.json`. The small committed summary cannot replace the full instance ledger.

~~~sh
npm run audit:coverage
node docs/coverage/whole-resort/register.cjs
node --test docs/coverage/whole-resort/register.test.cjs
~~~

The first line writes the full D observation file to ignored `layout-checks.local/coverage/global.json`. This snapshot uses the [loaded banana models](../../reviews/north-688/inventory.md) from the A export at `948c83a6`. If A instead observed crossed cards, rerun the fresh capture until the loaded variant appears. Both states have [separate complete inventory hashes](../report/inventories.json). Never edit the capture, accept a count match or combine instances across states.

The second line checks the published bytes. Use `--write` only when deliberately rebuilding the register. [Ownership](ownership.json) pins SHA-256 of D's JSON after removing the checkout revision, source paths and run headers. The full records, summaries, evidence, walk, findings, inventory key and fingerprint must agree. A, B and C input digests are also checked against the checkout. The register retains the original export headers under `baseline`. A later documentation commit can reproduce the same result. A changed dependency or observation requires investigating the diff, refreshing affected audits and independent review before changing the pin.

The nine tests include removing each area and a shared component in each, both local copies in turn of every explicitly shared edge, each of 232 node records and each endpoint, coordinate and direction separately on all 202 B edges. They also remove each endpoint and direction on 81 additional exterior segments. Missing null locations fail too. Passing these checks establishes accounting. The register stays `complete: false`.

## Current counts by area

Each area links to its audit and separate verifier. Rows show local → current membership after reconciling the loader. Base and public directions show denominators, with zero approved in every row. A zero direction denominator is unassessed. Unknown combines edges and destinations. Untested counts edges with at least one untested, unavailable or inconclusive direction. Shared means multiple D tags, including whole-resort. A broad footprint can touch many areas. **Never add the area rows.**

| Area and review | Rows | Base | Authored | Components | Shared | Public dirs | Unknown | Untested | Unplaced | Findings |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| global | 19319 | 892 | 1385 | 16808 | 10255 | 10 | 218 | 196 | 11 | 11482 |
| [north-pool](../areas/north-pool/README.md) · [review](../areas/north-pool/independent/renewed/README.md) | 2019 → 2019 | 120 | 88 | 1810 | 1584 | 0 | 1 | 0 | 0 | 1551 |
| [middle-pool](../areas/middle-pool/README.md) · [review](../areas/middle-pool/independent/README.md) | 1490 → 1490 | 75 | 52 | 1359 | 1310 | 2 | 2 | 2 | 0 | 1195 |
| [south-pool](../areas/south-pool/README.md) · [review](../areas/south-pool/independent/README.md) | 983 → 984 | 88 | 68 | 826 | 908 | 2 | 1 | 0 | 0 | 903 |
| [main-pool](../areas/main-pool/README.md) · [review](../areas/main-pool/independent/README.md) | 2188 → 2188 | 111 | 50 | 2025 | 2104 | 0 | 2 | 0 | 0 | 1985 |
| [elena](../areas/elena/README.md) · [review](../areas/elena/independent/README.md) | 1581 → 1581 | 104 | 70 | 1392 | 1346 | 0 | 10 | 10 | 2 | 1323 |
| [cervantes](../areas/cervantes/README.md) · [review](../areas/cervantes/independent/README.md) | 2444 → 2446 | 101 | 68 | 2260 | 1159 | 0 | 14 | 14 | 1 | 1114 |
| [dali](../areas/dali/README.md) · [review](../areas/dali/independent/README.md) | 5210 → 5212 | 175 | 119 | 4862 | 4335 | 0 | 56 | 54 | 0 | 4277 |
| [picasso](../areas/picasso/README.md) · [review](../areas/picasso/independent/README.md) | 2627 → 2627 | 111 | 56 | 2449 | 2149 | 4 | 9 | 8 | 0 | 2197 |
| [north-lanes](../areas/north-lanes/README.md) · [review](../areas/north-lanes/independent/README.md) | 1627 → 1627 | 90 | 60 | 1463 | 931 | 0 | 14 | 14 | 6 | 971 |
| [eva](../areas/eva/README.md) · [review](../areas/eva/independent/README.md) | 1433 → 1433 | 59 | 25 | 1337 | 1333 | 6 | 7 | 7 | 0 | 1277 |
| [seaward-lanes](../areas/seaward-lanes/README.md) · [review](../areas/seaward-lanes/independent/README.md) | 2449 → 2449 | 113 | 36 | 2286 | 2238 | 4 | 12 | 12 | 2 | 2054 |
| [barraka-beach](../areas/barraka-beach/README.md) · [review](../areas/barraka-beach/independent/README.md) | 10726 → 10730 | 367 | 149 | 10210 | 9902 | 0 | 4 | 2 | 0 | 9482 |
| [paseo](../areas/paseo/README.md) · [review](../areas/paseo/independent/README.md) | 6648 → 6648 | 280 | 105 | 6186 | 5539 | 2 | 76 | 74 | 0 | 5290 |
| whole-resort | 12712 | 416 | 972 | 11308 | 10244 | 0 | 16 | 4 | 0 | 10514 |

### Look up a finding

`records` is keyed by stable D ID. Its 19,319 entries comprise 892 features, 1,385 named authored objects, 16,808 component keys, 202 edges, 22 destinations and ten views. Filter by membership in `areas` for the same scope as D. Use `owner` for single assignment. Every feature in that scope belongs to missing parity. The 2,468 records tagged only whole-resort stay with that coordinator, including 43 features, 811 authored objects, 1,598 components, four Picasso beach lane segments and 12 destinations. A sole tag does not mean an object is unplaced. D explicitly marks 11 unplaced tunnels.

~~~sh
# Print every outstanding physical ID in a candidate area and all its findings
node -e "for (const [id,r] of Object.entries(require('./docs/coverage/whole-resort/register.json').records)) if (r.category==='feature' && r.areas.includes('paseo')) console.log(id,r.owner,r.problems)"
# Inspect one shared crossing, with originals in B for poses, samples and support heights
node -e "console.log(require('./docs/coverage/walk/report.json').edges.find(e=>e.id==='walk:lawn'))"
~~~

Use the same ID in D's `records` for original bounds, sources, confidence reasons, levels, mode counts and full capture references. Coordinates are metres east X and south Z. Compare ground using the named scene datum. Expand the component ID in [A](../base/README.md) for individual instances. Layout observed 7,183 instances, Details 1,008,364. Retain all 358 estimated, 69 inferred, 130 photographed, 235 registry and 100 unknown feature labels. Repeated tags, draw calls, parent-child aliases and alternative representations never increase the physical denominator.

**11,482 findings.** There are 352 unmatched sources, 810 unmatched authored records, 9,808 unmatched components, 57 ambiguous links, 19 duplicate component flags, five instance-count discrepancies and five pending exclusion reviews. Unmatched names cannot establish a missing object. Inspect the actual rendered children. Keep all candidates until resolved. The separate `standalone` list retains five skipped draws and six duplicate instances, including repeated IDs in distinct modes. The remaining findings are 388 untested directions, 11 unplaced edges, 12 defective traversals, one block, two unavailable directions and one flat view. Multiple findings may affect one ID. The two H9 Base images give one view finding. See [C](../views/README.md) for the original captures, transition veil and turn observations.

### Changes from the area snapshots

* `inventories[area]` gives issue, PR, historical D fingerprint, revision, changes and SHA-256 by evidence path under `../areas/<area>/`. Each area's owner retains every local observation, including supplemental traces, negative controls and protected visuals in the builder and verifier files. Those observations cannot override D's access verdicts. The two compact inventories expand component columns, with the two Barraka destinations supplied by summary ID. North Pool uses its nested combined report and the renewed verification.
* Two old banana card IDs map to six current unmatched component IDs. Barraka gains four rows, Cervantes and Dalí two each, South Pool one. Paseo already had the loaded form. The net global increase from the crossed variant is four. No physical plant was added.
* Both directions of Picasso and Teodoro in Eva, Teodoro and lawn in seaward lanes, and lawn in South Pool changed from untested to passable with a defect. Newer captures supersede older E2, E2A, H11, X3A and X3B capture arrays. Three Cervantes garden-door records gained a material dependency. Compare captures before reusing old judgments. Preserve the X3A closed hedge corner independently of the unresolved return. No placement or visual approval transfers.

## Crossing and source obligations

The [B patrol](../walk/README.md) covers 183 path segments, 11 candidate tunnels and eight probes. Five public crossings connect Eva gate, Picasso, Teodoro, lawn and promenade. In addition, both owners retain Dalí coastal access segments 1–4, the Dalí gate and Silvia–Patricia. The Dalí gate has defective travel both ways with unresolved intended access. Silvia–Patricia is blocked with reverse unavailable. The restricted MP2 threshold stops forward with reverse unavailable. Zero recorded boundary failures cannot certify return behaviour. Of 196 unknown edges, 194 lack probes. Never infer access from width, continuity in plan or a spawn.

`junctions` lists every endpoint and incident edge. Twelve exact junctions have different primary owners. `crossings` adds ten possible contacts between different owners without shared node IDs, using centimetre-rounded plan segments including the exterior inventory. These include Cervantes with Elena south and Eva with Teodoro. Check levels and openings before connecting anything. Near misses, surfaces beyond the imported axes, untraced branches and null portals still need site evidence.

For the five public joins, `spotChecks` compares mapped route density and available camera positions within 10 m of each midpoint. This local approach radius limits the effect of distant routes. Count each B path segment once if either endpoint is inside, and ground-view phone photos by camera pin. In B order the segment/photo counts are Eva gate 2/10, Picasso 4/1, Teodoro 1/9, lawn 0/0 and promenade 7/13. [Review](review.md) samples the unique highest segment count and lowest photo count. These proxies measure neither visitor traffic nor a photographed subject.

* `paths.links` retains every [path index](../../../public/path-network.json) ID, including 25 routes, 234 registry outlines, 207 model fragments, 59 observations and ten evidence gaps. Of 687 [references](../../../public/reference-index.json), 617 remain uninspected for that inventory. Zero areas have complete path inventories. Four phone references have unplaced associations, 273 need review and 369 remain suggestions. Another 41 private sources lack cameras. Filter on `photo.association` and `photo.hasCamera`. Never turn a camera pin into subject placement.
* `source.objects` indexes 2,909 distinct JSON object pointers across the 110 model files and level survey. 1,385 link directly to named D rows. The other 1,524 include unnamed fittings, aggregate containers and survey metadata. Parent ownership gives a review lead only. The six explicit local pointer lists contribute 831 references to 758 distinct objects, including 100 unnamed entries and 13 survey items without authored IDs. `source.outside` keeps all 17 additional north-lanes exterior routes split into 81 segments and 162 untested directions with unknown access under the whole-resort owner.
* `evidence` links the 60 confidence gap observations by original index to [confidence](../../../data/confidence.json). Preserve 57 IDs. Barraka cooking shelter and slot drains each have two descriptions. Picasso low-box light well repeats identically. Keep all 13 needs-photos entries for 12 distinct IDs. Follow the scoped source records for [83 open photo requests](../../../data/photo_requests.json), [18 open evidence requests](../../../data/evidence_requests.json) and [52 open discrepancies](../../../data/discrepancies.json). Counts overlap. The five visual observations and two performance profiles remain separately assigned. No source-only item is silently counted as a feature, excluded from review or converted into a public route.

[Independent verification](independent/README.md) on `1f9703a41453c348f970191cb62c0f2a090fa548` covers the register, the selected crossings and the proposed queue.
