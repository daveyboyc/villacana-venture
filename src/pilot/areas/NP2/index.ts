import { Group, Mesh, type Material } from "three";
import type { Mats } from "../../scene/materials";
import { MeshBuilder } from "../../util/mesh";
import { furnisher, patioCloth, patioStone } from "../MP1/patios";
import { eastLawn, eastPatio, furniture, patioWalls, southLawns, walledPatio, westPaving } from "./plan";

/** Patios on the east side of the north pool and in its south-west corner: paving, grass, garden walls, gates and furniture. */
export function buildNorthPoolSides(M: Mats) {
  const group = new Group();
  group.name = "NP2-patios";
  const stone = new MeshBuilder(), tiles = new MeshBuilder(), turf = new MeshBuilder(), white = new MeshBuilder();
  const timber = new MeshBuilder(), cloth = new MeshBuilder(), dark = new MeshBuilder();

  stone.horizontal(eastPatio, 0.022);
  turf.horizontal(eastLawn, 0.016);
  stone.horizontal(westPaving, 0.022);
  tiles.horizontal(walledPatio, 0.022);
  for (const ring of southLawns) turf.horizontal(ring, 0.012);

  // White walls, stepped up over two plank gates.
  for (const { from, to, gate } of patioWalls) {
    const l = Math.hypot(to[0] - from[0], to[1] - from[1]), ux = (to[0] - from[0]) / l, uz = (to[1] - from[1]) / l;
    const bar = (b: MeshBuilder, a0: number, a1: number, half: number, y0: number, y1: number) =>
      b.obox(from[0] + (ux * (a0 + a1)) / 2, from[1] + (uz * (a0 + a1)) / 2, ux, uz, a1 - a0, half * 2, y0, y1);
    if (!gate) {
      bar(white, -0.1, l + 0.1, 0.1, 0, 1.7);
      bar(white, -0.13, l + 0.13, 0.13, 1.7, 1.76);
      continue;
    }
    const top = gate.wall, over = top + gate.rise, h = gate.width / 2;
    const c = (gate.at[0] - from[0]) * ux + (gate.at[1] - from[1]) * uz;
    bar(white, -0.1, c - h, 0.1, 0, top);
    bar(white, c + h, l, 0.1, 0, top);
    bar(white, -0.13, c - h - 0.2, 0.13, top, top + 0.06);
    bar(white, c + h + 0.2, l + 0.03, 0.13, top, top + 0.06);
    bar(white, c - h - 0.2, c + h + 0.2, 0.13, gate.height, over);
    bar(white, c - h - 0.26, c + h + 0.26, 0.17, over, over + 0.06);
    const plank = gate.width / 6;
    for (let i = 0; i < 6; i++) bar(timber, c - h + plank * i + 0.006, c - h + plank * (i + 1) - 0.006, 0.025, 0.05, gate.height);
    for (const y of [0.3, gate.height - 0.3]) bar(timber, c - h, c + h, 0.045, y, y + 0.1);
  }

  const pale = furnisher({ cloth, tiles, white, frame: white, wood: white }), iron = furnisher({ cloth, tiles, white, frame: dark, wood: dark });
  for (const f of furniture) (f.dark ? iron : pale)(f, f.at[0], 0.022, f.at[1], f.angle);

  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP2-patio-" + name;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("stone", stone, patioStone(), false);
  add("tiles", tiles, M.terracotta, false);
  add("lawn", turf, M.lawn, false);
  add("white", white, M.painted);
  add("gates", timber, M.timberDark);
  add("cloth", cloth, patioCloth());
  add("iron", dark, M.ironBlack);
  return group;
}
