import * as THREE from "three";
import data from "../data/eva_west_frontages.json";
import evaData from "../data/eva_lane.json";
import { looseShrub, wallClimber } from "./clipped-plants";
import { plasterMaterial, surfaceTexture } from "./materials";
import { addSprites } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Calle Eva west & Pintor Dalí corner frontages (data/eva_west_frontages.json):
 * - Structure (Layout + Show details, collision): SE white garden wall with brown door,
 *   Patio 1 west enclosing wall, two transverse patio divider walls, sloping terracotta
 *   SE patios, curved Eva–Dalí corner footpath with aggregate margins, white rounded kerbs,
 *   tapering Dalí grass strip and narrow house-side planted border, step-back return & recess
 *   wall, and NW white corner garden wall with curved-top brown door.
 * - Details (Show details only): both green/yellow bollards on the NW lawn island, two flush
 *   metal inspection hatches, lantern CCTV camera head, CALLE EVA and CALLE EVA 23 ceramic
 *   tile plaques, cypresses, bougainvillea/jasmine/plumbago climbers, patio planters & bistro
 *   sets, corner border greenery and leaning loquat tree.
 */
type Guard = (x: number, z: number, radius: number) => boolean;

class WestAxis {
  readonly points: Vec2[];
  readonly at0: number[] = [0];
  constructor(points: number[][]) {
    this.points = points as Vec2[];
    for (let i = 1; i < points.length; i++) {
      this.at0.push(this.at0[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    }
  }
  private right(i: number): Vec2 {
    const a = this.points[i], b = this.points[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  }
  at(s: number, c: number): Vec2 {
    const n = this.points.length;
    let i = 0;
    while (i < n - 2 && s > this.at0[i + 1]) i++;
    const a = this.points[i], b = this.points[i + 1], seg = this.at0[i + 1] - this.at0[i];
    const t = seg ? (s - this.at0[i]) / seg : 0;
    let r = this.right(i);
    const vertex = Math.abs(t - 1) < 1e-6 && i < n - 2 ? i + 1 : Math.abs(t) < 1e-6 && i > 0 ? i : -1;
    if (vertex > 0) {
      const p = this.right(vertex - 1), q = this.right(vertex), m: Vec2 = [p[0] + q[0], p[1] + q[1]], ml = Math.hypot(...m);
      const cos = (m[0] * q[0] + m[1] * q[1]) / ml;
      r = [m[0] / ml / cos, m[1] / ml / cos];
    }
    return [a[0] + (b[0] - a[0]) * t + r[0] * c, a[1] + (b[1] - a[1]) * t + r[1] * c];
  }
  /** Straight-section unit tangent (+s, NE) and right (+c, SE). */
  frame(): { u: Vec2; r: Vec2 } {
    const n = this.points.length;
    const a = this.points[n - 2], b = this.points[n - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const u: Vec2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    return { u, r: [-u[1], u[0]] };
  }
}

const westRun = evaData.runs.find((r) => r.id === "eva-lane-west")!;
const axis = new WestAxis(westRun.axis);
const { u: AXIS_U, r: AXIS_R } = axis.frame();

function wallRing(a: Vec2, b: Vec2, thickness: number): Vec2[] {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * (thickness / 2), nz = (dx / len) * (thickness / 2);
  return [
    [a[0] + nx, a[1] + nz],
    [b[0] + nx, b[1] + nz],
    [b[0] - nx, b[1] - nz],
    [a[0] - nx, a[1] - nz],
  ];
}

/** Solid collision footprints for the Eva west structural garden walls. */
export function evaWestFrontageRings(): Vec2[][] {
  return data.walls.map((w) => wallRing(axis.at(w.from[0], w.from[1]), axis.at(w.to[0], w.to[1]), w.thickness));
}

function buildDoor(
  width: number,
  height: number,
  wallThickness: number,
  arched: boolean,
  white: THREE.Material,
  timber: THREE.Material,
  iron: THREE.Material,
  name: string,
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.055), timber);
  leaf.position.y = height / 2;
  g.add(leaf);

  // Vertical stiles and horizontal rails on both faces of the timber leaf.
  const railZ = 0.036;
  for (const sgn of [-1, 1]) {
    const stile = new THREE.Mesh(new THREE.BoxGeometry(0.065, height - 0.06, 0.025), timber);
    stile.position.set(sgn * (width / 2 - 0.045), height / 2, railZ);
    const stileB = stile.clone();
    stileB.position.z = -railZ;
    g.add(stile, stileB);
  }
  for (const ry of [0.1, 0.72, height - 0.1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width - 0.08, 0.07, 0.025), timber);
    rail.position.set(0, ry, railZ);
    const railB = rail.clone();
    railB.position.z = -railZ;
    g.add(rail, railB);
  }

  // Handle plate.
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.03), iron);
  handle.position.set(width / 2 - 0.11, 0.98, railZ + 0.015);
  g.add(handle);

  if (arched) {
    // White pilasters and curved white coping arch over the NW Dalí-facing garden door (IMG_2555).
    const pilW = 0.14;
    const pilD = wallThickness + 0.08;
    for (const sgn of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(pilW, height + 0.14, pilD), white);
      pil.position.set(sgn * (width / 2 + pilW / 2), (height + 0.14) / 2, 0);
      g.add(pil);
    }
    const half = width / 2 + pilW + 0.05;
    const archBase = height + 0.04;
    const shape = new THREE.Shape();
    shape.moveTo(-half, archBase);
    shape.quadraticCurveTo(0, archBase + 0.24, half, archBase);
    shape.lineTo(half, archBase + 0.11);
    shape.quadraticCurveTo(0, archBase + 0.35, -half, archBase + 0.11);
    shape.closePath();
    const coping = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, { depth: pilD + 0.04, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -(pilD + 0.04) / 2),
      white,
    );
    g.add(coping);
  } else {
    // Simple recessed lintel coping above the SE garden door (IMG_2553).
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.1, wallThickness + 0.04), white);
    lintel.position.set(0, height + 0.05, 0);
    g.add(lintel);
  }

  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.noDrape = true;
      m.userData.structural = true;
    }
  });
  return g;
}

