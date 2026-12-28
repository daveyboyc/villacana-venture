const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-B0LrpUXe.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-BDFqw3q0.js","./geom-nXPzhRTs.js","./materials-uxZ7ryj2.js","./slice-buildings-WfuPpT6A.js","./main-pool-lawn-BBuc5OkQ.js","./silvia-paving-DPrsZBep.js","./notes-tool-BrKLV5D4.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-D_oKMJO7.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-LODdPaHU.js","./index-CtkkksX9.js","./ground_plan_main_pool-DdH2ODlo.js","./dali_car_park_details-2U1gmpIx.js"])))=>i.map(i=>d[i]);
var dd=Object.defineProperty;var fd=(t,o,e)=>o in t?dd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Ie=(t,o,e)=>fd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as I1,N as $i,O as I0,P as a0,Q as pt,R as we,S as Yo,T as _1,U as E2,s as pd,V as C0,W as vn,X as ws,Y as bo,K as Za,Z as ud,$ as ya,a0 as mo,a1 as H1,a2 as Wr,a3 as md,a4 as gd,a5 as Ui,a6 as Vo,a7 as Os,m as Na,a8 as Kn,a9 as Oi,n as io,aa as G2,ab as so,ac as v1,ad as O0,ae as vd,af as wd,ag as kt,ah as Ma,ai as fn,aj as xo,ak as Hi,al as jc,am as E1,an as vi,ao as cs,ap as T2,aq as ns,ar as j2,as as xd,at as q2,au as wi,av as bd,aw as yd,ax as Lr,ay as Md,az as xi,aA as Rr,aB as ss,t as kd}from"./middle_pool-BDFqw3q0.js";import{C as me,V as hn,a as rt,D as zd,R as Yi,H as dc,B as uo,F as E0,O as Sd,S as Xi,M as i0,b as Zi,W as D2,L as F1,c as W0,d as Y0,U as bi,A as Pd,e as Ad,f as Id,N as _d,g as Ed,P as Gd,h as Td,i as jd,I as zn,j as qd,k as Dd,l as Wd,m as Ld,n as Xs,o as W2,p as L2,q as Rd,r as Cd,s as jo,G as Io,t as Y1,u as Be,v as zl,w as Ki,x as Qn,Q as En,y as hs,z as Fd,E as Nd,J as Ji,K as Lo,T as Gs,X as Cr,Y as kn,Z as Fr,_ as fc,$ as da,a0 as Vd,a1 as Sl,a2 as Nr,a3 as Qo,a4 as Bd,a5 as R2,a6 as Pl,a7 as Ms,a8 as Al,a9 as us,aa as C2,ab as $d,ac as Ud,ad as Od,ae as Hd,af as Yd,ag as Xd}from"./materials-DZcirYF4.js";import{a as F2}from"./asset-DmZE65Zp.js";import{c as zo,d as is,a as en,b as pc,t as Zd,e as va,p as Kd,f as qc,g as Ls,l as Il,h as Jd,i as Ir,m as Qd}from"./notes-tool-BrKLV5D4.js";import{b as t3}from"./play-notes-store-C9-3gUoS.js";import{m as e3,r as o3,b as _l,a as n3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function s3(){const[t,o,e]=await Promise.all([fetch(F2("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),I1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),I1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),s=t.grid;if(!(s!=null&&s.rows)||!s.areas||!(s.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:s,areas:o.areas,status:e}}const El={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function a3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),s=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),n=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const c of[n,a])c.onclick=f=>{if(!c.href||f.ctrlKey||f.metaKey||f.shiftKey||f.altKey)return;f.preventDefault();const v=t();if(!v)return;const i=document.createElement("iframe");i.title="Resort coverage map",i.src=c.href,r.append(i);const w=x=>{var y;x.origin===location.origin&&x.source===i.contentWindow&&((y=x.data)==null?void 0:y.type)==="coverage-close"&&r.close()};window.addEventListener("message",w),r.onclose=()=>{window.removeEventListener("message",w),i.remove(),v(),c.focus({preventScroll:!0})},r.showModal()};let d,h=!1,p=NaN,m=NaN,g;function l(c,f){const v=d==null?void 0:d.areas.find(x=>x.area===c);e.textContent=c?c.replaceAll("-"," ").replace(/\b\w/g,x=>x.toUpperCase()).replace("Dali","Dalí"):"Unknown area",s.textContent=f;const i=v&&d?d.status.accessStatus(v):"unknown",w=v&&d?d.status.finishStatus(v):"unknown";n.textContent="Access "+(i==="green"?"✓ Reached and returned":i==="red"?"× Blocked or disconnected":El[i]),a.textContent="Finish "+(w==="green"?"✓ Elena approved":w==="red"?"× Missing or incorrect":El[w]),v?(n.href="./coverage.html?layer=access#"+encodeURIComponent(c),a.href="./coverage.html?layer=finish#"+encodeURIComponent(c)):(n.removeAttribute("href"),a.removeAttribute("href"))}return(c,f,v)=>{var z;if(!c){o.hidden||(o.hidden=!0,p=m=NaN);return}if(o.hidden&&(o.hidden=!1,!d&&!h&&(h=!0,l("","Loading…"),s3().then(S=>{d=S}).catch(()=>l("","Data unavailable")).finally(()=>{h=!1}))),!d)return;const i=d.grid,w=f-i.x0,x=v-i.z0;if(w>=p*i.step-.25&&w<(p+1)*i.step+.25&&x>=m*i.step-.25&&x<(m+1)*i.step+.25)return;p=Math.floor(w/i.step),m=Math.floor(x/i.step);const y=p>=0&&p<i.nx&&m>=0&&m<i.nz?(z=i.rows[m])==null?void 0:z[p]:void 0,k=y&&y!=="."?i.areas[y.charCodeAt(0)-97]??"":"";k!==g&&(g=k,l(k,d.status.current?"":"Stale evidence"))}}const sn={axis:$i.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},T0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:I0.end,stoneFrom:I0.across[0]}},Gl={along:8*T0.ramp.pitch-T0.gate,across:2*T0.ramp.pitch-(T0.ramp.crossPhase+1.5*T0.ramp.pitch)},fe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Tl,apron:Dc,lane:Wc}=sn,N2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Tl.along.map(fe)}));
  vec2 d = p - vec2(${Tl.origin.map(fe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${fe(sn.crossing)};
  pitch = apron ? ${fe(Dc.pitch)} : ${fe(Wc.pitch)};
  edge = (apron ? ${fe(Dc.edge)} : ${fe(Wc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${fe(sn.slot)} : ${fe(sn.crossing)}),
              w.y + (apron ? ${fe(Dc.crossPhase)} : ${fe(Wc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${fe(sn.slot)}) < ${fe(sn.slotHalfBand)}
      || abs(w.x-${fe(sn.crossing)}) < ${fe(sn.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:jl,ramp:r3,porch:ql}=T0,c3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${fe(jl.phase)},0.);
  vec2 landing = (p + vec2(${fe(Gl.along)},${fe(Gl.across)}))
                  * (${fe(jl.pitch)}/${fe(r3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${fe(ql.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${fe(ql.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,uc=`
vec3 brokenStone(vec2 p, float fw, out float rough, out float h) {
  vec2 q = p*vec2(2.5,3.1) + 0.045*vec2(fbm2(p*9.0),fbm2(p*9.0+3.8));
  float d1=9.0,d2=9.0,tone=0.0;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=cell+hash22(cell)*0.78+0.11-q;
    float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;tone=hash21(cell+8.0);} else d2=min(d,d2);
  }
  float joint=1.0-smoothstep(0.016,0.045+fw*2.7,sqrt(d2)-sqrt(d1));
  float grain=fbm2(p*8.0)+0.22*vnoise2(p*145.0);
  vec3 c=mix(vec3(0.45,0.335,0.245),vec3(0.77,0.67,0.51),tone)*(0.76+0.39*grain);
  c=mix(c,vec3(0.33,0.30,0.26),joint);
  rough=0.86+0.09*joint;
  h=0.004*grain+tone*0.002-joint*0.006;
  return c;
}

// IMG_3170, 3169. The approach and the raised apron touch in mid-stone.
// Use the same world coordinates on both. The private landing in 2207
// has warmer stone and conspicuous pale bedding under the dining set.
// Individual cuts, joint widths and mineral colours are estimates.
vec3 gateStone(vec2 p, float fw, float patio, out float rough, out float h) {
  float mid = 1.-smoothstep(.014,.044,fw);
  float fine = 1.-smoothstep(.004,.014,fw);
  vec2 grit = (vec2(vnoise2(p*59.),vnoise2(p*67.+1.8))-.5)*mid;
  float sand = (vnoise2(p*146.)-.5)*fine;
  vec2 warp = vec2(vnoise2(p*2.25),vnoise2(p*2.05+7.4))-.5;
  vec2 chip = vec2(vnoise2(p*14.),vnoise2(p*18.+1.8))-.5;
  vec2 q = (p + .183*warp + .024*chip + .008*grit)*vec2(2.04,2.74);

  // Weighted centres give broad slabs and occasional narrow infill.
  // Retain the centre of the nearest piece for a second oblique cut.
  float first=10., second=10.;
  vec2 id=vec2(0.), local=vec2(0.);
  for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++) {
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=q-cell-.12-.76*hash22(cell);
    float d=dot(r,r)-.24*hash21(cell+2.7);
    if (d<first) {
      second=first; first=d; local=r; id=cell;
    } else second=min(second,d);
  }
  vec2 split=hash22(id+25.);
  float angle=split.y*3.14159;
  vec2 axis=vec2(cos(angle),sin(angle));
  float cut=dot(local,axis)+.31*(split.x-.25);
  float edge=.205*(second-first);
  if (split.x<.53) {
    edge=min(edge,.41*abs(cut));
    if (cut>0.) id+=31.7;
  }

  // Grey, gritty repair mortar. A narrow dark separation survives on
  // some edges, with a much paler chalky shoulder on the exposed face.
  vec2 colour=hash22(id+5.3);
  float weather=vnoise2(p*6.7);
  float width=max(.004,.004+.021*weather+.012*chip.x+.009*grit.y);
  float dist=edge-width;
  float aa=.0015+.53*fw;
  float mortar=(1.-smoothstep(-aa,aa,dist))*min(1.,2.*width/aa);
  float gap=(1.-smoothstep(.0005,.003+aa,abs(dist)))*min(1.,.007/aa)
           *smoothstep(.26,.61,colour.x+.42*chip.y+.30*grit.x);
  float rim=1.-smoothstep(.002,.014+aa,abs(dist));
  vec3 binder=mix(vec3(.435,.387,.355),vec3(.72,.64,.53),patio)
             *(.88+.21*weather+.47*grit.x+.67*sand);

  // Discontinuous sediment bands change direction from slab to slab.
  vec2 bed=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
  float cloud=fbm2(bed*vec2(3.2,10.)+.29*chip+id)-.47;
  float band=abs(cloud+.065*grit.y+.036*sand-.09);
  float vein=(1.-smoothstep(.006,.026+fw*3.,band))*mid;
  float pore=smoothstep(.28,.46,-grit.x-.48*sand);
  vec3 slab=mix(vec3(.445,.427,.426),vec3(.716,.525,.359),colour.y);
  slab*=mix(.76,1.27,colour.x);
  slab*=1.+.65*cloud+.20*grit.x+.40*sand-.31*pore-.28*vein+.12*rim;
  rough=mix(.74+.13*colour.y+.09*pore,.95,mortar);
  h=(.0027*cloud+.0008*grit.x+.00045*sand-.0009*pore-.0008*vein
    -.0031*mortar-.0015*gap-.0007*rim)*(1.-smoothstep(.023,.062,fw));
  return mix(slab,binder,mortar)*(1.-.53*gap);
}
`,fa=a0(sn.axis.origin,sn.axis.along),bn=(t,o)=>we(fa,t,o),P0=(t,o)=>pt(fa,t,o),V2=30,i3=a0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),Qi=t=>pt(i3,V2,-t),mc=bn(...Qi(0))[0],Ka=[[2,.85],[6.4,.95],[sn.slot,.57],[sn.crossing,.57],[mc,.6]];function Va(t){for(let o=1;o<Ka.length;o++){const[e,s]=Ka[o-1],[r,n]=Ka[o];if(t<=r)return s+(n-s)*Math.max(0,(t-e)/(r-e))}return .6}function l3(t,o){const[e,s]=bn(t,o);return e>=2&&e<mc&&Math.abs(s)<1.15?Va(e):void 0}function h3(t,o){const[e,s]=bn(t,o);return e>=2.2&&e<mc+.35&&Math.abs(s)<(e<=11.45?.78:.69)}function yi(t,o){const[e,s]=bn(t,o);return e<25.6&&Math.abs(s)<2.3}function d3(t,o){const[e,s]=bn(t,o);return e>14&&e<25.7&&s>0&&s<2.25}function f3(t,o){const[e,s]=bn(t,o);return s>0&&s<1.25&&(Math.abs(e-17.48)<.93&&s>.67||Math.abs(e-22.83)<.86&&s>.54)}function tn(t){const o=t.map(e=>e.length);return()=>t.forEach((e,s)=>{e.length=o[s]})}const Rs={x:-170.47,z:63.99,turn:-45,soil:.6};function B2(){const t=$i.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const $2=-.54,mn=t=>t+$2,Ro={x0:-125,x1:36,z0:-86,z1:103},p3={x0:-124,x1:-14,z0:-84,z1:52},u3={x0:-56,x1:36,z0:4,z1:104},[Vr,G1]=Yo.wall.points,w1=Math.hypot(G1[0]-Vr[0],G1[1]-Vr[1]),ln=a0(G1,[G1[0]-Vr[0],G1[1]-Vr[1]]);function co(t,o){return pt(ln,t,-o)}function N1(t,o){const[e,s]=we(ln,t,o);return[e,-s]}const Lc=_1.frame.origin,Dl=_1.frame.toward,Hs=a0(Lc,[Dl[0]-Lc[0],Dl[1]-Lc[1]]);function ms(t,o){return pt(Hs,t,o)}function m3(t,o){return we(Hs,t,o)}const gc=t=>{const o=E2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Ja=E2.mainParkingRing,Br=gc("picasso"),V1=gc("picasso-beach-lane"),Ns=gc("picasso-access"),$r=gc("bolivia"),T1=V1[0],Ur=V1[V1.length-1],Ba=Math.hypot(Ur[0]-T1[0],Ur[1]-T1[1]),$a=a0(T1,[Ur[0]-T1[0],Ur[1]-T1[1]]);function Fn(t,o){return pt($a,t,-o)}function U2(t,o){const[e,s]=we($a,t,o);return[e,-s]}const Qa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],On=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Or=Yo.island.centre,O2=Yo.island.radius,Wl=Math.atan2(-Hs.cz,-Hs.cx),Ll=Math.atan2(-ln.az,-ln.ax),[Rc,Rl]=Yo.centreRow.points,Mi=a0(Rc,[Rl[0]-Rc[0],Rl[1]-Rc[1]]),g3=Math.atan2(Mi.az,Mi.ax),[Cc,Cl]=Yo.southRow.points,v3=a0(Cc,[Cl[0]-Cc[0],Cl[1]-Cc[1]]),H2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,s]=ms(t,.35);return{id:`west-n-${o}`,x:e,z:s,angle:Wl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,s]=ms(t,.35);return{id:`west-s-${o}`,x:e,z:s,angle:Wl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[s,r]=pt(Mi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:s,z:r,angle:g3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ll,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ll,length:3.9,width:1.72,height:1.46,seed:.78}],B1=is.centreRowPalms.items.map(t=>t.at),w3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],x3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],b3=en.parterre.corners,ki=ws.mouth.bollard;function It(t,o){let e=pd(t,o)+$2;const[s,r]=bn(t,o);if(s>=122&&s<=130&&Math.abs(r)<=4){const n=bo((128-s)/5,0,1);e=e+(-.27-e)*n*bo((4-Math.abs(r))/1.5,0,1)}return e}function y3(t,o){const[e,s]=bn(t,o);return!!(e>=123&&e<=143&&Math.abs(s)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(C0(t,o,Ja)||C0(t,o,Qa)||C0(t,o,On)||vn(t,o,Ns)<=5.5||vn(t,o,Br)<=7.5||vn(t,o,V1)<=6.5||vn(t,o,$r)<=6))}function M3(t,o){if(!y3(t,o))return;let e=It(t,o);const[s,r]=N1(t,o);if(s>=-.8&&s<=27){const d=s>=2&&s<=10.2?-2.4:0,h=s>=14?2.6:1.65;r>=d&&r<=h&&(e+=.12*bo((27-s)/2.2,0,1))}const[n,a]=U2(t,o);if(n>=0&&n<=Ba&&a>=-2.95&&a<=-1.65&&(e+=.12),C0(t,o,On)){const[,d]=we(v3,t,o);if(d>=1.95&&d<=3.25)e+=.28*bo((d-1.95)/1.3,0,1);else if(d>3.25){const h=bo((d-3.25)/2.4,0,1);e+=.28*(1-h)+.02*h}}return e}function k3(t,o,e=.28){for(const s of H2){const r=t-s.x,n=o-s.z,a=Math.cos(s.angle),d=Math.sin(s.angle),h=r*a+n*d,p=-r*d+n*a;if(Math.abs(h)<s.length*.5+e&&Math.abs(p)<s.width*.5+e)return!0}return!1}function z3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[s,r]=bn(t,o);s>=122.3&&s<=141.5&&Math.abs(r)<(s<134?.68:1.55)&&(e=!0),!e&&vn(t,o,Ns)<=.85&&(e=!0),!e&&(C0(t,o,Ja)||C0(t,o,Qa))&&(e=!0),!e&&C0(t,o,On)&&(e=!0),!e&&(vn(t,o,$r)<=2.3||vn(t,o,Br)<=2.75)&&(e=!0);const[n,a]=U2(t,o);if(!e&&n>=-1.5&&n<=Ba+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[d,h]=N1(t,o);if(d>=-w1-.25&&d<=.35&&Math.abs(h)<.45)return!1;const[p,m]=m3(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-Or[0],o-Or[1])<O2+.35)return!1;for(const[l,c]of B1)if(Math.hypot(t-l,o-c)<.85)return!1;if(C0(t,o,w3)||C0(t,o,x3)||C0(t,o,b3)||k3(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,v=o-c,i=f*ln.ax+v*ln.az,w=-f*ln.az+v*ln.ax;if(Math.abs(i)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-ki[0],o-ki[1])<.48)}const j1=93.6,x1=j1-pc.end,z0=-.27,b1=-pc.across[0],la=pc.risers.map(t=>j1-t),Ua=71.7,t1=123;function Ra(t,o){return o<b1?z0*la.filter(e=>t>e).length/la.length:z0*bo((t-x1)/pc.end,0,1)}function S3(t,o){const[e,s]=bn(t,o);return e>=Ua&&e<=t1&&Math.abs(s)<=.95?Ra(e,s):e>=94.6&&e<=96.6&&s>=-2&&s<-.95?z0:M3(t,o)}function P3(t,o){const[e,s]=bn(t,o);return e>=64&&e<=t1+.25&&Math.abs(s)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&s>-1.76&&s<0||z3(t,o)}function Fc(t,o){const[e,s]=P0(t,o);return{x:e,z:s}}const A3=[[26,-.45,1.5],[29.7,-.45,1.5]],Ts=a0(Za.center,Za.forward),gs=(t,o)=>pt(Ts,t,o),Y2=(t,o)=>we(Ts,t,o),{beds:I3,openings:_3,doorway:Nc,paving:zi}=ud,Si=[...zi.sections,...A3],e1=Si.slice(1).flatMap(([t,o,e],s)=>{const[r,n,a]=Si[s];return r<t?[{a:r,b:t,l:n,r:o,t:a,s:e}]:[]});function Fl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,s]=Y2(t,o),r=.23;if(e<-7.6||e>Si.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(s)<Za.opening/2-r;const n=e1.find(d=>e<=d.b),a=(e-n.a)/(n.b-n.a);return s>n.l+(n.r-n.l)*a+r&&s<n.t+(n.s-n.t)*a-r}const X2=_3.map(t=>{const[o,e]=t.facade,s=e[0]-o[0],r=e[1]-o[1],n=a0(o,[s,r]);return{...t,frame:n,mid:Math.hypot(s,r)*t.at}}),yo=a0([...T0.origin],[...T0.along]),fo=T0.end,y1=[0,10,18,20.78,22.212226,23.61,29.5,fo],dn=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),Jn=(t,o=0)=>pt(yo,t,o+dn(t)),Vc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(T0.gate-T0.ramp.end)/13.2];function R0(t){const o=Math.max(1,y1.findIndex(e=>e>=t));return Vc[o-1]+(Vc[o]-Vc[o-1])*(t-y1[o-1])/(y1[o]-y1[o-1])}function vc(t,o){const[e,s]=we(yo,t,o);return[e,s-dn(e)]}function E3(t,o){const[e,s]=vc(t,o);if(Math.abs(e-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(s)<=1)return R0(e)}function G3(t,o){const[e,s]=vc(t,o);if(!(e<-.5||e>fo||Math.abs(s)>1.5))return Math.abs(e-22.212226)<.77&&s<-.74?!0:e>=-1e-7&&Math.abs(s)<(e>fo-.45?.61:.77)}const T3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,s])=>[[t,e],[o,e],[o,s],[t,s]].map(([r,n])=>pt(yo,r,n)));function j3(t,o){const[e,s]=we(yo,t,o);return e>11&&e<34.6&&s>-4.2&&s<5.4}const q3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,s,r])=>{const[n,a]=Jn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:n,z:a,yaw:Number(e),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),D3=[{s:11.45,c:-2.34,y:2.29,nx:-yo.ax,nz:-yo.az},{s:26.68,c:1.04,y:2.03,nx:-yo.cx,nz:-yo.cz}].map(({s:t,c:o,y:e,nx:s,nz:r})=>{const[n,a]=pt(yo,t,o);return{x:n,y:e,z:a,nx:s,nz:r,w:.69,text:"CALLE EVA"}}),M1={x0:-186,x1:-117,z0:10,z1:126},W3={x0:-250,x1:-100,z0:-20,z1:140},L3=36.4552,R3=-5.05,[C3,F3]=gs(-1.45,0),[N3,V3]=gs(12,.14),tl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...q3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Fc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Fc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Fc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:C3,z:F3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:N3,z:V3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function B3(t){if(!t)return null;const o=t.toUpperCase();return tl.find(e=>e.id===o)??null}const Ws={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},rr={grain:.019,halo:.032,fringe:0,distort:.103},Nl={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function $3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),s=r=>{const n=t.get(r);return n?Number(n):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Ws?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:s("w"),h:s("h"),debug:t.get("debug")}}const f1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function cr(){const t=new zd(new Uint16Array(4),1,1,1);return t.format=Yi,t.type=dc,t.needsUpdate=!0,t}const f0={uTime:{value:0},uSunDir:{value:new rt(0,1,0)},uSunColor:{value:new me(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new me(.8,.6,.4)},uSkyZenith:{value:new me(.1,.2,.4)},uSkyMid:{value:new me(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new me(1,.5,.2)},uSkyGround:{value:new me(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:cr()},uProbeB:{value:cr()},uProbeC:{value:cr()},uProbeD:{value:cr()},uProbeOrigin:{value:new rt(0,0,0)},uProbeSize:{value:new rt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new hn(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new hn(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new hn(0,0,-100,1))},uGroundBounce:{value:new me(.25,.14,.08)},uSkyWarm:{value:0}},el=new uo;el.setAttribute("position",new E0([-1,-1,0,3,-1,0,-1,3,0],3));el.setAttribute("uv",new E0([0,0,2,0,0,2],2));const U3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",X1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,O3=new Sd(-1,1,1,-1,0,1),Z2=new Xi,ol=new i0(el,void 0);ol.frustumCulled=!1;Z2.add(ol);function Bn(t,o,e={}){return new Zi({vertexShader:U3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function $n(t,o,e){ol.material=o,t.setRenderTarget(e),t.render(Z2,O3)}function ts(t,o,e={}){return new D2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:dc,format:Yi,minFilter:F1,magFilter:F1,depthBuffer:!1,generateMipmaps:!1,...e})}const H3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${X1}
// Depth is read from the nearest pixel, so every position uses that pixel's centre, and a sample that lands on its
// own pixel (length 0) blocks nothing. Otherwise walls seen at a shallow angle shade themselves in dark bars.
vec2 centre(vec2 uv){ vec2 size = vec2(textureSize(tDepth, 0)); return (floor(uv * size + 1e-3) + 0.5) / size; }
vec3 vp(vec2 at){ vec2 uv = centre(at); float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  vec2 uv0 = centre(vUv);
  float d0 = texture2D(tDepth, uv0).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, uv0);
  vec3 P = vp(uv0);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(-P);
  float n1 = ign(gl_FragCoord.xy + uFrame * 5.588);
  float n2 = fract(ign(gl_FragCoord.yx * 1.37) + uFrame * 0.618);
  float radiusUv = uRadius * uProj[1][1] * 0.5 / -P.z;
  vec2 asp = vec2(uRes.y / uRes.x, 1.0);
  float vis = 0.0;
  for (int s = 0; s < 2; s++) {
    float phi = (float(s) + n1) * 3.14159265 / 2.0;
    vec2 om = vec2(cos(phi), sin(phi));
    vec3 dirV = vec3(om, 0.0);
    vec3 ortho = dirV - dot(dirV, V) * V;
    vec3 axis = cross(dirV, V);
    vec3 projN = N - axis * dot(N, axis);
    float projLen = length(projN);
    float sgn = sign(dot(ortho, projN));
    float cosN = clamp(dot(projN, V) / max(projLen, 1e-4), 0.0, 1.0);
    float nn = sgn * acos(cosN);
    float c0 = -1.0, c1 = -1.0;
    for (int t = 0; t < 6; t++) {
      float rr = (float(t) + n2) / 6.0;
      rr = max(rr * rr, 0.01);
      vec2 off = om * radiusUv * rr * asp;
      vec3 S0 = vp(uv0 + off);
      vec3 S1 = vp(uv0 - off);
      vec3 a = S0 - P; float l0 = length(a); float h0 = l0 < 1e-4 ? -1.0 : dot(a / l0, V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = l1 < 1e-4 ? -1.0 : dot(b / l1, V);
      h0 = mix(-1.0, h0, clamp(1.0 - l0 * l0 / (uRadius * uRadius), 0.0, 1.0));
      h1 = mix(-1.0, h1, clamp(1.0 - l1 * l1 / (uRadius * uRadius), 0.0, 1.0));
      c0 = max(c0, h0); c1 = max(c1, h1);
    }
    float hh1 = -acos(clamp(c1, -1.0, 1.0));
    float hh2 = acos(clamp(c0, -1.0, 1.0));
    hh1 = nn + max(hh1 - nn, -1.5707963);
    hh2 = nn + min(hh2 - nn, 1.5707963);
    vis += projLen * (0.25 * (-cos(2.0 * hh1 - nn) + cosN + 2.0 * hh1 * sin(nn)) + 0.25 * (-cos(2.0 * hh2 - nn) + cosN + 2.0 * hh2 * sin(nn)));
  }
  vis /= 2.0;
  gl_FragColor = vec4(vec3(clamp(pow(clamp(vis, 0.0, 1.0), 1.35), 0.0, 1.0)), 1.0);
}`,Y3=`
uniform sampler2D tAO; uniform sampler2D tDepth; uniform vec2 uTexel; uniform mat4 uProjInv;
varying vec2 vUv;
float lin(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return -v.z / v.w; }
void main(){
  float z0 = lin(vUv);
  float s = 0.0, w = 0.0;
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
    vec2 uv = vUv + vec2(float(x), float(y)) * uTexel;
    float z = lin(uv);
    float wt = exp(-abs(z - z0) / (0.08 * z0 + 0.02));
    s += texture2D(tAO, uv).r * wt; w += wt;
  }
  gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0);
}`;class X3{constructor(o,e){Ie(this,"rt");Ie(this,"tmp");Ie(this,"gtao");Ie(this,"blur");Ie(this,"frame",0);this.rt=ts(o,e,{type:bi}),this.tmp=ts(o,e,{type:bi}),this.gtao=Bn(H3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Y0},uProj:{value:new Y0},uRes:{value:new W0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Bn(Y3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new W0(1/o,1/e)},uProjInv:{value:new Y0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,s,r){const n=this.gtao.uniforms;n.tDepth.value=s,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,$n(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),$n(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Z3=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uClamp;
varying vec2 vUv;
vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(uClamp)); }
void main(){
  vec3 a = s(vec2(-2,2)), b = s(vec2(0,2)), c = s(vec2(2,2));
  vec3 d = s(vec2(-2,0)), e = s(vec2(0,0)), f = s(vec2(2,0));
  vec3 g = s(vec2(-2,-2)), h = s(vec2(0,-2)), i = s(vec2(2,-2));
  vec3 j = s(vec2(-1,1)), k = s(vec2(1,1)), l = s(vec2(-1,-1)), m = s(vec2(1,-1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}`,K3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class J3{constructor(o,e){Ie(this,"down",[]);Ie(this,"up",[]);Ie(this,"downMat");Ie(this,"upMat");Ie(this,"levels",5);this.downMat=Bn(Z3,{tSrc:{value:null},uTexel:{value:new W0},uClamp:{value:40}}),this.upMat=Bn(K3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new W0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const r=Math.pow(2,s+1);this.down.push(ts(o/r,e/r)),this.up.push(ts(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,s,r){let n=e,a=s,d=r;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/a,1/d),$n(o,this.downMat,this.down[g]),n=this.down[g].texture,a=this.down[g].width,d=this.down[g].height;let h=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=h,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/m),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,$n(o,this.upMat,this.up[g]),h=this.up[g].texture,p=this.up[g].width,m=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Q3=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${X1}
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  // the sky dome writes a zero G-buffer (no roughness): it must never be darkened by AO or tinted by SSR
  float isSky = 1.0 - step(0.01, g.b);
  if (uAO > 0.0 && isSky < 0.5) {
    float ao = texture2D(tAO, vUv).r;
    // sunlit pixels keep their direct light; AO bites into the indirect-lit ones
    float sun = clamp(g.a, 0.0, 1.0);
    ao = mix(ao, 1.0, sun * 0.8);
    c *= mix(1.0, ao, uAO);
  }
  if (uSSR > 0.0 && isSky < 0.5) {
    vec4 s = texture2D(tSSR, vUv);
    float r = g.b;
    float nv = 0.55;
    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    // mirror-smooth water gets a strong reflection of the sunlit houses
    float mirror = 1.0 - smoothstep(0.03, 0.09, r);
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR * (1.0 + 2.6 * mirror);
  }
  float dep = 1.0;
  if (uShaft > 0.0 || uHazeCol.a > 0.0 || uLocalDaylight) dep = texture2D(tDepth, vUv).r;
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
    float z = dep >= 0.99999 ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
    vec2 st = vUv * uShaftRes - 0.5;
    vec2 b0 = floor(st);
    vec2 f = st - b0;
    vec3 acc = vec3(0.0); float wsum = 0.0;
    vec3 near = vec3(0.0); float best = 1e9;
    // 4x4 gaussian footprint: also dissolves the per-pixel ray-march jitter (no checker pattern at low ray resolution)
    for (int j = -1; j < 3; j++) for (int i = -1; i < 3; i++) {
      vec2 o = vec2(float(i), float(j));
      vec4 tp = texture2D(tShaft, (b0 + o + 0.5) / uShaftRes);
      vec2 dd = o - f;
      float wb = exp(-dot(dd, dd) * 1.5);
      float dz = abs(tp.a - z) / max(z * 0.06, 0.05);
      float w = wb / (1.0 + dz * dz * 8.0) + 1e-5 * wb;
      acc += tp.rgb * w; wsum += w;
      if (dz < best) { best = dz; near = tp.rgb; }
    }
    vec3 sh = wsum > 1e-3 ? acc / wsum : near;
    // foliage (roughness flag > 1.5) keeps its solid dark-green mass: beam scatter is cut over leaves and over the
    // gaps between them (3x3 dilated mask), so a backlit shrub never reads as a pale see-through ghost
    float fol = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) fol += step(1.5, texture2D(tG, vUv + vec2(float(i), float(j)) * 1.5 / uGRes).b);
    fol = smoothstep(0.0, 4.0, fol);
    c += sh * uShaft * (1.0 - 0.85 * fol);
  }
  // warm golden aerial perspective toward the distant backdrop (open golden-hour views only)
  if (uHazeCol.a > 0.0 && isSky < 0.5) {
    float z2 = -perspectiveDepthToViewZ(dep, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  // IMG_2196 / 2286 / 2540. Anchor the provisional daylight footprint to
  // actual surfaces. Carry it in spare alpha, leaving metered HDR untouched.
  float weight = 1.0;
  if (uLocalDaylight) {
    weight = 0.0;
    if (isSky < 0.5 && dep > 0.0 && dep < 0.99999) {
      vec4 h = uClipToCourt * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
      if (h.w > 1e-6) {
        // In the ramp frame the opening reaches the sign wall (+6.8 m)
        // and the recessed garden facade (+8.6 m across). Keep the
        // original shoulder on the approach and round the far corners.
        vec3 site = h.xyz / h.w;
        vec2 ramp = vec2(-0.85866534, 0.51253667);
        vec2 lane = vec2(dot(site.xz, ramp), dot(site.xz, vec2(-ramp.y, ramp.x)));
        // Above the west lawn the sun also reaches the set-back upper
        // storey, while the lane behind the plaques stays shaded at grade.
        float west = smoothstep(0.85, 3.25, site.y) * (1.0 - smoothstep(0.5, 4.5, lane.y));
        vec2 nearest = clamp(lane, vec2(0.0, -2.2), vec2(3.9 + 4.9 * west, 5.65));
        weight = 1.0 - smoothstep(3.1, 7.0, length(lane - nearest));
      }
    }
  }
  gl_FragColor = vec4(c, weight);
}`,t5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${X1}
vec3 neutral(vec3 color){
  const float startCompression = 0.8 - 0.04; const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
// AgX (Blender / Filament) with a punchy golden-hour look: darker midpoint, crushed toe, warm shoulder.
vec3 agxCurve(vec3 x){ vec3 x2 = x * x; vec3 x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 filmic(vec3 color){
  const mat3 toRec = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromRec = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const float minEv = -12.47393; const float maxEv = 4.026069;
  color = inset * (toRec * color);
  color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  color = agxCurve(color);
  // look: slope / power / saturation (punchy), applied in the sigmoid's display space
  color = pow(max(color, 0.0), vec3(1.2));
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = l + 1.28 * (color - l);
  color = outset * color;
  color = pow(max(color, 0.0), vec3(2.2));
  return clamp(fromRec * color, 0.0, 1.0);
}
vec3 oetf(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
// the bloom pyramid sums five levels (about 3.7x the image): normalise it so glow is energy-conserving
const float BLOOM_NORM = 1.0 / 3.7;
vec3 fetch(vec2 uv, float e){
  vec3 c = texture2D(tHdr, uv).rgb;
  vec3 b = texture2D(tBloom, uv).rgb * BLOOM_NORM;
  return c * e + b * e * uBloomAmt;
}
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float aspect = uRes.x / uRes.y;
  vec2 pa = vec2(p.x * aspect, p.y);
  float r2 = dot(pa, pa) / (aspect * aspect + 1.0);
  // inverse radial distortion: the corners are pulled in, the centre stays sharp
  float k = uDistort * uBodycam;
  // scaled so the corners still sample inside the frame (no clamped smear at the edges)
  vec2 q = p * (1.0 + k * r2) / (1.0 + k);
  vec2 uv = q * 0.5 + 0.5;
  float meter = texture2D(tExp, vec2(0.5)).r;
  float e = meter * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  // no lateral colour: chromatic fringing put red/orange edges on the lantern irons and the arch, so it is off
  vec4 hdr = texture2D(tHdr, uv);
  vec3 raw = hdr.rgb;
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 col = raw * e + blm * uBloomAmt;
  // sharpen on luminance (CAS-like)
  vec2 t = 1.0 / uRes;
  vec3 n1 = fetch(uv + vec2(t.x, 0.0), e), n2 = fetch(uv - vec2(t.x, 0.0), e), n3 = fetch(uv + vec2(0.0, t.y), e), n4 = fetch(uv - vec2(0.0, t.y), e);
  vec3 avg = (n1 + n2 + n3 + n4) * 0.25;
  float lc = luma(min(col, vec3(4.0))); float la = luma(min(avg, vec3(4.0)));
  float amt = uSharp * 0.45 * (1.0 - smoothstep(0.5, 2.5, lc));
  // clamp the overshoot so high-contrast silhouettes get no bright/dark halo
  float lmin = min(min(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), min(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float lmax = max(max(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), max(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float ls = clamp(lc + (lc - la) * amt, min(lmin, lc), max(lmax, lc));
  col *= ls / max(lc, 1e-4);
  // veiling glare only from genuine highlights (soft knee), so shade and the air between beams stay clean
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = raw * e + knee * uHalo * 9.0;
    col = mix(col, rawSky, skyW);
  }
  // sun disc occlusion test on the HDR (the disc is far brighter than anything else), then glow, starburst and ghosts
  if (uSunUV.z > 0.5 && uFlare > 0.0) {
    float vis = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec3 sc = texture2D(tHdr, uSunUV.xy + vec2(float(i), float(j)) * vec2(0.0022 / aspect, 0.0022)).rgb;
      vis += smoothstep(6.0, 14.0, luma(sc));
    }
    vis /= 25.0;
    if (vis > 0.001) {
      vec2 d = (uv - uSunUV.xy) * vec2(aspect, 1.0);
      float r = length(d);
      float ang = atan(d.y, d.x);
      float rays = pow(abs(cos(ang * 3.0 + 0.3)), 90.0) * 0.8 + pow(abs(cos(ang * 3.0 + 1.35)), 140.0) * 0.45 + pow(abs(cos(ang * 17.0 + 1.3)), 30.0) * 0.08;
      vec3 sunc = uSunCol;
      vec3 f = sunc * (exp(-r * 40.0) * 3.0 + exp(-r * 10.0) * 0.5 + rays * exp(-r * 9.0) * 0.55);
      // ghosts along the line through the frame centre
      vec2 axis = (vec2(0.5) - uSunUV.xy);
      for (int k = 0; k < 4; k++) {
        float fk = float(k);
        float tpos = 0.55 + fk * 0.42;
        vec2 gp = uSunUV.xy + axis * tpos * 2.0 * (0.5 + 0.25 * fk);
        float gr = length((uv - gp) * vec2(aspect, 1.0));
        float size = 0.025 + 0.03 * fract(fk * 0.37 + 0.2);
        // thin tinted rings only (no filled white discs), faded out before they reach the frame edge
        float ring = smoothstep(size, size * 0.75, gr) * smoothstep(size * 0.45, size * 0.85, gr);
        float inFrame = smoothstep(0.02, 0.12, min(min(gp.x, 1.0 - gp.x), min(gp.y, 1.0 - gp.y)));
        vec3 tint = mix(vec3(1.0, 0.55, 0.25), vec3(0.55, 0.62, 0.45), fract(fk * 0.61));
        f += tint * ring * 0.03 * inFrame;
      }
      col += f * vis * uFlare * e * 0.6;
    }
  }
  // art-directed glare where low sun strikes the brightest stonework (e.g. the sunlit arch): a small warm starburst,
  // gated by the exposed brightness at its source so it vanishes when the spot is shaded or occluded
  if (uGlare.z > 0.0) {
    vec2 gd = (uv - uGlare.xy) * vec2(aspect, 1.0);
    float gr = length(gd);
    float ga = atan(gd.y, gd.x);
    vec3 src = vec3(0.0);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) src += texture2D(tHdr, uGlare.xy + vec2(float(i), float(j)) * 0.006).rgb;
    float gate = smoothstep(0.35, 1.2, luma(src / 9.0) * e);
    float rays = pow(abs(cos(ga * 3.0 + 0.45)), 70.0) * 0.9 + pow(abs(cos(ga * 3.0 + 1.5)), 130.0) * 0.55 + pow(abs(cos(ga * 13.0 + 0.7)), 26.0) * 0.1;
    vec3 gc = uSunCol * vec3(1.0, 0.82, 0.55);
    vec3 gf = gc * (exp(-gr * 60.0) * 1.4 + exp(-gr * 13.0) * 0.22 + rays * exp(-gr * 6.5) * (0.35 + 0.65 * exp(-gr * 20.0)));
    col += gf * gate * uGlare.z * e;
  }
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.15 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  // Provisional clear midday sky exposure is constant along the walk.
  // Never infer the sky's brightness from the eye or a far-plane position.
  float court = uCourt * mix(clamp(hdr.a, 0.0, 1.0), 0.82, skyW);
  if (court > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, court) * exp2(1.55 * court * sunlit);
  }
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  vec3 skyIn = col;
  // split tone (same for every view): cool, deep shadows; warm golden highlights
  float scene = 1.0 - skyW;
  // (a golden-hour open view keeps its shade warm-brown with only a hint of sky blue)
  vec3 shadeTint = mix(vec3(0.88, 0.96, 1.1), vec3(1.12, 0.95, 0.84), uWarm);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, mix(0.18, 0.3, uWarm), lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), mix(vec3(1.08, 1.0, 0.86), vec3(1.16, 0.99, 0.76), uWarm), smoothstep(0.25, 2.2, lm)), scene);
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  // the open sky is tone-mapped hue-preserving (no AgX hue skew, no grade tint), so amber stays amber and azure stays azure
  if (skyW > 0.0) {
    float m = max(skyIn.r, max(skyIn.g, skyIn.b));
    float mm = 1.0 - exp(-m * 1.25);
    vec3 sk = skyIn * (mm / max(m, 1e-4));
    // only the sun disc itself burns to white
    sk = mix(sk, vec3(mm), smoothstep(4.0, 14.0, m) * 0.6);
    // linear display values: the oetf below lifts them, so pre-darken a touch to keep the zenith a deep cobalt
    sk = pow(sk, vec3(1.18));
    mapped = mix(mapped, sk, skyW);
  }
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  outc *= mix(fall, 1.0, court);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,e5=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
float lu(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){
  vec2 px = 1.0 / uRes;
  vec3 rgbM = texture2D(tSrc, vUv).rgb;
  vec3 rgbNW = texture2D(tSrc, vUv + vec2(-1.0, -1.0) * px).rgb;
  vec3 rgbNE = texture2D(tSrc, vUv + vec2(1.0, -1.0) * px).rgb;
  vec3 rgbSW = texture2D(tSrc, vUv + vec2(-1.0, 1.0) * px).rgb;
  vec3 rgbSE = texture2D(tSrc, vUv + vec2(1.0, 1.0) * px).rgb;
  float lM = lu(rgbM), lNW = lu(rgbNW), lNE = lu(rgbNE), lSW = lu(rgbSW), lSE = lu(rgbSE);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { gl_FragColor = vec4(rgbM, 1.0); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float red = max((lNW + lNE + lSW + lSE) * 0.25 * 0.125, 1.0 / 128.0);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * px;
  vec3 a = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tSrc, vUv + dir * -0.5).rgb + texture2D(tSrc, vUv + dir * 0.5).rgb);
  float lb = lu(b);
  gl_FragColor = vec4((lb < lMin || lb > lMax) ? a : b, 1.0);
}`;class o5{constructor(o,e){Ie(this,"merged");Ie(this,"ldr");Ie(this,"fxaa");Ie(this,"merge");Ie(this,"comp");this.merged=ts(o,e,{generateMipmaps:!0,minFilter:Ad}),this.ldr=ts(o,e,{type:bi}),this.fxaa=Bn(e5,{tSrc:{value:null},uRes:{value:new W0(o,e)}}),this.merge=Bn(Q3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new Y0},uShaftRes:{value:new W0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new hn(0,0,0,0)},uGRes:{value:new W0(o,e)}}),this.comp=Bn(t5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new W0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:rr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:rr.halo},uFringe:{value:rr.fringe},uDistort:{value:rr.distort},uAutoExp:{value:1},uSunUV:{value:new rt},uSunCol:{value:new me},uFlare:{value:1},uGlare:{value:new rt},uWarm:f0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,s,r){this.merge.uniforms.uHazeCol.value.set(o,e,s,r)}mergeInputs(o,e,s,r,n,a,d,h,p,m=!1){const g=this.merge.uniforms;g.tDepth.value=d??null,g.uLocalDaylight.value=!!(m&&d&&(h!=null&&h.isPerspectiveCamera)&&!(h instanceof Pd)&&!o.xr.isPresenting),h&&g.uLocalDaylight.value&&g.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(h.matrixWorld).multiply(h.projectionMatrixInverse),h&&(g.uNear.value=h.near,g.uFar.value=h.far),p&&g.uShaftRes.value.copy(p),g.tColor.value=e,g.tG.value=s,g.tAO.value=r,g.tShaft.value=n,g.tSSR.value=a,g.uAO.value=r?1:0,g.uShaft.value=n?1:0,g.uSSR.value=a?1:0,$n(o,this.merge,this.merged)}finish(o,e,s,r,n){const a=this.comp.uniforms;a.uSunUV.value.copy(n.sunUV),a.uSunCol.value.copy(n.sunCol),a.uFlare.value=n.flare,n.glare?a.uGlare.value.copy(n.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=s,a.tExp.value=r,a.tG.value=n.gbuf,a.uCourt.value=n.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=n.ev,a.uBodycam.value=n.bodycam,a.uSharp.value=n.sharp,a.uGrain.value=n.grain,a.uTime.value=n.time,a.uTone.value=n.tone,a.uAutoExp.value=n.auto?1:0,$n(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,$n(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const n5=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tPrev; uniform float uDt; uniform float uFirst; uniform float uKey; uniform vec2 uSize;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  float lod = max(log2(max(uSize.x, uSize.y) / 64.0), 0.0);
  float sum = 0.0, wsum = 0.0;
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 uv = (vec2(float(x), float(y)) + 0.5) / vec2(16.0, 9.0);
    vec2 q = uv - 0.5;
    float w = exp(-dot(q, q) * 5.0);
    vec3 c = textureLod(tColor, uv, lod).rgb;
    float l = min(luma(c), 5.0);
    // highlights count a little more so a bright sun-lit wall holds the exposure down
    // highlights weigh much more so sunlit patches hold the exposure and the shade falls deep
    float hw = 1.0 + 3.0 * smoothstep(0.6, 4.0, l);
    // the open sky barely moves the iris: expose for the place, let the sky glow
    float sky = 1.0 - step(0.01, textureLod(tG, uv, 0.0).b);
    hw *= mix(1.0, 0.2, sky);
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;class s5{constructor(){Ie(this,"a",ts(1,1));Ie(this,"b",ts(1,1));Ie(this,"mat");Ie(this,"first",1);this.mat=Bn(n5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new W0(1,1)}})}get texture(){return this.a.texture}render(o,e,s,r,n,a){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=a,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(n,.1),d.uFirst.value=this.first,d.uSize.value.set(s,r),this.first=0,$n(o,this.mat,this.b);const h=this.a;this.a=this.b,this.b=h}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const no={segments:24,rectangles:8,mats:4,air:4};function o1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Aa(t){return{value:Array.from({length:t},()=>new hn(0,0,0,0))}}function ir(t,o){const e=new Map;for(const s of t){if(!s.id||e.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);e.set(s.id,s)}return e}function a5(t){const o=ir(t,"section"),e=new Map;let s=0,r=0,n=0;for(const w of o.values()){e.set(w.id,ir(w.lanes,w.id+" lane")),ir(w.rectangles,w.id+" rectangle"),ir(w.mats,w.id+" mat");for(const x of w.lanes){if(x.pts.length<2)throw Error(`Empty lane ${w.id}/${x.id}`);s+=x.pts.length-1}r+=w.rectangles.length,n+=w.mats.length}o1("lane segments",s,no.segments),o1("rectangles",r,no.rectangles),o1("mats",n,no.mats);const a=Aa(no.segments),d=Aa(no.segments),h=Aa(no.rectangles),p=Aa(no.rectangles),m=Aa(no.rectangles),g=Aa(no.mats),l={value:new hn(0,0,0,0)};let c=0,f=0,v=0;for(const w of o.values()){const x=e.get(w.id);for(const y of[...x.keys()].sort()){const k=x.get(y);let z=0;for(let S=1;S<k.pts.length;S++){const[u,M]=k.pts[S-1],[P,A]=k.pts[S],E=Math.hypot(P-u,A-M);if(!(E>0&&Number.isFinite(E)&&k.hw>0))throw Error(`Invalid segment ${w.id}/${y}/${S-1}`);a.value[c].set(u,M,P,A),d.value[c++].set(k.hw,k.front,z,k.kind),z+=E}}for(const y of w.rectangles)h.value[f].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),p.value[f].set(y.a0,y.a1,y.c0,y.c1),m.value[f++].set(y.kind,y.y,0,0);for(const y of w.mats)g.value[v].set(y.x,y.z,y.along,y.angle),l.value.setComponent(v++,y.across)}function i(w,x,y){var z,S;const k=(S=(z=e.get(w))==null?void 0:z.get(x))==null?void 0:S.pts;if(!(k!=null&&k[y])||!k[y+1])throw Error(`Missing paving axis ${w}/${x}/${y}`);return{value:new hn(...k[y],...k[y+1])}}return{segment:i,uniforms:{uLaneA:a,uLaneB:d,uRectA:h,uRectB:p,uRectC:m,uMatA:g,uMatAcross:l}}}const r5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${no.air}]; uniform vec4 uAirB[${no.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${X1}
float sh21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float sn2(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sh21(i), sh21(i + vec2(1,0)), f.x), mix(sh21(i + vec2(0,1)), sh21(i + vec2(1,1)), f.x), f.y); }
// dust filaments stretched along the sun direction: constant along each light ray, so the lit volume breaks into
// distinct crisp diagonal beams with clean dark air between them (Afterlight's look) instead of a uniform milky wedge
vec3 g_T; vec3 g_B;
float streaks(vec3 p){
  vec2 q = vec2(dot(p, g_T), dot(p, g_B));
  float drift = uTime * 0.02;
  float a = sn2(q * 2.6 + vec2(drift, 0.0));
  float b = sn2(q * 6.1 + vec2(3.1, -drift * 1.7));
  float n = a * 0.7 + b * 0.3;
  return 0.008 + 5.0 * smoothstep(0.565, 0.735, n);
}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < ${no.air}; i++) {
    vec2 q = p.xz - uAirA[i].xy;
    float a = dot(q, uAirB[i].xy);
    float c = dot(q, vec2(-uAirB[i].y, uAirB[i].x));
    float inside = step(abs(a), uAirA[i].z) * step(abs(c), uAirA[i].w) * step(p.y, uAirB[i].w) * step(0.0, p.y);
    d += inside * uAirB[i].z;
  }
  return d;
}
/** Ray span [t0, t1] through the union of the dusty air boxes (t0 > t1 when the ray misses them all). */
vec2 airSpan(vec3 o, vec3 d){
  float t0 = 1e9, t1 = -1e9;
  for (int i = 0; i < ${no.air}; i++) {
    if (uAirB[i].z <= 0.0) continue;
    vec2 ax = uAirB[i].xy; vec2 bx = vec2(-ax.y, ax.x);
    vec2 q = o.xz - uAirA[i].xy;
    vec3 lo = vec3(dot(q, ax), o.y, dot(q, bx));
    vec3 ld = vec3(dot(d.xz, ax), d.y, dot(d.xz, bx));
    vec3 lo3 = vec3(-uAirA[i].z, 0.0, -uAirA[i].w);
    vec3 hi3 = vec3(uAirA[i].z, uAirB[i].w, uAirA[i].w);
    vec3 inv = 1.0 / (ld + vec3(1e-6));
    vec3 ta = (lo3 - lo) * inv; vec3 tb = (hi3 - lo) * inv;
    vec3 tmn = min(ta, tb); vec3 tmx = max(ta, tb);
    float n = max(max(tmn.x, tmn.y), tmn.z);
    float f = min(min(tmx.x, tmx.y), tmx.z);
    if (f > max(n, 0.0)) { t0 = min(t0, max(n, 0.0)); t1 = max(t1, f); }
  }
  return vec2(t0, t1);
}
float sunLit(vec3 p){
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) return step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  return 1.0;
}
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  bool skyPx = dep >= 0.99999;
  if (skyPx) len = 20.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  g_T = normalize(cross(uSunDir, abs(uSunDir.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  g_B = cross(g_T, uSunDir);
  // a moderate forward lobe: beams stay visible from the side and the sun itself does not bloom into a fog ball
  float g = 0.5;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.55);
  float sum = 0.0;
  // 1. most of the samples go into the dusty air boxes (passages, court, pergola): short steps give hard-edged beams
  vec2 sp = airSpan(uCam, dir);
  sp.y = min(sp.y, len);
  const int NA = STEPS * 3 / 4;
  const int NH = STEPS - NA;
  if (skyPx) sp = vec2(1e9, -1e9);
  if (sp.y > sp.x) {
    float sl = (sp.y - sp.x) / float(NA);
    for (int i = 0; i < NA; i++) {
      float t = sp.x + (float(i) + jit) * sl;
      vec3 p = uCam + dir * t;
      float lit = sunLit(p);
      // near-field ramp: no scatter right on the lens, so foreground props and foliage are never fogged over
      float nearF = smoothstep(0.5, 2.6, t);
      if (lit > 0.0) sum += lit * nearF * (airDensity(p) * streaks(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
    }
  }
  // 2. a thin aerial haze along the rest of the ray
  float stepLen = len / float(NH);
  for (int i = 0; i < NH; i++) {
    float t = (float(i) + jit) * stepLen;
    if (t > sp.x && t < sp.y) continue;
    vec3 p = uCam + dir * t;
    sum += sunLit(p) * uHaze * exp(-max(p.y, 0.0) * 0.22) * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  // alpha carries the view depth so the merge can upsample depth-aware (no beam light bleeding over near silhouettes)
  float vz = skyPx ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
  gl_FragColor = vec4(col, vz);
}`;class c5{constructor(o,e,s,r){Ie(this,"rt");Ie(this,"mat");Ie(this,"frame",0);Ie(this,"invVP",new Y0);o1("shaft air boxes",r.length,no.air),this.rt=ts(o,e);const n=Array.from({length:no.air},()=>new hn),a=Array.from({length:no.air},()=>new hn);r.forEach((d,h)=>{n[h].set(d.cx,d.cz,d.halfLen,d.halfWidth),a[h].set(d.ax,d.az,d.density,d.height)}),this.mat=Bn(r5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Y0},uCam:{value:new rt},uSunDir:{value:new rt},uSunColor:{value:new me},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:a}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n,a){const d=r.shadow.map;if(!d)return!1;const h=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),h.tDepth.value=s,h.tShadow.value=d.texture,h.uShadowMat.value.copy(r.shadow.matrix),h.uCam.value.copy(e.position),h.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),h.uSunColor.value.copy(n),h.uFrame.value=this.frame++%32,h.uTime.value=performance.now()/1e3,h.uNear.value=e.near,h.uFar.value=e.far,h.uGain.value=a,h.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,$n(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const i5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${X1}
vec3 vpAt(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 g = texture2D(tG, vUv);
  float rough = g.b;
  if (dep >= 0.99999 || rough > 0.45 || (g.x == 0.0 && g.y == 0.0 && g.a == 0.0)) { gl_FragColor = vec4(0.0); return; }
  vec3 P = vpAt(vUv);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(P);
  vec3 R = reflect(V, N);
  if (R.z > 0.2) { gl_FragColor = vec4(0.0); return; }
  float jit = ign(gl_FragCoord.xy + uFrame * 3.1);
  float dist = 0.0;
  float stepL = 0.12;
  vec3 prev = P;
  float prevDist = 0.0;
  vec2 hitUv = vec2(0.0);
  float conf = 0.0;
  for (int i = 0; i < SSR_STEPS; i++) {
    dist += stepL * (0.6 + jit * 0.8);
    stepL *= 1.13;
    vec3 Q = P + R * dist;
    vec4 c = uProj * vec4(Q, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || Q.z > -0.05) break;
    float sd = texture2D(tDepth, uv).r;
    if (sd >= 0.99999) { prev = Q; prevDist = dist; continue; }
    vec4 sv = uProjInv * vec4(uv * 2.0 - 1.0, sd * 2.0 - 1.0, 1.0);
    float sz = sv.z / sv.w;
    float diff = sz - Q.z; // positive when the ray is behind the surface
    float thick = 0.25 + dist * 0.06;
    if (diff > 0.0 && diff < thick) {
      float lo = prevDist, hi = dist;
      for (int k = 0; k < 4; k++) {
        float mid = 0.5 * (lo + hi);
        vec3 M = P + R * mid;
        vec4 mc = uProj * vec4(M, 1.0);
        vec2 muv = mc.xy / mc.w * 0.5 + 0.5;
        float md = texture2D(tDepth, muv).r;
        vec4 mv = uProjInv * vec4(muv * 2.0 - 1.0, md * 2.0 - 1.0, 1.0);
        if (mv.z / mv.w - M.z > 0.0) hi = mid; else lo = mid;
      }
      vec3 H = P + R * hi;
      vec4 hc = uProj * vec4(H, 1.0);
      hitUv = hc.xy / hc.w * 0.5 + 0.5;
      vec2 e = min(hitUv, 1.0 - hitUv);
      conf = smoothstep(0.0, 0.08, min(e.x, e.y)) * (1.0 - smoothstep(0.0, 22.0, hi));
      break;
    }
    prev = Q; prevDist = dist;
  }
  if (conf <= 0.0) { gl_FragColor = vec4(0.0); return; }
  gl_FragColor = vec4(min(texture2D(tColor, hitUv).rgb, vec3(24.0)), conf);
}`;class l5{constructor(o,e,s){Ie(this,"rt");Ie(this,"mat");Ie(this,"frame",0);this.rt=ts(o,e),this.mat=Bn(i5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Y0},uProjInv:{value:new Y0},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n){const a=this.mat.uniforms;a.tColor.value=s,a.tDepth.value=r,a.tG.value=n,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,$n(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const h5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class d5{constructor(o,e){Ie(this,"renderer");Ie(this,"sceneRT");Ie(this,"width",2);Ie(this,"height",2);Ie(this,"preset",Ws.balanced);Ie(this,"caps");Ie(this,"ao",null);Ie(this,"shafts",null);Ie(this,"ssr",null);Ie(this,"bloom");Ie(this,"exposure",new s5);Ie(this,"comp");Ie(this,"debugMat",Bn(h5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ie(this,"airs",[]);Ie(this,"sun",null);Ie(this,"sunColor",new me(1,1,1));Ie(this,"shaftGain",1);Ie(this,"flare",1);Ie(this,"glareWorld",null);Ie(this,"glareAmt",0);Ie(this,"glareV",new rt);Ie(this,"hazeDensity",.03);Ie(this,"hazeScale",1.1);Ie(this,"preRender",[]);Ie(this,"debug",null);Ie(this,"fixedExposure",null);Ie(this,"viewEV",0);Ie(this,"sunUV",new rt);Ie(this,"sunTmp",new rt);Ie(this,"camera",null);Ie(this,"shaftResV",new W0(1,1));this.settings=e;const s=new Id({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=_d,s.outputColorSpace=Ed,s.shadowMap.enabled=!0,s.shadowMap.type=Gd,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const r=s.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=f0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,s,r=1){let n=o*s,a=e*s;const d=this.preset.maxPixels,h=Math.min(1,Math.sqrt(d/(n*a)))*r;n=Math.max(2,Math.round(n*h)),a=Math.max(2,Math.round(a*h)),!(n===this.width&&a===this.height&&this.sceneRT)&&(this.width=n,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1),this.build())}build(){var p,m,g,l;const o=this.width,e=this.height,s=this.preset,r=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const n=new Td(o,e);n.type=jd,this.sceneRT=new D2(o,e,{type:dc,format:Yi,count:2,samples:r,minFilter:F1,magFilter:F1,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((m=this.ao)==null||m.dispose(),this.ao=null,s.gtao!=="off"){const[c,f]=a(s.gtao==="half"?.5:1);this.ao=new X3(c,f)}(g=this.shafts)==null||g.dispose();const[d,h]=a(s.rayScale);if(this.shafts=new c5(d,h,s.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,s.ssr!=="off"){const[c,f]=a(s.ssr==="half"?.5:1);this.ssr=new l5(c,f,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new J3(o,e),this.comp?this.comp.resize(o,e):this.comp=new o5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,s){const r=this.renderer,n=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,f0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let p=null;this.ao&&n.ao&&(this.ao.render(r,e,a,h),p=this.ao.rt.texture);let m=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let g=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,d,a,h),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,d,h,p,m,g,a,e,this.shaftRes(),this.courtEnabled(n)),this.finishFrom(this.comp.merged.texture,s,n),r.setRenderTarget(null)}finishFrom(o,e,s){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let a=o;n.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=a,$n(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new rt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),d=new rt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(d)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(s),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:e.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const s=this.renderer,r=this.settings();for(const g of this.preRender)g(s,o,e);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const n=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let h=null;this.ao&&r.ao&&(this.ao.render(s,e,n,d),h=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,e,n,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let m=null;return this.ssr&&r.reflections&&(this.ssr.render(s,e,a,n,d),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,a,d,h,p,m,n,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Hn=Math.PI/180;function f5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Hn,d=(n+1.915*Math.sin(a)+.02*Math.sin(2*a))*Hn,h=(23.439-4e-7*r)*Hn,p=Math.asin(Math.sin(h)*Math.sin(d)),m=Math.atan2(Math.cos(h)*Math.sin(d),Math.cos(d)),l=((280.46061837+360.98564736629*r)%360+e)*Hn-m,c=o*Hn,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l),v=Math.asin(f),i=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:v/Hn,azimuth:(i/Hn%360+360)%360}}function p5(t){const o=t.elevation*Hn,e=t.azimuth*Hn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function u5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Hn)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const m5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Oa={el:NaN,az:NaN},Cs={el:NaN,az:NaN};function Vl(t){const o=m5[t],e=f5(new Date(o.when),L3,R3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Cs.el)&&Number.isFinite(Cs.az)&&(e.elevation=Cs.el,e.azimuth=Cs.az),Number.isFinite(Oa.el)&&(e.elevation=Oa.el),Number.isFinite(Oa.az)&&(e.azimuth=Oa.az);const s=p5(e),r=new rt(s[0],s[1],s[2]).normalize(),n=u5(t==="golden"?Math.min(e.elevation,f0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new me(n[0],n[1],n[2]);return f0.uSunDir.value.copy(r),f0.uSunColor.value.copy(a),f0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),f0.uSkyHorizon.value.setRGB(...o.horizon),f0.uSkyMid.value.setRGB(...o.mid),f0.uSkyZenith.value.setRGB(...o.zenith),f0.uSkyGlow.value.setRGB(...o.glow),f0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const g5=`
uniform float uSkyWarm;
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyMid; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  // three stops so the amber horizon passes through a luminous pale band into clear azure (never a grey-purple blend)
  vec2 sxz = normalize(uSunDir.xz + 1e-4);
  vec2 dxz = normalize(d.xz + 1e-4);
  float toward = dot(sxz, dxz) * 0.5 + 0.5;
  // away from the sun the horizon is a softer peach-gold; toward it a glowing amber. Never pink.
  vec3 hor = mix(uSkyHorizon * vec3(1.05, 1.08, 1.0), uSkyHorizon * 1.12, toward);
  // true golden hour: the whole horizon glows amber-orange, even away from the sun
  hor = mix(hor, uSkyHorizon * vec3(1.15, 0.98, 0.82), uSkyWarm * (1.0 - toward) * 0.8);
  // pale gold band just above the horizon: orange -> gold -> cyan-azure passes through no grey/lavender blend
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * uSkyWarm, up) * (1.0 - 0.35 * uSkyWarm));
  col = mix(col, uSkyMid, smoothstep(0.04 + 0.1 * uSkyWarm, 0.3 + 0.12 * uSkyWarm, up));
  col = mix(col, uSkyZenith, smoothstep(0.22 - 0.04 * uSkyWarm, 0.9 - 0.25 * uSkyWarm, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,v5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Bl=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${g5}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ridge(float a){
  float s = 0.0; float amp = 1.0;
  for(int i=0;i<4;i++){ float f = pow(2.0, float(i)) * 3.0; s += amp * (sin(a*f + h1(float(i))*6.28) * 0.5 + 0.5); amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyRad(d) * uSkyGain;
  #ifdef MRT
    // the open sky keeps a luminous, saturated blue on screen however hard the iris closes for a sunlit floor
    float ev = max(texture2D(uExpTex, vec2(0.5)).r, 1e-3);
    float zl = luma(uSkyZenith * uSkyGain);
    col *= clamp(0.42 / (ev * zl), 0.85, 1.35);
  #endif
  float mu = dot(d, uSunDir);
  #ifdef DISC
    float disc = smoothstep(0.99996, 0.999985, mu);
    col += uSunColor * (disc * uDisc + pow(max(mu, 0.0), 900.0) * 3.0);
  #endif
  #ifdef ENVCOOL
    // the light that fills the shade comes mostly from the open blue sky: cool and desaturate the capture
    float el0 = luma(col);
    col = mix(col, vec3(el0) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * uSkyWarm));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), uSkyWarm);
  #endif
  #ifdef MOUNTAINS
    float az = atan(d.x, -d.z);
    float r = 0.018 + 0.055 * ridge(az) * (0.4 + 0.6 * smoothstep(-1.0, 0.0, -d.z));
    float rim = smoothstep(r, r - 0.012, d.y) * step(0.0, d.y + 0.01);
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.25) * 0.72;
    col = mix(col, haze * vec3(0.8, 0.82, 0.92), rim * 0.82);
  #endif
  gl_FragColor = vec4(col, 1.0);
  #ifdef MRT
    gNormal = vec4(0.0);
  #endif
}`;function $l(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const s=t?Bl:Bl.replace("layout(location = 1) out highp vec4 gNormal;","");return new Zi({vertexShader:v5,fragmentShader:s,defines:e,uniforms:{uSunDir:f0.uSunDir,uSunColor:f0.uSunColor,uSkyHorizon:f0.uSkyHorizon,uSkyMid:f0.uSkyMid,uSkyGain:t?f0.uSkyGain:{value:1},uExpTex:f0.uExpTex,uSkyZenith:f0.uSkyZenith,uSkyGlow:f0.uSkyGlow,uSkyGround:f0.uSkyGround,uSkyWarm:f0.uSkyWarm,uDisc:{value:60}},side:Ld,depthWrite:!1,depthTest:!1,toneMapped:!1})}class w5{constructor(o){Ie(this,"dome");Ie(this,"cubeRT");Ie(this,"cubeCam");Ie(this,"capScene",new Xi);Ie(this,"pmrem");Ie(this,"envRT",null);this.renderer=o;const e=new zn(1,3);this.dome=new i0(e,$l(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new i0(e,$l(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new qd(128,{type:dc,generateMipmaps:!1}),this.cubeCam=new Dd(.1,10,this.cubeRT),this.pmrem=new Wd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ze{constructor(){Ie(this,"pos",[]);Ie(this,"nor",[]);Ie(this,"uv",[]);Ie(this,"idx",[]);Ie(this,"seeds",[]);Ie(this,"seed",0);Ie(this,"extra",{});Ie(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,s,r,n){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(s,r),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const h=this.extraSize[d],p=n&&n[d]?n[d]:new Array(h).fill(0);for(let m=0;m<h;m++)this.extra[d].push(p[m])}return a}tri(o,e,s){this.idx.push(o,e,s)}quad(o,e,s,r,n=0,a=0,d){const h=s1(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),g=this.vertex(o,h,n,a,d),l=this.vertex(e,h,n+p,a,d),c=this.vertex(s,h,n+p,a+m,d),f=this.vertex(r,h,n,a+m,d);this.tri(g,l,c),this.tri(g,c,f)}quadUV(o,e,s,r,n,a,d,h){const p=s1(o,e,r),m=this.vertex(o,p,n[0],n[1]),g=this.vertex(e,p,a[0],a[1]),l=this.vertex(s,p,d[0],d[1]),c=this.vertex(r,p,h[0],h[1]);this.tri(m,g,l),this.tri(m,l,c)}box(o,e,s,r,n,a){this.quad([o,e,a],[r,e,a],[r,n,a],[o,n,a],o,e),this.quad([r,e,s],[o,e,s],[o,n,s],[r,n,s],-r,e),this.quad([r,e,a],[r,e,s],[r,n,s],[r,n,a],a,e),this.quad([o,e,s],[o,e,a],[o,n,a],[o,n,s],-s,e),this.quad([o,n,a],[r,n,a],[r,n,s],[o,n,s],o,-a),this.quad([o,e,s],[r,e,s],[r,e,a],[o,e,a],o,s)}obox(o,e,s,r,n,a,d,h){const p=-r,m=s,g=n/2,l=a/2,c=(y,k)=>[o+s*y+p*k,e+r*y+m*k],f=c(-g,-l),v=c(g,-l),i=c(g,l),w=c(-g,l),x=(y,k)=>this.quad([y[0],d,y[1]],[k[0],d,k[1]],[k[0],h,k[1]],[y[0],h,y[1]],0,d);x(v,f),x(i,v),x(w,i),x(f,w),this.quad([f[0],h,f[1]],[w[0],h,w[1]],[i[0],h,i[1]],[v[0],h,v[1]],0,0)}horizontal(o,e,s=!0,r,n=[]){const a=[...o];for(const l of n)a.push(...l);const d=o.map(l=>new W0(l[0],l[1])),h=n.map(l=>l.map(c=>new W0(c[0],c[1]))),p=Xs.triangulateShape(d,h),m=s?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const l of a){const c=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,c[0],c[1])}for(const l of p){const c=a[l[0]],f=a[l[1]],v=a[l[2]];(f[0]-c[0])*(v[1]-c[1])-(f[1]-c[1])*(v[0]-c[0])<0===s?this.tri(g+l[0],g+l[1],g+l[2]):this.tri(g+l[0],g+l[2],g+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+e)}build(){const o=new uo;o.setAttribute("position",new E0(this.pos,3)),o.setAttribute("normal",new E0(this.nor,3)),o.setAttribute("uv",new E0(this.uv,2)),o.setAttribute("aSeed",new E0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new E0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new W2(this.idx,1):new L2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function s1(t,o,e){const s=o[0]-t[0],r=o[1]-t[1],n=o[2]-t[2],a=e[0]-t[0],d=e[1]-t[1],h=e[2]-t[2];let p=r*h-n*d,m=n*a-s*h,g=s*d-r*a;const l=Math.hypot(p,m,g)||1;return p/=l,m/=l,g/=l,[p,m,g]}const x5=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uBounce;
uniform float uProbeOn;
uniform sampler3D uProbeA;
uniform sampler3D uProbeB;
uniform sampler3D uProbeC;
uniform sampler3D uProbeD;
uniform vec3 uProbeOrigin;
uniform vec3 uProbeSize;
uniform float uFlash;
uniform vec4 uCoverA[4];
uniform vec4 uCoverB[4];
uniform vec3 uGroundBounce;
uniform float uSkyWarm;
#define PILOT_RECEIVER
float g_sunVis = 1.0;
/** 0 in the open, rising to 1 deep inside a covered passage (walkway, Calle Miguel). */
float pilotCover(vec3 wp){
  float cov = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 q = wp.xz - uCoverA[i].xy;
    float a = dot(q, uCoverA[i].zw);
    float c = dot(q, vec2(-uCoverA[i].w, uCoverA[i].z));
    float inside = step(abs(a), uCoverB[i].x) * step(abs(c), uCoverB[i].y + 0.05) * step(wp.y, uCoverB[i].z + 0.05);
    cov = max(cov, inside * smoothstep(0.0, uCoverB[i].w, uCoverB[i].x - abs(a)));
  }
  return cov;
}

struct PS {
  vec3 albedo;
  float alpha;
  float rough;
  float metal;
  float height;
  float bump;
  float ao;
  vec3 emissive;
  float clear;
  float ccRough;
  float trans;
};
PS newPS() { PS s; s.albedo = vec3(0.5); s.alpha = 1.0; s.rough = 0.8; s.metal = 0.0; s.height = 0.0; s.bump = 1.0; s.ao = 1.0; s.emissive = vec3(0.0); s.clear = 0.0; s.ccRough = 0.2; s.trans = 0.0; return s; }

float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash31(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash31(i), b = hash31(i + vec3(1,0,0)), c = hash31(i + vec3(0,1,0)), d = hash31(i + vec3(1,1,0));
  float e = hash31(i + vec3(0,0,1)), g = hash31(i + vec3(1,0,1)), h = hash31(i + vec3(0,1,1)), k = hash31(i + vec3(1,1,1));
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, k, f.x), f.y), f.z);
}
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1,0)), f.x), mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x), f.y);
}
float fbm3(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float pfwidth(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

/** Rounded-rectangle tile lattice. Returns id in .zw, local 0..1 uv in .xy; d = distance to nearest joint in metres. */
struct Tile { vec2 id; vec2 uv; float edge; vec2 local; };
Tile tileLattice(vec2 p, vec2 size, float rowOffset){
  Tile t;
  vec2 q = p / size;
  float row = floor(q.y);
  q.x += rowOffset * mod(row, 2.0);
  t.id = vec2(floor(q.x), row);
  t.uv = fract(q);
  vec2 dm = min(t.uv, 1.0 - t.uv) * size;
  t.edge = min(dm.x, dm.y);
  t.local = (t.uv - 0.5) * size;
  return t;
}

vec3 pilotBump(vec3 N, float h, float s){
  vec3 sx = dFdx(-vViewPosition);
  vec3 sy = dFdy(-vViewPosition);
  float dhx = dFdx(h) * s;
  float dhy = dFdy(h) * s;
  vec3 R1 = cross(sy, N);
  vec3 R2 = cross(N, sx);
  float det = dot(sx, R1);
  vec3 grad = sign(det) * (dhx * R1 + dhy * R2);
  return normalize(abs(det) * N - grad);
}

vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return e;
}

vec3 pilotProbe(vec3 wp, vec3 nW, out float skyVis, out float inside){
  vec3 p = wp + nW * 0.55;
  vec3 uvw = (p - uProbeOrigin) / uProbeSize;
  vec3 m = min(uvw, 1.0 - uvw);
  inside = smoothstep(0.0, 0.03, min(min(m.x, m.y), m.z)) * uProbeOn;
  vec3 c = clamp(uvw, 0.0, 1.0);
  vec4 A = texture(uProbeA, c);
  vec3 B = texture(uProbeB, c).rgb;
  vec3 C = texture(uProbeC, c).rgb;
  vec3 D = texture(uProbeD, c).rgb;
  skyVis = A.a;
  vec3 E = A.rgb + (2.0 / 3.0) * (B * nW.x + C * nW.y + D * nW.z);
  return max(E, vec3(0.0)) * 3.14159265;
}
`,b5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function nl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",s=mo.awnings.find(c=>c.id===e),r=H1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[n,a]=t?[...s.wall].reverse():s.wall,d=a[0]-n[0],h=a[1]-n[1],p=Math.hypot(d,h),m=r+s.height+s.drop,g=t||o?s.depth:Math.min(1.85,s.depth),l=m-s.drop*g/s.depth;return{start:`vec2(${n.map(fe).join(",")})`,along:`vec2(${fe(d/p)},${fe(h/p)})`,width:fe(p),top:fe(m),reach:fe(g),lip:fe(l)}}const Ia=nl(!0),_a=nl(!1),Yn=nl(!1,!0),y5=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The wall runs differ slightly and the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<0. || wp.x< -188. || wp.x> -170. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  bool porch = wp.z < 3.;
  vec2 start = west ? ${Ia.start} : (porch ? ${Yn.start} : ${_a.start});
  vec2 along = west ? ${Ia.along} : (porch ? ${Yn.along} : ${_a.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Ia.width} : (porch ? ${Yn.width} : ${_a.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Ia.top} : (porch ? ${Yn.top} : ${_a.top});
  float lip = west ? ${Ia.lip} : (porch ? ${Yn.lip} : ${_a.lip});
  float reach = west ? ${Ia.reach} : (porch ? ${Yn.reach} : ${_a.reach});
  float outFromWall = max(0.,offset);
  top -= outFromWall*(top-lip)/reach;
  reach -= outFromWall;
  if(wp.y>=top) return 0.;
  // Clip the sloping sheet to the upper hemisphere. Below the lip,
  // include the vertical return down to the horizon or valance bottom.
  float depth = reach * min(1.,(top-wp.y)/(top-lip));
  float h = top-wp.y, rim = max(0.,lip-.22-wp.y);
  vec3 l = vec3(-x,h,0.), r = vec3(width-x,h,0.);
  vec3 ll = vec3(-x,max(0.,lip-wp.y),depth), rr = vec3(width-x,ll.y,depth);
  vec3 bl = vec3(-x,rim,depth), br = vec3(width-x,rim,depth);
  float integral = projectedEdge(l,r)+projectedEdge(r,rr)+projectedEdge(rr,br)
    + projectedEdge(br,bl)+projectedEdge(bl,ll)+projectedEdge(ll,l);
  // The upper half of the wall-facing hemisphere integrates to pi/2.
  // The spherical polygon sum is twice the projected solid angle.
  return clamp(abs(integral)/3.14159265,0.,1.);
}
`,M5=`
#if defined( RE_IndirectDiffuse )
  vec3 pEnv = vec3(0.0);
  #if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
    pEnv = getIBLIrradiance( geometryNormal );
  #endif
  vec3 nWorld = inverseTransformDirection( geometryNormal, viewMatrix );
  float pSkyVis = 1.0; float pInside = 0.0;
  vec3 pIrr = pilotProbe( vPWorld, nWorld, pSkyVis, pInside );
  vec3 flatAmb = pEnv * 0.35;
  float pCov = pilotCover( vPWorld );
  // open-air shade is filled by the blue sky (cool), covered passages much less
  vec3 pEnvD = pEnv * 0.55 * ( 1.0 - 0.8 * pCov );
  // true golden hour: the open shade is filled warm-brown (sunlit walls and terracotta) with a hint of sky blue
  pEnvD = mix( pEnvD, vec3( dot( pEnvD, vec3( 0.333 ) ) ) * vec3( 1.22, 0.96, 0.74 ), uSkyWarm * 0.7 );
  // warm bounce off the sunlit terracotta: from below in the open, weaker and floor-led inside the passages
  vec3 pBounce = uGroundBounce * uBounce * ( ( 0.3 - 0.25 * nWorld.y ) * ( 1.0 - 0.6 * pCov ) + pCov * ( 0.2 - 0.14 * nWorld.y ) );
  iblIrradiance += mix( pEnvD + pBounce, mix( flatAmb, pIrr, uBounce ), pInside );
  // White walls across the narrow W1 bed return light into deep shade.
  vec2 wAxis=normalize(vec2(.859,-.512));
  vec2 wRel=vPWorld.xz-vec2(-194.62,82.22);
  float ws=dot(wRel,wAxis);
  float wo=abs(dot(wRel,vec2(-wAxis.y,wAxis.x)));
  float wSky=smoothstep(5.,12.,ws)*(1.-smoothstep(24.,29.,ws));
  wSky*= (1.-smoothstep(1.9,3.,wo))*(1.-smoothstep(2.6,5.4,vPWorld.y));
  iblIrradiance+=vec3(2.9,2.86,2.70)*wSky*uBounce*(1.-.5*uSkyWarm);
  // W2: broad skylight reflected by the white garden walls. Fade before B0.
  vec2 evaRel = vPWorld.xz - vec2(-167.692,120.859);
  float evaS = dot(evaRel,vec2(.855634,-.517582));
  float evaC = dot(evaRel,vec2(.517582,.855634));
  float evaFill = smoothstep(-1.,2.,evaS)*(1.-smoothstep(33.8,35.3,evaS));
  evaFill *= 1.-smoothstep(3.7,5.,abs(evaC));
  iblIrradiance += vec3(1.,.985,.954)*evaFill*(.65+.35*nWorld.y)
    * (1.35+2.9*max(uSunDir.y,0.))*uBounce;
  // Diffuse daylight from both mouths of Elena. The baked probes do not
  // account for the white plaster ceiling or the reflected courtyard light.
  vec2 rel = vPWorld.xz - uCoverA[0].xy;
  vec2 axis = uCoverA[0].zw;
  float along = dot(rel, axis);
  float across = abs(dot(rel, vec2(-axis.y,axis.x)));
  float ends = uCoverB[0].x - abs(along);
  float edge = uCoverB[0].y - across;
  float ceiling = uCoverB[0].z - vPWorld.y;
  float inside = smoothstep(-1.18,-0.06,edge) * smoothstep(-0.1,0.0,ceiling) * smoothstep(-0.2,0.5,ends);
  float falloff = 0.55 + 1.2 * exp(-max(ends,0.0)*0.52);
  float occ = 1.0 - 0.26 * exp(-abs(edge)*6.0) - 0.18 * exp(-abs(ceiling)*7.0);
  iblIrradiance += vec3(1.0,0.97,0.92) * inside * occ * falloff * 2.5;
  // The small open court receives sky light above the arch.
  float court = smoothstep(-1.4,0.8,along-uCoverB[0].x) * (1.0-smoothstep(4.5,6.0,along-uCoverB[0].x));
  court *= 1.0 - smoothstep(1.1,1.5,across);
  iblIrradiance += vec3(27.4,27.6,21.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
  // IMG_2520. Warm courtyard bounce on the inside of the west arch.
  // Attenuate into the bays and below the sill. Keep the ceiling in shade.
  float west = along - uCoverB[0].x;
  float spill = smoothstep(-8.6,-0.35,west) * (1.0-smoothstep(0.0,1.8,west));
  float diffuse = 0.45 + 0.55 * max(0.0, dot(nWorld.xz,axis));
  vec3 plaster = vec3(1.0,0.89,0.71) * uBounce * (1.0-0.45*uSkyWarm);
  iblIrradiance += plaster * spill * inside * occ * diffuse * (10.0 + 1.8*nWorld.y);
  // Daylight visible through the private grille, fading down the planted path.
  // The rear wall is 8.94 m beyond the arch. Fade just behind it.
  float garden = smoothstep(1.9,4.8,west) * (1.0-smoothstep(8.96,9.15,west));
  garden *= (1.0-smoothstep(1.1,1.65,across)) * (1.0-smoothstep(2.4,3.3,vPWorld.y));
  // The exposed upper wall receives more sky than the planted edge.
  float skyBand = smoothstep(.5,2.6,vPWorld.y);
  float gardenFill = mix(6.,22.,skyBand) * (1.-.38*smoothstep(.44,1.3,across));
  iblIrradiance += plaster * garden * gardenFill;
  // Continue the sky return up the second private wall, where it
  // protrudes above the foreground grille (IMG_2361).
  float east = along + uCoverB[0].x;
  float backdrop = smoothstep(16.9,17.65,east)
    *(1.-smoothstep(18.4,18.75,east))
    *(1.-smoothstep(1.05,1.55,across));
  iblIrradiance += plaster*backdrop*29.*smoothstep(2.35,2.95,vPWorld.y)
    *(1.-smoothstep(3.65,4.15,vPWorld.y));
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(18.,21.,12.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  // Bounce from the white riser onto the adjacent level tiles.
  float thresholdFloor = smoothstep(1.53,1.7,east)*(1.-smoothstep(5.2,5.37,east))
    *max(nWorld.y,0.)*(1.-smoothstep(.4,.45,vPWorld.y))*smoothstep(1.28,1.63,across);
  sill *= 1.-.76*thresholdFloor;
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.26*sill*inside;
  pSkyVis = mix( 1.0 - 0.8 * pCov, pSkyVis, pInside );

  // IMG_2520 and 2203. Sky returned by the court walls is much brighter
  // than the floor. The west return is warmer than the open east lane.
  vec3 laneSky = mix(vec3(.94,.98,1.), vec3(1.,.77,.55), uSkyWarm)*uBounce;
  // IMG_2974 and 2461. Provisional skylight reflected between the
  // north lane returns. Preserve the shadow under the raised beds.
  vec2 northAxis = normalize(vec2(19.67,33.76));
  vec2 lanePos = vPWorld.xz - vec2(-164.75,18.93);
  float station = dot(lanePos,northAxis);
  float lateral = abs(dot(lanePos,vec2(-northAxis.y,northAxis.x)));
  #ifdef ELENA_BARK
    // IMG_3170. The pale flagstones return light to the trunk on the
    // flower side. The provisional fill falls off at soil and crown.
    if (vPUv.x < -1.5) {
      vec2 fromPath = vec2(northAxis.y,-northAxis.x);
      float openFace = max(0.,.81*dot(nWorld.xz,fromPath)-.58*nWorld.y);
      float reach = smoothstep(.08,.63,vPWorld.y)*(1.-smoothstep(2.3,3.8,vPWorld.y));
      // IMG_2974 and IMG_3170. The trunk and branches face open lawn
      // on one side and the shaded entrance on the other. Keep the
      // low sun response while turning the midday fill toward the path.
      float highSky = smoothstep(.15,.69,uSunDir.y);
      float fromLawn = max(0.,-dot(nWorld.xz,northAxis));
      float reflected = mix(.55+.45*openFace,.37+.71*openFace+.20*fromLawn,highSky);
      iblIrradiance += laneSky*reach*reflected*(1.5+6.8*highSky);
    }
  #endif
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_3169, 3170. The gate hides the lane's white walls from
    // its own outer face. Keep the lane return on the inside only.
    float gardenFace = smoothstep(.35,.90,-dot(vPNormal.xz,northAxis))
      *smoothstep(7.8,9.9,station)*(1.-smoothstep(11.,11.8,station));
    lane *= 1.-.91*gardenFace;
  #endif
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_SHUTTER)
    // IMG_2461. Light returned from the opposite white wall reaches
    // the plaster behind the reja and the outer edges of the slats.
    // Keep the underside of the sill and deep shutter gaps in shade.
    if (station>27.1 && station<31. && vPWorld.y<3.75) {
      vec2 westAxis = vec2(-northAxis.y,northAxis.x);
      float bay = (1.-smoothstep(.62,1.92,abs(station-29.04)))
        *(1.-smoothstep(.25,.59,abs(dot(lanePos,westAxis)-1.94)))
        *smoothstep(.32,1.49,vPWorld.y)*(1.-smoothstep(2.46,3.75,vPWorld.y));
      float faceLight = max(0.,.84*dot(nWorld.xz,-westAxis)+.54*nWorld.y);
      #ifdef ELENA_SHUTTER
        // The backing marker interpolates between vertices. Separate it from
        // the tile markers (-2 and -3) and the nonnegative blade seeds.
        faceLight *= abs(vPSeed+1.) < .5 ? .1 : ps.ao;
      #endif
      iblIrradiance += laneSky*bay*faceLight*(6.+38.*smoothstep(.15,.71,uSunDir.y));
    }
  #endif
  #ifdef ELENA_CROSSING
    // IMG_2800 and 2967. The north-lane return fades before the
    // crossing. Estimate the open-sky and plaster contribution on
    // shaded clay here, retaining contact shade at the white kerbs.
    vec2 junction = vPWorld.xz-vec2(-145.08,52.69);
    vec2 street = normalize(vec2(-12.067,7.195));
    float run = dot(junction,street);
    float north = dot(junction,vec2(-street.y,street.x));
    float crossing = smoothstep(-4.,-1.6,run)*(1.-smoothstep(6.8,10.2,run));
    float road = 1.-smoothstep(.44,.84,abs(north));
    float mouth = (1.-smoothstep(.44,.8,abs(run)))*smoothstep(-.4,.18,north)
      *(1.-smoothstep(1.15,1.82,north));
    float receiver = max(road,mouth)*crossing*smoothstep(.65,.97,nWorld.y)
      *(1.-smoothstep(.01,.06,abs(vPWorld.y)));
    float shade = 1.-clamp(g_sunVis,0.,1.);
    iblIrradiance += laneSky*receiver*shade*(.72+3.8*max(uSunDir.y,0.));
  #endif
  #ifdef ELENA_RISE
    // IMG_2540. The white risers face the bright approach. The ramp
    // and aggregate lips see less of it. Preserve the shadow at each foot.
    vec2 footPos = vec2(${zo.foot.join(",")});
    vec2 climb = normalize(vec2(${zo.toward.join(",")}) - footPos);
    vec2 deltaRise = vPWorld.xz - footPos;
    float ascent = dot(deltaRise,climb);
    float sideRise = dot(deltaRise,vec2(-climb.y,climb.x));
    float flight = smoothstep(-.2,.25,ascent)*(1.-smoothstep(2.35,3.,ascent))
      *smoothstep(-1.08,-.83,sideRise)*(1.-smoothstep(.68,.78,sideRise))
      *(1.-smoothstep(.61,.65,vPWorld.y));
    #ifdef ELENA_JAMB
      // Diffuse return from the approach spans each whole face. Using
      // direct sun visibility here would invert the canopy's shadow.
      float aboveTread = vPWorld.y - .2*floor(vPWorld.y/.2);
      // At low sun the approach is in shade. Fade the extra return,
      // keeping contact at both joints and under the 43 mm stone lip.
      float joint = min(sideRise-.02,.78-sideRise);
      flight *= smoothstep(0.,.105,joint)*smoothstep(.76,.98,-dot(nWorld.xz,climb))
        *(.65+.35*smoothstep(0.,.04,aboveTread))*(1.-.48*smoothstep(.105,.157,aboveTread));
      float strength = 4.*smoothstep(0.,.56,uSunDir.y);
    #else
      float strength = 3.2*(1.-clamp(g_sunVis,0.,1.));
      #ifdef ELENA_CROSSING
        // IMG_2286. The same tree shades the sloping clay and the
        // horizontal tile insets. Keep the stone and white risers bright.
        strength *= 1.-.78*g_elenaClay*smoothstep(.36,.64,uSunDir.y);
      #endif
      flight *= smoothstep(.74,.97,max(nWorld.y,-dot(nWorld.xz,climb)));
    #endif
    iblIrradiance += laneSky*flight*strength*(.24+.76*max(uSunDir.y,0.));
  #endif
  #if defined( ELENA_JAMB ) || defined( ELENA_RAIL )
    // IMG_2196/2287. The sunlit landing and white planter faces return
    // daylight to the garden entrance. Keep the upper boards under the
    // hood dark and let the return disappear as the sun moves behind it.
    if (abs(vPWorld.x+153.675) < 1.2 && vPWorld.y > .45 && vPWorld.y < 2.35) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 outward = vec2(run.y,-run.x);
      float span = abs(dot(entry,run));
      float depth = dot(entry,outward);
      float daylight = smoothstep(.1,.60,uSunDir.y)*smoothstep(.05,.55,dot(outward,uSunDir.xz));
      float facing = smoothstep(.35,.95,dot(nWorld.xz,outward));
      #ifdef ELENA_JAMB
        float receiver = (1.-smoothstep(.031,.044,abs(depth-.12)))*(1.-smoothstep(.83,1.24,span));
        float spread = 2.8*(1.-smoothstep(1.82,2.35,vPWorld.y));
      #else
        float receiver = (1.-smoothstep(.023,.031,abs(depth-.12)))*(1.-smoothstep(.33,.36,span));
        float spread = 3.8*(1.-smoothstep(.94,1.269,vPWorld.y));
      #endif
      iblIrradiance += laneSky*daylight*facing*receiver*spread*smoothstep(.45,.59,vPWorld.y);
    }
  #endif
  // IMG_2461 and 2800. A broad source of indirect light on the
  // shaded side of each leaf is the opposing limewashed wall. Estimate
  // the projected area on the back face rather than lifting the soil.
  if (ps.trans > 0.) {
    // The end fan at (37.73, +1.39) is beyond the white lane return.
    // Its leaves still receive the open sky of the junction (IMG_2800).
    float hedge = smoothstep(24.8,27.8,station)*(1.-smoothstep(38.2,39.1,station))
      *(1.-smoothstep(2.1,2.85,lateral))
      *smoothstep(.18,.84,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
      *(1.-smoothstep(1.6,2.55,vPWorld.y))*smoothstep(.05,.42,vPWorld.y);
    float backSky = .42+.58*abs(dot(nWorld.xz,vec2(-northAxis.y,northAxis.x)));
    iblIrradiance += laneSky*hedge*ps.trans*(17.+28.*backSky);
  }
  #ifdef ELENA_UNDERPLANT
    // IMG_2342/2540. The clipped lawn crown sees the white return
    // and clay apron. Estimate less bounce inside than on the sprays.
    vec3 standard = vPWorld - vec3(-154.30,1.71,59.95);
    float radius2 = dot(standard,standard);
    if (radius2 < .74*.74) {
      float radius = length(standard*vec3(1.,1.10,1.));
      float crown = (1.-smoothstep(.61,.74,radius))*smoothstep(-.54,-.23,standard.y);
      float tipWeight = smoothstep(.45,.58,radius);
      float facing = dot(nWorld,vec3(.69,-.42,-.59));
      float diffuse = .42+.58*max(facing,-ps.trans*facing);
      float returnLight = (1.1+3.*tipWeight+(2.3+3.1*tipWeight)*ps.trans)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += laneSky*crown*diffuse*returnLight;
    }
    // IMG_2540. The tips hanging over the plaque see the light
    // reflected off the open lawn. Fade into shade at the landing.
    if (vPWorld.y > 2.4 && vPWorld.y < 4.2 && abs(vPWorld.x+157.) < 3.) {
      vec2 foot = vec2(${zo.foot.join(",")});
      vec2 up = normalize(vec2(${zo.toward.join(",")}) - foot);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float lawnSide = dot(offset,vec2(up.y,-up.x));
      float apron = smoothstep(2.7,3.6,along)*(1.-smoothstep(4.22,5.02,along))
        *smoothstep(.16,.72,lawnSide)*(1.-smoothstep(2.45,3.05,lawnSide))
        *smoothstep(2.4,2.74,vPWorld.y)*(1.-smoothstep(3.58,4.2,vPWorld.y));
      // Keep the low wall climber behind the crown in shade.
      apron *= 1.-smoothstep(1.94,2.16,lawnSide)*(1.-smoothstep(2.80,3.02,vPWorld.y));
      float facing = dot(nWorld,vec3(.58,-.76,-.29));
      // IMG_2539/2540. The leaf undersides face the cream wall and
      // sunlit clay. Use a broader, warmer return than the overhead sky.
      float diffuse = .48+.52*max(facing,-ps.trans*facing);
      vec3 reflected = laneSky*vec3(1.61,.84,.78);
      iblIrradiance += reflected*apron*diffuse*(3.1+5.1*ps.trans)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2463/2464. Estimate soft return from the white planter lip
    // on the shaded outer leaves. Fade below the crest and before
    // the separate corner by the gate. Keep the opaque centre dark.
    if (ps.trans > 0. && vPWorld.y > .50 && vPWorld.y < 1.08 && uSunDir.y > .32) {
      vec2 foot = vec2(${zo.foot.join(",")});
      vec2 up = normalize(vec2(${zo.toward.join(",")}) - foot);
      vec2 toLane = vec2(up.y,-up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float face = smoothstep(-6.88,-6.20,along)*(1.-smoothstep(-5.66,-4.56,along))
        *smoothstep(.74,.85,depth)*(1.-smoothstep(.92,1.16,depth))
        *smoothstep(.50,.72,vPWorld.y)*(1.-smoothstep(.82,1.08,vPWorld.y));
      float facing = .8*dot(nWorld.xz,toLane)-.6*nWorld.y;
      float diffuse = .32+.68*max(facing,-ps.trans*facing);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*face*diffuse*shade*(3.*ps.trans);
    }
    // IMG_2464/2265. Across the walk, the white rims return
    // daylight to exposed tips below the wall climber. Fade back
    // to the shaded bases and before the low cut next to the lamp.
    if (ps.trans > 0. && vPWorld.y > .20 && vPWorld.y < 1.02 && uSunDir.y > .32) {
      vec2 foot = vec2(${zo.foot.join(",")});
      vec2 up = normalize(vec2(${zo.toward.join(",")}) - foot);
      vec2 toLane = vec2(-up.y,up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float front = smoothstep(-7.47,-6.64,along)*(1.-smoothstep(-4.76,-3.97,along))
        *smoothstep(.88,.99,depth)*(1.-smoothstep(1.12,1.37,depth))
        *smoothstep(.20,.43,vPWorld.y)*(1.-smoothstep(.79,1.02,vPWorld.y));
      float facing = .94*dot(nWorld.xz,toLane)-.34*nWorld.y;
      float diffuse = max(facing,-ps.trans*facing);
      float tip = smoothstep(.12,.87,vPUv.y);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*front*shade*tip*diffuse*diffuse*(3.6*ps.trans);
    }
    // IMG_2539. The clipped corner above the raised planter sees the
    // pale kerb and the lane. Retain deep shade by the wall and soil.
    if (vPWorld.y > .45 && vPWorld.y < 1.43 && abs(vPWorld.x+151.43)<.91) {
      vec2 fromDoor = vPWorld.xz-vec2(-153.675,55.486);
      vec2 jamb = vec2(-.85866534,.51253667);
      vec2 laneNormal = vec2(jamb.y,-jamb.x);
      float lateralBed = abs(dot(fromDoor,jamb)+2.074);
      float towardsRim = dot(fromDoor,laneNormal);
      float cornerBed = (1.-smoothstep(.43,.60,lateralBed))
        *smoothstep(.64,.93,towardsRim)*(1.-smoothstep(1.19,1.33,towardsRim))
        *smoothstep(.45,.64,vPWorld.y)*(1.-smoothstep(1.09,1.43,vPWorld.y));
      float towardsTile = .84*dot(nWorld.xz,laneNormal)-.54*nWorld.y;
      float scattered = .46+.54*max(towardsTile,-ps.trans*towardsTile);
      vec3 fromTile = laneSky*vec3(1.34,.96,.78)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += fromTile*cornerBed*scattered*(ps.trans > 0. ? 1.81+4.1*ps.trans : .88);
    }
    // IMG_2196/2287. The five tufts in the narrow garden trough see
    // the 45 cm limewashed bed behind them and the cheek by the steps.
    if (ps.trans > 0. && vPWorld.y < .31 && abs(vPWorld.x+152.33) < .49) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 inward = vec2(-run.y,run.x);
      float acrossBed = abs(dot(entry,run)+1.);
      float depth = abs(dot(entry,inward)+.95);
      float trough = (1.-smoothstep(.345,.38,acrossBed))*(1.-smoothstep(.09,.14,depth))
        *smoothstep(.035,.155,vPWorld.y)*(1.-smoothstep(.26,.31,vPWorld.y));
      float facing = dot(nWorld.xz,.75*inward+.27*run)+.60*nWorld.y;
      float scattered = .35+.65*max(facing,-ps.trans*facing);
      iblIrradiance += laneSky*trough*scattered*ps.trans*(1.2+9.*max(uSunDir.y,0.));
    }
    // IMG_2265 and 2539. The transverse wall shades the short clip.
    // Fade a small lawn return along the taller, lane-facing hedge.
    if (vPWorld.y < 1.58 && abs(vPWorld.x+150.8)<2.25) {
      vec2 origin = vec2(${ya.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ya.axis.along.join(",")}));
      vec2 towardsLane = vec2(-alongBed.y,alongBed.x);
      float s = dot(vPWorld.xz-origin,alongBed);
      float side = dot(vPWorld.xz-origin,towardsLane);
      float hedgeFace = smoothstep(1.87,2.42,s)*(1.-smoothstep(2.68,5.15,s))
        *(1.-smoothstep(.17,.31,abs(side+1.10)))*(1.-smoothstep(1.29,1.58,vPWorld.y));
      float lawnLight = dot(nWorld.xz,towardsLane)*.92-.39*nWorld.y;
      float lawnReturn = hedgeFace*(.40+.60*max(lawnLight,-ps.trans*lawnLight));
      iblIrradiance += laneSky*lawnReturn*(.66+1.4*ps.trans)
        *smoothstep(.10,.29,vPWorld.y)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2197/2799. The seven low shrubs opposite Elena sit 1.15 m
    // beyond the crossing (station 39.07). Keep the soil line dark.
    if (station>39.95 && station<40.95 && lateral<2.55 && vPWorld.y<.74) {
      float west = dot(lanePos,vec2(-northAxis.y,northAxis.x));
      float south = station-39.07232-.0101*west;
      float strip = 1.-smoothstep(.18,.24,abs(south-1.15));
      float shoots = strip*(1.-smoothstep(.52,.59,vPWorld.y));
      // The adjoining round shrubs sit deeper in the same bed.
      // Blend across the last 40 cm of each cut, keeping the gap dark.
      float offset = lateral-(west<0. ? 1.88 : 2.02);
      float ends = (1.-smoothstep(.28,.44,abs(south-1.40)))
        *(1.-smoothstep(.34,.53,offset))*(1.-smoothstep(.55,.74,vPWorld.y));
      float lift = mix(shoots*(4.+3.*ps.trans),ends*(2.6+1.5*ps.trans),
        smoothstep(1.22,1.62,lateral));
      // Provisional wall bounce. Backlit tips transmit only part of it.
      float facingWall = .8*dot(nWorld.xz,northAxis)+.6*nWorld.y;
      float diffuse = .32+.68*max(facingWall,-ps.trans*facingWall);
      iblIrradiance += laneSky*lift*diffuse*smoothstep(.18,.36,vPWorld.y);
    }
  #endif
  // The north gateway opens to a sunlit lawn. IMG_2974 shows a
  // brighter strip past the arch than inside the white passage.
  // No cross-wall cuts the path at station 2.8. Let reflected sky
  // fade over the approach at low sun. Widen the penumbra towards
  // the open end, keeping the jambs and photo light unchanged.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  // IMG_3170. The reverse view shows a continuous band of open sky
  // along the approach from the grass to the gate.
  // Broaden the lateral fade as the path leaves the two white piers.
  float oldSpread = lowSun*(1.-smoothstep(1.,7.,station));
  float oldLawn = smoothstep(.81,2.8,station)*smoothstep(2.8-8.8*lowSun,7.,station)
    *(1.-smoothstep(9.8,11.2,station))*(1.-smoothstep(1.8,3.7+2.4*oldSpread,lateral))
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  // Keep the full deck envelope and its westward return unchanged.
  float approachMix = smoothstep(-168.25,-166.95,vPWorld.x);
  // IMG_3170. The left gate pier meets a recessed house corner.
  // Keep the extra courtyard return off the two walls behind that
  // corner. The low plaster in front still faces the sunlit paving.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float outsidePier = 1.-smoothstep(-3.75,-3.43,offsetFromGate);
  float behindPier = smoothstep(10.83,10.97,station);
  #ifdef ELENA_JAMB
    // The recessed house downpipe projects through the wall fade.
    // Shade it with the wall, clear of the gate wing and utility box.
    float pipeBand = 1.-smoothstep(.13,.15,abs(offsetFromGate+4.03));
    behindPier = max(behindPier,pipeBand*smoothstep(10.64,10.78,station));
  #endif
  approachMix *= 1.-outsidePier*behindPier;
  float openEnd = 1.-smoothstep(6.4,12.3,station);
  // IMG_3170. The stone and flush iron covers share the lawn's shade.
  // At grazing sun, spread the estimated floor return across the fork
  // to the start of the open-end taper. Keep the pool link clear to .80 m.
  float gateReach = 3.35;
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    gateReach = mix(3.35,6.4,lowSun);
  #elif defined(ELENA_FITTING)
    // The outer cover and its unpatterned rim sit within 5 mm of grade
    // at station 4.20, offset -1.11. The other cover is past 6.4 m.
    if (abs(vPWorld.y)<.006 && abs(station-4.20)<.35 && abs(offsetFromGate+1.11)<.35)
      gateReach = mix(3.35,6.4,lowSun);
  #endif
  float gateBand = smoothstep(.81,gateReach,station)*(1.-smoothstep(10.15,12.9,station));
  float lawn = gateBand*smoothstep(1.15-6.2*lowSun,7.6,station)
    *(1.-smoothstep(1.56,3.7+2.4*openEnd,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  // IMG_3170. The outer side of the white bed faces turf, away
  // from the pale stone. At grazing incidence the west lawn returns
  // less light than the open path. Provisional ground cosine and
  // spread of scattered skylight. Preserve the high-sky response.
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    // Ground only. Leave the 1.11 m stone half-width, widened nose,
    // pool link with its stone margin, and gate threshold untouched.
    float stoneEdge = 1.11+.43*smoothstep(5.15,6.5,station);
    float westTurf = smoothstep(stoneEdge,2.85,offsetFromGate)
      *smoothstep(1.17,3.1,station)*(1.-smoothstep(9.25,10.42,station));
    lawn *= 1.-westTurf*lowSun*(1.-max(0.,uSunDir.y));
  #elif defined(ELENA_JAMB)
    // addGateBed spans stations 6.94 to 10.50. Wrap the return
    // around its rounded toe, keeping the path-facing side bright.
    float gateBed = smoothstep(6.84,6.94,station)*(1.-smoothstep(10.50,10.61,station))
      *smoothstep(1.14,1.20,offsetFromGate)*(1.-smoothstep(1.85,1.95,offsetFromGate))
      *(1.-smoothstep(.50,.56,vPWorld.y));
    float outerFace = max(0.,dot(vPNormal.xz,vec2(-.88253,.47025)));
    lawn *= 1.-gateBed*outerFace*lowSun*(1.-max(0.,uSunDir.y));
  #endif
  float facingSun=max(0.,dot(nWorld,uSunDir));
  #ifdef ELENA_BARK
    // IMG_3170. Only the leaning yucca has negative radial UVs. At
    // low sun the light reflected by horizontal lawn and stone is
    // limited by grazing incidence there, even on a sun-facing bole.
    // Provisional transition to the existing high-sky approximation.
    if (vPUv.x < -1.5) facingSun *= mix(1.,max(0.,uSunDir.y),lowSun);
  #endif
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // The outward face sees a strip of stone and the larger opening
    // below. Do not count the full gateway return a second time.
    lawn *= 1.-.68*gardenFace;
  #endif
  iblIrradiance += laneSky*mix(oldLawn*(8.+17.*facingSun),lawn*(7.3+14.*facingSun),approachMix);
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
    // Project the short gallery overhang onto the outward hemisphere
    // below the balcony. Use the stepped annexe's actual front edge
    // and interpolate the projected depth between the two slab ends.
    if (vPWorld.x< -190. && vPWorld.x> -195. && vPWorld.z>14. && vPWorld.z<18. &&
        vPWorld.y>=1. && vPWorld.y<3.26) {
      vec2 axis=normalize(vec2(-2.35,1.29));
      vec2 normalOut=vec2(axis.y,-axis.x);
      vec2 pos=vPWorld.xz-vec2(-191.19,14.76);
      float u=dot(pos,axis), v=dot(pos,normalOut);
      float h=3.26-vPWorld.y, d=mix(.16966,.25885,clamp((u+.03352)/4.13403,0.,1.))-max(0.,v);
      if(v>=-.01 && d>0. && dot(normalOut,vPNormal.xz)>.98){
        vec3 a=vec3(-.03352-u,h,0.),b=vec3(4.10051-u,h,0.);
        vec3 c=vec3(b.x,h,d),e=vec3(a.x,h,d);
        float sky=abs(projectedEdge(a,b)+projectedEdge(b,c)
          +projectedEdge(c,e)+projectedEdge(e,a))/3.14159265;
        ps.ao *= 1.-.56*min(1.,sky);
      }
    }
  #endif
  #if defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
    // The yucca fan and outer bracts see open sky above the short
    // wall. Weight the estimated fill towards the upward-facing tips.
    float gateLight=smoothstep(-1.,3.,station)*(1.-smoothstep(10.,13.,station))
      *smoothstep(-4.,-1.8,offsetFromGate)*(1.-smoothstep(3.,5.,offsetFromGate));
    float leafSky=.44+.56*max(0.,nWorld.y);
    iblIrradiance += laneSky*gateLight*leafSky*(1.-.8*facingSun)
      *smoothstep(.08,.6,vPWorld.y)*(6.+3.*lowSun);
  #endif
  // IMG_3169 and 3170. The opening to the pool also illuminates the
  // east return. Use the GATE frame here (the approach axis above is
  // slightly oblique). Provisional sky and opposing limewash return,
  // with occlusion at the wall foot, the two caps and recessed door.
  if (station>-.5 && station<13. && offsetFromGate> -9. && offsetFromGate<6.) {
    vec2 axis=vec2(.470254,.882531);
    vec2 pos=vPWorld.xz-vec2(-159.29062,28.30004);
    float d=-dot(pos,axis), c=dot(pos,vec2(-axis.y,axis.x)), y=vPWorld.y;
    float reach=smoothstep(-.45,.14,d)*(1.-smoothstep(7.8,10.7,d))
      *smoothstep(-8.,-5.,c)*(1.-smoothstep(2.,4.8,c))*(1.-smoothstep(3.9,5.6,y));
    float outward=dot(nWorld.xz,-axis);
    float upward=max(0.,nWorld.y);
    float sky=max(0.,.76*outward+.6*nWorld.y);
    float shade=1.-.82*clamp(g_sunVis,0.,1.)*smoothstep(.0,.3,facingSun);
    float east=1.-smoothstep(-3.8,-.85,c);
    float doorWidth=abs(c+3.182);
    float doorCap=2.006+.077*(1.-pow(min(1.,doorWidth/.523),2.));
    float base=1.-smoothstep(.01,.24,y);
    float flux=(.22+.78*sky)*(6.+9.*east);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
      float lip=(1.-smoothstep(.5,.63,doorWidth))*(1.-smoothstep(.005,.15,doorCap-y))
        *smoothstep(-.025,0.,doorCap-y)*(1.-smoothstep(.24,.33,d));
      float capY=2.486-.151*c*c;
      float arch=(1.-smoothstep(.91,.97,abs(c)))*(1.-smoothstep(.002,.07,capY-y))
        *smoothstep(-.018,.0,capY-y)*(1.-smoothstep(.15,.189,d));
      // Sky occlusion falls off behind the vine and the side bush.
      float branch=length(vec2((c+1.94)*1.14,y-1.68));
      float vine=(1.-smoothstep(.31,1.12,branch))*(1.-smoothstep(.15,.28,d));
      ps.ao *= 1.-.53*vine;
      ps.ao *= 1.-reach*max(.42*base,.42*max(lip,1.48*arch));
      #ifdef ELENA_RAIL
        if (vPSeed>14.5 && vPSeed<15.5) {
          float joint=min(abs(y-.699),min(abs(y-.788),min(abs(y-.149),abs(y-1.826))));
          float recess=1.-smoothstep(.231,.248,d);
          ps.ao *= 1.-recess*(.19+.42*(1.-smoothstep(.0,.027,min(joint,abs(.312-doorWidth)))));
          flux=10.+21.*sky;
        }
      #endif
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA)
      // Light scattered through the upward-facing leaf tips. Preserve
      // the dark interior of the hedge and contact at the soil line.
      flux=(.34+.55*upward+.35*sky)*(.42+.58*smoothstep(.02,.38,y))
        *(5.+11.*east+8.*smoothstep(2.,3.4,y)+6.*smoothstep(5.,7.,d));
    #elif defined(ELENA_CROSSING)
      float wallDist=max(d-.15,1.04-abs(c));
      float bedDist=length(vec2(d-clamp(d,.3,3.60),c-1.775))-.42;
      ps.ao *= 1.-.57*reach*(1.-smoothstep(0.,.32,min(wallDist,bedDist)));
      flux *= .32;
    #else
      flux *= .52;
    #endif
    vec3 openSky=mix(vec3(.89,.97,1.12),vec3(1.12,.84,.63),lowSun);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA) || defined(ELENA_BARK)
      if (lowSun>0.) {
        // IMG_3169/3170. Across the entrance the pale paving and sky
        // form a narrow opening. The gate hedge sees it on its path
        // side and rounded nose, the shrub opposite on the reverse face.
        float pathSide=dot(nWorld.xz,vec2(axis.y,-axis.x));
        #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER)
          float clip=(1.-smoothstep(.39,.57,abs(c-1.775)))
            *smoothstep(.14,.36,d)*(1.-smoothstep(3.76,4.13,d));
          float shrub=(1.-smoothstep(.66,1.14,abs(c+1.94)))
            *smoothstep(.01,.15,d)*(1.-smoothstep(.64,1.23,d));
          float nose=smoothstep(2.94,3.65,d);
          float path=max(0.,mix(c>0. ? pathSide : -pathSide,outward,nose));
          float exposed=smoothstep(.52,1.19,y)*(1.-smoothstep(2.56,3.18,y));
          float tips=smoothstep(1.26,1.77,y)*upward;
          float opening=lowSun*max(clip,shrub)*exposed;
          flux+=opening*ps.trans*(8.*path+11.*tips);
          openSky=mix(openSky,vec3(.94,.98,1.09),opening*.64);
        #else
          // Only the exposed crown and forks of the leaning yucca
          // catch the raking sun. Scale the existing shadowed diffuse
          // term, retaining the real shadow and incidence on each leaf.
          float fan=smoothstep(3.86,4.55,d)*(1.-smoothstep(9.1,9.73,d))
            *(1.-smoothstep(2.65,3.22,abs(c-1.48)))*smoothstep(1.1,3.34,y);
          #ifdef ELENA_BARK
            if (vPUv.x>=-1.5) fan=0.;
          #else
            if (vPUv.x<1.5) fan=0.;
          #endif
          float rim=lowSun*fan;
          reflectedLight.directDiffuse*=1.+.87*rim;
          #ifdef ELENA_YUCCA
            // Open sky reflected on the drooping lower leaves. The
            // thinner blade edges transmit more of the shadowed sun.
            float edge=smoothstep(.29,.485,abs(vPUv.x-2.5));
            float hanging=smoothstep(.34,.89,vPUv.y);
            float towards=max(0.,-dot(nWorld,uSunDir));
            float through=rim*ps.trans*towards*clamp(g_sunVis,0.,1.);
            iblIrradiance+=uSunColor*through*(.15+.85*edge)*10.;
            iblIrradiance+=uBounce*rim*hanging*
              vec3(5.,6.,8.)*(.4+.6*abs(outward));
          #endif
          // A cooler diffuse return from the open side of the lawn
          // keeps the drooping skirts distinct from the lit outer tips.
          flux+=rim*(5.*max(0.,outward)+3.*max(0.,pathSide));
          openSky=mix(openSky,vec3(.84,.98,1.23),.77*rim);
        #endif
      }
    #endif
    iblIrradiance += openSky*uBounce*flux*reach*shade;
  }
  // In the open garden the directional term has to compete with
  // both sky and a white reflected horizon. Keep the real sun vector,
  // shadow map and cosine on each surface. No fill on covered floors.
  float openingLight=smoothstep(-4.,.4,station)*(1.-smoothstep(10.8,12.6,station))
    *smoothstep(-10.,-6.,offsetFromGate)*(1.-smoothstep(13.,19.,offsetFromGate));
  if (openingLight>0.) {
    reflectedLight.directDiffuse *= 1.+openingLight*(1.55+.82*lowSun);
    float hemisphere=.42+.58*nWorld.y;
    vec3 openTint=mix(vec3(.82,.95,1.22),vec3(1.04,.88,.75),lowSun);
    float eastWall=1.-smoothstep(-4.2,-2.,offsetFromGate);
    float above=smoothstep(.04,1.25,vPWorld.y);
    float returnFlux=2.6+above*(3.2+10.*eastWall);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
      hemisphere=.5+.5*abs(nWorld.y);
      // Sunlight transmitted through the thick green blades, including
      // the hanging skirts where the visible normal points down.
      float transmission=max(0.,-dot(nWorld,uSunDir))*ps.trans*clamp(g_sunVis,0.,1.);
      iblIrradiance += openingLight*transmission*uSunColor*(12.+10.*lowSun);
    #endif
    iblIrradiance += openTint*uBounce*returnFlux*openingLight*max(.05,hemisphere);
  }
  // IMG_2974/3170. The paving disappears between the houses but sky
  // remains visible over the passage. Include the actual end wall at
  // station 44.4 and the east return above the two small entrances.
  float laneEnd=smoothstep(31.,40.,station)*(1.-smoothstep(45.,49.,station))
    *(1.-smoothstep(1.9,5.,lateral));
  float eastReturn=smoothstep(9.,11.,station)*(1.-smoothstep(18.,22.,station))
    *smoothstep(-6.4,-4.6,offsetFromGate)*(1.-smoothstep(-2.8,-1.35,offsetFromGate))
    *smoothstep(1.8,3.2,vPWorld.y)*(1.-smoothstep(5.7,6.5,vPWorld.y));
  float slot=smoothstep(12.,15.,station)*(1.-smoothstep(21.,26.,station))
    *(1.-smoothstep(1.2,3.6,lateral))*smoothstep(.02,.44,vPWorld.y);
  vec3 passageSky=mix(vec3(.92,.98,1.12),vec3(1.08,.91,.75),lowSun);
  float skyCosine=.65+.35*nWorld.y;
  iblIrradiance += passageSky*uBounce*skyCosine*
    (slot*(8.+7.*lowSun)+eastReturn*16.+laneEnd*(19.+7.*lowSun));
  // The gallery roof interrupts the broad sky return, even when
  // the direct sun is already hidden by the opposite roofline. Use
  // actual registry edge 20 and the depth and posts of galleryTimber.
  #if defined(ELENA_JAMB) || defined(ELENA_LIME) || defined(ELENA_RAIL)
    if (vPWorld.z>28. && vPWorld.x< -161. && vPWorld.x> -174.) {
      vec2 along=normalize(vec2(3.25,-2.09));
      vec2 normalOut=vec2(along.y,-along.x);
      vec2 delta=vPWorld.xz-vec2(-172.04,37.22);
      float u=dot(delta,along), d=dot(delta,normalOut), y=vPWorld.y;
      float within=smoothstep(-.06,.08,u)*(1.-smoothstep(3.8,3.92,u));
      float room=within*smoothstep(-.04,.0,d)*(1.-smoothstep(1.61,2.03,d))
        *smoothstep(3.21,3.26,y)*(1.-smoothstep(5.43,6.23,y));
      float height=max(.04,5.42-y);
      float depth=max(0.,2.06-d);
      float canopy=depth*inversesqrt(depth*depth+height*height);
      // Directional component of the courtyard return. Trace back to
      // the post plane, not to the horizon. The low sun is nearly
      // parallel to the wall and the adjacent houses screen it.
      float throwX=dot(along,uSunDir.xz)*(.21+.15*lowSun);
      float throwY=.53-.24*lowSun;
      float travel=max(0.,1.922-d);
      float projected=u+throwX*travel;
      float post=abs(mod(projected-.14+.598,1.196)-.598);
      float pillar=(1.-smoothstep(.034,.12+.026*travel,post))
        *smoothstep(-.05,.10,projected)*(1.-smoothstep(3.76,3.94,projected));
      float beamShade=smoothstep(5.16,5.38,y+throwY*travel);
      float corners=1.-smoothstep(.0,.54,min(u,3.87-u));
      float roofShade=room*min(.91,.56*canopy+.27*beamShade+.34*pillar+.18*corners);
      #ifdef ELENA_RAIL
        // IMG_3167. The three louvred fronts still face the bright
        // pool through the rail. Let that component of the indirect
        // light through, retaining the blade self-shadow and dark inset.
        bool louvre=abs(vPSeed-12.)<.5 || abs(vPSeed-14.)<.5;
        if (louvre && abs(u-1.934)<1.65 && d>.023 && d<.071 && y>3.24 && y<5.295) {
          float outward=smoothstep(.40,.84,dot(vPNormal.xz,normalOut));
          roofShade*=1.-.74*outward;
          // Estimate light reflected by the pale patio surfaces. The
          // posts screen part of the return even under the tiled eave.
          iblIrradiance+=laneSky*outward*(1.-.36*pillar)*3.8;
        }
      #endif
      ps.ao *= 1.-roofShade;
      // Projecting beam over the lower doors.
      float under=within*(1.-smoothstep(.14,.26,abs(d-2.02)))
        *smoothstep(2.45,3.05,y)*(1.-smoothstep(3.05,3.08,y));
      float brackets=1.-smoothstep(.04,.114,abs(mod(u+.12*throwX-.14+.895,1.79)-.895));
      ps.ao *= 1.-under*min(.87,.66+.22*brackets);
      // Trim and espalier on the adjacent two bays, IMG_3167. Match
      // the relief to the actual inclined wall, clear of the furniture.
      vec2 q=vPWorld.xz-vec2(-165.46,31.77);
      float bay=dot(q,along), outwards=dot(q,normalOut);
      float surface=1.-smoothstep(.31,.54,abs(outwards));
      float relief=abs(bay-2.276);
      float jamb=1.-smoothstep(.005,.085,abs(relief-1.25));
      float vine=1.-smoothstep(.15,1.28,length(vec2(bay-2.65,(y-3.12)*2.7)));
      float seam=min(abs(y-3.5),min(abs(y-3.713),abs(y-4.106)));
      float band=(1.-smoothstep(.0,.078,seam))*(1.-smoothstep(1.28,1.39,relief));
      float hood=abs(bay+2.186);
      float curve=2.91-.134*hood*hood-y;
      float lip=(1.-smoothstep(.92,1.12,hood))*smoothstep(-.02,0.,curve)*(1.-smoothstep(.01,.14,curve));
      // The espalier stands just proud of the return. Offset the
      // mottled shade with the same sky direction as the gallery.
      vec3 canopyPoint=vPWorld+vec3(along.x*throwX,throwY,along.y*throwX)*.19;
      float stem=vine*smoothstep(.19,.77,.63*vnoise(canopyPoint*7.)+.37*vnoise(canopyPoint*21.));
      float edge=jamb*smoothstep(.45,1.,y)*(1.-smoothstep(3.44,3.56,y));
      ps.ao*=1.-surface*max(max(.47*band,.48*lip),max(.65*stem,.41*edge));
    }
  #endif
  // IMG_3167/3169/3170. The south bank is in open shade, facing a
  // bright sky over the pool. The narrow gate return above misses the
  // patio and the hedge. Estimate the wider opening in world space,
  // keeping the passage, enclosed rooms and covered soffits sheltered.
  if (station>1. && station<13. && offsetFromGate>1. && offsetFromGate<18.) {
    float patio = smoothstep(1.,5.,station)*(1.-smoothstep(11.6,13.,station))
      *smoothstep(1.,3.,offsetFromGate)*(1.-smoothstep(15.6,18.,offsetFromGate));
    float aboveBed = smoothstep(.03,.85,vPWorld.y);
    float outward = dot(nWorld.xz,-northAxis);
    float skyView = max(0.,.73*outward+.60*nWorld.y);
    float direct = smoothstep(0.,.36,facingSun)*clamp(g_sunVis,0.,1.);
    vec3 skyTint = mix(vec3(.78,.92,1.23),vec3(1.24,.82,.48),lowSun);
    float fill = (.23+.77*skyView)*(.56+.44*aboveBed);
    // The hedge and table interrupt light from the courtyard. Their
    // bases receive considerably less of the bright sky than the rims.
    float groundShade = 1.-smoothstep(.47,1.24,vPWorld.y);
    fill *= 1.-.23*groundShade;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The broad opposite frontage is visible above the clipped hedge.
      float plaster = smoothstep(.05,.8,outward)*smoothstep(.015,.25,vPWorld.y);
      fill *= mix(.74,1.75,plaster)*(1.-patioSkyBlocked(vPWorld,vPNormal));
      // IMG_3167/3169. Restrict the low-sun sky/stone split to the
      // outward limewash of the two open bays on edges 24 and 25.
      // The hedge and dining set screen the lower part of the wall.
      // Higher up, cool sky takes over from warm reflected paving.
      if (lowSun>0. && outward>.78) {
        vec2 wall=normalize(vec2(3.71,-2.31));
        vec2 rel=vPWorld.xz-vec2(-165.46,31.77);
        float span=dot(rel,wall), depth=dot(rel,vec2(wall.y,-wall.x));
        float bays=smoothstep(-4.38,-3.73,span)*(1.-smoothstep(3.92,4.53,span))
          *(1.-smoothstep(.26,.46,abs(depth)))*smoothstep(.78,.95,outward);
        float high=smoothstep(.82,4.74,vPWorld.y);
        float clear=lowSun*bays*(1.-direct);
        skyTint=mix(skyTint,vec3(.85,.99,1.23),clear*(.12+.57*high));
        fill*=1.+clear*mix(-.36,.11,high);
      }
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
      // Each hedge shell represents a volume of differently facing leaves.
      fill = (.39+.49*skyView+.28*nWorld.y)*aboveBed*(1.-.46*groundShade);
    #else
      fill = mix(fill,(.52+.55*abs(skyView))*aboveBed,ps.trans);
    #endif
    iblIrradiance += skyTint*uBounce*patio*fill*(1.-.85*direct)*(15.+3.*lowSun);
  }
  #ifdef ELENA_RAIL
    // The upper shutters still see the courtyard above the hedge.
    // Estimate the low-sun reflection from the opposing white wall,
    // leaving downward faces and the deep soffit in shadow.
    if (lowSun>0. && vPWorld.x< -182. && vPWorld.z<19.) {
      float bank = smoothstep(-196.,-194.,vPWorld.x)*(1.-smoothstep(-184.,-182.,vPWorld.x))
        *smoothstep(8.,10.,vPWorld.z)*(1.-smoothstep(17.,19.,vPWorld.z))
        *smoothstep(1.1,3.55,vPWorld.y)*(1.-smoothstep(5.7,6.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,vec2(.6,.8)))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
    // IMG_2205. The three porch lights sit behind the timber rail.
    // Taper the estimated reflection towards the rear and under the hood.
    if (lowSun>0. && vPWorld.y>3.3 && vPWorld.y<5.5 && vPWorld.z<4.) {
      vec2 axis = ${Yn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Yn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Yn.width},${Yn.width}+.10,along))
        *smoothstep(-.06,.02,depth)*(1.-smoothstep(1.16,1.28,depth))
        *smoothstep(3.3,3.48,vPWorld.y)*(1.-smoothstep(4.95,5.5,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,front))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*porch*receiver*lowSun*(1.-.75*g_sunVis)*mix(1.4,3.8,smoothstep(.08,1.,depth));
    }
    // IMG_2205. Both upper banks on greyShadeHost see the opposite
    // limewash above the parasol and cassette. The dining screen below
    // them stays in deep shade. Restrict the estimated low-sun return
    // to the shallow timber relief on registry edge 38.
    if (lowSun>0. && vPWorld.y>3.2 && vPWorld.y<5.1 &&
        vPWorld.x> -182. && vPWorld.x< -173.) {
      vec2 edge = vec2(-7.72,4.61);
      vec2 axis = normalize(edge);
      vec2 outward = vec2(axis.y,-axis.x);
      vec2 pos = vPWorld.xz-vec2(-174.06,3.53);
      float along = dot(pos,axis);
      float bank = smoothstep(0.,.24,along)*smoothstep(0.,.24,length(edge)-along)
        *(1.-smoothstep(.08,.14,abs(dot(pos,outward))))
        *smoothstep(3.2,3.4,vPWorld.y)*(1.-smoothstep(4.86,5.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,outward))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
  #endif
  // IMG_3169, 3170 and 2205. One estimated sky strip spans the lawn,
  // pool and facing homes. Bound the opening by the courtyard rather
  // than the walking rectangle, which cuts the path before the apron.
  if (station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
      *smoothstep(-13.,-9.,offsetFromGate)*(1.-smoothstep(24.,30.,offsetFromGate));
    // The gate remains sheltered. Ease the transition toward the south
    // end of the basin, away from the narrow approach between the piers.
    float poolSide = smoothstep(3.,9.,offsetFromGate);
    float openSky = 1.-smoothstep(2.5+4.*poolSide,9.+3.*poolSide,station);
    float reach = openSky*(1.-smoothstep(3.,6.,vPWorld.y));
    float strength = 2.6+1.6*lowSun;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Keep the upper plaster and reverse gate. Below the sill retain
      // contact at grade but let scattered light reach the lower wall.
      float vertical = 1.-smoothstep(.12,.6,abs(vPNormal.y));
      // Narrow the light loss to the contact zone on the pool side.
      // The stucco already includes crevice occlusion and splash wear.
      float wall = vertical*mix(.28+.72*smoothstep(.015,.55,vPWorld.y),
        .46+.54*smoothstep(.015,.23,vPWorld.y),openSky);
      // Clip the empty NW corner of the deck lighting mask. In the
      // direction of the west terrace the traced apron ends at 6.04 m,
      // and the retaining face begins beyond 9.73 m (IMG_2204).
      vec2 fromDeck = vPWorld.xz-vec2(-176.65,20.1);
      vec2 offDeck = abs(fromDeck)-vec2(8.35,9.50);
      float west = dot(fromDeck,vec2(-.54,-.84))-8.35;
      float house = smoothstep(.01,1.,max(west,max(offDeck.x,offDeck.y)));
      strength = mix(reach*strength,wall*(14.+4.*lowSun),house);
    #else
      // Shared diffuse term on grass, stone, iron, coping and basin.
      // Leaves scatter through both faces. Hedge cores and trunks see
      // the broad sky even when their normal misses the strip centre.
      float scattered = ps.trans;
      #if defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
        scattered = max(scattered,.55);
      #endif
      float canopy = smoothstep(.015,.32,vPWorld.y)*scattered;
      cosine = mix(cosine,.34+.66*max(facing,-ps.trans*facing),canopy);
      strength *= reach*(1.+1.8*canopy);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The west and north faces see the opposite two-storey roofline
      // across the court. An infinite facing wall of height h above the
      // receiver intercepts h/sqrt(h*h+d*d) of the upper diffuse field.
      // Provisional 6 m eaves, 30 m span. Keep the reflected wall term
      // below, without also counting the same horizon as open sky.
      vec2 bank = 1.-smoothstep(vec2(-185.,10.),vec2(-181.,12.),vPWorld.xz);
      float terrace = max(bank.x,bank.y)*smoothstep(-196.,-194.,vPWorld.x)
        *(1.-smoothstep(-166.,-164.,vPWorld.x))*(1.-smoothstep(24.6,25.,vPWorld.z))
        *smoothstep(1.,3.,vPWorld.z);
      float h = max(0.,6.-vPWorld.y);
      float skyline = terrace*h*inversesqrt(900.+h*h);
      float blockedSky = patioSkyBlocked(vPWorld,vPNormal);
      strength *= (1.-blockedSky)*(1.-skyline);
    #endif
    iblIrradiance += laneSky*courtMask*cosine*skyArea*strength;
    // IMG_2204/2205, 3169/3170. The strip centre recedes behind the
    // patio leaves. Even there the upper hemisphere sees a broad arc
    // of sky and the opposite limewashed front. Approximate that second
    // diffuse source by a horizontal band fading towards the piers.
    // Weight it towards receivers in shadow, preserving the sun gradient.
    float shaded = 1.-clamp(g_sunVis,0.,1.);
    float band = courtMask*reach*(.16+.84*shaded);
    float horizon = max(0.,.5+.5*nWorld.y);
    float diffuseArc = horizon*(.62+.38*cosine);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Restrict the return to lower outward faces. Retain dark soffits.
      diffuseArc *= vertical*smoothstep(.01,.22,vPWorld.y)*max(0.,facing);
    #elif defined(ELENA_UNDERPLANT)
      // The clipped hedge core represents many leaf orientations.
      // Keep the soil line and the self-shadow on downward leaves.
      diffuseArc += smoothstep(.01,.31,vPWorld.y)*(.72+.56*horizon);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Only the upper half of the broad return sees the sky.
      diffuseArc *= .5+.5*(1.-blockedSky)*(1.-skyline);
    #endif
    vec3 returnTint = mix(vec3(1.,.95,.83),vec3(1.,.91,.80),lowSun);
    iblIrradiance += returnTint*uBounce*band*diffuseArc*(2.45+1.45*lowSun);
  }
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // Sky on the outer faces beside the gate. Preserve ground contact,
    // the covered passage, the aperture and the undersides of ledges.
    float flank = approachMix*gateBand*smoothstep(1.65,3.10,lateral)
      *(1.-smoothstep(3.60,6.10,lateral))*(1.-inside);
    flank *= smoothstep(.05,.62,vPWorld.y)*(1.-smoothstep(3.55,5.10,vPWorld.y));
    iblIrradiance += laneSky*flank*(1.-abs(nWorld.y))*(7.5-3.1*lowSun);
  #endif
  #ifdef ELENA_LIME
    // IMG_2202 / 2361. Above the courtyard the sun reaches the upper
    // storey and the two returns. Fade at the eaves and at the garden edge.
    float upper = smoothstep(2.25,3.65,vPWorld.y)*(1.-smoothstep(5.8,6.8,vPWorld.y));
    float returns = smoothstep(8.8,9.35,east)*(1.-smoothstep(17.6,18.4,east))
      *smoothstep(.85,1.18,across)*(1.-smoothstep(1.85,2.35,across));
    iblIrradiance += upper*laneSky*returns*(18.+20.*max(0.,dot(nWorld,uSunDir)));
    // The lime wall beyond the east bed faces the lane. Only its exposed
    // upper course receives unobstructed sky (IMG_2203).
    float lime = (1.-smoothstep(.58,1.15,abs(east+10.5)))
      *(1.-smoothstep(2.1,3.4,across))*smoothstep(1.8,2.65,vPWorld.y)
      *(1.-smoothstep(3.25,4.1,vPWorld.y));
    iblIrradiance += laneSky*lime*(23.+26.*max(0.,dot(nWorld.xz,axis)));
  #endif
  // Beyond the two garden courts, the plaster and clay ridge sit above
  // the shade probes. Include the actual ridge and soffit, not just the
  // frontage. Taper the fill below the shutters and outside the roof.
  float farWall = smoothstep(34.9,36.,east)*(1.-smoothstep(38.65,39.25,east))
    *(1.-smoothstep(2.55,3.1,across))*smoothstep(2.85,4.4,vPWorld.y)
    *(1.-smoothstep(7.05,7.4,vPWorld.y));
  iblIrradiance += laneSky*farWall*(24.+27.*max(0.,dot(nWorld,uSunDir)));
  if (inside > 0.) {
    float wallFacing = 1.-abs(nWorld.y);
    float litEnd = smoothstep(3.7,8.9,east);
    vec3 returnLight = mix(laneSky, plaster, litEnd);
    float headroom = smoothstep(.0,.57,ceiling);
    float wallFill = wallFacing * (6.+19.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (2.+23.*fan);
    iblIrradiance += returnLight * inside * (wallFill + vec3(1.,.86,.68)*soffit) * (.38+.62*fill) * occ;

    // Contact at the two raised thresholds. Derive depth from the wall
    // plane, leaving the central tile field free of wall occlusion.
    float foot = exp(-13.*max(vPWorld.y-.487,0.))*smoothstep(1.37,1.65,across);
    foot *= 1.-.72*thresholdFloor;
    float jamb = smoothstep(.75,.94,-edge);
    float seam = exp(-12.*abs(edge))*max(-nWorld.y,0.);
    iblIrradiance *= 1.-inside*(.39*foot+.20*jamb+.27*seam);
    // The sky probes sit behind the deep reveals. Return the solid angle
    // of the lit passage to the specular term on the inward-facing doors.
    pSkyVis = max(pSkyVis, inside*wallFacing*(.48+.21*fill));

    // A room-sized white reflector is missing from the outdoor cube map.
    // Restrict this lobe to the pendant and the recessed varnish and iron.
    float lamp = (1.-smoothstep(.15,.27,length(vec2(east-2.6,across))))
      * smoothstep(2.38,2.45,vPWorld.y)*(1.-smoothstep(3.03,3.05,vPWorld.y));
    float bays = smoothstep(1.59,1.68,across)*(1.-smoothstep(2.48,2.63,vPWorld.y))
      * smoothstep(.48,.58,vPWorld.y)*(1.-smoothstep(5.2,5.5,east));
    // The passage mask fades before the backs of the deep bays. Treat
    // their reveal and upward-facing sill as a separate light receiver,
    // retaining contact shadow where the horizontal tiles meet the door.
    float recess = smoothstep(1.64,2.38,across)*(1.-smoothstep(2.59,2.78,across))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east))
      *smoothstep(.4,.48,vPWorld.y)*(1.-smoothstep(2.46,2.72,vPWorld.y));
    float tileReturn = smoothstep(1.56,1.77,across)*max(nWorld.y,0.)
      *(1.-smoothstep(.49,.6,vPWorld.y))*smoothstep(.41,.48,vPWorld.y)
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    float lip = (1.-smoothstep(.025,.068,abs(edge)))*wallFacing
      *smoothstep(.39,.423,vPWorld.y)*(1.-smoothstep(.487,.51,vPWorld.y))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    iblIrradiance += returnLight*(recess*(5.+7.*wallFacing)*(1.-.55*foot)
      +tileReturn*(13.-7.*jamb)+lip*17.);
    // The deeply shaded side reveals frame bright jambs in IMG_2520.
    // Attenuate reflected light as less of the two portals is visible.
    float reveal = smoothstep(1.64,1.88,across)*(1.-smoothstep(2.16,2.58,across));
    iblIrradiance *= 1.-.56*reveal*wallFacing*inside*(1.-litEnd);
    #if defined(ELENA_JAMB) || defined(ELENA_LANDING) || defined(ELENA_RAIL) || defined(ELENA_FITTING)
      float north = dot(rel,vec2(-axis.y,axis.x));
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
    #endif
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
      float doorway = smoothstep(3.55,4.49,east)*(1.-smoothstep(5.10,6.06,east))
        *smoothstep(1.54,1.65,north)*(1.-smoothstep(2.58,2.63,north))
        *smoothstep(.40,.49,vPWorld.y)*(1.-smoothstep(2.44,3.02,vPWorld.y));
      float setback = smoothstep(1.66,2.59,north);
      #ifdef ELENA_JAMB
        float reflected = (14.-7.*setback)*(.58+.42*wallFacing);
      #elif defined( ELENA_LANDING )
        float reflected = 5.*max(nWorld.y,0.)*(1.-setback);
      #else
        // Preserve the darker seeded inset boards and catch the edge
        // of the raised rails without lifting the glazing or the brass.
        float reflected = vPSeed < 0. ? 0. : 1.7*setback*wallFacing;
      #endif
      iblIrradiance += returnLight*doorway*reflected*(1.-.42*foot);
    #endif
    // IMG_2520. The shutters are recessed behind the white jamb.
    // Cut the view of the sky smoothly into both openings.
    float shade = (1.-smoothstep(.39,.46,abs(east-6.55)))
      *smoothstep(1.65,1.78,across)*(1.-smoothstep(1.94,2.04,across))
      *smoothstep(1.34,1.43,vPWorld.y)*(1.-smoothstep(2.45,2.50,vPWorld.y));
    iblIrradiance *= 1.-.73*shade;
    #ifdef ELENA_JAMB
      // IMG_2537. The north jamb, hatch and shutter surround see the
      // opposite white wall. Return a broad strip of high daylight,
      // tapering into the reveal and leaving the floor and soffit dark.
      float frontage = smoothstep(3.99,4.69,east)*(1.-smoothstep(6.73,7.68,east))
        *smoothstep(1.56,1.63,north)*(1.-smoothstep(1.68,2.35,north))
        *smoothstep(.43,.91,vPWorld.y)*(1.-smoothstep(2.54,3.04,vPWorld.y));
      float inward = max(0.,dot(nWorld.xz,vec2(axis.y,-axis.x)));
      iblIrradiance *= 1.+highSun*frontage*(.56*wallFacing+1.69*inward);
    #elif defined(ELENA_RAIL)
      // Light reaches the shutter fronts more easily than the deep
      // gaps behind them. Keep the shadow on downward-facing edges.
      float shutter = (1.-smoothstep(.439,.47,abs(east-6.55)))
        *smoothstep(1.68,1.76,north)*(1.-smoothstep(1.78,1.84,north))
        *smoothstep(1.38,1.44,vPWorld.y)*(1.-smoothstep(2.44,2.50,vPWorld.y));
      float exposed = smoothstep(-.75,.15,nWorld.y);
      iblIrradiance *= 1.+highSun*shutter*(1.18+2.10*exposed);
    #elif defined(ELENA_FITTING)
      // The small high grille and knob reflect the sides of a deep
      // recess. Bound this provisional sky loss to the rear fittings.
      float fitting = (1.-smoothstep(.39,.47,abs(east-4.78)))
        *smoothstep(2.30,2.48,north)*(1.-smoothstep(2.59,2.62,north))
        *smoothstep(.95,1.12,vPWorld.y)*(1.-smoothstep(2.22,2.45,vPWorld.y));
      pSkyVis *= 1.-.55*highSun*fitting;
    #endif
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    #ifdef ELENA_FITTING
      hardware *= 1.-.75*highSun*fitting;
    #endif
    if (hardware > 0.) {
      float depth = smoothstep(1.79,2.55,across);
      iblIrradiance += returnLight*hardware*(3.+14.*depth+6.*lamp);
      #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
        vec3 ray = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
        float portal = pow(min(1.,abs(dot(ray.xz,axis))),mix(32.,6.,material.roughness));
        float litPanel = .28+.72*max(0.,1.-abs(ray.y));
        // A side-on panel sees the jamb rather than the full portal.
        float facingEye = abs(dot(geometryNormal,geometryViewDir));
        float aperture = mix(.045,1.,smoothstep(.23,.78,facingEye));
        float gloss = litPanel*(1.7+3.*lamp)+portal*(12.-8.*depth);
        vec3 sheen = hardware*returnLight*gloss*mix(aperture,1.,lamp);
        radiance += sheen;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += sheen;
        #endif
      #endif
    }
  }
  // The upper garden is open to the sky. Modulate the scattered fill
  // under the crowns in world space so it stays fixed as the camera turns.
  float bed = smoothstep(-4.12,-3.47,east)*(1.-smoothstep(-2.3,-.6,east));
  bed *= (1.-smoothstep(1.64,2.45,across))*(1.-smoothstep(3.65,4.35,vPWorld.y));
  float yard = garden + court*(1.-smoothstep(3.2,4.3,vPWorld.y));
  if (bed+yard > 0.) {
    vec2 shadowUV = vPWorld.xz - vPWorld.y*uSunDir.xz/max(.35,uSunDir.y);
    float gaps = smoothstep(.32,.74,.68*vnoise2(shadowUV*3.)+.32*vnoise2(shadowUV*11.));
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // At grazing incidence the canopy lookup stretches into bands on
      // the side returns of the west arch. Blend towards their estimated
      // average sky fraction as the low sun lines up with the passage.
      if (lowSun > 0. && west > -.5 && west < 1.6 && across < 1.38) {
        vec2 crossHall = vec2(-axis.y,axis.x);
        float parallel = 1.-smoothstep(.03,.23,abs(dot(uSunDir.xz,crossHall)));
        float inward = -dot(vPNormal.xz,crossHall)*sign(dot(rel,crossHall));
        float cheek = smoothstep(.34,.72,inward)*smoothstep(.62,.99,across)
          *(1.-smoothstep(1.23,1.38,across))*smoothstep(-.5,-.29,west)
          *(1.-smoothstep(.95,1.6,west))*smoothstep(.98,1.68,vPWorld.y)
          *(1.-smoothstep(3.15,3.4,vPWorld.y));
        gaps = mix(gaps,.38,.86*lowSun*parallel*cheek);
      }
    #endif
    float lift = smoothstep(.25,2.2,vPWorld.y);
    float facing = .44+.56*max(dot(nWorld,uSunDir),0.);
    float canopy = (1.+gaps*2.4)*facing*(.4+.6*lift);
    float upperWall = smoothstep(.76,1.86,vPWorld.y)*(1.-smoothstep(2.,2.4,vPWorld.y));
    // Keep the bright wall behind the comparatively shaded crown.
    float treeShade = smoothstep(2.,2.62,vPWorld.y);
    iblIrradiance += laneSky * bed * ((9.+canopy*23.)*(1.-.84*treeShade)+upperWall*15.);
    iblIrradiance *= 1.-.59*bed*(1.-smoothstep(.26,.73,vPWorld.y));
    iblIrradiance += plaster * yard * (3.+canopy*17.);
  }
  #if defined(ELENA_CROSSING) || defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_2520 and 2202. The narrow open court returns more daylight
    // than the recessed sill and the arch facing into the covered hall.
    // Provisional reach from the west opening. Keep the dark iron and
    // the existing canopy variation, contact shadows and tile reflection.
    if (west > -2.15 && west < 9.30 && across < 1.90 && vPWorld.y < 3.55) {
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
      #ifdef ELENA_CROSSING
        // Pale sky cools the fired clay through the opening between
        // the pots. Fade before the garden beyond the private gate.
        float paving = (1.-smoothstep(.006,.035,abs(vPWorld.y-.40)))
          *smoothstep(.74,.96,nWorld.y)*(1.-smoothstep(.30,.99,across));
        float reach = smoothstep(-2.15,.25,west)*(1.-smoothstep(2.55,4.05,west));
        iblIrradiance *= 1.+vec3(.56,.96,1.18)*paving*reach*highSun;
      #else
        float openWall = smoothstep(.51,1.48,vPWorld.y)
          *(1.-smoothstep(2.62,3.55,vPWorld.y))*(1.-smoothstep(1.62,1.90,across));
        float sideLight = smoothstep(.0,1.45,west)*(1.-smoothstep(3.6,4.4,west));
        float rearLight = smoothstep(7.40,8.85,west)*(1.-smoothstep(9.02,9.30,west));
        float frame = (1.-smoothstep(.22,.47,abs(west+.22)))*max(0.,-dot(nWorld.xz,axis));
        float daylight = (.33*sideLight+.69*rearLight)*(1.-abs(nWorld.y));
        iblIrradiance *= 1.+highSun*openWall*(daylight-.24*frame);
      #endif
    }
  #endif
  #ifdef ELENA_JAMB
    // IMG_2456. The south impost projects 60 mm from the painted
    // face. Shade the underside and the joint immediately below it.
    // Keep the narrow relief fixed to the pier as the viewer turns.
    if (east > -.37 && east < -.28 && vPWorld.y < 1.68) {
      float south = dot(rel,vec2(axis.y,-axis.x));
      float pier = smoothstep(1.59,1.61,south)*(1.-smoothstep(1.94,1.96,south));
      float below = 1.67-vPWorld.y;
      float joint = (1.-smoothstep(.0,.074,below))*smoothstep(-.01,.0,below);
      float face = 1.-smoothstep(.003,.018,abs(east+.30));
      float lip = max(-nWorld.y,0.)*(1.-smoothstep(.001,.006,abs(below)));
      iblIrradiance *= 1.-pier*max(.29*joint*face,.39*lip);
    }
  #endif
  // Saucer and canopy shadow for the pair at the arch and the four
  // white beds on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    // Distance to the rectangular plinth, including the four corners.
    // The two rows are staggered. Select the nearer row by side.
    vec2 plinth = vec2(.339,.198);
    vec2 front = side<0. ? vec2(9.55,-.91) : vec2(10.08,.92);
    vec2 rear = side<0. ? vec2(11.15,-.93) : vec2(11.55,.94);
    float distBed = min(length(max(abs(q-front)-plinth,vec2(0.))),
                        length(max(abs(q-rear)-plinth,vec2(0.))));
    float contact = max(1.-smoothstep(.18,.39,largePot),1.-smoothstep(0.,.135,distBed))
      *(1.-smoothstep(.41,.56,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,distBed+.22));
    iblIrradiance *= 1.-.77*contact-.66*shade*lowerLeaves;
  }
#else
  float pSkyVis = 1.0;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  float specOcc = mix( 1.0, smoothstep( 0.05, 0.6, pSkyVis ), 0.92 );
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * specOcc;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * specOcc;
  #endif
#endif
`;function $e(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Rd({...o,clearcoat:1}):new Cd(o);return e.shadowSide=jo,e.onBeforeCompile=s=>{if(s.uniforms.uTime=f0.uTime,s.uniforms.uWind=f0.uWind,s.uniforms.uSunDir=f0.uSunDir,s.uniforms.uSunColor=f0.uSunColor,s.uniforms.uBounce=f0.uBounce,s.uniforms.uProbeOn=f0.uProbeOn,s.uniforms.uProbeA=f0.uProbeA,s.uniforms.uProbeB=f0.uProbeB,s.uniforms.uProbeC=f0.uProbeC,s.uniforms.uProbeD=f0.uProbeD,s.uniforms.uProbeOrigin=f0.uProbeOrigin,s.uniforms.uProbeSize=f0.uProbeSize,s.uniforms.uPcss=f0.uPcss,s.uniforms.uFlash=f0.uFlash,s.uniforms.uCoverA=f0.uCoverA,s.uniforms.uCoverB=f0.uCoverB,s.uniforms.uGroundBounce=f0.uGroundBounce,s.uniforms.uSkyWarm=f0.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))s.uniforms[m]=t.uniforms[m];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${b5}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * (uv.x>1.5 ? .41421356 : .6180339));":t.key==="leaves"||t.key==="bracts"?"vPSeed = fract((aSeed > 0. ? aSeed - 1. : float(gl_InstanceID)) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(s.vertexShader=s.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${t.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",n=r||t.key==="painted"||t.key==="timberDark"?y5:"";let a=s.fragmentShader;a=a.replace("#include <common>",`#include <common>
${x5}
${n}
${t.surface}`),a=a.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),a=a.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),a=a.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),a=a.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const d=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+M5;a=a.replace("#include <lights_fragment_maps>",d?`#define ${d}
`+p:p),a=a.replace("#include <opaque_fragment>",`
      {
        vec2 hallAxis = uCoverA[0].zw;
        vec2 viewer = cameraPosition.xz - uCoverA[0].xy;
        vec2 crossAxis = vec2(-hallAxis.y,hallAxis.x);
        vec2 aperture = uCoverB[0].xy;
        float viewerA = dot(viewer,hallAxis);
        float adapted = (1.-smoothstep(aperture.x-.7,aperture.x+1.4,abs(viewerA)))
                      * (1.-smoothstep(aperture.y,aperture.y+1.,abs(dot(viewer,crossAxis))))
                      * (1.-smoothstep(uCoverB[0].z-.25,uCoverB[0].z,cameraPosition.y));
        if(adapted>0.){
          vec2 delta = vPWorld.xz-cameraPosition.xz;
          float travel = dot(delta,hallAxis);
          float beyond = abs(travel)-max(0.,aperture.x-sign(travel)*viewerA);
          float lengthAir = max(0.,beyond-1.)*length(delta)/max(.1,abs(travel));
          float scatter = 1.-exp(-.004*lengthAir);
          vec3 daylight = mix(vec3(10.,11.,12.),vec3(8.,6.4,4.5),uSkyWarm);
          outgoingLight = mix(outgoingLight,daylight,adapted*scatter);
        }
      }
      #include <opaque_fragment>`),a=a.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.key==="leaves"?`
       if (vPUv.x>1.5) {
         // IMG_3170. A waxy, cupped surface reflects a narrow patch of
         // visible sky even in the shade. Follow its perturbed normal,
         // attenuating the reflection on the sheltered side of the fold.
         vec3 eye=normalize(vViewPosition);
         vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
         float sheen=1.-smoothstep(.28,.62,material.roughness);
         float sky=smoothstep(.68,.98,ray.y);
         float grazing=1.-clamp(dot(eye,normal),0.,1.);
         float coat=(.032+.21*pow(grazing,4.))*sky*sky*sheen;
         reflectedLight.indirectSpecular*=.51;
         reflectedLight.indirectSpecular+=vec3(6.6,7.2,8.1)*coat*ps.ao*uBounce;
         // Low sunlight catches the pale paving along the run. A gloss
         // lobe towards the sky opening stays visible on turned tips.
         float late=1.-smoothstep(.14,.48,uSunDir.y);
         float tip=smoothstep(.29,.92,vPUv.y);
         float flash=smoothstep(.57,.96,ray.y)*sheen*tip;
         // IMG_3170. The gate strip catches only a sliver of the open
         // sky. Break up the broad reflection along the curved margin.
         vec2 delta=vPWorld.xz-vec2(-159.29062,28.30004);
         float across=dot(delta,vec2(-.882531,.470254));
         float gate=1.-smoothstep(.51,.76,abs(across-1.775));
         float fold=abs(vPUv.x-2.5);
         float roll=smoothstep(.22,.47,fold+.076*sin(vPUv.y*8.+vPSeed*9.));
         float aperture=mix(1.,.20+.42*roll+.12*vPSeed,gate);
         reflectedLight.indirectSpecular+=late*uBounce*ps.ao*aperture*
           (vec3(12.,14.,17.)*coat+vec3(1.3,1.08,.78)*flash*flash);
         reflectedLight.directSpecular*=.75;
       } else { reflectedLight.indirectSpecular*=.3; reflectedLight.directSpecular*=.45; }`:t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Ot(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ds(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function b(t,o,e){return o+(e-o)*t()}function l0(t,o,e){const[s,r]=P0(t,o);return new rt(s,e,r)}const D0=t=>[t.x,t.y,t.z];function Zt(t,o,e,s,r=s,n=6){const a=e.clone().sub(o).normalize(),d=a.clone().cross(Math.abs(a.y)>.9?new rt(1,0,0):new rt(0,1,0)).normalize(),h=a.clone().cross(d),p=m=>d.clone().multiplyScalar(Math.cos(m*2*Math.PI/n)).addScaledVector(h,Math.sin(m*2*Math.PI/n));for(let m=0;m<n;m++){const g=p(m),l=p(m+1);if(n>=6&&s>=.01)for(const[c,f,v]of[[o,s,-1],[e,r,1]]){const i=D0(a.clone().multiplyScalar(v)),w=t.vertex(D0(c),i,0,0),x=y=>t.vertex(D0(c.clone().addScaledVector(y,f)),i,y.dot(d)*f,y.dot(h)*f);t.tri(w,x(v>0?g:l),x(v>0?l:g))}t.quad(D0(o.clone().addScaledVector(g,s)),D0(o.clone().addScaledVector(l,s)),D0(e.clone().addScaledVector(l,r)),D0(e.clone().addScaledVector(g,r)))}}const Ss=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function wc(t,o,e,s){function r(h,p,m){e(h,p,.005,.0015,3);const g=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+p.x*.9,f=l%2===0||o>=.75,v=.06+t()*.085,i=.023+t()*.025,w=.035+t()*.086,x=.045+t()*.075,y=g+.18*t();f&&s(h.clone().lerp(p,l/10),c,v,i,w,x,y)}if(m&&t()<.34)for(let l=0;l<6;l++)s(p,l*1.047,.044,.03,.055+t()*.029,.025,m)}function n(h,p,m,g,l=0){for(let c=0;c<8;c++){const f=c*2.4+p,v=h.clone().add(Ss(f,g*.58,m*(.34+t()*.31)));e(h,v,.017,.006,5);for(let i=0;i<5;i++){const w=f+i*.91-1.82,x=v.clone().add(Ss(w,g*(.34+t()*.45),m*(.08+t()*.35)));r(v,x,l)}}}function a(h,p,m,g){e(h,p,.026,.017),e(p,m,.018,.009);for(let l=0;l<8;l++){const c=m.clone().lerp(p,t()**2),f=c.clone().add(Ss(2.4*l,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let v=0;v<4;v++)r(f,f.clone().add(Ss(v*1.57,.12+t()*.15,t()*.43-.22)),g)}}function d(h,p,m){e(h,p,.133,.085,9);for(const g of m)e(p,g,.078,.051,9);for(let g=0;g<13;g++){const l=m[g%m.length],c=l.clone().add(Ss(g*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(Ss(g*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,f,.03,.013);for(let v=0;v<12;v++){const i=f.clone().add(Ss(v*2.4,.52,t()*.83-.31));e(f,i,.014,.004,4);for(let w=0;w<6;w++)r(i,i.clone().add(Ss(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:n,tree:d}}const Ul=new rt(0,1,0),lr=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function k5(t,o){const e=new Io;e.name="W1-planting";let s=Ot(3090);const r=new Ze,n=new Ze,a=new Ze;function d(i,w,x,y,k,z,S,u=2){const M=lr(w+Math.PI/2,1,0),P=lr(w,x,k);r.seed=S;const A=M.clone().multiplyScalar(8e-4);let E=[i.clone().sub(A),i,i.clone().add(A)];for(let j=1;j<=u;j++){const _=j/u,I=i.clone().addScaledVector(P,_).addScaledVector(Ul,-z*_*_),G=y*(.035+.965*Math.sin(_*Math.PI)**.64),T=I.clone().addScaledVector(Ul,-.24*G),L=[T.clone().addScaledVector(M,-G),I,T.clone().addScaledVector(M,G)];for(let q=0;q<2;q++)r.quadUV(D0(E[q]),D0(L[q]),D0(L[q+1]),D0(E[q+1]),[q/2,(j-1)/u],[q/2,_],[(q+1)/2,_],[(q+1)/2,(j-1)/u]);E=L}}const{climber:h,shrub:p,tree:m}=wc(()=>s(),o,(i,w,x,y,k)=>{if(Zt(n,i,w,Math.max(x,.007),Math.max(y,.0035),k),k===5&&i.y<.69)for(let z=1;z<=6;z++)d(i.clone().lerp(w,z/7),z*2.4+w.z,.118,.052,.095,.064,.29)},(i,w,x,y,k,z,S)=>{const u=S>.7?.93:i.y>1.55?1.57:1.17;d(i,w,x*u,y*u,k,z*u,S)});for(let i=11.82;i<25.6;i+=.245+s()*.1)p(l0(i,-1.31,.678),i,.59+.19*s(),.22);s=Ot(4094428816);for(const[i,w,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=l0(i,-1.76,.67);for(let k=-2;k<=2;k++){const z=y.clone().lerp(l0(i+k*.38,-1.68,.69+w),.62),S=l0(i+k*.43,-1.73+s()*.14,.67+w+s()*.37);h(y,z,S,x)}}s=Ot(3092);for(let i=-3;i<=3;i++)h(l0(28.25,-1.76,.68),l0(28.25+i*.18,-1.8,1.46),l0(28.25+i*.41,-1.69,1.87+.17*s()),.91);s=Ot(3685289768);for(const i of[19.13,23.93,24.33]){const w=l0(i,-1.4,1.43+s()*.35);Zt(n,l0(i+.09,-1.39,.67),w,.038,.023);for(let x=0;x<23;x++)d(w,x*2.4,.3+s()*.25,.078,.26+s()*.48,.14+x*.04,.735,8)}s=Ot(687629809);const g=l0(7.5,-2.03,2.36);Zt(a,l0(7.26,-1.85,1.37),g,.165,.121,9);for(let i=0;i<17;i++){const w=i*2.4,x=g.clone().add(lr(w,.48,.71-i*.056));Zt(n,g,x,.026,.015);for(let y=-8;y<=8;y++)d(x,w+y*.123,.69-.003*y*y,.047,.75-i*.044,.25+s()*.31,.33+s()*.29,4)}s=Ot(2770714907);for(let i=6.57;i<8.82;i+=.31)p(l0(i,-1.3,1.38),i,.19,.24,.81);s=Ot(724199201);const l=l0(11.84,-1.65,1.31);Zt(a,l0(11.82,-1.54,.684),l,.14,.109,9);for(let i=0;i<19;i++){const w=i*2.4,x=.63+.15*s(),y=.95-.032*i;let k=l;for(let z=1;z<=20;z++){const S=z/20,u=l.clone().add(lr(w,x*S,y*S-.38*S*S));if(Zt(n,k,u,.009,.007,3),z>=3)for(const M of[-1,1])d(u,w+M*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);k=u}}s=Ot(1164211280);for(const i of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(l0(i,-1.53,.68),i,(i<14?1.51:.91)+.39*s(),.35,i<13?.81:.91);s=Ot(3090);for(const i of[12.03,12.57,13.07,13.62,14.07])p(l0(i,-1.43,.68),i,1.39+s()*.38,.29);s=Ot(1925033327);const c=l0(13.43,2.26,2.57);m(l0(13.75,2.33,0),c,[l0(13.04,2.37,3.15),l0(13.79,2.13,2.96),l0(13.39,1.76,3.34)]);const f=$e({key:"W1-garden",translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float t=vPSeed;
  vec3 c=mix(vec3(.033,.105,.018),vec3(.26,.43,.095),t);
  if(t>.7) c=mix(vec3(.034,.11,.047),vec3(.54,.55,.25),smoothstep(.24,.36,abs(uv.x-.5)));
  if(t>.77) c=t>.86?vec3(.59,.026,.16):vec3(.32,.29,.64);
  float vein=1.-smoothstep(.0,.028,abs(uv.x-.5));
  s.albedo=c*(.61+.39*uv.y+.19*vein+.20*vnoise(wp*51.));
  s.trans=.62; s.rough=.62; s.height=.00055*vein;
  return s;
}`});f.side=jo;const v=new i0(r.build(),f);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,e.add(v);for(const[i,w,x]of[["W1-bark",n,t.bark],["W1-palmBark",a,t.palmBark]]){const y=new i0(w.build(),x);y.name=i,y.castShadow=y.receiveShadow=!0,e.add(y)}return e.userData.dispose=()=>{e.removeFromParent();for(const i of e.children)i instanceof i0&&i.geometry.dispose();f.dispose()},e}const Hr=a0(P0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(Hr,t,-o);function js(t,o){const[e,s]=we(Hr,t,o);return[e,-s]}const qs=t=>.85-.04*bo((t-2)/42,0,1),ks=[1.35,2.8],a1=ks[0]-.38,Yr=t=>{const o=bo((1.56-t)/.56,0,1);return ks[0]-(ks[0]-a1)*o*o},K2=(t,o)=>R0(t)-.39*bo((o-1)/4.3,0,1);function z5(t,o){const[e,s]=js(t,o);if(!(e<-2||e>53||s<-2.4||s>10.5)){if(e>44){const[r,n]=vc(t,o);if(r>=Yr(n)&&r<=ks[1]&&n>=1&&n<=5.3)return K2(r,n);if(r<=0&&Math.abs(n)<=1)return qs(e)}if(s<=1.85||bn(t,o)[0]<=2&&e<2)return qs(e)}}function S5(t,o){const[e,s]=js(t,o);if(e<-1.45||e>53||s<-1.83||s>10.5)return!1;if(e<47.75&&s<1.72)return!0;if(e<2){const[a,d]=bn(t,o);return a<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[r,n]=vc(t,o);return r<=.05&&Math.abs(n)<.76||r>Yr(n)+.2&&r<ks[1]-.2&&n>.65&&n<5.05}const xs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],P5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],sl=t=>gd.find(o=>o.id===t),H0=sl("north-pool-gateway-patio"),fs=sl("north-pool-gateway-planter"),Vs=sl("north-pool-gateway-west-bed"),Mo=H0.rise,Ol=H0.face.thickness,Bc=t=>(t.face.height??t.rise)+t.face.coping.height,Z1=Wr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,k1=t=>Vo(t.outline)>0?1:-1,K1=(t,o)=>Ui(t,o),an=md(H0)[0],To=a0(an.foot,an.up),In={r:.14,across:an.width/2+.14,front:-.06,back:an.run+.05},q1=H0.insetSteps[0],As=K1(H0,q1.edge),Nn={...q1,run:(q1.risers-1)*q1.tread,width:As.length},_r=a0([(As.a[0]+As.b[0])/2-As.n[0]*Nn.run,(As.a[1]+As.b[1])/2-As.n[1]*Nn.run],As.n);function J2(t){const o=[];let e=-2;for(const s of[...t.planting.edges].sort((r,n)=>r-n)){const r=K1(t,s);s!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=s}return o}function D1(t,o){const e=s=>{const[r,n]=t[s],[a,d]=t[s+1],h=Math.hypot(a-r,d-n);return[-(d-n)/h,(a-r)/h]};return t.map(([s,r],n)=>{const a=e(Math.max(0,n-1)),d=e(Math.min(t.length-2,n)),h=[a[0]+d[0],a[1]+d[1]],p=o*2/Math.max(h[0]**2+h[1]**2,.8);return[s+h[0]*p,r+h[1]*p]})}const A5=J2(H0).map(t=>{const{inset:o,depth:e}=H0.planting,s=k1(H0),r=.1,n=(p,m)=>{const g=Math.hypot(m[0]-p[0],m[1]-p[1]);return[p[0]+(m[0]-p[0])*r/g,p[1]+(m[1]-p[1])*r/g]},a=t[t.length-1];Math.hypot(a[0]-Vs.outline[0][0],a[1]-Vs.outline[0][1])<.002&&(t=[...t,Vs.outline[1]]);const d=t.length,h=[n(t[0],t[1]),...t.slice(1,-1),n(t[d-1],t[d-2])];return[...D1(h,s*(o-e/2)),...D1(h,s*(o+e/2)).reverse()]}),Pi=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const Xr=.14,Ha={length:1.8,width:.9},I5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ai=Zd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=xs.find(a=>a.id===t.building).ring,e=o[t.edge],s=o[(t.edge+1)%o.length],r=a0(e,[s[0]-e[0],s[1]-e[1]]),n=Math.hypot(s[0]-e[0],s[1]-e[1]);return{p:e,q:s,frame:r,length:n,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:I5.find(a=>{const[d,h]=we(r,...a.at);return Math.abs(h)<.1&&d>0&&d<n})}}),Ii=xs.find(t=>t.id==="6265201UF1366N_part1").ring,[,W1,$1]=Ii,hr=a0(W1,[$1[0]-W1[0],$1[1]-W1[1]]),_5={frame:hr,width:we(hr,...$1)[0],depth:(we(hr,...Ii[5])[1]+we(hr,...Ii[6])[1])/2},Q2=(t,o)=>Math.hypot(t[0]-W1[0],t[1]-W1[1])<.001&&Math.hypot(o[0]-$1[0],o[1]-$1[1])<.001,E5=H0.edges.flatMap((t,o)=>t.kind==="house"?[K1(H0,o)]:[]),th=(t,o)=>Q2(t,o)||E5.some(e=>Os(...t,...e.a,...e.b)<.05&&Os(...o,...e.a,...e.b)<.05),dr=[...H0.outline,...fs.outline,...Vs.outline,...Z1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),al=(t,o)=>t>dr[0]-.5&&t<dr[2]+.5&&o>dr[1]-.5&&o<dr[3]+.5,Hl=Math.min(...Z1.map(t=>t[0]))-.3,G5=(t,o)=>al(t,o)&&(C0(t,o,H0.outline)||C0(t,o,fs.outline)||C0(t,o,Vs.outline)||C0(t,o,Z1)),eh=(t,o)=>{const[e,s]=we(_r,t,o);return e>=0&&e<Nn.run&&Math.abs(s)<=Nn.width/2?e:void 0};function T5(t,o){if(!al(t,o))return;const e=eh(t,o);if(e!==void 0)return Mo*(Math.floor(e/Nn.tread)+1)/Nn.risers;if(!C0(t,o,H0.outline))return;const[s,r]=we(To,t,o);if(s>=0&&s<an.run&&Math.abs(r)<=an.width/2)return an.riser*(Math.floor(s/an.stair.tread+1e-9)+1);for(const{frame:n,door:a}of Ai)if(a!=null&&a.step){const[d,h]=we(n,t,o),[p]=we(n,...a.at);if(h>-.36-Xr&&Math.abs(d-p)<a.width/2+.1)return Mo+a.step}return Mo}const Ds=.2,j5=H0.edges.flatMap((t,o)=>{if(t.open||o===H0.openings[0].edge||o===q1.edge)return[];const{a:e,b:s,n:r}=K1(H0,o),n=t.kind==="house"?0:Ol/2;return[{a:[e[0]+r[0]*n,e[1]+r[1]*n],b:[s[0]+r[0]*n,s[1]+r[1]*n],r:(t.kind==="house"?.14+Xr:Ol/2)+Ds}]}),q5={a:pt(To,In.front+In.r,In.across),b:pt(To,In.back,In.across),r:In.r+Ds},D5=[...j5,q5],$c=(t,o,e,s)=>C0(t,o,e)||e.some((r,n)=>Os(t,o,...r,...e[(n+1)%e.length])<s);function W5(t,o){if(!al(t,o))return;const e=C0(t,o,H0.outline)||eh(t,o)!==void 0;if($c(t,o,Vs.outline,Ds)||$c(t,o,fs.outline,Ds)||D5.some(s=>Os(t,o,...s.a,...s.b)<s.r))return!1;if(!e)return L5(t,o)?!0:void 0;if(A5.some(s=>$c(t,o,s,Ds-.05)))return!1;for(const s of Pi){const[r,n]=we(a0(s.at,oh(s.turn??0)),t,o);if(s.kind==="dining-set"){if(Math.abs(r)<Ha.length/2+.1+Ds&&Math.abs(n)<Ha.width/2+.6+Ds)return!1}else if(Math.hypot(r,n)<.28+Ds)return!1}return!0}const oh=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Yl=K1(fs,35),L5=(t,o)=>C0(t,o,Z1)&&Os(t,o,...Yl.a,...Yl.b)>1.2,ls=.5,aa=6.19;function R5(t,o){const e=[],s=([G,T],L)=>[G,L,T],r=(G,T,L)=>s(pt(t,G,T),L),n=(G,T,L)=>s(pt(o,G,T),L),a=Kn.steps.width/2,d=Kn.steps.risers[0],h=Kn.steps.end,p=Na.planter.ring,m=p.reduce((G,T,L)=>T[1]>p[G][1]?L:G,0),g=p.slice(m+1).map(G=>s(G,0)),l=g[0],c=g[g.length-1],f=r(d,-a,0),v=r(h,-a,ls),i=r(aa,-a,ls),w=r(aa,a,ls),x=n(I0.end,I0.across[1],ls),y=n(I0.end,1.05,ls),k=[-139.4,ls,99.8],z=[-141.1,0,99.8],S=r(aa+1.6,-a,0),u=(G,T,L,q)=>e.push([G,T,L],[G,L,q]);u(f,v,k,c);for(let G=1;G<g.length;G++)e.push([g[G],k,g[G-1]]);e.push([l,k,y]),u(v,i,z,k),e.push([i,S,z],[z,y,k]);const M=s(Jn(fo,-1),R0(fo)),P=34.18,A=s(Jn(P,-1),R0(P)),E=s(Jn(P,-1.45),0);e.push([z,M,y],[z,E,M],[M,E,A]),u(l,y,x,n(.62,I0.across[1],0));const j=r(h,a,ls),_=r(aa,1.6,0);u(v,j,w,i),u(i,w,r(aa+1.6,a,0),S),u(j,w,_,r(d,a,0)),e.push([w,_,r(aa+1.6,a,0)]);const I=e.map(([G,T,L])=>{const q=T[0]-G[0],W=T[2]-G[2],C=L[0]-G[0],F=L[2]-G[2],V=q*F-W*C,$=T[1]-G[1],N=L[1]-G[1],H=(W*N-$*F)/V,Z=($*C-q*N)/V,ht=Math.hypot(H,1,Z),gt=[H/ht,1/ht,Z/ht];return{a:G,b:T,c:L,dx:q,dz:W,ex:C,ez:F,det:V,normal:gt}});return{height(G,T){if(!(G<-146||G>-135||T<87||T>102))for(const{a:L,b:q,c:W,dx:C,dz:F,ex:V,ez:$,det:N}of I){const H=((G-L[0])*$-(T-L[2])*V)/N,Z=((T-L[2])*C-(G-L[0])*F)/N;if(H>=-1e-8&&Z>=-1e-8&&H+Z<=1+1e-8)return(1-H-Z)*L[1]+H*q[1]+Z*W[1]}},draw(G){for(const{a:T,b:L,c:q,det:W,normal:C}of I){const F=V=>G.vertex(V,C,V[0],V[2]);G.tri(F(T),F(W<0?L:q),F(W<0?q:L))}}}}const C5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],F5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],rl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],N5=P5;function Xl(t){const[o,e,s,r]=Oi(t);return(n,a,d=0)=>{if(n<o-d||n>s+d||a<e-d||a>r+d)return!1;if(C0(n,a,t))return!0;if(d>0){for(let h=0,p=t.length-1;h<t.length;p=h++)if(Os(n,a,...t[p],...t[h])<d)return!0}return!1}}function nh(t){const o=t.water,e=Xs.area(o.map(([r,n])=>new W0(r,n)));if(!Number.isFinite(e)||!e||o.some(([r,n],a)=>{const[d,h]=o[(a+1)%o.length],[p,m]=o[(a+2)%o.length];return d===r&&h===n||p===r&&m===n}))throw Error("Invalid water outline: "+t.id);const s=e<0?[...o].reverse():o;return{...t,water:s,wet:Xl(s),apron:Xl(t.deck)}}const bs=nh({id:"north",centre:[-176.66,20.09],water:N5,deck:C5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),xc=nh({id:"middle",centre:[-128.57,91.95],water:F5,deck:rl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),V5=bs.wet,B5=xc.wet;function Zr(t,o){return bs.apron(t,o)||xc.apron(t,o)}function sh(t){function o(s,r){t.beginPath();for(const[n,a]of s)t.lineTo(n,a);t.closePath(),t.fillStyle=r,t.fill()}function e(s,r){t.strokeStyle=r,t.lineWidth=s,t.stroke()}return{draw:o,edge:e}}function $5(t,{deck:o,water:e}){t.save();const{draw:s,edge:r}=sh(t);s(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),s(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let n=0;n<8;n++)r(.72+n*.03,"#00000e");t.restore()}let Uc;const ah=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function rh(){if(Uc)return Uc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:s,edge:r}=sh(o);for(const[a,d,h,p]of[[0,-189,8,bs],[1024,-141,80,xc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-d*e,-h*e),o.lineJoin="round",!a){const m=Wr.surfaces.find(g=>g.id==="north-pool-lawn");s(m.outline,"#004000");for(const g of Wr.surfaces)if(g.finish==="crazy-paving"){g.outline&&s(g.outline,"#400000");for(const l of g.lines??[]){o.beginPath();for(const[c,f]of l)o.lineTo(c,f);r(g.width,"#400000")}}}$5(o,p),o.restore()}const n=new Y1(t);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=F1,Uc=n,n}const[Oc,Zl]=io.gateway.points,z1=a0(io.lane.from,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),L1=a0(Oc,[Zl[0]-Oc[0],Zl[1]-Oc[1]]),ch=-we(L1,z1.ox,z1.oz)[1]/(L1.cx*z1.ax+L1.cz*z1.az),Le=a0(pt(z1,ch,0),[L1.cx,L1.cz]),g0=a0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),y0=.6,Fo=zo.end,Oo=zo.risers,{foot:Hc,toward:Kl}=Kn.steps,J1=a0(Hc,[Kl[0]-Hc[0],Kl[1]-Hc[1]]),wo=a0(ya.axis.origin,ya.axis.along),Kr={id:"elena-south",name:"Calle Elena (south)",pts:G2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},wn=a0(I0.foot,[I0.toward[0]-I0.foot[0],I0.toward[1]-I0.foot[1]]),ih=R5(J1,wn),cl=15.8,n1=[-154.45,99.4],Jr=pt(wn,cl,0),J0=a0(n1,[Jr[0]-n1[0],Jr[1]-n1[1]]),rn=Math.hypot(Jr[0]-n1[0],Jr[1]-n1[1]),lh={id:"eva-west",name:"Calle Eva",pts:[Kr.pts[Kr.pts.length-1],I0.foot,pt(wn,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},hh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],n1],hw:.85,front:2.3,walk:[0,99],kind:2},gn=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[io.lane.from,io.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Kr,hh,lh],ze=a0(so.frame.origin,so.frame.along),pn=so.frame.length,r0=so.frame.halfWidth,He=so.level.rise,vs=He+2.65,An=.087,U1=.94,ka=.94,r1=so.doors.map(t=>{const o=Math.max(t.along,so.level.rampLength+ka+.26+t.width/2),e=t.width/2+.26+ka/2;return{...t,along:o,bays:[o-e,o+e]}});function _i(t,o,e=0){return Math.abs(o)<=r0+U1-e&&r1.some(s=>s.side*o>0&&s.bays.some(r=>Math.abs(r-t)<ka/2-e))}const fr=v1.points.map(([t,o])=>we(ze,t,o)),Q0={a0:pn,a1:(fr[0][0]+fr[1][0])/2,hw:Math.abs(fr[0][1]-fr[1][1])/2},U5={a0:-1.6},So={a0:Q0.a1,a1:Q0.a1+5,hw:1.7,path:.95},po=a0([-170.75,68.45],[.3,.954]),Pn=1.15,cn=7.4,L0=1.45,jn=y0+2.85,Ei=[-176.66,20.09],Gi=[-128.57,91.95],O5=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Uo=[{id:"walk-apron",f:ze,a0:U5.a0,a1:.02,c0:-r0,c1:r0,kind:1,y:0},{id:"walkway",f:ze,a0:0,a1:pn,c0:-r0,c1:r0,kind:2,y:He},{id:"walk-court",f:ze,a0:Q0.a0,a1:Q0.a1,c0:-Q0.hw,c1:Q0.hw,kind:2,y:He},{id:"miguel",f:po,a0:0,a1:cn,c0:-L0,c1:L0,kind:2,y:y0},{id:"junction",f:a0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ze,a0:So.a0,a1:So.a1-.5,c0:-.95,c1:So.path,kind:1,y:He},{id:"miguel-return",f:J0,a0:-.25,a1:rn,c0:-1.27,c1:1.27,kind:2,y:y0}];function H5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:s,risers:r}=so.level;return o>e[0]?Math.min(1,t/s)*He:He*r.filter(n=>t>=n).length/r.length}function Y5(t,o){return t<0?0:t>=I0.end?.5+(y0-.5)*Math.min(1,(t-I0.end)/(cl-I0.end)):o>=I0.across[0]&&o<=I0.across[1]?.5*I0.risers.filter(e=>t>=e).length/I0.risers.length:.5*t/I0.end}function il(t,o){const e=T5(t,o);if(e!==void 0)return e;const s=S3(t,o);if(s!==void 0)return s;const r=l3(t,o);if(r!==void 0)return r;const n=E3(t,o);if(n!==void 0)return n;const a=z5(t,o);if(a!==void 0)return a;const[d,h]=we(ze,t,o);if(d>=0&&d<=pn&&Math.abs(h)<=r0)return H5(d,h);if(_i(d,h))return He+An;if(d>pn&&d<=Q0.a1&&Math.abs(h)<=Q0.hw||d>Q0.a1&&d<=So.a1+.3&&Math.abs(h)<=So.hw+.3)return He;const[p,m]=we(J1,t,o);if(p>=0&&p<=Kn.steps.end&&Math.abs(m)<=Kn.steps.width/2)return ls*Kn.steps.risers.filter(k=>p>=k).length/Kn.steps.count;const g=ih.height(t,o);if(g!==void 0)return g;const[l,c]=we(g0,t,o);if(l>0&&Math.abs(c)<2.2)return l>=Fo?y0:c>=zo.across[0]?y0*Oo.filter(k=>l>=k).length/Oo.length:y0*l/Fo;const[f,v]=we(wn,t,o);if(f>=0&&f<cl+1.1&&Math.abs(v)<1.1)return Y5(f,v);const[i,w]=we(J0,t,o);if(i>-.5&&i<=rn&&Math.abs(w)<1.4)return y0;const[x,y]=we(po,t,o);return x>-1&&x<cn+1&&Math.abs(y)<2||ys(hh,t,o).d<2?y0:0}function ys(t,o,e){let s={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<t.pts.length;n++){const a=t.pts[n],d=t.pts[n+1],h=d[0]-a[0],p=d[1]-a[1],m=Math.hypot(h,p);let g=((o-a[0])*h+(e-a[1])*p)/(m*m);g=Math.max(0,Math.min(1,g));const l=a[0]+h*g,c=a[1]+p*g,f=Math.hypot(o-l,e-c);f<s.d&&(s={d:f,s:r+g*m,side:Math.sign(h*(e-a[1])-p*(o-a[0]))}),r+=m}return s}function on(t,o,e,s=0){const[r,n]=we(t.f,o,e);return r>=t.a0-s&&r<=t.a1+s&&n>=t.c0-s&&n<=t.c1+s}function G0(t,o,e,s,r){return[pt(t,o,s),pt(t,e,s),pt(t,e,r),pt(t,o,r)]}function X5(t,o){const e=[];for(let s=0;s+1<t.pts.length;s++){const r=t.pts[s],n=t.pts[s+1],a=n[0]-r[0],d=n[1]-r[1],h=Math.hypot(a,d),p=a/h,m=d/h,g=-m*o,l=p*o,c=.02;if(e.push([[r[0]-p*c+g,r[1]-m*c+l],[n[0]+p*c+g,n[1]+m*c+l],[n[0]+p*c-g,n[1]+m*c-l],[r[0]-p*c-g,r[1]-m*c-l]]),s>0){const f=[];for(let v=0;v<16;v++){const i=v/16*Math.PI*2;f.push([r[0]+Math.cos(i)*o,r[1]+Math.sin(i)*o])}e.push(f)}}return e}function No(t,o,e,s){const r=o.map(([n,a,d])=>[n,s??a-e,d]);if(r.some((n,a)=>!(n[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let n=0;n<4;n++){const a=(n+1)%4;t.quad(r[n],r[a],o[a],o[n])}}function c1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let g=1;g<=e;g++){const l=o[g-1],c=o[g];for(let f=0;f<4;f++){const v=(f+1)%4;t.quad(l[f],l[v],c[v],c[f])}}const[s,r,n,a]=o[0];t.quad(a,n,r,s);const[d,h,p,m]=o[e];t.quad(d,h,p,m)}function za(t,o){c1(t,o.map(({left:e,right:s,base:r,top:n})=>{if(!(n>r)||e[0]===s[0]&&e[1]===s[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],n,e[1]],[s[0],n,s[1]],[s[0],r,s[1]]]}))}function eo(t,o,e,s,r,n=[]){if(!(s>e))throw Error("Wall needs positive thickness");const a=[r,...n].map((g,l)=>{const c=g[0],f=g.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(g=g.slice(0,-1));const v=Vo(g);if(!v)throw Error("Empty wall contour");return v>0==(l===0)?g:[...g].reverse()}),d=([g,l],c)=>{const[f,v]=pt(o,g,c);return[f,l,v]},h=a.map(g=>g.map(([l,c])=>new W0(l,c))),p=Xs.triangulateShape(h[0],h.slice(1)),m=a.flat();for(const g of[-1,1]){const l=t.vertexCount,c=[o.cx*g,0,o.cz*g];for(const f of m)t.vertex(d(f,g<0?e:s),c,...f);for(const[f,v,i]of p)g>0?t.tri(l+f,l+v,l+i):t.tri(l+f,l+i,l+v)}for(const g of a)g.forEach((l,c)=>{const f=g[(c+1)%g.length];t.quad(d(l,e),d(f,e),d(f,s),d(l,s))})}const Z5=()=>$e({key:"eva-mat",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.018)-.5);
  float studs=(1.-smoothstep(.26,.43,max(d.x,d.y)))*(1.-smoothstep(.005,.014,fw))*step(.55,n.y);
  float dust=fbm2(uv*7.);
  float grain=vnoise2(uv*132.);
  s.albedo=mix(vec3(.222,.052,.045),vec3(.46,.157,.12),dust)*(.72+.42*studs+.24*grain);
  s.height=.0016*studs+.00035*grain;
  s.rough=.88-.15*studs;
  return s;
}`}),K5=()=>$e({key:"eva-cover",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float r=length(uv);
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.017)-.5);
  float bars=smoothstep(.32,.46,max(d.x,d.y));
  float rings=smoothstep(.55,.86,cos(r*420.));
  float rim=smoothstep(.167,.171,r);
  float relief=mix(rings,bars,smoothstep(.071,.076,r)*(1.-rim));
  relief=mix(relief,.35,smoothstep(.005,.016,fw))*step(.7,n.y);
  float oxide=fbm2(uv*29.);
  s.albedo=mix(vec3(.105,.042,.03),vec3(.36,.18,.105),oxide)*(.6+.82*relief);
  s.height=.0017*relief+.0006*oxide;
  s.rough=.85-.34*relief;
  return s;
}`});function dh(t,o,e){const s=Ot(2708),r=t($e({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),n=t(o.bark),a=new rt(0,1,0),d=M=>M.toArray();function h(M,P,A,E=A*.65){E=Math.max(E,.0035);const j=P.clone().sub(M).normalize(),_=j.clone().cross(Math.abs(j.y)>.96?new rt(1,0,0):a).normalize(),I=j.clone().cross(_),G=A>.036?8:3;let T=M.clone().addScaledVector(_,A),L=P.clone().addScaledVector(_,E);for(let q=1;q<=G;q++){const W=Math.PI*2*q/G,C=_.clone().multiplyScalar(Math.cos(W)).addScaledVector(I,Math.sin(W)),F=M.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,E);n.quad(d(T),d(F),d(V),d(L)),A>.024&&(n.quad(d(M),d(F),d(F),d(T)),n.quad(d(P),d(L),d(L),d(V))),T=F,L=V}}function p(M,P,A,E,j,_=0,I=s,G=1){if(A<.001)return;const T=Math.cos(P),L=Math.sin(P),q=M.clone().add(new rt(T*A,E,L*A*G)),W=M.clone().lerp(q,.49);W.y+=A*.21,r.seed=_+I();for(const C of[-1,1]){const F=W.clone().add(new rt(L*j*C,-j*.38,-T*j*C*G)),V=M.clone().lerp(q,.81).add(new rt(L*j*C*.66,A*.08,-T*j*C*G*.66));r.quadUV(d(M),d(F),d(V),d(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function m(M,P,A,E=0,j=1){const _=s()*6;for(let I=0;I<A;I++){const G=P*(.51+.6*s());p(M,_+I*2.4,G,G*(s()*1.9-.96),G*(E?.43:.24),E,s,j)}}function g(M,P,A,E,j=0){const _=n.idx.length,I=r.idx.length;for(let G=0;G<E*(.55+e*.45);G++){const T=G*2.4,L=A*Math.sqrt(s()),q=M.clone().add(new rt(Math.cos(T)*L,P*(.5+s()*.51),Math.sin(T)*L));h(M,q,.009,.003);for(let W=1;W<=3;W++)m(M.clone().lerp(q,W/3),.089+A*.13,6);j&&s()<.23&&m(q,.048,7,j)}M.x>a1-A-.12&&M.x<ks[1]+A+.12&&M.z>1&&(n.idx.length=_,r.idx.length=I)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=M;A<P;A+=.14)g(new rt(A,R0(A)+.05,1.31),.35+s()*.059,.137,9);for(let A=M+.51;A<P;A+=1.26+s()*.75)g(new rt(A,R0(A)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=M;A<P;A+=.26)g(new rt(A,M>32?.66:R0(M)+.26,M>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function l(M,P,A,E,j){const _=M.clone().add(new rt(Math.cos(P)*A,A*(.31+s()),Math.sin(P)*A));if(M.x<22?(E===3&&(_.y+=.76*A),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),j>.035){const I=M.clone().lerp(_,.43);I.y-=.09*A,I.x+=.11*A*Math.sin(P),h(M,I,j,j*.83),h(I,_,j*.83,j*.64)}else h(M,_,j,j*.64);if(E)for(let I=0;I<3;I++)l(_,P+I*2.1+s(),A*.66,E-1,j*.56);else{const I=M.x<22?.315:.263;for(let G=0;G<4;G++)m(M.clone().lerp(_,.25*(G+1)),I,9)}}const c=new rt(31.47,.82,-3.05),f=t(o.pot);for(let M=0;M<20;M++){const P=(A,E,j)=>[c.x+Math.cos(A*Math.PI/10)*E,j,c.z+Math.sin(A*Math.PI/10)*E];f.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),f.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),t(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const v=new rt(31.31,2.14,-2.91);h(c,v,.042);for(let M=0;M<8;M++)l(v,M*2.4,.23+.03*M,1,.018);g(new rt(31.47,1.21,-3.05),.32,.21,14);const i=new rt(17.34,.87,-1.31),w=new rt(17.04,2.73,-1.03),x=new rt(17.37,1.63,-1.26),y=[[i,.135],[i.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(w,.22),.099],[w,.078]];for(let M=0;M<12;M++){let P=function(A,E){const[j,_]=y[A],I=E*Math.PI/6;return d(j.clone().add(new rt(Math.cos(I)*_,0,Math.sin(I)*_)))};for(let A=1;A<y.length;A++)n.quad(P(A-1,M),P(A,M),P(A,M+1),P(A-1,M+1));n.quad(d(w),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=x.clone().lerp(w,M<0?.39:.68),A=P.clone().add(new rt(M*.24,.32,.055)),E=A.clone().add(new rt(M*.46,.43,.19));h(P,A,.069,.054),h(A,E,.057,.039),l(E,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)l(w,M*2.4,.32+s()*.2,2,.028);for(let M=0;M<6;M++)l(w,M*1.04,.73+s()*.36,3,.081);for(let M=0;M<5;M++){const P=new rt(8.97+s()*.77,.83,-2.98+s()*.5),A=P.clone().add(new rt(s()*.48-.24,1.1+s(),s()*.54-.27));h(P,A,.094,.063);for(let E=0;E<9;E++){const j=.5+M*.82+E*Math.PI+.24*s(),_=A.clone().add(new rt(Math.cos(j)*s()*.83,.32+s()*.76,Math.sin(j)*s()*.87));h(A,_,.03,.015);const I=.29+s()*.73,G=.53+s()*.91,T=.213+s()*.14;r.seed=.18+s()*.77;const L=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=_,F=_.clone().add(new rt(q*.005*W,0,-L*.005*W));for(let V=1;V<=9;V++){const $=V/9,N=T*Math.pow(Math.sin(Math.PI*$),.56),H=.24*Math.sin($*Math.PI),Z=_.clone().add(new rt(L*I*$,G*$+H,q*I*$)),ht=Z.clone().add(new rt(q*N*W,-N*(.35+.27*Math.sin($*11+M)),-L*N*W)),gt=(V-1)/9;if(V===1||V===9||(E+3*M+V*2+W)%13!==0)r.quadUV(d(C),d(Z),d(ht),d(F),[.5,gt],[.5,$],[.5+.5*W,$],[.5+.5*W,gt]);else{const jt=F.clone().lerp(ht,.8);r.quadUV(d(C),d(Z),d(jt),d(F),[.5,gt],[.5,$],[.5+.5*W,$],[.5+.5*W,gt])}C=Z,F=ht}}}}const k=Ot(2706);function z(M){let P=M;const A=3+Math.floor(k()*5);for(let E=0;E<A;E++){const j=P.clone().add(new rt(k()*.13-.065,-.108,-.027));h(P,j,.008,.006);for(let _=0;_<6;_++){const I=.086+k()*.105;p(j,_*2.4+E,I,I*(k()-.72),I*.32,0,k)}P=j}}function S(M,P,A,E,j=1){const _=(G,T,L,q=0)=>m(G,T,L,q,j),I=M.clone().lerp(P,.68);M.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,h(M,I,.032),h(I,P,.024);for(let G=0;G<6;G++){const T=.28+.12*G,L=M.clone().lerp(I,T),q=G%2?1:-1,W=L.clone().add(new rt((.09+s()*.21)*q,.21+s()*.19,(M.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=L.clone().lerp(W,C/4),V=F.clone().add(new rt(q*(.06+.17*s()),s()*.29-.095,(M.z>0?-1:1)*.085*j));h(F,V,.005,.002),_(V,.165,6),E&&G>2&&s()<.42&&_(V,.065,6,E)}h(L,W,.009),_(W,.177,9),_(L,.126,6)}for(const G of[-1,1]){let T=P;for(let L=1;L<=12;L++){const q=P.clone().addScaledVector(A,L*G/12);q.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+M.x)-.095*s(),h(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&L%2===0&&z(q);for(let W=0;W<6;W++){const C=q.clone().add(new rt(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*j));h(q,C,.004),_(C,.194,8),_(q.clone().lerp(C,.49),.154,5),E&&s()<.71&&_(C,.099,9,E)}T=q}}}for(const[M,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new rt(M,R0(M),P),new rt(M,R0(M)+2.06,P-.04),new rt(M===16.63?1.34:M===22?1.02:1.81,0,0),A);S(new rt(27.6,.94,.94),new rt(27.6,2.78,.935),new rt(.78,0,0),1,.165),S(new rt(28.87,.86,-1.22),new rt(28.68,3.68,-1.19),new rt(1.49,0,0),1),S(new rt(33.73,.66,-2.05),new rt(34.33,3.38,-.89),new rt(0,0,1.32),1),S(new rt(11.27,.77,-5.43),new rt(11.24,2.67,-4.58),new rt(0,0,1.68),1),S(new rt(24.05,.63,1.69),new rt(24.09,2.74,2.16),new rt(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new rt(M,.68,-2.03);for(let A=0;A<13;A++)p(P,A*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new rt(M,R0(16.3)+.295,-1.13);for(let A=0;A<9;A++)p(P,A*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const M of[18.52,20.86]){const P=new rt(M,.65,4.1);h(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)g(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const u=new rt(17.86,3.17,3.82);h(new rt(18,.65,3.82),u,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,A=Math.cos(P),E=Math.sin(P);let j=u;for(let _=1;_<=17;_++){const I=_/17,G=u.clone().add(new rt(A*I*1.43,2.37*I-(1.1+M*.128)*I*I,E*I*1.43));h(j,G,.013*(1-I*.8));for(const T of[-1,1])p(G,P+T*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);j=G}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new rt(M,R0(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)g(new rt(M,R0(M)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const J5=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    // IMG_2537. The low step admits more light than a full-height wall.
    // The contact term in common.ts already shadows this narrow strip.
    float landing = elenaHall ? smoothstep(1.51,1.68,lp.x)*(1.-smoothstep(5.22,5.39,lp.x)) : 0.;
    shade += mix(.24,.065,landing)*smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four beds.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(max(vec2(min(d.x,d.y),abs(abs(lp.y)-.93))-vec2(.339,.198),vec2(0.)));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.25 * (1.0 - smoothstep(0.0,0.09,small));
      shade += mix(.25,.075,landing)*smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      // A ray beyond its portal contributes nothing. Negative travel
      // can otherwise collapse the blur radius to zero in the court.
      float dist = max(0.0, da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.31 + min(rough,0.42) * 0.26 * dist;
        // The pale arch cuts off the blue core above the springing line.
        // Across the opening the cooler sky gives way to sunlit stucco.
        float lateral = off / width;
        float sky = exp(-lateral*lateral) * (1.0 - smoothstep(1.88,2.85+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 skyTint = mix(vec3(0.61,0.83,1.16),vec3(1.0,0.84,0.61),uSkyWarm);
        vec3 tint = mix(skyTint,vec3(1.04,0.9,0.67),smoothstep(-0.38,0.76,lateral));
        float intensity = da > 0.0 ? 10.8 : 3.0;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.42 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[Q5,pr]=e1,tf=`
  vec2 offsetMP=wp.xz-vec2(${fe(Ts.ox)},${fe(Ts.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${fe(Ts.ax)},${fe(Ts.az)})),
               dot(offsetMP,vec2(${fe(Ts.cx)},${fe(Ts.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${fe(Za.paving.along[0])} && mp.x<${fe(e1[0].a)} &&
       mp.y>=${fe(Za.paving.across[0])} && mp.y<=${fe(Za.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${e1.map(({a:t,b:o,l:e,r:s,t:r,s:n})=>`
    if(mp.x>=${fe(t)} && mp.x<${fe(o)}) bounds=mix(vec2(${fe(e)},${fe(r)}),vec2(${fe(s)},${fe(n)}),(mp.x-${fe(t)})/${fe(o-t)});`).join("")}
    bool apron=mp.x>=${fe(Nc.along[0])} && mp.x<${fe(Nc.along[1])} && mp.y<${fe(Nc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${fe(zi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${fe(pr.a)} && mp.x<${fe(pr.b)})
        right=mix(${fe(Q5.s)},right,smoothstep(${fe(pr.a)},${fe(pr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${fe(zi.columns)}*pitch/(right-bounds.x),mp.x-${fe(e1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Yc(t){return t.slice(1).reduce((o,[e,s],r)=>{const[n,a]=t[r];return`(${o} + ${fe(+(e-n).toFixed(4))} * westRamp(${fe(a)},${fe(s)},p.y))`},fe(t[0][0]))}const R1=H1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),fh=Wr.surfaces.find(t=>t.id==="north-pool-lawn-path"),ef=fh.lines[0].slice(7,17),Xc=R1.slice(1).map(([t,o],e)=>{const s=t-R1[e][0],r=o-R1[e][1],n=Math.hypot(s,r);return[-r/n,s/n]}),of=R1.map(([t,o],e)=>{const[s,r]=Xc[Math.max(0,e-1)],[n,a]=Xc[Math.min(e,Xc.length-1)],d=fh.width/(1+s*n+r*a);return[t+d*(s+n),o+d*(r+a)]}),nf=new hn(ze.ox,ze.oz,ze.ax,ze.az),ph=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Jl(t=new me(1,1,1),o="stucco"){return $e({key:o,uniforms:{uTint:{value:t},uWalkF:{value:nf}},surface:ph+`
uniform vec3 uTint;
uniform vec4 uWalkF;
float stuccoFloor(vec3 wp){
  // the walkway, its court and the garden passage stand on a 0.4 m platform; everything else on the street
  vec2 q = wp.xz - uWalkF.xy;
  float a = dot(q, uWalkF.zw);
  float c = dot(q, vec2(-uWalkF.w, uWalkF.z));
  return (a > -0.4 && a < 32.0 && abs(c) < 2.35) ? 0.4 : 0.0;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float fw = pfwidth(q);
  float rMid = 1.0 - smoothstep(0.01, 0.025, fw);
  float rFine = 1.0 - smoothstep(0.003, 0.008, fw);
  float vert = step(abs(wn.y), 0.7);
  float yf = wp.y - stuccoFloor(wp);
  vec2 westRel=wp.xz-vec2(-194.62,82.22);
  vec2 westDir=normalize(vec2(.859,-.512));
  float ws=dot(westRel,westDir);
  float wo=dot(westRel,vec2(-westDir.y,westDir.x));
  // Include the whole terminal return, otherwise the floor datum jumps
  // halfway along its exposed west face.
  bool returnWall=ws>11.45 && ws<11.76 && ((wo>.78 && wo<3.31) || (wo< -1.85 && wo> -3.16));
  bool planterWall=ws>6.38 && ws<10.12 && wo< -.99 && wo> -2.4;
  bool westWall=returnWall || planterWall || (ws>11.45 && ws<25.66 && wo>.78 && wo<1.92);
  if(westWall) yf=wp.y-(planterWall ? mix(.95,.57,clamp((ws-6.4)/3.7,0.,1.)) : .59);
  // one even coat: the slight change of tone stays neutral, so it never reads as a stain
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.89, 0.87) * uTint * (0.98 + 0.04 * big);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // crevice: soft occlusion where the wall meets the floor
  float crev = (1.0 - smoothstep(0.0, 0.35, yf)) * vert;
  base *= 1.0 - 0.18 * crev;
  // IMG_2203. Mask the finite stretch of white render facing the east
  // portal. Leave the adjacent runs and the backing building alone.
  vec2 offset = wp.xz - uWalkF.xy;
  float station = dot(offset,uWalkF.zw);
  float lateral = dot(offset,vec2(-uWalkF.w,uWalkF.z));
  float eastWall = (1.0-smoothstep(.03,.08,abs(station+3.406-.009*lateral)))
    * (1.0-smoothstep(1.8,2.5,abs(lateral))) * vert;
  base = mix(base,vec3(.88,.86,.79)*(.93+.1*trowel-.26*crev),eastWall);
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  // hand-rendered lime: big uneven undulations, trowel fans, mid bumps, micro pits; rough matte with smoother trowelled ridges
  float bumps = fbm2(q * 2.2 + 13.0);
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * rFine;
  float rMid2 = 1.0 - smoothstep(0.02, 0.05, fw);
  s.rough = clamp(0.97 - 0.16 * stroke - 0.1 * patchy + 0.06 * pits - 0.08 * trowel, 0.55, 1.0);
  // Seen from a few steps away the render reads smooth and white (IMG_2193, 2245, 2680): only close up do the strokes show.
  float close = mix(0.12, 1.0, 1.0 - smoothstep(0.002, 0.009, fw));
  s.height = (bumps * 0.03 + trowel * 0.026 + stroke * 0.012) * close + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const uh=`
PS risePlaster(float across, float above, float course, float fw){
  PS s = newPS();
  vec2 p = vec2(across+course*1.73,above);
  float wash = vnoise2(p*vec2(9.,6.));
  float strokes = mix(vnoise2(p*vec2(43.,12.)+wash),.5,smoothstep(.009,.026,fw));
  float detail = 1.-smoothstep(.004,.014,fw);
  float grit = (vnoise2(p*96.)-.5)*detail;
  float foot = 1.-smoothstep(0.,.018+.026*wash,above);
  float crest = smoothstep(.167,.204,above+.015*grit);
  float scuff = foot*(.15+.24*strokes)+.09*(1.-wash);
  // A fine irregular split is visible at the lower outside corner.
  if (course < 1.5 && across > .65) {
    float line = abs(across-.756+.36*above+.024*(strokes-.5)+.012*grit);
    scuff += .36*(1.-smoothstep(.0008,.0028+.4*fw,line))*detail
      *(1.-smoothstep(.08,.136,above));
  }
  // IMG_2286/2328. Coarser mineral deposits survive at walking
  // distance. Keep them continuous on the face and the vertical lip.
  float deposit = smoothstep(.47,.8,.72*wash+.28*strokes)
                  *(1.-smoothstep(.025,.085,fw));
  vec3 render = mix(vec3(.75,.635,.50),vec3(.46,.365,.265),deposit);
  s.albedo = mix(render,vec3(.94,.88,.76),crest);
  s.albedo *= max(.18,min(1.07,.84+.32*strokes+.33*grit-scuff));
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function sf(){const{risers:t,stepAcross:o}=so.level;return $e({key:"painted",surface:ph+uh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${fe(g0.ax)},${fe(g0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${fe(g0.ox)},${fe(g0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${fe(Oo[0])} : (course < 1.5 ? ${fe(Oo[1])} : ${fe(Oo[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  // IMG_2196/2327. Unwrap the foot of the riser in metres. Projecting
  // world coordinates against a rotating normal stretches the plaster
  // grain hundreds of times over a short curve.
  bool lowerTurn=false;
  if (wp.y >= 0. && wp.y < .13001 && abs(wn.y)<.1 && abs(wp.x+153.675)<1.5) {
    vec2 delta=wp.xz-vec2(-153.675,55.486);
    vec2 alongDoor=vec2(-.85866534,.51253667);
    float along=dot(delta,alongDoor), depth=dot(delta,vec2(-alongDoor.y,alongDoor.x));
    vec2 arc=vec2(abs(along)-.48,-.92-depth);
    lowerTurn=abs(along)<.601 && depth<-.709 && depth> -1.041
      && (abs(depth+1.04)<.001 || (abs(abs(along)-.60)<.001 && along*dot(wn.xz,alongDoor)>.59)
          || (arc.x>=0. && arc.y>=0. && abs(length(arc)-.12)<.001));
    if(lowerTurn){
      float u=abs(along);
      if(arc.x>0.) u=.48+.12*atan(arc.x,max(1e-6,arc.y))+max(0.,-arc.y);
      q=vec2(sign(along)*u,wp.y);
    }
  }
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,.15)-.006 : wp.y;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(.028,.058,.15-foot) : 0.;
    float base=1.-smoothstep(.003,.035+.12*wash+.017*dash,foot);
    float pit=smoothstep(.24,.48,dash+.61*grit+.16*base);
    float grime=base*(.36+.58*dash+.44*grit)+.29*pit;
    if(!riser) {
      float rim=smoothstep(.34,.46,foot)*(1.-smoothstep(.462,.47,foot));
      grime+=rim*(.12+.24*wash)*(.56+.88*dash);
    }
    s.albedo=vec3(.86,.835,.79)*(.96+.11*wash+.10*dash+.16*grit)
             *(1.-vec3(.58,.73,.88)*grime);
    s.height=.0012*wash+.0014*dash+.0007*grit-.0014*pit;
    s.ao=(1.-.47*under)*(.65+.35*smoothstep(.003,.046,foot));
    s.rough=.85+.12*pit;
    return s;
  }
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2800, 2967 and reverse IMG_2197. Both corner rims see the
  // open crossing after the lane's plaster return falls away. Match
  // the actual bed frame and fade back into the narrow shaded arms.
  if (abs(vPSeed-2800.)<.01 || abs(vPSeed-2197.)<.01) {
    bool fan = vPSeed>2500.;
    vec2 axis = normalize(vec2(19.67,33.76));
    vec2 rel = wp.xz-vec2(-145.08,52.69);
    float west = dot(rel,vec2(-axis.y,axis.x));
    float north = -dot(rel,axis)+.0101*west;
    vec2 arm = vec2(north,abs(west))-.742;
    // Roll off as the normal north-lane fill resumes (stations 38–35).
    float lane = smoothstep(.36,3.36,arm.x);
    float open = (1.-lane)/(1.+2.6*lane)*(1.-smoothstep(1.45,5.6,arm.y));
    if (!fan) open = 1.-smoothstep(.10,.90,max(arm.x,arm.y));
    float height = fan ? .50 : .208;
    float top = max(0.,wn.y);
    float outside = 1.-smoothstep(.005,.12,min(arm.x,arm.y));
    float sky = mix(.14+.86*outside,.36,top)*open;
    float midday = smoothstep(.12,.63,uSunDir.y);
    float fill = uBounce*sky*(.21+4.39*midday)*smoothstep(.002,.095,wp.y);
    s.ao += fill;
    // Soft lime arris, irregular splash line and the fine split visible
    // on the Elena face below the palms. Sizes and wear provisional.
    float roll = 1.-smoothstep(0.,.024,top>.5 ? min(arm.x,arm.y) : height-wp.y);
    float grain = (vnoise2(q*59.)-.5)*(1.-smoothstep(.006,.017,facePixel));
    float wash = vnoise2(q*9.);
    float mark = 1.-smoothstep(.007,.044+.042*wash+.015*grain,wp.y);
    float crack = arm.x-.64-.026*wp.y-.018*(wash-.5)-.007*grain;
    float width = max(.002,facePixel);
    float split = clamp(min(.0025,.5*width+.00125-abs(crack))/width,0.,1.);
    split *= fan && arm.y<.004 ? 1.-smoothstep(.45,.5,wp.y) : 0.;
    s.albedo *= (1.+.064*roll+.10*grain+.065*(wash-.5)-.49*split)
      *(1.-vec3(.14,.21,.29)*mark);
    s.height += .0014*grain+.0012*wash-.0012*split;
    s.rough = .83+.08*grain;
  }

  // IMG_2342. The first lawn returns daylight to the CALLE ELENA
  // limewash. Select its outward face and short end, not the ramp.
  if (wp.y > .098 && wp.y < 2.20 && wp.x < -154. && wp.z > 61. && wp.z < 67.) {
    vec2 wall = vec2(.54593113,.83783005);
    vec2 face = vec2(wall.y,-wall.x);
    vec2 offset = wp.xz-vec2(-157.968,61.397);
    float station = dot(offset,wall);
    float outwards = dot(offset,face);
    bool lime = abs(outwards-.125)<.002 && dot(wn.xz,face)>.999;
    bool endFace = abs(station)<.002 && abs(outwards)<.126 && dot(wn.xz,wall)<-.999;
    if ((lime && station > -.001 && station < 6.35) || endFace) {
      // Provisional projected extent of four metres of turf. Let the
      // indirect term follow the probes, the sun and the bounce control.
      float h = wp.y-.098;
      float lawn = (1.-h*inversesqrt(16.+h*h))*smoothstep(0.,.38,h);
      float open = endFace ? .28 : .64+.36*smoothstep(0.,1.4,station);
      float fill = lawn*open*(1.-smoothstep(4.3,6.35,station))
        *(1.-smoothstep(1.78,2.2,wp.y))*uBounce*smoothstep(0.,.61,uSunDir.y);
      s.ao += .98*fill;
      s.albedo *= 1.+vec3(.035,.012,-.045)*fill;
    }
  }

  vec2 axis = vec2(${fe(ze.ax)},${fe(ze.az)});
  vec2 rel = wp.xz - vec2(${fe(ze.ox)},${fe(ze.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  // IMG_2974, 2456. The north pier shields the backing wall. Return
  // daylight to the narrow street face and leave the reveal in shade.
  // Follow the existing stepped cast and curved lining in elenaRepairs.
  if (along>-.345 && along<.36 && across>1. && across<1.977 && wp.y<2.96) {
    float front = -dot(wn.xz,axis);
    float inner = -dot(wn.xz,vec2(-axis.y,axis.x));
    float fade = 1.-smoothstep(2.34,2.96,wp.y);
    float radius = length(vec2(across,max(0.,wp.y-1.72)));
    if (along>.016 && abs(across-1.65)<.001 && inner>.999) {
      // Provisional occlusion behind the 70 mm return. The higher
      // plinth projects another 45 mm over the existing floor shade.
      float recess = 1.-smoothstep(.02,.36,along);
      s.ao *= 1.-fade*recess*mix(.34,.62,smoothstep(.37,.61,wp.y));
    } else if (along<.044 && radius>1.526
        && (wp.y>.203 || across<1.82 || (abs(along+.321)<.001 && front>.999))) {
      // At grade select the outer face of the foot past the planter
      // joint, leaving the adjoining 201 mm kerb alone.
      float sky = uBounce*(.15+.85*smoothstep(.12,.63,uSunDir.y));
      float street = smoothstep(.66,.98,front);
      float reveal = max(0.,inner);
      float ledge = smoothstep(.60,.98,wn.y);
      // The 53 mm impost and lower plaster bead catch light only
      // along the lip. Feather contact shade down the receiving face.
      float below = 1.681-wp.y;
      float bead = .89-wp.y;
      float shade = (below>0. ? .60*exp(-below/.037) : 0.)
                  + (bead>0. ? .30*exp(-bead/.018) : 0.);
      float lip = smoothstep(1.685,1.699,wp.y)*(1.-smoothstep(1.729,1.735,wp.y))
                + smoothstep(.890,.898,wp.y)*(1.-smoothstep(.919,.935,wp.y));
      float low = smoothstep(.03,.20,wp.y)*(1.-smoothstep(.39,.59,wp.y));
      float light = sky*(1.65*street+.48*ledge+.30*lip+.42*low*reveal);
      float soffit = max(-wn.y,0.);
      float contact = max(shade,.52*soffit);
      s.ao *= mix(1.,(1.+light-.10*reveal)*(1.-contact),fade);
      s.albedo *= 1.-vec3(.07,.045,.008)*reveal*fade;
    }
  }

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  float pitch = ${fe(t[1]-t[0])};
  float rise = ${fe(He/t.length)};
  float indexStep = floor((along - ${fe(t[0])}) / pitch + .5);
  float lip = along - (${fe(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${fe(t.length)}
      && across > ${fe(o[0])} && across < ${fe(o[1])}
      && drop >= -.001 && drop <= rise + .004
      && ((abs(lip) < .001 && abs(dot(wn.xz,axis)) > .99)
        || (abs(drop) < .001 && wn.y > .99 && lip >= 0. && lip <= .041))) {
    vec2 p = vec2(across + indexStep * 4.3, lip - drop);
    float grain = vnoise2(p * 205.);
    float scrape = fbm2(p * vec2(18.,82.));
    float stain = fbm2(p * vec2(5.,15.));
    float edge = 1. - smoothstep(.002,.019,abs(p.y));
    float chip = smoothstep(.70,.80,.68*scrape + .32*grain + .13*edge) * detail;
    float rub = smoothstep(.51,.74,.64*stain + .36*scrape);
    s.albedo = mix(c,vec3(.35,.30,.25),rub*.66);
    s.albedo = mix(s.albedo,vec3(.21,.17,.13),chip*.87);
    s.height += (.0011*(grain-.5) + .0014*(scrape-.5))*detail - .002*chip;
    s.rough = .78 + .12*chip - .09*edge;
  }
  // IMG_2196 and 2287. The three private steps and planted returns.
  if (wp.y < .451 && abs(wp.x+153.675) < 2.2) {
    vec2 entry = wp.xz-vec2(-153.675,55.486);
    vec2 run = vec2(-.85866534,.51253667);
    float a = dot(entry,run);
    float depth = dot(entry,vec2(-run.y,run.x));
    if (abs(wn.y) < .1 && a > -1.36 && a < 1.581 && depth > -1.121 && depth < -.379) {
      // Three 150 mm courses capped with 20 mm clay. The first tread
      // is wider, with a short white cheek at each end of the second.
      float course = floor((depth+1.04)/.33+.5);
      float width = course < .5 ? .60 : .50;
      float above = wp.y-.15*course;
      bool riser = lowerTurn || (abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99);
      if(lowerTurn) above=wp.y;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser && !lowerTurn ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
      float speck = vnoise2(q*vec2(19.,56.));
      float age = smoothstep(.27,.73,.52*n+.48*speck);
      float damp = 1.-smoothstep(.009,.055+.052*age,base);
      float seam = 1.-smoothstep(.002,.034,base);
      s.albedo *= 1.-.23*seam-.17*under-.11*corner;
      s.albedo *= 1.-vec3(.17,.21,.25)*age*(.26+.74*damp);
      s.height += .00038*(speck-.5)*detail;
      s.rough += .075*age;
    }
    // Dull earth-coloured mortar 3 mm below the clay. Match the inset
    // bed and its vertical edges, leaving the painted riser tops white.
    if (abs(a) < .60 && wp.y > .129 && wn.y > -.1) {
      float tread = floor(wp.y/.15+.5);
      float recess = .15*tread-wp.y;
      float front = -1.04+.33*(tread-1.);
      float back = min(front+.33,-.09);
      if (abs(a) < (tread < 1.5 ? .5992 : .4992)
          && depth > front+.0018 && depth < back-.0008
          && recess > .0028 && recess < (wn.y > .9 ? .0032 : .0202)) {
        s.albedo *= vec3(.31,.205,.14);
        s.rough = .93;
      }
    }
  }
  return s;
}`})}const mh=`
float g_fw = 0.001; // metres per pixel at this fragment (set by the surfaces that filter their detail)
/** 1 while a feature of this size (m) is well resolved, fading to 0 once it is smaller than about two pixels. */
float resolved(float size){ return 1.0 - smoothstep(size * 0.25, size * 0.6, g_fw); }
vec3 terracottaTile(vec2 p, float tsz, float salt, out float rough, out float h){
  Tile t = tileLattice(p, vec2(tsz), 0.0);
  float id = hash21(t.id + salt);
  float id2 = hash21(t.id + 17.3 + salt);
  vec3 c = mix(vec3(0.40, 0.155, 0.08), vec3(0.56, 0.24, 0.12), id);
  c *= 0.86 + 0.22 * id2;
  float mott = fbm2(p * 5.5 + id * 10.0);
  c *= 0.82 + 0.34 * mott;
  float chip = smoothstep(0.75, 0.9, vnoise2(p * 30.0 + id * 3.0)) * (1.0 - smoothstep(0.0, 0.02, t.edge)) * resolved(0.03);
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.0035 - gw * 0.5, 0.0075 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.012));
  vec3 gc = vec3(0.17, 0.14, 0.11);
  c = mix(c, c * 0.72, chip);
  c *= 0.9 + 0.22 * hash21(t.id + 41.0 + salt);
  c = mix(c, gc, grout);
  rough = mix(0.42 + 0.3 * mott, 0.95, grout);
  float pores = vnoise2(p * 95.0) * resolved(0.02);
  h = (-grout * 0.0035 + (1.0 - grout) * (0.0012 * pores + 0.0016 * smoothstep(0.0, 0.025, t.edge)) - chip * 0.001) * resolved(0.01);
  return c;
}
// Carry the same clay mask into the reflected light calculation.
float g_elenaClay = 0.;
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, float apron, float flight, float course,
                  float lane, vec2 lanePixel, vec2 risePixel, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  // IMG_2286/2540. The rise shows more variation between clay squares
  // than within each one. Retain pinholes and the existing joint pattern.
  float wear=mix(fbm2(local*9.),.49,.83*flight);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  // IMG_2196 / 2287. Light worn faces at the garden steps, with most
  // colour change between slabs. Keep the relief, grid and joints intact.
  vec3 biscuit=mix(vec3(.55,.293,.19),vec3(.69,.402,.261),id);
  biscuit*=.93+.14*wear+.07*grain-.22*pits-.04*dark;
  clay=mix(clay,mix(biscuit,vec3(.74,.53,.39),.08*wash),apron);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  float coverage=joint;
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
  // IMG_2286. The tread grid restarts at each nose. Give each inset
  // its own firing tone and broken pale edges, leaving the landing alone.
  if(flight>0. && (course==0. || t.id.x==0.)) {
    float kiln=hash21(t.id+vec2(7.*course+.71,.71));
    vec2 face=t.local+kiln*13.;
    float speck=(vnoise2(face*31.)-.5)*resolved(.064);
    float grit=(vnoise2(face*78.)-.5)*resolved(.026);
    float scuff=smoothstep(.65,.84,speck+.5+.16*grit)
               *(1.-smoothstep(.014,.032,edge));
    vec3 tone=vec3(.12,.17,.20)*(kiln-.5)+.24*speck+.28*grit;
    // IMG_2265/2540. Redder inserts, dusty cuts and pale lime on
    // the slope. Retain the darker mortar between the raised insets.
    bool slope=course==0.;
    vec3 fired=clay*(1.+tone)*(slope ? vec3(.80,.71,.64) : vec3(.73,.57,.48));
    clay=mix(clay,mix(fired,vec3(.66,.44,.28),.52*scuff),flight);

    // Integrate the existing 19 mm joints separately in each axis.
    // Foreshortening of the rows must not erase the long seams.
    vec2 span=risePixel*vec2(slope ? pitch/.41 : 1.,1.);
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    float width=.0095+(t.edge-edge)*resolved(.048);
    vec2 stripe=clamp(min(vec2(2.*width),.5*span+width-dist)/span,0.,1.);
    stripe=mix(stripe,vec2(.019/pitch),smoothstep(.25*pitch,.65*pitch,span));
    coverage=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),flight);
    vec3 binder=slope ? vec3(.66,.60,.49) : vec3(.36,.30,.23);
    lime=mix(lime,binder*(1.+.38*speck+.46*grit+.32*grain),flight);
  }
  // IMG_2330. Dusty red cotto continues across all four columns.
  // Carry the soft variation through the old apron fade. Keep the
  // cross joints distinct at grazing angles without widening the grid.
  if(lane>0.) {
    float tooth=(vnoise2(local*37.)-.5)*resolved(.06);
    float pore=smoothstep(.31,.45,tooth+.16*grain);
    vec3 fired=mix(vec3(.325,.122,.099),vec3(.49,.227,.172),id);
    fired*=1.+.28*(wear-.49)+.24*tooth+.24*grain-.37*pore-.44*pits;
    clay=mix(clay,fired,lane);
    lime=mix(lime,vec3(.164,.139,.121)*(.86+.28*wear+.26*tooth),lane);
    float width=.0095+.002*tooth;
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    vec2 stripe=clamp(min(vec2(2.*width),.5*lanePixel+width-dist)/lanePixel,0.,1.);
    stripe=mix(stripe,vec2(2.*width/pitch),smoothstep(.25*pitch,.65*pitch,lanePixel));
    joint=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),lane);
    coverage=joint;
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,coverage);
}
vec3 azulejo(vec2 u, float id){
  vec2 a = abs(u);
  float r = length(u);
  float star = smoothstep(0.03, 0.0, abs(max(a.x, a.y) - 0.34)) + smoothstep(0.035, 0.0, abs(a.x + a.y - 0.3 - 0.08 * id));
  float flower = smoothstep(0.16, 0.13, r) * (0.6 + 0.4 * cos(atan(u.y, u.x) * 8.0));
  float m = clamp(star + flower, 0.0, 1.0);
  vec3 blue = mix(vec3(0.03, 0.10, 0.42), vec3(0.06, 0.22, 0.55), id);
  vec3 white = vec3(0.78, 0.78, 0.74);
  vec3 c = mix(white, blue, m);
  c = mix(c, vec3(0.62, 0.42, 0.12), smoothstep(0.07, 0.03, r) * step(0.5, id));
  return c;
}
// IMG_2457 resolves a striped shield within the cobalt circle, with
// four ornaments. Dimensions are estimates in fractions of a 60 mm tile.
float hallInk(vec2 u, bool assorted, float seed){
  vec2 a = abs(u);
  float r = length(u);
  float big = max(a.x,a.y), small = min(a.x,a.y);
  float d;
  if (!assorted) {
    // Round the foot of the shield. Alternate the line direction by
    // turning whole inserts as seen across the field in IMG_2537/2521.
    float shield = max(u.y-.183,length(vec2(u.x,min(0.,u.y+.055)))-.174);
    float bars = abs(abs((u.x-u.y)*.707)-.085)-.043;
    d = min(abs(shield)-.017,max(shield,bars));
    d = min(d,abs(r-.408)-.026);
    vec2 bud = vec2(small,big-.296);
    d = min(d,min(abs(bud.y)+.52*bud.x-.068,bud.x+.55*abs(bud.y)-.066));
    d = min(d,length(a-.391)-.022);
  } else if (seed < .34) {
    // Vertical grille with a dotted edge, IMG_2690.
    d = max(abs(a.x-.084)-.031,a.y-.234);
    d = min(d,max(abs(a.x-.184)-.018,a.y-.249));
    d = min(d,length(vec2(big-.342,mod(small+.058,.116)-.058))-.039);
  } else if (seed < .7) {
    // Blue trefoil inside a diamond.
    d = abs((a.x+a.y)-.405)*.707-.019;
    d = min(d,abs(a.x-.124)+.76*abs(u.y-.017)-.089);
    d = min(d,a.x+.44*abs(u.y-.152)-.074);
    d = min(d,max(a.x-.034,abs(u.y+.108)-.133));
  } else {
    // The small boat is only a silhouette in IMG_2520.
    d = max(a.x-.27-.7*(u.y+.17),abs(u.y+.166)-.051);
    d = min(d,max(abs(u.x+.015)-.019,abs(u.y-.097)-.235));
    d = min(d,max(max(.046-u.x,-.075-u.y),u.x+.58*u.y-.217));
    d = min(d,max(max(u.x+.064,-.065-u.y),-u.x+.52*u.y-.194));
    d = min(d,max(abs(u.y+.301)-.023,a.x-.358));
  }
  float aa = .009 + .5*g_fw/.06;
  return 1.-smoothstep(-aa,aa,d);
}
// Elena: the 17-cell repeat used by the Inspect model. The two lattice
// vectors (4,1), (-1,4) leave one square insert per 4x4 clay tile.
vec3 elenaTile(vec2 p, bool hall, out float rough, out float h, out float glaze){
  vec2 q = p / 0.06;
  vec2 cell = floor(q);
  float k = mod(cell.x - 4.0 * cell.y + 12.0, 17.0);
  bool insertTile = k > 15.5;
  vec2 offset = insertTile ? vec2(0.0) : vec2(mod(k, 4.0), 3.0 - floor(k / 4.0));
  float size = insertTile ? 1.0 : 4.0;
  vec2 f = (fract(q) + offset) / size - 0.5;
  float joint = (0.5 - max(abs(f.x), abs(f.y))) * size * 0.06;
  float seed = hash21(cell - offset);
  // IMG_2520, 2690 and 2457. A plain course frames the mosaic.
  // Provisional cuts fit the existing pebble footprint, with outer
  // joints on the 60 mm grid so no blue insert is cut in half.
  if (hall) {
    vec2 lo = vec2(${fe(so.pebbleMat.along[0])},${fe(so.pebbleMat.across[0])});
    vec2 hi = vec2(${fe(so.pebbleMat.along[1])},${fe(so.pebbleMat.across[1])});
    vec2 outerLo = floor(lo/.06-vec2(2.,2.5))*.06;
    vec2 outerHi = ceil(hi/.06+vec2(2.,2.5))*.06;
    vec2 outside = max(lo-p,p-hi);
    if (max(outside.x,outside.y) >= 0. && all(greaterThanEqual(p,outerLo)) && all(lessThanEqual(p,outerHi))) {
      // Three full tiles, one narrow slip, then four along or
      // three across. The clay course turns through solid corners.
      vec2 pitch = (hi-lo)/vec2(7.+1./3.,6.25);
      vec2 start = lo + 3.*pitch;
      vec2 endCut = hi - vec2(4.,3.)*pitch;
      vec2 first = mix(lo,endCut,step(endCut,p));
      vec2 a = first + floor((p-first)/pitch)*pitch;
      vec2 b = a+pitch;
      vec2 slip = step(start,p)*(1.-step(endCut,p));
      a = mix(mix(a,start,slip),outerLo,1.-step(lo,p));
      b = mix(mix(b,endCut,slip),lo,1.-step(lo,p));
      a = mix(a,hi,step(hi,p));
      b = mix(b,outerHi,step(hi,p));
      vec2 edge = min(p-a,b-p);
      joint = min(edge.x,edge.y);
      f = (p-a)/(b-a)-.5;
      seed = hash21(floor((a+b)*50.));
      insertTile = false;
    }
  }
  float wear = fbm2(p * 8.0 + seed * 5.0);
  float aa = max(g_fw * 0.55, 0.0006);
  float grout = 1.0 - smoothstep(0.0014 - aa, 0.0023 + aa, joint);
  vec3 clay = mix(vec3(0.24,0.061,0.032),vec3(0.41,0.126,0.063),seed) * (0.78 + 0.42 * wear);
  vec3 col = insertTile ? mix(vec3(0.36,0.38,0.42), azulejo(f,seed),resolved(0.045)) : clay;
  if (hall) {
    // IMG_2520: warm fired clay with rubbed edges and assorted cobalt
    // motifs. Keep the existing repeat independent of the glaze patterns.
    float grain = (vnoise2(p * 125.0) - 0.5) * resolved(0.018);
    float lip = 1.0 - smoothstep(0.002,0.008,joint + grain * 0.003);
    if (insertTile) {
      if (cell.x >= floor(${fe(so.frame.length)}/.06)) {
        // Keep the tile spanning the west threshold entirely in the court pattern.
        vec2 u = abs(f);
        float border = max(u.x,u.y);
        float ring = abs(length(f)-0.33);
        float diamond = abs(u.x + u.y - 0.35);
        float stripe = abs(abs(u.x-0.09)-0.065);
        float design = seed < 0.45 ? ring : (seed < 0.76 ? diamond : abs(border-0.37));
        float band = min(design, max(stripe,u.y-0.18));
        float ink = 1.0-smoothstep(0.015,0.06,band);
        vec3 pattern = mix(vec3(1.,.94,.75),vec3(.018,.047,.235),ink);
        col = mix(vec3(.64,.62,.56),pattern,resolved(.044));
      } else {
        float detail = resolved(.044);
        col = vec3(.64,.62,.56);
        if (detail > 0.) {
          // IMG_2520 and 2690 show a mix immediately before the mosaic.
          // Provisional extent and orientation. Keep the original repeat,
          // clay course and joint coverage, including beyond the west arch.
          bool mixed = cell.x >= 22. && cell.x < 38. && abs(cell.y) < 19.;
          vec2 u = mixed || seed < .55 ? f.yx : vec2(f.x,-f.y);
          float ink = hallInk(u,mixed,seed);
          float rub = smoothstep(.55,.81,wear + .35*grain);
          vec3 pattern = mix(vec3(.94,.88,.73),vec3(.012,.026,.107),ink*(1.-.29*rub));
          col = mix(col,pattern,detail);
        }
      }
    } else {
      col = mix(vec3(.34,.097,.043),vec3(.51,.166,.077),seed);
      col *= .78 + .44 * wear + .16 * grain;
      // A worn bevel catches daylight on the side facing the nearer
      // opening. Keep the opposite lip in shade and fade at distance.
      float end = smoothstep(3.4,5.5,p.x);
      float facing = abs(f.x) > abs(f.y) ? f.x * (2.*end-1.) : 0.;
      float bevel = lip * resolved(.029) * (.62 + .76*wear);
      col = mix(col,vec3(.81,.53,.31),bevel * (.29 + .47*facing));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  if (hall) {
    // The clay is polished unevenly. Keep the grout dry and leave
    // subtle changes in the reflected arch across each tile joint.
    float polish = smoothstep(.16,.84,.65 * wear + .35 * seed);
    glaze *= mix(.67,1.22,polish) * smoothstep(.0005,.005,joint);
    rough *= mix(1.13,.84,polish * (1.0-grout));
  }
  // IMG_2537 and 2203: fine pale joints remain readable across
  // the hall. Filter their coverage separately from the glaze mask.
  if (hall) {
    float seam = 1.-smoothstep(.0015-aa,.0027+aa,joint);
    vec3 lime = vec3(.81,.70,.55) * (.82+.32*wear);
    return mix(col,lime,seam * resolved(.029));
  }
  return mix(col,vec3(0.38,0.31,0.24),grout * resolved(0.018));
}
vec3 octagonDot(vec2 p, out float rough, out float h, out float glaze){
  float tsz = 0.24;
  vec2 q = p / tsz;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 a = abs(f);
  float oct = a.x + a.y;
  float cornerCut = 0.78;
  float isDot = step(cornerCut, oct);
  float edgeOct = min(0.5 - max(a.x, a.y), (cornerCut - oct) * 0.7071) * tsz;
  float hid = hash21(id);
  vec3 c = mix(vec3(0.46, 0.15, 0.06), vec3(0.62, 0.24, 0.10), hid);
  c *= 0.85 + 0.3 * fbm2(p * 7.0 + hid * 9.0);
  vec2 dc = (f - sign(f) * 0.5) / 0.22;
  vec2 dr = vec2(dc.x - dc.y, dc.x + dc.y) * 0.7071;
  float dotEdge = (0.5 - max(abs(dr.x), abs(dr.y))) * tsz * 0.22;
  vec2 cid = id + step(0.0, f);
  vec3 dotc = azulejo(dr, hash21(cid + 3.3));
  float de = isDot > 0.5 ? dotEdge : edgeOct;
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.007 + gw, de)) * mix(0.4, 1.0, resolved(0.012));
  // the little azulejo dots collapse to their average colour before they can shimmer
  dotc = mix(vec3(0.42, 0.46, 0.6), dotc, resolved(0.05));
  c = mix(c, dotc, isDot);
  // chipped corners: the odd tile has lost a flake of glaze at a corner, showing paler, rougher biscuit
  float chipSel = step(0.8, hash21(id + 23.7));
  vec2 cn = sign(f) * 0.5;
  float cd = length((f - cn) * tsz);
  float chipN = vnoise2(p * 60.0 + hid * 13.0);
  float chip = chipSel * (1.0 - isDot) * (1.0 - smoothstep(0.018 + 0.02 * chipN, 0.03 + 0.02 * chipN, cd - 0.05 * tsz)) * resolved(0.02);
  c = mix(c, vec3(0.5, 0.3, 0.2) * (0.8 + 0.3 * chipN), chip * 0.85);
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.45, 0.75, fbm2(p * 0.7 + 4.0));
  // the glaze goes satin with distance (Toksvig-style): broad coherent sheen, no point sparkles
  float far = 1.0 - resolved(0.02);
  rough = mix(mix(0.26 + 0.2 * wear, 0.16, sheen) + far * 0.14, 0.95, grout * (1.0 - far));
  // worn satin glaze: only the unworn patches keep a clear coat, so the floor reads deep red, not a milky mirror
  glaze = (1.0 - grout) * (0.22 + 0.18 * smoothstep(0.7, 0.3, wear)) * (1.0 - 0.6 * far);
  h = (-grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de) - chip * 0.0015) * resolved(0.012);
  rough = mix(rough, 0.9, chip);
  glaze *= 1.0 - chip;
  return c;
}
vec2 uMatHalf = vec2(1.0);
// IMG_2457 and 2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the arcs.
  const float pitch = .0195;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .245 - .51 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  delta = delta * turn;
  vec2 centre = m - pitch * delta * detail;
  vec2 margin = halfSize - abs(centre);
  float radius = length(centre);
  // IMG_2457 and 2520. Fold the eight tips onto the tile axes
  // and their diagonals. The pale courses separate slowly at the
  // central stone, then turn back towards each tip at the rim.
  const float sector = .78539816;
  const float rim = .393;
  float theta = radius < .0001 ? 0. : atan(centre.y,centre.x);
  float angle = theta-sector*floor(theta/sector+.5);
  float t = min(radius/rim,1.);
  float bend = sector*t*t;
  float petal = radius*abs(abs(angle)-.5*(sector-bend));
  float ring = abs(radius-rim);
  float edge = min(margin.x,margin.y);
  float frame = abs(edge-.112);
  float line = min(ring,frame);
  // The border stones turn at mitred corners. The inner field
  // follows the changing direction of the petals, even in dark rows.
  vec2 radial = centre/max(.0001,radius);
  vec2 circum = vec2(-radial.y,radial.x);
  vec2 tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
  if (radius < rim) {
    line = min(line,petal);
    tangent = radial-sign(angle)*bend*circum;
  } else {
    line = min(line,.7071*abs(margin.x-margin.y));
  }
  if (ring < .014) tangent = circum;
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.72);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.58,4.65),vec2(1.96,3.48),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(edge-.011));
  float pale = 1.0-smoothstep(.002,.011 + .18*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.147,.132,.119),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.24,.245,.25) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.56,.505,.414) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the provisional stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.002,.014+blur,band);
  vec3 filtered = mix(vec3(.315,.285,.232),cream,.59*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  // One larger, smoothly rounded stone at the centre of the flower.
  float boss = 1.-smoothstep(.011,.019+blur,length(m));
  vec3 field = mix(filtered,mix(mortar,rock,stone),detail);
  return mix(field,cream,boss*resolved(.23));
}
vec3 pebbles(vec2 p, vec2 lp, out float rough, out float h){
  vec2 q = p / 0.028;
  vec2 i = floor(q);
  float md = 9.0, md2 = 9.0; vec2 mid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = hash22(i + g) * 0.8 + 0.1;
    vec2 r = g + o - fract(q);
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mid = i + g; } else if (d < md2) md2 = d;
  }
  float edge = sqrt(md2) - sqrt(md);
  // Villacana pebble rosette (IMG_2520): a field of dark charcoal river pebbles; pale cream pebbles lay a square border,
  // an inscribed circle and a six-petal compass rosette (seed-of-life arcs) with a pale boss at the centre
  float rr = length(lp);
  float lw = 0.04;
  float aw = max(fwidth(rr), 0.006);
  float lines = 0.0;
  // square border line set in from the mat edge, plus a second, finer line just inside it
  vec2 aq = abs(lp);
  float sq = min(uMatHalf.x - aq.x, 1.0 - aq.y);
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(sq - 0.09)));
  lines = max(lines, (1.0 - smoothstep(lw * 0.6 - aw, lw * 0.6 + aw, abs(sq - 0.2))) * 0.9);
  float R = 0.74;
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(rr - R)));
  // six petals: circles of radius R/2 through the centre, kept inside the big circle
  float inner = 1.0 - smoothstep(R - 0.01, R + 0.01, rr);
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976;
    vec2 cc = vec2(cos(a), sin(a)) * (R * 0.5);
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.85 - aw, lw * 0.85 + aw, d)) * inner);
  }
  // outer petal tips: circles of radius R/2 centred on the big circle, clipped to the ring (the compass points)
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976 + 0.5235988;
    vec2 cc = vec2(cos(a), sin(a)) * R;
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.75 - aw, lw * 0.75 + aw, d)) * inner * 0.95);
  }
  lines = max(lines, 1.0 - smoothstep(0.06 - aw, 0.06 + aw, rr));
  // corner fans in the spandrels between the circle and the square
  float corner = step(R + 0.06, rr) * step(sq, 0.6) * step(0.25, sq);
  float fan = 1.0 - smoothstep(lw * 0.7 - aw, lw * 0.7 + aw, abs(length(aq - vec2(uMatHalf.x, 1.0)) - 0.42));
  lines = max(lines, fan * corner);
  float res = resolved(0.028);
  float hv = mix(0.5, hash21(mid), res);
  float hv2 = hash21(mid + 5.7);
  vec3 dark = mix(vec3(0.07, 0.07, 0.075), vec3(0.2, 0.2, 0.21), hv) * (0.9 + 0.2 * hv2);
  vec3 pale = mix(vec3(0.66, 0.63, 0.56), vec3(0.8, 0.77, 0.7), hv);
  // a pebble is pale when its centre sits on a line: crisp pebble-by-pebble edges, no ring smear
  vec3 c = mix(dark, pale, smoothstep(0.35, 0.65, lines) * (uMatHalf.y > 1.0 ? 0.34 : 1.0));
  float mortar = (1.0 - smoothstep(0.05, 0.22, edge)) * res;
  vec3 mc = vec3(0.3, 0.28, 0.25);
  c = mix(c, mc, mortar);
  c = mix(mix(c, mc, 0.2), c, res);
  // matte stone: no clear coat, no glitter
  rough = 0.93;
  h = (1.0 - mortar) * 0.003 * sqrt(clamp(edge, 0.0, 1.0)) * res;
  return c;
}
`;function af(t){const o=mo.hatches.find(n=>n.id==="np-east-deck-hatch"),s=bs.ladders.flatMap(([n,a])=>[n,a]).map(n=>`vec2(${n.map(fe).join(",")})`).join(","),r=Be.degToRad(o.turn);return $e({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:rh()}},surface:mh+N2+uc+`
uniform vec4 uLaneA[${no.segments}]; uniform vec4 uLaneB[${no.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${no.rectangles}]; uniform vec4 uRectB[${no.rectangles}]; uniform vec4 uRectC[${no.rectangles}];
uniform vec4 uMatA[${no.mats}];
${ah}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
// Blend neighbouring world-space scales of short grass. A grazing
// pixel can resolve several times more blades across than along the
// view. Project its footprint into each clump's own pair of axes.
float gateTuft(vec2 p, mat2 blades, vec2 dx, vec2 dy) {
  vec2 span=max(abs(blades*dx),abs(blades*dy));
  // Filter each axis independently. Foreshortening along the path
  // should not blur resolved blades across the width of the lawn.
  vec2 lod=log2(max(vec2(1.),span/.78));
  vec2 q=(blades*p)*exp2(-floor(lod)), blend=fract(lod);
  float row=mix(vnoise2(q),vnoise2(q*vec2(.5,1.)),blend.x);
  float nextRow=mix(vnoise2(q*vec2(1.,.5)),vnoise2(.5*q),blend.x);
  return mix(row,nextRow,blend.y)-.5;
}
vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = mix(0.3, vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0)), resolved(0.02));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.94 + 0.065 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.37, 0.73, fbm2(p * 0.55 + 6.0) + 0.22 * (blades-0.25));
  c = mix(c, vec3(0.29, 0.235, 0.096), dry * (p.y<32.0 ? 0.7 : 0.32));
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  g_fw = pfwidth(p);
  vec2 tuftPixel = max(abs(dFdx(p)),abs(dFdy(p)));
  bool middle = p.y > 82.0;
  vec3 plan = readPool(p, middle);
  if (wp.y < 0.05 && plan.r > 0.5) discard;
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  bool elenaHall = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  // Freeze Elena station coordinates before the other lanes choose their grids.
  vec2 northGrid = grid;
  // Capture the two directional footprints before selecting a lane.
  vec2 northPixel = max(fwidth(northGrid),vec2(.003));
  vec2 grassDx=dFdx(northGrid), grassDy=dFdy(northGrid);
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${no.segments}; i++) {
    if (uLaneB[i].x <= 0.0) continue;
    vec2 a = uLaneA[i].xy, b = uLaneA[i].zw;
    vec2 ab = b - a; float L = length(ab); vec2 d = ab / L;
    float t = clamp(dot(p - a, d), 0.0, L);
    vec2 cp = a + d * t;
    float dist = length(p - cp);
    float m = dist - uLaneB[i].x;
    if (uLaneB[i].w == 1.0) clayEdge = min(clayEdge,m);
    if (m < best) { best = m; hw = uLaneB[i].x; float side = sign(d.x * (p.y - a.y) - d.y * (p.x - a.x)); lp = vec2(dot(p - a, d) + uLaneB[i].z, side * dist); kind = uLaneB[i].w; edgeD = -m; }
  }
  if (best > 0.0) kind = 0.0;
  for (int i = 0; i < ${no.rectangles}; i++) {
    if (uRectC[i].x <= 0.0) continue;
    vec2 q = p - uRectA[i].xy;
    float a = dot(q, uRectA[i].zw);
    float c = dot(q, vec2(-uRectA[i].w, uRectA[i].z));
    if (uRectC[i].x == 1.0) {
      vec2 d = max(uRectB[i].xz - vec2(a,c),vec2(a,c) - uRectB[i].yw);
      float boundary = max(d.x,d.y);
      clayEdge = min(clayEdge, boundary);
      if (i == 0 || i == 4) apronEdge = min(apronEdge,boundary);
    }
    if (a >= uRectB[i].x && a <= uRectB[i].y && c >= uRectB[i].z && c <= uRectB[i].w && wp.y > uRectC[i].y - 0.05) {
      elena = uRectC[i].y > 0.3 && uRectC[i].x == 2.0;
      // Miguel also uses elevated patterned paving. Match the Elena frame only.
      elenaHall = elena && distance(uRectA[i].xy,vec2(${fe(ze.ox)},${fe(ze.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // The pergola threshold follows a whole row of clay tiles.
  bool threshold = abs(sg.y)<0.76 && sg.x>29.0 && sg.x<31.5;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
    if (!threshold && kind == 1.0 && p.x < -130.0) kind = 5.0;
  }
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-136.86,84.98);
  vec2 forkEnd = vec2(6.72,1.31);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && p.y>=84.96 && !threshold) kind=5.0;
  vec2 east = p-vec2(-118.05,84.87);
  vec2 axis = normalize(vec2(62.67,-36.73));
  if(dot(east,axis)>-0.5 && abs(dot(east,vec2(-axis.y,axis.x)))<0.72) {
    kind=1.0;
    grid=vec2(dot(east,axis),dot(east,vec2(-axis.y,axis.x)));
    clayEdge=abs(grid.y)-0.72;
  }
  // Beyond the gate the lane becomes a band of broken limestone in lawn.
  vec2 gDelta = p-uGateway.xy;
  float garden = dot(gDelta,uGateway.zw);
  if (garden < -0.14 && p.y > 9.4 && p.x < -156.0 && p.x > -170.6) {
    float link = length(p-vec2(-165.05,clamp(p.y,9.4,19.0)));
    kind = (clayEdge < 0.36 || link < 0.66 || (p.x > -165.0 && p.y < 16.0)) ? 5.0 : 4.0;
    edgeD = max(0.0,0.36-clayEdge);
  }
  if (!middle && plan.g > 0.12 && kind < 0.5) kind = 4.0;
  if (!middle && plan.r > 0.12 && plan.r < 0.45) kind = 5.0;
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${Yc(R1)};
    float pathX = ${Yc(ef)};
    float vergeX = ${Yc(of)};
    float blend = smoothstep(11.25,14.5,p.y)*(1.-smoothstep(21.6,24.6,p.y));
    float limit = mix(pathX+1.2,vergeX,blend);
    // Scatter only the outer edge. Keep stone continuous at the riser.
    float nick = .054*(vnoise2(p*8.)-.5)+.023*(vnoise2(p*25.)-.5);
    limit += nick*blend;
    westDistance = p.x-limit;
    westWear = 1.-smoothstep(.53,.64,limit-pathX);
    if (p.x >= wallX-.04 && (p.x <= pathX || kind == 5.)) {
      kind = p.x <= limit ? 5. : 4.;
    }
  }
  // The stone curves back into the southbound trace at the last
  // measured wall corner. Keep the untraced garden beyond it open.
  // Round the end of the infill rather than cutting it off square.
  if (p.y>24.6 && p.y<26.24 && p.x> -190.49 && p.x< -186.65 && abs(wp.y)<.001) {
    float along = clamp((p.x+190.45)/3.05,0.,1.);
    float curve = 24.6+1.52*sqrt(max(0.,along*(2.-along)));
    if (p.y<=curve) kind=5.;
  }
  if (plan.g > 0.5) kind = 3.0;
  // IMG_2974 / 2201 / 2363. The arch and paving axes diverge.
  // Continue the aggregate to the patio wall and opposite troughs
  // instead of showing mulch. Follow the last planter's angled return.
  float gateSide=dot(gDelta,vec2(-uGateway.w,uGateway.z));
  // IMG_3170. Fit the last pieces of stone against the rounded white
  // planter instead of leaving a straight strip of lawn at its foot.
  // This is a finish on the flat gate approach only.
  float planterToe=1.;
  if (garden<-.14 && garden> -4.33 && gateSide>.76 && gateSide<2.5 &&
      abs(wp.y)<.001 && kind>=4. && p.x>uDeck.y) {
    float end=max(0.,-garden-3.60);
    float radial=length(vec2(end,gateSide-1.775))-.419;
    planterToe=max(radial,garden+.30);
    float width=1.53+.09*smoothstep(3.4,3.82,-garden)-.43*smoothstep(3.89,4.24,-garden);
    if (garden> -4.26 && gateSide<width) kind=5.;
  }
  bool gateRun=abs(wp.y)<.001 && garden>=-.14 && garden<8.75 && abs(gateSide)<1.16;
  if (gateRun && kind==0. && gateSide> -1.151 && gateSide<.791
      && northGrid.y<max(.75,1.11-.341*(northGrid.x-18.55))) kind=1.;
  // IMG_2974. The planter ends at station 20.099. Continue the
  // flush pebble strip around its foot to the angled apron, leaving
  // both the bed behind the return and the tiled apron untouched.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>=20.099 && northGrid.x<20.30
      && northGrid.y>=.75 && northGrid.y<1.11) kind=1.;
  // IMG_3173 and 2517. Continue the flush binder to the south
  // kerb end, stopping under the lip and clear of the planted bed.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>23.56 && northGrid.x<23.702
      && northGrid.y>=.75 && northGrid.y<1.108) kind=1.;
  vec2 riseStart = p-uCervantesRise.xy;
  vec2 uphill = normalize(uCervantesRise.zw-uCervantesRise.xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  // Take derivatives before the paving material branches.
  vec2 lanePixel=clamp(fwidth(sg),vec2(.0005),vec2(.45));
  vec2 drainPixel=clamp(fwidth(verge),vec2(.0005),vec2(.45));
  if(kind==0.0 && verge.x > -0.8 && verge.x < 4.2 && verge.y < -0.7 && verge.y > -3.0) kind=4.0;
  // Same frame as the ramp mesh. Fill the shoulder up to the white return.
  bool foot=verge.x>-.16 && verge.x<3.01 && verge.y> -1.079 && verge.y<.78;
  // The tile apron continues to the planted edge on the east side.
  bool mouth = sg.x>-.35 && sg.x<9.97 && sg.y>-.99 && sg.y<.71;
  // IMG_2196/2327. Wrap the ground around the two rounded step ends,
  // between the east kerb and the west return, into the .71 m setback.
  bool stepToe=abs(wp.y)<.001 && verge.x> -2.35 && verge.x< -1.05
    && verge.y>=1.02 && verge.y<1.30
    // End on the joint just beyond the 120 mm round. The east kerb
    // stops 30 mm short of the riser. Keep soil against its straight side.
    && (verge.y<1.085 || verge.x> -2.315);
  bool entry=stepToe || (verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02
    && (verge.x> -2.35 || verge.y<.865 || abs(wp.y)>=.001));
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${fe(T0.ramp.end)} && eva.y>=${fe(T0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${fe(T0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${fe(sn.miguelInset)};
  // IMG_2264 / 3094: continue the same four columns past the Miguel
  // jamb to the physical break at the top of the existing Elena ramp.
  bool west=wp.y>.53 && w1.x>1.99 && w1.x<44.14 && w1.y> -1.51 && w1.y<1.15 && !inlaid;
  if(west) kind=1.0;
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
    // Keep the normal south grid beyond the lawn.
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${fe(T0.ramp.pitch)} : 0.42;
    // IMG_2328 and 2263: the landing turns into Elena without an
    // aggregate cross-strip. Count courses from the two flush lids.
    vec2 seedOffset=vec2(0.);
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    if (west) {
      tileP = cervantesGrid(w1,pitch,edgeD);
      apronEdge=1.;
    }
    float localFinish=1.-smoothstep(3.,6.,length(verge));
    if(mouth) localFinish=max(localFinish,1.-smoothstep(6.,9.96,sg.x));
    bool incline=foot && verge.x>=0.;
    // Limit the finish to the sloping strip and its raised neighbours.
    // The level paving before the first riser also uses this tile grid.
    bool onRise=incline && verge.x<3. && verge.y>=-1.075;
    bool slope=onRise && verge.y<.02 && wn.y>.97 && wn.y<.99;
    bool tread=onRise && verge.y>=.02 && verge.x>=.4 && wp.y>.19 && wn.y>.999;
    float flight=(slope || tread) ? 1.-smoothstep(2.68,3.,verge.x) : 0.;
    if(slope) g_elenaClay=1.;
    if(incline) {
      // IMG_2262: two full squares and a cut beside the white divider.
      // The step nosings hide the reset at the start of each new tread.
      pitch=.397;
      float across=verge.y+.965;
      float row=(verge.x-.12)*pitch/.41;
      if(verge.y>=.02) {
        across=verge.y+.176;
        float start=verge.x>=1.45 ? 1.545 : (verge.x>=.92 ? 1.015 : (verge.x>=.4 ? .495 : .11));
        row=verge.x-start;
      }
      tileP=vec2(row,across);
      edgeD=min(min(1.082+verge.y,.793-verge.y),min(verge.x+.008,3.07-verge.x));
      apronEdge=1.;
    } else if(stepToe || (verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1)) {
      // Same grout lines on both arms. Ease the surveyed angle difference
      // into the lane, preserving its old grid outside the junction.
      vec2 phase=vec2(.725-verge.y,verge.x+.30)/.36;
      float elbow=smoothstep(.2,2.,sg.x);
      phase=mix(phase,vec2(sg.x+1.725,sg.y-.233)/.36,elbow);
      // Integer cycle offsets align grout with the remote grids. Offset
      // only the legacy shader's seed, never the colour across the elbow.
      bool downLane=sg.x>1.;
      float blend=downLane ? smoothstep(5.,9.96,sg.x) : smoothstep(2.45,5.,-verge.x);
      vec2 origin=downLane ? vec2(-8.,2.) : vec2(91.,27.);
      if(downLane && mouth) tileP=sg+vec2(0.,1.5*pitch);
      seedOffset=origin*pitch;
      tileP=mix(phase*pitch+seedOffset,tileP,blend);
      if(mouth || entry) {
        float approach=min(1.19+verge.y,.84-verge.y);
        // Keep the pebbled margin over the outside grout line.
        float lane=min(sg.y+.955,.67-sg.y);
        edgeD=max(approach,lane);
        apronEdge=1.;
      }
    }
    c=terracottaTile(tileP,pitch,0.,rough,h);
    // IMG_2967 and 2800. Pale, worn mortar at the planter crossing.
    // Retain the existing clay grid and the separate aggregate border.
    vec2 corner = northGrid-vec2(length(uElenaGrid.zw-uElenaGrid.xy),0.);
    float approach = 1.-smoothstep(.55,.86,abs(corner.x));
    float throat = (1.-smoothstep(.52,.80,abs(corner.y)))
      *smoothstep(-2.95,-1.82,corner.x)*(1.-smoothstep(.45,.88,corner.x));
    float cornerFinish = max(approach,throat)*smoothstep(-3.6,-1.5,corner.y)
      *(1.-smoothstep(4.8,7.25,corner.y));
    if (cornerFinish>0. && wp.y<.05 && !branch && !west && !upperEva) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      // Estimate a 17 mm joint. Integrate each stripe over its own
      // pixel width so the transverse courses fade without thickening.
      float fleck=(vnoise2(p*33.)-.5)*resolved(.036);
      float halfJoint=.0085+.003*fleck;
      vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
      vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float joint=1.-(1.-cover.x)*(1.-cover.y);
      float wear=(vnoise2(p*8.5)-.5)*resolved(.14);
      vec3 mortar=vec3(.51,.454,.386)*(.98+.24*wear+.28*fleck);
      vec3 fired=c*(1.+.19*wear)+vec3(.018,.019,.016)*smoothstep(-.16,.33,wear);
      c=mix(c,mix(fired,mortar,joint),cornerFinish);
      rough=mix(rough,.94,joint*cornerFinish);
      h-=.0008*joint*cornerFinish*resolved(.027);
    }
    // IMG_2974, looking north from H6. Retain three full 420 mm courses
    // across the existing grid. The irregular pale joints and staining
    // are provisional, with a worn band along the middle and east rows.
    float laneFinish=(1.-smoothstep(.78,1.6,abs(northGrid.y)))
        *smoothstep(9.5,10.6,northGrid.x)*(1.-smoothstep(25.2,27.1,northGrid.x));
    if (!west && !upperEva && !branch && laneFinish>0. && wp.y<.05) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      float seed=hash21(slab.id+19.57);
      vec2 face=slab.local+seed*25.;
      float tooth=(vnoise2(tileP*76.)-.5)*resolved(.025);
      float grain=(vnoise2(face*154.)-.5)*resolved(.014);
      float wear=fbm2(face*7.);
      float pitting=smoothstep(.29,.46,grain);
      float edge=slab.edge+.006*tooth+.004*(vnoise2(tileP*23.)-.5);
      float aa=max(.001,.54*g_fw);
      float mortar=(1.-smoothstep(.009-aa,.013+aa,edge))*resolved(.084);
      float jointDetail=resolved(.052);
      if (gateRun) {
        // The longitudinal joints remain distinct when the transverse
        // joints recede. Filter each estimated 22 mm stripe separately.
        vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
        // IMG_2974/3172. Mortar runs a little farther into worn corners.
        // Estimated 0–5 mm loss over the last 40 mm of each clay edge.
        float cornerWear=(1.-smoothstep(.012,.052,max(dist.x,dist.y)))
          *(.003-.004*tooth)*jointDetail;
        float halfJoint=.011+slab.edge-edge+cornerWear;
        vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
        cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
        mortar=mix(mortar,1.-(1.-cover.x)*(1.-cover.y),1.-smoothstep(8.1,8.75,garden));
      }
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      // IMG_2974 and reverse IMG_3171/3172. Broken dark marks extend
      // towards the gate in the east and middle courses. The west stays
      // drier. Colour and extent are estimates, not a fixed wet boundary.
      if (gateRun) {
        float reach=smoothstep(-.14,.20,garden)*(1.-smoothstep(8.05,8.75,garden))
          *(1.-smoothstep(.65,.74,abs(northGrid.y)));
        float drift=vnoise2(northGrid*vec2(1.3,2.6)+3.1)-.5;
        float grit=(vnoise2(northGrid*37.)-.5)*jointDetail;
        float east=1.-smoothstep(-.23,.24,northGrid.y+.34*drift);
        float path=east*smoothstep(.48,4.65,garden+1.25*drift);
        float detail=resolved(.10);
        float retained=.47+(wear-.47)*(.25+.75*detail)
          +.16*grit+.13*grain+.16*drift+.12*(seed-.5);
        vec2 poolOffset=slab.uv-.5+vec2(.36*(seed-.5),.44*drift);
        float broken=smoothstep(.39,.59,retained+.045*path-.29*dot(poolOffset,poolOffset));
        float trace=(.26+.74*path)*(.09+.91*broken)*(1.-.71*rim);
        // IMG_2974/3171: retain isolated darker interiors in the last
        // few rows. Estimated 2.8 m fade, leaving dry edges and grout.
        float patches=east*clamp(1.-.36*garden,0.,1.)*detail*(1.-rim);
        trace+=.56*patches*broken*broken*(1.-trace);
        stain=mix(stain,trace,reach);
        joint*=1.+reach*(.34*grit+.17*drift-.13-.16*path);
        // IMG_2974 and 3171. Broken grey deposits hug the clay lip,
        // leaving the centre of the pale joint exposed. Fade at distance.
        float deposit=smoothstep(.02,.36,grit+.34*drift+.27*tooth);
        float lip=1.-smoothstep(.002,.010,abs(edge-.011));
        joint*=1.-.42*reach*jointDetail*lip*deposit;
        // Vary the red firing tone per slab, independently of the broad
        // light/dark mix above. Reuse the seed and filtered grit.
        vec3 kiln=vec3(-.12,-.072,-.028)+vec3(.19,.115,.055)*(seed-.5);
        fired*=1.+reach*(kiln+.12*grit-.23*smoothstep(.32,.49,grit));
      }
      fired*=1.-.56*stain-.19*rim;
      c=mix(c,mix(fired,joint,mortar),laneFinish);
      rough=mix(rough,mix(.83-.19*stain,.98,mortar),laneFinish);
      float relief=.00076*grain-.0006*pitting-.0012*rim-.0024*mortar;
      h=mix(h,relief*resolved(.033),laneFinish);
    }
    if(localFinish>0.) {
      float jr,jh;
      float gardenApron=(1.-smoothstep(1.55,3.2,length(p-vec2(-152.,58.8))))
          *(1.-smoothstep(-.65,-.10,verge.x));
      // The three raised treads are at .20, .40 and .60 m.
      float course=tread ? floor(wp.y*5.+.5) : 0.;
      // Fade in beyond the inspection covers. localFinish already
      // returns to the original south paving between 6 and 9.96 m.
      float lane=mouth ? smoothstep(.95,1.45,sg.x)*smoothstep(-.99,-.94,sg.y)
          *(1.-smoothstep(.66,.71,sg.y)) : 0.;
      // IMG_2539/2540. A deeper red run of clay meets the iron grate.
      // Follow the same grid; the lighter garden apron continues beside it.
      float channel=smoothstep(-2.34,-1.62,verge.x)*(1.-smoothstep(-.32,-.16,verge.x))
        *smoothstep(-1.072,-.79,verge.y)*(1.-smoothstep(.46,.76,verge.y));
      lane=max(lane,.55*channel);
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,drainPixel,jr,jh);
      // IMG_2342. Irregular darker patches remain near the lawn.
      // Keep the aggregate border, covers and channel independent.
      float runoff=smoothstep(-.31,.25,sg.x)*(1.-smoothstep(1.18,2.04,sg.x))
        *smoothstep(-.72,-.29,sg.y)*(1.-smoothstep(.42,.68,sg.y));
      if (runoff>0.) {
        Tile cell=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        float absorb=hash21(cell.id+vec2(.72,4.15));
        // IMG_2342. Provisional damp band beside the lawn return,
        // broken edges and a few splashes towards the grate.
        vec2 seep=(sg-vec2(.53,.31))/vec2(.97,.68);
        float reach=1.-smoothstep(.43,1.19,length(seep));
        float grain=(vnoise2(p*31.)-.5)*resolved(.06);
        float stain=vnoise2(p*7.5)+.29*grain+.15*(absorb-.5);
        float aa=min(.28,4.*g_fw);
        float patchMask=smoothstep(.565-aa,.645+aa,stain)*resolved(.21);
        float mark=reach*(.52*patchMask+.055*absorb*resolved(.36));
        float drop=min(length(sg-vec2(.133,.126))-.021,
          min(length(sg-vec2(.158,.091))-.009,length(sg-vec2(.520,.193))-.013));
        float splash=(1.-smoothstep(-g_fw,g_fw+.003,drop))*resolved(.023);
        float joint=1.-smoothstep(.008-g_fw,.018+g_fw,cell.edge+.006*grain);
        float wear=joint*(.34+.19*reach)*resolved(.046);
        float darken=runoff*max(max(mark,.50*splash),wear);
        jc*=1.-darken*vec3(.87,1.,.97);
        jr*=1.-.13*darken;
      }
      // IMG_2539/2540. Provisional pinholes on the approach faces.
      // Subtract neighbouring samples to avoid adding broad colour wash.
      if (wp.y<.05 && verge.x> -5. && verge.x< -1.13 && abs(verge.y)<.84 && g_fw<.0204) {
        float reach=smoothstep(-5.,-4.06,verge.x)*(1.-smoothstep(-1.57,-1.13,verge.x))
          *(1.-smoothstep(.60,.84,abs(verge.y)));
        Tile face=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        // Clear the irregular mortar edge and its filtered fringe.
        float inside=smoothstep(.015+.56*g_fw,.027+g_fw,face.edge);
        float grain=vnoise2(p*84.)-vnoise2(p*84.+vec2(.81,.67));
        float pit=smoothstep(.20,.40,-grain);
        float detail=.17*grain-.145*pit;
        // Close up, break the dark streaks into separate fired-clay pits.
        // Estimate a 4 mm opening, centred near each negative noise peak.
        if (g_fw<.0072) {
          vec2 cell=p*84.+vec2(.31,.17);
          vec2 offset=fract(cell)-.5-.20*(hash22(floor(cell))-.5);
          float blur=clamp(42.*g_fw,.09,.21);
          float hole=1.-smoothstep(.17-blur,.17+blur,length(offset));
          float fine=.055*grain-.235*hole*smoothstep(.10,.33,-grain);
          detail=mix(fine,detail,smoothstep(.0038,.0072,g_fw));
        }
        jc*=1.+reach*inside*resolved(.034)*detail;
      }
      c=mix(c,jc,localFinish);
      rough=mix(rough,jr,localFinish);
      h=mix(h,jh,localFinish);
      if(foot && abs(verge.x)<.11) edgeD=0.;
    }
    if(west) {
      c*=vec3(.84,.90,.99);
      Tile cell=tileLattice(tileP,vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<${fe(sn.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${fe(sn.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    // IMG_2196/2287. The last joint is at .725 m across, but cut
    // cotto continues to the .960 m riser and adjoining planters.
    // Stop on the existing cross joints, clear of the drain seating.
    if (abs(wp.y)<.001 && verge.x> -3.20 && verge.x< -.28
        && verge.y>.52 && (verge.y<1.02 || stepToe)) {
      float aa=clamp(.5*drainPixel.x,.007,.017);
      float cut=smoothstep(-3.182-aa,-3.182+aa,verge.x)
               *(1.-smoothstep(-.30-aa,-.30+aa,verge.x));
      border*=1.-cut*smoothstep(.52,.61,verge.y);
    }
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if (gateRun) {
      // Flush grey pebble strip. Keep its edge on the third full column
      // even at grazing angles. Fine stone fades before the binder.
      float blend=1.-smoothstep(8.1,8.75,garden);
      float strip=clamp(.5+(abs(northGrid.y)-.63)/northPixel.y,0.,1.);
      border=mix(border,strip,max(blend,smoothstep(.70,.75,abs(northGrid.y))));
      float chips=(vnoise2(p*83.)-.5)*resolved(.023);
      float binder=(vnoise2(p*13.)-.5)*resolved(.14);
      grit+=blend*(.94*chips+.35*binder);
    }
    // IMG_3173, 2517 and 2459. The grey stone continues across the
    // apron. Follow the actual stair toe and both projecting plinths
    // rather than widening the strip over the cut clay. Widths estimated.
    if (abs(wp.y)<.001 && northGrid.x>20.099 && northGrid.x<23.702
        && northGrid.y>.56 && northGrid.y<1.44) {
      vec2 hall = p-uRectA[0].xy;
      vec2 hallAxis = uRectA[0].zw;
      float along = dot(hall,hallAxis);
      float lateral = abs(dot(hall,vec2(-hallAxis.y,hallAxis.x)));
      // The binder follows straight cuts at the projecting corners.
      float pier = .17-max(-.32-along,1.535-lateral);
      float tip = min(northGrid.y-.63,lateral-1.65);
      float reach = max(max(pier,tip),along+.22);
      float aa = clamp(.5*max(northPixel.x,northPixel.y),.003,.028);
      // Ease both the edge filter and the grain into the lane margin
      // beyond the cut tiles. Keep the full width against the plinth.
      float fade = smoothstep(20.099,20.23,northGrid.x)*(1.-smoothstep(23.62,23.702,northGrid.x));
      border = mix(border,max(border,smoothstep(-aa,aa,reach)),fade);
      grit += fade*(.76*(vnoise2(p*83.)-.5)*resolved(.023)
                  + .30*(vnoise2(p*13.)-.5)*resolved(.14));
    }
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    // IMG_2464/2540. Dry, weathered approach tiles. The roughness
    // estimate fades out before the channel and across the margins.
    if (wp.y<.05 && verge.x> -8.8 && verge.x< -2.18 && abs(verge.y)<.95) {
      float clayWear = smoothstep(-8.8,-6.2,verge.x)*(1.-smoothstep(-3.35,-2.18,verge.x))
        *(1.-smoothstep(.74,.95,abs(verge.y)));
      // Let the firing variation converge at joints and in the distance.
      Tile slab = tileLattice(tileP,vec2(pitch),0.);
      float detail = resolved(.32)*smoothstep(.004,.016+g_fw,slab.edge);
      float dry = .75+.105*mix(.5,hash21(slab.id+31.27),detail);
      rough += clayWear*max(0.,dry-rough);
    }
    rough = mix(rough - 0.08,0.94,border);
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
    // IMG_2286 and 2540. The inset square and cut tile sit in a
    // continuous stone surround behind the physical nosing. End the
    // third cross strip after one course so the landing remains tiled.
    if (tread && tileP.x < pitch+.11) {
      float chip=(vnoise(wp*145.)-.5)*resolved(.014);
      float gravel=(vnoise(wp*79.)-.5)*resolved(.026);
      float weather=vnoise(wp*19.)-.5;
      float tooth=.004*gravel+.003*chip;
      float side=min(verge.y-.063,.618-verge.y)+tooth;
      float behind=abs(tileP.x-pitch-.010)-.032+tooth;
      float sideCover=clamp(.5-side/drainPixel.y,0.,1.);
      float crossCover=clamp(min(.064,.5*drainPixel.x-behind)/drainPixel.x,0.,1.);
      float surround=max(sideCover,crossCover)*(1.-smoothstep(pitch+.05,pitch+.11,tileP.x));
      // The first tile ends in the rear aggregate strip.
      if (tileP.x < pitch) g_elenaClay=1.-surround;
      float contact = 1.-smoothstep(0.,.035,min(verge.y-.02,.78-verge.y));
      vec3 aggregate=vec3(.51,.46,.38)*(1.+.26*weather+.61*gravel+.54*chip);
      // IMG_2265/2286. Darker aggregate along the planter side.
      // Blend the first few centimetres into the original stone nose.
      float exposed=smoothstep(.0,.06,tileP.x)*smoothstep(.57,.69,verge.y);
      aggregate*=1.-exposed*(.24-.34*weather);
      c=mix(c,aggregate*(1.-.16*contact),surround);
      h=mix(h,.00036*chip+.00054*gravel,surround);
      rough=mix(rough,.91,surround);
    }
    // IMG_2262/2355 show a single iron channel at the stair foot.
    // Keep its frame and slots on the same surface as the sloping paving.
    // IMG_2540. Filter the existing 148 mm frame at grazing angles so
    // it survives a subpixel projection without widening onto the apron.
    vec2 halfSpan=vec2(.074,.9025);
    vec2 reach=.5*drainPixel-abs(verge+vec2(0.,.1525));
    vec2 cover=clamp(min(2.*halfSpan,reach+halfSpan)/drainPixel,0.,1.);
    float channel=cover.x*cover.y;
    if(channel>0.) {
      // Integrate slot length and both rim strips within the covered width.
      vec3 widths=vec3(.0525,.0585,.0685);
      vec3 fraction=clamp(min(2.*widths,reach.x+widths)/drainPixel.x,0.,cover.x)/cover.x;
      float rib=abs(fract(verge.y/.031)-.5);
      float bars=1.-smoothstep(.007,.017,drainPixel.y);
      float slot=fraction.x*mix(.57,1.-smoothstep(.23,.34,rib),bars);
      float rim=fraction.z-fraction.y;
      // IMG_2196/2287. A warm oxide film crosses the ribs and narrow
      // rim. Keep the same iron colour when individual holes merge.
      float oxide=mix(.5,vnoise2(verge*vec2(12.,6.)),resolved(.12));
      vec3 iron=mix(vec3(.17,.102,.075),vec3(.262,.157,.108),oxide);
      iron*=.81+.38*grit+.26*rim;
      iron=mix(iron,vec3(.008,.005,.0035),slot);
      // Filter the estimated 5 mm panel joints separately from the
      // 31 mm perforation pitch, including oblique views up the lane.
      float joint=abs(fract(verge.y/.465)-.5)*.465;
      float seam=clamp(.5*drainPixel.y+.0025-joint,0.,.005)/drainPixel.y;
      iron*=1.-.8*min(seam,1.);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      iron+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      c=mix(c,iron,channel);
      rough=mix(rough,.74,channel);
      h=mix(h,-.001-.002*slot,channel);
    }
  } else if (kind > 1.5 && kind < 2.5) {
    if (elena) c = elenaTile(lp, elenaHall, rough, h, glaze);
    else c = octagonDot(lp, rough, h, glaze);
    if (!elena && edgeD < 0.26 && hw > 1.5) {
      // border: a row of blue-and-white azulejos set in from the wall, a terracotta strip at the wall
      vec2 bp = vec2(lp.x, edgeD);
      if (edgeD > 0.05) {
        vec2 tq = vec2(lp.x / 0.2, (edgeD - 0.05) / 0.2);
        vec2 tid = floor(tq);
        vec2 tf = fract(tq) - 0.5;
        vec3 az = azulejo(tf, step(0.5, hash21(tid + 7.0)));
        float te = min(0.5 - abs(tf.x), 0.5 - abs(tf.y)) * 0.2;
        float g2 = 1.0 - smoothstep(0.002, 0.005, te);
        c = mix(az, vec3(0.16, 0.13, 0.1), g2);
        rough = mix(0.1 + 0.1 * fbm2(lp * 3.0), 0.9, g2);
        glaze = (1.0 - g2) * 0.55;
        h = -g2 * 0.003;
      } else {
        float r2, h2; c = terracottaTile(bp * 2.0, 0.2, 9.0, r2, h2) * 0.8; rough = r2; h = h2; glaze = 0.3;
      }
    }
  } else if (kind > 2.5 && kind < 3.5) {
    // IMG_2204/2205. A broad buff apron with thin, irregular joints.
    // Retain the legacy stagger as a provisional module. Bleaching and
    // splash deposits span slabs, with only occasional dark open seams.
    if (!middle && plan.g > .5) {
      vec2 q = p-vec2(-176.66,20.09);
      Tile slab = tileLattice(p,vec2(.6,.4),.5);
      float stone = hash21(slab.id+17.);
      float cloud = fbm2(mat2(1.2,.37,-.5,1.8)*q);
      float wash = fbm2(mat2(4.,-1.,3.,7.)*q+1.4*cloud);
      float mineral = (vnoise2(q*36.+wash)-.5)*resolved(.032);
      float grain = (vnoise2(q*94.+cloud)-.5)*resolved(.014);
      float stain = smoothstep(.46,.83,.57*cloud+.43*wash+.30*mineral+.15*grain);
      float pit = smoothstep(.23,.48,mineral+.47*grain);
      // Filter narrow mortar to its average coverage at grazing angles.
      float px = max(.001,g_fw);
      float joint = (1.-smoothstep(.0004,.0016+.63*px,slab.edge))*min(1.,.003/px);
      float openJoint = smoothstep(.50,.79,wash+.22*mineral);
      c = mix(vec3(.88,.79,.645),vec3(.646,.501,.338),stain);
      c *= .94+.05*stone+.065*cloud+.098*mineral+.117*grain-.19*pit;
      // Occasional long, fine course lines are legible across the bay
      // in IMG_2205. Estimated pitch follows alternate legacy rows.
      float line = abs(mod(p.y+.40,.80)-.40);
      float seam = (1.-smoothstep(.0008,.002+.60*px,line))*min(1.,.006/px);
      joint = max(joint,seam);
      c *= 1.-joint*(.25+.37*openJoint);
      // Estimated loss of diffuse sky at the ladder flanges and beneath
      // the recessed toe on o4. Direct shadows still use the shadow map.
      vec2 sockets[4] = vec2[4](${s});
      float radius = 1.;
      for (int i=0;i<4;i++) radius = min(radius,length(p-sockets[i]));
      vec2 localPump = p-vec2(-171.28,19.6);
      float turn = radians(40.1);
      vec2 axis = vec2(cos(turn),sin(turn));
      vec2 box = abs(mat2(axis,vec2(-axis.y,axis.x))*localPump)-vec2(.535,.435);
      float toe = length(max(box,vec2(0.)));
      s.ao *= (.61+.39*smoothstep(.064,.109,radius))*(.34+.66*smoothstep(0.,.14,toe));
      rough = .65+.15*stain+.08*pit+.04*joint;
      h = .0015*wash+.00055*grain+.0008*mineral-.0011*pit-.0013*joint;
    } else {
      // large-format tumbled travertine (60 x 40 cm, staggered): per-slab tone, banded veins, pores, crisp dark joints
      Tile t = tileLattice(p, vec2(0.6, 0.4), 0.5);
      float id = hash21(t.id + 4.0);
      float id2 = hash21(t.id + 19.0);
      float band = fbm2(vec2(p.x * 1.2 + id * 9.0, p.y * 7.0 + id2 * 5.0));
      float vein = smoothstep(0.035, 0.0, abs(band - 0.5));
      vec3 warm = mix(vec3(0.86, 0.76, 0.6), vec3(0.93, 0.86, 0.72), id);
      c = warm * (0.9 + 0.16 * id2) * (0.92 + 0.14 * fbm2(p * 2.5 + id * 5.0));
      c = mix(c, vec3(0.74, 0.62, 0.46), vein * 0.35 * resolved(0.03));
      float pit = smoothstep(0.72, 0.8, vnoise2(p * 38.0 + id * 3.0)) * resolved(0.025);
      c *= 1.0 - pit * 0.22;
      float edgeDirt = 1.0 - smoothstep(0.0, 0.05, t.edge);
      c *= 1.0 - 0.1 * edgeDirt;
      float gw = max(g_fw, 0.001);
      float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.0065 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.01));
      c = mix(c, vec3(0.36, 0.31, 0.25), grout);
      rough = mix(0.7 - 0.12 * id, 0.95, grout);
      // lippage, raking-light pores and a soft tumbled surface
      h = (-grout * 0.005 - pit * 0.0012) * resolved(0.01) + fbm2(p * 6.0 + id) * 0.0022 + (id2 - 0.5) * 0.0015 * (1.0 - grout) + vnoise2(p * 90.0) * 0.0004 * resolved(0.015);
    }
  } else if (kind > 4.5) {
    // IMG_3169/3170. Match the overlapping apron exactly where it
    // flares towards the patio. Fade back before the pool path fork.
    float apron = abs(wp.y)<.001 ? smoothstep(.08,.15,-garden)
      *(1.-smoothstep(8.5,9.48,-garden))*(1.-smoothstep(1.95,2.75,abs(gateSide))) : 0.;
    if (apron>0.) {
      c=gateStone(p,g_fw,0.,rough,h);
      if (apron<1.) {
        float r0,h0;
        vec3 original=brokenStone(p,g_fw,r0,h0);
        c=mix(original,c,apron);
        rough=mix(r0,rough,apron);
        h=mix(h0,h,apron);
      }
    } else c=brokenStone(p,g_fw,rough,h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
    // IMG_2204 and 2206. Continue the same mixed straw and short
    // turf around the western crescent. The old falloff left straight
    // mowing stripes across its narrow strip. This only shades existing
    // lawn pixels. Keep the floor, mulch and path boundaries unchanged.
    float westTurf = smoothstep(-191.,-188.,p.x)*(1.-smoothstep(-179.,-178.,p.x))
      *smoothstep(9.,12.,p.y)*(1.-smoothstep(26.,28.,p.y));
    gardenTurf = max(gardenTurf,westTurf);
    if (gardenTurf>0. && abs(wp.y)<.001) {
      // Rotate the scales independently. Attenuate fine detail in distant
      // or grazing views using the ground footprint computed before branching.
      vec2 field = p-vec2(-169.,20.);
      float dry = fbm2(field*1.36+5.);
      float clump = (vnoise2(mat2(5.,-4.,3.,6.)*field+dry)-.5)
        *(1.-smoothstep(.06,.15,g_fw));
      float shoot = (vnoise2(mat2(19.,12.,-14.,29.)*field+clump)-.5)
        *(1.-smoothstep(.014,.034,g_fw));
      float tip = (vnoise2(mat2(44.,-38.,51.,36.)*field+shoot)-.5)
        *(1.-smoothstep(.006,.016,g_fw));
      // Inverse of the recorded hatch plan rotation. The width of the
      // trampled fringe (roughly 4–13 cm) is provisional, as is the straw.
      vec2 q = p-vec2(${o.at.map(fe).join(",")});
      vec2 cs = vec2(${fe(Math.cos(r))},${fe(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(fe).join(",")});
      float border = min(length(max(d,vec2(0.))),max(0.,clayEdge-.36));
      float wear = 1.-smoothstep(.005,.09+.09*clump+.05*shoot,border);
      // Keep the straw in small groups. The photographed garden has
      // blades interleaved with dry tips rather than broad bare patches.
      float straw = .56*smoothstep(.29,.82,dry+.16*clump+.31*shoot+.22*tip);
      float fibre = (vnoise2(mat2(109.,-52.,33.,76.)*field+tip)-.5)
        *(1.-smoothstep(.003,.009,g_fw));
      vec3 turf = mix(vec3(.096,.182,.053),vec3(.316,.278,.125),straw);
      turf = mix(turf,vec3(.271,.201,.119),.72*wear);
      turf *= max(.35,1.+.22*clump+.58*shoot+.76*tip+.86*fibre);
      // IMG_3169. Short interleaved straw around the eastern hatch.
      // Use projected blade spacing across each axis so angled views
      // retain fine detail along the nearer axis without distance crawl.
      float pump = 1.-smoothstep(1.6,3.4,length(field));
      // IMG_3169 and IMG_2205. Compact green tips and pale clippings.
      // Provisional 4–9 mm spacing. Cross two scales with independent
      // offsets and fade the finer one first as the footprint widens.
      vec4 a = pump>0. ? vec4(186.,69.,96.,136.) : vec4(103.,26.,38.,48.);
      vec4 b = pump>0. ? vec4(93.,107.,73.,136.) : vec4(42.,59.,27.,115.);
      vec2 fade = pump>0. ? vec2(.43,.87) : vec2(.54,1.1);
      float across = (vnoise2(mat2(a.x,a.y,-a.z,a.w)*field+shoot)-.5)
        *(1.-smoothstep(fade.x,fade.y,max(dot(a.xz,tuftPixel),dot(a.yw,tuftPixel))));
      float along = (vnoise2(mat2(b.x,-b.y,b.z,b.w)*field+(pump>0. ? clump : shoot))-.5)
        *(1.-smoothstep(fade.x,fade.y,max(dot(b.xz,tuftPixel),dot(b.yw,tuftPixel))));
      float stems = .64*across+.56*along;
      vec3 cut = mix(vec3(.123,.181,.072),vec3(.334,.296,.156),
        clamp(.13+straw+.61*stems+.42*wear,0.,1.));
      cut *= max(.32,1.+.19*clump+.28*shoot+.37*tip+.39*fibre+1.26*stems);
      turf = mix(turf,cut,pump);
      // IMG_2206. Resolve short crossed tufts on the western crescent.
      // Retain broad colour variation at grazing angles.
      if(westTurf>0.) {
        float blade = (vnoise2(mat2(17.,-6.,7.,23.)*field+clump)-.5)
          *(1.-smoothstep(.49,1.11,max(17.*tuftPixel.x+7.*tuftPixel.y,6.*tuftPixel.x+23.*tuftPixel.y)));
        float tuft = (vnoise2(mat2(9.,13.,-11.,7.)*field+.31*blade)-.5)
          *(1.-smoothstep(.50,1.10,max(9.*tuftPixel.x+11.*tuftPixel.y,13.*tuftPixel.x+7.*tuftPixel.y)));
        turf *= max(.45,1.+westTurf*(.66*blade+.53*tuft+.67*stems));
      }
      // Pale, threadbare tufts meet the limestone. Estimated wear
      // remains within a hand span and breaks up in sheltered patches.
      float foot = westWear*(1.-smoothstep(.015,.16+.11*clump,abs(westDistance)));
      turf = mix(turf,vec3(.345,.278,.141)*(.91+.47*shoot+.32*tip),
        foot*smoothstep(.17,.72,dry+.39*clump+.15*shoot));
      // IMG_2204/2206: the bare earth between o7 and o8 grades into
      // dry, patchy grass. Provisional widths, reusing filtered turf
      // detail. Fade out on the lawn side of the traced deck seam.
      vec2 rootDelta = p-vec2(-178.87,26.50);
      if (all(lessThan(abs(rootDelta-vec2(.36,-.155)),vec2(1.2,1.)))) {
        vec2 span = vec2(.72,-.31);
        float alongRoots = clamp(dot(rootDelta,span)/dot(span,span),0.,1.);
        float radius = length(rootDelta-span*alongRoots);
        float ragged = radius + .13*clump + .08*shoot + .035*tip;
        float worn = (1.-smoothstep(.16,.60,ragged))*(1.-smoothstep(.26,.48,plan.g));
        float strawEdge = smoothstep(.10,.36,ragged+.10*stems);
        vec3 soil = mix(vec3(.116,.067,.038),vec3(.323,.238,.121),strawEdge);
        soil *= max(.35,1.+.28*clump+.51*shoot+.56*tip+.71*fibre+.44*stems);
        turf = mix(turf,soil,worn);
      }
      c = mix(c,turf,gardenTurf);
      h = mix(h,.002+.003*clump+.003*shoot+.002*tip-.002*wear,gardenTurf);
    }
  } else {
    float n = fbm2(p * 3.5);
    // bark-mulched bed with low green moss and fallen leaves, never a black void
    c = vec3(0.26, 0.17, 0.1) * (0.75 + 0.5 * n);
    float moss = smoothstep(0.45, 0.7, fbm2(p * 2.2 + 5.0));
    c = mix(c, vec3(0.09, 0.17, 0.05), moss * 0.3);
    float leaf = smoothstep(0.7, 0.78, vnoise2(p * 13.0 + 3.0)) * resolved(0.05);
    c = mix(c, vec3(0.42, 0.3, 0.13), leaf * 0.6);
    rough = 0.97;
    h = n * 0.01 + vnoise2(p * 40.0) * 0.003;
  }
  for (int i = 0; i < ${no.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      if (elenaHall) {
        c = elenaMosaic(m, hlf, rough, h);
        glaze = 0.0;
        continue;
      }
      uMatHalf = hlf / min(hlf.x, hlf.y);
      float pr, ph; vec3 pc = pebbles(p, m / min(hlf.x, hlf.y), pr, ph);
      // a thin terracotta-tile kerb frames the mat
      float frame = step(min(hlf.x - abs(m.x), hlf.y - abs(m.y)), 0.035);
      c = mix(pc, vec3(0.42, 0.17, 0.08), frame); rough = mix(pr, 0.8, frame); h = ph; glaze = 0.0;
    }
  }
  if (kind > 0.5 && kind < 2.5) {
    vec2 cell = floor(p / 0.09);
    float hc = hash21(cell);
    float near = 1.0 - smoothstep(0.05, 0.45, edgeD);
    if (hc > 1.0 - 0.10 * near - 0.006) {
      vec2 o = hash22(cell) - 0.5;
      vec2 f = fract(p / 0.09) - 0.5 - o * 0.5;
      float r = length(f * vec2(1.0, 1.6 + hash11(hc * 9.0)));
      float petal = smoothstep(0.2, 0.14, r) * resolved(0.03);
      vec3 pcol = mix(vec3(0.55, 0.03, 0.22), vec3(0.42, 0.10, 0.06), step(0.8, hash11(hc * 3.0)));
      c = mix(c, pcol, petal); rough = mix(rough, 0.6, petal); glaze *= 1.0 - petal; h += petal * 0.0006;
    }
  }
  if (kind > 0.5 && kind < 3.5) {
    // grit and wear in the margins, the odd dry leaf
    float near2 = 1.0 - smoothstep(0.0, 0.3, edgeD);
    float grit = mix(0.25, vnoise2(p * 70.0), resolved(0.02)) * fbm2(p * 4.0);
    c = mix(c, c * vec3(0.72, 0.68, 0.62), near2 * smoothstep(0.15, 0.4, grit) * 0.6);
    rough = mix(rough, 0.9, near2 * 0.5);
    vec2 lc = floor(p / 0.23);
    float hl = hash21(lc + 13.1);
    if (hl > 0.985 - 0.05 * near2) {
      vec2 o = hash22(lc + 2.0) - 0.5;
      float ang = hl * 40.0;
      vec2 f = fract(p / 0.23) - 0.5 - o * 0.4;
      f = vec2(cos(ang) * f.x - sin(ang) * f.y, sin(ang) * f.x + cos(ang) * f.y);
      float leafm = smoothstep(0.05, 0.0, length(f * vec2(1.0, 2.6)) - 0.12) * resolved(0.06);
      vec3 lcol = mix(vec3(0.33, 0.2, 0.07), vec3(0.45, 0.32, 0.12), hash11(hl * 7.0));
      c = mix(c, lcol, leafm); rough = mix(rough, 0.85, leafm); glaze *= 1.0 - leafm; h += leafm * 0.0008;
    }
  }
  // IMG_3169/3170. Short, unevenly cut turf reaches across the last
  // few centimetres of limestone. Keep this a surface finish on the
  // gate approach. Leave the path geometry and the pool edge alone.
  float joint=clayEdge-.36;
  bool fringe=kind>4.5 && abs(joint)<.14 && (gateSide<-.7 || garden< -5.55)
    && abs(northGrid.y)>.94 && abs(northGrid.y)<1.26 && northGrid.x>1.3;
  if (abs(wp.y)<.001 && (kind==4. || fringe) && garden<-.14 && garden> -12.1
      && gateSide> -7.4 && gateSide<18. && p.x> -183.) {
    float reach=smoothstep(.14,.65,-garden)*(1.-smoothstep(9.5,12.1,-garden))
      *smoothstep(-7.4,-4.2,gateSide)*(1.-smoothstep(13.,18.,gateSide))*smoothstep(-183.,-179.,p.x);
    vec2 field=northGrid;
    float group=vnoise2(field*vec2(3.4,4.7))-.5;
    float cut=gateTuft(field,mat2(14.,-6.,7.,23.),grassDx,grassDy);
    field+=.012*vec2(group,cut);
    float blade=gateTuft(field,mat2(34.,14.,-29.,112.),grassDx,grassDy);
    float tip=gateTuft(field,mat2(61.,-39.,46.,138.),grassDx,grassDy);
    float fibre=gateTuft(field,mat2(96.,58.,-95.,86.),grassDx,grassDy);
    float stems=.53*blade+.65*tip+.78*fibre;
    // Irregular, dusty roots at the edge. Break the silhouette on
    // two scales while retaining a narrow contact below the tips.
    float overhang=max(.002,.035+.071*group+.059*cut+.040*stems);
    float span=clamp(.52*northPixel.y,.003,.026);
    float d=joint+overhang;
    float cover=fringe ? smoothstep(-span,span,d) : 1.;
    float edge=1.-smoothstep(.006,.071+.055*cut,d);
    float dry=clamp(.16+.18*group+.13*cut+.28*stems+.26*edge,.01,.86);
    vec3 turf=mix(vec3(.088,.148,.045),vec3(.323,.286,.147),dry);
    turf=mix(turf,vec3(.189,.132,.074),.53*edge);
    turf*=clamp(1.+.13*group+.25*cut+.84*stems,.32,2.08);
    float contact=1.-smoothstep(.002,.026+span,abs(d));
    s.ao*=1.-.32*reach*contact;
    c=mix(c,turf,reach*cover);
    h=mix(h,.0022+.0011*cut+.002*stems-.0016*edge,reach*cover);
  }
  // IMG_3169 and 3170. Occlude indirect light beneath the leaning yucca
  // and the two runs of flowers in gateBorder. Estimated contact radii
  // in GATE metres, continuous across the lawn and broken stone.
  if (abs(wp.y)<.001 && kind>3.5 && garden< -4.8 && garden> -9.2 && gateSide>1. && gateSide<3.9) {
    vec2 q=vec2(-garden,gateSide);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    float bin=1.-smoothstep(.083,.42,length(q-vec2(8.476,1.693)));
    float flank=length(q-vec2(clamp(q.x,7.22,8.33),clamp(q.y,2.20,3.09)));
    float border=1.-smoothstep(.06,.49,flank);
    s.ao*=1.-max(max(.62*flowers,.79*(1.-smoothstep(.20,.58,foot))),max(.8*bin,.68*border));
  }
  if (planterToe<.32) {
    // Match the turn of addGateBed and its continuation on southApron.
    float grit=vnoise2(p*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,planterToe))*(.43+.47*grit);
    s.ao*=(.51+.49*smoothstep(.0,.064,planterToe))*(.76+.24*smoothstep(.0,.29,planterToe));
    c*=1.-dust*vec3(.38,.44,.52);
    rough=mix(rough,.98,dust);
  }
  // IMG_2713: the pale edge meets broken stone and grass on a curve.
  // Fade across filtered atlas texels instead of thresholding two bump maps.
  float seam = smoothstep(0.26,0.5,plan.g) * (1.0-smoothstep(0.5,0.94,plan.g));
  c = mix(c,vec3(0.72,0.635,0.51),seam);
  h *= 1.0-seam;
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
  ${J5}
  ${tf}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function rf(t="terracotta"){const o=O0.steps.map(({front:e,back:s,width:r,top:n})=>`vec4(${[e,s,r,n].map(fe).join(",")})`);return $e({key:t,surface:mh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  vec2 axis = uCoverA[0].zw;
  vec2 rel = wp.xz - uCoverA[0].xy;
  vec2 local = vec2(dot(rel,axis) + uCoverB[0].x, dot(rel,vec2(-axis.y,axis.x)));
  bool tread = abs(wn.y) > 0.7 && local.x >= 0.0 && local.x <= 1.01 && abs(local.y) <= uCoverB[0].y;
  if (abs(wn.y) > 0.7 && local.x > 1.5 && local.x < 5.6 && abs(local.y) < 2.85) q = local;
  if (tread) q = local * vec2(0.96,1.0);
  g_fw = pfwidth(q);
  // IMG_2327/2196. Physical quarry tiles and recessed mortar on the
  // private steps. Only these pieces carry the negative clay seed.
  // Keep the choice constant across each primitive. Derivative helpers
  // outside the edge must use the same bump field as covered samples.
  if (vPSeed < 0.) {
    vec2 d = wp.xz-vec2(${O0.origin.map(fe).join(",")});
    vec2 along = vec2(${O0.along.map(fe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${fe(O0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${fe(O0.tile)}+.5);
    float column = clamp(floor((a+.5*run.z+.002)*count/run.z),0.,count-1.);
    float joint = .5*(run.x+run.y)-.002;
    float row = step(joint,c);
    float kiln = hash21(vec2(column,2.*course+row)+17.32);
    vec3 body = vec3(a,wp.y,c);
    float wear = (vnoise(body*26.)-.5)*resolved(.060);
    float sand = vnoise(body*117.)-.5;
    float grain = sand*resolved(.016);
    float pits = smoothstep(.31,.45,sand)*resolved(.016);
    vec3 red = mix(vec3(.456,.142,.101),vec3(.526,.174,.119),kiln);
    s.albedo = red*(1.+.085*wear+.10*grain-.14*pits-.09*smoothstep(.003,.020,depth));
    // IMG_2327. A millimetre of muted clay either side of the
    // four-millimetre cross joint. Integrate over the pixel footprint
    // to retain a quiet seam as the tread foreshortens.
    float span = max(g_fw,.001);
    float offset = abs(c-joint);
    float area = clamp((.003-offset)/span+.5,0.,1.)-clamp((-.003-offset)/span+.5,0.,1.);
    s.albedo *= 1.-.14*area;
    s.height = .00028*wear+.00018*grain-.00016*pits;
    s.rough = .84+.06*wear+.05*grain;
    return s;
  }
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function cf(){return $e({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  // The Elena ramp has dusty, squared rubber pads, aligned with the
  // incline in IMG_2459. Other rubber fittings keep their own finish.
  vec2 rel=wp.xz-uCoverA[0].xy;
  vec2 axis=uCoverA[0].zw;
  vec2 local=vec2(dot(rel,axis)+uCoverB[0].x,dot(rel,vec2(-axis.y,axis.x)));
  vec2 pixel=max(fwidth(local),vec2(.0004));
  if (local.x>=-.001 && local.x<${fe(so.level.rampLength)}+.001 &&
      local.y>=${fe(so.level.rampAcross[0])}-.001 && local.y<=${fe(r0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${fe(so.level.rampAcross[0])});
    // Estimated 22 mm pitch. Average both axes at oblique angles
    // instead of letting the raised dots shimmer during a walk.
    vec2 d=abs(fract(ramp/.022)-.5)*.022;
    vec2 pad=clamp(min(vec2(.016),.5*pixel+.008-d)/pixel,0.,1.);
    pad=mix(pad,vec2(.016/.022),smoothstep(.005,.014,pixel));
    float cap=pad.x*pad.y;
    float grain=(vnoise2(ramp*83.)-.5)*(1.-smoothstep(.004,.012,max(pixel.x,pixel.y)));
    float scuff=smoothstep(.46,.73,dust+.29*grain);
    float edge=1.-smoothstep(.01,.14,ramp.x);
    float powder=clamp(.07+.11*(1.-cap)+.19*scuff+.12*edge+.07*grain,0.,1.);
    vec3 rubber=vec3(.247,.024,.027)*(.72+.35*cap+.16*dust);
    s.albedo=mix(rubber,vec3(.345,.171,.142),powder);
    s.rough=.87-.19*cap+.06*scuff;
    s.height=.0019*cap+.00025*grain;
  }
  return s;
}`})}function lf(){return $e({key:"roof",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float w = 0.21;
  float col = floor(uv.x / w);
  float u = fract(uv.x / w);
  float off = hash11(col + 0.5) * 0.3;
  float row = floor(uv.y / 0.36 + off);
  float v = fract(uv.y / 0.36 + off);
  float profile = sin(u * 3.14159);
  float cap = step(0.5, mod(col, 2.0));
  float hp = mix(profile * 0.45, profile, cap);
  float lip = smoothstep(0.85, 1.0, v) * 0.4;
  float id = hash21(vec2(col, row));
  vec3 c = mix(vec3(0.40, 0.16, 0.085), vec3(0.58, 0.28, 0.14), id);
  c *= 0.72 + 0.32 * hp;
  float lichen = smoothstep(0.55, 0.75, fbm2(wp.xz * 2.2 + wp.y));
  c = mix(c, vec3(0.42, 0.40, 0.30), lichen * 0.5);
  s.albedo = c;
  s.rough = 0.72;
  s.height = hp * 0.035 - lip * 0.01;
  s.ao = 0.55 + 0.45 * hp;
  return s;
}`})}function ur(t=new me(.28,.14,.07),o="timber"){return $e({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2692 and 2537. Cut the four grille leaves along the grain.
  // The joints use face UVs, but each length of wood has its own figure.
  float piece = abs(vPSeed);
  if (piece > 1.5 && piece < 9.5) {
    bool panel = piece > 3.5;
    vec2 axis = uCoverA[0].zw;
    vec2 offset = wp.xz - uCoverA[0].xy;
    float side = dot(offset,vec2(-axis.y,axis.x));
    float run = dot(offset,axis);
    vec2 cut = vec2(run,wp.y);
    if (piece > 2.5 && !panel) cut = cut.yx;
    float px = pfwidth(cut);
    cut.x += .32*side;
    cut += vec2(1.23,.47)*piece;
    float curl = vnoise2(cut*vec2(12.,2.8))-.5;
    cut.x += .012*curl;
    float grain = vnoise2(cut*vec2(88.,4.5))-.5;
    float pores = (vnoise2(cut*vec2(420.,28.))-.5)*(1.-smoothstep(.0008,.003,px));
    float figure = .32*curl + .36*grain*(1.-smoothstep(.004,.015,px)) + .43*pores;
    // Provisional chestnut stain, darker in the inset and less polished
    // close to the threshold. Keep the deeper tone on the NW leaf.
    float foot = 1.-smoothstep(.02,.30,wp.y-${fe(He+An)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${fe(He+An)};
      float end = y < .86 ? min(y-.10,.82-y) : min(y-.90,1.90-y);
      float edge = min(uv.x,.106-uv.x);
      s.ao = mix(.45,1.,smoothstep(.004,.030,end))*mix(.63,1.,smoothstep(.001,.009,edge));
      s.albedo *= .83;
    }
    return s;
  }
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  // Lower the contrast between stained rails and panels in the hall.
  vec2 delta = wp.xz - uCoverA[0].xy;
  float along = dot(delta,uCoverA[0].zw);
  float across = abs(dot(delta,vec2(-uCoverA[0].w,uCoverA[0].z)));
  float door = (1.-smoothstep(3.1,3.5,abs(along+1.)))
    * smoothstep(1.58,1.69,across) * (1.-smoothstep(2.55,2.75,across))
    * (1.-smoothstep(2.45,2.7,wp.y));
  c = mix(c, c * .34 + vec3(.036,.012,.005),door);
  s.albedo = c;
  // IMG_2206. Dark stained west shutters and the shadowed recess
  // glimpsed through each louvre. Preserve the other timber finishes.
  if (vPSeed>9.5 && vPSeed<11.5) {
    s.albedo *= vec3(.48,.42,.44);
    if (vPSeed>10.5) s.ao=.36;
  }
  // IMG_3167 and 3169. The patio shutters have a cooler, dark brown
  // finish. A separate seed marks the shadow inside each louvre bank.
  if (vPSeed>11.5 && vPSeed<13.5) {
    s.albedo = c*vec3(.37,.56,.94) + .009*grain;
    if (vPSeed>12.5) s.ao=.32;
  }
  // IMG_3169. The recessed top of each tilted blade is shaded by its
  // neighbour. Use the metric slat UV so the shadow follows the leaf.
  if (vPSeed>13.5 && vPSeed<14.5) {
    float edge = smoothstep(.022,.058,uv.y);
    s.albedo = c*vec3(.44,.69,1.12) + .014*grain;
    s.ao = 1.-.76*edge;
  }
  // The small private door is a lighter, weathered chestnut stain.
  if (vPSeed>14.5 && vPSeed<15.5) {
    s.albedo = c*vec3(1.22,1.36,1.64);
  }
  // The garden door still encodes its inset board heights as negative seeds.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${fe(He+An)} + (-vPSeed > .85 ? .90 : .10);
    float localY = uv.y-bottom;
    float rail = min(localY,-vPSeed-localY);
    float joint = min(uv.x,.106-uv.x);
    float shade = 1.-smoothstep(.004,.030,rail);
    float bevel = 1.-smoothstep(.001,.009,joint);
    s.albedo *= .83;
    s.ao = (1.-.55*shade)*(1.-.37*bevel);
  }
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Ti(t,o){return $e({key:o,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  ${o==="ironBlack"?`
  // IMG_3170. Only the two covers and grate use these seeds. Filter the
  // raised checker pattern before it falls below a pixel in the lane.
  if (vPSeed < -3169.5) {
    vec2 d = vec2(uv.x+uv.y,uv.x-uv.y)*31.;
    float px = max(fwidth(d.x),fwidth(d.y));
    vec2 cell = abs(fract(d)-.5);
    float rib = (1.-smoothstep(.12,.21,min(cell.x,cell.y))) * (1.-smoothstep(.32,.95,px));
    float patina = vnoise2(uv*83.);
    vec3 casting = vPSeed < -3170.5 ? vec3(.18,.23,.26) : vec3(.082,.091,.097);
    s.albedo = casting*(.78+.46*patina+.17*rib);
    s.height = .00062*rib+.00016*patina;
    s.rough = .76-.15*rib;
    return s;
  }`:""}
  float n = fbm3(wp * 7.0);
  float wear = fbm3(wp * 23.0 + 3.0);
  // IMG_2522, 2537, 2692. Only the small Elena grille rods carry
  // this UV marker. Provisional rubbed green paint and dull bare metal.
  if (uv.x < -511.5) {
    float scuff = smoothstep(.61,.83,wear);
    vec3 paint = mix(uIron,vec3(.026,.056,.045),.46);
    s.albedo = mix(paint*(.76+.51*n),vec3(.062,.065,.054),.52*scuff);
    s.rough = .53+.16*scuff;
    s.height = .00018*n-.00009*scuff;
    return s;
  }
  float chip = smoothstep(0.68, 0.74, wear);
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function hf(){return $e({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  // IMG_2287. Frosted, unlit panes on the single garden post.
  vec2 post = wp.xz - vec2(-151.92837,58.49638);
  if (wp.y > 2.80 && wp.y < 3.14 && dot(post,post) < .033) {
    s.albedo = vec3(.39,.415,.394) * (.88+.18*dirt);
    s.rough = .42;
  }
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function df(){const t=$e({key:"awning",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = (wp.x + wp.z) / 0.26;
  float w = max(fwidth(k), 0.02);
  float st = smoothstep(0.5 - w, 0.5 + w, fract(k)) - smoothstep(1.0 - w, 1.0, fract(k));
  vec3 c = mix(vec3(0.84, 0.83, 0.78), vec3(0.04, 0.16, 0.48), st);
  c *= 0.9 + 0.12 * fbm2(wp.xz * 3.0 + wp.y);
  s.albedo = c;
  s.rough = 0.85;
  s.trans = 0.0;
  return s;
}`});return t.side=jo,t}function Zc(t="leaves",o=.55){const e=$e({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        // The instance transform already scales this local bend. Keep
        // the two detailed gate batches stiffer at the attached base.
        float flex = uv.x>1.5 ? .74*uv.y : 1.;
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0 * flex;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // Only the cupped hedge and yucca use this UV range. Keep their
  // detail attached to each leaf as it moves and fade subpixel veins.
  bool gateBlade=uv.x>1.5;
  if (gateBlade) uv.x-=2.;
  float vein = (1.-smoothstep(0.,.03,abs(uv.x-.5)))*.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  s.height = vein * 0.0004;
  ${t==="leaves"?`
  // IMG_3170. Gloss along the turned leaf edge, shadow on either
  // side of the fold and mottled tips on the gate and terrace hedges.
  if (!gateBlade && wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    float curl=abs(uv.x-.5);
    float glint=smoothstep(.24,.48,curl)*max(.0,wn.y+.22);
    float dotting=vnoise(wp*vec3(33.,42.,33.));
    float fold=smoothstep(.025,.16,curl)*(1.-smoothstep(.16,.42,curl));
    float tip=smoothstep(.33,.98,uv.y);
    s.albedo*=vec3(1.04,.96,1.07)*max(.36,.72+.57*dotting+.22*tip-.21*fold+.25*glint);
    s.rough=clamp(uLeafRough-.15*glint-.09*tip,.29,.78);
    s.height=.00033*vein+.00016*dotting;
  }`:t==="bracts"?`
  // The pale petals are opaque where several bracts overlap.
  if (wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    s.trans=.31;
    s.albedo*=.86+.19*smoothstep(.08,.9,uv.y);
  }`:""}
  ${t==="fronds"?`
  // IMG_2800 / 2967. The fan pleats overlap at the petiole. Keep
  // their centres deep green and transmit more light at the open tips.
  vec2 fanAxis = normalize(vec2(19.67,33.76));
  vec2 fanPos = wp.xz-vec2(-164.75,18.93);
  float station = dot(fanPos,fanAxis);
  float side = dot(fanPos,vec2(-fanAxis.y,fanAxis.x));
  float bed = smoothstep(32.,33.1,station)*(1.-smoothstep(38.65,39.15,station))
    *smoothstep(.34,.74,side)*(1.-smoothstep(2.35,2.8,side))
    *(1.-smoothstep(1.9,2.4,wp.y));
  float tip = smoothstep(.03,.91,uv.y);
  float folded = abs(dot(wn.xz,fanAxis));
  s.trans *= mix(1.,(.14+.51*tip)*(.63+.37*folded),bed);
  s.albedo *= mix(vec3(1.),mix(vec3(.51,.68,.72),vec3(.86,.98,.91),tip),bed);`:""}
  ${t==="leaves"?`
  if (gateBlade) {
    // IMG_3170, 3167. The pale veins curve out of the rib, dividing
    // the waxy surface into cushions. Keep every mark in leaf space.
    float x=uv.x-.5, side=abs(x);
    float width=max(.001,fwidth(uv.x));
    float fine=1.-smoothstep(.026,.16,width);
    float y=uv.y, seed=vPSeed;
    float rib=(1.-smoothstep(.004,.019+width,side))*.028/(.028+width);
    vec2 st=uv*vec2(4.,8.)+seed*41.;
    float bloom=vnoise2(st*.54);
    float spots=vnoise2(st*3.4);
    float grain=(vnoise2(st*7.6)-.5)*fine;
    float rank=y*(4.6+2.1*seed)-side*(1.52+.6*y-.75*side)
      +seed+.41*x+.47*bloom+.10*spots;
    float footprint=fwidth(rank);
    float band=abs(fract(rank)-.5);
    float branch=(1.-smoothstep(.004,.055+.38*footprint,band))
      *(1.-smoothstep(.08,.5,footprint))*(1.-smoothstep(.13,.47,side));
    float rim=smoothstep(.445,.5,side)*(1.-smoothstep(.06,.29,width));
    float aged=smoothstep(.71,.94,seed)*smoothstep(.67,1.,y+.19*bloom);
    float stain=smoothstep(.67,.87,spots+.19*grain)*fine;
    float wax=clamp(.38+.38*bloom+.25*y-.56*aged-.21*stain,.0,1.);
    float cell=smoothstep(.03,.45,band)*(1.-smoothstep(.12,.47,footprint));
    // Deep evergreen, cool blue undersides and yellow-green new growth.
    // Younger shoots here share the same clipping line as mature wood.
    vec3 hue=mix(vec3(.62,.77,.73),vec3(.91,1.08,.61),smoothstep(.11,.95,seed));
    hue=mix(hue,vec3(1.29,1.03,.51),aged);
    hue=mix(hue,vec3(.80,.48,.24),stain*.61);
    float flush=.74+.46*smoothstep(.03,.82,y);
    s.albedo=hue*flush*(.48+.79*bloom+.98*rib+.42*branch+.48*rim
      +.26*(spots-.5)+.26*grain+.10*cell);
    float late=1.-smoothstep(.14,.48,uSunDir.y);
    float low=1.-smoothstep(-.38,.77,wn.y);
    float pocket=vnoise(wp*vec3(6.3,8.5,6.3));
    s.albedo*=mix(vec3(1.),vec3(.62,.80,1.08),late*low);
    s.albedo*=.73+.53*pocket;
    s.rough=.62-.42*wax+.08*rib;
    s.trans=clamp(.33+.39*y+.21*rim-.15*aged,.16,.94);
    // The petiole and the inner third sit behind newer leaves.
    s.ao=.46+.54*smoothstep(.0,.64,y+.13*bloom);
    s.height=.00033*rib+.00016*branch+.00058*bloom+.00024*cell
      +.00017*spots+.000042*grain+.00034*rim;
  }`:t==="fronds"?`
  if (gateBlade) {
    // IMG_3169. Fibres run lengthwise along the folded sword leaves.
    // Estimate a narrow, pale margin and an occasional drying tip.
    float width=max(.001,fwidth(uv.x)), u=abs(uv.x-.5);
    float edge=smoothstep(.456-.52*width,.50,u)*.064/(.064+width);
    float rib=(1.-smoothstep(.0,.031+.45*width,u))*.051/(.051+width);
    float grain=uv.x+.012*sin(5.*uv.y+vPSeed*21.);
    float band=(vnoise2(vec2(grain*6.+vPSeed*71.,uv.y*1.4))-.5)
      *(1.-smoothstep(.055,.27,width));
    float fibre=(vnoise2(vec2(grain*23.+vPSeed*39.,uv.y*2.8))-.5)
      *(1.-smoothstep(.018,.078,width));
    float dry=smoothstep(.71,.98,vPSeed)*smoothstep(.72,.99,uv.y+.12*band+.08*fibre);
    float blade=mix(.84,1.19,smoothstep(.09,.89,uv.y));
    vec3 stain=mix(vec3(.91,1.,1.05),vec3(1.16,1.04,.78),vPSeed);
    s.albedo=mix(stain,vec3(1.84,1.04,.64),dry)
      *(blade+.53*band+.58*fibre+.29*rib)+edge*vec3(1.49,1.16,.68);
    s.rough=.49+.21*dry-.16*edge+.12*band;
    s.trans=clamp(.32+.51*uv.y+.32*edge-.11*dry,.0,1.);
    s.height=.00042*rib+.00036*band+.00017*fibre-.00017*edge;
    #ifdef GATE_PLANT_AO
      // Estimate how much sky is visible through the overlapping fan
      // when screen-space occlusion is off. Only indirect light is
      // attenuated. Exposed tips and margins keep their highlights.
      float reach=smoothstep(.11,.98,uv.y+.19*(vPSeed-.5));
      float openBlade=smoothstep(-.53,.81,wn.y);
      s.ao=mix(.21,.69+.21*openBlade,reach)+.09*edge;
    #endif
  }`:""}
  return s;
}`});return e.side=jo,e}function Qr(t=new me(.2,.15,.11),o="bark"){return $e({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  ${o==="bark"?`
  // IMG_3170. Provisional ashy bark split along the stem with short,
  // pale scales. Only the leaning gate yucca has negative radial UVs.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5) {
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse=1.-smoothstep(.014,.042,pixel);
    float fine=1.-smoothstep(.004,.016,pixel);
    float a=atan(grain.z+.000001,grain.x+.000001), y=wp.y;
    // Match the twelve winding channels carved into the cane. Each
    // rib splits into two irregular rows of scales with staggered ends.
    float channel=12.*a+1.24*sin(4.*a+y*1.61)+.63*cos(7.*a-y*2.4);
    float fibre=vnoise(grain*vec3(88.,12.,88.))-.5;
    float grit=vnoise(grain*vec3(173.,135.,173.))-.5;
    float split=smoothstep(.52,.98,cos(channel+.38*fibre))*coarse;
    float col=channel/3.14159265+.22*fibre+.14*(f-.5);
    float id=mod(floor(col),24.);
    vec2 seed=hash22(vec2(id,6.81));
    float row=y*(12.+8.*seed.x)+seed.y+.31*(f-.5)+.16*fibre;
    float chip=hash21(vec2(id,floor(row)))-.5;
    float side=abs(fract(col)-.5), end=fract(row);
    float d=min(.5-side,min(end,1.-end)-.26*side*side);
    float cut=(1.-smoothstep(.006,.102,d))*fine;
    float lip=smoothstep(.58,.94,end)*(1.-cut)*fine;
    float tone=.91+.39*(n-.5)+.39*coarse*fibre-.49*split
      +fine*(.49*chip+.76*grit)+.35*lip-.38*cut;
    s.albedo=mix(vec3(.181,.124,.091),vec3(.295,.256,.222),n+.22*lip)*max(.19,tone);
    s.ao*=1.-.26*split-.24*cut;
    #ifdef GATE_PLANT_AO
      // The cane ends disappear into the rosettes (IMG_3169).
      float crown=smoothstep(2.71,3.37,wp.y);
      s.ao*=1.-.86*crown;
      s.albedo*=mix(vec3(1.),vec3(.29,.38,.22),crown);
    #endif
    s.height=.0028*coarse*fibre-.002*split+.0016*lip-.0023*cut+.0011*grit*fine;
  }`:""}
  ${o==="elena-east-bark"?`
  // IMG_3170. Thin, tapering green-brown forks between the leaves.
  if(uv.x>1.5) {
    float bud=smoothstep(.04,.98,uv.y);
    float fleck=vnoise(wp*255.);
    s.albedo=mix(vec3(.038,.022,.012),vec3(.066,.055,.017),bud)*(.45+fleck);
    s.ao=.69+.19*fleck;
    s.height=.00022*fleck;
  }
  // IMG_2458. Only the pollard's bole carries negative radial UVs.
  // Fade the estimated pale scales and old pruning scars at the fork.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5 && wp.y < 2.12) {
    float wood = smoothstep(.01,.19,wp.y)*(1.-smoothstep(1.75,2.12,wp.y));
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse = 1.-smoothstep(.023,.061,pixel);
    float fine = 1.-smoothstep(.006,.024,pixel);
    float scale = vnoise(grain*vec3(28.,17.,28.))-.5;
    float fleck = vnoise(grain*vec3(96.,68.,96.))-.5;
    float y = wp.y+.019*scale+.045*uv.y;
    float collar = length(vec2(uv.y-.038,(y-1.26)*.73));
    float cut = min(abs(y-.46),min(abs(y-.79),abs(collar-.059)));
    float scar = (1.-smoothstep(.004,.019+.45*pixel,cut))*.016/(.016+pixel);
    float grainValue = coarse*(1.24*scale+.72*(f-.5)-1.03*scar) + fine*1.48*fleck;
    s.albedo *= mix(vec3(1.),vec3(1.14,1.17,1.19)*clamp(1.+grainValue,.32,1.96),wood);
    s.height += wood*(coarse*(.0027*scale-.0036*scar)+.002*fine*fleck);
  }`:""}
  ${o==="elena-fork-bark"?`
  // IMG_2461. The grille trunk shares its batch with the short hedge
  // at the gate. Restrict the provisional grey flakes to the trunk.
  float px = max(length(dFdx(wp)),length(dFdy(wp)));
  float mask = smoothstep(38.,40.,wp.z)*(1.-smoothstep(.008,.023,px));
  if (mask > 0.) {
    float scale = vnoise(wp*vec3(48.,19.,48.));
    float split = smoothstep(.56,.79,scale+.33*(f-.5));
    float fleck = smoothstep(.48,.78,vnoise(wp*96.))*(1.-smoothstep(.004,.011,px));
    s.albedo *= 1.+mask*(vec3(.19,.26,.33)+1.25*fleck-.63*split);
    s.height += mask*(.0012*fleck-.0016*split);
  }`:""}
  ${o==="cervantes-trained-bark"?`
  // IMG_2342/2540. The lawn standard shares a batch with the trained
  // pair. Fade the estimated bark grain into the first fork.
  vec3 stem = wp - vec3(-154.30,0.,59.95);
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  float wood = (1.-smoothstep(.112,.161,length(stem.xz)))
    *smoothstep(.04,.155,wp.y)*(1.-smoothstep(.94,1.17,wp.y));
  if (wood > 0. && pixel < .024) {
    float broad = wood*(1.-smoothstep(.009,.024,pixel));
    float fine = wood*(1.-smoothstep(.0035,.012,pixel));
    float fibre = vnoise(stem*vec3(58.,8.5,58.));
    float groove = smoothstep(.56,.78,fibre+.18*(f-.5));
    float fleck = (f-.5)*broad;
    s.albedo *= 1.+vec3(.52,.59,.69)*fleck+vec3(.01,.025,.056)*broad
      -.31*fine*groove;
    s.height += .00069*fleck-.00064*fine*groove;
  }`:""}
  return s;
}`})}function ff(){return $e({key:"pot",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 6.0);
  float salt = smoothstep(0.55, 0.8, fbm3(wp * 3.0 + 7.0));
  vec3 c = vec3(0.52, 0.22, 0.11) * (0.8 + 0.35 * n);
  c = mix(c, vec3(0.7, 0.66, 0.6), salt * 0.45);
  s.albedo = c;
  s.rough = 0.85;
  s.height = vnoise(wp * 50.0) * 0.0008;
  return s;
}`})}function tc(t=null,o=new me(.78,.78,.74),e="ceramic"){return $e({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function pf(){return $e({key:"coping",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 3.0);
  float fw = length(fwidth(wp));
  float pit = smoothstep(0.74, 0.82, vnoise(wp * 40.0)) * (1.0 - smoothstep(0.006, 0.015, fw));
  float vein = smoothstep(0.02, 0.0, abs(fbm3(vec3(wp.x * 2.0, wp.y * 10.0, wp.z * 2.0)) - 0.5));
  vec3 c = vec3(0.88, 0.82, 0.69) * (0.93 + 0.1 * n);
  c *= 1.0 - pit * 0.12 - vein * 0.06;
  s.albedo = c;
  s.rough = 0.62 - 0.08 * n;
  s.height = -pit * 0.0006 + n * 0.0012;
  return s;
}`})}function uf(){return $e({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function mf(){return $e({key:"foliagecore",surface:`
// IMG_3170. Recessed foliage behind the individual 3D shoots. Four
// overlapping layers of small, angled leaves replace blurry clumps
// at arm's length. A leaf and its shadow fit inside one jittered cell.
vec2 innerSpray(vec2 q,float pixel,float value) {
  float relief=0.;
  for(int i=0;i<4;i++){
    vec2 id=floor(q);
    vec2 seed=hash22(id+float(i)*31.);
    vec2 tilt=seed-.5;
    vec2 p=fract(q)-.5-.16*tilt;
    vec2 dir=vec2(tilt.x,tilt.y+.001);
    dir=dot(dir,dir)>.0001 ? normalize(dir) : vec2(0.,1.);
    float t=dot(p,dir)/(.32+.088*seed.y);
    float side=dot(p,vec2(-dir.y,dir.x))+.038*t*t;
    float w=(.125+.079*seed.x)*(1.-t*t)*(1.-.26*t);
    float sd=abs(side)-w;
    float mask=1.-smoothstep(-pixel,pixel,sd);
    float vein=(1.-smoothstep(.0,.014+pixel,abs(side)))*.033/(.033+pixel);
    float light=.17+.39*seed.x+.24*seed.y+.25*t+.23*clamp(side/pixel,-1.,1.)*dir.x;
    light*=.56+.55*smoothstep(-.9,.34,t)+.24*sin(21.*t-19.*abs(side));
    value*=.99-.32*(1.-smoothstep(0.,.083,sd));
    value=mix(value,light+.17*vein,mask);
    relief=mix(relief,.43+.24*t+.17*vein+max(.0,-sd),mask);
    q=mat2(.8,.6,-.6,.8)*q+vec2(5.37,1.71);
  }
  return vec2(value,relief);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  // IMG_3167/3169/3170. In the three clipped beds the gaps between
  // individual leaves show shaded wood and older olive foliage.
  if (wp.y>.45 && wp.y<1.86) {
    vec2 g=mat2(${Le.ax},${Le.cx},${Le.az},${Le.cz})*
           (wp.xz-vec2(${Le.ox},${Le.oz}));
    bool gateBed=abs(g.y-1.775)<.47 && g.x> -4.08 && g.x<0.;
    bool longBed=abs(g.x+5.60)<.76 && g.y>2.56 && g.y<15.78;
    bool endBed=abs(g.y-15.43)<.39 && g.x> -5.69 && g.x<.10;
    if (gateBed || longBed || endBed) {
      float tips=smoothstep(.8,gateBed ? 1.78 : 1.39,wp.y);
      vec3 interior=mix(vec3(.038,.043,.022),vec3(.069,.091,.041),tips);
      // IMG_3167. The lawn-facing side catches more reflected light
      // from pale paving than the narrow bed beside the gate.
      float lawn=gateBed ? 0. : smoothstep(.48,.93,wp.y);
      s.albedo=mix(vec3(.012,.014,.009),interior,detail);
      s.albedo*=1.+.55*lawn;
      // One diagonal projection across both runs avoids an axis
      // change at the corner. Fade the fine leaves as they recede.
      if (pixel<.029) {
        vec2 q=vec2(g.x+g.y,wp.y+.48*(g.x-g.y));
        float close=1.-smoothstep(.006,.029,pixel);
        vec2 spray=innerSpray(q*16.6,clamp(pixel*11.,.012,.18),.05+.28*detail);
        vec3 colour=mix(vec3(.002,.002,.001),interior*(.79+.18*lawn),spray.x);
        colour*=mix(vec3(.90,.94,1.04),vec3(1.12,1.06,.97),clump);
        s.albedo=mix(s.albedo,colour,close);
        s.height=.0034*close*spray.y;
        detail*=1.-.81*close;
        clump*=1.-.75*close;
      }
    }
  }
  s.height += 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function gf(){return $e({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function vf({id:t,centre:o,depths:e,steps:s}){function r(d,h,p){const[m,g,l]=bs.ladders[d],c=(f,v)=>`vec2(${f.toFixed(5)},${v.toFixed(5)})`;return{centre:c(l[0]+h,l[1]+p),halfSpan:c((g[0]-m[0])/2,(g[1]-m[1])/2)}}const n=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return $e({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new hn(...o,...e)},uFlight:{value:s?new hn(...s.start,...s.forward):new hn},uBend:{value:new rt(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
uniform vec4 uBasin, uFlight;
uniform vec3 uBend;
uniform float uNorthPool;
// IMG_2204/2205 locate the o2/o3 ladders. The opaque surface normally
// hides the kit below y=-.16. Trace the refracted ray in metres of
// vertical depth and let the existing absorption tint the nearest hit.
void northLadder(vec2 p, vec3 ray, float pixel, inout vec3 tile, inout float depth) {
  // Centres interpolated between poolKit's 35 tube rings at the water
  // plane. Linear fits through the three treads approximate the bow.
  bool east = p.x > -175.;
  vec2 rel = p - (east ? ${a.centre} : ${n.centre});
  // Flat-water refraction allows .92 m over the .80 m shaft. Leave
  // room for half the tread width and the moving water normal.
  if (dot(rel,rel)>1.69) return;
  vec2 halfSpan = east ? ${a.halfSpan} : ${n.halfSpan};
  vec2 lean = east ? vec2(.040,.089) : vec2(.0019,.087);
  vec2 slope = ray.xz/max(-ray.y,.25);
  vec2 drift = slope-lean;
  float aa = clamp(.55*pixel,.001,.038);
  float visibility = 1.-smoothstep(.045,.115,pixel);
  // A 28 mm thick, 100 mm deep box at each kit tread. Project its
  // thickness into the ray footprint, keeping the front edge shaded.
  float width = length(halfSpan);
  vec2 axis = halfSpan/width;
  mat2 local = mat2(axis.x,-axis.y,axis.y,axis.x);
  vec2 run = local*rel, stepRay = local*drift;
  vec2 extent = vec2(width,.05);
  for (int i=2;i>=0;i--) {
    float y = .06+.26*float(i);
    vec2 gap = abs(run+y*stepRay)-extent-.014*abs(stepRay);
    float edge = max(gap.x,gap.y);
    float cover = visibility*(1.-smoothstep(-aa,aa,edge));
    float face = smoothstep(-aa,aa,abs(run.y+(y-.014)*stepRay.y)-.05);
    tile = mix(tile,mix(vec3(.61,.66,.69),vec3(.12,.16,.19),face),cover);
    depth = mix(depth,y-.014,cover);
  }
  // Closest approach to each 22 mm radius rail in the moving frame.
  float invSpeed2 = 1./max(dot(drift,drift),.000001);
  for (int side=-1;side<=1;side+=2) {
    vec2 offset = rel - float(side)*halfSpan;
    float y = clamp(-dot(offset,drift)*invSpeed2,0.,.80);
    vec2 miss = offset+y*drift;
    float d2 = dot(miss,miss);
    float cover = visibility*(1.-smoothstep(.022-aa,.022+aa,sqrt(d2)));
    float hit = max(0.,y-sqrt(max(0.,.022*.022-d2)*invSpeed2));
    if (hit<depth) {
      float sheen = 1.-smoothstep(.0,.022*.022,d2);
      tile = mix(tile,vec3(.12,.16,.19)+vec3(.46,.49,.51)*sheen,cover);
      depth = mix(depth,hit,cover);
    }
  }
}
float ridgeN(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float causticOrganic(vec2 p, float t, float fw){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  float a = ridgeN(p * 1.1 + w + t * 0.05);
  float b = ridgeN(p * 2.3 - w * 0.8 + 5.1 - t * 0.07);
  float c = pow(a, 5.0) * 0.65 + pow(b, 6.0) * 0.35;
  return c * (1.0 - smoothstep(0.03, 0.2, fw));
}
float g_sunVisPool(vec3 wp){ return 1.0; }
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  float t = uTime;
  float h = 0.0;
  vec3 waveNormal = vec3(0.,1.,0.);
  if (uNorthPool > .5) {
    // IMG_2204/2205. Small crossing ripples leave the steps readable.
    // Directions, wavelengths and millimetre amplitudes are provisional.
    // Fade each wave before the projected pixel spans half a cycle.
    vec2 q = p-uBasin.xy;
    float footprint = pfwidth(p);
    vec3 ax = vec3(5.2,-3.7,12.8), az = vec3(2.1,8.3,-4.4);
    vec3 bx = vec3(-16.1,9.7,35.6), bz = vec3(-8.1,25.4,13.7);
    vec3 ka = vec3(5.61,9.09,13.54), kb = vec3(18.02,27.19,38.15);
    vec3 pa = ax*q.x + az*q.y - t*sqrt(9.81*ka);
    vec3 pb = bx*q.x + bz*q.y - t*sqrt(9.81*kb) + vec3(1.4,3.8,2.1);
    vec3 a = vec3(.0038,.0026,.0018)*(1.-smoothstep(.75,2.2,ka*footprint));
    vec3 b = vec3(.0012,.0007,.00036)*(1.-smoothstep(.75,2.2,kb*footprint));
    h = dot(a,sin(pa)) + dot(b,sin(pb));
    // Analytic slopes keep both rays tied to the same moving surface.
    vec3 da = a*cos(pa), db = b*cos(pb);
    waveNormal = normalize(vec3(-dot(da,ax)-dot(db,bx),1.,-dot(da,az)-dot(db,bz)));
  } else {
    h += sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004;
    h += (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02;
    h += (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    h += (vnoise2(p * 9.0 + vec2(t * 0.6, -t * 0.4)) - 0.5) * 0.0028;
  }
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, waveNormal, 1.0 / 1.33);
  float dc = length(p - uBasin.xy);
  float depth = mix(uBasin.z, uBasin.w, smoothstep(0.5, 5.5, dc));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  bool curved = uBend.z > 1.5;
  vec2 flight = fp - uFlight.xy;
  vec2 bend = fp - uBend.xy;
  float run = curved ? 2.14-length(bend) : dot(flight,uFlight.zw);
  float span = curved ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(uFlight.w,-uFlight.z))));
  float steps = step(0.5,uBend.z) * span * step(-0.12,run) * step(run,1.14);
  float tread = clamp(floor(run / 0.38),0.0,2.0);
  float nose = 1.0 - smoothstep(0.012,0.032+fw,abs(mod(run+0.19,0.38)-0.19));
  tile = mix(tile,vec3(0.56,0.91,0.95)-nose*vec3(0.43,0.42,0.24),steps);
  depth = mix(depth,0.21+0.23*tread,steps);
  float ladderPixel = pfwidth(p);
  if (uNorthPool>.5 && ladderPixel<.115) northLadder(p,R,ladderPixel,tile,depth);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.42, 0.42, 0.14) * depth * 1.7);
  // clear water: the floor colour comes through by absorption (no milky diffuse film on top)
  s.albedo = tile * absorb * (0.5 + 0.75 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.03, 0.12, 0.17) * 0.55;
  // Fresnel reflection on the rippled surface: warm amber sky low down, deep blue overhead, and the warm band of
  // sunlit cream / terracotta house fronts around the pool near the horizon (the SSR adds the exact facades on top)
  {
    vec3 Nr = waveNormal;
    if (uNorthPool <= .5) {
      vec2 e1 = vec2(0.03, 0.0);
      float hc = (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
      float hx = (fbm2((p + e1) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
      float hz = (fbm2((p + e1.yx) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1.yx) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
      Nr = normalize(vec3(-(hx - hc) / 0.03 * 2.2, 1.0, -(hz - hc) / 0.03 * 2.2));
    }
    vec3 Rr = reflect(V, Nr);
    float cosV = clamp(dot(-V, Nr), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
    float ry = max(Rr.y, 0.0);
    if (uNorthPool > .5) {
      // IMG_2204/2205: pale walls above dark hedges. The north awning
      // walls in north_pool_frontages lie about 13 m from the basin
      // centre along (.515,.857). Other extents and heights provisional.
      mat2 court = mat2(.857,.515,-.515,.857);
      vec2 origin = court*(p-uBasin.xy), ray = court*Rr.xz;
      vec2 exits = (vec2(13.)-sign(ray)*origin)/max(abs(ray),vec2(.001));
      float travel = min(min(exits.x,exits.y),32.);
      vec2 hit = origin+travel*ray;
      float up = travel*ry;
      // Soft openings for off-screen walls. Balanced also adds SSR.
      float openings = vnoise2(vec2((hit.x+hit.y)*.48,up*.68));
      float lime = smoothstep(.95,2.15,up)*(.42+.58*smoothstep(.22,.68,openings));
      vec3 wall = mix(vec3(.085,.145,.115),vec3(.81,.82,.80),lime);
      wall *= mix(vec3(.83,.91,1.),uSunColor,.42);
      vec3 horizon = mix(vec3(1.,.60,.30),vec3(.72,.84,.98),smoothstep(.14,.55,uSunDir.y));
      vec3 sky = mix(horizon,vec3(.23,.43,.88),smoothstep(.10,.85,ry));
      vec3 reflected = mix(wall,sky,smoothstep(5.6,7.3,up));
      s.emissive += reflected*F*.53;
      s.albedo *= 1.-F*.76;
      // Shadowed direct specular supplies glints on the disturbed normal.
      // Weaken the flat clear coat. The renderer filters distant highlights.
      s.rough = .0525; // Three.js minimum physical roughness
      s.clear = .18;
      s.ccRough = .085;
    } else {
      vec3 skyR = mix(vec3(1.0, 0.58, 0.28), vec3(0.3, 0.42, 0.72), smoothstep(0.05, 0.55, ry));
      float az = atan(Rr.z, Rr.x);
      float facade = 0.82 + 0.18 * vnoise2(vec2(az * 14.0, 0.0)) - 0.35 * smoothstep(0.55, 0.62, vnoise2(vec2(az * 40.0, ry * 30.0)));
      vec3 houseR = mix(vec3(1.0, 0.8, 0.55), vec3(0.85, 0.42, 0.25), smoothstep(0.13, 0.16, ry) * 0.7) * facade;
      float band = 1.0 - smoothstep(0.15, 0.2, ry);
      vec3 refl = mix(skyR * 0.75, houseR, band) * uSunColor * 0.16;
      s.emissive += refl * F * 2.3;
      s.albedo *= 1.0 - F * 0.6;
      // golden sun glints dancing on the ripple crests (stronger toward grazing view)
      float gl = vnoise2(p * 6.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 9.5 - vec2(t * 0.4, t * 0.6));
      float gl2 = vnoise2(p * 17.0 + vec2(-t * 0.9, t * 0.8));
      float glint = smoothstep(0.6, 0.7, gl) * smoothstep(0.66, 0.8, gl2) * (1.0 - smoothstep(0.03, 0.09, pfwidth(p)));
      float graze = 1.0 - abs(V.y);
      // crisp golden sparkles on the sunward ripple crests
      float sunward = 0.6 + 0.4 * max(dot(normalize(vec2(uSunDir.x, uSunDir.z)), normalize(V.xz)), 0.0);
      s.emissive += uSunColor * vec3(1.0, 0.72, 0.36) * glint * (0.5 + 2.2 * graze * graze) * 2.4 * sunward;
      s.rough = 0.02;
      s.clear = 1.0; s.ccRough = 0.02;
    }
  }
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function wf(){return $e({key:"pooltile",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  float fw = pfwidth(q);
  float tres = 1.0 - smoothstep(0.006, 0.015, fw);
  float glaze = mix(0.5, hash21(t.id), tres);
  vec3 c = mix(vec3(0.38, 0.72, 0.8), vec3(0.55, 0.86, 0.9), glaze);
  float gr = (1.0 - smoothstep(0.0012, 0.0024 + fw, t.edge)) * tres;
  s.rough = 0.25;
  // North atlas bounds from poolPlan. IMG_2204/2205 show cobalt
  // directly below the lip and a narrower blue-green strip at water.
  // The lip ends at -.018 m, water at -.16 m. Course count, glaze
  // and damp margin are provisional. Filter the boundary independently
  // of the grout so the band survives at walking distance.
  float blur = max(.0005, .5*fwidth(wp.y));
  if (all(lessThan(abs(wp.xz - vec2(-177.,20.)), vec2(12.)))) {
    float band = smoothstep(-.10-blur, -.10+blur, wp.y);
    float wet = 1.0 - smoothstep(-.16, -.125, wp.y);
    c = mix(vec3(.18,.50,.69), vec3(.026,.095,.34), band);
    c *= (.78 + .44*glaze) * (1.0 - .19*wet);
    c = mix(c, vec3(.62,.73,.78), gr * .32);
    s.rough = .29 - .11*wet + .15*gr;
  } else {
    c = mix(c, vec3(0.08, 0.26, 0.6), step(-0.08, wp.y) * step(wp.y, -0.02));
    c = mix(c, vec3(0.75), gr * 0.5);
  }
  s.albedo = c;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`})}function Ql(t=6){return $e({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function xf(){const t=$e({key:"lanternpane",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  // The single Elena pendant is unlit in IMG_2520. A translucent
  // neutral pane catches daylight without the shared amber flicker.
  vec2 rel = wp.xz - uCoverA[0].xy;
  if (dot(rel,rel) < 6.25 && abs(dot(rel,uCoverA[0].zw)+1.925) < .12) {
    s.albedo = vec3(.49,.51,.48) * (.7+.45*seed);
    s.alpha = .23+.40*f+.09*seed;
    s.rough = .27;
    return s;
  }
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ea(t,o){return $e({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function bf(){return $e({key:"coir",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz;
  float f = vnoise2(q * vec2(260.0, 70.0)) * vnoise2(q * vec2(70.0, 260.0));
  float n = fbm2(q * 6.0);
  vec3 c = vec3(0.34, 0.22, 0.1) * (0.65 + 0.7 * f) * (0.85 + 0.3 * n);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), smoothstep(0.45, 0.8, fbm2(q * 2.0 + 3.0)) * 0.5);
  // worn, trodden centre (flattened, paler, dusty) and frayed darker edges where the fibre has broken off
  float trod = smoothstep(0.55, 0.85, fbm2(q * 3.5 + 1.7));
  c = mix(c, vec3(0.42, 0.33, 0.21), trod * 0.45);
  float fray = smoothstep(0.6, 0.9, vnoise2(q * 45.0)) * smoothstep(0.5, 0.75, fbm2(q * 9.0 + 4.0));
  c = mix(c, c * 0.45, fray * 0.6);

  // IMG_2537 faces north through the western pair of recesses.
  // Approximate the contrasting woven motifs on the existing insets.
  vec2 rel = wp.xz - vec2(${fe(ze.ox)},${fe(ze.oz)});
  vec2 axis = vec2(${fe(ze.ax)},${fe(ze.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${fe(r1.find(t=>t.side>0).bays[1])}
                          : ${fe(r1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${fe(r0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${fe(He+An+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .30) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.x+matP.y,matP.x-matP.y)*.7071;
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.064+.056*row,.0735),vec2(.128,.147)) - vec2(.064,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.128+.5+.4375*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      vec3 weave = mix(vec3(.63,.342,.142),vec3(.009,.006,.005),ink*(1.-worn));
      c = weave * (.64 + .74*f + .36*n);
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // IMG_2197/2799. Provisional contact shade where the trained pair
  // intersects the soil at y=.138. Keep it off vertical kerbs and mats.
  if (wn.y > .9 && abs(wp.y-.138)<.002) {
    float stemA = 1.-smoothstep(.066,.174,distance(q,vec2(-143.58727,53.67084)));
    float stemB = 1.-smoothstep(.044,.145,distance(q,vec2(-143.42179,53.60127)));
    s.ao *= 1.-.25*max(stemA,stemB);
  }
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function yf(){return $e({key:"soilmound",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz + wp.y * 0.7;
  float n = fbm2(q * 4.0);
  float crumbs = vnoise2(q * 60.0);
  vec3 c = vec3(0.1, 0.065, 0.04) * (0.7 + 0.6 * n) * (0.8 + 0.4 * crumbs);
  float chip = smoothstep(0.72, 0.8, vnoise2(q * 18.0 + 4.0));
  c = mix(c, vec3(0.3, 0.19, 0.1), chip * 0.6);
  float peb = smoothstep(0.86, 0.9, vnoise2(q * 34.0 + 9.0));
  c = mix(c, vec3(0.45, 0.42, 0.38), peb * 0.7);
  float leaf = smoothstep(0.82, 0.86, vnoise2(q * 11.0 + 2.0));
  c = mix(c, vec3(0.4, 0.27, 0.1), leaf * 0.55);
  s.albedo = c;
  s.rough = 0.97;
  s.height = n * 0.02 + crumbs * 0.004 + chip * 0.003 + peb * 0.004;
  return s;
}`})}function Mf(t,o,e){const s=t.painted,r=t.ironBlack,n=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),c1(o(s),Array.from({length:25},(m,g)=>{const l=-5.22+g*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const g=-5.074+m*.079;e(n,11.51,11.55,g,g+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(s,11.65,11.78,m-.63,m+.63,4,5.92),e(n,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let g=0;g<24;g++)e(n,11.592,11.633,m-.48,m+.48,4.11+g*.066,4.161+g*.066);e(s,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,g,l,c,f,v,i){const w=m-l/2,x=m+l/2,y=(S,u,M,P,A,E,j)=>e(S,u,M,g+(v>0?P:-A),g+(v>0?A:-P),c+E,c+j),k=i==="gate";k||y(t.glass,w,x,0,.035,0,f);for(const S of[w-.06,x])y(s,S,S+.06,-.012,k?.11:.122,-.04,f+.065);if(y(s,w-.09,x+.09,0,.11,f,f+.085),y(t.terracotta,w-.08,x+.08,0,.14,-.04,0),i==="grille"){for(let S=w;S<=x;S+=.106)y(r,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])y(r,w,x,.104,.126,S,S+.024);for(const S of[w,x-.032])y(r,S,S+.032,.035,.14,0,f);y(n,m-.024,m+.024,.034,.06,0,f);return}const z=Math.ceil(l/.088);for(let S=0;S<z;S++){const u=w+S*l/z;y(S%5===1?t.timberBench:n,u,u+l/z-.003,.034,.063,.01,f)}for(const S of[w,m-.024,x-.048])y(n,S,S+.048,.06,.081,0,f);if(k){for(const S of[.01,f-.13])y(n,w,x,.064,.085,S,S+.112);y(t.brass,x-.14,x-.084,.064,.108,.89,1.04),y(t.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)y(n,w+.04,x-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,g,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,g,l,1.58,1.55,1,"grille");for(const[m,g,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,g,l,4.19,1.56,1,"shutter");for(const[m,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,g,1.38,4.05,1.63,-1,"shutter");for(const[m,g,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(s,m,g,l-.22,l+.108,6.18,6.36),e(s,m,g,l-.16,l+.045,6.36,6.47);e(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(n,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const g=m<31;e(s,g?m-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),e(s,g?m:32,g?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(s,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}c1(o(s),Array.from({length:43},(m,g)=>{const l=Math.cos(Math.PI*(1-g/42)),c=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(s,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(s,m,m+.06,.875,1.035,.42,.998);for(const[m,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(s,m,g,.947,1.08,.41,.91),e(s,m,g,.932,1.08,.91,.938);e(s,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const g of[-1.44,-1.226])e(r,m,m+.02,g,g+.02,2.58,2.89);const d=Ti(new me(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const h=K5();h.name="cast-lid";const p=o(h);for(let m=0;m<48;m++){let g=function(f,v){const i=29.99+Math.cos(f)*.192;return[i,R0(i)+v,-.63+Math.sin(f)*.192]};const l=m*Math.PI/24,c=(m+1)*Math.PI/24;for(const f of[1,-1]){const v=f>0?.004:-.01,i=[0,f,0],w=p.vertex([29.99,R0(29.99)+v,-.63],i,0,0),x=y=>p.vertex(g(y,v),i,.192*Math.cos(y),.192*Math.sin(y));p.tri(w,x(f>0?c:l),x(f>0?l:c))}p.quad(g(l,-.01),g(l,.004),g(c,.004),g(c,-.01))}for(const[m,g,l]of[[0,9.79,-1.06],[0,a1,1.06],[ks[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=m;c<g;c+=.54){const f=Math.min(g,c+.54);e(s,c,f,l-.06,l+.06,.21,R0(c)+.114),e(s,c,f,l-.049,l+.049,R0(c)+.112,R0(c)+.124)}for(const m of[.45,26.08]){const g=R0(m);for(let l=0;l<57;l++)e(d,m-.055,m+.055,-1+l*.035,-.982+l*.035,g-.004,g+.007);for(const l of[m-.066,m+.055])e(d,l,l+.011,-1,1,g-.008,g+.008)}for(const[m,g,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=R0(m)+(m<4?.075:.007);e(d,m-l/2,m+l/2,g-l*.42,g+l*.42,c-.03,c),e(d,m-l*.46,m+l*.46,g-l*.38,g+l*.38,c,c+.004);for(let f=-5;f<=5;f++){const v=m+f*l*.075;e(d,v-.004,v+.004,g-l*.34,g+l*.34,c+.004,c+.006)}}for(const[m,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=R0(m),c=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,g-.065,g+.065,l,l+c),e(t.lanternPane,m-.11,m+.11,g-.11,g+.11,l+c-.16,l+c+.042),e(r,m-.133,m+.133,g-.133,g+.133,l+c+.04,l+c+.086),c>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(r,m-v,m+v,g-v,g+v,l+c+.086+f*.02,l+c+.106+f*.02)}e(t.steel,m-.16,m+.16,g-.02,g+.086,l+2.28,l+2.39)}}}const gh=()=>$e({key:"eva-pressed-clay",surface:c3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${fe(T0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${fe(T0.face.porch)};
  bool tread=face==${fe(T0.face.tread)};
  float approach=smoothstep(${fe(T0.blendStart)},${fe(T0.end)},uv.x);
  float pitch=(porch||tread)?${fe(T0.porch.pitch)}:${fe(T0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${fe(T0.porch.halfJoint)}:mix(${fe(T0.clay.halfJoint)},${fe(T0.ramp.halfJoint)},approach);
  float chips=smoothstep(.68,.84,vnoise2(p*39.))*(1.-smoothstep(.004,.019,fw));
  float edge=t.edge+(fine-.5)*.004-.009*chips;
  float clay=smoothstep(joint-.65*fw,joint+.65*fw+.002,edge);
  float lip=smoothstep(.011,.026,edge);
  vec3 col=mix(vec3(.42,.164,.095),vec3(.61,.295,.182),id);
  col*=.79+.37*mottle+.09*fine;
  if(uv.x<5.){
    float crack=abs(p.y-.34*sin(uv.x*2.6)-.056*vnoise2(p*15.)-.11);
    col*=1.-.68*(1.-smoothstep(.001,.003+fw*.42,crack))*(1.-smoothstep(1.3,2.2,uv.x));
  }
  float pits=smoothstep(.78,.91,fine)*(1.-smoothstep(.003,.012,fw));
  float wear=fbm2(p*2.6+4.);
  col=mix(col,vec3(.7,.47,.32),(.14+.28*chips)*(1.-lip));
  col*=1.-.29*smoothstep(.60,.78,fbm2(p*7.+id*8.));
  col*=1.-.48*pits-.28*smoothstep(.61,.79,wear);
  vec3 mortar=vec3(.37,.348,.305)*(.75+fine*.44);
  mortar=mix(mortar,vec3(.17,.14,.11),approach);
  col*=mix(vec3(1.),vec3(.93,.89,.81),approach);
  s.albedo=mix(mortar,col,clay);
  s.height=clay*(.002+.002*lip-.001*pits)+.0007*fine;
  if(porch){
    s.albedo=porchInsert(s.albedo,t.local,fw);
  }else if(!tread && abs(uv.y)>${fe(T0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),vh=()=>$e({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),ll=()=>$e({key:"eva-earth",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float dry=fbm2(wp.xz*3.7);
  float grit=vnoise2(wp.xz*132.);
  float grit2=vnoise2(wp.xz*53.);
  s.albedo=mix(vec3(.056,.028,.016),vec3(.28,.183,.09),dry)*(.49+.82*grit+.2*grit2);
  s.albedo+=.11*smoothstep(.75,.88,grit2);
  s.rough=.965;
  s.height=.004*grit+.008*grit2+.013*dry;
  return s;
}`});function kf(t,o=1,e=!0){const s=new Io;s.name="W2",s.position.set(yo.ox,0,yo.oz),s.rotation.y=Math.atan2(-yo.az,yo.ax);const r=gh(),n=vh(),a=ll(),d=new Map;function h(u){return d.has(u)||d.set(u,new Ze),d.get(u)}function p(u,M,P,A,E,j,_){h(u).box(M,j,A,P,_,E)}function m(u,M,P,A,E,j=0,_=!1){const I=[M,...y1.filter(T=>T>M&&T<P),P];function G(T,L){return[T,R0(T)+j,L+(_?dn(T):0)]}for(let T=1;T<I.length;T++){const L=I[T-1],q=I[T];h(u).quadUV(G(L,A),G(L,E),G(q,E),G(q,A),[L,A],[L,E],[q,E],[q,A])}}let g=0;for(const u of T0.drains)m(r,g,u-T0.drainHalfWidth,-1,1),m(t.ironBlack,u-T0.drainHalfWidth,u+T0.drainHalfWidth,-1,1),g=u+T0.drainHalfWidth;m(r,g,fo,-1,1,0,!0);const l=u=>{const[M,P]=we(yo,...pt(wn,T0.ramp.end,-u));return[M,.5,P]};h(r).quadUV([fo,R0(fo),dn(fo)-1],[fo,R0(fo),dn(fo)+1],l(1.05),l(-1.05),[fo,-1],[fo,1],[fo+T0.gate-T0.ramp.end,1.05],[fo+T0.gate-T0.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[u,M,P]of[[0,a1,3.6],[ks[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,u,M,1,P,.06);for(const[u,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(r,u,M,1,P);for(const A of[u-.11,M])p(n,A,A+.11,1.1,P,.25,R0(A)+.115)}m(r,20.78,23.61,-1.5,-1),m(r,11.45,16.3,-1.82,-1),m(r,9.9,11.45,-5.15,-1),p(n,9.79,9.9,-6,-1,.26,R0(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),p(n,9.9,11.45,-5.25,-5.15,.26,.918),m(r,24.24,29.5,1,1.24),p(n,24.32,28.55,1.21,3.24,.3,.67);function c(u,M,P,A,E=2){p(n,u,M,P,A,0,R0((u+M)/2)+E)}c(2.9,3.12,3.6,10.1);for(const u of[6.5,10.84,15.19])c(u,u+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(n,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[u,M]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,u,M,-1.5,-1,0,R0(u)+.29);const A=R0(u)+.29;p(a,u+.066,M-.066,-1.5+.01,-1.078,A,A+.022),p(n,u,M,-1.078,-.992,A,A+.067);for(const E of[u,M-.066])p(n,E,E+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(n,29.68,32,-3.51,-1.8,3.13,6.31);function f(u,M,P,A,E,j,_=T0.face.tread){const I=h(t.terracotta),G=[[u,j,P],[u,j,A],[M,j,A],[M,j,P]],T=G.map(([q,,W])=>[q,E,W]);I.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;I.quad(T[q],T[W],G[W],G[q])}const L=h(r);L.seed=_,L.quadUV([u,j,P],[u,j,A],[M,j,A],[M,j,P],[u,P],[u,A],[M,A],[M,P]),L.seed=T0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,T0.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const v=(u,M)=>[u,R0(u)+M,dn(u)-1],i=(u,M)=>[[30.82,M,-1.8],v(30.82,u),v(32,u),[32,M,-1.8]];No(h(t.painted),i(0,.805),0,.32);const w=Z5();w.name="porch-mat",No(h(w),i(.015,.82),.015);for(const[u,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,_)=>[j,R0(j),_],E=j=>dn(j)-1;h(r).quadUV(A(u,P),A(u,E(u)),A(M,E(M)),A(M,P),[u,P-dn(u)],[u,-1],[M,-1],[M,P-dn(M)])}function x(u,M,P,A,E,j){const _=(I,G)=>[I,R0(I)+E,G];No(h(j),[_(u,A),_(u,dn(u)-1-P),_(M,dn(M)-1-P),_(M,A)],0,.25)}const y=34.18,k=(u,M)=>[u,R0(u)+.19,M];x(32.08,y-.08,0,-2.27,.17,n),No(h(a),[k(32.08,-2.27),k(32.08,dn(32.08)-1.081),k(y-.08,dn(y-.08)-1.081),k(y-.08,-2.27)],.02);for(const u of[32,y-.08])x(u,u+.08,0,-2.27,.24,n);const z=(u,M)=>[u,R0(u)+.24,dn(u)-1-M];No(h(n),[z(32.08,.081),z(32.08,0),z(y-.08,0),z(y-.08,.081)],.07),x(y,fo,0,-1.96,.17,n),c(34.18,fo,-2.32,-1.91,2.27);const S=fo-32.94;h(n).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(r,29.5,fo,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),c1(h(t.painted),Array.from({length:31},(u,M)=>{const P=24.82+M*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const u of[24.9,26.02])p(n,u,u+.11,.986,1.31,.32,2.69);for(const[u,M]of[[24.24,24.9],[26.13,28.42]])p(n,u,M,1.006,1.262,2.61,2.716);p(n,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(n,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(n,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(n,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(n,31.91,32.04,.46,1.02,.31,6.26),p(n,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),Mf(t,h,p),e&&dh(h,t,o);for(const[u,M]of d){const P=new i0(M.build(),u);P.name=u===r?"W2-clay":u===n?"W2-lime":u===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===u)??(u.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function zf(t,o){const e=new Io;e.name="W2-planting",e.position.set(yo.ox,0,yo.oz),e.rotation.y=Math.atan2(-yo.az,yo.ax);const s=new Map;dh(a=>(s.has(a)||s.set(a,new Ze),s.get(a)),t,o);const r=new Set(Object.values(t)),n=Array.from(s,([a,d])=>{const h=new i0(d.build(),a);return h.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),h.castShadow=h.receiveShadow=!0,e.add(h),h});return s.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of n)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function Kc(t,o,e,s,r,n=r*.86){const[a,d]=pt(o,e,s);return{id:t,x:a,z:d,angle:Math.atan2(o.az,o.ax),along:r,across:n}}const{along:mr,across:gr}=so.pebbleMat,wh={id:"B0",lanes:gn,rectangles:Uo,mats:[Kc("walkway",ze,(mr[0]+mr[1])/2,(gr[0]+gr[1])/2,(mr[1]-mr[0])/2,(gr[1]-gr[0])/2),Kc("inner",J0,4.85,0,.76),Kc("miguel",po,4.9,0,.8)]};function Jc(t){return{value:new hn(t.ox,t.oz,t.ax,t.az)}}function Sf(t){const o=a5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Jc(wn),uSouth:Jc(wo),uGateway:Jc(Le),uDeck:{value:new hn(x0.x0,x0.x1,x0.z0,x0.z1)}}}function ha(t,o){const e=t.map(r=>r[0]),s=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function xh(t){return ha(t.flatMap(({x0:o,x1:e,z0:s,z1:r})=>[[o,s],[e,r]]),0)}const Is={cervantes:Qi(0),west:P0(2,0),eva:Jn(0),east:Jn(fo),south:gs(0,0),alberto:P0(Ua,0)},ua=[{id:"B0",bounds:M1,joins:["cervantes","east","south","alberto"],surface:wh},{id:"E1",bounds:ha([Is.alberto,P0(t1,0)],6),joins:["alberto"]},{id:"W1",bounds:ha([Is.west,Is.cervantes,P0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ha([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),Is.west,Is.eva],3),joins:["west","eva"]},{id:"W2",bounds:ha([Is.eva,Is.east],4),joins:["eva","east"]},{id:"MP2",bounds:ha(e1.flatMap(({a:t,b:o,l:e,r:s,t:r,s:n})=>[gs(t,e),gs(t,r),gs(o,s),gs(o,n)]),4),joins:["south"]}],S1=xh(ua.map(t=>t.bounds)),Pf={x0:-245,x1:-75,z0:-35,z1:135},bh=xh([Pf,W3,ha([[S1.x0,S1.z0],[S1.x1,S1.z1]],12)]),Af=ua.flatMap(t=>t.surface?[t.surface]:[]);function If(t,o,e){const s=[{id:"W1",build:()=>k5(o,e)},{id:"W2",build:()=>zf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[d,h]]of Object.entries(Is)){const p=ua.filter(m=>m.joins.includes(a));if(p.length!==2||p.some(({bounds:m})=>d<m.x0||d>m.x1||h<m.z0||h>m.z1))throw Error("Unpaired or uncovered join "+a)}const n=s.map(({id:a,build:d})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const h=ua.find(l=>l.id===a).bounds;let p;function m(){p==null||p.userData.dispose(),p=void 0}function g(l,c,f){const v=Math.hypot(Math.max(0,h.x0-l,l-h.x1),Math.max(0,h.z0-c,c-h.z1));if(!p&&v<=26)p=d(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&v>(f?26:32))m();else return!1;return!0}return{update:g,release:m}});return{update(a,d,h=!1){let p=!1;for(const m of n)m.update(a,d,h)&&(p=!0);return p},dispose(){for(const a of n)a.release()}}}function _f(){const t=zl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
// Only pilotMaterial binds the penumbra parameters and sun visibility.
// Keep the standard Three.js shadow lookup for ordinary props in view.
#ifdef PILOT_RECEIVER
uniform vec4 uPcss; // x: depth range (m), y: metres per texel, z: tan(sun half angle)*2, w: search radius (texels)
float pilotIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  bool inF = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0 && shadowCoord.z <= 1.0;
  if (!inF) { g_sunVis = 1.0; return 1.0; }
  float zr = shadowCoord.z;
  vec2 texel = 1.0 / shadowMapSize;
  float ang = pilotIGN(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(ang), sa = sin(ang);
  float searchR = uPcss.w;
  float bsum = 0.0, nb = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 12.0) * searchR;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    if (d < zr) { bsum += d; nb += 1.0; }
  }
  if (nb < 0.5) { g_sunVis = 1.0; return 1.0; }
  float avg = bsum / nb;
  float distM = (zr - avg) * uPcss.x;
  float penumbraM = distM * uPcss.z;
  float rTex = clamp(penumbraM * 0.5 / uPcss.y, 0.75, searchR);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 20.0) * rTex;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    lit += step(zr, d);
  }
  lit /= 20.0;
  g_sunVis = lit;
  return mix(1.0, lit, shadowIntensity);
}
#define BASE_SHADOW_LOOKUP getShadowOrig
#else
#define BASE_SHADOW_LOOKUP getShadow
#endif
float BASE_SHADOW_LOOKUP(`;zl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Ef(t,o,e,s){const r=s??S1,n=s??bh,a=new rt((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const d=a.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const h=t.shadow.camera;h.position.copy(d),h.lookAt(a),h.updateMatrixWorld(!0);const p=h.matrixWorldInverse.copy(h.matrixWorld).invert(),m=s?[s]:ua.map(P=>P.bounds);let g=1/0,l=-1/0,c=1/0,f=-1/0;const v=new rt;for(const P of m)for(const A of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const j of[s?-4:-.5,8])v.set(A,j,E).applyMatrix4(p),g=Math.min(g,v.x),l=Math.max(l,v.x),c=Math.min(c,v.y),f=Math.max(f,v.y);let i=1/0,w=-1/0;for(const P of[n.x0,n.x1])for(const A of[n.z0,n.z1])for(const E of[s?-4:-1,14])v.set(P,E,A).applyMatrix4(p),i=Math.min(i,-v.z),w=Math.max(w,-v.z);h.left=g,h.right=l,h.bottom=c,h.top=f,h.near=Math.max(.5,i-5),h.far=w+5,h.updateProjectionMatrix();const x=l-g,y=f-c,k=e/Math.max(x,y),z=Math.min(e,Math.max(256,Math.ceil(x*k/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(y*k/64)*64));t.shadow.mapSize.set(z,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const u=h.far-h.near,M=Math.max(x,y)/e;return t.shadow.bias=-.05/u,t.shadow.normalBias=M*2.6,t.shadow.radius=1,f0.uPcss.value.set(u,M,2*Math.tan(.265*Math.PI/180),14),{range:u,texelM:M}}const t2="villacana-pilot-settings-v2";class e2{constructor(o={}){Ie(this,"value");Ie(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(t2)??"{}")}catch{}this.value={...Nl,...e,...o},this.value.quality in Ws||(this.value.quality=Nl.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(t2,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Gf(){const{scene:t}=await new vd().loadAsync(F2("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Rs.x,Rs.soil-.012,Rs.z),t.rotation.y=Rs.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof i0))return;const e=o.material,s=e.name==="banana-leaf";o.material=$e({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:s,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var n;return(n=e.emissiveMap)==null?void 0:n.dispose()}),e.dispose()}),t}const bc=H1.terraces.find(t=>t.id==="north-pool-north-patios"),Q1=H1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=Q1.rise,o2=Q1.outline,vr=Q1.planting,Ys=bc.rise,Tf=bc.planting;function yh({outline:t,openings:o,rise:e,edges:s}){return s.map(({kind:r},n)=>{const a=t[n],d=t[(n+1)%t.length],h=Math.hypot(d[0]-a[0],d[1]-a[1]),p=(d[0]-a[0])/h,m=(d[1]-a[1])/h,g=(f,v=0)=>[a[0]+p*f+m*v,a[1]+m*f-p*v],l=o.find(f=>f.edge===n),c=l?[[0,l.at],[l.at+l.width,h]]:[[0,h]];return{kind:r,point:g,dx:p,dz:m,len:h,solid:c,cut:l,rise:e}})}const Mh=yh(bc),Un=yh(Q1);function jf(t,o){const e=[],{thickness:s,coping:r}=Q1.face;for(const{point:n,kind:a,dx:d,dz:h,len:p,cut:m,rise:g}of Un){const l=(E,j,_,I,G,T,L)=>{const[q,W]=n((j+_)/2,(I+G)/2);E.obox(q,W,d,h,_-j,G-I,T,L)};if(!m){if(e.push(n(0)),a==="house")continue;l(t.stucco,-.04,p+.04,0,s,-.06,g-.005),a==="face"&&l(t.painted,-.04,p+.04,-r.overhang,s,g-.005,g+r.height);continue}const{stair:c,width:f}=m,v=g/c.risers,i=(c.risers-1)*c.tread;e.push(n(0),n(0,i),n(f,i),n(f));for(const E of[-s,f])l(t.stucco,E,E+s,0,i,-.06,g-.005),l(t.painted,E,E+s,0,i,g-.005,g+r.height);const w=(E,j,_)=>{const[I,G]=n(E,j);return[I,_,G]};for(let E=0;E<c.risers;E++){const j=E*c.tread,_=E*v,I=E===c.risers-1;l(t.terra,0,f,j,I?j+.04:i,_,_+v-(I?.004:0));const G=Math.round(f/(v*.8));o.quadUV(w(0,j-.002,_),w(f,j-.002,_),w(f,j-.002,_+v),w(0,j-.002,_+v),[0,0],[G,0],[G,1],[0,1])}const x=f-.08,y=.12,k=i+.35,z=E=>v+.9+(g-v)*(E-y)/(k-y);for(const E of[y,i/2,k]){const j=v*Math.min(c.risers,1+Math.floor(E/c.tread));l(t.ironB,x-.02,x+.02,E-.02,E+.02,j-.004,z(E)),l(t.ironB,x-.049,x+.049,E-.05,E+.05,j-.003,j+.012),l(t.ironB,x-.031,x+.031,E-.031,E+.031,j+.011,j+.037),l(t.ironB,x-.025,x+.025,E-.025,E+.025,z(E)-.067,z(E)-.036)}const S=t.ironB,u=.0225,M=E=>[w(x-u,E,z(E)-u),w(x+u,E,z(E)-u),w(x+u,E,z(E)+u),w(x-u,E,z(E)+u)],P=M(y-u),A=M(k+u);S.quad(...P),S.quad(A[3],A[2],A[1],A[0]);for(let E=0;E<4;E++){const j=(E+1)%4;S.quad(P[E],A[E],A[j],P[j])}}o.horizontal(e,Po),Wf(t,Po,o)}function qf(t){const o=new Ze,e=[],{thickness:s,coping:r}=bc.face,n=Ys;for(const{kind:a,point:d,dx:h,dz:p,solid:m,cut:g}of Mh){const l=(y,k,z,S,u,M,P)=>{const[A,E]=d((k+z)/2,(S+u)/2);y.obox(A,E,h,p,z-k,u-S,M,P)};if(e.push(d(0)),a==="house")continue;for(const[y,k]of m){const z=y===0?y-.02:y,S=g&&y===0?k:k+.02;l(t.stucco,z,S,0,s,-.06,n-.005),a==="face"&&l(t.painted,z,S,-r.overhang,s,n-.005,n+r.height)}if(!g)continue;const{at:c,width:f,stair:v}=g,i=c+f,w=v.tread,x=n/v.risers;e.push(d(c),d(c,w),d(i,w),d(i)),l(t.stucco,c,i,0,w,-.06,x-.004),l(t.stucco,c,i,w,w+.04,x-.006,n-.004),o.horizontal([d(c),d(c,w),d(i,w),d(i)],x);for(const y of[0,w]){const k=y===0?x:n;l(t.painted,c,i,y-.004,y+.052,k-.018,k+.006)}for(const y of[c-s,i])l(t.stucco,y,y+s,s-.002,w,-.06,n-.005),l(t.painted,y,y+s,s,w,n-.005,n+r.height)}return o.horizontal(e,n),jf(t,o),o}const kh=[0,.2,.7,.7],zh=[.86,.2,1,.9],Sh=[0,0,.7,.7];function Qc(t,o,e){const{at:s,turn:r=0}=mo.furniture.find(c=>c.id===t),n=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,d=Math.cos(a),h=Math.sin(a),[p,m,g,l]=o;return`{
    vec2 q=mat2(${d},${h},${-h},${d})*(wp.xz-vec2(${s.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${m}),vec2(${g/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${n}),.015,.455);`).join(`
`)}
    }
  }`}function ti(t,o){const{at:e,turn:s=0}=mo.furniture.find(d=>d.id===t),r=s*Math.PI/180,n=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${n},${a},${-a},${n})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Df(){return $e({key:"north-patio-stone",surface:uc+`
// Soft sky loss under the top and a short, stronger contact at each
// leg. Only modulate diffuse bounce and reflections. Direct shadows
// remain the responsibility of the light's shadow map.
float footprint(vec2 q,vec2 span,float radius,float height){
  vec2 leg=abs(q)-span;
  float foot=length(max(abs(leg)-radius,vec2(0.)));
  float edge=length(max(leg,vec2(0.)));
  float shade=1.-smoothstep(.0,.52*height,edge);
  return (1.-.31*shade)*(.38+.62*smoothstep(.0,.084,foot));
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  if(wn.y>.99 && abs(wp.y-${Ys.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${ti("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${ti("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${ti("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Po.toFixed(3)})<.001) {
    float contact=1.;
    ${Qc("nw-terrace-table",kh,[[0,-.42]])}
    ${Qc("nw-terrace-dining",zh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Qc("nw-terrace-bistro",Sh,[[-.62,0],[.62,0]])}
    float base=length(max(abs(wp.xz-vec2(-191.7,15.9))-.215,vec2(0.)));
    s.ao*=contact*(.40+.60*smoothstep(.0,.084,base));
  }
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  // Only the folded canopy is above the highest landing in this batch.
  // Warm unbleached cloth, with a darker valley down each pleat.
  if(wp.y>1.5) {
    vec2 radial=wp.xz-vec2(-191.7,15.9);
    float fold=dot(normalize(radial),normalize(wn.xz));
    float weave=vnoise2(vec2(wp.y,length(radial))*142.);
    s.albedo=vec3(.79,.72,.61)*(.63+.37*smoothstep(.36,.93,fold))*(.95+.09*weave);
    s.rough=.91;
    s.height=.00035*weave;
  } else if(abs(wn.y)<.5) {
    float w=clamp(.48*length(pixel),.008,.42);
    float lattice=abs(p.x+p.y-.5);
    float line=1.-smoothstep(.10-w,.10+w,lattice);
    float dotMask=1.-smoothstep(.12-w,.12+w,length(p));
    float grout=1.-smoothstep(.018-w,.018+w,.5-max(p.x,p.y));
    vec3 glaze=mix(vec3(.035,.083,.188),vec3(.71,.651,.537),max(line,dotMask));
    glaze=mix(glaze,vec3(.37,.32,.26),grout);
    glaze=mix(glaze,vec3(.308,.313,.327),smoothstep(.22,.60,length(pixel)));
    // Shaded joint below a worn clay edge, both integrated over
    // the pixel footprint even at a grazing viewing angle.
    float f=max(.008,pixel.y);
    float edge=clamp(.5+(tile.y-1.)/f,0.,1.);
    float shadow=clamp(.5+(tile.y-.925)/f,0.,1.)-edge;
    float wear=clamp(.5+(tile.y-1.19)/f,0.,1.);
    vec3 clay=mix(vec3(.40,.133,.092),vec3(.54,.196,.12),
      hash21(vec2(floor(tile.x*.5),floor(wp.y*6.-uv.y+.5))));
    s.albedo=glaze*(1.-edge-.53*shadow)+clay*edge+vec3(.22,.16,.115)*wear;
    s.rough=mix(.53,.81,edge);
    s.height=0.;
  }
  return s;
}`})}function Wf(t,o,e){const s=t.painted;function r(f){const{at:v,turn:i=0}=mo.furniture.find(u=>u.id===f),w=i*Math.PI/180,x=Math.cos(w),y=Math.sin(w);function k(u,M,P,A,E,j){const _=v[0]+x*u+y*M,I=v[1]-y*u+x*M;if(s.obox(_,I,x,-y,P,A,o+E,o+j),E>0){const G=(T,L)=>[_+(T*x*P+L*y*A)/2,o+E,I+(L*x*A-T*y*P)/2];s.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function z(u,M,P,A){for(const _ of[-1,1]){for(const I of[-1,1])k(u+_*(P/2-.048),M+I*(A/2-.048),.041,.041,0,.728);k(u,M+_*(A/2-.048),P-.112,.032,.667,.725),k(u+_*(P/2-.048),M,.032,A-.112,.667,.725)}const E=8,j=(P-.06)/E;for(const _ of[-1,1])k(u+_*(P/2-.015),M,.03,A,.725,.755),k(u,M+_*(A/2-.015),P-.06,.03,.725,.755);for(let _=0;_<E;_++)k(u+(_-3.5)*j,M,j-.004,A-.06,.726,.754)}function S(u,M,P,A=!1){const E=(j,_,I,G,T,L)=>A?k(u+_*P,M+j,G,I,T,L):k(u+j,M+_*P,I,G,T,L);for(const j of[-1,1])E(j*.205,-.2,.03,.03,0,.42),E(j*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const _=.485+j*.08;E(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:S}}const n=r("nw-terrace-table");n.table(...kh),n.chair(0,-.42,-1);const[a,d]=mo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;s.obox(a,d,1,0,.43,.43,o,o+.075),s.obox(a,d,1,0,.042,.042,o+.075,o+2.54),s.obox(a,d,1,0,.076,.076,o+2.51,o+2.56);const h=(f,v,i)=>{const w=f*Math.PI/8;return[a+i*Math.cos(w),o+v,d+i*Math.sin(w)]},p=f=>h(f,f%2?1.17:1.08,f%2?.117:.169),m=f=>h(f,2.2,f%2?.054:.08),g=f=>h(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),h(f+1,1.26,.02),h(f,1.26,.02)),e.quad(p(f),m(f),m(f+1),p(f+1)),e.quad(m(f),g(f),g(f+1),m(f+1));const l=r("nw-terrace-dining");l.table(...zh);for(const f of[-1,1])for(const v of[-.25,.25])l.chair(.86+v,.2+f*.75,f);const c=r("nw-terrace-bistro");c.table(...Sh);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:Ph,lantern:Lf,shoulderStations:Ya}=wd,Ah=-.36,Ih=[{centre:Ya[0],shift:Ah},{centre:Ya[1],shift:0},{centre:Ph,shift:0}],ec=[1.3,2.2,4.7,5.6,6.5,7.4];function _h(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,s=t*(io.gateway.opening[1]-.022),r=Math.cos(o),n=-t*Math.sin(o);return{a:e-.75*r,c:s-.75*n,da:r,dc:n}}function Rf(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(s,r,n,a)=>{const d=Math.max(s-t,0,t-r),h=Math.max(n-o,0,o-a);return d*d+h*h<.2*.2};if(t<-.1){const{a:s,c:r,da:n,dc:a}=_h(o<0?-1:1),d=Math.max(0,Math.min(.75,(t-s)*n+(o-r)*a));return Math.hypot(t-s-d*n,o-r-d*a)<.216}if(o<0)return!1;for(const s of ec)if(e(s-.4,s+.4,.79,1.36))return!0;return!1}const wa=a0(io.lane.to,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),Eh=.0101,Cn=.742,Cf=(t,o)=>pt(wa,-t+Eh*o,o);function Ff(t,o){if(Math.abs(t-wa.ox)>2.1||Math.abs(o-wa.oz)>2.1)return!1;const[e,s]=we(wa,t,o),r=-e+Eh*s;return Math.abs(s)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(s)>.705}function Nf(t){const o=(e,s,r,n)=>{const a=n.map(([d,h])=>Cf(d,s*h));s<0&&a.reverse(),e.horizontal(a,r);for(let d=0;d<a.length;d++){const[h,p]=a[d],[m,g]=a[(d+1)%a.length];e.quad([h,-.012,p],[m,-.012,g],[m,r,g],[h,r,p])}};for(const e of[1,-1]){const s=e>0,r=s?5.91:1.67,n=s?7.34:1.81,a=Cn,d=.886,h=d-.006;o(t.painted,e,s?.5:.208,[[a,a],[r,a],[r,d],[d,d],[d,n],[a,n]]),s?o(t.coir,e,.385,[[h,h],[r,h],[r,2.09],[1.93,2.09],[1.93,n],[h,n]]):o(t.coir,e,.138,[[h,h],[r,h],[r,n],[h,n]])}}function Vf(t){const[,o,e]=gn.find(d=>d.id==="cervantes").pts,s=a0(o,[e[0]-o[0],e[1]-o[1]]),r=(d,h,p,m,g,l,c)=>{const[f,v,i,w]=G0(s,h,p,-g,-m),x=([y,k],z)=>[y,z,k];d.quad(x(w,l),x(i,l),x(i,c),x(w,c)),d.quad(x(v,l),x(f,l),x(f,c),x(v,c)),d.horizontal([f,v,i,w],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),xn(t.painted,s,1.85,.91,5.99,-1.9,-1.87),xn(t.painted,s,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[n,a]=pt(s,3.45,-1.385);t.coir.obox(n,a,s.ax,s.az,4.55,1.045,-.01,.138)}function Bf(t){const o=new Ze,e=(n,a,d,h,p,m)=>{const[g,l]=pt(wa,-(n+a)/2,(d+h)/2);o.obox(g,l,wa.ax,wa.az,a-n,h-d,p,m)};o.seed=-1,e(.768,1.205,-Cn,Cn,-.006,.0015),o.seed=0,e(.9,1.06,-Cn,Cn,.0015,.003),o.seed=1,e(.9,.914,-Cn,Cn,.003,.006),e(1.046,1.06,-Cn,Cn,.003,.006);for(let n=0;n<=49;n++){const a=(n-24.5)*.03;e(.914,1.046,Math.max(-Cn,a-.008),Math.min(Cn,a+.008),.003,.006)}const s=$e({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grit = vnoise2(wp.xz*170.);
  if (vPSeed < -.5) {
    s.albedo = vec3(.39,.36,.32)*(.56+.81*grit);
    s.height = grit*.001;
  } else if (vPSeed < .5) {
    s.albedo = vec3(.016,.009,.007);
    s.ao = .34;
  } else {
    s.albedo = vec3(.31,.046,.052)*(.76+.42*grit);
    s.rough = .57+.17*grit;
    s.metal = .09;
  }
  return s;
}`}),r=new i0(o.build(),s);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function xn(t,o,e,s,r,n,a){t.horizontal(G0(o,s,r,n,a),e,!1)}function Gh(t){const o=(s,r,n,a,d,h,p)=>{const[m,g]=pt(t,(r+n)/2,(a+d)/2);s.obox(m,g,t.ax,t.az,n-r,d-a,h,p)};return{box:o,cap:(s,r,n,[a,d,h,p],[m,g,l,c])=>{o(s,a,d,h,p,r,n),a<m&&xn(s,t,r,a,m,h,p),g<d&&xn(s,t,r,g,d,h,p),h<l&&xn(s,t,r,m,g,h,l),c<p&&xn(s,t,r,m,g,c,p)}}}function $f(t){const{from:o,to:e}=io.lane,s=a0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:n}=Gh(s);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),n(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:d,width:h}=io.gardenWindow,p=-1.5-h/2,m=-1.5+h/2,g=a+d;r(t.timberDark,19.675,19.715,p,m,a,g);for(let u=0;u<24;u++){const M=a+u*d/24;r(t.timberDark,19.713,19.73,p+.025,m-.025,M,M+d/24-.007),u>0&&xn(t.timberDark,s,M,19.715,19.73,p+.025,m-.025)}r(t.painted,19.66,19.84,p-.045,m+.045,a-.075,a-.021),xn(t.painted,s,a-.075,19.68,19.84,p-.045,m+.045),n(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,m+.053],[19.66,19.84,p-.045,m+.045]);for(let u=0;u<=6;u++){const M=p+.02+u*(h-.04)/6;r(t.ironG,19.782,19.802,M-.009,M+.009,a,g)}for(const u of[a+.05,g-.055]){r(t.ironG,19.798,19.822,p,m,u,u+.023);for(const M of[p+.02,m-.02])r(t.ironG,19.672,19.8,M-.012,M+.012,u,u+.023)}const l=pt(s,18.55,1.16),c=pt(s,19.55,.819),f=c[0]-l[0],v=c[1]-l[1],i=Math.hypot(f,v);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,f/i,v/i,i,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const u of[-1,1]){const M=u*(r0+.125),P=(A,E,j,_,I)=>{const[G,T]=pt(ze,(A+E)/2,M);t.painted.obox(G,T,ze.ax,ze.az,E-A,2*j,_,I),xn(t.painted,ze,_,A,E,M-j,M+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:w,offset:x}=Lf,y=(u,M,P,A,E,j)=>{r(t.ironB,u,M,P,A,E,j),xn(t.ironB,s,E,u,M,P,A)};y(w-.044,w+.044,1.333,1.373,1.816,2.112);for(const u of[1.86,2.046])y(w-.018,20.076,1.35,1.389,u,u+.032);y(w-.016,w+.016,x-.016,1.35,1.971,2.001),y(w-.021,w+.021,x-.021,x+.021,1.95,2.04);const k=(u,M)=>{const P=u/28,A=P*Math.PI*1.7,E=.128-.105*P+(M<2?.009:-.009),[j,_]=pt(s,w+(M===0||M===3?.011:-.011),1.208+E*Math.cos(A));return[j,1.93-E*Math.sin(A),_]};for(let u=0;u<28;u++)for(let M=0;M<4;M++){const P=(M+1)%4;t.ironB.quad(k(u,M),k(u,P),k(u+1,P),k(u+1,M))}t.ironB.quad(k(28,0),k(28,1),k(28,2),k(28,3));const z=(u,M,P)=>y(w-u,w+u,x-u,x+u,M,P);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const S=(u,M,P,A,E,j)=>{const _=(I,G,T,L=0)=>{const q=I%4<2?1:-1,W=(I+1)%4<2?1:-1,[C,F]=pt(s,w+q*G-W*L,x+W*G+q*L);return[C,T,F]};for(let I=0;I<4;I++)if(u.quad(_(I,P,M),_(I+1,P,M),_(I+1,E,A),_(I,E,A)),j)for(const G of[I,I+1]){const T=G===I?j:-j,L=_(G,P+.002,M),q=_(G,P+.002,M,T),W=_(G,E+.002,A,T),C=_(G,E+.002,A);T>0?t.ironB.quad(L,q,W,C):t.ironB.quad(q,L,C,W)}};S(t.ceramic,2.065,.072,2.294,.112,.012),S(t.ironB,2.315,.121,2.369,.03,0),S(t.ironB,2.384,.014,2.404,.027,0),S(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+c[0])/2+.15*s.cx,(l[1]+c[1])/2+.15*s.cz,f/i,v/i,i,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),n(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:u,shift:M}of Ih){const[P,A]=pt(s,0,M);Uf(t,{...s,ox:P,oz:A},u,M?2.24:2.04)}Nf(t),Vf(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Uf(t,o,e,s){const{box:r,cap:n}=Gh(o),a=(h,p,m,g,l,c,f)=>r(h,e+p,e+m,g,l,c,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,s,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),xn(t.painted,o,.055,e-.63,e+.63,1.57,2.02),n(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),xn(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),xn(t.stucco,o,1.81,e-.565,e+.565,s,2.415),n(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),n(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const h of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,h,h+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,h,h+.018)}const d=(h,p,m)=>{const[g,l]=pt(o,e+h,p);return[g,m,l]};for(let h=0;h<11;h++){const p=(h-5)*.109,m=h%2===1,g=(c,f)=>{const v=m?20:1,i=(w,x)=>{const y=Math.PI*(4*w/v+x/2+.25);return d(p+.013*Math.cos(y),1.608+.013*Math.sin(y),c+(f-c)*w/v)};for(let w=0;w<v;w++)for(let x=0;x<4;x++)t.ironG.quad(i(w,x),i(w+1,x),i(w+1,x+1),i(w,x+1))};if(!m){g(.4,2.409);continue}g(.4,1.526),g(1.654,2.409);const l=(c,f,v)=>{const i=Math.PI*c/8;return d(p+(.045+f)*Math.cos(i),v,1.59+(.069+f)*Math.sin(i))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const v=f===1.618?c:c+1,i=2*c+1-v;t.ironG.quad(l(v,.008,f),l(i,.008,f),l(i,-.008,f),l(v,-.008,f))}for(const f of[-.008,.008]){const v=f<0?c:c+1,i=2*c+1-v;t.ironG.quad(l(v,f,1.618),l(i,f,1.618),l(i,f,1.598),l(v,f,1.598))}}}}function Of(t,o){const e=new Ze;for(const{centre:n,shift:a}of Ih){const[d,h]=pt(o,0,a),p={...o,ox:d,oz:h},m=(g,l,c,f,v,i)=>{const[w,x]=pt(p,n+g,(c+f)/2);e.obox(w,x,p.ax,p.az,l,f-c,v,i)};e.seed=-1,m(0,.88,1.896,1.95,1.4,2.425);for(const g of[-.22,.22]){e.seed=0;for(const l of[g-.194,g+.194])m(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){m(g,.35,1.852,1.905,l,l+.052);const c=n+g;l>1.404&&xn(e,p,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(g>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),f=(i,w,x)=>{const[y,k]=pt(p,n+g+i*.174,1.852+w);return[y,c+x,k]},v=(i,w,x,y)=>e.quad(f(1,i,w),f(-1,i,w),f(-1,x,y),f(1,x,y));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const s=$e({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Ya[0]}) < 1.;
  float u = gate ? station - ${Ya[0]} :
    (abs(station - ${Ya[1]}) < 1. ? station - ${Ya[1]} : station - ${Ph});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Ah} : 0.);
  bool slat = vPSeed > .5;
  vec2 grainUV = slat ? vec2(u,wp.y+depth) : vec2(wp.y,u);
  float grain = fbm2(grainUV*vec2(3.,83.)+vPSeed*3.19);
  float edge = 1.-smoothstep(.001,.019,depth);
  float exposed = slat ? edge : .54;
  // Leave direct sunlight to the renderer. Limit returned lane light
  // in the blade throats and along the two edges touching each stile.
  float nearStile = smoothstep(.145,.174,abs(abs(u)-.22));
  s.ao = slat ? mix(.50,.76+.24*uBounce,exposed)*(1.-.32*nearStile) : (vPSeed<0. ? .50 : .98);
  float worn = exposed*(.43+.45*grain);
  s.albedo = mix(vec3(.10,.061,.040),vec3(.24,.20,.177),worn)*(.83+.38*grain);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),r=new i0(e.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function Hf(t,o){const{from:e,to:s}=io.lane,r=a0(e,[s[0]-e[0],s[1]-e[1]]);Of(t,r),Bf(t);const n=(P,A,E)=>{const[j,_]=pt(r,P,A);return new rt(j,E,_)},a=Ot(2461),d=new Ze,h=[],p=[],m=new rt(0,1,0),g=(P,A,E,j)=>{const _=A.clone().sub(P).normalize(),I=new rt(-r.cx,0,-r.cz).cross(_).normalize(),G=_.clone().cross(I),T=(W,C,F)=>{const V=F*Math.PI/3;return W.clone().addScaledVector(I,C*Math.cos(V)).addScaledVector(G,C*Math.sin(V)).toArray()},L=P.clone().addScaledVector(_,-E*.55),q=A.clone().addScaledVector(_,j*.55);for(let W=0;W<6;W++)d.quad(T(L,E,W),T(L,E,W+1),T(q,j,W+1),T(q,j,W))},l=(P,A)=>{g(P,A,.007,.002);for(let E=0;E<9;E++){const j=P.clone().lerp(A,.2+.1*E),_=E*2.4+a()*.5,I=new rt(Math.cos(_),a()-.53,Math.sin(_)).normalize(),G=new En().setFromUnitVectors(m,I);G.multiply(new En().setFromAxisAngle(m,a()*Math.PI));const T=.061+.047*a();h.push(new Y0().compose(j,G,new rt(T,T,T))),p.push(new me(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,E)=>{const j=new Qn(P),_=6*(P.length-1),I=j.getPoints(_),G=new rt(-r.cx,0,-r.cz),T=I.map((L,q)=>{const W=j.getTangent(q/_),C=G.clone().cross(W).normalize(),F=W.clone().cross(C),V=Be.lerp(A,E,q/_)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},($,N)=>{const H=N*Math.PI/5+.016*q,Z=V*(1+.09*Math.cos(3*H+.13*q));return L.clone().addScaledVector(C,Z*Math.cos(H)).addScaledVector(F,Z*Math.sin(H)).toArray()})});for(let L=1;L<T.length;L++){const q=T[L-1],W=T[L];for(let C=0;C<10;C++)d.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return I},f=n(28.33,1.875,1.015),v=c([n(28.28,1.83,0),n(28.29,1.87,.48),n(28.31,1.89,.82),f,n(28.43,1.84,1.19),n(28.47,1.79,1.36),n(28.46,1.81,1.58),n(28.41,1.84,1.74),n(28.34,1.87,1.88)],.064,.026),i=[c([f,n(28.27,1.89,1.14),n(28.2,1.87,1.23),n(28.03,1.85,1.26),n(27.79,1.82,1.39)],.044,.019),c([v[24],n(28.49,1.77,1.24),n(28.53,1.73,1.37)],.022,.006),c([v[48],n(28.23,1.86,1.93),n(28.06,1.85,2.04),n(27.94,1.82,2.18),n(27.81,1.81,2.42)],.029,.012),c([v[43],n(28.43,1.78,1.96),n(28.39,1.76,2.11),n(28.32,1.79,2.32)],.019,.005),c([v[17],n(28.33,1.78,.99),n(28.24,1.77,1.15)],.015,.005)];for(const P of i)for(let A=0;A<7;A++){const E=P[Math.round((P.length-1)*(.13+.14*A))],j=new rt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(E,E.clone().add(j).addScaledVector(new rt(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),j=n(A,E,.15),_=n(A,E,.35+a()*.09);g(j,_,.016,.011);for(let I=0;I<11;I++){const G=I*2.4+a()*.3,T=n(A+.105*Math.cos(G),E+.15*Math.sin(G),.43+a()*.21);l(j.clone().lerp(_,.35+.065*I),T)}}const w=[c([i[0][12],n(28.16,1.83,1.36),n(28.22,1.81,1.51)],.024,.008),c([i[0][20],n(27.87,1.83,1.48),n(27.91,1.85,1.67),n(27.86,1.84,1.83),i[2][15]],.028,.008),c([i[2][7],n(28.15,1.82,2.08),n(28.21,1.81,2.32),n(28.16,1.8,2.53)],.015,.004)],x=new rt(-r.cx,0,-r.cz),y=new rt(r.ax,0,r.az),k=(P,A,E,j,_)=>{const I=new En().setFromUnitVectors(m,A.normalize());I.multiply(new En().setFromAxisAngle(m,a()*Math.PI)),h.push(new Y0().compose(P,I,new rt(E*j,E,E))),p.push(_)};for(const P of[...w,i[0],i[2],i[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const E=P[A],j=a()*.18+.055,_=E.clone().addScaledVector(y,(a()-.5)*.3).addScaledVector(x,.045+a()*.105).addScaledVector(m,j);g(E,_,.005,.0018);for(let I=0;I<8;I++){const G=I*2.4+A,T=y.clone().multiplyScalar(Math.cos(G)).addScaledVector(x,.4+.65*Math.sin(G)).addScaledVector(m,a()-.9),L=new me(.042,.087,.027).lerp(new me(.145,.182,.044),a()**3);k(E.clone().lerp(_,.16+.12*I),T,.078+.046*a(),1.24,L)}}const z=(P,A,E,j)=>{const _=n(P,1.45,A);for(let I=0;I<212;I++){const G=.5+.5*Math.cos(I*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,L=1.36*G-.36,q=Math.sqrt(1-L*L),W=y.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(x,q*Math.cos(T)).addScaledVector(m,.85*L),C=_.clone().addScaledVector(W,E*.87),F=_.clone().addScaledVector(W,E*(.96+.12*a())).addScaledVector(m,.015+a()*.032);g(C,F,.003,.0016);const $=j&&a()<.29?new me(.32,.35,.076):new me(.059,.126,.038);for(let N=0;N<5;N++){const H=2.4*N+I,Z=W.clone().multiplyScalar(.6).addScaledVector(m,.24+a()*.56).addScaledVector(x,.85*Math.cos(H)).addScaledVector(y,.85*Math.sin(H)),ht=$.clone().multiplyScalar((.54+a()*.82)*(.82+.38*G));k(C.clone().lerp(F,.32+.17*N),Z,.071+a()*.043,1.08,ht)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const S=new uo;S.setAttribute("position",new E0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),S.setAttribute("uv",new E0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),S.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),S.computeVertexNormals();const u=new Ki(S,o.leaves,h.length);h.forEach((P,A)=>{u.setMatrixAt(A,P),u.setColorAt(A,p[A])});const M=new i0(d.build(),o.bark);M.name="elena-grille-cane",u.name="elena-grille-leaves";for(const P of[M,u])P.castShadow=P.receiveShadow=!0,t.add(P)}const Yf=new Set(xs.map(t=>t.id)),Xf=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ye=(t,o,e)=>[t,o,e],o0=(t,o,e)=>new rt(t,o,e);function Zf(){const t=$e({key:"x3-plaster-clean",surface:`
vec3 x3CleanBounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3CleanBounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`});return t.name="x3-plaster-clean",t}function Gn(t){const o=[];for(const e of t){const s=o[o.length-1];(!s||Math.hypot(e[0]-s[0],e[1]-s[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],s=o[o.length-1];if(Math.hypot(e[0]-s[0],e[1]-s[1])<=.02)o.pop();else break}return o}function Dn(t,o){return Vo(t)>0===o?t:[...t].reverse()}function Kf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const s=t[e],r=t[(e+1)%t.length],n=t[(e+2)%t.length],a=(r[0]-s[0])*(n[1]-r[1])-(r[1]-s[1])*(n[0]-r[0]);if(Math.abs(a)<1e-4)continue;const d=a>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Vn(t){let o=1/0;for(const[e,s]of t)o=Math.min(o,It(e,s));return Number.isFinite(o)?o:-1}function Ft(t,o,e,s,r,n,a,d,h,p=d){if(n<=1e-4||a<=1e-4||h<=d)return;const m=-r,g=s,l=n*.5,c=a*.5,f=(z,S)=>[o+s*z+m*S,e+r*z+g*S],v=f(-l,-c),i=f(l,-c),w=f(l,c),x=f(-l,c),y=d-p,k=(z,S)=>t.quad(Ye(z[0],d,z[1]),Ye(S[0],d,S[1]),Ye(S[0],h,S[1]),Ye(z[0],h,z[1]),0,y);k(i,v),k(w,i),k(x,w),k(v,x),t.quad(Ye(v[0],h,v[1]),Ye(x[0],h,x[1]),Ye(w[0],h,w[1]),Ye(i[0],h,i[1])),t.quad(Ye(i[0],d,i[1]),Ye(w[0],d,w[1]),Ye(x[0],d,x[1]),Ye(v[0],d,v[1]))}function _0(t,o,e,s,r,n,a=r,d=n,h=Math.min(r,a),p=t,m=t){const g=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(g,l);if(c<.01||n<=r||d<=a)return;const f=g/c,i=-(l/c)*s*.5,w=f*s*.5,x=[o[0]-i,o[1]-w],y=[o[0]+i,o[1]+w],k=[e[0]-i,e[1]-w],z=[e[0]+i,e[1]+w],S=r-h,u=a-h;p.quadUV(Ye(k[0],a,k[1]),Ye(x[0],r,x[1]),Ye(x[0],n,x[1]),Ye(k[0],d,k[1]),[0,u],[c,S],[c,n-h],[0,d-h]),m.quadUV(Ye(y[0],r,y[1]),Ye(z[0],a,z[1]),Ye(z[0],d,z[1]),Ye(y[0],n,y[1]),[0,S],[c,u],[c,d-h],[0,n-h]),t.quadUV(Ye(x[0],r,x[1]),Ye(y[0],r,y[1]),Ye(y[0],n,y[1]),Ye(x[0],n,x[1]),[0,S],[s,S],[s,n-h],[0,n-h]),t.quadUV(Ye(z[0],a,z[1]),Ye(k[0],a,k[1]),Ye(k[0],d,k[1]),Ye(z[0],d,z[1]),[0,u],[s,u],[s,d-h],[0,d-h]),t.quad(Ye(x[0],n,x[1]),Ye(y[0],n,y[1]),Ye(z[0],d,z[1]),Ye(k[0],d,k[1])),t.quad(Ye(k[0],a,k[1]),Ye(z[0],a,z[1]),Ye(y[0],r,y[1]),Ye(x[0],r,x[1]))}function B0(t,o,e,s,r,n=r,a=.08){const d=e[0]-o[0],h=e[1]-o[1],p=Math.hypot(d,h);if(p<.01)return;const m=d/p,g=h/p,l=-g,c=m,f=.02,v=[o[0]-m*f,o[1]-g*f],i=[e[0]+m*f,e[1]+g*f],w=s*.5,x=s*.34,y=a*.42;c1(t,[[Ye(v[0]-l*w,r,v[1]-c*w),Ye(v[0]-l*w,r+y,v[1]-c*w),Ye(v[0]+l*w,r+y,v[1]+c*w),Ye(v[0]+l*w,r,v[1]+c*w)],[Ye(i[0]-l*w,n,i[1]-c*w),Ye(i[0]-l*w,n+y,i[1]-c*w),Ye(i[0]+l*w,n+y,i[1]+c*w),Ye(i[0]+l*w,n,i[1]+c*w)]]),c1(t,[[Ye(v[0]-l*w,r+y,v[1]-c*w),Ye(v[0]-l*x,r+a,v[1]-c*x),Ye(v[0]+l*x,r+a,v[1]+c*x),Ye(v[0]+l*w,r+y,v[1]+c*w)],[Ye(i[0]-l*w,n+y,i[1]-c*w),Ye(i[0]-l*x,n+a,i[1]-c*x),Ye(i[0]+l*x,n+a,i[1]+c*x),Ye(i[0]+l*w,n+y,i[1]+c*w)]])}function Ho(t,o,e,s,r,n=[],a=s){const d=Gn(e),h=Vo(d);if(d.length<3||Math.abs(h)<.1||r<=s)return;const p=h>0?d:[...d].reverse(),m=n.map(Gn).filter(c=>c.length>=3&&Math.abs(Vo(c))>.05).map(c=>Vo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,m),t.horizontal(p,s,!1,void 0,m);const g=s-a,l=(c,f)=>{const i=Vo(c)>0===f?c:[...c].reverse();for(let w=0;w<i.length;w++){const x=i[w],y=i[(w+1)%i.length];Math.hypot(y[0]-x[0],y[1]-x[1])<1e-4||t.quad(Ye(y[0],s,y[1]),Ye(x[0],s,x[1]),Ye(x[0],r,x[1]),Ye(y[0],r,y[1]),0,g)}};l(p,!0);for(const c of m)l(c,!1)}function Jf(t,o,e,s,r=[]){const n=Gn(e);if(n.length<3||Math.abs(Vo(n))<.25)return;const a=Dn(n,!0),d=r.map(Gn).filter(h=>h.length>=3&&Math.abs(Vo(h))>.1).map(h=>Dn(h,!1));for(let h=0;h<a.length;h++){const p=a[h],m=a[(h+1)%a.length],g=m[0]-p[0],l=m[1]-p[1],c=Math.hypot(g,l);if(c<.1)continue;const f=l/c,v=-g/c,i=(p[0]+m[0])*.5+f*.06,w=(p[1]+m[1])*.5+v*.06;Ft(o,i,w,g/c,l/c,c+.16,.24,s-.06,s+.14)}if(d.length===0&&Kf(a)){const[h,p]=Ma(a),m=s+.12,g=s+.72,l=a.map(([f,v])=>[kt(f,h,.34),kt(v,p,.34)]),c=a.map(([f,v])=>{const i=f-h,w=v-p,x=Math.hypot(i,w)||1;return[f+i/x*.14,v+w/x*.14]});for(let f=0;f<a.length;f++){const v=(f+1)%a.length;t.quad(Ye(c[v][0],m,c[v][1]),Ye(c[f][0],m,c[f][1]),Ye(l[f][0],g,l[f][1]),Ye(l[v][0],g,l[v][1]))}t.horizontal(l,g,!0)}else Ho(t,t,a,s+.02,s+.24,d)}function n2(t,o,e,s,r,n,a,d,h,p,m,g=!0){const l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Ft(l,e+a*.02,s+d*.02,r,n,p,.04,h+.04,h+m-.04),Ft(c,e+a*.032,s+d*.032,r,n,p+.06,.05,h,h+.05),Ft(c,e+a*.032,s+d*.032,r,n,p+.06,.05,h+m-.05,h+m);for(const v of[-.5,0,.5])Ft(c,e+r*(v*p)+a*.035,s+n*(v*p)+d*.035,r,n,.045,.05,h+.04,h+m-.04);if(Ft(f,e+a*.055,s+d*.055,r,n,p+.14,.11,h-.05,h+.01),g){const v=p*.44;for(const i of[-1,1]){const w=i*(p*.5+v*.5+.03);Ft(c,e+r*w+a*.04,s+n*w+d*.04,r,n,v,.04,h+.02,h+m-.02)}}}function xa(t,o,e,s,r,n,a,d,h,p,m,g,l=.035){Ft(e(t),s+d*(l*.5),r+h*(l*.5),n,a,m+.05,l,p-g*.5-.025,p+g*.5+.025),Ft(e(o),s+d*(l+.012),r+h*(l+.012),n,a,m,.024,p-g*.5,p+g*.5)}function ko(t,o,e,s,r,n,a=r,d=n){const h=e[0]-o[0],p=e[1]-o[1],m=Math.hypot(h,p);if(m<.16)return;const g=n-.08,l=d-.08;if(g<=r+.05||l<=a+.05)return;const c=Math.min(.06,m*.15),f=h/m,v=p/m,i=[o[0]+f*c,o[1]+v*c],w=[e[0]-f*c,e[1]-v*c],x=Math.max(.02,s-.22);_0(t,i,w,x,r,g,a,l)}function s2(t,o){const e=Gn(t),s=Math.abs(Vo(e));if(e.length<3||s<1)return null;const r=Dn(e,!0),n=r.length,a=[];for(let h=0;h<n;h++){const p=r[(h-1+n)%n],m=r[h],g=r[(h+1)%n],l=m[0]-p[0],c=m[1]-p[1],f=Math.hypot(l,c),v=g[0]-m[0],i=g[1]-m[1],w=Math.hypot(v,i);if(f<1e-4||w<1e-4)return null;const x=-c/f,y=l/f,k=-i/w,z=v/w,S=x+k,u=y+z,M=Math.hypot(S,u);if(M<.001)a.push([m[0]+x*o,m[1]+y*o]);else{const P=S/M,A=u/M,E=P*x+A*y,j=bo(o/Math.max(.35,E),o*.5,o*2.4);a.push([m[0]+P*j,m[1]+A*j])}}if(Vo(a)<Math.max(.25,s*.2))return null;for(const h of a)if(!C0(h[0],h[1],r))return null;return a}function ba(t,o,e,s,r=.14){const n=s-.08;if(n<=e+.1)return;const a=s2(o,r)??s2(o,r*.65);if(a){Ho(t,t,a,e,n);return}const d=Dn(Gn(o),!0);for(let h=0;h<d.length;h++){const p=d[h],m=d[(h+1)%d.length],g=m[0]-p[0],l=m[1]-p[1],c=Math.hypot(g,l);if(c<.6)continue;const f=-l/c,v=g/c,i=g/c,w=l/c,x=[p[0]+i*.2+f*r,p[1]+w*.2+v*r],y=[m[0]-i*.2+f*r,m[1]-w*.2+v*r];C0((x[0]+y[0])*.5,(x[1]+y[1])*.5,d)&&_0(t,x,y,.04,e,n)}}function Qf(t,o,e,s,r,n,a,d){const h=Math.hypot(s,r)||1,p=s/h,g=r/h,l=-p,c=a*.5,f=d*.5,v=Ye(o-g*c,n-f,e-l*c),i=Ye(o+g*c,n-f,e+l*c),w=Ye(o+g*c,n+f,e+l*c),x=Ye(o-g*c,n+f,e-l*c);t.quadUV(v,i,w,x,[0,0],[1,0],[1,1],[0,1])}function Bs(t,o,e,s,r,n,a,d,h,p,m=.024,g,l=.025){const c=Math.hypot(n,a)||1,f=n/c,v=a/c,i=v,w=-f;if(g){const x=Math.max(.014,m-.004);Ft(o(g),s+f*(x*.5+.002),r+v*(x*.5+.002),i,w,h+l*2,x,d-p*.5-l,d+p*.5+l)}Qf(o(t.sign(e)),s+f*m,r+v*m,f,v,d,h,p)}function tp(t,o,e,s,r,n,a){const d=Math.hypot(r,n)||1,h=r/d,p=n/d,m=-p,g=h,l=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const v of[-.72,.72]){const i=e+m*v,w=s+g*v;Ft(l,i+h*.2,w+p*.2,m,g,.055,.06,a-.06,a+.44),Ft(l,i-h*.22,w-p*.22,m,g,.055,.06,a-.06,a+.44),Ft(l,i-h*.01,w-p*.01,m,g,.05,.48,a+.41,a+.46),Ft(l,i+h*.02,w+p*.02,m,g,.045,.42,a+.61,a+.65),Ft(l,i+h*.2,w+p*.2,m,g,.045,.045,a+.44,a+.63),Zt(l,o0(i-h*.22,a+.42,w-p*.22),o0(i-h*.31,a+.86,w-p*.31),.022,.018,6)}Ft(l,e,s,m,g,f-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Ft(c,e+h*v,s+p*v,m,g,f,.085,a+.44,a+.475);for(const[v,i]of[[-.24,.56],[-.27,.69],[-.3,.82]])Ft(c,e+h*v,s+p*v,m,g,f,.045,a+i-.04,a+i+.04)}function a2(t,o,e,s,r,n,a=1.36,d=1.02,h=1.32){const p=o(t.greyBin),m=o(t.base.ironBlack),g=o(t.base.steel),l=It(e,s),c=-n,f=r,v=.1;for(const x of[-a*.38,a*.38])for(const y of[-d*.36,d*.36]){const k=e+r*x+c*y,z=s+n*x+f*y;Ft(m,k,z,r,n,.18,.08,l-.01,l+v*2)}const i=l+v*1.8,w=l+h-.14;Ft(p,e,s,r,n,a,d,i,w,l),Ft(p,e,s,r,n,a+.08,d+.08,w-.08,w+.02,l);for(const x of[-a*.28,0,a*.28])Ft(p,e+r*x,s+n*x,r,n,.06,d+.05,i+.08,w-.08,l);Ft(m,e,s,r,n,a+.04,d+.04,w+.02,w+.12),Ft(m,e,s,r,n,a-.08,d-.14,w+.12,l+h);for(const x of[-1,1])Ft(g,e+r*(x*(a*.5+.05)),s+n*(x*(a*.5+.05)),r,n,.08,.08,w-.24,w-.16)}function ep(t,o,e,s,r,n,a,d,h,p,m){const g=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),v=p*.5,i=h+m-v,w=10;for(let y=0;y<w;y++){const k=-v+p*y/w,z=-v+p*(y+1)/w,S=(k+z)*.5,u=Math.sqrt(Math.max(0,v*v-S*S)),M=z-k+.004;Ft(l,e+r*S+a*.02,s+n*S+d*.02,r,n,M,.04,h+.03,i+u);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-S*S));Ft(g,e+r*S+a*.04,s+n*S+d*.04,r,n,M+.01,.06,i+u,i+A)}Ft(g,e+a*.06,s+d*.06,r,n,p+.2,.12,h-.07,h+.02);for(const y of[-1,1])Ft(c,e+r*(y*(v+.02))+a*.03,s+n*(y*(v+.02))+d*.03,r,n,.05,.05,h,i);const x=.065;for(const y of[-.72,-.36,0,.36,.72]){const k=y*v,z=i+Math.sqrt(Math.max(0,v*v-k*k))-.02;Zt(f,o0(e+r*k+a*x,h+.01,s+n*k+d*x),o0(e+r*k+a*x,z,s+n*k+d*x),.012,.012,6)}for(const y of[h+.35,i])Zt(f,o0(e-r*v+a*x,y,s-n*v+d*x),o0(e+r*v+a*x,y,s+n*v+d*x),.012,.012,6)}function Ca(t,o,e,s,r,n,a,d,h,p,m,g=.22){const l=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),v=o(t.base.timberDark),i=p*.5,w=Math.min(i,m*g),x=h+m-w,y=10;for(let k=0;k<y;k++){const z=-i+p*k/y,S=-i+p*(k+1)/y,u=(z+S)*.5,M=S-z+.004,P=u/i,A=x+w*Math.sqrt(Math.max(0,1-P*P));Ft(f,e+r*u+a*.018,s+n*u+d*.018,r,n,M,.036,h+.02,A),Ft(c,e+r*u+a*.032,s+n*u+d*.032,r,n,M,.022,h+.05,A-.03);const E=i+.08,j=u/E,_=x+(w+.08)*Math.sqrt(Math.max(0,1-j*j));Ft(l,e+r*u+a*.048,s+n*u+d*.048,r,n,M+.012,.08,A,_)}for(const k of[-1,1])Ft(l,e+r*(k*(i+.045))+a*.042,s+n*(k*(i+.045))+d*.042,r,n,.09,.075,h,x+.02),Ft(v,e+r*(k*(i-.02))+a*.038,s+n*(k*(i-.02))+d*.038,r,n,.036,.035,h+.03,x);Ft(v,e+a*.04,s+d*.04,r,n,.036,.035,h+.03,h+m-.04),Ft(l,e+a*.06,s+d*.06,r,n,p+.2,.12,h-.055,h+.015),Ft(f,e+a*.04,s+d*.04,r,n,p+.14,.04,h-.075,h-.055)}function op(t,o){const e=B2(),s=o(t.plaster),r=o(t.base.soil),[n,a]=e.s,d=e.wall*.5,h=e.o[0]-d,p=e.o[1]+d,m=(h+p)*.5,g=(l,c,f,v,i)=>{const w=P0(l[0],l[1]),x=P0(c[0],c[1]),y=It(w[0],w[1]),k=It(x[0],x[1]);_0(f,w,x,v,y-.3,y+i,k-.3,k+i)};g([n,h],[a,h],s,e.wall,e.height),g([n,p],[a,p],s,e.wall,e.height),g([n+d,h-d],[n+d,p+d],s,e.wall,e.height),g([a-d,h-d],[a-d,p+d],s,e.wall,e.height),g([n+d,m],[a-d,m],r,Math.abs(h-p)-e.wall,e.height-.06)}function np(t,o,e){const s=o(t.base.ironBlack),r=o(t.base.steel),[n,a]=Yo.wall.points,d=mn(Yo.wall.top),h=.26,p=Math.max(1,Math.round(w1/12)),m=(a[0]-n[0])/w1,g=(a[1]-n[1])/w1,l=Array.from({length:p+1},(z,S)=>{const u=S/p,M=kt(n[0],a[0],u),P=kt(n[1],a[1],u),A=h*.5;return{u:u*w1,g:It(M,P),left:[M+g*A,P-m*A],right:[M-g*A,P+m*A]}}),c=(z,S,u,M,P,A)=>e.quadUV(Ye(z[0],S-.3,z[1]),Ye(M[0],P-.3,M[1]),Ye(M[0],d,M[1]),Ye(z[0],d,z[1]),[u,-.3],[A,-.3],[A,d-P],[u,d-S]);for(let z=0;z<p;z++){const S=l[z],u=l[z+1];c(u.left,u.g,u.u,S.left,S.g,S.u),c(S.right,S.g,S.u,u.right,u.g,u.u)}const f=l[0],v=l[p];c(f.left,f.g,0,f.right,f.g,h),c(v.right,v.g,0,v.left,v.g,h),B0(e,n,a,h+.08,d,d,.09);const i=Math.min(...l.map(z=>z.g))-.3;ko(o(t.plaster),n,a,h,i,d);const w=ln.ax,x=ln.az,y=-ln.cx,k=-ln.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,u]=co(z,h*.5),P=It(S,u)+.16,A=.24;Ft(e,S+y*.01,u+k*.01,w,x,A+.07,.03,P-.035,P+A+.035),Ft(s,S+y*.022,u+k*.022,w,x,A,.024,P,P+A);for(const E of[.33,.67])Ft(r,S+y*.034,u+k*.034,w,x,A-.02,.014,P+A*E-.01,P+A*E+.01)}}function sp(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=Yo.gatehouse.ring,[a,d]=Ma(n),h=It(a,d),p=Vn(n),m=h+Yo.gatehouse.height;Ho(e,e,n,p-.3,m,[],h),ba(s,n,p-.3,m,.14);const g=Dn(Gn(n),!0);for(let l=0;l<g.length;l++){const c=g[l],f=g[(l+1)%g.length],v=f[0]-c[0],i=f[1]-c[1],w=Math.hypot(v,i),x=i/w,y=-v/w;Ft(r,(c[0]+f[0])*.5+x*.05,(c[1]+f[1])*.5+y*.05,v/w,i/w,w+.16,.16,m-.14,m-.03),B0(e,c,f,.3,m,m,.1)}for(const l of fn.windows){const c=n[l.face[0]],f=n[l.face[1]],v=f[0]-c[0],i=f[1]-c[1],w=Math.hypot(v,i),x=v/w,y=i/w;let k=i/w,z=-v/w;const S=kt(c[0],f[0],l.along),u=kt(c[1],f[1],l.along);(S-a)*k+(u-d)*z<0&&(k=-k,z=-z),ep(t,o,S,u,x,y,k,z,h+l.sill,l.width,l.height)}{const l=fn.plaque,c=n[l.face[0]],f=n[l.face[1]],v=f[0]-c[0],i=f[1]-c[1],w=Math.hypot(v,i),x=v/w,y=i/w;let k=i/w,z=-v/w;const S=kt(c[0],f[0],l.along),u=kt(c[1],f[1],l.along);(S-a)*k+(u-d)*z<0&&(k=-k,z=-z),xa(t.base.ceramicWhite,t.base.ceramicBlue,o,S,u,x,y,k,z,h+l.y,l.width,l.height)}for(const l of fn.wings){const c=l.from,f=l.to,v=It(c[0],c[1]),i=It(f[0],f[1]);_0(e,c,f,l.thickness,v-.3,v+l.heights[0],i-.3,i+l.heights[1],Math.min(v,i)),B0(e,c,f,l.thickness+.06,v+l.heights[0],i+l.heights[1],.07),ko(s,c,f,l.thickness,v-.3,v+l.heights[0],i-.3,i+l.heights[1])}{const[l,c]=fn.plinth.at,[f,v]=fn.plinth.face,i=Math.hypot(f,v)||1,w=f/i,x=v/i,y=-x,k=w,z=It(l,c),S=fn.plinth.width,u=fn.plinth.height,M=fn.plinth.depth;Ft(e,l,c,y,k,S,M,z-.3,z+u,z),Ft(s,l,c,y,k,S-.16,M-.16,z-.3,z+u-.06,z),Ft(e,l,c,y,k,S+.08,M+.08,z+u,z+u+.06,z),Bs(t,o,"picasso",l+w*(M*.5),c+x*(M*.5),w,x,z+u-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=fn.pillar,[c,f]=[-111.8,-64.1],[v,i]=l.face,w=Math.hypot(v,i)||1,x=v/w,y=i/w,k=-y,z=x,S=It(c,f)+.22,u=.38,M=1.55;Ft(s,c,f,k,z,u,u,S-.5,S+M,S),Ft(s,c,f,k,z,u+.07,u+.07,S+M,S+M+.055,S);const P=c+x*(u*.5),A=f+y*(u*.5);xa(t.base.ironBlack,t.base.ceramicWhite,o,P,A,k,z,x,y,S+M*.68,u*.72,.22,.018),xa(t.base.ceramicWhite,t.disabledBlue,o,P,A,k,z,x,y,S+M*.48,u*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const _=l[j],I=l[j+1],G=It(_[0],_[1]),T=It(I[0],I[1]),L=G+2.05,q=T+2.05;_0(e,_,I,.26,G-.35,L,T-.35,q,Math.min(G,T)),B0(e,_,I,.32,L,q,.07),ko(s,_,I,.26,G-.35,L,T-.35,q)}const c=fn.juanGrisMouth,[f,v]=c.plaque.face,i=-v,w=f,[x,y]=c.plaque.at,k=It(x,y);Bs(t,o,"juangris",x+f*.13,y+v*.13,f,v,k+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,S]=c.planter.at,u=It(z,S);Ft(e,z,S,i,w,c.planter.width,c.planter.depth,u-.25,u+c.planter.height,u),Ft(o(t.base.soil),z,S,i,w,c.planter.width-.14,c.planter.depth-.14,u+c.planter.height-.04,u+c.planter.height+.02);const[M,P]=c.cctv.at,A=It(M,P),E=o(t.base.steel);Zt(E,o0(M,A-.2,P),o0(M,A+c.cctv.poleHeight+.6,P),.025,.022,8),Ft(o(t.base.painted),M+f*.1,P+v*.1,i,w,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],v=.918,i=-.397,w=-.397,x=-.918,y=-w,k=-x,z=(Z,ht)=>[f[0]+v*Z+w*ht,f[1]+i*Z+x*ht],S=z(4,4.4),u=z(30.5,4.4),M=It(S[0],S[1]),P=It(u[0],u[1]);_0(e,S,u,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),B0(e,S,u,.32,M+1.25,P+1.25,.06),ko(s,S,u,.26,M-.7,M+1.25,P-.7,P+1.25);const A=z(17.5,11.05),E=It(A[0],A[1]),j=24,_=8.5,I=7.4;Ft(e,A[0],A[1],v,i,j,_,E-1,E+I,E),Ft(s,A[0],A[1],v,i,j-.32,_-.32,E-1,E+I-.1,E);const G=z(17.5-j*.5,6.8),T=z(17.5+j*.5,6.8),L=z(17.5-j*.5,15.3),q=z(17.5+j*.5,15.3),W=E+I+.42;for(const[Z,ht]of[[G,T],[T,q],[q,L],[L,G]])_0(e,Z,ht,.3,E+I-.05,W),B0(e,Z,ht,.38,W,W,.07);const C=z(25.2,11.4),F=I+1.35;Ft(e,C[0],C[1],v,i,7.2,7.6,E+I-.2,E+F,E),Ft(e,C[0],C[1],v,i,7.46,7.86,E+F,E+F+.08,E);const V=z(22.6,6.8),$=It(V[0],V[1]);Ft(l,V[0]+y*.03,V[1]+k*.03,v,i,2.35,.08,$-.05,$+2.55),Ft(e,V[0]+y*.08,V[1]+k*.08,v,i,2.65,.14,$+2.55,$+2.75),Ft(l,V[0]+y*.03,V[1]+k*.03,v,i,1.85,.08,$+3.45,$+5.75),Ft(c,V[0]+y*.05,V[1]+k*.05,v,i,1.68,.04,$+3.5,$+5.68),Ft(e,V[0]+y*.34,V[1]+k*.34,v,i,2.25,.68,$+3.28,$+3.45);const N=[V[0]-v*1.05+y*.62,V[1]-i*1.05+k*.62],H=[V[0]+v*1.05+y*.62,V[1]+i*1.05+k*.62];Zt(l,o0(N[0],$+4.42,N[1]),o0(H[0],$+4.42,H[1]),.022,.022,6);for(let Z=0;Z<=6;Z++){const ht=Z/6,gt=kt(N[0],H[0],ht),jt=kt(N[1],H[1],ht);Zt(l,o0(gt,$+3.45,jt),o0(gt,$+4.42,jt),.012,.012,5)}for(const Z of[10.5,16.5]){const ht=z(Z,6.8);Ca(t,o,ht[0],ht[1],v,i,y,k,E+4.15,1.25,1.35,.16)}}}function ap(t,o,e){const s=o(t.plaster),r=o(t.binDado),n=o(t.concrete),a=o(t.base.timberGreen),d=o(t.base.ironGreen),h=o(t.base.ironBlack),p=o(t.base.steel),m=o(t.base.lifeRing),g=o(t.base.glass),l=o(t.base.painted),c=xo.binYard,f=c.front[0],v=c.front[1],i=c.northEnd[1],w=c.southEnd[1],x=c.roadFace[0],y=c.roadFace[1],k=It((f[0]+v[0])*.5,(f[1]+v[1])*.5),z=k+2.65,S=c.thickness;Ho(n,n,[f,v,i,x,y],k-.3,k+.02,[],k);{const[P,A]=co(-11,-1.6),[E,j]=co(-3,-1.6);_0(h,[P,A],[E,j],.12,k-.02,k+.03)}const M=(P,A,E)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*E/j,P[1]+(A[1]-P[1])*E/j]};{const P=Math.hypot(v[0]-f[0],v[1]-f[1]),A=(v[0]-f[0])/P,E=(v[1]-f[1])/P,j=E,_=-A,I=c.doorway.at-c.doorway.width*.5,G=c.doorway.at+c.doorway.width*.5,T=k+c.doorway.height,L=M(f,v,I),q=M(f,v,G);_0(e,f,L,S,k-.3,z,k-.3,z,k,e,r),_0(e,q,v,S,k-.3,z,k-.3,z,k,e,r),_0(e,L,q,S,T,z,T,z,k,e,r),B0(e,f,v,S+.06,z,z,.07),ko(s,f,L,S,k-.3,z),ko(s,q,v,S,k-.3,z),ko(s,L,q,S,T,z);const W=M(f,v,c.doorway.at);Ft(h,W[0],W[1],A,E,c.doorway.width,.08,k-.05,T);for(const F of[-1,1]){const V=F*(c.doorway.width*.25);Ft(a,W[0]+A*V+j*.03,W[1]+E*V+_*.03,A,E,c.doorway.width*.48,.05,k+.02,T-.02),Ft(p,W[0]+A*(F*.08)+j*.065,W[1]+E*(F*.08)+_*.065,A,E,.025,.035,k+.95,k+1.15)}const C=(F,V)=>{const[$,N]=M(f,v,F);return[$+j*(S*.5),N+_*(S*.5),k+V]};{const[F,V,$]=C(5.5,1.93);Bs(t,o,"rubbish",F,V,j,_,$,.72,.92,.026,t.base.steel,.018)}{const[F,V,$]=C(7.6,1.69);Bs(t,o,"moto-p",F,V,j,_,$,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,V,$]=C(8.9,1.28);Ft(m,F+j*.09,V+_*.09,A,E,.37,.18,$-.38,$+.38),Ft(g,F+j*.185,V+_*.185,A,E,.16,.02,$+.04,$+.24);const[N,H,Z]=C(8.95,2.06);Bs(t,o,"extintor",N,H,j,_,Z,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[V,$]=M(f,v,F),N=It(V,$),H=.76,Z=.16,ht=V+j*(S*.5),gt=$+_*(S*.5);Ft(h,ht+j*.009,gt+_*.009,A,E,H,.02,N+.005,N+Z),Ft(e,ht+j*.02,gt+_*.02,A,E,H+.16,.032,N+Z,N+Z+.04);for(const jt of[-1,1])Ft(e,ht+A*(jt*(H*.5+.045))+j*.02,gt+E*(jt*(H*.5+.045))+_*.02,A,E,.09,.032,N-.02,N+Z+.04)}{const[F,V,$]=C(3.24,1.97);Ft(l,F+j*.06,V+_*.06,A,E,.3,.12,$-.23,$+.23),Ft(m,F+j*.115,V+_*.115,A,E,.2,.02,$-.15,$+.15)}{const[F,V]=M(f,v,9.1);Ft(e,F+j*(S*.5+.25),V+_*(S*.5+.25),A,E,1,.5,k-.25,k+.45,k),Ft(o(t.base.soil),F+j*(S*.5+.25),V+_*(S*.5+.25),A,E,.86,.36,k+.41,k+.46)}}{const P=Math.min(It(v[0],v[1]),It(i[0],i[1]));_0(e,v,i,S,P-.3,z,P-.3,z,k,e,r),B0(e,v,i,S+.06,z,z,.07),ko(s,v,i,S,P-.3,z)}{const P=It(f[0],f[1]),A=It(w[0],w[1]);_0(e,f,w,S,P-.3,z,A-.3,z,k,r,e),B0(e,f,w,S+.06,z,z,.07),ko(s,f,w,S,P-.3,z,A-.3,z)}{const P=x[0]-i[0],A=x[1]-i[1],E=Math.hypot(P,A),j=P/E,_=A/E,I=-_,G=j,T=[i[0]+I*.16,i[1]+G*.16],L=[x[0]+I*.16,x[1]+G*.16];_0(r,T,L,.06,k-.05,Math.min(z,mn(Yo.wall.top)),k-.05,Math.min(z,mn(Yo.wall.top)),k,r,r);const[q,W]=co(-.75,-.2);xa(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,_,I,G,k+1.45,.7,.68)}{const P=Math.hypot(y[0]-x[0],y[1]-x[1]),A=(y[0]-x[0])/P,E=(y[1]-x[1])/P,j=E,_=-A,I=Math.min(It(x[0],x[1]),It(y[0],y[1])),G=c.streetDoor,T=Math.max(.02,G.at-G.width*.5),L=Math.min(P-.02,G.at+G.width*.5),q=M(x,y,T),W=M(x,y,L),C=I+G.height;T>.05&&(_0(e,x,q,S,I-.3,z,I-.3,z,k,e,r),ko(s,x,q,S,I-.3,z)),P-L>.05&&(_0(e,W,y,S,I-.3,z,I-.3,z,k,e,r),ko(s,W,y,S,I-.3,z)),_0(e,q,W,S,C,z,C,z,k,e,r),B0(e,x,y,S+.06,z,z,.07),ko(s,q,W,S,C,z);const F=M(x,y,G.at);Ft(h,F[0],F[1],A,E,G.width,.08,I-.05,C),Ft(a,F[0]+j*(S*.5+.04),F[1]+_*(S*.5+.04),A,E,G.width+.1,.06,I+.02,C+.02);for(let H=-3;H<=3;H++){const Z=H*(G.width/7);Ft(d,F[0]+A*Z+j*(S*.5+.075),F[1]+E*Z+_*(S*.5+.075),A,E,.03,.018,I+.04,C)}const V=[x[0]-A*1.65+j*(S*.5+.09),x[1]-E*1.65+_*(S*.5+.09)],$=[y[0]-A*.35+j*(S*.5+.09),y[1]-E*.35+_*(S*.5+.09)];_0(h,V,$,.14,C+.02,C+.14);for(const H of[-.52,.52])Ft(p,F[0]+A*H+j*(S*.5+.08),F[1]+E*H+_*(S*.5+.08),A,E,.09,.08,C-.04,C+.09);const N=M(x,y,1.9);Ft(l,N[0]+j*(S*.5+.04),N[1]+_*(S*.5+.04),A,E,.14,.08,I+1.15,I+1.38),Ft(h,N[0]+j*(S*.5+.07),N[1]+_*(S*.5+.07),A,E,.16,.14,I+2.38,I+2.52)}{const P=f,A=[-41.6,30.35],E=It(P[0],P[1]),j=It(A[0],A[1]),_=2.05,I=1.55;_0(e,P,A,.24,E-.3,E+_,j-.3,j+I,Math.min(E,j)),B0(e,P,A,.3,E+_,j+I,.07),ko(s,P,A,.24,E-.3,E+_,j-.3,j+I);const G=A[0]-P[0],T=A[1]-P[1],L=Math.hypot(G,T),q=G/L,W=T/L,C=-W,F=q,V=o(t.base.pot),$=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let H=0;H<5;H++){const Z=.14+H*.18,ht=kt(P[0],A[0],Z)+C*.2,gt=kt(P[1],A[1],Z)+F*.2,Gt=It(ht,gt)+1.05+H%2*.26;Ft(V,ht,gt,q,W,.2,.16,Gt-.16,Gt-.04),Ft(V,ht,gt,q,W,.26,.2,Gt-.04,Gt+.06),Ft($,ht,gt,q,W,.21,.15,Gt+.04,Gt+.08),Ft(N,ht+C*.02,gt+F*.02,q,W,.24,.18,Gt+.07,Gt+.24)}}}function rp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.maroonMetal),a=o(t.base.ironBlack),d=o(t.base.ironGreen),h=o(t.greyBin),p=o(t.base.steel),m=o(t.base.timberDark),g=o(t.base.timberBench),l=o(t.base.painted),c=xo.recess.points,f=mn(xo.recess.top);for(let v=0;v+1<c.length;v++){const i=c[v],w=c[v+1],x=It(i[0],i[1]),y=It(w[0],w[1]);_0(e,i,w,xo.recess.thickness,x-.3,f,y-.3,f,Math.min(x,y)),B0(e,i,w,xo.recess.thickness+.06,f,f,.07)}{const v=c[0],i=c[1],w=i[0]-v[0],x=i[1]-v[1],y=Math.hypot(w,x),k=w/y,z=x/y,S=z,u=-k,M=[v[0]+k*.65+S*.34,v[1]+z*.65+u*.34],P=[i[0]-k*.75+S*.34,i[1]-z*.75+u*.34],A=It(M[0],M[1])+.12,E=It(P[0],P[1])+.12,j=.44;_0(e,M,P,.42,A-.3,A+j,E-.3,E+j,Math.min(A,E)),B0(e,M,P,.5,A+j,E+j,.07),ko(s,M,P,.42,A-.3,A+j,E-.3,E+j);for(const _ of[.16,.22]){const I=v[0]+k*.155+S*_,G=v[1]+z*.155+u*_;Zt(l,o0(I,A-.1,G),o0(I,f-.04,G),.02,.02,8)}}{const v=xo.buildings[0],i=v.ring,w=mn(v.top),x=Vn(i),[y,k]=Ma(i),z=It(y,k)+.12;Ho(s,s,i,x-.3,w,[],z);const S=Dn(Gn(i),!0),u=S.map(([Z,ht])=>{const gt=Z-y,jt=ht-k,Gt=Math.hypot(gt,jt)||1;return[Z+gt/Gt*.18,ht+jt/Gt*.18]}),M=S.map(([Z,ht])=>[kt(Z,y,.32),kt(ht,k,.32)]);Ho(r,r,u,w-.06,w+.05);for(let Z=0;Z<u.length;Z++){const ht=(Z+1)%u.length;r.quad(Ye(u[ht][0],w+.05,u[ht][1]),Ye(u[Z][0],w+.05,u[Z][1]),Ye(M[Z][0],w+.24,M[Z][1]),Ye(M[ht][0],w+.24,M[ht][1]))}r.horizontal(M,w+.24,!0);const P=i[3],A=i[2],E=A[0]-P[0],j=A[1]-P[1],_=Math.hypot(E,j),I=E/_,G=j/_,T=G,L=-I,q=Math.min(It(P[0],P[1]),It(A[0],A[1]))+.12,W=(Z,ht,gt,jt)=>{const Gt=P[0]+I*Z,yt=P[1]+G*Z,$t=Math.min(q+gt,w-.16);Ft(a,Gt+T*.02,yt+L*.02,I,G,ht+.08,.05,q,$t+.04,q),Ft(n,Gt+T*.036,yt+L*.036,I,G,ht,.04,q+.02,$t,q),jt&&Ft(a,Gt+T*.058,yt+L*.058,I,G,.03,.02,q+.02,$t),xa(t.base.ironBlack,t.yellowBin,o,Gt+I*(ht*.26)+T*.055,yt+G*(ht*.26)+L*.055,I,G,T,L,(q+$t)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=i[0],F=i[1],V=1.15,$=8,N=[.06,.35,.65,.94],H=[];for(const Z of N){const ht=[kt(P[0],A[0],Z),kt(P[1],A[1],Z)],gt=[kt(C[0],F[0],Z),kt(C[1],F[1],Z)],jt=[];for(let Gt=0;Gt<=$;Gt++){const yt=Gt/$,$t=w+.1+Math.sin(yt*Math.PI)*V;jt.push(o0(kt(ht[0],gt[0],yt),$t,kt(ht[1],gt[1],yt)))}H.push(jt);for(let Gt=0;Gt<$;Gt++)Zt(d,jt[Gt],jt[Gt+1],.018,.018,6)}for(let Z=1;Z<$;Z++)for(let ht=0;ht+1<H.length;ht++)Zt(d,H[ht][Z],H[ht+1][Z],.01,.01,5)}{const[v,i]=xo.serviceGate.points,w=Math.min(It(v[0],v[1]),It(i[0],i[1]))+.12,x=w+xo.serviceGate.height,y=i[0]-v[0],k=i[1]-v[1],z=Math.hypot(y,k),S=y/z,u=k/z,M=u,P=-S,A=(v[0]+i[0])*.5,E=(v[1]+i[1])*.5;Ft(h,A,E,S,u,z,.08,w-.2,x),Ft(a,A+M*.045,E+P*.045,S,u,.035,.025,w,x),Ft(p,A+M*.045,E+P*.045,S,u,z+.06,.03,x-.05,x+.02)}{const v=xo.buildings[1],i=v.ring,w=mn(v.top),x=Vn(i),[y,k]=Ma(i),z=It(y,k)+.12;Ho(s,s,i,x-.3,w,[],z);const S=Dn(Gn(i),!0);for(let q=0;q<S.length;q++)B0(s,S[q],S[(q+1)%S.length],.24,w,w,.06);const u=i[3],M=i[2],P=M[0]-u[0],A=M[1]-u[1],E=Math.hypot(P,A),j=P/E,_=A/E,I=_,G=-j,T=(u[0]+M[0])*.5,L=(u[1]+M[1])*.5;Ft(a,T+I*.02,L+G*.02,j,_,.86,.04,z+.4,w-.25),Ft(h,T+I*.036,L+G*.036,j,_,.78,.03,z+.44,w-.29)}{const[v,i]=xo.slattedGate.points,w=It(v[0],v[1]),x=It(i[0],i[1]),y=xo.slattedGate.height,k=i[0]-v[0],z=i[1]-v[1],S=Math.hypot(k,z),u=k/S,M=z/S,P=M,A=-u;_0(m,v,i,.08,w-.3,w+y,x-.3,x+y);const E=4;for(let _=0;_<=E;_++){const I=_/E,G=kt(v[0],i[0],I),T=kt(v[1],i[1],I),L=kt(w,x,I);Ft(a,G,T,u,M,.09,.14,L-.3,L+y+.04)}const j=15;for(let _=0;_<j;_++){const I=.12+_/j*(y-.2),G=[v[0]+P*.055,v[1]+A*.055],T=[i[0]+P*.055,i[1]+A*.055];_0(g,G,T,.03,w+I,w+I+.09,x+I,x+I+.09)}}}function cp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.sandstone),d=o(t.concrete),h=o(t.base.ironBlack),p=o(t.base.ironGreen),m=o(t.base.steel),g=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),f=Hi.buildings,v=z=>f.find(S=>S.id===z),i=xo.hotelWing.ring,w=mn(xo.hotelWing.top),x=Vn(i);Ho(e,r,i,x-.35,w,[],x),ba(s,i,x-.35,w,.14);{const z=i[2],S=i[1],u=S[0]-z[0],M=S[1]-z[1],P=Math.hypot(u,M),A=u/P,E=M/P,j=-E,_=A;Ft(n,(z[0]+S[0])*.5+j*.08,(z[1]+S[1])*.5+_*.08,A,E,P+.2,.24,w-.14,w+.08);{const L=[z[0]+A*6+j*.14,z[1]+E*6+_*.14],q=[z[0]+A*27+j*.14,z[1]+E*27+_*.14],W=It(L[0],L[1]),C=It(q[0],q[1]);_0(a,L,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),B0(d,L,q,.32,W+.72,C+.72,.05)}const I=jc.features.find(L=>L.id==="picasso-stone-plinth");if(I){const[L,q]=I.points,W=It(L[0],L[1]),C=It(q[0],q[1]);_0(a,L,q,.24,W-.3,W+I.height,C-.3,C+I.height,Math.min(W,C)),B0(d,L,q,.3,W+I.height,C+I.height,.05)}{const L=jc.ramp.ring,q=Vn(L),W=q+jc.ramp.rise,C=L[0],F=L[1],V=L[3],$=4;for(let Z=0;Z<$;Z++){const ht=Z/$,gt=(Z+1)/$,jt=kt(q+.16,W,gt),Gt=[kt(C[0],F[0],ht),kt(C[1],F[1],ht)],yt=[kt(C[0],F[0],gt),kt(C[1],F[1],gt)],$t=[kt(V[0],L[2][0],gt),kt(V[1],L[2][1],gt)],Bt=[kt(V[0],L[2][0],ht),kt(V[1],L[2][1],ht)];No(d,[Ye(Gt[0],jt,Gt[1]),Ye(Bt[0],jt,Bt[1]),Ye($t[0],jt,$t[1]),Ye(yt[0],jt,yt[1])],0,q-.25)}const N=o0(C[0],q+.96,C[1]),H=o0(F[0],W+.96,F[1]);Zt(h,N,H,.02,.02,8),Zt(h,o0(C[0],q+.52,C[1]),o0(F[0],W+.52,F[1]),.014,.014,6);for(let Z=0;Z<=3;Z++){const ht=Z/3,gt=kt(C[0],F[0],ht),jt=kt(C[1],F[1],ht),Gt=kt(q,W,ht);Zt(h,o0(gt,Gt-.1,jt),o0(gt,Gt+.96,jt),.018,.018,6)}}const G=_,T=-j;for(const L of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+A*L,W=z[1]+E*L,C=w-1.06,F=1.65,V=1.1,$=F*.5,N=V*.5;Ft(e,q+j*.032,W+_*.032,A,E,F+.14,.06,C+N,C+N+.055),Ft(e,q+j*.032,W+_*.032,A,E,F+.14,.06,C-N-.055,C-N);for(const ht of[-1,1])Ft(e,q+A*(ht*($+.035))+j*.032,W+E*(ht*($+.035))+_*.032,A,E,.07,.06,C-N,C+N);const H=q+j*.024,Z=W+_*.024;c.quadUV(Ye(H-G*$,C-N,Z-T*$),Ye(H+G*$,C-N,Z+T*$),Ye(H+G*$,C+N,Z+T*$),Ye(H-G*$,C+N,Z-T*$),[0,0],[F,0],[F,V],[0,V])}{const W=It(-18.6,36.2),C=5.25;Ft(d,-18.6,36.2,A,E,.34,.34,W-.2,W+.18),Zt(p,o0(-18.6,W+.14,36.2),o0(-18.6,W+1.4,36.2),.07,.056,8),Zt(m,o0(-18.6,W+1.38,36.2),o0(-18.6,W+C,36.2),.054,.038,8);const F=o0(-18.6+j*.85,W+C+.24,36.2+_*.85);Zt(m,o0(-18.6,W+C-.06,36.2),F,.024,.018,6),Ft(h,F.x+j*.14,F.z+_*.14,A,E,.22,.36,F.y-.04,F.y+.06),Ft(o(t.base.ceramicWhite),F.x+j*.14,F.z+_*.14,A,E,.16,.26,F.y-.06,F.y-.035)}}const y=v("6465301UF1366N_part2");if(y){const z=y.ring,S=Vn(z),u=mn(3.15);Ho(e,e,z,S-.35,u,[],S),ba(s,z,S-.35,u,.14);const M=Dn(Gn(z),!0),[P,A]=Ma(M),E=M.map(([I,G])=>{const T=I-P,L=G-A,q=Math.hypot(T,L)||1;return[I+T/q*.34,G+L/q*.34]});Ho(e,d,E,u-.18,u+.06);const j=z[7],_=z[0];Zt(m,o0(j[0],u+.95,j[1]),o0(_[0],u+.95,_[1]),.02,.02,6);for(let I=0;I<=5;I++){const G=I/5,T=kt(j[0],_[0],G),L=kt(j[1],_[1],G);Zt(m,o0(T,u,L),o0(T,u+.95,L),.016,.016,6)}if(M.length>=4){const I=M[2],G=M[3],T=G[0]-I[0],L=G[1]-I[1],q=Math.hypot(T,L)||1,W=T/q,C=L/q,F=L/q,V=-T/q;{const $=kt(I[0],G[0],.35),N=kt(I[1],G[1],.35),H=It($,N),Z=1.56,ht=2.08;Ft(h,$+F*.018,N+V*.018,W,C,Z+.08,.036,H-.05,H+ht+.04),Ft(m,$+F*.032,N+V*.032,W,C,Z,.032,H+.01,H+ht-.01);const gt=11;for(let jt=0;jt<gt;jt++){const Gt=kt(-Z*.46,Z*.46,jt/(gt-1));Ft(jt%2===0?o(t.base.painted):m,$+W*Gt+F*.052,N+C*Gt+V*.052,W,C,.045,.016,H+.03,H+ht-.03)}Ft(h,$+F*.058,N+V*.058,W,C,.024,.016,H+.02,H+ht-.02),Ft(h,$+W*.08+F*.068,N+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const $=kt(I[0],G[0],.78),N=kt(I[1],G[1],.78),H=It($,N),Z=.72,ht=.86,gt=H+.52;Ft(h,$+F*.018,N+V*.018,W,C,Z+.05,.034,gt-.025,gt+ht+.025);for(let jt=0;jt<9;jt++){const Gt=kt(gt+.05,gt+ht-.05,jt/8);Ft(m,$+F*.038,N+V*.038,W,C,Z-.02,.022,Gt-.018,Gt+.018)}}}{const I=ln.ax,G=ln.az;a2(t,o,-10.1,49.2,I,G,1.38,1.04,1.34),a2(t,o,-9.1,50.6,I,G,1.38,1.04,1.34)}}const k=v("6465301UF1366N_part4");if(k){const z=k.ring,S=Vn(z),u=mn(12.8);Ho(e,d,z,S-.4,u,[],S),ba(s,z,S-.4,u,.16);const M=Dn(Gn(z),!0);for(let T=0;T<M.length;T++){const L=M[T],q=M[(T+1)%M.length];_0(e,L,q,.32,u-.05,u+.55),B0(n,L,q,.4,u+.55,u+.55,.08)}const P=(T,L,q,W,C,F)=>{const V=L[0]-T[0],$=L[1]-T[1],N=Math.hypot(V,$),H=V/N,Z=$/N,ht=[mn(4.1),mn(6.95),mn(9.8)],gt=(N-1.6)/C;for(const yt of ht){const $t=(T[0]+L[0])*.5+q*(F*.5),Bt=(T[1]+L[1])*.5+W*(F*.5);Ft(e,$t,Bt,H,Z,N-.25,F,yt-.24,yt),Ft(d,$t,Bt,H,Z,N-.4,F-.08,yt-.27,yt-.235);const ye=yt+.09,Wt=yt+1.04,ie=T[0]+H*.3+q*(F-.06),Me=T[1]+Z*.3+W*(F-.06),ee=L[0]-H*.3+q*(F-.06),Ht=L[1]-Z*.3+W*(F-.06);Zt(m,o0(ie,Wt,Me),o0(ee,Wt,Ht),.024,.024,6),Zt(m,o0(ie,ye,Me),o0(ee,ye,Ht),.016,.016,6);const je=Math.floor((N-.6)/.28);for(let ae=0;ae<=je;ae++){const Kt=ae/je,Ee=kt(ie,ee,Kt),qe=kt(Me,Ht,Kt),ve=ae%12===0?.02:.01;Zt(m,o0(Ee,yt,qe),o0(Ee,Wt,qe),ve,ve,4)}for(let ae=0;ae<=C;ae++){const Kt=.8+ae*gt,Ee=T[0]+H*Kt+q*(F*.48),qe=T[1]+Z*Kt+W*(F*.48);if(Ft(e,Ee,qe,H,Z,.2,F*.94,yt,yt+2.68),Ft(s,Ee,qe,H,Z,.05,F*.75,yt+.06,yt+2.55),ae<C){const ve=.8+(ae+.5)*gt,se=T[0]+H*ve,Yt=T[1]+Z*ve,et=gt*.74;Ft(d,se+q*.018,Yt+W*.018,H,Z,gt-.22,.035,yt,yt+2.64),Ft(h,se+q*.032,Yt+W*.032,H,Z,et+.04,.04,yt+.01,yt+2.24),Ft(g,se+q*.056,Yt+W*.056,H,Z,et-.04,.025,yt+.04,yt+2.19),Ft(l,se+q*.072,Yt+W*.072,H,Z,et+.06,.055,yt+2.18,yt+2.25),Ft(l,se+q*.072,Yt+W*.072,H,Z,et+.06,.055,yt,yt+.05);for(const zt of[-.5,-.16,.16,.5])Ft(l,se+H*(zt*et)+q*.074,Yt+Z*(zt*et)+W*.074,H,Z,.052,.055,yt+.04,yt+2.2)}}}const jt=(T[0]+L[0])*.5+q*(F*.52),Gt=(T[1]+L[1])*.5+W*(F*.52);Ft(e,jt,Gt,H,Z,N-.15,F+.12,u-.26,u),Ft(d,jt,Gt,H,Z,N-.3,F,u-.29,u-.255)},A=[-20.86,10.89],E=[11.55,48.76],j=Math.hypot(E[0]-A[0],E[1]-A[1]);P(A,E,-37.87/j,(E[0]-A[0])/j,11,1.65);const _=[-20,10.16],I=[-9.34,1.2],G=Math.hypot(I[0]-_[0],I[1]-_[1]);P(_,I,(I[1]-_[1])/G,-10.66/G,3,1.35)}}function ip(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.base.ironBlack),a=o(t.base.steel),d=o(t.base.painted),h=o(t.base.timberDark),p=o(t.base.awning);{const[m,g]=ws.tower.centre,l=ws.tower.turn*Math.PI/180,c=Math.cos(l),f=Math.sin(l),v=mn(ws.tower.top),i=It(m,g),w=i-.55,x=2.7*.5,y=2.15*.5,k=(G,T,L)=>[m+G*c-T*f,L,g+G*f+T*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],S=z.map(([G,T])=>k(G*x,T*x,w)),u=z.map(([G,T])=>k(G*y,T*y,v));for(let G=0;G<4;G++){const T=(G+1)%4;e.quadUV(S[T],S[G],u[G],u[T],[0,w-i],[2.7,w-i],[2.42,v-i],[.28,v-i])}e.quad(u[0],u[3],u[2],u[1]),e.quad(S[0],S[1],S[2],S[3]),Ft(s,m,g,c,f,1.85,1.85,w,v-.12,i),Ft(e,m,g,c,f,2.3,2.3,v-.16,v+.06);const M=v-1.56,P=v-.34,A=((M+P)*.5-w)/(v-w),E=kt(x,y,A),j=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const G of j)for(const T of[-.36,0,.36]){const L=m+G.nx*(E+.012)+G.tx*T,q=g+G.nz*(E+.012)+G.tz*T;Ft(n,L+G.nx*.008,q+G.nz*.008,G.tx,G.tz,.13,.036,M,P);for(const W of[-1,1])Ft(e,L+G.tx*(W*.088)+G.nx*.032,q+G.tz*(W*.088)+G.nz*.032,G.tx,G.tz,.048,.075,M-.04,P+.04);Ft(e,L+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),Ft(e,L+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,M-.05,M)}const _=v+2.85;Ft(a,m,g,c,f,.24,.24,v+.04,v+.12),Zt(a,o0(m,v+.06,g),o0(m,_,g),.032,.018,8);const I=(G,T,L,q,W)=>{const C=-L,F=T;Zt(a,o0(m-T*q*.4,G,g-L*q*.4),o0(m+T*q*.6,G,g+L*q*.6),.014,.012,6);for(let V=0;V<W;V++){const $=V/(W-1),N=m+T*kt(-q*.38,q*.56,$),H=g+L*kt(-q*.38,q*.56,$),Z=kt(.44,.19,$);Zt(a,o0(N-C*Z,G,H-F*Z),o0(N+C*Z,G,H+F*Z),.009,.009,5)}};I(v+1.88,c,f,1.35,6),I(v+2.58,-f,c,1.05,5)}{const m=E1.ninetyMiles,g=m.ring,l=mn(m.top),c=Vn(g);Ho(e,e,g,c-.55,l,[],c),ba(s,g,c-.55,l,.14);const f=Dn(Gn(g),!0);for(let G=0;G<f.length;G++){const T=f[G],L=f[(G+1)%f.length];B0(e,T,L,.28,l,l,.08)}const v=g[0],i=g[1],w=i[0]-v[0],x=i[1]-v[1],y=Math.hypot(w,x),k=w/y,z=x/y,[S,u]=Ma(g);let M=x/y,P=-w/y;((v[0]+i[0])*.5-S)*M+((v[1]+i[1])*.5-u)*P<0&&(M=-M,P=-P);const A=E1.sign,E=v[0]+k*A.along,j=v[1]+z*A.along;Bs(t,o,"90miles",E,j,M,P,l-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let G=0;G+1<_.length;G++){const T=_[G],L=_[G+1],q=It(T[0],T[1]),W=It(L[0],L[1]),C=I[G];_0(e,T,L,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),B0(e,T,L,.32,q+C,W+C,.07),ko(s,T,L,.26,q-.55,q+C,W-.55,W+C);const F=L[0]-T[0],V=L[1]-T[1],$=Math.hypot(F,V),N=F/$,H=V/$,Z=H,ht=-N,gt=(T[0]+L[0])*.5,jt=(T[1]+L[1])*.5,Gt=(q+W)*.5;if(G===0){Ft(n,gt+Z*.132,jt+ht*.132,N,H,1.42,.045,Gt-.08,Gt+2.1);for(const Me of[-1,1])Ft(d,gt+N*(Me*.33)+Z*.15,jt+H*(Me*.33)+ht*.15,N,H,.62,.036,Gt-.02,Gt+2.04);Ft(e,gt+Z*.165,jt+ht*.165,N,H,1.56,.075,Gt+2.1,Gt+2.2);const yt=1.45,$t=.98,Bt=[gt-N*yt+Z*.14,jt-H*yt+ht*.14],ye=[gt+N*yt+Z*.14,jt+H*yt+ht*.14],Wt=[ye[0]+Z*$t,ye[1]+ht*$t],ie=[Bt[0]+Z*$t,Bt[1]+ht*$t];No(p,[Ye(Bt[0],Gt+2.38,Bt[1]),Ye(ye[0],Gt+2.38,ye[1]),Ye(Wt[0],Gt+2.04,Wt[1]),Ye(ie[0],Gt+2.04,ie[1])],.055),_0(p,ie,Wt,.035,Gt+1.88,Gt+2.04),Zt(n,o0(ie[0],Gt+2,ie[1]),o0(Wt[0],Gt+2,Wt[1]),.018,.018,6);for(const[Me,ee]of[[Bt,ie],[ye,Wt]])Zt(n,o0(Me[0],Gt+2.06,Me[1]),o0(ee[0],Gt+2,ee[1]),.014,.014,6),Zt(n,o0(Me[0],Gt+1.72,Me[1]),o0(ee[0],Gt+2,ee[1]),.012,.012,6)}else G===1&&(Ft(n,gt+Z*.132,jt+ht*.132,N,H,1.08,.05,Gt-.08,Gt+1.92),Ft(h,gt+Z*.15,jt+ht*.15,N,H,.98,.04,Gt-.02,Gt+1.88))}}{const m=E1.gardenWall,g=m.points;for(let l=0;l+1<g.length;l++){const c=g[l],f=g[l+1],v=It(c[0],c[1]),i=It(f[0],f[1]);_0(e,c,f,m.thickness,v-.45,v+m.height,i-.45,i+m.height,Math.min(v,i)),B0(e,c,f,m.thickness+.06,v+m.height,i+m.height,.07),ko(s,c,f,m.thickness,v-.45,v+m.height,i-.45,i+m.height)}for(const l of[g[0],g[g.length-1]]){const c=It(l[0],l[1]);Ft(e,l[0],l[1],1,0,.34,.34,c-.45,c+m.height+.12,c),Ft(r,l[0],l[1],1,0,.4,.4,c+m.height+.12,c+m.height+.18)}}}function lp(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.concrete),a=o(t.sandstone),d=o(t.base.ironGreen),h=o(t.base.ironBlack),p=o(t.base.painted);{const g=ws.eastTerrace,l=g.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(F/5));for(let $=0;$<V;$++){const N=[kt(W[0],C[0],$/V),kt(W[1],C[1],$/V)],H=[kt(W[0],C[0],($+1)/V),kt(W[1],C[1],($+1)/V)],Z=It(N[0],N[1]),ht=It(H[0],H[1]);_0(e,N,H,g.wallThickness,Z-.35,Z+g.wallHeight,ht-.35,ht+g.wallHeight,Math.min(Z,ht)),B0(r,N,H,g.wallThickness+.08,Z+g.wallHeight,ht+g.wallHeight,.07),ko(s,N,H,g.wallThickness,Z-.35,Z+g.wallHeight,ht-.35,ht+g.wallHeight)}}const f=Vn(l);Ho(n,n,l,f-.3,f+.14);const v=Hi.buildings.find(q=>q.id==="6465801UF1366N_part3"),i=l[3],w=l[4],y=(It(i[0],i[1])+It(w[0],w[1]))*.5+3.6;if(v){const q=Vn(v.ring);Ho(e,e,v.ring,q-.35,y,[],q),ba(s,v.ring,q-.35,y,.14)}const k=w[0]-i[0],z=w[1]-i[1],S=Math.hypot(k,z),u=k/S,M=z/S,P=-M,A=u,E=1.8,j=.2,_=[i[0]-u*.2,i[1]-M*.2],I=[w[0]+u*.2,w[1]+M*.2],G=[I[0]+P*E,I[1]+A*E],T=[_[0]+P*E,_[1]+A*E];No(s,[Ye(_[0],y,_[1]),Ye(T[0],y,T[1]),Ye(G[0],y,G[1]),Ye(I[0],y,I[1])],j);const L=y-j;for(let q=.9;q<=S-.5;q+=2.6){const W=[i[0]+u*q-P*.08,i[1]+M*q-A*.08],C=[i[0]+u*q+P*(E-.14),i[1]+M*q+A*(E-.14)];_0(s,W,C,.22,L-.34,L+.02,L-.22,L+.02)}}const m=Fn(34.65,-2.78);{const g=vi.points,l=[g[0],g[1],m],c=vi.thickness,f=(v,i,w,x,y,k,z)=>{const S=It(v[0],v[1])+.12,u=v[0]+x*(c*.5),M=v[1]+y*(c*.5);Ft(h,u+x*.012,M+y*.012,i,w,k+.08,.03,S-.04,S+z+.04),Ft(e,u+x*.04,M+y*.04,i,w,k+.22,.075,S+z+.03,S+z+.13);for(const P of[-1,1]){Ft(e,u+i*(P*(k*.5+.065))+x*.038,M+w*(P*(k*.5+.065))+y*.038,i,w,.09,.07,S-.04,S+z+.06);const A=u+i*(P*k*.25)+x*.025,E=M+w*(P*k*.25)+y*.025;Ft(p,A,E,i,w,k*.47,.035,S,S+z);for(const[j,_]of[[.14,z*.44],[z*.52,z-.14]])Ft(h,A+x*.018,E+y*.018,i,w,k*.34,.012,S+j,S+_),Ft(p,A+x*.022,E+y*.022,i,w,k*.3,.014,S+j+.025,S+_-.025)}Ft(h,u+x*.044,M+y*.044,i,w,.018,.012,S,S+z)};for(let v=0;v+1<l.length;v++){const i=l[v],w=l[v+1],x=w[0]-i[0],y=w[1]-i[1],k=Math.hypot(x,y),z=x/k,S=y/k,u=S,M=-z,P=Math.max(2,Math.round(k/4.2));for(let A=0;A<P;A++){const E=[kt(i[0],w[0],A/P),kt(i[1],w[1],A/P)],j=[kt(i[0],w[0],(A+1)/P),kt(i[1],w[1],(A+1)/P)],_=It((E[0]+j[0])*.5,(E[1]+j[1])*.5),I=v===1&&A===P-1?2.38:v===1?2.22:2.12,G=_+I,T=Math.min(It(E[0],E[1]),It(j[0],j[1]));_0(e,E,j,c,T-.45,G,T-.45,G,T),B0(e,E,j,c+.08,G,G,.08),ko(s,E,j,c,T-.45,G);const L=It(E[0],E[1]);Ft(e,E[0]+u*.09,E[1]+M*.09,z,S,.38,c+.2,L-.45,G+.1,L),Ft(e,E[0]+u*.09,E[1]+M*.09,z,S,.44,c+.26,G+.1,G+.16)}if(v===l.length-2){const A=It(w[0],w[1]),E=2.46;Ft(e,w[0]+u*.08,w[1]+M*.08,z,S,.46,c+.24,A-.45,A+E,A),Ft(e,w[0]+u*.08,w[1]+M*.08,z,S,.52,c+.3,A+E,A+E+.08,A);const j=[w[0]-u*4.2,w[1]-M*4.2],_=It(j[0],j[1]);_0(e,w,j,.28,A-.45,A+2.25,_-.45,_+2.25,Math.min(A,_)),B0(e,w,j,.34,A+2.25,_+2.25,.07),ko(s,w,j,.28,A-.45,A+2.25,_-.45,_+2.25)}v===1&&(f([kt(i[0],w[0],.72),kt(i[1],w[1],.72)],z,S,u,M,1.62,1.98),f([kt(i[0],w[0],.28),kt(i[1],w[1],.28)],z,S,u,M,1.5,1.88))}}{const g=Fn(35.65,-2.92),l=[m,g,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let v=0;v+1<l.length;v++){const i=l[v],w=l[v+1],x=It(i[0],i[1]),y=It(w[0],w[1]),k=Math.min(x,y);_0(a,i,w,.34,x-.4,x+c,y-.4,y+c,k),B0(n,i,w,.4,x+c,y+c,.06);const z=Math.hypot(w[0]-i[0],w[1]-i[1]),S=x+c+.06+f,u=y+c+.06+f,M=x+c+.14,P=y+c+.14;Zt(d,o0(i[0],S,i[1]),o0(w[0],u,w[1]),.022,.022,6),Zt(d,o0(i[0],M,i[1]),o0(w[0],P,w[1]),.018,.018,6);const A=Math.max(1,Math.round(z/2.2));for(let j=0;j<=A;j++){const _=j/A,I=kt(i[0],w[0],_),G=kt(i[1],w[1],_),T=kt(x+c+.04,y+c+.04,_),L=kt(S+.04,u+.04,_);Ft(d,I,G,1,0,.055,.055,T,L)}const E=Math.max(2,Math.floor(z/.15));for(let j=1;j<E;j++){const _=j/E,I=kt(i[0],w[0],_),G=kt(i[1],w[1],_),T=kt(M,P,_),L=kt(S,u,_);Zt(d,o0(I,T,G),o0(I,L,G),.01,.01,4)}}}}function hp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.concrete),d=o(t.greyBin),h=o(t.base.glass),p=o(t.base.timberDark),m=o(t.base.timber),g=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),v=o(t.base.lawn),i=Hi.buildings;for(const w of i){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Yf.has(w.id)||Xf.has(w.id))continue;const x=Gn(w.ring);if(x.length<3||Math.abs(Vo(x))<1)continue;const[y,k,z,S]=Oi(x),[u,M]=Ma(x),P=u>=-118&&z>=-118,A=u>=-136&&M<=-25;if(!P&&!A||y>44||S<-85||k>106)continue;const E=Vn(x),j=It(u,M),_=w.floors>=5,I=w.id==="6364501UF1366S_part5",G=w.id==="6365201UF1366N_part2",T=w.id==="6265501UF1366N_part4",L=w.id==="6265501UF1366N_part5",q=_?bo(w.floors,5,11)*3.05:T?3.45:w.floors===1?3.25:6.15,W=j+q,C=I||T||L,F=T||L||I||G||_,V=F?e:s;if(Ho(V,_?a:C?V:r,x,E-.45,W,w.holes??[],E),F&&ba(s,x,E-.45,W,.14),_){const $=Dn(x,!0);for(let N=0;N<$.length;N++){const H=$[N],Z=$[(N+1)%$.length];_0(e,H,Z,.34,W-.05,W+.7),B0(e,H,Z,.4,W+.7,W+.7,.07);const ht=Z[0]-H[0],gt=Z[1]-H[1],jt=Math.hypot(ht,gt);if(jt<4.5)continue;const Gt=ht/jt,yt=gt/jt,$t=gt/jt,Bt=-ht/jt,ye=Math.min(w.floors,10),Wt=1.25,ie=Math.max(2,Math.floor((jt-1.2)/3.8)),Me=(jt-1.2)/ie;for(let ee=1;ee<ye;ee++){const Ht=j+ee*3.05;Ft(e,(H[0]+Z[0])*.5+$t*(Wt*.5),(H[1]+Z[1])*.5+Bt*(Wt*.5),Gt,yt,jt-.5,Wt,Ht-.2,Ht+.04),Ft(a,(H[0]+Z[0])*.5+$t*(Wt*.5),(H[1]+Z[1])*.5+Bt*(Wt*.5),Gt,yt,jt-.65,Wt-.08,Ht-.23,Ht-.195);const je=H[0]+Gt*.45+$t*(Wt-.06),ae=H[1]+yt*.45+Bt*(Wt-.06),Kt=Z[0]-Gt*.45+$t*(Wt-.06),Ee=Z[1]-yt*.45+Bt*(Wt-.06);Zt(f,o0(je,Ht+1.04,ae),o0(Kt,Ht+1.04,Ee),.022,.022,5),Zt(f,o0(je,Ht+.12,ae),o0(Kt,Ht+.12,Ee),.015,.015,5);const qe=Math.max(4,Math.floor((jt-.9)/.55));for(let ve=0;ve<=qe;ve++){const se=ve/qe,Yt=kt(je,Kt,se),et=kt(ae,Ee,se);Zt(f,o0(Yt,Ht+.04,et),o0(Yt,Ht+1.04,et),.011,.011,4)}for(let ve=0;ve<=ie;ve++){const se=.6+ve*Me;if(Ft(e,H[0]+Gt*se+$t*(Wt*.48),H[1]+yt*se+Bt*(Wt*.48),Gt,yt,.18,Wt*.92,Ht+.04,Ht+2.86),ve<ie){const Yt=.6+(ve+.5)*Me,et=H[0]+Gt*Yt,zt=H[1]+yt*Yt,ut=Me*.72;Ft(a,et+$t*.016,zt+Bt*.016,Gt,yt,Me-.2,.032,Ht+.04,Ht+2.8),Ft(l,et+$t*.03,zt+Bt*.03,Gt,yt,ut,.036,Ht+.06,Ht+2.26),Ft(h,et+$t*.052,zt+Bt*.052,Gt,yt,ut-.08,.024,Ht+.1,Ht+2.22),Ft(p,et+$t*.066,zt+Bt*.066,Gt,yt,ut+.04,.045,Ht+2.2,Ht+2.27);for(const Et of[-.5,0,.5])Ft(p,et+Gt*(Et*ut)+$t*.066,zt+yt*(Et*ut)+Bt*.066,Gt,yt,.05,.045,Ht+.08,Ht+2.22)}}}}}else{const $=Dn(x,!0);if(C)for(let N=0;N<$.length;N++){const H=$[N],Z=$[(N+1)%$.length];_0(e,H,Z,.28,W-.05,W+.34),B0(e,H,Z,.34,W+.34,W+.34,.07)}else Jf(r,n,x,W,w.holes??[]);for(let N=0;N<$.length;N++){if(I&&(N===4||N===8||N===19)||G&&(N===0||N===6)||T||L)continue;const H=$[N],Z=$[(N+1)%$.length],ht=Z[0]-H[0],gt=Z[1]-H[1],jt=Math.hypot(ht,gt);if(jt<3.6)continue;const Gt=(H[0]+Z[0])*.5,yt=(H[1]+Z[1])*.5;if(Gt<-122||Gt>34||yt<-75||yt>92)continue;const $t=ht/jt,Bt=gt/jt,ye=gt/jt,Wt=-ht/jt,ie=It(Gt,yt),Me=Math.min(3,Math.max(1,Math.floor((jt-1.2)/3.4)));for(let ee=0;ee<Me;ee++){const Ht=(ee+.5)/Me,je=kt(H[0],Z[0],Ht),ae=kt(H[1],Z[1],Ht),Kt=It(je,ae);n2(t,o,je,ae,$t,Bt,ye,Wt,Kt+1.05,1.05,1.2,!0),w.floors>=2&&n2(t,o,je,ae,$t,Bt,ye,Wt,Kt+3.95,1.05,1.2,!0)}jt>5&&N===0&&xa(t.base.timberDark,t.base.ceramicWhite,o,H[0]+$t*.75,H[1]+Bt*.75,$t,Bt,ye,Wt,ie+1.55,.24,.18,.025)}if(T){const N=$[0],H=$[1],Z=H[0]-N[0],ht=H[1]-N[1],gt=Math.hypot(Z,ht)||1,jt=Z/gt,Gt=ht/gt,yt=ht/gt,$t=-Z/gt;{const Bt=kt(N[0],H[0],.84),ye=kt(N[1],H[1],.84),Wt=It(Bt,ye),ie=1.02,Me=2.08;Ft(l,Bt+yt*.02,ye+$t*.02,jt,Gt,ie+.08,.04,Wt-.05,Wt+Me+.04),Ft(m,Bt+yt*.036,ye+$t*.036,jt,Gt,ie,.04,Wt,Wt+Me);for(const ee of[-.46,0,.46])Ft(p,Bt+jt*(ee*ie)+yt*.056,ye+Gt*(ee*ie)+$t*.056,jt,Gt,.045,.018,Wt+.02,Wt+Me-.02);Ft(f,Bt-jt*.36+yt*.068,ye-Gt*.36+$t*.068,jt,Gt,.03,.035,Wt+.98,Wt+1.12),xa(t.base.ironBlack,t.base.ceramicWhite,o,Bt-jt*.72,ye-Gt*.72,jt,Gt,yt,$t,Wt+1.56,.22,.16,.02),Ft(l,Bt-jt*.72+yt*.08,ye-Gt*.72+$t*.08,jt,Gt,.14,.14,Wt+1.78,Wt+2.04)}{const Bt=kt(N[0],H[0],.48),ye=kt(N[1],H[1],.48);Ca(t,o,Bt,ye,jt,Gt,yt,$t,It(Bt,ye)+1.02,1.56,1.16,.16);const Wt=kt(N[0],H[0],.16),ie=kt(N[1],H[1],.16);Ca(t,o,Wt,ie,jt,Gt,yt,$t,It(Wt,ie)+1.04,.9,1.08,.24)}{const Bt=kt(N[0],H[0],.52)-yt*1.4,ye=kt(N[1],H[1],.52)-$t*1.4,Wt=2.45;Ft(e,Bt,ye,jt,Gt,3.6,3.2,W-.1,W+Wt,j),Ft(s,Bt,ye,jt,Gt,3.3,2.9,W-.1,W+Wt-.08,j),Ft(e,Bt,ye,jt,Gt,3.74,3.34,W+Wt,W+Wt+.07,j),Ca(t,o,Bt+yt*1.6,ye+$t*1.6,jt,Gt,yt,$t,W+.72,.78,1.02,.32)}if($.length>=8){const Bt=$[7],ye=$[0],Wt=ye[0]-Bt[0],ie=ye[1]-Bt[1],Me=Math.hypot(Wt,ie)||1,ee=Wt/Me,Ht=ie/Me,je=ie/Me,ae=-Wt/Me,Kt=(Bt[0]+ye[0])*.5,Ee=(Bt[1]+ye[1])*.5;Ca(t,o,Kt,Ee,ee,Ht,je,ae,It(Kt,Ee)+1.05,1.15,1.12,.22)}}if(L)for(let N=0;N<$.length;N++){const H=$[N],Z=$[(N+1)%$.length],ht=Z[0]-H[0],gt=Z[1]-H[1],jt=Math.hypot(ht,gt);if(jt<3)continue;const Gt=ht/jt,yt=gt/jt,$t=gt/jt,Bt=-ht/jt;if($t<.25&&Bt>-.25)continue;const ye=(H[0]+Z[0])*.5,Wt=(H[1]+Z[1])*.5,ie=It(ye,Wt);Ca(t,o,ye,Wt,Gt,yt,$t,Bt,ie+3.85,1.05,1.18,.24)}if(G){const N=va.southGableWall,[H,Z]=N.wallStart,[ht,gt]=N.wallEnd,jt=ht-H,Gt=gt-Z,yt=Math.hypot(jt,Gt)||1,$t=jt/yt,Bt=Gt/yt,ye=Gt/yt,Wt=-jt/yt,ie=-ye,Me=-Wt,ee=o(t.base.painted),Ht=N.window,je=kt(H,ht,Ht.t),ae=kt(Z,gt,Ht.t),Kt=It(je,ae),Ee=Ht.width*.5,qe=Kt+Ht.sillHeight,ve=Kt+Ht.springHeight,se=Ht.archTopHeight-Ht.springHeight,Yt=10;for(let ut=0;ut<Yt;ut++){const Et=-Ee+Ht.width*ut/Yt,Ct=-Ee+Ht.width*(ut+1)/Yt,Lt=(Et+Ct)*.5,Vt=Ct-Et+.004,Xt=Lt/Ee,oe=ve+se*Math.sqrt(Math.max(0,1-Xt*Xt));Ft(h,je+$t*Lt+ye*.015,ae+Bt*Lt+Wt*.015,$t,Bt,Vt,.03,qe+.01,oe);const re=Ee+.07,te=Lt/re,ue=ve+(se+.08)*Math.sqrt(Math.max(0,1-te*te));Ft(e,je+$t*Lt+ye*.025,ae+Bt*Lt+Wt*.025,$t,Bt,Vt+.012,.05,oe,ue)}Ft(e,je+ye*.045,ae+Wt*.045,$t,Bt,Ht.width+.14,.09,qe-.05,qe+.01);const et=Ht.grilleDepth,zt=ve+.04;for(let ut=0;ut<Ht.verticalBars;ut++){const Et=kt(-Ee,Ee,ut/(Ht.verticalBars-1)),Ct=je+$t*Et+ye*et,Lt=ae+Bt*Et+Wt*et;Zt(l,o0(Ct,qe+.01,Lt),o0(Ct,zt,Lt),.01,.01,6)}for(let ut=0;ut<Ht.horizontalBars;ut++){const Et=kt(qe+.06,zt-.06,ut/(Ht.horizontalBars-1));Zt(l,o0(je-$t*(Ee+.015)+ye*et,Et,ae-Bt*(Ee+.015)+Wt*et),o0(je+$t*(Ee+.015)+ye*et,Et,ae+Bt*(Ee+.015)+Wt*et),.011,.011,6)}for(const ut of[-1,1])for(const Et of[qe+.12,zt-.1]){const Ct=je+$t*(ut*Ee),Lt=ae+Bt*(ut*Ee);Zt(l,o0(Ct,Et,Lt),o0(Ct+ye*et,Et,Lt+Wt*et),.009,.009,5)}{const ut=kt(H,ht,.91),Et=kt(Z,gt,.91),Ct=It(ut,Et),Lt=Ct+.44,Vt=Ct+1.04;Ft(ee,ut+ye*.011,Et+Wt*.011,$t,Bt,.44,.022,Lt-.01,Vt+.01),Ft(l,ut+ye*.014,Et+Wt*.014,$t,Bt,.38,.024,Lt+.025,Vt-.025),Ft(ee,ut+ye*.018,Et+Wt*.018,$t,Bt,.35,.028,Lt+.038,Vt-.038),Ft(f,ut-$t*.12+ye*.033,Et-Bt*.12+Wt*.033,$t,Bt,.03,.01,(Lt+Vt)*.5-.028,(Lt+Vt)*.5+.028)}{const ut=N.downpipe,Et=kt(H,ht,ut.t)+ye*ut.offsetFromWall,Ct=kt(Z,gt,ut.t)+Wt*ut.offsetFromWall,Lt=It(Et,Ct);Zt(ee,o0(Et,Lt+ut.bottomHeight,Ct),o0(Et,Lt+ut.topHeight,Ct),ut.radius,ut.radius,10),Zt(ee,o0(Et,Lt+ut.topHeight-.1,Ct),o0(Et,Lt+ut.topHeight+.02,Ct),ut.radius*1.15,ut.radius*1.55,10);for(const Vt of[.14,.52,.88]){const Xt=Lt+kt(ut.bottomHeight,ut.topHeight,Vt);Zt(ee,o0(Et,Xt-.015,Ct),o0(Et,Xt+.015,Ct),ut.radius*1.18,ut.radius*1.18,10)}}for(let Et=0;Et<6;Et++){const Ct=[kt(H,ht,Et/6)+ye*.015,kt(Z,gt,Et/6)+Wt*.015],Lt=[kt(H,ht,(Et+1)/6)+ye*.015,kt(Z,gt,(Et+1)/6)+Wt*.015],Vt=It(Ct[0],Ct[1]),Xt=It(Lt[0],Lt[1]);_0(d,Ct,Lt,.03,Vt-.06,Vt+.14,Xt-.06,Xt+.14,Math.min(Vt,Xt))}{const ut=[H+ie*.14,Z+Me*.14],Et=[ht+ie*.14,gt+Me*.14];B0(e,ut,Et,.34,W+.06,W+.06,.14);const Ct=Math.floor((yt-.6)/.22);for(let Lt=0;Lt<=Ct;Lt++){const Vt=.04+.92*(Lt/Math.max(1,Ct)),Xt=kt(H,ht,Vt),oe=kt(Z,gt,Vt);Zt(n,o0(Xt+ie*.24,W+.14,oe+Me*.24),o0(Xt+ie*.95,W+.34,oe+Me*.95),.085,.08,6)}}{const ut=kt(H,ht,.56)+ie*1.15,Et=kt(Z,gt,.56)+Me*1.15,Ct=W-.05,Lt=W+1.08;Ft(e,ut,Et,$t,Bt,1.18,.64,Ct,Lt,j),Ft(s,ut,Et,$t,Bt,.9,.36,Ct,Lt-.08,j),Ft(e,ut,Et,$t,Bt,1.24,.7,Lt-.08,Lt+.04,j);const Vt=Lt+.04,Xt=Vt+.36,oe=.44,re=.52;Ft(l,ut,Et,$t,Bt,oe*.62,re*.78,Vt,Vt+.22);const te=6;for(let ue=0;ue<te;ue++){const he=ue/te,Xe=(ue+1)/te,xe=(he+Xe)*.5,Jt=oe*(1-xe*.85),Re=kt(Vt,Xt,he),e0=kt(Vt,Xt,Xe)+.015;for(const Qe of[-1,1]){const v0=Qe*(Jt*.5);Ft(n,ut+$t*v0,Et+Bt*v0,$t,Bt,.075,re,Re,e0)}}Zt(n,o0(ut-ie*(re*.52),Xt+.02,Et-Me*(re*.52)),o0(ut+ie*(re*.52),Xt+.02,Et+Me*(re*.52)),.055,.055,6)}{const ut=P0(136.15,-1.9),Et=P0(139.55,-1.9),Ct=P0(136.15,-4.1),Lt=P0(139.55,-4.1),Vt=.44,Xt=It(ut[0],ut[1]),oe=It(Et[0],Et[1]),re=It(Ct[0],Ct[1]);_0(e,ut,Et,.28,Xt-.35,Xt+Vt,oe-.35,oe+Vt,Math.min(Xt,oe)),B0(e,ut,Et,.34,Xt+Vt,oe+Vt,.055),ko(s,ut,Et,.28,Xt-.35,Xt+Vt,oe-.35,oe+Vt),_0(e,ut,Ct,.28,Xt-.35,Xt+Vt,re-.35,re+Vt,Math.min(Xt,re)),B0(e,ut,Ct,.34,Xt+Vt,re+Vt,.055),ko(s,ut,Ct,.28,Xt-.35,Xt+Vt,re-.35,re+Vt);const te=Math.min(Xt,oe,re)+Vt-.04;Ho(v,v,[ut,Et,Lt,Ct],te-.35,te);const[ue,he]=va.junctionLantern.at,Xe=It(ue,he);Ft(e,ue,he,$t,Bt,.54,.54,Xe-.3,Xe+Vt+.02,Xe),Ft(c,ue,he,$t,Bt,.28,.28,Xe+Vt+.01,Xe+Vt+.06);for(const xe of[-.1,.1])for(const Jt of[-.1,.1]){const Re=ue+$t*xe-Bt*Jt,e0=he+Bt*xe+$t*Jt;Zt(f,o0(Re,Xe+Vt+.05,e0),o0(Re,Xe+Vt+.085,e0),.013,.013,6)}}}}}{const w=[-62.95,53.61],x=[-49.77,45.71],y=x[0]-w[0],k=x[1]-w[1],z=Math.hypot(y,k),S=y/z,u=k/z,M=u,P=-S,A=kt(w[0],x[0],.72),E=kt(w[1],x[1],.72),j=It(A,E),_=2.6,I=.55,G=j+2.05,T=.98;for(const Wt of[-1,1]){const ie=A+S*(Wt*(T+.24))+M*(I*.5),Me=E+u*(Wt*(T+.24))+P*(I*.5);Ft(e,ie,Me,S,u,.48,I,j-.3,j+3.2,j)}const L=10;for(let Wt=0;Wt<L;Wt++){const ie=kt(-T,T,Wt/L),Me=kt(-T,T,(Wt+1)/L),ee=(ie+Me)*.5,Ht=G+Math.sqrt(Math.max(0,T*T-ee*ee));Ft(e,A+S*ee+M*(I*.5),E+u*ee+P*(I*.5),S,u,Me-ie+.02,I,Ht,j+3.2,j)}Ft(e,A+M*(I*.52),E+P*(I*.52),S,u,_+.14,I+.1,j+3.18,j+3.3,j),Ft(h,A+M*.06,E+P*.06,S,u,1.72,.05,j+.04,j+2.38),Ft(p,A+M*.09,E+P*.09,S,u,.07,.06,j+.04,j+2.38),Ft(p,A+M*.09,E+P*.09,S,u,1.8,.06,j+2.36,j+2.44);for(const Wt of[-1,1])Ft(p,A+S*(Wt*.88)+M*.09,E+u*(Wt*.88)+P*.09,S,u,.07,.06,j+.04,j+2.38);const q=kt(w[0],x[0],.48),W=kt(w[1],x[1],.48),C=It(q,W);Bs(t,o,"oficinas-board",q,W,M,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Wt,ie,Me,ee]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ht=kt(w[0],x[0],Wt),je=kt(w[1],x[1],Wt),ae=It(Ht,je);Ft(h,Ht+M*.03,je+P*.03,S,u,ie-.14,.04,ae+Me+.06,ae+ee-.06),Ft(p,Ht+M*.05,je+P*.05,S,u,ie,.06,ae+ee-.08,ae+ee),Ft(p,Ht+M*.05,je+P*.05,S,u,ie,.06,ae+Me,ae+Me+.08);for(const Kt of[-1,1])Ft(p,Ht+S*(Kt*(ie*.5-.04))+M*.05,je+u*(Kt*(ie*.5-.04))+P*.05,S,u,.08,.06,ae+Me,ae+ee);Ft(e,Ht+M*.16,je+P*.16,S,u,ie+.36,.26,ae+ee+.04,ae+ee+.16,ae)}const F=[-49.37,46.04],V=[-45.29,43.53],$=V[0]-F[0],N=V[1]-F[1],H=Math.hypot($,N),Z=$/H,ht=N/H,gt=ht,jt=-Z,Gt=kt(F[0],V[0],.5),yt=kt(F[1],V[1],.5),$t=It(Gt,yt);Ft(h,Gt+gt*.04,yt+jt*.04,Z,ht,1.45,.05,$t+.05,$t+2.25),Ft(p,Gt+gt*.06,yt+jt*.06,Z,ht,1.55,.06,$t+2.22,$t+2.3),Ft(p,Gt+gt*.06,yt+jt*.06,Z,ht,.07,.06,$t+.05,$t+2.25),Bs(t,o,"comunidad",Gt,yt,gt,jt,$t+2.86,2.45,.56,.03,t.base.timberDark,.02);const Bt=-47.6,ye=35.8;tp(t,o,Bt,ye,-.45,-.89,It(Bt,ye)+.04)}{const w=cs.frame.origin,x=cs.frame.toward,y=a0(w,[x[0]-w[0],x[1]-w[1]]),k=(_,I)=>pt(y,_,-I),z=y.ax,S=y.az,u=.62,M=1.05,P=cs.wall.thickness,A=cs.wall.pierWidth,E=(_,I)=>{const[G,T]=k(_,I),L=It(G,T);Ft(s,G,T,z,S,A,A,L-.28,L+M,L),Ft(s,G,T,z,S,A+.06,A+.06,L+M,L+M+.05)},j=(_,I,G,T,L,q)=>{const W=k(_,I),C=k(G,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=It(W[0],W[1]),V=It(C[0],C[1]);_0(s,W,C,q,F-.28,F+L,V-.28,V+L,Math.min(F,V)),B0(s,W,C,q+.05,F+L,V+L,.05)};for(const _ of cs.patios){const I=_.kind==="verge",G=I?cs.wall.vergeHeight:u,T=I?cs.wall.vergeThickness:P,L="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(L){const[q,W]=L;q-_.s0>.35&&j(_.s0,_.oFront,q-A*.4,_.oFront,G,T),_.s1-W>.35&&j(W+A*.4,_.oFront,_.s1,_.oFront,G,T),E(q,_.oFront),E(W,_.oFront);const C=k(q+A*.45,_.oFront),F=k(W-A*.45,_.oFront),V=Math.min(It(C[0],C[1]),It(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){_0(p,C,F,.045,V+.22,V+.29),_0(p,C,F,.045,V+.78,V+.85);const N=7;for(let H=0;H<N;H++){const Z=(H+.5)/N,ht=kt(C[0],F[0],Z),gt=kt(C[1],F[1],Z);Ft(m,ht,gt,z,S,.065,.032,V+.06,V+.96)}}}else j(_.s0,_.oFront,_.s1,_.oFront,G,T);if(I||(E(_.s0,_.oFront),E(_.s1,_.oFront)),_.northWall&&j(_.s0,_.oFront,_.s0,_.oBack,u+.25,P),_.southWall&&j(_.s1,_.oFront,_.s1,_.oBack,u+.25,P),_.bench&&L){const q=L[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[W,C]=k(q,_.oFront-.55),F=It(W,C);Ft(s,W,C,z,S,1.15,.42,F-.22,F+.46,F),Ft(g,W,C,z,S,1.18,.44,F+.46,F+.5)}}}}function dp(t,o){const e=o(Zf());np(t,o,e),op(t,o),sp(t,o,e),ap(t,o,e),rp(t,o,e),cp(t,o,e),ip(t,o,e),lp(t,o,e),hp(t,o,e)}const Th=()=>$e({key:"e1-clay",surface:N2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec2 p=cervantesPosition(wp.xz);
  bool east=p.x>=96.6;
  vec2 grid=vec2(p.x-(east?96.6:93.6),p.y+(east?.2:.02));
  float fw=clamp(pfwidth(grid),.0004,.06);
  Tile t=tileLattice(grid,vec2(.4),0.);
  float noise=vnoise2(p*154.);
  float cut=(.318-abs(t.local.x)-abs(t.local.y))*.7071;
  float edge=east ? (cut<0.?-cut:min(cut,t.edge)) : t.edge;
  float id=hash21(t.id);
  vec3 clay=mix(vec3(.39,.151,.077),vec3(.62,.321,.19),id);
  if(east && cut<0.) clay=vec3(.43,.225,.137);
  float face=smoothstep(.004-fw*.45,.008+fw*.45,edge+.004*(noise-.5));
  float grain=fbm2(p*6.+id);
  clay*=.74+.36*grain+.19*noise;
  vec3 mortar=vec3(.37,.329,.276)*(.65+.66*noise);
  s.albedo=mix(mortar,clay,face);
  float band=min(abs(p.x-93.6),abs(p.x-96.6));
  if(band<.058 || p.x<93.6 && abs(p.y)>.825 ||
     p.x<93.6 && p.x>91.2 && abs(p.y+.02)<.018 ||
     abs(p.x-71.7)<.105) {
    s.albedo=vec3(.46,.426,.368)*(.59+.83*vnoise2(p*235.));
    face=0.;
  }
  s.height=face*.003+noise*.001;
  s.rough=.91-.21*face;
  return s;
}`});function Ps(t,o,e,s,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,s,r):t.quad(o,r,s,e)}function oc(t,o,e,s,r,n,a,d,h){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,s,r,n,a,d,h):t.quadUV(o,r,s,e,n,h,d,a)}function ma(t,o,e,s,r,n,a,d,h,p){const m=s1(o,e,r);m[0]*p[0]+m[1]*p[1]+m[2]*p[2]>=0?t.quadUV(o,e,s,r,n,a,d,h):t.quadUV(o,r,s,e,n,h,d,a)}function Z0(t,o,e,s){const[r,n,a,d]=o,p=(n[2]-r[2])*(d[0]-r[0])-(n[0]-r[0])*(d[2]-r[2])>=0?[r,n,a,d]:[r,d,a,n],m=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),g=s!==void 0?Math.min(s,m-.02):void 0;No(t,p,Math.max(.02,e),g)}function ji(t,o,e,s,r,n,a){const d=(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2]);if(Math.abs(d)<1e-8)return;const[h,p,m,g,l,c]=d>0?[o,e,s,r,n,a]:[o,s,e,r,a,n],f=s1(h,p,m),v=t.vertex(h,f,g[0],g[1]),i=t.vertex(p,f,l[0],l[1]),w=t.vertex(m,f,c[0],c[1]);t.tri(v,i,w)}function wr(t,o,e,s){if(t.length<3)return[];const r=[],n=a=>s?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const d=t[a],h=t[(a+t.length-1)%t.length],p=n(d),m=n(h);if(p!==m){const g=d[o]-h[o],l=Math.abs(g)>1e-12?(e-h[o])/g:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=h[c]+l*(d[c]-h[c]),r.push(f)}p&&r.push(d)}return r}function _o(t,o,e,s,r=[],n=(a,d)=>[a,d]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],d=a(o);if(d.length<3)return;const h=r.map(a).filter(v=>v.length>=3),p=[...d,...h.flat()],m=Xs.triangulateShape(d.map(([v,i])=>new W0(v,i)),h.map(v=>v.map(([i,w])=>new W0(i,w)))),[g,l]=Oi(d),c=Math.floor(g/e)*e,f=Math.floor(l/e)*e;for(const[v,i,w]of m){const x=[p[v],p[i],p[w]],y=Math.min(x[0][0],x[1][0],x[2][0]),k=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),S=Math.max(x[0][1],x[1][1],x[2][1]),u=Math.floor((y-c)/e),M=Math.floor((k-c)/e),P=Math.floor((z-f)/e),A=Math.floor((S-f)/e);for(let E=u;E<=M;E++){const j=c+E*e,_=j+e;let I=wr(x,0,j,!0);if(I=wr(I,0,_,!1),!(I.length<3))for(let G=P;G<=A;G++){const T=f+G*e,L=T+e;let q=wr(I,1,T,!0);if(q=wr(q,1,L,!1),q.length<3)continue;const W=[q[0][0],s(q[0][0],q[0][1]),q[0][1]],C=n(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const V=q[F],$=q[F+1],N=[V[0],s(V[0],V[1]),V[1]],H=[$[0],s($[0],$[1]),$[1]];ji(t,W,N,H,C,n(V[0],V[1]),n($[0],$[1]))}}}}}function Eo(t,o,e,s,r,n,a,d,h,p){const m=Math.max(1,Math.ceil(Math.abs(s-e)/a)),g=Math.max(1,Math.ceil(Math.abs(n-r)/d));for(let l=0;l<m;l++){const c=kt(e,s,l/m),f=kt(e,s,(l+1)/m);for(let v=0;v<g;v++){const i=kt(r,n,v/g),w=kt(r,n,(v+1)/g),[x,y]=pt(o,c,i),[k,z]=pt(o,c,w),[S,u]=pt(o,f,w),[M,P]=pt(o,f,i),A=[x,h(x,y),y],E=[k,h(k,z),z],j=[S,h(S,u),u],_=[M,h(M,P),P],I=p?p(c,i,x,y):[c,i],G=p?p(c,w,k,z):[c,w],T=p?p(f,w,S,u):[f,w],L=p?p(f,i,M,P):[f,i];oc(t,A,E,j,_,I,G,T,L)}}}function O1(t,o,e=!1){const s=[],r=e?t.length:t.length-1;let n=0;for(let a=0;a<r;a++){const d=t[a],h=t[(a+1)%t.length],p=Math.hypot(h[0]-d[0],h[1]-d[1]);if(p<1e-5)continue;const m=Math.max(1,Math.ceil(p/o));for(let g=0;g<m;g++){const l=g/m;s.push({p:[kt(d[0],h[0],l),kt(d[1],h[1],l)],s:n+p*l})}n+=p}return!e&&t.length>0&&s.push({p:t[t.length-1],s:n}),s}function yc(t,o){const e=t.length,s=[];for(let r=0;r<e;r++){const n=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],d=t[o?(r+1)%e:Math.min(e-1,r+1)];let h=a[0]-n[0],p=a[1]-n[1];const m=Math.hypot(h,p);m>1e-6&&(h/=m,p/=m);let g=d[0]-a[0],l=d[1]-a[1];const c=Math.hypot(g,l);c>1e-6&&(g/=c,l/=c);let f=m>1e-6&&c>1e-6?h+g:c>1e-6?g:h,v=m>1e-6&&c>1e-6?p+l:c>1e-6?l:p;const i=Math.hypot(f,v)||1;f/=i,v/=i;const w=-v,x=f;let y=1;if(m>1e-6&&c>1e-6){const k=-p,z=h,S=w*k+x*z;y=S>.35?bo(1/S,1,1.4):1.4}s.push({nx:w,nz:x,scale:y})}return s}function r2(t,o,e,s,r,n,a,d=0,h){const p=O1(o,r,!1);if(p.length<2)return;const m=yc(p.map(c=>c.p),!1),g=[];for(let c=0;c<=n;c++)g.push(kt(-e,s,c/n));const l=p.map((c,f)=>{const v=m[f];return g.map(i=>{const w=c.p[0]+v.nx*i*v.scale,x=c.p[1]+v.nz*i*v.scale;return[w,a(w,x),x]})});for(let c=0;c+1<l.length;c++){const f=p[c].s,v=p[c+1].s;for(let i=0;i<n;i++){const w=g[i],x=g[i+1];oc(t,l[c][i],l[c][i+1],l[c+1][i+1],l[c+1][i],[f,w],[f,x],[v,x],[v,w])}if(d>0){const i=h??t,w=l[c][0],x=l[c+1][0],y=m[c],k=[-y.nx,0,-y.nz];ma(i,[w[0],w[1]-d,w[2]],[x[0],x[1]-d,x[2]],x,w,[f,0],[v,0],[v,d],[f,d],k);const z=l[c][n],S=l[c+1][n],u=[y.nx,0,y.nz];ma(i,[z[0],z[1]-d,z[2]],[S[0],S[1]-d,S[2]],S,z,[f,0],[v,0],[v,d],[f,d],u)}}}function jh(t,o){const e=o.length;if(e<3)return;const s=o.map(({left:r,right:n,base:a,top:d})=>{const h=Math.max(d,a+.04);return[[r[0],a,r[1]],[r[0],h,r[1]],[n[0],h,n[1]],[n[0],a,n[1]]]});for(let r=0;r<e;r++){const n=s[r],a=s[(r+1)%e];for(let d=0;d<4;d++){const h=(d+1)%4;t.quad(n[d],n[h],a[h],a[d])}}}function Mn(t,o,e,s,r,n,a,d=.85){const h=O1(o,d,a);if(h.length<(a?3:2))return;const p=h.map(c=>c.p),m=yc(p,a),g=e*.5,l=p.map((c,f)=>{const v=m[f],i=v.nx*g*v.scale,w=v.nz*g*v.scale,x=[c[0]-i,c[1]-w],y=[c[0]+i,c[1]+w],k=n(x[0],x[1]),z=n(y[0],y[1]),S=Math.min(k,z)-r,u=Math.max(Math.max(k,z)+s,S+.04);return{left:x,right:y,base:S,top:u}});a?jh(t,l):za(t,l)}function c2(t,o,e,s,r,n){for(let a=0;a<n;a++){const d=a/n*Math.PI*2,h=(a+1)/n*Math.PI*2,p=Math.cos(d),m=Math.sin(d),g=Math.cos(h),l=Math.sin(h);for(let c=0;c+1<r.length;c++){const[f,v]=r[c],[i,w]=r[c+1];if(Math.hypot(i-f,w-v)<1e-5)continue;const x=[o+f*p,e+v,s+f*m],y=[o+i*p,e+w,s+i*m],k=[o+i*g,e+w,s+i*l],z=[o+f*g,e+v,s+f*l];if(f<1e-5&&i>1e-5){const S=s1(x,k,y),u=t.vertex(x,S,0,v),M=t.vertex(k,S,h*i,w),P=t.vertex(y,S,d*i,w);t.tri(u,M,P)}else if(i<1e-5&&f>1e-5){const S=s1(x,y,z),u=t.vertex(x,S,d*f,v),M=t.vertex(y,S,0,w),P=t.vertex(z,S,h*f,v);t.tri(u,M,P)}else t.quadUV(x,y,k,z,[d*f,v],[d*i,w],[h*i,w],[h*f,v])}}}function i2(t,o,e,s,r,n){const a=[0,1,0],d=t.vertex([o,e,s],a,o,s),h=t.vertexCount;for(let p=0;p<n;p++){const m=p/n*Math.PI*2,g=o+Math.cos(m)*r,l=s+Math.sin(m)*r;t.vertex([g,e,l],a,g,l)}for(let p=0;p<n;p++){const m=(p+1)%n;t.tri(d,h+m,h+p)}}function Do(t){const o=T2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ei(t,o){const e=Vo(t)<0,s=yc(t,!0),r=e?-1:1;return t.map((n,a)=>[n[0]+s[a].nx*o*r*s[a].scale,n[1]+s[a].nz*o*r*s[a].scale])}function Rn(t,o,e,s,r){const n=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(n.length<3)return;const a=Vo(n)<0,d=O1(n,e,!0),h=d.length;for(let p=0;p<h;p++){const m=d[p].p,g=d[(p+1)%h].p,l=g[0]-m[0],c=g[1]-m[1],f=Math.hypot(l,c);if(f<1e-5)continue;const v=a?1:-1,i=[-c/f*v,0,l/f*v],w=s(m[0],m[1]),x=s(g[0],g[1]),y=d[p].s,k=p+1<h?d[p+1].s:y+f;ma(t,[m[0],w-r,m[1]],[g[0],x-r,g[1]],[g[0],x,g[1]],[m[0],w,m[1]],[y,0],[k,0],[k,r],[y,r],i)}}function fp(t,o,e){if(C0(t,o,e))return 0;let s=1/0;const r=e.length;for(let n=0;n<r;n++){const a=e[n],d=e[(n+1)%r];s=Math.min(s,Os(t,o,a[0],a[1],d[0],d[1]))}return s}function pp(t){const[o,e]=ms(t,0),s=Hs.cx,r=Hs.cz;for(let n=0;n+1<Ns.length;n++){const[a,d]=Ns[n],[h,p]=Ns[n+1],m=h-a,g=p-d,l=s*g-r*m;if(Math.abs(l)<1e-9)continue;const c=((a-o)*g-(d-e)*m)/l,f=((a-o)*r-(d-e)*s)/l;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function up(t,o,e){const s=Th(),r=B1.every(([n,a])=>Number.isFinite(n)&&Number.isFinite(a))?B1:is.centreRowPalms.items.map(n=>n.at);{const n=o(s),a=o(t.base.junctionStone),d=o(t.base.ironBlack),h=o(t.concrete),p=o(t.base.lawn),m=y=>y<=134.58?-.95:y<=135.8?kt(-.95,-2.18,ns(134.58,135.8,y)):y<=140.1?-2.18:kt(-2.18,-2.02,ns(140.1,140.5,y)),g=y=>y<=134?.95:y<=135.8?kt(.95,2.02,ns(134,135.8,y)):y<=140.1?2.02:kt(2.02,1.9,ns(140.1,140.5,y)),l=y=>kt(0,.006,ns(123,124.2,y)),c=(y,k,z=0)=>{const[S,u]=P0(y,k);return[S,It(S,u)+z,u]},f=[],v=(y,k,z)=>{const S=Math.max(1,Math.ceil((k-y)/z));for(let u=0;u<S;u++)f.push(kt(y,k,u/S))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),f.push(140.5);for(let y=0;y+1<f.length;y++){const k=f[y],z=f[y+1],S=m(k),u=g(k),M=m(z),P=g(z),A=l(k),E=l(z),j=[S,S*.5,0,u*.5,u],_=[M,M*.5,0,P*.5,P];for(let q=0;q<4;q++)Ps(n,c(k,j[q],A),c(k,j[q+1],A),c(z,_[q+1],E),c(z,_[q],E));const I=c(k,S,A),G=c(z,M,E),T=c(k,u,A),L=c(z,P,E);n.quad([G[0],G[1]-.45,G[2]],[I[0],I[1]-.45,I[2]],I,G),n.quad([T[0],T[1]-.45,T[2]],[L[0],L[1]-.45,L[2]],L,T)}{const k=l(140.5),z=c(140.5,m(140.5),k),S=c(140.5,g(140.5),k);n.quad([S[0],S[1]-.45,S[2]],[z[0],z[1]-.45,z[2]],z,S)}const i=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const y of i)for(let k=0;k<y.segs;k++){const z=kt(y.o0,y.o1,k/y.segs),S=kt(y.o0,y.o1,(k+1)/y.segs);Z0(a,[c(y.s0,z,.011),c(y.s0,S,.011),c(y.s1,S,.011),c(y.s1,z,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const y of w){const k=y.ls*.5,z=y.lo*.5;Z0(d,[c(y.s-k,y.o-z,.012),c(y.s-k,y.o+z,.012),c(y.s+k,y.o+z,.012),c(y.s+k,y.o-z,.012)],.03);const S=k-.035,u=z-.035,M=y.kind==="concrete"?h:d,P=y.kind==="concrete"?.015:.014;Z0(M,[c(y.s-S,y.o-u,P),c(y.s-S,y.o+u,P),c(y.s+S,y.o+u,P),c(y.s+S,y.o-u,P)],.025)}const x=(y,k,z,S,u,M)=>{for(let P=0;P<u;P++){const A=kt(y,k,P/u),E=kt(y,k,(P+1)/u);for(let j=0;j<M;j++){const _=kt(z,S,j/M),I=kt(z,S,(j+1)/M);Ps(p,c(A,_,.004),c(A,I,.004),c(E,I,.004),c(E,_,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const n=o(s),a=o(t.base.painted),d=o(t.base.junctionStone),h=o(t.base.lawn),p=o(t.plaster);r2(n,Ns,.95,.95,1,2,(x,y)=>It(x,y)+.003,.45,p);for(const x of Kd.flights){if(x.id==="picasso-path-cervantes-steps")continue;const y=x.foot,k=x.toward,z=a0(y,[k[0]-y[0],k[1]-y[1]]),S=0,u=x.risers,[M,P]=pt(z,S,0),[A,E]=pt(z,x.end,0),j=It(M,P),_=It(A,E),I=Math.max(.05,_-j),G=Math.min(j,_)-.25,T=-.95,L=x.across[1],q=(N,H,Z)=>{const[ht,gt]=pt(z,N,H);return[ht,Z,gt]};if(u[0]>S+.02){const N=j+.006;Z0(n,[q(S,T,N),q(S,L,N),q(u[0],L,N),q(u[0],T,N)],.032,N-.032),Z0(a,[q(S,T,N-.032),q(S,L,N-.032),q(u[0],L,N-.032),q(u[0],T,N-.032)],.1,G)}u.forEach((N,H)=>{const Z=H+1<u.length?u[H+1]:x.end,[ht,gt]=pt(z,Z,(T+L)*.5),jt=j+I*(H+1)/u.length+.008,Gt=H+1===u.length?_+.008:Math.max(jt,It(ht,gt)+.008),yt=Gt-.032;Z0(a,[q(N,T,yt),q(N,L,yt),q(Z,L,yt),q(Z,T,yt)],.1,G);const $t=Math.min(N+.085,Z);Z0(d,[q(N,T,Gt),q(N,L,Gt),q($t,L,Gt),q($t,T,Gt)],.032,yt),Z>$t+.005&&Z0(n,[q($t,T,Gt),q($t,L,Gt),q(Z,L,Gt),q(Z,T,Gt)],.032,yt)});const W=L,C=.95,F=8,V=Math.max(.1,x.end-S),$=N=>{const H=bo((N-S)/V,0,1),[Z,ht]=pt(z,N,(W+C)*.5),gt=kt(j,_,H);return H<=.001||H>=.999?gt+.006:Math.max(gt,It(Z,ht))+.008};for(let N=0;N<F;N++){const H=kt(S,x.end,N/F),Z=kt(S,x.end,(N+1)/F),ht=$(H),gt=$(Z);Z0(n,[q(H,W,ht),q(H,C,ht),q(Z,C,gt),q(Z,W,gt)],.038),Z0(a,[q(H,W,ht-.038),q(H,C,ht-.038),q(Z,C,gt-.038),q(Z,W,gt-.038)],.1,G)}}const{offset:m,thickness:g,coping:l,below:c}=_1.wall,f=_1.lawnBelowPath;for(const[x,y]of _1.spans){const k=Math.max(2,Math.ceil((y-x)/1)),z=Array.from({length:k+1},(S,u)=>{const M=kt(x,y,u/k),P=pp(M),A=ms(M,P),E=ms(M,m),j=ms(M,m+g),_=ms(M,Math.max(m+g+.3,P-.95)),I=It(A[0],A[1])-f,G=It(E[0],E[1]),T=Math.min(G,I)-c,L=Math.max(I,G+.08)+l;return{outer:E,inner:j,edge:_,lawnY:I,footY:T,wallTopY:L}});za(p,z.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<z.length;S++){const u=z[S],M=z[S+1],P=[(u.inner[0]+u.edge[0])*.5,(u.inner[1]+u.edge[1])*.5],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];Ps(h,[u.inner[0],u.lawnY,u.inner[1]],[P[0],u.lawnY,P[1]],[A[0],M.lawnY,A[1]],[M.inner[0],M.lawnY,M.inner[1]]),Ps(h,[P[0],u.lawnY,P[1]],[u.edge[0],u.lawnY,u.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[A[0],M.lawnY,A[1]])}for(const S of[z[0],z[z.length-1]]){const u=O1([S.inner,S.edge],1,!1).map(P=>P.p),M=yc(u,!1);za(p,u.map((P,A)=>{const E=M[A].nx*.09,j=M[A].nz*.09,_=Math.min(It(P[0],P[1]),S.lawnY)-c;return{left:[P[0]-E,P[1]-j],right:[P[0]+E,P[1]+j],base:_,top:Math.max(S.lawnY+l,_+.08)}}))}}const v=Do("picasso-west-lawn-strip");_o(h,v,1.5,(x,y)=>It(x,y)+.04),Mn(p,v,.12,.06,.45,It,!0,1);const i=Do("picasso-west-brick-path"),w=o(t.base.terracotta);_o(w,i,1.5,(x,y)=>It(x,y)+.012),Rn(w,i,1.5,(x,y)=>It(x,y)+.012,.45);{const x=[i[1],i[2],i[3]],y=o(t.concrete),k=o(t.base.pot);Mn(y,x,.18,.018,.22,It,!1,.8);const z=.09,S=.11,u=.094;for(let M=0;M+1<x.length;M++){const P=x[M],A=x[M+1],E=Math.hypot(A[0]-P[0],A[1]-P[1]);if(E<.05)continue;const j=a0(P,[A[0]-P[0],A[1]-P[1]]),_=Math.max(1,Math.floor(E/S));for(let I=0;I<_;I++){const G=(I+.5)*(E/_)-u*.5,T=G+u,L=(q,W)=>{const[C,F]=pt(j,q,W);return[C,It(C,F)+.03,F]};Z0(k,[L(G,-z),L(G,z),L(T,z),L(T,-z)],.06)}}}}{const n=o(t.asphalt),a=o(t.asphaltStripe),d=o(t.disabledBlue),h=o(t.concrete),p=o(t.plaster),m=o(t.base.soil),g=o(t.base.lawn),l=o(t.base.terracotta);_o(n,Ja,2,(E,j)=>It(E,j)),Rn(n,Ja,2,(E,j)=>It(E,j),.45),_o(n,Qa,2,(E,j)=>It(E,j)-.002),Rn(n,Qa,2,(E,j)=>It(E,j)-.002,.45);const c=(E,j)=>It(E,j)+.016,f=.11;for(const[E,j]of[[2,74],[79,97.5]]){Eo(a,Hs,E,j,2.95-f*.5,2.95+f*.5,1.2,.2,c);const _=Math.round((j-E)/2.5);for(let I=0;I<=_;I++){const G=I===_?j:E+I*2.5;Eo(a,Hs,G-f*.5,G+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[v,i]=Yo.centreRow.points,w=Math.hypot(i[0]-v[0],i[1]-v[1]),x=a0(v,[i[0]-v[0],i[1]-v[1]]),y=r.map(([E,j])=>we(x,E,j)[0]),k=(E,j)=>y.some(_=>Math.abs(E-_)<j),z=Math.ceil(w/1);for(let E=0;E<z;E++){const j=kt(0,w,E/z),_=kt(0,w,(E+1)/z);k((j+_)*.5,.65)||Eo(a,x,j,_,-.06,.06,1,.2,c)}const S=Math.floor(w/2.5);for(let E=0;E<=S;E++){const j=Math.min(w,E*2.5);k(j,.85)||(Eo(a,x,j-f*.5,j+f*.5,-4.8,0,.2,1.2,c),Eo(a,x,j-f*.5,j+f*.5,0,4.8,.2,1.2,c))}const[u,M]=Yo.southRow.points,P=a0(u,[M[0]-u[0],M[1]-u[1]]),A=[0,3.2,6.4,8.9,11.4,14];Eo(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const E of A)Eo(a,P,E-f*.5,E+f*.5,-2.5,2.2,.2,1.2,c);for(const[E,j]of[[0,3.2],[3.2,6.4]]){const _=(E+j)*.5,I=-.25,G=.68;Eo(d,P,_-G,_+G,I-G,I+G,G,G,c);const T=(C,F)=>It(C,F)+.02,L=.09;Eo(a,P,_-G-L,_+G+L,I-G-L,I-G,G,.1,T),Eo(a,P,_-G-L,_+G+L,I+G,I+G+L,G,.1,T),Eo(a,P,_-G-L,_-G,I-G,I+G,.1,G,T),Eo(a,P,_+G,_+G+L,I-G,I+G,.1,G,T);const q=(C,F)=>{const[V,$]=pt(P,_-C,I+F);return[V,T(V,$),$]},W=(C,F,V,$)=>{Ps(a,q(C,V),q(F,V),q(F,$),q(C,$))};{const N=q(-.1,.34);for(let H=0;H<8;H++){const Z=H/8*Math.PI*2,ht=(H+1)/8*Math.PI*2,gt=q(-.1+Math.cos(Z)*.075,.34+Math.sin(Z)*.075),jt=q(-.1+Math.cos(ht)*.075,.34+Math.sin(ht)*.075);ji(a,N,gt,jt,[N[0],N[2]],[gt[0],gt[2]],[jt[0],jt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Ps(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,H=348*Math.PI/180,Z=12;for(let ht=0;ht<Z;ht++){const gt=kt(N,H,ht/Z),jt=kt(N,H,(ht+1)/Z),Gt=Math.cos(gt),yt=Math.sin(gt),$t=Math.cos(jt),Bt=Math.sin(jt);Ps(a,q(-.1+Gt*.14,-.17+yt*.14),q(-.1+Gt*.22,-.17+yt*.22),q(-.1+$t*.22,-.17+Bt*.22),q(-.1+$t*.14,-.17+Bt*.14))}}}{const G=V=>-.32*Math.sin(bo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[$,N]=pt(P,V,1.95),H=It($,N)+.008,Z=2.38+G(V),ht=Math.max(Z+.92,3.28),[gt,jt]=pt(P,V,Z),[Gt,yt]=pt(P,V,ht),$t=Math.max(It(gt,jt)+.28,It(Gt,yt)+.16);return{yFoot:H,yTop:$t}},L=T(2.452),q=T(3.948),W=Math.min(L.yFoot,q.yFoot)-.14,C=(V,$,N,H)=>{const[Z,ht]=pt(P,V,$);return[Z,kt(H.yFoot,H.yTop,N),ht]},F=4;for(let V=0;V<F;V++){const $=V/F,N=(V+1)/F,H=kt(1.95,3.25,$),Z=kt(1.95,3.25,N);Z0(h,[C(2.452,H,$,L),C(2.452,Z,N,L),C(3.948,Z,N,q),C(3.948,H,$,q)],.14,W)}}{const[E,j]=xo.binYard.front,_=a0(E,[j[0]-E[0],j[1]-E[1]]);Eo(a,_,5.2,7.3,-2.35,-2.25,1,.1,c),Eo(a,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=O2,I=j-.24,[G,T]=Or,L=Array.from({length:36},(F,V)=>{const $=V/36*Math.PI*2,N=Math.cos($),H=Math.sin($),Z=[G+N*j,T+H*j],ht=[G+N*I,T+H*I],gt=It(Z[0],Z[1]),jt=It(ht[0],ht[1]);return{left:Z,right:ht,base:Math.min(gt,jt)-.12,top:Math.max(gt,jt)+.18}});jh(p,L);const q=3,W=(F,V)=>{const $=V/36*Math.PI*2,N=G+Math.cos($)*F,H=T+Math.sin($)*F;return[N,It(N,H)+.14,H]},C=[G,It(G,T)+.14,T];for(let F=0;F<36;F++){const V=(F+1)%36,$=(I+.02)/q,N=W($,F),H=W($,V);ji(m,C,H,N,[G,T],[H[0],H[2]],[N[0],N[2]]);for(let Z=1;Z<q;Z++){const ht=(I+.02)*Z/q,gt=(I+.02)*(Z+1)/q;Ps(m,W(ht,F),W(gt,F),W(gt,V),W(ht,V))}}}for(const[E,j]of r){const _={ox:E,oz:j,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},I=.44,G=[pt(_,-I,-I),pt(_,I,-I),pt(_,I,I),pt(_,-I,I)];Mn(p,G,.12,.16,.1,It,!0,.5);const T=.4,L=It(E,j)+.13,q=(W,C)=>{const[F,V]=pt(_,W,C);return[F,L,V]};Z0(m,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const E=Do("picasso-gatehouse-island"),j=Do("picasso-gatehouse-lawn");_o(l,E,1.5,(I,G)=>It(I,G)+.15),Mn(p,E,.18,.165,.12,It,!0,.8),_o(g,j,1.2,(I,G)=>It(I,G)+.195),Mn(p,j,.14,.215,.08,It,!0,.8);const _=Do("picasso-entry-planter");_o(m,_,1,(I,G)=>It(I,G)+.22),Mn(p,_,.18,.25,.12,It,!0,.7)}}{const n=o(t.azulejo),a=o(t.base.terracotta),d=o(t.plaster),h=o(t.base.soil),p=o(t.gravel),m=o(t.base.coping),g=o(t.base.poolTile),[l,c]=Yo.southRow.points,f=a0(l,[c[0]-l[0],c[1]-l[1]]),v=[-f.cx,0,-f.cz],i=-1.2,w=2.45,x=3.95,y=13.4,k=G=>{const T=bo((G-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},z=G=>{const T=2.38+k(G),L=T+.44,q=Math.max(L+.48,3.28),[W,C]=pt(f,G,T),[F,V]=pt(f,G,L),[$,N]=pt(f,G,q),H=It(W,C),Z=Math.max(H+.28,It($,N)+.16),ht=(H+Z)*.5;return{c1:T,c2:L,c3:q,x1:W,z1:C,x2:F,z2:V,x3:$,z3:N,y0:H,y1:ht,y2:Z}},S=[[i,w,8],[x,y,20]];for(const[G,T,L]of S){for(let q=0;q<L;q++){const W=kt(G,T,q/L),C=kt(G,T,(q+1)/L),F=z(W),V=z(C);ma(n,[F.x1,F.y0-.02,F.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],v);const[$,N]=pt(f,W,F.c1-.02),[H,Z]=pt(f,C,V.c1-.02);Z0(a,[[$,F.y1,N],[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[H,V.y1,Z]],.032),ma(n,[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],v);const[ht,gt]=pt(f,W,F.c2-.02),[jt,Gt]=pt(f,C,V.c2-.02);Z0(a,[[ht,F.y2,gt],[F.x3,F.y2,F.z3],[V.x3,V.y2,V.z3],[jt,V.y2,Gt]],.035)}for(const[q,W]of[[G,G+.06],[T-.06,T]]){const C=z(q),F=z(W),V=Math.min(C.y0,F.y0)-.14,$=(N,H,Z)=>{const[ht,gt]=pt(f,N,H);return[ht,Z,gt]};Z0(d,[$(q,C.c1+.004,C.y1-.025),$(q,C.c2+.004,C.y1-.025),$(W,F.c2+.004,F.y1-.025),$(W,F.c1+.004,F.y1-.025)],.12,V),Z0(d,[$(q,C.c2+.004,C.y2-.025),$(q,C.c3,C.y2-.025),$(W,F.c3,F.y2-.025),$(W,F.c2+.004,F.y2-.025)],.14,V)}}const u=en.parterre.corners,M=Do("picasso-formal-garden-courtyard"),[P]=we(f,On[0][0],On[0][1]),[A]=we(f,On[1][0],On[1][1]),E=[pt(f,P,3.25),pt(f,A,3.25),M[1],M[0],M[10],M[9],On[3],On[4]],j=(G,T)=>{const[L,q]=we(f,G,T),W=It(G,T);if(L>=i-.5&&L<=y+.5&&q<5.65){const C=z(bo(L,i,y)),F=Math.max(.02,C.y2-It(C.x3,C.z3));return W+kt(F,.02,ns(3.25,5.65,q))}return W+.02};_o(a,E,1.8,j),Rn(a,E,1.8,j,.45),_o(a,M,1.8,(G,T)=>It(G,T)+.02,[u]),Rn(a,M,1.8,(G,T)=>It(G,T)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Mn(d,_,.2,.24,.12,It,!0,.7),_o(h,ei(_,.08),1,(G,T)=>It(G,T)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Mn(d,I,.2,.24,.12,It,!0,.7),_o(h,ei(I,.08),1,(G,T)=>It(G,T)+.18),Mn(d,u,en.parterre.kerb.width,en.parterre.kerb.height,.14,It,!0,.9),_o(p,ei(u,en.parterre.kerb.width*.45),1.5,(G,T)=>It(G,T)+.04);{const{centre:G,outerRadius:T,rimHeight:L,tierHeight:q}=en.parterre.fountain,[W,C]=G,F=It(W,C)+.04,V=T-.2,$=[[T+.04,-.1],[T,L-.06],[T+.05,L-.05],[T+.05,L],[V-.02,L],[V-.02,L-.06],[V,L-.06],[V,.08]];c2(m,W,F,C,$,32),i2(g,W,F+L-.08,C,V-.01,32),c2(m,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),i2(g,W,F+.92,C,.56,24)}}{const n=o(t.asphalt),a=o(t.concrete),d=o(t.laneConcrete),h=o(t.base.junctionStone),p=o(t.base.ironBlack),m=o(t.castIronGrate),g=o(t.base.terracotta),l=[$r[0],...Br];r2(n,l,3.2,3.2,1.5,4,It,.45),Eo(n,ln,0,24,-12,-3,2,2.25,(y,k)=>It(y,k)-.005,(y,k,z,S)=>[z,S]);const c=Do("picasso-hotel-apron");_o(n,c,2,(y,k)=>It(y,k)-.004),Rn(n,c,2,(y,k)=>It(y,k)-.004,.45);const f=Do("picasso-beach-road-forecourt");_o(n,f,2,(y,k)=>It(y,k)-.004),Rn(n,f,2,(y,k)=>It(y,k)-.004,.45);{const y=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],k=(z,S)=>{const[u]=N1(z,S),[M,P]=co(bo(u,24,68),7.2);return Math.min(It(z,S),It(M,P)+.08)-.007};_o(n,y,1.5,k),Rn(n,y,1.5,k,.55)}const v=Do("picasso-service-pavement");_o(a,v,1.2,(y,k)=>It(y,k)+.12),Rn(a,v,1.2,(y,k)=>It(y,k)+.12,.48);const i=[v[0],v[14],v[13],v[12]];Mn(h,i,.14,.125,.45,It,!1,.8);{const y=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],k=[];for(let u=0;u+1<y.length;u++){const[M,P,A,E]=y[u],[j,_,I,G]=y[u+1],T=Math.max(2,Math.ceil((j-M)/1.4));for(let L=0;L<T;L++){const q=L/T,W=(L+1)/T,C=kt(M,j,q),F=kt(M,j,W),V=kt(P,_,q),$=kt(P,_,W),N=kt(A,I,q),H=kt(A,I,W),Z=It(...co(C,V))+kt(E,G,q),ht=It(...co(F,$))+kt(E,G,W),[gt,jt]=co(C,V),[Gt,yt]=co(F,$),[$t,Bt]=co(C,N),[ye,Wt]=co(F,H);u===0&&L===0&&k.push([gt,jt]),k.push([Gt,yt]),Z0(a,[[$t,Z,Bt],[gt,Z,jt],[Gt,ht,yt],[ye,ht,Wt]],.52)}}Mn(h,k,.14,.09,.48,It,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let u=0;u+1<z.length;u++){const M=z[u],P=z[u+1],A=Math.hypot(P[0]-M[0],P[1]-M[1]);if(A<.05)continue;const E=a0(M,[P[0]-M[0],P[1]-M[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let _=0;_<j;_++){const I=kt(0,A,_/j),G=kt(0,A,(_+1)/j),[T,L]=pt(E,I,-.78),[q,W]=pt(E,G,-.78),[C,F]=pt(E,I,.3),[V,$]=pt(E,G,.3),N=It(T,L)+.06,H=It(q,W)+.06;_===0&&S.push([T,L]),S.push([q,W]),Z0(a,[[C,N,F],[T,N,L],[q,H,W],[V,H,$]],.52)}}Mn(h,S,.14,.07,.48,It,!1,.8)}{const y=xo.binStoreDetails.street.ramp,k=.13,z=k+y.width,S=4,u=(M,P,A)=>{const[E,j]=co(M,P);return[E,It(E,j)+A,j]};for(let M=0;M<S;M++){const P=kt(y.to,y.from,M/S),A=kt(y.to,y.from,(M+1)/S),E=kt(.01,y.rise,M/S),j=kt(.01,y.rise,(M+1)/S);Z0(a,[u(P,z,E),u(P,k,E),u(A,k,j),u(A,z,j)],.14)}Z0(a,[u(0,z,y.rise),u(0,k,y.rise),u(1.55,k,y.rise),u(1.55,z,y.rise)],.14)}const w=Do("picasso-beach-lane-concrete");_o(a,w,1.6,(y,k)=>It(y,k)-.008),Rn(a,w,1.6,(y,k)=>It(y,k)-.008,.45),Eo(d,$a,0,Ba,-1.7,1.7,1,.85,(y,k)=>It(y,k)+.004,(y,k)=>[y,-k]);{const y=Ba-.55,k=Math.ceil(y/1),z=(S,u,M)=>{const[P,A]=Fn(S,u);return[P,It(P,A)+M,A]};for(let S=0;S<k;S++){const u=kt(0,y,S/k),M=kt(0,y,(S+1)/k);Z0(a,[z(u,-1.65,.12),z(u,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}Mn(h,[Fn(0,-1.65),Fn(y,-1.65)],.14,.125,.45,It,!1,1)}const x=(y,k,z,S)=>{const u=z*.5,M=S*.5,P=k-u,A=k+u,E=y-M,j=y+M,_=(H,Z)=>It(...Fn(H,Z)),[I,G,T,L]=[_(E,P),_(E,A),_(j,P),_(j,A)],q=(H,Z,ht)=>{const[gt,jt]=Fn(H,Z),Gt=(Z-P)/(A-P);return[gt,kt(kt(I,G,Gt),kt(T,L,Gt),(H-E)/(j-E))+ht,jt]},W=.035,C=Math.max(4,Math.round(z/.5));Z0(p,[q(E,A,.008),q(E,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(p,[q(E,A,.015),q(E,P,.015),q(E+W,P,.015),q(E+W,A,.015)],.04),Z0(p,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(p,[q(E,P+W,.015),q(E,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(p,[q(E,A,.015),q(E,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const F=P+W,V=A-W,$=E+W,N=j-W;for(let H=0;H<C;H++){const Z=kt(F,V,H/C),ht=kt(F,V,(H+1)/C),gt=H/C*z,jt=(H+1)/C*z;oc(m,q($,Z,.016),q($,ht,.016),q(N,ht,.016),q(N,Z,.016),[gt,0],[jt,0],[jt,.5],[gt,.5])}};x(16,0,3.3,.38);{const[y,k]=ws.mouth.grate.centre,[z,S]=we($a,y,k);x(z,-S,ws.mouth.grate.length,ws.mouth.grate.width)}Eo(g,$a,34.95,Ba,-5.5,6.5,.55,.85,(y,k)=>It(y,k)-.02,(y,k,z,S)=>[z,S]),Eo(g,$a,Ba,40,-5.5,6.5,.85,.85,(y,k)=>It(y,k)+.003,(y,k,z,S)=>[z,S]),Rn(g,[Fn(34.95,5.5),Fn(34.95,-6.5),Fn(40,-6.5),Fn(40,5.5)],1.5,(y,k)=>It(y,k)-.02,.45)}{const n=o(e),a=[$r[0],...Br],d=[P0(123,0),P0(140.5,0)],h=Do("picasso-service-pavement"),p=[Ja,Qa,On,Do("picasso-formal-garden-courtyard"),h,Do("picasso-hotel-apron"),Do("picasso-beach-road-forecourt"),Do("picasso-beach-lane-concrete"),Do("picasso-west-lawn-strip"),Do("picasso-west-brick-path")],m=(k,z)=>{let S=Math.min(Math.max(0,vn(k,z,a)-3.2),Math.max(0,vn(k,z,Ns)-1),Math.max(0,vn(k,z,V1)-3),Math.max(0,vn(k,z,d)-2.2));if(S>0){for(const T of p)if(S=Math.min(S,fp(k,z,T)),S===0)break}const u=ns(-112,-118,k)*ns(-32,-38,z),M=kt(.1,.12,u);let P=S<=4?.35:kt(.35,M,ns(4,8,S)),A=It(k,z);const[E,j]=N1(k,z),_=k>=-15&&k<=12&&z>=45&&z<=78,I=E>=20&&E<=78&&j>=-4&&j<=8;if((_||I)&&(P=Math.max(P,.45),I||j<=9.5)){const[T,L]=co(bo(E,20,74),7.5);A=Math.min(A,It(T,L))}let G=A-P;return z>=100&&k>=10?G=Math.min(G,-2.65):z>=102.5&&k>=-60&&(G=Math.min(G,-2.05)),G},g=P0(123,-6),l=P0(123,3),c=Math.max(-75,P0(123,0)[0]+18),f=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],l];_o(n,f,2,m,[h]);const v=(k,z,S)=>{const u=O1(k,z,!1),M=(P,A,E,j,_,I,G,T,L)=>{const q=Math.max(_,G),W=Math.max(I,T),C=Math.min(_,G)-.04,F=Math.min(I,T)-.04,$=_+I>=G+T?L:[-L[0],0,-L[2]];ma(n,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[E,C],[j,F],[j,W],[E,q],$)};for(let P=0;P+1<u.length;P++){const A=u[P].p,E=u[P+1].p,j=u[P].s,_=u[P+1].s,I=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(I,G);if(T<1e-5)continue;const L=[-G/T,0,I/T],q=m(A[0],A[1]),W=m(E[0],E[1]),C=S(A[0],A[1]),F=S(E[0],E[1]),V=q-C,$=W-F;if(V*$<-1e-6){const N=-V/($-V),H=[kt(A[0],E[0],N),kt(A[1],E[1],N)],Z=kt(j,_,N),ht=kt(q,W,N);M(A,H,j,Z,q,ht,C,ht,L),M(H,E,Z,_,ht,W,ht,F,L)}else M(A,E,j,_,q,W,C,F,L)}};v([[-145,-35],[-118,-35],g],1,()=>0),v([l,[-84,34],[-84,Ro.z1],[c,Ro.z1]],1,()=>0);const i=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=w.map(k=>P0(123,k)),y=k=>k<=-5?kt(0,i,bo(k+6,0,1)):k>=2?kt(i,0,bo(k-2,0,1)):i;for(let k=0;k+1<w.length;k++){const z=w[k],S=w[k+1],u=x[k],M=x[k+1],P=M[0]-u[0],A=M[1]-u[1],E=Math.hypot(P,A);if(E<1e-5)continue;const j=[-A/E,0,P/E],_=m(u[0],u[1]),I=m(M[0],M[1]),G=y(z),T=y(S),L=_-G,q=I-T,W=(C,F,V,$,N,H,Z,ht)=>{const gt=Math.max(N,Z),jt=Math.max(H,ht),Gt=Math.min(N,Z)-.04,yt=Math.min(H,ht)-.04,$t=N+H>=Z+ht?j:[-j[0],0,-j[2]];ma(n,[C[0],Gt,C[1]],[F[0],yt,F[1]],[F[0],jt,F[1]],[C[0],gt,C[1]],[V,Gt],[$,yt],[$,jt],[V,gt],$t)};if(L*q<-1e-6){const C=-L/(q-L),F=[kt(u[0],M[0],C),kt(u[1],M[1],C)],V=kt(z,S,C),$=kt(_,I,C);W(u,F,z,V,_,$,G,$),W(F,M,V,S,$,I,$,T)}else W(u,M,z,S,_,I,G,T)}}{const n=o(t.sea),a=-120,d=220,h=106,p=330,m=-2.6,g=1.2,l=12,c=8;for(let f=0;f<l;f++){const v=kt(a,d,f/l),i=kt(a,d,(f+1)/l);for(let w=0;w<c;w++){const x=kt(h,p,w/c),y=kt(h,p,(w+1)/c),k=kt(m,g,w/c),z=kt(m,g,(w+1)/c);oc(n,[v,k,x],[i,k,x],[i,z,y],[v,z,y],[v,x],[i,x],[i,y],[v,y])}}}}const vo=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function mp(t){if(typeof document>"u")return $e({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const s=o.getContext("2d");if(s)if(t==="picasso"||t==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(a,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let d=64;d<o.width;d+=64)s.beginPath(),s.moveTo(d,8),s.lineTo(d,o.height-8),s.stroke()}else t==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):t==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):t==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):t==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):t==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):t==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):t==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const r=new Y1(o);r.anisotropy=4,r.needsUpdate=!0;const n=$e({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:vo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return n.name=`x3-sign-${t}`,n}function gp(t){const o=new Map,e=A=>{let E=o.get(A);return E||(E=mp(A),o.set(A,E)),E},s=$e({key:"x3-asphalt",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 185.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.225, 0.226, 0.228);
  vec3 bleached = vec3(0.395, 0.382, 0.358);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.80 + 0.36 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.36, 0.22, 0.10), leafSpot * 0.36);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.91 - 0.05 * wear;
  s.height = 0.0016 * grit + 0.0007 * med;
  return s;
}`}),r=$e({key:"x3-stripe",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.86, 0.84, 0.79);
  vec3 under = vec3(0.30, 0.30, 0.29);
  s.albedo = mix(under, paint, smoothstep(0.16, 0.46, wear)) * (0.86 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.rough = 0.84;
  s.height = 0.0012 * grit;
  return s;
}`}),n=$e({key:"x3-blue-paint",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=$e({key:"x3-concrete",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.46, 0.43, 0.38), vec3(0.60, 0.57, 0.51), stain);
  slab *= 0.85 + 0.22 * grit;
  s.albedo = mix(slab, vec3(0.24, 0.22, 0.20), joint * 0.58);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.0016 + 0.0009 * grit;
  return s;
}`}),d=$e({key:"x3-lane-concrete",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.50, 0.47, 0.41), vec3(0.62, 0.58, 0.51), stain);
  vec3 darkC = mix(vec3(0.27, 0.26, 0.24), vec3(0.36, 0.35, 0.32), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.86 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = 0.0014 * grit;
  return s;
}`}),h=$e({key:"x3-azulejo",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.90, 0.88, 0.84);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.26;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),p=$e({key:"x3-gravel",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.48, 0.43, 0.35), vec3(0.64, 0.58, 0.49), patchN) * (0.78 + 0.36 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.94;
  s.height = 0.0028 * p1 + 0.0014 * p2;
  return s;
}`}),m=$e({key:"x3-bin-dado",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.4);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.92, 0.90, 0.86) * (0.95 + 0.07 * grain);
  vec3 low = vec3(0.44, 0.45, 0.46) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0006 * grain;
  return s;
}`}),g=$e({key:"x3-plaster",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`}),l=$e({key:"x3-sandstone",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.50, 0.38, 0.22), vec3(0.70, 0.56, 0.34), id) * (0.85 + 0.24 * grain);
  s.albedo = mix(rock, vec3(0.38, 0.35, 0.30), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.0036 + 0.0014 * grain;
  return s;
}`}),c=$e({key:"x3-red-stripe",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float whiteBand = smoothstep(0.32, 0.35, v) * (1.0 - smoothstep(0.68, 0.71, v));
  // On horizontal barrier booms (uv.x spans > 1.5 m, uv.y narrow), alternate red/white along length.
  float boomBand = step(0.45, fract(uv.x * 1.15));
  float isBoom = step(1.2, uv.x);
  float whiteMix = mix(whiteBand, boomBand, isBoom);
  s.albedo = mix(vec3(0.78, 0.10, 0.07), vec3(0.92, 0.91, 0.88), whiteMix);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),f=$e({key:"x3-blue-bollard",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float b1 = smoothstep(0.36, 0.38, v) * (1.0 - smoothstep(0.50, 0.52, v));
  float b2 = smoothstep(0.64, 0.66, v) * (1.0 - smoothstep(0.78, 0.80, v));
  float whiteBand = clamp(b1 + b2, 0.0, 1.0);
  s.albedo = mix(vec3(0.05, 0.34, 0.72), vec3(0.90, 0.91, 0.92), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.30;
  return s;
}`}),v=$e({key:"x3-car-paint",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.84, 0.83, 0.80)
         : k < 0.48 ? vec3(0.56, 0.58, 0.61)
         : k < 0.68 ? vec3(0.11, 0.12, 0.14)
         : k < 0.84 ? vec3(0.42, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.metal = 0.30;
  s.rough = 0.22;
  s.clear = 0.86;
  s.ccRough = 0.06;
  return s;
}`}),i=$e({key:"x3-car-glass",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=$e({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=$e({key:"x3-yellow-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),y=$e({key:"x3-green-igloo",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),k=$e({key:"x3-grey-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=$e({key:"x3-maroon-metal",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=$e({key:"x3-foliage",params:{side:jo},translucency:!0,surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.42, 0.30, 0.08), vec3(0.66, 0.48, 0.12), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.68, 0.06, 0.28), vec3(0.88, 0.14, 0.40), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.045, 0.125, 0.030), vec3(0.20, 0.36, 0.062), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`}),u=$e({key:"x3-sea",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float ripple = vnoise2(wp.xz * 1.8) * 0.6 + vnoise2(wp.xz * 6.5) * 0.4;
  float farFade = smoothstep(115.0, 310.0, wp.z);
  vec3 deepBlue = vec3(0.08, 0.26, 0.48);
  vec3 horizonBlue = vec3(0.44, 0.64, 0.84);
  vec3 goldSea = vec3(0.46, 0.38, 0.34);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 baseCol = mix(mix(deepBlue, horizonBlue, farFade), goldSea, warm * 0.62);
  s.albedo = baseCol * (0.92 + 0.14 * ripple);
  s.emissive = baseCol * mix(0.28, 0.18, warm);
  s.rough = 0.22;
  s.clear = 0.75;
  s.ccRough = 0.12;
  s.height = 0.004 * ripple;
  return s;
}`}),M=$e({key:"x3-breeze-block",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(4.2, 4.2));
  vec2 d = abs(cell - 0.5);
  float hole = step(max(d.x, d.y), 0.30);
  float rib = 1.0 - hole;
  vec3 white = vec3(0.90, 0.88, 0.83);
  vec3 shade = vec3(0.16, 0.16, 0.17);
  s.albedo = mix(shade, white, rib);
  s.emissive = x3Bounce(s.albedo, wn, 0.85 * rib);
  s.rough = mix(0.95, 0.86, rib);
  s.height = rib * 0.012;
  return s;
}`}),P=$e({key:"x3-cast-grate",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 4.0);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.40, 0.38, 0.35) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = 0.05; // weathered iron: a metal with nothing to reflect renders black
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:t,asphalt:s,asphaltStripe:r,disabledBlue:n,concrete:a,laneConcrete:d,azulejo:h,gravel:p,binDado:m,plaster:g,sandstone:l,redStripe:c,blueBollard:f,carPaint:v,carGlass:i,tyre:w,yellowBin:x,greenIgloo:y,greyBin:k,maroonMetal:z,leaf:S,sea:u,breezeBlock:M,castIronGrate:P,sign:e}}const _t=(t,o,e)=>new rt(t,o,e);function vp(t,o,e){let s=e[0],r=1/0;for(let n=0;n+1<e.length;n++){const[a,d]=e[n],[h,p]=e[n+1],m=h-a,g=p-d,l=m*m+g*g,c=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-d)*g)/l)):0,f=a+m*c,v=d+g*c,i=(t-f)*(t-f)+(o-v)*(o-v);i<r&&(r=i,s=[f,v])}return s}function oi(t,o){const[e,s]=vp(t,o,Ns);return It(e,s)-.03}function X0(t,o,e,s,r,n,a,d,h,p,m){const g=-r,l=s,c=(f,v,i)=>[o+s*f+g*i,v,e+r*f+l*i];t.quad(c(n,p,h),c(a,p,h),c(a,m,h),c(n,m,h)),t.quad(c(a,p,d),c(n,p,d),c(n,m,d),c(a,m,d)),t.quad(c(a,p,h),c(a,p,d),c(a,m,d),c(a,m,h)),t.quad(c(n,p,d),c(n,p,h),c(n,m,h),c(n,m,d)),t.quad(c(n,m,h),c(a,m,h),c(a,m,d),c(n,m,d)),t.quad(c(n,p,d),c(a,p,d),c(a,p,h),c(n,p,h))}function nn(t,o,e){const[s,r,n,a]=o,[d,h,p,m]=e;t.quad(a,n,p,m),t.quad(r,s,d,h),t.quad(n,r,h,p),t.quad(s,a,m,d),t.quad(m,p,h,d),t.quad(s,r,n,a)}function Mc(t,o,e,s,r,n,a,d){const h=new rt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new rt(Math.cos(e)*s,n-a,Math.sin(e)*s)),m=o.clone().lerp(p,.48);m.y+=a*.28,t.seed=d,t.quad(D0(o),D0(m.clone().add(h)),D0(p),D0(m.sub(h)))}function oo(t,o,e,s,r,n,a,d){const h=e.clone().normalize(),p=Math.abs(h.y)>.92?_t(1,0,0):_t(0,1,0),m=h.clone().cross(p).normalize(),g=m.clone().cross(h).normalize(),l=Math.cos(n),c=Math.sin(n),f=m.clone().multiplyScalar(l).addScaledVector(g,c).multiplyScalar(r*.5),v=g.clone().multiplyScalar(l).addScaledVector(m,-c),i=o.clone().addScaledVector(h,s),w=o.clone().addScaledVector(h,s*.48).addScaledVector(v,a);t.seed=d,t.quad(D0(o),D0(w.clone().add(f)),D0(i),D0(w.clone().sub(f)))}function nc(t,o,e,s,r,n,a,d,h,p,m){const g=s.clone().addScaledVector(r,n);Zt(t,s,g,.011,.004,4);for(let l=0;l<h;l++){const c=.25+.75*l/Math.max(1,h-1),f=s.clone().lerp(g,c),v=l*2.39996+e()*.55,i=a*b(e,.78,1.22),w=d*b(e,.8,1.2),x=i*b(e,.22,.65),y=i*b(e,.16,.44);Mc(o,f,v,i,w,x,y,b(e,p,m))}}function as(t,o,e,s,r,n,a,d=18,h){const p=h??It(r,n),m=s()*Math.PI*2,g=b(s,.18,.52),l=11;let c=_t(r,p-.18,n);for(let i=1;i<=l;i++){const w=i/l,x=Math.sin(w*Math.PI*.78)*g,y=_t(r+Math.cos(m)*x,p-.18+(a+.18)*w,n+Math.sin(m)*x),k=kt(.29,.145,(i-1)/l)*(i===1?1.12:1),z=kt(.29,.145,w)*(1+.05*(i%2*2-1));Zt(t,c,y,k,z,7),c=y}const f=c.clone().add(_t(0,.34,0));Zt(t,c.clone().add(_t(0,-.18,0)),f,.21,.16,7);for(let i=0;i<6;i++){const w=i/6*Math.PI*2+s()*.3,x=c.clone().add(_t(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),y=c.clone().add(_t(Math.cos(w)*.44,-.68-s()*.28,Math.sin(w)*.44));Zt(t,x,y,.036,.012,4)}const v=c.clone().add(_t(0,.18,0));for(let i=0;i<d;i++){const w=i<5?0:i<12?1:2,x=i*2.39996+s()*.28,y=Math.cos(x),k=Math.sin(x),z=-k,S=y,u=(w===0?1.85:w===1?2.55:2.35)*b(s,.88,1.14),M=w===0?1.35:w===1?.72:.12,P=w===0?-.15:w===1?-.85:-1.55,A=5;let E=v.clone();for(let j=1;j<=A;j++){const _=j/A,I=Math.sin(_*Math.PI*.85)*M+_*_*P,G=v.clone().add(_t(y*u*_,I,k*u*_));Zt(o,E,G,kt(.028,.008,(j-1)/A),kt(.028,.005,_),4);const T=j===1?1:2;for(let L=0;L<T;L++){const q=(L+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=E.clone().lerp(G,q),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*F)*b(s,.88,1.12),$=.055+.03*F,N=b(s,.55,.88);for(const H of[-1,1]){const Z=_t(z*H*.76+y*.48,.24-.55*W,S*H*.76+k*.48).normalize(),ht=C.clone().addScaledVector(Z,V*.52);ht.y+=.05;const gt=C.clone().addScaledVector(Z,V);gt.y-=V*.36;const jt=_t(y*$*.5,.02,k*$*.5);e.seed=N,e.quad(D0(C),D0(ht.clone().add(jt)),D0(gt),D0(ht.clone().sub(jt)))}}E=G}}}function Ga(t,o,e,s,r,n,a,d=0){const h=It(r,n)+d,p=1.05*a,m=_t(r,h-.16-d,n),g=_t(r+b(s,-.06,.06),h+p,n+b(s,-.06,.06));Zt(t,m,g,.19*a,.15*a,7);const l=13;for(let c=0;c<l;c++){const f=c*2.39996+s()*.25,v=c<4?.88:c<9?.52:.16,i=(.72+s()*.28)*a,w=Math.cos(f),x=Math.sin(f),y=g.clone().add(_t(w*i*Math.cos(v),Math.sin(v)*i,x*i*Math.cos(v)));Zt(o,g,y,.022*a,.014*a,4);const k=(.62+s()*.16)*a;for(let z=-3;z<=3;z++){const S=f+z*.26,u=k*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*a,P=(.28+Math.abs(z)*.05)*a;Mc(e,y,S,u,.095*a,M,P,b(s,.42,.78))}}}function wp(t,o,e,s,r,n,a=.16){const d=It(s,r),h=d+a,p=_t(s,h+.68,r);Zt(t,_t(s,d-.15,r),p,.19,.135,8);const m=_t(s,h+n,r);Zt(o,p.clone().add(_t(0,-.06,0)),m,.115,.062,6);for(let g=0;g<18;g++){const l=g*2.39996+b(e,-.18,.18),c=g/18,f=_t(s+Math.cos(l)*.05,h+.56+c*.55,r+Math.sin(l)*.05),v=.28+b(e,.14,.62),i=s+Math.cos(l)*v,w=r+Math.sin(l)*v,x=_t(i,f.y+b(e,.16,.34),w),y=h+n*b(e,.62,.98),k=_t(i+Math.cos(l)*.05,y,w+Math.sin(l)*.05);if(Zt(o,f,x,.088,.072,6),Zt(o,x,k,.074,.042,6),g%2===0){const z=x.clone().lerp(k,.38),S=z.x+Math.cos(l+.35)*.22,u=z.z+Math.sin(l+.35)*.22,M=_t(S,z.y+.16,u),P=_t(S,y-b(e,.12,.36),u);Zt(o,z,M,.058,.048,6),Zt(o,M,P,.05,.03,6)}}}function ni(t,o,e,s,r,n,a=0){const d=It(s,r),h=_t(s,d+a+.42*n,r);Zt(t,_t(s,d-.14,r),h,.085*n,.065*n,6);for(let p=0;p<20;p++){const m=p/20,g=p*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*n,c=(.58*m-.06)*n,f=.07*n,v=h.clone().add(_t(0,(m-.5)*.14*n,0));Mc(o,v,g,l,.075*n,c,f,b(e,.32,.65))}}function sc(t,o,e,s,r,n=20,a=1,d=1){const h=r.length;if(h<2)return;const p=[];for(let l=0;l<h;l++){const c=r[Math.max(0,l-1)],f=r[Math.min(h-1,l+1)],v=f[0]-c[0],i=f[1]-c[1],w=Math.hypot(v,i)||1;p.push([i/w,-v/w])}const m=n+1,g=t.vertexCount;for(let l=0;l<h;l++){const[c,f]=r[l],[v,i]=p[l],w=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let x=0;x<=n;x++){const y=x/n*Math.PI*2,k=Math.cos(y),z=Math.sin(y),S=x/n*a;t.vertex([o+k*c,e+f,s+z*c],c<1e-5?[0,i>=0?1:-1,0]:[k*v,i,z*v],S,w)}}for(let l=0;l+1<h;l++)for(let c=0;c<n;c++){const f=g+l*m+c,v=g+l*m+c+1,i=g+(l+1)*m+c,w=g+(l+1)*m+c+1;t.tri(v,f,i),t.tri(v,i,w)}}function Ta(t,o,e,s,r,n,a,d=10,h=6){const p=d+1,m=t.vertexCount;for(let g=0;g<=h;g++){const l=-Math.PI*.5+g/h*Math.PI,c=Math.cos(l),f=Math.sin(l);for(let v=0;v<=d;v++){const i=v/d*Math.PI*2,w=Math.cos(i),x=Math.sin(i),y=w*c,k=f,z=x*c;t.vertex([o+y*r,e+k*n,s+z*a],[y,k,z],v/d,g/h)}}for(let g=0;g<h;g++)for(let l=0;l<d;l++){const c=m+g*p+l,f=m+g*p+l+1,v=m+(g+1)*p+l,i=m+(g+1)*p+l+1;t.tri(f,c,v),t.tri(f,v,i)}}function xp(t,o,e=2){let s=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(s.length<3);r++){const n=[];o||n.push(s[0]);const a=o?s.length:s.length-1;for(let d=0;d<a;d++){const h=s[d],p=s[(d+1)%s.length];n.push([h[0]*.75+p[0]*.25,h[1]*.75+p[1]*.25]),n.push([h[0]*.25+p[0]*.75,h[1]*.25+p[1]*.75])}o||n.push(s[s.length-1]),s=n}return s}function Xa(t,o,e,s,r,n,a,d=0,h=.12,p=.38,m=2,g){const l=m>0?xp(s,a,m):[...s],c=l.length;if(c<(a?3:2))return;const v=r*.82*.5,i=n*.93,w=Math.min(.1,i*.2),x=Math.min(.075,v*.28),y=[];for(let u=0;u<c;u++){const M=l[a?(u-1+c)%c:Math.max(0,u-1)],P=l[u],A=l[a?(u+1)%c:Math.min(c-1,u+1)];let E=P[0]-M[0],j=P[1]-M[1];const _=Math.hypot(E,j);_>1e-6&&(E/=_,j/=_);let I=A[0]-P[0],G=A[1]-P[1];const T=Math.hypot(I,G);T>1e-6&&(I/=T,G/=T);let L=_>1e-6&&T>1e-6?E+I:T>1e-6?I:E,q=_>1e-6&&T>1e-6?j+G:T>1e-6?G:j;const W=Math.hypot(L,q)||1;L/=W,q/=W;const C=-q,F=L;let V=1;if(_>1e-6&&T>1e-6){const $=C*-j+F*E;V=$>.4?Math.min(1.35,1/$):1.35}y.push({rx:C,rz:F,scale:V})}const k=l.map(([u,M])=>It(u,M)),z=(u,M,P)=>[l[u][0]+y[u].rx*M*y[u].scale,P,l[u][1]+y[u].rz*M*y[u].scale],S=a?c:c-1;for(let u=0;u<S;u++){const M=(u+1)%c,P=k[u]-.14,A=k[M]-.14,E=k[u]+d+i,j=k[M]+d+i,_=E-w,I=j-w;t.quad(z(u,v,P),z(M,v,A),z(M,v*.96,I),z(u,v*.96,_)),t.quad(z(u,v*.96,_),z(M,v*.96,I),z(M,v-x,j),z(u,v-x,E)),t.quad(z(M,-v,A),z(u,-v,P),z(u,-v*.96,_),z(M,-v*.96,I)),t.quad(z(M,-v*.96,I),z(u,-v*.96,_),z(u,-(v-x),E),z(M,-(v-x),j)),t.quad(z(u,-(v-x),E),z(u,v-x,E),z(M,v-x,j),z(M,-(v-x),j)),t.quad(z(u,v,P),z(u,-v,P),z(M,-v,A),z(M,v,A))}if(!a)for(const u of[0,c-1]){const M=u===0?v:-v,P=k[u]-.14,A=k[u]+d+i,E=A-w,j=Math.sign(M)*(v-x);t.quad(z(u,-M,P),z(u,M,P),z(u,M*.96,E),z(u,-M*.96,E)),t.quad(z(u,-M*.96,E),z(u,M*.96,E),z(u,j,A),z(u,-j,A))}for(let u=0;u<S;u++){const M=l[u],P=l[(u+1)%c],A=P[0]-M[0],E=P[1]-M[1],j=Math.hypot(A,E);if(j<.04)continue;const _=A/j,I=E/j,G=-I,T=_,L=(g==null?void 0:g.columns[u])??Math.max(1,Math.round(j/.19)),q=(g==null?void 0:g.leafScale)??1;for(let W=0;W<L;W++){const C=(W+.5+b(e,-.22,.22))/L,F=M[0]+A*C,V=M[1]+E*C,$=It(F,V)+d,N=n>.9?4:3;for(const H of[-1,1])for(let Z=0;Z<N;Z++){const ht=(Z+.5+b(e,-.2,.2))/N,gt=$+n*(.08+.84*ht),jt=H*v*(Z===N-1?.88:.98),Gt=_t(F+G*jt,gt,V+T*jt),yt=_t(G*H*b(e,.45,.95)+_*b(e,-.75,.75),b(e,-.22,.62),T*H*b(e,.45,.95)+I*b(e,-.75,.75));oo(o,Gt,yt,b(e,.12,.19)*q,b(e,.08,.13)*q,b(e,-1.1,1.1),.02,b(e,h,p))}for(const H of[-.6,0,.6]){const Z=H*v+b(e,-.04,.04),ht=_t(F+G*Z,$+n*b(e,.88,.97),V+T*Z),gt=_t(G*b(e,-.65,.65)+_*b(e,-.75,.75),b(e,.28,.8),T*b(e,-.65,.65)+I*b(e,-.75,.75));oo(o,ht,gt,b(e,.13,.2)*q,b(e,.09,.14)*q,b(e,-1.2,1.2),.022,b(e,h,p))}}}}function bp(t,o,e){const s=B2(),[r,n]=s.s,[a,d]=s.o,h=(a+d)/2,p=(a-d)/2,m=n-p,g=(a-d)*.8,l=s.height-.04;Xa(t,o,e,[P0(r+s.wall,h),P0((r+n)/2,h),P0(n-s.wall,h)],g,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),Xa(t,o,e,[P0(m,h),P0(m,-3.1),P0(m,-4.85)],g,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function ja(t,o,e,s,r,n,a=0){const d=It(s,r)+a,h=_t(s,d-.14,r),p=16;for(let m=0;m<p;m++){const g=m<6?0:m<12?1:2,l=m*2.39996+b(e,-.22,.22),c=(g===0?.22:g===1?.52:.76)*n*b(e,.82,1.18),f=(g===0?1.42:g===1?1.12:.78)*n*b(e,.86,1.14),v=Math.cos(l),i=Math.sin(l),w=_t(s+v*c,d+f,r+i*c);Zt(t,h,w,.026*n,.015*n,5);const x=(g===0?.78:g===1?.88:.74)*n*b(e,.88,1.14),y=(.28+.08*(1-g*.2))*n*b(e,.88,1.14),k=_t(v*.82,g===0?.72:g===1?.42:.16,i*.82).normalize(),z=w.clone().addScaledVector(k,x*.54),S=_t(v*.94,g===0?.24:g===1?-.14:-.36,i*.94).normalize(),u=b(e,.44,.82);oo(o,w,k,x*.62,y,b(e,-.35,.35),.045*n,u),oo(o,z,S,x*.58,y*.86,b(e,-.45,.45),.035*n,u+.04)}}function xr(t,o,e,s,r,n,a,d,h=0,p=.14,m=.38,g=It){const l=d?r.length:r.length-1,c=n*.76,f=a*.9;for(let v=0;v<l;v++){const i=r[v],w=r[(v+1)%r.length],x=w[0]-i[0],y=w[1]-i[1],k=Math.hypot(x,y);if(k<.05)continue;const z=x/k,u=-(y/k),M=z,P=Math.max(1,Math.ceil(k/1.2));for(let j=0;j<P;j++){const _=j/P,I=(j+1)/P,G=i[0]+x*_,T=i[1]+y*_,L=i[0]+x*I,q=i[1]+y*I,W=g(G,T),C=g(L,q),F=c*.5,V=[[G-u*F,W-.12,T-M*F],[L-u*F,C-.12,q-M*F],[L+u*F,C-.12,q+M*F],[G+u*F,W-.12,T+M*F]],$=[[G-u*F*.94,W+h+f,T-M*F*.94],[L-u*F*.94,C+h+f,q-M*F*.94],[L+u*F*.94,C+h+f,q+M*F*.94],[G+u*F*.94,W+h+f,T+M*F*.94]];nn(t,V,$)}const E=Math.max(1,Math.round(k/.42));for(let j=0;j<E;j++){const _=(j+.5)/E,I=i[0]+x*_+(s()-.5)*.06,G=i[1]+y*_+(s()-.5)*.06,T=g(I,G),L=T+h,q=_t(I,T-.12,G),W=_t(I,L+a*b(s,.78,.88),G);Zt(o,q,W,.018,.008,4),nc(o,e,s,W.clone(),_t((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,p,m);for(const C of[-1,1]){const F=L+a*b(s,.36,.72),V=_t(I,F,G),$=_t(u*C,b(s,.08,.45),M*C).normalize();nc(o,e,s,V,$,n*.44,.21,.11,4,p,m)}}}}function l2(t,o,e,s,r,n,a,d,h=36,p=0,m=.14,g=.4){const c=a*.84*.5,f=d*.94,v=Math.min(.11,f*.18),i=Math.min(.085,c*.24),w=[],x=[],y=[];for(let _=0;_<h;_++){const I=_/h*Math.PI*2,G=Math.cos(I),T=Math.sin(I);w.push(G),x.push(T),y.push(It(s+G*n,r+T*n))}const k=(_,I,G)=>[s+w[_]*I,G,r+x[_]*I],z=n+c,S=n+c*.98,u=n+c-i,M=Math.max(.2,n-c),P=Math.max(.2,n-c*.98),A=Math.max(.2,n-c+i);for(let _=0;_<h;_++){const I=(_+1)%h,G=y[_]-.12,T=y[I]-.12,L=y[_]+p+f,q=y[I]+p+f,W=L-v,C=q-v;t.quad(k(I,z,T),k(_,z,G),k(_,S,W),k(I,S,C)),t.quad(k(I,S,C),k(_,S,W),k(_,u,L),k(I,u,q)),t.quad(k(_,M,G),k(I,M,T),k(I,P,C),k(_,P,W)),t.quad(k(_,P,W),k(I,P,C),k(I,A,q),k(_,A,L)),t.quad(k(_,A,L),k(I,A,q),k(I,u,q),k(_,u,L)),t.quad(k(I,M,T),k(_,M,G),k(_,z,G),k(I,z,T))}const E=2*Math.PI*n,j=Math.max(h*2,Math.round(E/.21));for(let _=0;_<j;_++){const I=(_+b(e,-.25,.25))/j*Math.PI*2,G=Math.cos(I),T=Math.sin(I),L=-T,q=G,W=It(s+G*n,r+T*n)+p;for(let C=0;C<3;C++){const F=(C+.5+b(e,-.18,.18))/3,V=W+d*(.14+.78*F),$=n+c*(C===2?.88:.96),N=_t(s+G*$,V,r+T*$);for(let H=0;H<2;H++){const Z=b(e,-.85,.85),ht=_t(G*b(e,.45,.95)+L*Z,b(e,-.25,.65),T*b(e,.45,.95)+q*Z);oo(o,N,ht,b(e,.16,.24),b(e,.11,.16),b(e,-1.1,1.1),b(e,.015,.035),b(e,m,g))}}for(let C=0;C<2;C++){const F=W+d*(.34+.42*C+b(e,-.06,.06)),V=Math.max(.2,n-c*.94),$=_t(s+G*V,F,r+T*V),N=b(e,-.75,.75),H=_t(-G*b(e,.45,.9)+L*N,b(e,-.15,.55),-T*b(e,.45,.9)+q*N);oo(o,$,H,b(e,.16,.23),b(e,.11,.16),b(e,-1,1),.025,b(e,m,g))}for(const C of[-c*.62,0,c*.62]){const F=n+C+b(e,-.05,.05),V=_t(s+G*F,W+d*b(e,.88,.96),r+T*F),$=_t(G*b(e,-.65,.65)+L*b(e,-.75,.75),b(e,.28,.78),T*b(e,-.65,.65)+q*b(e,-.75,.75));oo(o,V,$,b(e,.17,.25),b(e,.12,.17),b(e,-1.2,1.2),.025,b(e,m,g))}}}function rs(t,o,e,s,r,n,a,d,h,p=.24,m=5,g){const l=g??It(s,r),c=n*b(e,.34,.42),f=_t(s,l-.18,r),v=_t(s+b(e,-.14,.14),l+c*.55,r+b(e,-.14,.14)),i=_t(s+b(e,-.22,.22),l+c,r+b(e,-.22,.22));Zt(t,f,v,p*1.15,p*.92,8),Zt(t,v,i,p*.92,p*.74,8);for(let w=0;w<m;w++){const x=w/m*Math.PI*2+b(e,-.35,.35),y=a*b(e,.35,.56),k=(n-c)*b(e,.44,.65),z=i.clone().add(_t(Math.cos(x)*y,k,Math.sin(x)*y));Zt(t,i,z,p*.52,p*.32,7);for(let S=0;S<3;S++){const u=x+(S-1)*.65+b(e,-.22,.22),M=a*b(e,.32,.55),P=(n-c)*b(e,.18,.46),A=z.clone().add(_t(Math.cos(u)*M,P,Math.sin(u)*M));Zt(t,z,A,p*.28,p*.11,5);for(let E=0;E<4;E++){const j=u+(E-1.5)*.85+e()*.3,_=_t(Math.cos(j),b(e,-.15,.58),Math.sin(j)).normalize(),I=z.clone().lerp(A,.55+.45*(E/3));nc(t,o,e,I,_,b(e,.65,1.15),b(e,.42,.68),b(e,.24,.38),7,d,h)}}}}function yp(t,o,e,s,r,n,a,d=.34){const h=It(s,r),p=n*b(e,.33,.39),m=_t(s,h-.22,r),g=_t(s+b(e,-.12,.12),h+p*.54,r+b(e,-.12,.12)),l=_t(s+b(e,-.18,.18),h+p,r+b(e,-.18,.18));Zt(t,m,g,d*1.18,d*.94,8),Zt(t,g,l,d*.94,d*.78,8);const c=(i,w,x)=>{for(let y=0;y<x;y++){const k=y*2.39996+e()*.65,z=b(e,-.45,.72),S=w*b(e,.08,.68),u=Math.cos(z),M=_t(Math.cos(k)*u,Math.sin(z),Math.sin(k)*u),P=i.clone().addScaledVector(M,S),A=M.clone().add(_t(b(e,-.35,.35),b(e,-.25,.42),b(e,-.35,.35))),E=b(e,.45,.75),j=E*b(e,.68,.86);oo(o,P,A,E,j,b(e,-1.25,1.25),E*b(e,.08,.18),b(e,1.55,1.98))}},f=7;for(let i=0;i<f;i++){const w=i/f*Math.PI*2+b(e,-.24,.24),x=i%3===0,y=a*b(e,x?.3:.42,x?.5:.64),k=(n-p)*b(e,x?.48:.28,x?.68:.52),z=l.clone().add(_t(Math.cos(w)*y,k,Math.sin(w)*y));Zt(t,l,z,d*.54,d*.32,7);for(let S=0;S<4;S++){const u=w+(S-1.5)*.54+b(e,-.18,.18),M=a*b(e,.32,.56),P=(n-p)*b(e,x?.16:.04,x?.44:.34),A=z.clone().add(_t(Math.cos(u)*M,P,Math.sin(u)*M));A.y=Math.max(h+4.35,A.y),Zt(t,z,A,d*.28,d*.11,5);const E=z.clone().lerp(A,.58);c(E,.95,10);for(let j=0;j<3;j++){const _=u+(j-1)*.72+b(e,-.22,.22),I=b(e,.85,1.45),G=b(e,-.18,.78),T=z.clone().lerp(A,.7+.3*(j/2)),L=T.clone().add(_t(Math.cos(_)*I,G,Math.sin(_)*I));L.y=Math.max(h+4.15,L.y),Zt(t,T,L,.036,.012,4),c(L,1.05,14)}}}const v=h+n*.76;for(let i=0;i<18;i++){const w=i*2.39996+e()*.4,x=a*b(e,.14,.72),y=v+(1-x/(a*.85)*.55)*n*.19+b(e,-.4,.45);c(_t(s+Math.cos(w)*x,y,r+Math.sin(w)*x),1.15,10)}}function Co(t,o,e,s,r=3,n=0,a=0){if(o.length<2)return;const d=[],h=[],p=o.length;for(let u=0;u+1<p;u++){const M=o[Math.max(0,u-1)],P=o[u],A=o[u+1],E=o[Math.min(p-1,u+2)],j=e[Math.max(0,u-1)],_=e[u],I=e[u+1],G=e[Math.min(p-1,u+2)],T=u===p-2?r+1:r;for(let L=0;L<T;L++){const q=L/r,W=q*q,C=W*q,F=(V,$,N,H)=>.5*(2*$+(-V+N)*q+(2*V-5*$+4*N-H)*W+(-V+3*$-3*N+H)*C);d.push(_t(F(M.x,P.x,A.x,E.x),F(M.y,P.y,A.y,E.y),F(M.z,P.z,A.z,E.z))),h.push(Math.max(.004,F(j,_,I,G)))}}const m=d.length,g=s+1,l=[];for(let u=0;u<m;u++){const M=d[Math.max(0,u-1)],P=d[Math.min(m-1,u+1)];l.push(P.clone().sub(M).normalize())}const c=[],f=[],v=l[0],i=Math.abs(v.y)>.92?_t(1,0,0):_t(0,1,0);let w=v.clone().cross(i).normalize();for(let u=0;u<m;u++){const M=l[u],P=w.clone().addScaledVector(M,-w.dot(M));w=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?_t(1,0,0):_t(0,1,0)).normalize();const A=M.clone().cross(w).normalize();c.push(w.clone()),f.push(A)}const x=[],y=[],k=[0];for(let u=1;u<m;u++)k.push(k[u-1]+d[u].distanceTo(d[u-1]));for(let u=0;u<m;u++){const M=u/Math.max(1,m-1),P=u===0?h[1]-h[0]:u===m-1?h[m-1]-h[m-2]:(h[u+1]-h[u-1])*.5,A=u===0?Math.max(1e-4,k[1]-k[0]):u===m-1?Math.max(1e-4,k[m-1]-k[m-2]):Math.max(1e-4,(k[u+1]-k[u-1])*.5),E=P/A,j=[],_=[];for(let I=0;I<=s;I++){const G=I/s*Math.PI*2,T=Math.cos(G),L=Math.sin(G),q=c[u].clone().multiplyScalar(T).addScaledVector(f[u],L),W=n>0?1+n*(.62*Math.sin(G*5+a+M*4.2)+.38*Math.cos(G*3-a*1.3+M*6.5)):1,C=h[u]*W,F=d[u].clone().addScaledVector(q,C),V=q.clone().addScaledVector(l[u],-E).normalize();j.push(D0(F)),_.push(D0(V))}x.push(j),y.push(_)}const z=t.vertexCount;for(let u=0;u<m;u++){const M=k[u];for(let P=0;P<=s;P++)t.vertex(x[u][P],y[u][P],P/s*(2*Math.PI*h[u]),M)}for(let u=0;u+1<m;u++)for(let M=0;M<s;M++){const P=z+u*g+M,A=z+u*g+M+1,E=z+(u+1)*g+M,j=z+(u+1)*g+M+1;t.tri(P,A,j),t.tri(P,j,E)}const S=(u,M)=>{const P=M?l[u]:l[u].clone().negate(),A=D0(P),E=d[u].clone().addScaledVector(P,M?h[u]*.25:0),j=t.vertex(D0(E),A,0,0),_=t.vertexCount;for(let I=0;I<s;I++)t.vertex(x[u][I],A,0,0);for(let I=0;I<s;I++){const G=(I+1)%s;M?t.tri(j,_+I,_+G):t.tri(j,_+G,_+I)}};S(0,!1),S(m-1,!0)}function p1(t,o,e,s,r,n,a){const d=s.clone().normalize(),h=e.clone(),p=e.clone().addScaledVector(d,.1),m=e.clone().addScaledVector(d,.23),g=e.clone().addScaledVector(d,.34),l=e.clone().addScaledVector(d,.41);Co(t,[h,p,m,g,l],[r,n*.96,n*1.12,n*.88,n*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+b(o,-.28,.28),v=m.clone().add(_t(Math.cos(f)*n*.32,-.03,Math.sin(f)*n*.32)),i=v.clone().add(_t(Math.cos(f)*n*.56,b(o,.02,.09),Math.sin(f)*n*.56)),w=i.clone().add(_t(Math.cos(f)*n*.22,.05,Math.sin(f)*n*.22));Co(t,[v,i,w],[n*.46,n*.4,n*.14],10,2,.08,c)}for(let c=0;c<a;c++){const f=c/a*Math.PI*2+b(o,-.32,.32),v=n*b(o,.22,.68),i=g.clone().add(_t(Math.cos(f)*v,b(o,-.05,.04),Math.sin(f)*v)),w=b(o,.22,.42),x=b(o,.06,.18),y=i.clone().add(_t(Math.cos(f)*x*.68,w*.52,Math.sin(f)*x*.68)),k=y.clone().add(_t(Math.cos(f+b(o,-.3,.3))*x*.36,w*.48,Math.sin(f+b(o,-.3,.3))*x*.36)),z=b(o,.02,.03);if(Co(t,[i,y,k],[z,z*.58,.007],8,2),c%2===0){const S=f+(c%4===0?.65:-.65),u=b(o,.14,.24),M=y.clone().add(_t(Math.cos(S)*u*.55,u*.84,Math.sin(S)*u*.55));Co(t,[y,y.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function Mp(t,o,e,s){const r=It(e,s),n=(f,v,i)=>_t(e+f,r+v,s+i),a=[n(0,-.2,0),n(.014,.16,-.01),n(.044,.66,-.026),n(.056,1.24,-.016),n(.02,1.76,.016),n(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const v=f/5*Math.PI*2+b(o,-.22,.22),i=n(Math.cos(v)*.26,-.18,Math.sin(v)*.26),w=n(Math.cos(v)*.18,.12,Math.sin(v)*.18),x=n(Math.cos(v)*.09,.48,Math.sin(v)*.09);Co(t,[i,w,x],[.105,.078,.032],10,2)}const h=a[a.length-1];Co(t,[n(-.08,1.84,.05),n(-.22,1.96,.1),n(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[h.clone().add(_t(.04,-.04,-.02)),n(.24,2.66,-.15),n(.42,3.2,-.27),n(.48,3.68,-.34),n(.46,4.04,-.34)];Co(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),p1(t,o,p[4],_t(.06,1,-.05),.124,.182,8);const m=[p[2].clone(),n(.64,3.38,-.18),n(.79,3.68,-.09)];Co(t,m,[.106,.092,.1],12,2,.06,2.1),p1(t,o,m[2],_t(.26,.95,.14),.1,.154,7);const g=[h.clone().add(_t(-.04,-.04,.02)),n(-.24,2.62,.14),n(-.38,3.16,.25),n(-.44,3.64,.3),n(-.4,3.98,.29)];Co(t,g,[.152,.132,.118,.11,.12],12,3,.05,1.7),p1(t,o,g[4],_t(-.08,1,.06),.12,.176,8);const l=[h.clone().add(_t(-.1,.08,.06)),n(-.46,2.64,.28),n(-.76,3,.45),n(-.84,3.44,.49)];Co(t,l,[.122,.102,.092,.1],12,3,.06,2.8),p1(t,o,l[3],_t(-.18,.98,.12),.1,.152,7);const c=[h.clone().add(_t(-.02,0,-.04)),n(-.08,2.74,-.34),n(-.14,3.28,-.56),n(-.12,3.72,-.62)];Co(t,c,[.132,.112,.1,.108],12,3,.05,3.6),p1(t,o,c[3],_t(-.04,.98,-.18),.108,.156,7)}function kp(t,o,e,s,r,n,a){const d=It(r,n),h=[_t(r,d-.2,n),_t(r,d+a*.35,n),_t(r,d+a*.72,n),_t(r,d+a,n)];Co(t,h,[.3,.22,.12,.028],12,3);const p=19;for(let g=0;g<p;g++){const l=g/(p-1),c=d+kt(2.4,a-.18,l),f=kt(3.45,.38,Math.pow(l,.9)),v=g<7?8:g<14?7:6,i=g*.68;for(let w=0;w<6;w++){const x=i+w/6*Math.PI*2+b(s,-.18,.18),y=_t(r+Math.cos(x)*.14,c-.04,n+Math.sin(x)*.14),k=_t(Math.cos(x)*.85,.52,Math.sin(x)*.85);oo(e,y,k,kt(.64,.28,l),kt(.24,.13,l),b(s,-.45,.45),.035,b(s,.08,.24))}for(let w=0;w<v;w++){const x=i+w/v*Math.PI*2+b(s,-.07,.07),y=Math.cos(x),k=Math.sin(x),z=-k,S=y,u=_t(r,c,n),M=_t(r+y*f*.56,c-f*.06,n+k*f*.56),P=_t(r+y*f,c+f*.19,n+k*f);Zt(t,u,M,kt(.052,.02,l),kt(.032,.012,l),5),Zt(o,u.clone().lerp(M,.18),M.clone().add(_t(0,.03,0)),kt(.14,.06,l),kt(.11,.045,l),6),Zt(o,M.clone().add(_t(0,.03,0)),P.clone().add(_t(0,.04,0)),kt(.11,.045,l),kt(.042,.018,l),6);const A=Math.max(5,Math.round(f*4.2));for(let E=1;E<=A;E++){const j=E/A,_=j<.56?u.clone().lerp(M,j/.56):M.clone().lerp(P,(j-.56)/.44),I=kt(1,.58,j*.72)*kt(1,.48,l);for(const G of[-1,1]){const T=_t(y*.64+z*G*.74,b(s,.24,.58),k*.64+S*G*.74);oo(e,_,T,b(s,.34,.48)*I,b(s,.14,.2)*I,b(s,-.55,.55),.03,b(s,.08,.3));const L=_t(y*.42+z*G*.46,b(s,.72,1.08),k*.42+S*G*.46);oo(e,_.clone().add(_t(0,.03,0)),L,b(s,.24,.36)*I,b(s,.11,.16)*I,b(s,-.7,.7),.025,b(s,.1,.34))}}for(let E=0;E<4;E++){const j=_t(y*.78+z*(E-1.5)*.36,b(s,.55,.98),k*.78+S*(E-1.5)*.36);oo(e,P,j,kt(.38,.2,l),kt(.15,.09,l),b(s,-.45,.45),.025,b(s,.1,.32))}}}const m=_t(r,d+a-.22,n);Zt(o,m,m.clone().add(_t(0,.65,0)),.075,.014,6);for(let g=0;g<10;g++){const l=g*2.39996+s()*.22,c=m.clone().add(_t(Math.cos(l)*.05,g*.06,Math.sin(l)*.05)),f=_t(Math.cos(l)*.32,1,Math.sin(l)*.32);oo(e,c,f,b(s,.26,.38),b(s,.1,.15),b(s,-.45,.45),.02,b(s,.08,.28))}}function zp(t,o,e,s,r,n,a,d,h){const p=It(s,r),m=b(e,-.07,.07),g=b(e,-.07,.07),l=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],i=[];for(let u=0;u<f.length;u++){const M=f[u],P=u===0?p-.22:p+n*M,A=s+m*M,E=r+g*M,j=a*v[u],_=[];for(let I=0;I<c;I++){const G=I/c*Math.PI*2+l*.25,T=1+.08*Math.sin(G*2+l+M*3.1)+.05*Math.cos(G*3-l*1.4+M*4.5),L=j*T;_.push([A+Math.cos(G)*L,P,E+Math.sin(G)*L])}i.push(_)}for(let u=0;u+1<i.length;u++){const M=i[u],P=i[u+1];for(let A=0;A<c;A++){const E=(A+1)%c;t.quad(M[E],M[A],P[A],P[E])}}const w=[s+m*.97,p+n*.97,r+g*.97],x=i[i.length-1],y=[0,1,0],k=t.vertex(w,y,0,0);for(let u=0;u<c;u++){const M=(u+1)%c,P=t.vertex(x[M],y,0,0),A=t.vertex(x[u],y,0,0);t.tri(k,P,A)}const z=12;for(let u=0;u<z;u++){const M=.06+u/(z-1)*.88,P=p+n*M,A=s+m*M,E=r+g*M,j=M<.36?kt(.95,.98,M/.36):kt(.98,.22,Math.pow((M-.36)/.64,1.25)),_=a*j,I=8;for(let G=0;G<I;G++){const T=l+u*.48+G/I*Math.PI*2+b(e,-.18,.18),L=Math.cos(T),q=Math.sin(T),C=L*d+q*h>-.15?4:1,F=_t(A+L*_*.9,P,E+q*_*.9),V=-q,$=L;for(let N=0;N<C;N++){const H=F.clone().add(_t(V*b(e,-.16,.16)+L*b(e,-.04,.05),b(e,-.2,.22),$*b(e,-.16,.16)+q*b(e,-.04,.05))),Z=_t(L*b(e,.36,.72)+V*b(e,-.34,.34),b(e,.65,1.08),q*b(e,.36,.72)+$*b(e,-.34,.34)),ht=kt(.37,.23,M)*b(e,.84,1.18),gt=ht*b(e,.44,.58);oo(o,H,Z,ht,gt,b(e,-.75,.75),ht*.09,b(e,.1,.46))}}}const S=_t(s+m*.94,p+n*.92,r+g*.94);for(let u=0;u<12;u++){const M=u*2.39996+e()*.35,P=a*b(e,.06,.24),A=S.clone().add(_t(Math.cos(M)*P,b(e,-.14,.16),Math.sin(M)*P)),E=_t(Math.cos(M)*b(e,.28,.55),b(e,.75,1.05),Math.sin(M)*b(e,.28,.55)),j=b(e,.23,.33);oo(o,A,E,j,j*b(e,.46,.6),b(e,-.8,.8),j*.09,b(e,.12,.44))}}function h2(t,o,e,s,r,n=0){const a=o(t.base.ironGreen),d=o(t.base.steel),h=o(t.base.ceramicWhite),p=It(e,s)+n;Zt(a,_t(e,p-.18-n,s),_t(e,p+.04,s),.075,.075,8),X0(a,e,s,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const v of[-.1,.1])Zt(d,_t(e+f,p+.03,s+v),_t(e+f,p+.055,s+v),.012,.012,6);const m=p+r-.56;Zt(a,_t(e,p+.035,s),_t(e,p+.52,s),.095,.068,10),Zt(a,_t(e,p+.52,s),_t(e,m,s),.056,.038,10),Zt(a,_t(e,p+.49,s),_t(e,p+.55,s),.088,.078,10);const g=m+.09,l=g+.28,c=l+.19;Zt(a,_t(e,m,s),_t(e,g,s),.065,.14,6),Zt(h,_t(e,g,s),_t(e,l,s),.135,.195,6);for(let f=0;f<6;f++){const v=f/6*Math.PI*2;Zt(a,_t(e+Math.cos(v)*.142,g,s+Math.sin(v)*.142),_t(e+Math.cos(v)*.202,l,s+Math.sin(v)*.202),.011,.011,4)}Zt(a,_t(e,l,s),_t(e,c,s),.25,.025,6),Zt(a,_t(e,c,s),_t(e,c+.08,s),.024,.008,6)}function d2(t,o,e,s,r=.87){const n=o(t.redStripe),a=o(t.base.ironBlack),d=It(e,s);sc(a,e,d,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const h=.074;sc(n,e,d,s,[[h,.01],[h,r*.34],[h,r*.69],[h,r-.042],[h*.94,r-.022],[h*.72,r-.007],[h*.36,r],[0,r+.004]],20,1,r)}function f2(t,o,e,s,r=0){const n=o(t.base.painted),a=o(t.base.lifeRing),d=o(t.redStripe),h=o(t.base.ironBlack),p=o(t.base.steel),m=s[0]-e[0],g=s[1]-e[1],l=Math.hypot(m,g)||1,c=m/l,f=g/l,v=It(e[0],e[1]),i=It(s[0],s[1]);X0(h,e[0],e[1],c,f,-.21,.21,-.19,.19,v-.12,v+.08),X0(n,e[0],e[1],c,f,-.19,.19,-.17,.17,v+.08,v+1.04),X0(a,e[0],e[1],c,f,-.2,.2,-.18,.18,v+1.04,v+1.12),Zt(p,_t(e[0]-f*.17,v+.95,e[1]+c*.17),_t(e[0]-f*.25,v+.95,e[1]+c*.25),.075,.068,12);const w=-f,x=c,y=.21,k=_t(e[0]+w*y+c*.05,v+.95,e[1]+x*y+f*.05),z=_t(s[0]+w*y-c*.02,i+.95,s[1]+x*y-f*.02),S=k.distanceTo(z),u=e[0]+w*y,M=v+.95,P=e[1]+x*y,A=r*Math.PI/180,E=Math.cos(A),j=Math.sin(A),_=r>0?0:(i-v)/Math.max(.1,S),I=(gt,jt,Gt)=>[u+c*(gt*E-jt*j)+w*Gt,M+gt*j+jt*E+gt*_,P+f*(gt*E-jt*j)+x*Gt],G=2,T=2+S+.04,L=I(-.04,-.045,-.024),q=I(S,-.045,-.024),W=I(S,-.045,.024),C=I(-.04,-.045,.024),F=I(-.04,.045,-.024),V=I(S,.045,-.024),$=I(S,.045,.024),N=I(-.04,.045,.024);d.quadUV(C,W,$,N,[G,0],[T,0],[T,.09],[G,.09]),d.quadUV(q,L,F,V,[T,0],[G,0],[G,.09],[T,.09]),d.quadUV(N,$,V,F,[G,0],[T,0],[T,.05],[G,.05]),d.quadUV(L,q,W,C,[G,0],[T,0],[T,.05],[G,.05]),d.quadUV(W,q,V,$,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),d.quadUV(L,C,N,F,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const H=s[0]+w*y,Z=s[1]+x*y,ht=It(H,Z);X0(p,H,Z,c,f,-.11,.11,-.11,.11,ht-.1,ht+.025),X0(a,H,Z,c,f,-.04,.04,-.04,.04,ht+.025,ht+.91),Zt(a,_t(H,ht+.9,Z),_t(H+w*.075,ht+1.03,Z+x*.075),.018,.014,6),Zt(a,_t(H,ht+.9,Z),_t(H-w*.075,ht+1.03,Z-x*.075),.018,.014,6),X0(h,H,Z,c,f,-.09,-.04,-.04,.04,ht+.52,ht+.64)}function Sp(t,o,e){const s=o(t.carPaint),r=o(t.carGlass),n=o(t.tyre),a=o(t.base.steel),d=o(t.base.ironBlack),h=o(t.base.ceramicWhite),p=o(t.base.lifeRing),m=e.length,g=e.width,l=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),v=-f,i=c,w=m*.31,x=It(e.x-c*w,e.z-f*w),y=It(e.x+c*w,e.z+f*w),k=ee=>kt(x,y,ee/(2*w)+.5),z=(ee,Ht,je)=>[e.x+c*ee+v*je,k(ee)+Ht,e.z+f*ee+i*je],S=(ee,Ht,je,ae,Kt)=>[z(ee,Kt,je),z(Ht,Kt,je),z(Ht,Kt,ae),z(ee,Kt,ae)],u=(ee,Ht,je=!0)=>{const ae=Ht.length,Kt=Ht[0].length,Ee=Array.from({length:ae},()=>Array.from({length:Kt},()=>[0,0,0])),qe=(Yt,et,zt)=>{const ut=Ht[Yt+1][et],Et=Ht[Yt][et],Ct=Ht[Yt+1][zt],Lt=Et[0]-ut[0],Vt=Et[1]-ut[1],Xt=Et[2]-ut[2],oe=Ct[0]-ut[0],re=Ct[1]-ut[1],te=Ct[2]-ut[2],ue=Vt*te-Xt*re,he=Xt*oe-Lt*te,Xe=Lt*re-Vt*oe;for(const[xe,Jt]of[[Yt+1,et],[Yt,et],[Yt,zt],[Yt+1,zt]])Ee[xe][Jt][0]+=ue,Ee[xe][Jt][1]+=he,Ee[xe][Jt][2]+=Xe};for(let Yt=0;Yt+1<ae;Yt++)for(let et=0;et+1<Kt;et++)qe(Yt,et,et+1);const ve=ee.vertexCount;for(let Yt=0;Yt<ae;Yt++)for(let et=0;et<Kt;et++){const zt=Ee[Yt][et],ut=Math.hypot(zt[0],zt[1],zt[2])||1;ee.vertex(Ht[Yt][et],[zt[0]/ut,zt[1]/ut,zt[2]/ut],Yt/Math.max(1,ae-1),et/Math.max(1,Kt-1))}for(let Yt=0;Yt+1<ae;Yt++)for(let et=0;et+1<Kt;et++){const zt=ve+(Yt+1)*Kt+et,ut=ve+Yt*Kt+et,Et=ve+Yt*Kt+(et+1),Ct=ve+(Yt+1)*Kt+(et+1);ee.tri(zt,ut,Et),ee.tri(zt,Et,Ct)}if(je)for(let Yt=0;Yt+1<ae;Yt++)ee.quad(Ht[Yt+1][Kt-1],Ht[Yt][Kt-1],Ht[Yt][0],Ht[Yt+1][0]);const se=(Yt,et)=>{let zt=0,ut=0,Et=0;for(const oe of Yt)zt+=oe[0],ut+=oe[1],Et+=oe[2];const Ct=[zt/Kt,ut/Kt,Et/Kt],Lt=et?[c,0,f]:[-c,0,-f],Vt=ee.vertex(Ct,Lt,0,0),Xt=ee.vertexCount;for(let oe=0;oe<Kt;oe++){const re=et?ae-1:0,te=Ee[re][oe],ue=Math.hypot(te[0],te[1],te[2])||1;let he=Lt[0]*.65+te[0]/ue*.35,Xe=Lt[1]*.65+te[1]/ue*.35,xe=Lt[2]*.65+te[2]/ue*.35;const Jt=Math.hypot(he,Xe,xe)||1;ee.vertex(Yt[oe],[he/Jt,Xe/Jt,xe/Jt],0,0)}for(let oe=0;oe<Kt;oe++){const re=(oe+1)%Kt;et?ee.tri(Vt,Xt+oe,Xt+re):ee.tri(Vt,Xt+re,Xt+oe)}};se(Ht[0],!1),se(Ht[ae-1],!0)},M=(ee,Ht,je,ae,Kt,Ee,qe,ve,se,Yt,et,zt,ut)=>[z(ee,Ht,-je),z(ee,ae,-Kt),z(ee,Ee,-qe),z(ee,ve,-se),z(ee,Yt,-et),z(ee,zt,-ut),z(ee,zt,ut),z(ee,Yt,et),z(ee,ve,se),z(ee,Ee,qe),z(ee,ae,Kt),z(ee,Ht,je)],P=l>1.53,A=l<=1.47,E=P?.325:.295,j=.2,_=g*.5,I=m*.5,G=P?.24:.2,T=P?.92:.83,L=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const ee of[-1,1]){const Ht=ee*w,je=k(Ht)+E;for(const ae of[-1,1]){const Kt=ae*(_-.018),Ee=Kt-ae*j,qe=_t(e.x+c*Ht+v*Ee,je,e.z+f*Ht+i*Ee),ve=_t(e.x+c*Ht+v*Kt,je,e.z+f*Ht+i*Kt);Zt(n,qe,ve,E,E,18);const se=Kt+ae*.016,Yt=Ee-ae*.035;Zt(d,_t(e.x+c*Ht+v*Yt,je+.022,e.z+f*Ht+i*Yt),_t(e.x+c*Ht+v*se,je+.022,e.z+f*Ht+i*se),E*1.13,E*1.09,16);const et=_t(e.x+c*Ht+v*(Kt-ae*.006),je,e.z+f*Ht+i*(Kt-ae*.006)),zt=_t(e.x+c*Ht+v*(Kt+ae*.015),je,e.z+f*Ht+i*(Kt+ae*.015));Zt(a,et,zt,E*.68,E*.6,16);const ut=_t(e.x+c*Ht+v*(Kt+ae*.022),je,e.z+f*Ht+i*(Kt+ae*.022));Zt(d,zt,ut,E*.22,E*.16,10)}}nn(d,S(-I+.14,I-.14,-_+.16,_-.16,G-.04),S(-I+.1,I-.1,-_+.1,_-.1,G+.08)),s.seed=e.seed;const C=I*.43,F=A||P?-I+.28:-I*.64,V=kt(C,I-.22,.38),$=kt(C,I-.16,.74),N=[M(-I,G+.1,_*.64,G+.17,_*.76,.52,_*.81,W-.16,_*.78,W-.06,_*.7,W-.03,_*.48),M(-I+.13,G+.03,_*.82,G+.09,_*.93,.55,_*.97,W-.09,_*.94,W-.01,_*.86,W+.02,_*.66),M(F,G,_*.89,G+.06,_*.97,.56,_,T-.08,_*.98,T,_*.91,T+.03,_*.72),M(kt(F,C,.34),G,_*.9,G+.06,_*.98,.55,_,T-.08,_*.98,T,_*.91,T+.025,_*.74),M(kt(F,C,.72),G,_*.9,G+.06,_*.98,.55,_,T-.08,_*.97,T-.01,_*.9,T+.02,_*.72),M(C,G,_*.89,G+.06,_*.97,.54,_,L-.06,_*.96,L+.01,_*.88,L+.055,_*.62),M(V,G+.01,_*.88,G+.07,_*.96,.51,_*.98,kt(L,q,.3)-.05,_*.93,kt(L,q,.28),_*.84,kt(L,q,.24)+.048,_*.56),M($,G+.02,_*.84,G+.08,_*.92,.47,_*.94,kt(L,q,.74)-.04,_*.88,kt(L,q,.74)+.01,_*.78,kt(L,q,.72)+.045,_*.5),M(I-.13,G+.04,_*.76,G+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),M(I,G+.09,_*.58,G+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];u(s,N,!0);const H=I*.06,Z=P?-I+.34:A?-I+.42:-I*.44,ht=kt(Z,H,.52),gt=P?-I+.14:A?-I+.16:-I*.64,jt=C-.01,Gt=_*.88,yt=_*.69,$t=_*.5,Bt=l-.06,ye=(ee,Ht,je,ae,Kt,Ee,qe)=>[z(ee,Ht,-Kt),z(ee,je,-Ee),z(ee,ae,-qe),z(ee,ae,qe),z(ee,je,Ee),z(ee,Ht,Kt)],Wt=kt(T,Bt,.54),ie=kt(Gt,yt,.46)+.025;u(r,[ye(gt,T-.02,T+.04,T+.08,Gt*.82,Gt*.78,Gt*.7),ye(kt(gt,Z,.65),T-.02,kt(T,Bt,.48),kt(T,Bt,.82),Gt*.94,ie*.94,yt*.96),ye(Z+.06,T-.02,Wt,Bt-.008,Gt,ie,yt),ye(ht,T-.02,Wt+.01,Bt+.006,Gt,ie+.01,yt+.008),ye(H-.04,T-.02,Wt,Bt-.01,Gt*.98,ie*.98,yt*.98),ye(kt(H,jt,.58),T-.02,kt(T,Bt,.36),kt(T,Bt,.56),Gt*.94,Gt*.86,yt*.95),ye(jt,T-.02,T+.03,T+.06,Gt*.84,Gt*.78,Gt*.68)],!1);const Me=(ee,Ht,je,ae,Kt)=>[z(ee,Ht-.018,-ae),z(ee,Ht,-ae*.94),z(ee,kt(Ht,je,.68),-kt(ae,Kt,.55)),z(ee,je,-Kt),z(ee,je,Kt),z(ee,kt(Ht,je,.68),kt(ae,Kt,.55)),z(ee,Ht,ae*.94),z(ee,Ht-.018,ae)];u(s,[Me(Z-.04,Bt-.018,l-.038,yt*.98,$t*.92),Me(Z+.18,Bt+.002,l-.006,yt+.014,$t+.02),Me(ht,Bt+.012,l+.008,yt+.018,$t+.025),Me(H-.16,Bt+.004,l-.008,yt+.012,$t+.015),Me(H+.04,Bt-.02,l-.044,yt*.97,$t*.9)],!0);for(const ee of[-1,1]){const Ht=ee*(Gt*.85),je=ee*(yt*.96),ae=ee*(Gt*.96),Kt=ee*(yt*.98);Zt(s,_t(...z(jt,T-.01,Ht)),_t(...z(H,Bt,je)),.032,.026,8);const Ee=kt(Z,H,.5);Zt(d,_t(...z(Ee,T-.01,ae)),_t(...z(Ee,Bt,Kt)),.03,.026,8),Zt(s,_t(...z(gt+.05,T-.01,ae)),_t(...z(Z+.04,Bt,Kt)),.052,.042,8);const qe=C-.16,ve=_t(...z(qe,T+.01,ee*(_*.91))),se=_t(...z(qe-.03,T+.048,ee*(_+.1)));Zt(d,ve,se,.016,.014,6);const Yt=Math.min(ee*(_+.03),ee*(_+.14)),et=Math.max(ee*(_+.03),ee*(_+.14)),zt=Math.min(ee*(_+.045),ee*(_+.125)),ut=Math.max(ee*(_+.045),ee*(_+.125));nn(s,S(qe-.08,qe+.02,Yt,et,T+.018),S(qe-.06,qe+.01,zt,ut,T+.095))}nn(d,S(I-.09,I-.002,-.44,.44,G+.08),S(I-.1,I+.004,-.4,.4,G+.18)),nn(d,S(I-.09,I+.005,-.33,.33,q-.155),S(I-.11,I-.008,-.3,.3,q-.055));for(const ee of[-1,1]){const Ht=ee*.33,je=ee*(_*.77),ae=ee*(_*.95),Kt=Math.min(Ht,je),Ee=Math.max(Ht,je),qe=q-.135,ve=q-.048;nn(d,S(I-.11,I+.002,Kt,Ee,qe-.014),S(I-.13,I-.012,Kt,Ee,ve+.014));const se=ee>0?[z(I+.008,qe,Ht),z(I-.045,qe+.01,je)]:[z(I-.045,qe+.01,je),z(I+.008,qe,Ht)],Yt=ee>0?[z(I-.012,ve,Ht),z(I-.07,ve+.015,je)]:[z(I-.07,ve+.015,je),z(I-.012,ve,Ht)];h.quad(se[1],se[0],Yt[0],Yt[1]);const et=z(I-.045,qe+.01,je),zt=z(I-.23,qe+.042,ae),ut=z(I-.07,ve+.015,je),Et=z(I-.26,ve+.048,ae);ee>0?h.quad(zt,et,ut,Et):h.quad(et,zt,Et,ut);const Ct=ee*(_*.81),Lt=ee*(_*.965),Vt=W-.21,Xt=W-.09,oe=Math.min(Ht,Ct),re=Math.max(Ht,Ct);nn(d,S(-I-.006,-I+.08,oe,re,Vt-.012),S(-I+.006,-I+.095,oe,re,Xt+.012));const te=z(-I-.01,Vt,Ht),ue=z(-I+.042,Vt+.01,Ct),he=z(-I+.01,Xt,Ht),Xe=z(-I+.064,Xt+.01,Ct);ee>0?p.quad(te,ue,Xe,he):p.quad(ue,te,he,Xe);const xe=z(-I+.23,Vt+.025,Lt),Jt=z(-I+.24,Xt+.025,Lt);ee>0?p.quad(ue,xe,Jt,Xe):p.quad(xe,ue,Xe,Jt)}nn(d,S(-I-.002,-I+.09,-_*.6,_*.6,G+.08),S(-I+.008,-I+.1,-_*.64,_*.64,G+.17)),nn(h,S(I-.025,I+.01,-.23,.23,G+.16),S(I-.03,I+.008,-.23,.23,G+.255)),nn(h,S(-I-.01,-I+.025,-.23,.23,G+.2),S(-I-.008,-I+.03,-.23,.23,G+.295))}function br(t,o,e,s,r,n,a,d,h,p,m){const g=e(t),l=e(o.base.ironBlack),c=e(o.tyre),f=-a,v=n,i=m??It(s,r),w=d*.5,x=h*.5;for(const k of[-1,1])for(const z of[-1,1]){const S=s+n*k*(w-.16)+f*z*(x-.16),u=r+a*k*(w-.16)+v*z*(x-.16);Zt(c,_t(S-n*.03,i+.1,u-a*.03),_t(S+n*.03,i+.1,u+a*.03),.1,.1,8)}const y=(k,z,S)=>[s+n*k+f*S,i+z,r+a*k+v*S];nn(g,[y(-w+.07,.18,-x+.07),y(w-.07,.18,-x+.07),y(w-.07,.18,x-.07),y(-w+.07,.18,x-.07)],[y(-w+.02,p-.16,-x+.02),y(w-.02,p-.16,-x+.02),y(w-.02,p-.16,x-.02),y(-w+.02,p-.16,x-.02)]),X0(g,s,r,n,a,-w-.02,w+.02,-x-.02,x+.02,i+p-.16,i+p-.08),nn(g,[y(-w,p-.08,-x),y(w,p-.08,-x),y(w,p-.08,x),y(-w,p-.08,x)],[y(-w+.1,p,-x+.08),y(w-.1,p,-x+.08),y(w-.1,p,x-.08),y(-w+.1,p,x-.08)]);for(const k of[-1,1])Zt(l,_t(s+n*k*(w-.02),i+p*.56,r+a*k*(w-.02)),_t(s+n*k*(w+.07),i+p*.56,r+a*k*(w+.07)),.032,.028,6);X0(l,s,r,n,a,-w*.6,w*.6,x+.01,x+.05,i+p-.14,i+p-.1)}function Pp(t,o,e,s,r,n){const a=o(t.greenIgloo),d=o(t.base.ironBlack),h=o(t.base.steel),p=It(e,s);Zt(d,_t(e,p-.08,s),_t(e,p+.1,s),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<m.length;f++)Zt(a,_t(e,p+m[f][0],s),_t(e,p+m[f+1][0],s),m[f][1],m[f+1][1],12);Zt(h,_t(e,p+1.63,s),_t(e,p+1.78,s),.06,.04,8);const g=Math.hypot(r,n)||1,l=r/g,c=n/g;Zt(d,_t(e+l*.56,p+1.16,s+c*.56),_t(e+l*.69,p+1.2,s+c*.69),.14,.13,10)}function Ap(t,o,e,s,r,n){const a=o(t.base.timberBench),d=o(t.base.ironBlack),h=It(e,s),p=Math.hypot(r,n)||1,m=r/p,l=n/p,c=-m,f=1.55;for(let v=0;v<4;v++){const i=-.15+v*.105;X0(a,e,s,l,c,-f*.5,f*.5,i-.044,i+.044,h+.425,h+.458)}for(let v=0;v<3;v++){const i=-.22-v*.025,w=h+.54+v*.115;X0(a,e,s,l,c,-f*.5,f*.5,i-.016,i+.016,w,w+.088)}for(const v of[-f*.5+.14,f*.5-.14])X0(d,e,s,l,c,v-.024,v+.024,.15,.2,h-.08,h+.44),X0(d,e,s,l,c,v-.024,v+.024,-.25,-.2,h-.08,h+.86),X0(d,e,s,l,c,v-.02,v+.02,-.22,.19,h+.39,h+.43),X0(d,e,s,l,c,v-.022,v+.022,-.22,.18,h+.61,h+.645),X0(d,e,s,l,c,v-.018,v+.018,.14,.18,h+.43,h+.62)}function Ip(t,o,e,s,r,n){const a=o(t.base.steel),d=o(t.base.ceramicWhite),h=o(t.base.ironBlack),p=o(t.carGlass),m=It(e,s),g=Math.hypot(r,n)||1,l=r/g,c=n/g,f=c,v=-l,i=3.25;Zt(a,_t(e,m-.15,s),_t(e,m+i,s),.042,.036,10);const w=m+.84,x=m+2.28;X0(a,e,s,f,v,-.37,.37,.04,.072,w-.02,x+.02),X0(d,e,s,f,v,-.34,.34,.072,.08,w,x),X0(d,e,s,f,v,-.34,.34,.032,.04,w,x),X0(h,e,s,f,v,-.055,.055,.02,.14,m+2.7,m+2.79);const y=m+i;Zt(h,_t(e,y-.02,s),_t(e+l*.42,y+.13,s+c*.42),.034,.028,6);const k=e+l*.44,z=s+c*.44,S=y+.14,u=(M,P,A)=>[k+f*M+l*A,S+P+A*.3,z+v*M+c*A];nn(h,[u(-.14,-.025,-.34),u(.14,-.025,-.34),u(.14,-.025,.34),u(-.14,-.025,.34)],[u(-.14,.025,-.34),u(.14,.025,-.34),u(.14,.025,.34),u(-.14,.025,.34)]),nn(p,[u(-.12,.025,-.31),u(.12,.025,-.31),u(.12,.025,.31),u(-.12,.025,.31)],[u(-.12,.034,-.31),u(.12,.034,-.31),u(.12,.034,.31),u(-.12,.034,.31)]),nn(d,[u(-.1,-.034,.02),u(.1,-.034,.02),u(.1,-.034,.3),u(-.1,-.034,.3)],[u(-.1,-.024,.02),u(.1,-.024,.02),u(.1,-.024,.3),u(-.1,-.024,.3)])}function _p(t,o,e,s,r,n){const a=o(t.base.steel),d=o(t.disabledBlue),h=o(t.sign("wheelchair")),p=It(e,s),m=Math.hypot(r,n)||1,g=r/m,l=n/m,c=l,f=-g,v=2.15;Zt(a,_t(e,p-.14,s),_t(e,p+v,s),.032,.03,12);const i=.25,w=p+v-.5,x=p+v;X0(a,e,s,c,f,-i,i,.024,.042,w,x),X0(d,e,s,c,f,-.242,i-.008,.042,.05,w+.008,x-.008);const y=(z,S,u)=>[e+c*z+g*u,S,s+f*z+l*u],k=i-.008;h.quadUV(y(-k,w+.008,.052),y(k,w+.008,.052),y(k,x-.008,.052),y(-k,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Ep(t,o){var p;const e=Ot(39601),s=o(t.base.bark),r=o(t.base.palmBark),n=o(t.base.timberGreen),a=o(t.base.foliageCore),d=o(t.leaf),h=wc(e,.55,(m,g,l,c,f)=>Zt(s,m,g,l,c,f),(m,g,l,c,f,v,i)=>Mc(d,m,g,l,c,f,v,i));{const[m,g]=Or,l=.16;l2(a,d,e,m,g,4.45,.85,.78,36,l,.14,.4);const c=is.island.tallPalm;as(r,n,d,e,c.x,c.z,c.height,18);const f=is.island.euphorbia;wp(s,n,e,f.x,f.z,f.height,l);for(const v of is.island.plants){const[i,w]=v.at;Ga(r,n,d,e,i,w,v.scale,l)}for(const[v,i,w]of[[m+1.55,g-1.25,.95],[m-1.35,g+1.85,.85],[m+2,g+.15,.8]])ni(s,d,e,v,i,w,l)}{const m=is.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<B1.length;S++){const[u,M]=B1[S],P=(p=m[S])==null?void 0:p.at,A=Number.isFinite(u)?u:P?P[0]:-80,E=Number.isFinite(M)?M:P?P[1]:-30;as(r,n,d,e,A,E,g[S%g.length],16)}bp(a,d,e);const l=va.junctionLawn,[c,f]=P0(l.pollardedTree.s,l.pollardedTree.o);Mp(s,e,c,f);{const[S,u]=P0(129.6,-6.4),M=It(S,u),P=(I,G,T)=>_t(S+I,M+G,u+T);Co(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const I of E){const G=b(e,.95,1.35),T=A.clone().add(_t(Math.cos(I)*G*.55,b(e,.45,.72),Math.sin(I)*G*.55)),L=A.clone().add(_t(Math.cos(I)*G,b(e,.95,1.32),Math.sin(I)*G));Co(s,[A,T,L],[.095,.062,.028],8,2),Ta(a,L.x,L.y+.12,L.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=b(e,-.25,.85),F=Math.cos(C),V=_t(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),$=L.clone().addScaledVector(V,b(e,.12,.58)),N=b(e,.24,.36);oo(d,$,V,N,N*.58,b(e,-1,1),.03,b(e,.38,.78))}}Ta(a,S,M+3.2,u,.92,.42,.92,10,6);for(let I=0;I<26;I++){const G=I*2.39996+e()*.35,T=b(e,.15,1.45),L=_t(S+Math.cos(G)*T,M+b(e,2.85,3.68),u+Math.sin(G)*T),q=_t(Math.cos(G)*.75,b(e,.1,.85),Math.sin(G)*.75),W=b(e,.24,.38);oo(d,L,q,W,W*.56,b(e,-1.1,1.1),.03,b(e,.4,.8))}const[j,_]=P0(129.1,-7.2);ja(n,d,e,j,_,.52)}const[v,i]=P0(l.featheryTree.s,l.featheryTree.o);rs(s,d,e,v,i,4.6,2.1,.34,.74,.18,5);const[w,x]=P0(l.birdOfParadise.s,l.birdOfParadise.o);ja(n,d,e,w,x,.8);const[y,k]=va.junctionLantern.at,z=Math.max(.14,oi(y,k)+.055-It(y,k));h2(t,o,y,k,va.junctionLantern.height,z);for(const S of is.westStripTrees.items){const[u,M]=S.at,P=oi(u,M);S.kind==="palm"?as(r,n,d,e,u,M,9.4*S.scale,16,P):rs(s,d,e,u,M,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,P)}for(const[S,u]of[[10,24],[32,46],[54,68],[82,95]])xr(a,s,d,e,[ms(S,3.65),ms(u,3.65)],.55,.65,!1,0,.16,.38,oi)}{const m=o(t.plaster),g=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,f=-41.25,v=7.75,[i,w]=co(0,0),[x,y]=co(0,-1),k=Math.hypot(x-i,y-w)||1,z=(x-i)/k,S=(y-w)/k,u=(G,T)=>{const L=Math.abs(T-G),q=[],W=Math.max(2,Math.round(L/4));for(let N=0;N<=W;N++)q.push(co(kt(G,T,N/W),v));Xa(a,d,e,q,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,F=T-.4;if(F<=C)return;const $=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<$;N++){const H=$>1?N/($-1):.5,Z=kt(C,F,H),ht=N===0||N===$-1,gt=ht?.04:b(e,0,.16),[jt,Gt]=co(Z,v+gt),yt=5.1+.55*Math.sin(Z*.14+.5)+.32*Math.cos(Z*.33)+b(e,-.28,.34),$t=Math.max(4.35,Math.min(6.1,yt)),Bt=ht?.6:b(e,.6,.7);zp(a,d,e,jt,Gt,$t,Bt,z,S)}};u(-98,c-.38),u(f+.38,-11.2);{const G=co(c,v),T=co(f,v),L=T[0]-G[0],q=T[1]-G[1],W=Math.hypot(L,q)||1,C=L/W,F=q/W,V=co((c+f)*.5,v),$=It(V[0],V[1]);for(const H of[c-.18,f+.18]){const[Z,ht]=co(H,v-.1),gt=It(Z,ht);X0(m,Z,ht,C,F,-.18,.18,-.2,.2,gt-.16,gt+2.28),X0(m,Z,ht,C,F,-.22,.22,-.24,.24,gt+2.28,gt+2.36)}const N=9;for(let H=0;H<N;H++){const Z=kt(-W*.48,W*.48,H/N),ht=kt(-W*.48,W*.48,(H+.86)/N);X0(g,V[0],V[1],C,F,Z,ht,-.028,.028,$+.05,$+2.02)}X0(g,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+.35,$+.47),X0(g,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+1.56,$+1.68),X0(l,V[0],V[1],C,F,W*.34,W*.46,-.06,.06,$+1.02,$+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,T,L,q]of M)yp(s,d,e,G,T,L,q,.34);for(const G of is.eastRoadTrees.items.slice(0,4)){const[T,L]=G.at;rs(s,d,e,T,L,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];as(r,n,d,e,P,A,11.2,18,It(P,A)+.195);const[E,j]=co(2.6,-5.6),[_,I]=co(8.2,-4.4);as(r,n,d,e,E,j,11.8,18),as(r,n,d,e,_,I,10.6,16)}{const m=en.parterre.corners,[g,l,c,f]=m,v=(g[0]+l[0]+c[0]+f[0])/4,i=(g[1]+l[1]+c[1]+f[1])/4,w=l[0]-g[0],x=l[1]-g[1],y=Math.hypot(w,x)||1,k=w/y,z=x/y,S=f[0]-g[0],u=f[1]-g[1],M=Math.hypot(S,u)||1,P=S/M,A=u/M,E=y*.5,j=M*.5,_=(ve,se)=>[v+k*ve+P*se,i+z*ve+A*se],I=en.parterre.hedge.inset,G=E-I,T=j-I;xr(a,s,d,e,[_(-G,-T),_(G,-T),_(G,T),_(-G,T)],.55,.65,!0,.04,.14,.36);const[L,q]=en.parterre.fountain.centre;l2(a,d,e,L,q,en.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const ve of[-1,1])for(const se of[-1,1]){const Yt=[_(ve*(G-1.15),se*(T-1.25)),_(ve*.9,se*(T-1.25)),_(ve*.9,se*3.8),_(ve*(G-1.15),se*1.6)];xr(a,s,d,e,Yt,.32,.44,!0,.04,.14,.38);const[et,zt]=_(ve*(G-2),se*(T-2.3));h.shrub(_t(et,It(et,zt)-.1,zt),ve*2+se,.52,.55,1.68)}const[W,C]=en.parterre.nwCorner.topiaryAt,F=It(W,C);Zt(s,_t(W,F-.14,C),_t(W,F+.55,C),.13,.1,8),Zt(a,_t(W,F+.42,C),_t(W,F+1.38,C),.56,.54,12);for(let ve=0;ve<18;ve++){const se=ve/18*Math.PI*2,Yt=F+.48+ve%3*.32;nc(s,d,e,_t(W,Yt,C),_t(Math.cos(se),.25,Math.sin(se)).normalize(),.52,.22,.12,4,.12,.34)}const[V,$]=en.parterre.nwCorner.yuccaAt;ni(s,d,e,V,$,.72);const N=.18;Xa(a,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Xa(a,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const ve of is.southEnd.plants){const[se,Yt]=ve.at;ve.kind==="norfolk_pine"?kp(s,a,d,e,se,Yt,13.5):ve.kind==="fan_palm"?Ga(r,n,d,e,se,Yt,ve.scale,N):ve.kind==="bird_of_paradise"?ja(n,d,e,se,Yt,ve.scale*1.12,N):as(r,n,d,e,se,Yt,9.2*ve.scale,16,It(se,Yt)+N)}ja(n,d,e,-47.4,32.2,1.18,N),ja(n,d,e,-48.6,33.3,1.05,N),Ga(r,n,d,e,-49.7,33.6,.88,N),Ga(r,n,d,e,-55.4,34.6,.86,N),ni(s,d,e,-47,32.5,.78,N);const ht=en.courtyard;rs(s,d,e,ht.shadeTree.at[0],ht.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),as(r,n,d,e,ht.officePalm.at[0],ht.officePalm.at[1],10.6,16);for(const ve of ht.southPalms)Ga(r,n,d,e,ve.at[0],ve.at[1],ve.scale);const[gt,jt]=xo.binYard.front,Gt=jt[0]-gt[0],yt=jt[1]-gt[1],$t=Math.hypot(Gt,yt)||1,Bt=Gt/$t,ye=yt/$t,Wt=-.8547,ie=.5191,Me=(ve,se)=>[gt[0]+Bt*ve+Wt*se,gt[1]+ye*ve+ie*se],ee=It((gt[0]+jt[0])*.5,(gt[1]+jt[1])*.5),Ht=ee+2.72;for(const[ve,se]of[[3.75,.34],[10.4,-.32]]){const[Yt,et]=Me(ve,se),[zt,ut]=Me(ve+.15,se*.6),[Et,Ct]=Me(ve+.3,.02),Lt=_t(Yt,It(Yt,et)-.16,et),Vt=_t(zt,ee+1.35,ut),Xt=_t(Et,Ht+.12,Ct);Co(s,[Lt,Vt,Xt],[.09,.068,.05],10,2)}{const[se,Yt]=Me(.25,.04);let et=_t(se,Ht+.12,Yt);for(let zt=1;zt<=12;zt++){const ut=kt(.25,13.85,zt/12),[Et,Ct]=Me(ut,.05+.08*Math.sin(ut*1.1)),Lt=_t(Et,Ht+.12+.07*Math.cos(ut*1.4),Ct);Zt(s,et,Lt,.042,.034,6),et=Lt}}const je=36;for(let ve=0;ve<je;ve++){const se=ve/(je-1),Yt=kt(.28,13.82,se),[et,zt]=Me(Yt,.1+.07*Math.sin(Yt*1.35)),ut=Math.exp(-Math.pow((Yt-4.8)/2.6,2))*.14,Et=.8+.15*Math.sin(Yt*.85+.3)+.1*Math.cos(Yt*1.95-.6)+ut+b(e,-.05,.05),Ct=Math.max(.62,Math.min(1.12,Et)),Lt=b(e,.44,.62);Ta(a,et+Wt*.06,Ht+Ct*.36,zt+ie*.06,.34,Ct*.42,.34,8,5);for(let Xt=0;Xt<32;Xt++){const oe=Xt*2.39996+e()*.45,re=b(e,-.12,.96),te=Math.cos(re),ue=_t(Math.cos(oe)*te,Math.sin(re),Math.sin(oe)*te),he=b(e,-.34,.34),Xe=b(e,-.32,Lt*.82),xe=b(e,.02,Ct*.92),Jt=_t(et+Bt*he+Wt*Xe,Ht+xe,zt+ye*he+ie*Xe),Re=Xt%6===0,e0=Re?b(e,.12,.17):b(e,.14,.2);oo(d,Jt,ue,e0,e0*b(e,.62,.78),b(e,-1.3,1.3),e0*.13,Re?b(e,1.06,1.44):b(e,.22,.62))}const Vt=.44+.08*Math.sin(Yt*1.4+.9)+b(e,-.05,.06);for(let Xt=0;Xt<16;Xt++){const oe=(Xt+b(e,.05,.95))/16,re=-oe*Vt,te=kt(.4,.16,oe)+b(e,-.05,.07),ue=b(e,-.26,.26),he=_t(et+Bt*ue+Wt*te,Ht+.14+re,zt+ye*ue+ie*te),Xe=_t(Wt*b(e,.32,.78)+Bt*b(e,-.45,.45),b(e,-.96,-.22),ie*b(e,.32,.78)+ye*b(e,-.45,.45)),xe=Xt%6===1,Jt=xe?b(e,.11,.16):b(e,.13,.19);oo(d,he,Xe,Jt,Jt*b(e,.6,.76),b(e,-1.1,1.1),Jt*.13,xe?b(e,1.06,1.44):b(e,.22,.6))}for(let Xt=0;Xt<7;Xt++){const oe=(Xt+.5)/7,re=_t(et-Wt*b(e,.18,.36)+Bt*b(e,-.22,.22),Ht+.14-oe*.36,zt-ie*b(e,.18,.36)+ye*b(e,-.22,.22)),te=_t(-Wt*.55+Bt*b(e,-.35,.35),b(e,-.75,.15),-ie*.55+ye*b(e,-.35,.35)),ue=Xt===0,he=b(e,.13,.19);oo(d,re,te,he,he*.68,b(e,-1,1),he*.12,ue?b(e,1.08,1.42):b(e,.24,.56))}}const ae=xo.binStoreDetails.front.shrub;xr(a,s,d,e,[Me(ae.from,.48),Me(ae.to,.48)],ae.depth,ae.height,!1,0,.12,.34);const Kt=xo.binStoreDetails.front.planter,[Ee,qe]=Me(Kt.t,.375);h.shrub(_t(Ee,ee+.42,qe),9.1,Kt.plantHeight,.42,1.24)}{const[m,g]=Yo.barriers;f2(t,o,m.pivot,m.restPost,0),m.bollard&&d2(t,o,m.bollard[0],m.bollard[1],.87),f2(t,o,g.pivot,g.restPost,68);const[l,c]=fn.lantern.at;h2(t,o,l,c,3.55,.05);{const Kt=cs.frame.origin,Ee=cs.frame.toward,qe=a0(Kt,[Ee[0]-Kt[0],Ee[1]-Kt[1]]),ve=(se,Yt)=>pt(qe,se,1.25);Xa(a,d,e,[ve(.85),ve(3.55),ve(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Kt=fn.juanGrisMouth.planter,[Ee,qe]=Kt.at,ve=It(Ee,qe);h.climber(_t(Ee,ve+Kt.height-.12,qe),_t(Ee-.15,ve+1.05,qe-.1),_t(Ee-.42,ve+1.78,qe-.2),1.26);for(let se=0;se<26;se++){const Yt=se/26,et=_t(Ee-Yt*.48+b(e,-.18,.18),ve+Kt.height+.16+Yt*1.18,qe-Yt*.22+b(e,-.12,.18)),zt=_t(b(e,-.6,.6),b(e,-.35,.75),b(e,.2,.9)),ut=se%4===0,Et=ut?b(e,.11,.16):b(e,.12,.18);oo(d,et,zt,Et,Et*.68,b(e,-1.1,1.1),.02,ut?b(e,1.06,1.44):b(e,.24,.58))}}{rs(s,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Kt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Ee,qe]=fn.juanGrisMouth.plaque.face;for(let se=0;se+1<Kt.length;se++){const Yt=Kt[se],et=Kt[se+1],zt=4;for(let ut=0;ut<zt;ut++){const Et=(ut+.5)/zt,Ct=kt(Yt[0],et[0],Et)-Ee*.14,Lt=kt(Yt[1],et[1],Et)-qe*.14,Vt=It(Ct,Lt)+1.96;Ta(a,Ct,Vt+.18,Lt,.28,.22,.28,7,4);for(let Xt=0;Xt<19;Xt++){const oe=Xt%4===0,re=_t(Ct+b(e,-.35,.35)+Ee*b(e,-.22,.28),Vt+b(e,-.22,.52),Lt+b(e,-.35,.35)+qe*b(e,-.22,.28)),te=_t(Ee*b(e,-.2,.85)+b(e,-.4,.4),b(e,-.45,.85),qe*b(e,-.2,.85)+b(e,-.4,.4)),ue=oe?b(e,.12,.17):b(e,.13,.2);oo(d,re,te,ue,ue*.7,b(e,-1.2,1.2),ue*.12,oe?b(e,1.06,1.44):b(e,.22,.6))}}}const ve=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[se,Yt,et]of ve)as(r,n,d,e,se,Yt,et,16);rs(s,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),rs(s,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,v=.22;for(const Kt of fn.planting){const[Ee,qe]=Kt.at;Kt.kind==="bird_of_paradise"?ja(n,d,e,Ee,qe,Kt.scale,f):Kt.kind==="cycad"?Ga(r,n,d,e,Ee,qe,Kt.scale*.65,f):Kt.kind==="feathery_tree"?rs(s,d,e,Ee,qe,5.4*Kt.scale,2.3*Kt.scale,.32,.68,.17,4,It(Ee,qe)+f):Kt.kind==="bougainvillea"&&h.shrub(_t(Ee,It(Ee,qe)+v-.04,qe),Ee,1.2*Kt.scale,.85*Kt.scale,1.28)}{const Kt=T2.surfaces.find(se=>se.id==="picasso-entry-planter"),Ee=(Kt==null?void 0:Kt.outline)??[],qe=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],ve=o(t.base.bark);for(const[se,Yt,et]of qe){const zt=It(se,Yt)+v;Ta(ve,se,zt+.02,Yt,et*.92,.075,et*.92,8,4),Ta(a,se,zt+et*.32,Yt,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const Et=ut*2.39996+e()*.5,Ct=et*b(e,.1,.95),Lt=zt+b(e,.05,et*.88),Vt=_t(se+Math.cos(Et)*Ct,Lt,Yt+Math.sin(Et)*Ct),Xt=_t(Math.cos(Et)*b(e,.35,.95),b(e,.25,.95),Math.sin(Et)*b(e,.35,.95)),oe=ut%5===0,re=oe?b(e,.09,.14):b(e,.11,.18);oo(d,Vt,Xt,re,re*.72,b(e,-1.1,1.1),.02,oe?b(e,1.08,1.44):b(e,.16,.56))}}for(const[se,Yt]of Ee){const et=kt(se,-112,.28),zt=kt(Yt,-64.3,.28);if(Math.hypot(et- -111.8,zt- -64.1)<.42)continue;const ut=It(et,zt)+v;for(let Et=0;Et<8;Et++){const Ct=Et*2.39996+e()*.4,Lt=_t(et+Math.cos(Ct)*.14,ut+b(e,.04,.18),zt+Math.sin(Ct)*.14),Vt=_t(Math.cos(Ct)*.7,b(e,.3,.9),Math.sin(Ct)*.7),Xt=b(e,.1,.16);oo(d,Lt,Vt,Xt,Xt*.7,b(e,-1,1),.018,Et===0?b(e,1.1,1.42):b(e,.18,.54))}}}for(const Kt of H2)Sp(t,o,Kt);const[i,w]=Yo.southRow.points,x=a0(i,[w[0]-i[0],w[1]-i[1]]),[y,k]=pt(x,6.35,2.05);_p(t,o,y,k,-x.cx,-x.cz);const[z,S]=pt(x,-1.55,1.85);d2(t,o,z,S,.87);const[u,M]=en.parterre.nwCorner.benchAt;Ap(t,o,u,M,-.85,.52);const[P,A]=en.parterre.nwCorner.signAt;Ip(t,o,P,A,-.52,-.85);const[E,j]=xo.binYard.front,_=j[0]-E[0],I=j[1]-E[1],G=Math.hypot(_,I)||1,T=_/G,L=I/G,q=xo.frame.east,W=It((E[0]+j[0])*.5,(E[1]+j[1])*.5)+.02,C=xo.binStoreDetails.containers,[F,V,$]=C.size;for(let Kt=0;Kt<C.count;Kt++){const Ee=kt(C.from,C.to,Kt/Math.max(1,C.count-1)),qe=E[0]+T*Ee+q[0]*C.inward,ve=E[1]+L*Ee+q[1]*C.inward;br(t.yellowBin,t,o,qe,ve,T,L,F,V,$,W)}{const Kt=o(t.base.ironBlack),Ee=o(t.base.ceramicWhite),qe=xo.binStoreDetails.inside.lantern,ve=-11.5+qe.fromNorthWall,[se,Yt]=co(ve,-.14),[et,zt]=co(ve,-.14-qe.out),ut=Math.min(W+qe.y,W+2.35);X0(Kt,se,Yt,T,L,-.05,.05,-.02,.02,ut-.34,ut+.08),Zt(Kt,_t(se,ut,Yt),_t(et,ut,zt),.018,.016,6),Zt(Kt,_t(se,ut-.3,Yt),_t(kt(se,et,.72),ut,kt(Yt,zt,.72)),.013,.012,5),Zt(Kt,_t(et,ut,zt),_t(et,ut+.08,zt),.04,.1,6),Zt(Ee,_t(et,ut+.08,zt),_t(et,ut+.32,zt),.1,.15,6),Zt(Kt,_t(et,ut+.32,zt),_t(et,ut+.48,zt),.19,.02,6)}const N=[-34.24,9.81],H=[-5.33,43.75],Z=Math.hypot(H[0]-N[0],H[1]-N[1])||1,ht=(H[0]-N[0])/Z,gt=(H[1]-N[1])/Z,jt=-gt,Gt=ht,yt=(Kt,Ee)=>[N[0]+ht*Kt+jt*Ee,N[1]+gt*Kt+Gt*Ee];for(const Kt of[17.4,19.3]){const[Ee,qe]=yt(Kt,1.05);Pp(t,o,Ee,qe,jt,Gt)}const[$t,Bt]=yt(21.4,1);br(t.disabledBlue,t,o,$t,Bt,ht,gt,1.32,1.04,1.44);const[ye,Wt]=yt(23.1,1);br(t.yellowBin,t,o,ye,Wt,ht,gt,1.32,1.04,1.44);const[ie,Me,ee]=E1.containers.size,Ht=Math.atan2(49.6-48.9,-6.6- -8),je=Math.cos(Ht),ae=Math.sin(Ht);for(const[Kt,Ee]of E1.containers.centres)br(t.greyBin,t,o,Kt,Ee,je,ae,ie,Me,ee);{const[Kt,Ee]=ki,qe=It(Kt,Ee),ve=o(t.blueBollard),se=o(t.base.ironBlack);sc(se,Kt,qe,Ee,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Yt=.78,et=.136;sc(ve,Kt,qe,Ee,[[et,.015],[et,Yt*.36],[et,Yt*.52],[et,Yt*.64],[et,Yt*.8],[et,Yt-.048],[et*.94,Yt-.024],[et*.72,Yt-.008],[et*.36,Yt],[0,Yt+.004]],20,1,Yt);const zt=ws.eastTerrace.ring,ut=zt[3],Et=zt[4],Ct=Et[0]-ut[0],Lt=Et[1]-ut[1],Vt=Math.hypot(Ct,Lt)||1,Xt=Ct/Vt,oe=Lt/Vt,re=-oe,te=Xt,ue=(It(ut[0],ut[1])+It(Et[0],Et[1]))*.5,he=ue+3.6,Xe=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<Xe.length;_e++){const Te=Xe[_e],Fe=ut[0]+Ct*Te+re*1.45,Ue=ut[1]+Lt*Te+te*1.45,Ce=_t(Fe,he+b(e,.05,.28),Ue),Ne=b(e,.85,1.55),At=b(e,.25,.82),Qt=b(e,-.4,.4),Se=_t(Fe+re*Ne*.52+Xt*Qt*.5,Ce.y-At*.32,Ue+te*Ne*.52+oe*Qt*.5),ge=_t(Fe+re*Ne+Xt*Qt,Math.max(ue+2.65,Ce.y-At),Ue+te*Ne+oe*Qt);Co(s,[Ce,Se,ge],[.016,.01,.005],6,2);for(let de=0;de<18;de++){const pe=.16+.84*(de/17),Je=pe<.5?Ce.clone().lerp(Se,pe*2):Se.clone().lerp(ge,(pe-.5)*2),u0=de%2===0?1:-1,m0=_t(re*b(e,.45,.9)+Xt*u0*b(e,.25,.72),b(e,-.75,.15),te*b(e,.45,.9)+oe*u0*b(e,.25,.72)),b0=b(e,.12,.19);oo(d,Je,m0,b0,b0*b(e,.24,.34),b(e,-.9,.9),.014,b(e,.34,.68))}}{const _e=ut[0]+Ct*.68-re*2.8,Te=ut[1]+Lt*.68-te*2.8;rs(s,d,e,_e,Te,7.6,2.5,.1,.34,.24,5)}const xe=vi.points,Jt=xe[1],Re=xe[2],e0=Re[0]-Jt[0],Qe=Re[1]-Jt[1],v0=Math.hypot(e0,Qe)||1,ne=e0/v0,be=Qe/v0,Ge=be,Pe=-ne,We=1.95;for(let _e=0;_e<12;_e++){const Te=kt(.42,.94,_e/11),Fe=Jt[0]+e0*Te-Ge*.48,Ue=Jt[1]+Qe*Te-Pe*.48,Ne=It(Fe,Ue)+We,At=b(e,.32,.86),Qt=_t(Fe+Ge*.26,Ne+At*.55,Ue+Pe*.26);Zt(s,_t(Fe,Ne-.5,Ue),Qt,.022,.01,5);for(let Se=0;Se<14;Se++){const ge=Se*2.39996+e()*.5,de=_t(Fe+ne*b(e,-.35,.35)+Ge*b(e,-.05,.42),Ne+b(e,-.04,At),Ue+be*b(e,-.35,.35)+Pe*b(e,-.05,.42)),pe=_t(Ge*b(e,.2,.85)+ne*Math.cos(ge)*.55,b(e,.15,.95),Pe*b(e,.2,.85)+be*Math.cos(ge)*.55),Je=Se===0&&_e%2===0,u0=b(e,.11,.18);oo(d,de,pe,u0,u0*b(e,.42,.64),b(e,-1,1),.018,Je?b(e,1.08,1.42):b(e,.18,.58))}}}}}function Gp(t,o){const e=new Io;e.name="X3";const s=gp(t),r=new Map;function n(a){let d=r.get(a);return d||(d=new Ze,r.set(a,d)),d}up(s,n,o),dp(s,n),Ep(s,n);for(const[a,d]of r){if(d.vertexCount===0)continue;const h=new i0(d.build(),a);h.receiveShadow=!0,h.castShadow=a!==o&&a!==s.asphalt&&a!==s.asphaltStripe&&a!==s.disabledBlue&&a!==s.laneConcrete&&a!==s.gravel&&a!==s.sea&&a!==s.castIronGrate&&a.name!=="x3-plaster-clean",h.name="X3-"+(a.name||"mesh"),e.add(h)}return e}function Tp(t,o){const e=Ot(2446),s=o(t.bark),r=o($e({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),n=wc(e,.65,(l,c,f,v,i)=>Zt(s,l,c,f,v,i),(l,c,f,v,i,w,x)=>{const y=new rt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(v*.5),k=l.clone().add(new rt(Math.cos(c)*f,i-w,Math.sin(c)*f)),z=l.clone().lerp(k,.48);z.y+=w*.26,r.seed=x,r.quad(D0(l),D0(z.clone().add(y)),D0(k),D0(z.sub(y)))}),{pollardedTree:a,floweringShrub:d,lantern:h}=va.furtherNorthLawn,p=l0(a.s,a.o,z0+1.78);Zt(s,l0(a.s,a.o,z0),p,.21,.16,9);for(let l=0;l<7;l++){const c=l0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),z0+2.25+e()*.44);Zt(s,p,c,.11,.064,8),n.shrub(c,l,.42,.21)}n.shrub(l0(d.s,d.o,z0),d.s,d.height,d.radius,1.2);for(const l of[-1,1])n.climber(l0(104.2+l*.83,-4.35,z0),l0(104.2+l*.76,-4.38,1.43),l0(104.2+l*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);Zt(m,l0(h.s,h.o,z0),l0(h.s,h.o,h.height+z0),.048,.033,10),Zt(m,l0(h.s,h.o,h.height+z0),l0(h.s,h.o,h.height+z0+.08),.09,.2,8),Zt(o(t.ceramicWhite),l0(h.s,h.o,h.height+z0+.08),l0(h.s,h.o,h.height+z0+.35),.15,.21,8),Zt(m,l0(h.s,h.o,h.height+z0+.35),l0(h.s,h.o,h.height+z0+.55),.26,.017,8);const g=o(t.timberGreen);for(const l of va.candelabraCacti.items){const c=l0(l.s,l.o,.88);Zt(s,l0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const v=f*2.4,i=(.12+.32*e())*l.spread,w=l.s+Math.cos(v)*i,x=l.o+Math.sin(v)*i*.68,y=l0(w,x,1.5+e()*.61),k=l0(w,x,l.height-.9*e());Zt(g,c,y,.105,.086,6),Zt(g,y,k,.091,.045,6);const z=l0(w+.19*Math.cos(v),x+.19*Math.sin(v),y.y+.35);Zt(g,y,z,.071,.056,6),Zt(g,z,l0(w+.19*Math.cos(v),x+.19*Math.sin(v),k.y-.26),.055,.027,6)}}return n}function jp(t,o){const e=new Io;e.name="E1";const s=new Map;function r(f){return s.has(f)||s.set(f,new Ze),s.get(f)}function n(f,v,i){const[w,x]=P0(f,v);return[w,i,x]}function a(f,v,i,w,x,y,k,z=k){No(r(f),[n(v,w,k),n(v,x,k),n(i,x,z),n(i,w,z)],0,y)}const d=r(o),h=[[Ua,0],[Ua+.5,-.012],[90.8,-.012],[93.1,z0-.014],[t1,z0-.014]];for(let f=1;f<h.length;f++){const[v,i]=h[f-1],[w,x]=h[f];d.quad(n(v,-6,0),n(v,-5,i),n(w,-5,x),n(w,-6,0)),d.quad(n(v,-5,i),n(v,2,i),n(w,2,x),n(w,-5,x)),d.quad(n(v,2,i),n(v,3,0),n(w,3,0),n(w,2,x))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Th();a(p,Ua,x1,-.95,.95,-.4,0),a(p,x1,j1,b1,.95,-.4,0,z0);for(const[f,v]of[x1,la[1],la[0]].entries()){const i=[la[1],la[0],j1][f],w=Ra((v+i)/2,-.4);a(t.stucco,v,i,-.95,b1,-.4,w-.032);const x=f===2?i:i-.085;a(p,v,x,-.95,b1,w-.032,w),x<i&&a(t.junctionStone,x,i,-.95,b1,w-.032,w)}a(p,j1,96.6,-.95,.95,-.4,z0),a(p,94.6,96.6,-2,-.95,-.4,z0),a(p,96.6,t1,-.95,.95,-.4,z0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,z0);const m=qc.gardenWall;a(t.stucco,...qa(m.s),-4.76,-4.54,-.4,z0+m.heightStart,z0+m.heightEnd),a(t.stucco,...qa(m.s),-4.23,-4.07,-.4,z0+.15,z0+.38),a(t.stucco,Ua,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ra(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,f-.45+v*.114,f-.344+v*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const v=m.door.s-.575+f*.048,i=w=>Math.sqrt(Math.max(0,w*w-(v+.024-m.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,z0,z0+1.58+i(.58)),Math.abs(v+.024-m.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,z0,z0+1.49+i(.46))}const g=Tp(t,r);for(const f of $i.planters){const[v,i]=f.s;if(v<71||i>t1)continue;const[w,x]=[...f.o].sort((z,S)=>z-S),y=z=>Math.max(Ra(z,w),Ra(z,x),Ra(z,.5))+f.height,k=[v,x1,...la.slice().reverse(),i].filter(z=>z>=v&&z<=i);for(let z=1;z<k.length;z++){const S=k[z-1],u=k[z];a(t.painted,S,u,w,x,-.4,y(S),y(u));const M=Math.min(.055,(x-w)*.2);a(t.soil,S+.025,u-.025,w+M,x-M,-.38,y(S)+.006,y(u)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,S+.008,u-.008,w+.074,x-.074,Math.min(y(S),y(u)),y(S)+.89,y(u)+.89);const A=Math.ceil((u-S)/.5);for(let E=0;E<A;E++){const j=(E+.5)/A,_=S+(u-S)*j,I=l0(_,(w+x)/2,y(S)*(1-j)+y(u)*j);g.shrub(I,_,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(x-w)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,v,i,w-.015,w+.135,y(v),y(v)+.038)}const l=qc.seatPillar;a(t.stucco,...qa(l.s),-1.8,-.95,-.4,z0+l.seatHeight),a(t.stucco,...qa(l.s),-1.8,-1.37,z0+l.seatHeight,z0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,z0+l.pillarHeight,z0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,z0+.54,z0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,z0+.57,z0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,z0+1.15,z0+1.36);const c=qc.brickSteps;for(let f=0;f<c.risers;f++){const v=-.95-f*.28,i=z0+c.totalRise*(f+1)/c.risers;a(t.painted,...qa(c.s),v-.28,v,-.4,i-.036);for(let w=0;w<6;w++){const x=c.s[0]+w*.126;a(t.terracotta,x,x+.124,v-.28,v+.015,i-.036,i)}}a(t.terracotta,...qa(c.s),-2.18,-1.79,-.4,z0+c.totalRise);for(const[f,v]of s){const i=new i0(v.build(),f);i.receiveShadow=!0,i.castShadow=f!==o,i.name="E1-"+f.name,e.add(i)}return e.add(Gp(t,o)),e}function qa(t){return[t[0],t[1]]}function qp({x0:t,x1:o,z0:e,z1:s}){const[r,n]=P0(71.7,-6),[a,d]=P0(123,-6),[h,p]=P0(123,3),[m,g]=P0(71.7,3),l=Math.min(s,Ro.z1),c=new hs([[t,-s],[t,-e],[-118,-e],[a,-d],[r,-n],[m,-g],[h,-p],[-84,-34],[-84,-l],[o,-l],[o,-s]].map(([f,v])=>new W0(f,v)));return new Fd(c).rotateX(-Math.PI/2)}function Dp(t){const o=new Io;o.name="D2";const e=$e({key:"dali-asphalt",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(wp.xz*195.);
  float cloud=fbm2(wp.xz*1.9);
  float tar=vnoise2(wp.xz*33.);
  float wear=smoothstep(.32,.77,cloud+.22*(tar-.5));
  float line=abs(mod(uv.x-2.+1.24,2.48)-1.24);
  float ink=min(max(line-.035,max(2.12-uv.y,uv.y-6.4)),
                max(line-.22,abs(uv.y-2.12)-.04));
  float paint=(1.-smoothstep(-.012,.02,ink))*step(1.75,uv.x)*step(uv.x,44.42);
  s.albedo=mix(vec3(.123,.127,.134),vec3(.245,.235,.216),wear);
  s.albedo=mix(s.albedo,vec3(.73,.72,.68),paint*smoothstep(.15,.54,tar));
  s.albedo*=.68+.55*grit+.12*tar;
  s.rough=.93;
  s.height=.002*grit+.001*tar;
  return s;
}`}),s=new Map;function r(x){return s.has(x)||s.set(x,new Ze),s.get(x)}function n(x,y,k=qs(x)){const[z,S]=pa(x,y);return[z,k,S]}const a=[[-70,2],[-2,2],[...js(...P0(2,-1.03))],[...js(...P0(2,1.03))],[2,6.49],[44,6.49],[...js(...Jn(0,-1))],[...js(...Jn(0,1))],[...js(...Jn(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[y,k]=a[x-1],[z,S]=a[x];r(e).quadUV(n(y,-2.4),n(z,-2.4),n(z,S),n(y,k),[y,-2.4],[z,-2.4],[z,S],[y,k]),r(t.stucco).quad(n(y,k),n(z,S),n(z,S,0),n(y,k,0))}function d(x,y,k,z,S,u,M){const[P,A]=pa((y+k)/2,(z+S)/2);r(x).obox(P,A,Hr.ax,Hr.az,k-y,S-z,u,M)}for(let x=-70;x<105;x++){const y=qs(x);d(t.painted,x,x+1,-2.46,-2.19,0,y+.12),d(t.stucco,x,x+1,-2.65,-2.4,y+.1,y+.42),d(t.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),y+.4,y+1.96+.05*Math.sin(x))}const h=Ot(2269),p=new Ki(new zn(1,1),t.foliageCore,352),m=new Nd;for(let x=0;x<16;x++){const y=-64+x*11+h()*3,k=6+h()*5;d(t.bark,y-.17,y+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const S=z*2.4,[u,M]=pa(y+Math.min(2.4,z*.23)*Math.sin(S),-5.6+Math.min(2.4,z*.23)*Math.cos(S));m.position.set(u,k-1.6+h()*3.6,M),m.scale.set(1.1+h(),1.35+h()*1.7,1.1+h()),m.rotation.set(.22*h(),S,.33*h()),m.updateMatrix(),p.setMatrixAt(x*22+z,m.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[x,y]of[[-160,-24],[50,180]])r(t.lawn).quad(n(x,-35,-.12),n(y,-35,-.12),n(y,48,-.12),n(x,48,-.12));for(const[x,y]of[[-70,-2],[51,105]])r(t.lawn).quad(n(x,2),n(y,2),n(y,6.5),n(x,6.5));for(const x of[-69,103])d(t.lawn,x-1,x+1,2,14,0,.78),d(t.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const y=qs(x);if(d(t.painted,x,x+1,6.46,6.58,0,y+.1),x>=3&&x<40){const k=z=>qs(z)-.23*bo((35.5-z)/16,0,1);No(r(t.lawn),[n(x,6.58,y+.04),n(x+1,6.58,qs(x+1)+.04),n(x+1,9.1,k(x+1)),n(x,9.1,k(x))],0,0)}}for(const[x,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=js(x,y),z=6.78,S=qs(k);d(t.stucco,k-.14,k+.14,z-.14,z+.14,S-.04,S+.052);const u=(M,P,A,E)=>d(M,k-P,k+P,z-P,z+P,S+A,S+E);u(t.ironBlack,.1,0,.29),u(t.ironBlack,.049,.27,2.65),u(t.ironBlack,.17,2.65,2.72),u(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])d(t.ironBlack,k+M-.013,k+M+.013,z+P-.013,z+P+.013,S+2.72,S+3.09);u(t.ironBlack,.2,3.09,3.15),u(t.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const y=(P,A,E)=>{const[j,_]=P0(P,A*x);return[j,E,_]},k=x<0?-2:2,z=y(2,1.08,.87),S=y(6.4,1.1,.94),u=n(k,6.49,.89),M=n(k,2,.87);if(x>0){const P=y(6.4,2.22,.938);No(r(t.lawn),[z,u,P,S],0,0)}else No(r(t.lawn),[M,z,S,u],0,0)}const[g,l]=ks,c=r(gh());function f(x,y,k=K2(x,y)){const[z,S]=Jn(x,y);return[z,k,S]}const v=r(t.painted),i=r(ll()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<w.length;x++){const y=w[x-1],k=w[x],z=Yr(y),S=Yr(k);if(c.quadUV(f(z,y),f(S,k),f(l,k),f(l,y),[z,y],[S,k],[l,k],[l,y]),k<=3.6){const u=(M,P)=>f(M,P,.88-.001*M);i.quad(u(a1,y),u(a1,k),u(S,k),x===1?u(S,k):u(z,y))}for(const[u,M]of[[z-.1,S-.1],[l,l]]){const P=(A,E)=>f(A,E,.93);v.quad(P(u,y),P(M,k),P(M+.1,k),P(u+.1,y)),v.quad(f(u,y,0),f(M,k,0),P(M,k),P(u,y)),v.quad(P(u+.1,y),P(M+.1,k),f(M+.1,k,0),f(u+.1,y,0)),x===1&&v.quad(f(u,y,0),P(u,y),P(u+.1,y),f(u+.1,y,0)),x===w.length-1&&v.quad(P(M,k),f(M,k,0),f(M+.1,k,0),P(M+.1,k))}}No(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),No(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(g-.1,5.3,.83),f(g-.1,3.6,.83)],0,0),r(t.stucco).quad(f(g,5.3),f(g,5.3,0),f(l,5.3,0),f(l,5.3)),i.quad(f(0,3.6,.88),f(0,3.6,0),f(g-.1,3.6,0),f(g-.1,3.6,.88)),i.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[x,y]of s){const k=new i0(y.build(),x);k.name="D2-"+x.name,k.receiveShadow=!0,k.castShadow=x!==e&&y!==c,o.add(k)}return o}function Wp(t,o,e,s){const r=t.outline,n=r.length;function a(x,y){return r.map(([k,z],S)=>{const u=r[(S+n-1)%n],M=r[(S+1)%n],[P,A]=gs(k-x*Math.sign(M[1]-u[1]),z+x*Math.sign(M[0]-u[0]));return[P,y,A]})}const d=t.height,h=t.wall,p=d-.052,m=a(.012,0),g=a(.012,d-.04),l=a(0,d-.04),c=a(0,d),f=a(h,d),v=a(h,p);function i(x,y,k){for(let z=0;z<n;z++){const S=(z+1)%n;x.quad(y[z],k[z],k[S],y[S])}}i(o,m,g),i(e,g,l),i(e,l,c),i(e,c,f),i(o,f,v);function w(x,y,k){const z=y.map(S=>x.vertex(S,[0,k,0],S[0],S[2]));for(const[S,u,M]of Xs.triangulateShape(y.map(([P,,A])=>new W0(P,A)),[]))x.tri(z[S],z[k>0?M:u],z[k>0?u:M])}return w(s,v,1),w(o,m,-1),p}function Lp(t,o,e,s){const{width:r,bottom:n,height:a,projection:d,bars:h,mid:p,frame:m}=t;function g(v,i,w,x,y,k,z){const S=(u,M)=>{const[P,A]=pt(m,p+u,-M);return[P,z,A]};No(v,[S(i,y),S(i,x),S(w,x),S(w,y)],z-k)}const l=r/2,c=d,f=n+a;g(s,-l-.07,l+.07,0,c+.035,n-.055,n),g(o,-l,l,0,.038,n,f);for(const v of[-l,0,l])g(o,v-.025,v+.025,.038,.073,n,f);for(let v=n+.045;v<f-.05;v+=.088)for(const i of[-1,1]){const w=i*l/2;g(o,w-l/2+.028,w+l/2-.028,.038,.06,v,v+.078)}for(let v=0;v<h;v++){const i=-l+v*r/(h-1);g(e,i-.012,i+.012,c-.012,c+.012,n,f)}for(const v of[-1,1]){const i=v*l;g(e,i-.012,i+.012,c/2-.012,c/2+.012,n,f);for(const w of[n+.04,n+.48,f-.1])g(e,i-.016,i+.016,.065,c-.012,w,w+.03)}for(const v of[n+.04,n+.48,f-.1])g(e,-l-.025,l+.025,c+.012,c+.04,v,v+.03)}function Rp(t,o){const e=new Io;e.name="MP2";const s=new Map;function r(m){return s.has(m)||s.set(m,new Ze),s.get(m)}const n=new Ze,a=r("bark");function d(m,g,l,c,f,v,i){const w=new rt(Math.cos(g),0,Math.sin(g)),x=new rt(-w.z,0,w.x);n.seed=i;const y=(k,z)=>D0(m.clone().addScaledVector(w,l*k).addScaledVector(x,c*z).add(new rt(0,f*k-v*k*k-.26*c*Math.abs(z),0)));for(const k of[-1,1])n.quad(y(0,0),y(.48,0),y(.48,k),y(0,k*.03)),n.quad(y(.48,0),y(1,0),y(1,k*.035),y(.48,k))}for(const m of I3){const g=Wp(m,r("stucco"),r("coping"),r("soilMound")),l=m.planting;for(let c=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,c++){const v=Ot(ds(m.id+"-"+c)),[i,w]=gs(f,l.across),x=new rt(i,g-.009,w);if(l.kind==="mixed"&&c%2)for(let y=0;y<30;y++)d(x,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=wc(v,o,(z,S,u,M,P)=>Zt(a,z,S,u,M,P),d),k=l.scale*(m.id==="south-lane-right-far-bed"&&c===0?.42:.68);y.shrub(x,v()*6.28,l.scale*l.heightScale*(.93+.16*v()),k)}}}for(const m of X2)Lp(m,r("timberDark"),r("ironBlack"),r("terracotta"));const h=$e({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});h.side=jo;function p(m,g,l){const c=new i0(g.build(),l);c.name="MP2-"+m,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",n,h);for(const[m,g]of s)p(m,g,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof i0&&m.geometry.dispose();h.dispose()},e}const qh=t=>{const o=bd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},hl=t=>{const o=qh(t),e=o.outline;return o.hard?e:yd(e,!0,o.corners??.3,o.corners??.3)},p2=t=>[...t,t[0]],kc=qh("middle-pool-north-path"),dl=kc.lines.map(t=>j2(t)),fl=kc.width/2,Cp=xd(dl.map(t=>q2(t,fl)),kc.joins,.2),Fp=wi.difference([p2(hl("middle-pool-north-lawn"))],[p2(rl)]).map(t=>t.map(o=>o.slice(0,-1))),Np=hl("middle-pool-north-garden"),Vp=hl("middle-pool-north-front-patio"),Bp=(t,o)=>dl.some(e=>vn(t,o,e)<fl-.12),ra=H1.terraces.find(t=>t.id==="middle-pool-north-terrace"),qn={ring:ra.outline,level:ra.rise,wall:ra.outline.slice(0,ra.planting.edges.length+1),wallHeight:ra.face.height,wallThickness:ra.face.thickness};function $p(t,o,e){const s=[];let r=0;return t.forEach((n,a)=>{a&&(r+=Math.hypot(n[0]-t[a-1][0],n[1]-t[a-1][1])),r>=o&&r<=e&&s.push(n)}),s}function Dh(t,o){const e=Lr(t,o),s=Lr(t,-o);return e[e.length>>1][1]<s[s.length>>1][1]?e:s}const Up=kc.edges.filter(t=>t.kind==="hedge").map(t=>({line:Dh($p(dl[t.line],t.span[0],t.span[1]),fl+t.width/2),height:t.height,depth:t.width})),Op={line:Dh(qn.wall,ra.planting.inset),height:qn.wallHeight+.45,depth:.8},Hp=[...Up,Op].flatMap(({line:t,height:o,depth:e})=>{const s=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((n,a)=>a%s===0||a===t.length-1);return r.slice(1).map((n,a)=>{const d=r[a],h=Math.hypot(n[0]-d[0],n[1]-d[1]),p=(n[0]-d[0])/h*.15,m=(n[1]-d[1])/h*.15,g=a===0?0:1,l=a===r.length-2?0:1;return{from:[d[0]-p*g,d[1]-m*g],to:[n[0]+p*l,n[1]+m*l],height:o,depth:e}})}),zc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Sc(t){const[[o,e],[s,r]]=t.front,n=Math.hypot(s-o,r-e),a=(s-o)/n,d=(r-e)/n,h="mirror"in t&&t.mirror?-1:1;return([p,m])=>[o+a*p-d*m*h,e+d*p+a*m*h]}const Yp=[...Hp,...zc.sides.flatMap(t=>{const o=Sc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Xp=zc.sides.flatMap(t=>{const o=Sc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Zp=zc.sides.flatMap(t=>{const o=Sc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Kp(t){const o=new Io;o.name="MP1-patios";const e=new Ze,s=new Ze,r=new Ze,n=new Ze,a=new Ze,d=new Ze,h=new Ze,p=new Ze;for(const[x,...y]of Fp)r.horizontal(x,.012,!0,void 0,y);r.horizontal(Np,.012),e.horizontal(Vp,.022);for(const[x,...y]of Cp)s.horizontal(x,.022,!0,void 0,y);n.horizontal(qn.ring,qn.level),qn.ring.forEach(([x,y],k)=>{const[z,S]=qn.ring[(k+1)%qn.ring.length],u=qn.level;a.quad([x,0,y],[x,u,y],[z,u,S],[z,0,S]),a.quad([z,0,S],[z,u,S],[x,u,y],[x,0,y])});const m=qn.wall,g=Lr(m,qn.wallThickness),l=Lr(m,-qn.wallThickness),c=g[2][1]<l[2][1]?g:l;za(a,m.map((x,y)=>({left:c===g?c[y]:x,right:c===g?x:c[y],base:0,top:qn.wallHeight})));for(const x of zc.sides){const y=Sc(x),k=x.level;for(const z of x.patios){const S=z.ring.map(y);(z.paving==="stone"?s:e).horizontal(S,k),k>.1&&S.forEach(([u,M],P)=>{const[A,E]=S[(P+1)%S.length];a.quad([u,0,M],[u,k,M],[A,k,E],[A,0,E]),a.quad([A,0,E],[A,k,E],[u,k,M],[u,0,M])})}for(const z of x.lawns)r.horizontal(z.map(y),k-.008);"path"in x&&s.horizontal(q2(j2(x.path),x.pathWidth/2),k+.004);for(const z of x.walls){const S=z.points.map(y),u=z.thickness/2;za(a,S.map(([M,P],A)=>{const[E,j]=S[Math.max(0,A-1)],[_,I]=S[Math.min(S.length-1,A+1)],G=Math.hypot(_-E,I-j),T=-(I-j)/G*u,L=(_-E)/G*u;return{left:[M-T,P-L],right:[M+T,P+L],base:0,top:z.height}}))}for(const z of x.furniture){const[S,u]=y(z.at),[M,P]=y([z.at[0]+1,z.at[1]]);f(z,S,k,u,Math.atan2(P-u,M-S)+(z.turn??0))}}function f(x,y,k,z,S){const u=Math.cos(S),M=Math.sin(S),P=(j,_)=>[y+u*j-M*_,z+M*j+u*_],A=(j,_,I)=>{const[G,T]=P(j,_);return new rt(G,k+I,T)},E=(j,_,I,G,T,L,q,W=0)=>j.obox(...P(_,I),Math.cos(S+W),Math.sin(S+W),G,T,k+L,k+q);if(x.kind==="table"){E(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const I of[-.33,.33])E(h,_,I,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([_,I,G])=>{const T=Math.cos(G);E(p,_,I,.45,.42,.42,.45);for(const L of[-.21,.21])E(h,_+L,I+.19*T,.035,.035,0,.42),E(h,_+L,I-.2*T,.035,.035,0,.88),E(h,_+L,I,.045,.42,.62,.65);for(const L of[.58,.7,.8])E(p,_,I-.2*T,.4,.022,L,L+.075)})}else if(x.kind==="recliner"){d.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<j.length;_++){const[I,G]=j[_-1],[T,L]=j[_],q=[A(I,-.24,G),A(I,.24,G),A(T,.24,L),A(T,-.24,L)].map(W=>[W.x,W.y,W.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const W of[-.26,.26])Zt(h,A(I,W,G),A(T,W,L),.014)}for(const _ of[-.28,.28])Zt(h,A(-.42,_,.01),A(.3,_,.62),.014),Zt(h,A(.4,_,.01),A(-.4,_,.62),.014),Zt(h,A(-.42,_,.63),A(.32,_,.63),.02)}else if(x.kind==="covered"){const[j,_,I]=x.size,G=d;G.seed=x.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([F,V])=>{const $=A(F*j*W/2,V*_*W/2,C);return[$.x,$.y,$.z]}),L=[T(.97,.02),T(1.03,I*.45),T(1,I-.04),T(.9,I)],q=W=>{G.quad(W[0],W[1],W[2],W[3]),G.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<L.length;W++)for(let C=0;C<4;C++)q([L[W-1][C],L[W-1][(C+1)%4],L[W][(C+1)%4],L[W][C]]);q(L[3])}else if(x.kind==="mat")for(let j=0;j<12;j++)d.seed=j%2?1:0,E(d,-.55+j*.1,0,.1,.85,.004,.016);else if(x.kind==="light")E(h,0,0,.11,.11,0,.3),E(a,0,0,.13,.13,.3,.44),E(h,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")E(a,0,0,.95,.42,0,.98),E(e,0,0,1.05,.52,.98,1.03),E(h,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){d.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const j=8,_=2.62;E(h,0,0,.42,.42,0,.07),Zt(p,A(0,0,.05),A(0,0,_+.06),.021);const I=(T,L)=>Array.from({length:j+1},(q,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,L);return[C.x,C.y,C.z]}),G=x.closed?[I(.03,_),I(.1,2.2),I(.14,1.45),I(.07,1.3)]:[I(.03,_),I(1.4,2.12),I(1.4,1.98)];for(let T=1;T<G.length;T++)for(let L=0;L<j;L++){const[q,W,C,F]=[G[T-1][L],G[T-1][L+1],G[T][L+1],G[T][L]];d.quad(q,W,C,F),d.quad(F,C,W,q)}if(!x.closed)for(let T=0;T<j;T++){const[L,q,W]=G[1][T];Zt(p,A(0,0,1.95),new rt(L,q-.02,W).lerp(A(0,0,_-.04),.45),.009)}}}const v=$e({key:"patio-stone",surface:`${uc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),i=$e({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),w=(x,y,k,z=!0)=>{if(!y.idx.length)return;const S=new i0(y.build(),k);S.name="MP1-patio-"+x,S.castShadow=z,S.receiveShadow=!0,o.add(S)};return w("tiles",e,t.terracotta,!1),w("stone",s,v,!1),w("lawns",r,t.lawn,!1),w("walls",a,t.painted),w("soil",n,ll(),!1),w("cloth",d,i),w("frames",h,t.lounger),w("wood",p,t.timber),o}const Jp="6265801UF1366N_part5",Qp=.515,tu=.17,eu=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],ou=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],nu={u:[.35,1.85],top:7.5,over:{y:6}},su={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},au=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Xn={building:Jp,patio:Qp,recess:tu,fronts:eu,steps:ou,corner:nu,balcony:su,vines:au},ru=Xn.fronts,cu=xs.find(t=>t.id===Xn.building).ring,ac=t=>cu[t];function P1([t,o]){const[e,s]=ac(t),[r,n]=ac(o),a=Math.hypot(r-e,n-s),d=(r-e)/a,h=(n-s)/a,p=t<o?1:-1;return{len:a,at:(m,g,l)=>[e+d*m+h*p*l,g,s+h*m-d*p*l]}}const yr=(t,o,e)=>{const[s,r]=ac(o),[n,a]=ac(e),d=(n-s)**2+(a-r)**2,h=((t[0]-s)*(n-s)+(t[1]-r)*(a-r))/d;return h>-.02&&h<1.02&&Math.hypot(t[0]-s-h*(n-s),t[1]-r-h*(a-r))<.06},iu=[...Xn.fronts,...Xn.steps].map(t=>t.corners),lu=[[44,45],[53,55]];function Wh(t,o){const e=s=>yr(t,s[0],s[1])&&yr(o,s[0],s[1]);return iu.some(e)?"traced":lu.some(e)||yr(t,54,52)&&!yr(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const hu=Xn.vines.map(t=>{const o=P1(t.corners),[e,,s]=o.at(0,0,0),[r,,n]=o.at(0,0,1);return{...t,path:t.path.map(([a,d])=>o.at(a,d,.06)),out:[r-e,n-s]}});function du([t,o,,e],s,r=0){const a=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(h,p)=>{const m=1-2*p/14;return[a+(d-r)*m,e-r-s*m*m]})}function fu(t){var S;const o=new Io;o.name="MP1-west-fronts";const e=new Ze,s=new Ze,r=new Ze,n=new Ze,a=new Ze,d=new Ze,h=new Ze,p=new Ze,m=new Ze,g=(u,M,P,A,E,j,_,I)=>{const[G,,T]=M.at((P+A)/2,0,(E+j)/2),[L,,q]=M.at(0,0,0),[W,,C]=M.at(1,0,0);u.obox(G,T,W-L,C-q,A-P,Math.abs(j-E),_,I);const F=[[P,E],[A,E],[A,j],[P,j]].map(([Z,ht])=>M.at(Z,_,ht)),[V,$,,N]=F;($[2]-V[2])*(N[0]-V[0])-($[0]-V[0])*(N[2]-V[2])<0||F.reverse(),u.quad(F[0],F[1],F[2],F[3])},l=(u,M,P,A,E=[])=>{const j=[P,...E].flat(),_=q=>q.map(([W,C])=>new W0(W,C)),I=M.at(0,0,0),G=M.at(0,0,1),T=[G[0]-I[0],0,G[2]-I[2]],L=j.map(([q,W])=>u.vertex(M.at(q,W,A),T,q,W));for(const[q,W,C]of Xs.triangulateShape(_(P),E.map(_))){const[F,V,$]=[q,W,C].map(H=>new rt(...M.at(j[H][0],j[H][1],A))),N=V.sub(F).cross($.sub(F)).dot(new rt(...T))>0;u.tri(L[q],L[N?W:C],L[N?C:W])}},c=(u,M,P)=>{for(let A=1;A<M.length;A++)u.quad(M[A-1],M[A],P[A],P[A-1]),u.quad(P[A-1],P[A],M[A],M[A-1])},f=u=>{const[M,P,A]=u.opening;return[[M,A],[P,A],...du(u.opening,u.sag)]},v=(u,M,P)=>{const[A,E,j,_]=M.opening,I=(A+E)/2,G=(E-A)/2,T=W=>_-M.sag*((W-I)/G)**2;if(l(n,u,f(M),-P+.005),M.kind==="window"){for(const W of[A,E-.045])g(r,u,W,W+.045,-P,-P+.05,j,T(W+.02));g(r,u,A,E,-P,-P+.05,j,j+.05),g(r,u,A,E,-P,-P+.05,_-M.sag-.02,_-.01),g(h,u,A-.03,E+.03,-P,.03,j-.045,j);return}const L=M.leaves??2,q=(E-A)/L;for(let W=0;W<L;W++){if(M.ajar&&W>0&&W<L-1||M.ajar&&L===2&&W===0)continue;const C=A+W*q+.008,F=C+q-.016,V=-P+.02,$=.04,N=Math.min(T(C),T(F));for(const gt of[C,F-.06])g(r,u,gt,gt+.06,V,V+$,j+.01,Math.min(T(gt),T(gt+.06)));const H=Array.from({length:7},(gt,jt)=>C+(F-C)*jt/6);l(r,u,[[C,N-.1],[F,N-.1],...H.slice().reverse().map(gt=>[gt,T(gt)])],V+$);const Z=N-j,ht=Z>1.6?[.01,Z*.42,Z-.12]:[.01,Z*.5,Z-.12];for(const gt of ht)g(r,u,C,F,V,V+$,j+gt,j+gt+.08);for(let gt=j+.12;gt<N-.1;gt+=.055)g(r,u,C+.05,F-.05,V+.004,V+$-.01,gt,gt+.037)}},i=(u,M,P,A)=>{const E=(j,_,I)=>Array.from({length:17},(G,T)=>{const L=2*T/16-1;return u.at((M[0]+M[1])/2+L*((M[1]-M[0])/2+I),P+j+A*(1-L*L),_)});for(const[j,_,I]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(s,E(j,I,I),E(_,I,I)),c(s,E(j,0,I),E(j,I,I)),c(s,E(_,0,I),E(_,I,I))},w=(u,M,P,A)=>{const E=(_,I,G)=>new rt(...u.at(_,G,I));g(s,u,M[0],M[1],0,A+.03,P[0]-.09,P[0]),g(h,u,M[0]-.01,M[1]+.01,0,A+.04,P[0],P[0]+.02);for(const _ of[P[0]+.08,P[1]]){Zt(a,E(M[0],A,_),E(M[1],A,_),.011);for(const I of M)Zt(a,E(I,0,_),E(I,A,_),.011)}const j=Math.round((M[1]-M[0])/.1);for(let _=0;_<=j;_++){const I=M[0]+(M[1]-M[0])*_/j;Zt(a,E(I,A,P[0]+.02),E(I,A,P[1]),.007)}},x=(u,M,P)=>{g(s,u,M-.055,M+.055,0,.03,P-.05,P+.42),g(m,u,M-.06,M+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const E of[.055,.17])g(s,u,M+A,M+A+.015,E,E+.015,P+.02,P+.3);g(s,u,M-.08,M+.08,.03,.2,P+.28,P+.32),g(s,u,M-.045,M+.045,.07,.165,P+.32,P+.38),g(s,u,M-.075,M+.075,.03,.195,P,P+.035)};for(const u of ru){const M=P1(u.corners),P=u.from??0,A=(S=u.panels)==null?void 0:S[0],E=_=>A&&_.opening[3]<A.y[1]?A.out:0,j=u.openings.filter(_=>!E(_));if(e.seed=.4,l(e,M,[[P,-.02],[M.len,-.02],[M.len,u.top],[P,u.top]],0,j.map(f)),g(e,M,P,M.len,-.28,-.005,Math.max(5.6,...u.openings.map(_=>_.opening[3]+.04)),u.top-.001),A){const _=u.openings.filter(T=>E(T)>0),[I,G]=A.u;l(e,M,[[I,A.y[0]],[G,A.y[0]],[G,A.y[1]],[I,A.y[1]]],A.out,_.map(f)),c(e,[M.at(G,A.y[0],0),M.at(G,A.y[1],0),M.at(I,A.y[1],0),M.at(I,A.y[0],0)],[M.at(G,A.y[0],A.out),M.at(G,A.y[1],A.out),M.at(I,A.y[1],A.out),M.at(I,A.y[0],A.out)]);for(const T of A.bands)g(s,M,I,G+.05,0,A.out+.05,T,T+.05),g(s,M,I,G+.03,0,A.out+.025,T-.035,T)}for(const _ of u.openings){const I=E(_),G=Xn.recess,T=[...f(_),f(_)[0]],L=I?I-.012:G;c(e,T.map(([q,W])=>M.at(q,W,I)),T.map(([q,W])=>M.at(q,W,I-L))),v({len:M.len,at:(q,W,C)=>M.at(q,W,C+I)},_,L)}if(u.windowHood){const{u:[_,I],y:G,cornice:T,top:L}=u.windowHood,q=u.openings[0].opening;for(const[F,V]of[[_,q[0]-.03],[q[1]+.03,I]])g(s,M,F,V,0,.06,G[0],G[1]);g(s,M,_,I,0,.06,q[3]+.05,G[1]),g(s,M,_-.04,I+.04,0,.1,G[1],G[1]+.05),g(s,M,_-.03,I+.03,0,.05,G[1]+.05,T),g(s,M,_-.17,I+.17,0,.22,T,T+.05);const W=(F,V)=>M.at(F,T+.05,V),C=(F,V)=>M.at(F,L,V);c(s,[W(_-.13,0),W(_-.13,.18),W(I+.13,.18),W(I+.13,0)],[C(_,0),C(_,.05),C(I,.05),C(I,0)]),g(s,M,_-.02,I+.02,0,.08,L,L+.04)}if(u.awning){const{u:[_,I],y:G,drop:T,out:L}=u.awning,q=(A==null?void 0:A.out)??0;g(s,M,_,I,q,q+.12,G-.02,G+.08);const W=(F,V,$)=>M.at(F,$,V);c(p,[W(_,q+.04,G),W(I,q+.04,G)],[W(_,q+L,G-T*.5),W(I,q+L,G-T*.5)]);const C=Array.from({length:57},(F,V)=>_+(I-_)*V/56);c(p,C.map(F=>W(F,q+L,G-T*.5)),C.map((F,V)=>W(F,q+L,G-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(u.column){const{u:_,y:[I,G]}=u.column,T=L=>new rt(...M.at(_,L,.02));Zt(s,T(I),T(G-.1),.085,.075,14);for(const[L,q]of[[0,.1],[G-I-.16,.095],[G-I-.08,.115]])Zt(s,T(I+L),T(I+L+.05),q,q,14)}u.sill&&g(h,M,u.sill.u[0],u.sill.u[1],-.1,.05,u.sill.y-.05,u.sill.y);for(const _ of u.doorHoods??[]){i(M,_.u,_.y,_.rise);const I=u.openings[u.openings.length-1].opening;for(const[G,T]of[[_.u[0]+.06,I[0]-.04],[I[1]+.04,_.u[1]-.06]])g(s,M,G,T,0,.045,Xn.patio,_.y+.02)}for(const _ of u.railings??[])w(M,_.u,_.y,_.out);if(u.cornice){const{u:[_,I],y:G,out:T}=u.cornice;for(const[L,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])g(s,M,_,I,0,T+q-.06,G+L,G+L+.06)}for(const[_,I]of u.lanterns??[])x({len:M.len,at:(G,T,L)=>M.at(G,T,L+((A==null?void 0:A.out)??0))},_,I)}for(const u of Xn.steps){const M=P1(u.corners);l(e,M,[[0,-.02],[M.len,-.02],[M.len,u.top],[0,u.top]],0);const P=u.corners[0]===50?[0,2.6]:u.corners[0]===48?[-1.9,M.len]:[0,1.2];g(e,M,P[0],P[1],-.26,-.002,5.6,u.top-.002)}{const{u:[u,M],top:P,over:A}=Xn.corner,E=P1([54,52]);g(e,E,u,M,-2.1,-.004,-.02,P-.002),g(e,E,u,M,-4.2,-2.1,A.y,P-.002)}{const u=Xn.balcony,M=P1(u.corners),[P,A]=u.u,E=(N,H,Z)=>new rt(...M.at(N,H,Z)),j=-.68;g(s,M,P,A,j,u.out+.06,u.deck[0],u.deck[1]),g(s,M,P-.02,A+.02,.02,u.out+.1,u.deck[1]-.06,u.deck[1]-.005);for(const N of u.posts)g(r,M,N-.05,N+.05,u.out-.1,u.out,u.deck[1],u.beam),g(r,M,N-.18,N+.18,u.out-.095,u.out-.005,u.beam-.09,u.beam),g(r,M,N-.11,N+.11,u.out-.095,u.out-.005,u.beam-.17,u.beam-.09);g(r,M,P-.05,A+.05,u.out-.12,u.out+.02,u.beam,u.beam+.13),g(r,M,P,A,u.out-.09,u.out-.01,u.rail-.06,u.rail),g(r,M,P,A,u.out-.08,u.out-.02,u.deck[1]+.07,u.deck[1]+.12);for(let N=P+.13;N<A-.05;N+=.135)g(r,M,N-.02,N+.02,u.out-.07,u.out-.03,u.deck[1]+.1,u.rail-.04);for(const N of[P+.03,A-.03]){g(r,M,N-.03,N+.03,0,u.out-.05,u.rail-.06,u.rail),g(r,M,N-.05,N+.05,j,u.out,u.beam,u.beam+.13);for(let H=.1;H<u.out-.12;H+=.135)g(r,M,N-.02,N+.02,H,H+.04,u.deck[1],u.rail-.04)}for(const N of u.braces)Zt(r,E(N,u.braceFoot,j+.03),E(N,u.deck[0]+.02,.1),.05,.05,6);const _=u.roof,[I,G]=_.u,[T,L]=_.eave,q=j-.02,W=Math.hypot(T-q,_.ridge-L),C=(N,H,Z)=>M.at(N,Z,H),F=.21,V=Math.round((G-I)/F),$=7;for(let N=0;N<V;N++){const H=I+(N+.5)*(G-I)/V;for(let Z=0;Z<$;Z++){const ht=Z/$,gt=(Z+1.12)/$,jt=(Gt,yt)=>E(H,L+(_.ridge-L)*Gt+yt,T+(q-T)*Gt);d.seed=(N*7+Z*13)%17/17,Zt(d,jt(ht,.05),jt(Math.min(1,gt),.02),.088,.07,10)}}d.quadUV(C(I,T,L),C(G,T,L),C(G,q,_.ridge),C(I,q,_.ridge),[0,0],[G-I,0],[G-I,W],[0,W]),d.quadUV(C(G,T,L),C(I,T,L),C(I,q,_.ridge),C(G,q,_.ridge),[0,0],[G-I,0],[G-I,W],[0,W]),c(s,[C(I,T-.04,L-.03),C(G,T-.04,L-.03)],[C(I,j,u.beam+.1),C(G,j,u.beam+.1)]),g(s,M,I,G,T-.08,T-.02,L-.09,L);for(const N of[I,G])c(s,[C(N,T-.02,L-.09),C(N,q,L-.09)],[C(N,T-.02,L),C(N,q,_.ridge)]);Zt(d,E(I,_.ridge+.03,q+.04),E(G,_.ridge+.03,q+.04),.1,.1,10)}const y=$e({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});y.side=jo;const k=$e({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(u,M,P,A=!0)=>{if(!M.idx.length)return;const E=new i0(M.build(),P);E.name="MP1-west-"+u,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return z("walls",e,t.stucco),z("mouldings",s,t.painted),z("shutters",r,t.timber),z("glass",n,t.glass,!1),z("iron",a,t.ironBlack),z("tiles",d,k),z("sills",h,t.terracotta),z("awning",p,y),z("lanterns",m,t.glass,!1),o}const u2=new rt,m2=new rt,g2=new rt;function $s(t,o,e,s){const r=(a,d)=>d.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),n=r(o,new rt);r(e,u2).sub(n),r(s,m2).sub(n),g2.set(t.nor[o*3]+t.nor[e*3]+t.nor[s*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[s*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[s*3+2]),u2.cross(m2).dot(g2)<0?t.tri(o,s,e):t.tri(o,e,s)}function Mr(t,[o,e],s,r,n=14,a=0,d=Math.PI*2){const h=t.vertexCount;let p=0;r.forEach(([g,l],c)=>{const[f,v]=r[Math.max(0,c-1)],[i,w]=r[Math.min(r.length-1,c+1)],x=Math.hypot(i-f,w-v)||1,y=(w-v)/x,k=-(i-f)/x;c&&(p+=Math.hypot(g-f,l-v));for(let z=0;z<=n;z++){const S=a+(d-a)*z/n;t.vertex([o+Math.cos(S)*g,s+l,e+Math.sin(S)*g],[Math.cos(S)*y,k,Math.sin(S)*y],(g||.01)*S,p)}});const m=n+1;for(let g=1;g<r.length;g++)for(let l=0;l<n;l++){const c=h+(g-1)*m+l,f=h+g*m+l;r[g-1][0]>0&&$s(t,c,c+1,f),r[g][0]>0&&$s(t,c+1,f+1,f)}}function v2(t,o,e,s,r,n){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),h=[[0,s],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,s]],p=o.slice(1).map((c,f)=>{const v=o[f],i=Math.hypot(c[0]-v[0],c[1]-v[1]);return[(c[0]-v[0])/i,(c[1]-v[1])/i]}),m=([c,f])=>[-f*n,c*n];let g=0;const l=[];p.forEach((c,f)=>{const v=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),i=[f,f+1].map((w,x)=>{const y=x?p[f+1]:p[f-1],k=m(c),z=y?m(y):k,S=y&&c[0]*y[0]+c[1]*y[1]>.8,u=[k[0]+z[0],k[1]+z[1]],M=2/Math.max(u[0]**2+u[1]**2,.8),P=[u[0]*M,u[1]*M],A=Math.hypot(...u),E=S?[u[0]/A,u[1]/A]:k;return h.map(([j,_],I)=>{const[G,T]=h[Math.max(0,I-1)],[L,q]=h[Math.min(h.length-1,I+1)],W=Math.hypot(L-G,q-T),C=-(q-T)/W,F=(L-G)/W,V=[o[w][0]+P[0]*j,_,o[w][1]+P[1]*j];return{at:V,id:t.vertex(V,[E[0]*C,F,E[1]*C],g+x*v,_)}})});f||l.push(i[0].map(w=>w.at)),f===p.length-1&&l.push(i[1].map(w=>w.at));for(let w=1;w<h.length;w++){const[x,y,k,z]=[i[0][w-1].id,i[1][w-1].id,i[1][w].id,i[0][w].id];$s(t,x,y,k),$s(t,x,k,z)}g+=v}),l.forEach((c,f)=>{const v=f?p[p.length-1]:[-p[0][0],-p[0][1]],i=c.map(w=>t.vertex(w,[v[0],0,v[1]],0,w[1]));for(let w=1;w<i.length-1;w++)$s(t,i[0],i[w],i[w+1])})}function pu(t,o,e,s){const r=o.reduce((g,l)=>g+l[0],0)/o.length,n=o.reduce((g,l)=>g+l[1],0)/o.length,a=[[0,e,0],[0,s-.04,0],[.012,s-.012,.7],[.04,s,1]],d=t.vertexCount;for(const[g,l,c]of a)o.forEach(([f,v],i)=>{const[w,x]=o[(i+o.length-1)%o.length],[y,k]=o[(i+1)%o.length];let z=k-x,S=-(y-w);const u=Math.hypot(z,S);z*(f-r)+S*(v-n)<0&&(z=-z,S=-S);const M=Math.sqrt(1-c*c);t.vertex([f-z/u*g,l,v-S/u*g],[z/u*M,c,S/u*M],i*.03,l)});const h=o.length;for(let g=1;g<a.length;g++)for(let l=0;l<h;l++){const c=(l+1)%h,f=d+(g-1)*h,v=d+g*h;$s(t,f+l,f+c,v+l),$s(t,f+c,v+c,v+l)}const p=t.vertex([r,s,n],[0,1,0],0,0),m=d+(a.length-1)*h;for(let g=0;g<h;g++)$s(t,p,m+g,m+(g+1)%h)}function ho(t,o,e,s,r,n,a,d){t.obox(...pt(o,(e+s)/2,(r+n)/2),o.ax,o.az,s-e,n-r,a,d)}function Sn(t,o,e,s,r,n=0){const a=e/2+n,d=o+s+n,h=(a*a+r*r)/(2*r),p=Math.asin(a/h);return[[t-a,o],...Array.from({length:15},(m,g)=>{const l=-p+2*p*g/14;return[t+Math.sin(l)*h,d-h+Math.cos(l)*h]}),[t+a,o]]}function uu(t,o,e,s,r){const n=e/2,a=(n*n+s*s)/(2*s),d=Math.asin(n/a),h=p=>Array.from({length:17},(m,g)=>{const l=-d+2*d*g/16;return[t+Math.sin(l)*p,o-a+Math.cos(l)*p]});return[...h(a),...h(a+r).reverse()]}function Er(t,o,e,s,r,n,a,d){const p=[[r,r+.1],...d?[[d-.045,d+.045]]:[],[n-.06,n]];for(const[g,l]of[[e,e+.055],[s-.055,s]])ho(t,o,g,l,a,a+.035,r,n);for(const[g,l]of p)ho(t,o,e+.055,s-.055,a+.003,a+.035,g,l);const m=(g,l,c)=>{const[f,v]=pt(o,g,l);return[f,c,v]};for(let g=1;g<p.length;g++){const l=p[g-1][1],c=p[g][0],f=Math.round((c-l)/.046),v=(c-l)/f;for(let i=0;i<f;i++){const w=l+i*v,x=e+.055,y=s-.055;t.quad(m(y,a+.006,w),m(x,a+.006,w),m(x,a+.03,w+v*1.05),m(y,a+.03,w+v*1.05)),t.quad(m(y,a+.016,w-.011),m(x,a+.016,w-.011),m(x,a+.006,w),m(y,a+.006,w))}}}function mu(t,o,e,s){const{frame:r,width:n,depth:a}=_5,d=Mo+2.72,h=.27,p=z=>6.09+.56*z,m=(z,S,u,M)=>[[z,u],[S,u],[S,M],[z,M]],g=(z,S,u)=>{const[M,P]=pt(r,z,S);return[M,u,P]};function l(z,S,u,M,P,A){const _=Array.from({length:z},(G,T)=>n*(T+.5)/z),I=_.map(G=>Sn(G,P,.91,A,.14));eo(t,r,S,S+.26,m(0,n,u,M),I);for(const G of _){eo(o,r,S+.14,S+.19,Sn(G,P,.91,A,.14,.01));for(const[T,L]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])Er(o,r,T,L,P+.01,P+A-.14,S+.1,P+A*.52)}}l(2,0,-.02,d-.18,Mo,2.14),l(3,h,d-.02,p(h)-.035,d+.035,2.6),eo(t,r,-.22,a+.12,m(-.025,n+.025,d-.21,d)),eo(t,r,-.265,-.205,m(-.06,n+.06,d-.11,d-.035));const c=a0(pt(r,n,0),[r.cx,r.cz]);for(const z of[0,n-.105])eo(t,c,z,z+.105,[[.02,d],[h+.02,d],[h+.02,p(h)],[.02,p(.02)]]);eo(t,c,-.08,.06,m(h,1.05,d-.02,p(h)-.055));for(const z of[.11,n/2,n-.11])eo(o,c,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){eo(o,r,f-.038,f+.038,m(.055,n-.055,z,z+.055));for(const S of[.09,n-.09])ho(o,r,S-.032,S+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const S=.09+(n-.18)*z/24,u=z%8===0,M=u?.043:.022;ho(o,r,S-M,S+M,f-M,f+M,u?d:d+.13,u?p(f)-.12:d+1.02)}const v=-.34,i=(z,S,u,M,P,A)=>eo(o,c,u,M,[[z,p(z)+A-P],[S,p(S)+A-P],[S,p(S)+A],[z,p(z)+A]]);i(v,h+.035,-.09,n+.09,.085,0),i(f-.065,f+.065,.015,n-.015,.12,-.08),eo(t,r,v-.025,v+.02,m(-.1,n+.1,p(v)-.09,p(v)+.01));const w=e.seed;e.seed=s;const x=16,y=2,k=(h-v)/y;for(let z=0;z<x;z++){const S=(n+.18)*(z+.5)/x-.09;for(let u=0;u<y;u++){const M=(P,A,E)=>{const j=Math.PI*A/8,_=(P?.088:.111)-E,I=v+u*k+(P?k+.012:-.053);return g(S-_*Math.cos(j),I,p(I)+.003+_*Math.sin(j))};for(let P=0;P<8;P++)e.quad(M(!1,P,0),M(!0,P,0),M(!0,P+1,0),M(!1,P+1,0)),e.quad(M(!1,P,0),M(!1,P+1,0),M(!1,P+1,.016),M(!1,P,.016)),u===0&&e.quad(M(!1,P,.016),M(!1,P+1,.016),M(!0,P+1,.016),M(!0,P,.016))}}e.seed=w}const gu=0,si=1,vu=2,wu=3,ai=4,ri=5,w2=6,Gr=[];function xu(t,o,e){return th(t,o)?(Gr.push({p:t,q:o,height:e}),!0):!1}function ci(t,o,e,s){const r=a=>s*we(o,...a)[1]-e-.02,n=[];for(let a=0;a<t.length;a++){const d=t[a],h=t[(a+1)%t.length],p=r(d),m=r(h);if(p>=0&&n.push(d),p*m<0){const g=p/(p-m);n.push([d[0]+(h[0]-d[0])*g,d[1]+(h[1]-d[1])*g])}}return n}function bu(t){const o=new Io;o.name="NP1-gateway-patio";const e=new Ze,s=new Ze,r=new Ze,n=new Ze,a=new Ze,d=new Ze,h=new Ze;s.horizontal(Z1,.012);for(const k of[H0,fs])s.horizontal(k.outline,.008);s.horizontal(Md(H0),Mo),r.horizontal(ci(fs.outline,To,an.width/2,-1),fs.rise+.012);for(const k of J2(H0)){const z=k1(H0),S=H0.face.thickness,u=[...D1(k,z*(S-.02)),...D1(k,z*1.12).reverse()],M=ci(u,To,In.across,1),P=Math.sign(we(_r,...k[0])[1]);r.horizontal(ci(M,_r,Nn.width/2,P),Mo+.012)}const p=.055;e.seed=3171,m(To,an.stair.risers,an.stair.tread,an.width,0),m(_r,Nn.risers,Nn.tread,Nn.width,.01),e.seed=3170;for(const k of[H0,fs])for(const z of ii(k))k===H0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,In.across)),v2(e,z,k.face.thickness,-.03,Bc(k),k1(k));{const{r:k,across:z,front:S,back:u}=In,M=S+k,P=Bc(H0),A=(_,I)=>pt(To,_,z+I),E=e.vertexCount,j=Array.from({length:17},(_,I)=>A(M-k*Math.sin(I*Math.PI/16),-k*Math.cos(I*Math.PI/16)));pu(e,[...j,A(u,k),A(u,-k)],-.03,P);for(let _=3*E;_<e.pos.length;_+=3){const I=we(To,e.pos[_],e.pos[_+2])[0];if(I>=M||e.pos[_+1]<0)continue;const G=Math.min(1,(M-I)/k),T=Math.sqrt(1-G*G);e.pos[_+1]-=k*(1-T);const L=new rt(e.nor[_],e.nor[_+1],e.nor[_+2]),q=G/Math.max(T,.01);L.set(L.x-q*L.y*To.ax,L.y,L.z-q*L.y*To.az).normalize(),e.nor[_]=L.x,e.nor[_+1]=L.y,e.nor[_+2]=L.z}}{const k=Vs,[z,S,u,M]=k.outline,P=k.face.thickness;v2(e,[z,S],P,-.03,Bc(k),k1(k));const A=D1([z,S],k1(k)*(P-.02)),E=k.rise+.012;r.horizontal([...A,u,M],E);for(const[j,_]of[[A[1],u],[u,M],[M,A[0]]])e.quad([j[0],-.03,j[1]],[_[0],-.03,_[1]],[_[0],E,_[1]],[j[0],E,j[1]])}H0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Nn.edge)return;const{a:S,b:u,n:M}=Ui(H0,z),P=H0.face.thickness;e.obox((S[0]+u[0])/2+M[0]*P/2,(S[1]+u[1])/2+M[1]*P/2,(u[0]-S[0])/Math.hypot(u[0]-S[0],u[1]-S[1]),(u[1]-S[1])/Math.hypot(u[0]-S[0],u[1]-S[1]),Math.hypot(u[0]-S[0],u[1]-S[1]),P,-.03,Mo-.004)}),e.seed=0;for(const{p:k,q:z,height:S}of Gr)!Q2(k,z)&&!Ai.some(u=>Da(u,k)&&Da(u,z))&&eo(e,a0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,na(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,S));Ai.forEach(g),mu(e,n,h,si);for(const k of Pi)c(k);function m(k,z,S,u,M){const P=u/2-M,A=Mo/z,E=(z-1)*S;for(let j=0;j<z;j++){const _=j*S,I=A*(j+1),G=j===z-1,T=k===To&&j===0,L=G?E+.001:_+S+.02,q=Array.from({length:9},(C,F)=>[_-.022-.012*Math.sin(F*2.7+j*1.9)-(F%8?0:-.014),-P+2*P*F/8]);if(T){const C=[[L,-P],[.21,-P-.055],[.105,-P-.12]];for(let V=0;V<=6;V++){const $=Math.PI*V/12;C.push([.068-.085*Math.sin($),-P-.065-.085*Math.cos($)])}q.unshift(...C);const F=[...q,[L,P]].map(([V,$])=>pt(k,V+.012,$));for(let V=1;V<F.length;V++){const[$,N]=F[V-1],[H,Z]=F[V];e.quad([$,-.03,N],[H,-.03,Z],[H,I-p,Z],[$,I-p,N])}s.horizontal([[.22,-P],[-.11,-P],[-.11,-P-.28],[.22,-P-.28]].map(([V,$])=>pt(k,V,$)),.014)}else ho(e,k,_,G?E+.05:E,-P,P,j?A*j-.01:-.03,I-p);const W=[...q,[L,P],...T?[]:[[L,-P]]].map(([C,F])=>pt(k,C,F));s.horizontal(W,I),T&&s.horizontal(W,I-p,!1);for(let C=0;C<(T?q.length:q.length-1);C++){const[F,V]=[W[C],W[C+1]];s.quad([F[0],I-p,F[1]],[V[0],I-p,V[1]],[V[0],I,V[1]],[F[0],I,F[1]]),s.quad([V[0],I-p,V[1]],[F[0],I-p,F[1]],[F[0],I,F[1]],[V[0],I,V[1]])}}}function g(k,z){const{length:S,door:u}=k,{ax:M,az:P,cx:A,cz:E,ox:j,oz:_}=k.frame,I=a0([j-A*Xr,_-E*Xr],[M,P]),G=Gr.find(yt=>Da(k,yt.p)&&Da(k,yt.q)),T=Math.max(((G==null?void 0:G.height)??6)+1.45,7.4),L=.34,q=Math.min(0,...Gr.filter(yt=>Da(k,yt.p)&&Da(k,yt.q)).map(yt=>we(I,...yt.p)[0])),W=Mo+3.88,C=k.windows.map(yt=>({...yt,height:1.36,rise:.17})),F=C.map(yt=>Sn(yt.at,W,yt.width,yt.height,yt.rise));let V=Mo,$=0;u&&($=we(I,...u.at)[0],V=Mo+(u.step??0),F.push(Sn($,V,u.width,u.height,u.rise))),eo(e,I,0,L,na(q,S,-.02,T),F),ho(e,I,q,S,-.03,L+.02,T,T+.05);for(const yt of C){const[$t,Bt,ye]=[yt.at-yt.width/2,yt.at+yt.width/2,W+yt.height-yt.rise];eo(n,I,.11,.16,Sn(yt.at,W,yt.width,yt.height,yt.rise,.01));for(const[Wt,ie]of[[$t,yt.at-.004],[yt.at+.004,Bt]])Er(n,I,Wt,ie,W+.01,ye+.02,.07,W+.6);h.seed=si,ho(h,I,$t-.06,Bt+.06,-.03,.1,W-.025,W)}if(C.length===2){const yt=(C[0].at+C[1].at)/2,$t=pt(I,yt,.015);Mr(e,$t,W,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,I,yt-.085,yt+.085,-.075,.03,W+1.05,W+1.11)}if(!u)return;const N=C.length===1,H=N?-.12:0,Z=u.lanterns.map(yt=>$-yt);if(N){const yt=Math.min(...Z)-.2,$t=Math.max(...Z)+.2,Bt=C[0];eo(e,I,H,0,na(yt,$t,-.02,W-.1),[Sn($,V,u.width,u.height,u.rise)]);for(const[ie,Me,ee]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])eo(e,I,H-ee,.004,na(yt-ee,$t+ee,W+ie,W+Me));const ye=Bt.width/2,Wt=W+Bt.height;eo(e,I,-.045,0,na(Bt.at-ye-.13,Bt.at+ye+.13,W-.04,Wt+.52),[Sn(Bt.at,W,Bt.width,Bt.height,Bt.rise)]);for(const[ie,Me,ee]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])eo(e,I,-.045-ee,.004,na(Bt.at-ye-.13-ee,Bt.at+ye+.13+ee,Wt+ie,Wt+Me))}u.surround&&eo(e,I,-.04,0,Sn($,Mo,u.width,u.height,u.rise,u.surround),[Sn($,V,u.width,u.height,u.rise)]),u.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([yt,$t],Bt)=>eo(e,I,-.04-yt,0,uu($,V+u.height+(u.surround??0)+.1+$t,u.hood+Bt*.05,u.rise,Bt===2?.045:.052)));const ht=$-u.width/2,gt=$+u.width/2,jt=V+u.height-u.rise,Gt=.2;if(u.leaves==="louvred"){eo(n,I,Gt,Gt+.05,Sn($,V,u.width,u.height,u.rise,.01));for(let yt=0;yt<4;yt++)Er(n,I,ht+u.width*yt/4+.003,ht+u.width*(yt+1)/4-.003,V+.015,jt+.02,Gt-.04,V+.96);ho(n,I,ht,gt,Gt-.045,Gt,jt+.02,jt+.06)}else{eo(d,I,Gt+.06,Gt+.1,Sn($,V,u.width,u.height,u.rise,.01)),eo(a,I,Gt,Gt+.055,Sn($,V,u.width,u.height,u.rise,.01),[na(ht+.08,gt-.08,V+.005,jt-.05)]);for(const[yt,$t]of[[ht+.08,$-.004],[$+.004,gt-.08]]){for(const[Bt,ye]of[[yt,yt+.085],[$t-.085,$t]])ho(a,I,Bt,ye,Gt+.012,Gt+.06,V+.02,jt-.05);for(const[Bt,ye]of[[V+.02,V+.3],[V+.95,V+1.01],[jt-.14,jt-.05]])ho(a,I,yt,$t,Gt+.016,Gt+.06,Bt,ye)}h.seed=ri;for(const yt of[$-.05,$+.05])ho(h,I,yt-.012,yt+.012,Gt-.03,Gt+.012,V+.98,V+1.1);for(const yt of[-1,1]){const $t=pt(I,yt<0?ht+.045:gt-.045,Gt-.02),Bt=pt(I,yt<0?ht+.19:gt-.19,H-.16),ye=a0(yt<0?$t:Bt,yt<0?[Bt[0]-$t[0],Bt[1]-$t[1]]:[$t[0]-Bt[0],$t[1]-Bt[1]]),Wt=Math.hypot(Bt[0]-$t[0],Bt[1]-$t[1]),ie=a0(pt(ye,Wt,0),[-ye.ax,-ye.az]);for(const Me of[ye,ie])Er(a,Me,0,Wt,V+.015,jt-.04,-.04,V+.86);ho(a,ye,.01,Wt-.01,-.005,.005,V+.015,jt-.04)}}if(u.step){const yt=u.width/2+.08;ho(e,I,$-yt,$+yt,-.34,.02,Mo-.01,V-.03),h.seed=gu,ho(h,I,$-yt-.01,$+yt+.01,-.36,Gt+.05,V-.03,V+.006)}for(const yt of Z)l(I,yt,N&&yt>Math.min(...Z)-.2?H:0,Mo+1.62);z===0&&Mr(e,pt(I,S-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function l(k,z,S,u){const M=pt(k,z,S-.115);ho(e,k,z-.03,z+.03,S-.08,S,u+.06,u+.12),ho(e,k,z-.045,z+.045,S-.015,S,u-.12,u+.2),Mr(e,M,u,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),h.seed=ri;for(let P=0;P<8;P++){const A=(P+.5)*Math.PI/4;h.obox(M[0]+Math.cos(A)*.0705,M[1]+Math.sin(A)*.0705,-Math.sin(A),Math.cos(A),.024,.008,u-.12,u+.1)}}function c(k){const z=a0(k.at,oh(k.turn??0)),S=Mo,u=(P,A,E)=>{const[j,_]=pt(z,P,A);return new rt(j,S+E,_)},M=(P,A,E,j)=>{const[_,I,G,T]=[P,A,E,j].map(L=>[L.x,L.y,L.z]);h.quad(_,I,G,T),h.quad(T,G,I,_)};if(k.kind==="dining-set"){const P=Ha.length/2,A=Ha.width/2;for(let j=0;j<7;j++){const _=-A+Ha.width*j/7+.0025,I=-A+Ha.width*(j+1)/7-.0025;h.seed=wu+j*.05,ho(h,z,-P,P,_,I,S+.713,S+.74);const G=(T,L)=>u(T,L,.713).toArray();h.quad(G(-P,_),G(P,_),G(P,I),G(-P,I))}h.seed=ai;for(const j of[-A+.09,A-.09])ho(h,z,-P+.05,P-.05,j-.02,j+.02,S+.66,S+.714);for(const j of[-P+.08,P-.08]){ho(h,z,j-.02,j+.02,-A+.09,A-.09,S+.66,S+.714);for(const _ of[-A+.09,A-.09])ho(h,z,j-.025,j+.025,_-.025,_+.025,S,S+.714)}const E=(k.seats??6)/2;for(const j of[-1,1])for(let _=0;_<E;_++){const I=(_-(E-1)/2)*.6,G=q=>j*(A+.06+q),T=.24,L=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let q=1;q<L.length;q++){const[W,C]=L[q-1],[F,V]=L[q];h.seed=w2,M(u(I-T+.02,G(W),C),u(I+T-.02,G(W),C),u(I+T-.02,G(F),V),u(I-T+.02,G(F),V)),h.seed=ai;for(const $ of[-T,T])Zt(h,u(I+$,G(W),C),u(I+$,G(F),V),.013)}h.seed=ai,Zt(h,u(I-T,G(.56),.95),u(I+T,G(.56),.95),.013);for(const q of[-T,T])Zt(h,u(I+q,G(.02),0),u(I+q,G(.03),.64),.014),Zt(h,u(I+q,G(.5),0),u(I+q,G(.4),.42),.014),Zt(h,u(I+q,G(0),.64),u(I+q,G(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){h.seed=vu,ho(h,z,-.25,.25,-.25,.25,S,S+.09),ho(h,z,-.21,.21,-.21,.21,S+.09,S+.14),h.seed=w2;const P=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],A=18,E=([j,_],I)=>Array.from({length:A+1},(G,T)=>{const L=T*2*Math.PI/A,q=_*(1+.1*Math.sin(L*5+I*.5)+.05*Math.sin(L*3-I));return u(Math.cos(L)*q,Math.sin(L)*q,j)});for(let j=1;j<P.length;j++){const _=E(P[j-1],j-1),I=E(P[j],j);for(let G=0;G<A;G++)M(_[G+1],_[G],I[G],I[G+1])}}else if(k.kind==="chiminea"){const P=k.at;h.seed=si,Mr(h,P,S,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),h.seed=ri;for(let I=0;I<3;I++){const G=I*2*Math.PI/3+.4;Zt(h,u(Math.cos(G)*.12,Math.sin(G)*.12,.25),u(Math.cos(G)*.24,Math.sin(G)*.24,0),.016)}const A=Pi.find(I=>I.kind==="dining-set").at,E=Math.hypot(A[0]-P[0],A[1]-P[1]),j=[(A[0]-P[0])/E,(A[1]-P[1])/E],_=a0([P[0]+j[0]*.205,P[1]+j[1]*.205],[-j[1],j[0]]);eo(h,_,-.03,.03,Sn(0,S+.3,.2,.22,.09))}}function f(k){const z=k[0],S=k[k.length-1],u=k.map(P=>Os(...P,...z,...S)),M=Math.max(...u);if(M>.015){const P=u.indexOf(M);return f(k.slice(0,P+1))+f(k.slice(P))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${S.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const v=Mo/an.stair.risers,i=$e({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${v})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${v-p}-foot) : 0.;
    float base=1.-smoothstep(.003,.035+.12*wash+.017*dash,foot);
    float pit=smoothstep(.24,.48,dash+.61*grit+.16*base);
    float grime=base*(.36+.58*dash+.44*grit)+.29*pit;
    if(riser) {
      // The white fronts in IMG_3170 carry little of the bed's ochre splash.
      grime*=.32;
    } else {
      float rim=smoothstep(.34,.46,foot)*(1.-smoothstep(.462,.47,foot));
      grime+=rim*(.12+.24*wash)*(.56+.88*dash);
    }
    s.albedo=vec3(.86,.835,.79)*(.96+.11*wash+.10*dash+.16*grit)
             *(1.-vec3(.58,.73,.88)*grime);
    s.height=.0012*wash+.0014*dash+.0007*grit-.0014*pit;
    s.ao=(1.-.47*under)*(.65+.35*smoothstep(.003,.046,foot));
    s.rough=.85+.12*pit;
    return s;
  }
  // Clean white render: only the trowel's slight waves and the brush. Solid noise, so rounded pieces stay smooth.
  float fade=1.-smoothstep(.003,.012,length(fwidth(wp)));
  float wave=fbm3(wp*2.3), trowel=fbm3(wp*vec3(4.1,6.3,4.1)+7.), grit=vnoise(wp*70.);
  s.albedo=vec3(.885,.88,.86)*(.965+.05*wave+.03*trowel);
  if(wn.y<-.5) s.albedo*=.55; // little light reaches under a moulding or an arch
  s.rough=.9-.07*trowel;
  s.height=wave*.008+trowel*.005+grit*.0006*fade;
  return s;
}`}),w=$e({key:"gateway-stone",surface:`${uc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${v}*floor(wp.y/${v}+.5);
  if(wn.y<.5){
    // IMG_3170. The cut edges show mottled buff stone and an uneven
    // whitewash line. Projecting the tread joints straight down the cut
    // produced dark stripes. Grain scale and lime overlap are provisional.
    float down=level-wp.y;
    float bed=vnoise(wp*vec3(7.,19.,7.));
    float wash=vnoise(wp*vec3(34.,59.,34.));
    float chip=(vnoise(wp*116.)-.5)*(1.-smoothstep(.005,.018,pixel));
    float lip=1.-smoothstep(.001,.005+.008*wash+.45*pixel,down);
    float nick=smoothstep(.56,.83,wash+.62*chip+.17*lip);
    float edge=${p}-down;
    float overlap=.001+.011*wash+.009*(bed-.5)+.005*chip;
    float lime=1.-smoothstep(overlap-.002,overlap+.002+.55*pixel,edge);
    vec3 cut=mix(vec3(.196,.164,.137),vec3(.433,.337,.232),bed);
    cut*=.76+.49*wash+.65*chip-.29*nick+.48*lip;
    s.albedo=mix(cut,vec3(.81,.784,.745)*(.93+.13*wash+.12*chip),lime);
    s.height=.0018*wash+.0013*chip-.002*nick-.001*lip+.001*lime;
    s.rough=.89+.07*nick;
    s.ao*=.68+.32*smoothstep(.0,.012,edge);
    return s;
  }
  vec2 stone=wp.xz+vec2(.53,-.78)*level;
  s.albedo=gateStone(stone,pixel,step(${Mo-.01},level),s.rough,s.height);
  if(level<${Mo-.01}){
    vec2 flight=mat2(${To.ax},${To.cx},${To.az},${To.cz})*
                (wp.xz-vec2(${To.ox},${To.oz}));
    float toe=length(vec2(flight.x-${an.stair.tread}*level/${v},max(abs(flight.y)-${an.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${In.front+In.r}),flight.y-${In.across}))-${In.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${ii(fs).map(f).join("")}
    } else {
      ${ii(H0).map(f).join("")}
    }
    float grit=vnoise2(wp.xz*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
    s.albedo*=1.-dust*vec3(.38,.44,.52);
    s.rough=mix(s.rough,.98,dust);
    s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    // Continue the adjoining lawn's yucca and flower contact across the apron.
    vec2 g=mat2(${Le.ax},${Le.cx},${Le.az},${Le.cz})*(wp.xz-vec2(${Le.ox},${Le.oz}));
    vec2 q=vec2(-g.x,g.y);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    float bin=1.-smoothstep(.083,.42,length(q-vec2(8.476,1.693)));
    float flank=length(q-vec2(clamp(q.x,7.22,8.33),clamp(q.y,2.20,3.09)));
    float border=1.-smoothstep(.06,.49,flank);
    s.ao*=1.-max(max(.62*flowers,.79*(1.-smoothstep(.20,.58,foot))),max(.8*bin,.68*border));
  }
  return s;
}`}),x=$e({key:"gateway-pieces",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){
    // obox runs U across the top and V along it. Swap on the vertical edges.
    vec2 board=abs(wn.y)>.5 ? uv : uv.yx;
    float grain=fbm2(board*vec2(49.,1.9)+vPSeed*113.);
    s.albedo=vec3(.65,.60,.52)*(.88+.24*grain+.04*n);
    s.rough=.81; s.height=.00035*grain;
    return s;
  }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`}),y=(k,z,S,u=!0)=>{if(!z.idx.length)return;const M=new i0(z.build(),S);M.name="NP1-"+k,M.castShadow=u,M.receiveShadow=!0,o.add(M)};return y("paving",s,w,!1),y("soil",r,t.soilMound,!1),y("white",e,i),y("shutters",n,t.timberDark),y("doors",a,t.timberDark),y("glass",d,t.glass,!1),y("pieces",h,x),o}const na=(t,o,e,s)=>[[t,e],[o,e],[o,s],[t,s]],Da=(t,o)=>{const[e,s]=we(t.frame,...o);return Math.abs(s)<.05&&e>-.4&&e<t.length+.05};function ii(t){const o=[],e=t.edges.map((a,d)=>a.kind==="face"&&!t.openings.some(h=>h.edge===d)),s=e.length,r=e.findIndex((a,d)=>a&&!e[(d+s-1)%s]);let n=!1;for(let a=0;a<s;a++){const d=(r+a)%s;if(!e[d]){n=!1;continue}const{a:h,b:p}=Ui(t,d);n||o.push([h]),o[o.length-1].push(p),n=!0}return o}const qi=.026,Lh=46,Fs=Lh*qi/2;function yu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const s=e.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const r=new Y1(e);r.colorSpace=Ji;const n=tc(r,new me(.95,.94,.89),"W1-letters"),a=[],d=[],h=[];let p=13.21,m=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}s.fillText(c,(m+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[v,i]of[[0,1],[1,1],[0,0],[1,0]])a.push(...D0(l0(p+(.5-v)*.079,.968,2.063+(i-.5)*.167))),d.push((m+v)*116/1536,i);const f=m*4;h.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,m++}const g=new uo;g.setAttribute("position",new E0(a,3)),g.setAttribute("uv",new E0(d,2)),g.setAttribute("aSeed",new E0(new Array(a.length/3).fill(0),1)),g.setIndex(h),g.computeVertexNormals(),n.side=jo;const l=new i0(g,n);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Mu(t,o,e,s){const r=e("ironBlack"),n=e("ironGreen");function a(p,m,g,l){const c=l/2;o("lanternPane",p-c*.82,p+c*.82,m-c*.82,m+c*.82,g,g+l*1.32);for(const v of[-1,1])for(const i of[-1,1]){const w=l0(p+v*c*.78,m+i*c*.78,g),x=l0(p+v*c,m+i*c,g+l*1.35);Zt(r,w,x,.01),Zt(r,x,l0(p,m,g+l*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,m-c*.86,m+c*.86,g-.014,g+.014),o("ironBlack",p-c*1.15,p+c*1.15,m-c*1.15,m+c*1.15,g+l*1.31,g+l*1.36);const f=(v,i,w)=>D0(l0(p+(v===0||v===3?-i:i),m+(v<2?-i:i),g+l*w));for(let v=0;v<4;v++){const i=(v+1)%4;r.quad(f(i,c*1.15,1.36),f(v,c*1.15,1.36),f(v,.018,1.86),f(i,.018,1.86))}Zt(r,l0(p,m,g+l*1.72),l0(p,m,g+l*2.07),.035,.012)}function d(p,m,g,l,c){const f=p-g/2,v=p+g/2;o("painted",f-.055,v+.055,m-.19,m+.08,l-.19,l),o("terracotta",f-.05,v+.05,m-.205,m+.12,l,l+.032),o("painted",f-.07,v+.07,m-.18,m+.08,c,c+.085),o("painted",f-.105,v+.105,m-.21,m+.04,c+.085,c+.14);const i=Math.round(g/.109);for(let w=0;w<=i;w++){const x=f+w*g/i;o("ironGreen",x-.009,x+.009,m-.169,m-.15,l+.03,c)}for(const w of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,v+.012,m-.178,m-.153,w,w+.021);for(const x of[f,v])o("ironGreen",x-.011,x+.011,m-.16,m+.06,w,w+.021)}}s.forEach(({s:p,face:m,width:g,sill:l,head:c},f)=>{if(f)for(const i of[-1,1]){const w=p+i*g*.25;o("timberBench",w-g*.245,w+g*.245,m+.077,m+.122,l,c);for(const x of[-1,1]){const y=w+x*(g*.25-.032);o("timberDark",y-.029,y+.029,m+.047,m+.079,l,c)}for(let x=l+.09;x<c-.05;x+=.055)o("timberDark",w-g*.25+.061,w+g*.25-.061,m+.064,m+.08,x,x+.043)}if(!f){o("timberBench",p-.405,p+.405,m+.092,m+.122,l,c),o("timber",p-.322,p+.322,m+.07,m+.092,l+.092,c-.1),o("timberBench",p-.295,p+.295,m+.062,m+.07,l+.123,c-.128);for(const w of[-1,1]){const x=p+w*.37;o("timberDark",x-.036,x+.036,m+.035,m+.1,l,c)}for(let w=0;w<48;w++){const x=p-.48+w*.02;o("painted",x,x+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",p-.5,p+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const x=p+w*(g/2+.055);o("painted",x-.055,x+.055,m-.047,m+.02,l-.14,c+.043)}const i=[[p-Fs,c]];for(let w=0;w<Lh;w++){const x=w*qi-Fs,y=p+((w+1)*qi-Fs),k=2.59+.122*Math.cos(5.1*x);i.push([p+x,k],[y,k]),o("painted",p+x,y,.804,1.32,k-.006,k+.065),o("coping",p+x,y,.846,.99,k-.043,k-.005)}i.push([p+Fs,c]),eo(e("stucco"),fa,.985,1.26,i);return}o("stucco",p-g/2,p+g/2,m,m+.047,l,l+.49),o("stucco",p-g/2,p+g/2,m,m+.047,c-.23,c),o("terracotta",p-g/2,p+g/2,m-.02,m+.06,l+.49,l+.515),o("stucco",p-g/2-.035,p+g/2+.035,m-.148,m+.005,0,l-.19),o("painted",p-g/2-.05,p+g/2+.05,m-.175,m-.14,0,.756),d(p,m,g,l,c),o("timberDark",p-.48,p+.48,m-.011,m+.025,4.18,5.54),d(p,m,.96,4.18,5.54);const v=p+.99;o("ironBlack",v-.05,v+.05,m-.045,m+.02,2.42,2.86),Zt(r,l0(v,m,2.56),l0(v,m-.45,2.56),.017);for(let i=0;i<22;i++){const w=x=>l0(v,m-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Zt(r,w(i*.237),w((i+1)*.237),.008)}for(const i of[.093,.303]){const w=x=>l0(v,m-i+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Zt(r,w(.3*x),w(.3*(x+1)),.006)}a(v,m-.44,2.565,.225)}),yu(t,o);for(const[p,m,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,m,g-.032,g,3.52,3.6),o("stucco",p,m,g-.12,1.93,6.23,6.36),o("coping",p,m,g-.19,g-.12,6.29,6.36);const l=Math.ceil((m-p)/.166);for(let c=0;c<l;c++){const f=p+(c+.5)*(m-p)/l;Zt(e("roof"),l0(f,g-.2,6.39),l0(f,1.95,6.54),.083,.071,10)}}Zt(e("painted"),l0(19.63,1.046,.59),l0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Zt(n,l0(19.63,1.046,p),l0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const m=-1.93+p*.031,g=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,g),o("painted",8.8,9.2,m,m+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(n,l0(9.58,-1.88,1.05),l0(9.58,-1.88,3.58),.057,.034,10),Zt(n,l0(9.58,-1.88,1.05),l0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const m=-.905+p*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let p=0;p<3;p++)for(let m=0;m<2;m++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function h(p,m,g,l,c,f){const v=(x,y)=>D0(l0(x,y,Va(x)+f)),i=[v(m,l),v(m,c),v(g,c),v(g,l)];e(p).quad(i[0],i[1],i[2],i[3]);const w=f<=.005?f+.001:f-.0049;for(let x=0;x<4;x++){const y=i[x],k=i[(x+1)%4];e(p).quad([y[0],y[1]-w,y[2]],[k[0],k[1]-w,k[2]],k,y)}}h("ironBlack",8.51,8.89,-.514,-.124,.003),h("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)h("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);h("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,m,g,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=m-l/2,f=m+l/2,v=p-g/2,i=p+g/2;if(h("ironBlack",v,i,c,f,.003),h(p<15?"coping":"ironGreen",v+.012,i-.012,c+.012,f-.012,.005),p>15){for(let w=c+.025;w<f-.018;w+=.016)h("ironBlack",v+.018,i-.018,w,w+.005,.0065);if(p<29)for(let w=v+.025;w<i-.018;w+=.022)h("ironBlack",w,w+.004,c+.018,f-.018,.0075);for(const w of[-.019,.019])h("ironBlack",p-.01,p+.01,m+w-.015,m+w+.015,.009)}else h("ironBlack",p-.013,p+.013,m-.011,m+.011,.007)}}const x2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ku(t,o){const e=new Io;e.name="W1";const s=new Map;function r(f){return s.has(f)||s.set(f,new Ze),s.get(f)}const n=(f,v,i)=>{const[w,x]=f===mc?Qi(v):P0(f,v);return[w,i,x]},a=(f,v,i,w,x,y,k)=>{if(f==="coping"){No(r(f),[n(v,w,k),n(v,x,k),n(i,x,k),n(i,w,k)],k-y);return}const[z,S]=P0((v+i)/2,(w+x)/2);y>0&&r(f).quad(n(v,w,y),n(i,w,y),n(i,x,y),n(v,x,y)),r(f).obox(z,S,fa.ax,fa.az,i-v,x-w,y,k)};function d(f,v,i,w=!0){const x=new i0(v.build(),i);x.name=f,x.receiveShadow=!0,x.castShadow=w,e.add(x)}const h=new Ze;for(let f=1;f<Ka.length;f++){const[v,i]=Ka[f-1],[w,x]=Ka[f],y=f===4?1.12:1.03;h.quad(n(v,-y,i),n(v,y,i),n(w,y,x),n(w,-y,x));for(const k of[-1,1]){if(k<0&&v===10.1)continue;const z=y*k,S=[n(v,z,0),n(w,z,0),n(w,z,x),n(v,z,i)];k<0&&S.reverse(),r("stucco").quad(S[0],S[1],S[2],S[3])}}const p=r("stucco");h.quad(n(10.1,-1.5,.57),n(10.1,-1.03,.57),n(11.5,-1.03,.57),n(11.5,-1.5,.57)),p.quad(n(11.5,-1.5,0),n(10.1,-1.5,0),n(10.1,-1.5,.57),n(11.5,-1.5,.57));function m(f,v,i,w){p.quad(n(f,v,0),n(f,i,0),n(f,i,w),n(f,v,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),d("W1-paving",h,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const v=f<0?-1.08:.99,i=v+.09,w=r("painted"),x=Va(2)+.023,y=Va(6.4)+.023;w.quad(n(2,v,x),n(2,i,x),n(6.4,i,y),n(6.4,v,y));for(const[k,z,S]of[[2,6.4,i],[6.4,2,v]])w.quad(n(k,S,0),n(z,S,0),n(z,S,Va(z)+.023),n(k,S,Va(k)+.023));w.quad(n(2,v,0),n(2,i,0),n(2,i,x),n(2,v,x)),w.quad(n(6.4,i,0),n(6.4,v,0),n(6.4,v,y),n(6.4,i,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(f,v,i,w)=>({left:P0(f,v),right:P0(f,i),base:0,top:w});za(r("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),za(r("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,v,i,w){const{s:x,face:y,width:k,sill:z,head:S}=x2[f],u=x-k/2,M=x+k/2,P=f===0?1.26:1.91;f===0?eo(r("stucco"),fa,y,P,[[v,0],[i,0],[i,w],[x+Fs,w],[x+Fs,S],[M,S],[M,z],[u,z],[u,S],[x-Fs,S],[x-Fs,w],[v,w]]):eo(r("stucco"),fa,y,P,[[v,0],[i,0],[i,w],[v,w]],[[[u,z],[M,z],[M,S],[u,S]]]),a("timberDark",u,M,y+.12,y+.18,z,S),f&&a("painted",v,i,y-.05,y,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new i0(new Lo(.48,1.05,Rs.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Rs.x,Rs.soil/2,Rs.z),c.receiveShadow=!0,e.add(c),Mu(e,a,r,x2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var v;f instanceof i0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((v=f.material.map)==null||v.dispose(),f.material.dispose()))})};for(const[f,v]of s)d("W1-"+f,v,t[f]);return e}const ca=.051;function zu(t){const o=new Io;o.name="Eva-steps",o.position.set(wn.ox,0,wn.oz),o.rotation.y=Math.atan2(-wn.az,wn.ax);const e=new Ze,s=new Ze,[r,n]=I0.across;I0.risers.forEach((h,p)=>{const m=I0.risers[p+1]??I0.end,g=.5*(p+1)/I0.risers.length,l=g-ca;e.box(h,0,r,m,l,n),s.box(h,l,r,h+ca,g,n),s.quad([h+ca,l,r],[h+ca,g,r],[m,g,r],[m,l,r]),s.quad([m,l,n],[m,g,n],[h+ca,g,n],[h+ca,l,n]),s.quad([m,l,r],[m,g,r],[m,g,n],[m,l,n])});function a(h,p,m){const g=(v,i)=>e.vertex([v,i,h],[0,0,m],v,i),l=g(0,0),c=g(p,0),f=g(p,.5*p/I0.end);e.tri(l,m>0?c:f,m>0?f:c)}a(-.64,I0.end,-1),a(r,I0.risers[0],1);for(const[h,p]of[[-1.05,-.64],[n,1.05]])e.quad([I0.end,0,h],[I0.end,0,p],[I0.end,.5,p],[I0.end,.5,h]);const d=$e({key:"eva-stone",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(uv*180.);
  float patchy=fbm2(uv*18.);
  float chips=smoothstep(.57,.8,vnoise2(uv*64.)+.12*grit);
  s.albedo=mix(vec3(.105,.098,.083),vec3(.50,.464,.39),patchy)*(.65+.54*grit);
  s.albedo*=1.-.46*chips;
  s.height=.003*patchy+.001*grit-.003*chips;
  s.rough=.92;
  return s;
}`});for(const h of[new i0(e.build(),t.painted),new i0(s.build(),d)])h.name=h.material===d?"Eva-stone":"Eva-risers",h.castShadow=h.receiveShadow=!0,o.add(h);return o}const rc=xi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Su="elena-south-lawn-west-wall",ia=(t,o)=>a0(t,[o[0]-t[0],o[1]-t[1]]),Tr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function _s(t){return(o,e,s,r,n,a,d)=>{const[h,p]=pt(t,(e+s)/2,(r+n)/2);o.obox(h,p,t.ax,t.az,Math.abs(s-e),Math.abs(n-r),a,d)}}function li(t,o,e,s){for(let r=1;r<o.length;r++){const n=o[r-1],a=o[r];_s(ia(n,a))(t,-.012,Tr(n,a)+.012,-e/2,e/2,0,s)}}function hi(t,o,e,s,r=!1,n=!1,a){const d=e/2,h=Math.min(.02,d*.68),p=o.map(([c,f])=>new W0(c,f)),m=[],g=(c,f,v=0)=>{const i=[];a!==void 0&&(v=Math.max(v,a-s));const w=(x,y,k,z)=>i.push(t.vertex([c.x-f.y*x,y>0?y+v:0,c.y+f.x*x],[-f.y*k,z,f.x*k],x,y));w(-d,0,-1,0);for(const x of[-1,1])for(let y=0;y<=5;y++){const k=(x<0?y:5-y)*Math.PI/10;w(x*(d-h+h*Math.cos(k)),s-h+h*Math.sin(k),x*Math.cos(k),Math.sin(k))}w(d,0,1,0),m.push(i)},l=p.length;p.forEach((c,f)=>{const v=c.clone().sub(p[(f+l-1)%l]).normalize(),i=p[(f+1)%l].clone().sub(c).normalize();if(!r&&(f===0||f===l-1)){if(g(c,f===0?i:v,n&&f===0?y0:0),n&&f===0){const z=we(g0,c.x,c.y)[0],S=i.x*g0.ax+i.y*g0.az;g(c.clone().addScaledVector(i,(Fo-z)/S),i,y0)}return}const w=Math.atan2(v.cross(i),v.dot(i));if(Math.abs(w)<.001){g(c,i);return}const x=d+.006,y=c.clone().addScaledVector(v,-x*Math.tan(Math.abs(w)/2)),k=y.clone().addScaledVector(new W0(-v.y,v.x),Math.sign(w)*x);for(let z=0;z<=10;z++){const S=w*z/10,u=y.clone().rotateAround(k,S),M=n&&f===1?y0*we(g0,u.x,u.y)[0]/Fo:0;g(u,new W0(Math.cos(v.angle()+S),Math.sin(v.angle()+S)),M)}}),r&&m.push(m[0]);for(let c=1;c<m.length;c++){const f=m[c-1],v=m[c];for(let i=1;i<f.length;i++)t.tri(f[i-1],f[i],v[i]),t.tri(f[i-1],v[i],v[i-1])}if(!r)for(const c of[m[0].slice().reverse(),m[m.length-1]]){const f=c.map(w=>t.pos.slice(w*3,w*3+3)),v=new rt().subVectors(new rt(...f[1]),new rt(...f[0])).cross(new rt().subVectors(new rt(...f[f.length-1]),new rt(...f[0]))).normalize(),i=f.map(w=>t.vertex(w,[v.x,v.y,v.z],0,w[1]));for(let w=2;w<i.length;w++)t.tri(i[0],i[w-1],i[w])}}function Pu(t){const{s:o,o:e}=Ls.lamp,s=(n,a)=>pt(wo,o+n,e+a),r=(n,a,d=16,h=[0,0])=>{const p=a.map(([g,l])=>Array.from({length:d},(c,f)=>{const v=.081+(g-2.802)*.045/.333,i=(f+.5)*2*Math.PI/d,w=d===4?Math.SQRT2:1,[x,y]=s(l*w*Math.cos(i)+h[0]*v,l*w*Math.sin(i)+h[1]*v);return[x,g,y]})),m=(g,l)=>n.horizontal(p[g].map(([c,,f])=>[c,f]),a[g][0],l);m(0,!1);for(let g=1;g<p.length;g++)for(let l=0;l<d;l++){const c=(l+1)%d;n.quad(p[g-1][l],p[g][l],p[g][c],p[g-1][c])}m(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const n of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[n,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Au(t,o,e,s,r){const n=new Ze;for(const Wt of rc)n.horizontal(Wt,.098);const a=new i0(n.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const d=new Ze;for(const Wt of xi.borders){const ie=Wt.id==="cervantes-elena-lawn-1-curb",Me=ie?[rc[0][3],...Wt.points]:Wt.points;hi(d,Me,.106,.145,!1,ie)}const h=xi.regions.find(Wt=>Wt.id==="cervantes-lawn-door-path");t.terra.horizontal(h.ring,.006);for(const Wt of ya.planters)hi(d,Wt.ring,Wt.wall,Wt.height,!0);const p=a0(O0.origin,O0.along),m=O0.steps[0],[g,l]=we(g0,...pt(p,m.width/2+.07,m.back)),c=.235,f=(O0.bed.height-c)*Fo/y0;hi(d,[[5.02,.85],[f,.85],[g,.85],[g,l]].map(([Wt,ie])=>pt(g0,Wt,ie)),.14,c,!1,!0,O0.bed.height);const i=new i0(d.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,e.add(i);const w=(Wt,ie,Me,ee,Ht)=>{const je=_s(Wt),ae=ie-Me/2,Kt=ie+Me/2,Ee=Math.sign(Ht);for(let qe=0;qe<10;qe++){const ve=ae+Me*qe/10;je(t.timberDark,ve,ve+Me/10-.004,Ht,Ht+Ee*.033,.07,ee)}for(const qe of[ae-.09,Kt])je(t.painted,qe,qe+.09,Ht,Ht+Ee*.085,0,ee+.12);je(t.painted,ae-.1,Kt+.1,Ht,Ht+Ee*.12,ee,ee+.12),je(t.terra,ae-.04,Kt+.04,Ht,Ht+Ee*.2,0,.1),je(t.ironB,Kt-.17,Kt-.08,Ht+Ee*.03,Ht+Ee*.094,1,1.046)};for(const Wt of Rr.walls.filter(ie=>ie.id.startsWith("elena-south-")))for(let ie=1;ie<Wt.points.length;ie++){const Me=Wt.points[ie-1],ee=Wt.points[ie],Ht=ia(Me,ee),je=Tr(Me,ee),ae=Wt.thickness/2,Kt=_s(Ht),Ee=Wt.id==="elena-south-mouth-patio-wall"&&ie===1,qe=Ee?.765:0,ve=Ee?.142:0;if(Ee&&Kt(t.painted,0,je,-ae,ae,0,ve),Kt(t.painted,qe,je,-ae,ae,ve,Wt.height),Kt(t.painted,qe-.025,je+.025,-ae-.03,ae+.03,Wt.height,Wt.height+.065),Ee){const se=ae+.03;t.painted.horizontal([pt(Ht,qe-.025,-se),pt(Ht,je+.025,-se),pt(Ht,je+.025,se),pt(Ht,qe-.025,se)],Wt.height,!1)}for(const se of Wt.doors){const[Yt]=we(Ht,se.at[0],se.at[1]);Yt>0&&Yt<je&&w(Ht,Yt,se.width,se.height,-ae)}for(const se of Ls.climbers.filter(Yt=>Yt.wall===Wt.id&&Yt.segment===ie-1)){const Yt=se.side==="west"?1:-1;r.push({p:pt(Ht,se.from,Yt*ae),q:pt(Ht,se.to,Yt*ae),n:[Yt*Ht.cx,Yt*Ht.cz],top:se.height+.24,base:se.height*.46})}if(Wt.id===Su&&ie===1){const se=Ls.sign;[...se.plaques].reverse().forEach((Yt,et)=>{const[zt,ut]=pt(Ht,se.from+se.plaqueWidth/2+et*(se.plaqueWidth+se.gap),-ae);s.push({x:zt,z:ut,y:se.y,nx:-Ht.cx,nz:-Ht.cz,text:Yt,w:se.plaqueWidth,h:se.plaqueHeight,darkTiles:!0})})}}for(const Wt of Ls.facade){const ie=_s(ia(Wt.face[0],Wt.face[1]));for(const Me of Wt.boxes)ie(t.painted,Me.along[0],Me.along[1],-Me.out[1],-Me.out[0],Me.y[0],Me.y[1])}const x=ya.planters.find(Wt=>Wt.id==="elena-south-east-bed-mouth");t.coir.horizontal(x.ring,.108),Pu(t);const{wall:y,pergola:k,steps:z}=Kn,[S,u]=y.points,M=ia(S,u);li(t.painted,y.points,y.thickness,y.height),li(t.painted,y.points,y.thickness+.05,.14),w(M,y.door.along,y.door.width,y.door.height,y.thickness/2);const[P,A]=k.points,E=ia(P,A),j=Tr(P,A),_=_s(E),I=k.depth/2,G=k.width/2;for(const Wt of[0,j])_(t.ironG,Wt-G/2,Wt+G/2,-.05,.05,0,k.height),_(t.ironG,Wt-G,Wt+G,-.08,.08,0,.18),_(t.painted,Wt-G,Wt+G,-I,I,k.height-.1,k.height+.04);const T=new hs;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const L=new Gs(T,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(E.az,E.ax));for(const Wt of[-I,0,I-.094]){const ie=new i0(L,o.painted),[Me,ee]=pt(E,0,Wt);ie.position.set(Me,k.height,ee),ie.castShadow=ie.receiveShadow=!0,e.add(ie)}for(let Wt=0;Wt<=12;Wt++){const ie=Wt/12,Me=k.height+.105+.18*(1-(2*ie-1)**2);_(t.timberDark,ie*j-.022,ie*j+.022,-I-.06,I+.06,Me,Me+.05)}const q=Na.planter,W=Di;li(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=_s(J1);C(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((Wt,ie)=>{const Me=z.risers[ie+1]??z.end,ee=ls*(ie+1)/z.count;C(t.painted,Wt,Me,-.41,.41,0,ee),C(t.terra,Wt+.065,Me,-.39,.39,ee,ee+.004)});const F=_s(wn),V=ss.gatewayAlong,$=ss.opening/2,N=.51+ss.height;for(const Wt of[-1,1]){F(t.painted,V-.15,V+.15,Wt*$,Wt*($+ss.pierWidth),0,N);for(let ie=0;ie<=9;ie++){const Me=V-.95+ie*.09;F(t.ironG,Me-.01,Me+.01,Wt*.816,Wt*.842,.54,N-.08)}for(const ie of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,V-.97,V-.12,Wt*.807,Wt*.85,ie,ie+.03)}F(t.painted,V-.15,V+.15,-$-ss.pierWidth,$+ss.pierWidth,N,N+ss.headHeight),F(t.painted,V-.2,V+.2,-$-.33,$+.33,N+ss.headHeight,N+ss.headHeight+.07);const H=Na.gateway,[Z,ht]=H.points,gt=ia(Z,ht),jt=_s(gt),Gt=ia(Na.lane.from,Na.lane.to),yt=-we(Gt,...Z)[1]/(gt.ax*Gt.cx+gt.az*Gt.cz),[$t,Bt]=H.opening.map(Wt=>yt+Wt),ye=H.pier;jt(t.painted,0,$t,-.125,.125,0,H.height),jt(t.painted,Bt,Tr(Z,ht),-.125,.125,0,H.height);for(const Wt of[$t-ye.width,Bt])jt(t.painted,Wt,Wt+ye.width,-.37/2,ye.depth/2,0,ye.height);jt(t.painted,$t,Bt,-.125,.125,H.height,ye.height),jt(t.painted,$t-.46,Bt+.46,-.23,.23,ye.height,ye.height+.1);for(let Wt=0;Wt<14;Wt++)jt(t.ironB,Bt-.042,Bt,.11+Wt*.106,.126+Wt*.106,.05,1.95);for(const Wt of[.05,.88,1.92])jt(t.ironB,Bt-.046,Bt,.11,1.51,Wt,Wt+.04)}const Di=[...Na.planter.ring,...Kn.cap.ring.slice(1,-1).reverse()];function Iu(t){const o=r0+.3,e=r0+U1+.12,s=ka/2+.04;for(const{side:r,bays:n}of r1){const a=(d,h,p,m,g,l,c)=>{const[f,v]=pt(ze,(h+p)/2,r*(m+g)/2);d.obox(f,v,ze.ax,ze.az,p-h,g-m,l,c),l>0&&d.horizontal(G0(ze,h,p,r*m,r*g),l,!1)};for(const d of n)a(t.stucco,d-s-.005,d+s+.005,o-.005,e+.005,vs-.005,5.8),a(t.stucco,d-s-.005,d+s+.005,e-.06,e+.005,0,vs);a(t.stucco,.003,1.02,o-.005,r0+1.005,vs-.005,5.76),a(t.painted,-.32,.035,r0-.115,o+.018,0,.74),a(t.painted,-.33,.048,r0-.126,o+.028,.74,.776)}}const b2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],di=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],_u=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:b2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:b2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:di}],Eu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Gu(t,o){const e=(s,[r,n])=>{const a=s.to[0]-s.from[0],d=s.to[1]-s.from[1],h=Math.hypot(a,d),p=((r-s.from[0])*a+(n-s.from[1])*d)/h;return p>-.05&&p<h+.05&&Math.abs((r-s.from[0])*d-(n-s.from[1])*a)/h<.12};return _u.find(s=>e(s,t)&&e(s,o))}function Tu(t,o,e,s){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),n=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=n[0]*o.d[0]+n[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],h=i=>d+(a?i:-i),p=(i,w,x)=>[o.p[0]+o.d[0]*i+o.n[0]*w,x,o.p[1]+o.d[1]*i+o.n[1]*w],m=(i,w,x,y,k,z,S)=>{const[u,,M]=p((w+x)/2,(y+k)/2,0);i.obox(u,M,o.d[0],o.d[1],Math.abs(x-w),Math.abs(k-y),z,S)},g=(i,w,x,y=[])=>{const k=i.vertexCount,z=[w,...y].flat(),S=[o.n[0],0,o.n[1]];for(const[M,P]of z)i.vertex(p(M,x,P),S,M,P);const u=M=>M.map(([P,A])=>new W0(P,A));for(const[M,P,A]of Xs.triangulateShape(u(w),y.map(u))){const[E,j,_]=[z[M],z[P],z[A]];(j[0]-E[0])*(_[1]-E[1])-(j[1]-E[1])*(_[0]-E[0])>0?i.tri(k+M,k+A,k+P):i.tri(k+M,k+P,k+A)}},l=i=>Math.min(.24,i*.16),c=(i,w=0)=>{const x=h(i.u),y=i.width/2+w,k=l(i.width),z=[[x-y,i.y],[x+y,i.y]];for(let S=0;S<=14;S++){const u=1-S/7;z.push([x+u*y,i.top+w-k*u*u])}return z},f=i=>h(i)>=0&&h(i)<o.len,v=e.openings.filter(i=>h(i.u)-i.width/2>0&&h(i.u)+i.width/2<o.len);g(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(i=>c(i)));for(const i of v){const w=c(i),x=h(i.u),y=i.width/2,k=l(i.width);w.forEach(([u,M],P)=>{const[A,E]=w[(P+1)%w.length],j=[p(u,0,M),p(A,0,E),p(A,-.17,E),p(u,-.17,M)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),g(i.kind==="window"?t.glass:t.timberDark,w,-.17+.01);const z=u=>i.top-k*((u-x)/y)**2,S=-.17+.02;if(i.kind==="window"){m(t.timberDark,x-.03,x+.03,S,S+.03,i.y,i.top-.01);for(const u of[.28,.54,.8])m(t.timberDark,x-y,x+y,S,S+.025,i.y+(i.top-i.y)*u,i.y+(i.top-i.y)*u+.03);for(const u of[-1,1])m(t.timberDark,x+u*(y+.02)-.02,x+u*(y+.02)+.02,0,.42,i.y+.02,i.top-k),m(t.timberDark,x+u*(y-.03)-.03,x+u*(y-.03)+.03,S,S+.04,i.y,i.top-k);m(t.timberDark,x-y-.05,x+y+.05,0,.09,i.y-.06,i.y)}else{const u=i.width>1.4?4:2,M=i.width/u;for(let P=0;P<u;P++){const A=x-y+P*M+.012,E=A+M-.024,j=Math.min(z(A),z(E))-.03;for(const[_,I]of[[A,A+.055],[E-.055,E]])m(t.timber,_,I,S,S+.04,i.y+.02,j);for(const _ of[i.y+.02,i.y+(j-i.y)*.46,j-.08])m(t.timber,A,E,S,S+.038,_,_+.08);if(i.kind==="door")for(const[_,I]of[[.12,.44],[.55,.94]])m(t.timber,A+.1,E-.1,S,S+.03,i.y+(j-i.y)*_,i.y+(j-i.y)*I);else for(let _=i.y+.13;_<j-.09;_+=.058)m(t.timber,A+.05,E-.05,S+.004,S+.03,_,_+.036)}i.y<.3&&m(t.timberDark,x+.03,x+.06,S+.04,S+.08,1.02,1.12),i.y<.3?m(t.terra,x-y,x+y,-.17,.02,0,i.y+.005):m(t.painted,x-y-.08,x+y+.08,0,.09,i.y-.07,i.y)}if(i.hood){const M=y+.3,P=Array.from({length:17},(A,E)=>{const j=2*E/16-1;return[x+j*M,i.top+.36-k*1.1*j*j]});for(let A=0;A<16;A++)for(const[E,j,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[I,G]=P[A],[T,L]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([p(I,E,G+j),p(T,E,L+j),p(T,E,L+_),p(I,E,G+_)]),q([p(I,0,G+_),p(T,0,L+_),p(T,E,L+_),p(I,E,G+_)]),q([p(I,0,G+j),p(T,0,L+j),p(T,E,L+j),p(I,E,G+j)])}}if(i.rail){const u=i.y,M=y+.12;m(t.painted,x-M,x+M,0,.24,u-.09,u),m(t.ironB,x-M,x+M,.2,.23,u+.93,u+.96);for(let P=x-M;P<=x+M+.01;P+=.115)m(t.ironB,P-.007,P+.007,.208,.222,u,u+.93);for(const P of[-1,1])m(t.ironB,x+P*M-.01,x+P*M+.01,0,.23,u+.93,u+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:i,to:w,top:x}=e.bay,[y,k]=[h(i),h(w)].sort((M,P)=>M-P),z=e.openings.find(M=>M.y<.3&&M.u>i&&M.u<w),S=[[y,0],[y,x],[k,x],[k,0]],u=c(z,.02).slice(2);g(t.stucco,[...S,[h(z.u)+z.width/2+.02,0],...u,[h(z.u)-z.width/2-.02,0]],.09);for(const M of[y,k])for(const P of[!1,!0]){const A=[p(M,0,0),p(M,.09,0),p(M,.09,x),p(M,0,x)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[M,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])m(t.painted,y-M+.09,k+M-.09,0,M,x+P,x+A)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:i,to:w,floor:x,depth:y}=e.balcony,[k,z]=[h(i),h(w)].sort((G,T)=>G-T);m(t.timberDark,k,z,0,y,x-.1,x),m(t.painted,k-.04,z+.04,0,y+.05,x-.2,x-.1);const S=o.H-.42;for(const G of[k+.07,z-.07]){m(t.timberDark,G-.055,G+.055,y-.13,y-.02,x,S),Zt(t.timberDark,new rt(...p(G,.01,x-.95)),new rt(...p(G,y*.62,x-.2)),.05),m(t.timberDark,G-.03,G+.03,0,y-.1,x+.88,x+.94);for(let T=.1;T<y-.15;T+=.125)m(t.timberDark,G-.016,G+.016,T,T+.032,x,x+.88)}m(t.timberDark,k,z,y-.11,y-.04,x+.88,x+.94);for(let G=k+.17;G<z-.12;G+=.125)m(t.timberDark,G-.016,G+.016,y-.09,y-.058,x,x+.88);m(t.timberDark,k,z,y-.14,y,S,S+.14);const u=y+.3,M=S+.16,P=o.H+.02,A=Math.hypot(u,P-M),E=z-k+.3,j=[p(k-.15,u,M),p(z+.15,u,M)],_=[p(z+.15,0,P),p(k-.15,0,P)];t.roof.quadUV(j[1],j[0],_[1],_[0],[E,0],[0,0],[0,A],[E,A]),t.roof.quadUV(j[0],j[1],_[0],_[1],[0,0],[E,0],[E,A],[0,A]);const I=G=>[G[0],G[1]-.05,G[2]];t.soffit.quad(I(j[0]),I(j[1]),I(_[0]),I(_[1])),t.soffit.quad(I(_[1]),I(_[0]),I(j[1]),I(j[0])),m(t.eaveClay,k-.15,z+.15,u-.05,u+.03,M-.07,M+.05)}for(const[i,w]of e.lamps){if(!f(i))continue;const x=h(i);m(t.painted,x-.07,x+.07,0,.03,w-.02,w+.34),m(t.lantern,x-.055,x+.055,.04,.15,w+.03,w+.27);for(const z of[-1,1])for(const S of[.035,.145])m(t.painted,x+z*.06-.01,x+z*.06+.01,S,S+.018,w,w+.3);m(t.painted,x-.085,x+.085,.02,.18,w+.29,w+.33),m(t.painted,x-.075,x+.075,.025,.17,w-.02,w+.02);const[y,,k]=p(x,.1,0);s.push({x:y,y:w+.15,z:k,hanging:!1})}}function ju(t,o,e,s){const r=Math.min(1,o),n=new Y0,a=new rt,d=new Cr,h=new En,p=new rt,m=new me;function g(q,W,C,F,V,$){const N=$();for(let H=0;H<5;H++){const Z=H%2?-1:1,ht=C+(H<2?.38:H<4?.02:-.46),gt=W+Z*(H<2?1.25:H<4?.59:.13);d.set(ht,gt,Z*b($,.12,.56),"YXZ");const jt=F*b($,.82,1.12)*(H===4?.78:1);n.compose(q,h.setFromEuler(d),a.set(1.16*jt,jt,jt)),m.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(n,m.multiplyScalar(V*(.74+.13*H)*b($,.84,1.14)))}}const l=Ot(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){p.fromBufferAttribute(W,Math.floor(l()*W.count));const[F,V]=we(ze,p.x,p.z),$=p.y-He;if(F>8.43||$<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const N=Be.smoothstep($,.73,1.26),H=Math.atan2(p.x-ze.ox-ze.ax*8.25-ze.cx*Math.sign(V),p.z-ze.oz-ze.az*8.25-ze.cz*Math.sign(V));g(p,H,1.45-.77*N,b(l,.058,.093),.46+.84*N,l)}}const{from:c,to:f}=io.lane,v=a0(c,[f[0]-c[0],f[1]-c[1]]),i=Ot(2974),w=Math.atan2(-v.cx,-v.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,V]=pt(v,W,C);for(let $=0;$<9*r;$++){const N=.29+.345*(($*.618+i()*.23)%1),H=b(i,.105,.177)*(N>.56?.67:1),[Z,ht]=pt(v,W+b(i,-.065,.065),C-H);s(F,Math.min(.32,N-.024),V,Z,N,ht,.004,.0015);const gt=w+b(i,-.54,.54);g(p.set(Z,N,ht),gt,1.88-1.78*N,b(i,.061,.087),.22+1.52*N,i),g(p.lerp(new rt(F,Math.min(.32,N-.024),V),.25),gt+.68,1.34,.074,.23+.88*N,i)}}const x=Ot(297419),[y,k]=pt(v,19.85,1.04),z=Math.atan2(v.ax,v.az),S=new rt(y,.265,k);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+x()*.14)%1,C=.255+.338*W,F=b(x,.89,1.005),V=b(x,19.936,19.98)-.045*W*W,[$,N]=pt(v,V,F);s(y,S.y,k,$,C,N,.005,.0017),g(p.set($,C,N),z,1.46-.81*W,b(x,.071,.087),.67+.67*W,x),g(p.lerp(S,.32),w,1.26,.079,.53+.41*W,x)}const u=io.walls.find(q=>q.id==="elena-north-patio-east"),M=u.doors[0],P=a0([Le.ox,Le.oz],[v.ax,v.az]),A=we(P,M.at[0],M.at[1])[0],E=(q,W,C)=>{const[F,V]=pt(P,A+q,-W);return new rt(F,u.height+C,V)},j=(q,W,C)=>s(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),_=Ot(297418),I=Ot(297436),G=[E(-.68,1.18,.43),E(-.21,1.13,.5),E(.27,1.17,.433),E(.65,1.15,.435),E(1.14,1.13,.245),E(1.58,1.14,.35),E(1.97,1.15,.23),E(2.41,1.13,.37)];j(E(1.27,1.17,-.19),G[4],.034);for(let q=1;q<G.length;q++){j(G[q-1],G[q],.022);for(let W=0;W<7;W++){const C=G[q-1].clone().lerp(G[q],(W+_())/7),F=q<=4,V=C.clone().addScaledVector(new rt(v.ax,0,v.az),b(_,-.12,.12));V.y+=b(_,.035,.18);const $=V.clone().addScaledVector(new rt(v.cx,0,v.cz),b(_,.08,.245));$.y=Math.max(u.height+(F?.435:.19),V.y+b(_,-.27,.18)),j(C,V,.009),j(V,$,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){p.copy(V).lerp($,I());const H=Be.smoothstep(p.y-u.height,.24,.69);g(p,w+Math.PI+b(I,-1.54,1.54),b(I,.78,1.99),b(I,.085,.118),.72+.9*H,I)}}}const T=Ot(297419),L=[E(-1.7,1.04,.391),E(-1.13,1.01,.46),E(-.73,1.04,.405),E(-.22,1.06,.42),E(.29,1.015,.401),E(.796,1.02,.39),E(.87,.98,.16),E(1.18,.96,.111),E(1.51,1.035,.189),E(1.94,.955,.12),E(2.22,.96,.192),E(2.53,1.028,.117)];j(G[4],L[7],.029);for(let q=1;q<L.length;q++){const W=L[q-1],C=L[q];j(W,C,.015);for(let F=0;F<7;F++){const V=W.clone().lerp(C,(F+.5)/7),[$]=we(P,V.x,V.z),N=$<A+.795,H=N?.38:.123,Z=E($-A+b(T,-.039,.039),b(T,.912,1.22),H+b(T,0,N?.125:.207));j(V,Z,.007);for(let ht=0;ht<Math.ceil(5*Math.sqrt(r));ht++){p.copy(V).lerp(Z,(ht+1)/5);const gt=Math.min(.093,(p.y-u.height-(N?.3:.055))*.8);g(p,w+Math.PI+b(T,-1.25,1.25),b(T,.61,2.21),gt,b(T,.75,1.4),T)}}}}function qu(t){const o=t.place,{trunk:e}=t,s=Math.sqrt(t.density),[r,n,a]=t.deckRow,d=[[r,a-.29],[r,a+.29],[n,a+.29],[n,a-.29]];h(Lu(d,2),.09,.82,Ot(31671),0,!0);function h(p,m,g,l,c,f=!1){const v=Ru(p,.17),i=v.length,w=9,x=.13,y=N=>{if(N>w-4){const Z=(N-w+4)*Math.PI/6;return[g-x+Math.sin(Z)*x,(1-Math.cos(Z))*x]}const H=N/(w-3);return[m+(g-x-m)*H,.13*(1-Be.smoothstep(H,0,.45))]},k=(N,H)=>{const[Z,ht]=y(N),[gt,jt]=v[H%i],[Gt,yt]=qr(v,H%i),$t=.024*Math.sin(gt*4.1+Z*3.4)+.02*Math.sin(jt*6.3-Z*5)+.012*Math.sin((gt+jt)*13+Z*9);return new rt(gt-Gt*(ht+$t),Z+(N?$t*.8:0),jt-yt*(ht+$t))},z=[],S=(N,H,Z)=>z.push(...N.toArray(),...H.toArray(),...Z.toArray()),u=jr(v)>0;for(let N=0;N<w-1;N++)for(let H=0;H<i;H++){const[Z,ht,gt,jt]=[k(N,H),k(N,H+1),k(N+1,H+1),k(N+1,H)];u?(S(Z,gt,ht),S(Z,jt,gt)):(S(Z,ht,gt),S(Z,gt,jt))}const M=v.map((N,H)=>k(w-1,H));for(const[N,H,Z]of Xs.triangulateShape(M.map(ht=>new W0(ht.x,ht.z)),[]))(M[H].z-M[N].z)*(M[Z].x-M[N].x)-(M[H].x-M[N].x)*(M[Z].z-M[N].z)>0?S(M[N],M[H],M[Z]):S(M[N],M[Z],M[H]);const P=new uo;P.setAttribute("position",new E0(z,3)),P.computeVertexNormals();const A=P.clone(),E=A.getAttribute("position"),j=A.getAttribute("normal");for(let N=0;N<E.count;N++)E.setXYZ(N,E.getX(N)-j.getX(N)*.03,E.getY(N)-j.getY(N)*.03,E.getZ(N)-j.getZ(N)*.03);t.cores.push(A);const _=new kn,I=new rt,G=new rt,T=new rt,L=new rt,q=new rt,W=new rt,C=new Y0,F=new me;for(let N=0;N<z.length;N+=9){_.a.fromArray(z,N),_.b.fromArray(z,N+3),_.c.fromArray(z,N+6),_.getNormal(I);const H=Math.floor(_.getArea()*(f?180:720)*s+l());for(let Z=0;Z<H;Z++){G.lerpVectors(_.a,_.b,l()).lerp(_.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(I.y)>.9&&T.set(1,0,0),T.cross(I).normalize().applyAxisAngle(I,l()*Math.PI);const ht=Be.smoothstep(G.y,m+.15,g),gt=l()<.1+.3*ht*(.4+I.y);F.setRGB(b(l,.045,.085),b(l,.13,.215),b(l,.03,.055)).multiplyScalar((.42+.42*ht+.12*c)*(.75+.5*Du(G))),gt&&F.multiply(new me(1.75,1.4,.95));for(const jt of[-1,1]){L.copy(T).multiplyScalar(jt).addScaledVector(I,b(l,.18,.75)),L.y+=b(l,-.45,.2)*(1-Math.abs(I.y)),L.normalize(),q.crossVectors(L,I).normalize().applyAxisAngle(L,b(l,-.6,.6)),C.makeBasis(q,L,W.crossVectors(q,L));const Gt=b(l,.045,.074)+b(l,.008,.032)*c;C.scale(W.set(Gt*1.15,Gt,Gt)).setPosition(G),t.hedge.add(C,F.clone().multiplyScalar(b(l,.8,1.2)))}}}for(let N=0;N<Math.abs(jr(v))*26*s;N++){const H=Math.floor(l()*i),Z=k(w-1,H),[ht,gt]=qr(v,H),jt=b(l,-.05,.5),Gt=b(l,.03,.11);for(let yt=0;yt<5;yt++)o(t.hedge,Z.x-ht*jt,Z.y+Gt*yt/5,Z.z-gt*jt,b(l,-.9,.9),yt*2.4+N,b(l,-.7,.7),b(l,.035,.06),new me(.1,.2,.05).multiplyScalar(b(l,.6,1.1)))}const V=Wu(v,-.22);for(let N=0;N<i;N+=2){const[H,Z]=V[N],[ht,gt]=v[(N+1)%i];e(H+b(l,-.04,.04),m-.12,Z+b(l,-.04,.04),(H+ht)/2,m+b(l,.1,.24),(Z+gt)/2,b(l,.008,.017),.005)}if(f)return;const $=Math.round(jr(v)*(u?1:-1)*1.6);for(let N=0;N<$;N++){const H=Math.floor(l()*i),Z=l()<.6,ht=k(Z?w-1:w-4,H),[gt,jt]=qr(v,H),Gt=Z?b(l,0,.35):-.03;for(let yt=0;yt<2;yt++)o(t.flower,ht.x-gt*Gt,ht.y+(Z?.035:0),ht.z-jt*Gt,b(l,-.5,.5)+(Z?-1.2:0),Math.atan2(gt,jt),l()*6,b(l,.045,.062),new me(.68,.018,.022))}}}const Du=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),jr=t=>t.reduce((o,[e,s],r)=>{const[n,a]=t[(r+1)%t.length];return o+e*a-n*s},0)/2;function qr(t,o){const[e,s]=t[(o+t.length-1)%t.length],[r,n]=t[(o+1)%t.length],a=Math.hypot(r-e,n-s)||1,d=jr(t)>0?1:-1;return[(n-s)/a*d,-(r-e)/a*d]}const Wu=(t,o)=>t.map(([e,s],r)=>{const[n,a]=qr(t,r);return[e+n*o,s+a*o]});function Lu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([s,r],n)=>{const[a,d]=t[(n+1)%t.length],h=Math.min(.25,.14/Math.hypot(a-s,d-r));return[[s+(a-s)*h,r+(d-r)*h],[a+(s-a)*h,d+(r-d)*h]]});return t}function Ru(t,o){const e=t.map(([h,p],m)=>{const[g,l]=t[(m+1)%t.length];return Math.hypot(g-h,l-p)}),s=e.reduce((h,p)=>h+p,0),r=Math.round(s/o),n=[];let a=0,d=0;for(let h=0;h<r;h++){const p=h*s/r;for(;d+e[a]<p;)d+=e[a++];const m=(p-d)/e[a],[g,l]=t[a],[c,f]=t[(a+1)%t.length];n.push([g+(c-g)*m,l+(f-l)*m])}return n}const Cu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(Le,o,e))),Rh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Fu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=r;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const d=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<d;p++)a.beginPath(),a.moveTo(p/d*512,0),a.lineTo(p/d*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const m of t.split(" ")){const g=m.length*34;a.fillStyle="#14181e",a.fillRect(p,15,g,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,p+g/2,50,g-6),p+=g+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((m,g)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(g*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(m,(g+.5)*p,r*.54,p-5))})}const h=new Y1(n);return h.colorSpace=Ji,h.anisotropy=4,h}function ps(t,o=18){return new fc(t.map(([e,s])=>new W0(e,s)),o)}const cc=[-.57,-.834];function Nu(t,o,e){const s=(l,c,f,v,...i)=>{const w=new Io;w.name=l,w.position.set(c,il(c,f),f);for(const x of i)x.castShadow=x.receiveShadow=!0,w.add(x);o.add(w),e.push({x:c,z:f,r:v})},r=mo.bollards.find(l=>l.id==="np-bollard-east"),n=ps([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=ps([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);s(r.id,r.at[0]+.191,r.at[1],.12,new i0(n,t.ironGreen),new i0(a,t.ceramicWhite));const h=Rh.find(l=>l.id==="o13"),p=new Ze;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,f=Math.sin(c),v=-Math.cos(c);p.seed=l/27,p.obox(.22*f,.22*v,-v,f,.039,.028,l%9===0?-.015:.16,.747)}const m=ps([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),g=ps([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);s("o13-bin",h.x+cc[0],h.z+cc[1],.24,new i0(p.build(),t.timberBench),new i0(m,t.ironBlack),new i0(g,t.steel))}function Vu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ze,e=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let n=[];for(const[h,p,m]of t){const g=m*Math.PI/180,l=Array.from({length:e},(c,f)=>{const v=2*Math.PI*f/e,i=Math.cos(v),w=Math.sin(v),x=i*h/1e3,y=w*h/1e3;return o.vertex([x,p/1e3,y],[i*Math.sin(g),Math.cos(g),w*Math.sin(g)],x,y)});for(let c=0;c<e;c++){const f=(c+1)%e;n.length?(o.tri(n[c],l[c],l[f]),o.tri(n[c],l[f],n[f])):o.tri(s,l[c],l[f])}n=l}for(let h=0;h<e;h++)o.tri(r,n[(h+1)%e],n[h]);const a=$e({key:"elena-lawn-cover",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float r = length(uv);
  float aa = clamp(.55*fwidth(r),.001,.012);
  float collar = smoothstep(.320-aa,.320+aa,r);
  float joint = 1.-smoothstep(.003,.006+aa,abs(r-.320));
  float ribs = min(abs(r-.0625),abs(r-.099));
  float worn = 1.-smoothstep(.003,.005+aa,ribs);
  float grain = (vnoise2(uv*255.)-.5)*(1.-smoothstep(.002,.008,pfwidth(uv)));
  float oxide = vnoise2(uv*19.)*.65+vnoise2(uv*72.)*.35;
  vec3 casting = mix(vec3(.15,.146,.13),vec3(.35,.342,.30),oxide);
  s.albedo = (casting+.115*collar+.09*worn)*(1.+.55*grain)*(1.-.81*joint);
  s.albedo *= 1.-.34*smoothstep(.41,.43,r);
  s.height = .00047*grain+.00035*oxide;
  s.metal = .42-.31*collar;
  s.rough = .74+.12*collar-.16*worn;
  return s;
}`}),d=new i0(o.build(),a);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Bu(t,o){const e=(m,g,l=t.painted)=>{const c=mo.furniture.find(v=>v.id===m),f=new i0(g.build(),l);f.name=m+(l===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],Ys,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function s(m,g,l,c,f=!1){const v=l+c*.21;for(const i of[g-.21,g+.21]){for(const w of[v,l-c*.21])m.box(i-.015,0,w-.015,i+.015,w===v?.85:f?.62:.42,w+.015);f&&m.box(i-.02,.62,l-.23,i+.02,.66,l+.23)}m.box(g-.23,.42,l-.23,g+.23,.46,l+.23);for(let i=0;i<4;i++){const w=.515+.097*i;m.box(g-.225,w,v-.016,g+.225,w+.072,v+.016)}}const r=new Ze,n=new Ze;r.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const g of[-.84,.84])r.box(g-.02,0,m*.39-.02,g+.02,.725,m*.39+.02);for(const g of[-.55,0,.55])s(r,g,m*.75,m)}s(n,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",n);const a=new Ze,d=new Ze;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const h=.79;for(let m=0;m<4;m++){const g=m*Math.PI/2,l=Math.cos(g),c=Math.sin(g),f=(v,i,w)=>[v*l-w*c,i,v*c+w*l];d.quad(f(-h,2.33,h),f(h,2.33,h),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-h,2.24,h),f(h,2.24,h),f(h,2.33,h),f(-h,2.33,h))}e("np-patio-parasol",a);const p=$e({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,p)}function $u(t,o){const e=new Io;e.name="props";const s=[],r=[];for(const y of o.signs){const k=y.h??(y.text.length<=3?.18:.22),z=new Fr(y.w,k),S=tc(Fu(y.text,y.w,y.darkTiles),new me(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),u=new i0(z,S);u.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),u.lookAt(y.x+y.nx,y.y,y.z+y.nz),e.add(u)}const n=ps([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ps([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=ps([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),h=ps([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=ps(p,32),g=m.getIndex().array,l=(p.length-1)*6,c=[],f=[];for(let y=0;y<g.length;y+=l){const k=y+l;c.push(...g.subarray(y,k-6)),f.push(...g.subarray(k-6,k))}m.setIndex(c.concat(f)),m.clearGroups(),m.addGroup(0,c.length,0),m.addGroup(c.length,f.length,1);const v=$e({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ze.ox},${ze.oz}), vec2(${ze.cx},${ze.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.57,.68,patchiness + .102*south - .25*height);
      vec3 clay = vec3(.25,.067,.032) * (.65 + .49*patchiness + .19*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.11,.94,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),i=(y,k,z,S,u="none",M=!1,P=0)=>{const A=P?new i0(m,[v,t.soil]):new i0(M?d:S?n:a,M?t.ceramicBlue:t.pot);P&&!S&&A.scale.set(.66,.64,.66),A.position.set(y,k+(P?.012*(S?1:.7):.03),z);const E=new i0(h,P?v:t.pot);E.position.set(y,k,z),E.scale.setScalar(S?1:.7),E.receiveShadow=!0,e.add(E),A.rotation.y=y*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=S?.5:M?.55:.31;s.push({x:y,y:k+j+(P&&S?.47-P*.055:S?.45:.26),z,r:P&&S?.46:S?.48:.28,n:S?520:180,flower:u,hall:!!P}),r.push({x:y,z,r:S?.38:.25})};for(const y of[-1,1]){const[k,z]=pt(ze,8.25,y);i(k,He,z,!0,"none",!1,y)}const w=new Ze,x=new Ze;for(const[y,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,S]=pt(ze,y,k),u=(M,P,A,E,j,_,I)=>{const[G,T]=pt(ze,y+P,k+A);M.obox(G,T,ze.ax,ze.az,E,j,He+_,He+I)};u(w,0,0,.677,.395,0,.255),u(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])u(w,M*.33,0,.04,.42,.255,.314),u(w,0,M*.19,.62,.04,.255,.314);r.push({x:z,z:S,r:.25}),s.push({x:z,y:He+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,A]=pt(ze,y+.24*M,k);s.push({x:P,y:He+.81+M*.23+(k>0?.12:0),z:A,r:.34+.03*M,n:235,hall:!0})}}for(const y of[new i0(w.build(),t.painted),new i0(x.build(),t.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",e.add(y);for(const[y,k,z]of[[1.78,-L0+.35,!0],[1.68,L0-.35,!0],[5.6,-L0+.3,!1]]){const[S,u]=pt(po,y,k);i(S,y0,u,z,"none",!z)}for(const y of[-1,1]){const[k,z]=pt(J0,rn-1.72,y*.86);i(k,y0,z,!1,"red")}i(-150.6,0,46.7,!1,"red"),s.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),i(-146,0,47.6,!1,"red");{const y=new Ze,[k,z]=pt(po,5.75,L0-.28),S=po.ax,u=po.az;for(let P=-2;P<=2;P++)y.obox(k+po.cx*P*.082,z+po.cz*P*.082,S,u,1.5,.074,.42,.46);for(const P of[.55,.67,.79])y.obox(k+po.cx*.17,z+po.cz*.17,S,u,1.5,.045,P,P+.105);for(const P of[-.65,.65])y.obox(k+S*P,z+u*P,S,u,.06,.4,0,.42),y.obox(k+S*P+po.cx*.17,z+u*P+po.cz*.17,S,u,.05,.05,.42,.9);const M=new i0(y.build().translate(0,y0,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),r.push({x:k+S*.5,z:z+u*.5,r:.35},{x:k-S*.5,z:z-u*.5,r:.35})}return Bu(t,e),e.add(Vu()),Nu(t,e,r),{group:e,balls:s,obstacles:r}}const Wi=.45;function Uu(t){if(t.width>=2*Wi)return;const o=new Y0().makeBasis(new rt(t.nz,0,-t.nx),new rt(0,1,0),new rt(t.nx,0,t.nz)).setPosition(t.x,0,t.z),e=o.clone().invert(),s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,n=r?.14:0;o.setPosition(t.x-t.nx*s/2-t.nz*n,0,t.z-t.nz*s/2+t.nx*n);const a=d=>o.clone().scale(new rt(r?.62:1,1,(t.width-s)/(2*d))).multiply(e);return{cover:a(Wi),fan:a(1.02)}}function Ou(t,o,e,s){const r=s?-.005:.08,n=new da(1,12,6,0,Math.PI*2,0,Math.PI/2);return n.scale(Math.min(.6,t.width*.6),e,Wi),n.rotateY(Math.atan2(t.nx,t.nz)),n.translate(t.x,o+r,t.z),s?n.applyMatrix4(s.cover):n}class to{constructor(o,e,s=!0){Ie(this,"mats",[]);Ie(this,"cols",[]);this.geo=o,this.mat=e,this.cast=s}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Ki(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)e.setMatrixAt(s,this.mats[s]),e.setColorAt(s,this.cols[s]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,s){const r=[];if(e){const n=new Map;for(let a=0;a<this.mats.length;a++){const d=this.mats[a].elements,h=Math.floor(d[12]/e)+","+Math.floor(d[14]/e);let p=n.get(h);p||n.set(h,p=[]),p.push(a)}for(const a of n.values()){const d=this.geo.clone();d.setAttribute("aSeed",new R2(Float32Array.from(a,m=>m+1),1));const h=new to(d,this.mat,this.cast);for(const m of a)h.mats.push(this.mats[m]),h.cols.push(this.cols[m]);d.computeBoundingSphere(),d.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const p=h.build(o);s&&Hu(p,s),r.push(p)}}else{const n=this.build(o);n&&r.push(n)}return r}}const i1=new Y0,Us=new Vd;function Hu(t,o){const e=t.geometry,s=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,s);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const n=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const d=new rt;t.onBeforeRender=(h,p,m)=>{if(i1.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),Us.setFromProjectionMatrix(i1),!Us.intersectsBox(n)){t.count=0;return}const g=t.boundingSphere;d.setFromMatrixPosition(m.matrixWorld),d.distanceToSquared(g.center)>(g.radius+4.5)**2?e.setDrawRange(s,o.length):r()}}function Yu(t){const o=new Map,e=new Al,s=new rt;for(const n of t){e.setFromBufferAttribute(n.getAttribute("position")),e.getCenter(s);const a=Math.floor(s.x/4),d=Math.floor(s.z/4),p=4*(Math.floor(a/2)*1024+Math.floor(d/2))+2*(a&1)+(d&1);let m=o.get(p);m||(m={box:new Al,pieces:[]},o.set(p,m)),m.box.union(e),m.pieces.push(n)}t.length=0;let r=0;return[...o.keys()].sort((n,a)=>n-a).map(n=>{const{box:a,pieces:d}=o.get(n),h=r;for(const p of d)t.push(p),r+=(p.index??p.getAttribute("position")).count;return{start:h,end:r,box:a.expandByScalar(.001)}})}function Xu(t,o){const e=t.geometry,s=()=>e.setDrawRange(0,e.index.count);s(),t.onBeforeShadow=s,t.onAfterRender=s,t.onBeforeRender=(r,n,a)=>{i1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Us.setFromProjectionMatrix(i1);let d=0,h=o.length-1;for(;d<=h&&!Us.intersectsBox(o[d].box);)d++;if(d>h){e.setDrawRange(0,0);return}for(;h>d&&!Us.intersectsBox(o[h].box);)h--;const p=o[d].start;e.setDrawRange(p,o[h].end-p)}}function Zu(t,o,e){const s=t.geometry,r=s.index.count,n=s.getAttribute("position").array,a=(m,g)=>{const l=new uo;return l.setAttribute("position",new Nr(n.subarray(m,g),3)),l.computeBoundingSphere(),l.boundingSphere},d=a(0,o*3),h=a(o*3,n.length),p=()=>s.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(m,g,l)=>{i1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),Us.setFromProjectionMatrix(i1);const c=Us.intersectsSphere(d)?0:e,f=Us.intersectsSphere(h)?r:e;s.setDrawRange(c,f-c)}}function kr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],s=[],r=[];for(const[d,h]of o)e.push(d,h,-Math.abs(d)*.35),s.push(d/t+.5,h),r.push(0,0,1);const n=[];for(let d=1;d<o.length-1;d++)n.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new E0(e,3)),a.setAttribute("normal",new E0(r,3)),a.setAttribute("uv",new E0(s,2)),a.setIndex(n),a.computeVertexNormals(),a}function fi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],s=[],r=[];for(const[d,h]of e)s.push(d,h,-Math.abs(d)*o-h*h*.12),r.push(d/t+.5,h);const n=[];for(let d=1;d<e.length-1;d++)n.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new E0(s,3)),a.setAttribute("uv",new E0(r,2)),a.setIndex(n),a.computeVertexNormals(),a}function Ku(){const t=[],o=[],e=[],s=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[n,[a,d,h]]of s.entries())for(let p=0;p<=6;p++){const m=p/3-1,g=d*m+a*.19,l=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),c=h+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(g)*l,c,Math.sin(g)*l),o.push(p/6,a),n&&p){const f=n*7+p;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new uo;return r.setAttribute("position",new E0(t,3)),r.setAttribute("uv",new E0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function pi(t=3){const o=[],e=[],s=[];for(let n=0;n<t;n++){const a=n/t*Math.PI*2,d=o.length/3,h=[[0,0,0]];for(let p=0;p<=6;p++){const m=(p/6-.5)*1.6,g=1-Math.abs(m)*.3,l=a+m*.55;h.push([Math.cos(l)*g,Math.sin(l)*g,.25+Math.abs(m)*.1])}for(const p of h)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<h.length-1;p++)s.push(d,d+p,d+p+1)}const r=new uo;return r.setAttribute("position",new E0(o,3)),r.setAttribute("uv",new E0(e,2)),r.setIndex(s),r.computeVertexNormals(),r}function Ju(t=22,o=.75){const e=[],s=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let h=0;h<t;h++){const p=(h/(t-1)-.5)*Math.PI*1.25,m=Math.sin(p),g=Math.cos(p),l=o*(.94+.06*Math.cos(8.4*h)),c=e.length/3,f=i=>-i*i*(.14+.04*Math.sin(4*h))*(.6+Math.abs(p)),v=4;for(let i=0;i<=v;i++){const w=i/v,x=w*l,y=[.003,.021,.018,.014,.004][i],k=m*x,z=.55+g*x,S=f(w)+Math.abs(m)*.05*w;e.push(k-g*y,z+m*y,S,k,z,S+y*.52,k+g*y,z-m*y,S-y*.15),s.push(0,w,.5,w,1,w)}for(let i=0;i<v;i++)for(let w=0;w<2;w++){const x=c+i*3+w;r.push(x,x+1,x+4,x,x+4,x+3)}}const d=new uo;return d.setAttribute("position",new E0(e,3)),d.setAttribute("uv",new E0(s,2)),d.setIndex(r),d.computeVertexNormals(),d}function Qu(t=2.6,o=34){const e=[],s=[],r=[],n=p=>new rt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>n(Math.min(1,p+.01)).sub(n(Math.max(0,p-.01))).normalize();{const m=e.length/3;for(let g=0;g<=14;g++){const l=g/14,c=n(l),f=.035*(1-l*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),s.push(.45,l,.55,l)}for(let g=0;g<14;g++){const l=m+g*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const d=new rt(0,1,0);for(let p=0;p<o;p++){const m=.1+p/o*.88,g=n(m),l=a(m);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),v=new rt(c*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),i=e.length/3,w=3;for(let x=0;x<=w;x++){const y=x/w,k=g.clone().addScaledVector(v,f*y).addScaledVector(d,-.22*f*y*y),z=.042*(1-y*.75);e.push(k.x-l.x*z,k.y-l.y*z,k.z-l.z*z,k.x+l.x*z,k.y+l.y*z+.004,k.z+l.z*z),s.push(0,y,1,y)}for(let x=0;x<w;x++){const y=i+x*2;r.push(y,y+1,y+3,y,y+3,y+2)}}}const h=new uo;return h.setAttribute("position",new E0(e,3)),h.setAttribute("uv",new E0(s,2)),h.setIndex(r),h.computeVertexNormals(),h}function t4(){const t=[],o=[],e=[],s=a=>new rt(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new rt(0,1,0);for(let a=0;a<6;a++){const d=a===5?.12:a%2?1:-1,h=s(.12+a*.176),p=new rt(d*.85,.12,a===5?-1:-.55).normalize(),m=.3-.012*a,g=new rt().crossVectors(p,r).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,f=h.clone().addScaledVector(p,m*c).addScaledVector(r,-.17*c*c),v=.098*(1-.45*Math.abs(c-.45));for(const i of[-1,1]){const w=g.clone().multiplyScalar(i).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),x=p.clone().multiplyScalar(v*.24),y=t.length/3,k=f.clone().addScaledVector(w,v*.5),z=f.clone().addScaledVector(w,v);for(const S of[f,k.clone().add(x),z,k.clone().sub(x)])t.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(y,y+1,y+2,y,y+2,y+3)}}}const n=new uo;return n.setAttribute("position",new E0(t,3)),n.setAttribute("uv",new E0(o,2)),n.setIndex(e),n.computeVertexNormals(),n}const ao=new Y0,Jo=new En,Bo=new Cr,Go=new rt,ro=new rt;function ke(t,o,e,s,r,n,a,d,h){Bo.set(r,n,a,"YXZ"),Jo.setFromEuler(Bo),Go.set(o,e,s),ro.set(d,d,d),ao.compose(Go,Jo,ro),t.add(ao,h)}function t0(t,o=0){return o===1?new me(b(t,.04,.075),b(t,.12,.2),b(t,.03,.055)):o===2?new me(b(t,.09,.15),b(t,.18,.27),b(t,.045,.08)):new me(b(t,.05,.11),b(t,.15,.27),b(t,.03,.065))}function Wo(t){return new me(b(t,.55,.78),b(t,.015,.05),b(t,.2,.36))}function e4(t,o,e,s,r=[]){var Ml;const n=new Io;n.name="foliage";const a=Ot(20261212),d=new to(kr(),t.leaves),h=new to(kr(.55),t.leaves),p=new to(kr(.7),t.leaves),m=new to(pi(3),t.bracts),g=new to(pi(5),t.bracts,!1),l=new to(Ju(),t.fronds),c=new to(Qu(),t.fronds),f=new to(fi(.16),t.fronds),v=new to(t4(),t.leaves),i=new to(fi(.05,.2),t.leaves,!1),w=[],x=[],y=new to(pi(3),t.bracts,!1),k=new to(kr(.5),t.bark,!1),z=new to(fi(.035,.15),t.leaves,!0),S=Ot(4242),u=new Ze,M=[],P=[],A=[],E=[],j=[],_=[],I=Math.max(.3,e),G=I===.5;if(G)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,R,X,J,K,ot,B,U,Q=M)=>{const Y=Math.hypot(J-D,K-R,ot-X),lt=new Lo(U,B,Y,7,1,!0);lt.translate(0,Y/2,0);const dt=new rt(J-D,K-R,ot-X).normalize();lt.applyQuaternion(new En().setFromUnitVectors(new rt(0,1,0),dt)),lt.translate(D,R,X),Q.push(lt)},L=(D,R)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+R),q=(D,R,X,J,K)=>{const ot=new zn(J,J>.3?2:1),B=ot.getAttribute("position");for(let U=0;U<B.count;U++){const Q=new rt().fromBufferAttribute(B,U),Y=1+L(Q,D);B.setXYZ(U,Q.x*Y,Q.y*Y*K,Q.z*Y)}ot.translate(D,R,X),w.push(ot)},W=(D,R,X,J,K,ot,B=d,U=.09,Q,Y=a)=>{q(D,R,X,J*.94,.85);const lt=Math.round(K*I);for(let dt=0;dt<lt;dt++){const nt=Y()*2-1,tt=Y()*Math.PI*2,O=J*(.79+.14*Math.cbrt(Y())),st=Math.sqrt(1-nt*nt)*Math.cos(tt),it=Math.sqrt(1-nt*nt)*Math.sin(tt),ct=D+st*O,at=R+nt*O*.85,ft=X+it*O;if(!(at<.02))if(Q&&Y()<Q.frac)ke(Q.sc,ct,at,ft,Y()*6,Y()*6,Y()*6,Q.size*b(Y,.7,1.3),Q.col());else{const vt=Math.atan2(st,it);ke(B,ct,at,ft,Math.acos(Math.max(-1,Math.min(1,nt)))+b(Y,-.5,.5),vt+b(Y,-.6,.6),b(Y,-.6,.6),U*b(Y,.75,1.25),t0(Y,ot))}}};for(const D of r){const R=D.hall||D.retired?tn([d.mats,d.cols,g.mats,g.cols,w]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,d,.092,D.flower==="red"?{col:()=>new me(.72,b(a,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),R==null||R()}const C=Ot(2520),F=(D,R,X,J,K,ot,B,U)=>{const Q=He+(J+X)/2,[Y,lt]=pt(ze,D,R),dt=He+X+.04;T(Y,He+(D===8.25?.43:.28),lt,Y,dt,lt,.029,.019);for(const ct of[-1,1]){const[at,ft]=pt(ze,D+K*ct*.45,R+ot*ct*.4);T(Y,dt,lt,at,Q,ft,.017,.007)}const nt=new zn(1,4),tt=nt.getAttribute("position"),O=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),D===8.25?.72:.51);for(let ct=0;ct<tt.count;ct++){const at=tt.getX(ct),ft=tt.getY(ct),vt=tt.getZ(ct),xt=Math.sin(at*7+ft*6+vt*5+D*R),bt=D===8.25?1+.095*xt+.075*Math.cos(10*vt-5*at+R)+.08*ft:1+.047*xt,[Tt,Mt]=pt(ze,D+O(at)*K*bt,R+B*ft+O(vt)*ot*bt*(.94+.1*ft));tt.setXYZ(ct,Tt,Q+(O(ft)*bt+B*vt*2)*(J-X)/2,Mt)}nt.computeVertexNormals(),w.push(nt);const st=new rt,it=new rt;for(let ct=0;ct<U*I;ct++){const at=Math.floor(C()*tt.count/3)*3;st.fromBufferAttribute(tt,at).lerp(it.fromBufferAttribute(tt,at+1),C()),st.lerp(it.fromBufferAttribute(tt,at+2),C()**2);const ft=Math.atan2(st.x-Y,st.z-lt)+b(C,-.85,.85),vt=Math.PI/2-(st.y-Q)*1.8+b(C,-.7,.7),xt=Be.smoothstep((st.y-Q)/(J-X),.11,.46),bt=t0(C,1).multiplyScalar(b(C,.55,1.22)+(st.y-Q)*.45);D===8.25&&bt.multiplyScalar(.57+.23*xt),bt.multiply(new me(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),ke(d,st.x,st.y,st.z,vt,ft,C()*6.28,b(C,.055,ct%9===0?.19:.12),bt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),ju(h,I,w,T);const V=Ot(2202),[$,N]=pt(ze,9.66,-.94),H=He+1.99,[Z,ht]=pt(ze,9.636,-.93);T(Z,He+.28,ht,$,H,N,.055,.034);const gt=new Fr(1,1,1,9),jt=gt.getAttribute("position");for(let D=0;D<jt.count;D++){const R=Math.floor(D/2)/9;jt.setXYZ(D,jt.getX(D)*.043*(1-R**3),.26*R-1.06*R*R,.45*(1-(1-R)**2))}gt.computeVertexNormals();const Gt=new to(gt,t.fronds),yt=Ot(2519);for(let D=0;D<86;D++){const R=D%5===0,X=R?b(yt,-1.65,-1.16):b(yt,-.41,.18),J=D*2.4,K=b(yt,-.42,.42),ot=R?b(yt,.39,.69):b(yt,.7,1.14),U=-(ze.cx*Math.sin(J)+ze.cz*Math.cos(J))*(.45*Math.cos(X)-.8*Math.sin(X)),Q=(Q0.hw-.97)/Math.max(.01,U);ke(Gt,$,H,N,X,J,K,Math.min(ot,Q),t0(yt,2).multiplyScalar(b(yt,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[R,X]=pt(ze,D<0?11.15:11.55,D*.94),J=He+2.44;T(R,He+.25,X,R,J,X,.046,.025);for(let K=0;K<8;K++){const ot=K===0,B=b(V,10,12.8),U=D*b(V,.23,1),Q=b(V,3.24,3.61),[Y,lt]=ot?pt(ze,D<0?10.48:11.06,D<0?-.17:.09):pt(ze,B,U),dt=ot?D<0?3.5:3.38:Q;T(R,J,X,Y,dt,lt,.021,.006),W(Y,dt,lt,b(V,.24,.43),240,2,d,.12,{col:()=>Wo(V),frac:.027,sc:m,size:.054},V)}}const $t=Ot(2521);for(const D of[-1,1]){const[R,X]=pt(ze,D<0?11.15:11.55,D*.94),[J,K]=pt(ze,D<0?10.35:10.83,D*.17),ot=He+2.75;T(R,He+2.44,X,J,ot,K,.018,.009);for(let B=0;B<7;B++){const U=.22+.13*B,Q=[R+(J-R)*U,ot-.31*(1-U),X+(K-X)*U],Y=D<0?10.5:11,[lt,dt]=pt(ze,Y+b($t,-.32,.32),D*(.64-.79*U+b($t,-.14,.14))),nt=b($t,2.82,3.13);T(...Q,lt,nt,dt,.008,.002);for(let tt=0;tt<56*I;tt++){const O=b($t,.18,1);ke(d,Q[0]+O*(lt-Q[0]),Q[1]+O*(nt-Q[1]),Q[2]+O*(dt-Q[2]),b($t,.3,2.95),tt*2.4,$t()*6.28,b($t,.068,.145),t0($t,2).multiplyScalar(b($t,.7,1.65)))}}}for(const D of[-1,1]){const R=So.a0+(D<0?1.7:1.1),[X,J]=pt(ze,R,D*(So.path+.14)),K=He+.49;T(X,He,J,X,K,J,.032,.019);for(let ot=0;ot<5;ot++){const[B,U]=pt(ze,R+b(V,-.35,.35),D*b(V,.5,1.02)),Q=K+b(V,.08,D<0?.86:.49);T(X,K,J,B,Q,U,.014,.005),W(B,Q,U,b(V,.18,.32),118,2,d,.115,void 0,V)}}const Bt=Ot(3164),{from:ye,to:Wt}=io.lane,ie=a0(Wt,[Wt[0]-ye[0],Wt[1]-ye[1]]),Me=a0(ye,[Wt[0]-ye[0],Wt[1]-ye[1]]),ee=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ht=[];for(const[D,[R,X,J,K]]of ee.entries()){const[ot,B]=pt(ie,-R,X),U=J+b(Bt,-.04,.04);T(ot,0,B,ot,U,B,.078,.055);const Q=D===1||D===3;if(Q){Ht.push(new rt(ot,U,B));const Y=new Sl(.055,7,-Math.PI/2);M.push(Y.rotateX(-Math.PI/2).translate(ot,U,B))}for(let Y=0;Y<19;Y++){const lt=(Y<6?.15:.66)+Bt()*.61,dt=K*b(Bt,.64,1.04),nt=t0(Bt,2);Q&&nt.multiplyScalar(Y<6?.71:.52),ke(l,ot,U,B,-lt,2.4*Y+D,.19*Math.sin(3*D+Y),dt,nt)}}const je=Ot(28002967);for(const{x:D,y:R,z:X}of Ht){const J=je()*Math.PI*2;for(let K=0;K<24;K++){const ot=K/23,B=1.07+1.43*ot+b(je,-.18,.18),U=J+2.4*K+b(je,-.24,.24),Q=b(je,-.5,.5),Y=b(je,.33,.435),lt=t0(je,2).multiplyScalar(b(je,.37,.65));lt.r*=1+.37*ot,ke(l,D,R,X,-B,U,Q,Y,lt)}}const ae=2*ec.length*3*32;for(let D=0;D<ae*5;D++)Bt();const Kt=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Nr(Kt.fill(384),1));const Ee=Il.trees[0],[qe,ve]=Ee.point,se=tn([d.mats,d.cols,w]);W(qe,1.65,ve,.65,820,1,d,.08),se(),j.push({x:qe,z:ve,r:.14});const Yt=(D=!1)=>tn([...[d,h,p,m,g,l,c,f,i,y,k,z].flatMap(R=>[R.mats,R.cols]),...D?[]:[j,_],w,x,M,A,E,u.idx]),et=a0(O0.origin,O0.along),zt=o.beds;let ut=!1,Et=!1;for(let D=0;D<zt.length;D++){const R=zt[D];if(R.width<.3)continue;const[X,J]=we(wo,R.x,R.z),K=X>.7&&X<2.2&&J<0&&J>-1.55,[ot,B]=we(ze,R.x,R.z),U=R.lane==="elena-north"&&(Math.abs(ot+2.86)<.12&&Math.abs(B)<2.42||R.nx<0&&Math.abs(R.s-23.85)<.1),[Q,Y]=we(et,R.x,R.z),lt=R.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(Y+.6)<.1,dt=R.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(Y+.6)<.1,nt=Math.abs(J+1.643)<.04,tt=R.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(nt||Math.abs(J+2.243)<.04),[O,st]=we(g0,R.x,R.z),it=R.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(st-1.397)<.01;it&&(ut=!0);const ct=R.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(st+1.403)<.01;ct&&(Et=!0);const at=it||ct?tn([w,d.mats,d.cols,p.mats,p.cols,g.mats,g.cols,f.mats,f.cols]):tt?tn([w,d.mats,d.cols,g.mats,g.cols]):lt||dt?tn([w,x,d.mats,d.cols,g.mats,g.cols]):U?Yt(!0):R.lane==="cervantes"&&(K||yi(R.x,R.z))?Yt():void 0,vt=R.lane==="cervantes"&&Math.abs(Y+.6)<.1&&Q>-1.8&&Q<-1.4?tn([w,x,d.mats,d.cols,g.mats,g.cols]):void 0,xt=R.lane==="elena-north"&&R.nx<0&&R.s>25&&R.s<27,bt=Uu(R),Tt=xt||bt?{cores:w.length,soil:x.length,batches:[d,h,p,f,g,z].map(mt=>({batch:mt,first:mt.mats.length}))}:void 0,Mt=zt[D-1];Mt&&Mt.lane===R.lane&&Math.hypot(Mt.x-R.x,Mt.z-R.z)<.9;const wt=Math.floor(R.s/6.5)+(R.nx>0?100:0),qt=Ot(wt*7919+R.lane.length*31)(),Dt=R.width;{const mt=Math.min(.42,Dt*.55),Pt=[new me(.85,.8,.72),new me(.75,.22,.42),new me(.45,.3,.75),new me(.9,.55,.08)][Math.floor(Ot(wt*31+7)()*4)];Dt>.8&&D%3===1&&W(R.x,.45,R.z,Math.min(.5,Dt*.4),180,0,d,.08),W(R.x,.18,R.z,mt,150,0,d,.07,{col:()=>Pt.clone().multiplyScalar(b(a,.8,1.1)),frac:.16,sc:g,size:.026})}{const mt=R.lane==="garden"?He:0,Pt=-R.nz,St=R.nx;if(D%2===0&&Dt>.35){x.push(Ou(R,mt,.2+.06*S(),bt));const Rt=Ot(D*977+wt)();if(Rt<.5){const Ut=Math.min(.62,Dt*.5)*b(S,.85,1.15);if(W(R.x,mt+.14+Ut*.75,R.z,Ut,560,0,d,.095,S()<.35?{col:()=>new me(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,S),R.lane==="elena-north"&&R.nx<0&&Math.abs(R.s-29.25)<.1){const ce=Ot(2461),le=new rt(0,1,0);for(let De=0;De<Math.round(560*Math.sqrt(I));De++){const Oe=b(ce,-.63,1),Ke=ce()*Math.PI*2,Ae=Math.sqrt(1-Oe*Oe),Ve=new rt(Ae*Math.cos(Ke),Oe,Ae*Math.sin(Ke)),n0=Ve.clone().multiplyScalar(.94*Ut);n0.multiplyScalar(.94+L(n0,R.x));const h0=new rt(R.x+n0.x,mt+.14+Ut*.75+.85*n0.y,R.z+n0.z);for(let c0=0;c0<4;c0++){const d0=Ke+2.4*c0,w0=Ve.clone().add(new rt(.71*Math.cos(d0),b(ce,-.28,.68),.71*Math.sin(d0))).normalize();Jo.setFromUnitVectors(le,w0).multiply(new En().setFromAxisAngle(le,ce()*Math.PI)),ro.setScalar(b(ce,.082,.132)),h.add(ao.compose(h0,Jo,ro),t0(ce,1).multiplyScalar(b(ce,.72,1.62)))}}}}else if(Rt<.72){const Ut=Rt>.56,ce=Math.round(120*I);for(let le=0;le<ce;le++){const De=S()*Math.PI*2,Oe=Math.sqrt(S())*Math.min(.32,Dt*.4);let Ke=R.x+Math.cos(De)*Oe,Ae=R.z+Math.sin(De)*Oe;if(R.lane==="elena-north"&&Math.abs(ot)<.3&&B>1.95&&B<2.6){const h0=Math.max(0,2.18-we(ze,Ke,Ae)[1]);Ke+=h0*ze.cx,Ae+=h0*ze.cz}const Ve=b(S,.5,.9)*(1-Oe*.8),n0=new me(b(S,.12,.2),b(S,.2,.28),b(S,.12,.18));ke(z,Ke,mt+.1,Ae,b(S,-.35,.35)+(Oe>.2?.2:0),S()*6.3,b(S,-.3,.3),Ve,n0),Ut&&S()<.45&&ke(g,Ke+b(S,-.03,.03),mt+.1+Ve*.95,Ae+b(S,-.03,.03),S()*6,S()*6,S()*6,.022,new me(b(S,.32,.42),b(S,.2,.26),b(S,.62,.78)))}}else{for(let ce=0;ce<16;ce++){const le=ce/16*Math.PI*2+S()*.3,De=ce<5?b(S,.15,.4):b(S,.6,1.15),Oe=new me(b(S,.17,.22),b(S,.26,.32),b(S,.22,.27));ke(f,R.x,mt+.16,R.z,-De,le,0,b(S,.75,1),Oe)}j.push({x:R.x,z:R.z,r:.3})}}const Nt=Math.round(b(S,2,6)*I);for(let Rt=0;Rt<Nt;Rt++){const Ut=Dt/2+.16+Math.pow(S(),2)*.4,ce=b(S,-.35,.35),le=R.x-R.nx*Ut+Pt*ce,De=R.z-R.nz*Ut+St*ce;S()<.7?ke(y,le,mt+.004,De,-Math.PI/2+b(S,-.2,.2),S()*6.3,0,b(S,.025,.04),Wo(S)):ke(k,le,mt+.006,De,-Math.PI/2+b(S,-.25,.25),S()*6.3,0,b(S,.05,.08),new me(b(S,.45,.6),b(S,.3,.4),b(S,.12,.18)))}}if(qt<.2){const mt=.75+.35*Ot(wt*13)(),Pt=new Qo(.62,mt,Math.min(Dt,.95)*.9);Pt.lookAt(new rt(R.nx,0,R.nz)),Pt.translate(R.x,mt/2,R.z),w.push(Pt);const St=340;for(let Nt=0;Nt<St*I;Nt++){const Rt=a(),Ut=b(a,-.3,.3),ce=Math.min(Dt,.95)*.45,le=Rt<.35?b(a,-ce,ce):(Rt<.7?-1:1)*(ce-.002),De=R.x-R.nz*Ut+R.nx*le,Oe=R.z+R.nx*Ut+R.nz*le,Ke=Rt<.35?mt-.002:b(a,.05,mt);ke(h,De,Ke,Oe,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.065*b(a,.8,1.2),t0(a,1))}}else if(qt<.62){if(D%2===0){const mt=Math.min(.55,Dt*.55),Pt=qt<.52;W(R.x,mt*.95,R.z,mt,160,0,d,.07,Pt?{col:()=>new me(b(a,.3,.4),b(a,.45,.55),b(a,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new me(.75,b(a,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(qt<.8){if(D%2===0){const mt=Math.round(16*I);for(let Pt=0;Pt<mt;Pt++){const St=a()*Math.PI*2,Nt=b(a,.3,1.1);ke(p,R.x+b(a,-.2,.2),b(a,.05,.3),R.z+b(a,-.2,.2),-Nt,St,0,b(a,.22,.38),t0(a,0))}}}else if(qt<.88&&D%6===0&&Dt>.6){for(let mt=0;mt<3;mt++){const Pt=mt/3*Math.PI*2+a(),St=b(a,.38,.5);W(R.x+Math.cos(Pt)*.22,St*.95+b(a,0,.25),R.z+Math.sin(Pt)*.22,St,200,0,d,.075,{col:()=>new me(.9,.86,.78),frac:.05,sc:g,size:.02})}j.push({x:R.x,z:R.z,r:.35})}else W(R.x,.18,R.z,.3,90,0,d,.07);if(Tt){const{cover:mt,fan:Pt}=bt??(()=>{const St=new Y0().makeBasis(new rt(Me.ax,0,Me.az),new rt(0,1,0),new rt(Me.cx,0,Me.cz)),Nt=St.clone().setPosition(R.x,0,R.z).invert(),[Rt,Ut]=pt(Me,R.s,1.2),ce=le=>St.clone().setPosition(Rt,0,Ut).scale(new rt(1,1,le)).multiply(Nt);return{cover:ce(.4),fan:ce(.28)}})();for(const{batch:St,first:Nt}of Tt.batches)for(let Rt=Nt;Rt<St.mats.length;Rt++)St.mats[Rt].premultiply(St===f?Pt:mt);for(let St=Tt.cores;St<w.length;St++)w[St].applyMatrix4(mt);if(xt)for(let St=Tt.soil;St<x.length;St++)x[St].applyMatrix4(mt)}if(vt){vt();const mt=Ot(25392463),Pt=Ot(24632539),St=(Ke,Ae,Ve)=>{const[n0,h0]=pt(et,Ke,Ae);return new rt(n0,Ve,h0)},Nt=new Qo(2,2,2,12,9,6).toNonIndexed(),Rt=Nt.getAttribute("position"),Ut=new rt,ce=new rt;for(let Ke=0;Ke<Rt.count;Ke++){Ut.fromBufferAttribute(Rt,Ke),ce.copy(Ut).clampScalar(-.73,.73),Ut.sub(ce).setLength(.27).add(ce);const{x:Ae,y:Ve,z:n0}=Ut,c0=.356+(1.125-.071*Ae+.029*Math.sin(6*Ae+2*n0)+.015*Math.sin(13*Ae-4*n0)-.356)*(.5+.5*Ve),d0=Be.smoothstep(c0,.51,.67),w0=-.872+.153*n0+d0*(.061*n0-.055+.013*Math.sin(8*Ae+5*Ve)),j0=St(-2.074+.49*Ae+.008*Math.sin(5*Ve+3*n0),w0,c0);Rt.setXYZ(Ke,j0.x,j0.y,j0.z)}Nt.computeVertexNormals(),w.push(Nt);const le=new kn,De=new rt,Oe=new rt;for(let Ke=0;Ke<Rt.count;Ke+=3){le.setFromAttributeAndIndices(Rt,Ke,Ke+1,Ke+2).getNormal(De);const Ve=-(De.x*et.cx+De.z*et.cz)<-.65?530:2450,n0=Math.floor(le.getArea()*Ve*Math.sqrt(I)+mt());for(let h0=0;h0<n0;h0++){if(Oe.lerpVectors(le.a,le.b,mt()).lerp(le.c,1-Math.sqrt(mt())),Oe.y<.54)continue;const c0=t0(mt,1).multiplyScalar(b(mt,.78,1.52)+.43*De.y);c0.r*=1.45,c0.b*=.78;const d0=b(mt,.038,.067)*Be.smoothstep(Oe.y,.53,.613);ke(h,Oe.x,Oe.y,Oe.z,b(mt,.25,2.7),mt()*6.28,mt()*6.28,d0,c0)}}for(const Ke of[-1.76,-1.974,-2.21,-2.406]){const Ae=St(Ke,-.473,.369),Ve=St(Ke-.03,-.527,.908);T(Ae.x,Ae.y,Ae.z,Ve.x,Ve.y,Ve.z,.014,.008);for(let n0=0;n0<5;n0++){const h0=St(Ke+b(Pt,-.114,.106),b(Pt,-.639,-.412),b(Pt,1.102,1.316));T(Ve.x,Ve.y,Ve.z,h0.x,h0.y,h0.z,.006,.002);for(let c0=0;c0<40*I;c0++)Oe.lerpVectors(Ve,h0,Math.sqrt(Pt())),ke(d,Oe.x,Oe.y,Oe.z,b(Pt,.18,2.4),c0*2.4,Pt()*6.28,b(Pt,.045,.083),t0(Pt,2).multiplyScalar(b(Pt,.73,1.37)));if(n0%2===0)for(let c0=0;c0<5;c0++)Oe.lerpVectors(Ve,h0,b(Pt,.91,1)),ke(g,Oe.x,Oe.y,Oe.z,Pt()*3,c0*2.4,Pt()*6.28,b(Pt,.016,.026),new me(.39,.51,.92))}}}if(at==null||at(),tt){const mt=Ot(nt?22652539:25392265),Pt=new zn(1,3),St=Pt.getAttribute("position"),Nt=Ae=>Math.sign(Ae)*Math.pow(Math.abs(Ae),.69);for(let Ae=0;Ae<St.count;Ae++){const Ve=Nt(St.getX(Ae)),n0=Nt(St.getY(Ae)),h0=Nt(St.getZ(Ae)),c0=.013*Math.sin(10*h0+4*Ve)+.009*Math.cos(9*Ve-3*h0),d0=(nt?.248-.094*h0:.435-.047*h0)+c0,w0=nt?-.122+h0*.198:h0*.368,j0=nt?-.012:.096,[lo,go]=pt(wo,X+Ve*((nt?.327:.389)+c0),J+w0);St.setXYZ(Ae,lo,j0+(.5+.5*n0)*(d0-j0),go)}Pt.computeVertexNormals(),w.push(Pt);const Rt=new kn,Ut=new rt,ce=new rt,le=new rt,De=new rt,Oe=new rt,Ke=new Y0;for(let Ae=0;Ae<St.count;Ae+=3){Rt.setFromAttributeAndIndices(St,Ae,Ae+1,Ae+2).getNormal(Ut);const Ve=-Ut.x*wo.ax-Ut.z*wo.az,n0=Math.floor(2350*Math.sqrt(I)*Rt.getArea()*Math.max(.12,Ve,.88*Ut.y)+mt());for(let h0=0;h0<n0;h0++){if(ce.lerpVectors(Rt.a,Rt.b,mt()).lerp(Rt.c,1-Math.sqrt(mt())),ce.y<(nt?.124:.185))continue;le.set(0,1,0),Math.abs(Ut.y)>.94&&le.set(1,0,0),le.cross(Ut).normalize().applyAxisAngle(Ut,mt()*6.28).addScaledVector(Ut,b(mt,.31,1.03)).normalize(),De.crossVectors(le,Ut).normalize().applyAxisAngle(le,b(mt,-.68,.68)),Ke.makeBasis(De,le,Oe.crossVectors(De,le));const c0=t0(mt,2).multiplyScalar(b(mt,1.05,1.93)+.55*Math.max(0,Ut.y));c0.r*=1.38,c0.b*=.71;const[,d0]=we(wo,ce.x,ce.z),w0=Math.min(b(mt,.048,.076),.82*(-1.53-d0));h.add(Ke.scale(Oe.set(1.18*w0,w0,w0)).setPosition(ce),c0)}}}}if(ut){const D=Ot(24632539),R=new Qo(2,2,2,22,8,6).toNonIndexed(),X=R.getAttribute("position"),J=new rt,K=new rt;for(let Y=0;Y<X.count;Y++){J.fromBufferAttribute(X,Y),K.copy(J).clampScalar(-.73,.73),J.sub(K).setLength(.27).add(K);const{x:lt,y:dt,z:nt}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*nt)+.026*Math.sin(14*lt-3*nt)-.36)*(.5+.5*dt),st=Be.smoothstep(O,.515,.695),it=1.172+.202*nt+st*(.043*nt-.036+.018*Math.sin(9*lt+4*dt)),[ct,at]=pt(g0,-5.55+1.285*lt,it);X.setXYZ(Y,ct,O,at)}R.computeVertexNormals(),w.push(R);const ot=new kn,B=new rt;for(let Y=0;Y<X.count;Y+=3){ot.setFromAttributeAndIndices(X,Y,Y+1,Y+2).getNormal(B);const dt=-B.x*g0.cx-B.z*g0.cz<-.6?320:1900,nt=Math.floor(dt*ot.getArea()*Math.sqrt(I)+D());for(let tt=0;tt<nt;tt++){if(J.lerpVectors(ot.a,ot.b,D()).lerp(ot.c,1-Math.sqrt(D())),J.y<.528)continue;const O=t0(D,2).multiplyScalar(b(D,.63,1.31)+.26*B.y);O.b*=.76;const st=b(D,.042,.074)*Be.smoothstep(J.y,.52,.61);ke(h,J.x,J.y,J.z,b(D,.24,2.58),D()*6.28,D()*6.28,st,O)}}const U=Ot(28002463),Q=Ot(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,dt]=pt(g0,Y,1.56),[nt,tt]=pt(g0,Y+.026,1.48);T(lt,.364,dt,nt,1.018,tt,.016,.009);for(let O=0;O<5;O++){const[st,it]=pt(g0,Y+b(U,-.145,.114),b(U,1.34,1.56)),ct=b(U,1.23,1.446);T(nt,1.018,tt,st,ct,it,.006,.002);for(let at=0;at<Math.round(31*I);at++){const ft=Math.sqrt(Q());ke(d,nt+ft*(st-nt),1.018+ft*(ct-1.018),tt+ft*(it-tt),b(Q,.2,2.41),at*2.4,Q()*6,b(Q,.041,.079),t0(Q,2))}if(O===1||O===4)for(let at=0;at<4;at++)ke(g,st,ct,it,U()*6,at*2.4,U()*6,b(U,.014,.024),new me(.37,.49,.85))}}}if(Et){const D=Ot(24642265),R=Ot(25392464),X=new Qo(2,2,2,30,7,6).toNonIndexed(),J=X.getAttribute("position"),K=new rt,ot=new rt,B=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){K.fromBufferAttribute(J,O),ot.copy(K).clampScalar(-.62,.62),K.sub(ot).setLength(.38).add(ot);const{x:st,y:it,z:ct}=K,at=-5.635+1.96*st,ft=B(at)+.041*Math.sin(8*at+3*ct)+.019*Math.cos(13*at-7*ct),vt=-.013+(.5+.5*it)*(ft+.013),xt=-1.363+.294*ct+.048*Math.sin(4*at+it)+.023*Math.sin(10*at+4*it)-.04*it*it,[bt,Tt]=pt(g0,at,xt);J.setXYZ(O,bt,vt,Tt)}X.computeVertexNormals(),w.push(X);const U=new kn,Q=new rt,Y=new rt,lt=new rt,dt=new rt,nt=new Y0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const st=Q.x*g0.cx+Q.z*g0.cz,it=1730*Math.max(.125,st,.86*Q.y),ct=Math.floor(U.getArea()*it*Math.sqrt(I)+R());for(let at=0;at<ct;at++){if(K.lerpVectors(U.a,U.b,R()).lerp(U.c,1-Math.sqrt(R())),K.y<.128)continue;Y.set(0,1,0),Math.abs(Q.y)>.94&&Y.set(1,0,0),Y.cross(Q).normalize().applyAxisAngle(Q,R()*6.28).addScaledVector(Q,b(R,.29,1.19)).normalize(),lt.crossVectors(Y,Q).normalize().applyAxisAngle(Y,b(R,-.68,.68)),nt.makeBasis(lt,Y,dt.crossVectors(lt,Y));const ft=b(R,.056,.092),vt=t0(R,2).multiplyScalar(b(R,.85,1.57)+.43*Q.y);vt.b*=.81,h.add(nt.scale(dt.set(1.18*ft,ft,ft)).setPosition(K),vt)}}const tt=Ot(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[st,it]=pt(g0,O,-1.402),[ct,at]=pt(g0,O+.023,-1.264),ft=.67*B(O);T(st,-.012,it,ct,ft,at,.014,.008);for(let vt=0;vt<5;vt++){const xt=O+b(D,-.17,.16),[bt,Tt]=pt(g0,xt,b(D,-1.325,-1.018)),Mt=B(xt)+b(D,.02,.168);T(ct,ft,at,bt,Mt,Tt,.006,.002);for(let wt=0;wt<Math.round(24*I);wt++){const qt=Math.sqrt(tt());ke(d,ct+qt*(bt-ct),ft+qt*(Mt-ft),at+qt*(Tt-at),b(tt,.18,2.24),wt*2.4,tt()*6,b(tt,.046,.085),t0(tt,2).multiplyScalar(b(tt,.91,1.57)))}if(vt===1||vt===4)for(let wt=0;wt<5;wt++)ke(g,bt,Mt,Tt,D()*6,wt*2.4,D()*6,b(D,.014,.025),new me(.75,b(D,.059,.153),.034))}}}const Ct=(D,R=P,X=!1)=>{const J=new Qn(D.map(([dt,nt,tt])=>{const[O,st]=pt(ze,dt,nt);return new rt(O,tt,st)})),K=J.getLength(),ot=D.length*(X?6:3),B=X?32:10,U=new Ms(J,ot,1,B),Q=U.getAttribute("position"),Y=U.getAttribute("normal"),lt=new rt;for(let dt=0;dt<=ot;dt++){const nt=dt/ot;J.getPointAt(nt,lt);const tt=J.getUtoTmapping(nt,nt*K)*(D.length-1),O=Math.min(D.length-2,Math.floor(tt)),st=Be.lerp(D[O][3],D[O+1][3],tt-O);for(let it=0;it<=B;it++){const ct=dt*(B+1)+it,at=2*Math.PI*it/B,ft=X?.04*Math.sin(7*at+4*nt+.32*Math.sin(18*nt))+.022*Math.cos(13*at-5*nt)+.013*Math.sin(8*at+61*nt):0,vt=st*(1+.075*Math.sin(6*Math.PI*it/B+3*nt)+ft);Q.setXYZ(ct,lt.x+vt*Y.getX(ct),lt.y+vt*Y.getY(ct),lt.z+vt*Y.getZ(ct))}}if(X){U.computeVertexNormals();for(let dt=0;dt<=ot;dt++){const nt=dt*(B+1);lt.fromBufferAttribute(Y,nt).add(new rt().fromBufferAttribute(Y,nt+B)).normalize();for(const tt of[nt,nt+B])Y.setXYZ(tt,lt.x,lt.y,lt.z)}}return R.push(U),J},Lt=[],Vt=D=>Ct(D.map(([R,X,J,K])=>{const[ot,B]=we(ze,qe+R,ve+X);return[ot,B,J,K]}),Lt);Vt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Xt=[],oe=(D,R,X,J)=>{const K=new zn(1,1),ot=K.getAttribute("position");for(let B=0;B<ot.count;B++){const U=ot.getX(B),Q=ot.getZ(B),Y=ot.getY(B),lt=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*Y));ot.setXYZ(B,qe+D+U*lt,X+Y*lt*1.25,ve+R+Q*lt)}Xt.push(K),w.push(K)};oe(.013,.014,1.83,.175);const re=Ot(23422540);for(let D=0;D<7;D++){const R=D*2.4,X=Math.sin(R),J=Math.cos(R);D<3&&Vt([[0,.006,.228,.028],[X*.075,J*.075,.119,.026],[X*.125,J*.125,.067,.009]]);const K=b(re,1.42,1.68);Vt([[.014,.01,1.01+D*.018,.033],[X*.148,J*.148,1.18+D*.024,.021],[X*.32,J*.32,K,.008]]),oe(X*.302,J*.302,K+.106,.127+.01*Math.cos(3*R))}const te=new zn(1,5).getAttribute("position");for(let D=0;D<te.count;D++){const R=te.getX(D),X=te.getY(D),J=te.getZ(D),K=.475+.024*Math.sin(10*R+4*J)+.017*Math.cos(13*J-7*X)+.03*X;te.setXYZ(D,qe+R*K,1.71+X*K*.91,ve+J*K)}const ue=new kn,he=new rt,Xe=new rt,xe=Math.min(1,Math.sqrt(.5/I)),Jt=new rt,Re=new rt;for(let D=0;D<Math.round(650*I);D++){const R=3*Math.floor(re()*te.count/3);Jt.fromBufferAttribute(te,R).lerp(Re.fromBufferAttribute(te,R+1),re()),Jt.lerp(Re.fromBufferAttribute(te,R+2),1-Math.sqrt(re()));const X=Math.atan2(Jt.x-qe,Jt.z-ve),J=Math.acos(Be.clamp((Jt.y-1.71)/.48,-1,1)),K=Jt.clone().add(new rt(Jt.x-qe,Jt.y-1.71,Jt.z-ve).normalize().multiplyScalar(b(re,.044,.103)));let ot=1/0;for(const B of Xt){const U=B.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){ue.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(K,he);const Y=he.distanceToSquared(K);Y<ot&&(ot=Y,Xe.copy(he))}}K.sub(Xe).clampLength(0,.142).add(Xe),T(Xe.x,Xe.y,Xe.z,K.x,K.y,K.z,.0035,.0016,Lt);for(let B=0;B<4;B++){Re.lerpVectors(Xe,K,(B+1)/4);const U=t0(re,2).multiplyScalar(b(re,.61,1.44));U.r*=1.38,ke(d,Re.x,Re.y,Re.z,J*.4+b(re,-1.02,1.02),X+b(re,-1.1,1.1),re()*6.28,b(re,.056,.091)*xe,U)}}const e0=Ot(268623);for(const[D,R,X,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[K,ot]=pt(Me,D,R);T(K,0,ot,K,X,ot,.018,.008,P),W(K,X,ot,J,155,1,h,.071,void 0,e0)}const Qe=Ot(268625);for(let D=0;D<12;D++){const[R,X]=pt(Me,24.83+.2*D,b(Qe,-1.24,-1.19));for(let J=0;J<24;J++){const K=2.4*J+D,ot=b(Qe,-2.39,-1.68),B=Math.sin(K)*Me.cx+Math.cos(K)*Me.cz,U=b(Qe,.39,.53)*(1-.29*Math.max(0,B)),Q=new me(.24,.31,.088).multiplyScalar(b(Qe,.65,1.36));ke(Gt,R,.01,X,ot,K,b(Qe,-.2,.2),U,Q)}}{const D=Ot(2538),R=Ot(2456),X=Ot(24581),J=Ot(24582),K=(Q,Y,lt)=>{const dt=Q+b(X,-.026,.026),nt=Y?-2.522+b(R,-.01,.01):(Math.abs(dt)<.62?-3.207:-3.155)+b(X,-.009,.011),[tt,O]=pt(ze,nt+.009*dt,dt),st=Y?b(D,.158,.177):b(D,.135,.235),it=Y?st*lt:.053+.086*lt;T(tt,0,O,tt,it,O,.012,.006,P);const ct=Y?h:d,at=ct.mats.length,ft=Y?.58:.4,vt=Y?.89:.84;W(tt,st,O,Y?b(R,.146,.162):.17,Y?91:48,1,ct,.048,void 0,D);const xt=Math.atan2(ze.az,ze.ax);w[w.length-1].translate(-tt,-st,-O).rotateY(xt).scale(ft,Y?lt*.87:.34,vt).rotateY(-xt).translate(tt,it,O);const bt=[];for(const Mt of[-1,1]){const wt=new rt(tt,it*b(X,.54,.81),O),qt=Math.min(b(X,.131,.178),2.48-Mt*dt),Dt=(St,Nt,Rt)=>new rt(tt+St*ze.ax+Mt*Nt*ze.cx,Rt,O+St*ze.az+Mt*Nt*ze.cz),mt=Dt(Y?.058+Mt*.015:Mt*.023,qt*.53,it*b(X,1.02,1.35)),Pt=Dt(Y?.046:Mt*.017,qt,it*b(X,1.14,1.52));for(const St of[new Pl(wt,mt),new Pl(mt,Pt)]){const{start:Nt,end:Rt}=St;T(Nt.x,Nt.y,Nt.z,Rt.x,Rt.y,Rt.z,Nt===wt?.005:.003,Nt===wt?.003:.0013,P),bt.push(St)}}const Tt=new rt;for(let Mt=at;Mt<ct.mats.length;Mt++){const wt=ct.mats[Mt],qt=Mt-at;qt%9===8?Tt.set(tt,it*b(J,.76,1),O):bt[qt%4].at(b(J,.08,1),Tt),wt.setPosition(Tt);const Dt=Math.min(Y?1.03:1.2,Tt.y/.066);wt.scale(Tt.setScalar(Dt));const mt=Be.smoothstep(wt.elements[13],it*.65,it*1.28);ct.cols[Mt].multiplyScalar(.57+.82*mt),ct.cols[Mt].r*=1.21+.55*mt}};for(let Q=0;Q<22;Q++){const Y=2.39-Q*.226+b(R,-.016,.016),lt=Be.smoothstep(Math.abs(Y),.54,1.64);K(Y,!0,b(R,.15,.34)+.42*lt),K(Y,!1,b(R,.28,.62))}const ot=Ot(22032),B=Ot(25381),U=new rt;for(const[Q,Y,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[dt,nt]=pt(ze,b(ot,-2.955,-2.84),.36+(Y-.36)*.36),[tt,O]=pt(ze,Q,Y);T(dt,0,nt,tt,lt,O,.014,.003,P);for(let st=0;st<6;st++){const it=.38+st*.101,ct=new rt(dt+(tt-dt)*it,lt*it,nt+(O-nt)*it),at=b(ot,-.115,.095),ft=(st%2?-1:1)*b(ot,.085,.19),vt=ct.clone().add(new rt(at*ze.ax+ft*ze.cx,b(ot,.075,.185),at*ze.az+ft*ze.cz));T(ct.x,ct.y,ct.z,vt.x,vt.y,vt.z,.004,.0015,P);for(let xt=0;xt<Math.round(52*I);xt++){U.lerpVectors(ct,vt,b(B,.17,1));const bt=t0(B,2).multiplyScalar(b(B,.53,1.14));bt.b*=1.29,ke(d,U.x,U.y,U.z,b(B,.35,2.18),xt*2.4+st,b(B,-.65,.65),b(B,.046,.093),bt)}}}}{((J,K,ot,B,U)=>{for(let Q=0;Q<U*I;Q++){const Y=S()*K,dt=(S()<.5?-1:1)*(ot-.03-Math.pow(S(),3)*.4),nt=J.ox+J.ax*Y+J.cx*dt,tt=J.oz+J.az*Y+J.cz*dt;S()<.62?ke(y,nt,B+.006,tt,-Math.PI/2+b(S,-.45,.45),S()*6.3,b(S,-.3,.3),b(S,.04,.065),Wo(S).multiplyScalar(b(S,.85,1.25))):ke(k,nt,B+.012,tt,-Math.PI/2+b(S,-.6,.6),S()*6.3,b(S,-.6,.6),b(S,.07,.11),new me(b(S,.42,.58),b(S,.28,.38),b(S,.1,.16)))}})(po,cn,L0,y0,64);const R=Ot(60613);((J,K,ot,B,U,Q)=>{for(let Y=0;Y<Q;Y++){const lt=b(R,K,ot),nt=(Y%2===0?-1:1)*(B-b(R,.28,.8)),tt=Math.round(b(R,7,15));for(let O=0;O<tt;O++){const st=Math.pow(R(),.7)*b(R,.16,.32),it=R()*Math.PI*2,ct=lt+Math.cos(it)*st*1.6,at=Math.max(-B+.22,Math.min(B-.22,nt+Math.sin(it)*st)),ft=J.ox+J.ax*ct+J.cx*at,vt=J.oz+J.az*ct+J.cz*at;if(R()<.72)ke(y,ft,U+.006+O*4e-4,vt,-Math.PI/2+b(R,-.3,.3),R()*6.3,b(R,-.25,.25),b(R,.075,.11),Wo(R).multiplyScalar(b(R,1,1.3)));else{const bt=R()<.5?new me(b(R,.5,.62),b(R,.33,.42),b(R,.1,.15)):new me(b(R,.32,.42),b(R,.2,.26),b(R,.08,.12));ke(k,ft,U+.02,vt,-Math.PI/2+b(R,-.7,.7),R()*6.3,b(R,-.9,.9),b(R,.11,.16),bt)}}}})(po,1,cn-.3,L0,y0,3)}const v0=[],ne=()=>{if(!v0.length)return;const D=Ot(31702974),R=new rt,X=Math.atan2(-Le.ax,-Le.az);for(let J=0;J<Math.round(1888*I);J++){const[K,ot]=v0[J%v0.length];R.lerpVectors(K,ot,b(D,.06,1));const[B,U]=we(Le,R.x,R.z),Q=Math.min(.79+B,-.18-B,-U-.97),Y=Math.min(b(D,.122,.202),.83*Q),lt=(D()<.21?new me(.117,.17,.072):new me(.057,.094,.053)).multiplyScalar(b(D,.72,1.56)),dt=X+b(D,-1.3,1.3);Bo.set(b(D,.92,2.97),dt,b(D,-1.06,1.06),"YXZ"),ro.set(Y*b(D,1.46,1.87),Y,Y),d.add(ao.compose(R,Jo.setFromEuler(Bo),ro),lt)}},be=(D,R,X)=>{const J=D<0,K=Ot(J?2363:2974),ot=Ot(J?29742363:23632974),B=(lt,dt,nt)=>{const[tt,O]=pt(Le,lt,D*dt);return new rt(tt,nt,O)},U=[],Q=(lt,dt,nt,tt=0)=>{T(lt.x,lt.y,lt.z,dt.x,dt.y,dt.z,nt,nt*.72);for(let O=0;O<tt;O++){const st=lt.clone().lerp(dt,(O+b(K,.27,.99))/tt),[it,ct]=we(Le,st.x,st.z),at=it>.301,ft=ct*D<1.048,vt=ct*D+b(K,ft?-.185:-.121,.132),xt=!J&&st.y<2.64&&!ft?Math.max(1.159,vt):vt,bt=it+b(K,-.087,.104),Tt=at?st.y-b(K,.05,.151):ft?Math.max(io.gateway.top+.155-.145*(xt/.98)**2,st.y+b(K,.036,.104)+.065*Math.sin(8*ct)**4):st.y+b(K,-.108,.143),Mt=B(at?b(K,.32,.383):!J&&xt>1.19?Math.min(bt,-.03):bt,xt,Tt);T(st.x,st.y,st.z,Mt.x,Mt.y,Mt.z,.0034,.0014),U.push([st,Mt,K()<.4&&Mt.y>2.25])}return dt};if(J){const lt=Q(B(-.198,1.74,0),B(-.202,1.81,.52),.043),dt=Q(lt,B(-.216,1.762,.937),.031),nt=Q(dt,B(-.213,1.32,1.32),.021),tt=Q(nt,B(-.223,1.22,1.87),.013),O=Q(tt,B(-.152,1.31,2.285),.011),st=Q(dt,B(-.224,1.914,1.56),.022),it=Q(st,B(-.205,1.745,2.285),.013),ct=Ot(31702363),at=(wt,qt,Dt)=>{const mt=Q(wt,B(b(ct,-.509,-.431),qt,Dt),.011);for(let Pt=0;Pt<8;Pt++){const St=Pt*2.4+ct(),Nt=B(b(ct,-.611,-.376),Math.max(1.089,qt+b(ct,.184,.342)*Math.cos(St)),Dt+b(ct,.174,.331)*Math.sin(St)),Rt=wt.clone().lerp(mt,b(ct,.71,1));v0.push([Rt,Q(Rt,Nt,.005)])}};at(nt,1.41,1.597),at(tt,1.306,1.911),at(O,1.772,2.134),at(it,2.254,2.112),at(st,1.858,1.711),at(st,2.276,1.473),at(st,2.649,1.884),at(dt,2.115,1.034);const ft=Q(lt,B(-.291,2.11,.753),.023),vt=Q(ft,B(-.32,2.387,1.052),.015),xt=Q(vt,B(-.244,2.566,1.665),.011);at(vt,2.37,1.085),at(xt,2.535,1.637),at(it,2.034,1.927),at(nt,1.706,1.551),Q(it,B(.05,1.376,2.37),.009,8),Q(it,B(.13,2.153,2.28),.008,7);const bt=Q(O,B(.064,1.128,2.62),.01,6),Tt=Q(bt,B(.241,1.462,2.435),.008,6);Q(Tt,B(.277,1.124,2.205),.006,7),Q(bt,B(-.021,1.345,2.712),.007,5);let Mt=bt;for(const wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=io.gateway.top+.08-.145*(wt/.98)**2;Mt=Q(Mt,B(.187+.012*Math.sin(wt*6),wt,qt+.009),.009,3),wt===.745&&Q(Mt,B(.383,.619,2.629),.004,3)}}else{const lt=Q(B(-.191,1.43,0),B(-.192,1.356,.72),.023),dt=Q(lt,B(-.193,1.536,1.53),.018),nt=Q(dt,B(-.22,1.295,2.231),.013),tt=Q(nt,B(.005,1.16,2.555),.011,8);Q(tt,B(.091,1.167,2.353),.008,5),Q(tt,B(.015,1.576,2.68),.009,6);const O=Q(tt,B(.176,.924,2.516),.007,2),st=Q(O,B(.197,.705,2.567),.006,3);Q(st,B(.337,.34,2.65),.005,2),Q(nt,B(-.122,1.77,2.448),.008,6),Q(nt,B(.025,1.181,2.289),.007,6)}const Y=new rt;for(let lt=0;lt<R;lt++){const[dt,nt]=U[lt%U.length];Y.lerpVectors(dt,nt,b(ot,.195,1));const tt=t0(ot,lt%5?1:2).multiplyScalar(b(ot,.62,1.28)),[O,st]=we(Le,Y.x,Y.z),it=Math.abs(st)<1.106&&O<.329,ct=it?b(ot,.66,1.257):b(ot,.45,2.67);ke(d,Y.x,Y.y,Y.z,ct,lt*2.4,b(ot,-.39,.39),b(ot,.059,it?.105:.128),tt)}for(let lt=0;lt<X;lt++){const[dt,nt,tt]=U[lt%U.length],O=tt&&ot()<(J?.67:.48);Y.lerpVectors(dt,nt,b(ot,O?.78:.68,1));const st=O?new me(b(ot,.26,.55),b(ot,.012,.04),b(ot,.17,.38)):t0(ot,1).multiplyScalar(b(ot,.44,1));ke(m,Y.x,Y.y,Y.z,ot()*6,ot()*6,ot()*6,b(ot,.021,O?.043:.05),st)}},Ge=[];for(const D of o.climbers){const R=D.q[0]-D.p[0],X=D.q[1]-D.p[1],J=Math.hypot(R,X);if(J<1)continue;const K=R/J,ot=X/J,[B,U]=bn(...D.p),Q=B>29&&B<29.6&&U<-1.7&&U>-2.1,Y=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const at=mo.climbers.find(Pt=>Pt.id==="np-bougainvillea-3"),[ft,vt]=at.at,xt=(Pt,St,Nt)=>new rt(ft+K*Pt+D.n[0]*Nt,St,vt+ot*Pt+D.n[1]*Nt),bt=(Pt,St,Nt)=>T(Pt.x,Pt.y,Pt.z,St.x,St.y,St.z,Nt,.8*Nt),Tt=Ot(42205),Mt=Ot(42204);let wt=xt(0,Ys-.05,.08);const qt=xt(-.04,1.04,.41);bt(wt,qt,.039),wt=qt;const Dt=at.from,mt=19;for(let Pt=0;Pt<=mt;Pt++){const St=Pt/mt,Nt=Dt+St*(at.height-Dt-.19),Rt=xt(.102*Math.sin(9*St),Nt,.425+.028*Math.sin(19*St));bt(wt,Rt,.037-.027*St),wt=Rt;for(const Ut of[-1,1]){const ce=Be.smoothstep(Nt,3.69,4.15),le=Ut<0?.52:.58,De=Be.lerp(le,at.spread*.5-.11,ce),Oe=b(Tt,-.12,.18),Ke=xt(Ut*b(Tt,.04,De*.57),Nt+Oe,.49);bt(Rt,Ke,.012);const Ae=Nt>3.7?.63:.23;for(let Ve=0;Ve<7;Ve++){const n0=Math.min(.14+ce*.15,at.height-Nt-.03),h0=xt(Ut*b(Tt,.02,De),Nt+b(Tt,-.21,n0),b(Tt,.49,.8));bt(Ke,h0,.005);const c0=Tt()<Ae;for(let d0=0;d0<Math.ceil(14*I);d0++){const w0=d0%4===0?Rt.clone().lerp(Ke,Mt()):Ke.clone().lerp(h0,Mt());ke(d,w0.x,w0.y,w0.z,Mt()*6,d0*2.4,Mt()*6,b(Mt,.082,.152),t0(Mt,1)),c0&&d0%2===0&&(w0.lerp(h0,b(Mt,.72,.97)),ke(m,w0.x,w0.y,w0.z,Mt()*6,d0*2.4,Mt()*6,b(Mt,.041,.069),Wo(Mt)))}}}}}const lt=D.shadeHost||Y||B>8&&B<26.1&&Math.abs(U)<2.3||Q||D.hidden||th(D.p,D.q)||Wh(D.p,D.q)==="traced"?Yt():void 0,[dt,nt]=we(ze,...D.p),tt=Math.hypot(dt+3.384,nt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,st]=we(wo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(st+1.261)<.02,ct=Math.max(1,Math.floor(J/3.2));for(let at=0;at<ct;at++){if(a()>.8&&D.base===void 0)continue;const ft=(at+.5)*(J/ct)+(D.base===void 0?b(a,-.6,.6):0),vt=D.base===void 0?b(a,1.4,2.6):J,xt=D.p[0]+K*(D.stemAt??ft)+D.n[0]*.12,bt=D.p[1]+ot*(D.stemAt??ft)+D.n[1]*.12;if(s(xt,bt,.05))continue;const Tt=tt&&at===0?Yt():void 0,Mt=D.top===2.42&&D.base===1.65&&Math.abs(we(Le,...D.p)[0]-.16)<.001,wt=d.mats.length,qt=m.mats.length,Dt=Mt?tn([M,d.mats,d.cols,m.mats,m.cols]):void 0,mt=0;T(xt-D.n[0]*.06,mt,bt-D.n[1]*.06,xt-D.n[0]*.04,D.top*.7,bt-D.n[1]*.04,.045,.028);for(let St=0;St<2;St++){const Nt=b(a,-.5,.5);a(),T(xt-D.n[0]*.04,D.top*.45,bt-D.n[1]*.04,xt+K*Nt-D.n[0]*.03,D.top-b(a,.3,.6),bt+ot*Nt-D.n[1]*.03,.018,.01)}const Pt=Math.round(vt*62*I);for(let St=0;St<Pt;St++){const Nt=b(a,-.5,.5)*vt,Rt=Math.pow(a(),.7),Ut=D.top+.2-Rt*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Nt*1.4));if(Ut<.25)continue;const ce=.08+b(a,0,.3)*(1-Rt*.6)+(Ut>D.top-.25?b(a,-.35,.05):0),le=b(a,.14,.26),De=a(),Oe=Math.round(b(a,14,26)),Ke=Wo(a);De<.25&&Ke.setRGB(b(a,.42,.55),b(a,.01,.03),b(a,.08,.14));for(let Ae=0;Ae<Oe+14;Ae++){const Ve=b(a,-1,1)*le,n0=b(a,-1,.6)*le,h0=b(a,-.4,1)*le,c0=D.p[0]+K*(ft+Nt+Ve)+D.n[0]*(ce+h0),d0=Ut+n0,w0=D.p[1]+ot*(ft+Nt+Ve)+D.n[1]*(ce+h0);if(d0<.15||s(c0,w0,-.05)&&d0<2)continue;const j0=it&&we(wo,c0,w0)[0]<1.99?tn([d.mats,d.cols,m.mats,m.cols]):void 0;if(Ae<Oe){const lo=Ke.clone().multiplyScalar(b(a,.8,1.15));ke(m,c0,d0,w0,a()*6,a()*6,a()*6,b(a,.045,.07),lo)}else ke(d,c0,d0,w0,a()*6,a()*6,a()*6,b(a,.08,.12),t0(a,1));j0==null||j0()}}if(Dt){const St=d.mats.length-wt,Nt=m.mats.length-qt;Dt(),be(Math.sign(we(Le,...D.p)[1]),St,Nt)}for(const St of[1.2,2,2.8]){if(D.base!==void 0||St>D.top-.15||St<mt+.3)continue;const Nt=D.p[0]+K*ft+D.n[0]*.035,Rt=D.p[1]+ot*ft+D.n[1]*.035,[Ut,ce]=we(Me,Nt,Rt),le=Math.abs(K*Me.ax+ot*Me.az)*(vt/2+.2);ce>1.5&&ce<2.6&&Ut+le>26.8&&Ut-le<31.1||u.obox(Nt,Rt,K,ot,vt+.4,.008,St-.004,St+.004)}Tt==null||Tt(),_.push({x:xt,z:bt,kind:"cicada"})}if(tt){const at=Ot(2203),ft=Ot(22033),vt=Math.atan2(D.n[0],D.n[1]),xt=(bt,Tt,Mt,wt=!1)=>{const qt=Ct(bt.map(([mt,Pt],St)=>{const[Nt,Rt]=we(ze,D.p[0]+K*mt+D.n[0]*.094,D.p[1]+ot*mt+D.n[1]*.094);return[Nt,Rt,Pt,Tt*.79**St]})),Dt=bt[0][0]>2.5;for(let mt=Mt;mt<bt.length;mt++)for(let Pt=0;Pt<4;Pt++){const St=qt.getPoint((mt-1+(Pt+.85)/4)/(bt.length-1)),Nt=(Pt%2?-1:1)*b(ft,.041,.133),Rt=b(ft,.014,.06),Ut=St.clone().add(new rt(K*Nt+D.n[0]*Rt,b(ft,-.17,.08),ot*Nt+D.n[1]*Rt));T(St.x,St.y,St.z,Ut.x,Ut.y,Ut.z,.005,.0018,P);for(let ce=0;ce<Math.round(17*I);ce++){const{x:le,y:De,z:Oe}=St.clone().lerp(Ut,at());wt&&ce%5===0&&ke(m,le,De,Oe,at()*6,at()*6,at()*6,.051,Wo(at));const Ke=ce%3?2.68:.42;ke(d,le,De,Oe,Ke+b(at,-.24,.24),vt+b(at,-.42,.42),b(at,-1.18,1.18),b(at,.094,Dt?.188:.158),t0(at,1).multiplyScalar(b(at,.21,Dt?.57:.76)))}}};xt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),xt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),xt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),xt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),xt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),xt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),xt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),xt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),xt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),xt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),xt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),xt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),Y)for(const at of[1,-1]){const ft=at<0,vt=ft?"np-bougainvillea-1":"np-bougainvillea-2",xt=mo.climbers.find(St=>St.id===vt),[bt,Tt]=xt.at,Mt=Ot(ds(vt)),wt=Ot(ds(vt+"-leaves")),qt=(St,Nt,Rt)=>new rt(bt+K*at*St+D.n[0]*Rt,Nt,Tt+ot*at*St+D.n[1]*Rt),Dt=(St,Nt,Rt)=>T(St.x,St.y,St.z,Nt.x,Nt.y,Nt.z,Rt,.78*Rt);let mt=qt(0,Po-.04,.108);const Pt=22;for(let St=0;St<Pt;St++){const Nt=.58+(xt.height-.72)*St/(Pt-1);if(Nt<Po+.32)continue;const Rt=Nt>2.67&&Nt<3.98,Ut=Rt?(ft?.024:-.114)+.018*Math.sin(St*1.44):.095+.05*Math.sin(St*.81),ce=qt(Ut,Nt,.12+.02*Math.cos(St));if(Dt(mt,ce,.038-.025*St/Pt),mt=ce,Rt){Ge.push({joint:ce,side:at,node:qt});continue}const le=Nt>3.98,De=le?ft?.98:.85:.52,Oe=qt(b(Mt,.08,De*.67),Nt+.05,le?.35:.28);Dt(ce,Oe,.011);const Ke=Nt>(ft?3.9:3.1)||Nt>1.7&&Mt()<.19;for(let Ae=0;Ae<(le?28:14);Ae++){const Ve=qt(b(Mt,.03,De),Nt+b(Mt,-.17,le?.23:.14),le?b(Mt,.46,.82):b(Mt,.32,.67));Dt(Oe,Ve,.004);for(let n0=0;n0<Math.ceil(10*I);n0++){const h0=Oe.clone().lerp(Ve,wt());if(ke(d,h0.x,h0.y,h0.z,wt()*6,wt()*6,wt()*6,b(wt,.075,.124),t0(wt,1)),Ke&&n0%2===0){const c0=Oe.clone().lerp(Ve,b(wt,.72,1));ke(m,c0.x,c0.y,c0.z,wt()*6,wt()*6,wt()*6,b(wt,.044,.061),Wo(wt))}}}}}}const Pe=(D,R,X,J,K)=>{const ot=D===-168.46&&R===11.7&&!Zr(D,R);if(!ot&&s(D,R,.3))return;const B=Ot(Math.round(D*1009+R*1709)),U=Ot(Math.round(R*1777+D*379)),Q=new rt(D+b(B,-.14,.14),X*.49,R+b(B,-.14,.14)),Y=D===-193.2&&R===20.6?Po-.04:ot?-.02:0;T(D,Y,R,Q.x,Q.y,Q.z,.16,.11);const lt=K?6:5;for(let dt=0;dt<=lt;dt++){const nt=dt*2*Math.PI/lt+b(B,-.25,.25),tt=dt===lt?0:J*b(B,.36,.52),O=new rt(D+Math.cos(nt)*tt,X*(dt===lt?.87:b(B,.65,.78)),R+Math.sin(nt)*tt);ot&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let st=0;st<6;st++){const it=nt+st*2.4,ct=J*b(B,.11,.27),at=O.clone().add(new rt(ct*Math.cos(it),J*b(B,-.025,.21),ct*Math.sin(it)));T(O.x,O.y,O.z,at.x,at.y,at.z,.034,.012);const ft=J*b(B,.14,.21);q(at.x,at.y,at.z,ft*(ot?.68:.82),ot?.71:.84);for(let vt=0;vt<18;vt++){const xt=vt*2.4+it,bt=(vt+.5)/9-1,Tt=Math.sqrt(1-bt*bt),Mt=new rt(Math.cos(xt)*Tt,bt*.84,Math.sin(xt)*Tt).multiplyScalar(ft),wt=at.clone().addScaledVector(Mt,.53),qt=at.clone().add(Mt);ot&&(qt.y-=.19*Tt*Tt),T(at.x,at.y,at.z,qt.x,qt.y,qt.z,.011,.004);for(let Dt=0;Dt<Math.ceil(6+6*I);Dt++){const mt=qt.clone().lerp(wt,U()*.42);ke(d,mt.x,mt.y,mt.z,b(U,.55,2.25),Math.PI/2-xt+b(U,-1.35,1.35),b(U,-.75,.75),b(U,.1,.18),ot?t0(U,2).multiplyScalar(1.28):t0(U,st%3===0?2:0))}}}}j.push({x:D,z:R,r:.3}),_.push({x:D,z:R,kind:"cicada"})},We=(D,R,X,J,K)=>{const ot=Ot(Math.round(D*1009+R*1709)),B=Ot(Math.round(R*1777+D*379)),U=(tt,O,st,it)=>T(tt.x,tt.y,tt.z,O.x,O.y,O.z,st,it,P),Q=new rt(D,0,R),Y=new rt(D+K[0],X*.4,R+K[1]),lt=Q.clone().lerp(Y,.5).add(new rt(-K[0]*.12,0,-K[1]*.12));U(Q,lt,.17,.145),U(lt,Y,.145,.125);const dt=(tt,O,st,it,ct)=>{const at=t0(B,ct?0:2).multiplyScalar(1.4);ke(v,tt.x,tt.y,tt.z,st,O,b(B,-.45,.45),it*b(B,.85,1.25),at)},nt=7;for(let tt=0;tt<nt;tt++){const O=tt===nt-1,st=tt*2*Math.PI/(nt-1)+b(ot,-.25,.25),it=(ft,vt,xt=st)=>new rt(Y.x+Math.cos(xt)*ft*J,vt*X,Y.z+Math.sin(xt)*ft*J),ct=it(O?.05:.2,b(ot,.56,.61)),at=it(O?.1:b(ot,.42,.5),b(ot,.72,.8));U(Y,ct,.082,.056),U(ct,at,.056,.032);for(let ft=0;ft<7;ft++){const vt=st+(O?ft*.9:(ft-3)*.23)+b(ot,-.1,.1),xt=O?b(ot,.12,.4):ft%2?b(ot,.52,.72):b(ot,.74,.93),bt=it(xt,.97-.4*xt*xt+b(ot,-.07,.06),vt),Tt=ct.clone().lerp(at,b(ot,.45,1)),Mt=Tt.clone().lerp(bt,.55).add(new rt(0,.05*X,0));U(Tt,Mt,.024,.015),U(Mt,bt,.015,.006);const wt=Math.ceil(10+8*I);for(let qt=0;qt<wt;qt++){const Dt=Math.sqrt((qt+.5)/wt),mt=Dt<.5?Tt.clone().lerp(Mt,Dt*2):Mt.clone().lerp(bt,Dt*2-1);dt(mt,-Math.PI/2-vt+b(B,-1.5,1.5)*(1.25-.6*Dt),b(B,-.55,.3)-.4*Dt,1.55,qt%3===0)}}}j.push({x:D,z:R,r:.3}),_.push({x:D,z:R,kind:"cicada"})},_e=(D,R,X)=>{const J=D+b(a,-.4,.4),K=R+b(a,-.4,.4);T(D,0,R,J,X,K,.26,.2,A),T(J,X-.6,K,J,X+.15,K,.3,.34,A);const ot=26;for(let B=0;B<ot;B++){const U=B%3===0,Q=U?b(a,.35,.75):b(a,-.45,.1),Y=B*2.399+a()*.25;ke(c,J,X+(U?.12:0),K,Q,Y,b(a,-.15,.15),(U?.75:1)*b(a,.9,1.15),t0(a,2))}j.push({x:D,z:R,r:.35})},Te=(D,R,X)=>{T(D,0,R,D,X*.3,R,.12,.1);const J=new Lo(.06,.5,X-.7,10,6),K=J.getAttribute("position");for(let B=0;B<K.count;B++){const U=K.getY(B)/(X-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(K.getZ(B),K.getX(B)),lt=Q*(.9+.15*Math.sin(Y*5+U*9));K.setXYZ(B,Math.cos(Y)*lt,K.getY(B),Math.sin(Y)*lt)}J.computeVertexNormals(),J.translate(D,.7+(X-.7)/2,R),w.push(J);const ot=Math.round(1700*I);for(let B=0;B<ot;B++){const U=a(),Q=.6+U*(X-.6),Y=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;ke(h,D+Math.cos(lt)*Y,Q,R+Math.sin(lt)*Y,b(a,-1.2,0),lt+Math.PI/2,b(a,-.5,.5),b(a,.13,.18),t0(a,1))}},[Fe,Ue]=pt(ze,-2.93,-.24);if(!s(Fe,Ue,.3)){const D=Ot(22031),R=Y=>{const lt=Ct(Y),dt=P[P.length-1],{radialSegments:nt,tubularSegments:tt}=dt.parameters,O=dt.getAttribute("position"),st=O.count-nt-1,it=new uo,ct=[];for(let at=1;at<nt-1;at++)ct.push(0,at+1,at);return it.setFromPoints(Array.from({length:nt},(at,ft)=>new rt().fromBufferAttribute(O,st+ft))),it.setIndex(ct),it.computeVertexNormals(),P.push(it),{limb:lt,steps:tt,tube:dt}},{tube:X}=R([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=X.getAttribute("position"),K=X.getAttribute("normal"),ot=X.getAttribute("uv");for(let Y=0;Y<J.count;Y++){const lt=J.getY(Y),dt=K.getX(Y),nt=K.getZ(Y),tt=dt*ze.cx+nt*ze.cz,O=dt*ze.ax+nt*ze.az;if(ot.setXY(Y,-2+.112*O,.112*tt),lt<=.01||lt>=1.95)continue;const st=(at,ft)=>1-Be.smoothstep(Math.abs(lt-at),0,ft),it=.025*st(.68,.66)-.017*st(1.42,.49),ct=.021*st(.11,.21)+.009*st(.79,.17)+(.009+.021*Math.max(0,O+.35*tt))*st(1.26,.24)+.012*st(1.8,.15);J.setXYZ(Y,J.getX(Y)+dt*ct+ze.cx*it,lt,J.getZ(Y)+nt*ct+ze.cz*it)}R([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),R([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),R([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),R([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Ot(22034),U=new rt,Q=(Y,lt,dt)=>{const{limb:nt,steps:tt}=R([Y,lt,dt]),O=[];for(let it=0;it<11;it++){const ct=nt.getPointAt(1-Math.floor((10-it)/2)/tt),at=it*2.4+D(),ft=b(D,.083,.235),vt=ct.clone().add(new rt(ft*Math.sin(at),b(D,-.08,.2),ft*Math.cos(at)));T(ct.x,ct.y,ct.z,vt.x,vt.y,vt.z,.009,.003,P),O.push([ct,vt])}const st=Math.round(162*I)+Math.round(59*I);for(let it=0;it<st;it++){const[ct,at]=O[it%O.length];U.lerpVectors(ct,at,b(B,.56,1));const ft=Math.atan2(at.x-ct.x,at.z-ct.z)+2.4*Math.floor(it/O.length),vt=Be.smoothstep(U.y,2.58,3.32),xt=t0(B,1).multiplyScalar(b(B,.24,.55)+.19*vt);xt.r*=1.1,xt.b*=1.94,ke(d,U.x,U.y,U.z,b(B,.9,2.67),ft,b(B,-.72,.72),b(B,.13,.222),xt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Pe(-149.3,37,4.6,2.6,!0),Pe(-147.2,42.8,4.2,2.4,!0),Pe(-168.46,11.7,6,3.4,!1),Pe(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,J=(B,U,Q)=>new rt(-175.35+B*Math.cos(X)+Q*Math.sin(X),Ys+U,7-B*Math.sin(X)+Q*Math.cos(X)),K=(B,U=!1)=>{const Q=B.map(([xt,bt,Tt])=>J(xt,bt,Tt)),Y=Q.length-1,lt=24,dt=[],nt=[],tt=new rt,O=new rt(0,1,0),st=(xt,bt,Tt,Mt,wt=!1)=>{const qt=new rt(1,0,0).cross(bt).normalize(),Dt=bt.clone().cross(qt),mt=dt.length;for(let Pt=0;Pt<lt;Pt++){const St=2*Math.PI*Pt/lt,Nt=St+.24*Mt+.09*Math.sin(3*Mt);tt.copy(Dt).multiplyScalar(Math.cos(St)).addScaledVector(qt,Math.sin(St));const Rt=Math.pow(.5+.5*Math.cos(7*Nt+Math.sin(3*St)),4),Ut=Math.hypot(2.65*Math.sin(.5*(St-1.25-.42*Math.sin(Mt))),4.3*(Mt-Y*.62)),ce=.16*(1-Be.smoothstep(Ut,.05,.59)),le=.037*Math.sin(3*Nt)+.023*Math.sin(5*Nt+.8),De=U?(1-Be.smoothstep(Mt,.12,.97))*(.14+.105*Math.cos(5*Nt)):0,Oe=U?0:Be.smoothstep(Mt,Y-.95,Y-.1)*(1-Be.smoothstep(Mt,Y+.22,Y+.75))*(.36+.115*Math.sin(4*St+Q[Y].x)+.08*Math.cos(7*Nt))*Math.max(0,1+Math.min(0,tt.z)*3),Ke=Tt*((wt?1:.935+le-.128*Rt-ce)+De+Oe);if(dt.push(xt.clone().addScaledVector(tt,Ke)),!mt)continue;const Ae=mt+Pt,Ve=mt+(Pt+1)%lt;nt.push(Ae-lt,Ae,Ve,Ae-lt,Ve,Ve-lt)}};for(let xt=0;xt<=Y*6;xt++){const bt=xt/6,Tt=Math.min(Y-1,Math.floor(bt)),Mt=Q[Tt].clone().lerp(Q[Tt+1],bt-Tt),wt=Q[Tt+1].clone().sub(Q[Tt]).normalize();xt===Y*6?wt.copy(O):Tt>0&&xt%6===0&&wt.add(Q[Tt].clone().sub(Q[Tt-1]).normalize()).normalize();const qt=Be.lerp(B[Tt][3],B[Tt+1][3],bt-Tt);st(Mt,wt,qt,bt)}const it=Q[Y],ct=B[Y][3],at=(xt,bt)=>st(it.clone().addScaledVector(O,xt*ct),O,bt*ct,Y+xt,!0);U?(at(.45,.835),at(.86,.49)):(at(.38,.9),at(.7,.71),at(.77,.59),at(.69,.49));const ft=new uo().setFromPoints(dt);ft.setIndex(nt),ft.computeVertexNormals(),M.push(ft);const vt=(xt,bt)=>{const Tt=new uo().setFromPoints(xt),Mt=[];for(let wt=1;wt<lt-1;wt++)Mt.push(0,bt?wt:wt+1,bt?wt+1:wt);return Tt.setIndex(Mt),Tt.computeVertexNormals(),Tt};if(M.push(vt(dt.slice(0,lt),!0)),(U?M:Lt).push(vt(dt.slice(-lt),!1)),!U&&ct>.12){const xt=it.x<-175.35,bt=new rt(xt?-.62:.37,xt?.04:.21,1).normalize(),Tt=it.clone().lerp(Q[Y-1],xt?.28:.13),Mt=Tt.clone().addScaledVector(bt,1.59*ct),wt=Mt.clone().addScaledVector(bt,.13*ct);T(Tt.x,Tt.y,Tt.z,Mt.x,Mt.y,Mt.z,.86*ct,.61*ct),T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,.61*ct,.44*ct);const qt=new Sl(.53*ct,14);qt.applyQuaternion(new En().setFromUnitVectors(new rt(0,0,1),bt));const Dt=Mt.clone().addScaledVector(bt,.09*ct);Lt.push(qt.translate(Dt.x,Dt.y,Dt.z))}};K([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),K([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),K([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),K([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),K([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const ot=Ot(122205);for(const[B,U,Q,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J(B,U,Q);for(let dt=0;dt<16;dt++){const nt=dt*2.4;ke(d,lt.x+Y*.68*Math.cos(nt),lt.y+Y*.68,lt.z+Y*.68*Math.sin(nt),b(ot,.2,1.4),nt,0,b(ot,.07,.14),t0(ot,2))}}j.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}Pe(-158.37,62.56,4,2.2,!0),Pe(-139,47,5,3,!1),Pe(-166.5,79.7,4.2,2.4,!0);const Ce=Yt();_e(-188.4,75.6,9),Ce();for(const[D,R,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])_e(D,R,X);const Ne=Yt();_e(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),Ne(),Pe(-193.2,20.6,5.7,3.6,!1);for(const[D,R,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(D,R,X);const At=(D,R,X)=>{for(let K=0;K<34;K++){const ot=K/34,B=.15+ot*1.15,U=new me(b(a,.1,.14),b(a,.2,.25),b(a,.15,.19));ke(f,D,.04,R,-B,K*2.399+a()*.2,0,X*(1.05-ot*.45)*b(a,.9,1.1),U)}j.push({x:D,z:R,r:.35*X+.2})},Qt=new uo;{const D=[],R=[],X=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],K=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const ot of[-1,1]){let B=-1;for(let U=0;U<J.length;U++){const Q=J[U],Y=ot<0?U===4||U===8:U===6||U===9;for(const lt of Y?[-1,1]:[0]){const dt=D.length/3;for(const nt of[0,.48,1]){const tt=ot*nt,O=tt*K[U],st=Q*(1-Q),it=Q+st*nt*.18+lt*nt*nt*.014,ct=.39*Q*Q*Q+st*(.23*nt*nt+.07*tt*Math.sin(19*Q))+.014*lt*nt*nt+.007*(1-nt)*Q;D.push(O,it,ct),R.push(2.5+.5*tt,Q)}if(B>=0&&lt!==1)for(let nt=0;nt<2;nt++){const tt=B+nt,O=dt+nt;ot>0?X.push(tt,tt+1,O,O,tt+1,O+1):X.push(tt,O,tt+1,O,O+1,tt+1)}B=dt}}}Qt.setAttribute("position",new E0(D,3)),Qt.setAttribute("uv",new E0(R,2)),Qt.setIndex(X),Qt.computeVertexNormals(),Qt.computeBoundingSphere(),Qt.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const Se=new to(Qt,t.leaves),ge=[],de=(D,R,X=1,J=!1)=>{J&&ge.push([D,R]);for(let K=0;K<12;K++){const ot=a()*6.3,B=b(a,.1,.6);if(J){const U=b(a,-.3,.3),Q=b(a,.5,.75)*X,Y=t0(a,0),lt=K/11,dt=.29*B+.42*lt,nt=(.73-.45*lt+.19*U)*X*(D===-178.87?1:.77),tt=Math.sin(dt)*nt,O=D+Math.sin(ot)*tt,st=Math.cos(dt)*nt,it=R+Math.cos(ot)*tt;if(T(D,0,R,O,st,it,.012*X,.005*X),ke(f,D,.01,R,dt+.11,ot,0,nt*.75,Y.clone().lerp(new me(.18,.13,.045),lt).multiplyScalar(.68)),K===7||K===10)continue;Bo.set(dt+.65*lt*lt,ot+1.5*U,U,"YXZ"),ro.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const ct=new me(.37,.43,.23).lerp(new me(.51,.45,.16),lt);Se.add(ao.compose(Go.set(O,st,it),Jo.setFromEuler(Bo),ro),Y.lerp(ct,.81).multiplyScalar(.87+U));continue}T(D,0,R,D+Math.sin(ot)*Math.sin(B)*.5*X,Math.cos(B)*.5*X,R+Math.cos(ot)*Math.sin(B)*.5*X,.012*X,.01*X),ke(f,D+Math.sin(ot)*Math.sin(B)*.5*X,Math.cos(B)*.5*X,R+Math.cos(ot)*Math.sin(B)*.5*X,-B-.2,ot,b(a,-.3,.3),b(a,.5,.75)*X,t0(a,0))}for(let K=0;K<4;K++){const ot=D+b(a,-.25,.25),B=b(a,.85,1.1)*X,U=R+b(a,-.25,.25);T(D,0,R,ot,B,U,.009*X,.005*X),ke(g,ot,B,U,0,a()*6,1.4,.06,new me(.8,.28,.03))}j.push({x:D,z:R,r:.4})},pe=Yt();_e(-169.9,11.6,5.4),pe();const Je=Yt();_e(-169.7,28.4,4.3),Je(),de(-178.87,26.5,2.4,!0),de(-178.15,26.19,2.1,!0);const u0=Yt();de(-172.2,28.4),u0(),At(-178,28.1,.75);const m0=Yt();At(-183.1,12.5,.9),m0(),At(-169.4,12.2,.7);const b0=(D,R,X,J,K,ot,B=0,U=0)=>{const Q=Math.hypot(X-D,J-R),Y=(X-D)/Q,lt=(J-R)/Q,dt=new Qo(Q-B,K-.08,ot-.1);if(U>0){const tt=dt.getAttribute("position");for(let O=0;O<tt.count;O++)tt.getX(O)<0&&tt.setX(O,tt.getX(O)+U)}dt.rotateY(-Math.atan2(lt,Y)),dt.translate((D+X-B*Y)/2,(K-.08)/2,(R+J-B*lt)/2),w.push(dt);const nt=Math.round(Q*ot*260*I);for(let tt=0;tt<nt;tt++){const O=b(a,0,Q-B),st=a();let it=b(a,-.5,.5)*ot,ct=b(a,.05,K);st<.4?ct=K+b(a,-.04,.02):it=(st<.7?-.5:.5)*ot+b(a,-.03,.03);const at=O<U?tn([h.mats,h.cols]):void 0;ke(h,D+Y*O-lt*it,ct,R+lt*O+Y*it,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.07*b(a,.8,1.2),t0(a,1)),at==null||at()}for(let tt=.3;tt<Q-B;tt+=.6)j.push({x:D+Y*tt,z:R+lt*tt,r:ot*.5+.05})};for(const[D,R,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?Yt(!0):void 0,K=D===3.1?4.75-D:0;b0(...pt(g0,D,1.23),...pt(g0,R,1.23),X,.59,0,K);for(let ot=D+.28;ot<R;ot+=.47){const[B,U]=pt(g0,ot,1.11),Q=ot<D+K?Yt(!0):void 0;W(B,X-.1,U,.24,95,0,d,.072,{col:()=>new me(.36,.45,.84),frac:.24,sc:g,size:.043}),Q==null||Q()}J==null||J()}{const D=Ot(22862540),R=new Qo(2,2,2,27,9,6).toNonIndexed(),X=R.getAttribute("position");for(let vt=0;vt<X.count;vt++){const xt=X.getX(vt),bt=X.getY(vt),Tt=X.getZ(vt),Mt=Be.smoothstep(bt,.35,1),wt=1-Be.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+wt*(.093*Tt*Tt+.06*Mt),Dt=Be.smoothstep(qt,2.02,3.1),mt=1.29-.15*wt+.044*Math.sin(qt*5+Tt)+.024*Math.cos(13*qt-Tt)-.047*Tt*Tt,Pt=Be.lerp(mt,1.46,Dt),St=bt===-1?-.01:.24+(Pt-.24)*(.5+.5*bt),Nt=Be.clamp(.235+.2*qt,.425,.835),Rt=1-Be.smoothstep(St-Nt,.03,.35),Ut=1.284+Tt*(.235-.042*Mt-.046*wt)+.013*Math.sin(9*qt+bt),ce=Be.lerp(Ut,1.23+.245*Tt,Dt),le=Be.lerp(ce,.984+.009*Math.sin(13*qt),Rt*Math.max(0,-Tt)),[De,Oe]=pt(g0,qt,le);X.setXYZ(vt,De,St,Oe)}R.computeVertexNormals(),w.push(R);const J=new rt,K=new rt,ot=new rt,B=new rt,U=new rt,Q=new rt,Y=new rt,lt=new Y0,dt=new rt,nt=new rt,tt=Ot(25402286),O=Ot(22862541),st=new kn(J,K,ot);for(let vt=0;vt<X.count;vt+=3){J.fromBufferAttribute(X,vt),K.fromBufferAttribute(X,vt+1),ot.fromBufferAttribute(X,vt+2),st.getNormal(B);const xt=-B.x*g0.cx-B.z*g0.cz,bt=-B.x*g0.ax-B.z*g0.az,Tt=Math.max(.08,xt,bt*1.52,B.y*.55),Mt=Math.floor(685*Math.sqrt(I)*st.getArea()*Tt+D());for(let wt=0;wt<Mt;wt++){Y.lerpVectors(J,K,D()).lerp(ot,1-Math.sqrt(D()));const[qt,Dt]=we(g0,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,tt()*Math.PI);const mt=Be.smoothstep(Y.y,.58,1.37),Pt=Be.smoothstep(qt,2.16,3.1),St=Be.smoothstep(qt,.31,2.95)*(.36+.64*mt),Nt=t0(tt,tt()<.26+.55*St?2:1).multiplyScalar((b(tt,.86,1.51)+.28*mt)*(1+.19*St));Nt.r*=1+.28*mt+.21*St,Nt.b*=1-.14*mt-.17*St;for(const Rt of[-1,1]){U.copy(Q).multiplyScalar(Rt).addScaledVector(B,b(tt,.27,.83)),U.y+=b(tt,-.21,.16)+.25*mt,U.normalize(),dt.crossVectors(U,B).normalize().applyAxisAngle(U,b(tt,-.62,.62)),lt.makeBasis(dt,U,nt.crossVectors(dt,U));const Ut=.89*(Dt-.921);lt.scale(nt.setScalar(Math.min(Ut,b(tt,.049-.01*Pt,.09-.025*Pt)))).setPosition(Y),h.add(lt,Nt.clone().multiplyScalar(b(tt,.79,1.18)))}if(Y.y>1.01&&Dt<1.26&&O()<.031){const Rt=new me(.35,.48,.91).multiplyScalar(b(O,.81,1.13));for(let Ut=0;Ut<4;Ut++)ke(g,Y.x,Y.y,Y.z,O()*6,Ut*2.4,O()*6,b(O,.024,.043),Rt)}}}const it=new Qo(2,2,2,20,9,5).toNonIndexed(),ct=it.getAttribute("position");for(let vt=0;vt<ct.count;vt++){const xt=ct.getX(vt),bt=ct.getY(vt),Tt=ct.getZ(vt),Mt=4.033+.941*xt,wt=Be.smoothstep(Mt,3.1,3.44),qt=Be.smoothstep(Mt,3.77,4.38),Dt=qt*Math.sin(Math.PI*Be.clamp((Mt-3.77)/1.31,0,1)),mt=Tt*Tt*Be.smoothstep(bt,.48,1),St=.588+(1.46+wt*(.029+.019*Math.sin(Mt*9+Tt)-.043*mt)+Dt*(.21-.109*mt+.016*Math.cos(21*Mt))-.588)*(.5+.5*bt),Nt=Be.smoothstep(St,.845,1.22),Ut=1.23+(.245+wt*(.009*Math.sin(Mt*11+bt)-.046*mt)+Dt*(.02-.08*bt*bt))*Tt+wt*(.042-.018*qt)*(1-Nt),[ce,le]=pt(g0,Mt,Ut);ct.setXYZ(vt,ce,St,le)}it.computeVertexNormals(),w.push(it);const at=Ot(22862544),ft=Ot(22862555);for(let vt=0;vt<ct.count;vt+=3){st.setFromAttributeAndIndices(ct,vt,vt+1,vt+2),st.getNormal(B);const xt=-B.x*g0.cx-B.z*g0.cz,bt=Math.max(0,xt,B.y*.36),Tt=Math.floor(1990*Math.sqrt(I)*st.getArea()*bt+at());for(let Mt=0;Mt<Tt;Mt++){Y.lerpVectors(J,K,at()).lerp(ot,1-Math.sqrt(at()));const[wt,qt]=we(g0,Y.x,Y.z);if(Y.y<.865)continue;const Dt=Be.smoothstep(wt,3.82,4.49),mt=b(at,.042,.067)+Dt*b(at,.009,.032),Pt=Math.min(mt,.88*(5.02-wt),.88*(qt-.922));if(Pt<.029)continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,at()*6.28),U.copy(Q).addScaledVector(B,b(at,.36,1.12)),U.y+=b(at,-.17,.56),U.normalize(),dt.crossVectors(U,B).normalize().applyAxisAngle(U,b(at,-.58,.58)),lt.makeBasis(dt,U,nt.crossVectors(dt,U)),lt.scale(nt.setScalar(Pt)).setPosition(Y);const St=Be.smoothstep(Y.y,.86,1.45),Nt=Be.smoothstep(wt+.055*Math.sin(18*Y.y),4.13,4.97),Rt=t0(at,at()<.81-.19*Dt?2:0);Rt.r*=1.31+.19*St-.09*Dt,Rt.b*=.78-.09*St+.12*Dt,Rt.multiplyScalar((b(at,.94,1.82)+St*.42)*(.8+.2*St)*(1-.35*Nt)),h.add(lt,Rt),xt>.55&&ft()<Dt*(.13+.32*Nt)*St&&(U.applyAxisAngle(B,b(ft,1.45,3.17)),dt.crossVectors(U,B).normalize(),lt.makeBasis(dt,U,nt.crossVectors(dt,U)),lt.scale(nt.setScalar(Pt*b(ft,.72,.98))).setPosition(Y),h.add(lt,Rt.multiplyScalar(b(ft,1.15,1.45))))}}}const p0=D=>.091+.51*Be.smoothstep(D,2.02,4.04),M0=Ot(31702363),$0=[],A0=new to(new uo,t.leaves),F0=new to(A0.geo,t.leaves),S0=(D,R,X,J,K)=>{const ot=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),B=Be.smoothstep(.54*X-.46*ot,.31,.91),U=J?new me(.083,.117,.068):new me(.068,.093,.045);if(R?U.lerp(J?new me(.222,.272,.108):new me(.184,.213,.076),.49+.34*X+.15*ot):(U.lerp(J?new me(.135,.147,.071):new me(.099,.102,.048),B),X<.17&&U.multiplyScalar(.66)),K!==void 0){const Q=Be.smoothstep(K,.012,.059),Y=(R?.79:.51)+(R?.38:.71)*Q;U.r*=Y*(.88+.12*Q),U.g*=Y,U.b*=Y*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*X+.15*ot)},Wn=D=>Be.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),U0=Ot(317016),N0=Ot(316716),k0=Ot(317018),V0=new to(A0.geo,t.leaves),Ln=(D,R,X,J,K=1)=>{const ot=(dt,nt,tt,O)=>{T(dt.x,dt.y,dt.z,nt.x,nt.y,nt.z,tt,O,P);const st=P[P.length-1].getAttribute("uv");for(let it=0;it<st.count;it++)st.setX(it,st.getX(it)+2)},B=new rt(0,1,0).projectOnPlane(R).normalize().applyAxisAngle(R,b(J,-1.42,1.42)),U=D.clone().addScaledVector(B,K*b(J,.023,.057)).addScaledVector(R,K*b(J,.026,.043)),Q=K*b(U0,.48,1.06),Y=D.clone().lerp(U,b(U0,.29,.73)).addScaledVector(R,K*b(U0,-.007,.012));ot(D,Y,.0048*Q,.0037*Q),ot(Y,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const dt of[lt,-lt]){const nt=B.clone().applyAxisAngle(R,dt*b(J,.25,1.2)),tt=U.clone().addScaledVector(nt,K*b(J,.022,.052)).addScaledVector(R,K*b(J,.001,.014)),O=dt===lt?U:Y.clone().lerp(U,b(U0,0,1));ot(O,tt,.00275*Q,.0011*Q);const st=nt.applyAxisAngle(R,dt*b(J,-.68,.92)).addScaledVector(R,b(J,.18,.66)).normalize(),it=new rt().crossVectors(st,R).normalize().applyAxisAngle(st,b(J,-.61,.61)),ct=K*b(J,.032,.064);if(ao.makeBasis(it,st,it.clone().cross(st)).scale(ro.set(ct*b(J,.78,1.19),ct,ct)).setPosition(tt),F0.add(ao,S0(tt,J()<.31,J(),X)),U0()<.74){const at=O.clone().lerp(tt,b(U0,.14,.74)),ft=st.clone().applyAxisAngle(R,dt*b(U0,.92,2.46)),vt=at.clone().addScaledVector(ft,K*b(U0,.004,.016));ot(at,vt,.00155*Q,84e-5*Q),it.crossVectors(ft,R).normalize().applyAxisAngle(ft,b(U0,-1,1));const xt=K*b(U0,.026,.056);ao.makeBasis(it,ft,it.clone().cross(ft)).scale(ro.set(xt*b(U0,.79,1.35),xt,xt)).setPosition(vt),F0.add(ao,S0(vt,U0()<.23,U0(),X).multiplyScalar(.83))}}};{const D=A0.geo,R=[0,0,0],X=[-.008,.361,.061],J=[.009,.696,.013],K=[.023,1,-.174],ot=[R,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],K],B=[R,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],K],U=[],Q=[],Y=[];for(const Mt of[ot,B]){const wt=U.length/3;for(const mt of[...Mt,X,J]){const Pt=mt===R||mt===X||mt===J||mt===K;U.push(...mt),Q.push(Pt?2.5:Mt===ot?2:3,mt[1])}const qt=wt+Mt.length;for(const[mt,Pt,St]of[[qt,wt,wt+3],[qt,wt+3,wt+7],[qt,wt+7,qt+1],[qt+1,wt+7,wt+10]])Mt===ot?$0.push(mt,St,Pt):$0.push(mt,Pt,St);const Dt=(mt,Pt,St)=>{Mt===ot?Y.push(mt,St,Pt):Y.push(mt,Pt,St)};for(let mt=wt;mt<qt-1;mt++){const Pt=Mt[mt-wt][1]<.5;Dt(Pt?qt:qt+1,mt,mt+1),Pt&&Mt[mt-wt+1][1]>=.5&&Dt(qt,mt+1,qt+1)}}D.setAttribute("position",new E0(U,3)),D.setAttribute("uv",new E0(Q,2)),D.setIndex(Y),D.computeVertexNormals();const lt=Yt();b0(...pt(Le,-.3,-1.6),...pt(Le,-3.7,-1.6),.74,.68),lt();const[dt,nt]=pt(Le,-.44,-1.79);j.push({x:dt,z:nt,r:.31});const tt=h.mats.length;b0(...pt(Le,-.3,1.6),...pt(Le,-3.7,1.6),1.1,.68),(Ml=w.pop())==null||Ml.dispose();const O=new Qo(2,2,2,32,7,8).toNonIndexed(),st=O.getAttribute("position");for(let Mt=0;Mt<st.count;Mt++){const wt=st.getX(Mt),qt=st.getY(Mt),Dt=st.getZ(Mt),mt=.5+.5*qt,Pt=Be.smoothstep(wt,.76,1),Nt=(.292+.08*Be.smoothstep(mt,.03,.21)+.021*Math.sin(31*wt+7*Dt-6*qt)*Math.cos(15*qt+9*Dt))*(1-.19*mt**7),Rt=(.375-.156*Be.smoothstep(mt,.07,.27))*(1-wt)/2+1.8*(1+wt)+Pt*Nt*Math.sqrt(Math.max(0,1-Dt*Dt)),Ut=1.84-.047*Rt-.074*Dt*Dt+.042*Math.sin(5*Rt+Dt)-.038*Pt,ce=.572+.043*Math.cos(6*Rt+2*Dt)+.066*Pt+.02*Math.sin(17*Rt+3*Dt),le=Be.lerp(ce,Ut,mt),[De,Oe]=pt(Le,-Rt,1.775+p0(Rt)-Dt*Nt+.008*Math.sin(11*Rt+qt));st.setXYZ(Mt,De,le,Oe)}O.computeVertexNormals(),w.push(O);const it=new kn,ct=new rt,at=new rt,ft=new rt,vt=new rt,xt=new rt(0,1,0),bt=Ot(3170024);let Tt=tt;for(let Mt=0;Mt<st.count;Mt+=3){if(it.a.fromBufferAttribute(st,Mt),it.b.fromBufferAttribute(st,Mt+1),it.c.fromBufferAttribute(st,Mt+2),it.getNormal(ct),ct.y<-.6)continue;const wt=-(ct.x*Le.cx+ct.z*Le.cz),qt=-(ct.x*Le.ax+ct.z*Le.az),Dt=Math.max(.28,wt,qt,ct.y*.73),mt=Math.floor(1080*Math.sqrt(I)*Dt*it.getArea()+M0());for(let Pt=0;Pt<mt;Pt++){if(at.lerpVectors(it.a,it.b,M0()).lerp(it.c,1-Math.sqrt(M0())),at.y<.542)continue;const[St,Nt]=we(Le,at.x,at.z),Rt=Nt-p0(-St);if(St>-.32)continue;const Ut=Math.sin(12*St+7*Rt-9*at.y)*Math.cos(14*at.y+7*St)+.46*Math.sin(25*St+18*Rt+13*at.y),ce=M0()<.145+.095*Ut;vt.copy(Math.abs(ct.y)>.95?new rt(1,0,0):xt).cross(ct).normalize().applyAxisAngle(ct,Ut*2.1+b(M0,-1.46,1.46)),ft.copy(vt).addScaledVector(ct,b(M0,.45,1.35)),ft.y+=ce?.68:b(M0,-.89,.07),ft.normalize(),vt.crossVectors(ft,ct).normalize().applyAxisAngle(ft,b(M0,-.58,.58));const le=Math.min(.14,Rt-1.26,2.32-Rt),De=Wn(at),Oe=Math.min((ce?b(M0,.023,.061):b(M0,.038,.1))*(1-.48*De),Math.max(0,le)/1.1,(at.y-.508)/1.1),Ke=new Y0().makeBasis(vt,ft,vt.clone().cross(ft)).scale(new rt(Oe*b(M0,.71,1.32),Oe,Oe*b(M0,.59,1.36))).setPosition(at),Ae=S0(at,ce,M0(),!1,Oe*ft.dot(ct)),Ve=Be.smoothstep(Rt,1.66,2.04)*(1-Math.max(0,ct.y));if(Ae.multiplyScalar((.86+.27*Ut+.19*(at.y-1))*(1-.33*Ve)*(1-.42*De)),wt>.52&&at.y>.65&&at.y<1.58&&k0()<.48+.38*De){const n0=ft.clone().projectOnPlane(ct).normalize(),h0=Math.min(.068,le*.85);for(let c0=0;c0<2;c0++){n0.applyAxisAngle(ct,b(k0,1.76,3.52));const d0=n0.clone().addScaledVector(ct,b(k0,.14,.42)).normalize(),w0=d0.clone().cross(ct).normalize().applyAxisAngle(d0,b(k0,-.66,.66)),j0=h0*b(k0,.54,1);ao.makeBasis(w0,d0,w0.clone().cross(d0)).scale(ro.set(j0*b(k0,.56,.97),j0,j0*.65)).setPosition(at),V0.add(ao,S0(at,!1,k0(),!1).multiplyScalar(b(k0,.31,.73)))}}Tt<h.mats.length?(F0.add(Ke,Ae),h.mats[Tt]=Ke.scale(ro.set(.54,.46,.54)).setPosition(at.clone().addScaledVector(ct,-.013)),h.cols[Tt++]=Ae.multiplyScalar(.36)):A0.add(Ke,Ae),(wt>.66||qt>.66)&&at.y>.71&&at.y<1.48&&St<-.54&&Rt>1.34&&Rt<2.15&&bt()<.027+.16*De&&Ln(at,ct,!1,bt,Math.min(1,(Rt-1.26)/.2,(2.32-Rt)/.2))}}}const Xo=Yt(!0);b0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-Hl),Xo();const zs=Yt();b0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),zs();const l1=Yt();b0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),l1();const Kh=(D,R,X)=>{const{point:J,rise:K,dx:ot,dz:B}=Un[D],{inset:U,depth:Q=.7,height:Y=.9}=vr,lt=X-R,dt=2.31*D,nt=ft=>{const vt=ft+dt;return Y+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+dt)+.024*Math.sin(15.1*vt)+(D>=4?.047:0)},tt=(ft,vt)=>Q*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*ft+dt)+.021*Math.cos(12*ft+3*vt))-.072*vt**6,O=new Qo(lt,1,1,Math.ceil(lt/.14),5,4),st=O.getAttribute("position");for(let ft=0;ft<st.count;ft++){const vt=st.getX(ft)+lt/2+R,xt=st.getY(ft)+.5,bt=st.getZ(ft)*2,Tt=bt>0?tt(vt,xt):Q*.41-.039*xt**5;st.setY(ft,xt*(nt(vt)-.044-.072*bt**4)),st.setZ(ft,bt*Tt)}O.computeVertexNormals(),O.rotateY(-Math.atan2(B,ot));const[it,ct]=J((R+X)/2,U);w.push(O.translate(it,K,ct));const at=Ot(2206e3+D);for(let ft=0;ft<lt*650*I;ft++){const vt=b(at,R,X),xt=at(),bt=xt<.32,Tt=bt?1:b(at,.14,.98),Mt=bt?b(at,-1,1):xt<.86?1:-1,wt=Mt*(Mt>0?tt(vt,Tt):Q*.41-.039*Tt**5),[qt,Dt]=J(vt,U-wt-b(at,-.012,.049)),mt=Tt*(nt(vt)-.072*Mt**4)+b(at,-.032,.021),Pt=.5+.3*Math.sin(3.8*vt+dt)+.2*Math.sin(10.9*vt+dt),St=t0(at,at()<.13+.52*Pt?2:1);St.r*=1.23+.32*Pt,St.g*=.68+.21*Pt,St.multiplyScalar((.54+.68*Tt)*(.68+.69*Pt)),ke(h,qt,K+mt,Dt,at()*6,ft*2.4,at()*6,b(at,.064,.11),St)}};for(const[D,R]of[[Tf,Mh],[vr,Un]]){const X=R===Un,J=Ot(X?22062204:22052204),{inset:K,depth:ot=.7,height:B=.9}=D;for(const U of D.edges){const{solid:Q,len:Y,dx:lt,dz:dt,rise:nt,point:tt}=R[U];for(const[O,st]of Q){const it=O+(X&&U===4?.48:O>0?.12:U===0?.15:-.08),ct=st-(X?U===2?.48:U===8?.84:-.08:st<Y||U===1?.12:U===6?.15:-.08);if(X){Kh(U,it,ct);continue}const[at,ft]=tt((it+ct)/2,K),vt=new Qo(ct-it,B-.075,ot-.12);vt.rotateY(-Math.atan2(dt,lt)),w.push(vt.translate(at,nt+(B-.075)/2,ft));for(let xt=0;xt<(ct-it)*650*I;xt++){const bt=b(J,it,ct),Tt=J(),Mt=B+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),wt=Tt<.38?Mt+b(J,-.036,.02):b(J,.09,Mt),qt=Tt<.38?b(J,-.5,.5):Tt<.82?-.46:.46,[Dt,mt]=tt(bt,K+ot*qt+b(J,-.025,.025)),Pt=t0(J,J()<.22?2:1).multiplyScalar(.64+.52*wt);ke(h,Dt,nt+wt,mt,J()*6,xt*2.4,J()*6,b(J,.052,.092),Pt)}}}}{const D=(wt,qt,Dt)=>{const[mt,Pt]=pt(Le,wt,qt);return new rt(mt,Dt,Pt)},R=(wt,qt,Dt)=>{const mt=new Qn(wt),Pt=Math.max(48,3*Dt),St=[{p:wt[0],radius:qt[0]}];for(let Ae=1;Ae<wt.length;Ae++){const Ve=Math.max(1,Math.ceil(wt[Ae].distanceTo(wt[Ae-1])/.076));for(let n0=1;n0<=Ve;n0++)St.push({p:mt.getPoint((Ae-1+n0/Ve)/(wt.length-1)),radius:Be.lerp(qt[Ae-1],qt[Ae],n0/Ve)})}const Nt=St.length-1,Rt=[],Ut=[],ce=[],le=(qt[0]+qt[qt.length-1])*.5;for(let Ae=0;Ae<=Nt;Ae++){const{p:Ve,radius:n0}=St[Ae],h0=Ae===0||Ae===Nt?0:Math.max(0,Math.min(.008,.22*(Ve.y-St[Ae-1].p.y),.22*(St[Ae+1].p.y-Ve.y)));for(let c0=0;c0<Pt;c0++){const d0=c0*2*Math.PI/Pt,w0=Ve.y+h0*Math.sin(3*d0+Ae*.5),j0=.047*Math.sin(5*d0+w0*1.1)+.034*Math.cos(9*d0-w0*1.2),lo=Math.max(0,Math.sin(16*w0+2*d0))**3,go=12*d0+1.24*Math.sin(4*d0+w0*1.61)+.63*Math.cos(7*d0-w0*2.4),Ko=Be.smoothstep(Math.cos(go),-.22,.95),ea=Math.sin(6*d0+31*w0+1.25*Math.sin(9*d0-w0*4.3)),sr=Math.min(.011,.082*n0)*Ko*(.8+.2*Math.sin(5*d0+3*w0)),ar=n0*(1+j0+.064*lo-.018)-sr-.0035*Math.max(0,ea)**4;if(ce.push(-2+le*Math.cos(d0),le*Math.sin(d0)),Rt.push(Ve.x+ar*Math.cos(d0),w0,Ve.z+ar*Math.sin(d0)),Ae===Nt)continue;const oa=Ae*Pt+c0,os=Ae*Pt+(c0+1)%Pt;Ut.push(oa,oa+Pt,os,os,oa+Pt,os+Pt)}}const De=Nt*Pt,Oe=De+Pt;Rt.push(...wt[0].toArray(),...wt[wt.length-1].toArray());for(let Ae=0;Ae<Pt;Ae++){const Ve=(Ae+1)%Pt;Ut.push(Oe,Ae,Ve,Oe+1,De+Ve,De+Ae)}const Ke=new uo;Ke.setAttribute("position",new E0(Rt,3)),ce.push(-2,0,-2,0),Ke.setAttribute("uv",new E0(ce,2)),Ke.setIndex(Ut),Ke.computeVertexNormals(),M.push(Ke)},X=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),K=D(-5.75,.55,3.5),ot=D(-5.88,.046,4.39),B=D(-5.49,1.26,3.946);R([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),X,J,K],[.202,.177,.161,.146,.142,.123,.109],20),R([J,D(-5.993,.71,3.491),ot],[.086,.072,.054],12),R([X,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),Y=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),dt=D(-7.82,1.97,1.56),nt=D(-7.88,2.49,2.997);R([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),R([U,D(-7.72,2.02,2.72),Y],[.088,.074,.053],12),R([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),R([D(-7.59,1.75,.17),D(-7.77,1.84,.73),dt,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),R([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),R([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),R([U,D(-7.749,2.224,2.215),nt],[.097,.085,.057],12);const tt=[],O=[],st=[],it=[.016,.031,.038,.03,.014,5e-4],ct=it.length-1,at=(ct+1)*3;for(let wt=0;wt<=ct;wt++){const qt=wt/ct,Dt=qt*1.06,mt=it[wt],Pt=Math.sin(Dt)/1.06,St=(1-Math.cos(Dt))/1.06,Nt=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const le of[-1,0,1]){const De=mt*((.84-.61*qt)*Math.abs(le)+le*Nt),Oe=mt*(1-.22*Math.max(0,le*Nt)+.085*le*Math.sin(9.5*qt));tt.push(le*Oe,Pt+De*Math.sin(Dt),St-De*Math.cos(Dt)),O.push(2.5+le*.5,qt)}if(wt===ct)continue;const Rt=wt*3,Ut=Rt+2,ce=at+wt;st.push(Rt,Rt+1,Rt+4,Rt,Rt+4,Rt+3,ce,Ut,Ut+3,ce,Ut+3,ce+1)}for(let wt=0;wt<=ct;wt++){const qt=wt*9+3;tt.push(tt[qt],tt[qt+1],tt[qt+2]),O.push(2.5,wt/ct)}const ft=new uo;ft.setAttribute("position",new E0(tt,3)),ft.setAttribute("uv",new E0(O,2)),ft.setIndex(st),ft.computeVertexNormals();const vt=new to(ft,t.fronds),xt=Ot(31702974),bt=Ot(31690317),Tt=Math.max(.8,I),Mt=(wt,qt,Dt,mt)=>{const Pt=xt()*6.28;Dt=Math.ceil(Dt*(1.22+.26*Tt));for(let St=0;St<Dt;St++){const Nt=St/(Dt-1),Rt=Be.smoothstep(Nt,.45,.83),Ut=Pt+St*2.39996+b(xt,-.095,.095),ce=b(xt,-.19,.19)+.079+1.96*Nt+.63*Rt,le=.18+.82*Be.smoothstep(Nt,.06,.54)-.43*Rt,De=Math.min(1,mt*1.18)*b(xt,.74,1.16),Oe=Be.smoothstep(Nt+b(bt,-.119,.119),.3,.96),Ae=Nt>.94&&xt()<.17?new me(.092,.061,.034):new me(.14,.205,.053).lerp(new me(.03,.045,.026),Oe);Ae.multiplyScalar(b(xt,.57,1.55)*(1-.28*Nt));const Ve=.022*De;Go.lerpVectors(wt,qt,.18*Nt*Nt*De/wt.distanceTo(qt)),Go.x+=Math.sin(Ut)*Ve,Go.z+=Math.cos(Ut)*Ve;let n0=mt*b(xt,.83,1.12)*(1-.25*(1-Nt)**5+.28*Rt);if(Bo.set(ce,Ut,b(xt,-.28,.28),"YXZ"),Jo.setFromEuler(Bo),wt!==dt&&Go.y-n0<2.09&&Rt>.35){const h0=new rt;for(let c0=0;c0<=ct;c0++){h0.fromArray(tt,c0*9+3).multiply(ro.set(De,n0,n0*le)).applyQuaternion(Jo).add(Go);const[d0,w0]=we(Le,h0.x,h0.z);if(d0>-6.64-.75*Math.max(0,w0-2.4)||d0<-8.58||w0<2.05||w0>3.23){n0=Go.y-2.09;break}}}ao.compose(Go,Jo,ro.set(De,n0,n0*le)),vt.add(ao,Ae)}};Mt(K,J,159,1.16),Mt(ot,D(-5.993,.71,3.491),154,1.19),Mt(B,D(-5.638,1.463,3.268),131,1.06),Mt(Q,D(-7.53,2.35,2.49),165,1.17),Mt(Y,D(-7.72,2.02,2.72),148,1.19),Mt(lt,D(-7.86,1.53,2.13),146,1.079),Mt(nt,D(-7.749,2.224,2.215),104,.846),Mt(dt,D(-7.77,1.84,.73),30,.46),n.add(vt.build("north-garden-yucca"))}const tr=[];let Ac=0;{const D=20*Math.PI/180,R=Math.cos(D),X=Math.sin(D),J=gn.find(ot=>ot.id==="pool-link"),K=Math.round(9e3*I);for(let ot=0;ot<K;ot++){const B=b(a,x0.x0+.9,x0.x1-.3),U=b(a,x0.z0+.9,x0.z1-1);if(Zr(B,U))continue;const Q=new me(b(a,.05,.1),b(a,.12,.2),b(a,.025,.045)),Y=b(a,-.35,.35),lt=a()*6.3,dt=b(a,-.3,.3),nt=b(a,.06,.11);if(G5(B,U))continue;const tt=B+169.65,O=U-18.1;if(Math.abs(R*tt-X*O)<.59+.06&&Math.abs(X*tt+R*O)<.42+.06)continue;const st=Be.smoothstep(Math.hypot(B+169,U-20),1.6,3.4),[it,ct]=we(Le,B,U),at=Be.smoothstep(Math.max(it+6.4,-it-10.7,ct-15.9,1.7-ct),0,1.7),ft=nt*Math.min(.36+.64*st,.13+.87*at);Ac++,!(ys(J,B,U).d<J.hw+.36+.7*ft)&&(tr.push(Ac),ke(i,B,0,U,Y,lt,dt,ft,Q))}}for(const D of Il.trees.slice(1)){const[R,X]=D.point;T(R,0,X,R,D.trunk+.54,X,.065,.04),W(R,D.trunk+D.crownHeight/2,X,D.crown/2,960,1,d,.076),j.push({x:R,z:X,r:.15})}for(const D of Ls.cypresses)Te(D.at[0],D.at[1],D.height);for(const D of ya.planters){const R=D.id===Ls.lamp.bed?Yt(!0):void 0,X=(D.o[0]+D.o[1])/2;b0(...pt(wo,D.s[0],X),...pt(wo,D.s[1],X),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[K,ot]=pt(wo,J,X),B=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=b(Bt,1.14,1.38);W(K,B?U-.075:U,ot,B?.159:.245,126,0,d,.068,{col:()=>new me(.85,.15,.025),frac:.12,sc:g,size:.044})}R==null||R()}{const D=Ot(23302358),R=Ot(23302367),X=new Qo(2,2,2,32,10,4).toNonIndexed(),J=X.getAttribute("position");for(let Mt=0;Mt<J.count;Mt++){const wt=J.getX(Mt),qt=J.getY(Mt),Dt=J.getZ(Mt),mt=1-Be.smoothstep(wt,-1,-.72),Pt=Be.smoothstep(qt,.38,1),St=3.51+1.64*wt+mt*.07*Dt*Dt-.035*(1-mt)*Pt,Rt=.097+(1.28-.94*mt+.042*Math.cos(6*St+Dt)+.026*Math.sin(15*St)-.042*Dt*Dt-.097)*(.5+.5*qt),Ut=Be.smoothstep(Rt,.16,.39),ce=.012*Math.sin(11*St+5*qt),le=-1.125+.072*Dt+Ut*(.041-.014*Pt+ce+Dt*(.047-.021*Pt-.021*mt)),[De,Oe]=pt(wo,St,le);J.setXYZ(Mt,De,Rt,Oe)}X.computeVertexNormals(),w.push(X);const K=new kn,ot=new rt,B=new rt;for(let Mt=0;Mt<J.count;Mt+=3){K.setFromAttributeAndIndices(J,Mt,Mt+1,Mt+2),K.getNormal(ot);const wt=ot.x*wo.cx+ot.z*wo.cz,qt=Math.max(wt,Math.abs(ot.x*wo.ax+ot.z*wo.az),ot.y,0),Dt=Math.floor(K.getArea()*qt*2130*Math.sqrt(I)+D());for(let mt=0;mt<Dt;mt++){B.lerpVectors(K.a,K.b,D()).lerp(K.c,1-Math.sqrt(D()));const[,Pt]=we(wo,B.x,B.z),St=Math.min(b(D,.052,.085),.87*(Pt+1.222),.87*(B.y-.153));if(St<.036)continue;const Nt=t0(D,D()<.24?2:0).multiplyScalar(b(D,.86,1.53)+.32*B.y);if(ke(h,B.x,B.y,B.z,b(D,.34,2.57),D()*6.28,D()*6.28,St,Nt),B.y>1.13&&wt>.2&&R()<.012)for(let Rt=0;Rt<4;Rt++)ke(g,B.x,B.y,B.z,R()*6,Rt*2.4,R()*6,.036,new me(.87,.081,.018))}}const U=Ot(23302196),Q=Ls.lamp,Y=f.geo.getAttribute("position");for(const[Mt,wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Dt=0;Dt<46;Dt++){const[mt,Pt]=pt(wo,Mt+b(U,-.036,.036),wt+b(U,-.018,.018)),St=b(U,.54,1.18)*qt;Bo.set(-b(U,.16,1.08),2.4*Dt,b(U,-.3,.3),"YXZ"),ao.compose(Go.set(mt,.104,Pt),Jo.setFromEuler(Bo),ro.setScalar(St));let Nt=!0;for(let Rt=0;Rt<Y.count;Rt++){B.fromBufferAttribute(Y,Rt).applyMatrix4(ao);const[Ut,ce]=we(wo,B.x,B.z),le=.094*St*Math.abs(Y.getY(Rt));if(ce-le<-1.239||ce+le>-.856||Math.hypot(Ut-Q.s,ce-Q.o)<.096+le||B.y-le<.168&&(Ut-le<.982||ce-le<-1.218||ce+le>-1.032)){Nt=!1;break}}Nt&&f.add(ao,t0(U,2).multiplyScalar(b(U,.71,1.85)))}const lt=Ot(2265067);for(let Mt=0;Mt<24;Mt++){const[wt,qt]=pt(wo,1.143+b(lt,-.012,.012),-1.541+b(lt,-.012,.012)),Dt=b(lt,.19,1.03);ke(f,wt,-.001,qt,-Dt,.55+b(lt,-.23,.305),b(lt,-.09,.09),b(lt,.073,.114)+.033*Dt,t0(lt,2).multiplyScalar(b(lt,.82,1.68)))}const dt=(Mt,wt,qt)=>{const[Dt,mt]=pt(wo,Mt,wt);return new rt(Dt,qt,mt)},nt=Ot(22872330),tt=new rt,O=(Mt,wt,qt,Dt)=>T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,qt,Dt),st=[1.848,-1.073,1.288];let it=dt(1.88,-1.146,.096);for(const[Mt,wt,qt,Dt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...st,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const mt=dt(Mt,wt,qt);O(it,mt,.015,.011),it=mt;for(let Pt=0;Pt<4;Pt++){const St=Mt-Dt*(1-.45*Pt),Nt=Pt===0?-.963:b(nt,-1.09,-.976),Rt=dt(St,Nt,qt+b(nt,-.075,.156));O(mt,Rt,.007,.003);for(let Ut=0;Ut<Math.round(48*I);Ut++)tt.lerpVectors(mt,Rt,nt()),ke(d,tt.x,tt.y,tt.z,nt()*3,2.4*Ut,nt()*6,b(nt,.038,.081),t0(nt).multiplyScalar(b(nt,.92,1.64)));if(Pt===0&&(qt<.4||qt>1.2))for(let Ut=0;Ut<9;Ut++)tt.lerpVectors(mt,Rt,b(nt,.7,1)),ke(g,tt.x,tt.y,tt.z,2.4*Ut,nt()*6,nt()*6,b(nt,.023,.043),new me(.92,b(nt,.035,.14),.012))}}const ct=Ot(22872358),at=(Mt,wt,qt,Dt=1)=>{const mt=new rt,Pt=new rt,St=new rt,Nt=new rt,Rt=new rt,Ut=new Y0;let ce=ct()*Math.PI;for(const[le,De,Oe]of wt){const Ke=dt(le,De,Oe);O(Mt,Ke,qt,.76*qt),qt*=.76,mt.subVectors(Ke,Mt).normalize();const Ae=.011/(I*Mt.distanceTo(Ke));for(let Ve=Ae*ct();Ve<1;Ve+=Ae*b(ct,.49,1.69)){tt.lerpVectors(Mt,Ke,Ve),ce+=b(ct,.88,2.18),Pt.set(0,1,0),Math.abs(mt.y)>.93&&Pt.set(1,0,0),Pt.cross(mt).normalize().applyAxisAngle(mt,ce);const n0=Dt*b(ct,.039,.067)*(.83+Math.min(.25,55*qt));for(const h0 of[-1,1]){St.copy(Pt).multiplyScalar(h0).applyAxisAngle(mt,b(ct,-.35,.35)),St.addScaledVector(mt,b(ct,.16,.85)),St.y+=b(ct,-.24,.42),St.normalize(),Nt.crossVectors(St,mt).normalize().applyAxisAngle(St,b(ct,-.89,.89)),Ut.makeBasis(Nt,St,Rt.crossVectors(Nt,St)),Ut.scale(Rt.setScalar(n0*b(ct,.72,1.07))).setPosition(tt);const c0=t0(ct,ct()<.3?2:0).multiplyScalar(b(ct,.79,1.53));d.add(Ut,c0)}}Mt=Ke}return Mt},ft=at(dt(...st),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=at(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=at(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);at(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),at(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=at(dt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Tt=at(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);at(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),at(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),at(Tt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),at(Tt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),at(Tt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),at(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),at(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of rc){const[R,X,J,K]=D;for(let ot=0;ot<3800*I;ot++){const B=a(),U=a(),Q=st=>(1-U)*(R[st]+(X[st]-R[st])*B)+U*(K[st]+(J[st]-K[st])*B),Y=Q(0),lt=Q(1),dt=b(a,-.38,.38),nt=a()*6.28,tt=b(a,.035,.076),O=t0(a,2);Math.hypot(Y+154.68,lt-61.42)<.445||ke(i,Y,.098,lt,dt,nt,0,tt,O)}}{const D=Ot(23422539);for(let R=0;R<3;R++){const X=R*2.4;for(let J=0;J<5;J++){const K=X+b(D,-.35,.39),ot=.094+.016*J+b(D,-.007,.007),B=new zn(1,0);B.scale(b(D,.013,.027),b(D,.007,.014),b(D,.021,.043)),B.rotateY(K+b(D,-.82,.82)),B.translate(qe+ot*Math.sin(K),.095,ve+ot*Math.cos(K)),x.push(B)}}for(let R=0;R<37;R++){const X=D()*Math.PI*2,J=b(D,.137,.257),K=qe+J*Math.sin(X),ot=ve+J*Math.cos(X),B=D()<.39,U=Math.floor(b(D,3,8));for(let Q=0;Q<U;Q++){const Y=B?new me(.29,.19,.058):t0(D,2),lt=b(D,.022,.047);Bo.set(b(D,.43,1.26),X+Q*2.4,b(D,-.21,.21),"YXZ"),Go.set(K+b(D,-.009,.009),.097,ot+b(D,-.009,.009)),ro.set(lt*b(D,1.55,2.65),lt,lt),i.add(ao.compose(Go,Jo.setFromEuler(Bo),ro),Y.multiplyScalar(b(D,.61,1.32)))}}}for(const D of[-1,1]){const[R,X]=pt(J0,-1.55,D*1.34);for(let ot=0;ot<24;ot++)ke(p,R,y0+.08,X,-b(Bt,.14,.83),ot*2.4,0,b(Bt,.65,1.42),t0(Bt,0));const[J,K]=pt(J0,rn-1.65,D*.83);u.obox(J,K,1,0,.013,.013,2.82,3.46),W(J,2.78,K,.36,325,1,d,.075);for(let ot=0;ot<6;ot++){const B=ot*2.39;for(let U=0;U<11;U++)ke(d,J+Math.cos(B)*.22,2.73-U*.05,K+Math.sin(B)*.22,2.1,B+U,0,.135,t0(Bt,0))}}_e(-122.57,81.95,7.1),Pe(-138.07,82.45,4.3,2.2,!0),Pe(-142.07,86.45,5.7,3.4,!1),Pe(-139.07,98.45,5.5,2.6,!1);for(const[D,R]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])de(D,R,2.6);b0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const R=D/32,X=-138.39+R*3.68,J=90.36+R*8.22;W(X,b(Bt,1.27,1.48),J,b(Bt,.21,.32),90,1,d,.085,{col:()=>new me(.71,.024,.04),frac:.085,sc:g,size:.057})}b0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,d,.08,{col:()=>new me(.71,.024,.04),frac:.09,sc:g,size:.055});const Jh=Yt();b0(-135.95,83.3,-125,82.1,1.15,.65),b0(-124.9,82.1,-118.3,83.5,1.14,.69),Jh(),b0(-118.2,86.22,-117.1,93.57,1.04,.85);const Qh=Yt();b0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Qh();for(const[D,R]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])de(D,R,2.38);const td=Yt();Pe(-112.4,84.9,5.7,3.3,!1),_e(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),td();const yn=Ot(23612202);for(const D of[-1,1]){const R=(B,U,Q)=>{const[Y,lt]=pt(ze,So.a0+B,D*U);return[Y,He+Q,lt]},X=R(.58,1.18,0),J=R(.26,1.09,1.19),K=R(.205,.99,2.28);T(...X,...J,.031,.019),T(...J,...K,.019,.013);const ot=D>0?6:3;for(let B=0;B<ot;B++){const U=.24+.77*B/(ot-1),Q=D>0&&(B===2||B===4||B===5),Y=R(.095,U+.08,2.47+yn()*.055),lt=R(-.21,U,Q?2.74+yn()*.26:2.45+yn()*.12);T(...K,...Y,.01,.007),T(...Y,...lt,.007,.004);const dt=R(-.25,U-.08,lt[1]-He-.16);T(...lt,...dt,.004,.002);for(const[nt,tt]of[[Y,lt],[lt,dt]])for(let O=0;O<29*I;O++){const st=yn(),it=nt[0]+st*(tt[0]-nt[0]),ct=nt[1]+st*(tt[1]-nt[1]),at=nt[2]+st*(tt[2]-nt[2]);ke(d,it,ct,at,yn()*3,O*2.4,yn()*6,b(yn,.064,.125),t0(yn,1).multiplyScalar(b(yn,.78,1.68))),Q&&O%4===0&&ke(m,it,ct,at,yn()*6,yn()*6,yn()*6,.078,Wo(yn))}}}const Zs=Ot(2361),h1=(D,R,X=.065)=>{const[J,K]=pt(ze,So.a1-X,D);return[J,He+R,K]},pl=h1(-.74,.65),ul=h1(-.49,1.06);T(...h1(-1.09,0,.2),...pl,.026,.018),T(...pl,...ul,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const R=h1(D*.78-.13,b(Zs,1.43,1.89)),X=h1(D,b(Zs,1.94,2.24),.1);T(...ul,...R,.008,.005),T(...R,...X,.005,.002);for(let J=0;J<42*I;J++){const K=Zs(),ot=R[0]+K*(X[0]-R[0]),B=R[1]+K*(X[1]-R[1]),U=R[2]+K*(X[2]-R[2]);ke(d,ot,B,U,Zs()*3,J*2.4,Zs()*6,b(Zs,.055,.098),t0(Zs,1))}}const Sa=(D,R,X,J,K,ot,B)=>{const U=R<0||D<0,Q=U?.138:.385,Y=Ot(B),lt=new zn(1,3),dt=lt.getAttribute("position"),nt=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),tt=Q+K*.42;for(let it=0;it<dt.count;it++){const ct=dt.getX(it),at=dt.getY(it),ft=dt.getZ(it),vt=Math.sin(8*ct+4*at+12*ft+B),xt=R+J*nt(ft),[bt,Tt]=pt(ie,-D+X*nt(ct)+.0101*xt,xt);dt.setXYZ(it,bt,tt+K*nt(at)*(.58+.045*vt),Tt)}lt.computeVertexNormals(),w.push(lt);const O=new rt,st=new rt;for(let it=0;it<ot*I;it++){const ct=3*Math.floor(Y()*dt.count/3);if(O.fromBufferAttribute(dt,ct).lerp(st.fromBufferAttribute(dt,ct+1),Y()),O.lerp(st.fromBufferAttribute(dt,ct+2),1-Math.sqrt(Y())),O.y<(U?.198:Q+.004))continue;const at=Be.smoothstep(O.y,tt,Q+K),ft=t0(Y,1).multiplyScalar(b(Y,.65,1.28)+.46*at);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*at,ke(h,O.x,O.y,O.z,b(Y,.25,1.82),it*2.4,Y()*6.28,b(Y,.036,U?.063:.074),ft)}};Sa(1.128,-1.347,.162,.382,.235,2950,28001),Sa(1.38,-1.128,.205,.161,.224,1820,28002),Sa(1.17,1.27,.16,.22,.13,400,29671),Sa(1.46,1.55,.21,.18,.16,460,29672),Sa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[R,X,J,K]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Sa(-1.15,R,J,X,K,610,21970+D);const es=Ot(2197),Ks=Ot(2799),Js=[],Qs=(D,R,X)=>{const[J,K]=pt(ie,D+.0101*R,R);return new rt(J,X,K)},er=(D,R,X)=>{T(D.x,D.y,D.z,R.x,R.y,R.z,X?.005:.009,.002,X?M:Js);const J=new rt,K=Math.round((X?16:24)*I);for(let ot=0;ot<K;ot++){J.lerpVectors(D,R,.09+.91*(ot+1)/K);const B=X?b(Ks,.22,1.44):b(Ks,1.32,2.68),U=X?b(Ks,.031,.068):b(Ks,.075,.148),Q=t0(Ks,1).multiplyScalar(b(Ks,.54,1.26));X?Q.multiply(new me(1.74,1.11,1.44)):Q.multiply(new me(1.48,1.23,1.06)),ke(X?h:d,J.x,J.y,J.z,B,2.4*ot,Ks()*6.28,U,Q)}};for(let D=0;D<28;D++){const R=-1.53+D*.112,X=Qs(1.15,R,.115),J=Qs(b(es,1.1,1.19),R,b(es,.19,.28));T(X.x,X.y,X.z,J.x,J.y,J.z,.014,.009);for(let K=0;K<6;K++){const ot=Qs(b(es,1.01,1.3),R+b(es,-.096,.096),b(es,.34,.43)+.027*Math.cos(D*.45));er(J,ot,!0)}}const Pa=D=>Ct(D.map(([R,X,J,K])=>{const ot=Qs(R,X,J),[B,U]=we(ze,ot.x,ot.z);return[B,U,J,K]}),Js),ed=[Pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const d1=Ot(21972799);for(const[D,R]of ed.entries()){const X=D===0?11:31;for(let J=0;J<X;J++){const K=R.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(X-1)),[ot,B]=we(ie,K.x,K.z),U=Qs(b(es,1.38,1.66),B+b(es,-.13,.13),K.y+b(es,-.33,.26));er(K,U,!1);const Q=K.clone().lerp(U,.64);er(Q,Qs(ot-.0101*B-.12,B+b(es,-.16,.16),U.y+.14),!1);const Y=2+Math.floor(4*d1());for(let lt=0;lt<Y;lt++){const dt=K.clone().lerp(U,b(d1,.22,.98)),nt=Qs(b(d1,1.26,1.62),B+b(d1,-.12,.12),dt.y+b(d1,-.23,.09));er(dt,nt,!1)}}}{const D=Rr.walls.find(tt=>tt.id===Ls.sign.wall),[R,X]=D.points,J=a0(R,[X[0]-R[0],X[1]-R[1]]),K=(tt,O,st)=>{const[it,ct]=pt(J,tt,-D.thickness/2-st);return new rt(it,O,ct)},ot=Ot(23422286),B=Ot(22862342),U=(tt,O,st,it,ct)=>{T(tt.x,tt.y,tt.z,O.x,O.y,O.z,st,it);const at=new rt;for(let ft=0;ft<Math.round(ct*I);ft++){at.lerpVectors(tt,O,ot());const vt=t0(ot,1).multiplyScalar(b(ot,.85,1.72));ke(d,at.x,at.y,at.z,b(ot,.44,2.62),ft*2.4,b(ot,-.8,.8),b(ot,.041,.083),vt)}},Q=K(1.76,.064,.29),Y=K(1.65,.52,.139),lt=K(1.71,.93,.115),dt=K(1.44,1.34,.136);U(Q,Y,.026,.019,8),U(Y,lt,.019,.014,16),U(lt,dt,.014,.009,25);const nt=[[dt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[dt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[tt,O]of nt){let st=tt;for(const[it,[ct,at]]of O.entries()){const ft=K(ct,at,b(ot,.11,.195));U(st,ft,.009-.0014*it,.006-.001*it,it===0?19:10);const vt=K(ct+.04,at+b(ot,-.07,.054),b(ot,.2,.26));U(ft,vt,.003,.001,12);const xt=at>1?5:3;for(let bt=0;bt<xt;bt++){const Tt=st.clone().lerp(ft,(bt+.5)/xt),[Mt]=we(J,Tt.x,Tt.z),wt=K(Mt+b(B,-.035,.075),Math.min(1.51,Tt.y+b(B,-.108,.072)),b(B,.206,.312));U(Tt,wt,.003,.001,29)}st=ft}}for(let tt=0;tt<52;tt++){const O=K(b(ot,1.42,1.95),.07,b(ot,.255,.36)),st=K(b(ot,1.16,2.17),b(ot,.24,.56),b(ot,.15,.56));U(O,st,.007,.002,23)}}{const D=Ot(228719),R=Ot(228759),X=new zn(1,2),J=X.getAttribute("position"),K=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.65);for(let tt=0;tt<J.count;tt++){const O=K(J.getX(tt)),st=K(J.getY(tt)),it=K(J.getZ(tt)),[ct,at]=pt(et,-1.014+.29*O,-.952+.052*it),ft=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(tt,ct,.052+(.5+.5*st)*(ft-.052),at)}X.computeVertexNormals(),w.push(X);for(const[tt,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let st=0;st<9;st++){const[it,ct]=pt(et,tt+b(D,-.021,.021),b(D,-.974,-.935)),at=st%3-1,[ft,vt]=pt(et,tt+b(D,-.038,.043),-.948+at*.047+b(D,-.013,.013)),xt=O+b(D,-.032,.023)-.022*Math.abs(at);T(it,0,ct,ft,xt,vt,.003,.001);for(let bt=0;bt<3;bt++)ke(d,ft,xt,vt,b(D,.46,1.37),st*1.84+bt*2.14,b(D,-.49,.49),b(D,.029,.048),t0(D,2))}const ot=new kn,B=new rt,U=new rt,Q=new rt,Y=new rt,lt=new rt,dt=new Y0,nt=Ot(228764);for(let tt=0;tt<J.count;tt+=3){ot.setFromAttributeAndIndices(J,tt,tt+1,tt+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,st=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-st,.87*U.y),ct=Math.floor(5400*Math.sqrt(I)*ot.getArea()*it+R());for(let at=0;at<ct;at++){B.lerpVectors(ot.a,ot.b,R()).lerp(ot.c,1-Math.sqrt(R()));const ft=B.y<.177;if(ft&&(B.y<.074||O<.15))continue;const vt=ft?nt:R;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,vt()*6.28).addScaledVector(U,b(vt,.29,.96)).normalize(),Y.crossVectors(Q,U).normalize().applyAxisAngle(Q,b(vt,-.64,.64)),dt.makeBasis(Y,Q,lt.crossVectors(Y,Q));const[xt,bt]=we(et,B.x,B.z),Tt=Math.min(b(vt,.037,.059),.88*(xt+1.356),.88*(-.818-bt)),Mt=t0(vt,2).multiplyScalar(b(vt,.65,1.31)+.48*Be.smoothstep(B.y,.21,.39));Mt.r*=1.23,Mt.b*=.63,d.add(dt.scale(lt.setScalar(Tt)).setPosition(B),Mt)}}}{const D=Ot(23582367),R=Ot(21962245),X=(O,st,it)=>{const[ct,at]=pt(et,O,st);return new rt(ct,it,at)},J=O=>{Ct(O.map(([at,ft,vt,xt])=>{const[bt,Tt]=we(ze,...pt(et,at,ft));return[bt,Tt,vt,xt]}),Js);const[st,it,ct]=O[O.length-1];return X(st,it,ct)},K=(O,st,it,ct)=>T(O.x,O.y,O.z,st.x,st.y,st.z,it,ct,Js);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[U,-1.66,.69,3.2],[B,-1.99,.59,3.3]],Y=new rt;for(const[O,st,it,ct]of Q){const at=X(st,it,ct);K(O,at,b(D,.009,.015),.006);for(let ft=0;ft<12;ft++){const vt=ft*2.4+b(D,-.44,.44),xt=b(D,.072,.213),bt=O.clone().lerp(at,b(D,.26,.98)),Tt=ct+b(D,-.12,.186),Mt=Math.max(Math.min(Tt,bt.y)<2.98?.444:.22,it+xt*Math.cos(vt)),wt=X(st+xt*Math.sin(vt),Mt,Tt);K(bt,wt,.004,.002);const qt=Be.smoothstep(Tt,2.68,3.49),Dt=Math.round(42*I);for(let mt=0;mt<Dt;mt++){const Pt=Math.sqrt((mt+R())/Dt);Y.lerpVectors(bt,wt,Pt);const St=qt*Pt,Nt=t0(R,R()<.39+.61*St?2:1).multiplyScalar(b(R,.73,1.48)+St*1.17);Nt.r*=1.05+.51*St,ke(d,Y.x,Y.y,Y.z,b(R,.38,2.65)-.29*St,vt+2.4*mt,R()*6.28,b(R,.05,.091),Nt)}}}const lt=X(-1.64,.36,3.124),dt=X(-1.48,-.05,3.018),nt=X(-1.454,-.247,2.862);K(U,lt,.014,.011),K(lt,dt,.011,.009),K(dt,nt,.009,.008);const tt=Ot(21962248);for(const[O,st,it,ct]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const at=X(O,st,it);K(nt,at,.007,.004);for(let ft=0;ft<7;ft++){const vt=2.4*ft,xt=nt.clone().lerp(at,b(tt,.31,.98)),bt=X(O+ct*Math.cos(vt),st+.038*Math.sin(vt),it+b(tt,-.107,.073));K(xt,bt,.003,.0015);const Tt=Math.round(34*I);for(let Mt=0;Mt<Tt;Mt++){Y.lerpVectors(xt,bt,Math.sqrt((Mt+tt())/Tt));const wt=t0(tt,tt()<.39?2:1).multiplyScalar(b(tt,.73,1.48));ke(d,Y.x,Y.y,Y.z,b(tt,.87,2.73),vt+Mt*2.4,tt()*6.28,b(tt,.043,.079),wt)}}}}{const D=Ot(21962287),R=Ot(22872197),X=(nt,tt,O)=>{const[st,it]=pt(et,nt,-O);return new rt(st,tt,it)},J=(nt,tt,O,st)=>T(nt.x,nt.y,nt.z,tt.x,tt.y,tt.z,O,st),K=X(1.13,.31,.34),ot=X(1.19,1.39,.27),B=X(1.04,1.67,.236),U=X(.82,2.08,.268);J(K,ot,.032,.022),J(ot,B,.022,.016),J(B,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[nt,tt]of Q){let O=nt;for(const[st,[it,ct]]of tt.entries()){const at=X(it,ct,b(D,.295,.359));J(O,at,.011-.0015*st,.009-.0014*st);const ft=ct>2.3?10:4;for(let vt=0;vt<ft;vt++){const xt=O.clone().lerp(at,(vt+.5)/ft),bt=X(it+b(D,-.018,.098),ct+b(D,Math.abs(it)<.46?-.01:-.075,.132),b(D,.326,.459));J(xt,bt,.004,.0018);const Tt=new rt;for(let wt=0;wt<Math.round(9*I);wt++)Tt.lerpVectors(xt,bt,R()),ke(d,Tt.x,Tt.y,Tt.z,b(R,.42,2.41),wt*2.4,R()*6.28,b(R,.048,.103),t0(R,1));if(vt%4===0)continue;const Mt=Wo(R);for(let wt=0;wt<Math.round(13*I);wt++)Tt.lerpVectors(xt,bt,b(R,.42,1)),ke(m,Tt.x,Tt.y,Tt.z,R()*6,R()*6,R()*6,b(R,.027,.059),Mt.clone().multiplyScalar(b(R,.65,1.34)))}O=at}}const Y=Ot(228741),lt=Ot(219641),dt=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[nt,tt]of dt){let O=nt;for(const[st,it]of tt){const ct=X(st,it,b(Y,.355,.452));J(O,ct,O===nt?.016:.01,.007);for(let at=0;at<8;at++){const ft=O.clone().lerp(ct,(at+.5)/8),[vt]=we(et,ft.x,ft.z),xt=b(Y,-.132,.205),bt=X(vt+b(Y,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,ft.y+xt),b(Y,.367,.592));J(ft,bt,.004,.0015);const Tt=new rt;for(let Mt=0;Mt<Math.round(24*I);Mt++)Tt.lerpVectors(ft,bt,lt()),ke(d,Tt.x,Tt.y,Tt.z,b(lt,.32,2.7),Mt*2.4,lt()*6,b(lt,.046,.091),t0(lt).multiplyScalar(b(lt,.86,1.72)));if(Y()<.17)for(let Mt=0;Mt<6;Mt++)Tt.lerpVectors(ft,bt,b(lt,.7,1)),ke(m,Tt.x,Tt.y,Tt.z,lt()*6,lt()*6,lt()*6,b(lt,.026,.051),Wo(lt))}O=ct}}}{const D=Ot(22872196),R=new zn(1,7),X=R.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<X.count;O++){const st=X.getX(O),it=X.getY(O),ct=X.getZ(O),at=.014*Math.sin(13*st+9*ct+8*it),ft=J(it),vt=.068*Math.sin(5*st+1.7*ct)+.044*Math.cos(8*ct-3*st),xt=.86+.545*ft+(.5+.5*ft)*vt,bt=Be.smoothstep(ft,-.96,-.08),Tt=Be.smoothstep(xt,.427,.62),Mt=Tt*Be.smoothstep(st,-.14,.75),wt=1.145+.125*bt+J(st)*(.47+.111*bt+at-.055*ft*ft)+Mt*(.269-.062*ft+.026*Math.cos(8*ct+4*it)),qt=-.56-.04*bt+J(ct)*(.291+.024*bt+at-.052*ft*ft)-Tt*(.042+.029*Math.max(0,-ct))-.026*Mt,[Dt,mt]=pt(et,wt,qt);X.setXYZ(O,Dt,xt,mt)}R.computeVertexNormals(),w.push(R);const K=new rt,ot=new rt,B=O=>{const st=3*Math.floor(O()*X.count/3);K.fromBufferAttribute(X,st).lerp(ot.fromBufferAttribute(X,st+1),O()),K.lerp(ot.fromBufferAttribute(X,st+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*I);O++){if(B(D),K.y<.522)continue;const st=Be.smoothstep(K.y,.34,1.4),it=t0(D,2).multiplyScalar(b(D,.75,1.46)+st*.69);ke(d,K.x,K.y,K.z,b(D,.12,2.36),O*2.4,D()*6.28,b(D,.052,.082),it)}const U=Ot(22872143);for(let O=0;O<38;O++){const st=.783+.835*(O+U())/38,it=.303*Be.smoothstep(st,1.4,1.61),[ct,at]=pt(et,st,b(U,-.909,-.849)),[ft,vt]=pt(et,st+it+b(U,-.07,.117),b(U,-.995,-.944)),xt=b(U,.524,.736),bt=.471;T(ct,.349,at,ct,bt,at,.006,.004),T(ct,bt,at,ft,xt,vt,.004,.002);for(let Tt=0;Tt<Math.round(37*I);Tt++){const Mt=U(),wt=t0(U,U()<.44?2:0).multiplyScalar(b(U,.82,1.51));ke(h,ct+Mt*(ft-ct),bt+Mt*(xt-bt),at+Mt*(vt-at),b(U,.31,2.24),Tt*2.4,U()*6,Math.min(.82*(bt+Mt*(xt-bt)-.425),b(U,.043,.079)),wt)}}const Q=Ot(25402196),Y=Ot(21962286);for(let O=0;O<340;O++){B(Y);const[st,it]=we(et,K.x,K.z);if(K.y<.76||st>.89||it>-.51)continue;const[ct,at]=pt(et,Math.max(.592,st-b(Y,.08,.175)),it-.066),ft=K.y+b(Y,-.018,.131);T(K.x,K.y,K.z,ct,ft,at,.005,.002);for(let vt=0;vt<Math.round(15*I);vt++){const xt=Y();ke(h,K.x+(ct-K.x)*xt,K.y+(ft-K.y)*xt,K.z+(at-K.z)*xt,b(Y,.27,2.1),vt*2.4,Y()*6,b(Y,.045,.073),t0(Y,2))}if(O%2)for(let vt=0;vt<5;vt++)ke(h,ct,ft,at,Y()*6,vt*2.4,Y()*6,b(Y,.023,.045),t0(Q,2))}const lt=Ot(21962327);for(let O=0;O<192;O++){B(lt);const[st,it]=we(et,K.x,K.z);if(K.y<.55||it>-.77&&K.y<1.25)continue;const[ct,at]=pt(et,st+b(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),ft=K.y+b(lt,.012,.061);T(K.x,K.y,K.z,ct,ft,at,.004,.002);const vt=3+Math.floor(lt()*4),xt=it<-.83&&st>.89&&ft>.77&&ft<1.24&&(st>1.58||O%2===0),bt=Math.abs(st-.85)<.035&&ft>1.3&&ft<1.4&&it>-.86&&it<-.68||Math.abs(st-1.71)<.08&&ft>1.37&&it>-.8&&it<-.71;for(let Tt=0;Tt<vt;Tt++){const Mt=b(lt,.68,1.25),wt=xt?new me(.49*Mt,.63*Mt,.99*Mt):t0(Q,2).multiplyScalar(Mt);bt&&wt.setRGB(.42*Mt,.56*Mt,.95*Mt),ke(xt?g:h,ct,ft,at,b(lt,.15,2.45),Tt*2.4+O,lt()*6.28,b(lt,.021,.044),wt)}}const dt=Ot(22872146),nt=new Bd,tt=new kn;nt.direction.set(et.cx,0,et.cz);for(const[O,st]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,ct]=pt(et,O+b(dt,-.036,.051),-1.12);nt.origin.set(it,st-.052,ct);let at=1/0;for(let bt=0;bt<X.count;bt+=3)tt.setFromAttributeAndIndices(X,bt,bt+1,bt+2),nt.intersectTriangle(tt.a,tt.b,tt.c,!1,ot)&&(at=Math.min(at,ot.distanceTo(nt.origin)));if(!Number.isFinite(at))continue;nt.at(at,K);const[ft,vt]=pt(et,O,b(dt,-1.026,-1.011));T(K.x,K.y,K.z,ft,st,vt,.0038,.002);for(let bt=0;bt<8;bt++){const Tt=(bt+dt())*.096,Mt=t0(dt,2).multiplyScalar(b(dt,.83,1.38));ke(h,K.x+Tt*(ft-K.x),K.y+Tt*(st-K.y),K.z+Tt*(vt-K.z),b(dt,.33,2.18),bt*2.4,dt()*6,b(dt,.029,.046),Mt)}const xt=4+Math.floor(4*dt());for(let bt=0;bt<xt;bt++){const Tt=2.4*bt,Mt=.025*Math.sqrt(bt/xt),[wt,qt]=pt(et,O+Mt*Math.cos(Tt),-1.036),Dt=st+Mt*Math.sin(Tt);T(ft,st,vt,wt,Dt,qt,.0016,.001);const mt=b(dt,.89,1.38);ke(g,wt,Dt,qt,b(dt,.69,1.84),b(dt,-.43,1.44),Tt,b(dt,.016,.027),new me(.46*mt,.61*mt,1.04*mt))}}}{const D=et,R=Ot(21962287),X=Ot(2287591),J=new zn(1,4),K=J.getAttribute("position"),ot=st=>Math.sign(st)*Math.pow(Math.abs(st),.66);for(let st=0;st<K.count;st++){const it=K.getX(st),ct=K.getY(st),at=K.getZ(st),ft=.018*Math.sin(7*it+9*at+5*ct),vt=1-.24*Be.smoothstep(ct,-.36,.91),[xt,bt]=pt(D,-1-.035*ct+ot(it)*(.251+ft)*vt,-.43+ot(at)*(.134+ft)*vt);K.setXYZ(st,xt,.815+ot(ct)*(.462+ft)-.044*it+.028*at,bt)}J.computeVertexNormals(),w.push(J);const B=J.getAttribute("normal"),U=new rt,Q=new rt,Y=new rt,lt=new rt,dt=new rt,nt=new rt,tt=new Y0,O=new kn;for(let st=0;st<K.count;st+=3){O.setFromAttributeAndIndices(K,st,st+1,st+2),Y.fromBufferAttribute(B,st);const it=-Y.x*D.cx-Y.z*D.cz,ct=.18+.82*Be.smoothstep(it,-.45,.68),at=Math.floor(O.getArea()*ct*2950*Math.sqrt(I)+R());for(let ft=0;ft<at;ft++){if(U.lerpVectors(O.a,O.b,R()).lerp(O.c,1-Math.sqrt(R())),U.y<.458)continue;lt.set(0,1,0),Math.abs(Y.y)>.94&&lt.set(1,0,0),lt.cross(Y).normalize().applyAxisAngle(Y,R()*Math.PI);const vt=Be.smoothstep(U.y+b(R,-.108,.108),.68,1.32),xt=Be.smoothstep(.55*Y.y+.36*it+b(X,-.42,.42),-.25,.93),bt=t0(R,2).multiplyScalar(b(R,.58,1.12)+.72*xt+.19*vt);bt.r*=1.08+.34*xt,bt.b*=.61,U.y>1.17&&R()<.1&&bt.setRGB(.37,.13,.036);for(const Tt of[-1,1]){dt.copy(lt).multiplyScalar(Tt).applyAxisAngle(Y,b(X,-.51,.51)).addScaledVector(Y,b(R,.26,1.08)),dt.y+=b(R,-.27,.31)+.54*vt,dt.normalize(),nt.crossVectors(dt,Y).normalize().applyAxisAngle(dt,b(R,-.78,.78)),tt.makeBasis(nt,dt,Q.crossVectors(nt,dt));const Mt=b(R,.03,.051+.007*vt)*(.93+.18*xt)*Be.smoothstep(U.y,.39,.49);tt.scale(Q.set(Mt*b(X,.68,1.05),Mt,Mt)).setPosition(U),h.add(tt,bt.clone().multiplyScalar(b(R,.64,1.26)))}}}}b0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const D of Yp)b0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,R],radius:X,height:J}of Zp){const K=Math.max(2,Math.round((J-X)/(X*.4)));for(let ot=0;ot<K;ot++)W(D,X*.8+(J-X*1.65)*ot/(K-1),R,X*(.88+.12*Math.sin(Math.PI*(ot+.6)/K)),230,0,d,.085);j.push({x:D,z:R,r:X*.8})}for(const D of Xp)D.pollard?Pe(...D.at,D.height,D.crown,!0):We(...D.at,D.height,D.crown,D.lean);const Zo=Ot(2680);for(const D of hu){const R=new Qn(D.path.map(K=>new rt(...K)));for(let K=0;K<12;K++){const ot=R.getPoint(K/12),B=R.getPoint((K+1)/12);T(ot.x,ot.y,ot.z,B.x,B.y,B.z,.03-K*.0018,.0282-K*.0018)}const[X,J]=D.out;for(let K=0;K<D.leaves*I;K++){const ot=Math.pow(Zo(),.75),B=R.getPoint(ot),U=Zo()*Math.PI*2,Q=D.spread*Math.sqrt(Zo())*(.65+.35*Math.sin(ot*23)),Y=Math.cos(U)*Q,lt=Zo()*Math.min(.42,D.spread*.7),dt=B.x-J*Y+X*lt,nt=B.y+Math.sin(U)*Q,tt=B.z+X*Y+J*lt;nt<.55||(Zo()<D.pink?ke(m,dt,nt,tt,Zo()*6,Zo()*6,Zo()*6,b(Zo,.05,.08),Wo(Zo)):ke(d,dt,nt,tt,Zo()*6,Zo()*6,Zo()*6,b(Zo,.1,.16),t0(Zo)))}}{const D=Ot(220654),R=Ot(220454),X=(U,Q,Y)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,Y,Y*.5),Q),J=new rt,K=(U,Q,Y=!1,lt=1)=>{X(U,Q,.004);const dt=R()*Math.PI*2,nt=Math.ceil(5*Math.sqrt(I));for(let tt=0;tt<nt;tt++){J.lerpVectors(U,Q,(tt+.55)/nt);for(let O=0;O<3;O++){const st=t0(R,2).multiplyScalar(lt*b(R,.86,1.48));st.r*=1.18,ke(d,J.x,J.y,J.z,b(R,.51,1.83),dt+2.094*O+1.04*tt,b(R,-.54,.54),b(R,.075,.138),st)}}if(Y){const tt=new me(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),ke(g,J.x,J.y,J.z,b(R,.4,1.6),dt+2.4*O,.18,b(R,.023,.035),tt.clone().multiplyScalar(b(R,.81,1.25)))}},{inset:ot,height:B=.9}=vr;for(const U of vr.edges){const{len:Q,point:Y}=Un[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let dt=U===4?.7:.25;dt<lt;dt+=b(D,.12,.28)){const[nt,tt]=Y(dt,ot+b(D,-.16,.16)),O=new rt(nt,Po+B-.17,tt),st=U===6?Q-dt:U===7?dt:2,it=.27+.73*Be.smoothstep(st,.17,.98),ct=(U===2&&dt>.52?.26:.15)*D(),at=X(O,O.clone().add(new rt(.03,(.16+ct)*it,.01)),.009);for(let ft=0;ft<6;ft++){const vt=ft*2.4+dt,xt=ft%2===0,bt=xt?O.clone().lerp(at,.26+.1*ft):at,Tt=bt.clone().add(new rt(.13*Math.cos(vt),(b(D,.04,.19)+(xt?.06:0))*it,.13*Math.sin(vt)));K(bt,Tt,!1,xt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,Y]=U.at,lt=U.scale,dt=new rt(Q,Po-.02,Y);for(let nt=0;nt<11;nt++){const tt=nt*2.4,O=lt*b(D,.06,.36),st=X(dt,new rt(Q+O*Math.cos(tt),Po+lt*b(D,.89,1.33),Y+O*Math.sin(tt)),.017);q(st.x,st.y,st.z,.16*lt,1.15);for(let it=0;it<12;it++){const ct=tt+it*2.4,at=lt*b(D,.09,.27),ft=st.clone().add(new rt(at*Math.cos(ct),lt*b(D,.05,.3),at*Math.sin(ct)));K(st,ft,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:Y}=Un[U],lt=Ot(220600+U),dt=(nt,tt,O)=>{const[st,it]=Q(U===2?Y-nt:nt,ot+tt);return new rt(st,Po+O,it)};for(let nt=0;nt<15;nt++){const tt=nt*2.4,O=.2+.046*nt,st=X(dt(.62,0,O-.09),dt(.5,.14*Math.sin(tt),O+.052),.008);for(let it=0;it<6;it++){const ct=O+b(lt,.08,.23);K(st,dt(b(lt,.43,.55),b(lt,-.21,.21),ct))}}}}{const D=Ot(22060409),R=Ot(22060410),X=(wt,qt,Dt,mt)=>{const[Pt,St]=Un[wt].point(qt,Dt);return new rt(Pt,Po+mt,St)},J=(wt,qt,Dt)=>(T(wt.x,wt.y,wt.z,qt.x,qt.y,qt.z,Dt,Dt*.65),qt),K=new me(.75,.031,.038),ot=new me(.51,.57,.96),B=(wt,qt,Dt,mt,Pt)=>{J(wt,qt,.0045);const St=Math.ceil(5*Math.sqrt(I)),Nt=new rt,Rt=t0(R,R()<.55?2:1).multiplyScalar(b(R,.79,1.46));Rt.r*=1.31,Rt.g*=.77;for(let Ut=0;Ut<St;Ut++){Nt.lerpVectors(wt,qt,(Ut+.7)/St);for(const ce of[-1,1])ke(h,Nt.x,Nt.y,Nt.z,mt+b(R,-.46,.46),Dt+ce*b(R,.31,1.22),b(R,-.55,.55),b(R,.068,.099),Rt.clone().multiplyScalar(b(R,.83,1.32)));Pt&&Ut>=St-3&&ke(g,Nt.x,Nt.y,Nt.z,b(R,.64,1.66),Dt+b(R,-1.3,1.3),Ut*1.4,b(R,.025,.046),Pt)}};for(const[wt,qt,Dt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:mt,dz:Pt}=Un[wt],St=Math.atan2(-Pt,mt),Nt=X(wt,qt,.43,b(D,.27,.51)),Rt=J(Nt,X(wt,qt,.075,b(D,.213,.285)),.011),Ut=b(D,-.074,.074),ce=J(Rt,X(wt,qt+Ut,-.104,.182),.008);for(const le of[-1,0,1]){const De=qt+Ut+le*b(D,.062,.126),Oe=.06+Dt+(le===0?0:b(D,.015,.074));B(ce,X(wt,De,-.15,Oe),St+le*.75,b(D,1.43,2.46)+(.075-Dt)*4)}}const U=mo.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[Q,Y]=U.at,lt=Ot(22061125),dt=new rt(Q,Po-.02,Y);for(let wt=0;wt<11;wt++){const qt=wt*2.4,Dt=b(lt,.1,.355),mt=b(lt,1.31,1.87),Pt=(Ut,ce)=>new rt(Q+Ut*Math.cos(qt),Po+ce,Y+Ut*Math.sin(qt)),St=J(dt,Pt(Dt*.45,.79),.023),Nt=J(St,Pt(Dt,mt-.3),.015),Rt=J(Nt,Pt(Dt*.91,mt),.009);for(let Ut=0;Ut<12;Ut++){const ce=Nt.clone().lerp(Rt,Ut/11),le=qt+Ut*2.4,De=b(lt,.1,.207),Oe=ce.clone().add(new rt(De*Math.cos(le),b(lt,.033,.208),De*Math.sin(le)));B(ce,Oe,Math.PI/2-le,b(lt,.46,1.53),Ut>5&&lt()<.26?K:void 0)}}const nt=Un[16],tt=Math.atan2(nt.dz,-nt.dx),O=(wt,qt,Dt=.32)=>X(16,nt.len+wt,Dt,qt);let st=O(.37,-.02);const it=Ot(22060438);for(let wt=1;wt<=11;wt++){const qt=1.91*(wt+b(it,-.23,.16))/11,Dt=st;st=J(Dt,O(.37+.063*Math.sin(wt*1.6),qt),.026-.0014*wt);for(let mt=0;mt<5;mt++){const Pt=(wt*5+mt)*2.4,St=b(it,.68,1),Nt=Dt.clone().lerp(st,b(it,.08,.97)),Rt=.37+.215*St*Math.cos(Pt),Ut=.39+.133*St*Math.sin(Pt),ce=Math.min(1.95,Nt.y-Po+b(it,.06,.26)),le=O(Rt,ce,Ut);B(Nt,le,tt+Pt,.81);for(const De of[-1,1]){const Oe=O(Rt+De*b(it,.036,.084),Math.min(2.04,ce+b(it,-.075,.174)),Ut+b(it,-.035,.047));B(le,Oe,tt+Pt+De*.83,b(it,.48,1.88),wt>3&&it()<.44?ot:void 0)}}}for(let wt=1;wt<=9;wt++){const qt=.37-.16*wt;st=J(st,O(qt,2.025+.024*Math.sin(wt)),.011);for(let Dt=0;Dt<5;Dt++){const mt=O(qt+b(D,-.11,.08),b(D,1.78,2.04),b(D,.285,.47));B(st,mt,tt+b(D,-1.51,1.51),2.16,D()<.24?ot:void 0)}}const ct=Ot(22060960),at=Ot(22060961),ft=O(.54,-.025,.59),vt=new me(.93,.92,.92);for(const[wt,qt,Dt,mt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Pt=J(ft,O(wt,qt,Dt),.012+.018*mt);q(Pt.x,Pt.y,Pt.z,mt*.72,1.23);const St=b(ct,-.087,.085);for(let Nt=0;Nt<17;Nt++){const Rt=Nt*2.4+qt*7,Ut=b(ct,-.6,1),ce=mt*Math.sqrt(1-Ut*Ut)*b(ct,1.04,1.38),le=O(wt+ce*Math.cos(Rt)+St*Ut,qt+mt*Ut*1.38,Dt+ce*Math.sin(Rt)),De=qt>.36&&ct()<(qt>1?.64:.29);if(B(Pt,le,tt+Rt,b(ct,.48,1.54),De?ct()<.35?vt:ot:void 0),De&&Ut>-.35){const Oe=le.clone().sub(Pt).normalize(),Ke=at()<.42?4:2;for(let Ae=0;Ae<Ke;Ae++){const Ve=Rt+Ae*2.4,n0=le.clone().addScaledVector(Oe,b(at,.024,.041));n0.x+=.021*Math.cos(Ve),n0.z+=.021*Math.sin(Ve),n0.y+=b(at,-.012,.012),J(le,n0,.0018),ke(g,n0.x,n0.y,n0.z,b(at,.62,1.63),Ve,b(at,-.55,.55),b(at,.028,.042),at()<.49?vt:ot)}}}}const xt=Ot(22040670);for(const{joint:wt,side:qt,node:Dt}of Ge){const mt=wt.y>3.81,Pt=wt.y<2.87,St=qt<0?.024:-.114,Nt=J(wt,Dt(St,wt.y+.063,.28),.013);if(mt||Pt){const Rt=J(Nt,Dt(.16,wt.y+.034,.47),.009),Ut=mt?.134:.107;q(Rt.x,Rt.y,Rt.z,Ut,.92);for(let ce=0;ce<19;ce++){const le=ce*2.4,De=Dt(.21+.162*Math.cos(le),wt.y+b(xt,-.034,.144),.52+.172*Math.sin(le));B(Rt,De,le,b(xt,.5,1.79))}}for(let Rt=0;Rt<12;Rt++){const Ut=b(xt,-.052,.207),ce=mt||Pt?b(xt,.064,.42):St+b(xt,-.032,.022),le=Dt(ce,wt.y+Ut,b(xt,.35,.62));J(Nt,le,.005);const De=Math.ceil(8*Math.sqrt(I)),Oe=(mt||wt.y>3.46||Pt)&&xt()<(mt?.72:.28),Ke=Rt*2.4;for(let Ae=0;Ae<De;Ae++){const Ve=Nt.clone().lerp(le,(Ae+.72)/De);ke(h,Ve.x,Ve.y,Ve.z,b(R,.48,1.91),Ke+2.4*Ae,b(R,-.63,.63),b(R,.058,.088),t0(R,1)),Ae%2===0&&ke(h,Ve.x,Ve.y,Ve.z,b(R,.9,2.19),Ke+2.4*Ae+Math.PI,b(R,-.55,.55),b(R,.059,.087),t0(R,2)),Oe&&Ae>=De-3&&ke(m,Ve.x,Ve.y,Ve.z,R()*6,Ke+2.4*Ae,R()*6,b(R,.04,.059),Wo(R))}}}const bt=Ot(22060755),Tt=X(0,.47,.48,-.025),Mt=J(Tt,X(0,.38,.44,.31),.024);for(const[wt,qt,Dt,mt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const Pt=J(Mt,X(0,Math.max(.09,wt*.82),.22,Math.max(.3,Dt*.83)),.014),St=J(Pt,X(0,wt,qt,.27+Math.max(0,Dt*.66)),.009),Nt=J(St,X(0,wt,qt,Dt),.007);for(let Rt=0;Rt<12;Rt++){const Ut=Rt<4?Pt.clone().lerp(St,(Rt+1)/4):St.clone().lerp(Nt,(Rt-3)/8),ce=Rt*2.4+wt*3,le=b(bt,.086,.164),De=Ut.clone().add(new rt(le*Math.cos(ce),b(bt,-.095,.17),le*Math.sin(ce)));if(De.y<Po+.17&&(qt<0?De.x=Math.max(De.x,X(0,wt,-.085,0).x):De.z=Math.max(De.z,X(0,-.09,qt,0).z)),B(Ut,De,ce,b(bt,.46,2.43)),bt()<mt){const Oe=Wo(bt);for(let Ke=0;Ke<5;Ke++){const Ae=Ut.clone().lerp(De,.6+.1*Ke);ke(m,Ae.x,Ae.y,Ae.z,bt()*6,Ke*2.4,bt()*6,b(bt,.038,.064),Oe)}}}}}const Ic=new Fr(1,1,2,6),_c=Ic.getAttribute("position");for(let D=0;D<_c.count;D++){const R=Math.floor(D/3)/6,X=_c.getX(D)*(.54+.65*Math.sin(Math.PI*R))*(1-.98*R**5);_c.setXYZ(D,X,R,-.19*R*R+.018*Math.abs(X))}Ic.computeVertexNormals();{const D=Ot(29742363),R=Ot(22012972),X=(it,ct,at)=>{const[ft,vt]=pt(Le,it,ct);return new rt(ft,at,vt)},J=(it,ct)=>it+ct>2.45&&it-ct<4.27||it+ct>6.31&&it-ct<8.11,K=new rt,ot=Math.round(6+7*I);for(const it of ec){const ct=it>6?.713:it<3?.69:.644;for(const at of[-.3,0,.3]){const ft=it+at,vt=J(ft,.32)?.968:1.015,xt=X(ft,vt,.316),bt=X(ft,vt,b(D,.363,.384)),Tt=X(ft+b(D,-.033,.033),vt,b(D,.495,.527));T(xt.x,xt.y,xt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Tt.x,Tt.y,Tt.z,.012,.007);const Mt=b(D,.83,1.27),wt=ct+b(D,-.018,.023)+(ft>7.59?.084:0);for(const[qt,Dt,mt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[wt,.975,2]]){const Pt=qt<.48?bt:Tt;for(const St of[-.154,-.052,.052,.154]){const Nt=ft+St+b(D,-.022,.022),Rt=X(Nt,Dt+b(D,-.014,.014),qt+b(D,-1,1)*(mt?.031:.008));T(Pt.x,Pt.y,Pt.z,Rt.x,Rt.y,Rt.z,.0045,.0017);const Ut=R()*Math.PI*2;for(let ce=0;ce<ot;ce++){K.lerpVectors(Pt,Rt,b(R,.59,1));const[le,De]=we(Le,K.x,K.z),Ke=J(le,.17)?Dt>1.1?.498-K.y:1.111-De:1.34-De,Ae=.89*Math.min(De-.797,Ke),Ve=b(R,.095,.133)*Math.pow(.5/I,.27),n0=t0(R,2).multiplyScalar(Mt*(.77+.21*mt)*b(R,.78,1.33));n0.r*=1.27;const h0=mt?b(R,.61,1.98)-.14*mt:b(R,.62,1.69);ke(h,K.x,K.y,K.z,h0,Ut+ce*2.4,b(R,-.44,.44),Math.min(Ve,Ae,(K.y-.322)*(mt?2.35:4.45)),n0)}}}}}const B=(it,ct,at,ft,vt)=>{const xt=X(ct,at,ft);return T(it.x,it.y,it.z,xt.x,xt.y,xt.z,vt,vt*.72),xt},U=Ot(31722974),Q=Ot(31712363),Y=(it,ct,at,ft,vt)=>{const xt=B(it,ct,at,ft,.014);for(let bt=0;bt<10;bt++){const Tt=it.clone().lerp(xt,b(U,.44,1)),[Mt,wt]=we(Le,Tt.x,Tt.z),qt=bt*2.4+b(U,-.4,.4),Dt=B(Tt,Mt+Math.cos(qt)*vt,Be.clamp(wt+Math.sin(qt)*.096,.948,J(Mt,.32)?.961:1.159),Tt.y+b(U,-.09,.155),.004),mt=Dt.y>1.41&&Q()<.33,Pt=b(Q,.109,.151)*(mt?.82:1),St=b(Q,.69,1.22),Nt=7+Math.round(2*I);for(let Rt=0;Rt<Nt;Rt++){const Ut=qt+(Rt+b(Q,-.17,.17))*Math.PI*2/Nt,ce=mt?t0(Q,2).multiplyScalar(1.63):new me(.039,.095,.058);ce.multiplyScalar(St*b(Q,.78,1.25));const le=b(Q,1.05,2.07)-(mt?.54:0);ke(p,Dt.x,Dt.y,Dt.z,le,Ut,b(Q,-.19,.19),Pt*b(Q,.81,1),ce)}}},lt=B(X(5.773,1.144,.316),5.773,1.144,.64,.047),dt=B(lt,6.045,.942,.918,.037),nt=B(dt,5.893,1.104,1.18,.028),tt=B(nt,5.985,1.077,1.57,.022),O=B(dt,6.264,.96,1.21,.025),st=B(O,6.372,.951,1.568,.019);Y(lt,5.59,1.079,.844,.134),Y(dt,5.648,1.04,.939,.121),Y(nt,5.664,1.096,1.369,.134),Y(tt,5.728,1.109,1.765,.134),Y(tt,6.111,1.026,1.685,.143),Y(st,6.243,.954,1.831,.132),Y(st,6.521,.958,1.725,.135),Y(O,6.495,.948,1.324,.127),Y(O,6.124,1.022,1.323,.141)}ne();const or=Rh.find(D=>D.id==="o13");j.push({x:or.x,z:or.z,r:.3});const[od,nd]=we(Le,or.x+cc[0],or.z+cc[1]),ml=(D,R)=>Math.hypot(D+od,R-nd)-.28,Ec=(D,R)=>D-6.46-.75*Math.max(0,R-2.4);(()=>{const D=Ot(3170755),R=Ot(3170756),X=(Q,Y,lt)=>{const[dt,nt]=pt(Le,-Q,Y);return new rt(dt,lt,nt)},J=(Q,Y,lt)=>(T(Q.x,Q.y,Q.z,Y.x,Y.y,Y.z,lt,lt*.43),Y),K=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],ot=Ot(3170180),B=Ot(3169075),U=new rt;for(const[Q,Y,lt]of K){const dt=Y>2.2,nt=J(X(Q,Y,-.009),X(Q,Y,lt*.21),.008),tt=D()*Math.PI*2,O=D()>.45,st=(it,ct)=>Math.min(ct-1.185-.038*it,Ec(it,ct)*.8,ml(it,ct),3.36-ct,8.78-it,dt?ct-2.09:Math.hypot(7.28-it,Math.max(0,1.66-ct))-.255);for(let it=0;it<12;it++){const ct=tt+it*2.4,at=b(B,.145,.224),ft=Q+Math.cos(ct)*at,vt=Y+Math.sin(ct)*at;if(st(ft,vt)<.044)continue;const xt=J(nt,X(.38*Q+.62*ft,.38*Y+.62*vt,lt*b(B,.28,.56)),.005),bt=J(xt,X(ft,vt,b(B,.016,.082)),.003),Tt=Math.ceil(12*Math.sqrt(I));for(let Mt=0;Mt<Tt;Mt++){U.lerpVectors(xt,bt,(Mt+B())/Tt);const[wt,qt]=we(Le,U.x,U.z),Dt=Math.min(.85*st(-wt,qt),U.y+.024,b(B,.072,.127));if(Dt<.023)continue;const mt=t0(B,2).multiplyScalar(b(B,.36,.73));mt.g*=.79,ke(p,U.x,U.y,U.z,b(B,.75,2.61),ct+Mt*2.4,B()-.5,Dt,mt)}}for(let it=0;it<10;it++){const ct=tt+it*2.4,at=Q<7&&Y<1.68&&it%3===1,ft=b(D,.128,.215)+(at?.058:0),vt=Q+ft*Math.cos(ct),xt=Math.max(6.53,dt?vt:Math.min(at?7.012:6.964,vt)),bt=Math.max(dt?2.17:1.221+.038*xt,Y+ft*Math.sin(ct));if(ml(xt,bt)<.087||Ec(xt,bt)<.095)continue;const Tt=it%3!==0,Mt=lt*b(D,Tt?.84:.34,Tt?1.09:.71)+(Tt?.031:0),wt=J(nt,X(xt,bt,Mt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(nt,wt,b(R,.19,Tt?.93:.99));const[Dt,mt]=we(Le,U.x,U.z),Pt=Math.min(st(-Dt,mt),U.y);if(Pt<=.018)continue;const St=t0(R,1).multiplyScalar(b(R,.81,1.54));St.r*=1.61,St.g*=.81,St.b*=1.22,ke(p,U.x,U.y,U.z,b(R,.51,2.13),ct+qt*2.4,b(R,-.65,.65),Math.min(.86*Pt,b(R,.082,.143)),St)}if(R()<(Tt?O?.97:.82:.45)){const qt=(O?new me(1.35,.238,1.34):new me(.89,.104,.91)).multiplyScalar(b(R,.78,1.04)),Dt=b(R,.024,.037);ke(g,wt.x,wt.y,wt.z,b(R,.12,.66),ct,b(R,-.46,.46),Dt,qt.clone().multiplyScalar(.31));for(let mt=0;mt<4;mt++){const Pt=ct+1.57*mt,St=Dt*.44,Nt=Be.smoothstep(Math.cos(Pt+3*xt-2*bt),.12,.92),Rt=qt.clone().lerp(new me(1.92,.94,1.72),.86*Nt);ke(g,wt.x+St*Math.sin(Pt),wt.y+.011,wt.z+St*Math.cos(Pt),b(ot,.41,1.19),Pt,.25,Dt*.66,Rt.multiplyScalar(b(ot,.76,1.35)))}(at||it%4===1)&&ot()>.29&&(U.lerpVectors(nt,wt,b(ot,.68,.83)),ke(g,U.x,U.y,U.z,b(ot,.21,.73),ct,.35,b(ot,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Ot(31692207);for(const[R,X,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[K,ot]=pt(Le,-R,X);T(K,-.018,ot,K,.11,ot,.083,.062);for(let B=0;B<33;B++){const U=B/32,Q=U*1.42+b(D,.12,.24),Y=B*2.4,lt=Le.cx*Math.sin(Y)+Le.cz*Math.cos(Y),dt=-Le.ax*Math.sin(Y)-Le.az*Math.cos(Y),nt=Math.min(lt<0?(X-2.13)/-lt:1,dt<.75*Math.max(lt,0)?Ec(R,X)/(.75*Math.max(lt,0)-dt):1),tt=Math.min(J*b(D,.81,1.06),nt*.81);Bo.set(Q,Y,b(D,-.24,.24),"YXZ"),ao.compose(Go.set(K,.104-.06*U,ot),Jo.setFromEuler(Bo),ro.set(tt*1.94,tt,tt));const O=new me(.126,.227,.181).lerp(new me(.095,.12,.048),U**3);f.add(ao,O.multiplyScalar(b(D,.68,1.34)))}}}const gl=new to(A0.geo,t.leaves),vl=new to(A0.geo,t.leaves),wl=new to(Ku(),t.bracts,!1),nr=new to(new zn(1),t.bracts,!1),sd=(D,R,X,J)=>{const K=new En().setFromEuler(new Cr(R,X,0,"YXZ")),ot=D.x*11+D.z*7,B=(U,Q,Y,lt,dt,nt,tt,O,st)=>{Go.set(Q,Y,lt).multiplyScalar(J).applyQuaternion(K).add(D),Jo.setFromAxisAngle(ro.set(0,1,0),dt).premultiply(K),U.add(ao.compose(Go,Jo,ro.set(nt,tt,O).multiplyScalar(J)),st)};B(g,0,.11,0,ot,.29,.2,.29,new me(.187,.004,.018));for(let U=0;U<5;U++){const Q=ot+U*Math.PI*2/5,Y=Math.sin(3*Q);B(wl,0,0,0,Q,.953+.047*Y,.95+.21*Math.cos(Q),.98+.063*Y,new me(.8,.017,.032).multiplyScalar(.93+.21*Y))}B(nr,0,.016,0,0,.143,.097,.143,new me(.18,.003,.012)),B(nr,0,.397,0,0,.046,.47,.046,new me(.97,.12,.043));for(let U=0;U<12;U++){const Q=ot+U*2.4;B(nr,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new me(1.26,.13,.034):new me(1.42,.77,.088))}};for(const[D,R]of Cu.entries()){const X=G?.8:I,J=Ot(31692017+D),K=Pt=>.29+.71*Be.smoothstep(Pt,.55,1.13),ot=Ot(31692207+D),B=Ot(22073169+D),U=Ot(31691701+D),Q=Ot(3169123+D),Y=new rt,lt=new rt,dt=new rt,nt=R.map(([Pt,St])=>new W0(Pt,St)),tt=nt.slice(1).map((Pt,St)=>Pt.clone().sub(nt[St]).normalize()),O=nt.map((Pt,St)=>{const Nt=tt[Math.max(St-1,0)],Rt=tt[Math.min(St,tt.length-1)],Ut=1/(1+Nt.dot(Rt));return new W0(-Nt.y-Rt.y,Nt.x+Rt.x).multiplyScalar(Ut)}),st=[{p:nt[0],offset:O[0],s:0}];let it=0;for(let Pt=0;Pt<tt.length;Pt++){const St=nt[Pt].distanceTo(nt[Pt+1]),Nt=Math.ceil(St/.094);for(let Rt=1;Rt<=Nt;Rt++)st.push({p:nt[Pt].clone().lerp(nt[Pt+1],Rt/Nt),offset:O[Pt].clone().lerp(O[Pt+1],Rt/Nt),s:it+St*Rt/Nt});it+=St}const ct=Ot(31690344+D),at=Array.from({length:Math.ceil(it/.54)+2},()=>ct()),ft=st.map(({s:Pt})=>{const St=Pt/.54,Nt=Math.floor(St),Rt=Be.lerp(at[Nt],at[Nt+1],Be.smoothstep(St-Nt,0,1));return{open:Rt,height:.491+Rt**3*(D?.104:.152)+b(ct,-.014,.024),lean:b(ct,-.025,.025)}}),vt=Ot(31690917+D),xt=Ot(31690918+D),bt=(Pt,St,Nt,Rt)=>T(Pt.x,Pt.y,Pt.z,St.x,St.y,St.z,Nt,Rt,P);for(let Pt=1;Pt<st.length;Pt+=2+Math.floor(3*vt())){const{p:St,offset:Nt,s:Rt}=st[Pt],Ut=Nt.clone().normalize(),ce=(Ve,n0,h0)=>{const c0=Be.clamp(Ve,-Rt-.038,it-Rt+.038);return new rt(St.x+c0*Ut.y+n0*Ut.x,h0,St.y-c0*Ut.x+n0*Ut.y)},le=ce(0,b(vt,-.072,.072),.442),De=ce(b(vt,-.057,.057),b(vt,-.082,.082),b(vt,.5,.6)),Oe=b(vt,.025,.041);bt(le,De,Oe,Oe*.84);const{open:Ke,height:Ae}=ft[Pt];for(let Ve=0;Ve<5;Ve++){const n0=Ve*2.4+Rt+b(vt,-.52,.52),h0=Math.sin(n0),c0=Math.cos(n0),d0=ce(h0*.146,c0*.138,b(vt,.558,.711)),w0=ce(h0*.251,c0*.164,b(vt,.946,1.075));bt(De,d0,Oe*.53,.011),bt(d0,w0,.011,.006);const j0=ce(h0*.32-c0*.091,c0*.22+h0*.063,Math.max(.539,Ae+b(xt,-.04,.226)));bt(d0,j0,.009,.004);for(let lo=0;lo<2;lo++){const go=d0.clone().lerp(j0,b(xt,.48,1)),Ko=b(xt,.155,.262)*(lo===0||c0>0?1:-1),ea=h0*.287+b(xt,-.19,.18),sr=ce(ea,Ko,Math.max(.515,j0.y+b(xt,-.166,.123)));if(bt(go,sr,.005,.002),xt()<Ke*.37)continue;const ar=Math.ceil((16-5*Ke)*Math.sqrt(X));for(let oa=0;oa<ar;oa++){const os=go.clone().lerp(sr,b(xt,.29,1)),cd=Math.min(os.y-.468,b(xt,.061,.103)),id=b(xt,.48,2.79),ld=xt()-.5,kl=t0(xt,2).multiplyScalar(b(xt,.18,.47)).lerp(new me(.036,.039,.027),.41);if(G){const hd=-(Ut.x*Le.ax+Ut.y*Le.az)*Ko;if(J()>(hd>.02?1:.61))continue;kl.multiplyScalar(K(os.y))}ke(h,os.x,os.y,os.z,id,n0+oa*2.4,ld,cd,kl)}}}}const Tt=new Qo(2,2,2,st.length-1,8,8).toNonIndexed(),Mt=Tt.getAttribute("position"),wt=new Float32Array(Mt.count);for(let Pt=0;Pt<Mt.count;Pt++){const St=Math.round((Mt.getX(Pt)+1)*.5*(st.length-1)),{p:Nt,offset:Rt,s:Ut}=st[St],ce=.5*(Mt.getY(Pt)+1),le=Mt.getZ(Pt),De=Math.min(Ut,it-Ut);wt[Pt]=De;const Oe=1-Be.smoothstep(De,0,.32),Ke=Be.smoothstep(ce,0,.28),{height:Ae,lean:Ve,open:n0}=ft[St],h0=Ae+.042*le*le+le*(Ve+.034*n0),c0=.134+Ve*(1-ce)+Ke*(.109+.015*Math.sin(8*Ut+2*le)+.012*Math.sin(25*Ut+9*ce)-.029*ce**7),d0=c0*Math.sqrt(Math.max(0,1-le*le))*Oe,w0=(D===0&&Ut<it*.5?.098:.153)*(1-Be.smoothstep(De,0,.68)),j0=Ut<it*.5?w0-d0:d0-w0,lo=Ut<it*.5?tt[0]:tt[tt.length-1],go=1.382+.031*Math.sin(3.42*Ut+D)+.022*Math.cos(10*Ut+le)-.054*le**6-.046*Oe;Mt.setXYZ(Pt,Nt.x+lo.x*j0+Rt.x*le*c0,h0+(go-h0)*ce,Nt.y+lo.y*j0+Rt.y*le*c0)}Tt.computeVertexNormals(),w.push(Tt);const qt=new kn,Dt=new rt,mt=new rt;for(let Pt=0;Pt<Mt.count;Pt+=3){qt.setFromAttributeAndIndices(Mt,Pt,Pt+1,Pt+2),qt.getNormal(Dt);const St=-(Dt.x*Le.ax+Dt.z*Le.az),Nt=St>.63&&Math.abs(Dt.y)<.69&&Math.min(wt[Pt],wt[Pt+1],wt[Pt+2])>.28,Rt=Math.floor(qt.getArea()*(Dt.y<-.6||St<-.33?154:694)*X+ot());for(let Ut=0;Ut<Rt;Ut++){mt.lerpVectors(qt.a,qt.b,ot()).lerp(qt.c,1-Math.sqrt(ot()));const ce=.5+.3*Math.sin(4*mt.x+6*mt.z)+.2*Math.cos(10*mt.z+7*mt.x),le=Math.sin(14*mt.x+7*mt.z-13*mt.y),De=ot()<.067+.12*ce+.163*Math.max(0,Dt.y),Oe=S0(mt,De,ot(),!0),Ke=Nt?Wn(mt):0;Oe.multiplyScalar((.27+.47*mt.y)*(.52+.86*ce)*(.92+.15*le)*(1-.44*Ke));const Ae=Nt?Math.cos(8*mt.x-10*mt.z+5*mt.y)*Math.sin(14*mt.y+6*mt.z):0,Ve=(De?.84:1.79)+.44*le+b(ot,-.61,.61)+Ae*.45,n0=Math.atan2(Dt.x,Dt.z)+.78*le+b(ot,-.89,.89),h0=Math.min(mt.y-.47,(De?b(ot,.028,.066):b(ot,.039,.087))*(1-.39*Ke)),c0=b(ot,-.93,.93);if(G&&Oe.multiplyScalar(K(mt.y)),(!G||De||St>.43||Dt.y>.46||J()<.36)&&ke(St>.43||De?A0:h,mt.x,mt.y,mt.z,Ve,n0,c0,h0,Oe),Nt&&mt.y>.604&&mt.y<1.34){mt.y>.68&&mt.y<1.23&&Q()<.048+.19*Ke&&Ln(mt,Dt,!0,Q);const d0=U()<.5?-1:1,w0=U()<.41?2:1;for(let j0=0;j0<w0;j0++){const lo=d0*(j0?-1:1)*b(U,1.08,2.77);Y.set(0,1,0).projectOnPlane(Dt).normalize().applyAxisAngle(Dt,lo).addScaledVector(Dt,b(U,.44,.91)).normalize(),lt.crossVectors(Y,Dt).normalize().applyAxisAngle(Y,b(U,-.52,.52)),dt.crossVectors(lt,Y);const go=b(U,.044,.093)*(1-.47*Ke)*(1+.21*Ae);ao.makeBasis(lt,Y,dt).scale(ro.set(go*b(U,.76,1.34),go,go*(1+.38*le))).setPosition(mt);const Ko=S0(mt,U()<.11,U(),!0);if(G){if(j0&&go<.079)continue;Ko.multiplyScalar(K(mt.y))}gl.add(ao,Ko.multiplyScalar((.38+.4*mt.y)*(.61+.67*ce)*(1-.37*Ke)))}}if(Nt&&mt.y>.68&&mt.y<.87&&N0()<.12+.23*Ae){const d0=new rt(Dt.x*.47,-1,Dt.z*.47).addScaledVector(new rt(Dt.z,0,-Dt.x),b(N0,-.69,.69)).normalize(),w0=mt.clone().addScaledVector(d0,b(N0,.068,.139));bt(mt,w0,.0033,.0012);for(let j0=0;j0<6;j0++){const lo=mt.clone().lerp(w0,(j0+1)/6),go=d0.clone().applyAxisAngle(Dt,(j0%2?1:-1)*b(N0,.24,1.36)),Ko=go.clone().cross(Dt).normalize().applyAxisAngle(go,b(N0,-.67,.67)),ea=Math.min(b(N0,.042,.086),(lo.y-.478)*.88);ao.makeBasis(Ko,go,Ko.clone().cross(go)).scale(ro.set(ea*b(N0,.84,1.18),ea,ea)).setPosition(lo),V0.add(ao,S0(lo,!1,N0(),!0).multiplyScalar(G?.78*K(lo.y):.78))}}if(!D&&mt.y>1.09&&Dt.y>.26&&B()<.008){const d0=mt.clone().addScaledVector(Dt,.065),w0=Math.atan2(Dt.x,Dt.z),j0=new rt(Math.cos(w0),0,-Math.sin(w0)),lo=mt.clone().lerp(d0,.48).addScaledVector(j0,.009);bt(mt,lo,.005,.004),bt(lo,d0,.004,.003);for(const go of[-1,1]){const Ko=lo.clone().addScaledVector(j0,.023*go).addScaledVector(Dt,.011);bt(lo,Ko,.0027,.0014),ke(vl,Ko.x,Ko.y,Ko.z,1.29,w0+go*1.24,.18*go,.043,new me(.092,.137,.046))}sd(d0,b(B,.48,1.37),w0,b(B,.044,.062))}}}}{const D=a0([-165.46,31.77],[3.83,-2.46]),R=(lt,dt,nt,tt)=>[...we(ze,...pt(D,lt,-nt)),dt,tt],X=Ct([R(3.49,Mo-.01,.289,.052),R(3.63,.91,.291,.045),R(3.71,1.31,.248,.039),R(3.96,1.77,.24,.046),R(3.86,2.11,.225,.037),R(3.73,2.48,.254,.043),R(3.38,2.68,.29,.031),R(3.11,2.77,.291,.027),R(2.86,2.79,.281,.023),R(2.72,2.96,.274,.019),R(2.23,3.04,.28,.015),R(1.9,3.18,.31,.009),R(1.47,2.95,.27,.004)]),J=Ot(31673169),K=Ot(31673170),ot=(lt,dt,nt)=>T(lt.x,lt.y,lt.z,dt.x,dt.y,dt.z,nt,nt*.48,P),B=X.getPoint(.25),U=Ct([[...we(ze,B.x,B.z),B.y,.034],R(4.11,1.98,.182,.029),R(4.16,2.26,.192,.026),R(4.01,2.53,.243,.022),R(3.86,2.81,.269,.019),R(3.49,3.01,.291,.016),R(3.16,3.24,.312,.012),R(2.64,3.14,.29,.008),R(2.01,3.28,.32,.005)]),Q=Ot(31672207),Y=Ot(3167391);for(const[lt,dt]of[[X.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[X.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[X.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const nt=Ct([[...we(ze,lt.x,lt.z),lt.y,.019],...dt.map(([tt,O,st],it)=>R(tt,O,st,.016-.003*it))]);for(let tt=0;tt<13;tt++){const O=nt.getPoint((tt+.6)/13),[st,it]=we(D,O.x,O.z),[ct,at]=pt(D,Math.max(1.31,st+b(Y,-.225,.17)),it-b(Y,.01,.178)),ft=new rt(ct,O.y+b(Y,-.1,.236),at);if(ot(O,ft,.005),!(tt<3||Y()<.23))for(let vt=0;vt<Math.ceil(23*I);vt++){const xt=O.clone().lerp(ft,b(Y,.23,1));ke(p,xt.x,xt.y,xt.z,b(Y,.55,2.6),vt*2.4+tt,Y()-.5,b(Y,.056,.108),t0(Y,1).multiplyScalar(b(Y,.58,1.16)))}}}Ct([R(3.57,Mo-.01,.329,.029),R(3.81,.91,.297,.023),R(3.92,1.24,.318,.02),R(3.9,1.58,.295,.026),[...we(ze,B.x,B.z),B.y,.027]]);for(const[lt,dt]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[X.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[X.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[X.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[X.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const nt=lt.y>2.4,tt=Ct([[...we(ze,lt.x,lt.z),lt.y,nt?.019:.008],...dt.map(([O,st],it)=>R(O,st,st>3.3?.448:.312,.004+(nt?.014:.004)*(1-(it+1)/dt.length)))]);for(let O=0;O<dt.length*2;O++){const st=tt.getPoint((O+1)/(2*dt.length)),[it,ct]=we(D,st.x,st.z),[at,ft]=pt(D,Math.min(4.47,Math.max(nt?1.27:3.58,it+(O%2?1:-1)*b(Q,.095,.273))),ct-b(Q,.043,.109)),vt=new rt(at,Math.min(4.02,st.y+b(Q,-.084,.23)),ft);if(ot(st,vt,nt?.006:.003),!nt)continue;const xt=Math.ceil(14*I);for(let bt=0;bt<xt;bt++){const Tt=st.clone().lerp(vt,(bt+.5)/xt);ke(h,Tt.x,Tt.y,Tt.z,b(Q,.43,2.5),O+bt*2.4,Q()*6,b(Q,.054,.104),t0(Q,1).multiplyScalar(.73)),it<1.72&&bt>=xt-4&&ke(m,Tt.x,Tt.y,Tt.z,Q()*6,bt*2.4,Q()*6,b(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,dt,nt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const tt=U.getPoint(lt),[O,st]=we(D,tt.x,tt.z),it=(at,ft,vt)=>{const[xt,bt]=pt(D,O+at,st-vt);return new rt(xt,Math.min(3.34,tt.y+ft),bt)},ct=it(.66*dt,.45*nt,.044);ot(tt,ct,.005);for(let at=0;at<6;at++){const ft=it(dt+b(Q,-.11,.11),nt+b(Q,-.13,.09),b(Q,.05,.17));ot(ct,ft,.003);for(let vt=0;vt<Math.ceil(9*I);vt++){const xt=ct.clone().lerp(ft,Q());ke(d,xt.x,xt.y,xt.z,b(Q,.78,2.4),vt*2.4+at,Q()*6.28,b(Q,.067,.106),t0(Q,1))}if(lt>.84)for(let vt=0;vt<5;vt++){const xt=ft.clone().lerp(ct,b(Q,0,.29));ke(m,xt.x,xt.y,xt.z,Q()*6,2.4*vt,Q()*6,b(Q,.041,.063),new me(.58,.038,.171).multiplyScalar(b(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const dt=X.getPoint(.46+.54*lt/22),[nt,tt]=we(D,dt.x,dt.z),O=(ft,vt,xt)=>{const[bt,Tt]=pt(D,Math.min(4.24,nt+ft),tt-xt);return new rt(bt,Math.min(3.36,dt.y+vt),Tt)},st=lt%3===0?1:-1,it=nt>3.72?.21:.45,ct=O(st*b(J,.04,.18),b(J,.055,.27),b(J,.025,.075));ot(dt,ct,.006);const at=lt>7&&J()<.35;for(let ft=0;ft<4;ft++){const vt=O(st*b(J,.13,it),b(J,nt>3?.15:-.14,.52),b(J,.045,.171));ot(ct,vt,.003);const xt=Math.ceil(10*I);for(let bt=0;bt<xt;bt++){const Tt=ct.clone().lerp(vt,(bt+.72)/xt);ke(d,Tt.x,Tt.y,Tt.z,b(K,.45,2.57),bt*2.4+lt,K()*6.28,b(K,.064,.105),t0(K,1)),at&&bt>=xt-2&&ke(m,Tt.x,Tt.y,Tt.z,K()*6,bt*2.4,K()*6,b(K,.033,.054),Wo(K))}}}}{const D=Ot(317029740),R=(nt,tt,O)=>{const[st,it]=pt(Le,nt,tt);return new rt(st,O,it)},X=(nt,tt,O)=>(T(nt.x,nt.y,nt.z,tt.x,tt.y,tt.z,O,O*.57),tt),J=(nt,tt,O)=>{const st=D()*Math.PI*2;for(let it=0;it<5;it++){const ct=O?new me(.145,.196,.057):new me(.04,.086,.041);ke(p,nt.x,nt.y,nt.z,b(D,.68,2.19),st+it*2.4,b(D,-.68,.68),tt*b(D,.67,1.19),ct.multiplyScalar(b(D,.68,1.43)))}},K=(nt,tt,O)=>{const st=nt.clone().lerp(tt,.58);st.y+=.082,X(nt,st,.009),X(st,tt,.006);for(let it=0;it<9;it++){const ct=it<4?nt.clone().lerp(st,.19+.2*it):st.clone().lerp(tt,(it-4)*.25),at=it*2.4+D(),ft=ct.clone().add(new rt(O*Math.cos(at),b(D,-.105,.146),O*Math.sin(at)));if(X(ct,ft,.003),J(ft,.125,it>6),J(ft.clone().lerp(ct,.52),.103,!1),it<3||D()<.2)continue;const vt=new me(b(D,.42,.78),.021,b(D,.3,.62));for(let xt=0;xt<Math.ceil(6*Math.sqrt(I));xt++){const bt=ft.clone().lerp(ct,b(D,0,.46));bt.x+=b(D,-.033,.033),bt.z+=b(D,-.032,.032),ke(m,bt.x,bt.y,bt.z,b(D,.33,2.66),xt*2.4,D()*6,b(D,.029,.055),vt.clone().multiplyScalar(b(D,.66,1.34)))}}},ot=R(-.152,-1.31,2.285),B=R(.064,-1.128,2.62),U=R(-.205,-1.745,2.285);for(const[nt,tt,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])K(tt<-1.69?U:ot,R(nt,tt,O),.139);for(const[nt,tt,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])K(B,R(nt,tt,O),.115);K(R(.005,1.16,2.555),R(-.15,1.49,2.83),.15);for(let nt=0;nt<17;nt++){const tt=2.4*nt,O=R(-.38,-1.79,.013),st=X(O,R(-.44-.173*Math.cos(tt),-1.79+.27*Math.sin(tt),b(D,.119,.314)),.007);J(st,.112,!0),J(st.clone().lerp(O,.36),.1,!1)}const Q=(nt,tt,O,st,it)=>{const ct=R(nt,tt,O),at=X(ct,R(nt+.019,tt-.035,O+.36*it),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,xt=st*b(D,.36,1),bt=R(nt+xt*Math.sin(vt),tt+xt*Math.cos(vt),O+it*b(D,.45,1));X(at,bt,.006);for(let Tt=0;Tt<4;Tt++)J(bt.clone().lerp(at,.19*Tt),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),K(U,R(-.345,-2.351,2.139),.123),K(U,R(-.426,-1.958,2.43),.154),K(B,R(.224,-.465,2.736),.099);const Y=(nt,tt,O)=>R(nt,tt+p0(-nt),O),lt=Ot(3170175),dt=(nt,tt,O)=>{const st=nt.clone().lerp(tt,.61);st.y+=b(lt,.024,.079),X(nt,st,.009),X(st,tt,.005);const it=Math.ceil(19*Math.sqrt(I));for(let ct=0;ct<it;ct++){const at=st.clone().lerp(tt,lt()),ft=Math.min(at.y-.51,b(lt,.043,.082)),vt=new me(.058,.078,.043).multiplyScalar(b(lt,.27,.94));ke(A0,at.x,at.y,at.z,b(lt,1.37,2.66),O+b(lt,-1.25,1.25),lt()-.5,ft,vt)}};for(let nt=0;nt<9;nt++){const tt=-.52-.371*nt,O=1.77+b(D,-.045,.045),st=X(Y(tt,O,.455),Y(tt+.05,O-.026,.637),b(D,.021,.038));for(let it=0;it<(nt===5?1:4);it++){const ct=Y(tt+b(lt,-.16,.1),b(lt,1.368,1.465),b(lt,.558,.686));dt(st,ct,Math.atan2(-Le.cx,-Le.cz))}for(let it=0;it<5;it++){const ct=Y(tt+b(D,-.2,.2),O+b(D,-.22,.24),b(D,.73,.88));X(st,ct,.014),it%2===0&&J(ct,.078,!1)}}for(let nt=0;nt<5;nt++){const tt=1.57+nt*.099,O=Y(-3.55-.107*Math.sin(nt*.79),tt,.45),st=X(O,Y(-3.671,tt+b(D,-.074,.074),b(D,.53,.608)),.028);for(let it=0;it<4;it++){const ct=X(st,Y(b(D,-3.88,-3.61),tt+b(D,-.122,.122),b(D,.69,.79)),.016);it%2&&J(ct,.084,!1);const at=(nt+D())*Math.PI/5,ft=Y(-3.6-.318*Math.sin(at),1.775-.315*Math.cos(at),b(D,.55,.68));X(st,ft,.007),nt!==2&&it%2&&dt(st,ft,Math.atan2(-Le.ax,-Le.az));const vt=Math.ceil((nt===2?5:16)*Math.sqrt(I));for(let xt=0;xt<vt;xt++){const bt=ft.clone().lerp(st,b(D,0,.56));ke(A0,bt.x,bt.y,bt.z,b(D,.32,2.46),xt*2.4,D()-.5,Math.min(b(D,.056,.09),bt.y-.51),t0(D,1).multiplyScalar(b(D,.37,.83)))}}}}for(const D of[gl,vl,F0,V0])for(let R=0;R<D.mats.length;R++)A0.mats.push(D.mats[R]),A0.cols.push(D.cols[R]);qu({deckRow:[x0.x0+.6,Hl,x0.z1-.55],hedge:h,flower:g,cores:w,density:I,place:ke,trunk:T});const xl=new to(Ic,t.fronds);{const D=Ot(22040816),R=(K,ot,B,U,Q)=>{const Y=Un[10],lt=Ct([0,.43,1].map(dt=>{const[nt,tt]=Y.point(K+Q*dt*dt,ot+.065*dt),[O,st]=we(ze,nt,tt);return[O,st,Po-.04+(B+.04)*dt,.049-.022*dt]}),M);for(let dt=0;dt<102;dt++){const nt=dt/102,tt=U*b(D,.74,1.05)*(.77+.23*Math.sin(nt*Math.PI)),O=new Y0().makeRotationFromEuler(new Cr(-nt*2.68+b(D,-.13,.09),2.4*dt+D()*.19,b(D,-.18,.18),"YXZ"));O.scale(new rt(tt*.082,tt,tt)),O.setPosition(lt.getPointAt(1-.18*nt/B));const st=new me(.27,.32,.085).multiplyScalar(b(D,.71,1.26)*(1-.48*nt));xl.add(O,st)}};R(3.48,1.66,1.86,.46,.08),R(3.48,1.96,1.27,.51,-.05),R(-.11,1.81,2.2,.51,-.1);const X=Ot(22060625),J=Ot(22040813);for(const K of[-1,1]){const ot=Ge.filter(O=>O.side===K).pop();if(!ot)continue;const{joint:B,node:U}=ot,Q=K<0,Y=(O,st,it)=>(T(O.x,O.y,O.z,st.x,st.y,st.z,it,it*.66),st),lt=Y(B,U(-.08,4.03,.54),.021),dt=new rt,nt=(O,st,it)=>{let ct=O;for(const[at,ft,vt]of st){const xt=Y(ct,U(at,ft,vt),it);it*=.76;const bt=8+Math.floor(X()*5);for(let Tt=0;Tt<bt;Tt++){const Mt=ct.clone().lerp(xt,(Tt+X())/bt),wt=(Tt%2?1:-1)*b(X,.11,.26),qt=X()<.35,Dt=ft+b(X,-.17,.17),mt=b(X,.61,.96),Pt=Y(Mt,U(at+wt*.42,Math.max(3.92,Dt),mt),.005),St=Y(Pt,U(Be.clamp(at+wt,Q?-1.1:-.74,.65),Math.max(3.85,Dt+(qt?-.2:.13)),mt+b(X,-.13,.14)),.003),Nt=X()<(Q?.73:.49),Rt=Math.ceil(9*Math.sqrt(I));for(let Ut=0;Ut<Rt;Ut++){const ce=(Ut+.83)/Rt;ce<.5?dt.lerpVectors(Mt,Pt,ce*2):dt.lerpVectors(Pt,St,ce*2-1);const le=2.4*Ut+Tt;for(const De of[le,le+Math.PI])ke(d,dt.x,dt.y,dt.z,b(J,.72,2.36),De,b(J,-.61,.61),b(J,.082,.138),t0(J,Ut<Rt/2?1:0));Nt&&Ut>=Rt-3&&ke(m,dt.x,dt.y,dt.z,J()*6,le,J()*6,b(J,.054,.083),Wo(J))}}ct=xt}return ct},tt=nt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=nt(tt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);nt(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),nt(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),nt(tt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),nt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else nt(tt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),nt(tt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),nt(tt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),nt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const bl=[0,2,3,0,3,4,0,4,5,0,5,6],yl=D=>{const R=[];for(let X=0;X<8*D;X+=8)R.push(X,X+1,X+3,X,X+3,X+5,X,X+5,X+7);return R};n.add(Se.build("pool-strelitzia")),n.add(...A0.leafBatches("elena-gate-hedge",G?2:0,$0));const ad=x.reduce((D,R)=>D+R.getAttribute("position").count,0),Gc=x.reduce((D,R)=>D+(R.index??R.getAttribute("position")).count,0);{const D=Ot(22042206);for(const[R,X]of ge){const J=R===-178.87?1:-1,K=new da(1,12,3,0,Math.PI*2,0,Math.PI/2),ot=K.getAttribute("position");for(let B=0;B<ot.count;B++){const U=ot.getX(B),Q=ot.getZ(B),Y=ot.getY(B),lt=.1*Math.sin(9*U+5*Q+R)+.06*Math.cos(11*Q-4*U),dt=(U*J>0?.335:.224)*U*(1+lt),nt=(Q<0?.157:.216)*Q*(1-lt),tt=.023*Y*Y-.005+.035*lt*(1-Y);ot.setXYZ(B,.919*dt+.395*nt,tt,-.395*dt+.919*nt)}K.computeVertexNormals(),K.translate(R,0,X),x.push(K),T(R,-.012,X,R+.018,.24,X+.013,.119,.058);for(let B=0;B<18;B++){const U=2.4*B+b(D,-.18,.18),Q=B/17,Y=.045+.061*Q,lt=new me(.16,.21,.071).lerp(new me(.58,.36,.18),Q);Go.set(R+Y*Math.sin(U),.005,X+Y*Math.cos(U));const dt=.06+Q*Q*(.93+.37*Math.sin(3*U));Bo.set(dt,U,b(D,-.42,.42),"YXZ"),ro.set(b(D,.32,.6),(.49-.35*Q)*b(D,.79,1.18),.24),J<0&&ro.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(ao.compose(Go,Jo.setFromEuler(Bo),ro),lt.multiplyScalar(b(D,.62,1.23)))}}}for(;tr.length<i.mats.length;)tr.push(++Ac);i.geo.setAttribute("aSeed",new R2(Uint16Array.from(tr),1));const rd=[wl.build("patio-hibiscus-petals"),nr.build("patio-hibiscus-stamens"),...d.leafBatches("leaves",G?20:0,bl),...h.leafBatches("hedge-leaves",G?16:0,bl),p.build("big-leaves"),...m.leafBatches("bougainvillea",G?20:0,yl(3)),...g.leafBatches("flowers",G?24:0,yl(5)),l.build("fan-palms"),c.build("feather-palms"),v.build("feathery-trees"),f.build("blades"),i.build("lawn-tufts"),y.build("fallen-petals"),k.build("dry-leaves"),z.build("herbs"),Gt.build("elena-straps"),xl.build("north-terrace-yuccas")];if(u.vertexCount){const D=new i0(u.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,n.add(D)}for(const D of rd)D&&n.add(D);const ta=(D,R,X)=>{if(!D.length)return;const K=G&&(D===M||D===w||D===P||D===Js)?Yu(D):void 0,ot=Zn(D),B=new i0(ot,R);return K&&Xu(B,K),B.castShadow=!0,B.receiveShadow=!0,B.name=X,n.add(B),B};ta(M,t.bark,"trunks"),P.length&&ta(P,Qr(new me(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Js.push(...Lt),ta(Js,Qr(new me(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ta(A,t.palmBark,"palm-trunks"),ta(E,t.foliageCore,"hedge-cores"),ta(w,t.foliageCore,"foliage-cores");const Tc=ta(x,t.soilMound,"soil-mounds");return Tc&&Gc&&Gc<Tc.geometry.index.count&&Zu(Tc,ad,Gc),{group:n,obstacles:j,emitters:_}}function Zn(t){const o=[],e=[],s=[],r=[];for(const a of t){const d=(a.index,a),h=o.length/3,p=d.getAttribute("position"),m=d.getAttribute("normal"),g=d.getAttribute("uv");for(let l=0;l<p.count;l++)o.push(p.getX(l),p.getY(l),p.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),g?s.push(g.getX(l),g.getY(l)):s.push(0,0);if(d.index)for(let l=0;l<d.index.count;l++)r.push(d.index.getX(l)+h);else for(let l=0;l<p.count;l++)r.push(h+l);a.dispose()}const n=new uo;return n.setAttribute("position",new E0(o,3)),n.setAttribute("normal",new E0(e,3)),n.setAttribute("uv",new E0(s,2)),n.setIndex(o.length/3>65535?new W2(r,1):new L2(r,1)),n.computeBoundingSphere(),n}let K0=[],Fa=[];function _n(t,o,e,s,r=28){const n=new fc(t.map(([a,d])=>new W0(a,d)),r);return n.translate(o,e,s),n}function Li(t,o,e=0){for(const s of gn)if(ys(s,t,o).d<=s.hw+e)return!0;for(const s of Uo)if(on(s,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function o4(){const t=[];for(const e of gn)for(const s of X5(e,e.front))t.push([$o(s)]);t.push([$o(G0(ze,-2.6,pn+.01,-r0-.3,r0+.3))]);for(const{side:e,bays:s}of r1)for(const r of s)t.push([$o(G0(ze,r-ka/2-.04,r+ka/2+.04,e*(r0+.25),e*(r0+U1+.12)))]);t.push([$o(G0(ze,Q0.a0,Q0.a1,-Q0.hw,Q0.hw))]),t.push([$o(G0(ze,So.a0-.01,So.a1+.3,-1.7-.32,So.hw+.32))]),t.push([$o(G0(po,-1,cn+1.05,-L0-.3,L0+.3))]),t.push([$o([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of rc)t.push([$o(e)]);t.push([$o(rl)]),t.push([$o(G0(J1,-.4,4.55,-.6,.6))]),t.push([$o(G0(J0,-1.2,rn+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([$o(o)]),t}function $o(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],s=o[o.length-1];return(e[0]!==s[0]||e[1]!==s[1])&&o.push([e[0],e[1]]),o}function y2(t,o,e){for(const s of t){if(!C0(o,e,s[0]))continue;let r=!1;for(let n=1;n<s.length;n++)C0(o,e,s[n])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,s,r,n,a,d)=>{const h=(e+s)/2,p=(r+n)/2,m=t.p[0]+t.d[0]*h+t.n[0]*p,g=t.p[1]+t.d[1]*h+t.n[1]*p;o.obox(m,g,t.d[0],t.d[1],Math.abs(s-e),Math.abs(n-r),a,d)}}function n4(t){const o=mo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,s]=o.at,r=o.turn*Math.PI/180,n=Math.cos(r),a=Math.sin(r),d=o.height+.963-.82;t.painted.obox(e,s,n,-a,1.98,.96,6.19,d+.14);const h=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(l,c)=>new rt(e+n*l+a*c,d+.3,s-a*l+n*c),m=18;for(const l of[-.48,.48]){const c=p(l,0),f=_n(h,c.x,d,c.z,m),{position:v,normal:i,uv:w}=f.attributes,x=t.painted.vertexCount;for(let k=0;k<v.count;k++)t.painted.vertex([v.getX(k),v.getY(k),v.getZ(k)],[i.getX(k),i.getY(k),i.getZ(k)],w.getX(k),w.getY(k));const y=f.index;for(let k=0;k<y.count;k+=3)t.painted.tri(x+y.getX(k),x+y.getX(k+1),x+y.getX(k+2));f.dispose();for(const[k,z,S]of[[.41,.14,!1],[.15,1.29,!0]]){const u=Array.from({length:m},(M,P)=>{const A=2*Math.PI*P/m;return[c.x+k*Math.sin(A),c.z+k*Math.cos(A)]});t.painted.horizontal(u,d+z,S)}}const g=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const l of g.slice(1,3))K0.push(new da(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<g.length;l++)K0.push(new Ms(new C2(g[l-1],g[l]),1,.022,8,!1))}function s4(t,o,e,s,r,n){const a=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=a(e,.02),h=a(s,.02),p=a(s,n),m=a(e,n),g=r-n*.38;t.awning.quad([d[0],r,d[1]],[m[0],g,m[1]],[p[0],g,p[1]],[h[0],r,h[1]]),t.awning.quad([m[0],g,m[1]],[m[0],g-.2,m[1]],[p[0],g-.2,p[1]],[p[0],g,p[1]]);const l=qo(o);for(const c of[e+.05,s-.05])l(t.ironB,c-.01,c+.01,0,n,g-.02,g)}function a4(t,o,e,s,r){const n=qo(o),a=r/2;un(t,n,e,.85,s+.1,s+2.15),n(t.timberDark,e-a,e+a,0,.95,s-.12,s);for(const f of[e-a+.1,e,e+a-.1])n(t.timberDark,f-.05,f+.05,0,.85,s-.3,s-.12);n(t.timber,e-a,e+a,.88,.95,s+.95,s+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)n(t.ironB,f-.009,f+.009,.9,.92,s,s+.95);for(const f of[-1,1]){n(t.timber,e+f*a-.035,e+f*a+.035,0,.95,s+.95,s+1);for(let v=.08;v<.9;v+=.12)n(t.ironB,e+f*a-.009,e+f*a+.009,v-.009,v+.009,s,s+.95)}if(Pc(o))return;const d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],h=s+2.55,p=d(e-a-.15,0),m=d(e+a+.15,0),g=d(e+a+.15,1.15),l=d(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],h-.42,l[1]],[g[0],h-.42,g[1]],[m[0],h,m[1]],[p[0],h,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],h-.05,p[1]],[m[0],h-.05,m[1]],[g[0],h-.46,g[1]],[l[0],h-.46,l[1]]),n(t.terra,e-a-.15,e+a+.15,1.08,1.15,h-.5,h-.42);for(const f of[-1,1])n(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,h-.5,h-.42),n(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,h-1.1,h-.42)}function r4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Y1(t);return e.colorSpace=Ji,e.anisotropy=4,$e({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ui(t,o,e,s,r=t.pane){const n=s-.51,[a,d]=pt(o,e,0);for(const h of[-.077,.077])for(const p of[-.077,.077])s0(t.ironB,o,e+h-.006,e+h+.006,p-.006,p+.006,n,n+.245);if(o===ze){K0.push(_n([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,n+.202,d));for(const[g,l]of[[.252,.132],[.28,.084],[.345,.019]])K0.push(new us(l,.004,6,24).rotateX(Math.PI/2).translate(a,n+g,d));const h=G0(o,e-.074,e+.074,-.074,.074);for(let g=0;g<h.length;g++){const[l,c]=h[g],[f,v]=h[(g+1)%h.length];r.quad([l,n,c],[f,n,v],[f,n+.244,v],[l,n+.244,c])}t.ironB.horizontal(G0(o,e-.083,e+.083,-.083,.083),n+.244,!1);let p=G0(o,e-.09,e+.09,-.09,.09),m=n-.012;for(const[g,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=G0(o,e-g,e+g,-g,g);for(let f=0;f<4;++f){const v=(f+1)%4;t.ironB.quad([p[f][0],m,p[f][1]],[p[v][0],m,p[v][1]],[c[v][0],n-l,c[v][1]],[c[f][0],n-l,c[f][1]])}p=c,m=n-l}t.ironB.horizontal(p,m,!1)}else s0(t.pane,o,e-.074,e+.074,-.074,.074,n,n+.245);s0(t.ironB,o,e-.09,e+.09,-.09,.09,n-.012,n+.01),K0.push(_n([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,d)),o===ze?K0.push(_n([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,n-.07,d)):K0.push(_n([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,d))}function M2(t,o,e,s,r,n,a,d){const h=[o.d[0]*Math.cos(a)*d+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*d+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,g=p+h[0]*(s/2),l=m+h[1]*(s/2),c=[h[0]*d,h[1]*d];t.timber.obox(g,l,c[0],c[1],s,.035,r,r+.06),t.timber.obox(g,l,c[0],c[1],s,.035,n-.06,n);for(const f of[-1,1])t.timber.obox(g+h[0]*f*(s/2-.025),l+h[1]*f*(s/2-.025),c[0],c[1],.05,.035,r,n);for(let f=r+.08;f<n-.08;f+=.055)t.timber.obox(g,l,c[0],c[1],s-.08,.026,f,f+.035)}function Ao(t,o,e,s,r,n,a,d=t.timber){o(d,e,e+.05,a,a+.035,r,n),o(d,s-.05,s,a,a+.035,r,n),o(d,e,s,a,a+.035,r,r+.06),o(d,e,s,a,a+.035,n-.06,n);for(let p=r+.08;p<n-.08;p+=.055)o(d,e+.04,s-.04,a+.005,a+.035-.004,p,p+.035)}function ic(t,o,e,s,r,n,a,d=!1){const h=s/2+.06,p=.016,m=d?-.005:.01;for(let g=e-h+.05;g<=e+h-.04;g+=.105)o(t.ironG,g-p/2,g+p/2,a-p,a,r-.02,n+.02);for(const g of[r+.05,(r+n)/2,n-.05])o(t.ironG,e-h,e+h,a-p*1.4,a+.004,g-.012,g+.012),o(t.ironG,e-h-.01,e-h+.01,m,a,g-.01,g+.01),o(t.ironG,e+h-.01,e+h+.01,m,a,g-.01,g+.01);if(d)for(const g of[e-h,e+h])o(t.ironG,g-.008,g+.008,a-p,a,r-.02,n+.02);else for(let g=r+.2;g<n-.1;g+=.3)o(t.ironG,e-h-.008,e-h+.008,.02,a,g-.008,g+.008),o(t.ironG,e+h-.008,e+h+.008,.02,a,g-.008,g+.008);o(t.painted,e-h-.08,e+h+.08,0,a+.07,n+.03,n+.1),o(t.painted,e-h-.04,e+h+.04,0,a+.04,n+.1,n+.15),o(t.terra,e-h-.05,e+h+.05,0,a+.05,r-.1,r-.03)}function un(t,o,e,s,r,n){const a=s/2,d=.17;o(t.glass,e-a,e+a,-.02,.006,r,n),o(t.painted,e-a-.12,e-a,0,d,r-.02,n+.12),o(t.painted,e+a,e+a+.12,0,d,r-.02,n+.12),o(t.painted,e-a-.12,e+a+.12,0,d,n,n+.12),o(t.painted,e-a-.17,e+a+.17,0,d-.03,n+.12,n+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,n),o(t.timberDark,e-a,e+a,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,d+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,d-.02,r-.11,r-.06)}function c4(t,o,e,s,r){const n=s/2,a=2.12,d=r()<.7?t.timber:t.timberDark;o(d,e-n,e+n,-.04,0,0,a);const h=s>1.15?2:1,p=s/h;for(let m=0;m<h;m++){const g=e-n+m*p;for(let l=0;l<3;l++){const c=.18+l*.64;o(d,g+.09,g+p-.09,0,.022,c,c+.52)}o(t.ironB,g+p*(m===0?.85:.15)-.015,g+p*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-n-.09,e-n,-.04,.1,0,a+.09),o(t.timberDark,e+n,e+n+.09,-.04,.1,0,a+.09),o(t.timberDark,e-n-.09,e+n+.09,-.04,.1,a,a+.09),o(t.painted,e-n-.24,e-n-.09,0,.2,0,a+.24),o(t.painted,e+n+.09,e+n+.24,0,.2,0,a+.24),o(t.painted,e-n-.24,e+n+.24,0,.2,a+.09,a+.24),o(t.terra,e-n-.05,e+n+.05,0,.34,0,.11),o(t.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),o(t.coir,e-n+.08,e+n-.08,.36,.86,0,.018),o(t.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),o(t.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),o(t.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),o(t.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function Ch(t,o,e,s){o(t.painted,e-.13,e+.13,0,.03,s-.08,s+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,s+r*.028-.006,s+r*.028+.006)}function Ri(t,o,e,s){o(t.painted,e-.045,e+.045,.04,.13,.12,s-.15);for(let r=.6;r<s-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,s-.22,s-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Fh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function i4(t,o,e){const s=qo(o),r=(c,f,v=0)=>[o.p[0]+c*o.d[0]+v*o.n[0],f,o.p[1]+c*o.d[1]+v*o.n[1]],n=e?3.01:3.45,a=e?5.035:4.62,d=.1,h=-.17,p=e?.84:.76,m=e?.11:.98,g=m+p+(e?.3:.18),l=(c,f,v,i=v,w=o.H)=>{t.stucco.quadUV(r(f,i),r(c,v),r(c,w),r(f,w),[o.len-f,i],[o.len-c,v],[o.len-c,w],[o.len-f,w])};l(0,o.len,-.02,-.02,n),l(0,m,n),l(m+p,g,n),l(g+p,o.len,n);for(const c of[m,g]){const f=c+p;t.stucco.quad(r(c,n,h),r(c,n),r(c,a),r(c,a,h)),t.stucco.quad(r(f,n),r(f,n,h),r(f,a,h),r(f,a)),s(t.painted,c,f,h,.018,n-.036,n),t.painted.quad(r(c,n-.036),r(c,n-.036,.018),r(f,n-.036,.018),r(f,n-.036));const v=y=>a+4*d*y*(1-y);for(let y=0;y<12;y++){const k=c+p*y/12,z=c+p*(y+1)/12,S=v(y/12),u=v((y+1)/12);l(k,z,S,u),t.stucco.quad(r(k,S,h),r(k,S),r(z,u),r(z,u,h)),t.timberDark.quad(r(z,a-.04,h),r(k,a-.04,h),r(k,S,h),r(z,u,h))}t.glass.quad(r(f,n,h),r(c,n,h),r(c,a-.04,h),r(f,a-.04,h)),s(t.timberDark,c,f,h,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,h),r(c,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,h));for(const y of[c,f-.032])s(t.timberDark,y,y+.032,h,-.08,n,a-.055);const i=e?.385:.345,w=n+.014,x=a-.059;for(const y of[!1,!0]){const k=!e&&y&&c===m?80*Math.PI/180:0,z=Math.cos(k),S=Math.sin(k),u=y?f-.033-i*z:c+.033,M=-.073+i*S,P=(q,W,C)=>r(u+q*z+C*S,W,M-q*S+C*z),[A,,E]=P(0,0,0),j=qo({p:[A,E],d:[o.d[0]*z-o.n[0]*S,o.d[1]*z-o.n[1]*S],n:[o.n[0]*z+o.d[0]*S,o.n[1]*z+o.d[1]*S]}),_=y?f-.033:c+.033;for(const q of[w+.12,x-.17])s(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const I=.036,G=(q,W,C,F)=>{j(t.timber,q,W,-.019,.019,C,F),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};G(0,I,w,x),G(i-I,i,w,x);const T=(w+x)/2,L=e?21:11;for(const[q,W]of[[w,w+.05],[T-.03,T+.03],[x-.05,x]])G(I,i-I,q,W);for(const q of[w+.05,T+.03])for(let W=0;W<L;W++){const C=q+.003+W*(e?.0425:.041),F=I,V=i-I;t.timber.quad(P(V,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(F,C+.032,-.014))}}}}function l4(t,o){const e=qo(o),s=(x,y,k)=>[o.p[0]+x*o.d[0]+k*o.n[0],y,o.p[1]+x*o.d[1]+k*o.n[1]],r=(x,y,k,z,S,u,M)=>{e(x,y,k,z,S,u,M),x.quad(s(y,u,z),s(y,u,S),s(k,u,S),s(k,u,z))},n=2.96,a=5.16,d=o.len-.095,h=x=>o.len-.126*x,p=(x,y,k)=>{const z=I=>[s(0,I,0),s(o.len,I,0),s(h(.945),I,.945),s(0,I,.945)],[S,u,M,P]=z(y),[A,E,j,_]=z(k);x.quad(S,P,M,u),x.quad(A,E,j,_),x.quad(M,P,_,j),x.quad(P,S,A,_),x.quad(u,M,j,E)};p(t.painted,n-.17,n-.025),p(t.terra,n-.025,n),r(t.timberDark,0,d,.77,.895,a,a+.105),r(t.painted,0,d,.79,.946,a+.105,a+.21),r(t.painted,0,d,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,d-.19];for(const x of m){r(t.timber,x-.05,x+.05,.78,.88,n,a-.068);for(const[y,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,x-k,x+k,.763,.895,a+y,a+Math.min(0,y+.025))}const g=(x,y)=>{r(t.timber,x,y,.803,.863,n+.845,n+.89),r(t.timber,x,y,.807,.859,n+.055,n+.09);const k=Math.ceil((y-x)/.115);for(let z=1;z<k;z++){const S=x+(y-x)*z/k;e(t.timberDark,S-.012,S+.012,.818,.848,n+.09,n+.845)}};let l=0;for(const x of m)g(l,x-.05),l=x+.05;g(l,d);const c=.99,f=o.H-.09,v=a+.21,i=x=>s(x*o.len/h(c),f-.085,0),w=x=>s(x,v-.085,c);t.soffit.quad(i(0),w(0),w(h(c)),i(h(c)));for(let x=0;x<17;x++){const y=h(c)/17,k=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const S=(x+z/6)*y,u=(x+(z+1)/6)*y,M=k(z),P=k(z+1),A=s(S*o.len/h(c),f+M,0),E=s(u*o.len/h(c),f+P,0),j=s(u,v+P,c),_=s(S,v+M,c);t.eaveClay.quad(A,E,j,_);const I=s(S,v+M-.032,c),G=s(u,v+P-.032,c);t.eaveClay.quad(G,I,_,j),t.painted.quad(w(u),w(S),I,G),!x&&!z&&t.painted.quad(w(S),i(S),A,_),x===16&&z===5&&t.painted.quad(i(u),w(u),j,E)}}}function h4(t,o,e){const s=qo(o),r=o.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),a=r/n,d=X2.some(({facade:p})=>[o.p,o.q].every(([m,g])=>p.some(([l,c])=>Math.hypot(m-l,g-c)<.001))),h=o.H>4.5;for(let p=0;p<n;p++){const m=a*(p+.5),g=e(),l=g<.62&&e()<.55;if(!d&&g<.62?(un(t,s,m,.8,1,2),l?(Ao(t,s,m-.41,m-.01,1.01,1.99,.03,t.shutterG),Ao(t,s,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,s,m-.98,m-.56,1.01,1.99,0,t.shutterG),Ao(t,s,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!d&&g<.8&&(un(t,s,m,.5,1.45,1.95),ic(t,s,m,.5,1.45,1.95,.1)),h&&e()<.85){const c=e()<.5;Fh(o.p,o.q)||(un(t,s,m,.8,3.55,4.75),c?(Ao(t,s,m-.98,m-.56,3.56,4.74,0,t.shutterG),Ao(t,s,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(Ao(t,s,m-.41,m-.01,3.56,4.74,.03,t.timber),Ao(t,s,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Ch(t,s,m+.9,.3)}r>3&&e()<.6&&Ri(t,s,r-.25,o.H)}function d4(t,o,e,s,r){t.stucco.obox(o,e,1,0,.6,.48,s,s+r),t.painted.obox(o,e,1,0,.7,.58,s+r,s+r+.06);for(const n of[-1,1])t.painted.obox(o+n*.24,e,1,0,.1,.4,s+r+.06,s+r+.3);t.terra.obox(o,e,1,0,.8,.66,s+r+.3,s+r+.36),t.roof.obox(o,e,1,0,.74,.6,s+r+.36,s+r+.44)}function f4(t,o,e,s){un(t,o,e,.85,s+.1,s+2.15),o(t.painted,e-.85,e+.85,0,.55,s-.1,s),o(t.ironB,e-.85,e+.85,.5,.54,s+.92,s+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,s,s+.93);o(t.ironB,e-.86,e-.84,0,.54,s+.92,s+.96),o(t.ironB,e+.84,e+.86,0,.54,s+.92,s+.96)}function p4(t,o,e,s,r,n){o(t.ironB,e-.015,e+.015,0,.26,s+.33,s+.36),o(t.ironB,e-.04,e+.04,0,.02,s+.2,s+.42),o(t.lantern,e-.07,e+.07,.17,.31,s,s+.28),o(t.ironB,e-.095,e+.095,.145,.335,s+.28,s+.33),o(t.ironB,e-.05,e+.05,.19,.29,s+.33,s+.38),o(t.ironB,e-.08,e+.08,.16,.32,s-.04,s);const a=n.p[0]+n.d[0]*e+n.n[0]*.24,d=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:a,y:s+.14,z:d,hanging:!1})}function u4(t,o,e,s,r,n){const{at:a,y:d}=Ir.lamp,h=d-.12,p=d+.27,m=qo(o),g=(u,M,P)=>[o.p[0]+o.d[0]*(a+u)+o.n[0]*M,P,o.p[1]+o.d[1]*(a+u)+o.n[1]*M],[l,,c]=g(0,n,h);m(t.ironB,a-.05,a+.05,0,.025,h-.32,h-.035),m(t.ironB,a-.014,a+.014,.022,n+.012,h-.109,h-.085);const f=[[.018,-.29],[n-.16,-.2],[n-.04,-.13],[n,-.16],[n-.025,-.22],[n-.076,-.2],[n-.056,-.17]].map(([u,M])=>new rt(...g(0,u,h+M)));K0.push(new Ms(new Qn(f),24,.011,6,!1)),K0.push(_n([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,h-.104,c));const v=new Ze,i=(u,M)=>[g(-u,n-u,M),g(u,n-u,M),g(u,n+u,M),g(-u,n+u,M)],w=i(.079,h),x=i(.142,p),y=i(.167,p+.03),k=i(.063,p+.164);for(let u=0;u<4;u++){const M=(u+1)%4;v.quad(w[u],w[M],x[M],x[u]),t.ironB.quad(y[u],y[M],k[M],k[u]);const P=new C2(new rt(...w[u]),new rt(...x[u]));K0.push(new Ms(P,1,.012,6,!1))}for(const[u,M,P]of[[.092,h-.026,h],[.17,p,p+.03],[.066,p+.164,p+.195]])m(t.ironB,a-u,a+u,n-u,n+u,M,P);K0.push(_n([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,p+.195,c));const z=new i0(v.build(),$e({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const S=new i0(_n([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,h,c,12),s.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(z,S),r.push({x:l,y:h+.11,z:c,hanging:!1})}const m4=Jd.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ci({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function g4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Nh(t,o,e,s){const r=(n,a)=>new rt(t.p[0]+t.d[0]*(o+n)+t.n[0]*s,e+a,t.p[1]+t.d[1]*(o+n)+t.n[1]*s);for(const n of[-1,1]){const a=r(.049*n,0),d=new Qn([r(0,-.094),a,r(0,.094)]);K0.push(new Ms(d,2,.008,6,!1))}}function v4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function w4(t,o,e){const s=Po,r=s+2.035,n=.6,a=.495,d=.58,h=(g,l,c)=>[o.p[0]+g*o.d[0]+l*o.n[0],c,o.p[1]+g*o.d[1]+l*o.n[1]],p=(g,l,c,f,v)=>t.painted.quad(h(g,c,v),h(g,f,v),h(l,f,v),h(l,c,v)),m=t.timberDark.seed;for(const g of[.4,2.3]){const l=Math.min(Math.max(g,n),o.len-n);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,s,r),t.timberDark.seed=10;for(const f of[-1,1]){const v=l+f*a*.5;Ao(t,e,v-a*.5+.004,v+a*.5-.004,s+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,s+.87,s+.928);const i=l+f*(a+d)*.5;e(t.painted,i-.0425,i+.0425,-.006,.11,s,r+.075)}e(t.painted,l-d,l+d,-.006,.132,s,s+.025);const c=f=>r-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const v=l-a+f*a/8,i=v+a/8,w=c(v),x=c(i);t.painted.quad(h(i,.11,x),h(v,.11,w),h(v,.11,r+.075),h(i,.11,r+.075)),t.painted.quad(h(i,.11,x),h(i,0,x),h(v,0,w),h(v,.11,w))}e(t.painted,l-d,l+d,-.006,.145,r+.075,r+.115),p(l-d,l+d,.11,.145,r+.075)}t.timberDark.seed=m}const Fi=xs.find(t=>t.id==="6165501UF1366N_part5").ring,Dr=Fi.slice(38,42),ga=xs.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),lc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function x4(t){for(let o=32;o<=36;o++)if(lc(t.p,Fi[o])&&lc(t.q,Fi[o+1]))return!0;return!1}const Vh=3.26;function b4(t,o){const e=Vh,s=e+.14,r=(i,w)=>{const x=Math.hypot(w[0]-i[0],w[1]-i[1]),y=[(w[0]-i[0])/x,(w[1]-i[1])/x],k=[y[1],-y[0]];return{p:i,q:w,d:y,n:k,len:x,H:o,kind:"pool"}},[n,a,d,h]=Dr;for(const i of[r(n,a),r(a,d),r(d,h)])t.stucco.quad([i.q[0],e,i.q[1]],[i.p[0],e,i.p[1]],[i.p[0],o,i.p[1]],[i.q[0],o,i.q[1]]),Ni(t,i);const p=r(a,d),m=qo(p),g=(i,w)=>[a[0]+i*p.d[0]+w*p.n[0],a[1]+i*p.d[1]+w*p.n[1]],l=(i,w,x)=>{const[y,k]=g(i,w);return[y,x,k]},c=(i,w,x,y,k,z)=>i.quad(l(w,y,z),l(w,k,z),l(x,k,z),l(x,y,z)),f=[n,a,d,h,g(4.18,1.94),g(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,s);for(let i=3;i<f.length;i++){const[w,x]=f[i],[y,k]=f[(i+1)%f.length];t.painted.quad([w,e,x],[y,e,k],[y,s,k],[w,s,x])}const v=(i,w,x,y,k)=>{const z=(A,E,j,_)=>[[A-.036,j],[A+.036,j],[A+.036,_],[A-.036,_]].map(([I,G])=>[i.p[0]+I*i.d[0]+G*i.n[0],E,i.p[1]+I*i.d[1]+G*i.n[1]]),S=z(w,e-.72,y+.021,y+.067),u=z(x,e,k-.021,k),M=t.timberDark,P=z(w,e-.774,y,y+.067);qo(i)(M,w-.036,w+.036,y,y+.067,e-.774,e-.72),M.quad(P[0],P[3],P[2],P[1]),M.quad(S[0],S[3],S[2],S[1]),M.quad(u[0],u[1],u[2],u[3]);for(let A=0;A<4;A++){const E=(A+1)%4;M.quad(S[A],S[E],u[E],u[A])}};v(r(ga[1],ga[2]),.0625,.306,.11,.173),v(r(ga[2],ga[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,s-.024,s+.021),c(t.eaveClay,.045,4.18,1.936,1.965,s-.024);for(const i of[1,2.8]){const w=s+2.04;m(t.timberDark,i-.47,i+.47,-.003,.027,s,w);for(const x of[-1,1]){const y=i+.235*x;Ao(t,m,y-.231,y+.231,s+.015,w-.012,.026,t.timberDark),m(t.timberDark,y-.23,y+.23,.059,.072,s+.86,s+.919);const k=i+x*.5;m(t.painted,k-.03,k+.03,0,.081,s,w+.06)}m(t.painted,i-.47,i+.47,0,.081,w,w+.06),c(t.painted,i-.47,i+.47,.027,.081,w)}Bh(t,p,s,1.82,.18,[.3,2,3.81])}function Bh(t,o,e,s,r,n){const a=qo(o),d=(k,z,S)=>[o.p[0]+k*o.d[0]+z*o.n[0],S,o.p[1]+k*o.d[1]+z*o.n[1]],h=(k,z,S,u,M,P)=>k.quad(d(z,u,P),d(z,M,P),d(S,M,P),d(S,u,P)),p=e+2.08,m=e+2.7,g=e+2.22,l=s+.24,c=k=>m+(g-m)*k/l,f=e+.055,v=e+.83;for(const k of n)a(t.timberDark,k-.053,k+.053,s-.053,s+.053,e,p);const i=(k,z,S,u)=>{for(const M of[f,v])a(t.timberDark,k,z,S,u,M,M+.053),h(t.timberDark,k,z,S,u,M);for(let M=1;M<=9;M++){const P=u-S>z-k?(k+z)/2:k+(z-k)*M/10,A=u-S>z-k?S+(u-S)*M/10:(S+u)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,v)}};for(let k=1;k<n.length;k++)i(n[k-1]+.053,n[k]-.053,s-.032,s+.032);for(const k of[n[0],n[2]])i(k-.032,k+.032,0,s-.053);const w=r+18*.21,x=k=>c(k)-.08,y=(k,z,S,u,M,P,A)=>{const E=[[z,u],[S,u],[S,M],[z,M]],j=E.map(([G,T])=>d(G,T,P(T))),_=E.map(([G,T])=>d(G,T,A(T)));k===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const I=k===t.roof?t.painted:k;I.quad(_[0],_[3],_[2],_[1]);for(let G=0;G<4;G++){const T=(G+1)%4;I.quad(_[G],_[T],j[T],j[G])}};y(t.roof,r,w,0,l,c,x),y(t.timberDark,r,w,s-.07,s+.07,x,()=>p);for(let k=0;k<7;k++){const z=n[0]+(n[2]-n[0])*k/6,S=u=>x(u)-.082;y(t.timber,z-.043,z+.043,0,s-.07,x,S),y(t.timber,z-.043,z+.043,s+.07,l-.018,x,S)}for(let k=0;k<18;k++){const z=r+(k+.5)*.21,S=l+.096+.008*Math.sin(4.1*k),u=(M,P,A=0)=>{const E=Math.PI*M/8;return d(z-(.098-A)*Math.cos(E),P,c(P)-.012+(.089-A)*Math.sin(E))};for(let M=0;M<8;M++){const P=u(M,S),A=u(M+1,S),E=u(M,S,.021),j=u(M+1,S,.021),_=l-.25;t.eaveClay.quad(u(M,_),u(M+1,_),A,P),t.eaveClay.quad(E,j,u(M+1,_,.021),u(M,_,.021)),t.eaveClay.quad(P,A,j,E),t.eaveClay.quad(u(M,_,.021),u(M+1,_,.021),u(M+1,_),u(M,_))}for(const M of[0,8]){const P=u(M,S),A=u(M,S,.021),E=u(M,l),j=u(M,l,.021);M===0?t.eaveClay.quad(E,P,A,j):t.eaveClay.quad(j,A,P,E)}}}function mi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function y4(t,o){const e=qo(o),s=3.35,r=1.18,n=(o.len-18*.21)/2,a=o.len-n;e(t.painted,n,a,-.01,r,s-.15,s);const d=(h,p)=>[o.p[0]+h*o.d[0]+p*o.n[0],s-.15,o.p[1]+h*o.d[1]+p*o.n[1]];t.painted.quad(d(n,0),d(n,r),d(a,r),d(a,0)),e(t.eaveClay,n,a,r-.01,r+.022,s-.025,s+.018);for(const h of[o.len/2-1.16,o.len/2,o.len/2+1.16]){un(t,e,h,.79,s,s+2.05);for(const p of[-1,1]){const m=h+p*.39;e(t.timberDark,m-.032,m+.032,0,.089,s,s+2.06)}e(t.timberDark,h-.02,h+.02,.025,.083,s,s+2.03),e(t.timberDark,h-.38,h+.38,.025,.083,s+.94,s+.98)}Bh(t,o,s,r-.1,n,[n+.12,o.len/2,a-.12])}function Pc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function M4(t,o,e,s){const r=Po,n=2.91,a=.715,d=.935,h=(l,c,f)=>[o.p[0]+o.d[0]*(s+l)+o.n[0]*c,f,o.p[1]+o.d[1]*(s+l)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,s-a,s+a,-.006,.028,r,n),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=s-a+l*a/2;Ao(t,e,c+.004,c+a/2-.004,r+.018,n-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const l of[-1,1]){const c=s+l*a,f=s+l*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,r,3)}const m=l=>n-.1*(l/a)**2;for(let l=0;l<16;l++){const c=a*(l/8-1),f=a*((l+1)/8-1),v=m(c),i=m(f);t.painted.quad(h(f,.345,i),h(c,.345,v),h(c,.345,3),h(f,.345,3)),t.painted.quad(h(f,.345,i),h(f,0,i),h(c,0,v),h(c,.345,v))}const g=(l,c,f,v)=>{e(t.painted,s-l,s+l,0,c,f,v),t.painted.quad(h(-l,0,f),h(-l,c,f),h(l,c,f),h(l,0,f))};g(1.04,.915,3,3.105),g(1.165,1.018,3.105,3.18)}function k4(t,o,e,s){if(!Pc(o))return;const r=3.4,n=5.45;e(t.timberDark,s-.424,s+.424,.016,.039,r,n);for(const l of[-1,1]){const c=s+l*.212;Ao(t,e,c-.206,c+.206,r+.008,n-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(l,c,f)=>[o.p[0]+o.d[0]*(s+l)+o.n[0]*f,c,o.p[1]+o.d[1]*(s+l)+o.n[1]*f],d=l=>n-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),f=.85*((l+1)/13-.5),v=d(c),i=d(f);t.painted.quad(a(f,i,.17),a(c,v,.17),a(c,n,.17),a(f,n,.17)),t.painted.quad(a(f,i,.17),a(f,i,0),a(c,v,0),a(c,v,.17))}const h=(l,c,f,v)=>{e(t.painted,s-l,s+l,0,c,f,v),t.painted.quad(a(-l,f,0),a(-l,f,c),a(l,f,c),a(l,f,0))};h(.61,.25,n+.17,n+.228),h(.533,.182,n+.228,n+.352),h(.688,.32,n+.352,n+.422);const p=(l,c,f)=>[a(-l,f,0),a(l,f,0),a(l,f,c),a(-l,f,c)],m=p(.56,.226,n+.422),g=p(.406,.136,n+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(m[l],m[c],g[c],g[l])}t.painted.quad(g[0],g[1],g[2],g[3]),e(t.painted,s-.95,s+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)Nh(o,s-.91+l*.12,3.755,.91)}function z4(t,o){const e=mo.awnings.find(l=>l.id==="np-awning-blue-stripes"),s=qo(o),r=o.len/2,n=o.len*75/328,a=(l,c,f)=>[o.p[0]+o.d[0]*l+o.n[0]*c,f,o.p[1]+o.d[1]*l+o.n[1]*c],d=Po,h=d+e.height+e.drop,p=h+.17,m=Math.min(o.H-.35,5.54);for(const[l,c]of[[d,h-.44],[p,m]]){s(t.timberDark,r-n,r+n,-.01,.024,l,c+.105);for(let x=0;x<4;x++){const y=r-n+x*n/2;Ao(t,s,y+.005,y+n/2-.005,l,c,.022)}for(const x of[-1,1]){const y=r+x*(n+.105);s(t.painted,y-.105,y+.105,-.01,.155,l,c+.12)}const f=n+.21,v=x=>c+.095*(1-((x-r)/f)**2),i=l===p?.32:.21,w=l===p?.224:.2;for(let x=0;x<16;x++){const y=r-f+x*f/8,k=y+f/8,z=v(y),S=v(k),u=t.painted;u.quad(a(k,.16,S),a(y,.16,z),a(y,.16,z+.15),a(k,.16,S+.15)),u.quad(a(k,.16,S),a(k,0,S),a(y,0,z),a(y,.16,z)),u.quad(a(k,i,S+.15),a(y,i,z+.15),a(y,i,z+w),a(k,i,S+w)),u.quad(a(k,i,S+w),a(y,i,z+w),a(y,0,z+w),a(k,0,S+w)),u.quad(a(k,i,S+.15),a(k,.16,S+.15),a(y,.16,z+.15),a(y,i,z+.15))}for(const x of[-1,1]){const y=r+x*f;if(l===p){const k=(z,S,u)=>{const[M,P]=x>0?[0,z]:[z,0];t.painted.quad(a(y,M,S),a(y,P,S),a(y,P,u),a(y,M,u))};k(.16,c,c+.15),k(i,c+.15,c+w)}else s(t.painted,y-.006,y+.006,0,.21,c,c+.2)}}const g=(l,c,f,v,i,w,x)=>{s(l,c-f,c+f,v,i,w,x),l.quad(a(c-f,v,w),a(c-f,i,w),a(c+f,i,w),a(c+f,v,w))};for(const l of[-1,1]){const c=r+l*(n+.105),f=d+1.69;g(t.painted,c,.045,.15,.182,f-.02,f+.22),g(t.painted,c,.017,.18,.3,f+.18,f+.21),g(t.painted,c,.018,.271,.303,f+.14,f+.19),g(t.painted,c,.087,.202,.372,f+.112,f+.15),g(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const v of[-1,1])for(const i of[-1,1]){const w=.287+i*.063;g(t.painted,c+v*.063,.009,w-.009,w+.009,f-.107,f+.112)}g(t.painted,c,.078,.21,.364,f-.14,f-.107),g(t.painted,c,.024,.263,.311,f-.19,f-.14)}g(t.painted,r,n+.26,-.01,.275,p-.1,p);for(const l of[p+.06,p+.76]){s(t.ironB,r-n-.08,r+n+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const f=r+c*(n+.07);s(t.ironB,f-.012,f+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=r+l*n/8;s(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),l%2===0&&Math.abs(l)<8&&Nh(o,c,p+.39,.228)}}function S4(t){const o=mo.arches.find(k=>k.id==="np-alley-arch"),[e,s]=o.from,[r,n]=o.to,a=Math.hypot(r-e,n-s),d=a/2,h=o.depth/2,p=(r-e)/a,m=(n-s)/a,g=(d*d+o.rise*o.rise)/(2*o.rise),l=k=>o.height+o.rise-g+Math.sqrt(g*g-k*k),c=(p*(-184.11-r)+m*(4.2-n))/(-m*(-184.11-r)+p*(4.2-n)),f=k=>Math.max(-h,(k-d+.002)/c),v=(k,z,S)=>[e+p*(k+d)-m*z,S,s+m*(k+d)+p*z],i=t.painted,w=k=>[v(k,f(k),l(k)),v(k,h,l(k)),v(k,h,l(k)-.04),v(k,f(k),l(k)-.04)],x=Array.from({length:33},(k,z)=>a*z/32-d);x.push(d-.002-h*c),x.sort((k,z)=>k-z);let y=w(-d);i.quad(y[3],y[2],y[1],y[0]);for(const k of x.slice(1)){const z=w(k);for(let S=0;S<4;S++){const u=(S+1)%4;i.quad(y[S],y[u],z[u],z[S])}y=z}i.quad(y[0],y[1],y[2],y[3]);for(const k of[-1,1]){const z=k*(d-.05),S=.037,u=[[-S,-S],[-S,S],[S,S],[S,-S]],M=u.map(([A,E])=>v(z+A,E,-.03)),P=u.map(([A,E])=>v(z+A,E,l(z+A)-.035));for(let A=0;A<4;A++){const E=(A+1)%4;i.quad(M[A],M[E],P[E],P[A])}i.quad(P[0],P[1],P[2],P[3])}}function gi(t,o=!1,e=!1){const s=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(x=>x.id===s),[n,a]=r.wall,d=Math.hypot(a[0]-n[0],a[1]-n[1]),h=[(a[0]-n[0])/d,(a[1]-n[1])/d],p=r.out,m=qo({p:n,d:h,n:p}),g=o||e?r.depth:Math.min(1.85,r.depth),l=(o?Po:1.22-.82)+r.height+r.drop,c=l-r.drop*g/r.depth,f=new Ze,v=(x,y,k)=>[n[0]+h[0]*x+p[0]*y,k,n[1]+h[1]*x+p[1]*y],i=v(0,g,c),w=v(d,g,c);if(f.quad(i,w,v(d,0,l),v(0,0,l)),o){const y=k=>.205-.015*Math.cos(k*Math.PI/4);for(let k=0;k<120;k++){const z=d*k/120,S=d*(k+1)/120;f.quadUV(v(z,g,c-y(k)),v(S,g,c-y(k+1)),v(S,g,c),v(z,g,c),[z,-y(k)],[S,-y(k+1)],[S,0],[z,0])}}else f.quad(v(0,g,c-.22),v(d,g,c-.22),w,i);m(t.painted,0,d,-.018,.065,l-.055,l+.028),m(t.painted,0,d,g-.072,g+.008,c-.04,c+.02);for(const x of[.06,d-.06])m(t.ironB,x-.014,x+.014,-.01,.046,c-.04,l),m(t.ironB,x-.014,x+.014,.045,g-.06,c-.035,c-.008);return f}function $h(t,o,e,s,r,n,a,d){for(const f of[e,s-.05])o(d,f,f+.05,a,a+.035,r,n);for(const f of[r,n-.06])o(d,e+.05,s-.05,a,a+.035,f,f+.06);const h=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,m=s-.046,g=(f,v,i)=>[t.p[0]+f*t.d[0]+(a+v)*t.n[0],i,t.p[1]+f*t.d[1]+(a+v)*t.n[1]],l=Math.round((n-r-.12)/.055),c=(n-r-.12)/l;for(let f=0;f<l;f++){const v=r+.06+f*c,i=[[.033,v],[.011,v+c],[.002,v+c],[.024,v]];for(let w=0;w<4;w++){const[x,y]=i[w],[k,z]=i[(w+1)%4],S=h?p:m,u=h?m:p;d.quad(g(S,x,y),g(u,x,y),g(u,k,z),g(S,k,z))}}}function P4(t,o,e){const[s,r]=mo.awnings.find(p=>p.id==="np-awning-grey").wall,n=((s[0]+r[0])*.5-o.p[0])*o.d[0]+((s[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(s[0]-r[0],s[1]-r[1])*.3,d=Ys,h=d+2.21;e(t.glass,n-a,n+a,-.01,.012,d,h),e(t.timberDark,n-.028,n+.028,.008,.052,d,h),e(t.timberDark,n-a,n+a,.008,.05,d,d+.095),e(t.timberDark,n-a,n+a,.008,.05,h-.074,h),e(t.painted,n-a-.08,n+a+.08,-.008,.135,d,d+.031),e(t.painted,n-a-.08,n+a+.08,-.008,.118,h,h+.093);for(const p of[-1,1]){const m=n+p*a;e(t.timberDark,m-.04,m+.04,-.008,.077,d+.03,h);const g=m-p*.05;e(t.timber,g-.012,g+.012,.01,.038,d+.095,h-.074),e(t.timberDark,g-.009,g+.009,.037,.048,d+.095,h-.074);const l=m+p*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,d+.05,h-.02),$h(o,e,l-.184,l+.184,d+.05,h-.02,.022,t.timber);for(const c of[d+.26,h-.26])e(t.ironB,m-.054,m+.054,.036,.086,c,c+.047)}}function A4(t,o,e,s,r){const n=a=>{const d=a.map(([c,f,v])=>{const i=(w,x)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*x,c,o.p[1]+o.d[1]*(e+w)+o.n[1]*x];return[i(f,v),i(-f,v),i(-f,-.008),i(f,-.008)]}),h=t.painted,[p,m,g,l]=d[0];h.quad(l,g,m,p);for(let c=1;c<d.length;c++){const f=d[c-1],v=d[c];for(let i=0;i<3;i++)h.quad(f[i],f[i+1],v[i+1],v[i])}h.quad(...d[d.length-1])};n([[s-.45,1.18,.29],[s-.405,1.18,.29],[s-.37,1.105,.18],[s-.27,1.105,.18],[s-.24,1.18,.295],[s-.19,1.18,.295],[s-.16,1.105,.18],[s-.095,1.105,.18],[s-.035,1.21,.335],[s+.009,1.21,.335]]),n([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function I4(t,o,e,s){const r=qo(o),n=o.len;if(n<1.4)return;const a=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,h=m4.some(({box:[l,c,f,v],facing:i})=>a>=l&&a<=f&&d>=c&&d<=v&&i[0]*o.n[0]+i[1]*o.n[1]>.5),p=Math.max(1,Math.floor((n-.6)/2.5)),m=n/p,g=o.H>4.5;for(let l=0;l<p;l++){const c=m*(l+.5),f=Ci(o),v=l===0&&f?3.62:3.4,i=v4(o),w=o.kind==="pool"&&Pc(o),x=f&&l===0||i||w?tn([...Object.values(t).map(z=>z.idx),K0]):void 0,y=e();if(y<.42?(un(t,r,c,.95,.85,1.95),e()<.6&&(Ao(t,r,c-.46,c-.01,.86,1.94,.008),Ao(t,r,c+.01,c+.46,.86,1.94,.008)),ic(t,r,c,.95,.85,1.95,.26),e()<.5&&Ch(t,r,c+.85,.32)):y<.62?c4(t,r,c,e()<.5?1:1.4,e):y<.78&&(un(t,r,c,.6,1.25,1.85),ic(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&y<.78&&e()<.6&&!h&&!i){const z=Math.min(1,m*.42);s4(t,o,c-z,c+z,2.45,1.15)}x&&(x(),w?M4(t,o,r,c):i?w4(t,o,r):P4(t,o,r));const k=f||i?tn([...Object.values(t).map(z=>z.idx),K0]):void 0;if(g&&o.kind==="pool"&&e()<.5)h?un(t,r,c,.85,v,5.45):a4(t,o,c,3.3,Math.min(1.9,m*.8));else if(g){const z=e();if(z<.55){un(t,r,c,.9,3.55,4.85);const S=k2(e)*1.3+.15,u=k2(e)*1.3+.15;M2(t,o,c-.58,.46,3.55,4.85,Math.PI-S,1),M2(t,o,c+.58,.46,3.55,4.85,u,1)}else z<.75?h?un(t,r,c,.85,v,5.45):f4(t,r,c,3.3):z<.85&&(un(t,r,c,.9,3.55,4.85),Ao(t,r,c-.46,c-.01,3.56,4.84,.06),Ao(t,r,c+.01,c+.46,3.56,4.84,.06))}if(k==null||k(),g&&f&&l!==1){const z=l===0?n*39/355:.75,S=v+1.24;un(t,r,c,z*2,v,S);for(const u of[-1,1])if(l===0){for(const P of[0,1]){const A=c+u*(P*z/2+.006),E=c+u*((P+1)*z/2-.006);$h(o,r,Math.min(A,E),Math.max(A,E),v+.012,S-.005,.026,t.timberDark)}const M=c+u*z;r(t.timberDark,Math.min(c,M),Math.max(c,M),.056,.071,v+.58,v+.64)}else{const M=c+u*(z+.12),P=M+u*.32;r(t.timberDark,Math.min(M,P),Math.max(M,P),-.005,.012,v,S),Ao(t,r,Math.min(M,P),Math.max(M,P),v,S,.012,t.timberDark)}l===2&&A4(t,o,c,v,S)}g&&o.kind==="pool"&&k4(t,o,r,c),l%3===1&&e()<.7&&p4(t,r,Math.min(n-.3,c+m*.5),2.25,s,o)}n>3&&e()<.75&&Ri(t,r,.25,o.H),n>7&&e()<.5&&Ri(t,r,n-.25,o.H)}function k2(t){return t()}function Ni(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function u1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,a=o.H-.06,d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],h=d(-.05,.55),p=d(o.len+.05,.55),m=d(o.len+.05,-r),g=d(-.05,-r),l=Math.hypot(.55+r,n);t.roof.quadUV([h[0],a,h[1]],[p[0],a,p[1]],[m[0],a+n,m[1]],[g[0],a+n,g[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([p[0],a-.05,p[1]],[h[0],a-.05,h[1]],[g[0],a+n-.05,g[1]],[m[0],a+n-.05,m[1]]),t.soffit.quad([h[0],a-.05,h[1]],[p[0],a-.05,p[1]],[m[0],a+n-.05,m[1]],[g[0],a+n-.05,g[1]]);const c=qo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let i=.1;i<0;i+=.21){const w=new Lo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*i-o.n[0]*.028,a+.018,v+o.d[1]*i-o.n[1]*.028),Fa.push(w)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+n),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+n-.02,a+n+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+n+.07,a+n+.12);for(const f of[-.05,o.len+.05]){const v=d(f,.55),i=d(f,-r);t.stucco.quad([v[0],a-.05,v[1]],[i[0],a-.05,i[1]],[i[0],a+n-.03,i[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[i[0],a+n-.03,i[1]],[i[0],a-.05,i[1]],[v[0],a-.05,v[1]])}}function sa(t,o,e,s,r,n,a,d){const h=new hs;h.moveTo(-e,s),h.lineTo(-n,s),h.lineTo(-n,a),h.absarc(0,a,n,Math.PI,0,!0),h.lineTo(n,s),h.lineTo(e,s),h.lineTo(e,r),h.lineTo(-e,r),h.lineTo(-e,s);const p=new Gs(h,{depth:d,bevelEnabled:!1,curveSegments:28}),[m,g]=pt(t,o,0),l=new Y0().makeBasis(new rt(t.az,0,-t.ax),new rt(0,1,0),new rt(t.ax,0,t.az));return l.setPosition(m,0,g),p.applyMatrix4(l),p}function s0(t,o,e,s,r,n,a,d){const[h,p]=pt(o,(e+s)/2,(r+n)/2);t.obox(h,p,o.ax,o.az,s-e,n-r,a,d)}function _4(t){const e=new Ze,s=new Io;s.name="architecture";const r=new Ze,n={stucco:new Ze,painted:new Ze,glass:new Ze,timber:new Ze,timberDark:new Ze,ironG:new Ze,ironB:new Ze,terra:new Ze,eaveClay:new Ze,roof:new Ze,lantern:new Ze,ceramic:new Ze,rubber:new Ze,soffit:new Ze,pane:new Ze,awning:new Ze,shutterG:new Ze,coir:new Ze,hose:new Ze},a=[],d=[],h=[],p=[],m=a0(O0.origin,O0.along),g=[];K0=[],Fa=[];const l=o4();for(const et of T3)l.push([$o(et)]);l.push([$o(Eu)]);const c=xs.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[$o(et.ring),...et.holes.map($o)]);let f=[];try{f=wi.difference(wi.union(c[0],...c.slice(1)),...l)}catch(et){console.warn("pilot: clipping failed",et),f=c.map(zt=>zt)}const v=(et,zt)=>{for(const ut of xs)if(C0(et,zt,ut.ring)){const Et=ds(ut.id)/4294967296;return ut.floors>=2?5.75+Et*.5:ut.floors===1?3.15+Et*.3:2.6}return 5.9};for(const et of f){const zt=et[0];if(Math.abs(Vo(zt))<1.5)continue;let ut=0,Et=0;for(const te of zt)ut+=te[0],Et+=te[1];ut/=zt.length,Et/=zt.length;let Ct=v(ut,Et);if(!C0(ut,Et,zt)){const te=zt[0],ue=zt[1];Ct=v((te[0]+ue[0])/2+.01,(te[1]+ue[1])/2+.01)}n.stucco.seed=ds(String(ut.toFixed(1)))%997/997;const Lt=Ot(ds(ut.toFixed(1)+"/"+Et.toFixed(1)))()<.62,Vt=et.map((te,ue)=>{const he=te.slice(0,-1),Xe=Vo(he);return(ue===0?Xe>0:Xe<0)?he:he.slice().reverse()}),Xt=Vt[0],oe=Xt.findIndex(te=>lc(te,Dr[0])),re=oe>=0&&[...ga,Dr[3]].every((te,ue)=>lc(te,Xt[(oe+ue)%Xt.length]));re&&b4(n,Ct);for(const te of Vt)for(let ue=0;ue<te.length;ue++){const he=re&&te===Xt&&(ue-oe+te.length)%te.length<ga.length,Xe=he?Vh:Ct,xe=te[ue],Jt=te[(ue+1)%te.length],Re=Jt[0]-xe[0],e0=Jt[1]-xe[1],Qe=Math.hypot(Re,e0);if(Qe<.05)continue;const v0=[Re/Qe,e0/Qe],ne=[v0[1],-v0[0]],[be,Ge]=we(yo,(xe[0]+Jt[0])/2,(xe[1]+Jt[1])/2),Pe=be>-2&&be<32&&Math.abs(Ge)<12?r:n.stucco,We=Fh(xe,Jt),_e=xu(xe,Jt,Ct),Te=Wh(xe,Jt),Fe=Gu(xe,Jt);Fe?Tu(n,{p:xe,d:v0,n:ne,len:Qe,H:Ct},Fe,d):We?i4(n,{p:xe,d:v0,n:ne,len:Qe,H:Ct},We==="loggia"):!_e&&Te!=="traced"&&Pe.quad([Jt[0],-.02,Jt[1]],[xe[0],-.02,xe[1]],[xe[0],Xe,xe[1]],[Jt[0],Xe,Jt[1]],0,-.02);const Ue=(xe[0]+Jt[0])/2+ne[0]*.5,Ce=(xe[1]+Jt[1])/2+ne[1]*.5;if(j3(Ue,Ce))continue;let Ne="back";for(const pe of gn)ys(pe,Ue,Ce).d<pe.front+.6&&(Ne="lane");Ue>x0.x0&&Ue<x0.x1&&Ce>x0.z0&&Ce<x0.z1&&(Ne="pool");{const pe=Ce>68?Gi:Ei,Je=pe[0]-Ue,u0=pe[1]-Ce,m0=Math.hypot(Je,u0);Ne==="back"&&m0<30&&(Je*ne[0]+u0*ne[1])/m0>.55&&Qe>2.5&&(Ne="pool")}const At=on(Uo[0],Ue,Ce,.6)||on(Uo[1],Ue,Ce,.8)||on(Uo[3],Ue,Ce,.8);At&&(Ne="back");const Se=d3(Ue,Ce)||_e||Te==="traced"?tn([...Object.values(n).map(pe=>pe.idx),K0,Fa,d]):void 0,ge={p:xe,q:Jt,d:v0,n:ne,len:Qe,H:Ct,kind:Ne};let de=.2;{const pe=(xe[0]+Jt[0])/2,Je=(xe[1]+Jt[1])/2;for(;de<8&&C0(pe-ne[0]*de,Je-ne[1]*de,zt);)de+=.2}if(Ne==="back"&&!At&&te===Vt[0]&&Qe>2.4){const pe=(xe[0]+Jt[0])/2+ne[0]*1.6,Je=(xe[1]+Jt[1])/2+ne[1]*1.6;let m0=pe>M1.x0-12&&pe<M1.x1+12&&Je>M1.z0-12&&Je<M1.z1+12&&!y2(f,pe,Je);for(const b0 of Uo)on(b0,pe,Je,.6)&&(m0=!1);m0&&h4(n,ge,Ot(ds("b"+xe[0].toFixed(2)+","+xe[1].toFixed(2))))}if(g4(ge))z4(n,ge),h.push({p:xe,q:Jt,n:ne,top:Math.min(Ct,3.2)});else if(Ne==="lane"||Ne==="pool"){const pe=Ot(ds(xe[0].toFixed(2)+","+xe[1].toFixed(2))),Je=Fe||mi(ge)?tn([...Object.values(n).map(u0=>u0.idx),K0,d]):void 0;I4(n,ge,pe,d),Je==null||Je(),mi(ge)&&(un(n,qo(ge),ge.len/2,1.7,Ys,Ys+2.19),y4(n,ge)),pe()<.35&&Qe>2&&h.push({p:xe,q:Jt,n:ne,top:Math.min(Ct,3.2),hidden:!!Fe,shadeHost:Ci(ge)})}he||te!==Vt[0]||(Te||mi(ge)||Ci(ge)||x4(ge)||Pc(ge)?Ni(n,ge):Lt||Ne==="lane"||Ne==="pool"?Qe>.8&&u1(n,ge,de/2-.05):We==="loggia"?l4(n,ge):Qe>.3&&Ni(n,ge)),Se==null||Se()}if(Lt&&Math.abs(Vo(zt))>28&&C0(ut,Et,zt)){const te=Ot(ds("ch"+ut.toFixed(1))),ue=ut+(te()-.5)*1.5,he=Et+(te()-.5)*1.5;C0(ue,he,zt)&&d4(n,ue,he,Ct-.1,1.7+te()*.5)}try{const te=re?Dr.slice(0,3).concat([...Xt.slice(oe),...Xt.slice(0,oe)].slice(ga.length)):Xt;n.painted.horizontal(te,Ct,!0,void 0,Vt.slice(1))}catch{}}const i=ze,w=6.15,x=pn;n.painted.horizontal(G0(i,0,x,-r0-.26,r0+.26),vs,!1),s0(n.stucco,i,0,x,-r0-.3,r0+.3,vs,w);const{risers:y,rampLength:k,rampAcross:z}=so.level,S=(et,zt,ut,Et)=>{const Ct=G0(i,et,zt,ut,Et);for(let Lt=0;Lt<4;Lt++){const[Vt,Xt]=Ct[Lt],[oe,re]=Ct[(Lt+1)%4];n.terra.quad([Vt,0,Xt],[Vt,He,Xt],[oe,He,re],[oe,0,re])}n.terra.horizontal(Ct,0,!1)};S(y[2]+.04,x,-r0,z[0]),S(so.level.rampLength,x,z[0],r0),S(Q0.a0,Q0.a1,-Q0.hw,Q0.hw);const u=He/y.length;for(let et=0;et<2;et++){const zt=y[et];s0(n.painted,i,zt,y[et+1],-r0,z[0],0,(et+1)*u-.03),s0(n.terra,i,zt+.04,y[et+1],-r0,z[0],(et+1)*u-.03,(et+1)*u),s0(n.painted,i,zt,zt+.04,-r0,z[0],(et+1)*u-.03,(et+1)*u+.004)}s0(n.painted,i,y[2],y[2]+.04,-r0,z[0],0,He+.004);{const et=z[0],zt=r0,ut=pt(i,0,et),Et=pt(i,0,zt),Ct=pt(i,k,et),Lt=pt(i,k,zt);n.rubber.quad([ut[0],.005,ut[1]],[Et[0],.005,Et[1]],[Lt[0],He,Lt[1]],[Ct[0],He,Ct[1]]),n.painted.quad([ut[0],0,ut[1]],[Ct[0],0,Ct[1]],[Ct[0],He,Ct[1]],[ut[0],.005,ut[1]])}const M=new Set,P=[];P.push(sa(i,-.3,r0+.3,0,w,r0-.05,1.72,.3)),P.push(sa(i,x-.3,r0+.3,He-.01,w,1.15,He+1.42,.32));for(const[et,zt]of[[x-.36,x-.3],[x+.02,x+.08]])for(const ut of[-1,1]){const Et=ut<0?-r0:1.15,Ct=ut<0?-1.15:r0;s0(n.painted,i,et,zt,Et,Ct,He+1.37,He+1.45),n.painted.horizontal(G0(i,et,zt,Et,Ct),He+1.37,!1)}for(const et of[-1,1])s0(n.painted,i,x-.36,x+.08,et*1.15-.04,et*1.15+.04,He+1.37,He+1.45);for(const et of[-1,1])s0(n.painted,i,-.36,-.28,et*(r0-.05),et*(r0+.3),1.67,1.75);const A=Q0;s0(n.stucco,i,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const E=(et,zt,ut,Et,Ct,Lt,Vt)=>{const Xt=Ct>0?Math.min(ut,A.a1-.205):ut;s0(et,i,zt,Xt,A.hw-Ct,A.hw-Et,Lt,Vt),Lt>0&&et.horizontal(G0(i,zt,Xt,A.hw-Ct,A.hw-Et),Lt,!1)},j=.165;E(n.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let _=A.a0;for(const[et,zt,ut,Et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ct=et-zt,Lt=et+zt;E(n.stucco,_,Ct,-j,0,0,3.4),E(n.terra,Ct,Lt,-j,0,0,He+.04);const Vt=new hs;Vt.moveTo(-zt,ut),Vt.quadraticCurveTo(0,ut+2*Et,zt,ut),Vt.lineTo(zt,3.4),Vt.lineTo(-zt,3.4),Vt.closePath();const Xt=new Gs(Vt,{depth:j,bevelEnabled:!1,curveSegments:16}),[oe,re]=pt(i,et,A.hw);Xt.applyMatrix4(new Y0().makeBasis(new rt(i.ax,0,i.az),new rt(0,1,0),new rt(i.cx,0,i.cz)).setPosition(oe,0,re)),P.push(Xt);for(let te=0;te<8;te++){const ue=1.38+.084*te;E(n.ceramic,et-.04,et+.04,-j,-j+.012,ue,ue+.081)}_=Lt}E(n.painted,11.4,12.16,0,.07,2.52,2.63),E(n.painted,11.36,12.17,0,.1,2.63,2.68),E(n.stucco,_,12.33,-j,0,0,3.4),E(n.stucco,12.71,A.a1+.3,-j,0,0,3.4),E(n.stucco,12.33,12.71,-j,0,0,.82),E(n.stucco,12.33,12.71,-j,0,2.46,3.4),E(n.timberDark,12.33,12.71,-j,-.12,.82,2.46),ic(n,E,12.52,.38,.85,2.43,.095,!0);const I=v1.opening/2+v1.pierWidth/2,G=.075,T=I-v1.pierWidth/2,L=(T+G)/2,q=He+2,W=q-He-.06,C=W/2,F=A.a1;for(const et of[-I,0,I]){const zt=et===0?G:v1.pierWidth/2;s0(n.painted,i,F-.13,F+.13,et-zt,et+zt,He,q),s0(n.painted,i,F-.17,F+.17,et-zt-.04,et+zt+.04,q-.055,q)}const V=(et,zt,ut,Et,Ct,Lt,Vt=i)=>{const Xt=oe=>{const re=Math.abs(oe),te=re<Et?re/Et:1+(re-Et)/(ut-Et);return Ct+Lt*(.74-.26*Math.cos(te*Math.PI))};for(const oe of[!1,!0]){const re=new hs,te=oe?.36:.28;re.moveTo(-ut,oe?Xt(-ut)-.044:Ct);for(let xe=1;xe<=24;xe++){const Jt=ut*(xe/12-1);re.lineTo(Jt,oe?Xt(Jt)-.044:Ct)}for(let xe=24;xe>=0;xe--){const Jt=ut*(xe/12-1);re.lineTo(Jt,Xt(Jt)-(oe?0:.044))}re.closePath();const ue=new Gs(re,{depth:te,bevelEnabled:!1}),[he,Xe]=pt(Vt,et-te/2,zt);ue.applyMatrix4(new Y0().makeBasis(new rt(-Vt.cx,0,-Vt.cz),new rt(0,1,0),new rt(Vt.ax,0,Vt.az)).setPosition(he,0,Xe)),P.push(ue)}};V(F,0,A.hw,L,q,.16);for(const et of[-1,1]){const zt=et*L,ut=(T-G)/2,Et=zt-.0425,Ct=zt+.0425,Lt=q+.014;s0(n.ironB,i,F-.151,F-.138,Et,Ct,Lt,Lt+.08),n.ironB.horizontal(G0(i,F-.151,F-.138,Et,Ct),Lt,!1);const Vt=(re,te,ue,he)=>s0(n.ironB,i,F-te,F+te,zt+re-te,zt+re+te,He+ue,He+he);for(const re of[-1,1]){Vt(re*(ut-.02),.019,.05,W);const te=re*(ut-.02)*.63;Vt(te,.011,.05,C-.042),Vt(te,.011,C+.042,W);const[ue,he]=pt(i,F,zt+te),Xe=new us(.045,.01,6,16);Xe.rotateY(Math.atan2(-i.cz,i.cx)).translate(ue,He+C,he),K0.push(Xe),Vt(re*(ut-.02)*.31,.009,.05,W);for(const xe of[-1,1]){const Jt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Re,e0])=>{const[Qe,v0]=pt(i,F,zt+re*Re);return new rt(Qe,He+C+xe*e0,v0)});K0.push(new Ms(new Qn(Jt),14,.007,5,!1))}}Vt(0,.01,.05,W);const Xt=zt+et*(ut-.02),oe=zt-et*(ut-.055);s0(n.ironB,i,F-.041,F+.029,oe-.05,oe+.05,He+C-.15,He+C+.025);for(const re of[.17,W-.405]){s0(n.ironB,i,F-.031,F+.031,Xt-.049,Xt+.049,He+re,He+re+.045);const[te,ue]=pt(i,F-.028,Xt);K0.push(_n([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],te,He+re-.02,ue,10))}for(const re of[.05,W-.045])s0(n.ironB,i,F-.034,F+.034,zt-ut,zt+ut,He+re,He+re+.045)}const $=So,N=He+2.25;for(const et of[-1,1]){const zt=(Ct,Lt,Vt,Xt,oe,re,te)=>s0(Ct,i,Lt,Vt,et>0?Xt:-oe,et>0?oe:-Xt,re,te);zt(n.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,0,N),zt(n.painted,$.a0,$.a1+.3,$.hw-.04,$.hw+.34,N,N+.07),zt(n.painted,$.a0+.3,$.a1-.3,$.path,$.path+.1,He,He+.16);const ut=pt(i,et>0?$.a0+.4:$.a1-.4,et*$.hw),Et=pt(i,et>0?$.a1-.4:$.a0+.4,et*$.hw);h.push({p:ut,q:Et,n:[-i.cx*et,-i.cz*et],top:N+.05});for(let Ct=$.a0+.6;Ct<$.a1-.4;Ct+=.6){const[Lt,Vt]=pt(i,Ct,et*($.path+$.hw)/2+et*.05);p.push({x:Lt,z:Vt,nx:i.cx*et,nz:i.cz*et,width:$.hw-$.path-.12,lane:"garden",s:Ct})}}for(const et of[-1,1]){const zt=(Ct,Lt,Vt,Xt,oe,re,te)=>s0(Ct,i,Lt,Vt,et>0?Xt:-oe,et>0?oe:-Xt,re,te);zt(n.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),zt(n.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),zt(n.stucco,A.a1+.1,A.a1+.3,A.hw+.3,$.hw,0,6.14),zt(n.painted,A.a1+.08,A.a1+.32,A.hw+.32,$.hw,6.14,6.22),zt(n.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,N+.07,6.14),zt(n.painted,$.a0,$.a1+.3,$.hw-.025,$.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),Et=et>0?3.63:3.82;zt(n.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,Et,5.25);for(let Ct=0;Ct<2;Ct++){const Lt=ut-.395+.405*Ct;zt(n.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,Et+.04,5.21)}zt(n.terra,ut-.5,ut+.5,A.hw-.2,A.hw,Et-.065,Et),n.painted.horizontal(G0(i,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),Et-.065,!1);for(let Ct=-4;Ct<=4;Ct++)zt(n.ironB,ut+Ct*.11-.009,ut+Ct*.11+.009,A.hw-.168,A.hw-.15,Et,Et+.88);zt(n.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,Et+.88,Et+.915);for(const Ct of[ut-.46,ut+.44])zt(n.ironB,Ct,Ct+.02,A.hw-.14,A.hw,Et+.88,Et+.915)}{const ut=(Et,Ct,Lt,Vt,Xt,oe)=>s0(Et,i,27.85-Vt,27.85+Vt,-.52+Ct,-.52+Lt,Xt,oe);for(const Et of[-1,1]){const Ct=Et*.575;ut(n.painted,Math.min(.99*Et,1.54*Et),Math.max(.99*Et,1.54*Et),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Vt=Ct+Lt*.135;ut(n.ironB,Vt-.013,Vt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(n.ironB,Ct-.415,Ct+.415,.021,Lt,Lt+.04);if(Et<0)for(let Lt=0;Lt<6;Lt++){const Vt=Ct-.405+Lt*.135;s0(n.timber,i,27.85+.028,27.85+.075,-.52+Vt,-.52+Vt+.133,0,2.3)}}ut(n.painted,-.16,.16,.14,0,2.3),ut(n.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),s0(n.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),s0(n.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=xs.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,zt]=[...H.ring].sort((xe,Jt)=>we(i,...xe)[0]-we(i,...Jt)[0]).slice(0,2).sort((xe,Jt)=>we(i,...xe)[1]-we(i,...Jt)[1]),ut=zt[0]-et[0],Et=zt[1]-et[1],Ct=Math.hypot(ut,Et),Lt=Ct/2,Vt=a0([(et[0]+zt[0])/2,(et[1]+zt[1])/2],[Et,-ut]),Xt=(xe,Jt,Re,e0,Qe,v0,ne)=>s0(xe,Vt,Jt,Re,e0,Qe,v0,ne),oe=2.17,re=1.08,te=4.22,ue=5.7,he=6.06,Xe=2.2;P.push(sa(Vt,0,Lt,0,te,re,oe,.32)),Xt(n.stucco,.32,Xe,-Lt,Lt,oe+re,he),n.soffit.horizontal(G0(Vt,.32,Xe,-re,re),oe+re,!1),Xt(n.painted,0,.32,-Lt,Lt,ue,he),Xt(n.painted,-.035,.32,-.083,.083,te,ue),Xt(n.painted,-.055,0,-Lt,Lt,ue,ue+.07),Xt(n.painted,-.052,0,-Lt,Lt,te-.1,te),Xt(n.ironB,-.065,0,-.054,.054,3.55,3.92),Xt(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),Xt(n.pane,-.342,-.158,-.092,.092,3.51,3.83),Xt(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),Xt(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const xe of[-.092,.092])Xt(n.ironB,-.353,-.329,xe-.012,xe+.012,3.51,3.83);for(const xe of[-1,1]){const Jt=(Re,e0,Qe,v0,ne,be,Ge)=>Xt(Re,e0,Qe,xe>0?v0:-ne,xe>0?ne:-v0,be,Ge);Jt(n.stucco,.32,Xe,re,Lt,0,oe+re),Jt(n.painted,0,.32,Lt-.16,Lt,te,ue),Jt(n.timberDark,.12,.32,.083,Lt-.16,te,ue);for(let Re=0;Re<3;Re++){const e0=(Lt-.3)/3,Qe=.12+Re*e0;if(Re===2){Jt(n.timberDark,.065,.12,Qe,Qe+e0-.035,te+.06,ue-.065);for(let v0=0;v0<18;v0++){const ne=te+.092+.074*v0;Jt(n.timber,.043,.065,Qe+.023,Qe+e0-.058,ne,ne+.042)}}else Jt(n.glass,.1,.12,Qe,Qe+e0-.035,te+.06,ue-.065);Re<2&&Jt(n.timberDark,.085,.1,Qe,Qe+e0-.035,te+.67,te+.703)}}for(const xe of[-1,1]){const Jt=xe<0?-Lt+.16:.083,Re=xe<0?-.083:Lt-.16;Xt(n.painted,-.075,.12,Jt,Re,te,te+.045),n.painted.horizontal(G0(Vt,-.075,0,Jt,Re),te,!1)}for(let xe=0;xe<16;xe++){const[Jt,Re]=pt(Vt,-.589,(xe-7.5)*Ct/16),e0=new us(.074,.012,5,9,Math.PI);e0.rotateY(Math.atan2(-Vt.cz,Vt.cx)).translate(Jt,he-.081,Re),Fa.push(e0)}u1(n,{p:zt,d:[-Vt.cx,-Vt.cz],n:[-Vt.ax,-Vt.az],len:Ct,H:he},1.7)}s0(n.painted,i,$.a1-.032,$.a1+.232,-1.7,$.hw,N,N+.055),S($.a0,$.a1+.3,-1.7,$.hw),s0(n.painted,i,$.a1,$.a1+.2,-1.7,$.hw,He,N),h.push({p:pt(i,A.a0+.2,A.hw),q:pt(i,A.a1-.2,A.hw),n:[-i.cx,-i.cz],top:3.4}),h.push({p:pt(i,A.a1-.2,-A.hw),q:pt(i,A.a0+.2,-A.hw),n:[i.cx,i.cz],top:3.4});const Z=[],ht=[],gt=new Ze,jt=new Ze,Gt=(et,zt,ut,Et)=>{const[Ct,Lt]=pt(i,et,zt),Vt=new rt(-Math.sign(zt)*i.cx,0,-Math.sign(zt)*i.cz),Xt=new En().setFromUnitVectors(new rt(0,1,0),Vt),oe=_n([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Z.push(oe.applyQuaternion(Xt).translate(Ct,He+ut,Lt)),Z.push(new da(Et,14,10).translate(Ct+.045*Vt.x,He+ut,Lt+.045*Vt.z))};for(const{side:et,along:zt,width:ut,height:Et,bays:Ct}of r1){const Lt=(he,Xe,xe,Jt,Re,e0,Qe)=>s0(he,i,Xe,xe,et*r0-Math.max(et*Jt,et*Re),et*r0-Math.min(et*Jt,et*Re),He+e0,He+Qe),Vt=zt-ut/2,Xt=zt+ut/2,oe=6.55,re=ka/2,te=Ct[0]-re,ue=Ct[1]+re;for(const[he,Xe]of[[0,te],[Ct[0]+re,Vt-.1],[Xt+.1,Ct[1]-re],[ue,oe-.44],[oe+.44,x]])Lt(n.painted,he,Xe,-U1-.06,0,-He,2.65);Lt(gt,te,ue,-.025,.016,-.04,An),Lt(n.painted,Vt-.1,Xt+.1,-.3,0,Et+.08,2.65),n.painted.horizontal(G0(i,Vt-.1,Xt+.1,et*r0,et*(r0+.27)),He+Et+.08,!1),Lt(n.terra,Vt-.1,Xt+.1,-.26,-.025,0,An);for(const he of Ct){const Xe=he-re,xe=he+re,Jt=U1,Re=An;Lt(n.terra,Xe,xe,-Jt-.04,-.025,0,Re);const e0=new hs;e0.moveTo(-re,2.1),e0.quadraticCurveTo(0,2.32,re,2.1),e0.lineTo(re,2.65),e0.lineTo(-re,2.65),e0.closePath();const Qe=new Gs(e0,{depth:Jt+.05,bevelEnabled:!1,curveSegments:18}),[v0,ne]=pt(i,he,et*r0+Math.min(et,0)*(Jt+.05));Qe.applyMatrix4(new Y0().makeBasis(new rt(i.ax,0,i.az),new rt(0,1,0),new rt(i.cx,0,i.cz)).setPosition(v0,He,ne));const be=new i0(Qe,t.painted);be.castShadow=be.receiveShadow=!0,s.add(be);const Ge=et>0&&he===Ct[1],Pe=Ge?n.timberDark:n.timber,We=(_e,Te,Fe,Ue,Ce,Ne,At)=>Lt(_e,he+Te,he+Fe,Ue-Jt,Ce-Jt,Re+Ne,Re+At);We(n.timberDark,-re,re,-.07,-.015,0,2.14),We(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])We(n.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),We(Pe,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])We(Pe,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const Te=-.33+_e*.11,Fe=Pe.seed;for(const[Ue,Ce]of[[.1,.82],[.9,1.9]])Ge&&(Pe.seed=-(Ce-Ue)),We(Pe,Te,Te+.106,.008,.017,Ue,Ce);Pe.seed=Fe}We(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[Te,Fe]=pt(i,he+_e,et*(r0+Jt-.034));ht.push(new Lo(.011,.011,.36,10).translate(Te,He+Re+1.36,Fe));for(const At of[1.19,1.53]){const[Qt,Se]=pt(i,he+_e,et*(r0+Jt-.023));K0.push(new da(.017,10,6).translate(Qt,He+Re+At,Se))}const[Ue,Ce]=pt(i,he,et*(r0+Jt-.051)),Ne=new En().setFromUnitVectors(new rt(0,1,0),new rt(i.ax,0,i.az));ht.push(new Lo(.01,.01,.36,10).applyQuaternion(Ne).translate(Ue,He+Re+1.36+_e,Ce))}if(Gt(he-.32,et*(r0+Jt-.025),Re+.86,.03),Ge)Lt(n.terra,he-.307,he+.307,-.82,-.203,Re,Re+.004);else{Lt(n.painted,he-.37,he+.37,-.82,-.14,Re,Re+.004);const _e=(Te,Fe)=>{const Ue=et*(r0+Fe);jt.horizontal(G0(i,Te-.035,Te+.035,Ue-.035,Ue+.035),He+Re+.006,!0,(Ce,Ne)=>{const[At,Qt]=we(i,Ce,Ne);return[.5-et*(At-Te)/.07,.5+et*(Qt-Ue)/.07]})};for(let Te=0;Te<10;Te++)_e(he+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let Fe=1;Fe<=8;Fe++)_e(he+Te*.3285,.18+Fe*.073)}Lt(n.coir,he-.29,he+.29,-.81,-.22,Re+.004,Re+.019),Lt(n.painted,Xe,Xe+.022,-.46,-.38,1.16,1.25)}Lt(n.timberDark,Vt-.1,Xt+.1,-.25,-.19,An,Et+.08);for(const he of[Vt-.1,Xt])Lt(n.timberDark,he,he+.1,-.19,-.135,An,Et),Lt(n.timber,he+.016,he+.084,-.135,-.128,An,Et);Lt(n.timberDark,Vt-.1,Xt+.1,-.19,-.135,Et,Et+.08),Lt(n.timber,Vt-.084,Xt+.084,-.135,-.128,Et,Et+.064);for(const he of[Vt,zt]){const Xe=he+ut/2;Lt(n.timberDark,he+.004,Xe-.004,-.19,-.16,An+.004,Et);for(const[xe,Jt]of[[.12,.79],[.9,Et-.1]]){const Re=(Qe,v0)=>{const ne=he+.06+Qe,be=Xe-.06-Qe,Ge=xe+Qe,Pe=Jt-Qe,We=(Te,Fe)=>{const[Ue,Ce]=pt(i,Te,et*(r0+v0));return[Ue,He+Fe,Ce]},_e=[We(ne,Ge),We(be,Ge),We(be,Pe),We(ne,Pe)];return et===1?_e.reverse():_e};let e0=Re(0,.16);for(const[Qe,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ne=Re(Qe,v0);for(let be=0;be<4;++be){const Ge=(be+1)%4;(Qe===.028||Qe===.037?n.timber:n.timberDark).quad(e0[be],e0[Ge],ne[Ge],ne[be])}e0=ne}n.timber.quad(e0[0],e0[1],e0[2],e0[3],he,xe)}}for(const he of[-.042,.042])for(const Xe of[.24,.85,1.81]){const[xe,Jt]=pt(i,zt+he,et*(r0+.154));Z.push(_n([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],xe,He+Xe-.03,Jt,10))}Gt(zt+et*(ut/2-.042),et*(r0+.16),.85,.021),Lt(n.painted,oe-.44,oe+.44,-.3,0,0,.97),Lt(n.painted,oe-.44,oe+.44,-.3,0,2.08,2.65),n.painted.horizontal(G0(i,oe-.44,oe+.44,et*r0,et*(r0+.17)),He+2.08,!1),Lt(n.terra,oe-.46,oe+.46,-.25,.065,.96,1),n.terra.horizontal(G0(i,oe-.46,oe+.46,et*r0,et*(r0-.065)),He+.96,!1),Lt(n.timberDark,oe-.44,oe+.44,-.25,-.17,1,2.08),Ao(n,Lt,oe-.44,oe,1,2.08,-.16,n.timberDark),Ao(n,Lt,oe,oe+.44,1,2.08,-.16,n.timberDark),Lt(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])Lt(n.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])Lt(n.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const Xe=.198+.0224*he;Lt(n.painted,5.604,5.876,.004,.014,Xe,Xe+.019)}}const yt=new i0(Zn(ht),t.ironGreen);yt.name="elena-door-grilles",yt.castShadow=yt.receiveShadow=!0,s.add(yt);const $t=new i0(Zn(Z),t.brass);$t.name="elena-brass-knobs",s.add($t);const Bt=so.signs[0],[ye,Wt]=pt(i,Math.min(Bt.along,k-Bt.width/2-.05),r0);g.push({x:ye,z:Wt,y:He+Bt.up,nx:-i.cx,nz:-i.cz,text:Bt.text.join(" "),w:Bt.width});const ie=so.hatch;s0(n.painted,i,ie.along-ie.width/2,ie.along+ie.width/2,r0-.025,r0,ie.up-ie.height/2,ie.up+ie.height/2);const Me=new Ze;ui(n,i,so.lantern.along,vs,Me);const[ee,Ht]=pt(i,so.lantern.along,0),je=new i0(_n([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ee,vs-.386,Ht,16),t.ceramicWhite);je.name="elena-unlit-globe",s.add(je);{const et=pt(i,-.3,r0+.3),zt=pt(i,-.3,-r0-.3),ut=zt[0]-et[0],Et=zt[1]-et[1],Ct=Math.hypot(ut,Et),Lt=[ut/Ct,Et/Ct];u1(n,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Ct,H:w})}{const et=io.gateway,zt=et.opening[1],ut=et.thickness/2,Et=new hs;Et.moveTo(-zt-.16,0),Et.lineTo(-zt,0);const Ct=et.archCrown+.033;Et.lineTo(-zt,Ct),Et.lineTo(zt,Ct),Et.lineTo(zt,0),Et.lineTo(zt+.16,0),Et.lineTo(zt+.16,et.top-.13),Et.quadraticCurveTo(0,et.top+.13,-zt-.16,et.top-.13);const Lt=new Gs(Et,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(Le.ax,Le.az));const[Vt,Xt]=pt(Le,-ut,0);Lt.translate(Vt,0,Xt),M.add(Lt),P.push(Lt);const oe=(ne,be,Ge,Pe)=>{const We=new hs,_e=.145*(ne/.98)**2,Te=et.top-.005-_e-Ge;We.moveTo(-ne,Te),We.quadraticCurveTo(0,Te+2*_e,ne,Te),We.lineTo(ne,Te+Pe),We.quadraticCurveTo(0,Te+Pe+2*_e,-ne,Te+Pe);const Fe=new Gs(We,{depth:2*be,bevelEnabled:!1,curveSegments:24}),[Ue,Ce]=pt(Le,-be,0);return Fe.rotateY(Math.atan2(Le.ax,Le.az)).translate(Ue,0,Ce)},re=Zn([oe(.98,.21,0,.085),oe(.94,.178,.059,.063)]);M.add(re),P.push(re),s0(n.ironB,Le,-.141,.01,-zt,zt,et.archCrown,Ct+.002),n.ironB.horizontal(G0(Le,-.141,.01,-zt,zt),et.archCrown,!1);const te=n.ironB.seed;for(const[ne,be,Ge,Pe]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const We=Pe/2,_e=We-Ge;s0(n.ironB,Le,ne-We,ne+We,be-We,be+We,-.004,.002),n.ironB.seed=-3170,s0(n.ironB,Le,ne-_e,ne+_e,be-_e,be+_e,.002,.004),n.ironB.seed=te;for(const Te of[-1,1]){const Fe=ne+Te*(_e-.045);s0(n.ironB,Le,Fe-.018,Fe+.018,be-.006,be+.006,.004,.005)}}s0(n.ironB,Le,-3.45,-3.19,-.39,-.15,-.004,.002),n.ironB.seed=-3171;for(const ne of[-.39,-.164])s0(n.ironB,Le,-3.45,-3.19,ne,ne+.014,.002,.005);for(let ne=0;ne<9;ne++){const be=-3.45+.03*ne;s0(n.ironB,Le,be,be+.02,-.376,-.164,.002,.005)}n.ironB.seed=te;{const ne=zt+.146,be=ut+.005;s0(n.ceramic,Le,ut-.001,be,ne-.11,ne+.11,1.575,1.935);const Ge=(Pe,We,_e)=>{const[Te,Fe]=pt(Le,be+.002,ne+.081),[Ue,Ce]=pt(Le,be+.002,ne+.081-We);n.glass.quad([Te,Pe,Fe],[Ue,Pe,Ce],[Ue,Pe+_e,Ce],[Te,Pe+_e,Fe])};Ge(1.892,.157,.014);for(const[Pe,We]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ge(Pe,We,.009),Ge(Pe-.019,We*.81,.008);Ge(1.611,.169,.009)}for(const ne of et.points){const be=we(Le,ne[0],ne[1])[1],Ge=Math.sign(be),Pe=(de,pe,Je,u0,m0,b0,p0)=>s0(de,Le,pe,Je,Math.min(u0*Ge,m0*Ge),Math.max(u0*Ge,m0*Ge),b0,p0);Pe(n.painted,-ut,ut,zt+.16,Math.abs(be),0,et.height),Pe(n.painted,-ut-.025,ut+.025,zt+.14,Math.abs(be),1.99,2.06);for(const de of[-ut-.025,ut])n.painted.horizontal(G0(Le,de,de+.025,Ge*(zt+.14),be),1.99,!1);const We=_h(Ge),_e=pt(Le,We.a,We.c),Te=a0(_e,[We.da*Le.ax+We.dc*Le.cx,We.da*Le.az+We.dc*Le.cz]),Fe=(de,pe,Je,u0,m0)=>{s0(n.ironB,Te,de,pe,-Je,Je,u0,m0),n.ironB.horizontal(G0(Te,de,pe,-Je,Je),u0,!1)},Ue=.72/6,Ce=1.085;Fe(0,.75,.014,.045,.076),Fe(0,.75,.014,2.094,2.125);for(const de of[.015,.735])Fe(de-.014,de+.014,.015,.073,2.097);for(const de of[Ce-.335,Ce+.335])Fe(.026,.724,.009,de-.006,de+.006);for(let de=1;de<=5;de++){const pe=.015+Ue*de;if(de===1||de===5){Fe(pe-.007,pe+.007,.0055,.074,Ce-.041),Fe(pe-.007,pe+.007,.0055,Ce+.041,2.096);const[Je,u0]=pt(Te,pe,0);K0.push(new us(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(Je,Ce,u0))}else Fe(pe-.006,pe+.006,.005,.074,2.096)}for(const de of[-1,1])for(const pe of[-1,1]){const Je=u0=>{const m0=u0.map(([b0,p0])=>{const[M0,$0]=pt(Te,.375+de*b0,0);return new rt(M0,Ce+pe*p0,$0)});K0.push(new Ms(new Qn(m0),20,.0045,5,!1))};Je([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Je([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const de of[-1,1])Fe(.363,.387,.009,Ce+de*.244-.017,Ce+de*.244+.017);Pe(n.ironB,-.14,-.101,zt-.026,zt+.002,0,et.archCrown+.003);for(const de of[.23,1.54])Pe(n.ironB,-.22,-.112,zt-.037,zt+.04,de,de+.07),n.ironB.horizontal(G0(Le,-.22,-.112,Ge*(zt-.037),Ge*(zt+.04)),de,!1);const[Ne,At]=pt(Le,.16,Ge*1.01),[Qt,Se]=pt(Le,.16,Ge*2.38);if(h.push({p:[Ne,At],q:[Qt,Se],n:[-Le.ax,-Le.az],top:2.42,base:1.65}),Ge<0){const de=io.walls.find(N0=>N0.id==="elena-north-patio-east"),pe=de.doors[0],{from:Je,to:u0}=io.lane,m0=a0([Le.ox,Le.oz],[u0[0]-Je[0],u0[1]-Je[1]]),b0=we(m0,pe.at[0],pe.at[1])[0],p0=.87,M0=p0+de.thickness,$0=8.75,A0=pe.width+.18,F0=b0-A0/2,S0=(N0,k0,V0,Ln,Xo,zs,l1)=>s0(N0,m0,k0,V0,-Xo,-Ln,zs,l1);S0(n.stucco,.12,$0,p0,M0,-.012,de.height),S0(n.painted,.12,$0,p0-.012,M0+.014,de.height,de.height+.045),n.painted.horizontal(G0(m0,.12,$0,-p0,.012-p0),de.height,!1),S0(e,.14,$0,.748,p0+.01,-.005,.003);for(const N0 of[b0-A0,b0]){const k0=N0-pe.width/2,V0=N0+pe.width/2;S0(n.timberDark,k0,V0,p0-.014,p0+.012,0,pe.height);for(let Xo=0;Xo<9;Xo++){const zs=k0+Xo*pe.width/9;S0(n.timberDark,zs+.002,zs+pe.width/9-.002,p0-.023,p0-.014,.018,pe.height)}for(const Xo of[k0,V0-.055])S0(n.timberDark,Xo,Xo+.055,p0-.036,p0-.023,.008,pe.height);for(const Xo of[.015,.74,pe.height-.065])S0(n.timberDark,k0+.055,V0-.055,p0-.036,p0-.023,Xo,Xo+.058);const Ln=N0<F0?k0+.08:V0-.08;S0(n.ironB,Ln-.015,Ln+.015,p0-.068,p0-.022,.916,.95),S0(n.ironB,Ln-.028,Ln+.028,p0-.095,p0-.066,.905,.961)}for(const N0 of[F0-A0,F0,F0+A0])S0(n.painted,N0-.09,N0+.09,p0-.082,p0+.02,0,de.height+.065);S0(n.painted,F0-A0-.09,F0+A0+.09,p0-.079,p0+.03,pe.height,de.height+.065),n.painted.horizontal(G0(m0,F0-A0-.09,F0+A0+.09,-p0,.079-p0),pe.height,!1);const Wn=a0(pt(m0,F0,-.915),[m0.cx,m0.cz]);V(0,0,A0+.14,A0/2,de.height+.045,.25,Wn);const U0=F0+A0+.27;for(const[N0,k0,V0]of[[1.64,.105,.16],[1.38,.22,.113]])S0(n.ironB,U0-k0/2,U0+k0/2,p0-.014,p0+.003,N0-V0/2,N0+V0/2),S0(n.painted,U0-k0/2+.012,U0+k0/2-.012,p0-.018,p0-.014,N0-V0/2+.012,N0+V0/2-.012);S0(n.painted,U0-.034,U0+.034,p0-.025,p0+.002,1.035,1.145),S0(n.ironB,U0-.014,U0+.014,p0-.034,p0-.025,1.076,1.104);continue}const ge=1.36;Pe(n.painted,.13,8.75,ge,ge+.18,0,2.78),Pe(n.painted,.13,8.75,ge-.025,ge+.205,1.87,1.94);for(const de of[ge-.025,ge+.18])n.painted.horizontal(G0(Le,.13,8.75,de,de+.025),1.87,!1);{const m0=(k0,V0,Ln,Xo,zs,l1)=>k0.horizontal(G0(Le,V0,Ln,Xo,zs),l1,!1);Pe(n.timberDark,2.55,4.17,ge-.03,ge,.62,2.02);const b0=Math.round((2.02-.65)/.049),p0=(2.02-.65)/b0;for(let k0=0;k0<b0;k0++){const V0=.635+k0*p0;Pe(n.timber,2.55,4.17,ge-.045,ge-.03,V0,V0+p0-.009),m0(n.timber,2.55,4.17,ge-.045,ge-.03,V0)}const M0=2.55-.065,$0=4.17+.065;Pe(n.painted,M0,$0,ge-.22,ge,.51,.6),Pe(n.terra,2.55-.08,4.17+.08,ge-.24,ge,.6,.635),m0(n.painted,M0,$0,ge-.22,ge,.51),m0(n.terra,M0,$0,ge-.24,ge-.22,.6);for(const[k0,V0]of[[2.55-.08,M0],[$0,4.17+.08]])m0(n.terra,k0,V0,ge-.24,ge,.6);const A0=12,F0=.011,S0=n.ironG,Wn=2.02+.05;for(let k0=0;k0<=A0;k0++){const V0=2.55+1.62*k0/A0;Pe(S0,V0-F0,V0+F0,ge-.212,ge-.19,.63,Wn)}const U0=[.7,1.46,2.04],N0=.028;for(const k0 of U0){Pe(S0,2.55,4.17,ge-.22,ge-.185,k0,k0+N0),m0(S0,2.55,4.17,ge-.22,ge-.185,k0);for(const V0 of[2.55,4.17])Pe(S0,V0-.01,V0+.01,ge-.185,ge,k0,k0+N0),m0(S0,V0-.01,V0+.01,ge-.185,ge,k0)}}for(const de of ec)Pe(n.painted,de-.4,de+.4,.79,ge,0,.31),Pe(n.coir,de-.36,de+.36,.84,ge-.05,.31,.32)}{const be=(_e,Te,Fe,Ue,Ce,Ne,At)=>s0(_e,Le,-Ce,-Ue,-3.182+Te,-3.182+Fe,Ne,At);be(n.painted,-.503,.503,.146,.204,0,2.035),be(n.ironB,-.405,.405,.201,.21,.025,1.967);const Ge=n.timberDark.seed;n.timberDark.seed=15,be(n.timberDark,-.381,.381,.208,.231,.05,1.928);for(const _e of[-1,1]){const Te=_e*.346;be(n.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const Fe=_e*.447;be(n.painted,Fe-.043,Fe+.043,.202,.276,0,2.012)}for(const[_e,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])be(n.timberDark,-.313,.313,.228,.249,_e,Te);n.timberDark.seed=Ge,be(n.terra,-.429,.429,.188,.359,.004,.041),be(n.ironB,-.344,-.309,.244,.257,.883,1.014);const[Pe,We]=pt(Le,-.278,-3.182-.327);K0.push(new da(.031,10,8).translate(Pe,.969,We));for(const[_e,Te,Fe,Ue]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Ce=new hs;Ce.moveTo(-_e,Fe),Ce.quadraticCurveTo(0,Fe+.154,_e,Fe),Ce.lineTo(_e,Fe+Ue),Ce.quadraticCurveTo(0,Fe+Ue+.154,-_e,Fe+Ue),Ce.closePath();const Ne=new Gs(Ce,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[At,Qt]=pt(Le,-Te,-3.182);Ne.rotateY(Math.atan2(Le.ax,Le.az)).translate(At,0,Qt),M.add(Ne),P.push(Ne)}be(n.painted,-.452,.452,.152,.24,1.97,2.084)}const ue=Rr.walls.find(ne=>ne.id==="elena-north-corner-patio-wall");for(let ne=0;ne<2;ne++){const be=ue.points[ne],Ge=ue.points[ne+1],Pe=Math.hypot(Ge[0]-be[0],Ge[1]-be[1]),We=[(Ge[0]-be[0])/Pe,(Ge[1]-be[1])/Pe],_e=[We[1],-We[0]],Te={p:be,d:We,n:_e,H:ue.height},Fe=qo(Te);Fe(n.stucco,ne===1?.012:-.12,Pe,-ue.thickness,0,0,ue.height),Fe(n.painted,-.14,Pe+.14,-ue.thickness-.03,.04,ue.height,ue.height+.065);const Ue=(Ce,Ne=0)=>[be[0]+Ce*We[0]+Ne*_e[0],be[1]+Ce*We[1]+Ne*_e[1]];if(ne)u4(n,Te,s,t,d,Ir.lamp.out+ue.thickness/2);else{const{centre:Ce,y:Ne,tileW:At,words:Qt,gap:Se}=Ir.sign,[ge,de]=Ue(Ce-.04);g.push({x:ge,z:de,y:Ne,nx:_e[0],nz:_e[1],text:Qt.join(" "),w:Qt.join("").length*At+2*Se});const pe=ue.doors[0],Je=Math.hypot(pe.at[0]-be[0],pe.at[1]-be[1]);for(let u0=0;u0<10;u0++){const m0=Je+pe.width*(u0/10-.5);Fe(n.timberDark,m0,m0+pe.width/10-.003,0,.046,0,pe.height)}Fe(n.ironB,Je-.07,Je-.035,.04,.1,1.07,1.14)}for(const Ce of Ir.climbers.filter(Ne=>Ne.segment===ne))h.push({p:Ue(Ce.from),q:Ue(Ce.to),n:_e,top:Ce.base+Ce.height-.17,base:Ce.base,stemAt:ne===0?.36:void 0})}const he=O0.doorWidth/2;s0(n.painted,m,-2.5/2,O0.wallWidth/2,-.09,.09,0,O0.wallHeight+O0.rise);const Xe=n.painted.seed,xe=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const ne of O0.steps){s0(n.painted,m,-ne.width/2,ne.width/2,ne.front,ne.back,0,ne.top-.02),s0(n.painted,m,-ne.width/2+.001,ne.width/2-.001,ne.front+.002,ne.back-.001,ne.top-.02,ne.top-.003);for(let be=0;be<6;be++){const Ge=ne.width*(be/6-.5);s0(n.terra,m,Ge,Ge+ne.width/6-.004,ne.front,ne.back-.004,ne.top-.02,ne.top)}}n.painted.seed=Xe,n.terra.seed=xe;{const{height:ne,ring:be}=O0.bed,[Ge,Pe]=O0.steps,[We,_e]=we(m,be[0][0],be[0][1]),[Te,Fe]=we(m,...pt(g0,0,.92)),Ue=Pe.width/2,Ce=Ge.width/2+.14,Ne=-.18/2,At=(pe,Je)=>pt(m,pe,Je),Qt=[At(Ue,Ne),At(Ue,Pe.back),At(Ue,Ge.back),At(Ce-.003,Ge.back),At(Ce-.003,Fe-.003),At(Te,Fe-.003),At(Te,Ne)],Se=(pe,Je,u0)=>n.painted.quad([Je[0],u0,Je[1]],[pe[0],u0,pe[1]],[pe[0],ne,pe[1]],[Je[0],ne,Je[1]]);Se(Qt[1],Qt[2],Pe.top-.02);for(let pe=2;pe<Qt.length-1;pe++)Se(Qt[pe],Qt[pe+1],pe===2?Ge.top-.02:-.012);const ge=ne-.06,de=[At(Ce+.035,_e+.105),At(Ce+.035,Ge.back+.035),At(We+.014,Ge.back+.035),At(We+.014,Ne-.11),At(Te-.06,Ne-.11),At(Te-.06,_e+.105)];n.painted.horizontal(Qt,ne,!0,void 0,[de]);for(let pe=0;pe<de.length;pe++)Se(de[pe],de[(pe+1)%de.length],ge);n.coir.horizontal(de,ge)}{const{ring:ne,height:be}=O0.eastPlanter,[,,[Ge],[,Pe],[We]]=ne.map(([pe,Je])=>we(m,pe,Je)),[_e,Te,Fe]=O0.steps,Ue=-Te.width/2,Ce=-.18/2,Ne=(pe,Je)=>pt(m,pe,Je),At=We+.12,Qt=[Ne(Ue,Ce),Ne(Ue,Fe.front),Ne(Ue,Te.back-.004),Ne(Ue,_e.back),Ne(-_e.width/2,_e.back),Ne(Ge,_e.back),Ne(Ge,Pe+.03),Ne(Ge-.009,Pe+.009),Ne(Ge-.03,Pe),Ne(At,Pe),Ne(At,-1.119),Ne(We-.018,-1.119),Ne(We-.018,Ce),Ne(-2.5/2,Ce)],Se=(pe,Je,u0)=>{for(let m0=0;m0<u0;m0++){const[b0,p0]=pe[m0],[M0,$0]=pe[(m0+1)%pe.length],A0=Je[m0]??-.012;A0>=be||n.painted.quad([b0,A0,p0],[M0,A0,$0],[M0,be,$0],[b0,be,p0])}};Se(Qt,[Fe.top,Te.top-.02,Te.top,_e.top-.02],Qt.length-1);const ge=[Ne(We+.1,Pe+.12),Ne(Ge,Pe+.12),Ne(Ge,Ce-.09),Ne(We+.1,Ce-.09)];n.painted.horizontal(Qt,be,!0,void 0,[ge]);const de=be-.065;Se(ge,ge.map(()=>de),ge.length),n.coir.horizontal(ge,de)}{const ne=O0.rise,be=ne+O0.doorHeight,Ge=he-.054,Pe=Ge-.077,We=n.timberDark,_e=We.seed,Te=(pe,Je,u0)=>{const[m0,b0]=pt(m,pe,Je);return[m0,u0,b0]},Fe=[[ne+.009,ne+.124],[ne+.67,ne+.819],[be-.168,be-.079]];s0(We,m,-he,he,-.098,-.086,ne,be);for(const[pe,Je]of[[Fe[0][1],Fe[1][0]],[Fe[1][1],Fe[2][0]]]){const u0=Je-pe,m0=He+An+.1;We.seed=-u0;for(let b0=0;b0<4;b0++){const p0=Pe*(b0*.5-1),M0=p0+Pe*.5,$0=(F0,S0)=>[b0%2?.106-F0:F0,m0+(b0<2?S0:u0-S0)],A0=(F0,S0,Wn,U0,N0,k0)=>We.quadUV(Te(F0,S0,pe),Te(F0,S0,Je),Te(U0,N0,Je),Te(U0,N0,pe),$0(Wn,0),$0(Wn,u0),$0(k0,u0),$0(k0,0));A0(p0,-.098,0,p0+.005,-.108,.003),A0(p0+.005,-.108,.003,M0-.005,-.108,.103),A0(M0-.005,-.108,.103,M0,-.098,.106)}}We.seed=_e;for(const pe of[-1,1]){const Je=(u0,m0,b0,p0)=>s0(We,m,pe>0?u0:-m0,pe>0?m0:-u0,b0,-.097,ne,p0);Je(Pe,Ge,-.13,be-.079),Je(Ge+.009,he,-.125,be-.046),Je(Ge+.017,Ge+.032,-.142,be-.061)}s0(We,m,-he,he,-.125,-.097,be-.046,be),s0(We,m,-Ge-.032,Ge+.032,-.142,-.097,be-.061,be-.046),We.horizontal(G0(m,-Ge-.032,Ge+.032,-.142,-.098),be-.061,!1);for(const[pe,Je]of Fe){const u0=(m0,b0,p0,M0)=>We.quadUV(Te(-Pe,b0,m0),Te(-Pe,M0,p0),Te(Pe,M0,p0),Te(Pe,b0,m0),[m0,0],[p0,0],[p0,2*Pe],[m0,2*Pe]);u0(pe,-.098,pe,-.124),u0(pe,-.124,pe+.007,-.13),u0(pe+.007,-.13,Je-.007,-.13),u0(Je-.007,-.13,Je,-.124),u0(Je,-.124,Je,-.098)}const Ue=-Ge+.041,Ce=ne+.81;s0(n.ironB,m,Ue-.017,Ue+.017,-.141,-.128,Ce-.126,Ce+.058),s0(n.ironB,m,Ue-.009,Ue+.009,-.18,-.139,Ce-.009,Ce+.009),s0(n.ironB,m,Ue-.012,Ue+.079,-.184,-.17,Ce-.009,Ce+.009);const[Ne,At]=pt(m,Ue+.049,-.129),Qt=new rt(-m.cx,0,-m.cz),Se=new En().setFromUnitVectors(new rt(0,1,0),Qt),ge=_n([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);K0.push(ge.applyQuaternion(Se).translate(Ne,Ce-.091,At));for(const pe of[-he-O0.frame.width,he])s0(n.painted,m,pe,pe+O0.frame.width,-.15,.1,0,2.36);s0(n.painted,m,-he,he,-.15,.1,be,2.36),n.painted.horizontal(G0(m,-he,he,-.15,-.125),be,!1);const de=(pe,Je,u0,m0,b0)=>{const p0=$0=>{const A0=pe*($0/8-1),F0=.0275*(1+Math.cos(Math.PI*A0/pe)),S0=(Wn,U0)=>{const[N0,k0]=pt(m,A0,Wn);return[N0,U0+F0,k0]};return[S0(Je-.06,m0),S0(-Je,m0),S0(-Je,u0),S0(Je-.06,u0)]};let M0=p0(0);n.painted.quad(M0[0],M0[1],M0[2],M0[3]);for(let $0=1;$0<=16;$0++){const A0=p0($0);for(let F0=b0?0:1;F0<4;F0++){const S0=(F0+1)%4;n.painted.quad(M0[F0],A0[F0],A0[S0],M0[S0])}M0=A0}n.painted.quad(M0[3],M0[2],M0[1],M0[0])};de(O0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),de(O0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Jt=Rr.walls.find(ne=>ne.id==="cervantes-north-garden-wall-west"),[Re,e0]=Jt.points,Qe=a0(e0,[Re[0]-e0[0],Re[1]-e0[1]]),v0=Math.hypot(Re[0]-e0[0],Re[1]-e0[1]);s0(n.painted,Qe,0,v0,-.11,.11,0,Jt.height+y0),s0(n.painted,Qe,0,v0,-.14,.14,Jt.height+y0,Jt.height+y0+.065);for(const ne of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:pt(Qe,ne,-.13),q:pt(Qe,ne+2.12,-.13),n:[-Qe.cx,-Qe.cz],top:2.75,base:1.25});for(const ne of[-.535,-.175])s0(n.ironB,g0,-1.015,-.665,ne-.175,ne+.175,0,.004),s0(e,g0,-1.004,-.676,ne-.164,ne+.164,.004,.006);Oo.forEach((ne,be)=>{const Ge=y0*(be+1)/Oo.length,[Pe,We,_e,Te]=G0(g0,ne,Oo[be+1]??Fo,.02,.78),Fe=(Ue,Ce,Ne=0)=>n.painted.quad([Ue[0],Ne,Ue[1]],[Ce[0],Ne,Ce[1]],[Ce[0],Ge,Ce[1]],[Ue[0],Ge,Ue[1]],0,Ne);Fe(We,Pe),Fe(Te,_e),Fe(Pe,Te,y0*be/Oo.length),be===Oo.length-1&&Fe(_e,We),s0(e,g0,ne-.016,ne+.095,.01,.78,Ge-.043,Ge+.004)})}Au(n,t,s,g,h);const ae=po,Kt=6.05;s0(n.stucco,ae,Pn,cn,-L0-.3,-L0,0,Kt),s0(n.stucco,ae,Pn,cn,L0,L0+.3,0,Kt),s0(n.painted,ae,Pn,cn,-L0,L0,jn,jn+.25),s0(n.stucco,ae,Pn,cn,-L0-.3,L0+.3,Kt-.2,Kt),n.soffit.horizontal(G0(ae,Pn,cn,-L0,L0),jn,!1),P.push(sa(ae,Pn-.3,L0+.3,0,Kt,L0-.1,y0+1.48,.3)),P.push(sa(ae,cn-.3,L0+.3,0,Kt,1.1,y0+1.73,.3));{const[et,zt]=pt(ae,3.4,0);ui(n,ae,3.4,jn),a.push({x:et,y:jn-.39,z:zt}),d.push({x:et,y:jn-.39,z:zt,hanging:!0});const ut=pt(ae,Pn-.3,-L0-.3),Et=pt(ae,Pn-.3,L0+.3),Ct=Et[0]-ut[0],Lt=Et[1]-ut[1],Vt=Math.hypot(Ct,Lt),Xt=[Ct/Vt,Lt/Vt];u1(n,{p:ut,d:Xt,n:[-ae.ax,-ae.az],len:Vt,H:Kt});const oe=pt(ae,1.68,L0-.01);g.push({x:oe[0],y:y0+1.74,z:oe[1],nx:-ae.cx,nz:-ae.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const te=(ue,he,Xe,xe,Jt,Re,e0)=>s0(ue,ae,he,Xe,re*L0-Math.max(re*xe,re*Jt),re*L0-Math.min(re*xe,re*Jt),y0+Re,y0+e0);te(n.painted,Pn,7.1,0,.045,0,.14),te(n.timberDark,2.24,3.96,0,.084,0,2.3),te(n.painted,2.18,4.02,0,.26,0,.095),te(n.terra,2.23,3.97,.08,.24,.095,.11);for(const ue of[2.33,3.11]){te(n.timber,ue,ue+.76,.084,.11,.11,2.22);for(const[he,Xe]of[[.2,.86],[.97,2.13]])te(n.timberDark,ue+.08,ue+.68,.11,.132,he,Xe),te(n.timber,ue+.11,ue+.65,.132,.145,he+.035,Xe-.035)}for(const ue of[3.02,3.16])te(n.ironB,ue,ue+.034,.11,.19,.92,.98);te(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let ue=0;ue<18;ue++)te(n.timber,5.16,5.88,.035,.056,1.04+.055*ue,1.08+.055*ue);te(n.terra,5.08,5.96,0,.13,.96,1)}}{const et=gn.find(ue=>ue.id==="miguel-inner"),zt=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],Et=a0(zt,[ut[0]-zt[0],ut[1]-zt[1]]),Ct=Math.hypot(ut[0]-zt[0],ut[1]-zt[1]);P.push(sa(Et,Ct-.6,2.6,0,3.6,.85,y0+2,.35));for(const ue of[-1,1]){const he=(Jt,Re,e0,Qe,v0,ne,be)=>s0(Jt,J0,Re,e0,ue>0?Qe:-v0,ue>0?v0:-Qe,y0+ne,y0+be);he(n.painted,-.36,rn-.94,1.27,1.55,0,3.4),he(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Jt of[1.14,1.85]){for(const[Re,e0]of[[.12,.84],[.95,2.15]])he(n.timber,Jt,Jt+.65,1.18,1.2,Re,e0);he(n.ironB,Jt+.53,Jt+.58,1.13,1.19,.89,.95)}he(n.painted,1.03,2.63,1.03,1.265,0,.08);const Xe=pt(J0,rn-1,ue*.54),xe=pt(J0,rn-1,ue*1.7);h.push({p:Xe,q:xe,n:[-J0.ax,-J0.az],top:3.28,base:2.48})}n.soffit.horizontal(G0(J0,-.35,rn,-1.27,1.27),jn,!1),s0(n.painted,J0,-.35,rn,-1.4,1.4,jn,jn+.24);for(const ue of[2.55,7.35])ui(n,J0,ue,jn);for(const ue of[-1,1]){const he=1.27*ue,Xe=Math.min(he,he-ue*.05),xe=Math.max(he,he-ue*.05);s0(n.timberDark,J0,6.35,7.26,Xe,xe,y0,y0+2.14);for(let Jt=0;Jt<3;Jt++)s0(n.timber,J0,6.43,7.18,Xe-.02,xe+.02,y0+.16+Jt*.63,y0+.71+Jt*.63)}P.push(sa(J0,rn-1.18,1.55,0,4,1.05,y0+1.68,.24));const Lt=pt(Et,Ct-.6,2.6),Vt=pt(Et,Ct-.6,-2.6),Xt=Vt[0]-Lt[0],oe=Vt[1]-Lt[1],re=Math.hypot(Xt,oe),te=[Xt/re,oe/re];u1(n,{p:Lt,d:te,n:[te[1],-te[0]],len:re,H:3.6})}const Ee=(et,zt)=>{const[ut,Et]=we(g0,et,zt);return ut>-.95&&ut<4.3&&Et<0},qe=(et,zt)=>y2(f,et,zt),ve=(et,zt)=>on(Uo[1],et,zt,.35)||on(Uo[2],et,zt,.35)||on(Uo[3],et,zt,.35)||on(Uo[0],et,zt,.1);for(const et of gn){let zt=0;for(let ut=0;ut+1<et.pts.length;ut++){const Et=et.pts[ut],Ct=et.pts[ut+1],Lt=Math.hypot(Ct[0]-Et[0],Ct[1]-Et[1]),Vt=[(Ct[0]-Et[0])/Lt,(Ct[1]-Et[1])/Lt];for(const Xt of[-1,1]){const oe=[-Vt[1]*Xt,Vt[0]*Xt],re=.3;let te=null,ue=null;const he=xe=>{if(te===null)return;const Jt=te,Re=xe,e0=Et[0]+Vt[0]*((Jt+Re)/2)+oe[0]*(et.hw+.06),Qe=Et[1]+Vt[1]*((Jt+Re)/2)+oe[1]*(et.hw+.06),v0=il(e0,Qe);if(et.id==="cervantes"&&Xt>0&&(ut===2||ut===1&&Jt>Lt-1.3)){te=null;return}if(et.id==="cervantes"&&ut===1&&Xt<0&&Math.abs(Re-12.6)<.01&&Jt<11.28){const ne=(Ne,At,Qt)=>[Et[0]+Vt[0]*Ne+oe[0]*At,Qt,Et[1]+Vt[1]*Ne+oe[1]*At],be=[[Jt,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ne,At,Qt,Se])=>[ne(Ne,At,0),ne(Ne,Qt,0),ne(Ne,At,Se),ne(Ne,Qt,Se)]),[Ge,Pe,We,_e]=be[0];n.painted.quad(Pe,Ge,We,_e);for(let Ne=1;Ne<be.length;Ne++){const[At,Qt,Se,ge]=be[Ne-1],[de,pe,Je,u0]=be[Ne];n.painted.quad(At,de,Je,Se),n.painted.quad(pe,Qt,ge,u0),n.painted.quad(ge,Se,Je,u0)}const[Te,Fe,Ue,Ce]=be[be.length-1];n.painted.quad(Te,Fe,Ce,Ue),te=null;return}if(et.id==="cervantes"&&ut===2){const ne=(Ge,Pe,We)=>[Et[0]+Vt[0]*Ge+oe[0]*Pe,We,Et[1]+Vt[1]*Ge+oe[1]*Pe],be=[Jt,...Jt<Fo&&Re>Fo?[Fo]:[],Re];for(let Ge=1;Ge<be.length;Ge++){const Pe=be[Ge-1],We=be[Ge],_e=.18+y0*Math.min(1,Pe/Fo),Te=.18+y0*Math.min(1,We/Fo),Fe=Xt>0?.75:.87,Ue=1.62-Fe;n.painted.quad(ne(Pe,Fe,_e),ne(Pe,Ue,_e),ne(We,Ue,Te),ne(We,Fe,Te)),n.painted.quad(ne(Pe,Fe,0),ne(Pe,Fe,_e),ne(We,Fe,Te),ne(We,Fe,0)),n.painted.quad(ne(We,Ue,0),ne(We,Ue,Te),ne(Pe,Ue,_e),ne(Pe,Ue,0))}te=null;return}n.painted.obox(e0,Qe,Vt[0],Vt[1],Re-Jt,.12,0,v0+.2),te=null},Xe=xe=>{if(ue===null)return;const Jt=ue,Re=xe;if(Re-Jt>.5){const e0=et.front+.13,Qe=Et[0]+Vt[0]*((Jt+Re)/2)+oe[0]*e0,v0=Et[1]+Vt[1]*((Jt+Re)/2)+oe[1]*e0,ne=ut===2&&Xt<0&&Math.abs(Jt-4.2)<.01&&Re===Lt,be=et.id==="cervantes"&&(ne||yi(Qe,v0))?tn([n.stucco.idx,n.painted.idx]):void 0,Ge=1.85;n.stucco.obox(Qe,v0,Vt[0],Vt[1],Re-Jt,.26,-.02,Ge),n.painted.obox(Qe,v0,Vt[0],Vt[1],Re-Jt+.02,.32,Ge,Ge+.06),n.painted.obox(Qe,v0,Vt[0],Vt[1],Re-Jt,.2,Ge+.06,Ge+.12),be==null||be();const Pe=[Et[0]+Vt[0]*Jt+oe[0]*et.front,Et[1]+Vt[1]*Jt+oe[1]*et.front],We=[Et[0]+Vt[0]*Re+oe[0]*et.front,Et[1]+Vt[1]*Re+oe[1]*et.front];h.push({p:Pe,q:We,n:[-oe[0],-oe[1]],top:Ge+.1})}ue=null};for(let xe=0;xe<Lt;xe+=re){const Jt=xe+re/2,Re=Et[0]+Vt[0]*Jt+oe[0]*(et.hw+.06),e0=Et[1]+Vt[1]*Jt+oe[1]*(et.hw+.06);let Qe=!qe(Re,e0)&&!ve(Re,e0);for(const Se of gn)Se!==et&&ys(Se,Re,e0).d<Se.hw+.1&&(Qe=!1);for(const Se of Uo)on(Se,Re,e0,.05)&&(Qe=!1);Re>x0.x0&&Re<x0.x1&&e0>x0.z0&&e0<x0.z1&&(Qe=!1);const v0=et.id==="pool-link"||et.id==="elena-north"&&Jt<ch+8.8,ne=et.id==="cervantes"&&Xt>0&&Math.abs(we(m,Re,e0)[0])<.72,be=et===lh||et===Kr&&(zt+Jt>27.4||zt+Jt<(Xt>0?18.6:10)),Ge=et.id==="cervantes"&&Xt<0&&Ee(Re,e0);(ne||v0||be||Ge)&&(Qe=!1);const Pe=et.id==="cervantes"&&yi(Re,e0);Qe&&!Pe&&te===null&&(te=xe),(!Qe||Pe)&&he(xe);const We=Et[0]+Vt[0]*Jt+oe[0]*(et.front+.15),_e=Et[1]+Vt[1]*Jt+oe[1]*(et.front+.15);let Te=!qe(We,_e)&&!ve(We,_e)&&!Li(We,_e,.3);for(const Se of gn)Se!==et&&ys(Se,We,_e).d<Se.front+.05&&(Te=!1);Math.hypot(We+145.08,_e-52.69)<3.3&&(Te=!1),(be||Ge||v0||et.id==="elena-north"&&Xt>0&&Jt>33||et.id==="cervantes"&&Xt>0&&zt+Jt>12.5)&&(Te=!1),Te&&ue===null&&(ue=xe),Te||Xe(xe);const Fe=(et.hw+.15+et.front)/2,Ue=Et[0]+Vt[0]*Jt+oe[0]*Fe,Ce=Et[1]+Vt[1]*Jt+oe[1]*Fe,[Ne,At]=we(g0,Ue,Ce);!(Ne>-.8&&Ne<4.2&&At<-.7&&At>-3)&&Qe&&!qe(Ue,Ce)&&!Li(Ue,Ce,.1)&&Math.round(Jt/re)%2===0&&p.push({x:Ue,z:Ce,nx:oe[0],nz:oe[1],width:et.front-et.hw-.2,lane:et.id,s:zt+Jt})}he(Lt),Xe(Lt)}zt+=Lt}}{const[et,zt]=Vs.outline,ut=Vt=>et[0]+(Vt-et[1])*(zt[0]-et[0])/(zt[1]-et[1]),Et=x0.z1,Ct=Et+.2,Lt=[[x0.x0,Et],[x0.x0,Ct],[ut(Ct),Ct],[ut(Et),Et]];n.painted.horizontal(Lt,.5),Lt.forEach(([Vt,Xt],oe)=>{const[re,te]=Lt[(oe+1)%Lt.length];n.painted.quad([Vt,0,Xt],[re,0,te],[re,.5,te],[Vt,.5,Xt])})}Iu(n),$f(n),Hf(s,t);const se=(et,zt,ut=!0,Et="")=>{if(!et.vertexCount)return;const Ct=new i0(et.build(),zt);Ct.castShadow=ut,Ct.receiveShadow=!0,Ct.name=Et,s.add(Ct)};se(gt,$e({key:"elena-sill",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = uCoverA[0].zw;
  vec2 p = wp.xz-uCoverA[0].xy;
  float wear = vnoise(wp*88.)*.23 + fbm3(wp*vec3(15.,36.,15.));
  float bay = 1.-smoothstep(.12,.49,abs(dot(p,axis)-.255));
  float north = step(0.,dot(p,vec2(-axis.y,axis.x)));
  float chips = smoothstep(.75,.81,wear)*(.1+.9*north*bay);
  s.albedo = mix(vec3(.94,.92,.88)*(.93+.12*wear),vec3(.38,.28,.21),chips);
  s.rough = .76;
  s.height = wear*.001-chips*.002;
  return s;
}`}),!0,"elena-whitewash"),se(Me,$e({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),4.);
  vec3 ray = reflect(-eye,wn);
  vec2 axis = uCoverA[0].zw;
  vec2 lateral = vec2(-axis.y,axis.x);
  vec2 local = wp.xz-uCoverA[0].xy;
  float along = dot(ray.xz,axis);
  float up = max(.001,ray.y);

  // Intersect the reflected ray with the circular iron hood. The same
  // physical radius and height are used in pendant(). Blur the edge
  // slightly for the rough, weathered glass.
  vec2 centre = axis*(${so.lantern.along}-uCoverB[0].x);
  vec2 hoodHit = local-centre + ray.xz*((.245-uv.y)/up);
  float hood = 1.-smoothstep(.118,.149,length(hoodHit));

  // Compare the apparent portal width and ceiling height along this
  // direction. Provisional colours approximate limewash and garden sky.
  float run = uCoverB[0].x-sign(along)*dot(local,axis);
  float depth = run/max(.001,abs(along));
  float side = abs(dot(local+ray.xz*depth,lateral));
  float over = wp.y+ray.y*depth-uCoverB[0].z;
  float opening = (1.-smoothstep(-.45,.28,over))
    *(1.-smoothstep(.65,1.12,side/uCoverB[0].y));
  vec3 sky = mix(vec3(.67,.83,.86),vec3(1.,.79,.48),uSkyWarm);
  vec3 plaster = mix(vec3(.70,.60,.44),vec3(.97,.91,.72),abs(along));
  vec3 reflected = mix(plaster,sky,opening);

  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.002,.009,min(rim.x,rim.y));
  float dust = .58*fbm3(wp*52.)+.42*vnoise(wp*247.);
  s.albedo = mix(reflected,vec3(.065,.071,.073),.87*hood)*(.64+.64*dust);
  s.alpha = min(.90,.21+.30*dust+.30*grazing+.20*hood+.10*seal);
  s.rough = .12+.24*dust;
  s.clear = .72+.23*seal;
  s.ccRough = .07+.11*dust;
  return s;
}`}),!1,"elena-pendant-glass"),se(r,vh(),!0,"eva-whitewash"),n4(n),S4(n);const Yt=qf(n);Yt.seed=3170;for(const[et,zt,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const Et=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Yt.horizontal(Et.map(([Ct,Lt])=>pt(Le,-et-Lt*ut,-3.182+Ct*zt)),.005)}se(Yt,Df(),!0,"north-pool-north-patios"),se(gi(n,!0),$e({key:"np-awning-blue-stripes",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.087;
  float span = max(.001, fwidth(t));
  vec2 edge = t + vec2(-.5,.5)*span;
  vec2 woven = .16*floor(edge) + min(fract(edge),vec2(.16));
  float stripe = mix((woven.y-woven.x)/span,.16,smoothstep(.55,1.,span));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),se(gi(n),$e({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),se(gi(n,!1,!0),$e({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),se(n.stucco,t.stucco,!0,"stucco"),se(n.painted,t.painted,!0,"painted"),se(n.glass,t.glass,!1,"glass"),se(n.timber,t.timber,!0,"timber"),se(n.timberDark,t.timberDark,!0,"timberDark"),se(n.ironG,t.ironGreen,!0,"ironG"),se(n.ironB,t.ironBlack,!0,"ironB"),se(n.terra,t.terracotta,!0,"terra"),se(n.eaveClay,t.pot,!0,"eave-course"),se(n.roof,t.roof,!0,"roof"),se(n.soffit,t.painted,!1,"soffit"),se(n.lantern,t.lanternPane,!1,"lantern"),se(n.pane,t.lanternPane,!1,"lantern-panes");{const et=new da(.032,12,8);for(const zt of a){const ut=new i0(et,t.bulb);ut.position.set(zt.x,zt.y,zt.z),ut.scale.set(1,1.35,1),s.add(ut)}}if(K0.length){const et=new i0(Zn(K0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",s.add(et)}if(Fa.length){const et=new i0(Zn(Fa),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",s.add(et)}se(e,t.junctionStone,!0,"elena-inserts"),se(jt,r4(),!1,"elena-lion-border"),se(n.ceramic,t.ceramicBlue,!1,"ceramic"),se(n.awning,t.awning,!0,"awnings"),se(n.shutterG,t.timberGreen,!0,"shutters-green"),se(n.coir,t.coir,!1,"doormats"),se(n.hose,t.hose,!0,"hose"),se(n.rubber,t.rubber,!1,"rubber");for(const[et,zt]of P.entries()){const ut=new i0(zt,et<2||M.has(zt)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,s.add(ut)}return{group:s,masses:f,lanterns:d,climbers:h,beds:p,signs:g,bulbs:a}}function E4(){return{stucco:Jl(),stuccoWarm:Jl(new me(1,.97,.92),"stuccoWarm"),painted:sf(),glass:hf(),timber:ur(new me(.3,.15,.07),"timber"),timberDark:ur(new me(.16,.085,.045),"timberDark"),timberBench:ur(new me(.11,.07,.045),"timberBench"),ironGreen:Ti(new me(.035,.085,.055),"ironGreen"),ironBlack:Ti(new me(.018,.018,.02),"ironBlack"),terracotta:rf(),rubber:cf(),roof:lf(),leaves:Zc("leaves",.72),bracts:Zc("bracts",.6),fronds:Zc("fronds",.5),bark:Qr(),palmBark:Qr(new me(.24,.19,.13),"palmbark"),pot:ff(),ceramicBlue:tc(null,new me(.55,.62,.78),"ceramicBlue"),ceramicWhite:tc(null,new me(.8,.8,.76),"ceramicWhite"),coping:pf(),steel:gf(),poolTile:wf(),awning:df(),lantern:Ql(7),lanternPane:xf(),bulb:Ql(55),foliageCore:mf(),brass:uf(),lawnLime:$e({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:$e({key:"elena-aggregate",surface:uh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${g0.ox},${g0.oz});
  vec2 axis = vec2(${g0.ax},${g0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Oo[0]} : (course < 2.5 ? ${Oo[1]} : ${Oo[2]});
  float depth = dot(offset,axis)-station;
  float top = .2*course+.004-wp.y;
  if (course >= 1. && course <= 3. && top > -.001 && top < .048
      && across > .009 && across < .781 && depth > -.017 && depth < .096) {
    // Only the upward face exposes the aggregate. The vertical lip
    // carries the same cream render as the riser directly below it.
    if (abs(wn.y) < .1) return risePlaster(across,.204-top,course,footprint);
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float gravel = (vnoise(wp*79.)-.5)*(1.-smoothstep(.005,.016,footprint));
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.46,.38)*(.87+.26*mottling+.61*gravel+.54*chip+.44*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip+.00054*gravel;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  // IMG_2328/2539/2540. Filter only the two pebbled lid tops.
  // The fine grains average .499 and .622 after the stone threshold.
  // Retain a little larger-scale variation as the fine chips disappear.
  float lidTone = 1.;
  float bay = min(abs(across+.535),abs(across+.175));
  if (wn.y>.99 && abs(wp.y-.006)<.0001 && abs(dot(offset,axis)+.84)<.1641 && bay<.1641) {
    // IMG_2328. Save the broad binder variation for distant views.
    // At arm's length the aggregate itself carries the contrast.
    float distant = mix(.06,1.,smoothstep(.018,.036,footprint));
    float patchiness = (vnoise(wp*16.)-.5)*(1.-smoothstep(.026,.090,footprint))*distant;
    // Staining inside the iron. Spread the same falloff over a wider
    // strip at grazing angles, preserving its integrated darkness.
    float inset = .164-max(bay,abs(dot(offset,axis)+.84));
    float width = .016+.20*footprint;
    float stain = (1.-smoothstep(0.,width,inset))*.011/width;
    lidTone = (.78+.67*patchiness)*(1.-stain);
    grit = mix(grit,.499,smoothstep(.001,.005,footprint));
    // Provisional 6, 13 and 23 mm grain clusters, fixed in world space.
    // Overlap the fades to avoid a flat band between successive scales.
    float fineFade = smoothstep(.004,.011,footprint);
    float chipFade = smoothstep(.012,.024,footprint);
    float fine = smoothstep(.20,.66,vnoise(wp*166.))-.622;
    float chips = smoothstep(.20,.66,vnoise(wp*76.))-.622;
    float pebbles = (smoothstep(.20,.66,vnoise(wp*43.))-.622)*(1.-smoothstep(.011,.041,footprint));
    float filtered = .622+.86*(1.-fineFade*fineFade)*fine
      +fineFade*(1.-chipFade*chipFade)*chips+chipFade*pebbles;
    stone = mix(stone,clamp(filtered,0.,1.),smoothstep(.0015,.005,footprint));
  }
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit)*lidTone;
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:$e({key:"elena-turf",uniforms:{uPoolPlan:{value:rh()}},surface:`
${ah}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // The red mask stops short of the wall to support the bullnose at
  // grade. Below it that 27.5 mm overlap leaves grass inside the basin.
  // Cut the hidden turf back under the North rim only.
  if (abs(wp.y + 0.12) < 0.001) {
    bool middle = wp.z > 82.;
    vec3 plan = readPool(wp.xz, middle);
    if (plan.r > .5 || (!middle && plan.b > .33)) discard;
  }
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  // IMG_2505 and 2714. The middle pool's lawns are watered: green, with only faint dry patches.
  if (wp.x > -142. && wp.x < -106. && wp.z > 70. && wp.z < 109. && wp.y < .05) dry *= .25;
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  // IMG_2342, 2511 and 2286. Lawn 1 is the near side of the door
  // path. Measure from junction-pollarded-1 along and across its turf.
  vec2 root = wp.xz-vec2(-154.30,59.95);
  vec2 p = vec2(dot(root,vec2(.47,.883)),dot(root,vec2(.883,-.47)));
  if (abs(wp.y-.098)<.001 && p.x>-.5 && p.x<9.9 && p.y> -3.6 && p.y<1.6) {
    // Keep fine turf relief between the sparse tufts. Warm only the
    // existing dry patches and darken the soil at the standard's foot.
    s.albedo *= 1.+vec3(.072,-.024,.055)*dry;
    // IMG_2342. Close to the channel, breaks of straw and bare earth
    // interrupt the green. Filter the cut ends at walking distance.
    float patchWeight = 1.-smoothstep(1.35,2.95,length(root));
    if (patchWeight>0.) {
      float clump = vnoise2(p*9.3+.34);
      float straw = (vnoise2(p*vec2(41.,69.))-.5)*(1.-smoothstep(.009,.035,pixel));
      float broken = smoothstep(.29,.72,.34*dry+.54*clump+.42*straw);
      vec3 stubble = mix(vec3(.10,.081,.045),vec3(.34,.218,.104),clump);
      vec3 cut = mix(s.albedo,stubble,.19+.57*broken);
      s.albedo = mix(s.albedo,cut*(1.+.85*straw),patchWeight);
      s.height += .0021*straw*patchWeight;
    }
    float contact = 1.-smoothstep(.084,.235,length(root)+.035*(dry-.5));
    s.albedo = mix(s.albedo,vec3(.060,.043,.026),.72*contact);
  }
  return s;
}`}),cushion:Ea(new me(.72,.68,.6),"cushion"),lounger:Ea(new me(.75,.74,.72),"loungerframe"),lifeRing:Ea(new me(.75,.12,.06),"lifering"),lifeRingWhite:Ea(new me(.8,.8,.78),"liferingw"),soil:Ea(new me(.12,.08,.05),"soil"),timberGreen:ur(new me(.035,.11,.06),"timberGreen"),coir:bf(),hose:Ea(new me(.03,.22,.06),"hose"),soilMound:yf()}}const Vi=.104,C1=.287,Uh=.066;function G4(){return $e({key:"north-pool-coping",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 p = wp.xz - vec2(-176.66,20.09);
  float fw = max(.0005,length(fwidth(wp)));
  float wash = vnoise2(p*5.3);
  float grain = (vnoise2(p*68.+wash)-.5)*(1.-smoothstep(.005,.016,fw));
  float pit = smoothstep(.26,.47,grain);
  // The deck-side slope runs from +30 mm down to +2 mm. Keep
  // its thin bedding line off the pool-facing bevel.
  float top = smoothstep(.65,.92,wn.y);
  float seat = top*(1.-smoothstep(.002,.005+.2*fw,wp.y))*min(1.,.012/fw);
  float damp = (1.-top)*(1.-smoothstep(-.013,.012,wp.y+.006*(wash-.5)));
  float crest = smoothstep(.016,.03,wp.y);
  vec3 cream = mix(vec3(.90,.835,.715),vec3(.76,.635,.476),.59*wash);
  s.albedo = cream*(1.+.065*crest+.13*grain-.16*pit-.21*seat);
  s.albedo *= mix(vec3(1.),vec3(.66,.76,.82),damp);
  s.rough = .62+.09*pit-.22*damp-.08*crest;
  s.ao = 1.-.39*damp-.15*seat;
  s.height = .0005*grain-.00065*pit-.0006*seat;
  return s;
}`})}function T4(t,o,e){const{water:s,id:r}=o,n=new Ze,a=new Ze,d=new Ze;d.horizontal(s,O5);const h=s.map(([m,g],l)=>{const[c,f]=s[(l+s.length-1)%s.length],[v,i]=s[(l+1)%s.length],w=Math.hypot(i-f,v-c);return(x,y)=>[m+(i-f)*x/w,y,g-(v-c)*x/w]});let p=0;for(let m=0;m<s.length;m++){const g=(m+1)%s.length,l=h[m],c=h[g],f=p+Math.hypot(s[m][0]-s[g][0],s[m][1]-s[g][1]);a.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let i=1;i<v.length;i++){const w=v[i-1],x=v[i];n.quadUV(l(...w),c(...w),c(...x),l(...x),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[m,g,l]of[[a,e.poolTile,"mosaic"],[n,r==="north"?G4():e.coping,"coping"],[d,vf(o),"water"]]){const c=new i0(m.build(),g);c.name=r+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function j4(){const t=$e({key:"north-pool-steel",uniforms:{uCourtSkyGain:f0.uSkyGain,uCourtSun:f0.uSunIntensity},surface:`
uniform float uCourtSkyGain;
uniform float uCourtSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.791,.823,.839);
  s.metal = .88;
  s.rough = .25+.06*vnoise(wp*40.);
  // Dark contact under the rolled edge and at the post seat.
  s.ao = .52+.48*smoothstep(.001,.012,abs(wp.y));
  return s;
}`}),o=t.onBeforeCompile;return t.onBeforeCompile=function(e,s){o.call(this,e,s),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
  {
    vec3 r = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float blur = .5*material.roughness;
    // Looking down from the pool edge, the cream apron gives way to
    // darker water toward the centre. Keep the transition broad.
    vec2 inward = normalize(vec2(-176.66,20.09)-vPWorld.xz);
    float basin = smoothstep(.06,.67,dot(inward,r.xz));
    vec3 deck = vec3(.62,.54,.43)*(.87+uSunColor*uCourtSun*max(0.,uSunDir.y)*RECIPROCAL_PI);
    vec3 ground = mix(deck,vec3(.18,.48,.56),basin);
    // Approximate 6 m eaves across a 13 m opening, with hedge below.
    float eave = (6.-vPWorld.y)/13.;
    float plaster = smoothstep(.11-blur,.11+blur,r.y);
    vec3 bank = mix(vec3(.08,.11,.065),vec3(1.65,1.56,1.40),plaster);
    vec3 court = mix(ground,bank,smoothstep(-.08-blur,-.08+blur,r.y));
    float sky = smoothstep(eave-blur,eave+blur,r.y);
    float dry = smoothstep(-.16,-.02,vPWorld.y);
    radiance = mix(radiance,mix(court,radiance*uCourtSkyGain,sky),dry*uBounce);
  }
#endif
#include <lights_fragment_end>`)},t}function q4(t,o,e=t.steel){const s=new Io;s.name="pool-gardens";const r=[];for(const v of o)T4(s,v,t);const n=[],a=[],d=v=>v.id==="north"?a:n,h=(v,i,w=.022)=>{const x=new Qn(i.map(k=>new rt(...k))),y=new Ms(x,i.length*7,w,10,!1);return v.push(y),y},p=(v,i,w)=>{if(v===a){const x=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new fc(x.map(([y,k])=>new W0(y,k)),24).translate(i,0,w));return}v.push(new Lo(.055,.07,.028,16).translate(i,.014,w))};function m(v,i,w,x){const[y,k]=x,z=w[0]-i[0],S=w[1]-i[1],u=Math.hypot(z,S);let M=[];for(const A of[-1,1]){const[E,j]=A<0?i:w,_=y+z*A/2,I=k+S*A/2;p(v,E,j);const G=h(v,[[E,0,j],[E,.59,j],[(E+_)/2,.79,(j+I)/2],[_,.56,I],[_,-.96,I]]);v===a&&A<0&&(M=G.parameters.path.getSpacedPoints(G.parameters.tubularSegments)),r.push({x:E,z:j,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let E=y,j=k;if(v===a){const _=M.findIndex(L=>L.y<=A),I=M[_-1],G=M[_],T=I.clone().lerp(G,(A-I.y)/(G.y-I.y));E=T.x+z/2,j=T.z+S/2}v.push(new Qo(u,.028,.1).rotateY(-Math.atan2(S,z)).translate(E,A,j))}}for(const v of o)for(const i of v.ladders??[])m(d(v),...i);for(const v of o){const{steps:i}=v;if(!i)continue;const{start:[w,x],forward:[y,k]}=i;for(const z of[-.35,.35]){const S=(M,P)=>[w+M*y-z*k,P,x+M*k+z*y],u=S(-.35,0);p(d(v),u[0],u[2]),h(d(v),[u,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),r.push({x:u[0],z:u[2],r:.08})}}for(const[v,i]of o.flatMap(w=>w.showers??[]))p(n,v,i),h(n,[[v,0,i],[v,1.8,i],[v-.03,1.99,i],[v-.19,2.13,i],[v-.33,2.13,i],[v-.36,2.09,i]],.024),n.push(new Lo(.031,.068,.046,20).translate(v-.36,2.07,i)),n.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,i)),r.push({x:v,z:i,r:.07});const g=[],l=[];for(const[v,i]of o.flatMap(w=>w.covers??[]))g.push(new Lo(.14,.14,.008,48).translate(v,.004,i)),l.push(new Lo(.012,.012,.003,12).translate(v+.08,.009,i));for(const[v,i]of o.flatMap(w=>w.drains??[])){const w=new Ze;w.box(v-.19,0,i-.19,v+.19,.006,i+.19),g.push(w.build()),l.push(new Lo(.15,.15,.006,48).translate(v,.009,i));for(const x of[.054,.079,.104,.129])n.push(new us(x,.004,6,48).rotateX(Math.PI/2).translate(v,.013,i));for(let x=0;x<4;x++)n.push(new Qo(.27,.005,.008).rotateY(x*Math.PI/4).translate(v,.014,i));n.push(new Lo(.042,.042,.01,24).translate(v,.015,i))}for(const[v,i]of[[g,t.coping],[l,t.ironBlack]]){if(!v.length)continue;const w=new i0(Zn(v),i);w.receiveShadow=!0,s.add(w)}const c=[],f=[];for(const v of o)for(const[i,w]of v.rings??[]){const{centre:x}=v,y=d(v),k=Math.atan2(x[0]-i,x[1]-w);p(y,i,w),y.push(new Lo(.025,.031,1.23,12).translate(i,.615,w));const z=S=>S.translate(0,0,Vi).rotateY(k).translate(i,.92,w);y.push(new Qo(.042,.04,.21).rotateY(k).translate(i+.08*Math.sin(k),1.135,w+.08*Math.cos(k))),c.push(z(new us(C1,.064,14,56)));for(let S=0;S<4;S++)f.push(z(new us(C1,Uh,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(z(new us(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));r.push({x:i,z:w,r:.13})}for(const[v,i]of[[n,t.steel],[a,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!v.length)continue;const w=new i0(Zn(v),i);w.castShadow=w.receiveShadow=!0,s.add(w)}return{group:s,obstacles:r}}const D4=(bs.rings??[]).map(([t,o])=>{const e=Math.atan2(bs.centre[0]-t,bs.centre[1]-o),s=Math.sin(e),r=Math.cos(e);return{x:t+Vi*s,z:o+Vi*r,ax:r,az:-s}});function z2(t,o){const e=Uh+.2;for(const s of D4){const r=t-s.x,n=o-s.z;if(Math.max(Math.abs(r),Math.abs(n))>=C1+e)continue;const a=bo(r*s.ax+n*s.az,-C1,C1),d=r-a*s.ax,h=n-a*s.az,p=Math.hypot(d,h);if(p>=e)continue;if(p===0)return[t,o];const m=(e+1e-6)/p-1;return[t+d*m,o+h*m]}}function W4(t){const o=j4(),{group:e,obstacles:s}=q4(t,[bs,xc],o);L4({group:e,obstacles:s},t,o);const r=new Ze;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])r.box(m,.14,.402,m+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const n=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const g=.159+.038*m,l=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([i,w])=>[v,g+n*i-a*w,.4275+a*i+n*w]),c=l(-.481),f=l(.481);for(let v=0;v<4;v++){const i=(v+1)%4;r.quad(c[v],f[v],f[i],c[i])}}const d=$e({key:"north-pump",uniforms:{uApronSun:f0.uSunIntensity},surface:`
uniform float uApronSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float px = length(fwidth(wp));
  float grain = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.011,px));
  float wash = fbm3(wp*8.);
  float toe = 1.-smoothstep(.015,.086,wp.y+.022*(wash-.5));
  s.albedo = mix(vec3(.85,.838,.81),vec3(.58,.53,.45),toe)
    * (.969+.059*wash+.055*grain);
  s.rough = .41+.13*wash+.08*grain+.14*toe;
  s.height = .00012*grain;
  s.ao = .57+.43*smoothstep(.0,.058,wp.y);
  return s;
}`}),h=d.onBeforeCompile;d.onBeforeCompile=function(m,g){h.call(this,m,g),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new i0(r.build(),d);return p.position.set(-171.28,0,19.6),p.rotation.y=Be.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),s.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:s}}function L4(t,o,e){const s=[],r=(f,v,i,w=0)=>new Lo(f,f,i-v,16).translate(0,(v+i)/2,w);s.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Ms(new Qn([new rt(0,.36,.02),new rt(0,.36,.1),new rt(0,.35,.118),new rt(0,.31,.13)]),10,.012,10,!1));const n=new us(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new fc([new W0(.05,1.9),new W0(.058,1.9),new W0(.048,1.94),new W0(.026,1.98),new W0(.024,1.98)],20).translate(0,0,.38),d=Zn([r(.024,.015,2.02),n,r(.024,1.97,2.02,.38),a]),h=r(.052,1.895,1.901,.38);for(const f of mo.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,i]=f.at,w=new Io,x=Be.degToRad(f.id==="np-shower-north-w"?-27:27),y=new i0(Zn([...s,d.clone().rotateY(x)]),e),k=new i0(h.clone().rotateY(x),o.ironBlack);for(const z of[y,k])z.castShadow=z.receiveShadow=!0,w.add(z);w.name=f.id,w.position.set(v,0,i),w.rotation.y=Be.degToRad(f.turn),t.group.add(w),t.obstacles.push({x:v,z:i,r:.085})}const p=mo.hatches.find(f=>f.id==="np-east-deck-hatch"),[m,g]=p.size,l=$e({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${m},${g});
  vec2 edge = vec2(${m},${g})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  // The short end strip continues through both corners in IMG_3169.
  bool endStrip = edge.x < .076;
  float along = endStrip ? q.y : q.x;
  float across = endStrip ? edge.x : edge.y;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((across-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = endStrip ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,across));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = mix(vnoise2(q*140.),.5,smoothstep(.003,.012,px));
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  float chips = vnoise2(strata*vec2(39.,75.)+band*2.);
  float calcite = smoothstep(.58,.79,chips+.13*grit);
  stone = mix(stone,vec3(.90,.86,.79),.45*calcite*(1.-smoothstep(.009,.027,px)));
  stone = mix(vec3(.68,.56,.40)*(.85+.3*chips),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`}),c=new i0(new Fr(m,g).rotateX(-Math.PI/2),l);c.name=p.id,c.rotation.y=Be.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const R4=`
#include <packing>
uniform float uTime; uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform vec3 uBoxMin; uniform vec3 uBoxSize;
uniform float uPx; uniform float uBias;
attribute vec4 aSeed;
varying float vLit; varying float vFade;
void main(){
  // slow Brownian drift, wrapped inside the box
  vec3 p = aSeed.xyz;
  float t = uTime * (0.6 + 0.8 * aSeed.w);
  p += vec3(sin(t * 0.21 + aSeed.w * 30.0) * 0.12 + t * 0.012, sin(t * 0.17 + aSeed.x * 9.0) * 0.08 - t * 0.006, cos(t * 0.19 + aSeed.z * 7.0) * 0.12);
  p = uBoxMin + mod(p, vec3(1.0)) * uBoxSize;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec4 sc = uShadowMat * wp;
  vec3 s = sc.xyz / sc.w;
  float lit = 0.0;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  vLit = lit;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vFade = smoothstep(0.3, 1.2, d) * (1.0 - smoothstep(9.0, 16.0, d)) * (0.5 + 0.5 * sin(t * 2.0 + aSeed.w * 50.0));
  gl_PointSize = clamp(uPx * (0.007 + 0.008 * aSeed.w) / max(d, 0.1), 1.0, 5.0);
}`,C4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function F4(t){const o=new Io;o.name="motes";const e=[];for(const r of t){const n=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const d=new uo;d.setAttribute("position",new Nr(n,3)),d.setAttribute("aSeed",new Nr(a,4));const h=r.a1-r.a0,p=r.c1-r.c0,m=new Zi({vertexShader:R4,fragmentShader:C4,uniforms:{uTime:f0.uTime,uSunColor:f0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Y0},uBoxMin:{value:new rt(0,r.y0,0)},uBoxSize:{value:new rt(h,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:$d,depthWrite:!1,transparent:!0}),g=new Ud(d,m);g.frustumCulled=!1;const[l,c]=pt(r.f,r.a0,r.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new rt(r.f.ax,0,r.f.az),new rt(0,1,0),new rt(r.f.cx,0,r.f.cz)),g.matrix.setPosition(l,0,c),g.renderOrder=20,o.add(g),e.push(m)}return{group:o,bind:(r,n)=>{const a=r.shadow.map;for(const d of e)d.uniforms.tShadow.value=a?a.texture:null,d.uniforms.uShadowMat.value.copy(r.shadow.matrix),d.uniforms.uPx.value=n,d.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,d.visible=!!a}}}async function N4(t,o,e){const s=new Io;s.name="world";const r=E4(),n=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=af(Sf(Af)),d=new i0(qp(bh),a);d.receiveShadow=!0,d.name="ground",s.add(d);{const q=new uo,W=[[1,pn,-r0,.12],[so.level.rampLength,pn,.12,r0],[pn,Q0.a1,-Q0.hw,Q0.hw],[So.a0,So.a1+.3,-1.7,So.hw]],C=[],F=[];for(const[N,H,Z,ht]of W){const gt=C.length/3;for(const[jt,Gt]of[[N,Z],[H,Z],[H,ht],[N,ht]]){const[yt,$t]=pt(ze,jt,Gt);C.push(yt,He,$t)}F.push(gt,gt+2,gt+1,gt,gt+3,gt+2)}if(q.setAttribute("position",new E0(C,3)),q.setAttribute("normal",new E0(C.map((N,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new E0(new Array(C.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];q.setIndex(F),q.computeVertexNormals()}const $=new i0(q,a);$.receiveShadow=!0,s.add($)}await n();const h=new Ze,p=(q,W,C,F,V,$,N=$)=>{const H=(Z,ht,gt)=>{const[jt,Gt]=pt(q,Z,ht);return[jt,gt,Gt]};h.quad(H(W,F,$),H(W,V,$),H(C,V,N),H(C,F,N))},m=-1.075;p(g0,0,Fo,m,.02,0,y0);const[g,l]=pt(g0,0,m),[c,f]=pt(g0,Fo,m),v=[-g0.cx,0,-g0.cz];h.tri(h.vertex([g,0,l],v,0,0),h.vertex([c,y0,f],v,Fo,y0),h.vertex([c,0,f],v,Fo,0)),Oo.forEach((q,W)=>p(g0,q,Oo[W+1]??Fo,.02,.78,y0*(W+1)/Oo.length)),s.add(ku(r,a)),s.add(Dp(r)),s.add(jp(r,a)),s.add(Rp(r,e.foliageDensity)),s.add(Kp(r)),s.add(fu(r)),p(g0,Fo,V2,-1.12,1.12,y0);const i=(q,W=!1)=>{const C=N=>we(g0,...pt(po,N,q))[1],F=W?cn:(-1.12-C(0))/(C(1)-C(0)),[V,$]=pt(po,F,q);return[V,y0+(W?.001:0),$]};h.quad(i(-L0),i(L0),i(L0,!0),i(-L0,!0)),p(wn,0,I0.end,-.64,I0.across[0],0,.5),I0.risers.forEach((q,W)=>p(wn,q+ca,I0.risers[W+1]??I0.end,I0.across[0],I0.across[1],.5*(W+1)/I0.risers.length)),s.add(zu(r));const w=gn.find(q=>q.id==="miguel-inner");for(let q=1;q<w.pts.length;q++){const[W,C]=w.pts[q-1],[F,V]=w.pts[q],$=a0([W,C],[F-W,V-C]);p($,-.07,Math.hypot(F-W,V-C)+.07,-1.15,1.15,y0+5e-4*q)}const x=(q,W)=>{const[C,F]=pt(J0,-.35,q);if(W)return[C,y0+.002,F];const $=(-1.5-we(yo,C,F)[1])/(J0.ax*yo.cx+J0.az*yo.cz);return[C+J0.ax*$,y0,F+J0.az*$]};h.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),ih.draw(h);const y=new i0(h.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",s.add(y),o(.2,"Raising the walls");const k=_4(r);k.signs.push(...D3),s.add(k.group),s.add(bu(r)),s.add(kf(r,e.foliageDensity,!1)),await n(),o(.45,"Filling the pools");const z=W4(r);s.add(z.group);const S=$u(r,k);s.add(S.group),await n();const u=[...z.obstacles,...S.obstacles],M=(q,W)=>{if(Ff(q,W))return!1;const C=W5(q,W);if(C!==void 0)return C;const[F,V]=we(ze,q,W);if(F>=Q0.a1-.34&&F<=So.a1&&Math.abs(V)<So.hw)return!1;const $=F>pn-.55?1.15:r0;let N=F>=-1.38&&F<Q0.a1-.34&&Math.abs(V)<$-.22;if(_i(F,V,.22)&&(N=!0),F>=0&&F<Q0.a1&&Math.abs(V)<r0&&!N)return!1;for(const Wt of gn){const ie=ys(Wt,q,W);ie.d<=Wt.hw-.05&&ie.s>=Wt.walk[0]&&ie.s<=Wt.walk[1]&&(N=!0)}if(!N)for(const Wt of Uo)on(Wt,q,W,-.22)&&(N=!0);!N&&q>x0.x0+.25&&q<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(N=Zr(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),Bp(q,W)&&(N=!0);const[H,Z]=we(J1,q,W);H>=-.56&&H<aa-.22&&Math.abs(Z)<.31&&(N=!0);const[ht,gt]=we(wn,q,W);if(ht>=0&&ht<I0.end&&(gt<-.6||gt>I0.across[1])&&Math.abs(gt)<1.4||ht>2.4&&ht<3.7&&Math.abs(gt)>.61&&Math.abs(gt)<1.4||(N=P3(q,W)||S5(q,W)||Fl(q,W)||(G3(q,W)??N),f3(q,W)||!N&&!h3(q,W))||q<-181&&W>9&&W<25.3&&(C0(q,W,o2)||vn(q,W,o2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(C0(q,W,Di)||vn(q,W,Di)<.22))return!1;const[jt,Gt]=we(J0,q,W);if(jt>rn-1.39&&jt<rn-.78&&Math.abs(Gt)>.8&&Math.abs(Gt)<1.8||jt>-.78&&jt<.1&&Math.abs(Gt)>.63&&Math.abs(Gt)<1.9)return!1;const[yt,$t]=we(Le,q,W);if(Rf(yt,$t)||yt>-1&&yt<.4&&Math.abs($t)>.51&&Math.abs($t)<3.9)return!1;const[Bt,ye]=we(po,q,W);if(Math.abs(Bt-cn+.15)<.36&&Math.abs(ye)>.9&&Math.abs(ye)<L0+.3||Bt>Pn-.48&&Bt<Pn+.15&&Math.abs(ye)>1.14&&Math.abs(ye)<1.94||B5(q,W,.38)||V5(q,W,.38)||z2(q,W))return!1;for(const Wt of u)if(Math.hypot(q-Wt.x,W-Wt.z)<Wt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=e4(r,k,e.foliageDensity,(q,W,C)=>Li(q,W,C),S.balls);s.add(P.group);const A=If(P.group,r,e.foliageDensity);for(const q of P.obstacles)u.push(q);await n();const E=[];for(const q of k.lanterns.filter(W=>W.hanging)){const W=new Od(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,s.add(W),E.push(W)}const j=[];{const[q,W]=pt(ze,pn/2,0);j.push([q,W,ze.ax,ze.az,pn/2,r0,vs,2.4]);const[C,F]=pt(po,(cn+Pn)/2,0),[V,$]=pt(J0,rn/2,0);j.push([V,$,J0.ax,J0.az,rn/2,1.27,jn,1.5]),j.push([C,F,po.ax,po.az,(cn-Pn)/2,L0,jn,2.2])}o1("covered passages",j.length,f0.uCoverA.value.length),j.forEach((q,W)=>{f0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),f0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const _=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Q0.a0,W=So.a1,[C,F]=pt(ze,(q+W)/2,0);_.push({cx:C,cz:F,ax:ze.ax,az:ze.az,halfLen:(W-q)/2,halfWidth:Q0.hw+.2,height:3.6,density:.18})}o1("shaft air boxes",_.length,no.air);const I=(q,W)=>{for(const C of j){const F=q-C[0],V=W-C[1],$=F*C[2]+V*C[3],N=-F*C[3]+V*C[2];if(Math.abs($)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs($))/2)}return 0},G=(q,W)=>{for(const V of wh.mats){const $=q-V.x,N=W-V.z,H=Math.cos(V.angle),Z=Math.sin(V.angle);if(Math.abs(H*$+Z*N)<V.along&&Math.abs(-Z*$+H*N)<V.across)return"pebble"}const[C,F]=we(ze,q,W);if(_i(C,F)&&Math.abs(F)>r0)return"tile";if(C>0&&C<1.65&&F>.12&&F<r0)return"rubber";for(const V of Uo)if(on(V,q,W)&&V.kind===2)return"glaze";if(Fl(q,W)&&Y2(q,W)[0]>=.15)return"tile";if(Zr(q,W)||W>85&&q>-139)return"deck";for(const V of gn)if(ys(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=F4([{f:ze,a0:.2,a1:pn,c0:-r0+.05,c1:r0-.05,y0:He+.1,y1:vs-.1,n:1400},{f:ze,a0:pn,a1:So.a1,c0:-1.7,c1:So.hw,y0:He+.1,y1:3.3,n:1600}]);s.add(T.group),t.add(s),o(1,"Ready");const L=[...P.emitters,{x:Gi[0],z:Gi[1],kind:"pool"},{x:Ei[0],z:Ei[1],kind:"pool"}];return{group:s,sections:A,mats:r,arch:k,walkable:M,slide:z2,groundY:il,surfaceAt:G,coverAt:I,airs:_,lights:E,emitters:L,motes:T}}const V4=2.1,S2=3.8,B4=.75;class $4{constructor(o){Ie(this,"x",0);Ie(this,"z",0);Ie(this,"yaw",0);Ie(this,"pitch",0);Ie(this,"eye",1.62);Ie(this,"y",0);Ie(this,"vx",0);Ie(this,"vz",0);Ie(this,"phase",0);Ie(this,"crouchT",0);Ie(this,"yawVel",0);Ie(this,"dip",0);Ie(this,"lastGround",0);Ie(this,"onStep",null);Ie(this,"speed",0);this.env=o}teleport(o,e,s,r,n){this.x=o,this.z=e,this.yaw=s*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(o,e,s){var S,u,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const n=e.crouch?B4:e.run?S2:V4,a=Math.sin(this.yaw),d=-Math.cos(this.yaw),h=Math.cos(this.yaw),p=Math.sin(this.yaw);let m=a*e.move.y+h*e.move.x,g=d*e.move.y+p*e.move.x;const l=Math.hypot(m,g);l>1&&(m/=l,g/=l);const c=m*n,f=g*n,v=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*v),this.vz+=(f-this.vz)*Math.min(1,o*v);const i=this.x,w=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const A=this.vx*o/x,E=this.vz*o/x,j=this.x+A,_=this.z+E;if(this.env.walkable(j,_)){this.x=j,this.z=_;continue}const I=(u=(S=this.env).slide)==null?void 0:u.call(S,j,_);I&&this.env.walkable(...I)?[this.x,this.z]=I:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-i,this.z-w);this.speed=o>0?y/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=y*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,s){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,a=Math.min(1,this.speed/S2),d=Math.abs(Math.sin(this.phase))*(.022+.03*a)*n*Math.min(1,this.speed/.6),h=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),p=Math.sin(s*1.6)*.004*n,m=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+m*h,this.y+r+d+p-this.dip*n,this.z+g*h),o.rotation.order="YXZ";const l=Be.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*a;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*n,-this.yaw,l)}}function P2(t,o,e=!1){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);let d=0,h=0,p=0;for(let m=0;m<s;m++){const g=Math.random()*2-1;e?(d=.99765*d+g*.099,h=.963*h+g*.2965,p=.57*p+g*1.0526,a[m]=(d+h+p+g*.1848)*.18):a[m]=g}}return r}function U4(t,o,e){const s=t.sampleRate,r=t.createBuffer(1,Math.ceil(s*.19),s),n=r.getChannelData(0),a=o.getChannelData(0),d=Math.floor(e*s*.25),h=.96+.08*Math.random(),p=.038+.023*Math.random();function m(x,y,k){const z=Math.floor(x*s),S=[[k?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[u,M,P]of S){const A=Math.random()*Math.PI*2,E=2*Math.PI*u*h/s,j=Math.exp(-1/(s*M)),_=2*j*Math.cos(E);let I=y*P*Math.sin(A-E)/j,G=y*P*Math.sin(A);const T=Math.min(n.length,z+8*M*s);for(let L=z;L<T;L++){n[L]+=G*Math.min(1,(L-z)/(.001*s));const q=_*G-j*j*I;I=G,G=q}}}m(0,1,!0),m(p,.48+.15*Math.random(),!1);let g=0;const l=1-Math.exp(-2*Math.PI*2300/s),c=Math.exp(-1/(s*.009)),f=Math.exp(-1/(s*.018)),v=Math.round((p-.012)*s);let i=.16,w=.092;for(let x=0;x<n.length;x++)g+=l*(a[d+x]-g),n[x]+=g*i*Math.min(1,x/(.0015*s)),i*=c,x>=v&&(n[x]+=g*w*(x-v)/(.018*s),w*=f);return r}function A2(t,o,e){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);for(let d=0;d<s;d++){const h=d/t.sampleRate;a[d]=(Math.random()*2-1)*Math.pow(1-h/o,3)*.5}for(const d of e){const h=Math.floor((d+n*.0031)*t.sampleRate);h<s&&(a[h]+=.6*(1-d/o))}}return r}class O4{constructor(o){Ie(this,"ctx",null);Ie(this,"master");Ie(this,"dry");Ie(this,"wetIn");Ie(this,"wetOut");Ie(this,"passageSend");Ie(this,"courtSend");Ie(this,"noise");Ie(this,"pink");Ie(this,"tiles",[]);Ie(this,"lastTile",0);Ie(this,"cicadas",[]);Ie(this,"pools");Ie(this,"poolGain");Ie(this,"poolPanner");Ie(this,"outside");Ie(this,"nextSong",0);Ie(this,"nextVoice",0);Ie(this,"birds");Ie(this,"whistle");Ie(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=P2(e,3),this.pink=P2(e,6,!0),this.tiles=Array.from({length:6},(d,h)=>U4(e,this.noise,h));const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(s).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=A2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=A2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=e,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,e,s,r=3,n=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=n,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=s,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const r=o.createGain();r.gain.value=.016;const n=o.createOscillator();n.frequency.value=.07;const a=o.createGain();a.gain.value=.009,n.connect(a).connect(r.gain),n.start(),e.connect(s).connect(r).connect(this.outside)}for(const[e,s,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const n=o.createBiquadFilter();n.type="lowpass",n.frequency.value=750,n.Q.value=-3;const a=o.createGain();a.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/s;const h=o.createGain();h.gain.value=.022,d.connect(h).connect(a.gain);const p=o.createGain();p.gain.value=420,d.connect(p).connect(n.frequency),d.start(),this.loop(this.pink,r).connect(n).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const n=o.createGain();n.gain.value=300,r.connect(n).connect(s.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,s=[];for(const r of o)s.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&s.push(r);for(const r of s.slice(0,7)){const n=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const d=e.createGain();d.gain.value=0;const h=e.createOscillator();h.type="square",h.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,h.connect(p).connect(d.gain),h.start();const m=e.createGain();m.gain.value=0;const g=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(a).connect(d).connect(m).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:m,p:g,x:r.x,z:r.z})}}add(o){const e=o.filter(s=>s.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const s=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const n=this.birds.filter(g=>{const l=Math.hypot(o-g.x,e-g.z);return l>5&&l<17}),a=n[Math.floor(Math.random()*n.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const d=this.panner(a.x,4.4,a.z,8,.65);d.connect(this.outside);const h=.91+Math.random()*.18;let p=s.currentTime+.04;const m=(g,l,c,f,v)=>{const i=s.createOscillator();i.setPeriodicWave(this.whistle);const w=g*(.9+Math.random()*.2);i.frequency.setValueAtTime(l*h,p),i.frequency.exponentialRampToValueAtTime(c*h,p+w*.32),i.frequency.exponentialRampToValueAtTime(f*h,p+w*.86),i.frequency.exponentialRampToValueAtTime(f*h*.92,p+w);const x=s.createGain();x.gain.setValueAtTime(0,p);const y=v*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(y,p+.012),x.gain.exponentialRampToValueAtTime(y*.65,p+w*.62),x.gain.linearRampToValueAtTime(0,p+w),i.connect(x).connect(d),i.start(p),i.stop(p+w),p+=w+.008+Math.random()*.014};if(!r)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),p+=.1;const g=3+Math.floor(Math.random()*4);for(let l=0;l<g;l++){const c=3420-l*95;m(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,s){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,a=r.createBufferSource(),d=r.createGain(),h=(s?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,d.gain.value=.54*h,a.connect(d).connect(this.dry),d.connect(this.wetIn),a.start(n);return}a.buffer=this.noise;const p=r.createBiquadFilter(),m=r.createBiquadFilter();let g=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,g=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,g=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,g=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,g=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,g=.06}if(m.type="peaking",m.frequency.value=350,m.gain.value=8,d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(.32*h,n+.004),d.gain.exponentialRampToValueAtTime(.001,n+g),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(m).connect(d),d.connect(this.dry),d.connect(this.wetIn),a.start(n,Math.random()*2,g+.02),o==="pebble")for(let l=1;l<3;l++){const c=r.createBufferSource();c.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,n+l*.025),f.gain.linearRampToValueAtTime(.12*h,n+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,n+l*.025+.04),c.connect(p),c.connect(f).connect(this.dry),c.start(n+l*.025,Math.random()*2,.05)}}update(o,e,s,r,n,a){if(!this.ctx)return;const d=this.ctx,h=d.listener,p=d.currentTime;h.positionX&&(h.positionX.setTargetAtTime(o,p,.05),h.positionY.setTargetAtTime(e,p,.05),h.positionZ.setTargetAtTime(s,p,.05),h.forwardX.setTargetAtTime(Math.sin(r),p,.05),h.forwardY.value=0,h.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),h.upX.value=0,h.upY.value=1,h.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),p,.3),this.cicadas.forEach((l,c)=>{const f=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*n),p,.5)});let m=1/0,g;for(const l of this.pools){const c=Math.hypot(o-l.x,s-l.z);c<m&&(m=c,g=l)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),p,.4),this.outside.gain.setTargetAtTime(1-n*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,s)}}const Oh=a0([-100.46,74.56],[45.08,-26.42]),Es=(t,o)=>pt(Oh,t,o),w6=(t,o)=>we(Oh,t,o),H4={x0:-125,x1:-46,z0:38,z1:154};function Wa(t,o,e,s,r,n,a){const[d,h]=Es(s,r);return{id:t,label:o,photo:"IMG_"+e,x:d,z:h,yaw:n,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Hh=[Wa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Wa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Wa("E2B","Eva · bench",2727,38.4,0,235,-20),Wa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Wa("E2D","Eva · paving",2732,18.8,0,218,-45),Wa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[zr,I2]=G2.find(t=>t.id==="jorge").points,Y4=a0([zr[0],zr[1]],[I2[0]-zr[0],I2[1]-zr[1]]),A1=(t,o)=>pt(Y4,t,o),X4={x0:-140,x1:-15,z0:100,z1:198};function La(t,o,e,s,r,n,a,d){const[h,p]=A1(s,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:p,yaw:n,pitch:a,fov:62,note:d}}const Yh=[La("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),La("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),La("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),La("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),La("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),La("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Z4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),K4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],J4={x0:-130,x1:49,z0:90,z1:245},Xh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...K4,...Z4],hc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:It(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Q4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?hc[0]:hc.find(e=>e.id===o)??null}function m1(t,o,e,s,r,n,a=n+.3){const d=a0(o,[s[0]-o[0],s[1]-o[1]]);return{a:t,b:e,frame:d,strip:n,mouth:a,length:we(d,...s)[0],cross:we(d,...r)[0]}}const Zh=[m1("elena",Es(-24.5,0),"eva",Es(-13,0),Es(-16.9,0),.5),m1("elena",Es(56,0),"eva",Es(47,0),Es(51.4,0),.36),m1("eva",Es(0,76),"jorge",A1(93.415,-2),[-60.1,142.8],.34),m1("jorge",A1(39,0),"coast",A1(39,6),A1(39,2.4),4),m1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],_2=.7,t6=.4;function e6(t,o,e){return Zh.some(s=>{if(t!==s.a&&t!==s.b)return!1;const[r,n]=we(s.frame,o,e);return Math.abs(n)>s.strip?!1:t===s.a?r>=0&&r<=s.cross+_2:r>=s.cross-_2&&r<=s.length})}function o6(t,o,e){for(const s of Zh){if(t!==s.a&&t!==s.b)continue;const[r,n]=we(s.frame,o,e);if(r<0||r>s.length||Math.abs(n)>s.mouth)continue;const a=t===s.a?1:-1;if((r-s.cross)*a<t6)continue;const d=Math.max(-s.strip+.05,Math.min(s.strip-.05,n));return{to:a>0?s.b:s.a,spot:pt(s.frame,r,d),back:pt(s.frame,s.cross-a*.8,d)}}return null}const[Sr,Pr]=kd.points,Ar=a0([(Sr[0]+Pr[0])/2,(Sr[1]+Pr[1])/2],[Pr[1]-Sr[1],Sr[0]-Pr[0]]);function n6(t,o,e,s){if(t!=="coast")return null;const[r,n]=we(Ar,o,e),a=Math.sin(s)*Ar.ax-Math.cos(s)*Ar.az;return Math.abs(r)>.75||Math.abs(n)>.6||a*-Math.sign(r)<.6?null:pt(Ar,-Math.sign(r)*1.1,0)}const q0=t=>document.getElementById(t);function g1(t,o){q0("loader-bar").style.width=Math.round(t*100)+"%",q0("loader-text").textContent=o}function Bi(t){const o=q0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",q0("loader").hidden=!0}const s6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function a6(t,o){if(on(Uo[1],t,o)||on(Uo[2],t,o))return"Calle Elena · covered walkway";if(on(Uo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(C0(t,o,Ja)||C0(t,o,Qa))return"Main car park · provisional";if(t>-92&&N1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",s=9;for(const r of gn){const n=ys(r,t,o).d;n<s&&(s=n,e=r.name)}return e}const Tn={elena:{views:[...tl,...hc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Hh,bounds:H4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Yh,bounds:X4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Xh,bounds:J4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function r6(){var Ne;t3(),e3();const t=$3(),o=(Ne=t.cam)==null?void 0:Ne.toUpperCase();let e=["eva","jorge","coast"].find(At=>Tn[At].views.some(Qt=>Qt.id===o))??"elena";const s=()=>Tn[e].views[0];_f();{const At=new URLSearchParams(location.search);At.get("el")&&(Oa.el=Number(At.get("el"))),At.get("az")&&(Oa.az=Number(At.get("az")))}f1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=q0("view"),n=new e2(t.time?{time:t.time}:{});t.quality?n.value.quality=t.quality:f1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=e2.defaultQuality(!0)),(t.cam||!t.hud)&&(n.value.flashlight=!1);let a;try{a=new d5(r,()=>n.value)}catch(At){Bi("WebGL 2 is required. "+At.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Bi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const d=a.renderer,h=new Xi,p=new Hd(62,16/9,.05,400);h.add(p),g1(.05,"Lighting the sky");const m=new w5(d);h.add(m.dome);const g=new Yd(16777215,1);g.castShadow=!0,h.add(g,g.target),a.sun=g;const l=new Xd(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),p.add(l,l.target);let c=s().shafts??1,f=s().warm??0;const v={x0:-203,x1:-137,z0:-4,z1:47};let i=!1,w=0;a.viewEV=s().ev??0;let x=Vl(n.value.time);const y=()=>Tn[e].bounds??(i?v:[void 0,p3,u3][w]),k=()=>{Ef(g,x.dir,Ws[n.value.quality].shadowSize,y()),d.shadowMap.needsUpdate=!0},z=()=>w>0&&n.value.time==="golden"?.85:f,S=()=>{f0.uSkyWarm.value=z(),x=Vl(n.value.time),g.color.copy(x.colour),g.intensity=f0.uSunIntensity.value,a.sunColor.copy(x.colour).multiplyScalar(f0.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*c,a.flare=n.value.time==="midday"?.5:1,k(),m.refreshEnvironment(h);const At=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),Qt=f0.uSunIntensity.value*Math.pow(At,.6)*.42*(1+.9*f0.uSkyWarm.value);f0.uGroundBounce.value.setRGB(x.colour.r*.4*Qt,x.colour.g*.26*Qt,x.colour.b*.17*Qt)},u=Ws[n.value.quality];a.setQuality(u);const M=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[At,Qt]=P();a.fit(At,Qt,t.w?1:M()),p.aspect=At/Qt,p.fov=At<Qt?78:62,p.updateProjectionMatrix()};A(),S(),g1(.15,"Building "+Tn[e].name),await s6();const j={elena:async()=>{var ge;const At=Gf().catch(de=>(console.warn("Miguel banana unavailable",de),null)),Qt=await N4(h,(de,pe)=>g1(.15+.7*de,pe),Ws[n.value.quality]),Se=await At;return Se&&((ge=Qt.group.getObjectByName("W1"))==null||ge.add(Se)),Qt},eva:async()=>(await I1(async()=>{const{buildEva:At}=await import("./index-B0LrpUXe.js");return{buildEva:At}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(h),jorge:async()=>(await I1(async()=>{const{buildJorge:At}=await import("./index-LODdPaHU.js");return{buildJorge:At}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(h),coast:async()=>(await I1(async()=>{const{buildCoast:At}=await import("./index-CtkkksX9.js");return{buildCoast:At}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(h)},_={},I=async At=>{const Qt=_[At];if(Qt)return Qt;const Se=await j[At](),ge=Se.walkable;return Se.walkable=(de,pe)=>ge(de,pe)||e6(At,de,pe),_[At]=Se};let G=await I(e);a.setAirBoxes(G.airs),d.shadowMap.needsUpdate=!0;const T=new $4({walkable:(At,Qt)=>G.walkable(At,Qt),groundY:(At,Qt)=>G.groundY(At,Qt),slide:(At,Qt)=>{var Se;return(Se=G.slide)==null?void 0:Se.call(G,At,Qt)}});function L(At=!1){var Je;const Qt=e==="elena"&&(w>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),Se=w===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,ge=Qt?Se?2:1:0,de=i?3:0,pe=e==="elena"&&!Qt&&T.x>-195-de&&T.x<-143+de&&T.z>1-de&&T.z<37+de;(ge!==w||pe!==i)&&(i=pe,w=ge,f0.uSkyWarm.value!==z()?S():k()),(Je=G.sections)!=null&&Je.update(T.x,T.z,At)&&(d.shadowMap.needsUpdate=!0)}const q=new O4(G.emitters);q.setEnabled(n.value.sound);let W=Tn[e].bounds?Tn[e].views.find(At=>At.id===o):B3(t.cam)??Q4(t.cam)??null;const C=(At,Qt=!0)=>{T.teleport(At.x,At.z,At.yaw,At.pitch,At.y),L(!0);const Se=At.time??"golden";Qt&&(a.viewEV=At.ev??0);const ge=At.sunEl??NaN,de=At.sunAz??NaN;Qt&&(f=At.warm??0);const pe=Qt?z():f0.uSkyWarm.value,Je=!(Object.is(Cs.el,ge)&&Object.is(Cs.az,de))||pe!==f0.uSkyWarm.value;if(f0.uSkyWarm.value=pe,Qt&&(c=At.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*c,Cs.el=ge,Cs.az=de),Qt&&(!t.time&&n.value.time!==Se||Je)){t.time||(n.value.time=Se),S();const m0=document.getElementById("s-time");m0&&(m0.value=Se)}if(a.glareWorld=null,a.glareAmt=0,Qt&&At.glare){T.apply(p,0,0),p.updateMatrixWorld();const b0=new rt(At.glare[0]*2-1,At.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(b0,11),a.glareAmt=At.glare[2]}const u0=q0("compare");u0.src="photos-ref/"+At.photo+".jpg"},F=W??s();C(F,!!W);const V=o3(location.search),$=!!V&&G.walkable(V[0],V[1]);$&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,L(!0));for(const At of document.querySelectorAll(".to-base")){const Qt=()=>{At.href=_l(T,(W==null?void 0:W.id)??null)};for(const Se of["pointerdown","contextmenu","focus","click"])At.addEventListener(Se,Qt)}T.apply(p,0,0),g1(.92,"Compiling shaders"),await d.compileAsync(h,p),g1(1,"Ready"),q0("loader").hidden=!0;let N=t.autostart||!t.hud?"play":"title",Z=!!W&&(!t.hud||t.autostart)&&!t.hud;const ht=new Set,gt={move:new W0,run:!1,crouch:!1,lookDX:0,lookDY:0};let jt=!1,Gt=!1;const yt={id:-1,x:0,y:0,cx:0,cy:0},$t={id:-1,x:0,y:0};let Bt=!1,ye=0,Wt=0;const ie=.0022,Me=q0("hud"),ee=q0("panel"),Ht=q0("title"),je=At=>{const Qt=q0("toast");Qt.textContent=At,Qt.classList.add("show"),clearTimeout(je.h),je.h=window.setTimeout(()=>Qt.classList.remove("show"),1800)};let ae;const Kt=At=>{N=At,ae==null||ae.setEnabled(At==="play"&&t.hud),Ht.hidden=At!=="title",Me.hidden=At==="title"||!t.hud,ee.hidden=At!=="pause",At!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Kt(N);const Ee=new URLSearchParams(location.search);if(t.hud&&Ee.get("coverageView")==="1"){const At=Ee.has("pose")?"pose":o||F.id,Qt=$?V:[F.x,F.z],ge=Math.hypot(T.x-Qt[0],T.z-Qt[1])>.05||(Ee.has("pose")?!$:!!o&&!W),de=document.createElement("button");de.id="coverage-replay",de.textContent=`${ge?"Fallback":"Replay"} · ${At.slice(0,24)} → ${$?"pose":F.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,de.onclick=()=>de.remove(),Me.append(de)}V&&!$&&je("You can't stand at that spot in Afterlight yet");const qe=()=>{N==="play"&&n.value.sound&&q.start()};window.addEventListener("click",qe),window.addEventListener("pointerdown",qe),window.addEventListener("touchend",qe,{passive:!0});const ve=()=>{if(!(f1||!t.hud))try{const At=r.requestPointerLock();At&&typeof At.catch=="function"&&At.catch(()=>{})}catch{}};q0("explore").addEventListener("click",()=>{Z=!1,Kt("play"),ve()});const se=()=>Kt("pause");q0("title-gear").addEventListener("click",se),q0("btn-pause").addEventListener("click",se),q0("panel-close").addEventListener("click",()=>Kt(Ht.hidden||N!=="title"?"play":"title")),q0("btn-resume").addEventListener("click",()=>{Kt("play"),ve()}),q0("btn-restart").addEventListener("click",()=>{C(s()),Kt("play"),ve(),je(Tn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!f1&&!(ae!=null&&ae.isBusy())&&Kt("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&ve()}),window.addEventListener("keydown",At=>{var Qt,Se;N==="map"||ae!=null&&ae.isBusy()||(At.repeat||qe(),ht.add(At.code),At.code==="Escape"&&(N==="pause"?(Kt("play"),ve()):N==="play"&&Kt("pause")),N==="play"&&(At.code==="KeyF"&&!At.shiftKey&&(n.set("flashlight",!n.value.flashlight),je(n.value.flashlight?"Torch on":"Torch off")),At.code==="KeyF"&&At.shiftKey&&((Se=(Qt=document.documentElement).requestFullscreen)==null||Se.call(Qt)),At.code==="KeyG"&&(n.set("bounce",!n.value.bounce),je(n.value.bounce?"Bounced light on":"Bounced light off")),At.code==="KeyC"&&(jt=!jt),At.code==="KeyP"&&te()))}),window.addEventListener("keyup",At=>ht.delete(At.code)),window.addEventListener("blur",()=>ht.clear()),document.addEventListener("mousemove",At=>{N==="play"&&(document.pointerLockElement===r?(gt.lookDX+=At.movementX*ie,gt.lookDY+=At.movementY*ie):Bt&&(gt.lookDX+=(At.clientX-ye)*ie*1.4,gt.lookDY+=(At.clientY-Wt)*ie*1.4,ye=At.clientX,Wt=At.clientY))}),r.addEventListener("mousedown",At=>{Bt=!0,ye=At.clientX,Wt=At.clientY}),window.addEventListener("mouseup",()=>Bt=!1);const Yt=q0("stick"),et=Yt.querySelector("i");Yt.addEventListener("touchstart",At=>{const Qt=At.changedTouches[0],Se=Yt.getBoundingClientRect();yt.id=Qt.identifier,yt.cx=Se.left+Se.width/2,yt.cy=Se.top+Se.height/2,yt.x=(Qt.clientX-yt.cx)/(Se.width/2),yt.y=(Qt.clientY-yt.cy)/(Se.height/2),At.preventDefault()},{passive:!1});const zt=At=>{for(const Qt of Array.from(At.changedTouches))if(Qt.identifier===yt.id){const Se=Yt.getBoundingClientRect();let ge=(Qt.clientX-yt.cx)/(Se.width/2),de=(Qt.clientY-yt.cy)/(Se.height/2);const pe=Math.hypot(ge,de);pe>1&&(ge/=pe,de/=pe),yt.x=ge,yt.y=de,et.style.transform="translate("+ge*34+"px,"+de*34+"px)"}else Qt.identifier===$t.id&&(gt.lookDX+=(Qt.clientX-$t.x)*.0048,gt.lookDY+=(Qt.clientY-$t.y)*.0048,$t.x=Qt.clientX,$t.y=Qt.clientY);At.preventDefault()},ut=At=>{for(const Qt of Array.from(At.changedTouches))Qt.identifier===yt.id&&(yt.id=-1,yt.x=yt.y=0,et.style.transform=""),Qt.identifier===$t.id&&($t.id=-1)};r.addEventListener("touchstart",At=>{if(N!=="play")return;const Qt=At.changedTouches[0];$t.id<0&&($t.id=Qt.identifier,$t.x=Qt.clientX,$t.y=Qt.clientY),At.preventDefault()},{passive:!1}),window.addEventListener("touchmove",zt,{passive:!1}),window.addEventListener("touchend",ut),window.addEventListener("touchcancel",ut),q0("btn-crouch").addEventListener("click",()=>jt=!jt),q0("btn-run").addEventListener("click",()=>{Gt=!Gt,q0("btn-run").classList.toggle("on",Gt)}),q0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const Et=[["exposure",At=>(At>=0?"+":"")+At.toFixed(1)+" EV"],["bodycam",At=>Math.round(At*100)+"%"],["motion",At=>Math.round(At*100)+"%"],["sharpness",At=>Math.round(At*100)+"%"]];for(const[At,Qt]of Et){const Se=q0("s-"+At),ge=q0("o-"+At);Se.value=String(n.value[At]),ge.textContent=Qt(Number(Se.value)),Se.addEventListener("input",()=>{n.set(At,Number(Se.value)),ge.textContent=Qt(Number(Se.value))})}const Ct=q0("s-quality"),Lt=()=>Ct.querySelectorAll("button").forEach(At=>At.classList.toggle("on",At.dataset.q===n.value.quality));Lt(),Ct.querySelectorAll("button").forEach(At=>At.addEventListener("click",()=>{const Qt=At.dataset.q;n.set("quality",Qt),a.setQuality(Ws[Qt]),A(),S(),Lt(),je(Ws[Qt].label)}));const Vt=q0("s-time");Vt.value=n.value.time,Vt.addEventListener("change",()=>{n.set("time",Vt.value),S()});const Xt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[At,Qt]of Xt){const Se=q0(At);Se.checked=!!n.value[Qt],Se.addEventListener("change",()=>n.set(Qt,Se.checked))}n.on((At,Qt)=>{for(const[Se,ge]of Xt)ge===Qt&&(q0(Se).checked=!!At[ge]);Qt==="sound"&&(q.setEnabled(At.sound),At.sound&&q.start())});const oe=q0("photo-views");for(const At of[...tl,...hc,...Xh,...Yh,...Hh]){const Qt=document.createElement("button");Qt.innerHTML="<b>"+At.id+"</b>"+At.label,Qt.title=At.note+" ("+At.photo+")",Qt.addEventListener("click",()=>{Kt("play"),ve();const Se=Object.keys(Tn).find(ge=>Tn[ge].views.includes(At));Se===e?C(At):Qe(Se,()=>C(At))}),oe.appendChild(Qt)}const re=q0("t-compare");re.addEventListener("change",()=>q0("compare").hidden=!re.checked);const te=()=>{a.render(h,p,{time:performance.now()/1e3,dt:1/60});const At=r.toDataURL("image/jpeg",.92),Qt=document.createElement("a"),Se=new Date,ge=de=>String(de).padStart(2,"0");Qt.download="villacana-"+Se.getFullYear()+"-"+ge(Se.getMonth()+1)+"-"+ge(Se.getDate())+"T"+ge(Se.getHours())+"-"+ge(Se.getMinutes())+"-"+ge(Se.getSeconds())+".jpg",Qt.href=At,Qt.click(),je("Still saved")};q0("btn-save").addEventListener("click",te);const ue=()=>{ht.clear(),Bt=!1,yt.id=$t.id=-1,yt.x=yt.y=gt.lookDX=gt.lookDY=0,et.style.transform=""},he=t.hud&&a3(()=>{if(xe||ae!=null&&ae.isBusy()||N!=="play"&&N!=="pause")return;const At=N;if(ue(),T.speed){const{x:Qt,y:Se,z:ge,yaw:de,pitch:pe}=T;T.teleport(Qt,ge,0,0),Object.assign(T,{y:Se,yaw:de,pitch:pe,speed:0})}return Kt("map"),()=>Kt(At)});t.hud&&(ae=Qd({source:"afterlight",scene:h,camera:p,canvas:r,ignoreObject:m.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(n3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(_l(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:ue,draw:()=>a.render(h,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:At=>{At&&document.pointerLockElement&&document.exitPointerLock()}}),ae.setEnabled(N==="play")),window.addEventListener("resize",A);const Xe=q0("veil");let xe=!1,Jt=0;const Re=At=>new Promise(Qt=>setTimeout(Qt,At)),e0=async(At,Qt)=>{if(!xe){xe=!0,Jt=performance.now(),Xe.textContent=At,Xe.classList.add("on");try{await Re(200),await Qt()}finally{xe=!1,Xe.classList.remove("on")}}},Qe=(At,Qt,Se)=>e0(_[At]?"":"Opening "+Tn[At].name,async()=>{let ge;try{const de=!_[At];ge=await I(At),de&&q.add(ge.emitters)}catch(de){console.warn("Could not open "+At,de),Se==null||Se(),je("Could not open "+Tn[At].name+". Check your connection");return}h.remove(G.group),h.add(ge.group),G=ge,e=At,W=s(),i=!1,w=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(G.airs),S(),Qt(),L(!0),T.apply(p,0,0),await d.compileAsync(h,p),d.shadowMap.needsUpdate=!0}),v0=(At,Qt)=>T.teleport(At,Qt,T.yaw*180/Math.PI,T.pitch*180/Math.PI),ne=()=>{if(xe)return;const At=o6(e,T.x,T.z);if(At){Qe(At.to,()=>v0(...At.spot),()=>v0(...At.back));return}const Qt=n6(e,T.x,T.z,T.yaw);Qt&&e0("",()=>v0(...Qt))};let be=performance.now(),Ge=0,Pe=0,We=0,_e=0,Te="",Fe=0;const Ue={camera:p,pipeline:a,scene:h,store:n,player:T,frames:0,fps:0,openPanel:se,goHero:C,updateSections:L,get world(){return G},get region(){return e},get moving(){return xe},builds:()=>_};window.__pilot=Ue;const Ce=At=>{const Qt=Math.min(.1,(At-be)/1e3);if(be=At,N==="map"||xe&&Xe.classList.contains("on")&&At-Jt>200){requestAnimationFrame(Ce);return}const Se=At/1e3;f0.uTime.value=Se;const ge=n.value;if(f0.uBounce.value+=((ge.bounce?1:0)-f0.uBounce.value)*Math.min(1,Qt*6),l.intensity=ge.flashlight?14:0,xe)T.speed=0;else if(N==="play"&&!Z){const de=pe=>ht.has(pe)?1:0;gt.move.set(de("KeyD")-de("KeyA")+yt.x,de("KeyW")+de("ArrowUp")-de("KeyS")-de("ArrowDown")-yt.y),gt.lookDX+=(de("ArrowRight")-de("ArrowLeft"))*Qt*1.8,gt.run=ht.has("ShiftLeft")||ht.has("ShiftRight")||Gt||Math.hypot(yt.x,yt.y)>.95,gt.crouch=jt,T.update(Qt,gt,ge.motion),ne()}else N==="title"&&(gt.lookDX=Math.sin(Se*.15)*6e-4,gt.lookDY=0,gt.move.set(0,0),T.update(Qt,gt,ge.motion));if(gt.lookDX=0,gt.lookDY=0,T.apply(p,Z?0:ge.motion,Se),L(),m.follow(p),q.update(p.position.x,p.position.y,p.position.z,T.yaw,G.coverAt(T.x,T.z),Se),he&&he(ge.coverage===!0&&N!=="title",T.x,T.z),N==="play"&&t.hud){const de=Tn[e].place??a6(T.x,T.z);de!==Te&&(Te=de,Fe=Se,q0("place").textContent=de),q0("place").style.opacity=Se-Fe<3.5?"1":"0"}G.motes.group.visible=ge.shafts,G.motes.bind(g,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(h,p,{time:Se,dt:Qt}),Ge++,_e++,We+=Qt,We>1&&(Pe=_e/We,_e=0,We=0),Ue.frames=Ge,Ue.fps=Math.round(Pe),requestAnimationFrame(Ce)};T.onStep=At=>q.step(G.surfaceAt(T.x,T.z),At,gt.crouch),requestAnimationFrame(Ce)}r6().catch(t=>Bi(String(t&&t.message?t.message:t)));export{Ze as M,Oh as a,F4 as b,Y4 as c,A1 as d,nh as e,q4 as f,E4 as g,w6 as l,Ot as m,wc as p,Zt as r,D0 as x};
