import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTexture } from "../../materials";

/** Joinery, mouldings, ironwork and tiles for the south pool fronts. Every part is placed in a wall's own
 * axes: x along the wall, y up, z out of the wall. */
export type Range = [number, number];
export type Opening = {
  s: Range; foot: number; spring: number; crown: number; leaves: number;
  fold?: "start" | "end"; // side the open leaf of a "half" opening folds to
  kind: "shutters" | "half" | "glass" | "picture" | "pane" | "open";
};
export type Finish = "white" | "timber" | "louvre" | "glass" | "iron" | "ironGreen" | "tile" | "dark" | "canvas" | "lamp";

const slats = canvasTexture(16, 128, (g, w, h) => {
  // Eight louvres: a lit upper face, a darker lower face and the gap between two blades.
  const step = h / 8;
  for (let i = 0; i < 8; i++) {
    const shade = g.createLinearGradient(0, i * step, 0, (i + 1) * step);
    shade.addColorStop(0, "#8a6048"); shade.addColorStop(0.45, "#6b4532");
    shade.addColorStop(0.78, "#4d3024"); shade.addColorStop(0.84, "#1d120d"); shade.addColorStop(1, "#1d120d");
    g.fillStyle = shade; g.fillRect(0, i * step, w, step);
  }
}, { repeat: true, anisotropy: 8 });
const SLATS = 0.44; // metres of wall one texture repeat covers

export const finishes: Record<Finish, T.MeshStandardMaterial> = {
  white: new T.MeshStandardMaterial({ color: 0xfff9ef, roughness: 0.94 }),
  timber: new T.MeshStandardMaterial({ color: 0x55331f, roughness: 0.66 }),
  louvre: new T.MeshStandardMaterial({ map: slats, roughness: 0.72 }),
  glass: new T.MeshStandardMaterial({ color: 0x2c2d2b, roughness: 0.2 }),
  iron: new T.MeshStandardMaterial({ color: 0x171717, roughness: 0.55 }),
  ironGreen: new T.MeshStandardMaterial({ color: 0x173a2c, roughness: 0.5 }),
  tile: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.DoubleSide }),
  dark: new T.MeshStandardMaterial({ color: 0x1b1512, roughness: 1 }),
  canvas: new T.MeshStandardMaterial({ color: 0xf1eee6, roughness: 0.8 }),
  lamp: new T.MeshStandardMaterial({ color: 0xf0ead8, roughness: 0.35 }),
};

