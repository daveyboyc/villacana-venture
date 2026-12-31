import { addStreetKit } from "../../kit/streets";
import { baseLayer } from "../../coverage/baseLoader";
import { clubhouse, mainFittings, poolSteps, shopFront } from "../../coverage/poolFamilies";
import { LOWER_POOL_Y, POOL_TERRACE_ID, poolGroundY, poolTerraceRing } from "../../../pool-levels";
import { batchJorgePosts } from "../../scene/streetLanterns";
import * as THREE from "three";
import { walls } from "../../../../data/lane_walls.json";
import map from "../../../../public/map/skeleton.json";
import {
  jorgeWallRuns,
  addJorgeLane,
  jorgeLane as data,
} from "../../../jorge-lane";
import { surfaceTexture } from "../../../materials";
import { southGarden } from "../L3";
import { FRONT_BUILDINGS, frontGround, frontMassing, massingGeometry } from "../L3/fronts";
import { SOUTH_POOL_HOST } from "../../../south-pool-passage";
import { laneDrop, loweredRoads } from "../../../lowered-lanes";
import { siteY, siteYStreet } from "../../../terrain";
import type { Skeleton } from "../../../types";
import { dressHouses } from "../P2/houses";
import { bindCoastMaterials } from "../P2/materials";
import { buildMotes } from "../../scene/motes";
import { toLocal, type P2 } from "../../util/geom";
import { at, axis } from "./views";
import { streetMedian } from "../P2/flight";
import type { World } from "../../scene/world";

const g = data.guillermoPaving;
const join = g.along - g.half;
const laneClearance = 0.31;
const onGuillermo = (s: number) => Math.abs(s - g.along) < g.half - laneClearance;
const branches = [50.94, 93.415];
const local = (x: number, z: number) => toLocal(axis, x, z);

function walkable(x: number, z: number) {
  const [s, d] = local(x, z);
  if (
    onGuillermo(s) &&
    // The new upper landing meets the last octagon course at -g.to.
    d >= -g.to &&
    d < -g.from - 0.25
  )
    return true;
  if (d > -4.75 && d < 0 && branches.some((p) => Math.abs(p - s) < 0.36))
    return true;
  const pinch = [data.gateway, data.middle.portal].some(
    (p) => Math.abs(s - p.along) < 1,
  );
  return (
    s > 0.5 &&
    s <= g.along &&
    Math.abs(d) < (pinch ? 0.32 : s < 28 ? 0.67 : 0.52)
  );
}

// Read back the half-metre courses of the reference paving. That surface
// smooths out noise at the bank and stays level across the width.
function profile(stage: THREE.Scene) {
  const heights: number[] = [];
  for (const o of stage.children)
    if (/^jorge-guillermo-(squares|octagons)$/.test(o.name)) {
      const p = (o as THREE.Mesh).geometry.getAttribute("position");
      for (let i = 0; i < p.count; i += 2) {
        const d = local(p.getX(i), p.getZ(i))[1];
        heights[Math.round((-d - g.from) * 2)] = p.getY(i);
      }
    }
  const sample = (a: number[], t: number) => {
    t = THREE.MathUtils.clamp(t, 0, a.length - 1);
    return THREE.MathUtils.lerp(a[Math.floor(t)], a[Math.ceil(t)], t % 1);
  };
  // The reference upper envelope also samples the nearby bank. Fit the
  // isolated lane to median street samples instead, preserving the .32 lift.
  const inland = streetMedian(-g.to), foot = streetMedian(-3);
  const north = (d: number) =>
    THREE.MathUtils.lerp(
      inland,
      foot,
      THREE.MathUtils.clamp((d + 25) / 30, 0, 1),
    );
  const correction = (d: number) =>
    north(d) - sample(heights, (-d - g.from) * 2);
  for (const o of stage.children) {
    if (!o.userData.noDrape) continue;
    if (
      o instanceof THREE.Mesh &&
      /^jorge-guillermo-(squares|octagons|planter)$/.test(o.name)
    ) {
      const p = o.geometry.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const d = local(p.getX(i), p.getZ(i))[1];
        p.setY(i, p.getY(i) + correction(d));
      }
      o.geometry.computeVertexNormals();
    } else {
      const d = local(o.position.x, o.position.z)[1];
      o.position.y += correction(d);
      // The isolated lawn and course surfaces sit below the old draped bases.
      if (o.name === "jorge-guillermo-yucca") o.position.y -= 0.12;
      if (o.name === "jorge-guillermo-west-hedge") o.position.y -= 0.07;
      if (o.name.startsWith("jorge-cover-")) o.position.y = north(d) - 0.017;
    }
  }
  const y = Array.from({ length: Math.ceil(join) + 1 }, (_, s) => {
    // Keep the two branch mouths level across their width.
    const station = branches.find((p) => Math.abs(p - s) < 1.7) ?? s;
    return siteYStreet(...at(station, 0)) + 0.32;
  });
  return (s: number, d: number) =>
    THREE.MathUtils.lerp(
      sample(y, s),
      north(d),
      THREE.MathUtils.smoothstep(s, 130, join),
    );
}

