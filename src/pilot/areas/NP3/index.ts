import { Color, Group, InstancedMesh, Matrix4, Mesh, Object3D, PlaneGeometry, Vector3, type BufferGeometry, type Material } from "three";
import { streetKit } from "../../kit";
import { canvasTexture } from "../../../materials";
import { ceramic, cloth } from "../../render/materials/surfaces";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { northPatioStone } from "../../scene/northPatios";
import { toWorld, type Frame, type P2 } from "../../util/geom";
import { MeshBuilder, normal, type V3 } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { clay as tileClay } from "../E2/materials";
import { patioStone } from "../MP1/patios";
import { louvres, plasterPier } from "../NP1/forms";
import { rod } from "../W1/forms";
import { finishAlley } from "./finish";
import { layerBeds } from "./planting";
import { alleySurfaces } from "./surfaces";
import { APRON_END, NORTH, STEP_IN, alley, beds, box as endBox, cageLift, cages, covers, doorSteps, gate, level, plinthAt, step, terraceAt, terraceWall, walls } from "./plan";

const FLOOR = 0.012;

/** The north alley's gate, floor, beds, steps and signs, seen from both sides in IMG_3164 to IMG_3167. */
export function buildAlleyGate(M: Mats): Group {
  const group = new Group();
  group.name = "NP3-alley-gate";
  group.userData.confidence = "estimated";
  const white = new MeshBuilder(), iron = new MeshBuilder(), clay = new MeshBuilder(), gravel = new MeshBuilder(), dark = new MeshBuilder();
  const stone = new MeshBuilder(), soil = new MeshBuilder(), lane = new MeshBuilder(), lids = new MeshBuilder(), riser = new MeshBuilder();
  const wood = new MeshBuilder(), bark = new MeshBuilder(), glass = new MeshBuilder();
  const at = (s: number, c: number, y: number, f: Frame = alley): V3 => { const [x, z] = toWorld(f, s, c); return [x, y, z]; };
  const face = (b: MeshBuilder, p: V3[], out: V3) => {
    const n = normal(p[0], p[1], p[3]);
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) p = [p[1], p[0], p[3], p[2]];
    b.quad(p[0], p[1], p[2], p[3]);
  };
  const way = (s: number, c: number): V3 => [alley.ax * s + alley.cx * c, 0, alley.az * s + alley.cz * c];
  /** A box with an underside: most of these overhang. */
  const block = (b: MeshBuilder, s: P2, c: P2, y: P2, f: Frame = alley) => {
    b.obox(...toWorld(f, (s[0] + s[1]) / 2, (c[0] + c[1]) / 2), f.ax, f.az, s[1] - s[0], c[1] - c[0], y[0], y[1]);
    b.horizontal([[s[0], c[0]], [s[1], c[0]], [s[1], c[1]], [s[0], c[1]]].map(([a, d]) => toWorld(f, a, d)), y[0], false);
  };
  const foot = (s: P2) => Math.min(level(s[0]), level(s[1])) - 0.05;

  // Floor. Aggregate margins under rows of square clay tiles, falling with the surveyed lane.
  const strips = (b: MeshBuilder, from: number, to: number, edge: (s: number) => P2, lift: number, up = 0.1) => {
    const n = Math.ceil((to - from) / up);
    for (let i = 0; i < n; i++) {
      const s = from + ((to - from) * i) / n, t = from + ((to - from) * (i + 1)) / n, p = edge(s + 1e-6), q = edge(t - 1e-6);
      face(b, [at(s, p[0], level(s) + lift), at(t, q[0], level(t) + lift), at(t, q[1], level(t) + lift), at(s, p[1], level(s) + lift)], [0, 1, 0]);
    }
  };
  // Dark on the west, a duller warm grey on the east. The tiles cover the join.
  const middle = 1;
  for (const [from, to] of [[NORTH, STEP_IN], [STEP_IN, -gate.half]]) {
    strips(gravel, from, to, (s) => [walls(s)[0], middle], 0);
    strips(dark, from, to, (s) => [middle, walls(s)[1]], 0);
  }
  // A flush strip finishes the floor square across the north mouth.
  block(gravel, [NORTH - 0.14, NORTH + 0.01], walls(NORTH), [level(NORTH) - 0.12, level(NORTH) + 0.02]);
  // IMG_3166: the stone starts on the gate line. It runs between the plinth and the terrace wall to the pool path.
  strips(stone, -gate.half, APRON_END, (s) => (s < 0 ? [0, 2.75] : [plinthAt(s), s > 3 ? 2.2 : terraceAt(s)]), FLOOR);

  // Three columns with a fourth beside the west bed, two in the narrow part (IMG_3164, 3166). One texture cell is one tile.
  const pitch = 0.42, first = -gate.half, cell = (n: number) => n / 8;
  for (let row = 0; first - (row + 1) * pitch > NORTH; row++) {
    const t = first - row * pitch, s = t - pitch, [k, n] = t < STEP_IN ? [1, 3] : row > 0 && row < 6 ? [0, 4] : [0, 3];
    const c = 0.32 + k * pitch, d = 0.32 + n * pitch;
    lane.quadUV(at(s, c, level(s) + FLOOR), at(s, d, level(s) + FLOOR), at(t, d, level(t) + FLOOR), at(t, c, level(t) + FLOOR),
      [cell(k), cell(-row - 1)], [cell(n), cell(-row - 1)], [cell(n), cell(-row)], [cell(k), cell(-row)]);
  }

  // Gate. White piers from wall to wall, a steel frame, and the low curved head photographed from the roof.
  const y0 = level(0), top = y0 + gate.head, h = gate.half;
  block(white, [-h, h], [0, gate.east], [y0 - 0.05, top]);
  block(white, [-h, h], [gate.west, 2.76], [y0 - 0.05, top]);
  // A shallow arc between short flat shoulders, not a bell (IMG_3165).
  const [c0, c1] = gate.crown;
  const crown = (c: number) => top + 0.12 + gate.rise * Math.max(0, 1 - ((2 * c - c0 - c1) / (c1 - c0)) ** 2);
  const arched = (s: P2, a: number, b: number, lo: (c: number) => number, hi: (c: number) => number) => {
    const n = 28, [f, k] = s;
    for (let i = 0; i < n; i++) {
      const c = a + ((b - a) * i) / n, d = a + ((b - a) * (i + 1)) / n;
      for (const e of s) face(white, [at(e, c, lo(c)), at(e, d, lo(d)), at(e, d, hi(d)), at(e, c, hi(c))], way(e === f ? -1 : 1, 0));
      face(white, [at(f, c, hi(c)), at(k, c, hi(c)), at(k, d, hi(d)), at(f, d, hi(d))], [0, 1, 0]);
      face(white, [at(f, c, lo(c)), at(k, c, lo(c)), at(k, d, lo(d)), at(f, d, lo(d))], [0, -1, 0]);
    }
    for (const [c, e] of [[a, -1], [b, 1]]) face(white, [at(f, c, lo(c)), at(k, c, lo(c)), at(k, c, hi(c)), at(f, c, hi(c))], way(0, e));
  };
  arched([-h, h], 0.004, 2.75, () => top, crown);
  // The hood shelters the alley side and barely oversails the pool side (IMG_2204).
  arched([-h - gate.hood, h + 0.05], 0.002, 2.6, (c) => crown(c) - 0.01, (c) => crown(c) + 0.08);

  for (const c of [gate.east, gate.west - 0.03]) block(iron, [-0.03, 0.03], [c, c + 0.03], [y0, top]);
  block(iron, [-0.03, 0.03], [gate.east, gate.west], [top - 0.035, top]);
  // Both leaves stand open towards the pool: twisted bars, three rails and a scrolled panel (IMG_3166).
  for (const side of [-1, 1]) {
    const c = side < 0 ? gate.east + 0.02 : gate.west - 0.02, L = gate.leaf, base = y0 + 0.05, high = top - 0.06;
    const upright = (s: number, w: number, lo: number, hi: number) => block(iron, [s - w / 2, s + w / 2], [c - w / 2, c + w / 2], [lo, hi]);
    for (const s of [0.05, L]) upright(s, 0.034, base, high);
    for (const y of [base, base + 0.72, base + 1.28, high - 0.03]) block(iron, [0.05, L], [c - 0.014, c + 0.014], [y, y + 0.03]);
    for (let i = 1; i < 6; i++) upright(0.05 + ((L - 0.05) * i) / 6, 0.014, base + 0.02, high - 0.02);
    const p = (s: number, y: number) => new Vector3(...at(s, c, y));
    const curl = (n: number, r: number, q: (t: number) => P2) => { for (let i = 0; i < n; i++) rod(iron, p(...q(i / n)), p(...q((i + 1) / n)), r, r, 5); };
    const m = (L + 0.05) / 2, y = base + 1.01;
    for (const k of [-1, 1]) {
      curl(12, 0.007, (t) => [m + k * 0.09 * Math.sin(Math.PI * t), y - 0.25 + 0.5 * t]);
      for (const f of [-1, 1]) curl(10, 0.006, (t) => [m + k * (0.045 + 0.04 * Math.cos(Math.PI * (1 + 1.6 * t))), y + f * (0.07 + 0.04 * Math.sin(Math.PI * 1.6 * t))]);
    }
    block(iron, [L - 0.07, L - 0.02], [c - 0.026, c + 0.026], [base + 0.93, base + 1.06]);
  }

  // Low rendered plinths carry the sills, the beds sit between them.
  const wallSide = (s: P2, west: boolean, deep: number): P2 => { const [a, b] = walls((s[0] + s[1]) / 2); return west ? [b - deep, b + 0.02] : [a - 0.02, a + deep]; };
  for (const { s, west, deep, window = 0 } of cages) {
    const c = wallSide(s, west, deep), under = wallSide(s, west, deep - 0.09), up = cageLift(s), sill = 0.95 + up, open = sill + window, head = 2.36 + up;
    block(white, s, under, [foot(s), sill - 0.05]);
    block(clay, [s[0] - 0.04, s[1] + 0.04], wallSide(s, west, deep + 0.03), [sill - 0.05, sill]);
    // IMG_3164–65: a second white ledge at the foot of each sill support.
    block(white, s, wallSide(s, west, deep - 0.045), [foot(s), sill - 0.3]);
    const joints = Math.ceil((s[1] - s[0]) / 0.28);
    for (let i = 1; i < joints; i++) {
      const e = s[0] + (s[1] - s[0]) * i / joints;
      block(gravel, [e - 0.003, e + 0.003], wallSide(s, west, deep + 0.031), [sill - 0.047, sill + 0.001]);
    }
    // Dark shutters fill the opening behind the bars. They stand clear of the generated window beneath.
    const wall = walls((s[0] + s[1]) / 2)[west ? 1 : 0], back = wall + (west ? -0.17 : 0.18), sides: P2 = west ? [back, wall] : [wall, back];
    block(white, [s[0] + 0.02, s[1] - 0.02], sides, [open, open + 0.03]);
    if (window) block(clay, [s[0] + 0.02, s[1] - 0.02], west ? [back - 0.05, wall] : [wall, back + 0.05], [open - 0.035, open + 0.002]);
    for (const e of [s[0] + 0.05, s[1] - 0.1]) block(white, [e, e + 0.05], sides, [open, head]);
    block(white, [s[0] + 0.05, s[1] - 0.05], sides, [head - 0.06, head]);
    block(glass, [s[0] + 0.1, s[1] - 0.1], west ? [back + 0.01, back + 0.03] : [back - 0.03, back - 0.01], [open + 0.03, head - 0.06]);
    // louvres() faces negative across, so turn the frame about for the east side.
    const f: Frame = west ? alley : { ...alley, ax: -alley.ax, az: -alley.az, cx: -alley.cx, cz: -alley.cz };
    const half = (s[1] - s[0]) / 2 - 0.1, centre = (s[0] + s[1]) / 2;
    for (const k of [-1, 1]) {
      const p = (west ? 1 : -1) * centre + (k * half) / 2;
      louvres(wood, f, p - half / 2 + 0.004, p + half / 2 - 0.004, open + 0.03, head - 0.06, west ? back - 0.03 : -back - 0.03, window ? undefined : 1.6);
    }
    const out = west ? c[0] : c[1], inner = wall, hi = 2.5 + up, lo = sill + 0.05;
    for (const y of [lo, 1.72 + up, hi]) {
      block(iron, [s[0], s[1]], [out - 0.012, out + 0.012], [y, y + 0.022]);
      for (const e of s) block(iron, [e - 0.011, e + 0.011], [Math.min(out, inner), Math.max(out, inner)], [y, y + 0.022]);
    }
    const n = Math.round((s[1] - s[0]) / 0.115);
    for (let i = 0; i <= n; i++) { const e = s[0] + ((s[1] - s[0]) * i) / n; block(iron, [e - 0.008, e + 0.008], [out - 0.008, out + 0.008], [sill - 0.004, hi + 0.02]); }
    // Ringwork between the uprights, on the two faces visible in IMG_3164/65.
    if (!west) {
      const gap = (s[1] - s[0]) / n;
      for (let i = 0; i < n; i++) {
        const ring = (k: number) => new Vector3(...at(
          s[0] + gap * (i + 0.5) + (gap / 2 - 0.01) * Math.cos(k * Math.PI / 5),
          out, 1.87 + up + 0.067 * Math.sin(k * Math.PI / 5),
        ));
        for (let k = 0; k < 10; k++) rod(iron, ring(k), ring(k + 1), 0.006, 0.006, 4);
      }
    }
    for (const d of [0.33, 0.66]) for (const e of s) { const m = out + (inner - out) * d; block(iron, [e - 0.008, e + 0.008], [m - 0.008, m + 0.008], [sill - 0.004, hi]); }
  }

  const treads = [{ deep: doorSteps.tread * 2, n: 1 }, { deep: doorSteps.tread, n: 2 }], sy = level((doorSteps.s[0] + doorSteps.s[1]) / 2);
  for (const { deep, n } of treads) {
    const y = sy + doorSteps.rise * n + 0.04;
    block(white, doorSteps.s, wallSide(doorSteps.s, true, deep - 0.012), [foot(doorSteps.s), y - 0.03]);
    block(clay, doorSteps.s, wallSide(doorSteps.s, true, deep), [y - 0.03, y]);
    for (let i = 1; i < 4; i++) {
      const e = doorSteps.s[0] + i * 0.32;
      block(gravel, [e - 0.004, e + 0.004], wallSide(doorSteps.s, true, deep + 0.001), [y - 0.028, y + 0.001]);
    }
  }

  // The steps are visible in IMG_3165, their destination is cropped. Infer a
  // closed shuttered door on the mapped west face, entirely over the top tread.
  const [x, z] = toWorld(alley, (doorSteps.s[0] + doorSteps.s[1]) / 2, 2.78);
  const threshold = sy + doorSteps.rise * 2 + 0.04;
  const entry = streetKit("NP3", [{
    kind: "door", x, z, yaw: Math.atan2(-alley.cx, -alley.cz) * 180 / Math.PI, width: 0.86,
  }], () => threshold);
  for (const m of entry.children) {
    m.userData.source = "NP3/index.ts · IMG_3165 steps, inferred door";
    // The kit normally sinks its base into soil. Stop at the tile instead.
    if (m instanceof Mesh && m.userData.walkSolid) {
      const p = m.geometry.getAttribute("position");
      for (let i = 0; i < p.count; i++) if (p.getY(i) < threshold) p.setY(i, threshold);
    }
  }
  group.add(entry);

  const round = (s: P2, c: P2, r: number): P2[] => ([[s[1] - r, c[1] - r, 0], [s[0] + r, c[1] - r, 1], [s[0] + r, c[0] + r, 2], [s[1] - r, c[0] + r, 3]] as const).flatMap(([a, b, q]) =>
    Array.from({ length: 6 }, (_, i): P2 => { const t = ((q + i / 5) * Math.PI) / 2; return toWorld(alley, a + r * Math.cos(t), b + r * Math.sin(t)); }));
  const leaves: { m: Matrix4; c: Color }[] = [], straps: typeof leaves = [], petals: typeof leaves = [];
  const green = (r: () => number, k = 1) => new Color(0.12, 0.23, 0.055).multiplyScalar((0.6 + r() * 0.75) * k);
  const pose = new Object3D();
  const put = (list: typeof leaves, p: Vector3, tilt: number, yaw: number, roll: number, size: number, c: Color) => {
    pose.position.copy(p); pose.rotation.set(tilt, yaw, roll, "YXZ"); pose.scale.setScalar(size); pose.updateMatrix();
    list.push({ m: pose.matrix.clone(), c });
  };
  const shade = new Vector3();
  beds.forEach(({ s, deep, high, west, plant }, i) => {
    const c = wallSide(s, west, deep), rim = level(s[1]) + high, dirt = rim - 0.05, r = mulberry32(3164 + i);
    // A solid white tub with its soil standing just inside the rim.
    const outer = round(s, c, 0.07), inner = round([s[0] + 0.055, s[1] - 0.055], [c[0] + 0.055, c[1] - 0.055], 0.045);
    plasterPier(white, outer, foot(s), dirt - 0.01);
    outer.forEach((p, k) => {
      const q = outer[(k + 1) % outer.length], a = inner[k], b = inner[(k + 1) % inner.length], out: V3 = [p[0] - a[0] + q[0] - b[0], 0, p[1] - a[1] + q[1] - b[1]];
      face(white, [[p[0], dirt - 0.06, p[1]], [q[0], dirt - 0.06, q[1]], [q[0], rim, q[1]], [p[0], rim, p[1]]], out);
      face(white, [[p[0], rim, p[1]], [q[0], rim, q[1]], [b[0], rim, b[1]], [a[0], rim, a[1]]], [0, 1, 0]);
      face(white, [[a[0], dirt - 0.02, a[1]], [b[0], dirt - 0.02, b[1]], [b[0], rim, b[1]], [a[0], rim, a[1]]], [-out[0], 0, -out[2]]);
    });
    soil.horizontal(inner, dirt);
    const facing = Math.atan2(...((west ? [-alley.cx, -alley.cz] : [alley.cx, alley.cz]) as P2)), cm = (c[0] + c[1]) / 2;
    const clump = (e: number, n: number, size: number) => {
      const [x, y, z] = at(e, cm + (west ? -0.02 : 0.02), dirt - 0.01);
      // Blades fan along the bed and over the rim, never into the wall behind.
      for (let k = 0; k < n; k++) put(straps, shade.set(x, y, z), -0.95 + r() * 0.55, facing + (r() - 0.5) * 2.7, (r() - 0.5) * 0.3, size * (0.62 + r() * 0.45), green(r, 1.25));
    };
    if (plant === "straps") for (let e = s[0] + 0.2; e < s[1] - 0.1; e += 0.27) clump(e, 17, 0.62);
    if (plant === "jade") {
      // IMG_3166: a waist-high jade plant on short thick stems.
      const root = new Vector3(...at((s[0] + s[1]) / 2, cm, dirt - 0.03));
      for (let k = 0; k < 17; k++) {
        const a = k * 2.4, fork = root.clone().add(new Vector3(Math.cos(a) * 0.05, 0.14 + 0.09 * (k % 4), Math.sin(a) * 0.05));
        const tip = fork.clone().add(new Vector3(Math.cos(a) * 0.12, 0.12 + 0.05 * (k % 5), Math.sin(a) * 0.12));
        rod(bark, root, fork, 0.018, 0.012); rod(bark, fork, tip, 0.012, 0.006);
        for (let j = 0; j < 34; j++) put(leaves, fork.clone().lerp(tip, 0.25 + 0.75 * r()), -1.5 + r() * 1.6, r() * 6.3, r() * 0.6, 0.06 + r() * 0.035, green(r, 0.7));
      }
    }
    if (plant === "vine") {
      clump(s[0] + 0.17, 14, 0.5); clump(s[1] - 0.15, 12, 0.45);
      // The old bougainvillea: a leaning trunk from the bed, forks on the wall, leaves on the forks (IMG_3165).
      const path = [[-2.62, 2.5, dirt - 0.04], [-2.56, 2.53, 0.95], [-2.6, 2.46, 1.35], [-2.47, 2.5, 1.8], [-2.36, 2.52, 2.35], [-2.28, 2.56, 2.8]].map(([a, d, y]) => new Vector3(...at(a, d, y)));
      for (let k = 1; k < path.length; k++) rod(bark, path[k - 1], path[k], 0.085 - 0.011 * (k - 1), 0.085 - 0.011 * k, 9);
      const limb = (from: Vector3, a: number, d: number, y: number, w: number, flower: number) => {
        const to = new Vector3(...at(a, d, y)), n = 9;
        rod(bark, from, to, w, w * 0.5);
        for (let k = 0; k < n; k++) {
          const base = from.clone().lerp(to, (k + 0.6) / n), tip = base.clone().add(new Vector3(...way((r() - 0.5) * 0.6, -0.04 - r() * 0.2))).add(new Vector3(0, (r() - 0.7) * 0.5, 0));
          rod(bark, base, tip, 0.006, 0.002, 4);
          for (let j = 0; j < 30; j++) {
            const q = base.clone().lerp(tip, r());
            if (r() < flower) put(petals, q, r() * 6, r() * 6, r() * 6, 0.055, new Color(0.62, 0.05, 0.36).multiplyScalar(0.8 + r() * 0.4));
            else put(leaves, q, 0.4 + r() * 2.2, facing + (r() - 0.5) * 2.4, (r() - 0.5) * 2, 0.055 + r() * 0.04, green(r, 0.75));
          }
        }
        return to;
      };
      const [, , , elbow, fork, head] = path;
      limb(path[2], -2.95, 2.5, 1.95, 0.016, 0.01); limb(path[2], -2.2, 2.55, 1.9, 0.016, 0);
      limb(elbow, -3.05, 2.6, 2.3, 0.022, 0.02);
      limb(elbow, -2.08, 2.38, 2.2, 0.02, 0.01);
      const over = limb(fork, -1.7, 2.42, 2.85, 0.028, 0.05);
      limb(over, -0.95, 2.36, 2.9, 0.018, 0.05);
      limb(limb(over, -0.6, 2.02, 2.86, 0.018, 0.03), -0.2, 1.45, 2.82, 0.01, 0.1); // the spray over the crown
      // The fine trailing fork hangs down beside the grille, above the bed.
      const trailing = limb(fork, -2.23, 2.41, 1.88, 0.012, 0.02);
      limb(trailing, -2.32, 2.42, 1.28, 0.009, 0);
      limb(head, -2.9, 2.58, 3.3, 0.024, 0.14); limb(head, -2.0, 2.56, 3.45, 0.024, 0.14); limb(head, -2.4, 2.5, 3.75, 0.022, 0.18);
    }
  });

  // Against the terrace wall: a meter box under a clay slab, and a clay step with a patterned riser (IMG_3167).
  const ws = terraceWall;
  block(white, endBox.a, [-endBox.out, 0.02], [-0.03, endBox.high], ws);
  block(clay, [endBox.a[0] - 0.03, endBox.a[1] + 0.03], [-endBox.out - 0.03, 0], [endBox.high, endBox.high + 0.035], ws);
  block(iron, [endBox.a[0] + 0.14, endBox.a[1] - 0.14], [-endBox.out - 0.004, -endBox.out + 0.01], [0.3, 0.303], ws);
  block(white, step.a, [-step.out, 0.02], [-0.03, step.high], ws);
  block(clay, [step.a[0] - 0.01, step.a[1] + 0.01], [-step.out - 0.02, 0], [step.high, step.high + 0.035], ws);
  {
    const [a, b] = step.a, d = -step.out - 0.003, lo = 0.05, hi = step.high, u = (b - a) / 0.105, v = (hi - lo) / 0.105;
    riser.quadUV(at(b, d, lo, ws), at(a, d, lo, ws), at(a, d, hi, ws), at(b, d, hi, ws), [0, 0], [u, 0], [u, v * 0.8], [0, v * 0.8]);
  }

  // Covers set flush in the stone, each lid with a lifting slot.
  for (const [s, c, l, w] of covers) {
    const lift = (e: number, y: number) => level(e) + FLOOR + y;
    const pad = (b: MeshBuilder, a: number, z: number, p: number, q: number, y: number) =>
      face(b, [at(a - p / 2, z - q / 2, lift(a - p / 2, y)), at(a + p / 2, z - q / 2, lift(a + p / 2, y)), at(a + p / 2, z + q / 2, lift(a + p / 2, y)), at(a - p / 2, z + q / 2, lift(a - p / 2, y))], [0, 1, 0]);
    pad(gravel, s, c, l + 0.03, w + 0.03, 0.002);
    pad(lids, s, c, l, w, 0.005);
    // Recessed borders of the burgundy lids in IMG_3167.
    for (const k of [-1, 1]) {
      pad(iron, s + k * (l / 2 - 0.012), c, 0.005, w - 0.02, 0.006);
      pad(iron, s, c + k * (w / 2 - 0.012), l - 0.02, 0.005, 0.006);
    }
    for (const k of [-1, 1]) pad(iron, s, c + k * 0.025, 0.035, 0.022, 0.007);
  }

  finishAlley(group, M, { white, clay, iron, wood }, block);
  layerBeds(bark, put.bind(null, straps), put.bind(null, leaves), put.bind(null, petals));

  const add = (name: string, b: MeshBuilder, m: Material, solid = false, casts = true) => {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP3-" + name;
    mesh.userData.walkSolid = solid;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("white", white, M.painted, true);
  add("iron", iron, M.ironGreen, true);
  add("clay", clay, M.pot);
  add("lane", lane, laneTiles(), false, false);
  add("gravel", gravel, grit([0.3, 0.26, 0.22], "np-lane-east"), false, false);
  add("dark-margin", dark, grit([0.115, 0.108, 0.098], "np-lane-west"), false, false);
  add("stone", stone, patioStone(), false, false);
  add("riser", riser, northPatioStone(), false, false);
  add("soil", soil, M.soilMound, false, false);
  add("covers", lids, cloth(new Color(0.17, 0.035, 0.045), "np-covers"), false, false);
  add("shutters", wood, M.timberDark);
  add("shutter-backs", glass, M.timberDark);
  add("trunks", bark, M.bark);
  group.add(notices(at));
  alleySurfaces(group);

  const scatter = (name: string, geo: BufferGeometry, m: Material, list: typeof leaves) => {
    const mesh = new InstancedMesh(geo, m, list.length);
    list.forEach((l, i) => { mesh.setMatrixAt(i, l.m); mesh.setColorAt(i, l.c); });
    mesh.name = "NP3-" + name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
  };
  scatter("straps", blade(), M.fronds, straps);
  scatter("leaves", oval(), M.leaves, leaves);
  scatter("bracts", oval(), M.bracts, petals);
  return group;
}

