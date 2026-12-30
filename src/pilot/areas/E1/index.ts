import { at } from "../W1/forms";
import { buildX3 } from "../X3";
import { garden } from "./garden";
import { paving } from "./paving";
import { Group, Mesh, type Material } from "three";
import beds from "../../../../data/cervantes_lane_edges.json";
import east from "../../../../data/cervantes_east_structure.json";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { slab } from "../../util/solid";
import type { Mats } from "../../scene/materials";
import { lane, point } from "../W1/plan";
import { addStreetKit } from "../../kit/streets";
import { crest, end, foot, level, lower, risers, split, start } from "./plan";

export function buildE1(m: Mats, terrain: Material) {
  const group = new Group();
  group.name = "E1";
  const batches = new Map<Material, MeshBuilder>();
  function batch(mat: Material) {
    if (!batches.has(mat)) batches.set(mat, new MeshBuilder());
    return batches.get(mat)!;
  }
  function v(s: number, o: number, y: number): V3 {
    const [x, z] = point(s, o);
    return [x, y, z];
  }
  function box(
    mat: Material,
    a: number,
    b: number,
    l: number,
    r: number,
    y: number,
    h: number,
    k = h,
  ) {
    slab(batch(mat), [v(a, l, h), v(a, r, h), v(b, r, k), v(b, l, k)], 0, y);
  }
  // Keep the upper verge within the existing 20 mm foundation skirt.
  // Start descending slightly before the ramp so no substrate crosses a tread.
  const base = batch(terrain);
  const stations = [
    [start, 0],
    [start + 0.5, -0.012],
    [90.8, -0.012],
    [93.1, lower - 0.014],
    [end, lower - 0.014],
  ];
  for (let i = 1; i < stations.length; i++) {
    const [a, h] = stations[i - 1],
      [b, k] = stations[i];
    base.quad(v(a, -6, 0), v(a, -5, h), v(b, -5, k), v(b, -6, 0));
    base.quad(v(a, -5, h), v(a, 2, h), v(b, 2, k), v(b, -5, k));
    base.quad(v(a, 2, h), v(a, 3, 0), v(b, 3, 0), v(b, 2, k));
  }
  box(m.stucco, 97.58, 108.64, 0.856, 2.1, -0.4, 0.002);
  const tile = paving();
  box(tile, start, crest, -0.95, 0.95, -0.4, 0);
  box(tile, crest, foot, split, 0.95, -0.4, 0, lower);
  // IMG_2448–49. White risers below exposed aggregate nosings.
  for (const [i, a] of [crest, risers[1], risers[0]].entries()) {
    const b = [risers[1], risers[0], foot][i];
    const top = level((a + b) / 2, -0.4);
    box(m.stucco, a, b, -0.95, split, -0.4, top - 0.032);
    const edge = i === 2 ? b : b - 0.085;
    box(tile, a, edge, -0.95, split, top - 0.032, top);
    if (edge < b) box(m.junctionStone, edge, b, -0.95, split, top - 0.032, top);
  }
  box(tile, foot, 96.6, -0.95, 0.95, -0.4, lower);
  box(tile, 94.6, 96.6, -2, -0.95, -0.4, lower);
  box(tile, 96.6, end, -0.95, 0.95, -0.4, lower);
  box(m.lawn, 96.6, 110.75, -4.8, -0.95, -0.4, lower);
  const wall = east.gardenWall;
  box(
    m.stucco,
    ...pair(wall.s),
    -4.76,
    -4.54,
    -0.4,
    lower + wall.heightStart,
    lower + wall.heightEnd,
  );
  box(
    m.stucco,
    ...pair(wall.s),
    -4.23,
    -4.07,
    -0.4,
    lower + 0.15,
    lower + 0.38,
  );
  box(m.stucco, start, 78.2, 1.25, 1.45, -0.4, 1.85);
  box(m.stucco, 78.2, 93, 1.25, 1.45, -0.4, 2.1, 2.1 + level(93, 0.6));
  // Keep doors closed and the street-name locations blank.
  for (const s of [83.5, 90]) {
    box(m.timberDark, s - 0.47, s + 0.47, 1.2, 1.26, 0, 1.89);
    for (let i = 0; i < 8; i++)
      box(
        m.timber,
        s - 0.45 + i * 0.114,
        s - 0.344 + i * 0.114,
        1.18,
        1.21,
        0.02,
        1.86,
      );
  }
  for (let i = 0; i < 24; i++) {
    const s = wall.door.s - 0.575 + i * 0.048;
    const arch = (width: number) =>
      Math.sqrt(Math.max(0, width * width - (s + 0.024 - wall.door.s) ** 2));
    box(
      m.painted,
      s,
      s + 0.048,
      -4.55,
      -4.46,
      lower,
      lower + 1.58 + arch(0.58),
    );
    if (Math.abs(s + 0.024 - wall.door.s) < 0.46)
      box(
        m.timberDark,
        s,
        s + 0.047,
        -4.47,
        -4.44,
        lower,
        lower + 1.49 + arch(0.46),
      );
  }
  const plants = garden(m, batch);
  for (const bed of beds.planters) {
    const [a, b] = bed.s;
    if (a < 71 || b > end) continue;
    const [l, r] = [...bed.o].sort((a, b) => a - b);
    const top = (s: number) =>
      Math.max(level(s, l), level(s, r), level(s, 0.5)) + bed.height;
    const stops = [a, crest, ...risers.slice().reverse(), b].filter(
      (s) => s >= a && s <= b,
    );
    for (let i = 1; i < stops.length; i++) {
      const u = stops[i - 1],
        v = stops[i];
      box(m.painted, u, v, l, r, -0.4, top(u), top(v));
      const inset = Math.min(0.055, (r - l) * 0.2);
      box(
        m.soil,
        u + 0.025,
        v - 0.025,
        l + inset,
        r - inset,
        -0.38,
        top(u) + 0.006,
        top(v) + 0.006,
      );
      const raised =
        bed.height > 0.3 || bed.id === "cervantes-alberto-corner-bed";
      if (raised && bed.coping !== "brick")
        box(
          m.foliageCore,
          u + 0.008,
          v - 0.008,
          l + 0.074,
          r - 0.074,
          Math.min(top(u), top(v)),
          top(u) + 0.89,
          top(v) + 0.89,
        );
      const count = Math.ceil((v - u) / 0.5);
      for (let j = 0; j < count; j++) {
        const t = (j + 0.5) / count;
        const s = u + (v - u) * t;
        const root = at(s, (l + r) / 2, top(u) * (1 - t) + top(v) * t);
        plants.shrub(
          root,
          s,
          bed.coping === "brick" ? 0.36 : raised ? 1.16 : 0.44,
          Math.min(0.315, (r - l) * 0.4),
          raised ? 0 : 1.25,
        );
      }
    }
    if (bed.coping === "brick")
      box(m.terracotta, a, b, l - 0.015, l + 0.135, top(a), top(a) + 0.038);
  }
  // A private side flight, excluded from public movement.
  const pillar = east.seatPillar;
  box(
    m.stucco,
    ...pair(pillar.s),
    -1.8,
    -0.95,
    -0.4,
    lower + pillar.seatHeight,
  );
  box(
    m.stucco,
    ...pair(pillar.s),
    -1.8,
    -1.37,
    lower + pillar.seatHeight,
    lower + pillar.pillarHeight,
  );
  box(
    m.stucco,
    118.56,
    119.29,
    -1.8,
    -1.37,
    lower + pillar.pillarHeight,
    lower + pillar.crestHeight,
  );
  box(m.painted, 119.4, 119.426, -1.753, -1.412, lower + 0.54, lower + 1.28);
  box(m.coping, 119.426, 119.431, -1.723, -1.442, lower + 0.57, lower + 1.25);
  box(m.ceramicBlue, 118.82, 119.03, -1.37, -1.346, lower + 1.15, lower + 1.36);
  const stair = east.brickSteps;
  for (let i = 0; i < stair.risers; i++) {
    const r = -0.95 - i * 0.28;
    const h = lower + (stair.totalRise * (i + 1)) / stair.risers;
    box(m.painted, ...pair(stair.s), r - 0.28, r, -0.4, h - 0.036);
    for (let j = 0; j < 6; j++) {
      const s = stair.s[0] + j * 0.126;
      box(m.terracotta, s, s + 0.124, r - 0.28, r + 0.015, h - 0.036, h);
    }
  }
  box(
    m.terracotta,
    ...pair(stair.s),
    -2.18,
    -1.79,
    -0.4,
    lower + stair.totalRise,
  );
  for (const [mat, b] of batches) {
    const mesh = new Mesh(b.build(), mat);
    mesh.receiveShadow = true;
    mesh.castShadow = mat !== terrain;
    mesh.name = "E1-" + mat.name;
    mesh.userData.walkSolid = mat === m.stucco || mat === m.painted || mat === m.timber || mat === m.timberDark ||
      mat === m.bark || mat === m.timberGreen || mat === m.foliageCore;
    group.add(mesh);
  }
  // The garden beds and wall faces use station and right offset, in metres.
  const fittings = new Group();
  fittings.name = group.name;
  fittings.position.set(lane.ox, 0, lane.oz);
  fittings.rotation.y = Math.atan2(-lane.az, lane.ax);
  addStreetKit(fittings, level);
  fittings.name = "E1-garden-fittings";
  group.add(fittings);
  group.add(buildX3(m, terrain));
  return group;
}

function pair(s: number[]): [number, number] {
  return [s[0], s[1]];
}
