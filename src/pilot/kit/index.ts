import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { benchMesh } from "./bench";
import { Planting } from "./planting";
import { archHood, FrontKit, hood, joinery, lantern, panel, railing, type Opening, type Range } from "./frontKit";
import { bindCoastMaterials } from "../areas/P2/materials";

type Ground = (x: number, z: number) => number;
export type Piece =
  | "bench"
  | "wall"
  | "planter"
  | "hedge"
  | "shrub"
  | "vine"
  | "door"
  | "window"
  | "gate"
  | "arch"
  | "lamp"
  | "balcony"
  | "cottage"
  | "terrace"
  | "gallery";
export interface Placement {
  kind: Piece;
  x: number;
  z: number;
  yaw?: number;
  width?: number;
  height?: number;
  lift?: number;
  mirror?: boolean;
  upperOnly?: boolean;
}

// One set per street. Use actual upright faces for clearance. Keep foliage
// separate so a leaf tip cannot close a path and gaps between bars stay open.
class Batches {
  private parts = new Map<string, T.BufferGeometry[]>();
  private materials = new Map<string, T.Material>();

  put(
    geometry: T.BufferGeometry,
    frame: T.Matrix4,
    solid: boolean,
    color: number | T.Color,
    material?: T.MeshStandardMaterial,
  ) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.applyMatrix4(frame);
    const key = material?.map
      ? material.map.wrapS === T.RepeatWrapping
        ? "shutters"
        : "inlay"
      : solid
        ? "solid"
        : "plant";
    if (!material?.map) {
      g.deleteAttribute("uv");
      if (!g.hasAttribute("color")) {
        const c = new T.Color(color);
        const rgb = new Float32Array(g.attributes.position.count * 3);
        for (let i = 0; i < rgb.length; i += 3) c.toArray(rgb, i);
        g.setAttribute("color", new T.BufferAttribute(rgb, 3));
      }
    }
    if (!this.parts.has(key)) {
      this.parts.set(key, []);
      this.materials.set(
        key,
        material?.map
          ? material
          : new T.MeshStandardMaterial({
              vertexColors: true,
              roughness: 0.84,
              side: solid ? T.FrontSide : T.DoubleSide,
            }),
      );
    }
    this.parts.get(key)!.push(g);
  }

  collect(group: T.Group, frame: T.Matrix4) {
    for (const child of group.children) {
      const m = child as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
      m.updateMatrix();
      this.put(m.geometry, frame.clone().multiply(m.matrix), true, m.material.color, m.material);
    }
  }

  finish(street: string) {
    const group = new T.Group();
    group.name = "street-kit:" + street;
    for (const [key, list] of this.parts) {
      const mesh = new T.Mesh(mergeGeometries(list)!, this.materials.get(key));
      mesh.name = group.name + ":" + key;
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData = {
        walkSolid: key === "solid",
        confidence: "inferred",
        source: "data/streets/" + street + ".json",
      };
      group.add(mesh);
    }
    bindCoastMaterials(group);
    return group;
  }
}

const span = (x: number, width: number): Range => [x - width / 2, x + width / 2];

function facade(k: FrontKit, p: Placement, w: number, bottom: number) {
  const { kind, height } = p;
  const side = p.mirror ? -1 : 1;
  const opening = (x: number, foot: number, width: number, door: boolean, arch: boolean, shutters: boolean) => {
    const s = span(x, width);
    const top = foot + (door ? 2.1 : 1.26);
    const o: Opening = {
      s,
      foot,
      spring: top - (arch ? 0.22 : 0),
      crown: top,
      leaves: 2,
      kind: shutters ? "shutters" : "glass",
    };
    // A shallow reveal against an existing opaque shell. The back of the
    // joinery stays in front of the registry face even on an oblique view.
    const outer = span(x, width + 0.24);
    panel(k, outer, [door && foot < 0.1 ? bottom : foot - 0.09, top + 0.12], 0.18, 0.19, [o]);
    joinery(k, o, 0.18, 0.1);
    if (arch) archHood(k, outer, top - 0.12, top + 0.16, 0.175);
    else hood(k, outer, top + 0.08, 0.14, 0.16);
    k.box("white", span(x, width + 0.3), [foot - 0.075, foot], [0, 0.26]);
    if (!door && !shutters)
      railing(
        k,
        "iron",
        [
          [s[0], 0.2],
          [s[1], 0.2],
        ],
        [foot, top - (arch ? 0.22 : 0)],
        { knops: false },
      );
    if (door && shutters) k.put("iron", new T.SphereGeometry(0.04, 8, 5).translate(x + 0.06, foot + 0.96, 0.135));
  };
  const balcony = (x: number, width: number, y: number) => {
    const [a, b] = span(x, width);
    k.box("white", [a, b], [y - 0.17, y], [-0.02, 0.7]);
    railing(
      k,
      "iron",
      [
        [a, 0],
        [a, 0.65],
        [b, 0.65],
        [b, 0],
      ],
      [y, y + 0.94],
    );
  };
  switch (kind) {
    case "window":
      return opening(0, 0.86, w, false, true, false);
    case "door":
      return opening(0, 0.06, w, true, false, true);
    case "lamp":
      return lantern(k, 0, height ?? 2.02, 0, "black");
    case "balcony":
      return balcony(0, w, height ?? 3);
    case "arch": {
      const crown = height ?? 2.5;
      return panel(k, span(0, w), [bottom, crown + 0.25], 0.18, 0.36, [
        { s: span(0, w - 0.5), foot: bottom + 0.01, spring: crown - 0.46, crown, leaves: 1, kind: "open" },
      ]);
    }
    case "gate": {
      const top = height ?? 1.76;
      for (const x of [-w / 2, w / 2]) k.box("white", span(x, 0.18), [bottom, top + 0.1], [-0.1, 0.1]);
      railing(
        k,
        "ironGreen",
        [
          [-w / 2, 0],
          [w / 2, 0],
        ],
        [0.015, top],
      );
      return;
    }
    case "cottage":
    case "terrace":
    case "gallery": {
      const single = w < 3.35;
      const dx = single ? 0 : side * w * 0.24;
      if (!p.upperOnly) {
        opening(dx, 0.055, 1.04, true, kind === "gallery", true);
        if (!single) opening(-dx, 0.84, Math.min(1.42, w * 0.31), false, kind !== "terrace", false);
        lantern(k, single ? side * 0.82 : 0, 1.94, 0, "black");
      }
      // A narrow terrace has no room for balcony returns beside climbers.
      if (single && kind === "terrace") {
        opening(0, 3.78, 1.08, false, false, true);
      } else if (kind !== "cottage") {
        opening(-dx, 3.04, 1.24, true, false, kind === "terrace");
        balcony(-dx, Math.min(2, w - 0.22), 3.02);
        if (!single) opening(dx, 3.78, 1.08, false, false, kind === "gallery");
      }
    }
  }
}

