import * as THREE from "three";
import data from "../data/seaward_paving.json";
import {pavingCanvas} from "./materials";
import type {Skeleton} from "./types";

/** Original drawings, never sampled imagery. Approximate 40 cm octagons and 30 cm indoor tiles.
 * The octagons are handmade terracotta as in IMG_2442, IMG_2445 and IMG_3203: each tile a slightly different fired
 * colour, mottled and pitted, set in pale grey mortar with a small lighter square inset in every gap. Per-tile
 * variation is keyed to the tile's place in the 4 x 4 image, so the image still tiles seamlessly. */
export function seawardPavingCanvas(kind:"octagonal"|"patterned",size=512):HTMLCanvasElement {
 const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d")!;
 const u=size/4,j=size/180;
 g.fillStyle=kind==="octagonal"?"#bcb3a2":"#b4aa94";g.fillRect(0,0,size,size);
 if(kind==="octagonal")for(let k=0;k<size*size/90;k++){const r=hash(k,7,3);g.fillStyle=r<.5?"rgba(120,110,95,.25)":"rgba(230,225,210,.25)";g.fillRect(hash(k,1,1)*size,hash(k,2,9)*size,1.5,1.5);}
 for(let row=-1;row<5;row++)for(let col=-1;col<5;col++){
  const x=col*u,y=row*u,t=((row*7+col*13+100)%7)*2;
  g.fillStyle=`rgb(${169+t},${112+t},${85+t})`;
  if(kind==="octagonal"){
   const cut=u*.27,key=((row+4)%4)*4+((col+4)%4),rnd=(n:number)=>hash(key,n,11);
   const shade=rnd(0)-.5,warm=rnd(1)-.5;
   const octagonPath=()=>{g.beginPath();g.moveTo(x+cut,y+j);g.lineTo(x+u-cut,y+j);g.lineTo(x+u-j,y+cut);g.lineTo(x+u-j,y+u-cut);g.lineTo(x+u-cut,y+u-j);g.lineTo(x+cut,y+u-j);g.lineTo(x+j,y+u-cut);g.lineTo(x+j,y+cut);g.closePath();};
   g.save();octagonPath();
   g.fillStyle=`rgb(${Math.round(176+shade*26+warm*10)},${Math.round(108+shade*20)},${Math.round(84+shade*14-warm*8)})`;g.fill();g.clip();
   // Fired mottling: soft lighter and darker clouds across the tile.
   for(let m=0;m<6;m++){const mx=x+u*(.15+.7*rnd(10+m)),my=y+u*(.15+.7*rnd(20+m)),mr=u*(.15+.25*rnd(30+m)),dark=rnd(40+m)<.55;
    const grad=g.createRadialGradient(mx,my,0,mx,my,mr);grad.addColorStop(0,dark?"rgba(95,45,30,.22)":"rgba(225,160,120,.22)");grad.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grad;g.fillRect(x,y,u,u);}
   // Pits and grit, and a worn, slightly darker rim.
   for(let m=0;m<45;m++){g.fillStyle=rnd(100+m)<.6?"rgba(70,35,25,.45)":"rgba(240,200,170,.35)";const r=.6+rnd(200+m)*1.4;g.beginPath();g.arc(x+u*rnd(300+m),y+u*rnd(400+m),r,0,Math.PI*2);g.fill();}
   g.strokeStyle="rgba(80,40,28,.22)";g.lineWidth=j*1.6;octagonPath();g.stroke();
   g.restore();
   // The small square inset in the gap, lighter and more orange than the octagons.
   const ik=((row+4)%4)*4+((col+4)%4)+50,is=hash(ik,5,13)-.5;
   g.fillStyle=`rgb(${Math.round(196+is*20)},${Math.round(132+is*16)},${Math.round(92+is*12)})`;
   const q=u*.21-j*.8;g.beginPath();g.moveTo(x,y-q);g.lineTo(x+q,y);g.lineTo(x,y+q);g.lineTo(x-q,y);g.closePath();g.fill();
   g.strokeStyle="rgba(90,45,30,.25)";g.lineWidth=j;g.stroke();
  }else{
   // Small cream/blue decorated inserts at clipped corners, as in IMG_2185/2190.
   g.fillRect(x+j,y+j,u-2*j,u-2*j);
   const q=u*.22;g.fillStyle="#ede4c9";g.fillRect(x-q/2,y-q/2,q,q);
   g.strokeStyle="#203c62";g.lineWidth=j;g.strokeRect(x-q*.32,y-q*.32,q*.64,q*.64);
   g.beginPath();g.moveTo(x,y-q*.3);g.lineTo(x+q*.3,y);g.lineTo(x,y+q*.3);g.lineTo(x-q*.3,y);g.closePath();g.stroke();
  }
 }
 return c;
}
/** A repeatable 0..1 value for (a, b, seed). */
function hash(a:number,b:number,seed:number):number{const v=Math.sin(a*127.1+b*311.7+seed*74.7)*43758.5453;return v-Math.floor(v);}

