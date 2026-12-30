import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { draw, hash } from "../../../elena-walkway-canvas";
import notice from "../../../../data/south_pool_arcade_notice.json";

// IMG_2645 resolves three sections and a footer, but no reliable wording.
// The left margin supplies a blank finish for the back, supports and edges.
function noticeFace() {
  const image = draw(256, 576, g => {
    g.fillStyle = "#efeee2";
    g.fillRect(0, 0, 256, 576);
    for (const [y, count] of [[14, 17], [250, 11], [413, 6], [510, 3]]) {
      g.fillStyle = y === 510 ? "#865348" : "#565451";
      g.fillRect(70, y, 116, 8);
      g.fillStyle = "#706f6a";
      for (let row = 0; row < count; row++) {
        const length = 225 - hash(y, row) * (row === count - 1 ? 120 : 38);
        for (let x = 16; x < length; x += 16 + Math.floor(hash(x, row) * 22)) {
          g.fillRect(x, y + 17 + 12 * row, 12 + Math.floor(hash(x, row) * 22), 4);
        }
      }
    }
  });
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return new T.MeshStandardMaterial({ map, roughness: 0.86 });
}

// The rails are fixed to the curved side of the existing low wall, inside
// its solid margin. Take the vertical datum from the cap behind the panel.
export function arcadeNotice(wall: T.Mesh) {
  const { at: [x,z], yaw, width, height } = notice;
  const angle = T.MathUtils.degToRad(yaw);
  const ray = new T.Raycaster(new T.Vector3(x - Math.sin(angle) * 0.26, 4,
    z - Math.cos(angle) * 0.26), new T.Vector3(0,-1,0));
  const cap = ray.intersectObject(wall, false)[0].point.y;
  const face = new T.BoxGeometry(width, height, 0.024);
  const uv = face.attributes.uv;
  // BoxGeometry stores four vertices per side, +Z at vertices 16–19.
  for (let i = 0; i < uv.count; i++) if (i < 16 || i >= 20) uv.setXY(i, 0, 0);
  const parts = [face.translate(0, height/2 - 0.18, 0)];
  for (const side of [-1, 1]) {
    const rail = side * (width/2 - 0.023);
    const upright = new T.BoxGeometry(0.018, height + 0.12, 0.024)
      .translate(rail, height/2 - 0.24, -0.024);
    const fixing = new T.BoxGeometry(0.018, 0.16, 0.024)
      .translate(rail, -0.2, -0.048);
    for (const part of [upright, fixing]) {
      part.attributes.uv.array.fill(0);
      parts.push(part);
    }
  }
  const mesh = new T.Mesh(mergeGeometries(parts)!, noticeFace());
  mesh.name = notice.id;
  mesh.rotation.y = angle;
  mesh.position.set(x, cap, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
