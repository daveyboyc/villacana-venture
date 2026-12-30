import { BufferAttribute, BufferGeometry, Float32BufferAttribute, Group, Matrix4, Mesh, MeshStandardMaterial, type Material, type Scene } from "three";
import map from "../../../public/map/skeleton.json";
import { centroid } from "../../geom";
import { photoTexture } from "../../materials";
import { addBuildings } from "../../slice-buildings";
import { batchStatic } from "../../static-batch";
import { groundSheet, refine, siteY } from "../../terrain";
import type { Skeleton, SkeletonBuilding } from "../../types";
import { dressHouses } from "../areas/P2/houses";
import type { P2 } from "../util/geom";
import type { HouseBlock } from "./houseBlocks";
import { resolveCoverage } from "./registry";

/** X3's terrain lies this far below the survey away from its paving. */
const DROP = 0.1;
const skeleton = map as unknown as Skeleton;

function pick(ids: readonly string[], patio = false) {
  return ids.map((id) => {
    const b = skeleton.buildings.find((o) => o.id === id);
    if (!b || (patio ? b.floors !== 0 : !(b.floors > 0))) throw Error("Changed registry part " + id);
    return b;
  });
}

/** Base keeps each building level at the ground height of its middle. */
const datum = (b: SkeletonBuilding) => {
  const c = centroid(b.ring);
  return siteY(c.x, c.z);
};

/** Carry the walls down past the lowest ground at their foot. The roof stays at Base's level. */
function found(mesh: Mesh, b: SkeletonBuilding) {
  const depth = datum(b) - Math.min(...b.ring.map(([x, z]) => siteY(x, z))) + DROP + 0.35;
  const pos = mesh.geometry.getAttribute("position"), uv = mesh.geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(pos.getY(i)) > 1e-6) continue; // rotation leaves rounding dust at the foot
    pos.setY(i, -depth);
    uv.setY(i, uv.getY(i) + depth); // side UVs run in metres down the wall
  }
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
}

export async function buildHouses(block: Pick<HouseBlock, "id" | "shells" | "frontsOnly" | "patios">, stage: Scene, solids: P2[][], shared: Set<object>) {
  const shells = pick(block.shells), dressed = pick(block.frontsOnly ?? []);
  const blocks = [...shells, ...pick(block.patios ?? [], true)];
  const records = new Map(resolveCoverage(blocks.map((b) => ({
    sourceId: "building:" + b.id, source: "public/map/skeleton.json", confidence: "registry" as const,
    evidence: [], access: "unknown" as const, parts: [{ id: "building:" + b.id, collision: b.floors > 0 }],
  }))).map((r) => [r.sourceId, r]));

  const massing = new Group();
  massing.name = block.id + "-massing";
  addBuildings(stage, blocks, skeleton.floorHeight, { silviaDatum: { x: 0, z: 0 } });
  for (const o of stage.children.slice()) {
    if (!(o instanceof Mesh)) {
      // Base's drawn roof outline is a plan aid, not part of the house.
      stage.remove(o);
      const line = o as Mesh;
      line.geometry.dispose();
      (line.material as Material).dispose();
      continue;
    }
    const b = blocks.find((p) => o.name === "building:" + p.id);
    const record = records.get(o.name);
    if (!b || !record) throw Error("Unexpected part " + o.name);
    records.delete(o.name);
    found(o, b);
    o.position.y += datum(b);
    Object.assign(o.userData, {
      sourceId: record.sourceId, partId: record.parts[0].id, owner: record.owner,
      source: record.source, confidence: record.confidence,
    });
    massing.add(o);
  }
  if (records.size) throw Error("Missing part " + records.keys().next().value);
  solids.push(...shells.map((b) => b.ring as P2[]));

  const fronts = new Group();
  fronts.name = block.id + "-fronts";
  fronts.userData.confidence = "inferred";
  // The kit reads a zero-storey patio as the house next door and leaves the wall behind it blank.
  // Offer it standing houses only, so patio fronts keep the openings Base's flat shutters show.
  const standing = { ...skeleton, buildings: skeleton.buildings.filter((b) => b.floors > 0) };
  await dressHouses(fronts, standing, [...shells, ...dressed], datum);

  // Base caches its materials and photo textures. Draw with owned copies and keep the cached images.
  for (const name of ["plaster", "terracotta"] as const) shared.add(photoTexture(name)).add(photoTexture(name, true));
  const copies = new Map<Material, Material>();
  const lit = (from: Material) => {
    let mat = copies.get(from);
    if (mat) return mat;
    mat = from.clone();
    // Afterlight lights the sky in its own shaders. Same diffuse fill as westPatios.ts.
    if (mat instanceof MeshStandardMaterial) mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
        "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
    };
    copies.set(from, mat);
    return mat;
  };
  stage.add(massing, fronts);
  stage.traverse((o) => {
    if (o instanceof Mesh) o.material = Array.isArray(o.material) ? o.material.map(lit) : lit(o.material);
  });
  batchStatic(massing);
}