// Grid shared by the long paving courses, transverse stubs and lawn backing.
function sheet(
  name: string,
  material: THREE.Material,
  s0: number,
  s1: number,
  d0: number,
  d1: number,
  y: (s: number, d: number) => number,
  offset = 0,
  course = 0.5,
  step = name === "lawn" || name === "guillermo-turf" ? 1 : 0.1,
) {
  const pos: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  // Only the first metre around the planter end needs the fine grid.
  const rows = [d0];
  while (rows[rows.length - 1] < d1 - 1e-6) {
    const d = rows[rows.length - 1];
    const spacing = course < 0.5 && (d < -g.from - 0.51 || d > -g.from + 0.99)
      ? 0.5 : course;
    rows.push(Math.min(d + spacing, d1));
  }
  if (course < 0.5) {
    // terrainY approaches the lane at discrete map-axis offsets. Bracket
    // those breaks so interpolation cannot spread a drop across a tile.
    for (const radius of [0.1, 0.3, 0.6, 0.9, 1.2]) {
      for (const component of [axis.cx, axis.cz]) {
        const edge = -g.from - 0.25 + radius * component;
        rows.push(edge - 0.00002, edge + 0.00002);
      }
    }
    rows.sort((a, b) => a - b);
  }
  const n = Math.ceil((s1 - s0) / step), m = rows.length - 1;
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const s = Math.min(s0 + i * step, s1),
        d = rows[j],
        [x, z] = at(s, d),
        k = pos.length / 3;
      pos.push(x, y(s, d) + offset, z);
      uv.push(s, d);
      if (i && j) indices.push(k - m - 2, k - m - 1, k, k - m - 2, k, k - 1);
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.receiveShadow = true;
  return mesh;
}

