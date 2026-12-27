import { addPortalFittings, portalWindow } from "./elena-portal-fittings";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import data from "../data/elena_walkway.json";
import skeleton from "../public/map/skeleton.json";
import { clippedHedge, dracaena, scheffleraBush } from "./clipped-plants";
import { blankPlaqueCanvas, doorMatCanvas, elenaFloorCanvas, FLOOR_UNITS, gravelCanvas, hatchCanvas, letterTilesCanvas, lionTilesCanvas, pebbleCanvas, plainTileCanvas, studCanvas, warningCanvas } from "./elena-walkway-canvas";
import { centroid } from "./geom";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Calle Elena covered walkway (registry part 6265201UF1366N_part5): plastered walls with the raised door
 * recesses, four deep entrance bays, double doors, shuttered windows, end arches, portal steps, ledges and
 * ramp, patterned floor and pebble mat, signs and fittings. Everything is read from the `measured` block of
 * data/elena_walkway.json; the older fields there belong to the original Afterlight and are not drawn here.
 * Built in the walkway's own frame (x along it, z across, +z north) and stood on the lane level at the
 * middle of its east end. The registry ring, the storey above, the roofs and collision are untouched. The
 * neighbouring houses only have holes drawn in their walkway walls where the bays and windows go in
 * (openElenaWalkwayWalls). Nothing here is solid.
 */
export const elenaWalkway = data;
const F = data.frame, O = F.origin as Vec2, U = F.along as Vec2, N = F.across as Vec2;
const HALF = F.halfWidth, LEN = F.length, M = data.measured, RISE = data.level.rise;
const P = M.portal, W = M.walls.halfWidth, PIER = M.arches.east[1], WEST = M.arches.west[0], SPLIT = P.split;
/** The lane surface sits this far above the terrain datum (the walk's own 0.06). */
const LANE = 0.06;
const FLOOR = LANE + RISE;
/** Outer face of the lining: past the houses' registry walls, so those stand inside it. */
const OUT = 1.66;
/** ?walkway=off draws the model without these details (and their ground offset), for before/after renders. */
const off = (): boolean => new URLSearchParams(location.search).get("walkway") === "off";
const STEP_TOP = P.risers.length;
const stepEnd = P.risers[STEP_TOP - 1];

export const walkwayPoint = (a: number, b: number): Vec2 => [O[0] + U[0] * a + N[0] * b, O[1] + U[1] * a + N[1] * b];
const along = (x: number, z: number) => (x - O[0]) * U[0] + (z - O[1]) * U[1];
const across = (x: number, z: number) => (x - O[0]) * N[0] + (z - O[1]) * N[1];
/** The footprint the floor, steps and ramp stand in: the registry strip between its two long sides. */
export const walkwayRing = (): Vec2[] => [walkwayPoint(0, -HALF), walkwayPoint(LEN, -HALF), walkwayPoint(LEN, HALF), walkwayPoint(0, HALF)];

/** Whether a ground-floor wall position lies on the walkway's side walls or portal faces (generic shutters are skipped there). */
export function inElenaWalkway(x: number, z: number): boolean {
  if (off()) return false;
  if (portalWindow(x, z)) return true;
  const a = along(x, z), b = across(x, z);
  return a > -0.4 && a < LEN + 0.4 && Math.abs(b) < HALF + 0.4;
}

/** Floor height above the lane at a point of the walkway: steps on the south share, ramp on the north, then level. The narrow ledges along the walls are drawn but not stood on, so walking stays as it was. */
export function walkwayRise(a: number, b: number): number | undefined {
  if (a < 0 || a > LEN || b < -HALF || b > HALF) return undefined;
  if (b <= SPLIT) return (RISE * P.risers.filter((r) => a >= r).length) / STEP_TOP;
  return RISE * Math.min(1, a / P.rampLength);
}
/** Extra ground height the player stands on over the smooth terrain, so walking meets the visible floor. */
export function elenaWalkwayGroundOffset(x: number, z: number): number {
  if (off()) return 0;
  const rise = walkwayRise(along(x, z), across(x, z));
  return rise === undefined ? 0 : Math.max(0, siteY(O[0], O[1]) + rise - siteY(x, z));
}

type Side = (typeof M.sides)[number];
/** How far the houses' lane walls beside the arch are carried down below their floor level, to under the lane. */
const FOOT = 0.6;
const passage = (skeleton.buildings as unknown as { id: string; ring: Vec2[] }[]).find((b) => b.id === data.passageId);
/** Underside of the storey above, in the walkway's own heights. */
function soffitY(): number {
  if (!passage) throw new Error(`registry part ${data.passageId} not found`);
  const c = centroid(passage.ring);
  // The registry block over the walkway is lifted 2.6 m (src/slice-buildings.ts PASSAGE_HEADROOM) at its own terrain level.
  return 2.6 + siteY(c.x, c.z) - siteY(O[0], O[1]);
}

/**
 * Draws the holes the bays and windows need in a neighbouring house's walkway wall. Only that flat wall is
 * redrawn, as the same surface with rectangles left out; its footprint, height, roof and material groups stay.
 * `geometry` is the house's extrusion (cap group, then wall group), standing at terrain level `base`.
 */
