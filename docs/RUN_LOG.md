# Run log

One entry per coordinator run ([WORKFLOW.md](WORKFLOW.md)), newest first. Read the lessons before starting a run, and add
an entry at the end of every run, including one that failed or built nothing.

Write what happened, not what was hoped for. A lesson goes in the list only if it changes what the next run does. Change
or remove a lesson when a later run shows it is wrong, and say which run showed it.

## Lessons

From run 1 (25 December 2026):

- **Search the photos before calling a note unprovable.** Use camera position and heading, then look at a contact sheet. The
  photos that settled this one, IMG_3167 to IMG_3170, had no useful titles or tags.
- **Say "NOT BUILT" in the title of a claim.** The first draft was marked ready and merged while it held only photo notes. A
  description saying "do not merge" was not enough.
- **After adding a walkable terrace, rebuild the ground under it** (`scripts/lidar_check.py grid` with a tight `--box`), then
  set its height. The laser survey reads a raised patio as ground.
- **The builder runs `npm run test:layout` before handing over.** GitHub does not run it, so a green pull request can still
  fail it. If it fails away from the work, run it on plain `main` before looking for the cause.
- **Look at Afterlight in the first round.** It paints some of the 3D model's data files, so a new surface can turn up there
  on its own.
- **After any fix to a shape, look again at everything it touches.** Each round's worst fault was made by the work itself, and
  the second passed every automatic check.
- **Read what a red placement check names before acting on it.** If `main` moved while the checks were starting, it can blame
  the pull request for someone else's change. Merging `main` again clears that.
- **Commit and push after each stage.** The usage limit stopped the builder twice.
- **Merge `main` once, just before the last checks.** With several sessions merging, the generated files conflict every time.

## Entry format

```markdown
### <date>: <piece> (<area>)
- **Asked for:** the note, fault or list item
- **Evidence:** photos used, what each settled, what none of them shows
- **Built:** features added or changed; pull request
- **Verifier:** rounds, verdict, what it caught that the builder missed
- **Checks:** passed, failed, not run
- **Time:** start to finish, and the slowest step
- **Went wrong:** wasted work, wrong turns, tools that failed
- **Left open:** what still waits, and for whom
```

## Entries

### 25 December 2026, run 1: raised patio beside the Elena gateway (elena, north pool side)

Supervised trial. Parked after two rejections; nothing merged into the model.

- **Asked for:** Dave's note `2026-12-23T12-22-14Z_elena-north_9v5v`: an enclosed patio, with large double doors from the
  ground where the windows are.
- **Evidence:** IMG_3170 settled the curved planter, the three steps and the glazed doors beside the gateway. IMG_3169 and
  IMG_3167 settled the second pair of doors, the long wall and hedge, the windows above, and that there is no balcony.
  IMG_2207 settled the furniture. No photo settles the patio's west end. None of the ground cameras is solved, so
  every position and height is an estimate.
- **Built:** `north-pool-gateway-patio`, `north-pool-gateway-planter`, two arched double doors, paving, windows and a climber,
  on `claude/elena-raised-patio` (#503). #499 was the first claim.
- **Verifier, round 1: rejected.** Stray paving in Afterlight, a second opening without its stone steps, and an old hedge
  through the new wall. The builder had reported the second and missed the other two.
- **Verifier, round 2: rejected.** Nearly everything from round 1 was fixed, but the reshaped planter made the patio floor draw
  over the main steps: the floor outline has a zero-width spike at (-163.12, 25.54), and `floorRing()` in
  `src/raised-terraces.ts` fails on it. It is a drawing fault and needs no new photo.
- **Checks, on e846b2a8:** build, types, references and geometry check pass. Placement red, 56 lines, mostly neighbours that
  share a data file. The layout test stops at a middle pool fault that is also on `main` (from #504, repair in #508); with only
  that check skipped in a throwaway copy, the rest passes. The layout test also caught the steps and floor disagreeing in
  round 1. None of these checks sees the round 2 fault.
- **Time:** 13:55 to 00:09 UTC, of which about 2 h 50 min was work and the rest waiting for the usage limit, twice. The
  allowance was shared with other work. Slowest steps: verifying, about 48 minutes then 14, and the second round of fixes,
  about 50. Renders: Layout 15 to 30 s, details 40 to 170 s, Afterlight about 55 s to load and 50 s a view.
- **Went wrong:** the builder skipped the ground rebuild and the layout test the first time. The coordinator set up the
  verifier's folder over an old one, and ran one page test without a build. A placement check gave a false alarm twice.
- **Left open:** the floor over the steps, and Dave's decision on a third round. Then the west end (a photo request,
  `north-pool-gateway-patio-west`, is on the branch), the gates and the gateway's position, the doors' recess, and building the
  patio in Afterlight.
- **Pace:** one small piece used up the limit twice, so every three hours is too often. Start with one piece a day at most.
