import { buildInheritedJuanGris, inheritJuanGris } from "../../coverage/juanGris";
import { Group, Mesh, type Material } from "three";
import { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import { buildX3Architecture } from "./architecture";
import { buildX3Ground } from "./ground";
import { makeX3Mats } from "./materials";
import { buildX3PlantingAndProps } from "./planting";

/**
 * Build X3 (Cervantes east s123+, Calle de Picasso, Main Car Park,
 * Calle Pintor Picasso service frontage, forecourt & beach lane to Paseo)
 * inside the shared B0/E1 world so visitors walk continuously without reloads.
 */
export function buildX3(m: Mats, terrain: Material): Group {
  const group = new Group();
  group.name = "X3";
  const mats = makeX3Mats(m);
  const batches = new Map<Material, MeshBuilder>();
  function batch(mat: Material): MeshBuilder {
    let b = batches.get(mat);
    if (!b) {
      b = new MeshBuilder();
      batches.set(mat, b);
    }
    return b;
  }

  buildX3Ground(mats, batch, terrain);
  buildX3Architecture(mats, batch);
  buildX3PlantingAndProps(mats, batch);

  for (const [mat, b] of batches) {
    if (b.vertexCount === 0) continue;
    const mesh = new Mesh(b.build(), mat);
    mesh.receiveShadow = true;
    mesh.castShadow =
      mat !== terrain &&
      mat !== mats.asphalt &&
      mat !== mats.asphaltStripe &&
      mat !== mats.disabledBlue &&
      mat !== mats.laneConcrete &&
      mat !== mats.gravel &&
      mat !== mats.sea &&
      mat !== mats.castIronGrate &&
      mat.name !== "x3-plaster-clean";
    mesh.name = "X3-" + (mat.name || "mesh");
    group.add(mesh);
  }
  if (inheritJuanGris) group.add(buildInheritedJuanGris(m, terrain));
  return group;
}