/** Collects parts by finish; `on` sets the wall they are placed on. */
export class FrontKit {
  private parts = new Map<Finish, T.BufferGeometry[]>();
  private frame = new T.Matrix4();
  on(frame: T.Matrix4) { this.frame = frame; return this; }
  put(finish: Finish, geo: T.BufferGeometry) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(this.frame);
    if (this.frame.determinant() < 0) {
      // A mirrored wall frame turns the triangles inside out: put them back.
      for (const a of Object.values(g.attributes) as T.BufferAttribute[]) {
        const n = a.itemSize, v = a.array;
        for (let i = 0; i < v.length; i += 3 * n)
          for (let k = 0; k < n; k++) { const t = v[i + n + k]; v[i + n + k] = v[i + 2 * n + k]; v[i + 2 * n + k] = t; }
      }
    }
    for (const name of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(name)) g.deleteAttribute(name);
    if (finish === "tile" && !g.getAttribute("color")) throw new Error("Tiles need a colour");
    if (finish !== "tile") g.deleteAttribute("color");
    if (!g.getAttribute("uv")) g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(g.getAttribute("position").count * 2), 2));
    if (!this.parts.has(finish)) this.parts.set(finish, []);
    this.parts.get(finish)!.push(g);
  }
  box(finish: Finish, s: Range, y: Range, z: Range) {
    this.put(finish, new T.BoxGeometry(s[1] - s[0], y[1] - y[0], z[1] - z[0]).translate((s[0] + s[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2));
  }
  meshes(name: string): T.Group {
    const group = new T.Group();
    group.name = name;
    for (const [finish, list] of this.parts) {
      const mesh = new T.Mesh(mergeGeometries(list)!, finishes[finish]);
      mesh.name = `${name}:${finish}`;
      mesh.userData.walkSolid = finish === "white";
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

/** Height of an opening's head above its sill line at x: a shallow round arch, or an ellipse where it is tall. */
export function headAt(o: Opening, x: number) {
  const half = (o.s[1] - o.s[0]) / 2, u = Math.min(1, Math.abs(x - o.s[0] - half) / half), rise = o.crown - o.spring;
  if (rise <= 0.001) return o.spring;
  if (rise > half * 0.6) return o.spring + rise * Math.sqrt(1 - u * u);
  const r = (half * half + rise * rise) / (2 * rise);
  return o.spring - (r - rise) + Math.sqrt(r * r - (u * half) ** 2);
}
function outline(o: Opening, from: number, to: number, foot = o.foot, drop = 0): T.Vector2[] {
  const points = [new T.Vector2(from, foot), new T.Vector2(to, foot)];
  const n = Math.max(2, Math.ceil((to - from) / 0.09));
  for (let i = 0; i <= n; i++) { const x = to + ((from - to) * i) / n; points.push(new T.Vector2(x, headAt(o, x) - drop)); }
  return points;
}
/** Cuts the openings out of a wall panel. Its face is at z, its back at z - thickness. */
export function panel(kit: FrontKit, s: Range, y: Range, z: number, thickness: number, openings: Opening[]) {
  const shape = new T.Shape([new T.Vector2(s[0], y[0]), new T.Vector2(s[1], y[0]), new T.Vector2(s[1], y[1]), new T.Vector2(s[0], y[1])]);
  shape.holes = openings.filter((o) => o.s[0] > s[0] && o.s[1] < s[1] && o.foot > y[0] && o.crown < y[1]).map((o) => new T.Path(outline(o, o.s[0], o.s[1])));
  kit.put("white", new T.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false }).translate(0, 0, z - thickness));
}
function solid(kit: FrontKit, finish: Finish, points: T.Vector2[], z: number, depth: number, holes: T.Vector2[][] = []) {
  const shape = new T.Shape(points);
  shape.holes = holes.map((h) => new T.Path(h));
  kit.put(finish, new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, z));
}
function slatted(kit: FrontKit, x: Range, y: Range, z: number, open = false) {
  const w = x[1] - x[0], h = y[1] - y[0];
  const geo = new T.PlaneGeometry(w, h);
  const uv = geo.getAttribute("uv") as T.BufferAttribute;
  for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i), (uv.getY(i) * h) / SLATS);
  const cx = (x[0] + x[1]) / 2, cy = (y[0] + y[1]) / 2;
  // Both sides of a swung leaf are visible. Keep the slats within the 45 mm rails.
  if (open) kit.put("louvre", geo.clone().rotateY(Math.PI).translate(cx, cy, z - 0.008));
  kit.put("louvre", geo.translate(cx, cy, open ? z + 0.008 : z));
}
/** One louvred leaf: stiles, rails, a middle rail on tall leaves, and slats set back between them. */
function leaf(kit: FrontKit, o: Opening, from: number, to: number, z: number, open = false) {
  const a = from + 0.004, b = to - 0.004, stile = 0.055, foot = o.foot + 0.012;
  const top = Math.min(headAt(o, a + stile), headAt(o, b - stile)) - 0.085;
  const tall = top - foot > 1.5, mid = foot + (top - foot) * 0.46;
  const panes: Range[] = tall ? [[foot + 0.09, mid - 0.035], [mid + 0.035, top]] : [[foot + 0.07, top]];
  const hole = ([y0, y1]: Range) => [new T.Vector2(a + stile, y0), new T.Vector2(a + stile, y1), new T.Vector2(b - stile, y1), new T.Vector2(b - stile, y0)];
  solid(kit, "timber", outline(o, a, b, foot, 0.004), z, 0.045, panes.map(hole));
  for (const p of panes) slatted(kit, [a + stile, b - stile], p, z + 0.022, open);
}
export const turretLeaf = (kit: FrontKit, o: Opening, from: number, to: number, open = false) => leaf(kit, o, from, to, 0, open);
/** Glazed joinery: a timber frame, glazing bars and dark glass behind. */
function glazed(kit: FrontKit, o: Opening, z: number, leaves: number) {
  const w = (o.s[1] - o.s[0]) / leaves, tall = o.spring - o.foot > 1.4;
  for (let i = 0; i < leaves; i++) {
    const a = o.s[0] + i * w + 0.003, b = a + w - 0.006, stile = leaves === 1 ? 0.07 : 0.06;
    const top = Math.min(headAt(o, a + stile), headAt(o, b - stile)) - 0.07;
    const foot = o.foot + (tall ? 0.16 : 0.07);
    solid(kit, "timber", outline(o, a, b, o.foot + 0.005, 0.003), z, 0.05, [[new T.Vector2(a + stile, foot), new T.Vector2(a + stile, top), new T.Vector2(b - stile, top), new T.Vector2(b - stile, foot)]]);
    kit.box("glass", [a + stile, b - stile], [foot, top], [z + 0.012, z + 0.02]);
  }
}
/** An outside leaf folded back against the wall beside its opening. */
function folded(kit: FrontKit, o: Opening, side: -1 | 1, width: number, face: number) {
  const x: Range = side < 0 ? [o.s[0] - width, o.s[0] - 0.01] : [o.s[1] + 0.01, o.s[1] + width];
  const y: Range = [o.foot + 0.02, o.spring - 0.02];
  for (const r of [[x[0], x[0] + 0.05], [x[1] - 0.05, x[1]]] as Range[]) kit.box("timber", r, y, [face + 0.02, face + 0.06]);
  for (const r of [[y[0], y[0] + 0.07], [y[1] - 0.07, y[1]]] as Range[]) kit.box("timber", x, r, [face + 0.02, face + 0.06]);
  slatted(kit, x, y, face + 0.045);
}
/** What stands in an opening. `face` is the wall face; the joinery sits `recess` behind it. */
export function joinery(kit: FrontKit, o: Opening, face: number, recess: number) {
  if (o.kind === "open") return;
  const z = face - recess, w = o.s[1] - o.s[0];
  solid(kit, "dark", outline(o, o.s[0], o.s[1]), z - 0.065, 0.01); // the unlit room, where leaves meet
  if (o.kind === "shutters") for (let i = 0; i < o.leaves; i++) leaf(kit, o, o.s[0] + (w * i) / o.leaves, o.s[0] + (w * (i + 1)) / o.leaves, z);
  else if (o.kind === "half") {
    // One shutter leaf closed, the other folded back to show the glazed door (IMG_2645, IMG_2643).
    glazed(kit, o, z - 0.05, 2);
    const end = o.fold === "end", mid = o.s[0] + w / 2;
    leaf(kit, o, end ? o.s[0] : mid, end ? mid : o.s[1], z + 0.004);
    folded(kit, o, end ? 1 : -1, Math.min(w / 2, 0.55), face);
  } else glazed(kit, o, z, o.kind === "glass" ? o.leaves : 1);
}
/** A projecting string course: three steps growing upward, the shape shared by every moulding here. */
export function band(kit: FrontKit, s: Range, y: Range, z: number, out: number) {
  const h = (y[1] - y[0]) / 3;
  [0.45, 0.75, 1].forEach((k, i) => kit.box("white", [s[0] - out * k, s[1] + out * k], [y[0] + i * h, y[0] + (i + 1) * h], [z - 0.02, z + out * k]));
}
/** The hood over a window: a moulded shelf with a hollow top drawing back to the wall. */
export function hood(kit: FrontKit, s: Range, y: number, h: number, z: number, out = 0.13) {
  kit.box("white", [s[0] + 0.06, s[1] - 0.06], [y, y + h * 0.42], [z - 0.02, z + 0.04]);
  band(kit, [s[0] + out, s[1] - out], [y + h * 0.42, y + h * 0.6], z, out);
  for (let i = 0; i < 5; i++) {
    const k = (1 - (i + 0.5) / 5) ** 2;
    kit.box("white", [s[0] + 0.12 - k * 0.1, s[1] - 0.12 + k * 0.1], [y + h * (0.6 + i * 0.08), y + h * (0.6 + (i + 1) * 0.08)], [z - 0.02, z + 0.025 + k * out * 0.8]);
  }
}
export function archHood(kit: FrontKit, s: Range, spring: number, crown: number, z: number) {
  const o: Opening = { s, foot: spring - 0.12, spring, crown, leaves: 1, kind: "open" };
  const inner: Opening = { ...o, s: [s[0] + 0.12, s[1] - 0.12], spring: spring - 0.09, crown: crown - 0.12 };
  const top = outline(o, s[0], s[1]).slice(2), low = outline(inner, inner.s[0], inner.s[1]).slice(2).reverse();
  solid(kit, "white", [...top, ...low], z, 0.11);
}
export function finial(kit: FrontKit, s: number, y: number, z: number, size = 0.32) {
  kit.box("white", [s - size / 2, s + size / 2], [y, y + 0.06], [z - size / 2, z + size / 2]);
  kit.put("white", new T.ConeGeometry(size * 0.64, 0.24, 4, 1).rotateY(Math.PI / 4).translate(s, y + 0.18, z));
}
export function column(kit: FrontKit, s: number, z: number, y: Range, r: number) {
  kit.put("white", new T.CylinderGeometry(r * 0.88, r, y[1] - y[0] - 0.2, 14).translate(s, (y[0] + y[1]) / 2, z));
  kit.box("white", [s - r * 1.35, s + r * 1.35], [y[0], y[0] + 0.1], [z - r * 1.35, z + r * 1.35]);
  kit.put("white", new T.CylinderGeometry(r * 1.45, r * 0.9, 0.07, 14).translate(s, y[1] - 0.115, z));
  kit.box("white", [s - r * 1.45, s + r * 1.45], [y[1] - 0.08, y[1]], [z - r * 1.45, z + r * 1.45]);
}
/** A railing along a run of points [s, out], with turned knops on every bar as in IMG_2645. */
export function railing(kit: FrontKit, finish: Finish, run: Range[], y: Range, opts: { spacing?: number; bar?: number; knops?: boolean } = {}) {
  const { spacing = 0.115, bar = 0.017, knops = true } = opts;
  for (let i = 1; i < run.length; i++) {
    const [a, b] = [run[i - 1], run[i]], length = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    const put = (x: number, h: number, w: number, tall: number, deep: number) =>
      kit.put(finish, new T.BoxGeometry(w, tall, deep).translate(x, 0, 0).rotateY(turn).translate(a[0], h, a[1]));
    put(length / 2, y[1] - 0.02, length + 0.03, 0.03, 0.045);
    put(length / 2, y[0] + 0.09, length, 0.02, 0.03);
    const n = Math.max(1, Math.round(length / spacing));
    for (let k = 0; k <= n; k++) {
      const x = (length * k) / n, post = k === 0 || k === n;
      put(x, (y[0] + y[1]) / 2, post ? bar * 1.7 : bar, y[1] - y[0] - 0.02, post ? bar * 1.7 : bar);
      if (knops && !post) for (const at of [0.42, 0.5]) put(x, y[0] + (y[1] - y[0]) * at, bar * 2.1, 0.045, bar * 2.1);
    }
  }
}
export function timberBalcony(kit: FrontKit, posts: number[], z: number, y: Range, rail: number, back: number) {
  for (const s of posts) {
    kit.box("timber", [s - 0.055, s + 0.055], y, [z - 0.055, z + 0.055]);
    kit.box("timber", [s - 0.17, s + 0.17], [y[1] - 0.1, y[1]], [z - 0.06, z + 0.06]);
    kit.box("timber", [s - 0.11, s + 0.11], [y[1] - 0.17, y[1] - 0.1], [z - 0.058, z + 0.058]);
  }
  const ends: Range = [posts[0], posts[posts.length - 1]];
  kit.box("timber", [ends[0] - 0.2, ends[1] + 0.2], [y[1], y[1] + 0.13], [z - 0.06, z + 0.06]);
  for (const s of ends) kit.box("timber", [s - 0.05, s + 0.05], [y[1], y[1] + 0.12], [back, z]);
  railing(kit, "timber", [[ends[0], back], [ends[0], z], [ends[1], z], [ends[1], back]], [y[0], rail], { spacing: 0.135, bar: 0.032, knops: false });
}
export function lantern(kit: FrontKit, s: number, y: number, z: number, style: string) {
  if (style === "white") {
    kit.box("white", [s - 0.075, s + 0.075], [y - 0.04, y + 0.3], [z - 0.01, z + 0.03]);
    kit.put("lamp", new T.CylinderGeometry(0.05, 0.05, 0.2, 6).translate(s, y + 0.12, z + 0.09));
    for (const h of [y, y + 0.23]) kit.put("white", new T.CylinderGeometry(0.075, 0.075, 0.035, 6).translate(s, h, z + 0.09));
    kit.put("white", new T.ConeGeometry(0.075, 0.08, 6).translate(s, y + 0.285, z + 0.09));
    return;
  }
  // Black carriage lantern on a scrolled bracket (IMG_2978).
  const d = z + 0.3;
  kit.box("iron", [s - 0.045, s + 0.045], [y - 0.2, y + 0.02], [z, z + 0.03]);
  kit.put("iron", new T.TorusGeometry(0.13, 0.013, 5, 14, Math.PI).rotateY(Math.PI / 2).rotateX(Math.PI).translate(s, y - 0.04, z + 0.16));
  kit.box("iron", [s - 0.012, s + 0.012], [y - 0.04, y + 0.06], [d - 0.012, d + 0.012]);
  kit.put("lamp", new T.CylinderGeometry(0.135, 0.075, 0.27, 4).rotateY(Math.PI / 4).translate(s, y + 0.2, d));
  for (const [r, h] of [[0.09, 0.06], [0.155, 0.345]]) kit.put("iron", new T.CylinderGeometry(r, r, 0.025, 4).rotateY(Math.PI / 4).translate(s, y + h, d));
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
    kit.put("iron", new T.CylinderGeometry(0.009, 0.009, 0.28, 4).rotateZ(-a * 0.15).rotateX(b * 0.15).translate(s + a * 0.076, y + 0.2, d + b * 0.076));
  kit.put("iron", new T.ConeGeometry(0.15, 0.12, 4).rotateY(Math.PI / 4).translate(s, y + 0.41, d));
  kit.put("iron", new T.SphereGeometry(0.025, 6, 5).translate(s, y + 0.49, d));
}
/** A closed awning: its white roller box and folded arms. */
export function awning(kit: FrontKit, s: Range, y: number, z: number) {
  kit.put("canvas", new T.CylinderGeometry(0.075, 0.075, s[1] - s[0], 10).rotateZ(Math.PI / 2).translate((s[0] + s[1]) / 2, y, z + 0.14));
  kit.box("canvas", [s[0], s[1]], [y + 0.02, y + 0.09], [z, z + 0.15]);
  for (const x of s) kit.box("canvas", [x - 0.02, x + 0.02], [y - 0.09, y + 0.09], [z, z + 0.22]);
}
const clay = [0xc99f68, 0xb5814f, 0xd3ac78, 0xa56f45, 0xbf9058, 0xdcb988].map((c) => new T.Color(c));
function painted(geo: T.BufferGeometry, colour: T.Color) {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.getAttribute("position").count, v = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colour.toArray(v, i * 3);
  g.setAttribute("color", new T.BufferAttribute(v, 3));
  return g;
}
const shade = (i: number, j: number) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return clay[Math.floor((h - Math.floor(h)) * clay.length)]; };
/** Barrel tiles in overlapping courses from the ridge (z, y) down to the eave, with the white mortar scallops under the eave. */
export function tileRoof(kit: FrontKit, s: Range, eave: Range, ridge: Range) {
  const run = Math.hypot(eave[0] - ridge[0], ridge[1] - eave[1]), pitch = Math.atan2(ridge[1] - eave[1], eave[0] - ridge[0]);
  const place = (g: T.BufferGeometry, x: number, down: number, lift: number) =>
    g.translate(0, lift, down).rotateX(pitch).translate(x, ridge[1], ridge[0]);
  const n = Math.round((s[1] - s[0]) / 0.2), pitchS = (s[1] - s[0]) / n, courses = Math.ceil(run / 0.33), step = run / courses;
  kit.put("tile", painted(place(new T.BoxGeometry(s[1] - s[0], 0.05, run), (s[0] + s[1]) / 2, run / 2, 0), clay[3]));
  for (let i = 0; i < n; i++) {
    const x = s[0] + (i + 0.5) * pitchS;
    for (let j = 0; j < courses; j++) {
      // Each cover tile is wider at its lower end and lies on the one below.
      const cap = new T.CylinderGeometry(0.066, 0.083, step + 0.06, 8, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).rotateZ(0);
      cap.rotateX(-0.05);
      kit.put("tile", painted(place(cap, x, (j + 0.5) * step, 0.035), shade(i + s[1] * 7, j)));
    }
    kit.put("white", place(new T.CylinderGeometry(0.078, 0.086, 0.05, 8, 1, false).rotateX(Math.PI / 2).scale(1, 0.75, 1), x, run - 0.02, 0.012));
  }
  // Ridge tiles bedded in white, and the plastered board the eave rests on.
  kit.box("white", s, [ridge[1] - 0.02, ridge[1] + 0.09], [ridge[0] - 0.1, ridge[0] + 0.1]);
  // The wall carried up under the slope, closing the roof at both ends.
  const slope = (ridge[1] - eave[1]) / (eave[0] - ridge[0]), back = ridge[0] - 0.08, low = eave[1] - 0.3;
  const gable = new T.Shape([new T.Vector2(0, low), new T.Vector2(-back, low), new T.Vector2(-back, ridge[1] - 0.02), new T.Vector2(-ridge[0], ridge[1] - 0.02), new T.Vector2(0, eave[1] + eave[0] * slope - 0.03)]);
  kit.put("white", new T.ExtrudeGeometry(gable, { depth: s[1] - s[0] - 0.02, bevelEnabled: false }).rotateY(Math.PI / 2).translate(s[0] + 0.01, 0, 0));
  kit.box("white", [s[0] + 0.02, s[1] - 0.02], [eave[1] - 0.2, eave[1] - 0.045], [Math.min(0, eave[0] - 0.5), eave[0] - 0.1]);
}
/** Tiles fanned round part of a cone: [from, to] in radians, sin/cos axes set by `at`. */
export function coneRoof(kit: FrontKit, c: Range, arc: Range, eave: Range, apex: number, base = 0) {
  const n = Math.round(((arc[1] - arc[0]) * eave[0]) / 0.21), courses = 8, fall = (apex - eave[1]) / eave[0];
  const at = (a: number, r: number, lift: number) => new T.Vector3(c[0] + Math.sin(a) * r, base + apex - r * fall + lift, c[1] - Math.cos(a) * r);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < courses; j++) {
      const a = arc[0] + ((i + 0.5) / n) * (arc[1] - arc[0]), half = (arc[1] - arc[0]) / n / 2;
      const r0 = (j / courses) * eave[0], r1 = ((j + 1) / courses) * eave[0] + 0.035;
      const pos: number[] = [];
      const profile = (r: number, extra: number) => [-1, -0.62, -0.3, 0, 0.3, 0.62, 1].map((u) =>
        at(a + half * u, r, (Math.abs(u) > 0.9 ? 0 : 0.085 * Math.sqrt(1 - (u / 0.86) ** 2 < 0 ? 0 : 1 - (u / 0.86) ** 2)) * Math.min(1, r * 1.2) + extra));
      const top = profile(r0, 0), low = profile(r1, 0.02);
      for (let k = 0; k < 6; k++) for (const p of [top[k], low[k], low[k + 1], top[k], low[k + 1], top[k + 1]]) pos.push(p.x, p.y, p.z);
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.computeVertexNormals();
      kit.put("tile", painted(g, shade(i, j)));
      if (j === courses - 1) {
        const p = at(a, eave[0] - 0.02, 0.01);
        kit.put("white", new T.CylinderGeometry(0.085, 0.095, 0.06, 8).rotateX(Math.PI / 2).rotateY(-a).translate(p.x, p.y, p.z));
      }
    }
}
