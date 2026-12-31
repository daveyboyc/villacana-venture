import { BoxGeometry, DoubleSide, EdgesGeometry, Group, MeshStandardMaterial, type Material, PlaneGeometry, InstancedMesh, Line, Matrix4, Mesh, Raycaster, Scene, Texture, Vector3, type Object3D } from "three";
import { addGregorioRestaurant } from "../../gregorio-restaurant";
import { addGregorioSurroundings } from "../../gregorio-surroundings";
import { plantModel, plantYaw, type SpriteKind, type SpritePlacement } from "../../sprites";
import { batchStatic } from "../../static-batch";
import data from "../../../data/gregorio_surroundings.json";
import { BOOM_HEIGHT, BOOM_DEPTH, REST_POST } from "../../car-park-barrier";
import { distToPolyline, pointInPoly, type P2 } from "../util/geom";
import { MeshBuilder } from "../util/mesh";
import { polylineRibbon } from "../../mesh-kit";
import { siteY } from "../../terrain";
import { apronY } from "./gregorioFloor";
import { B0_OFFSET, NORTH_ENTRANCE_RING } from "../areas/X3/plan";

// The Base triangles subdivide independently. Redraping their T-junctions
// over the steeper X3 transition opens cracks. Sample the same ribbon with
// shared vertices across each row, including the bend and both end edges.
function luzGrid() {
  const { points, width } = data.calleDeLaLuz;
  const ring = polylineRibbon(points as P2[], width);
  const across = 26, rows = 50;
  const grid = new PlaneGeometry(1, 1, across, rows * (points.length - 1));
  const { position, uv } = grid.attributes;
  for (let j = 0; j < position.count; j++) {
    const row = Math.floor(j / (across + 1)) / rows;
    const k = Math.min(points.length - 2, Math.floor(row));
    const t = row - k, u = (j % (across + 1)) / across;
    const b = ring.length - 1 - k;
    const coord = (axis: number) =>
      (1-u) * ((1-t) * ring[k][axis] + t * ring[k+1][axis]) +
      u * ((1-t) * ring[b][axis] + t * ring[b-1][axis]);
    const x = coord(0), z = coord(1);
    position.setXYZ(j, x, siteY(x,z) + 0.27, z);
    uv.setXY(j, x, z);
  }
  return grid;
}

// Match the one-metre backing triangles across the X3 blend. Its vertices
// sample stepped distances to the authored road. Straight interpolation
// can otherwise expose the aerial through the finer asphalt between them.
function luzHeight(terrainY: (x: number, z: number) => number) {
  const heights = new Map<string, number>();
  function sample(x: number, z: number) {
    const key = x + "," + z;
    if (!heights.has(key)) heights.set(key, terrainY(x,z));
    return heights.get(key)!;
  }
  return (x: number, z: number) => {
    const i = Math.floor(x), j = Math.floor(z), u = x-i, v = z-j;
    const sheet = sample(i+1,j) * Math.min(u,1-v) + sample(i,j+1) * Math.min(v,1-u) +
      (u+v <= 1 ? sample(i,j) * (1-u-v) : sample(i+1,j+1) * (u+v-1));
    return Math.max(terrainY(x,z), sheet);
  };
}

// Fill only the exposed ground between the unkerbed end and X3's
// entrance polygon. The shoulder is inferred. Keep it distinct from
// the traced asphalt and tuck the far edge below X3's existing paving.
function luzMargin(road: Mesh<PlaneGeometry>, grade: (x: number, z: number) => number) {
  const across = road.geometry.parameters.widthSegments;
  const rows = 16;
  const grid = new PlaneGeometry(1, 1, across, rows);
  const p = road.geometry.attributes.position;
  const [a,b] = data.calleDeLaLuz.points;
  const dx = a[0]-b[0], dz = a[1]-b[1];
  for (let i = 0; i <= across; i++) {
    const x = p.getX(i), z = p.getZ(i);
    let end = 0;
    while (end < 0.5 && !pointInPoly(x+dx*end, z+dz*end, NORTH_ENTRANCE_RING)) end += 0.005;
    for (let j = 0; j <= rows; j++) {
      const t = (end + 0.01) * (1 - j/rows);
      const u = x+dx*t, v = z+dz*t;
      const y = j === rows ? p.getY(i) : grade(u,v) - B0_OFFSET - (j === 0 ? 0.025 : 0);
      grid.attributes.position.setXYZ(j*(across+1)+i, u, y, v);
    }
  }
  grid.computeVertexNormals();
  const margin = new Mesh(grid, new MeshStandardMaterial({ color: "#887f71", roughness: 1 }));
  margin.name = "gregorio-luz-margin";
  margin.userData = { referenceSurface: true, noBatch: true, confidence: "inferred" };
  margin.receiveShadow = true;
  return margin;
}