export function openElenaWalkwayWalls(geometry: THREE.BufferGeometry, base: Vec2): void {
  if (off()) return;
  const attribute = (name: string) => geometry.getAttribute(name) as THREE.BufferAttribute;
  const wall = geometry.groups[1], pos = attribute("position"), uv = attribute("uv"), nor = attribute("normal");
  if (!wall || geometry.index) return;
  const lift = siteY(O[0], O[1]) - siteY(base[0], base[1]), top = soffitY() + lift + 0.02;
  type Vert = { p: THREE.Vector3; t: THREE.Vector2; n: THREE.Vector3 };
  const vert = (i: number): Vert => ({ p: new THREE.Vector3().fromBufferAttribute(pos, i), t: new THREE.Vector2().fromBufferAttribute(uv, i), n: new THREE.Vector3().fromBufferAttribute(nor, i) });
  const out: Vert[] = [];
  let changed = false;
  for (let i = 0; i < wall.count; i += 6) {
    const six = Array.from({ length: 6 }, (_, k) => vert(wall.start + i + k));
    const ys = six.map((v) => v.p.y), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const low = six.filter((v) => v.p.y - y0 < 1e-4), A = low[0], B = low.find((v) => v.p.distanceTo(A.p) > 1e-3);
    const C = six.find((v) => y1 - v.p.y < 1e-4 && Math.hypot(v.p.x - A.p.x, v.p.z - A.p.z) < 1e-3);
    const a0 = along(A.p.x, A.p.z), b0 = across(A.p.x, A.p.z), a1 = B ? along(B.p.x, B.p.z) : 0, b1 = B ? across(B.p.x, B.p.z) : 0;
    const side = M.sides.find((s) => Math.sign(b0) === s.side);
    // The house keeps one floor level, which leaves its lane wall hanging 0.3 to 0.5 m over the lane beside the arch.
    // Carry that wall down to the ground as the same surface.
    const lane = B && C && Math.max(a0, a1) < 1.3 && Math.abs(b0) > 1.6 && Math.abs(b1) > 1.6 && Math.max(Math.abs(b0), Math.abs(b1)) < 6.9;
    if (lane) {
      const drop = -FOOT / (y1 - y0), flip = B.p.clone().sub(A.p).cross(C.p.clone().sub(A.p)).dot(A.n) < 0;
      const down = (v: Vert): Vert => ({ p: v.p.clone().addScaledVector(C.p.clone().sub(A.p), drop), t: v.t.clone().addScaledVector(C.t.clone().sub(A.t), drop), n: A.n.clone() });
      const [a, b, c, d] = [down(A), down(B), B, A];
      out.push(...six, ...(flip ? [a, c, b, a, d, c] : [a, b, c, a, c, d])); changed = true; continue;
    }
    const facing = B && C && side && y1 > top && Math.abs(b0) < 1.9 && Math.abs(b1) < 1.9 && Math.min(a0, a1) < side.recess[0] && Math.max(a0, a1) > side.window.along[1];
    if (!facing) { out.push(...six); continue; }
    changed = true;
    const s = (a: number) => (a - a0) / (a1 - a0), h = (y: number) => (y - y0) / (y1 - y0);
    const holes = [
      ...side.niches.map((n) => [n.along[0] - 0.03, n.along[1] + 0.03, FLOOR + lift - 0.04, top]),
      [side.window.along[0] - 0.03, side.window.along[1] + 0.03, FLOOR + lift + side.window.up[0] - 0.03, FLOOR + lift + side.window.up[1] + 0.03],
    ].map(([p, q, u, v]) => ({ s0: Math.min(s(p), s(q)), s1: Math.max(s(p), s(q)), h0: Math.max(0, h(u)), h1: h(v) }));
    const cuts = [0, 1, ...holes.flatMap((o) => [o.s0, o.s1])].sort((p, q) => p - q);
    const mix = (u: number, v: number): Vert => ({
      p: A.p.clone().addScaledVector(B.p.clone().sub(A.p), u).addScaledVector(C.p.clone().sub(A.p), v),
      t: A.t.clone().addScaledVector(B.t.clone().sub(A.t), u).addScaledVector(C.t.clone().sub(A.t), v), n: A.n.clone(),
    });
    // Keep the winding of the wall it replaces.
    const flip = B.p.clone().sub(A.p).cross(C.p.clone().sub(A.p)).dot(A.n) < 0;
    const quad = (u0: number, u1: number, v0: number, v1: number) => {
      if (u1 - u0 < 1e-6 || v1 - v0 < 1e-6) return;
      const [a, b, c, d] = [mix(u0, v0), mix(u1, v0), mix(u1, v1), mix(u0, v1)];
      out.push(...(flip ? [a, c, b, a, d, c] : [a, b, c, a, c, d]));
    };
    for (let k = 0; k + 1 < cuts.length; k++) {
      const u0 = cuts[k], u1 = cuts[k + 1], hole = holes.find((o) => (u0 + u1) / 2 > o.s0 && (u0 + u1) / 2 < o.s1);
      if (hole) { quad(u0, u1, 0, hole.h0); quad(u0, u1, hole.h1, 1); } else quad(u0, u1, 0, 1);
    }
  }
  if (!changed) return;
  const caps = Array.from({ length: wall.start }, (_, i) => vert(i)), all = [...caps, ...out];
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(all.flatMap((v) => v.p.toArray()), 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(all.flatMap((v) => v.t.toArray()), 2));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(all.flatMap((v) => v.n.toArray()), 3));
  wall.count = out.length;
}

function texture(canvas: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Collects pieces by name and material, then adds one mesh for each. */
class Kit {
  private bins = new Map<string, { name: string; mat: THREE.Material; geos: THREE.BufferGeometry[]; shadows: boolean }>();
  add(geo: THREE.BufferGeometry, mat: THREE.Material, name: string, shadows = true): void {
    const key = `${name}|${mat.uuid}`, bin = this.bins.get(key) ?? { name, mat, geos: [], shadows };
    bin.geos.push(geo.index ? geo.toNonIndexed() : geo); this.bins.set(key, bin);
  }
  /** A box between two along values, two distances out from the centre line on one side, and two heights. */
  box(side: number, a: number[], d: number[], y: number[], mat: THREE.Material, name: string): void {
    const g = new THREE.BoxGeometry(Math.abs(a[1] - a[0]), Math.abs(y[1] - y[0]), Math.abs(d[1] - d[0]));
    this.add(g.translate((a[0] + a[1]) / 2, (y[0] + y[1]) / 2, side * (d[0] + d[1]) / 2), mat, name);
  }
  /** A level surface whose picture is laid in metres: `size` to a repeat, from the corner `from`. */
  flat(a: number[], c: number[], y: number, mat: THREE.Material, name: string, size: Vec2 = [1, 1], from: Vec2 = [0, 0]): void {
    const g = new THREE.PlaneGeometry(a[1] - a[0], c[1] - c[0]).rotateX(-Math.PI / 2).translate((a[0] + a[1]) / 2, y, (c[0] + c[1]) / 2);
    const p = g.getAttribute("position"), uv = g.getAttribute("uv");
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - from[0]) / size[0], (p.getZ(i) - from[1]) / size[1]);
    this.add(g, mat, name, false);
  }
  /** A picture on a wall that faces the centre line. */
  picture(side: number, a: number[], y: number[], d: number, mat: THREE.Material, name: string): void {
    const g = new THREE.PlaneGeometry(a[1] - a[0], y[1] - y[0]);
    if (side === 1) g.rotateY(Math.PI);
    this.add(g.translate((a[0] + a[1]) / 2, (y[0] + y[1]) / 2, side * d), mat, name, false);
  }
  /** A picture on a wall that faces along the walkway: `face` +1 looks west, -1 looks east. */
  pictureAcross(face: number, side: number, a: number, d: number[], y: number[], mat: THREE.Material, name: string): void {
    const g = new THREE.PlaneGeometry(Math.abs(d[1] - d[0]), y[1] - y[0]).rotateY(face * Math.PI / 2);
    this.add(g.translate(a + face * 0.004, (y[0] + y[1]) / 2, side * (d[0] + d[1]) / 2), mat, name, false);
  }
  into(root: THREE.Object3D): void {
    for (const { name, mat, geos, shadows } of this.bins.values()) {
      const m = new THREE.Mesh(mergeGeometries(geos), mat);
      m.name = name; m.castShadow = m.receiveShadow = shadows; if (!shadows) m.receiveShadow = true; root.add(m);
    }
  }
}

