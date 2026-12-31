import { DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import raised from "../../../../data/raised_terraces.json";
import { offsetLine } from "../../../smooth-path";
import { Planting } from "../../kit/planting";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import type { P2 } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { wallRun } from "../../util/solid";
import { gateHeight } from "./gateGrade";

const bed = raised.terraces.find((t) => t.id === "middle-pool-nw-hedge-bed")!;
const { thickness, coping } = bed.face;
const planting = bed.planting!;
const ring = bed.outline as P2[];
const front = ring.slice(0, planting.edges.length + 1);

// IMG_2331 shows stone right up to the render. Bridge the gap (up to
// 38 cm) into the existing stone polygon, without widening navigation.
export const westStoneEdge = [...front, ...offsetLine(front, planting.inset).reverse()];

// IMG_2331 looking down and IMG_2332/2713 looking back. A level top
// above a climbing path. Only the three registered front edges are render.
export function northWestBed(group: Group, mats: Mats, white: MeshBuilder, soil: MeshBuilder) {
  const back = ring.slice(front.length).reverse();
  const inner = offsetLine(front, -thickness);
  const lip = offsetLine(front, coping.overhang);
  // Same base point and rise as terraceFloorY, in the local #806 grade.
  const top = gateHeight(bed.base[0], bed.base[1])! + bed.rise;
  wallRun(
    white,
    front.map((left, i) => ({ left, right: inner[i], base: 0, top })),
  );
  wallRun(
    white,
    lip.map((left, i) => ({ left, right: inner[i], base: top, top: top + coping.height })),
  );
  wallRun(
    soil,
    inner.map((left, i) => ({ left, right: back[i], base: 0, top })),
  );

  const line = offsetLine(front, -planting.inset);
  const depth = planting.depth!,
    height = planting.height!;
  const plants = new Planting(2713);
  const batches = [];
  const leaves = pilotMaterial({
    key: "MP1-nw-sprays",
    params: { vertexColors: true, side: DoubleSide },
    translucency: true,
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
      PS s = newPS();
      s.albedo = vec3(.92+.22*vnoise(wp*55.));
      s.rough=.68;
      s.trans=.5;
      return s;
    }`,
  });
  // One closed core per leg with a small overlap at bends. All branches
  // follow the same inset and the lower forks penetrate the soil by 1 cm.
  const hedge = new Group();
  hedge.name = bed.id;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i];
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const start = i === 1 ? 0.12 : -0.06;
    const end = Math.hypot(b[0] - a[0], b[1] - a[1]) - (i === line.length - 1 ? 0.12 : -0.06);
    const core = new Mesh(new RoundedBoxGeometry(end - start, height - 0.14, depth, 2, 0.12), mats.foliageCore);
    const mid = (start + end) / 2;
    core.position.set(a[0] + mid * Math.cos(angle), top + (height + 0.14) / 2, a[1] + mid * Math.sin(angle));
    core.rotation.y = -angle;
    hedge.add(core);
    const count = Math.ceil((end - start) / 0.55),
      step = (end - start) / count;
    for (let j = 0; j < count; j++) {
      const x = (j + 0.5 - count / 2) * step;
      for (const y of [0.44, height - 0.29])
        plants.hedge(new Vector3(x, y, 0), step, false, j === 0, j === count - 1);
    }
    batches.push(
      plants
        .takeGeometry()
        .scale(1, 1, depth / 0.45)
        .rotateY(-angle)
        .translate(core.position.x, top, core.position.z),
    );
  }
  const sprays = mergeGeometries(batches);
  const n = sprays.attributes.position.count;
  sprays.setAttribute("aSeed", new Float32BufferAttribute(new Float32Array(n), 1));
  sprays.setAttribute("uv", new Float32BufferAttribute(new Float32Array(n * 2), 2));
  hedge.add(new Mesh(sprays, leaves));
  for (const part of hedge.children) part.castShadow = part.receiveShadow = true;
  group.add(hedge);
}
