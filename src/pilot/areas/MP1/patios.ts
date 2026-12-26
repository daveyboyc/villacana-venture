import { Group, Material, Mesh, Vector3 } from "three";
import data from "./patioPlan";
import { northBed, northGarden, northHedges, northLawn, northPath, northPatio } from "./northGarden";
import { pilotMaterial } from "../../render/materials/common";
import { stoneGLSL } from "../../render/materials/paving";
import type { Mats } from "../../scene/materials";
import { offsetLine } from "../../../smooth-path";
import type { P2 } from "../../util/geom";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { wallRun } from "../../util/solid";
import { rod } from "../W1/forms";
import { mulch } from "../W2/surfaces";

type Side = (typeof data.sides)[number];
interface Piece { kind: string; at: number[]; turn?: number; chairs?: number; color?: string; closed?: boolean }

/** From a side's own metres (along the house fronts, out towards the pool) to the map. */
function place(side: Side): (p: number[]) => P2 {
  const [[ax, az], [bx, bz]] = side.front, l = Math.hypot(bx - ax, bz - az);
  const ux = (bx - ax) / l, uz = (bz - az) / l;
  return ([u, v]) => [ax + ux * u - uz * v, az + uz * u + ux * v];
}

/** Hedges between neighbours and garden trees, for the shared planting (scene/foliage.ts). */
export const patioHedges = [...northHedges, ...data.sides.flatMap((side) => {
  const at = place(side);
  return (side.hedges as { from: number[]; to: number[]; height: number; depth: number }[])
    .map((h) => ({ from: at(h.from), to: at(h.to), height: h.height + side.level, depth: h.depth }));
})];
export const patioTrees = data.sides.flatMap((side) => {
  const at = place(side);
  return (side.trees as { at: number[]; height: number; crown: number; lean: number[] }[]).map((t) => ({ ...t, at: at(t.at) }));
});

