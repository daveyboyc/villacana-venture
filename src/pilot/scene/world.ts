import { elena25Cover, inElena25 } from "./elena25";
import { alberto22Cover, alberto22FloorAbove, inAlberto22 } from "./alberto22";
import { silviaMouth } from "../coverage/silvia";
import { buildPassages, cervantesMouth } from "../coverage/passages";
import { gregorioFloor } from "../coverage/gregorioFloor";
import westPatios from "../../../data/juan_gris_west_patios.json";
import { B0_OFFSET, x3Blocked } from "../areas/X3/plan";
import { station } from "../areas/W1/plan";
import { baseLayer } from "../coverage/baseLoader";
import { eastRow, houseBlockFamilies, southeastRow } from "../coverage/houseBlocks";
import { pergolaFamily } from "../coverage/juanGris";
import { poolFamilies } from "../coverage/poolFamilies";
import { picassoFamilies } from "../coverage/picasso";
import { westOutline } from "./northPatios";
import { atElenaCornerBed, atGateFrontage } from "./elenaLaneRepairs";
import { groundBounds, streamDetails, surfaces } from "./sections";
import { buildE1 } from "../areas/E1";
import { insetGround } from "../areas/E1/ground";
import { eastWalk } from "../areas/E1/plan";
import { buildD2 } from "../areas/D2";
import { daliWalk, local as daliLocal } from "../areas/D2/plan";
import { buildMP2 } from "../areas/MP2";
import { onNorthPath } from "../areas/MP1/northGarden";
import { buildPatios, onPrivateGround, onSouthPath, patioObstacles } from "../areas/MP1/patios";
import { buildWestFronts } from "../areas/MP1/westFronts";
import { buildGatewayPatio } from "../areas/NP1";
import { patioWalk } from "../areas/NP1/plan";
import { gateObstacles } from "../areas/MP2/gate";
import { buildNorthPoolSides } from "../areas/NP2";
import { buildAlleyGate } from "../areas/NP3";
import { alleyWalk, floorAbove } from "../areas/NP3/plan";
import { buildIsabelGate } from "../areas/NP4";
import { gardenFloor, isabelClosed } from "../areas/NP4/plan";
import { buildWestPath } from "../areas/NP5";
import { westOnly, westPath } from "../areas/NP5/plan";
import { frontageWalk, local as frontageLocal, sections as laneSections } from "../areas/MP2/plan";
import { gradeSurface } from "../areas/MP1/gateGrade";
import { landingEnd } from "../areas/MP1/grade";
import { buildW1 } from "../areas/W1";
import { atGrille, b0Run, w1Walk } from "../areas/W1/plan";
import { streetTiles } from "../areas/W2/views";
import { evaSteps, nose } from "../areas/W2/steps";
import { buildW2 } from "../areas/W2";
import { access, axis as evaAxis } from "../areas/W2/plan";
import sw from "../../../data/middle_pool_steps.json";
import { inMiddlePool, onPoolDeck } from "./poolPlan";
import * as THREE from "three";
import type { QualityPreset } from "../config";
import { G } from "../render/globals";
import { b0, groundUniforms } from "./b0Ground";
import { checkCapacity, limits } from "./surfaceTable";
import { groundMaterial } from "../render/materials/surfaces";
import { MeshBuilder } from "../util/mesh";
import { westPlanter } from "./south";
import { pointInPoly, distToPolyline, frameFrom, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import { buildArchitecture, onPaving, type Architecture } from "./architecture";
import { buildFoliage } from "./foliage";
import { makeMats, type Mats } from "./materials";
import { buildPool, slidePastRing } from "./pool";
import { buildProps } from "./props";
import {
  ELENA_END, EVA, SIDE_STAIR, INNER, INNER_LENGTH, RAMP, RUN, RISE, RISERS, GATE, DECK, MIDDLE_C, MIGUEL_START, LANES, MIGUEL, MIGUEL_CEIL, MIGUEL_HW, MIGUEL_LEN, POOL_C, RECTS, WALK, WALK_CEIL, WALK_COURT, WALK_FLOOR, WALK_GARDEN, WALK_HW, WALK_LEN,
  bank, groundY, inEntrance, inPool, inRect, laneProject,
} from "./site";
import type { AirBox } from "../render/post/shafts";
import { buildMotes } from "./motes";

export type Surface = "tile" | "glaze" | "pebble" | "deck" | "rubber";

export interface World {
  base?: ReturnType<typeof baseLayer>;
  sections?: ReturnType<typeof streamDetails>;
  group: THREE.Group;
  mats: Mats;
  arch: Architecture;
  /** can the player stand here (centre point, metres)? */
  walkable: (x: number, z: number) => boolean;
  /** Collision owned by this build even where the centre cannot stand. */
  reserved?: (x: number, z: number) => boolean;
  transfer?: (x: number, z: number) => import("../joins").RegionId | undefined;
  canStep?: (x: number, z: number, nx: number, nz: number) => boolean;
  terrainY?: (x: number, z: number) => number;
  onBase?: (x: number, z: number) => boolean;
  /** An authored floor the coarse terrain sheet must stay under. */
  floorAbove?: (x: number, z: number) => number | undefined;
  /** Floor this world draws itself, where Base's collision still decides who may pass. */
  ownFloor?: (x: number, z: number) => boolean;
  slide?: typeof slidePastRing;
  groundY: (x: number, z: number) => number;
  surfaceAt: (x: number, z: number) => Surface;
  /** 0 outdoors, 1 inside a covered passage */
  coverAt: (x: number, z: number) => number;
  airs: AirBox[];
  lights: THREE.PointLight[];
  emitters: { x: number; z: number; kind: string }[];
  motes: ReturnType<typeof buildMotes>;
}

export async function buildWorld(scene: THREE.Scene, progress: (p: number, t: string) => void, q: QualityPreset): Promise<World> {
  const group = new THREE.Group();
  group.name = "world";
  const M = makeMats();
  const tick = () => new Promise<void>((r) => setTimeout(r, 0));

  // Ground: one plane, the shader picks each floor from the lane / rect tables.
  progress(0.05, "Laying the terracotta");
  const gmat = groundMaterial(groundUniforms(surfaces));
  const ground = new THREE.Mesh(insetGround(groundBounds), gmat);
  ground.receiveShadow = true;
  ground.name = "ground";
  group.add(ground);
  // raised floors (walkway and its court) use the same material
  {
    const g = new THREE.BufferGeometry();
    const pts: [number, number, number, number][] = [
      [ELENA_END.risers.at(-1)!, WALK_LEN, -WALK_HW, ELENA_END.split],
      [ELENA_END.rampLength, WALK_LEN, ELENA_END.split, WALK_HW],
      [WALK_LEN, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw],
      [WALK_GARDEN.a0, WALK_GARDEN.a1 + 0.3, -WALK_GARDEN.hw, WALK_GARDEN.hw],
    ];
    const pos: number[] = [];
    const idx: number[] = [];
    for (const [a0, a1, c0, c1] of pts) {
      const b = pos.length / 3;
      for (const [a, c] of [[a0, c0], [a1, c0], [a1, c1], [a0, c1]]) {
        const [x, z] = toWorld(WALK, a, c);
        pos.push(x, WALK_FLOOR, z);
      }
      idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
    g.setIndex(idx);
    // make sure the faces point up whatever the frame handedness
    g.computeVertexNormals();
    const n = g.getAttribute("normal");
    if (n.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
      g.setIndex(idx);
      g.computeVertexNormals();
    }
    const m = new THREE.Mesh(g, gmat);
    m.receiveShadow = true;
    group.add(m);
  }
  await tick();

  // IMG_2286. Keep the tile shader in world space across all the treads.
  const upper = new MeshBuilder();
  const strip = (f: Frame, a: number, b: number, l: number, r: number, y: number, end = y) => {
    const at = (s: number, c: number, h: number): [number, number, number] => {
      const [x, z] = toWorld(f, s, c);
      return [x, h, z];
    };
    upper.quad(at(a,l,y), at(a,r,y), at(b,r,end), at(b,l,end));
  };
  // Carry the aggregate shoulder to the lawn rim (centre -1.126, width .106).
  const shoulder = -1.075;
  strip(RAMP, 0, RUN, shoulder, 0.02, 0, RISE);
  const [x0,z0] = toWorld(RAMP,0,shoulder);
  const [x1,z1] = toWorld(RAMP,RUN,shoulder);
  const normal: [number,number,number] = [-RAMP.cx,0,-RAMP.cz];
  upper.tri(upper.vertex([x0,0,z0],normal,0,0),upper.vertex([x1,RISE,z1],normal,RUN,RISE),
            upper.vertex([x1,0,z1],normal,RUN,0));
  RISERS.forEach((a,i) => strip(RAMP, a, RISERS[i+1] ?? RUN, 0.02, 0.78, RISE * (i+1) / RISERS.length));
  group.add(buildW1(M,gmat));
  group.add(buildD2(M));
  group.add(buildE1(M, gmat));
  const x3 = group.getObjectByName("X3")!;
  const straightEdge = group.getObjectByName("D2-straight-edge")!;
  const base = baseLayer(x3, [
    {
      id: "dali-west-fence", standardMaterials: true, fallback: straightEdge,
      build: async (...args) => (await import("../coverage/dali")).buildDaliFence(...args),
    },
    {
      id: "dali-frontages", standardMaterials: true,
      build: async (...args) => (await import("../coverage/dali")).buildDaliFront(...args),
    },
    {
      id: "dali-backdrop", standardMaterials: true,
      build: async (...args) => (await import("../coverage/dali")).buildDaliTrees(...args),
    },
    ...houseBlockFamilies(eastRow, gmat),
    {
      id: "north-lanes-ground", offsetY: B0_OFFSET,
      async build(stage) { (await import("../coverage/northLanes")).buildNorthGround(stage, gmat); },
    },
    {
      id: "north-lanes-houses", offsetY: B0_OFFSET, standardMaterials: true,
      async build(...args) { await (await import("../coverage/northLanes")).buildNorthHouses(...args); },
    },
    {
      id: "north-lanes-outdoors", offsetY: B0_OFFSET, standardMaterials: true,
      async build(...args) { await (await import("../coverage/northLanes")).buildNorthOutdoors(...args, x3, gmat, world.terrainY!); },
    },
    ...houseBlockFamilies(southeastRow, gmat),
    pergolaFamily(M, gmat),
    {
      id: "juan-gris-west-patios", offsetY: B0_OFFSET, standardMaterials: true,
      async build(...args) {
        const { buildWestPatios } = await import("../coverage/westPatios");
        buildWestPatios(...args);
      },
    },
    ...picassoFamilies,
    ...poolFamilies(group),
    {
      id: "north-court-ground", offsetY: B0_OFFSET, shared: [gmat],
      build: async (...args) => (await import("../coverage/northCourt")).buildNorthCourtGround(gmat)(...args),
    },
    {
      id: "north-court-houses", offsetY: B0_OFFSET, standardMaterials: true,
      build: async (...args) => (await import("../coverage/northCourt")).buildNorthCourtHouses(...args),
    },
    {
      id: "covered-passages", standardMaterials: true,
      build: (...args) => buildPassages(...args, world.terrainY!),
    },
  ]);
  group.add(buildMP2(M,q.foliageDensity));
  group.add(buildPatios(M));
  group.add(buildNorthPoolSides(M));
  group.add(buildAlleyGate(M));
  group.add(buildWestPath(M));
  group.add(buildWestFronts(M));
  group.add(buildIsabelGate(M));
  strip(RAMP, RUN, b0Run, -1.12, 1.12, RISE);
  // Intersect each side of the oblique Miguel passage with the south
  // edge of Cervantes. The old rectangular overlap was only 1 mm deep.
  const miguelMouth = (c: number, far = false): [number,number,number] => {
    const side = (a:number) => toLocal(RAMP,...toWorld(MIGUEL,a,c))[1];
    const a = far ? MIGUEL_LEN : (-1.12 - side(0)) / (side(1) - side(0));
    const [x,z] = toWorld(MIGUEL,a,c);
    return [x, RISE + (far ? .001 : 0), z];
  };
  upper.quad(miguelMouth(-MIGUEL_HW),miguelMouth(MIGUEL_HW),miguelMouth(MIGUEL_HW,true),miguelMouth(-MIGUEL_HW,true));
  // Southwest approach: IMG_2333 has steps only on the north half.
  strip(EVA,0,sw.end,-0.64,sw.across[0],0,0.5);
  sw.risers.forEach((a,i) => strip(EVA,a+nose,sw.risers[i+1] ?? sw.end,sw.across[0],sw.across[1],0.5*(i+1)/sw.risers.length));
  group.add(evaSteps(M));
  const inner = LANES.find(l => l.id === "miguel-inner")!;
  for(let i=1;i<inner.pts.length;i++){
    const [x,z]=inner.pts[i-1], [bx,bz]=inner.pts[i];
    const f=frameFrom([x,z],[bx-x,bz-z]);
    strip(f,-0.07,Math.hypot(bx-x,bz-z)+0.07,-1.15,1.15,RISE+0.0005*i);
  }
  // Clip both sides of Miguel to W2's planter back line. The two axes
  // are slightly oblique, so a single shortened length leaves a wedge.
  const evaMouth = (c: number, start: boolean): [number,number,number] => {
    const [x,z] = toWorld(INNER,-0.35,c);
    if (start) return [x,RISE+0.002,z];
    const cross = toLocal(evaAxis,x,z)[1];
    const distance = (-1.5-cross)/(INNER.ax*evaAxis.cx+INNER.az*evaAxis.cz);
    return [x+INNER.ax*distance,RISE,z+INNER.az*distance];
  };
  upper.quad(evaMouth(-1.27,true),evaMouth(1.27,true),evaMouth(1.27,false),evaMouth(-1.27,false));
  bank.draw(upper);
  gradeSurface(upper, 0);
  const raised = new THREE.Mesh(upper.build(), gmat);
  raised.receiveShadow = true;
  raised.name = "cervantes-upper-lane";
  group.add(raised);
  progress(0.2, "Raising the walls");
  const arch = buildArchitecture(M);
  arch.signs.push(...streetTiles);
  group.add(arch.group);
  group.add(buildGatewayPatio(M));
  group.add(buildW2(M,q.foliageDensity,false));
  await tick();

  progress(0.45, "Filling the pools");
  const pool = buildPool(M);
  group.add(pool.group);
  const props = buildProps(M, arch);
  group.add(props.group);
  await tick();

  const obstacles = [...pool.obstacles, ...props.obstacles, ...patioObstacles, ...gateObstacles];
  const walkable = (x: number, z: number): boolean => {
    // The shared junction apron overlaps the planted returns at both corners.
    if (atElenaCornerBed(x, z)) return false;
    const patio = patioWalk(x, z);
    if (patio !== undefined) return patio;
    const alley = alleyWalk(x, z);
    if (alley !== undefined) return alley;
    // One continuous route across the apron, ramp and arch. Insetting
    // neighbouring rectangles separately leaves invisible gaps at the seams.
    const [a, c] = toLocal(WALK, x, z);
    if (a >= WALK_COURT.a1 - 0.34 && a <= WALK_GARDEN.a1 && Math.abs(c) < WALK_GARDEN.hw) return false;
    const width = a > WALK_LEN - 0.55 ? 1.15 : WALK_HW;
    let ok = a >= -1.38 && a < WALK_COURT.a1 - 0.34 && Math.abs(c) < width - 0.22;
    if (inEntrance(a, c, 0.22)) ok = true;
    if (a >= 0 && a < WALK_COURT.a1 && Math.abs(c) < WALK_HW && !ok) return false;
    for (const l of LANES) {
      const pr = laneProject(l, x, z);
      if (pr.d <= l.hw - 0.05 && pr.s >= l.walk[0] && pr.s <= l.walk[1]) ok = true;
    }
    if (!ok) for (const r of RECTS) if (inRect(r, x, z, -0.22)) ok = true;
    if (!ok && x > DECK.x0 + 0.25 && x < DECK.x1 && z > DECK.z0 + 0.25 && z < DECK.z1 - 0.25) ok = true;
    if (!ok && x > -137.65 && x < -119.7 && z > 85.8 && z < 99.3) {
      ok = onPoolDeck(x,z) || (x > -137.58 + Math.max(0,z-89.43)*0.45 && x < -121 && z > 86.3 && z < 98);
    }
    if (onNorthPath(x,z) || onSouthPath(x,z) || westPath(x,z)) ok = true;
    const [stair, offset] = toLocal(SIDE_STAIR,x,z);
    if (stair >= -0.56 && stair < landingEnd - 0.22 && Math.abs(offset) < 0.31) ok = true;
    const [eva,side] = toLocal(EVA,x,z);
    if (eva>=0 && eva<sw.end && (side < -0.6 || side > sw.across[1]) && Math.abs(side)<1.4) return false;
    if (eva>2.4 && eva<3.7 && Math.abs(side)>0.61 && Math.abs(side)<1.4) return false;
    ok = eastWalk(x,z) || cervantesMouth(x,z) || daliWalk(x,z) || frontageWalk(x,z) || (access(x,z) ?? ok);
    if (atGrille(x,z) || (!ok && !w1Walk(x,z))) return false;
    // The north-west raised terrace clips only the corner of the
    // accessible garden. Respect its visible plinth and private floor.
    if (x < -181 && z > 9 && z < 25.3 &&
        (pointInPoly(x,z,westOutline) || distToPolyline(x,z,westOutline)<.25)) return false;
    if (z>89 && z<101 && x<-134 && x>-140 &&
        (pointInPoly(x,z,westPlanter) || distToPolyline(x,z,westPlanter)<0.22)) return false;
    const [ia,ic] = toLocal(INNER,x,z);
    if (ia > INNER_LENGTH-1.39 && ia < INNER_LENGTH-0.78 && Math.abs(ic)>0.8 && Math.abs(ic)<1.8) return false;
    if (ia > -0.78 && ia < 0.1 && Math.abs(ic) > 0.63 && Math.abs(ic) < 1.9) return false;
    const [gateA, gateC] = toLocal(GATE,x,z);
    if (atGateFrontage(gateA, gateC)) return false;
    if (gateA > -1 && gateA < 0.4 && Math.abs(gateC) > 0.51 && Math.abs(gateC) < 3.9) return false;
    const [ma, mc] = toLocal(MIGUEL,x,z);
    if (Math.abs(ma - MIGUEL_LEN + 0.15) < 0.36 && Math.abs(mc) > 0.9 && Math.abs(mc) < MIGUEL_HW + 0.3) return false;
    if (ma > MIGUEL_START-0.48 && ma < MIGUEL_START+0.15 && Math.abs(mc) > 1.14 && Math.abs(mc) < 1.94) return false;
    if (inMiddlePool(x,z,0.38) || inPool(x, z, 0.38)) return false;
    if (slidePastRing(x, z)) return false;
    for (const o of obstacles) if (Math.hypot(x - o.x, z - o.z) < o.r + 0.2) return false;
    return true;
  };

  progress(0.6, "Training the bougainvillea");
  const foliage = buildFoliage(M, arch, q.foliageDensity, (x, z, m) => onPaving(x, z, m), props.balls);
  group.add(foliage.group);
  const sections = streamDetails(foliage.group, M, q.foliageDensity);
  for (const o of foliage.obstacles) obstacles.push(o);
  await tick();

  // lantern light: only lit pendants carry real point lights
  const lights: THREE.PointLight[] = [];
  for (const l of arch.lanterns.filter((s) => s.hanging)) {
    const p = new THREE.PointLight(0xffc489, 1.3, 6.5, 2);
    // below the lantern body: lights the floor and walls, never the iron bars a centimetre from the bulb
    p.position.set(l.x, l.y - 0.9, l.z);
    p.castShadow = false;
    group.add(p);
    lights.push(p);
  }

  // covered passages for the bounce / sky-occlusion model and the shaft air boxes
  const covers: [number, number, number, number, number, number, number, number][] = [];
  {
    const [wx, wz] = toWorld(WALK, WALK_LEN / 2, 0);
    covers.push([wx, wz, WALK.ax, WALK.az, WALK_LEN / 2, WALK_HW, WALK_CEIL, 2.4]);
    const [mx, mz] = toWorld(MIGUEL, (MIGUEL_LEN + MIGUEL_START) / 2, 0);
    const [ix,iz] = toWorld(INNER,INNER_LENGTH/2,0);
    covers.push([ix,iz,INNER.ax,INNER.az,INNER_LENGTH/2,1.27,MIGUEL_CEIL,1.5]);
    covers.push([mx, mz, MIGUEL.ax, MIGUEL.az, (MIGUEL_LEN - MIGUEL_START) / 2, MIGUEL_HW, MIGUEL_CEIL, 2.2]);
  }
  const airs: AirBox[] = covers.map((c) => ({ cx: c[0], cz: c[1], ax: c[2], az: c[3], halfLen: c[4] + 1.2, halfWidth: c[5] + 0.2, height: c[6] + 0.2, density: 0.2 }));
  // Closed private hall needs ambient occlusion only, no sun shaft.
  covers.push(elena25Cover, alberto22Cover);
  checkCapacity("covered passages", covers.length, G.uCoverA.value.length);
  covers.forEach((c, i) => {
    G.uCoverA.value[i].set(c[0], c[1], c[2], c[3]);
    G.uCoverB.value[i].set(c[4], c[5], c[6], c[7]);
  });
  {
    // dusty air in the court and garden, where the low sun comes in
    const a0 = WALK_COURT.a0;
    const a1 = WALK_GARDEN.a1;
    const [gx, gz] = toWorld(WALK, (a0 + a1) / 2, 0);
    airs.push({ cx: gx, cz: gz, ax: WALK.ax, az: WALK.az, halfLen: (a1 - a0) / 2, halfWidth: WALK_COURT.hw + 0.2, height: 3.6, density: 0.18 });
  }
  checkCapacity("shaft air boxes", airs.length, limits.air);
  const coverAt = (x: number, z: number): number => {
    for (const c of covers) {
      const dx = x - c[0];
      const dz = z - c[1];
      const a = dx * c[2] + dz * c[3];
      const cc = -dx * c[3] + dz * c[2];
      if (Math.abs(a) < c[4] && Math.abs(cc) < c[5] + 0.1) return Math.min(1, (c[4] - Math.abs(a)) / 2);
    }
    return 0;
  };
  const surfaceAt = (x: number, z: number): Surface => {
    for (const m of b0.mats) {
      const dx = x - m.x, dz = z - m.z;
      const ca = Math.cos(m.angle), sa = Math.sin(m.angle);
      if (Math.abs(ca * dx + sa * dz) < m.along && Math.abs(-sa * dx + ca * dz) < m.across) return "pebble";
    }
    const [a, c] = toLocal(WALK, x, z);
    if (inEntrance(a, c) && Math.abs(c) > WALK_HW) return "tile";
    if (a > 0 && a < ELENA_END.rampLength && c > ELENA_END.split && c < WALK_HW) return "rubber";
    for (const r of RECTS) if (inRect(r, x, z) && r.kind === 2) return "glaze";
    if (frontageWalk(x,z) && frontageLocal(x,z)[0]>=laneSections[0].a) return "tile";
    if (onPoolDeck(x,z) || (z > 85 && x > -139)) return "deck";
    for (const l of LANES) if (laneProject(l, x, z).d < l.hw && l.kind === 2) return "glaze";
    return "tile";
  };
  const motes = buildMotes([
    { f: WALK, a0: 0.2, a1: WALK_LEN, c0: -WALK_HW + 0.05, c1: WALK_HW - 0.05, y0: WALK_FLOOR + 0.1, y1: WALK_CEIL - 0.1, n: 1400 },
    { f: WALK, a0: WALK_LEN, a1: WALK_GARDEN.a1, c0: -WALK_GARDEN.hw, c1: WALK_GARDEN.hw, y0: WALK_FLOOR + 0.1, y1: 3.3, n: 1600 },
  ]);
  group.add(motes.group);
  scene.add(group);
  progress(1, "Ready");
  const emitters = [...foliage.emitters, { x: MIDDLE_C[0], z: MIDDLE_C[1], kind: "pool" }, { x: POOL_C[0], z: POOL_C[1], kind: "pool" }];
  const reserved = (x: number, z: number) => {
    // Opening the near reveal must not expose Base fallback cells in the private recess.
    if (inElena25(x,z) || inAlberto22(x,z) || isabelClosed(x, z)) return true;
    // Only reserve the straight edge on rollback. The mounted family owns
    // its mapped fence and hedge, which bend away from the D2 road axis.
    if (straightEdge.visible) {
      const [s, r] = daliLocal(x, z);
      if (s >= -70 && s <= 105 && r >= -3.8 && r <= -2.19) return true;
    }
    if (x3Blocked(x, z) || patioWalk(x, z) === false || alleyWalk(x, z) === false || atElenaCornerBed(x, z)) return true;
    if (westOnly(x, z)) return true;
    // #789 treats the eight enclosed patios as off-route even when
    // their scenery is disabled or fails to mount.
    if (westPatios.patios.some(p => pointInPoly(x, z, p.ring as P2[]))) return true;
    if (x < -200 || x > -72 || z < -10 || z > 135) return false;
    const [s, d] = station(x, z);
    const [a, c] = frontageLocal(x, z);
    return (s > 2 && s < 134 && Math.abs(d) < 1.15) ||
      (a > -3 && a < 33 && Math.abs(c) < 2.5 && !(base.has("covered-passages") && silviaMouth(x,z))) ||
      access(x, z) === false || RECTS.some(r => inRect(r, x, z, r.f === WALK ? 1.2 : 0.2)) ||
      LANES.some(l => laneProject(l, x, z).d < l.front) ||
      (x > DECK.x0 && x < DECK.x1 && z > DECK.z0 && z < DECK.z1) ||
      (x > -148 && x < -105 && z > 72 && z < 108 &&
        (onPrivateGround(x, z) || bank.height(x, z) !== undefined || onPoolDeck(x, z))) ||
      obstacles.some(o => Math.hypot(x - o.x, z - o.z) < o.r + 0.2);
  };
  const world: World = { group, base, sections, mats: M, arch, reserved, walkable,
    floorAbove: (x, z) => alberto22FloorAbove(x, z) ?? floorAbove(x, z) ??
      (base.has("north-lanes-outdoors") ? gregorioFloor(x, z) : undefined),
    ownFloor: gardenFloor, slide: slidePastRing, groundY, surfaceAt, coverAt, airs, lights, emitters, motes };
  return world;
}
