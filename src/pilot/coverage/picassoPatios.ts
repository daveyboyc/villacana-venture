import { Box3, type BufferGeometry, Color, Group, InstancedMesh, LOD, Matrix4, Mesh, MeshStandardMaterial, type Material, type Object3D, type Scene, type Texture } from "three";
import data from "../../../data/picasso_front_patios.json";
import signData from "../../../data/picasso_entrance_details.json";
import { addPicassoFrontPatioDetails, addPicassoFrontPatios, picassoFrontPatioRings } from "../../picasso-front-patios";
import { clippedHedge, wallClimber } from "../../clipped-plants";
import { addPicassoEntranceDetails } from "../../picasso-entrance-details";
import { photoTexture, plasterMaterial, surfaceTexture } from "../../materials";
import { batchStatic } from "../../static-batch";
import { refine, siteY } from "../../terrain";
import { x3Y } from "../areas/X3/plan";
import { frameFrom, toWorld, type P2 } from "../util/geom";
import { skyFill } from "./picasso";
import { resolveCoverage } from "./registry";

/** Base stands each patio flat, this far above the terrain beside the path. */
const BASE_LIFT = 0.25;
/** X3's own soil lies 0.1 m below x3Y, so a bed just above x3Y covers it and meets the path. */
const BED = 0.035;
/** X3 draws the gatehouse island this far above its asphalt (ground.ts). */
const ISLAND = 0.195;
/** The photographed corner under the CALLE DE PICASSO plinth has its own hedge, door and gate in X3 (X3C). */
const AUTHORED = "picasso-patio-n0a";
/** X3 already draws every wall, coping, pier and closed gate. */
const DRAWN = /-(wall|wall-cap|pier|drain-slot|picket-gate)$/;

/**
 * Base centres each climber on its garden, which on these houses is in front of a window X3 draws. Same wall and
 * plant, on the nearest clear plaster: its two ends in metres along the path. The rest already stand clear.
 */
const CLEAR: Record<string, [number, number]> = {
  "picasso-patio-n1": [19.15, 20.9], "picasso-patio-n2": [26.1, 28], "picasso-patio-m1": [47.25, 49.3],
  "picasso-patio-m2": [53.95, 55.7], "picasso-patio-m3": [64.35, 66.5], "picasso-patio-m4": [67.3, 69.6],
  "picasso-patio-m5": [78.2, 80.1], "picasso-patio-s3": [102.6, 104.6], "picasso-patio-s4": [107.15, 109.2],
};

const patios = data.patios.filter((p) => p.id !== AUTHORED);
const frame = frameFrom(data.frame.origin as P2, [
  data.frame.toward[0] - data.frame.origin[0], data.frame.toward[1] - data.frame.origin[1],
]);
const at = (s: number, o: number) => toWorld(frame, s, -o);

/** Afterlight lights the sky in its own shaders, so draw with owned copies that carry a fill, as houseBlock.ts does. */
function light(root: Object3D, shared: Set<object>) {
  const cached = new Set<Texture | null>([
    photoTexture("plaster"), photoTexture("plaster", true), photoTexture("terracotta"), surfaceTexture("turf"),
  ]);
  for (const texture of cached) if (texture) shared.add(texture);
  shared.add(plasterMaterial("#f7f5ee")).add(plasterMaterial("#f4f1e8"));
  const copies = new Map<Material, Material>();
  root.traverse((o) => {
    if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
    const from = o.material;
    let mat = copies.get(from);
    if (!mat) {
      mat = from.clone();
      mat.onBeforeCompile = skyFill;
      copies.set(from, mat);
    }
    o.material = mat;
  });
}

/**
 * Base builds each hedge as one piece up to 6 m long, which gathers its leaves at the ends and leaves the middle bare.
 * Same run, depth, height and leaf colours, made of the metre-long pieces clippedHedge is meant for.
 */
