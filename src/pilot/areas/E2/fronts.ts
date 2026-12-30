import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import plan from "../../../../data/eva_east_fronts.json";
import type { Skeleton } from "../../../types";
import { mulberry32 } from "../../util/rng";
import { Planting } from "./planting";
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

  finish(group: T.Group, id: string, name: string, walkSolid = false) {
    const mesh = new T.Mesh(mergeGeometries(this.parts), new T.MeshStandardMaterial({
      vertexColors: true, roughness: 0.83, side: T.DoubleSide,
    }));
    this.parts = [];
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData = { walkSolid, sourceId: id, confidence: "estimated", source: "data/eva_east_fronts.json" };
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
        const tip = node.clone().add(v(side*spread*(.25+.63*r()),.08+r()*.42,.15+r()*.32));
        this.rod(node,tip,.012,0x614536);
        const scale = bloom === 0xbc2879 ? .8 : 1;
        for(let k=0;k<4;k++){
          const p=node.clone().lerp(tip,.18+k*.27);
          const crown=new T.IcosahedronGeometry(1,1).scale(.33,.26,.28).scale(scale,scale,scale);
          this.add(crown,[0x32431f,0x334723,0x445d2b][Math.floor(3*r())],new T.Matrix4().setPosition(p));
          for(let j=0;j<13;j++) {
            const a=r()*Math.PI*2, h=r()*1.8-.9, radius=Math.sqrt(1-h*h);
            const pos=p.clone().addScaledVector(v(.3*radius*Math.cos(a),.23*h,.27*radius*Math.sin(a)),scale);
            const leaf=new T.OctahedronGeometry(1).scale(.135,.045,.057).rotateZ(r()-.3).rotateY(a);
            this.add(leaf,[0x38522a,0x486830,0x263f1f,0x6a8036][Math.floor(4*r())],
              new T.Matrix4().setPosition(pos));
            if(bloom && r()<.13) this.add(new T.IcosahedronGeometry(.042),bloom,new T.Matrix4().setPosition(pos));
          }
        }
      }
    }
  }

  // A continuous folded leaf. Bars meet all three rails in the ironwork itself.
  foldedLeaf(d: number) {
    const panel=new T.Shape();
    panel.moveTo(0,.065);
    panel.lineTo(0,2);
    panel.lineTo(1.28,2);
    panel.lineTo(1.28,.065);
    panel.closePath();
    for (const [low,high] of [[.102,1.39],[1.425,1.96]]){
      for(let i=0;i<11;i++){
        const x=.022+i*.1144;
        const slot=new T.Path();
        slot.moveTo(x,low);
        slot.lineTo(x+.092,low);
        slot.lineTo(x+.092,high);
        slot.lineTo(x,high);
        slot.closePath();
        panel.holes.push(slot);
      }
    }
    this.add(new T.ExtrudeGeometry(panel,{depth:.026,bevelEnabled:false}),iron,
      new T.Matrix4().makeTranslation(-17.63,0,d-.013));
  }

  // Solid fill from the lintel to the low curved ridge. A pair of tilted
  // boards alone leaves daylight underneath when seen from the lawn.
  cap(y: number, width: number, depth: number) {
    const shape = new T.Shape();
    shape.moveTo(-width/2,y);
    shape.lineTo(-width/2,y+.075);
    shape.quadraticCurveTo(0,y+.32,width/2,y+.075);
    shape.lineTo(width/2,y);
    shape.closePath();
    this.add(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),white,
      new T.Matrix4().makeTranslation(0,0,-depth/2));
  }

  // Broad upright leaves in the pool planting, seen through the folded gate.
  fan(x: number, y: number, z: number, size: number) {
    const r=this.random;
    for(let i=0;i<27;i++) {
      const angle=i*2.4, radius=.32+r()*.9;
      const direction=v(Math.cos(angle),0,Math.sin(angle));
      const foot=v(x,y,z).addScaledVector(direction,r()*.3*size);
      const base=foot.clone().addScaledVector(direction,.55*radius*size);
      base.y+=size*(.46+r()*.68);
      const tilt=radius*.83;
      const blade = new T.SphereGeometry(1,8,7)
        .scale(.18*size,.56*size,.053*size)
        .translate(0,.53*size,0).rotateZ(-tilt).rotateY(-angle);
      this.rod(foot,base,.026*size,0x697633);
      this.add(blade,[0x57702e,0x3d622d,0x779439][i%3],new T.Matrix4().setPosition(base));
    }
  }

  palm(x:number,z:number) {
    const top=v(x,9.64,z);
    this.rod(v(x,0,z-.4),top,.16,0x766044);
    for(let i=0;i<13;i++){
      const angle=i*2.4;
      const reach=v(Math.cos(angle),0,Math.sin(angle));
      const side=v(-reach.z,0,reach.x);
      const point=(t:number)=>top.clone().addScaledVector(reach,t).add(v(0,t*(i%2?.98:1.48)-.55*t*t,0));
      for(let j=0;j<8;j++){
        const p=point(j*.31), q=point((j+1)*.31);
        this.rod(p,q,.042,0x526424);
        for(const k of [-1,1]){
          const end=q.clone().addScaledVector(side,k*.34).add(v(0,-.55,0));
          const leaf=new T.BufferGeometry().setFromPoints([p,q,end]);
          leaf.computeVertexNormals();
          this.add(leaf,i%3?0x45632c:0x6c853c,new T.Matrix4());
        }
      }
    }
  }

  ring(x:number,y:number,z:number){
    this.add(new T.TorusGeometry(.28,.067,8,24).rotateY(Math.PI/2),0xeab343,
      new T.Matrix4().makeTranslation(x,y,z));
  }

  cover(x:number,y:number,z:number) {
    const centre=new T.Matrix4().makeTranslation(x,y,z);
    this.add(new T.CylinderGeometry(.244,.244,.01,32),0x56413a,centre);
    this.add(new T.TorusGeometry(.214,.009,6,32).rotateX(Math.PI/2),0x302b28,centre);
    for(let j=-3;j<=3;j++) this.box(x,y+.005,z+j*.035,.275,.004,.012,0x44312c);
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

function entrance(f: Front, x: number, z: number, y: number, yaw: number) {
  f.face(x,z,yaw);
  f.box(0,y+.98,0,1.014,2.005,.09,dark);
  for (let i=-4;i<=4;i++) f.box(i*.11,y+1,.056,.106,1.94,.022,wood);
  for (const side of [-1,1]) {
    f.box(.602*side,y+.99,0,.19,2.174,.25);
  }
  f.box(0,y+2.0245,0,1.014,.105,.25);
  f.cap(y+2.077,1.5,.39);
  f.face();
}

export function addFronts(group: T.Group, map: Skeleton, grade: (s:number,d:number)=>number) {
  const [house, view] = plan.rows;
  const f = new Front();
  f.windows(house,map);
  f.finish(group,house.id,`front:${house.building}:window`);
  const [x,z] = house.gardenGate!;
  entrance(f,x,z,grade(x,z),Math.PI/2);
  f.box(-3.71,.61,2.031,1.28,1.68,.19);
  f.box(-3.09,.62,4.49,.18,1.68,2.55);
  f.box(-3.55,.63,5.72,1.09,1.69,.18);
  f.box(-3.31,-.145,2.67,1.87,.085,1.07,clay);
  f.finish(group,house.id,`front:${house.building}:wall`,true);
  f.face(-2.87,4.72,Math.PI/2);
  f.vine(0,-.18,0,3.16,1.15,0xb83277);
  f.face(0,0,Math.PI);
  f.vine(5.42,-.2,-1.79,3.31,1.02,0xfff9de);
  f.vine(8.35,-.1,-1.8,2.89,1.58,0xfff9de);
  f.vine(11.16,.01,-1.84,3.24,1.39,0);
  f.vine(14.16,.01,-1.87,2.09,1.06,0);
  f.finish(group,house.id,"eva-58-climbers");

  // The pool scene takes over past the lintel. Only its visible backdrop belongs in E2.
  const g = new Front();
  g.windows(view,map);
  g.finish(group,view.id,`front:${view.building}:window`);
  g.face(-16.35,0,Math.PI/2);
  g.cap(2.45,2.61,.59);

  g.face();
  for (const d of [.737,-.737]) g.foldedLeaf(d);
  g.finish(group,view.id,"eva-pool-gateway",true);
  // Two garden entrances beyond the cross hedge (IMG_2504). Keep the
  // hedge and the pair of stepped caps on the garden side of the spur.
  for (const s of [-13.52,-12.02]) entrance(g,s,-4.465,.06,0);
  g.box(-14.1875,.716,-4.7,4.075,1.56,.22);
  g.finish(group,view.id,"eva-garden-wall",true);
  g.rod(v(-13.3,.02,-1.32),v(-13.3,.43,-1.32),.086,0x284435);
  g.rod(v(-13.3,.43,-1.32),v(-13.3,.59,-1.32),.079,0xece9c5);
  g.finish(group,view.id,"eva-bollard",true);
  g.box(-12.77,.448,-2.68,.44,.88,3.26,0x425825);
  g.finish(group,view.id,"eva-garden-hedge",true);
  g.cover(-16.07,.063,0);
  g.box(-17.81,.03,0,1.63,.065,1.68,clay);
  g.box(-19.49,.028,0,1.73,.07,8,0xc6b69e);
  g.box(-26,.047,0,8,.036,6,0x65b9ba);
  g.finish(group,view.id,"eva-pool-paving");
  g.box(-20.64,.48,0,.44,.96,9,0x556a2e);

  g.box(-40.12,.66,0,.71,1.34,18,0x44652c);
  g.finish(group,view.id,"eva-pool-hedge",true);
  g.face(-16.35,0,Math.PI/2);
  g.vine(2.92,.021,.18,2.08,1.49,0xbc2879);
  g.face();
  g.vine(-15.87,.02,-4.43,2.24,1.73,0xcc458e);
  g.palm(-41,-5.6);
  g.fan(-31,.03,2.4,1.41);
  g.fan(-31,.03,.7,1.55);
  g.rod(v(-30,.03,.26),v(-30,1.58,.26),.034,iron);
  g.ring(-29.93,1.46,.26);
  g.finish(group,view.id,"eva-pool-planting");

  // Use the lane hedge leaf profile here too, without an extra planter.
  const plants = new Planting(2677);
  for(const [s,d,length,top] of [[-12.77,-2.68,3.26,.888],[-20.64,0,9,.96]]) {
    const count=Math.ceil(length/.7);
    for(let i=0;i<count;i++){
      const pos = v(s,top-.29,d+length*((i+.5)/count-.5));
      plants.hedge(pos,length/count,true,i===0,i===count-1);
    }
  }
  const leaves=new T.Mesh(plants.takeGeometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
  leaves.name="eva-hedge-leaves";
  leaves.receiveShadow=leaves.castShadow=true;
  group.add(leaves);
}
