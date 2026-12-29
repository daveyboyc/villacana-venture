import { BoxGeometry, BufferAttribute, Group, Mesh, type Material } from "three";
import groundPlan from "../../../data/ground_plan_north_lanes.json";
import { buildJuanGrisPergolas, juanGrisPergolas, juanGrisPergolaPostRings } from "../../shared/juanGrisPergolas";
import { buildLoiraWall, wallData } from "../../shared/loiraGeometry";
import type { Mats } from "../scene/materials";
import { MeshBuilder, type V3 } from "../util/mesh";
import { pointInPoly, type P2 } from "../util/geom";
import { x3Y } from "../areas/X3/plan";
import type { BaseFamily } from "./baseLoader";
import { resolveCoverage } from "./registry";

const records = resolveCoverage(juanGrisPergolas.map(p => ({
  sourceId: p.id, source: "data/juan_gris_pergolas.json",
  evidence: p.evidence, access: "unknown", confidence: "estimated",
  parts: ["wall", "bearer", "post-0", "post-1", ...Array.from({ length: p.beams }, (_, i) => "rafter-" + i)]
    .map(name => ({ id: p.id + ":" + name, collision: name.startsWith("post-") })),
})));

// Every post is outside today's public route. Retain its actual footprint for
// future lane work. Do not infer access from the presence of paving.
const postRings = juanGrisPergolaPostRings();

/** The lane is above the horizon plane. Drape the source centreline and a
 * narrow soil shoulder through the post feet. The Picasso mouth is authored. */
function supportStrip(m: Mats, terrain: Material) {
  const paving = groundPlan.surfaces.find(s => s.id === "juan-gris-paving")!;
  const line = paving.lines![0].slice(0, -1) as P2[];
  const half = paving.width! / 2;
  const tiles = new MeshBuilder(), soil = new MeshBuilder(), skirt = new MeshBuilder();
  const normals = line.slice(1).map(([x,z], i) => {
    const dx = x - line[i][0], dz = z - line[i][1], length = Math.hypot(dx, dz);
    return [-dz / length, dx / length];
  });
  const offsets = line.map((_, i) => {
    const a = normals[Math.max(i - 1, 0)], b = normals[Math.min(i, normals.length - 1)];
    const k = 1 + a[0]*b[0] + a[1]*b[1];
    return [(a[0]+b[0])/k, (a[1]+b[1])/k];
  });
  let u = 0;
  for (let i = 0; i < line.length - 1; i++) {
    const [x,z] = line[i], dx = line[i+1][0] - x, dz = line[i+1][1] - z;
    const steps = Math.ceil(Math.hypot(dx,dz) * 5);
    function at(t: number, offset: number, lift = 0): V3 {
      const a = offsets[i], b = offsets[i+1];
      const px = x + dx*t + offset*(a[0]*(1-t)+b[0]*t);
      const pz = z + dz*t + offset*(a[1]*(1-t)+b[1]*t);
      return [px, x3Y(px,pz) + lift, pz];
    }
    // Close both cut ends down to the horizon, including the raised tile edge.
    const h = paving.raise! + 0.055;
    function end(t: number, left: number, right: number, height: number) {
      const [a,b] = t === 0 ? [left,right] : [right,left];
      skirt.quad(at(t,a,-2), at(t,b,-2), at(t,b,height), at(t,a,height));
    }
    if (i === 0) {
      end(0, -1.1, half, h);
      end(0, half, 1.25, 0);
    }
    if (i === line.length - 2) {
      end(1, -1.1, half, h);
      end(1, half, 1.25, 0);
    }
    for (let j=0; j<steps; j++) {
      const a = j/steps, b = (j+1)/steps;
      tiles.quad(at(a,half,h),at(b,half,h),at(b,-half,h),at(a,-half,h),u);
      tiles.quad(at(a,half),at(b,half),at(b,half,h),at(a,half,h),u);
      soil.quad(at(a,1.25),at(b,1.25),at(b,half),at(a,half),u);
      soil.quad(at(a,-half,h),at(b,-half,h),at(b,-1.1,h),at(a,-1.1,h),u);
      skirt.quad(at(a,1.25,-2),at(b,1.25,-2),at(b,1.25),at(a,1.25),u);
      skirt.quad(at(a,-1.1,h),at(b,-1.1,h),at(b,-1.1,-2),at(a,-1.1,-2),u);
      u += Math.hypot(dx,dz) / steps;
    }
  }
  return [new Mesh(tiles.build(), m.terracotta), new Mesh(soil.build(),m.soil), new Mesh(skirt.build(),terrain)];
}

export function buildInheritedJuanGris(m: Mats, terrain: Material) {
  const root = new Group();
  root.name = "inherited-juan-gris";
  const beams = buildJuanGrisPergolas(x3Y, { plaster: m.painted, timber: m.timberDark });
  const owners = new Map(records.flatMap(r => r.parts.map(part => [part.id, r] as const)));
  const available = new Set(postRings);
  for (const mesh of beams.children) {
    const id = mesh.userData.partId;
    const record = owners.get(id);
    if (!record || record.sourceId !== mesh.userData.sourceId) throw Error("Unexpected inherited part " + id);
    owners.delete(id);
    mesh.userData.owner = record.owner;
    if (record.parts.find(p => p.id === id)?.collision) {
      const ring = [...available].find(r => pointInPoly(mesh.position.x, mesh.position.z, r));
      if (!ring) throw Error("Unmatched inherited post " + id);
      available.delete(ring);
      mesh.userData.footprint = ring;
    }
    if (record.mode === "authored") mesh.visible = false;
  }
  if (owners.size) throw Error("Missing inherited part " + owners.keys().next().value);
  // At this exact source vertex the richer Picasso wall and its planter begin.
  const seam = wallData.points.findIndex(([x,z]) => x === -153 && z === -43);
  if (seam < 1) throw Error("Missing Loira wall handoff");
  const wall = buildLoiraWall(x3Y, { plaster:m.painted, iron:m.ironBlack, tile:m.terracotta }, seam);
  // The Loira coping falls away by 45 mm near the east end of the west
  // cap. Bed that end in plaster without moving or resizing any Base part.
  const cap = beams.children.find(o => o.userData.partId === "juan-gris-pergola-west:wall");
  if (cap instanceof Mesh && cap.visible) {
    const { width, height, depth } = cap.geometry.parameters;
    const bed = new Mesh(new BoxGeometry(width * 0.30, 0.065, depth - 0.02), m.painted);
    bed.name = "loira-coping-bed";
    bed.rotation.copy(cap.rotation);
    bed.position.copy(cap.position);
    bed.translateX(width * 0.35);
    bed.translateY(-height / 2 - 0.031);
    wall.add(bed);
  }
  root.add(beams, wall, ...supportStrip(m,terrain));
  root.traverse(obj => {
    if (obj instanceof Mesh) {
      const g = obj.geometry;
      if (!g.hasAttribute("aSeed")) g.setAttribute("aSeed",new BufferAttribute(new Float32Array(g.attributes.position.count),1));
      obj.receiveShadow = true;
    }
  });
  return root;
}

export function pergolaFamily(m: Mats, terrain: Material): BaseFamily {
  return {
    id: "juan-gris-pergolas",
    shared: [m.painted, m.timberDark, m.ironBlack, m.terracotta, m.soil, terrain],
    build(stage, solids) {
      const group = buildInheritedJuanGris(m, terrain);
      stage.add(group);
      group.traverseVisible(o => {
        if (o.userData.footprint) solids.push(o.userData.footprint);
      });
    },
  };
}
