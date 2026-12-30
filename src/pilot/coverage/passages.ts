import { BoxGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, type Scene } from "three";
import clipping from "polygon-clipping";
import map from "../../../public/map/skeleton.json";
import { plasterMaterial, standardMaterial } from "../../materials";
import { segmentStrip, shapeOf } from "../../mesh-kit";
import { silviaPlacement, silviaRotation, silviaWorld } from "../../silvia-map";
import { createSilviaTunnel, silviaPlan, silviaTunnel } from "../../silvia-tunnel";
import { setSilviaPavingUvs, silviaPavingMaterial } from "../../silvia-paving";
import { surfaceGeometry } from "../../smooth-path";
import { tunnel } from "../../tunnel-kit";
import { frameFrom, pointInPoly, toLocal, toWorld, type P2 } from "../util/geom";
import { rectRing } from "../scene/site";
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
      // Third mouth of the T junction. Edge 0–1 spans the existing
      // NP3 public alley, between its 0.53 m and 2.20 m returns.
      if (id === "tun-005" && k === 0) continue;
      edges.push([ring[k],ring[(k+1)%ring.length]]);
    }
  }
  return { id, host, frame, plan, ring, edges, floors: building.floors };
});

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
export function cervantesGrade(x: number, z: number, terrain: number) {
  const [s,q] = toLocal(cervantes.frame,x,z);
  if (s < 0 || s > 2.5 || Math.abs(q) > cervantes.plan.half+0.1) return;
  const run = -station(x,z)[1]-1.16;
  if (run >= 1.3) return;
  return terrain * Math.max(0, run/1.3);
}

export function buildPassages(stage: Scene, solids: P2[][], shared: Set<object>, ground: Ground) {
  const white = plasterMaterial("#f7f7ee");
  const trim = standardMaterial({color: 0xfffdf5, roughness: 0.94});
  const tile = silviaPavingMaterial();
  for (const { id, host, frame, plan, ring, edges, floors } of passages) {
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
    group.add(roof);

    // Follow the same local ground as the player, including the raised
    // apron. Use metric paving UVs in passage coordinates.
    const floor = surfaceGeometry([[ring]], ground, 0.008, id === "tun-008" ? 5 : 4);
    setSilviaPavingUvs(floor, (x,_y,z) => {
      const [s,q] = toLocal(frame,x,z);
      return [q,s];
    });
    const paving = new Mesh(floor,tile);
    paving.name = id+"-tiles";
    group.add(paving);

    for (const [p,q] of edges) {
      const u = inset(p), v = inset(q);
      if (u <= 0 && v <= 0) continue;
      const cut = (): P2 => [p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)];
      const a = u<0 ? cut() : p, b = v<0 ? cut() : q;
      const span = distance(a,b);
      const strip = (name: string, width: number, base: number, end: number, mat: MeshStandardMaterial) => {
        const kerb = name === "-kerb";
        const geom = new BoxGeometry(span,end-base,width,kerb ? Math.ceil(span/0.25) : 1);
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
        const [x,z] = midpoint(a,b);
        mesh.position.set(x,(base+end)/2,z);
        mesh.rotation.y = Math.atan2(a[1]-b[1],b[0]-a[0]);
        mesh.name = id+name;
        group.add(mesh);
      };
      const low = Math.min(ground(...a),ground(...b))-0.25;
      strip("-return",0.12,low,top,white);
      strip("-kerb",0.20,-0.12,0.13,trim);
      solids.push(segmentStrip(a,b,0.64));
    }
  }

  // Keep Silvia's four single leaves, pebble inset, plaque, lamp and full
  // pots. Do not transplant the study's unregistered garden beyond the exit.
  const silvia = createSilviaTunnel(true, undefined, false);
  const [x,z] = silviaPlacement.entry;
  silvia.rotation.y = silviaRotation;
  silvia.position.set(x,ground(...silviaWorld(0,silviaPlan.length/2))-0.05,z);
  stage.add(silvia);
  for (const { at: [u,s], radius } of silviaTunnel.pots) {
    solids.push(segmentStrip(silviaWorld(u,s-radius-0.2),silviaWorld(u,s+radius+0.2),2*(radius+0.2)));
  }

  // Isolate the cached Base palette from the pilot shader and loader disposal.
  const palette = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  stage.traverse(o => {
    if (!(o instanceof Mesh) || !(o.material instanceof MeshStandardMaterial)) return;
    o.receiveShadow = true;
    const source = o.material;
    if (!palette.has(source)) {
      const local = source.clone();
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