/** Rolled aggregate beside the tiles: fine, low in contrast, with worn and dusty patches (IMG_3164, 3165). */
const grit = (albedo: [number, number, number], key: string) => pilotMaterial({
  key,
  surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grain = vnoise(wp * 190.);
  s.albedo = vec3(${albedo.map((v) => v.toFixed(3)).join(", ")}) * (.72 + .3 * grain + .4 * fbm3(wp * 1.7));
  s.rough = .93;
  s.height = .0012 * grain;
  return s;
}`,
});

/** Calle Eva's square clay tiles. This world draws only pilotMaterial surfaces, so the texture is laid over one. */
const laneTiles = () => pilotMaterial({
  key: "np-lane",
  params: { map: tileClay(false).map },
  surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float worn = fbm3(wp * 2.3);
  // IMG_3165/3166: dusty rose clay with darker worn patches inside the tiles.
  float patches = smoothstep(.52, .6, fbm3(wp * 5.1 + 3.));
  s.albedo = vec3(.62, .41, .39) * (.8 + .4 * worn) * (1. - .3 * patches);
  s.rough = .86 - .2 * patches;
  s.height = .0008 * vnoise(wp * 60.);
  return s;
}`,
});

/** An arching strap leaf, one metre long from its root. */
function blade() {
  const g = new PlaneGeometry(1, 1, 1, 6), p = g.getAttribute("position"), uv = g.getAttribute("uv");
  for (let j = 0; j < p.count; j++) {
    const t = uv.getY(j);
    p.setXYZ(j, (uv.getX(j) - 0.5) * 0.085 * Math.sqrt(1 - t ** 3), t * (1 - 0.38 * t * t), 0.55 * t * t);
  }
  g.computeVertexNormals();
  return g;
}
/** A small folded oval leaf. */
function oval() {
  const g = new PlaneGeometry(1, 1, 2, 3), p = g.getAttribute("position"), uv = g.getAttribute("uv");
  for (let j = 0; j < p.count; j++) {
    const t = uv.getY(j), u = uv.getX(j) - 0.5;
    p.setXYZ(j, u * 0.95 * Math.sin(Math.PI * (0.06 + 0.9 * t)), t, Math.abs(u) * 0.28 - 0.18 * t * t);
  }
  g.computeVertexNormals();
  return g;
}

