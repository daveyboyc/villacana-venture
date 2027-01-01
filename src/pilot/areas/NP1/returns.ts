import { terraceEdge } from "../../../raised-terraces";
import { frameFrom, toLocal, toWorld, type Frame, type P2 } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { wallPanel } from "../../util/solid";
import { plasterWall } from "./forms";
import { bays, floor, inward, moved, notch, patio, pier, plantedRuns, planter, skin, stairFrame, wallTop, westBed } from "./plan";

/** Inferred limewash details within the existing NP1 wall strips. IMG_3170
 * keeps the front smooth and white. Don't put masonry across a stair mouth. */
export function finishReturns(white: MeshBuilder) {
  // Seat a rounded lip beneath the existing crown, following the same
  // mitres through the bend. The overhang comes from the terrace record.
  function lip(t: typeof patio, line: P2[]) {
    const { coping } = t.face, side = inward(t);
    const outer = moved(line, -side * coping.overhang);
    const y = wallTop(t) - coping.height - .012;
    plasterWall(white, outer, .09, y, wallTop(t) - .004, side);
    white.horizontal([...outer, ...moved(line, side * .04).reverse()], y, false);
  }
  const [long, short] = plantedRuns(patio);
  long[0] = toWorld(stairFrame, .025, pier.across);
  lip(patio, long);
  lip(patio, [...short, westBed.outline[1]]);
  // Leave the original rounded termination against the gateway wing.
  // Its closing edge and first three facets meet the painted gate wall.
  lip(planter, planter.outline.slice(3, 32));

  // Narrow white edge finish on the existing closed end, from the hedge
  // back to the gallery. Keep the limit of the patio and drop beyond it.
  const end = terraceEdge(patio, notch.edge + 3);
  const endFrame = frameFrom(end.a, end.u);
  const back = toWorld(endFrame, end.length, -.01);
  plasterWall(white, [toWorld(endFrame, 1.06, -.01), back], .12, floor - .02, wallTop(patio), inward(patio));

  // Closed soffits matter when looking back up from the lawn.
  function course(f: Frame, l: number, r: number, c: number, out: number, y: number, h: number) {
    wallPanel(white, f, c - out, c + .005, [[l, y], [r, y], [r, y + h], [l, y + h]]);
  }
  function foot(f: Frame, l: number, r: number, c: number) {
    course(f, l, r, c, .022, floor - .01, .144);
    course(f, l, r, c, .029, floor + .134, .024);
  }
  const [west, east] = bays;
  const cheek = terraceEdge(patio, notch.edge + 4);
  const side = frameFrom(cheek.a, cheek.u);
  const [start] = toLocal(west.frame, ...cheek.b);
  foot(side, 0, cheek.length - skin, 0);
  course(side, 0, .145, 0, .018, floor + .158, 2.18);
  course(side, 0, .16, 0, .038, floor + 2.338, .054);
  course(side, 0, cheek.length - skin, 0, .048, floor + 2.392, .07);

  for (const bay of [west, east]) {
    const { frame, door, windows, length } = bay;
    if (!door) continue;
    const [at] = toLocal(frame, ...door.at);
    const half = door.width / 2;
    if (bay === west) {
      const jamb = half + (door.surround ?? 0);
      foot(frame, start, at - jamb, -skin);
      foot(frame, at + jamb, length - .055, -skin);
      for (const sign of [-1, 1]) {
        const edge = at + sign * half;
        const l = Math.min(edge, at + sign * jamb);
        foot(frame, l, l + jamb - half, -skin - .04);
      }
    } else {
      // Wrap the proud glazed bay. The existing red step is wider than
      // the opening. Leave its tread, riser and folded shutters clear.
      const lamps = door.lanterns.map(d => at - d);
      const l = Math.min(...lamps) - .2, r = Math.max(...lamps) + .2;
      foot(frame, 0, l, -skin);
      foot(frame, r, length, -skin);
      // Finish the NP1 corner beside the climber. Wrap the skirting
      // back into the cheek and stop short of the separate gateway.
      const cheekFrame = frameFrom(toWorld(frame, length, -skin), [frame.cx, frame.cz]);
      foot(cheekFrame, 0, skin + .02, 0);
      course(frame, length - .125, length, -skin, .019, floor + .158, 2.18);
      course(frame, length - .15, length, -skin, .037, floor + 2.338, .054);
      course(frame, length - .163, length, -skin, .05, floor + 2.392, .058);
      foot(frame, l, at - half - .09, -skin - .12);
      foot(frame, at + half + .09, r, -skin - .12);
      for (const sign of [-1, 1]) {
        const turn = frameFrom(toWorld(frame, sign < 0 ? l : r, -skin - .12),
          [sign * frame.cx, sign * frame.cz]);
        foot(turn, sign < 0 ? -.12 : 0, sign < 0 ? 0 : .12, 0);
      }
    }
    // The short supporting moulding under each existing clay sill leaves
    // that thin warm edge visible from the path (IMG_3167, IMG_3169).
    for (const w of windows) {
      const halfSill = w.width / 2 + .045;
      course(frame, w.at - halfSill, w.at + halfSill, -skin, .026, floor + 3.8, .055);
    }
  }
}
