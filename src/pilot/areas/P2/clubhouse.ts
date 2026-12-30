import { Mesh, MeshStandardMaterial } from "three";
import map from "../../../../public/map/skeleton.json";
import { batchStatic } from "../../../static-batch";
import { centroid } from "../../../geom";
import { addClubhouseFront, addMainPoolTerraces, addRoofFins } from "../../../main-pool";
import { plasterMaterial } from "../../../materials";
import { poolTerraceRing, POOL_TERRACE_ID } from "../../../pool-levels";
import type { Skeleton } from "../../../types";
import type { BaseFamily } from "../../coverage/baseLoader";
import { skyFill } from "../../coverage/picasso";

// IMG_2764/65. Use the notched terrace that P2 and X3 actually extrude.
// The two levels of glazing stay on the solid faces. Keep the restaurant
// gaps and leave out the untraced cafe furniture and glass pool fence.
export const poolFront: BaseFamily["build"] = (stage, _solids, shared) => {
  const { buildings, pools } = map as unknown as Skeleton;
  const centre = centroid(pools.find(p => p.id === "main")!.ring);
  stage.userData.layoutOnly = true;
  const walls = buildings.map(b => b.id === POOL_TERRACE_ID ? { ...b, ring: poolTerraceRing } : b);
  addMainPoolTerraces(stage, walls, centre);
  addClubhouseFront(stage, buildings, centre, true);
  addRoofFins(stage);
  // Base caches plaster and photo maps. Bind only private material copies.
  const plaster = plasterMaterial("#fffdf5");
  const copy = plaster.clone();
  if (plaster.map) shared.add(plaster.map);
  if (plaster.normalMap) shared.add(plaster.normalMap);
  stage.traverse(o => {
    if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
    // Terminate each sill at the glazing inset (40 mm at either end).
    // Full wall lengths cross one another on the curved frontage.
    if (o.name === "clubhouse-sill") {
      const { width } = o.geometry.parameters;
      o.scale.x = (width - 0.08) / width;
    }
    if (o.material === plaster) o.material = copy;
    o.material.onBeforeCompile = skyFill;
  });
  // The whole front is fixed. Batch after fitting all faces, preserving
  // the named originals for clearance probes and the lettered maps.
  batchStatic(stage, 128);
};
