import { at as evaPoint, end as gate, floor } from "../W2/plan";
import middle from "../../../../data/middle_pool.json";
import north from "../../../../data/middle_pool_north.json";
import sw from "../../../../data/middle_pool_steps.json";
import { toWorld, type Frame } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";

// Local B0 datum. W2 owns the landing above the SW ramp. Do not add
// the reference terrain's absolute foot heights to either local flight.
export const rise = 0.5;
// The upper patio reaches this far from the foot, however short the flight is.
export const landingEnd = 6.19;

export function westGrade(side: Frame, eva: Frame) {
  const faces: [V3, V3, V3][] = [];
  const at = ([x, z]: number[], y: number): V3 => [x, y, z];
  const nw = (u: number, c: number, y: number) => at(toWorld(side, u, c), y);
  const se = (u: number, c: number, y: number) => at(toWorld(eva, u, c), y);
  const half = north.steps.width / 2;
  const start = north.steps.risers[0],
    end = north.steps.end;
  // The planter's rear wall, from its south return up to the rounded end by the steps.
  // Its ring starts at the north front, so the rear wall is everything after the south corner.
  const ring = middle.planter.ring;
  const south = ring.reduce((best, p, i) => (p[1] > ring[best][1] ? i : best), 0);
  const rear = ring.slice(south + 1).map((p) => at(p, 0));
  const turn = rear[0],
    back = rear[rear.length - 1];
  const toe = nw(start, -half, 0),
    head = nw(end, -half, rise);
  const left = nw(landingEnd, -half, rise),
    right = nw(landingEnd, half, rise);
  const lip = se(sw.end, sw.across[1], rise),
    shoulder = se(sw.end, 1.05, rise);
  // Follow the L return. The lower edge remains on the rear wall line.
  // Provisional crest and outer feather stop short of the Eva paving.
  const crest: V3 = [-139.4, rise, 99.8];
  const outer: V3 = [-141.1, 0, 99.8];
  const far = nw(landingEnd + 1.6, -half, 0);
  const quad = (a: V3, b: V3, c: V3, d: V3) => faces.push([a, b, c], [a, c, d]);
  quad(toe, head, crest, back);
  for (let i = 1; i < rear.length; i++) faces.push([rear[i], crest, rear[i - 1]]);
  faces.push([turn, crest, shoulder]);
  quad(head, left, outer, crest);
  faces.push([left, far, outer], [outer, shoulder, crest]);
  // Tie down the outside at the W2 shoulder, away from the tile strip.
  const apron = at(evaPoint(gate, -1), floor(gate));
  // End at W2's closed planter return. The lane tapers between these
  // stations, so a constant cross offset leaves a slit beside the tiles.
  const bedEnd = 34.18;
  const bed = at(evaPoint(bedEnd, -1), floor(bedEnd));
  const base = at(evaPoint(bedEnd, -1.45), 0);
  faces.push(
    [outer, apron, shoulder],
    [outer, base, apron],
    [apron, base, bed],
  );
  quad(turn, shoulder, lip, se(0.62, sw.across[1], 0));

  // Both flanks of the NW stair meet the existing closed riser boxes.
  const inner = nw(end, half, rise),
    verge = nw(landingEnd, 1.6, 0);
  quad(head, inner, right, left);
  quad(left, right, nw(landingEnd + 1.6, half, 0), far);
  quad(inner, right, verge, nw(start, half, 0));
  faces.push([right, verge, nw(landingEnd + 1.6, half, 0)]);

  const planes = faces.map(([a, b, c]) => {
    const dx = b[0] - a[0],
      dz = b[2] - a[2],
      ex = c[0] - a[0],
      ez = c[2] - a[2];
    const det = dx * ez - dz * ex;
    const dy = b[1] - a[1],
      ey = c[1] - a[1];
    const nx = (dz * ey - dy * ez) / det,
      nz = (dy * ex - dx * ey) / det;
    const len = Math.hypot(nx, 1, nz);
    const normal: V3 = [nx / len, 1 / len, nz / len];
    return { a, b, c, dx, dz, ex, ez, det, normal };
  });
  return {
    height(x: number, z: number) {
      if (x < -146 || x > -135 || z < 87 || z > 102) return;
      for (const { a, b, c, dx, dz, ex, ez, det } of planes) {
        const u = ((x - a[0]) * ez - (z - a[2]) * ex) / det;
        const v = ((z - a[2]) * dx - (x - a[0]) * dz) / det;
        if (u >= -1e-8 && v >= -1e-8 && u + v <= 1 + 1e-8)
          return (1 - u - v) * a[1] + u * b[1] + v * c[1];
      }
    },
    draw(mesh: MeshBuilder) {
      for (const { a, b, c, det, normal } of planes) {
        const vertex = (p: V3) => mesh.vertex(p, normal, p[0], p[2]);
        mesh.tri(vertex(a), vertex(det < 0 ? b : c), vertex(det < 0 ? c : b));
      }
    },
  };
}
