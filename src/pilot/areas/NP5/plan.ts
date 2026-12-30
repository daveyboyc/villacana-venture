import terraces from "../../../../data/raised_terraces.json";
import { distToPolyline, pointInPoly, type P2 } from "../../util/geom";

/**
 * The pool's west path below the curved white wall (IMG_2204, IMG_2206). The wall keeps its mapped points
 * (data/raised_terraces.json), joined by one smooth curve as photographed.
 */
const terrace = terraces.terraces.find((t) => t.id === "north-pool-west-terrace")!;
const ring = terrace.outline as P2[], stair = terrace.openings[0].edge;

/** Catmull-Rom through the mapped points, about every 0.15 m. */
function smooth(p: P2[]): P2[] {
  const out: P2[] = [];
  for (let i = 0; i + 1 < p.length; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
    const n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 0.15);
    for (let j = 0; j < n; j++) {
      const t = j / n, at = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([at(0), at(1)]);
    }
  }
  return [...out, p[p.length - 1]];
}
/** Wall faces towards the pool: south end to the stair, then the stair to the alley pier. */
export const curves: P2[][] = [ring.slice(0, stair + 1), ring.slice(stair + 1, 10)].map(smooth);
export const wall = { rise: terrace.rise, top: terrace.rise + terrace.face.coping.height, thick: terrace.face.thickness, round: 0.045 };

/** Round no-dogs sign. Both solved cameras put it here on the wall, to 0.3 m along it. Size by eye. */
const [sa, sb] = [ring[7], ring[8]], sl = Math.hypot(sb[0] - sa[0], sb[1] - sa[1]);
export const sign = { at: [sa[0] + ((sb[0] - sa[0]) * 0.92) / sl, sa[1] + ((sb[1] - sa[1]) * 0.92) / sl] as P2, y: 0.64, r: 0.105 };

/** Path and lawn west of the pool deck's walk, up to the wall and the west house's garden hedge. */
const EAST = -184.7, SOUTH = 28.95;
export const edge: P2[] = [[-184.7, 13.47], ...ring.slice(0, 7).reverse(), [-189.28, 26.4], [-188.77, 27.2], [-188.23, 28], [-187.5, SOUTH]];
const zone: P2[] = [...edge, [EAST, SOUTH]];
const SHOULDER = 0.25;
const near = (x: number, z: number) => x > -191 && x <= EAST && z > 13 && z < 29.4;
export const westPath = (x: number, z: number) => near(x, z) && pointInPoly(x, z, zone) && distToPolyline(x, z, edge) > SHOULDER;
/** The drawn floor is the only floor here. The gap into the west house's patio and the walled patio's side stay closed. */
export const westOnly = (x: number, z: number) => near(x, z) &&
  (pointInPoly(x, z, zone) || distToPolyline(x, z, edge) < SHOULDER || (z >= SOUTH && x > -187.5));
