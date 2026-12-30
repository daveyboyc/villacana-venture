import { CanvasTexture, DoubleSide, Group, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace } from "three";
import clipping from "polygon-clipping";
import { wallClimber } from "../../clipped-plants";
import { gravelCanvas } from "../../elena-walkway-canvas";
import { closestOnSegment } from "../../geom";
import { outdoorPavingMaterial } from "../../silvia-outdoor-paving";
import { standardMaterial } from "../../materials";
import map from "../../../public/map/skeleton.json";
import { laneWalls } from "../../lane-walls";
import { surfaceGeometry } from "../../smooth-path";
import { archWall, fbox } from "../scene/tunnel";
import { frameFrom, lerp, smooth, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import { lathe, louvres } from "../areas/NP1/forms";
import { MeshBuilder, type V3 } from "../util/mesh";
import { alley, level, NORTH } from "../areas/NP3/plan";

type Ground = (x: number, z: number) => number;
const middle = ([x,z]: P2, [a,b]: P2): P2 => [(x+a)/2,(z+b)/2];

// Share the inferred ~80 cm difference between the approaches and the
// pool-side return. Across the junction use a constant offset from Base
// so the through tiles retain their crossfall. Only the last 1.6 m turn
// down to NP3. Pad the coarse backing, never the walk or the visible floor.
export function northLaneHeight(x: number, z: number, terrain: number | Ground, pad = 0) {
  const [s,c] = toLocal(alley,x,z);
  const run = NORTH-s-pad, across = Math.abs(c-1.35)-pad;
  if (s > NORTH+pad || run >= 8.5 || across >= 5.8) return;
  const y = typeof terrain === "number" ? terrain : terrain(x,z);
  const through = (1-smooth(1,5.8,across))*(1-smooth(4.8,8.5,run));
  const landing = y-0.40*through;
  const mouth = (1-smooth(0,1.6,run))*(1-smooth(0.9,2,across));
  return lerp(landing,level(NORTH),mouth);
}

/** IMG_3157–59 looking towards IMG_3164's gate. Inferred fit to the registry
 * side mouths. Keep the through route and the Juan Gris patio wall as found. */
export function northLane(group: Group, ring: P2[], top: number, white: MeshStandardMaterial, ground: Ground) {
  group.userData.confidence = "inferred";
  group.userData.evidence = ["IMG_3157.jpg","IMG_3158.jpg","IMG_3159.jpg","IMG_3164.jpg"];
  const start = middle(ring[3],ring[4]), end = middle(ring[0],ring[1]);
  const lane = frameFrom(start,[end[0]-start[0],end[1]-start[1]]);
  const at = (s: number,c: number) => toWorld(lane,s,c);
  const station = (p: P2) => toLocal(lane,...p)[0];
  const join = station(toWorld(alley,NORTH-0.08,1.35));
  const add = (name: string, geometry: Mesh["geometry"], material: MeshStandardMaterial, casts = true) => {
    const mesh = new Mesh(geometry,material);
    mesh.name = group.name+"-"+name;
    mesh.castShadow = casts;
    group.add(mesh);
  };

  // The two 42 cm columns continue between the red side floors. They
  // double at the setback in IMG_3157. Use the alley's square clay finish.
  const pitch = 0.42, step = -10*pitch;
  const gravel = new CanvasTexture(gravelCanvas());
  gravel.colorSpace = SRGBColorSpace;
  gravel.wrapS = gravel.wrapT = RepeatWrapping;
  const apron = new MeshStandardMaterial({map:gravel,roughness:1,color:0xc2bbb1});
  const clay = outdoorPavingMaterial();
  const dark = standardMaterial({color:0x312d27});
  const trim = new MeshBuilder(), metal = new MeshBuilder();
  const box = (b: MeshBuilder, s: number, c: number, length: number, width: number, y: number, h: number) =>
    fbox(b,lane,s-length/2,s+length/2,c-width/2,c+width/2,y,y+h);
  const pavers = new MeshBuilder(), margins = new MeshBuilder();
  // Sample both sides of each joint at the same station, including the
  // change of width. No overlapping sheets at the tile/aggregate seam.
  function floor(from: number, to: number, half: number, left: number, right: number) {
    const steps = Math.ceil((to-from)/0.1);
    const point = (a: number,c: number): V3 => {
      const [x,z] = at(a,c);
      return [x,ground(x,z)+0.022,z];
    };
    const uv = (a: number,c: number): P2 => [c/(4*pitch),a/(4*pitch)];
    const cuts = [left,-half,0,half,right];
    for (let i=0;i<steps;i++) {
      const a = from+(to-from)*i/steps, b = from+(to-from)*(i+1)/steps;
      for (let k=0;k<cuts.length-1;k++) {
        const c = cuts[k], d = cuts[k+1];
        const strip = k===0 || k===3 ? margins : pavers;
        strip.quadUV(point(a,c),point(a,d),point(b,d),point(b,c),uv(a,c),uv(a,d),uv(b,d),uv(b,c));
      }
    }
  }
  floor(step,join,pitch,-0.84,0.86);
  add("lane",pavers.build(),clay,false);
  add("margin",margins.build(),apron,false);

  // Cut the four-column exterior courses and the aggregate from the
  // same outline. Include the recessed doorways, without opening them.
  function exterior(frame: Frame, outline: P2[], courses: P2[], lift: number) {
    for (const tiled of [true,false]) {
      const cut = tiled ? clipping.intersection : clipping.difference;
      const geometry = surfaceGeometry(cut([outline],[courses]),ground,lift,4);
      const {position,uv} = geometry.attributes;
      for (let i=0;i<position.count;i++) {
        const [s,c] = toLocal(frame,position.getX(i),position.getZ(i));
        uv.setXY(i,c/(4*pitch),s/(4*pitch));
      }
      add(tiled ? "lane" : "margin",geometry,tiled ? clay : apron,false);
    }
  }
  const outline = (id: string) => map.buildings.find(b => b.id===id)!.ring as P2[];
  const south = outline("6266601UF1366N_part2"), north = outline("6266601UF1366N_part4");
  const patio = (id: string) => laneWalls.find(w => w.id==="juan-gris-"+id)!;
  const wall = patio("west-patio-wall");
  const [a,b] = wall.points.slice(-2);
  const [corner,returnEnd] = patio("west-patio-east-wall").points;
  const [grille,far] = patio("grille-patio-wall").points;
  function opposite(p: P2, from: P2, to: P2): P2 {
    const {x,z} = closestOnSegment(...p,...from,...to);
    return [x,z];
  }
  // Follow the angled closed wall, then turn along the house to its
  // next setback. The rows turn on whole tile joints.
  const bend = -26*pitch, inside = bend+4*pitch;
  exterior(lane,[at(step,-1.55),south[5],south[6],south[7],opposite(south[7],grille,far),
      grille,patio("grille-bed").points[0],patio("west-bed").points[1],b,returnEnd,corner,at(step,1.25)],
    [at(step,2*pitch),at(bend,2*pitch),at(bend,-12),at(inside,-12),at(inside,-2*pitch),at(step,-2*pitch)],0.022);

  // The entire gap to the next arch is visible through the east mouth.
  // Both registry facades terminate on the chords of tun-005 and tun-006.
  const from = middle(ring[6],ring[7]), to = middle(south[29],north[16]);
  const east = frameFrom(from,[to[0]-from[0],to[1]-from[1]]);
  const run = toLocal(east,...to)[0];
  const row = (s: number, side: number) => toWorld(east,s,side*2*pitch);
  // Split at the two courtyard corners so both materials follow the
  // terrain with short triangles and the same samples along the seam.
  const courses = [row(-0.1,-1),row(run+0.1,-1),row(run+0.1,1),row(-0.1,1)];
  const near = opposite(north[8],south[34],south[33]), farSide = opposite(north[11],south[34],south[33]);
  exterior(east,[...south.slice(34,39).reverse(),near,...north.slice(2,9).reverse()],courses,0.008);
  exterior(east,[near,farSide,...north.slice(8,12).reverse()],courses,0.008);
  exterior(east,[farSide,...south.slice(29,34).reverse(),...north.slice(11,17).reverse()],courses,0.008);

  // Drape both edges of the iron channel and every bar across the fall.
  // Reuse the paving joints so neither shoulder can bury an end.
  const drain = 0.84;
  function grate(builder: MeshBuilder, left: number, right: number, depth: number, lift: number) {
    const first = builder.pos.length;
    fbox(builder,lane,drain-depth,drain+depth,left,right,0.018,lift);
    for (let i=first;i<builder.pos.length;i+=3)
      builder.pos[i+1] += ground(builder.pos[i],builder.pos[i+2]);
  }
  const joints = [-0.5,-pitch,0,pitch,0.5];
  for (let i=1;i<joints.length;i++) grate(metal,joints[i-1],joints[i],0.065,0.028);
  for (let i=-13;i<=13;i++) grate(trim,i*0.036-0.006,i*0.036+0.006,0.0535,0.031);

  // The existing west arch has a short return on each corner. Wrap the
  // new reveals around those returns, never across the side openings.
  for (const [a,b] of [[ring[3],ring[4]],[ring[0],ring[1]]]) {
    const f = frameFrom(middle(a,b),[a[1]-b[1],b[0]-a[0]]);
    const half = Math.hypot(a[0]-b[0],a[1]-b[1])/2, spring = top-0.77;
    add("arch",archWall(f,-0.045,half+0.08,spring-0.035,top,half-0.09,spring,0.24,0.65),white);
    for (const side of [-1,1]) {
      const c = side*(half-0.005);
      const low = ground(...toWorld(f,0,c))-0.12;
      const jamb = new MeshBuilder();
      fbox(jamb,f,-0.045,0.195,c-0.085,c+0.085,low,spring);
      add("return",jamb.build(),white);
      for (const h of [low+0.95,spring]) fbox(trim,f,-0.08,0.23,c-0.115,c+0.115,h-0.045,h);
    }
  }

  // Four iron uprights, a turned hood and a ceiling rose (IMG_3158).
  const s = station(end)/2;
  const profile: P2[] = [[0,0],[0.02,0.02],[0.09,0.055],[0.09,0.07],[0,0.07],
    [0,0.29],[0.14,0.29],[0.14,0.305],[0.04,0.36],[0.013,0.4],[0.013,0.51],[0.065,0.53],[0.065,0.56]];
  lathe(metal,at(s,0),top-0.56,profile,24);
  for (const a of [-0.075,0.075]) for (const c of [-0.075,0.075])
    box(metal,s+a,c,0.014,0.014,top-0.5,0.24);
  const glass = new MeshBuilder();
  box(glass,s,0,0.144,0.144,top-0.49,0.22);
  add("panes",glass.build(),standardMaterial({color:0xffedbe}));
  // Render the two short blank exterior faces to match the white arch.
  // Keep the original setbacks. The low plinth dies into the window bases.
  function render(id: string, first: number, last: number) {
    const points = outline(id);
    for (let i=first;i<last;i++) {
      const [a,b] = points.slice(i,i+2);
      const edge = frameFrom(a,[b[0]-a[0],b[1]-a[1]]);
      const length = toLocal(edge,...b)[0], base = ground(...middle(a,b));
      fbox(trim,edge,0,length,-0.024,0.008,base-0.12,top+0.07);
      fbox(trim,edge,0,length,-0.046,-0.02,base-0.12,base+0.78);
    }
  }
  render("6165501UF1366N_part4",20,26);
  render("6266601UF1366N_part2",0,5);

  // IMG_3157/58: paired grilled shutters in the narrow bay. Turn the
  // louvres into the lane on both sides, with a tiled ledge below the bars.
  const wood = new MeshBuilder(), sill = new MeshBuilder(), foliage = new MeshBuilder();
  // IMG_3157 shows the projecting belt and shutters above the opening.
  const upper = frameFrom(start,[lane.az,-lane.ax]);
  fbox(trim,upper,-0.83,0.83,-0.09,0.04,top+0.05,top+0.11);
  fbox(trim,upper,-0.66,0.66,-0.12,0.04,top+0.5,top+0.56);
  fbox(metal,upper,-0.58,0.58,-0.05,0.04,top+0.56,top+1.68);
  for (const side of [-1,1]) {
    louvres(wood,upper,side*0.29-0.285,side*0.29+0.285,top+0.56,top+1.68,-0.089);
    const f = frameFrom(start,[side*lane.ax,side*lane.az]);
    const u = side===1 ? -1.97 : -1.5;
    const base = ground(...at(u,0)), h = base+0.94;
    const wall = (b: MeshBuilder, a: number, c: number, w: number, d: number, y: number, height: number) =>
      box(b,u+a,side*c,w,d,y,height);
    wall(trim,0,0.78,1.06,0.23,base-0.12,1.03);
    wall(sill,0,0.73,1.12,0.28,h-0.035,0.035);
    wall(metal,0,0.8,0.94,0.06,h,1.39);
    for (const k of [-1,1]) {
      const centre = side*u+k*0.23;
      louvres(wood,f,centre-0.226,centre+0.226,h,h+1.4,0.736);
    }
    for (const y of [h+0.07,h+0.76,h+1.4]) {
      wall(metal,0,0.62,1,0.018,y,0.018);
      for (const a of [-0.5,0.5]) wall(metal,a,0.72,0.018,0.22,y,0.018);
    }
    for (let k=-5;k<=5;k++) wall(metal,k/10,0.62,0.014,0.014,h,1.42);
    wall(trim,0,0.73,1.12,0.29,h+1.42,0.085);
  }
  // Low white planted margins at the setback. The inferred beds stay
  // within the shoulders of the existing walls.
  function bed(s: number, c: number, length: number, width: number) {
    const base = ground(...at(s,c)), rim = base+0.33;
    box(trim,s,c,length,width,base-0.1,0.43);
    box(metal,s,c,length-0.08,width-0.06,rim,0.008);
    for (let u=s-length/2+0.14;u<s+length/2-0.05;u+=0.24) {
      for (let j=0;j<18;j++) {
        const a = 2.4*j+u, height = 0.26+0.12*Math.sin(j*7+u);
        const point = (t: number, w: number): V3 => {
          const r = (0.19+0.06*Math.sin(j+u))*t;
          const [x,z] = at(u+r*Math.cos(a)-w*Math.sin(a),c+r*Math.sin(a)+w*Math.cos(a));
          return [x,rim+height*t*(2.7-2.4*t),z];
        };
        for (let i=0;i<5;i++) {
          const t=i/5, v=(i+1)/5, w=i===4 ? 0.001 : 0.025;
          foliage.quad(point(t,-0.025),point(t,0.025),point(v,w),point(v,-w));
        }
      }
    }
  }
  bed(-0.66,0.735,0.75,0.21);
  bed(-3.25,-0.735,1.43,0.21);
  bed(-6.4,1.09,3.75,0.26);
  bed(-6.6,-1.36,3.98,0.34);
  // Keep the existing blind Juan Gris wall and turning space. An
  // inferred climber follows the inside face of the west patio return.
  const vine = wallClimber({length:2.25,height:1.64,depth:0.16,seed:3157,flowers:85,flowerColour:"#b93c73"});
  const face = frameFrom(a,[b[0]-a[0],b[1]-a[1]]);
  const [vx,vz] = toWorld(face,1.3,wall.thickness/2);
  vine.position.set(vx,ground(vx,vz),vz);
  vine.rotation.y = Math.atan2(-face.az,face.ax);
  group.add(vine);
  add("leaves",foliage.build(),new MeshStandardMaterial({color:0x47712b,side:DoubleSide}));
  add("louvres",wood.build(),standardMaterial({color:0x77452e}));
  add("ledges",sill.build(),standardMaterial({color:0xaf6750}));
  add("bands",trim.build(),white);
  add("iron",metal.build(),dark);
  // Stop the patterned floor beneath the aggregate edge. A small lap
  // closes the seam even where the two floors have different tessellation.
  return [at(-0.2,-0.82),at(-0.2,0.84),at(join,0.84),at(join,-0.82)];
}
