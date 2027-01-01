import * as T from "three";
import passage from "../../../../data/south_pool_passage.json";
import fronts from "../../../../data/south_pool_fronts.json";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Small metal, glazed and ceramic parts share the arcade fittings batch.
// Dimensions inferred from the existing kit mounts and thresholds.
export function arcadeHardware(floor: (s: number) => number, datum: number, lawn: T.Matrix4) {
  const parts: T.BufferGeometry[] = [];
  const iron = 0x222020, bronze = 0x986d3b;
  function put(g: T.BufferGeometry, tint: number) {
    const geo = g.index ? g.toNonIndexed() : g;
    geo.deleteAttribute("uv");
    const rgb = new T.Color(tint);
    const colours = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colours.length; i += 3) rgb.toArray(colours, i);
    geo.setAttribute("color", new T.BufferAttribute(colours, 3));
    parts.push(geo);
  }
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, tint: number) =>
    put(new T.BoxGeometry(w, h, d).translate(x, y, z), tint);

  // IMG_2639 and 2979. Socket plates, suspension links and the lower
  // collar go around the existing pendant axis, above the old finial.
  for (const s of passage.arcadeFinish.pendants) {
    const y = datum + 2.62;
    put(new T.CylinderGeometry(0.091, 0.084, 0.013, 16).translate(s, y - 0.0065, 0), iron);
    for (const sign of [-1, 1])
      put(new T.SphereGeometry(0.005, 6, 4).translate(s + sign * 0.07, y - 0.014, 0), bronze);
    for (const [drop, angle] of [[0.054, 0], [0.089, Math.PI / 2]])
      put(new T.TorusGeometry(0.018, 0.004, 5, 10).scale(1, 1.35, 1).rotateY(angle)
        .translate(s, y - drop, 0), iron);
    put(new T.CylinderGeometry(0.035, 0.027, 0.012, 10).translate(s, y - 0.404, 0), bronze);
  }

  // Match the 12 chords of the existing blind reveals. Keep the clay
  // sills and a dark shadow line around the inserts. No opening cut.
  for (const { station: s, sill, side } of passage.arcadeFinish.reveals) {
    const y = floor(s) + sill, q = side * (passage.halfWidth - 0.009);
    const panel = new T.Shape();
    panel.moveTo(-0.184, 0);
    panel.lineTo(0.184, 0);
    for (let i = 0; i <= 12; i++) {
      const t = i * Math.PI / 12;
      panel.lineTo(0.184 * Math.cos(t), 0.65 + 0.13 * Math.sin(t));
    }
    panel.closePath();
    put(new T.ExtrudeGeometry(panel, { bevelEnabled: false, depth: 0.008 })
      .translate(s, y, q - (side > 0 ? 0.008 : 0)), side > 0 ? 0xc5bdb0 : 0x959e99);
    if (side < 0) {
      for (const edge of [-1, 1]) {
        box(s + edge * 0.163, y + 0.323, q + 0.017, 0.022, 0.646, 0.021, iron);
        box(s, y + 0.323 + edge * 0.312, q + 0.017, 0.304, 0.022, 0.021, iron);
      }
    }
    for (const edge of [-1, 1])
      box(s + edge * 0.078, y - 0.017, side * (passage.halfWidth - 0.1245), 0.004, 0.034, 0.001, 0xbd9b7c);
  }
  // The two coloured labels by the Dalí recess are too small to read.
  for (const [s, colour] of [[4.73, 0xc19436], [4.85, 0x953d2d]]) {
    const y = floor(4.79) + 1.78;
    box(s, y, 1.048, 0.105, 0.164, 0.004, 0xf9f2de);
    box(s, y + 0.057, 1.044, 0.098, 0.043, 0.004, 0x454444);
    box(s, y - 0.012, 1.044, 0.098, 0.087, 0.004, colour);
  }
  for (const s of [2.2, 16.3]) {
    const y = floor(s);
    // Narrow brass finger plates at the meeting rails, and casing pins.
    for (const sign of [-1, 1]) {
      box(s + sign * 0.039, y + 1.085, 1.205, 0.025, 0.085, 0.012, bronze);
      for (const h of [0.33, 1.72])
        put(new T.CylinderGeometry(0.009, 0.009, 0.082, 8)
          .translate(s + sign * 0.375, y + h, 1.176), 0x534236);
    }
    for (const h of [1.37, 1.382, 1.394])
      box(s + 0.61, y + h, 1.024, 0.041, 0.004, 0.004, iron);
  }

  // IMG_2978. Fix the pair of iron straps to the front of the
  // transom, clear of the moving leaves and below the vertical bars.
  const gate = fronts.walls.find(w => w.id === "west-arcade")!.gate!;
  for (const x of [gate.s[0] + 0.47, gate.s[1] - 0.47]) {
    put(new T.BoxGeometry(0.104, 0.047, 0.012)
      .translate(x, gate.top + 0.025, 0.076).applyMatrix4(lawn), 0x214331);
    for (const offset of [-0.032, 0.032])
      put(new T.SphereGeometry(0.008, 8, 5).translate(x + offset, gate.top + 0.025, 0.082)
        .applyMatrix4(lawn), 0x415743);
  }
  return mergeGeometries(parts);
}
