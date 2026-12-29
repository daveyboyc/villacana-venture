const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CfawuSwE.js","./materials-C6Ai9jdB.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-Brb4Uq2L.js","./middle_pool-_rl4xLs1.js","./geom-nXPzhRTs.js","./materials-gCrTQGcU.js","./slice-buildings-B1MUGNB-.js","./main-pool-lawn-BKU9oBwI.js","./silvia-paving-UMPS0TUG.js","./notes-tool-0TiW3bET.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-DDLLub4L.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-lL48XZKE.js","./index-VONJdD7K.js","./ground_plan_main_pool-C9t6Clve.js","./dali_car_park_details-BNt94YGP.js"])))=>i.map(i=>d[i]);
var yd=Object.defineProperty;var Md=(t,o,e)=>o in t?yd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>Md(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as G1,c as Oi,e as z0,f as c0,t as pt,h as xe,i as Do,w as T1,k as q2,s as kd,p as V0,l as ws,o as xn,q as xo,g as Ka,u as zd,v as Ma,x as mo,y as J1,z as Fr,A as Sd,B as Pd,C as Hi,D as Bo,E as Yn,m as Va,F as Qs,G as Yi,n as lo,H as W2,I as ro,J as x1,K as U0,L as Ad,M as Id,j as _d,N as Ed,O as Gd,P as Td,Q as jd,R as Dd,S as kt,T as ka,U as us,V as wo,W as Xi,X as Wc,Y as j1,Z as xi,$ as cn,a0 as L2,a1 as Os,a2 as R2,a3 as qd,a4 as C2,a5 as bi,a6 as Wd,a7 as Ld,a8 as Nr,a9 as Rd,aa as yi,ab as Vr,ac as nn}from"./middle_pool-_rl4xLs1.js";import{C as me,V as fs,a as at,D as Cd,R as Zi,H as pc,B as uo,F as P0,O as Fd,S as Ki,M as r0,b as Ji,W as F2,L as B1,c as W0,d as H0,U as Mi,A as Nd,e as Vd,f as Bd,N as $d,g as Ud,P as Od,h as Hd,i as Yd,I as zs,j as Xd,k as Zd,l as Kd,m as Jd,n as Kn,o as N2,p as V2,q as Qd,r as t3,s as jo,G as So,t as Q1,u as Ne,v as Pl,w as Qi,x as Ws,Q as Es,y as $1,z as dn,E as e3,J as o3,K as tl,T as Ro,X as jn,Y as Br,Z as ks,_ as $r,$ as uc,a0 as fa,a1 as s3,a2 as Al,a3 as ts,a4 as n3,a5 as B2,a6 as Il,a7 as kn,a8 as _l,a9 as mn,aa as $2,ab as a3,ac as r3,ad as c3,ae as i3,af as l3,ag as h3}from"./materials-C6Ai9jdB.js";import{a as U2}from"./asset-DmZE65Zp.js";import{c as ko,d as ln,a as ss,b as mc,t as d3,e as va,p as f3,f as Lc,g as Cn,l as El,h as p3,i as Tr,m as u3}from"./notes-tool-0TiW3bET.js";import{b as m3}from"./play-notes-store-C9-3gUoS.js";import{m as g3,r as v3,b as Gl,a as w3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function x3(){const[t,o,e]=await Promise.all([fetch(U2("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),G1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),G1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),n=t.grid;if(!(n!=null&&n.rows)||!n.areas||!(n.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:n,areas:o.areas,status:e}}const Tl={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function b3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),n=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),s=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const l of[s,a])l.onclick=p=>{if(!l.href||p.ctrlKey||p.metaKey||p.shiftKey||p.altKey)return;p.preventDefault();const v=t();if(!v)return;const d=document.createElement("iframe");d.title="Resort coverage map",d.src=l.href,r.append(d);const g=b=>{var y;b.origin===location.origin&&b.source===d.contentWindow&&((y=b.data)==null?void 0:y.type)==="coverage-close"&&r.close()};window.addEventListener("message",g),r.onclose=()=>{window.removeEventListener("message",g),d.remove(),v(),l.focus({preventScroll:!0})},r.showModal()};let h,i=!1,f=NaN,m=NaN,u;function c(l,p){const v=h==null?void 0:h.areas.find(b=>b.area===l);e.textContent=l?l.replaceAll("-"," ").replace(/\b\w/g,b=>b.toUpperCase()).replace("Dali","Dalí"):"Unknown area",n.textContent=p;const d=v&&h?h.status.accessStatus(v):"unknown",g=v&&h?h.status.finishStatus(v):"unknown";s.textContent="Access "+(d==="green"?"✓ Reached and returned":d==="red"?"× Blocked or disconnected":Tl[d]),a.textContent="Finish "+(g==="green"?"✓ Elena approved":g==="red"?"× Missing or incorrect":Tl[g]),v?(s.href="./coverage.html?layer=access#"+encodeURIComponent(l),a.href="./coverage.html?layer=finish#"+encodeURIComponent(l)):(s.removeAttribute("href"),a.removeAttribute("href"))}return(l,p,v)=>{var k;if(!l){o.hidden||(o.hidden=!0,f=m=NaN);return}if(o.hidden&&(o.hidden=!1,!h&&!i&&(i=!0,c("","Loading…"),x3().then(z=>{h=z}).catch(()=>c("","Data unavailable")).finally(()=>{i=!1}))),!h)return;const d=h.grid,g=p-d.x0,b=v-d.z0;if(g>=f*d.step-.25&&g<(f+1)*d.step+.25&&b>=m*d.step-.25&&b<(m+1)*d.step+.25)return;f=Math.floor(g/d.step),m=Math.floor(b/d.step);const y=f>=0&&f<d.nx&&m>=0&&m<d.nz?(k=d.rows[m])==null?void 0:k[f]:void 0,S=y&&y!=="."?d.areas[y.charCodeAt(0)-97]??"":"";S!==u&&(u=S,c(S,h.status.current?"":"Stale evidence"))}}const rs={axis:Oi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},G0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:z0.end,stoneFrom:z0.across[0]}},jl={along:8*G0.ramp.pitch-G0.gate,across:2*G0.ramp.pitch-(G0.ramp.crossPhase+1.5*G0.ramp.pitch)},fe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Dl,apron:Rc,lane:Cc}=rs,O2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Dl.along.map(fe)}));
  vec2 d = p - vec2(${Dl.origin.map(fe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${fe(rs.crossing)};
  pitch = apron ? ${fe(Rc.pitch)} : ${fe(Cc.pitch)};
  edge = (apron ? ${fe(Rc.edge)} : ${fe(Cc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${fe(rs.slot)} : ${fe(rs.crossing)}),
              w.y + (apron ? ${fe(Rc.crossPhase)} : ${fe(Cc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${fe(rs.slot)}) < ${fe(rs.slotHalfBand)}
      || abs(w.x-${fe(rs.crossing)}) < ${fe(rs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ql,ramp:y3,porch:Wl}=G0,M3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${fe(ql.phase)},0.);
  vec2 landing = (p + vec2(${fe(jl.along)},${fe(jl.across)}))
                  * (${fe(ql.pitch)}/${fe(y3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${fe(Wl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${fe(Wl.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,gc=`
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
`,Vs=c0(rs.axis.origin,rs.axis.along),ps=(t,o)=>xe(Vs,t,o),k0=(t,o)=>pt(Vs,t,o),H2=30,k3=c0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),el=t=>pt(k3,H2,-t),vc=ps(...el(0))[0],Ja=[[2,.85],[6.4,.95],[rs.slot,.57],[rs.crossing,.57],[vc,.6]];function Ba(t){for(let o=1;o<Ja.length;o++){const[e,n]=Ja[o-1],[r,s]=Ja[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function z3(t,o){const[e,n]=ps(t,o);return e>=2&&e<vc&&Math.abs(n)<1.15?Ba(e):void 0}function S3(t,o){const[e,n]=ps(t,o);return e>=2.2&&e<vc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function ki(t,o){const[e,n]=ps(t,o);return e<25.6&&Math.abs(n)<2.3}function P3(t,o){const[e,n]=ps(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function A3(t,o){const[e,n]=ps(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function os(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Fn={x:-170.47,z:63.99,turn:-45,soil:.6};function Y2(){const t=Oi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const X2=-.54,vs=t=>t+X2,Co={x0:-125,x1:36,z0:-86,z1:103},I3={x0:-124,x1:-14,z0:-84,z1:52},_3={x0:-56,x1:36,z0:4,z1:104},[Ur,D1]=Do.wall.points,b1=Math.hypot(D1[0]-Ur[0],D1[1]-Ur[1]),ds=c0(D1,[D1[0]-Ur[0],D1[1]-Ur[1]]);function io(t,o){return pt(ds,t,-o)}function U1(t,o){const[e,n]=xe(ds,t,o);return[e,-n]}const Fc=T1.frame.origin,Ll=T1.frame.toward,Xn=c0(Fc,[Ll[0]-Fc[0],Ll[1]-Fc[1]]);function gn(t,o){return pt(Xn,t,o)}function E3(t,o){return xe(Xn,t,o)}const wc=t=>{const o=q2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Qa=q2.mainParkingRing,Or=wc("picasso"),O1=wc("picasso-beach-lane"),Bn=wc("picasso-access"),Hr=wc("bolivia"),q1=O1[0],Yr=O1[O1.length-1],$a=Math.hypot(Yr[0]-q1[0],Yr[1]-q1[1]),Ua=c0(q1,[Yr[0]-q1[0],Yr[1]-q1[1]]);function Fs(t,o){return pt(Ua,t,-o)}function Z2(t,o){const[e,n]=xe(Ua,t,o);return[e,-n]}const t1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Ys=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Xr=Do.island.centre,K2=Do.island.radius,Rl=Math.atan2(-Xn.cz,-Xn.cx),Cl=Math.atan2(-ds.az,-ds.ax),[Nc,Fl]=Do.centreRow.points,zi=c0(Nc,[Fl[0]-Nc[0],Fl[1]-Nc[1]]),G3=Math.atan2(zi.az,zi.ax),[Vc,Nl]=Do.southRow.points,T3=c0(Vc,[Nl[0]-Vc[0],Nl[1]-Vc[1]]),J2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Rl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Rl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(zi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:G3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Cl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Cl,length:3.9,width:1.72,height:1.46,seed:.78}],H1=ln.centreRowPalms.items.map(t=>t.at),j3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],D3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],q3=ss.parterre.corners,Si=xn.mouth.bollard;function At(t,o){let e=kd(t,o)+X2;const[n,r]=ps(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=xo((128-n)/5,0,1);e=e+(-.27-e)*s*xo((4-Math.abs(r))/1.5,0,1)}return e}function W3(t,o){const[e,n]=ps(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Co.x0&&t<=Co.x1&&o>=Co.z0&&o<=Co.z1&&(V0(t,o,Qa)||V0(t,o,t1)||V0(t,o,Ys)||ws(t,o,Bn)<=5.5||ws(t,o,Or)<=7.5||ws(t,o,O1)<=6.5||ws(t,o,Hr)<=6))}function L3(t,o){if(!W3(t,o))return;let e=At(t,o);const[n,r]=U1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,i=n>=14?2.6:1.65;r>=h&&r<=i&&(e+=.12*xo((27-n)/2.2,0,1))}const[s,a]=Z2(t,o);if(s>=0&&s<=$a&&a>=-2.95&&a<=-1.65&&(e+=.12),V0(t,o,Ys)){const[,h]=xe(T3,t,o);if(h>=1.95&&h<=3.25)e+=.28*xo((h-1.95)/1.3,0,1);else if(h>3.25){const i=xo((h-3.25)/2.4,0,1);e+=.28*(1-i)+.02*i}}return e}function Q2(t,o){const e=t.pivot,n=t.restPost,r=c0(e,[n[0]-e[0],n[1]-e[1]]),s=.21,[a,h]=pt(r,0,s),i={...r,ox:a,oz:h},f=[n[0]+r.cx*s,n[1]+r.cz*s],m=At(...e),u=At(...n),c=Math.hypot(f[0]-a-r.ax*.07,f[1]-h-r.az*.07,u-m),l=o*Math.PI/180;return{pivot:e,frame:i,rest:f,pivY:m,restY:u,armLen:c,angle:l,start:-.04,halfWidth:.024}}const th=Q2(Do.barriers[0],0),eh=Q2(Do.barriers[1],68);function Vl(t,o,e){if(e.angle>0)return!1;const[n,r]=xe(e.frame,t,o),s=.28;return n>=e.start-s&&n<=e.armLen+s&&Math.abs(r)<=e.halfWidth+s}function R3(t,o,e=.28){for(const n of J2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),i=r*a+s*h,f=-r*h+s*a;if(Math.abs(i)<n.length*.5+e&&Math.abs(f)<n.width*.5+e)return!0}return!1}function C3(t,o){if(t<Co.x0||t>Co.x1||o<Co.z0||o>Co.z1)return!1;let e=!1;const[n,r]=ps(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&ws(t,o,Bn)<=.85&&(e=!0),!e&&(V0(t,o,Qa)||V0(t,o,t1))&&(e=!0),!e&&V0(t,o,Ys)&&(e=!0),!e&&(ws(t,o,Hr)<=2.3||ws(t,o,Or)<=2.75)&&(e=!0);const[s,a]=Z2(t,o);if(!e&&s>=-1.5&&s<=$a+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,i]=U1(t,o);if(h>=-b1-.25&&h<=.35&&Math.abs(i)<.45)return!1;const[f,m]=E3(t,o);if(!(f>=74.7&&f<=78.3)&&f>=.5&&f<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-Xr[0],o-Xr[1])<K2+.35)return!1;for(const[c,l]of H1)if(Math.hypot(t-c,o-l)<.85)return!1;if(V0(t,o,j3)||V0(t,o,D3)||Vl(t,o,th)||Vl(t,o,eh)||V0(t,o,q3)||R3(t,o))return!1;for(const[c,l]of[[-10.1,49.2],[-9.1,50.6]]){const p=t-c,v=o-l,d=p*ds.ax+v*ds.az,g=-p*ds.az+v*ds.ax;if(Math.abs(d)<.78+.28&&Math.abs(g)<.56+.28)return!1}return!(Math.hypot(t-Si[0],o-Si[1])<.48)}const W1=93.6,y1=W1-mc.end,M0=-.27,M1=-mc.across[0],ha=mc.risers.map(t=>W1-t),Oa=71.7,e1=123;function Ca(t,o){return o<M1?M0*ha.filter(e=>t>e).length/ha.length:M0*xo((t-y1)/mc.end,0,1)}function F3(t,o){const[e,n]=ps(t,o);return e>=Oa&&e<=e1&&Math.abs(n)<=.95?Ca(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?M0:L3(t,o)}function N3(t,o){const[e,n]=ps(t,o);return e>=64&&e<=e1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||C3(t,o)}function Bc(t,o){const[e,n]=k0(t,o);return{x:e,z:n}}const V3=[[26,-.45,1.5],[29.7,-.45,1.5]],Dn=c0(Ka.center,Ka.forward),vn=(t,o)=>pt(Dn,t,o),oh=(t,o)=>xe(Dn,t,o),{beds:B3,openings:$3,doorway:$c,paving:Pi}=zd,Ai=[...Pi.sections,...V3],o1=Ai.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Ai[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Bl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=oh(t,o),r=.23;if(e<-7.6||e>Ai.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Ka.opening/2-r;const s=o1.find(h=>e<=h.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const sh=$3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=c0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=c0([...G0.origin],[...G0.along]),fo=G0.end,k1=[0,10,18,20.78,22.212226,23.61,29.5,fo],es=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),Y1=-2.1,dr=t=>(Y1+es(t)-1.081)/2,tn=(t,o=0)=>pt(bo,t,o+es(t)),Uc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(G0.gate-G0.ramp.end)/13.2];function q0(t){const o=Math.max(1,k1.findIndex(e=>e>=t));return Uc[o-1]+(Uc[o]-Uc[o-1])*(t-k1[o-1])/(k1[o]-k1[o-1])}function xc(t,o){const[e,n]=xe(bo,t,o);return[e,n-es(e)]}function U3(t,o){const[e,n]=xc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(n)<=1)return q0(e)}function O3(t,o){const[e,n]=xc(t,o);if(!(e<-.5||e>fo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>fo-.45?.61:.77)}const H3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(bo,r,s)));function Y3(t,o){const[e,n]=xe(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const X3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=tn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Z3=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),z1={x0:-186,x1:-117,z0:10,z1:126},K3={x0:-250,x1:-100,z0:-20,z1:140},J3=36.4552,Q3=-5.05,[t5,e5]=vn(-1.45,0),[o5,s5]=vn(12,.14),ol=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...X3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Bc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Bc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Bc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:t5,z:e5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:o5,z:s5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function n5(t){if(!t)return null;const o=t.toUpperCase();return ol.find(e=>e.id===o)??null}const Rn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},fr={grain:.019,halo:.032,fringe:0,distort:.103},$l={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function a5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Rn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const u1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function pr(){const t=new Cd(new Uint16Array(4),1,1,1);return t.format=Zi,t.type=pc,t.needsUpdate=!0,t}const p0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new me(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new me(.8,.6,.4)},uSkyZenith:{value:new me(.1,.2,.4)},uSkyMid:{value:new me(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new me(1,.5,.2)},uSkyGround:{value:new me(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:pr()},uProbeB:{value:pr()},uProbeC:{value:pr()},uProbeD:{value:pr()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new fs(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new fs(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new fs(0,0,-100,1))},uGroundBounce:{value:new me(.25,.14,.08)},uSkyWarm:{value:0}},sl=new uo;sl.setAttribute("position",new P0([-1,-1,0,3,-1,0,-1,3,0],3));sl.setAttribute("uv",new P0([0,0,2,0,0,2],2));const r5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",tr=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,c5=new Fd(-1,1,1,-1,0,1),nh=new Ki,nl=new r0(sl,void 0);nl.frustumCulled=!1;nh.add(nl);function $s(t,o,e={}){return new Ji({vertexShader:r5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Us(t,o,e){nl.material=o,t.setRenderTarget(e),t.render(nh,c5)}function en(t,o,e={}){return new F2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:pc,format:Zi,minFilter:B1,magFilter:B1,depthBuffer:!1,generateMipmaps:!1,...e})}const i5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${tr}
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
}`,l5=`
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
}`;class h5{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=en(o,e,{type:Mi}),this.tmp=en(o,e,{type:Mi}),this.gtao=$s(i5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new H0},uProj:{value:new H0},uRes:{value:new W0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$s(l5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new W0(1/o,1/e)},uProjInv:{value:new H0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Us(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Us(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const d5=`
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
}`,f5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class p5{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=$s(d5,{tSrc:{value:null},uTexel:{value:new W0},uClamp:{value:40}}),this.upMat=$s(f5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new W0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(en(o/r,e/r)),this.up.push(en(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,h=r;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Us(o,this.downMat,this.down[u]),s=this.down[u].texture,a=this.down[u].width,h=this.down[u].height;let i=this.down[this.levels-1].texture,f=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/f,1/m),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,Us(o,this.upMat,this.up[u]),i=this.up[u].texture,f=this.up[u].width,m=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const u5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${tr}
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
}`,m5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${tr}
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
}`,g5=`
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
}`;class v5{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=en(o,e,{generateMipmaps:!0,minFilter:Vd}),this.ldr=en(o,e,{type:Mi}),this.fxaa=$s(g5,{tSrc:{value:null},uRes:{value:new W0(o,e)}}),this.merge=$s(u5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new H0},uShaftRes:{value:new W0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new fs(0,0,0,0)},uGRes:{value:new W0(o,e)}}),this.comp=$s(m5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new W0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:fr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:fr.halo},uFringe:{value:fr.fringe},uDistort:{value:fr.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new me},uFlare:{value:1},uGlare:{value:new at},uWarm:p0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,h,i,f,m=!1){const u=this.merge.uniforms;u.tDepth.value=h??null,u.uLocalDaylight.value=!!(m&&h&&(i!=null&&i.isPerspectiveCamera)&&!(i instanceof Nd)&&!o.xr.isPresenting),i&&u.uLocalDaylight.value&&u.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),i&&(u.uNear.value=i.near,u.uFar.value=i.far),f&&u.uShaftRes.value.copy(f),u.tColor.value=e,u.tG.value=n,u.tAO.value=r,u.tShaft.value=s,u.tSSR.value=a,u.uAO.value=r?1:0,u.uShaft.value=s?1:0,u.uSSR.value=a?1:0,Us(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Us(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Us(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const w5=`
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
}`;class x5{constructor(){Se(this,"a",en(1,1));Se(this,"b",en(1,1));Se(this,"mat");Se(this,"first",1);this.mat=$s(w5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new W0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(s,.1),h.uFirst.value=this.first,h.uSize.value.set(n,r),this.first=0,Us(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ao={segments:24,rectangles:8,mats:4,air:4};function s1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ia(t){return{value:Array.from({length:t},()=>new fs(0,0,0,0))}}function ur(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function b5(t){const o=ur(t,"section"),e=new Map;let n=0,r=0,s=0;for(const g of o.values()){e.set(g.id,ur(g.lanes,g.id+" lane")),ur(g.rectangles,g.id+" rectangle"),ur(g.mats,g.id+" mat");for(const b of g.lanes){if(b.pts.length<2)throw Error(`Empty lane ${g.id}/${b.id}`);n+=b.pts.length-1}r+=g.rectangles.length,s+=g.mats.length}s1("lane segments",n,ao.segments),s1("rectangles",r,ao.rectangles),s1("mats",s,ao.mats);const a=Ia(ao.segments),h=Ia(ao.segments),i=Ia(ao.rectangles),f=Ia(ao.rectangles),m=Ia(ao.rectangles),u=Ia(ao.mats),c={value:new fs(0,0,0,0)};let l=0,p=0,v=0;for(const g of o.values()){const b=e.get(g.id);for(const y of[...b.keys()].sort()){const S=b.get(y);let k=0;for(let z=1;z<S.pts.length;z++){const[w,x]=S.pts[z-1],[P,A]=S.pts[z],E=Math.hypot(P-w,A-x);if(!(E>0&&Number.isFinite(E)&&S.hw>0))throw Error(`Invalid segment ${g.id}/${y}/${z-1}`);a.value[l].set(w,x,P,A),h.value[l++].set(S.hw,S.front,k,S.kind),k+=E}}for(const y of g.rectangles)i.value[p].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),f.value[p].set(y.a0,y.a1,y.c0,y.c1),m.value[p++].set(y.kind,y.y,0,0);for(const y of g.mats)u.value[v].set(y.x,y.z,y.along,y.angle),c.value.setComponent(v++,y.across)}function d(g,b,y){var k,z;const S=(z=(k=e.get(g))==null?void 0:k.get(b))==null?void 0:z.pts;if(!(S!=null&&S[y])||!S[y+1])throw Error(`Missing paving axis ${g}/${b}/${y}`);return{value:new fs(...S[y],...S[y+1])}}return{segment:d,uniforms:{uLaneA:a,uLaneB:h,uRectA:i,uRectB:f,uRectC:m,uMatA:u,uMatAcross:c}}}const y5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${ao.air}]; uniform vec4 uAirB[${ao.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${tr}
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
  for (int i = 0; i < ${ao.air}; i++) {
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
  for (int i = 0; i < ${ao.air}; i++) {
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
}`;class M5{constructor(o,e,n,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new H0);s1("shaft air boxes",r.length,ao.air),this.rt=en(o,e);const s=Array.from({length:ao.air},()=>new fs),a=Array.from({length:ao.air},()=>new fs);r.forEach((h,i)=>{s[i].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[i].set(h.ax,h.az,h.density,h.height)}),this.mat=$s(y5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new H0},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new me},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const h=r.shadow.map;if(!h)return!1;const i=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),i.tDepth.value=n,i.tShadow.value=h.texture,i.uShadowMat.value.copy(r.shadow.matrix),i.uCam.value.copy(e.position),i.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),i.uSunColor.value.copy(s),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=e.near,i.uFar.value=e.far,i.uGain.value=a,i.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Us(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const k5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${tr}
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
}`;class z5{constructor(o,e,n){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=en(o,e),this.mat=$s(k5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new H0},uProjInv:{value:new H0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Us(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const S5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class P5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Rn.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new x5);Se(this,"comp");Se(this,"debugMat",$s(S5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new me(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new at);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new at);Se(this,"sunTmp",new at);Se(this,"camera",null);Se(this,"shaftResV",new W0(1,1));this.settings=e;const n=new Bd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=$d,n.outputColorSpace=Ud,n.shadowMap.enabled=!0,n.shadowMap.type=Od,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=p0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const h=this.preset.maxPixels,i=Math.min(1,Math.sqrt(h/(s*a)))*r;s=Math.max(2,Math.round(s*i)),a=Math.max(2,Math.round(a*i)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var f,m,u,c;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(f=this.sceneRT)==null||f.dispose();const s=new Hd(o,e);s.type=Yd,this.sceneRT=new F2(o,e,{type:pc,format:Zi,count:2,samples:r,minFilter:B1,magFilter:B1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=l=>[Math.max(2,Math.round(o*l)),Math.max(2,Math.round(e*l))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[l,p]=a(n.gtao==="half"?.5:1);this.ao=new h5(l,p)}(u=this.shafts)==null||u.dispose();const[h,i]=a(n.rayScale);if(this.shafts=new M5(h,i,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[l,p]=a(n.ssr==="half"?.5:1);this.ssr=new z5(l,p,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new p5(o,e),this.comp?this.comp.resize(o,e):this.comp=new v5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const c of this.preRender)c(r,o,e);this.camera=e,p0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let f=null;this.ao&&s.ao&&(this.ao.render(r,e,a,i),f=this.ao.rt.texture);let m=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let u=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,h,a,i),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,h,i,f,m,u,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Us(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new at(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const u of this.preRender)u(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,h),i=this.ao.rt.texture);let f=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(f=this.shafts.rt.texture);let m=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,i,f,m,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Xs=Math.PI/180;function A5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Xs,h=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Xs,i=(23.439-4e-7*r)*Xs,f=Math.asin(Math.sin(i)*Math.sin(h)),m=Math.atan2(Math.cos(i)*Math.sin(h),Math.cos(h)),c=((280.46061837+360.98564736629*r)%360+e)*Xs-m,l=o*Xs,p=Math.sin(l)*Math.sin(f)+Math.cos(l)*Math.cos(f)*Math.cos(c),v=Math.asin(p),d=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(l)-Math.tan(f)*Math.cos(l))+Math.PI;return{elevation:v/Xs,azimuth:(d/Xs%360+360)%360}}function I5(t){const o=t.elevation*Xs,e=t.azimuth*Xs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function _5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Xs)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const E5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ha={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function Ul(t){const o=E5[t],e=A5(new Date(o.when),J3,Q3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(e.elevation=Nn.el,e.azimuth=Nn.az),Number.isFinite(Ha.el)&&(e.elevation=Ha.el),Number.isFinite(Ha.az)&&(e.azimuth=Ha.az);const n=I5(e),r=new at(n[0],n[1],n[2]).normalize(),s=_5(t==="golden"?Math.min(e.elevation,p0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new me(s[0],s[1],s[2]);return p0.uSunDir.value.copy(r),p0.uSunColor.value.copy(a),p0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),p0.uSkyHorizon.value.setRGB(...o.horizon),p0.uSkyMid.value.setRGB(...o.mid),p0.uSkyZenith.value.setRGB(...o.zenith),p0.uSkyGlow.value.setRGB(...o.glow),p0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const G5=`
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
}`,T5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ol=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${G5}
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
}`;function Hl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Ol:Ol.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ji({vertexShader:T5,fragmentShader:n,defines:e,uniforms:{uSunDir:p0.uSunDir,uSunColor:p0.uSunColor,uSkyHorizon:p0.uSkyHorizon,uSkyMid:p0.uSkyMid,uSkyGain:t?p0.uSkyGain:{value:1},uExpTex:p0.uExpTex,uSkyZenith:p0.uSkyZenith,uSkyGlow:p0.uSkyGlow,uSkyGround:p0.uSkyGround,uSkyWarm:p0.uSkyWarm,uDisc:{value:60}},side:Jd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class j5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new Ki);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new zs(1,3);this.dome=new r0(e,Hl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new r0(e,Hl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Xd(128,{type:pc,generateMipmaps:!1}),this.cubeCam=new Zd(.1,10,this.cubeRT),this.pmrem=new Kd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ye{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const i=this.extraSize[h],f=s&&s[h]?s[h]:new Array(i).fill(0);for(let m=0;m<i;m++)this.extra[h].push(f[m])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,h){const i=a1(o,e,r),f=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),u=this.vertex(o,i,s,a,h),c=this.vertex(e,i,s+f,a,h),l=this.vertex(n,i,s+f,a+m,h),p=this.vertex(r,i,s,a+m,h);this.tri(u,c,l),this.tri(u,l,p)}quadUV(o,e,n,r,s,a,h,i){const f=a1(o,e,r),m=this.vertex(o,f,s[0],s[1]),u=this.vertex(e,f,a[0],a[1]),c=this.vertex(n,f,h[0],h[1]),l=this.vertex(r,f,i[0],i[1]);this.tri(m,u,c),this.tri(m,c,l)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,h,i){const f=-r,m=n,u=s/2,c=a/2,l=(y,S)=>[o+n*y+f*S,e+r*y+m*S],p=l(-u,-c),v=l(u,-c),d=l(u,c),g=l(-u,c),b=(y,S)=>this.quad([y[0],h,y[1]],[S[0],h,S[1]],[S[0],i,S[1]],[y[0],i,y[1]],0,h);b(v,p),b(d,v),b(g,d),b(p,g),this.quad([p[0],i,p[1]],[g[0],i,g[1]],[d[0],i,d[1]],[v[0],i,v[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const c of s)a.push(...c);const h=o.map(c=>new W0(c[0],c[1])),i=s.map(c=>c.map(l=>new W0(l[0],l[1]))),f=Kn.triangulateShape(h,i),m=n?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const c of a){const l=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],m,l[0],l[1])}for(const c of f){const l=a[c[0]],p=a[c[1]],v=a[c[2]];(p[0]-l[0])*(v[1]-l[1])-(p[1]-l[1])*(v[0]-l[0])<0===n?this.tri(u+c[0],u+c[1],u+c[2]):this.tri(u+c[0],u+c[2],u+c[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new uo;o.setAttribute("position",new P0(this.pos,3)),o.setAttribute("normal",new P0(this.nor,3)),o.setAttribute("uv",new P0(this.uv,2)),o.setAttribute("aSeed",new P0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new P0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new N2(this.idx,1):new V2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function a1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],i=e[2]-t[2];let f=r*i-s*h,m=s*a-n*i,u=n*h-r*a;const c=Math.hypot(f,m,u)||1;return f/=c,m/=c,u/=c,[f,m,u]}const D5=`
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
`,q5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function al(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=mo.awnings.find(l=>l.id===e),r=J1.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,h=a[0]-s[0],i=a[1]-s[1],f=Math.hypot(h,i),m=r+n.height+n.drop,u=t||o?n.depth:Math.min(1.85,n.depth),c=m-n.drop*u/n.depth;return{start:`vec2(${s.map(fe).join(",")})`,along:`vec2(${fe(h/f)},${fe(i/f)})`,width:fe(f),top:fe(m),reach:fe(u),lip:fe(c)}}const _a=al(!0),Ea=al(!1),Zs=al(!1,!0),W5=`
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
  vec2 start = west ? ${_a.start} : (porch ? ${Zs.start} : ${Ea.start});
  vec2 along = west ? ${_a.along} : (porch ? ${Zs.along} : ${Ea.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${_a.width} : (porch ? ${Zs.width} : ${Ea.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${_a.top} : (porch ? ${Zs.top} : ${Ea.top});
  float lip = west ? ${_a.lip} : (porch ? ${Zs.lip} : ${Ea.lip});
  float reach = west ? ${_a.reach} : (porch ? ${Zs.reach} : ${Ea.reach});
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
`,L5=`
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
    vec2 footPos = vec2(${ko.foot.join(",")});
    vec2 climb = normalize(vec2(${ko.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${ko.foot.join(",")});
      vec2 up = normalize(vec2(${ko.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${ko.foot.join(",")});
      vec2 up = normalize(vec2(${ko.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${ko.foot.join(",")});
      vec2 up = normalize(vec2(${ko.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ma.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ma.axis.along.join(",")}));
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
      vec2 axis = ${Zs.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Zs.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Zs.width},${Zs.width}+.10,along))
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
`;function Ue(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Qd({...o,clearcoat:1}):new t3(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=p0.uTime,n.uniforms.uWind=p0.uWind,n.uniforms.uSunDir=p0.uSunDir,n.uniforms.uSunColor=p0.uSunColor,n.uniforms.uBounce=p0.uBounce,n.uniforms.uProbeOn=p0.uProbeOn,n.uniforms.uProbeA=p0.uProbeA,n.uniforms.uProbeB=p0.uProbeB,n.uniforms.uProbeC=p0.uProbeC,n.uniforms.uProbeD=p0.uProbeD,n.uniforms.uProbeOrigin=p0.uProbeOrigin,n.uniforms.uProbeSize=p0.uProbeSize,n.uniforms.uPcss=p0.uPcss,n.uniforms.uFlash=p0.uFlash,n.uniforms.uCoverA=p0.uCoverA,n.uniforms.uCoverB=p0.uCoverB,n.uniforms.uGroundBounce=p0.uGroundBounce,n.uniforms.uSkyWarm=p0.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${q5}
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
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${t.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?W5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${D5}
${s}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+L5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+f:f),a=a.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Xt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function M(t,o,e){return o+(e-o)*t()}function h0(t,o,e){const[n,r]=k0(t,o);return new at(n,e,r)}const F0=t=>[t.x,t.y,t.z];function Kt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),i=a.clone().cross(h),f=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/s)).addScaledVector(i,Math.sin(m*2*Math.PI/s));for(let m=0;m<s;m++){const u=f(m),c=f(m+1);if(s>=6&&n>=.01)for(const[l,p,v]of[[o,n,-1],[e,r,1]]){const d=F0(a.clone().multiplyScalar(v)),g=t.vertex(F0(l),d,0,0),b=y=>t.vertex(F0(l.clone().addScaledVector(y,p)),d,y.dot(h)*p,y.dot(i)*p);t.tri(g,b(v>0?u:c),b(v>0?c:u))}t.quad(F0(o.clone().addScaledVector(u,n)),F0(o.clone().addScaledVector(c,n)),F0(e.clone().addScaledVector(c,r)),F0(e.clone().addScaledVector(u,r)))}}const Pn=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function bc(t,o,e,n){function r(i,f,m){e(i,f,.005,.0015,3);const u=t()*.5;for(let c=0;c<11;c++){const l=c*2.4+f.x*.9,p=c%2===0||o>=.75,v=.06+t()*.085,d=.023+t()*.025,g=.035+t()*.086,b=.045+t()*.075,y=u+.18*t();p&&n(i.clone().lerp(f,c/10),l,v,d,g,b,y)}if(m&&t()<.34)for(let c=0;c<6;c++)n(f,c*1.047,.044,.03,.055+t()*.029,.025,m)}function s(i,f,m,u,c=0){for(let l=0;l<8;l++){const p=l*2.4+f,v=i.clone().add(Pn(p,u*.58,m*(.34+t()*.31)));e(i,v,.017,.006,5);for(let d=0;d<5;d++){const g=p+d*.91-1.82,b=v.clone().add(Pn(g,u*(.34+t()*.45),m*(.08+t()*.35)));r(v,b,c)}}}function a(i,f,m,u){e(i,f,.026,.017),e(f,m,.018,.009);for(let c=0;c<8;c++){const l=m.clone().lerp(f,t()**2),p=l.clone().add(Pn(2.4*c,.19+t()*.24,t()*.45-.12));e(l,p,.009,.004,4);for(let v=0;v<4;v++)r(p,p.clone().add(Pn(v*1.57,.12+t()*.15,t()*.43-.22)),u)}}function h(i,f,m){e(i,f,.133,.085,9);for(const u of m)e(f,u,.078,.051,9);for(let u=0;u<13;u++){const c=m[u%m.length],l=c.clone().add(Pn(u*2.4,.23+t()*.23,.04+t()*.2)),p=l.clone().add(Pn(u*2.4+.38,.39+t()*.64,.11+t()*.84));e(c,l,.042,.03),e(l,p,.03,.013);for(let v=0;v<12;v++){const d=p.clone().add(Pn(v*2.4,.52,t()*.83-.31));e(p,d,.014,.004,4);for(let g=0;g<6;g++)r(d,d.clone().add(Pn(g,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:h}}const Yl=new at(0,1,0),mr=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function R5(t,o){const e=new So;e.name="W1-planting";let n=Xt(3090);const r=new Ye,s=new Ye,a=new Ye;function h(g){const[b,y]=ps(g.x,g.z);if(b<10.1){if(b<=8.5)return g;const z=b-8.5-.3*Math.tanh((b-8.5)/.3);return new at(g.x-Vs.ax*z,g.y,g.z-Vs.az*z)}const S=-y-1.55;if(S<=0)return g;const k=S-.3*Math.tanh(S/.3);return new at(g.x+Vs.cx*k,g.y,g.z+Vs.cz*k)}function i(g,b,y,S,k,z,w,x=2){const P=mr(b+Math.PI/2,1,0),A=mr(b,y,k);r.seed=w;const E=P.clone().multiplyScalar(8e-4);let j=[g.clone().sub(E),g,g.clone().add(E)];for(let I=1;I<=x;I++){const _=I/x,G=g.clone().addScaledVector(A,_).addScaledVector(Yl,-z*_*_),T=S*(.035+.965*Math.sin(_*Math.PI)**.64),R=G.clone().addScaledVector(Yl,-.24*T),D=[R.clone().addScaledVector(P,-T),G,R.clone().addScaledVector(P,T)];for(let W=0;W<2;W++)r.quadUV(F0(h(j[W])),F0(h(D[W])),F0(h(D[W+1])),F0(h(j[W+1])),[W/2,(I-1)/x],[W/2,_],[(W+1)/2,_],[(W+1)/2,(I-1)/x]);j=D}}const{climber:f,shrub:m,tree:u}=bc(()=>n(),o,(g,b,y,S,k)=>{if(Kt(s,h(g),h(b),Math.max(y,.007),Math.max(S,.0035),k),k===5&&g.y<.69)for(let z=1;z<=6;z++)i(g.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(g,b,y,S,k,z,w)=>{const x=w>.7?.93:g.y>1.55?1.57:1.17;i(g,b,y*x,S*x,k,z*x,w)});for(let g=11.82;g<25.6;g+=.245+n()*.1)m(h0(g,-1.31,.678),g,.59+.19*n(),.22);n=Xt(4094428816);for(const[g,b,y]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const S=h0(g,-1.76,.67);for(let k=-2;k<=2;k++){const z=S.clone().lerp(h0(g+k*.38,-1.68,.69+b),.62),w=h0(g+k*.43,-1.73+n()*.14,.67+b+n()*.37);f(S,z,w,y)}}n=Xt(3092);for(let g=-3;g<=3;g++)f(h0(28.25,-1.76,.68),h0(28.25+g*.18,-1.8,1.46),h0(28.25+g*.41,-1.69,1.87+.17*n()),.91);n=Xt(3685289768);for(const g of[19.13,23.93,24.33]){const b=h0(g,-1.4,1.43+n()*.35);Kt(s,h0(g+.09,-1.39,.67),b,.038,.023);for(let y=0;y<23;y++)i(b,y*2.4,.3+n()*.25,.078,.26+n()*.48,.14+y*.04,.735,8)}n=Xt(687629809);const c=h0(7.5,-2.03,2.36);Kt(a,h0(7.26,-1.85,1.37),c,.165,.121,9);for(let g=0;g<17;g++){const b=g*2.4,y=c.clone().add(mr(b,.48,.71-g*.056));Kt(s,c,y,.026,.015);for(let S=-8;S<=8;S++)i(y,b+S*.123,.69-.003*S*S,.047,.75-g*.044,.25+n()*.31,.33+n()*.29,4)}n=Xt(2770714907);for(let g=6.57;g<8.82;g+=.31)m(h0(g,-1.3,1.38),g,.19,.24,.81);n=Xt(724199201);const l=h0(11.84,-1.65,1.31);Kt(a,h0(11.82,-1.54,.684),h(l),.14,.109,9);for(let g=0;g<19;g++){const b=g*2.4,y=.63+.15*n(),S=.95-.032*g;let k=l;for(let z=1;z<=20;z++){const w=z/20,x=l.clone().add(mr(b,y*w,S*w-.38*w*w));if(Kt(s,h(k),h(x),.009,.007,3),z>=3)for(const P of[-1,1])i(x,b+P*1.12,.176*Math.sin(w*2.99),.011,.088,.045,.24);k=x}}n=Xt(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])m(h0(g,-1.53,.68),g,(g<14?1.51:.91)+.39*n(),.35,g<13?.81:.91);n=Xt(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])m(h0(g,-1.43,.68),g,1.39+n()*.38,.29);n=Xt(1925033327);const p=h0(13.43,2.26,2.57);u(h0(13.75,2.33,0),p,[h0(13.04,2.37,3.15),h0(13.79,2.13,2.96),h0(13.39,1.76,3.34)]);const v=Ue({key:"W1-garden",translucency:!0,surface:`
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
}`});v.side=jo;const d=new r0(r.build(),v);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,e.add(d);for(const[g,b,y]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const S=new r0(b.build(),y);S.name=g,S.castShadow=S.receiveShadow=!0,e.add(S)}return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof r0&&g.geometry.dispose();v.dispose()},e}const Zr=c0(k0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(Zr,t,-o);function qn(t,o){const[e,n]=xe(Zr,t,o);return[e,-n]}const Wn=t=>.85-.04*xo((t-2)/42,0,1),zn=[1.35,2.8],r1=zn[0]-.38,Kr=t=>{const o=xo((1.56-t)/.56,0,1);return zn[0]-(zn[0]-r1)*o*o},ah=(t,o)=>q0(t)-.39*xo((o-1)/4.3,0,1);function C5(t,o){const[e,n]=qn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=xc(t,o);if(r>=Kr(s)&&r<=zn[1]&&s>=1&&s<=5.3)return ah(r,s);if(r<=0&&Math.abs(s)<=1)return Wn(e)}if(n<=1.85||ps(t,o)[0]<=2&&e<2)return Wn(e)}}function F5(t,o){const[e,n]=qn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=ps(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[r,s]=xc(t,o);return r<=.05&&Math.abs(s)<.76||r>Kr(s)+.2&&r<zn[1]-.2&&s>.65&&s<5.05}const bn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],N5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],rl=t=>Pd.find(o=>o.id===t),O0=rl("north-pool-gateway-patio"),pn=rl("north-pool-gateway-planter"),$n=rl("north-pool-gateway-west-bed"),yo=O0.rise,Xl=O0.face.thickness,Oc=t=>(t.face.height??t.rise)+t.face.coping.height,er=Fr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,S1=t=>Bo(t.outline)>0?1:-1,or=(t,o)=>Hi(t,o),cs=Sd(O0)[0],To=c0(cs.foot,cs.up),Is={r:.14,across:cs.width/2+.14,front:-.06,back:cs.run+.05},L1=O0.insetSteps[0],In=or(O0,L1.edge),Ns={...L1,run:(L1.risers-1)*L1.tread,width:In.length},jr=c0([(In.a[0]+In.b[0])/2-In.n[0]*Ns.run,(In.a[1]+In.b[1])/2-In.n[1]*Ns.run],In.n);function rh(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=or(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function R1(t,o){const e=n=>{const[r,s]=t[n],[a,h]=t[n+1],i=Math.hypot(a-r,h-s);return[-(h-s)/i,(a-r)/i]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),h=e(Math.min(t.length-2,s)),i=[a[0]+h[0],a[1]+h[1]],f=o*2/Math.max(i[0]**2+i[1]**2,.8);return[n+i[0]*f,r+i[1]*f]})}const V5=rh(O0).map(t=>{const{inset:o,depth:e}=O0.planting,n=S1(O0),r=.1,s=(f,m)=>{const u=Math.hypot(m[0]-f[0],m[1]-f[1]);return[f[0]+(m[0]-f[0])*r/u,f[1]+(m[1]-f[1])*r/u]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const h=t.length,i=[s(t[0],t[1]),...t.slice(1,-1),s(t[h-1],t[h-2])];return[...R1(i,n*(o-e/2)),...R1(i,n*(o+e/2)).reverse()]}),Ii=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const Jr=.14,Ya={length:1.8,width:.9},B5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),_i=d3.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=bn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=c0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:B5.find(a=>{const[h,i]=xe(r,...a.at);return Math.abs(i)<.1&&h>0&&h<s})}}),Ei=bn.find(t=>t.id==="6265201UF1366N_part1").ring,[,C1,X1]=Ei,gr=c0(C1,[X1[0]-C1[0],X1[1]-C1[1]]),$5={frame:gr,width:xe(gr,...X1)[0],depth:(xe(gr,...Ei[5])[1]+xe(gr,...Ei[6])[1])/2},ch=(t,o)=>Math.hypot(t[0]-C1[0],t[1]-C1[1])<.001&&Math.hypot(o[0]-X1[0],o[1]-X1[1])<.001,U5=O0.edges.flatMap((t,o)=>t.kind==="house"?[or(O0,o)]:[]),ih=(t,o)=>ch(t,o)||U5.some(e=>Yn(...t,...e.a,...e.b)<.05&&Yn(...o,...e.a,...e.b)<.05),vr=[...O0.outline,...pn.outline,...$n.outline,...er].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),cl=(t,o)=>t>vr[0]-.5&&t<vr[2]+.5&&o>vr[1]-.5&&o<vr[3]+.5,Zl=Math.min(...er.map(t=>t[0]))-.3,O5=(t,o)=>cl(t,o)&&(V0(t,o,O0.outline)||V0(t,o,pn.outline)||V0(t,o,$n.outline)||V0(t,o,er)),lh=(t,o)=>{const[e,n]=xe(jr,t,o);return e>=0&&e<Ns.run&&Math.abs(n)<=Ns.width/2?e:void 0};function H5(t,o){if(!cl(t,o))return;const e=lh(t,o);if(e!==void 0)return yo*(Math.floor(e/Ns.tread)+1)/Ns.risers;if(!V0(t,o,O0.outline))return;const[n,r]=xe(To,t,o);if(n>=0&&n<cs.run&&Math.abs(r)<=cs.width/2)return cs.riser*(Math.floor(n/cs.stair.tread+1e-9)+1);for(const{frame:s,door:a}of _i)if(a!=null&&a.step){const[h,i]=xe(s,t,o),[f]=xe(s,...a.at);if(i>-.36-Jr&&Math.abs(h-f)<a.width/2+.1)return yo+a.step}return yo}const Ln=.2,Y5=O0.edges.flatMap((t,o)=>{if(t.open||o===O0.openings[0].edge||o===L1.edge)return[];const{a:e,b:n,n:r}=or(O0,o),s=t.kind==="house"?0:Xl/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+Jr:Xl/2)+Ln}]}),X5={a:pt(To,Is.front+Is.r,Is.across),b:pt(To,Is.back,Is.across),r:Is.r+Ln},Z5=[...Y5,X5],Hc=(t,o,e,n)=>V0(t,o,e)||e.some((r,s)=>Yn(t,o,...r,...e[(s+1)%e.length])<n);function K5(t,o){if(!cl(t,o))return;const e=V0(t,o,O0.outline)||lh(t,o)!==void 0;if(Hc(t,o,$n.outline,Ln)||Hc(t,o,pn.outline,Ln)||Z5.some(n=>Yn(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return J5(t,o)?!0:void 0;if(V5.some(n=>Hc(t,o,n,Ln-.05)))return!1;for(const n of Ii){const[r,s]=xe(c0(n.at,hh(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ya.length/2+.1+Ln&&Math.abs(s)<Ya.width/2+.6+Ln)return!1}else if(Math.hypot(r,s)<.28+Ln)return!1}return!0}const hh=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Kl=or(pn,35),J5=(t,o)=>V0(t,o,er)&&Yn(t,o,...Kl.a,...Kl.b)>1.2,hn=.5,ca=6.19;function Q5(t,o){const e=[],n=([G,T],R)=>[G,R,T],r=(G,T,R)=>n(pt(t,G,T),R),s=(G,T,R)=>n(pt(o,G,T),R),a=Qs.steps.width/2,h=Qs.steps.risers[0],i=Qs.steps.end,f=Va.planter.ring,m=f.reduce((G,T,R)=>T[1]>f[G][1]?R:G,0),u=f.slice(m+1).map(G=>n(G,0)),c=u[0],l=u[u.length-1],p=r(h,-a,0),v=r(i,-a,hn),d=r(ca,-a,hn),g=r(ca,a,hn),b=s(z0.end,z0.across[1],hn),y=s(z0.end,1.05,hn),S=[-139.4,hn,99.8],k=[-141.1,0,99.8],z=r(ca+1.6,-a,0),w=(G,T,R,D)=>e.push([G,T,R],[G,R,D]);w(p,v,S,l);for(let G=1;G<u.length;G++)e.push([u[G],S,u[G-1]]);e.push([c,S,y]),w(v,d,k,S),e.push([d,z,k],[k,y,S]);const x=n(tn(fo,-1),q0(fo)),P=34.18,A=n(tn(P,-1),q0(P)),E=n(tn(P,-1.45),0);e.push([k,x,y],[k,E,x],[x,E,A]),w(c,y,b,s(.62,z0.across[1],0));const j=r(i,a,hn),I=r(ca,1.6,0);w(v,j,g,d),w(d,g,r(ca+1.6,a,0),z),w(j,g,I,r(h,a,0)),e.push([g,I,r(ca+1.6,a,0)]);const _=e.map(([G,T,R])=>{const D=T[0]-G[0],W=T[2]-G[2],C=R[0]-G[0],N=R[2]-G[2],V=D*N-W*C,B=T[1]-G[1],F=R[1]-G[1],H=(W*F-B*N)/V,K=(B*C-D*F)/V,ft=Math.hypot(H,1,K),xt=[H/ft,1/ft,K/ft];return{a:G,b:T,c:R,dx:D,dz:W,ex:C,ez:N,det:V,normal:xt}});return{height(G,T){if(!(G<-146||G>-135||T<87||T>102))for(const{a:R,b:D,c:W,dx:C,dz:N,ex:V,ez:B,det:F}of _){const H=((G-R[0])*B-(T-R[2])*V)/F,K=((T-R[2])*C-(G-R[0])*N)/F;if(H>=-1e-8&&K>=-1e-8&&H+K<=1+1e-8)return(1-H-K)*R[1]+H*D[1]+K*W[1]}},draw(G){for(const{a:T,b:R,c:D,det:W,normal:C}of _){const N=V=>G.vertex(V,C,V[0],V[2]);G.tri(N(T),N(W<0?R:D),N(W<0?D:R))}}}}const tf=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ef=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],il=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],of=N5;function Jl(t){const[o,e,n,r]=Yi(t);return(s,a,h=0)=>{if(s<o-h||s>n+h||a<e-h||a>r+h)return!1;if(V0(s,a,t))return!0;if(h>0){for(let i=0,f=t.length-1;i<t.length;f=i++)if(Yn(s,a,...t[f],...t[i])<h)return!0}return!1}}function dh(t){const o=t.water,e=Kn.area(o.map(([r,s])=>new W0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[h,i]=o[(a+1)%o.length],[f,m]=o[(a+2)%o.length];return h===r&&i===s||f===r&&m===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Jl(n),apron:Jl(t.deck)}}const yn=dh({id:"north",centre:[-176.66,20.09],water:of,deck:tf,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),yc=dh({id:"middle",centre:[-128.57,91.95],water:ef,deck:il,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),sf=yn.wet,nf=yc.wet;function Qr(t,o){return yn.apron(t,o)||yc.apron(t,o)}function fh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function af(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=fh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Yc;const ph=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function uh(){if(Yc)return Yc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=fh(o);for(const[a,h,i,f]of[[0,-189,8,yn],[1024,-141,80,yc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-i*e),o.lineJoin="round",!a){const m=Fr.surfaces.find(u=>u.id==="north-pool-lawn");n(m.outline,"#004000");for(const u of Fr.surfaces)if(u.finish==="crazy-paving"){u.outline&&n(u.outline,"#400000");for(const c of u.lines??[]){o.beginPath();for(const[l,p]of c)o.lineTo(l,p);r(u.width,"#400000")}}}af(o,f),o.restore()}const s=new Q1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=B1,Yc=s,s}const[Xc,Ql]=lo.gateway.points,P1=c0(lo.lane.from,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),F1=c0(Xc,[Ql[0]-Xc[0],Ql[1]-Xc[1]]),mh=-xe(F1,P1.ox,P1.oz)[1]/(F1.cx*P1.ax+F1.cz*P1.az),De=c0(pt(P1,mh,0),[F1.cx,F1.cz]),g0=c0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),b0=.6,No=ko.end,Xo=ko.risers,{foot:Zc,toward:t2}=Qs.steps,sr=c0(Zc,[t2[0]-Zc[0],t2[1]-Zc[1]]),vo=c0(Ma.axis.origin,Ma.axis.along),wa={id:"elena-south",name:"Calle Elena (south)",pts:W2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},xs=c0(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),gh=Q5(sr,xs),ll=15.8,n1=[-154.45,99.4],tc=pt(xs,ll,0),to=c0(n1,[tc[0]-n1[0],tc[1]-n1[1]]),is=Math.hypot(tc[0]-n1[0],tc[1]-n1[1]),vh={id:"eva-west",name:"Calle Eva",pts:[wa.pts[wa.pts.length-1],z0.foot,pt(xs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},wh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],n1],hw:.85,front:2.3,walk:[0,99],kind:2},hs=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[lo.lane.from,lo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},wa,wh,vh],ke=c0(ro.frame.origin,ro.frame.along),ms=ro.frame.length,l0=ro.frame.halfWidth,He=ro.level.rise,wn=He+2.65,As=.087,Z1=.94,za=.94,c1=ro.doors.map(t=>{const o=Math.max(t.along,ro.level.rampLength+za+.26+t.width/2),e=t.width/2+.26+za/2;return{...t,along:o,bays:[o-e,o+e]}});function Gi(t,o,e=0){return Math.abs(o)<=l0+Z1-e&&c1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<za/2-e))}const wr=x1.points.map(([t,o])=>xe(ke,t,o)),eo={a0:ms,a1:(wr[0][0]+wr[1][0])/2,hw:Math.abs(wr[0][1]-wr[1][1])/2},rf={a0:-1.6},zo={a0:eo.a1,a1:eo.a1+5,hw:1.7,path:.95},po=c0([-170.75,68.45],[.3,.954]),Ps=1.15,ls=7.4,N0=1.45,Ds=b0+2.85,Ti=[-176.66,20.09],ji=[-128.57,91.95],cf=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Yo=[{id:"walk-apron",f:ke,a0:rf.a0,a1:.02,c0:-l0,c1:l0,kind:1,y:0},{id:"walkway",f:ke,a0:0,a1:ms,c0:-l0,c1:l0,kind:2,y:He},{id:"walk-court",f:ke,a0:eo.a0,a1:eo.a1,c0:-eo.hw,c1:eo.hw,kind:2,y:He},{id:"miguel",f:po,a0:0,a1:ls,c0:-N0,c1:N0,kind:2,y:b0},{id:"junction",f:c0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ke,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:He},{id:"miguel-return",f:to,a0:-.25,a1:is,c0:-1.27,c1:1.27,kind:2,y:b0}];function lf(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=ro.level;return o>e[0]?Math.min(1,t/n)*He:He*r.filter(s=>t>=s).length/r.length}function hf(t,o){return t<0?0:t>=z0.end?.5+(b0-.5)*Math.min(1,(t-z0.end)/(ll-z0.end)):o>=z0.across[0]&&o<=z0.across[1]?.5*z0.risers.filter(e=>t>=e).length/z0.risers.length:.5*t/z0.end}function hl(t,o){const e=H5(t,o);if(e!==void 0)return e;const n=F3(t,o);if(n!==void 0)return n;const r=z3(t,o);if(r!==void 0)return r;const s=U3(t,o);if(s!==void 0)return s;const a=C5(t,o);if(a!==void 0)return a;const[h,i]=xe(ke,t,o);if(h>=0&&h<=ms&&Math.abs(i)<=l0)return lf(h,i);if(Gi(h,i))return He+As;if(h>ms&&h<=eo.a1&&Math.abs(i)<=eo.hw||h>eo.a1&&h<=zo.a1+.3&&Math.abs(i)<=zo.hw+.3)return He;const[f,m]=xe(sr,t,o);if(f>=0&&f<=Qs.steps.end&&Math.abs(m)<=Qs.steps.width/2)return hn*Qs.steps.risers.filter(S=>f>=S).length/Qs.steps.count;const u=gh.height(t,o);if(u!==void 0)return u;const[c,l]=xe(g0,t,o);if(c>0&&Math.abs(l)<2.2)return c>=No?b0:l>=ko.across[0]?b0*Xo.filter(S=>c>=S).length/Xo.length:b0*c/No;const[p,v]=xe(xs,t,o);if(p>=0&&p<ll+1.1&&Math.abs(v)<1.1)return hf(p,v);const[d,g]=xe(to,t,o);if(d>-.5&&d<=is&&Math.abs(g)<1.4)return b0;const[b,y]=xe(po,t,o);return b>-1&&b<ls+1&&Math.abs(y)<2||Mn(wh,t,o).d<2?b0:0}function Mn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],h=t.pts[s+1],i=h[0]-a[0],f=h[1]-a[1],m=Math.hypot(i,f);let u=((o-a[0])*i+(e-a[1])*f)/(m*m);u=Math.max(0,Math.min(1,u));const c=a[0]+i*u,l=a[1]+f*u,p=Math.hypot(o-c,e-l);p<n.d&&(n={d:p,s:r+u*m,side:Math.sign(i*(e-a[1])-f*(o-a[0]))}),r+=m}return n}function ns(t,o,e,n=0){const[r,s]=xe(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function E0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function df(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],h=s[1]-r[1],i=Math.hypot(a,h),f=a/i,m=h/i,u=-m*o,c=f*o,l=.02;if(e.push([[r[0]-f*l+u,r[1]-m*l+c],[s[0]+f*l+u,s[1]+m*l+c],[s[0]+f*l-u,s[1]+m*l-c],[r[0]-f*l-u,r[1]-m*l-c]]),n>0){const p=[];for(let v=0;v<16;v++){const d=v/16*Math.PI*2;p.push([r[0]+Math.cos(d)*o,r[1]+Math.sin(d)*o])}e.push(p)}}return e}function Vo(t,o,e,n){const r=o.map(([s,a,h])=>[s,n??a-e,h]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function i1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let u=1;u<=e;u++){const c=o[u-1],l=o[u];for(let p=0;p<4;p++){const v=(p+1)%4;t.quad(c[p],c[v],l[v],l[p])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[h,i,f,m]=o[e];t.quad(h,i,f,m)}function Sa(t,o){i1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function so(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((u,c)=>{const l=u[0],p=u.at(-1);p&&l[0]===p[0]&&l[1]===p[1]&&(u=u.slice(0,-1));const v=Bo(u);if(!v)throw Error("Empty wall contour");return v>0==(c===0)?u:[...u].reverse()}),h=([u,c],l)=>{const[p,v]=pt(o,u,l);return[p,c,v]},i=a.map(u=>u.map(([c,l])=>new W0(c,l))),f=Kn.triangulateShape(i[0],i.slice(1)),m=a.flat();for(const u of[-1,1]){const c=t.vertexCount,l=[o.cx*u,0,o.cz*u];for(const p of m)t.vertex(h(p,u<0?e:n),l,...p);for(const[p,v,d]of f)u>0?t.tri(c+p,c+v,c+d):t.tri(c+p,c+d,c+v)}for(const u of a)u.forEach((c,l)=>{const p=u[(l+1)%u.length];t.quad(h(c,e),h(p,e),h(p,n),h(c,n))})}const ff=()=>Ue({key:"eva-mat",surface:`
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
}`}),pf=()=>Ue({key:"eva-cover",surface:`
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
}`});function xh(t,o,e){const n=Xt(2708),r=t(Ue({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new at(0,1,0),h=x=>x.toArray();function i(x,P,A,E=A*.65){E=Math.max(E,.0035);const j=P.clone().sub(x).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new at(1,0,0):a).normalize(),_=j.clone().cross(I),G=A>.036?8:3;let T=x.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,E);for(let D=1;D<=G;D++){const W=Math.PI*2*D/G,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),N=x.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,E);s.quad(h(T),h(N),h(V),h(R)),A>.024&&(s.quad(h(x),h(N),h(N),h(T)),s.quad(h(P),h(R),h(R),h(V))),T=N,R=V}}function f(x,P,A,E,j,I=0,_=n,G=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),D=x.clone().add(new at(T*A,E,R*A*G)),W=x.clone().lerp(D,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const N=W.clone().add(new at(R*j*C,-j*.38,-T*j*C*G)),V=x.clone().lerp(D,.81).add(new at(R*j*C*.66,A*.08,-T*j*C*G*.66));r.quadUV(h(x),h(N),h(V),h(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function m(x,P,A,E=0,j=1){const I=n()*6;for(let _=0;_<A;_++){const G=P*(.51+.6*n());f(x,I+_*2.4,G,G*(n()*1.9-.96),G*(E?.43:.24),E,n,j)}}function u(x,P,A,E,j=0,I=1){const _=s.idx.length,G=r.idx.length;for(let T=0;T<E*(.55+e*.45);T++){const R=T*2.4,D=A*Math.sqrt(n()),W=x.clone().add(new at(Math.cos(R)*D,P*(.5+n()*.51),Math.sin(R)*D*I));i(x,W,.009,.003);for(let C=1;C<=3;C++)m(x.clone().lerp(W,C/3),.089+A*.13,6,0,I);j&&n()<.23&&m(W,.048,7,j,I)}x.x>r1-A-.12&&x.x<zn[1]+A+.12&&x.z>1&&(s.idx.length=_,r.idx.length=G)}for(const[x,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=x;A<P;A+=.14)u(new at(A,q0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=x+.51;A<P;A+=1.26+n()*.75)u(new at(A,q0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=x;A<P;A+=.26){const E=x>32?x+(A-x)*.9:Math.max(x+.15,Math.min(A,P-.22));u(new at(E,x>32?q0(E)+.17:q0(x)+.26,x>32?dr(E):-1.26),.46+n()*.36,.17,14,n()<.5?2:1,x>32?(dr(E)-Y1)/.32:.72)}function c(x,P,A,E,j){const I=x.clone().add(new at(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(x.x<22?(E===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const _=x.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),i(x,_,j,j*.83),i(_,I,j*.83,j*.64)}else i(x,I,j,j*.64);if(E)for(let _=0;_<3;_++)c(I,P+_*2.1+n(),A*.66,E-1,j*.56);else{const _=x.x<22?.315:.263;for(let G=0;G<4;G++)m(x.clone().lerp(I,.25*(G+1)),_,9)}}const l=new at(31.47,.82,-3.05),p=t(o.pot);for(let x=0;x<20;x++){const P=(A,E,j)=>[l.x+Math.cos(A*Math.PI/10)*E,j,l.z+Math.sin(A*Math.PI/10)*E];p.quad(P(x,.18,.82),P(x,.265,1.24),P(x+1,.265,1.24),P(x+1,.18,.82)),p.quad(P(x,.27,1.19),P(x,.27,1.26),P(x+1,.27,1.26),P(x+1,.27,1.19)),t(o.soil).quad(P(x,0,1.24),P(x+1,.27,1.24),P(x+1,.27,1.24),P(x,.27,1.24))}const v=new at(31.31,2.14,-2.91);i(l,v,.042);for(let x=0;x<8;x++)c(v,x*2.4,.23+.03*x,1,.018);u(new at(31.47,1.21,-3.05),.32,.21,14);const d=new at(17.34,.87,-1.31),g=new at(17.04,2.73,-1.03),b=new at(17.37,1.63,-1.26),y=[[d,.135],[d.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(g,.22),.099],[g,.078]];for(let x=0;x<12;x++){let P=function(A,E){const[j,I]=y[A],_=E*Math.PI/6;return h(j.clone().add(new at(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<y.length;A++)s.quad(P(A-1,x),P(A,x),P(A,x+1),P(A-1,x+1));s.quad(h(g),P(4,x+1),P(4,x+1),P(4,x))}for(const x of[-1,1]){const P=b.clone().lerp(g,x<0?.39:.68),A=P.clone().add(new at(x*.24,.32,.055)),E=A.clone().add(new at(x*.46,.43,.19));i(P,A,.069,.054),i(A,E,.057,.039),c(E,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)c(g,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)c(g,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const P=new at(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));i(P,A,.094,.063);for(let E=0;E<9;E++){const j=.5+x*.82+E*Math.PI+.24*n(),I=A.clone().add(new at(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));i(A,I,.03,.015);const _=.29+n()*.73,G=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),D=Math.sin(j);for(const W of[-1,1]){let C=I,N=I.clone().add(new at(D*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const B=V/9,F=T*Math.pow(Math.sin(Math.PI*B),.56),H=.24*Math.sin(B*Math.PI),K=I.clone().add(new at(R*_*B,G*B+H,D*_*B)),ft=K.clone().add(new at(D*F*W,-F*(.35+.27*Math.sin(B*11+x)),-R*F*W)),xt=(V-1)/9;if(V===1||V===9||(E+3*x+V*2+W)%13!==0)r.quadUV(h(C),h(K),h(ft),h(N),[.5,xt],[.5,B],[.5+.5*W,B],[.5+.5*W,xt]);else{const Wt=N.clone().lerp(ft,.8);r.quadUV(h(C),h(K),h(Wt),h(N),[.5,xt],[.5,B],[.5+.5*W,B],[.5+.5*W,xt])}C=K,N=ft}}}}const S=Xt(2706);function k(x){let P=x;const A=3+Math.floor(S()*5);for(let E=0;E<A;E++){const j=P.clone().add(new at(S()*.13-.065,-.108,-.027));i(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;f(j,I*2.4+E,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(x,P,A,E,j=1){const I=(G,T,R,D=0)=>m(G,T,R,D,j),_=x.clone().lerp(P,.68);x.x>33&&_.set(34.25,2.98,-1.68),_.x-=.16,i(x,_,.032),i(_,P,.024);for(let G=0;G<6;G++){const T=.28+.12*G,R=x.clone().lerp(_,T),D=G%2?1:-1,W=R.clone().add(new at((.09+n()*.21)*D,.21+n()*.19,(x.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const N=R.clone().lerp(W,C/4),V=N.clone().add(new at(D*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*j));i(N,V,.005,.002),I(V,.165,6),E&&G>2&&n()<.42&&I(V,.065,6,E)}i(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const G of[-1,1]){let T=P;for(let R=1;R<=12;R++){const D=P.clone().addScaledVector(A,R*G/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+x.x)-.095*n(),i(T,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&k(D);for(let W=0;W<6;W++){const C=D.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));i(D,C,.004),I(C,.194,8),I(D.clone().lerp(C,.49),.154,5),E&&n()<.71&&I(C,.099,9,E)}T=D}}}for(const[x,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new at(x,q0(x),P),new at(x,q0(x)+2.06,P-.04),new at(x===16.63?1.34:x===22?1.02:1.81,0,0),A);z(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),z(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),z(new at(33.73,q0(33.73)+.17,dr(33.73)),new at(34.33,3.38,-.89),new at(0,0,.96),1,.52),z(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),z(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let x=0;x<15;x++){const P=32.2+x*.108,A=new at(P,q0(P)+.185,dr(P));for(let E=0;E<13;E++)f(A,E*2.4,.18+n()*.21,.08+n()*.36,.019,0,n,(A.z-Y1)/.4)}for(let x=16.58;x<20.63;x+=.3){const P=new at(x,q0(16.3)+.295,-1.13);for(let A=0;A<9;A++)f(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const P=new at(x,.65,4.1);i(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)u(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const w=new at(17.86,3.17,3.82);i(new at(18,.65,3.82),w,.103,.082);for(let x=0;x<14;x++){const P=x*2.4,A=Math.cos(P),E=Math.sin(P);let j=w;for(let I=1;I<=17;I++){const _=I/17,G=w.clone().add(new at(A*_*1.43,2.37*_-(1.1+x*.128)*_*_,E*_*1.43));i(j,G,.013*(1-_*.8));for(const T of[-1,1])f(G,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=G}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new at(x,q0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)u(new at(x,q0(x)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const uf=`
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
`,[mf,xr]=o1,gf=`
  vec2 offsetMP=wp.xz-vec2(${fe(Dn.ox)},${fe(Dn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${fe(Dn.ax)},${fe(Dn.az)})),
               dot(offsetMP,vec2(${fe(Dn.cx)},${fe(Dn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${fe(Ka.paving.along[0])} && mp.x<${fe(o1[0].a)} &&
       mp.y>=${fe(Ka.paving.across[0])} && mp.y<=${fe(Ka.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${o1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${fe(t)} && mp.x<${fe(o)}) bounds=mix(vec2(${fe(e)},${fe(r)}),vec2(${fe(n)},${fe(s)}),(mp.x-${fe(t)})/${fe(o-t)});`).join("")}
    bool apron=mp.x>=${fe($c.along[0])} && mp.x<${fe($c.along[1])} && mp.y<${fe($c.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${fe(Pi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${fe(xr.a)} && mp.x<${fe(xr.b)})
        right=mix(${fe(mf.s)},right,smoothstep(${fe(xr.a)},${fe(xr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${fe(Pi.columns)}*pitch/(right-bounds.x),mp.x-${fe(o1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Kc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${fe(+(e-s).toFixed(4))} * westRamp(${fe(a)},${fe(n)},p.y))`},fe(t[0][0]))}const N1=J1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),bh=Fr.surfaces.find(t=>t.id==="north-pool-lawn-path"),vf=bh.lines[0].slice(7,17),Jc=N1.slice(1).map(([t,o],e)=>{const n=t-N1[e][0],r=o-N1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),wf=N1.map(([t,o],e)=>{const[n,r]=Jc[Math.max(0,e-1)],[s,a]=Jc[Math.min(e,Jc.length-1)],h=bh.width/(1+n*s+r*a);return[t+h*(n+s),o+h*(r+a)]}),xf=new fs(ke.ox,ke.oz,ke.ax,ke.az),yh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function e2(t=new me(1,1,1),o="stucco"){return Ue({key:o,uniforms:{uTint:{value:t},uWalkF:{value:xf}},surface:yh+`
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
           // shallow pits: deeper ones turn to face a grazing sun and show as white specks
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0008;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const Mh=`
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
`;function bf(){const{risers:t,stepAcross:o}=ro.level;return Ue({key:"painted",surface:yh+Mh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${fe(g0.ax)},${fe(g0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${fe(g0.ox)},${fe(g0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${fe(Xo[0])} : (course < 1.5 ? ${fe(Xo[1])} : ${fe(Xo[2])});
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
  // Clean and white, like the photos (Dave): this paint also covers walls and ceilings, so no scuffs or blotches.
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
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

  vec2 axis = vec2(${fe(ke.ax)},${fe(ke.az)});
  vec2 rel = wp.xz - vec2(${fe(ke.ox)},${fe(ke.oz)});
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
}`})}const kh=`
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
    vec2 lo = vec2(${fe(ro.pebbleMat.along[0])},${fe(ro.pebbleMat.across[0])});
    vec2 hi = vec2(${fe(ro.pebbleMat.along[1])},${fe(ro.pebbleMat.across[1])});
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
      if (cell.x >= floor(${fe(ro.frame.length)}/.06)) {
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
`;function yf(t){const o=mo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=yn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(fe).join(",")})`).join(","),r=Ne.degToRad(o.turn);return Ue({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:uh()}},surface:kh+O2+gc+`
uniform vec4 uLaneA[${ao.segments}]; uniform vec4 uLaneB[${ao.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ao.rectangles}]; uniform vec4 uRectB[${ao.rectangles}]; uniform vec4 uRectC[${ao.rectangles}];
uniform vec4 uMatA[${ao.mats}];
${ph}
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
  for (int i = 0; i < ${ao.segments}; i++) {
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
  for (int i = 0; i < ${ao.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${fe(ke.ox)},${fe(ke.oz)})) < 0.01;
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
    float wallX = ${Kc(N1)};
    float pathX = ${Kc(vf)};
    float vergeX = ${Kc(wf)};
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
    kind=eva.x<${fe(G0.ramp.end)} && eva.y>=${fe(G0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${fe(G0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${fe(rs.miguelInset)};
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
    float pitch = upperEva ? ${fe(G0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${fe(rs.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${fe(rs.aggregate)} : 0.115;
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
      vec2 sockets[4] = vec2[4](${n});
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
  for (int i = 0; i < ${ao.mats}; i++) {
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
  ${uf}
  ${gf}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Mf(t="terracotta"){const o=U0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(fe).join(",")})`);return Ue({key:t,surface:kh+`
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
    vec2 d = wp.xz-vec2(${U0.origin.map(fe).join(",")});
    vec2 along = vec2(${U0.along.map(fe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${fe(U0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${fe(U0.tile)}+.5);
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
}`})}function kf(){return Ue({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${fe(ro.level.rampLength)}+.001 &&
      local.y>=${fe(ro.level.rampAcross[0])}-.001 && local.y<=${fe(l0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${fe(ro.level.rampAcross[0])});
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
}`})}function zf(){return Ue({key:"roof",surface:`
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
}`})}function br(t=new me(.28,.14,.07),o="timber"){return Ue({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${fe(He+As)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${fe(He+As)};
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
    float bottom = ${fe(He+As)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Di(t,o){return Ue({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function Sf(){return Ue({key:"glass",physical:!0,surface:`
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
}`})}function Pf(){const t=Ue({key:"awning",surface:`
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
}`});return t.side=jo,t}function Qc(t="leaves",o=.55){const e=Ue({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function ec(t=new me(.2,.15,.11),o="bark"){return Ue({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function Af(){return Ue({key:"pot",surface:`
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
}`})}function oc(t=null,o=new me(.78,.78,.74),e="ceramic"){return Ue({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function If(){return Ue({key:"coping",surface:`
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
}`})}function _f(){return Ue({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Ef(){return Ue({key:"foliagecore",surface:`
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
    vec2 g=mat2(${De.ax},${De.cx},${De.az},${De.cz})*
           (wp.xz-vec2(${De.ox},${De.oz}));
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
}`})}function Gf(){return Ue({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Tf({id:t,centre:o,depths:e,steps:n}){function r(h,i,f){const[m,u,c]=yn.ladders[h],l=(p,v)=>`vec2(${p.toFixed(5)},${v.toFixed(5)})`;return{centre:l(c[0]+i,c[1]+f),halfSpan:l((u[0]-m[0])/2,(u[1]-m[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ue({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new fs(...o,...e)},uFlight:{value:n?new fs(...n.start,...n.forward):new fs},uBend:{value:new at(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
  vec2 rel = p - (east ? ${a.centre} : ${s.centre});
  // Flat-water refraction allows .92 m over the .80 m shaft. Leave
  // room for half the tread width and the moving water normal.
  if (dot(rel,rel)>1.69) return;
  vec2 halfSpan = east ? ${a.halfSpan} : ${s.halfSpan};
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
}`})}function jf(){return Ue({key:"pooltile",physical:!0,surface:`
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
}`})}function o2(t=6){return Ue({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Df(){const t=Ue({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ga(t,o){return Ue({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function qf(){return Ue({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${fe(ke.ox)},${fe(ke.oz)});
  vec2 axis = vec2(${fe(ke.ax)},${fe(ke.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${fe(c1.find(t=>t.side>0).bays[1])}
                          : ${fe(c1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${fe(l0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${fe(He+As+.019)}) < .002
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
}`})}function Wf(){return Ue({key:"soilmound",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz + wp.y * 0.7;
  float n = fbm2(q * 4.0);
  float crumbs = vnoise2(q * 60.0);
  // IMG_3170. Dark broken earth underneath the clipped gate hedge.
  // Reuse the three noise samples normally spent on chips and litter.
  // Aggregate size and sky loss under the stem row are provisional.
  float soilPixel=pfwidth(wp.xz);
  if(abs(vPSeed-3172.)<.01){
    vec2 g=mat2(${De.ax},${De.cx},${De.az},${De.cz})*(wp.xz-vec2(${De.ox},${De.oz}));
    float row=1.775+.091+.51*smoothstep(2.02,4.04,-g.x);
    float shelter=1.-smoothstep(.10,.53,abs(g.y-row));
    float clod=vnoise2(q*23.+.75*crumbs)-.5;
    float grit=(vnoise2(q*133.+clod)-.5)*(1.-smoothstep(.003,.011,soilPixel));
    float grain=(vnoise2(q*287.+crumbs)-.5)*(1.-smoothstep(.0015,.005,soilPixel));
    float earth=clamp(.46+.43*clod+.55*(crumbs-.5)+.74*grit+.58*grain+.32*(n-.5),0.,1.);
    s.albedo=mix(vec3(.024,.015,.009),vec3(.142,.085,.043),earth*earth);
    s.height=.009*n+.005*clod+.003*crumbs+.0017*grit+.0008*grain;
    s.rough=.98;
    s.ao=(.92-.38*shelter)*(.73+.27*earth);
    return s;
  }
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
}`})}function Lf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),i1(o(n),Array.from({length:25},(m,u)=>{const c=-5.22+u*.052,l=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,l,c],[11.36,l,c],[11.36,2.69,c]]}));for(let m=0;m<12;m++){const u=-5.074+m*.079;e(s,11.51,11.55,u,u+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(s,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let u=0;u<24;u++)e(s,11.592,11.633,m-.48,m+.48,4.11+u*.066,4.161+u*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,u,c,l,p,v,d){const g=m-c/2,b=m+c/2,y=(z,w,x,P,A,E,j)=>e(z,w,x,u+(v>0?P:-A),u+(v>0?A:-P),l+E,l+j),S=d==="gate";S||y(t.glass,g,b,0,.035,0,p);for(const z of[g-.06,b])y(n,z,z+.06,-.012,S?.11:.122,-.04,p+.065);if(y(n,g-.09,b+.09,0,.11,p,p+.085),y(t.terracotta,g-.08,b+.08,0,.14,-.04,0),d==="grille"){for(let z=g;z<=b;z+=.106)y(r,z,z+.016,.118,.134,0,p);for(const z of[0,.19,p*.53,p-.18,p-.025])y(r,g,b,.104,.126,z,z+.024);for(const z of[g,b-.032])y(r,z,z+.032,.035,.14,0,p);y(s,m-.024,m+.024,.034,.06,0,p);return}const k=Math.ceil(c/.088);for(let z=0;z<k;z++){const w=g+z*c/k;y(z%5===1?t.timberBench:s,w,w+c/k-.003,.034,.063,.01,p)}for(const z of[g,m-.024,b-.048])y(s,z,z+.048,.06,.081,0,p);if(S){for(const z of[.01,p-.13])y(s,g,b,.064,.085,z,z+.112);y(t.brass,b-.14,b-.084,.064,.108,.89,1.04),y(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let z=.07;z<p-.06;z+=.06)y(s,g+.04,b-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,u,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,u,c,1.58,1.55,1,"grille");for(const[m,u,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,u,c,4.19,1.56,1,"shutter");for(const[m,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,u,1.38,4.05,1.63,-1,"shutter");for(const[m,u,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.1,-2.27]])e(n,m,u,c-.22,c+.108,6.18,6.36),e(n,m,u,c-.16,c+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(s,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const u=m<31;e(n,u?m-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,u?m:32,u?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}i1(o(n),Array.from({length:43},(m,u)=>{const c=Math.cos(Math.PI*(1-u/42)),l=30.845+1.155*c,p=3.12-.63*(1-Math.sqrt(1-c*c));return[[l,p,-2.08],[l,3.15,-2.08],[l,3.15,-1.765],[l,p,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,u,.947,1.08,.41,.91),e(n,m,u,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const u of[-1.44,-1.226])e(r,m,m+.02,u,u+.02,2.58,2.89);const h=Di(new me(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const i=pf();i.name="cast-lid";const f=o(i);for(let m=0;m<48;m++){let u=function(p,v){const d=29.99+Math.cos(p)*.192;return[d,q0(d)+v,-.63+Math.sin(p)*.192]};const c=m*Math.PI/24,l=(m+1)*Math.PI/24;for(const p of[1,-1]){const v=p>0?.004:-.01,d=[0,p,0],g=f.vertex([29.99,q0(29.99)+v,-.63],d,0,0),b=y=>f.vertex(u(y,v),d,.192*Math.cos(y),.192*Math.sin(y));f.tri(g,b(p>0?l:c),b(p>0?c:l))}f.quad(u(c,-.01),u(c,.004),u(l,.004),u(l,-.01))}for(const[m,u,c]of[[0,9.79,-1.06],[0,r1,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let l=m;l<u;l+=.54){const p=Math.min(u,l+.54);e(n,l,p,c-.06,c+.06,.21,q0(l)+.114),e(n,l,p,c-.049,c+.049,q0(l)+.112,q0(l)+.124)}for(const m of[.45,26.08]){const u=q0(m);for(let c=0;c<57;c++)e(h,m-.055,m+.055,-1+c*.035,-.982+c*.035,u-.004,u+.007);for(const c of[m-.066,m+.055])e(h,c,c+.011,-1,1,u-.008,u+.008)}for(const[m,u,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const l=q0(m)+(m<4?.075:.007);e(h,m-c/2,m+c/2,u-c*.42,u+c*.42,l-.03,l),e(h,m-c*.46,m+c*.46,u-c*.38,u+c*.38,l,l+.004);for(let p=-5;p<=5;p++){const v=m+p*c*.075;e(h,v-.004,v+.004,u-c*.34,u+c*.34,l+.004,l+.006)}}for(const[m,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=q0(m),l=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,u-.065,u+.065,c,c+l),e(t.lanternPane,m-.11,m+.11,u-.11,u+.11,c+l-.16,c+l+.042),e(r,m-.133,m+.133,u-.133,u+.133,c+l+.04,c+l+.086),l>1){for(let p=0;p<9;p++){const v=.18-.017*p;e(r,m-v,m+v,u-v,u+v,c+l+.086+p*.02,c+l+.106+p*.02)}e(t.steel,m-.16,m+.16,u-.02,u+.086,c+2.28,c+2.39)}}}const zh=()=>Ue({key:"eva-pressed-clay",surface:M3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${fe(G0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${fe(G0.face.porch)};
  bool tread=face==${fe(G0.face.tread)};
  float approach=smoothstep(${fe(G0.blendStart)},${fe(G0.end)},uv.x);
  float pitch=(porch||tread)?${fe(G0.porch.pitch)}:${fe(G0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${fe(G0.porch.halfJoint)}:mix(${fe(G0.clay.halfJoint)},${fe(G0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${fe(G0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Sh=()=>Ue({key:"eva-lime",surface:`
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
}`}),dl=()=>Ue({key:"eva-earth",surface:`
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
}`});function Rf(t,o=1,e=!0){const n=new So;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=zh(),s=Sh(),a=dl(),h=new Map;function i(w){return h.has(w)||h.set(w,new Ye),h.get(w)}function f(w,x,P,A,E,j,I){i(w).box(x,j,A,P,I,E)}function m(w,x,P,A,E,j=0,I=!1){const _=[x,...k1.filter(T=>T>x&&T<P),P];function G(T,R){return[T,q0(T)+j,R+(I?es(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],D=_[T];i(w).quadUV(G(R,A),G(R,E),G(D,E),G(D,A),[R,A],[R,E],[D,E],[D,A])}}let u=0;for(const w of G0.drains)m(r,u,w-G0.drainHalfWidth,-1,1),m(t.ironBlack,w-G0.drainHalfWidth,w+G0.drainHalfWidth,-1,1),u=w+G0.drainHalfWidth;m(r,u,fo,-1,1,0,!0);const c=w=>{const[x,P]=xe(bo,...pt(xs,G0.ramp.end,-w));return[x,.5,P]};i(r).quadUV([fo,q0(fo),es(fo)-1],[fo,q0(fo),es(fo)+1],c(1.05),c(-1.05),[fo,-1],[fo,1],[fo+G0.gate-G0.ramp.end,1.05],[fo+G0.gate-G0.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[w,x,P]of[[0,r1,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,w,x,1,P,.06);for(const[w,x,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(r,w,x,1,P);for(const A of[w-.11,x])f(s,A,A+.11,1.1,P,.25,q0(A)+.115)}m(r,20.78,23.61,-1.5,-1),m(r,11.45,16.3,-1.82,-1),m(r,9.9,11.45,-5.15,-1),f(s,9.79,9.9,-6,-1,.26,q0(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),f(s,9.9,11.45,-5.25,-5.15,.26,.918),m(r,24.24,29.5,1,1.24),f(s,24.32,28.55,1.21,3.24,.3,.67);function l(w,x,P,A,E=2){f(s,w,x,P,A,0,q0((w+x)/2)+E)}l(2.9,3.12,3.6,10.1);for(const w of[6.5,10.84,15.19])l(w,w+.19,3.71,10.4,1.86);l(2.9,6.025,3.49,3.71),l(6.975,15.19,3.49,3.71),l(15.19,15.41,3.6,4.72),l(15.19,18.9,4.51,4.73),l(20.5,24.25,4.51,4.73),f(t.timber,6.025,6.975,3.58,3.67,.73,2.69),f(t.timber,18.9,20.5,4.54,4.65,.6,2.68),l(11.66,11.86,-6.35,-1.801,5.7),l(11.45,11.69,-6.2,-5.075),l(11.45,11.69,-4.125,-1.78),f(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),l(11.69,11.92,-3.52,-1.8,5.68),l(12.94,16.3,-3.52,-1.8,5.68),f(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),f(s,11.92,12.94,-3.52,-1.8,2.91,6.45),f(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),l(16.3,20.78,-3.51,-1.5,5.65),l(23.61,29.54,-3.51,-1.49,5.72),f(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[w,x]of[[16.3,20.78],[23.61,29.54]]){f(t.painted,w,x,-1.5,-1,0,q0(w)+.29);const A=q0(w)+.29;f(a,w+.066,x-.066,-1.5+.01,-1.078,A,A+.022),f(s,w,x,-1.078,-.992,A,A+.067);for(const E of[w,x-.066])f(s,E,E+.066,-1.5,-1.078,A,A+.067)}l(29.54,29.68,-3.51,-1.8,5.77),l(32,34.1,-3.51,-2.27,5.77),f(s,29.68,32,-3.51,-1.8,3.13,6.31);function p(w,x,P,A,E,j,I=G0.face.tread){const _=i(t.terracotta),G=[[w,j,P],[w,j,A],[x,j,A],[x,j,P]],T=G.map(([D,,W])=>[D,E,W]);_.quad(T[3],T[2],T[1],T[0]);for(let D=0;D<4;D++){const W=(D+1)%4;_.quad(T[D],T[W],G[W],G[D])}const R=i(r);R.seed=I,R.quadUV([w,j,P],[w,j,A],[x,j,A],[x,j,P],[w,P],[w,A],[x,A],[x,P]),R.seed=G0.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,G0.face.porch),f(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),f(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const v=(w,x)=>[w,q0(w)+x,es(w)-1],d=(w,x)=>[[30.82,x,-1.8],v(30.82,w),v(32,w),[32,x,-1.8]];Vo(i(t.painted),d(0,.805),0,.32);const g=ff();g.name="porch-mat",Vo(i(g),d(.015,.82),.015);for(const[w,x,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,q0(j),I],E=j=>es(j)-1;i(r).quadUV(A(w,P),A(w,E(w)),A(x,E(x)),A(x,P),[w,P-es(w)],[w,-1],[x,-1],[x,P-es(x)])}function b(w,x,P,A,E,j){const I=(_,G)=>[_,q0(_)+E,G];Vo(i(j),[I(w,A),I(w,es(w)-1-P),I(x,es(x)-1-P),I(x,A)],0,.25)}const y=34.18,S=(w,x)=>[w,q0(w)+.19,x];b(32.08,y-.08,0,-2.27,.17,s),Vo(i(a),[S(32.08,Y1),S(32.08,es(32.08)-1.081),S(y-.08,es(y-.08)-1.081),S(y-.08,Y1)],.02);for(const w of[32,y-.08])b(w,w+.08,0,-2.27,.24,s);const k=(w,x)=>[w,q0(w)+.24,es(w)-1-x];Vo(i(s),[k(32.08,.081),k(32.08,0),k(y-.08,0),k(y-.08,.081)],.07),b(y,fo,0,-1.96,.17,s),l(34.18,fo,-2.32,-1.91,2.27);const z=fo-32.94;i(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),m(r,29.5,fo,1,1.5,0,!0),l(24.24,25.01,1.04,1.23,2.08),l(26.02,28.65,1.04,1.23,2.08),l(24.24,24.44,1.23,3.43,2.08),l(24.24,28.65,3.14,3.43,5.68),f(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),i1(i(t.painted),Array.from({length:31},(w,x)=>{const P=24.82+x*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const w of[24.9,26.02])f(s,w,w+.11,.986,1.31,.32,2.69);for(const[w,x]of[[24.24,24.9],[26.13,28.42]])f(s,w,x,1.006,1.262,2.61,2.716);f(s,24.207,24.47,1.262,3.19,2.61,2.716),l(29.84,32.04,.99,3.43,5.68),f(s,28.65,29.84,1.04,3.42,3.01,6.26),f(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),f(t.painted,28.65,29.84,.93,1.96,.45,.71),f(t.painted,28.65,29.84,1.22,1.96,.71,.87),f(s,28.42,28.65,1.04,3.43,.42,6.26),f(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),f(s,32.04,32.94,.46,3.42,2.7,6.26),f(t.terracotta,32.04,32.94,.43,.66,.4,.57),f(s,31.91,32.04,.46,1.02,.31,6.26),f(s,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),Lf(t,i,f),e&&xh(i,t,o);for(const[w,x]of h){const P=new r0(x.build(),w);P.name=w===r?"W2-clay":w===s?"W2-lime":w===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===w)??(w.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function Cf(t,o){const e=new So;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;xh(a=>(n.has(a)||n.set(a,new Ye),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,h])=>{const i=new r0(h.build(),a);return i.name="W2-"+(Object.keys(t).find(f=>t[f]===a)??"leaves"),i.castShadow=i.receiveShadow=!0,e.add(i),i});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function ti(t,o,e,n,r,s=r*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:yr,across:Mr}=ro.pebbleMat,Ph={id:"B0",lanes:hs,rectangles:Yo,mats:[ti("walkway",ke,(yr[0]+yr[1])/2,(Mr[0]+Mr[1])/2,(yr[1]-yr[0])/2,(Mr[1]-Mr[0])/2),ti("inner",to,4.85,0,.76),ti("miguel",po,4.9,0,.8)]};function ei(t){return{value:new fs(t.ox,t.oz,t.ax,t.az)}}function Ff(t){const o=b5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:ei(xs),uSouth:ei(vo),uGateway:ei(De),uDeck:{value:new fs(x0.x0,x0.x1,x0.z0,x0.z1)}}}function da(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Ah(t){return da(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const _n={cervantes:el(0),west:k0(2,0),eva:tn(0),east:tn(fo),south:vn(0,0),alberto:k0(Oa,0)},ua=[{id:"B0",bounds:z1,joins:["cervantes","east","south","alberto"],surface:Ph},{id:"E1",bounds:da([_n.alberto,k0(e1,0)],6),joins:["alberto"]},{id:"W1",bounds:da([_n.west,_n.cervantes,k0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:da([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),_n.west,_n.eva],3),joins:["west","eva"]},{id:"W2",bounds:da([_n.eva,_n.east],4),joins:["eva","east"]},{id:"MP2",bounds:da(o1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[vn(t,e),vn(t,r),vn(o,n),vn(o,s)]),4),joins:["south"]}],A1=Ah(ua.map(t=>t.bounds)),Nf={x0:-245,x1:-75,z0:-35,z1:135},Ih=Ah([Nf,K3,da([[A1.x0,A1.z0],[A1.x1,A1.z1]],12)]),Vf=ua.flatMap(t=>t.surface?[t.surface]:[]);function Bf(t,o,e){const n=[{id:"W1",build:()=>R5(o,e)},{id:"W2",build:()=>Cf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[h,i]]of Object.entries(_n)){const f=ua.filter(m=>m.joins.includes(a));if(f.length!==2||f.some(({bounds:m})=>h<m.x0||h>m.x1||i<m.z0||i>m.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:h})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const i=ua.find(c=>c.id===a).bounds;let f;function m(){f==null||f.userData.dispose(),f=void 0}function u(c,l,p){const v=Math.hypot(Math.max(0,i.x0-c,c-i.x1),Math.max(0,i.z0-l,l-i.z1));if(!f&&v<=26)f=h(),t.add(f),f.updateWorldMatrix(!0,!0);else if(f&&v>(p?26:32))m();else return!1;return!0}return{update:u,release:m}});return{update(a,h,i=!1){let f=!1;for(const m of s)m.update(a,h,i)&&(f=!0);return f},dispose(){for(const a of s)a.release()}}}function $f(){const t=Pl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;Pl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Uf(t,o,e,n){const r=n??A1,s=n??Ih,a=new at((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const i=t.shadow.camera;i.position.copy(h),i.lookAt(a),i.updateMatrixWorld(!0);const f=i.matrixWorldInverse.copy(i.matrixWorld).invert(),m=n?[n]:ua.map(P=>P.bounds);let u=1/0,c=-1/0,l=1/0,p=-1/0;const v=new at;for(const P of m)for(const A of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])v.set(A,j,E).applyMatrix4(f),u=Math.min(u,v.x),c=Math.max(c,v.x),l=Math.min(l,v.y),p=Math.max(p,v.y);let d=1/0,g=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const E of[n?-4:-1,14])v.set(P,E,A).applyMatrix4(f),d=Math.min(d,-v.z),g=Math.max(g,-v.z);i.left=u,i.right=c,i.bottom=l,i.top=p,i.near=Math.max(.5,d-5),i.far=g+5,i.updateProjectionMatrix();const b=c-u,y=p-l,S=e/Math.max(b,y),k=Math.min(e,Math.max(256,Math.ceil(b*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(y*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const w=i.far-i.near,x=Math.max(b,y)/e;return t.shadow.bias=-.05/w,t.shadow.normalBias=x*2.6,t.shadow.radius=1,p0.uPcss.value.set(w,x,2*Math.tan(.265*Math.PI/180),14),{range:w,texelM:x}}const s2="villacana-pilot-settings-v2";class n2{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(s2)??"{}")}catch{}this.value={...$l,...e,...o},this.value.quality in Rn||(this.value.quality=$l.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(s2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Of(){const{scene:t}=await new Ad().loadAsync(U2("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Fn.x,Fn.soil-.012,Fn.z),t.rotation.y=Fn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof r0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ue({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const Mc=J1.terraces.find(t=>t.id==="north-pool-north-patios"),nr=J1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=nr.rise,a2=nr.outline,kr=nr.planting,Zn=Mc.rise,Hf=Mc.planting;function _h({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],h=t[(s+1)%t.length],i=Math.hypot(h[0]-a[0],h[1]-a[1]),f=(h[0]-a[0])/i,m=(h[1]-a[1])/i,u=(p,v=0)=>[a[0]+f*p+m*v,a[1]+m*p-f*v],c=o.find(p=>p.edge===s),l=c?[[0,c.at],[c.at+c.width,i]]:[[0,i]];return{kind:r,point:u,dx:f,dz:m,len:i,solid:l,cut:c,rise:e}})}const Eh=_h(Mc),Hs=_h(nr);function Yf(t,o){const e=[],{thickness:n,coping:r}=nr.face;for(const{point:s,kind:a,dx:h,dz:i,len:f,cut:m,rise:u}of Hs){const c=(E,j,I,_,G,T,R)=>{const[D,W]=s((j+I)/2,(_+G)/2);E.obox(D,W,h,i,I-j,G-_,T,R)};if(!m){if(e.push(s(0)),a==="house")continue;c(t.stucco,-.04,f+.04,0,n,-.06,u-.005),a==="face"&&c(t.painted,-.04,f+.04,-r.overhang,n,u-.005,u+r.height);continue}const{stair:l,width:p}=m,v=u/l.risers,d=(l.risers-1)*l.tread;e.push(s(0),s(0,d),s(p,d),s(p));for(const E of[-n,p])c(t.stucco,E,E+n,0,d,-.06,u-.005),c(t.painted,E,E+n,0,d,u-.005,u+r.height);const g=(E,j,I)=>{const[_,G]=s(E,j);return[_,I,G]};for(let E=0;E<l.risers;E++){const j=E*l.tread,I=E*v,_=E===l.risers-1;c(t.terra,0,p,j,_?j+.04:d,I,I+v-(_?.004:0));const G=Math.round(p/(v*.8));o.quadUV(g(0,j-.002,I),g(p,j-.002,I),g(p,j-.002,I+v),g(0,j-.002,I+v),[0,0],[G,0],[G,1],[0,1])}const b=p-.08,y=.12,S=d+.35,k=E=>v+.9+(u-v)*(E-y)/(S-y);for(const E of[y,d/2,S]){const j=v*Math.min(l.risers,1+Math.floor(E/l.tread));c(t.ironB,b-.02,b+.02,E-.02,E+.02,j-.004,k(E)),c(t.ironB,b-.049,b+.049,E-.05,E+.05,j-.003,j+.012),c(t.ironB,b-.031,b+.031,E-.031,E+.031,j+.011,j+.037),c(t.ironB,b-.025,b+.025,E-.025,E+.025,k(E)-.067,k(E)-.036)}const z=t.ironB,w=.0225,x=E=>[g(b-w,E,k(E)-w),g(b+w,E,k(E)-w),g(b+w,E,k(E)+w),g(b-w,E,k(E)+w)],P=x(y-w),A=x(S+w);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let E=0;E<4;E++){const j=(E+1)%4;z.quad(P[E],A[E],A[j],P[j])}}o.horizontal(e,Po),Kf(t,Po,o)}function Xf(t){const o=new Ye,e=[],{thickness:n,coping:r}=Mc.face,s=Zn;for(const{kind:a,point:h,dx:i,dz:f,solid:m,cut:u}of Eh){const c=(y,S,k,z,w,x,P)=>{const[A,E]=h((S+k)/2,(z+w)/2);y.obox(A,E,i,f,k-S,w-z,x,P)};if(e.push(h(0)),a==="house")continue;for(const[y,S]of m){const k=y===0?y-.02:y,z=u&&y===0?S:S+.02;c(t.stucco,k,z,0,n,-.06,s-.005),a==="face"&&c(t.painted,k,z,-r.overhang,n,s-.005,s+r.height)}if(!u)continue;const{at:l,width:p,stair:v}=u,d=l+p,g=v.tread,b=s/v.risers;e.push(h(l),h(l,g),h(d,g),h(d)),c(t.stucco,l,d,0,g,-.06,b-.004),c(t.stucco,l,d,g,g+.04,b-.006,s-.004),o.horizontal([h(l),h(l,g),h(d,g),h(d)],b);for(const y of[0,g]){const S=y===0?b:s;c(t.painted,l,d,y-.004,y+.052,S-.018,S+.006)}for(const y of[l-n,d])c(t.stucco,y,y+n,n-.002,g,-.06,s-.005),c(t.painted,y,y+n,n,g,s-.005,s+r.height)}return o.horizontal(e,s),Yf(t,o),o}const Gh=[0,.2,.7,.7],Th=[.86,.2,1,.9],jh=[0,0,.7,.7];function oi(t,o,e){const{at:n,turn:r=0}=mo.furniture.find(l=>l.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,h=Math.cos(a),i=Math.sin(a),[f,m,u,c]=o;return`{
    vec2 q=mat2(${h},${i},${-i},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${f},${m}),vec2(${u/2-.048},${c/2-.048}),.0205,.755);
      ${e.map(([l,p])=>`contact*=footprint(q-vec2(${l},${p}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function si(t,o){const{at:e,turn:n=0}=mo.furniture.find(h=>h.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Zf(){return Ue({key:"north-patio-stone",surface:gc+`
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
  if(wn.y>.99 && abs(wp.y-${Zn.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${si("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${si("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${si("np-patio-dining-a",`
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
    ${oi("nw-terrace-table",Gh,[[0,-.42]])}
    ${oi("nw-terrace-dining",Th,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${oi("nw-terrace-bistro",jh,[[-.62,0],[.62,0]])}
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
}`})}function Kf(t,o,e){const n=t.painted;function r(p){const{at:v,turn:d=0}=mo.furniture.find(w=>w.id===p),g=d*Math.PI/180,b=Math.cos(g),y=Math.sin(g);function S(w,x,P,A,E,j){const I=v[0]+b*w+y*x,_=v[1]-y*w+b*x;if(n.obox(I,_,b,-y,P,A,o+E,o+j),E>0){const G=(T,R)=>[I+(T*b*P+R*y*A)/2,o+E,_+(R*b*A-T*y*P)/2];n.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function k(w,x,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(w+I*(P/2-.048),x+_*(A/2-.048),.041,.041,0,.728);S(w,x+I*(A/2-.048),P-.112,.032,.667,.725),S(w+I*(P/2-.048),x,.032,A-.112,.667,.725)}const E=8,j=(P-.06)/E;for(const I of[-1,1])S(w+I*(P/2-.015),x,.03,A,.725,.755),S(w,x+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<E;I++)S(w+(I-3.5)*j,x,j-.004,A-.06,.726,.754)}function z(w,x,P,A=!1){const E=(j,I,_,G,T,R)=>A?S(w+I*P,x+j,G,_,T,R):S(w+j,x+I*P,_,G,T,R);for(const j of[-1,1])E(j*.205,-.2,.03,.03,0,.42),E(j*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;E(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const s=r("nw-terrace-table");s.table(...Gh),s.chair(0,-.42,-1);const[a,h]=mo.furniture.find(p=>p.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const i=(p,v,d)=>{const g=p*Math.PI/8;return[a+d*Math.cos(g),o+v,h+d*Math.sin(g)]},f=p=>i(p,p%2?1.17:1.08,p%2?.117:.169),m=p=>i(p,2.2,p%2?.054:.08),u=p=>i(p,2.52,.032);for(let p=0;p<16;p++)e.quad(f(p),f(p+1),i(p+1,1.26,.02),i(p,1.26,.02)),e.quad(f(p),m(p),m(p+1),f(p+1)),e.quad(m(p),u(p),u(p+1),m(p+1));const c=r("nw-terrace-dining");c.table(...Th);for(const p of[-1,1])for(const v of[-.25,.25])c.chair(.86+v,.2+p*.75,p);const l=r("nw-terrace-bistro");l.table(...jh);for(const p of[-1,1])l.chair(.62*p,0,p,!0)}const{grilleStation:Dh,lantern:Jf,shoulderStations:Xa}=Id,qh=-.36,Wh=[{centre:Xa[0],shift:qh},{centre:Xa[1],shift:0},{centre:Dh,shift:0}],sc=[1.3,2.2,4.7,5.6,6.5,7.4];function Lh(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(lo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Qf(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const h=Math.max(n-t,0,t-r),i=Math.max(s-o,0,o-a);return h*h+i*i<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Lh(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-h*s,o-r-h*a)<.216}if(o<0)return!1;for(const n of sc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const xa=c0(lo.lane.to,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),Rh=.0101,Cs=.742,tp=(t,o)=>pt(xa,-t+Rh*o,o);function ep(t,o){if(Math.abs(t-xa.ox)>2.1||Math.abs(o-xa.oz)>2.1)return!1;const[e,n]=xe(xa,t,o),r=-e+Rh*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function op(t){const o=(e,n,r,s)=>{const a=s.map(([h,i])=>tp(h,n*i));n<0&&a.reverse(),e.horizontal(a,r);for(let h=0;h<a.length;h++){const[i,f]=a[h],[m,u]=a[(h+1)%a.length];e.quad([i,-.012,f],[m,-.012,u],[m,r,u],[i,r,f])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Cs,h=.886,i=h-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,h],[h,h],[h,s],[a,s]]),n?o(t.coir,e,.385,[[i,i],[r,i],[r,2.09],[1.93,2.09],[1.93,s],[i,s]]):o(t.coir,e,.138,[[i,i],[r,i],[r,s],[i,s]])}}function sp(t){const[,o,e]=hs.find(h=>h.id==="cervantes").pts,n=c0(o,[e[0]-o[0],e[1]-o[1]]),r=(h,i,f,m,u,c,l)=>{const[p,v,d,g]=E0(n,i,f,-u,-m),b=([y,S],k)=>[y,k,S];h.quad(b(g,c),b(d,c),b(d,l),b(g,l)),h.quad(b(v,c),b(p,c),b(p,l),b(v,l)),h.horizontal([p,v,d,g],l)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),bs(t.painted,n,1.85,.91,5.99,-1.9,-1.87),bs(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function np(t){const o=new Ye,e=(s,a,h,i,f,m)=>{const[u,c]=pt(xa,-(s+a)/2,(h+i)/2);o.obox(u,c,xa.ax,xa.az,a-s,i-h,f,m)};o.seed=-1,e(.768,1.205,-Cs,Cs,-.006,.0015),o.seed=0,e(.9,1.06,-Cs,Cs,.0015,.003),o.seed=1,e(.9,.914,-Cs,Cs,.003,.006),e(1.046,1.06,-Cs,Cs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Cs,a-.008),Math.min(Cs,a+.008),.003,.006)}const n=Ue({key:"elena-corner-drain",surface:`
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
}`}),r=new r0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function bs(t,o,e,n,r,s,a){t.horizontal(E0(o,n,r,s,a),e,!1)}function Ch(t){const o=(n,r,s,a,h,i,f)=>{const[m,u]=pt(t,(r+s)/2,(a+h)/2);n.obox(m,u,t.ax,t.az,s-r,h-a,i,f)};return{box:o,cap:(n,r,s,[a,h,i,f],[m,u,c,l])=>{o(n,a,h,i,f,r,s),a<m&&bs(n,t,r,a,m,i,f),u<h&&bs(n,t,r,u,h,i,f),i<c&&bs(n,t,r,m,u,i,c),l<f&&bs(n,t,r,m,u,l,f)}}}function ap(t){const{from:o,to:e}=lo.lane,n=c0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=Ch(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:i}=lo.gardenWindow,f=-1.5-i/2,m=-1.5+i/2,u=a+h;r(t.timberDark,19.675,19.715,f,m,a,u);for(let w=0;w<24;w++){const x=a+w*h/24;r(t.timberDark,19.713,19.73,f+.025,m-.025,x,x+h/24-.007),w>0&&bs(t.timberDark,n,x,19.715,19.73,f+.025,m-.025)}r(t.painted,19.66,19.84,f-.045,m+.045,a-.075,a-.021),bs(t.painted,n,a-.075,19.68,19.84,f-.045,m+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,f-.053,m+.053],[19.66,19.84,f-.045,m+.045]);for(let w=0;w<=6;w++){const x=f+.02+w*(i-.04)/6;r(t.ironG,19.782,19.802,x-.009,x+.009,a,u)}for(const w of[a+.05,u-.055]){r(t.ironG,19.798,19.822,f,m,w,w+.023);for(const x of[f+.02,m-.02])r(t.ironG,19.672,19.8,x-.012,x+.012,w,w+.023)}const c=pt(n,18.55,1.16),l=pt(n,19.55,.819),p=l[0]-c[0],v=l[1]-c[1],d=Math.hypot(p,v);t.painted.obox((c[0]+l[0])/2,(c[1]+l[1])/2,p/d,v/d,d,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const w of[-1,1]){const x=w*(l0+.125),P=(A,E,j,I,_)=>{const[G,T]=pt(ke,(A+E)/2,x);t.painted.obox(G,T,ke.ax,ke.az,E-A,2*j,I,_),bs(t.painted,ke,I,A,E,x-j,x+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:g,offset:b}=Jf,y=(w,x,P,A,E,j)=>{r(t.ironB,w,x,P,A,E,j),bs(t.ironB,n,E,w,x,P,A)};y(g-.044,g+.044,1.333,1.373,1.816,2.112);for(const w of[1.86,2.046])y(g-.018,20.076,1.35,1.389,w,w+.032);y(g-.016,g+.016,b-.016,1.35,1.971,2.001),y(g-.021,g+.021,b-.021,b+.021,1.95,2.04);const S=(w,x)=>{const P=w/28,A=P*Math.PI*1.7,E=.128-.105*P+(x<2?.009:-.009),[j,I]=pt(n,g+(x===0||x===3?.011:-.011),1.208+E*Math.cos(A));return[j,1.93-E*Math.sin(A),I]};for(let w=0;w<28;w++)for(let x=0;x<4;x++){const P=(x+1)%4;t.ironB.quad(S(w,x),S(w,P),S(w+1,P),S(w+1,x))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(w,x,P)=>y(g-w,g+w,b-w,b+w,x,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(w,x,P,A,E,j)=>{const I=(_,G,T,R=0)=>{const D=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,N]=pt(n,g+D*G-W*R,b+W*G+D*R);return[C,T,N]};for(let _=0;_<4;_++)if(w.quad(I(_,P,x),I(_+1,P,x),I(_+1,E,A),I(_,E,A)),j)for(const G of[_,_+1]){const T=G===_?j:-j,R=I(G,P+.002,x),D=I(G,P+.002,x,T),W=I(G,E+.002,A,T),C=I(G,E+.002,A);T>0?t.ironB.quad(R,D,W,C):t.ironB.quad(D,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((c[0]+l[0])/2+.15*n.cx,(c[1]+l[1])/2+.15*n.cz,p/d,v/d,d,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:w,shift:x}of Wh){const[P,A]=pt(n,0,x);rp(t,{...n,ox:P,oz:A},w,x?2.24:2.04)}op(t),sp(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function rp(t,o,e,n){const{box:r,cap:s}=Ch(o),a=(i,f,m,u,c,l,p)=>r(i,e+f,e+m,u,c,l,p);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),bs(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),bs(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),bs(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const i of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,i,i+.018);for(const f of[-.548,.548])a(t.ironG,f-.01,f+.01,1.615,1.932,i,i+.018)}const h=(i,f,m)=>{const[u,c]=pt(o,e+i,f);return[u,m,c]};for(let i=0;i<11;i++){const f=(i-5)*.109,m=i%2===1,u=(l,p)=>{const v=m?20:1,d=(g,b)=>{const y=Math.PI*(4*g/v+b/2+.25);return h(f+.013*Math.cos(y),1.608+.013*Math.sin(y),l+(p-l)*g/v)};for(let g=0;g<v;g++)for(let b=0;b<4;b++)t.ironG.quad(d(g,b),d(g+1,b),d(g+1,b+1),d(g,b+1))};if(!m){u(.4,2.409);continue}u(.4,1.526),u(1.654,2.409);const c=(l,p,v)=>{const d=Math.PI*l/8;return h(f+(.045+p)*Math.cos(d),v,1.59+(.069+p)*Math.sin(d))};for(let l=0;l<16;l++){for(const p of[1.598,1.618]){const v=p===1.618?l:l+1,d=2*l+1-v;t.ironG.quad(c(v,.008,p),c(d,.008,p),c(d,-.008,p),c(v,-.008,p))}for(const p of[-.008,.008]){const v=p<0?l:l+1,d=2*l+1-v;t.ironG.quad(c(v,p,1.618),c(d,p,1.618),c(d,p,1.598),c(v,p,1.598))}}}}function cp(t,o){const e=new Ye;for(const{centre:s,shift:a}of Wh){const[h,i]=pt(o,0,a),f={...o,ox:h,oz:i},m=(u,c,l,p,v,d)=>{const[g,b]=pt(f,s+u,(l+p)/2);e.obox(g,b,f.ax,f.az,c,p-l,v,d)};e.seed=-1,m(0,.88,1.896,1.95,1.4,2.425);for(const u of[-.22,.22]){e.seed=0;for(const c of[u-.194,u+.194])m(c,.044,1.853,1.904,1.403,2.43);for(const c of[1.403,1.889,2.377]){m(u,.35,1.852,1.905,c,c+.052);const l=s+u;c>1.404&&bs(e,f,c,l-.172,l+.172,1.852,1.896)}for(let c=0;c<22;c++){e.seed=1+c+(u>0?22:0);const l=1.456+.039*c+(c>=11?.052:0),p=(d,g,b)=>{const[y,S]=pt(f,s+u+d*.174,1.852+g);return[y,l+b,S]},v=(d,g,b,y)=>e.quad(p(1,d,g),p(-1,d,g),p(-1,b,y),p(1,b,y));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const n=Ue({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Xa[0]}) < 1.;
  float u = gate ? station - ${Xa[0]} :
    (abs(station - ${Xa[1]}) < 1. ? station - ${Xa[1]} : station - ${Dh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${qh} : 0.);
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
}`}),r=new r0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function ip(t,o){const{from:e,to:n}=lo.lane,r=c0(e,[n[0]-e[0],n[1]-e[1]]);cp(t,r),np(t);const s=(P,A,E)=>{const[j,I]=pt(r,P,A);return new at(j,E,I)},a=Xt(2461),h=new Ye,i=[],f=[],m=new at(0,1,0),u=(P,A,E,j)=>{const I=A.clone().sub(P).normalize(),_=new at(-r.cx,0,-r.cz).cross(I).normalize(),G=I.clone().cross(_),T=(W,C,N)=>{const V=N*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(V)).addScaledVector(G,C*Math.sin(V)).toArray()},R=P.clone().addScaledVector(I,-E*.55),D=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)h.quad(T(R,E,W),T(R,E,W+1),T(D,j,W+1),T(D,j,W))},c=(P,A)=>{u(P,A,.007,.002);for(let E=0;E<9;E++){const j=P.clone().lerp(A,.2+.1*E),I=E*2.4+a()*.5,_=new at(Math.cos(I),a()-.53,Math.sin(I)).normalize(),G=new Es().setFromUnitVectors(m,_);G.multiply(new Es().setFromAxisAngle(m,a()*Math.PI));const T=.061+.047*a();i.push(new H0().compose(j,G,new at(T,T,T))),f.push(new me(.066,.147,.031).multiplyScalar(.58+a()*.83))}},l=(P,A,E)=>{const j=new Ws(P),I=6*(P.length-1),_=j.getPoints(I),G=new at(-r.cx,0,-r.cz),T=_.map((R,D)=>{const W=j.getTangent(D/I),C=G.clone().cross(W).normalize(),N=W.clone().cross(C),V=Ne.lerp(A,E,D/I)*(1+.06*Math.cos(1.2*D));return Array.from({length:10},(B,F)=>{const H=F*Math.PI/5+.016*D,K=V*(1+.09*Math.cos(3*H+.13*D));return R.clone().addScaledVector(C,K*Math.cos(H)).addScaledVector(N,K*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const D=T[R-1],W=T[R];for(let C=0;C<10;C++)h.quad(D[C],D[(C+1)%10],W[(C+1)%10],W[C])}return _},p=s(28.33,1.875,1.015),v=l([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),p,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),d=[l([p,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),l([v[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),l([v[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),l([v[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),l([v[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of d)for(let A=0;A<7;A++){const E=P[Math.round((P.length-1)*(.13+.14*A))],j=new at((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);c(E,E.clone().add(j).addScaledVector(new at(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,E,.15),I=s(A,E,.35+a()*.09);u(j,I,.016,.011);for(let _=0;_<11;_++){const G=_*2.4+a()*.3,T=s(A+.105*Math.cos(G),E+.15*Math.sin(G),.43+a()*.21);c(j.clone().lerp(I,.35+.065*_),T)}}const g=[l([d[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),l([d[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),d[2][15]],.028,.008),l([d[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new at(-r.cx,0,-r.cz),y=new at(r.ax,0,r.az),S=(P,A,E,j,I)=>{const _=new Es().setFromUnitVectors(m,A.normalize());_.multiply(new Es().setFromAxisAngle(m,a()*Math.PI)),i.push(new H0().compose(P,_,new at(E*j,E,E))),f.push(I)};for(const P of[...g,d[0],d[2],d[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const E=P[A],j=a()*.18+.055,I=E.clone().addScaledVector(y,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(m,j);u(E,I,.005,.0018);for(let _=0;_<8;_++){const G=_*2.4+A,T=y.clone().multiplyScalar(Math.cos(G)).addScaledVector(b,.4+.65*Math.sin(G)).addScaledVector(m,a()-.9),R=new me(.042,.087,.027).lerp(new me(.145,.182,.044),a()**3);S(E.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,E,j)=>{const I=s(P,1.45,A);for(let _=0;_<212;_++){const G=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*G-.36,D=Math.sqrt(1-R*R),W=y.clone().multiplyScalar(D*Math.sin(T)).addScaledVector(b,D*Math.cos(T)).addScaledVector(m,.85*R),C=I.clone().addScaledVector(W,E*.87),N=I.clone().addScaledVector(W,E*(.96+.12*a())).addScaledVector(m,.015+a()*.032);u(C,N,.003,.0016);const B=j&&a()<.29?new me(.32,.35,.076):new me(.059,.126,.038);for(let F=0;F<5;F++){const H=2.4*F+_,K=W.clone().multiplyScalar(.6).addScaledVector(m,.24+a()*.56).addScaledVector(b,.85*Math.cos(H)).addScaledVector(y,.85*Math.sin(H)),ft=B.clone().multiplyScalar((.54+a()*.82)*(.82+.38*G));S(C.clone().lerp(N,.32+.17*F),K,.071+a()*.043,1.08,ft)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new uo;z.setAttribute("position",new P0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new P0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const w=new Qi(z,o.leaves,i.length);i.forEach((P,A)=>{w.setMatrixAt(A,P),w.setColorAt(A,f[A])});const x=new r0(h.build(),o.bark);x.name="elena-grille-cane",w.name="elena-grille-leaves";for(const P of[x,w])P.castShadow=P.receiveShadow=!0,t.add(P)}const lp=["registry","photographed","estimated","inferred","unknown"],hp=["public","restricted","private","unknown"];function I1(t,o){if(typeof t!="string"||!t||t.trim()!==t)throw new Error(`Invalid ${o} in coverage registry`)}function Fh(t,o){return t<o?-1:t>o?1:0}function r2(t){const{sourceId:o,source:e,confidence:n,access:r,parts:s,evidence:a}=t;if(I1(o,"sourceId"),I1(e,"source"),!lp.includes(n)||!hp.includes(r))throw new Error(`Invalid confidence or access for ${o}`);if(!Array.isArray(a))throw new Error(`Missing evidence list for ${o}`);for(const i of a)I1(i,"evidence");if(!Array.isArray(s)||!s.length)throw new Error(`Missing parts for ${o}`);const h=Array.from(s,({id:i,collision:f})=>{if(I1(i,"part ID"),typeof f!="boolean")throw new Error(`Invalid collision flag for ${i}`);return Object.freeze({id:i,collision:f})}).sort((i,f)=>Fh(i.id,f.id));return{sourceId:o,source:e,confidence:n,access:r,evidence:Object.freeze([...a].sort()),parts:Object.freeze(h)}}function dp(t,o=[]){const e=new Map,n=new Set;for(const s of t){const a=r2(s),h=a.sourceId;if(e.has(h))throw new Error(`Duplicate Base component ${h}`);for(const{id:i}of a.parts){if(n.has(i))throw new Error(`Duplicate Base part ${i}`);n.add(i)}e.set(h,Object.freeze({...a,mode:"inherited",owner:h}))}const r=new Set(e.keys());for(const s of o){const{owner:a}=s;I1(a,"owner");const h=r2(s),i=h.sourceId,f=e.get(i);if(!f)throw new Error(`Unknown replacement source ${i}`);if(f.mode==="authored")throw new Error(`Duplicate replacement for ${i}`);if(r.has(a))throw new Error(`Duplicate coverage owner ${a}`);if(f.source!==h.source||f.confidence!==h.confidence||f.access!==h.access||f.evidence.length!==h.evidence.length||f.evidence.some((m,u)=>m!==h.evidence[u])||f.parts.length!==h.parts.length||f.parts.some((m,u)=>m.id!==h.parts[u].id||m.collision!==h.parts[u].collision))throw new Error(`Incompatible replacement ${a} for ${i}`);r.add(a),e.set(i,Object.freeze({...f,mode:"authored",owner:a}))}return Object.freeze([...e.values()].sort((s,a)=>Fh(s.sourceId,a.sourceId)))}const fp=dp(_d.map(t=>({sourceId:t.id,source:"data/juan_gris_pergolas.json",evidence:t.evidence,access:"unknown",confidence:"estimated",parts:["wall","bearer","post-0","post-1",...Array.from({length:t.beams},(o,e)=>"rafter-"+e)].map(o=>({id:t.id+":"+o,collision:o.startsWith("post-")}))}))),pp=typeof location>"u"||new URLSearchParams(location.search).get("inheritance")!=="off",up=Ed();function mp(t,o){const e=Dd.surfaces.find(u=>u.id==="juan-gris-paving"),n=e.lines[0].slice(0,-1),r=e.width/2,s=new Ye,a=new Ye,h=new Ye,i=n.slice(1).map(([u,c],l)=>{const p=u-n[l][0],v=c-n[l][1],d=Math.hypot(p,v);return[-v/d,p/d]}),f=n.map((u,c)=>{const l=i[Math.max(c-1,0)],p=i[Math.min(c,i.length-1)],v=1+l[0]*p[0]+l[1]*p[1];return[(l[0]+p[0])/v,(l[1]+p[1])/v]});let m=0;for(let u=0;u<n.length-1;u++){let c=function(S,k,z=0){const w=f[u],x=f[u+1],P=p+d*S+k*(w[0]*(1-S)+x[0]*S),A=v+g*S+k*(w[1]*(1-S)+x[1]*S);return[P,At(P,A)+z,A]},l=function(S,k,z,w){const[x,P]=S===0?[k,z]:[z,k];h.quad(c(S,x,-2),c(S,P,-2),c(S,P,w),c(S,x,w))};const[p,v]=n[u],d=n[u+1][0]-p,g=n[u+1][1]-v,b=Math.ceil(Math.hypot(d,g)*5),y=e.raise+.055;u===0&&(l(0,-1.1,r,y),l(0,r,1.25,0)),u===n.length-2&&(l(1,-1.1,r,y),l(1,r,1.25,0));for(let S=0;S<b;S++){const k=S/b,z=(S+1)/b;s.quad(c(k,r,y),c(z,r,y),c(z,-r,y),c(k,-r,y),m),s.quad(c(k,r),c(z,r),c(z,r,y),c(k,r,y),m),a.quad(c(k,1.25),c(z,1.25),c(z,r),c(k,r),m),a.quad(c(k,-r,y),c(z,-r,y),c(z,-1.1,y),c(k,-1.1,y),m),h.quad(c(k,1.25,-2),c(z,1.25,-2),c(z,1.25),c(k,1.25),m),h.quad(c(k,-1.1,y),c(z,-1.1,y),c(z,-1.1,-2),c(k,-1.1,-2),m),m+=Math.hypot(d,g)/b}}return[new r0(s.build(),t.terracotta),new r0(a.build(),t.soil),new r0(h.build(),o)]}function gp(t,o){var i;const e=new So;e.name="inherited-juan-gris";const n=Gd(At,{plaster:t.painted,timber:t.timberDark}),r=new Map(fp.flatMap(f=>f.parts.map(m=>[m.id,f]))),s=new Set(up);for(const f of n.children){const m=f.userData.partId,u=r.get(m);if(!u||u.sourceId!==f.userData.sourceId)throw Error("Unexpected inherited part "+m);if(r.delete(m),f.userData.owner=u.owner,(i=u.parts.find(c=>c.id===m))!=null&&i.collision){const c=[...s].find(l=>V0(f.position.x,f.position.z,l));if(!c)throw Error("Unmatched inherited post "+m);s.delete(c),f.userData.footprint=c}u.mode==="authored"&&(f.visible=!1)}if(r.size)throw Error("Missing inherited part "+r.keys().next().value);const a=Td.points.findIndex(([f,m])=>f===-153&&m===-43);if(a<1)throw Error("Missing Loira wall handoff");const h=jd(At,{plaster:t.painted,iron:t.ironBlack,tile:t.terracotta},a);return e.add(n,h,...mp(t,o)),e.traverse(f=>{if(f instanceof r0){const m=f.geometry;m.hasAttribute("aSeed")||m.setAttribute("aSeed",new $1(new Float32Array(m.attributes.position.count),1)),f.receiveShadow=!0}}),e}const vp=new Set(bn.map(t=>t.id)),wp=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Xe=(t,o,e)=>[t,o,e],e0=(t,o,e)=>new at(t,o,e);function xp(){const t=Ue({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Gs(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ls(t,o){return Bo(t)>0===o?t:[...t].reverse()}function bp(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Bs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,At(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,h,i,f=h){if(s<=1e-4||a<=1e-4||i<=h)return;const m=-r,u=n,c=s*.5,l=a*.5,p=(k,z)=>[o+n*k+m*z,e+r*k+u*z],v=p(-c,-l),d=p(c,-l),g=p(c,l),b=p(-c,l),y=h-f,S=(k,z)=>t.quad(Xe(k[0],h,k[1]),Xe(z[0],h,z[1]),Xe(z[0],i,z[1]),Xe(k[0],i,k[1]),0,y);S(d,v),S(g,d),S(b,g),S(v,b),t.quad(Xe(v[0],i,v[1]),Xe(b[0],i,b[1]),Xe(g[0],i,g[1]),Xe(d[0],i,d[1])),t.quad(Xe(d[0],h,d[1]),Xe(g[0],h,g[1]),Xe(b[0],h,b[1]),Xe(v[0],h,v[1]))}function S0(t,o,e,n,r,s,a=r,h=s,i=Math.min(r,a),f=t,m=t){const u=e[0]-o[0],c=e[1]-o[1],l=Math.hypot(u,c);if(l<.01||s<=r||h<=a)return;const p=u/l,d=-(c/l)*n*.5,g=p*n*.5,b=[o[0]-d,o[1]-g],y=[o[0]+d,o[1]+g],S=[e[0]-d,e[1]-g],k=[e[0]+d,e[1]+g],z=r-i,w=a-i;f.quadUV(Xe(S[0],a,S[1]),Xe(b[0],r,b[1]),Xe(b[0],s,b[1]),Xe(S[0],h,S[1]),[0,w],[l,z],[l,s-i],[0,h-i]),m.quadUV(Xe(y[0],r,y[1]),Xe(k[0],a,k[1]),Xe(k[0],h,k[1]),Xe(y[0],s,y[1]),[0,z],[l,w],[l,h-i],[0,s-i]),t.quadUV(Xe(b[0],r,b[1]),Xe(y[0],r,y[1]),Xe(y[0],s,y[1]),Xe(b[0],s,b[1]),[0,z],[n,z],[n,s-i],[0,s-i]),t.quadUV(Xe(k[0],a,k[1]),Xe(S[0],a,S[1]),Xe(S[0],h,S[1]),Xe(k[0],h,k[1]),[0,w],[n,w],[n,h-i],[0,h-i]),t.quad(Xe(b[0],s,b[1]),Xe(y[0],s,y[1]),Xe(k[0],h,k[1]),Xe(S[0],h,S[1])),t.quad(Xe(S[0],a,S[1]),Xe(k[0],a,k[1]),Xe(y[0],r,y[1]),Xe(b[0],r,b[1]))}function $0(t,o,e,n,r,s=r,a=.08){const h=e[0]-o[0],i=e[1]-o[1],f=Math.hypot(h,i);if(f<.01)return;const m=h/f,u=i/f,c=-u,l=m,p=.02,v=[o[0]-m*p,o[1]-u*p],d=[e[0]+m*p,e[1]+u*p],g=n*.5,b=n*.34,y=a*.42;i1(t,[[Xe(v[0]-c*g,r,v[1]-l*g),Xe(v[0]-c*g,r+y,v[1]-l*g),Xe(v[0]+c*g,r+y,v[1]+l*g),Xe(v[0]+c*g,r,v[1]+l*g)],[Xe(d[0]-c*g,s,d[1]-l*g),Xe(d[0]-c*g,s+y,d[1]-l*g),Xe(d[0]+c*g,s+y,d[1]+l*g),Xe(d[0]+c*g,s,d[1]+l*g)]]),i1(t,[[Xe(v[0]-c*g,r+y,v[1]-l*g),Xe(v[0]-c*b,r+a,v[1]-l*b),Xe(v[0]+c*b,r+a,v[1]+l*b),Xe(v[0]+c*g,r+y,v[1]+l*g)],[Xe(d[0]-c*g,s+y,d[1]-l*g),Xe(d[0]-c*b,s+a,d[1]-l*b),Xe(d[0]+c*b,s+a,d[1]+l*b),Xe(d[0]+c*g,s+y,d[1]+l*g)]])}function Zo(t,o,e,n,r,s=[],a=n){const h=Gs(e),i=Bo(h);if(h.length<3||Math.abs(i)<.1||r<=n)return;const f=i>0?h:[...h].reverse(),m=s.map(Gs).filter(l=>l.length>=3&&Math.abs(Bo(l))>.05).map(l=>Bo(l)<0?l:[...l].reverse());o.horizontal(f,r,!0,void 0,m),t.horizontal(f,n,!1,void 0,m);const u=n-a,c=(l,p)=>{const d=Bo(l)>0===p?l:[...l].reverse();for(let g=0;g<d.length;g++){const b=d[g],y=d[(g+1)%d.length];Math.hypot(y[0]-b[0],y[1]-b[1])<1e-4||t.quad(Xe(y[0],n,y[1]),Xe(b[0],n,b[1]),Xe(b[0],r,b[1]),Xe(y[0],r,y[1]),0,u)}};c(f,!0);for(const l of m)c(l,!1)}function yp(t,o,e,n,r=[]){const s=Gs(e);if(s.length<3||Math.abs(Bo(s))<.25)return;const a=Ls(s,!0),h=r.map(Gs).filter(i=>i.length>=3&&Math.abs(Bo(i))>.1).map(i=>Ls(i,!1));for(let i=0;i<a.length;i++){const f=a[i],m=a[(i+1)%a.length],u=m[0]-f[0],c=m[1]-f[1],l=Math.hypot(u,c);if(l<.1)continue;const p=c/l,v=-u/l,d=(f[0]+m[0])*.5+p*.06,g=(f[1]+m[1])*.5+v*.06;Vt(o,d,g,u/l,c/l,l+.16,.24,n-.06,n+.14)}if(h.length===0&&bp(a)){const[i,f]=ka(a),m=n+.12,u=n+.72,c=a.map(([p,v])=>[kt(p,i,.34),kt(v,f,.34)]),l=a.map(([p,v])=>{const d=p-i,g=v-f,b=Math.hypot(d,g)||1;return[p+d/b*.14,v+g/b*.14]});for(let p=0;p<a.length;p++){const v=(p+1)%a.length;t.quad(Xe(l[v][0],m,l[v][1]),Xe(l[p][0],m,l[p][1]),Xe(c[p][0],u,c[p][1]),Xe(c[v][0],u,c[v][1]))}t.horizontal(c,u,!0)}else Zo(t,t,a,n+.02,n+.24,h)}function c2(t,o,e,n,r,s,a,h,i,f,m,u=!0){const c=o(t.base.glass),l=o(t.base.timberDark),p=o(t.plaster);Vt(c,e+a*.02,n+h*.02,r,s,f,.04,i+.04,i+m-.04),Vt(l,e+a*.032,n+h*.032,r,s,f+.06,.05,i,i+.05),Vt(l,e+a*.032,n+h*.032,r,s,f+.06,.05,i+m-.05,i+m);for(const v of[-.5,0,.5])Vt(l,e+r*(v*f)+a*.035,n+s*(v*f)+h*.035,r,s,.045,.05,i+.04,i+m-.04);if(Vt(p,e+a*.055,n+h*.055,r,s,f+.14,.11,i-.05,i+.01),u){const v=f*.44;for(const d of[-1,1]){const g=d*(f*.5+v*.5+.03);Vt(l,e+r*g+a*.04,n+s*g+h*.04,r,s,v,.04,i+.02,i+m-.02)}}}function ba(t,o,e,n,r,s,a,h,i,f,m,u,c=.035){Vt(e(t),n+h*(c*.5),r+i*(c*.5),s,a,m+.05,c,f-u*.5-.025,f+u*.5+.025),Vt(e(o),n+h*(c+.012),r+i*(c+.012),s,a,m,.024,f-u*.5,f+u*.5)}function Mo(t,o,e,n,r,s,a=r,h=s){const i=e[0]-o[0],f=e[1]-o[1],m=Math.hypot(i,f);if(m<.16)return;const u=s-.08,c=h-.08;if(u<=r+.05||c<=a+.05)return;const l=Math.min(.06,m*.15),p=i/m,v=f/m,d=[o[0]+p*l,o[1]+v*l],g=[e[0]-p*l,e[1]-v*l],b=Math.max(.02,n-.22);S0(t,d,g,b,r,u,a,c)}function i2(t,o){const e=Gs(t),n=Math.abs(Bo(e));if(e.length<3||n<1)return null;const r=Ls(e,!0),s=r.length,a=[];for(let i=0;i<s;i++){const f=r[(i-1+s)%s],m=r[i],u=r[(i+1)%s],c=m[0]-f[0],l=m[1]-f[1],p=Math.hypot(c,l),v=u[0]-m[0],d=u[1]-m[1],g=Math.hypot(v,d);if(p<1e-4||g<1e-4)return null;const b=-l/p,y=c/p,S=-d/g,k=v/g,z=b+S,w=y+k,x=Math.hypot(z,w);if(x<.001)a.push([m[0]+b*o,m[1]+y*o]);else{const P=z/x,A=w/x,E=P*b+A*y,j=xo(o/Math.max(.35,E),o*.5,o*2.4);a.push([m[0]+P*j,m[1]+A*j])}}if(Bo(a)<Math.max(.25,n*.2))return null;for(const i of a)if(!V0(i[0],i[1],r))return null;return a}function ya(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=i2(o,r)??i2(o,r*.65);if(a){Zo(t,t,a,e,s);return}const h=Ls(Gs(o),!0);for(let i=0;i<h.length;i++){const f=h[i],m=h[(i+1)%h.length],u=m[0]-f[0],c=m[1]-f[1],l=Math.hypot(u,c);if(l<.6)continue;const p=-c/l,v=u/l,d=u/l,g=c/l,b=[f[0]+d*.2+p*r,f[1]+g*.2+v*r],y=[m[0]-d*.2+p*r,m[1]-g*.2+v*r];V0((b[0]+y[0])*.5,(b[1]+y[1])*.5,h)&&S0(t,b,y,.04,e,s)}}function Mp(t,o,e,n,r,s,a,h){const i=Math.hypot(n,r)||1,f=n/i,u=r/i,c=-f,l=a*.5,p=h*.5,v=Xe(o-u*l,s-p,e-c*l),d=Xe(o+u*l,s-p,e+c*l),g=Xe(o+u*l,s+p,e+c*l),b=Xe(o-u*l,s+p,e-c*l);t.quadUV(v,d,g,b,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,h,i,f,m=.024,u,c=.025){const l=Math.hypot(s,a)||1,p=s/l,v=a/l,d=v,g=-p;if(u){const b=Math.max(.014,m-.004);Vt(o(u),n+p*(b*.5+.002),r+v*(b*.5+.002),d,g,i+c*2,b,h-f*.5-c,h+f*.5+c)}Mp(o(t.sign(e)),n+p*m,r+v*m,p,v,h,i,f)}function kp(t,o,e,n,r,s,a){const h=Math.hypot(r,s)||1,i=r/h,f=s/h,m=-f,u=i,c=o(t.base.ironBlack),l=o(t.base.timberDark),p=1.65;for(const v of[-.72,.72]){const d=e+m*v,g=n+u*v;Vt(c,d+i*.2,g+f*.2,m,u,.055,.06,a-.06,a+.44),Vt(c,d-i*.22,g-f*.22,m,u,.055,.06,a-.06,a+.44),Vt(c,d-i*.01,g-f*.01,m,u,.05,.48,a+.41,a+.46),Vt(c,d+i*.02,g+f*.02,m,u,.045,.42,a+.61,a+.65),Vt(c,d+i*.2,g+f*.2,m,u,.045,.045,a+.44,a+.63),Kt(c,e0(d-i*.22,a+.42,g-f*.22),e0(d-i*.31,a+.86,g-f*.31),.022,.018,6)}Vt(c,e,n,m,u,p-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Vt(l,e+i*v,n+f*v,m,u,p,.085,a+.44,a+.475);for(const[v,d]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(l,e+i*v,n+f*v,m,u,p,.045,a+d-.04,a+d+.04)}function l2(t,o,e,n,r,s,a=1.36,h=1.02,i=1.32){const f=o(t.greyBin),m=o(t.base.ironBlack),u=o(t.base.steel),c=At(e,n),l=-s,p=r,v=.1;for(const b of[-a*.38,a*.38])for(const y of[-h*.36,h*.36]){const S=e+r*b+l*y,k=n+s*b+p*y;Vt(m,S,k,r,s,.18,.08,c-.01,c+v*2)}const d=c+v*1.8,g=c+i-.14;Vt(f,e,n,r,s,a,h,d,g,c),Vt(f,e,n,r,s,a+.08,h+.08,g-.08,g+.02,c);for(const b of[-a*.28,0,a*.28])Vt(f,e+r*b,n+s*b,r,s,.06,h+.05,d+.08,g-.08,c);Vt(m,e,n,r,s,a+.04,h+.04,g+.02,g+.12),Vt(m,e,n,r,s,a-.08,h-.14,g+.12,c+i);for(const b of[-1,1])Vt(u,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,g-.24,g-.16)}function zp(t,o,e,n,r,s,a,h,i,f,m){const u=o(t.plaster),c=o(t.base.glass),l=o(t.base.timberDark),p=o(t.base.ironGreen),v=f*.5,d=i+m-v,g=10;for(let y=0;y<g;y++){const S=-v+f*y/g,k=-v+f*(y+1)/g,z=(S+k)*.5,w=Math.sqrt(Math.max(0,v*v-z*z)),x=k-S+.004;Vt(c,e+r*z+a*.02,n+s*z+h*.02,r,s,x,.04,i+.03,d+w);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Vt(u,e+r*z+a*.04,n+s*z+h*.04,r,s,x+.01,.06,d+w,d+A)}Vt(u,e+a*.06,n+h*.06,r,s,f+.2,.12,i-.07,i+.02);for(const y of[-1,1])Vt(l,e+r*(y*(v+.02))+a*.03,n+s*(y*(v+.02))+h*.03,r,s,.05,.05,i,d);const b=.065;for(const y of[-.72,-.36,0,.36,.72]){const S=y*v,k=d+Math.sqrt(Math.max(0,v*v-S*S))-.02;Kt(p,e0(e+r*S+a*b,i+.01,n+s*S+h*b),e0(e+r*S+a*b,k,n+s*S+h*b),.012,.012,6)}for(const y of[i+.35,d])Kt(p,e0(e-r*v+a*b,y,n-s*v+h*b),e0(e+r*v+a*b,y,n+s*v+h*b),.012,.012,6)}function Fa(t,o,e,n,r,s,a,h,i,f,m,u=.22){const c=o(t.plaster),l=o(t.base.glass),p=o(t.base.ironBlack),v=o(t.base.timberDark),d=f*.5,g=Math.min(d,m*u),b=i+m-g,y=10;for(let S=0;S<y;S++){const k=-d+f*S/y,z=-d+f*(S+1)/y,w=(k+z)*.5,x=z-k+.004,P=w/d,A=b+g*Math.sqrt(Math.max(0,1-P*P));Vt(p,e+r*w+a*.018,n+s*w+h*.018,r,s,x,.036,i+.02,A),Vt(l,e+r*w+a*.032,n+s*w+h*.032,r,s,x,.022,i+.05,A-.03);const E=d+.08,j=w/E,I=b+(g+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(c,e+r*w+a*.048,n+s*w+h*.048,r,s,x+.012,.08,A,I)}for(const S of[-1,1])Vt(c,e+r*(S*(d+.045))+a*.042,n+s*(S*(d+.045))+h*.042,r,s,.09,.075,i,b+.02),Vt(v,e+r*(S*(d-.02))+a*.038,n+s*(S*(d-.02))+h*.038,r,s,.036,.035,i+.03,b);Vt(v,e+a*.04,n+h*.04,r,s,.036,.035,i+.03,i+m-.04),Vt(c,e+a*.06,n+h*.06,r,s,f+.2,.12,i-.055,i+.015),Vt(p,e+a*.04,n+h*.04,r,s,f+.14,.04,i-.075,i-.055)}function Sp(t,o){const e=Y2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,h=e.wall*.5,i=e.o[0]-h,f=e.o[1]+h,m=(i+f)*.5,u=(c,l,p,v,d)=>{const g=k0(c[0],c[1]),b=k0(l[0],l[1]),y=At(g[0],g[1]),S=At(b[0],b[1]);S0(p,g,b,v,y-.3,y+d,S-.3,S+d)};u([s,i],[a,i],n,e.wall,e.height),u([s,f],[a,f],n,e.wall,e.height),u([s+h,i-h],[s+h,f+h],n,e.wall,e.height),u([a-h,i-h],[a-h,f+h],n,e.wall,e.height),u([s+h,m],[a-h,m],r,Math.abs(i-f)-e.wall,e.height-.06)}function Pp(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Do.wall.points,h=vs(Do.wall.top),i=.26,f=Math.max(1,Math.round(b1/12)),m=(a[0]-s[0])/b1,u=(a[1]-s[1])/b1,c=Array.from({length:f+1},(k,z)=>{const w=z/f,x=kt(s[0],a[0],w),P=kt(s[1],a[1],w),A=i*.5;return{u:w*b1,g:At(x,P),left:[x+u*A,P-m*A],right:[x-u*A,P+m*A]}}),l=(k,z,w,x,P,A)=>e.quadUV(Xe(k[0],z-.3,k[1]),Xe(x[0],P-.3,x[1]),Xe(x[0],h,x[1]),Xe(k[0],h,k[1]),[w,-.3],[A,-.3],[A,h-P],[w,h-z]);for(let k=0;k<f;k++){const z=c[k],w=c[k+1];l(w.left,w.g,w.u,z.left,z.g,z.u),l(z.right,z.g,z.u,w.right,w.g,w.u)}const p=c[0],v=c[f];l(p.left,p.g,0,p.right,p.g,i),l(v.right,v.g,0,v.left,v.g,i),$0(e,s,a,i+.08,h,h,.09);const d=Math.min(...c.map(k=>k.g))-.3;Mo(o(t.plaster),s,a,i,d,h);const g=ds.ax,b=ds.az,y=-ds.cx,S=-ds.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,w]=io(k,i*.5),P=At(z,w)+.16,A=.24;Vt(e,z+y*.01,w+S*.01,g,b,A+.07,.03,P-.035,P+A+.035),Vt(n,z+y*.022,w+S*.022,g,b,A,.024,P,P+A);for(const E of[.33,.67])Vt(r,z+y*.034,w+S*.034,g,b,A-.02,.014,P+A*E-.01,P+A*E+.01)}}function Ap(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Do.gatehouse.ring,[a,h]=ka(s),i=At(a,h),f=Bs(s),m=i+Do.gatehouse.height;Zo(e,e,s,f-.3,m,[],i),ya(n,s,f-.3,m,.14);const u=Ls(Gs(s),!0);for(let c=0;c<u.length;c++){const l=u[c],p=u[(c+1)%u.length],v=p[0]-l[0],d=p[1]-l[1],g=Math.hypot(v,d),b=d/g,y=-v/g;Vt(r,(l[0]+p[0])*.5+b*.05,(l[1]+p[1])*.5+y*.05,v/g,d/g,g+.16,.16,m-.14,m-.03),$0(e,l,p,.3,m,m,.1)}for(const c of us.windows){const l=s[c.face[0]],p=s[c.face[1]],v=p[0]-l[0],d=p[1]-l[1],g=Math.hypot(v,d),b=v/g,y=d/g;let S=d/g,k=-v/g;const z=kt(l[0],p[0],c.along),w=kt(l[1],p[1],c.along);(z-a)*S+(w-h)*k<0&&(S=-S,k=-k),zp(t,o,z,w,b,y,S,k,i+c.sill,c.width,c.height)}{const c=us.plaque,l=s[c.face[0]],p=s[c.face[1]],v=p[0]-l[0],d=p[1]-l[1],g=Math.hypot(v,d),b=v/g,y=d/g;let S=d/g,k=-v/g;const z=kt(l[0],p[0],c.along),w=kt(l[1],p[1],c.along);(z-a)*S+(w-h)*k<0&&(S=-S,k=-k),ba(t.base.ceramicWhite,t.base.ceramicBlue,o,z,w,b,y,S,k,i+c.y,c.width,c.height)}for(const c of us.wings){const l=c.from,p=c.to,v=At(l[0],l[1]),d=At(p[0],p[1]);S0(e,l,p,c.thickness,v-.3,v+c.heights[0],d-.3,d+c.heights[1],Math.min(v,d)),$0(e,l,p,c.thickness+.06,v+c.heights[0],d+c.heights[1],.07),Mo(n,l,p,c.thickness,v-.3,v+c.heights[0],d-.3,d+c.heights[1])}{const[c,l]=us.plinth.at,[p,v]=us.plinth.face,d=Math.hypot(p,v)||1,g=p/d,b=v/d,y=-b,S=g,k=At(c,l),z=us.plinth.width,w=us.plinth.height,x=us.plinth.depth;Vt(e,c,l,y,S,z,x,k-.3,k+w,k),Vt(n,c,l,y,S,z-.16,x-.16,k-.3,k+w-.06,k),Vt(e,c,l,y,S,z+.08,x+.08,k+w,k+w+.06,k),Un(t,o,"picasso",c+g*(x*.5),l+b*(x*.5),g,b,k+w-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const c=us.pillar,[l,p]=[-111.8,-64.1],[v,d]=c.face,g=Math.hypot(v,d)||1,b=v/g,y=d/g,S=-y,k=b,z=At(l,p)+.22,w=.38,x=1.55;Vt(n,l,p,S,k,w,w,z-.5,z+x,z),Vt(n,l,p,S,k,w+.07,w+.07,z+x,z+x+.055,z);const P=l+b*(w*.5),A=p+y*(w*.5);ba(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,b,y,z+x*.68,w*.72,.22,.018),ba(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,b,y,z+x*.48,w*.66,.13,.018)}{const c=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<c.length;j++){const I=c[j],_=c[j+1],G=At(I[0],I[1]),T=At(_[0],_[1]),R=G+2.05,D=T+2.05;S0(e,I,_,.26,G-.35,R,T-.35,D,Math.min(G,T)),$0(e,I,_,.32,R,D,.07),Mo(n,I,_,.26,G-.35,R,T-.35,D)}const l=us.juanGrisMouth,[p,v]=l.plaque.face,d=-v,g=p,[b,y]=l.plaque.at,S=At(b,y);Un(t,o,"juangris",b+p*.13,y+v*.13,p,v,S+l.plaque.y+.14,l.plaque.width,l.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=l.planter.at,w=At(k,z);Vt(e,k,z,d,g,l.planter.width,l.planter.depth,w-.25,w+l.planter.height,w),Vt(o(t.base.soil),k,z,d,g,l.planter.width-.14,l.planter.depth-.14,w+l.planter.height-.04,w+l.planter.height+.02);const[x,P]=l.cctv.at,A=At(x,P),E=o(t.base.steel);Kt(E,e0(x,A-.2,P),e0(x,A+l.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),x+p*.1,P+v*.1,d,g,.14,.16,A+l.cctv.poleHeight+.48,A+l.cctv.poleHeight+.6)}{const c=o(t.base.ironBlack),l=o(t.base.glass),p=[-108.34,-73.47],v=.918,d=-.397,g=-.397,b=-.918,y=-g,S=-b,k=(K,ft)=>[p[0]+v*K+g*ft,p[1]+d*K+b*ft],z=k(4,4.4),w=k(30.5,4.4),x=At(z[0],z[1]),P=At(w[0],w[1]);S0(e,z,w,.26,x-.7,x+1.25,P-.7,P+1.25,Math.min(x,P)),$0(e,z,w,.32,x+1.25,P+1.25,.06),Mo(n,z,w,.26,x-.7,x+1.25,P-.7,P+1.25);const A=k(17.5,11.05),E=At(A[0],A[1]),j=24,I=8.5,_=7.4;Vt(e,A[0],A[1],v,d,j,I,E-1,E+_,E),Vt(n,A[0],A[1],v,d,j-.32,I-.32,E-1,E+_-.1,E);const G=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),D=k(17.5+j*.5,15.3),W=E+_+.42;for(const[K,ft]of[[G,T],[T,D],[D,R],[R,G]])S0(e,K,ft,.3,E+_-.05,W),$0(e,K,ft,.38,W,W,.07);const C=k(25.2,11.4),N=_+1.35;Vt(e,C[0],C[1],v,d,7.2,7.6,E+_-.2,E+N,E),Vt(e,C[0],C[1],v,d,7.46,7.86,E+N,E+N+.08,E);const V=k(22.6,6.8),B=At(V[0],V[1]);Vt(c,V[0]+y*.03,V[1]+S*.03,v,d,2.35,.08,B-.05,B+2.55),Vt(e,V[0]+y*.08,V[1]+S*.08,v,d,2.65,.14,B+2.55,B+2.75),Vt(c,V[0]+y*.03,V[1]+S*.03,v,d,1.85,.08,B+3.45,B+5.75),Vt(l,V[0]+y*.05,V[1]+S*.05,v,d,1.68,.04,B+3.5,B+5.68),Vt(e,V[0]+y*.34,V[1]+S*.34,v,d,2.25,.68,B+3.28,B+3.45);const F=[V[0]-v*1.05+y*.62,V[1]-d*1.05+S*.62],H=[V[0]+v*1.05+y*.62,V[1]+d*1.05+S*.62];Kt(c,e0(F[0],B+4.42,F[1]),e0(H[0],B+4.42,H[1]),.022,.022,6);for(let K=0;K<=6;K++){const ft=K/6,xt=kt(F[0],H[0],ft),Wt=kt(F[1],H[1],ft);Kt(c,e0(xt,B+3.45,Wt),e0(xt,B+4.42,Wt),.012,.012,5)}for(const K of[10.5,16.5]){const ft=k(K,6.8);Fa(t,o,ft[0],ft[1],v,d,y,S,E+4.15,1.25,1.35,.16)}}}function Ip(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),i=o(t.base.ironBlack),f=o(t.base.steel),m=o(t.base.lifeRing),u=o(t.base.glass),c=o(t.base.painted),l=wo.binYard,p=l.front[0],v=l.front[1],d=l.northEnd[1],g=l.southEnd[1],b=l.roadFace[0],y=l.roadFace[1],S=At((p[0]+v[0])*.5,(p[1]+v[1])*.5),k=S+2.65,z=l.thickness;Zo(s,s,[p,v,d,b,y],S-.3,S+.02,[],S);{const[P,A]=io(-11,-1.6),[E,j]=io(-3,-1.6);S0(i,[P,A],[E,j],.12,S-.02,S+.03)}const x=(P,A,E)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*E/j,P[1]+(A[1]-P[1])*E/j]};{const P=Math.hypot(v[0]-p[0],v[1]-p[1]),A=(v[0]-p[0])/P,E=(v[1]-p[1])/P,j=E,I=-A,_=l.doorway.at-l.doorway.width*.5,G=l.doorway.at+l.doorway.width*.5,T=S+l.doorway.height,R=x(p,v,_),D=x(p,v,G);S0(e,p,R,z,S-.3,k,S-.3,k,S,e,r),S0(e,D,v,z,S-.3,k,S-.3,k,S,e,r),S0(e,R,D,z,T,k,T,k,S,e,r),$0(e,p,v,z+.06,k,k,.07),Mo(n,p,R,z,S-.3,k),Mo(n,D,v,z,S-.3,k),Mo(n,R,D,z,T,k);const W=x(p,v,l.doorway.at);Vt(i,W[0],W[1],A,E,l.doorway.width,.08,S-.05,T);for(const N of[-1,1]){const V=N*(l.doorway.width*.25);Vt(a,W[0]+A*V+j*.03,W[1]+E*V+I*.03,A,E,l.doorway.width*.48,.05,S+.02,T-.02),Vt(f,W[0]+A*(N*.08)+j*.065,W[1]+E*(N*.08)+I*.065,A,E,.025,.035,S+.95,S+1.15)}const C=(N,V)=>{const[B,F]=x(p,v,N);return[B+j*(z*.5),F+I*(z*.5),S+V]};{const[N,V,B]=C(5.5,1.93);Un(t,o,"rubbish",N,V,j,I,B,.72,.92,.026,t.base.steel,.018)}{const[N,V,B]=C(7.6,1.69);Un(t,o,"moto-p",N,V,j,I,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[N,V,B]=C(8.9,1.28);Vt(m,N+j*.09,V+I*.09,A,E,.37,.18,B-.38,B+.38),Vt(u,N+j*.185,V+I*.185,A,E,.16,.02,B+.04,B+.24);const[F,H,K]=C(8.95,2.06);Un(t,o,"extintor",F,H,j,I,K,.26,.34,.022,t.base.ceramicWhite,.008)}for(const N of[6.3,7.35,8.4]){const[V,B]=x(p,v,N),F=At(V,B),H=.76,K=.16,ft=V+j*(z*.5),xt=B+I*(z*.5);Vt(i,ft+j*.009,xt+I*.009,A,E,H,.02,F+.005,F+K),Vt(e,ft+j*.02,xt+I*.02,A,E,H+.16,.032,F+K,F+K+.04);for(const Wt of[-1,1])Vt(e,ft+A*(Wt*(H*.5+.045))+j*.02,xt+E*(Wt*(H*.5+.045))+I*.02,A,E,.09,.032,F-.02,F+K+.04)}{const[N,V,B]=C(3.24,1.97);Vt(c,N+j*.06,V+I*.06,A,E,.3,.12,B-.23,B+.23),Vt(m,N+j*.115,V+I*.115,A,E,.2,.02,B-.15,B+.15)}{const[N,V]=x(p,v,9.1);Vt(e,N+j*(z*.5+.25),V+I*(z*.5+.25),A,E,1,.5,S-.25,S+.45,S),Vt(o(t.base.soil),N+j*(z*.5+.25),V+I*(z*.5+.25),A,E,.86,.36,S+.41,S+.46)}}{const P=Math.min(At(v[0],v[1]),At(d[0],d[1]));S0(e,v,d,z,P-.3,k,P-.3,k,S,e,r),$0(e,v,d,z+.06,k,k,.07),Mo(n,v,d,z,P-.3,k)}{const P=At(p[0],p[1]),A=At(g[0],g[1]);S0(e,p,g,z,P-.3,k,A-.3,k,S,r,e),$0(e,p,g,z+.06,k,k,.07),Mo(n,p,g,z,P-.3,k,A-.3,k)}{const P=b[0]-d[0],A=b[1]-d[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=-I,G=j,T=[d[0]+_*.16,d[1]+G*.16],R=[b[0]+_*.16,b[1]+G*.16];S0(r,T,R,.06,S-.05,Math.min(k,vs(Do.wall.top)),S-.05,Math.min(k,vs(Do.wall.top)),S,r,r);const[D,W]=io(-.75,-.2);ba(t.base.ironBlack,t.base.ceramicWhite,o,D,W,j,I,_,G,S+1.45,.7,.68)}{const P=Math.hypot(y[0]-b[0],y[1]-b[1]),A=(y[0]-b[0])/P,E=(y[1]-b[1])/P,j=E,I=-A,_=Math.min(At(b[0],b[1]),At(y[0],y[1])),G=l.streetDoor,T=Math.max(.02,G.at-G.width*.5),R=Math.min(P-.02,G.at+G.width*.5),D=x(b,y,T),W=x(b,y,R),C=_+G.height;T>.05&&(S0(e,b,D,z,_-.3,k,_-.3,k,S,e,r),Mo(n,b,D,z,_-.3,k)),P-R>.05&&(S0(e,W,y,z,_-.3,k,_-.3,k,S,e,r),Mo(n,W,y,z,_-.3,k)),S0(e,D,W,z,C,k,C,k,S,e,r),$0(e,b,y,z+.06,k,k,.07),Mo(n,D,W,z,C,k);const N=x(b,y,G.at);Vt(i,N[0],N[1],A,E,G.width,.08,_-.05,C),Vt(a,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,E,G.width+.1,.06,_+.02,C+.02);for(let H=-3;H<=3;H++){const K=H*(G.width/7);Vt(h,N[0]+A*K+j*(z*.5+.075),N[1]+E*K+I*(z*.5+.075),A,E,.03,.018,_+.04,C)}const V=[b[0]-A*1.65+j*(z*.5+.09),b[1]-E*1.65+I*(z*.5+.09)],B=[y[0]-A*.35+j*(z*.5+.09),y[1]-E*.35+I*(z*.5+.09)];S0(i,V,B,.14,C+.02,C+.14);for(const H of[-.52,.52])Vt(f,N[0]+A*H+j*(z*.5+.08),N[1]+E*H+I*(z*.5+.08),A,E,.09,.08,C-.04,C+.09);const F=x(b,y,1.9);Vt(c,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,E,.14,.08,_+1.15,_+1.38),Vt(i,F[0]+j*(z*.5+.07),F[1]+I*(z*.5+.07),A,E,.16,.14,_+2.38,_+2.52)}{const P=p,A=[-41.6,30.35],E=At(P[0],P[1]),j=At(A[0],A[1]),I=2.05,_=1.55;S0(e,P,A,.24,E-.3,E+I,j-.3,j+_,Math.min(E,j)),$0(e,P,A,.3,E+I,j+_,.07),Mo(n,P,A,.24,E-.3,E+I,j-.3,j+_);const G=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(G,T),D=G/R,W=T/R,C=-W,N=D,V=o(t.base.pot),B=o(t.base.soil),F=o(t.leaf);F.seed=.65;for(let H=0;H<5;H++){const K=.14+H*.18,ft=kt(P[0],A[0],K)+C*.2,xt=kt(P[1],A[1],K)+N*.2,Tt=At(ft,xt)+1.05+H%2*.26;Vt(V,ft,xt,D,W,.2,.16,Tt-.16,Tt-.04),Vt(V,ft,xt,D,W,.26,.2,Tt-.04,Tt+.06),Vt(B,ft,xt,D,W,.21,.15,Tt+.04,Tt+.08),Vt(F,ft+C*.02,xt+N*.02,D,W,.24,.18,Tt+.07,Tt+.24)}}}function _p(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),i=o(t.greyBin),f=o(t.base.steel),m=o(t.base.timberDark),u=o(t.base.timberBench),c=o(t.base.painted),l=wo.recess.points,p=vs(wo.recess.top);for(let v=0;v+1<l.length;v++){const d=l[v],g=l[v+1],b=At(d[0],d[1]),y=At(g[0],g[1]);S0(e,d,g,wo.recess.thickness,b-.3,p,y-.3,p,Math.min(b,y)),$0(e,d,g,wo.recess.thickness+.06,p,p,.07)}{const v=l[0],d=l[1],g=d[0]-v[0],b=d[1]-v[1],y=Math.hypot(g,b),S=g/y,k=b/y,z=k,w=-S,x=[v[0]+S*.65+z*.34,v[1]+k*.65+w*.34],P=[d[0]-S*.75+z*.34,d[1]-k*.75+w*.34],A=At(x[0],x[1])+.12,E=At(P[0],P[1])+.12,j=.44;S0(e,x,P,.42,A-.3,A+j,E-.3,E+j,Math.min(A,E)),$0(e,x,P,.5,A+j,E+j,.07),Mo(n,x,P,.42,A-.3,A+j,E-.3,E+j);for(const I of[.16,.22]){const _=v[0]+S*.155+z*I,G=v[1]+k*.155+w*I;Kt(c,e0(_,A-.1,G),e0(_,p-.04,G),.02,.02,8)}}{const v=wo.buildings[0],d=v.ring,g=vs(v.top),b=Bs(d),[y,S]=ka(d),k=At(y,S)+.12;Zo(n,n,d,b-.3,g,[],k);const z=Ls(Gs(d),!0),w=z.map(([K,ft])=>{const xt=K-y,Wt=ft-S,Tt=Math.hypot(xt,Wt)||1;return[K+xt/Tt*.18,ft+Wt/Tt*.18]}),x=z.map(([K,ft])=>[kt(K,y,.32),kt(ft,S,.32)]);Zo(r,r,w,g-.06,g+.05);for(let K=0;K<w.length;K++){const ft=(K+1)%w.length;r.quad(Xe(w[ft][0],g+.05,w[ft][1]),Xe(w[K][0],g+.05,w[K][1]),Xe(x[K][0],g+.24,x[K][1]),Xe(x[ft][0],g+.24,x[ft][1]))}r.horizontal(x,g+.24,!0);const P=d[3],A=d[2],E=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(E,j),_=E/I,G=j/I,T=G,R=-_,D=Math.min(At(P[0],P[1]),At(A[0],A[1]))+.12,W=(K,ft,xt,Wt)=>{const Tt=P[0]+_*K,Ct=P[1]+G*K,jt=Math.min(D+xt,g-.16);Vt(a,Tt+T*.02,Ct+R*.02,_,G,ft+.08,.05,D,jt+.04,D),Vt(s,Tt+T*.036,Ct+R*.036,_,G,ft,.04,D+.02,jt,D),Wt&&Vt(a,Tt+T*.058,Ct+R*.058,_,G,.03,.02,D+.02,jt),ba(t.base.ironBlack,t.yellowBin,o,Tt+_*(ft*.26)+T*.055,Ct+G*(ft*.26)+R*.055,_,G,T,R,(D+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=d[0],N=d[1],V=1.15,B=8,F=[.06,.35,.65,.94],H=[];for(const K of F){const ft=[kt(P[0],A[0],K),kt(P[1],A[1],K)],xt=[kt(C[0],N[0],K),kt(C[1],N[1],K)],Wt=[];for(let Tt=0;Tt<=B;Tt++){const Ct=Tt/B,jt=g+.1+Math.sin(Ct*Math.PI)*V;Wt.push(e0(kt(ft[0],xt[0],Ct),jt,kt(ft[1],xt[1],Ct)))}H.push(Wt);for(let Tt=0;Tt<B;Tt++)Kt(h,Wt[Tt],Wt[Tt+1],.018,.018,6)}for(let K=1;K<B;K++)for(let ft=0;ft+1<H.length;ft++)Kt(h,H[ft][K],H[ft+1][K],.01,.01,5)}{const[v,d]=wo.serviceGate.points,g=Math.min(At(v[0],v[1]),At(d[0],d[1]))+.12,b=g+wo.serviceGate.height,y=d[0]-v[0],S=d[1]-v[1],k=Math.hypot(y,S),z=y/k,w=S/k,x=w,P=-z,A=(v[0]+d[0])*.5,E=(v[1]+d[1])*.5;Vt(i,A,E,z,w,k,.08,g-.2,b),Vt(a,A+x*.045,E+P*.045,z,w,.035,.025,g,b),Vt(f,A+x*.045,E+P*.045,z,w,k+.06,.03,b-.05,b+.02)}{const v=wo.buildings[1],d=v.ring,g=vs(v.top),b=Bs(d),[y,S]=ka(d),k=At(y,S)+.12;Zo(n,n,d,b-.3,g,[],k);const z=Ls(Gs(d),!0);for(let D=0;D<z.length;D++)$0(n,z[D],z[(D+1)%z.length],.24,g,g,.06);const w=d[3],x=d[2],P=x[0]-w[0],A=x[1]-w[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=I,G=-j,T=(w[0]+x[0])*.5,R=(w[1]+x[1])*.5;Vt(a,T+_*.02,R+G*.02,j,I,.86,.04,k+.4,g-.25),Vt(i,T+_*.036,R+G*.036,j,I,.78,.03,k+.44,g-.29)}{const[v,d]=wo.slattedGate.points,g=At(v[0],v[1]),b=At(d[0],d[1]),y=wo.slattedGate.height,S=d[0]-v[0],k=d[1]-v[1],z=Math.hypot(S,k),w=S/z,x=k/z,P=x,A=-w;S0(m,v,d,.08,g-.3,g+y,b-.3,b+y);const E=4;for(let I=0;I<=E;I++){const _=I/E,G=kt(v[0],d[0],_),T=kt(v[1],d[1],_),R=kt(g,b,_);Vt(a,G,T,w,x,.09,.14,R-.3,R+y+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(y-.2),G=[v[0]+P*.055,v[1]+A*.055],T=[d[0]+P*.055,d[1]+A*.055];S0(u,G,T,.03,g+_,g+_+.09,b+_,b+_+.09)}}}function Ep(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),i=o(t.base.ironBlack),f=o(t.base.ironGreen),m=o(t.base.steel),u=o(t.base.glass),c=o(t.base.timberDark),l=o(t.breezeBlock),p=Xi.buildings,v=k=>p.find(z=>z.id===k),d=wo.hotelWing.ring,g=vs(wo.hotelWing.top),b=Bs(d);Zo(e,r,d,b-.35,g,[],b),ya(n,d,b-.35,g,.14);{const k=d[2],z=d[1],w=z[0]-k[0],x=z[1]-k[1],P=Math.hypot(w,x),A=w/P,E=x/P,j=-E,I=A;Vt(s,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,E,P+.2,.24,g-.14,g+.08);{const R=[k[0]+A*6+j*.14,k[1]+E*6+I*.14],D=[k[0]+A*27+j*.14,k[1]+E*27+I*.14],W=At(R[0],R[1]),C=At(D[0],D[1]);S0(a,R,D,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),$0(h,R,D,.32,W+.72,C+.72,.05)}const _=Wc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,D]=_.points,W=At(R[0],R[1]),C=At(D[0],D[1]);S0(a,R,D,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),$0(h,R,D,.3,W+_.height,C+_.height,.05)}{const R=Wc.ramp.ring,D=Bs(R),W=D+Wc.ramp.rise,C=R[0],N=R[1],V=R[3],B=4;for(let K=0;K<B;K++){const ft=K/B,xt=(K+1)/B,Wt=kt(D+.16,W,xt),Tt=[kt(C[0],N[0],ft),kt(C[1],N[1],ft)],Ct=[kt(C[0],N[0],xt),kt(C[1],N[1],xt)],jt=[kt(V[0],R[2][0],xt),kt(V[1],R[2][1],xt)],Ot=[kt(V[0],R[2][0],ft),kt(V[1],R[2][1],ft)];Vo(h,[Xe(Tt[0],Wt,Tt[1]),Xe(Ot[0],Wt,Ot[1]),Xe(jt[0],Wt,jt[1]),Xe(Ct[0],Wt,Ct[1])],0,D-.25)}const F=e0(C[0],D+.96,C[1]),H=e0(N[0],W+.96,N[1]);Kt(i,F,H,.02,.02,8),Kt(i,e0(C[0],D+.52,C[1]),e0(N[0],W+.52,N[1]),.014,.014,6);for(let K=0;K<=3;K++){const ft=K/3,xt=kt(C[0],N[0],ft),Wt=kt(C[1],N[1],ft),Tt=kt(D,W,ft);Kt(i,e0(xt,Tt-.1,Wt),e0(xt,Tt+.96,Wt),.018,.018,6)}}const G=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=k[0]+A*R,W=k[1]+E*R,C=g-1.06,N=1.65,V=1.1,B=N*.5,F=V*.5;Vt(e,D+j*.032,W+I*.032,A,E,N+.14,.06,C+F,C+F+.055),Vt(e,D+j*.032,W+I*.032,A,E,N+.14,.06,C-F-.055,C-F);for(const ft of[-1,1])Vt(e,D+A*(ft*(B+.035))+j*.032,W+E*(ft*(B+.035))+I*.032,A,E,.07,.06,C-F,C+F);const H=D+j*.024,K=W+I*.024;l.quadUV(Xe(H-G*B,C-F,K-T*B),Xe(H+G*B,C-F,K+T*B),Xe(H+G*B,C+F,K+T*B),Xe(H-G*B,C+F,K-T*B),[0,0],[N,0],[N,V],[0,V])}{const W=At(-18.6,36.2),C=5.25;Vt(h,-18.6,36.2,A,E,.34,.34,W-.2,W+.18),Kt(f,e0(-18.6,W+.14,36.2),e0(-18.6,W+1.4,36.2),.07,.056,8),Kt(m,e0(-18.6,W+1.38,36.2),e0(-18.6,W+C,36.2),.054,.038,8);const N=e0(-18.6+j*.85,W+C+.24,36.2+I*.85);Kt(m,e0(-18.6,W+C-.06,36.2),N,.024,.018,6),Vt(i,N.x+j*.14,N.z+I*.14,A,E,.22,.36,N.y-.04,N.y+.06),Vt(o(t.base.ceramicWhite),N.x+j*.14,N.z+I*.14,A,E,.16,.26,N.y-.06,N.y-.035)}}const y=v("6465301UF1366N_part2");if(y){const k=y.ring,z=Bs(k),w=vs(3.15);Zo(e,e,k,z-.35,w,[],z),ya(n,k,z-.35,w,.14);const x=Ls(Gs(k),!0),[P,A]=ka(x),E=x.map(([_,G])=>{const T=_-P,R=G-A,D=Math.hypot(T,R)||1;return[_+T/D*.34,G+R/D*.34]});Zo(e,h,E,w-.18,w+.06);const j=k[7],I=k[0];Kt(m,e0(j[0],w+.95,j[1]),e0(I[0],w+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,T=kt(j[0],I[0],G),R=kt(j[1],I[1],G);Kt(m,e0(T,w,R),e0(T,w+.95,R),.016,.016,6)}if(x.length>=4){const _=x[2],G=x[3],T=G[0]-_[0],R=G[1]-_[1],D=Math.hypot(T,R)||1,W=T/D,C=R/D,N=R/D,V=-T/D;{const B=kt(_[0],G[0],.35),F=kt(_[1],G[1],.35),H=At(B,F),K=1.56,ft=2.08;Vt(i,B+N*.018,F+V*.018,W,C,K+.08,.036,H-.05,H+ft+.04),Vt(m,B+N*.032,F+V*.032,W,C,K,.032,H+.01,H+ft-.01);const xt=11;for(let Wt=0;Wt<xt;Wt++){const Tt=kt(-K*.46,K*.46,Wt/(xt-1));Vt(Wt%2===0?o(t.base.painted):m,B+W*Tt+N*.052,F+C*Tt+V*.052,W,C,.045,.016,H+.03,H+ft-.03)}Vt(i,B+N*.058,F+V*.058,W,C,.024,.016,H+.02,H+ft-.02),Vt(i,B+W*.08+N*.068,F+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const B=kt(_[0],G[0],.78),F=kt(_[1],G[1],.78),H=At(B,F),K=.72,ft=.86,xt=H+.52;Vt(i,B+N*.018,F+V*.018,W,C,K+.05,.034,xt-.025,xt+ft+.025);for(let Wt=0;Wt<9;Wt++){const Tt=kt(xt+.05,xt+ft-.05,Wt/8);Vt(m,B+N*.038,F+V*.038,W,C,K-.02,.022,Tt-.018,Tt+.018)}}}{const _=ds.ax,G=ds.az;l2(t,o,-10.1,49.2,_,G,1.38,1.04,1.34),l2(t,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const S=v("6465301UF1366N_part4");if(S){const k=S.ring,z=Bs(k),w=vs(12.8);Zo(e,h,k,z-.4,w,[],z),ya(n,k,z-.4,w,.16);const x=Ls(Gs(k),!0);for(let T=0;T<x.length;T++){const R=x[T],D=x[(T+1)%x.length];S0(e,R,D,.32,w-.05,w+.55),$0(s,R,D,.4,w+.55,w+.55,.08)}const P=(T,R,D,W,C,N)=>{const V=R[0]-T[0],B=R[1]-T[1],F=Math.hypot(V,B),H=V/F,K=B/F,ft=[vs(4.1),vs(6.95),vs(9.8)],xt=(F-1.6)/C;for(const Ct of ft){const jt=(T[0]+R[0])*.5+D*(N*.5),Ot=(T[1]+R[1])*.5+W*(N*.5);Vt(e,jt,Ot,H,K,F-.25,N,Ct-.24,Ct),Vt(h,jt,Ot,H,K,F-.4,N-.08,Ct-.27,Ct-.235);const he=Ct+.09,Gt=Ct+1.04,re=T[0]+H*.3+D*(N-.06),ye=T[1]+K*.3+W*(N-.06),Qt=R[0]-H*.3+D*(N-.06),Ht=R[1]-K*.3+W*(N-.06);Kt(m,e0(re,Gt,ye),e0(Qt,Gt,Ht),.024,.024,6),Kt(m,e0(re,he,ye),e0(Qt,he,Ht),.016,.016,6);const Ae=Math.floor((F-.6)/.28);for(let $t=0;$t<=Ae;$t++){const se=$t/Ae,qe=kt(re,Qt,se),Fe=kt(ye,Ht,se),Re=$t%12===0?.02:.01;Kt(m,e0(qe,Ct,Fe),e0(qe,Gt,Fe),Re,Re,4)}for(let $t=0;$t<=C;$t++){const se=.8+$t*xt,qe=T[0]+H*se+D*(N*.48),Fe=T[1]+K*se+W*(N*.48);if(Vt(e,qe,Fe,H,K,.2,N*.94,Ct,Ct+2.68),Vt(n,qe,Fe,H,K,.05,N*.75,Ct+.06,Ct+2.55),$t<C){const Re=.8+($t+.5)*xt,Zt=T[0]+H*Re,Ut=T[1]+K*Re,st=xt*.74;Vt(h,Zt+D*.018,Ut+W*.018,H,K,xt-.22,.035,Ct,Ct+2.64),Vt(i,Zt+D*.032,Ut+W*.032,H,K,st+.04,.04,Ct+.01,Ct+2.24),Vt(u,Zt+D*.056,Ut+W*.056,H,K,st-.04,.025,Ct+.04,Ct+2.19),Vt(c,Zt+D*.072,Ut+W*.072,H,K,st+.06,.055,Ct+2.18,Ct+2.25),Vt(c,Zt+D*.072,Ut+W*.072,H,K,st+.06,.055,Ct,Ct+.05);for(const yt of[-.5,-.16,.16,.5])Vt(c,Zt+H*(yt*st)+D*.074,Ut+K*(yt*st)+W*.074,H,K,.052,.055,Ct+.04,Ct+2.2)}}}const Wt=(T[0]+R[0])*.5+D*(N*.52),Tt=(T[1]+R[1])*.5+W*(N*.52);Vt(e,Wt,Tt,H,K,F-.15,N+.12,w-.26,w),Vt(h,Wt,Tt,H,K,F-.3,N,w-.29,w-.255)},A=[-20.86,10.89],E=[11.55,48.76],j=Math.hypot(E[0]-A[0],E[1]-A[1]);P(A,E,-37.87/j,(E[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/G,-10.66/G,3,1.35)}}function Gp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),i=o(t.base.timberDark),f=o(t.base.awning);{const[m,u]=xn.tower.centre,c=xn.tower.turn*Math.PI/180,l=Math.cos(c),p=Math.sin(c),v=vs(xn.tower.top),d=At(m,u),g=d-.55,b=2.7*.5,y=2.15*.5,S=(G,T,R)=>[m+G*l-T*p,R,u+G*p+T*l],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([G,T])=>S(G*b,T*b,g)),w=k.map(([G,T])=>S(G*y,T*y,v));for(let G=0;G<4;G++){const T=(G+1)%4;e.quadUV(z[T],z[G],w[G],w[T],[0,g-d],[2.7,g-d],[2.42,v-d],[.28,v-d])}e.quad(w[0],w[3],w[2],w[1]),e.quad(z[0],z[1],z[2],z[3]),Vt(n,m,u,l,p,1.85,1.85,g,v-.12,d),Vt(e,m,u,l,p,2.3,2.3,v-.16,v+.06);const x=v-1.56,P=v-.34,A=((x+P)*.5-g)/(v-g),E=kt(b,y,A),j=[{nx:p,nz:-l,tx:l,tz:p},{nx:l,nz:p,tx:-p,tz:l},{nx:-p,nz:l,tx:-l,tz:-p},{nx:-l,nz:-p,tx:p,tz:-l}];for(const G of j)for(const T of[-.36,0,.36]){const R=m+G.nx*(E+.012)+G.tx*T,D=u+G.nz*(E+.012)+G.tz*T;Vt(s,R+G.nx*.008,D+G.nz*.008,G.tx,G.tz,.13,.036,x,P);for(const W of[-1,1])Vt(e,R+G.tx*(W*.088)+G.nx*.032,D+G.tz*(W*.088)+G.nz*.032,G.tx,G.tz,.048,.075,x-.04,P+.04);Vt(e,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),Vt(e,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,x-.05,x)}const I=v+2.85;Vt(a,m,u,l,p,.24,.24,v+.04,v+.12),Kt(a,e0(m,v+.06,u),e0(m,I,u),.032,.018,8);const _=(G,T,R,D,W)=>{const C=-R,N=T;Kt(a,e0(m-T*D*.4,G,u-R*D*.4),e0(m+T*D*.6,G,u+R*D*.6),.014,.012,6);for(let V=0;V<W;V++){const B=V/(W-1),F=m+T*kt(-D*.38,D*.56,B),H=u+R*kt(-D*.38,D*.56,B),K=kt(.44,.19,B);Kt(a,e0(F-C*K,G,H-N*K),e0(F+C*K,G,H+N*K),.009,.009,5)}};_(v+1.88,l,p,1.35,6),_(v+2.58,-p,l,1.05,5)}{const m=j1.ninetyMiles,u=m.ring,c=vs(m.top),l=Bs(u);Zo(e,e,u,l-.55,c,[],l),ya(n,u,l-.55,c,.14);const p=Ls(Gs(u),!0);for(let G=0;G<p.length;G++){const T=p[G],R=p[(G+1)%p.length];$0(e,T,R,.28,c,c,.08)}const v=u[0],d=u[1],g=d[0]-v[0],b=d[1]-v[1],y=Math.hypot(g,b),S=g/y,k=b/y,[z,w]=ka(u);let x=b/y,P=-g/y;((v[0]+d[0])*.5-z)*x+((v[1]+d[1])*.5-w)*P<0&&(x=-x,P=-P);const A=j1.sign,E=v[0]+S*A.along,j=v[1]+k*A.along;Un(t,o,"90miles",E,j,x,P,c-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<I.length;G++){const T=I[G],R=I[G+1],D=At(T[0],T[1]),W=At(R[0],R[1]),C=_[G];S0(e,T,R,.26,D-.55,D+C,W-.55,W+C,Math.min(D,W)),$0(e,T,R,.32,D+C,W+C,.07),Mo(n,T,R,.26,D-.55,D+C,W-.55,W+C);const N=R[0]-T[0],V=R[1]-T[1],B=Math.hypot(N,V),F=N/B,H=V/B,K=H,ft=-F,xt=(T[0]+R[0])*.5,Wt=(T[1]+R[1])*.5,Tt=(D+W)*.5;if(G===0){Vt(s,xt+K*.132,Wt+ft*.132,F,H,1.42,.045,Tt-.08,Tt+2.1);for(const ye of[-1,1])Vt(h,xt+F*(ye*.33)+K*.15,Wt+H*(ye*.33)+ft*.15,F,H,.62,.036,Tt-.02,Tt+2.04);Vt(e,xt+K*.165,Wt+ft*.165,F,H,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ot=[xt-F*Ct+K*.14,Wt-H*Ct+ft*.14],he=[xt+F*Ct+K*.14,Wt+H*Ct+ft*.14],Gt=[he[0]+K*jt,he[1]+ft*jt],re=[Ot[0]+K*jt,Ot[1]+ft*jt];Vo(f,[Xe(Ot[0],Tt+2.38,Ot[1]),Xe(he[0],Tt+2.38,he[1]),Xe(Gt[0],Tt+2.04,Gt[1]),Xe(re[0],Tt+2.04,re[1])],.055),S0(f,re,Gt,.035,Tt+1.88,Tt+2.04),Kt(s,e0(re[0],Tt+2,re[1]),e0(Gt[0],Tt+2,Gt[1]),.018,.018,6);for(const[ye,Qt]of[[Ot,re],[he,Gt]])Kt(s,e0(ye[0],Tt+2.06,ye[1]),e0(Qt[0],Tt+2,Qt[1]),.014,.014,6),Kt(s,e0(ye[0],Tt+1.72,ye[1]),e0(Qt[0],Tt+2,Qt[1]),.012,.012,6)}else G===1&&(Vt(s,xt+K*.132,Wt+ft*.132,F,H,1.08,.05,Tt-.08,Tt+1.92),Vt(i,xt+K*.15,Wt+ft*.15,F,H,.98,.04,Tt-.02,Tt+1.88))}}{const m=j1.gardenWall,u=m.points;for(let c=0;c+1<u.length;c++){const l=u[c],p=u[c+1],v=At(l[0],l[1]),d=At(p[0],p[1]);S0(e,l,p,m.thickness,v-.45,v+m.height,d-.45,d+m.height,Math.min(v,d)),$0(e,l,p,m.thickness+.06,v+m.height,d+m.height,.07),Mo(n,l,p,m.thickness,v-.45,v+m.height,d-.45,d+m.height)}for(const c of[u[0],u[u.length-1]]){const l=At(c[0],c[1]);Vt(e,c[0],c[1],1,0,.34,.34,l-.45,l+m.height+.12,l),Vt(r,c[0],c[1],1,0,.4,.4,l+m.height+.12,l+m.height+.18)}}}function Tp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),i=o(t.base.ironBlack),f=o(t.base.painted);{const u=xn.eastTerrace,c=u.ring,l=[c[2],c[1],c[0]];for(let D=0;D+1<l.length;D++){const W=l[D],C=l[D+1],N=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(N/5));for(let B=0;B<V;B++){const F=[kt(W[0],C[0],B/V),kt(W[1],C[1],B/V)],H=[kt(W[0],C[0],(B+1)/V),kt(W[1],C[1],(B+1)/V)],K=At(F[0],F[1]),ft=At(H[0],H[1]);S0(e,F,H,u.wallThickness,K-.35,K+u.wallHeight,ft-.35,ft+u.wallHeight,Math.min(K,ft)),$0(r,F,H,u.wallThickness+.08,K+u.wallHeight,ft+u.wallHeight,.07),Mo(n,F,H,u.wallThickness,K-.35,K+u.wallHeight,ft-.35,ft+u.wallHeight)}}const p=Bs(c);Zo(s,s,c,p-.3,p+.14);const v=Xi.buildings.find(D=>D.id==="6465801UF1366N_part3"),d=c[3],g=c[4],y=(At(d[0],d[1])+At(g[0],g[1]))*.5+3.6;if(v){const D=Bs(v.ring);Zo(e,e,v.ring,D-.35,y,[],D),ya(n,v.ring,D-.35,y,.14)}const S=g[0]-d[0],k=g[1]-d[1],z=Math.hypot(S,k),w=S/z,x=k/z,P=-x,A=w,E=1.8,j=.2,I=[d[0]-w*.2,d[1]-x*.2],_=[g[0]+w*.2,g[1]+x*.2],G=[_[0]+P*E,_[1]+A*E],T=[I[0]+P*E,I[1]+A*E];Vo(n,[Xe(I[0],y,I[1]),Xe(T[0],y,T[1]),Xe(G[0],y,G[1]),Xe(_[0],y,_[1])],j);const R=y-j;for(let D=.9;D<=z-.5;D+=2.6){const W=[d[0]+w*D-P*.08,d[1]+x*D-A*.08],C=[d[0]+w*D+P*(E-.14),d[1]+x*D+A*(E-.14)];S0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const m=Fs(34.65,-2.78);{const u=xi.points,c=[u[0],u[1],m],l=xi.thickness,p=(v,d,g,b,y,S,k)=>{const z=At(v[0],v[1])+.12,w=v[0]+b*(l*.5),x=v[1]+y*(l*.5);Vt(i,w+b*.012,x+y*.012,d,g,S+.08,.03,z-.04,z+k+.04),Vt(e,w+b*.04,x+y*.04,d,g,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Vt(e,w+d*(P*(S*.5+.065))+b*.038,x+g*(P*(S*.5+.065))+y*.038,d,g,.09,.07,z-.04,z+k+.06);const A=w+d*(P*S*.25)+b*.025,E=x+g*(P*S*.25)+y*.025;Vt(f,A,E,d,g,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(i,A+b*.018,E+y*.018,d,g,S*.34,.012,z+j,z+I),Vt(f,A+b*.022,E+y*.022,d,g,S*.3,.014,z+j+.025,z+I-.025)}Vt(i,w+b*.044,x+y*.044,d,g,.018,.012,z,z+k)};for(let v=0;v+1<c.length;v++){const d=c[v],g=c[v+1],b=g[0]-d[0],y=g[1]-d[1],S=Math.hypot(b,y),k=b/S,z=y/S,w=z,x=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const E=[kt(d[0],g[0],A/P),kt(d[1],g[1],A/P)],j=[kt(d[0],g[0],(A+1)/P),kt(d[1],g[1],(A+1)/P)],I=At((E[0]+j[0])*.5,(E[1]+j[1])*.5),_=v===1&&A===P-1?2.38:v===1?2.22:2.12,G=I+_,T=Math.min(At(E[0],E[1]),At(j[0],j[1]));S0(e,E,j,l,T-.45,G,T-.45,G,T),$0(e,E,j,l+.08,G,G,.08),Mo(n,E,j,l,T-.45,G);const R=At(E[0],E[1]);Vt(e,E[0]+w*.09,E[1]+x*.09,k,z,.38,l+.2,R-.45,G+.1,R),Vt(e,E[0]+w*.09,E[1]+x*.09,k,z,.44,l+.26,G+.1,G+.16)}if(v===c.length-2){const A=At(g[0],g[1]),E=2.46;Vt(e,g[0]+w*.08,g[1]+x*.08,k,z,.46,l+.24,A-.45,A+E,A),Vt(e,g[0]+w*.08,g[1]+x*.08,k,z,.52,l+.3,A+E,A+E+.08,A);const j=[g[0]-w*4.2,g[1]-x*4.2],I=At(j[0],j[1]);S0(e,g,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),$0(e,g,j,.34,A+2.25,I+2.25,.07),Mo(n,g,j,.28,A-.45,A+2.25,I-.45,I+2.25)}v===1&&(p([kt(d[0],g[0],.72),kt(d[1],g[1],.72)],k,z,w,x,1.62,1.98),p([kt(d[0],g[0],.28),kt(d[1],g[1],.28)],k,z,w,x,1.5,1.88))}}{const u=Fs(35.65,-2.92),c=[m,u,[23.2,98.8],[18.5,99.6],[11.5,102]],l=.78,p=1.38;for(let v=0;v+1<c.length;v++){const d=c[v],g=c[v+1],b=At(d[0],d[1]),y=At(g[0],g[1]),S=Math.min(b,y);S0(a,d,g,.34,b-.4,b+l,y-.4,y+l,S),$0(s,d,g,.4,b+l,y+l,.06);const k=Math.hypot(g[0]-d[0],g[1]-d[1]),z=b+l+.06+p,w=y+l+.06+p,x=b+l+.14,P=y+l+.14;Kt(h,e0(d[0],z,d[1]),e0(g[0],w,g[1]),.022,.022,6),Kt(h,e0(d[0],x,d[1]),e0(g[0],P,g[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=kt(d[0],g[0],I),G=kt(d[1],g[1],I),T=kt(b+l+.04,y+l+.04,I),R=kt(z+.04,w+.04,I);Vt(h,_,G,1,0,.055,.055,T,R)}const E=Math.max(2,Math.floor(k/.15));for(let j=1;j<E;j++){const I=j/E,_=kt(d[0],g[0],I),G=kt(d[1],g[1],I),T=kt(x,P,I),R=kt(z,w,I);Kt(h,e0(_,T,G),e0(_,R,G),.01,.01,4)}}}}function jp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),i=o(t.base.glass),f=o(t.base.timberDark),m=o(t.base.timber),u=o(t.azulejo),c=o(t.base.ironBlack),l=o(t.base.ironGreen),p=o(t.base.steel),v=o(t.base.lawn),d=Xi.buildings;for(const g of d){if(!g.floors||g.floors<=0||!g.ring||g.ring.length<3||vp.has(g.id)||wp.has(g.id))continue;const b=Gs(g.ring);if(b.length<3||Math.abs(Bo(b))<1)continue;const[y,S,k,z]=Yi(b),[w,x]=ka(b),P=w>=-118&&k>=-118,A=w>=-136&&x<=-25;if(!P&&!A||y>44||z<-85||S>106)continue;const E=Bs(b),j=At(w,x),I=g.floors>=5,_=g.id==="6364501UF1366S_part5",G=g.id==="6365201UF1366N_part2",T=g.id==="6265501UF1366N_part4",R=g.id==="6265501UF1366N_part5",D=I?xo(g.floors,5,11)*3.05:T?3.45:g.floors===1?3.25:6.15,W=j+D,C=_||T||R,N=T||R||_||G||I,V=N?e:n;if(Zo(V,I?a:C?V:r,b,E-.45,W,g.holes??[],E),N&&ya(n,b,E-.45,W,.14),I){const B=Ls(b,!0);for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.34,W-.05,W+.7),$0(e,H,K,.4,W+.7,W+.7,.07);const ft=K[0]-H[0],xt=K[1]-H[1],Wt=Math.hypot(ft,xt);if(Wt<4.5)continue;const Tt=ft/Wt,Ct=xt/Wt,jt=xt/Wt,Ot=-ft/Wt,he=Math.min(g.floors,10),Gt=1.25,re=Math.max(2,Math.floor((Wt-1.2)/3.8)),ye=(Wt-1.2)/re;for(let Qt=1;Qt<he;Qt++){const Ht=j+Qt*3.05;Vt(e,(H[0]+K[0])*.5+jt*(Gt*.5),(H[1]+K[1])*.5+Ot*(Gt*.5),Tt,Ct,Wt-.5,Gt,Ht-.2,Ht+.04),Vt(a,(H[0]+K[0])*.5+jt*(Gt*.5),(H[1]+K[1])*.5+Ot*(Gt*.5),Tt,Ct,Wt-.65,Gt-.08,Ht-.23,Ht-.195);const Ae=H[0]+Tt*.45+jt*(Gt-.06),$t=H[1]+Ct*.45+Ot*(Gt-.06),se=K[0]-Tt*.45+jt*(Gt-.06),qe=K[1]-Ct*.45+Ot*(Gt-.06);Kt(p,e0(Ae,Ht+1.04,$t),e0(se,Ht+1.04,qe),.022,.022,5),Kt(p,e0(Ae,Ht+.12,$t),e0(se,Ht+.12,qe),.015,.015,5);const Fe=Math.max(4,Math.floor((Wt-.9)/.55));for(let Re=0;Re<=Fe;Re++){const Zt=Re/Fe,Ut=kt(Ae,se,Zt),st=kt($t,qe,Zt);Kt(p,e0(Ut,Ht+.04,st),e0(Ut,Ht+1.04,st),.011,.011,4)}for(let Re=0;Re<=re;Re++){const Zt=.6+Re*ye;if(Vt(e,H[0]+Tt*Zt+jt*(Gt*.48),H[1]+Ct*Zt+Ot*(Gt*.48),Tt,Ct,.18,Gt*.92,Ht+.04,Ht+2.86),Re<re){const Ut=.6+(Re+.5)*ye,st=H[0]+Tt*Ut,yt=H[1]+Ct*Ut,gt=ye*.72;Vt(a,st+jt*.016,yt+Ot*.016,Tt,Ct,ye-.2,.032,Ht+.04,Ht+2.8),Vt(c,st+jt*.03,yt+Ot*.03,Tt,Ct,gt,.036,Ht+.06,Ht+2.26),Vt(i,st+jt*.052,yt+Ot*.052,Tt,Ct,gt-.08,.024,Ht+.1,Ht+2.22),Vt(f,st+jt*.066,yt+Ot*.066,Tt,Ct,gt+.04,.045,Ht+2.2,Ht+2.27);for(const _t of[-.5,0,.5])Vt(f,st+Tt*(_t*gt)+jt*.066,yt+Ct*(_t*gt)+Ot*.066,Tt,Ct,.05,.045,Ht+.08,Ht+2.22)}}}}}else{const B=Ls(b,!0);if(C)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.28,W-.05,W+.34),$0(e,H,K,.34,W+.34,W+.34,.07)}else yp(r,s,b,W,g.holes??[]);for(let F=0;F<B.length;F++){if(_&&(F===4||F===8||F===19)||G&&(F===0||F===6)||T||R)continue;const H=B[F],K=B[(F+1)%B.length],ft=K[0]-H[0],xt=K[1]-H[1],Wt=Math.hypot(ft,xt);if(Wt<3.6)continue;const Tt=(H[0]+K[0])*.5,Ct=(H[1]+K[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=ft/Wt,Ot=xt/Wt,he=xt/Wt,Gt=-ft/Wt,re=At(Tt,Ct),ye=Math.min(3,Math.max(1,Math.floor((Wt-1.2)/3.4)));for(let Qt=0;Qt<ye;Qt++){const Ht=(Qt+.5)/ye,Ae=kt(H[0],K[0],Ht),$t=kt(H[1],K[1],Ht),se=At(Ae,$t);c2(t,o,Ae,$t,jt,Ot,he,Gt,se+1.05,1.05,1.2,!0),g.floors>=2&&c2(t,o,Ae,$t,jt,Ot,he,Gt,se+3.95,1.05,1.2,!0)}Wt>5&&F===0&&ba(t.base.timberDark,t.base.ceramicWhite,o,H[0]+jt*.75,H[1]+Ot*.75,jt,Ot,he,Gt,re+1.55,.24,.18,.025)}if(T){const F=B[0],H=B[1],K=H[0]-F[0],ft=H[1]-F[1],xt=Math.hypot(K,ft)||1,Wt=K/xt,Tt=ft/xt,Ct=ft/xt,jt=-K/xt;{const Ot=kt(F[0],H[0],.84),he=kt(F[1],H[1],.84),Gt=At(Ot,he),re=1.02,ye=2.08;Vt(c,Ot+Ct*.02,he+jt*.02,Wt,Tt,re+.08,.04,Gt-.05,Gt+ye+.04),Vt(m,Ot+Ct*.036,he+jt*.036,Wt,Tt,re,.04,Gt,Gt+ye);for(const Qt of[-.46,0,.46])Vt(f,Ot+Wt*(Qt*re)+Ct*.056,he+Tt*(Qt*re)+jt*.056,Wt,Tt,.045,.018,Gt+.02,Gt+ye-.02);Vt(p,Ot-Wt*.36+Ct*.068,he-Tt*.36+jt*.068,Wt,Tt,.03,.035,Gt+.98,Gt+1.12),ba(t.base.ironBlack,t.base.ceramicWhite,o,Ot-Wt*.72,he-Tt*.72,Wt,Tt,Ct,jt,Gt+1.56,.22,.16,.02),Vt(c,Ot-Wt*.72+Ct*.08,he-Tt*.72+jt*.08,Wt,Tt,.14,.14,Gt+1.78,Gt+2.04)}{const Ot=kt(F[0],H[0],.48),he=kt(F[1],H[1],.48);Fa(t,o,Ot,he,Wt,Tt,Ct,jt,At(Ot,he)+1.02,1.56,1.16,.16);const Gt=kt(F[0],H[0],.16),re=kt(F[1],H[1],.16);Fa(t,o,Gt,re,Wt,Tt,Ct,jt,At(Gt,re)+1.04,.9,1.08,.24)}{const Ot=kt(F[0],H[0],.52)-Ct*1.4,he=kt(F[1],H[1],.52)-jt*1.4,Gt=2.45;Vt(e,Ot,he,Wt,Tt,3.6,3.2,W-.1,W+Gt,j),Vt(n,Ot,he,Wt,Tt,3.3,2.9,W-.1,W+Gt-.08,j),Vt(e,Ot,he,Wt,Tt,3.74,3.34,W+Gt,W+Gt+.07,j),Fa(t,o,Ot+Ct*1.6,he+jt*1.6,Wt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if(B.length>=8){const Ot=B[7],he=B[0],Gt=he[0]-Ot[0],re=he[1]-Ot[1],ye=Math.hypot(Gt,re)||1,Qt=Gt/ye,Ht=re/ye,Ae=re/ye,$t=-Gt/ye,se=(Ot[0]+he[0])*.5,qe=(Ot[1]+he[1])*.5;Fa(t,o,se,qe,Qt,Ht,Ae,$t,At(se,qe)+1.05,1.15,1.12,.22)}}if(R)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length],ft=K[0]-H[0],xt=K[1]-H[1],Wt=Math.hypot(ft,xt);if(Wt<3)continue;const Tt=ft/Wt,Ct=xt/Wt,jt=xt/Wt,Ot=-ft/Wt;if(jt<.25&&Ot>-.25)continue;const he=(H[0]+K[0])*.5,Gt=(H[1]+K[1])*.5,re=At(he,Gt);Fa(t,o,he,Gt,Tt,Ct,jt,Ot,re+3.85,1.05,1.18,.24)}if(G){const F=va.southGableWall,[H,K]=F.wallStart,[ft,xt]=F.wallEnd,Wt=ft-H,Tt=xt-K,Ct=Math.hypot(Wt,Tt)||1,jt=Wt/Ct,Ot=Tt/Ct,he=Tt/Ct,Gt=-Wt/Ct,re=-he,ye=-Gt,Qt=o(t.base.painted),Ht=F.window,Ae=kt(H,ft,Ht.t),$t=kt(K,xt,Ht.t),se=At(Ae,$t),qe=Ht.width*.5,Fe=se+Ht.sillHeight,Re=se+Ht.springHeight,Zt=Ht.archTopHeight-Ht.springHeight,Ut=10;for(let gt=0;gt<Ut;gt++){const _t=-qe+Ht.width*gt/Ut,Ft=-qe+Ht.width*(gt+1)/Ut,Rt=(_t+Ft)*.5,Nt=Ft-_t+.004,ae=Rt/qe,Jt=Re+Zt*Math.sqrt(Math.max(0,1-ae*ae));Vt(i,Ae+jt*Rt+he*.015,$t+Ot*Rt+Gt*.015,jt,Ot,Nt,.03,Fe+.01,Jt);const ce=qe+.07,oe=Rt/ce,ve=Re+(Zt+.08)*Math.sqrt(Math.max(0,1-oe*oe));Vt(e,Ae+jt*Rt+he*.025,$t+Ot*Rt+Gt*.025,jt,Ot,Nt+.012,.05,Jt,ve)}Vt(e,Ae+he*.045,$t+Gt*.045,jt,Ot,Ht.width+.14,.09,Fe-.05,Fe+.01);const st=Ht.grilleDepth,yt=Re+.04;for(let gt=0;gt<Ht.verticalBars;gt++){const _t=kt(-qe,qe,gt/(Ht.verticalBars-1)),Ft=Ae+jt*_t+he*st,Rt=$t+Ot*_t+Gt*st;Kt(c,e0(Ft,Fe+.01,Rt),e0(Ft,yt,Rt),.01,.01,6)}for(let gt=0;gt<Ht.horizontalBars;gt++){const _t=kt(Fe+.06,yt-.06,gt/(Ht.horizontalBars-1));Kt(c,e0(Ae-jt*(qe+.015)+he*st,_t,$t-Ot*(qe+.015)+Gt*st),e0(Ae+jt*(qe+.015)+he*st,_t,$t+Ot*(qe+.015)+Gt*st),.011,.011,6)}for(const gt of[-1,1])for(const _t of[Fe+.12,yt-.1]){const Ft=Ae+jt*(gt*qe),Rt=$t+Ot*(gt*qe);Kt(c,e0(Ft,_t,Rt),e0(Ft+he*st,_t,Rt+Gt*st),.009,.009,5)}{const gt=kt(H,ft,.91),_t=kt(K,xt,.91),Ft=At(gt,_t),Rt=Ft+.44,Nt=Ft+1.04;Vt(Qt,gt+he*.011,_t+Gt*.011,jt,Ot,.44,.022,Rt-.01,Nt+.01),Vt(c,gt+he*.014,_t+Gt*.014,jt,Ot,.38,.024,Rt+.025,Nt-.025),Vt(Qt,gt+he*.018,_t+Gt*.018,jt,Ot,.35,.028,Rt+.038,Nt-.038),Vt(p,gt-jt*.12+he*.033,_t-Ot*.12+Gt*.033,jt,Ot,.03,.01,(Rt+Nt)*.5-.028,(Rt+Nt)*.5+.028)}{const gt=F.downpipe,_t=kt(H,ft,gt.t)+he*gt.offsetFromWall,Ft=kt(K,xt,gt.t)+Gt*gt.offsetFromWall,Rt=At(_t,Ft);Kt(Qt,e0(_t,Rt+gt.bottomHeight,Ft),e0(_t,Rt+gt.topHeight,Ft),gt.radius,gt.radius,10),Kt(Qt,e0(_t,Rt+gt.topHeight-.1,Ft),e0(_t,Rt+gt.topHeight+.02,Ft),gt.radius*1.15,gt.radius*1.55,10);for(const Nt of[.14,.52,.88]){const ae=Rt+kt(gt.bottomHeight,gt.topHeight,Nt);Kt(Qt,e0(_t,ae-.015,Ft),e0(_t,ae+.015,Ft),gt.radius*1.18,gt.radius*1.18,10)}}for(let _t=0;_t<6;_t++){const Ft=[kt(H,ft,_t/6)+he*.015,kt(K,xt,_t/6)+Gt*.015],Rt=[kt(H,ft,(_t+1)/6)+he*.015,kt(K,xt,(_t+1)/6)+Gt*.015],Nt=At(Ft[0],Ft[1]),ae=At(Rt[0],Rt[1]);S0(h,Ft,Rt,.03,Nt-.06,Nt+.14,ae-.06,ae+.14,Math.min(Nt,ae))}{const gt=[H+re*.14,K+ye*.14],_t=[ft+re*.14,xt+ye*.14];$0(e,gt,_t,.34,W+.06,W+.06,.14);const Ft=Math.floor((Ct-.6)/.22);for(let Rt=0;Rt<=Ft;Rt++){const Nt=.04+.92*(Rt/Math.max(1,Ft)),ae=kt(H,ft,Nt),Jt=kt(K,xt,Nt);Kt(s,e0(ae+re*.24,W+.14,Jt+ye*.24),e0(ae+re*.95,W+.34,Jt+ye*.95),.085,.08,6)}}{const gt=kt(H,ft,.56)+re*1.15,_t=kt(K,xt,.56)+ye*1.15,Ft=W-.05,Rt=W+1.08;Vt(e,gt,_t,jt,Ot,1.18,.64,Ft,Rt,j),Vt(n,gt,_t,jt,Ot,.9,.36,Ft,Rt-.08,j),Vt(e,gt,_t,jt,Ot,1.24,.7,Rt-.08,Rt+.04,j);const Nt=Rt+.04,ae=Nt+.36,Jt=.44,ce=.52;Vt(c,gt,_t,jt,Ot,Jt*.62,ce*.78,Nt,Nt+.22);const oe=6;for(let ve=0;ve<oe;ve++){const de=ve/oe,Be=(ve+1)/oe,we=(de+Be)*.5,te=Jt*(1-we*.85),We=kt(Nt,ae,de),o0=kt(Nt,ae,Be)+.015;for(const Je of[-1,1]){const v0=Je*(te*.5);Vt(s,gt+jt*v0,_t+Ot*v0,jt,Ot,.075,ce,We,o0)}}Kt(s,e0(gt-re*(ce*.52),ae+.02,_t-ye*(ce*.52)),e0(gt+re*(ce*.52),ae+.02,_t+ye*(ce*.52)),.055,.055,6)}{const gt=k0(136.15,-1.9),_t=k0(139.55,-1.9),Ft=k0(136.15,-4.1),Rt=k0(139.55,-4.1),Nt=.44,ae=At(gt[0],gt[1]),Jt=At(_t[0],_t[1]),ce=At(Ft[0],Ft[1]);S0(e,gt,_t,.28,ae-.35,ae+Nt,Jt-.35,Jt+Nt,Math.min(ae,Jt)),$0(e,gt,_t,.34,ae+Nt,Jt+Nt,.055),Mo(n,gt,_t,.28,ae-.35,ae+Nt,Jt-.35,Jt+Nt),S0(e,gt,Ft,.28,ae-.35,ae+Nt,ce-.35,ce+Nt,Math.min(ae,ce)),$0(e,gt,Ft,.34,ae+Nt,ce+Nt,.055),Mo(n,gt,Ft,.28,ae-.35,ae+Nt,ce-.35,ce+Nt);const oe=Math.min(ae,Jt,ce)+Nt-.04;Zo(v,v,[gt,_t,Rt,Ft],oe-.35,oe);const[ve,de]=va.junctionLantern.at,Be=At(ve,de);Vt(e,ve,de,jt,Ot,.54,.54,Be-.3,Be+Nt+.02,Be),Vt(l,ve,de,jt,Ot,.28,.28,Be+Nt+.01,Be+Nt+.06);for(const we of[-.1,.1])for(const te of[-.1,.1]){const We=ve+jt*we-Ot*te,o0=de+Ot*we+jt*te;Kt(p,e0(We,Be+Nt+.05,o0),e0(We,Be+Nt+.085,o0),.013,.013,6)}}}}}{const g=[-62.95,53.61],b=[-49.77,45.71],y=b[0]-g[0],S=b[1]-g[1],k=Math.hypot(y,S),z=y/k,w=S/k,x=w,P=-z,A=kt(g[0],b[0],.72),E=kt(g[1],b[1],.72),j=At(A,E),I=2.6,_=.55,G=j+2.05,T=.98;for(const Gt of[-1,1]){const re=A+z*(Gt*(T+.24))+x*(_*.5),ye=E+w*(Gt*(T+.24))+P*(_*.5);Vt(e,re,ye,z,w,.48,_,j-.3,j+3.2,j)}const R=10;for(let Gt=0;Gt<R;Gt++){const re=kt(-T,T,Gt/R),ye=kt(-T,T,(Gt+1)/R),Qt=(re+ye)*.5,Ht=G+Math.sqrt(Math.max(0,T*T-Qt*Qt));Vt(e,A+z*Qt+x*(_*.5),E+w*Qt+P*(_*.5),z,w,ye-re+.02,_,Ht,j+3.2,j)}Vt(e,A+x*(_*.52),E+P*(_*.52),z,w,I+.14,_+.1,j+3.18,j+3.3,j),Vt(i,A+x*.06,E+P*.06,z,w,1.72,.05,j+.04,j+2.38),Vt(f,A+x*.09,E+P*.09,z,w,.07,.06,j+.04,j+2.38),Vt(f,A+x*.09,E+P*.09,z,w,1.8,.06,j+2.36,j+2.44);for(const Gt of[-1,1])Vt(f,A+z*(Gt*.88)+x*.09,E+w*(Gt*.88)+P*.09,z,w,.07,.06,j+.04,j+2.38);const D=kt(g[0],b[0],.48),W=kt(g[1],b[1],.48),C=At(D,W);Un(t,o,"oficinas-board",D,W,x,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Gt,re,ye,Qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ht=kt(g[0],b[0],Gt),Ae=kt(g[1],b[1],Gt),$t=At(Ht,Ae);Vt(i,Ht+x*.03,Ae+P*.03,z,w,re-.14,.04,$t+ye+.06,$t+Qt-.06),Vt(f,Ht+x*.05,Ae+P*.05,z,w,re,.06,$t+Qt-.08,$t+Qt),Vt(f,Ht+x*.05,Ae+P*.05,z,w,re,.06,$t+ye,$t+ye+.08);for(const se of[-1,1])Vt(f,Ht+z*(se*(re*.5-.04))+x*.05,Ae+w*(se*(re*.5-.04))+P*.05,z,w,.08,.06,$t+ye,$t+Qt);Vt(e,Ht+x*.16,Ae+P*.16,z,w,re+.36,.26,$t+Qt+.04,$t+Qt+.16,$t)}const N=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-N[0],F=V[1]-N[1],H=Math.hypot(B,F),K=B/H,ft=F/H,xt=ft,Wt=-K,Tt=kt(N[0],V[0],.5),Ct=kt(N[1],V[1],.5),jt=At(Tt,Ct);Vt(i,Tt+xt*.04,Ct+Wt*.04,K,ft,1.45,.05,jt+.05,jt+2.25),Vt(f,Tt+xt*.06,Ct+Wt*.06,K,ft,1.55,.06,jt+2.22,jt+2.3),Vt(f,Tt+xt*.06,Ct+Wt*.06,K,ft,.07,.06,jt+.05,jt+2.25),Un(t,o,"comunidad",Tt,Ct,xt,Wt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ot=-47.6,he=35.8;kp(t,o,Ot,he,-.45,-.89,At(Ot,he)+.04)}{const g=cn.frame.origin,b=cn.frame.toward,y=c0(g,[b[0]-g[0],b[1]-g[1]]),S=(I,_)=>pt(y,I,-_),k=y.ax,z=y.az,w=.62,x=1.05,P=cn.wall.thickness,A=cn.wall.pierWidth,E=(I,_)=>{const[G,T]=S(I,_),R=At(G,T);Vt(n,G,T,k,z,A,A,R-.28,R+x,R),Vt(n,G,T,k,z,A+.06,A+.06,R+x,R+x+.05)},j=(I,_,G,T,R,D)=>{const W=S(I,_),C=S(G,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const N=At(W[0],W[1]),V=At(C[0],C[1]);S0(n,W,C,D,N-.28,N+R,V-.28,V+R,Math.min(N,V)),$0(n,W,C,D+.05,N+R,V+R,.05)};for(const I of cn.patios){const _=I.kind==="verge",G=_?cn.wall.vergeHeight:w,T=_?cn.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[D,W]=R;D-I.s0>.35&&j(I.s0,I.oFront,D-A*.4,I.oFront,G,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,G,T),E(D,I.oFront),E(W,I.oFront);const C=S(D+A*.45,I.oFront),N=S(W-A*.45,I.oFront),V=Math.min(At(C[0],C[1]),At(N[0],N[1]));if(Math.hypot(N[0]-C[0],N[1]-C[1])>.3){S0(f,C,N,.045,V+.22,V+.29),S0(f,C,N,.045,V+.78,V+.85);const F=7;for(let H=0;H<F;H++){const K=(H+.5)/F,ft=kt(C[0],N[0],K),xt=kt(C[1],N[1],K);Vt(m,ft,xt,k,z,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,G,T);if(_||(E(I.s0,I.oFront),E(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,w+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,w+.25,P),I.bench&&R){const D=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(D,I.oFront-.55),N=At(W,C);Vt(n,W,C,k,z,1.15,.42,N-.22,N+.46,N),Vt(u,W,C,k,z,1.18,.44,N+.46,N+.5)}}}}function Dp(t,o){const e=o(xp());Pp(t,o,e),Sp(t,o),Ap(t,o,e),Ip(t,o,e),_p(t,o,e),Ep(t,o,e),Gp(t,o,e),Tp(t,o,e),jp(t,o,e)}const Nh=()=>Ue({key:"e1-clay",surface:O2+`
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
}`});function An(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function nc(t,o,e,n,r,s,a,h,i){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function ma(t,o,e,n,r,s,a,h,i,f){const m=a1(o,e,r);m[0]*f[0]+m[1]*f[1]+m[2]*f[2]>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function Z0(t,o,e,n){const[r,s,a,h]=o,f=(s[2]-r[2])*(h[0]-r[0])-(s[0]-r[0])*(h[2]-r[2])>=0?[r,s,a,h]:[r,h,a,s],m=Math.min(f[0][1],f[1][1],f[2][1],f[3][1]),u=n!==void 0?Math.min(n,m-.02):void 0;Vo(t,f,Math.max(.02,e),u)}function qi(t,o,e,n,r,s,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[i,f,m,u,c,l]=h>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],p=a1(i,f,m),v=t.vertex(i,p,u[0],u[1]),d=t.vertex(f,p,c[0],c[1]),g=t.vertex(m,p,l[0],l[1]);t.tri(v,d,g)}function zr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+t.length-1)%t.length],f=s(h),m=s(i);if(f!==m){const u=h[o]-i[o],c=Math.abs(u)>1e-12?(e-i[o])/u:0,l=o===0?1:0,p=[0,0];p[o]=e,p[l]=i[l]+c*(h[l]-i[l]),r.push(p)}f&&r.push(h)}return r}function _o(t,o,e,n,r=[],s=(a,h)=>[a,h]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],h=a(o);if(h.length<3)return;const i=r.map(a).filter(v=>v.length>=3),f=[...h,...i.flat()],m=Kn.triangulateShape(h.map(([v,d])=>new W0(v,d)),i.map(v=>v.map(([d,g])=>new W0(d,g)))),[u,c]=Yi(h),l=Math.floor(u/e)*e,p=Math.floor(c/e)*e;for(const[v,d,g]of m){const b=[f[v],f[d],f[g]],y=Math.min(b[0][0],b[1][0],b[2][0]),S=Math.max(b[0][0],b[1][0],b[2][0]),k=Math.min(b[0][1],b[1][1],b[2][1]),z=Math.max(b[0][1],b[1][1],b[2][1]),w=Math.floor((y-l)/e),x=Math.floor((S-l)/e),P=Math.floor((k-p)/e),A=Math.floor((z-p)/e);for(let E=w;E<=x;E++){const j=l+E*e,I=j+e;let _=zr(b,0,j,!0);if(_=zr(_,0,I,!1),!(_.length<3))for(let G=P;G<=A;G++){const T=p+G*e,R=T+e;let D=zr(_,1,T,!0);if(D=zr(D,1,R,!1),D.length<3)continue;const W=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=s(D[0][0],D[0][1]);for(let N=1;N+1<D.length;N++){const V=D[N],B=D[N+1],F=[V[0],n(V[0],V[1]),V[1]],H=[B[0],n(B[0],B[1]),B[1]];qi(t,W,F,H,C,s(V[0],V[1]),s(B[0],B[1]))}}}}}function Eo(t,o,e,n,r,s,a,h,i,f){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),u=Math.max(1,Math.ceil(Math.abs(s-r)/h));for(let c=0;c<m;c++){const l=kt(e,n,c/m),p=kt(e,n,(c+1)/m);for(let v=0;v<u;v++){const d=kt(r,s,v/u),g=kt(r,s,(v+1)/u),[b,y]=pt(o,l,d),[S,k]=pt(o,l,g),[z,w]=pt(o,p,g),[x,P]=pt(o,p,d),A=[b,i(b,y),y],E=[S,i(S,k),k],j=[z,i(z,w),w],I=[x,i(x,P),P],_=f?f(l,d,b,y):[l,d],G=f?f(l,g,S,k):[l,g],T=f?f(p,g,z,w):[p,g],R=f?f(p,d,x,P):[p,d];nc(t,A,E,j,I,_,G,T,R)}}}function K1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const h=t[a],i=t[(a+1)%t.length],f=Math.hypot(i[0]-h[0],i[1]-h[1]);if(f<1e-5)continue;const m=Math.max(1,Math.ceil(f/o));for(let u=0;u<m;u++){const c=u/m;n.push({p:[kt(h[0],i[0],c),kt(h[1],i[1],c)],s:s+f*c})}s+=f}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function kc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],h=t[o?(r+1)%e:Math.min(e-1,r+1)];let i=a[0]-s[0],f=a[1]-s[1];const m=Math.hypot(i,f);m>1e-6&&(i/=m,f/=m);let u=h[0]-a[0],c=h[1]-a[1];const l=Math.hypot(u,c);l>1e-6&&(u/=l,c/=l);let p=m>1e-6&&l>1e-6?i+u:l>1e-6?u:i,v=m>1e-6&&l>1e-6?f+c:l>1e-6?c:f;const d=Math.hypot(p,v)||1;p/=d,v/=d;const g=-v,b=p;let y=1;if(m>1e-6&&l>1e-6){const S=-f,k=i,z=g*S+b*k;y=z>.35?xo(1/z,1,1.4):1.4}n.push({nx:g,nz:b,scale:y})}return n}function h2(t,o,e,n,r,s,a,h=0,i){const f=K1(o,r,!1);if(f.length<2)return;const m=kc(f.map(l=>l.p),!1),u=[];for(let l=0;l<=s;l++)u.push(kt(-e,n,l/s));const c=f.map((l,p)=>{const v=m[p];return u.map(d=>{const g=l.p[0]+v.nx*d*v.scale,b=l.p[1]+v.nz*d*v.scale;return[g,a(g,b),b]})});for(let l=0;l+1<c.length;l++){const p=f[l].s,v=f[l+1].s;for(let d=0;d<s;d++){const g=u[d],b=u[d+1];nc(t,c[l][d],c[l][d+1],c[l+1][d+1],c[l+1][d],[p,g],[p,b],[v,b],[v,g])}if(h>0){const d=i??t,g=c[l][0],b=c[l+1][0],y=m[l],S=[-y.nx,0,-y.nz];ma(d,[g[0],g[1]-h,g[2]],[b[0],b[1]-h,b[2]],b,g,[p,0],[v,0],[v,h],[p,h],S);const k=c[l][s],z=c[l+1][s],w=[y.nx,0,y.nz];ma(d,[k[0],k[1]-h,k[2]],[z[0],z[1]-h,z[2]],z,k,[p,0],[v,0],[v,h],[p,h],w)}}}function Vh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:h})=>{const i=Math.max(h,a+.04);return[[r[0],a,r[1]],[r[0],i,r[1]],[s[0],i,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let h=0;h<4;h++){const i=(h+1)%4;t.quad(s[h],s[i],a[i],a[h])}}}function Ms(t,o,e,n,r,s,a,h=.85){const i=K1(o,h,a);if(i.length<(a?3:2))return;const f=i.map(l=>l.p),m=kc(f,a),u=e*.5,c=f.map((l,p)=>{const v=m[p],d=v.nx*u*v.scale,g=v.nz*u*v.scale,b=[l[0]-d,l[1]-g],y=[l[0]+d,l[1]+g],S=s(b[0],b[1]),k=s(y[0],y[1]),z=Math.min(S,k)-r,w=Math.max(Math.max(S,k)+n,z+.04);return{left:b,right:y,base:z,top:w}});a?Vh(t,c):Sa(t,c)}function d2(t,o,e,n,r,s){for(let a=0;a<s;a++){const h=a/s*Math.PI*2,i=(a+1)/s*Math.PI*2,f=Math.cos(h),m=Math.sin(h),u=Math.cos(i),c=Math.sin(i);for(let l=0;l+1<r.length;l++){const[p,v]=r[l],[d,g]=r[l+1];if(Math.hypot(d-p,g-v)<1e-5)continue;const b=[o+p*f,e+v,n+p*m],y=[o+d*f,e+g,n+d*m],S=[o+d*u,e+g,n+d*c],k=[o+p*u,e+v,n+p*c];if(p<1e-5&&d>1e-5){const z=a1(b,S,y),w=t.vertex(b,z,0,v),x=t.vertex(S,z,i*d,g),P=t.vertex(y,z,h*d,g);t.tri(w,x,P)}else if(d<1e-5&&p>1e-5){const z=a1(b,y,k),w=t.vertex(b,z,h*p,v),x=t.vertex(y,z,0,g),P=t.vertex(k,z,i*p,v);t.tri(w,x,P)}else t.quadUV(b,y,S,k,[h*p,v],[h*d,g],[i*d,g],[i*p,v])}}}function f2(t,o,e,n,r,s){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),i=t.vertexCount;for(let f=0;f<s;f++){const m=f/s*Math.PI*2,u=o+Math.cos(m)*r,c=n+Math.sin(m)*r;t.vertex([u,e,c],a,u,c)}for(let f=0;f<s;f++){const m=(f+1)%s;t.tri(h,i+m,i+f)}}function Wo(t){const o=L2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ni(t,o){const e=Bo(t)<0,n=kc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Rs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Bo(s)<0,h=K1(s,e,!0),i=h.length;for(let f=0;f<i;f++){const m=h[f].p,u=h[(f+1)%i].p,c=u[0]-m[0],l=u[1]-m[1],p=Math.hypot(c,l);if(p<1e-5)continue;const v=a?1:-1,d=[-l/p*v,0,c/p*v],g=n(m[0],m[1]),b=n(u[0],u[1]),y=h[f].s,S=f+1<i?h[f+1].s:y+p;ma(t,[m[0],g-r,m[1]],[u[0],b-r,u[1]],[u[0],b,u[1]],[m[0],g,m[1]],[y,0],[S,0],[S,r],[y,r],d)}}function qp(t,o,e){if(V0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],h=e[(s+1)%r];n=Math.min(n,Yn(t,o,a[0],a[1],h[0],h[1]))}return n}function Wp(t){const[o,e]=gn(t,0),n=Xn.cx,r=Xn.cz;for(let s=0;s+1<Bn.length;s++){const[a,h]=Bn[s],[i,f]=Bn[s+1],m=i-a,u=f-h,c=n*u-r*m;if(Math.abs(c)<1e-9)continue;const l=((a-o)*u-(h-e)*m)/c,p=((a-o)*r-(h-e)*n)/c;if(p>=-1e-4&&p<=1+1e-4)return l}return 8}function Lp(t,o,e){const n=Nh(),r=H1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?H1:ln.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),i=o(t.concrete),f=o(t.base.lawn),m=y=>y<=134.58?-.95:y<=135.8?kt(-.95,-2.18,Os(134.58,135.8,y)):y<=140.1?-2.18:kt(-2.18,-2.02,Os(140.1,140.5,y)),u=y=>y<=134?.95:y<=135.8?kt(.95,2.02,Os(134,135.8,y)):y<=140.1?2.02:kt(2.02,1.9,Os(140.1,140.5,y)),c=y=>kt(0,.006,Os(123,124.2,y)),l=(y,S,k=0)=>{const[z,w]=k0(y,S);return[z,At(z,w)+k,w]},p=[],v=(y,S,k)=>{const z=Math.max(1,Math.ceil((S-y)/k));for(let w=0;w<z;w++)p.push(kt(y,S,w/z))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),p.push(140.5);for(let y=0;y+1<p.length;y++){const S=p[y],k=p[y+1],z=m(S),w=u(S),x=m(k),P=u(k),A=c(S),E=c(k),j=[z,z*.5,0,w*.5,w],I=[x,x*.5,0,P*.5,P];for(let D=0;D<4;D++)An(s,l(S,j[D],A),l(S,j[D+1],A),l(k,I[D+1],E),l(k,I[D],E));const _=l(S,z,A),G=l(k,x,E),T=l(S,w,A),R=l(k,P,E);s.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=c(140.5),k=l(140.5,m(140.5),S),z=l(140.5,u(140.5),S);s.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const d=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const y of d)for(let S=0;S<y.segs;S++){const k=kt(y.o0,y.o1,S/y.segs),z=kt(y.o0,y.o1,(S+1)/y.segs);Z0(a,[l(y.s0,k,.011),l(y.s0,z,.011),l(y.s1,z,.011),l(y.s1,k,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const y of g){const S=y.ls*.5,k=y.lo*.5;Z0(h,[l(y.s-S,y.o-k,.012),l(y.s-S,y.o+k,.012),l(y.s+S,y.o+k,.012),l(y.s+S,y.o-k,.012)],.03);const z=S-.035,w=k-.035,x=y.kind==="concrete"?i:h,P=y.kind==="concrete"?.015:.014;Z0(x,[l(y.s-z,y.o-w,P),l(y.s-z,y.o+w,P),l(y.s+z,y.o+w,P),l(y.s+z,y.o-w,P)],.025)}const b=(y,S,k,z,w,x)=>{for(let P=0;P<w;P++){const A=kt(y,S,P/w),E=kt(y,S,(P+1)/w);for(let j=0;j<x;j++){const I=kt(k,z,j/x),_=kt(k,z,(j+1)/x);An(f,l(A,I,.004),l(A,_,.004),l(E,_,.004),l(E,I,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),i=o(t.base.lawn),f=o(t.plaster);h2(s,Bn,.95,.95,1,2,(b,y)=>At(b,y)+.003,.45,f);for(const b of f3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const y=b.foot,S=b.toward,k=c0(y,[S[0]-y[0],S[1]-y[1]]),z=0,w=b.risers,[x,P]=pt(k,z,0),[A,E]=pt(k,b.end,0),j=At(x,P),I=At(A,E),_=Math.max(.05,I-j),G=Math.min(j,I)-.25,T=-.95,R=b.across[1],D=(F,H,K)=>{const[ft,xt]=pt(k,F,H);return[ft,K,xt]};if(w[0]>z+.02){const F=j+.006;Z0(s,[D(z,T,F),D(z,R,F),D(w[0],R,F),D(w[0],T,F)],.032,F-.032),Z0(a,[D(z,T,F-.032),D(z,R,F-.032),D(w[0],R,F-.032),D(w[0],T,F-.032)],.1,G)}w.forEach((F,H)=>{const K=H+1<w.length?w[H+1]:b.end,[ft,xt]=pt(k,K,(T+R)*.5),Wt=j+_*(H+1)/w.length+.008,Tt=H+1===w.length?I+.008:Math.max(Wt,At(ft,xt)+.008),Ct=Tt-.032;Z0(a,[D(F,T,Ct),D(F,R,Ct),D(K,R,Ct),D(K,T,Ct)],.1,G);const jt=Math.min(F+.085,K);Z0(h,[D(F,T,Tt),D(F,R,Tt),D(jt,R,Tt),D(jt,T,Tt)],.032,Ct),K>jt+.005&&Z0(s,[D(jt,T,Tt),D(jt,R,Tt),D(K,R,Tt),D(K,T,Tt)],.032,Ct)});const W=R,C=.95,N=8,V=Math.max(.1,b.end-z),B=F=>{const H=xo((F-z)/V,0,1),[K,ft]=pt(k,F,(W+C)*.5),xt=kt(j,I,H);return H<=.001||H>=.999?xt+.006:Math.max(xt,At(K,ft))+.008};for(let F=0;F<N;F++){const H=kt(z,b.end,F/N),K=kt(z,b.end,(F+1)/N),ft=B(H),xt=B(K);Z0(s,[D(H,W,ft),D(H,C,ft),D(K,C,xt),D(K,W,xt)],.038),Z0(a,[D(H,W,ft-.038),D(H,C,ft-.038),D(K,C,xt-.038),D(K,W,xt-.038)],.1,G)}}const{offset:m,thickness:u,coping:c,below:l}=T1.wall,p=T1.lawnBelowPath;for(const[b,y]of T1.spans){const S=Math.max(2,Math.ceil((y-b)/1)),k=Array.from({length:S+1},(z,w)=>{const x=kt(b,y,w/S),P=Wp(x),A=gn(x,P),E=gn(x,m),j=gn(x,m+u),I=gn(x,Math.max(m+u+.3,P-.95)),_=At(A[0],A[1])-p,G=At(E[0],E[1]),T=Math.min(G,_)-l,R=Math.max(_,G+.08)+c;return{outer:E,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Sa(f,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const w=k[z],x=k[z+1],P=[(w.inner[0]+w.edge[0])*.5,(w.inner[1]+w.edge[1])*.5],A=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];An(i,[w.inner[0],w.lawnY,w.inner[1]],[P[0],w.lawnY,P[1]],[A[0],x.lawnY,A[1]],[x.inner[0],x.lawnY,x.inner[1]]),An(i,[P[0],w.lawnY,P[1]],[w.edge[0],w.lawnY,w.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[A[0],x.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const w=K1([z.inner,z.edge],1,!1).map(P=>P.p),x=kc(w,!1);Sa(f,w.map((P,A)=>{const E=x[A].nx*.09,j=x[A].nz*.09,I=Math.min(At(P[0],P[1]),z.lawnY)-l;return{left:[P[0]-E,P[1]-j],right:[P[0]+E,P[1]+j],base:I,top:Math.max(z.lawnY+c,I+.08)}}))}}const v=Wo("picasso-west-lawn-strip");_o(i,v,1.5,(b,y)=>At(b,y)+.04),Ms(f,v,.12,.06,.45,At,!0,1);const d=Wo("picasso-west-brick-path"),g=o(t.base.terracotta);_o(g,d,1.5,(b,y)=>At(b,y)+.012),Rs(g,d,1.5,(b,y)=>At(b,y)+.012,.45);{const b=[d[1],d[2],d[3]],y=o(t.concrete),S=o(t.base.pot);Ms(y,b,.18,.018,.22,At,!1,.8);const k=.09,z=.11,w=.094;for(let x=0;x+1<b.length;x++){const P=b[x],A=b[x+1],E=Math.hypot(A[0]-P[0],A[1]-P[1]);if(E<.05)continue;const j=c0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(E/z));for(let _=0;_<I;_++){const G=(_+.5)*(E/I)-w*.5,T=G+w,R=(D,W)=>{const[C,N]=pt(j,D,W);return[C,At(C,N)+.03,N]};Z0(S,[R(G,-k),R(G,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),i=o(t.concrete),f=o(t.plaster),m=o(t.base.soil),u=o(t.base.lawn),c=o(t.base.terracotta);_o(s,Qa,2,(E,j)=>At(E,j)),Rs(s,Qa,2,(E,j)=>At(E,j),.45),_o(s,t1,2,(E,j)=>At(E,j)-.002),Rs(s,t1,2,(E,j)=>At(E,j)-.002,.45);const l=(E,j)=>At(E,j)+.016,p=.11;for(const[E,j]of[[2,74],[79,97.5]]){Eo(a,Xn,E,j,2.95-p*.5,2.95+p*.5,1.2,.2,l);const I=Math.round((j-E)/2.5);for(let _=0;_<=I;_++){const G=_===I?j:E+_*2.5;Eo(a,Xn,G-p*.5,G+p*.5,2.95-4.8,2.95,.2,1.2,l)}}const[v,d]=Do.centreRow.points,g=Math.hypot(d[0]-v[0],d[1]-v[1]),b=c0(v,[d[0]-v[0],d[1]-v[1]]),y=r.map(([E,j])=>xe(b,E,j)[0]),S=(E,j)=>y.some(I=>Math.abs(E-I)<j),k=Math.ceil(g/1);for(let E=0;E<k;E++){const j=kt(0,g,E/k),I=kt(0,g,(E+1)/k);S((j+I)*.5,.65)||Eo(a,b,j,I,-.06,.06,1,.2,l)}const z=Math.floor(g/2.5);for(let E=0;E<=z;E++){const j=Math.min(g,E*2.5);S(j,.85)||(Eo(a,b,j-p*.5,j+p*.5,-4.8,0,.2,1.2,l),Eo(a,b,j-p*.5,j+p*.5,0,4.8,.2,1.2,l))}const[w,x]=Do.southRow.points,P=c0(w,[x[0]-w[0],x[1]-w[1]]),A=[0,3.2,6.4,8.9,11.4,14];Eo(a,P,0,14,2.2-p*.5,2.2+p*.5,1,.2,l);for(const E of A)Eo(a,P,E-p*.5,E+p*.5,-2.5,2.2,.2,1.2,l);for(const[E,j]of[[0,3.2],[3.2,6.4]]){const I=(E+j)*.5,_=-.25,G=.68;Eo(h,P,I-G,I+G,_-G,_+G,G,G,l);const T=(C,N)=>At(C,N)+.02,R=.09;Eo(a,P,I-G-R,I+G+R,_-G-R,_-G,G,.1,T),Eo(a,P,I-G-R,I+G+R,_+G,_+G+R,G,.1,T),Eo(a,P,I-G-R,I-G,_-G,_+G,.1,G,T),Eo(a,P,I+G,I+G+R,_-G,_+G,.1,G,T);const D=(C,N)=>{const[V,B]=pt(P,I-C,_+N);return[V,T(V,B),B]},W=(C,N,V,B)=>{An(a,D(C,V),D(N,V),D(N,B),D(C,B))};{const F=D(-.1,.34);for(let H=0;H<8;H++){const K=H/8*Math.PI*2,ft=(H+1)/8*Math.PI*2,xt=D(-.1+Math.cos(K)*.075,.34+Math.sin(K)*.075),Wt=D(-.1+Math.cos(ft)*.075,.34+Math.sin(ft)*.075);qi(a,F,xt,Wt,[F[0],F[2]],[xt[0],xt[2]],[Wt[0],Wt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),An(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),W(.26,.4,-.34,-.265);{const F=115*Math.PI/180,H=348*Math.PI/180,K=12;for(let ft=0;ft<K;ft++){const xt=kt(F,H,ft/K),Wt=kt(F,H,(ft+1)/K),Tt=Math.cos(xt),Ct=Math.sin(xt),jt=Math.cos(Wt),Ot=Math.sin(Wt);An(a,D(-.1+Tt*.14,-.17+Ct*.14),D(-.1+Tt*.22,-.17+Ct*.22),D(-.1+jt*.22,-.17+Ot*.22),D(-.1+jt*.14,-.17+Ot*.14))}}}{const G=V=>-.32*Math.sin(xo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[B,F]=pt(P,V,1.95),H=At(B,F)+.008,K=2.38+G(V),ft=Math.max(K+.92,3.28),[xt,Wt]=pt(P,V,K),[Tt,Ct]=pt(P,V,ft),jt=Math.max(At(xt,Wt)+.28,At(Tt,Ct)+.16);return{yFoot:H,yTop:jt}},R=T(2.452),D=T(3.948),W=Math.min(R.yFoot,D.yFoot)-.14,C=(V,B,F,H)=>{const[K,ft]=pt(P,V,B);return[K,kt(H.yFoot,H.yTop,F),ft]},N=4;for(let V=0;V<N;V++){const B=V/N,F=(V+1)/N,H=kt(1.95,3.25,B),K=kt(1.95,3.25,F);Z0(i,[C(2.452,H,B,R),C(2.452,K,F,R),C(3.948,K,F,D),C(3.948,H,B,D)],.14,W)}}{const[E,j]=wo.binYard.front,I=c0(E,[j[0]-E[0],j[1]-E[1]]);Eo(a,I,5.2,7.3,-2.35,-2.25,1,.1,l),Eo(a,I,7.25,7.35,-2.75,-1.9,.1,.5,l)}{const j=K2,_=j-.24,[G,T]=Xr,R=Array.from({length:36},(N,V)=>{const B=V/36*Math.PI*2,F=Math.cos(B),H=Math.sin(B),K=[G+F*j,T+H*j],ft=[G+F*_,T+H*_],xt=At(K[0],K[1]),Wt=At(ft[0],ft[1]);return{left:K,right:ft,base:Math.min(xt,Wt)-.12,top:Math.max(xt,Wt)+.18}});Vh(f,R);const D=3,W=(N,V)=>{const B=V/36*Math.PI*2,F=G+Math.cos(B)*N,H=T+Math.sin(B)*N;return[F,At(F,H)+.14,H]},C=[G,At(G,T)+.14,T];for(let N=0;N<36;N++){const V=(N+1)%36,B=(_+.02)/D,F=W(B,N),H=W(B,V);qi(m,C,H,F,[G,T],[H[0],H[2]],[F[0],F[2]]);for(let K=1;K<D;K++){const ft=(_+.02)*K/D,xt=(_+.02)*(K+1)/D;An(m,W(ft,N),W(xt,N),W(xt,V),W(ft,V))}}}for(const[E,j]of r){const I={ox:E,oz:j,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,G=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];Ms(f,G,.12,.16,.1,At,!0,.5);const T=.4,R=At(E,j)+.13,D=(W,C)=>{const[N,V]=pt(I,W,C);return[N,R,V]};Z0(m,[D(-T,-T),D(-T,T),D(T,T),D(T,-T)],.14)}{const E=Wo("picasso-gatehouse-island"),j=Wo("picasso-gatehouse-lawn");_o(c,E,1.5,(_,G)=>At(_,G)+.15),Ms(f,E,.18,.165,.12,At,!0,.8),_o(u,j,1.2,(_,G)=>At(_,G)+.195),Ms(f,j,.14,.215,.08,At,!0,.8);const I=Wo("picasso-entry-planter");_o(m,I,1,(_,G)=>At(_,G)+.22),Ms(f,I,.18,.25,.12,At,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),i=o(t.base.soil),f=o(t.gravel),m=o(t.base.coping),u=o(t.base.poolTile),[c,l]=Do.southRow.points,p=c0(c,[l[0]-c[0],l[1]-c[1]]),v=[-p.cx,0,-p.cz],d=-1.2,g=2.45,b=3.95,y=13.4,S=G=>{const T=xo((G-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=G=>{const T=2.38+S(G),R=T+.44,D=Math.max(R+.48,3.28),[W,C]=pt(p,G,T),[N,V]=pt(p,G,R),[B,F]=pt(p,G,D),H=At(W,C),K=Math.max(H+.28,At(B,F)+.16),ft=(H+K)*.5;return{c1:T,c2:R,c3:D,x1:W,z1:C,x2:N,z2:V,x3:B,z3:F,y0:H,y1:ft,y2:K}},z=[[d,g,8],[b,y,20]];for(const[G,T,R]of z){for(let D=0;D<R;D++){const W=kt(G,T,D/R),C=kt(G,T,(D+1)/R),N=k(W),V=k(C);ma(s,[N.x1,N.y0-.02,N.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[N.x1,N.y1-.025,N.z1],[W,0],[C,0],[C,.154],[W,.154],v);const[B,F]=pt(p,W,N.c1-.02),[H,K]=pt(p,C,V.c1-.02);Z0(a,[[B,N.y1,F],[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[H,V.y1,K]],.032),ma(s,[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[N.x2,N.y2-.025,N.z2],[W,0],[C,0],[C,.154],[W,.154],v);const[ft,xt]=pt(p,W,N.c2-.02),[Wt,Tt]=pt(p,C,V.c2-.02);Z0(a,[[ft,N.y2,xt],[N.x3,N.y2,N.z3],[V.x3,V.y2,V.z3],[Wt,V.y2,Tt]],.035)}for(const[D,W]of[[G,G+.06],[T-.06,T]]){const C=k(D),N=k(W),V=Math.min(C.y0,N.y0)-.14,B=(F,H,K)=>{const[ft,xt]=pt(p,F,H);return[ft,K,xt]};Z0(h,[B(D,C.c1+.004,C.y1-.025),B(D,C.c2+.004,C.y1-.025),B(W,N.c2+.004,N.y1-.025),B(W,N.c1+.004,N.y1-.025)],.12,V),Z0(h,[B(D,C.c2+.004,C.y2-.025),B(D,C.c3,C.y2-.025),B(W,N.c3,N.y2-.025),B(W,N.c2+.004,N.y2-.025)],.14,V)}}const w=ss.parterre.corners,x=Wo("picasso-formal-garden-courtyard"),[P]=xe(p,Ys[0][0],Ys[0][1]),[A]=xe(p,Ys[1][0],Ys[1][1]),E=[pt(p,P,3.25),pt(p,A,3.25),x[1],x[0],x[10],x[9],Ys[3],Ys[4]],j=(G,T)=>{const[R,D]=xe(p,G,T),W=At(G,T);if(R>=d-.5&&R<=y+.5&&D<5.65){const C=k(xo(R,d,y)),N=Math.max(.02,C.y2-At(C.x3,C.z3));return W+kt(N,.02,Os(3.25,5.65,D))}return W+.02};_o(a,E,1.8,j),Rs(a,E,1.8,j,.45),_o(a,x,1.8,(G,T)=>At(G,T)+.02,[w]),Rs(a,x,1.8,(G,T)=>At(G,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ms(h,I,.2,.24,.12,At,!0,.7),_o(i,ni(I,.08),1,(G,T)=>At(G,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ms(h,_,.2,.24,.12,At,!0,.7),_o(i,ni(_,.08),1,(G,T)=>At(G,T)+.18),Ms(h,w,ss.parterre.kerb.width,ss.parterre.kerb.height,.14,At,!0,.9),_o(f,ni(w,ss.parterre.kerb.width*.45),1.5,(G,T)=>At(G,T)+.04);{const{centre:G,outerRadius:T,rimHeight:R,tierHeight:D}=ss.parterre.fountain,[W,C]=G,N=At(W,C)+.04,V=T-.2,B=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];d2(m,W,N,C,B,32),f2(u,W,N+R-.08,C,V-.01,32),d2(m,W,N,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),f2(u,W,N+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),i=o(t.base.junctionStone),f=o(t.base.ironBlack),m=o(t.castIronGrate),u=o(t.base.terracotta),c=[Hr[0],...Or];h2(s,c,3.2,3.2,1.5,4,At,.45),Eo(s,ds,0,24,-12,-3,2,2.25,(y,S)=>At(y,S)-.005,(y,S,k,z)=>[k,z]);const l=Wo("picasso-hotel-apron");_o(s,l,2,(y,S)=>At(y,S)-.004),Rs(s,l,2,(y,S)=>At(y,S)-.004,.45);const p=Wo("picasso-beach-road-forecourt");_o(s,p,2,(y,S)=>At(y,S)-.004),Rs(s,p,2,(y,S)=>At(y,S)-.004,.45);{const y=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[w]=U1(k,z),[x,P]=io(xo(w,24,68),7.2);return Math.min(At(k,z),At(x,P)+.08)-.007};_o(s,y,1.5,S),Rs(s,y,1.5,S,.55)}const v=Wo("picasso-service-pavement");_o(a,v,1.2,(y,S)=>At(y,S)+.12),Rs(a,v,1.2,(y,S)=>At(y,S)+.12,.48);const d=[v[0],v[14],v[13],v[12]];Ms(i,d,.14,.125,.45,At,!1,.8);{const y=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let w=0;w+1<y.length;w++){const[x,P,A,E]=y[w],[j,I,_,G]=y[w+1],T=Math.max(2,Math.ceil((j-x)/1.4));for(let R=0;R<T;R++){const D=R/T,W=(R+1)/T,C=kt(x,j,D),N=kt(x,j,W),V=kt(P,I,D),B=kt(P,I,W),F=kt(A,_,D),H=kt(A,_,W),K=At(...io(C,V))+kt(E,G,D),ft=At(...io(N,B))+kt(E,G,W),[xt,Wt]=io(C,V),[Tt,Ct]=io(N,B),[jt,Ot]=io(C,F),[he,Gt]=io(N,H);w===0&&R===0&&S.push([xt,Wt]),S.push([Tt,Ct]),Z0(a,[[jt,K,Ot],[xt,K,Wt],[Tt,ft,Ct],[he,ft,Gt]],.52)}}Ms(i,S,.14,.09,.48,At,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let w=0;w+1<k.length;w++){const x=k[w],P=k[w+1],A=Math.hypot(P[0]-x[0],P[1]-x[1]);if(A<.05)continue;const E=c0(x,[P[0]-x[0],P[1]-x[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=kt(0,A,I/j),G=kt(0,A,(I+1)/j),[T,R]=pt(E,_,-.78),[D,W]=pt(E,G,-.78),[C,N]=pt(E,_,.3),[V,B]=pt(E,G,.3),F=At(T,R)+.06,H=At(D,W)+.06;I===0&&z.push([T,R]),z.push([D,W]),Z0(a,[[C,F,N],[T,F,R],[D,H,W],[V,H,B]],.52)}}Ms(i,z,.14,.07,.48,At,!1,.8)}{const y=wo.binStoreDetails.street.ramp,S=.13,k=S+y.width,z=4,w=(x,P,A)=>{const[E,j]=io(x,P);return[E,At(E,j)+A,j]};for(let x=0;x<z;x++){const P=kt(y.to,y.from,x/z),A=kt(y.to,y.from,(x+1)/z),E=kt(.01,y.rise,x/z),j=kt(.01,y.rise,(x+1)/z);Z0(a,[w(P,k,E),w(P,S,E),w(A,S,j),w(A,k,j)],.14)}Z0(a,[w(0,k,y.rise),w(0,S,y.rise),w(1.55,S,y.rise),w(1.55,k,y.rise)],.14)}const g=Wo("picasso-beach-lane-concrete");_o(a,g,1.6,(y,S)=>At(y,S)-.008),Rs(a,g,1.6,(y,S)=>At(y,S)-.008,.45),Eo(h,Ua,0,$a,-1.7,1.7,1,.85,(y,S)=>At(y,S)+.004,(y,S)=>[y,-S]);{const y=$a-.55,S=Math.ceil(y/1),k=(z,w,x)=>{const[P,A]=Fs(z,w);return[P,At(P,A)+x,A]};for(let z=0;z<S;z++){const w=kt(0,y,z/S),x=kt(0,y,(z+1)/S);Z0(a,[k(w,-1.65,.12),k(w,-2.95,.12),k(x,-2.95,.12),k(x,-1.65,.12)],.48)}Ms(i,[Fs(0,-1.65),Fs(y,-1.65)],.14,.125,.45,At,!1,1)}const b=(y,S,k,z)=>{const w=k*.5,x=z*.5,P=S-w,A=S+w,E=y-x,j=y+x,I=(H,K)=>At(...Fs(H,K)),[_,G,T,R]=[I(E,P),I(E,A),I(j,P),I(j,A)],D=(H,K,ft)=>{const[xt,Wt]=Fs(H,K),Tt=(K-P)/(A-P);return[xt,kt(kt(_,G,Tt),kt(T,R,Tt),(H-E)/(j-E))+ft,Wt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(f,[D(E,A,.008),D(E,P,.008),D(j,P,.008),D(j,A,.008)],.045),Z0(f,[D(E,A,.015),D(E,P,.015),D(E+W,P,.015),D(E+W,A,.015)],.04),Z0(f,[D(j-W,A,.015),D(j-W,P,.015),D(j,P,.015),D(j,A,.015)],.04),Z0(f,[D(E,P+W,.015),D(E,P,.015),D(j,P,.015),D(j,P+W,.015)],.04),Z0(f,[D(E,A,.015),D(E,A-W,.015),D(j,A-W,.015),D(j,A,.015)],.04);const N=P+W,V=A-W,B=E+W,F=j-W;for(let H=0;H<C;H++){const K=kt(N,V,H/C),ft=kt(N,V,(H+1)/C),xt=H/C*k,Wt=(H+1)/C*k;nc(m,D(B,K,.016),D(B,ft,.016),D(F,ft,.016),D(F,K,.016),[xt,0],[Wt,0],[Wt,.5],[xt,.5])}};b(16,0,3.3,.38);{const[y,S]=xn.mouth.grate.centre,[k,z]=xe(Ua,y,S);b(k,-z,xn.mouth.grate.length,xn.mouth.grate.width)}Eo(u,Ua,34.95,$a,-5.5,6.5,.55,.85,(y,S)=>At(y,S)-.02,(y,S,k,z)=>[k,z]),Eo(u,Ua,$a,40,-5.5,6.5,.85,.85,(y,S)=>At(y,S)+.003,(y,S,k,z)=>[k,z]),Rs(u,[Fs(34.95,5.5),Fs(34.95,-6.5),Fs(40,-6.5),Fs(40,5.5)],1.5,(y,S)=>At(y,S)-.02,.45)}{const s=o(e),a=[Hr[0],...Or],h=[k0(123,0),k0(140.5,0)],i=Wo("picasso-service-pavement"),f=[Qa,t1,Ys,Wo("picasso-formal-garden-courtyard"),i,Wo("picasso-hotel-apron"),Wo("picasso-beach-road-forecourt"),Wo("picasso-beach-lane-concrete"),Wo("picasso-west-lawn-strip"),Wo("picasso-west-brick-path")],m=(S,k)=>{let z=Math.min(Math.max(0,ws(S,k,a)-3.2),Math.max(0,ws(S,k,Bn)-1),Math.max(0,ws(S,k,O1)-3),Math.max(0,ws(S,k,h)-2.2));if(z>0){for(const T of f)if(z=Math.min(z,qp(S,k,T)),z===0)break}const w=Os(-112,-118,S)*Os(-32,-38,k),x=kt(.1,.12,w);let P=z<=4?.35:kt(.35,x,Os(4,8,z)),A=At(S,k);const[E,j]=U1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=E>=20&&E<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=io(xo(E,20,74),7.5);A=Math.min(A,At(T,R))}let G=A-P;return k>=100&&S>=10?G=Math.min(G,-2.65):k>=102.5&&S>=-60&&(G=Math.min(G,-2.05)),G},u=k0(123,-6),c=k0(123,3),l=Math.max(-75,k0(123,0)[0]+18),p=[u,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Co.z0],[Co.x1,Co.z0],[Co.x1,Co.z1],[-84,Co.z1],[-84,34],c];_o(s,p,2,m,[i]);const v=(S,k,z)=>{const w=K1(S,k,!1),x=(P,A,E,j,I,_,G,T,R)=>{const D=Math.max(I,G),W=Math.max(_,T),C=Math.min(I,G)-.04,N=Math.min(_,T)-.04,B=I+_>=G+T?R:[-R[0],0,-R[2]];ma(s,[P[0],C,P[1]],[A[0],N,A[1]],[A[0],W,A[1]],[P[0],D,P[1]],[E,C],[j,N],[j,W],[E,D],B)};for(let P=0;P+1<w.length;P++){const A=w[P].p,E=w[P+1].p,j=w[P].s,I=w[P+1].s,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G);if(T<1e-5)continue;const R=[-G/T,0,_/T],D=m(A[0],A[1]),W=m(E[0],E[1]),C=z(A[0],A[1]),N=z(E[0],E[1]),V=D-C,B=W-N;if(V*B<-1e-6){const F=-V/(B-V),H=[kt(A[0],E[0],F),kt(A[1],E[1],F)],K=kt(j,I,F),ft=kt(D,W,F);x(A,H,j,K,D,ft,C,ft,R),x(H,E,K,I,ft,W,ft,N,R)}else x(A,E,j,I,D,W,C,N,R)}};v([[-145,-35],[-118,-35],u],1,()=>0),v([c,[-84,34],[-84,Co.z1],[l,Co.z1]],1,()=>0);const d=-.27-.014,g=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=g.map(S=>k0(123,S)),y=S=>S<=-5?kt(0,d,xo(S+6,0,1)):S>=2?kt(d,0,xo(S-2,0,1)):d;for(let S=0;S+1<g.length;S++){const k=g[S],z=g[S+1],w=b[S],x=b[S+1],P=x[0]-w[0],A=x[1]-w[1],E=Math.hypot(P,A);if(E<1e-5)continue;const j=[-A/E,0,P/E],I=m(w[0],w[1]),_=m(x[0],x[1]),G=y(k),T=y(z),R=I-G,D=_-T,W=(C,N,V,B,F,H,K,ft)=>{const xt=Math.max(F,K),Wt=Math.max(H,ft),Tt=Math.min(F,K)-.04,Ct=Math.min(H,ft)-.04,jt=F+H>=K+ft?j:[-j[0],0,-j[2]];ma(s,[C[0],Tt,C[1]],[N[0],Ct,N[1]],[N[0],Wt,N[1]],[C[0],xt,C[1]],[V,Tt],[B,Ct],[B,Wt],[V,xt],jt)};if(R*D<-1e-6){const C=-R/(D-R),N=[kt(w[0],x[0],C),kt(w[1],x[1],C)],V=kt(k,z,C),B=kt(I,_,C);W(w,N,k,V,I,B,G,B),W(N,x,V,z,B,_,B,T)}else W(w,x,k,z,I,_,G,T)}}{const s=o(t.sea),a=-120,h=220,i=106,f=330,m=-2.6,u=1.2,c=12,l=8;for(let p=0;p<c;p++){const v=kt(a,h,p/c),d=kt(a,h,(p+1)/c);for(let g=0;g<l;g++){const b=kt(i,f,g/l),y=kt(i,f,(g+1)/l),S=kt(m,u,g/l),k=kt(m,u,(g+1)/l);nc(s,[v,S,b],[d,S,b],[d,k,y],[v,k,y],[v,b],[d,b],[d,y],[v,y])}}}}const go=`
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
`;function Rp(t){if(typeof document>"u")return Ue({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new Q1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ue({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function Cp(t){const o=new Map,e=A=>{let E=o.get(A);return E||(E=Rp(A),o.set(A,E)),E},n=Ue({key:"x3-asphalt",surface:go+`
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
}`}),r=Ue({key:"x3-stripe",surface:go+`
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
}`}),s=Ue({key:"x3-blue-paint",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Ue({key:"x3-concrete",surface:go+`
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
}`}),h=Ue({key:"x3-lane-concrete",surface:go+`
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
}`}),i=Ue({key:"x3-azulejo",surface:go+`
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
}`}),f=Ue({key:"x3-gravel",surface:go+`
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
}`}),m=Ue({key:"x3-bin-dado",surface:go+`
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
}`}),u=Ue({key:"x3-plaster",surface:go+`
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
}`}),c=Ue({key:"x3-sandstone",surface:go+`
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
}`}),l=Ue({key:"x3-red-stripe",surface:go+`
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
}`}),p=Ue({key:"x3-blue-bollard",surface:go+`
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
}`}),v=Ue({key:"x3-car-paint",surface:go+`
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
}`}),d=Ue({key:"x3-car-glass",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),g=Ue({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=Ue({key:"x3-yellow-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),y=Ue({key:"x3-green-igloo",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=Ue({key:"x3-grey-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=Ue({key:"x3-maroon-metal",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=Ue({key:"x3-foliage",params:{side:jo},translucency:!0,surface:go+`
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
}`}),w=Ue({key:"x3-sea",surface:`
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
}`}),x=Ue({key:"x3-breeze-block",surface:go+`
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
}`}),P=Ue({key:"x3-cast-grate",surface:go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:h,azulejo:i,gravel:f,binDado:m,plaster:u,sandstone:c,redStripe:l,blueBollard:p,carPaint:v,carGlass:d,tyre:g,yellowBin:b,greenIgloo:y,greyBin:S,maroonMetal:k,leaf:z,sea:w,breezeBlock:x,castIronGrate:P,sign:e}}const It=(t,o,e)=>new at(t,o,e);function Fp(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,h]=e[s],[i,f]=e[s+1],m=i-a,u=f-h,c=m*m+u*u,l=c>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-h)*u)/c)):0,p=a+m*l,v=h+u*l,d=(t-p)*(t-p)+(o-v)*(o-v);d<r&&(r=d,n=[p,v])}return n}function ai(t,o){const[e,n]=Fp(t,o,Bn);return At(e,n)-.03}function Y0(t,o,e,n,r,s,a,h,i,f,m){const u=-r,c=n,l=(p,v,d)=>[o+n*p+u*d,v,e+r*p+c*d];t.quad(l(s,f,i),l(a,f,i),l(a,m,i),l(s,m,i)),t.quad(l(a,f,h),l(s,f,h),l(s,m,h),l(a,m,h)),t.quad(l(a,f,i),l(a,f,h),l(a,m,h),l(a,m,i)),t.quad(l(s,f,h),l(s,f,i),l(s,m,i),l(s,m,h)),t.quad(l(s,m,i),l(a,m,i),l(a,m,h),l(s,m,h)),t.quad(l(s,f,h),l(a,f,h),l(a,f,i),l(s,f,i))}function as(t,o,e){const[n,r,s,a]=o,[h,i,f,m]=e;t.quad(a,s,f,m),t.quad(r,n,h,i),t.quad(s,r,i,f),t.quad(n,a,m,h),t.quad(m,f,i,h),t.quad(n,r,s,a)}function zc(t,o,e,n,r,s,a,h){const i=new at(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),f=o.clone().add(new at(Math.cos(e)*n,s-a,Math.sin(e)*n)),m=o.clone().lerp(f,.48);m.y+=a*.28,t.seed=h,t.quad(F0(o),F0(m.clone().add(i)),F0(f),F0(m.sub(i)))}function no(t,o,e,n,r,s,a,h){const i=e.clone().normalize(),f=Math.abs(i.y)>.92?It(1,0,0):It(0,1,0),m=i.clone().cross(f).normalize(),u=m.clone().cross(i).normalize(),c=Math.cos(s),l=Math.sin(s),p=m.clone().multiplyScalar(c).addScaledVector(u,l).multiplyScalar(r*.5),v=u.clone().multiplyScalar(c).addScaledVector(m,-l),d=o.clone().addScaledVector(i,n),g=o.clone().addScaledVector(i,n*.48).addScaledVector(v,a);t.seed=h,t.quad(F0(o),F0(g.clone().add(p)),F0(d),F0(g.clone().sub(p)))}function ac(t,o,e,n,r,s,a,h,i,f,m){const u=n.clone().addScaledVector(r,s);Kt(t,n,u,.011,.004,4);for(let c=0;c<i;c++){const l=.25+.75*c/Math.max(1,i-1),p=n.clone().lerp(u,l),v=c*2.39996+e()*.55,d=a*M(e,.78,1.22),g=h*M(e,.8,1.2),b=d*M(e,.22,.65),y=d*M(e,.16,.44);zc(o,p,v,d,g,b,y,M(e,f,m))}}function an(t,o,e,n,r,s,a,h=18,i){const f=i??At(r,s),m=n()*Math.PI*2,u=M(n,.18,.52),c=11;let l=It(r,f-.18,s);for(let d=1;d<=c;d++){const g=d/c,b=Math.sin(g*Math.PI*.78)*u,y=It(r+Math.cos(m)*b,f-.18+(a+.18)*g,s+Math.sin(m)*b),S=kt(.29,.145,(d-1)/c)*(d===1?1.12:1),k=kt(.29,.145,g)*(1+.05*(d%2*2-1));Kt(t,l,y,S,k,7),l=y}const p=l.clone().add(It(0,.34,0));Kt(t,l.clone().add(It(0,-.18,0)),p,.21,.16,7);for(let d=0;d<6;d++){const g=d/6*Math.PI*2+n()*.3,b=l.clone().add(It(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),y=l.clone().add(It(Math.cos(g)*.44,-.68-n()*.28,Math.sin(g)*.44));Kt(t,b,y,.036,.012,4)}const v=l.clone().add(It(0,.18,0));for(let d=0;d<h;d++){const g=d<5?0:d<12?1:2,b=d*2.39996+n()*.28,y=Math.cos(b),S=Math.sin(b),k=-S,z=y,w=(g===0?1.85:g===1?2.55:2.35)*M(n,.88,1.14),x=g===0?1.35:g===1?.72:.12,P=g===0?-.15:g===1?-.85:-1.55,A=5;let E=v.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*x+I*I*P,G=v.clone().add(It(y*w*I,_,S*w*I));Kt(o,E,G,kt(.028,.008,(j-1)/A),kt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const D=(R+.5)/T,W=(j-1+D)/A;if(W<.16)continue;const C=E.clone().lerp(G,D),N=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*N)*M(n,.88,1.12),B=.055+.03*N,F=M(n,.55,.88);for(const H of[-1,1]){const K=It(k*H*.76+y*.48,.24-.55*W,z*H*.76+S*.48).normalize(),ft=C.clone().addScaledVector(K,V*.52);ft.y+=.05;const xt=C.clone().addScaledVector(K,V);xt.y-=V*.36;const Wt=It(y*B*.5,.02,S*B*.5);e.seed=F,e.quad(F0(C),F0(ft.clone().add(Wt)),F0(xt),F0(ft.clone().sub(Wt)))}}E=G}}}function Ta(t,o,e,n,r,s,a,h=0){const i=At(r,s)+h,f=1.05*a,m=It(r,i-.16-h,s),u=It(r+M(n,-.06,.06),i+f,s+M(n,-.06,.06));Kt(t,m,u,.19*a,.15*a,7);const c=13;for(let l=0;l<c;l++){const p=l*2.39996+n()*.25,v=l<4?.88:l<9?.52:.16,d=(.72+n()*.28)*a,g=Math.cos(p),b=Math.sin(p),y=u.clone().add(It(g*d*Math.cos(v),Math.sin(v)*d,b*d*Math.cos(v)));Kt(o,u,y,.022*a,.014*a,4);const S=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const z=p+k*.26,w=S*(1-Math.abs(k)*.07),x=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;zc(e,y,z,w,.095*a,x,P,M(n,.42,.78))}}}function Np(t,o,e,n,r,s,a=.16){const h=At(n,r),i=h+a,f=It(n,i+.68,r);Kt(t,It(n,h-.15,r),f,.19,.135,8);const m=It(n,i+s,r);Kt(o,f.clone().add(It(0,-.06,0)),m,.115,.062,6);for(let u=0;u<18;u++){const c=u*2.39996+M(e,-.18,.18),l=u/18,p=It(n+Math.cos(c)*.05,i+.56+l*.55,r+Math.sin(c)*.05),v=.28+M(e,.14,.62),d=n+Math.cos(c)*v,g=r+Math.sin(c)*v,b=It(d,p.y+M(e,.16,.34),g),y=i+s*M(e,.62,.98),S=It(d+Math.cos(c)*.05,y,g+Math.sin(c)*.05);if(Kt(o,p,b,.088,.072,6),Kt(o,b,S,.074,.042,6),u%2===0){const k=b.clone().lerp(S,.38),z=k.x+Math.cos(c+.35)*.22,w=k.z+Math.sin(c+.35)*.22,x=It(z,k.y+.16,w),P=It(z,y-M(e,.12,.36),w);Kt(o,k,x,.058,.048,6),Kt(o,x,P,.05,.03,6)}}}function ri(t,o,e,n,r,s,a=0){const h=At(n,r),i=It(n,h+a+.42*s,r);Kt(t,It(n,h-.14,r),i,.085*s,.065*s,6);for(let f=0;f<20;f++){const m=f/20,u=f*2.39996+e()*.2,c=(.58+.26*(1-Math.abs(m-.5)))*s,l=(.58*m-.06)*s,p=.07*s,v=i.clone().add(It(0,(m-.5)*.14*s,0));zc(o,v,u,c,.075*s,l,p,M(e,.32,.65))}}function rc(t,o,e,n,r,s=20,a=1,h=1){const i=r.length;if(i<2)return;const f=[];for(let c=0;c<i;c++){const l=r[Math.max(0,c-1)],p=r[Math.min(i-1,c+1)],v=p[0]-l[0],d=p[1]-l[1],g=Math.hypot(v,d)||1;f.push([d/g,-v/g])}const m=s+1,u=t.vertexCount;for(let c=0;c<i;c++){const[l,p]=r[c],[v,d]=f[c],g=h>1e-6?Math.max(0,Math.min(1,p/h)):0;for(let b=0;b<=s;b++){const y=b/s*Math.PI*2,S=Math.cos(y),k=Math.sin(y),z=b/s*a;t.vertex([o+S*l,e+p,n+k*l],l<1e-5?[0,d>=0?1:-1,0]:[S*v,d,k*v],z,g)}}for(let c=0;c+1<i;c++)for(let l=0;l<s;l++){const p=u+c*m+l,v=u+c*m+l+1,d=u+(c+1)*m+l,g=u+(c+1)*m+l+1;t.tri(v,p,d),t.tri(v,d,g)}}function ja(t,o,e,n,r,s,a,h=10,i=6){const f=h+1,m=t.vertexCount;for(let u=0;u<=i;u++){const c=-Math.PI*.5+u/i*Math.PI,l=Math.cos(c),p=Math.sin(c);for(let v=0;v<=h;v++){const d=v/h*Math.PI*2,g=Math.cos(d),b=Math.sin(d),y=g*l,S=p,k=b*l;t.vertex([o+y*r,e+S*s,n+k*a],[y,S,k],v/h,u/i)}}for(let u=0;u<i;u++)for(let c=0;c<h;c++){const l=m+u*f+c,p=m+u*f+c+1,v=m+(u+1)*f+c,d=m+(u+1)*f+c+1;t.tri(p,l,v),t.tri(p,v,d)}}function Vp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const i=n[h],f=n[(h+1)%n.length];s.push([i[0]*.75+f[0]*.25,i[1]*.75+f[1]*.25]),s.push([i[0]*.25+f[0]*.75,i[1]*.25+f[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Za(t,o,e,n,r,s,a,h=0,i=.12,f=.38,m=2,u){const c=m>0?Vp(n,a,m):[...n],l=c.length;if(l<(a?3:2))return;const v=r*.82*.5,d=s*.93,g=Math.min(.1,d*.2),b=Math.min(.075,v*.28),y=[];for(let w=0;w<l;w++){const x=c[a?(w-1+l)%l:Math.max(0,w-1)],P=c[w],A=c[a?(w+1)%l:Math.min(l-1,w+1)];let E=P[0]-x[0],j=P[1]-x[1];const I=Math.hypot(E,j);I>1e-6&&(E/=I,j/=I);let _=A[0]-P[0],G=A[1]-P[1];const T=Math.hypot(_,G);T>1e-6&&(_/=T,G/=T);let R=I>1e-6&&T>1e-6?E+_:T>1e-6?_:E,D=I>1e-6&&T>1e-6?j+G:T>1e-6?G:j;const W=Math.hypot(R,D)||1;R/=W,D/=W;const C=-D,N=R;let V=1;if(I>1e-6&&T>1e-6){const B=C*-j+N*E;V=B>.4?Math.min(1.35,1/B):1.35}y.push({rx:C,rz:N,scale:V})}const S=c.map(([w,x])=>At(w,x)),k=(w,x,P)=>[c[w][0]+y[w].rx*x*y[w].scale,P,c[w][1]+y[w].rz*x*y[w].scale],z=a?l:l-1;for(let w=0;w<z;w++){const x=(w+1)%l,P=S[w]-.14,A=S[x]-.14,E=S[w]+h+d,j=S[x]+h+d,I=E-g,_=j-g;t.quad(k(w,v,P),k(x,v,A),k(x,v*.96,_),k(w,v*.96,I)),t.quad(k(w,v*.96,I),k(x,v*.96,_),k(x,v-b,j),k(w,v-b,E)),t.quad(k(x,-v,A),k(w,-v,P),k(w,-v*.96,I),k(x,-v*.96,_)),t.quad(k(x,-v*.96,_),k(w,-v*.96,I),k(w,-(v-b),E),k(x,-(v-b),j)),t.quad(k(w,-(v-b),E),k(w,v-b,E),k(x,v-b,j),k(x,-(v-b),j)),t.quad(k(w,v,P),k(w,-v,P),k(x,-v,A),k(x,v,A))}if(!a)for(const w of[0,l-1]){const x=w===0?v:-v,P=S[w]-.14,A=S[w]+h+d,E=A-g,j=Math.sign(x)*(v-b);t.quad(k(w,-x,P),k(w,x,P),k(w,x*.96,E),k(w,-x*.96,E)),t.quad(k(w,-x*.96,E),k(w,x*.96,E),k(w,j,A),k(w,-j,A))}for(let w=0;w<z;w++){const x=c[w],P=c[(w+1)%l],A=P[0]-x[0],E=P[1]-x[1],j=Math.hypot(A,E);if(j<.04)continue;const I=A/j,_=E/j,G=-_,T=I,R=(u==null?void 0:u.columns[w])??Math.max(1,Math.round(j/.19)),D=(u==null?void 0:u.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+M(e,-.22,.22))/R,N=x[0]+A*C,V=x[1]+E*C,B=At(N,V)+h,F=s>.9?4:3;for(const H of[-1,1])for(let K=0;K<F;K++){const ft=(K+.5+M(e,-.2,.2))/F,xt=B+s*(.08+.84*ft),Wt=H*v*(K===F-1?.88:.98),Tt=It(N+G*Wt,xt,V+T*Wt),Ct=It(G*H*M(e,.45,.95)+I*M(e,-.75,.75),M(e,-.22,.62),T*H*M(e,.45,.95)+_*M(e,-.75,.75));no(o,Tt,Ct,M(e,.12,.19)*D,M(e,.08,.13)*D,M(e,-1.1,1.1),.02,M(e,i,f))}for(const H of[-.6,0,.6]){const K=H*v+M(e,-.04,.04),ft=It(N+G*K,B+s*M(e,.88,.97),V+T*K),xt=It(G*M(e,-.65,.65)+I*M(e,-.75,.75),M(e,.28,.8),T*M(e,-.65,.65)+_*M(e,-.75,.75));no(o,ft,xt,M(e,.13,.2)*D,M(e,.09,.14)*D,M(e,-1.2,1.2),.022,M(e,i,f))}}}}function Bp(t,o,e){const n=Y2(),[r,s]=n.s,[a,h]=n.o,i=(a+h)/2,f=(a-h)/2,m=s-f,u=(a-h)*.8,c=n.height-.04;Za(t,o,e,[k0(r+n.wall,i),k0((r+s)/2,i),k0(s-n.wall,i)],u,1.24,!1,c,.16,.44,0,{columns:[17,16],leafScale:.7}),Za(t,o,e,[k0(m,i),k0(m,-3.1),k0(m,-4.85)],u,.94,!1,c,.1,.34,0,{columns:[9,9],leafScale:.7})}function Da(t,o,e,n,r,s,a=0){const h=At(n,r)+a,i=It(n,h-.14,r),f=16;for(let m=0;m<f;m++){const u=m<6?0:m<12?1:2,c=m*2.39996+M(e,-.22,.22),l=(u===0?.22:u===1?.52:.76)*s*M(e,.82,1.18),p=(u===0?1.42:u===1?1.12:.78)*s*M(e,.86,1.14),v=Math.cos(c),d=Math.sin(c),g=It(n+v*l,h+p,r+d*l);Kt(t,i,g,.026*s,.015*s,5);const b=(u===0?.78:u===1?.88:.74)*s*M(e,.88,1.14),y=(.28+.08*(1-u*.2))*s*M(e,.88,1.14),S=It(v*.82,u===0?.72:u===1?.42:.16,d*.82).normalize(),k=g.clone().addScaledVector(S,b*.54),z=It(v*.94,u===0?.24:u===1?-.14:-.36,d*.94).normalize(),w=M(e,.44,.82);no(o,g,S,b*.62,y,M(e,-.35,.35),.045*s,w),no(o,k,z,b*.58,y*.86,M(e,-.45,.45),.035*s,w+.04)}}function Sr(t,o,e,n,r,s,a,h,i=0,f=.14,m=.38,u=At,c){const l=h?r.length:r.length-1,p=s*.76,v=a*.9;for(let d=0;d<l;d++){const g=r[d],b=r[(d+1)%r.length],y=b[0]-g[0],S=b[1]-g[1],k=Math.hypot(y,S);if(k<.05)continue;const z=y/k,x=-(S/k),P=z,A=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<A;I++){const _=I/A,G=(I+1)/A,T=g[0]+y*_,R=g[1]+S*_,D=g[0]+y*G,W=g[1]+S*G,C=u(T,R),N=u(D,W),V=p*.5,B=[[T-x*V,C-.12,R-P*V],[D-x*V,N-.12,W-P*V],[D+x*V,N-.12,W+P*V],[T+x*V,C-.12,R+P*V]],F=[[T-x*V*.94,C+i+v,R-P*V*.94],[D-x*V*.94,N+i+v,W-P*V*.94],[D+x*V*.94,N+i+v,W+P*V*.94],[T+x*V*.94,C+i+v,R+P*V*.94]];as(t,B,F)}const j=Math.max(1,Math.round(((c==null?void 0:c[d])??k)/.42));for(let I=0;I<j;I++){const _=(I+.5)/j,G=g[0]+y*_+(n()-.5)*.06,T=g[1]+S*_+(n()-.5)*.06,R=u(G,T),D=R+i,W=It(G,R-.12,T),C=It(G,D+a*M(n,.78,.88),T);Kt(o,W,C,.018,.008,4),ac(o,e,n,C.clone(),It((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,f,m);for(const N of[-1,1]){const V=D+a*M(n,.36,.72),B=It(G,V,T),F=It(x*N,M(n,.08,.45),P*N).normalize();ac(o,e,n,B,F,s*.44,.21,.11,4,f,m)}}}}function p2(t,o,e,n,r,s,a,h,i=36,f=0,m=.14,u=.4){const l=a*.84*.5,p=h*.94,v=Math.min(.11,p*.18),d=Math.min(.085,l*.24),g=[],b=[],y=[];for(let I=0;I<i;I++){const _=I/i*Math.PI*2,G=Math.cos(_),T=Math.sin(_);g.push(G),b.push(T),y.push(At(n+G*s,r+T*s))}const S=(I,_,G)=>[n+g[I]*_,G,r+b[I]*_],k=s+l,z=s+l*.98,w=s+l-d,x=Math.max(.2,s-l),P=Math.max(.2,s-l*.98),A=Math.max(.2,s-l+d);for(let I=0;I<i;I++){const _=(I+1)%i,G=y[I]-.12,T=y[_]-.12,R=y[I]+f+p,D=y[_]+f+p,W=R-v,C=D-v;t.quad(S(_,k,T),S(I,k,G),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,w,R),S(_,w,D)),t.quad(S(I,x,G),S(_,x,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,D),S(I,A,R)),t.quad(S(I,A,R),S(_,A,D),S(_,w,D),S(I,w,R)),t.quad(S(_,x,T),S(I,x,G),S(I,k,G),S(_,k,T))}const E=2*Math.PI*s,j=Math.max(i*2,Math.round(E/.21));for(let I=0;I<j;I++){const _=(I+M(e,-.25,.25))/j*Math.PI*2,G=Math.cos(_),T=Math.sin(_),R=-T,D=G,W=At(n+G*s,r+T*s)+f;for(let C=0;C<3;C++){const N=(C+.5+M(e,-.18,.18))/3,V=W+h*(.14+.78*N),B=s+l*(C===2?.88:.96),F=It(n+G*B,V,r+T*B);for(let H=0;H<2;H++){const K=M(e,-.85,.85),ft=It(G*M(e,.45,.95)+R*K,M(e,-.25,.65),T*M(e,.45,.95)+D*K);no(o,F,ft,M(e,.16,.24),M(e,.11,.16),M(e,-1.1,1.1),M(e,.015,.035),M(e,m,u))}}for(let C=0;C<2;C++){const N=W+h*(.34+.42*C+M(e,-.06,.06)),V=Math.max(.2,s-l*.94),B=It(n+G*V,N,r+T*V),F=M(e,-.75,.75),H=It(-G*M(e,.45,.9)+R*F,M(e,-.15,.55),-T*M(e,.45,.9)+D*F);no(o,B,H,M(e,.16,.23),M(e,.11,.16),M(e,-1,1),.025,M(e,m,u))}for(const C of[-l*.62,0,l*.62]){const N=s+C+M(e,-.05,.05),V=It(n+G*N,W+h*M(e,.88,.96),r+T*N),B=It(G*M(e,-.65,.65)+R*M(e,-.75,.75),M(e,.28,.78),T*M(e,-.65,.65)+D*M(e,-.75,.75));no(o,V,B,M(e,.17,.25),M(e,.12,.17),M(e,-1.2,1.2),.025,M(e,m,u))}}}function rn(t,o,e,n,r,s,a,h,i,f=.24,m=5,u){const c=u??At(n,r),l=s*M(e,.34,.42),p=It(n,c-.18,r),v=It(n+M(e,-.14,.14),c+l*.55,r+M(e,-.14,.14)),d=It(n+M(e,-.22,.22),c+l,r+M(e,-.22,.22));Kt(t,p,v,f*1.15,f*.92,8),Kt(t,v,d,f*.92,f*.74,8);for(let g=0;g<m;g++){const b=g/m*Math.PI*2+M(e,-.35,.35),y=a*M(e,.35,.56),S=(s-l)*M(e,.44,.65),k=d.clone().add(It(Math.cos(b)*y,S,Math.sin(b)*y));Kt(t,d,k,f*.52,f*.32,7);for(let z=0;z<3;z++){const w=b+(z-1)*.65+M(e,-.22,.22),x=a*M(e,.32,.55),P=(s-l)*M(e,.18,.46),A=k.clone().add(It(Math.cos(w)*x,P,Math.sin(w)*x));Kt(t,k,A,f*.28,f*.11,5);for(let E=0;E<4;E++){const j=w+(E-1.5)*.85+e()*.3,I=It(Math.cos(j),M(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(E/3));ac(t,o,e,_,I,M(e,.65,1.15),M(e,.42,.68),M(e,.24,.38),7,h,i)}}}}function $p(t,o,e,n,r,s,a,h=.34){const i=At(n,r),f=s*M(e,.33,.39),m=It(n,i-.22,r),u=It(n+M(e,-.12,.12),i+f*.54,r+M(e,-.12,.12)),c=It(n+M(e,-.18,.18),i+f,r+M(e,-.18,.18));Kt(t,m,u,h*1.18,h*.94,8),Kt(t,u,c,h*.94,h*.78,8);const l=(d,g,b)=>{for(let y=0;y<b;y++){const S=y*2.39996+e()*.65,k=M(e,-.45,.72),z=g*M(e,.08,.68),w=Math.cos(k),x=It(Math.cos(S)*w,Math.sin(k),Math.sin(S)*w),P=d.clone().addScaledVector(x,z),A=x.clone().add(It(M(e,-.35,.35),M(e,-.25,.42),M(e,-.35,.35))),E=M(e,.45,.75),j=E*M(e,.68,.86);no(o,P,A,E,j,M(e,-1.25,1.25),E*M(e,.08,.18),M(e,1.55,1.98))}},p=7;for(let d=0;d<p;d++){const g=d/p*Math.PI*2+M(e,-.24,.24),b=d%3===0,y=a*M(e,b?.3:.42,b?.5:.64),S=(s-f)*M(e,b?.48:.28,b?.68:.52),k=c.clone().add(It(Math.cos(g)*y,S,Math.sin(g)*y));Kt(t,c,k,h*.54,h*.32,7);for(let z=0;z<4;z++){const w=g+(z-1.5)*.54+M(e,-.18,.18),x=a*M(e,.32,.56),P=(s-f)*M(e,b?.16:.04,b?.44:.34),A=k.clone().add(It(Math.cos(w)*x,P,Math.sin(w)*x));A.y=Math.max(i+4.35,A.y),Kt(t,k,A,h*.28,h*.11,5);const E=k.clone().lerp(A,.58);l(E,.95,10);for(let j=0;j<3;j++){const I=w+(j-1)*.72+M(e,-.22,.22),_=M(e,.85,1.45),G=M(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(It(Math.cos(I)*_,G,Math.sin(I)*_));R.y=Math.max(i+4.15,R.y),Kt(t,T,R,.036,.012,4),l(R,1.05,14)}}}const v=i+s*.76;for(let d=0;d<18;d++){const g=d*2.39996+e()*.4,b=a*M(e,.14,.72),y=v+(1-b/(a*.85)*.55)*s*.19+M(e,-.4,.45);l(It(n+Math.cos(g)*b,y,r+Math.sin(g)*b),1.15,10)}}function Fo(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const h=[],i=[],f=o.length;for(let w=0;w+1<f;w++){const x=o[Math.max(0,w-1)],P=o[w],A=o[w+1],E=o[Math.min(f-1,w+2)],j=e[Math.max(0,w-1)],I=e[w],_=e[w+1],G=e[Math.min(f-1,w+2)],T=w===f-2?r+1:r;for(let R=0;R<T;R++){const D=R/r,W=D*D,C=W*D,N=(V,B,F,H)=>.5*(2*B+(-V+F)*D+(2*V-5*B+4*F-H)*W+(-V+3*B-3*F+H)*C);h.push(It(N(x.x,P.x,A.x,E.x),N(x.y,P.y,A.y,E.y),N(x.z,P.z,A.z,E.z))),i.push(Math.max(.004,N(j,I,_,G)))}}const m=h.length,u=n+1,c=[];for(let w=0;w<m;w++){const x=h[Math.max(0,w-1)],P=h[Math.min(m-1,w+1)];c.push(P.clone().sub(x).normalize())}const l=[],p=[],v=c[0],d=Math.abs(v.y)>.92?It(1,0,0):It(0,1,0);let g=v.clone().cross(d).normalize();for(let w=0;w<m;w++){const x=c[w],P=g.clone().addScaledVector(x,-g.dot(x));g=P.lengthSq()>1e-8?P.normalize():x.clone().cross(Math.abs(x.y)>.9?It(1,0,0):It(0,1,0)).normalize();const A=x.clone().cross(g).normalize();l.push(g.clone()),p.push(A)}const b=[],y=[],S=[0];for(let w=1;w<m;w++)S.push(S[w-1]+h[w].distanceTo(h[w-1]));for(let w=0;w<m;w++){const x=w/Math.max(1,m-1),P=w===0?i[1]-i[0]:w===m-1?i[m-1]-i[m-2]:(i[w+1]-i[w-1])*.5,A=w===0?Math.max(1e-4,S[1]-S[0]):w===m-1?Math.max(1e-4,S[m-1]-S[m-2]):Math.max(1e-4,(S[w+1]-S[w-1])*.5),E=P/A,j=[],I=[];for(let _=0;_<=n;_++){const G=_/n*Math.PI*2,T=Math.cos(G),R=Math.sin(G),D=l[w].clone().multiplyScalar(T).addScaledVector(p[w],R),W=s>0?1+s*(.62*Math.sin(G*5+a+x*4.2)+.38*Math.cos(G*3-a*1.3+x*6.5)):1,C=i[w]*W,N=h[w].clone().addScaledVector(D,C),V=D.clone().addScaledVector(c[w],-E).normalize();j.push(F0(N)),I.push(F0(V))}b.push(j),y.push(I)}const k=t.vertexCount;for(let w=0;w<m;w++){const x=S[w];for(let P=0;P<=n;P++)t.vertex(b[w][P],y[w][P],P/n*(2*Math.PI*i[w]),x)}for(let w=0;w+1<m;w++)for(let x=0;x<n;x++){const P=k+w*u+x,A=k+w*u+x+1,E=k+(w+1)*u+x,j=k+(w+1)*u+x+1;t.tri(P,A,j),t.tri(P,j,E)}const z=(w,x)=>{const P=x?c[w]:c[w].clone().negate(),A=F0(P),E=h[w].clone().addScaledVector(P,x?i[w]*.25:0),j=t.vertex(F0(E),A,0,0),I=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[w][_],A,0,0);for(let _=0;_<n;_++){const G=(_+1)%n;x?t.tri(j,I+_,I+G):t.tri(j,I+G,I+_)}};z(0,!1),z(m-1,!0)}function m1(t,o,e,n,r,s,a){const h=n.clone().normalize(),i=e.clone(),f=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),u=e.clone().addScaledVector(h,.34),c=e.clone().addScaledVector(h,.41);Fo(t,[i,f,m,u,c],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let l=0;l<5;l++){const p=l/5*Math.PI*2+M(o,-.28,.28),v=m.clone().add(It(Math.cos(p)*s*.32,-.03,Math.sin(p)*s*.32)),d=v.clone().add(It(Math.cos(p)*s*.56,M(o,.02,.09),Math.sin(p)*s*.56)),g=d.clone().add(It(Math.cos(p)*s*.22,.05,Math.sin(p)*s*.22));Fo(t,[v,d,g],[s*.46,s*.4,s*.14],10,2,.08,l)}for(let l=0;l<a;l++){const p=l/a*Math.PI*2+M(o,-.32,.32),v=s*M(o,.22,.68),d=u.clone().add(It(Math.cos(p)*v,M(o,-.05,.04),Math.sin(p)*v)),g=M(o,.22,.42),b=M(o,.06,.18),y=d.clone().add(It(Math.cos(p)*b*.68,g*.52,Math.sin(p)*b*.68)),S=y.clone().add(It(Math.cos(p+M(o,-.3,.3))*b*.36,g*.48,Math.sin(p+M(o,-.3,.3))*b*.36)),k=M(o,.02,.03);if(Fo(t,[d,y,S],[k,k*.58,.007],8,2),l%2===0){const z=p+(l%4===0?.65:-.65),w=M(o,.14,.24),x=y.clone().add(It(Math.cos(z)*w*.55,w*.84,Math.sin(z)*w*.55));Fo(t,[y,y.clone().lerp(x,.55),x],[k*.55,k*.35,.006],6,1)}}}function Up(t,o,e,n){const r=At(e,n),s=(p,v,d)=>It(e+p,r+v,n+d),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Fo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let p=0;p<5;p++){const v=p/5*Math.PI*2+M(o,-.22,.22),d=s(Math.cos(v)*.26,-.18,Math.sin(v)*.26),g=s(Math.cos(v)*.18,.12,Math.sin(v)*.18),b=s(Math.cos(v)*.09,.48,Math.sin(v)*.09);Fo(t,[d,g,b],[.105,.078,.032],10,2)}const i=a[a.length-1];Fo(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const f=[i.clone().add(It(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Fo(t,f,[.158,.136,.122,.114,.124],12,3,.05,.9),m1(t,o,f[4],It(.06,1,-.05),.124,.182,8);const m=[f[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Fo(t,m,[.106,.092,.1],12,2,.06,2.1),m1(t,o,m[2],It(.26,.95,.14),.1,.154,7);const u=[i.clone().add(It(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Fo(t,u,[.152,.132,.118,.11,.12],12,3,.05,1.7),m1(t,o,u[4],It(-.08,1,.06),.12,.176,8);const c=[i.clone().add(It(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Fo(t,c,[.122,.102,.092,.1],12,3,.06,2.8),m1(t,o,c[3],It(-.18,.98,.12),.1,.152,7);const l=[i.clone().add(It(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Fo(t,l,[.132,.112,.1,.108],12,3,.05,3.6),m1(t,o,l[3],It(-.04,.98,-.18),.108,.156,7)}function Op(t,o,e,n,r,s,a){const h=At(r,s),i=[It(r,h-.2,s),It(r,h+a*.35,s),It(r,h+a*.72,s),It(r,h+a,s)];Fo(t,i,[.3,.22,.12,.028],12,3);const f=19;for(let u=0;u<f;u++){const c=u/(f-1),l=h+kt(2.4,a-.18,c),p=kt(3.45,.38,Math.pow(c,.9)),v=u<7?8:u<14?7:6,d=u*.68;for(let g=0;g<6;g++){const b=d+g/6*Math.PI*2+M(n,-.18,.18),y=It(r+Math.cos(b)*.14,l-.04,s+Math.sin(b)*.14),S=It(Math.cos(b)*.85,.52,Math.sin(b)*.85);no(e,y,S,kt(.64,.28,c),kt(.24,.13,c),M(n,-.45,.45),.035,M(n,.08,.24))}for(let g=0;g<v;g++){const b=d+g/v*Math.PI*2+M(n,-.07,.07),y=Math.cos(b),S=Math.sin(b),k=-S,z=y,w=It(r,l,s),x=It(r+y*p*.56,l-p*.06,s+S*p*.56),P=It(r+y*p,l+p*.19,s+S*p);Kt(t,w,x,kt(.052,.02,c),kt(.032,.012,c),5),Kt(o,w.clone().lerp(x,.18),x.clone().add(It(0,.03,0)),kt(.14,.06,c),kt(.11,.045,c),6),Kt(o,x.clone().add(It(0,.03,0)),P.clone().add(It(0,.04,0)),kt(.11,.045,c),kt(.042,.018,c),6);const A=Math.max(5,Math.round(p*4.2));for(let E=1;E<=A;E++){const j=E/A,I=j<.56?w.clone().lerp(x,j/.56):x.clone().lerp(P,(j-.56)/.44),_=kt(1,.58,j*.72)*kt(1,.48,c);for(const G of[-1,1]){const T=It(y*.64+k*G*.74,M(n,.24,.58),S*.64+z*G*.74);no(e,I,T,M(n,.34,.48)*_,M(n,.14,.2)*_,M(n,-.55,.55),.03,M(n,.08,.3));const R=It(y*.42+k*G*.46,M(n,.72,1.08),S*.42+z*G*.46);no(e,I.clone().add(It(0,.03,0)),R,M(n,.24,.36)*_,M(n,.11,.16)*_,M(n,-.7,.7),.025,M(n,.1,.34))}}for(let E=0;E<4;E++){const j=It(y*.78+k*(E-1.5)*.36,M(n,.55,.98),S*.78+z*(E-1.5)*.36);no(e,P,j,kt(.38,.2,c),kt(.15,.09,c),M(n,-.45,.45),.025,M(n,.1,.32))}}}const m=It(r,h+a-.22,s);Kt(o,m,m.clone().add(It(0,.65,0)),.075,.014,6);for(let u=0;u<10;u++){const c=u*2.39996+n()*.22,l=m.clone().add(It(Math.cos(c)*.05,u*.06,Math.sin(c)*.05)),p=It(Math.cos(c)*.32,1,Math.sin(c)*.32);no(e,l,p,M(n,.26,.38),M(n,.1,.15),M(n,-.45,.45),.02,M(n,.08,.28))}}function Hp(t,o,e,n,r,s,a,h,i){const f=At(n,r),m=M(e,-.07,.07),u=M(e,-.07,.07),c=e()*Math.PI*2,l=10,p=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],d=[];for(let w=0;w<p.length;w++){const x=p[w],P=w===0?f-.22:f+s*x,A=n+m*x,E=r+u*x,j=a*v[w],I=[];for(let _=0;_<l;_++){const G=_/l*Math.PI*2+c*.25,T=1+.08*Math.sin(G*2+c+x*3.1)+.05*Math.cos(G*3-c*1.4+x*4.5),R=j*T;I.push([A+Math.cos(G)*R,P,E+Math.sin(G)*R])}d.push(I)}for(let w=0;w+1<d.length;w++){const x=d[w],P=d[w+1];for(let A=0;A<l;A++){const E=(A+1)%l;t.quad(x[E],x[A],P[A],P[E])}}const g=[n+m*.97,f+s*.97,r+u*.97],b=d[d.length-1],y=[0,1,0],S=t.vertex(g,y,0,0);for(let w=0;w<l;w++){const x=(w+1)%l,P=t.vertex(b[x],y,0,0),A=t.vertex(b[w],y,0,0);t.tri(S,P,A)}const k=12;for(let w=0;w<k;w++){const x=.06+w/(k-1)*.88,P=f+s*x,A=n+m*x,E=r+u*x,j=x<.36?kt(.95,.98,x/.36):kt(.98,.22,Math.pow((x-.36)/.64,1.25)),I=a*j,_=8;for(let G=0;G<_;G++){const T=c+w*.48+G/_*Math.PI*2+M(e,-.18,.18),R=Math.cos(T),D=Math.sin(T),C=R*h+D*i>-.15?4:1,N=It(A+R*I*.9,P,E+D*I*.9),V=-D,B=R;for(let F=0;F<C;F++){const H=N.clone().add(It(V*M(e,-.16,.16)+R*M(e,-.04,.05),M(e,-.2,.22),B*M(e,-.16,.16)+D*M(e,-.04,.05))),K=It(R*M(e,.36,.72)+V*M(e,-.34,.34),M(e,.65,1.08),D*M(e,.36,.72)+B*M(e,-.34,.34)),ft=kt(.37,.23,x)*M(e,.84,1.18),xt=ft*M(e,.44,.58);no(o,H,K,ft,xt,M(e,-.75,.75),ft*.09,M(e,.1,.46))}}}const z=It(n+m*.94,f+s*.92,r+u*.94);for(let w=0;w<12;w++){const x=w*2.39996+e()*.35,P=a*M(e,.06,.24),A=z.clone().add(It(Math.cos(x)*P,M(e,-.14,.16),Math.sin(x)*P)),E=It(Math.cos(x)*M(e,.28,.55),M(e,.75,1.05),Math.sin(x)*M(e,.28,.55)),j=M(e,.23,.33);no(o,A,E,j,j*M(e,.46,.6),M(e,-.8,.8),j*.09,M(e,.12,.44))}}function u2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),h=o(t.base.steel),i=o(t.base.ceramicWhite),f=At(e,n)+s;Kt(a,It(e,f-.18-s,n),It(e,f+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,f-.02,f+.035);for(const p of[-.1,.1])for(const v of[-.1,.1])Kt(h,It(e+p,f+.03,n+v),It(e+p,f+.055,n+v),.012,.012,6);const m=f+r-.56;Kt(a,It(e,f+.035,n),It(e,f+.52,n),.095,.068,10),Kt(a,It(e,f+.52,n),It(e,m,n),.056,.038,10),Kt(a,It(e,f+.49,n),It(e,f+.55,n),.088,.078,10);const u=m+.09,c=u+.28,l=c+.19;Kt(a,It(e,m,n),It(e,u,n),.065,.14,6),Kt(i,It(e,u,n),It(e,c,n),.135,.195,6);for(let p=0;p<6;p++){const v=p/6*Math.PI*2;Kt(a,It(e+Math.cos(v)*.142,u,n+Math.sin(v)*.142),It(e+Math.cos(v)*.202,c,n+Math.sin(v)*.202),.011,.011,4)}Kt(a,It(e,c,n),It(e,l,n),.25,.025,6),Kt(a,It(e,l,n),It(e,l+.08,n),.024,.008,6)}function m2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),h=At(e,n);rc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const i=.074;rc(s,e,h,n,[[i,.01],[i,r*.34],[i,r*.69],[i,r-.042],[i*.94,r-.022],[i*.72,r-.007],[i*.36,r],[0,r+.004]],20,1,r)}function g2(t,o,e){const n=o(t.base.painted),r=o(t.base.lifeRing),s=o(t.redStripe),a=o(t.base.ironBlack),h=o(t.base.steel),{pivot:i,frame:f,rest:m,pivY:u,restY:c,armLen:l,angle:p,start:v,halfWidth:d}=e,{ax:g,az:b,cx:y,cz:S,ox:k,oz:z}=f;Y0(a,i[0],i[1],g,b,-.21,.21,-.19,.19,u-.12,u+.08),Y0(n,i[0],i[1],g,b,-.19,.19,-.17,.17,u+.08,u+1.04),Y0(r,i[0],i[1],g,b,-.2,.2,-.18,.18,u+1.04,u+1.12),Kt(h,It(i[0]-b*.17,u+.95,i[1]+g*.17),It(i[0]-b*.25,u+.95,i[1]+g*.25),.075,.068,12);const w=u+.95,x=Math.cos(p),P=Math.sin(p),A=p>0?0:(c-u)/Math.max(.1,l),E=(H,K,ft)=>[k+g*(H*x-K*P)+y*ft,w+H*P+K*x+H*A,z+b*(H*x-K*P)+S*ft],j=2,I=2+l-v,_=E(v,-.045,-d),G=E(l,-.045,-d),T=E(l,-.045,d),R=E(v,-.045,d),D=E(v,.045,-d),W=E(l,.045,-d),C=E(l,.045,d),N=E(v,.045,d);s.quadUV(R,T,C,N,[j,0],[I,0],[I,.09],[j,.09]),s.quadUV(G,_,D,W,[I,0],[j,0],[j,.09],[I,.09]),s.quadUV(N,C,W,D,[j,0],[I,0],[I,.05],[j,.05]),s.quadUV(_,G,T,R,[j,0],[I,0],[I,.05],[j,.05]),s.quadUV(T,G,W,C,[I,0],[I+.05,0],[I+.05,.09],[I,.09]),s.quadUV(_,R,N,D,[j,0],[j+.05,0],[j+.05,.09],[j,.09]);const[V,B]=m,F=At(V,B);Y0(h,V,B,g,b,-.11,.11,-.11,.11,F-.1,F+.025),Y0(r,V,B,g,b,-.04,.04,-.04,.04,F+.025,F+.91),Kt(r,It(V,F+.9,B),It(V+y*.075,F+1.03,B+S*.075),.018,.014,6),Kt(r,It(V,F+.9,B),It(V-y*.075,F+1.03,B-S*.075),.018,.014,6),Y0(a,V,B,g,b,-.09,-.04,-.04,.04,F+.52,F+.64)}function Yp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),i=o(t.base.ceramicWhite),f=o(t.base.lifeRing),m=e.length,u=e.width,c=e.height,l=Math.cos(e.angle),p=Math.sin(e.angle),v=-p,d=l,g=m*.31,b=At(e.x-l*g,e.z-p*g),y=At(e.x+l*g,e.z+p*g),S=Qt=>kt(b,y,Qt/(2*g)+.5),k=(Qt,Ht,Ae)=>[e.x+l*Qt+v*Ae,S(Qt)+Ht,e.z+p*Qt+d*Ae],z=(Qt,Ht,Ae,$t,se)=>[k(Qt,se,Ae),k(Ht,se,Ae),k(Ht,se,$t),k(Qt,se,$t)],w=(Qt,Ht,Ae=!0)=>{const $t=Ht.length,se=Ht[0].length,qe=Array.from({length:$t},()=>Array.from({length:se},()=>[0,0,0])),Fe=(Ut,st,yt)=>{const gt=Ht[Ut+1][st],_t=Ht[Ut][st],Ft=Ht[Ut+1][yt],Rt=_t[0]-gt[0],Nt=_t[1]-gt[1],ae=_t[2]-gt[2],Jt=Ft[0]-gt[0],ce=Ft[1]-gt[1],oe=Ft[2]-gt[2],ve=Nt*oe-ae*ce,de=ae*Jt-Rt*oe,Be=Rt*ce-Nt*Jt;for(const[we,te]of[[Ut+1,st],[Ut,st],[Ut,yt],[Ut+1,yt]])qe[we][te][0]+=ve,qe[we][te][1]+=de,qe[we][te][2]+=Be};for(let Ut=0;Ut+1<$t;Ut++)for(let st=0;st+1<se;st++)Fe(Ut,st,st+1);const Re=Qt.vertexCount;for(let Ut=0;Ut<$t;Ut++)for(let st=0;st<se;st++){const yt=qe[Ut][st],gt=Math.hypot(yt[0],yt[1],yt[2])||1;Qt.vertex(Ht[Ut][st],[yt[0]/gt,yt[1]/gt,yt[2]/gt],Ut/Math.max(1,$t-1),st/Math.max(1,se-1))}for(let Ut=0;Ut+1<$t;Ut++)for(let st=0;st+1<se;st++){const yt=Re+(Ut+1)*se+st,gt=Re+Ut*se+st,_t=Re+Ut*se+(st+1),Ft=Re+(Ut+1)*se+(st+1);Qt.tri(yt,gt,_t),Qt.tri(yt,_t,Ft)}if(Ae)for(let Ut=0;Ut+1<$t;Ut++)Qt.quad(Ht[Ut+1][se-1],Ht[Ut][se-1],Ht[Ut][0],Ht[Ut+1][0]);const Zt=(Ut,st)=>{let yt=0,gt=0,_t=0;for(const Jt of Ut)yt+=Jt[0],gt+=Jt[1],_t+=Jt[2];const Ft=[yt/se,gt/se,_t/se],Rt=st?[l,0,p]:[-l,0,-p],Nt=Qt.vertex(Ft,Rt,0,0),ae=Qt.vertexCount;for(let Jt=0;Jt<se;Jt++){const ce=st?$t-1:0,oe=qe[ce][Jt],ve=Math.hypot(oe[0],oe[1],oe[2])||1;let de=Rt[0]*.65+oe[0]/ve*.35,Be=Rt[1]*.65+oe[1]/ve*.35,we=Rt[2]*.65+oe[2]/ve*.35;const te=Math.hypot(de,Be,we)||1;Qt.vertex(Ut[Jt],[de/te,Be/te,we/te],0,0)}for(let Jt=0;Jt<se;Jt++){const ce=(Jt+1)%se;st?Qt.tri(Nt,ae+Jt,ae+ce):Qt.tri(Nt,ae+ce,ae+Jt)}};Zt(Ht[0],!1),Zt(Ht[$t-1],!0)},x=(Qt,Ht,Ae,$t,se,qe,Fe,Re,Zt,Ut,st,yt,gt)=>[k(Qt,Ht,-Ae),k(Qt,$t,-se),k(Qt,qe,-Fe),k(Qt,Re,-Zt),k(Qt,Ut,-st),k(Qt,yt,-gt),k(Qt,yt,gt),k(Qt,Ut,st),k(Qt,Re,Zt),k(Qt,qe,Fe),k(Qt,$t,se),k(Qt,Ht,Ae)],P=c>1.53,A=c<=1.47,E=P?.325:.295,j=.2,I=u*.5,_=m*.5,G=P?.24:.2,T=P?.92:.83,R=P?.86:.76,D=P?.66:.57,W=P?.92:A?.86:.81;for(const Qt of[-1,1]){const Ht=Qt*g,Ae=S(Ht)+E;for(const $t of[-1,1]){const se=$t*(I-.018),qe=se-$t*j,Fe=It(e.x+l*Ht+v*qe,Ae,e.z+p*Ht+d*qe),Re=It(e.x+l*Ht+v*se,Ae,e.z+p*Ht+d*se);Kt(s,Fe,Re,E,E,18);const Zt=se+$t*.016,Ut=qe-$t*.035;Kt(h,It(e.x+l*Ht+v*Ut,Ae+.022,e.z+p*Ht+d*Ut),It(e.x+l*Ht+v*Zt,Ae+.022,e.z+p*Ht+d*Zt),E*1.13,E*1.09,16);const st=It(e.x+l*Ht+v*(se-$t*.006),Ae,e.z+p*Ht+d*(se-$t*.006)),yt=It(e.x+l*Ht+v*(se+$t*.015),Ae,e.z+p*Ht+d*(se+$t*.015));Kt(a,st,yt,E*.68,E*.6,16);const gt=It(e.x+l*Ht+v*(se+$t*.022),Ae,e.z+p*Ht+d*(se+$t*.022));Kt(h,yt,gt,E*.22,E*.16,10)}}as(h,z(-_+.14,_-.14,-I+.16,I-.16,G-.04),z(-_+.1,_-.1,-I+.1,I-.1,G+.08)),n.seed=e.seed;const C=_*.43,N=A||P?-_+.28:-_*.64,V=kt(C,_-.22,.38),B=kt(C,_-.16,.74),F=[x(-_,G+.1,I*.64,G+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),x(-_+.13,G+.03,I*.82,G+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),x(N,G,I*.89,G+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),x(kt(N,C,.34),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),x(kt(N,C,.72),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),x(C,G,I*.89,G+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),x(V,G+.01,I*.88,G+.07,I*.96,.51,I*.98,kt(R,D,.3)-.05,I*.93,kt(R,D,.28),I*.84,kt(R,D,.24)+.048,I*.56),x(B,G+.02,I*.84,G+.08,I*.92,.47,I*.94,kt(R,D,.74)-.04,I*.88,kt(R,D,.74)+.01,I*.78,kt(R,D,.72)+.045,I*.5),x(_-.13,G+.04,I*.76,G+.1,I*.86,.44,I*.89,D-.02,I*.82,D+.025,I*.72,D+.04,I*.44),x(_,G+.09,I*.58,G+.15,I*.69,.41,I*.74,D-.07,I*.68,D-.03,I*.58,D-.015,I*.34)];w(n,F,!0);const H=_*.06,K=P?-_+.34:A?-_+.42:-_*.44,ft=kt(K,H,.52),xt=P?-_+.14:A?-_+.16:-_*.64,Wt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ot=c-.06,he=(Qt,Ht,Ae,$t,se,qe,Fe)=>[k(Qt,Ht,-se),k(Qt,Ae,-qe),k(Qt,$t,-Fe),k(Qt,$t,Fe),k(Qt,Ae,qe),k(Qt,Ht,se)],Gt=kt(T,Ot,.54),re=kt(Tt,Ct,.46)+.025;w(r,[he(xt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),he(kt(xt,K,.65),T-.02,kt(T,Ot,.48),kt(T,Ot,.82),Tt*.94,re*.94,Ct*.96),he(K+.06,T-.02,Gt,Ot-.008,Tt,re,Ct),he(ft,T-.02,Gt+.01,Ot+.006,Tt,re+.01,Ct+.008),he(H-.04,T-.02,Gt,Ot-.01,Tt*.98,re*.98,Ct*.98),he(kt(H,Wt,.58),T-.02,kt(T,Ot,.36),kt(T,Ot,.56),Tt*.94,Tt*.86,Ct*.95),he(Wt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const ye=(Qt,Ht,Ae,$t,se)=>[k(Qt,Ht-.018,-$t),k(Qt,Ht,-$t*.94),k(Qt,kt(Ht,Ae,.68),-kt($t,se,.55)),k(Qt,Ae,-se),k(Qt,Ae,se),k(Qt,kt(Ht,Ae,.68),kt($t,se,.55)),k(Qt,Ht,$t*.94),k(Qt,Ht-.018,$t)];w(n,[ye(K-.04,Ot-.018,c-.038,Ct*.98,jt*.92),ye(K+.18,Ot+.002,c-.006,Ct+.014,jt+.02),ye(ft,Ot+.012,c+.008,Ct+.018,jt+.025),ye(H-.16,Ot+.004,c-.008,Ct+.012,jt+.015),ye(H+.04,Ot-.02,c-.044,Ct*.97,jt*.9)],!0);for(const Qt of[-1,1]){const Ht=Qt*(Tt*.85),Ae=Qt*(Ct*.96),$t=Qt*(Tt*.96),se=Qt*(Ct*.98);Kt(n,It(...k(Wt,T-.01,Ht)),It(...k(H,Ot,Ae)),.032,.026,8);const qe=kt(K,H,.5);Kt(h,It(...k(qe,T-.01,$t)),It(...k(qe,Ot,se)),.03,.026,8),Kt(n,It(...k(xt+.05,T-.01,$t)),It(...k(K+.04,Ot,se)),.052,.042,8);const Fe=C-.16,Re=It(...k(Fe,T+.01,Qt*(I*.91))),Zt=It(...k(Fe-.03,T+.048,Qt*(I+.1)));Kt(h,Re,Zt,.016,.014,6);const Ut=Math.min(Qt*(I+.03),Qt*(I+.14)),st=Math.max(Qt*(I+.03),Qt*(I+.14)),yt=Math.min(Qt*(I+.045),Qt*(I+.125)),gt=Math.max(Qt*(I+.045),Qt*(I+.125));as(n,z(Fe-.08,Fe+.02,Ut,st,T+.018),z(Fe-.06,Fe+.01,yt,gt,T+.095))}as(h,z(_-.09,_-.002,-.44,.44,G+.08),z(_-.1,_+.004,-.4,.4,G+.18)),as(h,z(_-.09,_+.005,-.33,.33,D-.155),z(_-.11,_-.008,-.3,.3,D-.055));for(const Qt of[-1,1]){const Ht=Qt*.33,Ae=Qt*(I*.77),$t=Qt*(I*.95),se=Math.min(Ht,Ae),qe=Math.max(Ht,Ae),Fe=D-.135,Re=D-.048;as(h,z(_-.11,_+.002,se,qe,Fe-.014),z(_-.13,_-.012,se,qe,Re+.014));const Zt=Qt>0?[k(_+.008,Fe,Ht),k(_-.045,Fe+.01,Ae)]:[k(_-.045,Fe+.01,Ae),k(_+.008,Fe,Ht)],Ut=Qt>0?[k(_-.012,Re,Ht),k(_-.07,Re+.015,Ae)]:[k(_-.07,Re+.015,Ae),k(_-.012,Re,Ht)];i.quad(Zt[1],Zt[0],Ut[0],Ut[1]);const st=k(_-.045,Fe+.01,Ae),yt=k(_-.23,Fe+.042,$t),gt=k(_-.07,Re+.015,Ae),_t=k(_-.26,Re+.048,$t);Qt>0?i.quad(yt,st,gt,_t):i.quad(st,yt,_t,gt);const Ft=Qt*(I*.81),Rt=Qt*(I*.965),Nt=W-.21,ae=W-.09,Jt=Math.min(Ht,Ft),ce=Math.max(Ht,Ft);as(h,z(-_-.006,-_+.08,Jt,ce,Nt-.012),z(-_+.006,-_+.095,Jt,ce,ae+.012));const oe=k(-_-.01,Nt,Ht),ve=k(-_+.042,Nt+.01,Ft),de=k(-_+.01,ae,Ht),Be=k(-_+.064,ae+.01,Ft);Qt>0?f.quad(oe,ve,Be,de):f.quad(ve,oe,de,Be);const we=k(-_+.23,Nt+.025,Rt),te=k(-_+.24,ae+.025,Rt);Qt>0?f.quad(ve,we,te,Be):f.quad(we,ve,Be,te)}as(h,z(-_-.002,-_+.09,-I*.6,I*.6,G+.08),z(-_+.008,-_+.1,-I*.64,I*.64,G+.17)),as(i,z(_-.025,_+.01,-.23,.23,G+.16),z(_-.03,_+.008,-.23,.23,G+.255)),as(i,z(-_-.01,-_+.025,-.23,.23,G+.2),z(-_-.008,-_+.03,-.23,.23,G+.295))}function Pr(t,o,e,n,r,s,a,h,i,f,m){const u=e(t),c=e(o.base.ironBlack),l=e(o.tyre),p=-a,v=s,d=m??At(n,r),g=h*.5,b=i*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=n+s*S*(g-.16)+p*k*(b-.16),w=r+a*S*(g-.16)+v*k*(b-.16);Kt(l,It(z-s*.03,d+.1,w-a*.03),It(z+s*.03,d+.1,w+a*.03),.1,.1,8)}const y=(S,k,z)=>[n+s*S+p*z,d+k,r+a*S+v*z];as(u,[y(-g+.07,.18,-b+.07),y(g-.07,.18,-b+.07),y(g-.07,.18,b-.07),y(-g+.07,.18,b-.07)],[y(-g+.02,f-.16,-b+.02),y(g-.02,f-.16,-b+.02),y(g-.02,f-.16,b-.02),y(-g+.02,f-.16,b-.02)]),Y0(u,n,r,s,a,-g-.02,g+.02,-b-.02,b+.02,d+f-.16,d+f-.08),as(u,[y(-g,f-.08,-b),y(g,f-.08,-b),y(g,f-.08,b),y(-g,f-.08,b)],[y(-g+.1,f,-b+.08),y(g-.1,f,-b+.08),y(g-.1,f,b-.08),y(-g+.1,f,b-.08)]);for(const S of[-1,1])Kt(c,It(n+s*S*(g-.02),d+f*.56,r+a*S*(g-.02)),It(n+s*S*(g+.07),d+f*.56,r+a*S*(g+.07)),.032,.028,6);Y0(c,n,r,s,a,-g*.6,g*.6,b+.01,b+.05,d+f-.14,d+f-.1)}function Xp(t,o,e,n,r,s){const a=o(t.greenIgloo),h=o(t.base.ironBlack),i=o(t.base.steel),f=At(e,n);Kt(h,It(e,f-.08,n),It(e,f+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let p=0;p+1<m.length;p++)Kt(a,It(e,f+m[p][0],n),It(e,f+m[p+1][0],n),m[p][1],m[p+1][1],12);Kt(i,It(e,f+1.63,n),It(e,f+1.78,n),.06,.04,8);const u=Math.hypot(r,s)||1,c=r/u,l=s/u;Kt(h,It(e+c*.56,f+1.16,n+l*.56),It(e+c*.69,f+1.2,n+l*.69),.14,.13,10)}function Zp(t,o,e,n,r,s){const a=o(t.base.timberBench),h=o(t.base.ironBlack),i=At(e,n),f=Math.hypot(r,s)||1,m=r/f,c=s/f,l=-m,p=1.55;for(let v=0;v<4;v++){const d=-.15+v*.105;Y0(a,e,n,c,l,-p*.5,p*.5,d-.044,d+.044,i+.425,i+.458)}for(let v=0;v<3;v++){const d=-.22-v*.025,g=i+.54+v*.115;Y0(a,e,n,c,l,-p*.5,p*.5,d-.016,d+.016,g,g+.088)}for(const v of[-p*.5+.14,p*.5-.14])Y0(h,e,n,c,l,v-.024,v+.024,.15,.2,i-.08,i+.44),Y0(h,e,n,c,l,v-.024,v+.024,-.25,-.2,i-.08,i+.86),Y0(h,e,n,c,l,v-.02,v+.02,-.22,.19,i+.39,i+.43),Y0(h,e,n,c,l,v-.022,v+.022,-.22,.18,i+.61,i+.645),Y0(h,e,n,c,l,v-.018,v+.018,.14,.18,i+.43,i+.62)}function Kp(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.base.ceramicWhite),i=o(t.base.ironBlack),f=o(t.carGlass),m=At(e,n),u=Math.hypot(r,s)||1,c=r/u,l=s/u,p=l,v=-c,d=3.25;Kt(a,It(e,m-.15,n),It(e,m+d,n),.042,.036,10);const g=m+.84,b=m+2.28;Y0(a,e,n,p,v,-.37,.37,.04,.072,g-.02,b+.02),Y0(h,e,n,p,v,-.34,.34,.072,.08,g,b),Y0(h,e,n,p,v,-.34,.34,.032,.04,g,b),Y0(i,e,n,p,v,-.055,.055,.02,.14,m+2.7,m+2.79);const y=m+d;Kt(i,It(e,y-.02,n),It(e+c*.42,y+.13,n+l*.42),.034,.028,6);const S=e+c*.44,k=n+l*.44,z=y+.14,w=(x,P,A)=>[S+p*x+c*A,z+P+A*.3,k+v*x+l*A];as(i,[w(-.14,-.025,-.34),w(.14,-.025,-.34),w(.14,-.025,.34),w(-.14,-.025,.34)],[w(-.14,.025,-.34),w(.14,.025,-.34),w(.14,.025,.34),w(-.14,.025,.34)]),as(f,[w(-.12,.025,-.31),w(.12,.025,-.31),w(.12,.025,.31),w(-.12,.025,.31)],[w(-.12,.034,-.31),w(.12,.034,-.31),w(.12,.034,.31),w(-.12,.034,.31)]),as(h,[w(-.1,-.034,.02),w(.1,-.034,.02),w(.1,-.034,.3),w(-.1,-.034,.3)],[w(-.1,-.024,.02),w(.1,-.024,.02),w(.1,-.024,.3),w(-.1,-.024,.3)])}function Jp(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.disabledBlue),i=o(t.sign("wheelchair")),f=At(e,n),m=Math.hypot(r,s)||1,u=r/m,c=s/m,l=c,p=-u,v=2.15;Kt(a,It(e,f-.14,n),It(e,f+v,n),.032,.03,12);const d=.25,g=f+v-.5,b=f+v;Y0(a,e,n,l,p,-d,d,.024,.042,g,b),Y0(h,e,n,l,p,-.242,d-.008,.042,.05,g+.008,b-.008);const y=(k,z,w)=>[e+l*k+u*w,z,n+p*k+c*w],S=d-.008;i.quadUV(y(-S,g+.008,.052),y(S,g+.008,.052),y(S,b-.008,.052),y(-S,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Qp(t,o){var f;const e=Xt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),i=bc(e,.55,(m,u,c,l,p)=>Kt(n,m,u,c,l,p),(m,u,c,l,p,v,d)=>zc(h,m,u,c,l,p,v,d));{const[m,u]=Xr,c=.16;p2(a,h,e,m,u,4.45,.85,.78,36,c,.14,.4);const l=ln.island.tallPalm;an(r,s,h,e,l.x,l.z,l.height,18);const p=ln.island.euphorbia;Np(n,s,e,p.x,p.z,p.height,c);for(const v of ln.island.plants){const[d,g]=v.at;Ta(r,s,h,e,d,g,v.scale,c)}for(const[v,d,g]of[[m+1.55,u-1.25,.95],[m-1.35,u+1.85,.85],[m+2,u+.15,.8]])ri(n,h,e,v,d,g,c)}{const m=ln.centreRowPalms.items,u=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<H1.length;z++){const[w,x]=H1[z],P=(f=m[z])==null?void 0:f.at,A=Number.isFinite(w)?w:P?P[0]:-80,E=Number.isFinite(x)?x:P?P[1]:-30;an(r,s,h,e,A,E,u[z%u.length],16)}Bp(a,h,e);const c=va.junctionLawn,[l,p]=k0(c.pollardedTree.s,c.pollardedTree.o);Up(n,e,l,p);{const[z,w]=k0(129.6,-6.4),x=At(z,w),P=(_,G,T)=>It(z+_,x+G,w+T);Fo(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const _ of E){const G=M(e,.95,1.35),T=A.clone().add(It(Math.cos(_)*G*.55,M(e,.45,.72),Math.sin(_)*G*.55)),R=A.clone().add(It(Math.cos(_)*G,M(e,.95,1.32),Math.sin(_)*G));Fo(n,[A,T,R],[.095,.062,.028],8,2),ja(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const W=D*2.39996+e()*.4,C=M(e,-.25,.85),N=Math.cos(C),V=It(Math.cos(W)*N,Math.sin(C),Math.sin(W)*N),B=R.clone().addScaledVector(V,M(e,.12,.58)),F=M(e,.24,.36);no(h,B,V,F,F*.58,M(e,-1,1),.03,M(e,.38,.78))}}ja(a,z,x+3.2,w,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+e()*.35,T=M(e,.15,1.45),R=It(z+Math.cos(G)*T,x+M(e,2.85,3.68),w+Math.sin(G)*T),D=It(Math.cos(G)*.75,M(e,.1,.85),Math.sin(G)*.75),W=M(e,.24,.38);no(h,R,D,W,W*.56,M(e,-1.1,1.1),.03,M(e,.4,.8))}const[j,I]=k0(129.1,-7.2);Da(s,h,e,j,I,.52)}const[v,d]=k0(c.featheryTree.s,c.featheryTree.o);rn(n,h,e,v,d,4.6,2.1,.34,.74,.18,5);const[g,b]=k0(c.birdOfParadise.s,c.birdOfParadise.o);Da(s,h,e,g,b,.8);const[y,S]=va.junctionLantern.at,k=Math.max(.14,ai(y,S)+.055-At(y,S));u2(t,o,y,S,va.junctionLantern.height,k);for(const z of ln.westStripTrees.items){const[w,x]=z.at,P=ai(w,x);z.kind==="palm"?an(r,s,h,e,w,x,9.4*z.scale,16,P):rn(n,h,e,w,x,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,w]of[[10,24],[32,46],[54,68],[82,95]])Sr(a,n,h,e,[gn(z,3.65),gn(w,3.65)],.55,.65,!1,0,.16,.38,ai)}{const m=o(t.plaster),u=o(t.base.timberDark),c=o(t.base.ironBlack),l=-42.75,p=-41.25,v=7.75,[d,g]=io(0,0),[b,y]=io(0,-1),S=Math.hypot(b-d,y-g)||1,k=(b-d)/S,z=(y-g)/S,w=(G,T)=>{const R=Math.abs(T-G),D=[],W=Math.max(2,Math.round(R/4));for(let F=0;F<=W;F++)D.push(io(kt(G,T,F/W),v));Za(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,N=T-.4;if(N<=C)return;const B=Math.max(2,Math.round((N-C)/1.18)+1);for(let F=0;F<B;F++){const H=B>1?F/(B-1):.5,K=kt(C,N,H),ft=F===0||F===B-1,xt=ft?.04:M(e,0,.16),[Wt,Tt]=io(K,v+xt),Ct=5.1+.55*Math.sin(K*.14+.5)+.32*Math.cos(K*.33)+M(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ot=ft?.6:M(e,.6,.7);Hp(a,h,e,Wt,Tt,jt,Ot,k,z)}};w(-98,l-.38),w(p+.38,-11.2);{const G=io(l,v),T=io(p,v),R=T[0]-G[0],D=T[1]-G[1],W=Math.hypot(R,D)||1,C=R/W,N=D/W,V=io((l+p)*.5,v),B=At(V[0],V[1]);for(const H of[l-.18,p+.18]){const[K,ft]=io(H,v-.1),xt=At(K,ft);Y0(m,K,ft,C,N,-.18,.18,-.2,.2,xt-.16,xt+2.28),Y0(m,K,ft,C,N,-.22,.22,-.24,.24,xt+2.28,xt+2.36)}const F=9;for(let H=0;H<F;H++){const K=kt(-W*.48,W*.48,H/F),ft=kt(-W*.48,W*.48,(H+.86)/F);Y0(u,V[0],V[1],C,N,K,ft,-.028,.028,B+.05,B+2.02)}Y0(u,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+.35,B+.47),Y0(u,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),Y0(c,V[0],V[1],C,N,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,T,R,D]of x)$p(n,h,e,G,T,R,D,.34);for(const G of ln.eastRoadTrees.items.slice(0,4)){const[T,R]=G.at;rn(n,h,e,T,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];an(r,s,h,e,P,A,11.2,18,At(P,A)+.195);const[E,j]=io(3.45,-5.6),[I,_]=io(8.2,-4.4);an(r,s,h,e,E,j,11.8,18),an(r,s,h,e,I,_,10.6,16)}{const m=ss.parterre.corners,[u,c,l,p]=m,v=(u[0]+c[0]+l[0]+p[0])/4,d=(u[1]+c[1]+l[1]+p[1])/4,g=c[0]-u[0],b=c[1]-u[1],y=Math.hypot(g,b)||1,S=g/y,k=b/y,z=p[0]-u[0],w=p[1]-u[1],x=Math.hypot(z,w)||1,P=z/x,A=w/x,E=y*.5,j=x*.5,I=(Zt,Ut)=>[v+S*Zt+P*Ut,d+k*Zt+A*Ut],_=ss.parterre.hedge.inset,G=E-_,T=j-_,R=-j+1.2;Sr(a,n,h,e,[I(-G,R),I(G,R),I(G,T),I(-G,T)],.55,.65,!0,.04,.14,.36,At,[2*G,2*T,2*G,2*T]);const[D,W]=ss.parterre.fountain.centre;p2(a,h,e,D,W,ss.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Zt of[-1,1])for(const Ut of[-1,1]){const st=[I(Zt*(G-1.15),Ut*(T-1.25)),I(Zt*.9,Ut*(T-1.25)),I(Zt*.9,Ut*3.8),I(Zt*(G-1.15),Ut*1.6)];Sr(a,n,h,e,st,.32,.44,!0,.04,.14,.38);const[yt,gt]=I(Zt*(G-2),Ut*(T-2.3));i.shrub(It(yt,At(yt,gt)-.1,gt),Zt*2+Ut,.52,.55,1.68)}const[C,N]=ss.parterre.nwCorner.topiaryAt,V=At(C,N);Kt(n,It(C,V-.14,N),It(C,V+.55,N),.13,.1,8),Kt(a,It(C,V+.42,N),It(C,V+1.38,N),.56,.54,12);for(let Zt=0;Zt<18;Zt++){const Ut=Zt/18*Math.PI*2,st=V+.48+Zt%3*.32;ac(n,h,e,It(C,st,N),It(Math.cos(Ut),.25,Math.sin(Ut)).normalize(),.52,.22,.12,4,.12,.34)}const[B,F]=ss.parterre.nwCorner.yuccaAt;ri(n,h,e,B,F,.72);const H=.18;Za(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,H,.12,.38,2),Za(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,H,.12,.38,2);for(const Zt of ln.southEnd.plants){const[Ut,st]=Zt.at;Zt.kind==="norfolk_pine"?Op(n,a,h,e,Ut,st,13.5):Zt.kind==="fan_palm"?Ta(r,s,h,e,Ut,st,Zt.scale,H):Zt.kind==="bird_of_paradise"?Da(s,h,e,Ut,st,Zt.scale*1.12,H):an(r,s,h,e,Ut,st,9.2*Zt.scale,16,At(Ut,st)+H)}Da(s,h,e,-47.4,32.2,1.18,H),Da(s,h,e,-48.6,33.3,1.05,H),Ta(r,s,h,e,-49.7,33.6,.88,H),Ta(r,s,h,e,-55.4,34.6,.86,H),ri(n,h,e,-47,32.5,.78,H);const xt=ss.courtyard;rn(n,h,e,xt.shadeTree.at[0],xt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),an(r,s,h,e,xt.officePalm.at[0],xt.officePalm.at[1],10.6,16);for(const Zt of xt.southPalms)Ta(r,s,h,e,Zt.at[0],Zt.at[1],Zt.scale);const[Wt,Tt]=wo.binYard.front,Ct=Tt[0]-Wt[0],jt=Tt[1]-Wt[1],Ot=Math.hypot(Ct,jt)||1,he=Ct/Ot,Gt=jt/Ot,re=-.8547,ye=.5191,Qt=(Zt,Ut)=>[Wt[0]+he*Zt+re*Ut,Wt[1]+Gt*Zt+ye*Ut],Ht=At((Wt[0]+Tt[0])*.5,(Wt[1]+Tt[1])*.5),Ae=Ht+2.72;for(const[Zt,Ut]of[[3.75,.34],[10.4,-.32]]){const[st,yt]=Qt(Zt,Ut),[gt,_t]=Qt(Zt+.15,Ut*.6),[Ft,Rt]=Qt(Zt+.3,.02),Nt=It(st,At(st,yt)-.16,yt),ae=It(gt,Ht+1.35,_t),Jt=It(Ft,Ae+.12,Rt);Fo(n,[Nt,ae,Jt],[.09,.068,.05],10,2)}{const[Ut,st]=Qt(.25,.04);let yt=It(Ut,Ae+.12,st);for(let gt=1;gt<=12;gt++){const _t=kt(.25,13.85,gt/12),[Ft,Rt]=Qt(_t,.05+.08*Math.sin(_t*1.1)),Nt=It(Ft,Ae+.12+.07*Math.cos(_t*1.4),Rt);Kt(n,yt,Nt,.042,.034,6),yt=Nt}}const $t=36;for(let Zt=0;Zt<$t;Zt++){const Ut=Zt/($t-1),st=kt(.28,13.82,Ut),[yt,gt]=Qt(st,.1+.07*Math.sin(st*1.35)),_t=Math.exp(-Math.pow((st-4.8)/2.6,2))*.14,Ft=.8+.15*Math.sin(st*.85+.3)+.1*Math.cos(st*1.95-.6)+_t+M(e,-.05,.05),Rt=Math.max(.62,Math.min(1.12,Ft)),Nt=M(e,.44,.62);ja(a,yt+re*.06,Ae+Rt*.36,gt+ye*.06,.34,Rt*.42,.34,8,5);for(let Jt=0;Jt<32;Jt++){const ce=Jt*2.39996+e()*.45,oe=M(e,-.12,.96),ve=Math.cos(oe),de=It(Math.cos(ce)*ve,Math.sin(oe),Math.sin(ce)*ve),Be=M(e,-.34,.34),we=M(e,-.32,Nt*.82),te=M(e,.02,Rt*.92),We=It(yt+he*Be+re*we,Ae+te,gt+Gt*Be+ye*we),o0=Jt%6===0,Je=o0?M(e,.12,.17):M(e,.14,.2);no(h,We,de,Je,Je*M(e,.62,.78),M(e,-1.3,1.3),Je*.13,o0?M(e,1.06,1.44):M(e,.22,.62))}const ae=.44+.08*Math.sin(st*1.4+.9)+M(e,-.05,.06);for(let Jt=0;Jt<16;Jt++){const ce=(Jt+M(e,.05,.95))/16,oe=-ce*ae,ve=kt(.4,.16,ce)+M(e,-.05,.07),de=M(e,-.26,.26),Be=It(yt+he*de+re*ve,Ae+.14+oe,gt+Gt*de+ye*ve),we=It(re*M(e,.32,.78)+he*M(e,-.45,.45),M(e,-.96,-.22),ye*M(e,.32,.78)+Gt*M(e,-.45,.45)),te=Jt%6===1,We=te?M(e,.11,.16):M(e,.13,.19);no(h,Be,we,We,We*M(e,.6,.76),M(e,-1.1,1.1),We*.13,te?M(e,1.06,1.44):M(e,.22,.6))}for(let Jt=0;Jt<7;Jt++){const ce=(Jt+.5)/7,oe=It(yt-re*M(e,.18,.36)+he*M(e,-.22,.22),Ae+.14-ce*.36,gt-ye*M(e,.18,.36)+Gt*M(e,-.22,.22)),ve=It(-re*.55+he*M(e,-.35,.35),M(e,-.75,.15),-ye*.55+Gt*M(e,-.35,.35)),de=Jt===0,Be=M(e,.13,.19);no(h,oe,ve,Be,Be*.68,M(e,-1,1),Be*.12,de?M(e,1.08,1.42):M(e,.24,.56))}}const se=wo.binStoreDetails.front.shrub;Sr(a,n,h,e,[Qt(se.from,.48),Qt(se.to,.48)],se.depth,se.height,!1,0,.12,.34);const qe=wo.binStoreDetails.front.planter,[Fe,Re]=Qt(qe.t,.375);i.shrub(It(Fe,Ht+.42,Re),9.1,qe.plantHeight,.42,1.24)}{const[m]=Do.barriers;g2(t,o,th),m.bollard&&m2(t,o,m.bollard[0],m.bollard[1],.87),g2(t,o,eh);const[u,c]=us.lantern.at;u2(t,o,u,c,3.55,.05);{const $t=cn.frame.origin,se=cn.frame.toward,qe=c0($t,[se[0]-$t[0],se[1]-$t[1]]),Fe=(Re,Zt)=>pt(qe,Re,1.25);Za(a,h,e,[Fe(.85),Fe(3.55),Fe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const $t=us.juanGrisMouth.planter,[se,qe]=$t.at,Fe=At(se,qe);i.climber(It(se,Fe+$t.height-.12,qe),It(se-.15,Fe+1.05,qe-.1),It(se-.42,Fe+1.78,qe-.2),1.26);for(let Re=0;Re<26;Re++){const Zt=Re/26,Ut=It(se-Zt*.48+M(e,-.18,.18),Fe+$t.height+.16+Zt*1.18,qe-Zt*.22+M(e,-.12,.18)),st=It(M(e,-.6,.6),M(e,-.35,.75),M(e,.2,.9)),yt=Re%4===0,gt=yt?M(e,.11,.16):M(e,.12,.18);no(h,Ut,st,gt,gt*.68,M(e,-1.1,1.1),.02,yt?M(e,1.06,1.44):M(e,.24,.58))}}{rn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const $t=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[se,qe]=us.juanGrisMouth.plaque.face;for(let Re=0;Re+1<$t.length;Re++){const Zt=$t[Re],Ut=$t[Re+1],st=4;for(let yt=0;yt<st;yt++){const gt=(yt+.5)/st,_t=kt(Zt[0],Ut[0],gt)-se*.14,Ft=kt(Zt[1],Ut[1],gt)-qe*.14,Rt=At(_t,Ft)+1.96;ja(a,_t,Rt+.18,Ft,.28,.22,.28,7,4);for(let Nt=0;Nt<19;Nt++){const ae=Nt%4===0,Jt=It(_t+M(e,-.35,.35)+se*M(e,-.22,.28),Rt+M(e,-.22,.52),Ft+M(e,-.35,.35)+qe*M(e,-.22,.28)),ce=It(se*M(e,-.2,.85)+M(e,-.4,.4),M(e,-.45,.85),qe*M(e,-.2,.85)+M(e,-.4,.4)),oe=ae?M(e,.12,.17):M(e,.13,.2);no(h,Jt,ce,oe,oe*.7,M(e,-1.2,1.2),oe*.12,ae?M(e,1.06,1.44):M(e,.22,.6))}}}const Fe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Re,Zt,Ut]of Fe)an(r,s,h,e,Re,Zt,Ut,16);rn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),rn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const l=.195,p=.22;for(const $t of us.planting){const[se,qe]=$t.at;$t.kind==="bird_of_paradise"?Da(s,h,e,se,qe,$t.scale,l):$t.kind==="cycad"?Ta(r,s,h,e,se,qe,$t.scale*.65,l):$t.kind==="feathery_tree"?rn(n,h,e,se,qe,5.4*$t.scale,2.3*$t.scale,.32,.68,.17,4,At(se,qe)+l):$t.kind==="bougainvillea"&&i.shrub(It(se,At(se,qe)+p-.04,qe),se,1.2*$t.scale,.85*$t.scale,1.28)}{const $t=L2.surfaces.find(Re=>Re.id==="picasso-entry-planter"),se=($t==null?void 0:$t.outline)??[],qe=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Fe=o(t.base.bark);for(const[Re,Zt,Ut]of qe){const st=At(Re,Zt)+p;ja(Fe,Re,st+.02,Zt,Ut*.92,.075,Ut*.92,8,4),ja(a,Re,st+Ut*.32,Zt,Ut*.72,Ut*.42,Ut*.72,8,5);for(let yt=0;yt<22;yt++){const gt=yt*2.39996+e()*.5,_t=Ut*M(e,.1,.95),Ft=st+M(e,.05,Ut*.88),Rt=It(Re+Math.cos(gt)*_t,Ft,Zt+Math.sin(gt)*_t),Nt=It(Math.cos(gt)*M(e,.35,.95),M(e,.25,.95),Math.sin(gt)*M(e,.35,.95)),ae=yt%5===0,Jt=ae?M(e,.09,.14):M(e,.11,.18);no(h,Rt,Nt,Jt,Jt*.72,M(e,-1.1,1.1),.02,ae?M(e,1.08,1.44):M(e,.16,.56))}}for(const[Re,Zt]of se){const Ut=kt(Re,-112,.28),st=kt(Zt,-64.3,.28);if(Math.hypot(Ut- -111.8,st- -64.1)<.42)continue;const yt=At(Ut,st)+p;for(let gt=0;gt<8;gt++){const _t=gt*2.39996+e()*.4,Ft=It(Ut+Math.cos(_t)*.14,yt+M(e,.04,.18),st+Math.sin(_t)*.14),Rt=It(Math.cos(_t)*.7,M(e,.3,.9),Math.sin(_t)*.7),Nt=M(e,.1,.16);no(h,Ft,Rt,Nt,Nt*.7,M(e,-1,1),.018,gt===0?M(e,1.1,1.42):M(e,.18,.54))}}}for(const $t of J2)Yp(t,o,$t);const[v,d]=Do.southRow.points,g=c0(v,[d[0]-v[0],d[1]-v[1]]),[b,y]=pt(g,6.35,2.05);Jp(t,o,b,y,-g.cx,-g.cz);const[S,k]=pt(g,-1.55,1.85);m2(t,o,S,k,.87);const[z,w]=ss.parterre.nwCorner.benchAt;Zp(t,o,z,w,-.85,.52);const[x,P]=ss.parterre.nwCorner.signAt;Kp(t,o,x,P,-.52,-.85);const[A,E]=wo.binYard.front,j=E[0]-A[0],I=E[1]-A[1],_=Math.hypot(j,I)||1,G=j/_,T=I/_,R=wo.frame.east,D=At((A[0]+E[0])*.5,(A[1]+E[1])*.5)+.02,W=wo.binStoreDetails.containers,[C,N,V]=W.size;for(let $t=0;$t<W.count;$t++){const se=kt(W.from,W.to,$t/Math.max(1,W.count-1)),qe=A[0]+G*se+R[0]*W.inward,Fe=A[1]+T*se+R[1]*W.inward;Pr(t.yellowBin,t,o,qe,Fe,G,T,C,N,V,D)}{const $t=o(t.base.ironBlack),se=o(t.base.ceramicWhite),qe=wo.binStoreDetails.inside.lantern,Fe=-11.5+qe.fromNorthWall,[Re,Zt]=io(Fe,-.14),[Ut,st]=io(Fe,-.14-qe.out),yt=Math.min(D+qe.y,D+2.35);Y0($t,Re,Zt,G,T,-.05,.05,-.02,.02,yt-.34,yt+.08),Kt($t,It(Re,yt,Zt),It(Ut,yt,st),.018,.016,6),Kt($t,It(Re,yt-.3,Zt),It(kt(Re,Ut,.72),yt,kt(Zt,st,.72)),.013,.012,5),Kt($t,It(Ut,yt,st),It(Ut,yt+.08,st),.04,.1,6),Kt(se,It(Ut,yt+.08,st),It(Ut,yt+.32,st),.1,.15,6),Kt($t,It(Ut,yt+.32,st),It(Ut,yt+.48,st),.19,.02,6)}const B=[-34.24,9.81],F=[-5.33,43.75],H=Math.hypot(F[0]-B[0],F[1]-B[1])||1,K=(F[0]-B[0])/H,ft=(F[1]-B[1])/H,xt=-ft,Wt=K,Tt=($t,se)=>[B[0]+K*$t+xt*se,B[1]+ft*$t+Wt*se];for(const $t of[17.4,19.3]){const[se,qe]=Tt($t,1.05);Xp(t,o,se,qe,xt,Wt)}const[Ct,jt]=Tt(21.4,1);Pr(t.disabledBlue,t,o,Ct,jt,K,ft,1.32,1.04,1.44);const[Ot,he]=Tt(23.1,1);Pr(t.yellowBin,t,o,Ot,he,K,ft,1.32,1.04,1.44);const[Gt,re,ye]=j1.containers.size,Qt=Math.atan2(49.6-48.9,-6.6- -8),Ht=Math.cos(Qt),Ae=Math.sin(Qt);for(const[$t,se]of j1.containers.centres)Pr(t.greyBin,t,o,$t,se,Ht,Ae,Gt,re,ye);{const[$t,se]=Si,qe=At($t,se),Fe=o(t.blueBollard),Re=o(t.base.ironBlack);rc(Re,$t,qe,se,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Zt=.78,Ut=.136;rc(Fe,$t,qe,se,[[Ut,.015],[Ut,Zt*.36],[Ut,Zt*.52],[Ut,Zt*.64],[Ut,Zt*.8],[Ut,Zt-.048],[Ut*.94,Zt-.024],[Ut*.72,Zt-.008],[Ut*.36,Zt],[0,Zt+.004]],20,1,Zt);const st=xn.eastTerrace.ring,yt=st[3],gt=st[4],_t=gt[0]-yt[0],Ft=gt[1]-yt[1],Rt=Math.hypot(_t,Ft)||1,Nt=_t/Rt,ae=Ft/Rt,Jt=-ae,ce=Nt,oe=(At(yt[0],yt[1])+At(gt[0],gt[1]))*.5,ve=oe+3.6,de=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<de.length;_e++){const Ee=de[_e],Ge=yt[0]+_t*Ee+Jt*1.45,Ce=yt[1]+Ft*Ee+ce*1.45,Ze=It(Ge,ve+M(e,.05,.28),Ce),Le=M(e,.85,1.55),Oe=M(e,.25,.82),Pt=M(e,-.4,.4),ee=It(Ge+Jt*Le*.52+Nt*Pt*.5,Ze.y-Oe*.32,Ce+ce*Le*.52+ae*Pt*.5),Pe=It(Ge+Jt*Le+Nt*Pt,Math.max(oe+2.65,Ze.y-Oe),Ce+ce*Le+ae*Pt);Fo(n,[Ze,ee,Pe],[.016,.01,.005],6,2);for(let ge=0;ge<18;ge++){const pe=.16+.84*(ge/17),ue=pe<.5?Ze.clone().lerp(ee,pe*2):ee.clone().lerp(Pe,(pe-.5)*2),Qe=ge%2===0?1:-1,m0=It(Jt*M(e,.45,.9)+Nt*Qe*M(e,.25,.72),M(e,-.75,.15),ce*M(e,.45,.9)+ae*Qe*M(e,.25,.72)),u0=M(e,.12,.19);no(h,ue,m0,u0,u0*M(e,.24,.34),M(e,-.9,.9),.014,M(e,.34,.68))}}{const _e=yt[0]+_t*.68-Jt*2.8,Ee=yt[1]+Ft*.68-ce*2.8;rn(n,h,e,_e,Ee,7.6,2.5,.1,.34,.24,5)}const Be=xi.points,we=Be[1],te=Be[2],We=te[0]-we[0],o0=te[1]-we[1],Je=Math.hypot(We,o0)||1,v0=We/Je,ne=o0/Je,be=ne,Te=-v0,Ie=1.95;for(let _e=0;_e<12;_e++){const Ee=kt(.42,.94,_e/11),Ge=we[0]+We*Ee-be*.48,Ce=we[1]+o0*Ee-Te*.48,Le=At(Ge,Ce)+Ie,Oe=M(e,.32,.86),Pt=It(Ge+be*.26,Le+Oe*.55,Ce+Te*.26);Kt(n,It(Ge,Le-.5,Ce),Pt,.022,.01,5);for(let ee=0;ee<14;ee++){const Pe=ee*2.39996+e()*.5,ge=It(Ge+v0*M(e,-.35,.35)+be*M(e,-.05,.42),Le+M(e,-.04,Oe),Ce+ne*M(e,-.35,.35)+Te*M(e,-.05,.42)),pe=It(be*M(e,.2,.85)+v0*Math.cos(Pe)*.55,M(e,.15,.95),Te*M(e,.2,.85)+ne*Math.cos(Pe)*.55),ue=ee===0&&_e%2===0,Qe=M(e,.11,.18);no(h,ge,pe,Qe,Qe*M(e,.42,.64),M(e,-1,1),.018,ue?M(e,1.08,1.42):M(e,.18,.58))}}}}}function tu(t,o){const e=new So;e.name="X3";const n=Cp(t),r=new Map;function s(a){let h=r.get(a);return h||(h=new Ye,r.set(a,h)),h}Lp(n,s,o),Dp(n,s),Qp(n,s);for(const[a,h]of r){if(h.vertexCount===0)continue;const i=new r0(h.build(),a);i.receiveShadow=!0,i.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",i.name="X3-"+(a.name||"mesh"),e.add(i)}return pp&&e.add(gp(t,o)),e}function eu(t,o){const e=Xt(2446),n=o(t.bark),r=o(Ue({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=bc(e,.65,(c,l,p,v,d)=>Kt(n,c,l,p,v,d),(c,l,p,v,d,g,b)=>{const y=new at(-Math.sin(l),0,Math.cos(l)).multiplyScalar(v*.5),S=c.clone().add(new at(Math.cos(l)*p,d-g,Math.sin(l)*p)),k=c.clone().lerp(S,.48);k.y+=g*.26,r.seed=b,r.quad(F0(c),F0(k.clone().add(y)),F0(S),F0(k.sub(y)))}),{pollardedTree:a,floweringShrub:h,lantern:i}=va.furtherNorthLawn,f=h0(a.s,a.o,M0+1.78);Kt(n,h0(a.s,a.o,M0),f,.21,.16,9);for(let c=0;c<7;c++){const l=h0(a.s+.48*Math.cos(c*2.4),a.o+.46*Math.sin(c*2.4),M0+2.25+e()*.44);Kt(n,f,l,.11,.064,8),s.shrub(l,c,.42,.21)}s.shrub(h0(h.s,h.o,M0),h.s,h.height,h.radius,1.2);for(const c of[-1,1])s.climber(h0(104.2+c*.83,-4.35,M0),h0(104.2+c*.76,-4.38,1.43),h0(104.2+c*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);Kt(m,h0(i.s,i.o,M0),h0(i.s,i.o,i.height+M0),.048,.033,10),Kt(m,h0(i.s,i.o,i.height+M0),h0(i.s,i.o,i.height+M0+.08),.09,.2,8),Kt(o(t.ceramicWhite),h0(i.s,i.o,i.height+M0+.08),h0(i.s,i.o,i.height+M0+.35),.15,.21,8),Kt(m,h0(i.s,i.o,i.height+M0+.35),h0(i.s,i.o,i.height+M0+.55),.26,.017,8);const u=o(t.timberGreen);for(const c of va.candelabraCacti.items){const l=h0(c.s,c.o,.88);Kt(n,h0(c.s,c.o,-.36),l,c.trunkRadius,c.trunkRadius*.68,9);for(let p=0;p<22;p++){const v=p*2.4,d=(.12+.32*e())*c.spread,g=c.s+Math.cos(v)*d,b=c.o+Math.sin(v)*d*.68,y=h0(g,b,1.5+e()*.61),S=h0(g,b,c.height-.9*e());Kt(u,l,y,.105,.086,6),Kt(u,y,S,.091,.045,6);const k=h0(g+.19*Math.cos(v),b+.19*Math.sin(v),y.y+.35);Kt(u,y,k,.071,.056,6),Kt(u,k,h0(g+.19*Math.cos(v),b+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return s}function ou(t,o){const e=new So;e.name="E1";const n=new Map;function r(p){return n.has(p)||n.set(p,new Ye),n.get(p)}function s(p,v,d){const[g,b]=k0(p,v);return[g,d,b]}function a(p,v,d,g,b,y,S,k=S){Vo(r(p),[s(v,g,S),s(v,b,S),s(d,b,k),s(d,g,k)],0,y)}const h=r(o),i=[[Oa,0],[Oa+.5,-.012],[90.8,-.012],[93.1,M0-.014],[e1,M0-.014]];for(let p=1;p<i.length;p++){const[v,d]=i[p-1],[g,b]=i[p];h.quad(s(v,-6,0),s(v,-5,d),s(g,-5,b),s(g,-6,0)),h.quad(s(v,-5,d),s(v,2,d),s(g,2,b),s(g,-5,b)),h.quad(s(v,2,d),s(v,3,0),s(g,3,0),s(g,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const f=Nh();a(f,Oa,y1,-.95,.95,-.4,0),a(f,y1,W1,M1,.95,-.4,0,M0);for(const[p,v]of[y1,ha[1],ha[0]].entries()){const d=[ha[1],ha[0],W1][p],g=Ca((v+d)/2,-.4);a(t.stucco,v,d,-.95,M1,-.4,g-.032);const b=p===2?d:d-.085;a(f,v,b,-.95,M1,g-.032,g),b<d&&a(t.junctionStone,b,d,-.95,M1,g-.032,g)}a(f,W1,96.6,-.95,.95,-.4,M0),a(f,94.6,96.6,-2,-.95,-.4,M0),a(f,96.6,e1,-.95,.95,-.4,M0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,M0);const m=Lc.gardenWall;a(t.stucco,...qa(m.s),-4.76,-4.54,-.4,M0+m.heightStart,M0+m.heightEnd),a(t.stucco,...qa(m.s),-4.23,-4.07,-.4,M0+.15,M0+.38),a(t.stucco,Oa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ca(93,.6));for(const p of[83.5,90]){a(t.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,p-.45+v*.114,p-.344+v*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const v=m.door.s-.575+p*.048,d=g=>Math.sqrt(Math.max(0,g*g-(v+.024-m.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,M0,M0+1.58+d(.58)),Math.abs(v+.024-m.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,M0,M0+1.49+d(.46))}const u=eu(t,r);for(const p of Oi.planters){const[v,d]=p.s;if(v<71||d>e1)continue;const[g,b]=[...p.o].sort((k,z)=>k-z),y=k=>Math.max(Ca(k,g),Ca(k,b),Ca(k,.5))+p.height,S=[v,y1,...ha.slice().reverse(),d].filter(k=>k>=v&&k<=d);for(let k=1;k<S.length;k++){const z=S[k-1],w=S[k];a(t.painted,z,w,g,b,-.4,y(z),y(w));const x=Math.min(.055,(b-g)*.2);a(t.soil,z+.025,w-.025,g+x,b-x,-.38,y(z)+.006,y(w)+.006);const P=p.height>.3||p.id==="cervantes-alberto-corner-bed";P&&p.coping!=="brick"&&a(t.foliageCore,z+.008,w-.008,g+.074,b-.074,Math.min(y(z),y(w)),y(z)+.89,y(w)+.89);const A=Math.ceil((w-z)/.5);for(let E=0;E<A;E++){const j=(E+.5)/A,I=z+(w-z)*j,_=h0(I,(g+b)/2,y(z)*(1-j)+y(w)*j);u.shrub(_,I,p.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-g)*.4),P?0:1.25)}}p.coping==="brick"&&a(t.terracotta,v,d,g-.015,g+.135,y(v),y(v)+.038)}const c=Lc.seatPillar;a(t.stucco,...qa(c.s),-1.8,-.95,-.4,M0+c.seatHeight),a(t.stucco,...qa(c.s),-1.8,-1.37,M0+c.seatHeight,M0+c.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,M0+c.pillarHeight,M0+c.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,M0+.54,M0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,M0+.57,M0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,M0+1.15,M0+1.36);const l=Lc.brickSteps;for(let p=0;p<l.risers;p++){const v=-.95-p*.28,d=M0+l.totalRise*(p+1)/l.risers;a(t.painted,...qa(l.s),v-.28,v,-.4,d-.036);for(let g=0;g<6;g++){const b=l.s[0]+g*.126;a(t.terracotta,b,b+.124,v-.28,v+.015,d-.036,d)}}a(t.terracotta,...qa(l.s),-2.18,-1.79,-.4,M0+l.totalRise);for(const[p,v]of n){const d=new r0(v.build(),p);d.receiveShadow=!0,d.castShadow=p!==o,d.name="E1-"+p.name,e.add(d)}return e.add(tu(t,o)),e}function qa(t){return[t[0],t[1]]}function su({x0:t,x1:o,z0:e,z1:n}){const[r,s]=k0(71.7,-6),[a,h]=k0(123,-6),[i,f]=k0(123,3),[m,u]=k0(71.7,3),c=Math.min(n,Co.z1),l=new dn([[t,-n],[t,-e],[-118,-e],[a,-h],[r,-s],[m,-u],[i,-f],[-84,-34],[-84,-c],[o,-c],[o,-n]].map(([p,v])=>new W0(p,v)));return new e3(l).rotateX(-Math.PI/2)}function nu(t){const o=new So;o.name="D2";const e=Ue({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new Ye),n.get(b)}function s(b,y,S=Wn(b)){const[k,z]=pa(b,y);return[k,S,z]}const a=[[-70,2],[-2,2],[...qn(...k0(2,-1.03))],[...qn(...k0(2,1.03))],[2,6.49],[44,6.49],[...qn(...tn(0,-1))],[...qn(...tn(0,1))],[...qn(...tn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[y,S]=a[b-1],[k,z]=a[b];r(e).quadUV(s(y,-2.4),s(k,-2.4),s(k,z),s(y,S),[y,-2.4],[k,-2.4],[k,z],[y,S]),r(t.stucco).quad(s(y,S),s(k,z),s(k,z,0),s(y,S,0))}function h(b,y,S,k,z,w,x){const[P,A]=pa((y+S)/2,(k+z)/2);r(b).obox(P,A,Zr.ax,Zr.az,S-y,z-k,w,x)}for(let b=-70;b<105;b++){const y=Wn(b);h(t.painted,b,b+1,-2.46,-2.19,0,y+.12),h(t.stucco,b,b+1,-2.65,-2.4,y+.1,y+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),y+.4,y+1.96+.05*Math.sin(b))}const i=Xt(2269),f=new Qi(new zs(1,1),t.foliageCore,352),m=new o3;for(let b=0;b<16;b++){const y=-64+b*11+i()*3,S=6+i()*5;h(t.bark,y-.17,y+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[w,x]=pa(y+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));m.position.set(w,S-1.6+i()*3.6,x),m.scale.set(1.1+i(),1.35+i()*1.7,1.1+i()),m.rotation.set(.22*i(),z,.33*i()),m.updateMatrix(),f.setMatrixAt(b*22+k,m.matrix)}}f.name="D2-west-screen",f.castShadow=f.receiveShadow=!0,o.add(f);for(const[b,y]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(y,-35,-.12),s(y,48,-.12),s(b,48,-.12));for(const[b,y]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(y,2),s(y,6.5),s(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const y=Wn(b);if(h(t.painted,b,b+1,6.46,6.58,0,y+.1),b>=3&&b<40){const S=k=>Wn(k)-.23*xo((35.5-k)/16,0,1);Vo(r(t.lawn),[s(b,6.58,y+.04),s(b+1,6.58,Wn(b+1)+.04),s(b+1,9.1,S(b+1)),s(b,9.1,S(b))],0,0)}}for(const[b,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=qn(b,y),k=6.78,z=Wn(S);h(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const w=(x,P,A,E)=>h(x,S-P,S+P,k-P,k+P,z+A,z+E);w(t.ironBlack,.1,0,.29),w(t.ironBlack,.049,.27,2.65),w(t.ironBlack,.17,2.65,2.72),w(t.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const P of[-.14,.14])h(t.ironBlack,S+x-.013,S+x+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);w(t.ironBlack,.2,3.09,3.15),w(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const y=(P,A,E)=>{const[j,I]=k0(P,A*b);return[j,E,I]},S=b<0?-2:2,k=y(2,1.08,.87),z=y(6.4,1.1,.94),w=s(S,6.49,.89),x=s(S,2,.87);if(b>0){const P=y(6.4,2.22,.938);Vo(r(t.lawn),[k,w,P,z],0,0)}else Vo(r(t.lawn),[x,k,z,w],0,0)}const[u,c]=zn,l=r(zh());function p(b,y,S=ah(b,y)){const[k,z]=tn(b,y);return[k,S,z]}const v=r(t.painted),d=r(dl()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<g.length;b++){const y=g[b-1],S=g[b],k=Kr(y),z=Kr(S);if(l.quadUV(p(k,y),p(z,S),p(c,S),p(c,y),[k,y],[z,S],[c,S],[c,y]),S<=3.6){const w=(x,P)=>p(x,P,.88-.001*x);d.quad(w(r1,y),w(r1,S),w(z,S),b===1?w(z,S):w(k,y))}for(const[w,x]of[[k-.1,z-.1],[c,c]]){const P=(A,E)=>p(A,E,.93);v.quad(P(w,y),P(x,S),P(x+.1,S),P(w+.1,y)),v.quad(p(w,y,0),p(x,S,0),P(x,S),P(w,y)),v.quad(P(w+.1,y),P(x+.1,S),p(x+.1,S,0),p(w+.1,y,0)),b===1&&v.quad(p(w,y,0),P(w,y),P(w+.1,y),p(w+.1,y,0)),b===g.length-1&&v.quad(P(x,S),p(x,S,0),p(x+.1,S,0),P(x+.1,S))}}Vo(r(t.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),Vo(r(t.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(u-.1,5.3,.83),p(u-.1,3.6,.83)],0,0),r(t.stucco).quad(p(u,5.3),p(u,5.3,0),p(c,5.3,0),p(c,5.3)),d.quad(p(0,3.6,.88),p(0,3.6,0),p(u-.1,3.6,0),p(u-.1,3.6,.88)),d.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[b,y]of n){const S=new r0(y.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==e&&y!==l,o.add(S)}return o}function au(t,o,e,n){const r=t.outline,s=r.length;function a(b,y){return r.map(([S,k],z)=>{const w=r[(z+s-1)%s],x=r[(z+1)%s],[P,A]=vn(S-b*Math.sign(x[1]-w[1]),k+b*Math.sign(x[0]-w[0]));return[P,y,A]})}const h=t.height,i=t.wall,f=h-.052,m=a(.012,0),u=a(.012,h-.04),c=a(0,h-.04),l=a(0,h),p=a(i,h),v=a(i,f);function d(b,y,S){for(let k=0;k<s;k++){const z=(k+1)%s;b.quad(y[k],S[k],S[z],y[z])}}d(o,m,u),d(e,u,c),d(e,c,l),d(e,l,p),d(o,p,v);function g(b,y,S){const k=y.map(z=>b.vertex(z,[0,S,0],z[0],z[2]));for(const[z,w,x]of Kn.triangulateShape(y.map(([P,,A])=>new W0(P,A)),[]))b.tri(k[z],k[S>0?x:w],k[S>0?w:x])}return g(n,v,1),g(o,m,-1),f}function ru(t,o,e,n){const{width:r,bottom:s,height:a,projection:h,bars:i,mid:f,frame:m}=t;function u(v,d,g,b,y,S,k){const z=(w,x)=>{const[P,A]=pt(m,f+w,-x);return[P,k,A]};Vo(v,[z(d,y),z(d,b),z(g,b),z(g,y)],k-S)}const c=r/2,l=h,p=s+a;u(n,-c-.07,c+.07,0,l+.035,s-.055,s),u(o,-c,c,0,.038,s,p);for(const v of[-c,0,c])u(o,v-.025,v+.025,.038,.073,s,p);for(let v=s+.045;v<p-.05;v+=.088)for(const d of[-1,1]){const g=d*c/2;u(o,g-c/2+.028,g+c/2-.028,.038,.06,v,v+.078)}for(let v=0;v<i;v++){const d=-c+v*r/(i-1);u(e,d-.012,d+.012,l-.012,l+.012,s,p)}for(const v of[-1,1]){const d=v*c;u(e,d-.012,d+.012,l/2-.012,l/2+.012,s,p);for(const g of[s+.04,s+.48,p-.1])u(e,d-.016,d+.016,.065,l-.012,g,g+.03)}for(const v of[s+.04,s+.48,p-.1])u(e,-c-.025,c+.025,l+.012,l+.04,v,v+.03)}function cu(t,o){const e=new So;e.name="MP2";const n=new Map;function r(m){return n.has(m)||n.set(m,new Ye),n.get(m)}const s=new Ye,a=r("bark");function h(m,u,c,l,p,v,d){const g=new at(Math.cos(u),0,Math.sin(u)),b=new at(-g.z,0,g.x);s.seed=d;const y=(S,k)=>F0(m.clone().addScaledVector(g,c*S).addScaledVector(b,l*k).add(new at(0,p*S-v*S*S-.26*l*Math.abs(k),0)));for(const S of[-1,1])s.quad(y(0,0),y(.48,0),y(.48,S),y(0,S*.03)),s.quad(y(.48,0),y(1,0),y(1,S*.035),y(.48,S))}for(const m of B3){const u=au(m,r("stucco"),r("coping"),r("soilMound")),c=m.planting;for(let l=0,p=c.along[0];p<=c.along[1]+1e-6;p+=c.spacing,l++){const v=Xt(fn(m.id+"-"+l)),[d,g]=vn(p,c.across),b=new at(d,u-.009,g);if(c.kind==="mixed"&&l%2)for(let y=0;y<30;y++)h(b,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=bc(v,o,(k,z,w,x,P)=>Kt(a,k,z,w,x,P),h),S=c.scale*(m.id==="south-lane-right-far-bed"&&l===0?.42:.68);y.shrub(b,v()*6.28,c.scale*c.heightScale*(.93+.16*v()),S)}}}for(const m of sh)ru(m,r("timberDark"),r("ironBlack"),r("terracotta"));const i=Ue({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});i.side=jo;function f(m,u,c){const l=new r0(u.build(),c);l.name="MP2-"+m,l.castShadow=l.receiveShadow=!0,e.add(l)}f("leaves",s,i);for(const[m,u]of n)f(m,u,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof r0&&m.geometry.dispose();i.dispose()},e}const Bh=t=>{const o=Wd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},fl=t=>{const o=Bh(t),e=o.outline;return o.hard?e:Ld(e,!0,o.corners??.3,o.corners??.3)},v2=t=>[...t,t[0]],Sc=Bh("middle-pool-north-path"),pl=Sc.lines.map(t=>R2(t)),ul=Sc.width/2,iu=qd(pl.map(t=>C2(t,ul)),Sc.joins,.2),lu=bi.difference([v2(fl("middle-pool-north-lawn"))],[v2(il)]).map(t=>t.map(o=>o.slice(0,-1))),hu=fl("middle-pool-north-garden"),du=fl("middle-pool-north-front-patio"),fu=(t,o)=>pl.some(e=>ws(t,o,e)<ul-.12),ia=J1.terraces.find(t=>t.id==="middle-pool-north-terrace"),qs={ring:ia.outline,level:ia.rise,wall:ia.outline.slice(0,ia.planting.edges.length+1),wallHeight:ia.face.height,wallThickness:ia.face.thickness};function pu(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function $h(t,o){const e=Nr(t,o),n=Nr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const uu=Sc.edges.filter(t=>t.kind==="hedge").map(t=>({line:$h(pu(pl[t.line],t.span[0],t.span[1]),ul+t.width/2),height:t.height,depth:t.width})),mu={line:$h(qs.wall,ia.planting.inset),height:qs.wallHeight+.45,depth:.8},gu=[...uu,mu].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const h=r[a],i=Math.hypot(s[0]-h[0],s[1]-h[1]),f=(s[0]-h[0])/i*.15,m=(s[1]-h[1])/i*.15,u=a===0?0:1,c=a===r.length-2?0:1;return{from:[h[0]-f*u,h[1]-m*u],to:[s[0]+f*c,s[1]+m*c],height:o,depth:e}})}),Pc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Ac(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,h=(r-e)/s,i="mirror"in t&&t.mirror?-1:1;return([f,m])=>[o+a*f-h*m*i,e+h*f+a*m*i]}const vu=[...gu,...Pc.sides.flatMap(t=>{const o=Ac(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],wu=Pc.sides.flatMap(t=>{const o=Ac(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),xu=Pc.sides.flatMap(t=>{const o=Ac(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function bu(t){const o=new So;o.name="MP1-patios";const e=new Ye,n=new Ye,r=new Ye,s=new Ye,a=new Ye,h=new Ye,i=new Ye,f=new Ye;for(const[b,...y]of lu)r.horizontal(b,.012,!0,void 0,y);r.horizontal(hu,.012),e.horizontal(du,.022);for(const[b,...y]of iu)n.horizontal(b,.022,!0,void 0,y);s.horizontal(qs.ring,qs.level),qs.ring.forEach(([b,y],S)=>{const[k,z]=qs.ring[(S+1)%qs.ring.length],w=qs.level;a.quad([b,0,y],[b,w,y],[k,w,z],[k,0,z]),a.quad([k,0,z],[k,w,z],[b,w,y],[b,0,y])});const m=qs.wall,u=Nr(m,qs.wallThickness),c=Nr(m,-qs.wallThickness),l=u[2][1]<c[2][1]?u:c;Sa(a,m.map((b,y)=>({left:l===u?l[y]:b,right:l===u?b:l[y],base:0,top:qs.wallHeight})));for(const b of Pc.sides){const y=Ac(b),S=b.level;for(const k of b.patios){const z=k.ring.map(y);(k.paving==="stone"?n:e).horizontal(z,S),S>.1&&z.forEach(([w,x],P)=>{const[A,E]=z[(P+1)%z.length];a.quad([w,0,x],[w,S,x],[A,S,E],[A,0,E]),a.quad([A,0,E],[A,S,E],[w,S,x],[w,0,x])})}for(const k of b.lawns)r.horizontal(k.map(y),S-.008);"path"in b&&n.horizontal(C2(R2(b.path),b.pathWidth/2),S+.004);for(const k of b.walls){const z=k.points.map(y),w=k.thickness/2;Sa(a,z.map(([x,P],A)=>{const[E,j]=z[Math.max(0,A-1)],[I,_]=z[Math.min(z.length-1,A+1)],G=Math.hypot(I-E,_-j),T=-(_-j)/G*w,R=(I-E)/G*w;return{left:[x-T,P-R],right:[x+T,P+R],base:0,top:k.height}}))}for(const k of b.furniture){const[z,w]=y(k.at),[x,P]=y([k.at[0]+1,k.at[1]]);p(k,z,S,w,Math.atan2(P-w,x-z)+(k.turn??0))}}function p(b,y,S,k,z){const w=Math.cos(z),x=Math.sin(z),P=(j,I)=>[y+w*j-x*I,k+x*j+w*I],A=(j,I,_)=>{const[G,T]=P(j,I);return new at(G,S+_,T)},E=(j,I,_,G,T,R,D,W=0)=>j.obox(...P(I,_),Math.cos(z+W),Math.sin(z+W),G,T,S+R,S+D);if(b.kind==="table"){E(f,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const _ of[-.33,.33])E(i,I,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([I,_,G])=>{const T=Math.cos(G);E(f,I,_,.45,.42,.42,.45);for(const R of[-.21,.21])E(i,I+R,_+.19*T,.035,.035,0,.42),E(i,I+R,_-.2*T,.035,.035,0,.88),E(i,I+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])E(f,I,_-.2*T,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){h.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<j.length;I++){const[_,G]=j[I-1],[T,R]=j[I],D=[A(_,-.24,G),A(_,.24,G),A(T,.24,R),A(T,-.24,R)].map(W=>[W.x,W.y,W.z]);h.quad(D[0],D[1],D[2],D[3]),h.quad(D[3],D[2],D[1],D[0]);for(const W of[-.26,.26])Kt(i,A(_,W,G),A(T,W,R),.014)}for(const I of[-.28,.28])Kt(i,A(-.42,I,.01),A(.3,I,.62),.014),Kt(i,A(.4,I,.01),A(-.4,I,.62),.014),Kt(i,A(-.42,I,.63),A(.32,I,.63),.02)}else if(b.kind==="covered"){const[j,I,_]=b.size,G=h;G.seed=b.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,V])=>{const B=A(N*j*W/2,V*I*W/2,C);return[B.x,B.y,B.z]}),R=[T(.97,.02),T(1.03,_*.45),T(1,_-.04),T(.9,_)],D=W=>{G.quad(W[0],W[1],W[2],W[3]),G.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<R.length;W++)for(let C=0;C<4;C++)D([R[W-1][C],R[W-1][(C+1)%4],R[W][(C+1)%4],R[W][C]]);D(R[3])}else if(b.kind==="mat")for(let j=0;j<12;j++)h.seed=j%2?1:0,E(h,-.55+j*.1,0,.1,.85,.004,.016);else if(b.kind==="light")E(i,0,0,.11,.11,0,.3),E(a,0,0,.13,.13,.3,.44),E(i,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")E(a,0,0,.95,.42,0,.98),E(e,0,0,1.05,.52,.98,1.03),E(i,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){h.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const j=8,I=2.62;E(i,0,0,.42,.42,0,.07),Kt(f,A(0,0,.05),A(0,0,I+.06),.021);const _=(T,R)=>Array.from({length:j+1},(D,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,R);return[C.x,C.y,C.z]}),G=b.closed?[_(.03,I),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,I),_(1.4,2.12),_(1.4,1.98)];for(let T=1;T<G.length;T++)for(let R=0;R<j;R++){const[D,W,C,N]=[G[T-1][R],G[T-1][R+1],G[T][R+1],G[T][R]];h.quad(D,W,C,N),h.quad(N,C,W,D)}if(!b.closed)for(let T=0;T<j;T++){const[R,D,W]=G[1][T];Kt(f,A(0,0,1.95),new at(R,D-.02,W).lerp(A(0,0,I-.04),.45),.009)}}}const v=Ue({key:"patio-stone",surface:`${gc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),d=Ue({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),g=(b,y,S,k=!0)=>{if(!y.idx.length)return;const z=new r0(y.build(),S);z.name="MP1-patio-"+b,z.castShadow=k,z.receiveShadow=!0,o.add(z)};return g("tiles",e,t.terracotta,!1),g("stone",n,v,!1),g("lawns",r,t.lawn,!1),g("walls",a,t.painted),g("soil",s,dl(),!1),g("cloth",h,d),g("frames",i,t.lounger),g("wood",f,t.timber),o}const yu="6265801UF1366N_part5",Mu=.515,ku=.17,zu=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Su=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Pu={u:[.35,1.85],top:7.5,over:{y:6}},Au={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Iu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Ks={building:yu,patio:Mu,recess:ku,fronts:zu,steps:Su,corner:Pu,balcony:Au,vines:Iu},_u=Ks.fronts,Eu=bn.find(t=>t.id===Ks.building).ring,cc=t=>Eu[t];function _1([t,o]){const[e,n]=cc(t),[r,s]=cc(o),a=Math.hypot(r-e,s-n),h=(r-e)/a,i=(s-n)/a,f=t<o?1:-1;return{len:a,at:(m,u,c)=>[e+h*m+i*f*c,u,n+i*m-h*f*c]}}const Ar=(t,o,e)=>{const[n,r]=cc(o),[s,a]=cc(e),h=(s-n)**2+(a-r)**2,i=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/h;return i>-.02&&i<1.02&&Math.hypot(t[0]-n-i*(s-n),t[1]-r-i*(a-r))<.06},Gu=[...Ks.fronts,...Ks.steps].map(t=>t.corners),Tu=[[44,45],[53,55]];function Uh(t,o){const e=n=>Ar(t,n[0],n[1])&&Ar(o,n[0],n[1]);return Gu.some(e)?"traced":Tu.some(e)||Ar(t,54,52)&&!Ar(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const ju=Ks.vines.map(t=>{const o=_1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,h])=>o.at(a,h,.06)),out:[r-e,s-n]}});function Du([t,o,,e],n,r=0){const a=(t+o)/2,h=(o-t)/2;return Array.from({length:15},(i,f)=>{const m=1-2*f/14;return[a+(h-r)*m,e-r-n*m*m]})}function qu(t){var z;const o=new So;o.name="MP1-west-fronts";const e=new Ye,n=new Ye,r=new Ye,s=new Ye,a=new Ye,h=new Ye,i=new Ye,f=new Ye,m=new Ye,u=(w,x,P,A,E,j,I,_)=>{const[G,,T]=x.at((P+A)/2,0,(E+j)/2),[R,,D]=x.at(0,0,0),[W,,C]=x.at(1,0,0);w.obox(G,T,W-R,C-D,A-P,Math.abs(j-E),I,_);const N=[[P,E],[A,E],[A,j],[P,j]].map(([K,ft])=>x.at(K,I,ft)),[V,B,,F]=N;(B[2]-V[2])*(F[0]-V[0])-(B[0]-V[0])*(F[2]-V[2])<0||N.reverse(),w.quad(N[0],N[1],N[2],N[3])},c=(w,x,P,A,E=[])=>{const j=[P,...E].flat(),I=D=>D.map(([W,C])=>new W0(W,C)),_=x.at(0,0,0),G=x.at(0,0,1),T=[G[0]-_[0],0,G[2]-_[2]],R=j.map(([D,W])=>w.vertex(x.at(D,W,A),T,D,W));for(const[D,W,C]of Kn.triangulateShape(I(P),E.map(I))){const[N,V,B]=[D,W,C].map(H=>new at(...x.at(j[H][0],j[H][1],A))),F=V.sub(N).cross(B.sub(N)).dot(new at(...T))>0;w.tri(R[D],R[F?W:C],R[F?C:W])}},l=(w,x,P)=>{for(let A=1;A<x.length;A++)w.quad(x[A-1],x[A],P[A],P[A-1]),w.quad(P[A-1],P[A],x[A],x[A-1])},p=w=>{const[x,P,A]=w.opening;return[[x,A],[P,A],...Du(w.opening,w.sag)]},v=(w,x,P)=>{const[A,E,j,I]=x.opening,_=(A+E)/2,G=(E-A)/2,T=W=>I-x.sag*((W-_)/G)**2;if(c(s,w,p(x),-P+.005),x.kind==="window"){for(const W of[A,E-.045])u(r,w,W,W+.045,-P,-P+.05,j,T(W+.02));u(r,w,A,E,-P,-P+.05,j,j+.05),u(r,w,A,E,-P,-P+.05,I-x.sag-.02,I-.01),u(i,w,A-.03,E+.03,-P,.03,j-.045,j);return}const R=x.leaves??2,D=(E-A)/R;for(let W=0;W<R;W++){if(x.ajar&&W>0&&W<R-1||x.ajar&&R===2&&W===0)continue;const C=A+W*D+.008,N=C+D-.016,V=-P+.02,B=.04,F=Math.min(T(C),T(N));for(const xt of[C,N-.06])u(r,w,xt,xt+.06,V,V+B,j+.01,Math.min(T(xt),T(xt+.06)));const H=Array.from({length:7},(xt,Wt)=>C+(N-C)*Wt/6);c(r,w,[[C,F-.1],[N,F-.1],...H.slice().reverse().map(xt=>[xt,T(xt)])],V+B);const K=F-j,ft=K>1.6?[.01,K*.42,K-.12]:[.01,K*.5,K-.12];for(const xt of ft)u(r,w,C,N,V,V+B,j+xt,j+xt+.08);for(let xt=j+.12;xt<F-.1;xt+=.055)u(r,w,C+.05,N-.05,V+.004,V+B-.01,xt,xt+.037)}},d=(w,x,P,A)=>{const E=(j,I,_)=>Array.from({length:17},(G,T)=>{const R=2*T/16-1;return w.at((x[0]+x[1])/2+R*((x[1]-x[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])l(n,E(j,_,_),E(I,_,_)),l(n,E(j,0,_),E(j,_,_)),l(n,E(I,0,_),E(I,_,_))},g=(w,x,P,A)=>{const E=(I,_,G)=>new at(...w.at(I,G,_));u(n,w,x[0],x[1],0,A+.03,P[0]-.09,P[0]),u(i,w,x[0]-.01,x[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Kt(a,E(x[0],A,I),E(x[1],A,I),.011);for(const _ of x)Kt(a,E(_,0,I),E(_,A,I),.011)}const j=Math.round((x[1]-x[0])/.1);for(let I=0;I<=j;I++){const _=x[0]+(x[1]-x[0])*I/j;Kt(a,E(_,A,P[0]+.02),E(_,A,P[1]),.007)}},b=(w,x,P)=>{u(n,w,x-.055,x+.055,0,.03,P-.05,P+.42),u(m,w,x-.06,x+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const E of[.055,.17])u(n,w,x+A,x+A+.015,E,E+.015,P+.02,P+.3);u(n,w,x-.08,x+.08,.03,.2,P+.28,P+.32),u(n,w,x-.045,x+.045,.07,.165,P+.32,P+.38),u(n,w,x-.075,x+.075,.03,.195,P,P+.035)};for(const w of _u){const x=_1(w.corners),P=w.from??0,A=(z=w.panels)==null?void 0:z[0],E=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=w.openings.filter(I=>!E(I));if(e.seed=.4,c(e,x,[[P,-.02],[x.len,-.02],[x.len,w.top],[P,w.top]],0,j.map(p)),u(e,x,P,x.len,-.28,-.005,Math.max(5.6,...w.openings.map(I=>I.opening[3]+.04)),w.top-.001),A){const I=w.openings.filter(T=>E(T)>0),[_,G]=A.u;c(e,x,[[_,A.y[0]],[G,A.y[0]],[G,A.y[1]],[_,A.y[1]]],A.out,I.map(p)),l(e,[x.at(G,A.y[0],0),x.at(G,A.y[1],0),x.at(_,A.y[1],0),x.at(_,A.y[0],0)],[x.at(G,A.y[0],A.out),x.at(G,A.y[1],A.out),x.at(_,A.y[1],A.out),x.at(_,A.y[0],A.out)]);for(const T of A.bands)u(n,x,_,G+.05,0,A.out+.05,T,T+.05),u(n,x,_,G+.03,0,A.out+.025,T-.035,T)}for(const I of w.openings){const _=E(I),G=Ks.recess,T=[...p(I),p(I)[0]],R=_?_-.012:G;l(e,T.map(([D,W])=>x.at(D,W,_)),T.map(([D,W])=>x.at(D,W,_-R))),v({len:x.len,at:(D,W,C)=>x.at(D,W,C+_)},I,R)}if(w.windowHood){const{u:[I,_],y:G,cornice:T,top:R}=w.windowHood,D=w.openings[0].opening;for(const[N,V]of[[I,D[0]-.03],[D[1]+.03,_]])u(n,x,N,V,0,.06,G[0],G[1]);u(n,x,I,_,0,.06,D[3]+.05,G[1]),u(n,x,I-.04,_+.04,0,.1,G[1],G[1]+.05),u(n,x,I-.03,_+.03,0,.05,G[1]+.05,T),u(n,x,I-.17,_+.17,0,.22,T,T+.05);const W=(N,V)=>x.at(N,T+.05,V),C=(N,V)=>x.at(N,R,V);l(n,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),u(n,x,I-.02,_+.02,0,.08,R,R+.04)}if(w.awning){const{u:[I,_],y:G,drop:T,out:R}=w.awning,D=(A==null?void 0:A.out)??0;u(n,x,I,_,D,D+.12,G-.02,G+.08);const W=(N,V,B)=>x.at(N,B,V);l(f,[W(I,D+.04,G),W(_,D+.04,G)],[W(I,D+R,G-T*.5),W(_,D+R,G-T*.5)]);const C=Array.from({length:57},(N,V)=>I+(_-I)*V/56);l(f,C.map(N=>W(N,D+R,G-T*.5)),C.map((N,V)=>W(N,D+R,G-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(w.column){const{u:I,y:[_,G]}=w.column,T=R=>new at(...x.at(I,R,.02));Kt(n,T(_),T(G-.1),.085,.075,14);for(const[R,D]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])Kt(n,T(_+R),T(_+R+.05),D,D,14)}w.sill&&u(i,x,w.sill.u[0],w.sill.u[1],-.1,.05,w.sill.y-.05,w.sill.y);for(const I of w.doorHoods??[]){d(x,I.u,I.y,I.rise);const _=w.openings[w.openings.length-1].opening;for(const[G,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])u(n,x,G,T,0,.045,Ks.patio,I.y+.02)}for(const I of w.railings??[])g(x,I.u,I.y,I.out);if(w.cornice){const{u:[I,_],y:G,out:T}=w.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])u(n,x,I,_,0,T+D-.06,G+R,G+R+.06)}for(const[I,_]of w.lanterns??[])b({len:x.len,at:(G,T,R)=>x.at(G,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const w of Ks.steps){const x=_1(w.corners);c(e,x,[[0,-.02],[x.len,-.02],[x.len,w.top],[0,w.top]],0);const P=w.corners[0]===50?[0,2.6]:w.corners[0]===48?[-1.9,x.len]:[0,1.2];u(e,x,P[0],P[1],-.26,-.002,5.6,w.top-.002)}{const{u:[w,x],top:P,over:A}=Ks.corner,E=_1([54,52]);u(e,E,w,x,-2.1,-.004,-.02,P-.002),u(e,E,w,x,-4.2,-2.1,A.y,P-.002)}{const w=Ks.balcony,x=_1(w.corners),[P,A]=w.u,E=(F,H,K)=>new at(...x.at(F,H,K)),j=-.68;u(n,x,P,A,j,w.out+.06,w.deck[0],w.deck[1]),u(n,x,P-.02,A+.02,.02,w.out+.1,w.deck[1]-.06,w.deck[1]-.005);for(const F of w.posts)u(r,x,F-.05,F+.05,w.out-.1,w.out,w.deck[1],w.beam),u(r,x,F-.18,F+.18,w.out-.095,w.out-.005,w.beam-.09,w.beam),u(r,x,F-.11,F+.11,w.out-.095,w.out-.005,w.beam-.17,w.beam-.09);u(r,x,P-.05,A+.05,w.out-.12,w.out+.02,w.beam,w.beam+.13),u(r,x,P,A,w.out-.09,w.out-.01,w.rail-.06,w.rail),u(r,x,P,A,w.out-.08,w.out-.02,w.deck[1]+.07,w.deck[1]+.12);for(let F=P+.13;F<A-.05;F+=.135)u(r,x,F-.02,F+.02,w.out-.07,w.out-.03,w.deck[1]+.1,w.rail-.04);for(const F of[P+.03,A-.03]){u(r,x,F-.03,F+.03,0,w.out-.05,w.rail-.06,w.rail),u(r,x,F-.05,F+.05,j,w.out,w.beam,w.beam+.13);for(let H=.1;H<w.out-.12;H+=.135)u(r,x,F-.02,F+.02,H,H+.04,w.deck[1],w.rail-.04)}for(const F of w.braces)Kt(r,E(F,w.braceFoot,j+.03),E(F,w.deck[0]+.02,.1),.05,.05,6);const I=w.roof,[_,G]=I.u,[T,R]=I.eave,D=j-.02,W=Math.hypot(T-D,I.ridge-R),C=(F,H,K)=>x.at(F,K,H),N=.21,V=Math.round((G-_)/N),B=7;for(let F=0;F<V;F++){const H=_+(F+.5)*(G-_)/V;for(let K=0;K<B;K++){const ft=K/B,xt=(K+1.12)/B,Wt=(Tt,Ct)=>E(H,R+(I.ridge-R)*Tt+Ct,T+(D-T)*Tt);h.seed=(F*7+K*13)%17/17,Kt(h,Wt(ft,.05),Wt(Math.min(1,xt),.02),.088,.07,10)}}h.quadUV(C(_,T,R),C(G,T,R),C(G,D,I.ridge),C(_,D,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),h.quadUV(C(G,T,R),C(_,T,R),C(_,D,I.ridge),C(G,D,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),l(n,[C(_,T-.04,R-.03),C(G,T-.04,R-.03)],[C(_,j,w.beam+.1),C(G,j,w.beam+.1)]),u(n,x,_,G,T-.08,T-.02,R-.09,R);for(const F of[_,G])l(n,[C(F,T-.02,R-.09),C(F,D,R-.09)],[C(F,T-.02,R),C(F,D,I.ridge)]);Kt(h,E(_,I.ridge+.03,D+.04),E(G,I.ridge+.03,D+.04),.1,.1,10)}const y=Ue({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});y.side=jo;const S=Ue({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(w,x,P,A=!0)=>{if(!x.idx.length)return;const E=new r0(x.build(),P);E.name="MP1-west-"+w,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",h,S),k("sills",i,t.terracotta),k("awning",f,y),k("lanterns",m,t.glass,!1),o}const w2=new at,x2=new at,b2=new at;function On(t,o,e,n){const r=(a,h)=>h.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new at);r(e,w2).sub(s),r(n,x2).sub(s),b2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),w2.cross(x2).dot(b2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Ir(t,[o,e],n,r,s=14,a=0,h=Math.PI*2){const i=t.vertexCount;let f=0;r.forEach(([u,c],l)=>{const[p,v]=r[Math.max(0,l-1)],[d,g]=r[Math.min(r.length-1,l+1)],b=Math.hypot(d-p,g-v)||1,y=(g-v)/b,S=-(d-p)/b;l&&(f+=Math.hypot(u-p,c-v));for(let k=0;k<=s;k++){const z=a+(h-a)*k/s;t.vertex([o+Math.cos(z)*u,n+c,e+Math.sin(z)*u],[Math.cos(z)*y,S,Math.sin(z)*y],(u||.01)*z,f)}});const m=s+1;for(let u=1;u<r.length;u++)for(let c=0;c<s;c++){const l=i+(u-1)*m+c,p=i+u*m+c;r[u-1][0]>0&&On(t,l,l+1,p),r[u][0]>0&&On(t,l+1,p+1,p)}}function y2(t,o,e,n,r,s){const h=[0,1,2,3].map(l=>{const p=l*Math.PI/6;return[.03-Math.cos(p)*.03,r-.03+Math.sin(p)*.03]}),i=[[0,n],...h,...h.map(([l,p])=>[e-l,p]).reverse(),[e,n]],f=o.slice(1).map((l,p)=>{const v=o[p],d=Math.hypot(l[0]-v[0],l[1]-v[1]);return[(l[0]-v[0])/d,(l[1]-v[1])/d]}),m=([l,p])=>[-p*s,l*s];let u=0;const c=[];f.forEach((l,p)=>{const v=Math.hypot(o[p+1][0]-o[p][0],o[p+1][1]-o[p][1]),d=[p,p+1].map((g,b)=>{const y=b?f[p+1]:f[p-1],S=m(l),k=y?m(y):S,z=y&&l[0]*y[0]+l[1]*y[1]>.8,w=[S[0]+k[0],S[1]+k[1]],x=2/Math.max(w[0]**2+w[1]**2,.8),P=[w[0]*x,w[1]*x],A=Math.hypot(...w),E=z?[w[0]/A,w[1]/A]:S;return i.map(([j,I],_)=>{const[G,T]=i[Math.max(0,_-1)],[R,D]=i[Math.min(i.length-1,_+1)],W=Math.hypot(R-G,D-T),C=-(D-T)/W,N=(R-G)/W,V=[o[g][0]+P[0]*j,I,o[g][1]+P[1]*j];return{at:V,id:t.vertex(V,[E[0]*C,N,E[1]*C],u+b*v,I)}})});p||c.push(d[0].map(g=>g.at)),p===f.length-1&&c.push(d[1].map(g=>g.at));for(let g=1;g<i.length;g++){const[b,y,S,k]=[d[0][g-1].id,d[1][g-1].id,d[1][g].id,d[0][g].id];On(t,b,y,S),On(t,b,S,k)}u+=v}),c.forEach((l,p)=>{const v=p?f[f.length-1]:[-f[0][0],-f[0][1]],d=l.map(g=>t.vertex(g,[v[0],0,v[1]],0,g[1]));for(let g=1;g<d.length-1;g++)On(t,d[0],d[g],d[g+1])})}function Wu(t,o,e,n){const r=o.reduce((u,c)=>u+c[0],0)/o.length,s=o.reduce((u,c)=>u+c[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],h=t.vertexCount;for(const[u,c,l]of a)o.forEach(([p,v],d)=>{const[g,b]=o[(d+o.length-1)%o.length],[y,S]=o[(d+1)%o.length];let k=S-b,z=-(y-g);const w=Math.hypot(k,z);k*(p-r)+z*(v-s)<0&&(k=-k,z=-z);const x=Math.sqrt(1-l*l);t.vertex([p-k/w*u,c,v-z/w*u],[k/w*x,l,z/w*x],d*.03,c)});const i=o.length;for(let u=1;u<a.length;u++)for(let c=0;c<i;c++){const l=(c+1)%i,p=h+(u-1)*i,v=h+u*i;On(t,p+c,p+l,v+c),On(t,p+l,v+l,v+c)}const f=t.vertex([r,n,s],[0,1,0],0,0),m=h+(a.length-1)*i;for(let u=0;u<i;u++)On(t,f,m+u,m+(u+1)%i)}function ho(t,o,e,n,r,s,a,h){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,h)}function Ss(t,o,e,n,r,s=0){const a=e/2+s,h=o+n+s,i=(a*a+r*r)/(2*r),f=Math.asin(a/i);return[[t-a,o],...Array.from({length:15},(m,u)=>{const c=-f+2*f*u/14;return[t+Math.sin(c)*i,h-i+Math.cos(c)*i]}),[t+a,o]]}function Lu(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),h=Math.asin(s/a),i=f=>Array.from({length:17},(m,u)=>{const c=-h+2*h*u/16;return[t+Math.sin(c)*f,o-a+Math.cos(c)*f]});return[...i(a),...i(a+r).reverse()]}function Dr(t,o,e,n,r,s,a,h){const f=[[r,r+.1],...h?[[h-.045,h+.045]]:[],[s-.06,s]];for(const[u,c]of[[e,e+.055],[n-.055,n]])ho(t,o,u,c,a,a+.035,r,s);for(const[u,c]of f)ho(t,o,e+.055,n-.055,a+.003,a+.035,u,c);const m=(u,c,l)=>{const[p,v]=pt(o,u,c);return[p,l,v]};for(let u=1;u<f.length;u++){const c=f[u-1][1],l=f[u][0],p=Math.round((l-c)/.046),v=(l-c)/p;for(let d=0;d<p;d++){const g=c+d*v,b=e+.055,y=n-.055;t.quad(m(y,a+.006,g),m(b,a+.006,g),m(b,a+.03,g+v*1.05),m(y,a+.03,g+v*1.05)),t.quad(m(y,a+.016,g-.011),m(b,a+.016,g-.011),m(b,a+.006,g),m(y,a+.006,g))}}}function Ru(t,o,e,n){const{frame:r,width:s,depth:a}=$5,h=yo+2.72,i=.27,f=k=>6.09+.56*k,m=(k,z,w,x)=>[[k,w],[z,w],[z,x],[k,x]],u=(k,z,w)=>{const[x,P]=pt(r,k,z);return[x,w,P]};function c(k,z,w,x,P,A){const I=Array.from({length:k},(G,T)=>s*(T+.5)/k),_=I.map(G=>Ss(G,P,.91,A,.14));so(t,r,z,z+.26,m(0,s,w,x),_);for(const G of I){so(o,r,z+.14,z+.19,Ss(G,P,.91,A,.14,.01));for(const[T,R]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])Dr(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}c(2,0,-.02,h-.18,yo,2.14),c(3,i,h-.02,f(i)-.035,h+.035,2.6),so(t,r,-.22,a+.12,m(-.025,s+.025,h-.21,h)),so(t,r,-.265,-.205,m(-.06,s+.06,h-.11,h-.035));const l=c0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])so(t,l,k,k+.105,[[.02,h],[i+.02,h],[i+.02,f(i)],[.02,f(.02)]]);so(t,l,-.08,.06,m(i,1.05,h-.02,f(i)-.055));for(const k of[.11,s/2,s-.11])so(o,l,k-.035,k+.035,[[-.2,h-.21],[0,h-.77],[0,h-.21]]);const p=-.105;for(const k of[h+.09,h+1.01]){so(o,r,p-.038,p+.038,m(.055,s-.055,k,k+.055));for(const z of[.09,s-.09])ho(o,r,z-.032,z+.032,p,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(s-.18)*k/24,w=k%8===0,x=w?.043:.022;ho(o,r,z-x,z+x,p-x,p+x,w?h:h+.13,w?f(p)-.12:h+1.02)}const v=-.34,d=(k,z,w,x,P,A)=>so(o,l,w,x,[[k,f(k)+A-P],[z,f(z)+A-P],[z,f(z)+A],[k,f(k)+A]]);d(v,i+.035,-.09,s+.09,.085,0),d(p-.065,p+.065,.015,s-.015,.12,-.08),so(t,r,v-.025,v+.02,m(-.1,s+.1,f(v)-.09,f(v)+.01));const g=e.seed;e.seed=n;const b=16,y=2,S=(i-v)/y;for(let k=0;k<b;k++){const z=(s+.18)*(k+.5)/b-.09;for(let w=0;w<y;w++){const x=(P,A,E)=>{const j=Math.PI*A/8,I=(P?.088:.111)-E,_=v+w*S+(P?S+.012:-.053);return u(z-I*Math.cos(j),_,f(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(x(!1,P,0),x(!0,P,0),x(!0,P+1,0),x(!1,P+1,0)),e.quad(x(!1,P,0),x(!1,P+1,0),x(!1,P+1,.016),x(!1,P,.016)),w===0&&e.quad(x(!1,P,.016),x(!1,P+1,.016),x(!0,P+1,.016),x(!0,P,.016))}}e.seed=g}const Cu=0,ci=1,Fu=2,Nu=3,ii=4,li=5,M2=6,qr=[];function Vu(t,o,e){return ih(t,o)?(qr.push({p:t,q:o,height:e}),!0):!1}function hi(t,o,e,n){const r=a=>n*xe(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+1)%t.length],f=r(h),m=r(i);if(f>=0&&s.push(h),f*m<0){const u=f/(f-m);s.push([h[0]+(i[0]-h[0])*u,h[1]+(i[1]-h[1])*u])}}return s}function Bu(t){const o=new So;o.name="NP1-gateway-patio";const e=new Ye,n=new Ye,r=new Ye,s=new Ye,a=new Ye,h=new Ye,i=new Ye;n.horizontal(er,.012);for(const k of[O0,pn])n.horizontal(k.outline,.008);n.horizontal(Rd(O0),yo);const f=r.seed;r.seed=3172,r.horizontal(hi(pn.outline,To,cs.width/2,-1),pn.rise+.012),r.seed=f;for(const k of rh(O0)){const z=S1(O0),w=O0.face.thickness,x=[...R1(k,z*(w-.02)),...R1(k,z*1.12).reverse()],P=hi(x,To,Is.across,1),A=Math.sign(xe(jr,...k[0])[1]);r.horizontal(hi(P,jr,Ns.width/2,A),yo+.012)}const m=.055;e.seed=3171,u(To,cs.stair.risers,cs.stair.tread,cs.width,0),u(jr,Ns.risers,Ns.tread,Ns.width,.01),e.seed=3170;for(const k of[O0,pn])for(const z of di(k))k===O0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,Is.across)),y2(e,z,k.face.thickness,-.03,Oc(k),S1(k));{const{r:k,across:z,front:w,back:x}=Is,P=w+k,A=Oc(O0),E=(_,G)=>pt(To,_,z+G),j=e.vertexCount,I=Array.from({length:17},(_,G)=>E(P-k*Math.sin(G*Math.PI/16),-k*Math.cos(G*Math.PI/16)));Wu(e,[...I,E(x,k),E(x,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const G=xe(To,e.pos[_],e.pos[_+2])[0];if(G>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-G)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const D=new at(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);D.set(D.x-W*D.y*To.ax,D.y,D.z-W*D.y*To.az).normalize(),e.nor[_]=D.x,e.nor[_+1]=D.y,e.nor[_+2]=D.z}}{const k=$n,[z,w,x,P]=k.outline,A=k.face.thickness;y2(e,[z,w],A,-.03,Oc(k),S1(k));const E=R1([z,w],S1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...E,x,P],j);for(const[I,_]of[[E[1],x],[x,P],[P,E[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}O0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Ns.edge)return;const{a:w,b:x,n:P}=Hi(O0,z),A=O0.face.thickness;e.obox((w[0]+x[0])/2+P[0]*A/2,(w[1]+x[1])/2+P[1]*A/2,(x[0]-w[0])/Math.hypot(x[0]-w[0],x[1]-w[1]),(x[1]-w[1])/Math.hypot(x[0]-w[0],x[1]-w[1]),Math.hypot(x[0]-w[0],x[1]-w[1]),A,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:w}of qr)!ch(k,z)&&!_i.some(x=>Wa(x,k)&&Wa(x,z))&&so(e,c0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,aa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,w));_i.forEach(c),Ru(e,s,i,ci);for(const k of Ii)p(k);function u(k,z,w,x,P){const A=x/2-P,E=yo/z,j=(z-1)*w;for(let I=0;I<z;I++){const _=I*w,G=E*(I+1),T=I===z-1,R=k===To&&I===0,D=T?j+.001:_+w+.02,W=Array.from({length:9},(N,V)=>[_-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-A+2*A*V/8]);if(R){const N=[[D,-A],[.21,-A-.055],[.105,-A-.12]];for(let B=0;B<=6;B++){const F=Math.PI*B/12;N.push([.068-.085*Math.sin(F),-A-.065-.085*Math.cos(F)])}W.unshift(...N);const V=[...W,[D,A]].map(([B,F])=>pt(k,B+.012,F));for(let B=1;B<V.length;B++){const[F,H]=V[B-1],[K,ft]=V[B];e.quad([F,-.03,H],[K,-.03,ft],[K,G-m,ft],[F,G-m,H])}n.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([B,F])=>pt(k,B,F)),.014)}else ho(e,k,_,T?j+.05:j,-A,A,I?E*I-.01:-.03,G-m);const C=[...W,[D,A],...R?[]:[[D,-A]]].map(([N,V])=>pt(k,N,V));n.horizontal(C,G),R&&n.horizontal(C,G-m,!1);for(let N=0;N<(R?W.length:W.length-1);N++){const[V,B]=[C[N],C[N+1]];n.quad([V[0],G-m,V[1]],[B[0],G-m,B[1]],[B[0],G,B[1]],[V[0],G,V[1]]),n.quad([B[0],G-m,B[1]],[V[0],G-m,V[1]],[V[0],G,V[1]],[B[0],G,B[1]])}}}function c(k,z){const{length:w,door:x}=k,{ax:P,az:A,cx:E,cz:j,ox:I,oz:_}=k.frame,G=c0([I-E*Jr,_-j*Jr],[P,A]),T=qr.find(jt=>Wa(k,jt.p)&&Wa(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),D=.34,W=Math.min(0,...qr.filter(jt=>Wa(k,jt.p)&&Wa(k,jt.q)).map(jt=>xe(G,...jt.p)[0])),C=yo+3.88,N=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=N.map(jt=>Ss(jt.at,C,jt.width,jt.height,jt.rise));let B=yo,F=0;x&&(F=xe(G,...x.at)[0],B=yo+(x.step??0),V.push(Ss(F,B,x.width,x.height,x.rise))),so(e,G,0,D,aa(W,w,-.02,R),V),ho(e,G,W,w,-.03,D+.02,R,R+.05);for(const jt of N){const[Ot,he,Gt]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];so(s,G,.11,.16,Ss(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[re,ye]of[[Ot,jt.at-.004],[jt.at+.004,he]])Dr(s,G,re,ye,C+.01,Gt+.02,.07,C+.6);i.seed=ci,ho(i,G,Ot-.06,he+.06,-.03,.1,C-.025,C)}if(N.length===2){const jt=(N[0].at+N[1].at)/2,Ot=pt(G,jt,.015);Ir(e,Ot,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,G,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!x)return;const H=N.length===1,K=H?-.12:0,ft=x.lanterns.map(jt=>F-jt);if(H){const jt=Math.min(...ft)-.2,Ot=Math.max(...ft)+.2,he=N[0];so(e,G,K,0,aa(jt,Ot,-.02,C-.1),[Ss(F,B,x.width,x.height,x.rise)]);for(const[ye,Qt,Ht]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])so(e,G,K-Ht,.004,aa(jt-Ht,Ot+Ht,C+ye,C+Qt));const Gt=he.width/2,re=C+he.height;so(e,G,-.045,0,aa(he.at-Gt-.13,he.at+Gt+.13,C-.04,re+.52),[Ss(he.at,C,he.width,he.height,he.rise)]);for(const[ye,Qt,Ht]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])so(e,G,-.045-Ht,.004,aa(he.at-Gt-.13-Ht,he.at+Gt+.13+Ht,re+ye,re+Qt))}x.surround&&so(e,G,-.04,0,Ss(F,yo,x.width,x.height,x.rise,x.surround),[Ss(F,B,x.width,x.height,x.rise)]),x.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ot],he)=>so(e,G,-.04-jt,0,Lu(F,B+x.height+(x.surround??0)+.1+Ot,x.hood+he*.05,x.rise,he===2?.045:.052)));const xt=F-x.width/2,Wt=F+x.width/2,Tt=B+x.height-x.rise,Ct=.2;if(x.leaves==="louvred"){so(s,G,Ct,Ct+.05,Ss(F,B,x.width,x.height,x.rise,.01));for(let jt=0;jt<4;jt++)Dr(s,G,xt+x.width*jt/4+.003,xt+x.width*(jt+1)/4-.003,B+.015,Tt+.02,Ct-.04,B+.96);ho(s,G,xt,Wt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{so(h,G,Ct+.06,Ct+.1,Ss(F,B,x.width,x.height,x.rise,.01)),so(a,G,Ct,Ct+.055,Ss(F,B,x.width,x.height,x.rise,.01),[aa(xt+.08,Wt-.08,B+.005,Tt-.05)]);for(const[jt,Ot]of[[xt+.08,F-.004],[F+.004,Wt-.08]]){for(const[he,Gt]of[[jt,jt+.085],[Ot-.085,Ot]])ho(a,G,he,Gt,Ct+.012,Ct+.06,B+.02,Tt-.05);for(const[he,Gt]of[[B+.02,B+.3],[B+.95,B+1.01],[Tt-.14,Tt-.05]])ho(a,G,jt,Ot,Ct+.016,Ct+.06,he,Gt)}i.seed=li;for(const jt of[F-.05,F+.05])ho(i,G,jt-.012,jt+.012,Ct-.03,Ct+.012,B+.98,B+1.1);for(const jt of[-1,1]){const Ot=pt(G,jt<0?xt+.045:Wt-.045,Ct-.02),he=pt(G,jt<0?xt+.19:Wt-.19,K-.16),Gt=c0(jt<0?Ot:he,jt<0?[he[0]-Ot[0],he[1]-Ot[1]]:[Ot[0]-he[0],Ot[1]-he[1]]),re=Math.hypot(he[0]-Ot[0],he[1]-Ot[1]),ye=c0(pt(Gt,re,0),[-Gt.ax,-Gt.az]);for(const Qt of[Gt,ye])Dr(a,Qt,0,re,B+.015,Tt-.04,-.04,B+.86);ho(a,Gt,.01,re-.01,-.005,.005,B+.015,Tt-.04)}}if(x.step){const jt=x.width/2+.08;ho(e,G,F-jt,F+jt,-.34,.02,yo-.01,B-.03),i.seed=Cu,ho(i,G,F-jt-.01,F+jt+.01,-.36,Ct+.05,B-.03,B+.006)}for(const jt of ft)l(G,jt,H&&jt>Math.min(...ft)-.2?K:0,yo+1.62);z===0&&Ir(e,pt(G,w-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function l(k,z,w,x){const P=pt(k,z,w-.115);ho(e,k,z-.03,z+.03,w-.08,w,x+.06,x+.12),ho(e,k,z-.045,z+.045,w-.015,w,x-.12,x+.2),Ir(e,P,x,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),i.seed=li;for(let A=0;A<8;A++){const E=(A+.5)*Math.PI/4;i.obox(P[0]+Math.cos(E)*.0705,P[1]+Math.sin(E)*.0705,-Math.sin(E),Math.cos(E),.024,.008,x-.12,x+.1)}}function p(k){const z=c0(k.at,hh(k.turn??0)),w=yo,x=(A,E,j)=>{const[I,_]=pt(z,A,E);return new at(I,w+j,_)},P=(A,E,j,I)=>{const[_,G,T,R]=[A,E,j,I].map(D=>[D.x,D.y,D.z]);i.quad(_,G,T,R),i.quad(R,T,G,_)};if(k.kind==="dining-set"){const A=Ya.length/2,E=Ya.width/2;for(let I=0;I<7;I++){const _=-E+Ya.width*I/7+.0025,G=-E+Ya.width*(I+1)/7-.0025;i.seed=Nu+I*.05,ho(i,z,-A,A,_,G,w+.713,w+.74);const T=(R,D)=>x(R,D,.713).toArray();i.quad(T(-A,_),T(A,_),T(A,G),T(-A,G))}i.seed=ii;for(const I of[-E+.09,E-.09])ho(i,z,-A+.05,A-.05,I-.02,I+.02,w+.66,w+.714);for(const I of[-A+.08,A-.08]){ho(i,z,I-.02,I+.02,-E+.09,E-.09,w+.66,w+.714);for(const _ of[-E+.09,E-.09])ho(i,z,I-.025,I+.025,_-.025,_+.025,w,w+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const G=(_-(j-1)/2)*.6,T=W=>I*(E+.06+W),R=.24,D=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<D.length;W++){const[C,N]=D[W-1],[V,B]=D[W];i.seed=M2,P(x(G-R+.02,T(C),N),x(G+R-.02,T(C),N),x(G+R-.02,T(V),B),x(G-R+.02,T(V),B)),i.seed=ii;for(const F of[-R,R])Kt(i,x(G+F,T(C),N),x(G+F,T(V),B),.013)}i.seed=ii,Kt(i,x(G-R,T(.56),.95),x(G+R,T(.56),.95),.013);for(const W of[-R,R])Kt(i,x(G+W,T(.02),0),x(G+W,T(.03),.64),.014),Kt(i,x(G+W,T(.5),0),x(G+W,T(.4),.42),.014),Kt(i,x(G+W,T(0),.64),x(G+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){i.seed=Fu,ho(i,z,-.25,.25,-.25,.25,w,w+.09),ho(i,z,-.21,.21,-.21,.21,w+.09,w+.14),i.seed=M2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],E=18,j=([I,_],G)=>Array.from({length:E+1},(T,R)=>{const D=R*2*Math.PI/E,W=_*(1+.1*Math.sin(D*5+G*.5)+.05*Math.sin(D*3-G));return x(Math.cos(D)*W,Math.sin(D)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),G=j(A[I],I);for(let T=0;T<E;T++)P(_[T+1],_[T],G[T],G[T+1])}}else if(k.kind==="chiminea"){const A=k.at;i.seed=ci,Ir(i,A,w,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),i.seed=li;for(let G=0;G<3;G++){const T=G*2*Math.PI/3+.4;Kt(i,x(Math.cos(T)*.12,Math.sin(T)*.12,.25),x(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const E=Ii.find(G=>G.kind==="dining-set").at,j=Math.hypot(E[0]-A[0],E[1]-A[1]),I=[(E[0]-A[0])/j,(E[1]-A[1])/j],_=c0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);so(i,_,-.03,.03,Ss(0,w+.3,.2,.22,.09))}}function v(k){const z=k[0],w=k[k.length-1],x=k.map(A=>Yn(...A,...z,...w)),P=Math.max(...x);if(P>.015){const A=x.indexOf(P);return v(k.slice(0,A+1))+v(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${w.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const d=yo/cs.stair.risers,g=Ue({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${d})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${d-m}-foot) : 0.;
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
}`}),b=Ue({key:"gateway-stone",surface:`${gc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${d}*floor(wp.y/${d}+.5);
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
    float edge=${m}-down;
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
  s.albedo=gateStone(stone,pixel,step(${yo-.01},level),s.rough,s.height);
  if(level<${yo-.01}){
    vec2 flight=mat2(${To.ax},${To.cx},${To.az},${To.cz})*
                (wp.xz-vec2(${To.ox},${To.oz}));
    float toe=length(vec2(flight.x-${cs.stair.tread}*level/${d},max(abs(flight.y)-${cs.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${Is.front+Is.r}),flight.y-${Is.across}))-${Is.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${di(pn).map(v).join("")}
    } else {
      ${di(O0).map(v).join("")}
    }
    float grit=vnoise2(wp.xz*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
    s.albedo*=1.-dust*vec3(.38,.44,.52);
    s.rough=mix(s.rough,.98,dust);
    s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    // Continue the adjoining lawn's yucca and flower contact across the apron.
    vec2 g=mat2(${De.ax},${De.cx},${De.az},${De.cz})*(wp.xz-vec2(${De.ox},${De.oz}));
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
}`}),y=Ue({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,w,x=!0)=>{if(!z.idx.length)return;const P=new r0(z.build(),w);P.name="NP1-"+k,P.castShadow=x,P.receiveShadow=!0,o.add(P)};return S("paving",n,b,!1),S("soil",r,t.soilMound,!1),S("white",e,g),S("shutters",s,t.timberDark),S("doors",a,t.timberDark),S("glass",h,t.glass,!1),S("pieces",i,y),o}const aa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Wa=(t,o)=>{const[e,n]=xe(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function di(t){const o=[],e=t.edges.map((a,h)=>a.kind==="face"&&!t.openings.some(i=>i.edge===h)),n=e.length,r=e.findIndex((a,h)=>a&&!e[(h+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const h=(r+a)%n;if(!e[h]){s=!1;continue}const{a:i,b:f}=Hi(t,h);s||o.push([i]),o[o.length-1].push(f),s=!0}return o}const Wi=.026,Oh=46,Vn=Oh*Wi/2;function $u(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new Q1(e);r.colorSpace=tl;const s=oc(r,new me(.95,.94,.89),"W1-letters"),a=[],h=[],i=[];let f=13.21,m=0;for(const l of"CALLE DE MIGUEL"){if(l===" "){f-=.09;continue}n.fillText(l,(m+.5)*116,149,88),o("ironBlack",f-.04,f+.04,.97,.991,1.976,2.15);for(const[v,d]of[[0,1],[1,1],[0,0],[1,0]])a.push(...F0(h0(f+(.5-v)*.079,.968,2.063+(d-.5)*.167))),h.push((m+v)*116/1536,d);const p=m*4;i.push(p,p+2,p+1,p+2,p+3,p+1),f-=.085,m++}const u=new uo;u.setAttribute("position",new P0(a,3)),u.setAttribute("uv",new P0(h,2)),u.setAttribute("aSeed",new P0(new Array(a.length/3).fill(0),1)),u.setIndex(i),u.computeVertexNormals(),s.side=jo;const c=new r0(u,s);c.name="W1-sign",c.receiveShadow=!0,t.add(c)}function Uu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(f,m,u,c){const l=c/2;o("lanternPane",f-l*.82,f+l*.82,m-l*.82,m+l*.82,u,u+c*1.32);for(const v of[-1,1])for(const d of[-1,1]){const g=h0(f+v*l*.78,m+d*l*.78,u),b=h0(f+v*l,m+d*l,u+c*1.35);Kt(r,g,b,.01),Kt(r,b,h0(f,m,u+c*1.87),.018)}o("ironBlack",f-l*.86,f+l*.86,m-l*.86,m+l*.86,u-.014,u+.014),o("ironBlack",f-l*1.15,f+l*1.15,m-l*1.15,m+l*1.15,u+c*1.31,u+c*1.36);const p=(v,d,g)=>F0(h0(f+(v===0||v===3?-d:d),m+(v<2?-d:d),u+c*g));for(let v=0;v<4;v++){const d=(v+1)%4;r.quad(p(d,l*1.15,1.36),p(v,l*1.15,1.36),p(v,.018,1.86),p(d,.018,1.86))}Kt(r,h0(f,m,u+c*1.72),h0(f,m,u+c*2.07),.035,.012)}function h(f,m,u,c,l){const p=f-u/2,v=f+u/2;o("painted",p-.055,v+.055,m-.19,m+.08,c-.19,c),o("terracotta",p-.05,v+.05,m-.205,m+.12,c,c+.032),o("painted",p-.07,v+.07,m-.18,m+.08,l,l+.085),o("painted",p-.105,v+.105,m-.21,m+.04,l+.085,l+.14);const d=Math.round(u/.109);for(let g=0;g<=d;g++){const b=p+g*u/d;o("ironGreen",b-.009,b+.009,m-.169,m-.15,c+.03,l)}for(const g of[c+.08,c+.48,c+.56,l-.55,l-.47,l-.04]){o("ironGreen",p-.012,v+.012,m-.178,m-.153,g,g+.021);for(const b of[p,v])o("ironGreen",b-.011,b+.011,m-.16,m+.06,g,g+.021)}}n.forEach(({s:f,face:m,width:u,sill:c,head:l},p)=>{if(p)for(const d of[-1,1]){const g=f+d*u*.25;o("timberBench",g-u*.245,g+u*.245,m+.077,m+.122,c,l);for(const b of[-1,1]){const y=g+b*(u*.25-.032);o("timberDark",y-.029,y+.029,m+.047,m+.079,c,l)}for(let b=c+.09;b<l-.05;b+=.055)o("timberDark",g-u*.25+.061,g+u*.25-.061,m+.064,m+.08,b,b+.043)}if(!p){o("timberBench",f-.405,f+.405,m+.092,m+.122,c,l),o("timber",f-.322,f+.322,m+.07,m+.092,c+.092,l-.1),o("timberBench",f-.295,f+.295,m+.062,m+.07,c+.123,l-.128);for(const g of[-1,1]){const b=f+g*.37;o("timberDark",b-.036,b+.036,m+.035,m+.1,c,l)}for(let g=0;g<48;g++){const b=f-.48+g*.02;o("painted",b,b+.02,m-.064,m+.014,c-.15-.045*Math.sin(Math.PI*(g%12)/12),c)}o("terracotta",f-.5,f+.5,m-.052,m+.119,c-.044,c+.011);for(const g of[-1,1]){const b=f+g*(u/2+.055);o("painted",b-.055,b+.055,m-.047,m+.02,c-.14,l+.043)}const d=[[f-Vn,l]];for(let g=0;g<Oh;g++){const b=g*Wi-Vn,y=f+((g+1)*Wi-Vn),S=2.59+.122*Math.cos(5.1*b);d.push([f+b,S],[y,S]),o("painted",f+b,y,.804,1.32,S-.006,S+.065),o("coping",f+b,y,.846,.99,S-.043,S-.005)}d.push([f+Vn,l]),so(e("stucco"),Vs,.985,1.26,d);return}o("stucco",f-u/2,f+u/2,m,m+.047,c,c+.49),o("stucco",f-u/2,f+u/2,m,m+.047,l-.23,l),o("terracotta",f-u/2,f+u/2,m-.02,m+.06,c+.49,c+.515),o("stucco",f-u/2-.035,f+u/2+.035,m-.148,m+.005,0,c-.19),o("painted",f-u/2-.05,f+u/2+.05,m-.175,m-.14,0,.756),h(f,m,u,c,l),o("timberDark",f-.48,f+.48,m-.011,m+.025,4.18,5.54),h(f,m,.96,4.18,5.54);const v=f+.99;o("ironBlack",v-.05,v+.05,m-.045,m+.02,2.42,2.86),Kt(r,h0(v,m,2.56),h0(v,m-.45,2.56),.017);for(let d=0;d<22;d++){const g=b=>h0(v,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Kt(r,g(d*.237),g((d+1)*.237),.008)}for(const d of[.093,.303]){const g=b=>h0(v,m-d+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Kt(r,g(.3*b),g(.3*(b+1)),.006)}a(v,m-.44,2.565,.225)}),$u(t,o);for(const[f,m,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",f,m,u-.032,u,3.52,3.6),o("stucco",f,m,u-.12,1.93,6.23,6.36),o("coping",f,m,u-.19,u-.12,6.29,6.36);const c=Math.ceil((m-f)/.166);for(let l=0;l<c;l++){const p=f+(l+.5)*(m-f)/c;Kt(e("roof"),h0(p,u-.2,6.39),h0(p,1.95,6.54),.083,.071,10)}}Kt(e("painted"),h0(19.63,1.046,.59),h0(19.63,1.046,6.28),.044);for(const f of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,f,f+.029),Kt(s,h0(19.63,1.046,f),h0(19.63,1.046,f+.029),.05,.05,10);for(let f=0;f<30;f++){const m=-1.93+f*.031,u=2.02+.14*Math.sin(f*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,u),o("painted",8.8,9.2,m,m+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Kt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,3.58),.057,.034,10),Kt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let f=0;f<=30;f++){const m=-.905+f*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let f=0;f<3;f++)for(let m=0;m<2;m++)o("ironBlack",10.11+f*.06,10.14+f*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function i(f,m,u,c,l,p){const v=(b,y)=>F0(h0(b,y,Ba(b)+p)),d=[v(m,c),v(m,l),v(u,l),v(u,c)];e(f).quad(d[0],d[1],d[2],d[3]);const g=p<=.005?p+.001:p-.0049;for(let b=0;b<4;b++){const y=d[b],S=d[(b+1)%4];e(f).quad([y[0],y[1]-g,y[2]],[S[0],S[1]-g,S[2]],S,y)}}i("ironBlack",8.51,8.89,-.514,-.124,.003),i("pot",8.52,8.88,-.503,-.137,.005);for(let f=0;f<19;f++)i("terracotta",8.535+.018*f,8.539+.018*f,-.49,-.15,.006);i("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[f,m,u,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const l=m-c/2,p=m+c/2,v=f-u/2,d=f+u/2;if(i("ironBlack",v,d,l,p,.003),i(f<15?"coping":"ironGreen",v+.012,d-.012,l+.012,p-.012,.005),f>15){for(let g=l+.025;g<p-.018;g+=.016)i("ironBlack",v+.018,d-.018,g,g+.005,.0065);if(f<29)for(let g=v+.025;g<d-.018;g+=.022)i("ironBlack",g,g+.004,l+.018,p-.018,.0075);for(const g of[-.019,.019])i("ironBlack",f-.01,f+.01,m+g-.015,m+g+.015,.009)}else i("ironBlack",f-.013,f+.013,m-.011,m+.011,.007)}}const k2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ou(t,o){const e=new So;e.name="W1";const n=new Map;function r(p){return n.has(p)||n.set(p,new Ye),n.get(p)}const s=(p,v,d)=>{const[g,b]=p===vc?el(v):k0(p,v);return[g,d,b]},a=(p,v,d,g,b,y,S)=>{if(p==="coping"){Vo(r(p),[s(v,g,S),s(v,b,S),s(d,b,S),s(d,g,S)],S-y);return}const[k,z]=k0((v+d)/2,(g+b)/2);y>0&&r(p).quad(s(v,g,y),s(d,g,y),s(d,b,y),s(v,b,y)),r(p).obox(k,z,Vs.ax,Vs.az,d-v,b-g,y,S)};function h(p,v,d,g=!0){const b=new r0(v.build(),d);b.name=p,b.receiveShadow=!0,b.castShadow=g,e.add(b)}const i=new Ye;for(let p=1;p<Ja.length;p++){const[v,d]=Ja[p-1],[g,b]=Ja[p],y=p===4?1.12:1.03;i.quad(s(v,-y,d),s(v,y,d),s(g,y,b),s(g,-y,b));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=y*S,z=[s(v,k,0),s(g,k,0),s(g,k,b),s(v,k,d)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const f=r("stucco");i.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),f.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function m(p,v,d,g){f.quad(s(p,v,0),s(p,d,0),s(p,d,g),s(p,v,g))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",i,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const v=p<0?-1.08:.99,d=v+.09,g=r("painted"),b=Ba(2)+.023,y=Ba(6.4)+.023;g.quad(s(2,v,b),s(2,d,b),s(6.4,d,y),s(6.4,v,y));for(const[S,k,z]of[[2,6.4,d],[6.4,2,v]])g.quad(s(S,z,0),s(k,z,0),s(k,z,Ba(k)+.023),s(S,z,Ba(S)+.023));g.quad(s(2,v,0),s(2,d,0),s(2,d,b),s(2,v,b)),g.quad(s(6.4,d,0),s(6.4,v,0),s(6.4,v,y),s(6.4,d,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(p,v,d,g)=>({left:k0(p,v),right:k0(p,d),base:0,top:g});Sa(r("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),Sa(r("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(p,v,d,g){const{s:b,face:y,width:S,sill:k,head:z}=k2[p],w=b-S/2,x=b+S/2,P=p===0?1.26:1.91;p===0?so(r("stucco"),Vs,y,P,[[v,0],[d,0],[d,g],[b+Vn,g],[b+Vn,z],[x,z],[x,k],[w,k],[w,z],[b-Vn,z],[b-Vn,g],[v,g]]):so(r("stucco"),Vs,y,P,[[v,0],[d,0],[d,g],[v,g]],[[[w,k],[x,k],[x,z],[w,z]]]),a("timberDark",w,x,y+.12,y+.18,k,z),p&&a("painted",v,d,y-.05,y,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const l=new r0(new Ro(.48,1.05,Fn.soil,20),t.soilMound);l.name="W1-Musa-bed",l.position.set(Fn.x,Fn.soil/2,Fn.z),l.receiveShadow=!0,e.add(l),Uu(e,a,r,k2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(p=>{var v;p instanceof r0&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((v=p.material.map)==null||v.dispose(),p.material.dispose()))})};for(const[p,v]of n)h("W1-"+p,v,t[p]);return e}const la=.051;function Hu(t){const o=new So;o.name="Eva-steps",o.position.set(xs.ox,0,xs.oz),o.rotation.y=Math.atan2(-xs.az,xs.ax);const e=new Ye,n=new Ye,[r,s]=z0.across;z0.risers.forEach((i,f)=>{const m=z0.risers[f+1]??z0.end,u=.5*(f+1)/z0.risers.length,c=u-la;e.box(i,0,r,m,c,s),n.box(i,c,r,i+la,u,s),n.quad([i+la,c,r],[i+la,u,r],[m,u,r],[m,c,r]),n.quad([m,c,s],[m,u,s],[i+la,u,s],[i+la,c,s]),n.quad([m,c,r],[m,u,r],[m,u,s],[m,c,s])});function a(i,f,m){const u=(v,d)=>e.vertex([v,d,i],[0,0,m],v,d),c=u(0,0),l=u(f,0),p=u(f,.5*f/z0.end);e.tri(c,m>0?l:p,m>0?p:l)}a(-.64,z0.end,-1),a(r,z0.risers[0],1);for(const[i,f]of[[-1.05,-.64],[s,1.05]])e.quad([z0.end,0,i],[z0.end,0,f],[z0.end,.5,f],[z0.end,.5,i]);const h=Ue({key:"eva-stone",surface:`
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
}`});for(const i of[new r0(e.build(),t.painted),new r0(n.build(),h)])i.name=i.material===h?"Eva-stone":"Eva-risers",i.castShadow=i.receiveShadow=!0,o.add(i);return o}const ic=yi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Yu="elena-south-lawn-west-wall",En=(t,o)=>c0(t,[o[0]-t[0],o[1]-t[1]]),Wr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Gn(t){return(o,e,n,r,s,a,h)=>{const[i,f]=pt(t,(e+n)/2,(r+s)/2);o.obox(i,f,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,h)}}function fi(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];Gn(En(s,a))(t,-.012,Wr(s,a)+.012,-e/2,e/2,0,n)}}function _r(t,o,e,n,r=!1,s=!1,a,h){const i=e/2,f=Math.min(.02,i*.68),m=o.map(([p,v])=>new W0(p,v)),u=[],c=(p,v,d=0,g=0)=>{const b=kt(i,.06,g),y=kt(f,.001,g),S=[];a!==void 0&&(d=Math.max(d,a-n));const k=(z,w,x,P)=>S.push(t.vertex([p.x-v.y*z,w>0?w+d:0,p.y+v.x*z],[-v.y*x,P,v.x*x],z,w));k(-b,0,-1,0);for(const z of[-1,1])for(let w=0;w<=5;w++){const x=(z<0?w:5-w)*Math.PI/10;k(z*(b-y+y*Math.cos(x)),n-y+y*Math.sin(x),z*Math.cos(x),Math.sin(x))}k(b,0,1,0),u.push(S)},l=m.length;if(m.forEach((p,v)=>{const d=p.clone().sub(m[(v+l-1)%l]).normalize(),g=m[(v+1)%l].clone().sub(p).normalize();if(!r&&(v===0||v===l-1)){if(c(p,v===0?g:d,s&&v===0?b0:0),s&&v===0){const z=xe(g0,p.x,p.y)[0],w=g.x*g0.ax+g.y*g0.az;c(p.clone().addScaledVector(g,(No-z)/w),g,b0)}return}const b=Math.atan2(d.cross(g),d.dot(g));if(Math.abs(b)<.001){c(p,g);return}const y=i+.006,S=p.clone().addScaledVector(d,-y*Math.tan(Math.abs(b)/2)),k=S.clone().addScaledVector(new W0(-d.y,d.x),Math.sign(b)*y);for(let z=0;z<=10;z++){const w=b*z/10,x=S.clone().rotateAround(k,w),P=s&&v===1?b0*xe(g0,x.x,x.y)[0]/No:0;c(x,new W0(Math.cos(d.angle()+w),Math.sin(d.angle()+w)),P)}}),h){const p=new W0(...h),v=m[l-1],d=v.clone().sub(m[l-2]).normalize(),g=p.clone().sub(v).dot(d),b=p.clone().sub(v).addScaledVector(d,-g);for(let y=1;y<=12;y++){const S=y/12,k=Os(0,1,S);c(v.clone().addScaledVector(d,g*S).addScaledVector(b,k),d,(.2-n)*k,k)}}r&&u.push(u[0]);for(let p=1;p<u.length;p++){const v=u[p-1],d=u[p];for(let g=1;g<v.length;g++)t.tri(v[g-1],v[g],d[g]),t.tri(v[g-1],d[g],d[g-1])}if(!r){const p=[u[0].slice().reverse()];h||p.push(u[u.length-1]);for(const v of p){const d=v.map(y=>t.pos.slice(y*3,y*3+3)),g=new at().subVectors(new at(...d[1]),new at(...d[0])).cross(new at().subVectors(new at(...d[d.length-1]),new at(...d[0]))).normalize(),b=d.map(y=>t.vertex(y,[g.x,g.y,g.z],0,y[1]));for(let y=2;y<b.length;y++)t.tri(b[0],b[y-1],b[y])}}}function Xu(t){const{s:o,o:e}=Cn.lamp,n=(s,a)=>pt(vo,o+s,e+a),r=(s,a,h=16,i=[0,0])=>{const f=a.map(([u,c])=>Array.from({length:h},(l,p)=>{const v=.081+(u-2.802)*.045/.333,d=(p+.5)*2*Math.PI/h,g=h===4?Math.SQRT2:1,[b,y]=n(c*g*Math.cos(d)+i[0]*v,c*g*Math.sin(d)+i[1]*v);return[b,u,y]})),m=(u,c)=>s.horizontal(f[u].map(([l,,p])=>[l,p]),a[u][0],c);m(0,!1);for(let u=1;u<f.length;u++)for(let c=0;c<h;c++){const l=(c+1)%h;s.quad(f[u-1][c],f[u][c],f[u][l],f[u-1][l])}m(f.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Zu(t,o,e,n,r){const s=new Ye;for(const Gt of ic)s.horizontal(Gt,.098);const a=new r0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Ye;for(const Gt of yi.borders){const re=Gt.id==="cervantes-elena-lawn-1-curb",ye=re?[ic[0][3],...Gt.points]:Gt.points;_r(h,ye,.106,.145,!1,re)}const i=yi.regions.find(Gt=>Gt.id==="cervantes-lawn-door-path");t.terra.horizontal(i.ring,.006);for(const Gt of Ma.planters){if(Gt.id!=="elena-south-east-bed-house"){_r(h,Gt.ring,Gt.wall,Gt.height,!0);continue}const re=En(wa.pts[0],wa.pts[1]),ye=-(wa.hw+.06),Qt=pt(re,9.9,ye),Ht=[pt(re,Gt.s[1],ye),Gt.ring[2],Gt.ring[3],Gt.ring[0],pt(re,9.2,Gt.o[0])];_r(h,Ht,Gt.wall,Gt.height,!1,!1,void 0,Qt)}const f=c0(U0.origin,U0.along),m=U0.steps[0],[u,c]=xe(g0,...pt(f,m.width/2+.07,m.back)),l=.235,p=(U0.bed.height-l)*No/b0;_r(h,[[5.02,.85],[p,.85],[u,.85],[u,c]].map(([Gt,re])=>pt(g0,Gt,re)),.14,l,!1,!0,U0.bed.height);const d=new r0(h.build(),o.lawnLime);d.name="elena-lawn-lime",d.receiveShadow=d.castShadow=!0,e.add(d);const g=(Gt,re,ye,Qt,Ht)=>{const Ae=Gn(Gt),$t=re-ye/2,se=re+ye/2,qe=Math.sign(Ht);for(let Fe=0;Fe<10;Fe++){const Re=$t+ye*Fe/10;Ae(t.timberDark,Re,Re+ye/10-.004,Ht,Ht+qe*.033,.07,Qt)}for(const Fe of[$t-.09,se])Ae(t.painted,Fe,Fe+.09,Ht,Ht+qe*.085,0,Qt+.12);Ae(t.painted,$t-.1,se+.1,Ht,Ht+qe*.12,Qt,Qt+.12),Ae(t.terra,$t-.04,se+.04,Ht,Ht+qe*.2,0,.1),Ae(t.ironB,se-.17,se-.08,Ht+qe*.03,Ht+qe*.094,1,1.046)};for(const Gt of Vr.walls.filter(re=>re.id.startsWith("elena-south-")))for(let re=1;re<Gt.points.length;re++){const ye=Gt.points[re-1],Qt=Gt.points[re],Ht=En(ye,Qt),Ae=Wr(ye,Qt),$t=Gt.thickness/2,se=Gn(Ht),qe=Gt.id==="elena-south-mouth-patio-wall"&&re===1,Fe=qe?.765:0,Re=qe?.142:0;if(qe&&se(t.painted,0,Ae,-$t,$t,0,Re),se(t.painted,Fe,Ae,-$t,$t,Re,Gt.height),se(t.painted,Fe-.025,Ae+.025,-$t-.03,$t+.03,Gt.height,Gt.height+.065),qe){const Zt=$t+.03;t.painted.horizontal([pt(Ht,Fe-.025,-Zt),pt(Ht,Ae+.025,-Zt),pt(Ht,Ae+.025,Zt),pt(Ht,Fe-.025,Zt)],Gt.height,!1)}for(const Zt of Gt.doors){const[Ut]=xe(Ht,Zt.at[0],Zt.at[1]);Ut>0&&Ut<Ae&&g(Ht,Ut,Zt.width,Zt.height,-$t)}for(const Zt of Cn.climbers.filter(Ut=>Ut.wall===Gt.id&&Ut.segment===re-1)){const Ut=Zt.side==="west"?1:-1;r.push({p:pt(Ht,Zt.from,Ut*$t),q:pt(Ht,Zt.to,Ut*$t),n:[Ut*Ht.cx,Ut*Ht.cz],top:Zt.height+.24,base:Zt.height*.46})}if(Gt.id===Yu&&re===1){const Zt=Cn.sign;[...Zt.plaques].reverse().forEach((Ut,st)=>{const[yt,gt]=pt(Ht,Zt.from+Zt.plaqueWidth/2+st*(Zt.plaqueWidth+Zt.gap),-$t);n.push({x:yt,z:gt,y:Zt.y,nx:-Ht.cx,nz:-Ht.cz,text:Ut,w:Zt.plaqueWidth,h:Zt.plaqueHeight,darkTiles:!0})})}}for(const Gt of Cn.facade){const re=Gn(En(Gt.face[0],Gt.face[1]));for(const ye of Gt.boxes)re(t.painted,ye.along[0],ye.along[1],-ye.out[1],-ye.out[0],ye.y[0],ye.y[1])}const b=Ma.planters.find(Gt=>Gt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),Xu(t);const{wall:y,pergola:S,steps:k}=Qs,[z,w]=y.points,x=En(z,w);fi(t.painted,y.points,y.thickness,y.height),fi(t.painted,y.points,y.thickness+.05,.14),g(x,y.door.along,y.door.width,y.door.height,y.thickness/2);const[P,A]=S.points,E=En(P,A),j=Wr(P,A),I=Gn(E),_=S.depth/2,G=S.width/2;for(const Gt of[0,j])I(t.ironG,Gt-G/2,Gt+G/2,-.05,.05,0,S.height),I(t.ironG,Gt-G,Gt+G,-.08,.08,0,.18),I(t.painted,Gt-G,Gt+G,-_,_,S.height-.1,S.height+.04);const T=new dn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new jn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const Gt of[-_,0,_-.094]){const re=new r0(R,o.painted),[ye,Qt]=pt(E,0,Gt);re.position.set(ye,S.height,Qt),re.castShadow=re.receiveShadow=!0,e.add(re)}for(let Gt=0;Gt<=12;Gt++){const re=Gt/12,ye=S.height+.105+.18*(1-(2*re-1)**2);I(t.timberDark,re*j-.022,re*j+.022,-_-.06,_+.06,ye,ye+.05)}const D=Va.planter,W=Li;fi(t.painted,[...W,W[0]],D.wall,D.height),t.coir.horizontal(W,D.height-.025);const C=Gn(sr);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Gt,re)=>{const ye=k.risers[re+1]??k.end,Qt=hn*(re+1)/k.count;C(t.painted,Gt,ye,-.41,.41,0,Qt),C(t.terra,Gt+.065,ye,-.39,.39,Qt,Qt+.004)});const N=Gn(xs),V=nn.gatewayAlong,B=nn.opening/2,F=.51+nn.height;for(const Gt of[-1,1]){N(t.painted,V-.15,V+.15,Gt*B,Gt*(B+nn.pierWidth),0,F);for(let re=0;re<=9;re++){const ye=V-.95+re*.09;N(t.ironG,ye-.01,ye+.01,Gt*.816,Gt*.842,.54,F-.08)}for(const re of[.54,.73,1.52,F-.3,F-.1])N(t.ironG,V-.97,V-.12,Gt*.807,Gt*.85,re,re+.03)}N(t.painted,V-.15,V+.15,-B-nn.pierWidth,B+nn.pierWidth,F,F+nn.headHeight),N(t.painted,V-.2,V+.2,-B-.33,B+.33,F+nn.headHeight,F+nn.headHeight+.07);const H=Va.gateway,[K,ft]=H.points,xt=En(K,ft),Wt=Gn(xt),Tt=En(Va.lane.from,Va.lane.to),Ct=-xe(Tt,...K)[1]/(xt.ax*Tt.cx+xt.az*Tt.cz),[jt,Ot]=H.opening.map(Gt=>Ct+Gt),he=H.pier;Wt(t.painted,0,jt,-.125,.125,0,H.height),Wt(t.painted,Ot,Wr(K,ft),-.125,.125,0,H.height);for(const Gt of[jt-he.width,Ot])Wt(t.painted,Gt,Gt+he.width,-.37/2,he.depth/2,0,he.height);Wt(t.painted,jt,Ot,-.125,.125,H.height,he.height),Wt(t.painted,jt-.46,Ot+.46,-.23,.23,he.height,he.height+.1);for(let Gt=0;Gt<14;Gt++)Wt(t.ironB,Ot-.042,Ot,.11+Gt*.106,.126+Gt*.106,.05,1.95);for(const Gt of[.05,.88,1.92])Wt(t.ironB,Ot-.046,Ot,.11,1.51,Gt,Gt+.04)}const Li=[...Va.planter.ring,...Qs.cap.ring.slice(1,-1).reverse()];function Ku(t){const o=l0+.3,e=l0+Z1+.12,n=za/2+.04;for(const{side:f,bays:m}of c1){const u=(c,l,p,v,d,g,b)=>{const[y,S]=pt(ke,(l+p)/2,f*(v+d)/2);c.obox(y,S,ke.ax,ke.az,p-l,d-v,g,b),g>0&&c.horizontal(E0(ke,l,p,f*v,f*d),g,!1)};for(const c of m)u(t.stucco,c-n-.005,c+n+.005,o-.005,e+.005,wn-.005,5.8),u(t.stucco,c-n-.005,c+n+.005,e-.06,e+.005,0,wn);u(t.stucco,.003,1.02,o-.005,l0+1.005,wn-.005,5.76),u(t.painted,-.32,.035,l0-.115,o+.018,0,.74),u(t.painted,-.33,.048,l0-.126,o+.028,.74,.776)}const[r,s]=hs.find(f=>f.id==="elena-north").pts,a=c0(r,[s[0]-r[0],s[1]-r[1]]),[h,i]=pt(a,23.7+.06,(.87+1.12)/2);t.painted.obox(h,i,a.ax,a.az,.12,1.12-.87,0,.2)}const z2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],pi=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Ju=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:z2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:z2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:pi},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:pi},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:pi}],Qu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function t4(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],h=n.to[1]-n.from[1],i=Math.hypot(a,h),f=((r-n.from[0])*a+(s-n.from[1])*h)/i;return f>-.05&&f<i+.05&&Math.abs((r-n.from[0])*h-(s-n.from[1])*a)/i<.12};return Ju.find(n=>e(n,t)&&e(n,o))}function e4(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,h=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],i=d=>h+(a?d:-d),f=(d,g,b)=>[o.p[0]+o.d[0]*d+o.n[0]*g,b,o.p[1]+o.d[1]*d+o.n[1]*g],m=(d,g,b,y,S,k,z)=>{const[w,,x]=f((g+b)/2,(y+S)/2,0);d.obox(w,x,o.d[0],o.d[1],Math.abs(b-g),Math.abs(S-y),k,z)},u=(d,g,b,y=[])=>{const S=d.vertexCount,k=[g,...y].flat(),z=[o.n[0],0,o.n[1]];for(const[x,P]of k)d.vertex(f(x,b,P),z,x,P);const w=x=>x.map(([P,A])=>new W0(P,A));for(const[x,P,A]of Kn.triangulateShape(w(g),y.map(w))){const[E,j,I]=[k[x],k[P],k[A]];(j[0]-E[0])*(I[1]-E[1])-(j[1]-E[1])*(I[0]-E[0])>0?d.tri(S+x,S+A,S+P):d.tri(S+x,S+P,S+A)}},c=d=>Math.min(.24,d*.16),l=(d,g=0)=>{const b=i(d.u),y=d.width/2+g,S=c(d.width),k=[[b-y,d.y],[b+y,d.y]];for(let z=0;z<=14;z++){const w=1-z/7;k.push([b+w*y,d.top+g-S*w*w])}return k},p=d=>i(d)>=0&&i(d)<o.len,v=e.openings.filter(d=>i(d.u)-d.width/2>0&&i(d.u)+d.width/2<o.len);u(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(d=>l(d)));for(const d of v){const g=l(d),b=i(d.u),y=d.width/2,S=c(d.width);g.forEach(([w,x],P)=>{const[A,E]=g[(P+1)%g.length],j=[f(w,0,x),f(A,0,E),f(A,-.17,E),f(w,-.17,x)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),u(d.kind==="window"?t.glass:t.timberDark,g,-.17+.01);const k=w=>d.top-S*((w-b)/y)**2,z=-.17+.02;if(d.kind==="window"){m(t.timberDark,b-.03,b+.03,z,z+.03,d.y,d.top-.01);for(const w of[.28,.54,.8])m(t.timberDark,b-y,b+y,z,z+.025,d.y+(d.top-d.y)*w,d.y+(d.top-d.y)*w+.03);for(const w of[-1,1])m(t.timberDark,b+w*(y+.02)-.02,b+w*(y+.02)+.02,0,.42,d.y+.02,d.top-S),m(t.timberDark,b+w*(y-.03)-.03,b+w*(y-.03)+.03,z,z+.04,d.y,d.top-S);m(t.timberDark,b-y-.05,b+y+.05,0,.09,d.y-.06,d.y)}else{const w=d.width>1.4?4:2,x=d.width/w;for(let P=0;P<w;P++){const A=b-y+P*x+.012,E=A+x-.024,j=Math.min(k(A),k(E))-.03;for(const[I,_]of[[A,A+.055],[E-.055,E]])m(t.timber,I,_,z,z+.04,d.y+.02,j);for(const I of[d.y+.02,d.y+(j-d.y)*.46,j-.08])m(t.timber,A,E,z,z+.038,I,I+.08);if(d.kind==="door")for(const[I,_]of[[.12,.44],[.55,.94]])m(t.timber,A+.1,E-.1,z,z+.03,d.y+(j-d.y)*I,d.y+(j-d.y)*_);else for(let I=d.y+.13;I<j-.09;I+=.058)m(t.timber,A+.05,E-.05,z+.004,z+.03,I,I+.036)}d.y<.3&&m(t.timberDark,b+.03,b+.06,z+.04,z+.08,1.02,1.12),d.y<.3?m(t.terra,b-y,b+y,-.17,.02,0,d.y+.005):m(t.painted,b-y-.08,b+y+.08,0,.09,d.y-.07,d.y)}if(d.hood){const x=y+.3,P=Array.from({length:17},(A,E)=>{const j=2*E/16-1;return[b+j*x,d.top+.36-S*1.1*j*j]});for(let A=0;A<16;A++)for(const[E,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,G]=P[A],[T,R]=P[A+1],D=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};D([f(_,E,G+j),f(T,E,R+j),f(T,E,R+I),f(_,E,G+I)]),D([f(_,0,G+I),f(T,0,R+I),f(T,E,R+I),f(_,E,G+I)]),D([f(_,0,G+j),f(T,0,R+j),f(T,E,R+j),f(_,E,G+j)])}}if(d.rail){const w=d.y,x=y+.12;m(t.painted,b-x,b+x,0,.24,w-.09,w),m(t.ironB,b-x,b+x,.2,.23,w+.93,w+.96);for(let P=b-x;P<=b+x+.01;P+=.115)m(t.ironB,P-.007,P+.007,.208,.222,w,w+.93);for(const P of[-1,1])m(t.ironB,b+P*x-.01,b+P*x+.01,0,.23,w+.93,w+.96)}}if(e.bay&&p((e.bay.from+e.bay.to)/2)){const{from:d,to:g,top:b}=e.bay,[y,S]=[i(d),i(g)].sort((x,P)=>x-P),k=e.openings.find(x=>x.y<.3&&x.u>d&&x.u<g),z=[[y,0],[y,b],[S,b],[S,0]],w=l(k,.02).slice(2);u(t.stucco,[...z,[i(k.u)+k.width/2+.02,0],...w,[i(k.u)-k.width/2-.02,0]],.09);for(const x of[y,S])for(const P of[!1,!0]){const A=[f(x,0,0),f(x,.09,0),f(x,.09,b),f(x,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[x,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])m(t.painted,y-x+.09,S+x-.09,0,x,b+P,b+A)}if(e.balcony&&p((e.balcony.from+e.balcony.to)/2)){const{from:d,to:g,floor:b,depth:y}=e.balcony,[S,k]=[i(d),i(g)].sort((G,T)=>G-T);m(t.timberDark,S,k,0,y,b-.1,b),m(t.painted,S-.04,k+.04,0,y+.05,b-.2,b-.1);const z=o.H-.42;for(const G of[S+.07,k-.07]){m(t.timberDark,G-.055,G+.055,y-.13,y-.02,b,z),Kt(t.timberDark,new at(...f(G,.01,b-.95)),new at(...f(G,y*.62,b-.2)),.05),m(t.timberDark,G-.03,G+.03,0,y-.1,b+.88,b+.94);for(let T=.1;T<y-.15;T+=.125)m(t.timberDark,G-.016,G+.016,T,T+.032,b,b+.88)}m(t.timberDark,S,k,y-.11,y-.04,b+.88,b+.94);for(let G=S+.17;G<k-.12;G+=.125)m(t.timberDark,G-.016,G+.016,y-.09,y-.058,b,b+.88);m(t.timberDark,S,k,y-.14,y,z,z+.14);const w=y+.3,x=z+.16,P=o.H+.02,A=Math.hypot(w,P-x),E=k-S+.3,j=[f(S-.15,w,x),f(k+.15,w,x)],I=[f(k+.15,0,P),f(S-.15,0,P)];t.roof.quadUV(j[1],j[0],I[1],I[0],[E,0],[0,0],[0,A],[E,A]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[E,0],[E,A],[0,A]);const _=G=>[G[0],G[1]-.05,G[2]];t.soffit.quad(_(j[0]),_(j[1]),_(I[0]),_(I[1])),t.soffit.quad(_(I[1]),_(I[0]),_(j[1]),_(j[0])),m(t.eaveClay,S-.15,k+.15,w-.05,w+.03,x-.07,x+.05)}for(const[d,g]of e.lamps){if(!p(d))continue;const b=i(d);m(t.painted,b-.07,b+.07,0,.03,g-.02,g+.34),m(t.lantern,b-.055,b+.055,.04,.15,g+.03,g+.27);for(const k of[-1,1])for(const z of[.035,.145])m(t.painted,b+k*.06-.01,b+k*.06+.01,z,z+.018,g,g+.3);m(t.painted,b-.085,b+.085,.02,.18,g+.29,g+.33),m(t.painted,b-.075,b+.075,.025,.17,g-.02,g+.02);const[y,,S]=f(b,.1,0);n.push({x:y,y:g+.15,z:S,hanging:!1})}}function o4(t,o,e,n){const r=Math.min(1,o),s=new H0,a=new at,h=new Br,i=new Es,f=new at,m=new me;function u(D,W,C,N,V,B){const F=B();for(let H=0;H<5;H++){const K=H%2?-1:1,ft=C+(H<2?.38:H<4?.02:-.46),xt=W+K*(H<2?1.25:H<4?.59:.13);h.set(ft,xt,K*M(B,.12,.56),"YXZ");const Wt=N*M(B,.82,1.12)*(H===4?.78:1);s.compose(D,i.setFromEuler(h),a.set(1.16*Wt,Wt,Wt)),m.setRGB(.044+F*.048,.116+F*.056,.027+F*.01),t.add(s,m.multiplyScalar(V*(.74+.13*H)*M(B,.84,1.14)))}}const c=Xt(2459);for(const D of e.slice(-6,-4)){const W=D.getAttribute("position");for(let C=0;C<240*r;C++){f.fromBufferAttribute(W,Math.floor(c()*W.count));const[N,V]=xe(ke,f.x,f.z),B=f.y-He;if(N>8.43||B<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const F=Ne.smoothstep(B,.73,1.26),H=Math.atan2(f.x-ke.ox-ke.ax*8.25-ke.cx*Math.sign(V),f.z-ke.oz-ke.az*8.25-ke.cz*Math.sign(V));u(f,H,1.45-.77*F,M(c,.058,.093),.46+.84*F,c)}}const{from:l,to:p}=lo.lane,v=c0(l,[p[0]-l[0],p[1]-l[1]]),d=Xt(2974),g=Math.atan2(-v.cx,-v.cz);for(let D=0;D<13;D++){const W=18.65+.1*D,C=Math.max(1.04,1.32-.341*(W-18.55)),[N,V]=pt(v,W,C);for(let B=0;B<9*r;B++){const F=.29+.345*((B*.618+d()*.23)%1),H=M(d,.105,.177)*(F>.56?.67:1),[K,ft]=pt(v,W+M(d,-.065,.065),C-H);n(N,Math.min(.32,F-.024),V,K,F,ft,.004,.0015);const xt=g+M(d,-.54,.54);u(f.set(K,F,ft),xt,1.88-1.78*F,M(d,.061,.087),.22+1.52*F,d),u(f.lerp(new at(N,Math.min(.32,F-.024),V),.25),xt+.68,1.34,.074,.23+.88*F,d)}}const b=Xt(297419),[y,S]=pt(v,19.85,1.04),k=Math.atan2(v.ax,v.az),z=new at(y,.265,S);for(let D=0;D<Math.ceil(32*Math.sqrt(r));D++){const W=(D*.618+b()*.14)%1,C=.255+.338*W,N=M(b,.89,1.005),V=M(b,19.936,19.98)-.045*W*W,[B,F]=pt(v,V,N);n(y,z.y,S,B,C,F,.005,.0017),u(f.set(B,C,F),k,1.46-.81*W,M(b,.071,.087),.67+.67*W,b),u(f.lerp(z,.32),g,1.26,.079,.53+.41*W,b)}const w=lo.walls.find(D=>D.id==="elena-north-patio-east"),x=w.doors[0],P=c0([De.ox,De.oz],[v.ax,v.az]),A=xe(P,x.at[0],x.at[1])[0],E=(D,W,C)=>{const[N,V]=pt(P,A+D,-W);return new at(N,w.height+C,V)},j=(D,W,C)=>n(D.x,D.y,D.z,W.x,W.y,W.z,C,.65*C),I=Xt(297418),_=Xt(297436),G=[E(-.68,1.18,.43),E(-.21,1.13,.5),E(.27,1.17,.433),E(.65,1.15,.435),E(1.14,1.13,.245),E(1.58,1.14,.35),E(1.97,1.15,.23),E(2.41,1.13,.37)];j(E(1.27,1.17,-.19),G[4],.034);for(let D=1;D<G.length;D++){j(G[D-1],G[D],.022);for(let W=0;W<7;W++){const C=G[D-1].clone().lerp(G[D],(W+I())/7),N=D<=4,V=C.clone().addScaledVector(new at(v.ax,0,v.az),M(I,-.12,.12));V.y+=M(I,.035,.18);const B=V.clone().addScaledVector(new at(v.cx,0,v.cz),M(I,.08,.245));B.y=Math.max(w.height+(N?.435:.19),V.y+M(I,-.27,.18)),j(C,V,.009),j(V,B,.006);for(let F=0;F<Math.ceil(7*Math.sqrt(r));F++){f.copy(V).lerp(B,_());const H=Ne.smoothstep(f.y-w.height,.24,.69);u(f,g+Math.PI+M(_,-1.54,1.54),M(_,.78,1.99),M(_,.085,.118),.72+.9*H,_)}}}const T=Xt(297419),R=[E(-1.7,1.04,.391),E(-1.13,1.01,.46),E(-.73,1.04,.405),E(-.22,1.06,.42),E(.29,1.015,.401),E(.796,1.02,.39),E(.87,.98,.16),E(1.18,.96,.111),E(1.51,1.035,.189),E(1.94,.955,.12),E(2.22,.96,.192),E(2.53,1.028,.117)];j(G[4],R[7],.029);for(let D=1;D<R.length;D++){const W=R[D-1],C=R[D];j(W,C,.015);for(let N=0;N<7;N++){const V=W.clone().lerp(C,(N+.5)/7),[B]=xe(P,V.x,V.z),F=B<A+.795,H=F?.38:.123,K=E(B-A+M(T,-.039,.039),M(T,.912,1.22),H+M(T,0,F?.125:.207));j(V,K,.007);for(let ft=0;ft<Math.ceil(5*Math.sqrt(r));ft++){f.copy(V).lerp(K,(ft+1)/5);const xt=Math.min(.093,(f.y-w.height-(F?.3:.055))*.8);u(f,g+Math.PI+M(T,-1.25,1.25),M(T,.61,2.21),xt,M(T,.75,1.4),T)}}}}function s4(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,h=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];i(r4(h,2),.09,.82,Xt(31671),0,!0);function i(f,m,u,c,l,p=!1){const v=c4(f,.17),d=v.length,g=9,b=.13,y=F=>{if(F>g-4){const K=(F-g+4)*Math.PI/6;return[u-b+Math.sin(K)*b,(1-Math.cos(K))*b]}const H=F/(g-3);return[m+(u-b-m)*H,.13*(1-Ne.smoothstep(H,0,.45))]},S=(F,H)=>{const[K,ft]=y(F),[xt,Wt]=v[H%d],[Tt,Ct]=Rr(v,H%d),jt=.024*Math.sin(xt*4.1+K*3.4)+.02*Math.sin(Wt*6.3-K*5)+.012*Math.sin((xt+Wt)*13+K*9);return new at(xt-Tt*(ft+jt),K+(F?jt*.8:0),Wt-Ct*(ft+jt))},k=[],z=(F,H,K)=>k.push(...F.toArray(),...H.toArray(),...K.toArray()),w=Lr(v)>0;for(let F=0;F<g-1;F++)for(let H=0;H<d;H++){const[K,ft,xt,Wt]=[S(F,H),S(F,H+1),S(F+1,H+1),S(F+1,H)];w?(z(K,xt,ft),z(K,Wt,xt)):(z(K,ft,xt),z(K,xt,Wt))}const x=v.map((F,H)=>S(g-1,H));for(const[F,H,K]of Kn.triangulateShape(x.map(ft=>new W0(ft.x,ft.z)),[]))(x[H].z-x[F].z)*(x[K].x-x[F].x)-(x[H].x-x[F].x)*(x[K].z-x[F].z)>0?z(x[F],x[H],x[K]):z(x[F],x[K],x[H]);const P=new uo;P.setAttribute("position",new P0(k,3)),P.computeVertexNormals();const A=P.clone(),E=A.getAttribute("position"),j=A.getAttribute("normal");for(let F=0;F<E.count;F++)E.setXYZ(F,E.getX(F)-j.getX(F)*.03,E.getY(F)-j.getY(F)*.03,E.getZ(F)-j.getZ(F)*.03);t.cores.push(A);const I=new ks,_=new at,G=new at,T=new at,R=new at,D=new at,W=new at,C=new H0,N=new me;for(let F=0;F<k.length;F+=9){I.a.fromArray(k,F),I.b.fromArray(k,F+3),I.c.fromArray(k,F+6),I.getNormal(_);const H=Math.floor(I.getArea()*(p?180:720)*n+c());for(let K=0;K<H;K++){G.lerpVectors(I.a,I.b,c()).lerp(I.c,1-Math.sqrt(c())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,c()*Math.PI);const ft=Ne.smoothstep(G.y,m+.15,u),xt=c()<.1+.3*ft*(.4+_.y);N.setRGB(M(c,.045,.085),M(c,.13,.215),M(c,.03,.055)).multiplyScalar((.42+.42*ft+.12*l)*(.75+.5*n4(G))),xt&&N.multiply(new me(1.75,1.4,.95));for(const Wt of[-1,1]){R.copy(T).multiplyScalar(Wt).addScaledVector(_,M(c,.18,.75)),R.y+=M(c,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),D.crossVectors(R,_).normalize().applyAxisAngle(R,M(c,-.6,.6)),C.makeBasis(D,R,W.crossVectors(D,R));const Tt=M(c,.045,.074)+M(c,.008,.032)*l;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(G),t.hedge.add(C,N.clone().multiplyScalar(M(c,.8,1.2)))}}}for(let F=0;F<Math.abs(Lr(v))*26*n;F++){const H=Math.floor(c()*d),K=S(g-1,H),[ft,xt]=Rr(v,H),Wt=M(c,-.05,.5),Tt=M(c,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,K.x-ft*Wt,K.y+Tt*Ct/5,K.z-xt*Wt,M(c,-.9,.9),Ct*2.4+F,M(c,-.7,.7),M(c,.035,.06),new me(.1,.2,.05).multiplyScalar(M(c,.6,1.1)))}const V=a4(v,-.22);for(let F=0;F<d;F+=2){const[H,K]=V[F],[ft,xt]=v[(F+1)%d];e(H+M(c,-.04,.04),m-.12,K+M(c,-.04,.04),(H+ft)/2,m+M(c,.1,.24),(K+xt)/2,M(c,.008,.017),.005)}if(p)return;const B=Math.round(Lr(v)*(w?1:-1)*1.6);for(let F=0;F<B;F++){const H=Math.floor(c()*d),K=c()<.6,ft=S(K?g-1:g-4,H),[xt,Wt]=Rr(v,H),Tt=K?M(c,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,ft.x-xt*Tt,ft.y+(K?.035:0),ft.z-Wt*Tt,M(c,-.5,.5)+(K?-1.2:0),Math.atan2(xt,Wt),c()*6,M(c,.045,.062),new me(.68,.018,.022))}}}const n4=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Lr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function Rr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,h=Lr(t)>0?1:-1;return[(s-n)/a*h,-(r-e)/a*h]}const a4=(t,o)=>t.map(([e,n],r)=>{const[s,a]=Rr(t,r);return[e+s*o,n+a*o]});function r4(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,h]=t[(s+1)%t.length],i=Math.min(.25,.14/Math.hypot(a-n,h-r));return[[n+(a-n)*i,r+(h-r)*i],[a+(n-a)*i,h+(r-h)*i]]});return t}function c4(t,o){const e=t.map(([i,f],m)=>{const[u,c]=t[(m+1)%t.length];return Math.hypot(u-i,c-f)}),n=e.reduce((i,f)=>i+f,0),r=Math.round(n/o),s=[];let a=0,h=0;for(let i=0;i<r;i++){const f=i*n/r;for(;h+e[a]<f;)h+=e[a++];const m=(f-h)/e[a],[u,c]=t[a],[l,p]=t[(a+1)%t.length];s.push([u+(l-u)*m,c+(p-c)*m])}return s}const i4=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(De,o,e))),Hh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function l4(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let f=1;f<h;f++)a.beginPath(),a.moveTo(f/h*512,0),a.lineTo(f/h*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let f=0;for(const m of t.split(" ")){const u=m.length*34;a.fillStyle="#14181e",a.fillRect(f,15,u,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,f+u/2,50,u-6),f+=u+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const f=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((m,u)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(u*f+1,0,f-2,r),a.fillStyle="#fffced",a.fillText(m,(u+.5)*f,r*.54,f-5))})}const i=new Q1(s);return i.colorSpace=tl,i.anisotropy=4,i}function un(t,o=18){return new uc(t.map(([e,n])=>new W0(e,n)),o)}const lc=[-.57,-.834];function h4(t,o,e){const n=(c,l,p,v,...d)=>{const g=new So;g.name=c,g.position.set(l,hl(l,p),p);for(const b of d)b.castShadow=b.receiveShadow=!0,g.add(b);o.add(g),e.push({x:l,z:p,r:v})},r=mo.bollards.find(c=>c.id==="np-bollard-east"),s=un([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=un([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new r0(s,t.ironGreen),new r0(a,t.ceramicWhite));const i=Hh.find(c=>c.id==="o13"),f=new Ye;for(let c=0;c<27;c++){const l=c*2*Math.PI/27,p=Math.sin(l),v=-Math.cos(l);f.seed=c/27,f.obox(.22*p,.22*v,-v,p,.039,.028,c%9===0?-.015:.16,.747)}const m=un([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),u=un([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",i.x+lc[0],i.z+lc[1],.24,new r0(f.build(),t.timberBench),new r0(m,t.ironBlack),new r0(u,t.steel))}function d4(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ye,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[i,f,m]of t){const u=m*Math.PI/180,c=Array.from({length:e},(l,p)=>{const v=2*Math.PI*p/e,d=Math.cos(v),g=Math.sin(v),b=d*i/1e3,y=g*i/1e3;return o.vertex([b,f/1e3,y],[d*Math.sin(u),Math.cos(u),g*Math.sin(u)],b,y)});for(let l=0;l<e;l++){const p=(l+1)%e;s.length?(o.tri(s[l],c[l],c[p]),o.tri(s[l],c[p],s[p])):o.tri(n,c[l],c[p])}s=c}for(let i=0;i<e;i++)o.tri(r,s[(i+1)%e],s[i]);const a=Ue({key:"elena-lawn-cover",surface:`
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
}`}),h=new r0(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function f4(t,o){const e=(m,u,c=t.painted)=>{const l=mo.furniture.find(v=>v.id===m),p=new r0(u.build(),c);p.name=m+(c===t.painted?"":"-canopy"),p.rotation.y=(l.turn??0)*Math.PI/180,p.position.set(l.at[0],Zn,l.at[1]),p.castShadow=p.receiveShadow=!0,o.add(p)};function n(m,u,c,l,p=!1){const v=c+l*.21;for(const d of[u-.21,u+.21]){for(const g of[v,c-l*.21])m.box(d-.015,0,g-.015,d+.015,g===v?.85:p?.62:.42,g+.015);p&&m.box(d-.02,.62,c-.23,d+.02,.66,c+.23)}m.box(u-.23,.42,c-.23,u+.23,.46,c+.23);for(let d=0;d<4;d++){const g=.515+.097*d;m.box(u-.225,g,v-.016,u+.225,g+.072,v+.016)}}const r=new Ye,s=new Ye;r.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const u of[-.84,.84])r.box(u-.02,0,m*.39-.02,u+.02,.725,m*.39+.02);for(const u of[-.55,0,.55])n(r,u,m*.75,m)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Ye,h=new Ye;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const i=.79;for(let m=0;m<4;m++){const u=m*Math.PI/2,c=Math.cos(u),l=Math.sin(u),p=(v,d,g)=>[v*c-g*l,d,v*l+g*c];h.quad(p(-i,2.33,i),p(i,2.33,i),p(.03,2.77,.03),p(-.03,2.77,.03)),h.quad(p(-i,2.24,i),p(i,2.24,i),p(i,2.33,i),p(-i,2.33,i))}e("np-patio-parasol",a);const f=Ue({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,f)}function p4(t,o){const e=new So;e.name="props";const n=[],r=[];for(const y of o.signs){const S=y.h??(y.text.length<=3?.18:.22),k=new $r(y.w,S),z=oc(l4(y.text,y.w,y.darkTiles),new me(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),w=new r0(k,z);w.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),w.lookAt(y.x+y.nx,y.y,y.z+y.nz),e.add(w)}const s=un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),f=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=un(f,32),u=m.getIndex().array,c=(f.length-1)*6,l=[],p=[];for(let y=0;y<u.length;y+=c){const S=y+c;l.push(...u.subarray(y,S-6)),p.push(...u.subarray(S-6,S))}m.setIndex(l.concat(p)),m.clearGroups(),m.addGroup(0,l.length,0),m.addGroup(l.length,p.length,1);const v=Ue({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ke.ox},${ke.oz}), vec2(${ke.cx},${ke.cz})));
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
    }`}),d=(y,S,k,z,w="none",x=!1,P=0)=>{const A=P?new r0(m,[v,t.soil]):new r0(x?h:z?s:a,x?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(y,S+(P?.012*(z?1:.7):.03),k);const E=new r0(i,P?v:t.pot);E.position.set(y,S,k),E.scale.setScalar(z?1:.7),E.receiveShadow=!0,e.add(E),A.rotation.y=y*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:x?.55:.31;n.push({x:y,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:w,hall:!!P}),r.push({x:y,z:k,r:z?.38:.25})};for(const y of[-1,1]){const[S,k]=pt(ke,8.25,y);d(S,He,k,!0,"none",!1,y)}const g=new Ye,b=new Ye;for(const[y,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(ke,y,S),w=(x,P,A,E,j,I,_)=>{const[G,T]=pt(ke,y+P,S+A);x.obox(G,T,ke.ax,ke.az,E,j,He+I,He+_)};w(g,0,0,.677,.395,0,.255),w(b,0,0,.636,.357,.255,.292);for(const x of[-1,1])w(g,x*.33,0,.04,.42,.255,.314),w(g,0,x*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),n.push({x:k,y:He+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[P,A]=pt(ke,y+.24*x,S);n.push({x:P,y:He+.81+x*.23+(S>0?.12:0),z:A,r:.34+.03*x,n:235,hall:!0})}}for(const y of[new r0(g.build(),t.painted),new r0(b.build(),t.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",e.add(y);for(const[y,S,k]of[[1.78,-N0+.35,!0],[1.68,N0-.35,!0],[5.6,-N0+.3,!1]]){const[z,w]=pt(po,y,S);d(z,b0,w,k,"none",!k)}for(const y of[-1,1]){const[S,k]=pt(to,is-1.72,y*.86);d(S,b0,k,!1,"red")}d(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),d(-146,0,47.6,!1,"red");{const y=new Ye,[S,k]=pt(po,5.75,N0-.28),z=po.ax,w=po.az;for(let P=-2;P<=2;P++)y.obox(S+po.cx*P*.082,k+po.cz*P*.082,z,w,1.5,.074,.42,.46);for(const P of[.55,.67,.79])y.obox(S+po.cx*.17,k+po.cz*.17,z,w,1.5,.045,P,P+.105);for(const P of[-.65,.65])y.obox(S+z*P,k+w*P,z,w,.06,.4,0,.42),y.obox(S+z*P+po.cx*.17,k+w*P+po.cz*.17,z,w,.05,.05,.42,.9);const x=new r0(y.build().translate(0,b0,0),t.timberBench);x.castShadow=!0,x.receiveShadow=!0,e.add(x),r.push({x:S+z*.5,z:k+w*.5,r:.35},{x:S-z*.5,z:k-w*.5,r:.35})}return f4(t,e),e.add(d4()),h4(t,e,r),{group:e,balls:n,obstacles:r}}const Ri=.45;function u4(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*Ri)return;const e=new H0().makeBasis(new at(t.nz,0,-t.nx),new at(0,1,0),new at(t.nx,0,t.nz)).setPosition(t.x,0,t.z),n=e.clone().invert();if(o){const i=t.nx>0&&t.s>39;i&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const f=m=>e.clone().scale(new at(1,1,(i?.38:.455)/m)).multiply(n);return{cover:f(.8),fan:f(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=s?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const h=i=>e.clone().scale(new at(s?.62:1,1,(t.width-r)/(2*i))).multiply(n);return{cover:h(Ri),fan:h(1.02)}}function m4(t,o,e,n){const r=n?-.005:.08,s=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,Ri),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class oo{constructor(o,e,n=!0){Se(this,"mats",[]);Se(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Qi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,i=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let f=s.get(i);f||s.set(i,f=[]),f.push(a)}for(const a of s.values()){const h=this.geo.clone();h.setAttribute("aSeed",new B2(Float32Array.from(a,m=>m+1),1));const i=new oo(h,this.mat,this.cast);for(const m of a)i.mats.push(this.mats[m]),i.cols.push(this.cols[m]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const f=i.build(o);n&&g4(f,n),r.push(f)}}else{const s=this.build(o);s&&r.push(s)}return r}}const l1=new H0,Hn=new s3;function g4(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new at;t.onBeforeRender=(i,f,m)=>{if(l1.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),Hn.setFromProjectionMatrix(l1),!Hn.intersectsBox(s)){t.count=0;return}const u=t.boundingSphere;h.setFromMatrixPosition(m.matrixWorld),h.distanceToSquared(u.center)>(u.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function v4(t){const o=new Map,e=new _l,n=new at;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),h=Math.floor(n.z/4),f=4*(Math.floor(a/2)*1024+Math.floor(h/2))+2*(a&1)+(h&1);let m=o.get(f);m||(m={box:new _l,pieces:[]},o.set(f,m)),m.box.union(e),m.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:h}=o.get(s),i=r;for(const f of h)t.push(f),r+=(f.index??f.getAttribute("position")).count;return{start:i,end:r,box:a.expandByScalar(.001)}})}function w4(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{l1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);let h=0,i=o.length-1;for(;h<=i&&!Hn.intersectsBox(o[h].box);)h++;if(h>i){e.setDrawRange(0,0);return}for(;i>h&&!Hn.intersectsBox(o[i].box);)i--;const f=o[h].start;e.setDrawRange(f,o[i].end-f)}}function x4(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(m,u)=>{const c=new uo;return c.setAttribute("position",new $1(s.subarray(m,u),3)),c.computeBoundingSphere(),c.boundingSphere},h=a(0,o*3),i=a(o*3,s.length),f=()=>n.setDrawRange(0,r);f(),t.onBeforeShadow=f,t.onAfterRender=f,t.onBeforeRender=(m,u,c)=>{l1.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);const l=Hn.intersectsSphere(h)?0:e,p=Hn.intersectsSphere(i)?r:e;n.setDrawRange(l,p-l)}}function Er(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[h,i]of o)e.push(h,i,-Math.abs(h)*.35),n.push(h/t+.5,i),r.push(0,0,1);const s=[];for(let h=1;h<o.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(e,3)),a.setAttribute("normal",new P0(r,3)),a.setAttribute("uv",new P0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function ui(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[h,i]of e)n.push(h,i,-Math.abs(h)*o-i*i*.12),r.push(h/t+.5,i);const s=[];for(let h=1;h<e.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(n,3)),a.setAttribute("uv",new P0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function b4(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,h,i]]of n.entries())for(let f=0;f<=6;f++){const m=f/3-1,u=h*m+a*.19,c=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),l=i+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(u)*c,l,Math.sin(u)*c),o.push(f/6,a),s&&f){const p=s*7+f;e.push(p-8,p-7,p,p-8,p,p-1)}}const r=new uo;return r.setAttribute("position",new P0(t,3)),r.setAttribute("uv",new P0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function mi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,h=o.length/3,i=[[0,0,0]];for(let f=0;f<=6;f++){const m=(f/6-.5)*1.6,u=1-Math.abs(m)*.3,c=a+m*.55;i.push([Math.cos(c)*u,Math.sin(c)*u,.25+Math.abs(m)*.1])}for(const f of i)o.push(f[0],f[2],f[1]),e.push(.5+f[0]*.5,.5+f[1]*.5);for(let f=1;f<i.length-1;f++)n.push(h,h+f,h+f+1)}const r=new uo;return r.setAttribute("position",new P0(o,3)),r.setAttribute("uv",new P0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function y4(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let i=0;i<t;i++){const f=(i/(t-1)-.5)*Math.PI*1.25,m=Math.sin(f),u=Math.cos(f),c=o*(.94+.06*Math.cos(8.4*i)),l=e.length/3,p=d=>-d*d*(.14+.04*Math.sin(4*i))*(.6+Math.abs(f)),v=4;for(let d=0;d<=v;d++){const g=d/v,b=g*c,y=[.003,.021,.018,.014,.004][d],S=m*b,k=.55+u*b,z=p(g)+Math.abs(m)*.05*g;e.push(S-u*y,k+m*y,z,S,k,z+y*.52,S+u*y,k-m*y,z-y*.15),n.push(0,g,.5,g,1,g)}for(let d=0;d<v;d++)for(let g=0;g<2;g++){const b=l+d*3+g;r.push(b,b+1,b+4,b,b+4,b+3)}}const h=new uo;return h.setAttribute("position",new P0(e,3)),h.setAttribute("uv",new P0(n,2)),h.setIndex(r),h.computeVertexNormals(),h}function M4(t=2.6,o=34){const e=[],n=[],r=[],s=f=>new at(0,t*(.42*Math.sin(f*Math.PI*.62)-.3*f*f),-f*t),a=f=>s(Math.min(1,f+.01)).sub(s(Math.max(0,f-.01))).normalize();{const m=e.length/3;for(let u=0;u<=14;u++){const c=u/14,l=s(c),p=.035*(1-c*.8);e.push(l.x-p,l.y+.01,l.z,l.x+p,l.y+.01,l.z),n.push(.45,c,.55,c)}for(let u=0;u<14;u++){const c=m+u*2;r.push(c,c+1,c+3,c,c+3,c+2)}}const h=new at(0,1,0);for(let f=0;f<o;f++){const m=.1+f/o*.88,u=s(m),c=a(m);for(const l of[-1,1]){const p=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((f*7+(l>0?3:0))%5)/5),v=new at(l*.78,.3-m*.35,0).addScaledVector(c,.5).normalize(),d=e.length/3,g=3;for(let b=0;b<=g;b++){const y=b/g,S=u.clone().addScaledVector(v,p*y).addScaledVector(h,-.22*p*y*y),k=.042*(1-y*.75);e.push(S.x-c.x*k,S.y-c.y*k,S.z-c.z*k,S.x+c.x*k,S.y+c.y*k+.004,S.z+c.z*k),n.push(0,y,1,y)}for(let b=0;b<g;b++){const y=d+b*2;r.push(y,y+1,y+3,y,y+3,y+2)}}}const i=new uo;return i.setAttribute("position",new P0(e,3)),i.setAttribute("uv",new P0(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function k4(){const t=[],o=[],e=[],n=a=>new at(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new at(0,1,0);for(let a=0;a<6;a++){const h=a===5?.12:a%2?1:-1,i=n(.12+a*.176),f=new at(h*.85,.12,a===5?-1:-.55).normalize(),m=.3-.012*a,u=new at().crossVectors(f,r).normalize();for(let c=0;c<6;c++){const l=(c+1)/6,p=i.clone().addScaledVector(f,m*l).addScaledVector(r,-.17*l*l),v=.098*(1-.45*Math.abs(l-.45));for(const d of[-1,1]){const g=u.clone().multiplyScalar(d).addScaledVector(f,.35).addScaledVector(r,-.22).normalize(),b=f.clone().multiplyScalar(v*.24),y=t.length/3,S=p.clone().addScaledVector(g,v*.5),k=p.clone().addScaledVector(g,v);for(const z of[p,S.clone().add(b),k,S.clone().sub(b)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(y,y+1,y+2,y,y+2,y+3)}}}const s=new uo;return s.setAttribute("position",new P0(t,3)),s.setAttribute("uv",new P0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const K0=new H0,Qo=new Es,Oo=new Br,Go=new at,J0=new at;function Me(t,o,e,n,r,s,a,h,i){Oo.set(r,s,a,"YXZ"),Qo.setFromEuler(Oo),Go.set(o,e,n),J0.set(h,h,h),K0.compose(Go,Qo,J0),t.add(K0,i)}function t0(t,o=0){return o===1?new me(M(t,.04,.075),M(t,.12,.2),M(t,.03,.055)):o===2?new me(M(t,.09,.15),M(t,.18,.27),M(t,.045,.08)):new me(M(t,.05,.11),M(t,.15,.27),M(t,.03,.065))}function Lo(t){return new me(M(t,.55,.78),M(t,.015,.05),M(t,.2,.36))}function z4(t,o,e,n,r=[]){var zl;const s=new So;s.name="foliage";const a=Xt(20261212),h=new oo(Er(),t.leaves),i=new oo(Er(.55),t.leaves),f=new oo(Er(.7),t.leaves),m=new oo(mi(3),t.bracts),u=new oo(mi(5),t.bracts,!1),c=new oo(y4(),t.fronds),l=new oo(M4(),t.fronds),p=new oo(ui(.16),t.fronds),v=new oo(k4(),t.leaves),d=new oo(ui(.05,.2),t.leaves,!1),g=[],b=[],y=new oo(mi(3),t.bracts,!1),S=new oo(Er(.5),t.bark,!1),k=new oo(ui(.035,.15),t.leaves,!0),z=Xt(4242),w=new Ye,x=[],P=[],A=[],E=[],j=[],I=[],_=Math.max(.3,e),G=_===.5;if(G)for(const q of[t.fronds,t.bark])q.defines={...q.defines,GATE_PLANT_AO:1};const T=(q,L,Z,J,Y,ot,$,U,Q=x)=>{const X=Math.hypot(J-q,Y-L,ot-Z),lt=new Ro(U,$,X,7,1,!0);lt.translate(0,X/2,0);const ht=new at(J-q,Y-L,ot-Z).normalize();lt.applyQuaternion(new Es().setFromUnitVectors(new at(0,1,0),ht)),lt.translate(q,L,Z),Q.push(lt)},R=(q,L)=>.055*Math.sin(18*q.x+13*q.y+22*q.z+L),D=(q,L,Z,J,Y)=>{const ot=new zs(J,J>.3?2:1),$=ot.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new at().fromBufferAttribute($,U),X=1+R(Q,q);$.setXYZ(U,Q.x*X,Q.y*X*Y,Q.z*X)}ot.translate(q,L,Z),g.push(ot)},W=(q,L,Z,J,Y,ot,$=h,U=.09,Q,X=a)=>{D(q,L,Z,J*.94,.85);const lt=Math.round(Y*_);for(let ht=0;ht<lt;ht++){const nt=X()*2-1,et=X()*Math.PI*2,O=J*(.79+.14*Math.cbrt(X())),tt=Math.sqrt(1-nt*nt)*Math.cos(et),it=Math.sqrt(1-nt*nt)*Math.sin(et),rt=q+tt*O,ct=L+nt*O*.85,dt=Z+it*O;if(!(ct<.02))if(Q&&X()<Q.frac)Me(Q.sc,rt,ct,dt,X()*6,X()*6,X()*6,Q.size*M(X,.7,1.3),Q.col());else{const mt=Math.atan2(tt,it);Me($,rt,ct,dt,Math.acos(Math.max(-1,Math.min(1,nt)))+M(X,-.5,.5),mt+M(X,-.6,.6),M(X,-.6,.6),U*M(X,.75,1.25),t0(X,ot))}}};for(const q of r){const L=q.hall||q.retired?os([h.mats,h.cols,u.mats,u.cols,g]):void 0;W(q.x,q.y,q.z,q.r,Math.round(q.n*1.6),1,h,.092,q.flower==="red"?{col:()=>new me(.72,M(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0),L==null||L()}const C=Xt(2520),N=(q,L,Z,J,Y,ot,$,U)=>{const Q=He+(J+Z)/2,[X,lt]=pt(ke,q,L),ht=He+Z+.04;T(X,He+(q===8.25?.43:.28),lt,X,ht,lt,.029,.019);for(const rt of[-1,1]){const[ct,dt]=pt(ke,q+Y*rt*.45,L+ot*rt*.4);T(X,ht,lt,ct,Q,dt,.017,.007)}const nt=new zs(1,4),et=nt.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),q===8.25?.72:.51);for(let rt=0;rt<et.count;rt++){const ct=et.getX(rt),dt=et.getY(rt),mt=et.getZ(rt),wt=Math.sin(ct*7+dt*6+mt*5+q*L),bt=q===8.25?1+.095*wt+.075*Math.cos(10*mt-5*ct+L)+.08*dt:1+.047*wt,[Et,Mt]=pt(ke,q+O(ct)*Y*bt,L+$*dt+O(mt)*ot*bt*(.94+.1*dt));et.setXYZ(rt,Et,Q+(O(dt)*bt+$*mt*2)*(J-Z)/2,Mt)}nt.computeVertexNormals(),g.push(nt);const tt=new at,it=new at;for(let rt=0;rt<U*_;rt++){const ct=Math.floor(C()*et.count/3)*3;tt.fromBufferAttribute(et,ct).lerp(it.fromBufferAttribute(et,ct+1),C()),tt.lerp(it.fromBufferAttribute(et,ct+2),C()**2);const dt=Math.atan2(tt.x-X,tt.z-lt)+M(C,-.85,.85),mt=Math.PI/2-(tt.y-Q)*1.8+M(C,-.7,.7),wt=Ne.smoothstep((tt.y-Q)/(J-Z),.11,.46),bt=t0(C,1).multiplyScalar(M(C,.55,1.22)+(tt.y-Q)*.45);q===8.25&&bt.multiplyScalar(.57+.23*wt),bt.multiply(new me(.71+1.85*wt,.77+1.21*wt,.78+.24*wt)),Me(h,tt.x,tt.y,tt.z,mt,dt,C()*6.28,M(C,.055,rt%9===0?.19:.12),bt)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500),o4(i,_,g,T);const V=Xt(2202),[B,F]=pt(ke,9.66,-.94),H=He+1.99,[K,ft]=pt(ke,9.636,-.93);T(K,He+.28,ft,B,H,F,.055,.034);const xt=new $r(1,1,1,9),Wt=xt.getAttribute("position");for(let q=0;q<Wt.count;q++){const L=Math.floor(q/2)/9;Wt.setXYZ(q,Wt.getX(q)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}xt.computeVertexNormals();const Tt=new oo(xt,t.fronds),Ct=Xt(2519);for(let q=0;q<86;q++){const L=q%5===0,Z=L?M(Ct,-1.65,-1.16):M(Ct,-.41,.18),J=q*2.4,Y=M(Ct,-.42,.42),ot=L?M(Ct,.39,.69):M(Ct,.7,1.14),U=-(ke.cx*Math.sin(J)+ke.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(eo.hw-.97)/Math.max(.01,U);Me(Tt,B,H,F,Z,J,Y,Math.min(ot,Q),t0(Ct,2).multiplyScalar(M(Ct,.32,1.02)))}for(let q=0;q<290;q++)V();for(const q of[-1,1]){const[L,Z]=pt(ke,q<0?11.15:11.55,q*.94),J=He+2.44;T(L,He+.25,Z,L,J,Z,.046,.025);for(let Y=0;Y<8;Y++){const ot=Y===0,$=M(V,10,12.8),U=q*M(V,.23,1),Q=M(V,3.24,3.61),[X,lt]=ot?pt(ke,q<0?10.48:11.06,q<0?-.17:.09):pt(ke,$,U),ht=ot?q<0?3.5:3.38:Q;T(L,J,Z,X,ht,lt,.021,.006),W(X,ht,lt,M(V,.24,.43),240,2,h,.12,{col:()=>Lo(V),frac:.027,sc:m,size:.054},V)}}const jt=Xt(2521);for(const q of[-1,1]){const[L,Z]=pt(ke,q<0?11.15:11.55,q*.94),[J,Y]=pt(ke,q<0?10.35:10.83,q*.17),ot=He+2.75;T(L,He+2.44,Z,J,ot,Y,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[L+(J-L)*U,ot-.31*(1-U),Z+(Y-Z)*U],X=q<0?10.5:11,[lt,ht]=pt(ke,X+M(jt,-.32,.32),q*(.64-.79*U+M(jt,-.14,.14))),nt=M(jt,2.82,3.13);T(...Q,lt,nt,ht,.008,.002);for(let et=0;et<56*_;et++){const O=M(jt,.18,1);Me(h,Q[0]+O*(lt-Q[0]),Q[1]+O*(nt-Q[1]),Q[2]+O*(ht-Q[2]),M(jt,.3,2.95),et*2.4,jt()*6.28,M(jt,.068,.145),t0(jt,2).multiplyScalar(M(jt,.7,1.65)))}}}for(const q of[-1,1]){const L=zo.a0+(q<0?1.7:1.1),[Z,J]=pt(ke,L,q*(zo.path+.14)),Y=He+.49;T(Z,He,J,Z,Y,J,.032,.019);for(let ot=0;ot<5;ot++){const[$,U]=pt(ke,L+M(V,-.35,.35),q*M(V,.5,1.02)),Q=Y+M(V,.08,q<0?.86:.49);T(Z,Y,J,$,Q,U,.014,.005),W($,Q,U,M(V,.18,.32),118,2,h,.115,void 0,V)}}const Ot=Xt(3164),{from:he,to:Gt}=lo.lane,re=c0(Gt,[Gt[0]-he[0],Gt[1]-he[1]]),ye=c0(he,[Gt[0]-he[0],Gt[1]-he[1]]),Qt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ht=[];for(const[q,[L,Z,J,Y]]of Qt.entries()){const[ot,$]=pt(re,-L,Z),U=J+M(Ot,-.04,.04);T(ot,0,$,ot,U,$,.078,.055);const Q=q===1||q===3;if(Q){Ht.push(new at(ot,U,$));const X=new Al(.055,7,-Math.PI/2);x.push(X.rotateX(-Math.PI/2).translate(ot,U,$))}for(let X=0;X<19;X++){const lt=(X<6?.15:.66)+Ot()*.61,ht=Y*M(Ot,.64,1.04),nt=t0(Ot,2);Q&&nt.multiplyScalar(X<6?.71:.52),Me(c,ot,U,$,-lt,2.4*X+q,.19*Math.sin(3*q+X),ht,nt)}}const Ae=Xt(28002967);for(const{x:q,y:L,z:Z}of Ht){const J=Ae()*Math.PI*2;for(let Y=0;Y<24;Y++){const ot=Y/23,$=1.07+1.43*ot+M(Ae,-.18,.18),U=J+2.4*Y+M(Ae,-.24,.24),Q=M(Ae,-.5,.5),X=M(Ae,.33,.435),lt=t0(Ae,2).multiplyScalar(M(Ae,.37,.65));lt.r*=1+.37*ot,Me(c,q,L,Z,-$,U,Q,X,lt)}}const $t=2*sc.length*3*32;for(let q=0;q<$t*5;q++)Ot();const se=new Float32Array(p.geo.getAttribute("position").count);p.geo.setAttribute("aSeed",new $1(se.fill(384),1));const qe=El.trees[0],[Fe,Re]=qe.point,Zt=os([h.mats,h.cols,g]);W(Fe,1.65,Re,.65,820,1,h,.08),Zt(),j.push({x:Fe,z:Re,r:.14});const Ut=(q=!1)=>os([...[h,i,f,m,u,c,l,p,d,y,S,k].flatMap(L=>[L.mats,L.cols]),...q?[]:[j,I],g,b,x,A,E,w.idx]),st=c0(U0.origin,U0.along),yt=o.beds;let gt=!1,_t=!1;for(let q=0;q<yt.length;q++){const L=yt[q];if(L.width<.3)continue;const[Z,J]=xe(vo,L.x,L.z),Y=Z>.7&&Z<2.2&&J<0&&J>-1.55,[ot,$]=xe(ke,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(ot+2.86)<.12&&Math.abs($)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,X]=xe(st,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(X+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(X+.6)<.1,nt=Math.abs(J+1.643)<.04,et=L.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(nt||Math.abs(J+2.243)<.04),[O,tt]=xe(g0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(tt-1.397)<.01;it&&(gt=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(tt+1.403)<.01;rt&&(_t=!0);const ct=it||rt?os([g,h.mats,h.cols,f.mats,f.cols,u.mats,u.cols,p.mats,p.cols]):et?os([g,h.mats,h.cols,u.mats,u.cols]):lt||ht?os([g,b,h.mats,h.cols,u.mats,u.cols]):U?Ut(!0):L.lane==="cervantes"&&(Y||ki(L.x,L.z))?Ut():void 0,mt=L.lane==="cervantes"&&Math.abs(X+.6)<.1&&Q>-1.8&&Q<-1.4?os([g,b,h.mats,h.cols,u.mats,u.cols]):void 0,wt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,bt=u4(L),Et=wt||bt?{cores:g.length,soil:b.length,batches:[h,i,f,p,u,k].map(ut=>({batch:ut,first:ut.mats.length}))}:void 0,Mt=yt[q-1];Mt&&Mt.lane===L.lane&&Math.hypot(Mt.x-L.x,Mt.z-L.z)<.9;const vt=Math.floor(L.s/6.5)+(L.nx>0?100:0),Dt=Xt(vt*7919+L.lane.length*31)(),qt=L.width;{const ut=Math.min(.42,qt*.55),St=[new me(.85,.8,.72),new me(.75,.22,.42),new me(.45,.3,.75),new me(.9,.55,.08)][Math.floor(Xt(vt*31+7)()*4)];qt>.8&&q%3===1&&W(L.x,.45,L.z,Math.min(.5,qt*.4),180,0,h,.08),W(L.x,.18,L.z,ut,150,0,h,.07,{col:()=>St.clone().multiplyScalar(M(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const ut=L.lane==="garden"?He:0,St=-L.nz,zt=L.nx;if(q%2===0&&qt>.35){b.push(m4(L,ut,.2+.06*z(),bt));const Lt=Xt(q*977+vt)();if(Lt<.5){const Yt=Math.min(.62,qt*.5)*M(z,.85,1.15);if(W(L.x,ut+.14+Yt*.75,L.z,Yt,560,0,h,.095,z()<.35?{col:()=>new me(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const le=Xt(2461),ie=new at(0,1,0);for(let je=0;je<Math.round(560*Math.sqrt(_));je++){const Ve=M(le,-.63,1),Ke=le()*Math.PI*2,ze=Math.sqrt(1-Ve*Ve),$e=new at(ze*Math.cos(Ke),Ve,ze*Math.sin(Ke)),s0=$e.clone().multiplyScalar(.94*Yt);s0.multiplyScalar(.94+R(s0,L.x));const d0=new at(L.x+s0.x,ut+.14+Yt*.75+.85*s0.y,L.z+s0.z);for(let i0=0;i0<4;i0++){const f0=Ke+2.4*i0,w0=$e.clone().add(new at(.71*Math.cos(f0),M(le,-.28,.68),.71*Math.sin(f0))).normalize();Qo.setFromUnitVectors(ie,w0).multiply(new Es().setFromAxisAngle(ie,le()*Math.PI)),J0.setScalar(M(le,.082,.132)),i.add(K0.compose(d0,Qo,J0),t0(le,1).multiplyScalar(M(le,.72,1.62)))}}}}else if(Lt<.72){const Yt=Lt>.56,le=Math.round(120*_);for(let ie=0;ie<le;ie++){const je=z()*Math.PI*2,Ve=Math.sqrt(z())*Math.min(.32,qt*.4);let Ke=L.x+Math.cos(je)*Ve,ze=L.z+Math.sin(je)*Ve;if(L.lane==="elena-north"&&Math.abs(ot)<.3&&$>1.95&&$<2.6){const d0=Math.max(0,2.18-xe(ke,Ke,ze)[1]);Ke+=d0*ke.cx,ze+=d0*ke.cz}const $e=M(z,.5,.9)*(1-Ve*.8),s0=new me(M(z,.12,.2),M(z,.2,.28),M(z,.12,.18));Me(k,Ke,ut+.1,ze,M(z,-.35,.35)+(Ve>.2?.2:0),z()*6.3,M(z,-.3,.3),$e,s0),Yt&&z()<.45&&Me(u,Ke+M(z,-.03,.03),ut+.1+$e*.95,ze+M(z,-.03,.03),z()*6,z()*6,z()*6,.022,new me(M(z,.32,.42),M(z,.2,.26),M(z,.62,.78)))}}else{const Yt=L.lane==="miguel-inner"&&L.s<9.5,le=16;for(let ie=0;ie<le;ie++){const je=ie/le*Math.PI*2+z()*.3,Ve=ie<5?M(z,.15,.4):M(z,.6,1.15),Ke=new me(M(z,.17,.22),M(z,.26,.32),M(z,.22,.27));Me(p,L.x,ut+.16,L.z,Yt?-Ve*.44:-Ve,je,0,M(z,.75,1),Ke)}j.push({x:L.x,z:L.z,r:.3})}}const Bt=Math.round(M(z,2,6)*_);for(let Lt=0;Lt<Bt;Lt++){const Yt=qt/2+.16+Math.pow(z(),2)*.4,le=M(z,-.35,.35),ie=L.x-L.nx*Yt+St*le,je=L.z-L.nz*Yt+zt*le;z()<.7?Me(y,ie,ut+.004,je,-Math.PI/2+M(z,-.2,.2),z()*6.3,0,M(z,.025,.04),Lo(z)):Me(S,ie,ut+.006,je,-Math.PI/2+M(z,-.25,.25),z()*6.3,0,M(z,.05,.08),new me(M(z,.45,.6),M(z,.3,.4),M(z,.12,.18)))}}if(Dt<.2){const ut=.75+.35*Xt(vt*13)(),St=new ts(.62,ut,Math.min(qt,.95)*.9);St.lookAt(new at(L.nx,0,L.nz)),St.translate(L.x,ut/2,L.z),g.push(St);const zt=340;for(let Bt=0;Bt<zt*_;Bt++){const Lt=a(),Yt=M(a,-.3,.3),le=Math.min(qt,.95)*.45,ie=Lt<.35?M(a,-le,le):(Lt<.7?-1:1)*(le-.002),je=L.x-L.nz*Yt+L.nx*ie,Ve=L.z+L.nx*Yt+L.nz*ie,Ke=Lt<.35?ut-.002:M(a,.05,ut);Me(i,je,Ke,Ve,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.065*M(a,.8,1.2),t0(a,1))}}else if(Dt<.62){if(q%2===0){const ut=Math.min(.55,qt*.55),St=Dt<.52;W(L.x,ut*.95,L.z,ut,160,0,h,.07,St?{col:()=>new me(M(a,.3,.4),M(a,.45,.55),M(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new me(.75,M(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(Dt<.8){if(q%2===0){const ut=Math.round(16*_);for(let St=0;St<ut;St++){const zt=a()*Math.PI*2,Bt=M(a,.3,1.1);Me(f,L.x+M(a,-.2,.2),M(a,.05,.3),L.z+M(a,-.2,.2),-Bt,zt,0,M(a,.22,.38),t0(a,0))}}}else if(Dt<.88&&q%6===0&&qt>.6){for(let ut=0;ut<3;ut++){const St=ut/3*Math.PI*2+a(),zt=M(a,.38,.5);W(L.x+Math.cos(St)*.22,zt*.95+M(a,0,.25),L.z+Math.sin(St)*.22,zt,200,0,h,.075,{col:()=>new me(.9,.86,.78),frac:.05,sc:u,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,h,.07);if(Et){const{cover:ut,fan:St}=bt??(()=>{const zt=new H0().makeBasis(new at(ye.ax,0,ye.az),new at(0,1,0),new at(ye.cx,0,ye.cz)),Bt=zt.clone().setPosition(L.x,0,L.z).invert(),Lt=L.s<25,Yt=L.s<20?-1:L.s<24?1:0,[le,ie]=pt(ye,L.s+Yt*.41,Lt?1.13:1.2),je=Ve=>zt.clone().setPosition(le,0,ie).scale(new at(Yt?.52:Lt?.82:1,1,Ve)).multiply(Bt);return{cover:je(Lt?.3:.4),fan:je(Lt?.21:.28)}})();for(const{batch:zt,first:Bt}of Et.batches)for(let Lt=Bt;Lt<zt.mats.length;Lt++)zt.mats[Lt].premultiply(zt===p?St:ut);for(let zt=Et.cores;zt<g.length;zt++)g[zt].applyMatrix4(ut);if(wt)for(let zt=Et.soil;zt<b.length;zt++)b[zt].applyMatrix4(ut)}if(mt){mt();const ut=Xt(25392463),St=Xt(24632539),zt=(Ke,ze,$e)=>{const[s0,d0]=pt(st,Ke,ze);return new at(s0,$e,d0)},Bt=new ts(2,2,2,12,9,6).toNonIndexed(),Lt=Bt.getAttribute("position"),Yt=new at,le=new at;for(let Ke=0;Ke<Lt.count;Ke++){Yt.fromBufferAttribute(Lt,Ke),le.copy(Yt).clampScalar(-.73,.73),Yt.sub(le).setLength(.27).add(le);const{x:ze,y:$e,z:s0}=Yt,i0=.356+(1.125-.071*ze+.029*Math.sin(6*ze+2*s0)+.015*Math.sin(13*ze-4*s0)-.356)*(.5+.5*$e),f0=Ne.smoothstep(i0,.51,.67),w0=-.872+.153*s0+f0*(.061*s0-.055+.013*Math.sin(8*ze+5*$e)),D0=zt(-2.074+.49*ze+.008*Math.sin(5*$e+3*s0),w0,i0);Lt.setXYZ(Ke,D0.x,D0.y,D0.z)}Bt.computeVertexNormals(),g.push(Bt);const ie=new ks,je=new at,Ve=new at;for(let Ke=0;Ke<Lt.count;Ke+=3){ie.setFromAttributeAndIndices(Lt,Ke,Ke+1,Ke+2).getNormal(je);const $e=-(je.x*st.cx+je.z*st.cz)<-.65?530:2450,s0=Math.floor(ie.getArea()*$e*Math.sqrt(_)+ut());for(let d0=0;d0<s0;d0++){if(Ve.lerpVectors(ie.a,ie.b,ut()).lerp(ie.c,1-Math.sqrt(ut())),Ve.y<.54)continue;const i0=t0(ut,1).multiplyScalar(M(ut,.78,1.52)+.43*je.y);i0.r*=1.45,i0.b*=.78;const f0=M(ut,.038,.067)*Ne.smoothstep(Ve.y,.53,.613);Me(i,Ve.x,Ve.y,Ve.z,M(ut,.25,2.7),ut()*6.28,ut()*6.28,f0,i0)}}for(const Ke of[-1.76,-1.974,-2.21,-2.406]){const ze=zt(Ke,-.473,.369),$e=zt(Ke-.03,-.527,.908);T(ze.x,ze.y,ze.z,$e.x,$e.y,$e.z,.014,.008);for(let s0=0;s0<5;s0++){const d0=zt(Ke+M(St,-.114,.106),M(St,-.639,-.412),M(St,1.102,1.316));T($e.x,$e.y,$e.z,d0.x,d0.y,d0.z,.006,.002);for(let i0=0;i0<40*_;i0++)Ve.lerpVectors($e,d0,Math.sqrt(St())),Me(h,Ve.x,Ve.y,Ve.z,M(St,.18,2.4),i0*2.4,St()*6.28,M(St,.045,.083),t0(St,2).multiplyScalar(M(St,.73,1.37)));if(s0%2===0)for(let i0=0;i0<5;i0++)Ve.lerpVectors($e,d0,M(St,.91,1)),Me(u,Ve.x,Ve.y,Ve.z,St()*3,i0*2.4,St()*6.28,M(St,.016,.026),new me(.39,.51,.92))}}}if(ct==null||ct(),et){const ut=Xt(nt?22652539:25392265),St=new zs(1,3),zt=St.getAttribute("position"),Bt=ze=>Math.sign(ze)*Math.pow(Math.abs(ze),.69);for(let ze=0;ze<zt.count;ze++){const $e=Bt(zt.getX(ze)),s0=Bt(zt.getY(ze)),d0=Bt(zt.getZ(ze)),i0=.013*Math.sin(10*d0+4*$e)+.009*Math.cos(9*$e-3*d0),f0=(nt?.248-.094*d0:.435-.047*d0)+i0,w0=nt?-.122+d0*.198:d0*.368,D0=nt?-.012:.096,[X0,co]=pt(vo,Z+$e*((nt?.327:.389)+i0),J+w0);zt.setXYZ(ze,X0,D0+(.5+.5*s0)*(f0-D0),co)}St.computeVertexNormals(),g.push(St);const Lt=new ks,Yt=new at,le=new at,ie=new at,je=new at,Ve=new at,Ke=new H0;for(let ze=0;ze<zt.count;ze+=3){Lt.setFromAttributeAndIndices(zt,ze,ze+1,ze+2).getNormal(Yt);const $e=-Yt.x*vo.ax-Yt.z*vo.az,s0=Math.floor(2350*Math.sqrt(_)*Lt.getArea()*Math.max(.12,$e,.88*Yt.y)+ut());for(let d0=0;d0<s0;d0++){if(le.lerpVectors(Lt.a,Lt.b,ut()).lerp(Lt.c,1-Math.sqrt(ut())),le.y<(nt?.124:.185))continue;ie.set(0,1,0),Math.abs(Yt.y)>.94&&ie.set(1,0,0),ie.cross(Yt).normalize().applyAxisAngle(Yt,ut()*6.28).addScaledVector(Yt,M(ut,.31,1.03)).normalize(),je.crossVectors(ie,Yt).normalize().applyAxisAngle(ie,M(ut,-.68,.68)),Ke.makeBasis(je,ie,Ve.crossVectors(je,ie));const i0=t0(ut,2).multiplyScalar(M(ut,1.05,1.93)+.55*Math.max(0,Yt.y));i0.r*=1.38,i0.b*=.71;const[,f0]=xe(vo,le.x,le.z),w0=Math.min(M(ut,.048,.076),.82*(-1.53-f0));i.add(Ke.scale(Ve.set(1.18*w0,w0,w0)).setPosition(le),i0)}}}}if(gt){const q=Xt(24632539),L=new ts(2,2,2,22,8,6).toNonIndexed(),Z=L.getAttribute("position"),J=new at,Y=new at;for(let X=0;X<Z.count;X++){J.fromBufferAttribute(Z,X),Y.copy(J).clampScalar(-.73,.73),J.sub(Y).setLength(.27).add(Y);const{x:lt,y:ht,z:nt}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*nt)+.026*Math.sin(14*lt-3*nt)-.36)*(.5+.5*ht),tt=Ne.smoothstep(O,.515,.695),it=1.172+.202*nt+tt*(.043*nt-.036+.018*Math.sin(9*lt+4*ht)),[rt,ct]=pt(g0,-5.55+1.285*lt,it);Z.setXYZ(X,rt,O,ct)}L.computeVertexNormals(),g.push(L);const ot=new ks,$=new at;for(let X=0;X<Z.count;X+=3){ot.setFromAttributeAndIndices(Z,X,X+1,X+2).getNormal($);const ht=-$.x*g0.cx-$.z*g0.cz<-.6?320:1900,nt=Math.floor(ht*ot.getArea()*Math.sqrt(_)+q());for(let et=0;et<nt;et++){if(J.lerpVectors(ot.a,ot.b,q()).lerp(ot.c,1-Math.sqrt(q())),J.y<.528)continue;const O=t0(q,2).multiplyScalar(M(q,.63,1.31)+.26*$.y);O.b*=.76;const tt=M(q,.042,.074)*Ne.smoothstep(J.y,.52,.61);Me(i,J.x,J.y,J.z,M(q,.24,2.58),q()*6.28,q()*6.28,tt,O)}}const U=Xt(28002463),Q=Xt(24552463);for(const X of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(g0,X,1.56),[nt,et]=pt(g0,X+.026,1.48);T(lt,.364,ht,nt,1.018,et,.016,.009);for(let O=0;O<5;O++){const[tt,it]=pt(g0,X+M(U,-.145,.114),M(U,1.34,1.56)),rt=M(U,1.23,1.446);T(nt,1.018,et,tt,rt,it,.006,.002);for(let ct=0;ct<Math.round(31*_);ct++){const dt=Math.sqrt(Q());Me(h,nt+dt*(tt-nt),1.018+dt*(rt-1.018),et+dt*(it-et),M(Q,.2,2.41),ct*2.4,Q()*6,M(Q,.041,.079),t0(Q,2))}if(O===1||O===4)for(let ct=0;ct<4;ct++)Me(u,tt,rt,it,U()*6,ct*2.4,U()*6,M(U,.014,.024),new me(.37,.49,.85))}}}if(_t){const q=Xt(24642265),L=Xt(25392464),Z=new ts(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),Y=new at,ot=new at,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){Y.fromBufferAttribute(J,O),ot.copy(Y).clampScalar(-.62,.62),Y.sub(ot).setLength(.38).add(ot);const{x:tt,y:it,z:rt}=Y,ct=-5.635+1.96*tt,dt=$(ct)+.041*Math.sin(8*ct+3*rt)+.019*Math.cos(13*ct-7*rt),mt=-.013+(.5+.5*it)*(dt+.013),wt=-1.363+.294*rt+.048*Math.sin(4*ct+it)+.023*Math.sin(10*ct+4*it)-.04*it*it,[bt,Et]=pt(g0,ct,wt);J.setXYZ(O,bt,mt,Et)}Z.computeVertexNormals(),g.push(Z);const U=new ks,Q=new at,X=new at,lt=new at,ht=new at,nt=new H0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const tt=Q.x*g0.cx+Q.z*g0.cz,it=1730*Math.max(.125,tt,.86*Q.y),rt=Math.floor(U.getArea()*it*Math.sqrt(_)+L());for(let ct=0;ct<rt;ct++){if(Y.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),Y.y<.128)continue;X.set(0,1,0),Math.abs(Q.y)>.94&&X.set(1,0,0),X.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,M(L,.29,1.19)).normalize(),lt.crossVectors(X,Q).normalize().applyAxisAngle(X,M(L,-.68,.68)),nt.makeBasis(lt,X,ht.crossVectors(lt,X));const dt=M(L,.056,.092),mt=t0(L,2).multiplyScalar(M(L,.85,1.57)+.43*Q.y);mt.b*=.81,i.add(nt.scale(ht.set(1.18*dt,dt,dt)).setPosition(Y),mt)}}const et=Xt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,it]=pt(g0,O,-1.402),[rt,ct]=pt(g0,O+.023,-1.264),dt=.67*$(O);T(tt,-.012,it,rt,dt,ct,.014,.008);for(let mt=0;mt<5;mt++){const wt=O+M(q,-.17,.16),[bt,Et]=pt(g0,wt,M(q,-1.325,-1.018)),Mt=$(wt)+M(q,.02,.168);T(rt,dt,ct,bt,Mt,Et,.006,.002);for(let vt=0;vt<Math.round(24*_);vt++){const Dt=Math.sqrt(et());Me(h,rt+Dt*(bt-rt),dt+Dt*(Mt-dt),ct+Dt*(Et-ct),M(et,.18,2.24),vt*2.4,et()*6,M(et,.046,.085),t0(et,2).multiplyScalar(M(et,.91,1.57)))}if(mt===1||mt===4)for(let vt=0;vt<5;vt++)Me(u,bt,Mt,Et,q()*6,vt*2.4,q()*6,M(q,.014,.025),new me(.75,M(q,.059,.153),.034))}}}const Ft=(q,L=P,Z=!1)=>{const J=new Ws(q.map(([ht,nt,et])=>{const[O,tt]=pt(ke,ht,nt);return new at(O,et,tt)})),Y=J.getLength(),ot=q.length*(Z?6:3),$=Z?32:10,U=new kn(J,ot,1,$),Q=U.getAttribute("position"),X=U.getAttribute("normal"),lt=new at;for(let ht=0;ht<=ot;ht++){const nt=ht/ot;J.getPointAt(nt,lt);const et=J.getUtoTmapping(nt,nt*Y)*(q.length-1),O=Math.min(q.length-2,Math.floor(et)),tt=Ne.lerp(q[O][3],q[O+1][3],et-O);for(let it=0;it<=$;it++){const rt=ht*($+1)+it,ct=2*Math.PI*it/$,dt=Z?.04*Math.sin(7*ct+4*nt+.32*Math.sin(18*nt))+.022*Math.cos(13*ct-5*nt)+.013*Math.sin(8*ct+61*nt):0,mt=tt*(1+.075*Math.sin(6*Math.PI*it/$+3*nt)+dt);Q.setXYZ(rt,lt.x+mt*X.getX(rt),lt.y+mt*X.getY(rt),lt.z+mt*X.getZ(rt))}}if(Z){U.computeVertexNormals();for(let ht=0;ht<=ot;ht++){const nt=ht*($+1);lt.fromBufferAttribute(X,nt).add(new at().fromBufferAttribute(X,nt+$)).normalize();for(const et of[nt,nt+$])X.setXYZ(et,lt.x,lt.y,lt.z)}}return L.push(U),J},Rt=[],Nt=q=>Ft(q.map(([L,Z,J,Y])=>{const[ot,$]=xe(ke,Fe+L,Re+Z);return[ot,$,J,Y]}),Rt);Nt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ae=[],Jt=(q,L,Z,J)=>{const Y=new zs(1,1),ot=Y.getAttribute("position");for(let $=0;$<ot.count;$++){const U=ot.getX($),Q=ot.getZ($),X=ot.getY($),lt=J*(1+.08*Math.sin(5*U+3*Q+12*q)+.06*Math.cos(6*Q-4*X));ot.setXYZ($,Fe+q+U*lt,Z+X*lt*1.25,Re+L+Q*lt)}ae.push(Y),g.push(Y)};Jt(.013,.014,1.83,.175);const ce=Xt(23422540);for(let q=0;q<7;q++){const L=q*2.4,Z=Math.sin(L),J=Math.cos(L);q<3&&Nt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const Y=M(ce,1.42,1.68);Nt([[.014,.01,1.01+q*.018,.033],[Z*.148,J*.148,1.18+q*.024,.021],[Z*.32,J*.32,Y,.008]]),Jt(Z*.302,J*.302,Y+.106,.127+.01*Math.cos(3*L))}const oe=new zs(1,5).getAttribute("position");for(let q=0;q<oe.count;q++){const L=oe.getX(q),Z=oe.getY(q),J=oe.getZ(q),Y=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;oe.setXYZ(q,Fe+L*Y,1.71+Z*Y*.91,Re+J*Y)}const ve=new ks,de=new at,Be=new at,we=Math.min(1,Math.sqrt(.5/_)),te=new at,We=new at;for(let q=0;q<Math.round(650*_);q++){const L=3*Math.floor(ce()*oe.count/3);te.fromBufferAttribute(oe,L).lerp(We.fromBufferAttribute(oe,L+1),ce()),te.lerp(We.fromBufferAttribute(oe,L+2),1-Math.sqrt(ce()));const Z=Math.atan2(te.x-Fe,te.z-Re),J=Math.acos(Ne.clamp((te.y-1.71)/.48,-1,1)),Y=te.clone().add(new at(te.x-Fe,te.y-1.71,te.z-Re).normalize().multiplyScalar(M(ce,.044,.103)));let ot=1/0;for(const $ of ae){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){ve.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(Y,de);const X=de.distanceToSquared(Y);X<ot&&(ot=X,Be.copy(de))}}Y.sub(Be).clampLength(0,.142).add(Be),T(Be.x,Be.y,Be.z,Y.x,Y.y,Y.z,.0035,.0016,Rt);for(let $=0;$<4;$++){We.lerpVectors(Be,Y,($+1)/4);const U=t0(ce,2).multiplyScalar(M(ce,.61,1.44));U.r*=1.38,Me(h,We.x,We.y,We.z,J*.4+M(ce,-1.02,1.02),Z+M(ce,-1.1,1.1),ce()*6.28,M(ce,.056,.091)*we,U)}}const o0=Xt(268623);for(const[q,L,Z,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Y,ot]=pt(ye,q,L);T(Y,0,ot,Y,Z,ot,.018,.008,P),W(Y,Z,ot,J,155,1,i,.071,void 0,o0)}const Je=Xt(268625);for(let q=0;q<12;q++){const[L,Z]=pt(ye,24.83+.2*q,M(Je,-1.24,-1.19));for(let J=0;J<24;J++){const Y=2.4*J+q,ot=M(Je,-2.39,-1.68),$=Math.sin(Y)*ye.cx+Math.cos(Y)*ye.cz,U=M(Je,.39,.53)*(1-.29*Math.max(0,$)),Q=new me(.24,.31,.088).multiplyScalar(M(Je,.65,1.36));Me(Tt,L,.01,Z,ot,Y,M(Je,-.2,.2),U,Q)}}{const q=Xt(2538),L=Xt(2456),Z=Xt(24581),J=Xt(24582),Y=(Q,X,lt)=>{const ht=Q+M(Z,-.026,.026),nt=X?-2.522+M(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+M(Z,-.009,.011),[et,O]=pt(ke,nt+.009*ht,ht),tt=X?M(q,.158,.177):M(q,.135,.235),it=X?tt*lt:.053+.086*lt;T(et,0,O,et,it,O,.012,.006,P);const rt=X?i:h,ct=rt.mats.length,dt=X?.58:.4,mt=X?.89:.84;W(et,tt,O,X?M(L,.146,.162):.17,X?91:48,1,rt,.048,void 0,q);const wt=Math.atan2(ke.az,ke.ax);g[g.length-1].translate(-et,-tt,-O).rotateY(wt).scale(dt,X?lt*.87:.34,mt).rotateY(-wt).translate(et,it,O);const bt=[];for(const Mt of[-1,1]){const vt=new at(et,it*M(Z,.54,.81),O),Dt=Math.min(M(Z,.131,.178),2.48-Mt*ht),qt=(zt,Bt,Lt)=>new at(et+zt*ke.ax+Mt*Bt*ke.cx,Lt,O+zt*ke.az+Mt*Bt*ke.cz),ut=qt(X?.058+Mt*.015:Mt*.023,Dt*.53,it*M(Z,1.02,1.35)),St=qt(X?.046:Mt*.017,Dt,it*M(Z,1.14,1.52));for(const zt of[new Il(vt,ut),new Il(ut,St)]){const{start:Bt,end:Lt}=zt;T(Bt.x,Bt.y,Bt.z,Lt.x,Lt.y,Lt.z,Bt===vt?.005:.003,Bt===vt?.003:.0013,P),bt.push(zt)}}const Et=new at;for(let Mt=ct;Mt<rt.mats.length;Mt++){const vt=rt.mats[Mt],Dt=Mt-ct;Dt%9===8?Et.set(et,it*M(J,.76,1),O):bt[Dt%4].at(M(J,.08,1),Et),vt.setPosition(Et);const qt=Math.min(X?1.03:1.2,Et.y/.066);vt.scale(Et.setScalar(qt));const ut=Ne.smoothstep(vt.elements[13],it*.65,it*1.28);rt.cols[Mt].multiplyScalar(.57+.82*ut),rt.cols[Mt].r*=1.21+.55*ut}};for(let Q=0;Q<22;Q++){const X=2.39-Q*.226+M(L,-.016,.016),lt=Ne.smoothstep(Math.abs(X),.54,1.64);Y(X,!0,M(L,.15,.34)+.42*lt),Y(X,!1,M(L,.28,.62))}const ot=Xt(22032),$=Xt(25381),U=new at;for(const[Q,X,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,nt]=pt(ke,M(ot,-2.955,-2.84),.36+(X-.36)*.36),[et,O]=pt(ke,Q,X);T(ht,0,nt,et,lt,O,.014,.003,P);for(let tt=0;tt<6;tt++){const it=.38+tt*.101,rt=new at(ht+(et-ht)*it,lt*it,nt+(O-nt)*it),ct=M(ot,-.115,.095),dt=(tt%2?-1:1)*M(ot,.085,.19),mt=rt.clone().add(new at(ct*ke.ax+dt*ke.cx,M(ot,.075,.185),ct*ke.az+dt*ke.cz));T(rt.x,rt.y,rt.z,mt.x,mt.y,mt.z,.004,.0015,P);for(let wt=0;wt<Math.round(52*_);wt++){U.lerpVectors(rt,mt,M($,.17,1));const bt=t0($,2).multiplyScalar(M($,.53,1.14));bt.b*=1.29,Me(h,U.x,U.y,U.z,M($,.35,2.18),wt*2.4+tt,M($,-.65,.65),M($,.046,.093),bt)}}}}{((J,Y,ot,$,U)=>{for(let Q=0;Q<U*_;Q++){const X=z()*Y,ht=(z()<.5?-1:1)*(ot-.03-Math.pow(z(),3)*.4),nt=J.ox+J.ax*X+J.cx*ht,et=J.oz+J.az*X+J.cz*ht;z()<.62?Me(y,nt,$+.006,et,-Math.PI/2+M(z,-.45,.45),z()*6.3,M(z,-.3,.3),M(z,.04,.065),Lo(z).multiplyScalar(M(z,.85,1.25))):Me(S,nt,$+.012,et,-Math.PI/2+M(z,-.6,.6),z()*6.3,M(z,-.6,.6),M(z,.07,.11),new me(M(z,.42,.58),M(z,.28,.38),M(z,.1,.16)))}})(po,ls,N0,b0,64);const L=Xt(60613);((J,Y,ot,$,U,Q)=>{for(let X=0;X<Q;X++){const lt=M(L,Y,ot),nt=(X%2===0?-1:1)*($-M(L,.28,.8)),et=Math.round(M(L,7,15));for(let O=0;O<et;O++){const tt=Math.pow(L(),.7)*M(L,.16,.32),it=L()*Math.PI*2,rt=lt+Math.cos(it)*tt*1.6,ct=Math.max(-$+.22,Math.min($-.22,nt+Math.sin(it)*tt)),dt=J.ox+J.ax*rt+J.cx*ct,mt=J.oz+J.az*rt+J.cz*ct;if(L()<.72)Me(y,dt,U+.006+O*4e-4,mt,-Math.PI/2+M(L,-.3,.3),L()*6.3,M(L,-.25,.25),M(L,.075,.11),Lo(L).multiplyScalar(M(L,1,1.3)));else{const bt=L()<.5?new me(M(L,.5,.62),M(L,.33,.42),M(L,.1,.15)):new me(M(L,.32,.42),M(L,.2,.26),M(L,.08,.12));Me(S,dt,U+.02,mt,-Math.PI/2+M(L,-.7,.7),L()*6.3,M(L,-.9,.9),M(L,.11,.16),bt)}}}})(po,1,ls-.3,N0,b0,3)}const v0=[],ne=()=>{if(!v0.length)return;const q=Xt(31702974),L=new at,Z=Math.atan2(-De.ax,-De.az);for(let J=0;J<Math.round(1888*_);J++){const[Y,ot]=v0[J%v0.length];L.lerpVectors(Y,ot,M(q,.06,1));const[$,U]=xe(De,L.x,L.z),Q=Math.min(.79+$,-.18-$,-U-.97),X=Math.min(M(q,.122,.202),.83*Q),lt=(q()<.21?new me(.117,.17,.072):new me(.057,.094,.053)).multiplyScalar(M(q,.72,1.56)),ht=Z+M(q,-1.3,1.3);Oo.set(M(q,.92,2.97),ht,M(q,-1.06,1.06),"YXZ"),J0.set(X*M(q,1.46,1.87),X,X),h.add(K0.compose(L,Qo.setFromEuler(Oo),J0),lt)}},be=(q,L,Z)=>{const J=q<0,Y=Xt(J?2363:2974),ot=Xt(J?29742363:23632974),$=(lt,ht,nt)=>{const[et,O]=pt(De,lt,q*ht);return new at(et,nt,O)},U=[],Q=(lt,ht,nt,et=0)=>{T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.72);for(let O=0;O<et;O++){const tt=lt.clone().lerp(ht,(O+M(Y,.27,.99))/et),[it,rt]=xe(De,tt.x,tt.z),ct=it>.301,dt=rt*q<1.048,mt=rt*q+M(Y,dt?-.185:-.121,.132),wt=!J&&tt.y<2.64&&!dt?Math.max(1.159,mt):mt,bt=it+M(Y,-.087,.104),Et=ct?tt.y-M(Y,.05,.151):dt?Math.max(lo.gateway.top+.155-.145*(wt/.98)**2,tt.y+M(Y,.036,.104)+.065*Math.sin(8*rt)**4):tt.y+M(Y,-.108,.143),Mt=$(ct?M(Y,.32,.383):!J&&wt>1.19?Math.min(bt,-.03):bt,wt,Et);T(tt.x,tt.y,tt.z,Mt.x,Mt.y,Mt.z,.0034,.0014),U.push([tt,Mt,Y()<.4&&Mt.y>2.25])}return ht};if(J){const lt=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),ht=Q(lt,$(-.216,1.762,.937),.031),nt=Q(ht,$(-.213,1.32,1.32),.021),et=Q(nt,$(-.223,1.22,1.87),.013),O=Q(et,$(-.152,1.31,2.285),.011),tt=Q(ht,$(-.224,1.914,1.56),.022),it=Q(tt,$(-.205,1.745,2.285),.013),rt=Xt(31702363),ct=(vt,Dt,qt)=>{const ut=Q(vt,$(M(rt,-.509,-.431),Dt,qt),.011);for(let St=0;St<8;St++){const zt=St*2.4+rt(),Bt=$(M(rt,-.611,-.376),Math.max(1.089,Dt+M(rt,.184,.342)*Math.cos(zt)),qt+M(rt,.174,.331)*Math.sin(zt)),Lt=vt.clone().lerp(ut,M(rt,.71,1));v0.push([Lt,Q(Lt,Bt,.005)])}};ct(nt,1.41,1.597),ct(et,1.306,1.911),ct(O,1.772,2.134),ct(it,2.254,2.112),ct(tt,1.858,1.711),ct(tt,2.276,1.473),ct(tt,2.649,1.884),ct(ht,2.115,1.034);const dt=Q(lt,$(-.291,2.11,.753),.023),mt=Q(dt,$(-.32,2.387,1.052),.015),wt=Q(mt,$(-.244,2.566,1.665),.011);ct(mt,2.37,1.085),ct(wt,2.535,1.637),ct(it,2.034,1.927),ct(nt,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const bt=Q(O,$(.064,1.128,2.62),.01,6),Et=Q(bt,$(.241,1.462,2.435),.008,6);Q(Et,$(.277,1.124,2.205),.006,7),Q(bt,$(-.021,1.345,2.712),.007,5);let Mt=bt;for(const vt of[.932,.745,.556,.367,.178,-.011,-.2]){const Dt=lo.gateway.top+.08-.145*(vt/.98)**2;Mt=Q(Mt,$(.187+.012*Math.sin(vt*6),vt,Dt+.009),.009,3),vt===.745&&Q(Mt,$(.383,.619,2.629),.004,3)}}else{const lt=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),ht=Q(lt,$(-.193,1.536,1.53),.018),nt=Q(ht,$(-.22,1.295,2.231),.013),et=Q(nt,$(.005,1.16,2.555),.011,8);Q(et,$(.091,1.167,2.353),.008,5),Q(et,$(.015,1.576,2.68),.009,6);const O=Q(et,$(.176,.924,2.516),.007,2),tt=Q(O,$(.197,.705,2.567),.006,3);Q(tt,$(.337,.34,2.65),.005,2),Q(nt,$(-.122,1.77,2.448),.008,6),Q(nt,$(.025,1.181,2.289),.007,6)}const X=new at;for(let lt=0;lt<L;lt++){const[ht,nt]=U[lt%U.length];X.lerpVectors(ht,nt,M(ot,.195,1));const et=t0(ot,lt%5?1:2).multiplyScalar(M(ot,.62,1.28)),[O,tt]=xe(De,X.x,X.z),it=Math.abs(tt)<1.106&&O<.329,rt=it?M(ot,.66,1.257):M(ot,.45,2.67);Me(h,X.x,X.y,X.z,rt,lt*2.4,M(ot,-.39,.39),M(ot,.059,it?.105:.128),et)}for(let lt=0;lt<Z;lt++){const[ht,nt,et]=U[lt%U.length],O=et&&ot()<(J?.67:.48);X.lerpVectors(ht,nt,M(ot,O?.78:.68,1));const tt=O?new me(M(ot,.26,.55),M(ot,.012,.04),M(ot,.17,.38)):t0(ot,1).multiplyScalar(M(ot,.44,1));Me(m,X.x,X.y,X.z,ot()*6,ot()*6,ot()*6,M(ot,.021,O?.043:.05),tt)}},Te=[];for(const q of o.climbers){const L=q.q[0]-q.p[0],Z=q.q[1]-q.p[1],J=Math.hypot(L,Z);if(J<1)continue;const Y=L/J,ot=Z/J,[$,U]=ps(...q.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,X=q.p[0]===-184.28&&q.p[1]===9.32&&q.q[0]===-187.71&&q.q[1]===11.38;if(q.shadeHost){const ct=mo.climbers.find(St=>St.id==="np-bougainvillea-3"),[dt,mt]=ct.at,wt=(St,zt,Bt)=>new at(dt+Y*St+q.n[0]*Bt,zt,mt+ot*St+q.n[1]*Bt),bt=(St,zt,Bt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,.8*Bt),Et=Xt(42205),Mt=Xt(42204);let vt=wt(0,Zn-.05,.08);const Dt=wt(-.04,1.04,.41);bt(vt,Dt,.039),vt=Dt;const qt=ct.from,ut=19;for(let St=0;St<=ut;St++){const zt=St/ut,Bt=qt+zt*(ct.height-qt-.19),Lt=wt(.102*Math.sin(9*zt),Bt,.425+.028*Math.sin(19*zt));bt(vt,Lt,.037-.027*zt),vt=Lt;for(const Yt of[-1,1]){const le=Ne.smoothstep(Bt,3.69,4.15),ie=Yt<0?.52:.58,je=Ne.lerp(ie,ct.spread*.5-.11,le),Ve=M(Et,-.12,.18),Ke=wt(Yt*M(Et,.04,je*.57),Bt+Ve,.49);bt(Lt,Ke,.012);const ze=Bt>3.7?.63:.23;for(let $e=0;$e<7;$e++){const s0=Math.min(.14+le*.15,ct.height-Bt-.03),d0=wt(Yt*M(Et,.02,je),Bt+M(Et,-.21,s0),M(Et,.49,.8));bt(Ke,d0,.005);const i0=Et()<ze;for(let f0=0;f0<Math.ceil(14*_);f0++){const w0=f0%4===0?Lt.clone().lerp(Ke,Mt()):Ke.clone().lerp(d0,Mt());Me(h,w0.x,w0.y,w0.z,Mt()*6,f0*2.4,Mt()*6,M(Mt,.082,.152),t0(Mt,1)),i0&&f0%2===0&&(w0.lerp(d0,M(Mt,.72,.97)),Me(m,w0.x,w0.y,w0.z,Mt()*6,f0*2.4,Mt()*6,M(Mt,.041,.069),Lo(Mt)))}}}}}const lt=q.shadeHost||X||$>8&&$<26.1&&Math.abs(U)<2.3||Q||q.hidden||ih(q.p,q.q)||Uh(q.p,q.q)==="traced"?Ut():void 0,[ht,nt]=xe(ke,...q.p),et=Math.hypot(ht+3.384,nt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(q.top-1.95)<.01,[O,tt]=xe(vo,...q.p),it=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,rt=Math.max(1,Math.floor(J/3.2));for(let ct=0;ct<rt;ct++){if(a()>.8&&q.base===void 0)continue;const dt=(ct+.5)*(J/rt)+(q.base===void 0?M(a,-.6,.6):0),mt=q.base===void 0?M(a,1.4,2.6):J,wt=q.p[0]+Y*(q.stemAt??dt)+q.n[0]*.12,bt=q.p[1]+ot*(q.stemAt??dt)+q.n[1]*.12;if(n(wt,bt,.05))continue;const Et=et&&ct===0?Ut():void 0,Mt=q.top===2.42&&q.base===1.65&&Math.abs(xe(De,...q.p)[0]-.16)<.001,vt=h.mats.length,Dt=m.mats.length,qt=Mt?os([x,h.mats,h.cols,m.mats,m.cols]):void 0,ut=0;T(wt-q.n[0]*.06,ut,bt-q.n[1]*.06,wt-q.n[0]*.04,q.top*.7,bt-q.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const Bt=M(a,-.5,.5);a(),T(wt-q.n[0]*.04,q.top*.45,bt-q.n[1]*.04,wt+Y*Bt-q.n[0]*.03,q.top-M(a,.3,.6),bt+ot*Bt-q.n[1]*.03,.018,.01)}const St=Math.round(mt*62*_);for(let zt=0;zt<St;zt++){const Bt=M(a,-.5,.5)*mt,Lt=Math.pow(a(),.7),Yt=q.top+.2-Lt*(q.base===void 0?Math.min(2.4,q.top*.85):q.top-q.base)*(.55+.45*Math.cos(Bt*1.4));if(Yt<.25)continue;const le=.08+M(a,0,.3)*(1-Lt*.6)+(Yt>q.top-.25?M(a,-.35,.05):0),ie=M(a,.14,.26),je=a(),Ve=Math.round(M(a,14,26)),Ke=Lo(a);je<.25&&Ke.setRGB(M(a,.42,.55),M(a,.01,.03),M(a,.08,.14));for(let ze=0;ze<Ve+14;ze++){const $e=M(a,-1,1)*ie,s0=M(a,-1,.6)*ie,d0=M(a,-.4,1)*ie;let i0=q.p[0]+Y*(dt+Bt+$e)+q.n[0]*(le+d0);const f0=Yt+s0;let w0=q.p[1]+ot*(dt+Bt+$e)+q.n[1]*(le+d0);if(f0<.15||n(i0,w0,-.05)&&f0<2)continue;if(q.copingTop!==void 0&&f0<q.copingTop+.13){const X0=le+d0-.15,co=(Math.hypot(X0,.05)-X0)/2;i0+=q.n[0]*co,w0+=q.n[1]*co}const D0=it&&xe(vo,i0,w0)[0]<1.99?os([h.mats,h.cols,m.mats,m.cols]):void 0;if(ze<Ve){const X0=Ke.clone().multiplyScalar(M(a,.8,1.15));Me(m,i0,f0,w0,a()*6,a()*6,a()*6,M(a,.045,.07),X0)}else Me(h,i0,f0,w0,a()*6,a()*6,a()*6,M(a,.08,.12),t0(a,1));D0==null||D0()}}if(qt){const zt=h.mats.length-vt,Bt=m.mats.length-Dt;qt(),be(Math.sign(xe(De,...q.p)[1]),zt,Bt)}for(const zt of[1.2,2,2.8]){if(q.base!==void 0||zt>q.top-.15||zt<ut+.3)continue;const Bt=q.p[0]+Y*dt+q.n[0]*.035,Lt=q.p[1]+ot*dt+q.n[1]*.035,[Yt,le]=xe(ye,Bt,Lt),ie=Math.abs(Y*ye.ax+ot*ye.az)*(mt/2+.2);le>1.5&&le<2.6&&Yt+ie>26.8&&Yt-ie<31.1||w.obox(Bt,Lt,Y,ot,mt+.4,.008,zt-.004,zt+.004)}Et==null||Et(),I.push({x:wt,z:bt,kind:"cicada"})}if(et){const ct=Xt(2203),dt=Xt(22033),mt=Math.atan2(q.n[0],q.n[1]),wt=(bt,Et,Mt,vt=!1)=>{const Dt=Ft(bt.map(([ut,St],zt)=>{const[Bt,Lt]=xe(ke,q.p[0]+Y*ut+q.n[0]*.094,q.p[1]+ot*ut+q.n[1]*.094);return[Bt,Lt,St,Et*.79**zt]})),qt=bt[0][0]>2.5;for(let ut=Mt;ut<bt.length;ut++)for(let St=0;St<4;St++){const zt=Dt.getPoint((ut-1+(St+.85)/4)/(bt.length-1)),Bt=(St%2?-1:1)*M(dt,.041,.133),Lt=M(dt,.014,.06),Yt=zt.clone().add(new at(Y*Bt+q.n[0]*Lt,M(dt,-.17,.08),ot*Bt+q.n[1]*Lt));T(zt.x,zt.y,zt.z,Yt.x,Yt.y,Yt.z,.005,.0018,P);for(let le=0;le<Math.round(17*_);le++){const{x:ie,y:je,z:Ve}=zt.clone().lerp(Yt,ct());vt&&le%5===0&&Me(m,ie,je,Ve,ct()*6,ct()*6,ct()*6,.051,Lo(ct));const Ke=le%3?2.68:.42;Me(h,ie,je,Ve,Ke+M(ct,-.24,.24),mt+M(ct,-.42,.42),M(ct,-1.18,1.18),M(ct,.094,qt?.188:.158),t0(ct,1).multiplyScalar(M(ct,.21,qt?.57:.76)))}}};wt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),wt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),wt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),wt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),wt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),wt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),wt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),wt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),wt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),wt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),wt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),wt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),X)for(const ct of[1,-1]){const dt=ct<0,mt=dt?"np-bougainvillea-1":"np-bougainvillea-2",wt=mo.climbers.find(zt=>zt.id===mt),[bt,Et]=wt.at,Mt=Xt(fn(mt)),vt=Xt(fn(mt+"-leaves")),Dt=(zt,Bt,Lt)=>new at(bt+Y*ct*zt+q.n[0]*Lt,Bt,Et+ot*ct*zt+q.n[1]*Lt),qt=(zt,Bt,Lt)=>T(zt.x,zt.y,zt.z,Bt.x,Bt.y,Bt.z,Lt,.78*Lt);let ut=Dt(0,Po-.04,.108);const St=22;for(let zt=0;zt<St;zt++){const Bt=.58+(wt.height-.72)*zt/(St-1);if(Bt<Po+.32)continue;const Lt=Bt>2.67&&Bt<3.98,Yt=Lt?(dt?.024:-.114)+.018*Math.sin(zt*1.44):.095+.05*Math.sin(zt*.81),le=Dt(Yt,Bt,.12+.02*Math.cos(zt));if(qt(ut,le,.038-.025*zt/St),ut=le,Lt){Te.push({joint:le,side:ct,node:Dt});continue}const ie=Bt>3.98,je=ie?dt?.98:.85:.52,Ve=Dt(M(Mt,.08,je*.67),Bt+.05,ie?.35:.28);qt(le,Ve,.011);const Ke=Bt>(dt?3.9:3.1)||Bt>1.7&&Mt()<.19;for(let ze=0;ze<(ie?28:14);ze++){const $e=Dt(M(Mt,.03,je),Bt+M(Mt,-.17,ie?.23:.14),ie?M(Mt,.46,.82):M(Mt,.32,.67));qt(Ve,$e,.004);for(let s0=0;s0<Math.ceil(10*_);s0++){const d0=Ve.clone().lerp($e,vt());if(Me(h,d0.x,d0.y,d0.z,vt()*6,vt()*6,vt()*6,M(vt,.075,.124),t0(vt,1)),Ke&&s0%2===0){const i0=Ve.clone().lerp($e,M(vt,.72,1));Me(m,i0.x,i0.y,i0.z,vt()*6,vt()*6,vt()*6,M(vt,.044,.061),Lo(vt))}}}}}}const Ie=(q,L,Z,J,Y)=>{const ot=q===-168.46&&L===11.7&&!Qr(q,L);if(!ot&&n(q,L,.3))return;const $=Xt(Math.round(q*1009+L*1709)),U=Xt(Math.round(L*1777+q*379)),Q=new at(q+M($,-.14,.14),Z*.49,L+M($,-.14,.14)),X=q===-193.2&&L===20.6?Po-.04:ot?-.02:0;T(q,X,L,Q.x,Q.y,Q.z,.16,.11);const lt=Y?6:5;for(let ht=0;ht<=lt;ht++){const nt=ht*2*Math.PI/lt+M($,-.25,.25),et=ht===lt?0:J*M($,.36,.52),O=new at(q+Math.cos(nt)*et,Z*(ht===lt?.87:M($,.65,.78)),L+Math.sin(nt)*et);ot&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const it=nt+tt*2.4,rt=J*M($,.11,.27),ct=O.clone().add(new at(rt*Math.cos(it),J*M($,-.025,.21),rt*Math.sin(it)));T(O.x,O.y,O.z,ct.x,ct.y,ct.z,.034,.012);const dt=J*M($,.14,.21);D(ct.x,ct.y,ct.z,dt*(ot?.68:.82),ot?.71:.84);for(let mt=0;mt<18;mt++){const wt=mt*2.4+it,bt=(mt+.5)/9-1,Et=Math.sqrt(1-bt*bt),Mt=new at(Math.cos(wt)*Et,bt*.84,Math.sin(wt)*Et).multiplyScalar(dt),vt=ct.clone().addScaledVector(Mt,.53),Dt=ct.clone().add(Mt);ot&&(Dt.y-=.19*Et*Et),T(ct.x,ct.y,ct.z,Dt.x,Dt.y,Dt.z,.011,.004);for(let qt=0;qt<Math.ceil(6+6*_);qt++){const ut=Dt.clone().lerp(vt,U()*.42);Me(h,ut.x,ut.y,ut.z,M(U,.55,2.25),Math.PI/2-wt+M(U,-1.35,1.35),M(U,-.75,.75),M(U,.1,.18),ot?t0(U,2).multiplyScalar(1.28):t0(U,tt%3===0?2:0))}}}}j.push({x:q,z:L,r:.3}),I.push({x:q,z:L,kind:"cicada"})},_e=(q,L,Z,J,Y)=>{const ot=Xt(Math.round(q*1009+L*1709)),$=Xt(Math.round(L*1777+q*379)),U=(et,O,tt,it)=>T(et.x,et.y,et.z,O.x,O.y,O.z,tt,it,P),Q=new at(q,0,L),X=new at(q+Y[0],Z*.4,L+Y[1]),lt=Q.clone().lerp(X,.5).add(new at(-Y[0]*.12,0,-Y[1]*.12));U(Q,lt,.17,.145),U(lt,X,.145,.125);const ht=(et,O,tt,it,rt)=>{const ct=t0($,rt?0:2).multiplyScalar(1.4);Me(v,et.x,et.y,et.z,tt,O,M($,-.45,.45),it*M($,.85,1.25),ct)},nt=7;for(let et=0;et<nt;et++){const O=et===nt-1,tt=et*2*Math.PI/(nt-1)+M(ot,-.25,.25),it=(dt,mt,wt=tt)=>new at(X.x+Math.cos(wt)*dt*J,mt*Z,X.z+Math.sin(wt)*dt*J),rt=it(O?.05:.2,M(ot,.56,.61)),ct=it(O?.1:M(ot,.42,.5),M(ot,.72,.8));U(X,rt,.082,.056),U(rt,ct,.056,.032);for(let dt=0;dt<7;dt++){const mt=tt+(O?dt*.9:(dt-3)*.23)+M(ot,-.1,.1),wt=O?M(ot,.12,.4):dt%2?M(ot,.52,.72):M(ot,.74,.93),bt=it(wt,.97-.4*wt*wt+M(ot,-.07,.06),mt),Et=rt.clone().lerp(ct,M(ot,.45,1)),Mt=Et.clone().lerp(bt,.55).add(new at(0,.05*Z,0));U(Et,Mt,.024,.015),U(Mt,bt,.015,.006);const vt=Math.ceil(10+8*_);for(let Dt=0;Dt<vt;Dt++){const qt=Math.sqrt((Dt+.5)/vt),ut=qt<.5?Et.clone().lerp(Mt,qt*2):Mt.clone().lerp(bt,qt*2-1);ht(ut,-Math.PI/2-mt+M($,-1.5,1.5)*(1.25-.6*qt),M($,-.55,.3)-.4*qt,1.55,Dt%3===0)}}}j.push({x:q,z:L,r:.3}),I.push({x:q,z:L,kind:"cicada"})},Ee=(q,L,Z)=>{const J=q+M(a,-.4,.4),Y=L+M(a,-.4,.4);T(q,0,L,J,Z,Y,.26,.2,A),T(J,Z-.6,Y,J,Z+.15,Y,.3,.34,A);const ot=26;for(let $=0;$<ot;$++){const U=$%3===0,Q=U?M(a,.35,.75):M(a,-.45,.1),X=$*2.399+a()*.25;Me(l,J,Z+(U?.12:0),Y,Q,X,M(a,-.15,.15),(U?.75:1)*M(a,.9,1.15),t0(a,2))}j.push({x:q,z:L,r:.35})},Ge=(q,L,Z)=>{T(q,0,L,q,Z*.3,L,.12,.1);const J=new Ro(.06,.5,Z-.7,10,6),Y=J.getAttribute("position");for(let $=0;$<Y.count;$++){const U=Y.getY($)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,X=Math.atan2(Y.getZ($),Y.getX($)),lt=Q*(.9+.15*Math.sin(X*5+U*9));Y.setXYZ($,Math.cos(X)*lt,Y.getY($),Math.sin(X)*lt)}J.computeVertexNormals(),J.translate(q,.7+(Z-.7)/2,L),g.push(J);const ot=Math.round(1700*_);for(let $=0;$<ot;$++){const U=a(),Q=.6+U*(Z-.6),X=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;Me(i,q+Math.cos(lt)*X,Q,L+Math.sin(lt)*X,M(a,-1.2,0),lt+Math.PI/2,M(a,-.5,.5),M(a,.13,.18),t0(a,1))}},[Ce,Ze]=pt(ke,-2.93,-.24);if(!n(Ce,Ze,.3)){const q=Xt(22031),L=X=>{const lt=Ft(X),ht=P[P.length-1],{radialSegments:nt,tubularSegments:et}=ht.parameters,O=ht.getAttribute("position"),tt=O.count-nt-1,it=new uo,rt=[];for(let ct=1;ct<nt-1;ct++)rt.push(0,ct+1,ct);return it.setFromPoints(Array.from({length:nt},(ct,dt)=>new at().fromBufferAttribute(O,tt+dt))),it.setIndex(rt),it.computeVertexNormals(),P.push(it),{limb:lt,steps:et,tube:ht}},{tube:Z}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),Y=Z.getAttribute("normal"),ot=Z.getAttribute("uv");for(let X=0;X<J.count;X++){const lt=J.getY(X),ht=Y.getX(X),nt=Y.getZ(X),et=ht*ke.cx+nt*ke.cz,O=ht*ke.ax+nt*ke.az;if(ot.setXY(X,-2+.112*O,.112*et),lt<=.01||lt>=1.95)continue;const tt=(ct,dt)=>1-Ne.smoothstep(Math.abs(lt-ct),0,dt),it=.025*tt(.68,.66)-.017*tt(1.42,.49),rt=.021*tt(.11,.21)+.009*tt(.79,.17)+(.009+.021*Math.max(0,O+.35*et))*tt(1.26,.24)+.012*tt(1.8,.15);J.setXYZ(X,J.getX(X)+ht*rt+ke.cx*it,lt,J.getZ(X)+nt*rt+ke.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Xt(22034),U=new at,Q=(X,lt,ht)=>{const{limb:nt,steps:et}=L([X,lt,ht]),O=[];for(let it=0;it<11;it++){const rt=nt.getPointAt(1-Math.floor((10-it)/2)/et),ct=it*2.4+q(),dt=M(q,.083,.235),mt=rt.clone().add(new at(dt*Math.sin(ct),M(q,-.08,.2),dt*Math.cos(ct)));T(rt.x,rt.y,rt.z,mt.x,mt.y,mt.z,.009,.003,P),O.push([rt,mt])}const tt=Math.round(162*_)+Math.round(59*_);for(let it=0;it<tt;it++){const[rt,ct]=O[it%O.length];U.lerpVectors(rt,ct,M($,.56,1));const dt=Math.atan2(ct.x-rt.x,ct.z-rt.z)+2.4*Math.floor(it/O.length),mt=Ne.smoothstep(U.y,2.58,3.32),wt=t0($,1).multiplyScalar(M($,.24,.55)+.19*mt);wt.r*=1.1,wt.b*=1.94,Me(h,U.x,U.y,U.z,M($,.9,2.67),dt,M($,-.72,.72),M($,.13,.222),wt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Ie(-149.3,37,4.6,2.6,!0),Ie(-147.2,42.8,4.2,2.4,!0),Ie(-168.46,11.7,6,3.4,!1),Ie(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=($,U,Q)=>new at(-175.35+$*Math.cos(Z)+Q*Math.sin(Z),Zn+U,7-$*Math.sin(Z)+Q*Math.cos(Z)),Y=($,U=!1)=>{const Q=$.map(([wt,bt,Et])=>J(wt,bt,Et)),X=Q.length-1,lt=24,ht=[],nt=[],et=new at,O=new at(0,1,0),tt=(wt,bt,Et,Mt,vt=!1)=>{const Dt=new at(1,0,0).cross(bt).normalize(),qt=bt.clone().cross(Dt),ut=ht.length;for(let St=0;St<lt;St++){const zt=2*Math.PI*St/lt,Bt=zt+.24*Mt+.09*Math.sin(3*Mt);et.copy(qt).multiplyScalar(Math.cos(zt)).addScaledVector(Dt,Math.sin(zt));const Lt=Math.pow(.5+.5*Math.cos(7*Bt+Math.sin(3*zt)),4),Yt=Math.hypot(2.65*Math.sin(.5*(zt-1.25-.42*Math.sin(Mt))),4.3*(Mt-X*.62)),le=.16*(1-Ne.smoothstep(Yt,.05,.59)),ie=.037*Math.sin(3*Bt)+.023*Math.sin(5*Bt+.8),je=U?(1-Ne.smoothstep(Mt,.12,.97))*(.14+.105*Math.cos(5*Bt)):0,Ve=U?0:Ne.smoothstep(Mt,X-.95,X-.1)*(1-Ne.smoothstep(Mt,X+.22,X+.75))*(.36+.115*Math.sin(4*zt+Q[X].x)+.08*Math.cos(7*Bt))*Math.max(0,1+Math.min(0,et.z)*3),Ke=Et*((vt?1:.935+ie-.128*Lt-le)+je+Ve);if(ht.push(wt.clone().addScaledVector(et,Ke)),!ut)continue;const ze=ut+St,$e=ut+(St+1)%lt;nt.push(ze-lt,ze,$e,ze-lt,$e,$e-lt)}};for(let wt=0;wt<=X*6;wt++){const bt=wt/6,Et=Math.min(X-1,Math.floor(bt)),Mt=Q[Et].clone().lerp(Q[Et+1],bt-Et),vt=Q[Et+1].clone().sub(Q[Et]).normalize();wt===X*6?vt.copy(O):Et>0&&wt%6===0&&vt.add(Q[Et].clone().sub(Q[Et-1]).normalize()).normalize();const Dt=Ne.lerp($[Et][3],$[Et+1][3],bt-Et);tt(Mt,vt,Dt,bt)}const it=Q[X],rt=$[X][3],ct=(wt,bt)=>tt(it.clone().addScaledVector(O,wt*rt),O,bt*rt,X+wt,!0);U?(ct(.45,.835),ct(.86,.49)):(ct(.38,.9),ct(.7,.71),ct(.77,.59),ct(.69,.49));const dt=new uo().setFromPoints(ht);dt.setIndex(nt),dt.computeVertexNormals(),x.push(dt);const mt=(wt,bt)=>{const Et=new uo().setFromPoints(wt),Mt=[];for(let vt=1;vt<lt-1;vt++)Mt.push(0,bt?vt:vt+1,bt?vt+1:vt);return Et.setIndex(Mt),Et.computeVertexNormals(),Et};if(x.push(mt(ht.slice(0,lt),!0)),(U?x:Rt).push(mt(ht.slice(-lt),!1)),!U&&rt>.12){const wt=it.x<-175.35,bt=new at(wt?-.62:.37,wt?.04:.21,1).normalize(),Et=it.clone().lerp(Q[X-1],wt?.28:.13),Mt=Et.clone().addScaledVector(bt,1.59*rt),vt=Mt.clone().addScaledVector(bt,.13*rt);T(Et.x,Et.y,Et.z,Mt.x,Mt.y,Mt.z,.86*rt,.61*rt),T(Mt.x,Mt.y,Mt.z,vt.x,vt.y,vt.z,.61*rt,.44*rt);const Dt=new Al(.53*rt,14);Dt.applyQuaternion(new Es().setFromUnitVectors(new at(0,0,1),bt));const qt=Mt.clone().addScaledVector(bt,.09*rt);Rt.push(Dt.translate(qt.x,qt.y,qt.z))}};Y([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Y([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Y([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Y([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Y([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const ot=Xt(122205);for(const[$,U,Q,X]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J($,U,Q);for(let ht=0;ht<16;ht++){const nt=ht*2.4;Me(h,lt.x+X*.68*Math.cos(nt),lt.y+X*.68,lt.z+X*.68*Math.sin(nt),M(ot,.2,1.4),nt,0,M(ot,.07,.14),t0(ot,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}Ie(-158.37,62.56,4,2.2,!0),Ie(-139,47,5,3,!1),Ie(-166.5,79.7,4.2,2.4,!0);const Le=Ut();Ee(-188.4,75.6,9),Le();for(const[q,L,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]])Ee(q,L,Z);const Oe=Ut();Ee(-190,12,10),Ge(-187.5,22,9),Ge(-187,18,8.5),Oe(),Ie(-193.2,20.6,5.7,3.6,!1);for(const[q,L,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ge(q,L,Z);const Pt=(q,L,Z)=>{for(let Y=0;Y<34;Y++){const ot=Y/34,$=.15+ot*1.15,U=new me(M(a,.1,.14),M(a,.2,.25),M(a,.15,.19));Me(p,q,.04,L,-$,Y*2.399+a()*.2,0,Z*(1.05-ot*.45)*M(a,.9,1.1),U)}j.push({x:q,z:L,r:.35*Z+.2})},ee=new uo;{const q=[],L=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Y=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const ot of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],X=ot<0?U===4||U===8:U===6||U===9;for(const lt of X?[-1,1]:[0]){const ht=q.length/3;for(const nt of[0,.48,1]){const et=ot*nt,O=et*Y[U],tt=Q*(1-Q),it=Q+tt*nt*.18+lt*nt*nt*.014,rt=.39*Q*Q*Q+tt*(.23*nt*nt+.07*et*Math.sin(19*Q))+.014*lt*nt*nt+.007*(1-nt)*Q;q.push(O,it,rt),L.push(2.5+.5*et,Q)}if($>=0&&lt!==1)for(let nt=0;nt<2;nt++){const et=$+nt,O=ht+nt;ot>0?Z.push(et,et+1,O,O,et+1,O+1):Z.push(et,O,et+1,O,O+1,et+1)}$=ht}}}ee.setAttribute("position",new P0(q,3)),ee.setAttribute("uv",new P0(L,2)),ee.setIndex(Z),ee.computeVertexNormals(),ee.computeBoundingSphere(),ee.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const Pe=new oo(ee,t.leaves),ge=[],pe=(q,L,Z=1,J=!1)=>{J&&ge.push([q,L]);for(let Y=0;Y<12;Y++){const ot=a()*6.3,$=M(a,.1,.6);if(J){const U=M(a,-.3,.3),Q=M(a,.5,.75)*Z,X=t0(a,0),lt=Y/11,ht=.29*$+.42*lt,nt=(.73-.45*lt+.19*U)*Z*(q===-178.87?1:.77),et=Math.sin(ht)*nt,O=q+Math.sin(ot)*et,tt=Math.cos(ht)*nt,it=L+Math.cos(ot)*et;if(T(q,0,L,O,tt,it,.012*Z,.005*Z),Me(p,q,.01,L,ht+.11,ot,0,nt*.75,X.clone().lerp(new me(.18,.13,.045),lt).multiplyScalar(.68)),Y===7||Y===10)continue;Oo.set(ht+.65*lt*lt,ot+1.5*U,U,"YXZ"),J0.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new me(.37,.43,.23).lerp(new me(.51,.45,.16),lt);Pe.add(K0.compose(Go.set(O,tt,it),Qo.setFromEuler(Oo),J0),X.lerp(rt,.81).multiplyScalar(.87+U));continue}T(q,0,L,q+Math.sin(ot)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(ot)*Math.sin($)*.5*Z,.012*Z,.01*Z),Me(p,q+Math.sin(ot)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(ot)*Math.sin($)*.5*Z,-$-.2,ot,M(a,-.3,.3),M(a,.5,.75)*Z,t0(a,0))}for(let Y=0;Y<4;Y++){const ot=q+M(a,-.25,.25),$=M(a,.85,1.1)*Z,U=L+M(a,-.25,.25);T(q,0,L,ot,$,U,.009*Z,.005*Z),Me(u,ot,$,U,0,a()*6,1.4,.06,new me(.8,.28,.03))}j.push({x:q,z:L,r:.4})},ue=Ut();Ee(-169.9,11.6,5.4),ue();const Qe=Ut();Ee(-169.7,28.4,4.3),Qe(),pe(-178.87,26.5,2.4,!0),pe(-178.15,26.19,2.1,!0);const m0=Ut();pe(-172.2,28.4),m0(),Pt(-178,28.1,.75);const u0=Ut();Pt(-183.1,12.5,.9),u0(),Pt(-169.4,12.2,.7);const L0=(q,L)=>.75*Math.max(0,Math.abs(q)-.27)+.625*Math.max(0,L-1.28),n0=(q,L,Z,J,Y,ot,$=0,U=0,Q=!1)=>{const X=Math.hypot(Z-q,J-L),lt=(Z-q)/X,ht=(J-L)/X,nt=new ts(X-$,Y-.08,ot-.1,1,Q?2:1,Q?3:1);if(Q){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++){const it=Math.abs(O.getZ(tt));O.getY(tt)===0&&O.setY(tt,.6),it<.3&&O.setZ(tt,Math.sign(O.getZ(tt))*.27),O.getX(tt)<0&&O.setX(tt,-X/2+L0(O.getZ(tt),O.getY(tt)+(Y-.08)/2))}nt.computeVertexNormals()}if(U>0){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++)O.getX(tt)<0&&O.setX(tt,O.getX(tt)+U)}nt.rotateY(-Math.atan2(ht,lt)),nt.translate((q+Z-$*lt)/2,(Y-.08)/2,(L+J-$*ht)/2),g.push(nt);const et=Math.round(X*ot*260*_);for(let O=0;O<et;O++){const tt=M(a,0,X-$),it=a();let rt=M(a,-.5,.5)*ot,ct=M(a,.05,Y);it<.4?ct=Y+M(a,-.04,.02):rt=(it<.7?-.5:.5)*ot+M(a,-.03,.03);let dt=tt;Q&&tt<.45&&(dt=.115+tt*(.45-.115)/.45,ct=Math.min(ct,Y-.083),rt=Ne.clamp(rt,-.347,.347));const mt=tt<U?os([i.mats,i.cols]):void 0;Me(i,q+lt*dt-ht*rt,ct,L+ht*dt+lt*rt,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.07*M(a,.8,1.2),t0(a,1)),mt==null||mt()}for(let O=.3;O<X-$;O+=.6)j.push({x:q+lt*O,z:L+ht*O,r:ot*.5+.05})};for(const[q,L,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=q<=.2?Ut(!0):void 0,Y=q===3.1?4.75-q:0;n0(...pt(g0,q,1.23),...pt(g0,L,1.23),Z,.59,0,Y);for(let ot=q+.28;ot<L;ot+=.47){const[$,U]=pt(g0,ot,1.11),Q=ot<q+Y?Ut(!0):void 0;W($,Z-.1,U,.24,95,0,h,.072,{col:()=>new me(.36,.45,.84),frac:.24,sc:u,size:.043}),Q==null||Q()}J==null||J()}{const q=Xt(22862540),L=new ts(2,2,2,27,9,6).toNonIndexed(),Z=L.getAttribute("position");for(let mt=0;mt<Z.count;mt++){const wt=Z.getX(mt),bt=Z.getY(mt),Et=Z.getZ(mt),Mt=Ne.smoothstep(bt,.35,1),vt=1-Ne.smoothstep(wt,-1,-.74),Dt=1.63+1.49*wt+vt*(.093*Et*Et+.06*Mt),qt=Ne.smoothstep(Dt,2.02,3.1),ut=1.29-.15*vt+.044*Math.sin(Dt*5+Et)+.024*Math.cos(13*Dt-Et)-.047*Et*Et,St=Ne.lerp(ut,1.46,qt),zt=bt===-1?-.01:.24+(St-.24)*(.5+.5*bt),Bt=Ne.clamp(.235+.2*Dt,.425,.835),Lt=1-Ne.smoothstep(zt-Bt,.03,.35),Yt=1.284+Et*(.235-.042*Mt-.046*vt)+.013*Math.sin(9*Dt+bt),le=Ne.lerp(Yt,1.23+.245*Et,qt),ie=Ne.lerp(le,.984+.009*Math.sin(13*Dt),Lt*Math.max(0,-Et)),[je,Ve]=pt(g0,Dt,ie);Z.setXYZ(mt,je,zt,Ve)}L.computeVertexNormals(),g.push(L);const J=new at,Y=new at,ot=new at,$=new at,U=new at,Q=new at,X=new at,lt=new H0,ht=new at,nt=new at,et=Xt(25402286),O=Xt(22862541),tt=new ks(J,Y,ot);for(let mt=0;mt<Z.count;mt+=3){J.fromBufferAttribute(Z,mt),Y.fromBufferAttribute(Z,mt+1),ot.fromBufferAttribute(Z,mt+2),tt.getNormal($);const wt=-$.x*g0.cx-$.z*g0.cz,bt=-$.x*g0.ax-$.z*g0.az,Et=Math.max(.08,wt,bt*1.52,$.y*.55),Mt=Math.floor(685*Math.sqrt(_)*tt.getArea()*Et+q());for(let vt=0;vt<Mt;vt++){X.lerpVectors(J,Y,q()).lerp(ot,1-Math.sqrt(q()));const[Dt,qt]=xe(g0,X.x,X.z);if(X.y<Math.min(.87,Math.max(.45,.26+.2*Dt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,et()*Math.PI);const ut=Ne.smoothstep(X.y,.58,1.37),St=Ne.smoothstep(Dt,2.16,3.1),zt=Ne.smoothstep(Dt,.31,2.95)*(.36+.64*ut),Bt=t0(et,et()<.26+.55*zt?2:1).multiplyScalar((M(et,.86,1.51)+.28*ut)*(1+.19*zt));Bt.r*=1+.28*ut+.21*zt,Bt.b*=1-.14*ut-.17*zt;for(const Lt of[-1,1]){U.copy(Q).multiplyScalar(Lt).addScaledVector($,M(et,.27,.83)),U.y+=M(et,-.21,.16)+.25*ut,U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,M(et,-.62,.62)),lt.makeBasis(ht,U,nt.crossVectors(ht,U));const Yt=.89*(qt-.921);lt.scale(nt.setScalar(Math.min(Yt,M(et,.049-.01*St,.09-.025*St)))).setPosition(X),i.add(lt,Bt.clone().multiplyScalar(M(et,.79,1.18)))}if(X.y>1.01&&qt<1.26&&O()<.031){const Lt=new me(.35,.48,.91).multiplyScalar(M(O,.81,1.13));for(let Yt=0;Yt<4;Yt++)Me(u,X.x,X.y,X.z,O()*6,Yt*2.4,O()*6,M(O,.024,.043),Lt)}}}const it=new ts(2,2,2,20,9,5).toNonIndexed(),rt=it.getAttribute("position");for(let mt=0;mt<rt.count;mt++){const wt=rt.getX(mt),bt=rt.getY(mt),Et=rt.getZ(mt),Mt=4.033+.941*wt,vt=Ne.smoothstep(Mt,3.1,3.44),Dt=Ne.smoothstep(Mt,3.77,4.38),qt=Dt*Math.sin(Math.PI*Ne.clamp((Mt-3.77)/1.31,0,1)),ut=Et*Et*Ne.smoothstep(bt,.48,1),zt=.588+(1.46+vt*(.029+.019*Math.sin(Mt*9+Et)-.043*ut)+qt*(.21-.109*ut+.016*Math.cos(21*Mt))-.588)*(.5+.5*bt),Bt=Ne.smoothstep(zt,.845,1.22),Yt=1.23+(.245+vt*(.009*Math.sin(Mt*11+bt)-.046*ut)+qt*(.02-.08*bt*bt))*Et+vt*(.042-.018*Dt)*(1-Bt),[le,ie]=pt(g0,Mt,Yt);rt.setXYZ(mt,le,zt,ie)}it.computeVertexNormals(),g.push(it);const ct=Xt(22862544),dt=Xt(22862555);for(let mt=0;mt<rt.count;mt+=3){tt.setFromAttributeAndIndices(rt,mt,mt+1,mt+2),tt.getNormal($);const wt=-$.x*g0.cx-$.z*g0.cz,bt=Math.max(0,wt,$.y*.36),Et=Math.floor(1990*Math.sqrt(_)*tt.getArea()*bt+ct());for(let Mt=0;Mt<Et;Mt++){X.lerpVectors(J,Y,ct()).lerp(ot,1-Math.sqrt(ct()));const[vt,Dt]=xe(g0,X.x,X.z);if(X.y<.865)continue;const qt=Ne.smoothstep(vt,3.82,4.49),ut=M(ct,.042,.067)+qt*M(ct,.009,.032),St=Math.min(ut,.88*(5.02-vt),.88*(Dt-.922));if(St<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ct()*6.28),U.copy(Q).addScaledVector($,M(ct,.36,1.12)),U.y+=M(ct,-.17,.56),U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,M(ct,-.58,.58)),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St)).setPosition(X);const zt=Ne.smoothstep(X.y,.86,1.45),Bt=Ne.smoothstep(vt+.055*Math.sin(18*X.y),4.13,4.97),Lt=t0(ct,ct()<.81-.19*qt?2:0);Lt.r*=1.31+.19*zt-.09*qt,Lt.b*=.78-.09*zt+.12*qt,Lt.multiplyScalar((M(ct,.94,1.82)+zt*.42)*(.8+.2*zt)*(1-.35*Bt)),i.add(lt,Lt),wt>.55&&dt()<qt*(.13+.32*Bt)*zt&&(U.applyAxisAngle($,M(dt,1.45,3.17)),ht.crossVectors(U,$).normalize(),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St*M(dt,.72,.98))).setPosition(X),i.add(lt,Lt.multiplyScalar(M(dt,1.15,1.45))))}}}const R0=q=>.091+.51*Ne.smoothstep(q,2.02,4.04),_0=Xt(31702363),B0=[],A0=new oo(new uo,t.leaves),I0=new oo(A0.geo,t.leaves),$o=(q,L,Z,J,Y)=>{const ot=Math.sin(17*q.x+11*q.y-6*q.z)*Math.cos(9*q.z+13*q.y),$=Ne.smoothstep(.54*Z-.46*ot,.31,.91),U=J?new me(.083,.117,.068):new me(.068,.093,.045);if(L?U.lerp(J?new me(.222,.272,.108):new me(.184,.213,.076),.49+.34*Z+.15*ot):(U.lerp(J?new me(.135,.147,.071):new me(.099,.102,.048),$),Z<.17&&U.multiplyScalar(.66)),Y!==void 0){const Q=Ne.smoothstep(Y,.012,.059),X=(L?.79:.51)+(L?.38:.71)*Q;U.r*=X*(.88+.12*Q),U.g*=X,U.b*=X*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*ot)},Io=q=>Ne.smoothstep(Math.sin(13*q.x-8*q.z+9*q.y)*Math.cos(12*q.y+7*q.z)+.41*Math.cos(24*q.z-15*q.x-17*q.y)+.24*Math.sin(38*q.y+27*q.x),.24,1.06),T0=Xt(317016),y0=Xt(316716),j0=Xt(317018),Ts=new oo(A0.geo,t.leaves),Uo=(q,L,Z,J,Y=1)=>{const ot=(ht,nt,et,O)=>{T(ht.x,ht.y,ht.z,nt.x,nt.y,nt.z,et,O,P);const tt=P[P.length-1].getAttribute("uv");for(let it=0;it<tt.count;it++)tt.setX(it,tt.getX(it)+2)},$=new at(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,M(J,-1.42,1.42)),U=q.clone().addScaledVector($,Y*M(J,.023,.057)).addScaledVector(L,Y*M(J,.026,.043)),Q=Y*M(T0,.48,1.06),X=q.clone().lerp(U,M(T0,.29,.73)).addScaledVector(L,Y*M(T0,-.007,.012));ot(q,X,.0048*Q,.0037*Q),ot(X,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const ht of[lt,-lt]){const nt=$.clone().applyAxisAngle(L,ht*M(J,.25,1.2)),et=U.clone().addScaledVector(nt,Y*M(J,.022,.052)).addScaledVector(L,Y*M(J,.001,.014)),O=ht===lt?U:X.clone().lerp(U,M(T0,0,1));ot(O,et,.00275*Q,.0011*Q);const tt=nt.applyAxisAngle(L,ht*M(J,-.68,.92)).addScaledVector(L,M(J,.18,.66)).normalize(),it=new at().crossVectors(tt,L).normalize().applyAxisAngle(tt,M(J,-.61,.61)),rt=Y*M(J,.032,.064);if(K0.makeBasis(it,tt,it.clone().cross(tt)).scale(J0.set(rt*M(J,.78,1.19),rt,rt)).setPosition(et),I0.add(K0,$o(et,J()<.31,J(),Z)),T0()<.74){const ct=O.clone().lerp(et,M(T0,.14,.74)),dt=tt.clone().applyAxisAngle(L,ht*M(T0,.92,2.46)),mt=ct.clone().addScaledVector(dt,Y*M(T0,.004,.016));ot(ct,mt,.00155*Q,84e-5*Q),it.crossVectors(dt,L).normalize().applyAxisAngle(dt,M(T0,-1,1));const wt=Y*M(T0,.026,.056);K0.makeBasis(it,dt,it.clone().cross(dt)).scale(J0.set(wt*M(T0,.79,1.35),wt,wt)).setPosition(mt),I0.add(K0,$o(mt,T0()<.23,T0(),Z).multiplyScalar(.83))}}};{const q=A0.geo,L=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],Y=[.023,1,-.174],ot=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],Y],$=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],Y],U=[],Q=[],X=[];for(const Mt of[ot,$]){const vt=U.length/3;for(const ut of[...Mt,Z,J]){const St=ut===L||ut===Z||ut===J||ut===Y;U.push(...ut),Q.push(St?2.5:Mt===ot?2:3,ut[1])}const Dt=vt+Mt.length;for(const[ut,St,zt]of[[Dt,vt,vt+3],[Dt,vt+3,vt+7],[Dt,vt+7,Dt+1],[Dt+1,vt+7,vt+10]])Mt===ot?B0.push(ut,zt,St):B0.push(ut,St,zt);const qt=(ut,St,zt)=>{Mt===ot?X.push(ut,zt,St):X.push(ut,St,zt)};for(let ut=vt;ut<Dt-1;ut++){const St=Mt[ut-vt][1]<.5;qt(St?Dt:Dt+1,ut,ut+1),St&&Mt[ut-vt+1][1]>=.5&&qt(Dt,ut+1,Dt+1)}}q.setAttribute("position",new P0(U,3)),q.setAttribute("uv",new P0(Q,2)),q.setIndex(X),q.computeVertexNormals();const lt=Ut();n0(...pt(De,-.3,-1.6),...pt(De,-3.7,-1.6),.74,.68),lt();const[ht,nt]=pt(De,-.44,-1.79);j.push({x:ht,z:nt,r:.31});const et=i.mats.length;n0(...pt(De,-.3,1.6),...pt(De,-3.7,1.6),1.1,.68),(zl=g.pop())==null||zl.dispose();const O=new ts(2,2,2,32,7,8).toNonIndexed(),tt=O.getAttribute("position");for(let Mt=0;Mt<tt.count;Mt++){const vt=tt.getX(Mt),Dt=tt.getY(Mt),qt=tt.getZ(Mt),ut=.5+.5*Dt,St=Ne.smoothstep(vt,.76,1),Bt=(.292+.08*Ne.smoothstep(ut,.03,.21)+.021*Math.sin(31*vt+7*qt-6*Dt)*Math.cos(15*Dt+9*qt))*(1-.19*ut**7),Lt=(.375-.156*Ne.smoothstep(ut,.07,.27))*(1-vt)/2+1.8*(1+vt)+St*Bt*Math.sqrt(Math.max(0,1-qt*qt)),Yt=1.84-.047*Lt-.074*qt*qt+.042*Math.sin(5*Lt+qt)-.038*St,le=.572+.043*Math.cos(6*Lt+2*qt)+.066*St+.02*Math.sin(17*Lt+3*qt),ie=Ne.lerp(le,Yt,ut),[je,Ve]=pt(De,-Lt,1.775+R0(Lt)-qt*Bt+.008*Math.sin(11*Lt+Dt));tt.setXYZ(Mt,je,ie,Ve)}O.computeVertexNormals(),g.push(O);const it=new ks,rt=new at,ct=new at,dt=new at,mt=new at,wt=new at(0,1,0),bt=Xt(3170024);let Et=et;for(let Mt=0;Mt<tt.count;Mt+=3){if(it.a.fromBufferAttribute(tt,Mt),it.b.fromBufferAttribute(tt,Mt+1),it.c.fromBufferAttribute(tt,Mt+2),it.getNormal(rt),rt.y<-.6)continue;const vt=-(rt.x*De.cx+rt.z*De.cz),Dt=-(rt.x*De.ax+rt.z*De.az),qt=Math.max(.28,vt,Dt,rt.y*.73),ut=Math.floor(1080*Math.sqrt(_)*qt*it.getArea()+_0());for(let St=0;St<ut;St++){if(ct.lerpVectors(it.a,it.b,_0()).lerp(it.c,1-Math.sqrt(_0())),ct.y<.542)continue;const[zt,Bt]=xe(De,ct.x,ct.z),Lt=Bt-R0(-zt);if(zt>-.32)continue;const Yt=Math.sin(12*zt+7*Lt-9*ct.y)*Math.cos(14*ct.y+7*zt)+.46*Math.sin(25*zt+18*Lt+13*ct.y),le=_0()<.145+.095*Yt;mt.copy(Math.abs(rt.y)>.95?new at(1,0,0):wt).cross(rt).normalize().applyAxisAngle(rt,Yt*2.1+M(_0,-1.46,1.46)),dt.copy(mt).addScaledVector(rt,M(_0,.45,1.35)),dt.y+=le?.68:M(_0,-.89,.07),dt.normalize(),mt.crossVectors(dt,rt).normalize().applyAxisAngle(dt,M(_0,-.58,.58));const ie=Math.min(.14,Lt-1.26,2.32-Lt),je=Io(ct),Ve=Math.min((le?M(_0,.023,.061):M(_0,.038,.1))*(1-.48*je),Math.max(0,ie)/1.1,(ct.y-.508)/1.1),Ke=new H0().makeBasis(mt,dt,mt.clone().cross(dt)).scale(new at(Ve*M(_0,.71,1.32),Ve,Ve*M(_0,.59,1.36))).setPosition(ct),ze=$o(ct,le,_0(),!1,Ve*dt.dot(rt)),$e=Ne.smoothstep(Lt,1.66,2.04)*(1-Math.max(0,rt.y));if(ze.multiplyScalar((.86+.27*Yt+.19*(ct.y-1))*(1-.33*$e)*(1-.42*je)),vt>.52&&ct.y>.65&&ct.y<1.58&&j0()<.48+.38*je){const s0=dt.clone().projectOnPlane(rt).normalize(),d0=Math.min(.068,ie*.85);for(let i0=0;i0<2;i0++){s0.applyAxisAngle(rt,M(j0,1.76,3.52));const f0=s0.clone().addScaledVector(rt,M(j0,.14,.42)).normalize(),w0=f0.clone().cross(rt).normalize().applyAxisAngle(f0,M(j0,-.66,.66)),D0=d0*M(j0,.54,1);K0.makeBasis(w0,f0,w0.clone().cross(f0)).scale(J0.set(D0*M(j0,.56,.97),D0,D0*.65)).setPosition(ct),Ts.add(K0,$o(ct,!1,j0(),!1).multiplyScalar(M(j0,.31,.73)))}}Et<i.mats.length?(I0.add(Ke,ze),i.mats[Et]=Ke.scale(J0.set(.54,.46,.54)).setPosition(ct.clone().addScaledVector(rt,-.013)),i.cols[Et++]=ze.multiplyScalar(.36)):A0.add(Ke,ze),(vt>.66||Dt>.66)&&ct.y>.71&&ct.y<1.48&&zt<-.54&&Lt>1.34&&Lt<2.15&&bt()<.027+.16*je&&Uo(ct,rt,!1,bt,Math.min(1,(Lt-1.26)/.2,(2.32-Lt)/.2))}}}const Sn=Ut(!0);n0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-Zl),Sn();const h1=Ut();n0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),h1();const rd=Ut();n0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),rd();const cd=(q,L,Z)=>{const{point:J,rise:Y,dx:ot,dz:$}=Hs[q],{inset:U,depth:Q=.7,height:X=.9}=kr,lt=Z-L,ht=2.31*q,nt=dt=>{const mt=dt+ht;return X+.047*Math.sin(4.1*mt)+.039*Math.sin(7.6*mt+ht)+.024*Math.sin(15.1*mt)+(q>=4?.047:0)},et=(dt,mt)=>Q*.41+Math.sin(Math.PI*mt)*(.072+.044*Math.sin(5.1*dt+ht)+.021*Math.cos(12*dt+3*mt))-.072*mt**6,O=new ts(lt,1,1,Math.ceil(lt/.14),5,4),tt=O.getAttribute("position");for(let dt=0;dt<tt.count;dt++){const mt=tt.getX(dt)+lt/2+L,wt=tt.getY(dt)+.5,bt=tt.getZ(dt)*2,Et=bt>0?et(mt,wt):Q*.41-.039*wt**5;tt.setY(dt,wt*(nt(mt)-.044-.072*bt**4)),tt.setZ(dt,bt*Et)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,ot));const[it,rt]=J((L+Z)/2,U);g.push(O.translate(it,Y,rt));const ct=Xt(2206e3+q);for(let dt=0;dt<lt*650*_;dt++){const mt=M(ct,L,Z),wt=ct(),bt=wt<.32,Et=bt?1:M(ct,.14,.98),Mt=bt?M(ct,-1,1):wt<.86?1:-1,vt=Mt*(Mt>0?et(mt,Et):Q*.41-.039*Et**5),[Dt,qt]=J(mt,U-vt-M(ct,-.012,.049)),ut=Et*(nt(mt)-.072*Mt**4)+M(ct,-.032,.021),St=.5+.3*Math.sin(3.8*mt+ht)+.2*Math.sin(10.9*mt+ht),zt=t0(ct,ct()<.13+.52*St?2:1);zt.r*=1.23+.32*St,zt.g*=.68+.21*St,zt.multiplyScalar((.54+.68*Et)*(.68+.69*St)),Me(i,Dt,Y+ut,qt,ct()*6,dt*2.4,ct()*6,M(ct,.064,.11),zt)}};for(const[q,L]of[[Hf,Eh],[kr,Hs]]){const Z=L===Hs,J=Xt(Z?22062204:22052204),{inset:Y,depth:ot=.7,height:$=.9}=q;for(const U of q.edges){const{solid:Q,len:X,dx:lt,dz:ht,rise:nt,point:et}=L[U];for(const[O,tt]of Q){const it=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=tt-(Z?U===2?.48:U===8?.84:-.08:tt<X||U===1?.12:U===6?.15:-.08);if(Z){cd(U,it,rt);continue}const[ct,dt]=et((it+rt)/2,Y),mt=new ts(rt-it,$-.075,ot-.12);mt.rotateY(-Math.atan2(ht,lt)),g.push(mt.translate(ct,nt+($-.075)/2,dt));for(let wt=0;wt<(rt-it)*650*_;wt++){const bt=M(J,it,rt),Et=J(),Mt=$+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),vt=Et<.38?Mt+M(J,-.036,.02):M(J,.09,Mt),Dt=Et<.38?M(J,-.5,.5):Et<.82?-.46:.46,[qt,ut]=et(bt,Y+ot*Dt+M(J,-.025,.025)),St=t0(J,J()<.22?2:1).multiplyScalar(.64+.52*vt);Me(i,qt,nt+vt,ut,J()*6,wt*2.4,J()*6,M(J,.052,.092),St)}}}}{const q=(vt,Dt,qt)=>{const[ut,St]=pt(De,vt,Dt);return new at(ut,qt,St)},L=(vt,Dt,qt)=>{const ut=new Ws(vt),St=Math.max(48,3*qt),zt=[{p:vt[0],radius:Dt[0]}];for(let ze=1;ze<vt.length;ze++){const $e=Math.max(1,Math.ceil(vt[ze].distanceTo(vt[ze-1])/.076));for(let s0=1;s0<=$e;s0++)zt.push({p:ut.getPoint((ze-1+s0/$e)/(vt.length-1)),radius:Ne.lerp(Dt[ze-1],Dt[ze],s0/$e)})}const Bt=zt.length-1,Lt=[],Yt=[],le=[],ie=(Dt[0]+Dt[Dt.length-1])*.5;for(let ze=0;ze<=Bt;ze++){const{p:$e,radius:s0}=zt[ze],d0=ze===0||ze===Bt?0:Math.max(0,Math.min(.008,.22*($e.y-zt[ze-1].p.y),.22*(zt[ze+1].p.y-$e.y)));for(let i0=0;i0<St;i0++){const f0=i0*2*Math.PI/St,w0=$e.y+d0*Math.sin(3*f0+ze*.5),D0=.047*Math.sin(5*f0+w0*1.1)+.034*Math.cos(9*f0-w0*1.2),X0=Math.max(0,Math.sin(16*w0+2*f0))**3,co=12*f0+1.24*Math.sin(4*f0+w0*1.61)+.63*Math.cos(7*f0-w0*2.4),Jo=Ne.smoothstep(Math.cos(co),-.22,.95),sa=Math.sin(6*f0+31*w0+1.25*Math.sin(9*f0-w0*4.3)),lr=Math.min(.011,.082*s0)*Jo*(.8+.2*Math.sin(5*f0+3*w0)),hr=s0*(1+D0+.064*X0-.018)-lr-.0035*Math.max(0,sa)**4;if(le.push(-2+ie*Math.cos(f0),ie*Math.sin(f0)),Lt.push($e.x+hr*Math.cos(f0),w0,$e.z+hr*Math.sin(f0)),ze===Bt)continue;const na=ze*St+i0,sn=ze*St+(i0+1)%St;Yt.push(na,na+St,sn,sn,na+St,sn+St)}}const je=Bt*St,Ve=je+St;Lt.push(...vt[0].toArray(),...vt[vt.length-1].toArray());for(let ze=0;ze<St;ze++){const $e=(ze+1)%St;Yt.push(Ve,ze,$e,Ve+1,je+$e,je+ze)}const Ke=new uo;Ke.setAttribute("position",new P0(Lt,3)),le.push(-2,0,-2,0),Ke.setAttribute("uv",new P0(le,2)),Ke.setIndex(Yt),Ke.computeVertexNormals(),x.push(Ke)},Z=q(-6.022,1.554,2.236),J=q(-5.93,1.078,2.84),Y=q(-5.75,.55,3.5),ot=q(-5.88,.046,4.39),$=q(-5.49,1.26,3.946);L([q(-7.567,1.724,-.051),q(-7.28,1.66,.6),q(-6.78,1.619,1.25),q(-6.36,1.58,1.75),Z,J,Y],[.202,.177,.161,.146,.142,.123,.109],20),L([J,q(-5.993,.71,3.491),ot],[.086,.072,.054],12),L([Z,q(-5.711,1.624,2.903),q(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=q(-7.55,1.96,1.67),Q=q(-7.37,2.73,3.28),X=q(-7.95,2.06,4.07),lt=q(-7.97,1.13,3.37),ht=q(-7.82,1.97,1.56),nt=q(-7.88,2.49,2.997);L([q(-7.57,1.84,-.046),q(-7.52,1.89,.71),U,q(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,q(-7.72,2.02,2.72),X],[.088,.074,.053],12),L([q(-7.64,1.72,-.03),q(-7.79,1.61,1.03),q(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([q(-7.59,1.75,.17),q(-7.77,1.84,.73),ht,q(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([q(-7.56,1.83,.36),q(-7.46,1.74,.92),q(-7.42,1.77,1.49)],[.132,.102,.087],10),L([q(-7.13,1.65,.791),q(-6.995,1.74,1.018),q(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,q(-7.749,2.224,2.215),nt],[.097,.085,.057],12);const et=[],O=[],tt=[],it=[.016,.031,.038,.03,.014,5e-4],rt=it.length-1,ct=(rt+1)*3;for(let vt=0;vt<=rt;vt++){const Dt=vt/rt,qt=Dt*1.06,ut=it[vt],St=Math.sin(qt)/1.06,zt=(1-Math.cos(qt))/1.06,Bt=.56*Math.sin(5.65*Dt-.84)-.11*Math.sin(11.8*Dt);for(const ie of[-1,0,1]){const je=ut*((.84-.61*Dt)*Math.abs(ie)+ie*Bt),Ve=ut*(1-.22*Math.max(0,ie*Bt)+.085*ie*Math.sin(9.5*Dt));et.push(ie*Ve,St+je*Math.sin(qt),zt-je*Math.cos(qt)),O.push(2.5+ie*.5,Dt)}if(vt===rt)continue;const Lt=vt*3,Yt=Lt+2,le=ct+vt;tt.push(Lt,Lt+1,Lt+4,Lt,Lt+4,Lt+3,le,Yt,Yt+3,le,Yt+3,le+1)}for(let vt=0;vt<=rt;vt++){const Dt=vt*9+3;et.push(et[Dt],et[Dt+1],et[Dt+2]),O.push(2.5,vt/rt)}const dt=new uo;dt.setAttribute("position",new P0(et,3)),dt.setAttribute("uv",new P0(O,2)),dt.setIndex(tt),dt.computeVertexNormals();const mt=new oo(dt,t.fronds),wt=Xt(31702974),bt=Xt(31690317),Et=Math.max(.8,_),Mt=(vt,Dt,qt,ut)=>{const St=wt()*6.28;qt=Math.ceil(qt*(1.22+.26*Et));for(let zt=0;zt<qt;zt++){const Bt=zt/(qt-1),Lt=Ne.smoothstep(Bt,.45,.83),Yt=St+zt*2.39996+M(wt,-.095,.095),le=M(wt,-.19,.19)+.079+1.96*Bt+.63*Lt,ie=.18+.82*Ne.smoothstep(Bt,.06,.54)-.43*Lt,je=Math.min(1,ut*1.18)*M(wt,.74,1.16),Ve=Ne.smoothstep(Bt+M(bt,-.119,.119),.3,.96),ze=Bt>.94&&wt()<.17?new me(.092,.061,.034):new me(.14,.205,.053).lerp(new me(.03,.045,.026),Ve);ze.multiplyScalar(M(wt,.57,1.55)*(1-.28*Bt));const $e=.022*je;Go.lerpVectors(vt,Dt,.18*Bt*Bt*je/vt.distanceTo(Dt)),Go.x+=Math.sin(Yt)*$e,Go.z+=Math.cos(Yt)*$e;let s0=ut*M(wt,.83,1.12)*(1-.25*(1-Bt)**5+.28*Lt);if(Oo.set(le,Yt,M(wt,-.28,.28),"YXZ"),Qo.setFromEuler(Oo),vt!==ht&&Go.y-s0<2.09&&Lt>.35){const d0=new at;for(let i0=0;i0<=rt;i0++){d0.fromArray(et,i0*9+3).multiply(J0.set(je,s0,s0*ie)).applyQuaternion(Qo).add(Go);const[f0,w0]=xe(De,d0.x,d0.z);if(f0>-6.64-.75*Math.max(0,w0-2.4)||f0<-8.58||w0<2.05||w0>3.23){s0=Go.y-2.09;break}}}K0.compose(Go,Qo,J0.set(je,s0,s0*ie)),mt.add(K0,ze)}};Mt(Y,J,159,1.16),Mt(ot,q(-5.993,.71,3.491),154,1.19),Mt($,q(-5.638,1.463,3.268),131,1.06),Mt(Q,q(-7.53,2.35,2.49),165,1.17),Mt(X,q(-7.72,2.02,2.72),148,1.19),Mt(lt,q(-7.86,1.53,2.13),146,1.079),Mt(nt,q(-7.749,2.224,2.215),104,.846),Mt(ht,q(-7.77,1.84,.73),30,.46),s.add(mt.build("north-garden-yucca"))}const ar=[];let _c=0;{const q=20*Math.PI/180,L=Math.cos(q),Z=Math.sin(q),J=hs.find(ot=>ot.id==="pool-link"),Y=Math.round(9e3*_);for(let ot=0;ot<Y;ot++){const $=M(a,x0.x0+.9,x0.x1-.3),U=M(a,x0.z0+.9,x0.z1-1);if(Qr($,U))continue;const Q=new me(M(a,.05,.1),M(a,.12,.2),M(a,.025,.045)),X=M(a,-.35,.35),lt=a()*6.3,ht=M(a,-.3,.3),nt=M(a,.06,.11);if(O5($,U))continue;const et=$+169.65,O=U-18.1;if(Math.abs(L*et-Z*O)<.59+.06&&Math.abs(Z*et+L*O)<.42+.06)continue;const tt=Ne.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,rt]=xe(De,$,U),ct=Ne.smoothstep(Math.max(it+6.4,-it-10.7,rt-15.9,1.7-rt),0,1.7),dt=nt*Math.min(.36+.64*tt,.13+.87*ct);_c++,!(Mn(J,$,U).d<J.hw+.36+.7*dt)&&(ar.push(_c),Me(d,$,0,U,X,lt,ht,dt,Q))}}for(const q of El.trees.slice(1)){const[L,Z]=q.point;T(L,0,Z,L,q.trunk+.54,Z,.065,.04),W(L,q.trunk+q.crownHeight/2,Z,q.crown/2,960,1,h,.076),j.push({x:L,z:Z,r:.15})}for(const q of Cn.cypresses)Ge(q.at[0],q.at[1],q.height);for(const q of Ma.planters){const L=q.id===Cn.lamp.bed?Ut(!0):void 0,Z=(q.o[0]+q.o[1])/2;n0(...pt(vo,q.s[0],Z),...pt(vo,q.s[1],Z),q.planting.height,.34);for(let J=q.s[0]+.2;J<q.s[1];J+=.37){const[Y,ot]=pt(vo,J,Z),$=q.id==="elena-south-east-bed-mouth"&&J<1.8,U=M(Ot,1.14,1.38);W(Y,$?U-.075:U,ot,$?.159:.245,126,0,h,.068,{col:()=>new me(.85,.15,.025),frac:.12,sc:u,size:.044})}L==null||L()}{const q=Xt(23302358),L=Xt(23302367),Z=new ts(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let Mt=0;Mt<J.count;Mt++){const vt=J.getX(Mt),Dt=J.getY(Mt),qt=J.getZ(Mt),ut=1-Ne.smoothstep(vt,-1,-.72),St=Ne.smoothstep(Dt,.38,1),zt=3.51+1.64*vt+ut*.07*qt*qt-.035*(1-ut)*St,Lt=.097+(1.28-.94*ut+.042*Math.cos(6*zt+qt)+.026*Math.sin(15*zt)-.042*qt*qt-.097)*(.5+.5*Dt),Yt=Ne.smoothstep(Lt,.16,.39),le=.012*Math.sin(11*zt+5*Dt),ie=-1.125+.072*qt+Yt*(.041-.014*St+le+qt*(.047-.021*St-.021*ut)),[je,Ve]=pt(vo,zt,ie);J.setXYZ(Mt,je,Lt,Ve)}Z.computeVertexNormals(),g.push(Z);const Y=new ks,ot=new at,$=new at;for(let Mt=0;Mt<J.count;Mt+=3){Y.setFromAttributeAndIndices(J,Mt,Mt+1,Mt+2),Y.getNormal(ot);const vt=ot.x*vo.cx+ot.z*vo.cz,Dt=Math.max(vt,Math.abs(ot.x*vo.ax+ot.z*vo.az),ot.y,0),qt=Math.floor(Y.getArea()*Dt*2130*Math.sqrt(_)+q());for(let ut=0;ut<qt;ut++){$.lerpVectors(Y.a,Y.b,q()).lerp(Y.c,1-Math.sqrt(q()));const[,St]=xe(vo,$.x,$.z),zt=Math.min(M(q,.052,.085),.87*(St+1.222),.87*($.y-.153));if(zt<.036)continue;const Bt=t0(q,q()<.24?2:0).multiplyScalar(M(q,.86,1.53)+.32*$.y);if(Me(i,$.x,$.y,$.z,M(q,.34,2.57),q()*6.28,q()*6.28,zt,Bt),$.y>1.13&&vt>.2&&L()<.012)for(let Lt=0;Lt<4;Lt++)Me(u,$.x,$.y,$.z,L()*6,Lt*2.4,L()*6,.036,new me(.87,.081,.018))}}const U=Xt(23302196),Q=Cn.lamp,X=p.geo.getAttribute("position");for(const[Mt,vt,Dt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let qt=0;qt<46;qt++){const[ut,St]=pt(vo,Mt+M(U,-.036,.036),vt+M(U,-.018,.018)),zt=M(U,.54,1.18)*Dt;Oo.set(-M(U,.16,1.08),2.4*qt,M(U,-.3,.3),"YXZ"),K0.compose(Go.set(ut,.104,St),Qo.setFromEuler(Oo),J0.setScalar(zt));let Bt=!0;for(let Lt=0;Lt<X.count;Lt++){$.fromBufferAttribute(X,Lt).applyMatrix4(K0);const[Yt,le]=xe(vo,$.x,$.z),ie=.094*zt*Math.abs(X.getY(Lt));if(le-ie<-1.239||le+ie>-.856||Math.hypot(Yt-Q.s,le-Q.o)<.096+ie||$.y-ie<.168&&(Yt-ie<.982||le-ie<-1.218||le+ie>-1.032)){Bt=!1;break}}Bt&&p.add(K0,t0(U,2).multiplyScalar(M(U,.71,1.85)))}const lt=Xt(2265067);for(let Mt=0;Mt<24;Mt++){const[vt,Dt]=pt(vo,1.143+M(lt,-.012,.012),-1.541+M(lt,-.012,.012)),qt=M(lt,.19,1.03);Me(p,vt,-.001,Dt,-qt,.55+M(lt,-.23,.305),M(lt,-.09,.09),M(lt,.073,.114)+.033*qt,t0(lt,2).multiplyScalar(M(lt,.82,1.68)))}const ht=(Mt,vt,Dt)=>{const[qt,ut]=pt(vo,Mt,vt);return new at(qt,Dt,ut)},nt=Xt(22872330),et=new at,O=(Mt,vt,Dt,qt)=>T(Mt.x,Mt.y,Mt.z,vt.x,vt.y,vt.z,Dt,qt),tt=[1.848,-1.073,1.288];let it=ht(1.88,-1.146,.096);for(const[Mt,vt,Dt,qt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...tt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const ut=ht(Mt,vt,Dt);O(it,ut,.015,.011),it=ut;for(let St=0;St<4;St++){const zt=Mt-qt*(1-.45*St),Bt=St===0?-.963:M(nt,-1.09,-.976),Lt=ht(zt,Bt,Dt+M(nt,-.075,.156));O(ut,Lt,.007,.003);for(let Yt=0;Yt<Math.round(48*_);Yt++)et.lerpVectors(ut,Lt,nt()),Me(h,et.x,et.y,et.z,nt()*3,2.4*Yt,nt()*6,M(nt,.038,.081),t0(nt).multiplyScalar(M(nt,.92,1.64)));if(St===0&&(Dt<.4||Dt>1.2))for(let Yt=0;Yt<9;Yt++)et.lerpVectors(ut,Lt,M(nt,.7,1)),Me(u,et.x,et.y,et.z,2.4*Yt,nt()*6,nt()*6,M(nt,.023,.043),new me(.92,M(nt,.035,.14),.012))}}const rt=Xt(22872358),ct=(Mt,vt,Dt,qt=1)=>{const ut=new at,St=new at,zt=new at,Bt=new at,Lt=new at,Yt=new H0;let le=rt()*Math.PI;for(const[ie,je,Ve]of vt){const Ke=ht(ie,je,Ve);O(Mt,Ke,Dt,.76*Dt),Dt*=.76,ut.subVectors(Ke,Mt).normalize();const ze=.011/(_*Mt.distanceTo(Ke));for(let $e=ze*rt();$e<1;$e+=ze*M(rt,.49,1.69)){et.lerpVectors(Mt,Ke,$e),le+=M(rt,.88,2.18),St.set(0,1,0),Math.abs(ut.y)>.93&&St.set(1,0,0),St.cross(ut).normalize().applyAxisAngle(ut,le);const s0=qt*M(rt,.039,.067)*(.83+Math.min(.25,55*Dt));for(const d0 of[-1,1]){zt.copy(St).multiplyScalar(d0).applyAxisAngle(ut,M(rt,-.35,.35)),zt.addScaledVector(ut,M(rt,.16,.85)),zt.y+=M(rt,-.24,.42),zt.normalize(),Bt.crossVectors(zt,ut).normalize().applyAxisAngle(zt,M(rt,-.89,.89)),Yt.makeBasis(Bt,zt,Lt.crossVectors(Bt,zt)),Yt.scale(Lt.setScalar(s0*M(rt,.72,1.07))).setPosition(et);const i0=t0(rt,rt()<.3?2:0).multiplyScalar(M(rt,.79,1.53));h.add(Yt,i0)}}Mt=Ke}return Mt},dt=ct(ht(...tt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),mt=ct(dt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),wt=ct(dt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ct(mt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ct(mt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=ct(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Et=ct(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ct(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ct(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ct(Et,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ct(Et,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ct(Et,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ct(wt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ct(wt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const q of ic){const[L,Z,J,Y]=q;for(let ot=0;ot<3800*_;ot++){const $=a(),U=a(),Q=tt=>(1-U)*(L[tt]+(Z[tt]-L[tt])*$)+U*(Y[tt]+(J[tt]-Y[tt])*$),X=Q(0),lt=Q(1),ht=M(a,-.38,.38),nt=a()*6.28,et=M(a,.035,.076),O=t0(a,2);Math.hypot(X+154.68,lt-61.42)<.445||Me(d,X,.098,lt,ht,nt,0,et,O)}}{const q=Xt(23422539);for(let L=0;L<3;L++){const Z=L*2.4;for(let J=0;J<5;J++){const Y=Z+M(q,-.35,.39),ot=.094+.016*J+M(q,-.007,.007),$=new zs(1,0);$.scale(M(q,.013,.027),M(q,.007,.014),M(q,.021,.043)),$.rotateY(Y+M(q,-.82,.82)),$.translate(Fe+ot*Math.sin(Y),.095,Re+ot*Math.cos(Y)),b.push($)}}for(let L=0;L<37;L++){const Z=q()*Math.PI*2,J=M(q,.137,.257),Y=Fe+J*Math.sin(Z),ot=Re+J*Math.cos(Z),$=q()<.39,U=Math.floor(M(q,3,8));for(let Q=0;Q<U;Q++){const X=$?new me(.29,.19,.058):t0(q,2),lt=M(q,.022,.047);Oo.set(M(q,.43,1.26),Z+Q*2.4,M(q,-.21,.21),"YXZ"),Go.set(Y+M(q,-.009,.009),.097,ot+M(q,-.009,.009)),J0.set(lt*M(q,1.55,2.65),lt,lt),d.add(K0.compose(Go,Qo.setFromEuler(Oo),J0),X.multiplyScalar(M(q,.61,1.32)))}}}for(const q of[-1,1]){const[L,Z]=pt(to,-1.55,q*1.34);for(let ot=0;ot<24;ot++)Me(f,L,b0+.08,Z,-M(Ot,.14,.83),ot*2.4,0,M(Ot,.65,1.42),t0(Ot,0));const[J,Y]=pt(to,is-1.65,q*.83);w.obox(J,Y,1,0,.013,.013,2.82,3.46),W(J,2.78,Y,.36,325,1,h,.075);for(let ot=0;ot<6;ot++){const $=ot*2.39;for(let U=0;U<11;U++)Me(h,J+Math.cos($)*.22,2.73-U*.05,Y+Math.sin($)*.22,2.1,$+U,0,.135,t0(Ot,0))}}Ee(-122.57,81.95,7.1),Ie(-138.07,82.45,4.3,2.2,!0),Ie(-142.07,86.45,5.7,3.4,!1),Ie(-139.07,98.45,5.5,2.6,!1);for(const[q,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])pe(q,L,2.6);n0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let q=0;q<32;q++){const L=q/32,Z=-138.39+L*3.68,J=90.36+L*8.22;W(Z,M(Ot,1.27,1.48),J,M(Ot,.21,.32),90,1,h,.085,{col:()=>new me(.71,.024,.04),frac:.085,sc:u,size:.057})}n0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let q=0;q<9;q++)W(-134.95-q*.2,1.37,98.66+q*.12,.235,80,1,h,.08,{col:()=>new me(.71,.024,.04),frac:.09,sc:u,size:.055});const id=Ut();n0(-135.95,83.3,-125,82.1,1.15,.65),n0(-124.9,82.1,-118.3,83.5,1.14,.69),id(),n0(-118.2,86.22,-117.1,93.57,1.04,.85);const ld=Ut();n0(-118.6,94.7,-127.7,100.67,.87,.62,.74),ld();for(const[q,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])pe(q,L,2.38);const hd=Ut();Ie(-112.4,84.9,5.7,3.3,!1),Ee(-111.8,89.3,8.7),Ge(-115.2,86.8,5.4),hd();const ys=Xt(23612202);for(const q of[-1,1]){const L=($,U,Q)=>{const[X,lt]=pt(ke,zo.a0+$,q*U);return[X,He+Q,lt]},Z=L(.58,1.18,0),J=L(.26,1.09,1.19),Y=L(.205,.99,2.28);T(...Z,...J,.031,.019),T(...J,...Y,.019,.013);const ot=q>0?6:3;for(let $=0;$<ot;$++){const U=.24+.77*$/(ot-1),Q=q>0&&($===2||$===4||$===5),X=L(.095,U+.08,2.47+ys()*.055),lt=L(-.21,U,Q?2.74+ys()*.26:2.45+ys()*.12);T(...Y,...X,.01,.007),T(...X,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-He-.16);T(...lt,...ht,.004,.002);for(const[nt,et]of[[X,lt],[lt,ht]])for(let O=0;O<29*_;O++){const tt=ys(),it=nt[0]+tt*(et[0]-nt[0]),rt=nt[1]+tt*(et[1]-nt[1]),ct=nt[2]+tt*(et[2]-nt[2]);Me(h,it,rt,ct,ys()*3,O*2.4,ys()*6,M(ys,.064,.125),t0(ys,1).multiplyScalar(M(ys,.78,1.68))),Q&&O%4===0&&Me(m,it,rt,ct,ys()*6,ys()*6,ys()*6,.078,Lo(ys))}}}const Jn=Xt(2361),d1=(q,L,Z=.065)=>{const[J,Y]=pt(ke,zo.a1-Z,q);return[J,He+L,Y]},ml=d1(-.74,.65),gl=d1(-.49,1.06);T(...d1(-1.09,0,.2),...ml,.026,.018),T(...ml,...gl,.018,.012);for(const q of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=d1(q*.78-.13,M(Jn,1.43,1.89)),Z=d1(q,M(Jn,1.94,2.24),.1);T(...gl,...L,.008,.005),T(...L,...Z,.005,.002);for(let J=0;J<42*_;J++){const Y=Jn(),ot=L[0]+Y*(Z[0]-L[0]),$=L[1]+Y*(Z[1]-L[1]),U=L[2]+Y*(Z[2]-L[2]);Me(h,ot,$,U,Jn()*3,J*2.4,Jn()*6,M(Jn,.055,.098),t0(Jn,1))}}const Pa=(q,L,Z,J,Y,ot,$)=>{const U=L<0||q<0,Q=U?.138:.385,X=Xt($),lt=new zs(1,3),ht=lt.getAttribute("position"),nt=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),et=Q+Y*.42;for(let it=0;it<ht.count;it++){const rt=ht.getX(it),ct=ht.getY(it),dt=ht.getZ(it),mt=Math.sin(8*rt+4*ct+12*dt+$),wt=L+J*nt(dt),[bt,Et]=pt(re,-q+Z*nt(rt)+.0101*wt,wt);ht.setXYZ(it,bt,et+Y*nt(ct)*(.58+.045*mt),Et)}lt.computeVertexNormals(),g.push(lt);const O=new at,tt=new at;for(let it=0;it<ot*_;it++){const rt=3*Math.floor(X()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(tt.fromBufferAttribute(ht,rt+1),X()),O.lerp(tt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(X())),O.y<(U?.198:Q+.004))continue;const ct=Ne.smoothstep(O.y,et,Q+Y),dt=t0(X,1).multiplyScalar(M(X,.65,1.28)+.46*ct);U||dt.multiplyScalar(.68),dt.r*=1.18+.3*ct,Me(i,O.x,O.y,O.z,M(X,.25,1.82),it*2.4,X()*6.28,M(X,.036,U?.063:.074),dt)}};Pa(1.128,-1.347,.162,.382,.235,2950,28001),Pa(1.38,-1.128,.205,.161,.224,1820,28002),Pa(1.17,1.27,.16,.22,.13,400,29671),Pa(1.46,1.55,.21,.18,.16,460,29672),Pa(1.23,1.91,.19,.22,.19,510,29673);for(const[q,[L,Z,J,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Pa(-1.15,L,J,Z,Y,610,21970+q);const on=Xt(2197),Qn=Xt(2799),ta=[],ea=(q,L,Z)=>{const[J,Y]=pt(re,q+.0101*L,L);return new at(J,Z,Y)},rr=(q,L,Z)=>{T(q.x,q.y,q.z,L.x,L.y,L.z,Z?.005:.009,.002,Z?x:ta);const J=new at,Y=Math.round((Z?16:24)*_);for(let ot=0;ot<Y;ot++){J.lerpVectors(q,L,.09+.91*(ot+1)/Y);const $=Z?M(Qn,.22,1.44):M(Qn,1.32,2.68),U=Z?M(Qn,.031,.068):M(Qn,.075,.148),Q=t0(Qn,1).multiplyScalar(M(Qn,.54,1.26));Z?Q.multiply(new me(1.74,1.11,1.44)):Q.multiply(new me(1.48,1.23,1.06)),Me(Z?i:h,J.x,J.y,J.z,$,2.4*ot,Qn()*6.28,U,Q)}};for(let q=0;q<28;q++){const L=-1.53+q*.112,Z=ea(1.15,L,.115),J=ea(M(on,1.1,1.19),L,M(on,.19,.28));T(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let Y=0;Y<6;Y++){const ot=ea(M(on,1.01,1.3),L+M(on,-.096,.096),M(on,.34,.43)+.027*Math.cos(q*.45));rr(J,ot,!0)}}const Aa=q=>Ft(q.map(([L,Z,J,Y])=>{const ot=ea(L,Z,J),[$,U]=xe(ke,ot.x,ot.z);return[$,U,J,Y]}),ta),dd=[Aa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Aa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Aa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Aa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Aa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Aa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const f1=Xt(21972799);for(const[q,L]of dd.entries()){const Z=q===0?11:31;for(let J=0;J<Z;J++){const Y=L.getPointAt((q===0?.59:.38)+(q===0?.41:.62)*J/(Z-1)),[ot,$]=xe(re,Y.x,Y.z),U=ea(M(on,1.38,1.66),$+M(on,-.13,.13),Y.y+M(on,-.33,.26));rr(Y,U,!1);const Q=Y.clone().lerp(U,.64);rr(Q,ea(ot-.0101*$-.12,$+M(on,-.16,.16),U.y+.14),!1);const X=2+Math.floor(4*f1());for(let lt=0;lt<X;lt++){const ht=Y.clone().lerp(U,M(f1,.22,.98)),nt=ea(M(f1,1.26,1.62),$+M(f1,-.12,.12),ht.y+M(f1,-.23,.09));rr(ht,nt,!1)}}}{const q=Vr.walls.find(et=>et.id===Cn.sign.wall),[L,Z]=q.points,J=c0(L,[Z[0]-L[0],Z[1]-L[1]]),Y=(et,O,tt)=>{const[it,rt]=pt(J,et,-q.thickness/2-tt);return new at(it,O,rt)},ot=Xt(23422286),$=Xt(22862342),U=(et,O,tt,it,rt)=>{T(et.x,et.y,et.z,O.x,O.y,O.z,tt,it);const ct=new at;for(let dt=0;dt<Math.round(rt*_);dt++){ct.lerpVectors(et,O,ot());const mt=t0(ot,1).multiplyScalar(M(ot,.85,1.72));Me(h,ct.x,ct.y,ct.z,M(ot,.44,2.62),dt*2.4,M(ot,-.8,.8),M(ot,.041,.083),mt)}},Q=Y(1.76,.064,.29),X=Y(1.65,.52,.139),lt=Y(1.71,.93,.115),ht=Y(1.44,1.34,.136);U(Q,X,.026,.019,8),U(X,lt,.019,.014,16),U(lt,ht,.014,.009,25);const nt=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[X,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[et,O]of nt){let tt=et;for(const[it,[rt,ct]]of O.entries()){const dt=Y(rt,ct,M(ot,.11,.195));U(tt,dt,.009-.0014*it,.006-.001*it,it===0?19:10);const mt=Y(rt+.04,ct+M(ot,-.07,.054),M(ot,.2,.26));U(dt,mt,.003,.001,12);const wt=ct>1?5:3;for(let bt=0;bt<wt;bt++){const Et=tt.clone().lerp(dt,(bt+.5)/wt),[Mt]=xe(J,Et.x,Et.z),vt=Y(Mt+M($,-.035,.075),Math.min(1.51,Et.y+M($,-.108,.072)),M($,.206,.312));U(Et,vt,.003,.001,29)}tt=dt}}for(let et=0;et<52;et++){const O=Y(M(ot,1.42,1.95),.07,M(ot,.255,.36)),tt=Y(M(ot,1.16,2.17),M(ot,.24,.56),M(ot,.15,.56));U(O,tt,.007,.002,23)}}{const q=Xt(228719),L=Xt(228759),Z=new zs(1,2),J=Z.getAttribute("position"),Y=et=>Math.sign(et)*Math.pow(Math.abs(et),.65);for(let et=0;et<J.count;et++){const O=Y(J.getX(et)),tt=Y(J.getY(et)),it=Y(J.getZ(et)),[rt,ct]=pt(st,-1.014+.29*O,-.952+.052*it),dt=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(et,rt,.052+(.5+.5*tt)*(dt-.052),ct)}Z.computeVertexNormals(),g.push(Z);for(const[et,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let tt=0;tt<9;tt++){const[it,rt]=pt(st,et+M(q,-.021,.021),M(q,-.974,-.935)),ct=tt%3-1,[dt,mt]=pt(st,et+M(q,-.038,.043),-.948+ct*.047+M(q,-.013,.013)),wt=O+M(q,-.032,.023)-.022*Math.abs(ct);T(it,0,rt,dt,wt,mt,.003,.001);for(let bt=0;bt<3;bt++)Me(h,dt,wt,mt,M(q,.46,1.37),tt*1.84+bt*2.14,M(q,-.49,.49),M(q,.029,.048),t0(q,2))}const ot=new ks,$=new at,U=new at,Q=new at,X=new at,lt=new at,ht=new H0,nt=Xt(228764);for(let et=0;et<J.count;et+=3){ot.setFromAttributeAndIndices(J,et,et+1,et+2).getNormal(U);const O=-U.x*st.cx-U.z*st.cz,tt=U.x*st.ax+U.z*st.az,it=Math.max(.09,O,-tt,.87*U.y),rt=Math.floor(5400*Math.sqrt(_)*ot.getArea()*it+L());for(let ct=0;ct<rt;ct++){$.lerpVectors(ot.a,ot.b,L()).lerp(ot.c,1-Math.sqrt(L()));const dt=$.y<.177;if(dt&&($.y<.074||O<.15))continue;const mt=dt?nt:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,mt()*6.28).addScaledVector(U,M(mt,.29,.96)).normalize(),X.crossVectors(Q,U).normalize().applyAxisAngle(Q,M(mt,-.64,.64)),ht.makeBasis(X,Q,lt.crossVectors(X,Q));const[wt,bt]=xe(st,$.x,$.z),Et=Math.min(M(mt,.037,.059),.88*(wt+1.356),.88*(-.818-bt)),Mt=t0(mt,2).multiplyScalar(M(mt,.65,1.31)+.48*Ne.smoothstep($.y,.21,.39));Mt.r*=1.23,Mt.b*=.63,h.add(ht.scale(lt.setScalar(Et)).setPosition($),Mt)}}}{const q=Xt(23582367),L=Xt(21962245),Z=(O,tt,it)=>{const[rt,ct]=pt(st,O,tt);return new at(rt,it,ct)},J=O=>{Ft(O.map(([ct,dt,mt,wt])=>{const[bt,Et]=xe(ke,...pt(st,ct,dt));return[bt,Et,mt,wt]}),ta);const[tt,it,rt]=O[O.length-1];return Z(tt,it,rt)},Y=(O,tt,it,rt)=>T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,rt,ta);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],X=new at;for(const[O,tt,it,rt]of Q){const ct=Z(tt,it,rt);Y(O,ct,M(q,.009,.015),.006);for(let dt=0;dt<12;dt++){const mt=dt*2.4+M(q,-.44,.44),wt=M(q,.072,.213),bt=O.clone().lerp(ct,M(q,.26,.98)),Et=rt+M(q,-.12,.186),Mt=Math.max(Math.min(Et,bt.y)<2.98?.444:.22,it+wt*Math.cos(mt)),vt=Z(tt+wt*Math.sin(mt),Mt,Et);Y(bt,vt,.004,.002);const Dt=Ne.smoothstep(Et,2.68,3.49),qt=Math.round(42*_);for(let ut=0;ut<qt;ut++){const St=Math.sqrt((ut+L())/qt);X.lerpVectors(bt,vt,St);const zt=Dt*St,Bt=t0(L,L()<.39+.61*zt?2:1).multiplyScalar(M(L,.73,1.48)+zt*1.17);Bt.r*=1.05+.51*zt,Me(h,X.x,X.y,X.z,M(L,.38,2.65)-.29*zt,mt+2.4*ut,L()*6.28,M(L,.05,.091),Bt)}}}const lt=Z(-1.64,.36,3.124),ht=Z(-1.48,-.05,3.018),nt=Z(-1.454,-.247,2.862);Y(U,lt,.014,.011),Y(lt,ht,.011,.009),Y(ht,nt,.009,.008);const et=Xt(21962248);for(const[O,tt,it,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ct=Z(O,tt,it);Y(nt,ct,.007,.004);for(let dt=0;dt<7;dt++){const mt=2.4*dt,wt=nt.clone().lerp(ct,M(et,.31,.98)),bt=Z(O+rt*Math.cos(mt),tt+.038*Math.sin(mt),it+M(et,-.107,.073));Y(wt,bt,.003,.0015);const Et=Math.round(34*_);for(let Mt=0;Mt<Et;Mt++){X.lerpVectors(wt,bt,Math.sqrt((Mt+et())/Et));const vt=t0(et,et()<.39?2:1).multiplyScalar(M(et,.73,1.48));Me(h,X.x,X.y,X.z,M(et,.87,2.73),mt+Mt*2.4,et()*6.28,M(et,.043,.079),vt)}}}}{const q=Xt(21962287),L=Xt(22872197),Z=(nt,et,O)=>{const[tt,it]=pt(st,nt,-O);return new at(tt,et,it)},J=(nt,et,O,tt)=>T(nt.x,nt.y,nt.z,et.x,et.y,et.z,O,tt),Y=Z(1.13,.31,.34),ot=Z(1.19,1.39,.27),$=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(Y,ot,.032,.022),J(ot,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[nt,et]of Q){let O=nt;for(const[tt,[it,rt]]of et.entries()){const ct=Z(it,rt,M(q,.295,.359));J(O,ct,.011-.0015*tt,.009-.0014*tt);const dt=rt>2.3?10:4;for(let mt=0;mt<dt;mt++){const wt=O.clone().lerp(ct,(mt+.5)/dt),bt=Z(it+M(q,-.018,.098),rt+M(q,Math.abs(it)<.46?-.01:-.075,.132),M(q,.326,.459));J(wt,bt,.004,.0018);const Et=new at;for(let vt=0;vt<Math.round(9*_);vt++)Et.lerpVectors(wt,bt,L()),Me(h,Et.x,Et.y,Et.z,M(L,.42,2.41),vt*2.4,L()*6.28,M(L,.048,.103),t0(L,1));if(mt%4===0)continue;const Mt=Lo(L);for(let vt=0;vt<Math.round(13*_);vt++)Et.lerpVectors(wt,bt,M(L,.42,1)),Me(m,Et.x,Et.y,Et.z,L()*6,L()*6,L()*6,M(L,.027,.059),Mt.clone().multiplyScalar(M(L,.65,1.34)))}O=ct}}const X=Xt(228741),lt=Xt(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[nt,et]of ht){let O=nt;for(const[tt,it]of et){const rt=Z(tt,it,M(X,.355,.452));J(O,rt,O===nt?.016:.01,.007);for(let ct=0;ct<8;ct++){const dt=O.clone().lerp(rt,(ct+.5)/8),[mt]=xe(st,dt.x,dt.z),wt=M(X,-.132,.205),bt=Z(mt+M(X,-.094,.094),Math.max(Math.abs(mt)<.6?2.56:0,dt.y+wt),M(X,.367,.592));J(dt,bt,.004,.0015);const Et=new at;for(let Mt=0;Mt<Math.round(24*_);Mt++)Et.lerpVectors(dt,bt,lt()),Me(h,Et.x,Et.y,Et.z,M(lt,.32,2.7),Mt*2.4,lt()*6,M(lt,.046,.091),t0(lt).multiplyScalar(M(lt,.86,1.72)));if(X()<.17)for(let Mt=0;Mt<6;Mt++)Et.lerpVectors(dt,bt,M(lt,.7,1)),Me(m,Et.x,Et.y,Et.z,lt()*6,lt()*6,lt()*6,M(lt,.026,.051),Lo(lt))}O=rt}}}{const q=Xt(22872196),L=new zs(1,7),Z=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const tt=Z.getX(O),it=Z.getY(O),rt=Z.getZ(O),ct=.014*Math.sin(13*tt+9*rt+8*it),dt=J(it),mt=.068*Math.sin(5*tt+1.7*rt)+.044*Math.cos(8*rt-3*tt),wt=.86+.545*dt+(.5+.5*dt)*mt,bt=Ne.smoothstep(dt,-.96,-.08),Et=Ne.smoothstep(wt,.427,.62),Mt=Et*Ne.smoothstep(tt,-.14,.75),vt=1.145+.125*bt+J(tt)*(.47+.111*bt+ct-.055*dt*dt)+Mt*(.269-.062*dt+.026*Math.cos(8*rt+4*it)),Dt=-.56-.04*bt+J(rt)*(.291+.024*bt+ct-.052*dt*dt)-Et*(.042+.029*Math.max(0,-rt))-.026*Mt,[qt,ut]=pt(st,vt,Dt);Z.setXYZ(O,qt,wt,ut)}L.computeVertexNormals(),g.push(L);const Y=new at,ot=new at,$=O=>{const tt=3*Math.floor(O()*Z.count/3);Y.fromBufferAttribute(Z,tt).lerp(ot.fromBufferAttribute(Z,tt+1),O()),Y.lerp(ot.fromBufferAttribute(Z,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*_);O++){if($(q),Y.y<.522)continue;const tt=Ne.smoothstep(Y.y,.34,1.4),it=t0(q,2).multiplyScalar(M(q,.75,1.46)+tt*.69);Me(h,Y.x,Y.y,Y.z,M(q,.12,2.36),O*2.4,q()*6.28,M(q,.052,.082),it)}const U=Xt(22872143);for(let O=0;O<38;O++){const tt=.783+.835*(O+U())/38,it=.303*Ne.smoothstep(tt,1.4,1.61),[rt,ct]=pt(st,tt,M(U,-.909,-.849)),[dt,mt]=pt(st,tt+it+M(U,-.07,.117),M(U,-.995,-.944)),wt=M(U,.524,.736),bt=.471;T(rt,.349,ct,rt,bt,ct,.006,.004),T(rt,bt,ct,dt,wt,mt,.004,.002);for(let Et=0;Et<Math.round(37*_);Et++){const Mt=U(),vt=t0(U,U()<.44?2:0).multiplyScalar(M(U,.82,1.51));Me(i,rt+Mt*(dt-rt),bt+Mt*(wt-bt),ct+Mt*(mt-ct),M(U,.31,2.24),Et*2.4,U()*6,Math.min(.82*(bt+Mt*(wt-bt)-.425),M(U,.043,.079)),vt)}}const Q=Xt(25402196),X=Xt(21962286);for(let O=0;O<340;O++){$(X);const[tt,it]=xe(st,Y.x,Y.z);if(Y.y<.76||tt>.89||it>-.51)continue;const[rt,ct]=pt(st,Math.max(.592,tt-M(X,.08,.175)),it-.066),dt=Y.y+M(X,-.018,.131);T(Y.x,Y.y,Y.z,rt,dt,ct,.005,.002);for(let mt=0;mt<Math.round(15*_);mt++){const wt=X();Me(i,Y.x+(rt-Y.x)*wt,Y.y+(dt-Y.y)*wt,Y.z+(ct-Y.z)*wt,M(X,.27,2.1),mt*2.4,X()*6,M(X,.045,.073),t0(X,2))}if(O%2)for(let mt=0;mt<5;mt++)Me(i,rt,dt,ct,X()*6,mt*2.4,X()*6,M(X,.023,.045),t0(Q,2))}const lt=Xt(21962327);for(let O=0;O<192;O++){$(lt);const[tt,it]=xe(st,Y.x,Y.z);if(Y.y<.55||it>-.77&&Y.y<1.25)continue;const[rt,ct]=pt(st,tt+M(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),dt=Y.y+M(lt,.012,.061);T(Y.x,Y.y,Y.z,rt,dt,ct,.004,.002);const mt=3+Math.floor(lt()*4),wt=it<-.83&&tt>.89&&dt>.77&&dt<1.24&&(tt>1.58||O%2===0),bt=Math.abs(tt-.85)<.035&&dt>1.3&&dt<1.4&&it>-.86&&it<-.68||Math.abs(tt-1.71)<.08&&dt>1.37&&it>-.8&&it<-.71;for(let Et=0;Et<mt;Et++){const Mt=M(lt,.68,1.25),vt=wt?new me(.49*Mt,.63*Mt,.99*Mt):t0(Q,2).multiplyScalar(Mt);bt&&vt.setRGB(.42*Mt,.56*Mt,.95*Mt),Me(wt?u:i,rt,dt,ct,M(lt,.15,2.45),Et*2.4+O,lt()*6.28,M(lt,.021,.044),vt)}}const ht=Xt(22872146),nt=new n3,et=new ks;nt.direction.set(st.cx,0,st.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,rt]=pt(st,O+M(ht,-.036,.051),-1.12);nt.origin.set(it,tt-.052,rt);let ct=1/0;for(let bt=0;bt<Z.count;bt+=3)et.setFromAttributeAndIndices(Z,bt,bt+1,bt+2),nt.intersectTriangle(et.a,et.b,et.c,!1,ot)&&(ct=Math.min(ct,ot.distanceTo(nt.origin)));if(!Number.isFinite(ct))continue;nt.at(ct,Y);const[dt,mt]=pt(st,O,M(ht,-1.026,-1.011));T(Y.x,Y.y,Y.z,dt,tt,mt,.0038,.002);for(let bt=0;bt<8;bt++){const Et=(bt+ht())*.096,Mt=t0(ht,2).multiplyScalar(M(ht,.83,1.38));Me(i,Y.x+Et*(dt-Y.x),Y.y+Et*(tt-Y.y),Y.z+Et*(mt-Y.z),M(ht,.33,2.18),bt*2.4,ht()*6,M(ht,.029,.046),Mt)}const wt=4+Math.floor(4*ht());for(let bt=0;bt<wt;bt++){const Et=2.4*bt,Mt=.025*Math.sqrt(bt/wt),[vt,Dt]=pt(st,O+Mt*Math.cos(Et),-1.036),qt=tt+Mt*Math.sin(Et);T(dt,tt,mt,vt,qt,Dt,.0016,.001);const ut=M(ht,.89,1.38);Me(u,vt,qt,Dt,M(ht,.69,1.84),M(ht,-.43,1.44),Et,M(ht,.016,.027),new me(.46*ut,.61*ut,1.04*ut))}}}{const q=st,L=Xt(21962287),Z=Xt(2287591),J=new zs(1,4),Y=J.getAttribute("position"),ot=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.66);for(let tt=0;tt<Y.count;tt++){const it=Y.getX(tt),rt=Y.getY(tt),ct=Y.getZ(tt),dt=.018*Math.sin(7*it+9*ct+5*rt),mt=1-.24*Ne.smoothstep(rt,-.36,.91),[wt,bt]=pt(q,-1-.035*rt+ot(it)*(.251+dt)*mt,-.43+ot(ct)*(.134+dt)*mt);Y.setXYZ(tt,wt,.815+ot(rt)*(.462+dt)-.044*it+.028*ct,bt)}J.computeVertexNormals(),g.push(J);const $=J.getAttribute("normal"),U=new at,Q=new at,X=new at,lt=new at,ht=new at,nt=new at,et=new H0,O=new ks;for(let tt=0;tt<Y.count;tt+=3){O.setFromAttributeAndIndices(Y,tt,tt+1,tt+2),X.fromBufferAttribute($,tt);const it=-X.x*q.cx-X.z*q.cz,rt=.18+.82*Ne.smoothstep(it,-.45,.68),ct=Math.floor(O.getArea()*rt*2950*Math.sqrt(_)+L());for(let dt=0;dt<ct;dt++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(X.y)>.94&&lt.set(1,0,0),lt.cross(X).normalize().applyAxisAngle(X,L()*Math.PI);const mt=Ne.smoothstep(U.y+M(L,-.108,.108),.68,1.32),wt=Ne.smoothstep(.55*X.y+.36*it+M(Z,-.42,.42),-.25,.93),bt=t0(L,2).multiplyScalar(M(L,.58,1.12)+.72*wt+.19*mt);bt.r*=1.08+.34*wt,bt.b*=.61,U.y>1.17&&L()<.1&&bt.setRGB(.37,.13,.036);for(const Et of[-1,1]){ht.copy(lt).multiplyScalar(Et).applyAxisAngle(X,M(Z,-.51,.51)).addScaledVector(X,M(L,.26,1.08)),ht.y+=M(L,-.27,.31)+.54*mt,ht.normalize(),nt.crossVectors(ht,X).normalize().applyAxisAngle(ht,M(L,-.78,.78)),et.makeBasis(nt,ht,Q.crossVectors(nt,ht));const Mt=M(L,.03,.051+.007*mt)*(.93+.18*wt)*Ne.smoothstep(U.y,.39,.49);et.scale(Q.set(Mt*M(Z,.68,1.05),Mt,Mt)).setPosition(U),i.add(et,bt.clone().multiplyScalar(M(L,.64,1.26)))}}}}const p1=[-138.08,90.62],Ec=[-137.92,92.25];n0(...p1,...Ec,1.44,.8,0,0,!0);for(const q of vu)n0(...q.from,...q.to,q.height,q.depth);for(const{at:[q,L],radius:Z,height:J}of xu){const Y=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let ot=0;ot<Y;ot++)W(q,Z*.8+(J-Z*1.65)*ot/(Y-1),L,Z*(.88+.12*Math.sin(Math.PI*(ot+.6)/Y)),230,0,h,.085);j.push({x:q,z:L,r:Z*.8})}for(const q of wu)q.pollard?Ie(...q.at,q.height,q.crown,!0):_e(...q.at,q.height,q.crown,q.lean);const Ko=Xt(2680);for(const q of ju){const L=new Ws(q.path.map(Y=>new at(...Y)));for(let Y=0;Y<12;Y++){const ot=L.getPoint(Y/12),$=L.getPoint((Y+1)/12);T(ot.x,ot.y,ot.z,$.x,$.y,$.z,.03-Y*.0018,.0282-Y*.0018)}const[Z,J]=q.out;for(let Y=0;Y<q.leaves*_;Y++){const ot=Math.pow(Ko(),.75),$=L.getPoint(ot),U=Ko()*Math.PI*2,Q=q.spread*Math.sqrt(Ko())*(.65+.35*Math.sin(ot*23)),X=Math.cos(U)*Q,lt=Ko()*Math.min(.42,q.spread*.7),ht=$.x-J*X+Z*lt,nt=$.y+Math.sin(U)*Q,et=$.z+Z*X+J*lt;nt<.55||(Ko()<q.pink?Me(m,ht,nt,et,Ko()*6,Ko()*6,Ko()*6,M(Ko,.05,.08),Lo(Ko)):Me(h,ht,nt,et,Ko()*6,Ko()*6,Ko()*6,M(Ko,.1,.16),t0(Ko)))}}{const q=Xt(220654),L=Xt(220454),Z=(U,Q,X)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,X,X*.5),Q),J=new at,Y=(U,Q,X=!1,lt=1)=>{Z(U,Q,.004);const ht=L()*Math.PI*2,nt=Math.ceil(5*Math.sqrt(_));for(let et=0;et<nt;et++){J.lerpVectors(U,Q,(et+.55)/nt);for(let O=0;O<3;O++){const tt=t0(L,2).multiplyScalar(lt*M(L,.86,1.48));tt.r*=1.18,Me(h,J.x,J.y,J.z,M(L,.51,1.83),ht+2.094*O+1.04*et,M(L,-.54,.54),M(L,.075,.138),tt)}}if(X){const et=new me(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),Me(u,J.x,J.y,J.z,M(L,.4,1.6),ht+2.4*O,.18,M(L,.023,.035),et.clone().multiplyScalar(M(L,.81,1.25)))}},{inset:ot,height:$=.9}=kr;for(const U of kr.edges){const{len:Q,point:X}=Hs[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=M(q,.12,.28)){const[nt,et]=X(ht,ot+M(q,-.16,.16)),O=new at(nt,Po+$-.17,et),tt=U===6?Q-ht:U===7?ht:2,it=.27+.73*Ne.smoothstep(tt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*q(),ct=Z(O,O.clone().add(new at(.03,(.16+rt)*it,.01)),.009);for(let dt=0;dt<6;dt++){const mt=dt*2.4+ht,wt=dt%2===0,bt=wt?O.clone().lerp(ct,.26+.1*dt):ct,Et=bt.clone().add(new at(.13*Math.cos(mt),(M(q,.04,.19)+(wt?.06:0))*it,.13*Math.sin(mt)));Y(bt,Et,!1,wt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,X]=U.at,lt=U.scale,ht=new at(Q,Po-.02,X);for(let nt=0;nt<11;nt++){const et=nt*2.4,O=lt*M(q,.06,.36),tt=Z(ht,new at(Q+O*Math.cos(et),Po+lt*M(q,.89,1.33),X+O*Math.sin(et)),.017);D(tt.x,tt.y,tt.z,.16*lt,1.15);for(let it=0;it<12;it++){const rt=et+it*2.4,ct=lt*M(q,.09,.27),dt=tt.clone().add(new at(ct*Math.cos(rt),lt*M(q,.05,.3),ct*Math.sin(rt)));Y(tt,dt,q()<.14)}}}for(const U of[2,4]){const{point:Q,len:X}=Hs[U],lt=Xt(220600+U),ht=(nt,et,O)=>{const[tt,it]=Q(U===2?X-nt:nt,ot+et);return new at(tt,Po+O,it)};for(let nt=0;nt<15;nt++){const et=nt*2.4,O=.2+.046*nt,tt=Z(ht(.62,0,O-.09),ht(.5,.14*Math.sin(et),O+.052),.008);for(let it=0;it<6;it++){const rt=O+M(lt,.08,.23);Y(tt,ht(M(lt,.43,.55),M(lt,-.21,.21),rt))}}}}{const q=Xt(22060409),L=Xt(22060410),Z=(vt,Dt,qt,ut)=>{const[St,zt]=Hs[vt].point(Dt,qt);return new at(St,Po+ut,zt)},J=(vt,Dt,qt)=>(T(vt.x,vt.y,vt.z,Dt.x,Dt.y,Dt.z,qt,qt*.65),Dt),Y=new me(.75,.031,.038),ot=new me(.51,.57,.96),$=(vt,Dt,qt,ut,St)=>{J(vt,Dt,.0045);const zt=Math.ceil(5*Math.sqrt(_)),Bt=new at,Lt=t0(L,L()<.55?2:1).multiplyScalar(M(L,.79,1.46));Lt.r*=1.31,Lt.g*=.77;for(let Yt=0;Yt<zt;Yt++){Bt.lerpVectors(vt,Dt,(Yt+.7)/zt);for(const le of[-1,1])Me(i,Bt.x,Bt.y,Bt.z,ut+M(L,-.46,.46),qt+le*M(L,.31,1.22),M(L,-.55,.55),M(L,.068,.099),Lt.clone().multiplyScalar(M(L,.83,1.32)));St&&Yt>=zt-3&&Me(u,Bt.x,Bt.y,Bt.z,M(L,.64,1.66),qt+M(L,-1.3,1.3),Yt*1.4,M(L,.025,.046),St)}};for(const[vt,Dt,qt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:ut,dz:St}=Hs[vt],zt=Math.atan2(-St,ut),Bt=Z(vt,Dt,.43,M(q,.27,.51)),Lt=J(Bt,Z(vt,Dt,.075,M(q,.213,.285)),.011),Yt=M(q,-.074,.074),le=J(Lt,Z(vt,Dt+Yt,-.104,.182),.008);for(const ie of[-1,0,1]){const je=Dt+Yt+ie*M(q,.062,.126),Ve=.06+qt+(ie===0?0:M(q,.015,.074));$(le,Z(vt,je,-.15,Ve),zt+ie*.75,M(q,1.43,2.46)+(.075-qt)*4)}}const U=mo.shrubs.find(vt=>vt.id==="np-terrace-oleander-1"),[Q,X]=U.at,lt=Xt(22061125),ht=new at(Q,Po-.02,X);for(let vt=0;vt<11;vt++){const Dt=vt*2.4,qt=M(lt,.1,.355),ut=M(lt,1.31,1.87),St=(Yt,le)=>new at(Q+Yt*Math.cos(Dt),Po+le,X+Yt*Math.sin(Dt)),zt=J(ht,St(qt*.45,.79),.023),Bt=J(zt,St(qt,ut-.3),.015),Lt=J(Bt,St(qt*.91,ut),.009);for(let Yt=0;Yt<12;Yt++){const le=Bt.clone().lerp(Lt,Yt/11),ie=Dt+Yt*2.4,je=M(lt,.1,.207),Ve=le.clone().add(new at(je*Math.cos(ie),M(lt,.033,.208),je*Math.sin(ie)));$(le,Ve,Math.PI/2-ie,M(lt,.46,1.53),Yt>5&&lt()<.26?Y:void 0)}}const nt=Hs[16],et=Math.atan2(nt.dz,-nt.dx),O=(vt,Dt,qt=.32)=>Z(16,nt.len+vt,qt,Dt);let tt=O(.37,-.02);const it=Xt(22060438);for(let vt=1;vt<=11;vt++){const Dt=1.91*(vt+M(it,-.23,.16))/11,qt=tt;tt=J(qt,O(.37+.063*Math.sin(vt*1.6),Dt),.026-.0014*vt);for(let ut=0;ut<5;ut++){const St=(vt*5+ut)*2.4,zt=M(it,.68,1),Bt=qt.clone().lerp(tt,M(it,.08,.97)),Lt=.37+.215*zt*Math.cos(St),Yt=.39+.133*zt*Math.sin(St),le=Math.min(1.95,Bt.y-Po+M(it,.06,.26)),ie=O(Lt,le,Yt);$(Bt,ie,et+St,.81);for(const je of[-1,1]){const Ve=O(Lt+je*M(it,.036,.084),Math.min(2.04,le+M(it,-.075,.174)),Yt+M(it,-.035,.047));$(ie,Ve,et+St+je*.83,M(it,.48,1.88),vt>3&&it()<.44?ot:void 0)}}}for(let vt=1;vt<=9;vt++){const Dt=.37-.16*vt;tt=J(tt,O(Dt,2.025+.024*Math.sin(vt)),.011);for(let qt=0;qt<5;qt++){const ut=O(Dt+M(q,-.11,.08),M(q,1.78,2.04),M(q,.285,.47));$(tt,ut,et+M(q,-1.51,1.51),2.16,q()<.24?ot:void 0)}}const rt=Xt(22060960),ct=Xt(22060961),dt=O(.54,-.025,.59),mt=new me(.93,.92,.92);for(const[vt,Dt,qt,ut]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=J(dt,O(vt,Dt,qt),.012+.018*ut);D(St.x,St.y,St.z,ut*.72,1.23);const zt=M(rt,-.087,.085);for(let Bt=0;Bt<17;Bt++){const Lt=Bt*2.4+Dt*7,Yt=M(rt,-.6,1),le=ut*Math.sqrt(1-Yt*Yt)*M(rt,1.04,1.38),ie=O(vt+le*Math.cos(Lt)+zt*Yt,Dt+ut*Yt*1.38,qt+le*Math.sin(Lt)),je=Dt>.36&&rt()<(Dt>1?.64:.29);if($(St,ie,et+Lt,M(rt,.48,1.54),je?rt()<.35?mt:ot:void 0),je&&Yt>-.35){const Ve=ie.clone().sub(St).normalize(),Ke=ct()<.42?4:2;for(let ze=0;ze<Ke;ze++){const $e=Lt+ze*2.4,s0=ie.clone().addScaledVector(Ve,M(ct,.024,.041));s0.x+=.021*Math.cos($e),s0.z+=.021*Math.sin($e),s0.y+=M(ct,-.012,.012),J(ie,s0,.0018),Me(u,s0.x,s0.y,s0.z,M(ct,.62,1.63),$e,M(ct,-.55,.55),M(ct,.028,.042),ct()<.49?mt:ot)}}}}const wt=Xt(22040670);for(const{joint:vt,side:Dt,node:qt}of Te){const ut=vt.y>3.81,St=vt.y<2.87,zt=Dt<0?.024:-.114,Bt=J(vt,qt(zt,vt.y+.063,.28),.013);if(ut||St){const Lt=J(Bt,qt(.16,vt.y+.034,.47),.009),Yt=ut?.134:.107;D(Lt.x,Lt.y,Lt.z,Yt,.92);for(let le=0;le<19;le++){const ie=le*2.4,je=qt(.21+.162*Math.cos(ie),vt.y+M(wt,-.034,.144),.52+.172*Math.sin(ie));$(Lt,je,ie,M(wt,.5,1.79))}}for(let Lt=0;Lt<12;Lt++){const Yt=M(wt,-.052,.207),le=ut||St?M(wt,.064,.42):zt+M(wt,-.032,.022),ie=qt(le,vt.y+Yt,M(wt,.35,.62));J(Bt,ie,.005);const je=Math.ceil(8*Math.sqrt(_)),Ve=(ut||vt.y>3.46||St)&&wt()<(ut?.72:.28),Ke=Lt*2.4;for(let ze=0;ze<je;ze++){const $e=Bt.clone().lerp(ie,(ze+.72)/je);Me(i,$e.x,$e.y,$e.z,M(L,.48,1.91),Ke+2.4*ze,M(L,-.63,.63),M(L,.058,.088),t0(L,1)),ze%2===0&&Me(i,$e.x,$e.y,$e.z,M(L,.9,2.19),Ke+2.4*ze+Math.PI,M(L,-.55,.55),M(L,.059,.087),t0(L,2)),Ve&&ze>=je-3&&Me(m,$e.x,$e.y,$e.z,L()*6,Ke+2.4*ze,L()*6,M(L,.04,.059),Lo(L))}}}const bt=Xt(22060755),Et=Z(0,.47,.48,-.025),Mt=J(Et,Z(0,.38,.44,.31),.024);for(const[vt,Dt,qt,ut]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=J(Mt,Z(0,Math.max(.09,vt*.82),.22,Math.max(.3,qt*.83)),.014),zt=J(St,Z(0,vt,Dt,.27+Math.max(0,qt*.66)),.009),Bt=J(zt,Z(0,vt,Dt,qt),.007);for(let Lt=0;Lt<12;Lt++){const Yt=Lt<4?St.clone().lerp(zt,(Lt+1)/4):zt.clone().lerp(Bt,(Lt-3)/8),le=Lt*2.4+vt*3,ie=M(bt,.086,.164),je=Yt.clone().add(new at(ie*Math.cos(le),M(bt,-.095,.17),ie*Math.sin(le)));if(je.y<Po+.17&&(Dt<0?je.x=Math.max(je.x,Z(0,vt,-.085,0).x):je.z=Math.max(je.z,Z(0,-.09,Dt,0).z)),$(Yt,je,le,M(bt,.46,2.43)),bt()<ut){const Ve=Lo(bt);for(let Ke=0;Ke<5;Ke++){const ze=Yt.clone().lerp(je,.6+.1*Ke);Me(m,ze.x,ze.y,ze.z,bt()*6,Ke*2.4,bt()*6,M(bt,.038,.064),Ve)}}}}}const Gc=new $r(1,1,2,6),Tc=Gc.getAttribute("position");for(let q=0;q<Tc.count;q++){const L=Math.floor(q/3)/6,Z=Tc.getX(q)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Tc.setXYZ(q,Z,L,-.19*L*L+.018*Math.abs(Z))}Gc.computeVertexNormals();{const q=Xt(29742363),L=Xt(22012972),Z=(it,rt,ct)=>{const[dt,mt]=pt(De,it,rt);return new at(dt,ct,mt)},J=(it,rt)=>it+rt>2.45&&it-rt<4.27||it+rt>6.31&&it-rt<8.11,Y=new at,ot=Math.round(6+7*_);for(const it of sc){const rt=it>6?.713:it<3?.69:.644;for(const ct of[-.3,0,.3]){const dt=it+ct,mt=J(dt,.32)?.968:1.015,wt=Z(dt,mt,.316),bt=Z(dt,mt,M(q,.363,.384)),Et=Z(dt+M(q,-.033,.033),mt,M(q,.495,.527));T(wt.x,wt.y,wt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Et.x,Et.y,Et.z,.012,.007);const Mt=M(q,.83,1.27),vt=rt+M(q,-.018,.023)+(dt>7.59?.084:0);for(const[Dt,qt,ut]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[vt,.975,2]]){const St=Dt<.48?bt:Et;for(const zt of[-.154,-.052,.052,.154]){const Bt=dt+zt+M(q,-.022,.022),Lt=Z(Bt,qt+M(q,-.014,.014),Dt+M(q,-1,1)*(ut?.031:.008));T(St.x,St.y,St.z,Lt.x,Lt.y,Lt.z,.0045,.0017);const Yt=L()*Math.PI*2;for(let le=0;le<ot;le++){Y.lerpVectors(St,Lt,M(L,.59,1));const[ie,je]=xe(De,Y.x,Y.z),Ke=J(ie,.17)?qt>1.1?.498-Y.y:1.111-je:1.34-je,ze=.89*Math.min(je-.797,Ke),$e=M(L,.095,.133)*Math.pow(.5/_,.27),s0=t0(L,2).multiplyScalar(Mt*(.77+.21*ut)*M(L,.78,1.33));s0.r*=1.27;const d0=ut?M(L,.61,1.98)-.14*ut:M(L,.62,1.69);Me(i,Y.x,Y.y,Y.z,d0,Yt+le*2.4,M(L,-.44,.44),Math.min($e,ze,(Y.y-.322)*(ut?2.35:4.45)),s0)}}}}}const $=(it,rt,ct,dt,mt)=>{const wt=Z(rt,ct,dt);return T(it.x,it.y,it.z,wt.x,wt.y,wt.z,mt,mt*.72),wt},U=Xt(31722974),Q=Xt(31712363),X=(it,rt,ct,dt,mt)=>{const wt=$(it,rt,ct,dt,.014);for(let bt=0;bt<10;bt++){const Et=it.clone().lerp(wt,M(U,.44,1)),[Mt,vt]=xe(De,Et.x,Et.z),Dt=bt*2.4+M(U,-.4,.4),qt=$(Et,Mt+Math.cos(Dt)*mt,Ne.clamp(vt+Math.sin(Dt)*.096,.948,J(Mt,.32)?.961:1.159),Et.y+M(U,-.09,.155),.004),ut=qt.y>1.41&&Q()<.33,St=M(Q,.109,.151)*(ut?.82:1),zt=M(Q,.69,1.22),Bt=7+Math.round(2*_);for(let Lt=0;Lt<Bt;Lt++){const Yt=Dt+(Lt+M(Q,-.17,.17))*Math.PI*2/Bt,le=ut?t0(Q,2).multiplyScalar(1.63):new me(.039,.095,.058);le.multiplyScalar(zt*M(Q,.78,1.25));const ie=M(Q,1.05,2.07)-(ut?.54:0);Me(f,qt.x,qt.y,qt.z,ie,Yt,M(Q,-.19,.19),St*M(Q,.81,1),le)}}},lt=$(Z(5.773,1.144,.316),5.773,1.144,.64,.047),ht=$(lt,6.045,.942,.918,.037),nt=$(ht,5.893,1.104,1.18,.028),et=$(nt,5.985,1.077,1.57,.022),O=$(ht,6.264,.96,1.21,.025),tt=$(O,6.372,.951,1.568,.019);X(lt,5.59,1.079,.844,.134),X(ht,5.648,1.04,.939,.121),X(nt,5.664,1.096,1.369,.134),X(et,5.728,1.109,1.765,.134),X(et,6.111,1.026,1.685,.143),X(tt,6.243,.954,1.831,.132),X(tt,6.521,.958,1.725,.135),X(O,6.495,.948,1.324,.127),X(O,6.124,1.022,1.323,.141)}ne();const cr=Hh.find(q=>q.id==="o13");j.push({x:cr.x,z:cr.z,r:.3});const[fd,pd]=xe(De,cr.x+lc[0],cr.z+lc[1]),vl=(q,L)=>Math.hypot(q+fd,L-pd)-.28,jc=(q,L)=>q-6.46-.75*Math.max(0,L-2.4);(()=>{const q=Xt(3170755),L=Xt(3170756),Z=(Q,X,lt)=>{const[ht,nt]=pt(De,-Q,X);return new at(ht,lt,nt)},J=(Q,X,lt)=>(T(Q.x,Q.y,Q.z,X.x,X.y,X.z,lt,lt*.43),X),Y=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],ot=Xt(3170180),$=Xt(3169075),U=new at;for(const[Q,X,lt]of Y){const ht=X>2.2,nt=J(Z(Q,X,-.009),Z(Q,X,lt*.21),.008),et=q()*Math.PI*2,O=q()>.45,tt=(it,rt)=>Math.min(rt-1.185-.038*it,jc(it,rt)*.8,vl(it,rt),3.36-rt,8.78-it,ht?rt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-rt))-.255);for(let it=0;it<12;it++){const rt=et+it*2.4,ct=M($,.145,.224),dt=Q+Math.cos(rt)*ct,mt=X+Math.sin(rt)*ct;if(tt(dt,mt)<.044)continue;const wt=J(nt,Z(.38*Q+.62*dt,.38*X+.62*mt,lt*M($,.28,.56)),.005),bt=J(wt,Z(dt,mt,M($,.016,.082)),.003),Et=Math.ceil(12*Math.sqrt(_));for(let Mt=0;Mt<Et;Mt++){U.lerpVectors(wt,bt,(Mt+$())/Et);const[vt,Dt]=xe(De,U.x,U.z),qt=Math.min(.85*tt(-vt,Dt),U.y+.024,M($,.072,.127));if(qt<.023)continue;const ut=t0($,2).multiplyScalar(M($,.36,.73));ut.g*=.79,Me(f,U.x,U.y,U.z,M($,.75,2.61),rt+Mt*2.4,$()-.5,qt,ut)}}for(let it=0;it<10;it++){const rt=et+it*2.4,ct=Q<7&&X<1.68&&it%3===1,dt=M(q,.128,.215)+(ct?.058:0),mt=Q+dt*Math.cos(rt),wt=Math.max(6.53,ht?mt:Math.min(ct?7.012:6.964,mt)),bt=Math.max(ht?2.17:1.221+.038*wt,X+dt*Math.sin(rt));if(vl(wt,bt)<.087||jc(wt,bt)<.095)continue;const Et=it%3!==0,Mt=lt*M(q,Et?.84:.34,Et?1.09:.71)+(Et?.031:0),vt=J(nt,Z(wt,bt,Mt),.0036);for(let Dt=0;Dt<13;Dt++){U.lerpVectors(nt,vt,M(L,.19,Et?.93:.99));const[qt,ut]=xe(De,U.x,U.z),St=Math.min(tt(-qt,ut),U.y);if(St<=.018)continue;const zt=t0(L,1).multiplyScalar(M(L,.81,1.54));zt.r*=1.61,zt.g*=.81,zt.b*=1.22,Me(f,U.x,U.y,U.z,M(L,.51,2.13),rt+Dt*2.4,M(L,-.65,.65),Math.min(.86*St,M(L,.082,.143)),zt)}if(L()<(Et?O?.97:.82:.45)){const Dt=(O?new me(1.35,.238,1.34):new me(.89,.104,.91)).multiplyScalar(M(L,.78,1.04)),qt=M(L,.024,.037);Me(u,vt.x,vt.y,vt.z,M(L,.12,.66),rt,M(L,-.46,.46),qt,Dt.clone().multiplyScalar(.31));for(let ut=0;ut<4;ut++){const St=rt+1.57*ut,zt=qt*.44,Bt=Ne.smoothstep(Math.cos(St+3*wt-2*bt),.12,.92),Lt=Dt.clone().lerp(new me(1.92,.94,1.72),.86*Bt);Me(u,vt.x+zt*Math.sin(St),vt.y+.011,vt.z+zt*Math.cos(St),M(ot,.41,1.19),St,.25,qt*.66,Lt.multiplyScalar(M(ot,.76,1.35)))}(ct||it%4===1)&&ot()>.29&&(U.lerpVectors(nt,vt,M(ot,.68,.83)),Me(u,U.x,U.y,U.z,M(ot,.21,.73),rt,.35,M(ot,.022,.034),Dt.clone().multiplyScalar(.68)))}}}})();{const q=Xt(31692207);for(const[L,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[Y,ot]=pt(De,-L,Z);T(Y,-.018,ot,Y,.11,ot,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+M(q,.12,.24),X=$*2.4,lt=De.cx*Math.sin(X)+De.cz*Math.cos(X),ht=-De.ax*Math.sin(X)-De.az*Math.cos(X),nt=Math.min(lt<0?(Z-2.13)/-lt:1,ht<.75*Math.max(lt,0)?jc(L,Z)/(.75*Math.max(lt,0)-ht):1),et=Math.min(J*M(q,.81,1.06),nt*.81);Oo.set(Q,X,M(q,-.24,.24),"YXZ"),K0.compose(Go.set(Y,.104-.06*U,ot),Qo.setFromEuler(Oo),J0.set(et*1.94,et,et));const O=new me(.126,.227,.181).lerp(new me(.095,.12,.048),U**3);p.add(K0,O.multiplyScalar(M(q,.68,1.34)))}}}const wl=new oo(A0.geo,t.leaves),xl=new oo(A0.geo,t.leaves),bl=new oo(b4(),t.bracts,!1),ir=new oo(new zs(1),t.bracts,!1),ud=(q,L,Z,J)=>{const Y=new Es().setFromEuler(new Br(L,Z,0,"YXZ")),ot=q.x*11+q.z*7,$=(U,Q,X,lt,ht,nt,et,O,tt)=>{Go.set(Q,X,lt).multiplyScalar(J).applyQuaternion(Y).add(q),Qo.setFromAxisAngle(J0.set(0,1,0),ht).premultiply(Y),U.add(K0.compose(Go,Qo,J0.set(nt,et,O).multiplyScalar(J)),tt)};$(u,0,.11,0,ot,.29,.2,.29,new me(.187,.004,.018));for(let U=0;U<5;U++){const Q=ot+U*Math.PI*2/5,X=Math.sin(3*Q);$(bl,0,0,0,Q,.953+.047*X,.95+.21*Math.cos(Q),.98+.063*X,new me(.8,.017,.032).multiplyScalar(.93+.21*X))}$(ir,0,.016,0,0,.143,.097,.143,new me(.18,.003,.012)),$(ir,0,.397,0,0,.046,.47,.046,new me(.97,.12,.043));for(let U=0;U<12;U++){const Q=ot+U*2.4;$(ir,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new me(1.26,.13,.034):new me(1.42,.77,.088))}};for(const[q,L]of i4.entries()){const Z=G?.8:_,J=Xt(31692017+q),Y=St=>.29+.71*Ne.smoothstep(St,.55,1.13),ot=Xt(31692207+q),$=Xt(22073169+q),U=Xt(31691701+q),Q=Xt(3169123+q),X=new at,lt=new at,ht=new at,nt=L.map(([St,zt])=>new W0(St,zt)),et=nt.slice(1).map((St,zt)=>St.clone().sub(nt[zt]).normalize()),O=nt.map((St,zt)=>{const Bt=et[Math.max(zt-1,0)],Lt=et[Math.min(zt,et.length-1)],Yt=1/(1+Bt.dot(Lt));return new W0(-Bt.y-Lt.y,Bt.x+Lt.x).multiplyScalar(Yt)}),tt=[{p:nt[0],offset:O[0],s:0}];let it=0;for(let St=0;St<et.length;St++){const zt=nt[St].distanceTo(nt[St+1]),Bt=Math.ceil(zt/.094);for(let Lt=1;Lt<=Bt;Lt++)tt.push({p:nt[St].clone().lerp(nt[St+1],Lt/Bt),offset:O[St].clone().lerp(O[St+1],Lt/Bt),s:it+zt*Lt/Bt});it+=zt}const rt=Xt(31690344+q),ct=Array.from({length:Math.ceil(it/.54)+2},()=>rt()),dt=tt.map(({s:St})=>{const zt=St/.54,Bt=Math.floor(zt),Lt=Ne.lerp(ct[Bt],ct[Bt+1],Ne.smoothstep(zt-Bt,0,1));return{open:Lt,height:.491+Lt**3*(q?.104:.152)+M(rt,-.014,.024),lean:M(rt,-.025,.025)}}),mt=Xt(31690917+q),wt=Xt(31690918+q),bt=(St,zt,Bt,Lt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,Lt,P);for(let St=1;St<tt.length;St+=2+Math.floor(3*mt())){const{p:zt,offset:Bt,s:Lt}=tt[St],Yt=Bt.clone().normalize(),le=($e,s0,d0)=>{const i0=Ne.clamp($e,-Lt-.038,it-Lt+.038);return new at(zt.x+i0*Yt.y+s0*Yt.x,d0,zt.y-i0*Yt.x+s0*Yt.y)},ie=le(0,M(mt,-.072,.072),.442),je=le(M(mt,-.057,.057),M(mt,-.082,.082),M(mt,.5,.6)),Ve=M(mt,.025,.041);bt(ie,je,Ve,Ve*.84);const{open:Ke,height:ze}=dt[St];for(let $e=0;$e<5;$e++){const s0=$e*2.4+Lt+M(mt,-.52,.52),d0=Math.sin(s0),i0=Math.cos(s0),f0=le(d0*.146,i0*.138,M(mt,.558,.711)),w0=le(d0*.251,i0*.164,M(mt,.946,1.075));bt(je,f0,Ve*.53,.011),bt(f0,w0,.011,.006);const D0=le(d0*.32-i0*.091,i0*.22+d0*.063,Math.max(.539,ze+M(wt,-.04,.226)));bt(f0,D0,.009,.004);for(let X0=0;X0<2;X0++){const co=f0.clone().lerp(D0,M(wt,.48,1)),Jo=M(wt,.155,.262)*(X0===0||i0>0?1:-1),sa=d0*.287+M(wt,-.19,.18),lr=le(sa,Jo,Math.max(.515,D0.y+M(wt,-.166,.123)));if(bt(co,lr,.005,.002),wt()<Ke*.37)continue;const hr=Math.ceil((16-5*Ke)*Math.sqrt(Z));for(let na=0;na<hr;na++){const sn=co.clone().lerp(lr,M(wt,.29,1)),vd=Math.min(sn.y-.468,M(wt,.061,.103)),wd=M(wt,.48,2.79),xd=wt()-.5,Sl=t0(wt,2).multiplyScalar(M(wt,.18,.47)).lerp(new me(.036,.039,.027),.41);if(G){const bd=-(Yt.x*De.ax+Yt.y*De.az)*Jo;if(J()>(bd>.02?1:.61))continue;Sl.multiplyScalar(Y(sn.y))}Me(i,sn.x,sn.y,sn.z,wd,s0+na*2.4,xd,vd,Sl)}}}}const Et=new ts(2,2,2,tt.length-1,8,8).toNonIndexed(),Mt=Et.getAttribute("position"),vt=new Float32Array(Mt.count);for(let St=0;St<Mt.count;St++){const zt=Math.round((Mt.getX(St)+1)*.5*(tt.length-1)),{p:Bt,offset:Lt,s:Yt}=tt[zt],le=.5*(Mt.getY(St)+1),ie=Mt.getZ(St),je=Math.min(Yt,it-Yt);vt[St]=je;const Ve=1-Ne.smoothstep(je,0,.32),Ke=Ne.smoothstep(le,0,.28),{height:ze,lean:$e,open:s0}=dt[zt],d0=ze+.042*ie*ie+ie*($e+.034*s0),i0=.134+$e*(1-le)+Ke*(.109+.015*Math.sin(8*Yt+2*ie)+.012*Math.sin(25*Yt+9*le)-.029*le**7),f0=i0*Math.sqrt(Math.max(0,1-ie*ie))*Ve,w0=(q===0&&Yt<it*.5?.098:.153)*(1-Ne.smoothstep(je,0,.68)),D0=Yt<it*.5?w0-f0:f0-w0,X0=Yt<it*.5?et[0]:et[et.length-1],co=1.382+.031*Math.sin(3.42*Yt+q)+.022*Math.cos(10*Yt+ie)-.054*ie**6-.046*Ve;Mt.setXYZ(St,Bt.x+X0.x*D0+Lt.x*ie*i0,d0+(co-d0)*le,Bt.y+X0.y*D0+Lt.y*ie*i0)}Et.computeVertexNormals(),g.push(Et);const Dt=new ks,qt=new at,ut=new at;for(let St=0;St<Mt.count;St+=3){Dt.setFromAttributeAndIndices(Mt,St,St+1,St+2),Dt.getNormal(qt);const zt=-(qt.x*De.ax+qt.z*De.az),Bt=zt>.63&&Math.abs(qt.y)<.69&&Math.min(vt[St],vt[St+1],vt[St+2])>.28,Lt=Math.floor(Dt.getArea()*(qt.y<-.6||zt<-.33?154:694)*Z+ot());for(let Yt=0;Yt<Lt;Yt++){ut.lerpVectors(Dt.a,Dt.b,ot()).lerp(Dt.c,1-Math.sqrt(ot()));const le=.5+.3*Math.sin(4*ut.x+6*ut.z)+.2*Math.cos(10*ut.z+7*ut.x),ie=Math.sin(14*ut.x+7*ut.z-13*ut.y),je=ot()<.067+.12*le+.163*Math.max(0,qt.y),Ve=$o(ut,je,ot(),!0),Ke=Bt?Io(ut):0;Ve.multiplyScalar((.27+.47*ut.y)*(.52+.86*le)*(.92+.15*ie)*(1-.44*Ke));const ze=Bt?Math.cos(8*ut.x-10*ut.z+5*ut.y)*Math.sin(14*ut.y+6*ut.z):0,$e=(je?.84:1.79)+.44*ie+M(ot,-.61,.61)+ze*.45,s0=Math.atan2(qt.x,qt.z)+.78*ie+M(ot,-.89,.89),d0=Math.min(ut.y-.47,(je?M(ot,.028,.066):M(ot,.039,.087))*(1-.39*Ke)),i0=M(ot,-.93,.93);if(G&&Ve.multiplyScalar(Y(ut.y)),(!G||je||zt>.43||qt.y>.46||J()<.36)&&Me(zt>.43||je?A0:i,ut.x,ut.y,ut.z,$e,s0,i0,d0,Ve),Bt&&ut.y>.604&&ut.y<1.34){ut.y>.68&&ut.y<1.23&&Q()<.048+.19*Ke&&Uo(ut,qt,!0,Q);const f0=U()<.5?-1:1,w0=U()<.41?2:1;for(let D0=0;D0<w0;D0++){const X0=f0*(D0?-1:1)*M(U,1.08,2.77);X.set(0,1,0).projectOnPlane(qt).normalize().applyAxisAngle(qt,X0).addScaledVector(qt,M(U,.44,.91)).normalize(),lt.crossVectors(X,qt).normalize().applyAxisAngle(X,M(U,-.52,.52)),ht.crossVectors(lt,X);const co=M(U,.044,.093)*(1-.47*Ke)*(1+.21*ze);K0.makeBasis(lt,X,ht).scale(J0.set(co*M(U,.76,1.34),co,co*(1+.38*ie))).setPosition(ut);const Jo=$o(ut,U()<.11,U(),!0);if(G){if(D0&&co<.079)continue;Jo.multiplyScalar(Y(ut.y))}wl.add(K0,Jo.multiplyScalar((.38+.4*ut.y)*(.61+.67*le)*(1-.37*Ke)))}}if(Bt&&ut.y>.68&&ut.y<.87&&y0()<.12+.23*ze){const f0=new at(qt.x*.47,-1,qt.z*.47).addScaledVector(new at(qt.z,0,-qt.x),M(y0,-.69,.69)).normalize(),w0=ut.clone().addScaledVector(f0,M(y0,.068,.139));bt(ut,w0,.0033,.0012);for(let D0=0;D0<6;D0++){const X0=ut.clone().lerp(w0,(D0+1)/6),co=f0.clone().applyAxisAngle(qt,(D0%2?1:-1)*M(y0,.24,1.36)),Jo=co.clone().cross(qt).normalize().applyAxisAngle(co,M(y0,-.67,.67)),sa=Math.min(M(y0,.042,.086),(X0.y-.478)*.88);K0.makeBasis(Jo,co,Jo.clone().cross(co)).scale(J0.set(sa*M(y0,.84,1.18),sa,sa)).setPosition(X0),Ts.add(K0,$o(X0,!1,y0(),!0).multiplyScalar(G?.78*Y(X0.y):.78))}}if(!q&&ut.y>1.09&&qt.y>.26&&$()<.008){const f0=ut.clone().addScaledVector(qt,.065),w0=Math.atan2(qt.x,qt.z),D0=new at(Math.cos(w0),0,-Math.sin(w0)),X0=ut.clone().lerp(f0,.48).addScaledVector(D0,.009);bt(ut,X0,.005,.004),bt(X0,f0,.004,.003);for(const co of[-1,1]){const Jo=X0.clone().addScaledVector(D0,.023*co).addScaledVector(qt,.011);bt(X0,Jo,.0027,.0014),Me(xl,Jo.x,Jo.y,Jo.z,1.29,w0+co*1.24,.18*co,.043,new me(.092,.137,.046))}ud(f0,M($,.48,1.37),w0,M($,.044,.062))}}}}{const q=c0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,nt,et)=>[...xe(ke,...pt(q,lt,-nt)),ht,et],Z=Ft([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Xt(31673169),Y=Xt(31673170),ot=(lt,ht,nt)=>T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.48,P),$=Z.getPoint(.25),U=Ft([[...xe(ke,$.x,$.z),$.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Xt(31672207),X=Xt(3167391);for(const[lt,ht]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const nt=Ft([[...xe(ke,lt.x,lt.z),lt.y,.019],...ht.map(([et,O,tt],it)=>L(et,O,tt,.016-.003*it))]);for(let et=0;et<13;et++){const O=nt.getPoint((et+.6)/13),[tt,it]=xe(q,O.x,O.z),[rt,ct]=pt(q,Math.max(1.31,tt+M(X,-.225,.17)),it-M(X,.01,.178)),dt=new at(rt,O.y+M(X,-.1,.236),ct);if(ot(O,dt,.005),!(et<3||X()<.23))for(let mt=0;mt<Math.ceil(23*_);mt++){const wt=O.clone().lerp(dt,M(X,.23,1));Me(f,wt.x,wt.y,wt.z,M(X,.55,2.6),mt*2.4+et,X()-.5,M(X,.056,.108),t0(X,1).multiplyScalar(M(X,.58,1.16)))}}}Ft([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...xe(ke,$.x,$.z),$.y,.027]]);for(const[lt,ht]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const nt=lt.y>2.4,et=Ft([[...xe(ke,lt.x,lt.z),lt.y,nt?.019:.008],...ht.map(([O,tt],it)=>L(O,tt,tt>3.3?.448:.312,.004+(nt?.014:.004)*(1-(it+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const tt=et.getPoint((O+1)/(2*ht.length)),[it,rt]=xe(q,tt.x,tt.z),[ct,dt]=pt(q,Math.min(4.47,Math.max(nt?1.27:3.58,it+(O%2?1:-1)*M(Q,.095,.273))),rt-M(Q,.043,.109)),mt=new at(ct,Math.min(4.02,tt.y+M(Q,-.084,.23)),dt);if(ot(tt,mt,nt?.006:.003),!nt)continue;const wt=Math.ceil(14*_);for(let bt=0;bt<wt;bt++){const Et=tt.clone().lerp(mt,(bt+.5)/wt);Me(i,Et.x,Et.y,Et.z,M(Q,.43,2.5),O+bt*2.4,Q()*6,M(Q,.054,.104),t0(Q,1).multiplyScalar(.73)),it<1.72&&bt>=wt-4&&Me(m,Et.x,Et.y,Et.z,Q()*6,bt*2.4,Q()*6,M(Q,.039,.064),Lo(Q).multiplyScalar(.68))}}}for(const[lt,ht,nt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const et=U.getPoint(lt),[O,tt]=xe(q,et.x,et.z),it=(ct,dt,mt)=>{const[wt,bt]=pt(q,O+ct,tt-mt);return new at(wt,Math.min(3.34,et.y+dt),bt)},rt=it(.66*ht,.45*nt,.044);ot(et,rt,.005);for(let ct=0;ct<6;ct++){const dt=it(ht+M(Q,-.11,.11),nt+M(Q,-.13,.09),M(Q,.05,.17));ot(rt,dt,.003);for(let mt=0;mt<Math.ceil(9*_);mt++){const wt=rt.clone().lerp(dt,Q());Me(h,wt.x,wt.y,wt.z,M(Q,.78,2.4),mt*2.4+ct,Q()*6.28,M(Q,.067,.106),t0(Q,1))}if(lt>.84)for(let mt=0;mt<5;mt++){const wt=dt.clone().lerp(rt,M(Q,0,.29));Me(m,wt.x,wt.y,wt.z,Q()*6,2.4*mt,Q()*6,M(Q,.041,.063),new me(.58,.038,.171).multiplyScalar(M(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=Z.getPoint(.46+.54*lt/22),[nt,et]=xe(q,ht.x,ht.z),O=(dt,mt,wt)=>{const[bt,Et]=pt(q,Math.min(4.24,nt+dt),et-wt);return new at(bt,Math.min(3.36,ht.y+mt),Et)},tt=lt%3===0?1:-1,it=nt>3.72?.21:.45,rt=O(tt*M(J,.04,.18),M(J,.055,.27),M(J,.025,.075));ot(ht,rt,.006);const ct=lt>7&&J()<.35;for(let dt=0;dt<4;dt++){const mt=O(tt*M(J,.13,it),M(J,nt>3?.15:-.14,.52),M(J,.045,.171));ot(rt,mt,.003);const wt=Math.ceil(10*_);for(let bt=0;bt<wt;bt++){const Et=rt.clone().lerp(mt,(bt+.72)/wt);Me(h,Et.x,Et.y,Et.z,M(Y,.45,2.57),bt*2.4+lt,Y()*6.28,M(Y,.064,.105),t0(Y,1)),ct&&bt>=wt-2&&Me(m,Et.x,Et.y,Et.z,Y()*6,bt*2.4,Y()*6,M(Y,.033,.054),Lo(Y))}}}}{const q=Xt(317029740),L=(nt,et,O)=>{const[tt,it]=pt(De,nt,et);return new at(tt,O,it)},Z=(nt,et,O)=>(T(nt.x,nt.y,nt.z,et.x,et.y,et.z,O,O*.57),et),J=(nt,et,O)=>{const tt=q()*Math.PI*2;for(let it=0;it<5;it++){const rt=O?new me(.145,.196,.057):new me(.04,.086,.041);Me(f,nt.x,nt.y,nt.z,M(q,.68,2.19),tt+it*2.4,M(q,-.68,.68),et*M(q,.67,1.19),rt.multiplyScalar(M(q,.68,1.43)))}},Y=(nt,et,O)=>{const tt=nt.clone().lerp(et,.58);tt.y+=.082,Z(nt,tt,.009),Z(tt,et,.006);for(let it=0;it<9;it++){const rt=it<4?nt.clone().lerp(tt,.19+.2*it):tt.clone().lerp(et,(it-4)*.25),ct=it*2.4+q(),dt=rt.clone().add(new at(O*Math.cos(ct),M(q,-.105,.146),O*Math.sin(ct)));if(Z(rt,dt,.003),J(dt,.125,it>6),J(dt.clone().lerp(rt,.52),.103,!1),it<3||q()<.2)continue;const mt=new me(M(q,.42,.78),.021,M(q,.3,.62));for(let wt=0;wt<Math.ceil(6*Math.sqrt(_));wt++){const bt=dt.clone().lerp(rt,M(q,0,.46));bt.x+=M(q,-.033,.033),bt.z+=M(q,-.032,.032),Me(m,bt.x,bt.y,bt.z,M(q,.33,2.66),wt*2.4,q()*6,M(q,.029,.055),mt.clone().multiplyScalar(M(q,.66,1.34)))}}},ot=L(-.152,-1.31,2.285),$=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[nt,et,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])Y(et<-1.69?U:ot,L(nt,et,O),.139);for(const[nt,et,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])Y($,L(nt,et,O),.115);Y(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let nt=0;nt<17;nt++){const et=2.4*nt,O=L(-.38,-1.79,.013),tt=Z(O,L(-.44-.173*Math.cos(et),-1.79+.27*Math.sin(et),M(q,.119,.314)),.007);J(tt,.112,!0),J(tt.clone().lerp(O,.36),.1,!1)}const Q=(nt,et,O,tt,it)=>{const rt=L(nt,et,O),ct=Z(rt,L(nt+.019,et-.035,O+.36*it),.023);for(let dt=0;dt<23;dt++){const mt=dt*2.4,wt=tt*M(q,.36,1),bt=L(nt+wt*Math.sin(mt),et+wt*Math.cos(mt),O+it*M(q,.45,1));Z(ct,bt,.006);for(let Et=0;Et<4;Et++)J(bt.clone().lerp(ct,.19*Et),.105,dt%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),Y(U,L(-.345,-2.351,2.139),.123),Y(U,L(-.426,-1.958,2.43),.154),Y($,L(.224,-.465,2.736),.099);const X=(nt,et,O)=>L(nt,et+R0(-nt),O),lt=Xt(3170175),ht=(nt,et,O)=>{const tt=nt.clone().lerp(et,.61);tt.y+=M(lt,.024,.079),Z(nt,tt,.009),Z(tt,et,.005);const it=Math.ceil(19*Math.sqrt(_));for(let rt=0;rt<it;rt++){const ct=tt.clone().lerp(et,lt()),dt=Math.min(ct.y-.51,M(lt,.043,.082)),mt=new me(.058,.078,.043).multiplyScalar(M(lt,.27,.94));Me(A0,ct.x,ct.y,ct.z,M(lt,1.37,2.66),O+M(lt,-1.25,1.25),lt()-.5,dt,mt)}};for(let nt=0;nt<9;nt++){const et=-.52-.371*nt,O=1.77+M(q,-.045,.045),tt=Z(X(et,O,.455),X(et+.05,O-.026,.637),M(q,.021,.038));for(let it=0;it<(nt===5?1:4);it++){const rt=X(et+M(lt,-.16,.1),M(lt,1.368,1.465),M(lt,.558,.686));ht(tt,rt,Math.atan2(-De.cx,-De.cz))}for(let it=0;it<5;it++){const rt=X(et+M(q,-.2,.2),O+M(q,-.22,.24),M(q,.73,.88));Z(tt,rt,.014),it%2===0&&J(rt,.078,!1)}}for(let nt=0;nt<5;nt++){const et=1.57+nt*.099,O=X(-3.55-.107*Math.sin(nt*.79),et,.45),tt=Z(O,X(-3.671,et+M(q,-.074,.074),M(q,.53,.608)),.028);for(let it=0;it<4;it++){const rt=Z(tt,X(M(q,-3.88,-3.61),et+M(q,-.122,.122),M(q,.69,.79)),.016);it%2&&J(rt,.084,!1);const ct=(nt+q())*Math.PI/5,dt=X(-3.6-.318*Math.sin(ct),1.775-.315*Math.cos(ct),M(q,.55,.68));Z(tt,dt,.007),nt!==2&&it%2&&ht(tt,dt,Math.atan2(-De.ax,-De.az));const mt=Math.ceil((nt===2?5:16)*Math.sqrt(_));for(let wt=0;wt<mt;wt++){const bt=dt.clone().lerp(tt,M(q,0,.56));Me(A0,bt.x,bt.y,bt.z,M(q,.32,2.46),wt*2.4,q()-.5,Math.min(M(q,.056,.09),bt.y-.51),t0(q,1).multiplyScalar(M(q,.37,.83)))}}}}for(const q of[wl,xl,I0,Ts])for(let L=0;L<q.mats.length;L++)A0.mats.push(q.mats[L]),A0.cols.push(q.cols[L]);s4({deckRow:[x0.x0+.6,Zl,x0.z1-.55],hedge:i,flower:u,cores:g,density:_,place:Me,trunk:T});const yl=new oo(Gc,t.fronds);{const q=Xt(22040816),L=(Y,ot,$,U,Q)=>{const X=Hs[10],lt=Ft([0,.43,1].map(ht=>{const[nt,et]=X.point(Y+Q*ht*ht,ot+.065*ht),[O,tt]=xe(ke,nt,et);return[O,tt,Po-.04+($+.04)*ht,.049-.022*ht]}),x);for(let ht=0;ht<102;ht++){const nt=ht/102,et=U*M(q,.74,1.05)*(.77+.23*Math.sin(nt*Math.PI)),O=new H0().makeRotationFromEuler(new Br(-nt*2.68+M(q,-.13,.09),2.4*ht+q()*.19,M(q,-.18,.18),"YXZ"));O.scale(new at(et*.082,et,et)),O.setPosition(lt.getPointAt(1-.18*nt/$));const tt=new me(.27,.32,.085).multiplyScalar(M(q,.71,1.26)*(1-.48*nt));yl.add(O,tt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const Z=Xt(22060625),J=Xt(22040813);for(const Y of[-1,1]){const ot=Te.filter(O=>O.side===Y).pop();if(!ot)continue;const{joint:$,node:U}=ot,Q=Y<0,X=(O,tt,it)=>(T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,it*.66),tt),lt=X($,U(-.08,4.03,.54),.021),ht=new at,nt=(O,tt,it)=>{let rt=O;for(const[ct,dt,mt]of tt){const wt=X(rt,U(ct,dt,mt),it);it*=.76;const bt=8+Math.floor(Z()*5);for(let Et=0;Et<bt;Et++){const Mt=rt.clone().lerp(wt,(Et+Z())/bt),vt=(Et%2?1:-1)*M(Z,.11,.26),Dt=Z()<.35,qt=dt+M(Z,-.17,.17),ut=M(Z,.61,.96),St=X(Mt,U(ct+vt*.42,Math.max(3.92,qt),ut),.005),zt=X(St,U(Ne.clamp(ct+vt,Q?-1.1:-.74,.65),Math.max(3.85,qt+(Dt?-.2:.13)),ut+M(Z,-.13,.14)),.003),Bt=Z()<(Q?.73:.49),Lt=Math.ceil(9*Math.sqrt(_));for(let Yt=0;Yt<Lt;Yt++){const le=(Yt+.83)/Lt;le<.5?ht.lerpVectors(Mt,St,le*2):ht.lerpVectors(St,zt,le*2-1);const ie=2.4*Yt+Et;for(const je of[ie,ie+Math.PI])Me(h,ht.x,ht.y,ht.z,M(J,.72,2.36),je,M(J,-.61,.61),M(J,.082,.138),t0(J,Yt<Lt/2?1:0));Bt&&Yt>=Lt-3&&Me(m,ht.x,ht.y,ht.z,J()*6,ie,J()*6,M(J,.054,.083),Lo(J))}}rt=wt}return rt},et=nt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=nt(et,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);nt(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),nt(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),nt(et,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),nt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else nt(et,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),nt(et,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),nt(et,[[-.08,4.54,.77],[.03,4.79,.68]],.009),nt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const Ml=[0,2,3,0,3,4,0,4,5,0,5,6],kl=q=>{const L=[];for(let Z=0;Z<8*q;Z+=8)L.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return L};s.add(Pe.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",G?2:0,B0));const md=b.reduce((q,L)=>q+L.getAttribute("position").count,0),Dc=b.reduce((q,L)=>q+(L.index??L.getAttribute("position")).count,0);{const q=Xt(22042206);for(const[L,Z]of ge){const J=L===-178.87?1:-1,Y=new fa(1,12,3,0,Math.PI*2,0,Math.PI/2),ot=Y.getAttribute("position");for(let $=0;$<ot.count;$++){const U=ot.getX($),Q=ot.getZ($),X=ot.getY($),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*J>0?.335:.224)*U*(1+lt),nt=(Q<0?.157:.216)*Q*(1-lt),et=.023*X*X-.005+.035*lt*(1-X);ot.setXYZ($,.919*ht+.395*nt,et,-.395*ht+.919*nt)}Y.computeVertexNormals(),Y.translate(L,0,Z),b.push(Y),T(L,-.012,Z,L+.018,.24,Z+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+M(q,-.18,.18),Q=$/17,X=.045+.061*Q,lt=new me(.16,.21,.071).lerp(new me(.58,.36,.18),Q);Go.set(L+X*Math.sin(U),.005,Z+X*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Oo.set(ht,U,M(q,-.42,.42),"YXZ"),J0.set(M(q,.32,.6),(.49-.35*Q)*M(q,.79,1.18),.24),J<0&&J0.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),p.add(K0.compose(Go,Qo.setFromEuler(Oo),J0),lt.multiplyScalar(M(q,.62,1.23)))}}}{const q=Xt(22452679),L=new at(Ec[0]-p1[0],0,Ec[1]-p1[1]).normalize(),Z=new at(-L.z,0,L.x),J=new at,Y=new at,ot=new at,$=Math.round(17*Math.sqrt(_));for(let U=0;U<$;U++)for(let Q=0;Q<$;Q++){const X=.656*((Q+M(q,.08,.92))/$-.5),lt=.67+.67*(U+M(q,.08,.92))/$,ht=.003+L0(X,lt);J.set(p1[0],lt,p1[1]).addScaledVector(Z,X).addScaledVector(L,ht);const nt=q()*Math.PI*2,et=t0(q,1).multiplyScalar(.75+.58*(lt-.67));for(let O=0;O<3;O++){const tt=nt+O*2.094;Y.copy(Z).multiplyScalar(Math.cos(tt)).addScaledVector(L,-M(q,.34,.97)),Y.y=Math.sin(tt)+.22,lt<.74&&(Y.y=Math.abs(Y.y)),Y.normalize(),ot.crossVectors(L,Y).normalize().applyAxisAngle(Y,M(q,-.54,.54));const it=M(q,.068,.107);K0.makeBasis(ot,Y,J0.crossVectors(ot,Y)).scale(J0.setScalar(it)).setPosition(J),i.add(K0,et.clone().multiplyScalar(M(q,.72,1.46)))}}}for(;ar.length<d.mats.length;)ar.push(++_c);d.geo.setAttribute("aSeed",new B2(Uint16Array.from(ar),1));const gd=[bl.build("patio-hibiscus-petals"),ir.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",G?20:0,Ml),...i.leafBatches("hedge-leaves",G?16:0,Ml),f.build("big-leaves"),...m.leafBatches("bougainvillea",G?20:0,kl(3)),...u.leafBatches("flowers",G?24:0,kl(5)),c.build("fan-palms"),l.build("feather-palms"),v.build("feathery-trees"),p.build("blades"),d.build("lawn-tufts"),y.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),yl.build("north-terrace-yuccas")];if(w.vertexCount){const q=new r0(w.build(),t.ironBlack);q.castShadow=!0,q.receiveShadow=!0,s.add(q)}for(const q of gd)q&&s.add(q);const oa=(q,L,Z)=>{if(!q.length)return;const Y=G&&(q===x||q===g||q===P||q===ta)?v4(q):void 0,ot=Js(q),$=new r0(ot,L);return Y&&w4($,Y),$.castShadow=!0,$.receiveShadow=!0,$.name=Z,s.add($),$};oa(x,t.bark,"trunks"),P.length&&oa(P,ec(new me(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ta.push(...Rt),oa(ta,ec(new me(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),oa(A,t.palmBark,"palm-trunks"),oa(E,t.foliageCore,"hedge-cores"),oa(g,t.foliageCore,"foliage-cores");const qc=oa(b,t.soilMound,"soil-mounds");return qc&&Dc&&Dc<qc.geometry.index.count&&x4(qc,md,Dc),{group:s,obstacles:j,emitters:I}}function Js(t){const o=[],e=[],n=[],r=[];for(const a of t){const h=(a.index,a),i=o.length/3,f=h.getAttribute("position"),m=h.getAttribute("normal"),u=h.getAttribute("uv");for(let c=0;c<f.count;c++)o.push(f.getX(c),f.getY(c),f.getZ(c)),m?e.push(m.getX(c),m.getY(c),m.getZ(c)):e.push(0,1,0),u?n.push(u.getX(c),u.getY(c)):n.push(0,0);if(h.index)for(let c=0;c<h.index.count;c++)r.push(h.index.getX(c)+i);else for(let c=0;c<f.count;c++)r.push(i+c);a.dispose()}const s=new uo;return s.setAttribute("position",new P0(o,3)),s.setAttribute("normal",new P0(e,3)),s.setAttribute("uv",new P0(n,2)),s.setIndex(o.length/3>65535?new N2(r,1):new V2(r,1)),s.computeBoundingSphere(),s}let Q0=[],Na=[];function _s(t,o,e,n,r=28){const s=new uc(t.map(([a,h])=>new W0(a,h)),r);return s.translate(o,e,n),s}function Ci(t,o,e=0){for(const n of hs)if(Mn(n,t,o).d<=n.hw+e)return!0;for(const n of Yo)if(ns(n,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function S4(){const t=[];for(const e of hs)for(const n of df(e,e.front))t.push([Ho(n)]);t.push([Ho(E0(ke,-2.6,ms+.01,-l0-.3,l0+.3))]);for(const{side:e,bays:n}of c1)for(const r of n)t.push([Ho(E0(ke,r-za/2-.04,r+za/2+.04,e*(l0+.25),e*(l0+Z1+.12)))]);t.push([Ho(E0(ke,eo.a0,eo.a1,-eo.hw,eo.hw))]),t.push([Ho(E0(ke,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([Ho(E0(po,-1,ls+1.05,-N0-.3,N0+.3))]),t.push([Ho([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of ic)t.push([Ho(e)]);t.push([Ho(il)]),t.push([Ho(E0(sr,-.4,4.55,-.6,.6))]),t.push([Ho(E0(to,-1.2,is+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Ho(o)]),t}function Ho(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function S2(t,o,e){for(const n of t){if(!V0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)V0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,n,r,s,a,h)=>{const i=(e+n)/2,f=(r+s)/2,m=t.p[0]+t.d[0]*i+t.n[0]*f,u=t.p[1]+t.d[1]*i+t.n[1]*f;o.obox(m,u,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,h)}}function P4(t){const o=mo.roofFixtures.find(c=>c.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),h=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,h+.14);const i=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],f=(c,l)=>new at(e+s*c+a*l,h+.3,n-a*c+s*l),m=18;for(const c of[-.48,.48]){const l=f(c,0),p=_s(i,l.x,h,l.z,m),{position:v,normal:d,uv:g}=p.attributes,b=t.painted.vertexCount;for(let S=0;S<v.count;S++)t.painted.vertex([v.getX(S),v.getY(S),v.getZ(S)],[d.getX(S),d.getY(S),d.getZ(S)],g.getX(S),g.getY(S));const y=p.index;for(let S=0;S<y.count;S+=3)t.painted.tri(b+y.getX(S),b+y.getX(S+1),b+y.getX(S+2));p.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const w=Array.from({length:m},(x,P)=>{const A=2*Math.PI*P/m;return[l.x+S*Math.sin(A),l.z+S*Math.cos(A)]});t.painted.horizontal(w,h+k,z)}}const u=[f(-.48,.41),f(-.48,.5),f(.48,.5),f(.48,.41)];for(const c of u.slice(1,3))Q0.push(new fa(.025,8,6).translate(c.x,c.y,c.z));for(let c=1;c<u.length;c++)Q0.push(new kn(new $2(u[c-1],u[c]),1,.022,8,!1))}function A4(t,o,e,n,r,s){const a=(l,p)=>[o.p[0]+o.d[0]*l+o.n[0]*p,o.p[1]+o.d[1]*l+o.n[1]*p],h=a(e,.02),i=a(n,.02),f=a(n,s),m=a(e,s),u=r-s*.38;t.awning.quad([h[0],r,h[1]],[m[0],u,m[1]],[f[0],u,f[1]],[i[0],r,i[1]]),t.awning.quad([m[0],u,m[1]],[m[0],u-.2,m[1]],[f[0],u-.2,f[1]],[f[0],u,f[1]]);const c=qo(o);for(const l of[e+.05,n-.05])c(t.ironB,l-.01,l+.01,0,s,u-.02,u)}function I4(t,o,e,n,r){const s=qo(o),a=r/2;gs(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const p of[e-a+.1,e,e+a-.1])s(t.timberDark,p-.05,p+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let p=e-a+.04;p<=e+a-.03;p+=.12)s(t.ironB,p-.009,p+.009,.9,.92,n,n+.95);for(const p of[-1,1]){s(t.timber,e+p*a-.035,e+p*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)s(t.ironB,e+p*a-.009,e+p*a+.009,v-.009,v+.009,n,n+.95)}if(Ic(o))return;const h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],i=n+2.55,f=h(e-a-.15,0),m=h(e+a+.15,0),u=h(e+a+.15,1.15),c=h(e-a-.15,1.15),l=Math.hypot(1.15,.42);t.roof.quadUV([c[0],i-.42,c[1]],[u[0],i-.42,u[1]],[m[0],i,m[1]],[f[0],i,f[1]],[0,0],[r+.3,0],[r+.3,l],[0,l]),t.soffit.quad([f[0],i-.05,f[1]],[m[0],i-.05,m[1]],[u[0],i-.46,u[1]],[c[0],i-.46,c[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,i-.5,i-.42);for(const p of[-1,1])s(t.timberDark,e+p*(a+.05)-.05,e+p*(a+.05)+.05,0,1.05,i-.5,i-.42),s(t.timberDark,e+p*(a+.05)-.04,e+p*(a+.05)+.04,0,.08,i-1.1,i-.42)}function _4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Q1(t);return e.colorSpace=tl,e.anisotropy=4,Ue({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function gi(t,o,e,n,r=t.pane){const s=n-.51,[a,h]=pt(o,e,0);for(const i of[-.077,.077])for(const f of[-.077,.077])a0(t.ironB,o,e+i-.006,e+i+.006,f-.006,f+.006,s,s+.245);if(o===ke){Q0.push(_s([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,h));for(const[u,c]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new mn(c,.004,6,24).rotateX(Math.PI/2).translate(a,s+u,h));const i=E0(o,e-.074,e+.074,-.074,.074);for(let u=0;u<i.length;u++){const[c,l]=i[u],[p,v]=i[(u+1)%i.length];r.quad([c,s,l],[p,s,v],[p,s+.244,v],[c,s+.244,l])}t.ironB.horizontal(E0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let f=E0(o,e-.09,e+.09,-.09,.09),m=s-.012;for(const[u,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const l=E0(o,e-u,e+u,-u,u);for(let p=0;p<4;++p){const v=(p+1)%4;t.ironB.quad([f[p][0],m,f[p][1]],[f[v][0],m,f[v][1]],[l[v][0],s-c,l[v][1]],[l[p][0],s-c,l[p][1]])}f=l,m=s-c}t.ironB.horizontal(f,m,!1)}else a0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);a0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),Q0.push(_s([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,h)),o===ke?Q0.push(_s([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,h)):Q0.push(_s([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,h))}function P2(t,o,e,n,r,s,a,h){const i=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],f=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,u=f+i[0]*(n/2),c=m+i[1]*(n/2),l=[i[0]*h,i[1]*h];t.timber.obox(u,c,l[0],l[1],n,.035,r,r+.06),t.timber.obox(u,c,l[0],l[1],n,.035,s-.06,s);for(const p of[-1,1])t.timber.obox(u+i[0]*p*(n/2-.025),c+i[1]*p*(n/2-.025),l[0],l[1],.05,.035,r,s);for(let p=r+.08;p<s-.08;p+=.055)t.timber.obox(u,c,l[0],l[1],n-.08,.026,p,p+.035)}function Ao(t,o,e,n,r,s,a,h=t.timber){o(h,e,e+.05,a,a+.035,r,s),o(h,n-.05,n,a,a+.035,r,s),o(h,e,n,a,a+.035,r,r+.06),o(h,e,n,a,a+.035,s-.06,s);for(let f=r+.08;f<s-.08;f+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,f,f+.035)}function hc(t,o,e,n,r,s,a,h=!1){const i=n/2+.06,f=.016,m=h?-.005:.01;for(let u=e-i+.05;u<=e+i-.04;u+=.105)o(t.ironG,u-f/2,u+f/2,a-f,a,r-.02,s+.02);for(const u of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-i,e+i,a-f*1.4,a+.004,u-.012,u+.012),o(t.ironG,e-i-.01,e-i+.01,m,a,u-.01,u+.01),o(t.ironG,e+i-.01,e+i+.01,m,a,u-.01,u+.01);if(h)for(const u of[e-i,e+i])o(t.ironG,u-.008,u+.008,a-f,a,r-.02,s+.02);else for(let u=r+.2;u<s-.1;u+=.3)o(t.ironG,e-i-.008,e-i+.008,.02,a,u-.008,u+.008),o(t.ironG,e+i-.008,e+i+.008,.02,a,u-.008,u+.008);o(t.painted,e-i-.08,e+i+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-i-.04,e+i+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-i-.05,e+i+.05,0,a+.05,r-.1,r-.03)}function gs(t,o,e,n,r,s){const a=n/2,h=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,h,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,h,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,h,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,h-.02,r-.11,r-.06)}function E4(t,o,e,n,r){const s=n/2,a=2.12,h=r()<.7?t.timber:t.timberDark;o(h,e-s,e+s,-.04,0,0,a);const i=n>1.15?2:1,f=n/i;for(let m=0;m<i;m++){const u=e-s+m*f;for(let c=0;c<3;c++){const l=.18+c*.64;o(h,u+.09,u+f-.09,0,.022,l,l+.52)}o(t.ironB,u+f*(m===0?.85:.15)-.015,u+f*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function Yh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Fi(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Xh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function G4(t,o,e){const n=qo(o),r=(l,p,v=0)=>[o.p[0]+l*o.d[0]+v*o.n[0],p,o.p[1]+l*o.d[1]+v*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,h=.1,i=-.17,f=e?.84:.76,m=e?.11:.98,u=m+f+(e?.3:.18),c=(l,p,v,d=v,g=o.H)=>{t.stucco.quadUV(r(p,d),r(l,v),r(l,g),r(p,g),[o.len-p,d],[o.len-l,v],[o.len-l,g],[o.len-p,g])};c(0,o.len,-.02,-.02,s),c(0,m,s),c(m+f,u,s),c(u+f,o.len,s);for(const l of[m,u]){const p=l+f;t.stucco.quad(r(l,s,i),r(l,s),r(l,a),r(l,a,i)),t.stucco.quad(r(p,s),r(p,s,i),r(p,a,i),r(p,a)),n(t.painted,l,p,i,.018,s-.036,s),t.painted.quad(r(l,s-.036),r(l,s-.036,.018),r(p,s-.036,.018),r(p,s-.036));const v=y=>a+4*h*y*(1-y);for(let y=0;y<12;y++){const S=l+f*y/12,k=l+f*(y+1)/12,z=v(y/12),w=v((y+1)/12);c(S,k,z,w),t.stucco.quad(r(S,z,i),r(S,z),r(k,w),r(k,w,i)),t.timberDark.quad(r(k,a-.04,i),r(S,a-.04,i),r(S,z,i),r(k,w,i))}t.glass.quad(r(p,s,i),r(l,s,i),r(l,a-.04,i),r(p,a-.04,i)),n(t.timberDark,l,p,i,-.08,a-.055,a-.024),t.timberDark.quad(r(l,a-.055,i),r(l,a-.055,-.08),r(p,a-.055,-.08),r(p,a-.055,i));for(const y of[l,p-.032])n(t.timberDark,y,y+.032,i,-.08,s,a-.055);const d=e?.385:.345,g=s+.014,b=a-.059;for(const y of[!1,!0]){const S=!e&&y&&l===m?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),w=y?p-.033-d*k:l+.033,x=-.073+d*z,P=(D,W,C)=>r(w+D*k+C*z,W,x-D*z+C*k),[A,,E]=P(0,0,0),j=qo({p:[A,E],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=y?p-.033:l+.033;for(const D of[g+.12,b-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,D,D+.05);const _=.036,G=(D,W,C,N)=>{j(t.timber,D,W,-.019,.019,C,N),t.timber.quad(P(D,C,-.019),P(D,C,.019),P(W,C,.019),P(W,C,-.019))};G(0,_,g,b),G(d-_,d,g,b);const T=(g+b)/2,R=e?21:11;for(const[D,W]of[[g,g+.05],[T-.03,T+.03],[b-.05,b]])G(_,d-_,D,W);for(const D of[g+.05,T+.03])for(let W=0;W<R;W++){const C=D+.003+W*(e?.0425:.041),N=_,V=d-_;t.timber.quad(P(V,C,.015),P(N,C,.015),P(N,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(N,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(N,C+.026,-.014)),t.timberDark.quad(P(N,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(N,C+.032,-.014))}}}}function T4(t,o){const e=qo(o),n=(b,y,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],y,o.p[1]+b*o.d[1]+S*o.n[1]],r=(b,y,S,k,z,w,x)=>{e(b,y,S,k,z,w,x),b.quad(n(y,w,k),n(y,w,z),n(S,w,z),n(S,w,k))},s=2.96,a=5.16,h=o.len-.095,i=b=>o.len-.126*b,f=(b,y,S)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(i(.945),_,.945),n(0,_,.945)],[z,w,x,P]=k(y),[A,E,j,I]=k(S);b.quad(z,P,x,w),b.quad(A,E,j,I),b.quad(x,P,I,j),b.quad(P,z,A,I),b.quad(w,x,j,E)};f(t.painted,s-.17,s-.025),f(t.terra,s-.025,s),r(t.timberDark,0,h,.77,.895,a,a+.105),r(t.painted,0,h,.79,.946,a+.105,a+.21),r(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[y,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-S,b+S,.763,.895,a+y,a+Math.min(0,y+.025))}const u=(b,y)=>{r(t.timber,b,y,.803,.863,s+.845,s+.89),r(t.timber,b,y,.807,.859,s+.055,s+.09);const S=Math.ceil((y-b)/.115);for(let k=1;k<S;k++){const z=b+(y-b)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let c=0;for(const b of m)u(c,b-.05),c=b+.05;u(c,h);const l=.99,p=o.H-.09,v=a+.21,d=b=>n(b*o.len/i(l),p-.085,0),g=b=>n(b,v-.085,l);t.soffit.quad(d(0),g(0),g(i(l)),d(i(l)));for(let b=0;b<17;b++){const y=i(l)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(b+k/6)*y,w=(b+(k+1)/6)*y,x=S(k),P=S(k+1),A=n(z*o.len/i(l),p+x,0),E=n(w*o.len/i(l),p+P,0),j=n(w,v+P,l),I=n(z,v+x,l);t.eaveClay.quad(A,E,j,I);const _=n(z,v+x-.032,l),G=n(w,v+P-.032,l);t.eaveClay.quad(G,_,I,j),t.painted.quad(g(w),g(z),_,G),!b&&!k&&t.painted.quad(g(z),d(z),A,I),b===16&&k===5&&t.painted.quad(d(w),g(w),j,E)}}}function j4(t,o,e){const n=qo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,h=sh.some(({facade:f})=>[o.p,o.q].every(([m,u])=>f.some(([c,l])=>Math.hypot(m-c,u-l)<.001))),i=o.H>4.5;for(let f=0;f<s;f++){const m=a*(f+.5),u=e(),c=u<.62&&e()<.55;if(!h&&u<.62?(gs(t,n,m,.8,1,2),c?(Ao(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),Ao(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),Ao(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&u<.8&&(gs(t,n,m,.5,1.45,1.95),hc(t,n,m,.5,1.45,1.95,.1)),i&&e()<.85){const l=e()<.5;Xh(o.p,o.q)||(gs(t,n,m,.8,3.55,4.75),l?(Ao(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),Ao(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(Ao(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),Ao(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Yh(t,n,m+.9,.3)}r>3&&e()<.6&&Fi(t,n,r-.25,o.H)}function D4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function q4(t,o,e,n){gs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function W4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,h=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:h,hanging:!1})}function L4(t,o,e,n,r,s){const{at:a,y:h}=Tr.lamp,i=h-.12,f=h+.27,m=qo(o),u=(w,x,P)=>[o.p[0]+o.d[0]*(a+w)+o.n[0]*x,P,o.p[1]+o.d[1]*(a+w)+o.n[1]*x],[c,,l]=u(0,s,i);m(t.ironB,a-.05,a+.05,0,.025,i-.32,i-.035),m(t.ironB,a-.014,a+.014,.022,s+.012,i-.109,i-.085);const p=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([w,x])=>new at(...u(0,w,i+x)));Q0.push(new kn(new Ws(p),24,.011,6,!1)),Q0.push(_s([[.016,0],[.025,.015],[.025,.057],[.044,.079]],c,i-.104,l));const v=new Ye,d=(w,x)=>[u(-w,s-w,x),u(w,s-w,x),u(w,s+w,x),u(-w,s+w,x)],g=d(.079,i),b=d(.142,f),y=d(.167,f+.03),S=d(.063,f+.164);for(let w=0;w<4;w++){const x=(w+1)%4;v.quad(g[w],g[x],b[x],b[w]),t.ironB.quad(y[w],y[x],S[x],S[w]);const P=new $2(new at(...g[w]),new at(...b[w]));Q0.push(new kn(P,1,.012,6,!1))}for(const[w,x,P]of[[.092,i-.026,i],[.17,f,f+.03],[.066,f+.164,f+.195]])m(t.ironB,a-w,a+w,s-w,s+w,x,P);Q0.push(_s([[.035,0],[.034,.01],[.013,.026],[0,.04]],c,f+.195,l));const k=new r0(v.build(),Ue({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new r0(_s([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],c,i,l,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:c,y:i+.11,z:l,hanging:!1})}const R4=p3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ni({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function C4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Zh(t,o,e,n){const r=(s,a)=>new at(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),h=new Ws([r(0,-.094),a,r(0,.094)]);Q0.push(new kn(h,2,.008,6,!1))}}function F4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function N4(t,o,e){const n=Po,r=n+2.035,s=.6,a=.495,h=.58,i=(u,c,l)=>[o.p[0]+u*o.d[0]+c*o.n[0],l,o.p[1]+u*o.d[1]+c*o.n[1]],f=(u,c,l,p,v)=>t.painted.quad(i(u,l,v),i(u,p,v),i(c,p,v),i(c,l,v)),m=t.timberDark.seed;for(const u of[.4,2.3]){const c=Math.min(Math.max(u,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,c-a,c+a,-.006,.028,n,r),t.timberDark.seed=10;for(const p of[-1,1]){const v=c+p*a*.5;Ao(t,e,v-a*.5+.004,v+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,n+.87,n+.928);const d=c+p*(a+h)*.5;e(t.painted,d-.0425,d+.0425,-.006,.11,n,r+.075)}e(t.painted,c-h,c+h,-.006,.132,n,n+.025);const l=p=>r-.105*((p-c)/a)**2;for(let p=0;p<16;p++){const v=c-a+p*a/8,d=v+a/8,g=l(v),b=l(d);t.painted.quad(i(d,.11,b),i(v,.11,g),i(v,.11,r+.075),i(d,.11,r+.075)),t.painted.quad(i(d,.11,b),i(d,0,b),i(v,0,g),i(v,.11,g))}e(t.painted,c-h,c+h,-.006,.145,r+.075,r+.115),f(c-h,c+h,.11,.145,r+.075)}t.timberDark.seed=m}const Vi=bn.find(t=>t.id==="6165501UF1366N_part5").ring,Cr=Vi.slice(38,42),ga=bn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),dc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function V4(t){for(let o=32;o<=36;o++)if(dc(t.p,Vi[o])&&dc(t.q,Vi[o+1]))return!0;return!1}const Kh=3.26;function B4(t,o){const e=Kh,n=e+.14,r=(d,g)=>{const b=Math.hypot(g[0]-d[0],g[1]-d[1]),y=[(g[0]-d[0])/b,(g[1]-d[1])/b],S=[y[1],-y[0]];return{p:d,q:g,d:y,n:S,len:b,H:o,kind:"pool"}},[s,a,h,i]=Cr;for(const d of[r(s,a),r(a,h),r(h,i)])t.stucco.quad([d.q[0],e,d.q[1]],[d.p[0],e,d.p[1]],[d.p[0],o,d.p[1]],[d.q[0],o,d.q[1]]),Bi(t,d);const f=r(a,h),m=qo(f),u=(d,g)=>[a[0]+d*f.d[0]+g*f.n[0],a[1]+d*f.d[1]+g*f.n[1]],c=(d,g,b)=>{const[y,S]=u(d,g);return[y,b,S]},l=(d,g,b,y,S,k)=>d.quad(c(g,y,k),c(g,S,k),c(b,S,k),c(b,y,k)),p=[s,a,h,i,u(4.18,1.94),u(.045,1.94)];t.painted.horizontal(p,e,!1),t.terra.horizontal(p,n);for(let d=3;d<p.length;d++){const[g,b]=p[d],[y,S]=p[(d+1)%p.length];t.painted.quad([g,e,b],[y,e,S],[y,n,S],[g,n,b])}const v=(d,g,b,y,S)=>{const k=(A,E,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,G])=>[d.p[0]+_*d.d[0]+G*d.n[0],E,d.p[1]+_*d.d[1]+G*d.n[1]]),z=k(g,e-.72,y+.021,y+.067),w=k(b,e,S-.021,S),x=t.timberDark,P=k(g,e-.774,y,y+.067);qo(d)(x,g-.036,g+.036,y,y+.067,e-.774,e-.72),x.quad(P[0],P[3],P[2],P[1]),x.quad(z[0],z[3],z[2],z[1]),x.quad(w[0],w[1],w[2],w[3]);for(let A=0;A<4;A++){const E=(A+1)%4;x.quad(z[A],z[E],w[E],w[A])}};v(r(ga[1],ga[2]),.0625,.306,.11,.173),v(r(ga[2],ga[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),l(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const d of[1,2.8]){const g=n+2.04;m(t.timberDark,d-.47,d+.47,-.003,.027,n,g);for(const b of[-1,1]){const y=d+.235*b;Ao(t,m,y-.231,y+.231,n+.015,g-.012,.026,t.timberDark),m(t.timberDark,y-.23,y+.23,.059,.072,n+.86,n+.919);const S=d+b*.5;m(t.painted,S-.03,S+.03,0,.081,n,g+.06)}m(t.painted,d-.47,d+.47,0,.081,g,g+.06),l(t.painted,d-.47,d+.47,.027,.081,g)}Jh(t,f,n,1.82,.18,[.3,2,3.81])}function Jh(t,o,e,n,r,s){const a=qo(o),h=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],i=(S,k,z,w,x,P)=>S.quad(h(k,w,P),h(k,x,P),h(z,x,P),h(z,w,P)),f=e+2.08,m=e+2.7,u=e+2.22,c=n+.24,l=S=>m+(u-m)*S/c,p=e+.055,v=e+.83;for(const S of s)a(t.timberDark,S-.053,S+.053,n-.053,n+.053,e,f);const d=(S,k,z,w)=>{for(const x of[p,v])a(t.timberDark,S,k,z,w,x,x+.053),i(t.timberDark,S,k,z,w,x);for(let x=1;x<=9;x++){const P=w-z>k-S?(S+k)/2:S+(k-S)*x/10,A=w-z>k-S?z+(w-z)*x/10:(z+w)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,p+.053,v)}};for(let S=1;S<s.length;S++)d(s[S-1]+.053,s[S]-.053,n-.032,n+.032);for(const S of[s[0],s[2]])d(S-.032,S+.032,0,n-.053);const g=r+18*.21,b=S=>l(S)-.08,y=(S,k,z,w,x,P,A)=>{const E=[[k,w],[z,w],[z,x],[k,x]],j=E.map(([G,T])=>h(G,T,P(T))),I=E.map(([G,T])=>h(G,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let G=0;G<4;G++){const T=(G+1)%4;_.quad(I[G],I[T],j[T],j[G])}};y(t.roof,r,g,0,c,l,b),y(t.timberDark,r,g,n-.07,n+.07,b,()=>f);for(let S=0;S<7;S++){const k=s[0]+(s[2]-s[0])*S/6,z=w=>b(w)-.082;y(t.timber,k-.043,k+.043,0,n-.07,b,z),y(t.timber,k-.043,k+.043,n+.07,c-.018,b,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=c+.096+.008*Math.sin(4.1*S),w=(x,P,A=0)=>{const E=Math.PI*x/8;return h(k-(.098-A)*Math.cos(E),P,l(P)-.012+(.089-A)*Math.sin(E))};for(let x=0;x<8;x++){const P=w(x,z),A=w(x+1,z),E=w(x,z,.021),j=w(x+1,z,.021),I=c-.25;t.eaveClay.quad(w(x,I),w(x+1,I),A,P),t.eaveClay.quad(E,j,w(x+1,I,.021),w(x,I,.021)),t.eaveClay.quad(P,A,j,E),t.eaveClay.quad(w(x,I,.021),w(x+1,I,.021),w(x+1,I),w(x,I))}for(const x of[0,8]){const P=w(x,z),A=w(x,z,.021),E=w(x,c),j=w(x,c,.021);x===0?t.eaveClay.quad(E,P,A,j):t.eaveClay.quad(j,A,P,E)}}}function vi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function $4(t,o){const e=qo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const h=(i,f)=>[o.p[0]+i*o.d[0]+f*o.n[0],n-.15,o.p[1]+i*o.d[1]+f*o.n[1]];t.painted.quad(h(s,0),h(s,r),h(a,r),h(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const i of[o.len/2-1.16,o.len/2,o.len/2+1.16]){gs(t,e,i,.79,n,n+2.05);for(const f of[-1,1]){const m=i+f*.39;e(t.timberDark,m-.032,m+.032,0,.089,n,n+2.06)}e(t.timberDark,i-.02,i+.02,.025,.083,n,n+2.03),e(t.timberDark,i-.38,i+.38,.025,.083,n+.94,n+.98)}Jh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Ic(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function U4(t,o,e,n){const r=Po,s=2.91,a=.715,h=.935,i=(c,l,p)=>[o.p[0]+o.d[0]*(n+c)+o.n[0]*l,p,o.p[1]+o.d[1]*(n+c)+o.n[1]*l],f=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let c=0;c<4;c++){const l=n-a+c*a/2;Ao(t,e,l+.004,l+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,l+.004,l+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=f;for(const c of[-1,1]){const l=n+c*a,p=n+c*h;e(t.painted,Math.min(l,p),Math.max(l,p),-.006,.345,r,3)}const m=c=>s-.1*(c/a)**2;for(let c=0;c<16;c++){const l=a*(c/8-1),p=a*((c+1)/8-1),v=m(l),d=m(p);t.painted.quad(i(p,.345,d),i(l,.345,v),i(l,.345,3),i(p,.345,3)),t.painted.quad(i(p,.345,d),i(p,0,d),i(l,0,v),i(l,.345,v))}const u=(c,l,p,v)=>{e(t.painted,n-c,n+c,0,l,p,v),t.painted.quad(i(-c,0,p),i(-c,l,p),i(c,l,p),i(c,0,p))};u(1.04,.915,3,3.105),u(1.165,1.018,3.105,3.18)}function O4(t,o,e,n){if(!Ic(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const c of[-1,1]){const l=n+c*.212;Ao(t,e,l-.206,l+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,l-.204,l+.204,.071,.081,r+1.29,r+1.35)}const a=(c,l,p)=>[o.p[0]+o.d[0]*(n+c)+o.n[0]*p,l,o.p[1]+o.d[1]*(n+c)+o.n[1]*p],h=c=>s-.092*(c/.425)**2;for(let c=0;c<13;c++){const l=.85*(c/13-.5),p=.85*((c+1)/13-.5),v=h(l),d=h(p);t.painted.quad(a(p,d,.17),a(l,v,.17),a(l,s,.17),a(p,s,.17)),t.painted.quad(a(p,d,.17),a(p,d,0),a(l,v,0),a(l,v,.17))}const i=(c,l,p,v)=>{e(t.painted,n-c,n+c,0,l,p,v),t.painted.quad(a(-c,p,0),a(-c,p,l),a(c,p,l),a(c,p,0))};i(.61,.25,s+.17,s+.228),i(.533,.182,s+.228,s+.352),i(.688,.32,s+.352,s+.422);const f=(c,l,p)=>[a(-c,p,0),a(c,p,0),a(c,p,l),a(-c,p,l)],m=f(.56,.226,s+.422),u=f(.406,.136,s+.623);for(let c=1;c<4;c++){const l=(c+1)%4;t.painted.quad(m[c],m[l],u[l],u[c])}t.painted.quad(u[0],u[1],u[2],u[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let c=1;c<=13;c+=2)Zh(o,n-.91+c*.12,3.755,.91)}function H4(t,o){const e=mo.awnings.find(c=>c.id==="np-awning-blue-stripes"),n=qo(o),r=o.len/2,s=o.len*75/328,a=(c,l,p)=>[o.p[0]+o.d[0]*c+o.n[0]*l,p,o.p[1]+o.d[1]*c+o.n[1]*l],h=Po,i=h+e.height+e.drop,f=i+.17,m=Math.min(o.H-.35,5.54);for(const[c,l]of[[h,i-.44],[f,m]]){n(t.timberDark,r-s,r+s,-.01,.024,c,l+.105);for(let b=0;b<4;b++){const y=r-s+b*s/2;Ao(t,n,y+.005,y+s/2-.005,c,l,.022)}for(const b of[-1,1]){const y=r+b*(s+.105);n(t.painted,y-.105,y+.105,-.01,.155,c,l+.12)}const p=s+.21,v=b=>l+.095*(1-((b-r)/p)**2),d=c===f?.32:.21,g=c===f?.224:.2;for(let b=0;b<16;b++){const y=r-p+b*p/8,S=y+p/8,k=v(y),z=v(S),w=t.painted;w.quad(a(S,.16,z),a(y,.16,k),a(y,.16,k+.15),a(S,.16,z+.15)),w.quad(a(S,.16,z),a(S,0,z),a(y,0,k),a(y,.16,k)),w.quad(a(S,d,z+.15),a(y,d,k+.15),a(y,d,k+g),a(S,d,z+g)),w.quad(a(S,d,z+g),a(y,d,k+g),a(y,0,k+g),a(S,0,z+g)),w.quad(a(S,d,z+.15),a(S,.16,z+.15),a(y,.16,k+.15),a(y,d,k+.15))}for(const b of[-1,1]){const y=r+b*p;if(c===f){const S=(k,z,w)=>{const[x,P]=b>0?[0,k]:[k,0];t.painted.quad(a(y,x,z),a(y,P,z),a(y,P,w),a(y,x,w))};S(.16,l,l+.15),S(d,l+.15,l+g)}else n(t.painted,y-.006,y+.006,0,.21,l,l+.2)}}const u=(c,l,p,v,d,g,b)=>{n(c,l-p,l+p,v,d,g,b),c.quad(a(l-p,v,g),a(l-p,d,g),a(l+p,d,g),a(l+p,v,g))};for(const c of[-1,1]){const l=r+c*(s+.105),p=h+1.69;u(t.painted,l,.045,.15,.182,p-.02,p+.22),u(t.painted,l,.017,.18,.3,p+.18,p+.21),u(t.painted,l,.018,.271,.303,p+.14,p+.19),u(t.painted,l,.087,.202,.372,p+.112,p+.15),u(t.pane,l,.062,.225,.349,p-.107,p+.112);for(const v of[-1,1])for(const d of[-1,1]){const g=.287+d*.063;u(t.painted,l+v*.063,.009,g-.009,g+.009,p-.107,p+.112)}u(t.painted,l,.078,.21,.364,p-.14,p-.107),u(t.painted,l,.024,.263,.311,p-.19,p-.14)}u(t.painted,r,s+.26,-.01,.275,f-.1,f);for(const c of[f+.06,f+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,c,c+.026);for(const l of[-1,1]){const p=r+l*(s+.07);n(t.ironB,p-.012,p+.012,.14,.24,c,c+.026)}}for(let c=-8;c<=8;c++){const l=r+c*s/8;n(t.ironB,l-.009,l+.009,.219,.237,f,f+.78),c%2===0&&Math.abs(c)<8&&Zh(o,l,f+.39,.228)}}function Y4(t){const o=mo.arches.find(S=>S.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),h=a/2,i=o.depth/2,f=(r-e)/a,m=(s-n)/a,u=(h*h+o.rise*o.rise)/(2*o.rise),c=S=>o.height+o.rise-u+Math.sqrt(u*u-S*S),l=(f*(-184.11-r)+m*(4.2-s))/(-m*(-184.11-r)+f*(4.2-s)),p=S=>Math.max(-i,(S-h+.002)/l),v=(S,k,z)=>[e+f*(S+h)-m*k,z,n+m*(S+h)+f*k],d=t.painted,g=S=>[v(S,p(S),c(S)),v(S,i,c(S)),v(S,i,c(S)-.04),v(S,p(S),c(S)-.04)],b=Array.from({length:33},(S,k)=>a*k/32-h);b.push(h-.002-i*l),b.sort((S,k)=>S-k);let y=g(-h);d.quad(y[3],y[2],y[1],y[0]);for(const S of b.slice(1)){const k=g(S);for(let z=0;z<4;z++){const w=(z+1)%4;d.quad(y[z],y[w],k[w],k[z])}y=k}d.quad(y[0],y[1],y[2],y[3]);for(const S of[-1,1]){const k=S*(h-.05),z=.037,w=[[-z,-z],[-z,z],[z,z],[z,-z]],x=w.map(([A,E])=>v(k+A,E,-.03)),P=w.map(([A,E])=>v(k+A,E,c(k+A)-.035));for(let A=0;A<4;A++){const E=(A+1)%4;d.quad(x[A],x[E],P[E],P[A])}d.quad(P[0],P[1],P[2],P[3])}}function wi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(b=>b.id===n),[s,a]=r.wall,h=Math.hypot(a[0]-s[0],a[1]-s[1]),i=[(a[0]-s[0])/h,(a[1]-s[1])/h],f=r.out,m=qo({p:s,d:i,n:f}),u=o||e?r.depth:Math.min(1.85,r.depth),c=(o?Po:1.22-.82)+r.height+r.drop,l=c-r.drop*u/r.depth,p=new Ye,v=(b,y,S)=>[s[0]+i[0]*b+f[0]*y,S,s[1]+i[1]*b+f[1]*y],d=v(0,u,l),g=v(h,u,l);if(p.quad(d,g,v(h,0,c),v(0,0,c)),o){const y=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=h*S/120,z=h*(S+1)/120;p.quadUV(v(k,u,l-y(S)),v(z,u,l-y(S+1)),v(z,u,l),v(k,u,l),[k,-y(S)],[z,-y(S+1)],[z,0],[k,0])}}else p.quad(v(0,u,l-.22),v(h,u,l-.22),g,d);m(t.painted,0,h,-.018,.065,c-.055,c+.028),m(t.painted,0,h,u-.072,u+.008,l-.04,l+.02);for(const b of[.06,h-.06])m(t.ironB,b-.014,b+.014,-.01,.046,l-.04,c),m(t.ironB,b-.014,b+.014,.045,u-.06,l-.035,l-.008);return p}function Qh(t,o,e,n,r,s,a,h){for(const p of[e,n-.05])o(h,p,p+.05,a,a+.035,r,s);for(const p of[r,s-.06])o(h,e+.05,n-.05,a,a+.035,p,p+.06);const i=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,f=e+.046,m=n-.046,u=(p,v,d)=>[t.p[0]+p*t.d[0]+(a+v)*t.n[0],d,t.p[1]+p*t.d[1]+(a+v)*t.n[1]],c=Math.round((s-r-.12)/.055),l=(s-r-.12)/c;for(let p=0;p<c;p++){const v=r+.06+p*l,d=[[.033,v],[.011,v+l],[.002,v+l],[.024,v]];for(let g=0;g<4;g++){const[b,y]=d[g],[S,k]=d[(g+1)%4],z=i?f:m,w=i?m:f;h.quad(u(z,b,y),u(w,b,y),u(w,S,k),u(z,S,k))}}}function X4(t,o,e){const[n,r]=mo.awnings.find(f=>f.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,h=Zn,i=h+2.21;e(t.glass,s-a,s+a,-.01,.012,h,i),e(t.timberDark,s-.028,s+.028,.008,.052,h,i),e(t.timberDark,s-a,s+a,.008,.05,h,h+.095),e(t.timberDark,s-a,s+a,.008,.05,i-.074,i),e(t.painted,s-a-.08,s+a+.08,-.008,.135,h,h+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,i,i+.093);for(const f of[-1,1]){const m=s+f*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,i);const u=m-f*.05;e(t.timber,u-.012,u+.012,.01,.038,h+.095,i-.074),e(t.timberDark,u-.009,u+.009,.037,.048,h+.095,i-.074);const c=m+f*.23;e(t.timberDark,c-.184,c+.184,-.008,.023,h+.05,i-.02),Qh(o,e,c-.184,c+.184,h+.05,i-.02,.022,t.timber);for(const l of[h+.26,i-.26])e(t.ironB,m-.054,m+.054,.036,.086,l,l+.047)}}function Z4(t,o,e,n,r){const s=a=>{const h=a.map(([l,p,v])=>{const d=(g,b)=>[o.p[0]+o.d[0]*(e+g)+o.n[0]*b,l,o.p[1]+o.d[1]*(e+g)+o.n[1]*b];return[d(p,v),d(-p,v),d(-p,-.008),d(p,-.008)]}),i=t.painted,[f,m,u,c]=h[0];i.quad(c,u,m,f);for(let l=1;l<h.length;l++){const p=h[l-1],v=h[l];for(let d=0;d<3;d++)i.quad(p[d],p[d+1],v[d+1],v[d])}i.quad(...h[h.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function K4(t,o,e,n){const r=qo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,i=R4.some(({box:[c,l,p,v],facing:d})=>a>=c&&a<=p&&h>=l&&h<=v&&d[0]*o.n[0]+d[1]*o.n[1]>.5),f=Math.max(1,Math.floor((s-.6)/2.5)),m=s/f,u=o.H>4.5;for(let c=0;c<f;c++){const l=m*(c+.5),p=Ni(o),v=c===0&&p?3.62:3.4,d=F4(o),g=o.kind==="pool"&&Ic(o),b=p&&c===0||d||g?os([...Object.values(t).map(k=>k.idx),Q0]):void 0,y=e();if(y<.42?(gs(t,r,l,.95,.85,1.95),e()<.6&&(Ao(t,r,l-.46,l-.01,.86,1.94,.008),Ao(t,r,l+.01,l+.46,.86,1.94,.008)),hc(t,r,l,.95,.85,1.95,.26),e()<.5&&Yh(t,r,l+.85,.32)):y<.62?E4(t,r,l,e()<.5?1:1.4,e):y<.78&&(gs(t,r,l,.6,1.25,1.85),hc(t,r,l,.6,1.25,1.85,.12)),o.kind==="pool"&&y<.78&&e()<.6&&!i&&!d){const k=Math.min(1,m*.42);A4(t,o,l-k,l+k,2.45,1.15)}b&&(b(),g?U4(t,o,r,l):d?N4(t,o,r):X4(t,o,r));const S=p||d?os([...Object.values(t).map(k=>k.idx),Q0]):void 0;if(u&&o.kind==="pool"&&e()<.5)i?gs(t,r,l,.85,v,5.45):I4(t,o,l,3.3,Math.min(1.9,m*.8));else if(u){const k=e();if(k<.55){gs(t,r,l,.9,3.55,4.85);const z=A2(e)*1.3+.15,w=A2(e)*1.3+.15;P2(t,o,l-.58,.46,3.55,4.85,Math.PI-z,1),P2(t,o,l+.58,.46,3.55,4.85,w,1)}else k<.75?i?gs(t,r,l,.85,v,5.45):q4(t,r,l,3.3):k<.85&&(gs(t,r,l,.9,3.55,4.85),Ao(t,r,l-.46,l-.01,3.56,4.84,.06),Ao(t,r,l+.01,l+.46,3.56,4.84,.06))}if(S==null||S(),u&&p&&c!==1){const k=c===0?s*39/355:.75,z=v+1.24;gs(t,r,l,k*2,v,z);for(const w of[-1,1])if(c===0){for(const P of[0,1]){const A=l+w*(P*k/2+.006),E=l+w*((P+1)*k/2-.006);Qh(o,r,Math.min(A,E),Math.max(A,E),v+.012,z-.005,.026,t.timberDark)}const x=l+w*k;r(t.timberDark,Math.min(l,x),Math.max(l,x),.056,.071,v+.58,v+.64)}else{const x=l+w*(k+.12),P=x+w*.32;r(t.timberDark,Math.min(x,P),Math.max(x,P),-.005,.012,v,z),Ao(t,r,Math.min(x,P),Math.max(x,P),v,z,.012,t.timberDark)}c===2&&Z4(t,o,l,v,z)}u&&o.kind==="pool"&&O4(t,o,r,l),c%3===1&&e()<.7&&W4(t,r,Math.min(s-.3,l+m*.5),2.25,n,o)}s>3&&e()<.75&&Fi(t,r,.25,o.H),s>7&&e()<.5&&Fi(t,r,s-.25,o.H)}function A2(t){return t()}function Bi(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function g1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,h=(p,v)=>[o.p[0]+o.d[0]*p+o.n[0]*v,o.p[1]+o.d[1]*p+o.n[1]*v],i=h(-.05,.55),f=h(o.len+.05,.55),m=h(o.len+.05,-r),u=h(-.05,-r),c=Math.hypot(.55+r,s);t.roof.quadUV([i[0],a,i[1]],[f[0],a,f[1]],[m[0],a+s,m[1]],[u[0],a+s,u[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),t.soffit.quad([f[0],a-.05,f[1]],[i[0],a-.05,i[1]],[u[0],a+s-.05,u[1]],[m[0],a+s-.05,m[1]]),t.soffit.quad([i[0],a-.05,i[1]],[f[0],a-.05,f[1]],[m[0],a+s-.05,m[1]],[u[0],a+s-.05,u[1]]);const l=qo(o);for(let p=.18;p<o.len-.1;p+=.5)l(t.timberDark,p-.04,p+.04,0,.55-.12,a-.13,a-.05);l(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),l(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[p,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let d=.1;d<0;d+=.21){const g=new Ro(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(p+o.d[0]*d-o.n[0]*.028,a+.018,v+o.d[1]*d-o.n[1]*.028),Na.push(g)}}l(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),l(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),l(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const p of[-.05,o.len+.05]){const v=h(p,.55),d=h(p,-r);t.stucco.quad([v[0],a-.05,v[1]],[d[0],a-.05,d[1]],[d[0],a+s-.03,d[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[d[0],a+s-.03,d[1]],[d[0],a-.05,d[1]],[v[0],a-.05,v[1]])}}function ra(t,o,e,n,r,s,a,h){const i=new dn;i.moveTo(-e,n),i.lineTo(-s,n),i.lineTo(-s,a),i.absarc(0,a,s,Math.PI,0,!0),i.lineTo(s,n),i.lineTo(e,n),i.lineTo(e,r),i.lineTo(-e,r),i.lineTo(-e,n);const f=new jn(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[m,u]=pt(t,o,0),c=new H0().makeBasis(new at(t.az,0,-t.ax),new at(0,1,0),new at(t.ax,0,t.az));return c.setPosition(m,0,u),f.applyMatrix4(c),f}function a0(t,o,e,n,r,s,a,h){const[i,f]=pt(o,(e+n)/2,(r+s)/2);t.obox(i,f,o.ax,o.az,n-e,s-r,a,h)}function J4(t){const e=new Ye,n=new So;n.name="architecture";const r=new Ye,s={stucco:new Ye,painted:new Ye,glass:new Ye,timber:new Ye,timberDark:new Ye,ironG:new Ye,ironB:new Ye,terra:new Ye,eaveClay:new Ye,roof:new Ye,lantern:new Ye,ceramic:new Ye,rubber:new Ye,soffit:new Ye,pane:new Ye,awning:new Ye,shutterG:new Ye,coir:new Ye,hose:new Ye},a=[],h=[],i=[],f=[],m=c0(U0.origin,U0.along),u=[];Q0=[],Na=[];const c=S4();for(const st of H3)c.push([Ho(st)]);c.push([Ho(Qu)]);const l=bn.filter(st=>!st.passage||st.passage==="Calle Elena covered walkway").map(st=>[Ho(st.ring),...st.holes.map(Ho)]);let p=[];try{p=bi.difference(bi.union(l[0],...l.slice(1)),...c)}catch(st){console.warn("pilot: clipping failed",st),p=l.map(yt=>yt)}const v=(st,yt)=>{for(const gt of bn)if(V0(st,yt,gt.ring)){const _t=fn(gt.id)/4294967296;return gt.floors>=2?5.75+_t*.5:gt.floors===1?3.15+_t*.3:2.6}return 5.9};for(const st of p){const yt=st[0];if(Math.abs(Bo(yt))<1.5)continue;let gt=0,_t=0;for(const oe of yt)gt+=oe[0],_t+=oe[1];gt/=yt.length,_t/=yt.length;let Ft=v(gt,_t);if(!V0(gt,_t,yt)){const oe=yt[0],ve=yt[1];Ft=v((oe[0]+ve[0])/2+.01,(oe[1]+ve[1])/2+.01)}s.stucco.seed=fn(String(gt.toFixed(1)))%997/997;const Rt=Xt(fn(gt.toFixed(1)+"/"+_t.toFixed(1)))()<.62,Nt=st.map((oe,ve)=>{const de=oe.slice(0,-1),Be=Bo(de);return(ve===0?Be>0:Be<0)?de:de.slice().reverse()}),ae=Nt[0],Jt=ae.findIndex(oe=>dc(oe,Cr[0])),ce=Jt>=0&&[...ga,Cr[3]].every((oe,ve)=>dc(oe,ae[(Jt+ve)%ae.length]));ce&&B4(s,Ft);for(const oe of Nt)for(let ve=0;ve<oe.length;ve++){const de=ce&&oe===ae&&(ve-Jt+oe.length)%oe.length<ga.length,Be=de?Kh:Ft,we=oe[ve],te=oe[(ve+1)%oe.length],We=te[0]-we[0],o0=te[1]-we[1],Je=Math.hypot(We,o0);if(Je<.05)continue;const v0=[We/Je,o0/Je],ne=[v0[1],-v0[0]],[be,Te]=xe(bo,(we[0]+te[0])/2,(we[1]+te[1])/2),Ie=be>-2&&be<32&&Math.abs(Te)<12?r:s.stucco,_e=Xh(we,te),Ee=Vu(we,te,Ft),Ge=Uh(we,te),Ce=t4(we,te);Ce?e4(s,{p:we,d:v0,n:ne,len:Je,H:Ft},Ce,h):_e?G4(s,{p:we,d:v0,n:ne,len:Je,H:Ft},_e==="loggia"):!Ee&&Ge!=="traced"&&Ie.quad([te[0],-.02,te[1]],[we[0],-.02,we[1]],[we[0],Be,we[1]],[te[0],Be,te[1]],0,-.02);const Ze=(we[0]+te[0])/2+ne[0]*.5,Le=(we[1]+te[1])/2+ne[1]*.5;if(Y3(Ze,Le))continue;let Oe="back";for(const ue of hs)Mn(ue,Ze,Le).d<ue.front+.6&&(Oe="lane");Ze>x0.x0&&Ze<x0.x1&&Le>x0.z0&&Le<x0.z1&&(Oe="pool");{const ue=Le>68?ji:Ti,Qe=ue[0]-Ze,m0=ue[1]-Le,u0=Math.hypot(Qe,m0);Oe==="back"&&u0<30&&(Qe*ne[0]+m0*ne[1])/u0>.55&&Je>2.5&&(Oe="pool")}const Pt=ns(Yo[0],Ze,Le,.6)||ns(Yo[1],Ze,Le,.8)||ns(Yo[3],Ze,Le,.8);Pt&&(Oe="back");const Pe=P3(Ze,Le)||Ee||Ge==="traced"?os([...Object.values(s).map(ue=>ue.idx),Q0,Na,h]):void 0,ge={p:we,q:te,d:v0,n:ne,len:Je,H:Ft,kind:Oe};let pe=.2;{const ue=(we[0]+te[0])/2,Qe=(we[1]+te[1])/2;for(;pe<8&&V0(ue-ne[0]*pe,Qe-ne[1]*pe,yt);)pe+=.2}if(Oe==="back"&&!Pt&&oe===Nt[0]&&Je>2.4){const ue=(we[0]+te[0])/2+ne[0]*1.6,Qe=(we[1]+te[1])/2+ne[1]*1.6;let u0=ue>z1.x0-12&&ue<z1.x1+12&&Qe>z1.z0-12&&Qe<z1.z1+12&&!S2(p,ue,Qe);for(const L0 of Yo)ns(L0,ue,Qe,.6)&&(u0=!1);u0&&j4(s,ge,Xt(fn("b"+we[0].toFixed(2)+","+we[1].toFixed(2))))}if(C4(ge))H4(s,ge),i.push({p:we,q:te,n:ne,top:Math.min(Ft,3.2)});else if(Oe==="lane"||Oe==="pool"){const ue=Xt(fn(we[0].toFixed(2)+","+we[1].toFixed(2))),Qe=Ce||vi(ge)?os([...Object.values(s).map(m0=>m0.idx),Q0,h]):void 0;K4(s,ge,ue,h),Qe==null||Qe(),vi(ge)&&(gs(s,qo(ge),ge.len/2,1.7,Zn,Zn+2.19),$4(s,ge)),ue()<.35&&Je>2&&i.push({p:we,q:te,n:ne,top:Math.min(Ft,3.2),hidden:!!Ce,shadeHost:Ni(ge)})}de||oe!==Nt[0]||(Ge||vi(ge)||Ni(ge)||V4(ge)||Ic(ge)?Bi(s,ge):Rt||Oe==="lane"||Oe==="pool"?Je>.8&&g1(s,ge,pe/2-.05):_e==="loggia"?T4(s,ge):Je>.3&&Bi(s,ge)),Pe==null||Pe()}if(Rt&&Math.abs(Bo(yt))>28&&V0(gt,_t,yt)){const oe=Xt(fn("ch"+gt.toFixed(1))),ve=gt+(oe()-.5)*1.5,de=_t+(oe()-.5)*1.5;V0(ve,de,yt)&&D4(s,ve,de,Ft-.1,1.7+oe()*.5)}try{const oe=ce?Cr.slice(0,3).concat([...ae.slice(Jt),...ae.slice(0,Jt)].slice(ga.length)):ae;s.painted.horizontal(oe,Ft,!0,void 0,Nt.slice(1))}catch{}}const d=ke,g=6.15,b=ms;s.painted.horizontal(E0(d,0,b,-l0-.26,l0+.26),wn,!1),a0(s.stucco,d,0,b,-l0-.3,l0+.3,wn,g);const{risers:y,rampLength:S,rampAcross:k}=ro.level,z=(st,yt,gt,_t)=>{const Ft=E0(d,st,yt,gt,_t);for(let Rt=0;Rt<4;Rt++){const[Nt,ae]=Ft[Rt],[Jt,ce]=Ft[(Rt+1)%4];s.terra.quad([Nt,0,ae],[Nt,He,ae],[Jt,He,ce],[Jt,0,ce])}s.terra.horizontal(Ft,0,!1)};z(y[2]+.04,b,-l0,k[0]),z(ro.level.rampLength,b,k[0],l0),z(eo.a0,eo.a1,-eo.hw,eo.hw);const w=He/y.length;for(let st=0;st<2;st++){const yt=y[st];a0(s.painted,d,yt,y[st+1],-l0,k[0],0,(st+1)*w-.03),a0(s.terra,d,yt+.04,y[st+1],-l0,k[0],(st+1)*w-.03,(st+1)*w),a0(s.painted,d,yt,yt+.04,-l0,k[0],(st+1)*w-.03,(st+1)*w+.004)}a0(s.painted,d,y[2],y[2]+.04,-l0,k[0],0,He+.004);{const st=k[0],yt=l0,gt=pt(d,0,st),_t=pt(d,0,yt),Ft=pt(d,S,st),Rt=pt(d,S,yt);s.rubber.quad([gt[0],.005,gt[1]],[_t[0],.005,_t[1]],[Rt[0],He,Rt[1]],[Ft[0],He,Ft[1]]),s.painted.quad([gt[0],0,gt[1]],[Ft[0],0,Ft[1]],[Ft[0],He,Ft[1]],[gt[0],.005,gt[1]])}const x=new Set,P=[];P.push(ra(d,-.3,l0+.3,0,g,l0-.05,1.72,.3)),P.push(ra(d,b-.3,l0+.3,He-.01,g,1.15,He+1.42,.32));for(const[st,yt]of[[b-.36,b-.3],[b+.02,b+.08]])for(const gt of[-1,1]){const _t=gt<0?-l0:1.15,Ft=gt<0?-1.15:l0;a0(s.painted,d,st,yt,_t,Ft,He+1.37,He+1.45),s.painted.horizontal(E0(d,st,yt,_t,Ft),He+1.37,!1)}for(const st of[-1,1])a0(s.painted,d,b-.36,b+.08,st*1.15-.04,st*1.15+.04,He+1.37,He+1.45);for(const st of[-1,1])a0(s.painted,d,-.36,-.28,st*(l0-.05),st*(l0+.3),1.67,1.75);const A=eo;a0(s.stucco,d,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const E=(st,yt,gt,_t,Ft,Rt,Nt)=>{const ae=Ft>0?Math.min(gt,A.a1-.205):gt;a0(st,d,yt,ae,A.hw-Ft,A.hw-_t,Rt,Nt),Rt>0&&st.horizontal(E0(d,yt,ae,A.hw-Ft,A.hw-_t),Rt,!1)},j=.165;E(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[st,yt,gt,_t]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ft=st-yt,Rt=st+yt;E(s.stucco,I,Ft,-j,0,0,3.4),E(s.terra,Ft,Rt,-j,0,0,He+.04);const Nt=new dn;Nt.moveTo(-yt,gt),Nt.quadraticCurveTo(0,gt+2*_t,yt,gt),Nt.lineTo(yt,3.4),Nt.lineTo(-yt,3.4),Nt.closePath();const ae=new jn(Nt,{depth:j,bevelEnabled:!1,curveSegments:16}),[Jt,ce]=pt(d,st,A.hw);ae.applyMatrix4(new H0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(Jt,0,ce)),P.push(ae);for(let oe=0;oe<8;oe++){const ve=1.38+.084*oe;E(s.ceramic,st-.04,st+.04,-j,-j+.012,ve,ve+.081)}I=Rt}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,I,12.33,-j,0,0,3.4),E(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),E(s.stucco,12.33,12.71,-j,0,0,.82),E(s.stucco,12.33,12.71,-j,0,2.46,3.4),E(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),hc(s,E,12.52,.38,.85,2.43,.095,!0);const _=x1.opening/2+x1.pierWidth/2,G=.075,T=_-x1.pierWidth/2,R=(T+G)/2,D=He+2,W=D-He-.06,C=W/2,N=A.a1;for(const st of[-_,0,_]){const yt=st===0?G:x1.pierWidth/2;a0(s.painted,d,N-.13,N+.13,st-yt,st+yt,He,D),a0(s.painted,d,N-.17,N+.17,st-yt-.04,st+yt+.04,D-.055,D)}const V=(st,yt,gt,_t,Ft,Rt,Nt=d)=>{const ae=Jt=>{const ce=Math.abs(Jt),oe=ce<_t?ce/_t:1+(ce-_t)/(gt-_t);return Ft+Rt*(.74-.26*Math.cos(oe*Math.PI))};for(const Jt of[!1,!0]){const ce=new dn,oe=Jt?.36:.28;ce.moveTo(-gt,Jt?ae(-gt)-.044:Ft);for(let we=1;we<=24;we++){const te=gt*(we/12-1);ce.lineTo(te,Jt?ae(te)-.044:Ft)}for(let we=24;we>=0;we--){const te=gt*(we/12-1);ce.lineTo(te,ae(te)-(Jt?0:.044))}ce.closePath();const ve=new jn(ce,{depth:oe,bevelEnabled:!1}),[de,Be]=pt(Nt,st-oe/2,yt);ve.applyMatrix4(new H0().makeBasis(new at(-Nt.cx,0,-Nt.cz),new at(0,1,0),new at(Nt.ax,0,Nt.az)).setPosition(de,0,Be)),P.push(ve)}};V(N,0,A.hw,R,D,.16);for(const st of[-1,1]){const yt=st*R,gt=(T-G)/2,_t=yt-.0425,Ft=yt+.0425,Rt=D+.014;a0(s.ironB,d,N-.151,N-.138,_t,Ft,Rt,Rt+.08),s.ironB.horizontal(E0(d,N-.151,N-.138,_t,Ft),Rt,!1);const Nt=(ce,oe,ve,de)=>a0(s.ironB,d,N-oe,N+oe,yt+ce-oe,yt+ce+oe,He+ve,He+de);for(const ce of[-1,1]){Nt(ce*(gt-.02),.019,.05,W);const oe=ce*(gt-.02)*.63;Nt(oe,.011,.05,C-.042),Nt(oe,.011,C+.042,W);const[ve,de]=pt(d,N,yt+oe),Be=new mn(.045,.01,6,16);Be.rotateY(Math.atan2(-d.cz,d.cx)).translate(ve,He+C,de),Q0.push(Be),Nt(ce*(gt-.02)*.31,.009,.05,W);for(const we of[-1,1]){const te=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([We,o0])=>{const[Je,v0]=pt(d,N,yt+ce*We);return new at(Je,He+C+we*o0,v0)});Q0.push(new kn(new Ws(te),14,.007,5,!1))}}Nt(0,.01,.05,W);const ae=yt+st*(gt-.02),Jt=yt-st*(gt-.055);a0(s.ironB,d,N-.041,N+.029,Jt-.05,Jt+.05,He+C-.15,He+C+.025);for(const ce of[.17,W-.405]){a0(s.ironB,d,N-.031,N+.031,ae-.049,ae+.049,He+ce,He+ce+.045);const[oe,ve]=pt(d,N-.028,ae);Q0.push(_s([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,He+ce-.02,ve,10))}for(const ce of[.05,W-.045])a0(s.ironB,d,N-.034,N+.034,yt-gt,yt+gt,He+ce,He+ce+.045)}const B=zo,F=He+2.25;for(const st of[-1,1]){const yt=(Ft,Rt,Nt,ae,Jt,ce,oe)=>a0(Ft,d,Rt,Nt,st>0?ae:-Jt,st>0?Jt:-ae,ce,oe);yt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,F),yt(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,F,F+.07),yt(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,He,He+.16);const gt=pt(d,st>0?B.a0+.4:B.a1-.4,st*B.hw),_t=pt(d,st>0?B.a1-.4:B.a0+.4,st*B.hw);i.push({p:gt,q:_t,n:[-d.cx*st,-d.cz*st],top:F+.05});for(let Ft=B.a0+.6;Ft<B.a1-.4;Ft+=.6){const[Rt,Nt]=pt(d,Ft,st*(B.path+B.hw)/2+st*.05);f.push({x:Rt,z:Nt,nx:d.cx*st,nz:d.cz*st,width:B.hw-B.path-.12,lane:"garden",s:Ft})}}for(const st of[-1,1]){const yt=(Ft,Rt,Nt,ae,Jt,ce,oe)=>a0(Ft,d,Rt,Nt,st>0?ae:-Jt,st>0?Jt:-ae,ce,oe);yt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),yt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),yt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,B.hw,0,6.14),yt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,B.hw,6.14,6.22),yt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,F+.07,6.14),yt(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const gt=A.a1-(st>0?.98:1.38),_t=st>0?3.63:3.82;yt(s.timberDark,gt-.44,gt+.44,A.hw-.055,A.hw,_t,5.25);for(let Ft=0;Ft<2;Ft++){const Rt=gt-.395+.405*Ft;yt(s.shutterG,Rt,Rt+.385,A.hw-.071,A.hw-.055,_t+.04,5.21)}yt(s.terra,gt-.5,gt+.5,A.hw-.2,A.hw,_t-.065,_t),s.painted.horizontal(E0(d,gt-.5,gt+.5,st*A.hw,st*(A.hw-.2)),_t-.065,!1);for(let Ft=-4;Ft<=4;Ft++)yt(s.ironB,gt+Ft*.11-.009,gt+Ft*.11+.009,A.hw-.168,A.hw-.15,_t,_t+.88);yt(s.ironB,gt-.46,gt+.46,A.hw-.18,A.hw-.14,_t+.88,_t+.915);for(const Ft of[gt-.46,gt+.44])yt(s.ironB,Ft,Ft+.02,A.hw-.14,A.hw,_t+.88,_t+.915)}{const gt=(_t,Ft,Rt,Nt,ae,Jt)=>a0(_t,d,27.85-Nt,27.85+Nt,-.52+Ft,-.52+Rt,ae,Jt);for(const _t of[-1,1]){const Ft=_t*.575;gt(s.painted,Math.min(.99*_t,1.54*_t),Math.max(.99*_t,1.54*_t),.14,0,2.56);for(let Rt=-3;Rt<=3;Rt++){const Nt=Ft+Rt*.135;gt(s.ironB,Nt-.013,Nt+.013,.017,.04,2.3)}for(const Rt of[.04,2.26])gt(s.ironB,Ft-.415,Ft+.415,.021,Rt,Rt+.04);if(_t<0)for(let Rt=0;Rt<6;Rt++){const Nt=Ft-.405+Rt*.135;a0(s.timber,d,27.85+.028,27.85+.075,-.52+Nt,-.52+Nt+.133,0,2.3)}}gt(s.painted,-.16,.16,.14,0,2.3),gt(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),a0(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),a0(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=bn.find(st=>st.id==="6265201UF1366N_part2");if(H){const[st,yt]=[...H.ring].sort((we,te)=>xe(d,...we)[0]-xe(d,...te)[0]).slice(0,2).sort((we,te)=>xe(d,...we)[1]-xe(d,...te)[1]),gt=yt[0]-st[0],_t=yt[1]-st[1],Ft=Math.hypot(gt,_t),Rt=Ft/2,Nt=c0([(st[0]+yt[0])/2,(st[1]+yt[1])/2],[_t,-gt]),ae=(we,te,We,o0,Je,v0,ne)=>a0(we,Nt,te,We,o0,Je,v0,ne),Jt=2.17,ce=1.08,oe=4.22,ve=5.7,de=6.06,Be=2.2;P.push(ra(Nt,0,Rt,0,oe,ce,Jt,.32)),ae(s.stucco,.32,Be,-Rt,Rt,Jt+ce,de),s.soffit.horizontal(E0(Nt,.32,Be,-ce,ce),Jt+ce,!1),ae(s.painted,0,.32,-Rt,Rt,ve,de),ae(s.painted,-.035,.32,-.083,.083,oe,ve),ae(s.painted,-.055,0,-Rt,Rt,ve,ve+.07),ae(s.painted,-.052,0,-Rt,Rt,oe-.1,oe),ae(s.ironB,-.065,0,-.054,.054,3.55,3.92),ae(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ae(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ae(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ae(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const we of[-.092,.092])ae(s.ironB,-.353,-.329,we-.012,we+.012,3.51,3.83);for(const we of[-1,1]){const te=(We,o0,Je,v0,ne,be,Te)=>ae(We,o0,Je,we>0?v0:-ne,we>0?ne:-v0,be,Te);te(s.stucco,.32,Be,ce,Rt,0,Jt+ce),te(s.painted,0,.32,Rt-.16,Rt,oe,ve),te(s.timberDark,.12,.32,.083,Rt-.16,oe,ve);for(let We=0;We<3;We++){const o0=(Rt-.3)/3,Je=.12+We*o0;if(We===2){te(s.timberDark,.065,.12,Je,Je+o0-.035,oe+.06,ve-.065);for(let v0=0;v0<18;v0++){const ne=oe+.092+.074*v0;te(s.timber,.043,.065,Je+.023,Je+o0-.058,ne,ne+.042)}}else te(s.glass,.1,.12,Je,Je+o0-.035,oe+.06,ve-.065);We<2&&te(s.timberDark,.085,.1,Je,Je+o0-.035,oe+.67,oe+.703)}}for(const we of[-1,1]){const te=we<0?-Rt+.16:.083,We=we<0?-.083:Rt-.16;ae(s.painted,-.075,.12,te,We,oe,oe+.045),s.painted.horizontal(E0(Nt,-.075,0,te,We),oe,!1)}for(let we=0;we<16;we++){const[te,We]=pt(Nt,-.589,(we-7.5)*Ft/16),o0=new mn(.074,.012,5,9,Math.PI);o0.rotateY(Math.atan2(-Nt.cz,Nt.cx)).translate(te,de-.081,We),Na.push(o0)}g1(s,{p:yt,d:[-Nt.cx,-Nt.cz],n:[-Nt.ax,-Nt.az],len:Ft,H:de},1.7)}a0(s.painted,d,B.a1-.032,B.a1+.232,-1.7,B.hw,F,F+.055),z(B.a0,B.a1+.3,-1.7,B.hw),a0(s.painted,d,B.a1,B.a1+.2,-1.7,B.hw,He,F),i.push({p:pt(d,A.a0+.2,A.hw),q:pt(d,A.a1-.2,A.hw),n:[-d.cx,-d.cz],top:3.4}),i.push({p:pt(d,A.a1-.2,-A.hw),q:pt(d,A.a0+.2,-A.hw),n:[d.cx,d.cz],top:3.4});const K=[],ft=[],xt=new Ye,Wt=new Ye,Tt=(st,yt,gt,_t)=>{const[Ft,Rt]=pt(d,st,yt),Nt=new at(-Math.sign(yt)*d.cx,0,-Math.sign(yt)*d.cz),ae=new Es().setFromUnitVectors(new at(0,1,0),Nt),Jt=_s([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);K.push(Jt.applyQuaternion(ae).translate(Ft,He+gt,Rt)),K.push(new fa(_t,14,10).translate(Ft+.045*Nt.x,He+gt,Rt+.045*Nt.z))};for(const{side:st,along:yt,width:gt,height:_t,bays:Ft}of c1){const Rt=(de,Be,we,te,We,o0,Je)=>a0(de,d,Be,we,st*l0-Math.max(st*te,st*We),st*l0-Math.min(st*te,st*We),He+o0,He+Je),Nt=yt-gt/2,ae=yt+gt/2,Jt=6.55,ce=za/2,oe=Ft[0]-ce,ve=Ft[1]+ce;for(const[de,Be]of[[0,oe],[Ft[0]+ce,Nt-.1],[ae+.1,Ft[1]-ce],[ve,Jt-.44],[Jt+.44,b]])Rt(s.painted,de,Be,-Z1-.06,0,-He,2.65);Rt(xt,oe,ve,-.025,.016,-.04,As),Rt(s.painted,Nt-.1,ae+.1,-.3,0,_t+.08,2.65),s.painted.horizontal(E0(d,Nt-.1,ae+.1,st*l0,st*(l0+.27)),He+_t+.08,!1),Rt(s.terra,Nt-.1,ae+.1,-.26,-.025,0,As);for(const de of Ft){const Be=de-ce,we=de+ce,te=Z1,We=As;Rt(s.terra,Be,we,-te-.04,-.025,0,We);const o0=new dn;o0.moveTo(-ce,2.1),o0.quadraticCurveTo(0,2.32,ce,2.1),o0.lineTo(ce,2.65),o0.lineTo(-ce,2.65),o0.closePath();const Je=new jn(o0,{depth:te+.05,bevelEnabled:!1,curveSegments:18}),[v0,ne]=pt(d,de,st*l0+Math.min(st,0)*(te+.05));Je.applyMatrix4(new H0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(v0,He,ne));const be=new r0(Je,t.painted);be.castShadow=be.receiveShadow=!0,n.add(be);const Te=st>0&&de===Ft[1],Ie=Te?s.timberDark:s.timber,_e=(Ee,Ge,Ce,Ze,Le,Oe,Pt)=>Rt(Ee,de+Ge,de+Ce,Ze-te,Le-te,We+Oe,We+Pt);_e(s.timberDark,-ce,ce,-.07,-.015,0,2.14),_e(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ee of[-1,1])_e(s.timberDark,Ee*.438-.023,Ee*.438+.023,-.016,.036,0,2.045),_e(Ie,Ee*.373-.036,Ee*.373+.036,.007,.026,.02,1.98);for(const Ee of[.02,.82,1.9])_e(Ie,-.34,.34,.007,.026,Ee,Ee+.08);for(let Ee=0;Ee<6;Ee++){const Ge=-.33+Ee*.11,Ce=Ie.seed;for(const[Ze,Le]of[[.1,.82],[.9,1.9]])Te&&(Ie.seed=-(Le-Ze)),_e(Ie,Ge,Ge+.106,.008,.017,Ze,Le);Ie.seed=Ce}_e(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ee of[-.11,0,.11]){const[Ge,Ce]=pt(d,de+Ee,st*(l0+te-.034));ft.push(new Ro(.011,.011,.36,10).translate(Ge,He+We+1.36,Ce));for(const Pt of[1.19,1.53]){const[ee,Pe]=pt(d,de+Ee,st*(l0+te-.023));Q0.push(new fa(.017,10,6).translate(ee,He+We+Pt,Pe))}const[Ze,Le]=pt(d,de,st*(l0+te-.051)),Oe=new Es().setFromUnitVectors(new at(0,1,0),new at(d.ax,0,d.az));ft.push(new Ro(.01,.01,.36,10).applyQuaternion(Oe).translate(Ze,He+We+1.36+Ee,Le))}if(Tt(de-.32,st*(l0+te-.025),We+.86,.03),Te)Rt(s.terra,de-.307,de+.307,-.82,-.203,We,We+.004);else{Rt(s.painted,de-.37,de+.37,-.82,-.14,We,We+.004);const Ee=(Ge,Ce)=>{const Ze=st*(l0+Ce);Wt.horizontal(E0(d,Ge-.035,Ge+.035,Ze-.035,Ze+.035),He+We+.006,!0,(Le,Oe)=>{const[Pt,ee]=xe(d,Le,Oe);return[.5-st*(Pt-Ge)/.07,.5+st*(ee-Ze)/.07]})};for(let Ge=0;Ge<10;Ge++)Ee(de+(Ge-4.5)*.073,.18);for(const Ge of[-1,1])for(let Ce=1;Ce<=8;Ce++)Ee(de+Ge*.3285,.18+Ce*.073)}Rt(s.coir,de-.29,de+.29,-.81,-.22,We+.004,We+.019),Rt(s.painted,Be,Be+.022,-.46,-.38,1.16,1.25)}Rt(s.timberDark,Nt-.1,ae+.1,-.25,-.19,As,_t+.08);for(const de of[Nt-.1,ae])Rt(s.timberDark,de,de+.1,-.19,-.135,As,_t),Rt(s.timber,de+.016,de+.084,-.135,-.128,As,_t);Rt(s.timberDark,Nt-.1,ae+.1,-.19,-.135,_t,_t+.08),Rt(s.timber,Nt-.084,ae+.084,-.135,-.128,_t,_t+.064);for(const de of[Nt,yt]){const Be=de+gt/2;Rt(s.timberDark,de+.004,Be-.004,-.19,-.16,As+.004,_t);for(const[we,te]of[[.12,.79],[.9,_t-.1]]){const We=(Je,v0)=>{const ne=de+.06+Je,be=Be-.06-Je,Te=we+Je,Ie=te-Je,_e=(Ge,Ce)=>{const[Ze,Le]=pt(d,Ge,st*(l0+v0));return[Ze,He+Ce,Le]},Ee=[_e(ne,Te),_e(be,Te),_e(be,Ie),_e(ne,Ie)];return st===1?Ee.reverse():Ee};let o0=We(0,.16);for(const[Je,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ne=We(Je,v0);for(let be=0;be<4;++be){const Te=(be+1)%4;(Je===.028||Je===.037?s.timber:s.timberDark).quad(o0[be],o0[Te],ne[Te],ne[be])}o0=ne}s.timber.quad(o0[0],o0[1],o0[2],o0[3],de,we)}}for(const de of[-.042,.042])for(const Be of[.24,.85,1.81]){const[we,te]=pt(d,yt+de,st*(l0+.154));K.push(_s([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],we,He+Be-.03,te,10))}Tt(yt+st*(gt/2-.042),st*(l0+.16),.85,.021),Rt(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),Rt(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(E0(d,Jt-.44,Jt+.44,st*l0,st*(l0+.17)),He+2.08,!1),Rt(s.terra,Jt-.46,Jt+.46,-.25,.065,.96,1),s.terra.horizontal(E0(d,Jt-.46,Jt+.46,st*l0,st*(l0-.065)),He+.96,!1),Rt(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),Ao(s,Rt,Jt-.44,Jt,1,2.08,-.16,s.timberDark),Ao(s,Rt,Jt,Jt+.44,1,2.08,-.16,s.timberDark),Rt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const de of[5.575,5.876])Rt(s.painted,de,de+.029,0,.019,.17,.45);for(const de of[.17,.422])Rt(s.painted,5.604,5.876,0,.019,de,de+.028);for(let de=0;de<10;de++){const Be=.198+.0224*de;Rt(s.painted,5.604,5.876,.004,.014,Be,Be+.019)}}const Ct=new r0(Js(ft),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,n.add(Ct);const jt=new r0(Js(K),t.brass);jt.name="elena-brass-knobs",n.add(jt);const Ot=ro.signs[0],[he,Gt]=pt(d,Math.min(Ot.along,S-Ot.width/2-.05),l0);u.push({x:he,z:Gt,y:He+Ot.up,nx:-d.cx,nz:-d.cz,text:Ot.text.join(" "),w:Ot.width});const re=ro.hatch;a0(s.painted,d,re.along-re.width/2,re.along+re.width/2,l0-.025,l0,re.up-re.height/2,re.up+re.height/2);const ye=new Ye;gi(s,d,ro.lantern.along,wn,ye);const[Qt,Ht]=pt(d,ro.lantern.along,0),Ae=new r0(_s([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Qt,wn-.386,Ht,16),t.ceramicWhite);Ae.name="elena-unlit-globe",n.add(Ae);{const st=pt(d,-.3,l0+.3),yt=pt(d,-.3,-l0-.3),gt=yt[0]-st[0],_t=yt[1]-st[1],Ft=Math.hypot(gt,_t),Rt=[gt/Ft,_t/Ft];g1(s,{p:st,d:Rt,n:[Rt[1],-Rt[0]],len:Ft,H:g})}{const st=lo.gateway,yt=st.opening[1],gt=st.thickness/2,_t=new dn;_t.moveTo(-yt-.16,0),_t.lineTo(-yt,0);const Ft=st.archCrown+.033;_t.lineTo(-yt,Ft),_t.lineTo(yt,Ft),_t.lineTo(yt,0),_t.lineTo(yt+.16,0),_t.lineTo(yt+.16,st.top-.13),_t.quadraticCurveTo(0,st.top+.13,-yt-.16,st.top-.13);const Rt=new jn(_t,{depth:st.thickness,bevelEnabled:!1,curveSegments:24});Rt.rotateY(Math.atan2(De.ax,De.az));const[Nt,ae]=pt(De,-gt,0);Rt.translate(Nt,0,ae),x.add(Rt),P.push(Rt);const Jt=(ne,be,Te,Ie)=>{const _e=new dn,Ee=.145*(ne/.98)**2,Ge=st.top-.005-Ee-Te;_e.moveTo(-ne,Ge),_e.quadraticCurveTo(0,Ge+2*Ee,ne,Ge),_e.lineTo(ne,Ge+Ie),_e.quadraticCurveTo(0,Ge+Ie+2*Ee,-ne,Ge+Ie);const Ce=new jn(_e,{depth:2*be,bevelEnabled:!1,curveSegments:24}),[Ze,Le]=pt(De,-be,0);return Ce.rotateY(Math.atan2(De.ax,De.az)).translate(Ze,0,Le)},ce=Js([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);x.add(ce),P.push(ce),a0(s.ironB,De,-.141,.01,-yt,yt,st.archCrown,Ft+.002),s.ironB.horizontal(E0(De,-.141,.01,-yt,yt),st.archCrown,!1);const oe=s.ironB.seed;for(const[ne,be,Te,Ie]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const _e=Ie/2,Ee=_e-Te;a0(s.ironB,De,ne-_e,ne+_e,be-_e,be+_e,-.004,.002),s.ironB.seed=-3170,a0(s.ironB,De,ne-Ee,ne+Ee,be-Ee,be+Ee,.002,.004),s.ironB.seed=oe;for(const Ge of[-1,1]){const Ce=ne+Ge*(Ee-.045);a0(s.ironB,De,Ce-.018,Ce+.018,be-.006,be+.006,.004,.005)}}a0(s.ironB,De,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const ne of[-.39,-.164])a0(s.ironB,De,-3.45,-3.19,ne,ne+.014,.002,.005);for(let ne=0;ne<9;ne++){const be=-3.45+.03*ne;a0(s.ironB,De,be,be+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const ne=yt+.146,be=gt+.005;a0(s.ceramic,De,gt-.001,be,ne-.11,ne+.11,1.575,1.935);const Te=(Ie,_e,Ee)=>{const[Ge,Ce]=pt(De,be+.002,ne+.081),[Ze,Le]=pt(De,be+.002,ne+.081-_e);s.glass.quad([Ge,Ie,Ce],[Ze,Ie,Le],[Ze,Ie+Ee,Le],[Ge,Ie+Ee,Ce])};Te(1.892,.157,.014);for(const[Ie,_e]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Te(Ie,_e,.009),Te(Ie-.019,_e*.81,.008);Te(1.611,.169,.009)}for(const ne of st.points){const be=xe(De,ne[0],ne[1])[1],Te=Math.sign(be),Ie=(pe,ue,Qe,m0,u0,L0,n0)=>a0(pe,De,ue,Qe,Math.min(m0*Te,u0*Te),Math.max(m0*Te,u0*Te),L0,n0);Ie(s.painted,-gt,gt,yt+.16,Math.abs(be),0,st.height),Ie(s.painted,-gt-.025,gt+.025,yt+.14,Math.abs(be),1.99,2.06);for(const pe of[-gt-.025,gt])s.painted.horizontal(E0(De,pe,pe+.025,Te*(yt+.14),be),1.99,!1);const _e=Lh(Te),Ee=pt(De,_e.a,_e.c),Ge=c0(Ee,[_e.da*De.ax+_e.dc*De.cx,_e.da*De.az+_e.dc*De.cz]),Ce=(pe,ue,Qe,m0,u0)=>{a0(s.ironB,Ge,pe,ue,-Qe,Qe,m0,u0),s.ironB.horizontal(E0(Ge,pe,ue,-Qe,Qe),m0,!1)},Ze=.72/6,Le=1.085;Ce(0,.75,.014,.045,.076),Ce(0,.75,.014,2.094,2.125);for(const pe of[.015,.735])Ce(pe-.014,pe+.014,.015,.073,2.097);for(const pe of[Le-.335,Le+.335])Ce(.026,.724,.009,pe-.006,pe+.006);for(let pe=1;pe<=5;pe++){const ue=.015+Ze*pe;if(pe===1||pe===5){Ce(ue-.007,ue+.007,.0055,.074,Le-.041),Ce(ue-.007,ue+.007,.0055,Le+.041,2.096);const[Qe,m0]=pt(Ge,ue,0);Q0.push(new mn(.041,.007,6,16).rotateY(-Math.atan2(Ge.az,Ge.ax)).translate(Qe,Le,m0))}else Ce(ue-.006,ue+.006,.005,.074,2.096)}for(const pe of[-1,1])for(const ue of[-1,1]){const Qe=m0=>{const u0=m0.map(([L0,n0])=>{const[R0,_0]=pt(Ge,.375+pe*L0,0);return new at(R0,Le+ue*n0,_0)});Q0.push(new kn(new Ws(u0),20,.0045,5,!1))};Qe([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Qe([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const pe of[-1,1])Ce(.363,.387,.009,Le+pe*.244-.017,Le+pe*.244+.017);Ie(s.ironB,-.14,-.101,yt-.026,yt+.002,0,st.archCrown+.003);for(const pe of[.23,1.54])Ie(s.ironB,-.22,-.112,yt-.037,yt+.04,pe,pe+.07),s.ironB.horizontal(E0(De,-.22,-.112,Te*(yt-.037),Te*(yt+.04)),pe,!1);const[Oe,Pt]=pt(De,.16,Te*1.01),[ee,Pe]=pt(De,.16,Te*2.38);if(i.push({p:[Oe,Pt],q:[ee,Pe],n:[-De.ax,-De.az],top:2.42,base:1.65}),Te<0){const pe=lo.walls.find(T0=>T0.id==="elena-north-patio-east"),ue=pe.doors[0],{from:Qe,to:m0}=lo.lane,u0=c0([De.ox,De.oz],[m0[0]-Qe[0],m0[1]-Qe[1]]),L0=xe(u0,ue.at[0],ue.at[1])[0],n0=.87,R0=n0+pe.thickness,_0=8.75,B0=ue.width+.18,A0=L0-B0/2,I0=(T0,y0,j0,Ts,Uo,Sn,h1)=>a0(T0,u0,y0,j0,-Uo,-Ts,Sn,h1);I0(s.stucco,.12,_0,n0,R0,-.012,pe.height),I0(s.painted,.12,_0,n0-.012,R0+.014,pe.height,pe.height+.045),s.painted.horizontal(E0(u0,.12,_0,-n0,.012-n0),pe.height,!1),I0(e,.14,_0,.748,n0+.01,-.005,.003);for(const T0 of[L0-B0,L0]){const y0=T0-ue.width/2,j0=T0+ue.width/2;I0(s.timberDark,y0,j0,n0-.014,n0+.012,0,ue.height);for(let Uo=0;Uo<9;Uo++){const Sn=y0+Uo*ue.width/9;I0(s.timberDark,Sn+.002,Sn+ue.width/9-.002,n0-.023,n0-.014,.018,ue.height)}for(const Uo of[y0,j0-.055])I0(s.timberDark,Uo,Uo+.055,n0-.036,n0-.023,.008,ue.height);for(const Uo of[.015,.74,ue.height-.065])I0(s.timberDark,y0+.055,j0-.055,n0-.036,n0-.023,Uo,Uo+.058);const Ts=T0<A0?y0+.08:j0-.08;I0(s.ironB,Ts-.015,Ts+.015,n0-.068,n0-.022,.916,.95),I0(s.ironB,Ts-.028,Ts+.028,n0-.095,n0-.066,.905,.961)}for(const T0 of[A0-B0,A0,A0+B0])I0(s.painted,T0-.09,T0+.09,n0-.082,n0+.02,0,pe.height+.065);I0(s.painted,A0-B0-.09,A0+B0+.09,n0-.079,n0+.03,ue.height,pe.height+.065),s.painted.horizontal(E0(u0,A0-B0-.09,A0+B0+.09,-n0,.079-n0),ue.height,!1);const $o=c0(pt(u0,A0,-.915),[u0.cx,u0.cz]);V(0,0,B0+.14,B0/2,pe.height+.045,.25,$o);const Io=A0+B0+.27;for(const[T0,y0,j0]of[[1.64,.105,.16],[1.38,.22,.113]])I0(s.ironB,Io-y0/2,Io+y0/2,n0-.014,n0+.003,T0-j0/2,T0+j0/2),I0(s.painted,Io-y0/2+.012,Io+y0/2-.012,n0-.018,n0-.014,T0-j0/2+.012,T0+j0/2-.012);I0(s.painted,Io-.034,Io+.034,n0-.025,n0+.002,1.035,1.145),I0(s.ironB,Io-.014,Io+.014,n0-.034,n0-.025,1.076,1.104);continue}const ge=1.36;Ie(s.painted,.13,8.75,ge,ge+.18,0,2.78),Ie(s.painted,.13,8.75,ge-.025,ge+.205,1.87,1.94);for(const pe of[ge-.025,ge+.18])s.painted.horizontal(E0(De,.13,8.75,pe,pe+.025),1.87,!1);{const u0=(y0,j0,Ts,Uo,Sn,h1)=>y0.horizontal(E0(De,j0,Ts,Uo,Sn),h1,!1);Ie(s.timberDark,2.55,4.17,ge-.03,ge,.62,2.02);const L0=Math.round((2.02-.65)/.049),n0=(2.02-.65)/L0;for(let y0=0;y0<L0;y0++){const j0=.635+y0*n0;Ie(s.timber,2.55,4.17,ge-.045,ge-.03,j0,j0+n0-.009),u0(s.timber,2.55,4.17,ge-.045,ge-.03,j0)}const R0=2.55-.065,_0=4.17+.065;Ie(s.painted,R0,_0,ge-.22,ge,.51,.6),Ie(s.terra,2.55-.08,4.17+.08,ge-.24,ge,.6,.635),u0(s.painted,R0,_0,ge-.22,ge,.51),u0(s.terra,R0,_0,ge-.24,ge-.22,.6);for(const[y0,j0]of[[2.55-.08,R0],[_0,4.17+.08]])u0(s.terra,y0,j0,ge-.24,ge,.6);const B0=12,A0=.011,I0=s.ironG,$o=2.02+.05;for(let y0=0;y0<=B0;y0++){const j0=2.55+1.62*y0/B0;Ie(I0,j0-A0,j0+A0,ge-.212,ge-.19,.63,$o)}const Io=[.7,1.46,2.04],T0=.028;for(const y0 of Io){Ie(I0,2.55,4.17,ge-.22,ge-.185,y0,y0+T0),u0(I0,2.55,4.17,ge-.22,ge-.185,y0);for(const j0 of[2.55,4.17])Ie(I0,j0-.01,j0+.01,ge-.185,ge,y0,y0+T0),u0(I0,j0-.01,j0+.01,ge-.185,ge,y0)}}for(const pe of sc)Ie(s.painted,pe-.4,pe+.4,.79,ge,0,.31),Ie(s.coir,pe-.36,pe+.36,.84,ge-.05,.31,.32)}{const be=(Ee,Ge,Ce,Ze,Le,Oe,Pt)=>a0(Ee,De,-Le,-Ze,-3.182+Ge,-3.182+Ce,Oe,Pt);be(s.painted,-.503,.503,.146,.204,0,2.035),be(s.ironB,-.405,.405,.201,.21,.025,1.967);const Te=s.timberDark.seed;s.timberDark.seed=15,be(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ee of[-1,1]){const Ge=Ee*.346;be(s.timberDark,Ge-.034,Ge+.034,.227,.249,.05,1.93);const Ce=Ee*.447;be(s.painted,Ce-.043,Ce+.043,.202,.276,0,2.012)}for(const[Ee,Ge]of[[.05,.149],[.699,.788],[1.826,1.93]])be(s.timberDark,-.313,.313,.228,.249,Ee,Ge);s.timberDark.seed=Te,be(s.terra,-.429,.429,.188,.359,.004,.041),be(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[Ie,_e]=pt(De,-.278,-3.182-.327);Q0.push(new fa(.031,10,8).translate(Ie,.969,_e));for(const[Ee,Ge,Ce,Ze]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Le=new dn;Le.moveTo(-Ee,Ce),Le.quadraticCurveTo(0,Ce+.154,Ee,Ce),Le.lineTo(Ee,Ce+Ze),Le.quadraticCurveTo(0,Ce+Ze+.154,-Ee,Ce+Ze),Le.closePath();const Oe=new jn(Le,{depth:Ge+.164,bevelEnabled:!1,curveSegments:18}),[Pt,ee]=pt(De,-Ge,-3.182);Oe.rotateY(Math.atan2(De.ax,De.az)).translate(Pt,0,ee),x.add(Oe),P.push(Oe)}be(s.painted,-.452,.452,.152,.24,1.97,2.084)}const ve=Vr.walls.find(ne=>ne.id==="elena-north-corner-patio-wall");for(let ne=0;ne<2;ne++){const be=ve.points[ne],Te=ve.points[ne+1],Ie=Math.hypot(Te[0]-be[0],Te[1]-be[1]),_e=[(Te[0]-be[0])/Ie,(Te[1]-be[1])/Ie],Ee=[_e[1],-_e[0]],Ge={p:be,d:_e,n:Ee,H:ve.height},Ce=qo(Ge);Ce(s.stucco,ne===1?.012:-.12,Ie,-ve.thickness,0,0,ve.height),Ce(s.painted,-.14,Ie+.14,-ve.thickness-.03,.04,ve.height,ve.height+.065);const Ze=(Le,Oe=0)=>[be[0]+Le*_e[0]+Oe*Ee[0],be[1]+Le*_e[1]+Oe*Ee[1]];if(ne)L4(s,Ge,n,t,h,Tr.lamp.out+ve.thickness/2);else{const{centre:Le,y:Oe,tileW:Pt,words:ee,gap:Pe}=Tr.sign,[ge,pe]=Ze(Le-.04);u.push({x:ge,z:pe,y:Oe,nx:Ee[0],nz:Ee[1],text:ee.join(" "),w:ee.join("").length*Pt+2*Pe});const ue=ve.doors[0],Qe=Math.hypot(ue.at[0]-be[0],ue.at[1]-be[1]);for(let m0=0;m0<10;m0++){const u0=Qe+ue.width*(m0/10-.5);Ce(s.timberDark,u0,u0+ue.width/10-.003,0,.046,0,ue.height)}Ce(s.ironB,Qe-.07,Qe-.035,.04,.1,1.07,1.14)}for(const Le of Tr.climbers.filter(Oe=>Oe.segment===ne))i.push({p:Ze(Le.from),q:Ze(Le.to),n:Ee,top:Le.base+Le.height-.17,base:Le.base,stemAt:ne===0?.36:void 0})}const de=U0.doorWidth/2;a0(s.painted,m,-2.5/2,U0.wallWidth/2,-.09,.09,0,U0.wallHeight+U0.rise);const Be=s.painted.seed,we=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const ne of U0.steps){a0(s.painted,m,-ne.width/2,ne.width/2,ne.front,ne.back,0,ne.top-.02),a0(s.painted,m,-ne.width/2+.001,ne.width/2-.001,ne.front+.002,ne.back-.001,ne.top-.02,ne.top-.003);for(let be=0;be<6;be++){const Te=ne.width*(be/6-.5);a0(s.terra,m,Te,Te+ne.width/6-.004,ne.front,ne.back-.004,ne.top-.02,ne.top)}}s.painted.seed=Be,s.terra.seed=we;{const{height:ne,ring:be}=U0.bed,[Te,Ie]=U0.steps,[_e,Ee]=xe(m,be[0][0],be[0][1]),[Ge,Ce]=xe(m,...pt(g0,0,.92)),Ze=Ie.width/2,Le=Te.width/2+.14,Oe=-.18/2,Pt=(ue,Qe)=>pt(m,ue,Qe),ee=[Pt(Ze,Oe),Pt(Ze,Ie.back),Pt(Ze,Te.back),Pt(Le-.003,Te.back),Pt(Le-.003,Ce-.003),Pt(Ge,Ce-.003),Pt(Ge,Oe)],Pe=(ue,Qe,m0)=>s.painted.quad([Qe[0],m0,Qe[1]],[ue[0],m0,ue[1]],[ue[0],ne,ue[1]],[Qe[0],ne,Qe[1]]);Pe(ee[1],ee[2],Ie.top-.02);for(let ue=2;ue<ee.length-1;ue++)Pe(ee[ue],ee[ue+1],ue===2?Te.top-.02:-.012);const ge=ne-.06,pe=[Pt(Le+.035,Ee+.105),Pt(Le+.035,Te.back+.035),Pt(_e+.014,Te.back+.035),Pt(_e+.014,Oe-.11),Pt(Ge-.06,Oe-.11),Pt(Ge-.06,Ee+.105)];s.painted.horizontal(ee,ne,!0,void 0,[pe]);for(let ue=0;ue<pe.length;ue++)Pe(pe[ue],pe[(ue+1)%pe.length],ge);s.coir.horizontal(pe,ge)}{const{ring:ne,height:be}=U0.eastPlanter,[,,[Te],[,Ie],[_e]]=ne.map(([ue,Qe])=>xe(m,ue,Qe)),[Ee,Ge,Ce]=U0.steps,Ze=-Ge.width/2,Le=-.18/2,Oe=(ue,Qe)=>pt(m,ue,Qe),Pt=_e+.12,ee=[Oe(Ze,Le),Oe(Ze,Ce.front),Oe(Ze,Ge.back-.004),Oe(Ze,Ee.back),Oe(-Ee.width/2,Ee.back),Oe(Te,Ee.back),Oe(Te,Ie+.03),Oe(Te-.009,Ie+.009),Oe(Te-.03,Ie),Oe(Pt,Ie),Oe(Pt,-1.119),Oe(_e-.018,-1.119),Oe(_e-.018,Le),Oe(-2.5/2,Le)],Pe=(ue,Qe,m0)=>{for(let u0=0;u0<m0;u0++){const[L0,n0]=ue[u0],[R0,_0]=ue[(u0+1)%ue.length],B0=Qe[u0]??-.012;B0>=be||s.painted.quad([L0,B0,n0],[R0,B0,_0],[R0,be,_0],[L0,be,n0])}};Pe(ee,[Ce.top,Ge.top-.02,Ge.top,Ee.top-.02],ee.length-1);const ge=[Oe(_e+.1,Ie+.12),Oe(Te,Ie+.12),Oe(Te,Le-.09),Oe(_e+.1,Le-.09)];s.painted.horizontal(ee,be,!0,void 0,[ge]);const pe=be-.065;Pe(ge,ge.map(()=>pe),ge.length),s.coir.horizontal(ge,pe)}{const ne=U0.rise,be=ne+U0.doorHeight,Te=de-.054,Ie=Te-.077,_e=s.timberDark,Ee=_e.seed,Ge=(ue,Qe,m0)=>{const[u0,L0]=pt(m,ue,Qe);return[u0,m0,L0]},Ce=[[ne+.009,ne+.124],[ne+.67,ne+.819],[be-.168,be-.079]];a0(_e,m,-de,de,-.098,-.086,ne,be);for(const[ue,Qe]of[[Ce[0][1],Ce[1][0]],[Ce[1][1],Ce[2][0]]]){const m0=Qe-ue,u0=He+As+.1;_e.seed=-m0;for(let L0=0;L0<4;L0++){const n0=Ie*(L0*.5-1),R0=n0+Ie*.5,_0=(A0,I0)=>[L0%2?.106-A0:A0,u0+(L0<2?I0:m0-I0)],B0=(A0,I0,$o,Io,T0,y0)=>_e.quadUV(Ge(A0,I0,ue),Ge(A0,I0,Qe),Ge(Io,T0,Qe),Ge(Io,T0,ue),_0($o,0),_0($o,m0),_0(y0,m0),_0(y0,0));B0(n0,-.098,0,n0+.005,-.108,.003),B0(n0+.005,-.108,.003,R0-.005,-.108,.103),B0(R0-.005,-.108,.103,R0,-.098,.106)}}_e.seed=Ee;for(const ue of[-1,1]){const Qe=(m0,u0,L0,n0)=>a0(_e,m,ue>0?m0:-u0,ue>0?u0:-m0,L0,-.097,ne,n0);Qe(Ie,Te,-.13,be-.079),Qe(Te+.009,de,-.125,be-.046),Qe(Te+.017,Te+.032,-.142,be-.061)}a0(_e,m,-de,de,-.125,-.097,be-.046,be),a0(_e,m,-Te-.032,Te+.032,-.142,-.097,be-.061,be-.046),_e.horizontal(E0(m,-Te-.032,Te+.032,-.142,-.098),be-.061,!1);for(const[ue,Qe]of Ce){const m0=(u0,L0,n0,R0)=>_e.quadUV(Ge(-Ie,L0,u0),Ge(-Ie,R0,n0),Ge(Ie,R0,n0),Ge(Ie,L0,u0),[u0,0],[n0,0],[n0,2*Ie],[u0,2*Ie]);m0(ue,-.098,ue,-.124),m0(ue,-.124,ue+.007,-.13),m0(ue+.007,-.13,Qe-.007,-.13),m0(Qe-.007,-.13,Qe,-.124),m0(Qe,-.124,Qe,-.098)}const Ze=-Te+.041,Le=ne+.81;a0(s.ironB,m,Ze-.017,Ze+.017,-.141,-.128,Le-.126,Le+.058),a0(s.ironB,m,Ze-.009,Ze+.009,-.18,-.139,Le-.009,Le+.009),a0(s.ironB,m,Ze-.012,Ze+.079,-.184,-.17,Le-.009,Le+.009);const[Oe,Pt]=pt(m,Ze+.049,-.129),ee=new at(-m.cx,0,-m.cz),Pe=new Es().setFromUnitVectors(new at(0,1,0),ee),ge=_s([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(ge.applyQuaternion(Pe).translate(Oe,Le-.091,Pt));for(const ue of[-de-U0.frame.width,de])a0(s.painted,m,ue,ue+U0.frame.width,-.15,.1,0,2.36);a0(s.painted,m,-de,de,-.15,.1,be,2.36),s.painted.horizontal(E0(m,-de,de,-.15,-.125),be,!1);const pe=(ue,Qe,m0,u0,L0)=>{const n0=_0=>{const B0=ue*(_0/8-1),A0=.0275*(1+Math.cos(Math.PI*B0/ue)),I0=($o,Io)=>{const[T0,y0]=pt(m,B0,$o);return[T0,Io+A0,y0]};return[I0(Qe-.06,u0),I0(-Qe,u0),I0(-Qe,m0),I0(Qe-.06,m0)]};let R0=n0(0);s.painted.quad(R0[0],R0[1],R0[2],R0[3]);for(let _0=1;_0<=16;_0++){const B0=n0(_0);for(let A0=L0?0:1;A0<4;A0++){const I0=(A0+1)%4;s.painted.quad(R0[A0],B0[A0],B0[I0],R0[I0])}R0=B0}s.painted.quad(R0[3],R0[2],R0[1],R0[0])};pe(U0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),pe(U0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const te=Vr.walls.find(ne=>ne.id==="cervantes-north-garden-wall-west"),[We,o0]=te.points,Je=c0(o0,[We[0]-o0[0],We[1]-o0[1]]),v0=Math.hypot(We[0]-o0[0],We[1]-o0[1]);a0(s.painted,Je,0,v0,-.11,.11,0,te.height+b0),a0(s.painted,Je,0,v0,-.14,.14,te.height+b0,te.height+b0+.065);for(const ne of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:pt(Je,ne,-.13),q:pt(Je,ne+2.12,-.13),n:[-Je.cx,-Je.cz],top:2.75,base:1.25,copingTop:te.height+b0+.065});for(const ne of[-.535,-.175])a0(s.ironB,g0,-1.015,-.665,ne-.175,ne+.175,0,.004),a0(e,g0,-1.004,-.676,ne-.164,ne+.164,.004,.006);Xo.forEach((ne,be)=>{const Te=b0*(be+1)/Xo.length,[Ie,_e,Ee,Ge]=E0(g0,ne,Xo[be+1]??No,.02,.78),Ce=(Ze,Le,Oe=0)=>s.painted.quad([Ze[0],Oe,Ze[1]],[Le[0],Oe,Le[1]],[Le[0],Te,Le[1]],[Ze[0],Te,Ze[1]],0,Oe);Ce(_e,Ie),Ce(Ge,Ee),Ce(Ie,Ge,b0*be/Xo.length),be===Xo.length-1&&Ce(Ee,_e),a0(e,g0,ne-.016,ne+.095,.01,.78,Te-.043,Te+.004)})}Zu(s,t,n,u,i);const $t=po,se=6.05;a0(s.stucco,$t,Ps,ls,-N0-.3,-N0,0,se),a0(s.stucco,$t,Ps,ls,N0,N0+.3,0,se),a0(s.painted,$t,Ps,ls,-N0,N0,Ds,Ds+.25),a0(s.stucco,$t,Ps,ls,-N0-.3,N0+.3,se-.2,se),s.soffit.horizontal(E0($t,Ps,ls,-N0,N0),Ds,!1),P.push(ra($t,Ps-.3,N0+.3,0,se,N0-.1,b0+1.48,.3)),P.push(ra($t,ls-.3,N0+.3,0,se,1.1,b0+1.73,.3));{const[st,yt]=pt($t,3.4,0);gi(s,$t,3.4,Ds),a.push({x:st,y:Ds-.39,z:yt}),h.push({x:st,y:Ds-.39,z:yt,hanging:!0});const gt=pt($t,Ps-.3,-N0-.3),_t=pt($t,Ps-.3,N0+.3),Ft=_t[0]-gt[0],Rt=_t[1]-gt[1],Nt=Math.hypot(Ft,Rt),ae=[Ft/Nt,Rt/Nt];g1(s,{p:gt,d:ae,n:[-$t.ax,-$t.az],len:Nt,H:se});const Jt=pt($t,1.68,N0-.01);u.push({x:Jt[0],y:b0+1.74,z:Jt[1],nx:-$t.cx,nz:-$t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ce of[-1,1]){const oe=(ve,de,Be,we,te,We,o0)=>a0(ve,$t,de,Be,ce*N0-Math.max(ce*we,ce*te),ce*N0-Math.min(ce*we,ce*te),b0+We,b0+o0);oe(s.painted,Ps,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ve of[2.33,3.11]){oe(s.timber,ve,ve+.76,.084,.11,.11,2.22);for(const[de,Be]of[[.2,.86],[.97,2.13]])oe(s.timberDark,ve+.08,ve+.68,.11,.132,de,Be),oe(s.timber,ve+.11,ve+.65,.132,.145,de+.035,Be-.035)}for(const ve of[3.02,3.16])oe(s.ironB,ve,ve+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ve=0;ve<18;ve++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*ve,1.08+.055*ve);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const st=hs.find(ve=>ve.id==="miguel-inner"),yt=st.pts[st.pts.length-2],gt=st.pts[st.pts.length-1],_t=c0(yt,[gt[0]-yt[0],gt[1]-yt[1]]),Ft=Math.hypot(gt[0]-yt[0],gt[1]-yt[1]);P.push(ra(_t,Ft-.6,2.6,0,3.6,.85,b0+2,.35));for(const ve of[-1,1]){const de=(te,We,o0,Je,v0,ne,be)=>a0(te,to,We,o0,ve>0?Je:-v0,ve>0?v0:-Je,b0+ne,b0+be);de(s.painted,-.36,is-.94,1.27,1.55,0,3.4),de(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const te of[1.14,1.85]){for(const[We,o0]of[[.12,.84],[.95,2.15]])de(s.timber,te,te+.65,1.18,1.2,We,o0);de(s.ironB,te+.53,te+.58,1.13,1.19,.89,.95)}de(s.painted,1.03,2.63,1.03,1.265,0,.08);const Be=pt(to,is-1,ve*.54),we=pt(to,is-1,ve*1.7);i.push({p:Be,q:we,n:[-to.ax,-to.az],top:3.28,base:2.48})}s.soffit.horizontal(E0(to,-.35,is,-1.27,1.27),Ds,!1),a0(s.painted,to,-.35,is,-1.4,1.4,Ds,Ds+.24);for(const ve of[2.55,7.35])gi(s,to,ve,Ds);for(const ve of[-1,1]){const de=1.27*ve,Be=Math.min(de,de-ve*.05),we=Math.max(de,de-ve*.05);a0(s.timberDark,to,6.35,7.26,Be,we,b0,b0+2.14);for(let te=0;te<3;te++)a0(s.timber,to,6.43,7.18,Be-.02,we+.02,b0+.16+te*.63,b0+.71+te*.63)}P.push(ra(to,is-1.18,1.55,0,4,1.05,b0+1.68,.24));const Rt=pt(_t,Ft-.6,2.6),Nt=pt(_t,Ft-.6,-2.6),ae=Nt[0]-Rt[0],Jt=Nt[1]-Rt[1],ce=Math.hypot(ae,Jt),oe=[ae/ce,Jt/ce];g1(s,{p:Rt,d:oe,n:[oe[1],-oe[0]],len:ce,H:3.6})}const qe=(st,yt)=>{const[gt,_t]=xe(g0,st,yt);return gt>-.95&&gt<4.3&&_t<0},Fe=(st,yt)=>S2(p,st,yt),Re=(st,yt)=>ns(Yo[1],st,yt,.35)||ns(Yo[2],st,yt,.35)||ns(Yo[3],st,yt,.35)||ns(Yo[0],st,yt,.1);for(const st of hs){let yt=0;for(let gt=0;gt+1<st.pts.length;gt++){const _t=st.pts[gt],Ft=st.pts[gt+1],Rt=Math.hypot(Ft[0]-_t[0],Ft[1]-_t[1]),Nt=[(Ft[0]-_t[0])/Rt,(Ft[1]-_t[1])/Rt];for(const ae of[-1,1]){const Jt=[-Nt[1]*ae,Nt[0]*ae],ce=.3;let oe=null,ve=null;const de=we=>{if(oe===null)return;const te=oe,We=we,o0=_t[0]+Nt[0]*((te+We)/2)+Jt[0]*(st.hw+.06),Je=_t[1]+Nt[1]*((te+We)/2)+Jt[1]*(st.hw+.06),v0=hl(o0,Je);if(st.id==="cervantes"&&ae>0&&(gt===2||gt===1&&te>Rt-1.3)){oe=null;return}if(st.id==="cervantes"&&gt===1&&ae<0&&Math.abs(We-12.6)<.01&&te<11.28){const ne=(Oe,Pt,ee)=>[_t[0]+Nt[0]*Oe+Jt[0]*Pt,ee,_t[1]+Nt[1]*Oe+Jt[1]*Pt],be=[[te,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Oe,Pt,ee,Pe])=>[ne(Oe,Pt,0),ne(Oe,ee,0),ne(Oe,Pt,Pe),ne(Oe,ee,Pe)]),[Te,Ie,_e,Ee]=be[0];s.painted.quad(Ie,Te,_e,Ee);for(let Oe=1;Oe<be.length;Oe++){const[Pt,ee,Pe,ge]=be[Oe-1],[pe,ue,Qe,m0]=be[Oe];s.painted.quad(Pt,pe,Qe,Pe),s.painted.quad(ue,ee,ge,m0),s.painted.quad(ge,Pe,Qe,m0)}const[Ge,Ce,Ze,Le]=be[be.length-1];s.painted.quad(Ge,Ce,Le,Ze),oe=null;return}if(st.id==="cervantes"&&gt===2){const ne=(Te,Ie,_e)=>[_t[0]+Nt[0]*Te+Jt[0]*Ie,_e,_t[1]+Nt[1]*Te+Jt[1]*Ie],be=[te,...te<No&&We>No?[No]:[],We];for(let Te=1;Te<be.length;Te++){const Ie=be[Te-1],_e=be[Te],Ee=.18+b0*Math.min(1,Ie/No),Ge=.18+b0*Math.min(1,_e/No),Ce=ae>0?.75:.87,Ze=1.62-Ce;s.painted.quad(ne(Ie,Ce,Ee),ne(Ie,Ze,Ee),ne(_e,Ze,Ge),ne(_e,Ce,Ge)),s.painted.quad(ne(Ie,Ce,0),ne(Ie,Ce,Ee),ne(_e,Ce,Ge),ne(_e,Ce,0)),s.painted.quad(ne(_e,Ze,0),ne(_e,Ze,Ge),ne(Ie,Ze,Ee),ne(Ie,Ze,0))}oe=null;return}s.painted.obox(o0,Je,Nt[0],Nt[1],We-te,.12,0,v0+.2),oe=null},Be=we=>{if(ve===null)return;const te=ve,We=we;if(We-te>.5){const o0=st.front+.13,Je=_t[0]+Nt[0]*((te+We)/2)+Jt[0]*o0,v0=_t[1]+Nt[1]*((te+We)/2)+Jt[1]*o0,ne=gt===2&&ae<0&&Math.abs(te-4.2)<.01&&We===Rt,be=st.id==="cervantes"&&(ne||ki(Je,v0))?os([s.stucco.idx,s.painted.idx]):void 0,Te=1.85;s.stucco.obox(Je,v0,Nt[0],Nt[1],We-te,.26,-.02,Te),s.painted.obox(Je,v0,Nt[0],Nt[1],We-te+.02,.32,Te,Te+.06),s.painted.obox(Je,v0,Nt[0],Nt[1],We-te,.2,Te+.06,Te+.12),be==null||be();const Ie=[_t[0]+Nt[0]*te+Jt[0]*st.front,_t[1]+Nt[1]*te+Jt[1]*st.front],_e=[_t[0]+Nt[0]*We+Jt[0]*st.front,_t[1]+Nt[1]*We+Jt[1]*st.front];i.push({p:Ie,q:_e,n:[-Jt[0],-Jt[1]],top:Te+.1})}ve=null};for(let we=0;we<Rt;we+=ce){const te=we+ce/2,We=_t[0]+Nt[0]*te+Jt[0]*(st.hw+.06),o0=_t[1]+Nt[1]*te+Jt[1]*(st.hw+.06);let Je=!Fe(We,o0)&&!Re(We,o0);for(const Pe of hs)Pe!==st&&Mn(Pe,We,o0).d<Pe.hw+.1&&(Je=!1);for(const Pe of Yo)ns(Pe,We,o0,.05)&&(Je=!1);We>x0.x0&&We<x0.x1&&o0>x0.z0&&o0<x0.z1&&(Je=!1);const v0=st.id==="pool-link"||st.id==="elena-north"&&te<mh+8.8,ne=st.id==="cervantes"&&ae>0&&Math.abs(xe(m,We,o0)[0])<.72,be=st===vh||st===wa&&(yt+te>27.4||yt+te<(ae>0?18.6:10)),Te=st.id==="cervantes"&&ae<0&&qe(We,o0);(ne||v0||be||Te)&&(Je=!1);const Ie=st.id==="cervantes"&&ki(We,o0);Je&&!Ie&&oe===null&&(oe=we),(!Je||Ie)&&de(we);const _e=_t[0]+Nt[0]*te+Jt[0]*(st.front+.15),Ee=_t[1]+Nt[1]*te+Jt[1]*(st.front+.15);let Ge=!Fe(_e,Ee)&&!Re(_e,Ee)&&!Ci(_e,Ee,.3);for(const Pe of hs)Pe!==st&&Mn(Pe,_e,Ee).d<Pe.front+.05&&(Ge=!1);Math.hypot(_e+145.08,Ee-52.69)<3.3&&(Ge=!1),(be||Te||v0||st.id==="elena-north"&&ae>0&&te>33||st.id==="cervantes"&&ae>0&&yt+te>12.5)&&(Ge=!1),Ge&&ve===null&&(ve=we),Ge||Be(we);const Ce=(st.hw+.15+st.front)/2,Ze=_t[0]+Nt[0]*te+Jt[0]*Ce,Le=_t[1]+Nt[1]*te+Jt[1]*Ce,[Oe,Pt]=xe(g0,Ze,Le);!(Oe>-.8&&Oe<4.2&&Pt<-.7&&Pt>-3)&&Je&&!Fe(Ze,Le)&&!Ci(Ze,Le,.1)&&Math.round(te/ce)%2===0&&f.push({x:Ze,z:Le,nx:Jt[0],nz:Jt[1],width:st.front-st.hw-.2,lane:st.id,s:yt+te})}de(Rt),Be(Rt)}yt+=Rt}}{const[st,yt]=$n.outline,gt=Nt=>st[0]+(Nt-st[1])*(yt[0]-st[0])/(yt[1]-st[1]),_t=x0.z1,Ft=_t+.2,Rt=[[x0.x0,_t],[x0.x0,Ft],[gt(Ft),Ft],[gt(_t),_t]];s.painted.horizontal(Rt,.5),Rt.forEach(([Nt,ae],Jt)=>{const[ce,oe]=Rt[(Jt+1)%Rt.length];s.painted.quad([Nt,0,ae],[ce,0,oe],[ce,.5,oe],[Nt,.5,ae])})}Ku(s),ap(s),ip(n,t);const Zt=(st,yt,gt=!0,_t="")=>{if(!st.vertexCount)return;const Ft=new r0(st.build(),yt);Ft.castShadow=gt,Ft.receiveShadow=!0,Ft.name=_t,n.add(Ft)};Zt(xt,Ue({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Zt(ye,Ue({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
  vec2 centre = axis*(${ro.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Zt(r,Sh(),!0,"eva-whitewash"),P4(s),Y4(s);const Ut=Xf(s);Ut.seed=3170;for(const[st,yt,gt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const _t=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Ut.horizontal(_t.map(([Ft,Rt])=>pt(De,-st-Rt*gt,-3.182+Ft*yt)),.005)}Zt(Ut,Zf(),!0,"north-pool-north-patios"),Zt(wi(s,!0),Ue({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Zt(wi(s),Ue({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Zt(wi(s,!1,!0),Ue({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Zt(s.stucco,t.stucco,!0,"stucco"),Zt(s.painted,t.painted,!0,"painted"),Zt(s.glass,t.glass,!1,"glass"),Zt(s.timber,t.timber,!0,"timber"),Zt(s.timberDark,t.timberDark,!0,"timberDark"),Zt(s.ironG,t.ironGreen,!0,"ironG"),Zt(s.ironB,t.ironBlack,!0,"ironB"),Zt(s.terra,t.terracotta,!0,"terra"),Zt(s.eaveClay,t.pot,!0,"eave-course"),Zt(s.roof,t.roof,!0,"roof"),Zt(s.soffit,t.painted,!1,"soffit"),Zt(s.lantern,t.lanternPane,!1,"lantern"),Zt(s.pane,t.lanternPane,!1,"lantern-panes");{const st=new fa(.032,12,8);for(const yt of a){const gt=new r0(st,t.bulb);gt.position.set(yt.x,yt.y,yt.z),gt.scale.set(1,1.35,1),n.add(gt)}}if(Q0.length){const st=new r0(Js(Q0),t.ironBlack);st.castShadow=!0,st.receiveShadow=!0,st.name="lantern-iron",n.add(st)}if(Na.length){const st=new r0(Js(Na),t.terracotta);st.castShadow=!0,st.receiveShadow=!0,st.name="tile-mouths",n.add(st)}Zt(e,t.junctionStone,!0,"elena-inserts"),Zt(Wt,_4(),!1,"elena-lion-border"),Zt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Zt(s.awning,t.awning,!0,"awnings"),Zt(s.shutterG,t.timberGreen,!0,"shutters-green"),Zt(s.coir,t.coir,!1,"doormats"),Zt(s.hose,t.hose,!0,"hose"),Zt(s.rubber,t.rubber,!1,"rubber");for(const[st,yt]of P.entries()){const gt=new r0(yt,st<2||x.has(yt)?t.painted:t.stucco);gt.castShadow=!0,gt.receiveShadow=!0,n.add(gt)}return{group:n,masses:p,lanterns:h,climbers:i,beds:f,signs:u,bulbs:a}}function Q4(){return{stucco:e2(),stuccoWarm:e2(new me(1,.97,.92),"stuccoWarm"),painted:bf(),glass:Sf(),timber:br(new me(.3,.15,.07),"timber"),timberDark:br(new me(.16,.085,.045),"timberDark"),timberBench:br(new me(.11,.07,.045),"timberBench"),ironGreen:Di(new me(.035,.085,.055),"ironGreen"),ironBlack:Di(new me(.018,.018,.02),"ironBlack"),terracotta:Mf(),rubber:kf(),roof:zf(),leaves:Qc("leaves",.72),bracts:Qc("bracts",.6),fronds:Qc("fronds",.5),bark:ec(),palmBark:ec(new me(.24,.19,.13),"palmbark"),pot:Af(),ceramicBlue:oc(null,new me(.55,.62,.78),"ceramicBlue"),ceramicWhite:oc(null,new me(.8,.8,.76),"ceramicWhite"),coping:If(),steel:Gf(),poolTile:jf(),awning:Pf(),lantern:o2(7),lanternPane:Df(),bulb:o2(55),foliageCore:Ef(),brass:_f(),lawnLime:Ue({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ue({key:"elena-aggregate",surface:Mh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${g0.ox},${g0.oz});
  vec2 axis = vec2(${g0.ax},${g0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Xo[0]} : (course < 2.5 ? ${Xo[1]} : ${Xo[2]});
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
}`}),lawn:Ue({key:"elena-turf",uniforms:{uPoolPlan:{value:uh()}},surface:`
${ph}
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
}`}),cushion:Ga(new me(.72,.68,.6),"cushion"),lounger:Ga(new me(.75,.74,.72),"loungerframe"),lifeRing:Ga(new me(.75,.12,.06),"lifering"),lifeRingWhite:Ga(new me(.8,.8,.78),"liferingw"),soil:Ga(new me(.12,.08,.05),"soil"),timberGreen:br(new me(.035,.11,.06),"timberGreen"),coir:qf(),hose:Ga(new me(.03,.22,.06),"hose"),soilMound:Wf()}}const $i=.104,V1=.287,td=.066;function t6(){return Ue({key:"north-pool-coping",surface:`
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
}`})}function e6(t,o,e){const{water:n,id:r}=o,s=new Ye,a=new Ye,h=new Ye;h.horizontal(n,cf);const i=n.map(([m,u],c)=>{const[l,p]=n[(c+n.length-1)%n.length],[v,d]=n[(c+1)%n.length],g=Math.hypot(d-p,v-l);return(b,y)=>[m+(d-p)*b/g,y,u-(v-l)*b/g]});let f=0;for(let m=0;m<n.length;m++){const u=(m+1)%n.length,c=i[m],l=i[u],p=f+Math.hypot(n[m][0]-n[u][0],n[m][1]-n[u][1]);a.quadUV(c(0,-.4),l(0,-.4),l(0,0),c(0,0),[f,-.4],[p,-.4],[p,0],[f,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<v.length;d++){const g=v[d-1],b=v[d];s.quadUV(c(...g),l(...g),l(...b),c(...b),[f,0],[p,0],[p,.03],[f,.03])}f=p}for(const[m,u,c]of[[a,e.poolTile,"mosaic"],[s,r==="north"?t6():e.coping,"coping"],[h,Tf(o),"water"]]){const l=new r0(m.build(),u);l.name=r+"-"+c,l.receiveShadow=!0,l.castShadow=c==="coping",t.add(l)}}function o6(){const t=Ue({key:"north-pool-steel",uniforms:{uCourtSkyGain:p0.uSkyGain,uCourtSun:p0.uSunIntensity},surface:`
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
}`}),o=t.onBeforeCompile;return t.onBeforeCompile=function(e,n){o.call(this,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`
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
#include <lights_fragment_end>`)},t}const I2=[0,1,3.79,4.77,5.46,5.91,6.37,6.87,7.66,8.64,9.78,10.95,12,13,14.08,15.14,16.11,17,17.83,18.56,19.29,19.94,20.75,21.79,23.15,25];class s6 extends Ws{getUtoTmapping(o,e){const n=o*35,r=Math.floor(n);return n>1&&n<25&&(o=Ne.lerp(I2[r],I2[r+1],n-r)/35),super.getUtoTmapping(o,e)}}function n6(t,o,e=t.steel){const n=new So;n.name="pool-gardens";const r=[];for(const v of o)e6(n,v,t);const s=[],a=[],h=v=>v.id==="north"?a:s,i=(v,d,g=.022,b=Ws)=>{const y=new b(d.map(k=>new at(...k))),S=new kn(y,d.length*7,g,10,!1);return v.push(S),S},f=(v,d,g)=>{if(v===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new uc(b.map(([y,S])=>new W0(y,S)),24).translate(d,0,g));return}v.push(new Ro(.055,.07,.028,16).translate(d,.014,g))};function m(v,d,g,b){const[y,S]=b,k=g[0]-d[0],z=g[1]-d[1],w=Math.hypot(k,z);let x=[];for(const A of[-1,1]){const[E,j]=A<0?d:g,I=y+k*A/2,_=S+z*A/2;f(v,E,j);const G=v===a?s6:Ws,T=i(v,[[E,0,j],[E,.59,j],[(E+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]],.022,G);v===a&&A<0&&(x=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:E,z:j,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let E=y,j=S;if(v===a){const I=x.findIndex(R=>R.y<=A),_=x[I-1],G=x[I],T=_.clone().lerp(G,(A-_.y)/(G.y-_.y));E=T.x+k/2,j=T.z+z/2}v.push(new ts(w,.028,.1).rotateY(-Math.atan2(z,k)).translate(E,A,j))}}for(const v of o)for(const d of v.ladders??[])m(h(v),...d);for(const v of o){const{steps:d}=v;if(!d)continue;const{start:[g,b],forward:[y,S]}=d;for(const k of[-.35,.35]){const z=(x,P)=>[g+x*y-k*S,P,b+x*S+k*y],w=z(-.35,0);f(h(v),w[0],w[2]),i(h(v),[w,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:w[0],z:w[2],r:.08})}}for(const[v,d]of o.flatMap(g=>g.showers??[]))f(s,v,d),i(s,[[v,0,d],[v,1.8,d],[v-.03,1.99,d],[v-.19,2.13,d],[v-.33,2.13,d],[v-.36,2.09,d]],.024),s.push(new Ro(.031,.068,.046,20).translate(v-.36,2.07,d)),s.push(new Ro(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,d)),r.push({x:v,z:d,r:.07});const u=[],c=[];for(const[v,d]of o.flatMap(g=>g.covers??[]))u.push(new Ro(.14,.14,.008,48).translate(v,.004,d)),c.push(new Ro(.012,.012,.003,12).translate(v+.08,.009,d));for(const[v,d]of o.flatMap(g=>g.drains??[])){const g=new Ye;g.box(v-.19,0,d-.19,v+.19,.006,d+.19),u.push(g.build()),c.push(new Ro(.15,.15,.006,48).translate(v,.009,d));for(const b of[.054,.079,.104,.129])s.push(new mn(b,.004,6,48).rotateX(Math.PI/2).translate(v,.013,d));for(let b=0;b<4;b++)s.push(new ts(.27,.005,.008).rotateY(b*Math.PI/4).translate(v,.014,d));s.push(new Ro(.042,.042,.01,24).translate(v,.015,d))}for(const[v,d]of[[u,t.coping],[c,t.ironBlack]]){if(!v.length)continue;const g=new r0(Js(v),d);g.receiveShadow=!0,n.add(g)}const l=[],p=[];for(const v of o)for(const[d,g]of v.rings??[]){const{centre:b}=v,y=h(v),S=Math.atan2(b[0]-d,b[1]-g);f(y,d,g),y.push(new Ro(.025,.031,1.23,12).translate(d,.615,g));const k=z=>z.translate(0,0,$i).rotateY(S).translate(d,.92,g);y.push(new ts(.042,.04,.21).rotateY(S).translate(d+.08*Math.sin(S),1.135,g+.08*Math.cos(S))),l.push(k(new mn(V1,.064,14,56)));for(let z=0;z<4;z++)p.push(k(new mn(V1,td,14,6,.32).rotateZ(z*Math.PI/2-.16))),p.push(k(new mn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:d,z:g,r:.13})}for(const[v,d]of[[s,t.steel],[a,e],[l,t.lifeRing],[p,t.lifeRingWhite]]){if(!v.length)continue;const g=new r0(Js(v),d);g.castShadow=g.receiveShadow=!0,n.add(g)}return{group:n,obstacles:r}}const a6=(yn.rings??[]).map(([t,o])=>{const e=Math.atan2(yn.centre[0]-t,yn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+$i*n,z:o+$i*r,ax:r,az:-n}});function _2(t,o){const e=td+.2;for(const n of a6){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=V1+e)continue;const a=xo(r*n.ax+s*n.az,-V1,V1),h=r-a*n.ax,i=s-a*n.az,f=Math.hypot(h,i);if(f>=e)continue;if(f===0)return[t,o];const m=(e+1e-6)/f-1;return[t+h*m,o+i*m]}}function r6(t){const o=o6(),{group:e,obstacles:n}=n6(t,[yn,yc],o);c6({group:e,obstacles:n},t,o);const r=new Ye;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])r.box(m,.14,.402,m+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const u=.159+.038*m,c=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([d,g])=>[v,u+s*d-a*g,.4275+a*d+s*g]),l=c(-.481),p=c(.481);for(let v=0;v<4;v++){const d=(v+1)%4;r.quad(l[v],p[v],p[d],l[d])}}const h=Ue({key:"north-pump",uniforms:{uApronSun:p0.uSunIntensity},surface:`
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
}`}),i=h.onBeforeCompile;h.onBeforeCompile=function(m,u){i.call(this,m,u),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const f=new r0(r.build(),h);return f.position.set(-171.28,0,19.6),f.rotation.y=Ne.degToRad(40.1),f.castShadow=f.receiveShadow=!0,e.add(f),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function c6(t,o,e){const n=[],r=(p,v,d,g=0)=>new Ro(p,p,d-v,16).translate(0,(v+d)/2,g);n.push(new Ro(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Ro(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new kn(new Ws([new at(0,.36,.02),new at(0,.36,.1),new at(0,.35,.118),new at(0,.31,.13)]),10,.012,10,!1));const s=new mn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new uc([new W0(.05,1.9),new W0(.058,1.9),new W0(.048,1.94),new W0(.026,1.98),new W0(.024,1.98)],20).translate(0,0,.38),h=Js([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),i=r(.052,1.895,1.901,.38);for(const p of mo.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,d]=p.at,g=new So,b=Ne.degToRad(p.id==="np-shower-north-w"?-27:27),y=new r0(Js([...n,h.clone().rotateY(b)]),e),S=new r0(i.clone().rotateY(b),o.ironBlack);for(const k of[y,S])k.castShadow=k.receiveShadow=!0,g.add(k);g.name=p.id,g.position.set(v,0,d),g.rotation.y=Ne.degToRad(p.turn),t.group.add(g),t.obstacles.push({x:v,z:d,r:.085})}const f=mo.hatches.find(p=>p.id==="np-east-deck-hatch"),[m,u]=f.size,c=Ue({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${m},${u});
  vec2 edge = vec2(${m},${u})*.5-abs(q);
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
}`}),l=new r0(new $r(m,u).rotateX(-Math.PI/2),c);l.name=f.id,l.rotation.y=Ne.degToRad(f.turn),l.position.set(f.at[0],0,f.at[1]),l.receiveShadow=!0,t.group.add(l)}const i6=`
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
}`,l6=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function h6(t){const o=new So;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let p=0;p<r.n;p++)a[p*4]=Math.random(),a[p*4+1]=Math.random(),a[p*4+2]=Math.random(),a[p*4+3]=Math.random();const h=new uo;h.setAttribute("position",new $1(s,3)),h.setAttribute("aSeed",new $1(a,4));const i=r.a1-r.a0,f=r.c1-r.c0,m=new Ji({vertexShader:i6,fragmentShader:l6,uniforms:{uTime:p0.uTime,uSunColor:p0.uSunColor,tShadow:{value:null},uShadowMat:{value:new H0},uBoxMin:{value:new at(0,r.y0,0)},uBoxSize:{value:new at(i,r.y1-r.y0,f)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:a3,depthWrite:!1,transparent:!0}),u=new r3(h,m);u.frustumCulled=!1;const[c,l]=pt(r.f,r.a0,r.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new at(r.f.ax,0,r.f.az),new at(0,1,0),new at(r.f.cx,0,r.f.cz)),u.matrix.setPosition(c,0,l),u.renderOrder=20,o.add(u),e.push(m)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(r.shadow.matrix),h.uniforms.uPx.value=s,h.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function d6(t,o,e){const n=new So;n.name="world";const r=Q4(),s=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=yf(Ff(Vf)),h=new r0(su(Ih),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new uo,W=[[1,ms,-l0,.12],[ro.level.rampLength,ms,.12,l0],[ms,eo.a1,-eo.hw,eo.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],N=[];for(const[F,H,K,ft]of W){const xt=C.length/3;for(const[Wt,Tt]of[[F,K],[H,K],[H,ft],[F,ft]]){const[Ct,jt]=pt(ke,Wt,Tt);C.push(Ct,He,jt)}N.push(xt,xt+2,xt+1,xt,xt+3,xt+2)}if(D.setAttribute("position",new P0(C,3)),D.setAttribute("normal",new P0(C.map((F,H)=>H%3===1?1:0),3)),D.setAttribute("uv",new P0(new Array(C.length/3*2).fill(0),2)),D.setIndex(N),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let F=0;F<N.length;F+=3)[N[F+1],N[F+2]]=[N[F+2],N[F+1]];D.setIndex(N),D.computeVertexNormals()}const B=new r0(D,a);B.receiveShadow=!0,n.add(B)}await s();const i=new Ye,f=(D,W,C,N,V,B,F=B)=>{const H=(K,ft,xt)=>{const[Wt,Tt]=pt(D,K,ft);return[Wt,xt,Tt]};i.quad(H(W,N,B),H(W,V,B),H(C,V,F),H(C,N,F))},m=-1.075;f(g0,0,No,m,.02,0,b0);const[u,c]=pt(g0,0,m),[l,p]=pt(g0,No,m),v=[-g0.cx,0,-g0.cz];i.tri(i.vertex([u,0,c],v,0,0),i.vertex([l,b0,p],v,No,b0),i.vertex([l,0,p],v,No,0)),Xo.forEach((D,W)=>f(g0,D,Xo[W+1]??No,.02,.78,b0*(W+1)/Xo.length)),n.add(Ou(r,a)),n.add(nu(r)),n.add(ou(r,a)),n.add(cu(r,e.foliageDensity)),n.add(bu(r)),n.add(qu(r)),f(g0,No,H2,-1.12,1.12,b0);const d=(D,W=!1)=>{const C=F=>xe(g0,...pt(po,F,D))[1],N=W?ls:(-1.12-C(0))/(C(1)-C(0)),[V,B]=pt(po,N,D);return[V,b0+(W?.001:0),B]};i.quad(d(-N0),d(N0),d(N0,!0),d(-N0,!0)),f(xs,0,z0.end,-.64,z0.across[0],0,.5),z0.risers.forEach((D,W)=>f(xs,D+la,z0.risers[W+1]??z0.end,z0.across[0],z0.across[1],.5*(W+1)/z0.risers.length)),n.add(Hu(r));const g=hs.find(D=>D.id==="miguel-inner");for(let D=1;D<g.pts.length;D++){const[W,C]=g.pts[D-1],[N,V]=g.pts[D],B=c0([W,C],[N-W,V-C]);f(B,-.07,Math.hypot(N-W,V-C)+.07,-1.15,1.15,b0+5e-4*D)}const b=(D,W)=>{const[C,N]=pt(to,-.35,D);if(W)return[C,b0+.002,N];const B=(-1.5-xe(bo,C,N)[1])/(to.ax*bo.cx+to.az*bo.cz);return[C+to.ax*B,b0,N+to.az*B]};i.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),gh.draw(i);const y=new r0(i.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const S=J4(r);S.signs.push(...Z3),n.add(S.group),n.add(Bu(r)),n.add(Rf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=r6(r);n.add(k.group);const z=p4(r,S);n.add(z.group),await s();const w=[...k.obstacles,...z.obstacles],x=(D,W)=>{if(ep(D,W))return!1;const C=K5(D,W);if(C!==void 0)return C;const[N,V]=xe(ke,D,W);if(N>=eo.a1-.34&&N<=zo.a1&&Math.abs(V)<zo.hw)return!1;const B=N>ms-.55?1.15:l0;let F=N>=-1.38&&N<eo.a1-.34&&Math.abs(V)<B-.22;if(Gi(N,V,.22)&&(F=!0),N>=0&&N<eo.a1&&Math.abs(V)<l0&&!F)return!1;for(const Gt of hs){const re=Mn(Gt,D,W);re.d<=Gt.hw-.05&&re.s>=Gt.walk[0]&&re.s<=Gt.walk[1]&&(F=!0)}if(!F)for(const Gt of Yo)ns(Gt,D,W,-.22)&&(F=!0);!F&&D>x0.x0+.25&&D<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(F=!0),!F&&D>-137.65&&D<-119.7&&W>85.8&&W<99.3&&(F=Qr(D,W)||D>-137.58+Math.max(0,W-89.43)*.45&&D<-121&&W>86.3&&W<98),fu(D,W)&&(F=!0);const[H,K]=xe(sr,D,W);H>=-.56&&H<ca-.22&&Math.abs(K)<.31&&(F=!0);const[ft,xt]=xe(xs,D,W);if(ft>=0&&ft<z0.end&&(xt<-.6||xt>z0.across[1])&&Math.abs(xt)<1.4||ft>2.4&&ft<3.7&&Math.abs(xt)>.61&&Math.abs(xt)<1.4||(F=N3(D,W)||F5(D,W)||Bl(D,W)||(O3(D,W)??F),A3(D,W)||!F&&!S3(D,W))||D<-181&&W>9&&W<25.3&&(V0(D,W,a2)||ws(D,W,a2)<.25)||W>89&&W<101&&D<-134&&D>-140&&(V0(D,W,Li)||ws(D,W,Li)<.22))return!1;const[Wt,Tt]=xe(to,D,W);if(Wt>is-1.39&&Wt<is-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Wt>-.78&&Wt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=xe(De,D,W);if(Qf(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ot,he]=xe(po,D,W);if(Math.abs(Ot-ls+.15)<.36&&Math.abs(he)>.9&&Math.abs(he)<N0+.3||Ot>Ps-.48&&Ot<Ps+.15&&Math.abs(he)>1.14&&Math.abs(he)<1.94||nf(D,W,.38)||sf(D,W,.38)||_2(D,W))return!1;for(const Gt of w)if(Math.hypot(D-Gt.x,W-Gt.z)<Gt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=z4(r,S,e.foliageDensity,(D,W,C)=>Ci(D,W,C),z.balls);n.add(P.group);const A=Bf(P.group,r,e.foliageDensity);for(const D of P.obstacles)w.push(D);await s();const E=[];for(const D of S.lanterns.filter(W=>W.hanging)){const W=new c3(16761993,1.3,6.5,2);W.position.set(D.x,D.y-.9,D.z),W.castShadow=!1,n.add(W),E.push(W)}const j=[];{const[D,W]=pt(ke,ms/2,0);j.push([D,W,ke.ax,ke.az,ms/2,l0,wn,2.4]);const[C,N]=pt(po,(ls+Ps)/2,0),[V,B]=pt(to,is/2,0);j.push([V,B,to.ax,to.az,is/2,1.27,Ds,1.5]),j.push([C,N,po.ax,po.az,(ls-Ps)/2,N0,Ds,2.2])}s1("covered passages",j.length,p0.uCoverA.value.length),j.forEach((D,W)=>{p0.uCoverA.value[W].set(D[0],D[1],D[2],D[3]),p0.uCoverB.value[W].set(D[4],D[5],D[6],D[7])});const I=j.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=eo.a0,W=zo.a1,[C,N]=pt(ke,(D+W)/2,0);I.push({cx:C,cz:N,ax:ke.ax,az:ke.az,halfLen:(W-D)/2,halfWidth:eo.hw+.2,height:3.6,density:.18})}s1("shaft air boxes",I.length,ao.air);const _=(D,W)=>{for(const C of j){const N=D-C[0],V=W-C[1],B=N*C[2]+V*C[3],F=-N*C[3]+V*C[2];if(Math.abs(B)<C[4]&&Math.abs(F)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},G=(D,W)=>{for(const V of Ph.mats){const B=D-V.x,F=W-V.z,H=Math.cos(V.angle),K=Math.sin(V.angle);if(Math.abs(H*B+K*F)<V.along&&Math.abs(-K*B+H*F)<V.across)return"pebble"}const[C,N]=xe(ke,D,W);if(Gi(C,N)&&Math.abs(N)>l0)return"tile";if(C>0&&C<1.65&&N>.12&&N<l0)return"rubber";for(const V of Yo)if(ns(V,D,W)&&V.kind===2)return"glaze";if(Bl(D,W)&&oh(D,W)[0]>=.15)return"tile";if(Qr(D,W)||W>85&&D>-139)return"deck";for(const V of hs)if(Mn(V,D,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=h6([{f:ke,a0:.2,a1:ms,c0:-l0+.05,c1:l0-.05,y0:He+.1,y1:wn-.1,n:1400},{f:ke,a0:ms,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:ji[0],z:ji[1],kind:"pool"},{x:Ti[0],z:Ti[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:S,walkable:x,slide:_2,groundY:hl,surfaceAt:G,coverAt:_,airs:I,lights:E,emitters:R,motes:T}}const f6=2.1,E2=3.8,p6=.75;class u6{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,w,x;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?p6:e.run?E2:f6,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),i=Math.cos(this.yaw),f=Math.sin(this.yaw);let m=a*e.move.y+i*e.move.x,u=h*e.move.y+f*e.move.x;const c=Math.hypot(m,u);c>1&&(m/=c,u/=c);const l=m*s,p=u*s,v=c>.01?7:9;this.vx+=(l-this.vx)*Math.min(1,o*v),this.vz+=(p-this.vz)*Math.min(1,o*v);const d=this.x,g=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,E=this.vz*o/b,j=this.x+A,I=this.z+E;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(w=(z=this.env).slide)==null?void 0:w.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-d,this.z-g);this.speed=o>0?y/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=y*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/E2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),f=Math.sin(n*1.6)*.004*s,m=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+m*i,this.y+r+h+f-this.dip*s,this.z+u*i),o.rotation.order="YXZ";const c=Ne.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,c)}}function G2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let h=0,i=0,f=0;for(let m=0;m<n;m++){const u=Math.random()*2-1;e?(h=.99765*h+u*.099,i=.963*i+u*.2965,f=.57*f+u*1.0526,a[m]=(h+i+f+u*.1848)*.18):a[m]=u}}return r}function m6(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),h=Math.floor(e*n*.25),i=.96+.08*Math.random(),f=.038+.023*Math.random();function m(b,y,S){const k=Math.floor(b*n),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[w,x,P]of z){const A=Math.random()*Math.PI*2,E=2*Math.PI*w*i/n,j=Math.exp(-1/(n*x)),I=2*j*Math.cos(E);let _=y*P*Math.sin(A-E)/j,G=y*P*Math.sin(A);const T=Math.min(s.length,k+8*x*n);for(let R=k;R<T;R++){s[R]+=G*Math.min(1,(R-k)/(.001*n));const D=I*G-j*j*_;_=G,G=D}}}m(0,1,!0),m(f,.48+.15*Math.random(),!1);let u=0;const c=1-Math.exp(-2*Math.PI*2300/n),l=Math.exp(-1/(n*.009)),p=Math.exp(-1/(n*.018)),v=Math.round((f-.012)*n);let d=.16,g=.092;for(let b=0;b<s.length;b++)u+=c*(a[h+b]-u),s[b]+=u*d*Math.min(1,b/(.0015*n)),d*=l,b>=v&&(s[b]+=u*g*(b-v)/(.018*n),g*=p);return r}function T2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let h=0;h<n;h++){const i=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const h of e){const i=Math.floor((h+s*.0031)*t.sampleRate);i<n&&(a[i]+=.6*(1-h/o))}}return r}class g6{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=G2(e,3),this.pink=G2(e,6,!0),this.tiles=Array.from({length:6},(h,i)=>m6(e,this.noise,i));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=T2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=T2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,h.connect(i).connect(a.gain);const f=o.createGain();f.gain.value=420,h.connect(f).connect(s.frequency),h.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=e.createGain();h.gain.value=0;const i=e.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const f=e.createGain();f.gain.value=.5,i.connect(f).connect(h.gain),i.start();const m=e.createGain();m.gain.value=0;const u=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(h).connect(m).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:m,p:u,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(u=>{const c=Math.hypot(o-u.x,e-u.z);return c>5&&c<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const i=.91+Math.random()*.18;let f=n.currentTime+.04;const m=(u,c,l,p,v)=>{const d=n.createOscillator();d.setPeriodicWave(this.whistle);const g=u*(.9+Math.random()*.2);d.frequency.setValueAtTime(c*i,f),d.frequency.exponentialRampToValueAtTime(l*i,f+g*.32),d.frequency.exponentialRampToValueAtTime(p*i,f+g*.86),d.frequency.exponentialRampToValueAtTime(p*i*.92,f+g);const b=n.createGain();b.gain.setValueAtTime(0,f);const y=v*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(y,f+.012),b.gain.exponentialRampToValueAtTime(y*.65,f+g*.62),b.gain.linearRampToValueAtTime(0,f+g),d.connect(b).connect(h),d.start(f),d.stop(f+g),f+=g+.008+Math.random()*.014};if(!r)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),f+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),f+=.1;const u=3+Math.floor(Math.random()*4);for(let c=0;c<u;c++){const l=3420-c*95;m(.062,l,l*1.15,l*.75,.012-c*.001)}}this.nextSong=f+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),h=r.createGain(),i=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const c=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+c)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,h.gain.value=.54*i,a.connect(h).connect(this.dry),h.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const f=r.createBiquadFilter(),m=r.createBiquadFilter();let u=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,u=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,u=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,u=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,u=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,u=.06}if(m.type="peaking",m.frequency.value=350,m.gain.value=8,h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.32*i,s+.004),h.gain.exponentialRampToValueAtTime(.001,s+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(f).connect(m).connect(h),h.connect(this.dry),h.connect(this.wetIn),a.start(s,Math.random()*2,u+.02),o==="pebble")for(let c=1;c<3;c++){const l=r.createBufferSource();l.buffer=this.noise;const p=r.createGain();p.gain.setValueAtTime(0,s+c*.025),p.gain.linearRampToValueAtTime(.12*i,s+c*.025+.003),p.gain.exponentialRampToValueAtTime(.001,s+c*.025+.04),l.connect(f),l.connect(p).connect(this.dry),l.start(s+c*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const h=this.ctx,i=h.listener,f=h.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,f,.05),i.positionY.setTargetAtTime(e,f,.05),i.positionZ.setTargetAtTime(n,f,.05),i.forwardX.setTargetAtTime(Math.sin(r),f,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(r),f,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,f,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),f,.3),this.cicadas.forEach((c,l)=>{const p=Math.max(0,Math.sin(a*(.09+l*.013)+l*2.1));c.g.gain.setTargetAtTime(.019*p*p*(1-.6*s),f,.5)});let m=1/0,u;for(const c of this.pools){const l=Math.hypot(o-c.x,n-c.z);l<m&&(m=l,u=c)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),f,.4),this.outside.gain.setTargetAtTime(1-s*.59,f,.32),this.enabled&&f>=this.nextSong&&this.song(o,n)}}const ed=c0([-100.46,74.56],[45.08,-26.42]),Tn=(t,o)=>pt(ed,t,o),N6=(t,o)=>xe(ed,t,o),v6={x0:-125,x1:-46,z0:38,z1:154};function La(t,o,e,n,r,s,a){const[h,i]=Tn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:i,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const od=[La("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),La("E2A","Eva · pool gate",2504,.045,0,239.6,-12),La("E2B","Eva · bench",2727,38.4,0,235,-20),La("E2C","Teodoro · inland",2493,0,40,329.6,-15),La("E2D","Eva · paving",2732,18.8,0,218,-45),La("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Gr,j2]=W2.find(t=>t.id==="jorge").points,w6=c0([Gr[0],Gr[1]],[j2[0]-Gr[0],j2[1]-Gr[1]]),E1=(t,o)=>pt(w6,t,o),x6={x0:-140,x1:-15,z0:100,z1:198};function Ra(t,o,e,n,r,s,a,h){const[i,f]=E1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:i,z:f,yaw:s,pitch:a,fov:62,note:h}}const sd=[Ra("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ra("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ra("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ra("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ra("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ra("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],b6=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),y6=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],M6={x0:-130,x1:49,z0:90,z1:245},nd=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...y6,...b6],fc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:At(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function k6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?fc[0]:fc.find(e=>e.id===o)??null}function v1(t,o,e,n,r,s,a=s+.3){const h=c0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:h,strip:s,mouth:a,length:xe(h,...n)[0],cross:xe(h,...r)[0]}}const ad=[v1("elena",Tn(-24.5,0),"eva",Tn(-13,0),Tn(-16.9,0),.5),v1("elena",Tn(56,0),"eva",Tn(47,0),Tn(51.4,0),.36),v1("eva",Tn(0,76),"jorge",E1(93.415,-2),[-60.1,142.8],.34),v1("jorge",E1(39,0),"coast",E1(39,6),E1(39,2.4),4),v1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],D2=.7,z6=.4;function S6(t,o,e){return ad.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=xe(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+D2:r>=n.cross-D2&&r<=n.length})}function P6(t,o,e){for(const n of ad){if(t!==n.a&&t!==n.b)continue;const[r,s]=xe(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<z6)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,h),back:pt(n.frame,n.cross-a*.8,h)}}return null}const C0=t=>document.getElementById(t);function w1(t,o){C0("loader-bar").style.width=Math.round(t*100)+"%",C0("loader-text").textContent=o}function Ui(t){const o=C0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",C0("loader").hidden=!0}const A6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function I6(t,o){if(ns(Yo[1],t,o)||ns(Yo[2],t,o))return"Calle Elena · covered walkway";if(ns(Yo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(V0(t,o,Qa)||V0(t,o,t1))return"Main car park · provisional";if(t>-92&&U1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of hs){const s=Mn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const js={elena:{views:[...ol,...fc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:od,bounds:v6,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:sd,bounds:x6,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:nd,bounds:M6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function _6(){var Oe;m3(),g3();const t=a5(),o=(Oe=t.cam)==null?void 0:Oe.toUpperCase();let e=["eva","jorge","coast"].find(Pt=>js[Pt].views.some(ee=>ee.id===o))??"elena";const n=()=>js[e].views[0];$f();{const Pt=new URLSearchParams(location.search);Pt.get("el")&&(Ha.el=Number(Pt.get("el"))),Pt.get("az")&&(Ha.az=Number(Pt.get("az")))}u1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=C0("view"),s=new n2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:u1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=n2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new P5(r,()=>s.value)}catch(Pt){Ui("WebGL 2 is required. "+Pt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Ui("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const h=a.renderer,i=new Ki,f=new i3(62,16/9,.05,400);i.add(f),w1(.05,"Lighting the sky");const m=new j5(h);i.add(m.dome);const u=new l3(16777215,1);u.castShadow=!0,i.add(u,u.target),a.sun=u;const c=new h3(16773596,0,22,.42,.55,1.6);c.position.set(.12,-.18,0),c.target.position.set(0,-.3,-4),f.add(c,c.target);let l=n().shafts??1,p=n().warm??0;const v={x0:-203,x1:-137,z0:-4,z1:47};let d=!1,g=0;a.viewEV=n().ev??0;let b=Ul(s.value.time);const y=()=>js[e].bounds??(d?v:[void 0,I3,_3][g]),S=()=>{Uf(u,b.dir,Rn[s.value.quality].shadowSize,y()),h.shadowMap.needsUpdate=!0},k=()=>g>0&&s.value.time==="golden"?.85:p,z=()=>{p0.uSkyWarm.value=k(),b=Ul(s.value.time),u.color.copy(b.colour),u.intensity=p0.uSunIntensity.value,a.sunColor.copy(b.colour).multiplyScalar(p0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*l,a.flare=s.value.time==="midday"?.5:1,S(),m.refreshEnvironment(i);const Pt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),ee=p0.uSunIntensity.value*Math.pow(Pt,.6)*.42*(1+.9*p0.uSkyWarm.value);p0.uGroundBounce.value.setRGB(b.colour.r*.4*ee,b.colour.g*.26*ee,b.colour.b*.17*ee)},w=Rn[s.value.quality];a.setQuality(w);const x=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[Pt,ee]=P();a.fit(Pt,ee,t.w?1:x()),f.aspect=Pt/ee,f.fov=Pt<ee?78:62,f.updateProjectionMatrix()};A(),z(),w1(.15,"Building "+js[e].name),await A6();const j={elena:async()=>{var ge;const Pt=Of().catch(pe=>(console.warn("Miguel banana unavailable",pe),null)),ee=await d6(i,(pe,ue)=>w1(.15+.7*pe,ue),Rn[s.value.quality]),Pe=await Pt;return Pe&&((ge=ee.group.getObjectByName("W1"))==null||ge.add(Pe)),ee},eva:async()=>(await G1(async()=>{const{buildEva:Pt}=await import("./index-CfawuSwE.js");return{buildEva:Pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(i),jorge:async()=>(await G1(async()=>{const{buildJorge:Pt}=await import("./index-lL48XZKE.js");return{buildJorge:Pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(i),coast:async()=>(await G1(async()=>{const{buildCoast:Pt}=await import("./index-VONJdD7K.js");return{buildCoast:Pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(i)},I={},_=async Pt=>{const ee=I[Pt];if(ee)return ee;const Pe=await j[Pt](),ge=Pe.walkable;return Pe.walkable=(pe,ue)=>ge(pe,ue)||S6(Pt,pe,ue),I[Pt]=Pe};let G=await _(e);a.setAirBoxes(G.airs),h.shadowMap.needsUpdate=!0;const T=new u6({walkable:(Pt,ee)=>G.walkable(Pt,ee),groundY:(Pt,ee)=>G.groundY(Pt,ee),slide:(Pt,ee)=>{var Pe;return(Pe=G.slide)==null?void 0:Pe.call(G,Pt,ee)}});function R(Pt=!1){var Qe;const ee=e==="elena"&&(g>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),Pe=g===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,ge=ee?Pe?2:1:0,pe=d?3:0,ue=e==="elena"&&!ee&&T.x>-195-pe&&T.x<-143+pe&&T.z>1-pe&&T.z<37+pe;(ge!==g||ue!==d)&&(d=ue,g=ge,p0.uSkyWarm.value!==k()?z():S()),(Qe=G.sections)!=null&&Qe.update(T.x,T.z,Pt)&&(h.shadowMap.needsUpdate=!0)}const D=new g6(G.emitters);D.setEnabled(s.value.sound);let W=js[e].bounds?js[e].views.find(Pt=>Pt.id===o):n5(t.cam)??k6(t.cam)??null;const C=(Pt,ee=!0)=>{T.teleport(Pt.x,Pt.z,Pt.yaw,Pt.pitch,Pt.y),R(!0);const Pe=Pt.time??"golden";ee&&(a.viewEV=Pt.ev??0);const ge=Pt.sunEl??NaN,pe=Pt.sunAz??NaN;ee&&(p=Pt.warm??0);const ue=ee?k():p0.uSkyWarm.value,Qe=!(Object.is(Nn.el,ge)&&Object.is(Nn.az,pe))||ue!==p0.uSkyWarm.value;if(p0.uSkyWarm.value=ue,ee&&(l=Pt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*l,Nn.el=ge,Nn.az=pe),ee&&(!t.time&&s.value.time!==Pe||Qe)){t.time||(s.value.time=Pe),z();const u0=document.getElementById("s-time");u0&&(u0.value=Pe)}if(a.glareWorld=null,a.glareAmt=0,ee&&Pt.glare){T.apply(f,0,0),f.updateMatrixWorld();const L0=new at(Pt.glare[0]*2-1,Pt.glare[1]*2-1,.5).unproject(f).sub(f.position).normalize();a.glareWorld=f.position.clone().addScaledVector(L0,11),a.glareAmt=Pt.glare[2]}const m0=C0("compare");m0.src="photos-ref/"+Pt.photo+".jpg"},N=W??n();C(N,!!W);const V=v3(location.search),B=!!V&&G.walkable(V[0],V[1]);B&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const Pt of document.querySelectorAll(".to-base")){const ee=()=>{Pt.href=Gl(T,(W==null?void 0:W.id)??null)};for(const Pe of["pointerdown","contextmenu","focus","click"])Pt.addEventListener(Pe,ee)}T.apply(f,0,0),w1(.92,"Compiling shaders"),await h.compileAsync(i,f),w1(1,"Ready"),C0("loader").hidden=!0;let F=t.autostart||!t.hud?"play":"title",K=!!W&&(!t.hud||t.autostart)&&!t.hud;const ft=new Set,xt={move:new W0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Wt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ot=!1,he=0,Gt=0;const re=.0022,ye=C0("hud"),Qt=C0("panel"),Ht=C0("title"),Ae=Pt=>{const ee=C0("toast");ee.textContent=Pt,ee.classList.add("show"),clearTimeout(Ae.h),Ae.h=window.setTimeout(()=>ee.classList.remove("show"),1800)};let $t;const se=Pt=>{F=Pt,$t==null||$t.setEnabled(Pt==="play"&&t.hud),Ht.hidden=Pt!=="title",ye.hidden=Pt==="title"||!t.hud,Qt.hidden=Pt!=="pause",Pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};se(F);const qe=new URLSearchParams(location.search);if(t.hud&&qe.get("coverageView")==="1"){const Pt=qe.has("pose")?"pose":o||N.id,ee=B?V:[N.x,N.z],ge=Math.hypot(T.x-ee[0],T.z-ee[1])>.05||(qe.has("pose")?!B:!!o&&!W),pe=document.createElement("button");pe.id="coverage-replay",pe.textContent=`${ge?"Fallback":"Replay"} · ${Pt.slice(0,24)} → ${B?"pose":N.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,pe.onclick=()=>pe.remove(),ye.append(pe)}V&&!B&&Ae("You can't stand at that spot in Afterlight yet");const Fe=()=>{F==="play"&&s.value.sound&&D.start()};window.addEventListener("click",Fe),window.addEventListener("pointerdown",Fe),window.addEventListener("touchend",Fe,{passive:!0});const Re=()=>{if(!(u1||!t.hud))try{const Pt=r.requestPointerLock();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}};C0("explore").addEventListener("click",()=>{K=!1,se("play"),Re()});const Zt=()=>se("pause");C0("title-gear").addEventListener("click",Zt),C0("btn-pause").addEventListener("click",Zt),C0("panel-close").addEventListener("click",()=>se(Ht.hidden||F!=="title"?"play":"title")),C0("btn-resume").addEventListener("click",()=>{se("play"),Re()}),C0("btn-restart").addEventListener("click",()=>{C(n()),se("play"),Re(),Ae(js[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&F==="play"&&!u1&&!($t!=null&&$t.isBusy())&&se("pause")}),r.addEventListener("click",()=>{F==="play"&&!document.pointerLockElement&&Re()}),window.addEventListener("keydown",Pt=>{var ee,Pe;F==="map"||$t!=null&&$t.isBusy()||(Pt.repeat||Fe(),ft.add(Pt.code),Pt.code==="Escape"&&(F==="pause"?(se("play"),Re()):F==="play"&&se("pause")),F==="play"&&(Pt.code==="KeyF"&&!Pt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ae(s.value.flashlight?"Torch on":"Torch off")),Pt.code==="KeyF"&&Pt.shiftKey&&((Pe=(ee=document.documentElement).requestFullscreen)==null||Pe.call(ee)),Pt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ae(s.value.bounce?"Bounced light on":"Bounced light off")),Pt.code==="KeyC"&&(Wt=!Wt),Pt.code==="KeyP"&&oe()))}),window.addEventListener("keyup",Pt=>ft.delete(Pt.code)),window.addEventListener("blur",()=>ft.clear()),document.addEventListener("mousemove",Pt=>{F==="play"&&(document.pointerLockElement===r?(xt.lookDX+=Pt.movementX*re,xt.lookDY+=Pt.movementY*re):Ot&&(xt.lookDX+=(Pt.clientX-he)*re*1.4,xt.lookDY+=(Pt.clientY-Gt)*re*1.4,he=Pt.clientX,Gt=Pt.clientY))}),r.addEventListener("mousedown",Pt=>{Ot=!0,he=Pt.clientX,Gt=Pt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const Ut=C0("stick"),st=Ut.querySelector("i");Ut.addEventListener("touchstart",Pt=>{const ee=Pt.changedTouches[0],Pe=Ut.getBoundingClientRect();Ct.id=ee.identifier,Ct.cx=Pe.left+Pe.width/2,Ct.cy=Pe.top+Pe.height/2,Ct.x=(ee.clientX-Ct.cx)/(Pe.width/2),Ct.y=(ee.clientY-Ct.cy)/(Pe.height/2),Pt.preventDefault()},{passive:!1});const yt=Pt=>{for(const ee of Array.from(Pt.changedTouches))if(ee.identifier===Ct.id){const Pe=Ut.getBoundingClientRect();let ge=(ee.clientX-Ct.cx)/(Pe.width/2),pe=(ee.clientY-Ct.cy)/(Pe.height/2);const ue=Math.hypot(ge,pe);ue>1&&(ge/=ue,pe/=ue),Ct.x=ge,Ct.y=pe,st.style.transform="translate("+ge*34+"px,"+pe*34+"px)"}else ee.identifier===jt.id&&(xt.lookDX+=(ee.clientX-jt.x)*.0048,xt.lookDY+=(ee.clientY-jt.y)*.0048,jt.x=ee.clientX,jt.y=ee.clientY);Pt.preventDefault()},gt=Pt=>{for(const ee of Array.from(Pt.changedTouches))ee.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,st.style.transform=""),ee.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",Pt=>{if(F!=="play")return;const ee=Pt.changedTouches[0];jt.id<0&&(jt.id=ee.identifier,jt.x=ee.clientX,jt.y=ee.clientY),Pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",yt,{passive:!1}),window.addEventListener("touchend",gt),window.addEventListener("touchcancel",gt),C0("btn-crouch").addEventListener("click",()=>Wt=!Wt),C0("btn-run").addEventListener("click",()=>{Tt=!Tt,C0("btn-run").classList.toggle("on",Tt)}),C0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const _t=[["exposure",Pt=>(Pt>=0?"+":"")+Pt.toFixed(1)+" EV"],["bodycam",Pt=>Math.round(Pt*100)+"%"],["motion",Pt=>Math.round(Pt*100)+"%"],["sharpness",Pt=>Math.round(Pt*100)+"%"]];for(const[Pt,ee]of _t){const Pe=C0("s-"+Pt),ge=C0("o-"+Pt);Pe.value=String(s.value[Pt]),ge.textContent=ee(Number(Pe.value)),Pe.addEventListener("input",()=>{s.set(Pt,Number(Pe.value)),ge.textContent=ee(Number(Pe.value))})}const Ft=C0("s-quality"),Rt=()=>Ft.querySelectorAll("button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.q===s.value.quality));Rt(),Ft.querySelectorAll("button").forEach(Pt=>Pt.addEventListener("click",()=>{const ee=Pt.dataset.q;s.set("quality",ee),a.setQuality(Rn[ee]),A(),z(),Rt(),Ae(Rn[ee].label)}));const Nt=C0("s-time");Nt.value=s.value.time,Nt.addEventListener("change",()=>{s.set("time",Nt.value),z()});const ae=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[Pt,ee]of ae){const Pe=C0(Pt);Pe.checked=!!s.value[ee],Pe.addEventListener("change",()=>s.set(ee,Pe.checked))}s.on((Pt,ee)=>{for(const[Pe,ge]of ae)ge===ee&&(C0(Pe).checked=!!Pt[ge]);ee==="sound"&&(D.setEnabled(Pt.sound),Pt.sound&&D.start())});const Jt=C0("photo-views");for(const Pt of[...ol,...fc,...nd,...sd,...od]){const ee=document.createElement("button");ee.innerHTML="<b>"+Pt.id+"</b>"+Pt.label,ee.title=Pt.note+" ("+Pt.photo+")",ee.addEventListener("click",()=>{se("play"),Re();const Pe=Object.keys(js).find(ge=>js[ge].views.includes(Pt));Pe===e?C(Pt):Je(Pe,()=>C(Pt))}),Jt.appendChild(ee)}const ce=C0("t-compare");ce.addEventListener("change",()=>C0("compare").hidden=!ce.checked);const oe=()=>{a.render(i,f,{time:performance.now()/1e3,dt:1/60});const Pt=r.toDataURL("image/jpeg",.92),ee=document.createElement("a"),Pe=new Date,ge=pe=>String(pe).padStart(2,"0");ee.download="villacana-"+Pe.getFullYear()+"-"+ge(Pe.getMonth()+1)+"-"+ge(Pe.getDate())+"T"+ge(Pe.getHours())+"-"+ge(Pe.getMinutes())+"-"+ge(Pe.getSeconds())+".jpg",ee.href=Pt,ee.click(),Ae("Still saved")};C0("btn-save").addEventListener("click",oe);const ve=()=>{ft.clear(),Ot=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=xt.lookDX=xt.lookDY=0,st.style.transform=""},de=t.hud&&b3(()=>{if(we||$t!=null&&$t.isBusy()||F!=="play"&&F!=="pause")return;const Pt=F;if(ve(),T.speed){const{x:ee,y:Pe,z:ge,yaw:pe,pitch:ue}=T;T.teleport(ee,ge,0,0),Object.assign(T,{y:Pe,yaw:pe,pitch:ue,speed:0})}return se("map"),()=>se(Pt)});t.hud&&($t=u3({source:"afterlight",scene:i,camera:f,canvas:r,ignoreObject:m.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(w3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Gl(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:ve,draw:()=>a.render(i,f,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Pt=>{Pt&&document.pointerLockElement&&document.exitPointerLock()}}),$t.setEnabled(F==="play")),window.addEventListener("resize",A);const Be=C0("veil");let we=!1,te=0;const We=Pt=>new Promise(ee=>setTimeout(ee,Pt)),o0=async(Pt,ee)=>{if(!we){we=!0,te=performance.now(),Be.textContent=Pt,Be.classList.add("on");try{await We(200),await ee()}finally{we=!1,Be.classList.remove("on")}}},Je=(Pt,ee,Pe)=>o0(I[Pt]?"":"Opening "+js[Pt].name,async()=>{let ge;try{const pe=!I[Pt];ge=await _(Pt),pe&&D.add(ge.emitters)}catch(pe){console.warn("Could not open "+Pt,pe),Pe==null||Pe(),Ae("Could not open "+js[Pt].name+". Check your connection");return}i.remove(G.group),i.add(ge.group),G=ge,e=Pt,W=n(),d=!1,g=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(G.airs),z(),ee(),R(!0),T.apply(f,0,0),await h.compileAsync(i,f),h.shadowMap.needsUpdate=!0}),v0=(Pt,ee)=>T.teleport(Pt,ee,T.yaw*180/Math.PI,T.pitch*180/Math.PI),ne=()=>{if(we)return;const Pt=P6(e,T.x,T.z);Pt&&Je(Pt.to,()=>v0(...Pt.spot),()=>v0(...Pt.back))};let be=performance.now(),Te=0,Ie=0,_e=0,Ee=0,Ge="",Ce=0;const Ze={camera:f,pipeline:a,scene:i,store:s,player:T,frames:0,fps:0,openPanel:Zt,goHero:C,updateSections:R,get world(){return G},get region(){return e},get moving(){return we},builds:()=>I};window.__pilot=Ze;const Le=Pt=>{const ee=Math.min(.1,(Pt-be)/1e3);if(be=Pt,F==="map"||we&&Be.classList.contains("on")&&Pt-te>200){requestAnimationFrame(Le);return}const Pe=Pt/1e3;p0.uTime.value=Pe;const ge=s.value;if(p0.uBounce.value+=((ge.bounce?1:0)-p0.uBounce.value)*Math.min(1,ee*6),c.intensity=ge.flashlight?14:0,we)T.speed=0;else if(F==="play"&&!K){const pe=ue=>ft.has(ue)?1:0;xt.move.set(pe("KeyD")-pe("KeyA")+Ct.x,pe("KeyW")+pe("ArrowUp")-pe("KeyS")-pe("ArrowDown")-Ct.y),xt.lookDX+=(pe("ArrowRight")-pe("ArrowLeft"))*ee*1.8,xt.run=ft.has("ShiftLeft")||ft.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,xt.crouch=Wt,T.update(ee,xt,ge.motion),ne()}else F==="title"&&(xt.lookDX=Math.sin(Pe*.15)*6e-4,xt.lookDY=0,xt.move.set(0,0),T.update(ee,xt,ge.motion));if(xt.lookDX=0,xt.lookDY=0,T.apply(f,K?0:ge.motion,Pe),R(),m.follow(f),D.update(f.position.x,f.position.y,f.position.z,T.yaw,G.coverAt(T.x,T.z),Pe),de&&de(ge.coverage===!0&&F!=="title",T.x,T.z),F==="play"&&t.hud){const pe=js[e].place??I6(T.x,T.z);pe!==Ge&&(Ge=pe,Ce=Pe,C0("place").textContent=pe),C0("place").style.opacity=Pe-Ce<3.5?"1":"0"}G.motes.group.visible=ge.shafts,G.motes.bind(u,a.height/(2*Math.tan(f.fov*Math.PI/360))),a.render(i,f,{time:Pe,dt:ee}),Te++,Ee++,_e+=ee,_e>1&&(Ie=Ee/_e,Ee=0,_e=0),Ze.frames=Te,Ze.fps=Math.round(Ie),requestAnimationFrame(Le)};T.onStep=Pt=>D.step(G.surfaceAt(T.x,T.z),Pt,xt.crouch),requestAnimationFrame(Le)}_6().catch(t=>Ui(String(t&&t.message?t.message:t)));export{Ye as M,ed as a,h6 as b,w6 as c,E1 as d,dh as e,n6 as f,Q4 as g,N6 as l,Xt as m,bc as p,Kt as r,F0 as x};