/** Local +Z faces the viewer, yaw in degrees. Ground is sampled in the
 * parent's frame. Level masonry extends down to the lowest corner. */
export function streetKit(street: string, placements: Placement[], ground: Ground) {
  const batch = new Batches();
  const fronts = new FrontKit();
  for (const p of placements) {
    const { kind, x, z } = p;
    const w = p.width ?? (kind === "bench" ? 1.45 : 1);
    const frame = new T.Matrix4().makeRotationY(T.MathUtils.degToRad(p.yaw ?? 0)).setPosition(x, 0, z);
    const at = (a: number, b: number) => {
      const q = new T.Vector3(a, 0, b).applyMatrix4(frame);
      return ground(q.x, q.z);
    };
    const datum = at(0, 0);
    const y = datum + (p.lift ?? 0);
    frame.elements[13] = y;
    const base = Math.min(...[-w / 2, 0, w / 2].flatMap((u) => [-0.35, 0, 0.82].map((v) => at(u, v)))) - y - 0.06;
    const put = (g: T.BufferGeometry, color: number, solid = true) => batch.put(g, frame, solid, color);
    const plants = new Planting(Math.round(x * 1234 + z * 345));
    if (kind === "bench") {
      batch.collect(benchMesh(w), frame);
      put(new T.BoxGeometry(w, 0.065 - base, 0.76).translate(0, (base + 0.065) / 2, 0.38), 0xf7f5f0);
    } else if (kind === "wall" || kind === "planter" || kind === "hedge") {
      const bed = kind === "planter",
        hedge = kind === "hedge";
      const h = p.height ?? (hedge ? 0.72 : bed ? 0.42 : 0.78);
      const n = Math.ceil(w / 0.65);
      // Match top and bottom at each joint, including non-linear slopes.
      const slope = (g: T.BufferGeometry) => {
        const pos = g.attributes.position;
        for (let i = 0; i < pos.count; i++) pos.setY(i, pos.getY(i) + at(pos.getX(i), pos.getZ(i)) - datum);
        g.computeVertexNormals();
        return g;
      };
      put(
        slope(new T.BoxGeometry(w, h + 0.12, bed ? 0.66 : hedge ? 0.45 : 0.2, n).translate(0, (h - 0.12) / 2, 0)),
        hedge ? 0x42582c : 0xfffcf5,
      );
      if (bed) put(slope(new T.BoxGeometry(w - 0.1, 0.035, 0.51, n).translate(0, h - 0.008, 0)), 0x654635);
      if (bed || hedge) {
        const length = (w - 0.1) / n;
        for (let i = 0; i < n; i++) {
          const centre = new T.Vector3((i + 0.5 - n / 2) * length, bed ? h + 0.29 : h - 0.29, 0);
          if (bed)
            put(
              slope(new RoundedBoxGeometry(length, 0.59, 0.45, 1, 0.05).translate(centre.x, centre.y, 0)),
              0x354823,
            );
          plants.hedge(centre, length, false, i === 0, i === n - 1);
        }
        put(slope(plants.takeGeometry()), 0, false);
      }
    } else if (kind === "vine") {
      plants.vine(0, -0.05);
      put(
        plants
          .takeGeometry()
          .translate(1.07, 0, 0)
          .rotateY(-Math.PI / 2)
          .scale(w, (p.height ?? 2.5) / 2.5, 1),
        0,
        false,
      );
    } else if (kind === "shrub") {
      const h = p.height ?? 0.62;
      const centre = new T.Vector3(0, 0.04, 0),
        scale = new T.Vector3(w / 2, h, w / 2);
      plants.cover(centre, scale);
      put(new T.SphereGeometry(1, 10, 7).scale(w * 0.42, h * 0.84, w * 0.42).translate(0, 0.04, 0), 0x45602a);
      put(plants.takeGeometry(), 0, false);
    } else facade(fronts.on(frame), p, w, base);
  }
  batch.collect(fronts.meshes(street), new T.Matrix4());
  return batch.finish(street);
}
