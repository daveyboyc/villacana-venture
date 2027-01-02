import { Mesh, Ray, Vector3, type Group } from "three";
import restaurant from "../../../data/gregorio_restaurant.json";
import site from "../../../data/gregorio_surroundings.json";
import { B0_OFFSET } from "../areas/X3/plan";
import { distToPolyline, pointInPoly, type P2 } from "../util/geom";

type Grade = (x: number, z: number) => number;
type Face = [Vector3, Vector3, Vector3];
const key = (x: number, z: number) => Math.floor(x) + 65536 * Math.floor(z);
// Each world owns its terrain sampler. A remount replaces its index, and
// baseGround consults it only while north-lanes-outdoors is present.
const floors = new WeakMap<Grade, (x: number, z: number) => number | undefined>();

// Keep the nine seasonal sets in three rows. Draw in the side banks to
// give the door a central aisle and leave a cross aisle behind both ramps.
// Inferred from the table and terrace views, in the same frame as the slab.
const dining = [
  [1.8,2.8], [4.15,2.8], [9.8,2.8],
  [1.8,5.2], [4.15,5.2], [7.85,5.2], [10,5.2],
  [1.8,7.52], [9.8,7.52],
];

// Sample the finished triangles, including the Loira blend and the higher
// of the ramp and the paving. Never raise the aerial backing to slab height.
export function indexGregorio(group: Group, terrain: Grade) {
  const sets = group.getObjectsByProperty("name", "gregorio-terrace-table");
  if (sets.length !== dining.length) throw Error("Gregorio dining layout changed");
  sets.forEach((table,i) => table.position.set(dining[i][0],0,-dining[i][1]));
  const grid = new Map<number, Face[]>();
  group.updateMatrixWorld(true);
  for (const name of [site.drivewayForecourt.id, "gregorio-terrace-ramp", "gregorio-terrace-slab"]) {
    for (const mesh of group.getObjectsByProperty("name", name)) {
      if (!(mesh instanceof Mesh)) continue;
      const { index, attributes: { position } } = mesh.geometry;
      const vertex = (i: number) => new Vector3().fromBufferAttribute(position, index ? index.getX(i) : i)
        .applyMatrix4(mesh.matrixWorld);
      for (let i = 0; i < (index ?? position).count; i += 3) {
        const face: Face = [vertex(i), vertex(i+1), vertex(i+2)];
        const [a,b,c] = face;
        for (let x = Math.floor(Math.min(a.x,b.x,c.x)); x <= Math.max(a.x,b.x,c.x); x++) {
          for (let z = Math.floor(Math.min(a.z,b.z,c.z)); z <= Math.max(a.z,b.z,c.z); z++) {
            const id = key(x,z);
            if (!grid.has(id)) grid.set(id, []);
            grid.get(id)!.push(face);
          }
        }
      }
    }
  }
  const ray = new Ray(new Vector3(), new Vector3(0,-1,0)), hit = new Vector3();
  floors.set(terrain, (x,z) => {
    const cell = grid.get(key(x,z));
    if (!cell) return;
    ray.origin.set(x,10,z);
    let top = -Infinity;
    for (const face of cell) {
      if (ray.intersectTriangle(...face, true, hit)) top = Math.max(top, hit.y);
    }
    if (Number.isFinite(top)) return top + B0_OFFSET;
  });
}

const terrace = restaurant.terrace.ring as P2[];
const court = site.drivewayForecourt.ring as P2[];
const [origin, end] = terrace;
const width = Math.hypot(end[0]-origin[0], end[1]-origin[1]);
const dx = (end[0]-origin[0])/width, dz = (end[1]-origin[1])/width;
const sides = [terrace[1], terrace[2], terrace[3], terrace[0]];
const perimeter = court.slice(1); // leave Loira mouth and the ramp openings free
const east = perimeter.slice(0, 8), west = perimeter.slice(8).concat([court[0]]);
const shoulder = 0.23;

// David's January extension stops at the outside walls, never continuing
// round the back of the hall or across the boom. Coordinates match the
// restaurant's u (along the facade) and v (inwards from the front rail).
export function gregorioAccess(x: number, z: number, terrain: Grade) {
  if (x < -153 || x > -115 || z < -97 || z > -68) return;
  const u = (x-origin[0])*dx + (z-origin[1])*dz;
  const v = (x-origin[0])*dz - (z-origin[1])*dx;
  const onDeck = pointInPoly(x,z,terrace);
  if (!onDeck && !pointInPoly(x,z,court)) return;
  if (distToPolyline(x,z,sides) < (onDeck ? 0.46 + shoulder : 0.30)) return;
  if (onDeck) {
    if (v > 8.48) return; // door pulls, sill and arched reveals
    for (const [a,b] of dining) {
      const du = Math.abs(u-a), dv = Math.abs(v-b);
      if (Math.max(du,dv) < 1.01 + shoulder) return;
    }
  } else {
    if (distToPolyline(x,z,east) < 0.48 || distToPolyline(x,z,west) < 0.43) return;
    for (const p of restaurant.details.frontPalms) {
      if (Math.hypot(u-p.u,v-p.v) < 0.49) return;
    }
  }
  if (v < 0.48 + shoulder && v > -1.76 && u > -0.35 && u < width + 0.35) {
    // Brick posts, flower beds and the two upstands on each slope.
    const margin = restaurant.terrace.pierWidth / 2 + shoulder;
    if (!restaurant.terrace.frontRamps.some(r => u > r.from + margin && u < r.to - margin)) return;
  }
  return floors.get(terrain)?.(x,z);
}