function pushQuad(out: number[], a: number[], b: number[], c: number[], d: number[]): void {
  out.push(...a, ...b, ...c, ...a, ...c, ...d);
}

function solidMesh(positions: number[], material: THREE.Material, name: string, uvScale = 1): THREE.Mesh {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const uv: number[] = [];
  for (let i = 0; i < positions.length; i += 3) uv.push(positions[i] * uvScale, positions[i + 2] * uvScale);
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

function cubic2(pts: number[][], t: number): Vec2 {
  const u = 1 - t;
  const u2 = u * u, t2 = t * t;
  return [
    u2 * u * pts[0][0] + 3 * u2 * t * pts[1][0] + 3 * u * t2 * pts[2][0] + t2 * t * pts[3][0],
    u2 * u * pts[0][1] + 3 * u2 * t * pts[1][1] + 3 * u * t2 * pts[2][1] + t2 * t * pts[3][1],
  ];
}

function kerbToWorld(s: number, c: number): Vec2 {
  const cf = data.cornerFootpath;
  return [
    cf.origin[0] + cf.along[0] * s + cf.toward[0] * c,
    cf.origin[1] + cf.along[1] * s + cf.toward[1] * c,
  ];
}

/** The corner footpath's centreline: the circular arc from eva-lane-west, then the straight leg to footpathKerb s = 2.5. */
const cornerLine = (() => {
  const cf = data.cornerFootpath;
  const { centre, radius, startPoint, endPoint } = cf.arc;
  const a0 = Math.atan2(startPoint[1] - centre[1], startPoint[0] - centre[0]);
  const a1 = Math.atan2(endPoint[1] - centre[1], endPoint[0] - centre[0]);
  let da = a1 - a0;
  if (da > Math.PI) da -= 2 * Math.PI;
  if (da < -Math.PI) da += 2 * Math.PI;
  const arcLen = radius * Math.abs(da);
  const straightLen = Math.hypot(cf.straightEnd[0] - endPoint[0], cf.straightEnd[1] - endPoint[1]);
  const totalLen = arcLen + straightLen;
  /** Paving height above siteY at fraction t of the centreline. */
  const elev = (t: number) => cf.startOffset + (cf.endOffset - cf.startOffset) * t;
  return { a0, da, arcLen, straightLen, totalLen, elev };
})();

/** Fraction t along the corner footpath for a point on its paving (margins included), or undefined off it. */
function cornerFootpathT(x: number, z: number): number | undefined {
  const cf = data.cornerFootpath, hw = cf.halfWidth;
  const { centre, radius, endPoint } = cf.arc;
  const { a0, da, arcLen, straightLen, totalLen } = cornerLine;
  // Straight leg: along endPoint -> straightEnd, within the half-width either side.
  const ux = (cf.straightEnd[0] - endPoint[0]) / straightLen, uz = (cf.straightEnd[1] - endPoint[1]) / straightLen;
  const along = (x - endPoint[0]) * ux + (z - endPoint[1]) * uz;
  const across = -(x - endPoint[0]) * uz + (z - endPoint[1]) * ux;
  if (along >= 0 && along <= straightLen && Math.abs(across) <= hw) return (arcLen + along) / totalLen;
  // Arc: within the half-width of the radius and between its end angles.
  const r = Math.hypot(x - centre[0], z - centre[1]);
  if (Math.abs(r - radius) > hw) return undefined;
  let a = Math.atan2(z - centre[1], x - centre[0]) - a0;
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  const f = a / da;
  return f >= 0 && f <= 1 ? (arcLen * f) / totalLen : undefined;
}

/**
 * Extra ground over the inherited player datum (siteY + 0.06) on the corner footpath paving, so walk
 * ground stands on its visible tiles at siteY + elev(t), the same height the mesh is built at. Since #342
 * the paving also owns footpathKerb s 0-2.5, so src/door-sills.ts adds nothing there. 0 off the paving.
 */
export function cornerFootpathGroundOffset(x: number, z: number): number {
  const t = cornerFootpathT(x, z);
  return t === undefined ? 0 : cornerLine.elev(t) - 0.06;
}

/** Terrain-following box wall with coping, subdivided so base and top track siteY(x, z) smoothly. */
function addSlopingWallSpan(
  root: THREE.Group,
  a: Vec2,
  b: Vec2,
  height: number,
  thickness: number,
  white: THREE.Material,
  copingH: number,
  name: string,
): void {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
  if (len < 0.05) return;
  const nx = -dz / len, nz = dx / len;
  const n = Math.max(1, Math.ceil(len / 1.1));
  const bodyPos: number[] = [];
  const capPos: number[] = [];

  const addPrism = (out: number[], halfW: number, yBot: (p: Vec2) => number, yTop: (p: Vec2) => number) => {
    const pt = (t: number, d: number): Vec2 => [a[0] + dx * t + nx * d, a[1] + dz * t + nz * d];
    const v = (p: Vec2, y: number): number[] => [p[0], y, p[1]];
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const l0 = pt(t0, -halfW), r0 = pt(t0, halfW);
      const l1 = pt(t1, -halfW), r1 = pt(t1, halfW);
      const lb0 = v(l0, yBot(l0)), lt0 = v(l0, yTop(l0));
      const rb0 = v(r0, yBot(r0)), rt0 = v(r0, yTop(r0));
      const lb1 = v(l1, yBot(l1)), lt1 = v(l1, yTop(l1));
      const rb1 = v(r1, yBot(r1)), rt1 = v(r1, yTop(r1));
      // Top
      pushQuad(out, lt0, lt1, rt1, rt0);
      // Left & right faces
      pushQuad(out, lb0, lt0, lt1, lb1);
      pushQuad(out, rb1, rt1, rt0, rb0);
      // End caps
      if (k === 0) pushQuad(out, rb0, rt0, lt0, lb0);
      if (k === n - 1) pushQuad(out, lb1, lt1, rt1, rb1);
    }
  };

  addPrism(bodyPos, thickness / 2, (p) => siteY(...p) + data.datumOffset - 0.14, (p) => siteY(...p) + data.datumOffset + height);
  addPrism(capPos, (thickness + 0.05) / 2, (p) => siteY(...p) + data.datumOffset + height, (p) => siteY(...p) + data.datumOffset + height + copingH);
  root.add(solidMesh(bodyPos, white, name), solidMesh(capPos, white, name + "-coping"));
}