/** Community notice over the two dog signs, on the alley face of the west pier. The notice's text is suggested, not legible. */
function notices(at: (s: number, c: number, y: number) => V3) {
  const paint = canvasTexture(256, 512, (g, w, h) => {
    g.fillStyle = "#f4f4f1"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#30343a"; g.font = "bold 19px sans-serif"; g.textAlign = "center"; g.fillText("COMUNIDAD VILLACANA", w / 2, 38);
    g.fillStyle = "#8a8d91";
    for (let i = 0; i < 17; i++) if (i % 6 !== 5) g.fillRect(26 + (i % 3) * 7, 62 + i * 15, w - 52 - (i % 3) * 14, 5);
    g.fillStyle = "#c9ccd0"; g.fillRect(0, 336, w, 8);
    for (const x of [66, 190]) {
      g.fillStyle = "#1d2f6b"; g.fillRect(x - 58, 458, 116, 46);
      g.beginPath(); g.arc(x, 402, 50, 0, 7); g.fill();
      g.fillStyle = "#f4f4f1"; g.fillRect(x - 48, 470, 96, 6); g.fillRect(x - 40, 484, 80, 6);
      g.beginPath(); g.arc(x - 18, 374, 8, 0, 7); g.fill(); // walker, lead and dog
      g.fillRect(x - 24, 384, 12, 28); g.fillRect(x - 25, 410, 6, 22); g.fillRect(x - 15, 410, 6, 22);
      g.fillRect(x + 4, 412, 26, 9); g.fillRect(x + 4, 420, 4, 12); g.fillRect(x + 26, 420, 4, 12); g.fillRect(x + 28, 404, 8, 10);
      g.strokeStyle = "#f4f4f1"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 12, 392); g.lineTo(x + 28, 408); g.stroke();
    }
  });
  const b = new MeshBuilder(), s = -gate.half - 0.012, c0 = 1.85, c1 = 2.15, y0 = level(0) + 1.12, y1 = y0 + 0.6;
  // Seen from the alley, looking towards the pool, west is on the right.
  b.quadUV(at(s, c0, y0), at(s, c1, y0), at(s, c1, y1), at(s, c0, y1), [0, 0], [1, 0], [1, 1], [0, 1]);
  const mesh = new Mesh(b.build(), ceramic(paint, new Color(0.9, 0.9, 0.88), "np-notices"));
  mesh.name = "NP3-notices";
  mesh.receiveShadow = true;
  return mesh;
}
