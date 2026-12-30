import * as THREE from "three";
import { inAlbertoPorch } from "./alberto-passage";
import { addReusableProps, type PropPlace } from "./assets/props-kit";
import { BARRAKA_BUILDING, barrakaLowerHead, barrakaWallHeight } from "./barraka-facade";
import { roadHeight } from "./boundaries";
import { inCervantesWallReview } from "./cervantes-walls";
import { daliStripPropLift } from "./dali-strip-levels";
import { inDaliThreshold } from "./dali-threshold";
import { inElenaWalkway, openElenaWalkwayWalls } from "./elena-walkway";
import { centroid, pointInRing } from "./geom";
import { atJorgeGatewayReturn, inJorgePlainFront, inJorgePlainWall } from "./jorge-lane";
import { lanternPost } from "./lantern-post";
import { inLawnPlainFront, PLAIN_LAWN_BUILDINGS } from "./main-pool-lawn";
import { photoMetres, photoTexture, plasterMaterial, standardMaterial, surfaceTexture } from "./materials";
import { hash2d as hash, shapeOf } from "./mesh-kit";
import { inLaneFrontageBand, replacesLaneGroundOpening } from "./middle-pool-lane-frontages";
import { inPhotographedFrontage } from "./north-pool-frontages";
import { inNorthWestCanopy } from "./north-west-canopies";
import { bareGardenWall, plainForOpenings, plainForPorches } from "./plain-fronts";
import { addPoolFittings, type FittingPlace, type PoolFitting } from "./pool-kit";
import { LOWER_POOL_Y, lowerPoolRing, POOL_TERRACE_ID, poolTerraceRing } from "./pool-levels";
import { raisedTerraceGroundOffset } from "./raised-terraces";
import { restaurantShell, restaurantWallHeight } from "./restaurant-interiors";
import { routeClearance, type ProtectedRoute } from "./route-clearance";
import type { Seaside } from "./seaside";
import { SILVIA_CANOPY, SILVIA_HOST, silviaCloseCamera, silviaGroundParts } from "./silvia-map";
import { inSouthPoolPassage, SOUTH_POOL_HOST, southPoolGroundParts, southPoolUpperParts } from "./south-pool-passage";
import { addSprites, SPRITE_SIZE, type SpriteKind, type SpritePlacement } from "./sprites";
import type { BoundaryReference, Skeleton, SkeletonBuilding, Vec2 } from "./types";
import { nearestWall, poolSteps } from "./water";

const WALL = "#ffffff";
const ROOF_GREY = "#d9d5cc";
const SHUTTER = "#7a4a2a";
/** The houses either side of the Calle Elena walkway: its entrance bays and windows go into their walls. */
const ELENA_WALKWAY_HOUSES = new Set(["6265201UF1366N_part3", "6265201UF1366N_part4"]);
/** Clear height under a covered walk-through. */
const PASSAGE_HEADROOM = 2.6;

export function nearRing(x: number, z: number, ring: Vec2[], margin: number): boolean {
  if (pointInRing(x, z, ring)) return true;
  return ring.some((p) => Math.hypot(p[0] - x, p[1] - z) < margin);
}

export function findSpawn(centre: { x: number; z: number }, pool: Vec2[], buildings: SkeletonBuilding[], pools: Vec2[][]): Vec2 {
  for (let r = 7; r < 30; r += 1.5) {
    for (let a = Math.PI; a < Math.PI * 3; a += Math.PI / 8) {
      const x = centre.x + Math.sin(a) * r;
      const z = centre.z + Math.cos(a) * r;
      if (pointInRing(x, z, pool) || pools.some((ring) => pointInRing(x, z, ring))) continue;
      if (buildings.some((b) => nearRing(x, z, b.ring, 1.5))) continue;
      return [x, z];
    }
  }
  return [centre.x, centre.z];
}