/** Subdivided terrain-following terracotta patio floor following siteY(x, z) + datumOffset. */
function addSlopingPatioFloor(
  root: THREE.Group,
  s0: number,
  s1: number,
  c0: number,
  c1: number,
  pavingMat: THREE.Material,
  name: string,
): void {
  const ns = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 0.9));
  const nc = Math.max(1, Math.ceil(Math.abs(c1 - c0) / 0.9));
  const pos: number[] = [];
  const v = (s: number, c: number): number[] => {
    const [x, z] = axis.at(s, c);
    return [x, siteY(x, z) + data.datumOffset, z];
  };
  for (let i = 0; i < ns; i++) {
    const sa = s0 + ((s1 - s0) * i) / ns;
    const sb = s0 + ((s1 - s0) * (i + 1)) / ns;
    for (let j = 0; j < nc; j++) {
      const ca = c0 + ((c1 - c0) * j) / nc;
      const cb = c0 + ((c1 - c0) * (j + 1)) / nc;
      pushQuad(pos, v(sa, ca), v(sa, cb), v(sb, cb), v(sb, ca));
    }
  }
  root.add(solidMesh(pos, pavingMat, name));
}

/** Sweep a rounded white kerb profile along a 3D world polyline [(x, baseY, z), ...]. */
function sweepRoundedKerb(
  line: [number, number, number][],
  width: number,
  height: number,
  bottomDrop = 0.04,
): number[] {
  const hw = width / 2;
  const profile: [number, number][] = [
    [-hw, -bottomDrop],
    [-hw, height * 0.55],
    [-hw * 0.6, height * 0.9],
    [0, height],
    [hw * 0.6, height * 0.9],
    [hw, height * 0.55],
    [hw, -bottomDrop],
  ];
  const frames = line.map((p, i) => {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[2] - a[2];
    const l = Math.hypot(dx, dz) || 1;
    return { p, nx: -dz / l, nz: dx / l };
  });
  const pt = (f: { p: [number, number, number]; nx: number; nz: number }, [off, dy]: [number, number]): number[] => [
    f.p[0] + f.nx * off,
    f.p[1] + dy,
    f.p[2] + f.nz * off,
  ];
  const out: number[] = [];
  for (let i = 1; i < frames.length; i++) {
    for (let k = 1; k < profile.length; k++) {
      pushQuad(out, pt(frames[i - 1], profile[k - 1]), pt(frames[i - 1], profile[k]), pt(frames[i], profile[k]), pt(frames[i], profile[k - 1]));
    }
  }
  for (const f of [frames[0], frames[frames.length - 1]]) {
    for (let k = 2; k < profile.length; k++) {
      out.push(...pt(f, profile[0]), ...pt(f, profile[k - 1]), ...pt(f, profile[k]));
    }
  }
  return out;
}

