import * as THREE from "three";
import data from "../../data/juan_gris_pergolas.json";
import type { Vec2 } from "../types";

type Source = typeof data;
type Ground = (x: number, z: number) => number;
type Materials = { plaster: THREE.Material; timber: THREE.Material };

function layout({ pergolas, width }: Source) {
  const ids = new Set<string>();
  return pergolas.map((spec) => {
    const [a, b] = spec.wall as Vec2[];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!spec.id || ids.has(spec.id) || !(length > 0) || !Number.isInteger(spec.beams) || spec.beams < 2) {
      throw new Error(`Invalid or duplicate Juan Gris pergola: ${spec.id}`);
    }
    ids.add(spec.id);
    const inward: Vec2 = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
    const shift = ([x, z]: Vec2): Vec2 => [x + inward[0] * width, z + inward[1] * width];
    return { ...spec, ring: [a, b, shift(b), shift(a)] };
  });
}

export const juanGrisPergolas = layout(data);

export function juanGrisPergolaPostRings(source: Source = data): Vec2[][] {
  const half = source.postWidth / 2;
  // Preserve Base's original post ring order (end, start).
  return layout(source).flatMap(({ ring }) => ring.slice(2).map(([x, z]): Vec2[] => [
    [x - half, z - half], [x + half, z - half], [x + half, z + half], [x - half, z + half],
  ]));
}

/** Both renderers supply their own materials and local ground datum. No scene or DOM access. */
export function buildJuanGrisPergolas(ground: Ground, { timber, plaster }: Materials, source: Source = data): THREE.Group {
  const { beamWidth, beamHeight, underside, wallTop, postWidth } = source;
  const group = new THREE.Group();
  group.name = "juan-gris-pergolas";
  group.userData.noDrape = true;
  for (const { id, ring: [a, b, c, d], beams, evidence } of layout(source)) {
    const base = (ground(...a) + ground(...b)) / 2 + 0.25;
    const y = base + underside;
    const support = 0.13;
    function add(part: string, mesh: THREE.Mesh) {
      mesh.name = id;
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData = {
        source: "data/juan_gris_pergolas.json", sourceId: id, partId: `${id}:${part}`,
        confidence: "estimated", evidence: [...evidence], trust: source.trust,
      };
      group.add(mesh);
    }
    function beam(part: string, from: Vec2, to: Vec2, bottom: number, width: number, height: number, material: THREE.Material) {
      const dx = to[0] - from[0], dz = to[1] - from[1];
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(dx, dz), height, width), material);
      mesh.position.set((from[0] + to[0]) / 2, bottom + height / 2, (from[1] + to[1]) / 2);
      mesh.rotation.y = -Math.atan2(dz, dx);
      add(part, mesh);
    }
    // Only the cap belongs to the pergola. The boundary wall below it is separate.
    beam("wall", a, b, base + wallTop - 0.06, 0.23, underside - wallTop + 0.065, plaster);
    beam("bearer", d, c, y - support, support, support, timber);
    for (const [index, [x, z]] of [d, c].entries()) {
      const bottom = ground(x, z);
      const height = y - support - bottom;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(postWidth, height, postWidth), plaster);
      pier.position.set(x, bottom + height / 2, z);
      add(`post-${index}`, pier);
    }
    for (let i = 0; i < beams; i++) {
      const fraction = i / (beams - 1);
      const from: Vec2 = [a[0] + (b[0] - a[0]) * fraction, a[1] + (b[1] - a[1]) * fraction];
      const to: Vec2 = [d[0] + (c[0] - d[0]) * fraction, d[1] + (c[1] - d[1]) * fraction];
      beam(`rafter-${i}`, from, to, y, beamWidth, beamHeight, timber);
    }
  }
  return group;
}