export function addBuildings(
  scene: THREE.Scene,
  buildings: SkeletonBuilding[],
  floorHeight: number,
  opts: { seaside?: Seaside; silviaDatum: { x: number; z: number } },
): void {
  const { seaside, silviaDatum } = opts;
  const wall = plasterMaterial(WALL);
  const grey = standardMaterial({ color: ROOF_GREY, roughness: 0.95 });
  // Roof terraces are tiled in terracotta; extrusion caps carry UVs in metres.
  const terrace = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 0.9 });
  for (const b of buildings) {
    if (b.notStanding) continue; // registry outline only: the aerial shows open paseo and sand there (issue #41)
    const c = centroid(b.ring);
    // A zero-storey enclosure is not evidence of a solid house or measured walls.
    const height = b.id === BARRAKA_BUILDING ? barrakaWallHeight : b.floors > 0 ? b.floors * floorHeight : 0.035;
    // A covered walk-through is only the storey above; the lane runs under it.
    const lift = b.id === SILVIA_HOST ? 3.35 : b.id === SILVIA_CANOPY ? 2.98 : b.passage ? PASSAGE_HEADROOM : 0;
    // The plain kiosk on the main-pool lawn has a pale flat roof on the aerial, not a tiled terrace.
    const cap = PLAIN_LAWN_BUILDINGS.has(b.id) ? grey : b.floors === 0 || hash(c.x, c.z) < 0.22 ? terrace : grey;
    if (b.id === SOUTH_POOL_HOST) {
      const base: Vec2 = [c.x, c.z];
      const storey = (part: { ring: Vec2[]; holes: Vec2[][] }, y: number, depth: number, name: string) => {
        const geo = new THREE.ExtrudeGeometry(shapeOf(part.ring, part.holes), { depth, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, [cap, wall]);
        mesh.position.y = y; mesh.castShadow = mesh.receiveShadow = true;
        mesh.userData.base = base; mesh.userData.structural = true; mesh.name = name;
        scene.add(mesh);
      };
      for (const part of southPoolGroundParts(b, [{ ring: b.ring, holes: b.holes ?? [] }])) storey(part, 0, floorHeight, "south-pool-passage-ground");
      for (const part of southPoolUpperParts(b)) storey(part, floorHeight, Math.max(floorHeight, height - floorHeight), "south-pool-passage-upper");
      const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x, z]) => new THREE.Vector3(x, height + 0.012, z))), new THREE.LineBasicMaterial({ color: "#59564e" }));
      outline.userData.base = base; scene.add(outline);
      continue;
    }
    const shell = restaurantShell(b.id);
    if (shell && b.floors > 0) {
      const base: Vec2 = [c.x, c.z];
      const y0 = pointInRing(c.x, c.z, lowerPoolRing) ? LOWER_POOL_Y : seaside?.inZone(c.x, c.z) ? seaside.y(c.x, c.z) : 0;
      shell.parts.forEach((part, pi) => {
        const geo = new THREE.ExtrudeGeometry(shapeOf(part.ring, part.holes), { depth: restaurantWallHeight, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, [cap, wall]);
        mesh.position.y = y0; mesh.castShadow = mesh.receiveShadow = true;
        mesh.userData.base = base; mesh.userData.structural = true;
        mesh.name = pi === 0 ? `building:${b.id}` : `building-wall:${b.id}`;
        scene.add(mesh);
      });
      const roofGeo = new THREE.ExtrudeGeometry(shapeOf(b.ring, b.holes), { depth: Math.max(0.12, height - restaurantWallHeight), bevelEnabled: false });
      roofGeo.rotateX(-Math.PI / 2);
      const roof = new THREE.Mesh(roofGeo, [cap, wall]);
      roof.position.y = y0 + restaurantWallHeight; roof.castShadow = roof.receiveShadow = true;
      roof.userData.base = base; roof.userData.structural = true; roof.name = `building-roof:${b.id}`;
      scene.add(roof);
      const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x, z]) => new THREE.Vector3(x, height + 0.012, z))), new THREE.LineBasicMaterial({ color: "#59564e" }));
      outline.position.y = y0; outline.userData.base = base; scene.add(outline);
      continue;
    }
    // Barraka's white mass is only the upper storey. The glazed lower restaurant is drawn with the facade.
    const skirt = b.id === BARRAKA_BUILDING ? barrakaLowerHead : 0;
    const geometry = new THREE.ExtrudeGeometry(shapeOf(b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring, b.holes), { depth: height - lift - skirt, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    if (ELENA_WALKWAY_HOUSES.has(b.id)) openElenaWalkwayWalls(geometry, [c.x, c.z]);
    const mesh = new THREE.Mesh(geometry, b.id === BARRAKA_BUILDING ? [wall, wall] : [cap, wall]);
    mesh.position.y = lift;
    if (b.id === POOL_TERRACE_ID) { mesh.position.y = LOWER_POOL_Y; mesh.userData.referenceSurface = true; }
    // A building on the lowered lawn stands on it.
    else if (pointInRing(c.x, c.z, lowerPoolRing)) mesh.position.y = LOWER_POOL_Y;
    // A building out on the sand stands at the beach's height.
    else if (seaside?.inZone(c.x, c.z)) mesh.position.y = seaside.y(c.x, c.z);
    if (skirt) mesh.position.y += skirt;
    mesh.castShadow = mesh.receiveShadow = true;
    // A house keeps one floor level: the ground height at its middle (the tunnel's host, on its lane).
    const base: Vec2 = b.id === SILVIA_HOST ? [silviaDatum.x, silviaDatum.z] : [c.x, c.z];
    mesh.userData.base = base;
    // The beach height is already in position.y. Adding the survey height as well
    // buried Barraka about 2.1 m, so the white storey sat on the sand.
    if (b.id === BARRAKA_BUILDING) mesh.userData.noDrape = true;
    mesh.name = `building:${b.id}`; mesh.userData.structural = true;
    scene.add(mesh);
    if (b.id === SILVIA_HOST) {
      for (const part of silviaGroundParts(b)) {
        const lowerGeo = new THREE.ExtrudeGeometry(shapeOf(part.ring, part.holes), { depth: 3.35, bevelEnabled: false }); lowerGeo.rotateX(-Math.PI / 2);
        const lower = new THREE.Mesh(lowerGeo, [cap, wall]); lower.castShadow = lower.receiveShadow = true; lower.userData.base = base; lower.userData.structural = true; lower.name = "silvia-host-ground"; scene.add(lower);
      }
    }
    const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x, z]) => new THREE.Vector3(x, height - skirt + 0.012, z))), new THREE.LineBasicMaterial({ color: b.floors > 0 ? "#59564e" : "#936347" }));
    outline.position.y = mesh.position.y - lift; outline.userData.base = base;
    if (b.id === BARRAKA_BUILDING) outline.userData.noDrape = true;
    scene.add(outline);
  }
}