/** The front patios round the middle pool: paving, lawns, low walls and furniture. */
export function buildPatios(M: Mats) {
  const group = new Group();
  group.name = "MP1-patios";
  const tiles = new MeshBuilder(), stone = new MeshBuilder(), turf = new MeshBuilder(), soil = new MeshBuilder(), white = new MeshBuilder();
  const cloth = new MeshBuilder(), frame = new MeshBuilder(), wood = new MeshBuilder();

  // North of the pool: lawn, then the tiled patios and the stone path just over it.
  for (const [ring, ...holes] of northLawn) turf.horizontal(ring, 0.012, true, undefined, holes);
  turf.horizontal(northGarden, 0.012);
  tiles.horizontal(northPatio, 0.022);
  for (const [ring, ...holes] of northPath) stone.horizontal(ring, 0.022, true, undefined, holes);
  // The planted strip: white faces all round, with soil between them.
  soil.horizontal(northBed.ring, northBed.level);
  northBed.ring.forEach(([x, z], i) => {
    const [u, w] = northBed.ring[(i + 1) % northBed.ring.length], y = northBed.level;
    white.quad([x, 0, z], [x, y, z], [u, y, w], [u, 0, w]);
    white.quad([u, 0, w], [u, y, w], [x, y, z], [x, 0, z]);
  });
  const run = northBed.wall, inner = offsetLine(run, northBed.wallThickness), outer = offsetLine(run, -northBed.wallThickness);
  const back = inner[2][1] < outer[2][1] ? inner : outer; // the wall's thickness lies behind its photographed face
  wallRun(white, run.map((left, i) => ({ left: back === inner ? back[i] : left, right: back === inner ? left : back[i], base: 0, top: northBed.wallHeight })));

  for (const side of data.sides) {
    const at = place(side), y = side.level;
    for (const patio of side.patios) {
      const ring = patio.ring.map(at);
      (patio.paving === "stone" ? stone : tiles).horizontal(ring, y);
      // A raised floor shows a white face all round; the side along the houses is hidden behind their walls.
      if (y > 0.1) ring.forEach(([x, z], i) => {
        const [u, w] = ring[(i + 1) % ring.length];
        white.quad([x, 0, z], [x, y, z], [u, y, w], [u, 0, w]);
        white.quad([u, 0, w], [u, y, w], [x, y, z], [x, 0, z]);
      });
    }
    for (const ring of side.lawns) turf.horizontal(ring.map(at), y - 0.008);
    for (const wall of side.walls as { points: number[][]; height: number; thickness: number }[]) {
      const points = wall.points.map(at), half = wall.thickness / 2;
      wallRun(white, points.map(([x, z], i) => {
        const [ax, az] = points[Math.max(0, i - 1)], [bx, bz] = points[Math.min(points.length - 1, i + 1)];
        const l = Math.hypot(bx - ax, bz - az), nx = (-(bz - az) / l) * half, nz = ((bx - ax) / l) * half;
        return { left: [x - nx, z - nz], right: [x + nx, z + nz], base: 0, top: wall.height };
      }));
    }
    for (const piece of side.furniture as Piece[]) {
      const [x, z] = at(piece.at), [fx, fz] = at([piece.at[0] + 1, piece.at[1]]);
      furnish(piece, x, y, z, Math.atan2(fz - z, fx - x) + (piece.turn ?? 0));
    }
  }

  /** Draw a piece standing at a spot, turned by `angle`. Local metres: a along it, c across. */
  function furnish(piece: Piece, x: number, y: number, z: number, angle: number) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const spot = (a: number, c: number): P2 => [x + ca * a - sa * c, z + sa * a + ca * c];
    const p = (a: number, c: number, h: number) => { const [px, pz] = spot(a, c); return new Vector3(px, y + h, pz); };
    const box = (b: MeshBuilder, a: number, c: number, la: number, lc: number, y0: number, y1: number, turn = 0) =>
      b.obox(...spot(a, c), Math.cos(angle + turn), Math.sin(angle + turn), la, lc, y + y0, y + y1);
    if (piece.kind === "table") {
      box(wood, 0, 0, 1.3, 0.8, 0.71, 0.745);
      for (const a of [-0.57, 0.57]) for (const c of [-0.33, 0.33]) box(frame, a, c, 0.05, 0.05, 0, 0.71);
      const seats = [[-0.32, -0.72, 0], [0.32, -0.72, 0], [-0.32, 0.72, Math.PI], [0.32, 0.72, Math.PI]];
      seats.slice(0, piece.chairs).forEach(([a, c, t]) => {
        const s = Math.cos(t); // which way the chair faces: its back is away from the table
        box(wood, a, c, 0.45, 0.42, 0.42, 0.45);
        for (const i of [-0.21, 0.21]) {
          box(frame, a + i, c + 0.19 * s, 0.035, 0.035, 0, 0.42);
          box(frame, a + i, c - 0.2 * s, 0.035, 0.035, 0, 0.88);
          box(frame, a + i, c, 0.045, 0.42, 0.62, 0.65);
        }
        for (const h of [0.58, 0.7, 0.8]) box(wood, a, c - 0.2 * s, 0.4, 0.022, h, h + 0.075);
      });
    } else if (piece.kind === "recliner") {
      cloth.seed = 0.3;
      // Seat, raised back and foot rest as one slung sheet between two rails.
      const line = [[-0.75, 1.08], [-0.28, 0.44], [0.24, 0.42], [0.72, 0.28]];
      for (let i = 1; i < line.length; i++) {
        const [a0, h0] = line[i - 1], [a1, h1] = line[i];
        const q = [p(a0, -0.24, h0), p(a0, 0.24, h0), p(a1, 0.24, h1), p(a1, -0.24, h1)].map((v): V3 => [v.x, v.y, v.z]);
        cloth.quad(q[0], q[1], q[2], q[3]);
        cloth.quad(q[3], q[2], q[1], q[0]);
        for (const c of [-0.26, 0.26]) rod(frame, p(a0, c, h0), p(a1, c, h1), 0.014);
      }
      for (const c of [-0.28, 0.28]) {
        rod(frame, p(-0.42, c, 0.01), p(0.3, c, 0.62), 0.014);
        rod(frame, p(0.4, c, 0.01), p(-0.4, c, 0.62), 0.014);
        rod(frame, p(-0.42, c, 0.63), p(0.32, c, 0.63), 0.02);
      }
    } else if (piece.kind === "parasol") {
      cloth.seed = piece.color === "dark" ? 0 : piece.color === "cream" ? 0.7 : 1;
      const n = 8, top = 2.62;
      box(frame, 0, 0, 0.42, 0.42, 0, 0.07);
      rod(wood, p(0, 0, 0.05), p(0, 0, top + 0.06), 0.021);
      const ring = (r: number, h: number) => Array.from({ length: n + 1 }, (_, i): V3 => {
        const v = p(Math.cos((i * 2 * Math.PI) / n) * r, Math.sin((i * 2 * Math.PI) / n) * r, h);
        return [v.x, v.y, v.z];
      });
      const bands = piece.closed ? [ring(0.03, top), ring(0.1, 2.2), ring(0.14, 1.45), ring(0.07, 1.3)]
        : [ring(0.03, top), ring(1.4, 2.12), ring(1.4, 1.98)];
      for (let k = 1; k < bands.length; k++) for (let i = 0; i < n; i++) {
        const [a, b, c, d] = [bands[k - 1][i], bands[k - 1][i + 1], bands[k][i + 1], bands[k][i]];
        cloth.quad(a, b, c, d);
        cloth.quad(d, c, b, a);
      }
      if (!piece.closed) for (let i = 0; i < n; i++) {
        const [ex, ey, ez] = bands[1][i];
        rod(wood, p(0, 0, 1.95), new Vector3(ex, ey - 0.02, ez).lerp(p(0, 0, top - 0.04), 0.45), 0.009);
      }
    }
  }

  const paving = pilotMaterial({
    key: "patio-stone",
    surface: `${stoneGLSL}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`,
  });
  const fabric = pilotMaterial({
    key: "patio-cloth",
    translucency: true,
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`,
  });
  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    if (!b.idx.length) return;
    const mesh = new Mesh(b.build(), m);
    mesh.name = "MP1-patio-" + name;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("tiles", tiles, M.terracotta, false);
  add("stone", stone, paving, false);
  add("lawns", turf, M.lawn, false);
  add("walls", white, M.painted);
  add("soil", soil, mulch(), false);
  add("cloth", cloth, fabric);
  add("frames", frame, M.lounger);
  add("wood", wood, M.timber);
  return group;
}
