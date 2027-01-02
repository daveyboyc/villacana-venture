import { Group, Matrix4, Mesh, Vector3 } from "three";
import { finishes, FrontKit, hood } from "../../kit/frontKit";
import type { Mats } from "../../scene/materials";
import { toWorld, type Frame, type P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { rod } from "../W1/forms";
import { alley, box, cageLift, cages, doorSteps, gate, level, NORTH, step, STEP_IN, terraceWall, walls } from "./plan";

type Block = (batch: MeshBuilder, s: P2, c: P2, y: P2, frame?: Frame) => void;
type Batches = { white: MeshBuilder; clay: MeshBuilder; iron: MeshBuilder; wood: MeshBuilder };
const point = (s: number, c: number, y: number): V3 => {
  const [x, z] = toWorld(alley, s, c);
  return [x, y, z];
};
const span = (centre: number, radius: number): P2 => [centre - radius, centre + radius];

/** IMG_3159/3164. Return the projecting heads, sill lips and wall bands
 * into the four existing bays. The west heads are inferred from the east. */
export function finishAlley(group: Group, M: Mats, batches: Batches, block: Block) {
  const { white, clay, iron, wood } = batches;
  const heads = new FrontKit();
  for (const { s, deep, west, window = 0 } of cages) {
    const [a, b] = s, mid = (a + b) / 2, sign = west ? -1 : 1;
    const wall = walls(mid)[west ? 1 : 0];
    const out = (d: number) => wall + sign * d;
    const reach = (d: number, e: number): P2 => west ? [out(e), out(d)] : [out(d), out(e)];
    const sill = cageLift(s) + 0.95, head = sill + 1.55;
    const { ax, az, cx, cz } = alley;
    heads.on(new Matrix4().makeBasis(new Vector3(ax, 0, az), new Vector3(0, 1, 0),
      new Vector3(sign * cx, 0, sign * cz)).setPosition(...point(0, wall, 0)));
    hood(heads, [a - 0.08, b + 0.08], head + 0.045, 0.16, deep, 0.095);
    block(white, [a - 0.02, b + 0.02], reach(-0.025, deep + 0.012), [head + 0.022, head + 0.045]);
    block(white, [a - 0.035, b + 0.035], reach(0, deep + 0.018), [sill - 0.1, sill - 0.049]);
    block(white, s, reach(0, deep - 0.035), [sill - 0.34, sill - 0.295]);

    // The shutter sits back from the outer ironwork. A dark timber liner
    // closes each reveal, with narrow straps and a catch across the meeting rail.
    const back = west ? 0.2 : 0.21, foot = sill + window + 0.03;
    for (const side of [-1, 1]) {
      const stile = side < 0 ? a + 0.108 : b - 0.108;
      block(wood, span(stile, 0.014), reach(back - 0.04, back + 0.009), [foot, head - 0.19]);
      for (const y of [foot + 0.07, head - 0.28])
        block(iron, span(stile - side * 0.052, 0.06), reach(back - 0.01, back + 0.013), span(y, 0.012));
    }
    const latch = window ? foot + 0.075 : 1.6;
    block(iron, span(mid, 0.055), reach(back - 0.012, back + 0.016), span(latch, 0.014));
    block(iron, span(mid, 0.009), reach(back + 0.008, back + 0.032), span(latch - 0.016, 0.034));
    for (const e of s) for (const y of [sill + 0.06, head - 0.01])
      block(iron, span(e, 0.023), reach(deep - 0.021, deep + 0.02), span(y, 0.021));
  }

  // The white horizontal break between the grilles in 3164, interrupted
  // by the landing and the jog where the alley widens.
  for (const [a, b, c, y] of [
    [NORTH, -6.72, 0.53, 1.32], [-5.12, STEP_IN, 0.53, 1.32],
    [STEP_IN, -2.96, 0, 1.12], [-1.62, -gate.half, 0, 1.12],
    [-6.4, -4.9, 2.2, 1.42], [doorSteps.s[1], -2.06, 2.75, 1.13],
  ]) {
    const dir = c < 1 ? 1 : -1;
    // The east wall recedes up to 50 mm behind the nominal line. Bed the
    // lower coat into it. Stop short of the west corner trim and its foot iron.
    const foot = Math.min(level(a), level(b)) - 0.04;
    block(white, [a, b], span(c - dir * 0.021, 0.044), [foot, y - 0.023]);
    block(white, [a, b], span(c - dir * 0.012, 0.053), span(y, 0.024));
  }

  const landing = level((doorSteps.s[0] + doorSteps.s[1]) / 2) + 2 * doorSteps.rise + 0.04;
  for (const i of [0, 1]) {
    const y = landing - i * doorSteps.rise;
    const c = 2.75 - (i + 1) * doorSteps.tread;
    block(clay, doorSteps.s, [c - 0.006, c + 0.008], [y - 0.033, y - 0.005]);
  }
  // The closed entrance above the two photographed treads is inferred.
  // Use the kit door's own axes and rail depths for its recessed stop,
  // hinges and knob plate. Everything sits behind the existing threshold.
  const mid = (doorSteps.s[0] + doorSteps.s[1]) / 2;
  const yaw = Math.atan2(-alley.cx, -alley.cz);
  heads.on(new Matrix4().makeRotationY(yaw).setPosition(...point(mid, 2.78, landing)));
  for (const side of [-1, 1]) {
    heads.box("white", span(side * 0.476, 0.022), [0.06, 2.17], [0.18, 0.205]);
    for (const y of [0.25, 1.02, 1.95])
      heads.box("iron", span(side * 0.403, 0.017), span(y, 0.041), [0.118, 0.14]);
  }
  heads.box("white", [-0.498, 0.498], [2.17, 2.215], [0.18, 0.205]);
  heads.box("iron", [0.017, 0.092], [0.91, 1.071], [0.119, 0.13]);
  const trim = heads.meshes("NP3-heads");
  for (const mesh of trim.children) if (mesh instanceof Mesh) {
    mesh.material = mesh.material === finishes.white ? M.painted : M.brass;
  }
  group.add(trim);
  gateTrim(white, iron, block);
  fittings(batches, block);
  tileEdges(clay);
}

/** Shallow curved fascia under the existing hood, with an open soffit
 * above the straight steel lintel. Keep the full gate aperture. */
function gateTrim(white: MeshBuilder, iron: MeshBuilder, block: Block) {
  const y = level(0), h = y + gate.head;
  const [a, b] = gate.crown;
  const top = (c: number) => h + 0.12 + gate.rise * Math.max(0, 1 - ((2 * c - a - b) / (b - a)) ** 2);
  const front = -gate.half - gate.hood + 0.024, back = -gate.half + 0.005;
  const end = 2.56;
  for (let i = 0; i < 28; i++) {
    const c = 0.02 + (end - 0.02) * i / 28, d = 0.02 + (end - 0.02) * (i + 1) / 28;
    const p = (s: number, x: number, offset = 0.075) => point(s, x, top(x) - offset);
    white.quad(p(front, c), p(front, d), p(front, d, 0), p(front, c, 0));
    white.quad(p(front, c), p(back, c), p(back, d), p(front, d));
  }
  for (const c of [0.02, end]) {
    const [s, t] = c === end ? [front, back] : [back, front];
    white.quad(point(s,c,top(c)-0.075), point(t,c,top(c)-0.075), point(t,c,top(c)), point(s,c,top(c)));
  }
  for (const dir of [-1, 1]) {
    const c = dir < 0 ? gate.east + 0.02 : gate.west - 0.02;
    for (const lift of [0.25, 1.72]) {
      const hinge = (z: number) => new Vector3(...point(0.032, c, y + z));
      rod(iron, hinge(lift), hinge(lift + 0.11), 0.023, 0.023, 8);
      block(iron, [0.04, 0.15], span(c, 0.019), span(y + lift + 0.05, 0.016));
    }
    // Collars and latch on the two open leaves, IMG_3166.
    for (let i = 1; i < 6; i++) {
      const s = 0.05 + (gate.leaf - 0.05) * i / 6;
      for (const lift of [0.79, 1.34]) block(iron, span(s, 0.014), span(c, 0.016), span(y + lift, 0.022));
    }
    block(iron, span(gate.leaf - 0.048, 0.012), span(c, 0.041), span(y + 1.067, 0.012));
    block(iron, [gate.leaf - 0.14, gate.leaf - 0.04], span(c - dir * 0.038, 0.009), span(y + 1.067, 0.009));
  }
}

/** Close only the exposed 12 mm tile edges. Follow each actual tile chord
 * at grade breaks. No second floor or changes to the walking datum. */
function tileEdges(clay: MeshBuilder) {
  const pitch = 0.42;
  const edge = (s: number, c: number, t: number, d: number) =>
    clay.quad(point(s,c,level(s)-0.004), point(t,d,level(t)-0.004),
      point(t,d,level(t)+0.012), point(s,c,level(s)+0.012));
  let previous: P2 | undefined;
  for (let row = 0; -gate.half - (row + 1) * pitch > NORTH; row++) {
    const t = -gate.half - row * pitch, s = t - pitch;
    const a = t < STEP_IN ? 0.74 : 0.32, b = row > 0 && row < 6 ? 2 : 1.58;
    edge(t, a, s, a);
    edge(s, b, t, b);
    if (previous) {
      if (a > previous[0]) edge(t, previous[0], t, a);
      if (b !== previous[1]) edge(t, b, t, previous[1]);
    }
    // Leave the end course flush to the original aggregate facing tun-005.
    // A vertical cap here exposes a lip across the two-column approach.
    previous = [a, b];
  }
}

// Fractions up the sign face. Leave the pier visible between the two plates.
export const plateBands = [[0, 0.375], [0.41, 1]] as const;

/** IMG_3166–67. Seat the two plates against the pier, close the box hatch,
 * and carry the grooves around the clay tops without touching the apron. */
function fittings({ white, iron, wood }: Batches, block: Block) {
  const y = level(0) + 1.12, front = -gate.half - 0.011;
  for (const [low, high] of plateBands)
    block(white, [front, -gate.half], [1.844, 2.156], [y + low * 0.6 - 0.003, y + high * 0.6 + 0.003]);
  const d = -box.out, [a,b] = box.a;
  for (const e of [a + 0.14, b - 0.14])
    block(white, span(e, 0.012), [d - 0.016, d + 0.01], [0.296, 0.747], terraceWall);
  block(white, [a + 0.13, b - 0.13], [d - 0.018, d + 0.01], [0.735, 0.755], terraceWall);
  block(white, [a + 0.16, b - 0.16], [d - 0.009, d + 0.01], [0.308, 0.73], terraceWall);
  for (const h of [0.38, 0.66])
    block(iron, span(a + 0.16, 0.012), [d - 0.022, d], span(h, 0.034), terraceWall);
  block(iron, span(b - 0.2, 0.025), [d - 0.024, d], span(0.526, 0.013), terraceWall);

  for (const end of [box, step]) {
    const [u,v] = end.a, z = -end.out - (end === box ? 0.03 : 0.02);
    for (let i = 1; i <= 6; i++)
      block(wood, [u, v], span(z + 0.008 * i, 0.0015), [end.high + 0.032, end.high + 0.036], terraceWall);
    for (const k of [1,2]) block(wood, span(u + (v-u)*k/3, 0.002), [z - 0.001, 0], [end.high + 0.002, end.high + 0.036], terraceWall);
  }
}
