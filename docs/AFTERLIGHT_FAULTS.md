# Afterlight fault check

Run from the repository root with Node 22, Git and tar. The check starts private Vite servers and closes them automatically. It uses the working tree, including uncommitted scene edits.

```sh
git fetch origin main
npm ci
npx playwright install chromium
npm run check:afterlight
```

With an installed browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` instead of installing Chromium. For fast feedback on objects only, use `npm run check:afterlight -- --region coast` with `elena`, `eva`, `jorge` or `coast`. Run the full command before handoff. `node --test tests/coverage/faults.test.mjs` exercises the comparison logic without a browser.

CI checks the merge result against the PR's exact main parent. Locally `--base <ref>` overrides `origin/main` and `--head <ref>` substitutes a historical scene for the working tree. Both use the same probes and installed dependencies. Scene roots are disposable exports of the selected inputs. No tracked baseline needs updating.

If your branch is behind main, compare your edits with the common ancestor to avoid counting work that landed on main after you branched. CI still tests the integrated scene.

```sh
npm run check:afterlight -- --base "$(git merge-base origin/main HEAD)"
```

## Reading a failure

See the **afterlight-faults** Actions artifact or `layout-checks.local/faults/`. Each JSON file is local evidence. Leave these files out of Git.

- `current.json` lists the failures that block this PR. Keys include the build, rule, object name, world position in metres (x, bottom, z) and extents. A moved object and an overlap with a different neighbour get new keys. Repeated overlaps between the same two names share a log line. The file retains each pair separately.
- `existing.json` reports findings reproduced on main separately. These include intentional intersections, buried supports and unresolved old faults. A new missing support, collision or neighbour can still fail even if the other object was already on main.
- `stats.json` gives the two scene revisions, inventory and probe counts, reachable cells and open cells outside the entry component by build. A cell represents 0.16 m². Builds overlap at joins, so compare within each build.
- `uncovered.json` lists new or moved named meshes the inventory could not classify. Inspect the list for missing solids and add adapters where needed. These notices do not fail CI. An unclassified surface can still support another object.
- `allowed.json` lists the named exceptions that matched.

For an intentional placement or closure, copy an exact key from `current.json` into [exceptions.json](../scripts/faults/exceptions.json) as `id`. When the same decision covers several keys, use a non-empty `ids` list instead. Give the decision a unique name and a reason with its evidence. This hypothetical display has two suspended chairs.

```json
[
  {
    "name": "Suspended chair display",
    "ids": [
      "elena support display-chair@1,0.3,2~0.5x1x0.5 foot 1,0.3,2",
      "elena support display-chair@2,0.3,2~0.5x1x0.5 foot 2,0.3,2"
    ],
    "reason": "The approved shop elevation shows both chairs hanging from the ceiling."
  }
]
```

Use only one of `id` or `ids` per entry. Each key can appear only once across all entries. There are no wildcard allowances. The report records each match separately. A ground exception identifies the first cell and a digest of every affected coordinate. A different loss of the same size still needs review. Describe intentional access changes in the PR.

## What is measured

The CPU fixture builds the four real scenes with the Performance preset. This check adapts the existing area probes, which remain useful for their own routes, ownership and appearance tests.

- [North Lanes](../scripts/coverage/northLanes.cjs) and [Dalí](../scripts/coverage/dali.cjs) supply the instance pairing and world transform methods. Match bark to foliage by source or backdrop index, with a position fallback. Check vertical and horizontal contact with 2 mm tolerance. Downward rays under each base and individual furniture foot test the centre where it lies on the base and the actual low vertices. A post can straddle a deck edge or rest on another object such as a masonry plinth. A mesh cannot support itself. A gap above 4 cm or a missing support fails. A metre grid limits which rays each triangle needs to test.
- [Coast](../scripts/coverage/coast.cjs) supplies the pre-batch furniture groups. [North alley](../scripts/check_north_alley.cjs) supplies the connected triangle method for material batches. Use component bounds and convex footprints with a 5 mm tolerance to discard distant pairs. Confirm contact with triangle crossings or containment, including older generated glazing, timber, shutters, terracotta sills and facade instances. Internal joints such as posts on their own fence plinth and named planting in its own planter are excluded from clashes. They still need support.
- Probe the centre only when triangles there occupy player height. Approach upright triangle faces along their normals, including the inner sides of bends. Subdivide long faces at 35 cm and deduplicate nearby probes in 12.5 cm cells by direction. Drive the actual Player inward from open starts. A walkable boundary alone is insufficient to report entry. For inherited objects, check the loader after leave, compare the walking map with a fresh load with inheritance disabled, then check that returning restores the original blocking.
- Adapt [#779](https://github.com/daveyboyc/villacana-venture/pull/779)'s grid and directed joins to today's walking boundary and fallback transfers. Flood from the normal H1 entry only. Test 40 cm edges both ways with `canStep` and intermediate `walkable` samples every 8 cm. Report lost cells and still-open or newly opened isolated cells separately. Gains elsewhere cannot cancel losses.

### How to interpret joints and occupied ground

FrontKit names its batches `front:<building ID>:<finish>`. The checker uses that ID to pair architectural parts with their own registry shell. It also recognises named parts under a `front:<ID>` or `building:<ID>` group. Internal joints are expected. For support, the checker splits the batch into components and follows actual contact (within 2 mm) from the shell or a supported part, including through brackets and tiles. A pair of detached parts touching each other still fails. Glazing and shutters remain obstacles for independent objects. A chair under the same parent stays separate.

The older [facade kit](../src/facade-kit.ts) puts balconies from many buildings in a single batch. For each instance the checker reverses the kit's 2 cm offset and checks whether the mount lands on a vertical face of the intersecting registry shell. A balcony pushed through another wall still reports a clash.

Columns and piers need support at the foot. The checker applies this rule to named columns and piers and to slender members in white masonry or wall batches (over 55 cm tall and taller than three times their horizontal span). A beam touching the head cannot carry them. A supported slab or plinth can carry them even within the same batch. The same 4 cm foot tolerance applies. Trim and lamp brackets can still attach from the side.

For seating, uprights starting in the bottom third of the longest leg's height supply a reference. A shortened leg still qualifies when its top and width match a reference leg within 2 cm and 3 mm respectively. Explicitly named legs and feet also qualify. This keeps raised feet in the test while excluding narrower arm slats.

Keep each potted plant in its own named group. The checker probes the base of the pot or saucer and takes a horizontal section of the container at each stem's starting height. Only a stem inside that section at or below the rim can rely on the pot. A displaced stem gets its own support probe even if the other stems are seated. The section assumes a convex container, as in the round and tapered pots.

The grid subtracts only cells newly occupied by free-standing objects before grouping losses. It checks real component geometry at player height, including the 23 cm shoulder clearance from `drawnClearance`. A pre-existing footprint, an overhead fitting or a wall across a lane cannot excuse a loss. Unexplained cells within a partly covered patch still fail. The flood runs on the actual walking map before this subtraction, so an open pocket cut off by a new chair still fails.

This is a sampled diagnostic. A narrow route can fall between grid lines. Fine gaps can fall between probes. Mesh contact can be intentional, including furniture tucked under a table. Keep the route walks and independent visual review. The inventory uses scene names, `walkSolid`, `footprintRadius`, tree metadata and known material batches. Use a named root per new piece and preserve its original children when batching. For a new kit with different names, an anonymous merged material, or a different tree representation, extend [the inventory](../scripts/faults/objects.mjs) and add a fixture. An individual leaf is not a solid hedge. The moving aerial patch is outside the static floor inventory.

## Calibration replays

Run the full survey for both [South Pool](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8217508188) and [covered passages](https://github.com/daveyboyc/villacana-venture/pull/807#issuecomment-8217548782). Pin the reviewed South Pool head even if the branch has moved. The passage replay uses the merged revision. Expect the isolated lawn beside the turret and the lost cells across the side lane at (−190, −3.2) to block.

```sh
git fetch origin refs/pull/805/head
south=7517007fd815e69ed389d9a44f7f2bdcb391fe16
npm run check:afterlight -- --base "$(git merge-base origin/main "$south")" --head "$south"
npm run check:afterlight -- --base 030d49a4^ --head 030d49a4
```

For the #806 replay, use a disposable checkout with the candidate checker and the original `scripts/faults/exceptions.json` from `504d3dc7`. The runner reads exceptions from the working directory. Run `npm run check:afterlight -- --base 030d49a4 --head 504d3dc7` and check that all 18 single-key entries match in `allowed.json` with zero new faults.

## Failed-head replays

Fetch the historical PR branches once if the commits are missing. These commands intentionally exit with status 1. Inspect `current.json` after each command, before the next run replaces it.

```sh
git fetch origin refs/pull/799/head refs/pull/798/head
npm run check:afterlight -- --region elena --base 39d2fdf74d0eb0d668112007ceeb2a3bc82ceff6 --head 1699cb409032e45ba581caa4eb28dc2d32a9c67f
grep -c 'elena crown dali-backdrop-tree/' layout-checks.local/faults/current.json
npm run check:afterlight -- --region coast --base f52a4ddbdbd0728f6529e7d8c289005c8a05f358 --head 862ea8e2109fd4a6178265c850cf1c68739f20d0
grep -c 'coast walk-through barraka-' layout-checks.local/faults/current.json
```

The #799 replay finds 29 floating broadleaf crowns. The #798 replay finds 40 walk-through pieces, including the menu stand near (19.33, 112.94). These are counts of the specified faults, not totals for the revisions.

## Merged-scene controls

Use the actual merge and its first parent so unrelated changes on main cancel out. Run each separately and inspect `current.json` before the next. These object-only replays still exit 1 for the findings below. They check specific placements and do not certify the entire scene.

```sh
npm run check:afterlight -- --region elena --base 74ab988 --head 920d6f1
npm run check:afterlight -- --region coast --base 920d6f1 --head 81cac04
npm run check:afterlight -- --region elena --base 2245232 --head 05657f8
```

| Merge | Expected controls | Findings remaining after the #810 review revision |
| --- | --- | --- |
| #799 | All 107 Dalí fence posts and five wire sections supported | 8 findings. Two D2 pieces meet Patricia planter 3 and one meets its bougainvillea. Two hedge pieces meet at a bend and palm 284 meets the hedge. Two road curb runs allow entry. At (−185.395, 86.022) near car r1-b2 the loader clears its block on leave, but walking stays blocked where a cold load permits it. |
| #798 | All four terrace rail runs supported | 21 findings. Three detached tree crowns and two chair feet with 10 cm clearance even at their closest corners. Eight chair/table contacts, three rail joints and five lounge table contacts with two sofas, two pods and the parasol. |
| #802 | The empty corner at (−161.448, 7.405) is walkable | 2 findings. A different NP4-white piece at (−164.260, 7.955) intersects both generated stucco and painted trim. |

The contact counts include possible intentional joints. Review them against the scene. No allowances were added for these historical comparisons. In temporary copies, lifting the Dalí post at (−226.497, 20.733) by 12 cm reported a 12 cm gap over the plinth. A solid planter on the paseo centreline at (−75.69, 202.94) cleared both the retaining wall and timber edge.