export function addShutters(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number, kitWalls: Set<string>): void {
  const houses = buildings.filter((b) => b.floors > 0);
  const windows: THREE.Matrix4[] = [];
  const doors: THREE.Matrix4[] = [];
  const surrounds: THREE.Matrix4[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (const b of houses) {
    const ring = b.ring;
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i];
      const [bx, bz] = ring[(i + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < 2.6 || kitWalls.has(`${b.id}:${i}`) || PLAIN_LAWN_BUILDINGS.has(b.id)) continue;
      let nx = (bz - az) / length;
      let nz = -(bx - ax) / length;
      const mx = (ax + bx) / 2;
      const mz = (az + bz) / 2;
      if (pointInRing(mx + nx * 0.3, mz + nz * 0.3, ring)) {
        nx = -nx;
        nz = -nz;
      }
      if (plainForOpenings(mx, mz, nx, nz)) continue; // photo-plain faces (data/plain_fronts.json)
      const count = Math.max(1, Math.floor(length / 3.1));
      const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(nx, nz));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const x = ax + (bx - ax) * t + nx * 0.04;
        const z = az + (bz - az) * t + nz * 0.04;
        // A wall shared with the next house has no openings.
        if (houses.some((o) => o !== b && pointInRing(x + nx * 0.5, z + nz * 0.5, o.ring))) continue;
        if (inAlbertoPorch(x + nx * 0.3, z + nz * 0.3)) continue; // the porch's own back wall: plaque and hatch in src/alberto-passage.ts
        if (inSouthPoolPassage(x, z)) continue; // the Jorge passage mouths keep their own arches
        if (inJorgePlainWall(x, z)) continue; // plain garden walls west of Calle Guillermo (IMG_2773)
        for (let f = 0; f < b.floors; f++) {
          if (b.id === SILVIA_HOST && f === 0 && silviaCloseCamera(x, z)) continue;
          if (f === 0 && atJorgeGatewayReturn(x, z)) continue;
          if (f === 0 && (replacesLaneGroundOpening(x, z) || inElenaWalkway(x, z))) continue; // the walkway's own doors are in src/elena-walkway.ts
          const door = f === 0 && hash(x, z) < 0.3;
          const y = f * floorHeight + (door ? 1.05 : 1.3);
          (door ? doors : windows).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), turn, new THREE.Vector3(1, 1, 1)));
          // A white moulding over each opening, and a sill under the windows.
          const head = y + (door ? 1.05 : 0.9) + 0.14;
          surrounds.push(new THREE.Matrix4().compose(new THREE.Vector3(x + nx * 0.05, head, z + nz * 0.05), turn, new THREE.Vector3(1.5, 0.16, 0.16)));
          if (!door) surrounds.push(new THREE.Matrix4().compose(new THREE.Vector3(x + nx * 0.05, y - 0.95, z + nz * 0.05), turn, new THREE.Vector3(1.35, 0.1, 0.2)));
        }
      }
    }
  }
  const material = new THREE.MeshStandardMaterial({ map: slatTexture(), roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.5 });
  const place = (geometry: THREE.PlaneGeometry, list: THREE.Matrix4[]) => {
    const mesh = new THREE.InstancedMesh(geometry, material, list.length);
    list.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    scene.add(mesh);
  };
  place(new THREE.PlaneGeometry(1.15, 1.8), windows);
  place(new THREE.PlaneGeometry(1.15, 2.1), doors);
  const mouldings = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), standardMaterial({ color: WALL, roughness: 0.9 }), surrounds.length);
  surrounds.forEach((matrix, i) => mouldings.setMatrixAt(i, matrix));
  mouldings.castShadow = true;
  scene.add(mouldings);
}