/** Continuous smooth circular corner footpath (R = 2.31 m), tapering Dalí grass strip and narrow east planted border (IMG_2703, IMG_2704, IMG_2552). */
function addCornerFootpath(
  root: THREE.Group,
  white: THREE.Material,
  pavingMat: THREE.Material,
  turfMat: THREE.Material,
): void {
  const cf = data.cornerFootpath;
  const aggregateMat = new THREE.MeshStandardMaterial({ color: "#8a847a", roughness: 0.98, side: THREE.DoubleSide });
  const soilMat = new THREE.MeshStandardMaterial({ color: "#5a4634", roughness: 1, side: THREE.DoubleSide });

  const elev = cornerLine.elev;
  const liftWorld = (x: number, z: number, yOff: number): number[] => [x, siteY(x, z) + yOff, z];
  const liftKerb = (s: number, c: number, yOff: number): number[] => {
    const [x, z] = kerbToWorld(s, c);
    return [x, siteY(x, z) + yOff, z];
  };

  // Build stations along the exact circular arc (tangent to eva-lane-west at s=0 and footpathKerb at s=-5.59)
  // followed by the straight leg to footpathKerb s=2.5. Normal (nx, nz) points east (house-side / inward).
  const { centre, radius, endPoint } = cf.arc;
  const { a0, da, arcLen, straightLen, totalLen } = cornerLine;
  const twLen = Math.hypot(cf.toward[0], cf.toward[1]) || 1;
  const twx = cf.toward[0] / twLen, twz = cf.toward[1] / twLen;

  type Station = { cx: number; cz: number; nx: number; nz: number; t: number; y: number };
  const st: Station[] = [];
  const nArc = 24;
  for (let i = 0; i <= nArc; i++) {
    const f = i / nArc;
    const ang = a0 + da * f;
    const ox = Math.cos(ang), oz = Math.sin(ang);
    const t = (arcLen * f) / totalLen;
    st.push({
      cx: centre[0] + radius * ox,
      cz: centre[1] + radius * oz,
      nx: -ox,
      nz: -oz,
      t,
      y: elev(t),
    });
  }
  const nStraight = 12;
  for (let i = 1; i <= nStraight; i++) {
    const f = i / nStraight;
    const t = (arcLen + straightLen * f) / totalLen;
    st.push({
      cx: endPoint[0] + (cf.straightEnd[0] - endPoint[0]) * f,
      cz: endPoint[1] + (cf.straightEnd[1] - endPoint[1]) * f,
      nx: twx,
      nz: twz,
      t,
      y: elev(t),
    });
  }

  const hw = cf.halfWidth;
  const m = cf.marginWidth;
  const kw = cf.kerbWidth;
  const pavingPos: number[] = [];
  const marginPos: number[] = [];
  const westKerbLine: [number, number, number][] = [];
  const eastKerbLine: [number, number, number][] = [];

  const atOff = (q: Station, off: number, dy: number): number[] =>
    liftWorld(q.cx + q.nx * off, q.cz + q.nz * off, q.y + dy);

  for (let i = 0; i < st.length; i++) {
    const s = st[i];
    const wx = s.cx - s.nx * (hw + kw / 2), wz = s.cz - s.nz * (hw + kw / 2);
    westKerbLine.push([wx, siteY(wx, wz) + s.y - 0.015, wz]);
    const ex = s.cx + s.nx * (hw + kw / 2), ez = s.cz + s.nz * (hw + kw / 2);
    eastKerbLine.push([ex, siteY(ex, ez) + s.y - 0.015, ez]);

    if (i === 0) continue;
    const p = st[i - 1];
    // West aggregate margin
    pushQuad(marginPos, atOff(p, -hw, -0.005), atOff(p, -hw + m, -0.005), atOff(s, -hw + m, -0.005), atOff(s, -hw, -0.005));
    // Terracotta tiled footpath (subdivided across in 3 strips so cross-slope follows siteY)
    const p0 = -hw + m, p1 = hw - m;
    for (let k = 0; k < 3; k++) {
      const d0 = p0 + ((p1 - p0) * k) / 3;
      const d1 = p0 + ((p1 - p0) * (k + 1)) / 3;
      pushQuad(pavingPos, atOff(p, d0, 0), atOff(p, d1, 0), atOff(s, d1, 0), atOff(s, d0, 0));
    }
    // East aggregate margin
    pushQuad(marginPos, atOff(p, hw - m, -0.005), atOff(p, hw, -0.005), atOff(s, hw, -0.005), atOff(s, hw - m, -0.005));
  }

  root.add(
    solidMesh(pavingPos, pavingMat, cf.id + "-paving"),
    solidMesh(marginPos, aggregateMat, cf.id + "-margins"),
    solidMesh(sweepRoundedKerb(westKerbLine, kw, cf.kerbHeight), white, cf.id + "-kerb-west"),
    solidMesh(sweepRoundedKerb(eastKerbLine, kw, cf.kerbHeight), white, cf.id + "-kerb-east"),
  );

  // Recessed terracotta-red transverse slot drain across the foot of the curved Eva ramp, conforming to the live cross-slope (IMG_2552).
  {
    const ds = st[Math.min(11, st.length - 2)];
    const dsNext = st[Math.min(12, st.length - 1)];
    const tLen = Math.hypot(dsNext.cx - ds.cx, dsNext.cz - ds.cz) || 1;
    const tx = (dsNext.cx - ds.cx) / tLen, tz = (dsNext.cz - ds.cz) / tLen;
    const drainW = (hw - m) * 2 + 0.04;
    const redMat = new THREE.MeshStandardMaterial({ color: "#9c4334", roughness: 0.78, metalness: 0.15, side: THREE.DoubleSide });
    const slotDark = new THREE.MeshStandardMaterial({ color: "#231c1a", roughness: 0.9, side: THREE.DoubleSide });
    const drainPt = (uAcross: number, vAlong: number, lift: number): number[] => {
      const px = ds.cx + ds.nx * uAcross + tx * vAlong;
      const pz = ds.cz + ds.nz * uAcross + tz * vAlong;
      return [px, siteY(px, pz) + ds.y + lift, pz];
    };
    const addSlopedQuad = (out: number[], u0: number, u1: number, v0: number, v1: number, lift: number) => {
      pushQuad(out, drainPt(u0, v0, lift), drainPt(u1, v0, lift), drainPt(u1, v1, lift), drainPt(u0, v1, lift));
    };
    const framePos: number[] = [], trenchPos: number[] = [];
    const nSeg = 8;
    for (let i = 0; i < nSeg; i++) {
      const u0 = -drainW / 2 + (drainW * i) / nSeg;
      const u1 = -drainW / 2 + (drainW * (i + 1)) / nSeg;
      addSlopedQuad(framePos, u0, u1, -0.10, +0.10, 0.006);
      if (i > 0 && i < nSeg - 1) addSlopedQuad(trenchPos, u0, u1, -0.06, +0.06, 0.008);
    }
    for (let u = -drainW / 2 + 0.08; u < drainW / 2 - 0.05; u += 0.08) {
      addSlopedQuad(framePos, u - 0.014, u + 0.014, -0.07, +0.07, 0.011);
    }
    root.add(
      solidMesh(framePos, redMat, cf.id + "-red-slot-drain"),
      solidMesh(trenchPos, slotDark, cf.id + "-red-slot-drain-trench"),
    );
  }

  // Tapering white-kerbed green grass strip on the Dalí (west) side of the straight leg, meeting door_sills lawn at s = 2.5.
  const gs = cf.grassStrip;
  const NG = 20;
  const grassPos: number[] = [];
  const roadKerbLine: [number, number, number][] = [];
  const roadKerbW = gs.roadKerbWidth;
  const grassPts: { g: Vec2; wk: Vec2; y: number }[] = [];

  for (let i = 0; i <= NG; i++) {
    const u = i / NG;
    const g = cubic2(gs.westEdge, u);
    const sFk = gs.sStart + (gs.sEnd - gs.sStart) * u;
    const wk: Vec2 = [sFk, gs.eastAcross];
    const [ex, ez] = kerbToWorld(sFk, 2.71);
    const dStraight = Math.hypot(ex - endPoint[0], ez - endPoint[1]);
    const y = elev(Math.min(1, (arcLen + dStraight) / totalLen));
    grassPts.push({ g, wk, y });

    const [rkx, rkz] = kerbToWorld(g[0], g[1] - roadKerbW / 2);
    roadKerbLine.push([rkx, siteY(rkx, rkz) + y - 0.015, rkz]);
  }

  for (let i = 1; i <= NG; i++) {
    const p = grassPts[i - 1], q = grassPts[i];
    for (let k = 0; k < 2; k++) {
      const f0 = k / 2, f1 = (k + 1) / 2;
      const lerp2 = (a: Vec2, b: Vec2, f: number): Vec2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      const p0 = lerp2(p.g, p.wk, f0), p1 = lerp2(p.g, p.wk, f1);
      const q0 = lerp2(q.g, q.wk, f0), q1 = lerp2(q.g, q.wk, f1);
      pushQuad(grassPos, liftKerb(p0[0], p0[1], p.y - 0.012), liftKerb(p1[0], p1[1], p.y - 0.012), liftKerb(q1[0], q1[1], q.y - 0.012), liftKerb(q0[0], q0[1], q.y - 0.012));
    }
  }
  root.add(
    solidMesh(grassPos, turfMat, gs.id),
    solidMesh(sweepRoundedKerb(roadKerbLine, roadKerbW, cf.kerbHeight, 0.14), white, gs.id + "-road-kerb"),
  );

  // Narrow white-kerbed planted border wrapping along the house-side (east) edge of the curved footpath.
  const pb = cf.plantedBorder;
  const borderPos: number[] = [];
  const borderKerbLine: [number, number, number][] = [];
  const borderPts: { inner: Vec2; outer: Vec2; y: number }[] = [];

  for (const s of st) {
    if (s.t < pb.tStart - 1e-4 || s.t > pb.tEnd + 1e-4) continue;
    const bw = s.t > pb.taperFrom ? pb.width * Math.max(0.05, (pb.tEnd - s.t) / (pb.tEnd - pb.taperFrom)) : pb.width;
    const inner: Vec2 = [s.cx + s.nx * (hw + kw), s.cz + s.nz * (hw + kw)];
    const outer: Vec2 = [s.cx + s.nx * (hw + kw + bw), s.cz + s.nz * (hw + kw + bw)];
    borderPts.push({ inner, outer, y: s.y });
    const kx = outer[0] + s.nx * (pb.kerbWidth / 2), kz = outer[1] + s.nz * (pb.kerbWidth / 2);
    borderKerbLine.push([kx, siteY(kx, kz) + s.y - 0.015, kz]);
  }
  for (let i = 1; i < borderPts.length; i++) {
    const p = borderPts[i - 1], q = borderPts[i];
    pushQuad(borderPos, liftWorld(p.inner[0], p.inner[1], p.y + 0.025), liftWorld(p.outer[0], p.outer[1], p.y + 0.025), liftWorld(q.outer[0], q.outer[1], q.y + 0.025), liftWorld(q.inner[0], q.inner[1], q.y + 0.025));
  }
  root.add(
    solidMesh(borderPos, soilMat, pb.id + "-soil"),
    solidMesh(sweepRoundedKerb(borderKerbLine, pb.kerbWidth, cf.kerbHeight * 0.85), white, pb.id + "-kerb"),
  );
}

