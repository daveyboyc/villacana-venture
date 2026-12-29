import { Group, Mesh, MeshStandardMaterial, type Scene } from "three";
import layout from "../../../data/dali_cervantes.json";
import street from "../../../data/dali_street.json";
import { addBoundaryFences, barrierRings } from "../../boundaries";
import { addDaliHedge, addDaliPlinth, daliDressedFence } from "../../dali-street";
import { batchStatic } from "../../static-batch";
import { siteY } from "../../terrain";
import type { Boundary } from "../../types";
import { daliWalk, grade, local } from "../areas/D2/plan";
import type { P2 } from "../util/geom";

// The Base asphalt sits 0.272 m above its terrain. Match D2 at the kerb,
// falling back to the lawn beyond the ends of the authored asphalt.
function ground(x: number, z: number) {
  const [s] = local(x, z);
  const blend = Math.max(0, Math.min(1, (s + 70) / 3, (105 - s) / 3));
  return -0.12 + (grade(s) - 0.272 + 0.12) * blend;
}

export function buildDaliFence(stage: Scene, solids: P2[][], shared: Set<object>) {
  const fence = layout.barriers.find(b => b.id === street.fence.barrierId) as Boundary;
  if (!fence?.solid) throw Error("Missing solid Dalí boundary");
  const points = daliDressedFence();
  const line = new Group();
  line.name = fence.id;
  line.userData = { sourceId: fence.id, source: "data/dali_cervantes.json",
    evidence: street.fence.evidence, confidence: "estimated", access: "restricted" };
  stage.add(line);
  addBoundaryFences(stage, [fence], ground);
  for (const mesh of [...stage.children]) {
    if (!(mesh instanceof Mesh)) continue;
    mesh.name = fence.id + (mesh.geometry.type === "PlaneGeometry" ? "-wire" : "-post");
    line.add(mesh);
  }
  const base = new Group();
  line.add(base);
  addDaliPlinth(base, points);
  for (const mesh of base.children as Mesh[]) {
    const pos = mesh.geometry.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const lift = pos.getY(i) - siteY(x, z);
      // Close the exposed edge where D2 ends over its lower backing.
      pos.setY(i, lift < 0.25 ? -0.3 : ground(x, z) + lift);
    }
    mesh.geometry.computeVertexNormals();
  }
  addDaliHedge(line, points, (x, z) => !daliWalk(x, z));
  const hedge = line.getObjectByName(street.hedge.id)!;
  for (const piece of hedge.children) {
    const { x, z } = piece.position;
    piece.position.y += ground(x, z) - siteY(x, z);
  }
  line.traverse(o => {
    if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
    if (o.material.map) shared.add(o.material.map);
    o.material.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
        "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
    };
  });
  const thickness = street.fence.plinthThickness;
  solids.push(...barrierRings([{ ...fence, thickness }]));
  // Segment rectangles alone exclude their end lines and leave wedges at turns.
  const r = thickness / 2;
  for (const [x, z] of points) {
    solids.push([[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]);
  }
  batchStatic(line);
}
