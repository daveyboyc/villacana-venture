import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import plan from "../../../../data/eva_east_fronts.json";
import type { Skeleton } from "../../../types";
import { mulberry32 } from "../../util/rng";
import { local } from "./views";

const white = 0xfffdf7, iron = 0x252923, clay = 0xae6040;
const wood = 0x603723, dark = 0x2b1c16, glass = 0x293438;
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
type Row = (typeof plan.rows)[number];

export const authored = new Set(plan.rows.flatMap(row => row.edges.map(i => row.building + ":" + i)));
export const gateBlock = plan.rows[1].building;

// Batch by row. Work in lane metres, then in a frame with +Z facing out of each registry edge.
class Front {
  private parts: T.BufferGeometry[] = [];
  private frame = new T.Matrix4();
  private random = mulberry32(2788);

  face(x = 0, z = 0, yaw = 0) {
    this.frame.makeRotationY(yaw).setPosition(x, 0, z);
  }

  private add(geo: T.BufferGeometry, colour: number, transform: T.Matrix4) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(transform).applyMatrix4(this.frame);
    g.deleteAttribute("uv");
    const rgb = new T.Color(colour);
    const colours = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colours.length; i += 3) rgb.toArray(colours, i);
    g.setAttribute("color", new T.BufferAttribute(colours, 3));
    this.parts.push(g);
  }

  finish(group: T.Group, id: string) {
    const mesh = new T.Mesh(mergeGeometries(this.parts), new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.83, side: T.DoubleSide,
    }));
    mesh.name = id;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData = { sourceId: id, confidence: "estimated", source: "data/eva_east_fronts.json" };
    group.add(mesh);
  }

  box(x: number, y: number, z: number, w: number, h: number, d: number, colour = white, tilt = 0) {
    this.add(new T.BoxGeometry(w,h,d), colour, new T.Matrix4().makeRotationZ(tilt).setPosition(x,y,z));
  }

  rod(a: T.Vector3, b: T.Vector3, radius: number, colour = iron) {
    const q = new T.Quaternion().setFromUnitVectors(v(0,1,0), b.clone().sub(a).normalize());
    this.add(new T.CylinderGeometry(radius,radius,a.distanceTo(b),7), colour,
      new T.Matrix4().makeRotationFromQuaternion(q).setPosition(a.clone().lerp(b,.5)));
  }

  // Small, intersecting leaf clusters root on the same branched stem.
  vine(x: number, base: number, z: number, height: number, spread: number, bloom: number) {
    const r = this.random;
    let root = v(x,base,z);
    for (let i = 1; i <= 10; i++) {
      const node = v(x + spread * .22 * Math.sin(i*.8), base+height*i/10, z);
      this.rod(root,node,.039-i*.002,0x584335);
      root = node;
      if (i < 3) continue;
      for (const side of [-1,1]) {
        const tip = node.clone().add(v(side*spread*(.2+.56*r()),.08+r()*.31,.08*r()));
        this.rod(node,tip,.012,0x614536);
        for (let j=0;j<15;j++) {
          const p = node.clone().lerp(tip,r());
          const leaf = new T.OctahedronGeometry(1).scale(.16,.071,.083).rotateZ(side*(r()-.2));
          this.add(leaf, [0x38522a,0x486830,0x263f1f,0x6a8036][Math.floor(4*r())],
            new T.Matrix4().setPosition(p));
          if (bloom && r()<.28) this.add(new T.IcosahedronGeometry(.042),bloom,
            new T.Matrix4().setPosition(p.add(v(0,.03,.08))));
        }
      }
    }
  }

  // A shallow, arched plaster return surrounds a dark backing against the shell.
  opening(x: number, y: number, w: number, h: number, kind: string) {
    const left=x-w/2, right=x+w/2, top=y+h, rise=.105;
    const arch = (s: T.Shape, pad: number) => {
      s.moveTo(left-pad,y-pad);
      s.lineTo(left-pad,top-rise+pad);
      s.quadraticCurveTo(x,top+rise+pad,right+pad,top-rise+pad);
      s.lineTo(right+pad,y-pad);
      s.closePath();
      return s;
    };
    const frame=arch(new T.Shape(),.098);
    frame.holes.push(arch(new T.Shape(),0));
    const extrude=(shape:T.Shape,depth:number,colour:number,z:number) =>
      this.add(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:12}),
        colour,new T.Matrix4().makeTranslation(0,0,z));
    extrude(frame,.154,white,-.009);
    extrude(arch(new T.Shape(),0),.012,kind==="reveal"?0x765c45:dark,.003);
    this.box(x,y-.025,.085,w+.24,.058,.22,kind==="juliet"?clay:white);
    if (kind==="reveal") return;
    const paneH=h-rise-.04;
    for (const side of [-1,1]) {
      const c=x+side*w*.25;
      this.box(c,y+paneH/2,.031,w*.5-.016,paneH,.028,wood);
      if (kind==="glazed") {
        this.box(c,y+paneH/2,.049,w*.5-.1,paneH-.13,.014,glass);
        this.box(c,y+paneH*.54,.06,w*.5-.07,.044,.02,wood);
      } else if (kind==="door") {
        for (const f of [.24,.72]) this.box(c,y+f*paneH,.059,w*.5-.13,paneH*.4,.035,0x74452e);
      } else {
        for (let j=0;j<Math.floor((paneH-.13)/.065);j++)
          this.box(c,y+.085+j*.065,.055,w*.5-.097,.045,.036,0x76462e);
      }
    }
    if (kind==="juliet") {
      this.box(x,y,.178,w+.16,.055,.39,clay);
      for (let i=0;i<=8;i++) {
        const a=left+w*i/8;
        this.rod(v(a,y,.307),v(a,y+.91,.307),.014);
      }
      for (const b of [y+.11,y+.91]) {
        this.box(x,b,.307,w+.04,.036,.036,iron);
        for (const a of [left,right]) this.box(a,b,.18,.035,.035,.29,iron);
      }
    }
  }

  windows(row: Row, map: Skeleton) {
    const ring = map.buildings.find(b=>b.id===row.building)!.ring;
    for (const o of row.openings) {
      const [a,b] = local(...ring[o.edge]);
      const [c,d] = local(...ring[(o.edge+1)%ring.length]);
      this.face(a,b,Math.atan2(d-b,a-c));
      this.opening(-o.u,o.bottom,o.width,o.height,o.kind);
      if (row.id==="eva-58" && o.kind==="door") this.number(-o.u,2.46);
    }
    this.face();
  }

  private number(x: number,y: number) {
    // Two blue ceramic number tiles. The tiny white strokes remain legible without a font texture.
    for (const i of [-1,1]) {
      const c=x+i*.077;
      this.box(c,y,.018,.148,.177,.036,0x23396a);
      for (const a of [-1,0,1]) this.box(c,y+.059*a,.039,.077,.014,.01,white);
      for (const a of [-1,1]) for (const b of [-1,1])
        if(i===1 || a!==b) this.box(c+a*.037,y+b*.03,.039,.014,.061,.01,white);
    }
  }
}

