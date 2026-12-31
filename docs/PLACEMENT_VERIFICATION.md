# Placement evidence and the reference graph

`cites` means a source was used. `checked-against` records a render/photo diagnostic.
Only `placement-verified-by` records an approved horizontal placement within a
declared tolerance. None of these establishes the accuracy of an entire area.

The graph includes every model feature from the shared map inventory, including
features with no photo citations. IDs are `model:<feature ID>`; `featureId` retains
the data/registry ID used by tasks and checks. All edge endpoints must exist.
`public/reference-index.json`, area briefs, the map's copyable agent reference and
`scripts/find_reference.py` expose placement states and blockers.

## States and scope

| Placement state | Meaning |
| --- | --- |
| `unreviewed` | No complete measured packet and independent approval in this system. Earlier manual reviews may exist. |
| `incomplete` | A packet exists but lacks required evidence or approval. |
| `stale` | Model, renderer context, source or artifact bytes differ from the approved snapshot. |
| `disputed` | An unresolved discrepancy exists; this overrides positive comparisons. |
| `verified` | Current packet, measured placement within its stated tolerance and independent source-review attestation; no open discrepancies. |

`photoVerification` retains `matches`, `differs`, `incomplete`, `unchecked` or
`not-comparable` separately. One matching photo cannot hide a missing comparison
or a non-comparable source. A recorded `differs` creates a discrepancy even if a
later check says `matches`. Historical checks and earlier manual reviews remain.

Placement approval covers the represented horizontal points, not hidden property
boundaries, heights, materials, calibration or every rendered detail. For features
represented only by a centre or axis, this alone does not measure their width or
size: the comparison report and independent reviewer must assess those separately.
Do not call an estimated-camera comparison a calibrated photographic match.

## Measured approval (Dave, 2026-11-01)

A change to horizontal placement, including registry pool rings, building footprints
and prop positions, is approved without a human reviewer when all of these hold:

1. **Measured through the sources.** The changed edges or points are compared with at
   least two solved photo cameras (`data/photo_poses.json`, `solved`), or one solved
   camera plus the georeferenced aerial (`public/map/ground.json`).
2. **Within tolerance.** The rms residual on the changed edges or points is 0.3 m or
   less, the worst point is reported, and held-out points (not used to make the change)
   are reported separately. Larger residuals stay open as discrepancies.
3. **Reviewed by a second agent.** A different agent or session from the one that made
   the change inspects the overlays and full-size sources and records an approval in
   `data/placement_reviews.json` with `reviewer.kind: "agent"`, the residuals and the
   artifacts it looked at. The making agent never approves its own change.

Hidden boundaries and anything no source shows remain outside this approval. Heights need a height approval, below.

Record it as a review with `"method": "measured"`:

```bash
python3 scripts/placement_packet.py measured <feature ID> --task <task> --cameras ELENA-ROOF-2026-11-17.jpg [IMG_2358.jpg] [--aerial]
```

- `sources` lists every photo used or inspected, including all the feature cites.
- Each entry in `points` has its own `id`, a `use` (`changed` or `held-out`), `source`,
  `sourcePixel`, `identification` and `modelPoint`: a corner or end of the feature, never
  a point part-way along an edge, which could slide to hide a miss. A camera point also
  needs `planeY`, the known height it is measured on, and `planeBasis`. A held-out point
  may name another `modelFeature`.
- **Every changed corner is seen twice**, on the same plane: by two cameras standing at
  least 1 m apart, or by one camera and the aerial. Each corner must be within 0.3 m rms
  by itself, so good corners cannot hide a bad one. Held-out pixels, and repeat pixels of one
  corner, are at least 5 px apart in a source; two different corners may be closer.
- It resolves a placement report only if it measures every corner and inspects that
  report's own sources.
