import { baseLayer } from "../../coverage/baseLoader";
import { clubhouse, mainFittings, poolPine, poolSteps, shopFront } from "../../coverage/poolFamilies";
import { coastHouses, southeastRow } from "../../coverage/houseBlocks";
import { southGarden } from "../L3";
import { addBeach } from "../B3";
import { addDetails } from "./details";
import { gate } from "../../../../data/seafront_fence.json";
import { addContext } from "./context";
import { dressHouses } from "./houses";
import { bindCoastMaterials } from "./materials";
import * as THREE from "three";
import { asset } from "../../../asset";
import {
  addCoastalGate,
  coastalClosedGateRings,
  coastalWallRings,
  coastalParkingEnd,
  coastalOuterApron,
} from "../../../coastal-gate";
import { closestOnSegment, pointInRing, Solids } from "../../../geom";
import { laneDrop, loweredRoads } from "../../../lowered-lanes";
import { addPaseoWall, paseoWallRings } from "../../../paseo-wall";
import { poolGroundY } from "../../../pool-levels";
import {
  addSeafrontFence,
  beachGate,
  seafrontFenceRings,
} from "../../../seafront-fence";
import { addSeaside, makeSeaside } from "../../../seaside";
import { surfaceGeometry } from "../../../smooth-path";
import { siteY } from "../../../terrain";
import type { Skeleton, Vec2, SkeletonBuilding } from "../../../types";
import { buildMotes } from "../../scene/motes";
import type { World } from "../../scene/world";

function distance(line: Vec2[], x: number, z: number) {
  let d = Infinity;
  for (let i = 1; i < line.length; i++)
    d = Math.min(d, closestOnSegment(x, z, ...line[i - 1], ...line[i]).d);
  return d;
}

// The same inland edge as the sand bank. Context only, no access to the gardens.
const gardenDepth = 36;
function garden(edge: Vec2[], height: (x: number, z: number) => number, start = 0) {
  const pos: number[] = [],
    idx: number[] = [];
  for (const [x, z] of edge) {
    for (let i = start; i <= start + gardenDepth; i++) {
      const px = x - i * 0.65,
        pz = z - i * 0.76;
      const k = pos.length / 3;
      pos.push(px, height(px, pz) - 0.015, pz);
      const prev = k - (gardenDepth + 1);
      if (prev >= 0 && i > start) idx.push(prev - 1, k - 1, k, prev - 1, k, prev);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const lawn = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: 0x87945b, side: THREE.DoubleSide }),
  );
  lawn.receiveShadow = true;
  return lawn;
}

