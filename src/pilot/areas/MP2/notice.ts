import { CanvasTexture, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import { middleGateSign } from "../../../middle-pool";
import gate from "../../../../data/middle_pool_south_gate.json";
import { toWorld } from "../../util/geom";
import { gateAxis } from "./plan";

// IMG_2671. The south pier is narrower than the east one. Keep the pair
// of blue symbols and the paper above together on its street-facing side.
export function southNotice() {
  const paper = middleGateSign("notice"), badges = middleGateSign("dog rules");
  const sheet = document.createElement("canvas");
  sheet.width = 128;
  sheet.height = 266;
  const ctx = sheet.getContext("2d")!;
  ctx.drawImage(paper.image, 0, 0);
  ctx.drawImage(badges.image, 0, 186);
  paper.dispose();
  badges.dispose();
  const map = new CanvasTexture(sheet);
  map.colorSpace = SRGBColorSpace;
  const material = new MeshStandardMaterial({map, alphaTest: 0.5, roughness: 0.8});
  const w = gate.pier - 0.018;
  const panel = new Mesh(new PlaneGeometry(w, w * sheet.height / sheet.width), material);
  panel.name = "MP2-south-notice";
  const [x,z] = toWorld(gateAxis, gate.pier / 2 + 0.004, -(gate.opening + gate.pier) / 2);
  panel.position.set(x, 1.42, z);
  panel.rotation.y = Math.atan2(gateAxis.ax, gateAxis.az);
  panel.receiveShadow = true;
  return panel;
}
