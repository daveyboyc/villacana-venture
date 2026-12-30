import { Mesh, MeshStandardMaterial, PlaneGeometry } from "three";
import { gateway } from "../../../../data/middle_pool.json";
import { middleGatewayFrame, middleGateSign } from "../../../middle-pool";
import { gateScrollwork } from "../../../pool-detail-assets";
import type { BaseFamily } from "../../coverage/baseLoader";
import { skyFill } from "../../coverage/picasso";

// IMG_2340. Dress the existing pier, wall and folded leaf in scene/south.ts.
// The courtyard has its own leaf alignment. Do not add a second gateway.
export const eastGate: BaseFamily["build"] = (stage, solids) => {
  const { at, inward } = middleGatewayFrame();
  const [lo, hi] = gateway.opening;
  const { width, depth } = gateway.pier;
  for (const sign of gateway.signs) {
    const material = new MeshStandardMaterial({ map: middleGateSign(sign.kind), roughness: 0.6 });
    material.onBeforeCompile = skyFill;
    const panel = new Mesh(new PlaneGeometry(sign.width, sign.height), material);
    const face = sign.along > lo - width ? depth : gateway.thickness;
    const [x,z] = at(sign.along, -face / 2 - 0.012);
    const y = sign.y + sign.height / 2;
    panel.position.set(x, y, z);
    panel.lookAt(x - inward[0], y, z - inward[1]);
    panel.name = "middle-gate-" + sign.kind.replace(" ", "-");
    panel.receiveShadow = true;
    stage.add(panel);
  }
  const iron = new MeshStandardMaterial({ color: 0x1f2a22, roughness: 0.55, metalness: 0.4 });
  iron.onBeforeCompile = skyFill;
  const start = 0.11, end = 1.51;
  const scrolls = gateScrollwork(end - start, iron);
  const [x,z] = at(hi - 0.021, start);
  scrolls.position.set(x, 0, z);
  scrolls.rotation.y = -Math.atan2(inward[1], inward[0]);
  scrolls.name = "middle-gate-scrolls";
  stage.add(scrolls);
  solids.push([at(hi - 0.08, start), at(hi, start), at(hi, end), at(hi - 0.08, end)]);
};
