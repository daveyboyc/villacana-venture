import {DoubleSide,Vector3 as V} from "three";
import {pilotMaterial} from "../../render/materials/common";
import type {Mats} from "../../scene/materials";
import {mulberry32} from "../../util/rng";
import type {V3} from "../../util/mesh";
import type {Batch} from "./details";
import {floor} from "./plan";

// A leaf starts exactly at a stem node. Two folded halves shade independently.
export function garden(batch:Batch,m:Mats,density:number) {
  const random=mulberry32(2708);
  const skin=batch(pilotMaterial({key:"eva-leaf",params:{side:DoubleSide},translucency:true,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float f=vPSeed;
  vec3 col=mix(vec3(.019,.063,.009),vec3(.155,.283,.046),fract(f));
  if(f>1.)col=mix(vec3(.54,.009,.123),vec3(.94,.075,.39),fract(f));
  if(f>2.)col=vec3(.93,.83,.62);
  s.albedo=col*(.65+.37*uv.y+.12*vnoise2(wp.xz*175.));
  s.trans=.32;s.rough=.61;
  s.height=.0005*(1.-smoothstep(.0,.08,abs(uv.x-.5)));
  return s;
}`}));
  const bark=batch(m.bark);
  const up=new V(0,1,0);
  const v=(x:V)=>x.toArray() as V3;
  function stem(p:V,q:V,r:number,t=r*.65){
    const d=q.clone().sub(p).normalize();
    const u=d.clone().cross(Math.abs(d.y)>.96?new V(1,0,0):up).normalize(),w=d.clone().cross(u);
    const count=r>.036?8:3;
    let a=p.clone().addScaledVector(u,r),b=q.clone().addScaledVector(u,t);
    for(let j=1;j<=count;j++){
      const theta=Math.PI*2*j/count;
      const n=u.clone().multiplyScalar(Math.cos(theta)).addScaledVector(w,Math.sin(theta));
      const c=p.clone().addScaledVector(n,r),e=q.clone().addScaledVector(n,t);
      bark.quad(v(a),v(c),v(e),v(b));a=c;b=e;
    }
  }
  function leaf(p:V,a:number,l:number,rise:number,width:number,hue=0){
    if(l<.001) return;
    const x=Math.cos(a),z=Math.sin(a);
    const q=p.clone().add(new V(x*l,rise,z*l));
    const mid=p.clone().lerp(q,.49);
    mid.y+=l*.21;
    skin.seed=hue+random();
    for(const side of [-1,1]){
      const wing=mid.clone().add(new V(z*width*side,-width*.38,-x*width*side));
      const edge=p.clone().lerp(q,.81).add(new V(z*width*side*.66,l*.08,-x*width*side*.66));
      skin.quadUV(v(p),v(wing),v(edge),v(q),[.5,0],[.5+side*.5,.48],[.5+side*.33,.81],[.5,1]);
    }
  }
  function spray(p:V,size:number,n:number,hue=0){
    const phase=random()*6;
    for(let j=0;j<n;j++){
      const l=size*(.51+.6*random());
      leaf(p,phase+j*2.4,l,l*(random()*1.9-.96),l*(hue?.43:.24),hue);
    }
  }
  function bush(root:V,h:number,r:number,n:number,flower=0){
    for(let i=0;i<n*(.55+density*.45);i++){
      const a=i*2.4, reach=r*Math.sqrt(random());
      const q=root.clone().add(new V(Math.cos(a)*reach,h*(.5+random()*.51),Math.sin(a)*reach));
      stem(root,q,.009,.003);
      for(let j=1;j<=3;j++)spray(root.clone().lerp(q,j/3),.067+r*.13,6);
      if(flower && random()<.23)spray(q,.048,7,flower);
    }
  }
  // Box edging opens at the two gates. Roses stand in bare soil behind it.
  for(const [a,b] of [[.17,5.8],[7.21,18.76],[20.66,24.06]]){
    for(let s=a;s<b;s+=.14)bush(new V(s,floor(s)+.05,1.31),.24+random()*.092,.111,9);
    for(let s=a+.51;s<b;s+=1.26+random()*.75)
      bush(new V(s,floor(s)+.05,2.1+random()*.49),.4+random()*.48,.31,18,1);
  }
  for(const [a,b] of [[16.42,20.64],[23.73,29.43],[32.12,34.13]]){
    for(let s=a;s<b;s+=.26)bush(new V(s,a>32?.66:floor(a)+.26,a>32?-1.97:-1.26),.33+random()*.43,.17,14,random()<.5?2:1);
  }
  // IMG_2549 loquat-like tree. Forks carry each finer tier, including overhanging crowns.
  function crown(p:V,angle:number,len:number,depth:number,r:number){
    const q=p.clone().add(new V(Math.cos(angle)*len,len*(.43+random()),Math.sin(angle)*len));
    stem(p,q,r,r*.64);
    if(depth){
      for(let i=0;i<3;i++)crown(q,angle+i*2.1+random(),len*.66,depth-1,r*.56);
    }else{
      for(let i=0;i<4;i++)spray(p.clone().lerp(q,.25*(i+1)),.267,12);
    }
  }
  // Potted broadleaf in the back corner of IMG_2709.
  const pot=new V(31.47,.82,-3.05);
  const vessel=batch(m.pot);
  for(let j=0;j<20;j++){
    const pt=(k:number,r:number,y:number):V3=>[pot.x+Math.cos(k*Math.PI/10)*r,y,pot.z+Math.sin(k*Math.PI/10)*r];
    vessel.quad(pt(j,.18,.82),pt(j,.265,1.24),pt(j+1,.265,1.24),pt(j+1,.18,.82));
    vessel.quad(pt(j,.27,1.19),pt(j,.27,1.26),pt(j+1,.27,1.26),pt(j+1,.27,1.19));
    batch(m.soil).quad(pt(j,.002,1.24),pt(j,.27,1.24),pt(j+1,.27,1.24),pt(j+1,.002,1.24));
  }
  const hub=new V(31.39,2.01,-2.91);
  stem(pot,hub,.042);
  for(let k=0;k<8;k++)crown(hub,k*2.4,.257,1,.018);
  bush(new V(31.47,1.21,-3.05),.32,.21,14);
  const base=new V(17.34,.87,-1.31),fork=new V(17.21,2.62,-1.21);
  stem(base,fork,.149,.108);
  for(let k=0;k<12;k++)crown(fork,k*2.4,.32+random()*.2,2,.028);
  for(let i=0;i<6;i++)crown(fork,i*1.04,.66+random()*.33,3,.081);
  // Fanned Strelitzia clump, not spherical crown cards.
  for(let k=0;k<5;k++){
    const root=new V(9.23+random()*.51,.83,-2.98+random()*.5);
    const fan=root.clone().add(new V(random()*.48-.24,1.1+random(),random()*.54-.27));
    stem(root,fan,.094,.063);
    for(let j=0;j<9;j++){
      const a=2.45+k*.51+j*Math.PI+.24*random();
      const mid=fan.clone().add(new V(Math.cos(a)*random()*.83,.32+random()*.76,Math.sin(a)*random()*.87));
      stem(fan,mid,.03,.015);leaf(mid,a,.29+random()*.73,.53+random()*.91,.147+random()*.1);
    }
  }
  // Trained climbing stems. Terminal clusters share nodes with the finer twigs.
  function vine(root:V,tip:V,spread:V,colour:number){
    const join=root.clone().lerp(tip,.68);
    if(root.x>33)join.set(34.25,2.86,-2.02);
    join.x-=.16;stem(root,join,.032);stem(join,tip,.024);
    for(const dir of [-1,1]){
      let p=tip;
      for(let i=1;i<=12;i++){
        const q=tip.clone().addScaledVector(spread,i*dir/12);q.y+=.13*Math.sin(i*.75);
        stem(p,q,.014);
        for(let k=0;k<6;k++){
          const e=q.clone().add(new V(random()*.38-.19,random()*.66-.36,random()*.36-.18));
          stem(q,e,.004);spray(e,.136,9);spray(q.clone().lerp(e,.49),.113,5);
          if(colour && random()<.71)spray(e,.099,9,colour);
        }
        p=q;
      }
    }
  }
  for(const [x,c,f] of [[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1],[27.6,1.018,1]])
    vine(new V(x,floor(x),c),new V(x,floor(x)+2.06,c-.04),new V(1.81,0,0),f);
  vine(new V(28.87,.86,-1.22),new V(28.68,3.68,-1.19),new V(1.49,0,0),1);
  vine(new V(33.73,.66,-2.05),new V(34.33,2.96,-.89),new V(0,0,1.32),1);
  // Columnar pair either side of the garden door, and arching palm fronds.
  for(const x of [18.52,20.86]){
    const root=new V(x,.65,4.1);
    stem(root,root.clone().addScaledVector(up,2.54),.048);
    for(let i=0;i<10;i++)bush(root.clone().addScaledVector(up,.236*i),.36,i>7?.12:.23,13);
  }
  const palm=new V(17.86,3.17,3.82);
  stem(new V(18,.65,3.82),palm,.103,.082);
  for(let j=0;j<14;j++){
    const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a);
    let p=palm;
    for(let i=1;i<=17;i++){
      const t=i/17,q=palm.clone().add(new V(dx*t*1.43,2.37*t-(1.1+j*.128)*t*t,dz*t*1.43));
      stem(p,q,.013*(1-t*.8));
      for(const sign of [-1,1])leaf(q,a+sign*1.24,.38*Math.sin(Math.PI*t)+.04,-.215*t,.032);
      p=q;
    }
  }
}
