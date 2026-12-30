import { stoneLines, stoneVerges, tiledLines } from "./stone-paths";
import { laneDrop } from "./lane-level";
import streetDressing from "../data/dali_street.json";
import daliFrontagesData from "../data/dali_frontages.json";
import {outsideLanePaving} from "./middle-pool-lane-frontages";
import {evaLaneGroundOffset,outsideEvaLane} from "./eva-lane";
import {cornerFootpathGroundOffset} from "./eva-west-frontages";
import {seawardRoadTexture} from "./seaward-paving";
import {daliBayStripeParts} from "./dali-threshold";
import {elenaPavingFor,elenaPavingTexture,elenaPavedLine,applyElenaPavingUv} from "./elena-lane-paving";
import { photoTexture,surfaceTexture} from "./materials";
import { outsideMiddleSouthForecourt } from "./middle-pool-south-gate";
import * as THREE from "three";
import { closestOnSegment, pointInRing } from "./geom";
import { addSprites, type SpritePlacement } from "./sprites";
import type { Boundary, BoundaryReference, Vec2 } from "./types";

/** Collision geometry follows the very same line that is drawn as a fence. */
export function barrierRings(barriers: Boundary[]): Vec2[][] {
  return barriers.filter((b) => b.solid).flatMap((barrier) => barrier.points.slice(1).map((b,i) => {
    const a=barrier.points[i],dx=b[0]-a[0],dz=b[1]-a[1];const length=Math.hypot(dx,dz)||1;
    const nx=dz/length*barrier.thickness/2,nz=-dx/length*barrier.thickness/2;
    return [[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]] as Vec2[];
  }));
}

/** Shared surface sampler: the walk mesh and player use the same vertex elevations. */
export function roadHeight(road: BoundaryReference["roads"][number], x: number, z: number): { height: number; distance: number } {
  let distance = Infinity, height = 0.27;
  for (let i = 0; i < road.points.length - 1; i++) {
    const a = road.points[i], b = road.points[i + 1];
    const hit = closestOnSegment(x, z, a[0], a[1], b[0], b[1]);
    if (hit.d < distance) {
      distance = hit.d;
      const t = Math.hypot(hit.x - a[0], hit.z - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
      height = (road.heights?.[i] ?? 0.27) * (1 - t) + (road.heights?.[i + 1] ?? 0.27) * t;
    }
  }
  // Lanes with their own heights keep them; the rest follow data/lane_levels.json, as the drawn paving does.
  return { height: road.heights ? height : height - laneDrop(x, z), distance };
}

export function referenceGroundHeight(reference: BoundaryReference, x: number, z: number): number {
  // The photographed Eva lane replaces the reference Eva ribbon; where it is built lifted, the ground follows it.
  const eva = evaLaneGroundOffset(x, z);
  if (eva) return 0.06 + eva;
  // The curved Eva–Dalí corner footpath (#342) is built at its own datum; the ground follows its tiles.
  const corner = cornerFootpathGroundOffset(x, z);
  if (corner) return 0.06 + corner;
  for (const road of reference.roads) {
    if (!road.heights) continue;
    const hit = roadHeight(road, x, z);
    if (hit.distance <= road.width / 2 + 0.18) return 0.06 + hit.height - 0.27;
  }
  return 0.06;
}

function clipBeforeZ(points: Vec2[], maxZ: number): Vec2[] {
  const out: Vec2[] = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p[1] <= maxZ) {
      out.push(p);
      continue;
    }
    if (i > 0 && points[i - 1][1] < maxZ) {
      const a = points[i - 1];
      const t = (maxZ - a[1]) / (p[1] - a[1]);
      out.push([a[0] + (p[0] - a[0]) * t, maxZ]);
    }
    break;
  }
  return out;
}

/** Start a lane at the edge of the lane its first point lies in, so the two sets of tiles are not drawn over each other. */
function fromLaneEdge(points: Vec2[], through?: BoundaryReference["roads"][number]): Vec2[] {
  if (!through) return points;
  const [a, b] = points, length = Math.hypot(b[0] - a[0], b[1] - a[1]), half = through.width / 2;
  if (roadHeight(through, ...a).distance >= half) return points;
  let d = 0;
  while (d < length && roadHeight(through, a[0] + (b[0] - a[0]) * d / length, a[1] + (b[1] - a[1]) * d / length).distance < half) d += 0.01;
  return [[a[0] + (b[0] - a[0]) * d / length, a[1] + (b[1] - a[1]) * d / length], ...points.slice(1)];
}

