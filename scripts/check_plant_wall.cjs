// Headless patrol of Afterlight's four production builds. Run from repo root:
//   node scripts/check_plant_wall.cjs
//   node scripts/check_plant_wall.cjs elena 0.8 > contacts.json
// Full JSON retains review leads including deliberate climbers, internal joins,
// planted wall tops and buried edges. Only confirmed regressions fail the run.
// The walkable sample in the face-normal direction is a potential viewpoint,
// not a visibility test. "extent" is triangle reach, not total intrusion.
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const regions = ["elena", "eva", "jorge", "coast"];
if (!process.argv[2]) {
  // Release the geometry of each build before loading the next.
  for (const region of regions) {
    const result = spawnSync(process.execPath, [__filename, region], {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
    if (result.error) throw result.error;
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.status !== 0) process.exitCode = 1;
    if (!result.stdout) continue;
    const { wallCount, plantCount, contacts, failures } = JSON.parse(result.stdout);
    console.log(region, { wallCount, plantCount, contacts: contacts.length, failures: failures.length });
  }
  return;
}
assert.ok(regions.includes(process.argv[2]), "Select elena, eva, jorge or coast");
const density = Number(process.argv[3] ?? 0.5);
assert.ok([0.5, 0.8, 1].includes(density), "Use foliage density 0.5, 0.8 or 1");
// Build real procedural geometry, including the streamed gardens. Canvas
// painting and downloaded decorative models are intentionally out of scope.
const THREE = require("three");
const fs = require("node:fs");
const { buildSync } = require("esbuild");
const bundle = buildSync({
  stdin: {
    resolveDir: process.cwd(),
    contents: `
    export {buildEva} from "./src/pilot/areas/E2";
    export {buildJorge} from "./src/pilot/areas/J2";
    export {buildCoast} from "./src/pilot/areas/P2";
    export {buildWorld} from "./src/pilot/scene/world";
    export {PRESETS} from "./src/pilot/config";
    export {garden} from "./src/pilot/areas/W1/garden";
    export {buildEvaGarden} from "./src/pilot/areas/W2";
  `,
  },
  bundle: true,
  external: ["three"],
  platform: "node",
  format: "cjs",
  write: false,
  define: { "import.meta.env.BASE_URL": '"/"' },
});
const noop = new Proxy(() => noop, {
  get: (_, k) => (k === "then" ? undefined : k === "data" ? new Uint8Array(1) : noop),
});
globalThis.document = { createElement: () => ({ getContext: () => noop }), createElementNS: () => noop };
globalThis.Path2D = class {};
globalThis.window = { devicePixelRatio: 1, location: { search: "" } };
globalThis.location = window.location;
globalThis.matchMedia = () => ({ matches: true });
globalThis.fetch = async (url) => {
  assert.equal(url, "/map/skeleton.json");
  return new Response(fs.readFileSync("public/map/skeleton.json"));
};
THREE.FileLoader.prototype.load = () => {};
require("three/addons/loaders/GLTFLoader.js").GLTFLoader.prototype.load = (u, ok, prog, bad) =>
  ok({ scene: new THREE.Group() });
const api = {};
new Function("module", "require", bundle.outputFiles[0].text)(api, require);
const { buildWorld, buildEva, buildJorge, buildCoast, PRESETS, garden, buildEvaGarden } = api.exports;
async function run(region, density = 0.5) {
  const scene = new THREE.Scene();
  const world = await { eva: buildEva, jorge: buildJorge, coast: buildCoast, elena: buildWorld }[region](
    scene,
    () => {},
    { ...PRESETS.performance, foliageDensity: density },
  );
  if (region === "elena") world.group.add(garden(world.mats, density), buildEvaGarden(world.mats, density));
  world.group.updateMatrixWorld(true);
  // Material keys distinguish the unnamed E1/D2/X3 batches. L3's
  // individually planted fronts and border sprays do not set mesh names.
  world.group.traverse((m) => {
    if (!m.isMesh) return;
    if (!m.name || /^(E1-|D2-|X3-mesh)$/.test(m.name)) {
      const shader = m.material.customProgramCacheKey?.();
      if (shader && /^(?:painted|stucco|foliagecore|e1-garden|soil|mulch|leaves|x3-foliage|bark|palmbark|trunk)/i.test(shader))
        m.name += shader;
    }
    if (!m.name && region === "coast") {
      const color = m.material.color?.getHex();
      if ([0x43702a, 0xda3583, 0xffc635].includes(color)) m.name = "L3-border";
      else if (m.parent.name === "south-pool-front-planting" && m.geometry.type === "BoxGeometry")
        m.name = "L3-planter";
      else
        for (let o = m.parent; o; o = o.parent)
          if (o.name.startsWith("front-plant:")) {
            m.name = o.name;
            break;
          }
    }
  });
  const walls = new Map(),
    hits = new Map();
  const isWall =
    /rounded-return|wall|stucco|painted|kerb|white|lime|plaster|planter|pier|^\d+UF|^tub$|^return$|^wing$|^edge$|elena-hedge-bed/i;
  const isPlant =
    /front-plant:|L3-border|mulch|Musa-bed|e1-garden|soil|leaves|hedge|shrubs|foliage|earth|^crown$|herbs|blades|yucca|straps|^W1-garden$|^vine$|cactus|bark|trunk/i;
  // Partition vertical faces by metre. Vertices are transformed once per
  // instance. Each triangle straddling the plane by >2 mm is checked against
  // the actual finite wall triangle, excluding the last 12 mm at top and foot.
  const grid = (x, z) => Math.floor(x) * 10000 + Math.floor(z);
  function each(mesh, callback) {
    const {
      attributes: { position },
      index,
    } = mesh.geometry;
    const map = new THREE.Matrix4(),
      points = Array.from({ length: position.count }, () => new THREE.Vector3());
    for (let k = 0; k < (mesh.isInstancedMesh ? mesh.count : 1); k++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(k, map);
        map.premultiply(mesh.matrixWorld);
      } else map.copy(mesh.matrixWorld);
      for (let i = 0; i < position.count; i++) points[i].fromBufferAttribute(position, i).applyMatrix4(map);
      for (let i = 0; i < (index?.count ?? position.count); i += 3) {
        if (index) callback(points[index.getX(i)], points[index.getX(i + 1)], points[index.getX(i + 2)]);
        else callback(points[i], points[i + 1], points[i + 2]);
      }
    }
  }
  let wallCount = 0,
    plantCount = 0;
  world.group.traverse((m) => {
    if (!m.isMesh || !isWall.test(m.name) || m.name === "elena-gate-hedge") return;
    each(m, (a, b, c) => {
      const y0 = Math.min(a.y, b.y, c.y),
        y1 = Math.max(a.y, b.y, c.y);
      if (y1 - y0 < 0.055 || y0 > 3.5) return;
      const tri = new THREE.Triangle(a.clone(), b.clone(), c.clone());
      const n = tri.getNormal(new THREE.Vector3());
      if (n.lengthSq() < 0.95 || Math.abs(n.y) > 0.02) return;
      const rec = { name: m.name, tri, n, y0, y1, dot: n.dot(a) };
      wallCount++;
      const x1 = Math.max(a.x, b.x, c.x),
        z1 = Math.max(a.z, b.z, c.z);
      for (let x = Math.floor(Math.min(a.x, b.x, c.x)); x <= x1; x++) {
        for (let z = Math.floor(Math.min(a.z, b.z, c.z)); z <= z1; z++) {
          const key = grid(x, z);
          if (!walls.has(key)) walls.set(key, []);
          walls.get(key).push(rec);
        }
      }
    });
  });
  const p = new THREE.Vector3();
  world.group.traverse((m) => {
    if (!m.isMesh || !isPlant.test(m.name) || m.name === "elena-hedge-bed" || m.name === "dry-leaves")
      return;
    each(m, (a, b, c) => {
      const y0 = Math.min(a.y, b.y, c.y),
        y1 = Math.max(a.y, b.y, c.y);
      if (y0 > 3.5) return;
      plantCount++;
      const x1 = Math.max(a.x, b.x, c.x),
        z1 = Math.max(a.z, b.z, c.z);
      for (let x = Math.floor(Math.min(a.x, b.x, c.x)); x <= x1; x++) {
        for (let z = Math.floor(Math.min(a.z, b.z, c.z)); z <= z1; z++) {
          const cell = walls.get(grid(x, z));
          if (!cell) continue;
          for (const w of cell) {
            if (w.y1 < y0 + 0.01 || w.y0 > y1 - 0.01) continue;
            const da = w.n.dot(a) - w.dot,
              db = w.n.dot(b) - w.dot,
              dc = w.n.dot(c) - w.dot;
            if (Math.max(da, db, dc) < 0.002 || Math.min(da, db, dc) > -0.002) continue;
            for (const [i, j, u, v] of [
              [a, b, da, db],
              [b, c, db, dc],
              [c, a, dc, da],
            ]) {
              if (u * v >= 0) continue;
              p.lerpVectors(i, j, u / (u - v));
              if (
                Math.floor(p.x) !== x ||
                Math.floor(p.z) !== z ||
                p.y > w.y1 - 0.012 ||
                p.y < w.y0 + 0.012 ||
                !w.tri.containsPoint(p)
              )
                continue;
              // Keep one representative point per metre, plane and mesh pair.
              const key = [
                x,
                z,
                m.name,
                w.name,
                Math.round(w.n.x * 10),
                Math.round(w.n.z * 10),
                Math.round(w.dot * 20),
              ].join(" ");
              if (!hits.has(key)) {
                const front = [0.22, 0.45, 0.9, 1.4].find((r) =>
                  world.walkable(p.x + r * w.n.x, p.z + r * w.n.z),
                );
                hits.set(key, {
                  name: m.name,
                  wall: w.name,
                  count: 0,
                  at: p.toArray().map((r) => +r.toFixed(3)),
                  n: w.n.toArray().map((r) => +r.toFixed(2)),
                  front,
                  extent: 0,
                });
              }
              const h = hits.get(key);
              h.count++;
              h.extent = Math.max(h.extent, +Math.max(da, db, dc).toFixed(3));
              break;
            }
          }
        }
      }
    });
  });
  // A second actual triangle intersection on the reverse face within
  // 35 cm is a useful review signal. It is not proof of visibility.
  const contacts = [...hits.values()].sort((a, b) => b.count - a.count);
  for (const a of contacts) {
    for (const b of contacts) {
      if (a.wall !== b.wall || a.name !== b.name || a.n[0] * b.n[0] + a.n[2] * b.n[2] > -0.985) continue;
      const dx = a.at[0] - b.at[0],
        dz = a.at[2] - b.at[2];
      const along = dx * a.n[2] - dz * a.n[0],
        thickness = dx * a.n[0] + dz * a.n[2];
      if (
        thickness > 0.025 &&
        thickness < 0.35 &&
        Math.abs(along) < 0.4 &&
        Math.abs(a.at[1] - b.at[1]) < 0.4
      ) {
        a.reverse = b.at;
        break;
      }
    }
  }
  assert.ok(wallCount > 0 && plantCount > 0, "Empty patrol");
  const failures = contacts.filter((h) => blocked(region, h));
  console.log(JSON.stringify({ region, density, wallCount, plantCount, contacts, failures }));
  if (failures.length) {
    console.error(region, "Regressions", failures.length, failures.slice(0, 5));
    process.exitCode = 1;
  }
}
function blocked(region, { name, wall, at: [x, y, z] }) {
  if (region === "jorge")
    return (
      (name === "clipped-hedge-leaves-small" &&
        [
          "jorge-gateway-wall",
          "jorge-garden-east-wall",
          "jorge-patio-wall-117",
          "jorge-patio-wall-124",
        ].includes(wall)) ||
      (name === "loose-shrub-leaves-small" && wall === "6263501UF1366S_part1")
    );
  if (region === "coast") return name.startsWith("front-plant:west-gate-hedge-") && wall === "front:6263501UF1366S_part1:white";
  if (region === "eva") {
    // The woody forks and vine sprays share their leaf batches. Their
    // roots may enter the soil, but neither batch should pierce a wall.
    return name === "hedge-leaves" || name === "vine-leaves" ||
      (name === "crown" && wall === "6264501UF1366S_part1");
  }
  if (region === "elena")
    return (
      // The exposed end of the west hedge beside the Middle Pool strelitzia.
      (name === "hedge-leaves" && x > -139 && x < -136 && z > 90 && z < 93) ||
      // First Miguel bay and the west grille on Elena north.
      (name === "blades" && wall === "painted" && x > -168 && x < -164 && z > 79 && z < 84) ||
      (["hedge-leaves", "soil-mounds", "foliage-cores"].includes(name) &&
        wall === "painted" && x > -152.5 && x < -150 && z > 43.5 && z < 45.6) ||
      (name.startsWith("X3-mesh") && name.includes("foliage") && wall === "X3-x3-plaster-clean" &&
        y < 1 && x >= -42 && x <= -36 && z >= 26 && z <= 31) ||
      ((name === "W2-leaves" || name === "W2-earth") && wall === "MP1-west-walls") ||
      (name === "trunks" && wall === "painted" && x > -139 && x < -137 && z > 90 && z < 93) ||
      (name === "palm-trunks" && wall === "stucco" && x > -172 && x < -170 && z > 91 && z < 93) ||
      (name === "X3-meshpalmbark" && wall === "X3-x3-plaster-clean") ||
      (name === "W1-garden" && y < 3 && ["W1-stucco", "painted"].includes(wall)) ||
      (["leaves", "blades", "soil-mounds", "foliage-cores"].includes(name) &&
        wall === "painted" && x >= -170 && x <= -164 && z >= 64 && z <= 69)
    );
  return false;
}
run(process.argv[2], density);