/** Low white garden walls round the lawn, with hedges growing over them in places. */
export function addGardenWalls(scene: THREE.Scene, walls: Vec2[], reference?: BoundaryReference): void {
  // A continuous wall: a straight run between each pair of neighbouring points,
  // with a slim round joint at each point so curves stay smooth.
  const m = new THREE.Matrix4();
  const still = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const material = standardMaterial({ color: WALL, roughness: 0.95 });
  const runs: THREE.Matrix4[] = [];
  for (let i = 0; i < walls.length; i++) {
    for (let j = i + 1; j < walls.length; j++) {
      const dx = walls[j][0] - walls[i][0], dz = walls[j][1] - walls[i][1];
      const length = Math.hypot(dx, dz);
      if (length > 0.8) continue;
      const turn = new THREE.Quaternion().setFromAxisAngle(up, -Math.atan2(dz, dx));
      runs.push(new THREE.Matrix4().compose(new THREE.Vector3(walls[i][0] + dx / 2, 0.5, walls[i][1] + dz / 2), turn, new THREE.Vector3(length, 1, 0.34)));
    }
  }
  const lengths = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, runs.length);
  runs.forEach((matrix, i) => lengths.setMatrixAt(i, matrix));
  const blocks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.17, 1.0, 10), material, walls.length);
  walls.forEach(([x, z], i) => {
    m.compose(new THREE.Vector3(x, 0.5, z), still, new THREE.Vector3(1, 1, 1));
    blocks.setMatrixAt(i, m);
  });
  blocks.castShadow = blocks.receiveShadow = lengths.castShadow = lengths.receiveShadow = true;
  scene.add(blocks, lengths);

  // Hedges come in runs: a few metres of hedge, then bare wall.
  const hedged = walls.filter(([x, z]) => hash(Math.floor(x / 4), Math.floor(z / 4)) < 0.5 && !bareGardenWall(x, z) && !reference?.roads.some((road) => road.surface === "terracotta" && roadHeight(road, x, z).distance < road.width / 2 + 1.5));
  const place = ([x, z]: Vec2): SpritePlacement => ({ x, y: 0.55, z, scale: 0.9 + hash(x, z) * 0.3 });
  const flowering = (p: Vec2) => hash(Math.floor(p[0] / 8), Math.floor(p[1] / 8)) < 0.5;
  addSprites(scene, "hibiscus_hedge", hedged.filter(flowering).map(place));
  addSprites(scene, "hedge", hedged.filter((p) => !flowering(p)).map(place));
}

