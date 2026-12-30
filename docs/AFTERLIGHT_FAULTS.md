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

## Reading a failure

See the **afterlight-faults** Actions artifact or `layout-checks.local/faults/`. Each JSON file is local evidence. Leave these files out of Git.

- `current.json` lists the failures that block this PR. Keys include the build, rule, object name, world position in metres (x, bottom, z) and extents. A moved object and an overlap with a different neighbour get new keys.
- `existing.json` reports findings reproduced on main separately. These include intentional intersections, buried supports and unresolved old faults. A new missing support, collision or neighbour can still fail even if the other object was already on main.
- `stats.json` gives the two scene revisions, inventory and probe counts, reachable cells and open cells outside the entry component by build. A cell represents 0.16 m². Builds overlap at joins, so compare within each build.
- `allowed.json` lists the named exceptions that matched.

For an intentional placement or closure, copy **one exact key** from `current.json` into the array in [exceptions.json](../scripts/faults/exceptions.json). Give it a unique name and explain why it is intentional, with the evidence or decision for review. For example, a hypothetical entry would look like this.

```json
[
  {
    "name": "Display chair on the exhibition plinth",
    "id": "elena support display-chair@1,0.3,2~0.5x1x0.5 foot 1,0.3,2",
    "reason": "The chair is bolted to a 30 cm display plinth shown in the approved shop elevation."
  }
]
```

There are no wildcard allowances. A ground exception identifies the first cell and a digest of every affected coordinate. A different loss of the same size still needs review. Describe intentional access changes in the PR.

## What is measured

The CPU fixture builds the four real scenes with the Performance preset. This check adapts the existing area probes, which remain useful for their own routes, ownership and appearance tests.

- [North Lanes](../scripts/coverage/northLanes.cjs) and [Dalí](../scripts/coverage/dali.cjs) supply the instance pairing and world transform methods. Match bark to foliage by source or backdrop index, with a position fallback. Check vertical and horizontal contact with 2 mm tolerance. Downward rays intersect the rendered floor meshes under roots and bases, including individual furniture supports. A gap above 4 cm or a missing floor fails.
- [Coast](../scripts/coverage/coast.cjs) supplies the pre-batch furniture groups. [North alley](../scripts/check_north_alley.cjs) supplies the connected triangle method for material batches. Test turned component footprints and height ranges with 5 mm clearance against other placements, including older generated glazing, timber, shutters, terracotta sills and facade instances. Joints within an assembly and generated trim against its own construction are excluded.
- Test solid centres and sample along each footprint edge at most 35 cm apart. Drive the actual Player inward from open starts on that side. For inherited objects, check the loader after leave, compare the walking map with a fresh load with inheritance disabled, then check that returning restores the original blocking.
- Adapt [#779](https://github.com/daveyboyc/villacana-venture/pull/779)'s grid and directed joins to today's walking boundary and fallback transfers. Flood from the normal H1 entry only. Test 40 cm edges both ways with `canStep` and intermediate `walkable` samples every 8 cm. Report lost cells and still-open or newly opened isolated cells separately. Gains elsewhere cannot cancel losses.

This is a sampled diagnostic. A narrow route can fall between grid lines, and convex footprints can overstate contact on concave or decorative shapes. Keep the route walks and independent visual review. The inventory uses scene names, `walkSolid`, `footprintRadius`, tree metadata and known material batches. Use a named root per new piece and preserve its original children when batching. For a new kit with different names, an anonymous merged material, a new support surface or a different tree representation, extend [the inventory](../scripts/faults/objects.mjs) and add a fixture. An individual leaf is not a solid hedge. The moving aerial patch is outside the static floor inventory.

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
