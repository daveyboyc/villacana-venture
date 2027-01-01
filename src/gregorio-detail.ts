import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type XYZ = [number, number, number];

/** Small opaque fittings in the parent's local frame. Colour the vertices so
 * a run of tiles or a set of chair slats costs one draw, not one per part. */
export class Details {
  private parts: T.BufferGeometry[] = [];

  put(geo: T.BufferGeometry, colour: number) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute("uv");
    const c = new T.Color(colour);
    const rgb = new Float32Array(g.getAttribute("position").count * 3);
    for (let i = 0; i < rgb.length; i += 3) c.toArray(rgb, i);
    this.parts.push(g.setAttribute("color", new T.BufferAttribute(rgb, 3)));
  }

  box(size: XYZ, centre: XYZ, colour: number, pitch = 0) {
    this.put(new T.BoxGeometry(...size).rotateX(pitch).translate(...centre), colour);
  }

  rod(a: XYZ, b: XYZ, r: number, colour: number, tip = r) {
    const from = new T.Vector3(...a), to = new T.Vector3(...b);
    const mid = from.clone().lerp(to, 0.5);
    const axis = to.sub(from);
    const g = new T.CylinderGeometry(tip, r, axis.length(), 8);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), axis.normalize()));
    this.put(g.translate(mid.x, mid.y, mid.z), colour);
  }

  finish(parent: T.Object3D, name: string) {
    const mesh = new T.Mesh(mergeGeometries(this.parts), new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.8, side: T.DoubleSide,
    }));
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.confidence = "inferred";
    parent.add(mesh);
    this.parts = [];
    return mesh;
  }
}

// Gallery entrance and court. The lamp sits on the cap, with the four
// corners of its tapered glass captured between the shoe and folded roof.
export function pierLantern(parent: T.Object3D, name: string, at: XYZ) {
  const d = new Details(), iron = 0x302e29;
  d.box([0.18, 0.032, 0.18], [0, 0.014, 0], iron);
  d.rod([0, 0.03, 0], [0, 0.095, 0], 0.052, iron, 0.035);
  d.box([0.15, 0.022, 0.15], [0, 0.095, 0], iron);
  const square = (top: number, base: number, height: number, y: number) =>
    new T.CylinderGeometry(top, base, height, 4).rotateY(Math.PI / 4).translate(0, y, 0);
  // Opaque, warm lower panes with a lighter bevel under the cap.
  d.put(square(0.103, 0.093, 0.049, 0.127), 0xe0cca8);
  d.put(square(0.134, 0.103, 0.166, 0.234), 0xffefd0);
  d.put(square(0.109, 0.107, 0.009, 0.153), 0x71624c);
  for (const i of [-1, 1]) for (const j of [-1, 1])
    d.rod([i * 0.066, 0.1, j * 0.066], [i * 0.096, 0.32, j * 0.096], 0.012, iron);
  d.box([0.24, 0.023, 0.24], [0, 0.324, 0], iron);
  d.put(square(0.032, 0.17, 0.08, 0.375), iron);
  d.rod([0, 0.41, 0], [0, 0.437, 0], 0.029, 0x524734);
  d.rod([0, 0.428, 0], [0, 0.44, 0], 0.038, iron);
  d.put(new T.SphereGeometry(0.023, 8, 5).translate(0, 0.449, 0), iron);
  d.finish(parent, name).position.set(...at);
}

// Derive each eave and hip from its actual roof quad. The four pitches
// of the turret have different runs. Leave the photographed tile field.
export function roofTrim(parent: T.Group, roof: T.BufferGeometry) {
  const d = new Details(), p = roof.getAttribute("position");
  const point = (i: number) => new T.Vector3().fromBufferAttribute(p, i);
  for (let i = 0; i < p.count; i += 6) {
    const a = point(i), b = point(i + 1), c = point(i + 2), e = point(i + 5);
    const axis = b.clone().sub(a), width = axis.length();
    const across = axis.normalize(), out = new T.Vector3(-across.z, 0, across.x);
    const pitch = Math.atan2(e.y - a.y, a.clone().sub(e).dot(out));
    const yaw = Math.atan2(out.x, out.z);
    const at = (g: T.BufferGeometry, s: number, h: number, z: number) =>
      g.translate(s, h, z).rotateY(yaw).translate(a.x, a.y, a.z);
    d.put(at(new T.BoxGeometry(width, 0.075, 0.82), width / 2, -0.065, -0.425), 0xf8f3e6);
    d.put(at(new T.BoxGeometry(width, 0.038, 0.13), width / 2, -0.112, -0.078), 0xd9ceb5);
    // Recess the drip line inside the fascia and bed the turned tile ends.
    d.put(at(new T.BoxGeometry(width, 0.041, 0.115), width / 2, -0.016, -0.078), 0xb08669);
    d.put(at(new T.BoxGeometry(width, 0.026, 0.042), width / 2, -0.111, -0.176), 0xa38e79);
    const n = Math.round(width / 0.202);
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) * width / n;
      const clay = [0xbf623e, 0x9f482f, 0xd17b4f, 0xb05134][k % 4];
      const tile = new T.CylinderGeometry(0.066, 0.086, 0.32, 8, 1, true, -Math.PI / 2, Math.PI);
      d.put(at(tile.rotateX(pitch - Math.PI / 2), s, 0.1 * Math.sin(pitch), -0.1 * Math.cos(pitch)), clay);
      d.put(at(new T.CircleGeometry(0.082, 8, 0, Math.PI).rotateX(pitch), s, -0.03 * Math.sin(pitch), 0.03 * Math.cos(pitch)), 0x582d20);
    }
    for (const [from, to] of [[a, e], [e, c]]) {
      const count = Math.ceil(from.distanceTo(to) / 0.33);
      for (let j = 0; j < count; j++) {
        const pos = (t: number) => from.clone().lerp(to, t / count).toArray();
        d.rod(pos(j), pos(j + 1.08), 0.104, j % 2 ? 0xb95630 : 0xc66b3f, 0.09);
      }
    }
  }
  d.finish(parent, "gregorio-hip-tiles-and-soffit");
}

export function chairFrame(parent: T.Group) {
  const d = new Details(), tan = 0xdac6a5;
  d.put(new RoundedBoxGeometry(0.44, 0.05, 0.44, 1, 0.016).translate(0, 0.45, 0), 0xe6d9be);
  d.box([0.426, 0.037, 0.03], [0, 0.49, -0.184], tan, -0.12);
  for (const x of [-0.198, 0.198]) {
    for (const z of [-1, 1])
      d.rod([x, 0, z * 0.214], [x, 0.45, z * 0.17], 0.017, tan, 0.028);
    d.put(new RoundedBoxGeometry(0.042, 0.037, 0.43, 1, 0.012).translate(x, 0.634, 0), tan);
    d.box([0.036, 0.18, 0.042], [x, 0.545, 0.17], tan);
    d.box([0.042, 0.44, 0.042], [x, 0.665, -0.207], tan, -0.12);
  }
  for (let i = -3; i <= 3; i++)
    d.box([0.034, 0.36, 0.021], [i * 0.052, 0.656, -0.202], tan, -0.12);
  d.put(new RoundedBoxGeometry(0.434, 0.07, 0.04, 1, 0.016)
    .rotateX(-0.12).translate(0, 0.86, -0.23), tan);
  d.finish(parent, "gregorio-chair");
}