function hedgeRun(length: number, verge: boolean, seed: number) {
  const run = new Group(), n = Math.max(1, Math.round(length)), piece = length / n;
  for (let i = 0; i < n; i++) {
    const h = clippedHedge({
      length: piece, depth: verge ? 0.42 : 0.62, height: verge ? 0.58 : 0.96, seed: seed + i * 13, clip: 4.5, density: 300,
      leaf: "glossy", leafSize: [0.11, 0.15], greens: ["#2e5324", "#3b652c", "#497534", "#23401c"], inside: "#2b4a22",
    });
    h.position.x = (i + 0.5) * piece - length / 2;
    run.add(h);
  }
  return run;
}

/** Draw all leaves of one shape in a patio with one call. */
function joinLeaves(root: Group) {
  root.updateMatrixWorld(true);
  const sets = new Map<BufferGeometry, InstancedMesh[]>();
  root.traverse((o) => {
    if (o instanceof InstancedMesh) sets.set(o.geometry, [...(sets.get(o.geometry) ?? []), o]);
  });
  const m = new Matrix4(), c = new Color();
  for (const [geometry, from] of sets) {
    const all = new InstancedMesh(geometry, from[0].material, from.reduce((n, o) => n + o.count, 0));
    let k = 0;
    for (const o of from) {
      for (let i = 0; i < o.count; i++, k++) {
        o.getMatrixAt(i, m);
        all.setMatrixAt(k, m.premultiply(o.matrixWorld));
        if (o.instanceColor) o.getColorAt(i, c); else c.set("#ffffff");
        all.setColorAt(k, c);
      }
      o.removeFromParent();
      o.dispose();
    }
    all.castShadow = all.receiveShadow = true;
    all.name = root.name + "-leaves";
    all.computeBoundingSphere();
    root.add(all);
  }
}

/** Release what is not kept, so Base's repeated fittings do not leak at each region change. */
function drop(o: Object3D) {
  o.removeFromParent();
  o.traverse((m) => { if (m instanceof Mesh) m.geometry.dispose(); });
}

function record(id: string, source: string, confidence: "estimated" | "inferred", evidence: string[], parts: Object3D[], solid: string[] = []) {
  const [r] = resolveCoverage([{
    sourceId: id, source, confidence, evidence, access: "private",
    parts: [...new Set(parts.map((o) => o.name))].map((name) => ({ id: name, collision: solid.includes(name) })),
  }]);
  for (const o of parts) Object.assign(o.userData, {
    sourceId: r.sourceId, partId: o.name, owner: r.owner, source: r.source, confidence: r.confidence, evidence: r.evidence,
  });
}

