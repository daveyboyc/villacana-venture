import { BoxGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, type Scene } from "three";
import clipping from "polygon-clipping";
import map from "../../../public/map/skeleton.json";
import { plasterMaterial, standardMaterial } from "../../materials";
import { segmentStrip, shapeOf } from "../../mesh-kit";
import { archWall, carriageLamp, tunnelSide } from "../scene/tunnel";
import { MeshBuilder } from "../util/mesh";
import { buildSilvia } from "./silvia";
import { northLane } from "./northLane";
import { setSilviaPavingUvs, silviaPavingMaterial } from "../../silvia-paving";
import { surfaceGeometry } from "../../smooth-path";
import { tunnel } from "../../tunnel-kit";
import { frameFrom, pointInPoly, toLocal, toWorld, type P2 } from "../util/geom";
import { rectRing } from "../scene/site";
import { gate as isabelGate } from "../areas/NP4/plan";
import { station } from "../areas/W1/plan";

type Ground = (x: number, z: number) => number;

// Portal endpoints are vertex indices on Base's short ends, in ring order.
// Skip ALL segments of each mouth, including collinear intermediate vertices.
// These are estimated returns, not surveyed openings or new route connections.
const hosts: [string, string, number, number, number, number][] = [
  ["tun-002", "6265201UF1366N_part2", 3,4, 0,1],
  ["tun-003", "6165501UF1366N_part3", 4,5, 8,1],
  ["tun-004", "6165501UF1366N_part6", 4,0, 1,3],
  ["tun-005", "6266601UF1366N_part3", 6,7, 1,3],
  ["tun-006", "6266601UF1366N_part1", 2,3, 0,1],
  ["tun-007", "6265401UF1366N_part1", 1,2, 3,0],
  ["tun-008", "6265401UF1366N_part2", 6,7, 2,3],
];
const midpoint = ([x,z]: P2, [u,v]: P2): P2 => [(x+u)/2, (z+v)/2];
const distance = ([x,z]: P2, [u,v]: P2) => Math.hypot(x-u,z-v);

// The arch and its supporting return use the same span along the passage.
const archStart = -0.015, archDepth = 0.25;

export const passages = hosts.map(([id, host, a,b,c,d]) => {
  const building = map.buildings.find(o => o.id === host);
  if (!building?.passage) throw Error("Missing tunnel host " + host);
  const ring = building.ring as P2[];
  if ([a,b,c,d].some(i => !ring[i])) throw Error("Changed tunnel outline " + host);
  const start = midpoint(ring[a],ring[b]), end = midpoint(ring[c],ring[d]);
  const frame = frameFrom(start, [end[0]-start[0],end[1]-start[1]]);
  const plan = tunnel({
    length: distance(start,end), height: 2.6, pattern: "square",
    width: Math.min(distance(ring[a],ring[b]),distance(ring[c],ring[d])),
  });
  const edges: [P2,P2][] = [];
  for (const [i,j] of [[b,c],[d,a]]) {
    for (let k=i; k!==j; k=(k+1)%ring.length) {
      // Two side mouths. Edge 0–1 spans the existing NP3 public alley,
      // between its 0.53 m and 2.20 m returns. Edge 3–4 takes the public
      // lane from the north-west.
      if (id === "tun-005" && (k === 0 || k === 3)) continue;
      edges.push([ring[k],ring[(k+1)%ring.length]]);
    }
  }
  const mouths: [P2,P2][] = [[ring[a],ring[b]], [ring[c],ring[d]]];
  // At Cervantes the roof projects over the street. Spring the arch
  // from the first pair of wall corners inside the street setback.
  if (id === "tun-008") mouths[0] = [ring[5],ring[0]];
  if (id === "tun-005") {
    // Both feet of the west arch stand beside a side mouth. Carry each
    // down to grade on a short return no deeper than the arch.
    const [p,q] = mouths[1];
    for (const corner of [p,q]) {
      const foot = frameFrom(corner, [p[1]-q[1],q[0]-p[0]]);
      edges.push([toWorld(foot,archStart,0),toWorld(foot,archStart+archDepth,0)]);
    }
  }
  return { id, host, frame, plan, ring, edges, mouths, floors: building.floors };
});

// Fit a local receiver box while entering a passage. The default Elena
// frustum misses the north-west returns, and the Picasso box misses tun-006.
// Keep the usual shadow resolution elsewhere, including the Elena heroes.
const shadowZones = passages.map(({ frame, plan }) => {
  const [x,z] = toWorld(frame,plan.length/2,0);
  return { x, z, bounds: { x0:x-42, x1:x+42, z0:z-42, z1:z+42 } };
});

export function passageShadow(x: number, z: number, previous?: typeof shadowZones[number]) {
  if (previous && Math.hypot(previous.x-x,previous.z-z) < 15) return previous;
  return shadowZones.find(p => Math.hypot(p.x-x,p.z-z) < 11);
}

const isabel = passages.find(p => p.id === "tun-007")!;

