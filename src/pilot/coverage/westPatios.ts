import { batchStatic } from "../../static-batch";
import { Box3, Group, LOD, InstancedMesh, Mesh, MeshStandardMaterial, type Scene } from "three";
import data from "../../../data/juan_gris_west_patios.json";
import { addJuanGrisWestPatios, addJuanGrisWestPatioDetails } from "../../juan-gris-west-patios";
import { addJuanGrisDetails } from "../../juan-gris-details";
import { addLaneWalls, laneWalls, laneWallRings } from "../../lane-walls";
import { plasterMaterial } from "../../materials";
import type { P2 } from "../util/geom";
import { resolveCoverage } from "./registry";

// Only the patio returns, partitions and planting kerbs. Leave the alley,
// adjoining Dalí houses and Picasso mouth under their existing ownership.
const wallIds = new Set([
  "dali-nw-corner-wall", "juan-gris-west-patio-east-wall",
  "juan-gris-dali-patio-wall", "juan-gris-west-patio-wall",
  "juan-gris-dali-bed", "juan-gris-west-pergola-bed", "juan-gris-west-bed",
  ...data.patios.slice(1).map((_, i) => "juan-gris-west-patio-div-" + (i+1) + "-" + (i+2)),
]);

function identifyPatios(stage: Scene) {
  const records = resolveCoverage(data.patios.map(p => ({
    sourceId: p.id, source: "data/juan_gris_west_patios.json",
    evidence: data.evidence, confidence: "inferred", access: "unknown",
    parts: [p.id, p.id + "-furniture", ...p.pots.map((_, i) => p.id + "-pot-" + i),
      ...[p.accent, p.climber].filter(kind => kind !== "none").map(kind => p.id + "-" + kind)
    ].map(id => ({ id, collision: false })),
  })));
  for (const record of records) {
    for (const part of record.parts) {
      const object = stage.getObjectByName(part.id);
      if (!object) throw Error("Missing patio part " + part.id);
      object.userData = { ...object.userData, sourceId: record.sourceId, partId: part.id,
        confidence: record.confidence, owner: record.owner, evidence: record.evidence, source: record.source };
    }
  }
}

export function buildWestPatios(stage: Scene, solids: P2[][], shared: Set<object>) {
  // Both Base callbacks already use siteY, including the same slab lift for
  // every prop anchor. Convert the complete hierarchy once in the loader.
  addJuanGrisWestPatios(stage, true);
  addJuanGrisWestPatioDetails(stage);
  identifyPatios(stage);

  const walls = laneWalls.filter(w => wallIds.has(w.id));
  if (walls.length !== wallIds.size) throw Error("Incomplete Juan Gris patio boundary");
  shared.add(plasterMaterial("#fffdf5"));
  shared.add(plasterMaterial("#f7f4ec"));
  addLaneWalls(stage, walls);
  solids.push(...laneWallRings(walls));
  // The west verge grille through the bend. Keep the separate Loira street trees out.
  addJuanGrisDetails(stage, (x, z) => x < -192.68 && z > 0.54 * (-x - 225.5) - 2);

  // Batch before binding shader callbacks. Retain source nodes for the
  // inventory and ray tests. Only small details drop out beyond this row.
  for (const group of stage.children.slice()) {
    if (group.name === data.id) continue;
    batchStatic(group);
    if (!group.name.endsWith("-details")) continue;
    const lod = new LOD();
    new Box3().setFromObject(group).getCenter(lod.position);
    group.position.sub(lod.position);
    lod.addLevel(group, 0);
    lod.addLevel(new Group(), 65);
    stage.add(lod);
  }

  // Elena uses custom sky lighting. Supply diffuse fill only to the imported
  // standard materials, without adding a light to the rest of the world.
  const local = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  stage.traverse(o => {
    if (!(o instanceof Mesh)) return;
    if (o instanceof InstancedMesh && o.geometry.type === "ShapeGeometry") shared.add(o.geometry);
    if (!(o.material instanceof MeshStandardMaterial)) return;
    const mat = o.material;
    if (!local.has(mat)) {
      const lit = shared.has(mat) ? mat.clone() : mat;
      if (lit !== mat) {
        if (lit.map) shared.add(lit.map);
        if (lit.normalMap) shared.add(lit.normalMap);
      }
      lit.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
          "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
      };
      local.set(mat, lit);
    }
    o.material = local.get(mat)!;
  });
}
