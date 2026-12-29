import { Group, Mesh, Vector3 } from "three";
import gate from "../../../../data/middle_pool_south_gate.json";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, normal, type V3 } from "../../util/mesh";
import { toWorld, type P2 } from "../../util/geom";
import { rod } from "../W1/forms";
import { gateAxis as axis } from "./plan";

// The south arch, its open leaves and the bench planter (IMG_2334, IMG_2335, IMG_2192). Every size and
// position comes from the 3D model's record; along is into the lane, across is the planter's side.
const { planter: bed, bench, panel, cabinet, drain, returnWall } = gate;
const half = gate.opening / 2;
const at = (a: number, c: number) => toWorld(axis, a, c);
const v = (a: number, c: number, y: number): V3 => {
  const [x, z] = at(a, c);
  return [x, y, z];
};

/** The planter's two halves, either side of the bench. */
const parts = [
  [bed.along[0], bench.along[0]],
  [bench.along[1], bed.along[1]],
];

const circles = (a0: number, a1: number, c: number, r: number) => {
  const n = Math.max(1, Math.ceil((a1 - a0) / 0.25));
  return Array.from({ length: n + 1 }, (_, i) => {
    const [x, z] = at(a0 + ((a1 - a0) * i) / n, c);
    return { x, z, r };
  });
};
/** Piers, open leaves, planter and bench, for walking. */
export const gateObstacles = [
  ...[-1, 1].flatMap((s) => [...circles(0, 0, s * (half + gate.pier / 2), gate.pier / 2), ...circles(-gate.leafLength, 0, s * (half + 0.03), 0.04)]),
  ...circles(bed.along[0] + 0.3, bed.along[1], bed.across[0] + 0.3, 0.3),
  ...circles(bed.along[0] + 0.3, bed.along[1], bed.across[1] - 0.3, 0.3),
  ...Array.from({ length: 5 }, (_, i) => circles(0, 0, returnWall.across[0] + ((returnWall.across[1] - returnWall.across[0]) * i) / 4, 0.1)[0]),
];
export const benchPlants = {
  soil: bed.height - 0.05,
  cypresses: gate.benchPlanting.cypresses.map((p) => ({ ...p, at: at(p.along, p.across) })),
  /** The climber's line along the top of the head, from the east house to the west side. */
  climber: Array.from({ length: 9 }, (_, i) => {
    const c = -1.2 + (2.45 * i) / 8, [x, z] = at(0.04 * Math.sin(i * 2.1), c);
    return [x, gate.height + 0.27 + gate.crownRise * (0.5 + 0.5 * Math.cos((Math.PI * c) / 1.2)) + 0.05 * Math.abs(Math.sin(i * 1.7)), z] as V3;
  }),
  geraniums: gate.benchPlanting.geraniums.map((p) => ({ ...p, at: at(p.along, p.across) })),
};