/** Structural Calle Eva west garden walls, doors, sloping SE patios and curved Dalí corner footpath (visible in Layout and Show details). */
export function addEvaWestFrontages(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;
  root.userData.structural = true;

  const white = plasterMaterial("#f7f4ec");
  white.side = THREE.DoubleSide;
  const timber = new THREE.MeshStandardMaterial({ color: "#5d3b26", roughness: 0.88 });
  const iron = new THREE.MeshStandardMaterial({ color: "#2b2e30", roughness: 0.5, metalness: 0.55 });
  const pavingMat = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 0.92, side: THREE.DoubleSide });
  const turfMat = new THREE.MeshStandardMaterial({ color: "#6d8a48", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const copingH = 0.07;

  const addWallSpan = (a: Vec2, b: Vec2, height: number, thickness: number, name: string) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    if (len < 0.05) return;
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    const base = Math.min(siteY(...a), siteY(...b)) + data.datumOffset - 0.12;
    const top = siteY(mx, mz) + data.datumOffset + height;
    const h = Math.max(0.2, top - base);
    const rotY = -Math.atan2(dz, dx);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thickness), white);
    mesh.position.set(mx, base + h / 2, mz);
    mesh.rotation.y = rotY;
    mesh.name = name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.noDrape = true;
    mesh.userData.structural = true;
    root.add(mesh);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, copingH, thickness + 0.05), white);
    cap.position.set(mx, top + copingH / 2, mz);
    cap.rotation.y = rotY;
    cap.name = name + "-coping";
    cap.castShadow = true;
    cap.receiveShadow = true;
    cap.userData.noDrape = true;
    cap.userData.structural = true;
    root.add(cap);
  };

  for (const w of data.walls) {
    const a = axis.at(w.from[0], w.from[1]);
    const b = axis.at(w.to[0], w.to[1]);
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    const ux = dx / len, uz = dz / len;

    if (!w.door) {
      if ("sloping" in w && w.sloping) {
        addSlopingWallSpan(root, a, b, w.height, w.thickness, white, copingH, w.id);
      } else {
        addWallSpan(a, b, w.height, w.thickness, w.id);
      }
      continue;
    }

    const d = w.door;
    const d0 = Math.max(0, d.at - d.width / 2);
    const d1 = Math.min(len, d.at + d.width / 2);
    const p0: Vec2 = [a[0] + ux * d0, a[1] + uz * d0];
    const p1: Vec2 = [a[0] + ux * d1, a[1] + uz * d1];
    const pm: Vec2 = [a[0] + ux * d.at, a[1] + uz * d.at];

    addWallSpan(a, p0, w.height, w.thickness, `${w.id}-a`);
    addWallSpan(p1, b, w.height, w.thickness, `${w.id}-b`);

    // Wall lintel strip above the door opening if wall is taller than door.
    if (w.height > d.height + 0.04) {
      const lintelH = w.height - d.height;
      const top = siteY(...pm) + data.datumOffset + w.height;
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(d.width + 0.04, lintelH, w.thickness), white);
      lintel.position.set(pm[0], top - lintelH / 2, pm[1]);
      lintel.rotation.y = -Math.atan2(dz, dx);
      lintel.name = `${w.id}-lintel`;
      lintel.castShadow = lintel.receiveShadow = true;
      lintel.userData.noDrape = true;
      lintel.userData.structural = true;
      root.add(lintel);
    }

    const doorGroup = buildDoor(d.width, d.height, w.thickness, d.arched, white, timber, iron, d.id);
    doorGroup.position.set(pm[0], siteY(...pm) + data.datumOffset, pm[1]);
    doorGroup.rotation.y = -Math.atan2(dz, dx);
    root.add(doorGroup);
  }

  // Sloping terracotta SE front patios between eva-west-se-wall-dali and 6264401UF1366S_part3.
  for (const pt of data.patios) {
    addSlopingPatioFloor(root, pt.s[0], pt.s[1], pt.c[0], pt.c[1], pavingMat, pt.id + "-floor");
  }

  // Continuous curved Eva–Dalí corner footpath, tapering Dalí grass strip and narrow east planted border.
  addCornerFootpath(root, white, pavingMat, turfMat);

  scene.add(root);
}

