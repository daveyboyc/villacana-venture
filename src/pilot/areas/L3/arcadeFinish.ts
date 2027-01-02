import { arcadeHardware } from "./arcadeHardware";
import { arcadeVines } from "./arcadeVines";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { arcadePlaster } from "./arcadePlaster";
import fronts from "../../../../data/south_pool_fronts.json";
import passage from "../../../../data/south_pool_passage.json";
import { passageLocal } from "../../../south-pool-passage";
import type { SkeletonBuilding, Vec2 } from "../../../types";
import { Planting } from "../../kit/planting";
import { mulberry32 } from "../../util/rng";
import { axes, FrontKit, joinery, lantern, tileRoof, turretLeaf } from "./frontKit";

const V = T.Vector3;
const { court, beds } = passage.arcadeFinish;

// Local to arcadeReturns. Station increases towards the lawn, +Z is right.
// Estimated detail only. Keep the two pendants and the lawn brackets in situ.
export function arcadeFinish(
  host: SkeletonBuilding,
  floor: (s: number) => number,
  block: number,
  datum: number,
  scale: number,
) {
  const kit = new FrontKit();
  const plants = new Planting(2295);
  const random = mulberry32(2981);
  const solids: T.BufferGeometry[] = [], leaves: T.BufferGeometry[] = [];
  function paint(parts: T.BufferGeometry[], geometry: T.BufferGeometry, tint: number) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute("uv");
    if (!g.hasAttribute("color")) {
      const color = new T.Color(tint);
      const rgb = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i);
      g.setAttribute("color", new T.BufferAttribute(rgb, 3));
    }
    parts.push(g);
  }
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, tint: number) =>
    paint(solids, new T.BoxGeometry(w, h, d).translate(x, y, z), tint);

  // IMG_2283, 2294–95. The wall at the ramp is slightly skew to the
  // axis. Seat each backplate on registry edge 4, above the two kerbs.
  const local = ([x, z]: Vec2): Vec2 => {
    const [s, q] = passageLocal(x, z);
    return [s / (scale * scale), q / (scale * scale)];
  };
  const ring = host.ring.map(local);
  const mouth = axes(ring[4], ring[5], ring);
  kit.on(mouth.matrix(floor(0)));
  for (const side of [-1, 1]) {
    const x = mouth.length / 2 + side * 1.28;
    lantern(kit, x, 2.02, -0.009, "black");
    // Short plaster shoulders from the lanterns up to the projecting sill.
    kit.box("white", [x - 0.13, x + 0.13], [2.605, 3.08], [-0.01, 0.074]);
    for (const y of [2.56, 3.08])
      kit.box("white", [x - 0.17, x + 0.17], [y, y + 0.045], [-0.01, 0.105]);
  }

  // Dress the three existing dark panels. Match their fixed datum and sill.
  kit.on(new T.Matrix4().makeRotationY(-Math.PI / 2).setPosition(0, block, 0));
  // The old fitting centre follows the passage scale, but its 90 mm
  // box depth is in world metres. Seat the rails on the front face.
  const panelFace = 0.3 + 0.045 / scale;
  joinery(kit, { kind: "shutters", leaves: 6, s: [-1.46, 1.46],
    foot: 3.55, spring: 4.91, crown: 4.91 }, panelFace + 0.05, 0.05);
  tileRoof(kit, [-1.52, 1.52], [0.56, 5.23], [-0.01, 5.48]);

  // Split strap leaves along a raised midrib. A pale edge reads against
  // the clipped plants even in the shade of the barred windows (2981–82).
  const blades: number[] = [], shades: number[] = [];
  const colours = [0x879844, 0xb8c676, 0x637332, 0x99ac61].map(c => new T.Color(c));
  function fountain(root: T.Vector3, height: number, reach: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = i * 2.4 + root.x, spread = 0.18 + random() * 0.82;
      const out = new V(Math.cos(a), 0, Math.sin(a));
      const wing = new V(-out.z, 0, out.x).multiplyScalar(0.009 + reach * 0.04);
      const mid = root.clone().addScaledVector(out, reach * spread * 0.43);
      mid.y += height * (0.54 - 0.18 * spread);
      const tip = root.clone().addScaledVector(out, reach * spread);
      tip.y += height * (1 - spread * spread * 1.2);
      const ridge = mid.clone().add(new V(0, 0.012, 0));
      const edge = mid.clone().sub(wing);
      const other = mid.clone().add(wing);
      for (const vertex of [root, edge, ridge, edge, tip, ridge, root, ridge, other, other, ridge, tip]) {
        blades.push(vertex.x, vertex.y, vertex.z);
        const colour = colours[i % colours.length];
        shades.push(colour.r, colour.g, colour.b);
      }
    }
  }

  // Same edge origins and soil as courtFronts, clear of both doors and the drain.
  const hole = host.holes![0].map(local);
  const courtY = floor(passage.length / 2);
  for (const { edge: [a, b], door, number } of court.sideFronts) {
    const frame = axes(hole[a], hole[b], hole).matrix(courtY);
    frame.scale(new V(1, 1, -1)); // face into the hole
    const at = (s: number, y: number, d: number) => new V(s, y, d).applyMatrix4(frame);
    for (const s of [2.04, 2.42, 3.18, 4.86])
      fountain(at(s, 0.18, 0.45), 0.54, 0.26, 18);
    const root = at(number === "57" ? 3.04 : 3.64, 0.185, 0.45);
    const height = number === "57" ? 1.16 : 1.38;
    paint(solids, new T.CylinderGeometry(0.02, 0.034, height, 7)
      .translate(root.x, root.y + height / 2, root.z), 0x756047);
    fountain(root.add(new V(0, height, 0)), 0.49, 0.45, 43);
    // The narrow sprays break through the clipped edges, especially
    // on the left in 2981. Keep the leaves behind the slotted drain.
    for (const s of number === "57" ? [2.28, 3.43, 5.37] : [2.08, 3.05, 5.62])
      fountain(at(s, 0.18, 0.475), 0.73 + random() * 0.29, 0.35, 34);
    if (number === "57") {
      grille(frame, door);
      // IMG_2982. One louvred leaf projects above the left bed. Its
      // swing and hinge positions are inferred on the existing jamb.
      const hinge = frame.clone().multiply(new T.Matrix4().makeTranslation(4.01, 0, 0.16));
      for (const h of [3.29, 4.39])
        kit.box("iron", [3.975, 4.026], [h - 0.035, h + 0.035], [0.125, 0.17]);
      hinge.multiply(new T.Matrix4().makeRotationY(-2.05));
      turretLeaf(kit.on(hinge), { kind: "shutters", s: [0, 0.46], leaves: 1,
        foot: 3.11, spring: 4.57, crown: 4.57 }, 0, 0.46, true);
    }
    // Inferred along the more distant, shaded return in IMG_2982.
    if (number === "55") lantern(kit.on(frame), 5.89, 2.16, 0, "black");
  }

  // IMG_2981 and 2640 show small barred lights on 57 and 63.
  function grille(frame: T.Matrix4, door: number) {
    kit.on(frame);
    kit.box("dark", [door - 0.105, door + 0.105], [1.26, 1.51], [0.06, 0.071]);
    for (const t of [-0.074, 0, 0.074]) {
      kit.box("iron", [door + t - 0.009, door + t + 0.009], [1.22, 1.55], [0.065, 0.09]);
      kit.box("iron", [door - 0.14, door + 0.14], [1.376 + t, 1.394 + t], [0.071, 0.095]);
    }
  }

  // Wheel-thrown profiles. Lips turn back to the soil, with no filled
  // cylinder covering the plant bases. All colours share the solid batch.
  function planter(base: T.Vector3, h: number, small: boolean, sink: number) {
    const centre = base.clone().add(new V(0, h - sink, 0));
    const scale = (r: number) => r * h;
    const clay = small ? 0xc37850 : 0xb65c39;
    const band = (points: number[][], tint: number) => {
      const outline = points.map(([r, y]) => new T.Vector2(scale(r), scale(y)));
      const body = new T.LatheGeometry(outline, 24);
      paint(solids, body.translate(base.x, base.y - sink, base.z), tint);
    };
    band([[0, 0], [0.34, 0], [0.36, 0.035], [0.36, 0.085], [0.335, 0.11]], 0x96502e);
    if (small) {
      band([[0.335, 0.11], [0.47, 0.26], [0.54, 0.44], [0.56, 0.63]], clay);
      band([[0.56, 0.63], [0.558, 0.675]], 0x2e6469);
      band([[0.558, 0.675], [0.54, 0.76]], 0xffedc7);
      band([[0.54, 0.76], [0.52, 0.8]], 0x2e6469);
      band([[0.52, 0.8], [0.48, 0.87]], clay);
    } else {
      band([[0.335, 0.11], [0.472, 0.70], [0.49, 0.72], [0.493, 0.75],
        [0.48, 0.76], [0.49, 0.855], [0.48, 0.87]], clay);
    }
    band([[0.48, 0.87], [0.54, 0.88], [0.56, 0.92], [0.56, 0.97],
      [0.54, 1], [0.47, 1], [0.452, 0.96], [0.452, 0.88]], 0xd48354);
    band([[0.452, 0.88], [0, 0.88]], 0x492d21);
    centre.y -= 0.12 * h;
    return centre;
  }

  // Inferred pair on the tiled return under the grille, between the white
  // ledge and the door of 63. Follow the local slope at each foot.
  for (const [s, q, h] of [[9.36, 1.68, 0.36], [9.94, 1.61, 0.275]]) {
    const root = planter(new V(s, floor(s), q), h, h < 0.3, 0.004);
    if (h < 0.3) fountain(root, 0.38, 0.26, 42);
    else {
      paint(leaves, new T.SphereGeometry(0.165, 10, 6).scale(1, 1.25, 1)
        .translate(s, root.y + 0.14, q), 0x344924);
      plants.cover(root, new V(0.21, 0.42, 0.21));
    }
  }

  const [i, j] = court.return;
  const opposite = axes(hole[i], hole[j], hole).matrix(courtY);
  opposite.scale(new V(1, 1, -1));
  // Inferred behind the railing on the existing balcony slab at 63.
  // Set back from both the shutter opening and the railing corner.
  const balconyPot = planter(new V(1.69, 2.79, 0.24).applyMatrix4(opposite), 0.244, false, 0);
  plants.cover(balconyPot, new V(0.16, 0.24, 0.16));
  fountain(balconyPot, 0.4, 0.21, 23);

  // The pale beds at Dalí and the low dark plants at the gate share
  // the level soil of the reviewed boxes, not the incline of the tiles.
  for (const { from, to, sides, plant } of beds) {
    if (plant === "vine") continue;
    const y = floor((from + to) / 2) + 0.14;
    for (const side of sides) {
      for (let s = from + 0.15; s < to - 0.08; s += 0.28) {
        const root = new V(s, y, side * 0.94);
        if (plant === "strap") fountain(root, 0.36 + random() * 0.09, 0.22, 13);
        else plants.cover(root, new V(0.14, 0.17 + random() * 0.06, 0.109));
      }
    }
  }

  // A second row spills over the lips in 2639. Stagger the tips
  // at the gate rather than repeating the same clipped silhouette.
  for (const { from, to, sides, plant } of beds) {
    if (plant === "vine") continue;
    for (const side of sides) {
      const start = from + (side > 0 ? 0.1 : 0.19);
      for (let s = start; s < to - 0.065; s += 0.25 + random() * 0.16) {
        const root = new V(s, floor((from + to) / 2) + 0.14, side * (0.91 + random() * 0.04));
        if (plant === "strap") fountain(root, 0.27 + random() * 0.21, 0.31, 24);
        else plants.cover(root, new V(0.13, 0.24 + 0.09 * random(), 0.14));
      }
    }
  }

  // Grow off the existing forks, preserving the asymmetric canopy and
  // sparse flowers on the Dalí face. The lawn-facing court arch is fuller.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const t = i / 6;
      plants.cover(new V(-0.13, floor(-0.13) + 2.45 + t * 0.27, side * (1.01 - 0.92 * t)),
        new V(0.135, 0.15 + random() * 0.19, 0.22));
    }
  }
  const flowers = new Planting(2640);
  for (const dir of [-1, 1]) {
    const face = dir > 0 ? passage.length / 3 + passage.arch.thickness : 2 * passage.length / 3;
    for (const [depth, y, q] of [[0.12, 2.23, -0.8], [0.1, 2.48, -0.52],
      [0.1, 2.56, -0.14], [0.115, 2.62, 0.42], [0.09, 2.71, 0.87]]) {
      const fork = new V(face + dir * depth, datum + y, q);
      plants.cover(fork, new V(0.17, 0.29, 0.31));
      if (dir < 0 || q < -0.7) {
        flowers.cover(fork, new V(0.2, 0.21, 0.23));
      }
    }
  }
  // The existing Dalí and inner right canes are almost straight below
  // the head. Follow them down to the spring with uneven lateral shoots.
  for (const [s, side] of [[-0.13, -1], [-0.13, 1], [13.52, 1]]) {
    const y = floor(s);
    for (const [i, h] of [1.13, 1.48, 1.88, 2.12, 2.28].entries()) {
      if (side > 0 && i === 1) continue;
      const q = side * (1.09 - 0.08 * (h + 0.17) / 2.62);
      const sprig = new V(s, y + h, q);
      const spread = i === 3 ? 0.18 : 0.11;
      (i === 2 && s > 0 ? flowers : plants).cover(sprig, new V(0.12, spread, spread));
    }
  }
  const tips = flowers.takeGeometry();
  const pink = new T.Color(0xd33687);
  const color = tips.attributes.color;
  for (let i = 0; i < color.count; i += 6) {
    if (random() < 0.6) continue;
    const shade = 0.68 + random() * 0.62;
    for (let k = i; k < i + 6; k++) color.setXYZ(k, pink.r * shade, pink.g * shade, pink.b * shade);
  }
  const straps = new T.BufferGeometry();
  straps.setAttribute("position", new T.Float32BufferAttribute(blades, 3));
  straps.setAttribute("color", new T.Float32BufferAttribute(shades, 3));
  straps.computeVertexNormals();
  leaves.push(plants.takeGeometry(), tips, straps);

  // IMG_2639 and 2640. Woven strips sit on the clay thresholds, behind
  // the passage wall line. No text inferred on the little service plates.
  for (const s of [2.2, 16.3]) {
    const y = floor(s);
    box(s, y + 0.094, 1.095, 0.59, 0.008, 0.14, 0x55352b);
    for (let i = -12; i <= 12; i++)
      box(s + i * 0.021, y + 0.099, 1.095, 0.014, 0.002, 0.111, 0xa17b55);
    box(s, y + 0.98, 1.126, 0.046, 0.084, 0.018, 0x9c7946);
    paint(solids, new T.SphereGeometry(0.029, 10, 6).translate(s, y + 0.98, 1.099), 0xc59759);
    const jamb = s + 0.61;
    box(jamb, y + 1.37, 1.042, 0.092, 0.15, 0.02, 0x433c34);
    box(jamb, y + 1.385, 1.03, 0.066, 0.09, 0.009, 0xe6dfca);
    box(jamb, y + 1.322, 1.026, 0.027, 0.018, 0.015, 0xc39d5e);
  }
  // Circular drain outlets at the ramp ends of the pale beds (2295).
  for (const side of [-1, 1]) {
    const x = beds[0].from, z = side * 0.93;
    paint(solids, new T.CylinderGeometry(0.026, 0.026, 0.012, 10)
      .rotateZ(Math.PI / 2).translate(x, floor(x) + 0.055, z), 0x51463d);
  }
  const [a, b] = court.end;
  const lane = axes(hole[a], hole[b], hole).matrix(courtY);
  lane.scale(new V(1, 1, -1));
  const edge = fronts.walls.find(w => w.id === "west-arcade")!.edge;
  const levels: Record<string, number> = fronts.ground;
  const lawn = axes(ring[edge], ring[edge + 1], ring).matrix(levels[host.id]);
  paint(solids, arcadePlaster(datum, floor, lawn, lane, opposite), 0xffffff);
  arcadeHardware(floor, datum, lawn, (g, tint) => paint(solids, g, tint));
  const vines = arcadeVines(floor, datum, lane);
  paint(solids, vines.wood, 0x61422b);
  paint(leaves, vines.tips, 0xffffff);
  grille(opposite, 3.15);
  kit.box("dark", [2.84, 3.46], [0.09, 0.098], [0.19, 0.273]);
  kit.box("timber", [2.86, 3.44], [0.098, 0.1], [0.199, 0.264]);

  // Low, white-on-white inspection cover between the final planting and street tiles.
  box(18.67, floor(18.67) + 0.53, 1.047, 0.27, 0.29, 0.018, 0xbcbab0);
  box(18.67, floor(18.67) + 0.53, 1.036, 0.25, 0.27, 0.012, 0xfffcf4);

  const group = kit.meshes("L3-arcade-finish");
  function batch(parts: T.BufferGeometry[], name: string, solid: boolean) {
    const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({
      vertexColors: true, side: T.DoubleSide, roughness: 0.86,
    }));
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.walkSolid = solid;
    group.add(mesh);
  }
  batch(solids, "arcade-fittings", true);
  batch(leaves, "arcade-foliage", false);
  return group;
}