export function addBoundaryReference(scene: THREE.Scene, reference: BoundaryReference): void {
  const tiles=surfaceTexture("paving");
  const flat=(ring:Vec2[],color:string,y:number,map?:THREE.Texture,road?:BoundaryReference["roads"][number],follow=false) => {
   for(const part of outsideMiddleSouthForecourt(ring).flatMap(outsideLanePaving).flatMap(outsideEvaLane)) {
    const shape=new THREE.Shape(part.map(([x,z])=>new THREE.Vector2(x,-z)));
    const mesh=new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color,map,roughness:1}));
    if(road){applyElenaPavingUv(mesh.geometry,road);mesh.name=elenaPavingFor(road)!.id;mesh.userData.elenaPaving=true;mesh.userData.noBatch=true;}
    mesh.position.y=y;mesh.receiveShadow=true;mesh.userData.pavingSurface=true;mesh.userData.followGround=follow;scene.add(mesh);
   }
  };
  const ribbon=(points:Vec2[],width:number):Vec2[] => {
    const edge=(sign:number):Vec2[]=>points.map(([x,z],i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];const length=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      return [x+sign*(b[1]-a[1])/length*width/2,z-sign*(b[0]-a[0])/length*width/2];
    });return [...edge(1),...edge(-1).reverse()];
  };
  const cervantes=reference.roads.find(r=>r.id==="cervantes");
  for(const road of reference.roads) {
    if (!road.heights) {
      const elena=elenaPavingFor(road);
      // Calle Eva's curved west entrance onto Dalí is built by src/eva-lane.ts; skip the old straight diagonal stub across the Dalí asphalt.
      // Dalí's visible lane stops cleanly inside the seaward turning apron (dali-coastal-parking-end, z >= 216.0) so its road-edge border never cuts across the turning area.
      const pts=road.id==="eva"&&road.points.length>2?road.points.slice(1):road.id==="dali"?clipBeforeZ(road.points,216.5):road.id==="elena-south"?fromLaneEdge(road.points,reference.roads.find(r=>r.id==="cervantes")):road.points;
      // Elena north meets Cervantes flush: its paving stops at the Cervantes tiles and both follow the ground.
      const mouth=road.id==="elena-north",paved=(past:number)=>mouth?elenaPavedLine(road,cervantes,past):pts;
      const asphalt=road.surface==="asphalt",terracotta=road.surface==="terracotta";
      for(const line of tiledLines(road,paved(0.06)))flat(ribbon(line,road.width+(terracotta?0.12:0.35)),elena?.marginColor??"#f4f0e5",0.25,undefined,undefined,mouth);
      for(const line of tiledLines(road,paved(0)))flat(ribbon(line,road.width),asphalt?"#7f8384":"#ffffff",asphalt?0.273:0.27,terracotta?(elena?elenaPavingTexture():(seawardRoadTexture(road)??tiles)):undefined,elena?road:undefined,mouth);
      // Irregular stone has no margin: it runs to the lawn or wall beside it (IMG_2713).
      for(const line of stoneLines(road))flat(ribbon(line,road.width+0.12),"#ffffff",0.27,photoTexture("crazy-paving"));
      for(const outline of stoneVerges(road))flat(outline,"#ffffff",0.269,photoTexture("crazy-paving"));
      continue;
    }
    // One quad per centreline segment preserves every change of slope.
    const strip = (width: number, color: string, lift: number, map?: THREE.Texture) => {
      const ring = ribbon(road.points, width), n = road.points.length;
      const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
      let along = 0;
      for (let i = 0; i < n; i++) {
        if (i) along += Math.hypot(road.points[i][0] - road.points[i-1][0], road.points[i][1] - road.points[i-1][1]);
        for (const [side, p] of [ring[i], ring[2*n-1-i]].entries()) {
          positions.push(p[0], road.heights![i] + lift, p[1]); uvs.push(side * width, along);
        }
        if (i < n - 1) { const k = i*2; indices.push(k,k+2,k+1,k+1,k+2,k+3); }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
      geometry.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2)); geometry.setIndex(indices); geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,map,roughness:1,side:THREE.DoubleSide}));
      mesh.receiveShadow = true; mesh.userData.pavingSurface = true; scene.add(mesh);
      return ring;
    };
    const edge = strip(road.width+(road.surface==="terracotta"?0.12:0.35),"#f4f0e5",-0.015);
    strip(road.width,"#ffffff",0,tiles);
    // White retaining faces under the raised tiled approach, down to the ground.
    // A lane cut below the ground gets its walls from src/lowered-lanes.ts instead.
    const wallPositions: number[] = [];
    for (let i=0;i<edge.length;i++) {
      const a=edge[i], b=edge[(i+1)%edge.length];
      const ay=Math.max(0.05,roadHeight(road,...a).height-0.015), by=Math.max(0.05,roadHeight(road,...b).height-0.015);
      wallPositions.push(a[0],0.05,a[1],b[0],by,b[1],a[0],ay,a[1],a[0],0.05,a[1],b[0],0.05,b[1],b[0],by,b[1]);
    }
    const wallGeometry=new THREE.BufferGeometry();wallGeometry.setAttribute("position",new THREE.Float32BufferAttribute(wallPositions,3));wallGeometry.computeVertexNormals();
    scene.add(new THREE.Mesh(wallGeometry,new THREE.MeshStandardMaterial({color:"#f4f0e5",roughness:1,side:THREE.DoubleSide})));
  }
  for (const ramp of reference.ramps ?? []) {
    const [a,b] = ramp.points, dx=b[0]-a[0], dz=b[1]-a[1], length=Math.hypot(dx,dz);
    const foot = ramp.heights[0] < ramp.heights[1] ? a : b;
    const y = Math.min(...ramp.heights) + 0.01;
    const drain = new THREE.Mesh(new THREE.BoxGeometry(ramp.width,0.018,0.22),new THREE.MeshStandardMaterial({color:"#41494a",roughness:0.8}));
    drain.position.set(foot[0],y,foot[1]);drain.rotation.y=Math.atan2(dx,dz);scene.add(drain);
    for (let across=-ramp.width/2+0.06;across<ramp.width/2;across+=0.10) {
      const slat=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.012,0.20),new THREE.MeshStandardMaterial({color:"#9ca3a1"}));
      slat.position.set(foot[0]+dz/length*across,y+0.016,foot[1]-dx/length*across);slat.rotation.y=drain.rotation.y;scene.add(slat);
    }
  }
  // The marked bays sit off the asphalt ribbon, and the tiled ground shows in the
  // gap (IMG_2269, IMG_2278: one continuous asphalt surface, white lines on it).
  // Pull the road-side edge onto the asphalt so the two greys and the tile strip
  // become one road. The house-side edge stays where it was.
  const asphalt="#7f8384";
  const daliRoad=reference.roads.find(r=>r.id==="dali");
  const ontoRoad=(ring:Vec2[]):Vec2[]=>{
    if(!daliRoad)return ring;
    const dist=(p:Vec2)=>{
      let best=Infinity, qx=p[0], qz=p[1];
      for(let i=0;i<daliRoad.points.length-1;i++){
        const a=daliRoad.points[i], b=daliRoad.points[i+1];
        const hit=closestOnSegment(p[0],p[1],a[0],a[1],b[0],b[1]);
        if(hit.d<best){best=hit.d;qx=hit.x;qz=hit.z;}
      }
      return {d:best,q:[qx,qz] as Vec2};
    };
    const nearest=ring.map((p,i)=>({i,d:dist(p).d})).sort((a,b)=>a.d-b.d).slice(0,2).map(r=>r.i);
    const target=daliRoad.width/2-0.45;
    return ring.map((p,i)=>{
      if(!nearest.includes(i))return p;
      const hit=dist(p);
      if(hit.d<=target)return p;
      const vx=p[0]-hit.q[0], vz=p[1]-hit.q[1], n=Math.hypot(vx,vz)||1;
      return [hit.q[0]+vx/n*target, hit.q[1]+vz/n*target];
    });
  };
  for(const ring of reference.parking.bayRings??[reference.parking.ring])flat(ontoRoad(ring),asphalt,0.275);
  const white=new THREE.MeshBasicMaterial({color:"#f6f3e8"});
  if (reference.mainParking) {
    const park = reference.mainParking;
    flat(park.ring, "#969995", 0.26);
    const noses: Record<string, Vec2> = { east: [1, 0], west: [-1, 0], north: [0, -1], south: [0, 1] };
    for (const row of park.rows) {
      const [a, b] = row.points;
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (length < 1e-6) continue;
      const ux = (b[0] - a[0]) / length, uz = (b[1] - a[1]) / length;
      const [hx, hz] = noses[row.nose];
      let nx = uz, nz = -ux;
      if (nx * hx + nz * hz < 0) { nx = -nx; nz = -nz; }
      for (let at = 0; at <= length + 0.01; at += 2.5) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(5, 0.025, 0.08), white);
        stripe.position.set(a[0] + ux * at + nx * 2.5, 0.29, a[1] + uz * at + nz * 2.5);
        stripe.rotation.y = Math.atan2(-nz, nx); scene.add(stripe);
      }
    }
  }
  const bays=reference.parking;
  const planterRings = daliFrontagesData.planters.map((p) => p.ring as Vec2[]);
  const clipOutsidePlanters = (p: Vec2, q: Vec2): Vec2 => {
    const segLen = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (segLen < 0.05) return q;
    const hits = (t: number) => {
      const pt: Vec2 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      return planterRings.some((r) => pointInRing(pt[0], pt[1], r));
    };
    if (!hits(1)) return q;
    let lo = 0, hi = 1;
    for (let k = 0; k < 14; k++) {
      const mid = (lo + hi) / 2;
      if (hits(mid)) hi = mid; else lo = mid;
    }
    const safeT = Math.max(0, lo - 0.04 / segLen);
    return [p[0] + (q[0] - p[0]) * safeT, p[1] + (q[1] - p[1]) * safeT];
  };
  for(let i=0;i<bays.bayLine.length-1;i++) {
    const a=bays.bayLine[i],b=bays.bayLine[i+1];const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    for(let at=0;at<length;at+=bays.spacing) {
      if(!(bays.bayRings??[bays.ring]).some(ring=>pointInRing(a[0]+dx/length*at+dz/length*bays.depth/2,a[1]+dz/length*at-dx/length*bays.depth/2,ring))) continue;
      const start:Vec2=[a[0]+dx/length*at,a[1]+dz/length*at];
      const end:Vec2=[start[0]+dz/length*bays.depth,start[1]-dx/length*bays.depth];
      for(const [p, rawQ] of daliBayStripeParts(start,end)) {
      const q = clipOutsidePlanters(p, rawQ);
      const stripeLen = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (stripeLen < 0.2) continue;
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(stripeLen,0.025,0.08),white);
      mesh.position.set((p[0]+q[0])/2,0.29,(p[1]+q[1])/2);
      mesh.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);

      const crossesWalk = reference.roads.filter((r) => r.surface === "terracotta").some((r) => r.points.slice(1).some((b, j) => {
        const a = r.points[j];
        return closestOnSegment(mesh.position.x, mesh.position.z, a[0], a[1], b[0], b[1]).d < r.width / 2 + 0.25;
      }));
      if (!crossesWalk) {
        scene.add(mesh);
        // Photographed T-cap at the road-side (aisle) end of each bay divider (IMG_2278, IMG_2279, IMG_2552, IMG_2699, IMG_2700).
        if (Math.hypot(p[0] - start[0], p[1] - start[1]) < 0.25) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.08), white);
          cap.position.set(p[0], 0.29, p[1]);
          cap.rotation.y = -Math.atan2(dz, dx);
          scene.add(cap);
        }
      }
      }
    }
  }
  addBoundaryFences(scene, reference.barriers);
}