// #802 owns the level cross lane. Descend over the last four metres
// instead of snapping to successively nearer terrain samples at its edge.
function isabelGrade(x: number, z: number, pad: number) {
  const [s,c] = toLocal(isabel.frame,x,z);
  if (s < 0 || s > isabel.plan.length+0.1+pad || Math.abs(c)>isabel.plan.half+0.15+pad) return;
  const run = toLocal(isabelGate,x,z)[0]-2.3;
  if (run < 4) return Math.max(0,run/4);
}

const cervantes = passages.find(p => p.id === "tun-008")!;

export function facesPassage(x: number, z: number) {
  return passages.some(p => pointInPoly(x,z,p.ring));
}

// The Cervantes edge is inside the first 30 cm of the host. Keep the
// existing street paving and its walking level right up to the opening.
export function cervantesMouth(x: number, z: number) {
  const { frame, plan } = cervantes;
  const [s, q] = toLocal(frame,x,z);
  return s >= -0.2 && s < 0.6 && Math.abs(q) < plan.half-0.35 && station(x,z)[1] >= -1.16;
}

// Blend the measured street edge to the Base terrain continuously.
// Discrete neighbour samples leave a series of false risers on this slope.
function cervantesGrade(x: number, z: number, pad: number) {
  const [s,q] = toLocal(cervantes.frame,x,z);
  if (s < -pad || s > 2.5 || Math.abs(q) > cervantes.plan.half+0.1+pad) return;
  const run = -station(x,z)[1]-1.16;
  if (run >= 1.3) return;
  return Math.max(0, run/1.3);
}

/** Fraction of terrain height above the adjoining level streets. */
export function passageGrade(x: number, z: number, pad = 0) {
  return cervantesGrade(x,z,pad) ?? isabelGrade(x,z,pad);
}

// A single closed bay on the longest uninterrupted wall. Derive its
// plane from that wall (the centreline alone misses the registry jogs).
function windowBay(group: Group, p: P2, q: P2, centre: P2, top: number, ground: Ground) {
  const span = distance(p,q);
  const edge = frameFrom(p,[q[0]-p[0],q[1]-p[1]]);
  const side = -Math.sign(toLocal(edge,...centre)[1]);
  const floor = ground(...midpoint(p,q));
  const bay = { side, kind:"window" as const, from:span/2-0.46, to:span/2+0.46 };
  const plan = tunnel({ length:span, width:2*Math.abs(toLocal(edge,...centre)[1]),
    height:top-floor, pattern:"square", bays:[bay] });
  const origin = toWorld(edge,0,-side*(plan.half+0.06));
  const frame = frameFrom(origin,[edge.ax,edge.az]);
  const painted = new MeshBuilder(), timberDark = new MeshBuilder(), terra = new MeshBuilder();
  const ironB = new MeshBuilder(), lantern = new MeshBuilder();
  const { box, tiledWindow } = tunnelSide({ painted, timberDark, timber:timberDark, terra },frame,plan,floor,side);
  // The neighbouring stucco is only 6 cm behind the passage face.
  // Keep the louvres and the face of their backing in front of it.
  // Batch the shadow behind the slats with the lamp's dark ironwork.
  // Identical timber on both surfaces reads as a flat panel in shade.
  tiledWindow(span/2,(bay.to-bay.from)/2,0.04,ironB);
  // Close the sill base below grade and line the reveals up to the timber.
  box(painted,bay.from,bay.to,-0.12,0,-0.25,0);
  for (const at of [bay.from,bay.to]) box(painted,at-0.018,at+0.018,-0.25,0.018,1,2.08);
  carriageLamp({ ironB, lantern },box,bay.from-0.48,1.97);
  function add(label: string, builder: MeshBuilder, color: number) {
    const mesh = new Mesh(builder.build(),standardMaterial({color}));
    mesh.name = group.name+label;
    mesh.castShadow = true;
    group.add(mesh);
  }
  add("-reveal",painted,0xf7f7ee);
  add("-shutters",timberDark,0xa6754e);
  add("-sill",terra,0xb7704b);
  add("-lamp",ironB,0x302d29);
  add("-glass",lantern,0xffedbe);
  return plan.sides.find(s => s.side === side)!.walls;
}

function portal(group: Group, [a,b]: [P2,P2], top: number, white: MeshStandardMaterial) {
  // Opening endpoints are in ring order. Work inwards from each edge.
  const frame = frameFrom(midpoint(a,b), [a[1]-b[1],b[0]-a[0]]);
  const half = distance(a,b)/2;
  const spring = top-0.83;
  const arch = new Mesh(archWall(frame,archStart,half+0.055,spring-0.04,top,half-0.065,spring,archDepth,0.72),white);
  arch.name = group.name+"-arch";
  arch.castShadow = true;
  group.add(arch);
}

