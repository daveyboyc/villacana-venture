import { gateRise } from "../areas/MP1/gateGrade";
import { rise as poolRise } from "../areas/MP1/grade";
import gate from "../../../data/middle_pool_sw_gateway.json";
/** Geometry on the level branch from Cervantes to the middle pool.
 * The route, lawns and garden walls share the map's east/south frame.
 * Smaller fittings and planting heights are photographic estimates. */
import * as THREE from "three";
import divisions from "../../../data/frontage_divisions.json";
import walls from "../../../data/lane_walls.json";
import detail from "../../../data/elena_junction_details.json";
import garden from "../../../data/cervantes_garden_door.json";
import beds from "../../../data/elena_south_beds.json";
import courtyard from "../../../data/middle_pool_north.json";
import middle from "../../../data/middle_pool.json";
import { frameFrom, lerp, smooth, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import { MeshBuilder } from "../util/mesh";
import type { Architecture, Builders } from "./architecture";
import type { Mats } from "./materials";
import { EVA, SOUTH_LANE, SIDE_STAIR, RAMP, RISE, RUN } from "./site";

export const lawns = divisions.regions.filter(r => r.kind === "lawn").map(r => r.ring as P2[]);
const west = "elena-south-lawn-west-wall";
const frame = (p: number[], q: number[]) => frameFrom(p as P2, [q[0]-p[0], q[1]-p[1]]);
const span = (p: number[], q: number[]) => Math.hypot(q[0]-p[0], q[1]-p[1]);

function along(f: Frame) {
  return (b: MeshBuilder, u0: number, u1: number, v0: number, v1: number, y0: number, y1: number) => {
    const [x,z] = toWorld(f,(u0+u1)/2,(v0+v1)/2);
    b.obox(x,z,f.ax,f.az,Math.abs(u1-u0),Math.abs(v1-v0),y0,y1);
  };
}

function edging(b: MeshBuilder, pts: number[][], width: number, height: number) {
  for(let i=1;i<pts.length;i++) {
    const p = pts[i-1], q = pts[i];
    along(frame(p,q))(b,-0.012,span(p,q)+0.012,-width/2,width/2,0,height);
  }
}

// IMG_2262/2263/2342. Sweep one whitewashed section around each return.
// A tangent arc leaves the straight runs on the traced axes. The inside
// radius stays positive so adjacent sections never cross.
function lawnRim(b: MeshBuilder, points: number[][], width: number, height: number, closed = false, incline = false, minHeight?: number, connection?: {join: P2, wallEnd?: P2}) {
  const half = width / 2, roll = Math.min(0.020, half * 0.68);
  const path = points.map(([x,z]) => new THREE.Vector2(x,z));
  const rings: number[][] = [];
  const section = (p: THREE.Vector2, t: THREE.Vector2, rise = 0, blend = 0, extent = lerp(half,.06,blend)) => {
    const curve = lerp(roll,.001,blend);
    const ring: number[] = [];
    if (minHeight !== undefined) rise = Math.max(rise, minHeight - height);
    const vertex = (offset: number, y: number, side: number, up: number) =>
      ring.push(b.vertex([p.x-t.y*offset,y>0 ? y+rise : 0,p.y+t.x*offset],[-t.y*side,up,t.x*side],offset,y));
    vertex(-extent,0,-1,0);
    for (const side of [-1,1]) {
      for (let i=0;i<=5;i++) {
        const a = (side < 0 ? i : 5-i)*Math.PI/10;
        vertex(side*(extent-curve+curve*Math.cos(a)),height-curve+curve*Math.sin(a),side*Math.cos(a),Math.sin(a));
      }
    }
    vertex(extent,0,1,0);
    rings.push(ring);
  };
  const n = path.length;
  path.forEach((p,i) => {
    const incoming = p.clone().sub(path[(i+n-1)%n]).normalize();
    const outgoing = path[(i+1)%n].clone().sub(p).normalize();
    if (!closed && (i===0 || i===n-1)) {
      section(p,i===0 ? outgoing : incoming,incline && i===0 ? RISE : 0);
      // Split the first straight at the crest so the rail stays above the slope.
      if (incline && i===0) {
        const along = toLocal(RAMP,p.x,p.y)[0];
        const speed = outgoing.x*RAMP.ax+outgoing.y*RAMP.az;
        section(p.clone().addScaledVector(outgoing,(RUN-along)/speed),outgoing,RISE);
      }
      return;
    }
    const turn = Math.atan2(incoming.cross(outgoing),incoming.dot(outgoing));
    if (Math.abs(turn)<.001) {
      section(p,outgoing);
      return;
    }
    // Tight return in plan, with a wider roll across the crown (IMG_2342).
    const radius = half + 0.006;
    const start = p.clone().addScaledVector(incoming,-radius*Math.tan(Math.abs(turn)/2));
    const center = start.clone().addScaledVector(new THREE.Vector2(-incoming.y,incoming.x),Math.sign(turn)*radius);
    for (let k=0;k<=10;k++) {
      const a = turn*k/10;
      const at = start.clone().rotateAround(center,a);
      // Only the near bend adjoins the incline. Keep the door path level.
      const rise = incline && i===1 ? RISE*toLocal(RAMP,at.x,at.y)[0]/RUN : 0;
      section(at,new THREE.Vector2(Math.cos(incoming.angle()+a),Math.sin(incoming.angle()+a)),rise);
    }
  });
  const {join,wallEnd} = connection ?? {};
  if (join && wallEnd) {
    // IMG_2682 / IMG_2506. Widen only the back of the rim into the
    // cypress wall. Keep the front outside the tiles through the bend.
    const lane = frame(SOUTH_LANE.pts[0],SOUTH_LANE.pts[1]);
    const t = new THREE.Vector2(lane.ax,lane.az);
    const [start,offset] = toLocal(lane,path[n-1].x,path[n-1].y);
    const [at,back] = toLocal(lane,...wallEnd);
    const [stop] = toLocal(lane,...join);
    for (let i=1;i<=24;i++) {
      const s = lerp(start,stop,i/24);
      const blend = smooth(start,stop,s);
      const front = lerp(offset-half,SOUTH_LANE.hw,blend);
      const rear = s < at ? lerp(offset+half,back+.04,smooth(start,at-.10,s))
        : lerp(back+.04,SOUTH_LANE.hw+.12,smooth(at+.10,stop,s));
      const p = new THREE.Vector2(...toWorld(lane,s,(front+rear)/2));
      section(p,t,(.20-height)*blend,blend,(rear-front)/2);
    }
  } else if (join) {
    // Ease out to the 12 cm × 20 cm painted kerb. Keep each cross-section
    // across the lane so the walking side never overshoots the tile edge.
    const end = new THREE.Vector2(...join);
    const start = path[n-1], t = start.clone().sub(path[n-2]).normalize();
    const run = end.clone().sub(start).dot(t);
    const shift = end.clone().sub(start).addScaledVector(t,-run);
    for (let i=1;i<=12;i++) {
      const f=i/12, w=smooth(0,1,f);
      section(start.clone().addScaledVector(t,run*f).addScaledVector(shift,w),t,(.20-height)*w,w);
    }
  }
  if (closed) rings.push(rings[0]);
  for (let k=1;k<rings.length;k++) {
    const a = rings[k-1], c = rings[k];
    for (let j=1;j<a.length;j++) {
      b.tri(a[j-1],a[j],c[j]);
      b.tri(a[j-1],c[j],c[j-1]);
    }
  }
  if (!closed) {
    const caps = [rings[0].slice().reverse()];
    if (!join) caps.push(rings[rings.length-1]);
    for (const end of caps) {
      const cap = end.map(i => b.pos.slice(i*3,i*3+3) as [number,number,number]);
      const normal = new THREE.Vector3().subVectors(new THREE.Vector3(...cap[1]),new THREE.Vector3(...cap[0]))
        .cross(new THREE.Vector3().subVectors(new THREE.Vector3(...cap[cap.length-1]),new THREE.Vector3(...cap[0]))).normalize();
      const ids = cap.map(p=>b.vertex(p,[normal.x,normal.y,normal.z],0,p[1]));
      for (let j=2;j<ids.length;j++) b.tri(ids[0],ids[j-1],ids[j]);
    }
  }
}

export function buildSouth(B: Builders, M: Mats, group: THREE.Group, signs: Architecture["signs"], vines: Architecture["climbers"]) {
  // IMG_2262/2342. Continue the existing ramp-side line into the
  // plaque wall, leaving the grass outline and cross-path bend fixed.
  const [corner,,,lawnHead] = lawns[0];
  const edge = frame(corner,lawnHead);
  const [foot,next] = walls.walls.find(w=>w.id===west)!.points as P2[];
  const [end] = toLocal(edge,...foot);
  const contact = toWorld(edge,end,0);
  const turf = new MeshBuilder();
  // Close the exposed tip under the rim, tapering into the shrub strip.
  turf.horizontal([lawnHead,contact,toWorld(frame(foot,next),.85,0),
    toWorld(frame(lawnHead,lawns[0][2]),.6,0)],.098);
  for (const ring of lawns) turf.horizontal(ring,0.098);
  // Carry the grass under the return to the wall foot. Keep both source
  // outlines intact for the paths and planting that use them.
  const cypress = walls.walls.find(w=>w.id==="elena-south-cypress-wall")!;
  const [far,tip] = cypress.points as P2[];
  turf.horizontal([lawns[1][0],lawns[1][1],tip,far],.098);
  const mesh = new THREE.Mesh(turf.build(),M.lawn);
  mesh.name = "elena-junction-lawns";
  mesh.receiveShadow = true;
  group.add(mesh);
  const rim = new MeshBuilder();
  for (const b of divisions.borders) {
    if (b.id === "cervantes-elena-lawn-2-curb") {
      // Run towards the first painted kerb cell, preserving the surveyed bend.
      const lane = frame(SOUTH_LANE.pts[0],SOUTH_LANE.pts[1]);
      lawnRim(rim,[...b.points].reverse(),.106,.145,false,false,undefined,
        {join:toWorld(lane,18.60,SOUTH_LANE.hw+.06),wallEnd:tip});
      continue;
    }
    // The ramp-facing return used to be a second, lower box in architecture.
    const incline = b.id === "cervantes-elena-lawn-1-curb";
    const points = incline ? [contact,...b.points] : b.points;
    // Trace is the centreline. IMG_2262 shows about a quarter tile across.
    lawnRim(rim,points,0.106,0.145,false,incline);
  }
  const spur = divisions.regions.find(r=>r.id === "cervantes-lawn-door-path")!;
  B.terra.horizontal(spur.ring as P2[],0.006);
  for (const b of beds.planters) {
    if (b.id !== "elena-south-east-bed-house") {
      lawnRim(rim,b.ring,b.wall,b.height,true);
      continue;
    }
    // IMG_2330/2358. The hedge follows the lane. Its last 70 cm are
    // provisional under the foliage. Keep the end wall at its traced
    // station and bury its tip inside the continuous lane-facing rim.
    const lane = frame(SOUTH_LANE.pts[0],SOUTH_LANE.pts[1]);
    const offset = -(SOUTH_LANE.hw+.06);
    const join = toWorld(lane,9.90,offset); // first 30 cm cell after the traced bed
    const points = [toWorld(lane,b.s[1],offset), b.ring[2], b.ring[3], b.ring[0],
      toWorld(lane,9.20,b.o[0])];
    lawnRim(rim,points,b.wall,b.height,false,false,undefined,{join});
  }
  // IMG_2327/2540. Sweep one rolled face past the drain. The level
  // planter meets the rising rim 0.95 m uphill, then turns at the stair.
  const door=frameFrom(garden.origin as P2,garden.along as P2);
  const toe=garden.steps[0];
  const [bend,stop]=toLocal(RAMP,...toWorld(door,toe.width/2+.07,toe.back));
  const rimHeight=.235, meet=(garden.bed.height-rimHeight)*RUN/RISE;
  const hedgeEdge=[[5.02,.85],[meet,.85],[bend,.85],[bend,stop]];
  lawnRim(rim,hedgeEdge.map(([s,c])=>toWorld(RAMP,s,c)),.14,rimHeight,false,true,garden.bed.height);
  const kerbs = new THREE.Mesh(rim.build(),M.lawnLime);
  kerbs.name = "elena-lawn-lime";
  kerbs.receiveShadow = kerbs.castShadow = true;
  group.add(kerbs);

  // Timber boards set inside a painted jamb with a projecting drip cap.
  const panel = (f: Frame, mid: number, w: number, h: number, face: number) => {
    const box = along(f);
    const left = mid-w/2, right = mid+w/2, side = Math.sign(face);
    for (let i=0;i<10;i++) {
      const s = left+w*i/10;
      box(B.timberDark,s,s+w/10-0.004,face,face+side*0.033,0.07,h);
    }
    for(const u of [left-0.09,right]) box(B.painted,u,u+0.09,face,face+side*0.085,0,h+0.12);
    box(B.painted,left-0.1,right+0.1,face,face+side*0.12,h,h+0.12);
    box(B.terra,left-0.04,right+0.04,face,face+side*0.2,0,0.1);
    box(B.ironB,right-0.17,right-0.08,face+side*0.03,face+side*0.094,1,1.046);
  };

  for (const wall of walls.walls.filter(w=>w.id.startsWith("elena-south-"))) {
    for(let i=1;i<wall.points.length;i++) {
      const p=wall.points[i-1], q=wall.points[i], f=frame(p,q);
      const len=span(p,q), half=wall.thickness/2, box=along(f);
      // IMG_2539/2265. The post stands in front of the high wall.
      // Keep the entire surveyed foot, below the rolled planter rim.
      // Start the shoulder before the transverse return, without
      // changing the original reference frame for the climber.
      const mouth = wall.id === "elena-south-mouth-patio-wall" && i === 1;
      const shoulder = mouth ? 0.765 : 0;
      const plinth = mouth ? 0.142 : 0;
      if (mouth) box(B.painted,0,len,-half,half,0,plinth);
      box(B.painted,shoulder,len,-half,half,plinth,wall.height);
      box(B.painted,shoulder-0.025,len+0.025,-half-0.03,half+0.03,wall.height,wall.height+0.065);
      if (mouth || wall === cypress) {
        // Close the visible underside of the projecting coping.
        const lip=half+0.03;
        B.painted.horizontal([toWorld(f,shoulder-.025,-lip),toWorld(f,len+.025,-lip),
          toWorld(f,len+.025,lip),toWorld(f,shoulder-.025,lip)],wall.height,false);
      }
      for(const door of wall.doors) {
        const [a] = toLocal(f,door.at[0],door.at[1]);
        if(a>0 && a<len) panel(f,a,door.width,door.height,-half);
      }
      for(const vine of detail.climbers.filter(c=>c.wall===wall.id && c.segment===i-1)) {
        const sign=vine.side==="west" ? 1 : -1;
        vines.push({p:toWorld(f,vine.from,sign*half),q:toWorld(f,vine.to,sign*half),
          n:[sign*f.cx,sign*f.cz],top:vine.height+0.24,base:vine.height*0.46});
      }
      if(wall.id===west && i===1) {
        // The underside of the overhang is visible looking up the ramp.
        const lip=half+.03;
        B.painted.horizontal([toWorld(f,-.025,-lip),toWorld(f,len+.025,-lip),
          toWorld(f,len+.025,lip),toWorld(f,-.025,lip)],wall.height,false);
        const s=detail.sign;
        // IMG_2342 and IMG_2540. From the lawn, the wall axis runs
        // right to left. The last word sits nearest the ramp.
        [...s.plaques].reverse().forEach((text,k)=>{
          const [x,z]=toWorld(f,s.from+s.plaqueWidth/2+k*(s.plaqueWidth+s.gap),-half);
          signs.push({x,z,y:s.y,nx:-f.cx,nz:-f.cz,text,w:s.plaqueWidth,h:s.plaqueHeight,darkTiles:true});
        });
      }
    }
  }
  // Porch at the corner house, measured on the two roof photographs.
  for(const facade of detail.facade) {
    const box=along(frame(facade.face[0],facade.face[1]));
    for(const b of facade.boxes) box(B.painted,b.along[0],b.along[1],-b.out[1],-b.out[0],b.y[0],b.y[1]);
  }
  // Low planting exposes the soil between the two rolled kerbs.
  const mouth=beds.planters.find(b=>b.id==="elena-south-east-bed-mouth")!;
  B.coir.horizontal(mouth.ring as P2[],.108);

  // IMG_2331/2332/2681. A shallow curved canopy over the open entrance.
  const {wall,pergola,steps}=courtyard;
  const [p,q]=wall.points, f=frame(p,q);
  edging(B.painted,wall.points,wall.thickness,wall.height);
  edging(B.painted,wall.points,wall.thickness+0.05,0.14);
  panel(f,wall.door.along,wall.door.width,wall.door.height,wall.thickness/2);
  const [a,b]=pergola.points, nf=frame(a,b), length=span(a,b);
  const head = pergola.height + gateRise;
  const box=along(nf), d=pergola.depth/2, t=pergola.width/2;
  for (const u of [0,length]) {
    box(B.ironG,u-t/2,u+t/2,-0.05,0.05,gateRise,head);
    box(B.ironG,u-t,u+t,-0.08,0.08,gateRise-0.06,gateRise+0.18);
    box(B.painted,u-t,u+t,-d,d,head-0.1,head+0.04);
  }
  const arch=new THREE.Shape();
  arch.moveTo(-0.1,0);
  arch.quadraticCurveTo(length/2,0.36,length+0.1,0);
  arch.lineTo(length+0.1,0.13);
  arch.quadraticCurveTo(length/2,0.49,-0.1,0.13);
  arch.closePath();
  const beam=new THREE.ExtrudeGeometry(arch,{depth:0.094,bevelEnabled:false,curveSegments:24});
  beam.rotateY(-Math.atan2(nf.az,nf.ax));
  for(const offset of [-d,0,d-0.094]) {
    const rib=new THREE.Mesh(beam,M.painted), [x,z]=toWorld(nf,0,offset);
    rib.position.set(x,head,z);
    rib.castShadow=rib.receiveShadow=true;
    group.add(rib);
  }
  for(let i=0;i<=12;i++) {
    const u=i/12, y=head+0.105+0.18*(1-(2*u-1)**2);
    box(B.timberDark,u*length-0.022,u*length+0.022,-d-0.06,d+0.06,y,y+0.05);
  }
  const planter=middle.planter, outer=westPlanter;
  edging(B.painted,[...outer,outer[0]],planter.wall,planter.height);
  B.coir.horizontal(outer,planter.height-0.025);
  const stair=along(SIDE_STAIR);
  // Closed riser faces retain the sloping ground on both sides.
  stair(B.painted,0,steps.risers[0],-0.41,0.41,-0.04,0.005);
  steps.risers.forEach((u,i)=>{
    const end=steps.risers[i+1] ?? steps.end, h=poolRise*(i+1)/steps.count;
    stair(B.painted,u,end,-0.41,0.41,0,h);
    stair(B.terra,u+0.065,end,-0.39,0.39,h,h+0.004);
  });
  // IMG_2333. This is an open street gateway above a split stair/ramp.
  const eva=along(EVA);
  const u=gate.gatewayAlong, w=gate.opening/2, h=0.51+gate.height;
  for(const side of [-1,1]) {
    eva(B.painted,u-0.15,u+0.15,side*w,side*(w+gate.pierWidth),0,h);
    for(let k=0;k<=9;k++){
      const s=u-0.95+k*0.09;
      eva(B.ironG,s-0.01,s+0.01,side*0.816,side*0.842,0.54,h-0.08);
    }
    for(const y of [0.54,0.73,1.52,h-0.3,h-0.1])
      eva(B.ironG,u-0.97,u-0.12,side*0.807,side*0.85,y,y+0.03);
  }
  eva(B.painted,u-0.15,u+0.15,-w-gate.pierWidth,w+gate.pierWidth,h,h+gate.headHeight);
  eva(B.painted,u-0.2,u+0.2,-w-0.33,w+0.33,h+gate.headHeight,h+gate.headHeight+0.07);
  // IMG_2244. The doorway opposite Elena is across the last stretch of Eva.
  const gateway=middle.gateway;
  const [ga,gb]=gateway.points;
  const g=frame(ga,gb), east=along(g);
  const axis=frame(middle.lane.from,middle.lane.to);
  const mid=-toLocal(axis,...ga as P2)[1]/(g.ax*axis.cx+g.az*axis.cz);
  const [left,right]=gateway.opening.map(o=>mid+o);
  const pier=gateway.pier;
  east(B.painted,0,left,-0.125,0.125,0,gateway.height);
  east(B.painted,right,span(ga,gb),-0.125,0.125,0,gateway.height);
  for(const s of [left-pier.width,right]) east(B.painted,s,s+pier.width,-pier.depth/2,pier.depth/2,0,pier.height);
  east(B.painted,left,right,-0.125,0.125,gateway.height,pier.height);
  east(B.painted,left-0.46,right+0.46,-0.23,0.23,pier.height,pier.height+0.1);
  for (let j=0;j<14;j++) east(B.ironB,right-0.042,right,0.11+j*0.106,0.126+j*0.106,0.05,1.95);
  for(const y of [0.05,0.88,1.92]) east(B.ironB,right-0.046,right,0.11,1.51,y,y+0.04);
}

export const westPlanter = [...middle.planter.ring,...courtyard.cap.ring.slice(1,-1).reverse()] as P2[];
