import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// IMG_2235, 2237, 2240 and 2493–95. Inferred paving finish only.
// Keep the square and octagonal tile bands, existing aprons and feet intact.
export function teodoroEdges(grade: (s: number, d: number) => number) {
  const parts: T.BufferGeometry[] = [];
  function strip(x0: number, x1: number, start: number, end: number, colour: number, top = 0) {
    // Sink the edge through the lowest survey backing, including the
    // north garden where the main lawn can be hidden.
    const geometry = new T.BoxGeometry(x1 - x0, 0.2, end - start, 1, 1, Math.ceil((end - start) / 0.25))
      .translate((x0 + x1) / 2, top - 0.1, (start + end) / 2);
    const p = geometry.attributes.position;
    const tint = new T.Color(colour);
    const rgb = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      p.setY(i, p.getY(i) + grade(p.getX(i), p.getZ(i)));
      tint.toArray(rgb, i * 3);
    }
    geometry.setAttribute("color", new T.BufferAttribute(rgb, 3));
    geometry.computeVertexNormals();
    parts.push(geometry);
  }

  const curb = 0xe4ded1, apron = 0xb6ab98;
  strip(-0.69, -0.6, 1, 14.84, curb);
  strip(-1.16, -0.6, 14.84, 27, apron);
  strip(-0.69, -0.6, 39, 46.68, curb);
  strip(-0.97, -0.6, 46.68, 54.37, apron);
  strip(-0.75, -0.6, 54.37, 73.18, curb);
  strip(-0.94, -0.6, 73.18, 78.9, apron);

  strip(0.6, 0.69, 1, 4.51, curb);
  strip(0.6, 0.74, 4.51, 11.23, apron);
  strip(0.6, 0.69, 11.23, 31.78, curb);
  strip(0.6, 0.69, 38.52, 47, curb);
  strip(0.6, 0.73, 47, 62, apron);
  strip(0.6, 0.69, 62, 78.9, curb);

  // Short rust-coloured gratings beside the tiles. Keep each outside the
  // walking strip and leave the original drain and cover at d 36 alone.
  for (const [x, d] of [[0.49, 7.26], [-0.49, 29.16], [0.49, 34.87], [-0.49, 51.4], [0.49, 74.52]]) {
    strip(x - 0.085, x + 0.085, d - 0.18, d + 0.18, 0x733a2f, 0.003);
    for (let i = -4; i <= 4; i++) {
      const z = d + i * 0.036;
      strip(x - 0.06, x + 0.06, z - 0.009, z + 0.009, 0x30201f, 0.005);
    }
  }
  const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({ vertexColors: true }));
  mesh.name = "teodoro-edging";
  mesh.receiveShadow = true;
  mesh.userData.confidence = "inferred";
  return mesh;
}