export function buildPassages(stage: Scene, solids: P2[][], shared: Set<object>, ground: Ground) {
  const white = plasterMaterial("#f7f7ee");
  const trim = standardMaterial({color: 0xfffdf5, roughness: 0.94});
  const tile = silviaPavingMaterial();
  for (const { id, host, frame, plan, ring, edges, mouths, floors } of passages) {
    const group = new Group();
    group.name = id;
    group.userData.host = host;
    stage.add(group);
    const { length, height } = plan;
    const y = (s: number) => ground(...toWorld(frame,s,0));
    const top = Math.max(...Array.from({length: 21}, (_,i) => y(i*length/20))) + height;
    // Preserve the complete 2.2 m photographed Dalí face, including the
    // shutters and roof. Cut the new shell at the back of its returns.
    const face = id !== "tun-002" ? frame : frameFrom([frame.ox,frame.oz], [ring[3][1]-ring[4][1], ring[4][0]-ring[3][0]]);
    const inset = ([x,z]: P2) => id === "tun-002" ? toLocal(face,x,z)[0]-2.2 :
      id === "tun-008" ? -0.95-station(x,z)[1] : 1;
    const shell = id === "tun-002"
      ? clipping.intersection([ring], [rectRing(face,2.2,length+1,-plan.width,plan.width)])[0][0] as P2[]
      : ring;
    // Meet the existing roof behind the Dalí shutters. The other
    // hosts retain the registry upper storey depth.
    const roofY = id === "tun-002" ? 6.06 : top + floors*map.floorHeight-height;
    const roof = new Mesh(new ExtrudeGeometry(shapeOf(shell), {
      depth: roofY-top, bevelEnabled: false,
    }).rotateX(-Math.PI/2), white);
    roof.name = id+"-upper";
    roof.position.y = top;
    roof.castShadow = true;
    group.add(roof);

    // Follow the same local ground as the player, including the raised
    // apron. Use metric paving UVs in passage coordinates.
    const paved = id === "tun-005"
      ? clipping.difference([ring], [northLane(group,ring,top,white,ground)])
      : [[ring]];
    const floor = surfaceGeometry(paved, ground, 0.008, ["tun-004","tun-005","tun-007","tun-008"].includes(id) ? 5 : 4);
    setSilviaPavingUvs(floor, (x,_y,z) => {
      const [s,q] = toLocal(frame,x,z);
      return [q,s];
    });
    const paving = new Mesh(floor,tile);
    paving.name = id+"-tiles";
    group.add(paving);

    const detail = id !== "tun-002";
    if (detail) for (const mouth of mouths) portal(group,mouth,top,white);
    const longest = edges.reduce((a,b) => distance(...a) >= distance(...b) ? a : b);
    for (const [p,q] of edges) {
      const u = inset(p), v = inset(q);
      if (u <= 0 && v <= 0) continue;
      const cut = (): P2 => [p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)];
      const a = u<0 ? cut() : p, b = v<0 ? cut() : q;
      const span = distance(a,b);
      const strip = (name: string, width: number, base: number, end: number, mat: MeshStandardMaterial, from=0, to=span) => {
        const kerb = name === "-kerb";
        const geom = new BoxGeometry(to-from,end-base,width,kerb ? Math.ceil(span/0.25) : 1);
        if (kerb) {
          const pos = geom.attributes.position;
          for (let i=0; i<pos.count; i++) {
            const t = pos.getX(i)/span+0.5;
            const y = ground(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);
            pos.setY(i, pos.getY(i)+y);
          }
          geom.computeVertexNormals();
        }
        const mesh = new Mesh(geom,mat);
        const t = (from+to)/(2*span);
        const x = a[0]+(b[0]-a[0])*t, z = a[1]+(b[1]-a[1])*t;
        mesh.position.set(x,(base+end)/2,z);
        mesh.rotation.y = Math.atan2(a[1]-b[1],b[0]-a[0]);
        mesh.name = id+name;
        mesh.castShadow = !kerb;
        group.add(mesh);
      };
      const low = Math.min(ground(...a),ground(...b))-0.25;
      if (detail && p === longest[0]) {
        const walls = windowBay(group,a,b,toWorld(frame,length/2,0),top,ground);
        for (const [from,to] of walls) strip("-return",0.12,low,top,white,from,to);
      } else strip("-return",0.12,low,top,white);
      strip("-kerb",0.20,-0.12,0.13,trim);
      solids.push(segmentStrip(a,b,0.64));
    }
  }

  buildSilvia(stage, solids, ground);

  // Isolate the cached Base palette from the pilot shader and loader disposal.
  const palette = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  stage.traverse(o => {
    if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
    o.receiveShadow = true;
    const source = o.material;
    if (!palette.has(source)) {
      const local = source.clone();
      // Back faces alone start at the soffit. With shadow bias that leaks
      // a bright line into the ceiling joint. Include the upper faces too.
      if (source === white) local.shadowSide = DoubleSide;
      if (source.map && source.map === white.map) shared.add(source.map);
      if (source.normalMap && source.normalMap === white.normalMap) shared.add(source.normalMap);
      local.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>",
          "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.36,0.38,0.42);");
      };
      palette.set(source, local);
    }
    o.material = palette.get(source)!;
  });
}
