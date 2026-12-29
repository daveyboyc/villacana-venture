import { InstancedMesh, Matrix4, Mesh, Object3D, Vector3 } from "three";
import { closestOnSegment } from "../geom";

// Same shoulder clearance as P2. Index individual upright faces, never the
// bounds of an entire material batch (which can span a street or archway).
const radius = 0.23;
type Face = { ax: number; az: number; bx: number; bz: number; bottom: number; top: number };
const key = (x: number, z: number) => x + 65536 * z;

function structural(mesh: Mesh) {
  // D2 batches its plinths, posts and clipped hedge by unnamed material.
  // South Pool and J2 place anonymous hedge cores under named groups.
  if (/wall|stucco|plaster|white|whitewash|pier|post|fence|planter|patio-gates|^D2-$|^\d+UF|^hedge$/i.test(mesh.name)) return true;
  if (mesh.name) return false;
  for (let p = mesh.parent; p; p = p.parent) if (/hedge/i.test(p.name)) return true;
  return false;
}

export function drawnClearance(group: Object3D, floor: (x: number, z: number) => number) {
  const grid = new Map<number, Face[]>();
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  const length2 = (p: Vector3, q: Vector3) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2;
  function index(p: Vector3, q: Vector3, r: Vector3, bottom: number, top: number) {
    const { x: ax, z: az } = p, { x: bx, z: bz } = q;
    // Allow a little taper in the hedge cores. Ignore horizontal surfaces,
    // steps, pitched roofs and planting detail.
    const span = Math.hypot(bx - ax, bz - az);
    if (!span || Math.abs((bx - ax) * (r.z - az) - (bz - az) * (r.x - ax)) > span * (top - bottom) * 0.45) return;
    const face = { ax, az, bx, bz, bottom, top };
    for (let x = Math.floor(Math.min(ax, bx) - radius); x <= Math.max(ax, bx) + radius; x++) {
      for (let z = Math.floor(Math.min(az, bz) - radius); z <= Math.max(az, bz) + radius; z++) {
        const id = key(x, z);
        const cell = grid.get(id);
        if (cell) cell.push(face);
        else grid.set(id, [face]);
      }
    }
  }

  group.updateWorldMatrix(true, true);
  const matrix = new Matrix4();
  group.traverse(mesh => {
    if (!(mesh instanceof Mesh) || !structural(mesh)) return;
    const { index: indices, attributes: { position } } = mesh.geometry;
    const vertex = (v: Vector3, i: number) =>
      v.fromBufferAttribute(position, indices ? indices.getX(i) : i).applyMatrix4(matrix);
    for (let k = 0; k < (mesh instanceof InstancedMesh ? mesh.count : 1); k++) {
      if (mesh instanceof InstancedMesh) {
        mesh.getMatrixAt(k, matrix);
        matrix.premultiply(mesh.matrixWorld);
      } else matrix.copy(mesh.matrixWorld);
      for (let i = 0; i < (indices ?? position).count; i += 3) {
        vertex(a, i);
        vertex(b, i + 1);
        vertex(c, i + 2);
        const bottom = Math.min(a.y, b.y, c.y), top = Math.max(a.y, b.y, c.y);
        if (top - bottom < 0.14) continue;
        const ab = length2(a, b), bc = length2(b, c), ca = length2(c, a);
        if (ab >= bc && ab >= ca) index(a, b, c, bottom, top);
        else if (bc >= ca) index(b, c, a, bottom, top);
        else index(c, a, b, bottom, top);
      }
    }
  });
  return (x: number, z: number) => {
    const faces = grid.get(key(Math.floor(x), Math.floor(z)));
    if (!faces) return true;
    let y: number | undefined;
    for (const f of faces) {
      if (closestOnSegment(x, z, f.ax, f.az, f.bx, f.bz).d >= radius) continue;
      y ??= floor(x, z);
      if (f.top > y + 0.12 && f.bottom < y + 1.75) return false;
    }
    return true;
  };
}