/** Paint only existing ground pixels; this creates no surfaces or collision. */
export function paintSeawardPaving(ctx:CanvasRenderingContext2D,skeleton:Pick<Skeleton,"buildings"|"viewRotation">,centre:{x:number;z:number},span:number,size:number):void {
 const scale=size/(span*2),px=(x:number)=>(x-centre.x+span)*scale,pz=(z:number)=>(z-centre.z+span)*scale;
 for(const f of data.features){
  ctx.save();ctx.beginPath();
  if(f.points){
   ctx.lineWidth=f.width!*scale;ctx.lineJoin="round";
   f.points.forEach(([x,z],i)=>i?ctx.lineTo(px(x),pz(z)):ctx.moveTo(px(x),pz(z)));
   // Stroke into a separate mask so adjacent lawn pixels are untouched by callers.
  }else{
   const ring=skeleton.buildings.find(b=>b.id===f.building)?.ring;
   if(!ring){ctx.restore();continue;}
   ring.forEach(([x,z],i)=>i?ctx.lineTo(px(x),pz(z)):ctx.moveTo(px(x),pz(z)));ctx.closePath();ctx.clip();
  }
  const swatch=document.createElement("canvas");swatch.width=swatch.height=Math.max(8,Math.round(scale*(f.kind==="octagonal"?1.6:1.2)));
  swatch.getContext("2d")!.drawImage(seawardPavingCanvas(f.kind as "octagonal"|"patterned"),0,0,swatch.width,swatch.height);
  const pattern=ctx.createPattern(swatch,"repeat")!;pattern.setTransform(new DOMMatrix().rotate(-skeleton.viewRotation));
  if(f.points){ctx.strokeStyle=pattern;ctx.stroke();}else{ctx.fillStyle=pattern;ctx.fillRect(0,0,size,size);}
  ctx.restore();
 }
}

export function seawardRoadTexture(road:{id?:string;points:number[][]}):THREE.CanvasTexture|undefined {
 if(road.id!=="teodoro-rojo")return;
 // World-aligned atlas changes only the photographed run, not the whole street.
 const minX=Math.min(...road.points.map(p=>p[0]))-2,minZ=Math.min(...road.points.map(p=>p[1]))-2;
 const extent=Math.max(...road.points.map(p=>p[0]-minX),...road.points.map(p=>p[1]-minZ))+2;
 const c=document.createElement("canvas");c.width=c.height=2048;const g=c.getContext("2d")!;
 const swatch=document.createElement("canvas");swatch.width=swatch.height=Math.round(2048/extent*1.6);swatch.getContext("2d")!.drawImage(pavingCanvas(),0,0,swatch.width,swatch.height);
 g.fillStyle=g.createPattern(swatch,"repeat")!;g.fillRect(0,0,2048,2048);
 paintSeawardPaving(g,{buildings:[],viewRotation:0},{x:minX+extent/2,z:minZ+extent/2},extent/2,2048);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.setScalar(1/extent);t.offset.set(-minX/extent,(minZ+extent)/extent);t.anisotropy=4;return t;
}