export async function buildCoast(
  scene: THREE.Scene,
): Promise<Omit<World, "arch" | "mats">> {
  const response = await fetch(asset("/map/skeleton.json"));
  if (!response.ok) throw new Error("Missing Paseo map");
  const map: Skeleton = await response.json();
  if (!map.seafront || !map.boundaryReference)
    throw new Error("Missing coastal boundaries");
  const sf = map.seafront;
  const line = sf.paseo.points.slice(1, 65); // D2 apron through Picasso mouth
  const sea = makeSeaside(sf, map.viewRotation, { gradeWest: true });
  const roads = loweredRoads(map.boundaryReference);
  const inland = (x: number, z: number) => {
    const h = siteY(x, z) + poolGroundY(x, z) + laneDrop(roads, x, z);
    // Keep the survey through the gate. At Picasso meet the paving edge.
    if (x < 21 || z > 102) return h;
    const t = THREE.MathUtils.smoothstep(distance(line, x, z), 1.5, 5);
    return THREE.MathUtils.lerp(sea.y(x, z), h, t);
  };
  const group = new THREE.Group();
  group.name = "P2";
  const stage = new THREE.Scene();
  addSeaside(stage, sf, sea, { x: -48, z: 168 }, 102, inland);
  addPaseoWall(stage, sf, sea, inland);
  addSeafrontFence(stage, sea.y);
  const plaque = stage.getObjectByName(
    "comunidad-villacana-sign",
  ) as THREE.Mesh;
  plaque.material = new THREE.MeshStandardMaterial({ color: 0xf5efe4 });
  const dali = addCoastalGate(stage, inland);
  // The reference apron ends at a flat datum, but the pink ribbon is
  // already falling here. Blend the last 2 m down under the paving.
  const apron = stage.getObjectByName("dali-coastal-outer-apron") as THREE.Mesh;
  const gateLevel = siteY(...dali.at) + 0.24;
  const apronY = (x: number, z: number) => {
    const d = Math.hypot(x - dali.at[0], z - dali.at[1]);
    const ramp = THREE.MathUtils.lerp(
      gateLevel,
      Math.max(0, siteY(x, z)) + 0.03,
      THREE.MathUtils.smoothstep(d, 0.6, 7.1),
    );
    const weight = THREE.MathUtils.smoothstep(distance(line, x, z), 1.55, 3.55);
    return THREE.MathUtils.lerp(sea.y(x, z) + 0.025, ramp, weight);
  };
  apron.geometry.dispose();
  apron.geometry = surfaceGeometry([[coastalOuterApron!]], apronY, 0, 5);
  // Allow for a full grid cell beyond the ramp so no lawn triangle
  // projects through the lowered edge, even on a diagonal.
  const boundary = [...coastalOuterApron!, coastalOuterApron![0]];
  const south = southGarden(map, inland);
  const lawn = garden(sea.edge, (x, z) => {
    const h = south.backing(x, z, inland(x, z));
    if (!pointInRing(x, z, boundary) && distance(boundary, x, z) > 1.6)
      return h;
    return Math.min(h, apronY(x, z) - 0.1);
  });
  lawn.name = "paseo-inland-ground";
  stage.add(lawn);
  addContext(stage, map, inland);
  const beach = addBeach(stage, sf, sea.y);
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(1200, 1200).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x328c9c, roughness: 0.34 }),
  );
  water.position.y = sea.seaY;
  stage.add(water);
  group.add(...stage.children.slice());

  scene.add(group);

  // Read the actual draped triangles, including offsets and the crossfall at Guillermo.
  const surfaces = [
    "paseo-stamped-walk",
    "dali-coastal-outer-apron",
    "dali-coastal-parking-end",
    "dali-coastal-concrete-apron",
  ].map((name) => group.getObjectByName(name)!);
  surfaces.push(
    group.getObjectByName("lawn-flagstone-apron")!,
    group.getObjectByName("lawn-pink-paths")!,
    group.getObjectByName("picasso-mouth")!,
  );
  const down = new THREE.Raycaster(
    new THREE.Vector3(),
    new THREE.Vector3(0, -1, 0),
  );
  const beachSurfaces = [...surfaces, ...beach.surfaces];
  const groundHit = (x: number, z: number) => {
    down.ray.origin.set(x, 20, z);
    return down.intersectObjects(
      beach.walkable(x, z) ? beachSurfaces : surfaces,
      false,
    )[0];
  };
  const groundY = (x: number, z: number) =>
    south.walk(x, z) ? south.floor(x, z) : groundHit(x, z)?.point.y ?? inland(x, z);
  const surfaceAt: World["surfaceAt"] = (x, z) => {
    if (!beach.walkable(x, z)) return "tile";
    const o = groundHit(x, z)?.object;
    if (o?.name === "barraka-beach-sand") return "pebble";
    return o?.parent?.name === "barraka-boardwalk" ||
      o?.name.startsWith("aisle-")
      ? "deck"
      : "tile";
  };
  const walls = [
    ...coastalWallRings(),
    ...coastalClosedGateRings(),
    ...seafrontFenceRings(),
    ...paseoWallRings(),
  ];
  const clearWalls = new Solids(walls).clearance(0.23);
  const [gx, gz] = beachGate.at,
    [ax, az] = beachGate.along;
  // Bridge the 0.5 m recess between the garden apron and the crossfall.
  // Leave the entire sill inside the closed gate collision envelope.
  const sill = new THREE.Mesh(
    new THREE.BoxGeometry(gate.opening + 0.08, 0.62, 0.62),
    new THREE.MeshStandardMaterial({ color: 0xd9c4a4 }),
  );
  // The paving falls east through the gateway. Match the apron at both jambs.
  sill.geometry.applyMatrix4(
    new THREE.Matrix4().makeShear(-0.13, 0, 0, 0, 0, 0),
  );
  sill.name = "guillermo-sill";
  sill.position.set(gx, gate.floor + 0.025 - 0.31, gz);
  sill.rotation.y = -Math.atan2(az, ax);
  sill.updateMatrixWorld();
  surfaces.push(sill);
  group.add(sill);
  const posts = addDetails(group, map, groundY, inland);
  south.build(group);
  const block = (b: SkeletonBuilding) => group.getObjectByName(b.id);
  await dressHouses(
    group,
    map,
    map.buildings.filter((b) => b.id === south.host.id || block(b)),
    (b) => (b.id === south.host.id ? south.host.floor : block(b)!.position.y + 2),
  );
  bindCoastMaterials(group);
  south.basin(group);
  group.add(new THREE.HemisphereLight(0xfffaff, 0xe4caa8, 0.9));
  const blocked = (x: number, z: number) => {
    const dx = x - gx, dz = z - gz;
    return (Math.abs(dz * ax - dx * az) < 0.44 && Math.abs(dx * ax + dz * az) < 1.1) ||
      posts.some(([u, v]) => Math.hypot(u - x, v - z) < 0.32) ||
      !clearWalls(x, z);
  };
  const walkable = (x: number, z: number) => {
    const dx = x - gx,
      dz = z - gz;
    const across = dz * ax - dx * az;
    const insideView =
      across < -0.45 && across > -3.8 && Math.abs(dx * ax + dz * az) < 0.75;
    if (
      !insideView &&
      !south.walk(x, z) &&
      !beach.walkable(x, z) &&
      distance(line, x, z) > sf.paseo.width / 2 - 0.3 &&
      !pointInRing(x, z, coastalOuterApron!) &&
      !pointInRing(x, z, coastalParkingEnd)
    )
      return false;
    return !blocked(x, z);
  };
  return {
    group,
    base: baseLayer(group, [
      poolPine, mainFittings, clubhouse, poolSteps, shopFront(group),
      // Continue the existing lawn from its last vertex row under the rear houses only.
      {
        id: southeastRow.id + "-ground", standardMaterials: true,
        build(stage) {
          const backing = garden(sea.edge.filter(([x]) => x >= 52 && x <= 105), inland, gardenDepth);
          backing.name = southeastRow.id + "-ground";
          stage.add(backing);
        },
      },
      coastHouses(southeastRow),
      {
        id: "coast-backdrop", standardMaterials: true,
        async build(stage, _solids, shared) {
          const { backdropTrees } = await import("../../coverage/coastTrees");
          await backdropTrees(stage, shared, group, sea.seaY, map.pools);
        },
      },
      {
        id: "barraka-terrace", standardMaterials: true,
        async build(stage, solids) {
          const { buildTerrace } = await import("../../coverage/coast");
          buildTerrace(stage, solids, sf, sea.y);
        },
      },
      {
        id: "barraka-lounge", standardMaterials: true,
        async build(stage, solids) {
          const { buildLounge } = await import("../../coverage/coast");
          buildLounge(stage, solids, sf, sea.y, group);
        },
      },
    ]),
    groundY,
    walkable,
    reserved: (x, z) => south.reserved(x, z) || beach.reserved(x, z) || blocked(x, z),
    surfaceAt,
    coverAt: () => 0,
    airs: [],
    lights: [],
    emitters: [],
    motes: buildMotes([]),
  };
}