/** Photo barrel tiles on a unit box scaled to width by depth, the columns running down the slope. */
function porchTiles(width: number, depth: number): THREE.MeshStandardMaterial {
  const scaled = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(width / photoMetres("roof-tiles"), depth / photoMetres("roof-tiles")); return c; };
  return new THREE.MeshStandardMaterial({ map: scaled(photoTexture("roof-tiles")), normalMap: scaled(photoTexture("roof-tiles", true)), roughness: 0.9 });
}

/**
 * Front porches on walls that face open ground: a clay-tiled
 * lean-to roof, and on two-storey houses a balcony: wooden under that roof,
 * or a plain wrought-iron one. `dress` limits which houses get them; `buildings` still says what is in the way.
 */
export function addPorches(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number, dress = buildings, authored?: ReadonlySet<string>): void {
  const protectedRoutesForPorches = (scene.userData.protectedRoutes ?? []) as ProtectedRoute[];
  const houses = buildings.filter((b) => b.floors > 0);
  const blocked = (x: number, z: number) => houses.some((o) => pointInRing(x, z, o.ring));
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3(1, 0, 0);
  const parts: Record<"white" | "tile" | "wood" | "iron" | "canvas", THREE.Matrix4[]> = { white: [], tile: [], wood: [], iron: [], canvas: [] };
  const climbers: SpritePlacement[] = [];
  const WIDTH = 3.4;
  const DEPTH = 1.5;

  for (const b of dress) {
    if (b.floors <= 0 || PLAIN_LAWN_BUILDINGS.has(b.id)) continue; // the plain kiosk on the main-pool lawn
    const ring = b.ring;
    for (let i = 0; i < ring.length; i++) {
      if (authored?.has(`${b.id}:${i}`)) continue;
      const [ax, az] = ring[i];
      const [bx, bz] = ring[(i + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < WIDTH + 0.6) continue;
      if (inCervantesWallReview((ax + bx) / 2, (az + bz) / 2) || inDaliThreshold((ax + bx) / 2, (az + bz) / 2)) continue;
      const tx = (bx - ax) / length;
      const tz = (bz - az) / length;
      let nx = tz;
      let nz = -tx;
      if (pointInRing((ax + bx) / 2 + nx * 0.3, (az + bz) / 2 + nz * 0.3, ring)) {
        nx = -nx;
        nz = -nz;
      }
      const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(nx, nz));
      const count = Math.floor(length / (WIDTH + 1.6)) || 1;
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        if (b.id === SILVIA_HOST && silviaCloseCamera(x, z)) continue;
        if (inSouthPoolPassage(x, z)) continue;
        if (inJorgePlainFront(x, z) || inJorgePlainWall(x, z)) continue;
        if (inLaneFrontageBand(x, z)) continue;
        if (inLawnPlainFront(x, z, nz)) continue;
        if (plainForPorches(x, z, nx, nz)) continue; // photo-plain faces (data/plain_fronts.json)
        if (inNorthWestCanopy(x + nx * 1.3, z + nz * 1.3, WIDTH / 2)) continue;
        if (!routeClearance(protectedRoutesForPorches, x + nx * 1.3, z + nz * 1.3, WIDTH / 2)) continue;
        // Only where the house looks out over a lane or garden.
        if ([1, 2.5, 4.5].some((d) => blocked(x + nx * d, z + nz * d))) continue;
        // A box given in porch space: across the wall, up, and out from it.
        const box = (list: THREE.Matrix4[], across: number, y: number, out: number, sx: number, sy: number, sz: number, tilt = 0) => {
          const q = tilt ? turn.clone().multiply(new THREE.Quaternion().setFromAxisAngle(side, tilt)) : turn;
          const p = new THREE.Vector3(x + tx * across + nx * out, y, z + tz * across + nz * out);
          list.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(sx, sy, sz)));
        };
        const top = Math.min(b.floors, 2) * floorHeight - 0.35;
        // Half the balconies are wooden with a little tiled roof; the rest are plain iron.
        const wooden = b.floors < 2 || hash(x * 3.1, z * 1.7) < 0.5;
        if (wooden) {
          box(parts.tile, 0, top - 0.22, DEPTH / 2 + 0.1, WIDTH + 0.3, 0.12, DEPTH + 0.5, 0.3);
        }
        if (!wooden) {
          // Plain fronts get a patio: sometimes an awning and a climber.
          const pick = hash(x * 0.7, z * 2.3), photographed = inPhotographedFrontage(x, z, nx, nz);
          if (pick < 0.45 && !photographed) box(parts.canvas, 0, 2.55, 1.0, WIDTH, 0.05, 2.1, 0.32);
          if (pick > 0.6 && !photographed) climbers.push({ x: x + tx * (WIDTH / 2) + nx * 0.25, y: 1.2, z: z + tz * (WIDTH / 2) + nz * 0.25 });
        }
        if (b.floors >= 2) {
          const rail = wooden ? parts.wood : parts.iron;
          const bar = wooden ? 0.07 : 0.03;
          const depth = wooden ? DEPTH : 0.7;
          box(parts.white, 0, floorHeight - 0.08, depth / 2, WIDTH, 0.16, depth);
          box(rail, 0, floorHeight + 0.95, depth - 0.05, WIDTH, bar + 0.02, bar + 0.02);
          for (let r = -6; r <= 6; r++) box(rail, (r * WIDTH) / 13, floorHeight + 0.5, depth - 0.05, bar, 0.9, bar);
          if (wooden) {
            for (const edge of [-WIDTH / 2 + 0.1, WIDTH / 2 - 0.1]) {
              box(parts.wood, edge, floorHeight + (top - floorHeight - 0.5) / 2, DEPTH - 0.1, 0.12, top - floorHeight - 0.5, 0.12);
            }
          }
        }
      }
    }
  }
  addSprites(scene, "bougainvillea", climbers);
  const colours = { white: WALL, tile: "#b9663f", wood: SHUTTER, iron: "#1d1b1a", canvas: "#efe6d2" };
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const key of ["white", "tile", "wood", "iron", "canvas"] as const) {
    const mesh = new THREE.InstancedMesh(unit, key === "tile" ? porchTiles(WIDTH + 0.3, DEPTH + 0.5) : standardMaterial({ color: colours[key], roughness: 0.9 }), parts[key].length);
    parts[key].forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.castShadow = key === "white" || key === "tile" || key === "canvas";
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
}

