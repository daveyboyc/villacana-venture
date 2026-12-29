import * as THREE from "three";

export type V3 = [number, number, number];

/** Accumulates triangles into one BufferGeometry. All uvs are authored in metres. */
export class MeshBuilder {
  pos: number[] = [];
  nor: number[] = [];
  uv: number[] = [];
  idx: number[] = [];
  seeds: number[] = [];
  /** per-surface random seed written to every vertex added next (attribute aSeed) */
  seed = 0;
  extra: Record<string, number[]> = {};
  extraSize: Record<string, number> = {};

  get vertexCount(): number {
    return this.pos.length / 3;
  }

  addAttr(name: string, size: number): void {
    if (!this.extra[name]) {
      this.extra[name] = new Array(this.vertexCount * size).fill(0);
      this.extraSize[name] = size;
    }
  }

  vertex(p: V3, n: V3, u: number, v: number, ex?: Record<string, number[]>): number {
    const i = this.vertexCount;
    this.pos.push(p[0], p[1], p[2]);
    this.nor.push(n[0], n[1], n[2]);
    this.uv.push(u, v);
    this.seeds.push(this.seed);
    for (const k of Object.keys(this.extra)) {
      const s = this.extraSize[k];
      const val = ex && ex[k] ? ex[k] : new Array(s).fill(0);
      for (let j = 0; j < s; j++) this.extra[k].push(val[j]);
    }
    return i;
  }

  tri(a: number, b: number, c: number): void {
    this.idx.push(a, b, c);
  }

  /** Flat quad, counter-clockwise seen from the front. uv is metric along a->b and a->d plus offsets. */
  quad(a: V3, b: V3, c: V3, d: V3, uo = 0, vo = 0, ex?: Record<string, number[]>): void {
    const n = normal(a, b, d);
    const w = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
    const i0 = this.vertex(a, n, uo, vo, ex);
    const i1 = this.vertex(b, n, uo + w, vo, ex);
    const i2 = this.vertex(c, n, uo + w, vo + h, ex);
    const i3 = this.vertex(d, n, uo, vo + h, ex);
    this.tri(i0, i1, i2);
    this.tri(i0, i2, i3);
  }

  /** Quad with explicit uvs per corner. */
  quadUV(a: V3, b: V3, c: V3, d: V3, ua: [number, number], ub: [number, number], uc: [number, number], ud: [number, number]): void {
    const n = normal(a, b, d);
    const i0 = this.vertex(a, n, ua[0], ua[1]);
    const i1 = this.vertex(b, n, ub[0], ub[1]);
    const i2 = this.vertex(c, n, uc[0], uc[1]);
    const i3 = this.vertex(d, n, ud[0], ud[1]);
    this.tri(i0, i1, i2);
    this.tri(i0, i2, i3);
  }

  /** Box with min/max corners. Faces point outward. uv metric per face. */
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): void {
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], x0, y0);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], -x1, y0);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], z1, y0);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -z0, y0);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], x0, -z1);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], x0, z0);
  }

  /** Box oriented in the horizontal plane: centre cx,cz; local axes (ux,uz) length lu, (vx,vz) length lv; y range. */
  obox(cx: number, cz: number, ux: number, uz: number, lu: number, lv: number, y0: number, y1: number): void {
    const vx = -uz;
    const vz = ux;
    const hu = lu / 2;
    const hv = lv / 2;
    const c = (a: number, b: number): [number, number] => [cx + ux * a + vx * b, cz + uz * a + vz * b];
    const p00 = c(-hu, -hv);
    const p10 = c(hu, -hv);
    const p11 = c(hu, hv);
    const p01 = c(-hu, hv);
    const f = (p: [number, number], q: [number, number]) => this.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 0, y0);
    f(p10, p00);
    f(p11, p10);
    f(p01, p11);
    f(p00, p01);
    this.quad([p00[0], y1, p00[1]], [p01[0], y1, p01[1]], [p11[0], y1, p11[1]], [p10[0], y1, p10[1]], 0, 0);
  }

  /** Triangulated horizontal polygon at height y, facing up. uv = world xz (metres) unless a transform is given. */
  horizontal(outer: [number, number][], y: number, up = true, uvf?: (x: number, z: number) => [number, number], holes: [number, number][][] = []): void {
    const ring = [...outer];
    for (const h of holes) ring.push(...h);
    const pts = outer.map((p) => new THREE.Vector2(p[0], p[1]));
    const hpts = holes.map((h) => h.map((p) => new THREE.Vector2(p[0], p[1])));
    const tris = THREE.ShapeUtils.triangulateShape(pts, hpts);
    const n: V3 = up ? [0, 1, 0] : [0, -1, 0];
    const base = this.vertexCount;
    for (const p of ring) {
      const uv = uvf ? uvf(p[0], p[1]) : [p[0], p[1]];
      this.vertex([p[0], y, p[1]], n, uv[0], uv[1]);
    }
    for (const t of tris) {
      // ShapeUtils returns triangles with arbitrary winding in (x,z); orient by normal.
      const a = ring[t[0]];
      const b = ring[t[1]];
      const c = ring[t[2]];
      const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      // looking down +y onto x-z plane with z south: cross>0 means normal points -y... determined empirically below
      const facesUp = cross < 0;
      if (facesUp === up) this.tri(base + t[0], base + t[1], base + t[2]);
      else this.tri(base + t[0], base + t[2], base + t[1]);
    }
  }

  merge(o: MeshBuilder): void {
    const base = this.vertexCount;
    this.pos.push(...o.pos);
    this.nor.push(...o.nor);
    this.uv.push(...o.uv);
    this.seeds.push(...o.seeds);
    for (const i of o.idx) this.idx.push(i + base);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("aSeed", new THREE.Float32BufferAttribute(this.seeds, 1));
    for (const k of Object.keys(this.extra)) g.setAttribute(k, new THREE.Float32BufferAttribute(this.extra[k], this.extraSize[k]));
    g.setIndex(this.vertexCount > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

export function normal(a: V3, b: V3, d: V3): V3 {
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = d[0] - a[0];
  const vy = d[1] - a[1];
  const vz = d[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const l = Math.hypot(nx, ny, nz) || 1;
  nx /= l;
  ny /= l;
  nz /= l;
  return [nx, ny, nz];
}
