import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Planting } from "../../kit/planting";
import { mulberry32 } from "../../util/rng";

const V = T.Vector3;
const up = new V(0, 1, 0);
const bark = 0x71513a;
const greens = [0x456527, 0x657f32, 0x304b26, 0x789643, 0x516e36].map(c => new T.Color(c));

// Foliage is a separate two-sided batch. Only the stout trunks need upright
// clearance. Leaves follow the forks, with the lighter sprays at their tips.
export class GardenPlants {
  constructor(private grade: (s: number, d: number) => number) {}
  private random = mulberry32(2499);
  private cover = new Planting(2565);
  private leaves: T.BufferGeometry[] = [];
  private wood: T.BufferGeometry[] = [];
  private positions: number[] = [];
  private colours: number[] = [];

  private triangle(a: T.Vector3, b: T.Vector3, c: T.Vector3, tint: T.Color) {
    for (const p of [a, b, c]) {
      this.positions.push(p.x, p.y, p.z);
      this.colours.push(tint.r, tint.g, tint.b);
    }
  }

  private part(g: T.BufferGeometry, tint: number, solid = false) {
    const geo = g.index ? g.toNonIndexed() : g;
    geo.deleteAttribute("uv");
    const color = new T.Color(tint), rgb = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i);
    geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
    (solid ? this.wood : this.leaves).push(geo);
  }

  private branch(a: T.Vector3, b: T.Vector3, r: number, solid = false, colour = bark) {
    const mid = a.clone().lerp(b, 0.5);
    this.part(new T.CylinderGeometry(r * 0.74, r, a.distanceTo(b) + r * 0.5, solid ? 7 : 5)
      .applyQuaternion(new T.Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize()))
      .translate(mid.x, mid.y, mid.z), colour, solid);
  }

  // Unequal lobes rather than a single sphere. Fold each blade out from its
  // base and scatter small groups of bracts among the outermost leaves.
  private spray(p: T.Vector3, radius: number, flower = 0, flat = 0.76) {
    const r = this.random;
    const core = new T.IcosahedronGeometry(radius * 0.83, 0).rotateY(r() * 6).scale(1, flat, 0.86);
    this.part(core.translate(p.x, p.y, p.z), r() < 0.5 ? 0x375022 : 0x2f491d);
    const tint = new T.Color(flower);
    for (let i = 0; i < 28; i++) {
      const a = i * 2.4, y = r() * 1.9 - 0.86, h = Math.sqrt(Math.max(0, 1 - y * y));
      const n = new V(Math.cos(a) * h, flat * y, Math.sin(a) * h * 0.86);
      const base = p.clone().addScaledVector(n, radius * 0.63);
      const tip = p.clone().addScaledVector(n, radius * (1 + r() * 0.34));
      const fold = base.clone().lerp(tip, 0.6);
      fold.y += radius * 0.18;
      const across = new V(-Math.sin(a), r() - 0.5, Math.cos(a)).multiplyScalar(radius * 0.23);
      const colour = greens[Math.floor(r() * greens.length)];
      for (const side of [-1, 1]) this.triangle(base, fold.clone().addScaledVector(across, side), tip, colour);
      if (flower && i % 3 === 1) {
        const size = Math.min(0.079, radius * 0.27);
        for (let j = 0; j < 3; j++) {
          const t = a + 2.09 * j;
          const petal = tip.clone().add(new V(size * Math.cos(t), size * (0.4 + r()), size * Math.sin(t)));
          this.triangle(tip, petal, petal.clone().addScaledVector(across, 0.96), tint);
        }
      }
    }
  }

  // Roots inside existing beds. Kit ground cover between the looser crowns.
  mound(s: number, d: number, height: number, size: number, flower = 0) {
    const centre = new V(s, this.grade(s, d) + height, d);
    this.spray(centre, size, flower);
    this.cover.cover(centre, new V(size, size * 0.76, size));
  }

  // IMG_2492, 2493, 2560, 2663. A woody leader divides and trains along
  // the plaster above head height. Limit the spread beside private leaves.
  climber(s: number, d: number, height: number, span: number, flower: number, alongLane = false) {
    const at = (x: number, y: number) =>
      new V(s + (alongLane ? 0 : x), this.grade(s, d) + y, d + (alongLane ? x : 0));
    let p = at(0, -0.09);
    for (let i = 1; i <= 6; i++) {
      const q = at(0.057 * Math.sin(i * 1.8), height * i / 6);
      this.branch(p, q, 0.043 - i * 0.003);
      if (i === 3 || i === 5) this.spray(q, 0.17);
      p = q;
    }
    for (const side of [-1, 1]) {
      let a = p;
      for (let i = 1; i <= 5; i++) {
        const q = at(side * span * i / 5, height + 0.24 * Math.sin(i * 0.74) + this.random() * 0.17);
        this.branch(a, q, 0.029 - i * 0.003);
        this.spray(q, 0.2 + this.random() * 0.14, i % 3 ? flower : 0);
        a = q;
      }
    }
  }

  // IMG_2239 and 2491. Each rosette combines upright spears and drooping
  // lower leaves. The smaller stem grows from the same foot.
  yucca(s: number, d: number, height: number, width: number) {
    const base = new V(s, this.grade(s, d) - 0.12, d);
    for (const side of [1, -1]) {
      const head = base.clone().add(new V(0.04 * side, height * (side > 0 ? 1 : 0.61), side * width * 0.32));
      this.branch(base, head, 0.085, true, 0x86684a);
      for (let i = 0; i < 58; i++) {
        const a = i * 2.4, pitch = (i / 58) * 2.27 - 0.77;
        const len = width * (0.72 + this.random() * 0.39) * (side > 0 ? 1 : 0.77);
        const blade = new V(Math.cos(a) * Math.cos(pitch), Math.sin(pitch), Math.sin(a) * Math.cos(pitch));
        const tip = head.clone().addScaledVector(blade, len);
        const mid = head.clone().lerp(tip, 0.48);
        mid.y += len * 0.16;
        const rib = new V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(0.046 * len);
        const colour = greens[i % greens.length];
        this.triangle(head, mid.clone().sub(rib), tip, colour);
        this.triangle(head, tip, mid.clone().add(rib), colour);
      }
    }
  }

  // IMG_2499–2500. The main fork carries three tiers of smaller branches.
  tree(s: number, d: number, height: number, spread: number) {
    const root = new V(s, this.grade(s, d) - 0.14, d);
    const fork = root.clone().add(new V(0.11, height * 0.52, -0.09));
    this.branch(root, fork, 0.14, true);
    for (let i = 0; i < 6; i++) {
      const a = i * 2.4 + s, reach = spread * (i === 5 ? 0.22 : 0.68);
      const end = root.clone().add(new V(reach * Math.cos(a), height * (0.83 + i * 0.05), reach * Math.sin(a)));
      const bend = fork.clone().lerp(end, 0.53);
      bend.y += this.random() * 0.37;
      this.branch(fork, bend, 0.077, true);
      this.branch(bend, end, 0.048, true);
      this.spray(end, spread * 0.48);
      for (let j = 0; j < 5; j++) {
        const angle = a + j * 1.26;
        const p = end.clone().add(new V(Math.cos(angle), this.random() - 0.5, Math.sin(angle)).multiplyScalar(spread * 0.36));
        this.spray(p, spread * (0.27 + 0.15 * this.random()));
      }
    }
  }

  // IMG_2560. A candelabra succulent rises behind the lower garden shrubs.
  // Branch from a woody foot and turn the individual green ribs skyward.
  succulent(s: number, d: number, height: number) {
    const root = new V(s, this.grade(s, d) - 0.14, d);
    const fork = root.clone().add(new V(0.05, height * 0.35, 0));
    this.branch(root, fork, 0.126, true, 0x8e7d5f);
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4, width = 0.14 + (i % 5) * 0.097;
      const elbow = fork.clone().add(new V(width * Math.cos(a), 0.31 + i * 0.024, width * Math.sin(a)));
      const tip = new V(elbow.x, root.y + height * (1.06 - 0.43 * width + 0.2 * this.random()), elbow.z);
      const green = [0x567130, 0x3b5b27, 0x718044][i % 3];
      this.branch(fork, elbow, 0.068, true, green);
      this.branch(elbow, tip, 0.079, true, green);
      const spur = elbow.clone().lerp(tip, 0.37);
      const bend = spur.clone().add(new V(0.19 * Math.cos(a), 0.14, 0.19 * Math.sin(a)));
      this.branch(spur, bend, 0.048, true, green);
      this.branch(bend, bend.clone().add(new V(0, 0.47, 0)), 0.056, true, green);
    }
  }

  // Close gaps under the crowns with sprays on short stems.
  understorey(s: number, d: number, width: number, height: number, flower: number) {
    for (let i = 0; i < 8; i++) {
      const x = s + width * (i / 7 - 0.5), z = d + 0.16 * Math.sin(i * 1.75);
      const root = new V(x, this.grade(x, z) - 0.08, z);
      const top = root.clone().add(new V(0.09, height * (0.72 + 0.26 * this.random()), 0.12));
      this.branch(root, top, 0.029, true);
      this.spray(root.clone().lerp(top, 0.48), 0.43);
      this.spray(top, 0.44, i % 2 === 0 ? flower : 0);
    }
  }

  meshes() {
    const tips = new T.BufferGeometry();
    tips.setAttribute("position", new T.Float32BufferAttribute(this.positions, 3));
    tips.setAttribute("color", new T.Float32BufferAttribute(this.colours, 3));
    tips.computeVertexNormals();
    this.leaves.push(tips, this.cover.takeGeometry());
    return [this.wood, this.leaves].map((parts, i) => {
      const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({
        vertexColors: true, roughness: 0.92, side: i ? T.DoubleSide : T.FrontSide,
      }));
      mesh.name = i ? "e2-garden-leaves" : "e2-wood";
      mesh.userData = { walkSolid: i === 0, confidence: "inferred" };
      mesh.castShadow = mesh.receiveShadow = true;
      return mesh;
    });
  }
}
