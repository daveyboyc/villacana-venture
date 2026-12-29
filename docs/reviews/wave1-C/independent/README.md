# Independent tool review for #732

Detached checker 604024f7c7bc77b9b708169eae0345a42deaf101, against #731's tagged renderer served from the B build checkout. The report's sourceRevision identifies the checker. This PR changes two scripts only. There is no before/after visual change or new walking route to certify.

## Source and photo controls

Reviewed IMG_3135, 3136, 3146, 3147, 3149, 3152, 3153 and 3155 alongside data/juan_gris_pergolas.json. Timber over narrow tiled paths against white walls is supported. Hidden post details and exact measurements remain estimates, with unknown access. Four groups expect 9, 13, 7 and 9 tagged meshes respectively, including two posts in each. X3A and X3C are context views and do not establish that each pergola is visible on screen.

Compared Elena references 2520, 2537, 2459, 2800, 2286 and 2974 and Wave 1 A's H1/H2/H6/H9/H11/H12 midday frames. Tile thresholds, mat and arch, stair/ramp treatment, planting, sign and gate detailing remain distinct finish controls. Counting beam geometry does not establish Elena finish, access, collision response, occlusion or wider map coverage.

## Negative controls

The checker suite passed 5/5. A separate fixture instantiated the actual shared builder at siteY minus 0.54 m. All 38 parts passed, then omission, duplication outside the family group, 1.2 mm displacement, tilted or hidden supports, invalid owner, stale evidence, incomplete parts, false public access and collision errors were rejected. A matching authored replacement passed. See independent.txt.

## Independent browser extraction

Pass for this tool only. Chromium 156.0.8078.79 with Mesa, B a8581dae36cddacdf17b011b9bd536052247674c, local Vite port 4832. B's subsequent 581b5d77 adds evidence only. The first attempt hit a renderer crash during memory contention. The fresh run completed without page or HTTP errors.

    PILOT_BASE=http://127.0.0.1:4832/ PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/mesa-chromium node scripts/coverage/inheritance.cjs --allow-absent --out=baseline.json
    node scripts/coverage/inheritance.cjs --read=baseline.json

The first command passed with 38 tagged parts in Base Layout, 38 in Details and 0 in Afterlight X3C midday performance. The second command correctly exited 1 with all 38 missing parts. Adding --allow-absent on replay passed. See baseline.json for URLs, metadata and world bounds. B's four Details images show why the eligibility check cannot certify visibility from the walking camera, especially under the western overhang. D must pass default mode before claiming inheritance.