/** The wire and posts are also used on Afterlight's graded Dalí aisle. */
export function addBoundaryFences(scene: THREE.Scene, barriers: Boundary[], ground?: (x: number, z: number) => number): void {
  const canvas=document.createElement("canvas");canvas.width=canvas.height=64;const ctx=canvas.getContext("2d")!;
  ctx.strokeStyle="#68756c";ctx.lineWidth=2;
  for(let x=-64;x<=128;x+=16) {ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+64,64);ctx.moveTo(x,0);ctx.lineTo(x-64,64);ctx.stroke();}
  const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  const wire=new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:0.2,side:THREE.DoubleSide});
  const rusty=wire.clone();rusty.color.set("#a56b45");
  const steel=new THREE.MeshStandardMaterial({color:"#727b72",roughness:0.85});const hedges:SpritePlacement[]=[];
  for(const fence of barriers) for(let i=0;i<fence.points.length-1;i++) {
    const a=fence.points[i],b=fence.points[i+1];const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    // The Dalí aisle fence sits on a concrete plinth (data/dali_street.json). The last
    // segment meets the coastal gate, which already draws its own plinth and mesh.
    const plinth=fence.id===streetDressing.fence.barrierId && i<fence.points.length-1-streetDressing.fence.stopBeforeLastSegments ? streetDressing.fence.plinthHeight : 0;
    const meshH=fence.height-plinth;
    const geometry=new THREE.PlaneGeometry(length,meshH,ground ? Math.ceil(length) : 1);const uv=geometry.getAttribute("uv");for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*length/0.4,uv.getY(k)*meshH/0.4);
    if (ground) {
      const pos = geometry.getAttribute("position");
      for (let k = 0; k < pos.count; k++) {
        const t = pos.getX(k) / length + 0.5;
        pos.setY(k, pos.getY(k) + ground(a[0] + dx*t, a[1] + dz*t));
      }
    }
    const panel=new THREE.Mesh(geometry,plinth?rusty:wire);panel.position.set((a[0]+b[0])/2,plinth+meshH/2,(a[1]+b[1])/2);panel.rotation.y=Math.atan2(-dz,dx);scene.add(panel);
    const postH=fence.height-plinth+0.15;
    for(let at=0;at<=length;at+=2.5) {const post=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,postH,6),steel);post.position.set(a[0]+dx/length*at,plinth+postH/2,a[1]+dz/length*at);
      if (ground) post.position.y += ground(post.position.x, post.position.z);
      scene.add(post);}
    if(!plinth) for(let at=0;at<length;at+=1.4)hedges.push({x:a[0]+dx/length*at-dz/length*0.3,z:a[1]+dz/length*at+dx/length*0.3});
  }
  addSprites(scene,"hedge",hedges);
}