function houses(group: THREE.Group, y: (s: number, d: number) => number) {
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf7f2e7 });
  // Preserve the three documented solid returns. There is intentionally
  // no transverse wall at the disputed first patio (s = 111.1).
  for (const w of walls.filter((w) => w.id.startsWith("jorge-"))) {
    const [[x, z], [u, v]] = w.points;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(
        w.thickness,
        w.height + 0.2,
        Math.hypot(u - x, v - z),
      ),
      plaster,
    );
    box.name = w.id;
    box.userData.walkSolid = true;
    box.rotation.y = Math.atan2(u - x, v - z);
    box.position.set(
      (x + u) / 2,
      y(...local(u, v)) + w.height / 2 - 0.1,
      (z + v) / 2,
    );
    box.castShadow = box.receiveShadow = true;
    group.add(box);
  }
  for (const b of map.buildings) {
    if (!b.floors || b.id === SOUTH_POOL_HOST) continue;
    if (FRONT_BUILDINGS.includes(b.id)) {
      const base = frontGround(b.id);
      const model = (map as unknown as Skeleton).buildings.find(h => h.id === b.id)!;
      const shell = new THREE.Mesh(massingGeometry(frontMassing(model).solids, 2), plaster);
      shell.position.y = base - 2;
      shell.name = b.id;
      shell.castShadow = shell.receiveShadow = shell.userData.walkSolid = true;
      group.add(shell);
      continue;
    }
    const [s, d] = local(b.ring[0][0], b.ring[0][1]);
    if (s < -25 || s > 170 || Math.abs(d) > 45) continue;
    const ring = (r: number[][]) => r.map(([x, z]) => new THREE.Vector2(x, -z));
    // Base cuts Enrique's flight out of the terrace. Extruding the full
    // registry block would put a house wall across the stairs (IMG_2777).
    const terrace = b.id === POOL_TERRACE_ID;
    const shape = new THREE.Shape(ring(terrace ? poolTerraceRing : b.ring));
    for (const hole of b.holes ?? [])
      shape.holes.push(new THREE.Path(ring(hole)));
    const block = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: map.floorHeight * b.floors + (terrace ? 0 : 2),
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2),
      plaster,
    );
    block.name = b.id;
    block.userData.walkSolid = true;
    block.position.y = terrace ? LOWER_POOL_Y : y(s, d) - 2;
    block.castShadow = block.receiveShadow = true;
    group.add(block);
  }
}

// The shared hedge pieces have a leafy envelope wider than their nominal
// length. Keep their roots on the same beds, clear of the J2 house returns.
// Small offsets are estimated against the generated leaves and wall faces.
const patioReturns = walls
  .filter((w) => w.id.startsWith("jorge-patio-wall-"))
  .map((w) => local(w.points[1][0], w.points[1][1])[0]);
function fitPlant(o: THREE.Object3D, id: string, s: number, d: number) {
  if (id === "hedge") {
    if (patioReturns.some((station) => Math.abs(s - station) < 0.75)) {
      // IMG_2182/2230. The hedge follows the 50 cm white plinth.
      d = -data.boundary.offset;
      o.scale.z *= 0.75;
    } else if (Math.abs(s - 104.84) < 0.1) {
      // Keep the first segment off the garden wall at station 104.41.
      s += 0.10;
      o.scale.x *= 0.83;
    } else return;
  } else if (id === "gateway-hedge") {
    // IMG_2697. The three pieces run along the transverse gateway wall.
    // Turn their long axes parallel to it and clear the pier by the path.
    o.rotation.y -= Math.PI / 2;
    d -= 0.17;
  } else if (id === "west-shrub" && s > 23 && s < 26) {
    // Both crowns abut the house front at offset 3.22 m.
    d -= 0.16;
  } else return;
  o.userData.base = at(s, d);
  [o.position.x, o.position.z] = o.userData.base;
}