// Base draws the driveway beside raised Loira asphalt. X3 drops its terrain
// under roads. Close the exposed section along the actual draped edges
// without extending the paving or moving the walking surface.
function closeEdges(floors: Mesh[]) {
  const sides = new MeshBuilder();
  const [a,b] = data.calleDeLaLuz.points;
  const atMouth = (x: number, z: number) =>
    Math.abs((x-a[0]) * (b[0]-a[0]) + (z-a[1]) * (b[1]-a[1])) < 0.001;
  for (const floor of floors) {
    const edges = new EdgesGeometry(floor.geometry, 180);
    const p = edges.getAttribute("position");
    for (let i = 0; i < p.count; i += 2) {
      const x = p.getX(i), z = p.getZ(i), u = p.getX(i+1), v = p.getZ(i+1);
      // The two grids share this row. Neither needs an internal skirt.
      if (atMouth(x,z) && atMouth(u,v)) continue;
      sides.quad([x, p.getY(i), z], [u, p.getY(i+1), v],
        [u, siteY(u,v) - 0.6, v], [x, siteY(x,z) - 0.6, z]);
    }
    edges.dispose();
  }
  const rim = new Mesh(sides.build(), new MeshStandardMaterial({ color: "#82776a", side: DoubleSide }));
  rim.name = "gregorio-surface-edges";
  rim.receiveShadow = true;
  return rim;
}

// The two painted planes stand 25 mm proud of the white frieze. Fill
// behind them and return the lower edge, keeping Base's exact face planes.
// These sections and the hardware brackets are inferred, not surveyed.
function mounts(group: Group) {
  const white = new MeshStandardMaterial({ color: "#f4f2ec" });
  for (const name of ["gregorio-sign-se", "gregorio-sign-ne"]) {
    const face = group.getObjectByName(name) as Mesh<PlaneGeometry>;
    const { width, height } = face.geometry.parameters;
    const backing = new Mesh(new BoxGeometry(width, height, 0.026), white);
    backing.position.z = -0.014;
    const lip = new Mesh(new BoxGeometry(width + 0.024, 0.012, 0.04), white);
    lip.position.set(0, -height / 2 - 0.006, -0.011);
    // Siblings retain the same frame through static batching.
    for (const part of [backing, lip]) {
      part.applyMatrix4(face.matrix);
      face.parent!.add(part);
    }
  }

  const { id, pivot, rest } = data.calleDeLaLuz.barrier;
  const arm = group.getObjectByName(id)!;
  const length = Math.hypot(rest[0] - pivot[0], rest[1] - pivot[1]);
  // The boom stays level across the crossfall. Bed the rest plate into
  // the road and attach the sensor and hub to the post and cabinet.
  const steel = new MeshStandardMaterial({ color: "#514d48", roughness: 0.65 });
  const pad = new Mesh(new BoxGeometry(REST_POST.plate, 0.1, REST_POST.plate), steel);
  pad.position.set(length, -0.05, 0);
  const sensor = new Mesh(new BoxGeometry(0.07, 0.015, 0.06), steel);
  sensor.position.set(length - REST_POST.size / 2, 0.49 - 0.0075, 0);
  const hub = new Mesh(new BoxGeometry(0.16, 0.05, 0.16), steel);
  hub.position.set(-0.04, BOOM_HEIGHT + BOOM_DEPTH / 2 - 0.06 - 0.025, -0.09);
  arm.add(pad, sensor, hub);
}

