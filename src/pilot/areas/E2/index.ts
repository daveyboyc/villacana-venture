import { addStreetKit } from "../../kit/streets";
import { baseLayer } from "../../coverage/baseLoader";
import { evaTrees } from "../../coverage/poolFamilies";
import { addEvaPosts } from "../../scene/streetLanterns";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import map from "../../../../public/map/skeleton.json";
import { surfaceTexture } from "../../../materials";
import type { Skeleton } from "../../../types";
import { dressHouses } from "../P2/houses";
import { bindCoastMaterials } from "../P2/materials";
import { buildMotes } from "../../scene/motes";
import type { World } from "../../scene/world";
import { axis, local } from "./views";
import { Planting } from "./planting";
import { benchEdges, benchFronts, gardenGate, lanePorch } from "./bench";
import { addFronts, authored, gateBlock } from "./fronts";
import { gateway } from "../../../../data/middle_pool.json";
import { middleGateSign } from "../../../middle-pool";
import { clay } from "./materials";
import { teodoroEdges } from "./teodoroEdges";
import { gardenFinish } from "./gardenFinish";

// Smoothed terrain samples. Keep the entire T level, then ease into the J2 datum.
const ease = T.MathUtils.smoothstep;
function grade(s: number, d: number) {
  return (
    -0.14 +
    0.2 * (1 - ease(s, -9, -1)) +
    0.23 * ease(s, 38, 53) +
    (-0.08 * ease(d, 1, 6) +
      0.1 * ease(d, 32, 55) -
      0.09 * ease(d, 56, 69) +
      0.174 * ease(d, 70, 79.2)) *
      (1 - ease(Math.abs(s), 1, 8))
  );
}
function walkable(x: number, z: number) {
  const [s, d] = local(x, z);
  return (
    (s > -16.1 && s < 52 && Math.abs(d) < (s < 0 ? 0.56 : 0.36)) ||
    (d > 0 && d < 79 && Math.abs(s) < 0.34)
  );
}
export async function buildEva(
  scene: T.Scene,
): Promise<Omit<World, "arch" | "mats">> {
  const group = new T.Group();
  group.name = "E2";
  group.position.set(axis.ox, 0, axis.oz);
  group.rotation.y = -Math.atan2(axis.az, axis.ax);
  function mesh(
    name: string,
    geo: T.BufferGeometry,
    mat: T.Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const m = new T.Mesh(geo, mat);
    m.name = name;
    m.userData.walkSolid = geo instanceof T.ExtrudeGeometry || geo instanceof RoundedBoxGeometry;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = name !== "course";
    group.add(m);
    return m;
  }
  const paint = (color: number) => new T.MeshStandardMaterial({ color });
  const stone = paint(0xb6ab98),
    white = paint(0xf9f6ef),
    square = clay(false),
    oct = clay(true);
  function sheet(
    a: number,
    b: number,
    c: number,
    e: number,
    mat: T.Material,
    pitch: number,
    offset = 0,
    step = 0.25,
  ) {
    const n = Math.ceil((b - a) / step),
      m = Math.ceil((e - c) / step);
    const geo = new T.PlaneGeometry(b - a, e - c, n, m)
      .rotateX(-Math.PI / 2)
      .translate((a + b) / 2, 0, (c + e) / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const s = a + ((b - a) * (i % (n + 1))) / n,
        d = c + ((e - c) * Math.floor(i / (n + 1))) / m;
      p.setX(i, s);
      p.setZ(i, d);
      p.setY(i, grade(s, d) + offset);
      geo.attributes.uv.setXY(
        i,
        (s + (pitch === 0.4 ? 0.2 : 0)) / pitch / 8,
        (d - (pitch === 0.4 ? 1 : 0)) / pitch / 8 +
          (mat === oct || a === 2.15 ? 1 / 16 : 0),
      );
    }
    geo.computeVertexNormals();
    return mesh(offset ? "ground" : "course", geo, mat);
  }
  const turf = sheet(
    -56,
    112, // Continue the existing turf under the distant hotel elevation.
    -46,
    116,
    new T.MeshStandardMaterial({
      map: surfaceTexture("turf"),
      color: 0x91a75d,
    }),
    0.65,
    -0.025,
    1,
  );
  // On survey ground the original E2 lawn disappears. Follow its UVs
  // and grade underneath. The north edge sits under walls and paving.
  // At d=55 the flanks end behind the south row. The open centre garden
  // continues past the Jorge transfer to the end of the E2 backdrop.
  const gardens = [
    { west: -40, east: 52, north: 34, south: 55 },
    { west: -14, east: 14, north: 55, south: 116 },
  ];
  for (const { west, east, north, south } of gardens) {
    const verge = sheet(west, east, north, south, turf.material, 0.65, -0.045, 1);
    verge.name = "patricia-turf";
    verge.castShadow = false;
  }
  // Each strip ends on the same section as its neighbour, with one UV origin.
  sheet(-17, 2.15, -0.86, 0.86, square, 0.43);
  for (const d of [-1, 0.86]) sheet(-17, 2.15, d, d + 0.14, stone, 0.43);
  sheet(-12.29, -11.43, -4.45, -1, square, 0.43);
  sheet(2.15, 16.77, -0.645, 0.645, square, 0.43);
  sheet(16.77, 52.25, -0.6, 0.6, oct, 0.24);
  sheet(-0.6, 0.6, 1, 46.2, square, 0.4);
  sheet(-0.6, 0.6, 46.2, 79.2, oct, 0.24);
  // Continuous hard margins at the bench, extending just under the angled
  // window wall. No step between the octagons and the drain apron.
  sheet(12.35,16.77,-.92,-.645,stone,.43);
  sheet(16.77,21.61,-.92,-.6,oct,.24);
  sheet(18.45,30.6,.6,.69,stone,.4);
  sheet(21.61,22.4,-1.07,-.6,oct,.24);
  sheet(22.4,30.5,-.69,-.6,stone,.4);
  sheet(gardenGate.start, gardenGate.end, 0.645, gardenGate.d - 0.34, square, 0.43);
  // Keep turf beneath the private east returns when the viewer steps onto
  // survey ground. Match the backing grid and UVs, tucked 2 cm below it.
  // The bench garden is continuous to Teodoro. End under the crossing
  // tiles (s=0), never across open lawn. North of Eva, end under part1.
  const yards = [
    { west: 0, east: 48, north: 0, south: 12 },
    { west: 20, east: 48, north: -5, south: 0 },
  ];
  for (const { west, east, north, south } of yards) {
    const grass = sheet(west, east, north, south, turf.material, 0.65, -0.045, 1);
    grass.name = north === 0 ? "eva-east-turf" : "eva-office-turf";
    grass.castShadow = false;
  }
  // Retain registry footprints and holes. Avoid generic garden/gate generation.
  for (const b of map.buildings) {
    const ring = (r: number[][]) =>
      r.map(([x, z]) => {
        const [s, d] = local(x, z);
        return new T.Vector2(s, -d);
      });
    const pts = ring(b.ring);
    if (
      !b.floors ||
      (b.id !== gateBlock && !pts.some((p) => p.x > -35 && p.x < 80 && p.y < 25 && p.y > -100))
    )
      continue;
    const shape = new T.Shape(pts);
    for (const h of b.holes ?? []) shape.holes.push(new T.Path(ring(h)));
    mesh(
      b.id,
      new T.ExtrudeGeometry(shape, {
        depth: 3 * b.floors + 1,
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2),
      white,
      0,
      -1,
    );
  }
  function box(
    name: string,
    s: number,
    d: number,
    w: number,
    h: number,
    l: number,
    base: number,
    mat = white,
    r = 0.025,
  ) {
    return mesh(
      name,
      new RoundedBoxGeometry(w, h, l, 2, r),
      mat,
      s,
      grade(s, d) + base + h / 2,
      d,
    );
  }
  // Gate surround at the existing transition to the pool.
  for (const side of [-1, 1]) {
    box("pier", -16.35, side * 0.95, 0.37, 2.45, 0.4, -0.15);
    box(
      "wing",
      -16.35,
      side < 0 ? -2.925 : 1.53,
      0.25,
      side < 0 ? 1.6 : 2.2,
      side < 0 ? 3.55 : 0.76,
      -0.15,
    );
  }
  box("lintel", -16.35, 0, 0.49, 0.19, 2.5, 2.2);

  // Details
  // IMG_2340: folded leaf in fronts.ts, with notices on the piers.
  const iron = paint(0x262729),
    brick = paint(0x985240),
    soil = paint(0x664930);
  for (const sign of gateway.signs) {
    const panel = mesh(
      "eva-notice",
      new T.PlaneGeometry(sign.width, sign.height),
      new T.MeshStandardMaterial({ map: middleGateSign(sign.kind) }),
      sign.kind === "notice" ? -16.16 : -16.22,
      sign.y + sign.height / 2,
      sign.along,
    );
    panel.rotation.y = Math.PI / 2;
  }
  addEvaPosts(group, local, grade);
  // A continuous clipped core and overlapping crowns, with no detached cards.
  const foliage = new T.SphereGeometry(1, 10, 8);
  const greens = [0x506930, 0x496023, 0x637a38, 0x3f602e].map(paint);
  function crown(
    s: number,
    d: number,
    h: number,
    w: number,
    y: number,
    i: number,
  ) {
    const m = mesh("crown", foliage, greens[i % 4], s, y, d);
    m.scale.set(w, h, w);
    return m;
  }
  const leaves = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide });
  const shade = paint(0x314324);
  function bed(a: number, b: number, d: number, tall: boolean, across = false, flush = false) {
    const plants = new Planting(Math.round(100*a + 1000*d));
    const count = Math.ceil((b - a) / 0.7),
      step = (b - a) / count;
    const h = tall ? 0.45 : 0.12;
    for (let i = 0; i < count; i++) {
      const u = a + step * (i + 0.5),
        s = across ? d : u,
        z = across ? u : d;
      const part = (
        name: string,
        w: number,
        l: number,
        height: number,
        base: number,
        mat = white,
        r = 0.025,
      ) =>
        box(name, s, z, across ? l : w, height, across ? w : l, base, mat, r);
      // The level returns can meet flush. Keep the old overlap on sloping beds.
      part("planter", step + (flush ? 0 : 0.01), 0.66, h + 0.16, -0.16).userData.bedAxis = across ? "z" : "x";
      // IMG_2727/2732. The white return rounds away at the top. Keep the
      // soil and hedge 35 mm inside each open end. Internal joints retain
      // their original overlap and all three parts share the same grade.
      const start = i === 0 ? 1 : 0;
      const end = i === count - 1 ? 1 : 0;
      const along = across ? "z" : "x";
      const inset = 0.03;
      const trim = inset + (flush ? 0 : 0.04); // The hedge overlaps its neighbour by 8 cm.
      const dirt = part("soil", step - inset * (start + end), 0.51, 0.035, h - 0.026, soil);
      const length = step + (flush ? 0 : 0.08) - trim * (start + end);
      const core = mesh(
        "hedge",
        new RoundedBoxGeometry(across ? .45 : length, flush ? .70 : .58, across ? length : .45, 1, .065),
        shade, s, grade(s,z)+h+(flush ? .35 : .41), z,
      );
      dirt.position[along] += inset * (start - end) / 2;
      core.position[along] += trim * (start - end) / 2;
      plants.hedge(core.position, length, across, !!start, !!end);
      // Long rows extend as far as 15 m. Let the camera cull each
      // 2.8 m stretch independently when looking down at a planter.
      if ((i + 1) % 4 === 0 || end) mesh("hedge-leaves", plants.takeGeometry(), leaves);
    }
  }
  bed(-15.96, -1.05, 1.34, false);
  bed(-1.92, -0.68, -1.43, false);
  bed(2.4, 12.35, -1.02, true);
  bed(2.4, 14.8, 1.02, true);
  bed(1.35, 3.58, 14.46, true, true, true);
  bed(14.13, gardenGate.start, gardenGate.d, true, false, true);
  bed(gardenGate.end, 18.64, gardenGate.d, true, false, true);
  bed(18.45, 30.6, 1, true);
  bed(33.25, 41.8, 1, true);
  bed(22.4, 30.5, -1, true);
  bed(33.3, 39.5, -1, true);
  bed(47, 62, 1.05, true, true);
  bed(62, 71, -1.08, true, true);
  function tree(s: number, d: number) {
    const y = grade(s, d);
    mesh(
      "trunk",
      new T.CylinderGeometry(0.075, 0.14, 2.7, 12),
      soil,
      s,
      y + 1.22,
      d,
    );
    crown(s, d, 1.13, 1.33, y + 2.83, 1);
    for (let i = 0; i < 14; i++)
      crown(
        s + 0.88 * Math.sin(i * 2.4),
        d + 0.88 * Math.cos(i * 2.4),
        0.68,
        0.62,
        y + 2.85 + 0.25 * Math.sin(i),
        i,
      );
  }
  tree(-2.5, -3.15);
  tree(2.9, 65);
  tree(-2.35, 58);
  // The bench faces northwest. Both slabs share a flat footing.
  for (const center of [17.57, 31.9]) {
    box("seat", center, 1.02, 1.49, 0.47, 0.73, -0.07);
    box("back", center, 1.24, 1.49, 0.7, 0.27, 0.35, white, 0.08);
    box("crest", center, 1.24, 0.85, 0.26, 0.27, 0.91, white, 0.12);
    if (center === 17.57) continue; // Panel in bench.ts follows IMG_2787.
    box("glaze", center, 1.1, 0.25, 0.25, 0.025, 0.675, paint(0x356d94));
    box(
      "inlay",
      center,
      1.08,
      0.145,
      0.145,
      0.022,
      0.728,
      paint(0xe9ad47),
    ).rotation.z = Math.PI / 4;
  }
  box("separator", 16.77, 0, 0.085, 0.022, 1.2, -0.019, stone);
  box("grate", 17.37, 0.33, 0.38, 0.025, 0.38, -0.021, brick);
  for (let i = 0; i < 8; i++)
    box("slot", 17.37, 0.18 + i * 0.042, 0.31, 0.01, 0.018, 0, iron);
  // IMG_2493–95: dress only the observed stretch of the west wall.
  // The plaque and the covered passage beyond it are not located well
  // enough to cut an opening in the registry.
  sheet(-1.17, -0.6, 27, 39, stone, 0.4);
  sheet(0.6, 0.94, 31.78, 38.52, stone, 0.4);
  group.add(teodoroEdges(grade));
  sheet(30.5, 31.935, -0.72, -0.6, stone, 0.4);
  sheet(16.77, 18.45, 0.6, 1.12, stone, 0.4);
  for (const i of [0, 1]) {
    box(
      "riser",
      -0.872 - i * 0.194,
      37.32,
      0.49 - i * 0.194,
      0.19 + i * 0.13,
      1,
      -0.07,
    );
    box(
      "nosing",
      -0.872 - i * 0.194,
      37.32,
      0.49 - i * 0.194,
      0.036,
      1,
      0.11 + i * 0.13,
      brick,
    );
  }
  for (const d of [36.42, 33.84]) {
    box("tub", -0.89, d, 0.49, 0.39, 0.67, -0.07);
    box("soil", -0.89, d, 0.38, 0.05, 0.55, 0.28, soil);
    const plants = new Planting(Math.round(d*100));
    const soilTop = grade(-.89,d)+.33;
    for (let i = 0; i < 5; i++) {
      const cover = crown(-.89,d+.09*(i-2),.15+.045*Math.sin(i),.14,soilTop+.05,i);
      plants.cover(cover.position,cover.scale);
    }
    plants.vine(d,soilTop-.02);
    mesh("vine-leaves", plants.takeGeometry(), leaves);
  }
  const shutter = paint(0x653320);
  box("shutter", -1.09, 31.8, 0.11, 1.32, 0.85, 0.83, shutter);
  box("sill", -0.93, 31.8, 0.45, 0.084, 1.06, 0.79);
  box("cap", -0.93, 31.8, 0.45, 0.1, 1.06, 2.14);
  for (let i = 0; i < 9; i++)
    box("grille", -0.747, 31.38 + i * 0.105, 0.018, 1.35, 0.018, 0.83, iron);
  for (const y of [0.91, 1.48, 2.08])
    box("rail", -0.747, 31.8, 0.02, 0.025, 0.93, y, iron);
  box("bracket", -0.93, 31.11, 0.48, 0.054, 0.052, 2.08, iron);
  box("lantern", -0.763, 31.11, 0.168, 0.295, 0.169, 2.08, paint(0xfcebc9));
  box("shade", -0.763, 31.11, 0.255, 0.062, 0.255, 2.35, iron);
  box("cover", 0.235, 35.64, 0.53, 0.02, 0.349, -0.017, brick);
  box("channel", -0.31, 36.64, 0.4, 0.02, 0.127, -0.017, brick);
  for (let i = 0; i < 11; i++)
    box("slot", -0.49 + 0.036 * i, 36.64, 0.016, 0.009, 0.105, -0.003, iron);
  // IMG_2728/9, brick nosings and a small private garden, no public route.
  for (let i = 0; i < 3; i++) {
    box(
      "tread",
      31.255,
      -0.865 - i * 0.32,
      1.36,
      0.21 + i * 0.135,
      0.32,
      -0.08,
      stone,
    );
    box(
      "brick",
      31.255,
      -0.75 - i * 0.32,
      1.36,
      0.055,
      0.091,
      0.091 + i * 0.135,
      brick,
    );
  }
  // Private ramp abuts the nosings, terminating at the raised lawn.
  const ramp = new T.BoxGeometry(1.29, 0.48, 1.065);
  const p = ramp.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const run = 0.5325 - p.getZ(i);
    if (p.getY(i) > 0) p.setY(i, (run / 1.065) * 0.4);
    ramp.attributes.uv.setXY(i, (p.getX(i) + 0.645) / 3.44, run / 3.44);
  }
  ramp.computeVertexNormals();
  mesh("private ramp", ramp, square, 32.58, grade(32.58, -1), -1.1325);
  box("private lawn", 31.9, -2.88, 2.65, 0.47, 2.43, -0.07, greens[2]);
  const plan = map as unknown as Skeleton;
  addFronts(group, plan, grade);
  benchFronts(group, plan, grade);
  const fronts = new Set([...authored, ...benchEdges]);
  const kitEdges = addStreetKit(group, grade, { map: plan, local, protectedEdges: fronts });
  kitEdges.forEach(edge => fronts.add(edge));
  await dressHouses(
    group,
    plan,
    plan.buildings.filter((b) => b.id !== gateBlock && group.getObjectByName(b.id)),
    () => 0, // each block starts 1 m below its floor
    fronts,
    new Set([...fronts, lanePorch]),
  );
  group.add(...gardenFinish(plan, grade, square));
  bindCoastMaterials(group);
  group.add(new T.HemisphereLight(0xfffaff, 0xe4caa8, 1.8));
  scene.add(group);
  const base = baseLayer(group, [evaTrees(group), {
    id: "seaward-lane-trees", standardMaterials: true,
    async build(stage, _solids, shared) {
      const { laneTrees } = await import("../../coverage/coastTrees");
      await laneTrees(stage, shared, group, "ground", plan.pools);
    },
  }]);
  const world: Omit<World, "arch" | "mats"> = {
    base,
    group,
    groundY: (x, z) => grade(...local(x, z)),
    // Only cap the coarse aerial mesh, including its one-cell interpolation
    // margin. The survey, walking heights, permissions and transfers stay as-is.
    floorAbove: (x, z) => {
      const [s, d] = local(x, z);
      for (const { west, east, north, south } of gardens) {
        if (s >= west - 1 && s <= east + 1 && d >= north - 1 && d <= south + 1)
          return grade(s, d);
      }
    },
    walkable,
    reserved: (x, z) => {
      const [s, d] = local(x, z);
      return (s > -17 && s < 53 && Math.abs(d) < 1.5) ||
        (d > 0 && d < 80 && Math.abs(s) < 1.5);
    },
    surfaceAt: () => "tile",
    coverAt: () => 0,
    airs: [],
    lights: [],
    emitters: [],
    motes: buildMotes([]),
  };
  // Cap the coarse aerial backing only. Leave collision, walking height and
  // access untouched, and preserve any other local floor outside the garden.
  const otherFloor = world.floorAbove;
  world.floorAbove = (x, z) => {
    const [s, d] = local(x, z);
    for (const yard of yards) {
      if (s >= yard.west - 1 && s <= yard.east + 1 && d >= yard.north - 1 && d <= yard.south + 1)
        return grade(s, d);
    }
    return otherFloor?.(x, z);
  };
  return world;
}
