import clipping, { type MultiPolygon } from "polygon-clipping";
import { pergola } from "../../../../data/middle_pool_north.json";
import type { P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";

// #804, IMG_2331/2332 and 2713/2714. PNOA falls from +0.69 at the gate
// to +0.11 by the planter (docs/MIDDLE_POOL_RAISED_PATIOS.md). Use the
// difference in the local deck frame. The returns behind the walls and
// the blend back to the level lane are estimates, not new survey points.
export const gateRise = 0.69 - 0.11;
const [a,b] = pergola.points;
const west: P2 = [a[0],a[1]], east: P2 = [b[0],b[1]];
const foot: P2 = [-138.2,88.8], fork: P2 = [-131.6,85.5];
const laneW: P2 = [-142.55,78.58], laneE: P2 = [-140.02,77.16];
const outside: P2 = [-141.6,84], inside: P2 = [-136.65,81.44];

// Each triangle has one vertex at a different level from the other two.
// Evaluate its plane for both the walking surface and the clipped finishes.
function facet(p: P2, q: P2, tip: P2, high: boolean) {
  const x = q[0]-p[0], z = q[1]-p[1], u = tip[0]-p[0], v = tip[1]-p[1];
  const det = x*v - z*u, dy = high ? gateRise : -gateRise;
  const normal: V3 = [z*dy/det, 1, -x*dy/det];
  const length = Math.hypot(...normal);
  return {
    ring: [p,q,tip],
    normal: normal.map(k => k/length) as V3,
    height(px: number, pz: number) {
      const dx = px-p[0], dz = pz-p[1];
      const s = (dx*v - dz*u)/det, t = (x*dz - z*dx)/det;
      if (s < -1e-7 || t < -1e-7 || s+t > 1.0000001) return;
      return (high ? t : 1-t) * gateRise;
    },
  };
}
const faces = [
  facet(west,east,foot,false), facet(foot,fork,east,true),
  facet(west,east,laneE,false), facet(laneW,laneE,west,true),
  facet(foot,outside,west,true), facet(outside,laneW,west,true),
  facet(fork,inside,east,true), facet(inside,laneE,east,true),
];

export function gateHeight(x: number, z: number) {
  if (x < -143 || x > -131 || z < 77 || z > 89) return;
  for (const f of faces) {
    const y = f.height(x,z);
    if (y !== undefined) return y;
  }
}

// Cut the existing stone and lawn at the plane boundaries. Long triangles
// across the fork otherwise cut through the crest or bridge the low verge.
export function gradeSurface(mesh: MeshBuilder, lift: number, shape?: MultiPolygon) {
  function draw(polys: MultiPolygon, face?: typeof faces[number]) {
    for (const poly of polys) {
      const [ring,...holes] = poly.map(r => r.slice(0,-1));
      const start = mesh.vertexCount;
      mesh.horizontal(ring,lift,true,undefined,holes);
      if (!face) continue;
      for (let j = start*3; j < mesh.pos.length; j += 3) {
        mesh.pos[j+1] += face.height(mesh.pos[j],mesh.pos[j+2])!;
        mesh.nor[j] = face.normal[0];
        mesh.nor[j+1] = face.normal[1];
        mesh.nor[j+2] = face.normal[2];
      }
    }
  }
  if (shape) draw(clipping.difference(shape, ...faces.map(f => [f.ring])));
  for (const f of faces) {
    const closed = [[...f.ring,f.ring[0]]];
    draw(shape ? clipping.intersection(shape,closed) : [closed], f);
  }
}
