# Start here: picking up the work in any agent

For Codex, Claude Code, Cursor or a person starting with only this repository. Nothing needed to carry on lives in a chat.
If you find something that does, write it down here or in [STATUS.md](STATUS.md).

## Read, in this order

1. [AGENTS.md](../AGENTS.md): the rules, and what Dave has already decided. Codex reads it by itself; Claude Code reads it
   through `CLAUDE.md`. Change rules only in `AGENTS.md`, and only when Dave asks.
2. [STATUS.md](STATUS.md): what is being worked on, what is next and what was left unfinished.
3. [WORKFLOW.md](WORKFLOW.md): how a piece is picked, claimed, checked and merged.
4. [ELENA_STANDARD.md](ELENA_STANDARD.md): what "finished" looks like, the order of areas, and the builder and verifier instructions.
5. The brief for your area, `refs/areas/<area>.md`, then its photos at full size in `public/photos-ref/` and `reference/`.

Then look at the open pull requests. A draft is someone's claim, and its description says what is left. If nobody has
pushed to it for a day, carry it on from its own branch instead of starting again.

## Set up

Node 22 and Python 3.12 or later. Leave out the `gh-pages` branch, which is several gigabytes:

```bash
git clone --single-branch https://github.com/daveyboyc/villacana-venture.git
cd villacana-venture
git config --add remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'     # see everyone's branches...
git config --add remote.origin.fetch '^refs/heads/gh-pages'                    # ...except the published site
git fetch origin
npm ci
python3 -m pip install Pillow==11.3.0
npx playwright install --with-deps chromium
npm run build
npm run dev          # http://localhost:4731/afterlight and /base
```

These steps need internet access. Where an agent works offline, as Codex cloud tasks do by default, put them in the
environment's setup script. If the machine already has Chromium, skip the Playwright line and set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE` to it.

No secret keys are needed to build, test or publish. Laser survey checks also need
`python3 -m pip install numpy rasterio pyproj matplotlib` and `python3 scripts/lidar_check.py fetch`.

## Where Afterlight's code is

`src/pilot/` is Afterlight. The rest of `src/` is Base, the 3D model. Shapes shared by both are in `data/`.

| Folder in `src/pilot/` | What it holds |
|---|---|
| `scene/` | Calle Elena, its tunnel, the north and middle pools, and what all areas share: walls and roofs (`architecture.ts`), planting (`foliage.ts`), and `world.ts`, which puts them together |
| `areas/MP1`, `MP2`, `S1` | Middle pool: patios, north garden, house fronts; its frontage; its south gate towards Patricia |
| `areas/W1`, `E1` | Cervantes, west to Dalí and east to Alberto |
| `areas/W2`, `E2` | Calle Eva, west and east, with Teodoro |
| `areas/D2` | Calle Pintor Dalí and the Patricia footpath |
| `areas/J2` | Calle Jorge and Guillermo |
| `areas/L3` | South pool |
| `areas/P2`, `B3` | The paseo, and Barraka and the beach |
| `areas/X3` | Pintor Picasso and the car park |
| `render/materials/` | Plaster, paving and other surfaces. `stucco()` in `surfaces.ts` is the white wall everywhere |
| `joins.ts` | Where one part of the resort leads into the next |

`docs/reviews/pilot/area-queue.csv` lists every code, including areas not started (`M3` main pool, `N4` north lanes).

Two things that catch people out:

- **Planting is random but repeatable.** `foliage.ts` and `architecture.ts` draw from one seeded sequence, so removing a
  plant in the middle moves every later one. Drop it with `checkpoint()` or `discardPlant()`, and add new planting last.
- **Shared code has one editor at a time.** Check that no open pull request touches the same file.

## Look at it, and compare it with the photos

An address opens on an exact spot: `/afterlight?cam=H16&t=midday&pose=-133.8,86.6,248,8`. `cam` is a named view, `t` the time
of day, and `pose` is x, z, compass bearing and upward tilt in metres and degrees (x runs east, z south).

```bash
node scripts/afterlight_views.cjs --out=/tmp/views pool="cam=H16&t=midday&pose=-133.8,86.6,248,8"
```

This starts its own server and saves a picture. Allow about two minutes a view without a graphics card.

## Before opening a pull request

```bash
python3 scripts/build_confidence.py          # after editing data/confidence.json
python3 scripts/build_references.py          # refreshes the generated indexes; commit them
python3 scripts/build_references.py --check
npm run build
node scripts/check_afterlight_walks.cjs joins                # or no name, for every walk
git fetch origin main:refs/remotes/origin/main
python3 scripts/check_placement_changes.py --base origin/main
```

If the 3D model changed, also run `python3 scripts/geometry_check.py` and `npm run test:layout`. GitHub runs neither the
layout test nor a photo comparison, so those are yours to do. If generated files clash when merging `main`, take either
side and run `build_references.py` again.

## Checking, merging and publishing

- **The checker must not be the builder.** Any fresh session counts: a second Codex task, a Claude agent or a person. Give it
  the verifier instructions in ELENA_STANDARD.md and the commit, not the builder's notes. Codex and Claude can check each other.
- **Merging** follows AGENTS.md. Dave's standing permission is written there, so it holds in any tool: merge on green, or with
  only the placement check red when every limit listed there is met.
- **Publishing is automatic.** GitHub builds each pull request at `/pr-<number>/afterlight`, and `main` at `/afterlight` a few
  minutes after a merge. Neither depends on which agent did the work.
- **Tell Dave** in plain words, with a link that opens on the finished piece.

## Before you stop

Push your branch, even if the work is unfinished. Put what is left in the pull request's description and in STATUS.md. A
usage limit can end a session without warning, so do both as you go.