/** An upright plate in the along-height plane or the across-height plane, from an outline. */
const plate = (shape: THREE.Shape, depth: number) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 28 });

export function addElenaWalkway(scene: THREE.Scene, details = false): THREE.Group {
  if (off()) return new THREE.Group();
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.base = O; // drape lifts it by the terrain at the lane end, like a house
  root.rotation.y = Math.atan2(-U[1], U[0]);
  root.position.set(O[0], 0, O[1]);
  const soffit = soffitY(), kit = new Kit();
  // Clean white plaster with no picture: the photographs show plain, freshly painted walls.
  const white = new THREE.MeshStandardMaterial({ color: "#fffcf4", roughness: 0.95, side: THREE.DoubleSide, emissive: "#fff3de", emissiveIntensity: 0.2 });
  // The ceiling faces the ground, which the model lights a dull grey; the photographs show it white.
  const overhead = white.clone(); overhead.color.set("#ffffff"); overhead.emissive.set("#ffffff"); overhead.emissiveIntensity = 0.42;
  // The arches stand beside the house walls in daylight, so they take less of the lift the covered part needs.
  const outside = white.clone(); outside.color.set("#f8f5ee"); outside.emissive.set("#ffffff"); outside.emissiveIntensity = 0.07;
  const solid = (color: string, roughness = 0.6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });
  const picture = (canvas: HTMLCanvasElement, roughness = 0.8, repeat = false, layer = 0) => new THREE.MeshStandardMaterial({
    map: texture(canvas, repeat), roughness, side: THREE.DoubleSide, ...(layer ? { polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer } : {}),
  });
  const brown = solid("#503928", 0.5), brownDark = solid("#39281d", 0.55), brass = solid("#b08a3e", 0.35, 0.5), iron = solid("#2d4a41", 0.6), dark = solid("#1d2123", 0.6);
  const sillRed = solid("#a4492f", 0.7), cover = solid("#7c2a26", 0.75);

  addPortalFittings(kit, root, LANE, outside, iron, brownDark, sillRed, dark);

  // ---- Floor.
  const T = M.floor.tile, unit = M.floor.insert, repeat: Vec2 = [unit * FLOOR_UNITS, unit * FLOOR_UNITS], from = M.floor.insertAt as Vec2;
  const crest = picture(elenaFloorCanvas(false), 0.62, true), varied = picture(elenaFloorCanvas(true), 0.62, true), plain = picture(plainTileCanvas(), 0.72, true);
  /** One floor piece; pieces beyond 0.8 m north carry the ramp side's name, as before. */
  const floor = (a: number[], c: number[], mat: THREE.Material, size = repeat, at = from) => {
    for (const [c0, c1, name] of [[c[0], Math.min(c[1], 0.8), "walkway-floor"], [Math.max(c[0], 0.8), c[1], "walkway-floor-ramp-side"]] as [number, number, string][]) if (c1 - c0 > 1e-6 && a[1] - a[0] > 1e-6) kit.flat(a, [c0, c1], FLOOR, mat, name, size, at);
  };
  const [nl, nw] = P.noseTile, S = -P.stepOuter, R = P.rampOuter, square: Vec2 = [T * 4, T * 4], nose: Vec2 = [nl * 4, nw * 4];
  const mat = M.pebbleMat.along, mw = M.pebbleMat.across, B = M.floor.border, V = M.floor.varied, E = W - B;
  floor([stepEnd, stepEnd + nl], [-S, SPLIT], plain, nose, [stepEnd, -S]);
  floor([PIER, WEST], [-W, -S], plain, square, [PIER, -W]);
  floor([PIER, P.rampLength], [R, W], plain, square, [PIER, W - T]);
  floor([P.rampLength, WEST], [E, W], plain, square, [PIER, W - T]);
  floor([stepEnd + nl, P.rampLength], [-S, SPLIT], crest);
  const m0 = mat[0] - B, m1 = mat[1] + B, n0 = mw[0] - B, n1 = mw[1] + B, v0 = V.along[0], vc = V.across;
  floor([P.rampLength, v0], [-S, E], crest);
  floor([v0, m0], [-S, vc[0]], crest); floor([v0, m0], vc, varied); floor([v0, m0], [vc[1], E], crest);
  floor([m0, m1], [-S, n0], crest); floor([m0, m1], [n1, E], crest);
  floor([m0, mat[0]], [n0, n1], plain, square, [m0, n0]); floor([mat[1], m1], [n0, n1], plain, square, [mat[1], n0]);
  floor(mat, [n0, mw[0]], plain, square, [mat[0], n0]); floor(mat, [mw[1], n1], plain, square, [mat[0], mw[1]]);
  floor([m1, WEST], [-S, E], crest);
  floor([WEST, LEN], [-M.arches.half - 0.01, M.arches.half + 0.01], crest);
  const pebble = new THREE.PlaneGeometry(mat[1] - mat[0], mw[1] - mw[0]).rotateX(-Math.PI / 2).translate((mat[0] + mat[1]) / 2, FLOOR, (mw[0] + mw[1]) / 2);
  kit.add(pebble, picture(pebbleCanvas(1024, Math.round(1024 * (mw[1] - mw[0]) / (mat[1] - mat[0]))), 0.95), "walkway-pebble-mat", false);

  // ---- Steps: white risers, a row of long tiles on each edge and square tiles behind (IMG_2459, 2518, 2689).
  const stepY = (i: number) => LANE + (RISE * (i + 1)) / STEP_TOP;
  P.risers.forEach((r, i) => {
    const y = stepY(i), next = P.risers[i + 1];
    if (next !== undefined) {
      kit.flat([r, r + nl], [-S, SPLIT], y, plain, `walkway-step-tread-${i + 1}`, nose, [r, -S]);
      kit.flat([r + nl, next], [-S, SPLIT], y, plain, `walkway-step-tread-${i + 1}`, square, [r + nl, -S]);
    }
    kit.add(new THREE.PlaneGeometry(SPLIT + S, RISE / STEP_TOP).rotateY(-Math.PI / 2).translate(r, y - RISE / STEP_TOP / 2, (SPLIT - S) / 2), white, `walkway-step-riser-${i + 1}`);
  });
  // The steps' open side beside the ramp: a stepped profile above the ramp's slope.
  const profile = new THREE.Shape();
  profile.moveTo(0, LANE); profile.lineTo(P.rampLength, FLOOR); profile.lineTo(stepEnd, FLOOR);
  for (let i = STEP_TOP - 2; i >= 0; i--) { profile.lineTo(P.risers[i + 1], stepY(i + 1)); profile.lineTo(P.risers[i + 1], stepY(i)); }
  profile.lineTo(0, stepY(0)); profile.closePath();
  kit.add(new THREE.ShapeGeometry(profile).translate(0, 0, SPLIT), white, "walkway-step-side");
  // The ledges' white sides, down to the steps and to the ramp.
  kit.add(new THREE.PlaneGeometry(stepEnd - PIER, RISE).translate((PIER + stepEnd) / 2, LANE + RISE / 2, -S), white, "walkway-ledge-side");
  kit.add(new THREE.PlaneGeometry(P.rampLength - PIER, RISE).translate((PIER + P.rampLength) / 2, LANE + RISE / 2, R), white, "walkway-ledge-side");
  // ---- Red studded ramp beside the steps.
  const ramp = new THREE.BufferGeometry(), slope = Math.hypot(P.rampLength, RISE), stud = 0.42;
  ramp.setAttribute("position", new THREE.Float32BufferAttribute([0, LANE, SPLIT, P.rampLength, FLOOR, SPLIT, P.rampLength, FLOOR, R, 0, LANE, R], 3));
  ramp.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, slope / stud, 0, slope / stud, (R - SPLIT) / stud, 0, (R - SPLIT) / stud], 2));
  ramp.setIndex([0, 2, 1, 0, 3, 2]); ramp.computeVertexNormals();
  kit.add(ramp, picture(studCanvas(), 0.95, true), "walkway-ramp");

  // ---- Ceiling and the round arch on square piers at each end.
  // At the lane end the sides are in the open as far as the houses' corners (0.8 to 0.9 m in), so there the ceiling
  // stops over the side walls and behind the arch's street face, inside the storey above.
  const HOUSES = 0.95, ceiling = (a: number[], half: number) => kit.add(new THREE.BoxGeometry(a[1] - a[0], 0.3, 2 * half).translate((a[0] + a[1]) / 2, soffit + 0.14, 0), overhead, "walkway-ceiling");
  ceiling([M.arches.east[0] + 0.3, HOUSES], W + 0.1); ceiling([HOUSES, LEN - 0.05], OUT);
  const A = M.arches, spring = FLOOR + A.spring, crown = FLOOR + A.crown;
  /** The wall with the round opening, out to `out` either side. */
  const archWall = (out: number, a: number[], top: number, name: string) => {
    const s = new THREE.Shape();
    s.moveTo(-out, spring); s.lineTo(-out, top); s.lineTo(out, top); s.lineTo(out, spring); s.lineTo(A.half, spring);
    s.absellipse(0, spring, A.half, crown - spring, 0, Math.PI, false);
    // Shape x is across, extruded depth runs along.
    kit.add(plate(s, a[1] - a[0]).rotateY(-Math.PI / 2).translate(a[1], 0, 0), outside, name);
  };
  const o = A.plinthOut, G = A.street, V0 = G.plinth + o, V1 = V0 + G.rebate, I = A.inside, high = soffit + 0.02;
  /** One upright part of a pier with its plinth and impost band, both standing `o` proud of it on the sides given. */
  const pier = (s: number, a: number[], d: number[], foot: number, name: string, proud: { a0?: boolean; a1?: boolean; d0?: boolean }, top = spring) => {
    const pa = [a[0] - (proud.a0 ? o : 0), a[1] + (proud.a1 ? o : 0)], pd = [d[0] - (proud.d0 ? o : 0), d[1]];
    kit.box(s, a, d, [foot, top], outside, name);
    kit.box(s, pa, pd, [foot, FLOOR + A.plinthTop], outside, name);
    kit.box(s, pa, pd, [FLOOR + A.imposts[0], FLOOR + A.imposts[1]], outside, name);
  };
  // East arch: from the street the arch wall, a pilaster proud of it, and the arch wall's plane again at the corner (IMG_2806, 2974).
  const east = "walkway-east-arch", west = "walkway-west-arch";
  // Both arch walls stop under the storey above, so no strip of them stands proud of its faces.
  const under = soffit + 0.004;
  archWall(OUT, [V1, A.east[1]], under, east); archWall(OUT, A.west, under, west);
  for (const s of [-1, 1]) {
    pier(s, [V1, A.east[1]], [A.half, OUT], 0, east, { a0: true, a1: true, d0: true });
    pier(s, [V0, V1 + 0.01], [G.rebateFrom, G.outer], 0, east, { a0: true, d0: true }, under);
    pier(s, A.west, [A.half, OUT], FLOOR - 0.05, west, { a0: true, a1: true, d0: true });
    // Inside, a flat strip up beside each side wall.
    pier(s, [A.east[1] - 0.01, A.east[1] + I.proud], [I.from, W + 0.02], FLOOR - 0.05, east, { a1: true, d0: true }, high);
    pier(s, [A.west[0] - I.proud, A.west[0] + 0.01], [I.from, W + 0.02], FLOOR - 0.05, west, { a0: true, d0: true }, high);
  }
  // Grey washed-gravel strip along the foot of the steps and ramp.
  const gs = M.footStrip;
  kit.flat(gs.along, gs.across, LANE + 0.012, picture(gravelCanvas(), 0.95, true, 2), "walkway-foot-strip", [0.5, 0.5]);

  // ---- Side walls.
  const hatch = picture(hatchCanvas(), 0.7), lions = picture(lionTilesCanvas(), 0.45, true, 2), warning = picture(warningCanvas(), 0.6);
  warning.alphaTest = 0.5;
  const roof = soffit + 0.02, sunk = FLOOR - 0.05, step = FLOOR + M.threshold.rise, back = W + M.threshold.setBack;
  for (const side of M.sides) wall(side);
  function wall(q: Side): void {
    const s = q.side, [r0, r1] = q.recess, [b0, b1] = q.block, w = q.window;
    const plan = (points: [number, number][], y: number[], name: string, round?: { at: [number, number]; r: number }) => {
      // Upright solid from a plan outline of (along, out from the centre); a rounded corner replaces the point `round.at`.
      const shape = new THREE.Shape();
      points.forEach(([a, d], i) => {
        if (round && a === round.at[0] && d === round.at[1]) {
          const [pa, pd] = points[(i + points.length - 1) % points.length], [na, nd] = points[(i + 1) % points.length];
          const to = (x: number, z: number): [number, number] => { const l = Math.hypot(x - a, z - d); return [a + (x - a) * round.r / l, d + (z - d) * round.r / l]; };
          const p = to(pa, pd), n = to(na, nd);
          if (i) shape.lineTo(p[0], -s * p[1]); else shape.moveTo(p[0], -s * p[1]);
          shape.quadraticCurveTo(a, -s * d, n[0], -s * n[1]);
        } else if (i) shape.lineTo(a, -s * d); else shape.moveTo(a, -s * d);
      });
      shape.closePath();
      kit.add(new THREE.ExtrudeGeometry(shape, { depth: y[1] - y[0], bevelEnabled: false, curveSegments: 10 }).rotateX(-Math.PI / 2).translate(0, y[0], 0), white, name);
    };
    // Flanks and backs are thick where the house hides them, so the sun does not leak in through the hollow house.
    const deep = W + q.niches[0].depth, thick = 0.3;
    // East of the recess, then the flank of the first bay. Its outer face shows beside the arch, so it goes down
    // to the lane like the pier, and stands just inside the pier and the storey above.
    plan([[PIER, W], [r0, W], [r0, OUT - 0.02], [PIER, OUT - 0.02]], [0, roof], "walkway-wall", { at: [r0, W], r: 0.07 });
    kit.box(s, [r0 - thick, r0], [W + 0.08, deep + 0.05], [sunk, roof], white, "walkway-wall");
    // The block that holds the double door, with a flank to each bay.
    kit.box(s, [b0, b1], [back, OUT], [sunk, roof], white, "walkway-door-block");
    for (const a of [[b0, b0 + thick], [b1 - thick, b1]]) kit.box(s, a, [back + 0.02, deep + 0.05], [sunk, roof], white, "walkway-door-block");
    // West of the recess: the rounded corner, then the wall round the window.
    const wa = w.along, wy = [FLOOR + w.up[0], FLOOR + w.up[1]];
    plan([[r1, W], [wa[0], W], [wa[0], OUT], [r1 + thick, OUT], [r1 + thick, deep + 0.05], [r1, deep + 0.05]], [sunk, roof], "walkway-wall", { at: [r1, W], r: 0.11 });
    kit.box(s, [wa[1], WEST], [W, OUT], [sunk, roof], white, "walkway-wall");
    kit.box(s, wa, [W, OUT], [sunk, wy[0]], white, "walkway-wall");
    kit.box(s, wa, [W, OUT], [wy[1], roof], white, "walkway-wall");

    kit.box(s, [r0 - 0.03, r1 + 0.03], [OUT - 0.05, deep + 0.2], [soffit - 0.01, soffit + 0.3], overhead, "walkway-ceiling"); // on over the bays, thick enough to keep the sun out

    // ---- Raised terracotta strip past the doors, with its white face.
    kit.box(s, [r0, r1 + 0.04], [W + 0.001, back + 0.02], [sunk, step - 0.004], white, "walkway-threshold-face");
    kit.flat([r0, r1], s === 1 ? [W, back] : [-back, -W], step, plain, "walkway-threshold", square, [r0, s === 1 ? W : -back]);

    // ---- Entrance bays: raised tiled floor, a door at the back under a shallow arch.
    for (const n of q.niches) {
      const a = n.along, c = s === 1 ? [back, deep] : [-deep, -back];
      kit.box(s, a, [back + 0.02, deep], [sunk, step - 0.004], white, "walkway-threshold-face");
      kit.flat(a, c, step, plain, "walkway-threshold", square, [a[0], c[0]]);
      const head = new THREE.Shape(), mid = (a[0] + a[1]) / 2, half = (a[1] - a[0]) / 2, y0 = FLOOR + n.arch.spring, y1 = FLOOR + n.arch.crown, front = W + n.arch.setBack;
      head.moveTo(a[0], y0); head.lineTo(a[0], roof); head.lineTo(a[1], roof); head.lineTo(a[1], y0);
      head.absellipse(mid, y0, half, y1 - y0, 0, Math.PI, false);
      kit.add(plate(head, deep + 0.05 - front).translate(0, 0, s === 1 ? front : -deep - 0.05), white, "walkway-bay-arch");
      kit.box(s, [a[0] - 0.1, a[1] + 0.1], [deep + 0.05, deep + 0.3], [sunk, soffit + 0.3], white, "walkway-bay-arch");
      singleDoor(s, [a[0], a[1]], step, FLOOR + n.arch.crown, deep, n.knob === "west" ? 1 : -1, n.id);
      // The tile border round the mat belongs to the floor; the loose mat is a fitting.
      const ma = [mid - 0.36, mid + 0.36], mc = [back, back + 0.46], lt = 0.066, y = step + 0.004;
      const strip = (x: number[], d: number[], alongRow: boolean) => {
        const g = new THREE.PlaneGeometry(x[1] - x[0], d[1] - d[0]).rotateX(-Math.PI / 2), uv = g.getAttribute("uv"), len = alongRow ? x[1] - x[0] : d[1] - d[0];
        for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); if (alongRow) uv.setXY(i, u * len / (lt * 8), v); else uv.setXY(i, v * len / (lt * 8), u); }
        kit.add(g.translate((x[0] + x[1]) / 2, y, s * (d[0] + d[1]) / 2), lions, "walkway-bay-tiles", false);
      };
      strip(ma, [mc[0], mc[0] + lt], true); strip(ma, [mc[1] - lt, mc[1]], true);
      strip([ma[0], ma[0] + lt], [mc[0] + lt, mc[1] - lt], false); strip([ma[1] - lt, ma[1]], [mc[0] + lt, mc[1] - lt], false);
      if (details) {
        const g = new THREE.BoxGeometry(ma[1] - ma[0] - 2 * lt, 0.018, mc[1] - mc[0] - 2 * lt).translate(mid, step + 0.012, s * (mc[0] + mc[1]) / 2);
        kit.add(g, picture(doorMatCanvas(n.mat), 1), "walkway-door-mat");
      }
      if ("number" in n && n.number) {
        const up = n.numberUp!; kit.picture(s, [mid - 0.075, mid + 0.075], [FLOOR + up[0], FLOOR + up[1]], front - 0.006, picture(letterTilesCanvas([n.number], 128), 0.45), `sign-${n.id}`);
      }
    }
    doubleDoor(s, q.doubleDoor.along, step, q.doubleDoor.height, back);

    // ---- Window: set back, two louvred shutters of two panels each, red tiled sill.
    const d = W + w.reveal, f = 0.045;
    kit.box(s, wa, [d + 0.02, d + 0.05], wy, brownDark, "walkway-shutter");
    for (const [x0, x1] of [[wa[0], (wa[0] + wa[1]) / 2 - 0.003], [(wa[0] + wa[1]) / 2 + 0.003, wa[1]]]) {
      kit.box(s, [x0, x0 + f], [d, d + 0.03], wy, brown, "walkway-shutter"); kit.box(s, [x1 - f, x1], [d, d + 0.03], wy, brown, "walkway-shutter");
      const ym = (wy[0] + wy[1]) / 2;
      for (const y of [[wy[0], wy[0] + f], [ym - f / 2, ym + f / 2], [wy[1] - f, wy[1]]]) kit.box(s, [x0 + f, x1 - f], [d, d + 0.03], y, brown, "walkway-shutter");
      for (const [y0, y1] of [[wy[0] + f, ym - f / 2], [ym + f / 2, wy[1] - f]]) for (let k = 0; k < 11; k++) {
        const g = new THREE.BoxGeometry(x1 - x0 - 2 * f, 0.007, 0.036).rotateX(s * 0.7).translate((x0 + x1) / 2, y0 + (y1 - y0) * (k + 0.5) / 11, s * (d + 0.018));
        kit.add(g, brown, "walkway-shutter");
      }
    }
    kit.box(s, [wa[0] - 0.03, wa[1] + 0.03], [W - 0.035, d], [wy[0] - 0.028, wy[0] + 0.002], sillRed, "walkway-window-sill");

    // ---- Service hatches and floor covers.
    for (const h of q.hatches) {
      kit.box(s, h.along, [W - 0.012, W + 0.01], [FLOOR + h.up[0], FLOOR + h.up[1]], white, `walkway-hatch-${h.id}`);
      kit.picture(s, h.along, [FLOOR + h.up[0], FLOOR + h.up[1]], W - 0.014, hatch, `walkway-hatch-${h.id}`);
    }
    for (const c of q.covers) {
      const g = c.shape === "round" ? new THREE.CylinderGeometry(0.085, 0.085, 0.008, 28) : new THREE.BoxGeometry(0.19, 0.008, 0.19);
      kit.add(g.translate(c.along, FLOOR + 0.004, c.across), cover, "walkway-floor-cover", false);
    }
    for (const p of q.plaques) {
      const d0 = [W + p.depth[0], W + p.depth[1]];
      kit.pictureAcross(-1, s, p.along, d0, [FLOOR + p.up[0], FLOOR + p.up[1]], picture(blankPlaqueCanvas(p.rows, 3), 0.45), "walkway-name-tiles");
    }
    if (!details) return;
    // ---- Small fittings, shown with details.
    for (const v of "eastVent" in q && q.eastVent ? [q.vent, q.eastVent] : [q.vent]) {
      const slat = v.colour === "dark" ? dark : white, y = FLOOR + v.up[0];
      if (v.colour === "dark") kit.box(s, v.along, [W - 0.004, W + 0.01], [y - 0.005, y + 0.135], solid("#0f1112", 0.9), "walkway-vent");
      for (let k = 0; k < 5; k++) kit.box(s, v.along, [W - 0.012, W], [y + k * 0.028, y + k * 0.028 + 0.018], slat, "walkway-vent");
    }
    if ("bell" in q && q.bell) {
      const n = q.niches.find((x) => x.id === q.bell!.niche)!, y = FLOOR + q.bell.up;
      kit.box(s, [n.along[0], n.along[0] + 0.018], [deep - 0.2, deep - 0.155], [y - 0.05, y + 0.05], solid("#f3f1ea", 0.5), "walkway-bell");
      kit.box(s, [n.along[0], n.along[0] + 0.024], [deep - 0.186, deep - 0.169], [y - 0.008, y + 0.01], solid("#8a8f92", 0.5), "walkway-bell");
    }
    const sw = q.switch, sd = W + sw.depth;
    kit.box(s, [sw.along - 0.012, sw.along], [sd - 0.04, sd + 0.04], [FLOOR + sw.up - 0.04, FLOOR + sw.up + 0.04], solid("#efeade", 0.5), "walkway-switch");
    if ("warning" in q && q.warning) kit.picture(s, [q.warning.along - 0.05, q.warning.along + 0.05], [FLOOR + q.warning.up - 0.044, FLOOR + q.warning.up + 0.044], back - 0.045, warning, "walkway-warning");
  }

  /** Raised-and-fielded panel: a sunk ground, then a proud centre. */
  function panel(s: number, a: number[], y: number[], d: number, name: string): void {
    kit.box(s, [a[0] + 0.025, a[1] - 0.025], [d - 0.012, d + 0.01], [y[0] + 0.025, y[1] - 0.025], brown, name);
  }
  function doubleDoor(s: number, a: number[], y0: number, height: number, d: number): void {
    const name = s === 1 ? "north-double-door" : "south-double-door", top = y0 + height, fr = 0.07;
    kit.box(s, a, [d - 0.015, d + 0.01], [y0, top], brownDark, name);
    // Moulded frame.
    for (const [o, w0, w1] of [[0.05, 0, fr], [0.062, 0.012, 0.035]]) {
      kit.box(s, [a[0] + w0, a[0] + w1], [d - o, d], [y0, top - w0], brown, name); kit.box(s, [a[1] - w1, a[1] - w0], [d - o, d], [y0, top - w0], brown, name);
      kit.box(s, [a[0] + w0, a[1] - w0], [d - o, d], [top - w1, top - w0], brown, name);
    }
    const mid = (a[0] + a[1]) / 2, st = 0.1, h1 = top - fr, lock = y0 + height * 0.485;
    for (const [x0, x1] of [[a[0] + fr, mid - 0.003], [mid + 0.003, a[1] - fr]]) {
      for (const x of [[x0, x0 + st], [x1 - st, x1]]) kit.box(s, x, [d - 0.035, d], [y0 + 0.01, h1], brown, name);
      const rails = [[y0 + 0.01, y0 + 0.17], [lock - 0.06, lock + 0.06], [h1 - 0.11, h1]];
      for (const y of rails) kit.box(s, [x0 + st, x1 - st], [d - 0.035, d], y, brown, name);
      for (const y of [[rails[0][1], rails[1][0]], [rails[1][1], rails[2][0]]]) panel(s, [x0 + st, x1 - st], y, d - 0.016, name);
      // Knob near the outer edge, turn-catches at the meeting stile.
      const outer = x0 < mid - 0.1 ? x0 + 0.05 : x1 - 0.05, inner = x0 < mid - 0.1 ? x1 - 0.045 : x0 + 0.045;
      kit.add(new THREE.SphereGeometry(0.018, 10, 8).translate(outer, lock - 0.02, s * (d - 0.055)), brownDark, name);
      for (const y of [lock + 0.1, h1 - 0.14]) kit.box(s, [inner - 0.018, inner + 0.018], [d - 0.05, d - 0.035], [y - 0.025, y + 0.025], brownDark, name);
    }
  }
  /** Boarded single door with a green iron grille and brass knob; `knob` +1 is the west edge. */
  function singleDoor(s: number, a: number[], y0: number, top: number, d: number, knob: number, id: string): void {
    const name = `door-${id}`, fr = 0.06, h = 1.93, h1 = y0 + h - 0.11;
    kit.box(s, a, [d - 0.03, d + 0.02], [y0, top], brown, name); // fills the arched head
    kit.box(s, [a[0], a[0] + fr], [d - 0.07, d], [y0, h1 + fr], brown, name); kit.box(s, [a[1] - fr, a[1]], [d - 0.07, d], [y0, h1 + fr], brown, name);
    kit.box(s, a, [d - 0.07, d], [h1, h1 + fr], brown, name);
    const x0 = a[0] + fr + 0.004, x1 = a[1] - fr - 0.004, st = 0.1, lock = y0 + 0.86;
    kit.box(s, [x0, x1], [d - 0.034, d], [y0 + 0.01, h1 - 0.004], brownDark, name);
    for (const x of [[x0, x0 + st], [x1 - st, x1]]) kit.box(s, x, [d - 0.055, d], [y0 + 0.01, h1 - 0.004], brown, name);
    const rails = [[y0 + 0.01, y0 + 0.2], [lock - 0.1, lock + 0.06], [h1 - 0.12, h1 - 0.004]];
    for (const y of rails) kit.box(s, [x0 + st, x1 - st], [d - 0.055, d], y, brown, name);
    const n = 4, bw = (x1 - x0 - 2 * st) / n;
    for (const y of [[rails[0][1], rails[1][0]], [rails[1][1], rails[2][0]]]) for (let i = 0; i < n; i++) kit.box(s, [x0 + st + i * bw + 0.004, x0 + st + (i + 1) * bw - 0.004], [d - 0.043, d], y, brown, name);
    // Grille: two bars each way over a thin square outline (IMG_2692).
    const cx = (x0 + x1) / 2, cy = y0 + 1.4, gr = 0.125, sq = 0.088;
    for (const o of [-sq, sq]) {
      kit.box(s, [cx + o - 0.003, cx + o + 0.003], [d - 0.062, d - 0.05], [cy - sq, cy + sq], iron, name);
      kit.box(s, [cx - sq, cx + sq], [d - 0.062, d - 0.05], [cy + o - 0.003, cy + o + 0.003], iron, name);
    }
    for (const o of [-0.042, 0.042]) {
      kit.box(s, [cx + o - 0.008, cx + o + 0.008], [d - 0.074, d - 0.062], [cy - gr, cy + gr], iron, name);
      kit.box(s, [cx - gr, cx + gr], [d - 0.086, d - 0.074], [cy + o - 0.008, cy + o + 0.008], iron, name);
    }
    const kx = knob === 1 ? x1 - 0.05 : x0 + 0.05;
    kit.add(new THREE.SphereGeometry(0.03, 14, 10).translate(kx, lock, s * (d - 0.09)), brass, name);
  }

  // ---- Street sign on the north wall beside the ramp.
  const sign = M.streetSign;
  kit.picture(sign.side, sign.along, [FLOOR + sign.up[0], FLOOR + sign.up[1]], W - 0.008, picture(letterTilesCanvas(sign.text, 128), 0.4), "sign-calle-elena-18-36");

  // ---- Beds beyond the west arch: a white kerb turned round the ends, and soil; with details, a clipped hedge standing back from it.
  const K = M.courtBeds.kerb, earth = solid("#3f3128", 1);
  const lane = (a: number, c: number) => { const p = walkwayPoint(a, c); return siteY(p[0], p[1]) - siteY(O[0], O[1]) + LANE; };
  M.courtBeds.beds.forEach((bed, i) => {
    const [a0, a1] = bed.along, [c0, c1] = bed.across, s = Math.sign(c0 + c1), face = s > 0 ? c0 : c1, rear = s > 0 ? c1 : c0;
    const y = lane((a0 + a1) / 2, (c0 + c1) / 2);
    /** The bed's plan drawn `inset` inside the kerb's foot, square against the house wall. */
    const outline = (path: THREE.Path, inset: number) => {
      const r = K.radius - inset * 0.5, x0 = a0 + inset, x1 = a1 - inset, f = face + s * inset, v = (a: number, c: number): [number, number] => [a, -c];
      path.moveTo(...v(x0, rear)); path.lineTo(...v(x0, f + s * r)); path.quadraticCurveTo(...v(x0, f), ...v(x0 + r, f));
      path.lineTo(...v(x1 - r, f)); path.quadraticCurveTo(...v(x1, f), ...v(x1, f + s * r)); path.lineTo(...v(x1, rear)); path.closePath();
    };
    const kerb = new THREE.Shape(), hole = new THREE.Path(), soil = new THREE.Shape();
    outline(kerb, 0); outline(hole, K.width); outline(soil, K.width - 0.01);
    kerb.holes.push(hole);
    kit.add(new THREE.ExtrudeGeometry(kerb, { depth: K.height + 0.1, bevelEnabled: false, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(0, y - 0.1, 0), white, "walkway-court-kerb");
    kit.add(new THREE.ShapeGeometry(soil, 8).rotateX(-Math.PI / 2).translate(0, y + K.height - 0.04, 0), earth, "walkway-court-soil", false);
    if (!details) return;
    const h = bed.hedge, length = h.along[1] - h.along[0];
    const hedge = clippedHedge({ length, depth: h.across[1] - h.across[0], height: bed.height, seed: 91 + i, clip: 3, density: 200, leaf: "glossy", leafSize: [0.06, 0.036], greens: ["#3f7a30", "#549340", "#69a650", "#356a2b"], inside: "#254a1f" });
    hedge.name = `walkway-court-hedge-${bed.id}`; hedge.position.set((h.along[0] + h.along[1]) / 2, y + 0.05, (h.across[0] + h.across[1]) / 2); root.add(hedge);
  });
  if (details) {
    // ---- Hanging lantern: tapered glass in a black frame under a peaked roof.
    const L = M.lantern, y = FLOOR + L.bottom, h = L.height, glass = new THREE.MeshStandardMaterial({ color: "#d9dccb", transparent: true, opacity: 0.4, roughness: 0.2, side: THREE.DoubleSide });
    const lamp = (g: THREE.BufferGeometry, m: THREE.Material, up: number, turn = Math.PI / 4) => kit.add(g.rotateY(turn).translate(L.along, y + up, L.across), m, "walkway-lantern");
    lamp(new THREE.CylinderGeometry(0.125, 0.075, h * 0.52, 4, 1, true), glass, h * 0.38);
    lamp(new THREE.CylinderGeometry(0.015, 0.165, h * 0.2, 4), dark, h * 0.75);
    lamp(new THREE.CylinderGeometry(0.14, 0.14, 0.012, 4), dark, h * 0.64);
    lamp(new THREE.CylinderGeometry(0.085, 0.05, 0.02, 4), dark, h * 0.11); lamp(new THREE.SphereGeometry(0.02, 8, 6), dark, 0.012);
    const stem = soffit - y - h * 0.85; if (stem > 0) lamp(new THREE.CylinderGeometry(0.009, 0.009, stem, 6), dark, h * 0.85 + stem / 2);
    lamp(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 16), dark, soffit - y - 0.025);
    lamp(new THREE.SphereGeometry(0.03, 10, 8), solid("#fff1c9", 0.4), h * 0.36);
    for (let i = 0; i < 4; i++) {
      const t = i * Math.PI / 2 + Math.PI / 4, low = new THREE.Vector3(Math.cos(t) * 0.075, h * 0.12, Math.sin(t) * 0.075), high = new THREE.Vector3(Math.cos(t) * 0.125, h * 0.64, Math.sin(t) * 0.125);
      const bar = new THREE.CylinderGeometry(0.007, 0.007, high.distanceTo(low), 5).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), high.clone().sub(low).normalize())).translate((low.x + high.x) / 2, (low.y + high.y) / 2, (low.z + high.z) / 2);
      lamp(bar, dark, 0, 0);
    }
    // ---- Full schefflera heads over the two terracotta pots (the pots are props in data/objects.json).
    M.pots.forEach((p, i) => {
      const bush = scheffleraBush({ width: p.bush[0], height: p.bush[1], seed: 71 + i });
      bush.name = "walkway-pot-foliage"; bush.position.set(p.along, FLOOR + p.foliageFrom, p.across); root.add(bush);
      kit.add(new THREE.CylinderGeometry(p.saucer, p.saucer * 0.86, 0.035, 24).translate(p.along, FLOOR + 0.0175, p.across), solid("#9a5236", 0.85), "walkway-pot-saucer");
    });
    // ---- The slim dracaena in the south bed; its leaves stop at the kerb, short of the path.
    const D = M.dracaena, soilY = lane(D.along, D.across) + K.height - 0.04, plant = dracaena({ trunk: FLOOR + D.crownUp - soilY, radius: D.trunk, leaf: D.leaf as Vec2, spread: D.spread, limit: 0.31, count: 96, seed: 57 });
    plant.name = "walkway-dracaena"; plant.position.set(D.along, soilY, D.across); root.add(plant);
  }
  kit.into(root);
  scene.add(root);
  return root;
}