/** Brown wooden Persian-blind slats in an arched frame. */
function slatTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 112;
  const g = c.getContext("2d")!;
  // An arched opening: everything outside the arch stays see-through.
  g.beginPath();
  g.moveTo(2, 110);
  g.lineTo(2, 30);
  g.quadraticCurveTo(2, 2, 32, 2);
  g.quadraticCurveTo(62, 2, 62, 30);
  g.lineTo(62, 110);
  g.closePath();
  g.fillStyle = "#4a2a14";
  g.fill();
  g.clip();
  g.fillStyle = SHUTTER;
  g.fillRect(5, 5, 54, 104);
  g.fillStyle = "#5b3519";
  for (let y = 8; y < 108; y += 6) g.fillRect(5, y, 54, 2);
  g.fillStyle = "#4a2a14";
  g.fillRect(31, 2, 2, 108);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Hand-placed things from the skeleton, each drawn according to its kind. */
export function addProps(
  scene: THREE.Scene,
  poolRings: Vec2[][],
  props: Skeleton["props"],
  opts: { groundY: (x: number, z: number) => number; trunkClearance: number },
): void {
  const { groundY, trunkClearance } = opts;
  const white = plasterMaterial(WALL);
  const steel = standardMaterial({ color: "#c9d1d6", roughness: 0.25, metalness: 0.8 });
  const canvas = standardMaterial({ color: "#efe6d2", roughness: 0.9 });
  const mesh = standardMaterial({ color: "#6f6a64", roughness: 0.8 });
  const blueLounger = standardMaterial({ color: "#4096d2", roughness: 0.8 });
  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const fittings: Partial<Record<PoolFitting, FittingPlace[]>> = {};
  const parasols: PropPlace[] = [];
  const sunLoungers: PropPlace[] = [];
  const blueLoungers: PropPlace[] = [];
  const plantPots: PropPlace[] = [];
  const add = (m: THREE.Mesh, x: number, y: number, z: number) => {
    m.position.set(x, y + groundY(x, z), z);
    m.castShadow = true;
    scene.add(m);
    return m;
  };
  for (const p of props) {
    if (p.ownModel) continue;
    switch (p.kind) {
      case "pool_steps": {
        // Straight steps square to the nearest wall, or curved along it where the entry says
        // so (data/objects.json); round ones only if no wall is close.
        const steps = poolSteps(p.x, p.z, poolRings, p.steps);
        if (steps) {
          for (const m of steps.meshes) add(m, steps.at[0], 0, steps.at[1]);
          for (const r of steps.rails) (fittings["step-rail"] ??= []).push({ x: r.at[0], y: groundY(r.at[0], r.at[1]), z: r.at[1], turn: Math.atan2(r.n[0], r.n[1]) });
        } else for (let i = 0; i < 3; i++) add(new THREE.Mesh(new THREE.CylinderGeometry(1.5 - i * 0.4, 1.5 - i * 0.4, 0.3, 20), white), p.x, -0.95 + i * 0.3, p.z);
        break;
      }
      case "pool_ladder": {
        // The Blender ladder (or the step handrail where the entry says so), on the wall
        // where it is within a metre, facing into the pool.
        const wall = nearestWall(p.x, p.z, poolRings);
        const [x, z] = wall && wall.d <= 1 ? wall.q : [p.x, p.z];
        (fittings[p.fitting ?? "ladder"] ??= []).push({ x, y: groundY(x, z), z, turn: wall ? Math.atan2(wall.n[0], wall.n[1]) : 0 });
        break;
      }
      case "pump_box": {
        // White plant-room enclosure with overhanging lid and front-only louvres (public/models/pool/pump-box.glb).
        (fittings["pump-box"] ??= []).push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "life_ring": {
        // The ring hangs on its post facing the nearest pool.
        const wall = nearestWall(p.x, p.z, poolRings), d = wall ? Math.hypot(wall.q[0] - p.x, wall.q[1] - p.z) : 0;
        (fittings["life-ring"] ??= []).push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: wall && d > 0.01 ? Math.atan2(wall.q[0] - p.x, wall.q[1] - p.z) : 0 });
        break;
      }
      case "parasol": {
        parasols.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "blue_sun_lounger": {
        blueLoungers.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "sun_lounger": {
        sunLoungers.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "bench": {
        add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 0.6), white), p.x, 0.22, p.z);
        add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 0.18), white), p.x, 0.75, p.z - 0.3);
        break;
      }
      case "lamp_post": {
        const post = lanternPost();
        post.position.set(p.x, groundY(p.x, p.z), p.z);
        scene.add(post);
        break;
      }
      case "plant_pot": {
        plantPots.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180, scale: p.scale, potOnly: p.potOnly });
        if (!p.potOnly && matchMedia("(max-width:700px), (max-height:500px)").matches) {
          (sprites.oleander ??= []).push({ x: p.x, y: 0.45, z: p.z, scale: 0.6 });
        }
        break;
      }
      case "monkey_puzzle":
        (sprites.norfolk_pine ??= []).push({ x: p.x, z: p.z });
        break;
      case "passage":
      case "gate":
      case "sign":
        // Shown on the master map; not yet built in 3D.
        break;
      default:
        if (p.kind in SPRITE_SIZE) (sprites[p.kind as SpriteKind] ??= []).push({ x: p.x, z: p.z, ...(p.onTerrace ? { y: raisedTerraceGroundOffset(p.x, p.z) } : {}), ...(p.turn !== undefined ? { yaw: (p.turn * Math.PI) / 180 } : {}), ...(p.canopyOverhangs ? { clearance: trunkClearance } : {}) });
    }
  }
  for (const [kind, places] of Object.entries(fittings)) addPoolFittings(scene, kind as PoolFitting, places, steel);
  addReusableProps(scene, "parasol", "/models/props/parasol.glb", parasols, canvas, "prop:parasol");
  addReusableProps(scene, "sun_lounger", "/models/props/sun-lounger.glb", sunLoungers, mesh, "prop:sun_lounger", { sling: "#767068" });
  addReusableProps(scene, "sun_lounger", "/models/props/sun-lounger.glb", blueLoungers, blueLounger, "prop:blue_sun_lounger", { sling: "#2d5694" });
  addReusableProps(scene, "plant_pot", "/models/props/terracotta-pot.glb", plantPots, standardMaterial({ color: "#a65c3e", roughness: 0.9 }), "prop:plant_pot");
  for (const [kind, places] of Object.entries(sprites)) addSprites(scene, kind as SpriteKind, places.map((p) => ({ ...p, y: (p.y ?? 0) + groundY(p.x, p.z) + daliStripPropLift(p.x, p.z) })));
}

