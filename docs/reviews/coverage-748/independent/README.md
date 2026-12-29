# Independent check of #748 · PR #780

Reviewed detached b312d913b527e14542f3a1096ce5a977dd27520f against 6debd93d1111a1124a6a5e41143d7c9187d2daea in verify-748. No runtime changes under src, data or public. This is a tool review. It grants no placement, finish, public access or release approval.

## Fixture finding

The original eight tests passed on this revision. I added a separate in-memory check with one source and the aliases `thing` and `model:thing`. Two same-mode draws with the same producer, material, world transform and bounds and differing solely in these names produced one candidate, two distinct part IDs and no duplicate-part issue. The builder received this finding. The part seed used raw names. A corrected check must retain both observations, count one part and flag the duplicate. The built-in unregistered-producer, unresolved, registration deletion, repeated geometry, facade variant, batch ordering, drape and hook failure controls behaved as expected.

## Independent views

[Camera records](cameras.json) include requested and actual world positions, yaw, pitch, vertical FOV, time, Performance tier and filenames. I used Vite 5848 and system Chromium on Mesa software rendering. The original SwiftShader attempt stalled at the first canvas read and was stopped. Desktop captures use 520 × 292 pixels. Screen emulation is not physical phone testing. Camera jumps and walkable point queries provide no route verdict. Review originals by filename under `public/photos-ref/`. I used the full 1200 × 1600 files, not thumbnails.

| Controls | Evidence and limits |
|---|---|
| [H1](H1-midday.jpg), [H9](H9-midday.jpg), [H2](H2-midday.jpg) | IMG_2520, 2537, 2459. The tiled hall, central mat, arched exit between pots, separate raised door recesses and three white risers beside the red ramp are present. The smaller tiles and door fittings are less legible here. |
| [H12](H12-midday.jpg), [H11](H11-midday.jpg), [H6](H6-midday.jpg) | IMG_2800, 2286, 2974. Street tiles, lantern, planting, ramp left of steps, drain, white edging and onward opening are present. The photographed fan palms and planting around the north gate are denser. |
| [X3C](X3C-midday.jpg) | IMG_3131. Red barrier, striped bollard, verge and white plinth identify the approach. This view cannot see the western patios. |
| [H15](H15-midday.jpg), [H16](H16-midday.jpg) | IMG_2331, 2193, 2194, 2195, 2679. The split stone path, triangular lawn, lobed pool, metal ladder and surrounding houses read clearly. The glass bands, pool rails, climbing plants, shuttered fronts and patio detail are much less apparent. Retain these limits for local review. |
| [Juan Gris east](jg-east-midday.jpg), [west reverse](jg-west-midday.jpg), [patio](patio-midday.jpg) | IMG_3135, 3146, 3149, 3152, 3153 and 3155 show overhead timbers, white boundaries, grilles, brick paving, planters and climbers. The two opposite lane probes show beams but the planting and openings are sparse. The western patio probe sees bare ground, a lantern and a wall. The photos cannot resolve eight private patio interiors. Keep the patio estimates and pergola uncertainty. These are diagnostic positions outside normal movement, not route links. |

### Recheck

At 6b90de3f04c28b1b27f60799db63829dd234649b the same independent alias case gave one physical candidate, one unique part and one `duplicate-part` finding. All 11 fixtures passed with `node --test scripts/coverage/base-inventory.test.cjs` after giving the temporary index fixture a writable temp directory. The first sandboxed run had failed at `mkdtemp`. The update changed the ledger, index writer and its tests only. No camera or runtime changes. Captures started at b312d913 and continued across that tool-only checkout. Browser checks and photo comparisons are diagnostic samples. No before/after scene change is claimed.

The X3C region traversal found 38 distinct named pergola parts and no Juan Gris west patio family names. Golden light deepens shadows on H11, X3C and H15. All 12 desktop camera comparisons use the same poses in both lights. The three added Juan Gris probes are outside walkable positions. A name match alone says nothing about visibility or hidden alternative meshes.

### Saved-camera replay

Afterlight finished 24 desktop and 8 emulated touch captures with no page or HTTP errors. The portrait probes were [H15](H15-midday-touch.jpg) and [X3C](X3C-midday-touch.jpg). I also replayed #765–770 at their recorded 420 × 372 CSS viewport, position, reported angles and 78° lens, using DPR 1 instead of 3. These are saved note positions in midday light, not photo solves or proof of a repair.

* [#765](note-765-midday-touch.jpg) shows the planter end at the brown door beside the drains. [#766](note-766-midday-touch.jpg) and [#767](note-767-midday-touch.jpg) show breaks between low boundary ends. The intended openings still need a scoped evidence check.
* [#768](note-768-midday-touch.jpg) shows a sharp turf transition and the exposed underside of a step at right. [#769](note-769-midday-touch.jpg) shows a blank wall behind the parasol. [#770](note-770-midday-touch.jpg) shows smooth regular pool-apron tiles and no obvious shower from this angle. The named photographs do not fix a shower at this exact point. Keep the original notes open.


### Browser replay on 6b90de3f

[Independent sample](replay.json). I ran the audit's browser capture against the verifier's Vite server for all three Base profiles. My callback counted every group member and submitted only the Juan Gris pergola and western patio groups to the ledger. This is a targeted reproduction of the tool, not a second whole-site certification.

| Inspect mode | Observations | Facade kit placements | Pergola parts | Patio slabs | Furniture observations | Other patio detail observations |
|---|---:|---:|---:|---:|---:|---:|
| Layout | 7,183 | 0 | 38 | 8 | 0 | 0 |
| Desktop Details | 1,008,940 | 2,519 | 38 | 8 | 197 | 15,019 |
| Small Details | 1,004,954 | 93 | 38 | 8 | 197 | 15,019 |

All 59 runtime module registrations match the baseline list, with no additions or removals. The source scan included 13 areas and 687 reference rows. All three profiles reported exactly the 38 distinct pergola part IDs observed in the independent Afterlight traversal. Each of the eight inferred patio IDs had one slab per Base mode and separately named furniture and planted detail in both Details profiles. The detail totals count meshes and instances, including leaves. The `planting` bucket includes all non-slab patio members outside the furniture groups. It is not a count of individual plants. Every sampled patio observation resolved to the expected source.

The estimated eastern pergola and inferred first patio samples retain source hashes, unknown access and unset support and collision links. Note the first patio's candidate location falls in Dalí while the source declares north-lanes. Retain that cross-area uncertainty and check both sides for #756. The Afterlight probe found no named western patio family in the Elena region. Other representations and regional coverage remain for #751 and #756. The observed family gap and the incomplete detail visible in the captures stay open. No route, finish or placement verdict follows from this check.

The verifier did not run site-wide patrols, CI, release or deployment. The detached worktree stayed clean and `git diff --check origin/main...HEAD` passed.
