import { BufferAttribute, type Material, type Scene } from "three";
import { drapedSurface } from "../../mesh-kit";
import { siteY } from "../../terrain";
import { B0_OFFSET } from "../areas/X3/plan";
import type { P2 } from "../util/geom";
import { buildHouses, pathFree } from "./houseBlock";

// These single-storey houses carry the four generated openings. Neither is in
// the pilot registry or X3's extrusion box. #789 already owns the patio side.
export function buildNorthHouses(stage: Scene, solids: P2[][], shared: Set<object>) {
  return buildHouses({
    id: "north-lanes",
    shells: ["6165502UF1366N_part1", "6265501UF1366N_part1"],
  }, stage, solids, shared);
}

// Follow X3's notched north edge and meet the flat B0 horizon west of it.
// Only the shoulder behind Juan Gris rises above the old plane. No new access.
export function buildNorthGround(stage: Scene, terrain: Material) {
  const ring: P2[] = [
    [-250, -35], [-250, -76], [-156, -76], [-156, -155], [-49, -155],
    [-49, -86], [-115, -86], [-115, -95], [-145, -95], [-145, -35],
    [-185, -35], [-191, -16], [-201, -11.5], [-220, -22], [-245, -14],
  ];
  const surface = drapedSurface(ring, (x, z) => {
    const y = siteY(x, z) - 0.1;
    if (z <= -35) return y;
    const edge = x < -220 ? -22 - (x + 220) * 8 / 25
      : x < -201 ? -22 + (x + 220) * 10.5 / 19 : -11.5 - (x + 201) * 0.45;
    const t = Math.min(1, Math.max(0, (edge - z) / 2));
    return t * y - (1 - t) * B0_OFFSET;
  }, pathFree(terrain), "north-lanes-ground");
  const geo = surface.geometry;
  geo.computeVertexNormals();
  geo.setAttribute("aSeed", new BufferAttribute(new Float32Array(geo.getAttribute("position").count), 1));
  stage.add(surface);
}
