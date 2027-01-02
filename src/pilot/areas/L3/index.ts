import { arcadeFinish } from "./arcadeFinish";
import { courtDrain, seatPaving, stoneNose } from "./westFinish";
import { arcadeReturns } from "./arcadeReturns";
import { gardenFootprints, gardenObjects } from "./garden";
import { MeshBuilder } from "../../util/mesh";
import { tunnelSide } from "../../scene/tunnel";
import { arcadePanels, arcadePaving } from "./arcadeFloor";
import { arcadeNotice } from "./arcadeNotice";
import { setSilviaPavingUvs } from "../../../silvia-paving";
import { shapeOf } from "../../../mesh-kit";
import { tunnel } from "../../../tunnel-kit";
import { borders } from "./planting";
import { frontGround, frontMassing, frontObstacles, massingGeometry, southFronts } from "./fronts";
import { frontPlanting, plantObstacles } from "./frontPlanting";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import clipping from "polygon-clipping";
import frontPlan from "../../../../data/south_pool_fronts.json";
import plan from "../../../../data/south_pool.json";
import { approach } from "../../../../data/door_sills.json";
import {
  approachBase,
  approachInner,
  approachSurface,
  DALI_SURFACE,
} from "../../../door-sills";
import { photoTexture, surfaceTexture, standardMaterial } from "../../../materials";
import { addPoolFittings, kitModel } from "../../../pool-kit";
import { showers } from "../../../../data/south_pool_showers.json";
import { bindCoastMaterials } from "../P2/materials";
import { poolLevelPoint } from "../../../pool-levels";
import { outlineRing, surfaceGeometry, smoothLine } from "../../../smooth-path";
import { tallPalm } from "../../../spiky-trees";
import {
  addSouthPoolPassage,
  passageAt,
  passageLocal,
  passageRect,
  SOUTH_POOL_HOST,
  SOUTH_POOL_PASSAGE,
  southPoolGroundParts,
} from "../../../south-pool-passage";
import type { Skeleton, Vec2 } from "../../../types";
import { distToPolyline, pointInPoly, frameFrom } from "../../util/geom";
import { poolPlan } from "../../scene/poolPlan";
import { buildPools } from "../../scene/poolKit";
import { makeMats } from "../../scene/materials";

const arcadePlan = tunnel({
  length: SOUTH_POOL_PASSAGE.length, width: SOUTH_POOL_PASSAGE.halfWidth * 2,
  height: 2.62, pattern: "square",
  bays: [2.2, 16.3].map(s => ({ side: 1, kind: "door", from: s-0.47, to: s+0.47 })),
});
const { length: L, half: H } = arcadePlan;
const lawns = plan.lawns.map((r) => r.map(poolLevelPoint));
const paths = plan.paths.map((r) => r.map(poolLevelPoint));
const walls = plan.walls.map((r) => r.map(poolLevelPoint));
const palm: Vec2 = [-109.4, 173.3];
/** Ground behind the south garden that no other surface covers, as far as the lanes round the north row. */
const HINTERLAND: Vec2[] = [[-132, 128], [-84, 128], [-84, 148], [-70, 148], [-70, 166], [-84, 166], [-84, 181], [-104, 181], [-104, 201], [-132, 201]];
const HINTERLAND_LANES = ["jorge", "silvia-south"];
type Height = (x: number, z: number) => number;
/** The ramp and its floor lap 4 cm onto the asphalt, whose traced edge meets the foot a few millimetres out of square. */
const FOOT = approach.foot + 0.04;

