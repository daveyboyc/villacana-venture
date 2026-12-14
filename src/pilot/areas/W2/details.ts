import type {Material} from "three";
import type {Mats} from "../../scene/materials";
import type {MeshBuilder} from "../../util/mesh";
import {floor} from "./plan";
export type Batch=(mat:Material)=>MeshBuilder;
export type Box=(mat:Material,a:number,b:number,c:number,d:number,y:number,h:number)=>void;
export function fittings(m:Mats,batch:Batch,box:Box) {
  const white=m.painted, iron=m.ironBlack, wood=m.timberDark;
  function joinery(x:number,c:number,w:number,base:number,h:number,side:number,kind:"gate"|"shutter"|"grille"){
    const left=x-w/2,right=x+w/2;
    const part=(mat:Material,a:number,b:number,l:number,r:number,y:number,t:number)=>
      box(mat,a,b,c+(side>0?l:-r),c+(side>0?r:-l),base+y,base+t);
    const door=kind==="gate";
    if(!door)part(m.glass,left,right,0,.035,0,h);
    for(const a of [left-.06,right])part(white,a,a+.06,0,.092,-.04,h+.065);
    part(white,left-.09,right+.09,0,.11,h,h+.085);
    part(m.terracotta,left-.08,right+.08,0,.14,-.04,0);
    if(kind==="grille"){
      for(let s=left;s<=right;s+=.106)part(iron,s,s+.016,.118,.134,0,h);
      for(const y of [0,.19,h*.53,h-.18,h-.025])part(iron,left,right,.104,.126,y,y+.024);
      for(const a of [left,right-.032])part(iron,a,a+.032,.035,.14,0,h);
      part(wood,x-.024,x+.024,.034,.06,0,h);
      return;
    }
    const count=Math.ceil(w/.088);
    for(let i=0;i<count;i++){
      const a=left+i*w/count;
      part(i%5===1?m.timberBench:wood,a,a+w/count-.003,.034,.063,.01,h);
    }
    for(const a of [left,x-.024,right-.048])part(wood,a,a+.048,.06,.081,0,h);
    if(!door){
      for(let y=.07;y<h-.06;y+=.06)part(wood,left+.04,right-.04,.061,.09,y,y+.039);
    }else{
      for(const y of [.01,h-.13])part(wood,left,right,.064,.085,y,y+.112);
      part(m.brass,right-.14,right-.084,.064,.108,.89,1.04);
      part(m.steel,right-.22,right-.085,.106,.135,.96,.985);
    }
  }
  joinery(12.43,-1.966,.96,.78,2.1,1,"gate");
  joinery(6.5,3.58,.94,.77,1.92,-1,"gate");
  joinery(19.7,4.54,1.54,.65,2,-1,"gate");
  joinery(25.515,1.14,1,.57,2.1,-1,"gate");
  joinery(29.245,1.92,1.05,.87,2.09,-1,"gate");
  joinery(32.49,.61,.83,.57,2.1,-1,"gate");
  for(const [s,c,w] of [[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])
    joinery(s,c,w,1.58,1.55,1,"grille");
  for(const [s,c,w] of [[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])
    joinery(s,c,w,4.19,1.56,1,"shutter");
  for(const [s,c] of [[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])
    joinery(s,c,1.38,4.05,1.63,-1,"shutter");
  // Paint courses and narrow projecting brows. The NW doors have different rain protection.
  for(const [a,b,c] of [[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]]){
    box(white,a,b,c-.22,c+.108,6.18,6.36);
    box(white,a,b,c-.16,c+.045,6.36,6.47);
  }
  box(white,11.76,13.12,-1.82,-1.36,2.99,3.09);
  for(const x of [11.87,12.91])box(wood,x,x+.078,-1.8,-1.38,2.89,2.99);
  box(m.awning,14.1,15.68,-1.81,-1.28,3.19,3.235);
  box(m.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);
  for(const a of [29.55,31.97]){
    box(white,a,a+.17,-1.86,-1.67,.59,3.2);
    for(const y of [.62,1.55,2.89])box(white,a-.03,a+.2,-1.9,-1.64,y,y+.08);
  }
  // IMG_2709 arch intrados over the two steps and parallel ramp.
  for(let i=0;i<42;i++){
    const s=29.69+i*.055, u=(s-30.845)/1.17;
    box(white,s,s+.0555,-2.08,-1.765,3.12-.63*(1-Math.sqrt(1-u*u)),3.15);
  }
  box(m.terracotta,29.67,30.82,-1.58,-1.24,.68,.695);
  box(m.terracotta,29.67,30.82,-1.8,-1.56,.82,.835);
  box(m.terracotta,28.65,29.84,.918,1.23,.71,.725);
  box(m.terracotta,28.65,29.84,1.216,1.96,.87,.885);
  for(const [a,b] of [[24.24,25.01],[26.02,28.42],[29.84,32.04]]){
    box(white,a,b,.947,1.08,.41,.91);
    box(white,a,b,.932,1.08,.91,.938);
  }
  box(white,31.41,31.91,-3.501,-3.48,1.04,1.42);
  box(m.steel,31.45,31.87,-3.481,-3.474,1.08,1.385);
  box(iron,31.95,32.02,-1.88,-1.21,2.95,3.006);
  box(iron,31.85,32.09,-1.46,-1.2,2.86,2.95);
  box(m.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86);
  box(iron,31.855,32.08,-1.45,-1.19,2.54,2.59);
  for(const x of [31.86,32.056])for(const z of [-1.44,-1.226])box(iron,x,x+.02,z,z+.02,2.58,2.89);
  // Round cast cover in front of the porch, IMG_2709.
  for(let k=0;k<32;k++){
    const a=k*Math.PI/16,b=(k+1)*Math.PI/16;
    const ring=(t:number,r:number):[number,number,number]=>[29.99+Math.cos(t)*r,.556,-.63+Math.sin(t)*r];
    for(const [r,t] of [[.001,.137],[.14,.17],[.172,.192]])batch(m.timberBench).quad(ring(a,r),ring(b,r),ring(b,t),ring(a,t));
  }
  for(const [a,b,c] of [[0,9.88,-1.06],[0,5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]]){
    for(let s=a;s<b;s+=.54){
      const t=Math.min(b,s+.54);
      box(white,s,t,c-.06,c+.06,.21,floor(s)+.114);
      box(white,s,t,c-.049,c+.049,floor(s)+.112,floor(s)+.124);
    }
  }
  for(const s of [.45,26.08]){
    const y=floor(s);
    for(let i=0;i<57;i++)box(m.timber,s-.065,s+.065,-1+i*.035,-.982+i*.035,y+.002,y+.007);
    for(const a of [s-.072,s+.062])box(m.timber,a,a+.011,-1,1,y,y+.008);
  }
  for(const [s,c,w] of [[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){
    const y=floor(s)+(s<4?.075:.007);
    box(iron,s-w/2,s+w/2,c-w*.42,c+w*.42,y-.03,y);
    box(m.timberBench,s-w*.46,s+w*.46,c-w*.38,c+w*.38,y,y+.004);
  }
  for(const [s,c] of [[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){
    const y=floor(s), h=s===1.8?2.83:.61;
    box(m.ironGreen,s-.065,s+.065,c-.065,c+.065,y,y+h);
    box(m.lanternPane,s-.11,s+.11,c-.11,c+.11,y+h-.16,y+h+.042);
    box(iron,s-.133,s+.133,c-.133,c+.133,y+h+.04,y+h+.086);
    if(h>1){
      for(let i=0;i<9;i++){
        const r=.18-.017*i;
        box(iron,s-r,s+r,c-r,c+r,y+h+.086+i*.02,y+h+.106+i*.02);
      }
      box(m.steel,s-.16,s+.16,c-.02,c+.086,y+2.28,y+2.39);
    }
  }
}