function entrance(f: Front, x: number, z: number, y: number) {
  f.face(x,z,Math.PI/2);
  f.box(0,y+.98,0,1.08,2.04,.09,dark);
  for (let i=-4;i<=4;i++) f.box(i*.11,y+1,.056,.106,1.94,.046,wood);
  for (const side of [-1,1]) {
    f.box(.602*side,y+.99,0,.19,2.23,.25);
    f.box(.342*side,y+2.132,0,.72,.083,.38,white,-side*.125);
  }
  f.box(0,y+2.035,0,1.06,.105,.25);
  f.face();
}

export function addFronts(group: T.Group, map: Skeleton, grade: (s:number,d:number)=>number) {
  const [house, view] = plan.rows;
  const f = new Front();
  f.windows(house,map);
  const [x,z] = house.gardenGate!;
  entrance(f,x,z,grade(x,z));
  f.box(-3.71,.61,2.031,1.28,1.68,.19);
  f.box(-3.09,.62,4.49,.18,1.68,2.55);
  f.box(-3.55,.63,5.72,1.09,1.69,.18);
  f.box(-3.31,-.145,2.67,1.87,.085,1.07,clay);
  f.vine(-3.02,-.18,4.97,3.16,1.35,0xb83277);
  f.face(0,0,Math.PI);
  f.vine(5.42,-.2,-1.79,2.91,1.02,0xfff9de);
  f.vine(8.35,-.1,-1.8,2.39,1.58,0xfff9de);
  f.vine(11.16,.01,-1.84,2.64,1.39,0);
  f.vine(14.16,.01,-1.87,2.09,1.06,0);
  f.finish(group, house.id);

  // The pool scene takes over past the lintel. Only its visible backdrop belongs in E2.
  const g = new Front();
  g.windows(view,map);
  g.face(-16.35,0,Math.PI/2);
  for (const i of [-1,1]) g.box(i*.536,2.615,0,1.09,.08,.59,white,-i*.085);
  g.vine(2.92,.021,.18,2.08,1.49,0xbc2879);
  g.face();
  for (const d of [1.03,-.83]) {
    for (let i=0;i<12;i++) g.box(-16.35-i*.114,1.04,d,.021,1.95,.022,iron);
    for (const y of [.18,1.42,1.95]) g.box(-16.98,y,d,1.36,.04,.034,iron);
  }
  for (const s of [-15.13,-12.14]) entrance(g,s,-4.5,.06);
  g.box(-13.99,.716,-4.7,4.32,1.56,.22);
  g.box(-12.77,.448,-2.82,.44,.88,3.54,0x425825);
  g.box(-17.81,.03,0,1.63,.065,1.68,clay);
  g.box(-19.49,.028,0,1.73,.07,8,0xc6b69e);
  g.box(-20.64,.48,0,.64,.96,9,0x556a2e);
  g.box(-21.14,.59,0,.042,1.2,8,0x7a9587);
  g.box(-26,.047,0,8,.036,6,0x65b9ba);
  g.box(-40.12,.66,0,.71,1.34,18,0x44652c);
  g.rod(v(-41,0,-3.5),v(-41,8.84,-3.1),.16,0x766044);
  for (let i=0;i<13;i++) {
    const a=i*2.4;
    for(let j=0;j<6;j++){
      const point=(t:number)=>v(-41+Math.cos(a)*t,8.84+t*(i%2?.98:1.48)-.55*t*t,-3.1+Math.sin(a)*t);
      g.rod(point(j*.42),point((j+1)*.42),.148,0x526424);
    }
  }
  g.finish(group,view.id);
}