export function southGarden(map: Skeleton, inland: Height) {
  const pool = map.pools.find((p) => p.id === "south")!;
  const south = poolPlan({
    id: "south",
    water: pool.ring,
    deck: pool.deck!,
    centre: [-89.74, 188.06],
    depths: [1.7, 0.95],
    steps: { start: [-86.64, 185.44], forward: [-0.866, 0.5] },
    ladders: [
      [
        [-92.9, 187.84],
        [-92.37, 187.54],
        [-92.35, 188.4],
      ],
      [
        [-88.06, 192.92],
        [-88.16, 192.32],
        [-87.4, 192.52],
      ],
    ],
    rings: [
      [-86.3, 183.5],
      [-86.1, 195.1],
      [-95, 188.5],
    ],
  });
  const kit = buildPools(makeMats(), [south]);
  // #624. The two entry posts overlap in the reverse view. The third
  // stands beyond the west ladder. All three sit on the same dry apron.
  const posts = new T.Group();
  const places = showers.map(({ at: [x, z], yaw }) => {
    // The flush footplate is 18 mm high. Use the widest upright
    // collar (32 mm radius) with the same player margin as the rails.
    kit.obstacles.push({ x, z, r: 0.032 });
    return { x, y: 0, z, turn: T.MathUtils.degToRad(yaw) };
  });
  kit.group.add(posts);
  // One physical assembly per socket. Bake the three GLB parts into
  // post space, retaining the original steel, chrome and nozzle groups.
  void kitModel("/models/pool/shower-post.glb").then(model => {
    if (!model) {
      addPoolFittings(posts, "shower-post", places, standardMaterial({ color: 0xbec4c7 }));
    } else {
      const parts: T.BufferGeometry[] = [];
      const materials: T.Material[] = [];
      model.traverse(part => {
        if (!(part instanceof T.Mesh)) return;
        parts.push(part.geometry.clone().applyMatrix4(part.matrixWorld));
        materials.push(part.material.clone());
      });
      const batch = new T.InstancedMesh(mergeGeometries(parts, true)!, materials, places.length);
      batch.name = "pool-fitting:shower-post";
      batch.castShadow = batch.receiveShadow = true;
      places.forEach(({ x, z, turn }, i) =>
        batch.setMatrixAt(i, new T.Matrix4().makeRotationY(turn).setPosition(x, 0, z)));
      posts.add(batch);
    }
    bindCoastMaterials(posts);
  });
  const deckY = inland(...south.centre);
  // The ramp stands on the same visible Dalí surface as the asphalt it meets, as it does in the 3D model (IMG_2985-86).
  const foot = approachBase() + DALI_SURFACE;
  const west = foot + approach.rise;
  // The house block keeps its own level: only the paving through it follows the road.
  const block = approachBase() + approach.rise;
  const east = inland(...passageAt(L, 0)) + 0.025;
  const arcade = (s: number) =>
    s < 0
      ? foot + approachSurface(-s)
      : T.MathUtils.lerp(west, east, s / L);
  // IMG_2642, 2645 and 2977. The straight throat fans out between the two
  // bed walls. Both diagonal nosings descend towards the open lawn.
  const { kerb, steps, poolReturn, wall } = plan.arcadeBed;
  const throatEnd = L + kerb.throatLength;
  const acrossGate = (line: number[][]) => line.map(([d, q]) => passageAt(L + d, q));
  const [upper, lower, toe] = [steps.upperEdge, steps.lowerEdge, steps.toe].map(acrossGate);
  const fan = [
    [passageAt(throatEnd, -1.48), ...upper, ...walls[wall].slice(0, 3).reverse()],
    [upper[0], lower[0], lower[1], upper[1]],
    [lower[0], toe[0], toe[1], lower[1]],
  ];
  const treads: Height[] = fan.map((_, i) => (x, z) => inland(x, z) + 0.014 + (2 - i) * steps.rise);
  const apron = (s: number, q: number) =>
    T.MathUtils.lerp(east, treads[0](...passageAt(throatEnd, q)), (s - L) / kerb.throatLength);
  const local = (x: number, z: number) => {
    const [s, q] = passageLocal(x, z);
    const norm = approach.outward.reduce((r, v) => r + v * v, 0);
    return [s / norm, q / norm];
  };
  const near = (x: number, z: number) =>
    x > -128 && x < -69 && z > 160 && z < 221;
  const host = map.buildings.find((b) => b.id === SOUTH_POOL_HOST)!;
  const neighbours = map.buildings.filter(
    (b) => b.floors && b.id !== host.id && b.ring.some(([x, z]) => near(x, z)),
  );
  const atPath = (x: number, z: number) =>
    paths.some((p) => distToPolyline(x, z, p) < plan.pathWidth / 2);
  function floor(x: number, z: number) {
    const [s, q] = local(x, z);
    if (s >= -FOOT && s <= throatEnd + 1e-6 && Math.abs(q) <= 1.25)
      return s < L ? arcade(s) : apron(s, q);
    if (s >= throatEnd && s <= L + steps.toe[1][0]) {
      const i = fan.findIndex(r => pointInPoly(x, z, r));
      if (i >= 0) return treads[i](x, z);
    }
    if (south.apron(x, z)) return deckY;
    return inland(x, z) + (atPath(x, z) ? 0.028 : 0);
  }
  const projections = [...frontObstacles(map), ...plantObstacles(map), ...gardenFootprints];
  // Include the yucca beyond the eastern lawn without expanding visitor access.
  const objectEdges = gardenFootprints.map(r => [...r, r[0]]);
  const atObject = (x: number, z: number) =>
    objectEdges.some(r => Math.abs(x - r[0][0]) < 3 && Math.abs(z - r[0][1]) < 3 &&
      (pointInPoly(x, z, r) || distToPolyline(x, z, r) < 0.3));
  function reserved(x: number, z: number) {
    if (atObject(x, z)) return true;
    if (!near(x, z)) return false;
    const [s, q] = local(x, z);
    return (s >= -FOOT && s <= throatEnd && Math.abs(q) < 1.5) ||
      south.apron(x, z) || lawns.some(r => pointInPoly(x, z, r)) || atPath(x, z) ||
      walls.some(line => distToPolyline(x, z, line) < 0.56);
  }
  function walk(x: number, z: number) {
    if (!near(x, z)) return false;
    const [s, q] = local(x, z);
    if (s >= -FOOT && s <= throatEnd && Math.abs(q) < 1.5)
      return (
        Math.abs(q) <
        (s < 0 ? approachInner(-s, "right") - 0.2 : s < L ? 0.51 : 0.88)
      );
    if (
      neighbours.some((b) => pointInPoly(x, z, b.ring)) ||
      pointInPoly(x, z, host.ring)
    )
      return false;
    if (
      !south.apron(x, z) &&
      !lawns.some((r) => pointInPoly(x, z, r)) &&
      !atPath(x, z)
    )
      return false;
    if (
      south.wet(x, z, 0.17) ||
      Math.hypot(x - palm[0], z - palm[1]) < 0.52 ||
      kit.obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < o.r + 0.19)
    )
      return false;
    if (projections.some((r) => pointInPoly(x, z, r) || distToPolyline(x, z, [...r, r[0]]) < 0.3)) return false;
    return !walls.some((line) => distToPolyline(x, z, line) < 0.56);
  }
  // Lower only the existing coastal backing under the passage and basin.
  function backing(x: number, z: number, y: number) {
    if (!near(x, z)) return y;
    if (south.apron(x, z, 1.7)) return Math.min(y, deckY - 0.65);
    // Keep the coarse backing clear below the lawns: at equal height its facets showed as pale patches.
    if (lawns.some((r) => pointInPoly(x, z, r))) y -= 0.06;
    const [s, q] = local(x, z);
    // Outside the arch the ramp stands clear above the garden, so the ground beside its kerbs keeps its own level.
    if (s < -1 && s > -12 && Math.abs(q) < 3.5) return Math.min(y, arcade(s) - 0.15);
    if (s < throatEnd + 1 && s > -12 && Math.abs(q) < 3.5)
      return Math.min(y, floor(x, z) - 0.24);
    return y;
  }
  function build(group: T.Group) {
    const stage = new T.Scene();
    const plaster = new T.MeshStandardMaterial({
      color: 0xfff9ef,
      roughness: 0.94,
    });
    const flag = new T.MeshStandardMaterial({
      map: photoTexture("crazy-paving"),
      roughness: 0.94,
    });
    const turf = new T.MeshStandardMaterial({
      map: surfaceTexture("turf"),
      color: 0x879d56,
      roughness: 1,
    });
    const add = (name: string, geo: T.BufferGeometry, m: T.Material | T.Material[]) => {
      const mesh = new T.Mesh(geo, m);
      mesh.name = name;
      mesh.receiveShadow = true;
      stage.add(mesh);
      return mesh;
    };
    // Replace just the solid context shell, retaining its registry outline.
    group.getObjectByName(host.id)?.removeFromParent();
    const extrude = (
      ring: Vec2[],
      holes: Vec2[][],
      y: number,
      h: number,
      m: T.Material,
      name: string,
    ) => {
      const geo = new T.ExtrudeGeometry(shapeOf(ring, holes), {
        depth: h,
        bevelEnabled: false,
      })
        .rotateX(-Math.PI / 2)
        .translate(0, y, 0);
      const o = add(name, geo, m);
      o.castShadow = true;
      return o;
    };
    const massing = frontMassing(host);
    // IMG_2639 and IMG_2983 show paired panels inside plaster returns.
    // Cut only the two existing L3 door bays on the lower storey.
    const recesses = arcadePlan.sides.flatMap(({ side, openings }) =>
      openings.map(({from,to}) => [passageRect(from,to,side*(H-0.02),side*(H+0.27))]));
    const parts = southPoolGroundParts(host, massing.solids[0].polys.map(([ring, ...holes]) => ({ ring, holes })));
    for (const part of parts) {
      const walls = clipping.difference([part.ring, ...part.holes], ...recesses);
      for (const [ring, ...holes] of walls)
        extrude(ring, holes, -1, 1 + block + map.floorHeight, plaster, "arcade-ground");
    }
    // Upper floors at the photographed heights, one block of roof behind each front.
    add("arcade-upper", massingGeometry(massing.solids.slice(1), frontGround(host.id)), plaster).castShadow = true;
    stage.add(southFronts(map, arcade), frontPlanting(map, inland));
    stage.userData.layoutOnly = true;
    addSouthPoolPassage(stage);
    const arcadeGroup = stage.getObjectByName(SOUTH_POOL_PASSAGE.id)!;
    arcadeGroup
      .getObjectByName(SOUTH_POOL_PASSAGE.id + "-apron")!
      .removeFromParent();
    arcadeGroup.position.y = Math.min(west, east) - 0.02;
    // The lawn gate and its wide arch are part of the photographed front (./fronts.ts).
    for (const o of arcadeGroup.children.filter((o) => o.name === SOUTH_POOL_PASSAGE.id + "-gate")) o.removeFromParent();
    const ground: Height = (x, z) => {
      const [s, q] = local(x, z);
      return s > L ? apron(s, q) : arcade(s);
    };
    // Continue the same tile grid into the open court, under the side reveals.
    const panels = arcadePanels(ground, local);
    const [start, end, offset] = SOUTH_POOL_PASSAGE.arcadeFinish.court.drain;
    const sideLane = clipping.intersection([host.holes![0]], [passageRect(8, 13, -17, -3.35)]) as Vec2[][][];
    const tiles = surfaceGeometry(
      [
        [passageRect(0, L, -H, H), ...panels.holes],
        [passageRect(6.8, 13.6, -3.35, -H)],
        [passageRect(6.8, 13.6, H, 2.35)],
        ...sideLane,
      ],
      ground,
      0,
      0,
    );
    setSilviaPavingUvs(tiles, (x,_y,z) => {
      const [s,q] = local(x,z);
      return [q+H,s];
    });
    // Keep a single continuous floor for walk rays, with two material groups.
    add("arcade-tiles", mergeGeometries([tiles, panels.geometry], true)!,
      [courtDrain(arcadePaving(), passageAt(start, offset), passageAt(end, offset)), panels.material]);
    const throat = [passageAt(L - 0.008, -1.2), passageAt(L + 3.45, -1.2),
      fan[0][0], walls[wall][0], passageAt(L + 3.45, 1.2), passageAt(L - 0.008, 1.2)];
    const flags = [surfaceGeometry([[throat]], ground, 0, 3),
      ...fan.map((ring, i) => surfaceGeometry([[ring]], treads[i], 0, 3))];
    add("gate-apron", mergeGeometries(flags)!, flag);
    // White risers below the flagstone edges. The same edges and heights
    // drive floor() so neither tread can be walked through.
    const nose = stoneNose();
    for (const [i, line] of [upper, lower, toe].entries()) {
      const lip = extrude(outlineRing(line, 0.01), [], -0.09, 0.088, nose, "gate-riser");
      const pos = lip.geometry.attributes.position;
      const [x, z] = line[0];
      for (let j = 0; j < pos.count; j++) {
        const run = Math.hypot(pos.getX(j) - x, pos.getZ(j) - z);
        lip.geometry.attributes.uv.setXY(j, run / 1.45, (pos.getY(j) + 0.09) / 0.088);
        pos.setY(j, pos.getY(j) + treads[i](pos.getX(j), pos.getZ(j)));
      }
      lip.geometry.computeVertexNormals();
    }
    const stations = Array.from({ length: 52 }, (_, i) => i * 0.2);
    const side = (sign: number) =>
      stations.map((t) => passageAt(-t, sign * approachInner(t, "right")));
    add(
      "dali-ramp",
      surfaceGeometry([[[...side(1), ...side(-1).reverse()]]], ground, 0, 2),
      flag,
    );
    // The concrete strip with three grooves between the flagstones and the asphalt.
    const across = (from: number, to: number, share: number) => {
      const q = (t: number) => approachInner(t, "right") * share;
      return [[passageAt(-from, q(from)), passageAt(-to, q(to)), passageAt(-to, -q(to)), passageAt(-from, -q(from))]];
    };
    add("dali-ramp-strip", surfaceGeometry([across(approach.slope, FOOT, 1)], ground, 0.006, 0.4),
      new T.MeshStandardMaterial({ color: 0xcbc4b5, roughness: 0.95 }));
    const grooves = [0.28, 0.5, 0.72].map((f) => approach.slope + (approach.foot - approach.slope) * f);
    add("dali-ramp-grooves", surfaceGeometry(grooves.map((t) => across(t - 0.014, t + 0.014, 0.68)), ground, 0.01, 0.4),
      new T.MeshStandardMaterial({ color: 0x767066, roughness: 0.98 }));
    // A single swept, capped section per run, with rounded shoulders.
    function edge(line: Vec2[], width: number, height: number, base: Height, sunk = 0.23) {
      const outline = outlineRing(line, width / 2, [true, true]);
      const v = outline.map(([x, z]) => new T.Vector2(x, -z));
      const geo = new T.ExtrudeGeometry(new T.Shape(v), {
        depth: height + sunk,
        bevelEnabled: true,
        bevelSize: 0.024,
        bevelThickness: 0.024,
        bevelSegments: 3,
      }).rotateX(-Math.PI / 2);
      const pos = geo.getAttribute("position");
      for (let i = 0; i < pos.count; i++)
        pos.setY(i, pos.getY(i) + base(pos.getX(i), pos.getZ(i)) - sunk);
      geo.computeVertexNormals();
      const wall = add("rounded-return", geo, plaster);
      wall.castShadow = true;
      return wall;
    }
    for (const sign of [-1, 1])
      edge(
        stations.map((t) =>
          passageAt(-t, sign * (approachInner(t, "right") + 0.09)),
        ),
        0.15,
        0.18,
        ground,
        0.23 + DALI_SURFACE + 0.1, // down to the garden ground outside
      );
    // IMG_2642 shows a low lip along the flags before each raised bed.
    for (const sign of [-1, 1]) {
      const bed = walls[sign < 0 ? poolReturn : wall];
      const end = sign < 0 ? bed[bed.length - 1] : bed[0];
      const run = kerb.offsets.map(([d, q]) => passageAt(L + d, sign * q));
      edge(smoothLine([...run, end]), kerb.width, kerb.height, ground);
    }
    for (const [i, line] of walls.entries()) {
      const bed = i === plan.arcadeBed.wall;
      const wall = edge(smoothLine(line), bed ? 0.44 : 0.63, 0.37, inland);
      if (bed) stage.add(arcadeNotice(wall));
    }
    for (const line of paths)
      add(
        "garden-path",
        surfaceGeometry([[outlineRing(line, 0.75)]], inland, 0.028, 5),
        flag,
      );
    const lawnY: Height = (x, z) => {
      const [s, q] = local(x, z);
      return s >= L - 1 && s < throatEnd && Math.abs(q) < 1.4
        ? Math.min(inland(x, z), apron(s, q) - 0.025)
        : inland(x, z);
    };
    add(
      "south-lawn",
      surfaceGeometry([[lawns[0], south.deck], [lawns[1]]], lawnY, 0, 4),
      seatPaving(turf),
    );
    // The lawns stop short of the north row, and nothing was drawn between there and the lanes behind: the view fell
    // through to the far backdrop 3 m below. Fill it on the same survey ground, a little under the finished surfaces.
    const under = clipping.difference([[HINTERLAND]], [[host.ring]]) as Vec2[][][];
    add("south-hinterland", surfaceGeometry(under, (x, z) => backing(x, z, inland(x, z)), -0.05, 5),
      new T.MeshStandardMaterial({ color: 0x87945b }));
    add("north-row-terrace", surfaceGeometry([[frontPlan.northTerrace.outline as Vec2[]]], inland, 0.004, 4), flag);
    const lanes = map.boundaryReference!.roads.filter((r) => HINTERLAND_LANES.includes(r.id ?? ""));
    for (const lane of lanes) {
      const strip = clipping.intersection([[outlineRing(lane.points, lane.width / 2)]], [[HINTERLAND]]) as Vec2[][][];
      add(`lane-${lane.id}`, surfaceGeometry(strip, inland, 0.012, 5), new T.MeshStandardMaterial({ map: photoTexture("terracotta") }));
    }
    add(
      "south-deck",
      surfaceGeometry([[south.deck, south.water]], () => deckY, 0, 0),
      new T.MeshStandardMaterial({
        color: 0xffedd6,
        map: photoTexture("crazy-paving"),
      }),
    );
    // Outside the lawn polygon the coastal backing can be 7 cm below
    // the analytic survey. Rest the feet on the actual drawn triangles.
    const groundMeshes = ["south-lawn", "north-row-terrace", "south-hinterland", "paseo-inland-ground", "lawn"]
      .map(name => stage.getObjectByName(name) ?? group.getObjectByName(name))
      .filter((o): o is T.Object3D => !!o);
    const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
    stage.add(gardenObjects((x, z) => {
      ray.ray.origin.set(x, 10, z);
      return ray.intersectObjects(groundMeshes, false)[0]?.point.y ?? inland(x, z);
    }));
    const tree = tallPalm({ height: 8, seed: 2188 });
    tree.position.set(palm[0], inland(...palm), palm[1]);
    stage.add(tree);
    // The overhead shutters and suspended lamps are visible from the ramp
    // (2283, 2294) and from both covered bays (2979, 2983).
    const dark = new T.MeshStandardMaterial({ color: 0x302922 });
    function fitting(
      s: number,
      q: number,
      h: number,
      width: number,
      height: number,
      depth: number,
      material: T.Material,
    ) {
      const [x, z] = passageAt(s, q);
      const box = add(
        "arcade-fitting",
        new T.BoxGeometry(width, height, depth),
        material,
      );
      box.position.set(x, (s < 0 ? block : arcade(s)) + h, z);
      box.rotation.y = Math.atan2(-approach.outward[0], -approach.outward[1]);
      box.castShadow = true;
    }
    const returns = arcadeReturns(arcade, arcadeGroup.position.y);
    returns.add(arcadeFinish(host, arcade, block, arcadeGroup.position.y, returns.scale.x));
    stage.add(returns);
    fitting(-0.16, 0, 4.23, 3.18, 1.64, 0.24, plaster);
    for (const q of [-0.98, 0, 0.98])
      fitting(-0.3, q, 4.23, 0.95, 1.36, 0.09, dark);
    fitting(-0.3, 0, 3.4, 3.34, 0.1, 0.35, plaster);
    const frame = frameFrom(passageAt(0,0), [-approach.outward[0], -approach.outward[1]]);
    const batches = {
      timber: new MeshBuilder(), timberDark: new MeshBuilder(),
      painted: new MeshBuilder(), terra: new MeshBuilder(),
    };
    for (const { side, openings } of arcadePlan.sides) for (const { from, to } of openings) {
      const s = (from+to)/2;
      const { box, doubleDoor } = tunnelSide(batches, frame, arcadePlan, arcade(s), side);
      doubleDoor(s, to-from-0.2, 2, 0.09);
      box(batches.painted, from, to, -0.27, 0, 2.08, arcadePlan.height);
      box(batches.painted, from, to, -0.27, 0.07, -0.05, 0.08);
      box(batches.terra, from, to, -0.27, 0.04, 0.08, 0.09);
      box(batches.timberDark, s-0.035, s+0.035, -0.16, -0.08, 0.95, 1.01);
    }
    add("arcade-door-panels", batches.timber.build(), standardMaterial({color: 0x694831, roughness: 0.84}));
    add("arcade-door-casing", batches.timberDark.build(), dark);
    add("arcade-door-reveals", batches.painted.build(), plaster);
    add("arcade-door-thresholds", batches.terra.build(), standardMaterial({color: 0x91452d}));
    borders(stage, walls, inland, arcade, (x, z) => backing(x, z, inland(x, z)));
    group.add(...stage.children.slice());
  }
  function basin(group: T.Group) {
    kit.group.position.y = deckY;
    group.add(kit.group);
  }
  // build() replaces the arcade house's block, so say where its floor is.
  return { walk, reserved, floor, build, basin, backing, south, host: { id: host.id, floor: block } };
}
