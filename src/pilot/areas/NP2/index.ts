import { Group, Mesh, Vector3, type Material } from "three";
import { offsetLine } from "../../../smooth-path";
import type { Mats } from "../../scene/materials";
import type { P2 } from "../../util/geom";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { wallRun } from "../../util/solid";
import { furnisher, patioCloth, patioStone } from "../MP1/patios";
import { rod } from "../W1/forms";
import { arch, awnings, eastLawn, eastPatio, eastPaving, edge, furniture, patioWalls, solid, southLawn, stump, terraces, walledPatio, type Terrace } from "./plan";

/** Front patios round the north pool: raised floors with their white walls and steps, gates, awnings and furniture. */
export function buildNorthPatios(M: Mats) {
  const group = new Group();
  group.name = "NP2-patios";
  const stone = new MeshBuilder(), tiles = new MeshBuilder(), turf = new MeshBuilder(), white = new MeshBuilder(), timber = new MeshBuilder();
  const cloth = new MeshBuilder(), stripes = new MeshBuilder(), dark = new MeshBuilder(), bark = new MeshBuilder();
  /** Both sides, for thin sheets and faces whose outline can run either way round. */
  const sheet = (b: MeshBuilder, q: V3[]) => { b.quad(q[0], q[1], q[2], q[3]); b.quad(q[3], q[2], q[1], q[0]); };
  const upright = (b: MeshBuilder, [x, z]: P2, [u, w]: P2, y0: number, y1: number) => sheet(b, [[x, y0, z], [u, y0, w], [u, y1, w], [x, y1, z]]);

  const raise = (t: Terrace) => {
    // The floor, with each flight cut out of it.
    const floor: P2[] = [];
    t.ring.forEach((p, i) => {
      floor.push(p);
      const e = edge(t, i);
      for (const o of t.openings.filter((v) => v.edge === i).sort((a, b) => a.at - b.at)) {
        const { risers, tread } = o.stair, run = (risers - 1) * tread, a = o.at + 0.02, b = Math.min(o.at + o.width, e.l - 0.02);
        const cut = [e.at(a), e.at(a, run), e.at(b, run), e.at(b)];
        floor.push(...cut);
        for (const [s, r] of [[0, 1], [1, 2], [2, 3]]) upright(white, cut[s], cut[r], 0, t.rise);
        for (let k = 0; k < risers; k++) {
          const y = (t.rise * (k + 1)) / risers, d = k * tread, [x, z] = e.at((a + b) / 2, d);
          if (k < risers - 1) {
            const [cx, cz] = e.at((a + b) / 2, d + (run - d) / 2);
            (risers > 3 ? tiles : stone).obox(cx, cz, e.u[0], e.u[1], b - a, run - d, 0, y);
          }
          // Red tiles with a blue band on the tall flight, white fronts on the low steps.
          const front = (w: MeshBuilder, y0: number, y1: number, o0: number) => w.obox(x - e.inn[0] * o0, z - e.inn[1] * o0, e.u[0], e.u[1], b - a, 0.02, y0, y1);
          if (risers > 3) {
            const step = t.rise / risers;
            cloth.seed = 5;
            for (let c = 0; c < 12; c++) {
              const [tx, tz] = e.at(a + ((b - a) * (c + 0.5)) / 12, d);
              (c % 2 ? cloth : white).obox(tx - e.inn[0] * 0.012, tz - e.inn[1] * 0.012, e.u[0], e.u[1], (b - a) / 12, 0.02, y - step + 0.02, y - 0.035);
            }
          } else front(white, y - t.rise / risers, y - 0.02, 0.012);
        }
        if (risers > 3) { // iron handrail up the far side
          const rail = (k: number, h: number) => { const [x, z] = e.at(b + 0.1, k * run); return new Vector3(x, t.rise * (0.17 + 0.83 * k) + h, z); };
          rod(dark, rail(0, 0.92), rail(1, 0.92), 0.022);
          rod(dark, rail(0, 0.5), rail(1, 0.5), 0.012);
          for (const k of [0, 0.5, 1]) rod(dark, rail(k, 0), rail(k, 0.92), 0.016);
        }
      }
    });
    stone.horizontal(floor, t.rise);
    // Outer faces: a white wall under a slim coping on the pool side, a plain face at the ends.
    let line: P2[] = [], start = edge(t, t.faces[0]);
    const flush = () => {
      if (line.length > 1) {
        const test = offsetLine(line, t.thickness);
        const inn = (test[0][0] - line[0][0]) * start.inn[0] + (test[0][1] - line[0][1]) * start.inn[1];
        const back = offsetLine(line, inn > 0 ? t.thickness : -t.thickness), over = offsetLine(line, inn > 0 ? -0.03 : 0.03);
        const run = (o: P2[], i: P2[], base: number, top: number) => wallRun(white, o.map((p, k) => (inn > 0 ? { left: i[k], right: p, base, top } : { left: p, right: i[k], base, top })));
        run(line, back, 0, t.rise + 0.05);
        run(over, back, t.rise + 0.05, t.rise + 0.1);
      }
      line = [];
    };
    t.ring.forEach((p, i) => {
      const e = edge(t, i);
      if (!t.faces.includes(i)) { flush(); upright(white, p, t.ring[(i + 1) % t.ring.length], 0, t.rise); return; }
      for (const [a, b] of solid(t, i)) {
        if (!line.length || a > 0.05) { flush(); line = [e.at(a)]; start = e; }
        line.push(e.at(b));
        if (b < e.l - 0.05) flush();
      }
      if (!solid(t, i).length) flush();
    });
    flush();
  };
  terraces.forEach(raise);

  // Terracotta in front of the far north-west house (IMG_2204).
  tiles.horizontal([[-194.72, 17.1], [-192.9, 17.75], [-192.2, 19.7], [-194.55, 21.3]], terraces[0].rise + 0.006);
  // The path's stone runs up to the foot of the walls.
  for (const t of terraces) for (const i of t.faces) {
    const e = edge(t, i), ring = [e.at(-0.3), e.at(e.l + 0.3), e.at(e.l + 0.3, -0.85), e.at(-0.3, -0.85)];
    stone.horizontal(ring, 0.006 + (i % 2) * 0.003);
  }
  stone.horizontal(eastPaving, 0.012);
  turf.horizontal(southLawn, 0.01);
  stone.horizontal(eastPatio, 0.022);
  turf.horizontal(eastLawn, 0.014);
  tiles.horizontal(walledPatio, 0.02);

  // The walled patio: white walls, stepped up over two plank gates.
  for (const { from, to, gate } of patioWalls) {
    const l = Math.hypot(to[0] - from[0], to[1] - from[1]), u = [(to[0] - from[0]) / l, (to[1] - from[1]) / l];
    const bar = (b: MeshBuilder, a0: number, a1: number, half: number, y0: number, y1: number) =>
      b.obox(from[0] + (u[0] * (a0 + a1)) / 2, from[1] + (u[1] * (a0 + a1)) / 2, u[0], u[1], a1 - a0, half * 2, y0, y1);
    const top = gate?.wall ?? 1.7;
    if (!gate) { bar(white, -0.1, l + 0.1, 0.1, 0, top); bar(white, -0.13, l + 0.13, 0.13, top, top + 0.06); continue; }
    const g = (gate.at[0] - from[0]) * u[0] + (gate.at[1] - from[1]) * u[1], h = gate.width / 2;
    bar(white, -0.1, g - h, 0.1, 0, top);
    bar(white, g + h, l, 0.1, 0, top);
    bar(white, -0.13, g - h - 0.2, 0.13, top, top + 0.06);
    bar(white, g + h + 0.2, l + 0.03, 0.13, top, top + 0.06);
    bar(white, g - h - 0.2, g + h + 0.2, 0.13, gate.height, top + gate.rise);
    bar(white, g - h - 0.26, g + h + 0.26, 0.17, top + gate.rise, top + gate.rise + 0.06);
    for (let i = 0; i < 6; i++) bar(timber, g - h + (gate.width * i) / 6 + 0.006, g - h + (gate.width * (i + 1)) / 6 - 0.006, 0.025, 0.05, gate.height);
    for (const y of [0.3, gate.height - 0.3]) bar(timber, g - h, g + h, 0.045, y, y + 0.1);
  }

  // Low curved canopy over the mouth of the alley between the two rows.
  {
    const [ax, az] = arch.from, [bx, bz] = arch.to, l = Math.hypot(bx - ax, bz - az), n = 14;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, y = arch.height + arch.rise * (1 - (2 * t - 1) ** 2) * 0.75;
      white.obox(ax + (bx - ax) * t, az + (bz - az) * t, (bx - ax) / l, (bz - az) / l, l / n + 0.02, arch.depth * 0.7, y - 0.12, y + 0.05);
    }
  }

  for (const a of awnings) {
    const b = a.blue ? stripes : cloth, [[ax, az], [bx, bz]] = a.wall, [ox, oz] = a.out, w = Math.hypot(bx - ax, bz - az);
    if (!a.blue) cloth.seed = a.white ? 0.95 : 0.55;
    const p = (s: number, o: number, y: number): V3 => [ax + (bx - ax) * s + ox * o, y, az + (bz - az) * s + oz * o];
    const lip = a.y - a.rise, drop = a.blue ? 0.3 : 0.14;
    const face = (q: V3[], v: number) => {
      b.quadUV(q[0], q[1], q[2], q[3], [0, 0], [w, 0], [w, v], [0, v]);
      b.quadUV(q[3], q[2], q[1], q[0], [0, v], [w, v], [w, 0], [0, 0]);
    };
    face([p(0, 0.04, a.y), p(1, 0.04, a.y), p(1, a.depth, lip), p(0, a.depth, lip)], a.depth);
    face([p(0, a.depth, lip), p(1, a.depth, lip), p(1, a.depth, lip - drop), p(0, a.depth, lip - drop)], drop);
    const v3 = (q: V3) => new Vector3(...q);
    rod(white, v3(p(0, a.depth - 0.03, lip - 0.03)), v3(p(1, a.depth - 0.03, lip - 0.03)), 0.022);
    for (const s of [0.06, 0.94]) rod(white, v3(p(s, 0.03, a.y - 0.35)), v3(p(s, a.depth - 0.03, lip - 0.04)), 0.016);
    rod(white, v3(p(0, 0.06, a.y + 0.02)), v3(p(1, 0.06, a.y + 0.02)), 0.05);
  }

  {
    const at = ([dx, y, dz]: number[]) => new Vector3(stump.at[0] + dx, y, stump.at[1] + dz), s = stump.limbs;
    for (const [i, k] of [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6]]) rod(bark, at(s[i]), at(s[k]), s[i][3], s[k][3], 9);
  }

  const pale = furnisher({ cloth, tiles, white, frame: white, wood: white }), iron = furnisher({ cloth, tiles, white, frame: dark, wood: dark });
  for (const f of furniture) (f.dark ? iron : pale)(f, f.at[0], f.y, f.at[1], f.angle);

  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    if (!b.idx.length) return;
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
  add("stripes", stripes, M.awning);
  add("iron", dark, M.ironBlack);
  add("bark", bark, M.bark);
  return group;
}
