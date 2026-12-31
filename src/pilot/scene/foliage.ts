import { gateTroughs } from "./elenaLaneRepairs";
import { addElenaPlantFinish } from "./elenaPlantFinish";
import { westEdges, westPlanting, westPatioY, northEdges, northPatioY, planting as patioHedge } from "./northPatios";
import { plantGatewayPatio } from "../areas/NP1/planting";
import { southBeds } from "../areas/NP1/planting";
import { floor as patioFloor, onPatio, patioFront, patioWest } from "../areas/NP1/plan";
import { checkpoint, replaceBeds, station } from "../areas/W1/plan";
import { gateHedges, patioHedges, patioShrubs, patioTrees } from "../areas/MP1/patios";
import { benchPlants } from "../areas/MP2/gate";
import { poolWestFront, westVines } from "../areas/MP1/westFronts";
import * as northSides from "../areas/NP2/plan";
import { hedge as isabelHedge, laneHedge } from "../areas/NP4/plan";
import walls from "../../../data/lane_walls.json";
import junction from "../../../data/elena_junction_details.json";
import north from "../../../data/elena_north.json";
import objects from "../../../data/objects.json";
import { BIN_OFFSET } from "./props";
import { atElena25, besideElena25, elena25FarPots, elena25Pot, elena25Shrubs, threshold } from "./elena25";
import { alberto22BigLeaf, alberto22FarPots, alberto22Jade, alberto22Shrubs, HALL_22_FLOOR } from "./alberto22";
import bedsSouth from "../../../data/elena_south_beds.json";
import { lawns } from "./south";
import { onPoolDeck } from "./poolPlan";
import garden from "../../../data/cervantes_garden_door.json";
import lawn from "../../../data/junction_lawns.json";
import { frameFrom, toWorld, toLocal, type P2 } from "../util/geom";
import * as THREE from "three";
import poolFronts from "../../../data/north_pool_frontages.json";
import { hashString, mulberry32, range, type Rng } from "../util/rng";
import { bark } from "../render/materials/surfaces";
import type { Mats } from "./materials";
import { bedMound, narrowBed } from "./bedFit";
import type { Architecture } from "./architecture";
import { MeshBuilder } from "../util/mesh";
import { INNER, INNER_LENGTH, SOUTH, RAMP, GATE, RISE, DECK, LANES, laneProject, MIGUEL, MIGUEL_HW, MIGUEL_LEN, WALK, WALK_FLOOR, WALK_GARDEN, WALK_COURT } from "./site";

/** Accumulates instance transforms and colours for one geometry, then emits an InstancedMesh. */
class Scatter {
  mats: THREE.Matrix4[] = [];
  cols: THREE.Color[] = [];
  constructor(public geo: THREE.BufferGeometry, public mat: THREE.Material, public cast = true) {}
  add(m: THREE.Matrix4, c: THREE.Color): void {
    this.mats.push(m.clone());
    this.cols.push(c.clone());
  }
  build(name: string): THREE.InstancedMesh | null {
    if (!this.mats.length) return null;
    const im = new THREE.InstancedMesh(this.geo, this.mat, this.mats.length);
    for (let i = 0; i < this.mats.length; i++) {
      im.setMatrixAt(i, this.mats[i]);
      im.setColorAt(i, this.cols[i]);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = this.cast;
    im.receiveShadow = true;
    im.name = name;
    im.computeBoundingSphere();
    return im;
  }

  // Partition high-count leaf batches once. Three culls each sphere
  // independently for the main view, reflections and shadow cameras.
  leafBatches(name: string, cellSize: number, distant?: number[]) {
    const batches: THREE.InstancedMesh[] = [];
    if (cellSize) {
      const cells = new Map<string, number[]>();
      for (let i = 0; i < this.mats.length; i++) {
        const m = this.mats[i].elements;
        const key = Math.floor(m[12] / cellSize) + "," + Math.floor(m[14] / cellSize);
        let ids = cells.get(key);
        if (!ids) cells.set(key, ids = []);
        ids.push(i);
      }
      for (const ids of cells.values()) {
        const geo = this.geo.clone();
        // Preserve the shader's original gl_InstanceID after regrouping.
        // Zero means an unpartitioned mesh on this shared leaf material.
        geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(Float32Array.from(ids, i => i + 1), 1));
        const cell = new Scatter(geo, this.mat, this.cast);
        for (const i of ids) {
          cell.mats.push(this.mats[i]);
          cell.cols.push(this.cols[i]);
        }
        // Local blades span y=0..1. Bound gust * flex at one. Expand
        // before computing the object sphere so instance scale applies.
        geo.computeBoundingSphere();
        geo.boundingSphere!.radius += .06 * Math.hypot(1, .6, 1);
        const mesh = cell.build(name)!;
        if (distant) addLeafDistanceRange(mesh, distant);
        batches.push(mesh);
      }
    } else {
      const mesh = this.build(name);
      if (mesh) batches.push(mesh);
    }
    return batches;
  }
}

// Scratch space shared across cells. Rebuild from the actual camera so
// a reflection or second view never uses the main camera's clip planes.
const leafClip = new THREE.Matrix4();
const leafFrustum = new THREE.Frustum();

// Keep a single vertex/instance buffer. Only change which triangles
// are submitted. The cached shadow always uses the full silhouette.
function addLeafDistanceRange(mesh: THREE.InstancedMesh, distant: number[]) {
  const geo = mesh.geometry;
  const full = geo.index!.count;
  geo.setIndex([...geo.index!.array, ...distant]);
  const near = () => geo.setDrawRange(0, full);
  near();
  mesh.onBeforeShadow = near;
  // Long hedge cells can pass Three's sphere test while entirely offscreen.
  // Include the maximum local bend before transforming each blade, then
  // allow a millimetre for rounding. As below, cell space is world space.
  geo.computeBoundingBox();
  geo.boundingBox!.expandByScalar(.06);
  mesh.computeBoundingBox();
  const box = mesh.boundingBox!.expandByScalar(.001);
  const count = mesh.count;
  mesh.onAfterRender = () => { mesh.count = count; };
  const eye = new THREE.Vector3();
  mesh.onBeforeRender = (_r, _scene, camera) => {
    leafClip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    leafFrustum.setFromProjectionMatrix(leafClip);
    if (!leafFrustum.intersectsBox(box)) {
      // Three skips instanced draws with zero instances. Restore the
      // count in onAfterRender so shadow passes keep every blade.
      mesh.count = 0;
      return;
    }
    const sphere = mesh.boundingSphere!;
    eye.setFromMatrixPosition(camera.matrixWorld);
    // This group and its parents have identity transforms. Keep the
    // closest edge of each cell detailed while walking beside the bed.
    if (eye.distanceToSquared(sphere.center) > (sphere.radius + 4.5) ** 2)
      geo.setDrawRange(full, distant.length);
    else near();
  };
}

// Only for opaque, stationary geometry. Group whole pieces by their centre,
// retaining insertion order within each cell and bounding every vertex.
function staticRanges(parts: THREE.BufferGeometry[]) {
  const cells = new Map<number, { box: THREE.Box3; pieces: THREE.BufferGeometry[] }>();
  const box = new THREE.Box3(), centre = new THREE.Vector3();
  for (const part of parts) {
    box.setFromBufferAttribute(part.getAttribute("position") as THREE.BufferAttribute);
    box.getCenter(centre);
    // Keep the existing 8 m cells contiguous. Four smaller boxes let
    // the visible range start or end partway through a boundary cell.
    const x = Math.floor(centre.x/4), z = Math.floor(centre.z/4);
    const cell8 = Math.floor(x/2)*1024 + Math.floor(z/2);
    const key = 4*cell8 + 2*(x & 1) + (z & 1);
    let cell = cells.get(key);
    if (!cell) {
      cell = { box: new THREE.Box3(), pieces: [] };
      cells.set(key,cell);
    }
    cell.box.union(box);
    cell.pieces.push(part);
  }
  parts.length = 0;
  let end = 0;
  return [...cells.keys()].sort((a,b) => a-b).map(key => {
    const { box, pieces } = cells.get(key)!;
    const start = end;
    for (const piece of pieces) {
      parts.push(piece);
      end += (piece.index ?? piece.getAttribute("position")).count;
    }
    return { start, end, box: box.expandByScalar(.001) };
  });
}

function addStaticRanges(mesh: THREE.Mesh, ranges: ReturnType<typeof staticRanges>) {
  const geo = mesh.geometry;
  const restore = () => geo.setDrawRange(0,geo.index!.count);
  restore();
  mesh.onBeforeShadow = restore;
  mesh.onAfterRender = restore;
  mesh.onBeforeRender = (_r, _scene, camera) => {
    leafClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld);
    leafFrustum.setFromProjectionMatrix(leafClip);
    // Trim only the ends. Including gaps keeps the batch at one draw.
    let first = 0, last = ranges.length-1;
    while (first<=last && !leafFrustum.intersectsBox(ranges[first].box)) first++;
    if (first>last) {
      geo.setDrawRange(0,0);
      return;
    }
    while (last>first && !leafFrustum.intersectsBox(ranges[last].box)) last--;
    const start = ranges[first].start;
    geo.setDrawRange(start,ranges[last].end-start);
  };
}

// The two pool patches extend the garden batch's sphere across the pool.
// Keep one draw when both are visible, but only submit the visible ranges.
function addSoilRanges(mesh: THREE.Mesh, poolVertex: number, poolIndex: number) {
  const geo = mesh.geometry;
  const full = geo.index!.count;
  const positions = geo.getAttribute("position").array;
  const bounds = (start: number, end: number) => {
    // View the merged vertex data without copying it or uploading a second buffer.
    const part = new THREE.BufferGeometry();
    part.setAttribute("position", new THREE.BufferAttribute(positions.subarray(start,end),3));
    part.computeBoundingSphere();
    return part.boundingSphere!;
  };
  const gardens = bounds(0, poolVertex*3);
  const pool = bounds(poolVertex*3, positions.length);
  const restore = () => geo.setDrawRange(0,full);
  restore();
  mesh.onBeforeShadow = restore;
  mesh.onAfterRender = restore;
  mesh.onBeforeRender = (_r, _scene, camera) => {
    leafClip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld);
    leafFrustum.setFromProjectionMatrix(leafClip);
    const start = leafFrustum.intersectsSphere(gardens) ? 0 : poolIndex;
    const end = leafFrustum.intersectsSphere(pool) ? full : poolIndex;
    geo.setDrawRange(start,end-start);
  };
}

/** Flat leaf blade, base at the origin, tip at +y = 1, in the xy plane. */
function leafGeo(w = 0.42): THREE.BufferGeometry {
  const pts: [number, number][] = [[0, 0], [w * 0.45, 0.25], [w * 0.5, 0.5], [w * 0.32, 0.78], [0, 1], [-w * 0.32, 0.78], [-w * 0.5, 0.5], [-w * 0.45, 0.25]];
  const pos: number[] = [];
  const uv: number[] = [];
  const nor: number[] = [];
  for (const [x, y] of pts) {
    // slight fold along the midrib
    pos.push(x, y, -Math.abs(x) * 0.35);
    uv.push(x / w + 0.5, y);
    nor.push(0, 0, 1);
  }
  const idx: number[] = [];
  for (let i = 1; i < pts.length - 1; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Narrow pointed blade (agave, bird of paradise, lawn tuft), base at the origin, tip at +y = 1. */
function bladeGeo(w = 0.16, fold = 0.5): THREE.BufferGeometry {
  const pts: [number, number][] = [[0, 0], [w * 0.5, 0.12], [w * 0.48, 0.45], [w * 0.28, 0.78], [0, 1], [-w * 0.28, 0.78], [-w * 0.48, 0.45], [-w * 0.5, 0.12]];
  const pos: number[] = [];
  const uv: number[] = [];
  for (const [x, y] of pts) {
    pos.push(x, y, -Math.abs(x) * fold - y * y * 0.12);
    uv.push(x / w + 0.5, y);
  }
  const idx: number[] = [];
  for (let i = 1; i < pts.length - 1; i++) idx.push(0, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** One overlapping hibiscus petal, rising from a narrow throat and
 * curling back at the rounded, slightly crimped outer edge. */
function hibiscusPetal(): THREE.BufferGeometry {
  const pos:number[]=[], uv:number[]=[], indices:number[]=[];
  const rows=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];
  for(const [i,[radius,halfAngle,height]] of rows.entries()){
    for(let k=0;k<=6;k++){
      const u=k/3-1, a=halfAngle*u+radius*.19;
      const r=radius*(1-.15*u*u*radius+.019*Math.sin(8*u)*radius);
      const y=height+radius*(.066*u+.085*u*u+.033*Math.cos(9*u)*radius);
      pos.push(Math.cos(a)*r,y,Math.sin(a)*r);
      uv.push(k/6,radius);
      if(i && k){
        const n=i*7+k;
        indices.push(n-8,n-7,n,n-8,n,n-1);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** Three papery bracts around a centre (bougainvillea) or a five-petal flower. */
function bractGeo(petals = 3): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let k = 0; k < petals; k++) {
    const a = (k / petals) * Math.PI * 2;
    const base = pos.length / 3;
    const ring: [number, number, number][] = [[0, 0, 0]];
    for (let j = 0; j <= 6; j++) {
      const t = (j / 6 - 0.5) * 1.6;
      const r = 1.0 - Math.abs(t) * 0.3;
      const ang = a + t * 0.55;
      ring.push([Math.cos(ang) * r, Math.sin(ang) * r, 0.25 + Math.abs(t) * 0.1]);
    }
    for (const p of ring) {
      pos.push(p[0], p[2], p[1]);
      uv.push(0.5 + p[0] * 0.5, 0.5 + p[1] * 0.5);
    }
    for (let j = 1; j < ring.length - 1; j++) idx.push(base, base + j, base + j + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Fan-palm frond: a petiole and a semicircular fan of strap leaflets. Origin at the petiole base, fan toward +y. */
function fanFrondGeo(leaflets = 22, radius = 0.75): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const pet = 0.55;
  // petiole as a thin flat strip
  const pb = pos.length / 3;
  pos.push(-0.012, 0, 0, 0.012, 0, 0, 0.008, pet, 0, -0.008, pet, 0);
  uv.push(0.45, 0, 0.55, 0, 0.55, 0.3, 0.45, 0.3);
  idx.push(pb, pb + 1, pb + 2, pb, pb + 2, pb + 3);
  for (let k = 0; k < leaflets; k++) {
    const a = (k / (leaflets - 1) - 0.5) * Math.PI * 1.25;
    const dx = Math.sin(a);
    const dy = Math.cos(a);
    // IMG_2800: provisional pleat, reach and curling tips. Taper at
    // the petiole so the straps meet without stacking 22 full widths.
    const reach = radius * (.94 + .06 * Math.cos(8.4*k));
    const b = pos.length / 3;
    const droop = (t: number) => -t * t * (.14 + .04*Math.sin(4*k)) * (0.6 + Math.abs(a));
    const segs = 4;
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const r = t * reach;
      const ww = [.003,.021,.018,.014,.004][j];
      const cx = dx * r;
      const cy = pet + dy * r;
      const cz = droop(t) + Math.abs(dx) * 0.05 * t;
      pos.push(cx - dy * ww, cy + dx * ww, cz, cx, cy, cz + ww*.52,
        cx + dy * ww, cy - dx * ww, cz - ww*.15);
      uv.push(0, t, .5, t, 1, t);
    }
    for (let j = 0; j < segs; j++) {
      for (let side = 0; side < 2; side++) {
        const i0 = b + j * 3 + side;
        idx.push(i0, i0 + 1, i0 + 4, i0, i0 + 4, i0 + 3);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Feather frond (Washingtonia / phoenix silhouette): arched rachis with pinnae. Origin at the base, along +y then drooping. */
function featherFrondGeo(len = 2.6, pinnae = 34): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  // arching rachis: rises out of the crown, peaks around 60 % of its length, then droops toward the tip
  const rach = (t: number): THREE.Vector3 => new THREE.Vector3(0, len * (0.42 * Math.sin(t * Math.PI * 0.62) - 0.3 * t * t), -t * len);
  const tan = (t: number): THREE.Vector3 => rach(Math.min(1, t + 0.01)).sub(rach(Math.max(0, t - 0.01))).normalize();
  // the rachis itself: a tapering multi-segment strap
  {
    const segs = 14;
    const b = pos.length / 3;
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const p = rach(t);
      const w = 0.035 * (1 - t * 0.8);
      pos.push(p.x - w, p.y + 0.01, p.z, p.x + w, p.y + 0.01, p.z);
      uv.push(0.45, t, 0.55, t);
    }
    for (let j = 0; j < segs; j++) {
      const i0 = b + j * 2;
      idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
    }
  }
  // pinnae: narrow three-segment leaflets angled toward the tip, V-folded upward along the rachis (keel), drooping at their ends
  const up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < pinnae; k++) {
    const t = 0.1 + (k / pinnae) * 0.88;
    const base = rach(t);
    const T = tan(t);
    for (const side of [-1, 1]) {
      const L = (0.7 * Math.sin(Math.min(1, t * 1.05 + 0.08) * Math.PI) + 0.14) * (0.9 + 0.2 * ((k * 7 + (side > 0 ? 3 : 0)) % 5) / 5);
      const D = new THREE.Vector3(side * 0.78, 0.3 - t * 0.35, 0).addScaledVector(T, 0.5).normalize();
      const b = pos.length / 3;
      const segs = 3;
      for (let j = 0; j <= segs; j++) {
        const s = j / segs;
        const p = base.clone().addScaledVector(D, L * s).addScaledVector(up, -0.22 * L * s * s);
        const w = 0.042 * (1 - s * 0.75);
        pos.push(p.x - T.x * w, p.y - T.y * w, p.z - T.z * w, p.x + T.x * w, p.y + T.y * w + 0.004, p.z + T.z * w);
        uv.push(0, s, 1, s);
      }
      for (let j = 0; j < segs; j++) {
        const i0 = b + j * 2;
        idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A drooping twig of pinnate leaves, small paired leaflets on each (IMG_2341, 2505, 2679).
 * Origin at the twig's base, reaching 0.8 m along -z. */
function pinnateSprayGeo(): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const twig = (t: number) => new THREE.Vector3(0.03 * Math.sin(t * 5), 0.1 * t - 0.3 * t * t, -0.5 * t);
  const up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < 6; k++) {
    // Leaves alternate along the twig; the last one carries on from its tip.
    const side = k === 5 ? 0.12 : k % 2 ? 1 : -1, root = twig(0.12 + k * 0.176);
    const out = new THREE.Vector3(side * 0.85, 0.12, k === 5 ? -1 : -0.55).normalize(), len = 0.3 - 0.012 * k;
    const across = new THREE.Vector3().crossVectors(out, up).normalize();
    for (let j = 0; j < 6; j++) {
      const t = (j + 1) / 6, base = root.clone().addScaledVector(out, len * t).addScaledVector(up, -0.17 * t * t);
      const size = 0.098 * (1 - 0.45 * Math.abs(t - 0.45));
      for (const s of [-1, 1]) {
        const dir = across.clone().multiplyScalar(s).addScaledVector(out, 0.35).addScaledVector(up, -0.22).normalize();
        const wide = out.clone().multiplyScalar(size * 0.24), b = pos.length / 3;
        const mid = base.clone().addScaledVector(dir, size * 0.5), end = base.clone().addScaledVector(dir, size);
        for (const v of [base, mid.clone().add(wide), end, mid.clone().sub(wide)]) pos.push(v.x, v.y, v.z);
        uv.push(0.5, 0, 1, 0.5, 0.5, 1, 0, 0.5);
        idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

function place(sc: Scatter, x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number, c: THREE.Color): void {
  _e.set(rx, ry, rz, "YXZ");
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(s, s, s);
  _m.compose(_p, _q, _s);
  sc.add(_m, c);
}

function green(r: Rng, kind = 0): THREE.Color {
  if (kind === 1) return new THREE.Color(range(r, 0.04, 0.075), range(r, 0.12, 0.2), range(r, 0.03, 0.055)); // hedge, rich dark green
  if (kind === 2) return new THREE.Color(range(r, 0.09, 0.15), range(r, 0.18, 0.27), range(r, 0.045, 0.08)); // palm, olive
  return new THREE.Color(range(r, 0.05, 0.11), range(r, 0.15, 0.27), range(r, 0.03, 0.065));
}

function magenta(r: Rng): THREE.Color {
  return new THREE.Color(range(r, 0.55, 0.78), range(r, 0.015, 0.05), range(r, 0.2, 0.36));
}

export interface Obstacle {
  x: number;
  z: number;
  r: number;
}

export interface Foliage {
  group: THREE.Group;
  obstacles: Obstacle[];
  emitters: { x: number; z: number; kind: "cicada" }[];
}

export interface PlantBall { x: number; y: number; z: number; r: number; n: number; hall?: boolean; retired?: boolean; flower?: "red" | "none" }

export function buildFoliage(M: Mats, archi: Architecture, density: number, isWalkable: (x: number, z: number, m: number) => boolean, balls: PlantBall[] = []): Foliage {
  const group = new THREE.Group();
  group.name = "foliage";
  const rng = mulberry32(20261212);
  const leafS = new Scatter(leafGeo(), M.leaves);
  const hedgeS = new Scatter(leafGeo(0.55), M.leaves);
  const bigLeafS = new Scatter(leafGeo(0.7), M.leaves);
  const bractS = new Scatter(bractGeo(3), M.bracts);
  const flowerS = new Scatter(bractGeo(5), M.bracts, false);
  const fanS = new Scatter(fanFrondGeo(), M.fronds);
  const featherS = new Scatter(featherFrondGeo(), M.fronds);
  const bladeS = new Scatter(bladeGeo(0.16), M.fronds);
  const sprayS = new Scatter(pinnateSprayGeo(), M.leaves);
  const tuftS = new Scatter(bladeGeo(0.05, 0.2), M.leaves, false);
  const cores: THREE.BufferGeometry[] = [];
  const mounds: THREE.BufferGeometry[] = [];
  const petalS = new Scatter(bractGeo(3), M.bracts, false);
  const dryS = new Scatter(leafGeo(0.5), M.bark, false);
  const herbS = new Scatter(bladeGeo(0.035, 0.15), M.leaves, true);
  // bed volumes and fallen petals draw from their own stream so the v3 climber layout stays put
  const vr = mulberry32(4242);
  const wires = new MeshBuilder();
  const trunks: THREE.BufferGeometry[] = [];
  const eastWood: THREE.BufferGeometry[] = [];
  const palmTrunks: THREE.BufferGeometry[] = [];
  const hedgeCores: THREE.BufferGeometry[] = [];
  const obstacles: Obstacle[] = [];
  const emitters: Foliage["emitters"] = [];
  const D = Math.max(0.3, density);
  const mobile = D === .5;
  // Performance has no screen-space AO. Approximate the shelter of the
  // yucca crown only on the marked gate fronds and trunks.
  if (mobile) {
    for (const material of [M.fronds, M.bark]) {
      material.defines = { ...material.defines, GATE_PLANT_AO: 1 };
    }
  }

  const trunk = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r0: number, r1: number, list = trunks) => {
    const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
    const g = new THREE.CylinderGeometry(r1, r0, len, 7, 1, true);
    g.translate(0, len / 2, 0);
    const dir = new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0).normalize();
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
    g.translate(x0, y0, z0);
    list.push(g);
  };

  // A closed, mottled interior supports every leaf layer. Never jitter
  // duplicate icosahedron vertices independently: that splits the faces.
  const ripple = (v: THREE.Vector3, x: number) => .055 * Math.sin(18 * v.x + 13 * v.y + 22 * v.z + x);
  const foliageMass = (x: number, y: number, z: number, r: number, squash: number) => {
    const g = new THREE.IcosahedronGeometry(r, r > 0.3 ? 2 : 1);
    const pos = g.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const f = 1 + ripple(v,x);
      pos.setXYZ(i, v.x * f, v.y * f * squash, v.z * f);
    }
    // Retain smooth radial normals across the shared corners.
    g.translate(x, y, z);
    cores.push(g);
  };

  /** A leafy ball (shrub or canopy lobe): leaves on a jittered sphere shell pointing outward. */
  const leafBall = (cx: number, cy: number, cz: number, rad: number, n: number, kind: number, sc = leafS, size = 0.09, flowers?: { col: () => THREE.Color; frac: number; sc: Scatter; size: number }, R: Rng = rng) => {
    foliageMass(cx, cy, cz, rad * 0.94, 0.85);
    const count = Math.round(n * D);
    for (let i = 0; i < count; i++) {
      const u = R() * 2 - 1;
      const th = R() * Math.PI * 2;
      const rr = rad * (0.79 + 0.14 * Math.cbrt(R()));
      const sx = Math.sqrt(1 - u * u) * Math.cos(th);
      const sz = Math.sqrt(1 - u * u) * Math.sin(th);
      const x = cx + sx * rr;
      const y = cy + u * rr * 0.85;
      const z = cz + sz * rr;
      if (y < 0.02) continue;
      if (flowers && R() < flowers.frac) {
        place(flowers.sc, x, y, z, R() * 6, R() * 6, R() * 6, flowers.size * range(R, 0.7, 1.3), flowers.col());
      } else {
        const yaw = Math.atan2(sx, sz);
        place(sc, x, y, z, Math.acos(Math.max(-1, Math.min(1, u))) + range(R, -0.5, 0.5), yaw + range(R, -0.6, 0.6), range(R, -0.6, 0.6), size * range(R, 0.75, 1.25), green(R, kind));
      }
    }
  };

  // Keep the lane planting stream independent of the two IMG_2507 pots.
  const entranceLeaves = mulberry32(2507);
  for (const side of [-1, 1]) {
    const [x,z] = elena25Pot(side);
    leafBall(x, threshold + .82, z, .40, 620, 1, leafS, .12, undefined, entranceLeaves);
  }
  // IMG_2508: potted plants inside the far arch, patio hedges and bougainvillea.
  for (const [x,z] of elena25FarPots) {
    leafBall(x, threshold + .85, z, .33, 300, 1, leafS, .13, undefined, entranceLeaves);
    leafBall(x, threshold + 1.22, z, .30, 150, 1, leafS, .21, undefined, entranceLeaves);
    leafBall(x, threshold + 1.58, z, .22, 90, 1, leafS, .21, undefined, entranceLeaves);
  }
  for (const {x, z, y, r, flowers} of elena25Shrubs) {
    leafBall(x, y, z, r, 460, 1, leafS, .10, flowers ? { col: () => new THREE.Color(.62, .03, .25), frac: .42, sc: flowerS, size: .06 } : undefined, entranceLeaves);
  }
  // IMG_2792/3: the same planting from the Alberto end, plus a jade and a big-leaved plant by the steps.
  const albertoLeaves = mulberry32(2793), y22 = HALL_22_FLOOR + threshold;
  for (const [x,z] of alberto22FarPots) {
    leafBall(x, y22 + .85, z, .38, 400, 1, leafS, .11, undefined, albertoLeaves);
    leafBall(x, y22 + 1.28, z, .30, 220, 1, leafS, .12, undefined, albertoLeaves);
  }
  leafBall(alberto22Jade[0], y22 + .80, alberto22Jade[1], .36, 900, 1, leafS, .06, undefined, albertoLeaves);
  for (const [h, r] of [[.95,.3],[1.4,.42],[1.85,.42]]) leafBall(alberto22BigLeaf[0], y22 + h, alberto22BigLeaf[1], r, 110, 1, bigLeafS, .34, undefined, albertoLeaves);
  for (const {x, z, y, r, flowers} of alberto22Shrubs) {
    leafBall(x, y, z, r, 460, 1, leafS, .10, flowers ? { col: () => new THREE.Color(.62, .03, .25), frac: .42, sc: flowerS, size: .06 } : undefined, albertoLeaves);
  }
  for (const b of balls) {
    // Keep the legacy random stream for every other planting group.
    const discard = b.hall || b.retired ? checkpoint([leafS.mats, leafS.cols, flowerS.mats, flowerS.cols, cores]) : undefined;
    leafBall(b.x, b.y, b.z, b.r, Math.round(b.n * 1.6), 1, leafS, 0.092, b.flower === "red" ? { col: () => new THREE.Color(0.72, range(rng, 0.01, 0.05), 0.03), frac: 0.14, sc: flowerS, size: 0.032 } : undefined);
    discard?.();
  }

  // IMG_2520, 2519 and 2690: the south shrub is tall and dense, the
  // north one spreads over its rim. A single pruned envelope per pot
  // replaces the stack of round lobes. All dimensions are estimates.
  const shoots = mulberry32(2520);
  const clipped = (a: number, c: number, bottom: number, top: number,
    length: number, width: number, lean: number, count: number) => {
    const centre = WALK_FLOOR + (top + bottom) / 2;
    const [x, z] = toWorld(WALK, a, c);
    const fork = WALK_FLOOR + bottom + 0.04;
    trunk(x, WALK_FLOOR + (a === 8.25 ? 0.43 : 0.28), z, x, fork, z, 0.029, 0.019);
    for (const side of [-1, 1]) {
      const [tx, tz] = toWorld(WALK, a + length * side * 0.45, c + width * side * 0.4);
      trunk(x, fork, z, tx, centre, tz, 0.017, 0.007);
    }
    const g = new THREE.IcosahedronGeometry(1, 4);
    const pos = g.getAttribute("position");
    const shape = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), a === 8.25 ? 0.72 : 0.51);
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i);
      // Broader shoulders and irregular new growth on the untrimmed front pair.
      const ripple = Math.sin(u * 7 + v * 6 + w * 5 + a * c);
      const noise = a === 8.25
        ? 1 + 0.095 * ripple + 0.075 * Math.cos(10 * w - 5 * u + c) + 0.08 * v
        : 1 + 0.047 * ripple;
      const [px, pz] = toWorld(WALK, a + shape(u) * length * noise,
        c + lean * v + shape(w) * width * noise * (0.94 + 0.1 * v));
      pos.setXYZ(i, px, centre + (shape(v) * noise + lean * w * 2) * (top - bottom) / 2, pz);
    }
    g.computeVertexNormals();
    cores.push(g);
    // Every leaf starts on a triangle of the woody interior, including
    // the longer untrimmed shoots along the top and the trailing edges.
    const base = new THREE.Vector3(), edge = new THREE.Vector3();
    for (let i = 0; i < count * D; i++) {
      const j = Math.floor(shoots() * pos.count / 3) * 3;
      base.fromBufferAttribute(pos, j).lerp(edge.fromBufferAttribute(pos, j + 1), shoots());
      base.lerp(edge.fromBufferAttribute(pos, j + 2), shoots() ** 2);
      const yaw = Math.atan2(base.x - x, base.z - z) + range(shoots, -0.85, 0.85);
      const tilt = Math.PI / 2 - (base.y - centre) * 1.8 + range(shoots, -0.7, 0.7);
      // IMG_2202: chartreuse sun-facing tips above deep green skirts.
      const sun = THREE.MathUtils.smoothstep((base.y - centre) / (top - bottom), 0.11, 0.46);
      const tone = green(shoots, 1).multiplyScalar(range(shoots, 0.55, 1.22) + (base.y - centre) * 0.45);
      // The front pair is under the arch, with only the tips catching skylight.
      if (a === 8.25) tone.multiplyScalar(0.57 + 0.23 * sun);
      tone.multiply(new THREE.Color(0.71 + 1.85 * sun, 0.77 + 1.21 * sun, 0.78 + 0.24 * sun));
      place(leafS, base.x, base.y, base.z, tilt, yaw, shoots() * 6.28, range(shoots, 0.055, i % 9 === 0 ? 0.19 : 0.12), tone);
    }
  };
  // IMG_2202: provisional crown spans. The box hedges almost meet along
  // each wall, leaving the central view to the ironwork unobstructed.
  clipped(8.25, -1, 0.49, 1.36, 0.41, 0.42, -0.065, 1450);
  clipped(8.25,  1, 0.47, 1.16, 0.42, 0.47,  0.087, 1450);
  clipped(9.55, -0.91, 0.34, 1.22, 0.72, 0.31, -0.02, 1300);
  clipped(10.08, 0.92, 0.35, 1.37, 0.73, 0.37, 0.02, 1550);
  clipped(11.15, -0.93, 0.35, 1.36, 0.73, 0.30, 0.015, 1300);
  clipped(11.55, 0.94, 0.35, 1.48, 0.68, 0.36, -0.03, 1500);
  addElenaPlantFinish(hedgeS, D, cores, trunk);

  // IMG_2202 / 2521: slender leaves rise from the existing crown
  // before bending towards the floor. Each strip shares the same root.
  const courtRng = mulberry32(2202);
  const [yuccaX, yuccaZ] = toWorld(WALK, 9.66, -0.94);
  const crown = WALK_FLOOR + 1.99;
  const [rootX, rootZ] = toWorld(WALK, 9.636, -0.93);
  trunk(rootX, WALK_FLOOR + 0.28, rootZ, yuccaX, crown, yuccaZ, 0.055, 0.034);
  const strap = new THREE.PlaneGeometry(1, 1, 1, 9);
  const strip = strap.getAttribute("position");
  for (let j = 0; j < strip.count; j++) {
    const t = Math.floor(j / 2) / 9;
    strip.setXYZ(j, strip.getX(j) * 0.043 * (1 - t ** 3),
      0.26 * t - 1.06 * t * t, 0.45 * (1 - (1 - t) ** 2));
  }
  strap.computeVertexNormals();
  const straps = new Scatter(strap, M.fronds);
  const blades = mulberry32(2519);
  for (let k = 0; k < 86; k++) {
    // New inner blades rise above the fountain of older drooping leaves.
    const upright = k % 5 === 0;
    const pitch = upright ? range(blades, -1.65, -1.16) : range(blades, -0.41, 0.18);
    const yaw = k * 2.4;
    const roll = range(blades, -0.42, 0.42);
    const size = upright ? range(blades, 0.39, 0.69) : range(blades, 0.70, 1.14);
    // Shorten blades facing the south wall, keeping each tip clear of plaster.
    const across = WALK.cx * Math.sin(yaw) + WALK.cz * Math.cos(yaw);
    const reach = -across * (0.45 * Math.cos(pitch) - 0.8 * Math.sin(pitch));
    const clearance = (WALK_COURT.hw - 0.97) / Math.max(0.01, reach);
    place(straps, yuccaX, crown, yuccaZ, pitch, yaw, roll, Math.min(size, clearance),
      green(blades, 2).multiplyScalar(range(blades, 0.32, 1.02)));
  }
  // Preserve the existing overhead branch layout.
  for (let k = 0; k < 58 * 5; k++) courtRng();
  // Estimated supports hidden in the rear hedge. Branches span the court
  // above head height, with small glimpses of blossom through the arch.
  for (const side of [-1, 1]) {
    const [x, z] = toWorld(WALK, side < 0 ? 11.15 : 11.55, side * 0.94);
    const fork = WALK_FLOOR + 2.44;
    trunk(x, WALK_FLOOR + 0.25, z, x, fork, z, 0.046, 0.025);
    for (let k = 0; k < 8; k++) {
      // IMG_2202: one high bough from each root overlaps above the path.
      // Provisional reach and height. Keep the same seeded draws for the beds.
      const leader = k === 0;
      const station = range(courtRng, 10, 12.8);
      const across = side * range(courtRng, 0.23, 1.0);
      const height = range(courtRng, 3.24, 3.61);
      const [tx, tz] = leader
        ? toWorld(WALK, side < 0 ? 10.48 : 11.06, side < 0 ? -.17 : .09)
        : toWorld(WALK, station, across);
      const ty = leader ? (side < 0 ? 3.5 : 3.38) : height;
      trunk(x, fork, z, tx, ty, tz, 0.021, 0.006);
      leafBall(tx, ty, tz, range(courtRng, 0.24, 0.43), 240, 2, leafS, 0.12,
        { col: () => magenta(courtRng), frac: 0.027, sc: bractS, size: 0.054 }, courtRng);
    }
  }

  // IMG_2521, 2202: broken sprays trail from the overhead supports.
  // Provisional training: stagger the two canes in depth. Only fine twigs
  // trail below the crown, leaving daylight above the paired gate.
  const tracery = mulberry32(2521);
  for (const side of [-1, 1]) {
    const [x,z] = toWorld(WALK, side < 0 ? 11.15 : 11.55, side * .94);
    const [ex,ez] = toWorld(WALK, side < 0 ? 10.35 : 10.83, side * .17);
    const ey = WALK_FLOOR + 2.75;
    trunk(x, WALK_FLOOR + 2.44, z, ex, ey, ez, .018, .009);
    for (let j = 0; j < 7; j++) {
      const t = .22 + .13 * j;
      const base = [x + (ex-x)*t, ey - .31*(1-t), z + (ez-z)*t] as const;
      const reach = side < 0 ? 10.5 : 11;
      const [tx,tz] = toWorld(WALK, reach + range(tracery,-.32,.32),
        side * (.64 - .79*t + range(tracery,-.14,.14)));
      const ty = range(tracery,2.82,3.13);
      trunk(...base, tx, ty, tz, .008, .002);
      for (let k = 0; k < 56 * D; k++) {
        const u = range(tracery,.18,1);
        place(leafS, base[0]+u*(tx-base[0]), base[1]+u*(ty-base[1]), base[2]+u*(tz-base[2]),
          range(tracery,.3,2.95), k*2.4, tracery()*6.28, range(tracery,.068,.145),
          green(tracery,2).multiplyScalar(range(tracery,.7,1.65)));
      }
    }
  }

  // IMG_2202: low planting beyond the ironwork. Estimate the hidden
  // stems in the existing private beds without opening a public route.
  for (const side of [-1, 1]) {
    const a = WALK_GARDEN.a0 + (side < 0 ? 1.7 : 1.1);
    const [x, z] = toWorld(WALK, a, side * (WALK_GARDEN.path + 0.14));
    const fork = WALK_FLOOR + 0.49;
    trunk(x, WALK_FLOOR, z, x, fork, z, 0.032, 0.019);
    for (let k = 0; k < 5; k++) {
      const [tx, tz] = toWorld(WALK, a + range(courtRng,-0.35,0.35), side * range(courtRng,0.5,1.02));
      const ty = fork + range(courtRng,0.08,side < 0 ? 0.86 : 0.49);
      trunk(x, fork, z, tx, ty, tz, 0.014, 0.005);
      leafBall(tx, ty, tz, range(courtRng,0.18,0.32), 118, 2, leafS, 0.115, undefined, courtRng);
    }
  }

  // IMG_2800: small, staggered fans in front of the plaque and door.
  // Provisional distance back from the junction, offset into the bed,
  // crown height and mature frond scale. Keep the kerb and wall clear.
  const planting = mulberry32(3164);
  const {from, to} = north.lane;
  const corner = frameFrom(to as P2,[to[0]-from[0],to[1]-from[1]]);
  const elena = frameFrom(from as P2,[to[0]-from[0],to[1]-from[1]]);
  const palms = [
    [1.98, 1.53, .57, .45],
    [2.43, 1.56, 1.33, .53],
    [2.85, 1.48, .60, .48],
    [3.47, 1.57, 1.26, .57],
    [4.05, 1.47, .49, .47],
    [4.63, 1.58, .71, .54],
    [5.21, 1.49, .54, .49],
  ];
  const matureCrowns: THREE.Vector3[] = [];
  for (const [j,[s,c,height,spread]] of palms.entries()) {
    const [x,z] = toWorld(corner,-s,c);
    const y = height + range(planting,-.04,.04);
    trunk(x,0,z,x,y,z,.078,.055);
    // IMG_2800: two taller crowns clear the hedge. Keep their spread
    // inside the verge under wind and seat the fans on the stem tops.
    const mature = j === 1 || j === 3;
    if (mature) {
      matureCrowns.push(new THREE.Vector3(x,y,z));
      const cap = new THREE.CircleGeometry(.055,7,-Math.PI/2);
      trunks.push(cap.rotateX(-Math.PI/2).translate(x,y,z));
    }
    for (let i=0; i<19; i++) {
      // New spears stand upright over the older, outstretched tier.
      const tilt = (i < 6 ? .15 : .66) + planting()*.61;
      const size = spread * range(planting,.64,1.04);
      const colour = green(planting,2);
      if (mature) colour.multiplyScalar(i < 6 ? .71 : .52);
      place(fanS,x,y,z,-tilt,2.4*i+j,.19*Math.sin(3*j+i),size,colour);
    }
  }
  // IMG_2800 and 2967: older fronds bow out beneath the upright spears.
  // Provisional spread and shade. Append both skirts in their own
  // sequence to keep the existing plants and their draw order stable.
  const skirts = mulberry32(28002967);
  for (const {x,y,z} of matureCrowns) {
    const phase = skirts()*Math.PI*2;
    for (let k=0; k<24; k++) {
      const age = k/23;
      const tilt = 1.07 + 1.43*age + range(skirts,-.18,.18);
      const yaw = phase + 2.4*k + range(skirts,-.24,.24);
      const roll = range(skirts,-.50,.50);
      const size = range(skirts,.33,.435);
      const tone = green(skirts,2).multiplyScalar(range(skirts,.37,.65));
      tone.r *= 1+.37*age;
      place(fanS,x,y,z,-tilt,yaw,roll,size,tone);
    }
  }
  // IMG_2363/2974. Neither side carries agaves. The two former rows
  // led the blade batch, each station with three fans of 32 blades.
  // Preserve their colour IDs and five planting draws per blade
  // (tilt, scale, RGB) without allocating the discarded instances.
  const retired = 2 * gateTroughs.length * 3 * 32;
  for (let i=0; i<retired*5; i++) planting();
  const offset = new Float32Array(bladeS.geo.getAttribute("position").count);
  bladeS.geo.setAttribute("aSeed",new THREE.BufferAttribute(offset.fill(4 * 3 * 32),1));
  const standard = lawn.trees[0];
  const [tx,tz] = standard.point;
  // Preserve the historic scatter sequence outside this lawn.
  const oldStandard = checkpoint([leafS.mats,leafS.cols,cores]);
  leafBall(tx,1.65,tz,0.65,820,1,leafS,0.08);
  oldStandard();
  obstacles.push({x:tx,z:tz,r:0.14});
  // 1. Beds: clipped hedges, flowering shrubs, monstera / clivia clumps, fan palms (IMG_2686, 2540, 2973, 2967).
  // The legacy generator shares one random stream across all areas.
  // Consume replaced candidates so W1 cannot reshuffle B0's gardens.
  const discardPlant = (visualOnly = false) => checkpoint([
    ...[leafS,hedgeS,bigLeafS,bractS,flowerS,fanS,featherS,bladeS,tuftS,petalS,dryS,herbS]
      .flatMap(sc=>[sc.mats,sc.cols]),
    ...(visualOnly ? [] : [obstacles,emitters]),cores,mounds,trunks,palmTrunks,hedgeCores,wires.idx
  ]);
  const gardenFrame = frameFrom(garden.origin as P2,garden.along as P2);
  const beds = archi.beds;
  let approachBed=false, southApproach=false;
  let run = 0;
  for (let i = 0; i < beds.length; i++) {
    const b = beds[i];
    if (b.width < 0.3) continue;
    // The traced east bed owns the mouth of Elena. A generic Cervantes
    // mound here crosses its rim. Keep consuming the same random sequence.
    const [along,across] = toLocal(SOUTH,b.x,b.z);
    const mouth = along>.7 && along<2.2 && across<0 && across> -1.55;
    const [station, lateral] = toLocal(WALK, b.x, b.z);
    // IMG_2459. The generic west mound at the south jamb projects
    // through the first riser. The clipped jade already fills this return.
    // Retire only its visual batch and preserve the seeded sequence.
    const portalBed = b.lane === "elena-north" && (
      (Math.abs(station + 2.86) < .12 && Math.abs(lateral) < 2.42) ||
      (b.nx < 0 && Math.abs(b.s - 23.85) < .1)
    );
    const [ga,gc] = toLocal(gardenFrame,b.x,b.z);
    const blueBed = b.lane==="cervantes" && Math.abs(ga-.72)<.10 && Math.abs(gc+.60)<.10;
    const trough = b.lane==="cervantes" && Math.abs(ga+1.08)<.10 && Math.abs(gc+.60)<.10;
    // IMG_2539/2265. Keep the soil and consume the generic draws,
    // but replace the overlapping shrubs in both bays in front of the lamp.
    const lowEnd=Math.abs(across+1.643)<.04;
    const byLamp=b.lane==="cervantes" && Math.abs(along-1.44)<.04 &&
      (lowEnd || Math.abs(across+2.243)<.04);
    // Five existing Cervantes bed centres on the lamp approach.
    // Keep the soil, litter, obstacles and random draws. The generic
    // agave here penetrates the half-metre rim and the shrubs overlap.
    const [rs,rc]=toLocal(RAMP,b.x,b.z);
    const approach=b.lane==="cervantes" && rs> -6.71 && rs< -4.59 && Math.abs(rc-1.397)<.01;
    if(approach) approachBed=true;
    // Opposite the raised planter, keep the lamp end and retire
    // only the seven generic clumps and the wall-piercing agaves.
    const opposite=b.lane==="cervantes" && rs> -7.31 && rs< -3.98 && Math.abs(rc+1.403)<.01;
    if(opposite) southApproach=true;
    // IMG_3094. Keep the three candidate draws and obstacle pins but
    // remove the plants, soil and litter from the paved window apron.
    const miguelApron = b.lane==="cervantes" && b.nx>0 && b.s>40.5 && b.s<42.1;
    const undo=approach || opposite ? checkpoint([cores,leafS.mats,leafS.cols,bigLeafS.mats,bigLeafS.cols,
      flowerS.mats,flowerS.cols,bladeS.mats,bladeS.cols])
      : byLamp ? checkpoint([cores,leafS.mats,leafS.cols,flowerS.mats,flowerS.cols])
      : blueBed || trough ? checkpoint([cores,mounds,leafS.mats,leafS.cols,flowerS.mats,flowerS.cols])
      : portalBed || miguelApron || (b.lane === "elena-south" && atElena25(b.x,b.z)) ? discardPlant(true) : b.lane === "elena-south" && besideElena25(b.x,b.z) ? checkpoint([bladeS.mats,bladeS.cols]) : b.lane==="cervantes" && (mouth || replaceBeds(b.x,b.z)) ? discardPlant() : undefined;
    // IMG_2196/2287. The two generic plantings at the garden door
    // straddled the raised planter. Fit the outer clump to the adjoining
    // bed, and the low ground cover to the strip inside the existing
    // kerb. Keep the original scatter, including every random draw.
    const besideDoor = b.lane==="cervantes" && Math.abs(gc+.60)<.10 && ga> -1.8 && ga< -1.4;
    const restoreCorner=besideDoor ? checkpoint([cores,mounds,leafS.mats,leafS.cols,flowerS.mats,flowerS.cols]) : undefined;
    // Keep the original draws, ground litter and obstacle pins. Fit
    // narrow beds and the west beds against the recessed grilles.
    const byGrille = b.lane === "elena-north" && b.nx < 0 &&
      b.s >= 19.6 && b.s < 30;
    const narrow = narrowBed(b);
    const before = byGrille || narrow ? {
      cores: cores.length, soil: mounds.length,
      batches: [leafS, hedgeS, bigLeafS, bladeS, flowerS, herbS].map(batch => ({ batch, first: batch.mats.length })),
    } : undefined;
    const prev = beds[i - 1];
    const contiguous = prev && prev.lane === b.lane && Math.hypot(prev.x - b.x, prev.z - b.z) < 0.9;
    run = contiguous ? run + 1 : 0;
    const zone = Math.floor(b.s / 6.5) + (b.nx > 0 ? 100 : 0);
    const zr = mulberry32(zone * 7919 + b.lane.length * 31)();
    const w = b.width;
    // every bed gets a lit carpet of groundcover (lantana / gazania / sedum) so no bed reads as a black hole
    {
      const gr = Math.min(0.42, w * 0.55);
      const fc = [new THREE.Color(0.85, 0.8, 0.72), new THREE.Color(0.75, 0.22, 0.42), new THREE.Color(0.45, 0.3, 0.75), new THREE.Color(0.9, 0.55, 0.08)][Math.floor(mulberry32(zone * 31 + 7)() * 4)];
      if (w > 0.8 && i % 3 === 1) leafBall(b.x, 0.45, b.z, Math.min(0.5, w * 0.4), 180, 0, leafS, 0.08);
      leafBall(b.x, 0.18, b.z, gr, 150, 0, leafS, 0.07, { col: () => fc.clone().multiplyScalar(range(rng, 0.8, 1.1)), frac: 0.16, sc: flowerS, size: 0.026 });
    }
    // 3D bed volume: mounded soil, then a self-shadowing shrub, a rosemary / lavender clump or an agave rosette,
    // and fallen bougainvillea petals and dry leaves along the kerb
    {
      const base = b.lane === "garden" ? WALK_FLOOR : 0.0;
      const tx = -b.nz, tz = b.nx;
      if (i % 2 === 0 && w > 0.35) {
        mounds.push(bedMound(b, base, 0.2 + 0.06 * vr(), narrow));
        const pick = mulberry32(i * 977 + zone)();
        if (pick < 0.5) {
          // rounded shrub with a dark core so it has real mass and self-shadow
          const r = Math.min(0.62, w * 0.5) * range(vr, 0.85, 1.15);
          leafBall(b.x, base + 0.14 + r * 0.75, b.z, r, 560, 0, leafS, 0.095, vr() < 0.35 ? { col: () => new THREE.Color(0.9, 0.86, 0.8), frac: 0.06, sc: flowerS, size: 0.02 } : undefined, vr);
          if (b.lane === "elena-north" && b.nx < 0 && Math.abs(b.s-29.25) < .1) {
            // IMG_2461: glossy outer growth on the shrub by the grille.
            // Provisional blade lengths and spread. Root each spray just
            // inside the mottled surface, with its own seed for this bed.
            const shoot = mulberry32(2461);
            const up = new THREE.Vector3(0,1,0);
            for (let j=0; j<Math.round(560*Math.sqrt(D)); j++) {
              const y = range(shoot,-.63,1);
              const a = shoot()*Math.PI*2;
              const radial = Math.sqrt(1-y*y);
              const normal = new THREE.Vector3(radial*Math.cos(a),y,radial*Math.sin(a));
              const v = normal.clone().multiplyScalar(.94*r);
              v.multiplyScalar(.94 + ripple(v,b.x));
              const root = new THREE.Vector3(b.x+v.x,base+.14+r*.75+.85*v.y,b.z+v.z);
              for (let k=0; k<4; k++) {
                const angle = a+2.4*k;
                const dir = normal.clone().add(new THREE.Vector3(.71*Math.cos(angle),
                  range(shoot,-.28,.68),.71*Math.sin(angle))).normalize();
                _q.setFromUnitVectors(up,dir).multiply(new THREE.Quaternion().setFromAxisAngle(up,shoot()*Math.PI));
                _s.setScalar(range(shoot,.082,.132));
                hedgeS.add(_m.compose(root,_q,_s),green(shoot,1).multiplyScalar(range(shoot,.72,1.62)));
              }
            }
          }
        } else if (pick < 0.72) {
          // rosemary / lavender: upright grey-green needles with violet spikes
          const lav = pick > 0.56;
          const n = Math.round(120 * D);
          for (let k = 0; k < n; k++) {
            const a = vr() * Math.PI * 2, rr = Math.sqrt(vr()) * Math.min(0.32, w * 0.4);
            let x = b.x + Math.cos(a) * rr, z = b.z + Math.sin(a) * rr;
            // At the opposite pier a tilted herb crosses the lane face
            // on Performance. Leave room for the spray, moving its flowers
            // with the stem and preserving the seed for downstream beds.
            if (b.lane === "elena-north" && Math.abs(station) < .3 && lateral > 1.95 && lateral < 2.6) {
              const inset = Math.max(0, 2.18 - toLocal(WALK, x, z)[1]);
              x += inset * WALK.cx;
              z += inset * WALK.cz;
            }
            const hgt = range(vr, 0.5, 0.9) * (1 - rr * 0.8);
            const col = new THREE.Color(range(vr, 0.12, 0.2), range(vr, 0.2, 0.28), range(vr, 0.12, 0.18));
            place(herbS, x, base + 0.1, z, range(vr, -0.35, 0.35) + (rr > 0.2 ? 0.2 : 0), vr() * 6.3, range(vr, -0.3, 0.3), hgt, col);
            if (lav && vr() < 0.45) place(flowerS, x + range(vr, -0.03, 0.03), base + 0.1 + hgt * 0.95, z + range(vr, -0.03, 0.03), vr() * 6, vr() * 6, vr() * 6, 0.022, new THREE.Color(range(vr, 0.32, 0.42), range(vr, 0.2, 0.26), range(vr, 0.62, 0.78)));
          }
        } else {
          // agave rosette: thick blue-grey blades fanning out from the soil
          // Keep the rosettes in Miguel's first bay within the 1.25 m bed.
          // Steepen the outer blades without shortening the upright tips.
          const miguel = b.lane === "miguel-inner" && b.s < 9.5;
          const n = 16;
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2 + vr() * 0.3;
            const tilt = k < 5 ? range(vr, 0.15, 0.4) : range(vr, 0.6, 1.15);
            const col = new THREE.Color(range(vr, 0.17, 0.22), range(vr, 0.26, 0.32), range(vr, 0.22, 0.27));
            place(bladeS, b.x, base + 0.16, b.z, miguel ? -tilt * .44 : -tilt, a, 0, range(vr, 0.75, 1.0), col);
          }
          obstacles.push({ x: b.x, z: b.z, r: 0.3 });
        }
      }
      // petals and leaves on the path just beyond the kerb
      const pk = Math.round(range(vr, 2, 6) * D);
      for (let k = 0; k < pk; k++) {
        const off = w / 2 + 0.16 + Math.pow(vr(), 2) * 0.4;
        const along = range(vr, -0.35, 0.35);
        const x = b.x - b.nx * off + tx * along, z = b.z - b.nz * off + tz * along;
        if (vr() < 0.7) place(petalS, x, base + 0.004, z, -Math.PI / 2 + range(vr, -0.2, 0.2), vr() * 6.3, 0, range(vr, 0.025, 0.04), magenta(vr));
        else place(dryS, x, base + 0.006, z, -Math.PI / 2 + range(vr, -0.25, 0.25), vr() * 6.3, 0, range(vr, 0.05, 0.08), new THREE.Color(range(vr, 0.45, 0.6), range(vr, 0.3, 0.4), range(vr, 0.12, 0.18)));
      }
    }
    if (zr < 0.2) {
      // clipped hedge block (rarer now: most beds read as loose shrubs, herbs and agaves)
      const h = 0.75 + 0.35 * mulberry32(zone * 13)();
      const g = new THREE.BoxGeometry(0.62, h, Math.min(w, 0.95) * 0.9);
      g.lookAt(new THREE.Vector3(b.nx, 0, b.nz));
      g.translate(b.x, h / 2, b.z);
      cores.push(g);
      const n = 340;
      for (let k = 0; k < n * D; k++) {
        const face = rng();
        // One tangential and one normal coordinate. Independent x/z
        // offsets used to leave whole sprays floating out over the kerb.
        const along = range(rng, -0.30, 0.30);
        const halfDepth = Math.min(w, 0.95) * 0.45;
        const across = face < 0.35 ? range(rng, -halfDepth, halfDepth)
          : (face < 0.7 ? -1 : 1) * (halfDepth - 0.002);
        const x = b.x - b.nz * along + b.nx * across;
        const z = b.z + b.nx * along + b.nz * across;
        const y = face < 0.35 ? h - 0.002 : range(rng, 0.05, h);
        place(hedgeS, x, y, z, range(rng, -1.5, 1.5), rng() * 6.3, range(rng, -1, 1), 0.065 * range(rng, 0.8, 1.2), green(rng, 1));
      }
    } else if (zr < 0.62) {
      // flowering shrub (plumbago / pittosporum)
      if (i % 2 === 0) {
        const r = Math.min(0.55, w * 0.55);
        const blue = zr < 0.52;
        leafBall(b.x, r * 0.95, b.z, r, 160, 0, leafS, 0.07, blue ? { col: () => new THREE.Color(range(rng, 0.3, 0.4), range(rng, 0.45, 0.55), range(rng, 0.75, 0.9)), frac: 0.22, sc: flowerS, size: 0.018 } : { col: () => new THREE.Color(0.75, range(rng, 0.02, 0.06), 0.04), frac: 0.08, sc: flowerS, size: 0.025 });
      }
    } else if (zr < 0.8) {
      // monstera / clivia clump: broad leaves on stalks
      if (i % 2 === 0) {
        const n = Math.round(16 * D);
        for (let k = 0; k < n; k++) {
          const yaw = rng() * Math.PI * 2;
          const tilt = range(rng, 0.3, 1.1);
          place(bigLeafS, b.x + range(rng, -0.2, 0.2), range(rng, 0.05, 0.3), b.z + range(rng, -0.2, 0.2), -tilt, yaw, 0, range(rng, 0.22, 0.38), green(rng, 0));
        }
      }
    } else if (zr < 0.88 && i % 6 === 0 && w > 0.6) {
      // full Mediterranean shrub (pittosporum / myrtle): three overlapping leafy lobes with a few blossoms
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + rng();
        const rr = range(rng, 0.38, 0.5);
        leafBall(b.x + Math.cos(a) * 0.22, rr * 0.95 + range(rng, 0.0, 0.25), b.z + Math.sin(a) * 0.22, rr, 200, 0, leafS, 0.075, { col: () => new THREE.Color(0.9, 0.86, 0.78), frac: 0.05, sc: flowerS, size: 0.02 });
      }
      obstacles.push({ x: b.x, z: b.z, r: 0.35 });
    } else {
      // low mounded ground cover
      leafBall(b.x, 0.18, b.z, 0.3, 90, 0, leafS, 0.07);
    }
    if (before) {
      // The tile starts at 1.546 m and the kerb ends at .87 m beside
      // the grille. Its wider mound moves with its existing plants.
      // Narrow lanes already size the soil at construction.
      const { cover, fan } = narrow ?? (() => {
        const basis = new THREE.Matrix4().makeBasis(
          new THREE.Vector3(elena.ax,0,elena.az), new THREE.Vector3(0,1,0),
          new THREE.Vector3(elena.cx,0,elena.cz));
        const local = basis.clone().setPosition(b.x,0,b.z).invert();
        // The first painted returns project to c=1.39–1.43.
        const shallow = b.s < 25;
        // Shorten the two end clusters away from the portal jambs.
        const end = b.s < 20 ? -1 : b.s < 24 ? 1 : 0;
        const [x,z] = toWorld(elena,b.s + end * .41,shallow ? 1.13 : 1.20);
        const fit = (depth: number) => basis.clone().setPosition(x,0,z)
          .scale(new THREE.Vector3(end ? .52 : shallow ? .82 : 1,1,depth)).multiply(local);
        return { cover: fit(shallow ? .30 : .40), fan: fit(shallow ? .21 : .28) };
      })();
      for (const { batch, first } of before.batches)
        for (let j = first; j < batch.mats.length; j++)
          batch.mats[j].premultiply(batch === bladeS ? fan : cover);
      for (let j = before.cores; j < cores.length; j++) cores[j].applyMatrix4(cover);
      if (byGrille)
        for (let j = before.soil; j < mounds.length; j++) mounds[j].applyMatrix4(cover);
    }
    if (restoreCorner) {
      // IMG_2539/2463. The 500 mm rim behind the low trough belongs
      // to the raised corner bed. Replace the grade-level scatter after
      // consuming its random draws. Estimate one metre of clipped olive
      // growth with a few plumbago tips rising behind it.
      restoreCorner();
      const clip=mulberry32(25392463), bloom=mulberry32(24632539);
      const point=(a:number,c:number,h:number)=>{
        const [x,z]=toWorld(gardenFrame,a,c);
        return new THREE.Vector3(x,h,z);
      };
      const mass=new THREE.BoxGeometry(2,2,2,12,9,6).toNonIndexed();
      const pos=mass.getAttribute("position");
      const corner=new THREE.Vector3(), round=new THREE.Vector3();
      for(let k=0;k<pos.count;k++){
        // Round the shoulders, tuck the foot into the soil and let
        // the lane face spread a little over the top of the rim.
        corner.fromBufferAttribute(pos,k);
        round.copy(corner).clampScalar(-.73,.73);
        corner.sub(round).setLength(.27).add(round);
        const {x:u,y:v,z:w}=corner;
        const crest=1.125-.071*u+.029*Math.sin(6*u+2*w)+.015*Math.sin(13*u-4*w);
        const y=.356+(crest-.356)*(.5+.5*v);
        const flare=THREE.MathUtils.smoothstep(y,.51,.67);
        const c=-.872+.153*w+flare*(.061*w-.055+.013*Math.sin(8*u+5*v));
        const p=point(-2.074+.49*u+.008*Math.sin(5*v+3*w),c,y);
        pos.setXYZ(k,p.x,p.y,p.z);
      }
      mass.computeVertexNormals();
      cores.push(mass);
      const face=new THREE.Triangle(), normal=new THREE.Vector3(), bud=new THREE.Vector3();
      for(let k=0;k<pos.count;k+=3){
        face.setFromAttributeAndIndices(pos,k,k+1,k+2).getNormal(normal);
        const front=-(normal.x*gardenFrame.cx+normal.z*gardenFrame.cz);
        const density=front<-.65 ? 530 : 2450;
        const count=Math.floor(face.getArea()*density*Math.sqrt(D)+clip());
        for(let j=0;j<count;j++){
          bud.lerpVectors(face.a,face.b,clip()).lerp(face.c,1-Math.sqrt(clip()));
          if(bud.y<.54) continue;
          const tone=green(clip,1).multiplyScalar(range(clip,.78,1.52)+.43*normal.y);
          tone.r*=1.45;
          tone.b*=.78;
          const size=range(clip,.038,.067)*THREE.MathUtils.smoothstep(bud.y,.53,.613);
          place(hedgeS,bud.x,bud.y,bud.z,range(clip,.25,2.7),clip()*6.28,clip()*6.28,size,tone);
        }
      }
      for(const a of [-1.76,-1.974,-2.21,-2.406]){
        const root=point(a,-.473,.369), fork=point(a-.03,-.527,.908);
        trunk(root.x,root.y,root.z,fork.x,fork.y,fork.z,.014,.008);
        for(let j=0;j<5;j++){
          const tip=point(a+range(bloom,-.114,.106),range(bloom,-.639,-.412),range(bloom,1.102,1.316));
          trunk(fork.x,fork.y,fork.z,tip.x,tip.y,tip.z,.006,.002);
          for(let k=0;k<40*D;k++){
            bud.lerpVectors(fork,tip,Math.sqrt(bloom()));
            place(leafS,bud.x,bud.y,bud.z,range(bloom,.18,2.4),k*2.4,bloom()*6.28,
              range(bloom,.045,.083),green(bloom,2).multiplyScalar(range(bloom,.73,1.37)));
          }
          if(j%2===0) for(let k=0;k<5;k++){
            bud.lerpVectors(fork,tip,range(bloom,.91,1));
            place(flowerS,bud.x,bud.y,bud.z,bloom()*3,k*2.4,bloom()*6.28,
              range(bloom,.016,.026),new THREE.Color(.39,.51,.92));
          }
        }
      }
    }
    undo?.();
    if (byLamp) {
      // Provisional low clip. Keep the lamp-side end lower, with
      // uneven olive tips breaking the ridge above the existing mound.
      const tips=mulberry32(lowEnd ? 22652539 : 25392265);
      const bush=new THREE.IcosahedronGeometry(1,3);
      const pos=bush.getAttribute("position");
      const clip=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.69);
      for(let k=0;k<pos.count;k++){
        const u=clip(pos.getX(k)), v=clip(pos.getY(k)), w=clip(pos.getZ(k));
        const wave=.013*Math.sin(10*w+4*u)+.009*Math.cos(9*u-3*w);
        const crest=(lowEnd ? .248-.094*w : .435-.047*w)+wave;
        const offset=lowEnd ? -.122+w*.198 : w*.368;
        const base=lowEnd ? -.012 : .096;
        const [x,z]=toWorld(SOUTH,along+u*((lowEnd ? .327 : .389)+wave),across+offset);
        pos.setXYZ(k,x,base+(.5+.5*v)*(crest-base),z);
      }
      bush.computeVertexNormals();
      cores.push(bush);
      const face=new THREE.Triangle(), normal=new THREE.Vector3(), bud=new THREE.Vector3();
      const blade=new THREE.Vector3(), side=new THREE.Vector3(), axis=new THREE.Vector3();
      const pose=new THREE.Matrix4();
      for(let k=0;k<pos.count;k+=3){
        face.setFromAttributeAndIndices(pos,k,k+1,k+2).getNormal(normal);
        const lane=-normal.x*SOUTH.ax-normal.z*SOUTH.az;
        const count=Math.floor(2350*Math.sqrt(D)*face.getArea()*Math.max(.12,lane,.88*normal.y)+tips());
        for(let j=0;j<count;j++){
          bud.lerpVectors(face.a,face.b,tips()).lerp(face.c,1-Math.sqrt(tips()));
          if(bud.y<(lowEnd ? .124 : .185)) continue;
          blade.set(0,1,0);
          if(Math.abs(normal.y)>.94) blade.set(1,0,0);
          blade.cross(normal).normalize().applyAxisAngle(normal,tips()*6.28)
            .addScaledVector(normal,range(tips,.31,1.03)).normalize();
          side.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(tips,-.68,.68));
          pose.makeBasis(side,blade,axis.crossVectors(side,blade));
          const tint=green(tips,2).multiplyScalar(range(tips,1.05,1.93)+.55*Math.max(0,normal.y));
          tint.r*=1.38;
          tint.b*=.71;
          const [,o]=toLocal(SOUTH,bud.x,bud.z);
          const size=Math.min(range(tips,.048,.076),.82*(-1.53-o));
          hedgeS.add(pose.scale(axis.set(1.18*size,size,size)).setPosition(bud),tint);
        }
      }
    }
  }

  if (approachBed) {
    // IMG_2463 and IMG_2539. The clipped olive front continues to the
    // door planting, with a few taller blue sprays behind it. Provisional
    // shoulders extend past the two end roots to meet the neighbouring tips.
    const clip=mulberry32(24632539);
    const row=new THREE.BoxGeometry(2,2,2,22,8,6).toNonIndexed();
    const pos=row.getAttribute("position");
    const p=new THREE.Vector3(), q=new THREE.Vector3();
    for(let k=0;k<pos.count;k++){
      p.fromBufferAttribute(pos,k);
      q.copy(p).clampScalar(-.73,.73);
      p.sub(q).setLength(.27).add(q);
      const {x:u,y:v,z:w}=p;
      const crest=1.22-.032*u+.047*Math.sin(6*u+1.8*w)+.026*Math.sin(14*u-3*w);
      const y=.36+(crest-.36)*(.5+.5*v);
      const flare=THREE.MathUtils.smoothstep(y,.515,.695);
      const c=1.172+.202*w+flare*(.043*w-.036+.018*Math.sin(9*u+4*v));
      const [x,z]=toWorld(RAMP,-5.55+1.285*u,c);
      pos.setXYZ(k,x,y,z);
    }
    row.computeVertexNormals();
    cores.push(row);
    const face=new THREE.Triangle(), normal=new THREE.Vector3();
    for(let k=0;k<pos.count;k+=3){
      face.setFromAttributeAndIndices(pos,k,k+1,k+2).getNormal(normal);
      const front=-normal.x*RAMP.cx-normal.z*RAMP.cz;
      const rate=front<-.6 ? 320 : 1900;
      const n=Math.floor(rate*face.getArea()*Math.sqrt(D)+clip());
      for(let j=0;j<n;j++){
        p.lerpVectors(face.a,face.b,clip()).lerp(face.c,1-Math.sqrt(clip()));
        if(p.y<.528) continue;
        const tone=green(clip,2).multiplyScalar(range(clip,.63,1.31)+.26*normal.y);
        tone.b*=.76;
        const size=range(clip,.042,.074)*THREE.MathUtils.smoothstep(p.y,.52,.61);
        place(hedgeS,p.x,p.y,p.z,range(clip,.24,2.58),clip()*6.28,clip()*6.28,size,tone);
      }
    }
    const rear=mulberry32(28002463), leaves=mulberry32(24552463);
    for(const s of [-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){
      const [x,z]=toWorld(RAMP,s,1.56);
      const [a,b]=toWorld(RAMP,s+.026,1.48);
      trunk(x,.364,z,a,1.018,b,.016,.009);
      for(let i=0;i<5;i++){
        const [u,v]=toWorld(RAMP,s+range(rear,-.145,.114),range(rear,1.34,1.56));
        const y=range(rear,1.23,1.446);
        trunk(a,1.018,b,u,y,v,.006,.002);
        for(let j=0;j<Math.round(31*D);j++){
          const t=Math.sqrt(leaves());
          place(leafS,a+t*(u-a),1.018+t*(y-1.018),b+t*(v-b),
            range(leaves,.2,2.41),j*2.4,leaves()*6,range(leaves,.041,.079),green(leaves,2));
        }
        if(i===1 || i===4) for(let j=0;j<4;j++){
          place(flowerS,u,y,v,rear()*6,j*2.4,rear()*6,range(rear,.014,.024),
            new THREE.Color(.37,.49,.85));
        }
      }
    }
  }

  if (southApproach) {
    // IMG_2464 and the reverse IMG_2265. Mixed olive growth below
    // the red climber, lower and more open next to the lamp. The
    // intervening dips and spread are provisional. Root at grade.
    const shoot=mulberry32(24642265), leaf=mulberry32(25392464);
    const row=new THREE.BoxGeometry(2,2,2,30,7,6).toNonIndexed();
    const pos=row.getAttribute("position");
    const p=new THREE.Vector3(), q=new THREE.Vector3();
    const crest=(s:number)=>.438+.43*Math.exp(-(((s+6.07)/.684)**2))
      +.391*Math.exp(-(((s+4.61)/.505)**2))+.078*Math.sin(5*s-1.58);
    for(let k=0;k<pos.count;k++){
      p.fromBufferAttribute(pos,k);
      q.copy(p).clampScalar(-.62,.62);
      p.sub(q).setLength(.38).add(q);
      const {x:u,y:v,z:w}=p;
      const s=-5.635+1.96*u;
      const crown=crest(s)+.041*Math.sin(8*s+3*w)+.019*Math.cos(13*s-7*w);
      const y=-.013+(.5+.5*v)*(crown+.013);
      const c=-1.363+.294*w+.048*Math.sin(4*s+v)+.023*Math.sin(10*s+4*v)-.04*v*v;
      const [x,z]=toWorld(RAMP,s,c);
      pos.setXYZ(k,x,y,z);
    }
    row.computeVertexNormals();
    cores.push(row);
    const face=new THREE.Triangle(), normal=new THREE.Vector3();
    const blade=new THREE.Vector3(), side=new THREE.Vector3(), axis=new THREE.Vector3();
    const pose=new THREE.Matrix4();
    for(let k=0;k<pos.count;k+=3){
      face.setFromAttributeAndIndices(pos,k,k+1,k+2).getNormal(normal);
      const front=normal.x*RAMP.cx+normal.z*RAMP.cz;
      const rate=1730*Math.max(.125,front,.86*normal.y);
      const count=Math.floor(face.getArea()*rate*Math.sqrt(D)+leaf());
      for(let j=0;j<count;j++){
        p.lerpVectors(face.a,face.b,leaf()).lerp(face.c,1-Math.sqrt(leaf()));
        if(p.y<.128) continue;
        blade.set(0,1,0);
        if(Math.abs(normal.y)>.94) blade.set(1,0,0);
        blade.cross(normal).normalize().applyAxisAngle(normal,leaf()*6.28)
          .addScaledVector(normal,range(leaf,.29,1.19)).normalize();
        side.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(leaf,-.68,.68));
        pose.makeBasis(side,blade,axis.crossVectors(side,blade));
        const size=range(leaf,.056,.092);
        const tone=green(leaf,2).multiplyScalar(range(leaf,.85,1.57)+.43*normal.y);
        tone.b*=.81;
        hedgeS.add(pose.scale(axis.set(1.18*size,size,size)).setPosition(p),tone);
      }
    }
    // Keep small sprays on woody forks above the same soil mounds.
    const sprays=mulberry32(22652464);
    for(const s of [-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){
      const [x,z]=toWorld(RAMP,s,-1.402);
      const [a,b]=toWorld(RAMP,s+.023,-1.264);
      const h=.67*crest(s);
      trunk(x,-.012,z,a,h,b,.014,.008);
      for(let i=0;i<5;i++){
        const along=s+range(shoot,-.17,.16);
        const [u,v]=toWorld(RAMP,along,range(shoot,-1.325,-1.018));
        const y=crest(along)+range(shoot,.02,.168);
        trunk(a,h,b,u,y,v,.006,.002);
        for(let j=0;j<Math.round(24*D);j++){
          const t=Math.sqrt(sprays());
          place(leafS,a+t*(u-a),h+t*(y-h),b+t*(v-b),
            range(sprays,.18,2.24),j*2.4,sprays()*6,range(sprays,.046,.085),
            green(sprays,2).multiplyScalar(range(sprays,.91,1.57)));
        }
        if(i===1 || i===4) for(let j=0;j<5;j++){
          place(flowerS,u,y,v,shoot()*6,j*2.4,shoot()*6,range(shoot,.014,.025),
            new THREE.Color(.75,range(shoot,.059,.153),.034));
        }
      }
    }
  }

  // Shared tapered, curved wood for the east tree and wall climbers.
  const eastBranch = (stations: [number, number, number, number][], target = eastWood, fluted = false) => {
    const curve = new THREE.CatmullRomCurve3(stations.map(([a,c,y]) => {
      const [x,z] = toWorld(WALK, a, c);
      return new THREE.Vector3(x, y, z);
    }));
    const length = curve.getLength();
    const segments = stations.length * (fluted ? 6 : 3);
    const sides = fluted ? 32 : 10;
    const tube = new THREE.TubeGeometry(curve, segments, 1, sides);
    const pos = tube.getAttribute("position"), normals = tube.getAttribute("normal");
    const ring = new THREE.Vector3();
    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      curve.getPointAt(u, ring);
      const t = curve.getUtoTmapping(u, u * length) * (stations.length - 1);
      const k = Math.min(stations.length - 2, Math.floor(t));
      const radius = THREE.MathUtils.lerp(stations[k][3], stations[k + 1][3], t - k);
      for (let j = 0; j <= sides; j++) {
        const index = i * (sides + 1) + j;
        // IMG_2538. Taper shallow grooves into the trunk below the fork.
        const phase = 2 * Math.PI * j / sides;
        const grain = fluted ? .04 * Math.sin(7*phase + 4*u + .32*Math.sin(18*u)) +
          .022 * Math.cos(13*phase - 5*u) + .013 * Math.sin(8*phase + 61*u) : 0;
        const r = radius * (1 + .075 * Math.sin(6 * Math.PI * j / sides + 3 * u) + grain);
        pos.setXYZ(index, ring.x + r * normals.getX(index), ring.y + r * normals.getY(index),
          ring.z + r * normals.getZ(index));
      }
    }
    if (fluted) {
      tube.computeVertexNormals();
      // Rejoin the two UV edges so the furrows wrap without a hard seam.
      for (let i = 0; i <= segments; i++) {
        const k = i * (sides + 1);
        ring.fromBufferAttribute(normals, k).add(new THREE.Vector3().fromBufferAttribute(normals, k+sides)).normalize();
        for (const edge of [k, k+sides]) normals.setXYZ(edge, ring.x, ring.y, ring.z);
      }
    }
    target.push(tube);
    return curve;
  };

  // IMG_2342 and 2540: the clipped standard has a sparse lower fork,
  // uneven olive sprays and a knotted foot in the turf. Provisional
  // pruning and root detail around the existing lawn and obstacle pin.
  const standardWood: THREE.BufferGeometry[] = [];
  const limb = (points: [number,number,number,number][]) =>
    eastBranch(points.map(([dx,dz,y,r]) => {
      const [a,c] = toLocal(WALK,tx+dx,tz+dz);
      return [a,c,y,r];
    }),standardWood);
  limb([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],
    [.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],
    [.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);
  // Keep a compact tuft on each fork and on the central leader. The
  // clipping envelope below is a guide for tips, not another solid core.
  const lobes: THREE.BufferGeometry[] = [];
  const tuft = (dx:number,dz:number,y:number,r:number) => {
    const geo=new THREE.IcosahedronGeometry(1,1);
    const pos=geo.getAttribute("position");
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i), z=pos.getZ(i), h=pos.getY(i);
      const size=r*(1.+.08*Math.sin(5*x+3*z+12*dx)+.06*Math.cos(6*z-4*h));
      pos.setXYZ(i,tx+dx+x*size,y+h*size*1.25,tz+dz+z*size);
    }
    lobes.push(geo);
    cores.push(geo);
  };
  tuft(.013,.014,1.83,.175);
  const twigs = mulberry32(23422540);
  for (let i=0;i<7;i++) {
    const a = i*2.4, x = Math.sin(a), z = Math.cos(a);
    if (i<3) limb([[0,.006,.228,.028],[x*.075,z*.075,.119,.026],[x*.125,z*.125,.067,.009]]);
    const top = range(twigs,1.42,1.68);
    limb([[.014,.01,1.01+i*.018,.033],[x*.148,z*.148,1.18+i*.024,.021],
      [x*.32,z*.32,top,.008]]);
    tuft(x*.302,z*.302,top+.106,.127+.010*Math.cos(3*a));
  }
  const shell = new THREE.IcosahedronGeometry(1,5).getAttribute("position");
  for (let i=0;i<shell.count;i++) {
    const x=shell.getX(i), y=shell.getY(i), z=shell.getZ(i);
    const r=.475+.024*Math.sin(10*x+4*z)+.017*Math.cos(13*z-7*y)+.03*y;
    shell.setXYZ(i,tx+x*r,1.71+y*r*.91,tz+z*r);
  }
  // Root each spray on the nearest real face, including in the clefts.
  const facet=new THREE.Triangle(), near=new THREE.Vector3(), root=new THREE.Vector3();
  // Share projected blade area across the extra leaves at higher quality.
  const bladeScale=Math.min(1,Math.sqrt(.5/D));
  const spray = new THREE.Vector3(), joint = new THREE.Vector3();
  for (let i=0;i<Math.round(650*D);i++) {
    const k=3*Math.floor(twigs()*shell.count/3);
    spray.fromBufferAttribute(shell,k).lerp(joint.fromBufferAttribute(shell,k+1),twigs());
    spray.lerp(joint.fromBufferAttribute(shell,k+2),1-Math.sqrt(twigs()));
    const yaw=Math.atan2(spray.x-tx,spray.z-tz);
    const tilt=Math.acos(THREE.MathUtils.clamp((spray.y-1.71)/.48,-1,1));
    const tip=spray.clone().add(new THREE.Vector3(spray.x-tx,spray.y-1.71,spray.z-tz)
      .normalize().multiplyScalar(range(twigs,.044,.103)));
    let best=Infinity;
    for(const lobe of lobes) {
      const pos=lobe.getAttribute("position");
      for(let n=0;n<pos.count;n+=3) {
        facet.setFromAttributeAndIndices(pos,n,n+1,n+2).closestPointToPoint(tip,near);
        const d=near.distanceToSquared(tip);
        if(d<best) { best=d; root.copy(near); }
      }
    }
    // Short sprays leave small windows between the clipped lobes.
    tip.sub(root).clampLength(0,.142).add(root);
    trunk(root.x,root.y,root.z,tip.x,tip.y,tip.z,.0035,.0016,standardWood);
    for(let j=0;j<4;j++) {
      joint.lerpVectors(root,tip,(j+1)/4);
      const tone=green(twigs,2).multiplyScalar(range(twigs,.61,1.44));
      tone.r*=1.38;
      place(leafS,joint.x,joint.y,joint.z,tilt*.40+range(twigs,-1.02,1.02),
        yaw+range(twigs,-1.1,1.1),twigs()*6.28,range(twigs,.056,.091)*bladeScale,tone);
    }
  }

  // IMG_2686. The west jade hedge turns in at the southern jamb.
  // Photo note 5o2l. Ease the first three centres along the bed to
  // clear the painted pier foot. Spacing is provisional, preserving
  // the hedge profile, stem count and the far end against the grille.
  const jade = mulberry32(268623);
  for (const [station, offset, height, radius] of [
    [24.11,1.095,.33,.155],[24.26,1.16,.40,.186],[24.42,1.105,.36,.165],
    [24.58,1.15,.43,.195],[24.81,1.11,.39,.161],
  ]) {
    const [x,z] = toWorld(elena,station,offset);
    trunk(x,0,z,x,height,z,.018,.008,eastWood);
    leafBall(x,height,z,radius,155,1,hedgeS,.071,undefined,jade);
  }

  // IMG_2686. Pale strappy edging starts south of the clipped return,
  // under the next magnolia. The soil at the arch itself stays exposed.
  const edging = mulberry32(268625);
  for (let j = 0; j < 12; j++) {
    const [x,z] = toWorld(elena,24.83+.20*j, range(edging,-1.24,-1.19));
    for (let k = 0; k < 24; k++) {
      const yaw = 2.4*k + j;
      const tilt = range(edging,-2.39,-1.68);
      const outward = Math.sin(yaw)*elena.cx + Math.cos(yaw)*elena.cz;
      const size = range(edging,.39,.53) * (1 - .29 * Math.max(0,outward));
      const tint = new THREE.Color(.24,.31,.088).multiplyScalar(range(edging,.65,1.36));
      place(straps,x,.01,z,tilt,yaw,range(edging,-.2,.2),size,tint);
    }
  }

  {
  // IMG_2203, 2456 and 2538. Low clipped edging with a clear strip
  // of soil to the wall planting. Heights and pruning are provisional.
  const toe = mulberry32(2538), edging = mulberry32(2456);
  // IMG_2458. The low rows are interwoven across the gaps between
  // plants. Provisional lateral spread and mottled olive tips.
  const edgeStems = mulberry32(24581), edgeTips = mulberry32(24582);
  const clippedToe = (station: number, front: boolean, cut: number) => {
    const c = station + range(edgeStems,-.026,.026);
    const a = front ? -2.522 + range(edging,-.01,.01)
      : (Math.abs(c) < .62 ? -3.207 : -3.155) + range(edgeStems,-.009,.011);
    const [x,z] = toWorld(WALK,a + .009*c,c);
    const h = front ? range(toe,.158,.177) : range(toe,.135,.235);
    const height = front ? h*cut : .053 + .086*cut;
    trunk(x,0,z,x,height,z,.012,.006,eastWood);
    const sc = front ? hedgeS : leafS, start = sc.mats.length;
    // Retain the original leaf counts and subsequent wind IDs.
    const width = front ? .58 : .40, span = front ? .89 : .84;
    leafBall(x,h,z,front ? range(edging,.146,.162) : .17,front ? 91 : 48,1,sc,.048,undefined,toe);
    const angle = Math.atan2(WALK.az,WALK.ax);
    cores[cores.length-1].translate(-x,-h,-z).rotateY(angle)
      .scale(width,front ? cut*.87 : .34,span).rotateY(-angle).translate(x,height,z);
    const shoots: THREE.Line3[] = [];
    for (const side of [-1,1]) {
      const base = new THREE.Vector3(x,height*range(edgeStems,.54,.81),z);
      const reach = Math.min(range(edgeStems,.131,.178),2.48-side*c);
      const at = (d: number, r: number, y: number) => new THREE.Vector3(
        x+d*WALK.ax+side*r*WALK.cx,y,z+d*WALK.az+side*r*WALK.cz);
      const elbow = at(front ? .058+side*.015 : side*.023,reach*.53,
        height*range(edgeStems,1.02,1.35));
      const end = at(front ? .046 : side*.017,reach,height*range(edgeStems,1.14,1.52));
      for (const segment of [new THREE.Line3(base,elbow),new THREE.Line3(elbow,end)]) {
        const {start:u,end:v} = segment;
        trunk(u.x,u.y,u.z,v.x,v.y,v.z,u===base ? .005 : .003,u===base ? .003 : .0013,eastWood);
        shoots.push(segment);
      }
    }
    const bud = new THREE.Vector3();
    for (let j = start; j < sc.mats.length; j++) {
      const m = sc.mats[j], k = j-start;
      if (k%9 === 8) bud.set(x,height*range(edgeTips,.76,1),z);
      else shoots[k%4].at(range(edgeTips,.08,1),bud);
      m.setPosition(bud);
      const scale = Math.min(front ? 1.03 : 1.20,bud.y/.066);
      m.scale(bud.setScalar(scale));
      const top = THREE.MathUtils.smoothstep(m.elements[13],height*.65,height*1.28);
      sc.cols[j].multiplyScalar(.57 + .82*top);
      sc.cols[j].r *= 1.21 + .55*top;
    }
  };
  for (let i = 0; i < 22; i++) {
    const c = 2.39 - i * .226 + range(edging,-.016,.016);
    const shoulder = THREE.MathUtils.smoothstep(Math.abs(c),.54,1.64);
    clippedToe(c,true,range(edging,.15,.34)+.42*shoulder);
    clippedToe(c,false,range(edging,.28,.62));
  }

  // Several bare forks are visible beneath the open spray beside the
  // pollard. Keep their structure independent of the leaf density.
  const shrub = mulberry32(22032), buds = mulberry32(25381);
  const bud = new THREE.Vector3();
  for (const [a,c,y] of [[-2.85,.086,.63],[-2.90,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]) {
    const [sx,sz] = toWorld(WALK,range(shrub,-2.955,-2.84),.36 + (c-.36)*.36);
    const [tx,tz] = toWorld(WALK,a,c);
    trunk(sx,0,sz,tx,y,tz,.014,.003,eastWood);
    for (let k = 0; k < 6; k++) {
      const t = .38 + k*.101;
      const start = new THREE.Vector3(sx+(tx-sx)*t,y*t,sz+(tz-sz)*t);
      const da = range(shrub,-.115,.095);
      const dc = (k%2 ? -1 : 1)*range(shrub,.085,.19);
      const tip = start.clone().add(new THREE.Vector3(da*WALK.ax+dc*WALK.cx,range(shrub,.075,.185),da*WALK.az+dc*WALK.cz));
      trunk(start.x,start.y,start.z,tip.x,tip.y,tip.z,.004,.0015,eastWood);
      for (let i = 0; i < Math.round(52*D); i++) {
        bud.lerpVectors(start,tip,range(buds,.17,1));
        const tone = green(buds,2).multiplyScalar(range(buds,.53,1.14));
        tone.b *= 1.29;
        place(leafS,bud.x,bud.y,bud.z,range(buds,.35,2.18),i*2.4 + k,
          range(buds,-.65,.65),range(buds,.046,.093),tone);
      }
    }
  }
  }

  // 1b. Blown petals and dry leaves tucked into the wall-floor corners of the walkway and Calle Miguel
  {
    const corner = (f: typeof WALK, len: number, hw: number, y: number, n: number) => {
      for (let k = 0; k < n * D; k++) {
        const a = vr() * len;
        const side = vr() < 0.5 ? -1 : 1;
        const c = side * (hw - 0.03 - Math.pow(vr(), 3.0) * 0.4);
        const x = f.ox + f.ax * a + f.cx * c, z = f.oz + f.az * a + f.cz * c;
        if (vr() < 0.62) place(petalS, x, y + 0.006, z, -Math.PI / 2 + range(vr, -0.45, 0.45), vr() * 6.3, range(vr, -0.3, 0.3), range(vr, 0.04, 0.065), magenta(vr).multiplyScalar(range(vr, 0.85, 1.25)));
        else place(dryS, x, y + 0.012, z, -Math.PI / 2 + range(vr, -0.6, 0.6), vr() * 6.3, range(vr, -0.6, 0.6), range(vr, 0.07, 0.11), new THREE.Color(range(vr, 0.42, 0.58), range(vr, 0.28, 0.38), range(vr, 0.1, 0.16)));
      }
    };
    corner(MIGUEL, MIGUEL_LEN, MIGUEL_HW, RISE, 64);
    // v6: drifts of fallen magenta bracts and curled dry leaves out on the tiles, sized to read in the hero views
    const dv = mulberry32(60613);
    const drift = (f: typeof WALK, a0: number, a1: number, hw: number, y: number, clumps: number) => {
      for (let k = 0; k < clumps; k++) {
        const ca = range(dv, a0, a1);
        const side = k % 2 === 0 ? -1 : 1;
        const cc = side * (hw - range(dv, 0.28, 0.8));
        const n = Math.round(range(dv, 7, 15));
        for (let j = 0; j < n; j++) {
          const r = Math.pow(dv(), 0.7) * range(dv, 0.16, 0.32);
          const th = dv() * Math.PI * 2;
          const a = ca + Math.cos(th) * r * 1.6;
          const c = Math.max(-hw + 0.22, Math.min(hw - 0.22, cc + Math.sin(th) * r));
          const x = f.ox + f.ax * a + f.cx * c, z = f.oz + f.az * a + f.cz * c;
          if (dv() < 0.72) place(petalS, x, y + 0.006 + j * 0.0004, z, -Math.PI / 2 + range(dv, -0.3, 0.3), dv() * 6.3, range(dv, -0.25, 0.25), range(dv, 0.075, 0.11), magenta(dv).multiplyScalar(range(dv, 1.0, 1.3)));
          else {
            const brown = dv();
            const col = brown < 0.5 ? new THREE.Color(range(dv, 0.5, 0.62), range(dv, 0.33, 0.42), range(dv, 0.1, 0.15)) : new THREE.Color(range(dv, 0.32, 0.42), range(dv, 0.2, 0.26), range(dv, 0.08, 0.12));
            // curled: lifted off the tile and rolled along its axis
            place(dryS, x, y + 0.02, z, -Math.PI / 2 + range(dv, -0.7, 0.7), dv() * 6.3, range(dv, -0.9, 0.9), range(dv, 0.11, 0.16), col);
          }
        }
      }
    };
    drift(MIGUEL, 1.0, MIGUEL_LEN - 0.3, MIGUEL_HW, RISE, 3);
  }

  // IMG_3170. The reverse fork carries broad dark leaves, with an
  // open notch above the split and a longer spray drooping left.
  // Reach, density and tone are provisional. Append last so the
  // existing batches retain their per-instance shader seeds.
  const reverseGate: [THREE.Vector3,THREE.Vector3][] = [];
  const fillGate = () => {
    if (!reverseGate.length) return;
    const flush = mulberry32(31702974), bud = new THREE.Vector3();
    const facing = Math.atan2(-GATE.ax,-GATE.az);
    for (let k=0;k<Math.round(1888*D);k++) {
      const [p,q] = reverseGate[k%reverseGate.length];
      bud.lerpVectors(p,q,range(flush,.06,1));
      // IMG_3170. Broader leaves on the reverse side of the wall.
      // Let the outer blades hang over the fork, clear of the iron.
      const [a,c] = toLocal(GATE,bud.x,bud.z);
      const free = Math.min(.79+a,-.18-a,-c-.97);
      const size = Math.min(range(flush,.122,.202),.83*free);
      const tone = (flush()<.21 ? new THREE.Color(.117,.17,.072)
        : new THREE.Color(.057,.094,.053)).multiplyScalar(range(flush,.72,1.56));
      const yaw = facing+range(flush,-1.3,1.3);
      _e.set(range(flush,.92,2.97),yaw,range(flush,-1.06,1.06),"YXZ");
      _s.set(size*range(flush,1.46,1.87),size,size);
      leafS.add(_m.compose(bud,_q.setFromEuler(_e),_s),tone);
    }
  };
  // IMG_2363/2974. The right-hand vine trails onto the curved coping.
  // Estimate its stem paths and the smaller spray over the west return.
  // Retain the two existing instance ranges, including their seed order.
  const trainGate = (side:number, leaves:number, sprays:number) => {
    const east = side < 0;
    const cane = mulberry32(east ? 2363 : 2974), tips = mulberry32(east ? 29742363 : 23632974);
    const point = (a:number,c:number,y:number) => {
      const [x,z] = toWorld(GATE,a,side*c);
      return new THREE.Vector3(x,y,z);
    };
    const shoots: [THREE.Vector3,THREE.Vector3,boolean][] = [];
    const grow = (p:THREE.Vector3, q:THREE.Vector3, radius:number, count=0) => {
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,radius,radius*.72);
      for (let j=0; j<count; j++) {
        const base = p.clone().lerp(q,(j+range(cane,.27,.99))/count);
        const [a,d] = toLocal(GATE,base.x,base.z);
        // IMG_3170/2363. Let the tips trail sideways over the white
        // cap, with a few dropping down the street face. Estimate
        // the reach and the breaks between clusters from the photos.
        const hanging = a>.301;
        const crest = d*side<1.048;
        const spread = d*side+range(cane,crest ? -.185 : -.121,.132);
        const across = !east && base.y<2.64 && !crest ? Math.max(1.159,spread) : spread;
        const depth = a+range(cane,-.087,.104);
        const height = hanging ? base.y-range(cane,.05,.151)
          : crest ? Math.max(north.gateway.top+.155-.145*(across/.98)**2,
            base.y+range(cane,.036,.104)+.065*Math.sin(8*d)**4)
          : base.y+range(cane,-.108,.143);
        const end = point(hanging ? range(cane,.32,.383)
          : !east && across>1.19 ? Math.min(depth,-.03) : depth,across,height);
        trunk(base.x,base.y,base.z,end.x,end.y,end.z,.0034,.0014);
        shoots.push([base,end,cane()<.4 && end.y>2.25]);
      }
      return q;
    };
    // IMG_3170. The woody fork hugs the reverse plaster face. Sweep
    // back towards the street only above the return cap.
    if (east) {
      const foot = grow(point(-.198,1.74,0),point(-.202,1.81,.52),.043);
      const joint = grow(foot,point(-.216,1.762,.937),.031);
      const arm = grow(joint,point(-.213,1.32,1.32),.021);
      const near = grow(arm,point(-.223,1.22,1.87),.013);
      const outer = grow(near,point(-.152,1.31,2.285),.011);
      const fork = grow(joint,point(-.224,1.914,1.56),.022);
      const high = grow(fork,point(-.205,1.745,2.285),.013);
      const sprout = mulberry32(31702363);
      // Staggered boughs off the same cane. Keep the existing eight
      // sprays, spreading the upper two across the top of the return.
      const spray = (start:THREE.Vector3,c:number,y:number) => {
        const limb = grow(start,point(range(sprout,-.509,-.431),c,y),.011);
        for (let k=0;k<8;k++) {
          const t = k*2.4+sprout();
          const end = point(range(sprout,-.611,-.376),Math.max(1.089,c+range(sprout,.184,.342)*Math.cos(t)),
            y+range(sprout,.174,.331)*Math.sin(t));
          const base = start.clone().lerp(limb,range(sprout,.71,1));
          reverseGate.push([base,grow(base,end,.005)]);
        }
      };
      spray(arm,1.41,1.597);
      spray(near,1.306,1.911);
      spray(outer,1.772,2.134);
      spray(high,2.254,2.112);
      spray(fork,1.858,1.711);
      spray(fork,2.276,1.473);
      spray(fork,2.649,1.884);
      spray(joint,2.115,1.034);
      // IMG_3170. A low elbow below the main fork carries the hanging
      // left spray. Further twigs fill out the fan near the plaster.
      const elbow=grow(foot,point(-.291,2.11,.753),.023);
      const low=grow(elbow,point(-.32,2.387,1.052),.015);
      const back=grow(low,point(-.244,2.566,1.665),.011);
      spray(low,2.37,1.085);
      spray(back,2.535,1.637);
      spray(high,2.034,1.927);
      spray(arm,1.706,1.551);
      grow(high,point(.05,1.376,2.37),.009,8);
      grow(high,point(.13,2.153,2.28),.008,7);
      const top = grow(outer,point(.064,1.128,2.62),.01,6);
      const wing = grow(top,point(.241,1.462,2.435),.008,6);
      grow(wing,point(.277,1.124,2.205),.006,7);
      grow(top,point(-.021,1.345,2.712),.007,5);
      // Follow the quadratic coping. The cane rests on the crown and
      // lifts into short flowering spurs, leaving the west lip visible.
      let lead = top;
      for (const c of [.932,.745,.556,.367,.178,-.011,-.20]) {
        const y = north.gateway.top+.08-.145*(c/.98)**2;
        lead = grow(lead,point(.187+.012*Math.sin(c*6),c,y+.009),.009,3);
        if (c===.745) grow(lead,point(.383,.619,2.629),.004,3);
      }
    } else {
      const foot = grow(point(-.191,1.43,0),point(-.192,1.356,.72),.023);
      const elbow = grow(foot,point(-.193,1.536,1.53),.018);
      const fork = grow(elbow,point(-.22,1.295,2.231),.013);
      const top = grow(fork,point(.005,1.16,2.555),.011,8);
      grow(top,point(.091,1.167,2.353),.008,5);
      grow(top,point(.015,1.576,2.68),.009,6);
      const runner = grow(top,point(.176,.924,2.516),.007,2);
      const middle = grow(runner,point(.197,.705,2.567),.006,3);
      grow(middle,point(.337,.34,2.65),.005,2);
      grow(fork,point(-.122,1.77,2.448),.008,6);
      grow(fork,point(.025,1.181,2.289),.007,6);
    }
    const bud = new THREE.Vector3();
    for (let i=0; i<leaves; i++) {
      const [base,end] = shoots[i%shoots.length];
      bud.lerpVectors(base,end,range(tips,.195,1));
      const tone = green(tips,i%5 ? 1 : 2).multiplyScalar(range(tips,.62,1.28));
      const [a,c] = toLocal(GATE,bud.x,bud.z);
      const high = Math.abs(c)<1.106 && a<.329;
      const pitch = high ? range(tips,.66,1.257) : range(tips,.45,2.67);
      place(leafS,bud.x,bud.y,bud.z,pitch,i*2.4,range(tips,-.39,.39),
        range(tips,.059,high ? .105 : .128),tone);
    }
    for (let i=0; i<sprays; i++) {
      const [base,end,bloom] = shoots[i%shoots.length];
      // Small green clusters along the wood. Colour opens at select tips.
      const purple = bloom && tips()<(east ? .67 : .48);
      bud.lerpVectors(base,end,range(tips,purple ? .78 : .68,1));
      const tone = purple
        ? new THREE.Color(range(tips,.26,.55),range(tips,.012,.04),range(tips,.17,.38))
        : green(tips,1).multiplyScalar(range(tips,.44,1));
      place(bractS,bud.x,bud.y,bud.z,tips()*6,tips()*6,tips()*6,
        range(tips,.021,purple ? .043 : .05),tone);
    }
  };

  // 2. Bougainvillea over walls: woody trunks plus cascading bract and leaf masses on the wall face and coping.
  // Collect the narrow side growth here, but append its leaves after
  // the existing vegetation to preserve instance and wind ordering.
  const shadeShoots:{joint:THREE.Vector3,side:number,
    node:(inward:number,y:number,out:number)=>THREE.Vector3}[]=[];
  for (const c of archi.climbers) {
    const dx = c.q[0] - c.p[0];
    const dz = c.q[1] - c.p[1];
    const len = Math.hypot(dx, dz);
    if (len < 1) continue;
    const ux = dx / len;
    const uz = dz / len;
    const [s,o]=station(...c.p);
    // The generic over-wall mass at s=29.3 hides the Miguel fruit.
    // Consume it as before, then retain only the supported W1 replacement.
    const underMusa = s > 29 && s < 29.6 && o < -1.7 && o > -2.1;
    // Consume the generic draw on this face only, then train the two vines.
    const blueBay = c.p[0]===-184.28 && c.p[1]===9.32 && c.q[0]===-187.71 && c.q[1]===11.38;
    // The grey cassette and window block the generic vine. Preserve
    // its random sequence and train the recorded root on the pier.
    if (c.shadeHost) {
      // IMG_2204/2205, np-bougainvillea-3. Keep the woody stem against
      // the wall behind the chair, then spread between shade and sill.
      const plant = poolFronts.climbers.find(p=>p.id==="np-bougainvillea-3")!;
      const [x,z] = plant.at;
      const node = (u:number,y:number,v:number) => new THREE.Vector3(
        x+ux*u+c.n[0]*v,y,z+uz*u+c.n[1]*v);
      const cane = (a:THREE.Vector3,b:THREE.Vector3,r:number) =>
        trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,.8*r);
      const wood = mulberry32(42205), foliage = mulberry32(42204);
      let previous = node(0,northPatioY-.05,.08);
      const knee = node(-.04,1.04,.41);
      cane(previous,knee,.039);
      previous = knee;
      const start = plant.from!, segments = 19;
      for(let i=0;i<=segments;i++) {
        const f = i/segments, y = start+f*(plant.height-start-.19);
        const joint = node(.102*Math.sin(9*f),y,.425+.028*Math.sin(19*f));
        cane(previous,joint,.037-.027*f);
        previous = joint;
        // Uneven sprays on a woody leader rather than paired horizontal
        // tiers. Keep the lower growth narrow between the two canopies.
        // The upper crown approaches the recorded 2.4 m spread.
        for (const side of [-1,1]) {
          const fan = THREE.MathUtils.smoothstep(y,3.69,4.15);
          const limit = (side<0 ? .52 : .58);
          const width = THREE.MathUtils.lerp(limit,plant.spread*.5-.11,fan);
          const lift = range(wood,-.12,.18);
          const elbow = node(side*range(wood,.04,width*.57),y+lift,.49);
          cane(joint,elbow,.012);
          const bloom = y>3.7 ? .63 : .23;
          for(let n=0;n<7;n++) {
            const dy = Math.min(.14+fan*.15,plant.height-y-.03);
            const tip = node(side*range(wood,.02,width),y+range(wood,-.21,dy),range(wood,.49,.80));
            cane(elbow,tip,.005);
            const flowering = wood()<bloom;
            for(let j=0;j<Math.ceil(14*D);j++) {
              const v = (j%4===0 ? joint.clone().lerp(elbow,foliage()) : elbow.clone().lerp(tip,foliage()));
              place(leafS,v.x,v.y,v.z,foliage()*6,j*2.4,foliage()*6,range(foliage,.082,.152),green(foliage,1));
              if (flowering && j%2===0) {
                v.lerp(tip,range(foliage,.72,.97));
                place(bractS,v.x,v.y,v.z,foliage()*6,j*2.4,foliage()*6,range(foliage,.041,.069),magenta(foliage));
              }
            }
          }
        }
      }
    }
    const undo = c.shadeHost || blueBay || (s>8 && s<26.1 && Math.abs(o)<2.3) || underMusa || c.hidden || patioFront(c.p,c.q) || poolWestFront(c.p,c.q) === "traced" ? discardPlant() : undefined;
    // IMG_2203, looking out of the east arch. Only the first bay of the
    // 17.1 m opposing wall has this view. Keep all neighbouring masses.
    const [along, across] = toLocal(WALK, ...c.p);
    const eastWall = Math.hypot(along + 3.384, across - 2.459) < 0.05 &&
      Math.abs(len - 17.1) < 0.05 && Math.abs(c.top - 1.95) < 0.01;
    const [start,offset]=toLocal(SOUTH,...c.p);
    const patio=Math.abs(start-1.205)<.02 && Math.abs(offset+1.261)<.02;
    const masses = Math.max(1, Math.floor(len / 3.2));
    for (let k = 0; k < masses; k++) {
      if (rng() > 0.8 && c.base === undefined) continue;
      const s0 = (k + 0.5) * (len / masses) + (c.base === undefined ? range(rng, -0.6, 0.6) : 0);
      const span = c.base === undefined ? range(rng, 1.4, 2.6) : len;
      const bx = c.p[0] + ux * (c.stemAt ?? s0) + c.n[0] * 0.12;
      const bz = c.p[1] + uz * (c.stemAt ?? s0) + c.n[1] * 0.12;
      if (isWalkable(bx, bz, 0.05)) continue;
      // Consume the original draws before removing the dense pink filler.
      const removePink = eastWall && k === 0 ? discardPlant() : undefined;
      // Only the two short returns flanking this arch. Preserve the
      // generic draw stream before replacing its unattached scatter.
      const gate = c.top===2.42 && c.base===1.65 && Math.abs(toLocal(GATE,...c.p)[0]-.16)<.001;
      const firstLeaf = leafS.mats.length, firstSpray = bractS.mats.length;
      const undoGate = gate
        ? checkpoint([trunks,leafS.mats,leafS.cols,bractS.mats,bractS.cols]) : undefined;
      const yb = 0;
      // the woody trunk hugs the wall; short canes stay hidden inside the bract masses (no bare sticks poking out)
      trunk(bx - c.n[0] * 0.06, yb, bz - c.n[1] * 0.06, bx - c.n[0] * 0.04, c.top * 0.7, bz - c.n[1] * 0.04, 0.045, 0.028);
      for (let w = 0; w < 2; w++) {
        const off = range(rng, -0.5, 0.5);
        rng();
        trunk(bx - c.n[0] * 0.04, c.top * 0.45, bz - c.n[1] * 0.04, bx + ux * off - c.n[0] * 0.03, c.top - range(rng, 0.3, 0.6), bz + uz * off - c.n[1] * 0.03, 0.018, 0.01);
      }
      const clusters = Math.round(span * 62 * D);
      for (let j = 0; j < clusters; j++) {
        const t = range(rng, -0.5, 0.5) * span;
        const hang = Math.pow(rng(), 0.7);
        const cy = c.top + 0.2 - hang * (c.base === undefined ? Math.min(2.4, c.top * 0.85) : c.top - c.base) * (0.55 + 0.45 * Math.cos(t * 1.4));
        if (cy < 0.25) continue;
        const cOut = 0.08 + range(rng, 0, 0.3) * (1 - hang * 0.6) + (cy > c.top - 0.25 ? range(rng, -0.35, 0.05) : 0);
        const cr = range(rng, 0.14, 0.26);
        const deep = rng();
        const bracts = Math.round(range(rng, 14, 26));
        const baseCol = magenta(rng);
        if (deep < 0.25) baseCol.setRGB(range(rng, 0.42, 0.55), range(rng, 0.01, 0.03), range(rng, 0.08, 0.14));
        for (let k = 0; k < bracts + 14; k++) {
          const ox = range(rng, -1, 1) * cr;
          const oy = range(rng, -1, 0.6) * cr;
          const oz = range(rng, -0.4, 1) * cr;
          let x = c.p[0] + ux * (s0 + t + ox) + c.n[0] * (cOut + oz);
          const y = cy + oy;
          let z = c.p[1] + uz * (s0 + t + ox) + c.n[1] * (cOut + oz);
          if (y < 0.15) continue;
          if (isWalkable(x, z, -0.05) && y < 2.0) continue;
          // Cervantes: up to 12 cm of blade plus 1 cm of projecting
          // coping. Ease the lower sprays outward after the walk test
          // so the cascade over the top and the random stream survive.
          if (c.copingTop !== undefined && y < c.copingTop + .13) {
            const d = cOut + oz - .15;
            const shift = (Math.hypot(d, .05) - d) / 2;
            x += c.n[0] * shift;
            z += c.n[1] * shift;
          }
          // The generic climber would grow through the lamp. Consume
          // its usual stream and train this end from the bed below.
          const trim=patio && toLocal(SOUTH,x,z)[0]<1.99
            ? checkpoint([leafS.mats,leafS.cols,bractS.mats,bractS.cols]) : undefined;
          if (k < bracts) {
            const col = baseCol.clone().multiplyScalar(range(rng, 0.8, 1.15));
            place(bractS, x, y, z, rng() * 6, rng() * 6, rng() * 6, range(rng, 0.045, 0.07), col);
          } else place(leafS, x, y, z, rng() * 6, rng() * 6, rng() * 6, range(rng, 0.08, 0.12), green(rng, 1));
          trim?.();
        }
      }
      if (undoGate) {
        const leaves = leafS.mats.length-firstLeaf, sprays = bractS.mats.length-firstSpray;
        undoGate();
        trainGate(Math.sign(toLocal(GATE,...c.p)[1]),leaves,sprays);
      }
      // galvanised training wires on the wall behind
      for (const wy of [1.2, 2.0, 2.8]) {
        if (c.base !== undefined || wy > c.top - 0.15 || wy < yb + 0.3) continue;
        const wx = c.p[0] + ux * s0 + c.n[0] * 0.035;
        const wz = c.p[1] + uz * s0 + c.n[1] * 0.035;
        // IMG_2461. Keep the trained cane but omit generic wires across
        // the west grille and its flanking plaster.
        const [station, depth] = toLocal(elena, wx, wz);
        const reach = Math.abs(ux * elena.ax + uz * elena.az) * (span / 2 + .2);
        if (depth > 1.5 && depth < 2.6 && station + reach > 26.8 && station - reach < 31.1) continue;
        wires.obox(wx, wz, ux, uz, span + 0.4, 0.008, wy - 0.004, wy + 0.004);
      }
      removePink?.();
      emitters.push({ x: bx, z: bz, kind: "cicada" });
    }
    if (eastWall) {
      // IMG_2458, 2203 and 2538. Provisional cane stations from the north
      // end. The left fork stays bare below the coping. Darker, broader
      // leaves hang from the right-hand loops. Keep the same 30 leafy
      // intervals (three with bracts) so downstream instance IDs stay put.
      const shoots = mulberry32(2203);
      const sprigs = mulberry32(22033);
      const facing = Math.atan2(c.n[0],c.n[1]);
      const cane = (path: P2[], radius: number, first: number, pink = false) => {
        const curve = eastBranch(path.map(([t,h], i) => {
          const [a,b] = toLocal(WALK, c.p[0] + ux*t + c.n[0]*.094, c.p[1] + uz*t + c.n[1]*.094);
          return [a,b,h,radius * .79 ** i];
        }));
        const right = path[0][0] > 2.5;
        for (let i = first; i < path.length; i++) {
          for (let k = 0; k < 4; k++) {
            const base = curve.getPoint((i - 1 + (k + .85)/4)/(path.length - 1));
            const spread = (k % 2 ? -1 : 1) * range(sprigs,.041,.133);
            const depth = range(sprigs,.014,.06);
            const tip = base.clone().add(new THREE.Vector3(ux*spread + c.n[0]*depth,
              range(sprigs,-.17,.08), uz*spread + c.n[1]*depth));
            trunk(base.x,base.y,base.z,tip.x,tip.y,tip.z,.005,.0018,eastWood);
            for (let j = 0; j < Math.round(17 * D); j++) {
              const {x,y,z} = base.clone().lerp(tip,shoots());
              if (pink && j % 5 === 0) place(bractS,x,y,z,shoots()*6,shoots()*6,shoots()*6,.051,magenta(shoots));
              const droop = j % 3 ? 2.68 : .42;
              place(leafS,x,y,z,droop + range(shoots,-.24,.24),facing + range(shoots,-.42,.42),
                range(shoots,-1.18,1.18),range(shoots,.094,right ? .188 : .158),
                green(shoots,1).multiplyScalar(range(shoots,.21,right ? .57 : .76)));
            }
          }
        }
      };
      cane([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5);
      cane([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3);
      cane([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4);
      cane([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,true);
      cane([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2);
      cane([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1);
      cane([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3);
      cane([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3);
      cane([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2);
      cane([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1);
      cane([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1);
      cane([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1);
    }
    undo?.();
    if (blueBay) {
      // IMG_2204 x585–670 and 770–850. Train the two existing stems
      // around the blue shade, then fan the flowering crowns over it.
      // Along the 4 m wall the shade spans .314–3.696, y 3.03–3.60.
      for (const side of [1,-1]) {
        const westEnd = side < 0;
        const id = westEnd ? "np-bougainvillea-1" : "np-bougainvillea-2";
        const plant = poolFronts.climbers.find(p => p.id === id)!;
        const [x,z] = plant.at;
        const wood = mulberry32(hashString(id)), sprig = mulberry32(hashString(id+"-leaves"));
        const node = (inward:number, y:number, out:number) => new THREE.Vector3(
          x + ux*side*inward + c.n[0]*out, y, z + uz*side*inward + c.n[1]*out);
        const stem = (p:THREE.Vector3,q:THREE.Vector3,r:number) =>
          trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,.78*r);
        let cane = node(0,westPatioY-.04,.108);
        // The bank hides the low stems in the photo. Their shape and
        // lower leaves are provisional. Leave the centre shutters clear.
        const count = 22;
        for (let i=0; i<count; i++) {
          const y = .58 + (plant.height-.72)*i/(count-1);
          if (y < westPatioY+.32) continue;
          const neck = y>2.67 && y<3.98;
          const seat = neck ? (westEnd ? .024 : -.114)+.018*Math.sin(i*1.44) : .095+.05*Math.sin(i*.81);
          const joint = node(seat,y,.12+.02*Math.cos(i));
          stem(cane,joint,.038-.025*i/count);
          cane = joint;
          if (neck) {
            shadeShoots.push({joint,side,node});
            continue;
          }
          // The upper crowns fan out above the bar (IMG_2204).
          // Outboard tips clear the plaster and the rail. Restrict
          // the inner joints to the uncovered strip beside each jamb.
          const crown = y>3.98;
          const width = crown ? (westEnd ? .98 : .85) : .52;
          const elbow = node(range(wood,.08,width*.67),y+.05,crown ? .35 : .28);
          stem(joint,elbow,.011);
          const pink = y>(westEnd ? 3.9 : 3.1) || (y>1.7 && wood()<.19);
          for (let k=0; k<(crown ? 28 : 14); k++) {
            const tip = node(range(wood,.03,width),y+range(wood,-.17,crown ? .23 : .14),
              crown ? range(wood,.46,.82) : range(wood,.32,.67));
            stem(elbow,tip,.004);
            for (let j=0; j<Math.ceil(10*D); j++) {
              const p = elbow.clone().lerp(tip,sprig());
              place(leafS,p.x,p.y,p.z,sprig()*6,sprig()*6,sprig()*6,
                range(sprig,.075,.124),green(sprig,1));
              if (pink && j%2===0) {
                const b = elbow.clone().lerp(tip,range(sprig,.72,1));
                place(bractS,b.x,b.y,b.z,sprig()*6,sprig()*6,sprig()*6,
                  range(sprig,.044,.061),magenta(sprig));
              }
            }
          }
        }
      }
    }
  }

  // 3. Trees and palms at the registry prop positions (public/map/skeleton.json props) and backdrop skyline.
  const tree = (x: number, z: number, h: number, crown: number, pollard: boolean) => {
    // IMG_2205 and data/objects.json o9. The walking rectangle includes
    // the north lawn. Only this registered trunk clears the broad guard
    // here, outside the apron. The fork starts at 2.94 m above the lawn.
    const northLawnTree = x === -168.46 && z === 11.7 && !onPoolDeck(x,z);
    if (!northLawnTree && isWalkable(x, z, 0.3)) return;
    // A pollarded fork with wood all the way to each leafy spray.
    // Keep branch positions stable when the quality setting changes.
    const wood = mulberry32(Math.round(x * 1009 + z * 1709));
    const leaves = mulberry32(Math.round(z * 1777 + x * 379));
    const fork = new THREE.Vector3(x + range(wood, -0.14, 0.14), h * 0.49, z + range(wood, -0.14, 0.14));
    const soil = x===-193.2 && z===20.6 ? westPatioY-.04 : northLawnTree ? -.02 : 0;
    trunk(x, soil, z, fork.x, fork.y, fork.z, 0.16, 0.11);
    const limbs = pollard ? 6 : 5;
    for (let k = 0; k <= limbs; k++) {
      const angle = k * 2 * Math.PI / limbs + range(wood, -0.25, 0.25);
      const r = k === limbs ? 0 : crown * range(wood, 0.36, 0.52);
      const end = new THREE.Vector3(x + Math.cos(angle) * r,
        h * (k === limbs ? 0.87 : range(wood, 0.65, 0.78)), z + Math.sin(angle) * r);
      // IMG_2205 x696–919. The lawn standard has a low, almost level
      // olive crown. Keep its registered foot, fork and horizontal spread.
      if (northLawnTree) end.y = 4.56 + .42 * (end.y - 4.56);
      trunk(fork.x, fork.y, fork.z, end.x, end.y, end.z, 0.084, 0.043);
      for (let j = 0; j < 6; j++) {
        const yaw = angle + j * 2.4;
        const span = crown * range(wood, 0.11, 0.27);
        const tip = end.clone().add(new THREE.Vector3(span * Math.cos(yaw),
          crown * range(wood, -0.025, 0.21), span * Math.sin(yaw)));
        trunk(end.x, end.y, end.z, tip.x, tip.y, tip.z, 0.034, 0.012);
        const radius = crown * range(wood, 0.14, 0.21);
        // Overlapping inner clusters keep depth even at low leaf density.
        foliageMass(tip.x, tip.y, tip.z, radius * (northLawnTree ? .68 : .82), northLawnTree ? .71 : .84);
        for (let m = 0; m < 18; m++) {
          const a = m * 2.4 + yaw, u = (m + 0.5) / 9 - 1;
          const w = Math.sqrt(1 - u * u);
          const twig = new THREE.Vector3(Math.cos(a) * w, u * 0.84, Math.sin(a) * w).multiplyScalar(radius);
          const base = tip.clone().addScaledVector(twig, 0.53);
          const last = tip.clone().add(twig);
          if (northLawnTree) last.y -= .19 * w * w;
          trunk(tip.x, tip.y, tip.z, last.x, last.y, last.z, 0.011, 0.004);
          for (let n = 0; n < Math.ceil(6 + 6 * D); n++) {
            const b = last.clone().lerp(base, leaves() * 0.42);
            place(leafS, b.x, b.y, b.z, range(leaves, 0.55, 2.25), Math.PI / 2 - a + range(leaves, -1.35, 1.35),
              range(leaves, -0.75, 0.75), range(leaves, 0.10, 0.18), northLawnTree
                ? green(leaves, 2).multiplyScalar(1.28)
                : green(leaves, j % 3 === 0 ? 2 : 0));
          }
        }
      }
    }
    obstacles.push({ x, z, r: 0.3 });
    emitters.push({ x, z, kind: "cicada" });
  };
  /** Garden tree with a dark leaning trunk and a wide, airy crown of drooping sprays. `lean`: how far the fork is off the base. */
  const featheryTree = (x: number, z: number, h: number, crown: number, lean: number[]) => {
    const wood = mulberry32(Math.round(x * 1009 + z * 1709)), leaves = mulberry32(Math.round(z * 1777 + x * 379));
    const line = (a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number) => trunk(a.x, a.y, a.z, b.x, b.y, b.z, r0, r1, eastWood);
    const base = new THREE.Vector3(x, 0, z), fork = new THREE.Vector3(x + lean[0], h * 0.4, z + lean[1]);
    const knee = base.clone().lerp(fork, 0.5).add(new THREE.Vector3(-lean[0] * 0.12, 0, -lean[1] * 0.12));
    line(base, knee, 0.17, 0.145);
    line(knee, fork, 0.145, 0.125);
    const spray = (p: THREE.Vector3, yaw: number, pitch: number, size: number, old: boolean) => {
      const c = green(leaves, old ? 0 : 2).multiplyScalar(1.4);
      place(sprayS, p.x, p.y, p.z, pitch, yaw, range(leaves, -0.45, 0.45), size * range(leaves, 0.85, 1.25), c);
    };
    const limbs = 7;
    for (let k = 0; k < limbs; k++) {
      const inner = k === limbs - 1, angle = (k * 2 * Math.PI) / (limbs - 1) + range(wood, -0.25, 0.25);
      const at = (r: number, y: number, a = angle) => new THREE.Vector3(fork.x + Math.cos(a) * r * crown, y * h, fork.z + Math.sin(a) * r * crown);
      const elbow = at(inner ? 0.05 : 0.2, range(wood, 0.56, 0.61)), end = at(inner ? 0.1 : range(wood, 0.42, 0.5), range(wood, 0.72, 0.8));
      line(fork, elbow, 0.082, 0.056);
      line(elbow, end, 0.056, 0.032);
      for (let j = 0; j < 7; j++) {
        // Each bough ends on an umbrella: highest over the trunk, falling away to the rim.
        const a = angle + (inner ? j * 0.9 : (j - 3) * 0.23) + range(wood, -0.1, 0.1);
        const r = inner ? range(wood, 0.12, 0.4) : j % 2 ? range(wood, 0.52, 0.72) : range(wood, 0.74, 0.93);
        const tip = at(r, 0.97 - 0.4 * r * r + range(wood, -0.07, 0.06), a), from = elbow.clone().lerp(end, range(wood, 0.45, 1));
        const mid = from.clone().lerp(tip, 0.55).add(new THREE.Vector3(0, 0.05 * h, 0));
        line(from, mid, 0.024, 0.015);
        line(mid, tip, 0.015, 0.006);
        const count = Math.ceil(10 + 8 * D);
        for (let n = 0; n < count; n++) {
          const t = Math.sqrt((n + 0.5) / count), p = t < 0.5 ? from.clone().lerp(mid, t * 2) : mid.clone().lerp(tip, t * 2 - 1);
          // Leaves turn outwards round the bough; those at its end hang lowest.
          spray(p, -Math.PI / 2 - a + range(leaves, -1.5, 1.5) * (1.25 - 0.6 * t), range(leaves, -0.55, 0.3) - 0.4 * t, 1.55, n % 3 === 0);
        }
      }
    }
    obstacles.push({ x, z, r: 0.3 });
    emitters.push({ x, z, kind: "cicada" });
  };
  const tallPalm = (x: number, z: number, h: number) => {
    const tx = x + range(rng, -0.4, 0.4), tz = z + range(rng, -0.4, 0.4);
    trunk(x, 0, z, tx, h, tz, 0.26, 0.2, palmTrunks);
    // a fibrous boot of old leaf bases under the crown
    trunk(tx, h - 0.6, tz, tx, h + 0.15, tz, 0.3, 0.34, palmTrunks);
    // layered crown: an upper tier of young, upright fronds and a lower tier of long, arching ones, all radiating
    const nf = 26;
    for (let k = 0; k < nf; k++) {
      const upper = k % 3 === 0;
      const pitch = upper ? range(rng, 0.35, 0.75) : range(rng, -0.45, 0.1);
      const yaw = k * 2.399 + rng() * 0.25;
      place(featherS, tx, h + (upper ? 0.12 : 0.0), tz, pitch, yaw, range(rng, -0.15, 0.15), (upper ? 0.75 : 1.0) * range(rng, 0.9, 1.15), green(rng, 2));
    }
    obstacles.push({ x, z, r: 0.35 });
  };
  const cypress = (x: number, z: number, h: number) => {
    trunk(x, 0, z, x, h * 0.3, z, 0.12, 0.1);
    // dense dark core so the column reads solid, layered sprays on its skin
    const core = new THREE.CylinderGeometry(0.06, 0.5, h - 0.7, 10, 6);
    const pa = core.getAttribute("position");
    for (let i = 0; i < pa.count; i++) {
      const yy = pa.getY(i) / (h - 0.7) + 0.5;
      const prof = Math.sin(Math.min(1, (1 - yy) * 1.25) * Math.PI * 0.5) * 0.5 + 0.04;
      const ang = Math.atan2(pa.getZ(i), pa.getX(i));
      const rr = prof * (0.9 + 0.15 * Math.sin(ang * 5 + yy * 9));
      pa.setXYZ(i, Math.cos(ang) * rr, pa.getY(i), Math.sin(ang) * rr);
    }
    core.computeVertexNormals();
    core.translate(x, 0.7 + (h - 0.7) / 2, z);
    cores.push(core);
    const n = Math.round(1700 * D);
    for (let k = 0; k < n; k++) {
      const t = rng();
      const y = 0.6 + t * (h - 0.6);
      const r = 0.55 * Math.sin(Math.min(1, (1 - t) * 1.25) * Math.PI * 0.5) * (0.85 + 0.25 * rng()) + 0.05;
      const a = rng() * Math.PI * 2;
      place(hedgeS, x + Math.cos(a) * r, y, z + Math.sin(a) * r, range(rng, -1.2, 0.0), a + Math.PI / 2, range(rng, -0.5, 0.5), range(rng, 0.13, 0.18), green(rng, 1));
    }
  };
  // IMG_2203 shows a forked trunk in the narrow bed opposite the
  // portal. Its depth is inferred between the hedge and wall. It is
  // scenery only, with no extra collider or cicada source.
  const [bedX, bedZ] = toWorld(WALK, -2.93, -0.24);
  if (!isWalkable(bedX, bedZ, 0.3)) {
    const branchRng = mulberry32(22031);
    // IMG_2458 and 2538. Retain the planted bole. Short pollarded
    // stubs sit beside much thinner regrowth. Cuts, heights and spread
    // are provisional. Give each pruning cut its own flat end grain.
    type Knot = [number,number,number,number];
    const bough = (path:Knot[]) => {
      const limb = eastBranch(path);
      const tube = eastWood[eastWood.length-1] as THREE.TubeGeometry;
      const {radialSegments:n,tubularSegments:steps} = tube.parameters;
      const pos = tube.getAttribute("position"), rim = pos.count-n-1;
      const end = new THREE.BufferGeometry();
      const indices:number[] = [];
      for(let k=1;k<n-1;k++) indices.push(0,k+1,k);
      end.setFromPoints(Array.from({length:n},(_,i)=>new THREE.Vector3().fromBufferAttribute(pos,rim+i)));
      end.setIndex(indices);
      end.computeVertexNormals();
      eastWood.push(end);
      return {limb,steps,tube};
    };
    const {tube: bole} = bough([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],
      [-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]);
    // IMG_2456, 2458. Provisional root flare, slight sweep and a
    // swollen pruning collar. Retain the root ring and upper scaffold.
    const p = bole.getAttribute("position"), normal = bole.getAttribute("normal");
    const grain = bole.getAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      const h = p.getY(i), nx = normal.getX(i), nz = normal.getZ(i);
      const side = nx*WALK.cx+nz*WALK.cz;
      const face = nx*WALK.ax+nz*WALK.az;
      // Continuous radial coordinates across the duplicated tube seam.
      grain.setXY(i,-2+.112*face,.112*side);
      if (h <= .01 || h >= 1.95) continue;
      const swell = (y: number, spread: number) =>
        1-THREE.MathUtils.smoothstep(Math.abs(h-y),0,spread);
      const sweep = .025*swell(.68,.66) - .017*swell(1.42,.49);
      const relief = .021*swell(.11,.21) + .009*swell(.79,.17)
        + (.009+.021*Math.max(0,face+.35*side))*swell(1.26,.24)
        + .012*swell(1.80,.15);
      p.setXYZ(i,p.getX(i)+nx*relief+WALK.cx*sweep,h,p.getZ(i)+nz*relief+WALK.cz*sweep);
    }
    bough([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],
      [-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]);
    bough([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]);
    bough([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]);
    bough([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);
    const treeLeaves = mulberry32(22034);
    // IMG_2203. Broad olive leaves hang in small fans above clear
    // windows through the fork. Keep the outgoing instance indices
    // unchanged at every quality setting, with no solid fill.
    const bud = new THREE.Vector3();
    const reach = (from:Knot, elbow:Knot, tip:Knot) => {
      const {limb,steps} = bough([from,elbow,tip]);
      const shoots: [THREE.Vector3,THREE.Vector3][] = [];
      for (let j=0;j<11;j++) {
        // Paired shoots originate at actual rings along the branch.
        const base = limb.getPointAt(1-Math.floor((10-j)/2)/steps);
        const yaw = j*2.4+branchRng(), spread = range(branchRng,.083,.235);
        const end = base.clone().add(new THREE.Vector3(spread*Math.sin(yaw),
          range(branchRng,-.08,.20),spread*Math.cos(yaw)));
        trunk(base.x,base.y,base.z,end.x,end.y,end.z,.009,.003,eastWood);
        shoots.push([base,end]);
      }
      const leaves = Math.round(162*D)+Math.round(59*D);
      for (let i=0;i<leaves;i++) {
        const [a,b] = shoots[i%shoots.length];
        bud.lerpVectors(a,b,range(treeLeaves,.56,1));
        const yaw = Math.atan2(b.x-a.x,b.z-a.z)+2.4*Math.floor(i/shoots.length);
        const lift = THREE.MathUtils.smoothstep(bud.y,2.58,3.32);
        const tone = green(treeLeaves,1).multiplyScalar(range(treeLeaves,.24,.55)+.19*lift);
        tone.r *= 1.1;
        tone.b *= 1.94;
        place(leafS,bud.x,bud.y,bud.z,range(treeLeaves,.9,2.67),yaw,
          range(treeLeaves,-.72,.72),range(treeLeaves,.13,.222),tone);
      }
    };
    reach([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]);
    reach([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]);
    reach([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]);
    reach([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]);
    reach([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]);
    reach([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]);
    reach([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]);
    reach([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]);
    reach([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]);
    reach([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009]);
  }
  tree(-149.3, 37.0, 4.6, 2.6, true);
  tree(-147.2, 42.8, 4.2, 2.4, true);
  tree(-168.46, 11.7, 6.0, 3.4, false);
  tree(-163.0, 15.9, 5.2, 3.0, false);
  // IMG_2204/2205, o12. Use the axes and radii of build_gnarled_pollard
  // in scripts/build_north_pool_kit.py. Keep the recorded foot and 25°
  // turn. Match the master onTerrace datum for wood and buds together.
  // The grey shade must remain retracted clear of these forks.
  {
    const x = -175.35, z = 7, yaw = 25*Math.PI/180;
    const point = (u:number,y:number,v:number) => new THREE.Vector3(
      x + u*Math.cos(yaw) + v*Math.sin(yaw), northPatioY+y, z - u*Math.sin(yaw) + v*Math.cos(yaw));
    // IMG_2205 x465–534. Retain the five kit axes and fit twisted
    // fluting and old pruning scars. The swollen tips are estimated.
    // One continuous skin per limb avoids spherical pads at every bend.
    const limb = (axis:[number,number,number,number][], fork=false) => {
      const path = axis.map(([u,y,v]) => point(u,y,v));
      const last = path.length-1, sides = 24;
      const verts:THREE.Vector3[] = [], indices:number[] = [];
      const radial = new THREE.Vector3(), up = new THREE.Vector3(0,1,0);
      const ring = (c:THREE.Vector3,tangent:THREE.Vector3,r:number,t:number,tip=false) => {
        const zAxis=new THREE.Vector3(1,0,0).cross(tangent).normalize();
        const xAxis=tangent.clone().cross(zAxis);
        const base=verts.length;
        for(let j=0;j<sides;j++) {
          const a=2*Math.PI*j/sides, q=a+.24*t+.09*Math.sin(3*t);
          radial.copy(xAxis).multiplyScalar(Math.cos(a)).addScaledVector(zAxis,Math.sin(a));
          const groove=Math.pow(.5+.5*Math.cos(7*q+Math.sin(3*a)),4);
          const knot=Math.hypot(2.65*Math.sin(.5*(a-1.25-.42*Math.sin(t))),4.3*(t-last*.62));
          const dimple=.16*(1.-THREE.MathUtils.smoothstep(knot,.05,.59));
          const ridge=.037*Math.sin(3*q)+.023*Math.sin(5*q+.8);
          // Flare into the paving within the .30 m collision disc.
          // Let the live edges swell towards the pool and sideways,
          // preserving the old back profile next to the retracted shade.
          const flare = fork ? (1-THREE.MathUtils.smoothstep(t,.12,.97))*(.14+.105*Math.cos(5*q)) : 0;
          const head = fork ? 0 : THREE.MathUtils.smoothstep(t,last-.95,last-.1)
            * (1-THREE.MathUtils.smoothstep(t,last+.22,last+.75))
            * (.36+.115*Math.sin(4*a+path[last].x)+.08*Math.cos(7*q)) * Math.max(0,1+Math.min(0,radial.z)*3);
          const radius=r*((tip ? 1 : .935+ridge-.128*groove-dimple)+flare+head);
          verts.push(c.clone().addScaledVector(radial,radius));
          if(!base) continue;
          const b=base+j, n=base+(j+1)%sides;
          indices.push(b-sides,b,n,b-sides,n,n-sides);
        }
      };
      for(let i=0;i<=last*6;i++) {
        const t=i/6, k=Math.min(last-1,Math.floor(t));
        const centre=path[k].clone().lerp(path[k+1],t-k);
        const normal=path[k+1].clone().sub(path[k]).normalize();
        // Blend the section normal across each joint. Horizontal at the
        // last knuckle so the existing upper shoots stay embedded.
        if(i===last*6) normal.copy(up);
        else if(k>0 && i%6===0) normal.add(path[k].clone().sub(path[k-1]).normalize()).normalize();
        const radius=THREE.MathUtils.lerp(axis[k][3],axis[k+1][3],t-k);
        ring(centre,normal,radius,t);
      }
      const p=path[last], r=axis[last][3];
      // Model the two secondary stubs and the two main cuts as broad
      // healed collars with a small inset core of exposed wood.
      const rim=(height:number,radius:number) =>
        ring(p.clone().addScaledVector(up,height*r),up,radius*r,last+height,true);
      if(fork) {
        rim(.45,.835);
        rim(.86,.49);
      } else {
        rim(.38,.90);
        rim(.70,.71);
        rim(.77,.59);
        rim(.69,.49);
      }
      const skin = new THREE.BufferGeometry().setFromPoints(verts);
      skin.setIndex(indices);
      skin.computeVertexNormals();
      trunks.push(skin);
      const cap=(points:THREE.Vector3[],base:boolean) => {
        const g=new THREE.BufferGeometry().setFromPoints(points);
        const fan:number[]=[];
        for(let j=1;j<sides-1;j++) fan.push(0,base ? j : j+1,base ? j+1 : j);
        g.setIndex(fan);
        g.computeVertexNormals();
        return g;
      };
      trunks.push(cap(verts.slice(0,sides),true));
      (fork ? trunks : standardWood).push(cap(verts.slice(-sides),false));
      // A healed lateral cut on each main head is visible from below.
      // A raised bark lip encloses a slightly recessed, paler face.
      if(!fork && r>.12) {
        const left=p.x<x;
        const dir=new THREE.Vector3(left ? -.62 : .37,left ? .04 : .21,1).normalize();
        const centre=p.clone().lerp(path[last-1],left ? .28 : .13);
        const outer=centre.clone().addScaledVector(dir,1.59*r);
        const lip=outer.clone().addScaledVector(dir,.13*r);
        trunk(centre.x,centre.y,centre.z,outer.x,outer.y,outer.z,.86*r,.61*r);
        trunk(outer.x,outer.y,outer.z,lip.x,lip.y,lip.z,.61*r,.44*r);
        const face=new THREE.CircleGeometry(.53*r,14);
        face.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),dir));
        const cut=outer.clone().addScaledVector(dir,.09*r);
        standardWood.push(face.translate(cut.x,cut.y,cut.z));
      }
    };
    limb([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],true);
    limb([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]);
    limb([[-.30,2.25,.06,.085],[-.48,2.48,-.10,.075],[-.62,2.68,-.18,.09]]);
    limb([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]);
    limb([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);
    // Sparse new shoots on the three live cuts, with no leafy crown.
    const buds = mulberry32(122205);
    for (const [u,y,v,r] of [[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]) {
      const p = point(u,y,v);
      for (let j=0; j<16; j++) {
        const a = j*2.4;
        place(leafS,p.x+r*.68*Math.cos(a),p.y+r*.68,p.z+r*.68*Math.sin(a),
          range(buds,.2,1.4),a,0,range(buds,.07,.14),green(buds,2));
      }
    }
    obstacles.push({ x, z, r:.3 });
    emitters.push({ x, z, kind:"cicada" });
  }
  // IMG_2286, 2540: only the canopy rises above the CALLE ELENA
  // wall. Provisional garden stem, 1.10 m behind its centreline.
  tree(-158.37, 62.56, 4.0, 2.2, true);
  tree(-139.0, 47.0, 5.0, 3.0, false);
  tree(-166.5, 79.7, 4.2, 2.4, true);
  const discardPalm=discardPlant();
  tallPalm(-188.4,75.6,9); // superseded by the low fan palm in IMG_3088
  discardPalm();
  // Set the palm near z=92 back from the stucco face along its outward normal.
  for (const [x, z, h] of [[-197.6, 59.5, 12], [-186.0, 31.0, 11.5], [-136.0, 30.0, 12.5], [-171.4, 92.24, 10.5], [-152.0, 90.0, 12]] as const) {
    const underPatio = northSides.clearOfPalms(x, z) ? discardPlant() : undefined;
    tallPalm(x, z, h);
    underPatio?.();
  }
  // IMG_2204/2206 show a spreading crown over the dining table. The
  // procedural palm emerged through the roof and the two cypresses cut
  // across the lawn. Preserve their random draws for adjacent gardens.
  const removeWestTrees = discardPlant();
  tallPalm(-190.0, 12.0, 10);
  cypress(-187.5, 22.0, 9);
  cypress(-187.0, 18.0, 8.5);
  removeWestTrees();
  // np-nw-terrace-tree, data/objects.json. The existing crown remains
  // fixed while the bole now meets its raised floor. Crown size estimated
  // against the upper storey. The trunk is outside the walking garden.
  tree(-193.2,20.6,5.7,3.6,false);
  for (const [x, z, h] of [[-133.5, 56.0, 8], [-178.0, 86.0, 9.5], [-160.5, 70.5, 8]] as const) cypress(x, z, h);
  // bird of paradise and yucca by the pool
  const agave = (x: number, z: number, s: number) => {
    const n = 34;
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const tilt = 0.15 + t * 1.15;
      const col = new THREE.Color(range(rng, 0.1, 0.14), range(rng, 0.2, 0.25), range(rng, 0.15, 0.19));
      place(bladeS, x, 0.04, z, -tilt, k * 2.399 + rng() * 0.2, 0, s * (1.05 - t * 0.45) * range(rng, 0.9, 1.1), col);
    }
    obstacles.push({ x, z, r: 0.35 * s + 0.2 });
  };
  // IMG_2204 / 2206. One folded paddle for the two Strelitzia crowns.
  // Keep the midrib continuous where the margins split. The second UV
  // band selects the existing waxy leaf veins and stiff attachment.
  const paddle = new THREE.BufferGeometry();
  {
    const pos: number[] = [], uv: number[] = [], index: number[] = [];
    const rows = [0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1];
    const widths = [.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];
    for (const side of [-1,1]) {
      let previous = -1;
      for (let i=0; i<rows.length; i++) {
        const t = rows[i];
        const split = side<0 ? i===4 || i===8 : i===6 || i===9;
        for (const seam of split ? [-1,1] : [0]) {
          const start = pos.length/3;
          for (const r of [0,.48,1]) {
            const edge = side*r;
            const x = edge*widths[i];
            const lift = t*(1-t);
            const y = t + lift*r*.18 + seam*r*r*.014;
            const z = .39*t*t*t + lift*(.23*r*r + .07*edge*Math.sin(19*t))
              + .014*seam*r*r + .007*(1-r)*t;
            pos.push(x,y,z);
            uv.push(2.5+.5*edge,t);
          }
          if (previous>=0 && seam!==1) {
            for (let j=0;j<2;j++) {
              const a=previous+j, b=start+j;
              if (side>0) index.push(a,a+1,b, b,a+1,b+1);
              else index.push(a,b,a+1, b,b+1,a+1);
            }
          }
          previous=start;
        }
      }
    }
    paddle.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
    paddle.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
    paddle.setIndex(index);
    paddle.computeVertexNormals();
    paddle.computeBoundingSphere();
    paddle.boundingSphere!.radius += .06*Math.hypot(1,.6,1);
  }
  const poolPaddles = new Scatter(paddle, M.leaves);
  const poolFeet: P2[] = [];
  const strelitzia = (x: number, z: number, scale = 1, pool = false) => {
    if (pool) poolFeet.push([x,z]);
    for (let k = 0; k < 12; k++) {
      const yaw = rng() * 6.3;
      const tilt = range(rng, 0.1, 0.6);
      if (pool) {
        // IMG_2204, o7/o8. Broad upright paddles emerge from a close
        // bundle of sheaths, with shorter leaves peeling out below.
        // Stalk lengths, folds and olive tints are provisional. Consume
        // the usual roll, length and colour draws in their original order.
        const roll = range(rng, -.3, .3);
        const length = range(rng, .5, .75) * scale;
        const tint = green(rng, 0);
        const age = k / 11;
        const lean = .29 * tilt + .42 * age;
        const stalk = (.73 - .45 * age + .19 * roll) * scale * (x === -178.87 ? 1 : .77);
        const reach = Math.sin(lean) * stalk;
        const tx = x + Math.sin(yaw) * reach;
        const ty = Math.cos(lean) * stalk;
        const tz = z + Math.cos(yaw) * reach;
        trunk(x, 0, z, tx, ty, tz, .012 * scale, .005 * scale);
        place(bladeS, x, .01, z, lean + .11, yaw, 0, stalk * .75,
          tint.clone().lerp(new THREE.Color(.18,.13,.045), age).multiplyScalar(.68));
        // Two spent stalks end in sheaths below the skirt.
        if (k===7 || k===10) continue;
        // Arch the older leaves below the crown. Keep the spears at
        // its centre more upright, with light between successive tiers.
        _e.set(lean + .65*age*age, yaw + 1.5*roll, roll, "YXZ");
        _s.set(.49 + .16*age, .69 - .33*age, .19 + .58*age).multiplyScalar(length);
        const olive = new THREE.Color(.37,.43,.23).lerp(new THREE.Color(.51,.45,.16), age);
        poolPaddles.add(_m.compose(_p.set(tx,ty,tz), _q.setFromEuler(_e), _s),
          tint.lerp(olive,.81).multiplyScalar(.87 + roll));
        continue;
      }
      trunk(x, 0, z, x + Math.sin(yaw) * Math.sin(tilt) * 0.5 * scale, Math.cos(tilt) * 0.5 * scale, z + Math.cos(yaw) * Math.sin(tilt) * 0.5 * scale, 0.012 * scale, 0.01 * scale);
      place(bladeS, x + Math.sin(yaw) * Math.sin(tilt) * 0.5 * scale, Math.cos(tilt) * 0.5 * scale, z + Math.cos(yaw) * Math.sin(tilt) * 0.5 * scale, -tilt - 0.2, yaw, range(rng, -0.3, 0.3), range(rng, 0.5, 0.75) * scale, green(rng, 0));
    }
    // Keep the existing flower anchors and draw order. Each flower now
    // grows on a tapered stalk terminating exactly at its instance origin.
    for (let k = 0; k < 4; k++) {
      const tx = x + range(rng, -0.25, 0.25);
      const ty = range(rng, 0.85, 1.1) * scale;
      const tz = z + range(rng, -0.25, 0.25);
      trunk(x, 0, z, tx, ty, tz, 0.009 * scale, 0.005 * scale);
      place(flowerS, tx, ty, tz, 0, rng() * 6, 1.4, 0.06, new THREE.Color(0.8, 0.28, 0.03));
    }
    obstacles.push({ x, z, r: 0.4 });
  };
  // One feathery tree at o9, no second palm beside it. Consume the
  // old palm's random draws so southern planting stays in place.
  const discardNorthPalm = discardPlant();
  tallPalm(-169.9, 11.6, 5.4);
  discardNorthPalm();
  // The Elena gateway patio (areas/NP1) stands where these two grew. No photo shows either: keep only their draws.
  const underPatio = discardPlant();
  tallPalm(-169.7, 28.4, 4.3);
  underPatio();
  strelitzia(-178.87, 26.5, 2.4, true);
  strelitzia(-178.15, 26.19, 2.1, true);
  const onApron = discardPlant();
  strelitzia(-172.2, 28.4);
  onApron();
  agave(-178.0, 28.1, 0.75);
  // This old procedural agave straddles the traced coping.
  const oldAgave = discardPlant();
  agave(-183.1, 12.5, 0.9);
  oldAgave();
  agave(-169.4, 12.2, 0.7);

  // pool garden: clipped hedges round the lawn and a lawn of tufts outside the deck (IMG_2204)
  // IMG_2245/2679. Recess the exposed Middle Pool end 6 cm at its
  // corners and 5 cm at the crown, leaving the bend at the far end fixed.
  const westBevel = (across: number, height: number) =>
    .75*Math.max(0,Math.abs(across)-.27) + .625*Math.max(0,height-1.28);
  const hedgeRow = (x0: number, z0: number, x1: number, z1: number, h: number, dep: number, trim = 0, inset = 0, westEnd = false) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ux = (x1 - x0) / len;
    const uz = (z1 - z0) / len;
    const g = new THREE.BoxGeometry(len - trim, h - 0.08, dep - 0.1, 1, westEnd ? 2 : 1, westEnd ? 3 : 1);
    if (westEnd) {
      // Put the extra segments at the two breaks in the bevel.
      const pos = g.getAttribute("position");
      for (let i=0; i<pos.count; i++) {
        const z = Math.abs(pos.getZ(i)), y = pos.getY(i);
        if (y === 0) pos.setY(i, .60);
        if (z < .3) pos.setZ(i, Math.sign(pos.getZ(i)) * .27);
        if (pos.getX(i) < 0)
          pos.setX(i, -len/2 + westBevel(pos.getZ(i), pos.getY(i)+(h-.08)/2));
      }
      g.computeVertexNormals();
    }
    if(inset>0){
      // Keep the far end and all collision pins at their original positions.
      const pos=g.getAttribute("position");
      for(let i=0;i<pos.count;i++) if(pos.getX(i)<0) pos.setX(i,pos.getX(i)+inset);
    }
    g.rotateY(-Math.atan2(uz, ux));
    g.translate((x0 + x1 - trim * ux) / 2, (h - 0.08) / 2, (z0 + z1 - trim * uz) / 2);
    cores.push(g);
    const n = Math.round(len * dep * 260 * D);
    for (let k = 0; k < n; k++) {
      const s = range(rng, 0, len - trim);
      const face = rng();
      let o = range(rng, -0.5, 0.5) * dep;
      let y = range(rng, 0.05, h);
      if (face < 0.4) y = h + range(rng, -0.04, 0.02);
      else o = (face < 0.7 ? -0.5 : 0.5) * dep + range(rng, -0.03, 0.03);
      // Anchor the existing side and crown scatter in this end's core.
      // Consume the original draws, including those below grade.
      let station = s;
      if (westEnd && s < .45) {
        station = .115 + s*(.45-.115)/.45;
        y = Math.min(y, h - .083);
        o = THREE.MathUtils.clamp(o, -.347, .347);
      }
      const clipped=s<inset ? checkpoint([hedgeS.mats,hedgeS.cols]) : undefined;
      place(hedgeS, x0 + ux * station - uz * o, y, z0 + uz * station + ux * o, range(rng, -1.5, 1.5), rng() * 6.3, range(rng, -1, 1), 0.07 * range(rng, 0.8, 1.2), green(rng, 1));
      clipped?.();
    }
    for (let s = 0.3; s < len - trim; s += 0.6) obstacles.push({ x: x0 + ux * s, z: z0 + uz * s, r: dep * 0.5 + 0.05 });
  };
  for(const [start,end,h] of [[-0.69,0.2,0.96],[0.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]) {
    // Replace the two runs beside the private steps. Consume the old
    // scatter sequence and retain its obstacle pins at the ramp.
    const replaced = start<=.2 ? discardPlant(true) : undefined;
    // End the replacement just before the last old spray. Its blades
    // reach beyond the 5.02 m rim and stay in their original positions.
    const inset=start===3.1 ? 4.75-start : 0;
    hedgeRow(...toWorld(RAMP,start,1.23),...toWorld(RAMP,end,1.23),h,0.59,0,inset);
    for(let a=start+0.28;a<end;a+=0.47){
      const [x,z]=toWorld(RAMP,a,1.11);
      const clipped=a<start+inset ? discardPlant(true) : undefined;
      leafBall(x,h-0.1,z,0.24,95,0,leafS,0.072,{col:()=>new THREE.Color(0.36,0.45,0.84),frac:0.24,sc:flowerS,size:0.043});
      clipped?.();
    }
    replaced?.();
  }
  // IMG_2286/2540. The near run above the drain rises from loose
  // blue flowers into a trimmed hedge. Roll off the near end and grow
  // the leaves directly on its faces. All pruning heights provisional.
  {
    const fringe=mulberry32(22862540);
    const core=new THREE.BoxGeometry(2,2,2,27,9,6).toNonIndexed();
    const pos=core.getAttribute("position");
    for(let i=0;i<pos.count;i++) {
      const u=pos.getX(i), v=pos.getY(i), w=pos.getZ(i);
      const tip=THREE.MathUtils.smoothstep(v,.35,1);
      const turn=1-THREE.MathUtils.smoothstep(u,-1,-.74);
      const s=1.63+1.49*u+turn*(.093*w*w+.06*tip);
      // Blend into the taller clipped run at 3.10 m. Spread the
      // lower shoots just behind the sloping white rim (IMG_2540).
      const join=THREE.MathUtils.smoothstep(s,2.02,3.10);
      const crest=1.29-.15*turn+.044*Math.sin(s*5+w)+.024*Math.cos(13*s-w)-.047*w*w;
      const h=THREE.MathUtils.lerp(crest,1.46,join);
      const y=v===-1 ? -.01 : .24+(h-.24)*(.5+.5*v);
      const rim=THREE.MathUtils.clamp(.235+.2*s,.425,.835);
      const skirt=1-THREE.MathUtils.smoothstep(y-rim,.03,.35);
      const trim=1.284+w*(.235-.042*tip-.046*turn)+.013*Math.sin(9*s+v);
      const face=THREE.MathUtils.lerp(trim,1.23+.245*w,join);
      const c=THREE.MathUtils.lerp(face,.984+.009*Math.sin(13*s),skirt*Math.max(0,-w));
      const [x,z]=toWorld(RAMP,s,c);
      pos.setXYZ(i,x,y,z);
    }
    core.computeVertexNormals();
    cores.push(core);
    // IMG_2286. Expose individual overlapping blades on the outer
    // face and round end. Uniform sampling over the box facets concentrated
    // the leaves underneath. Use their actual area and outward normal.
    const p=new THREE.Vector3(), q=new THREE.Vector3(), r=new THREE.Vector3();
    const normal=new THREE.Vector3(), blade=new THREE.Vector3(), edge=new THREE.Vector3();
    const root=new THREE.Vector3(), pose=new THREE.Matrix4();
    const side=new THREE.Vector3(), axis=new THREE.Vector3();
    const sprouts=mulberry32(25402286), flowers=mulberry32(22862541);
    const tri=new THREE.Triangle(p,q,r);
    for (let j=0;j<pos.count;j+=3) {
      p.fromBufferAttribute(pos,j);
      q.fromBufferAttribute(pos,j+1);
      r.fromBufferAttribute(pos,j+2);
      tri.getNormal(normal);
      const lane=-normal.x*RAMP.cx-normal.z*RAMP.cz;
      const end=-normal.x*RAMP.ax-normal.z*RAMP.az;
      const exposure=Math.max(.08,lane,end*1.52,normal.y*.55);
      const count=Math.floor(685*Math.sqrt(D)*tri.getArea()*exposure+fringe());
      for (let i=0;i<count;i++) {
        root.lerpVectors(p,q,fringe()).lerp(r,1-Math.sqrt(fringe()));
        const [s,c]=toLocal(RAMP,root.x,root.z);
        if (root.y<Math.min(.87,Math.max(.45,.26+.2*s))) continue;
        // Paired blades fan in the tangent plane. Vary the lift and
        // roll locally so the clipped outline breaks into soft tips.
        edge.set(0,1,0);
        if (Math.abs(normal.y)>.94) edge.set(1,0,0);
        edge.cross(normal).normalize().applyAxisAngle(normal,sprouts()*Math.PI);
        const light=THREE.MathUtils.smoothstep(root.y,.58,1.37);
        const join=THREE.MathUtils.smoothstep(s,2.16,3.1);
        // IMG_2540. Olive tips show through the low blue sprays well
        // before the change of clip. Keep cooler foliage at the root.
        const olive=THREE.MathUtils.smoothstep(s,.31,2.95)*(.36+.64*light);
        const tone=green(sprouts,sprouts()<.26+.55*olive ? 2 : 1)
          .multiplyScalar((range(sprouts,.86,1.51)+.28*light)*(1+.19*olive));
        tone.r*=1+.28*light+.21*olive;
        tone.b*=1-.14*light-.17*olive;
        for(const sign of [-1,1]){
          blade.copy(edge).multiplyScalar(sign).addScaledVector(normal,range(sprouts,.27,.83));
          blade.y+=range(sprouts,-.21,.16)+.25*light;
          blade.normalize();
          side.crossVectors(blade,normal).normalize()
            .applyAxisAngle(blade,range(sprouts,-.62,.62));
          pose.makeBasis(side,blade,axis.crossVectors(side,blade));
          // Include the full blade gust envelope at the rim.
          const reach=.89*(c-.921);
          pose.scale(axis.setScalar(Math.min(reach,range(sprouts,.049-.01*join,.09-.025*join)))).setPosition(root);
          hedgeS.add(pose,tone.clone().multiplyScalar(range(sprouts,.79,1.18)));
        }
        if(root.y>1.01 && c<1.26 && flowers()<.031){
          const blue=new THREE.Color(.35,.48,.91).multiplyScalar(range(flowers,.81,1.13));
          for(let k=0;k<4;k++) place(flowerS,root.x,root.y,root.z,flowers()*6,k*2.4,
            flowers()*6,range(flowers,.024,.043),blue);
        }
      }
    }
    // IMG_2286 and IMG_2540. A narrower yellow-green clip above the
    // landing gives way to longer, rounder shoots. Heights, colour
    // and the change of species are provisional. Stop at the lime rim.
    const landing=new THREE.BoxGeometry(2,2,2,20,9,5).toNonIndexed();
    const front=landing.getAttribute("position");
    for(let i=0;i<front.count;i++){
      const u=front.getX(i), v=front.getY(i), w=front.getZ(i);
      const s=4.033+.941*u;
      const blend=THREE.MathUtils.smoothstep(s,3.10,3.44);
      const round=THREE.MathUtils.smoothstep(s,3.77,4.38);
      const arch=round*Math.sin(Math.PI*THREE.MathUtils.clamp((s-3.77)/1.31,0,1));
      const edge=w*w*THREE.MathUtils.smoothstep(v,.48,1);
      const h=1.46+blend*(.029+.019*Math.sin(s*9+w)-.043*edge)
        +arch*(.21-.109*edge+.016*Math.cos(21*s));
      const y=.588+(h-.588)*(.5+.5*v);
      const taper=THREE.MathUtils.smoothstep(y,.845,1.22);
      const width=.245+blend*(.009*Math.sin(s*11+v)-.046*edge)
        +arch*(.02-.08*v*v);
      const c=1.23+width*w+blend*(.042-.018*round)*(1-taper);
      const [x,z]=toWorld(RAMP,s,c);
      front.setXYZ(i,x,y,z);
    }
    landing.computeVertexNormals();
    cores.push(landing);
    const clip=mulberry32(22862544), tips=mulberry32(22862555);
    for(let j=0;j<front.count;j+=3){
      tri.setFromAttributeAndIndices(front,j,j+1,j+2);
      tri.getNormal(normal);
      const lane=-normal.x*RAMP.cx-normal.z*RAMP.cz;
      const exposure=Math.max(0,lane,normal.y*.36);
      const n=Math.floor(1990*Math.sqrt(D)*tri.getArea()*exposure+clip());
      for(let i=0;i<n;i++){
        root.lerpVectors(p,q,clip()).lerp(r,1-Math.sqrt(clip()));
        const [s,c]=toLocal(RAMP,root.x,root.z);
        if(root.y<.865) continue;
        const round=THREE.MathUtils.smoothstep(s,3.82,4.49);
        const length=range(clip,.042,.067)+round*range(clip,.009,.032);
        const size=Math.min(length,.88*(5.02-s),.88*(c-.922));
        if(size<.029) continue;
        edge.set(0,1,0);
        if(Math.abs(normal.y)>.94) edge.set(1,0,0);
        edge.cross(normal).normalize().applyAxisAngle(normal,clip()*6.28);
        blade.copy(edge).addScaledVector(normal,range(clip,.36,1.12));
        blade.y+=range(clip,-.17,.56);
        blade.normalize();
        side.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(clip,-.58,.58));
        pose.makeBasis(side,blade,axis.crossVectors(side,blade));
        pose.scale(axis.setScalar(size)).setPosition(root);
        // IMG_2286. Darker low growth and irregularly spaced pale
        // shoots bridge the clip into the shade under the climber.
        const light=THREE.MathUtils.smoothstep(root.y,.86,1.45);
        const shade=THREE.MathUtils.smoothstep(s+.055*Math.sin(18*root.y),4.13,4.97);
        const tint=green(clip,clip()<.81-.19*round ? 2 : 0);
        tint.r*=1.31+.19*light-.09*round;
        tint.b*=.78-.09*light+.12*round;
        tint.multiplyScalar((range(clip,.94,1.82)+light*.42)*(.80+.20*light)*(1-.35*shade));
        hedgeS.add(pose,tint);
        if (lane>.55 && tips()<round*(.13+.32*shade)*light) {
          // A second short blade shares the rooted node. The same
          // length bound keeps both blades inside the rim in a gust.
          blade.applyAxisAngle(normal,range(tips,1.45,3.17));
          side.crossVectors(blade,normal).normalize();
          pose.makeBasis(side,blade,axis.crossVectors(side,blade));
          pose.scale(axis.setScalar(size*range(tips,.72,.98))).setPosition(root);
          hedgeS.add(pose,tint.multiplyScalar(range(tips,1.15,1.45)));
        }
      }
    }
  }

  // Follow the curved NP1 planter towards the stair. Shift every root,
  // lower spray and leaf core together. Estimated offsets from the mapped rim.
  const planterSetback = (d:number) => .091 + .51 * THREE.MathUtils.smoothstep(d,2.02,4.04);
  // IMG_3170, from the lawn. The clipped west hedge sits in the curved
  // white planter. Opposite it, a single shrub grows under the vine.
  // Consume the old east row so other gardens retain their random stream.
  const gateTrim = mulberry32(31702363);
  // One folded blade batch serves the two close views of the hedges.
  const distantLeaf: number[]=[];
  const cupped=new Scatter(new THREE.BufferGeometry(),M.leaves);
  const outerGrowth=new Scatter(cupped.geo,M.leaves);
  // IMG_3170 and 3169. The sheltered patio hedge is cooler than the
  // olive gate hedge. Old leaves fade together along each branch.
  // Use the existing brightness draw for individual leaf variation.
  const hedgeTone=(p:THREE.Vector3,young:boolean,variation:number,patio:boolean,reach?:number)=>{
    const shoot=Math.sin(17*p.x+11*p.y-6*p.z)*Math.cos(9*p.z+13*p.y);
    const age=THREE.MathUtils.smoothstep(.54*variation-.46*shoot,.31,.91);
    const tone=patio ? new THREE.Color(.083,.117,.068) : new THREE.Color(.068,.093,.045);
    if(young) {
      tone.lerp(patio ? new THREE.Color(.222,.272,.108) : new THREE.Color(.184,.213,.076),.49+.34*variation+.15*shoot);
    } else {
      tone.lerp(patio ? new THREE.Color(.135,.147,.071) : new THREE.Color(.099,.102,.048),age);
      if(variation<.17) tone.multiplyScalar(.66);
    }
    // IMG_3170. A few tips stand clear of the darker, cooler folds in
    // the gate hedge. Estimate sky exposure from how far each blade
    // extends beyond its bud, in metres. Keep separate twig tints.
    if(reach!==undefined){
      const exposed=THREE.MathUtils.smoothstep(reach,.012,.059);
      const light=(young ? .79 : .51)+(young ? .38 : .71)*exposed;
      tone.r*=light*(.88+.12*exposed);
      tone.g*=light;
      tone.b*=light*(1.17-.17*exposed);
    }
    return tone.multiplyScalar(.61+.74*variation+.15*shoot);
  };
  // IMG_3169/3170. The dark windows between sprays follow the wood,
  // with short laterals rising through them towards the clipped face.
  const hollow=(p:THREE.Vector3)=>THREE.MathUtils.smoothstep(
    Math.sin(13*p.x-8*p.z+9*p.y)*Math.cos(12*p.y+7*p.z)
      +.41*Math.cos(24*p.z-15*p.x-17*p.y)+.24*Math.sin(38*p.y+27*p.x),.24,1.06);
  // IMG_3170. Fine laterals emerge at unequal intervals along older
  // wood. A separate stream keeps the existing tip positions stable.
  const twigRng=mulberry32(317016);
  const droop=mulberry32(316716), inner=mulberry32(317018);
  const apron=new Scatter(cupped.geo,M.leaves);
  const hedgeFork=(root:THREE.Vector3,normal:THREE.Vector3,patio:boolean,growth:Rng,scale=1)=>{
    const wood=(a:THREE.Vector3,b:THREE.Vector3,r:number,t:number)=>{
      trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,t,eastWood);
      // U 2..3 distinguishes these fine twigs from the older stems.
      const uv=eastWood[eastWood.length-1].getAttribute("uv");
      for(let i=0;i<uv.count;i++) uv.setX(i,uv.getX(i)+2);
    };
    const direction=new THREE.Vector3(0,1,0).projectOnPlane(normal).normalize()
      .applyAxisAngle(normal,range(growth,-1.42,1.42));
    const elbow=root.clone().addScaledVector(direction,scale*range(growth,.023,.057))
      .addScaledVector(normal,scale*range(growth,.026,.043));
    const girth=scale*range(twigRng,.48,1.06);
    const knuckle=root.clone().lerp(elbow,range(twigRng,.29,.73))
      .addScaledVector(normal,scale*range(twigRng,-.007,.012));
    wood(root,knuckle,.0048*girth,.0037*girth);
    wood(knuckle,elbow,.0037*girth,.0029*girth);
    const sign=growth()<.5 ? -1 : 1;
    for(const side of [sign,-sign]){
      const stem=direction.clone().applyAxisAngle(normal,side*range(growth,.25,1.2));
      const node=elbow.clone().addScaledVector(stem,scale*range(growth,.022,.052))
        .addScaledVector(normal,scale*range(growth,.001,.014));
      const joint=side===sign ? elbow : knuckle.clone().lerp(elbow,range(twigRng,0,1));
      wood(joint,node,.00275*girth,.0011*girth);
      const blade=stem.applyAxisAngle(normal,side*range(growth,-.68,.92))
        .addScaledVector(normal,range(growth,.18,.66)).normalize();
      const axis=new THREE.Vector3().crossVectors(blade,normal).normalize()
        .applyAxisAngle(blade,range(growth,-.61,.61));
      const length=scale*range(growth,.032,.064);
      _m.makeBasis(axis,blade,axis.clone().cross(blade))
        .scale(_s.set(length*range(growth,.78,1.19),length,length)).setPosition(node);
      outerGrowth.add(_m,hedgeTone(node,growth()<.31,growth(),patio));
      if(twigRng()<.74) {
        const bud=joint.clone().lerp(node,range(twigRng,.14,.74));
        const tilt=blade.clone().applyAxisAngle(normal,side*range(twigRng,.92,2.46));
        const petiole=bud.clone().addScaledVector(tilt,scale*range(twigRng,.004,.016));
        wood(bud,petiole,.00155*girth,.00084*girth);
        axis.crossVectors(tilt,normal).normalize().applyAxisAngle(tilt,range(twigRng,-1.,1.));
        const size=scale*range(twigRng,.026,.056);
        _m.makeBasis(axis,tilt,axis.clone().cross(tilt))
          .scale(_s.set(size*range(twigRng,.79,1.35),size,size)).setPosition(petiole);
        outerGrowth.add(_m,hedgeTone(petiole,twigRng()<.23,twigRng(),patio).multiplyScalar(.83));
      }
    }
  };
  {
    // IMG_3170. One shoulder rolls up and the other droops away from
    // the midrib. Split the normal at the ridge so the two faces catch
    // light separately. Round out the sides before the pointed tip. The gate
    // blades use U 2..3, with the vein at 2.5 throughout the fold.
    const bladeGeo=cupped.geo;
    const base=[0,0,0], rib=[-.008,.361,.061], bend=[.009,.696,.013], tip=[.023,1,-.174];
    const left=[base,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],
      [-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],
      [-.118,.819,-.111],[-.048,.901,-.132],tip];
    const right=[base,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],
      [.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],
      [.147,.785,-.042],[.075,.881,-.098],tip];
    const coords:number[]=[], tex:number[]=[], faces:number[]=[];
    for(const side of [left,right]){
      const start=coords.length/3;
      for(const vertex of [...side,rib,bend]){
        const vein=vertex===base || vertex===rib || vertex===bend || vertex===tip;
        coords.push(...vertex);
        tex.push(vein ? 2.5 : side===left ? 2 : 3,vertex[1]);
      }
      const ridge=start+side.length;
      // Same two midrib vertices and tip. Skip the subpixel scallops.
      for(const [a,b,c] of [[ridge,start,start+3],[ridge,start+3,start+7],
          [ridge,start+7,ridge+1],[ridge+1,start+7,start+10]]) {
        if(side===left) distantLeaf.push(a,c,b);
        else distantLeaf.push(a,b,c);
      }
      const triangle=(a:number,b:number,c:number)=>{
        if(side===left) faces.push(a,c,b);
        else faces.push(a,b,c);
      };
      for(let k=start;k<ridge-1;k++){
        const lower=side[k-start][1]<.5;
        triangle(lower ? ridge : ridge+1,k,k+1);
        if(lower && side[k-start+1][1]>=.5) triangle(ridge,k+1,ridge+1);
      }
    }
    bladeGeo.setAttribute("position",new THREE.Float32BufferAttribute(coords,3));
    bladeGeo.setAttribute("uv",new THREE.Float32BufferAttribute(tex,2));
    bladeGeo.setIndex(faces);
    bladeGeo.computeVertexNormals();
    const discard=discardPlant();
    hedgeRow(...toWorld(GATE,-.3,-1.6),...toWorld(GATE,-3.7,-1.6),.74,.68);
    discard();
    const [x,z]=toWorld(GATE,-.44,-1.79);
    obstacles.push({x,z,r:.31});
    const first=hedgeS.mats.length;
    hedgeRow(...toWorld(GATE,-.3,1.6),...toWorld(GATE,-3.7,1.6),1.1,.68);
    cores.pop()?.dispose();
    const body=new THREE.BoxGeometry(2,2,2,32,7,8).toNonIndexed();
    const pos=body.getAttribute("position");
    for (let j=0;j<pos.count;j++) {
      const u=pos.getX(j), v=pos.getY(j), w=pos.getZ(j);
      const t=.5+.5*v;
      const roll=THREE.MathUtils.smoothstep(u,.76,1);
      const width=.292+.08*THREE.MathUtils.smoothstep(t,.03,.21)
        +.021*Math.sin(31*u+7*w-6*v)*Math.cos(15*v+9*w);
      const radius=width*(1-.19*t**7);
      const d=(.375-.156*THREE.MathUtils.smoothstep(t,.07,.27))*(1-u)/2+1.8*(1+u)
        +roll*radius*Math.sqrt(Math.max(0,1-w*w));
      const top=1.84-.047*d-.074*w*w+.042*Math.sin(5*d+w)-.038*roll;
      const low=.572+.043*Math.cos(6*d+2*w)+.066*roll+.02*Math.sin(17*d+3*w);
      const y=THREE.MathUtils.lerp(low,top,t);
      const [x,z]=toWorld(GATE,-d,1.775+planterSetback(d)-w*radius+.008*Math.sin(11*d+v));
      pos.setXYZ(j,x,y,z);
    }
    body.computeVertexNormals();
    cores.push(body);
    const tri=new THREE.Triangle(), normal=new THREE.Vector3(), start=new THREE.Vector3();
    const blade=new THREE.Vector3(), edge=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
    const forks=mulberry32(3170024);
    let slot=first;
    for (let i=0;i<pos.count;i+=3) {
      tri.a.fromBufferAttribute(pos,i);
      tri.b.fromBufferAttribute(pos,i+1);
      tri.c.fromBufferAttribute(pos,i+2);
      tri.getNormal(normal);
      if (normal.y<-.6) continue;
      const inward=-(normal.x*GATE.cx+normal.z*GATE.cz);
      const nose=-(normal.x*GATE.ax+normal.z*GATE.az);
      const weight=Math.max(.28,inward,nose,normal.y*.73);
      const n=Math.floor(1080*Math.sqrt(D)*weight*tri.getArea()+gateTrim());
      for (let j=0;j<n;j++) {
        start.lerpVectors(tri.a,tri.b,gateTrim()).lerp(tri.c,1-Math.sqrt(gateTrim()));
        if (start.y<.542) continue;
        const [s,west]=toLocal(GATE,start.x,start.z);
        const c=west-planterSetback(-s);
        if (s>-.32) continue;
        // New leaves on one spray share a lean. Older blades turn
        // down while the light green tips curl up above the clip.
        const patch=Math.sin(12*s+7*c-9*start.y)*Math.cos(14*start.y+7*s)
          +.46*Math.sin(25*s+18*c+13*start.y);
        const young=gateTrim()<.145+.095*patch;
        edge.copy(Math.abs(normal.y)>.95 ? new THREE.Vector3(1,0,0) : up)
          .cross(normal).normalize().applyAxisAngle(normal,patch*2.1+range(gateTrim,-1.46,1.46));
        blade.copy(edge).addScaledVector(normal,range(gateTrim,.45,1.35));
        blade.y+=young ? .68 : range(gateTrim,-.89,.07);
        blade.normalize();
        edge.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(gateTrim,-.58,.58));
        // The gate-side recess is protected by the existing wall guard.
        // Keep the path-facing tips inside the original planting strip.
        const free=Math.min(.14,c-1.26,2.32-c);
        const gap=hollow(start);
        const size=Math.min((young ? range(gateTrim,.023,.061) : range(gateTrim,.038,.1))*(1-.48*gap),
          Math.max(0,free)/1.10,(start.y-.508)/1.10);
        const m=new THREE.Matrix4().makeBasis(edge,blade,edge.clone().cross(blade))
          .scale(new THREE.Vector3(size*range(gateTrim,.71,1.32),size,size*range(gateTrim,.59,1.36))).setPosition(start);
        // Clusters of lighter new tips break up older, shaded greens.
        const col=hedgeTone(start,young,gateTrim(),false,size*blade.dot(normal));
        const recess=THREE.MathUtils.smoothstep(c,1.66,2.04)*(1-Math.max(0,normal.y));
        col.multiplyScalar((.86+.27*patch+.19*(start.y-1))*(1-.33*recess)*(1-.42*gap));
        // Behind the clip, short leaves grow across the surface rather
        // than pointing out of it. Pin each whorl to an existing bud.
        if(inward>.52 && start.y>.65 && start.y<1.58 && inner()<.48+.38*gap) {
          const ray=blade.clone().projectOnPlane(normal).normalize();
          const limit=Math.min(.068,free*.85);
          for(let j=0;j<2;j++){
            ray.applyAxisAngle(normal,range(inner,1.76,3.52));
            const shoot=ray.clone().addScaledVector(normal,range(inner,.14,.42)).normalize();
            const cross=shoot.clone().cross(normal).normalize().applyAxisAngle(shoot,range(inner,-.66,.66));
            const size=limit*range(inner,.54,1);
            _m.makeBasis(cross,shoot,cross.clone().cross(shoot))
              .scale(_s.set(size*range(inner,.56,.97),size,size*.65)).setPosition(start);
            apron.add(_m,hedgeTone(start,false,inner(),false).multiplyScalar(range(inner,.31,.73)));
          }
        }
        if (slot<hedgeS.mats.length) {
          // Keep the original interior leaf slots and the instance seeds
          // that follow them. Only folded blades project beyond the clip.
          outerGrowth.add(m,col);
          hedgeS.mats[slot]=m.scale(_s.set(.54,.46,.54)).setPosition(
            start.clone().addScaledVector(normal,-.013));
          hedgeS.cols[slot++]=col.multiplyScalar(.36);
        } else cupped.add(m,col);
        if((inward>.66 || nose>.66) && start.y>.71 && start.y<1.48 && s<-.54
          && c>1.34 && c<2.15 && forks()<.027+.16*gap) {
          // Both internodes and the cupped blade together span < 20 cm.
          hedgeFork(start,normal,false,forks,Math.min(1,(c-1.26)/.2,(2.32-c)/.2));
        }
      }
    }
  }
  // Keep the old random draws and collision pins. NP1 now draws the rounded
  // leaf canopy on this run, including its exposed end beside the west stair.
  const undoDeckClip = discardPlant(true);
  hedgeRow(DECK.x0 + 0.6, DECK.z1 - 0.55, DECK.x1 - 2.2, DECK.z1 - 0.55, 0.85, 0.7, DECK.x1 - 2.2 - patioWest);
  undoDeckClip();
  const oldWestRow = discardPlant();
  hedgeRow(DECK.x0 + 0.5, DECK.z0 + 0.8, DECK.x0 + 0.5, DECK.z1 - 2.6, 0.95, 0.7);
  oldWestRow();
  // Consume the old straight hedge sequence, removing its pins as well.
  // The replacement follows the private plinth beyond the walk boundary.
  const oldNorthRow = discardPlant();
  hedgeRow(DECK.x0 + 1.2, DECK.z0 + 0.5, DECK.x1 - 3.0, DECK.z0 + 0.5, 0.8, 0.6);
  oldNorthRow();
  // IMG_2206 x800–1050 and IMG_2204 x405–825. The west bank is
  // clipped in separate bushes. Shape both the casting mass and leaf
  // envelope together, leaving the measured breaks beside the steps.
  // Estimated lobes are broadest on the oleander side of the flight.
  const westBank = (edge:number, start:number, end:number) => {
    const {point,rise,dx,dz}=westEdges[edge];
    const {inset,depth=.7,height=.9}=westPlanting;
    const width=end-start;
    const phase=2.31*edge;
    const crown=(s:number) => {
      const u=s+phase;
      return height + .047*Math.sin(4.1*u) + .039*Math.sin(7.6*u+phase)
        + .024*Math.sin(15.1*u) + (edge>=4 ? .047 : 0);
    };
    // Local z is positive towards the pool. Roll the top over the face
    // and pull the roots back behind the coping, with isolated sprays
    // reaching over the lip. Preserve the patio-side planting limit.
    const front=(s:number,t:number) => depth*.41
      + Math.sin(Math.PI*t)*(.072+.044*Math.sin(5.1*s+phase)+.021*Math.cos(12*s+3*t))
      - .072*t**6;
    const core=new THREE.BoxGeometry(width,1,1,Math.ceil(width/.14),5,4);
    const pos=core.getAttribute("position");
    for(let i=0;i<pos.count;i++){
      const s=pos.getX(i)+width/2+start, t=pos.getY(i)+.5, side=pos.getZ(i)*2;
      const reach=side>0 ? front(s,t) : depth*.41-.039*t**5;
      pos.setY(i,t*(crown(s)-.044-.072*side**4));
      pos.setZ(i,side*reach);
    }
    core.computeVertexNormals();
    core.rotateY(-Math.atan2(dz,dx));
    const [x,z]=point((start+end)/2,inset);
    cores.push(core.translate(x,rise,z));
    // Keep the previous leaf count and wind IDs. Vary the tint by bush
    // rather than tinting every blade independently. Lower shoots stay
    // dark in the core, while the top growth catches the open sky.
    const leaves=mulberry32(2206000+edge);
    for(let k=0;k<width*650*D;k++) {
      const s=range(leaves,start,end), side=leaves();
      const top=side<.32, t=top ? 1 : range(leaves,.14,.98);
      const d=top ? range(leaves,-1,1) : side<.86 ? 1 : -1;
      const u=d*(d>0 ? front(s,t) : depth*.41-.039*t**5);
      const [x,z]=point(s,inset-u-range(leaves,-.012,.049));
      const h=t*(crown(s)-.072*d**4)+range(leaves,-.032,.021);
      const flush=.5+.30*Math.sin(3.8*s+phase)+.20*Math.sin(10.9*s+phase);
      const tone=green(leaves,leaves()<.13+.52*flush ? 2 : 1);
      tone.r*=1.23+.32*flush;
      tone.g*=.68+.21*flush;
      tone.multiplyScalar((.54+.68*t)*(.68+.69*flush));
      place(hedgeS,x,rise+h,z,leaves()*6,k*2.4,leaves()*6,range(leaves,.064,.110),tone);
    }
  };
  for (const [hedge,edges] of [[patioHedge,northEdges],[westPlanting,westEdges]] as const) {
    const west = edges===westEdges;
    const shoots = mulberry32(west ? 22062204 : 22052204);
    const {inset,depth=.7,height=.9} = hedge;
    for (const edge of hedge.edges) {
      const {solid,len,dx,dz,rise,point} = edges[edge];
      for (const [a,b] of solid) {
        // Stop short of the cheeks, allow for the leaf span and overlap
        // adjacent runs around bends without overhanging the terrace ends.
        const start = a+(west && edge===4 ? .48 : a>0 ? .12 : edge===0 ? .15 : -.08);
        const end = b-(west ? edge===2 ? .48 : edge===8 ? .84 : -.08
          : b<len || edge===1 ? .12 : edge===6 ? .15 : -.08);
        if(west) { westBank(edge,start,end); continue; }
        const [x,z] = point((start+end)/2,inset);
        const core = new THREE.BoxGeometry(end-start,height-.075,depth-.12);
        core.rotateY(-Math.atan2(dz,dx));
        cores.push(core.translate(x,rise+(height-.075)/2,z));
        for(let k=0;k<(end-start)*650*D;k++) {
          const s = range(shoots,start,end), side = shoots();
          const top = height+.025*Math.sin(s*6)+.013*Math.sin(s*11);
          const y = side<.38 ? top+range(shoots,-.036,.02) : range(shoots,.09,top);
          const offset = side<.38 ? range(shoots,-.5,.5) : side<.82 ? -.46 : .46;
          const [u,v] = point(s,inset+depth*offset+range(shoots,-.025,.025));
          const tint = green(shoots,shoots()<.22 ? 2 : 1).multiplyScalar(.64+.52*y);
          place(hedgeS,u,rise+y,v,shoots()*6,k*2.4,shoots()*6,range(shoots,.052,.092),tint);
        }
      }
    }
  }
  // IMG_3170 / 2974. A leaning yucca within the flower border frames
  // the gate. Estimated trunk path in GATE metres, forks and leaf spans.
  // Keep the low bole outside the walk. Only the high forks reach over it.
  {
    const point = (a:number,c:number,y:number) => {
      const [x,z] = toWorld(GATE,a,c);
      return new THREE.Vector3(x,y,z);
    };
    const bole = (axis:THREE.Vector3[],radii:number[],facets:number) => {
      const path = new THREE.CatmullRomCurve3(axis);
      // Four or more samples across each of the twelve principal
      // splits. Carve into the existing radius, retaining the fork axes.
      const sides=Math.max(48,3*facets);
      const rings=[{p:axis[0],radius:radii[0]}];
      for(let k=1;k<axis.length;k++){
        const count=Math.max(1,Math.ceil(axis[k].distanceTo(axis[k-1])/.076));
        for(let i=1;i<=count;i++) rings.push({
          p:path.getPoint((k-1+i/count)/(axis.length-1)),
          radius:THREE.MathUtils.lerp(radii[k-1],radii[k],i/count)
        });
      }
      const steps=rings.length-1;
      const positions:number[] = [], indices:number[] = [], uv:number[] = [];
      // IMG_3170. Carry the radial section up the leaning axis, so
      // longitudinal cracks meet around the back without a UV seam.
      // Reserve U below -1.5 for this tree in the shared bark material.
      const grainRadius = (radii[0]+radii[radii.length-1])*.5;
      for (let j=0;j<=steps;j++) {
        const {p,radius}=rings[j];
        // Where a short cut stem meets the cap, keep ring edges apart.
        const jitter=j===0 || j===steps ? 0 :
          Math.max(0,Math.min(.008,.22*(p.y-rings[j-1].p.y),.22*(rings[j+1].p.y-p.y)));
        for (let i=0;i<sides;i++) {
          const a=i*2*Math.PI/sides;
          const y=p.y+jitter*Math.sin(3*a+j*.5);
          const ridges=.047*Math.sin(5*a+y*1.1)+.034*Math.cos(9*a-y*1.2);
          const collar=Math.max(0,Math.sin(16*y+2*a))**3;
          // Keep the angular distortion in sync with the bark material.
          // Short broken collars catch light along the older leaf scars.
          const channel=12*a+1.24*Math.sin(4*a+y*1.61)+.63*Math.cos(7*a-y*2.4);
          const groove=THREE.MathUtils.smoothstep(Math.cos(channel),-.22,.95);
          const scar=Math.sin(6*a+31*y+1.25*Math.sin(9*a-y*4.3));
          const cut=Math.min(.011,.082*radius)*groove*(.8+.2*Math.sin(5*a+3*y));
          const r=radius*(1+ridges+.064*collar-.018)-cut-.0035*Math.max(0,scar)**4;
          uv.push(-2+grainRadius*Math.cos(a),grainRadius*Math.sin(a));
          positions.push(p.x+r*Math.cos(a),y,p.z+r*Math.sin(a));
          if (j===steps) continue;
          const b=j*sides+i, c=j*sides+(i+1)%sides;
          indices.push(b,b+sides,c,c,b+sides,c+sides);
        }
      }
      // Close the cut ends, including the collars buried in the fork.
      const last=steps*sides, foot=last+sides;
      positions.push(...axis[0].toArray(),...axis[axis.length-1].toArray());
      for(let i=0;i<sides;i++){
        const next=(i+1)%sides;
        indices.push(foot,i,next,foot+1,last+next,last+i);
      }
      const bark=new THREE.BufferGeometry();
      bark.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
      uv.push(-2,0,-2,0);
      bark.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
      bark.setIndex(indices);
      bark.computeVertexNormals();
      trunks.push(bark);
    };
    const fork=point(-6.022,1.554,2.236), split=point(-5.93,1.078,2.84);
    const low=point(-5.75,.55,3.5), high=point(-5.88,.046,4.39);
    const side=point(-5.49,1.26,3.946);
    bole([point(-7.567,1.724,-.051),point(-7.28,1.66,.60),point(-6.78,1.619,1.25),
      point(-6.36,1.58,1.75),fork,split,low],[.202,.177,.161,.146,.142,.123,.109],20);
    bole([split,point(-5.993,.71,3.491),high],[.086,.072,.054],12);
    bole([fork,point(-5.711,1.624,2.903),point(-5.638,1.463,3.268),side],[.107,.092,.074,.056],12);
    // IMG_3169, IMG_2207. A clump of canes shares the original root
    // collar. Retain the IMG_3170 lean over the path. The second fork
    // fans over the lawn, with a low resprout on a cut stem. Crown
    // depths and the back of the clump are estimated from the roof.
    const lowerFork=point(-7.55,1.96,1.67), west=point(-7.37,2.73,3.28);
    const back=point(-7.95,2.06,4.07), outer=point(-7.97,1.13,3.37);
    const sprout=point(-7.82,1.97,1.56), lateral=point(-7.88,2.49,2.997);
    bole([point(-7.57,1.84,-.046),point(-7.52,1.89,.71),lowerFork,
      point(-7.53,2.35,2.49),west],[.156,.126,.109,.093,.074],16);
    bole([lowerFork,point(-7.72,2.02,2.72),back],[.088,.074,.053],12);
    bole([point(-7.64,1.72,-.03),point(-7.79,1.61,1.03),
      point(-7.86,1.53,2.13),outer],[.131,.102,.081,.067],14);
    // The front stump has a flared foot and a small rosette by the
    // cut. Two pollarded ends show between the canes in IMG_3169.
    bole([point(-7.59,1.75,.17),point(-7.77,1.84,.73),sprout,
      point(-7.84,1.994,1.60)],[.18,.127,.096,.093],12);
    bole([point(-7.56,1.83,.36),point(-7.46,1.74,.92),point(-7.42,1.77,1.49)],
      [.132,.102,.087],10);
    bole([point(-7.13,1.65,.791),point(-6.995,1.74,1.018),point(-6.956,1.799,1.294)],
      [.125,.097,.082],10);
    bole([lowerFork,point(-7.749,2.224,2.215),lateral],[.097,.085,.057],12);

    // Sweep a pleated section around a bending midrib. Use a single
    // instance batch for both the fresh spears and their dry skirts.
    // A smaller radial scale straightens the upright young leaves.
    const pos:number[]=[], uv:number[]=[], indices:number[]=[];
    const widths=[.016,.031,.038,.030,.014,.0005];
    const sections=widths.length-1;
    const secondRib=(sections+1)*3;
    for(let i=0;i<=sections;i++){
      const t=i/sections, angle=t*1.06, w=widths[i];
      const rise=Math.sin(angle)/1.06, out=(1-Math.cos(angle))/1.06;
      // IMG_3169. The deep basal fold opens into a twisting blade.
      // Keep the tip narrow and the middle sample on the existing
      // swept axis used by the paving clearance check below.
      const twist=.56*Math.sin(5.65*t-.84)-.11*Math.sin(11.8*t);
      for(const edge of [-1,0,1]) {
        const fold=w*((.84-.61*t)*Math.abs(edge)+edge*twist);
        const span=w*(1-.22*Math.max(0,edge*twist)+.085*edge*Math.sin(9.5*t));
        pos.push(edge*span,rise+fold*Math.sin(angle),out-fold*Math.cos(angle));
        uv.push(2.5+edge*.5,t);
      }
      if(i===sections) continue;
      const l=i*3, r=l+2, m=secondRib+i;
      indices.push(l,l+1,l+4,l,l+4,l+3, m,r,r+3,m,r+3,m+1);
    }
    // Copy the midrib after the original rows. Each half keeps its own
    // normals without changing the guard samples or adding triangles.
    for(let i=0;i<=sections;i++){
      const j=i*9+3;
      pos.push(pos[j],pos[j+1],pos[j+2]);
      uv.push(2.5,i/sections);
    }
    const strip=new THREE.BufferGeometry();
    strip.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
    strip.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
    strip.setIndex(indices);
    strip.computeVertexNormals();
    const blades=new Scatter(strip,M.fronds);
    const flush=mulberry32(31702974);
    const maturity=mulberry32(31690317);
    // IMG_3169. Keeping the same spiral as Balanced closes gaps over
    // the fork for 82 extra blades. These two streams are tree-local.
    // Only Performance omits GTAO. The shader checks the gate UV tag.
    const crownDensity=Math.max(.8,D);
    const crown=(p:THREE.Vector3,stem:THREE.Vector3,n:number,reach:number) => {
      const phase=flush()*6.28;
      n=Math.ceil(n*(1.22+.26*crownDensity));
      for(let i=0;i<n;i++){
        const age=i/(n-1), skirt=THREE.MathUtils.smoothstep(age,.45,.83);
        const yaw=phase+i*2.39996+range(flush,-.095,.095);
        // Stiff central spears, a spreading fan then a closely hanging
        // skirt. Follow the stem down so lower blades stay attached.
        const pitch=range(flush,-.19,.19)+.079+1.96*age+.63*skirt;
        const curl=.18+.82*THREE.MathUtils.smoothstep(age,.06,.54)-.43*skirt;
        const width=Math.min(1,reach*1.18)*range(flush,.74,1.16);
        // IMG_3169. Drooping angle and colour do not change together.
        // Vary when each blade darkens without moving the guarded tips.
        const fade=THREE.MathUtils.smoothstep(age+range(maturity,-.119,.119),.30,.96);
        const aged=age>.94 && flush()<.17;
        const tone=aged
          ? new THREE.Color(.092,.061,.034)
          : new THREE.Color(.14,.205,.053).lerp(new THREE.Color(.030,.045,.026),fade);
        tone.multiplyScalar(range(flush,.57,1.55)*(1-.28*age));
        const offset=.022*width;
        _p.lerpVectors(p,stem,.18*age*age*width/p.distanceTo(stem));
        _p.x+=Math.sin(yaw)*offset;
        _p.z+=Math.cos(yaw)*offset;
        // IMG_3169. The long dark leaves droop almost vertically.
        // Limit extra length above the paving to keep the route free.
        let length=reach*range(flush,.83,1.12)*(1-.25*(1-age)**5+.28*skirt);
        _e.set(pitch,yaw,range(flush,-.28,.28),"YXZ");
        _q.setFromEuler(_e);
        if(p!==sprout && _p.y-length<2.09 && skirt>.35) {
          // Only the two lawn-side fans may trail further, wholly
          // inside the flower border. Check the bending midrib too.
          const mid=new THREE.Vector3();
          for(let j=0;j<=sections;j++){
            mid.fromArray(pos,j*9+3).multiply(_s.set(width,length,length*curl)).applyQuaternion(_q).add(_p);
            const [a,c]=toLocal(GATE,mid.x,mid.z);
            if(a> -6.64-.75*Math.max(0,c-2.4) || a< -8.58 || c<2.05 || c>3.23) {
              length=_p.y-2.09;
              break;
            }
          }
        }
        _m.compose(_p,_q,_s.set(width,length,length*curl));
        blades.add(_m,tone);
      }
    };
    crown(low,split,159,1.16);
    crown(high,point(-5.993,.71,3.491),154,1.19);
    crown(side,point(-5.638,1.463,3.268),131,1.06);
    crown(west,point(-7.53,2.35,2.49),165,1.17);
    crown(back,point(-7.72,2.02,2.72),148,1.19);
    crown(outer,point(-7.86,1.53,2.13),146,1.079);
    crown(lateral,point(-7.749,2.224,2.215),104,.846);
    crown(sprout,point(-7.77,1.84,.73),30,.46);
    group.add(blades.build("north-garden-yucca")!);
  }
  const turfSeeds: number[] = [];
  let turfSeed = 0;
  {
    // IMG_2205 and IMG_3169. The east inspection frame is separate
    // from the two path covers. Invert the model's 20° yaw and allow
    // 6 cm of clearance for the tips of leaning blades.
    const angle = 20 * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
    const link = LANES.find(l => l.id === "pool-link")!;
    const n = Math.round(9000 * D);
    for (let k = 0; k < n; k++) {
      const x = range(rng, DECK.x0 + 0.9, DECK.x1 - 0.3);
      const z = range(rng, DECK.z0 + 0.9, DECK.z1 - 1.0);
      if (onPoolDeck(x,z)) continue;
      const g = new THREE.Color(range(rng, 0.05, 0.1), range(rng, 0.12, 0.2), range(rng, 0.025, 0.045));
      const rx = range(rng, -0.35, 0.35), ry = rng() * 6.3;
      const rz = range(rng, -0.3, 0.3), size = range(rng, 0.06, 0.11);
      if (onPatio(x,z)) continue;
      const dx = x + 169.65, dz = z - 18.10;
      if (Math.abs(c*dx - s*dz) < .59 + .06 && Math.abs(s*dx + c*dz) < .42 + .06) continue;
      // IMG_3169. Close-cut turf around the pump and hatch. Keep all
      // roots and the scatter sequence, tapering back to the older lawn.
      const cut = THREE.MathUtils.smoothstep(Math.hypot(x+169,z-20),1.6,3.4);
      // IMG_3169. The narrow lawn between the patio and the pool is
      // also closely mown. Keep the existing scatter further afield.
      const [a,b]=toLocal(GATE,x,z);
      const front=THREE.MathUtils.smoothstep(Math.max(a+6.4,-a-10.7,b-15.9,1.7-b),0,1.7);
      // IMG_2205. Match the ground shader's rounded limestone margin
      // around the link. Allow for lean, blade curl and wind after mowing.
      const height = size*Math.min(.36+.64*cut,.13+.87*front);
      turfSeed++;
      if (laneProject(link,x,z).d < link.hw + .36 + .70*height) continue;
      turfSeeds.push(turfSeed);
      place(tuftS, x, 0, z, rx, ry, rz, height, g);
    }
  }

  // IMG_2330/2261. Keep the tiled spur between the lawns open, with
  // clipped crowns overhanging the white kerbs and a pair of cypresses.
  for (const t of lawn.trees.slice(1)) {
    const [x,z] = t.point;
    trunk(x,0,z,x,t.trunk+0.54,z,0.065,0.04);
    leafBall(x,t.trunk+t.crownHeight/2,z,t.crown/2,960,1,leafS,0.076);
    obstacles.push({x,z,r:0.15});
  }
  for(const t of junction.cypresses) cypress(t.at[0],t.at[1],t.height);
  for(const bed of bedsSouth.planters) {
    const replaced=bed.id===junction.lamp.bed ? discardPlant(true) : undefined;
    const offset=(bed.o[0]+bed.o[1])/2;
    hedgeRow(...toWorld(SOUTH,bed.s[0],offset),...toWorld(SOUTH,bed.s[1],offset),bed.planting.height,0.34);
    for(let s=bed.s[0]+0.2;s<bed.s[1];s+=0.37) {
      const [x,z]=toWorld(SOUTH,s,offset);
      // Tuck the tip sprays into the clipped hedge seen beside the lawn.
      const mouth = bed.id==="elena-south-east-bed-mouth" && s<1.8;
      const height = range(planting,1.14,1.38);
      leafBall(x,mouth ? height-.075 : height,z,mouth ? .159 : .245,126,0,leafS,.068,
        {col:()=>new THREE.Color(0.85,0.15,0.025),frac:0.12,sc:flowerS,size:0.044});
    }
    replaced?.();
  }
  // IMG_2196, 2287 and reverse IMG_2330. Low strap leaves surround
  // the lamp. The clipped run starts farther along the patio wall,
  // as in the two roof views. All taper and stem positions provisional.
  {
    const hedge=mulberry32(23302358), tips=mulberry32(23302367);
    const core=new THREE.BoxGeometry(2,2,2,32,10,4).toNonIndexed();
    const pos=core.getAttribute("position");
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i), v=pos.getY(i), w=pos.getZ(i);
      const turn=1-THREE.MathUtils.smoothstep(u,-1,-.72);
      const tip=THREE.MathUtils.smoothstep(v,.38,1);
      const s=3.51+1.64*u+turn*.07*w*w-.035*(1-turn)*tip;
      const crest=1.28-.94*turn+.042*Math.cos(6*s+w)+.026*Math.sin(15*s)-.042*w*w;
      const y=.097+(crest-.097)*(.5+.5*v);
      const flare=THREE.MathUtils.smoothstep(y,.16,.39);
      const ripple=.012*Math.sin(11*s+5*v);
      const o=-1.125+.072*w+flare*(.041-.014*tip+ripple+w*(.047-.021*tip-.021*turn));
      const [x,z]=toWorld(SOUTH,s,o);
      pos.setXYZ(i,x,y,z);
    }
    core.computeVertexNormals();
    cores.push(core);
    const face=new THREE.Triangle(), n=new THREE.Vector3(), p=new THREE.Vector3();
    for(let i=0;i<pos.count;i+=3){
      face.setFromAttributeAndIndices(pos,i,i+1,i+2);
      face.getNormal(n);
      const lane=n.x*SOUTH.cx+n.z*SOUTH.cz;
      const exposure=Math.max(lane,Math.abs(n.x*SOUTH.ax+n.z*SOUTH.az),n.y,0);
      const count=Math.floor(face.getArea()*exposure*2130*Math.sqrt(D)+hedge());
      for(let j=0;j<count;j++){
        p.lerpVectors(face.a,face.b,hedge()).lerp(face.c,1-Math.sqrt(hedge()));
        const [,o]=toLocal(SOUTH,p.x,p.z);
        const size=Math.min(range(hedge,.052,.085),.87*(o+1.222),.87*(p.y-.153));
        if(size<.036) continue;
        const tint=green(hedge,hedge()<.24 ? 2 : 0)
          .multiplyScalar(range(hedge,.86,1.53)+.32*p.y);
        place(hedgeS,p.x,p.y,p.z,range(hedge,.34,2.57),hedge()*6.28,hedge()*6.28,size,tint);
        if(p.y>1.13 && lane>.2 && tips()<.012) for(let k=0;k<4;k++)
          place(flowerS,p.x,p.y,p.z,tips()*6,k*2.4,tips()*6,.036,new THREE.Color(.87,.081,.018));
      }
    }
    // Fan out over the rim only after clearing its top. Test every
    // blade in the same frame as the lamp, allowing for gusts.
    const basal=mulberry32(23302196), lamp=junction.lamp;
    const verts=bladeS.geo.getAttribute("position");
    for(const [s,o,h] of [[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],
      [1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]]){
      for(let i=0;i<46;i++){
        const [x,z]=toWorld(SOUTH,s+range(basal,-.036,.036),o+range(basal,-.018,.018));
        const size=range(basal,.54,1.18)*h;
        _e.set(-range(basal,.16,1.08),2.4*i,range(basal,-.3,.3),"YXZ");
        _m.compose(_p.set(x,.104,z),_q.setFromEuler(_e),_s.setScalar(size));
        let clear=true;
        for(let k=0;k<verts.count;k++){
          p.fromBufferAttribute(verts,k).applyMatrix4(_m);
          const [a,b]=toLocal(SOUTH,p.x,p.z);
          const gust=.094*size*Math.abs(verts.getY(k));
          if(b-gust< -1.239 || b+gust>-.856 || Math.hypot(a-lamp.s,b-lamp.o)<.096+gust ||
            (p.y-gust<.168 && (a-gust<.982 || b-gust< -1.218 || b+gust> -1.032))) { clear=false; break; }
        }
        if(clear) bladeS.add(_m,green(basal,2).multiplyScalar(range(basal,.71,1.85)));
      }
    }
    // IMG_2265. A small fan in the mulched pocket outside the plinth.
    // Provisional roots stay behind the tile line. Pitch the longer
    // blades out along the wall, above the low end of the kerb.
    const fan=mulberry32(2265067);
    for(let i=0;i<24;i++){
      const [x,z]=toWorld(SOUTH,1.143+range(fan,-.012,.012),-1.541+range(fan,-.012,.012));
      const lean=range(fan,.19,1.03);
      place(bladeS,x,-.001,z,-lean,.55+range(fan,-.23,.305),range(fan,-.09,.09),
        range(fan,.073,.114)+.033*lean,green(fan,2).multiplyScalar(range(fan,.82,1.68)));
    }
    // The light red sprays in IMG_2287 reach back towards the shaft,
    // leaving a view through to the plaster and the private steps.
    const point=(s:number,o:number,y:number)=>{
      const [x,z]=toWorld(SOUTH,s,o);
      return new THREE.Vector3(x,y,z);
    };
    const sprigs=mulberry32(22872330), bud=new THREE.Vector3();
    const stem=(a:THREE.Vector3,b:THREE.Vector3,r:number,t:number)=>
      trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,t);
    const fork:[number,number,number]=[1.848,-1.073,1.288];
    let cane=point(1.88,-1.146,.096);
    for(const [s,o,y,reach] of [[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],
      [1.809,-1.112,1.013,.19],[...fork,.41],
      [1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){
      const joint=point(s,o,y);
      stem(cane,joint,.015,.011);
      cane=joint;
      for(let i=0;i<4;i++){
        const a=s-reach*(1-.45*i), b=i===0 ? -.963 : range(sprigs,-1.09,-.976);
        const tip=point(a,b,y+range(sprigs,-.075,.156));
        stem(joint,tip,.007,.003);
        for(let j=0;j<Math.round(48*D);j++){
          bud.lerpVectors(joint,tip,sprigs());
          place(leafS,bud.x,bud.y,bud.z,sprigs()*3,2.4*j,sprigs()*6,
            range(sprigs,.038,.081),green(sprigs).multiplyScalar(range(sprigs,.92,1.64)));
        }
        if(i===0 && (y<.4 || y>1.2)) for(let k=0;k<9;k++){
          bud.lerpVectors(joint,tip,range(sprigs,.70,1));
          place(flowerS,bud.x,bud.y,bud.z,2.4*k,sprigs()*6,sprigs()*6,
            range(sprigs,.023,.043),new THREE.Color(.92,range(sprigs,.035,.14),.012));
        }
      }
    }
    // IMG_2287 and 2358. A few shoots train over the private side
    // of the return behind the lamp. The droop is provisional since
    // IMG_2540 crops the end of this wall. Share the flowering cane.
    const trail=mulberry32(22872358);
    // Stagger opposite blades at the same node, allowing longer bare
    // intervals along the older wood. The new tips curl a little inwards.
    const runner=(p:THREE.Vector3,knots:[number,number,number][],radius:number,scale=1)=>{
      const axis=new THREE.Vector3(), side=new THREE.Vector3(), blade=new THREE.Vector3();
      const width=new THREE.Vector3(), normal=new THREE.Vector3(), pose=new THREE.Matrix4();
      let phase=trail()*Math.PI;
      for(const [s,o,y] of knots){
        const q=point(s,o,y);
        stem(p,q,radius,.76*radius);
        radius*=.76;
        axis.subVectors(q,p).normalize();
        const spacing=.011/(D*p.distanceTo(q));
        for(let t=spacing*trail();t<1;t+=spacing*range(trail,.49,1.69)){
          bud.lerpVectors(p,q,t);
          phase+=range(trail,.88,2.18);
          side.set(0,1,0);
          if(Math.abs(axis.y)>.93) side.set(1,0,0);
          side.cross(axis).normalize().applyAxisAngle(axis,phase);
          const size=scale*range(trail,.039,.067)*(.83+Math.min(.25,55*radius));
          for(const sign of [-1,1]){
            blade.copy(side).multiplyScalar(sign).applyAxisAngle(axis,range(trail,-.35,.35));
            blade.addScaledVector(axis,range(trail,.16,.85));
            blade.y+=range(trail,-.24,.42);
            blade.normalize();
            width.crossVectors(blade,axis).normalize().applyAxisAngle(blade,range(trail,-.89,.89));
            pose.makeBasis(width,blade,normal.crossVectors(width,blade));
            pose.scale(normal.setScalar(size*range(trail,.72,1.07))).setPosition(bud);
            const tint=green(trail,trail()<.3 ? 2 : 0).multiplyScalar(range(trail,.79,1.53));
            leafS.add(pose,tint);
          }
        }
        p=q;
      }
      return p;
    };
    // IMG_2539 and 2265. Turn over the short patio return behind
    // the lamp. Loose tips soften the clipped end, leaving the post
    // open below the red sprays. Lengths and droop are provisional.
    const heel=runner(point(...fork),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],
      [1.672,-1.627,1.263]],.008);
    const knot=runner(heel,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005);
    const drop=runner(heel,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);
    runner(knot,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003);
    runner(knot,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);
    // A low lateral on the same cane skirts the pedestal on the
    // wall side, above the white bed rim and the existing strap leaves.
    const skirt=runner(point(1.831,-1.114,.39),[[1.697,-1.119,.305],
      [1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68);
    const end=runner(skirt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);
    runner(skirt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003);
    runner(skirt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003);
    runner(end,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003);
    runner(end,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003);
    runner(end,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003);
    runner(drop,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002);
    runner(drop,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002);
  }
  for(const ring of lawns) {
    const [a,b,c,d]=ring;
    for(let i=0;i<3800*D;i++) {
      const u=rng(),v=rng();
      const interp=(k:number)=>(1-v)*(a[k]+(b[k]-a[k])*u)+v*(d[k]+(c[k]-d[k])*u);
      const x=interp(0), z=interp(1);
      const tilt=range(rng,-.38,.38), yaw=rng()*6.28, height=range(rng,.035,.076), colour=green(rng,2);
      // IMG_2342. Leave the provisional lawn cover bare. Consume each
      // candidate first so later plantings keep their original scatter.
      if (Math.hypot(x+154.68,z-61.42)<.445) continue;
      place(tuftS,x,.098,z,tilt,yaw,0,height,colour);
    }
  }
  // IMG_2342/2539. Small broken crumbs of earth along the three
  // flared roots and a few uneven fans of cut turf. Positions, blade
  // lengths and exposed soil heights are provisional.
  {
    const sod=mulberry32(23422539);
    for(let i=0;i<3;i++){
      const angle=i*2.4; // same bearings as the low limbs of the standard
      for(let j=0;j<5;j++){
        const a=angle+range(sod,-.35,.39);
        const r=.094+.016*j+range(sod,-.007,.007);
        const crumb=new THREE.IcosahedronGeometry(1,0);
        crumb.scale(range(sod,.013,.027),range(sod,.007,.014),range(sod,.021,.043));
        crumb.rotateY(a+range(sod,-.82,.82));
        crumb.translate(tx+r*Math.sin(a),.095,tz+r*Math.cos(a));
        mounds.push(crumb);
      }
    }
    for(let i=0;i<37;i++){
      const a=sod()*Math.PI*2, r=range(sod,.137,.257);
      const x=tx+r*Math.sin(a), z=tz+r*Math.cos(a);
      const straw=sod()<.39;
      const count=Math.floor(range(sod,3,8));
      for(let j=0;j<count;j++){
        const tone=straw ? new THREE.Color(.29,.19,.058) : green(sod,2);
        const size=range(sod,.022,.047);
        _e.set(range(sod,.43,1.26),a+j*2.4,range(sod,-.21,.21),"YXZ");
        _p.set(x+range(sod,-.009,.009),.097,z+range(sod,-.009,.009));
        _s.set(size*range(sod,1.55,2.65),size,size);
        tuftS.add(_m.compose(_p,_q.setFromEuler(_e),_s),tone.multiplyScalar(range(sod,.61,1.32)));
      }
    }
  }
  // IMG_2545–48: large leaves reaching over the raised walk, and two
  // trailing baskets fixed to the return passage lintel.
  for(const side of [-1,1]) {
    const [x,z]=toWorld(INNER,-1.55,side*1.34);
    for(let j=0;j<24;j++) place(bigLeafS,x,RISE+0.08,z,-range(planting,0.14,0.83),j*2.4,0,range(planting,0.65,1.42),green(planting,0));
    const [bx,bz]=toWorld(INNER,INNER_LENGTH-1.65,side*0.83);
    wires.obox(bx,bz,1,0,0.013,0.013,2.82,3.46);
    leafBall(bx,2.78,bz,0.36,325,1,leafS,0.075);
    for(let i=0;i<6;i++) {
      const a=i*2.39;
      for(let j=0;j<11;j++) place(leafS,bx+Math.cos(a)*0.22,2.73-j*0.05,bz+Math.sin(a)*0.22,2.1,a+j,0,0.135,green(planting,0));
    }
  }
  // Courtyard landmarks o34–38. O35 falls on the walking line, so the
  // existing clearance check keeps that uncertain tree out of the opening.
  tallPalm(-122.57,81.95,7.1);
  tree(-138.07,82.45,4.3,2.2,true);
  tree(-142.07,86.45,5.7,3.4,false);
  tree(-139.07,98.45,5.5,2.6,false);
  // IMG_2334. The inferred trunk at (-126.07,103.95) occupied the south gate.
  // IMG_2245: the model's o31–33 pins fall on or beside the path.
  // Centre the first clump in the bed so its stems clear the 65 cm wall.
  for(const [x,z] of [[-138.05,90.98],[-138.0,92.04],[-137.45,93.42]]) strelitzia(x,z,2.6);
  hedgeRow(-137.88,92.2,-134.84,98.71,1.44,0.8);
  for(let k=0;k<32;k++) {
    const t=k/32;
    const x=-138.39+t*3.68, z=90.36+t*8.22;
    leafBall(x,range(planting,1.27,1.48),z,range(planting,0.21,0.32),90,1,leafS,0.085,
      {col:()=>new THREE.Color(0.71,0.024,0.04),frac:0.085,sc:flowerS,size:0.057});
  }
  // Wrap the flowering hedge around the return above the Eva steps.
  hedgeRow(-134.96,98.59,-136.61,99.59,1.42,0.66);
  for (let i=0;i<9;i++) {
    leafBall(-134.95-i*0.2,1.37,98.66+i*0.12,0.235,80,1,leafS,0.08,
      {col:()=>new THREE.Color(0.71,0.024,0.04),frac:0.09,sc:flowerS,size:0.055});
  }
  // The traced north hedge (areas/MP1/northGarden.ts) replaces these two; they still use up their random draws.
  const oldNorthHedge = discardPlant();
  hedgeRow(-135.95,83.3,-125,82.1,1.15,0.65);
  hedgeRow(-124.9,82.1,-118.3,83.5,1.14,0.69);
  oldNorthHedge();
  // This one stood on the stone path; the two hedges beside it are in areas/MP1/patioPlan.ts (IMG_2678, aerial).
  const oldEastHedge = discardPlant();
  hedgeRow(-118.2,86.22,-117.1,93.57,1.04,0.85);
  oldEastHedge();
  // IMG_2194: the lawn runs up to the south path, with no hedge between them. Planted only for its random draws.
  const oldSouthHedge = discardPlant();
  hedgeRow(-118.6,94.7,-127.7,100.67,0.87,0.62,0.74);
  oldSouthHedge();
  // Bird of paradise, garden beds and the palms behind the far patios.
  // The last two stood on the same path, and IMG_2193, 2194 and 2678 show none there.
  for (const [x,z] of [[-123.85,81.3],[-121.22,81.9]]) strelitzia(x,z,2.38);
  const oldEastStrelitzias = discardPlant();
  for (const [x,z] of [[-118.35,87.51],[-118.17,88.23]]) strelitzia(x,z,2.38);
  oldEastStrelitzias();

  // Continue the gardens beyond the eastern gate and the Eva sightline.
  // IMG_2193–2195 show the east patio without these three; its photographed trees are in areas/MP1/patioPlan.ts.
  const oldEastPatio = discardPlant();
  tree(-112.4,84.9,5.7,3.3,false);
  tallPalm(-111.8,89.3,8.7);
  cypress(-115.2,86.8,5.4);
  oldEastPatio();

  // IMG_2361 and 2202. Woody stems climb the private face of the gate.
  // Estimate the hidden roots inside the planted beds. Keep the middle
  // open, with a larger flowering spray on the north (right) pier.
  // Append to existing batches so earlier instance seeds remain stable.
  const gateVine = mulberry32(23612202);
  for (const side of [-1, 1]) {
    const point = (a: number, c: number, y: number): [number, number, number] => {
      const [x,z] = toWorld(WALK, WALK_GARDEN.a0 + a, side*c);
      return [x, WALK_FLOOR + y, z];
    };
    const root = point(.58, 1.18, 0);
    const knee = point(.26, 1.09, 1.19);
    const fork = point(.205, .99, 2.28);
    trunk(...root, ...knee, .031, .019);
    trunk(...knee, ...fork, .019, .013);
    const count = side > 0 ? 6 : 3;
    for (let j = 0; j < count; j++) {
      const c = .24 + .77*j/(count-1);
      const bloom = side > 0 && (j === 2 || j === 4 || j === 5);
      const over = point(.095, c+.08, 2.47 + gateVine()*.055);
      const end = point(-.21, c, bloom ? 2.74 + gateVine()*.26 : 2.45 + gateVine()*.12);
      trunk(...fork, ...over, .01, .007);
      trunk(...over, ...end, .007, .004);
      const tip = point(-.25, c-.08, end[1]-WALK_FLOOR-.16);
      trunk(...end, ...tip, .004, .002);
      // Thin leaves along the cane rather than a solid crown on the coping.
      for (const [from,to] of [[over,end],[end,tip]]) {
        for (let k = 0; k < 29*D; k++) {
          const t = gateVine();
          const x = from[0] + t*(to[0]-from[0]);
          const y = from[1] + t*(to[1]-from[1]);
          const z = from[2] + t*(to[2]-from[2]);
          place(leafS, x,y,z, gateVine()*3, k*2.4, gateVine()*6, range(gateVine,.064,.125),
            green(gateVine,1).multiplyScalar(range(gateVine,.78,1.68)));
          if (bloom && k%4 === 0)
            place(bractS, x,y,z, gateVine()*6, gateVine()*6, gateVine()*6, .078, magenta(gateVine));
        }
      }
    }
  }

  // IMG_2361. Fan a finer climber across the back wall. Root in the
  // south bed past the path end, then train shoots below the coping.
  const wallShoot = mulberry32(2361);
  const onWall = (c: number, y: number, gap = .065): [number,number,number] => {
    const [x,z] = toWorld(WALK, WALK_GARDEN.a1-gap, c);
    return [x,WALK_FLOOR+y,z];
  };
  const elbow = onWall(-.74,.65);
  const split = onWall(-.49,1.06);
  trunk(...onWall(-1.09,0,.20), ...elbow, .026,.018);
  trunk(...elbow, ...split, .018,.012);
  for (const c of [-.96,-.69,-.38,-.16,.31,.72,.94]) {
    const bend = onWall(c*.78-.13, range(wallShoot,1.43,1.89));
    const tip = onWall(c,range(wallShoot,1.94,2.24),.10);
    trunk(...split,...bend,.008,.005);
    trunk(...bend,...tip,.005,.002);
    for (let i=0;i<42*D;i++) {
      const t = wallShoot();
      const x = bend[0]+t*(tip[0]-bend[0]);
      const y = bend[1]+t*(tip[1]-bend[1]);
      const z = bend[2]+t*(tip[2]-bend[2]);
      place(leafS,x,y,z,wallShoot()*3,i*2.4,wallShoot()*6,range(wallShoot,.055,.098),green(wallShoot,1));
    }
  }

  // IMG_2800 and 2967. A low, clipped L on the tree side and a few
  // softer shoots beneath the fans. Provisional spans in the skewed
  // bed frame of addCornerBeds. Append after all existing scatters.
  const underplant = (n: number, w: number, halfN: number, halfW: number,
    height: number, count: number, seed: number) => {
    const cut = w < 0 || n < 0;
    const soil = cut ? .138 : .385;
    const growth = mulberry32(seed);
    const core = new THREE.IcosahedronGeometry(1,3);
    const pos = core.getAttribute("position");
    const round = (v: number) => Math.sign(v)*Math.pow(Math.abs(v),cut ? .47 : .86);
    const centre = soil + height*.42;
    for (let i=0;i<pos.count;i++) {
      const u = pos.getX(i), v = pos.getY(i), t = pos.getZ(i);
      const irregular = Math.sin(8*u+4*v+12*t+seed);
      const west = w + halfW*round(t);
      // Local +x must follow the positive lane axis. Reversing it
      // mirrors the solid and culls the crown above the soil.
      const [x,z] = toWorld(corner,-n+halfN*round(u)+.0101*west,west);
      pos.setXYZ(i,x,centre+height*round(v)*(.58+.045*irregular),z);
    }
    core.computeVertexNormals();
    cores.push(core);
    const p = new THREE.Vector3(), q = new THREE.Vector3();
    for (let i=0;i<count*D;i++) {
      // Root each blade on a triangle, including the irregular top.
      const k = 3*Math.floor(growth()*pos.count/3);
      p.fromBufferAttribute(pos,k).lerp(q.fromBufferAttribute(pos,k+1),growth());
      p.lerp(q.fromBufferAttribute(pos,k+2),1-Math.sqrt(growth()));
      // Below the clipped rim, leave only the solid interior.
      if (p.y < (cut ? .198 : soil+.004)) continue;
      const tip = THREE.MathUtils.smoothstep(p.y,centre,soil+height);
      const tone = green(growth,1).multiplyScalar(range(growth,.65,1.28)+.46*tip);
      if (!cut) tone.multiplyScalar(.68);
      tone.r *= 1.18+.30*tip;
      place(hedgeS,p.x,p.y,p.z,range(growth,.25,1.82),i*2.4,growth()*6.28,
        range(growth,.036,cut ? .063 : .074),tone);
    }
  };
  underplant(1.128,-1.347,.162,.382,.235,2950,28001);
  underplant(1.380,-1.128,.205,.161,.224,1820,28002);
  underplant(1.17,1.27,.16,.22,.13,400,29671);
  underplant(1.46,1.55,.21,.18,.16,460,29672);
  underplant(1.23,1.91,.19,.22,.19,510,29673);

  // IMG_2197 and 2799. The bed opposite the grate has a low, fine
  // hedge and two trunks trained along the white patio wall. Provisional
  // fit in the same skewed crossing frame as the new kerb. Append the
  // growth on independent streams so the existing draw order is stable.
  // Clipped interiors overlap under the fine exterior shoots. Keep
  // the small differences in pruning height along the narrow strip.
  // Provisional uneven pruning runs merge under the fine shoots.
  // Offset both faces slightly at the joins to avoid a row of lobes.
  for (const [i,[w,width,depth,h]] of [
    [-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.30,.141,.239],
    [-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.120,.205],
  ].entries()) {
    underplant(-1.15,w,depth,width,h,610,21970+i);
  }
  const wood = mulberry32(2197), leaves = mulberry32(2799);
  const trainedWood: THREE.BufferGeometry[] = [];
  const bedPoint = (south: number, west: number, height: number) => {
    const [x,z] = toWorld(corner,south+.0101*west,west);
    return new THREE.Vector3(x,height,z);
  };
  const sprig = (a: THREE.Vector3,b: THREE.Vector3,low: boolean) => {
    trunk(a.x,a.y,a.z,b.x,b.y,b.z,low ? .005 : .009,.002,low ? trunks : trainedWood);
    const p = new THREE.Vector3();
    const count = Math.round((low ? 16 : 24)*D);
    for (let i=0;i<count;i++) {
      p.lerpVectors(a,b,.09+.91*(i+1)/count);
      const tilt = low ? range(leaves,.22,1.44) : range(leaves,1.32,2.68);
      const size = low ? range(leaves,.031,.068) : range(leaves,.075,.148);
      const tone = green(leaves,1).multiplyScalar(range(leaves,.54,1.26));
      if (low) tone.multiply(new THREE.Color(1.74,1.11,1.44));
      else tone.multiply(new THREE.Color(1.48,1.23,1.06));
      place(low ? hedgeS : leafS,p.x,p.y,p.z,tilt,2.4*i,leaves()*6.28,size,tone);
    }
  };
  for (let i=0;i<28;i++) {
    const w = -1.53+i*.112;
    const root = bedPoint(1.15,w,.115);
    const fork = bedPoint(range(wood,1.10,1.19),w,range(wood,.19,.28));
    trunk(root.x,root.y,root.z,fork.x,fork.y,fork.z,.014,.009);
    for (let j=0;j<6;j++) {
      const tip = bedPoint(range(wood,1.01,1.30),w+range(wood,-.096,.096),
        range(wood,.34,.43)+.027*Math.cos(i*.45));
      sprig(fork,tip,true);
    }
  }
  // Paired stems join the spread arms. Use the existing tapered tube
  // builder, converting crossing positions to its passage coordinates.
  const trained = (knots: [number,number,number,number][]) =>
    eastBranch(knots.map(([d,w,y,r]) => {
      const p = bedPoint(d,w,y);
      const [a,c] = toLocal(WALK,p.x,p.z);
      return [a,c,y,r];
    }),trainedWood);
  const arms = [
    trained([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],
      [1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],
      [1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),
    trained([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],
      [1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],
      [1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],
      [1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])
  ];
  // The root flare and short woody shoulders are provisional. Both
  // ends tuck into solid wood or below the .138 m soil plane.
  trained([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]);
  trained([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]);
  trained([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]);
  trained([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);
  const bunches = mulberry32(21972799);
  for (const [i,arm] of arms.entries()) {
    const shoots = i === 0 ? 11 : 31;
    for (let j=0;j<shoots;j++) {
      const start = arm.getPointAt((i===0 ? .59 : .38)+(i===0 ? .41 : .62)*j/(shoots-1));
      const [s,w] = toLocal(corner,start.x,start.z);
      const tip = bedPoint(range(wood,1.38,1.66),w+range(wood,-.13,.13),
        start.y+range(wood,-.33,.26));
      sprig(start,tip,false);
      const branch = start.clone().lerp(tip,.64);
      sprig(branch,bedPoint(s-.0101*w-.12,w+range(wood,-.16,.16),tip.y+.14),false);
      // IMG_2799: clusters droop from the laterals, with smaller gaps
      // where the bare forks meet. Grow from the original woody shoot.
      const sprays = 2 + Math.floor(4*bunches());
      for (let k=0;k<sprays;k++) {
        const joint = start.clone().lerp(tip,range(bunches,.22,.98));
        const end = bedPoint(range(bunches,1.26,1.62),w+range(bunches,-.12,.12),
          joint.y+range(bunches,-.23,.09));
        sprig(joint,end,false);
      }
    }
  }

  // IMG_2342, 2286 and 2540. A thin green climber trails beneath
  // CALLE ELENA, leaving white plaster between its arms. Its root,
  // fork positions and low shrub spread are provisional.
  {
    const wall = walls.walls.find(w=>w.id===junction.sign.wall)!;
    const [a,b] = wall.points;
    const face = frameFrom(a as P2,[b[0]-a[0],b[1]-a[1]]);
    const point = (s:number,y:number,gap:number) => {
      const [x,z] = toWorld(face,s,-wall.thickness/2-gap);
      return new THREE.Vector3(x,y,z);
    };
    const vine = mulberry32(23422286), buds=mulberry32(22862342);
    const cane = (p:THREE.Vector3,q:THREE.Vector3,r:number,t:number,n:number) => {
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,t);
      const bud = new THREE.Vector3();
      for (let j=0;j<Math.round(n*D);j++) {
        bud.lerpVectors(p,q,vine());
        const tone=green(vine,1).multiplyScalar(range(vine,.85,1.72));
        place(leafS,bud.x,bud.y,bud.z,range(vine,.44,2.62),
          j*2.4,range(vine,-.8,.8),range(vine,.041,.083),tone);
      }
    };
    const foot=point(1.76,.064,.29), elbow=point(1.65,.52,.139);
    const fork=point(1.71,.93,.115), split=point(1.44,1.34,.136);
    cane(foot,elbow,.026,.019,8);
    cane(elbow,fork,.019,.014,16);
    cane(fork,split,.014,.009,25);
    const arms: [THREE.Vector3,P2[]][] = [
      [split,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],
      [split,[[1.23,1.24],[.95,1.30],[.62,1.25],[.41,1.18],[.22,1.08]]],
      [fork,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],
      [elbow,[[1.42,.62],[1.15,.60],[.94,.52]]],
    ];
    for(const [base,arm] of arms) {
      let p=base;
      for(const [i,[s,y]] of arm.entries()) {
        const q=point(s,y,range(vine,.11,.195));
        cane(p,q,.009-.0014*i,.006-.001*i,i===0 ? 19 : 10);
        const tip=point(s+.04,y+range(vine,-.07,.054),range(vine,.20,.26));
        cane(q,tip,.003,.001,12);
        // Fans of new growth on the horizontal arms, below the tiles.
        const sprays=y>1 ? 5 : 3;
        for (let j=0;j<sprays;j++) {
          const start=p.clone().lerp(q,(j+.5)/sprays);
          const [along]=toLocal(face,start.x,start.z);
          const end=point(along+range(buds,-.035,.075),
            Math.min(1.51,start.y+range(buds,-.108,.072)),range(buds,.206,.312));
          cane(start,end,.003,.001,29);
        }
        p=q;
      }
    }
    // A few leafy basal shoots beside the lawn, well clear of the lid.
    for(let i=0;i<52;i++) {
      const root=point(range(vine,1.42,1.95),.07,range(vine,.255,.36));
      const tip=point(range(vine,1.16,2.17),range(vine,.24,.56),range(vine,.15,.56));
      cane(root,tip,.007,.002,23);
    }
  }

  // IMG_2539, 2196 and 2287. The narrow trough reads as a low hedge
  // on approach. Keep it below the planter shoulder and taper the end
  // beside the lowest step. Height and clipping are provisional.
  {
    const growth=mulberry32(228719), tufts=mulberry32(228759);
    const core=new THREE.IcosahedronGeometry(1,2);
    const pos=core.getAttribute("position");
    const clip=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.65);
    for(let i=0;i<pos.count;i++){
      const a=clip(pos.getX(i)), b=clip(pos.getY(i)), c=clip(pos.getZ(i));
      const [x,z]=toWorld(gardenFrame,-1.014+.29*a,-.952+.052*c);
      const h=.348-.045*a+.014*Math.sin(7*a+3*c);
      pos.setXYZ(i,x,.052+(.5+.5*b)*(h-.052),z);
    }
    core.computeVertexNormals();
    cores.push(core);
    // Five groups of stems below the clip. Taller shoots break through
    // at irregular intervals, but the low plaster lip remains visible.
    for (const [s,h] of [[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]]) {
      for (let i=0;i<9;i++) {
        const [x,z]=toWorld(gardenFrame,s+range(growth,-.021,.021),range(growth,-.974,-.935));
        const fan=i%3-1;
        const [u,v]=toWorld(gardenFrame,s+range(growth,-.038,.043),
          -.948+fan*.047+range(growth,-.013,.013));
        const y=h+range(growth,-.032,.023)-.022*Math.abs(fan);
        trunk(x,0,z,u,y,v,.003,.001);
        for(let j=0;j<3;j++) place(leafS,u,y,v,range(growth,.46,1.37),
          i*1.84+j*2.14,range(growth,-.49,.49),range(growth,.029,.048),green(growth,2));
      }
    }
    const face=new THREE.Triangle(), bud=new THREE.Vector3(), normal=new THREE.Vector3();
    const blade=new THREE.Vector3(), side=new THREE.Vector3(), axis=new THREE.Vector3();
    const pose=new THREE.Matrix4();
    const skirt=mulberry32(228764);
    for(let j=0;j<pos.count;j+=3){
      face.setFromAttributeAndIndices(pos,j,j+1,j+2).getNormal(normal);
      const lane=-normal.x*gardenFrame.cx-normal.z*gardenFrame.cz;
      const along=normal.x*gardenFrame.ax+normal.z*gardenFrame.az;
      const exposure=Math.max(.09,lane,-along,.87*normal.y);
      const count=Math.floor(5400*Math.sqrt(D)*face.getArea()*exposure+tufts());
      for(let i=0;i<count;i++){
        bud.lerpVectors(face.a,face.b,tufts()).lerp(face.c,1-Math.sqrt(tufts()));
        // IMG_2196/2539. Carry short shoots down the exposed side
        // inside the kerb. Preserve the upper clip and its random draws.
        const low=bud.y<.177;
        if(low && (bud.y<.074 || lane<.15)) continue;
        const leaves=low ? skirt : tufts;
        blade.set(0,1,0);
        if(Math.abs(normal.y)>.95) blade.set(1,0,0);
        blade.cross(normal).normalize().applyAxisAngle(normal,leaves()*6.28)
          .addScaledVector(normal,range(leaves,.29,.96)).normalize();
        side.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(leaves,-.64,.64));
        pose.makeBasis(side,blade,axis.crossVectors(side,blade));
        const [a,c]=toLocal(gardenFrame,bud.x,bud.z);
        const size=Math.min(range(leaves,.037,.059),.88*(a+1.356),.88*(-.818-c));
        const tone=green(leaves,2).multiplyScalar(range(leaves,.65,1.31)
          +.48*THREE.MathUtils.smoothstep(bud.y,.21,.39));
        tone.r*=1.23;
        tone.b*=.63;
        leafS.add(pose.scale(axis.setScalar(size)).setPosition(bud),tone);
      }
    }
  }

  // IMG_2358/2367 locate the broad yellow-green crown in the private
  // patio behind the latch side of the door. IMG_2196/2287 show the
  // fork through the lower sprays. Root, branching and spread provisional.
  {
    const wood=mulberry32(23582367), shoots=mulberry32(21962245);
    const point=(a:number,c:number,y:number)=>{
      const [x,z]=toWorld(gardenFrame,a,c);
      return new THREE.Vector3(x,y,z);
    };
    const limb=(knots:[number,number,number,number][])=>{
      eastBranch(knots.map(([a,c,y,r])=>{
        const [u,v]=toLocal(WALK,...toWorld(gardenFrame,a,c));
        return [u,v,y,r];
      }),trainedWood);
      const [a,c,y]=knots[knots.length-1];
      return point(a,c,y);
    };
    const stem=(p:THREE.Vector3,q:THREE.Vector3,r:number,t:number)=>
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,t,trainedWood);
    // Ground here is level zero. The gate's .45 m rise ends before
    // this strip. Both leaders grow on the patio side of the coping.
    limb([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],
      [-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);
    const left=limb([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]);
    const right=limb([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]);
    const high=limb([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]);
    const arms:[THREE.Vector3,number,number,number][]=[
      [left,-.862,.51,2.72],[left,-.96,.73,2.98],[left,-1.18,.64,3.18],
      [left,-1.29,.91,2.92],[left,-1.33,.37,3.14],
      [high,-1.13,1.09,3.22],[high,-1.39,.82,3.435],[high,-1.63,.51,3.43],
      [high,-1.71,1.10,3.16],[high,-1.89,.81,3.448],
      [right,-1.66,.56,2.81],[right,-1.93,.42,3.15],[right,-2.18,.59,3.01],
      [right,-2.12,.88,3.31],[right,-2.02,1.09,2.94],
      [right,-1.99,.56,2.76],[left,-1.21,.65,2.635],[high,-1.66,.69,3.2],
      [right,-1.99,.59,3.30],
    ];
    const bud=new THREE.Vector3();
    for(const [base,a,c,y] of arms){
      const joint=point(a,c,y);
      stem(base,joint,range(wood,.009,.015),.006);
      for(let j=0;j<12;j++){
        const yaw=j*2.4+range(wood,-.44,.44);
        const span=range(wood,.072,.213);
        const start=base.clone().lerp(joint,range(wood,.26,.98));
        const height=y+range(wood,-.12,.186);
        // Keep all low foliage behind the 2.865 m return even in wind.
        const depth=Math.max(Math.min(height,start.y)<2.98 ? .444 : .22,c+span*Math.cos(yaw));
        const tip=point(a+span*Math.sin(yaw),depth,height);
        stem(start,tip,.004,.002);
        const sun=THREE.MathUtils.smoothstep(height,2.68,3.49);
        const count=Math.round(42*D);
        for(let k=0;k<count;k++){
          const t=Math.sqrt((k+shoots())/count);
          bud.lerpVectors(start,tip,t);
          const fresh=sun*t;
          const colour=green(shoots,shoots()<.39+.61*fresh ? 2 : 1)
            .multiplyScalar(range(shoots,.73,1.48)+fresh*1.17);
          colour.r*=1.05+.51*fresh;
          place(leafS,bud.x,bud.y,bud.z,range(shoots,.38,2.65)-.29*fresh,
            yaw+2.4*k,shoots()*6.28,range(shoots,.05,.091),colour);
        }
      }
    }
    // IMG_2196/2287. The return hides low growth on the patio side.
    // Take a lateral over the coping before it bends down beside the
    // lamp. The hidden bend, twig lengths and depth are provisional.
    const bend=point(-1.64,.36,3.124), lip=point(-1.48,-.05,3.018);
    const fork=point(-1.454,-.247,2.862);
    stem(high,bend,.014,.011);
    stem(bend,lip,.011,.009);
    stem(lip,fork,.009,.008);
    const twigs=mulberry32(21962248);
    for(const [a,c,y,reach] of [[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],
      [-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],
      [-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){
      const joint=point(a,c,y);
      stem(fork,joint,.007,.004);
      for(let j=0;j<7;j++){
        const angle=2.4*j;
        const start=fork.clone().lerp(joint,range(twigs,.31,.98));
        const tip=point(a+reach*Math.cos(angle),c+.038*Math.sin(angle),
          y+range(twigs,-.107,.073));
        stem(start,tip,.003,.0015);
        const count=Math.round(34*D);
        for(let k=0;k<count;k++){
          bud.lerpVectors(start,tip,Math.sqrt((k+twigs())/count));
          const colour=green(twigs,twigs()<.39 ? 2 : 1).multiplyScalar(range(twigs,.73,1.48));
          place(leafS,bud.x,bud.y,bud.z,range(twigs,.87,2.73),angle+k*2.4,twigs()*6.28,
            range(twigs,.043,.079),colour);
        }
      }
    }
  }

  // IMG_2196/2287. A woody leader rises behind the blue shrub,
  // then trails across the cap. Provisional fork heights, droop
  // and colour. Keep the opening and its plaster moulding clear.
  {
    const twig=mulberry32(21962287), petals=mulberry32(22872197);
    const joint=(s:number,y:number,out:number) => {
      const [x,z]=toWorld(gardenFrame,s,-out);
      return new THREE.Vector3(x,y,z);
    };
    const stem=(p:THREE.Vector3,q:THREE.Vector3,r:number,t:number) =>
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,t);
    const root=joint(1.13,.31,.34), fork=joint(1.19,1.39,.27);
    const low=joint(1.04,1.67,.236), high=joint(.82,2.08,.268);
    stem(root,fork,.032,.022);
    stem(fork,low,.022,.016);
    stem(low,high,.016,.011);
    const arms: [THREE.Vector3,P2[]][] = [
      [high,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],
      [high,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],
      [low,[[.81,1.92],[.69,1.86],[.65,1.61]]],
      [fork,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],
      // IMG_2196. Provisional trailing sprays flank the left jamb,
      // with a second airy lateral continuing across the cap.
      [high,[[.66,2.21],[.565,2.06],[.57,1.90],[.61,1.76]]],
      [high,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],
      [low,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]],
    ];
    for (const [start,arm] of arms) {
      let p=start;
      for (const [i,[s,y]] of arm.entries()) {
        const q=joint(s,y,range(twig,.295,.359));
        stem(p,q,.011-.0015*i,.009-.0014*i);
        const n=y>2.3 ? 10 : 4;
        for(let j=0;j<n;j++) {
          const knot=p.clone().lerp(q,(j+.5)/n);
          const tip=joint(s+range(twig,-.018,.098),y+range(twig,Math.abs(s)<.46 ? -.01 : -.075,.132),
            range(twig,.326,.459));
          stem(knot,tip,.004,.0018);
          const bud=new THREE.Vector3();
          for(let k=0;k<Math.round(9*D);k++) {
            bud.lerpVectors(knot,tip,petals());
            place(leafS,bud.x,bud.y,bud.z,range(petals,.42,2.41),k*2.4,petals()*6.28,
              range(petals,.048,.103),green(petals,1));
          }
          if(j%4===0) continue;
          const colour=magenta(petals);
          for(let k=0;k<Math.round(13*D);k++){
            bud.lerpVectors(knot,tip,range(petals,.42,1));
            place(bractS,bud.x,bud.y,bud.z,petals()*6,petals()*6,petals()*6,
              range(petals,.027,.059),colour.clone().multiplyScalar(range(petals,.65,1.34)));
          }
        }
        p=q;
      }
    }
    // A green fan behind and between the pink tips, with an uneven
    // lower edge over the coping. Provisional spread from IMG_2196.
    const fan=mulberry32(228741), foliage=mulberry32(219641);
    const canes: [THREE.Vector3,P2[]][] = [
      [high,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],
        [-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],
      [high,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],
      [low,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],
      // Offset laterals fill the space between the high arms.
      // Keep the sprays low over the cap beneath the upper casements.
      [low,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],
      [high,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],
        [.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],
      [high,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],
      [high,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]],
    ];
    for(const [start,cane] of canes){
      let p=start;
      for(const [s,y] of cane){
        const q=joint(s,y,range(fan,.355,.452));
        stem(p,q,p===start ? .016 : .01,.007);
        for(let j=0;j<8;j++){
          const base=p.clone().lerp(q,(j+.5)/8);
          const [a]=toLocal(gardenFrame,base.x,base.z);
          const lift=range(fan,-.132,.205);
          const tip=joint(a+range(fan,-.094,.094),
            Math.max(Math.abs(a)<.6 ? 2.56 : 0,base.y+lift),range(fan,.367,.592));
          stem(base,tip,.004,.0015);
          const bud=new THREE.Vector3();
          for(let k=0;k<Math.round(24*D);k++){
            bud.lerpVectors(base,tip,foliage());
            place(leafS,bud.x,bud.y,bud.z,range(foliage,.32,2.7),k*2.4,foliage()*6,
              range(foliage,.046,.091),green(foliage).multiplyScalar(range(foliage,.86,1.72)));
          }
          if(fan()<.17) for(let k=0;k<6;k++){
            bud.lerpVectors(base,tip,range(foliage,.7,1));
            place(bractS,bud.x,bud.y,bud.z,foliage()*6,foliage()*6,foliage()*6,
              range(foliage,.026,.051),magenta(foliage));
          }
        }
        p=q;
      }
    }
  }

  // IMG_2196/2287. The plumbago left of the door fills the long
  // return under the magenta climber. Provisional uneven pruning,
  // stem spread and scattered pale blue flower heads.
  {
    const plume = mulberry32(22872196);
    const bush = new THREE.IcosahedronGeometry(1,7);
    const pos = bush.getAttribute("position");
    const clip = (t: number) => Math.sign(t)*Math.pow(Math.abs(t),.58);
    for (let i=0;i<pos.count;i++) {
      const u=pos.getX(i), v=pos.getY(i), w=pos.getZ(i);
      const sway=.014*Math.sin(13*u+9*w+8*v);
      const d=clip(v);
      // Keep the base within the soil. Reach towards the jamb only
      // above the lip, with the outer sprays clear of the treads.
      const rise=.068*Math.sin(5*u+1.7*w)+.044*Math.cos(8*w-3*u);
      const y=.86+.545*d+(.5+.5*d)*rise;
      const flare=THREE.MathUtils.smoothstep(d,-.96,-.08);
      // The ramp planting begins .20 m beyond the end of the soil.
      // Let the downhill branches overlap its flank above the return.
      const spread=THREE.MathUtils.smoothstep(y,.427,.62);
      const join=spread*THREE.MathUtils.smoothstep(u,-.14,.75);
      const a=1.145+.125*flare+clip(u)*(.47+.111*flare+sway-.055*d*d)
        +join*(.269-.062*d+.026*Math.cos(8*w+4*v));
      const c=-.56-.04*flare+clip(w)*(.291+.024*flare+sway-.052*d*d)
        -spread*(.042+.029*Math.max(0,-w))-.026*join;
      const [x,z]=toWorld(gardenFrame,a,c);
      pos.setXYZ(i,x,y,z);
    }
    bush.computeVertexNormals();
    cores.push(bush);
    const p=new THREE.Vector3(), q=new THREE.Vector3();
    const sample = (seed: Rng) => {
      const k=3*Math.floor(seed()*pos.count/3);
      p.fromBufferAttribute(pos,k).lerp(q.fromBufferAttribute(pos,k+1),seed());
      p.lerp(q.fromBufferAttribute(pos,k+2),1-Math.sqrt(seed()));
    };
    for(let i=0;i<Math.round(4900*D);i++) {
      sample(plume);
      if(p.y<.522) continue;
      const light=THREE.MathUtils.smoothstep(p.y,.34,1.4);
      const tone=green(plume,2).multiplyScalar(range(plume,.75,1.46)+light*.69);
      place(leafS,p.x,p.y,p.z,range(plume,.12,2.36),i*2.4,plume()*6.28,
        range(plume,.052,.082),tone);
    }
    // Short leafy stems at the soil edge soften the shadow beneath
    // the plumbago. Keep the rounded stair return open at its foot.
    const skirt=mulberry32(22872143);
    for(let i=0;i<38;i++){
      const a=.783+.835*(i+skirt())/38;
      const reach=.303*THREE.MathUtils.smoothstep(a,1.4,1.61);
      const [x,z]=toWorld(gardenFrame,a,range(skirt,-.909,-.849));
      const [u,v]=toWorld(gardenFrame,a+reach+range(skirt,-.07,.117),range(skirt,-.995,-.944));
      const y=range(skirt,.524,.736);
      const mid=.471;
      trunk(x,.349,z,x,mid,z,.006,.004);
      trunk(x,mid,z,u,y,v,.004,.002);
      for(let j=0;j<Math.round(37*D);j++){
        const t=skirt();
        const colour=green(skirt,skirt()<.44 ? 2 : 0).multiplyScalar(range(skirt,.82,1.51));
        place(hedgeS,x+t*(u-x),mid+t*(y-mid),z+t*(v-z),range(skirt,.31,2.24),j*2.4,
          skirt()*6,Math.min(.82*(mid+t*(y-mid)-.425),range(skirt,.043,.079)),colour);
      }
    }
    // IMG_2540. Fine clipped olive tips on the short return. The
    // provisional flowering band faces the door landing (IMG_2196).
    // Keep the same sequence of draws for each successive stalk.
    const tip=mulberry32(25402196);
    const fringe=mulberry32(21962286);
    for(let i=0;i<340;i++){
      sample(fringe);
      const [a,c]=toLocal(gardenFrame,p.x,p.z);
      if (p.y<.76 || a>.89 || c>-.51) continue;
      const [x,z]=toWorld(gardenFrame,Math.max(.592,a-range(fringe,.08,.175)),c-.066);
      const y=p.y+range(fringe,-.018,.131);
      trunk(p.x,p.y,p.z,x,y,z,.005,.002);
      for(let j=0;j<Math.round(15*D);j++) {
        const t=fringe();
        place(hedgeS,p.x+(x-p.x)*t,p.y+(y-p.y)*t,p.z+(z-p.z)*t,
          range(fringe,.27,2.1),j*2.4,fringe()*6,range(fringe,.045,.073),green(fringe,2));
      }
      if (i%2) for(let j=0;j<5;j++) place(hedgeS,x,y,z,fringe()*6,j*2.4,fringe()*6,
        range(fringe,.023,.045),green(tip,2));
    }
    const bloom=mulberry32(21962327);
    for(let i=0;i<192;i++) {
      sample(bloom);
      const [a,c]=toLocal(gardenFrame,p.x,p.z);
      if(p.y<.55 || (c>-.77 && p.y<1.25)) continue;
      const [x,z]=toWorld(gardenFrame,a+range(bloom,-.024,.024),Math.max(-1.023,c-(c<-.77 ? .044 : .016)));
      const y=p.y+range(bloom,.012,.061);
      trunk(p.x,p.y,p.z,x,y,z,.004,.002);
      const n=3+Math.floor(bloom()*4);
      const flowering=c<-.83 && a>.89 && y>.77 && y<1.24 && (a>1.58 || i%2===0);
      // IMG_2196. Provisional upper buds on two short sprays, with
      // the clipped return kept olive (IMG_2540). Tint the existing
      // terminal blades to keep their attachments and fine silhouette.
      const buds=(Math.abs(a-.85)<.035 && y>1.30 && y<1.40 && c>-.86 && c<-.68)
        || (Math.abs(a-1.71)<.08 && y>1.37 && c>-.80 && c<-.71);
      for(let j=0;j<n;j++){
        const tint=range(bloom,.68,1.25);
        const colour=flowering ? new THREE.Color(.49*tint,.63*tint,.99*tint)
          : green(tip,2).multiplyScalar(tint);
        if(buds) colour.setRGB(.42*tint,.56*tint,.95*tint);
        place(flowering ? flowerS : hedgeS,x,y,z,range(bloom,.15,2.45),j*2.4+i,bloom()*6.28,
          range(bloom,.021,.044),colour);
      }
    }
    // IMG_2287. Lower sprays bend out towards the lane in loose groups.
    // Provisional head centres (along, height) leave pockets of foliage.
    // Root each shoot on the actual face, clear of the rounded stair rim.
    const spray=mulberry32(22872146);
    const cast=new THREE.Ray(), face=new THREE.Triangle();
    cast.direction.set(gardenFrame.cx,0,gardenFrame.cz);
    for(const [a,y] of [[1.84,.60],[1.79,.70],[1.57,.89],[1.41,1.06],[1.32,1.19],
      [1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){
      const [x,z]=toWorld(gardenFrame,a+range(spray,-.036,.051),-1.12);
      cast.origin.set(x,y-.052,z);
      let distance=Infinity;
      for(let k=0;k<pos.count;k+=3){
        face.setFromAttributeAndIndices(pos,k,k+1,k+2);
        if(cast.intersectTriangle(face.a,face.b,face.c,false,q))
          distance=Math.min(distance,q.distanceTo(cast.origin));
      }
      if(!Number.isFinite(distance)) continue;
      cast.at(distance,p);
      const [u,v]=toWorld(gardenFrame,a,range(spray,-1.026,-1.011));
      trunk(p.x,p.y,p.z,u,y,v,.0038,.002);
      for(let j=0;j<8;j++){
        const t=(j+spray())*.096;
        const shade=green(spray,2).multiplyScalar(range(spray,.83,1.38));
        place(hedgeS,p.x+t*(u-p.x),p.y+t*(y-p.y),p.z+t*(v-p.z),
          range(spray,.33,2.18),j*2.4,spray()*6,range(spray,.029,.046),shade);
      }
      const petals=4+Math.floor(4*spray());
      for(let j=0;j<petals;j++){
        const angle=2.4*j, radius=.025*Math.sqrt(j/petals);
        const [fx,fz]=toWorld(gardenFrame,a+radius*Math.cos(angle),-1.036);
        const fy=y+radius*Math.sin(angle);
        trunk(u,y,v,fx,fy,fz,.0016,.001);
        const tint=range(spray,.89,1.38);
        place(flowerS,fx,fy,fz,range(spray,.69,1.84),range(spray,-.43,1.44),angle,
          range(spray,.016,.027),new THREE.Color(.46*tint,.61*tint,1.04*tint));
      }
    }
  }

  // IMG_2196 and 2287. Right of the raised garden door, a clipped
  // yellow-green shrub grows above the existing lower sprays. Heights,
  // taper and sparse copper tips are provisional. Keep its own stream.
  {
    const frame = gardenFrame;
    const shoots = mulberry32(21962287), tips=mulberry32(2287591);
    const bush = new THREE.IcosahedronGeometry(1,4);
    const pos = bush.getAttribute("position");
    const clip = (t: number) => Math.sign(t)*Math.pow(Math.abs(t),.66);
    for (let i=0;i<pos.count;i++) {
      const u=pos.getX(i), v=pos.getY(i), w=pos.getZ(i);
      const wave=.018*Math.sin(7*u+9*w+5*v);
      const taper=1-.24*THREE.MathUtils.smoothstep(v,-.36,.91);
      const [x,z]=toWorld(frame,-1-.035*v+clip(u)*(.251+wave)*taper,
        -.43+clip(w)*(.134+wave)*taper);
      pos.setXYZ(i,x,.815+clip(v)*(.462+wave)-.044*u+.028*w,z);
    }
    bush.computeVertexNormals();
    cores.push(bush);
    // Hide the interior behind overlapping leaf pairs on the exposed
    // faces. Base each pair on the real triangle and fan it tangentially
    // with a small outward lift, retaining open soil under the lower rim.
    const normal=bush.getAttribute("normal");
    const root=new THREE.Vector3(), q=new THREE.Vector3(), out=new THREE.Vector3();
    const side=new THREE.Vector3(), blade=new THREE.Vector3(), across=new THREE.Vector3();
    const pose=new THREE.Matrix4();
    // The clipped equator stretches over far more area than the ends.
    // Sample by area so the middle doesn't expose a dark belt of core.
    const face=new THREE.Triangle();
    for(let k=0;k<pos.count;k+=3){
      face.setFromAttributeAndIndices(pos,k,k+1,k+2);
      out.fromBufferAttribute(normal,k);
      const towardLane=-out.x*frame.cx-out.z*frame.cz;
      const exposure=.18+.82*THREE.MathUtils.smoothstep(towardLane,-.45,.68);
      const pairs=Math.floor(face.getArea()*exposure*2950*Math.sqrt(D)+shoots());
      for(let i=0;i<pairs;i++){
        root.lerpVectors(face.a,face.b,shoots()).lerp(face.c,1-Math.sqrt(shoots()));
        if(root.y < .458) continue;
        side.set(0,1,0);
        if(Math.abs(out.y)>.94) side.set(1,0,0);
        side.cross(out).normalize().applyAxisAngle(out,shoots()*Math.PI);
        // IMG_2196. Pale tips occur in small sprays over a shaded
        // olive interior. Vary neighbouring nodes together across each
        // face, keeping the low leaves smaller inside the planter.
        const tip=THREE.MathUtils.smoothstep(root.y+range(shoots,-.108,.108),.68,1.32);
        const flush=THREE.MathUtils.smoothstep(.55*out.y+.36*towardLane+range(tips,-.42,.42),-.25,.93);
        const tone=green(shoots,2).multiplyScalar(range(shoots,.58,1.12)+.72*flush+.19*tip);
        tone.r*=1.08+.34*flush;
        tone.b*=.61;
        if (root.y>1.17 && shoots()<.1) tone.setRGB(.37,.13,.036);
        for(const sign of [-1,1]){
          blade.copy(side).multiplyScalar(sign).applyAxisAngle(out,range(tips,-.51,.51))
            .addScaledVector(out,range(shoots,.26,1.08));
          blade.y+=range(shoots,-.27,.31)+.54*tip;
          blade.normalize();
          across.crossVectors(blade,out).normalize().applyAxisAngle(blade,range(shoots,-.78,.78));
          pose.makeBasis(across,blade,q.crossVectors(across,blade));
          const length=range(shoots,.03,.051+.007*tip)*(.93+.18*flush)
            *THREE.MathUtils.smoothstep(root.y,.39,.49);
          pose.scale(q.set(length*range(tips,.68,1.05),length,length)).setPosition(root);
          hedgeS.add(pose,tone.clone().multiplyScalar(range(shoots,.64,1.26)));
        }
      }
    }
  }

  // Middle pool front patios (areas/MP1/patioPlan.ts). Last, so earlier planting keeps its random draws.
  const westTip: P2 = [-138.08,90.62], westBend: P2 = [-137.92,92.25];
  hedgeRow(...westTip,...westBend,1.44,.8,0,0,true);
  for (const h of patioHedges) hedgeRow(...h.from, ...h.to, h.height, h.depth);
  for (const { at: [x, z], radius, height } of patioShrubs) {
    const tiers = Math.max(2, Math.round((height - radius) / (radius * 0.4)));
    for (let k = 0; k < tiers; k++) leafBall(x, radius * 0.8 + ((height - radius * 1.65) * k) / (tiers - 1), z, radius * (0.88 + 0.12 * Math.sin((Math.PI * (k + 0.6)) / tiers)), 230, 0, leafS, 0.085);
    obstacles.push({ x, z, r: radius * 0.8 });
  }
  for (const t of patioTrees) if (t.pollard) tree(...t.at, t.height, t.crown, true); else featheryTree(...t.at, t.height, t.crown, t.lean);
  for (const h of gateHedges) hedgeRow(...h.from, ...h.to, h.height, h.depth);
  // Climbers on the traced west fronts, replacing the generated ones above.
  const climb = (vines: (Pick<typeof westVines[number], "path" | "out" | "spread" | "leaves" | "pink"> & { stem?: number })[], vine: () => number) => {
  for (const v of vines) {
    const line = new THREE.CatmullRomCurve3(v.path.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < 12; i++) {
      const a = line.getPoint(i / 12), b = line.getPoint((i + 1) / 12);
      const thick = v.stem ?? 1;
      trunk(a.x, a.y, a.z, b.x, b.y, b.z, (0.03 - i * 0.0018) * thick, (0.0282 - i * 0.0018) * thick);
    }
    const [nx, nz] = v.out;
    for (let i = 0; i < v.leaves * D; i++) {
      // clumps along the stem, thinner at its foot and edges
      const t = Math.pow(vine(), 0.75), c = line.getPoint(t), turn = vine() * Math.PI * 2, r = v.spread * Math.sqrt(vine()) * (0.65 + 0.35 * Math.sin(t * 23));
      const along = Math.cos(turn) * r, off = vine() * Math.min(0.42, v.spread * 0.7);
      const x = c.x - nz * along + nx * off, y = c.y + Math.sin(turn) * r, z = c.z + nx * along + nz * off;
      if (y < 0.55) continue;
      if (vine() < v.pink) place(bractS, x, y, z, vine() * 6, vine() * 6, vine() * 6, range(vine, 0.05, 0.08), magenta(vine));
      else place(leafS, x, y, z, vine() * 6, vine() * 6, vine() * 6, range(vine, 0.1, 0.16), green(vine));
    }
  }
  };
  climb(westVines, mulberry32(2680));

  // IMG_2206 x800–1050 and IMG_2204 x405–825. Young olive tips
  // rise unevenly out of the existing clipped bank. Leave the flight
  // open and put taller stems only at the two recorded oleanders.
  // Append the extra leaves here so earlier plants keep their IDs.
  {
    const wood=mulberry32(220654), leaves=mulberry32(220454);
    const shoot=(p:THREE.Vector3,q:THREE.Vector3,r:number) => {
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,r*.50);
      return q;
    };
    const bud=new THREE.Vector3();
    const spray=(p:THREE.Vector3,q:THREE.Vector3,bloom=false,light=1) => {
      shoot(p,q,.004);
      const angle=leaves()*Math.PI*2;
      const nodes=Math.ceil(5*Math.sqrt(D));
      for(let i=0;i<nodes;i++) {
        bud.lerpVectors(p,q,(i+.55)/nodes);
        for(let k=0;k<3;k++) {
          const tint=green(leaves,2).multiplyScalar(light*range(leaves,.86,1.48));
          tint.r*=1.18;
          place(leafS,bud.x,bud.y,bud.z,range(leaves,.51,1.83),
            angle+2.094*k+1.04*i,range(leaves,-.54,.54),range(leaves,.075,.138),tint);
        }
      }
      if(bloom) {
        const red=new THREE.Color(.85,.046,.068);
        for(let i=0;i<4;i++) {
          bud.lerpVectors(p,q,1.-.053*i);
          place(flowerS,bud.x,bud.y,bud.z,range(leaves,.4,1.6),angle+2.4*i,.18,
            range(leaves,.023,.035),red.clone().multiplyScalar(range(leaves,.81,1.25)));
        }
      }
    };
    const {inset,height=.9}=westPlanting;
    for (const i of westPlanting.edges) {
      const {len,point}=westEdges[i];
      // The branches emerge from the opaque hedge core. Keep the
      // raised cheek and handrail ends free of even the outer tips.
      const end=len-(i===2 ? .70 : i===8 ? 1.06 : .18);
      for(let s=i===4 ? .70 : .25;s<end;s+=range(wood,.12,.28)) {
        const [x,z]=point(s,inset+range(wood,-.16,.16));
        const p=new THREE.Vector3(x,westPatioY+height-.17,z);
        // The pass 8 west pan showed a stripe of plaster below high
        // shoots. Distribute half of each spray down its own cane. The
        // shaded leaves bridge the clipped core and the sunlit tips.
        // IMG_2204 x670–755. The growth below the shade dips between
        // two bushes. Keep the recorded core and shorten only new wood.
        const gap=i===6 ? len-s : i===7 ? s : 2;
        const growth=.27+.73*THREE.MathUtils.smoothstep(gap,.17,.98);
        const lift=(i===2 && s>.52 ? .26 : .15)*wood();
        const q=shoot(p,p.clone().add(new THREE.Vector3(.03,(.16+lift)*growth,.01)),.009);
        for(let j=0;j<6;j++) {
          const a=j*2.4+s, low=j%2===0;
          const base=low ? p.clone().lerp(q,.26+.1*j) : q;
          const tip=base.clone().add(new THREE.Vector3(.13*Math.cos(a),
            (range(wood,.04,.19)+(low ? .06 : 0))*growth,.13*Math.sin(a)));
          spray(base,tip,false,low ? .66 : .93);
        }
      }
    }
    for(const shrub of poolFronts.shrubs) {
      if(shrub.kind!=="oleander") continue;
      const [x,z]=shrub.at, size=shrub.scale!;
      const root=new THREE.Vector3(x,westPatioY-.02,z);
      // The photo establishes taller flowering crowns, not individual
      // branch lengths. Scale the estimated spread with the source.
      for(let j=0;j<11;j++) {
        const a=j*2.4;
        const w=size*range(wood,.06,.36);
        const joint=shoot(root,new THREE.Vector3(x+w*Math.cos(a),
          westPatioY+size*range(wood,.89,1.33),z+w*Math.sin(a)),.017);
        foliageMass(joint.x,joint.y,joint.z,.16*size,1.15);
        for(let k=0;k<12;k++) {
          const t=a+k*2.4;
          const r=size*range(wood,.09,.27);
          const tip=joint.clone().add(new THREE.Vector3(r*Math.cos(t),
            size*range(wood,.05,.30),r*Math.sin(t)));
          spray(joint,tip,wood()<.14);
        }
      }
    }
    // IMG_2206 x1010–1060. The clipped bank rounds off just beside
    // the cheek. Fill the exposed ends from within each existing core,
    // keeping even the outer leaves behind the white cap.
    for(const edge of [2,4]) {
      const {point,len}=westEdges[edge];
      const tip=mulberry32(220600+edge);
      const stem=(d:number,c:number,y:number) => {
        const [x,z]=point(edge===2 ? len-d : d,inset+c);
        return new THREE.Vector3(x,westPatioY+y,z);
      };
      for(let i=0;i<15;i++) {
        const a=i*2.4;
        const h=.20+.046*i;
        const q=shoot(stem(.62,0,h-.09),stem(.50,.14*Math.sin(a),h+.052),.008);
        for(let j=0;j<6;j++) {
          const y=h+range(tip,.08,.23);
          spray(q,stem(range(tip,.43,.55),range(tip,-.21,.21),y));
        }
      }
    }
  }

  // IMG_2204 x405–825 and IMG_2206 x800–1050. Sparse, weighted
  // shoots interrupt the line of the cap. Each forks from the planted
  // core and bends outside the lip before dropping over the plaster.
  // Keep this extra growth after the older batches to preserve wind IDs.
  {
    const rng=mulberry32(22060409), blades=mulberry32(22060410);
    const at=(edge:number,s:number,d:number,h:number) => {
      const [x,z]=westEdges[edge].point(s,d);
      return new THREE.Vector3(x,westPatioY+h,z);
    };
    const cane=(a:THREE.Vector3,b:THREE.Vector3,r:number) => {
      trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,r*.65);
      return b;
    };
    const red=new THREE.Color(.75,.031,.038);
    const blue=new THREE.Color(.51,.57,.96);
    // Pin the leaf bases and flower centres to the actual twig.
    const twig=(a:THREE.Vector3,b:THREE.Vector3,yaw:number,tilt:number,bloom?:THREE.Color) => {
      cane(a,b,.0045);
      const nodes=Math.ceil(5*Math.sqrt(D)), node=new THREE.Vector3();
      const tint=green(blades,blades()<.55 ? 2 : 1).multiplyScalar(range(blades,.79,1.46));
      tint.r*=1.31;
      tint.g*=.77;
      for(let i=0;i<nodes;i++){
        node.lerpVectors(a,b,(i+.7)/nodes);
        for(const side of [-1,1])
          place(hedgeS,node.x,node.y,node.z,tilt+range(blades,-.46,.46),
            yaw+side*range(blades,.31,1.22),range(blades,-.55,.55),range(blades,.068,.099),
            tint.clone().multiplyScalar(range(blades,.83,1.32)));
        if(bloom && i>=nodes-3)
          place(flowerS,node.x,node.y,node.z,range(blades,.64,1.66),
            yaw+range(blades,-1.3,1.3),i*1.4,range(blades,.025,.046),bloom);
      }
    };
    // Keep most of the coping exposed (IMG_2204). Several low shoots
    // share one pocket, with only the heaviest stems hanging below it.
    // [edge, distance along that face, height of terminal above cap].
    for(const [i,s,tip] of [
      [0,.49,.07],[0,.65,.04],[1,1.52,.10],[2,.44,.012],[2,.66,.07],
      [4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],
      [6,1.23,.055],[7,1.73,.10],[7,1.96,.041],[8,.38,.135]
    ]) {
      const {dx,dz}=westEdges[i];
      const yaw=Math.atan2(-dz,dx);
      const root=at(i,s,.43,range(rng,.27,.51));
      const joint=cane(root,at(i,s,.075,range(rng,.213,.285)),.011);
      const drift=range(rng,-.074,.074);
      const elbow=cane(joint,at(i,s+drift,-.104,.182),.008);
      for(const side of [-1,0,1]){
        const u=s+drift+side*range(rng,.062,.126);
        const h=.06+tip+(side===0 ? 0 : range(rng,.015,.074));
        twig(elbow,at(i,u,-.15,h),yaw+side*.75,range(rng,1.43,2.46)+(.075-tip)*4);
      }
    }

    // IMG_2206 x1125–1200. Reinforce the first registered oleander
    // beside the flight. Unequal woody leaders carry olive whorls and
    // scattered red umbels above the clipped bank. The height and lean
    // are estimated from the lower shutters, not a second viewpoint.
    const oleander=poolFronts.shrubs.find(s=>s.id==="np-terrace-oleander-1")!;
    const [ox,oz]=oleander.at;
    const bush=mulberry32(22061125);
    const root=new THREE.Vector3(ox,westPatioY-.02,oz);
    for(let i=0;i<11;i++){
      const az=i*2.4;
      const radius=range(bush,.10,.355), h=range(bush,1.31,1.87);
      const node=(r:number,y:number)=>new THREE.Vector3(ox+r*Math.cos(az),westPatioY+y,oz+r*Math.sin(az));
      const knee=cane(root,node(radius*.45,.79),.023);
      const joint=cane(knee,node(radius,h-.30),.015);
      const top=cane(joint,node(radius*.91,h),.009);
      for(let j=0;j<12;j++){
        const p=joint.clone().lerp(top,j/11);
        const angle=az+j*2.4;
        const reach=range(bush,.10,.207);
        const q=p.clone().add(new THREE.Vector3(reach*Math.cos(angle),
          range(bush,.033,.208),reach*Math.sin(angle)));
        twig(p,q,Math.PI/2-angle,range(bush,.46,1.53),j>5 && bush()<.26 ? red : undefined);
      }
    }

    // IMG_2206 x960–1100. A pale blue flowering climber grows up the
    // return to the left of the gallery, then trains under the soffit.
    // Estimate its extent within the 2.26 m clearance below the deck.
    const wall=westEdges[16], yaw=Math.atan2(wall.dz,-wall.dx);
    const branch=(s:number,h:number,d=.32)=>at(16,wall.len+s,d,h);
    // Branches emerge at unequal heights and fork towards the sky.
    // Keep the outer shoots within the checked envelope of the return.
    let axis=branch(.37,-.02);
    const spray=mulberry32(22060438);
    for(let i=1;i<=11;i++){
      const h=1.91*(i+range(spray,-.23,.16))/11;
      const last=axis;
      axis=cane(last,branch(.37+.063*Math.sin(i*1.6),h),.026-.0014*i);
      for(let j=0;j<5;j++){
        const a=(i*5+j)*2.4, spread=range(spray,.68,1.);
        const bud=last.clone().lerp(axis,range(spray,.08,.97));
        const u=.37+.215*spread*Math.cos(a), d=.39+.133*spread*Math.sin(a);
        const y=Math.min(1.95,bud.y-westPatioY+range(spray,.06,.26));
        const fork=branch(u,y,d);
        twig(bud,fork,yaw+a,.81);
        for(const side of [-1,1]){
          const end=branch(u+side*range(spray,.036,.084),
            Math.min(2.04,y+range(spray,-.075,.174)),d+range(spray,-.035,.047));
          twig(fork,end,yaw+a+side*.83,range(spray,.48,1.88),i>3 && spray()<.44 ? blue : undefined);
        }
      }
    }
    for(let i=1;i<=9;i++){
      const s=.37-.16*i;
      axis=cane(axis,branch(s,2.025+.024*Math.sin(i)),.011);
      for(let j=0;j<5;j++){
        const end=branch(s+range(rng,-.11,.08),range(rng,1.78,2.04),range(rng,.285,.47));
        twig(axis,end,yaw+range(rng,-1.51,1.51),2.16,rng()<.24 ? blue : undefined);
      }
    }

    // IMG_2206 x960–1030. The blue-white flowers sit on a broad
    // leafy bank at the base of the vine. Estimate interlocking lobes
    // within the strip between the chair backs and the gallery knees.
    // Each stem runs from the soil through the core to the outer tips.
    const plumbago=mulberry32(22060960), petals=mulberry32(22060961);
    const base=branch(.54,-.025,.59);
    const white=new THREE.Color(.93,.92,.92);
    for(const [u,h,d,r] of [
      [.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],
      [.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],
      [.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],
      [.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]
    ]){
      const centre=cane(base,branch(u,h,d),.012+.018*r);
      // Asymmetric fans on oblique and upright stems avoid a column
      // of spherical clips. Each outer floret faces away from its cane.
      foliageMass(centre.x,centre.y,centre.z,r*.72,1.23);
      const lean=range(plumbago,-.087,.085);
      for(let i=0;i<17;i++){
        const a=i*2.4+h*7, y=range(plumbago,-.6,1);
        const spread=r*Math.sqrt(1-y*y)*range(plumbago,1.04,1.38);
        const end=branch(u+spread*Math.cos(a)+lean*y,h+r*y*1.38,d+spread*Math.sin(a));
        const bloom=h>.36 && plumbago()<(h>1?.64:.29);
        twig(centre,end,yaw+a,range(plumbago,.48,1.54),
          bloom ? (plumbago()<.35 ? white : blue) : undefined);
        // The earlier heads were hidden inside the clipping mass.
        // Place a few five-petal florets at the tips of small stalks.
        // Keep each cluster inside the terminal leaf's swept radius.
        if (bloom && y>-.35) {
          const axis=end.clone().sub(centre).normalize();
          const size=petals()<.42 ? 4 : 2;
          for(let k=0;k<size;k++) {
            const az=a+k*2.4;
            const head=end.clone().addScaledVector(axis,range(petals,.024,.041));
            head.x+=.021*Math.cos(az);
            head.z+=.021*Math.sin(az);
            head.y+=range(petals,-.012,.012);
            cane(end,head,.0018);
            place(flowerS,head.x,head.y,head.z,range(petals,.62,1.63),
              az,range(petals,-.55,.55),range(petals,.028,.042),petals()<.49 ? white : blue);
          }
        }
      }
    }

    // IMG_2204 x585–670 and x770–850. Keep growth up both sides
    // of the blue fabric narrow. Only the higher forks lean over it.
    // The green shoots link the lower leaves to the magenta crowns.
    const tie=mulberry32(22040670);
    for(const {joint,side,node} of shadeShoots){
      const across=joint.y>3.81, below=joint.y<2.87;
      const seat=side<0 ? .024 : -.114;
      const fork=cane(joint,node(seat,joint.y+.063,.28),.013);
      // The striped fabric reaches 3.63 m at the cassette. Fold new
      // foliage over the rail-free side margins at the shoulders,
      // leaving the narrow supports intact only at fabric height.
      if(across || below){
        const axis=cane(fork,node(.16,joint.y+.034,.47),.009);
        const radius=across ? .134 : .107;
        foliageMass(axis.x,axis.y,axis.z,radius,.92);
        for(let i=0;i<19;i++){
          const a=i*2.4;
          const tip=node(.21+.162*Math.cos(a),joint.y+range(tie,-.034,.144),.52+.172*Math.sin(a));
          twig(axis,tip,a,range(tie,.5,1.79));
        }
      }
      for(let k=0;k<12;k++){
        const rise=range(tie,-.052,.207);
        const inset=across || below ? range(tie,.064,.42) : seat+range(tie,-.032,.022);
        const tip=node(inset,joint.y+rise,range(tie,.35,.62));
        cane(fork,tip,.005);
        const n=Math.ceil(8*Math.sqrt(D));
        const pink=(across || joint.y>3.46 || below) && tie()<(across ? .72 : .28);
        const angle=k*2.4;
        for(let j=0;j<n;j++){
          const bud=fork.clone().lerp(tip,(j+.72)/n);
          place(hedgeS,bud.x,bud.y,bud.z,range(blades,.48,1.91),angle+2.4*j,
            range(blades,-.63,.63),range(blades,.058,.088),green(blades,1));
          if(j%2===0) place(hedgeS,bud.x,bud.y,bud.z,range(blades,.9,2.19),angle+2.4*j+Math.PI,
            range(blades,-.55,.55),range(blades,.059,.087),green(blades,2));
          if(pink && j>=n-3)
            place(bractS,bud.x,bud.y,bud.z,blades()*6,angle+2.4*j,blades()*6,
              range(blades,.04,.059),magenta(blades));
        }
      }
    }

    // IMG_2206 x625–795 y655–805. A loose magenta spray rounds the
    // clipped bank at the south end. The exact return is untraced.
    // Root the canes inside the existing hedge on face 0. Keep the
    // drop close to the plaster and leave the paving and wall intact.
    const returnBloom=mulberry32(22060755);
    const returnRoot=at(0,.47,.48,-.025);
    const knee=cane(returnRoot,at(0,.38,.44,.31),.024);
    // Terminal station, setback, height above terrace, flowering fraction.
    for(const [s,d,h,pink] of [
      [-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.10,-.19,.32],
      [.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],
      [.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.10,-.05,.14],
    ]) {
      const shoulder=cane(knee,at(0,Math.max(.09,s*.82),.22,Math.max(.30,h*.83)),.014);
      const bend=cane(shoulder,at(0,s,d,.27+Math.max(0,h*.66)),.009);
      const end=cane(bend,at(0,s,d,h),.007);
      for(let k=0;k<12;k++) {
        const bud=k<4 ? shoulder.clone().lerp(bend,(k+1)/4) : bend.clone().lerp(end,(k-3)/8);
        const angle=k*2.4+s*3;
        const reach=range(returnBloom,.086,.164);
        const tip=bud.clone().add(new THREE.Vector3(
          reach*Math.cos(angle), range(returnBloom,-.095,.17), reach*Math.sin(angle)));
        // Drooping terminals stay outside the coping, including at the corner.
        if(tip.y<westPatioY+.17) {
          if(d<0) tip.x=Math.max(tip.x,at(0,s,-.085,0).x);
          else tip.z=Math.max(tip.z,at(0,-.09,d,0).z);
        }
        twig(bud,tip,angle,range(returnBloom,.46,2.43));
        if(returnBloom()<pink) {
          const colour=magenta(returnBloom);
          for(let j=0;j<5;j++){
            const flower=bud.clone().lerp(tip,.6+.1*j);
            place(bractS,flower.x,flower.y,flower.z,returnBloom()*6,j*2.4,
              returnBloom()*6,range(returnBloom,.038,.064),colour);
          }
        }
      }
    }
  }

  // Reuse the terrace sword geometry beyond the gateway.
  const yucca = new THREE.PlaneGeometry(1, 1, 2, 6);
  const blade = yucca.getAttribute("position");
  for (let i = 0; i < blade.count; i++) {
    const t = Math.floor(i / 3) / 6;
    const w = blade.getX(i) * (.54 + .65 * Math.sin(Math.PI * t)) * (1 - .98 * t ** 5);
    blade.setXYZ(i, w, t, -.19 * t * t + .018 * Math.abs(w));
  }
  yucca.computeVertexNormals();
  // IMG_2974 and the west strip in IMG_2363. Olive clipping over the
  // low white rims, with a taller woody shrub beside the grille.
  // Heights and fork placement provisional. Append after all existing
  // scatter so previous leaf IDs, colours and sway remain unchanged.
  {
    const clip = mulberry32(29742363), buds = mulberry32(22012972);
    const point = (a:number,c:number,y:number) => {
      const [x,z] = toWorld(GATE,a,c);
      return new THREE.Vector3(x,y,z);
    };
    // Allow for the tile projections of both west grilles.
    const atSill = (a:number,r:number) =>
      (a+r>2.45 && a-r<4.27) || (a+r>6.31 && a-r<8.11);
    // IMG_3172/3171. Overlap sprays on rooted twigs across the
    // planter joints. Estimate a slightly higher shoulder by the arch
    // and a lower, mixed fringe below the woody fork.
    const bud = new THREE.Vector3();
    const count = Math.round(6+7*D);
    for (const a of gateTroughs) {
      const top = a>6 ? .713 : a<3 ? .69 : .644;
      for (const da of [-.30,0,.30]) {
        const middle = a+da;
        const depth = atSill(middle,.32) ? .968 : 1.015;
        const root = point(middle,depth,.316);
        const base = point(middle,depth,range(clip,.363,.384));
        const stem = point(middle+range(clip,-.033,.033),depth,range(clip,.495,.527));
        trunk(root.x,root.y,root.z,base.x,base.y,base.z,.015,.012);
        trunk(base.x,base.y,base.z,stem.x,stem.y,stem.z,.012,.007);
        const tint = range(clip,.83,1.27);
        const height = top+range(clip,-.018,.023)+(middle>7.59 ? .084 : 0);
        // Low margin, sheltered soil behind, middle growth and upright tips.
        for (const [y,d,age] of [[.342,.906,0],[.384,1.198,0],[.45,.93,1],
          [.508,.958,1],[.581,.929,1],[height,.975,2]]) {
          const joint = y<.48 ? base : stem;
          for (const offset of [-.154,-.052,.052,.154]) {
            const s = middle+offset+range(clip,-.022,.022);
            const tip = point(s,d+range(clip,-.014,.014),y+range(clip,-1,1)*(age ? .031 : .008));
            trunk(joint.x,joint.y,joint.z,tip.x,tip.y,tip.z,.0045,.0017);
            const start = buds()*Math.PI*2;
            for (let j=0; j<count; j++) {
              bud.lerpVectors(joint,tip,range(buds,.59,1));
              const [u,c] = toLocal(GATE,bud.x,bud.z);
              // Leave space for the full wind displacement. Keep the
              // rear tips below the shelf, taller ones in front of it.
              const inside = atSill(u,.17);
              const back = inside ? (d>1.1 ? .498-bud.y : 1.111-c) : 1.34-c;
              const gap = .89*Math.min(c-.797,back);
              const size = range(buds,.095,.133)*Math.pow(.5/D,.27);
              const tone = green(buds,2).multiplyScalar(tint*(.77+.21*age)*range(buds,.78,1.33));
              tone.r *= 1.27;
              const pitch = age ? range(buds,.61,1.98)-.14*age : range(buds,.62,1.69);
              place(hedgeS,bud.x,bud.y,bud.z,pitch,start+j*2.4,range(buds,-.44,.44),
                Math.min(size,gap,(bud.y-.322)*(age ? 2.35 : 4.45)),tone);
            }
          }
        }
      }
    }
    // IMG_3172/3171. Keep the pale fork exposed between the low
    // dark leaves and the taller canopy of broad leaf whorls.
    const fork = (p:THREE.Vector3, a:number,c:number,y:number,r:number) => {
      const q = point(a,c,y);
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,r*.72);
      return q;
    };
    const wood = mulberry32(31722974), flush = mulberry32(31712363);
    const spray = (p:THREE.Vector3, a:number,c:number,y:number, length:number) => {
      const q = fork(p,a,c,y,.014);
      for (let k=0; k<10; k++) {
        const bud = p.clone().lerp(q,range(wood,.44,1));
        const [s,d] = toLocal(GATE,bud.x,bud.z);
        const angle = k*2.4+range(wood,-.4,.4);
        const tip = fork(bud,s+Math.cos(angle)*length,
          THREE.MathUtils.clamp(d+Math.sin(angle)*.096,.948,atSill(s,.32) ? .961 : 1.159),
          bud.y+range(wood,-.09,.155),.004);
        const fresh = tip.y>1.41 && flush()<.33;
        const scale = range(flush,.109,.151)*(fresh ? .82 : 1);
        const tint = range(flush,.69,1.22);
        const count = 7+Math.round(2*D);
        for (let j=0; j<count; j++) {
          const yaw = angle+(j+range(flush,-.17,.17))*Math.PI*2/count;
          const tone = fresh ? green(flush,2).multiplyScalar(1.63)
            : new THREE.Color(.039,.095,.058);
          tone.multiplyScalar(tint*range(flush,.78,1.25));
          const pitch = range(flush,1.05,2.07)-(fresh ? .54 : 0);
          place(bigLeafS,tip.x,tip.y,tip.z,pitch,yaw,range(flush,-.19,.19),
            scale*range(flush,.81,1),tone);
        }
      }
    };
    // IMG_3171 and IMG_3172. The fork leans towards the hall
    // grille from the adjoining trough. Keep the tall tips on the
    // lane side of the projecting sill, inside the planting strip.
    const root = fork(point(5.773,1.144,.316),5.773,1.144,.64,.047);
    const joint = fork(root,6.045,.942,.918,.037);
    const elbow = fork(joint,5.893,1.104,1.18,.028);
    const leader = fork(elbow,5.985,1.077,1.57,.022);
    const side = fork(joint,6.264,.96,1.21,.025);
    const high = fork(side,6.372,.951,1.568,.019);
    spray(root,5.59,1.079,.844,.134);
    spray(joint,5.648,1.04,.939,.121);
    spray(elbow,5.664,1.096,1.369,.134);
    spray(leader,5.728,1.109,1.765,.134);
    spray(leader,6.111,1.026,1.685,.143);
    spray(high,6.243,.954,1.831,.132);
    spray(high,6.521,.958,1.725,.135);
    spray(side,6.495,.948,1.324,.127);
    spray(side,6.124,1.022,1.323,.141);
  }

  fillGate();

  const yuccaRoot = objects.find(o => o.id === "o13")!;
  obstacles.push({ x: yuccaRoot.x, z: yuccaRoot.z, r: .30 });
  const [binA,binC] = toLocal(GATE,yuccaRoot.x+BIN_OFFSET[0],yuccaRoot.z+BIN_OFFSET[1]);
  // IMG_3170 and IMG_3169. Pink lantana nearly reaches the bin rim.
  // Append to the broad leaf and flower batches after all existing IDs.
  const binGap = (d:number,c:number) => Math.hypot(d+binA,c-binC)-.28;
  const apronGap = (d:number,c:number) => d-6.46-.75*Math.max(0,c-2.4);
  const gateBorder = () => {
    const wood = mulberry32(3170755), tips = mulberry32(3170756);
    const point = (d:number,c:number,y:number) => {
      const [x,z] = toWorld(GATE,-d,c);
      return new THREE.Vector3(x,y,z);
    };
    const shoot = (p:THREE.Vector3,q:THREE.Vector3,r:number) => {
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,r,r*.43);
      return q;
    };
    // Distance from gate into lawn, offset and height. Keep a hollow around
    // the trunk as it leans from 7.55 towards 7.28 at low level.
    // The new stone apron reaches d=6.46 here. Cluster the pink
    // flowers on the grass behind its edge rather than in the paving.
    const clumps = [
      [6.68,1.57,.389],[6.69,1.78,.486],[6.70,1.99,.52],
      [6.89,1.556,.452],[6.89,1.78,.534],[6.90,1.973,.576],
      [6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],
      [7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],
      [7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],
      [7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],
      [8.031,2.655,.294],
      [7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],
      [7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],
      [8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59],
    ];
    // IMG_3170. Provisional longer tips on the low outer sprays.
    // Carry a few across the short gap before the bole. Keep their
    // leaves attached and shorten the blades against the paving edge.
    const flush = mulberry32(3170180), skirt = mulberry32(3169075);
    const bud = new THREE.Vector3();
    for (const [d,c,h] of clumps) {
      const flank=c>2.2;
      // IMG_3169. Dark leaves underneath the taller flowering stalks
      // obscure the bare ground. Keep the inner volume off the paving.
      const fork = shoot(point(d,c,-.009),point(d,c,h*.21),.008);
      const phase = wood()*Math.PI*2;
      const bright = wood()>.45;
      const clearance=(u:number,v:number) => Math.min(v-1.185-.038*u,apronGap(u,v)*.8,
        binGap(u,v),3.36-v,8.78-u,flank ? v-2.09 : Math.hypot(7.28-u,Math.max(0,1.66-v))-.255);
      // IMG_3169. Low spreading branches turn down into the grass.
      // Paired lateral leaves hide the stem bases right to soil level.
      for(let j=0;j<12;j++){
        const turn=phase+j*2.4, span=range(skirt,.145,.224);
        const u=d+Math.cos(turn)*span, v=c+Math.sin(turn)*span;
        if(clearance(u,v)<.044) continue;
        const joint=shoot(fork,point(.38*d+.62*u,.38*c+.62*v,h*range(skirt,.28,.56)),.005);
        const toe=shoot(joint,point(u,v,range(skirt,.016,.082)),.003);
        const count=Math.ceil(12*Math.sqrt(D));
        for(let k=0;k<count;k++){
          bud.lerpVectors(joint,toe,(k+skirt())/count);
          const [a,b]=toLocal(GATE,bud.x,bud.z);
          const size=Math.min(.85*clearance(-a,b),bud.y+.024,range(skirt,.072,.127));
          if(size<.023) continue;
          const col=green(skirt,2).multiplyScalar(range(skirt,.36,.73));
          col.g*=.79;
          place(bigLeafS,bud.x,bud.y,bud.z,range(skirt,.75,2.61),turn+k*2.4,skirt()-.5,size,col);
        }
      }
      for (let i=0;i<10;i++) {
        const angle = phase+i*2.4;
        const trail = d<7 && c<1.68 && i%3===1;
        const reach = range(wood,.128,.215) + (trail ? .058 : 0);
        const a = d+reach*Math.cos(angle);
        const s = Math.max(6.53,flank ? a : Math.min(trail ? 7.012 : 6.964,a));
        const side = Math.max(flank ? 2.17 : 1.221+.038*s,c+reach*Math.sin(angle));
        if(binGap(s,side)<.087 || apronGap(s,side)<.095) continue;
        const high = i%3!==0;
        const y = h*range(wood,high ? .84 : .34,high ? 1.09 : .71) + (high ? .031 : 0);
        const end = shoot(fork,point(s,side,y),.0036);
        for (let k=0;k<13;k++) {
          bud.lerpVectors(fork,end,range(tips,.19,high ? .93 : .99));
          const [u,v] = toLocal(GATE,bud.x,bud.z);
          // Reserve 255 mm around the lower trunk. Shorten blades
          // near the paving, stem or ends, including their sway.
          const room = Math.min(clearance(-u,v),bud.y);
          if(room<=.018) continue;
          const tint = green(tips,1).multiplyScalar(range(tips,.81,1.54));
          tint.r *= 1.61;
          tint.g *= .81;
          tint.b *= 1.22;
          place(bigLeafS,bud.x,bud.y,bud.z,range(tips,.51,2.13),angle+k*2.4,
            range(tips,-.65,.65),Math.min(.86*room,range(tips,.082,.143)),tint);
        }
        // Let the pink flowers rise above the darker foliage on
        // the upper shoots. Leave irregular gaps between clusters.
        if (tips()<(high ? bright ? .97 : .82 : .45)) {
          const col = (bright ? new THREE.Color(1.35,.238,1.34) : new THREE.Color(.89,.104,.91))
            .multiplyScalar(range(tips,.78,1.04));
          // IMG_3170. Each flower head has a ring of darker florets
          // and pale young flowers opening in the middle.
          const size=range(tips,.024,.037);
          // Give the pink cap a shaded base where the florets meet.
          place(flowerS,end.x,end.y,end.z,range(tips,.12,.66),angle,
            range(tips,-.46,.46),size,col.clone().multiplyScalar(.31));
          for(let n=0;n<4;n++) {
            const theta=angle+1.57*n;
            const spread=size*.44;
            // One or two pale, newly opened flowers stand out from
            // the older violet florets on the same head in IMG_3170.
            const fresh=THREE.MathUtils.smoothstep(Math.cos(theta+3*s-2*side),.12,.92);
            const petal=col.clone().lerp(new THREE.Color(1.92,.94,1.72),.86*fresh);
            place(flowerS,end.x+spread*Math.sin(theta),end.y+.011,end.z+spread*Math.cos(theta),
              range(flush,.41,1.19),theta,.25,size*.66,petal.multiplyScalar(range(flush,.76,1.35)));
          }
          // Keep each smaller floret on the stalk below the head.
          if ((trail || i%4===1) && flush()>.29) {
            bud.lerpVectors(fork,end,range(flush,.68,.83));
            place(flowerS,bud.x,bud.y,bud.z,range(flush,.21,.73),angle,.35,
              range(flush,.022,.034),col.clone().multiplyScalar(.68));
          }
        }
      }
    }
  };
  gateBorder();
  // IMG_3169. The pale blue-green rosettes lean out of the pink bed.
  // Keep the longest blades on the lawn side and the short ones near
  // the fork. These use their own stream, without new collision pins.
  {
    const flush=mulberry32(31692207);
    for(const [d,c,size] of [[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){
      const [x,z]=toWorld(GATE,-d,c);
      trunk(x,-.018,z,x,.11,z,.083,.062);
      for(let i=0;i<33;i++){
        const age=i/32, tilt=age*1.42+range(flush,.12,.24), yaw=i*2.4;
        // Shorten only the outer spears facing the bin, trunk or apron.
        const dc=GATE.cx*Math.sin(yaw)+GATE.cz*Math.cos(yaw);
        const dd=-GATE.ax*Math.sin(yaw)-GATE.az*Math.cos(yaw);
        const reach=Math.min(dc<0 ? (c-2.13)/-dc : 1,
          dd<.75*Math.max(dc,0) ? apronGap(d,c)/(.75*Math.max(dc,0)-dd) : 1);
        const h=Math.min(size*range(flush,.81,1.06),reach*.81);
        _e.set(tilt,yaw,range(flush,-.24,.24),"YXZ");
        _m.compose(_p.set(x,.104-.06*age,z),_q.setFromEuler(_e),_s.set(h*1.94,h,h));
        const tint=new THREE.Color(.126,.227,.181).lerp(new THREE.Color(.095,.12,.048),age**3);
        bladeS.add(_m,tint.multiplyScalar(range(flush,.68,1.34)));
      }
    }
  }

  // IMG_3167, 3169 and 2207. Sweep a clipped crown along the two
  // planter centrelines, with rounded ends either side of each stair.
  // The open skirt and crossing lower branches show especially well
  // on the lawn face in IMG_3169. Individual shrub spacing is estimated.
  const patioLeaves=new Scatter(cupped.geo,M.leaves);
  const spurLeaves=new Scatter(cupped.geo,M.leaves);
  const corolla=new Scatter(hibiscusPetal(),M.bracts,false);
  const pollen=new Scatter(new THREE.IcosahedronGeometry(1),M.bracts,false);
  // IMG_2207 fixes the few red heads by the parasol. Petal folds and
  // the projecting staminal column are estimated at garden scale.
  const hibiscus=(head:THREE.Vector3,pitch:number,yaw:number,size:number)=>{
    const orient=new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch,yaw,0,"YXZ"));
    const phase=head.x*11+head.z*7;
    const part=(batch:Scatter,x:number,y:number,z:number,turn:number,w:number,h:number,d:number,tint:THREE.Color)=>{
      _p.set(x,y,z).multiplyScalar(size).applyQuaternion(orient).add(head);
      _q.setFromAxisAngle(_s.set(0,1,0),turn).premultiply(orient);
      batch.add(_m.compose(_p,_q,_s.set(w,h,d).multiplyScalar(size)),tint);
    };
    // Reuse the existing flower slot for the deep carmine eye.
    part(flowerS,0,.11,0,phase,.29,.2,.29,new THREE.Color(.187,.004,.018));
    for(let j=0;j<5;j++){
      const turn=phase+j*Math.PI*2/5, fold=Math.sin(3*turn);
      part(corolla,0,0,0,turn,.953+.047*fold,.95+.21*Math.cos(turn),.98+.063*fold,
        new THREE.Color(.8,.017,.032).multiplyScalar(.93+.21*fold));
    }
    part(pollen,0,.016,0,0,.143,.097,.143,new THREE.Color(.18,.003,.012));
    part(pollen,0,.397,0,0,.046,.47,.046,new THREE.Color(.97,.12,.043));
    for(let j=0;j<12;j++){
      const a=phase+j*2.4;
      part(pollen,.053*Math.sin(a),.52+j*.021,.053*Math.cos(a),a,.042,.049,.055,
        j>9 ? new THREE.Color(1.26,.13,.034) : new THREE.Color(1.42,.77,.088));
    }
  };
  for(const [bed,points] of southBeds.entries()) {
    // Generate the same branches, trailing sprays and hibiscus positions
    // on both mobile and Balanced. Thin only after each shoot's draws,
    // favouring the lawn face, tips and the irregular lower silhouette.
    const density=mobile ? .8 : D;
    const thin=mulberry32(31692017+bed);
    // Performance omits screen-space occlusion under the canopy.
    const shelter=(y:number)=>.29+.71*THREE.MathUtils.smoothstep(y,.55,1.13);
    const shoots=mulberry32(31692207+bed), blooms=mulberry32(22073169+bed);
    const pairs=mulberry32(31691701+bed);
    const forks=mulberry32(3169123+bed);
    const blade=new THREE.Vector3(), acrossLeaf=new THREE.Vector3(), face=new THREE.Vector3();
    const path=points.map(([x,z])=>new THREE.Vector2(x,z));
    const axes=path.slice(1).map((p,i)=>p.clone().sub(path[i]).normalize());
    const offsets=path.map((_,i)=>{
      const prev=axes[Math.max(i-1,0)], next=axes[Math.min(i,axes.length-1)];
      const scale=1/(1+prev.dot(next));
      return new THREE.Vector2(-prev.y-next.y,prev.x+next.x).multiplyScalar(scale);
    });
    // Share every bend across the upper and lower profiles. Carry the
    // flare through the bend without opening a slot between hedge pieces.
    const rings=[{p:path[0],offset:offsets[0],s:0}];
    let length=0;
    for(let j=0;j<axes.length;j++){
      const span=path[j].distanceTo(path[j+1]), n=Math.ceil(span/.094);
      for(let k=1;k<=n;k++) rings.push({
        p:path[j].clone().lerp(path[j+1],k/n),
        offset:offsets[j].clone().lerp(offsets[j+1],k/n),
        s:length+span*k/n
      });
      length+=span;
    }
    // IMG_3169. Long bare patches between dense tufts, especially on
    // the lawn side of the first run. Vary pruning by shrub, sharing
    // the same line between the crown and the lower growth.
    const cut=mulberry32(31690344+bed);
    const gaps=Array.from({length:Math.ceil(length/.54)+2},()=>cut());
    const lower=rings.map(({s})=>{
      const u=s/.54, i=Math.floor(u);
      const open=THREE.MathUtils.lerp(gaps[i],gaps[i+1],THREE.MathUtils.smoothstep(u-i,0,1));
      return {open, height:.491+open**3*(bed ? .104 : .152)+range(cut,-.014,.024), lean:range(cut,-.025,.025)};
    });
    const barkSeed=mulberry32(31690917+bed), spurs=mulberry32(31690918+bed);
    const limb=(a:THREE.Vector3,b:THREE.Vector3,r:number,t:number)=>
      trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,t,eastWood);
    // Root each fork in the soil inside the .212 m lip. Keep its
    // branches in the clipped envelope, including at the stair noses.
    for(let i=1;i<rings.length;i+=2+Math.floor(3*barkSeed())) {
      const {p,offset,s}=rings[i];
      const across=offset.clone().normalize();
      const node=(along:number,side:number,y:number)=>{
        const d=THREE.MathUtils.clamp(along,-s-.038,length-s+.038);
        return new THREE.Vector3(p.x+d*across.y+side*across.x,y,p.y-d*across.x+side*across.y);
      };
      const foot=node(0,range(barkSeed,-.072,.072),.442);
      const fork=node(range(barkSeed,-.057,.057),range(barkSeed,-.082,.082),range(barkSeed,.50,.60));
      const r=range(barkSeed,.025,.041);
      limb(foot,fork,r,r*.84);
      const {open,height}=lower[i];
      for(let k=0;k<5;k++) {
        const a=k*2.4+s+range(barkSeed,-.52,.52), d=Math.sin(a), w=Math.cos(a);
        const knee=node(d*.146,w*.138,range(barkSeed,.558,.711));
        const end=node(d*.251,w*.164,range(barkSeed,.946,1.075));
        limb(fork,knee,r*.53,.011);
        limb(knee,end,.011,.006);
        // Old lateral wood and a few untrimmed leafy shoots.
        const tip=node(d*.32-w*.091,w*.22+d*.063,Math.max(.539,height+range(spurs,-.04,.226)));
        limb(knee,tip,.009,.004);
        // Bare laterals cross the neighbouring forks with occasional
        // sprays hanging below the clipped edge, clear of both stairs.
        for(let l=0;l<2;l++){
          const start=knee.clone().lerp(tip,range(spurs,.48,1));
          const side=range(spurs,.155,.262)*(l===0 || w>0 ? 1 : -1);
          const along=d*.287+range(spurs,-.19,.18);
          const budEnd=node(along,side,Math.max(.515,tip.y+range(spurs,-.166,.123)));
          limb(start,budEnd,.005,.002);
          if(spurs()<open*.37) continue;
          const count=Math.ceil((16-5*open)*Math.sqrt(density));
          for(let j=0;j<count;j++) {
            const bud=start.clone().lerp(budEnd,range(spurs,.29,1));
            const size=Math.min(bud.y-.468,range(spurs,.061,.103));
            const pitch=range(spurs,.48,2.79), roll=spurs()-.5;
            const tone=green(spurs,2).multiplyScalar(range(spurs,.18,.47)).lerp(new THREE.Color(.036,.039,.027),.41);
            if(mobile){
              const lawnSide=-(across.x*GATE.ax+across.y*GATE.az)*side;
              if(thin()>(lawnSide>.02 ? 1 : .61)) continue;
              tone.multiplyScalar(shelter(bud.y));
            }
            place(hedgeS,bud.x,bud.y,bud.z,pitch,a+j*2.4,roll,size,tone);
          }
        }
      }
    }
    const core=new THREE.BoxGeometry(2,2,2,rings.length-1,8,8).toNonIndexed();
    const pos=core.getAttribute("position");
    const setback=new Float32Array(pos.count);
    for(let i=0;i<pos.count;i++) {
      const index=Math.round((pos.getX(i)+1)*.5*(rings.length-1));
      const {p,offset,s}=rings[index], t=.5*(pos.getY(i)+1), w=pos.getZ(i);
      const edge=Math.min(s,length-s);
      setback[i]=edge;
      const shoulder=1-THREE.MathUtils.smoothstep(edge,0,.32);
      const flare=THREE.MathUtils.smoothstep(t,0,.28);
      const {height,lean,open}=lower[index];
      const skirt=height+.042*w*w+w*(lean+.034*open);
      const radius=.134+lean*(1-t)+flare*(.109+.015*Math.sin(8*s+2*w)+.012*Math.sin(25*s+9*t)-.029*t**7);
      const reach=radius*Math.sqrt(Math.max(0,1-w*w))*shoulder;
      // Set the crown back over the rounded plaster noses so the
      // outermost leaves clear both stair flights, even at full size.
      const trim=(bed===0 && s<length*.5 ? .098 : .153)*(1-THREE.MathUtils.smoothstep(edge,0,.68));
      const d=s<length*.5 ? trim-reach : reach-trim;
      const axis=s<length*.5 ? axes[0] : axes[axes.length-1];
      const crest=1.382+.031*Math.sin(3.42*s+bed)+.022*Math.cos(10*s+w)-.054*w**6-.046*shoulder;
      pos.setXYZ(i,p.x+axis.x*d+offset.x*w*radius,skirt+(crest-skirt)*t,p.y+axis.y*d+offset.y*w*radius);
    }
    core.computeVertexNormals();
    cores.push(core);
    const tri=new THREE.Triangle(), normal=new THREE.Vector3(), bud=new THREE.Vector3();
    for(let i=0;i<pos.count;i+=3) {
      tri.setFromAttributeAndIndices(pos,i,i+1,i+2);
      tri.getNormal(normal);
      // Concentrate leaves on the crown and the lawn side of the hedge.
      const lawn=-(normal.x*GATE.ax+normal.z*GATE.az);
      const front=lawn>.63 && Math.abs(normal.y)<.69 && Math.min(setback[i],setback[i+1],setback[i+2])>.28;
      const count=Math.floor(tri.getArea()*(normal.y<-.6 || lawn<-.33 ? 154 : 694)*density+shoots());
      for(let j=0;j<count;j++) {
        bud.lerpVectors(tri.a,tri.b,shoots()).lerp(tri.c,1-Math.sqrt(shoots()));
        const flush=.5+.3*Math.sin(4*bud.x+6*bud.z)+.2*Math.cos(10*bud.z+7*bud.x);
        // IMG_3169. Narrow fresh leaves catch the sky along the top,
        // with darker green groups of curled blades on the lawn face.
        const lean=Math.sin(14*bud.x+7*bud.z-13*bud.y);
        const young=shoots()<.067+.12*flush+.163*Math.max(0,normal.y);
        const tint=hedgeTone(bud,young,shoots(),true);
        const gap=front ? hollow(bud) : 0;
        tint.multiplyScalar((.27+.47*bud.y)*(.52+.86*flush)*(.92+.15*lean)*(1-.44*gap));
        const sweep=front ? Math.cos(8*bud.x-10*bud.z+5*bud.y)*Math.sin(14*bud.y+6*bud.z) : 0;
        const tilt=(young ? .84 : 1.79)+.44*lean+range(shoots,-.61,.61)+sweep*.45;
        const yaw=Math.atan2(normal.x,normal.z)+.78*lean+range(shoots,-.89,.89);
        const size=Math.min(bud.y-.47,(young ? range(shoots,.028,.066) : range(shoots,.039,.087))*(1-.39*gap));
        const roll=range(shoots,-.93,.93);
        if(mobile) tint.multiplyScalar(shelter(bud.y));
        if(!mobile || young || lawn>.43 || normal.y>.46 || thin()<.36){
          place(lawn>.43 || young ? cupped : hedgeS,bud.x,bud.y,bud.z,tilt,yaw,roll,size,tint);
        }
        // IMG_3169. The broad faces of neighbouring leaves overlap
        // along the clip. Turn them across it from the same bud, with
        // enough outward pitch for the hooked tip to clear the core.
        if(front && bud.y>.604 && bud.y<1.34) {
          if(bud.y>.68 && bud.y<1.23 && forks()<.048+.19*gap) hedgeFork(bud,normal,true,forks);
          const sign=pairs()<.5 ? -1 : 1;
          const count=pairs()<.41 ? 2 : 1;
          for(let k=0;k<count;k++){
            const angle=sign*(k ? -1 : 1)*range(pairs,1.08,2.77);
            blade.set(0,1,0).projectOnPlane(normal).normalize().applyAxisAngle(normal,angle)
              .addScaledVector(normal,range(pairs,.44,.91)).normalize();
            acrossLeaf.crossVectors(blade,normal).normalize().applyAxisAngle(blade,range(pairs,-.52,.52));
            face.crossVectors(acrossLeaf,blade);
            const span=range(pairs,.044,.093)*(1-.47*gap)*(1+.21*sweep);
            _m.makeBasis(acrossLeaf,blade,face).scale(_s.set(span*range(pairs,.76,1.34),span,span*(1+.38*lean))).setPosition(bud);
            const tone=hedgeTone(bud,pairs()<.11,pairs(),true);
            if(mobile){
              // Retain one overlapping blade on each pair, plus longer
              // secondary blades that still affect the outer contour.
              if(k && span<.079) continue;
              tone.multiplyScalar(shelter(bud.y));
            }
            patioLeaves.add(_m,tone.multiplyScalar((.38+.4*bud.y)*(.61+.67*flush)*(1-.37*gap)));
          }
        }
        // IMG_3167. The last few untrimmed sprays trail across the
        // older wood below the clip. Stay above the white planter rim.
        if(front && bud.y>.68 && bud.y<.87 && droop()<.12+.23*sweep){
          const fall=new THREE.Vector3(normal.x*.47,-1,normal.z*.47)
            .addScaledVector(new THREE.Vector3(normal.z,0,-normal.x),range(droop,-.69,.69)).normalize();
          const end=bud.clone().addScaledVector(fall,range(droop,.068,.139));
          limb(bud,end,.0033,.0012);
          for(let k=0;k<6;k++){
            const b=bud.clone().lerp(end,(k+1)/6);
            const shoot=fall.clone().applyAxisAngle(normal,(k%2 ? 1 : -1)*range(droop,.24,1.36));
            const cross=shoot.clone().cross(normal).normalize().applyAxisAngle(shoot,range(droop,-.67,.67));
            const size=Math.min(range(droop,.042,.086),(b.y-.478)*.88);
            _m.makeBasis(cross,shoot,cross.clone().cross(shoot))
              .scale(_s.set(size*range(droop,.84,1.18),size,size)).setPosition(b);
            apron.add(_m,hedgeTone(b,false,droop(),true).multiplyScalar(mobile ? .78*shelter(b.y) : .78));
          }
        }
        // A few red blooms on the upper shoots near the parasol.
        if(!bed && bud.y>1.09 && normal.y>.26 && blooms()<.008) {
          const head=bud.clone().addScaledVector(normal,.065);
          const yaw=Math.atan2(normal.x,normal.z);
          const side=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
          const joint=bud.clone().lerp(head,.48).addScaledVector(side,.009);
          limb(bud,joint,.005,.004);
          limb(joint,head,.004,.003);
          for(const sign of [-1,1]){
            const spur=joint.clone().addScaledVector(side,.023*sign).addScaledVector(normal,.011);
            limb(joint,spur,.0027,.0014);
            place(spurLeaves,spur.x,spur.y,spur.z,1.29,yaw+sign*1.24,.18*sign,
              .043,new THREE.Color(.092,.137,.046));
          }
          hibiscus(head,range(blooms,.48,1.37),yaw,range(blooms,.044,.062));
        }
      }
    }
  }

  // IMG_3167, IMG_3170. Two twisted leaders meet at the fork above
  // the hedge. Bare spurs stand out against the plaster below the fans.
  {
    const bay=frameFrom([-165.46,31.77],[3.83,-2.46]);
    const knot=(u:number,y:number,d:number,r:number):[number,number,number,number] =>
      [...toLocal(WALK,...toWorld(bay,u,-d)),y,r];
    const stem=eastBranch([
      knot(3.49,patioFloor-.01,.289,.052),knot(3.63,.91,.291,.045),
      knot(3.71,1.31,.248,.039),knot(3.96,1.77,.24,.046),
      knot(3.86,2.11,.225,.037),knot(3.73,2.48,.254,.043),
      knot(3.38,2.68,.29,.031),knot(3.11,2.77,.291,.027),
      knot(2.86,2.79,.281,.023),knot(2.72,2.96,.274,.019),
      knot(2.23,3.04,.28,.015),knot(1.90,3.18,.31,.009),knot(1.47,2.95,.27,.004)
    ]);
    const spur=mulberry32(31673169), blades=mulberry32(31673170);
    const twig=(a:THREE.Vector3,b:THREE.Vector3,r:number) =>
      trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,r*.48,eastWood);
    // The higher fork rises outside the lamp, then dips back under
    // the lower string course. A few faded bracts hang at the tips.
    const joint=stem.getPoint(.25);
    const fork=eastBranch([
      [...toLocal(WALK,joint.x,joint.z),joint.y,.034],
      knot(4.11,1.98,.182,.029),knot(4.16,2.26,.192,.026),
      knot(4.01,2.53,.243,.022),knot(3.86,2.81,.269,.019),
      knot(3.49,3.01,.291,.016),knot(3.16,3.24,.312,.012),
      knot(2.64,3.14,.29,.008),knot(2.01,3.28,.32,.005)
    ]);
    const flush=mulberry32(31672207);
    // IMG_3167. Thick interwoven secondary canes stand out in front
    // of the flat fan on the wall, then arc back to the trained tips.
    const spray=mulberry32(3167391);
    for(const [start,points] of [
      [stem.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],
      [stem.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],
      [fork.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],
      [stem.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]],
    ] as const){
      const cane=eastBranch([
        [...toLocal(WALK,start.x,start.z),start.y,.019],
        ...points.map(([u,h,d],i)=>knot(u,h,d,.016-.003*i))
      ]);
      for(let i=0;i<13;i++){
        const base=cane.getPoint((i+.6)/13);
        const [u,d]=toLocal(bay,base.x,base.z);
        const [x,z]=toWorld(bay,Math.max(1.31,u+range(spray,-.225,.17)),d-range(spray,.01,.178));
        const end=new THREE.Vector3(x,base.y+range(spray,-.1,.236),z);
        twig(base,end,.005);
        if(i<3 || spray()<.23) continue;
        for(let k=0;k<Math.ceil(23*D);k++) {
          const p=base.clone().lerp(end,range(spray,.23,1));
          place(bigLeafS,p.x,p.y,p.z,range(spray,.55,2.6),k*2.4+i,spray()-.5,
            range(spray,.056,.108),green(spray,1).multiplyScalar(range(spray,.58,1.16)));
        }
      }
    }
    eastBranch([
      knot(3.57,patioFloor-.01,.329,.029),knot(3.81,.91,.297,.023),
      knot(3.92,1.24,.318,.02),knot(3.90,1.58,.295,.026),
      [...toLocal(WALK,joint.x,joint.z),joint.y,.027]
    ]);
    // On the taller fan, bring the branches forward over the projecting
    // courses at 3.50 m. Keep the left jamb light and the sill unobstructed.
    for(const [base,stations] of [
      [joint,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],
      [joint,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],
      [stem.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],
      [fork.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],
      [stem.getPoint(.50),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],
      [stem.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],
      [stem.getPoint(1),[[1.39,2.89],[1.38,2.72]]]
    ] as const) {
      const leafy=base.y>2.4;
      const branch=eastBranch([
        [...toLocal(WALK,base.x,base.z),base.y,leafy ? .019 : .008],
        ...stations.map(([u,h],i)=>knot(u,h,h>3.3 ? .448 : .312,
          .004+(leafy ? .014 : .004)*(1-(i+1)/stations.length)))
      ]);
      for(let i=0;i<stations.length*2;i++){
        const root=branch.getPoint((i+1)/(2*stations.length));
        const [u,d]=toLocal(bay,root.x,root.z);
        const [x,z]=toWorld(bay,Math.min(4.47,Math.max(leafy ? 1.27 : 3.58,
          u+(i%2 ? 1 : -1)*range(flush,.095,.273))),d-range(flush,.043,.109));
        const end=new THREE.Vector3(x,Math.min(4.02,root.y+range(flush,-.084,.23)),z);
        twig(root,end,leafy ? .006 : .003);
        if(!leafy) continue;
        const n=Math.ceil(14*D);
        for(let k=0;k<n;k++) {
          const bud=root.clone().lerp(end,(k+.5)/n);
          place(hedgeS,bud.x,bud.y,bud.z,range(flush,.43,2.5),i+k*2.4,flush()*6,
            range(flush,.054,.104),green(flush,1).multiplyScalar(.73));
          if(u<1.72 && k>=n-4)
            place(bractS,bud.x,bud.y,bud.z,flush()*6,k*2.4,flush()*6,
              range(flush,.039,.064),magenta(flush).multiplyScalar(.68));
        }
      }
    }
    for(const [t,du,dy] of [[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){
      const base=fork.getPoint(t);
      const [u,d]=toLocal(bay,base.x,base.z);
      const point=(a:number,h:number,o:number)=>{
        const [x,z]=toWorld(bay,u+a,d-o);
        return new THREE.Vector3(x,Math.min(3.34,base.y+h),z);
      };
      const elbow=point(.66*du,.45*dy,.044);
      twig(base,elbow,.005);
      for(let k=0;k<6;k++){
        const end=point(du+range(flush,-.11,.11),dy+range(flush,-.13,.09),range(flush,.05,.17));
        twig(elbow,end,.003);
        for(let j=0;j<Math.ceil(9*D);j++) {
          const bud=elbow.clone().lerp(end,flush());
          place(leafS,bud.x,bud.y,bud.z,range(flush,.78,2.4),j*2.4+k,flush()*6.28,
            range(flush,.067,.106),green(flush,1));
        }
        if(t>.84) for(let j=0;j<5;j++){
          const petal=end.clone().lerp(elbow,range(flush,0,.29));
          place(bractS,petal.x,petal.y,petal.z,flush()*6,2.4*j,flush()*6,
            range(flush,.041,.063),new THREE.Color(.58,.038,.171).multiplyScalar(range(flush,.74,1.29)));
        }
      }
    }
    for(let j=0;j<22;j++){
      const root=stem.getPoint(.46+.54*j/22);
      const [u,d]=toLocal(bay,root.x,root.z);
      const tip=(v:number,h:number,o:number)=>{
        const [x,z]=toWorld(bay,Math.min(4.24,u+v),d-o);
        return new THREE.Vector3(x,Math.min(3.36,root.y+h),z);
      };
      const sign=j%3===0 ? 1 : -1;
      const spread=u>3.72 ? .21 : .45;
      const elbow=tip(sign*range(spur,.04,.18),range(spur,.055,.27),range(spur,.025,.075));
      twig(root,elbow,.006);
      const pink=j>7 && spur()<.35;
      for(let k=0;k<4;k++){
        const end=tip(sign*range(spur,.13,spread),range(spur,u>3 ? .15 : -.14,.52),range(spur,.045,.171));
        twig(elbow,end,.003);
        const count=Math.ceil(10*D);
        for(let i=0;i<count;i++) {
          const p=elbow.clone().lerp(end,(i+.72)/count);
          place(leafS,p.x,p.y,p.z,range(blades,.45,2.57),i*2.4+j,blades()*6.28,
            range(blades,.064,.105),green(blades,1));
          if(pink && i>=count-2)
            place(bractS,p.x,p.y,p.z,blades()*6,i*2.4,blades()*6,range(blades,.033,.054),magenta(blades));
        }
      }
    }
  }

  // IMG_3170 and 2974. Bougainvillea established in the wall fork
  // spills above the arch. Cluster papery bracts on the last few nodes
  // of each stem, leaving breaks in the silhouette. Estimated reach.
  {
    const r = mulberry32(317029740);
    const point = (a:number,c:number,h:number) => {
      const [x,z]=toWorld(GATE,a,c);
      return new THREE.Vector3(x,h,z);
    };
    const twig = (p:THREE.Vector3,q:THREE.Vector3,radius:number) => {
      trunk(p.x,p.y,p.z,q.x,q.y,q.z,radius,radius*.57);
      return q;
    };
    const rosette = (p:THREE.Vector3,size:number,fresh:boolean) => {
      const turn=r()*Math.PI*2;
      for(let i=0;i<5;i++){
        const col = fresh ? new THREE.Color(.145,.196,.057) : new THREE.Color(.04,.086,.041);
        place(bigLeafS,p.x,p.y,p.z,range(r,.68,2.19),turn+i*2.4,range(r,-.68,.68),
          size*range(r,.67,1.19),col.multiplyScalar(range(r,.68,1.43)));
      }
    };
    const flowering = (base:THREE.Vector3,tip:THREE.Vector3,spread:number) => {
      const elbow=base.clone().lerp(tip,.58);
      elbow.y+=.082;
      twig(base,elbow,.009);
      twig(elbow,tip,.006);
      for(let j=0;j<9;j++){
        const root=j<4 ? base.clone().lerp(elbow,.19+.2*j) : elbow.clone().lerp(tip,(j-4)*.25);
        const angle=j*2.4+r();
        const p=root.clone().add(new THREE.Vector3(spread*Math.cos(angle),range(r,-.105,.146),spread*Math.sin(angle)));
        twig(root,p,.003);
        rosette(p,.125,j>6);
        rosette(p.clone().lerp(root,.52),.103,false);
        if(j<3 || r()<.2) continue;
        const tint=new THREE.Color(range(r,.42,.78),.021,range(r,.30,.62));
        for(let k=0;k<Math.ceil(6*Math.sqrt(D));k++){
          const b=p.clone().lerp(root,range(r,0,.46));
          b.x+=range(r,-.033,.033);
          b.z+=range(r,-.032,.032);
          place(bractS,b.x,b.y,b.z,range(r,.33,2.66),k*2.4,r()*6,range(r,.029,.055),
            tint.clone().multiplyScalar(range(r,.66,1.34)));
        }
      }
    };
    const shoulder=point(-.152,-1.31,2.285), arch=point(.064,-1.128,2.62);
    const wing=point(-.205,-1.745,2.285);
    for(const [a,c,y] of [[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],
      [-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]]){
      flowering(c < -1.69 ? wing : shoulder,point(a,c,y),.139);
    }
    for(const [a,c,y] of [[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])
      flowering(arch,point(a,c,y),.115);
    flowering(point(.005,1.16,2.555),point(-.15,1.49,2.83),.15);

    // The compact green shrub is rooted under the trained stem, with
    // no terracotta pot in this opening. Keep the woody fork visible.
    for(let i=0;i<17;i++){
      const turn=2.4*i;
      const foot=point(-.38,-1.79,.013);
      const p=twig(foot,point(-.44-.173*Math.cos(turn),-1.79+.27*Math.sin(turn),
        range(r,.119,.314)),.007);
      rosette(p,.112,true);
      rosette(p.clone().lerp(foot,.36),.10,false);
    }
    // IMG_3169. Small woody shrubs flank the threshold on the lawn.
    // IMG_2974. Taller blade clusters close the gap behind the first
    // clipped trough. The estimated crowns stay inside the bed line.
    const shrub=(a:number,c:number,y:number,radius:number,height:number)=>{
      const root=point(a,c,y);
      const joint=twig(root,point(a+.019,c-.035,y+.36*height),.023);
      for(let i=0;i<23;i++){
        const turn=i*2.4, spread=radius*range(r,.36,1);
        const crown=point(a+spread*Math.sin(turn),c+spread*Math.cos(turn),
          y+height*range(r,.45,1));
        twig(joint,crown,.006);
        for(let k=0;k<4;k++)rosette(crown.clone().lerp(joint,.19*k),.105,i%4===0);
      }
    };
    shrub(-.49,-3.975,0,.276,.397);
    shrub(-.55,-4.53,0,.33,.534);
    shrub(-.43,-1.78,.015,.213,.295);
    shrub(1.255,1.077,.318,.138,.805);
    shrub(1.835,1.073,.318,.127,1.08);
    shrub(2.186,1.081,.318,.13,.916);
    // A few more trailing clusters along the wall under the high spurs.
    flowering(wing,point(-.345,-2.351,2.139),.123);
    flowering(wing,point(-.426,-1.958,2.43),.154);
    flowering(arch,point(.224,-.465,2.736),.099);
    // IMG_3170. The low window between the clipped leaves and
    // the white lip exposes a sequence of small trunks in the soil.
    const onBed = (a:number,c:number,y:number) => point(a,c+planterSetback(-a),y);
    const trailing=mulberry32(3170175);
    const drape=(base:THREE.Vector3,end:THREE.Vector3,yaw:number)=>{
      const joint=base.clone().lerp(end,.61);
      joint.y+=range(trailing,.024,.079);
      twig(base,joint,.009);
      twig(joint,end,.005);
      const count=Math.ceil(19*Math.sqrt(D));
      for(let k=0;k<count;k++){
        const node=joint.clone().lerp(end,trailing());
        const size=Math.min(node.y-.51,range(trailing,.043,.082));
        const tone=new THREE.Color(.058,.078,.043).multiplyScalar(range(trailing,.27,.94));
        place(cupped,node.x,node.y,node.z,range(trailing,1.37,2.66),
          yaw+range(trailing,-1.25,1.25),trailing()-.5,size,tone);
      }
    };
    for(let i=0;i<9;i++){
      const a=-.52-.371*i, c=1.77+range(r,-.045,.045);
      const elbow=twig(onBed(a,c,.455),onBed(a+.05,c-.026,.637),range(r,.021,.038));
      // The planted side hangs over the inner rim in short sprays.
      // Retain glimpses of soil between them, particularly at the bend.
      for(let j=0;j<(i===5 ? 1 : 4);j++){
        const tip=onBed(a+range(trailing,-.16,.10),range(trailing,1.368,1.465),range(trailing,.558,.686));
        drape(elbow,tip,Math.atan2(-GATE.cx,-GATE.cz));
      }
      for(let j=0;j<5;j++){
        const tip=onBed(a+range(r,-.20,.20),c+range(r,-.22,.24),range(r,.73,.88));
        twig(elbow,tip,.014);
        if(j%2===0)rosette(tip,.078,false);
      }
    }
    // IMG_3170. The rounded end exposes stocky forks against the soil.
    for(let i=0;i<5;i++){
      const c=1.57+i*.099;
      const root=onBed(-3.55-.107*Math.sin(i*.79),c,.45);
      const split=twig(root,onBed(-3.671,c+range(r,-.074,.074),range(r,.53,.608)),.028);
      for(let j=0;j<4;j++){
        const end=twig(split,onBed(range(r,-3.88,-3.61),c+range(r,-.122,.122),range(r,.69,.79)),.016);
        if(j%2)rosette(end,.084,false);
        // Fan out under the rolled lip of the clipped end. Close the
        // outside corners first, keeping the central wood visible.
        const t=(i+r())*Math.PI/5;
        const tip=onBed(-3.6-.318*Math.sin(t),1.775-.315*Math.cos(t),range(r,.55,.68));
        twig(split,tip,.007);
        if(i!==2 && j%2) drape(split,tip,Math.atan2(-GATE.ax,-GATE.az));
        const count=Math.ceil((i===2 ? 5 : 16)*Math.sqrt(D));
        for(let k=0;k<count;k++){
          const bud=tip.clone().lerp(split,range(r,0,.56));
          place(cupped,bud.x,bud.y,bud.z,range(r,.32,2.46),k*2.4,r()-.5,
            Math.min(range(r,.056,.09),bud.y-.51),green(r,1).multiplyScalar(range(r,.37,.83)));
        }
      }
    }
  }

  // Append after every existing blade so its shader seed stays stable.
  for(const batch of [patioLeaves,spurLeaves,outerGrowth,apron]) {
    for(let i=0;i<batch.mats.length;i++){
      cupped.mats.push(batch.mats[i]);
      cupped.cols.push(batch.cols[i]);
    }
  }
  plantGatewayPatio({ foldedHedges: true, deckRow: [DECK.x0 + 0.6, patioWest, DECK.z1 - 0.55], leaf: leafS, hedge: hedgeS, bract: bractS, flower: flowerS, cores, density: D, place, trunk });

  // IMG_2204 x646 and x816, IMG_2206 x1380. The left pair overlap
  // below a broad flowering crown. A taller single stem stands at the
  // alley end. Estimate offsets from the striped bay on terrace edge 10.
  // Keep the gateway meshes and existing instance numbering unchanged.
  const terraceSwords = new Scatter(yucca, M.fronds);
  {
    const blades = mulberry32(22040816);
    const tuft = (along:number, depth:number, height:number, size:number, lean:number) => {
      const edge = westEdges[10];
      const stem = eastBranch([0,.43,1].map(t => {
        const [x,z] = edge.point(along+lean*t*t, depth+.065*t);
        const [a,c] = toLocal(WALK,x,z);
        return [a,c,westPatioY-.04+(height+.04)*t,.049-.022*t];
      }), trunks);
      for (let i=0; i<102; i++) {
        const age = i/102;
        const length = size*range(blades,.74,1.05)*(.77+.23*Math.sin(age*Math.PI));
        const pose = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(
          -age*2.68+range(blades,-.13,.09), 2.4*i+blades()*.19, range(blades,-.18,.18), "YXZ"));
        pose.scale(new THREE.Vector3(length*.082,length,length));
        pose.setPosition(stem.getPointAt(1-.18*age/height));
        const tone = new THREE.Color(.27,.32,.085).multiplyScalar(range(blades,.71,1.26)*(1-.48*age));
        terraceSwords.add(pose,tone);
      }
    };
    tuft(3.48,1.66,1.86,.46,.08);
    tuft(3.48,1.96,1.27,.51,-.05);
    tuft(-.11,1.81,2.20,.51,-.10);

    // IMG_2204 x585–670 and x770–850. The west vine spills sideways
    // across the iron balcony. The alley vine climbs more steeply.
    // Join each to its existing cane above the striped cassette. Leaves
    // grow on staggered twigs so the light can filter through the forks.
    const wood = mulberry32(22060625), bloom = mulberry32(22040813);
    for (const side of [-1,1]) {
      const fork = shadeShoots.filter(s=>s.side===side).pop();
      if (!fork) continue;
      const {joint,node} = fork;
      const west = side<0;
      const cane = (a:THREE.Vector3,b:THREE.Vector3,r:number) => {
        trunk(a.x,a.y,a.z,b.x,b.y,b.z,r,r*.66);
        return b;
      };
      const base = cane(joint,node(-.08,4.03,.54),.021);
      const bud = new THREE.Vector3();
      const branch = (start:THREE.Vector3, knots:[number,number,number][], radius:number) => {
        let root = start;
        for (const [u,y,v] of knots) {
          const next = cane(root,node(u,y,v),radius);
          radius *= .76;
          // Short leafy side branches and longer trailing flower sprays.
          const count = 8+Math.floor(wood()*5);
          for (let i=0; i<count; i++) {
            const a = root.clone().lerp(next,(i+wood())/count);
            const turn = (i%2 ? 1 : -1)*range(wood,.11,.26);
            const drop = wood()<.35;
            const h = y+range(wood,-.17,.17);
            const out = range(wood,.61,.96);
            const b = cane(a,node(u+turn*.42,Math.max(3.92,h),out),.005);
            const end = cane(b,node(THREE.MathUtils.clamp(u+turn,west ? -1.10 : -.74,.65),
              Math.max(3.85,h+(drop ? -.2 : .13)),out+range(wood,-.13,.14)),.003);
            const pink = wood() < (west ? .73 : .49);
            const n = Math.ceil(9*Math.sqrt(D));
            for (let k=0; k<n; k++) {
              const f = (k+.83)/n;
              if (f<.5) bud.lerpVectors(a,b,f*2);
              else bud.lerpVectors(b,end,f*2-1);
              const angle=2.4*k+i;
              for (const yaw of [angle,angle+Math.PI])
                place(leafS,bud.x,bud.y,bud.z,range(bloom,.72,2.36),yaw,range(bloom,-.61,.61),
                  range(bloom,.082,.138),green(bloom,k<n/2 ? 1 : 0));
              if (pink && k>=n-3)
                place(bractS,bud.x,bud.y,bud.z,bloom()*6,angle,bloom()*6,
                  range(bloom,.054,.083),magenta(bloom));
            }
          }
          root = next;
        }
        return root;
      };
      const split = branch(base,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);
      if (west) {
        const outer = branch(split,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);
        branch(outer,[[-.92,4.12,.91],[-.97,3.98,.98]],.007);
        branch(outer,[[-.83,4.41,.76],[-.93,4.49,.85]],.006);
        branch(split,[[-.31,4.52,.73],[-.43,4.61,.85]],.01);
        branch(base,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011);
      } else {
        branch(split,[[-.39,4.49,.68],[-.49,4.71,.78]],.011);
        branch(split,[[-.42,4.22,.82],[-.57,4.04,.92]],.009);
        branch(split,[[-.08,4.54,.77],[.03,4.79,.68]],.009);
        branch(base,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011);
      }
    }
  }

  // Retain the six-point leaf profile and every other sample on a
  // petal arc at a distance. All use the original normals and UVs.
  const simpleLeaf = [0,2,3, 0,3,4, 0,4,5, 0,5,6];
  const simpleBloom = (petals: number) => {
    const indices: number[] = [];
    for (let i=0; i<8*petals; i+=8) indices.push(i,i+1,i+3, i,i+3,i+5, i,i+5,i+7);
    return indices;
  };
  group.add(poolPaddles.build("pool-strelitzia")!);
  group.add(...cupped.leafBatches("elena-gate-hedge", mobile ? 2 : 0, distantLeaf));
  const poolVertex = mounds.reduce((n,g) => n + g.getAttribute("position").count, 0);
  const poolIndex = mounds.reduce((n,g) => n + (g.index ?? g.getAttribute("position")).count, 0);
  // IMG_2204 and IMG_2206, o7/o8. Torn straw-coloured sheaths at the
  // feet of the fans sit in patches of exposed earth. Append to existing
  // batches to preserve all earlier blade IDs. Extents are provisional.
  {
    const roots = mulberry32(22042206);
    for (const [x,z] of poolFeet) {
      // IMG_2206. The earth tails off into worn grass between the fans.
      // Stretch the inner margins along the o7–o8 axis, keeping the side
      // facing the coping narrow. The provisional crest is 18 mm high.
      const inward = x===-178.87 ? 1 : -1;
      const soil = new THREE.SphereGeometry(1,12,3,0,Math.PI*2,0,Math.PI/2);
      const p = soil.getAttribute("position");
      for (let i=0; i<p.count; i++) {
        const u=p.getX(i), v=p.getZ(i), h=p.getY(i);
        const ripple=.10*Math.sin(9*u+5*v+x)+.06*Math.cos(11*v-4*u);
        const along=(u*inward>0 ? .335 : .224)*u*(1+ripple);
        const across=(v<0 ? .157 : .216)*v*(1-ripple);
        const lift=.023*h*h-.005+.035*ripple*(1-h);
        p.setXYZ(i,.919*along+.395*across,lift,-.395*along+.919*across);
      }
      soil.computeVertexNormals();
      soil.translate(x,0,z);
      mounds.push(soil);
      trunk(x,-.012,z,x+.018,.24,z+.013,.119,.058);
      // The older outer sheaths peel away below the upright green ones.
      for (let j=0;j<18;j++) {
        const a=2.4*j+range(roots,-.18,.18);
        const age=j/17, radius=.045+.061*age;
        const tone=new THREE.Color(.16,.21,.071).lerp(new THREE.Color(.58,.36,.18),age);
        _p.set(x+radius*Math.sin(a),.005,z+radius*Math.cos(a));
        const peel=.06+age*age*(.93+.37*Math.sin(3*a));
        _e.set(peel,a,range(roots,-.42,.42),"YXZ");
        _s.set(range(roots,.32,.60),(.49-.35*age)*range(roots,.79,1.18),.24);
        // Keep the short dry remnants on o8 clear of the coping in gusts.
        if (inward<0) _s.multiplyScalar(1+.39*Math.min(0,Math.cos(a)));
        bladeS.add(_m.compose(_p,_q.setFromEuler(_e),_s),tone.multiplyScalar(range(roots,.62,1.23)));
      }
    }
  }
  // IMG_2245/2679. Short sprays across the end below the bird of
  // paradise. Append last so wind IDs elsewhere stay fixed. Estimates
  // follow the visible 0.625 m soil surface and the clipped crown.
  {
    const sprig = mulberry32(22452679);
    const axis = new THREE.Vector3(westBend[0]-westTip[0],0,westBend[1]-westTip[1]).normalize();
    const side = new THREE.Vector3(-axis.z,0,axis.x);
    const bud = new THREE.Vector3(), blade = new THREE.Vector3(), cross = new THREE.Vector3();
    const count = Math.round(17*Math.sqrt(D));
    for (let row=0; row<count; row++) for (let col=0; col<count; col++) {
      const o = .656*((col+range(sprig,.08,.92))/count-.5);
      const y = .67 + .67*(row+range(sprig,.08,.92))/count;
      // Match the two linear bevels, keeping each bud just inside.
      const depth = .003 + westBevel(o, y);
      bud.set(westTip[0],y,westTip[1]).addScaledVector(side,o).addScaledVector(axis,depth);
      const phase = sprig()*Math.PI*2;
      const tone = green(sprig,1).multiplyScalar(.75 + .58*(y-.67));
      for (let j=0; j<3; j++) {
        const angle = phase + j*2.094;
        blade.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(axis,-range(sprig,.34,.97));
        blade.y = Math.sin(angle)+.22;
        if (y < .74) blade.y = Math.abs(blade.y);
        blade.normalize();
        cross.crossVectors(axis,blade).normalize().applyAxisAngle(blade,range(sprig,-.54,.54));
        const size = range(sprig,.068,.107);
        _m.makeBasis(cross,blade,_s.crossVectors(cross,blade)).scale(_s.setScalar(size)).setPosition(bud);
        hedgeS.add(_m,tone.clone().multiplyScalar(range(sprig,.72,1.46)));
      }
    }
  }
  // North pool, east side and south-west corner (areas/NP2). Last, so all the planting above keeps its random draws.
  const vineTone = mulberry32(2208);
  {
    // IMG_3168: clipped by hand, with rounded shoulders and leaf to the ground. Leaves grow on every face of the core.
    const leaf = mulberry32(31681);
    for (const { from, to, height, depth, leaf: size } of [...northSides.hedges.map((h) => ({ ...h, leaf: 0 })), isabelHedge, laneHedge]) {
      const len = Math.hypot(to[0] - from[0], to[1] - from[1]), ux = (to[0] - from[0]) / len, uz = (to[1] - from[1]) / len;
      const [cx, cz] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      const half = new THREE.Vector3(len / 2, height / 2, depth / 2), round = 0.2;
      const skin = (q: THREE.Vector3, grow: number) => {
        // Pull the corners in to a radius, then let the clipped face wander a few centimetres.
        const inner = new THREE.Vector3(Math.max(-half.x + round, Math.min(half.x - round, q.x)), Math.min(half.y - round, q.y), Math.max(-half.z + round, Math.min(half.z - round, q.z)));
        const out = q.clone().sub(inner);
        const n = out.lengthSq() > 1e-8 ? out.normalize() : new THREE.Vector3(0, 1, 0);
        const wave = 0.035 * Math.sin(q.x * 5.1 + q.y * 2.3) + 0.025 * Math.sin(q.y * 7.7 + q.z * 4 + q.x * 1.7);
        return { at: inner.addScaledVector(n, round + wave + grow), n };
      };
      const core = new THREE.BoxGeometry(len, height, depth, Math.ceil(len / 0.2), 7, 5), pos = core.getAttribute("position");
      for (let i = 0; i < pos.count; i++) { const { at } = skin(new THREE.Vector3().fromBufferAttribute(pos, i), -0.13); pos.setXYZ(i, at.x, at.y, at.z); }
      core.computeVertexNormals();
      core.rotateY(-Math.atan2(uz, ux));
      core.translate(cx, height / 2, cz);
      cores.push(core);
      const areas = [len * depth, len * height, len * height, depth * height, depth * height], total = areas.reduce((a, b) => a + b);
      for (let i = 0; i < total * (size ? 620 : 400) * Math.max(D, 0.7); i++) {
        let pick = leaf() * total, f = 0;
        while (pick > areas[f] && f < 4) pick -= areas[f++];
        const [a, b] = [leaf() * 2 - 1, leaf() * 2 - 1];
        const q = f === 0 ? new THREE.Vector3(a * half.x, half.y, b * half.z)
          : f < 3 ? new THREE.Vector3(a * half.x, b * half.y, (f === 1 ? 1 : -1) * half.z)
          : new THREE.Vector3((f === 3 ? 1 : -1) * half.x, a * half.y, b * half.z);
        const { at, n } = skin(q, range(leaf, -0.13, 0.03)), y = at.y + height / 2;
        if (y < 0.05) continue;
        const nx = ux * n.x - uz * n.z, nz = uz * n.x + ux * n.z;
        // The plinth's own hedge is small-leaved and matt: carry it on in the same leaf.
        const tint = green(leaf, size && leaf() < 0.22 ? 2 : 1);
        place(size ? hedgeS : leafS, cx + ux * at.x - uz * at.z, y, cz + uz * at.x + ux * at.z, Math.acos(Math.max(-1, Math.min(1, n.y))) + range(leaf, 0.1, 1.25), Math.atan2(nx, nz) + range(leaf, -0.8, 0.8), range(leaf, -0.8, 0.8), size ? range(leaf, 0.72, 1.28) * size : range(leaf, 0.08, 0.125), size ? tint.multiplyScalar(0.64 + 0.52 * Math.min(1, y / height)) : tint);
      }
      for (let s = 0.3; s < len; s += 0.6) obstacles.push({ x: from[0] + ux * s, z: from[1] + uz * s, r: depth / 2 + 0.05 });
    }
  }
  // Loose shrubs: a small dark heart inside, then sprays of leaf thrown well past it so the outline stays ragged.
  for (const { at, bloom } of northSides.mounds) for (const [x, z, a, b, h] of at) {
    const heart = new THREE.IcosahedronGeometry(1, 3), pos = heart.getAttribute("position");
    const lobe = (nx: number, ny: number, nz: number) => 1 + 0.13 * Math.sin(nx * 5 + ny * 3 + x) + 0.1 * Math.sin(nz * 6 - ny * 5 + z);
    // Full to the ground: the lower half keeps the width of the middle.
    const skirt = (ny: number) => ny < 0 ? 0.92 / Math.max(0.3, Math.sqrt(1 - ny * ny)) : 1;
    for (let i = 0; i < pos.count; i++) {
      const [nx, ny, nz] = [pos.getX(i), pos.getY(i), pos.getZ(i)], r = 0.36 * lobe(nx, ny, nz) * skirt(ny);
      pos.setXYZ(i, x + nx * r * a, Math.max(0, h * (0.38 + 0.36 * ny)), z + nz * r * b);
    }
    heart.computeVertexNormals();
    cores.push(heart);
    const full = Math.max(D, 0.8), n = 1500 * (a + b) * h * full; // never thin enough to show the heart
    for (let i = 0; i < n; i++) {
      const u = vineTone() * 2 - 1, turn = vineTone() * Math.PI * 2, w = Math.sqrt(1 - u * u);
      const [nx, ny, nz] = [w * Math.cos(turn), u, w * Math.sin(turn)], deep = Math.pow(vineTone(), 0.6);
      const r = lobe(nx, ny, nz) * (0.3 + 0.7 * deep) * skirt(ny);
      const y = h * (0.44 + 0.52 * ny * (0.6 + 0.4 * deep) * lobe(nx, ny, nz));
      if (y < 0.04) continue;
      const px = x + nx * r * a, pz = z + nz * r * b;
      if (bloom && deep > 0.35 && ny > -0.45 && vineTone() < bloom.share * (0.6 + 0.8 * Math.max(0, Math.sin(nx * 7 + nz * 5 + ny * 6)))) {
        const tone = new THREE.Color(...bloom.colour).multiplyScalar(range(vineTone, 0.7, 1.35));
        place(bloom.share > 0.3 ? bractS : flowerS, px, y, pz, vineTone() * 6, vineTone() * 6, vineTone() * 6, range(vineTone, 0.05, 0.075), tone);
      } else place(leafS, px, y, pz, Math.acos(u) + range(vineTone, -0.9, 0.9), Math.atan2(nx, nz) + range(vineTone, -0.9, 0.9), range(vineTone, -0.9, 0.9), range(vineTone, 0.08, 0.135), green(vineTone, 0));
    }
    obstacles.push({ x, z, r: Math.min(a, b) * 0.8 });
  }
  for (const t of northSides.trees) tree(...t.at, t.height, t.crown, t.pollard);
  climb(northSides.vines, mulberry32(3168));
  // Last in every batch and on its own seed, so no earlier plant changes.
  // South gate bench: columnar evergreens and geraniums in the planter (IMG_2334, IMG_2335).
  {
    const grow = mulberry32(23342192);
    for (const { at: [x, z], radius: r, height } of benchPlants.cypresses) {
      const y0 = benchPlants.soil, tiers = Math.round(height / (r * 0.5));
      trunk(x, y0, z, x, y0 + height * 0.5, z, 0.05, 0.035);
      // Broad and shaggy: each tier wanders and swells a little.
      for (let k = 0; k < tiers; k++) {
        const t = k / (tiers - 1), s = r * (t > 0.85 ? 0.72 : range(grow, 0.84, 1));
        leafBall(x + range(grow, -0.05, 0.05), y0 + r * 0.8 + (height - r * 1.6) * t, z + range(grow, -0.05, 0.05), s, 520, 0, hedgeS, 0.07, undefined, grow);
      }
    }
    // Geraniums sprawl over the rim on short stems, with broad leaves and a few turning yellow.
    for (const { at: [x, z], radius: r } of benchPlants.geraniums)
      for (let i = 0; i < 150 * D; i++) {
        const turn = grow() * 6.283, out = r * 1.15 * Math.sqrt(grow()), y = benchPlants.soil + 0.08 + (r * 1.5) * (1 - (out / (r * 1.3)) ** 2) * range(grow, 0.45, 1);
        const px = x + Math.cos(turn) * out, pz = z + Math.sin(turn) * out;
        if (i % 9 === 0) trunk(x, benchPlants.soil, z, px, y, pz, 0.008, 0.005);
        const tone = green(grow, 1).multiplyScalar(range(grow, 0.9, 1.5));
        if (grow() < 0.1) tone.setRGB(0.42, 0.27, 0.04);
        place(leafS, px, y, pz, range(grow, -0.7, 0.7), grow() * 6.283, range(grow, -0.7, 0.7), range(grow, 0.1, 0.16), tone);
      }
    // Woody bougainvillea lying along the arch, thin on top with a few flowers (IMG_2334).
    const line = new THREE.CatmullRomCurve3(benchPlants.climber.map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < 20; i++) {
      const a = line.getPoint(i / 20), b = line.getPoint((i + 1) / 20);
      trunk(a.x, a.y, a.z, b.x, b.y, b.z, 0.016, 0.015);
    }
    for (let i = 0; i < 34; i++) {
      const p = line.getPoint(grow()), q = new THREE.Vector3(p.x + range(grow, -0.22, 0.22), p.y + range(grow, 0.02, 0.26), p.z + range(grow, -0.22, 0.22));
      trunk(p.x, p.y, p.z, q.x, q.y, q.z, 0.005, 0.003);
      for (let k = 0; k < 7; k++) {
        const t = grow(), pink = i % 11 === 0 && k > 2;
        place(pink ? bractS : leafS, p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, p.z + (q.z - p.z) * t, grow() * 6, grow() * 6, grow() * 6, range(grow, 0.05, 0.085), pink ? magenta(grow) : green(grow).multiplyScalar(1.3));
      }
    }
  }

  // Restore one-based instance IDs across gaps left by trimmed lawn blades.
  while (turfSeeds.length < tuftS.mats.length) turfSeeds.push(++turfSeed);
  tuftS.geo.setAttribute("aSeed",new THREE.InstancedBufferAttribute(Uint16Array.from(turfSeeds),1));
  // 4. Meshes.
  const out = [
    corolla.build("patio-hibiscus-petals"), pollen.build("patio-hibiscus-stamens"),
    ...leafS.leafBatches("leaves", mobile ? 20 : 0, simpleLeaf),
    ...hedgeS.leafBatches("hedge-leaves", mobile ? 16 : 0, simpleLeaf),
    bigLeafS.build("big-leaves"),
    ...bractS.leafBatches("bougainvillea", mobile ? 20 : 0, simpleBloom(3)),
    ...flowerS.leafBatches("flowers", mobile ? 24 : 0, simpleBloom(5)),
    fanS.build("fan-palms"), featherS.build("feather-palms"), sprayS.build("feathery-trees"), bladeS.build("blades"), tuftS.build("lawn-tufts"),
    petalS.build("fallen-petals"), dryS.build("dry-leaves"), herbS.build("herbs"), straps.build("elena-straps"),
    terraceSwords.build("north-terrace-yuccas"),
  ];
  if (wires.vertexCount) {
    const wm = new THREE.Mesh(wires.build(), M.ironBlack);
    wm.castShadow = true;
    wm.receiveShadow = true;
    group.add(wm);
  }
  for (const m of out) if (m) group.add(m);
  const mergeAdd = (list: THREE.BufferGeometry[], mat: THREE.Material, name: string) => {
    if (!list.length) return;
    const stationary = list === trunks || list === cores || list === eastWood || list === trainedWood;
    const ranges = mobile && stationary ? staticRanges(list) : undefined;
    const merged = mergeGeoms(list);
    const mesh = new THREE.Mesh(merged, mat);
    if (ranges) addStaticRanges(mesh,ranges);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = name;
    group.add(mesh);
    return mesh;
  };
  mergeAdd(trunks, M.bark, "trunks");
  if (eastWood.length) mergeAdd(eastWood, bark(new THREE.Color(.064,.055,.046), "elena-east-bark"), "elena-east-wood");
  // Provisional grey-brown bark on the pair and lawn standard (IMG_2197, 2342).
  trainedWood.push(...standardWood);
  mergeAdd(trainedWood,bark(new THREE.Color(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood");
  mergeAdd(palmTrunks, M.palmBark, "palm-trunks");
  mergeAdd(hedgeCores, M.foliageCore, "hedge-cores");
  mergeAdd(cores, M.foliageCore, "foliage-cores");
  const soil = mergeAdd(mounds, M.soilMound, "soil-mounds");
  if (soil && poolIndex && poolIndex < soil.geometry.index!.count)
    addSoilRanges(soil, poolVertex, poolIndex);
  return { group, obstacles, emitters };
}

/** Merge non-indexed or indexed geometries with position / normal / uv into one indexed geometry. */
export function mergeGeoms(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (const g0 of list) {
    const g = g0.index ? g0 : g0;
    const base = pos.length / 3;
    const p = g.getAttribute("position");
    const n = g.getAttribute("normal");
    const u = g.getAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i));
      else nor.push(0, 1, 0);
      if (u) uv.push(u.getX(i), u.getY(i));
      else uv.push(0, 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + base);
    else for (let i = 0; i < p.count; i++) idx.push(base + i);
    g0.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  out.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}