/** Ceramic letter-tile plaque: dark capitals in a dark border on white glaze (IMG_2549, IMG_2551). */
function letterTilesTexture(text: string, aspect: number): THREE.CanvasTexture {
  const tile = 64, high = Math.round(tile * aspect);
  const canvas = document.createElement("canvas");
  canvas.width = tile * text.length;
  canvas.height = high;
  const g = canvas.getContext("2d")!;
  [...text].forEach((ch, i) => {
    const x = i * tile;
    g.fillStyle = "#f5f2ea";
    g.fillRect(x, 0, tile, high);
    g.strokeStyle = "#1b2230";
    g.lineWidth = 5;
    g.strokeRect(x + 4, 4, tile - 8, high - 8);
    g.strokeStyle = "rgba(80,80,80,0.35)";
    g.lineWidth = 2;
    g.strokeRect(x + 1, 1, tile - 2, high - 2);
    g.fillStyle = "#141821";
    g.font = `bold ${Math.round(high * 0.62)}px Georgia, serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(ch, x + tile / 2, high / 2 + 3, tile - 12);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Short green bollard with flanged collar and bright yellow domed top (IMG_2551, IMG_2553). */
function buildGreenYellowBollard(height: number, radius: number): THREE.Group {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: "#2d5a42", roughness: 0.72, metalness: 0.15 });
  const yellow = new THREE.MeshStandardMaterial({ color: "#e5b828", roughness: 0.55 });
  const baseH = 0.05;
  const bodyH = height * 0.62;
  const topH = height - baseH - bodyH - radius * 0.75;

  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.38, radius * 1.48, baseH, 14), green);
  base.position.y = baseH / 2;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.12, radius * 1.25, 0.06, 14), green);
  collar.position.y = baseH + 0.03;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 1.04, bodyH, 14), green);
  body.position.y = baseH + bodyH / 2;
  const yellowBand = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.9, radius * 0.92, Math.max(0.06, topH), 14), yellow);
  yellowBand.position.y = baseH + bodyH + Math.max(0.06, topH) / 2;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.9, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), yellow);
  dome.position.y = baseH + bodyH + Math.max(0.06, topH);

  for (const m of [base, collar, body, yellowBand, dome]) {
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.noDrape = true;
    g.add(m);
  }
  return g;
}

/** Flush dark-grey metal inspection hatch set into the lawn (IMG_2552, IMG_2555). */
function buildInspectionHatch(length: number, width: number): THREE.Group {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: "#3b4043", roughness: 0.75, metalness: 0.4 });
  const lidMat = new THREE.MeshStandardMaterial({ color: "#555a5e", roughness: 0.68, metalness: 0.45 });
  const keyMat = new THREE.MeshStandardMaterial({ color: "#1d2022", roughness: 0.85 });

  const frame = new THREE.Mesh(new THREE.BoxGeometry(length, 0.025, width), frameMat);
  frame.position.y = 0.012;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(length - 0.06, 0.014, width - 0.06), lidMat);
  lid.position.y = 0.026;
  g.add(frame, lid);
  for (const sgn of [-1, 1]) {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, 0.02), keyMat);
    key.position.set(sgn * (length * 0.34), 0.034, 0);
    g.add(key);
  }
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.receiveShadow = true;
      m.userData.noDrape = true;
    }
  });
  return g;
}

/** Compact white bullet CCTV camera head mounted under the Eva corner lantern (IMG_2552). */
function buildLanternCctv(): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: "#ecebe6", roughness: 0.42 });
  const dark = new THREE.MeshStandardMaterial({ color: "#191c1f", roughness: 0.25, metalness: 0.4 });
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.045, 10), dark);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.14), white);
  arm.position.set(0, 0, 0.07);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.17, 12).rotateX(Math.PI / 2), white);
  body.position.set(0, -0.015, 0.16);
  body.rotation.x = 0.24;
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 10).rotateX(Math.PI / 2), dark);
  lens.position.set(0, -0.035, 0.245);
  lens.rotation.x = 0.24;
  for (const m of [collar, arm, body, lens]) {
    m.castShadow = true;
    m.userData.noDrape = true;
    g.add(m);
  }
  return g;
}

/** Narrow columnar Mediterranean cypress behind the SE rose bed (IMG_2553). */
function buildCypress(height: number, radius: number, seed: number): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: "#4e3e30", roughness: 0.95 });
  const greens = ["#243a22", "#2d4729", "#1d311c"];
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.14, radius * 0.22, height * 0.35, 7), trunkMat);
  trunk.position.y = height * 0.175;
  g.add(trunk);

  const layers = 6;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = radius * (1.0 - t * 0.72) * (0.94 + ((seed * 17 + i * 13) % 9) * 0.015);
    const h = height * (0.28 - t * 0.05);
    const mat = new THREE.MeshStandardMaterial({ color: greens[i % greens.length], roughness: 0.92 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), mat);
    cone.position.set(
      (((seed + i * 7) % 5) - 2) * 0.015,
      height * (0.22 + t * 0.68),
      (((seed + i * 11) % 5) - 2) * 0.015,
    );
    cone.rotation.y = i * 0.7;
    cone.castShadow = true;
    cone.receiveShadow = true;
    cone.userData.noDrape = true;
    g.add(cone);
  }
  return g;
}

function normalOf(dir: string): Vec2 {
  if (dir === "sw") return [-AXIS_U[0], -AXIS_U[1]];
  if (dir === "ne") return [AXIS_U[0], AXIS_U[1]];
  if (dir === "se") return [AXIS_R[0], AXIS_R[1]];
  return [-AXIS_R[0], -AXIS_R[1]]; // "nw"
}

/** Potted terracotta planter with dark soil and small Mediterranean shrub. */
function buildTerracottaPlanter(seed: number): THREE.Group {
  const g = new THREE.Group();
  const clay = new THREE.MeshStandardMaterial({ color: "#b55d3c", roughness: 0.85 });
  const soil = new THREE.MeshStandardMaterial({ color: "#4a3828", roughness: 1 });
  const potH = 0.42;
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, potH, 12), clay);
  pot.position.y = potH / 2;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.055, 12), clay);
  rim.position.y = potH - 0.025;
  const topSoil = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 12), soil);
  topSoil.position.y = potH - 0.03;
  for (const m of [pot, rim, topSoil]) {
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.noDrape = true;
    g.add(m);
  }
  const shrub = looseShrub({
    width: 0.48,
    depth: 0.48,
    height: 0.45 + ((seed * 17) % 5) * 0.04,
    seed,
    leaf: "small",
    leafSize: [0.055, 0.035],
    greens: ["#3d5e2f", "#4c7039", "#5c8044"],
    stems: 4,
    flowers: seed % 2 === 0 ? { count: 10, colour: "#d64572" } : undefined,
  });
  shrub.position.y = potH - 0.04;
  shrub.traverse((o) => { o.userData.noDrape = true; });
  g.add(shrub);
  return g;
}

/** Compact white/wrought-iron patio bistro table with two chairs. */
function buildPatioTableSet(): THREE.Group {
  const g = new THREE.Group();
  const frame = new THREE.MeshStandardMaterial({ color: "#e8e4da", roughness: 0.65, metalness: 0.15 });
  const topMat = new THREE.MeshStandardMaterial({ color: "#f3efe6", roughness: 0.75 });
  const cushion = new THREE.MeshStandardMaterial({ color: "#c97a57", roughness: 0.92 });

  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 16), topMat);
  tableTop.position.y = 0.72;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.7, 10), frame);
  post.position.y = 0.35;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.035, 12), frame);
  foot.position.y = 0.018;
  g.add(tableTop, post, foot);

  for (const sgn of [-1, 1]) {
    const chair = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.42), cushion);
    seat.position.y = 0.44;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.04), frame);
    back.position.set(0, 0.66, -0.19);
    chair.add(seat, back);
    for (const lx of [-0.18, 0.18]) {
      for (const lz of [-0.18, 0.18]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.44, 6), frame);
        leg.position.set(lx, 0.22, lz);
        chair.add(leg);
      }
    }
    chair.position.set(0, 0, sgn * 0.74);
    chair.rotation.y = sgn > 0 ? Math.PI : 0;
    g.add(chair);
  }

  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.noDrape = true;
    }
  });
  return g;
}

/** Show-details pass for Calle Eva west & Pintor Dalí corner. */
export function addEvaWestFrontageDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;

  const guard = scene.userData.decorationClearance as Guard | undefined;
  const clear = (p: Vec2, r: number) => !guard || guard(p[0], p[1], r);

  const root = new THREE.Group();
  root.name = data.id + "-details";
  root.userData.noDrape = true;

  // 1. Short green & yellow-topped bollards at both corners of eva-west-lawn-island (IMG_2551, IMG_2553, IMG_2705).
  for (const b of data.bollards) {
    const p = axis.at(b.s, b.c);
    if (clear(p, b.radius + 0.04)) {
      const bollard = buildGreenYellowBollard(b.height, b.radius);
      bollard.name = b.id;
      bollard.position.set(p[0], siteY(...p) + data.lawnOffset, p[1]);
      root.add(bollard);
    }
  }

  // 2. Two flush dark-grey metal inspection hatches in eva-west-lawn-island (IMG_2552, IMG_2555).
  const laneYaw = -Math.atan2(AXIS_U[1], AXIS_U[0]);
  for (const h of data.hatches) {
    const p = axis.at(h.s, h.c);
    const hatch = buildInspectionHatch(h.length, h.width);
    hatch.name = h.id;
    hatch.position.set(p[0], siteY(...p) + data.lawnOffset, p[1]);
    hatch.rotation.y = laneYaw;
    root.add(hatch);
  }

  // 3. Small white CCTV camera head mounted just beneath the lantern head on eva-west-lantern (IMG_2552).
  {
    const cam = data.lanternCctv;
    const p = axis.at(cam.s, cam.c);
    const head = buildLanternCctv();
    head.name = cam.id;
    head.position.set(p[0], siteY(...p) + data.lawnOffset + cam.heightAboveLawn, p[1]);
    head.rotation.y = Math.atan2(AXIS_U[0], AXIS_U[1]) + 0.45;
    root.add(head);
  }

  // 4. CALLE EVA and CALLE EVA 23 ceramic tile plaques (IMG_2551, IMG_2553, IMG_2549).
  for (const pl of data.plaques) {
    const p = axis.at(pl.s, pl.c);
    const [nx, nz] = normalOf(pl.normal);
    const width = pl.text.length * pl.tileW;
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(width, pl.tileH),
      new THREE.MeshStandardMaterial({ map: letterTilesTexture(pl.text, pl.tileH / pl.tileW), roughness: 0.45 }),
    );
    plaque.name = pl.id;
    plaque.position.set(p[0], siteY(...p) + data.datumOffset + pl.y, p[1]);
    plaque.rotation.y = Math.atan2(nx, nz);
    plaque.userData.noDrape = true;
    root.add(plaque);
  }

  // 5. Two narrow dark-green cypresses behind the SE rose bed (IMG_2553).
  let seed = 421;
  for (const cy of data.cypresses) {
    const p = axis.at(cy.s, cy.c);
    if (!clear(p, cy.radius)) continue;
    const tree = buildCypress(cy.height, cy.radius, seed++);
    tree.name = cy.id;
    tree.position.set(p[0], siteY(...p) + data.soilOffset - 0.02, p[1]);
    root.add(tree);
  }

  // 6. Bougainvillea, white jasmine and blue plumbago climbers (IMG_2549, IMG_2551, IMG_2553, IMG_2555, IMG_2704).
  for (const cl of data.climbers) {
    const a = axis.at(cl.from[0], cl.from[1]);
    const b = axis.at(cl.to[0], cl.to[1]);
    const totalLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const pieces = Math.max(1, Math.ceil(totalLen / 1.4));
    const pieceLen = totalLen / pieces;
    const [nx, nz] = normalOf(cl.side);
    const rotY = Math.atan2(nx, nz);

    for (let i = 0; i < pieces; i++) {
      const t = (i + 0.5) / pieces;
      const wx = a[0] + (b[0] - a[0]) * t;
      const wz = a[1] + (b[1] - a[1]) * t;
      const cx = wx + nx * (cl.depth / 2);
      const cz = wz + nz * (cl.depth / 2);
      if (!clear([cx, cz], Math.hypot(pieceLen, cl.depth) / 2)) continue;

      const plant = wallClimber({
        length: pieceLen,
        height: cl.height * (0.88 + ((seed * 19) % 9) * 0.025),
        depth: cl.depth,
        seed: seed++,
        flowers: Math.round(cl.flowers / pieces),
        flowerColour: cl.colour,
      });
      const holder = new THREE.Group();
      plant.position.set(-pieceLen / 2, 0, 0);
      holder.add(plant);
      holder.name = `${cl.id}-${i}`;
      holder.position.set(wx, siteY(wx, wz) + data.datumOffset + cl.base, wz);
      holder.rotation.y = rotY;
      holder.traverse((o) => { o.userData.noDrape = true; });
      root.add(holder);
    }
  }

  // 7. Tall leaning loquat tree on the NW side overhanging the lane (IMG_2549, IMG_2553).
  // Trunk sits at (s = 18.0, c = -2.2), clearing both buildings (0.69 m) and the 1.2 m Eva route (1.30 m).
  {
    const lq = data.loquat;
    const p = axis.at(lq.s, lq.c);
    const holder = new THREE.Scene();
    holder.userData = { ...scene.userData };
    addSprites(holder, "tree", [{ x: p[0], z: p[1], scale: lq.scale, y: siteY(...p) + data.datumOffset, clearance: 0.3 }]);
    for (const child of [...holder.children]) {
      child.name = lq.id;
      child.userData.noDrape = true;
      root.add(child);
    }
  }

  // 8. Potted terracotta planters and compact bistro sets inside the three SE front patios.
  for (const pt of data.patios) {
    if (pt.table) {
      const tp = axis.at(pt.table[0], pt.table[1]);
      if (clear(tp, 0.95)) {
        const set = buildPatioTableSet();
        set.name = `${pt.id}-bistro`;
        set.position.set(tp[0], siteY(...tp) + data.datumOffset, tp[1]);
        set.rotation.y = laneYaw + (seed % 3) * 0.25;
        root.add(set);
      }
    }
    pt.planters.forEach((pl, idx) => {
      const pp = axis.at(pl[0], pl[1]);
      if (!clear(pp, 0.3)) return;
      const pot = buildTerracottaPlanter(seed++);
      pot.name = `${pt.id}-planter-${idx}`;
      pot.position.set(pp[0], siteY(...pp) + data.datumOffset, pp[1]);
      root.add(pot);
    });
  }

  // 9. Low Mediterranean greenery in the narrow white-kerbed corner planted border (IMG_2703, IMG_2704).
  {
    const cf = data.cornerFootpath;
    const pb = cf.plantedBorder;
    const { centre, radius, startPoint, endPoint } = cf.arc;
    const a0 = Math.atan2(startPoint[1] - centre[1], startPoint[0] - centre[0]);
    const a1 = Math.atan2(endPoint[1] - centre[1], endPoint[0] - centre[0]);
    let da = a1 - a0;
    if (da > Math.PI) da -= 2 * Math.PI;
    if (da < -Math.PI) da += 2 * Math.PI;
    const arcLen = radius * Math.abs(da);
    const straightLen = Math.hypot(cf.straightEnd[0] - endPoint[0], cf.straightEnd[1] - endPoint[1]);
    const totalLen = arcLen + straightLen;
    const twLen = Math.hypot(cf.toward[0], cf.toward[1]) || 1;
    const twx = cf.toward[0] / twLen, twz = cf.toward[1] / twLen;
    const off = cf.halfWidth + cf.kerbWidth + pb.width * 0.5;
    const count = 6;
    for (let i = 0; i < count; i++) {
      const t = pb.tStart + 0.08 + ((pb.taperFrom - pb.tStart - 0.1) * i) / (count - 1);
      const dist = t * totalLen;
      let cx: number, cz: number, nx: number, nz: number;
      if (dist <= arcLen) {
        const ang = a0 + da * (dist / arcLen);
        const ox = Math.cos(ang), oz = Math.sin(ang);
        cx = centre[0] + radius * ox;
        cz = centre[1] + radius * oz;
        nx = -ox;
        nz = -oz;
      } else {
        const f = (dist - arcLen) / straightLen;
        cx = endPoint[0] + (cf.straightEnd[0] - endPoint[0]) * f;
        cz = endPoint[1] + (cf.straightEnd[1] - endPoint[1]) * f;
        nx = twx;
        nz = twz;
      }
      const p: Vec2 = [cx + nx * off, cz + nz * off];
      if (!clear(p, 0.24)) { seed++; continue; }
      const yOff = cf.startOffset + (cf.endOffset - cf.startOffset) * t + 0.02;
      const shrub = looseShrub({
        width: 0.42,
        depth: 0.36,
        height: 0.36 + ((seed * 13) % 5) * 0.05,
        seed: seed++,
        leaf: "small",
        leafSize: [0.05, 0.032],
        greens: ["#3b5a2c", "#4b6d37", "#5a7c42"],
        stems: 4,
        flowers: i % 2 === 0 ? { count: 9, colour: i === 2 ? "#c82d7a" : "#e5d56a" } : undefined,
      });
      shrub.name = `${pb.id}-shrub-${i}`;
      shrub.position.set(p[0], siteY(...p) + yOff, p[1]);
      shrub.traverse((o) => { o.userData.noDrape = true; });
      root.add(shrub);
    }
  }

  scene.add(root);
}
