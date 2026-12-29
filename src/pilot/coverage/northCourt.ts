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
import type { BaseFamily } from "./baseLoader";
import { resolveCoverage } from "./registry";

/**
 * The part of the north courtyard (registry parcels 6466326 to 6466350) that X3 leaves out.
 * X3 already draws the other 24 parts of the block, so the list is explicit: a change to its
 * bounds must not double a house.
 */
export const northCourtShells = [
  "6466326UF1366N_part2", "6466327UF1366N_part2", "6466328UF1366N_part2",
  "6466329UF1366N_part1", "6466329UF1366N_part2", "6466330UF1366N_part1", "6466330UF1366N_part2",
  "6466331UF1366N_part2", "6466332UF1366N_part2", "6466333UF1366N_part2", "6466350UF1366N_part2",
];
/** Zero-storey registry enclosures. Base draws a floor, never an invented wall. */
export const northCourtPatios = [
  "6466331UF1366N_part1", "6466332UF1366N_part1", "6466333UF1366N_part1",
  "6466334UF1366N_part1", "6466335UF1366N_part1", "6466336UF1366N_part1",
  "6466348UF1366N_part1", "6466349UF1366N_part1", "6466350UF1366N_part1",
];

/** Continues X3's terrain from its north edge (X3_BOUNDS.z0), at the same 0.10 m below the survey. */
const APRON = { x0: -33, x1: 36, z0: -123, z1: -86, drop: 0.1 };
const skeleton = map as unknown as Skeleton;

function pick(ids: readonly string[], storeys: (floors: number) => boolean) {
  return ids.map((id) => {
    const b = skeleton.buildings.find((o) => o.id === id);
    if (!b || !storeys(b.floors)) throw Error("Changed registry part " + id);
    return b;
  });
}

/** Base keeps each building level at the ground height of its middle. */
const datum = (b: SkeletonBuilding) => {
  const c = centroid(b.ring);
  return siteY(c.x, c.z);
};

/** Carry the walls down past the lowest ground at their foot. The floor and roof stay at Base's level. */
function found(mesh: Mesh, b: SkeletonBuilding) {
  const depth = datum(b) - Math.min(...b.ring.map(([x, z]) => siteY(x, z))) + APRON.drop + 0.35;
  const pos = mesh.geometry.getAttribute("position"), uv = mesh.geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    if (Math.abs(pos.getY(i)) > 1e-6) continue; // rotation leaves rounding dust at the foot
    pos.setY(i, -depth);
    uv.setY(i, uv.getY(i) + depth); // side UVs run in metres down the wall
  }
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
}

async function buildHouses(stage: Scene, solids: P2[][], shared: Set<object>) {
  const shells = pick(northCourtShells, (n) => n > 0), patios = pick(northCourtPatios, (n) => n === 0);
  const blocks = [...shells, ...patios];
  const records = new Map(resolveCoverage(blocks.map((b) => ({
    sourceId: "building:" + b.id, source: "public/map/skeleton.json", confidence: "registry" as const,
    evidence: [], access: "unknown" as const, parts: [{ id: "building:" + b.id, collision: b.floors > 0 }],
  }))).map((r) => [r.sourceId, r]));

  const massing = new Group();
  massing.name = "north-court-massing";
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
    if (!b || !record) throw Error("Unexpected courtyard part " + o.name);
    records.delete(o.name);
    found(o, b);
    o.position.y += datum(b);
    Object.assign(o.userData, {
      sourceId: record.sourceId, partId: record.parts[0].id, owner: record.owner,
      source: record.source, confidence: record.confidence,
    });
    massing.add(o);
  }
  if (records.size) throw Error("Missing courtyard part " + records.keys().next().value);
  solids.push(...shells.map((b) => b.ring as P2[]));

  // Base's own openings, balconies and porches. None of these walls is traced from a photo.
  const fronts = new Group();
  fronts.name = "north-court-fronts";
  fronts.userData.confidence = "inferred";
  // The kit reads a zero-storey patio as the house next door and leaves the wall behind it blank.
  // Offer it standing houses only, as Base's flat shutters do, so patio fronts keep their openings.
  await dressHouses(fronts, { ...skeleton, buildings: skeleton.buildings.filter((b) => b.floors > 0) }, shells, datum);

  // Base caches its materials and photo textures. Draw with owned copies and keep the cached images.
  for (const name of ["plaster", "terracotta"] as const) shared.add(photoTexture(name)).add(photoTexture(name, true));
  const copies = new Map<Material, Material>();
  // Afterlight lights the sky in its own shaders. Give the ordinary materials the same diffuse fill as #789.
  const lit = (from: Material) => {
    let mat = copies.get(from);
    if (mat) return mat;
    mat = from.clone();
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

/** Without this the block stands over a void: X3's terrain stops at its north edge. Not walkable. */
function buildGround(terrain: Material) {
  const { x0, x1, z0, z1, drop } = APRON;
  const level = (x: number, z: number) => siteY(x, z) - drop;
  const sheet = groundSheet([x0, z0], [x1, z1], []);
  const top = refine(sheet, siteY, new Matrix4()).translate(0, -drop, 0);
  if (top !== sheet) sheet.dispose();
  top.computeVertexNormals();
  // Bank the three outer edges down out of sight: a vertical cut reads as a dark wall from the car park.
  // The south edge meets X3.
  const edge: number[] = [], bank = 12, foot = -3;
  const line: P2[] = [[x0, z1], [x0, z0], [x1, z0], [x1, z1]];
  const outer: P2[] = [[x0 - bank, z1], [x0 - bank, z0 - bank], [x1 + bank, z0 - bank], [x1 + bank, z1]];
  for (let i = 1; i < line.length; i++) {
    const n = Math.ceil(Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    const on = (ring: P2[], k: number): P2 => [0, 1].map((c) => ring[i - 1][c] + ((ring[i][c] - ring[i - 1][c]) * k) / n) as P2;
    for (let k = 0; k < n; k++) {
      const p = on(line, k), q = on(line, k + 1), r = on(outer, k), s = on(outer, k + 1);
      const py = level(p[0], p[1]), qy = level(q[0], q[1]);
      edge.push(p[0], py, p[1], q[0], qy, q[1], s[0], foot, s[1], p[0], py, p[1], s[0], foot, s[1], r[0], foot, r[1]);
    }
  }
  const skirt = new BufferGeometry();
  skirt.setAttribute("position", new Float32BufferAttribute(edge, 3));
  skirt.setAttribute("uv", new Float32BufferAttribute(new Array((edge.length / 3) * 2).fill(0), 2));
  skirt.computeVertexNormals();
  return [top, skirt].map((geometry, i) => {
    geometry.setAttribute("aSeed", new BufferAttribute(new Float32Array(geometry.getAttribute("position").count), 1));
    const mesh = new Mesh(geometry, terrain);
    mesh.name = i ? "north-court-ground-edge" : "north-court-ground";
    mesh.receiveShadow = true;
    return mesh;
  });
}

/** Two families, because the pilot's terrain material must not go through the standard-material binder. */
export function buildNorthCourtGround(terrain: Material): BaseFamily["build"] {
  return (stage) => void stage.add(...buildGround(terrain));
}
export const buildNorthCourtHouses: BaseFamily["build"] = buildHouses;