// Exterior context across Loira. Stay in Base metres until north-lanes-outdoors
// applies its offset. No new walking floor, entry point or access exception.
export async function addGregorio(stage: Scene, shared: Set<object>, terrain: Object3D[], existing: number[][], solids: P2[][], terrainY: (x: number, z: number) => number) {
  const site = new Scene();
  const plants = new Map<SpriteKind, SpritePlacement[]>();
  function collect(_: Scene, kind: SpriteKind, rows: SpritePlacement[]) {
    // Keep the five already inherited stems. The new lawns cover their roots.
    const extra = rows.filter(p => !existing.some(([x,z]) => x === p.x && z === p.z));
    plants.set(kind, [...plants.get(kind) ?? [], ...extra]);
  }
  addGregorioRestaurant(site, collect);
  addGregorioSurroundings(site, collect);
  const group = new Group();
  group.name = "gregorio-exterior";
  group.add(...site.children);
  group.updateMatrixWorld(true);
  mounts(group);
  // The sign's small camper arrow projects past the plinth on the Loira
  // side. Block the actual oriented parts, leaving the space between free.
  const sign = group.getObjectByName(data.monumentSign.id)!;
  sign.traverse(part => {
    if (!(part instanceof Mesh)) return;
    part.geometry.computeBoundingBox();
    const { min, max } = part.geometry.boundingBox!;
    // The projecting camper arrow is narrower than the player. Keep the
    // same shoulder clearance as drawnSolids at its board and post so
    // there is no stranded foothold between the sign and the boundary.
    const pad = part.parent === sign ? 0.04 : 0.23;
    solids.push([[min.x-pad,min.z-pad], [max.x+pad,min.z-pad],
      [max.x+pad,max.z+pad], [min.x-pad,max.z+pad]].map(([u,v]): P2 => {
      const { x, z } = new Vector3(u,0,v).applyMatrix4(part.matrixWorld);
      return [x,z];
    }));
  });
  const floors = [data.drivewayForecourt, data.swRaisedLawn, data.neLawnIsland, data.calleDeLaLuz]
    .map(f => group.getObjectByName(f.id) as Mesh);
  for (const floor of floors) {
    floor.userData.referenceSurface = true;
    floor.userData.noBatch = true;
  }
  floors[3].geometry.dispose();
  floors[3].geometry = luzGrid();
  const luzY = luzHeight(terrainY);
  for (const floor of [floors[0], floors[3]]) {
    const grade = floor === floors[3] ? luzY : terrainY;
    const position = floor.geometry.attributes.position;
    for (let j = 0; j < position.count; j++) {
      position.setY(j, apronY(position.getX(j), position.getZ(j), position.getY(j), grade));
    }
    floor.geometry.computeVertexNormals();
    floor.geometry.computeBoundingSphere();
  }
  // Keep the painted blocks and barrier on their road after draping.
  const luz = data.calleDeLaLuz;
  for (const part of floors[3].parent!.children) {
    const { x, z } = part.position;
    const kerb = part instanceof Mesh && part.geometry instanceof BoxGeometry &&
      distToPolyline(x,z,luz.yellowWhiteKerb as P2[]) < 0.001;
    if (kerb || part.name === luz.barrier.id) {
      const road = siteY(x,z) + 0.27;
      part.position.y += apronY(x,z,road,terrainY) - road;
    }
  }
  const margin = luzMargin(floors[3] as Mesh<PlaneGeometry>, luzY);
  group.add(margin, closeEdges([...floors, margin]));
  const ray = new Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const models = await Promise.all([...plants.keys()].map(kind => plantModel(kind, kind !== "tree")));
  let i = 0;
  for (const [kind, rows] of plants) {
    const model = models[i++];
    if (!model) throw Error("Missing Gregorio model " + kind);
    const poses = rows.map(({x,z,scale = 1}) => {
      ray.ray.origin.set(x, 40, z);
      const floor = ray.intersectObjects(floors, false)[0];
      const ground = ray.intersectObjects(terrain, false)[0];
      const y = Math.max(floor?.point.y ?? -Infinity, (ground?.point.y ?? -Infinity) - B0_OFFSET);
      if (!isFinite(y)) throw Error("Missing Gregorio support " + [x,z]);
      return new Matrix4().makeRotationY(plantYaw(x,z)).scale(new Vector3(scale,scale,scale)).setPosition(x,y,z);
    });
    model.traverse(o => {
      if (!(o instanceof Mesh)) return;
      shared.add(o.geometry);
      const mesh = new InstancedMesh(o.geometry, o.material, rows.length);
      mesh.name = "plant:" + kind;
      mesh.userData.confidence = "estimated";
      poses.forEach((m,j) => mesh.setMatrixAt(j, new Matrix4().multiplyMatrices(m,o.matrixWorld)));
      group.add(mesh);
    });
  }

  // Skip the Inspect outline. Preserve extrusion groups intact (a partial
  // material batch would double-draw shared stone walls alongside the roofs).
  const outlines: Line[] = [];
  group.traverse(o => {
    if (o instanceof Line) outlines.push(o);
    if (o instanceof Mesh && Array.isArray(o.material)) o.userData.noBatch = true;
  });
  for (const line of outlines) line.removeFromParent();
  batchStatic(group);
  // Base and GLTF caches outlive region transitions. Bind MRT only on copies.
  const copies = new Map<Material, Material>();
  group.traverse(o => {
    if (!(o instanceof Mesh)) return;
    const materials = [o.material].flat().map(m => {
      if (!copies.has(m)) {
        for (const value of Object.values(m)) if (value instanceof Texture) shared.add(value);
        copies.set(m, m.clone());
      }
      return copies.get(m)!;
    });
    o.material = Array.isArray(o.material) ? materials : materials[0];
  });
  stage.add(group);
}