export async function buildJorge(
  scene: THREE.Scene,
): Promise<Omit<World, "arch" | "mats">> {
  const stage = new THREE.Scene();
  stage.userData.decorationClearance = (x: number, z: number, r: number) => {
    const [s, d] = local(x, z);
    return (
      Math.abs(d) > r + 0.69 &&
      Math.abs(s - g.along) > r + 0.94 &&
      !(d < 0 && d > -5 - r && branches.some((p) => Math.abs(p - s) < r + 0.59))
    );
  };
  addJorgeLane(stage);
  const lane = profile(stage);
  const plan = map as unknown as Skeleton;
  const roads = loweredRoads(plan.boundaryReference!);
  const inland = (x: number, z: number) => siteY(x, z) + poolGroundY(x, z) + laneDrop(roads, x, z);
  // The Jorge lawn used to continue over the clover. Meet the coast survey
  // before either direction transfers at station 39, keeping the paving level.
  const south = southGarden(plan, inland);
  const y = (s: number, d: number) => {
    const blend = THREE.MathUtils.smoothstep(d, 0.92, 1.95) *
      (1 - THREE.MathUtils.smoothstep(Math.abs(s - 39), 18, 24));
    if (!blend) return lane(s, d);
    const [x, z] = at(s, d);
    return THREE.MathUtils.lerp(lane(s, d), inland(x, z), blend);
  };
  const group = new THREE.Group();
  group.name = "J2";
  const material = (name: string) =>
    (stage.getObjectByName("jorge-" + name) as THREE.Mesh)
      .material as THREE.Material;
  const tile = material("path"),
    octagon = material("guillermo-octagons");
  const turf = new THREE.MeshStandardMaterial({
    color: 0x96ae62,
    map: surfaceTexture("turf"),
  });
  // A gentle continuous course replaces the step and gap at the west portal.
  group.add(
    sheet("flags", material("west-flags"), 0.3, 28, -0.95, 0.95, y),
    sheet("tiles", tile, 28, join, -0.72, 0.72, y),
    sheet("edge", material("path-edge"), 28, join, -0.92, 0.92, y, -0.012),
    sheet(
      "lawn",
      turf,
      -35,
      180,
      -65,
      65,
      (s, d) => {
        const h = y(s, d);
        // Leave room for the survey-fitted return on the authored backing too.
        if (s >= 133 && s <= 141 && d >= 4 && d <= 11.5)
          return Math.min(h, inland(...at(s, d)) - 0.25);
        if (d < 2 || Math.abs(s - 39) > 20) return h;
        return south.backing(...at(s, d), h);
      },
      -0.055,
    ),
  );
  // The large lawn switches off on survey ground. Keep just the Guillermo
  // verge under the lawn wall, planters and shop turn (IMG_2773–74, 2823).
  // Follow the same grid and UVs, 15 mm above the backing but below paving.
  // Narrow at the landing to stay west of the descending Enrique flight.
  const west = Math.floor(data.guillermoWest.wall.from[0]) - 1;
  const northEnd = -39; // far end of the shop return in the Jorge frame
  const turn = -g.from;
  const southEnd = turn + 6; // building return at d ≈ 11
  const verges = [
    { east: data.guillermoPlanter.along, north: -g.to, south: turn - 1 },
    { east: 133, north: turn - 1, south: turn + 3 },
    { east: 136.5, north: northEnd, south: -g.to },
  ];
  // End behind the planter and stair cheek to the east. Turn the exposed
  // edges down into the survey instead of leaving a raised sheet edge.
  const vergeY = (s: number, d: number) => {
    const top = y(s, d) - 0.04;
    const inset = Math.min(s - west, d - northEnd, turn + 3 - d);
    if (inset >= 1) return top;
    const foot = Math.min(top - 0.2, inland(...at(s, d)) - 0.1);
    return THREE.MathUtils.lerp(foot, top, Math.max(0, inset));
  };
  for (const { east, north, south } of verges)
    group.add(sheet("guillermo-turf", turf, west, east, north, south, vergeY));
  // IMG_2823 shows the same octagons beyond the planter. Continue the
  // existing course and UV phase past the walkable end (extent inferred).
  // Replace the southern octagon run up to its seam with the squares.
  // A single strip lets the final half metre ease into the lower survey.
  const original = stage.children.find(o => o instanceof THREE.Mesh &&
    o.name === "jorge-guillermo-octagons" && o.geometry.attributes.uv.getX(0) === g.from)!;
  original.removeFromParent();
  const paving = sheet("guillermo-return", octagon, join, g.along + g.half,
    -(g.octagonsFrom - 6), southEnd, y, 0, 0.05, 0.05);
  const uv = paving.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, -uv.getY(i), uv.getX(i) - g.along);
  // Align the turf grid to the same tile vertices over the survey steps.
  const flank = sheet("guillermo-turf", turf, join - 2, 140, turn - 1, southEnd, y, 0, 0.05, 0.05);
  group.add(paving, flank);
  branches.forEach((p, i) =>
    group.add(
      sheet(
        i ? "Teodoro" : "Silvia",
        i ? octagon : tile,
        p - 0.6,
        p + 0.6,
        -5,
        -0.72,
        y,
      ),
    ),
  );
  // The reference carries its brick edging straight through the T. Stop it
  // at both corners so there is no raised line across the walking surface.
  for (const [a, b] of [
    [-25, -0.92],
    [0.92, 5],
  ])
    group.add(
      sheet(
        "border",
        material("guillermo-brick-border"),
        join - 0.12,
        join,
        a,
        b,
        y,
        0.005,
      ),
    );
  const wall = data.guillermoPlanter;
  const end = new THREE.Mesh(
    new THREE.BoxGeometry(
      wall.thickness,
      wall.height + 0.35,
      wall.from - g.from,
    ),
    material("guillermo-planter"),
  );
  end.name = "J2 planter return";
  end.userData.walkSolid = true;
  end.rotation.y = -Math.atan2(axis.az, axis.ax);
  const [x, z] = at(wall.along, -(wall.from + g.from) / 2);
  end.position.set(x, y(wall.along, -wall.from) + (wall.height - 0.35) / 2, z);
  end.castShadow = end.receiveShadow = true;
  group.add(end);
  stage.getObjectByName("jorge-sign-letters")?.removeFromParent();
  const stageWalls = jorgeWallRuns();
  // Pale mortar at the foot of the planters, stopping at every sill.
  for (const [a, b] of stageWalls)
    group.add(
      sheet("mortar", material("path-edge"), a, b, -1.11, -0.92, y, -0.012),
    );
  for (const o of [...stage.children]) {
    const id = o.name.slice("jorge-".length);
    // No unattached climbers on plain massing, no plaque lettering or sprites.
    if (
      /^(grass-|path|middle-path|west-flags|plaque$|guillermo-brick-border|climber|bougainvillea|.*strelitzia|olive)/.test(
        id,
      )
    )
      continue;
    if (!o.userData.noDrape) {
      const base = o.userData.base as P2 | undefined;
      if (base) {
        const [s, d] = local(...base);
        fitPlant(o, id, s, d);
        const onPath = id.startsWith("cover-") && id !== "cover-green";
        const support =
          id === "hedge"
            ? stageWalls.find(([a, b]) => s >= a && s <= b)
            : undefined;
        o.position.y +=
          (support ? y((support[0] + support[1]) / 2, d) : y(s, d)) -
          (onPath
            ? 0.32
            : /^(gateway(?!-hedge)|middle-portal|wall|kerb|west-kerb|hedge)/.test(
                  id,
                )
              ? 0.3
              : 0.085);
      } else if (o instanceof THREE.Mesh) {
        const p = o.geometry.getAttribute("position");
        for (let i = 0; i < p.count; i++) {
          const [s, d] = local(p.getX(i), p.getZ(i));
          p.setY(
            i,
            y(s, d) +
              p.getY(i) -
              (id === "west-cross-flags"
                ? 0.38
                : id === "bed-soil"
                  ? 0.085
                  : 0.32),
          );
        }
        o.geometry.computeVertexNormals();
      }
    }
    group.add(o);
  }
  const blossoms = group.children.filter(
    (o) => o.name === "jorge-guillermo-lantana",
  );
  for (let i = 0; i < 7 && blossoms.length; i++) {
    const flower = blossoms[i % blossoms.length].clone();
    const [x, z] = at(wall.along, -2.45 + i * 1.13);
    flower.position.set(x, end.position.y + (wall.height + 0.35) / 2 - 0.08, z);
    group.add(flower);
  }
  houses(group, y);
  south.build(group);
  const kitEdges = addStreetKit(group, (x,z) => y(...local(x,z)), {
    // J2 builds its shells in world coordinates. Only the grade samples use stations.
    map: plan, local: (x, z) => [x, z], protectedEdges: new Set(["6364501UF1366S_part5:19"]),
  });
  await dressHouses(
    group,
    plan,
    plan.buildings.filter((b) => b.id === south.host.id || group.getObjectByName(b.id)),
    (b) => b.id === south.host.id ? south.host.floor : group.getObjectByName(b.id)!.position.y + 2,
    kitEdges,
  );
  batchJorgePosts(group, (x, z) => y(...local(x, z)) - 0.055);
  bindCoastMaterials(group);
  south.basin(group);
  group.add(new THREE.HemisphereLight(0xfffaff, 0xe4caa8, 1.8));
  scene.add(group);
  const base = baseLayer(group, [poolSteps, mainFittings, clubhouse, shopFront(group), {
    id: "seaward-lane-trees", standardMaterials: true,
    async build(stage, _solids, shared) {
      const { laneTrees } = await import("../../coverage/coastTrees");
      await laneTrees(stage, shared, group, "lawn", plan.pools);
    },
  }]);
  // extendGround installs the real survey sampler before mount. Fit only
  // the return meshes, leaving route heights and collision ownership alone.
  const world: Omit<World, "arch" | "mats"> = {
    base: {
      ...base,
      async mount() {
        await base.mount();
        if (!world.terrainY) return;
        for (const mesh of [paving, flank]) {
          const pos = mesh.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), z = pos.getZ(i);
            const [s, d] = local(x, z);
            if (d < turn - 1.01) continue;
            const grade = world.terrainY(x, z);
            const inset = Math.min(140 - s, southEnd - d);
            // Past the planter centreline the low side is already on survey.
            const seam = s >= data.guillermoPlanter.along - 0.001 ? 1
              : THREE.MathUtils.smoothstep(d, turn - 0.5, turn);
            const backing = grade - 0.03;
            const top = THREE.MathUtils.lerp(vergeY(s, d), backing, seam * THREE.MathUtils.smoothstep(s, 133, 134));
            const height = mesh === paving
              ? THREE.MathUtils.lerp(y(s, d), grade - 0.012,
                  THREE.MathUtils.smoothstep(d, turn - 0.35, turn - 0.25))
              : THREE.MathUtils.lerp(grade - 0.25, top, THREE.MathUtils.clamp(inset, 0, 1));
            pos.setY(i, height);
          }
          pos.needsUpdate = true;
          mesh.geometry.computeVertexNormals();
          mesh.geometry.computeBoundingSphere();
        }
      },
    },
    group,
    groundY: (x, z) => y(...local(x, z)),
    // Only the aerial triangles need clearance. Include neighbours up to
    // one grid diagonal away so a high corner cannot poke through the tiles.
    floorAbove: (x, z) => {
      const [s, d] = local(x, z);
      const pad = Math.SQRT2;
      if (s >= 132 && s <= 140 && d >= turn - 1 && d <= southEnd)
        return Math.min(y(s, d), world.terrainY?.(x, z) ?? Infinity);
      for (const { east, north, south } of verges) {
        if (s >= west - pad && s <= east + pad && d >= north - pad && d <= south + pad)
          return y(s, d);
      }
    },
    walkable,
    reserved: (x, z) => {
      const [s, d] = local(x, z);
      return (s >= 0 && s < g.along + 1.6 && Math.abs(d) < 1.5) ||
        // The 25 cm inset at the south end belongs to the isolated paving mesh.
        // IMG_2822/2488 and 2776 show the lane continuing across both drains.
        // Allow Base to test the centre only. Protect both sides and the
        // full planter return, including its deck side beside Enrique's steps.
        (d >= -g.to && d <= -g.from && !onGuillermo(s) &&
          s > join - laneClearance && s < wall.along + wall.thickness / 2 + laneClearance) ||
        (d > -5 && d < 0 && branches.some(p => Math.abs(s - p) < 0.75));
    },
    surfaceAt: () => "tile",
    coverAt: () => 0,
    airs: [],
    lights: [],
    emitters: [],
    motes: buildMotes([]),
  };
  return world;
}