export function buildSouthGate(M: Mats) {
  const group = new Group();
  group.name = "MP2-south-gate";
  const white = new MeshBuilder(), iron = new MeshBuilder(), soil = new MeshBuilder(), tiles = new MeshBuilder(), cover = new MeshBuilder();
  /** A quad turned to face the way it should. */
  const face = (b: MeshBuilder, p: V3[], out: V3) => {
    const n = normal(p[0], p[1], p[3]);
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) p = [p[1], p[0], p[3], p[2]];
    b.quad(p[0], p[1], p[2], p[3]);
  };
  const dir = (a: number, c: number): V3 => [axis.ax * a + axis.cx * c, 0, axis.az * a + axis.cz * c];
  const box = (b: MeshBuilder, a0: number, a1: number, c0: number, c1: number, y0: number, y1: number) => {
    const [x, z] = at((a0 + a1) / 2, (c0 + c1) / 2);
    b.obox(x, z, axis.ax, axis.az, a1 - a0, c1 - c0, y0, y1);
    if (y0 > 0.1) face(b, [v(a0, c0, y0), v(a1, c0, y0), v(a1, c1, y0), v(a0, c1, y0)], [0, -1, 0]);
  };

  // Piers, the short return to the house, and the curved head between them.
  for (const s of [-1, 1]) box(white, -gate.pier / 2, gate.pier / 2, Math.min(s * half, s * (half + gate.pier)), Math.max(s * half, s * (half + gate.pier)), 0, gate.height + 0.02);
  box(white, returnWall.along[0], returnWall.along[1], returnWall.across[0], returnWall.across[1], 0, returnWall.height);
  const reach = half + gate.pier, N = 32;
  const crown = (c: number) => gate.height + 0.2 + gate.crownRise * (0.5 + 0.5 * Math.cos((Math.PI * c) / reach));
  const strip = (depth: number, wide: number, lo: (c: number) => number, hi: (c: number) => number) => {
    const w = reach + wide;
    for (let i = 0; i < N; i++) {
      const c0 = -w + (2 * w * i) / N, c1 = -w + (2 * w * (i + 1)) / N;
      for (const s of [-1, 1]) face(white, [v(s * depth, c0, lo(c0)), v(s * depth, c1, lo(c1)), v(s * depth, c1, hi(c1)), v(s * depth, c0, hi(c0))], dir(s, 0));
      face(white, [v(-depth, c0, hi(c0)), v(depth, c0, hi(c0)), v(depth, c1, hi(c1)), v(-depth, c1, hi(c1))], [0, 1, 0]);
      face(white, [v(-depth, c0, lo(c0)), v(depth, c0, lo(c0)), v(depth, c1, lo(c1)), v(-depth, c1, lo(c1))], [0, -1, 0]);
    }
    for (const s of [-1, 1]) face(white, [v(-depth, s * w, lo(s * w)), v(depth, s * w, lo(s * w)), v(depth, s * w, hi(s * w)), v(-depth, s * w, hi(s * w))], dir(0, s));
  };
  const d = gate.headDepth / 2;
  strip(d, 0, () => gate.height, crown);
  strip(d + 0.04, 0.04, (c) => crown(c) - 0.01, (c) => crown(c) + 0.05); // the projecting lip along the top

  strip(d + 0.02, 0.02, (c) => crown(c) - 0.13, (c) => crown(c) - 0.08); // second, finer moulding
  // Dark iron frame lining the opening.
  for (const s of [-1, 1]) box(iron, -0.03, 0.03, s * (half - 0.012) - 0.012, s * (half - 0.012) + 0.012, 0, gate.height);
  box(iron, -0.03, 0.03, -half, half, gate.height - 0.035, gate.height);

  // Two leaves folded back into the garden: frame, upright bars, and paired scrolls in the middle band.
  const L = gate.leafLength, top = gate.height - 0.05;
  for (const s of [-1, 1]) {
    const c = s * half;
    const bar = (a: number, w: number, y0: number, y1: number) => box(iron, a - w / 2, a + w / 2, c - w / 2, c + w / 2, y0, y1);
    const rail = (y: number, h: number) => box(iron, -L, 0, c - 0.018, c + 0.018, y, y + h);
    bar(-0.02, 0.04, 0.04, top);
    bar(-L + 0.02, 0.04, 0.04, top);
    for (const y of [0.06, 0.78, 1.38, top - 0.04]) rail(y, 0.035);
    for (let i = 1; i < 8; i++) bar((-L * i) / 8, 0.016, 0.09, top - 0.03);
    // A pointed lozenge round the middle bar, with a knot against each rail, four curls inside and a ring either side.
    const line = (n: number, r: number, p: (t: number) => [number, number]) => {
      const q = (k: number) => { const [a, y] = p(k / n); return new Vector3(...v(-L / 2 + a, c, y)); };
      for (let i = 0; i < n; i++) rod(iron, q(i), q(i + 1), r, r, 5);
    };
    const mid = 1.1, wide = L / 8;
    for (const curl of [-1, 1]) {
      line(14, 0.008, (t) => [curl * wide * Math.sin(Math.PI * t) ** 0.8, 0.89 + 0.42 * t]);
      for (const flip of [-1, 1]) {
        line(12, 0.006, (t) => [curl * (0.03 + 0.03 * Math.cos(Math.PI * (1 + 1.7 * t))), mid + flip * (0.045 + 0.03 * Math.sin(Math.PI * 1.7 * t))]);
        line(10, 0.007, (t) => [curl * 0.026 * (1 - Math.cos(2 * Math.PI * t)), mid + flip * (0.245 + 0.036 * Math.sin(2 * Math.PI * t))]);
      }
      line(12, 0.007, (t) => [curl * L / 4 + 0.036 * Math.cos(2 * Math.PI * t), mid + 0.036 * Math.sin(2 * Math.PI * t)]);
    }
    box(iron, -L + 0.06, -L + 0.12, c - 0.03, c + 0.03, 0.98, 1.12); // latch
  }

  // Bench planter: rounded white shells with open soil, the recessed seat, and its low plinth.
  const ring = (a0: number, a1: number, inset: number): P2[] => {
    const r = Math.max(0.03, bed.cornerRadius - inset), lo = a0 + inset, hi = a1 - inset, l = bed.across[0] + inset, h = bed.across[1] - inset;
    return ([[hi - r, h - r, 0], [lo + r, h - r, 1], [lo + r, l + r, 2], [hi - r, l + r, 3]] as const).flatMap(([a, c, q]) =>
      Array.from({ length: 7 }, (_, i): P2 => {
        const t = ((q + i / 6) * Math.PI) / 2;
        return [a + r * Math.cos(t), c + r * Math.sin(t)];
      }));
  };
  for (const [a0, a1] of parts) {
    const outer = ring(a0, a1, 0), inner = ring(a0, a1, bed.wall), y = bed.height, dirt = y - 0.05;
    const mid = [(a0 + a1) / 2, (bed.across[0] + bed.across[1]) / 2];
    outer.forEach((p, i) => {
      const j = (i + 1) % outer.length, q = outer[j], r = inner[i], s = inner[j];
      const out = dir((p[0] + q[0]) / 2 - mid[0], (p[1] + q[1]) / 2 - mid[1]);
      face(white, [v(...p, 0), v(...q, 0), v(...q, y), v(...p, y)], out);
      face(white, [v(...p, y), v(...q, y), v(...s, y), v(...r, y)], [0, 1, 0]);
      face(white, [v(...r, dirt), v(...s, dirt), v(...s, y), v(...r, y)], [-out[0], 0, -out[2]]);
    });
    soil.horizontal(inner.map((p) => at(...p)), dirt);
  }
  for (const part of [bench.seat, bench.plinth]) box(white, bench.along[0], bench.along[1], part.across[0], part.across[1], 0, part.height);
  box(white, panel.wallAlong[0], panel.wallAlong[1], panel.across, panel.across + 0.16, 0, panel.wallHeight);
  box(white, panel.wallAlong[0] - 0.04, panel.wallAlong[1] + 0.04, panel.across - 0.04, panel.across + 0.2, panel.wallHeight, panel.wallHeight + 0.07);
  // Pale vented utility box standing in the planter, its door towards the path (IMG_2192).
  const k0 = cabinet.along - cabinet.width / 2, k1 = cabinet.along + cabinet.width / 2, [c0, c1] = cabinet.across, kt = cabinet.bottom + cabinet.height;
  box(white, k0, k1, c0, c1, cabinet.bottom, kt);
  box(white, k0 - 0.03, k1 + 0.03, c0 - 0.03, c1 + 0.03, kt, kt + 0.04);
  for (const y of [cabinet.bottom + 0.12, kt - 0.26])
    for (let i = 0; i < 6; i++) box(soil, cabinet.along - 0.14, cabinet.along + 0.14, c0 - 0.004, c0 + 0.002, y + i * 0.026, y + 0.008 + i * 0.026);

  // Tile picture, four rows by six: figure tiles round plain white.
  const pc = panel.across - 0.008, y0 = panel.bottom, y1 = y0 + panel.height, [p0, p1] = panel.along;
  tiles.quadUV(v(p1, pc, y0), v(p0, pc, y0), v(p0, pc, y1), v(p1, pc, y1), [0, 0], [6, 0], [6, 4], [0, 4]);
  box(white, p0, p1, pc + 0.001, panel.across, y0, y1);

  // Flush drain in the stone.
  const dl = drain.length / 2, dw = drain.width / 2;
  box(iron, drain.along - dl, drain.along + dl, drain.across - dw, drain.across + dw, 0.018, 0.028);
  for (let i = 0; i < 17; i++) box(iron, drain.along - dl + 0.02 + i * 0.0385 - 0.008, drain.along - dl + 0.02 + i * 0.0385 + 0.008, drain.across - dw + 0.01, drain.across + dw - 0.01, 0.028, 0.038);

  const { cover: lid } = gate;
  box(cover, lid.along - lid.length / 2, lid.along + lid.length / 2, lid.across - lid.width / 2, lid.across + lid.width / 2, 0.018, 0.03);

  const red = pilotMaterial({ key: "south-gate-cover", surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){ PS s=newPS(); s.albedo=vec3(.17,.06,.045)*(.85+.3*vnoise2(wp.xz*14.)); s.rough=.8; return s; }` });
  const dark = pilotMaterial({ key: "south-gate-iron", surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){ PS s=newPS(); s.albedo=wp.y<.03?vec3(.003):vec3(.016,.026,.022); s.rough=.6; return s; }` });
  const picture = pilotMaterial({ key: "south-gate-tiles", surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  vec2 id=floor(uv), f=fract(uv)-.5;
  // The gate end is column 0. Its far end is behind a cypress in IMG_2335, so it is left plain.
  bool border=id.y<.5||id.y>2.5||id.x<.5;
  vec3 c=vec3(.74,.75,.74);
  if(border){
    float r=length(f), sway=vnoise2(uv*9.+id*3.1);
    c=mix(vec3(.66,.47,.13),vec3(.16,.36,.30),smoothstep(.52,.62,sway+.25*abs(f.y)));
    c=mix(c,vec3(.72,.72,.66),smoothstep(.66,.72,vnoise2(uv*13.+id)));
    c=mix(c,vec3(.022,.055,.28),1.-smoothstep(.36,.385,r));
    // a pale figure: body, head and raised arm
    vec2 q=f+vec2(.03,.02); float body=length(q*vec2(1.7,1.))-.17, head=length(f-vec2(.05,.2))-.065;
    float arm=length(f-vec2(clamp(f.x,-.2,.14),.05+.35*clamp(f.x,-.2,.14)))-.035;
    float fig=min(min(body,head),arm);
    c=mix(c,vec3(.74,.66,.54),1.-smoothstep(-.01,.015,fig));
  }
  float edge=.5-max(abs(f.x),abs(f.y));
  c=mix(vec3(.5,.5,.47),c,smoothstep(.006,.02,edge));
  s.albedo=c; s.rough=.22;
  return s;
}` });
  for (const [name, b, m] of [["white", white, M.painted], ["iron", iron, dark], ["soil", soil, M.soilMound], ["tiles", tiles, picture], ["cover", cover, red]] as const) {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "MP2-gate-" + name;
    mesh.userData.walkSolid = b === white || b === iron;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
