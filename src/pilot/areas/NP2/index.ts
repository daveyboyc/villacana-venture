import { Group, Mesh, type Material } from "three";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { furnisher, patioCloth, patioObstacles } from "../MP1/patios";
import { furniture, patioWalls, walledPatio } from "./plan";

import { dining, gateIronwork, patioTiles } from "./finish";
import { garden, patioStops } from "./garden";

// world.ts copies the shared patio stops after building both pool groups.
// Register only our own stops, once even if the scene is built repeatedly.
const stops = patioStops();

/** Patios on the east side of the north pool and in its south-west corner: tiles, garden walls, gates and furniture. The grass and stone are in the ground. */
export function buildNorthPoolSides(M: Mats) {
  const group = new Group();
  group.name = "NP2-patios";
  const tiles = new MeshBuilder(), white = new MeshBuilder();
  const timber = new MeshBuilder(), cloth = new MeshBuilder(), dark = new MeshBuilder();

  const brass = new MeshBuilder(), clay = new MeshBuilder();
  garden(group, dark, white, clay);
  if (!patioObstacles.includes(stops[0])) patioObstacles.push(...stops);

  tiles.horizontal(walledPatio, 0.022);

  // White walls, stepped up over two plank gates.
  for (const { from, to, gate } of patioWalls) {
    const l = Math.hypot(to[0] - from[0], to[1] - from[1]), ux = (to[0] - from[0]) / l, uz = (to[1] - from[1]) / l;
    const at = (a: number, o: number, y: number): V3 => [from[0] + ux * a - uz * o, y, from[1] + uz * a + ux * o];
    const bar = (b: MeshBuilder, a0: number, a1: number, half: number, y0: number, y1: number) => {
      b.obox(from[0] + (ux * (a0 + a1)) / 2, from[1] + (uz * (a0 + a1)) / 2, ux, uz, a1 - a0, half * 2, y0, y1);
      // Boxes have no underside, and most of these overhang.
      if (y0 > 0) b.horizontal([[a0, -half], [a1, -half], [a1, half], [a0, half]].map(([a, o]): [number, number] => { const c = at(a, o, 0); return [c[0], c[2]]; }), y0, false);
    };
    /** A length of wall with sloping top and bottom: heights at each end. */
    const slope = (a0: number, a1: number, half: number, [b0, b1]: number[], [t0, t1]: number[]) => {
      const quad = (...q: V3[]) => { white.quad(q[0], q[1], q[2], q[3]); white.quad(q[3], q[2], q[1], q[0]); };
      for (const o of [-half, half]) quad(at(a0, o, b0), at(a1, o, b1), at(a1, o, t1), at(a0, o, t0));
      for (const [y0, y1] of [[b0, b1], [t0, t1]]) quad(at(a0, -half, y0), at(a1, -half, y1), at(a1, half, y1), at(a0, half, y0));
    };
    if (!gate) {
      bar(white, -0.1, l + 0.1, 0.1, 0, 1.7);
      bar(white, -0.13, l + 0.13, 0.13, 1.7, 1.76);
      continue;
    }
    const top = gate.wall, over = top + gate.rise, h = gate.width / 2;
    const c = (gate.at[0] - from[0]) * ux + (gate.at[1] - from[1]) * uz;
    bar(white, -0.1, c - h, 0.1, 0, top);
    bar(white, c + h, l, 0.1, 0, top);
    // IMG_2208: the coping sweeps up over the gate in one curve.
    const wing = 0.45, reach = h + wing;
    bar(white, -0.13, c - reach, 0.13, top, top + 0.06);
    bar(white, c + reach, l + 0.03, 0.13, top, top + 0.06);
    const curve = (d: number) => { const k = Math.min(1, Math.max(0, (reach - Math.abs(d)) / (wing + 0.1))); return top + (over - top) * k * k * (3 - 2 * k); };
    const steps = 24;
    for (let i = 0; i < steps; i++) {
      const d0 = -reach + (2 * reach * i) / steps, d1 = -reach + (2 * reach * (i + 1)) / steps, y = [curve(d0), curve(d1)];
      const foot = Math.abs((d0 + d1) / 2) < h ? gate.height : top - 0.02;
      slope(c + d0, c + d1, 0.1, [foot, foot], y);
      slope(c + d0, c + d1, 0.16, y, y.map((v) => v + 0.07));
    }
    // Recess both edges in a fixed lining. Close the gap under the
    // boards with a sill on the inside of the existing private leaf.
    bar(white, c - h, c + h, .1, 0, .05);
    for (const edge of [c - h, c + h]) bar(timber, edge - .03, edge + .03, .074, .05, gate.height);
    bar(timber, c - h, c + h, .071, gate.height - .04, gate.height);
    gateIronwork(at, c, h, gate.height, dark, brass);
    const plank = gate.width / 6;
    for (let i = 0; i < 6; i++) bar(timber, c - h + plank * i + 0.006, c - h + plank * (i + 1) - 0.006, 0.025, 0.05, gate.height);
    bar(timber, c - h, c + h, 0.012, 0.05, gate.height); // tongues behind the joints: IMG_2208 shows tight boards
    for (const y of [0.3, gate.height - 0.3]) bar(timber, c - h, c + h, 0.045, y, y + 0.1);
  }

  const pale = furnisher({ cloth, tiles, white, frame: white, wood: white }), iron = furnisher({ cloth, tiles, white, frame: dark, wood: dark });
  for (const f of furniture) {
    if (f.kind === "table" || f.kind === "bistro") dining(f, dark, white);
    else {
      // Only the lilac canopy stands inside the raised tile finish.
      const y = f.kind === "parasol" && !f.closed ? .022 : 0;
      (f.dark ? iron : pale)(f, f.at[0], y, f.at[1], f.angle);
    }
  }

  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP2-patio-" + name;
    mesh.userData.walkSolid = b === white || b === timber || b === dark || b === clay;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("tiles", tiles, patioTiles(), false);
  add("handles", brass, M.brass, false);
  add("pots", clay, M.pot);
  add("white", white, M.painted);
  add("gates", timber, M.timberDark);
  add("cloth", cloth, patioCloth());
  add("iron", dark, M.ironBlack);
  return group;
}
