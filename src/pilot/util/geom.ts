export type P2 = [number, number];

export function signedArea(r: P2[]): number {
  let a = 0;
  for (let i = 0; i < r.length; i++) {
    const p = r[i];
    const q = r[(i + 1) % r.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

export function pointInPoly(x: number, z: number, r: P2[]): boolean {
  let inside = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const xi = r[i][0];
    const zi = r[i][1];
    const xj = r[j][0];
    const zj = r[j][1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function distToSeg(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax;
  const dz = bz - az;
  const l2 = dx * dx + dz * dz;
  let t = l2 > 0 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
}

export function distToPolyline(px: number, pz: number, pts: P2[]): number {
  let d = Infinity;
  for (let i = 0; i + 1 < pts.length; i++) d = Math.min(d, distToSeg(px, pz, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]));
  return d;
}

export function bbox(r: P2[]): [number, number, number, number] {
  let x0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let z1 = -Infinity;
  for (const p of r) {
    x0 = Math.min(x0, p[0]);
    z0 = Math.min(z0, p[1]);
    x1 = Math.max(x1, p[0]);
    z1 = Math.max(z1, p[1]);
  }
  return [x0, z0, x1, z1];
}

export function polyCentroid(r: P2[]): P2 {
  let x = 0;
  let z = 0;
  for (const p of r) {
    x += p[0];
    z += p[1];
  }
  return [x / r.length, z / r.length];
}

/** Oriented rectangle in a local frame: origin, unit `along`, unit `across`. */
export interface Frame {
  ox: number;
  oz: number;
  ax: number;
  az: number;
  cx: number;
  cz: number;
}

export function frameFrom(origin: P2, along: P2): Frame {
  const l = Math.hypot(along[0], along[1]);
  const ax = along[0] / l;
  const az = along[1] / l;
  // data/elena_walkway.json convention: across = (-along.z, along.x), which is +north for the walkway
  return { ox: origin[0], oz: origin[1], ax, az, cx: -az, cz: ax };
}

export function toLocal(f: Frame, x: number, z: number): P2 {
  const dx = x - f.ox;
  const dz = z - f.oz;
  return [dx * f.ax + dz * f.az, dx * f.cx + dz * f.cz];
}

export function toWorld(f: Frame, a: number, c: number): P2 {
  return [f.ox + f.ax * a + f.cx * c, f.oz + f.az * a + f.cz * c];
}

export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