- The validator casts each pixel through the solved camera (or the aerial's bounds) and
  works out the residuals itself; the stated `residuals` must agree to 5 mm.
- Held-out points must be at least 0.5 m from changed corners and miss by no more than
  0.6 m rms. A camera's own held-out check (`rmsCheckM`) must be within 1.5 m.
- The approval goes stale when the feature, a source's pixels or a camera solution
  changes, not when a note, another feature or unrelated code does.

Arithmetic cannot tell that a pixel shows the claimed corner, that `planeY` is right or
that a camera was solved fairly. The reviewer opens the photos and checks those.

## Height approval (Dave, 2026-12-25)

Approves one numeric height of one feature, such as `lift` or `raise`. It never approves where the feature stands: the
placement stays `unreviewed`, and an outline, shared value or nested height changed with it still needs its own approval.

| Field | What can show it |
| --- | --- |
| `lift`, `ground` (level surfaces) | The laser survey at three or more spots 1 m apart, or two solved cameras |
| `raise`, `raiseStart`, `height`, `rise` (walls, kerbs, things that stand up) | Two solved cameras at least 1 m apart. The survey does not see them. |

1. Commit the change. List the spots and the surface each one measures, then measure them before and after it:

   ```bash
   python3 scripts/height_evidence.py write <feature ID> spots.json docs/reviews/<task>/heights.json
   python3 scripts/placement_packet.py height <feature ID> --task <task> --fields lift [--cameras A.jpg B.jpg]
   ```
2. Fill in the points. Every spot is used once per source, and different spots are at least 0.5 m apart.
   - `changed` spots lie on the feature and must each move by the field's full change, to 0.03 m. Measure a tapered wall's
     `raise` and `raiseStart` at their own ends. A spot serves one field. If two fields move the same surface, this approval
     cannot separate them.
   - `held-out` spots (at least two) lie on another feature that did not move. Every source behind the change needs one.
   - A camera point gives the pixel of the top and of a foot beside it (within 1 m) that did not move, so an error in the
     camera's own height cancels. The top stands at least 0.1 m above the foot, the two pixels are 5 px or more apart, and
     each ray passes within 0.3 m of its spot. The camera's own held-out check must be within 1.5 m.
   - Give a field that was not there before `was: null`, the `default` height the model drew without it, and `defaultBasis`,
     the code that sets it.
3. **The survey needs `reference` spots:** at least three, on unmoved surfaces, spread over 2 m or more. Its zero is not the
   model's, so it is taken from them. Reference and held-out spots lie within 10 m of the change. Use the surface a visitor sees
   and the feature meets, such as the lane's tiles. The ground sheet is refused, for feet too: it is drawn up to 0.3 m under the
   paving. On the Elena lawn path it made a correct height look 0.27 m wrong; the tiles beside it put it within 0.02 m.
4. A different agent runs `python3 scripts/height_evidence.py check docs/reviews/<task>/heights.json`, opens the full-size
   photos and records its approval as for a measured approval, after checking each pixel, that every named mesh is the
   feature claimed (a spot may lie up to 1 m off its outline), that spots are spread along a long feature, and any `default`.

It passes only when each field is within 0.15 m rms and 0.25 m at every spot, held-out spots are within 0.25 m rms, and the new
height fits at least 0.05 m better than the old. The validator recomputes all of this; stated `residuals` must agree to 5 mm.
The approval goes stale when the feature, a source or a camera changes, and cannot resolve a placement report. An open
report or stale record on the feature blocks it, and it can supersede only another height approval. Changing a height also
makes an existing measured approval of that feature stale, so its outline must be measured again.

The check trusts the evidence file's drawn and surveyed heights; only the reviewer's `check` run proves them. It cannot tell
that a reference surface was itself drawn at the right height, so say in `limitations` what the height is relative to. Some
`ground` values are text, and `raise` in the `ground_plan_*.json` files is a level surface the survey rule does not accept yet;
neither can be approved this way.

## Afterlight detail photo estimates

[David's standing decision, 30 December 2026](https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8213330420)

> Yes, approve best photo estimates for the South Pool changes and for future detail work, including new items, as long as an independent reviewer checks them against the photos. Correct them later.

Use this path for a changed or newly added Afterlight detail when the photographs support the design but leave its exact placement uncertain. Keep the feature **estimated** and retain open findings and the request for field correction. Independent acceptance lets this precise change pass the PR comparison. Placement stays `unreviewed` or `disputed`. No `placement-verified-by` edge, measurement, task completion or area certification follows.

### Builder

Append one record per feature to `photoEstimates` in `data/placement_reviews.json`. Omit `reviewer`. See the `l3-805-` records for examples.

- Give the record a unique `id`, the full `feature` ID, your `builderSession`, `scope` of `afterlight-detail` and the exact decision URL above in `decision`.
- Record the visible anchors in `basis`, compare the candidate render with the photos in `comparison`, and name the remaining uncertainties in `limitations`. Include all the feature's catalogued photos in `sources`, keyed by photo ID with snapshots from `measured_sources`. Use the full images.
- Set `status` to `awaiting-field-correction`. Name an open request in `data/photo_requests.json` in `correctionRequest`. Include the sorted IDs of open discrepancies for this feature in `openFindings`. Keep `data/confidence.json` at `estimated` with a reason.
- Use the base inventory's `featureDigest` for `was` (literal `new` only for a new ID), and the candidate inventory's `featureDigest` and `modelDigest` for `now` and `modelDigest`. Rebuild each inventory from its own checkout. Generated indexes on the branch can lag behind the data. Leave generated files out of the commit.

The gate requires area data consumed by Afterlight. Retirements, registry changes, visit boundaries and unowned inputs remain outside this path. Keep formal placement reports and prior approvals intact. A stale or incomplete placement review cannot be replaced by an estimate. A pending packet blocks the estimate path. Preserve merged records unchanged. Later changes need fresh evidence.

### Independent reviewer

1. In a **separate session**, check out the exact proposed head detached, make your own renders and inspect every full-size source before reading the builder's comparison. Check that the feature is eligible detail work, that its identity and anchors are credible and that any mismatch and correction request are specific. Leave a doubtful record unsigned and report the problem.
2. Run `python3 scripts/placement_packet.py estimate-digests`. Each line gives the pending record ID, its digest and the required photo IDs. For each accepted estimate add a `reviewer` object to that record only. Supply your own session identifier, `independent` set to true, `decision` set to `accept-estimate`, the actual UTC date in `checked` (YYYY-MM-DD), that record's `packetDigest`, and a `checks` object mapping **each** source ID to your own observation of the render against that photo. Include obscured or conflicting evidence. A single blanket approval cannot cover other records.
3. Run `python3 scripts/test_placement_verification.py`, `npm run build` and `python3 scripts/check_placement_changes.py --base origin/main`. Record the review in the same PR, committing only the authored review file. The gate checks session separation and evidence freshness. The coordinator checks the actual independent session and the final head. Any push requires a fresh exact-head verifier pass before merge.

When the requested view or measurement arrives, correct the data and use the appropriate placement or height review. Keep the historical estimate.

## Owner-approved estimate (David, 2026-12-29)

David can accept a named change at the best photo estimate when the photos cannot measure it. Agents cannot. The record goes in
`ownerEstimates` in `data/placement_reviews.json` and needs:

- `decision`: David's words, the date and the GitHub comment that records them.
- `features`: only the ones the decision covers, each with the feature's digest before (`was`) and after (`now`) the change.
- `basis`, `limitations`, `status: awaiting-field-correction` and `correctionRequest`, the photo request that would settle it.

The decision and its exact changes must also be registered in `OWNER_ESTIMATES` in `scripts/placement_verification.py`. A record that
is not there, or that lists other changes, is rejected, so one decision cannot be reused for another feature. Adding an entry is a
policy change: the verifier checks it against David's comment.

An estimate never covers a retirement. A `retired` feature still needs its `retired.review` by a second agent, below; recording that
review does not count as a new change.

The PR check accepts exactly that change. A later edit, another feature in the same file, a new feature or a different base still
fails. The placement stays `unreviewed` or `disputed`, never `verified`, open reports stay open, and the record cannot be deleted
or rewritten. The verifier opens the cited comment, because the check cannot read it. When the photo or tape measurement arrives,
correct the feature through a measured or full approval.

### Original visit boundary · #791

[David's decision](https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005) covers the first use of the existing #783 overlay as a movement limit. The base revision excluded the overlay from model fingerprints. For this one transition, `was` is the SHA-256 of the base revision’s actual `data/walkable_boundary.json` bytes and `now` is the ordinary feature digest for `walkable_boundary.json:walkable-boundary`. The checker reads the old file from the base checkout. An absent source, a different base file, an existing model entry, another feature or a later edit cannot use this approval. Other estimates still require an earlier model feature digest.

Check the [source comparison](reviews/walkable-boundary/placement/comparison.md), all five open questions, the owner comment and the one registered digest pair during review. Keep placement unverified and the field request open.

### First registration · Elena 25 tunnel · #837

[David's approval](https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8251637712) of 31 December 2026 covers the estimated Elena 25 passage and its two Elena-side patios, which main did not have. [A second approval](https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8253607524) the same day moved its name sign clear of the arch, and the registered digest is that version. It replaces the 30 December approval of a shorter hall. David also [allowed the checker to accept it](https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8250586413) for this feature only. For this one record `was` is the literal `new`. It passes only while main has no `elena_25.json:elena-25-mouth` and the feature digest is exactly the approved one. No other record or feature can use `new`, and later changes to the tunnel need their own approval. Keep placement unverified and both field requests open.

## What the PR check asks for

`scripts/check_placement_changes.py` compares each feature's own record, plus the
shared values in its file and any same-file feature it names, with the base branch.

| What changed | What it needs |
| --- | --- |
| Nothing in the feature; a neighbour or shared renderer code changed | Nothing. The check prints a `NOTE` naming the renderer files: feature data cannot show whether code moved something, so the reviewer compares before/after renders. |
| Only its looks (`planting`, `species`, `material`, `colour`, `color`, `flowerColour`, when the value is a plain word; a `planting` object also holds heights and positions) | An `appearance` record in `data/discrepancies.json` whose independent review is `accepted` (`docs/ACCEPTANCE_STANDARD.md`). |
| Changed or new Afterlight detail covered by David's standing decision | A current [independently checked photo estimate](#afterlight-detail-photo-estimates) for that exact change can also pass. The placement remains unverified. |
| Its outline or any other field, or it is new | A current placement approval. A measured approval covers `ring` and `points` only, and must measure every corner that moved or was re-joined. A height needs a height approval of that field. An opening or shared value changed with it still fails. |
| It was removed | Not accepted. Keep the record and mark it `retired`. |
| It was marked `retired` and nothing else about it changed | A `retired.review` by a second agent, below. |
| Records were reordered or moved between lists | Not accepted: some renderers read lists by position. Add new records at the end. |
| A model input no listed feature owns, such as `terrain.json` | A task added or changed in the PR that declares the affected features, each with a current approval. A measured approval does not count here: it covers one outline. |

A pool or house correction (`pool_ring_corrections.json`, `registry_corrections.json`) passes with the
measured outline it corrects. A pool's `deck` in `skeleton.json` does not: a rebuild that changes a deck
needs its own declared review, because the deck is a second outline that the ring's points do not measure. The same goes for
the `openPatio` a rebuild writes for a part-roofed house.

For a new feature, a `NOTE` lists the fields its approval does not cover, such as height.
Features without a record of their own (all of `jorge_lane.json` and
`elena_junction_details.json`, for example) are still judged on their whole file.

### Retiring a feature that is not there

When photos show that a modelled feature is a duplicate, or never stood there, keep its record as a
tombstone and stop drawing it:

```json
"retired": {
  "date": "2026-12-24", "author": "builder-id", "why": "What the photos show instead.",
  "by": ["file.json:feature-that-shows-the-real-thing"],
  "review": {"reviewer": "a-different-agent", "decision": "approved", "date": "2026-12-24",
             "sourcesInspected": ["every photo the feature cites"], "snapshot": "retirement_snapshot(record)",
             "findings": {"path": "docs/reviews/<task>/findings.md", "sha256": "..."}}
}
```

`retirement_snapshot` in `scripts/placement_verification.py` binds the review to the record as it stood.
The renderer, the map and collision must all skip it; the check cannot see that, so the reviewer looks in
Inspect. Its citations and notes must be the ones already on the base branch, and a reviewed retirement
cannot be rewritten. The features named in `by` must still stand. An open report about where the feature
stands does not stop a retirement, so the reviewer reads it first. A missing photo is not a reason to retire something: the reviewer needs evidence that it is not there.

`NOTE` lines list the fields that changed. They are for the reviewer and are never an approval.

## Before changing geometry

1. Read the area brief and contact sheet (`reference/contact-sheets/<area>.jpg`). Inspect each relevant source at
   full size. Identify the subject from content; GPS locates the camera. Record
   blur, cropping, obstruction, uncertain identification and what each source can
   and cannot establish. Add relevant sources to the feature's evidence.
2. Establish the common frame: `map-metres-east-south`, +x east and +z south.
   Register identifiable ground landmarks across the area using one global
   transform. Reserve independent landmarks for validation. Distinguish ground
   walls from projecting roofs/balconies; separate registration residuals from
   actual model discrepancies. Never warp images locally to hide disagreements.
3. Save a labelled footprint/path/pool overlay and a source-versus-current-render
   comparison. Record feature IDs, observed differences, metre estimates,
   uncertainty, confidence and proposed corrections. Keep concealed boundaries
   unresolved. Inspect maps/photos independently before accepting a correction.
4. Correct only confirmed discrepancies. Keep shared map, 3D and collision inputs
   consistent. Establish horizontal layout before refining heights or decoration.
   Then create the final current-model packet below and obtain independent review.

## Creating a packet

Declare affected raw feature IDs in the task's `features` list. Prepare a template:

```bash
python3 scripts/placement_packet.py template barraka_boardwalk.json:barraka-sign-planter --task barraka-planter-placement > /tmp/placement-packet.json
```

This populates current fingerprints and required source IDs, **not measurements or
approval**. Complete the packet and add it to `data/placement_reviews.json`'s
`reviews` array. The validator requires:

- A known task, author, date, common frame, stated limitations and tolerance
  greater than zero and at most 2 m. Choose a tighter tolerance where justified;
  2 m is a ceiling, not a default or a claim of survey accuracy.
- Exact model, renderer context and source snapshots. Public photo pixels and
  metadata, aerial pixels and bounds are hashed. Private references require a
  full immutable Git commit in their `sourceRevision` tag. CI validates this pin;
  the independent reviewer must inspect the actual private pixels at that revision.
- Existing, SHA-256-bound public-safe `overlay`, `comparison` and `render`
  artifacts. `render` must be a PNG/JPEG at least 320×200. A software PASS file is
  not a render. Keep private imagery and credentials out of this public repo and
  link private comparisons from public-safe reports; Google imagery may be included
  with credit (AGENTS.md).
- One assessment per cited source plus `map:ground`, specifying `supports`,
  `limited` or `unusable`, capabilities and limits. Photographs need camera status
  and `consistent`, `differs` or `not-comparable` comparison. A claimed calibrated
  camera needs a hashed calibration artifact. `differs` blocks approval.
- A registration source and one six-value transform `[a,b,c,d,tx,tz]` mapping
  pixels `(u,v)` to `(a*u+b*v+tx, c*u+d*v+tz)`. `georeferenced` must use the actual
  aerial pixel dimensions and `ground.json` bounds. Other identified aerial/map
  sources permit only rigid or similarity registration, without shear/reflection.
- At least three non-collinear controls and two distinct held-out landmarks,
  spanning at least two actual model features. Every landmark identifies a
  physical corner, source pixel, transformed source point, actual model vertex,
  uncertainty and identification basis. Reusing a control with another label is
  rejected. Pixels must lie inside the inspected aerial. Residual distance
  **plus uncertainty** must fit the tolerance.
- `measurements` covering every represented feature vertex/point, with source
  pixels, transformed source points, actual model points, identity, measurement
  basis and uncertainty. Every distance plus uncertainty must fit the tolerance.
  A single centre cannot approve a represented outline. If corners are concealed,
  leave the placement unapproved and document the limitation.

After the author completes the packet, an independent reviewer inspects the actual
maps, full-size photos, overlay, current render and comparison report. Compute the
author packet digest with:

```bash
python3 scripts/placement_packet.py digest /tmp/placement-packet.json
```

The reviewer supplies a different identity, `approved`, date, this exact
`packetDigest`, every required `sourcesInspected`, and a hashed public-safe review
record. Edits to the author packet invalidate that approval. Do not manufacture a
second reviewer identity or approve from implementation/tests alone. If an
independent review is unavailable, leave the PR and placement unapproved.

This validator checks records, arithmetic, references and hashes. It does not
inspect image content, authenticate reviewer identities or prove that measured
points identify the claimed physical corners. Actual source inspection and PR
review are essential. A raster file header is not proof of a truthful render.

## Discrepancies, history and completion

Keep individual reports in `data/placement_reviews.json`'s `reports` array: stable
ID, feature ID, reporter, concrete discrepancy notes, identified sources, optional
public-safe evidence path, status and follow-up task. The Barraka sign planter is
`barraka-planter-position`; its current estimated `[35,122]` has not been replaced
with another guess. The existing middle-pool photo disagreement is also retained.

An unresolved report needs an unfinished follow-up task. To resolve it, a fresh,
valid, same-feature independent packet must explicitly list the report ID in
`resolves`; the report must name it as `resolutionReview`. Closing the task,
changing a status or adding a later positive photo check cannot resolve it.
Retain old packets; use a valid same-feature newer packet's `supersedes` list to
replace them. Self/cyclic and cross-feature supersession is rejected.

New geometry tasks cannot become `done` without declared features and current
placement approval for all of them. Frozen historical completions retain their
history but receive no automatic placement approval. Tooling/audit completion is
exempt; this does not exempt their geometry edits from the PR change check.

```bash
npm run build
python3 scripts/test_reference_index.py
python3 scripts/test_placement_verification.py
python3 scripts/check_placement_changes.py --base origin/main
python3 scripts/placement_packet.py status barraka_boardwalk.json:barraka-sign-planter
```

The **Evidence graph / placement-evidence** PR workflow rebuilds both graphs from source,
checks evidence outside the [bot output list](WORKFLOW.md#shared-indexes) for uncommitted changes, runs policy tests and rejects changed geometry without
current placement approval. It also rejects deletion/reassignment of discrepancy
history, removal of original discrepancy sources, and rewriting earlier placement
packets, even when no geometry file changed. Follow `docs/HANDOVER.md` for all
software checks too.
Treat this check as required before merge; whether GitHub enforces it as a branch
protection rule depends on repository settings. This workflow does not configure
branch protection or authenticated reviewer approval.

Fingerprints deliberately invalidate reviews conservatively after shared renderer
changes. Pure UI modules and descriptive/citation-only JSON edits are exempt.
For helper changes without directly identifiable model changes, declare affected
features and review them in the new renderer context. Deleting a feature's
record always fails; retire it instead. Do not bypass the gate by deleting reports or loosening the policy.