/** Upright black bars in a frame, see-through between them. */
function ironTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#1d1b1a";
  g.lineWidth = 5;
  g.strokeRect(3, 3, 58, 122);
  g.lineWidth = 3;
  for (let x = 13; x < 60; x += 9.5) {
    g.beginPath();
    g.moveTo(x, 3);
    g.lineTo(x, 125);
    g.stroke();
  }
  g.strokeRect(3, 60, 58, 1);
  return new THREE.CanvasTexture(c);
}

/** An arched white gateway with an iron gate at each gap in the garden walls. */
export function addGardenGates(scene: THREE.Scene, gates: Vec2[], walls: Vec2[]): void {
  const white = standardMaterial({ color: WALL, roughness: 0.92 });
  const iron = new THREE.MeshBasicMaterial({ map: ironTexture(), alphaTest: 0.5, side: THREE.DoubleSide });
  for (const [gx, gz] of gates) {
    // The gate posts stand on the wall ends either side of the gap.
    const nearby = walls
      .map(([x, z]) => ({ x, z, d: Math.hypot(x - gx, z - gz) }))
      .filter((w) => w.d < 2.2)
      .sort((a, b) => a.d - b.d);
    const first = nearby[0];
    const second = nearby.find((w) => first && (w.x - gx) * (first.x - gx) + (w.z - gz) * (first.z - gz) < 0);
    if (!first || !second) continue;
    for (const post of [first, second]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.1, 0.45), white);
      pier.position.set(post.x, 1.05, post.z);
      pier.castShadow = true;
      scene.add(pier);
    }
    // A black iron gate, standing open.
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.9), iron);
    const along = Math.atan2(second.z - first.z, second.x - first.x);
    leaf.position.set(first.x - Math.sin(along) * 0.5, 0.97, first.z + Math.cos(along) * 0.5);
    leaf.rotation.y = -along + Math.PI / 2;
    scene.add(leaf);
    const span = Math.hypot(second.x - first.x, second.z - first.z);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(span / 2, 0.2, 8, 16, Math.PI), white);
    arch.position.set((first.x + second.x) / 2, 2.0, (first.z + second.z) / 2);
    arch.rotation.y = -Math.atan2(second.z - first.z, second.x - first.x);
    arch.castShadow = true;
    scene.add(arch);
  }
}