/**
 * The pilot's ground shader paints the eastern Eva path as an endless ray (surfaces.ts), which would
 * cross any new ground out here. Same material with that one test switched off, so the shared shader stays as it is.
 */
const EVA_RAY = "if(dot(east,axis)>-0.5 &&";
export function pathFree(terrain: Material) {
  const mat = terrain.clone();
  mat.onBeforeCompile = (shader, renderer) => {
    terrain.onBeforeCompile(shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(EVA_RAY, "if(false &&");
  };
  mat.customProgramCacheKey = () => terrain.customProgramCacheKey() + "|no-eva-ray";
  return mat;
}

/** Survey ground under the block, so no house stands over a void. Never walkable. */
export function buildGround({ id, ground: { x0, x1, z0, z1, open } }: HouseBlock, terrain: Material) {
  const level = (x: number, z: number) => siteY(x, z) - DROP;
  const sheet = groundSheet([x0, z0], [x1, z1], []);
  const top = refine(sheet, siteY, new Matrix4()).translate(0, -DROP, 0);
  if (top !== sheet) sheet.dispose();
  top.computeVertexNormals();
  // Bank the outer edges down out of sight: a vertical cut reads as a dark wall from a distance.
  const bank = 12, foot = -3, a = x0 - bank, b = x1 + bank, c = z0 - bank, d = z1 + bank;
  const [line, outer]: P2[][] = open === "x0"
    ? [[[x0, z0], [x1, z0], [x1, z1], [x0, z1]], [[x0, c], [b, c], [b, d], [x0, d]]]
    : [[[x0, z1], [x0, z0], [x1, z0], [x1, z1]], [[a, z1], [a, c], [b, c], [b, z1]]];
  const edge: number[] = [];
  for (let i = 1; i < line.length; i++) {
    const n = Math.ceil(Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    const on = (ring: P2[], k: number): P2 => [0, 1].map((j) => ring[i - 1][j] + ((ring[i][j] - ring[i - 1][j]) * k) / n) as P2;
    for (let k = 0; k < n; k++) {
      const p = on(line, k), q = on(line, k + 1), r = on(outer, k), s = on(outer, k + 1);
      const py = level(...p), qy = level(...q);
      edge.push(p[0], py, p[1], q[0], qy, q[1], s[0], foot, s[1], p[0], py, p[1], s[0], foot, s[1], r[0], foot, r[1]);
    }
  }
  const skirt = new BufferGeometry();
  skirt.setAttribute("position", new Float32BufferAttribute(edge, 3));
  skirt.setAttribute("uv", new Float32BufferAttribute(new Array((edge.length / 3) * 2).fill(0), 2));
  skirt.computeVertexNormals();
  const material = pathFree(terrain);
  return [top, skirt].map((geometry, i) => {
    geometry.setAttribute("aSeed", new BufferAttribute(new Float32Array(geometry.getAttribute("position").count), 1));
    const mesh = new Mesh(geometry, material);
    mesh.name = id + (i ? "-ground-edge" : "-ground");
    mesh.receiveShadow = true;
    return mesh;
  });
}
