import * as T from "three";
import { DecalGeometry } from "three/examples/jsm/geometries/DecalGeometry.js";
import data from "../../../data/gregorio_surroundings.json";
import { grain } from "../../gregorio-finishes";
import { siteY } from "../../terrain";
import { bindCoastMaterials } from "../areas/P2/materials";

type Point = number[];

// Clip the flush inlays to existing triangles. Even the transverse grate
// must follow the road rather than bridging two heights on the crossfall.
function inlay(group: T.Group, floor: T.Mesh, name: string, from: Point, to: Point,
  width: number, paint: (ctx: CanvasRenderingContext2D, length: number) => void) {
  const [x, z] = from, dx = to[0] - x, dz = to[1] - z;
  const length = Math.hypot(dx, dz);
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = Math.max(64, Math.round(1024 * width / length));
  const ctx = canvas.getContext("2d")!;
  ctx.scale(canvas.width / length, canvas.height / width);
  paint(ctx, length);
  grain(ctx, 28);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const mat = new T.MeshStandardMaterial({ map, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const geo = new DecalGeometry(floor, new T.Vector3(x + dx / 2, siteY(x, z), z + dz / 2),
    new T.Euler(-Math.PI / 2, -Math.atan2(dz, dx), 0, "YXZ"), new T.Vector3(length, width, 4));
  const mesh = new T.Mesh(geo, mat);
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.confidence = "inferred";
  group.add(mesh);
}

export function paving(group: T.Group, court: T.Mesh, road: T.Mesh) {
  group.updateMatrixWorld(true);
  const { barrier, width } = data.calleDeLaLuz;
  const [x, z] = barrier.pivot;
  const yaw = Math.atan2(barrier.rest[1] - z, barrier.rest[0] - x);
  // Gallery entrance: transverse slots just in front of the arm.
  const across = (s: number) => [x + s * Math.cos(yaw) - 1.35 * Math.sin(yaw),
    z + s * Math.sin(yaw) + 1.35 * Math.cos(yaw)];
  inlay(group, road, "gregorio-luz-grate", across(-0.38), across(width - 0.72), 0.24, (g, len) => {
    // Recessed channels and separate bolted frames. Keep the projection
    // flush to avoid bridging the crowned asphalt with straight bars.
    g.fillStyle = "#252426";
    g.fillRect(0, 0, len, 0.24);
    const bays = Math.round(len / 0.48), pitch = len / bays;
    for (let i = 0; i < bays; i++) {
      const x = i * pitch;
      g.fillStyle = "#77746c";
      g.fillRect(x + 0.006, 0.008, pitch - 0.012, 0.224);
      g.fillStyle = "#252324";
      g.fillRect(x + 0.024, 0.035, pitch - 0.048, 0.17);
      for (let j = 1; j < 12; j++) {
        const bar = x + 0.024 + j * (pitch - 0.048) / 12;
        g.fillStyle = "#655e54";
        g.fillRect(bar - 0.009, 0.034, 0.018, 0.172);
        g.fillStyle = "#a49c91";
        g.fillRect(bar - 0.009, 0.034, 0.006, 0.172);
      }
      g.fillStyle = "#87857e";
      g.fillRect(x + 0.02, 0.112, pitch - 0.04, 0.016);
      for (const y of [0.019, 0.211]) {
        g.fillStyle = "#bdb6a7";
        g.fillRect(x + 0.01, y, pitch - 0.02, 0.008);
        g.fillStyle = "#383430";
        for (const u of [0.02, pitch - 0.04]) g.fillRect(x + u, y - 0.005, 0.019, 0.018);
      }
    }
  });
  const [a, b] = data.drivewayForecourt.ring;
  const point = (t: number, inset: number) => [a[0] + (b[0] - a[0]) * t - inset * 0.514,
    a[1] + (b[1] - a[1]) * t - inset * 0.857];
  inlay(group, court, "gregorio-sett-header", point(0, 0.14), point(1, 0.14), 0.28, (g, len) => {
    g.fillStyle = "#685e55";
    g.fillRect(0, 0, len, 0.28);
    for (let i = 0; i < len; i += 0.118) {
      g.fillStyle = i % 0.354 < 0.118 ? "#bfb7a9" : "#a9a69d";
      g.fillRect(i, 0.009, 0.111, 0.262);
      g.fillStyle = "#fff6d957";
      g.fillRect(i, 0.009, 0.111, 0.012);
      g.fillStyle = "#30211647";
      g.fillRect(i + 0.102, 0.015, 0.009, 0.256);
    }
  });
  inlay(group, court, "gregorio-pier-cover", point(0.77, 1.08), point(0.85, 1.08), 0.56, g => {
    g.fillStyle = "#c6bfae";
    g.fillRect(0, 0, 0.56, 0.56);
    g.fillStyle = "#534e47";
    g.fillRect(0.045, 0.045, 0.47, 0.47);
    g.fillStyle = "#858078";
    for (let j = 0; j < 15; j++) for (let i = 0; i < 15; i++)
      g.fillRect(0.057 + i * 0.03, 0.057 + j * 0.03, 0.023, 0.023);
    for (const x of [0.083, 0.415]) {
      g.fillStyle = "#b2a795";
      g.fillRect(x, 0.234, 0.06, 0.09);
      g.fillStyle = "#2a2826";
      g.fillRect(x + 0.014, 0.244, 0.032, 0.066);
    }
  });
}

// The north-lanes family automatically binds ordinary Base materials for
// two render targets. Do that once before installing the already MRT-aware
// asphalt program on our own material. Never rebind or dispose X3's copy.
export function matchAsphalt(group: T.Group, road: T.Mesh, terrain: T.Object3D[]) {
  const x3 = terrain.find(m => m.parent?.name === "X3")?.parent;
  const source = x3?.children.find((m): m is T.Mesh<T.BufferGeometry, T.Material> =>
    m instanceof T.Mesh && m.material.customProgramCacheKey?.() === "x3-asphalt");
  if (!source) return;
  bindCoastMaterials(group);
  const target = road.material as T.MeshStandardMaterial;
  target.copy(source.material as T.MeshStandardMaterial);
  // The short, steep triangles along the transition distort screen-space
  // height derivatives. Keep the X3 grain, wear and lighting but use the
  // interpolated road normals directly on this side of the join.
  target.onBeforeCompile = (shader, renderer) => {
    source.material.onBeforeCompile(shader, renderer);
    // The lighting normals deliberately smooth over the grade breaks.
    // Measure the actual face instead. XZ projection contracts one axis by
    // |normal.y|, so fade to isotropic world-space noise before it collapses.
    // Leave X3's flat grain, broad wear and leaf spots in their original frame.
    shader.fragmentShader = shader.fragmentShader
      .replace("normal = pilotBump( normal, ps.height, ps.bump );", "")
      .replace("float med = vnoise2(wp.xz * 26.0);", `$&
  vec3 face = cross(dFdx(wp), dFdy(wp));
  float up = abs(face.y) / max(length(face), 1e-12);
  if (up < 0.95) {
    float flatWeight = smoothstep(0.75, 0.95, up);
    grit = mix(vnoise(wp * 185.0), grit, flatWeight);
    med = mix(vnoise(wp * 26.0), med, flatWeight);
  }`);
  };
  target.customProgramCacheKey = () => "gregorio-x3-asphalt";
}
