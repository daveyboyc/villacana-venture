# Run log

One entry per coordinator run ([WORKFLOW.md](WORKFLOW.md)), newest first. Read the lessons before starting a run, and add
an entry at the end of every run, including one that failed or built nothing.

Write what happened, not what was hoped for. A lesson goes in the list only if it changes what the next run does. Change
or remove a lesson when a later run shows it is wrong, and say which run showed it.

## Lessons

None yet.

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

### 25 December 2026: the Calle Elena tunnel in the 3D model (elena)
- **Asked for:** bring the model's covered walkway up to the original Afterlight; later, notes 1, 5 and 6
- **Evidence:** twelve photos solved together (IMG_2203, 2255, 2459, 2518 to 2520, 2537, 2538, 2689, 2690, 2806, 2974) for shape
  and size; 2202, 2521 and 2811 for the court beyond. None shows the two east bay doors or fixes the distance to the 36 / 34 gates
- **Built:** walls, bays, doors, windows, arches, floor, steps, fittings and court beds in `data/elena_walkway.json`. Pull request from
  `claude/youthful-dijkstra-yioq8z`
- **Verifier:** two rounds, returned both times. Round 1 caught a stock yucca in the path, open kerb ends and a flat street face on
  the lane arch. Round 2 caught a slit under the walls beside that arch, flicker above it and kerbs missing from Layout, and
  refused the kerb measurement as circular. Round 3 approved it for appearance and structure, not placement, and found the
  house walls farther along still hanging
- **Checks:** see the pull request; the placement check fails and is expected to
- **Time:** one day, with breaks. Slowest step: renders without a graphics card, 20 to 60 seconds each
- **Went wrong:** the usage limit stopped the work and the second set of fixes had to be started again, because nothing had been
  committed. The builder's own views looked straight at the arch and missed the gaps at its sides; Dave's notes had shown them.
  Rendering from the notes' viewpoints also showed the house walls hanging 0.3 to 0.5 m over the lane, which both rounds missed
- **Left open:** ceiling 0.2 m low, gates about 3 m too near, east bay doors (photo requests); note 2, the planting beside the entrance