/** Everything behind the walls of Calle de Picasso's front patios (IMG_3196): beds, paving, benches, hedges, furniture. */
export function buildPicassoPatios(stage: Scene, solids: P2[][], shared: Set<object>) {
  const base = new Group();
  addPicassoFrontPatios(base as unknown as Scene);
  addPicassoFrontPatioDetails(base);
  const parts = base.children.flatMap((g) => g.children.slice());
  const flat = new Matrix4();
  for (const p of patios) {
    const own = parts.filter((o) => o.name.startsWith(p.id + "-") && !DRAWN.test(o.name));
    if (!own.length) throw Error("Missing patio " + p.id);
    const beds = new Group(), fittings = new Group();
    beds.name = p.id;
    fittings.name = p.id + "-fittings";
    const [mx, mz] = at((p.s0 + p.s1) / 2, -0.9);
    const level = siteY(mx, mz) + BASE_LIFT;
    for (const o of own) {
      const lift = o.position.y - level;
      if (o instanceof Mesh && o.position.x === 0 && o.position.z === 0) {
        // Beds and paving: Base's outline, laid on the slope like the path and walls around it.
        const sheet = o.geometry;
        o.geometry = refine(sheet, x3Y, flat);
        if (o.geometry !== sheet) sheet.dispose();
        o.geometry.computeVertexNormals();
        o.position.y = lift + BED;
        beds.add(o);
        continue;
      }
      const clear = o.name.endsWith("-climber") && CLEAR[p.id];
      if (clear) {
        const length = clear[1] - clear[0], plant = wallClimber({
          length, height: 2.1, depth: 0.32, seed: 7100 + Math.round(p.s0 * 10), flowers: Math.round(34 * length / 3),
          flowerColour: p.climber === "bougainvillea" ? "#c92b6b" : undefined,
        });
        o.children.slice().forEach(drop);
        o.add(...plant.children.slice());
        [o.position.x, o.position.z] = at(clear[1], p.oBack + 0.06);
      }
      const { x, z } = o.position;
      o.position.y = x3Y(x, z) + lift + BED;
      if (/-hedge-\d+$/.test(o.name)) {
        // A run follows the falling wall in front of it.
        const d = 0.5;
        o.rotation.z = Math.atan2(x3Y(x + frame.ax * d, z + frame.az * d) - x3Y(x - frame.ax * d, z - frame.az * d), 2 * d);
        const hull = o.children.find((h): h is Mesh => h instanceof Mesh && !(h instanceof InstancedMesh))!;
        hull.geometry.computeBoundingBox();
        const { min, max } = hull.geometry.boundingBox!;
        const run = hedgeRun((max.x - min.x) / 1.12, p.kind === "verge", 7100 + Math.round(p.s0 * 10) + fittings.children.length);
        o.children.slice().forEach(drop);
        o.add(run);
      }
      if (o.name.endsWith("-lantern") && "gate" in p && p.gate) {
        // Stand it on the pier X3 draws, at the opening's edge.
        const near = p.gate.map((s) => at(s, p.oFront)).sort((a, b) => Math.hypot(a[0] - x, a[1] - z) - Math.hypot(b[0] - x, b[1] - z))[0];
        o.position.set(near[0], x3Y(...near) + 1.1, near[1]);
      }
      (/-bench-(seat|back)$/.test(o.name) ? beds : fittings).add(o);
    }
    record(p.id, "data/picasso_front_patios.json", "inferred", ["IMG_3196"], own, own.filter((o) => /-bench-/.test(o.name)).map((o) => o.name));
    joinLeaves(fittings);
    light(beds, shared);
    light(fittings, shared);
    batchStatic(beds);
    batchStatic(fittings);
    stage.add(beds);
    const lod = new LOD();
    new Box3().setFromObject(fittings).getCenter(lod.position);
    fittings.position.sub(lod.position);
    lod.addLevel(fittings, 0);
    lod.addLevel(new Group(), 60);
    stage.add(lod);
  }
  parts.filter((o) => !o.userData.partId).forEach(drop);

  // Walls and benches at Base's footprints, and every gate leaf X3 draws shut.
  solids.push(...picassoFrontPatioRings() as P2[][]);
  for (const p of data.patios) {
    if (!("gate" in p) || !p.gate) continue;
    const [a, b] = p.gate;
    solids.push([at(a, p.oFront), at(b, p.oFront), at(b, p.oFront - data.wall.thickness), at(a, p.oFront - data.wall.thickness)]);
  }
}

/** The STOP, beach, no-entry and dead-end signs and the community board at the north entrance. */
export function buildPicassoSigns(stage: Scene, solids: P2[][], shared: Set<object>) {
  const built = new Group();
  const wanted = signData.signs;
  addPicassoEntranceDetails(built as unknown as Scene, (x, z) => wanted.some((s) => s.at[0] === x && s.at[1] === z));
  const root = built.children[0];
  const signs = new Group();
  signs.name = "picasso-entrance-signs";
  for (const s of wanted) {
    const sign = root.getObjectByName(s.id);
    if (!sign) throw Error("Missing sign " + s.id);
    const [x, z] = s.at;
    sign.position.y = x3Y(x, z) + (s.kind === "dead-end" ? 0 : ISLAND);
    signs.add(sign);
    record(s.id, "data/picasso_entrance_details.json", "estimated", signData.evidence, [sign], [s.id]);
    const l = Math.hypot(s.face[0], s.face[1]), fx = s.face[0] / l, fz = s.face[1] / l;
    const half = s.kind === "board" ? s.size * 0.38 + 0.12 : 0.12;
    solids.push([[-half, -0.12], [half, -0.12], [half, 0.12], [-half, 0.12]].map(([a, c]) => [x + fz * a + fx * c, z - fx * a + fz * c]));
  }
  root.children.slice().forEach(drop);
  light(signs, shared);
  stage.add(signs);
}
