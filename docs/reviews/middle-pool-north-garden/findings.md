# Retiring the second copy of the north patio wall: independent check

Reviewer: middle-pool-verifier-511, 26 December 2026. I did not make the change.
Feature: `raised_terraces.json:middle-pool-curved-hedge-patio`. Compared: main and fdd4366.
The main renders are of 5b9cab0; the record and the terrace and ground-plan files are the same at 4a5047c, main now.

**Approved.** The curved wall and hedge near (-123, 80) duplicate `middle-pool-north-terrace`.

## Photos, viewed at full size
- **IMG_2341** (the only photo cited): a low curved white wall beside the stone path, a strip of bare soil,
  a clipped hedge, then two dark leaning trunks close behind it. Beyond them are bougainvillea over an arched
  porch, a tall block hedge, slatted chairs, a closed parasol and a tiled patio with lawn in front.
- **IMG_2505, IMG_2679**: the north wall from the east. The same wall, hedge, two trunks, bougainvillea, porch,
  block hedge, chairs and closed parasol stand in the same order. So IMG_2341 shows the north wall.
  Both photos also look across the place where the copy stood, behind the low path hedge. It is open mown
  lawn up to the patios, with no second wall or raised bed.
- **IMG_2193, IMG_2194**: from across the pool. One white wall, ending west of the opening with the stone
  floor. East of it there is only the low path hedge, which hides most of the ground behind, so these two
  agree but do not settle it alone.
- **IMG_2714, IMG_2331**: the west end of the north wall and the gate. They do not show the copy's place.
- The aerial (Esri World Imagery, shifted 1.1, -1.1 m) shows open green near (-123, 80).

## Model, before and after
- **Inspect:** Layout, Details and Afterlight of fdd4366. The copy is gone and nothing is left floating. Lawn
  covers its place. An earlier commit, f00ba16, let a generated wall, bushes and an arched gate appear there;
  at fdd4366 they are gone too.
- **Map** (`/?view=map`): the copy's floor, faces and ends are drawn on main and not at fdd4366. It is also off
  the Patio walls layer.
- **Collision:** the terrace list used for solid rings no longer includes it.
- **Confidence overlay:** not on it.
- **Record:** identical to main apart from `retired`.
  Snapshot 86c4e27d6ffaa060047ae4c8b0b3055c6c29eee8bf4f9ebd12bd1c9125cdfcbb.

## Limits
- This approves a removal only. No position, level or measurement of the north wall, lawn or patios is approved.
- No camera was solved. IMG_2341 was placed by matching landmarks; its GPS is about 47 m off.
- The optional Photo coverage layer still outlines the copy, from the older `public/photo-coverage.json`.
- Walk was not checked. Collision was read from the solid outlines, not by moving through the spot.
