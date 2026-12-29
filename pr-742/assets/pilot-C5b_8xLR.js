const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BW4qo0e1.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-OJou3KUF.js","./geom-nXPzhRTs.js","./materials-DlzQPxqi.js","./slice-buildings-CX9Ecw1H.js","./main-pool-lawn-DX8kRe9u.js","./silvia-paving-DPrsZBep.js","./notes-tool-Degk5Rwj.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-C8XcZJJs.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-DFsuToLS.js","./index-BQOyALFe.js","./ground_plan_main_pool-D3lnuwxl.js","./dali_car_park_details-BWAvtWY0.js"])))=>i.map(i=>d[i]);
var Nd=Object.defineProperty;var Fd=(t,o,e)=>o in t?Nd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>Fd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as $1,c as il,e as z0,f as a0,t as pt,h as ve,i as Wo,w as U1,j as eh,s as Vd,p as $0,k as gs,l as Pn,o as yo,q as ec,g as ao,u as ja,v as vo,x as dr,y as oc,z as Bd,A as $d,B as ll,C as Uo,D as na,m as t1,E as rn,F as hl,n as fo,G as oh,H as io,I as j1,J as O0,K as Ud,L as Od,M as kt,N as qa,O as bs,P as bo,Q as dl,R as Jc,S as O1,T as Di,U as mn,V as sh,W as Qs,X as fl,Y as pl,Z as g1,$ as Hd,a0 as Yd,a1 as sc,a2 as Xd,a3 as Zd,a4 as Wi,a5 as nc,a6 as fn}from"./middle_pool-OJou3KUF.js";import{C as me,V as ws,a as at,D as Kd,R as ul,H as Tc,B as go,F as P0,O as Jd,S as ml,M as l0,b as gl,W as nh,L as sr,c as L0,d as Y0,U as Li,A as Qd,e as t3,f as e3,N as o3,g as s3,P as n3,h as a3,i as r3,I as _s,j as c3,k as i3,l as l3,m as h3,n as ca,o as ah,p as rh,q as d3,r as f3,s as Do,G as Ao,t as fr,u as Ve,v as Ul,w as vl,x as Fs,Q as Ds,y as wn,z as p3,E as u3,J as wl,K as No,T as Fn,X as ac,Y as Is,Z as rc,_ as jc,$ as Ma,a0 as m3,a1 as Ol,a2 as cc,a3 as as,a4 as g3,a5 as ch,a6 as Hl,a7 as Gn,a8 as Yl,a9 as Mn,aa as ih,ab as v3,ac as w3,ad as x3,ae as b3,af as y3,ag as M3}from"./materials-DZcirYF4.js";import{a as lh}from"./asset-DmZE65Zp.js";import{c as So,d as gn,a as is,b as qc,t as k3,e as Aa,p as z3,f as Qc,g as Xn,l as Xl,h as S3,i as Hr,m as P3}from"./notes-tool-Degk5Rwj.js";import{b as A3}from"./play-notes-store-C9-3gUoS.js";import{m as I3,r as _3,b as Zl,a as G3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function E3(){const[t,o,e]=await Promise.all([fetch(lh("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),$1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),$1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),n=t.grid;if(!(n!=null&&n.rows)||!n.areas||!(n.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:n,areas:o.areas,status:e}}const Kl={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function T3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),n=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),s=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const i of[s,a])i.onclick=f=>{if(!i.href||f.ctrlKey||f.metaKey||f.shiftKey||f.altKey)return;f.preventDefault();const w=t();if(!w)return;const d=document.createElement("iframe");d.title="Resort coverage map",d.src=i.href,r.append(d);const v=y=>{var M;y.origin===location.origin&&y.source===d.contentWindow&&((M=y.data)==null?void 0:M.type)==="coverage-close"&&r.close()};window.addEventListener("message",v),r.onclose=()=>{window.removeEventListener("message",v),d.remove(),w(),i.focus({preventScroll:!0})},r.showModal()};let h,c=!1,u=NaN,g=NaN,p;function l(i,f){const w=h==null?void 0:h.areas.find(y=>y.area===i);e.textContent=i?i.replaceAll("-"," ").replace(/\b\w/g,y=>y.toUpperCase()).replace("Dali","Dalí"):"Unknown area",n.textContent=f;const d=w&&h?h.status.accessStatus(w):"unknown",v=w&&h?h.status.finishStatus(w):"unknown";s.textContent="Access "+(d==="green"?"✓ Reached and returned":d==="red"?"× Blocked or disconnected":Kl[d]),a.textContent="Finish "+(v==="green"?"✓ Elena approved":v==="red"?"× Missing or incorrect":Kl[v]),w?(s.href="./coverage.html?layer=access#"+encodeURIComponent(i),a.href="./coverage.html?layer=finish#"+encodeURIComponent(i)):(s.removeAttribute("href"),a.removeAttribute("href"))}return(i,f,w)=>{var k;if(!i){o.hidden||(o.hidden=!0,u=g=NaN);return}if(o.hidden&&(o.hidden=!1,!h&&!c&&(c=!0,l("","Loading…"),E3().then(S=>{h=S}).catch(()=>l("","Data unavailable")).finally(()=>{c=!1}))),!h)return;const d=h.grid,v=f-d.x0,y=w-d.z0;if(v>=u*d.step-.25&&v<(u+1)*d.step+.25&&y>=g*d.step-.25&&y<(g+1)*d.step+.25)return;u=Math.floor(v/d.step),g=Math.floor(y/d.step);const M=u>=0&&u<d.nx&&g>=0&&g<d.nz?(k=d.rows[g])==null?void 0:k[u]:void 0,A=M&&M!=="."?d.areas[M.charCodeAt(0)-97]??"":"";A!==p&&(p=A,l(A,h.status.current?"":"Stale evidence"))}}const ds={axis:il.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},E0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:z0.end,stoneFrom:z0.across[0]}},Jl={along:8*E0.ramp.pitch-E0.gate,across:2*E0.ramp.pitch-(E0.ramp.crossPhase+1.5*E0.ramp.pitch)},pe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Ql,apron:ti,lane:ei}=ds,hh=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ql.along.map(pe)}));
  vec2 d = p - vec2(${Ql.origin.map(pe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${pe(ds.crossing)};
  pitch = apron ? ${pe(ti.pitch)} : ${pe(ei.pitch)};
  edge = (apron ? ${pe(ti.edge)} : ${pe(ei.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${pe(ds.slot)} : ${pe(ds.crossing)}),
              w.y + (apron ? ${pe(ti.crossPhase)} : ${pe(ei.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${pe(ds.slot)}) < ${pe(ds.slotHalfBand)}
      || abs(w.x-${pe(ds.crossing)}) < ${pe(ds.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:t2,ramp:j3,porch:e2}=E0,q3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${pe(t2.phase)},0.);
  vec2 landing = (p + vec2(${pe(Jl.along)},${pe(Jl.across)}))
                  * (${pe(t2.pitch)}/${pe(j3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${pe(e2.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${pe(e2.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Dc=`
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
`,Ys=a0(ds.axis.origin,ds.axis.along),xs=(t,o)=>ve(Ys,t,o),k0=(t,o)=>pt(Ys,t,o),dh=30,D3=a0(So.foot,[So.toward[0]-So.foot[0],So.toward[1]-So.foot[1]]),xl=t=>pt(D3,dh,-t),Wc=xs(...xl(0))[0],h1=[[2,.85],[6.4,.95],[ds.slot,.57],[ds.crossing,.57],[Wc,.6]];function e1(t){for(let o=1;o<h1.length;o++){const[e,n]=h1[o-1],[r,s]=h1[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function W3(t,o){const[e,n]=xs(t,o);return e>=2&&e<Wc&&Math.abs(n)<1.15?e1(e):void 0}function L3(t,o){const[e,n]=xs(t,o);return e>=2.2&&e<Wc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Ri(t,o){const[e,n]=xs(t,o);return e<25.6&&Math.abs(n)<2.3}function R3(t,o){const[e,n]=xs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function C3(t,o){const[e,n]=xs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function cs(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Zn={x:-170.47,z:63.99,turn:-45,soil:.6};function fh(){const t=il.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const ph=-.54,ks=t=>t+ph,Fo={x0:-125,x1:36,z0:-86,z1:103},N3={x0:-124,x1:-14,z0:-84,z1:52},F3={x0:-56,x1:36,z0:4,z1:104},[ic,H1]=Wo.wall.points,q1=Math.hypot(H1[0]-ic[0],H1[1]-ic[1]),vs=a0(H1,[H1[0]-ic[0],H1[1]-ic[1]]);function ho(t,o){return pt(vs,t,-o)}function nr(t,o){const[e,n]=ve(vs,t,o);return[e,-n]}const oi=U1.frame.origin,o2=U1.frame.toward,aa=a0(oi,[o2[0]-oi[0],o2[1]-oi[1]]);function kn(t,o){return pt(aa,t,o)}function V3(t,o){return ve(aa,t,o)}const Lc=t=>{const o=eh.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},d1=eh.mainParkingRing,lc=Lc("picasso"),ar=Lc("picasso-beach-lane"),Qn=Lc("picasso-access"),hc=Lc("bolivia"),Y1=ar[0],dc=ar[ar.length-1],o1=Math.hypot(dc[0]-Y1[0],dc[1]-Y1[1]),s1=a0(Y1,[dc[0]-Y1[0],dc[1]-Y1[1]]);function Us(t,o){return pt(s1,t,-o)}function uh(t,o){const[e,n]=ve(s1,t,o);return[e,-n]}const f1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],en=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],fc=Wo.island.centre,mh=Wo.island.radius,s2=Math.atan2(-aa.cz,-aa.cx),n2=Math.atan2(-vs.az,-vs.ax),[si,a2]=Wo.centreRow.points,Ci=a0(si,[a2[0]-si[0],a2[1]-si[1]]),B3=Math.atan2(Ci.az,Ci.ax),[ni,r2]=Wo.southRow.points,$3=a0(ni,[r2[0]-ni[0],r2[1]-ni[1]]),gh=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=kn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:s2,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=kn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:s2,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Ci,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:B3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:n2,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:n2,length:3.9,width:1.72,height:1.46,seed:.78}],rr=gn.centreRowPalms.items.map(t=>t.at),U3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],O3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],H3=is.parterre.corners,Ni=Pn.mouth.bollard;function At(t,o){let e=Vd(t,o)+ph;const[n,r]=xs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=yo((128-n)/5,0,1);e=e+(-.27-e)*s*yo((4-Math.abs(r))/1.5,0,1)}return e}function Y3(t,o){const[e,n]=xs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Fo.x0&&t<=Fo.x1&&o>=Fo.z0&&o<=Fo.z1&&($0(t,o,d1)||$0(t,o,f1)||$0(t,o,en)||gs(t,o,Qn)<=5.5||gs(t,o,lc)<=7.5||gs(t,o,ar)<=6.5||gs(t,o,hc)<=6))}function X3(t,o){if(!Y3(t,o))return;let e=At(t,o);const[n,r]=nr(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,c=n>=14?2.6:1.65;r>=h&&r<=c&&(e+=.12*yo((27-n)/2.2,0,1))}const[s,a]=uh(t,o);if(s>=0&&s<=o1&&a>=-2.95&&a<=-1.65&&(e+=.12),$0(t,o,en)){const[,h]=ve($3,t,o);if(h>=1.95&&h<=3.25)e+=.28*yo((h-1.95)/1.3,0,1);else if(h>3.25){const c=yo((h-3.25)/2.4,0,1);e+=.28*(1-c)+.02*c}}return e}function vh(t,o){const e=t.pivot,n=t.restPost,r=a0(e,[n[0]-e[0],n[1]-e[1]]),s=.21,[a,h]=pt(r,0,s),c={...r,ox:a,oz:h},u=[n[0]+r.cx*s,n[1]+r.cz*s],g=At(...e),p=At(...n),l=Math.hypot(u[0]-a-r.ax*.07,u[1]-h-r.az*.07,p-g),i=o*Math.PI/180;return{pivot:e,frame:c,rest:u,pivY:g,restY:p,armLen:l,angle:i,start:-.04,halfWidth:.024}}const wh=vh(Wo.barriers[0],0),xh=vh(Wo.barriers[1],68);function c2(t,o,e){if(e.angle>0)return!1;const[n,r]=ve(e.frame,t,o),s=.28;return n>=e.start-s&&n<=e.armLen+s&&Math.abs(r)<=e.halfWidth+s}function Z3(t,o,e=.28){for(const n of gh){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),c=r*a+s*h,u=-r*h+s*a;if(Math.abs(c)<n.length*.5+e&&Math.abs(u)<n.width*.5+e)return!0}return!1}function K3(t,o){if(t<Fo.x0||t>Fo.x1||o<Fo.z0||o>Fo.z1)return!1;let e=!1;const[n,r]=xs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&gs(t,o,Qn)<=.85&&(e=!0),!e&&($0(t,o,d1)||$0(t,o,f1))&&(e=!0),!e&&$0(t,o,en)&&(e=!0),!e&&(gs(t,o,hc)<=2.3||gs(t,o,lc)<=2.75)&&(e=!0);const[s,a]=uh(t,o);if(!e&&s>=-1.5&&s<=o1+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,c]=nr(t,o);if(h>=-q1-.25&&h<=.35&&Math.abs(c)<.45)return!1;const[u,g]=V3(t,o);if(!(u>=74.7&&u<=78.3)&&u>=.5&&u<=105.5&&Math.abs(g-3.2)<.42||Math.hypot(t-fc[0],o-fc[1])<mh+.35)return!1;for(const[l,i]of rr)if(Math.hypot(t-l,o-i)<.85)return!1;if($0(t,o,U3)||$0(t,o,O3)||c2(t,o,wh)||c2(t,o,xh)||$0(t,o,H3)||Z3(t,o))return!1;for(const[l,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,w=o-i,d=f*vs.ax+w*vs.az,v=-f*vs.az+w*vs.ax;if(Math.abs(d)<.78+.28&&Math.abs(v)<.56+.28)return!1}return!(Math.hypot(t-Ni[0],o-Ni[1])<.48)}const X1=93.6,D1=X1-qc.end,M0=-.27,W1=-qc.across[0],ba=qc.risers.map(t=>X1-t),n1=71.7,p1=123;function Ka(t,o){return o<W1?M0*ba.filter(e=>t>e).length/ba.length:M0*yo((t-D1)/qc.end,0,1)}function J3(t,o){const[e,n]=xs(t,o);return e>=n1&&e<=p1&&Math.abs(n)<=.95?Ka(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?M0:X3(t,o)}function Q3(t,o){const[e,n]=xs(t,o);return e>=64&&e<=p1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||K3(t,o)}function ai(t,o){const[e,n]=k0(t,o);return{x:e,z:n}}const t5=[[26,-.45,1.5],[29.7,-.45,1.5]],Vn=a0(ec.origin.center,ec.origin.forward),Bn=a0(ao.center,ao.forward),zn=(t,o)=>pt(Vn,t,o),bl=(t,o)=>ve(Vn,t,o),{openings:e5,doorway:ri,paving:Fi}=ec,o5=ec.beds.filter(t=>!("retired"in t)),Vi=[...Fi.sections,...t5],Ia=Vi.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Vi[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function i2(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=bl(t,o),[r,s]=ve(Bn,t,o),a=.23;if(e<-7.6||e>Vi.at(-1)[0]-a)return!1;if(r<.35)return Math.abs(r<-3.4?n:s)<ao.opening/2-a;const h=Ia.find(u=>e<=u.b),c=(e-h.a)/(h.b-h.a);return n>h.l+(h.r-h.l)*c+a&&n<h.t+(h.s-h.t)*c-a}const bh=e5.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=a0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),Mo=a0([...E0.origin],[...E0.along]),uo=E0.end,L1=[0,10,18,20.78,22.212226,23.61,29.5,uo],rs=t=>-.88552083*Math.max(0,(t-29.5)/(uo-29.5)),cr=-2.1,Sr=t=>(cr+rs(t)-1.081)/2,cn=(t,o=0)=>pt(Mo,t,o+rs(t)),ci=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(E0.gate-E0.ramp.end)/13.2];function W0(t){const o=Math.max(1,L1.findIndex(e=>e>=t));return ci[o-1]+(ci[o]-ci[o-1])*(t-L1[o-1])/(L1[o]-L1[o-1])}function Rc(t,o){const[e,n]=ve(Mo,t,o);return[e,n-rs(e)]}function s5(t,o){const[e,n]=Rc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=uo&&Math.abs(n)<=1)return W0(e)}function n5(t,o){const[e,n]=Rc(t,o);if(!(e<-.5||e>uo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>uo-.45?.61:.77)}const a5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(Mo,r,s)));function r5(t,o){const[e,n]=ve(Mo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const c5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=cn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),i5=[{s:11.45,c:-2.34,y:2.29,nx:-Mo.ax,nz:-Mo.az},{s:26.68,c:1.04,y:2.03,nx:-Mo.cx,nz:-Mo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(Mo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),R1={x0:-186,x1:-117,z0:10,z1:126},l5={x0:-250,x1:-100,z0:-20,z1:140},h5=36.4552,d5=-5.05,[f5,p5]=zn(-1.45,0),[u5,m5]=zn(12,.14),yl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...c5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ai(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ai(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ai(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:f5,z:p5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:u5,z:m5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function g5(t){if(!t)return null;const o=t.toUpperCase();return yl.find(e=>e.id===o)??null}const Hn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Pr={grain:.019,halo:.032,fringe:0,distort:.103},l2={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function v5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Hn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const A1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Ar(){const t=new Kd(new Uint16Array(4),1,1,1);return t.format=ul,t.type=Tc,t.needsUpdate=!0,t}const p0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new me(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new me(.8,.6,.4)},uSkyZenith:{value:new me(.1,.2,.4)},uSkyMid:{value:new me(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new me(1,.5,.2)},uSkyGround:{value:new me(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Ar()},uProbeB:{value:Ar()},uProbeC:{value:Ar()},uProbeD:{value:Ar()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ws(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ws(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ws(0,0,-100,1))},uGroundBounce:{value:new me(.25,.14,.08)},uSkyWarm:{value:0}},Ml=new go;Ml.setAttribute("position",new P0([-1,-1,0,3,-1,0,-1,3,0],3));Ml.setAttribute("uv",new P0([0,0,2,0,0,2],2));const w5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",pr=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,x5=new Jd(-1,1,1,-1,0,1),yh=new ml,kl=new l0(Ml,void 0);kl.frustumCulled=!1;yh.add(kl);function Zs(t,o,e={}){return new gl({vertexShader:w5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Ks(t,o,e){kl.material=o,t.setRenderTarget(e),t.render(yh,x5)}function ln(t,o,e={}){return new nh(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Tc,format:ul,minFilter:sr,magFilter:sr,depthBuffer:!1,generateMipmaps:!1,...e})}const b5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${pr}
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
}`,y5=`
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
}`;class M5{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=ln(o,e,{type:Li}),this.tmp=ln(o,e,{type:Li}),this.gtao=Zs(b5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Y0},uProj:{value:new Y0},uRes:{value:new L0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Zs(y5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new L0(1/o,1/e)},uProjInv:{value:new Y0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Ks(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Ks(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const k5=`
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
}`,z5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class S5{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=Zs(k5,{tSrc:{value:null},uTexel:{value:new L0},uClamp:{value:40}}),this.upMat=Zs(z5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new L0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(ln(o/r,e/r)),this.up.push(ln(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,h=r;for(let p=0;p<this.levels;p++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Ks(o,this.downMat,this.down[p]),s=this.down[p].texture,a=this.down[p].width,h=this.down[p].height;let c=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,g=this.down[this.levels-1].height;for(let p=this.levels-1;p>=0;p--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[p].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/g),this.upMat.uniforms.uMix.value=p===this.levels-1?0:.85,Ks(o,this.upMat,this.up[p]),c=this.up[p].texture,u=this.up[p].width,g=this.up[p].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const P5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${pr}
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
}`,A5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${pr}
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
}`,I5=`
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
}`;class _5{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=ln(o,e,{generateMipmaps:!0,minFilter:t3}),this.ldr=ln(o,e,{type:Li}),this.fxaa=Zs(I5,{tSrc:{value:null},uRes:{value:new L0(o,e)}}),this.merge=Zs(P5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new Y0},uShaftRes:{value:new L0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ws(0,0,0,0)},uGRes:{value:new L0(o,e)}}),this.comp=Zs(A5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new L0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Pr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Pr.halo},uFringe:{value:Pr.fringe},uDistort:{value:Pr.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new me},uFlare:{value:1},uGlare:{value:new at},uWarm:p0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,h,c,u,g=!1){const p=this.merge.uniforms;p.tDepth.value=h??null,p.uLocalDaylight.value=!!(g&&h&&(c!=null&&c.isPerspectiveCamera)&&!(c instanceof Qd)&&!o.xr.isPresenting),c&&p.uLocalDaylight.value&&p.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(c.matrixWorld).multiply(c.projectionMatrixInverse),c&&(p.uNear.value=c.near,p.uFar.value=c.far),u&&p.uShaftRes.value.copy(u),p.tColor.value=e,p.tG.value=n,p.tAO.value=r,p.tShaft.value=s,p.tSSR.value=a,p.uAO.value=r?1:0,p.uShaft.value=s?1:0,p.uSSR.value=a?1:0,Ks(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Ks(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Ks(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const G5=`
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
}`;class E5{constructor(){Se(this,"a",ln(1,1));Se(this,"b",ln(1,1));Se(this,"mat");Se(this,"first",1);this.mat=Zs(G5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new L0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(s,.1),h.uFirst.value=this.first,h.uSize.value.set(n,r),this.first=0,Ks(o,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const co={segments:24,rectangles:8,mats:4,air:4};function u1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Na(t){return{value:Array.from({length:t},()=>new ws(0,0,0,0))}}function Ir(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function T5(t){const o=Ir(t,"section"),e=new Map;let n=0,r=0,s=0;for(const v of o.values()){e.set(v.id,Ir(v.lanes,v.id+" lane")),Ir(v.rectangles,v.id+" rectangle"),Ir(v.mats,v.id+" mat");for(const y of v.lanes){if(y.pts.length<2)throw Error(`Empty lane ${v.id}/${y.id}`);n+=y.pts.length-1}r+=v.rectangles.length,s+=v.mats.length}u1("lane segments",n,co.segments),u1("rectangles",r,co.rectangles),u1("mats",s,co.mats);const a=Na(co.segments),h=Na(co.segments),c=Na(co.rectangles),u=Na(co.rectangles),g=Na(co.rectangles),p=Na(co.mats),l={value:new ws(0,0,0,0)};let i=0,f=0,w=0;for(const v of o.values()){const y=e.get(v.id);for(const M of[...y.keys()].sort()){const A=y.get(M);let k=0;for(let S=1;S<A.pts.length;S++){const[m,x]=A.pts[S-1],[z,P]=A.pts[S],_=Math.hypot(z-m,P-x);if(!(_>0&&Number.isFinite(_)&&A.hw>0))throw Error(`Invalid segment ${v.id}/${M}/${S-1}`);a.value[i].set(m,x,z,P),h.value[i++].set(A.hw,A.front,k,A.kind),k+=_}}for(const M of v.rectangles)c.value[f].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),u.value[f].set(M.a0,M.a1,M.c0,M.c1),g.value[f++].set(M.kind,M.y,0,0);for(const M of v.mats)p.value[w].set(M.x,M.z,M.along,M.angle),l.value.setComponent(w++,M.across)}function d(v,y,M){var k,S;const A=(S=(k=e.get(v))==null?void 0:k.get(y))==null?void 0:S.pts;if(!(A!=null&&A[M])||!A[M+1])throw Error(`Missing paving axis ${v}/${y}/${M}`);return{value:new ws(...A[M],...A[M+1])}}return{segment:d,uniforms:{uLaneA:a,uLaneB:h,uRectA:c,uRectB:u,uRectC:g,uMatA:p,uMatAcross:l}}}const j5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${co.air}]; uniform vec4 uAirB[${co.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${pr}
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
  for (int i = 0; i < ${co.air}; i++) {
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
  for (int i = 0; i < ${co.air}; i++) {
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
}`;class q5{constructor(o,e,n,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new Y0);u1("shaft air boxes",r.length,co.air),this.rt=ln(o,e);const s=Array.from({length:co.air},()=>new ws),a=Array.from({length:co.air},()=>new ws);r.forEach((h,c)=>{s[c].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[c].set(h.ax,h.az,h.density,h.height)}),this.mat=Zs(j5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Y0},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new me},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const h=r.shadow.map;if(!h)return!1;const c=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),c.tDepth.value=n,c.tShadow.value=h.texture,c.uShadowMat.value.copy(r.shadow.matrix),c.uCam.value.copy(e.position),c.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),c.uSunColor.value.copy(s),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=e.near,c.uFar.value=e.far,c.uGain.value=a,c.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Ks(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const D5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${pr}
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
}`;class W5{constructor(o,e,n){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=ln(o,e),this.mat=Zs(D5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Y0},uProjInv:{value:new Y0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Ks(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const L5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class R5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Hn.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new E5);Se(this,"comp");Se(this,"debugMat",Zs(L5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new me(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new at);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new at);Se(this,"sunTmp",new at);Se(this,"camera",null);Se(this,"shaftResV",new L0(1,1));this.settings=e;const n=new e3({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=o3,n.outputColorSpace=s3,n.shadowMap.enabled=!0,n.shadowMap.type=n3,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=p0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const h=this.preset.maxPixels,c=Math.min(1,Math.sqrt(h/(s*a)))*r;s=Math.max(2,Math.round(s*c)),a=Math.max(2,Math.round(a*c)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var u,g,p,l;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(u=this.sceneRT)==null||u.dispose();const s=new a3(o,e);s.type=r3,this.sceneRT=new nh(o,e,{type:Tc,format:ul,count:2,samples:r,minFilter:sr,magFilter:sr,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((g=this.ao)==null||g.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new M5(i,f)}(p=this.shafts)==null||p.dispose();const[h,c]=a(n.rayScale);if(this.shafts=new q5(h,c,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new W5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new S5(o,e),this.comp?this.comp.resize(o,e):this.comp=new _5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,p0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(r,e,a,c),u=this.ao.rt.texture);let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let p=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,h,a,c),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,h,c,u,g,p,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Ks(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new at(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const p of this.preRender)p(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let c=null;this.ao&&r.ao&&(this.ao.render(n,e,s,h),c=this.ao.rt.texture);let u=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let g=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,h),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,c,u,g,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const on=Math.PI/180;function C5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*on,h=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*on,c=(23.439-4e-7*r)*on,u=Math.asin(Math.sin(c)*Math.sin(h)),g=Math.atan2(Math.cos(c)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*r)%360+e)*on-g,i=o*on,f=Math.sin(i)*Math.sin(u)+Math.cos(i)*Math.cos(u)*Math.cos(l),w=Math.asin(f),d=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(i)-Math.tan(u)*Math.cos(i))+Math.PI;return{elevation:w/on,azimuth:(d/on%360+360)%360}}function N5(t){const o=t.elevation*on,e=t.azimuth*on;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function F5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*on)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const V5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},a1={el:NaN,az:NaN},Kn={el:NaN,az:NaN};function h2(t){const o=V5[t],e=C5(new Date(o.when),h5,d5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Kn.el)&&Number.isFinite(Kn.az)&&(e.elevation=Kn.el,e.azimuth=Kn.az),Number.isFinite(a1.el)&&(e.elevation=a1.el),Number.isFinite(a1.az)&&(e.azimuth=a1.az);const n=N5(e),r=new at(n[0],n[1],n[2]).normalize(),s=F5(t==="golden"?Math.min(e.elevation,p0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new me(s[0],s[1],s[2]);return p0.uSunDir.value.copy(r),p0.uSunColor.value.copy(a),p0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),p0.uSkyHorizon.value.setRGB(...o.horizon),p0.uSkyMid.value.setRGB(...o.mid),p0.uSkyZenith.value.setRGB(...o.zenith),p0.uSkyGlow.value.setRGB(...o.glow),p0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const B5=`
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
}`,$5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,d2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${B5}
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
}`;function f2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?d2:d2.replace("layout(location = 1) out highp vec4 gNormal;","");return new gl({vertexShader:$5,fragmentShader:n,defines:e,uniforms:{uSunDir:p0.uSunDir,uSunColor:p0.uSunColor,uSkyHorizon:p0.uSkyHorizon,uSkyMid:p0.uSkyMid,uSkyGain:t?p0.uSkyGain:{value:1},uExpTex:p0.uExpTex,uSkyZenith:p0.uSkyZenith,uSkyGlow:p0.uSkyGlow,uSkyGround:p0.uSkyGround,uSkyWarm:p0.uSkyWarm,uDisc:{value:60}},side:h3,depthWrite:!1,depthTest:!1,toneMapped:!1})}class U5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new ml);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new _s(1,3);this.dome=new l0(e,f2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new l0(e,f2(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new c3(128,{type:Tc,generateMipmaps:!1}),this.cubeCam=new i3(.1,10,this.cubeRT),this.pmrem=new l3(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Be{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const c=this.extraSize[h],u=s&&s[h]?s[h]:new Array(c).fill(0);for(let g=0;g<c;g++)this.extra[h].push(u[g])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,h){const c=Da(o,e,r),u=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),g=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),p=this.vertex(o,c,s,a,h),l=this.vertex(e,c,s+u,a,h),i=this.vertex(n,c,s+u,a+g,h),f=this.vertex(r,c,s,a+g,h);this.tri(p,l,i),this.tri(p,i,f)}quadUV(o,e,n,r,s,a,h,c){const u=Da(o,e,r),g=this.vertex(o,u,s[0],s[1]),p=this.vertex(e,u,a[0],a[1]),l=this.vertex(n,u,h[0],h[1]),i=this.vertex(r,u,c[0],c[1]);this.tri(g,p,l),this.tri(g,l,i)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,h,c){const u=-r,g=n,p=s/2,l=a/2,i=(M,A)=>[o+n*M+u*A,e+r*M+g*A],f=i(-p,-l),w=i(p,-l),d=i(p,l),v=i(-p,l),y=(M,A)=>this.quad([M[0],h,M[1]],[A[0],h,A[1]],[A[0],c,A[1]],[M[0],c,M[1]],0,h);y(w,f),y(d,w),y(v,d),y(f,v),this.quad([f[0],c,f[1]],[v[0],c,v[1]],[d[0],c,d[1]],[w[0],c,w[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const l of s)a.push(...l);const h=o.map(l=>new L0(l[0],l[1])),c=s.map(l=>l.map(i=>new L0(i[0],i[1]))),u=ca.triangulateShape(h,c),g=n?[0,1,0]:[0,-1,0],p=this.vertexCount;for(const l of a){const i=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],g,i[0],i[1])}for(const l of u){const i=a[l[0]],f=a[l[1]],w=a[l[2]];(f[0]-i[0])*(w[1]-i[1])-(f[1]-i[1])*(w[0]-i[0])<0===n?this.tri(p+l[0],p+l[1],p+l[2]):this.tri(p+l[0],p+l[2],p+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new go;o.setAttribute("position",new P0(this.pos,3)),o.setAttribute("normal",new P0(this.nor,3)),o.setAttribute("uv",new P0(this.uv,2)),o.setAttribute("aSeed",new P0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new P0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new ah(this.idx,1):new rh(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Da(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],c=e[2]-t[2];let u=r*c-s*h,g=s*a-n*c,p=n*h-r*a;const l=Math.hypot(u,g,p)||1;return u/=l,g/=l,p/=l,[u,g,p]}const O5=`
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
`,H5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function zl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=vo.awnings.find(i=>i.id===e),r=dr.terraces.find(i=>i.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,h=a[0]-s[0],c=a[1]-s[1],u=Math.hypot(h,c),g=r+n.height+n.drop,p=t||o?n.depth:Math.min(1.85,n.depth),l=g-n.drop*p/n.depth;return{start:`vec2(${s.map(pe).join(",")})`,along:`vec2(${pe(h/u)},${pe(c/u)})`,width:pe(u),top:pe(g),reach:pe(p),lip:pe(l)}}const Fa=zl(!0),Va=zl(!1),sn=zl(!1,!0),Y5=`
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
  vec2 start = west ? ${Fa.start} : (porch ? ${sn.start} : ${Va.start});
  vec2 along = west ? ${Fa.along} : (porch ? ${sn.along} : ${Va.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Fa.width} : (porch ? ${sn.width} : ${Va.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Fa.top} : (porch ? ${sn.top} : ${Va.top});
  float lip = west ? ${Fa.lip} : (porch ? ${sn.lip} : ${Va.lip});
  float reach = west ? ${Fa.reach} : (porch ? ${sn.reach} : ${Va.reach});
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
`,X5=`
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
    vec2 footPos = vec2(${So.foot.join(",")});
    vec2 climb = normalize(vec2(${So.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${So.foot.join(",")});
      vec2 up = normalize(vec2(${So.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${So.foot.join(",")});
      vec2 up = normalize(vec2(${So.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${So.foot.join(",")});
      vec2 up = normalize(vec2(${So.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${ja.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ja.axis.along.join(",")}));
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
      vec2 axis = ${sn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${sn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${sn.width},${sn.width}+.10,along))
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
`;function Ne(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new d3({...o,clearcoat:1}):new f3(o);return e.shadowSide=Do,e.onBeforeCompile=n=>{if(n.uniforms.uTime=p0.uTime,n.uniforms.uWind=p0.uWind,n.uniforms.uSunDir=p0.uSunDir,n.uniforms.uSunColor=p0.uSunColor,n.uniforms.uBounce=p0.uBounce,n.uniforms.uProbeOn=p0.uProbeOn,n.uniforms.uProbeA=p0.uProbeA,n.uniforms.uProbeB=p0.uProbeB,n.uniforms.uProbeC=p0.uProbeC,n.uniforms.uProbeD=p0.uProbeD,n.uniforms.uProbeOrigin=p0.uProbeOrigin,n.uniforms.uProbeSize=p0.uProbeSize,n.uniforms.uPcss=p0.uPcss,n.uniforms.uFlash=p0.uFlash,n.uniforms.uCoverA=p0.uCoverA,n.uniforms.uCoverB=p0.uCoverB,n.uniforms.uGroundBounce=p0.uGroundBounce,n.uniforms.uSkyWarm=p0.uSkyWarm,t.uniforms)for(const g of Object.keys(t.uniforms))n.uniforms[g]=t.uniforms[g];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${H5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?Y5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${O5}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+X5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+u:u),a=a.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Zt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function xn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function b(t,o,e){return o+(e-o)*t()}function h0(t,o,e){const[n,r]=k0(t,o);return new at(n,e,r)}const F0=t=>[t.x,t.y,t.z];function Xt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),c=a.clone().cross(h),u=g=>h.clone().multiplyScalar(Math.cos(g*2*Math.PI/s)).addScaledVector(c,Math.sin(g*2*Math.PI/s));for(let g=0;g<s;g++){const p=u(g),l=u(g+1);if(s>=6&&n>=.01)for(const[i,f,w]of[[o,n,-1],[e,r,1]]){const d=F0(a.clone().multiplyScalar(w)),v=t.vertex(F0(i),d,0,0),y=M=>t.vertex(F0(i.clone().addScaledVector(M,f)),d,M.dot(h)*f,M.dot(c)*f);t.tri(v,y(w>0?p:l),y(w>0?l:p))}t.quad(F0(o.clone().addScaledVector(p,n)),F0(o.clone().addScaledVector(l,n)),F0(e.clone().addScaledVector(l,r)),F0(e.clone().addScaledVector(p,r)))}}const qn=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function Cc(t,o,e,n){function r(c,u,g){e(c,u,.005,.0015,3);const p=t()*.5;for(let l=0;l<11;l++){const i=l*2.4+u.x*.9,f=l%2===0||o>=.75,w=.06+t()*.085,d=.023+t()*.025,v=.035+t()*.086,y=.045+t()*.075,M=p+.18*t();f&&n(c.clone().lerp(u,l/10),i,w,d,v,y,M)}if(g&&t()<.34)for(let l=0;l<6;l++)n(u,l*1.047,.044,.03,.055+t()*.029,.025,g)}function s(c,u,g,p,l=0){for(let i=0;i<8;i++){const f=i*2.4+u,w=c.clone().add(qn(f,p*.58,g*(.34+t()*.31)));e(c,w,.017,.006,5);for(let d=0;d<5;d++){const v=f+d*.91-1.82,y=w.clone().add(qn(v,p*(.34+t()*.45),g*(.08+t()*.35)));r(w,y,l)}}}function a(c,u,g,p){e(c,u,.026,.017),e(u,g,.018,.009);for(let l=0;l<8;l++){const i=g.clone().lerp(u,t()**2),f=i.clone().add(qn(2.4*l,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let w=0;w<4;w++)r(f,f.clone().add(qn(w*1.57,.12+t()*.15,t()*.43-.22)),p)}}function h(c,u,g){e(c,u,.133,.085,9);for(const p of g)e(u,p,.078,.051,9);for(let p=0;p<13;p++){const l=g[p%g.length],i=l.clone().add(qn(p*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(qn(p*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,i,.042,.03),e(i,f,.03,.013);for(let w=0;w<12;w++){const d=f.clone().add(qn(w*2.4,.52,t()*.83-.31));e(f,d,.014,.004,4);for(let v=0;v<6;v++)r(d,d.clone().add(qn(v,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:h}}const p2=new at(0,1,0),_r=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function Z5(t,o){const e=new Ao;e.name="W1-planting";let n=Zt(3090);const r=new Be,s=new Be,a=new Be;function h(v){const[y,M]=xs(v.x,v.z);if(y<10.1){if(y<=8.5)return v;const S=y-8.5-.3*Math.tanh((y-8.5)/.3);return new at(v.x-Ys.ax*S,v.y,v.z-Ys.az*S)}const A=-M-1.55;if(A<=0)return v;const k=A-.3*Math.tanh(A/.3);return new at(v.x+Ys.cx*k,v.y,v.z+Ys.cz*k)}function c(v,y,M,A,k,S,m,x=2){const z=_r(y+Math.PI/2,1,0),P=_r(y,M,k);r.seed=m;const _=z.clone().multiplyScalar(8e-4);let j=[v.clone().sub(_),v,v.clone().add(_)];for(let I=1;I<=x;I++){const G=I/x,E=v.clone().addScaledVector(P,G).addScaledVector(p2,-S*G*G),T=A*(.035+.965*Math.sin(G*Math.PI)**.64),R=E.clone().addScaledVector(p2,-.24*T),q=[R.clone().addScaledVector(z,-T),E,R.clone().addScaledVector(z,T)];for(let W=0;W<2;W++)r.quadUV(F0(h(j[W])),F0(h(q[W])),F0(h(q[W+1])),F0(h(j[W+1])),[W/2,(I-1)/x],[W/2,G],[(W+1)/2,G],[(W+1)/2,(I-1)/x]);j=q}}const{climber:u,shrub:g,tree:p}=Cc(()=>n(),o,(v,y,M,A,k)=>{if(Xt(s,h(v),h(y),Math.max(M,.007),Math.max(A,.0035),k),k===5&&v.y<.69)for(let S=1;S<=6;S++)c(v.clone().lerp(y,S/7),S*2.4+y.z,.118,.052,.095,.064,.29)},(v,y,M,A,k,S,m)=>{const x=m>.7?.93:v.y>1.55?1.57:1.17;c(v,y,M*x,A*x,k,S*x,m)});for(let v=11.82;v<25.6;v+=.245+n()*.1)g(h0(v,-1.31,.678),v,.59+.19*n(),.22);n=Zt(4094428816);for(const[v,y,M]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const A=h0(v,-1.76,.67);for(let k=-2;k<=2;k++){const S=A.clone().lerp(h0(v+k*.38,-1.68,.69+y),.62),m=h0(v+k*.43,-1.73+n()*.14,.67+y+n()*.37);u(A,S,m,M)}}n=Zt(3092);for(let v=-3;v<=3;v++)u(h0(28.25,-1.76,.68),h0(28.25+v*.18,-1.8,1.46),h0(28.25+v*.41,-1.69,1.87+.17*n()),.91);n=Zt(3685289768);for(const v of[19.13,23.93,24.33]){const y=h0(v,-1.4,1.43+n()*.35);Xt(s,h0(v+.09,-1.39,.67),y,.038,.023);for(let M=0;M<23;M++)c(y,M*2.4,.3+n()*.25,.078,.26+n()*.48,.14+M*.04,.735,8)}n=Zt(687629809);const l=h0(7.5,-2.03,2.36);Xt(a,h0(7.26,-1.85,1.37),l,.165,.121,9);for(let v=0;v<17;v++){const y=v*2.4,M=l.clone().add(_r(y,.48,.71-v*.056));Xt(s,l,M,.026,.015);for(let A=-8;A<=8;A++)c(M,y+A*.123,.69-.003*A*A,.047,.75-v*.044,.25+n()*.31,.33+n()*.29,4)}n=Zt(2770714907);for(let v=6.57;v<8.82;v+=.31)g(h0(v,-1.3,1.38),v,.19,.24,.81);n=Zt(724199201);const i=h0(11.84,-1.65,1.31);Xt(a,h0(11.82,-1.54,.684),h(i),.14,.109,9);for(let v=0;v<19;v++){const y=v*2.4,M=.63+.15*n(),A=.95-.032*v;let k=i;for(let S=1;S<=20;S++){const m=S/20,x=i.clone().add(_r(y,M*m,A*m-.38*m*m));if(Xt(s,h(k),h(x),.009,.007,3),S>=3)for(const z of[-1,1])c(x,y+z*1.12,.176*Math.sin(m*2.99),.011,.088,.045,.24);k=x}}n=Zt(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(h0(v,-1.53,.68),v,(v<14?1.51:.91)+.39*n(),.35,v<13?.81:.91);n=Zt(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])g(h0(v,-1.43,.68),v,1.39+n()*.38,.29);n=Zt(1925033327);const f=h0(13.43,2.26,2.57);p(h0(13.75,2.33,0),f,[h0(13.04,2.37,3.15),h0(13.79,2.13,2.96),h0(13.39,1.76,3.34)]);const w=Ne({key:"W1-garden",translucency:!0,surface:`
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
}`});w.side=Do;const d=new l0(r.build(),w);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,e.add(d);for(const[v,y,M]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const A=new l0(y.build(),M);A.name=v,A.castShadow=A.receiveShadow=!0,e.add(A)}return e.userData.dispose=()=>{e.removeFromParent();for(const v of e.children)v instanceof l0&&v.geometry.dispose();w.dispose()},e}const pc=a0(k0(0,0),[22.77,45.73]),ka=(t,o=0)=>pt(pc,t,-o);function $n(t,o){const[e,n]=ve(pc,t,o);return[e,-n]}const Un=t=>.85-.04*yo((t-2)/42,0,1),En=[1.35,2.8],v1=En[0]-.38,uc=t=>{const o=yo((1.56-t)/.56,0,1);return En[0]-(En[0]-v1)*o*o},Mh=(t,o)=>W0(t)-.39*yo((o-1)/4.3,0,1);function K5(t,o){const[e,n]=$n(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=Rc(t,o);if(r>=uc(s)&&r<=En[1]&&s>=1&&s<=5.3)return Mh(r,s);if(r<=0&&Math.abs(s)<=1)return Un(e)}if(n<=1.85||xs(t,o)[0]<=2&&e<2)return Un(e)}}function J5(t,o){const[e,n]=$n(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=xs(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[r,s]=Rc(t,o);return r<=.05&&Math.abs(s)<.76||r>uc(s)+.2&&r<En[1]-.2&&s>.65&&s<5.05}const An=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Q5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Sl=t=>$d.find(o=>o.id===t),H0=Sl("north-pool-gateway-patio"),bn=Sl("north-pool-gateway-planter"),ta=Sl("north-pool-gateway-west-bed"),ko=H0.rise,u2=H0.face.thickness,ii=t=>(t.face.height??t.rise)+t.face.coping.height,ur=oc.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,C1=t=>Uo(t.outline)>0?1:-1,mr=(t,o)=>ll(t,o),fs=Bd(H0)[0],qo=a0(fs.foot,fs.up),js={r:.14,across:fs.width/2+.14,front:-.06,back:fs.run+.05},Z1=H0.insetSteps[0],Wn=mr(H0,Z1.edge),Hs={...Z1,run:(Z1.risers-1)*Z1.tread,width:Wn.length},Yr=a0([(Wn.a[0]+Wn.b[0])/2-Wn.n[0]*Hs.run,(Wn.a[1]+Wn.b[1])/2-Wn.n[1]*Hs.run],Wn.n);function kh(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=mr(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function K1(t,o){const e=n=>{const[r,s]=t[n],[a,h]=t[n+1],c=Math.hypot(a-r,h-s);return[-(h-s)/c,(a-r)/c]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),h=e(Math.min(t.length-2,s)),c=[a[0]+h[0],a[1]+h[1]],u=o*2/Math.max(c[0]**2+c[1]**2,.8);return[n+c[0]*u,r+c[1]*u]})}const tf=kh(H0).map(t=>{const{inset:o,depth:e}=H0.planting,n=C1(H0),r=.1,s=(u,g)=>{const p=Math.hypot(g[0]-u[0],g[1]-u[1]);return[u[0]+(g[0]-u[0])*r/p,u[1]+(g[1]-u[1])*r/p]},a=t[t.length-1];Math.hypot(a[0]-ta.outline[0][0],a[1]-ta.outline[0][1])<.002&&(t=[...t,ta.outline[1]]);const h=t.length,c=[s(t[0],t[1]),...t.slice(1,-1),s(t[h-1],t[h-2])];return[...K1(c,n*(o-e/2)),...K1(c,n*(o+e/2)).reverse()]}),Bi=vo.furniture.filter(t=>t.id.startsWith("station-"));vo.climbers.find(t=>t.id==="gateway-patio-climber");const mc=.14,r1={length:1.8,width:.9},ef=vo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),$i=k3.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=An.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=a0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:ef.find(a=>{const[h,c]=ve(r,...a.at);return Math.abs(c)<.1&&h>0&&h<s})}}),Ui=An.find(t=>t.id==="6265201UF1366N_part1").ring,[,J1,ir]=Ui,Gr=a0(J1,[ir[0]-J1[0],ir[1]-J1[1]]),of={frame:Gr,width:ve(Gr,...ir)[0],depth:(ve(Gr,...Ui[5])[1]+ve(Gr,...Ui[6])[1])/2},zh=(t,o)=>Math.hypot(t[0]-J1[0],t[1]-J1[1])<.001&&Math.hypot(o[0]-ir[0],o[1]-ir[1])<.001,sf=H0.edges.flatMap((t,o)=>t.kind==="house"?[mr(H0,o)]:[]),Sh=(t,o)=>zh(t,o)||sf.some(e=>na(...t,...e.a,...e.b)<.05&&na(...o,...e.a,...e.b)<.05),Er=[...H0.outline,...bn.outline,...ta.outline,...ur].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),Pl=(t,o)=>t>Er[0]-.5&&t<Er[2]+.5&&o>Er[1]-.5&&o<Er[3]+.5,m2=Math.min(...ur.map(t=>t[0]))-.3,nf=(t,o)=>Pl(t,o)&&($0(t,o,H0.outline)||$0(t,o,bn.outline)||$0(t,o,ta.outline)||$0(t,o,ur)),Ph=(t,o)=>{const[e,n]=ve(Yr,t,o);return e>=0&&e<Hs.run&&Math.abs(n)<=Hs.width/2?e:void 0};function af(t,o){if(!Pl(t,o))return;const e=Ph(t,o);if(e!==void 0)return ko*(Math.floor(e/Hs.tread)+1)/Hs.risers;if(!$0(t,o,H0.outline))return;const[n,r]=ve(qo,t,o);if(n>=0&&n<fs.run&&Math.abs(r)<=fs.width/2)return fs.riser*(Math.floor(n/fs.stair.tread+1e-9)+1);for(const{frame:s,door:a}of $i)if(a!=null&&a.step){const[h,c]=ve(s,t,o),[u]=ve(s,...a.at);if(c>-.36-mc&&Math.abs(h-u)<a.width/2+.1)return ko+a.step}return ko}const On=.2,rf=H0.edges.flatMap((t,o)=>{if(t.open||o===H0.openings[0].edge||o===Z1.edge)return[];const{a:e,b:n,n:r}=mr(H0,o),s=t.kind==="house"?0:u2/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+mc:u2/2)+On}]}),cf={a:pt(qo,js.front+js.r,js.across),b:pt(qo,js.back,js.across),r:js.r+On},lf=[...rf,cf],li=(t,o,e,n)=>$0(t,o,e)||e.some((r,s)=>na(t,o,...r,...e[(s+1)%e.length])<n);function hf(t,o){if(!Pl(t,o))return;const e=$0(t,o,H0.outline)||Ph(t,o)!==void 0;if(li(t,o,ta.outline,On)||li(t,o,bn.outline,On)||lf.some(n=>na(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return df(t,o)?!0:void 0;if(tf.some(n=>li(t,o,n,On-.05)))return!1;for(const n of Bi){const[r,s]=ve(a0(n.at,Ah(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<r1.length/2+.1+On&&Math.abs(s)<r1.width/2+.6+On)return!1}else if(Math.hypot(r,s)<.28+On)return!1}return!0}const Ah=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],g2=mr(bn,35),df=(t,o)=>$0(t,o,ur)&&na(t,o,...g2.a,...g2.b)>1.2,vn=.5,va=6.19;function ff(t,o){const e=[],n=([E,T],R)=>[E,R,T],r=(E,T,R)=>n(pt(t,E,T),R),s=(E,T,R)=>n(pt(o,E,T),R),a=rn.steps.width/2,h=rn.steps.risers[0],c=rn.steps.end,u=t1.planter.ring,g=u.reduce((E,T,R)=>T[1]>u[E][1]?R:E,0),p=u.slice(g+1).map(E=>n(E,0)),l=p[0],i=p[p.length-1],f=r(h,-a,0),w=r(c,-a,vn),d=r(va,-a,vn),v=r(va,a,vn),y=s(z0.end,z0.across[1],vn),M=s(z0.end,1.05,vn),A=[-139.4,vn,99.8],k=[-141.1,0,99.8],S=r(va+1.6,-a,0),m=(E,T,R,q)=>e.push([E,T,R],[E,R,q]);m(f,w,A,i);for(let E=1;E<p.length;E++)e.push([p[E],A,p[E-1]]);e.push([l,A,M]),m(w,d,k,A),e.push([d,S,k],[k,M,A]);const x=n(cn(uo,-1),W0(uo)),z=34.18,P=n(cn(z,-1),W0(z)),_=n(cn(z,-1.45),0);e.push([k,x,M],[k,_,x],[x,_,P]),m(l,M,y,s(.62,z0.across[1],0));const j=r(c,a,vn),I=r(va,1.6,0);m(w,j,v,d),m(d,v,r(va+1.6,a,0),S),m(j,v,I,r(h,a,0)),e.push([v,I,r(va+1.6,a,0)]);const G=e.map(([E,T,R])=>{const q=T[0]-E[0],W=T[2]-E[2],C=R[0]-E[0],F=R[2]-E[2],V=q*F-W*C,B=T[1]-E[1],N=R[1]-E[1],H=(W*N-B*F)/V,K=(B*C-q*N)/V,ft=Math.hypot(H,1,K),gt=[H/ft,1/ft,K/ft];return{a:E,b:T,c:R,dx:q,dz:W,ex:C,ez:F,det:V,normal:gt}});return{height(E,T){if(!(E<-146||E>-135||T<87||T>102))for(const{a:R,b:q,c:W,dx:C,dz:F,ex:V,ez:B,det:N}of G){const H=((E-R[0])*B-(T-R[2])*V)/N,K=((T-R[2])*C-(E-R[0])*F)/N;if(H>=-1e-8&&K>=-1e-8&&H+K<=1+1e-8)return(1-H-K)*R[1]+H*q[1]+K*W[1]}},draw(E){for(const{a:T,b:R,c:q,det:W,normal:C}of G){const F=V=>E.vertex(V,C,V[0],V[2]);E.tri(F(T),F(W<0?R:q),F(W<0?q:R))}}}}const pf=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],uf=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],gr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],mf=Q5;function v2(t){const[o,e,n,r]=hl(t);return(s,a,h=0)=>{if(s<o-h||s>n+h||a<e-h||a>r+h)return!1;if($0(s,a,t))return!0;if(h>0){for(let c=0,u=t.length-1;c<t.length;u=c++)if(na(s,a,...t[u],...t[c])<h)return!0}return!1}}function Ih(t){const o=t.water,e=ca.area(o.map(([r,s])=>new L0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[h,c]=o[(a+1)%o.length],[u,g]=o[(a+2)%o.length];return h===r&&c===s||u===r&&g===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:v2(n),apron:v2(t.deck)}}const In=Ih({id:"north",centre:[-176.66,20.09],water:mf,deck:pf,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Nc=Ih({id:"middle",centre:[-128.57,91.95],water:uf,deck:gr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),gf=In.wet,vf=Nc.wet;function gc(t,o){return In.apron(t,o)||Nc.apron(t,o)}function _h(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function wf(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=_h(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let hi;const Gh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Eh(){if(hi)return hi;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=_h(o);for(const[a,h,c,u]of[[0,-189,8,In],[1024,-141,80,Nc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-c*e),o.lineJoin="round",!a){const g=oc.surfaces.find(p=>p.id==="north-pool-lawn");n(g.outline,"#004000");for(const p of oc.surfaces)if(p.finish==="crazy-paving"){p.outline&&n(p.outline,"#400000");for(const l of p.lines??[]){o.beginPath();for(const[i,f]of l)o.lineTo(i,f);r(p.width,"#400000")}}}wf(o,u),o.restore()}const s=new fr(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=sr,hi=s,s}const[di,w2]=fo.gateway.points,N1=a0(fo.lane.from,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),Q1=a0(di,[w2[0]-di[0],w2[1]-di[1]]),Th=-ve(Q1,N1.ox,N1.oz)[1]/(Q1.cx*N1.ax+Q1.cz*N1.az),qe=a0(pt(N1,Th,0),[Q1.cx,Q1.cz]),g0=a0(So.foot,[So.toward[0]-So.foot[0],So.toward[1]-So.foot[1]]),b0=.6,Bo=So.end,Qo=So.risers,{foot:fi,toward:x2}=rn.steps,vr=a0(fi,[x2[0]-fi[0],x2[1]-fi[1]]),xo=a0(ja.axis.origin,ja.axis.along),_a={id:"elena-south",name:"Calle Elena (south)",pts:oh.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},zs=a0(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),jh=ff(vr,zs),Al=15.8,m1=[-154.45,99.4],vc=pt(zs,Al,0),eo=a0(m1,[vc[0]-m1[0],vc[1]-m1[1]]),ps=Math.hypot(vc[0]-m1[0],vc[1]-m1[1]),qh={id:"eva-west",name:"Calle Eva",pts:[_a.pts[_a.pts.length-1],z0.foot,pt(zs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Dh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],m1],hw:.85,front:2.3,walk:[0,99],kind:2},ms=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[fo.lane.from,fo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},_a,Dh,qh],ke=a0(io.frame.origin,io.frame.along),ys=io.frame.length,i0=io.frame.halfWidth,Ye=io.level.rise,Sn=Ye+2.65,Ts=.087,lr=.94,Wa=.94,w1=io.doors.map(t=>{const o=Math.max(t.along,io.level.rampLength+Wa+.26+t.width/2),e=t.width/2+.26+Wa/2;return{...t,along:o,bays:[o-e,o+e]}});function Oi(t,o,e=0){return Math.abs(o)<=i0+lr-e&&w1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<Wa/2-e))}const Tr=j1.points.map(([t,o])=>ve(ke,t,o)),oo={a0:ys,a1:(Tr[0][0]+Tr[1][0])/2,hw:Math.abs(Tr[0][1]-Tr[1][1])/2},xf={a0:-1.6},Po={a0:oo.a1,a1:oo.a1+5,hw:1.7,path:.95},mo=a0([-170.75,68.45],[.3,.954]),Es=1.15,us=7.4,V0=1.45,Cs=b0+2.85,Hi=[-176.66,20.09],Yi=[-128.57,91.95],bf=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Ko=[{id:"walk-apron",f:ke,a0:xf.a0,a1:.02,c0:-i0,c1:i0,kind:1,y:0},{id:"walkway",f:ke,a0:0,a1:ys,c0:-i0,c1:i0,kind:2,y:Ye},{id:"walk-court",f:ke,a0:oo.a0,a1:oo.a1,c0:-oo.hw,c1:oo.hw,kind:2,y:Ye},{id:"miguel",f:mo,a0:0,a1:us,c0:-V0,c1:V0,kind:2,y:b0},{id:"junction",f:a0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ke,a0:Po.a0,a1:Po.a1-.5,c0:-.95,c1:Po.path,kind:1,y:Ye},{id:"miguel-return",f:eo,a0:-.25,a1:ps,c0:-1.27,c1:1.27,kind:2,y:b0}];function yf(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=io.level;return o>e[0]?Math.min(1,t/n)*Ye:Ye*r.filter(s=>t>=s).length/r.length}function Mf(t,o){return t<0?0:t>=z0.end?.5+(b0-.5)*Math.min(1,(t-z0.end)/(Al-z0.end)):o>=z0.across[0]&&o<=z0.across[1]?.5*z0.risers.filter(e=>t>=e).length/z0.risers.length:.5*t/z0.end}function Il(t,o){const e=af(t,o);if(e!==void 0)return e;const n=J3(t,o);if(n!==void 0)return n;const r=W3(t,o);if(r!==void 0)return r;const s=s5(t,o);if(s!==void 0)return s;const a=K5(t,o);if(a!==void 0)return a;const[h,c]=ve(ke,t,o);if(h>=0&&h<=ys&&Math.abs(c)<=i0)return yf(h,c);if(Oi(h,c))return Ye+Ts;if(h>ys&&h<=oo.a1&&Math.abs(c)<=oo.hw||h>oo.a1&&h<=Po.a1+.3&&Math.abs(c)<=Po.hw+.3)return Ye;const[u,g]=ve(vr,t,o);if(u>=0&&u<=rn.steps.end&&Math.abs(g)<=rn.steps.width/2)return vn*rn.steps.risers.filter(A=>u>=A).length/rn.steps.count;const p=jh.height(t,o);if(p!==void 0)return p;const[l,i]=ve(g0,t,o);if(l>0&&Math.abs(i)<2.2)return l>=Bo?b0:i>=So.across[0]?b0*Qo.filter(A=>l>=A).length/Qo.length:b0*l/Bo;const[f,w]=ve(zs,t,o);if(f>=0&&f<Al+1.1&&Math.abs(w)<1.1)return Mf(f,w);const[d,v]=ve(eo,t,o);if(d>-.5&&d<=ps&&Math.abs(v)<1.4)return b0;const[y,M]=ve(mo,t,o);return y>-1&&y<us+1&&Math.abs(M)<2||_n(Dh,t,o).d<2?b0:0}function _n(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],h=t.pts[s+1],c=h[0]-a[0],u=h[1]-a[1],g=Math.hypot(c,u);let p=((o-a[0])*c+(e-a[1])*u)/(g*g);p=Math.max(0,Math.min(1,p));const l=a[0]+c*p,i=a[1]+u*p,f=Math.hypot(o-l,e-i);f<n.d&&(n={d:f,s:r+p*g,side:Math.sign(c*(e-a[1])-u*(o-a[0]))}),r+=g}return n}function ls(t,o,e,n=0){const[r,s]=ve(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function G0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function kf(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],h=s[1]-r[1],c=Math.hypot(a,h),u=a/c,g=h/c,p=-g*o,l=u*o,i=.02;if(e.push([[r[0]-u*i+p,r[1]-g*i+l],[s[0]+u*i+p,s[1]+g*i+l],[s[0]+u*i-p,s[1]+g*i-l],[r[0]-u*i-p,r[1]-g*i-l]]),n>0){const f=[];for(let w=0;w<16;w++){const d=w/16*Math.PI*2;f.push([r[0]+Math.cos(d)*o,r[1]+Math.sin(d)*o])}e.push(f)}}return e}function $o(t,o,e,n){const r=o.map(([s,a,h])=>[s,n??a-e,h]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function x1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let p=1;p<=e;p++){const l=o[p-1],i=o[p];for(let f=0;f<4;f++){const w=(f+1)%4;t.quad(l[f],l[w],i[w],i[f])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[h,c,u,g]=o[e];t.quad(h,c,u,g)}function La(t,o){x1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function no(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((p,l)=>{const i=p[0],f=p.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(p=p.slice(0,-1));const w=Uo(p);if(!w)throw Error("Empty wall contour");return w>0==(l===0)?p:[...p].reverse()}),h=([p,l],i)=>{const[f,w]=pt(o,p,i);return[f,l,w]},c=a.map(p=>p.map(([l,i])=>new L0(l,i))),u=ca.triangulateShape(c[0],c.slice(1)),g=a.flat();for(const p of[-1,1]){const l=t.vertexCount,i=[o.cx*p,0,o.cz*p];for(const f of g)t.vertex(h(f,p<0?e:n),i,...f);for(const[f,w,d]of u)p>0?t.tri(l+f,l+w,l+d):t.tri(l+f,l+d,l+w)}for(const p of a)p.forEach((l,i)=>{const f=p[(i+1)%p.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const zf=()=>Ne({key:"eva-mat",surface:`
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
}`}),Sf=()=>Ne({key:"eva-cover",surface:`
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
}`});function Wh(t,o,e){const n=Zt(2708),r=t(Ne({key:"eva-leaf",params:{side:Do},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new at(0,1,0),h=x=>x.toArray();function c(x,z,P,_=P*.65){_=Math.max(_,.0035);const j=z.clone().sub(x).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new at(1,0,0):a).normalize(),G=j.clone().cross(I),E=P>.036?8:3;let T=x.clone().addScaledVector(I,P),R=z.clone().addScaledVector(I,_);for(let q=1;q<=E;q++){const W=Math.PI*2*q/E,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(G,Math.sin(W)),F=x.clone().addScaledVector(C,P),V=z.clone().addScaledVector(C,_);s.quad(h(T),h(F),h(V),h(R)),P>.024&&(s.quad(h(x),h(F),h(F),h(T)),s.quad(h(z),h(R),h(R),h(V))),T=F,R=V}}function u(x,z,P,_,j,I=0,G=n,E=1){if(P<.001)return;const T=Math.cos(z),R=Math.sin(z),q=x.clone().add(new at(T*P,_,R*P*E)),W=x.clone().lerp(q,.49);W.y+=P*.21,r.seed=I+G();for(const C of[-1,1]){const F=W.clone().add(new at(R*j*C,-j*.38,-T*j*C*E)),V=x.clone().lerp(q,.81).add(new at(R*j*C*.66,P*.08,-T*j*C*E*.66));r.quadUV(h(x),h(F),h(V),h(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function g(x,z,P,_=0,j=1){const I=n()*6;for(let G=0;G<P;G++){const E=z*(.51+.6*n());u(x,I+G*2.4,E,E*(n()*1.9-.96),E*(_?.43:.24),_,n,j)}}function p(x,z,P,_,j=0,I=1){const G=s.idx.length,E=r.idx.length;for(let T=0;T<_*(.55+e*.45);T++){const R=T*2.4,q=P*Math.sqrt(n()),W=x.clone().add(new at(Math.cos(R)*q,z*(.5+n()*.51),Math.sin(R)*q*I));c(x,W,.009,.003);for(let C=1;C<=3;C++)g(x.clone().lerp(W,C/3),.089+P*.13,6,0,I);j&&n()<.23&&g(W,.048,7,j,I)}x.x>v1-P-.12&&x.x<En[1]+P+.12&&x.z>1&&(s.idx.length=G,r.idx.length=E)}for(const[x,z]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=x;P<z;P+=.14)p(new at(P,W0(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=x+.51;P<z;P+=1.26+n()*.75)p(new at(P,W0(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,z]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=x;P<z;P+=.26){const _=x>32?x+(P-x)*.9:Math.max(x+.15,Math.min(P,z-.22));p(new at(_,x>32?W0(_)+.17:W0(x)+.26,x>32?Sr(_):-1.26),.46+n()*.36,.17,14,n()<.5?2:1,x>32?(Sr(_)-cr)/.32:.72)}function l(x,z,P,_,j){const I=x.clone().add(new at(Math.cos(z)*P,P*(.31+n()),Math.sin(z)*P));if(x.x<22?(_===3&&(I.y+=.76*P),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const G=x.clone().lerp(I,.43);G.y-=.09*P,G.x+=.11*P*Math.sin(z),c(x,G,j,j*.83),c(G,I,j*.83,j*.64)}else c(x,I,j,j*.64);if(_)for(let G=0;G<3;G++)l(I,z+G*2.1+n(),P*.66,_-1,j*.56);else{const G=x.x<22?.315:.263;for(let E=0;E<4;E++)g(x.clone().lerp(I,.25*(E+1)),G,9)}}const i=new at(31.47,.82,-3.05),f=t(o.pot);for(let x=0;x<20;x++){const z=(P,_,j)=>[i.x+Math.cos(P*Math.PI/10)*_,j,i.z+Math.sin(P*Math.PI/10)*_];f.quad(z(x,.18,.82),z(x,.265,1.24),z(x+1,.265,1.24),z(x+1,.18,.82)),f.quad(z(x,.27,1.19),z(x,.27,1.26),z(x+1,.27,1.26),z(x+1,.27,1.19)),t(o.soil).quad(z(x,0,1.24),z(x+1,.27,1.24),z(x+1,.27,1.24),z(x,.27,1.24))}const w=new at(31.31,2.14,-2.91);c(i,w,.042);for(let x=0;x<8;x++)l(w,x*2.4,.23+.03*x,1,.018);p(new at(31.47,1.21,-3.05),.32,.21,14);const d=new at(17.34,.87,-1.31),v=new at(17.04,2.73,-1.03),y=new at(17.37,1.63,-1.26),M=[[d,.135],[d.clone().lerp(y,.68),.111],[y,.11],[y.clone().lerp(v,.22),.099],[v,.078]];for(let x=0;x<12;x++){let z=function(P,_){const[j,I]=M[P],G=_*Math.PI/6;return h(j.clone().add(new at(Math.cos(G)*I,0,Math.sin(G)*I)))};for(let P=1;P<M.length;P++)s.quad(z(P-1,x),z(P,x),z(P,x+1),z(P-1,x+1));s.quad(h(v),z(4,x+1),z(4,x+1),z(4,x))}for(const x of[-1,1]){const z=y.clone().lerp(v,x<0?.39:.68),P=z.clone().add(new at(x*.24,.32,.055)),_=P.clone().add(new at(x*.46,.43,.19));c(z,P,.069,.054),c(P,_,.057,.039),l(_,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)l(v,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)l(v,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const z=new at(8.97+n()*.77,.83,-2.98+n()*.5),P=z.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));c(z,P,.094,.063);for(let _=0;_<9;_++){const j=.5+x*.82+_*Math.PI+.24*n(),I=P.clone().add(new at(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));c(P,I,.03,.015);const G=.29+n()*.73,E=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=I,F=I.clone().add(new at(q*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const B=V/9,N=T*Math.pow(Math.sin(Math.PI*B),.56),H=.24*Math.sin(B*Math.PI),K=I.clone().add(new at(R*G*B,E*B+H,q*G*B)),ft=K.clone().add(new at(q*N*W,-N*(.35+.27*Math.sin(B*11+x)),-R*N*W)),gt=(V-1)/9;if(V===1||V===9||(_+3*x+V*2+W)%13!==0)r.quadUV(h(C),h(K),h(ft),h(F),[.5,gt],[.5,B],[.5+.5*W,B],[.5+.5*W,gt]);else{const Wt=F.clone().lerp(ft,.8);r.quadUV(h(C),h(K),h(Wt),h(F),[.5,gt],[.5,B],[.5+.5*W,B],[.5+.5*W,gt])}C=K,F=ft}}}}const A=Zt(2706);function k(x){let z=x;const P=3+Math.floor(A()*5);for(let _=0;_<P;_++){const j=z.clone().add(new at(A()*.13-.065,-.108,-.027));c(z,j,.008,.006);for(let I=0;I<6;I++){const G=.086+A()*.105;u(j,I*2.4+_,G,G*(A()-.72),G*.32,0,A)}z=j}}function S(x,z,P,_,j=1){const I=(E,T,R,q=0)=>g(E,T,R,q,j),G=x.clone().lerp(z,.68);x.x>33&&G.set(34.25,2.98,-1.68),G.x-=.16,c(x,G,.032),c(G,z,.024);for(let E=0;E<6;E++){const T=.28+.12*E,R=x.clone().lerp(G,T),q=E%2?1:-1,W=R.clone().add(new at((.09+n()*.21)*q,.21+n()*.19,(x.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=R.clone().lerp(W,C/4),V=F.clone().add(new at(q*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*j));c(F,V,.005,.002),I(V,.165,6),_&&E>2&&n()<.42&&I(V,.065,6,_)}c(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const E of[-1,1]){let T=z;for(let R=1;R<=12;R++){const q=z.clone().addScaledVector(P,R*E/12);q.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+x.x)-.095*n(),c(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&R%2===0&&k(q);for(let W=0;W<6;W++){const C=q.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));c(q,C,.004),I(C,.194,8),I(q.clone().lerp(C,.49),.154,5),_&&n()<.71&&I(C,.099,9,_)}T=q}}}for(const[x,z,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new at(x,W0(x),z),new at(x,W0(x)+2.06,z-.04),new at(x===16.63?1.34:x===22?1.02:1.81,0,0),P);S(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),S(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),S(new at(33.73,W0(33.73)+.17,Sr(33.73)),new at(34.33,3.38,-.89),new at(0,0,.96),1,.52),S(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),S(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let x=0;x<15;x++){const z=32.2+x*.108,P=new at(z,W0(z)+.185,Sr(z));for(let _=0;_<13;_++)u(P,_*2.4,.18+n()*.21,.08+n()*.36,.019,0,n,(P.z-cr)/.4)}for(let x=16.58;x<20.63;x+=.3){const z=new at(x,W0(16.3)+.295,-1.13);for(let P=0;P<9;P++)u(z,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const z=new at(x,.65,4.1);c(z,z.clone().addScaledVector(a,2.54),.048);for(let P=0;P<10;P++)p(z.clone().addScaledVector(a,.236*P),.36,P>7?.12:.23,13)}const m=new at(17.86,3.17,3.82);c(new at(18,.65,3.82),m,.103,.082);for(let x=0;x<14;x++){const z=x*2.4,P=Math.cos(z),_=Math.sin(z);let j=m;for(let I=1;I<=17;I++){const G=I/17,E=m.clone().add(new at(P*G*1.43,2.37*G-(1.1+x*.128)*G*G,_*G*1.43));c(j,E,.013*(1-G*.8));for(const T of[-1,1])u(E,z+T*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);j=E}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])p(new at(x,W0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let z=0;z<5;z++)p(new at(x,W0(x)+.05,1.47+z*.125),.25+n()*.13,.092,7)}const Pf=`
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
`,[Af,jr]=Ia,[If,b2]=bl(ao.center[0],ao.center[1]),_f=`
  vec2 offsetMP=wp.xz-vec2(${pe(Vn.ox)},${pe(Vn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${pe(Vn.ax)},${pe(Vn.az)})),
               dot(offsetMP,vec2(${pe(Vn.cx)},${pe(Vn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${pe(If+ao.paving.along[0])} && mp.x<${pe(Ia[0].a)} &&
       mp.y>=${pe(b2+ao.paving.across[0])} && mp.y<=${pe(b2+ao.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ia.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${pe(t)} && mp.x<${pe(o)}) bounds=mix(vec2(${pe(e)},${pe(r)}),vec2(${pe(n)},${pe(s)}),(mp.x-${pe(t)})/${pe(o-t)});`).join("")}
    bool apron=mp.x>=${pe(ri.along[0])} && mp.x<${pe(ri.along[1])} && mp.y<${pe(ri.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${pe(Fi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${pe(jr.a)} && mp.x<${pe(jr.b)})
        right=mix(${pe(Af.s)},right,smoothstep(${pe(jr.a)},${pe(jr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${pe(Fi.columns)}*pitch/(right-bounds.x),mp.x-${pe(Ia[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function pi(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${pe(+(e-s).toFixed(4))} * westRamp(${pe(a)},${pe(n)},p.y))`},pe(t[0][0]))}const tr=dr.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Lh=oc.surfaces.find(t=>t.id==="north-pool-lawn-path"),Gf=Lh.lines[0].slice(7,17),ui=tr.slice(1).map(([t,o],e)=>{const n=t-tr[e][0],r=o-tr[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),Ef=tr.map(([t,o],e)=>{const[n,r]=ui[Math.max(0,e-1)],[s,a]=ui[Math.min(e,ui.length-1)],h=Lh.width/(1+n*s+r*a);return[t+h*(n+s),o+h*(r+a)]}),Tf=new ws(ke.ox,ke.oz,ke.ax,ke.az),Rh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function y2(t=new me(1,1,1),o="stucco"){return Ne({key:o,uniforms:{uTint:{value:t},uWalkF:{value:Tf}},surface:Rh+`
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
}`})}const Ch=`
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
`;function jf(){const{risers:t,stepAcross:o}=io.level;return Ne({key:"painted",surface:Rh+Ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${pe(g0.ax)},${pe(g0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${pe(g0.ox)},${pe(g0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${pe(Qo[0])} : (course < 1.5 ? ${pe(Qo[1])} : ${pe(Qo[2])});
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

  vec2 axis = vec2(${pe(ke.ax)},${pe(ke.az)});
  vec2 rel = wp.xz - vec2(${pe(ke.ox)},${pe(ke.oz)});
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
  float pitch = ${pe(t[1]-t[0])};
  float rise = ${pe(Ye/t.length)};
  float indexStep = floor((along - ${pe(t[0])}) / pitch + .5);
  float lip = along - (${pe(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${pe(t.length)}
      && across > ${pe(o[0])} && across < ${pe(o[1])}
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
}`})}const Nh=`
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
    vec2 lo = vec2(${pe(io.pebbleMat.along[0])},${pe(io.pebbleMat.across[0])});
    vec2 hi = vec2(${pe(io.pebbleMat.along[1])},${pe(io.pebbleMat.across[1])});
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
      if (cell.x >= floor(${pe(io.frame.length)}/.06)) {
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
`;function qf(t){const o=vo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=In.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(pe).join(",")})`).join(","),r=Ve.degToRad(o.turn);return Ne({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Eh()}},surface:Nh+hh+Dc+`
uniform vec4 uLaneA[${co.segments}]; uniform vec4 uLaneB[${co.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${co.rectangles}]; uniform vec4 uRectB[${co.rectangles}]; uniform vec4 uRectC[${co.rectangles}];
uniform vec4 uMatA[${co.mats}];
${Gh}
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
  for (int i = 0; i < ${co.segments}; i++) {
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
  for (int i = 0; i < ${co.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${pe(ke.ox)},${pe(ke.oz)})) < 0.01;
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
    float wallX = ${pi(tr)};
    float pathX = ${pi(Gf)};
    float vergeX = ${pi(Ef)};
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
    kind=eva.x<${pe(E0.ramp.end)} && eva.y>=${pe(E0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${pe(E0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${pe(ds.miguelInset)};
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
    float pitch = upperEva ? ${pe(E0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${pe(ds.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${pe(ds.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(pe).join(",")});
      vec2 cs = vec2(${pe(Math.cos(r))},${pe(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(pe).join(",")});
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
  for (int i = 0; i < ${co.mats}; i++) {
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
  ${Pf}
  ${_f}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Df(t="terracotta"){const o=O0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(pe).join(",")})`);return Ne({key:t,surface:Nh+`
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
    vec2 d = wp.xz-vec2(${O0.origin.map(pe).join(",")});
    vec2 along = vec2(${O0.along.map(pe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${pe(O0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${pe(O0.tile)}+.5);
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
}`})}function Wf(){return Ne({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${pe(io.level.rampLength)}+.001 &&
      local.y>=${pe(io.level.rampAcross[0])}-.001 && local.y<=${pe(i0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${pe(io.level.rampAcross[0])});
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
}`})}function Lf(){return Ne({key:"roof",surface:`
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
}`})}function qr(t=new me(.28,.14,.07),o="timber"){return Ne({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${pe(Ye+Ts)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${pe(Ye+Ts)};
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
    float bottom = ${pe(Ye+Ts)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Xi(t,o){return Ne({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function Rf(){return Ne({key:"glass",physical:!0,surface:`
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
}`})}function Cf(){const t=Ne({key:"awning",surface:`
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
}`});return t.side=Do,t}function mi(t="leaves",o=.55){const e=Ne({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=Do,e}function wc(t=new me(.2,.15,.11),o="bark"){return Ne({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function Nf(){return Ne({key:"pot",surface:`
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
}`})}function xc(t=null,o=new me(.78,.78,.74),e="ceramic"){return Ne({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ff(){return Ne({key:"coping",surface:`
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
}`})}function Vf(){return Ne({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Bf(){return Ne({key:"foliagecore",surface:`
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
    vec2 g=mat2(${qe.ax},${qe.cx},${qe.az},${qe.cz})*
           (wp.xz-vec2(${qe.ox},${qe.oz}));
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
}`})}function $f(){return Ne({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Uf({id:t,centre:o,depths:e,steps:n}){function r(h,c,u){const[g,p,l]=In.ladders[h],i=(f,w)=>`vec2(${f.toFixed(5)},${w.toFixed(5)})`;return{centre:i(l[0]+c,l[1]+u),halfSpan:i((p[0]-g[0])/2,(p[1]-g[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ne({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ws(...o,...e)},uFlight:{value:n?new ws(...n.start,...n.forward):new ws},uBend:{value:new at(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function Of(){return Ne({key:"pooltile",physical:!0,surface:`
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
}`})}function M2(t=6){return Ne({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Hf(){const t=Ne({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Do,t}function Ba(t,o){return Ne({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Yf(){return Ne({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${pe(ke.ox)},${pe(ke.oz)});
  vec2 axis = vec2(${pe(ke.ax)},${pe(ke.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${pe(w1.find(t=>t.side>0).bays[1])}
                          : ${pe(w1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${pe(i0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${pe(Ye+Ts+.019)}) < .002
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
}`})}function Xf(){return Ne({key:"soilmound",surface:`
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
    vec2 g=mat2(${qe.ax},${qe.cx},${qe.az},${qe.cz})*(wp.xz-vec2(${qe.ox},${qe.oz}));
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
}`})}function Zf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),x1(o(n),Array.from({length:25},(g,p)=>{const l=-5.22+p*.052,i=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,i,l],[11.36,i,l],[11.36,2.69,l]]}));for(let g=0;g<12;g++){const p=-5.074+g*.079;e(s,11.51,11.55,p,p+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const g of[-5.66,-3.39]){e(n,11.65,11.78,g-.63,g+.63,4,5.92),e(s,11.63,11.66,g-.5,g+.5,4.1,5.72);for(let p=0;p<24;p++)e(s,11.592,11.633,g-.48,g+.48,4.11+p*.066,4.161+p*.066);e(n,11.55,11.79,g-.66,g+.66,5.73,5.85)}function a(g,p,l,i,f,w,d){const v=g-l/2,y=g+l/2,M=(S,m,x,z,P,_,j)=>e(S,m,x,p+(w>0?z:-P),p+(w>0?P:-z),i+_,i+j),A=d==="gate";A||M(t.glass,v,y,0,.035,0,f);for(const S of[v-.06,y])M(n,S,S+.06,-.012,A?.11:.122,-.04,f+.065);if(M(n,v-.09,y+.09,0,.11,f,f+.085),M(t.terracotta,v-.08,y+.08,0,.14,-.04,0),d==="grille"){for(let S=v;S<=y;S+=.106)M(r,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])M(r,v,y,.104,.126,S,S+.024);for(const S of[v,y-.032])M(r,S,S+.032,.035,.14,0,f);M(s,g-.024,g+.024,.034,.06,0,f);return}const k=Math.ceil(l/.088);for(let S=0;S<k;S++){const m=v+S*l/k;M(S%5===1?t.timberBench:s,m,m+l/k-.003,.034,.063,.01,f)}for(const S of[v,g-.024,y-.048])M(s,S,S+.048,.06,.081,0,f);if(A){for(const S of[.01,f-.13])M(s,v,y,.064,.085,S,S+.112);M(t.brass,y-.14,y-.084,.064,.108,.89,1.04),M(t.steel,y-.22,y-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)M(s,v+.04,y-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[g,p,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(g,p,l,1.58,1.55,1,"grille");for(const[g,p,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(g,p,l,4.19,1.56,1,"shutter");for(const[g,p]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(g,p,1.38,4.05,1.63,-1,"shutter");for(const[g,p,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.1,-2.27]])e(n,g,p,l-.22,l+.108,6.18,6.36),e(n,g,p,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const g of[11.87,12.91])e(s,g,g+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const g of[29.55,31.97]){const p=g<31;e(n,p?g-.03:32,p?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,p?g:32,p?29.68:g+.17,-1.86,-1.67,1.15,3.2),e(n,g-.03,g+.2,-1.9,-1.64,1.57,1.606)}x1(o(n),Array.from({length:43},(g,p)=>{const l=Math.cos(Math.PI*(1-p/42)),i=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const g of[27.19,27.94])e(n,g,g+.06,.875,1.035,.42,.998);for(const[g,p]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,g,p,.947,1.08,.41,.91),e(n,g,p,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const g of[31.86,32.056])for(const p of[-1.44,-1.226])e(r,g,g+.02,p,p+.02,2.58,2.89);const h=Xi(new me(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const c=Sf();c.name="cast-lid";const u=o(c);for(let g=0;g<48;g++){let p=function(f,w){const d=29.99+Math.cos(f)*.192;return[d,W0(d)+w,-.63+Math.sin(f)*.192]};const l=g*Math.PI/24,i=(g+1)*Math.PI/24;for(const f of[1,-1]){const w=f>0?.004:-.01,d=[0,f,0],v=u.vertex([29.99,W0(29.99)+w,-.63],d,0,0),y=M=>u.vertex(p(M,w),d,.192*Math.cos(M),.192*Math.sin(M));u.tri(v,y(f>0?i:l),y(f>0?l:i))}u.quad(p(l,-.01),p(l,.004),p(i,.004),p(i,-.01))}for(const[g,p,l]of[[0,9.79,-1.06],[0,v1,1.06],[En[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=g;i<p;i+=.54){const f=Math.min(p,i+.54);e(n,i,f,l-.06,l+.06,.21,W0(i)+.114),e(n,i,f,l-.049,l+.049,W0(i)+.112,W0(i)+.124)}for(const g of[.45,26.08]){const p=W0(g);for(let l=0;l<57;l++)e(h,g-.055,g+.055,-1+l*.035,-.982+l*.035,p-.004,p+.007);for(const l of[g-.066,g+.055])e(h,l,l+.011,-1,1,p-.008,p+.008)}for(const[g,p,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=W0(g)+(g<4?.075:.007);e(h,g-l/2,g+l/2,p-l*.42,p+l*.42,i-.03,i),e(h,g-l*.46,g+l*.46,p-l*.38,p+l*.38,i,i+.004);for(let f=-5;f<=5;f++){const w=g+f*l*.075;e(h,w-.004,w+.004,p-l*.34,p+l*.34,i+.004,i+.006)}}for(const[g,p]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=W0(g),i=g===1.8?2.83:.61;if(e(t.ironGreen,g-.065,g+.065,p-.065,p+.065,l,l+i),e(t.lanternPane,g-.11,g+.11,p-.11,p+.11,l+i-.16,l+i+.042),e(r,g-.133,g+.133,p-.133,p+.133,l+i+.04,l+i+.086),i>1){for(let f=0;f<9;f++){const w=.18-.017*f;e(r,g-w,g+w,p-w,p+w,l+i+.086+f*.02,l+i+.106+f*.02)}e(t.steel,g-.16,g+.16,p-.02,p+.086,l+2.28,l+2.39)}}}const Fh=()=>Ne({key:"eva-pressed-clay",surface:q3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${pe(E0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${pe(E0.face.porch)};
  bool tread=face==${pe(E0.face.tread)};
  float approach=smoothstep(${pe(E0.blendStart)},${pe(E0.end)},uv.x);
  float pitch=(porch||tread)?${pe(E0.porch.pitch)}:${pe(E0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${pe(E0.porch.halfJoint)}:mix(${pe(E0.clay.halfJoint)},${pe(E0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${pe(E0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Vh=()=>Ne({key:"eva-lime",surface:`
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
}`}),_l=()=>Ne({key:"eva-earth",surface:`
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
}`});function Kf(t,o=1,e=!0){const n=new Ao;n.name="W2",n.position.set(Mo.ox,0,Mo.oz),n.rotation.y=Math.atan2(-Mo.az,Mo.ax);const r=Fh(),s=Vh(),a=_l(),h=new Map;function c(m){return h.has(m)||h.set(m,new Be),h.get(m)}function u(m,x,z,P,_,j,I){c(m).box(x,j,P,z,I,_)}function g(m,x,z,P,_,j=0,I=!1){const G=[x,...L1.filter(T=>T>x&&T<z),z];function E(T,R){return[T,W0(T)+j,R+(I?rs(T):0)]}for(let T=1;T<G.length;T++){const R=G[T-1],q=G[T];c(m).quadUV(E(R,P),E(R,_),E(q,_),E(q,P),[R,P],[R,_],[q,_],[q,P])}}let p=0;for(const m of E0.drains)g(r,p,m-E0.drainHalfWidth,-1,1),g(t.ironBlack,m-E0.drainHalfWidth,m+E0.drainHalfWidth,-1,1),p=m+E0.drainHalfWidth;g(r,p,uo,-1,1,0,!0);const l=m=>{const[x,z]=ve(Mo,...pt(zs,E0.ramp.end,-m));return[x,.5,z]};c(r).quadUV([uo,W0(uo),rs(uo)-1],[uo,W0(uo),rs(uo)+1],l(1.05),l(-1.05),[uo,-1],[uo,1],[uo+E0.gate-E0.ramp.end,1.05],[uo+E0.gate-E0.ramp.end,-1.05]),g(t.lawn,0,9.9,-6,-1,.07);for(const[m,x,z]of[[0,v1,3.6],[En[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])g(a,m,x,1,z,.06);for(const[m,x,z]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){g(r,m,x,1,z);for(const P of[m-.11,x])u(s,P,P+.11,1.1,z,.25,W0(P)+.115)}g(r,20.78,23.61,-1.5,-1),g(r,11.45,16.3,-1.82,-1),g(r,9.9,11.45,-5.15,-1),u(s,9.79,9.9,-6,-1,.26,W0(9.9)+.12),g(a,9.9,11.45,-6,-5.15,.06),u(s,9.9,11.45,-5.25,-5.15,.26,.918),g(r,24.24,29.5,1,1.24),u(s,24.32,28.55,1.21,3.24,.3,.67);function i(m,x,z,P,_=2){u(s,m,x,z,P,0,W0((m+x)/2)+_)}i(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])i(m,m+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),u(t.timber,6.025,6.975,3.58,3.67,.73,2.69),u(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),u(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),u(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),u(s,11.92,12.94,-3.52,-1.8,2.91,6.45),u(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),u(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,x]of[[16.3,20.78],[23.61,29.54]]){u(t.painted,m,x,-1.5,-1,0,W0(m)+.29);const P=W0(m)+.29;u(a,m+.066,x-.066,-1.5+.01,-1.078,P,P+.022),u(s,m,x,-1.078,-.992,P,P+.067);for(const _ of[m,x-.066])u(s,_,_+.066,-1.5,-1.078,P,P+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.1,-3.51,-2.27,5.77),u(s,29.68,32,-3.51,-1.8,3.13,6.31);function f(m,x,z,P,_,j,I=E0.face.tread){const G=c(t.terracotta),E=[[m,j,z],[m,j,P],[x,j,P],[x,j,z]],T=E.map(([q,,W])=>[q,_,W]);G.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;G.quad(T[q],T[W],E[W],E[q])}const R=c(r);R.seed=I,R.quadUV([m,j,z],[m,j,P],[x,j,P],[x,j,z],[m,z],[m,P],[x,P],[x,z]),R.seed=E0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,E0.face.porch),u(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),u(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const w=(m,x)=>[m,W0(m)+x,rs(m)-1],d=(m,x)=>[[30.82,x,-1.8],w(30.82,m),w(32,m),[32,x,-1.8]];$o(c(t.painted),d(0,.805),0,.32);const v=zf();v.name="porch-mat",$o(c(v),d(.015,.82),.015);for(const[m,x,z]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(j,I)=>[j,W0(j),I],_=j=>rs(j)-1;c(r).quadUV(P(m,z),P(m,_(m)),P(x,_(x)),P(x,z),[m,z-rs(m)],[m,-1],[x,-1],[x,z-rs(x)])}function y(m,x,z,P,_,j){const I=(G,E)=>[G,W0(G)+_,E];$o(c(j),[I(m,P),I(m,rs(m)-1-z),I(x,rs(x)-1-z),I(x,P)],0,.25)}const M=34.18,A=(m,x)=>[m,W0(m)+.19,x];y(32.08,M-.08,0,-2.27,.17,s),$o(c(a),[A(32.08,cr),A(32.08,rs(32.08)-1.081),A(M-.08,rs(M-.08)-1.081),A(M-.08,cr)],.02);for(const m of[32,M-.08])y(m,m+.08,0,-2.27,.24,s);const k=(m,x)=>[m,W0(m)+.24,rs(m)-1-x];$o(c(s),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),y(M,uo,0,-1.96,.17,s),i(34.18,uo,-2.32,-1.91,2.27);const S=uo-32.94;c(s).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),g(r,29.5,uo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),u(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),x1(c(t.painted),Array.from({length:31},(m,x)=>{const z=24.82+x*.047,P=2.91-.31*(z-25.5)**2;return[[z,2.66,.98],[z,P,.98],[z,P,1.32],[z,2.66,1.32]]}));for(const m of[24.9,26.02])u(s,m,m+.11,.986,1.31,.32,2.69);for(const[m,x]of[[24.24,24.9],[26.13,28.42]])u(s,m,x,1.006,1.262,2.61,2.716);u(s,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),u(s,28.65,29.84,1.04,3.42,3.01,6.26),u(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),u(t.painted,28.65,29.84,.93,1.96,.45,.71),u(t.painted,28.65,29.84,1.22,1.96,.71,.87),u(s,28.42,28.65,1.04,3.43,.42,6.26),u(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),u(s,32.04,32.94,.46,3.42,2.7,6.26),u(t.terracotta,32.04,32.94,.43,.66,.4,.57),u(s,31.91,32.04,.46,1.02,.31,6.26),u(s,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),Zf(t,c,u),e&&Wh(c,t,o);for(const[m,x]of h){const z=new l0(x.build(),m);z.name=m===r?"W2-clay":m===s?"W2-lime":m===a?"W2-earth":"W2-"+(Object.keys(t).find(P=>t[P]===m)??(m.name||"leaves")),z.castShadow=z.receiveShadow=!0,n.add(z)}return n}function Jf(t,o){const e=new Ao;e.name="W2-planting",e.position.set(Mo.ox,0,Mo.oz),e.rotation.y=Math.atan2(-Mo.az,Mo.ax);const n=new Map;Wh(a=>(n.has(a)||n.set(a,new Be),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,h])=>{const c=new l0(h.build(),a);return c.name="W2-"+(Object.keys(t).find(u=>t[u]===a)??"leaves"),c.castShadow=c.receiveShadow=!0,e.add(c),c});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function gi(t,o,e,n,r,s=r*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:Dr,across:Wr}=io.pebbleMat,Bh={id:"B0",lanes:ms,rectangles:Ko,mats:[gi("walkway",ke,(Dr[0]+Dr[1])/2,(Wr[0]+Wr[1])/2,(Dr[1]-Dr[0])/2,(Wr[1]-Wr[0])/2),gi("inner",eo,4.85,0,.76),gi("miguel",mo,4.9,0,.8)]};function vi(t){return{value:new ws(t.ox,t.oz,t.ax,t.az)}}function Qf(t){const o=T5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:vi(zs),uSouth:vi(xo),uGateway:vi(qe),uDeck:{value:new ws(x0.x0,x0.x1,x0.z0,x0.z1)}}}function ya(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function $h(t){return ya(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const Ln={cervantes:xl(0),west:k0(2,0),eva:cn(0),east:cn(uo),south:zn(0,0),alberto:k0(n1,0)},za=[{id:"B0",bounds:R1,joins:["cervantes","east","south","alberto"],surface:Bh},{id:"E1",bounds:ya([Ln.alberto,k0(p1,0)],6),joins:["alberto"]},{id:"W1",bounds:ya([Ln.west,Ln.cervantes,k0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ya([ka(-2,-2),ka(-2,10.5),ka(53,-2),ka(53,10.5),Ln.west,Ln.eva],3),joins:["west","eva"]},{id:"W2",bounds:ya([Ln.eva,Ln.east],4),joins:["eva","east"]},{id:"MP2",bounds:ya(Ia.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[zn(t,e),zn(t,r),zn(o,n),zn(o,s)]),4),joins:["south"]}],F1=$h(za.map(t=>t.bounds)),tp={x0:-245,x1:-75,z0:-35,z1:135},Uh=$h([tp,l5,ya([[F1.x0,F1.z0],[F1.x1,F1.z1]],12)]),ep=za.flatMap(t=>t.surface?[t.surface]:[]);function op(t,o,e){const n=[{id:"W1",build:()=>Z5(o,e)},{id:"W2",build:()=>Jf(o,e)}],r=new Set(za.map(a=>a.id));if(r.size!==za.length)throw Error("Duplicate section ID");for(const[a,[h,c]]of Object.entries(Ln)){const u=za.filter(g=>g.joins.includes(a));if(u.length!==2||u.some(({bounds:g})=>h<g.x0||h>g.x1||c<g.z0||c>g.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:h})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const c=za.find(l=>l.id===a).bounds;let u;function g(){u==null||u.userData.dispose(),u=void 0}function p(l,i,f){const w=Math.hypot(Math.max(0,c.x0-l,l-c.x1),Math.max(0,c.z0-i,i-c.z1));if(!u&&w<=26)u=h(),t.add(u),u.updateWorldMatrix(!0,!0);else if(u&&w>(f?26:32))g();else return!1;return!0}return{update:p,release:g}});return{update(a,h,c=!1){let u=!1;for(const g of s)g.update(a,h,c)&&(u=!0);return u},dispose(){for(const a of s)a.release()}}}function sp(){const t=Ul.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;Ul.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function np(t,o,e,n){const r=n??F1,s=n??Uh,a=new at((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const c=t.shadow.camera;c.position.copy(h),c.lookAt(a),c.updateMatrixWorld(!0);const u=c.matrixWorldInverse.copy(c.matrixWorld).invert(),g=n?[n]:za.map(z=>z.bounds);let p=1/0,l=-1/0,i=1/0,f=-1/0;const w=new at;for(const z of g)for(const P of[z.x0-3,z.x1+3])for(const _ of[z.z0-3,z.z1+3])for(const j of[n?-4:-.5,8])w.set(P,j,_).applyMatrix4(u),p=Math.min(p,w.x),l=Math.max(l,w.x),i=Math.min(i,w.y),f=Math.max(f,w.y);let d=1/0,v=-1/0;for(const z of[s.x0,s.x1])for(const P of[s.z0,s.z1])for(const _ of[n?-4:-1,14])w.set(z,_,P).applyMatrix4(u),d=Math.min(d,-w.z),v=Math.max(v,-w.z);c.left=p,c.right=l,c.bottom=i,c.top=f,c.near=Math.max(.5,d-5),c.far=v+5,c.updateProjectionMatrix();const y=l-p,M=f-i,A=e/Math.max(y,M),k=Math.min(e,Math.max(256,Math.ceil(y*A/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(M*A/64)*64));t.shadow.mapSize.set(k,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const m=c.far-c.near,x=Math.max(y,M)/e;return t.shadow.bias=-.05/m,t.shadow.normalBias=x*2.6,t.shadow.radius=1,p0.uPcss.value.set(m,x,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:x}}const k2="villacana-pilot-settings-v2";class z2{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(k2)??"{}")}catch{}this.value={...l2,...e,...o},this.value.quality in Hn||(this.value.quality=l2.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(k2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function ap(){const{scene:t}=await new Ud().loadAsync(lh("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Zn.x,Zn.soil-.012,Zn.z),t.rotation.y=Zn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof l0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ne({key:e.name,params:{side:Do,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const Fc=dr.terraces.find(t=>t.id==="north-pool-north-patios"),wr=dr.terraces.find(t=>t.id==="north-pool-west-terrace"),Io=wr.rise,S2=wr.outline,Lr=wr.planting,ra=Fc.rise,rp=Fc.planting;function Oh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],h=t[(s+1)%t.length],c=Math.hypot(h[0]-a[0],h[1]-a[1]),u=(h[0]-a[0])/c,g=(h[1]-a[1])/c,p=(f,w=0)=>[a[0]+u*f+g*w,a[1]+g*f-u*w],l=o.find(f=>f.edge===s),i=l?[[0,l.at],[l.at+l.width,c]]:[[0,c]];return{kind:r,point:p,dx:u,dz:g,len:c,solid:i,cut:l,rise:e}})}const Hh=Oh(Fc),tn=Oh(wr);function cp(t,o){const e=[],{thickness:n,coping:r}=wr.face;for(const{point:s,kind:a,dx:h,dz:c,len:u,cut:g,rise:p}of tn){const l=(_,j,I,G,E,T,R)=>{const[q,W]=s((j+I)/2,(G+E)/2);_.obox(q,W,h,c,I-j,E-G,T,R)};if(!g){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,u+.04,0,n,-.06,p-.005),a==="face"&&l(t.painted,-.04,u+.04,-r.overhang,n,p-.005,p+r.height);continue}const{stair:i,width:f}=g,w=p/i.risers,d=(i.risers-1)*i.tread;e.push(s(0),s(0,d),s(f,d),s(f));for(const _ of[-n,f])l(t.stucco,_,_+n,0,d,-.06,p-.005),l(t.painted,_,_+n,0,d,p-.005,p+r.height);const v=(_,j,I)=>{const[G,E]=s(_,j);return[G,I,E]};for(let _=0;_<i.risers;_++){const j=_*i.tread,I=_*w,G=_===i.risers-1;l(t.terra,0,f,j,G?j+.04:d,I,I+w-(G?.004:0));const E=Math.round(f/(w*.8));o.quadUV(v(0,j-.002,I),v(f,j-.002,I),v(f,j-.002,I+w),v(0,j-.002,I+w),[0,0],[E,0],[E,1],[0,1])}const y=f-.08,M=.12,A=d+.35,k=_=>w+.9+(p-w)*(_-M)/(A-M);for(const _ of[M,d/2,A]){const j=w*Math.min(i.risers,1+Math.floor(_/i.tread));l(t.ironB,y-.02,y+.02,_-.02,_+.02,j-.004,k(_)),l(t.ironB,y-.049,y+.049,_-.05,_+.05,j-.003,j+.012),l(t.ironB,y-.031,y+.031,_-.031,_+.031,j+.011,j+.037),l(t.ironB,y-.025,y+.025,_-.025,_+.025,k(_)-.067,k(_)-.036)}const S=t.ironB,m=.0225,x=_=>[v(y-m,_,k(_)-m),v(y+m,_,k(_)-m),v(y+m,_,k(_)+m),v(y-m,_,k(_)+m)],z=x(M-m),P=x(A+m);S.quad(...z),S.quad(P[3],P[2],P[1],P[0]);for(let _=0;_<4;_++){const j=(_+1)%4;S.quad(z[_],P[_],P[j],z[j])}}o.horizontal(e,Io),hp(t,Io,o)}function ip(t){const o=new Be,e=[],{thickness:n,coping:r}=Fc.face,s=ra;for(const{kind:a,point:h,dx:c,dz:u,solid:g,cut:p}of Hh){const l=(M,A,k,S,m,x,z)=>{const[P,_]=h((A+k)/2,(S+m)/2);M.obox(P,_,c,u,k-A,m-S,x,z)};if(e.push(h(0)),a==="house")continue;for(const[M,A]of g){const k=M===0?M-.02:M,S=p&&M===0?A:A+.02;l(t.stucco,k,S,0,n,-.06,s-.005),a==="face"&&l(t.painted,k,S,-r.overhang,n,s-.005,s+r.height)}if(!p)continue;const{at:i,width:f,stair:w}=p,d=i+f,v=w.tread,y=s/w.risers;e.push(h(i),h(i,v),h(d,v),h(d)),l(t.stucco,i,d,0,v,-.06,y-.004),l(t.stucco,i,d,v,v+.04,y-.006,s-.004),o.horizontal([h(i),h(i,v),h(d,v),h(d)],y);for(const M of[0,v]){const A=M===0?y:s;l(t.painted,i,d,M-.004,M+.052,A-.018,A+.006)}for(const M of[i-n,d])l(t.stucco,M,M+n,n-.002,v,-.06,s-.005),l(t.painted,M,M+n,n,v,s-.005,s+r.height)}return o.horizontal(e,s),cp(t,o),o}const Yh=[0,.2,.7,.7],Xh=[.86,.2,1,.9],Zh=[0,0,.7,.7];function wi(t,o,e){const{at:n,turn:r=0}=vo.furniture.find(i=>i.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,h=Math.cos(a),c=Math.sin(a),[u,g,p,l]=o;return`{
    vec2 q=mat2(${h},${c},${-c},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${u},${g}),vec2(${p/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function xi(t,o){const{at:e,turn:n=0}=vo.furniture.find(h=>h.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function lp(){return Ne({key:"north-patio-stone",surface:Dc+`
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
  if(wn.y>.99 && abs(wp.y-${ra.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${xi("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${xi("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${xi("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Io.toFixed(3)})<.001) {
    float contact=1.;
    ${wi("nw-terrace-table",Yh,[[0,-.42]])}
    ${wi("nw-terrace-dining",Xh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${wi("nw-terrace-bistro",Zh,[[-.62,0],[.62,0]])}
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
}`})}function hp(t,o,e){const n=t.painted;function r(f){const{at:w,turn:d=0}=vo.furniture.find(m=>m.id===f),v=d*Math.PI/180,y=Math.cos(v),M=Math.sin(v);function A(m,x,z,P,_,j){const I=w[0]+y*m+M*x,G=w[1]-M*m+y*x;if(n.obox(I,G,y,-M,z,P,o+_,o+j),_>0){const E=(T,R)=>[I+(T*y*z+R*M*P)/2,o+_,G+(R*y*P-T*M*z)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function k(m,x,z,P){for(const I of[-1,1]){for(const G of[-1,1])A(m+I*(z/2-.048),x+G*(P/2-.048),.041,.041,0,.728);A(m,x+I*(P/2-.048),z-.112,.032,.667,.725),A(m+I*(z/2-.048),x,.032,P-.112,.667,.725)}const _=8,j=(z-.06)/_;for(const I of[-1,1])A(m+I*(z/2-.015),x,.03,P,.725,.755),A(m,x+I*(P/2-.015),z-.06,.03,.725,.755);for(let I=0;I<_;I++)A(m+(I-3.5)*j,x,j-.004,P-.06,.726,.754)}function S(m,x,z,P=!1){const _=(j,I,G,E,T,R)=>P?A(m+I*z,x+j,E,G,T,R):A(m+j,x+I*z,G,E,T,R);for(const j of[-1,1])_(j*.205,-.2,.03,.03,0,.42),_(j*.205,.2,.03,.03,0,.865);_(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;_(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:S}}const s=r("nw-terrace-table");s.table(...Yh),s.chair(0,-.42,-1);const[a,h]=vo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const c=(f,w,d)=>{const v=f*Math.PI/8;return[a+d*Math.cos(v),o+w,h+d*Math.sin(v)]},u=f=>c(f,f%2?1.17:1.08,f%2?.117:.169),g=f=>c(f,2.2,f%2?.054:.08),p=f=>c(f,2.52,.032);for(let f=0;f<16;f++)e.quad(u(f),u(f+1),c(f+1,1.26,.02),c(f,1.26,.02)),e.quad(u(f),g(f),g(f+1),u(f+1)),e.quad(g(f),p(f),p(f+1),g(f+1));const l=r("nw-terrace-dining");l.table(...Xh);for(const f of[-1,1])for(const w of[-.25,.25])l.chair(.86+w,.2+f*.75,f);const i=r("nw-terrace-bistro");i.table(...Zh);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const{grilleStation:Kh,lantern:dp,shoulderStations:c1}=Od,Jh=-.36,Qh=[{centre:c1[0],shift:Jh},{centre:c1[1],shift:0},{centre:Kh,shift:0}],bc=[1.3,2.2,4.7,5.6,6.5,7.4];function td(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(fo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function fp(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const h=Math.max(n-t,0,t-r),c=Math.max(s-o,0,o-a);return h*h+c*c<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=td(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-h*s,o-r-h*a)<.216}if(o<0)return!1;for(const n of bc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const Ga=a0(fo.lane.to,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),ed=.0101,$s=.742,pp=(t,o)=>pt(Ga,-t+ed*o,o);function up(t,o){if(Math.abs(t-Ga.ox)>2.1||Math.abs(o-Ga.oz)>2.1)return!1;const[e,n]=ve(Ga,t,o),r=-e+ed*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function mp(t){const o=(e,n,r,s)=>{const a=s.map(([h,c])=>pp(h,n*c));n<0&&a.reverse(),e.horizontal(a,r);for(let h=0;h<a.length;h++){const[c,u]=a[h],[g,p]=a[(h+1)%a.length];e.quad([c,-.012,u],[g,-.012,p],[g,r,p],[c,r,u])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=$s,h=.886,c=h-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,h],[h,h],[h,s],[a,s]]),n?o(t.coir,e,.385,[[c,c],[r,c],[r,2.09],[1.93,2.09],[1.93,s],[c,s]]):o(t.coir,e,.138,[[c,c],[r,c],[r,s],[c,s]])}}function gp(t){const[,o,e]=ms.find(h=>h.id==="cervantes").pts,n=a0(o,[e[0]-o[0],e[1]-o[1]]),r=(h,c,u,g,p,l,i)=>{const[f,w,d,v]=G0(n,c,u,-p,-g),y=([M,A],k)=>[M,k,A];h.quad(y(v,l),y(d,l),y(d,i),y(v,i)),h.quad(y(w,l),y(f,l),y(f,i),y(w,i)),h.horizontal([f,w,d,v],i)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Ss(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Ss(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function vp(t){const o=new Be,e=(s,a,h,c,u,g)=>{const[p,l]=pt(Ga,-(s+a)/2,(h+c)/2);o.obox(p,l,Ga.ax,Ga.az,a-s,c-h,u,g)};o.seed=-1,e(.768,1.205,-$s,$s,-.006,.0015),o.seed=0,e(.9,1.06,-$s,$s,.0015,.003),o.seed=1,e(.9,.914,-$s,$s,.003,.006),e(1.046,1.06,-$s,$s,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-$s,a-.008),Math.min($s,a+.008),.003,.006)}const n=Ne({key:"elena-corner-drain",surface:`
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
}`}),r=new l0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function Ss(t,o,e,n,r,s,a){t.horizontal(G0(o,n,r,s,a),e,!1)}function od(t){const o=(n,r,s,a,h,c,u)=>{const[g,p]=pt(t,(r+s)/2,(a+h)/2);n.obox(g,p,t.ax,t.az,s-r,h-a,c,u)};return{box:o,cap:(n,r,s,[a,h,c,u],[g,p,l,i])=>{o(n,a,h,c,u,r,s),a<g&&Ss(n,t,r,a,g,c,u),p<h&&Ss(n,t,r,p,h,c,u),c<l&&Ss(n,t,r,g,p,c,l),i<u&&Ss(n,t,r,g,p,i,u)}}}function wp(t){const{from:o,to:e}=fo.lane,n=a0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=od(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:c}=fo.gardenWindow,u=-1.5-c/2,g=-1.5+c/2,p=a+h;r(t.timberDark,19.675,19.715,u,g,a,p);for(let m=0;m<24;m++){const x=a+m*h/24;r(t.timberDark,19.713,19.73,u+.025,g-.025,x,x+h/24-.007),m>0&&Ss(t.timberDark,n,x,19.715,19.73,u+.025,g-.025)}r(t.painted,19.66,19.84,u-.045,g+.045,a-.075,a-.021),Ss(t.painted,n,a-.075,19.68,19.84,u-.045,g+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,u-.053,g+.053],[19.66,19.84,u-.045,g+.045]);for(let m=0;m<=6;m++){const x=u+.02+m*(c-.04)/6;r(t.ironG,19.782,19.802,x-.009,x+.009,a,p)}for(const m of[a+.05,p-.055]){r(t.ironG,19.798,19.822,u,g,m,m+.023);for(const x of[u+.02,g-.02])r(t.ironG,19.672,19.8,x-.012,x+.012,m,m+.023)}const l=pt(n,18.55,1.16),i=pt(n,19.55,.819),f=i[0]-l[0],w=i[1]-l[1],d=Math.hypot(f,w);t.painted.obox((l[0]+i[0])/2,(l[1]+i[1])/2,f/d,w/d,d,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const m of[-1,1]){const x=m*(i0+.125),z=(P,_,j,I,G)=>{const[E,T]=pt(ke,(P+_)/2,x);t.painted.obox(E,T,ke.ax,ke.az,_-P,2*j,I,G),Ss(t.painted,ke,I,P,_,x-j,x+j)};z(-.325,-.29,.153,.776,1.633),z(-.339,.014,.182,1.633,1.67),z(-.357,.043,.201,1.67,1.75),z(-.367,.049,.206,1.75,1.768)}const{station:v,offset:y}=dp,M=(m,x,z,P,_,j)=>{r(t.ironB,m,x,z,P,_,j),Ss(t.ironB,n,_,m,x,z,P)};M(v-.044,v+.044,1.333,1.373,1.816,2.112);for(const m of[1.86,2.046])M(v-.018,20.076,1.35,1.389,m,m+.032);M(v-.016,v+.016,y-.016,1.35,1.971,2.001),M(v-.021,v+.021,y-.021,y+.021,1.95,2.04);const A=(m,x)=>{const z=m/28,P=z*Math.PI*1.7,_=.128-.105*z+(x<2?.009:-.009),[j,I]=pt(n,v+(x===0||x===3?.011:-.011),1.208+_*Math.cos(P));return[j,1.93-_*Math.sin(P),I]};for(let m=0;m<28;m++)for(let x=0;x<4;x++){const z=(x+1)%4;t.ironB.quad(A(m,x),A(m,z),A(m+1,z),A(m+1,x))}t.ironB.quad(A(28,0),A(28,1),A(28,2),A(28,3));const k=(m,x,z)=>M(v-m,v+m,y-m,y+m,x,z);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const S=(m,x,z,P,_,j)=>{const I=(G,E,T,R=0)=>{const q=G%4<2?1:-1,W=(G+1)%4<2?1:-1,[C,F]=pt(n,v+q*E-W*R,y+W*E+q*R);return[C,T,F]};for(let G=0;G<4;G++)if(m.quad(I(G,z,x),I(G+1,z,x),I(G+1,_,P),I(G,_,P)),j)for(const E of[G,G+1]){const T=E===G?j:-j,R=I(E,z+.002,x),q=I(E,z+.002,x,T),W=I(E,_+.002,P,T),C=I(E,_+.002,P);T>0?t.ironB.quad(R,q,W,C):t.ironB.quad(q,R,C,W)}};S(t.ceramic,2.065,.072,2.294,.112,.012),S(t.ironB,2.315,.121,2.369,.03,0),S(t.ironB,2.384,.014,2.404,.027,0),S(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+i[0])/2+.15*n.cx,(l[1]+i[1])/2+.15*n.cz,f/d,w/d,d,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:m,shift:x}of Qh){const[z,P]=pt(n,0,x);xp(t,{...n,ox:z,oz:P},m,x?2.24:2.04)}mp(t),gp(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function xp(t,o,e,n){const{box:r,cap:s}=od(o),a=(c,u,g,p,l,i,f)=>r(c,e+u,e+g,p,l,i,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),Ss(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),Ss(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),Ss(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const c of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,c,c+.018);for(const u of[-.548,.548])a(t.ironG,u-.01,u+.01,1.615,1.932,c,c+.018)}const h=(c,u,g)=>{const[p,l]=pt(o,e+c,u);return[p,g,l]};for(let c=0;c<11;c++){const u=(c-5)*.109,g=c%2===1,p=(i,f)=>{const w=g?20:1,d=(v,y)=>{const M=Math.PI*(4*v/w+y/2+.25);return h(u+.013*Math.cos(M),1.608+.013*Math.sin(M),i+(f-i)*v/w)};for(let v=0;v<w;v++)for(let y=0;y<4;y++)t.ironG.quad(d(v,y),d(v+1,y),d(v+1,y+1),d(v,y+1))};if(!g){p(.4,2.409);continue}p(.4,1.526),p(1.654,2.409);const l=(i,f,w)=>{const d=Math.PI*i/8;return h(u+(.045+f)*Math.cos(d),w,1.59+(.069+f)*Math.sin(d))};for(let i=0;i<16;i++){for(const f of[1.598,1.618]){const w=f===1.618?i:i+1,d=2*i+1-w;t.ironG.quad(l(w,.008,f),l(d,.008,f),l(d,-.008,f),l(w,-.008,f))}for(const f of[-.008,.008]){const w=f<0?i:i+1,d=2*i+1-w;t.ironG.quad(l(w,f,1.618),l(d,f,1.618),l(d,f,1.598),l(w,f,1.598))}}}}function bp(t,o){const e=new Be;for(const{centre:s,shift:a}of Qh){const[h,c]=pt(o,0,a),u={...o,ox:h,oz:c},g=(p,l,i,f,w,d)=>{const[v,y]=pt(u,s+p,(i+f)/2);e.obox(v,y,u.ax,u.az,l,f-i,w,d)};e.seed=-1,g(0,.88,1.896,1.95,1.4,2.425);for(const p of[-.22,.22]){e.seed=0;for(const l of[p-.194,p+.194])g(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){g(p,.35,1.852,1.905,l,l+.052);const i=s+p;l>1.404&&Ss(e,u,l,i-.172,i+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(p>0?22:0);const i=1.456+.039*l+(l>=11?.052:0),f=(d,v,y)=>{const[M,A]=pt(u,s+p+d*.174,1.852+v);return[M,i+y,A]},w=(d,v,y,M)=>e.quad(f(1,d,v),f(-1,d,v),f(-1,y,M),f(1,y,M));w(0,0,0,.007),w(0,.007,.003,.0115),w(.003,.0115,.048,.034),w(.048,.024,0,0)}}}const n=Ne({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${c1[0]}) < 1.;
  float u = gate ? station - ${c1[0]} :
    (abs(station - ${c1[1]}) < 1. ? station - ${c1[1]} : station - ${Kh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Jh} : 0.);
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
}`}),r=new l0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function yp(t,o){const{from:e,to:n}=fo.lane,r=a0(e,[n[0]-e[0],n[1]-e[1]]);bp(t,r),vp(t);const s=(z,P,_)=>{const[j,I]=pt(r,z,P);return new at(j,_,I)},a=Zt(2461),h=new Be,c=[],u=[],g=new at(0,1,0),p=(z,P,_,j)=>{const I=P.clone().sub(z).normalize(),G=new at(-r.cx,0,-r.cz).cross(I).normalize(),E=I.clone().cross(G),T=(W,C,F)=>{const V=F*Math.PI/3;return W.clone().addScaledVector(G,C*Math.cos(V)).addScaledVector(E,C*Math.sin(V)).toArray()},R=z.clone().addScaledVector(I,-_*.55),q=P.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)h.quad(T(R,_,W),T(R,_,W+1),T(q,j,W+1),T(q,j,W))},l=(z,P)=>{p(z,P,.007,.002);for(let _=0;_<9;_++){const j=z.clone().lerp(P,.2+.1*_),I=_*2.4+a()*.5,G=new at(Math.cos(I),a()-.53,Math.sin(I)).normalize(),E=new Ds().setFromUnitVectors(g,G);E.multiply(new Ds().setFromAxisAngle(g,a()*Math.PI));const T=.061+.047*a();c.push(new Y0().compose(j,E,new at(T,T,T))),u.push(new me(.066,.147,.031).multiplyScalar(.58+a()*.83))}},i=(z,P,_)=>{const j=new Fs(z),I=6*(z.length-1),G=j.getPoints(I),E=new at(-r.cx,0,-r.cz),T=G.map((R,q)=>{const W=j.getTangent(q/I),C=E.clone().cross(W).normalize(),F=W.clone().cross(C),V=Ve.lerp(P,_,q/I)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(B,N)=>{const H=N*Math.PI/5+.016*q,K=V*(1+.09*Math.cos(3*H+.13*q));return R.clone().addScaledVector(C,K*Math.cos(H)).addScaledVector(F,K*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const q=T[R-1],W=T[R];for(let C=0;C<10;C++)h.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return G},f=s(28.33,1.875,1.015),w=i([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),f,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),d=[i([f,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),i([w[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),i([w[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),i([w[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),i([w[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const z of d)for(let P=0;P<7;P++){const _=z[Math.round((z.length-1)*(.13+.14*P))],j=new at((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(_,_.clone().add(j).addScaledVector(new at(r.cx,0,r.cz),-.105))}for(let z=0;z<13;z++){const P=18.65+.1*z,_=Math.max(1.04,1.32-.341*(P-18.55)),j=s(P,_,.15),I=s(P,_,.35+a()*.09);p(j,I,.016,.011);for(let G=0;G<11;G++){const E=G*2.4+a()*.3,T=s(P+.105*Math.cos(E),_+.15*Math.sin(E),.43+a()*.21);l(j.clone().lerp(I,.35+.065*G),T)}}const v=[i([d[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),i([d[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),d[2][15]],.028,.008),i([d[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],y=new at(-r.cx,0,-r.cz),M=new at(r.ax,0,r.az),A=(z,P,_,j,I)=>{const G=new Ds().setFromUnitVectors(g,P.normalize());G.multiply(new Ds().setFromAxisAngle(g,a()*Math.PI)),c.push(new Y0().compose(z,G,new at(_*j,_,_))),u.push(I)};for(const z of[...v,d[0],d[2],d[3],w.slice(15)])for(let P=2;P<z.length;P+=3){const _=z[P],j=a()*.18+.055,I=_.clone().addScaledVector(M,(a()-.5)*.3).addScaledVector(y,.045+a()*.105).addScaledVector(g,j);p(_,I,.005,.0018);for(let G=0;G<8;G++){const E=G*2.4+P,T=M.clone().multiplyScalar(Math.cos(E)).addScaledVector(y,.4+.65*Math.sin(E)).addScaledVector(g,a()-.9),R=new me(.042,.087,.027).lerp(new me(.145,.182,.044),a()**3);A(_.clone().lerp(I,.16+.12*G),T,.078+.046*a(),1.24,R)}}const k=(z,P,_,j)=>{const I=s(z,1.45,P);for(let G=0;G<212;G++){const E=.5+.5*Math.cos(G*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*E-.36,q=Math.sqrt(1-R*R),W=M.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(y,q*Math.cos(T)).addScaledVector(g,.85*R),C=I.clone().addScaledVector(W,_*.87),F=I.clone().addScaledVector(W,_*(.96+.12*a())).addScaledVector(g,.015+a()*.032);p(C,F,.003,.0016);const B=j&&a()<.29?new me(.32,.35,.076):new me(.059,.126,.038);for(let N=0;N<5;N++){const H=2.4*N+G,K=W.clone().multiplyScalar(.6).addScaledVector(g,.24+a()*.56).addScaledVector(y,.85*Math.cos(H)).addScaledVector(M,.85*Math.sin(H)),ft=B.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));A(C.clone().lerp(F,.32+.17*N),K,.071+a()*.043,1.08,ft)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const S=new go;S.setAttribute("position",new P0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),S.setAttribute("uv",new P0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),S.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),S.computeVertexNormals();const m=new vl(S,o.leaves,c.length);c.forEach((z,P)=>{m.setMatrixAt(P,z),m.setColorAt(P,u[P])});const x=new l0(h.build(),o.bark);x.name="elena-grille-cane",m.name="elena-grille-leaves";for(const z of[x,m])z.castShadow=z.receiveShadow=!0,t.add(z)}const Mp=new Set(An.map(t=>t.id)),kp=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Xe=(t,o,e)=>[t,o,e],e0=(t,o,e)=>new at(t,o,e);function zp(){const t=Ne({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Ws(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Vs(t,o){return Uo(t)>0===o?t:[...t].reverse()}function Sp(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Xs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,At(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,h,c,u=h){if(s<=1e-4||a<=1e-4||c<=h)return;const g=-r,p=n,l=s*.5,i=a*.5,f=(k,S)=>[o+n*k+g*S,e+r*k+p*S],w=f(-l,-i),d=f(l,-i),v=f(l,i),y=f(-l,i),M=h-u,A=(k,S)=>t.quad(Xe(k[0],h,k[1]),Xe(S[0],h,S[1]),Xe(S[0],c,S[1]),Xe(k[0],c,k[1]),0,M);A(d,w),A(v,d),A(y,v),A(w,y),t.quad(Xe(w[0],c,w[1]),Xe(y[0],c,y[1]),Xe(v[0],c,v[1]),Xe(d[0],c,d[1])),t.quad(Xe(d[0],h,d[1]),Xe(v[0],h,v[1]),Xe(y[0],h,y[1]),Xe(w[0],h,w[1]))}function S0(t,o,e,n,r,s,a=r,h=s,c=Math.min(r,a),u=t,g=t){const p=e[0]-o[0],l=e[1]-o[1],i=Math.hypot(p,l);if(i<.01||s<=r||h<=a)return;const f=p/i,d=-(l/i)*n*.5,v=f*n*.5,y=[o[0]-d,o[1]-v],M=[o[0]+d,o[1]+v],A=[e[0]-d,e[1]-v],k=[e[0]+d,e[1]+v],S=r-c,m=a-c;u.quadUV(Xe(A[0],a,A[1]),Xe(y[0],r,y[1]),Xe(y[0],s,y[1]),Xe(A[0],h,A[1]),[0,m],[i,S],[i,s-c],[0,h-c]),g.quadUV(Xe(M[0],r,M[1]),Xe(k[0],a,k[1]),Xe(k[0],h,k[1]),Xe(M[0],s,M[1]),[0,S],[i,m],[i,h-c],[0,s-c]),t.quadUV(Xe(y[0],r,y[1]),Xe(M[0],r,M[1]),Xe(M[0],s,M[1]),Xe(y[0],s,y[1]),[0,S],[n,S],[n,s-c],[0,s-c]),t.quadUV(Xe(k[0],a,k[1]),Xe(A[0],a,A[1]),Xe(A[0],h,A[1]),Xe(k[0],h,k[1]),[0,m],[n,m],[n,h-c],[0,h-c]),t.quad(Xe(y[0],s,y[1]),Xe(M[0],s,M[1]),Xe(k[0],h,k[1]),Xe(A[0],h,A[1])),t.quad(Xe(A[0],a,A[1]),Xe(k[0],a,k[1]),Xe(M[0],r,M[1]),Xe(y[0],r,y[1]))}function U0(t,o,e,n,r,s=r,a=.08){const h=e[0]-o[0],c=e[1]-o[1],u=Math.hypot(h,c);if(u<.01)return;const g=h/u,p=c/u,l=-p,i=g,f=.02,w=[o[0]-g*f,o[1]-p*f],d=[e[0]+g*f,e[1]+p*f],v=n*.5,y=n*.34,M=a*.42;x1(t,[[Xe(w[0]-l*v,r,w[1]-i*v),Xe(w[0]-l*v,r+M,w[1]-i*v),Xe(w[0]+l*v,r+M,w[1]+i*v),Xe(w[0]+l*v,r,w[1]+i*v)],[Xe(d[0]-l*v,s,d[1]-i*v),Xe(d[0]-l*v,s+M,d[1]-i*v),Xe(d[0]+l*v,s+M,d[1]+i*v),Xe(d[0]+l*v,s,d[1]+i*v)]]),x1(t,[[Xe(w[0]-l*v,r+M,w[1]-i*v),Xe(w[0]-l*y,r+a,w[1]-i*y),Xe(w[0]+l*y,r+a,w[1]+i*y),Xe(w[0]+l*v,r+M,w[1]+i*v)],[Xe(d[0]-l*v,s+M,d[1]-i*v),Xe(d[0]-l*y,s+a,d[1]-i*y),Xe(d[0]+l*y,s+a,d[1]+i*y),Xe(d[0]+l*v,s+M,d[1]+i*v)]])}function ts(t,o,e,n,r,s=[],a=n){const h=Ws(e),c=Uo(h);if(h.length<3||Math.abs(c)<.1||r<=n)return;const u=c>0?h:[...h].reverse(),g=s.map(Ws).filter(i=>i.length>=3&&Math.abs(Uo(i))>.05).map(i=>Uo(i)<0?i:[...i].reverse());o.horizontal(u,r,!0,void 0,g),t.horizontal(u,n,!1,void 0,g);const p=n-a,l=(i,f)=>{const d=Uo(i)>0===f?i:[...i].reverse();for(let v=0;v<d.length;v++){const y=d[v],M=d[(v+1)%d.length];Math.hypot(M[0]-y[0],M[1]-y[1])<1e-4||t.quad(Xe(M[0],n,M[1]),Xe(y[0],n,y[1]),Xe(y[0],r,y[1]),Xe(M[0],r,M[1]),0,p)}};l(u,!0);for(const i of g)l(i,!1)}function Pp(t,o,e,n,r=[]){const s=Ws(e);if(s.length<3||Math.abs(Uo(s))<.25)return;const a=Vs(s,!0),h=r.map(Ws).filter(c=>c.length>=3&&Math.abs(Uo(c))>.1).map(c=>Vs(c,!1));for(let c=0;c<a.length;c++){const u=a[c],g=a[(c+1)%a.length],p=g[0]-u[0],l=g[1]-u[1],i=Math.hypot(p,l);if(i<.1)continue;const f=l/i,w=-p/i,d=(u[0]+g[0])*.5+f*.06,v=(u[1]+g[1])*.5+w*.06;Vt(o,d,v,p/i,l/i,i+.16,.24,n-.06,n+.14)}if(h.length===0&&Sp(a)){const[c,u]=qa(a),g=n+.12,p=n+.72,l=a.map(([f,w])=>[kt(f,c,.34),kt(w,u,.34)]),i=a.map(([f,w])=>{const d=f-c,v=w-u,y=Math.hypot(d,v)||1;return[f+d/y*.14,w+v/y*.14]});for(let f=0;f<a.length;f++){const w=(f+1)%a.length;t.quad(Xe(i[w][0],g,i[w][1]),Xe(i[f][0],g,i[f][1]),Xe(l[f][0],p,l[f][1]),Xe(l[w][0],p,l[w][1]))}t.horizontal(l,p,!0)}else ts(t,t,a,n+.02,n+.24,h)}function P2(t,o,e,n,r,s,a,h,c,u,g,p=!0){const l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);Vt(l,e+a*.02,n+h*.02,r,s,u,.04,c+.04,c+g-.04),Vt(i,e+a*.032,n+h*.032,r,s,u+.06,.05,c,c+.05),Vt(i,e+a*.032,n+h*.032,r,s,u+.06,.05,c+g-.05,c+g);for(const w of[-.5,0,.5])Vt(i,e+r*(w*u)+a*.035,n+s*(w*u)+h*.035,r,s,.045,.05,c+.04,c+g-.04);if(Vt(f,e+a*.055,n+h*.055,r,s,u+.14,.11,c-.05,c+.01),p){const w=u*.44;for(const d of[-1,1]){const v=d*(u*.5+w*.5+.03);Vt(i,e+r*v+a*.04,n+s*v+h*.04,r,s,w,.04,c+.02,c+g-.02)}}}function Ea(t,o,e,n,r,s,a,h,c,u,g,p,l=.035){Vt(e(t),n+h*(l*.5),r+c*(l*.5),s,a,g+.05,l,u-p*.5-.025,u+p*.5+.025),Vt(e(o),n+h*(l+.012),r+c*(l+.012),s,a,g,.024,u-p*.5,u+p*.5)}function zo(t,o,e,n,r,s,a=r,h=s){const c=e[0]-o[0],u=e[1]-o[1],g=Math.hypot(c,u);if(g<.16)return;const p=s-.08,l=h-.08;if(p<=r+.05||l<=a+.05)return;const i=Math.min(.06,g*.15),f=c/g,w=u/g,d=[o[0]+f*i,o[1]+w*i],v=[e[0]-f*i,e[1]-w*i],y=Math.max(.02,n-.22);S0(t,d,v,y,r,p,a,l)}function A2(t,o){const e=Ws(t),n=Math.abs(Uo(e));if(e.length<3||n<1)return null;const r=Vs(e,!0),s=r.length,a=[];for(let c=0;c<s;c++){const u=r[(c-1+s)%s],g=r[c],p=r[(c+1)%s],l=g[0]-u[0],i=g[1]-u[1],f=Math.hypot(l,i),w=p[0]-g[0],d=p[1]-g[1],v=Math.hypot(w,d);if(f<1e-4||v<1e-4)return null;const y=-i/f,M=l/f,A=-d/v,k=w/v,S=y+A,m=M+k,x=Math.hypot(S,m);if(x<.001)a.push([g[0]+y*o,g[1]+M*o]);else{const z=S/x,P=m/x,_=z*y+P*M,j=yo(o/Math.max(.35,_),o*.5,o*2.4);a.push([g[0]+z*j,g[1]+P*j])}}if(Uo(a)<Math.max(.25,n*.2))return null;for(const c of a)if(!$0(c[0],c[1],r))return null;return a}function Ta(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=A2(o,r)??A2(o,r*.65);if(a){ts(t,t,a,e,s);return}const h=Vs(Ws(o),!0);for(let c=0;c<h.length;c++){const u=h[c],g=h[(c+1)%h.length],p=g[0]-u[0],l=g[1]-u[1],i=Math.hypot(p,l);if(i<.6)continue;const f=-l/i,w=p/i,d=p/i,v=l/i,y=[u[0]+d*.2+f*r,u[1]+v*.2+w*r],M=[g[0]-d*.2+f*r,g[1]-v*.2+w*r];$0((y[0]+M[0])*.5,(y[1]+M[1])*.5,h)&&S0(t,y,M,.04,e,s)}}function Ap(t,o,e,n,r,s,a,h){const c=Math.hypot(n,r)||1,u=n/c,p=r/c,l=-u,i=a*.5,f=h*.5,w=Xe(o-p*i,s-f,e-l*i),d=Xe(o+p*i,s-f,e+l*i),v=Xe(o+p*i,s+f,e+l*i),y=Xe(o-p*i,s+f,e-l*i);t.quadUV(w,d,v,y,[0,0],[1,0],[1,1],[0,1])}function ea(t,o,e,n,r,s,a,h,c,u,g=.024,p,l=.025){const i=Math.hypot(s,a)||1,f=s/i,w=a/i,d=w,v=-f;if(p){const y=Math.max(.014,g-.004);Vt(o(p),n+f*(y*.5+.002),r+w*(y*.5+.002),d,v,c+l*2,y,h-u*.5-l,h+u*.5+l)}Ap(o(t.sign(e)),n+f*g,r+w*g,f,w,h,c,u)}function Ip(t,o,e,n,r,s,a){const h=Math.hypot(r,s)||1,c=r/h,u=s/h,g=-u,p=c,l=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const w of[-.72,.72]){const d=e+g*w,v=n+p*w;Vt(l,d+c*.2,v+u*.2,g,p,.055,.06,a-.06,a+.44),Vt(l,d-c*.22,v-u*.22,g,p,.055,.06,a-.06,a+.44),Vt(l,d-c*.01,v-u*.01,g,p,.05,.48,a+.41,a+.46),Vt(l,d+c*.02,v+u*.02,g,p,.045,.42,a+.61,a+.65),Vt(l,d+c*.2,v+u*.2,g,p,.045,.045,a+.44,a+.63),Xt(l,e0(d-c*.22,a+.42,v-u*.22),e0(d-c*.31,a+.86,v-u*.31),.022,.018,6)}Vt(l,e,n,g,p,f-.16,.04,a+.38,a+.42);for(const w of[.18,.06,-.06,-.18])Vt(i,e+c*w,n+u*w,g,p,f,.085,a+.44,a+.475);for(const[w,d]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(i,e+c*w,n+u*w,g,p,f,.045,a+d-.04,a+d+.04)}function I2(t,o,e,n,r,s,a=1.36,h=1.02,c=1.32){const u=o(t.greyBin),g=o(t.base.ironBlack),p=o(t.base.steel),l=At(e,n),i=-s,f=r,w=.1;for(const y of[-a*.38,a*.38])for(const M of[-h*.36,h*.36]){const A=e+r*y+i*M,k=n+s*y+f*M;Vt(g,A,k,r,s,.18,.08,l-.01,l+w*2)}const d=l+w*1.8,v=l+c-.14;Vt(u,e,n,r,s,a,h,d,v,l),Vt(u,e,n,r,s,a+.08,h+.08,v-.08,v+.02,l);for(const y of[-a*.28,0,a*.28])Vt(u,e+r*y,n+s*y,r,s,.06,h+.05,d+.08,v-.08,l);Vt(g,e,n,r,s,a+.04,h+.04,v+.02,v+.12),Vt(g,e,n,r,s,a-.08,h-.14,v+.12,l+c);for(const y of[-1,1])Vt(p,e+r*(y*(a*.5+.05)),n+s*(y*(a*.5+.05)),r,s,.08,.08,v-.24,v-.16)}function _p(t,o,e,n,r,s,a,h,c,u,g){const p=o(t.plaster),l=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),w=u*.5,d=c+g-w,v=10;for(let M=0;M<v;M++){const A=-w+u*M/v,k=-w+u*(M+1)/v,S=(A+k)*.5,m=Math.sqrt(Math.max(0,w*w-S*S)),x=k-A+.004;Vt(l,e+r*S+a*.02,n+s*S+h*.02,r,s,x,.04,c+.03,d+m);const z=w+.07,P=Math.sqrt(Math.max(0,z*z-S*S));Vt(p,e+r*S+a*.04,n+s*S+h*.04,r,s,x+.01,.06,d+m,d+P)}Vt(p,e+a*.06,n+h*.06,r,s,u+.2,.12,c-.07,c+.02);for(const M of[-1,1])Vt(i,e+r*(M*(w+.02))+a*.03,n+s*(M*(w+.02))+h*.03,r,s,.05,.05,c,d);const y=.065;for(const M of[-.72,-.36,0,.36,.72]){const A=M*w,k=d+Math.sqrt(Math.max(0,w*w-A*A))-.02;Xt(f,e0(e+r*A+a*y,c+.01,n+s*A+h*y),e0(e+r*A+a*y,k,n+s*A+h*y),.012,.012,6)}for(const M of[c+.35,d])Xt(f,e0(e-r*w+a*y,M,n-s*w+h*y),e0(e+r*w+a*y,M,n+s*w+h*y),.012,.012,6)}function Ja(t,o,e,n,r,s,a,h,c,u,g,p=.22){const l=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),w=o(t.base.timberDark),d=u*.5,v=Math.min(d,g*p),y=c+g-v,M=10;for(let A=0;A<M;A++){const k=-d+u*A/M,S=-d+u*(A+1)/M,m=(k+S)*.5,x=S-k+.004,z=m/d,P=y+v*Math.sqrt(Math.max(0,1-z*z));Vt(f,e+r*m+a*.018,n+s*m+h*.018,r,s,x,.036,c+.02,P),Vt(i,e+r*m+a*.032,n+s*m+h*.032,r,s,x,.022,c+.05,P-.03);const _=d+.08,j=m/_,I=y+(v+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(l,e+r*m+a*.048,n+s*m+h*.048,r,s,x+.012,.08,P,I)}for(const A of[-1,1])Vt(l,e+r*(A*(d+.045))+a*.042,n+s*(A*(d+.045))+h*.042,r,s,.09,.075,c,y+.02),Vt(w,e+r*(A*(d-.02))+a*.038,n+s*(A*(d-.02))+h*.038,r,s,.036,.035,c+.03,y);Vt(w,e+a*.04,n+h*.04,r,s,.036,.035,c+.03,c+g-.04),Vt(l,e+a*.06,n+h*.06,r,s,u+.2,.12,c-.055,c+.015),Vt(f,e+a*.04,n+h*.04,r,s,u+.14,.04,c-.075,c-.055)}function Gp(t,o){const e=fh(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,h=e.wall*.5,c=e.o[0]-h,u=e.o[1]+h,g=(c+u)*.5,p=(l,i,f,w,d)=>{const v=k0(l[0],l[1]),y=k0(i[0],i[1]),M=At(v[0],v[1]),A=At(y[0],y[1]);S0(f,v,y,w,M-.3,M+d,A-.3,A+d)};p([s,c],[a,c],n,e.wall,e.height),p([s,u],[a,u],n,e.wall,e.height),p([s+h,c-h],[s+h,u+h],n,e.wall,e.height),p([a-h,c-h],[a-h,u+h],n,e.wall,e.height),p([s+h,g],[a-h,g],r,Math.abs(c-u)-e.wall,e.height-.06)}function Ep(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Wo.wall.points,h=ks(Wo.wall.top),c=.26,u=Math.max(1,Math.round(q1/12)),g=(a[0]-s[0])/q1,p=(a[1]-s[1])/q1,l=Array.from({length:u+1},(k,S)=>{const m=S/u,x=kt(s[0],a[0],m),z=kt(s[1],a[1],m),P=c*.5;return{u:m*q1,g:At(x,z),left:[x+p*P,z-g*P],right:[x-p*P,z+g*P]}}),i=(k,S,m,x,z,P)=>e.quadUV(Xe(k[0],S-.3,k[1]),Xe(x[0],z-.3,x[1]),Xe(x[0],h,x[1]),Xe(k[0],h,k[1]),[m,-.3],[P,-.3],[P,h-z],[m,h-S]);for(let k=0;k<u;k++){const S=l[k],m=l[k+1];i(m.left,m.g,m.u,S.left,S.g,S.u),i(S.right,S.g,S.u,m.right,m.g,m.u)}const f=l[0],w=l[u];i(f.left,f.g,0,f.right,f.g,c),i(w.right,w.g,0,w.left,w.g,c),U0(e,s,a,c+.08,h,h,.09);const d=Math.min(...l.map(k=>k.g))-.3;zo(o(t.plaster),s,a,c,d,h);const v=vs.ax,y=vs.az,M=-vs.cx,A=-vs.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,m]=ho(k,c*.5),z=At(S,m)+.16,P=.24;Vt(e,S+M*.01,m+A*.01,v,y,P+.07,.03,z-.035,z+P+.035),Vt(n,S+M*.022,m+A*.022,v,y,P,.024,z,z+P);for(const _ of[.33,.67])Vt(r,S+M*.034,m+A*.034,v,y,P-.02,.014,z+P*_-.01,z+P*_+.01)}}function Tp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Wo.gatehouse.ring,[a,h]=qa(s),c=At(a,h),u=Xs(s),g=c+Wo.gatehouse.height;ts(e,e,s,u-.3,g,[],c),Ta(n,s,u-.3,g,.14);const p=Vs(Ws(s),!0);for(let l=0;l<p.length;l++){const i=p[l],f=p[(l+1)%p.length],w=f[0]-i[0],d=f[1]-i[1],v=Math.hypot(w,d),y=d/v,M=-w/v;Vt(r,(i[0]+f[0])*.5+y*.05,(i[1]+f[1])*.5+M*.05,w/v,d/v,v+.16,.16,g-.14,g-.03),U0(e,i,f,.3,g,g,.1)}for(const l of bs.windows){const i=s[l.face[0]],f=s[l.face[1]],w=f[0]-i[0],d=f[1]-i[1],v=Math.hypot(w,d),y=w/v,M=d/v;let A=d/v,k=-w/v;const S=kt(i[0],f[0],l.along),m=kt(i[1],f[1],l.along);(S-a)*A+(m-h)*k<0&&(A=-A,k=-k),_p(t,o,S,m,y,M,A,k,c+l.sill,l.width,l.height)}{const l=bs.plaque,i=s[l.face[0]],f=s[l.face[1]],w=f[0]-i[0],d=f[1]-i[1],v=Math.hypot(w,d),y=w/v,M=d/v;let A=d/v,k=-w/v;const S=kt(i[0],f[0],l.along),m=kt(i[1],f[1],l.along);(S-a)*A+(m-h)*k<0&&(A=-A,k=-k),Ea(t.base.ceramicWhite,t.base.ceramicBlue,o,S,m,y,M,A,k,c+l.y,l.width,l.height)}for(const l of bs.wings){const i=l.from,f=l.to,w=At(i[0],i[1]),d=At(f[0],f[1]);S0(e,i,f,l.thickness,w-.3,w+l.heights[0],d-.3,d+l.heights[1],Math.min(w,d)),U0(e,i,f,l.thickness+.06,w+l.heights[0],d+l.heights[1],.07),zo(n,i,f,l.thickness,w-.3,w+l.heights[0],d-.3,d+l.heights[1])}{const[l,i]=bs.plinth.at,[f,w]=bs.plinth.face,d=Math.hypot(f,w)||1,v=f/d,y=w/d,M=-y,A=v,k=At(l,i),S=bs.plinth.width,m=bs.plinth.height,x=bs.plinth.depth;Vt(e,l,i,M,A,S,x,k-.3,k+m,k),Vt(n,l,i,M,A,S-.16,x-.16,k-.3,k+m-.06,k),Vt(e,l,i,M,A,S+.08,x+.08,k+m,k+m+.06,k),ea(t,o,"picasso",l+v*(x*.5),i+y*(x*.5),v,y,k+m-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=bs.pillar,[i,f]=[-111.8,-64.1],[w,d]=l.face,v=Math.hypot(w,d)||1,y=w/v,M=d/v,A=-M,k=y,S=At(i,f)+.22,m=.38,x=1.55;Vt(n,i,f,A,k,m,m,S-.5,S+x,S),Vt(n,i,f,A,k,m+.07,m+.07,S+x,S+x+.055,S);const z=i+y*(m*.5),P=f+M*(m*.5);Ea(t.base.ironBlack,t.base.ceramicWhite,o,z,P,A,k,y,M,S+x*.68,m*.72,.22,.018),Ea(t.base.ceramicWhite,t.disabledBlue,o,z,P,A,k,y,M,S+x*.48,m*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const I=l[j],G=l[j+1],E=At(I[0],I[1]),T=At(G[0],G[1]),R=E+2.05,q=T+2.05;S0(e,I,G,.26,E-.35,R,T-.35,q,Math.min(E,T)),U0(e,I,G,.32,R,q,.07),zo(n,I,G,.26,E-.35,R,T-.35,q)}const i=bs.juanGrisMouth,[f,w]=i.plaque.face,d=-w,v=f,[y,M]=i.plaque.at,A=At(y,M);ea(t,o,"juangris",y+f*.13,M+w*.13,f,w,A+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[k,S]=i.planter.at,m=At(k,S);Vt(e,k,S,d,v,i.planter.width,i.planter.depth,m-.25,m+i.planter.height,m),Vt(o(t.base.soil),k,S,d,v,i.planter.width-.14,i.planter.depth-.14,m+i.planter.height-.04,m+i.planter.height+.02);const[x,z]=i.cctv.at,P=At(x,z),_=o(t.base.steel);Xt(_,e0(x,P-.2,z),e0(x,P+i.cctv.poleHeight+.6,z),.025,.022,8),Vt(o(t.base.painted),x+f*.1,z+w*.1,d,v,.14,.16,P+i.cctv.poleHeight+.48,P+i.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],w=.918,d=-.397,v=-.397,y=-.918,M=-v,A=-y,k=(K,ft)=>[f[0]+w*K+v*ft,f[1]+d*K+y*ft],S=k(4,4.4),m=k(30.5,4.4),x=At(S[0],S[1]),z=At(m[0],m[1]);S0(e,S,m,.26,x-.7,x+1.25,z-.7,z+1.25,Math.min(x,z)),U0(e,S,m,.32,x+1.25,z+1.25,.06),zo(n,S,m,.26,x-.7,x+1.25,z-.7,z+1.25);const P=k(17.5,11.05),_=At(P[0],P[1]),j=24,I=8.5,G=7.4;Vt(e,P[0],P[1],w,d,j,I,_-1,_+G,_),Vt(n,P[0],P[1],w,d,j-.32,I-.32,_-1,_+G-.1,_);const E=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),q=k(17.5+j*.5,15.3),W=_+G+.42;for(const[K,ft]of[[E,T],[T,q],[q,R],[R,E]])S0(e,K,ft,.3,_+G-.05,W),U0(e,K,ft,.38,W,W,.07);const C=k(25.2,11.4),F=G+1.35;Vt(e,C[0],C[1],w,d,7.2,7.6,_+G-.2,_+F,_),Vt(e,C[0],C[1],w,d,7.46,7.86,_+F,_+F+.08,_);const V=k(22.6,6.8),B=At(V[0],V[1]);Vt(l,V[0]+M*.03,V[1]+A*.03,w,d,2.35,.08,B-.05,B+2.55),Vt(e,V[0]+M*.08,V[1]+A*.08,w,d,2.65,.14,B+2.55,B+2.75),Vt(l,V[0]+M*.03,V[1]+A*.03,w,d,1.85,.08,B+3.45,B+5.75),Vt(i,V[0]+M*.05,V[1]+A*.05,w,d,1.68,.04,B+3.5,B+5.68),Vt(e,V[0]+M*.34,V[1]+A*.34,w,d,2.25,.68,B+3.28,B+3.45);const N=[V[0]-w*1.05+M*.62,V[1]-d*1.05+A*.62],H=[V[0]+w*1.05+M*.62,V[1]+d*1.05+A*.62];Xt(l,e0(N[0],B+4.42,N[1]),e0(H[0],B+4.42,H[1]),.022,.022,6);for(let K=0;K<=6;K++){const ft=K/6,gt=kt(N[0],H[0],ft),Wt=kt(N[1],H[1],ft);Xt(l,e0(gt,B+3.45,Wt),e0(gt,B+4.42,Wt),.012,.012,5)}for(const K of[10.5,16.5]){const ft=k(K,6.8);Ja(t,o,ft[0],ft[1],w,d,M,A,_+4.15,1.25,1.35,.16)}}}function jp(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),c=o(t.base.ironBlack),u=o(t.base.steel),g=o(t.base.lifeRing),p=o(t.base.glass),l=o(t.base.painted),i=bo.binYard,f=i.front[0],w=i.front[1],d=i.northEnd[1],v=i.southEnd[1],y=i.roadFace[0],M=i.roadFace[1],A=At((f[0]+w[0])*.5,(f[1]+w[1])*.5),k=A+2.65,S=i.thickness;ts(s,s,[f,w,d,y,M],A-.3,A+.02,[],A);{const[z,P]=ho(-11,-1.6),[_,j]=ho(-3,-1.6);S0(c,[z,P],[_,j],.12,A-.02,A+.03)}const x=(z,P,_)=>{const j=Math.hypot(P[0]-z[0],P[1]-z[1])||1;return[z[0]+(P[0]-z[0])*_/j,z[1]+(P[1]-z[1])*_/j]};{const z=Math.hypot(w[0]-f[0],w[1]-f[1]),P=(w[0]-f[0])/z,_=(w[1]-f[1])/z,j=_,I=-P,G=i.doorway.at-i.doorway.width*.5,E=i.doorway.at+i.doorway.width*.5,T=A+i.doorway.height,R=x(f,w,G),q=x(f,w,E);S0(e,f,R,S,A-.3,k,A-.3,k,A,e,r),S0(e,q,w,S,A-.3,k,A-.3,k,A,e,r),S0(e,R,q,S,T,k,T,k,A,e,r),U0(e,f,w,S+.06,k,k,.07),zo(n,f,R,S,A-.3,k),zo(n,q,w,S,A-.3,k),zo(n,R,q,S,T,k);const W=x(f,w,i.doorway.at);Vt(c,W[0],W[1],P,_,i.doorway.width,.08,A-.05,T);for(const F of[-1,1]){const V=F*(i.doorway.width*.25);Vt(a,W[0]+P*V+j*.03,W[1]+_*V+I*.03,P,_,i.doorway.width*.48,.05,A+.02,T-.02),Vt(u,W[0]+P*(F*.08)+j*.065,W[1]+_*(F*.08)+I*.065,P,_,.025,.035,A+.95,A+1.15)}const C=(F,V)=>{const[B,N]=x(f,w,F);return[B+j*(S*.5),N+I*(S*.5),A+V]};{const[F,V,B]=C(5.5,1.93);ea(t,o,"rubbish",F,V,j,I,B,.72,.92,.026,t.base.steel,.018)}{const[F,V,B]=C(7.6,1.69);ea(t,o,"moto-p",F,V,j,I,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,V,B]=C(8.9,1.28);Vt(g,F+j*.09,V+I*.09,P,_,.37,.18,B-.38,B+.38),Vt(p,F+j*.185,V+I*.185,P,_,.16,.02,B+.04,B+.24);const[N,H,K]=C(8.95,2.06);ea(t,o,"extintor",N,H,j,I,K,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[V,B]=x(f,w,F),N=At(V,B),H=.76,K=.16,ft=V+j*(S*.5),gt=B+I*(S*.5);Vt(c,ft+j*.009,gt+I*.009,P,_,H,.02,N+.005,N+K),Vt(e,ft+j*.02,gt+I*.02,P,_,H+.16,.032,N+K,N+K+.04);for(const Wt of[-1,1])Vt(e,ft+P*(Wt*(H*.5+.045))+j*.02,gt+_*(Wt*(H*.5+.045))+I*.02,P,_,.09,.032,N-.02,N+K+.04)}{const[F,V,B]=C(3.24,1.97);Vt(l,F+j*.06,V+I*.06,P,_,.3,.12,B-.23,B+.23),Vt(g,F+j*.115,V+I*.115,P,_,.2,.02,B-.15,B+.15)}{const[F,V]=x(f,w,9.1);Vt(e,F+j*(S*.5+.25),V+I*(S*.5+.25),P,_,1,.5,A-.25,A+.45,A),Vt(o(t.base.soil),F+j*(S*.5+.25),V+I*(S*.5+.25),P,_,.86,.36,A+.41,A+.46)}}{const z=Math.min(At(w[0],w[1]),At(d[0],d[1]));S0(e,w,d,S,z-.3,k,z-.3,k,A,e,r),U0(e,w,d,S+.06,k,k,.07),zo(n,w,d,S,z-.3,k)}{const z=At(f[0],f[1]),P=At(v[0],v[1]);S0(e,f,v,S,z-.3,k,P-.3,k,A,r,e),U0(e,f,v,S+.06,k,k,.07),zo(n,f,v,S,z-.3,k,P-.3,k)}{const z=y[0]-d[0],P=y[1]-d[1],_=Math.hypot(z,P),j=z/_,I=P/_,G=-I,E=j,T=[d[0]+G*.16,d[1]+E*.16],R=[y[0]+G*.16,y[1]+E*.16];S0(r,T,R,.06,A-.05,Math.min(k,ks(Wo.wall.top)),A-.05,Math.min(k,ks(Wo.wall.top)),A,r,r);const[q,W]=ho(-.75,-.2);Ea(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,I,G,E,A+1.45,.7,.68)}{const z=Math.hypot(M[0]-y[0],M[1]-y[1]),P=(M[0]-y[0])/z,_=(M[1]-y[1])/z,j=_,I=-P,G=Math.min(At(y[0],y[1]),At(M[0],M[1])),E=i.streetDoor,T=Math.max(.02,E.at-E.width*.5),R=Math.min(z-.02,E.at+E.width*.5),q=x(y,M,T),W=x(y,M,R),C=G+E.height;T>.05&&(S0(e,y,q,S,G-.3,k,G-.3,k,A,e,r),zo(n,y,q,S,G-.3,k)),z-R>.05&&(S0(e,W,M,S,G-.3,k,G-.3,k,A,e,r),zo(n,W,M,S,G-.3,k)),S0(e,q,W,S,C,k,C,k,A,e,r),U0(e,y,M,S+.06,k,k,.07),zo(n,q,W,S,C,k);const F=x(y,M,E.at);Vt(c,F[0],F[1],P,_,E.width,.08,G-.05,C),Vt(a,F[0]+j*(S*.5+.04),F[1]+I*(S*.5+.04),P,_,E.width+.1,.06,G+.02,C+.02);for(let H=-3;H<=3;H++){const K=H*(E.width/7);Vt(h,F[0]+P*K+j*(S*.5+.075),F[1]+_*K+I*(S*.5+.075),P,_,.03,.018,G+.04,C)}const V=[y[0]-P*1.65+j*(S*.5+.09),y[1]-_*1.65+I*(S*.5+.09)],B=[M[0]-P*.35+j*(S*.5+.09),M[1]-_*.35+I*(S*.5+.09)];S0(c,V,B,.14,C+.02,C+.14);for(const H of[-.52,.52])Vt(u,F[0]+P*H+j*(S*.5+.08),F[1]+_*H+I*(S*.5+.08),P,_,.09,.08,C-.04,C+.09);const N=x(y,M,1.9);Vt(l,N[0]+j*(S*.5+.04),N[1]+I*(S*.5+.04),P,_,.14,.08,G+1.15,G+1.38),Vt(c,N[0]+j*(S*.5+.07),N[1]+I*(S*.5+.07),P,_,.16,.14,G+2.38,G+2.52)}{const z=f,P=[-41.6,30.35],_=At(z[0],z[1]),j=At(P[0],P[1]),I=2.05,G=1.55;S0(e,z,P,.24,_-.3,_+I,j-.3,j+G,Math.min(_,j)),U0(e,z,P,.3,_+I,j+G,.07),zo(n,z,P,.24,_-.3,_+I,j-.3,j+G);const E=P[0]-z[0],T=P[1]-z[1],R=Math.hypot(E,T),q=E/R,W=T/R,C=-W,F=q,V=o(t.base.pot),B=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let H=0;H<5;H++){const K=.14+H*.18,ft=kt(z[0],P[0],K)+C*.2,gt=kt(z[1],P[1],K)+F*.2,Tt=At(ft,gt)+1.05+H%2*.26;Vt(V,ft,gt,q,W,.2,.16,Tt-.16,Tt-.04),Vt(V,ft,gt,q,W,.26,.2,Tt-.04,Tt+.06),Vt(B,ft,gt,q,W,.21,.15,Tt+.04,Tt+.08),Vt(N,ft+C*.02,gt+F*.02,q,W,.24,.18,Tt+.07,Tt+.24)}}}function qp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),c=o(t.greyBin),u=o(t.base.steel),g=o(t.base.timberDark),p=o(t.base.timberBench),l=o(t.base.painted),i=bo.recess.points,f=ks(bo.recess.top);for(let w=0;w+1<i.length;w++){const d=i[w],v=i[w+1],y=At(d[0],d[1]),M=At(v[0],v[1]);S0(e,d,v,bo.recess.thickness,y-.3,f,M-.3,f,Math.min(y,M)),U0(e,d,v,bo.recess.thickness+.06,f,f,.07)}{const w=i[0],d=i[1],v=d[0]-w[0],y=d[1]-w[1],M=Math.hypot(v,y),A=v/M,k=y/M,S=k,m=-A,x=[w[0]+A*.65+S*.34,w[1]+k*.65+m*.34],z=[d[0]-A*.75+S*.34,d[1]-k*.75+m*.34],P=At(x[0],x[1])+.12,_=At(z[0],z[1])+.12,j=.44;S0(e,x,z,.42,P-.3,P+j,_-.3,_+j,Math.min(P,_)),U0(e,x,z,.5,P+j,_+j,.07),zo(n,x,z,.42,P-.3,P+j,_-.3,_+j);for(const I of[.16,.22]){const G=w[0]+A*.155+S*I,E=w[1]+k*.155+m*I;Xt(l,e0(G,P-.1,E),e0(G,f-.04,E),.02,.02,8)}}{const w=bo.buildings[0],d=w.ring,v=ks(w.top),y=Xs(d),[M,A]=qa(d),k=At(M,A)+.12;ts(n,n,d,y-.3,v,[],k);const S=Vs(Ws(d),!0),m=S.map(([K,ft])=>{const gt=K-M,Wt=ft-A,Tt=Math.hypot(gt,Wt)||1;return[K+gt/Tt*.18,ft+Wt/Tt*.18]}),x=S.map(([K,ft])=>[kt(K,M,.32),kt(ft,A,.32)]);ts(r,r,m,v-.06,v+.05);for(let K=0;K<m.length;K++){const ft=(K+1)%m.length;r.quad(Xe(m[ft][0],v+.05,m[ft][1]),Xe(m[K][0],v+.05,m[K][1]),Xe(x[K][0],v+.24,x[K][1]),Xe(x[ft][0],v+.24,x[ft][1]))}r.horizontal(x,v+.24,!0);const z=d[3],P=d[2],_=P[0]-z[0],j=P[1]-z[1],I=Math.hypot(_,j),G=_/I,E=j/I,T=E,R=-G,q=Math.min(At(z[0],z[1]),At(P[0],P[1]))+.12,W=(K,ft,gt,Wt)=>{const Tt=z[0]+G*K,Ct=z[1]+E*K,jt=Math.min(q+gt,v-.16);Vt(a,Tt+T*.02,Ct+R*.02,G,E,ft+.08,.05,q,jt+.04,q),Vt(s,Tt+T*.036,Ct+R*.036,G,E,ft,.04,q+.02,jt,q),Wt&&Vt(a,Tt+T*.058,Ct+R*.058,G,E,.03,.02,q+.02,jt),Ea(t.base.ironBlack,t.yellowBin,o,Tt+G*(ft*.26)+T*.055,Ct+E*(ft*.26)+R*.055,G,E,T,R,(q+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=d[0],F=d[1],V=1.15,B=8,N=[.06,.35,.65,.94],H=[];for(const K of N){const ft=[kt(z[0],P[0],K),kt(z[1],P[1],K)],gt=[kt(C[0],F[0],K),kt(C[1],F[1],K)],Wt=[];for(let Tt=0;Tt<=B;Tt++){const Ct=Tt/B,jt=v+.1+Math.sin(Ct*Math.PI)*V;Wt.push(e0(kt(ft[0],gt[0],Ct),jt,kt(ft[1],gt[1],Ct)))}H.push(Wt);for(let Tt=0;Tt<B;Tt++)Xt(h,Wt[Tt],Wt[Tt+1],.018,.018,6)}for(let K=1;K<B;K++)for(let ft=0;ft+1<H.length;ft++)Xt(h,H[ft][K],H[ft+1][K],.01,.01,5)}{const[w,d]=bo.serviceGate.points,v=Math.min(At(w[0],w[1]),At(d[0],d[1]))+.12,y=v+bo.serviceGate.height,M=d[0]-w[0],A=d[1]-w[1],k=Math.hypot(M,A),S=M/k,m=A/k,x=m,z=-S,P=(w[0]+d[0])*.5,_=(w[1]+d[1])*.5;Vt(c,P,_,S,m,k,.08,v-.2,y),Vt(a,P+x*.045,_+z*.045,S,m,.035,.025,v,y),Vt(u,P+x*.045,_+z*.045,S,m,k+.06,.03,y-.05,y+.02)}{const w=bo.buildings[1],d=w.ring,v=ks(w.top),y=Xs(d),[M,A]=qa(d),k=At(M,A)+.12;ts(n,n,d,y-.3,v,[],k);const S=Vs(Ws(d),!0);for(let q=0;q<S.length;q++)U0(n,S[q],S[(q+1)%S.length],.24,v,v,.06);const m=d[3],x=d[2],z=x[0]-m[0],P=x[1]-m[1],_=Math.hypot(z,P),j=z/_,I=P/_,G=I,E=-j,T=(m[0]+x[0])*.5,R=(m[1]+x[1])*.5;Vt(a,T+G*.02,R+E*.02,j,I,.86,.04,k+.4,v-.25),Vt(c,T+G*.036,R+E*.036,j,I,.78,.03,k+.44,v-.29)}{const[w,d]=bo.slattedGate.points,v=At(w[0],w[1]),y=At(d[0],d[1]),M=bo.slattedGate.height,A=d[0]-w[0],k=d[1]-w[1],S=Math.hypot(A,k),m=A/S,x=k/S,z=x,P=-m;S0(g,w,d,.08,v-.3,v+M,y-.3,y+M);const _=4;for(let I=0;I<=_;I++){const G=I/_,E=kt(w[0],d[0],G),T=kt(w[1],d[1],G),R=kt(v,y,G);Vt(a,E,T,m,x,.09,.14,R-.3,R+M+.04)}const j=15;for(let I=0;I<j;I++){const G=.12+I/j*(M-.2),E=[w[0]+z*.055,w[1]+P*.055],T=[d[0]+z*.055,d[1]+P*.055];S0(p,E,T,.03,v+G,v+G+.09,y+G,y+G+.09)}}}function Dp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),c=o(t.base.ironBlack),u=o(t.base.ironGreen),g=o(t.base.steel),p=o(t.base.glass),l=o(t.base.timberDark),i=o(t.breezeBlock),f=dl.buildings,w=k=>f.find(S=>S.id===k),d=bo.hotelWing.ring,v=ks(bo.hotelWing.top),y=Xs(d);ts(e,r,d,y-.35,v,[],y),Ta(n,d,y-.35,v,.14);{const k=d[2],S=d[1],m=S[0]-k[0],x=S[1]-k[1],z=Math.hypot(m,x),P=m/z,_=x/z,j=-_,I=P;Vt(s,(k[0]+S[0])*.5+j*.08,(k[1]+S[1])*.5+I*.08,P,_,z+.2,.24,v-.14,v+.08);{const R=[k[0]+P*6+j*.14,k[1]+_*6+I*.14],q=[k[0]+P*27+j*.14,k[1]+_*27+I*.14],W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),U0(h,R,q,.32,W+.72,C+.72,.05)}const G=Jc.features.find(R=>R.id==="picasso-stone-plinth");if(G){const[R,q]=G.points,W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.24,W-.3,W+G.height,C-.3,C+G.height,Math.min(W,C)),U0(h,R,q,.3,W+G.height,C+G.height,.05)}{const R=Jc.ramp.ring,q=Xs(R),W=q+Jc.ramp.rise,C=R[0],F=R[1],V=R[3],B=4;for(let K=0;K<B;K++){const ft=K/B,gt=(K+1)/B,Wt=kt(q+.16,W,gt),Tt=[kt(C[0],F[0],ft),kt(C[1],F[1],ft)],Ct=[kt(C[0],F[0],gt),kt(C[1],F[1],gt)],jt=[kt(V[0],R[2][0],gt),kt(V[1],R[2][1],gt)],Ot=[kt(V[0],R[2][0],ft),kt(V[1],R[2][1],ft)];$o(h,[Xe(Tt[0],Wt,Tt[1]),Xe(Ot[0],Wt,Ot[1]),Xe(jt[0],Wt,jt[1]),Xe(Ct[0],Wt,Ct[1])],0,q-.25)}const N=e0(C[0],q+.96,C[1]),H=e0(F[0],W+.96,F[1]);Xt(c,N,H,.02,.02,8),Xt(c,e0(C[0],q+.52,C[1]),e0(F[0],W+.52,F[1]),.014,.014,6);for(let K=0;K<=3;K++){const ft=K/3,gt=kt(C[0],F[0],ft),Wt=kt(C[1],F[1],ft),Tt=kt(q,W,ft);Xt(c,e0(gt,Tt-.1,Wt),e0(gt,Tt+.96,Wt),.018,.018,6)}}const E=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=k[0]+P*R,W=k[1]+_*R,C=v-1.06,F=1.65,V=1.1,B=F*.5,N=V*.5;Vt(e,q+j*.032,W+I*.032,P,_,F+.14,.06,C+N,C+N+.055),Vt(e,q+j*.032,W+I*.032,P,_,F+.14,.06,C-N-.055,C-N);for(const ft of[-1,1])Vt(e,q+P*(ft*(B+.035))+j*.032,W+_*(ft*(B+.035))+I*.032,P,_,.07,.06,C-N,C+N);const H=q+j*.024,K=W+I*.024;i.quadUV(Xe(H-E*B,C-N,K-T*B),Xe(H+E*B,C-N,K+T*B),Xe(H+E*B,C+N,K+T*B),Xe(H-E*B,C+N,K-T*B),[0,0],[F,0],[F,V],[0,V])}{const W=At(-18.6,36.2),C=5.25;Vt(h,-18.6,36.2,P,_,.34,.34,W-.2,W+.18),Xt(u,e0(-18.6,W+.14,36.2),e0(-18.6,W+1.4,36.2),.07,.056,8),Xt(g,e0(-18.6,W+1.38,36.2),e0(-18.6,W+C,36.2),.054,.038,8);const F=e0(-18.6+j*.85,W+C+.24,36.2+I*.85);Xt(g,e0(-18.6,W+C-.06,36.2),F,.024,.018,6),Vt(c,F.x+j*.14,F.z+I*.14,P,_,.22,.36,F.y-.04,F.y+.06),Vt(o(t.base.ceramicWhite),F.x+j*.14,F.z+I*.14,P,_,.16,.26,F.y-.06,F.y-.035)}}const M=w("6465301UF1366N_part2");if(M){const k=M.ring,S=Xs(k),m=ks(3.15);ts(e,e,k,S-.35,m,[],S),Ta(n,k,S-.35,m,.14);const x=Vs(Ws(k),!0),[z,P]=qa(x),_=x.map(([G,E])=>{const T=G-z,R=E-P,q=Math.hypot(T,R)||1;return[G+T/q*.34,E+R/q*.34]});ts(e,h,_,m-.18,m+.06);const j=k[7],I=k[0];Xt(g,e0(j[0],m+.95,j[1]),e0(I[0],m+.95,I[1]),.02,.02,6);for(let G=0;G<=5;G++){const E=G/5,T=kt(j[0],I[0],E),R=kt(j[1],I[1],E);Xt(g,e0(T,m,R),e0(T,m+.95,R),.016,.016,6)}if(x.length>=4){const G=x[2],E=x[3],T=E[0]-G[0],R=E[1]-G[1],q=Math.hypot(T,R)||1,W=T/q,C=R/q,F=R/q,V=-T/q;{const B=kt(G[0],E[0],.35),N=kt(G[1],E[1],.35),H=At(B,N),K=1.56,ft=2.08;Vt(c,B+F*.018,N+V*.018,W,C,K+.08,.036,H-.05,H+ft+.04),Vt(g,B+F*.032,N+V*.032,W,C,K,.032,H+.01,H+ft-.01);const gt=11;for(let Wt=0;Wt<gt;Wt++){const Tt=kt(-K*.46,K*.46,Wt/(gt-1));Vt(Wt%2===0?o(t.base.painted):g,B+W*Tt+F*.052,N+C*Tt+V*.052,W,C,.045,.016,H+.03,H+ft-.03)}Vt(c,B+F*.058,N+V*.058,W,C,.024,.016,H+.02,H+ft-.02),Vt(c,B+W*.08+F*.068,N+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const B=kt(G[0],E[0],.78),N=kt(G[1],E[1],.78),H=At(B,N),K=.72,ft=.86,gt=H+.52;Vt(c,B+F*.018,N+V*.018,W,C,K+.05,.034,gt-.025,gt+ft+.025);for(let Wt=0;Wt<9;Wt++){const Tt=kt(gt+.05,gt+ft-.05,Wt/8);Vt(g,B+F*.038,N+V*.038,W,C,K-.02,.022,Tt-.018,Tt+.018)}}}{const G=vs.ax,E=vs.az;I2(t,o,-10.1,49.2,G,E,1.38,1.04,1.34),I2(t,o,-9.1,50.6,G,E,1.38,1.04,1.34)}}const A=w("6465301UF1366N_part4");if(A){const k=A.ring,S=Xs(k),m=ks(12.8);ts(e,h,k,S-.4,m,[],S),Ta(n,k,S-.4,m,.16);const x=Vs(Ws(k),!0);for(let T=0;T<x.length;T++){const R=x[T],q=x[(T+1)%x.length];S0(e,R,q,.32,m-.05,m+.55),U0(s,R,q,.4,m+.55,m+.55,.08)}const z=(T,R,q,W,C,F)=>{const V=R[0]-T[0],B=R[1]-T[1],N=Math.hypot(V,B),H=V/N,K=B/N,ft=[ks(4.1),ks(6.95),ks(9.8)],gt=(N-1.6)/C;for(const Ct of ft){const jt=(T[0]+R[0])*.5+q*(F*.5),Ot=(T[1]+R[1])*.5+W*(F*.5);Vt(e,jt,Ot,H,K,N-.25,F,Ct-.24,Ct),Vt(h,jt,Ot,H,K,N-.4,F-.08,Ct-.27,Ct-.235);const he=Ct+.09,Et=Ct+1.04,re=T[0]+H*.3+q*(F-.06),ye=T[1]+K*.3+W*(F-.06),Qt=R[0]-H*.3+q*(F-.06),Ht=R[1]-K*.3+W*(F-.06);Xt(g,e0(re,Et,ye),e0(Qt,Et,Ht),.024,.024,6),Xt(g,e0(re,he,ye),e0(Qt,he,Ht),.016,.016,6);const Ae=Math.floor((N-.6)/.28);for(let $t=0;$t<=Ae;$t++){const se=$t/Ae,De=kt(re,Qt,se),Fe=kt(ye,Ht,se),Re=$t%12===0?.02:.01;Xt(g,e0(De,Ct,Fe),e0(De,Et,Fe),Re,Re,4)}for(let $t=0;$t<=C;$t++){const se=.8+$t*gt,De=T[0]+H*se+q*(F*.48),Fe=T[1]+K*se+W*(F*.48);if(Vt(e,De,Fe,H,K,.2,F*.94,Ct,Ct+2.68),Vt(n,De,Fe,H,K,.05,F*.75,Ct+.06,Ct+2.55),$t<C){const Re=.8+($t+.5)*gt,Kt=T[0]+H*Re,Ut=T[1]+K*Re,st=gt*.74;Vt(h,Kt+q*.018,Ut+W*.018,H,K,gt-.22,.035,Ct,Ct+2.64),Vt(c,Kt+q*.032,Ut+W*.032,H,K,st+.04,.04,Ct+.01,Ct+2.24),Vt(p,Kt+q*.056,Ut+W*.056,H,K,st-.04,.025,Ct+.04,Ct+2.19),Vt(l,Kt+q*.072,Ut+W*.072,H,K,st+.06,.055,Ct+2.18,Ct+2.25),Vt(l,Kt+q*.072,Ut+W*.072,H,K,st+.06,.055,Ct,Ct+.05);for(const yt of[-.5,-.16,.16,.5])Vt(l,Kt+H*(yt*st)+q*.074,Ut+K*(yt*st)+W*.074,H,K,.052,.055,Ct+.04,Ct+2.2)}}}const Wt=(T[0]+R[0])*.5+q*(F*.52),Tt=(T[1]+R[1])*.5+W*(F*.52);Vt(e,Wt,Tt,H,K,N-.15,F+.12,m-.26,m),Vt(h,Wt,Tt,H,K,N-.3,F,m-.29,m-.255)},P=[-20.86,10.89],_=[11.55,48.76],j=Math.hypot(_[0]-P[0],_[1]-P[1]);z(P,_,-37.87/j,(_[0]-P[0])/j,11,1.65);const I=[-20,10.16],G=[-9.34,1.2],E=Math.hypot(G[0]-I[0],G[1]-I[1]);z(I,G,(G[1]-I[1])/E,-10.66/E,3,1.35)}}function Wp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),c=o(t.base.timberDark),u=o(t.base.awning);{const[g,p]=Pn.tower.centre,l=Pn.tower.turn*Math.PI/180,i=Math.cos(l),f=Math.sin(l),w=ks(Pn.tower.top),d=At(g,p),v=d-.55,y=2.7*.5,M=2.15*.5,A=(E,T,R)=>[g+E*i-T*f,R,p+E*f+T*i],k=[[-1,-1],[1,-1],[1,1],[-1,1]],S=k.map(([E,T])=>A(E*y,T*y,v)),m=k.map(([E,T])=>A(E*M,T*M,w));for(let E=0;E<4;E++){const T=(E+1)%4;e.quadUV(S[T],S[E],m[E],m[T],[0,v-d],[2.7,v-d],[2.42,w-d],[.28,w-d])}e.quad(m[0],m[3],m[2],m[1]),e.quad(S[0],S[1],S[2],S[3]),Vt(n,g,p,i,f,1.85,1.85,v,w-.12,d),Vt(e,g,p,i,f,2.3,2.3,w-.16,w+.06);const x=w-1.56,z=w-.34,P=((x+z)*.5-v)/(w-v),_=kt(y,M,P),j=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const E of j)for(const T of[-.36,0,.36]){const R=g+E.nx*(_+.012)+E.tx*T,q=p+E.nz*(_+.012)+E.tz*T;Vt(s,R+E.nx*.008,q+E.nz*.008,E.tx,E.tz,.13,.036,x,z);for(const W of[-1,1])Vt(e,R+E.tx*(W*.088)+E.nx*.032,q+E.tz*(W*.088)+E.nz*.032,E.tx,E.tz,.048,.075,x-.04,z+.04);Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,z,z+.05),Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,x-.05,x)}const I=w+2.85;Vt(a,g,p,i,f,.24,.24,w+.04,w+.12),Xt(a,e0(g,w+.06,p),e0(g,I,p),.032,.018,8);const G=(E,T,R,q,W)=>{const C=-R,F=T;Xt(a,e0(g-T*q*.4,E,p-R*q*.4),e0(g+T*q*.6,E,p+R*q*.6),.014,.012,6);for(let V=0;V<W;V++){const B=V/(W-1),N=g+T*kt(-q*.38,q*.56,B),H=p+R*kt(-q*.38,q*.56,B),K=kt(.44,.19,B);Xt(a,e0(N-C*K,E,H-F*K),e0(N+C*K,E,H+F*K),.009,.009,5)}};G(w+1.88,i,f,1.35,6),G(w+2.58,-f,i,1.05,5)}{const g=O1.ninetyMiles,p=g.ring,l=ks(g.top),i=Xs(p);ts(e,e,p,i-.55,l,[],i),Ta(n,p,i-.55,l,.14);const f=Vs(Ws(p),!0);for(let E=0;E<f.length;E++){const T=f[E],R=f[(E+1)%f.length];U0(e,T,R,.28,l,l,.08)}const w=p[0],d=p[1],v=d[0]-w[0],y=d[1]-w[1],M=Math.hypot(v,y),A=v/M,k=y/M,[S,m]=qa(p);let x=y/M,z=-v/M;((w[0]+d[0])*.5-S)*x+((w[1]+d[1])*.5-m)*z<0&&(x=-x,z=-z);const P=O1.sign,_=w[0]+A*P.along,j=w[1]+k*P.along;ea(t,o,"90miles",_,j,x,z,l-P.below-P.height*.5,P.width,P.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let E=0;E+1<I.length;E++){const T=I[E],R=I[E+1],q=At(T[0],T[1]),W=At(R[0],R[1]),C=G[E];S0(e,T,R,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),U0(e,T,R,.32,q+C,W+C,.07),zo(n,T,R,.26,q-.55,q+C,W-.55,W+C);const F=R[0]-T[0],V=R[1]-T[1],B=Math.hypot(F,V),N=F/B,H=V/B,K=H,ft=-N,gt=(T[0]+R[0])*.5,Wt=(T[1]+R[1])*.5,Tt=(q+W)*.5;if(E===0){Vt(s,gt+K*.132,Wt+ft*.132,N,H,1.42,.045,Tt-.08,Tt+2.1);for(const ye of[-1,1])Vt(h,gt+N*(ye*.33)+K*.15,Wt+H*(ye*.33)+ft*.15,N,H,.62,.036,Tt-.02,Tt+2.04);Vt(e,gt+K*.165,Wt+ft*.165,N,H,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ot=[gt-N*Ct+K*.14,Wt-H*Ct+ft*.14],he=[gt+N*Ct+K*.14,Wt+H*Ct+ft*.14],Et=[he[0]+K*jt,he[1]+ft*jt],re=[Ot[0]+K*jt,Ot[1]+ft*jt];$o(u,[Xe(Ot[0],Tt+2.38,Ot[1]),Xe(he[0],Tt+2.38,he[1]),Xe(Et[0],Tt+2.04,Et[1]),Xe(re[0],Tt+2.04,re[1])],.055),S0(u,re,Et,.035,Tt+1.88,Tt+2.04),Xt(s,e0(re[0],Tt+2,re[1]),e0(Et[0],Tt+2,Et[1]),.018,.018,6);for(const[ye,Qt]of[[Ot,re],[he,Et]])Xt(s,e0(ye[0],Tt+2.06,ye[1]),e0(Qt[0],Tt+2,Qt[1]),.014,.014,6),Xt(s,e0(ye[0],Tt+1.72,ye[1]),e0(Qt[0],Tt+2,Qt[1]),.012,.012,6)}else E===1&&(Vt(s,gt+K*.132,Wt+ft*.132,N,H,1.08,.05,Tt-.08,Tt+1.92),Vt(c,gt+K*.15,Wt+ft*.15,N,H,.98,.04,Tt-.02,Tt+1.88))}}{const g=O1.gardenWall,p=g.points;for(let l=0;l+1<p.length;l++){const i=p[l],f=p[l+1],w=At(i[0],i[1]),d=At(f[0],f[1]);S0(e,i,f,g.thickness,w-.45,w+g.height,d-.45,d+g.height,Math.min(w,d)),U0(e,i,f,g.thickness+.06,w+g.height,d+g.height,.07),zo(n,i,f,g.thickness,w-.45,w+g.height,d-.45,d+g.height)}for(const l of[p[0],p[p.length-1]]){const i=At(l[0],l[1]);Vt(e,l[0],l[1],1,0,.34,.34,i-.45,i+g.height+.12,i),Vt(r,l[0],l[1],1,0,.4,.4,i+g.height+.12,i+g.height+.18)}}}function Lp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),c=o(t.base.ironBlack),u=o(t.base.painted);{const p=Pn.eastTerrace,l=p.ring,i=[l[2],l[1],l[0]];for(let q=0;q+1<i.length;q++){const W=i[q],C=i[q+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(F/5));for(let B=0;B<V;B++){const N=[kt(W[0],C[0],B/V),kt(W[1],C[1],B/V)],H=[kt(W[0],C[0],(B+1)/V),kt(W[1],C[1],(B+1)/V)],K=At(N[0],N[1]),ft=At(H[0],H[1]);S0(e,N,H,p.wallThickness,K-.35,K+p.wallHeight,ft-.35,ft+p.wallHeight,Math.min(K,ft)),U0(r,N,H,p.wallThickness+.08,K+p.wallHeight,ft+p.wallHeight,.07),zo(n,N,H,p.wallThickness,K-.35,K+p.wallHeight,ft-.35,ft+p.wallHeight)}}const f=Xs(l);ts(s,s,l,f-.3,f+.14);const w=dl.buildings.find(q=>q.id==="6465801UF1366N_part3"),d=l[3],v=l[4],M=(At(d[0],d[1])+At(v[0],v[1]))*.5+3.6;if(w){const q=Xs(w.ring);ts(e,e,w.ring,q-.35,M,[],q),Ta(n,w.ring,q-.35,M,.14)}const A=v[0]-d[0],k=v[1]-d[1],S=Math.hypot(A,k),m=A/S,x=k/S,z=-x,P=m,_=1.8,j=.2,I=[d[0]-m*.2,d[1]-x*.2],G=[v[0]+m*.2,v[1]+x*.2],E=[G[0]+z*_,G[1]+P*_],T=[I[0]+z*_,I[1]+P*_];$o(n,[Xe(I[0],M,I[1]),Xe(T[0],M,T[1]),Xe(E[0],M,E[1]),Xe(G[0],M,G[1])],j);const R=M-j;for(let q=.9;q<=S-.5;q+=2.6){const W=[d[0]+m*q-z*.08,d[1]+x*q-P*.08],C=[d[0]+m*q+z*(_-.14),d[1]+x*q+P*(_-.14)];S0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const g=Us(34.65,-2.78);{const p=Di.points,l=[p[0],p[1],g],i=Di.thickness,f=(w,d,v,y,M,A,k)=>{const S=At(w[0],w[1])+.12,m=w[0]+y*(i*.5),x=w[1]+M*(i*.5);Vt(c,m+y*.012,x+M*.012,d,v,A+.08,.03,S-.04,S+k+.04),Vt(e,m+y*.04,x+M*.04,d,v,A+.22,.075,S+k+.03,S+k+.13);for(const z of[-1,1]){Vt(e,m+d*(z*(A*.5+.065))+y*.038,x+v*(z*(A*.5+.065))+M*.038,d,v,.09,.07,S-.04,S+k+.06);const P=m+d*(z*A*.25)+y*.025,_=x+v*(z*A*.25)+M*.025;Vt(u,P,_,d,v,A*.47,.035,S,S+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(c,P+y*.018,_+M*.018,d,v,A*.34,.012,S+j,S+I),Vt(u,P+y*.022,_+M*.022,d,v,A*.3,.014,S+j+.025,S+I-.025)}Vt(c,m+y*.044,x+M*.044,d,v,.018,.012,S,S+k)};for(let w=0;w+1<l.length;w++){const d=l[w],v=l[w+1],y=v[0]-d[0],M=v[1]-d[1],A=Math.hypot(y,M),k=y/A,S=M/A,m=S,x=-k,z=Math.max(2,Math.round(A/4.2));for(let P=0;P<z;P++){const _=[kt(d[0],v[0],P/z),kt(d[1],v[1],P/z)],j=[kt(d[0],v[0],(P+1)/z),kt(d[1],v[1],(P+1)/z)],I=At((_[0]+j[0])*.5,(_[1]+j[1])*.5),G=w===1&&P===z-1?2.38:w===1?2.22:2.12,E=I+G,T=Math.min(At(_[0],_[1]),At(j[0],j[1]));S0(e,_,j,i,T-.45,E,T-.45,E,T),U0(e,_,j,i+.08,E,E,.08),zo(n,_,j,i,T-.45,E);const R=At(_[0],_[1]);Vt(e,_[0]+m*.09,_[1]+x*.09,k,S,.38,i+.2,R-.45,E+.1,R),Vt(e,_[0]+m*.09,_[1]+x*.09,k,S,.44,i+.26,E+.1,E+.16)}if(w===l.length-2){const P=At(v[0],v[1]),_=2.46;Vt(e,v[0]+m*.08,v[1]+x*.08,k,S,.46,i+.24,P-.45,P+_,P),Vt(e,v[0]+m*.08,v[1]+x*.08,k,S,.52,i+.3,P+_,P+_+.08,P);const j=[v[0]-m*4.2,v[1]-x*4.2],I=At(j[0],j[1]);S0(e,v,j,.28,P-.45,P+2.25,I-.45,I+2.25,Math.min(P,I)),U0(e,v,j,.34,P+2.25,I+2.25,.07),zo(n,v,j,.28,P-.45,P+2.25,I-.45,I+2.25)}w===1&&(f([kt(d[0],v[0],.72),kt(d[1],v[1],.72)],k,S,m,x,1.62,1.98),f([kt(d[0],v[0],.28),kt(d[1],v[1],.28)],k,S,m,x,1.5,1.88))}}{const p=Us(35.65,-2.92),l=[g,p,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let w=0;w+1<l.length;w++){const d=l[w],v=l[w+1],y=At(d[0],d[1]),M=At(v[0],v[1]),A=Math.min(y,M);S0(a,d,v,.34,y-.4,y+i,M-.4,M+i,A),U0(s,d,v,.4,y+i,M+i,.06);const k=Math.hypot(v[0]-d[0],v[1]-d[1]),S=y+i+.06+f,m=M+i+.06+f,x=y+i+.14,z=M+i+.14;Xt(h,e0(d[0],S,d[1]),e0(v[0],m,v[1]),.022,.022,6),Xt(h,e0(d[0],x,d[1]),e0(v[0],z,v[1]),.018,.018,6);const P=Math.max(1,Math.round(k/2.2));for(let j=0;j<=P;j++){const I=j/P,G=kt(d[0],v[0],I),E=kt(d[1],v[1],I),T=kt(y+i+.04,M+i+.04,I),R=kt(S+.04,m+.04,I);Vt(h,G,E,1,0,.055,.055,T,R)}const _=Math.max(2,Math.floor(k/.15));for(let j=1;j<_;j++){const I=j/_,G=kt(d[0],v[0],I),E=kt(d[1],v[1],I),T=kt(x,z,I),R=kt(S,m,I);Xt(h,e0(G,T,E),e0(G,R,E),.01,.01,4)}}}}function Rp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),c=o(t.base.glass),u=o(t.base.timberDark),g=o(t.base.timber),p=o(t.azulejo),l=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),w=o(t.base.lawn),d=dl.buildings;for(const v of d){if(!v.floors||v.floors<=0||!v.ring||v.ring.length<3||Mp.has(v.id)||kp.has(v.id))continue;const y=Ws(v.ring);if(y.length<3||Math.abs(Uo(y))<1)continue;const[M,A,k,S]=hl(y),[m,x]=qa(y),z=m>=-118&&k>=-118,P=m>=-136&&x<=-25;if(!z&&!P||M>44||S<-85||A>106)continue;const _=Xs(y),j=At(m,x),I=v.floors>=5,G=v.id==="6364501UF1366S_part5",E=v.id==="6365201UF1366N_part2",T=v.id==="6265501UF1366N_part4",R=v.id==="6265501UF1366N_part5",q=I?yo(v.floors,5,11)*3.05:T?3.45:v.floors===1?3.25:6.15,W=j+q,C=G||T||R,F=T||R||G||E||I,V=F?e:n;if(ts(V,I?a:C?V:r,y,_-.45,W,v.holes??[],_),F&&Ta(n,y,_-.45,W,.14),I){const B=Vs(y,!0);for(let N=0;N<B.length;N++){const H=B[N],K=B[(N+1)%B.length];S0(e,H,K,.34,W-.05,W+.7),U0(e,H,K,.4,W+.7,W+.7,.07);const ft=K[0]-H[0],gt=K[1]-H[1],Wt=Math.hypot(ft,gt);if(Wt<4.5)continue;const Tt=ft/Wt,Ct=gt/Wt,jt=gt/Wt,Ot=-ft/Wt,he=Math.min(v.floors,10),Et=1.25,re=Math.max(2,Math.floor((Wt-1.2)/3.8)),ye=(Wt-1.2)/re;for(let Qt=1;Qt<he;Qt++){const Ht=j+Qt*3.05;Vt(e,(H[0]+K[0])*.5+jt*(Et*.5),(H[1]+K[1])*.5+Ot*(Et*.5),Tt,Ct,Wt-.5,Et,Ht-.2,Ht+.04),Vt(a,(H[0]+K[0])*.5+jt*(Et*.5),(H[1]+K[1])*.5+Ot*(Et*.5),Tt,Ct,Wt-.65,Et-.08,Ht-.23,Ht-.195);const Ae=H[0]+Tt*.45+jt*(Et-.06),$t=H[1]+Ct*.45+Ot*(Et-.06),se=K[0]-Tt*.45+jt*(Et-.06),De=K[1]-Ct*.45+Ot*(Et-.06);Xt(f,e0(Ae,Ht+1.04,$t),e0(se,Ht+1.04,De),.022,.022,5),Xt(f,e0(Ae,Ht+.12,$t),e0(se,Ht+.12,De),.015,.015,5);const Fe=Math.max(4,Math.floor((Wt-.9)/.55));for(let Re=0;Re<=Fe;Re++){const Kt=Re/Fe,Ut=kt(Ae,se,Kt),st=kt($t,De,Kt);Xt(f,e0(Ut,Ht+.04,st),e0(Ut,Ht+1.04,st),.011,.011,4)}for(let Re=0;Re<=re;Re++){const Kt=.6+Re*ye;if(Vt(e,H[0]+Tt*Kt+jt*(Et*.48),H[1]+Ct*Kt+Ot*(Et*.48),Tt,Ct,.18,Et*.92,Ht+.04,Ht+2.86),Re<re){const Ut=.6+(Re+.5)*ye,st=H[0]+Tt*Ut,yt=H[1]+Ct*Ut,vt=ye*.72;Vt(a,st+jt*.016,yt+Ot*.016,Tt,Ct,ye-.2,.032,Ht+.04,Ht+2.8),Vt(l,st+jt*.03,yt+Ot*.03,Tt,Ct,vt,.036,Ht+.06,Ht+2.26),Vt(c,st+jt*.052,yt+Ot*.052,Tt,Ct,vt-.08,.024,Ht+.1,Ht+2.22),Vt(u,st+jt*.066,yt+Ot*.066,Tt,Ct,vt+.04,.045,Ht+2.2,Ht+2.27);for(const _t of[-.5,0,.5])Vt(u,st+Tt*(_t*vt)+jt*.066,yt+Ct*(_t*vt)+Ot*.066,Tt,Ct,.05,.045,Ht+.08,Ht+2.22)}}}}}else{const B=Vs(y,!0);if(C)for(let N=0;N<B.length;N++){const H=B[N],K=B[(N+1)%B.length];S0(e,H,K,.28,W-.05,W+.34),U0(e,H,K,.34,W+.34,W+.34,.07)}else Pp(r,s,y,W,v.holes??[]);for(let N=0;N<B.length;N++){if(G&&(N===4||N===8||N===19)||E&&(N===0||N===6)||T||R)continue;const H=B[N],K=B[(N+1)%B.length],ft=K[0]-H[0],gt=K[1]-H[1],Wt=Math.hypot(ft,gt);if(Wt<3.6)continue;const Tt=(H[0]+K[0])*.5,Ct=(H[1]+K[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=ft/Wt,Ot=gt/Wt,he=gt/Wt,Et=-ft/Wt,re=At(Tt,Ct),ye=Math.min(3,Math.max(1,Math.floor((Wt-1.2)/3.4)));for(let Qt=0;Qt<ye;Qt++){const Ht=(Qt+.5)/ye,Ae=kt(H[0],K[0],Ht),$t=kt(H[1],K[1],Ht),se=At(Ae,$t);P2(t,o,Ae,$t,jt,Ot,he,Et,se+1.05,1.05,1.2,!0),v.floors>=2&&P2(t,o,Ae,$t,jt,Ot,he,Et,se+3.95,1.05,1.2,!0)}Wt>5&&N===0&&Ea(t.base.timberDark,t.base.ceramicWhite,o,H[0]+jt*.75,H[1]+Ot*.75,jt,Ot,he,Et,re+1.55,.24,.18,.025)}if(T){const N=B[0],H=B[1],K=H[0]-N[0],ft=H[1]-N[1],gt=Math.hypot(K,ft)||1,Wt=K/gt,Tt=ft/gt,Ct=ft/gt,jt=-K/gt;{const Ot=kt(N[0],H[0],.84),he=kt(N[1],H[1],.84),Et=At(Ot,he),re=1.02,ye=2.08;Vt(l,Ot+Ct*.02,he+jt*.02,Wt,Tt,re+.08,.04,Et-.05,Et+ye+.04),Vt(g,Ot+Ct*.036,he+jt*.036,Wt,Tt,re,.04,Et,Et+ye);for(const Qt of[-.46,0,.46])Vt(u,Ot+Wt*(Qt*re)+Ct*.056,he+Tt*(Qt*re)+jt*.056,Wt,Tt,.045,.018,Et+.02,Et+ye-.02);Vt(f,Ot-Wt*.36+Ct*.068,he-Tt*.36+jt*.068,Wt,Tt,.03,.035,Et+.98,Et+1.12),Ea(t.base.ironBlack,t.base.ceramicWhite,o,Ot-Wt*.72,he-Tt*.72,Wt,Tt,Ct,jt,Et+1.56,.22,.16,.02),Vt(l,Ot-Wt*.72+Ct*.08,he-Tt*.72+jt*.08,Wt,Tt,.14,.14,Et+1.78,Et+2.04)}{const Ot=kt(N[0],H[0],.48),he=kt(N[1],H[1],.48);Ja(t,o,Ot,he,Wt,Tt,Ct,jt,At(Ot,he)+1.02,1.56,1.16,.16);const Et=kt(N[0],H[0],.16),re=kt(N[1],H[1],.16);Ja(t,o,Et,re,Wt,Tt,Ct,jt,At(Et,re)+1.04,.9,1.08,.24)}{const Ot=kt(N[0],H[0],.52)-Ct*1.4,he=kt(N[1],H[1],.52)-jt*1.4,Et=2.45;Vt(e,Ot,he,Wt,Tt,3.6,3.2,W-.1,W+Et,j),Vt(n,Ot,he,Wt,Tt,3.3,2.9,W-.1,W+Et-.08,j),Vt(e,Ot,he,Wt,Tt,3.74,3.34,W+Et,W+Et+.07,j),Ja(t,o,Ot+Ct*1.6,he+jt*1.6,Wt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if(B.length>=8){const Ot=B[7],he=B[0],Et=he[0]-Ot[0],re=he[1]-Ot[1],ye=Math.hypot(Et,re)||1,Qt=Et/ye,Ht=re/ye,Ae=re/ye,$t=-Et/ye,se=(Ot[0]+he[0])*.5,De=(Ot[1]+he[1])*.5;Ja(t,o,se,De,Qt,Ht,Ae,$t,At(se,De)+1.05,1.15,1.12,.22)}}if(R)for(let N=0;N<B.length;N++){const H=B[N],K=B[(N+1)%B.length],ft=K[0]-H[0],gt=K[1]-H[1],Wt=Math.hypot(ft,gt);if(Wt<3)continue;const Tt=ft/Wt,Ct=gt/Wt,jt=gt/Wt,Ot=-ft/Wt;if(jt<.25&&Ot>-.25)continue;const he=(H[0]+K[0])*.5,Et=(H[1]+K[1])*.5,re=At(he,Et);Ja(t,o,he,Et,Tt,Ct,jt,Ot,re+3.85,1.05,1.18,.24)}if(E){const N=Aa.southGableWall,[H,K]=N.wallStart,[ft,gt]=N.wallEnd,Wt=ft-H,Tt=gt-K,Ct=Math.hypot(Wt,Tt)||1,jt=Wt/Ct,Ot=Tt/Ct,he=Tt/Ct,Et=-Wt/Ct,re=-he,ye=-Et,Qt=o(t.base.painted),Ht=N.window,Ae=kt(H,ft,Ht.t),$t=kt(K,gt,Ht.t),se=At(Ae,$t),De=Ht.width*.5,Fe=se+Ht.sillHeight,Re=se+Ht.springHeight,Kt=Ht.archTopHeight-Ht.springHeight,Ut=10;for(let vt=0;vt<Ut;vt++){const _t=-De+Ht.width*vt/Ut,Nt=-De+Ht.width*(vt+1)/Ut,Rt=(_t+Nt)*.5,Ft=Nt-_t+.004,ae=Rt/De,Jt=Re+Kt*Math.sqrt(Math.max(0,1-ae*ae));Vt(c,Ae+jt*Rt+he*.015,$t+Ot*Rt+Et*.015,jt,Ot,Ft,.03,Fe+.01,Jt);const ce=De+.07,oe=Rt/ce,we=Re+(Kt+.08)*Math.sqrt(Math.max(0,1-oe*oe));Vt(e,Ae+jt*Rt+he*.025,$t+Ot*Rt+Et*.025,jt,Ot,Ft+.012,.05,Jt,we)}Vt(e,Ae+he*.045,$t+Et*.045,jt,Ot,Ht.width+.14,.09,Fe-.05,Fe+.01);const st=Ht.grilleDepth,yt=Re+.04;for(let vt=0;vt<Ht.verticalBars;vt++){const _t=kt(-De,De,vt/(Ht.verticalBars-1)),Nt=Ae+jt*_t+he*st,Rt=$t+Ot*_t+Et*st;Xt(l,e0(Nt,Fe+.01,Rt),e0(Nt,yt,Rt),.01,.01,6)}for(let vt=0;vt<Ht.horizontalBars;vt++){const _t=kt(Fe+.06,yt-.06,vt/(Ht.horizontalBars-1));Xt(l,e0(Ae-jt*(De+.015)+he*st,_t,$t-Ot*(De+.015)+Et*st),e0(Ae+jt*(De+.015)+he*st,_t,$t+Ot*(De+.015)+Et*st),.011,.011,6)}for(const vt of[-1,1])for(const _t of[Fe+.12,yt-.1]){const Nt=Ae+jt*(vt*De),Rt=$t+Ot*(vt*De);Xt(l,e0(Nt,_t,Rt),e0(Nt+he*st,_t,Rt+Et*st),.009,.009,5)}{const vt=kt(H,ft,.91),_t=kt(K,gt,.91),Nt=At(vt,_t),Rt=Nt+.44,Ft=Nt+1.04;Vt(Qt,vt+he*.011,_t+Et*.011,jt,Ot,.44,.022,Rt-.01,Ft+.01),Vt(l,vt+he*.014,_t+Et*.014,jt,Ot,.38,.024,Rt+.025,Ft-.025),Vt(Qt,vt+he*.018,_t+Et*.018,jt,Ot,.35,.028,Rt+.038,Ft-.038),Vt(f,vt-jt*.12+he*.033,_t-Ot*.12+Et*.033,jt,Ot,.03,.01,(Rt+Ft)*.5-.028,(Rt+Ft)*.5+.028)}{const vt=N.downpipe,_t=kt(H,ft,vt.t)+he*vt.offsetFromWall,Nt=kt(K,gt,vt.t)+Et*vt.offsetFromWall,Rt=At(_t,Nt);Xt(Qt,e0(_t,Rt+vt.bottomHeight,Nt),e0(_t,Rt+vt.topHeight,Nt),vt.radius,vt.radius,10),Xt(Qt,e0(_t,Rt+vt.topHeight-.1,Nt),e0(_t,Rt+vt.topHeight+.02,Nt),vt.radius*1.15,vt.radius*1.55,10);for(const Ft of[.14,.52,.88]){const ae=Rt+kt(vt.bottomHeight,vt.topHeight,Ft);Xt(Qt,e0(_t,ae-.015,Nt),e0(_t,ae+.015,Nt),vt.radius*1.18,vt.radius*1.18,10)}}for(let _t=0;_t<6;_t++){const Nt=[kt(H,ft,_t/6)+he*.015,kt(K,gt,_t/6)+Et*.015],Rt=[kt(H,ft,(_t+1)/6)+he*.015,kt(K,gt,(_t+1)/6)+Et*.015],Ft=At(Nt[0],Nt[1]),ae=At(Rt[0],Rt[1]);S0(h,Nt,Rt,.03,Ft-.06,Ft+.14,ae-.06,ae+.14,Math.min(Ft,ae))}{const vt=[H+re*.14,K+ye*.14],_t=[ft+re*.14,gt+ye*.14];U0(e,vt,_t,.34,W+.06,W+.06,.14);const Nt=Math.floor((Ct-.6)/.22);for(let Rt=0;Rt<=Nt;Rt++){const Ft=.04+.92*(Rt/Math.max(1,Nt)),ae=kt(H,ft,Ft),Jt=kt(K,gt,Ft);Xt(s,e0(ae+re*.24,W+.14,Jt+ye*.24),e0(ae+re*.95,W+.34,Jt+ye*.95),.085,.08,6)}}{const vt=kt(H,ft,.56)+re*1.15,_t=kt(K,gt,.56)+ye*1.15,Nt=W-.05,Rt=W+1.08;Vt(e,vt,_t,jt,Ot,1.18,.64,Nt,Rt,j),Vt(n,vt,_t,jt,Ot,.9,.36,Nt,Rt-.08,j),Vt(e,vt,_t,jt,Ot,1.24,.7,Rt-.08,Rt+.04,j);const Ft=Rt+.04,ae=Ft+.36,Jt=.44,ce=.52;Vt(l,vt,_t,jt,Ot,Jt*.62,ce*.78,Ft,Ft+.22);const oe=6;for(let we=0;we<oe;we++){const de=we/oe,Ue=(we+1)/oe,xe=(de+Ue)*.5,te=Jt*(1-xe*.85),We=kt(Ft,ae,de),o0=kt(Ft,ae,Ue)+.015;for(const Je of[-1,1]){const v0=Je*(te*.5);Vt(s,vt+jt*v0,_t+Ot*v0,jt,Ot,.075,ce,We,o0)}}Xt(s,e0(vt-re*(ce*.52),ae+.02,_t-ye*(ce*.52)),e0(vt+re*(ce*.52),ae+.02,_t+ye*(ce*.52)),.055,.055,6)}{const vt=k0(136.15,-1.9),_t=k0(139.55,-1.9),Nt=k0(136.15,-4.1),Rt=k0(139.55,-4.1),Ft=.44,ae=At(vt[0],vt[1]),Jt=At(_t[0],_t[1]),ce=At(Nt[0],Nt[1]);S0(e,vt,_t,.28,ae-.35,ae+Ft,Jt-.35,Jt+Ft,Math.min(ae,Jt)),U0(e,vt,_t,.34,ae+Ft,Jt+Ft,.055),zo(n,vt,_t,.28,ae-.35,ae+Ft,Jt-.35,Jt+Ft),S0(e,vt,Nt,.28,ae-.35,ae+Ft,ce-.35,ce+Ft,Math.min(ae,ce)),U0(e,vt,Nt,.34,ae+Ft,ce+Ft,.055),zo(n,vt,Nt,.28,ae-.35,ae+Ft,ce-.35,ce+Ft);const oe=Math.min(ae,Jt,ce)+Ft-.04;ts(w,w,[vt,_t,Rt,Nt],oe-.35,oe);const[we,de]=Aa.junctionLantern.at,Ue=At(we,de);Vt(e,we,de,jt,Ot,.54,.54,Ue-.3,Ue+Ft+.02,Ue),Vt(i,we,de,jt,Ot,.28,.28,Ue+Ft+.01,Ue+Ft+.06);for(const xe of[-.1,.1])for(const te of[-.1,.1]){const We=we+jt*xe-Ot*te,o0=de+Ot*xe+jt*te;Xt(f,e0(We,Ue+Ft+.05,o0),e0(We,Ue+Ft+.085,o0),.013,.013,6)}}}}}{const v=[-62.95,53.61],y=[-49.77,45.71],M=y[0]-v[0],A=y[1]-v[1],k=Math.hypot(M,A),S=M/k,m=A/k,x=m,z=-S,P=kt(v[0],y[0],.72),_=kt(v[1],y[1],.72),j=At(P,_),I=2.6,G=.55,E=j+2.05,T=.98;for(const Et of[-1,1]){const re=P+S*(Et*(T+.24))+x*(G*.5),ye=_+m*(Et*(T+.24))+z*(G*.5);Vt(e,re,ye,S,m,.48,G,j-.3,j+3.2,j)}const R=10;for(let Et=0;Et<R;Et++){const re=kt(-T,T,Et/R),ye=kt(-T,T,(Et+1)/R),Qt=(re+ye)*.5,Ht=E+Math.sqrt(Math.max(0,T*T-Qt*Qt));Vt(e,P+S*Qt+x*(G*.5),_+m*Qt+z*(G*.5),S,m,ye-re+.02,G,Ht,j+3.2,j)}Vt(e,P+x*(G*.52),_+z*(G*.52),S,m,I+.14,G+.1,j+3.18,j+3.3,j),Vt(c,P+x*.06,_+z*.06,S,m,1.72,.05,j+.04,j+2.38),Vt(u,P+x*.09,_+z*.09,S,m,.07,.06,j+.04,j+2.38),Vt(u,P+x*.09,_+z*.09,S,m,1.8,.06,j+2.36,j+2.44);for(const Et of[-1,1])Vt(u,P+S*(Et*.88)+x*.09,_+m*(Et*.88)+z*.09,S,m,.07,.06,j+.04,j+2.38);const q=kt(v[0],y[0],.48),W=kt(v[1],y[1],.48),C=At(q,W);ea(t,o,"oficinas-board",q,W,x,z,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Et,re,ye,Qt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ht=kt(v[0],y[0],Et),Ae=kt(v[1],y[1],Et),$t=At(Ht,Ae);Vt(c,Ht+x*.03,Ae+z*.03,S,m,re-.14,.04,$t+ye+.06,$t+Qt-.06),Vt(u,Ht+x*.05,Ae+z*.05,S,m,re,.06,$t+Qt-.08,$t+Qt),Vt(u,Ht+x*.05,Ae+z*.05,S,m,re,.06,$t+ye,$t+ye+.08);for(const se of[-1,1])Vt(u,Ht+S*(se*(re*.5-.04))+x*.05,Ae+m*(se*(re*.5-.04))+z*.05,S,m,.08,.06,$t+ye,$t+Qt);Vt(e,Ht+x*.16,Ae+z*.16,S,m,re+.36,.26,$t+Qt+.04,$t+Qt+.16,$t)}const F=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-F[0],N=V[1]-F[1],H=Math.hypot(B,N),K=B/H,ft=N/H,gt=ft,Wt=-K,Tt=kt(F[0],V[0],.5),Ct=kt(F[1],V[1],.5),jt=At(Tt,Ct);Vt(c,Tt+gt*.04,Ct+Wt*.04,K,ft,1.45,.05,jt+.05,jt+2.25),Vt(u,Tt+gt*.06,Ct+Wt*.06,K,ft,1.55,.06,jt+2.22,jt+2.3),Vt(u,Tt+gt*.06,Ct+Wt*.06,K,ft,.07,.06,jt+.05,jt+2.25),ea(t,o,"comunidad",Tt,Ct,gt,Wt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ot=-47.6,he=35.8;Ip(t,o,Ot,he,-.45,-.89,At(Ot,he)+.04)}{const v=mn.frame.origin,y=mn.frame.toward,M=a0(v,[y[0]-v[0],y[1]-v[1]]),A=(I,G)=>pt(M,I,-G),k=M.ax,S=M.az,m=.62,x=1.05,z=mn.wall.thickness,P=mn.wall.pierWidth,_=(I,G)=>{const[E,T]=A(I,G),R=At(E,T);Vt(n,E,T,k,S,P,P,R-.28,R+x,R),Vt(n,E,T,k,S,P+.06,P+.06,R+x,R+x+.05)},j=(I,G,E,T,R,q)=>{const W=A(I,G),C=A(E,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=At(W[0],W[1]),V=At(C[0],C[1]);S0(n,W,C,q,F-.28,F+R,V-.28,V+R,Math.min(F,V)),U0(n,W,C,q+.05,F+R,V+R,.05)};for(const I of mn.patios){const G=I.kind==="verge",E=G?mn.wall.vergeHeight:m,T=G?mn.wall.vergeThickness:z,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[q,W]=R;q-I.s0>.35&&j(I.s0,I.oFront,q-P*.4,I.oFront,E,T),I.s1-W>.35&&j(W+P*.4,I.oFront,I.s1,I.oFront,E,T),_(q,I.oFront),_(W,I.oFront);const C=A(q+P*.45,I.oFront),F=A(W-P*.45,I.oFront),V=Math.min(At(C[0],C[1]),At(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){S0(u,C,F,.045,V+.22,V+.29),S0(u,C,F,.045,V+.78,V+.85);const N=7;for(let H=0;H<N;H++){const K=(H+.5)/N,ft=kt(C[0],F[0],K),gt=kt(C[1],F[1],K);Vt(g,ft,gt,k,S,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,E,T);if(G||(_(I.s0,I.oFront),_(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,m+.25,z),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,m+.25,z),I.bench&&R){const q=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=A(q,I.oFront-.55),F=At(W,C);Vt(n,W,C,k,S,1.15,.42,F-.22,F+.46,F),Vt(p,W,C,k,S,1.18,.44,F+.46,F+.5)}}}}function Cp(t,o){const e=o(zp());Ep(t,o,e),Gp(t,o),Tp(t,o,e),jp(t,o,e),qp(t,o,e),Dp(t,o,e),Wp(t,o,e),Lp(t,o,e),Rp(t,o,e)}const sd=()=>Ne({key:"e1-clay",surface:hh+`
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
}`});function Dn(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function yc(t,o,e,n,r,s,a,h,c){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,h,c):t.quadUV(o,r,n,e,s,c,h,a)}function Sa(t,o,e,n,r,s,a,h,c,u){const g=Da(o,e,r);g[0]*u[0]+g[1]*u[1]+g[2]*u[2]>=0?t.quadUV(o,e,n,r,s,a,h,c):t.quadUV(o,r,n,e,s,c,h,a)}function K0(t,o,e,n){const[r,s,a,h]=o,u=(s[2]-r[2])*(h[0]-r[0])-(s[0]-r[0])*(h[2]-r[2])>=0?[r,s,a,h]:[r,h,a,s],g=Math.min(u[0][1],u[1][1],u[2][1],u[3][1]),p=n!==void 0?Math.min(n,g-.02):void 0;$o(t,u,Math.max(.02,e),p)}function Zi(t,o,e,n,r,s,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[c,u,g,p,l,i]=h>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],f=Da(c,u,g),w=t.vertex(c,f,p[0],p[1]),d=t.vertex(u,f,l[0],l[1]),v=t.vertex(g,f,i[0],i[1]);t.tri(w,d,v)}function Rr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],c=t[(a+t.length-1)%t.length],u=s(h),g=s(c);if(u!==g){const p=h[o]-c[o],l=Math.abs(p)>1e-12?(e-c[o])/p:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=c[i]+l*(h[i]-c[i]),r.push(f)}u&&r.push(h)}return r}function Eo(t,o,e,n,r=[],s=(a,h)=>[a,h]){const a=w=>w.length>1&&w[0][0]===w[w.length-1][0]&&w[0][1]===w[w.length-1][1]?w.slice(0,-1):[...w],h=a(o);if(h.length<3)return;const c=r.map(a).filter(w=>w.length>=3),u=[...h,...c.flat()],g=ca.triangulateShape(h.map(([w,d])=>new L0(w,d)),c.map(w=>w.map(([d,v])=>new L0(d,v)))),[p,l]=hl(h),i=Math.floor(p/e)*e,f=Math.floor(l/e)*e;for(const[w,d,v]of g){const y=[u[w],u[d],u[v]],M=Math.min(y[0][0],y[1][0],y[2][0]),A=Math.max(y[0][0],y[1][0],y[2][0]),k=Math.min(y[0][1],y[1][1],y[2][1]),S=Math.max(y[0][1],y[1][1],y[2][1]),m=Math.floor((M-i)/e),x=Math.floor((A-i)/e),z=Math.floor((k-f)/e),P=Math.floor((S-f)/e);for(let _=m;_<=x;_++){const j=i+_*e,I=j+e;let G=Rr(y,0,j,!0);if(G=Rr(G,0,I,!1),!(G.length<3))for(let E=z;E<=P;E++){const T=f+E*e,R=T+e;let q=Rr(G,1,T,!0);if(q=Rr(q,1,R,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const V=q[F],B=q[F+1],N=[V[0],n(V[0],V[1]),V[1]],H=[B[0],n(B[0],B[1]),B[1]];Zi(t,W,N,H,C,s(V[0],V[1]),s(B[0],B[1]))}}}}}function To(t,o,e,n,r,s,a,h,c,u){const g=Math.max(1,Math.ceil(Math.abs(n-e)/a)),p=Math.max(1,Math.ceil(Math.abs(s-r)/h));for(let l=0;l<g;l++){const i=kt(e,n,l/g),f=kt(e,n,(l+1)/g);for(let w=0;w<p;w++){const d=kt(r,s,w/p),v=kt(r,s,(w+1)/p),[y,M]=pt(o,i,d),[A,k]=pt(o,i,v),[S,m]=pt(o,f,v),[x,z]=pt(o,f,d),P=[y,c(y,M),M],_=[A,c(A,k),k],j=[S,c(S,m),m],I=[x,c(x,z),z],G=u?u(i,d,y,M):[i,d],E=u?u(i,v,A,k):[i,v],T=u?u(f,v,S,m):[f,v],R=u?u(f,d,x,z):[f,d];yc(t,P,_,j,I,G,E,T,R)}}}function hr(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const h=t[a],c=t[(a+1)%t.length],u=Math.hypot(c[0]-h[0],c[1]-h[1]);if(u<1e-5)continue;const g=Math.max(1,Math.ceil(u/o));for(let p=0;p<g;p++){const l=p/g;n.push({p:[kt(h[0],c[0],l),kt(h[1],c[1],l)],s:s+u*l})}s+=u}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function Vc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],h=t[o?(r+1)%e:Math.min(e-1,r+1)];let c=a[0]-s[0],u=a[1]-s[1];const g=Math.hypot(c,u);g>1e-6&&(c/=g,u/=g);let p=h[0]-a[0],l=h[1]-a[1];const i=Math.hypot(p,l);i>1e-6&&(p/=i,l/=i);let f=g>1e-6&&i>1e-6?c+p:i>1e-6?p:c,w=g>1e-6&&i>1e-6?u+l:i>1e-6?l:u;const d=Math.hypot(f,w)||1;f/=d,w/=d;const v=-w,y=f;let M=1;if(g>1e-6&&i>1e-6){const A=-u,k=c,S=v*A+y*k;M=S>.35?yo(1/S,1,1.4):1.4}n.push({nx:v,nz:y,scale:M})}return n}function _2(t,o,e,n,r,s,a,h=0,c){const u=hr(o,r,!1);if(u.length<2)return;const g=Vc(u.map(i=>i.p),!1),p=[];for(let i=0;i<=s;i++)p.push(kt(-e,n,i/s));const l=u.map((i,f)=>{const w=g[f];return p.map(d=>{const v=i.p[0]+w.nx*d*w.scale,y=i.p[1]+w.nz*d*w.scale;return[v,a(v,y),y]})});for(let i=0;i+1<l.length;i++){const f=u[i].s,w=u[i+1].s;for(let d=0;d<s;d++){const v=p[d],y=p[d+1];yc(t,l[i][d],l[i][d+1],l[i+1][d+1],l[i+1][d],[f,v],[f,y],[w,y],[w,v])}if(h>0){const d=c??t,v=l[i][0],y=l[i+1][0],M=g[i],A=[-M.nx,0,-M.nz];Sa(d,[v[0],v[1]-h,v[2]],[y[0],y[1]-h,y[2]],y,v,[f,0],[w,0],[w,h],[f,h],A);const k=l[i][s],S=l[i+1][s],m=[M.nx,0,M.nz];Sa(d,[k[0],k[1]-h,k[2]],[S[0],S[1]-h,S[2]],S,k,[f,0],[w,0],[w,h],[f,h],m)}}}function nd(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:h})=>{const c=Math.max(h,a+.04);return[[r[0],a,r[1]],[r[0],c,r[1]],[s[0],c,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let h=0;h<4;h++){const c=(h+1)%4;t.quad(s[h],s[c],a[c],a[h])}}}function As(t,o,e,n,r,s,a,h=.85){const c=hr(o,h,a);if(c.length<(a?3:2))return;const u=c.map(i=>i.p),g=Vc(u,a),p=e*.5,l=u.map((i,f)=>{const w=g[f],d=w.nx*p*w.scale,v=w.nz*p*w.scale,y=[i[0]-d,i[1]-v],M=[i[0]+d,i[1]+v],A=s(y[0],y[1]),k=s(M[0],M[1]),S=Math.min(A,k)-r,m=Math.max(Math.max(A,k)+n,S+.04);return{left:y,right:M,base:S,top:m}});a?nd(t,l):La(t,l)}function G2(t,o,e,n,r,s){for(let a=0;a<s;a++){const h=a/s*Math.PI*2,c=(a+1)/s*Math.PI*2,u=Math.cos(h),g=Math.sin(h),p=Math.cos(c),l=Math.sin(c);for(let i=0;i+1<r.length;i++){const[f,w]=r[i],[d,v]=r[i+1];if(Math.hypot(d-f,v-w)<1e-5)continue;const y=[o+f*u,e+w,n+f*g],M=[o+d*u,e+v,n+d*g],A=[o+d*p,e+v,n+d*l],k=[o+f*p,e+w,n+f*l];if(f<1e-5&&d>1e-5){const S=Da(y,A,M),m=t.vertex(y,S,0,w),x=t.vertex(A,S,c*d,v),z=t.vertex(M,S,h*d,v);t.tri(m,x,z)}else if(d<1e-5&&f>1e-5){const S=Da(y,M,k),m=t.vertex(y,S,h*f,w),x=t.vertex(M,S,0,v),z=t.vertex(k,S,c*f,w);t.tri(m,x,z)}else t.quadUV(y,M,A,k,[h*f,w],[h*d,v],[c*d,v],[c*f,w])}}}function E2(t,o,e,n,r,s){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),c=t.vertexCount;for(let u=0;u<s;u++){const g=u/s*Math.PI*2,p=o+Math.cos(g)*r,l=n+Math.sin(g)*r;t.vertex([p,e,l],a,p,l)}for(let u=0;u<s;u++){const g=(u+1)%s;t.tri(h,c+g,c+u)}}function Ro(t){const o=sh.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function bi(t,o){const e=Uo(t)<0,n=Vc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Bs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Uo(s)<0,h=hr(s,e,!0),c=h.length;for(let u=0;u<c;u++){const g=h[u].p,p=h[(u+1)%c].p,l=p[0]-g[0],i=p[1]-g[1],f=Math.hypot(l,i);if(f<1e-5)continue;const w=a?1:-1,d=[-i/f*w,0,l/f*w],v=n(g[0],g[1]),y=n(p[0],p[1]),M=h[u].s,A=u+1<c?h[u+1].s:M+f;Sa(t,[g[0],v-r,g[1]],[p[0],y-r,p[1]],[p[0],y,p[1]],[g[0],v,g[1]],[M,0],[A,0],[A,r],[M,r],d)}}function Np(t,o,e){if($0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],h=e[(s+1)%r];n=Math.min(n,na(t,o,a[0],a[1],h[0],h[1]))}return n}function Fp(t){const[o,e]=kn(t,0),n=aa.cx,r=aa.cz;for(let s=0;s+1<Qn.length;s++){const[a,h]=Qn[s],[c,u]=Qn[s+1],g=c-a,p=u-h,l=n*p-r*g;if(Math.abs(l)<1e-9)continue;const i=((a-o)*p-(h-e)*g)/l,f=((a-o)*r-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function Vp(t,o,e){const n=sd(),r=rr.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?rr:gn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),c=o(t.concrete),u=o(t.base.lawn),g=M=>M<=134.58?-.95:M<=135.8?kt(-.95,-2.18,Qs(134.58,135.8,M)):M<=140.1?-2.18:kt(-2.18,-2.02,Qs(140.1,140.5,M)),p=M=>M<=134?.95:M<=135.8?kt(.95,2.02,Qs(134,135.8,M)):M<=140.1?2.02:kt(2.02,1.9,Qs(140.1,140.5,M)),l=M=>kt(0,.006,Qs(123,124.2,M)),i=(M,A,k=0)=>{const[S,m]=k0(M,A);return[S,At(S,m)+k,m]},f=[],w=(M,A,k)=>{const S=Math.max(1,Math.ceil((A-M)/k));for(let m=0;m<S;m++)f.push(kt(M,A,m/S))};w(123,134,.5),w(134,134.58,.3),w(134.58,135.8,.3),w(135.8,140.1,.45),w(140.1,140.5,.25),f.push(140.5);for(let M=0;M+1<f.length;M++){const A=f[M],k=f[M+1],S=g(A),m=p(A),x=g(k),z=p(k),P=l(A),_=l(k),j=[S,S*.5,0,m*.5,m],I=[x,x*.5,0,z*.5,z];for(let q=0;q<4;q++)Dn(s,i(A,j[q],P),i(A,j[q+1],P),i(k,I[q+1],_),i(k,I[q],_));const G=i(A,S,P),E=i(k,x,_),T=i(A,m,P),R=i(k,z,_);s.quad([E[0],E[1]-.45,E[2]],[G[0],G[1]-.45,G[2]],G,E),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const A=l(140.5),k=i(140.5,g(140.5),A),S=i(140.5,p(140.5),A);s.quad([S[0],S[1]-.45,S[2]],[k[0],k[1]-.45,k[2]],k,S)}const d=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const M of d)for(let A=0;A<M.segs;A++){const k=kt(M.o0,M.o1,A/M.segs),S=kt(M.o0,M.o1,(A+1)/M.segs);K0(a,[i(M.s0,k,.011),i(M.s0,S,.011),i(M.s1,S,.011),i(M.s1,k,.011)],.04)}const v=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const M of v){const A=M.ls*.5,k=M.lo*.5;K0(h,[i(M.s-A,M.o-k,.012),i(M.s-A,M.o+k,.012),i(M.s+A,M.o+k,.012),i(M.s+A,M.o-k,.012)],.03);const S=A-.035,m=k-.035,x=M.kind==="concrete"?c:h,z=M.kind==="concrete"?.015:.014;K0(x,[i(M.s-S,M.o-m,z),i(M.s-S,M.o+m,z),i(M.s+S,M.o+m,z),i(M.s+S,M.o-m,z)],.025)}const y=(M,A,k,S,m,x)=>{for(let z=0;z<m;z++){const P=kt(M,A,z/m),_=kt(M,A,(z+1)/m);for(let j=0;j<x;j++){const I=kt(k,S,j/x),G=kt(k,S,(j+1)/x);Dn(u,i(P,I,.004),i(P,G,.004),i(_,G,.004),i(_,I,.004))}}};y(123,125.95,-4.85,-.95,4,4),y(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),c=o(t.base.lawn),u=o(t.plaster);_2(s,Qn,.95,.95,1,2,(y,M)=>At(y,M)+.003,.45,u);for(const y of z3.flights){if(y.id==="picasso-path-cervantes-steps")continue;const M=y.foot,A=y.toward,k=a0(M,[A[0]-M[0],A[1]-M[1]]),S=0,m=y.risers,[x,z]=pt(k,S,0),[P,_]=pt(k,y.end,0),j=At(x,z),I=At(P,_),G=Math.max(.05,I-j),E=Math.min(j,I)-.25,T=-.95,R=y.across[1],q=(N,H,K)=>{const[ft,gt]=pt(k,N,H);return[ft,K,gt]};if(m[0]>S+.02){const N=j+.006;K0(s,[q(S,T,N),q(S,R,N),q(m[0],R,N),q(m[0],T,N)],.032,N-.032),K0(a,[q(S,T,N-.032),q(S,R,N-.032),q(m[0],R,N-.032),q(m[0],T,N-.032)],.1,E)}m.forEach((N,H)=>{const K=H+1<m.length?m[H+1]:y.end,[ft,gt]=pt(k,K,(T+R)*.5),Wt=j+G*(H+1)/m.length+.008,Tt=H+1===m.length?I+.008:Math.max(Wt,At(ft,gt)+.008),Ct=Tt-.032;K0(a,[q(N,T,Ct),q(N,R,Ct),q(K,R,Ct),q(K,T,Ct)],.1,E);const jt=Math.min(N+.085,K);K0(h,[q(N,T,Tt),q(N,R,Tt),q(jt,R,Tt),q(jt,T,Tt)],.032,Ct),K>jt+.005&&K0(s,[q(jt,T,Tt),q(jt,R,Tt),q(K,R,Tt),q(K,T,Tt)],.032,Ct)});const W=R,C=.95,F=8,V=Math.max(.1,y.end-S),B=N=>{const H=yo((N-S)/V,0,1),[K,ft]=pt(k,N,(W+C)*.5),gt=kt(j,I,H);return H<=.001||H>=.999?gt+.006:Math.max(gt,At(K,ft))+.008};for(let N=0;N<F;N++){const H=kt(S,y.end,N/F),K=kt(S,y.end,(N+1)/F),ft=B(H),gt=B(K);K0(s,[q(H,W,ft),q(H,C,ft),q(K,C,gt),q(K,W,gt)],.038),K0(a,[q(H,W,ft-.038),q(H,C,ft-.038),q(K,C,gt-.038),q(K,W,gt-.038)],.1,E)}}const{offset:g,thickness:p,coping:l,below:i}=U1.wall,f=U1.lawnBelowPath;for(const[y,M]of U1.spans){const A=Math.max(2,Math.ceil((M-y)/1)),k=Array.from({length:A+1},(S,m)=>{const x=kt(y,M,m/A),z=Fp(x),P=kn(x,z),_=kn(x,g),j=kn(x,g+p),I=kn(x,Math.max(g+p+.3,z-.95)),G=At(P[0],P[1])-f,E=At(_[0],_[1]),T=Math.min(E,G)-i,R=Math.max(G,E+.08)+l;return{outer:_,inner:j,edge:I,lawnY:G,footY:T,wallTopY:R}});La(u,k.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<k.length;S++){const m=k[S],x=k[S+1],z=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],P=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];Dn(c,[m.inner[0],m.lawnY,m.inner[1]],[z[0],m.lawnY,z[1]],[P[0],x.lawnY,P[1]],[x.inner[0],x.lawnY,x.inner[1]]),Dn(c,[z[0],m.lawnY,z[1]],[m.edge[0],m.lawnY,m.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[P[0],x.lawnY,P[1]])}for(const S of[k[0],k[k.length-1]]){const m=hr([S.inner,S.edge],1,!1).map(z=>z.p),x=Vc(m,!1);La(u,m.map((z,P)=>{const _=x[P].nx*.09,j=x[P].nz*.09,I=Math.min(At(z[0],z[1]),S.lawnY)-i;return{left:[z[0]-_,z[1]-j],right:[z[0]+_,z[1]+j],base:I,top:Math.max(S.lawnY+l,I+.08)}}))}}const w=Ro("picasso-west-lawn-strip");Eo(c,w,1.5,(y,M)=>At(y,M)+.04),As(u,w,.12,.06,.45,At,!0,1);const d=Ro("picasso-west-brick-path"),v=o(t.base.terracotta);Eo(v,d,1.5,(y,M)=>At(y,M)+.012),Bs(v,d,1.5,(y,M)=>At(y,M)+.012,.45);{const y=[d[1],d[2],d[3]],M=o(t.concrete),A=o(t.base.pot);As(M,y,.18,.018,.22,At,!1,.8);const k=.09,S=.11,m=.094;for(let x=0;x+1<y.length;x++){const z=y[x],P=y[x+1],_=Math.hypot(P[0]-z[0],P[1]-z[1]);if(_<.05)continue;const j=a0(z,[P[0]-z[0],P[1]-z[1]]),I=Math.max(1,Math.floor(_/S));for(let G=0;G<I;G++){const E=(G+.5)*(_/I)-m*.5,T=E+m,R=(q,W)=>{const[C,F]=pt(j,q,W);return[C,At(C,F)+.03,F]};K0(A,[R(E,-k),R(E,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),c=o(t.concrete),u=o(t.plaster),g=o(t.base.soil),p=o(t.base.lawn),l=o(t.base.terracotta);Eo(s,d1,2,(_,j)=>At(_,j)),Bs(s,d1,2,(_,j)=>At(_,j),.45),Eo(s,f1,2,(_,j)=>At(_,j)-.002),Bs(s,f1,2,(_,j)=>At(_,j)-.002,.45);const i=(_,j)=>At(_,j)+.016,f=.11;for(const[_,j]of[[2,74],[79,97.5]]){To(a,aa,_,j,2.95-f*.5,2.95+f*.5,1.2,.2,i);const I=Math.round((j-_)/2.5);for(let G=0;G<=I;G++){const E=G===I?j:_+G*2.5;To(a,aa,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[w,d]=Wo.centreRow.points,v=Math.hypot(d[0]-w[0],d[1]-w[1]),y=a0(w,[d[0]-w[0],d[1]-w[1]]),M=r.map(([_,j])=>ve(y,_,j)[0]),A=(_,j)=>M.some(I=>Math.abs(_-I)<j),k=Math.ceil(v/1);for(let _=0;_<k;_++){const j=kt(0,v,_/k),I=kt(0,v,(_+1)/k);A((j+I)*.5,.65)||To(a,y,j,I,-.06,.06,1,.2,i)}const S=Math.floor(v/2.5);for(let _=0;_<=S;_++){const j=Math.min(v,_*2.5);A(j,.85)||(To(a,y,j-f*.5,j+f*.5,-4.8,0,.2,1.2,i),To(a,y,j-f*.5,j+f*.5,0,4.8,.2,1.2,i))}const[m,x]=Wo.southRow.points,z=a0(m,[x[0]-m[0],x[1]-m[1]]),P=[0,3.2,6.4,8.9,11.4,14];To(a,z,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const _ of P)To(a,z,_-f*.5,_+f*.5,-2.5,2.2,.2,1.2,i);for(const[_,j]of[[0,3.2],[3.2,6.4]]){const I=(_+j)*.5,G=-.25,E=.68;To(h,z,I-E,I+E,G-E,G+E,E,E,i);const T=(C,F)=>At(C,F)+.02,R=.09;To(a,z,I-E-R,I+E+R,G-E-R,G-E,E,.1,T),To(a,z,I-E-R,I+E+R,G+E,G+E+R,E,.1,T),To(a,z,I-E-R,I-E,G-E,G+E,.1,E,T),To(a,z,I+E,I+E+R,G-E,G+E,.1,E,T);const q=(C,F)=>{const[V,B]=pt(z,I-C,G+F);return[V,T(V,B),B]},W=(C,F,V,B)=>{Dn(a,q(C,V),q(F,V),q(F,B),q(C,B))};{const N=q(-.1,.34);for(let H=0;H<8;H++){const K=H/8*Math.PI*2,ft=(H+1)/8*Math.PI*2,gt=q(-.1+Math.cos(K)*.075,.34+Math.sin(K)*.075),Wt=q(-.1+Math.cos(ft)*.075,.34+Math.sin(ft)*.075);Zi(a,N,gt,Wt,[N[0],N[2]],[gt[0],gt[2]],[Wt[0],Wt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Dn(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,H=348*Math.PI/180,K=12;for(let ft=0;ft<K;ft++){const gt=kt(N,H,ft/K),Wt=kt(N,H,(ft+1)/K),Tt=Math.cos(gt),Ct=Math.sin(gt),jt=Math.cos(Wt),Ot=Math.sin(Wt);Dn(a,q(-.1+Tt*.14,-.17+Ct*.14),q(-.1+Tt*.22,-.17+Ct*.22),q(-.1+jt*.22,-.17+Ot*.22),q(-.1+jt*.14,-.17+Ot*.14))}}}{const E=V=>-.32*Math.sin(yo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[B,N]=pt(z,V,1.95),H=At(B,N)+.008,K=2.38+E(V),ft=Math.max(K+.92,3.28),[gt,Wt]=pt(z,V,K),[Tt,Ct]=pt(z,V,ft),jt=Math.max(At(gt,Wt)+.28,At(Tt,Ct)+.16);return{yFoot:H,yTop:jt}},R=T(2.452),q=T(3.948),W=Math.min(R.yFoot,q.yFoot)-.14,C=(V,B,N,H)=>{const[K,ft]=pt(z,V,B);return[K,kt(H.yFoot,H.yTop,N),ft]},F=4;for(let V=0;V<F;V++){const B=V/F,N=(V+1)/F,H=kt(1.95,3.25,B),K=kt(1.95,3.25,N);K0(c,[C(2.452,H,B,R),C(2.452,K,N,R),C(3.948,K,N,q),C(3.948,H,B,q)],.14,W)}}{const[_,j]=bo.binYard.front,I=a0(_,[j[0]-_[0],j[1]-_[1]]);To(a,I,5.2,7.3,-2.35,-2.25,1,.1,i),To(a,I,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const j=mh,G=j-.24,[E,T]=fc,R=Array.from({length:36},(F,V)=>{const B=V/36*Math.PI*2,N=Math.cos(B),H=Math.sin(B),K=[E+N*j,T+H*j],ft=[E+N*G,T+H*G],gt=At(K[0],K[1]),Wt=At(ft[0],ft[1]);return{left:K,right:ft,base:Math.min(gt,Wt)-.12,top:Math.max(gt,Wt)+.18}});nd(u,R);const q=3,W=(F,V)=>{const B=V/36*Math.PI*2,N=E+Math.cos(B)*F,H=T+Math.sin(B)*F;return[N,At(N,H)+.14,H]},C=[E,At(E,T)+.14,T];for(let F=0;F<36;F++){const V=(F+1)%36,B=(G+.02)/q,N=W(B,F),H=W(B,V);Zi(g,C,H,N,[E,T],[H[0],H[2]],[N[0],N[2]]);for(let K=1;K<q;K++){const ft=(G+.02)*K/q,gt=(G+.02)*(K+1)/q;Dn(g,W(ft,F),W(gt,F),W(gt,V),W(ft,V))}}}for(const[_,j]of r){const I={ox:_,oz:j,ax:y.ax,az:y.az,cx:y.cx,cz:y.cz},G=.44,E=[pt(I,-G,-G),pt(I,G,-G),pt(I,G,G),pt(I,-G,G)];As(u,E,.12,.16,.1,At,!0,.5);const T=.4,R=At(_,j)+.13,q=(W,C)=>{const[F,V]=pt(I,W,C);return[F,R,V]};K0(g,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const _=Ro("picasso-gatehouse-island"),j=Ro("picasso-gatehouse-lawn");Eo(l,_,1.5,(G,E)=>At(G,E)+.15),As(u,_,.18,.165,.12,At,!0,.8),Eo(p,j,1.2,(G,E)=>At(G,E)+.195),As(u,j,.14,.215,.08,At,!0,.8);const I=Ro("picasso-entry-planter");Eo(g,I,1,(G,E)=>At(G,E)+.22),As(u,I,.18,.25,.12,At,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),c=o(t.base.soil),u=o(t.gravel),g=o(t.base.coping),p=o(t.base.poolTile),[l,i]=Wo.southRow.points,f=a0(l,[i[0]-l[0],i[1]-l[1]]),w=[-f.cx,0,-f.cz],d=-1.2,v=2.45,y=3.95,M=13.4,A=E=>{const T=yo((E-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=E=>{const T=2.38+A(E),R=T+.44,q=Math.max(R+.48,3.28),[W,C]=pt(f,E,T),[F,V]=pt(f,E,R),[B,N]=pt(f,E,q),H=At(W,C),K=Math.max(H+.28,At(B,N)+.16),ft=(H+K)*.5;return{c1:T,c2:R,c3:q,x1:W,z1:C,x2:F,z2:V,x3:B,z3:N,y0:H,y1:ft,y2:K}},S=[[d,v,8],[y,M,20]];for(const[E,T,R]of S){for(let q=0;q<R;q++){const W=kt(E,T,q/R),C=kt(E,T,(q+1)/R),F=k(W),V=k(C);Sa(s,[F.x1,F.y0-.02,F.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],w);const[B,N]=pt(f,W,F.c1-.02),[H,K]=pt(f,C,V.c1-.02);K0(a,[[B,F.y1,N],[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[H,V.y1,K]],.032),Sa(s,[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],w);const[ft,gt]=pt(f,W,F.c2-.02),[Wt,Tt]=pt(f,C,V.c2-.02);K0(a,[[ft,F.y2,gt],[F.x3,F.y2,F.z3],[V.x3,V.y2,V.z3],[Wt,V.y2,Tt]],.035)}for(const[q,W]of[[E,E+.06],[T-.06,T]]){const C=k(q),F=k(W),V=Math.min(C.y0,F.y0)-.14,B=(N,H,K)=>{const[ft,gt]=pt(f,N,H);return[ft,K,gt]};K0(h,[B(q,C.c1+.004,C.y1-.025),B(q,C.c2+.004,C.y1-.025),B(W,F.c2+.004,F.y1-.025),B(W,F.c1+.004,F.y1-.025)],.12,V),K0(h,[B(q,C.c2+.004,C.y2-.025),B(q,C.c3,C.y2-.025),B(W,F.c3,F.y2-.025),B(W,F.c2+.004,F.y2-.025)],.14,V)}}const m=is.parterre.corners,x=Ro("picasso-formal-garden-courtyard"),[z]=ve(f,en[0][0],en[0][1]),[P]=ve(f,en[1][0],en[1][1]),_=[pt(f,z,3.25),pt(f,P,3.25),x[1],x[0],x[10],x[9],en[3],en[4]],j=(E,T)=>{const[R,q]=ve(f,E,T),W=At(E,T);if(R>=d-.5&&R<=M+.5&&q<5.65){const C=k(yo(R,d,M)),F=Math.max(.02,C.y2-At(C.x3,C.z3));return W+kt(F,.02,Qs(3.25,5.65,q))}return W+.02};Eo(a,_,1.8,j),Bs(a,_,1.8,j,.45),Eo(a,x,1.8,(E,T)=>At(E,T)+.02,[m]),Bs(a,x,1.8,(E,T)=>At(E,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];As(h,I,.2,.24,.12,At,!0,.7),Eo(c,bi(I,.08),1,(E,T)=>At(E,T)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];As(h,G,.2,.24,.12,At,!0,.7),Eo(c,bi(G,.08),1,(E,T)=>At(E,T)+.18),As(h,m,is.parterre.kerb.width,is.parterre.kerb.height,.14,At,!0,.9),Eo(u,bi(m,is.parterre.kerb.width*.45),1.5,(E,T)=>At(E,T)+.04);{const{centre:E,outerRadius:T,rimHeight:R,tierHeight:q}=is.parterre.fountain,[W,C]=E,F=At(W,C)+.04,V=T-.2,B=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];G2(g,W,F,C,B,32),E2(p,W,F+R-.08,C,V-.01,32),G2(g,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),E2(p,W,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),c=o(t.base.junctionStone),u=o(t.base.ironBlack),g=o(t.castIronGrate),p=o(t.base.terracotta),l=[hc[0],...lc];_2(s,l,3.2,3.2,1.5,4,At,.45),To(s,vs,0,24,-12,-3,2,2.25,(M,A)=>At(M,A)-.005,(M,A,k,S)=>[k,S]);const i=Ro("picasso-hotel-apron");Eo(s,i,2,(M,A)=>At(M,A)-.004),Bs(s,i,2,(M,A)=>At(M,A)-.004,.45);const f=Ro("picasso-beach-road-forecourt");Eo(s,f,2,(M,A)=>At(M,A)-.004),Bs(s,f,2,(M,A)=>At(M,A)-.004,.45);{const M=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],A=(k,S)=>{const[m]=nr(k,S),[x,z]=ho(yo(m,24,68),7.2);return Math.min(At(k,S),At(x,z)+.08)-.007};Eo(s,M,1.5,A),Bs(s,M,1.5,A,.55)}const w=Ro("picasso-service-pavement");Eo(a,w,1.2,(M,A)=>At(M,A)+.12),Bs(a,w,1.2,(M,A)=>At(M,A)+.12,.48);const d=[w[0],w[14],w[13],w[12]];As(c,d,.14,.125,.45,At,!1,.8);{const M=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],A=[];for(let m=0;m+1<M.length;m++){const[x,z,P,_]=M[m],[j,I,G,E]=M[m+1],T=Math.max(2,Math.ceil((j-x)/1.4));for(let R=0;R<T;R++){const q=R/T,W=(R+1)/T,C=kt(x,j,q),F=kt(x,j,W),V=kt(z,I,q),B=kt(z,I,W),N=kt(P,G,q),H=kt(P,G,W),K=At(...ho(C,V))+kt(_,E,q),ft=At(...ho(F,B))+kt(_,E,W),[gt,Wt]=ho(C,V),[Tt,Ct]=ho(F,B),[jt,Ot]=ho(C,N),[he,Et]=ho(F,H);m===0&&R===0&&A.push([gt,Wt]),A.push([Tt,Ct]),K0(a,[[jt,K,Ot],[gt,K,Wt],[Tt,ft,Ct],[he,ft,Et]],.52)}}As(c,A,.14,.09,.48,At,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let m=0;m+1<k.length;m++){const x=k[m],z=k[m+1],P=Math.hypot(z[0]-x[0],z[1]-x[1]);if(P<.05)continue;const _=a0(x,[z[0]-x[0],z[1]-x[1]]),j=Math.max(2,Math.ceil(P/1.4));for(let I=0;I<j;I++){const G=kt(0,P,I/j),E=kt(0,P,(I+1)/j),[T,R]=pt(_,G,-.78),[q,W]=pt(_,E,-.78),[C,F]=pt(_,G,.3),[V,B]=pt(_,E,.3),N=At(T,R)+.06,H=At(q,W)+.06;I===0&&S.push([T,R]),S.push([q,W]),K0(a,[[C,N,F],[T,N,R],[q,H,W],[V,H,B]],.52)}}As(c,S,.14,.07,.48,At,!1,.8)}{const M=bo.binStoreDetails.street.ramp,A=.13,k=A+M.width,S=4,m=(x,z,P)=>{const[_,j]=ho(x,z);return[_,At(_,j)+P,j]};for(let x=0;x<S;x++){const z=kt(M.to,M.from,x/S),P=kt(M.to,M.from,(x+1)/S),_=kt(.01,M.rise,x/S),j=kt(.01,M.rise,(x+1)/S);K0(a,[m(z,k,_),m(z,A,_),m(P,A,j),m(P,k,j)],.14)}K0(a,[m(0,k,M.rise),m(0,A,M.rise),m(1.55,A,M.rise),m(1.55,k,M.rise)],.14)}const v=Ro("picasso-beach-lane-concrete");Eo(a,v,1.6,(M,A)=>At(M,A)-.008),Bs(a,v,1.6,(M,A)=>At(M,A)-.008,.45),To(h,s1,0,o1,-1.7,1.7,1,.85,(M,A)=>At(M,A)+.004,(M,A)=>[M,-A]);{const M=o1-.55,A=Math.ceil(M/1),k=(S,m,x)=>{const[z,P]=Us(S,m);return[z,At(z,P)+x,P]};for(let S=0;S<A;S++){const m=kt(0,M,S/A),x=kt(0,M,(S+1)/A);K0(a,[k(m,-1.65,.12),k(m,-2.95,.12),k(x,-2.95,.12),k(x,-1.65,.12)],.48)}As(c,[Us(0,-1.65),Us(M,-1.65)],.14,.125,.45,At,!1,1)}const y=(M,A,k,S)=>{const m=k*.5,x=S*.5,z=A-m,P=A+m,_=M-x,j=M+x,I=(H,K)=>At(...Us(H,K)),[G,E,T,R]=[I(_,z),I(_,P),I(j,z),I(j,P)],q=(H,K,ft)=>{const[gt,Wt]=Us(H,K),Tt=(K-z)/(P-z);return[gt,kt(kt(G,E,Tt),kt(T,R,Tt),(H-_)/(j-_))+ft,Wt]},W=.035,C=Math.max(4,Math.round(k/.5));K0(u,[q(_,P,.008),q(_,z,.008),q(j,z,.008),q(j,P,.008)],.045),K0(u,[q(_,P,.015),q(_,z,.015),q(_+W,z,.015),q(_+W,P,.015)],.04),K0(u,[q(j-W,P,.015),q(j-W,z,.015),q(j,z,.015),q(j,P,.015)],.04),K0(u,[q(_,z+W,.015),q(_,z,.015),q(j,z,.015),q(j,z+W,.015)],.04),K0(u,[q(_,P,.015),q(_,P-W,.015),q(j,P-W,.015),q(j,P,.015)],.04);const F=z+W,V=P-W,B=_+W,N=j-W;for(let H=0;H<C;H++){const K=kt(F,V,H/C),ft=kt(F,V,(H+1)/C),gt=H/C*k,Wt=(H+1)/C*k;yc(g,q(B,K,.016),q(B,ft,.016),q(N,ft,.016),q(N,K,.016),[gt,0],[Wt,0],[Wt,.5],[gt,.5])}};y(16,0,3.3,.38);{const[M,A]=Pn.mouth.grate.centre,[k,S]=ve(s1,M,A);y(k,-S,Pn.mouth.grate.length,Pn.mouth.grate.width)}To(p,s1,34.95,o1,-5.5,6.5,.55,.85,(M,A)=>At(M,A)-.02,(M,A,k,S)=>[k,S]),To(p,s1,o1,40,-5.5,6.5,.85,.85,(M,A)=>At(M,A)+.003,(M,A,k,S)=>[k,S]),Bs(p,[Us(34.95,5.5),Us(34.95,-6.5),Us(40,-6.5),Us(40,5.5)],1.5,(M,A)=>At(M,A)-.02,.45)}{const s=o(e),a=[hc[0],...lc],h=[k0(123,0),k0(140.5,0)],c=Ro("picasso-service-pavement"),u=[d1,f1,en,Ro("picasso-formal-garden-courtyard"),c,Ro("picasso-hotel-apron"),Ro("picasso-beach-road-forecourt"),Ro("picasso-beach-lane-concrete"),Ro("picasso-west-lawn-strip"),Ro("picasso-west-brick-path")],g=(A,k)=>{let S=Math.min(Math.max(0,gs(A,k,a)-3.2),Math.max(0,gs(A,k,Qn)-1),Math.max(0,gs(A,k,ar)-3),Math.max(0,gs(A,k,h)-2.2));if(S>0){for(const T of u)if(S=Math.min(S,Np(A,k,T)),S===0)break}const m=Qs(-112,-118,A)*Qs(-32,-38,k),x=kt(.1,.12,m);let z=S<=4?.35:kt(.35,x,Qs(4,8,S)),P=At(A,k);const[_,j]=nr(A,k),I=A>=-15&&A<=12&&k>=45&&k<=78,G=_>=20&&_<=78&&j>=-4&&j<=8;if((I||G)&&(z=Math.max(z,.45),G||j<=9.5)){const[T,R]=ho(yo(_,20,74),7.5);P=Math.min(P,At(T,R))}let E=P-z;return k>=100&&A>=10?E=Math.min(E,-2.65):k>=102.5&&A>=-60&&(E=Math.min(E,-2.05)),E},p=k0(123,-6),l=k0(123,3),i=Math.max(-75,k0(123,0)[0]+18),f=[p,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Fo.z0],[Fo.x1,Fo.z0],[Fo.x1,Fo.z1],[-84,Fo.z1],[-84,34],l];Eo(s,f,2,g,[c]);const w=(A,k,S)=>{const m=hr(A,k,!1),x=(z,P,_,j,I,G,E,T,R)=>{const q=Math.max(I,E),W=Math.max(G,T),C=Math.min(I,E)-.04,F=Math.min(G,T)-.04,B=I+G>=E+T?R:[-R[0],0,-R[2]];Sa(s,[z[0],C,z[1]],[P[0],F,P[1]],[P[0],W,P[1]],[z[0],q,z[1]],[_,C],[j,F],[j,W],[_,q],B)};for(let z=0;z+1<m.length;z++){const P=m[z].p,_=m[z+1].p,j=m[z].s,I=m[z+1].s,G=_[0]-P[0],E=_[1]-P[1],T=Math.hypot(G,E);if(T<1e-5)continue;const R=[-E/T,0,G/T],q=g(P[0],P[1]),W=g(_[0],_[1]),C=S(P[0],P[1]),F=S(_[0],_[1]),V=q-C,B=W-F;if(V*B<-1e-6){const N=-V/(B-V),H=[kt(P[0],_[0],N),kt(P[1],_[1],N)],K=kt(j,I,N),ft=kt(q,W,N);x(P,H,j,K,q,ft,C,ft,R),x(H,_,K,I,ft,W,ft,F,R)}else x(P,_,j,I,q,W,C,F,R)}};w([[-145,-35],[-118,-35],p],1,()=>0),w([l,[-84,34],[-84,Fo.z1],[i,Fo.z1]],1,()=>0);const d=-.27-.014,v=[-6,-5,-4,-3,-2,-1,0,1,2,3],y=v.map(A=>k0(123,A)),M=A=>A<=-5?kt(0,d,yo(A+6,0,1)):A>=2?kt(d,0,yo(A-2,0,1)):d;for(let A=0;A+1<v.length;A++){const k=v[A],S=v[A+1],m=y[A],x=y[A+1],z=x[0]-m[0],P=x[1]-m[1],_=Math.hypot(z,P);if(_<1e-5)continue;const j=[-P/_,0,z/_],I=g(m[0],m[1]),G=g(x[0],x[1]),E=M(k),T=M(S),R=I-E,q=G-T,W=(C,F,V,B,N,H,K,ft)=>{const gt=Math.max(N,K),Wt=Math.max(H,ft),Tt=Math.min(N,K)-.04,Ct=Math.min(H,ft)-.04,jt=N+H>=K+ft?j:[-j[0],0,-j[2]];Sa(s,[C[0],Tt,C[1]],[F[0],Ct,F[1]],[F[0],Wt,F[1]],[C[0],gt,C[1]],[V,Tt],[B,Ct],[B,Wt],[V,gt],jt)};if(R*q<-1e-6){const C=-R/(q-R),F=[kt(m[0],x[0],C),kt(m[1],x[1],C)],V=kt(k,S,C),B=kt(I,G,C);W(m,F,k,V,I,B,E,B),W(F,x,V,S,B,G,B,T)}else W(m,x,k,S,I,G,E,T)}}{const s=o(t.sea),a=-120,h=220,c=106,u=330,g=-2.6,p=1.2,l=12,i=8;for(let f=0;f<l;f++){const w=kt(a,h,f/l),d=kt(a,h,(f+1)/l);for(let v=0;v<i;v++){const y=kt(c,u,v/i),M=kt(c,u,(v+1)/i),A=kt(g,p,v/i),k=kt(g,p,(v+1)/i);yc(s,[w,A,y],[d,A,y],[d,k,M],[w,k,M],[w,y],[d,y],[d,M],[w,M])}}}}const wo=`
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
`;function Bp(t){if(typeof document>"u")return Ne({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new fr(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ne({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:wo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function $p(t){const o=new Map,e=P=>{let _=o.get(P);return _||(_=Bp(P),o.set(P,_)),_},n=Ne({key:"x3-asphalt",surface:wo+`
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
}`}),r=Ne({key:"x3-stripe",surface:wo+`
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
}`}),s=Ne({key:"x3-blue-paint",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Ne({key:"x3-concrete",surface:wo+`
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
}`}),h=Ne({key:"x3-lane-concrete",surface:wo+`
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
}`}),c=Ne({key:"x3-azulejo",surface:wo+`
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
}`}),u=Ne({key:"x3-gravel",surface:wo+`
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
}`}),g=Ne({key:"x3-bin-dado",surface:wo+`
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
}`}),p=Ne({key:"x3-plaster",surface:wo+`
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
}`}),l=Ne({key:"x3-sandstone",surface:wo+`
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
}`}),i=Ne({key:"x3-red-stripe",surface:wo+`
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
}`}),f=Ne({key:"x3-blue-bollard",surface:wo+`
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
}`}),w=Ne({key:"x3-car-paint",surface:wo+`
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
}`}),d=Ne({key:"x3-car-glass",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),v=Ne({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),y=Ne({key:"x3-yellow-bin",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),M=Ne({key:"x3-green-igloo",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),A=Ne({key:"x3-grey-bin",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=Ne({key:"x3-maroon-metal",surface:wo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=Ne({key:"x3-foliage",params:{side:Do},translucency:!0,surface:wo+`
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
}`}),m=Ne({key:"x3-sea",surface:`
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
}`}),x=Ne({key:"x3-breeze-block",surface:wo+`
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
}`}),z=Ne({key:"x3-cast-grate",surface:wo+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:h,azulejo:c,gravel:u,binDado:g,plaster:p,sandstone:l,redStripe:i,blueBollard:f,carPaint:w,carGlass:d,tyre:v,yellowBin:y,greenIgloo:M,greyBin:A,maroonMetal:k,leaf:S,sea:m,breezeBlock:x,castIronGrate:z,sign:e}}const It=(t,o,e)=>new at(t,o,e);function Up(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,h]=e[s],[c,u]=e[s+1],g=c-a,p=u-h,l=g*g+p*p,i=l>1e-9?Math.max(0,Math.min(1,((t-a)*g+(o-h)*p)/l)):0,f=a+g*i,w=h+p*i,d=(t-f)*(t-f)+(o-w)*(o-w);d<r&&(r=d,n=[f,w])}return n}function yi(t,o){const[e,n]=Up(t,o,Qn);return At(e,n)-.03}function X0(t,o,e,n,r,s,a,h,c,u,g){const p=-r,l=n,i=(f,w,d)=>[o+n*f+p*d,w,e+r*f+l*d];t.quad(i(s,u,c),i(a,u,c),i(a,g,c),i(s,g,c)),t.quad(i(a,u,h),i(s,u,h),i(s,g,h),i(a,g,h)),t.quad(i(a,u,c),i(a,u,h),i(a,g,h),i(a,g,c)),t.quad(i(s,u,h),i(s,u,c),i(s,g,c),i(s,g,h)),t.quad(i(s,g,c),i(a,g,c),i(a,g,h),i(s,g,h)),t.quad(i(s,u,h),i(a,u,h),i(a,u,c),i(s,u,c))}function hs(t,o,e){const[n,r,s,a]=o,[h,c,u,g]=e;t.quad(a,s,u,g),t.quad(r,n,h,c),t.quad(s,r,c,u),t.quad(n,a,g,h),t.quad(g,u,c,h),t.quad(n,r,s,a)}function Bc(t,o,e,n,r,s,a,h){const c=new at(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),u=o.clone().add(new at(Math.cos(e)*n,s-a,Math.sin(e)*n)),g=o.clone().lerp(u,.48);g.y+=a*.28,t.seed=h,t.quad(F0(o),F0(g.clone().add(c)),F0(u),F0(g.sub(c)))}function ro(t,o,e,n,r,s,a,h){const c=e.clone().normalize(),u=Math.abs(c.y)>.92?It(1,0,0):It(0,1,0),g=c.clone().cross(u).normalize(),p=g.clone().cross(c).normalize(),l=Math.cos(s),i=Math.sin(s),f=g.clone().multiplyScalar(l).addScaledVector(p,i).multiplyScalar(r*.5),w=p.clone().multiplyScalar(l).addScaledVector(g,-i),d=o.clone().addScaledVector(c,n),v=o.clone().addScaledVector(c,n*.48).addScaledVector(w,a);t.seed=h,t.quad(F0(o),F0(v.clone().add(f)),F0(d),F0(v.clone().sub(f)))}function Mc(t,o,e,n,r,s,a,h,c,u,g){const p=n.clone().addScaledVector(r,s);Xt(t,n,p,.011,.004,4);for(let l=0;l<c;l++){const i=.25+.75*l/Math.max(1,c-1),f=n.clone().lerp(p,i),w=l*2.39996+e()*.55,d=a*b(e,.78,1.22),v=h*b(e,.8,1.2),y=d*b(e,.22,.65),M=d*b(e,.16,.44);Bc(o,f,w,d,v,y,M,b(e,u,g))}}function pn(t,o,e,n,r,s,a,h=18,c){const u=c??At(r,s),g=n()*Math.PI*2,p=b(n,.18,.52),l=11;let i=It(r,u-.18,s);for(let d=1;d<=l;d++){const v=d/l,y=Math.sin(v*Math.PI*.78)*p,M=It(r+Math.cos(g)*y,u-.18+(a+.18)*v,s+Math.sin(g)*y),A=kt(.29,.145,(d-1)/l)*(d===1?1.12:1),k=kt(.29,.145,v)*(1+.05*(d%2*2-1));Xt(t,i,M,A,k,7),i=M}const f=i.clone().add(It(0,.34,0));Xt(t,i.clone().add(It(0,-.18,0)),f,.21,.16,7);for(let d=0;d<6;d++){const v=d/6*Math.PI*2+n()*.3,y=i.clone().add(It(Math.cos(v)*.14,-.08,Math.sin(v)*.14)),M=i.clone().add(It(Math.cos(v)*.44,-.68-n()*.28,Math.sin(v)*.44));Xt(t,y,M,.036,.012,4)}const w=i.clone().add(It(0,.18,0));for(let d=0;d<h;d++){const v=d<5?0:d<12?1:2,y=d*2.39996+n()*.28,M=Math.cos(y),A=Math.sin(y),k=-A,S=M,m=(v===0?1.85:v===1?2.55:2.35)*b(n,.88,1.14),x=v===0?1.35:v===1?.72:.12,z=v===0?-.15:v===1?-.85:-1.55,P=5;let _=w.clone();for(let j=1;j<=P;j++){const I=j/P,G=Math.sin(I*Math.PI*.85)*x+I*I*z,E=w.clone().add(It(M*m*I,G,A*m*I));Xt(o,_,E,kt(.028,.008,(j-1)/P),kt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const q=(R+.5)/T,W=(j-1+q)/P;if(W<.16)continue;const C=_.clone().lerp(E,q),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*F)*b(n,.88,1.12),B=.055+.03*F,N=b(n,.55,.88);for(const H of[-1,1]){const K=It(k*H*.76+M*.48,.24-.55*W,S*H*.76+A*.48).normalize(),ft=C.clone().addScaledVector(K,V*.52);ft.y+=.05;const gt=C.clone().addScaledVector(K,V);gt.y-=V*.36;const Wt=It(M*B*.5,.02,A*B*.5);e.seed=N,e.quad(F0(C),F0(ft.clone().add(Wt)),F0(gt),F0(ft.clone().sub(Wt)))}}_=E}}}function $a(t,o,e,n,r,s,a,h=0){const c=At(r,s)+h,u=1.05*a,g=It(r,c-.16-h,s),p=It(r+b(n,-.06,.06),c+u,s+b(n,-.06,.06));Xt(t,g,p,.19*a,.15*a,7);const l=13;for(let i=0;i<l;i++){const f=i*2.39996+n()*.25,w=i<4?.88:i<9?.52:.16,d=(.72+n()*.28)*a,v=Math.cos(f),y=Math.sin(f),M=p.clone().add(It(v*d*Math.cos(w),Math.sin(w)*d,y*d*Math.cos(w)));Xt(o,p,M,.022*a,.014*a,4);const A=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const S=f+k*.26,m=A*(1-Math.abs(k)*.07),x=(.24-Math.abs(k)*.04)*a,z=(.28+Math.abs(k)*.05)*a;Bc(e,M,S,m,.095*a,x,z,b(n,.42,.78))}}}function Op(t,o,e,n,r,s,a=.16){const h=At(n,r),c=h+a,u=It(n,c+.68,r);Xt(t,It(n,h-.15,r),u,.19,.135,8);const g=It(n,c+s,r);Xt(o,u.clone().add(It(0,-.06,0)),g,.115,.062,6);for(let p=0;p<18;p++){const l=p*2.39996+b(e,-.18,.18),i=p/18,f=It(n+Math.cos(l)*.05,c+.56+i*.55,r+Math.sin(l)*.05),w=.28+b(e,.14,.62),d=n+Math.cos(l)*w,v=r+Math.sin(l)*w,y=It(d,f.y+b(e,.16,.34),v),M=c+s*b(e,.62,.98),A=It(d+Math.cos(l)*.05,M,v+Math.sin(l)*.05);if(Xt(o,f,y,.088,.072,6),Xt(o,y,A,.074,.042,6),p%2===0){const k=y.clone().lerp(A,.38),S=k.x+Math.cos(l+.35)*.22,m=k.z+Math.sin(l+.35)*.22,x=It(S,k.y+.16,m),z=It(S,M-b(e,.12,.36),m);Xt(o,k,x,.058,.048,6),Xt(o,x,z,.05,.03,6)}}}function Mi(t,o,e,n,r,s,a=0){const h=At(n,r),c=It(n,h+a+.42*s,r);Xt(t,It(n,h-.14,r),c,.085*s,.065*s,6);for(let u=0;u<20;u++){const g=u/20,p=u*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(g-.5)))*s,i=(.58*g-.06)*s,f=.07*s,w=c.clone().add(It(0,(g-.5)*.14*s,0));Bc(o,w,p,l,.075*s,i,f,b(e,.32,.65))}}function kc(t,o,e,n,r,s=20,a=1,h=1){const c=r.length;if(c<2)return;const u=[];for(let l=0;l<c;l++){const i=r[Math.max(0,l-1)],f=r[Math.min(c-1,l+1)],w=f[0]-i[0],d=f[1]-i[1],v=Math.hypot(w,d)||1;u.push([d/v,-w/v])}const g=s+1,p=t.vertexCount;for(let l=0;l<c;l++){const[i,f]=r[l],[w,d]=u[l],v=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let y=0;y<=s;y++){const M=y/s*Math.PI*2,A=Math.cos(M),k=Math.sin(M),S=y/s*a;t.vertex([o+A*i,e+f,n+k*i],i<1e-5?[0,d>=0?1:-1,0]:[A*w,d,k*w],S,v)}}for(let l=0;l+1<c;l++)for(let i=0;i<s;i++){const f=p+l*g+i,w=p+l*g+i+1,d=p+(l+1)*g+i,v=p+(l+1)*g+i+1;t.tri(w,f,d),t.tri(w,d,v)}}function Ua(t,o,e,n,r,s,a,h=10,c=6){const u=h+1,g=t.vertexCount;for(let p=0;p<=c;p++){const l=-Math.PI*.5+p/c*Math.PI,i=Math.cos(l),f=Math.sin(l);for(let w=0;w<=h;w++){const d=w/h*Math.PI*2,v=Math.cos(d),y=Math.sin(d),M=v*i,A=f,k=y*i;t.vertex([o+M*r,e+A*s,n+k*a],[M,A,k],w/h,p/c)}}for(let p=0;p<c;p++)for(let l=0;l<h;l++){const i=g+p*u+l,f=g+p*u+l+1,w=g+(p+1)*u+l,d=g+(p+1)*u+l+1;t.tri(f,i,w),t.tri(f,w,d)}}function Hp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const c=n[h],u=n[(h+1)%n.length];s.push([c[0]*.75+u[0]*.25,c[1]*.75+u[1]*.25]),s.push([c[0]*.25+u[0]*.75,c[1]*.25+u[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function i1(t,o,e,n,r,s,a,h=0,c=.12,u=.38,g=2,p){const l=g>0?Hp(n,a,g):[...n],i=l.length;if(i<(a?3:2))return;const w=r*.82*.5,d=s*.93,v=Math.min(.1,d*.2),y=Math.min(.075,w*.28),M=[];for(let m=0;m<i;m++){const x=l[a?(m-1+i)%i:Math.max(0,m-1)],z=l[m],P=l[a?(m+1)%i:Math.min(i-1,m+1)];let _=z[0]-x[0],j=z[1]-x[1];const I=Math.hypot(_,j);I>1e-6&&(_/=I,j/=I);let G=P[0]-z[0],E=P[1]-z[1];const T=Math.hypot(G,E);T>1e-6&&(G/=T,E/=T);let R=I>1e-6&&T>1e-6?_+G:T>1e-6?G:_,q=I>1e-6&&T>1e-6?j+E:T>1e-6?E:j;const W=Math.hypot(R,q)||1;R/=W,q/=W;const C=-q,F=R;let V=1;if(I>1e-6&&T>1e-6){const B=C*-j+F*_;V=B>.4?Math.min(1.35,1/B):1.35}M.push({rx:C,rz:F,scale:V})}const A=l.map(([m,x])=>At(m,x)),k=(m,x,z)=>[l[m][0]+M[m].rx*x*M[m].scale,z,l[m][1]+M[m].rz*x*M[m].scale],S=a?i:i-1;for(let m=0;m<S;m++){const x=(m+1)%i,z=A[m]-.14,P=A[x]-.14,_=A[m]+h+d,j=A[x]+h+d,I=_-v,G=j-v;t.quad(k(m,w,z),k(x,w,P),k(x,w*.96,G),k(m,w*.96,I)),t.quad(k(m,w*.96,I),k(x,w*.96,G),k(x,w-y,j),k(m,w-y,_)),t.quad(k(x,-w,P),k(m,-w,z),k(m,-w*.96,I),k(x,-w*.96,G)),t.quad(k(x,-w*.96,G),k(m,-w*.96,I),k(m,-(w-y),_),k(x,-(w-y),j)),t.quad(k(m,-(w-y),_),k(m,w-y,_),k(x,w-y,j),k(x,-(w-y),j)),t.quad(k(m,w,z),k(m,-w,z),k(x,-w,P),k(x,w,P))}if(!a)for(const m of[0,i-1]){const x=m===0?w:-w,z=A[m]-.14,P=A[m]+h+d,_=P-v,j=Math.sign(x)*(w-y);t.quad(k(m,-x,z),k(m,x,z),k(m,x*.96,_),k(m,-x*.96,_)),t.quad(k(m,-x*.96,_),k(m,x*.96,_),k(m,j,P),k(m,-j,P))}for(let m=0;m<S;m++){const x=l[m],z=l[(m+1)%i],P=z[0]-x[0],_=z[1]-x[1],j=Math.hypot(P,_);if(j<.04)continue;const I=P/j,G=_/j,E=-G,T=I,R=(p==null?void 0:p.columns[m])??Math.max(1,Math.round(j/.19)),q=(p==null?void 0:p.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+b(e,-.22,.22))/R,F=x[0]+P*C,V=x[1]+_*C,B=At(F,V)+h,N=s>.9?4:3;for(const H of[-1,1])for(let K=0;K<N;K++){const ft=(K+.5+b(e,-.2,.2))/N,gt=B+s*(.08+.84*ft),Wt=H*w*(K===N-1?.88:.98),Tt=It(F+E*Wt,gt,V+T*Wt),Ct=It(E*H*b(e,.45,.95)+I*b(e,-.75,.75),b(e,-.22,.62),T*H*b(e,.45,.95)+G*b(e,-.75,.75));ro(o,Tt,Ct,b(e,.12,.19)*q,b(e,.08,.13)*q,b(e,-1.1,1.1),.02,b(e,c,u))}for(const H of[-.6,0,.6]){const K=H*w+b(e,-.04,.04),ft=It(F+E*K,B+s*b(e,.88,.97),V+T*K),gt=It(E*b(e,-.65,.65)+I*b(e,-.75,.75),b(e,.28,.8),T*b(e,-.65,.65)+G*b(e,-.75,.75));ro(o,ft,gt,b(e,.13,.2)*q,b(e,.09,.14)*q,b(e,-1.2,1.2),.022,b(e,c,u))}}}}function Yp(t,o,e){const n=fh(),[r,s]=n.s,[a,h]=n.o,c=(a+h)/2,u=(a-h)/2,g=s-u,p=(a-h)*.8,l=n.height-.04;i1(t,o,e,[k0(r+n.wall,c),k0((r+s)/2,c),k0(s-n.wall,c)],p,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),i1(t,o,e,[k0(g,c),k0(g,-3.1),k0(g,-4.85)],p,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function Oa(t,o,e,n,r,s,a=0){const h=At(n,r)+a,c=It(n,h-.14,r),u=16;for(let g=0;g<u;g++){const p=g<6?0:g<12?1:2,l=g*2.39996+b(e,-.22,.22),i=(p===0?.22:p===1?.52:.76)*s*b(e,.82,1.18),f=(p===0?1.42:p===1?1.12:.78)*s*b(e,.86,1.14),w=Math.cos(l),d=Math.sin(l),v=It(n+w*i,h+f,r+d*i);Xt(t,c,v,.026*s,.015*s,5);const y=(p===0?.78:p===1?.88:.74)*s*b(e,.88,1.14),M=(.28+.08*(1-p*.2))*s*b(e,.88,1.14),A=It(w*.82,p===0?.72:p===1?.42:.16,d*.82).normalize(),k=v.clone().addScaledVector(A,y*.54),S=It(w*.94,p===0?.24:p===1?-.14:-.36,d*.94).normalize(),m=b(e,.44,.82);ro(o,v,A,y*.62,M,b(e,-.35,.35),.045*s,m),ro(o,k,S,y*.58,M*.86,b(e,-.45,.45),.035*s,m+.04)}}function Cr(t,o,e,n,r,s,a,h,c=0,u=.14,g=.38,p=At,l){const i=h?r.length:r.length-1,f=s*.76,w=a*.9;for(let d=0;d<i;d++){const v=r[d],y=r[(d+1)%r.length],M=y[0]-v[0],A=y[1]-v[1],k=Math.hypot(M,A);if(k<.05)continue;const S=M/k,x=-(A/k),z=S,P=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<P;I++){const G=I/P,E=(I+1)/P,T=v[0]+M*G,R=v[1]+A*G,q=v[0]+M*E,W=v[1]+A*E,C=p(T,R),F=p(q,W),V=f*.5,B=[[T-x*V,C-.12,R-z*V],[q-x*V,F-.12,W-z*V],[q+x*V,F-.12,W+z*V],[T+x*V,C-.12,R+z*V]],N=[[T-x*V*.94,C+c+w,R-z*V*.94],[q-x*V*.94,F+c+w,W-z*V*.94],[q+x*V*.94,F+c+w,W+z*V*.94],[T+x*V*.94,C+c+w,R+z*V*.94]];hs(t,B,N)}const j=Math.max(1,Math.round(((l==null?void 0:l[d])??k)/.42));for(let I=0;I<j;I++){const G=(I+.5)/j,E=v[0]+M*G+(n()-.5)*.06,T=v[1]+A*G+(n()-.5)*.06,R=p(E,T),q=R+c,W=It(E,R-.12,T),C=It(E,q+a*b(n,.78,.88),T);Xt(o,W,C,.018,.008,4),Mc(o,e,n,C.clone(),It((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,u,g);for(const F of[-1,1]){const V=q+a*b(n,.36,.72),B=It(E,V,T),N=It(x*F,b(n,.08,.45),z*F).normalize();Mc(o,e,n,B,N,s*.44,.21,.11,4,u,g)}}}}function T2(t,o,e,n,r,s,a,h,c=36,u=0,g=.14,p=.4){const i=a*.84*.5,f=h*.94,w=Math.min(.11,f*.18),d=Math.min(.085,i*.24),v=[],y=[],M=[];for(let I=0;I<c;I++){const G=I/c*Math.PI*2,E=Math.cos(G),T=Math.sin(G);v.push(E),y.push(T),M.push(At(n+E*s,r+T*s))}const A=(I,G,E)=>[n+v[I]*G,E,r+y[I]*G],k=s+i,S=s+i*.98,m=s+i-d,x=Math.max(.2,s-i),z=Math.max(.2,s-i*.98),P=Math.max(.2,s-i+d);for(let I=0;I<c;I++){const G=(I+1)%c,E=M[I]-.12,T=M[G]-.12,R=M[I]+u+f,q=M[G]+u+f,W=R-w,C=q-w;t.quad(A(G,k,T),A(I,k,E),A(I,S,W),A(G,S,C)),t.quad(A(G,S,C),A(I,S,W),A(I,m,R),A(G,m,q)),t.quad(A(I,x,E),A(G,x,T),A(G,z,C),A(I,z,W)),t.quad(A(I,z,W),A(G,z,C),A(G,P,q),A(I,P,R)),t.quad(A(I,P,R),A(G,P,q),A(G,m,q),A(I,m,R)),t.quad(A(G,x,T),A(I,x,E),A(I,k,E),A(G,k,T))}const _=2*Math.PI*s,j=Math.max(c*2,Math.round(_/.21));for(let I=0;I<j;I++){const G=(I+b(e,-.25,.25))/j*Math.PI*2,E=Math.cos(G),T=Math.sin(G),R=-T,q=E,W=At(n+E*s,r+T*s)+u;for(let C=0;C<3;C++){const F=(C+.5+b(e,-.18,.18))/3,V=W+h*(.14+.78*F),B=s+i*(C===2?.88:.96),N=It(n+E*B,V,r+T*B);for(let H=0;H<2;H++){const K=b(e,-.85,.85),ft=It(E*b(e,.45,.95)+R*K,b(e,-.25,.65),T*b(e,.45,.95)+q*K);ro(o,N,ft,b(e,.16,.24),b(e,.11,.16),b(e,-1.1,1.1),b(e,.015,.035),b(e,g,p))}}for(let C=0;C<2;C++){const F=W+h*(.34+.42*C+b(e,-.06,.06)),V=Math.max(.2,s-i*.94),B=It(n+E*V,F,r+T*V),N=b(e,-.75,.75),H=It(-E*b(e,.45,.9)+R*N,b(e,-.15,.55),-T*b(e,.45,.9)+q*N);ro(o,B,H,b(e,.16,.23),b(e,.11,.16),b(e,-1,1),.025,b(e,g,p))}for(const C of[-i*.62,0,i*.62]){const F=s+C+b(e,-.05,.05),V=It(n+E*F,W+h*b(e,.88,.96),r+T*F),B=It(E*b(e,-.65,.65)+R*b(e,-.75,.75),b(e,.28,.78),T*b(e,-.65,.65)+q*b(e,-.75,.75));ro(o,V,B,b(e,.17,.25),b(e,.12,.17),b(e,-1.2,1.2),.025,b(e,g,p))}}}function un(t,o,e,n,r,s,a,h,c,u=.24,g=5,p){const l=p??At(n,r),i=s*b(e,.34,.42),f=It(n,l-.18,r),w=It(n+b(e,-.14,.14),l+i*.55,r+b(e,-.14,.14)),d=It(n+b(e,-.22,.22),l+i,r+b(e,-.22,.22));Xt(t,f,w,u*1.15,u*.92,8),Xt(t,w,d,u*.92,u*.74,8);for(let v=0;v<g;v++){const y=v/g*Math.PI*2+b(e,-.35,.35),M=a*b(e,.35,.56),A=(s-i)*b(e,.44,.65),k=d.clone().add(It(Math.cos(y)*M,A,Math.sin(y)*M));Xt(t,d,k,u*.52,u*.32,7);for(let S=0;S<3;S++){const m=y+(S-1)*.65+b(e,-.22,.22),x=a*b(e,.32,.55),z=(s-i)*b(e,.18,.46),P=k.clone().add(It(Math.cos(m)*x,z,Math.sin(m)*x));Xt(t,k,P,u*.28,u*.11,5);for(let _=0;_<4;_++){const j=m+(_-1.5)*.85+e()*.3,I=It(Math.cos(j),b(e,-.15,.58),Math.sin(j)).normalize(),G=k.clone().lerp(P,.55+.45*(_/3));Mc(t,o,e,G,I,b(e,.65,1.15),b(e,.42,.68),b(e,.24,.38),7,h,c)}}}}function Xp(t,o,e,n,r,s,a,h=.34){const c=At(n,r),u=s*b(e,.33,.39),g=It(n,c-.22,r),p=It(n+b(e,-.12,.12),c+u*.54,r+b(e,-.12,.12)),l=It(n+b(e,-.18,.18),c+u,r+b(e,-.18,.18));Xt(t,g,p,h*1.18,h*.94,8),Xt(t,p,l,h*.94,h*.78,8);const i=(d,v,y)=>{for(let M=0;M<y;M++){const A=M*2.39996+e()*.65,k=b(e,-.45,.72),S=v*b(e,.08,.68),m=Math.cos(k),x=It(Math.cos(A)*m,Math.sin(k),Math.sin(A)*m),z=d.clone().addScaledVector(x,S),P=x.clone().add(It(b(e,-.35,.35),b(e,-.25,.42),b(e,-.35,.35))),_=b(e,.45,.75),j=_*b(e,.68,.86);ro(o,z,P,_,j,b(e,-1.25,1.25),_*b(e,.08,.18),b(e,1.55,1.98))}},f=7;for(let d=0;d<f;d++){const v=d/f*Math.PI*2+b(e,-.24,.24),y=d%3===0,M=a*b(e,y?.3:.42,y?.5:.64),A=(s-u)*b(e,y?.48:.28,y?.68:.52),k=l.clone().add(It(Math.cos(v)*M,A,Math.sin(v)*M));Xt(t,l,k,h*.54,h*.32,7);for(let S=0;S<4;S++){const m=v+(S-1.5)*.54+b(e,-.18,.18),x=a*b(e,.32,.56),z=(s-u)*b(e,y?.16:.04,y?.44:.34),P=k.clone().add(It(Math.cos(m)*x,z,Math.sin(m)*x));P.y=Math.max(c+4.35,P.y),Xt(t,k,P,h*.28,h*.11,5);const _=k.clone().lerp(P,.58);i(_,.95,10);for(let j=0;j<3;j++){const I=m+(j-1)*.72+b(e,-.22,.22),G=b(e,.85,1.45),E=b(e,-.18,.78),T=k.clone().lerp(P,.7+.3*(j/2)),R=T.clone().add(It(Math.cos(I)*G,E,Math.sin(I)*G));R.y=Math.max(c+4.15,R.y),Xt(t,T,R,.036,.012,4),i(R,1.05,14)}}}const w=c+s*.76;for(let d=0;d<18;d++){const v=d*2.39996+e()*.4,y=a*b(e,.14,.72),M=w+(1-y/(a*.85)*.55)*s*.19+b(e,-.4,.45);i(It(n+Math.cos(v)*y,M,r+Math.sin(v)*y),1.15,10)}}function Vo(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const h=[],c=[],u=o.length;for(let m=0;m+1<u;m++){const x=o[Math.max(0,m-1)],z=o[m],P=o[m+1],_=o[Math.min(u-1,m+2)],j=e[Math.max(0,m-1)],I=e[m],G=e[m+1],E=e[Math.min(u-1,m+2)],T=m===u-2?r+1:r;for(let R=0;R<T;R++){const q=R/r,W=q*q,C=W*q,F=(V,B,N,H)=>.5*(2*B+(-V+N)*q+(2*V-5*B+4*N-H)*W+(-V+3*B-3*N+H)*C);h.push(It(F(x.x,z.x,P.x,_.x),F(x.y,z.y,P.y,_.y),F(x.z,z.z,P.z,_.z))),c.push(Math.max(.004,F(j,I,G,E)))}}const g=h.length,p=n+1,l=[];for(let m=0;m<g;m++){const x=h[Math.max(0,m-1)],z=h[Math.min(g-1,m+1)];l.push(z.clone().sub(x).normalize())}const i=[],f=[],w=l[0],d=Math.abs(w.y)>.92?It(1,0,0):It(0,1,0);let v=w.clone().cross(d).normalize();for(let m=0;m<g;m++){const x=l[m],z=v.clone().addScaledVector(x,-v.dot(x));v=z.lengthSq()>1e-8?z.normalize():x.clone().cross(Math.abs(x.y)>.9?It(1,0,0):It(0,1,0)).normalize();const P=x.clone().cross(v).normalize();i.push(v.clone()),f.push(P)}const y=[],M=[],A=[0];for(let m=1;m<g;m++)A.push(A[m-1]+h[m].distanceTo(h[m-1]));for(let m=0;m<g;m++){const x=m/Math.max(1,g-1),z=m===0?c[1]-c[0]:m===g-1?c[g-1]-c[g-2]:(c[m+1]-c[m-1])*.5,P=m===0?Math.max(1e-4,A[1]-A[0]):m===g-1?Math.max(1e-4,A[g-1]-A[g-2]):Math.max(1e-4,(A[m+1]-A[m-1])*.5),_=z/P,j=[],I=[];for(let G=0;G<=n;G++){const E=G/n*Math.PI*2,T=Math.cos(E),R=Math.sin(E),q=i[m].clone().multiplyScalar(T).addScaledVector(f[m],R),W=s>0?1+s*(.62*Math.sin(E*5+a+x*4.2)+.38*Math.cos(E*3-a*1.3+x*6.5)):1,C=c[m]*W,F=h[m].clone().addScaledVector(q,C),V=q.clone().addScaledVector(l[m],-_).normalize();j.push(F0(F)),I.push(F0(V))}y.push(j),M.push(I)}const k=t.vertexCount;for(let m=0;m<g;m++){const x=A[m];for(let z=0;z<=n;z++)t.vertex(y[m][z],M[m][z],z/n*(2*Math.PI*c[m]),x)}for(let m=0;m+1<g;m++)for(let x=0;x<n;x++){const z=k+m*p+x,P=k+m*p+x+1,_=k+(m+1)*p+x,j=k+(m+1)*p+x+1;t.tri(z,P,j),t.tri(z,j,_)}const S=(m,x)=>{const z=x?l[m]:l[m].clone().negate(),P=F0(z),_=h[m].clone().addScaledVector(z,x?c[m]*.25:0),j=t.vertex(F0(_),P,0,0),I=t.vertexCount;for(let G=0;G<n;G++)t.vertex(y[m][G],P,0,0);for(let G=0;G<n;G++){const E=(G+1)%n;x?t.tri(j,I+G,I+E):t.tri(j,I+E,I+G)}};S(0,!1),S(g-1,!0)}function I1(t,o,e,n,r,s,a){const h=n.clone().normalize(),c=e.clone(),u=e.clone().addScaledVector(h,.1),g=e.clone().addScaledVector(h,.23),p=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Vo(t,[c,u,g,p,l],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+b(o,-.28,.28),w=g.clone().add(It(Math.cos(f)*s*.32,-.03,Math.sin(f)*s*.32)),d=w.clone().add(It(Math.cos(f)*s*.56,b(o,.02,.09),Math.sin(f)*s*.56)),v=d.clone().add(It(Math.cos(f)*s*.22,.05,Math.sin(f)*s*.22));Vo(t,[w,d,v],[s*.46,s*.4,s*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+b(o,-.32,.32),w=s*b(o,.22,.68),d=p.clone().add(It(Math.cos(f)*w,b(o,-.05,.04),Math.sin(f)*w)),v=b(o,.22,.42),y=b(o,.06,.18),M=d.clone().add(It(Math.cos(f)*y*.68,v*.52,Math.sin(f)*y*.68)),A=M.clone().add(It(Math.cos(f+b(o,-.3,.3))*y*.36,v*.48,Math.sin(f+b(o,-.3,.3))*y*.36)),k=b(o,.02,.03);if(Vo(t,[d,M,A],[k,k*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),m=b(o,.14,.24),x=M.clone().add(It(Math.cos(S)*m*.55,m*.84,Math.sin(S)*m*.55));Vo(t,[M,M.clone().lerp(x,.55),x],[k*.55,k*.35,.006],6,1)}}}function Zp(t,o,e,n){const r=At(e,n),s=(f,w,d)=>It(e+f,r+w,n+d),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Vo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const w=f/5*Math.PI*2+b(o,-.22,.22),d=s(Math.cos(w)*.26,-.18,Math.sin(w)*.26),v=s(Math.cos(w)*.18,.12,Math.sin(w)*.18),y=s(Math.cos(w)*.09,.48,Math.sin(w)*.09);Vo(t,[d,v,y],[.105,.078,.032],10,2)}const c=a[a.length-1];Vo(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const u=[c.clone().add(It(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Vo(t,u,[.158,.136,.122,.114,.124],12,3,.05,.9),I1(t,o,u[4],It(.06,1,-.05),.124,.182,8);const g=[u[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Vo(t,g,[.106,.092,.1],12,2,.06,2.1),I1(t,o,g[2],It(.26,.95,.14),.1,.154,7);const p=[c.clone().add(It(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Vo(t,p,[.152,.132,.118,.11,.12],12,3,.05,1.7),I1(t,o,p[4],It(-.08,1,.06),.12,.176,8);const l=[c.clone().add(It(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Vo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),I1(t,o,l[3],It(-.18,.98,.12),.1,.152,7);const i=[c.clone().add(It(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Vo(t,i,[.132,.112,.1,.108],12,3,.05,3.6),I1(t,o,i[3],It(-.04,.98,-.18),.108,.156,7)}function Kp(t,o,e,n,r,s,a){const h=At(r,s),c=[It(r,h-.2,s),It(r,h+a*.35,s),It(r,h+a*.72,s),It(r,h+a,s)];Vo(t,c,[.3,.22,.12,.028],12,3);const u=19;for(let p=0;p<u;p++){const l=p/(u-1),i=h+kt(2.4,a-.18,l),f=kt(3.45,.38,Math.pow(l,.9)),w=p<7?8:p<14?7:6,d=p*.68;for(let v=0;v<6;v++){const y=d+v/6*Math.PI*2+b(n,-.18,.18),M=It(r+Math.cos(y)*.14,i-.04,s+Math.sin(y)*.14),A=It(Math.cos(y)*.85,.52,Math.sin(y)*.85);ro(e,M,A,kt(.64,.28,l),kt(.24,.13,l),b(n,-.45,.45),.035,b(n,.08,.24))}for(let v=0;v<w;v++){const y=d+v/w*Math.PI*2+b(n,-.07,.07),M=Math.cos(y),A=Math.sin(y),k=-A,S=M,m=It(r,i,s),x=It(r+M*f*.56,i-f*.06,s+A*f*.56),z=It(r+M*f,i+f*.19,s+A*f);Xt(t,m,x,kt(.052,.02,l),kt(.032,.012,l),5),Xt(o,m.clone().lerp(x,.18),x.clone().add(It(0,.03,0)),kt(.14,.06,l),kt(.11,.045,l),6),Xt(o,x.clone().add(It(0,.03,0)),z.clone().add(It(0,.04,0)),kt(.11,.045,l),kt(.042,.018,l),6);const P=Math.max(5,Math.round(f*4.2));for(let _=1;_<=P;_++){const j=_/P,I=j<.56?m.clone().lerp(x,j/.56):x.clone().lerp(z,(j-.56)/.44),G=kt(1,.58,j*.72)*kt(1,.48,l);for(const E of[-1,1]){const T=It(M*.64+k*E*.74,b(n,.24,.58),A*.64+S*E*.74);ro(e,I,T,b(n,.34,.48)*G,b(n,.14,.2)*G,b(n,-.55,.55),.03,b(n,.08,.3));const R=It(M*.42+k*E*.46,b(n,.72,1.08),A*.42+S*E*.46);ro(e,I.clone().add(It(0,.03,0)),R,b(n,.24,.36)*G,b(n,.11,.16)*G,b(n,-.7,.7),.025,b(n,.1,.34))}}for(let _=0;_<4;_++){const j=It(M*.78+k*(_-1.5)*.36,b(n,.55,.98),A*.78+S*(_-1.5)*.36);ro(e,z,j,kt(.38,.2,l),kt(.15,.09,l),b(n,-.45,.45),.025,b(n,.1,.32))}}}const g=It(r,h+a-.22,s);Xt(o,g,g.clone().add(It(0,.65,0)),.075,.014,6);for(let p=0;p<10;p++){const l=p*2.39996+n()*.22,i=g.clone().add(It(Math.cos(l)*.05,p*.06,Math.sin(l)*.05)),f=It(Math.cos(l)*.32,1,Math.sin(l)*.32);ro(e,i,f,b(n,.26,.38),b(n,.1,.15),b(n,-.45,.45),.02,b(n,.08,.28))}}function Jp(t,o,e,n,r,s,a,h,c){const u=At(n,r),g=b(e,-.07,.07),p=b(e,-.07,.07),l=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],w=[.94,.98,.94,.82,.64,.38,.18],d=[];for(let m=0;m<f.length;m++){const x=f[m],z=m===0?u-.22:u+s*x,P=n+g*x,_=r+p*x,j=a*w[m],I=[];for(let G=0;G<i;G++){const E=G/i*Math.PI*2+l*.25,T=1+.08*Math.sin(E*2+l+x*3.1)+.05*Math.cos(E*3-l*1.4+x*4.5),R=j*T;I.push([P+Math.cos(E)*R,z,_+Math.sin(E)*R])}d.push(I)}for(let m=0;m+1<d.length;m++){const x=d[m],z=d[m+1];for(let P=0;P<i;P++){const _=(P+1)%i;t.quad(x[_],x[P],z[P],z[_])}}const v=[n+g*.97,u+s*.97,r+p*.97],y=d[d.length-1],M=[0,1,0],A=t.vertex(v,M,0,0);for(let m=0;m<i;m++){const x=(m+1)%i,z=t.vertex(y[x],M,0,0),P=t.vertex(y[m],M,0,0);t.tri(A,z,P)}const k=12;for(let m=0;m<k;m++){const x=.06+m/(k-1)*.88,z=u+s*x,P=n+g*x,_=r+p*x,j=x<.36?kt(.95,.98,x/.36):kt(.98,.22,Math.pow((x-.36)/.64,1.25)),I=a*j,G=8;for(let E=0;E<G;E++){const T=l+m*.48+E/G*Math.PI*2+b(e,-.18,.18),R=Math.cos(T),q=Math.sin(T),C=R*h+q*c>-.15?4:1,F=It(P+R*I*.9,z,_+q*I*.9),V=-q,B=R;for(let N=0;N<C;N++){const H=F.clone().add(It(V*b(e,-.16,.16)+R*b(e,-.04,.05),b(e,-.2,.22),B*b(e,-.16,.16)+q*b(e,-.04,.05))),K=It(R*b(e,.36,.72)+V*b(e,-.34,.34),b(e,.65,1.08),q*b(e,.36,.72)+B*b(e,-.34,.34)),ft=kt(.37,.23,x)*b(e,.84,1.18),gt=ft*b(e,.44,.58);ro(o,H,K,ft,gt,b(e,-.75,.75),ft*.09,b(e,.1,.46))}}}const S=It(n+g*.94,u+s*.92,r+p*.94);for(let m=0;m<12;m++){const x=m*2.39996+e()*.35,z=a*b(e,.06,.24),P=S.clone().add(It(Math.cos(x)*z,b(e,-.14,.16),Math.sin(x)*z)),_=It(Math.cos(x)*b(e,.28,.55),b(e,.75,1.05),Math.sin(x)*b(e,.28,.55)),j=b(e,.23,.33);ro(o,P,_,j,j*b(e,.46,.6),b(e,-.8,.8),j*.09,b(e,.12,.44))}}function j2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),h=o(t.base.steel),c=o(t.base.ceramicWhite),u=At(e,n)+s;Xt(a,It(e,u-.18-s,n),It(e,u+.04,n),.075,.075,8),X0(a,e,n,1,0,-.14,.14,-.14,.14,u-.02,u+.035);for(const f of[-.1,.1])for(const w of[-.1,.1])Xt(h,It(e+f,u+.03,n+w),It(e+f,u+.055,n+w),.012,.012,6);const g=u+r-.56;Xt(a,It(e,u+.035,n),It(e,u+.52,n),.095,.068,10),Xt(a,It(e,u+.52,n),It(e,g,n),.056,.038,10),Xt(a,It(e,u+.49,n),It(e,u+.55,n),.088,.078,10);const p=g+.09,l=p+.28,i=l+.19;Xt(a,It(e,g,n),It(e,p,n),.065,.14,6),Xt(c,It(e,p,n),It(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const w=f/6*Math.PI*2;Xt(a,It(e+Math.cos(w)*.142,p,n+Math.sin(w)*.142),It(e+Math.cos(w)*.202,l,n+Math.sin(w)*.202),.011,.011,4)}Xt(a,It(e,l,n),It(e,i,n),.25,.025,6),Xt(a,It(e,i,n),It(e,i+.08,n),.024,.008,6)}function q2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),h=At(e,n);kc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const c=.074;kc(s,e,h,n,[[c,.01],[c,r*.34],[c,r*.69],[c,r-.042],[c*.94,r-.022],[c*.72,r-.007],[c*.36,r],[0,r+.004]],20,1,r)}function D2(t,o,e){const n=o(t.base.painted),r=o(t.base.lifeRing),s=o(t.redStripe),a=o(t.base.ironBlack),h=o(t.base.steel),{pivot:c,frame:u,rest:g,pivY:p,restY:l,armLen:i,angle:f,start:w,halfWidth:d}=e,{ax:v,az:y,cx:M,cz:A,ox:k,oz:S}=u;X0(a,c[0],c[1],v,y,-.21,.21,-.19,.19,p-.12,p+.08),X0(n,c[0],c[1],v,y,-.19,.19,-.17,.17,p+.08,p+1.04),X0(r,c[0],c[1],v,y,-.2,.2,-.18,.18,p+1.04,p+1.12),Xt(h,It(c[0]-y*.17,p+.95,c[1]+v*.17),It(c[0]-y*.25,p+.95,c[1]+v*.25),.075,.068,12);const m=p+.95,x=Math.cos(f),z=Math.sin(f),P=f>0?0:(l-p)/Math.max(.1,i),_=(H,K,ft)=>[k+v*(H*x-K*z)+M*ft,m+H*z+K*x+H*P,S+y*(H*x-K*z)+A*ft],j=2,I=2+i-w,G=_(w,-.045,-d),E=_(i,-.045,-d),T=_(i,-.045,d),R=_(w,-.045,d),q=_(w,.045,-d),W=_(i,.045,-d),C=_(i,.045,d),F=_(w,.045,d);s.quadUV(R,T,C,F,[j,0],[I,0],[I,.09],[j,.09]),s.quadUV(E,G,q,W,[I,0],[j,0],[j,.09],[I,.09]),s.quadUV(F,C,W,q,[j,0],[I,0],[I,.05],[j,.05]),s.quadUV(G,E,T,R,[j,0],[I,0],[I,.05],[j,.05]),s.quadUV(T,E,W,C,[I,0],[I+.05,0],[I+.05,.09],[I,.09]),s.quadUV(G,R,F,q,[j,0],[j+.05,0],[j+.05,.09],[j,.09]);const[V,B]=g,N=At(V,B);X0(h,V,B,v,y,-.11,.11,-.11,.11,N-.1,N+.025),X0(r,V,B,v,y,-.04,.04,-.04,.04,N+.025,N+.91),Xt(r,It(V,N+.9,B),It(V+M*.075,N+1.03,B+A*.075),.018,.014,6),Xt(r,It(V,N+.9,B),It(V-M*.075,N+1.03,B-A*.075),.018,.014,6),X0(a,V,B,v,y,-.09,-.04,-.04,.04,N+.52,N+.64)}function Qp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),c=o(t.base.ceramicWhite),u=o(t.base.lifeRing),g=e.length,p=e.width,l=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),w=-f,d=i,v=g*.31,y=At(e.x-i*v,e.z-f*v),M=At(e.x+i*v,e.z+f*v),A=Qt=>kt(y,M,Qt/(2*v)+.5),k=(Qt,Ht,Ae)=>[e.x+i*Qt+w*Ae,A(Qt)+Ht,e.z+f*Qt+d*Ae],S=(Qt,Ht,Ae,$t,se)=>[k(Qt,se,Ae),k(Ht,se,Ae),k(Ht,se,$t),k(Qt,se,$t)],m=(Qt,Ht,Ae=!0)=>{const $t=Ht.length,se=Ht[0].length,De=Array.from({length:$t},()=>Array.from({length:se},()=>[0,0,0])),Fe=(Ut,st,yt)=>{const vt=Ht[Ut+1][st],_t=Ht[Ut][st],Nt=Ht[Ut+1][yt],Rt=_t[0]-vt[0],Ft=_t[1]-vt[1],ae=_t[2]-vt[2],Jt=Nt[0]-vt[0],ce=Nt[1]-vt[1],oe=Nt[2]-vt[2],we=Ft*oe-ae*ce,de=ae*Jt-Rt*oe,Ue=Rt*ce-Ft*Jt;for(const[xe,te]of[[Ut+1,st],[Ut,st],[Ut,yt],[Ut+1,yt]])De[xe][te][0]+=we,De[xe][te][1]+=de,De[xe][te][2]+=Ue};for(let Ut=0;Ut+1<$t;Ut++)for(let st=0;st+1<se;st++)Fe(Ut,st,st+1);const Re=Qt.vertexCount;for(let Ut=0;Ut<$t;Ut++)for(let st=0;st<se;st++){const yt=De[Ut][st],vt=Math.hypot(yt[0],yt[1],yt[2])||1;Qt.vertex(Ht[Ut][st],[yt[0]/vt,yt[1]/vt,yt[2]/vt],Ut/Math.max(1,$t-1),st/Math.max(1,se-1))}for(let Ut=0;Ut+1<$t;Ut++)for(let st=0;st+1<se;st++){const yt=Re+(Ut+1)*se+st,vt=Re+Ut*se+st,_t=Re+Ut*se+(st+1),Nt=Re+(Ut+1)*se+(st+1);Qt.tri(yt,vt,_t),Qt.tri(yt,_t,Nt)}if(Ae)for(let Ut=0;Ut+1<$t;Ut++)Qt.quad(Ht[Ut+1][se-1],Ht[Ut][se-1],Ht[Ut][0],Ht[Ut+1][0]);const Kt=(Ut,st)=>{let yt=0,vt=0,_t=0;for(const Jt of Ut)yt+=Jt[0],vt+=Jt[1],_t+=Jt[2];const Nt=[yt/se,vt/se,_t/se],Rt=st?[i,0,f]:[-i,0,-f],Ft=Qt.vertex(Nt,Rt,0,0),ae=Qt.vertexCount;for(let Jt=0;Jt<se;Jt++){const ce=st?$t-1:0,oe=De[ce][Jt],we=Math.hypot(oe[0],oe[1],oe[2])||1;let de=Rt[0]*.65+oe[0]/we*.35,Ue=Rt[1]*.65+oe[1]/we*.35,xe=Rt[2]*.65+oe[2]/we*.35;const te=Math.hypot(de,Ue,xe)||1;Qt.vertex(Ut[Jt],[de/te,Ue/te,xe/te],0,0)}for(let Jt=0;Jt<se;Jt++){const ce=(Jt+1)%se;st?Qt.tri(Ft,ae+Jt,ae+ce):Qt.tri(Ft,ae+ce,ae+Jt)}};Kt(Ht[0],!1),Kt(Ht[$t-1],!0)},x=(Qt,Ht,Ae,$t,se,De,Fe,Re,Kt,Ut,st,yt,vt)=>[k(Qt,Ht,-Ae),k(Qt,$t,-se),k(Qt,De,-Fe),k(Qt,Re,-Kt),k(Qt,Ut,-st),k(Qt,yt,-vt),k(Qt,yt,vt),k(Qt,Ut,st),k(Qt,Re,Kt),k(Qt,De,Fe),k(Qt,$t,se),k(Qt,Ht,Ae)],z=l>1.53,P=l<=1.47,_=z?.325:.295,j=.2,I=p*.5,G=g*.5,E=z?.24:.2,T=z?.92:.83,R=z?.86:.76,q=z?.66:.57,W=z?.92:P?.86:.81;for(const Qt of[-1,1]){const Ht=Qt*v,Ae=A(Ht)+_;for(const $t of[-1,1]){const se=$t*(I-.018),De=se-$t*j,Fe=It(e.x+i*Ht+w*De,Ae,e.z+f*Ht+d*De),Re=It(e.x+i*Ht+w*se,Ae,e.z+f*Ht+d*se);Xt(s,Fe,Re,_,_,18);const Kt=se+$t*.016,Ut=De-$t*.035;Xt(h,It(e.x+i*Ht+w*Ut,Ae+.022,e.z+f*Ht+d*Ut),It(e.x+i*Ht+w*Kt,Ae+.022,e.z+f*Ht+d*Kt),_*1.13,_*1.09,16);const st=It(e.x+i*Ht+w*(se-$t*.006),Ae,e.z+f*Ht+d*(se-$t*.006)),yt=It(e.x+i*Ht+w*(se+$t*.015),Ae,e.z+f*Ht+d*(se+$t*.015));Xt(a,st,yt,_*.68,_*.6,16);const vt=It(e.x+i*Ht+w*(se+$t*.022),Ae,e.z+f*Ht+d*(se+$t*.022));Xt(h,yt,vt,_*.22,_*.16,10)}}hs(h,S(-G+.14,G-.14,-I+.16,I-.16,E-.04),S(-G+.1,G-.1,-I+.1,I-.1,E+.08)),n.seed=e.seed;const C=G*.43,F=P||z?-G+.28:-G*.64,V=kt(C,G-.22,.38),B=kt(C,G-.16,.74),N=[x(-G,E+.1,I*.64,E+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),x(-G+.13,E+.03,I*.82,E+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),x(F,E,I*.89,E+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),x(kt(F,C,.34),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),x(kt(F,C,.72),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),x(C,E,I*.89,E+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),x(V,E+.01,I*.88,E+.07,I*.96,.51,I*.98,kt(R,q,.3)-.05,I*.93,kt(R,q,.28),I*.84,kt(R,q,.24)+.048,I*.56),x(B,E+.02,I*.84,E+.08,I*.92,.47,I*.94,kt(R,q,.74)-.04,I*.88,kt(R,q,.74)+.01,I*.78,kt(R,q,.72)+.045,I*.5),x(G-.13,E+.04,I*.76,E+.1,I*.86,.44,I*.89,q-.02,I*.82,q+.025,I*.72,q+.04,I*.44),x(G,E+.09,I*.58,E+.15,I*.69,.41,I*.74,q-.07,I*.68,q-.03,I*.58,q-.015,I*.34)];m(n,N,!0);const H=G*.06,K=z?-G+.34:P?-G+.42:-G*.44,ft=kt(K,H,.52),gt=z?-G+.14:P?-G+.16:-G*.64,Wt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ot=l-.06,he=(Qt,Ht,Ae,$t,se,De,Fe)=>[k(Qt,Ht,-se),k(Qt,Ae,-De),k(Qt,$t,-Fe),k(Qt,$t,Fe),k(Qt,Ae,De),k(Qt,Ht,se)],Et=kt(T,Ot,.54),re=kt(Tt,Ct,.46)+.025;m(r,[he(gt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),he(kt(gt,K,.65),T-.02,kt(T,Ot,.48),kt(T,Ot,.82),Tt*.94,re*.94,Ct*.96),he(K+.06,T-.02,Et,Ot-.008,Tt,re,Ct),he(ft,T-.02,Et+.01,Ot+.006,Tt,re+.01,Ct+.008),he(H-.04,T-.02,Et,Ot-.01,Tt*.98,re*.98,Ct*.98),he(kt(H,Wt,.58),T-.02,kt(T,Ot,.36),kt(T,Ot,.56),Tt*.94,Tt*.86,Ct*.95),he(Wt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const ye=(Qt,Ht,Ae,$t,se)=>[k(Qt,Ht-.018,-$t),k(Qt,Ht,-$t*.94),k(Qt,kt(Ht,Ae,.68),-kt($t,se,.55)),k(Qt,Ae,-se),k(Qt,Ae,se),k(Qt,kt(Ht,Ae,.68),kt($t,se,.55)),k(Qt,Ht,$t*.94),k(Qt,Ht-.018,$t)];m(n,[ye(K-.04,Ot-.018,l-.038,Ct*.98,jt*.92),ye(K+.18,Ot+.002,l-.006,Ct+.014,jt+.02),ye(ft,Ot+.012,l+.008,Ct+.018,jt+.025),ye(H-.16,Ot+.004,l-.008,Ct+.012,jt+.015),ye(H+.04,Ot-.02,l-.044,Ct*.97,jt*.9)],!0);for(const Qt of[-1,1]){const Ht=Qt*(Tt*.85),Ae=Qt*(Ct*.96),$t=Qt*(Tt*.96),se=Qt*(Ct*.98);Xt(n,It(...k(Wt,T-.01,Ht)),It(...k(H,Ot,Ae)),.032,.026,8);const De=kt(K,H,.5);Xt(h,It(...k(De,T-.01,$t)),It(...k(De,Ot,se)),.03,.026,8),Xt(n,It(...k(gt+.05,T-.01,$t)),It(...k(K+.04,Ot,se)),.052,.042,8);const Fe=C-.16,Re=It(...k(Fe,T+.01,Qt*(I*.91))),Kt=It(...k(Fe-.03,T+.048,Qt*(I+.1)));Xt(h,Re,Kt,.016,.014,6);const Ut=Math.min(Qt*(I+.03),Qt*(I+.14)),st=Math.max(Qt*(I+.03),Qt*(I+.14)),yt=Math.min(Qt*(I+.045),Qt*(I+.125)),vt=Math.max(Qt*(I+.045),Qt*(I+.125));hs(n,S(Fe-.08,Fe+.02,Ut,st,T+.018),S(Fe-.06,Fe+.01,yt,vt,T+.095))}hs(h,S(G-.09,G-.002,-.44,.44,E+.08),S(G-.1,G+.004,-.4,.4,E+.18)),hs(h,S(G-.09,G+.005,-.33,.33,q-.155),S(G-.11,G-.008,-.3,.3,q-.055));for(const Qt of[-1,1]){const Ht=Qt*.33,Ae=Qt*(I*.77),$t=Qt*(I*.95),se=Math.min(Ht,Ae),De=Math.max(Ht,Ae),Fe=q-.135,Re=q-.048;hs(h,S(G-.11,G+.002,se,De,Fe-.014),S(G-.13,G-.012,se,De,Re+.014));const Kt=Qt>0?[k(G+.008,Fe,Ht),k(G-.045,Fe+.01,Ae)]:[k(G-.045,Fe+.01,Ae),k(G+.008,Fe,Ht)],Ut=Qt>0?[k(G-.012,Re,Ht),k(G-.07,Re+.015,Ae)]:[k(G-.07,Re+.015,Ae),k(G-.012,Re,Ht)];c.quad(Kt[1],Kt[0],Ut[0],Ut[1]);const st=k(G-.045,Fe+.01,Ae),yt=k(G-.23,Fe+.042,$t),vt=k(G-.07,Re+.015,Ae),_t=k(G-.26,Re+.048,$t);Qt>0?c.quad(yt,st,vt,_t):c.quad(st,yt,_t,vt);const Nt=Qt*(I*.81),Rt=Qt*(I*.965),Ft=W-.21,ae=W-.09,Jt=Math.min(Ht,Nt),ce=Math.max(Ht,Nt);hs(h,S(-G-.006,-G+.08,Jt,ce,Ft-.012),S(-G+.006,-G+.095,Jt,ce,ae+.012));const oe=k(-G-.01,Ft,Ht),we=k(-G+.042,Ft+.01,Nt),de=k(-G+.01,ae,Ht),Ue=k(-G+.064,ae+.01,Nt);Qt>0?u.quad(oe,we,Ue,de):u.quad(we,oe,de,Ue);const xe=k(-G+.23,Ft+.025,Rt),te=k(-G+.24,ae+.025,Rt);Qt>0?u.quad(we,xe,te,Ue):u.quad(xe,we,Ue,te)}hs(h,S(-G-.002,-G+.09,-I*.6,I*.6,E+.08),S(-G+.008,-G+.1,-I*.64,I*.64,E+.17)),hs(c,S(G-.025,G+.01,-.23,.23,E+.16),S(G-.03,G+.008,-.23,.23,E+.255)),hs(c,S(-G-.01,-G+.025,-.23,.23,E+.2),S(-G-.008,-G+.03,-.23,.23,E+.295))}function Nr(t,o,e,n,r,s,a,h,c,u,g){const p=e(t),l=e(o.base.ironBlack),i=e(o.tyre),f=-a,w=s,d=g??At(n,r),v=h*.5,y=c*.5;for(const A of[-1,1])for(const k of[-1,1]){const S=n+s*A*(v-.16)+f*k*(y-.16),m=r+a*A*(v-.16)+w*k*(y-.16);Xt(i,It(S-s*.03,d+.1,m-a*.03),It(S+s*.03,d+.1,m+a*.03),.1,.1,8)}const M=(A,k,S)=>[n+s*A+f*S,d+k,r+a*A+w*S];hs(p,[M(-v+.07,.18,-y+.07),M(v-.07,.18,-y+.07),M(v-.07,.18,y-.07),M(-v+.07,.18,y-.07)],[M(-v+.02,u-.16,-y+.02),M(v-.02,u-.16,-y+.02),M(v-.02,u-.16,y-.02),M(-v+.02,u-.16,y-.02)]),X0(p,n,r,s,a,-v-.02,v+.02,-y-.02,y+.02,d+u-.16,d+u-.08),hs(p,[M(-v,u-.08,-y),M(v,u-.08,-y),M(v,u-.08,y),M(-v,u-.08,y)],[M(-v+.1,u,-y+.08),M(v-.1,u,-y+.08),M(v-.1,u,y-.08),M(-v+.1,u,y-.08)]);for(const A of[-1,1])Xt(l,It(n+s*A*(v-.02),d+u*.56,r+a*A*(v-.02)),It(n+s*A*(v+.07),d+u*.56,r+a*A*(v+.07)),.032,.028,6);X0(l,n,r,s,a,-v*.6,v*.6,y+.01,y+.05,d+u-.14,d+u-.1)}function tu(t,o,e,n,r,s){const a=o(t.greenIgloo),h=o(t.base.ironBlack),c=o(t.base.steel),u=At(e,n);Xt(h,It(e,u-.08,n),It(e,u+.1,n),.74,.72,12);const g=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<g.length;f++)Xt(a,It(e,u+g[f][0],n),It(e,u+g[f+1][0],n),g[f][1],g[f+1][1],12);Xt(c,It(e,u+1.63,n),It(e,u+1.78,n),.06,.04,8);const p=Math.hypot(r,s)||1,l=r/p,i=s/p;Xt(h,It(e+l*.56,u+1.16,n+i*.56),It(e+l*.69,u+1.2,n+i*.69),.14,.13,10)}function eu(t,o,e,n,r,s){const a=o(t.base.timberBench),h=o(t.base.ironBlack),c=At(e,n),u=Math.hypot(r,s)||1,g=r/u,l=s/u,i=-g,f=1.55;for(let w=0;w<4;w++){const d=-.15+w*.105;X0(a,e,n,l,i,-f*.5,f*.5,d-.044,d+.044,c+.425,c+.458)}for(let w=0;w<3;w++){const d=-.22-w*.025,v=c+.54+w*.115;X0(a,e,n,l,i,-f*.5,f*.5,d-.016,d+.016,v,v+.088)}for(const w of[-f*.5+.14,f*.5-.14])X0(h,e,n,l,i,w-.024,w+.024,.15,.2,c-.08,c+.44),X0(h,e,n,l,i,w-.024,w+.024,-.25,-.2,c-.08,c+.86),X0(h,e,n,l,i,w-.02,w+.02,-.22,.19,c+.39,c+.43),X0(h,e,n,l,i,w-.022,w+.022,-.22,.18,c+.61,c+.645),X0(h,e,n,l,i,w-.018,w+.018,.14,.18,c+.43,c+.62)}function ou(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.base.ceramicWhite),c=o(t.base.ironBlack),u=o(t.carGlass),g=At(e,n),p=Math.hypot(r,s)||1,l=r/p,i=s/p,f=i,w=-l,d=3.25;Xt(a,It(e,g-.15,n),It(e,g+d,n),.042,.036,10);const v=g+.84,y=g+2.28;X0(a,e,n,f,w,-.37,.37,.04,.072,v-.02,y+.02),X0(h,e,n,f,w,-.34,.34,.072,.08,v,y),X0(h,e,n,f,w,-.34,.34,.032,.04,v,y),X0(c,e,n,f,w,-.055,.055,.02,.14,g+2.7,g+2.79);const M=g+d;Xt(c,It(e,M-.02,n),It(e+l*.42,M+.13,n+i*.42),.034,.028,6);const A=e+l*.44,k=n+i*.44,S=M+.14,m=(x,z,P)=>[A+f*x+l*P,S+z+P*.3,k+w*x+i*P];hs(c,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),hs(u,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),hs(h,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function su(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.disabledBlue),c=o(t.sign("wheelchair")),u=At(e,n),g=Math.hypot(r,s)||1,p=r/g,l=s/g,i=l,f=-p,w=2.15;Xt(a,It(e,u-.14,n),It(e,u+w,n),.032,.03,12);const d=.25,v=u+w-.5,y=u+w;X0(a,e,n,i,f,-d,d,.024,.042,v,y),X0(h,e,n,i,f,-.242,d-.008,.042,.05,v+.008,y-.008);const M=(k,S,m)=>[e+i*k+p*m,S,n+f*k+l*m],A=d-.008;c.quadUV(M(-A,v+.008,.052),M(A,v+.008,.052),M(A,y-.008,.052),M(-A,y-.008,.052),[0,0],[1,0],[1,1],[0,1])}function nu(t,o){var u;const e=Zt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),c=Cc(e,.55,(g,p,l,i,f)=>Xt(n,g,p,l,i,f),(g,p,l,i,f,w,d)=>Bc(h,g,p,l,i,f,w,d));{const[g,p]=fc,l=.16;T2(a,h,e,g,p,4.45,.85,.78,36,l,.14,.4);const i=gn.island.tallPalm;pn(r,s,h,e,i.x,i.z,i.height,18);const f=gn.island.euphorbia;Op(n,s,e,f.x,f.z,f.height,l);for(const w of gn.island.plants){const[d,v]=w.at;$a(r,s,h,e,d,v,w.scale,l)}for(const[w,d,v]of[[g+1.55,p-1.25,.95],[g-1.35,p+1.85,.85],[g+2,p+.15,.8]])Mi(n,h,e,w,d,v,l)}{const g=gn.centreRowPalms.items,p=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<rr.length;S++){const[m,x]=rr[S],z=(u=g[S])==null?void 0:u.at,P=Number.isFinite(m)?m:z?z[0]:-80,_=Number.isFinite(x)?x:z?z[1]:-30;pn(r,s,h,e,P,_,p[S%p.length],16)}Yp(a,h,e);const l=Aa.junctionLawn,[i,f]=k0(l.pollardedTree.s,l.pollardedTree.o);Zp(n,e,i,f);{const[S,m]=k0(129.6,-6.4),x=At(S,m),z=(G,E,T)=>It(S+G,x+E,m+T);Vo(n,[z(0,-.18,0),z(.05,.55,.04),z(.09,1.25,-.02),z(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=z(.02,1.85,-.06),_=[.2,1.85,3.45,5.05];for(const G of _){const E=b(e,.95,1.35),T=P.clone().add(It(Math.cos(G)*E*.55,b(e,.45,.72),Math.sin(G)*E*.55)),R=P.clone().add(It(Math.cos(G)*E,b(e,.95,1.32),Math.sin(G)*E));Vo(n,[P,T,R],[.095,.062,.028],8,2),Ua(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=b(e,-.25,.85),F=Math.cos(C),V=It(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),B=R.clone().addScaledVector(V,b(e,.12,.58)),N=b(e,.24,.36);ro(h,B,V,N,N*.58,b(e,-1,1),.03,b(e,.38,.78))}}Ua(a,S,x+3.2,m,.92,.42,.92,10,6);for(let G=0;G<26;G++){const E=G*2.39996+e()*.35,T=b(e,.15,1.45),R=It(S+Math.cos(E)*T,x+b(e,2.85,3.68),m+Math.sin(E)*T),q=It(Math.cos(E)*.75,b(e,.1,.85),Math.sin(E)*.75),W=b(e,.24,.38);ro(h,R,q,W,W*.56,b(e,-1.1,1.1),.03,b(e,.4,.8))}const[j,I]=k0(129.1,-7.2);Oa(s,h,e,j,I,.52)}const[w,d]=k0(l.featheryTree.s,l.featheryTree.o);un(n,h,e,w,d,4.6,2.1,.34,.74,.18,5);const[v,y]=k0(l.birdOfParadise.s,l.birdOfParadise.o);Oa(s,h,e,v,y,.8);const[M,A]=Aa.junctionLantern.at,k=Math.max(.14,yi(M,A)+.055-At(M,A));j2(t,o,M,A,Aa.junctionLantern.height,k);for(const S of gn.westStripTrees.items){const[m,x]=S.at,z=yi(m,x);S.kind==="palm"?pn(r,s,h,e,m,x,9.4*S.scale,16,z):un(n,h,e,m,x,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,z)}for(const[S,m]of[[10,24],[32,46],[54,68],[82,95]])Cr(a,n,h,e,[kn(S,3.65),kn(m,3.65)],.55,.65,!1,0,.16,.38,yi)}{const g=o(t.plaster),p=o(t.base.timberDark),l=o(t.base.ironBlack),i=-42.75,f=-41.25,w=7.75,[d,v]=ho(0,0),[y,M]=ho(0,-1),A=Math.hypot(y-d,M-v)||1,k=(y-d)/A,S=(M-v)/A,m=(E,T)=>{const R=Math.abs(T-E),q=[],W=Math.max(2,Math.round(R/4));for(let N=0;N<=W;N++)q.push(ho(kt(E,T,N/W),w));i1(a,h,e,q,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,F=T-.4;if(F<=C)return;const B=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<B;N++){const H=B>1?N/(B-1):.5,K=kt(C,F,H),ft=N===0||N===B-1,gt=ft?.04:b(e,0,.16),[Wt,Tt]=ho(K,w+gt),Ct=5.1+.55*Math.sin(K*.14+.5)+.32*Math.cos(K*.33)+b(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ot=ft?.6:b(e,.6,.7);Jp(a,h,e,Wt,Tt,jt,Ot,k,S)}};m(-98,i-.38),m(f+.38,-11.2);{const E=ho(i,w),T=ho(f,w),R=T[0]-E[0],q=T[1]-E[1],W=Math.hypot(R,q)||1,C=R/W,F=q/W,V=ho((i+f)*.5,w),B=At(V[0],V[1]);for(const H of[i-.18,f+.18]){const[K,ft]=ho(H,w-.1),gt=At(K,ft);X0(g,K,ft,C,F,-.18,.18,-.2,.2,gt-.16,gt+2.28),X0(g,K,ft,C,F,-.22,.22,-.24,.24,gt+2.28,gt+2.36)}const N=9;for(let H=0;H<N;H++){const K=kt(-W*.48,W*.48,H/N),ft=kt(-W*.48,W*.48,(H+.86)/N);X0(p,V[0],V[1],C,F,K,ft,-.028,.028,B+.05,B+2.02)}X0(p,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,B+.35,B+.47),X0(p,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),X0(l,V[0],V[1],C,F,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,T,R,q]of x)Xp(n,h,e,E,T,R,q,.34);for(const E of gn.eastRoadTrees.items.slice(0,4)){const[T,R]=E.at;un(n,h,e,T,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[z,P]=[-100.4,-70.6];pn(r,s,h,e,z,P,11.2,18,At(z,P)+.195);const[_,j]=ho(3.45,-5.6),[I,G]=ho(8.2,-4.4);pn(r,s,h,e,_,j,11.8,18),pn(r,s,h,e,I,G,10.6,16)}{const g=is.parterre.corners,[p,l,i,f]=g,w=(p[0]+l[0]+i[0]+f[0])/4,d=(p[1]+l[1]+i[1]+f[1])/4,v=l[0]-p[0],y=l[1]-p[1],M=Math.hypot(v,y)||1,A=v/M,k=y/M,S=f[0]-p[0],m=f[1]-p[1],x=Math.hypot(S,m)||1,z=S/x,P=m/x,_=M*.5,j=x*.5,I=(Kt,Ut)=>[w+A*Kt+z*Ut,d+k*Kt+P*Ut],G=is.parterre.hedge.inset,E=_-G,T=j-G,R=-j+1.2;Cr(a,n,h,e,[I(-E,R),I(E,R),I(E,T),I(-E,T)],.55,.65,!0,.04,.14,.36,At,[2*E,2*T,2*E,2*T]);const[q,W]=is.parterre.fountain.centre;T2(a,h,e,q,W,is.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Kt of[-1,1])for(const Ut of[-1,1]){const st=[I(Kt*(E-1.15),Ut*(T-1.25)),I(Kt*.9,Ut*(T-1.25)),I(Kt*.9,Ut*3.8),I(Kt*(E-1.15),Ut*1.6)];Cr(a,n,h,e,st,.32,.44,!0,.04,.14,.38);const[yt,vt]=I(Kt*(E-2),Ut*(T-2.3));c.shrub(It(yt,At(yt,vt)-.1,vt),Kt*2+Ut,.52,.55,1.68)}const[C,F]=is.parterre.nwCorner.topiaryAt,V=At(C,F);Xt(n,It(C,V-.14,F),It(C,V+.55,F),.13,.1,8),Xt(a,It(C,V+.42,F),It(C,V+1.38,F),.56,.54,12);for(let Kt=0;Kt<18;Kt++){const Ut=Kt/18*Math.PI*2,st=V+.48+Kt%3*.32;Mc(n,h,e,It(C,st,F),It(Math.cos(Ut),.25,Math.sin(Ut)).normalize(),.52,.22,.12,4,.12,.34)}const[B,N]=is.parterre.nwCorner.yuccaAt;Mi(n,h,e,B,N,.72);const H=.18;i1(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,H,.12,.38,2),i1(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,H,.12,.38,2);for(const Kt of gn.southEnd.plants){const[Ut,st]=Kt.at;Kt.kind==="norfolk_pine"?Kp(n,a,h,e,Ut,st,13.5):Kt.kind==="fan_palm"?$a(r,s,h,e,Ut,st,Kt.scale,H):Kt.kind==="bird_of_paradise"?Oa(s,h,e,Ut,st,Kt.scale*1.12,H):pn(r,s,h,e,Ut,st,9.2*Kt.scale,16,At(Ut,st)+H)}Oa(s,h,e,-47.4,32.2,1.18,H),Oa(s,h,e,-48.6,33.3,1.05,H),$a(r,s,h,e,-49.7,33.6,.88,H),$a(r,s,h,e,-55.4,34.6,.86,H),Mi(n,h,e,-47,32.5,.78,H);const gt=is.courtyard;un(n,h,e,gt.shadeTree.at[0],gt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),pn(r,s,h,e,gt.officePalm.at[0],gt.officePalm.at[1],10.6,16);for(const Kt of gt.southPalms)$a(r,s,h,e,Kt.at[0],Kt.at[1],Kt.scale);const[Wt,Tt]=bo.binYard.front,Ct=Tt[0]-Wt[0],jt=Tt[1]-Wt[1],Ot=Math.hypot(Ct,jt)||1,he=Ct/Ot,Et=jt/Ot,re=-.8547,ye=.5191,Qt=(Kt,Ut)=>[Wt[0]+he*Kt+re*Ut,Wt[1]+Et*Kt+ye*Ut],Ht=At((Wt[0]+Tt[0])*.5,(Wt[1]+Tt[1])*.5),Ae=Ht+2.72;for(const[Kt,Ut]of[[3.75,.34],[10.4,-.32]]){const[st,yt]=Qt(Kt,Ut),[vt,_t]=Qt(Kt+.15,Ut*.6),[Nt,Rt]=Qt(Kt+.3,.02),Ft=It(st,At(st,yt)-.16,yt),ae=It(vt,Ht+1.35,_t),Jt=It(Nt,Ae+.12,Rt);Vo(n,[Ft,ae,Jt],[.09,.068,.05],10,2)}{const[Ut,st]=Qt(.25,.04);let yt=It(Ut,Ae+.12,st);for(let vt=1;vt<=12;vt++){const _t=kt(.25,13.85,vt/12),[Nt,Rt]=Qt(_t,.05+.08*Math.sin(_t*1.1)),Ft=It(Nt,Ae+.12+.07*Math.cos(_t*1.4),Rt);Xt(n,yt,Ft,.042,.034,6),yt=Ft}}const $t=36;for(let Kt=0;Kt<$t;Kt++){const Ut=Kt/($t-1),st=kt(.28,13.82,Ut),[yt,vt]=Qt(st,.1+.07*Math.sin(st*1.35)),_t=Math.exp(-Math.pow((st-4.8)/2.6,2))*.14,Nt=.8+.15*Math.sin(st*.85+.3)+.1*Math.cos(st*1.95-.6)+_t+b(e,-.05,.05),Rt=Math.max(.62,Math.min(1.12,Nt)),Ft=b(e,.44,.62);Ua(a,yt+re*.06,Ae+Rt*.36,vt+ye*.06,.34,Rt*.42,.34,8,5);for(let Jt=0;Jt<32;Jt++){const ce=Jt*2.39996+e()*.45,oe=b(e,-.12,.96),we=Math.cos(oe),de=It(Math.cos(ce)*we,Math.sin(oe),Math.sin(ce)*we),Ue=b(e,-.34,.34),xe=b(e,-.32,Ft*.82),te=b(e,.02,Rt*.92),We=It(yt+he*Ue+re*xe,Ae+te,vt+Et*Ue+ye*xe),o0=Jt%6===0,Je=o0?b(e,.12,.17):b(e,.14,.2);ro(h,We,de,Je,Je*b(e,.62,.78),b(e,-1.3,1.3),Je*.13,o0?b(e,1.06,1.44):b(e,.22,.62))}const ae=.44+.08*Math.sin(st*1.4+.9)+b(e,-.05,.06);for(let Jt=0;Jt<16;Jt++){const ce=(Jt+b(e,.05,.95))/16,oe=-ce*ae,we=kt(.4,.16,ce)+b(e,-.05,.07),de=b(e,-.26,.26),Ue=It(yt+he*de+re*we,Ae+.14+oe,vt+Et*de+ye*we),xe=It(re*b(e,.32,.78)+he*b(e,-.45,.45),b(e,-.96,-.22),ye*b(e,.32,.78)+Et*b(e,-.45,.45)),te=Jt%6===1,We=te?b(e,.11,.16):b(e,.13,.19);ro(h,Ue,xe,We,We*b(e,.6,.76),b(e,-1.1,1.1),We*.13,te?b(e,1.06,1.44):b(e,.22,.6))}for(let Jt=0;Jt<7;Jt++){const ce=(Jt+.5)/7,oe=It(yt-re*b(e,.18,.36)+he*b(e,-.22,.22),Ae+.14-ce*.36,vt-ye*b(e,.18,.36)+Et*b(e,-.22,.22)),we=It(-re*.55+he*b(e,-.35,.35),b(e,-.75,.15),-ye*.55+Et*b(e,-.35,.35)),de=Jt===0,Ue=b(e,.13,.19);ro(h,oe,we,Ue,Ue*.68,b(e,-1,1),Ue*.12,de?b(e,1.08,1.42):b(e,.24,.56))}}const se=bo.binStoreDetails.front.shrub;Cr(a,n,h,e,[Qt(se.from,.48),Qt(se.to,.48)],se.depth,se.height,!1,0,.12,.34);const De=bo.binStoreDetails.front.planter,[Fe,Re]=Qt(De.t,.375);c.shrub(It(Fe,Ht+.42,Re),9.1,De.plantHeight,.42,1.24)}{const[g]=Wo.barriers;D2(t,o,wh),g.bollard&&q2(t,o,g.bollard[0],g.bollard[1],.87),D2(t,o,xh);const[p,l]=bs.lantern.at;j2(t,o,p,l,3.55,.05);{const $t=mn.frame.origin,se=mn.frame.toward,De=a0($t,[se[0]-$t[0],se[1]-$t[1]]),Fe=(Re,Kt)=>pt(De,Re,1.25);i1(a,h,e,[Fe(.85),Fe(3.55),Fe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const $t=bs.juanGrisMouth.planter,[se,De]=$t.at,Fe=At(se,De);c.climber(It(se,Fe+$t.height-.12,De),It(se-.15,Fe+1.05,De-.1),It(se-.42,Fe+1.78,De-.2),1.26);for(let Re=0;Re<26;Re++){const Kt=Re/26,Ut=It(se-Kt*.48+b(e,-.18,.18),Fe+$t.height+.16+Kt*1.18,De-Kt*.22+b(e,-.12,.18)),st=It(b(e,-.6,.6),b(e,-.35,.75),b(e,.2,.9)),yt=Re%4===0,vt=yt?b(e,.11,.16):b(e,.12,.18);ro(h,Ut,st,vt,vt*.68,b(e,-1.1,1.1),.02,yt?b(e,1.06,1.44):b(e,.24,.58))}}{un(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const $t=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[se,De]=bs.juanGrisMouth.plaque.face;for(let Re=0;Re+1<$t.length;Re++){const Kt=$t[Re],Ut=$t[Re+1],st=4;for(let yt=0;yt<st;yt++){const vt=(yt+.5)/st,_t=kt(Kt[0],Ut[0],vt)-se*.14,Nt=kt(Kt[1],Ut[1],vt)-De*.14,Rt=At(_t,Nt)+1.96;Ua(a,_t,Rt+.18,Nt,.28,.22,.28,7,4);for(let Ft=0;Ft<19;Ft++){const ae=Ft%4===0,Jt=It(_t+b(e,-.35,.35)+se*b(e,-.22,.28),Rt+b(e,-.22,.52),Nt+b(e,-.35,.35)+De*b(e,-.22,.28)),ce=It(se*b(e,-.2,.85)+b(e,-.4,.4),b(e,-.45,.85),De*b(e,-.2,.85)+b(e,-.4,.4)),oe=ae?b(e,.12,.17):b(e,.13,.2);ro(h,Jt,ce,oe,oe*.7,b(e,-1.2,1.2),oe*.12,ae?b(e,1.06,1.44):b(e,.22,.6))}}}const Fe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Re,Kt,Ut]of Fe)pn(r,s,h,e,Re,Kt,Ut,16);un(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),un(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const i=.195,f=.22;for(const $t of bs.planting){const[se,De]=$t.at;$t.kind==="bird_of_paradise"?Oa(s,h,e,se,De,$t.scale,i):$t.kind==="cycad"?$a(r,s,h,e,se,De,$t.scale*.65,i):$t.kind==="feathery_tree"?un(n,h,e,se,De,5.4*$t.scale,2.3*$t.scale,.32,.68,.17,4,At(se,De)+i):$t.kind==="bougainvillea"&&c.shrub(It(se,At(se,De)+f-.04,De),se,1.2*$t.scale,.85*$t.scale,1.28)}{const $t=sh.surfaces.find(Re=>Re.id==="picasso-entry-planter"),se=($t==null?void 0:$t.outline)??[],De=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Fe=o(t.base.bark);for(const[Re,Kt,Ut]of De){const st=At(Re,Kt)+f;Ua(Fe,Re,st+.02,Kt,Ut*.92,.075,Ut*.92,8,4),Ua(a,Re,st+Ut*.32,Kt,Ut*.72,Ut*.42,Ut*.72,8,5);for(let yt=0;yt<22;yt++){const vt=yt*2.39996+e()*.5,_t=Ut*b(e,.1,.95),Nt=st+b(e,.05,Ut*.88),Rt=It(Re+Math.cos(vt)*_t,Nt,Kt+Math.sin(vt)*_t),Ft=It(Math.cos(vt)*b(e,.35,.95),b(e,.25,.95),Math.sin(vt)*b(e,.35,.95)),ae=yt%5===0,Jt=ae?b(e,.09,.14):b(e,.11,.18);ro(h,Rt,Ft,Jt,Jt*.72,b(e,-1.1,1.1),.02,ae?b(e,1.08,1.44):b(e,.16,.56))}}for(const[Re,Kt]of se){const Ut=kt(Re,-112,.28),st=kt(Kt,-64.3,.28);if(Math.hypot(Ut- -111.8,st- -64.1)<.42)continue;const yt=At(Ut,st)+f;for(let vt=0;vt<8;vt++){const _t=vt*2.39996+e()*.4,Nt=It(Ut+Math.cos(_t)*.14,yt+b(e,.04,.18),st+Math.sin(_t)*.14),Rt=It(Math.cos(_t)*.7,b(e,.3,.9),Math.sin(_t)*.7),Ft=b(e,.1,.16);ro(h,Nt,Rt,Ft,Ft*.7,b(e,-1,1),.018,vt===0?b(e,1.1,1.42):b(e,.18,.54))}}}for(const $t of gh)Qp(t,o,$t);const[w,d]=Wo.southRow.points,v=a0(w,[d[0]-w[0],d[1]-w[1]]),[y,M]=pt(v,6.35,2.05);su(t,o,y,M,-v.cx,-v.cz);const[A,k]=pt(v,-1.55,1.85);q2(t,o,A,k,.87);const[S,m]=is.parterre.nwCorner.benchAt;eu(t,o,S,m,-.85,.52);const[x,z]=is.parterre.nwCorner.signAt;ou(t,o,x,z,-.52,-.85);const[P,_]=bo.binYard.front,j=_[0]-P[0],I=_[1]-P[1],G=Math.hypot(j,I)||1,E=j/G,T=I/G,R=bo.frame.east,q=At((P[0]+_[0])*.5,(P[1]+_[1])*.5)+.02,W=bo.binStoreDetails.containers,[C,F,V]=W.size;for(let $t=0;$t<W.count;$t++){const se=kt(W.from,W.to,$t/Math.max(1,W.count-1)),De=P[0]+E*se+R[0]*W.inward,Fe=P[1]+T*se+R[1]*W.inward;Nr(t.yellowBin,t,o,De,Fe,E,T,C,F,V,q)}{const $t=o(t.base.ironBlack),se=o(t.base.ceramicWhite),De=bo.binStoreDetails.inside.lantern,Fe=-11.5+De.fromNorthWall,[Re,Kt]=ho(Fe,-.14),[Ut,st]=ho(Fe,-.14-De.out),yt=Math.min(q+De.y,q+2.35);X0($t,Re,Kt,E,T,-.05,.05,-.02,.02,yt-.34,yt+.08),Xt($t,It(Re,yt,Kt),It(Ut,yt,st),.018,.016,6),Xt($t,It(Re,yt-.3,Kt),It(kt(Re,Ut,.72),yt,kt(Kt,st,.72)),.013,.012,5),Xt($t,It(Ut,yt,st),It(Ut,yt+.08,st),.04,.1,6),Xt(se,It(Ut,yt+.08,st),It(Ut,yt+.32,st),.1,.15,6),Xt($t,It(Ut,yt+.32,st),It(Ut,yt+.48,st),.19,.02,6)}const B=[-34.24,9.81],N=[-5.33,43.75],H=Math.hypot(N[0]-B[0],N[1]-B[1])||1,K=(N[0]-B[0])/H,ft=(N[1]-B[1])/H,gt=-ft,Wt=K,Tt=($t,se)=>[B[0]+K*$t+gt*se,B[1]+ft*$t+Wt*se];for(const $t of[17.4,19.3]){const[se,De]=Tt($t,1.05);tu(t,o,se,De,gt,Wt)}const[Ct,jt]=Tt(21.4,1);Nr(t.disabledBlue,t,o,Ct,jt,K,ft,1.32,1.04,1.44);const[Ot,he]=Tt(23.1,1);Nr(t.yellowBin,t,o,Ot,he,K,ft,1.32,1.04,1.44);const[Et,re,ye]=O1.containers.size,Qt=Math.atan2(49.6-48.9,-6.6- -8),Ht=Math.cos(Qt),Ae=Math.sin(Qt);for(const[$t,se]of O1.containers.centres)Nr(t.greyBin,t,o,$t,se,Ht,Ae,Et,re,ye);{const[$t,se]=Ni,De=At($t,se),Fe=o(t.blueBollard),Re=o(t.base.ironBlack);kc(Re,$t,De,se,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Kt=.78,Ut=.136;kc(Fe,$t,De,se,[[Ut,.015],[Ut,Kt*.36],[Ut,Kt*.52],[Ut,Kt*.64],[Ut,Kt*.8],[Ut,Kt-.048],[Ut*.94,Kt-.024],[Ut*.72,Kt-.008],[Ut*.36,Kt],[0,Kt+.004]],20,1,Kt);const st=Pn.eastTerrace.ring,yt=st[3],vt=st[4],_t=vt[0]-yt[0],Nt=vt[1]-yt[1],Rt=Math.hypot(_t,Nt)||1,Ft=_t/Rt,ae=Nt/Rt,Jt=-ae,ce=Ft,oe=(At(yt[0],yt[1])+At(vt[0],vt[1]))*.5,we=oe+3.6,de=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<de.length;_e++){const Ge=de[_e],Ee=yt[0]+_t*Ge+Jt*1.45,Ce=yt[1]+Nt*Ge+ce*1.45,Ze=It(Ee,we+b(e,.05,.28),Ce),Le=b(e,.85,1.55),He=b(e,.25,.82),Pt=b(e,-.4,.4),ee=It(Ee+Jt*Le*.52+Ft*Pt*.5,Ze.y-He*.32,Ce+ce*Le*.52+ae*Pt*.5),Pe=It(Ee+Jt*Le+Ft*Pt,Math.max(oe+2.65,Ze.y-He),Ce+ce*Le+ae*Pt);Vo(n,[Ze,ee,Pe],[.016,.01,.005],6,2);for(let ge=0;ge<18;ge++){const fe=.16+.84*(ge/17),ue=fe<.5?Ze.clone().lerp(ee,fe*2):ee.clone().lerp(Pe,(fe-.5)*2),Qe=ge%2===0?1:-1,m0=It(Jt*b(e,.45,.9)+Ft*Qe*b(e,.25,.72),b(e,-.75,.15),ce*b(e,.45,.9)+ae*Qe*b(e,.25,.72)),u0=b(e,.12,.19);ro(h,ue,m0,u0,u0*b(e,.24,.34),b(e,-.9,.9),.014,b(e,.34,.68))}}{const _e=yt[0]+_t*.68-Jt*2.8,Ge=yt[1]+Nt*.68-ce*2.8;un(n,h,e,_e,Ge,7.6,2.5,.1,.34,.24,5)}const Ue=Di.points,xe=Ue[1],te=Ue[2],We=te[0]-xe[0],o0=te[1]-xe[1],Je=Math.hypot(We,o0)||1,v0=We/Je,ne=o0/Je,be=ne,Te=-v0,Ie=1.95;for(let _e=0;_e<12;_e++){const Ge=kt(.42,.94,_e/11),Ee=xe[0]+We*Ge-be*.48,Ce=xe[1]+o0*Ge-Te*.48,Le=At(Ee,Ce)+Ie,He=b(e,.32,.86),Pt=It(Ee+be*.26,Le+He*.55,Ce+Te*.26);Xt(n,It(Ee,Le-.5,Ce),Pt,.022,.01,5);for(let ee=0;ee<14;ee++){const Pe=ee*2.39996+e()*.5,ge=It(Ee+v0*b(e,-.35,.35)+be*b(e,-.05,.42),Le+b(e,-.04,He),Ce+ne*b(e,-.35,.35)+Te*b(e,-.05,.42)),fe=It(be*b(e,.2,.85)+v0*Math.cos(Pe)*.55,b(e,.15,.95),Te*b(e,.2,.85)+ne*Math.cos(Pe)*.55),ue=ee===0&&_e%2===0,Qe=b(e,.11,.18);ro(h,ge,fe,Qe,Qe*b(e,.42,.64),b(e,-1,1),.018,ue?b(e,1.08,1.42):b(e,.18,.58))}}}}}function au(t,o){const e=new Ao;e.name="X3";const n=$p(t),r=new Map;function s(a){let h=r.get(a);return h||(h=new Be,r.set(a,h)),h}Vp(n,s,o),Cp(n,s),nu(n,s);for(const[a,h]of r){if(h.vertexCount===0)continue;const c=new l0(h.build(),a);c.receiveShadow=!0,c.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",c.name="X3-"+(a.name||"mesh"),e.add(c)}return e}function ru(t,o){const e=Zt(2446),n=o(t.bark),r=o(Ne({key:"e1-garden",params:{side:Do},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=Cc(e,.65,(l,i,f,w,d)=>Xt(n,l,i,f,w,d),(l,i,f,w,d,v,y)=>{const M=new at(-Math.sin(i),0,Math.cos(i)).multiplyScalar(w*.5),A=l.clone().add(new at(Math.cos(i)*f,d-v,Math.sin(i)*f)),k=l.clone().lerp(A,.48);k.y+=v*.26,r.seed=y,r.quad(F0(l),F0(k.clone().add(M)),F0(A),F0(k.sub(M)))}),{pollardedTree:a,floweringShrub:h,lantern:c}=Aa.furtherNorthLawn,u=h0(a.s,a.o,M0+1.78);Xt(n,h0(a.s,a.o,M0),u,.21,.16,9);for(let l=0;l<7;l++){const i=h0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),M0+2.25+e()*.44);Xt(n,u,i,.11,.064,8),s.shrub(i,l,.42,.21)}s.shrub(h0(h.s,h.o,M0),h.s,h.height,h.radius,1.2);for(const l of[-1,1])s.climber(h0(104.2+l*.83,-4.35,M0),h0(104.2+l*.76,-4.38,1.43),h0(104.2+l*1.63,-4.39,1.83),1.25);const g=o(t.ironGreen);Xt(g,h0(c.s,c.o,M0),h0(c.s,c.o,c.height+M0),.048,.033,10),Xt(g,h0(c.s,c.o,c.height+M0),h0(c.s,c.o,c.height+M0+.08),.09,.2,8),Xt(o(t.ceramicWhite),h0(c.s,c.o,c.height+M0+.08),h0(c.s,c.o,c.height+M0+.35),.15,.21,8),Xt(g,h0(c.s,c.o,c.height+M0+.35),h0(c.s,c.o,c.height+M0+.55),.26,.017,8);const p=o(t.timberGreen);for(const l of Aa.candelabraCacti.items){const i=h0(l.s,l.o,.88);Xt(n,h0(l.s,l.o,-.36),i,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const w=f*2.4,d=(.12+.32*e())*l.spread,v=l.s+Math.cos(w)*d,y=l.o+Math.sin(w)*d*.68,M=h0(v,y,1.5+e()*.61),A=h0(v,y,l.height-.9*e());Xt(p,i,M,.105,.086,6),Xt(p,M,A,.091,.045,6);const k=h0(v+.19*Math.cos(w),y+.19*Math.sin(w),M.y+.35);Xt(p,M,k,.071,.056,6),Xt(p,k,h0(v+.19*Math.cos(w),y+.19*Math.sin(w),A.y-.26),.055,.027,6)}}return s}function cu(t,o){const e=new Ao;e.name="E1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Be),n.get(f)}function s(f,w,d){const[v,y]=k0(f,w);return[v,d,y]}function a(f,w,d,v,y,M,A,k=A){$o(r(f),[s(w,v,A),s(w,y,A),s(d,y,k),s(d,v,k)],0,M)}const h=r(o),c=[[n1,0],[n1+.5,-.012],[90.8,-.012],[93.1,M0-.014],[p1,M0-.014]];for(let f=1;f<c.length;f++){const[w,d]=c[f-1],[v,y]=c[f];h.quad(s(w,-6,0),s(w,-5,d),s(v,-5,y),s(v,-6,0)),h.quad(s(w,-5,d),s(w,2,d),s(v,2,y),s(v,-5,y)),h.quad(s(w,2,d),s(w,3,0),s(v,3,0),s(v,2,y))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const u=sd();a(u,n1,D1,-.95,.95,-.4,0),a(u,D1,X1,W1,.95,-.4,0,M0);for(const[f,w]of[D1,ba[1],ba[0]].entries()){const d=[ba[1],ba[0],X1][f],v=Ka((w+d)/2,-.4);a(t.stucco,w,d,-.95,W1,-.4,v-.032);const y=f===2?d:d-.085;a(u,w,y,-.95,W1,v-.032,v),y<d&&a(t.junctionStone,y,d,-.95,W1,v-.032,v)}a(u,X1,96.6,-.95,.95,-.4,M0),a(u,94.6,96.6,-2,-.95,-.4,M0),a(u,96.6,p1,-.95,.95,-.4,M0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,M0);const g=Qc.gardenWall;a(t.stucco,...Ha(g.s),-4.76,-4.54,-.4,M0+g.heightStart,M0+g.heightEnd),a(t.stucco,...Ha(g.s),-4.23,-4.07,-.4,M0+.15,M0+.38),a(t.stucco,n1,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ka(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let w=0;w<8;w++)a(t.timber,f-.45+w*.114,f-.344+w*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const w=g.door.s-.575+f*.048,d=v=>Math.sqrt(Math.max(0,v*v-(w+.024-g.door.s)**2));a(t.painted,w,w+.048,-4.55,-4.46,M0,M0+1.58+d(.58)),Math.abs(w+.024-g.door.s)<.46&&a(t.timberDark,w,w+.047,-4.47,-4.44,M0,M0+1.49+d(.46))}const p=ru(t,r);for(const f of il.planters){const[w,d]=f.s;if(w<71||d>p1)continue;const[v,y]=[...f.o].sort((k,S)=>k-S),M=k=>Math.max(Ka(k,v),Ka(k,y),Ka(k,.5))+f.height,A=[w,D1,...ba.slice().reverse(),d].filter(k=>k>=w&&k<=d);for(let k=1;k<A.length;k++){const S=A[k-1],m=A[k];a(t.painted,S,m,v,y,-.4,M(S),M(m));const x=Math.min(.055,(y-v)*.2);a(t.soil,S+.025,m-.025,v+x,y-x,-.38,M(S)+.006,M(m)+.006);const z=f.height>.3||f.id==="cervantes-alberto-corner-bed";z&&f.coping!=="brick"&&a(t.foliageCore,S+.008,m-.008,v+.074,y-.074,Math.min(M(S),M(m)),M(S)+.89,M(m)+.89);const P=Math.ceil((m-S)/.5);for(let _=0;_<P;_++){const j=(_+.5)/P,I=S+(m-S)*j,G=h0(I,(v+y)/2,M(S)*(1-j)+M(m)*j);p.shrub(G,I,f.coping==="brick"?.36:z?1.16:.44,Math.min(.315,(y-v)*.4),z?0:1.25)}}f.coping==="brick"&&a(t.terracotta,w,d,v-.015,v+.135,M(w),M(w)+.038)}const l=Qc.seatPillar;a(t.stucco,...Ha(l.s),-1.8,-.95,-.4,M0+l.seatHeight),a(t.stucco,...Ha(l.s),-1.8,-1.37,M0+l.seatHeight,M0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,M0+l.pillarHeight,M0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,M0+.54,M0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,M0+.57,M0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,M0+1.15,M0+1.36);const i=Qc.brickSteps;for(let f=0;f<i.risers;f++){const w=-.95-f*.28,d=M0+i.totalRise*(f+1)/i.risers;a(t.painted,...Ha(i.s),w-.28,w,-.4,d-.036);for(let v=0;v<6;v++){const y=i.s[0]+v*.126;a(t.terracotta,y,y+.124,w-.28,w+.015,d-.036,d)}}a(t.terracotta,...Ha(i.s),-2.18,-1.79,-.4,M0+i.totalRise);for(const[f,w]of n){const d=new l0(w.build(),f);d.receiveShadow=!0,d.castShadow=f!==o,d.name="E1-"+f.name,e.add(d)}return e.add(au(t,o)),e}function Ha(t){return[t[0],t[1]]}function iu({x0:t,x1:o,z0:e,z1:n}){const[r,s]=k0(71.7,-6),[a,h]=k0(123,-6),[c,u]=k0(123,3),[g,p]=k0(71.7,3),l=Math.min(n,Fo.z1),i=new wn([[t,-n],[t,-e],[-118,-e],[a,-h],[r,-s],[g,-p],[c,-u],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,w])=>new L0(f,w)));return new p3(i).rotateX(-Math.PI/2)}function lu(t){const o=new Ao;o.name="D2";const e=Ne({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(y){return n.has(y)||n.set(y,new Be),n.get(y)}function s(y,M,A=Un(y)){const[k,S]=ka(y,M);return[k,A,S]}const a=[[-70,2],[-2,2],[...$n(...k0(2,-1.03))],[...$n(...k0(2,1.03))],[2,6.49],[44,6.49],[...$n(...cn(0,-1))],[...$n(...cn(0,1))],[...$n(...cn(0,3.6))],[51,2],[105,2]];for(let y=1;y<a.length;y++){const[M,A]=a[y-1],[k,S]=a[y];r(e).quadUV(s(M,-2.4),s(k,-2.4),s(k,S),s(M,A),[M,-2.4],[k,-2.4],[k,S],[M,A]),r(t.stucco).quad(s(M,A),s(k,S),s(k,S,0),s(M,A,0))}function h(y,M,A,k,S,m,x){const[z,P]=ka((M+A)/2,(k+S)/2);r(y).obox(z,P,pc.ax,pc.az,A-M,S-k,m,x)}for(let y=-70;y<105;y++){const M=Un(y);h(t.painted,y,y+1,-2.46,-2.19,0,M+.12),h(t.stucco,y,y+1,-2.65,-2.4,M+.1,M+.42),h(t.foliageCore,y,y+1,-3.8,-2.36+.035*Math.sin(y*2),M+.4,M+1.96+.05*Math.sin(y))}const c=Zt(2269),u=new vl(new _s(1,1),t.foliageCore,352),g=new u3;for(let y=0;y<16;y++){const M=-64+y*11+c()*3,A=6+c()*5;h(t.bark,M-.17,M+.17,-5.78,-5.44,0,A);for(let k=0;k<22;k++){const S=k*2.4,[m,x]=ka(M+Math.min(2.4,k*.23)*Math.sin(S),-5.6+Math.min(2.4,k*.23)*Math.cos(S));g.position.set(m,A-1.6+c()*3.6,x),g.scale.set(1.1+c(),1.35+c()*1.7,1.1+c()),g.rotation.set(.22*c(),S,.33*c()),g.updateMatrix(),u.setMatrixAt(y*22+k,g.matrix)}}u.name="D2-west-screen",u.castShadow=u.receiveShadow=!0,o.add(u);for(const[y,M]of[[-160,-24],[50,180]])r(t.lawn).quad(s(y,-35,-.12),s(M,-35,-.12),s(M,48,-.12),s(y,48,-.12));for(const[y,M]of[[-70,-2],[51,105]])r(t.lawn).quad(s(y,2),s(M,2),s(M,6.5),s(y,6.5));for(const y of[-69,103])h(t.lawn,y-1,y+1,2,14,0,.78),h(t.foliageCore,y-1,y+1,2,14,.79,2.55);for(let y=2;y<44;y++){const M=Un(y);if(h(t.painted,y,y+1,6.46,6.58,0,M+.1),y>=3&&y<40){const A=k=>Un(k)-.23*yo((35.5-k)/16,0,1);$o(r(t.lawn),[s(y,6.58,M+.04),s(y+1,6.58,Un(y+1)+.04),s(y+1,9.1,A(y+1)),s(y,9.1,A(y))],0,0)}}for(const[y,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[A]=$n(y,M),k=6.78,S=Un(A);h(t.stucco,A-.14,A+.14,k-.14,k+.14,S-.04,S+.052);const m=(x,z,P,_)=>h(x,A-z,A+z,k-z,k+z,S+P,S+_);m(t.ironBlack,.1,0,.29),m(t.ironBlack,.049,.27,2.65),m(t.ironBlack,.17,2.65,2.72),m(t.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const z of[-.14,.14])h(t.ironBlack,A+x-.013,A+x+.013,k+z-.013,k+z+.013,S+2.72,S+3.09);m(t.ironBlack,.2,3.09,3.15),m(t.ironBlack,.13,3.15,3.2)}for(const y of[-1,1]){const M=(z,P,_)=>{const[j,I]=k0(z,P*y);return[j,_,I]},A=y<0?-2:2,k=M(2,1.08,.87),S=M(6.4,1.1,.94),m=s(A,6.49,.89),x=s(A,2,.87);if(y>0){const z=M(6.4,2.22,.938);$o(r(t.lawn),[k,m,z,S],0,0)}else $o(r(t.lawn),[x,k,S,m],0,0)}const[p,l]=En,i=r(Fh());function f(y,M,A=Mh(y,M)){const[k,S]=cn(y,M);return[k,A,S]}const w=r(t.painted),d=r(_l()),v=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let y=1;y<v.length;y++){const M=v[y-1],A=v[y],k=uc(M),S=uc(A);if(i.quadUV(f(k,M),f(S,A),f(l,A),f(l,M),[k,M],[S,A],[l,A],[l,M]),A<=3.6){const m=(x,z)=>f(x,z,.88-.001*x);d.quad(m(v1,M),m(v1,A),m(S,A),y===1?m(S,A):m(k,M))}for(const[m,x]of[[k-.1,S-.1],[l,l]]){const z=(P,_)=>f(P,_,.93);w.quad(z(m,M),z(x,A),z(x+.1,A),z(m+.1,M)),w.quad(f(m,M,0),f(x,A,0),z(x,A),z(m,M)),w.quad(z(m+.1,M),z(x+.1,A),f(x+.1,A,0),f(m+.1,M,0)),y===1&&w.quad(f(m,M,0),z(m,M),z(m+.1,M),f(m+.1,M,0)),y===v.length-1&&w.quad(z(x,A),f(x,A,0),f(x+.1,A,0),z(x+.1,A))}}$o(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),$o(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(p-.1,5.3,.83),f(p-.1,3.6,.83)],0,0),r(t.stucco).quad(f(p,5.3),f(p,5.3,0),f(l,5.3,0),f(l,5.3)),d.quad(f(0,3.6,.88),f(0,3.6,0),f(p-.1,3.6,0),f(p-.1,3.6,.88)),d.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[y,M]of n){const A=new l0(M.build(),y);A.name="D2-"+y.name,A.receiveShadow=!0,A.castShadow=y!==e&&M!==i,o.add(A)}return o}const{planter:Jo,bench:l1,panel:Yo,cabinet:ss,drain:Js,returnWall:Yn}=ao,Os=ao.opening/2,b1=(t,o)=>pt(Bn,t,o),T0=(t,o,e)=>{const[n,r]=b1(t,o);return[n,e,r]},hu=[[Jo.along[0],l1.along[0]],[l1.along[1],Jo.along[1]]],_1=(t,o,e,n)=>{const r=Math.max(1,Math.ceil((o-t)/.25));return Array.from({length:r+1},(s,a)=>{const[h,c]=b1(t+(o-t)*a/r,e);return{x:h,z:c,r:n}})},du=[...[-1,1].flatMap(t=>[..._1(0,0,t*(Os+ao.pier/2),ao.pier/2),..._1(-.925,0,t*(Os+.03),.04)]),..._1(Jo.along[0]+.3,Jo.along[1],Jo.across[0]+.3,.3),..._1(Jo.along[0]+.3,Jo.along[1],Jo.across[1]-.3,.3),...Array.from({length:5},(t,o)=>_1(0,0,Yn.across[0]+(Yn.across[1]-Yn.across[0])*o/4,.1)[0])],Fr={soil:Jo.height-.05,cypresses:ao.benchPlanting.cypresses.map(t=>({...t,at:b1(t.along,t.across)})),geraniums:ao.benchPlanting.geraniums.map(t=>({...t,at:b1(t.along,t.across)}))};function fu(t){const o=new Ao;o.name="MP2-south-gate";const e=new Be,n=new Be,r=new Be,s=new Be,a=(z,P,_)=>{const j=Da(P[0],P[1],P[3]);j[0]*_[0]+j[1]*_[1]+j[2]*_[2]<0&&(P=[P[1],P[0],P[3],P[2]]),z.quad(P[0],P[1],P[2],P[3])},h=(z,P)=>[Bn.ax*z+Bn.cx*P,0,Bn.az*z+Bn.cz*P],c=(z,P,_,j,I,G,E)=>{const[T,R]=b1((P+_)/2,(j+I)/2);z.obox(T,R,Bn.ax,Bn.az,_-P,I-j,G,E),G>.1&&a(z,[T0(P,j,G),T0(_,j,G),T0(_,I,G),T0(P,I,G)],[0,-1,0])};for(const z of[-1,1])c(e,-.22/2,ao.pier/2,Math.min(z*Os,z*(Os+ao.pier)),Math.max(z*Os,z*(Os+ao.pier)),0,ao.height+.02);c(e,Yn.along[0],Yn.along[1],Yn.across[0],Yn.across[1],0,Yn.height);const u=Os+ao.pier,g=32,p=z=>ao.height+.2+ao.crownRise*(.5+.5*Math.cos(Math.PI*z/u)),l=(z,P,_,j)=>{const I=u+P;for(let G=0;G<g;G++){const E=-I+2*I*G/g,T=-I+2*I*(G+1)/g;for(const R of[-1,1])a(e,[T0(R*z,E,_(E)),T0(R*z,T,_(T)),T0(R*z,T,j(T)),T0(R*z,E,j(E))],h(R,0));a(e,[T0(-z,E,j(E)),T0(z,E,j(E)),T0(z,T,j(T)),T0(-z,T,j(T))],[0,1,0]),a(e,[T0(-z,E,_(E)),T0(z,E,_(E)),T0(z,T,_(T)),T0(-z,T,_(T))],[0,-1,0])}for(const G of[-1,1])a(e,[T0(-z,G*I,_(G*I)),T0(z,G*I,_(G*I)),T0(z,G*I,j(G*I)),T0(-z,G*I,j(G*I))],h(0,G))},i=ao.headDepth/2;l(i,0,()=>ao.height,p),l(i+.04,.04,z=>p(z)-.01,z=>p(z)+.05);for(const z of[-.25,0,.25])for(let P=0;P<16;P++){const _=j=>{const I=-Os+2*Os*j/16;return new at(...T0(z,I,ao.height+.42+ao.crownRise*(1-(I/Os)**2)))};Xt(n,_(P),_(P+1),.011,.011,6)}const f=ao.height-.05;for(const z of[-1,1]){const P=z*Os,_=(I,G,E,T)=>c(n,I-G/2,I+G/2,P-G/2,P+G/2,E,T),j=(I,G)=>c(n,-.925,0,P-.018,P+.018,I,I+G);_(-.02,.04,.04,f),_(-.925+.02,.04,.04,f);for(const I of[.06,.78,1.38,f-.04])j(I,.035);for(let I=1;I<7;I++){const G=-.925*I/7;I===3||I===4?(_(G,.016,.09,.79),_(G,.016,1.4,f-.03)):_(G,.016,.09,f-.03)}for(const I of[-1,1])for(const G of[-1,1])for(let E=0;E<18;E++){const T=R=>{const q=R/18,W=q*Math.PI*1.75,C=.075*(1-.6*q);return new at(...T0(-.4625+I*(.012+C-C*Math.cos(W)),P,1.095+G*(.02+.2*Math.min(1,q*1.6)-C*Math.sin(W)*.6)))};Xt(n,T(E),T(E+1),.007,.007,5)}c(n,-.925+.06,-.925+.12,P-.03,P+.03,.98,1.12)}const w=(z,P,_)=>{const j=Math.max(.03,Jo.cornerRadius-_),I=z+_,G=P-_,E=Jo.across[0]+_,T=Jo.across[1]-_;return[[G-j,T-j,0],[I+j,T-j,1],[I+j,E+j,2],[G-j,E+j,3]].flatMap(([R,q,W])=>Array.from({length:7},(C,F)=>{const V=(W+F/6)*Math.PI/2;return[R+j*Math.cos(V),q+j*Math.sin(V)]}))};for(const[z,P]of hu){const _=w(z,P,0),j=w(z,P,Jo.wall),I=Jo.height,G=I-.05,E=[(z+P)/2,(Jo.across[0]+Jo.across[1])/2];_.forEach((T,R)=>{const q=(R+1)%_.length,W=_[q],C=j[R],F=j[q],V=h((T[0]+W[0])/2-E[0],(T[1]+W[1])/2-E[1]);a(e,[T0(...T,0),T0(...W,0),T0(...W,I),T0(...T,I)],V),a(e,[T0(...T,I),T0(...W,I),T0(...F,I),T0(...C,I)],[0,1,0]),a(e,[T0(...C,G),T0(...F,G),T0(...F,I),T0(...C,I)],[-V[0],0,-V[2]])}),r.horizontal(j.map(T=>b1(...T)),G)}for(const z of[l1.seat,l1.plinth])c(e,l1.along[0],l1.along[1],z.across[0],z.across[1],0,z.height);c(e,Yo.wallAlong[0],Yo.wallAlong[1],Yo.across,Yo.across+.16,0,Yo.wallHeight),c(e,Yo.wallAlong[0]-.04,Yo.wallAlong[1]+.04,Yo.across-.04,Yo.across+.2,Yo.wallHeight,Yo.wallHeight+.07),c(e,ss.along-.015,ss.along+.01,ss.across-ss.width/2,ss.across+ss.width/2,ss.bottom,ss.bottom+ss.height);for(let z=0;z<6;z++)c(r,ss.along-.018,ss.along-.012,ss.across-.14,ss.across+.14,ss.bottom+.08+z*.026,ss.bottom+.088+z*.026);const d=Yo.across-.008,v=Yo.bottom,y=v+Yo.height,[M,A]=Yo.along;s.quadUV(T0(A,d,v),T0(M,d,v),T0(M,d,y),T0(A,d,y),[0,0],[6,0],[6,4],[0,4]),c(e,M,A,d+.001,Yo.across,v,y);const k=Js.length/2,S=Js.width/2;c(n,Js.along-k,Js.along+k,Js.across-S,Js.across+S,.018,.028);for(let z=0;z<17;z++)c(n,Js.along-k+.02+z*.0385-.008,Js.along-k+.02+z*.0385+.008,Js.across-S+.01,Js.across+S-.01,.028,.038);const m=Ne({key:"south-gate-iron",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){ PS s=newPS(); s.albedo=wp.y<.03?vec3(.003):vec3(.016,.026,.022); s.rough=.6; return s; }`}),x=Ne({key:"south-gate-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  vec2 id=floor(uv), f=fract(uv)-.5;
  // The gate end is column 0. Its far end is behind a cypress in IMG_2335, so it is left plain.
  bool border=id.y<.5||id.y>2.5||id.x<.5;
  vec3 c=vec3(.74,.75,.74);
  if(border){
    float r=length(f), sway=vnoise2(uv*9.+id*3.1);
    c=mix(vec3(.66,.47,.13),vec3(.16,.36,.30),smoothstep(.52,.62,sway+.25*abs(f.y)));
    c=mix(c,vec3(.72,.72,.66),smoothstep(.66,.72,vnoise2(uv*13.+id)));
    c=mix(c,vec3(.022,.055,.28),1.-smoothstep(.36,.385,r));
    // a pale figure: body, head and raised arm
    vec2 q=f+vec2(.03,.02); float body=length(q*vec2(1.7,1.))-.17, head=length(f-vec2(.05,.2))-.065;
    float arm=length(f-vec2(clamp(f.x,-.2,.14),.05+.35*clamp(f.x,-.2,.14)))-.035;
    float fig=min(min(body,head),arm);
    c=mix(c,vec3(.74,.66,.54),1.-smoothstep(-.01,.015,fig));
  }
  float edge=.5-max(abs(f.x),abs(f.y));
  c=mix(vec3(.5,.5,.47),c,smoothstep(.006,.02,edge));
  s.albedo=c; s.rough=.22;
  return s;
}`});for(const[z,P,_]of[["white",e,t.painted],["iron",n,m],["soil",r,t.soilMound],["tiles",s,x]]){const j=new l0(P.build(),_);j.name="MP2-gate-"+z,j.castShadow=j.receiveShadow=!0,o.add(j)}return o}function pu(t,o,e,n){const r=t.outline,s=r.length;function a(y,M){return r.map(([A,k],S)=>{const m=r[(S+s-1)%s],x=r[(S+1)%s],[z,P]=zn(A-y*Math.sign(x[1]-m[1]),k+y*Math.sign(x[0]-m[0]));return[z,M,P]})}const h=t.height,c=t.wall,u=h-.052,g=a(.012,0),p=a(.012,h-.04),l=a(0,h-.04),i=a(0,h),f=a(c,h),w=a(c,u);function d(y,M,A){for(let k=0;k<s;k++){const S=(k+1)%s;y.quad(M[k],A[k],A[S],M[S])}}d(o,g,p),d(e,p,l),d(e,l,i),d(e,i,f),d(o,f,w);function v(y,M,A){const k=M.map(S=>y.vertex(S,[0,A,0],S[0],S[2]));for(const[S,m,x]of ca.triangulateShape(M.map(([z,,P])=>new L0(z,P)),[]))y.tri(k[S],k[A>0?x:m],k[A>0?m:x])}return v(n,w,1),v(o,g,-1),u}function uu(t,o,e,n){const{width:r,bottom:s,height:a,projection:h,bars:c,mid:u,frame:g}=t;function p(w,d,v,y,M,A,k){const S=(m,x)=>{const[z,P]=pt(g,u+m,-x);return[z,k,P]};$o(w,[S(d,M),S(d,y),S(v,y),S(v,M)],k-A)}const l=r/2,i=h,f=s+a;p(n,-l-.07,l+.07,0,i+.035,s-.055,s),p(o,-l,l,0,.038,s,f);for(const w of[-l,0,l])p(o,w-.025,w+.025,.038,.073,s,f);for(let w=s+.045;w<f-.05;w+=.088)for(const d of[-1,1]){const v=d*l/2;p(o,v-l/2+.028,v+l/2-.028,.038,.06,w,w+.078)}for(let w=0;w<c;w++){const d=-l+w*r/(c-1);p(e,d-.012,d+.012,i-.012,i+.012,s,f)}for(const w of[-1,1]){const d=w*l;p(e,d-.012,d+.012,i/2-.012,i/2+.012,s,f);for(const v of[s+.04,s+.48,f-.1])p(e,d-.016,d+.016,.065,i-.012,v,v+.03)}for(const w of[s+.04,s+.48,f-.1])p(e,-l-.025,l+.025,i+.012,i+.04,w,w+.03)}function mu(t,o){const e=new Ao;e.name="MP2";const n=new Map;function r(p){return n.has(p)||n.set(p,new Be),n.get(p)}const s=new Be,a=r("bark");function h(p,l,i,f,w,d,v){const y=new at(Math.cos(l),0,Math.sin(l)),M=new at(-y.z,0,y.x);s.seed=v;const A=(k,S)=>F0(p.clone().addScaledVector(y,i*k).addScaledVector(M,f*S).add(new at(0,w*k-d*k*k-.26*f*Math.abs(S),0)));for(const k of[-1,1])s.quad(A(0,0),A(.48,0),A(.48,k),A(0,k*.03)),s.quad(A(.48,0),A(1,0),A(1,k*.035),A(.48,k))}for(const p of o5){const l=pu(p,r("stucco"),r("coping"),r("soilMound")),i=p.planting;for(let f=0,w=i.along[0];w<=i.along[1]+1e-6;w+=i.spacing,f++){const d=Zt(xn(p.id+"-"+f)),[v,y]=zn(w,i.across),M=new at(v,l-.009,y);if(i.kind==="mixed"&&f%2)for(let A=0;A<30;A++)h(M,A*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const A=Cc(d,o,(S,m,x,z,P)=>Xt(a,S,m,x,z,P),h),k=i.scale*(p.id==="south-lane-right-far-bed"&&f===0?.42:.68);A.shrub(M,d()*6.28,i.scale*i.heightScale*(.93+.16*d()),k)}}}for(const p of bh)uu(p,r("timberDark"),r("ironBlack"),r("terracotta"));const c=Ne({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});c.side=Do;function u(p,l,i){const f=new l0(l.build(),i);f.name="MP2-"+p,f.castShadow=f.receiveShadow=!0,e.add(f)}u("leaves",s,c);for(const[p,l]of n)u(p,l,t[p]);const g=fu(t);return e.add(g),e.userData.dispose=()=>{e.removeFromParent();for(const p of[...e.children,...g.children])p instanceof l0&&p.geometry.dispose();c.dispose()},e}const ad=t=>{const o=Hd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},Gl=t=>{const o=ad(t),e=o.outline;return o.hard?e:Yd(e,!0,o.corners??.3,o.corners??.3)},W2=t=>[...t,t[0]],El=ad("middle-pool-north-path"),Tl=El.lines.map(t=>fl(t)),jl=El.width/2,gu=Tl.map(t=>pl(t,jl)),vu=g1.difference([W2(Gl("middle-pool-north-lawn"))],[W2(gr)]).map(t=>t.map(o=>o.slice(0,-1))),wu=Gl("middle-pool-north-garden"),xu=Gl("middle-pool-north-front-patio"),bu=(t,o)=>Tl.some(e=>gs(t,o,e)<jl-.12),wa=dr.terraces.find(t=>t.id==="middle-pool-north-terrace"),Ns={ring:wa.outline,level:wa.rise,wall:wa.outline.slice(0,wa.planting.edges.length+1),wallHeight:wa.face.height,wallThickness:wa.face.thickness};function yu(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function rd(t,o){const e=sc(t,o),n=sc(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Mu=El.edges.filter(t=>t.kind==="hedge").map(t=>({line:rd(yu(Tl[t.line],t.span[0],t.span[1]),jl+t.width/2),height:t.height,depth:t.width})),ku={line:rd(Ns.wall,wa.planting.inset),height:Ns.wallHeight+.45,depth:.8},zu=[...Mu,ku].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const h=r[a],c=Math.hypot(s[0]-h[0],s[1]-h[1]),u=(s[0]-h[0])/c*.15,g=(s[1]-h[1])/c*.15,p=a===0?0:1,l=a===r.length-2?0:1;return{from:[h[0]-u*p,h[1]-g*p],to:[s[0]+u*l,s[1]+g*l],height:o,depth:e}})}),Tn={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, a white meter box with a tiled top on the pool side of the hedge (IMG_2195), and a slatted bin at the hedge's gate end (IMG_2678). An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Two hedges with the stone path between them lead to the gate (IMG_2678, aerial). A clipped hedge stands tight to the kerb on each side of the gate's tiles, and the pool-side hedge turns along the stone as far as the bin (IMG_2678, by eye, about 0.5 m). Estimated: their exact places (about 0.5 m, from the aerial moved onto the pool deck). The pollarded tree stands on the pool side of the path, where its trunk hides the stone in the December 2020 upstairs view (about 1.5 m). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[-.61,4],to:[1.72,5.26],height:1.32,depth:.6},{from:[1.72,5.26],to:[4.24,5.71],height:1.32,depth:.6},{from:[-1.73,5.6],to:[3.35,8.2],height:1.12,depth:.6}],gateHedges:[{from:[-1.68,5.51],to:[-2.64,6.11],height:1.12,depth:.6},{from:[-.99,3.93],to:[-.98,.75],height:1.32,depth:.6},{from:[-3.15,3.92],to:[-3.14,.74],height:1.08,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[6.22,9.73],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-1.2,6.55],turn:.5},{kind:"bin",at:[-2.89,6.37]}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. The path line from the south gate to its bend is measured on that view and on the aerial moved onto the pool deck, which agree to about 0.35 m; from the bend to the east gate it follows the aerial alone, between the two hedges. The stone from the south-west ramp to the south gate follows the lawn edge in the upstairs view; its middle is hidden there by the strelitzia. The strip from the pool deck by the shower to the bend is in IMG_2193, IMG_2194 and IMG_2711, placed on the aerial. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020. The stone, kerb, hedge and drain grille on the pool side of the south gate are in IMG_2192 and IMG_2334, where the tiles start only at the gate. The gate, bench planter and drain are drawn from data/middle_pool_south_gate.json.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[.02,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[.02,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.4,100.55],[-124,99.68],[-122.6,98.92],[-121.2,98.15],[-119.8,97.35],[-118.4,96.5],[-117.3,95.55],[-116.65,94.4],[-116.6,93.2],[-117.05,91.9],[-117.55,90.5],[-117.8,88.8],[-117.95,87],[-118.1,85]],pathWidth:1.05,links:[{line:[[-133.9,100],[-132.6,100.95],[-131,101.75],[-129.4,102.1],[-128,102.3],[-127,103.6]],width:1.5},{line:[[-126.75,104.1],[-127.85,102.4]],width:1.46},{line:[[-122.6,92.35],[-120.3,92.3],[-118.4,92.35],[-116.95,92.9]],width:.95}],walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],gateHedges:[{from:[.36,3.3],to:[.36,.4],height:1.15,depth:.6}],gateStone:[[.06,3.9],[.06,-.02],[-2.35,-.02],[-2.35,3.2],[-1.7,3.3],[-1.2,3.9]],kerbs:[{line:[[-.01,3.3],[-.01,.1]],width:.12,height:.07}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function M1(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,h=(r-e)/s,c="mirror"in t&&t.mirror?-1:1;return([u,g])=>[o+a*u-h*g*c,e+h*u+a*g*c]}const zc=(t,o)=>{const e=M1(t);return o.map(n=>({from:e(n.from),to:e(n.to),height:n.height+t.level,depth:n.depth}))},Su=Tn.sides.flatMap(t=>"gateHedges"in t?zc(t,t.gateHedges):[]),Pu=[...Tn.sides.flatMap(t=>t.furniture.filter(o=>o.kind==="bin"||o.kind==="meter-box").map(o=>{const[e,n]=M1(t)(o.at);return{x:e,z:n,r:o.kind==="bin"?.27:.4}})),...Tn.sides.flatMap(t=>[...zc(t,t.hedges),..."gateHedges"in t?zc(t,t.gateHedges):[]]).flatMap(t=>[t.from,t.to].map(([o,e])=>({x:o,z:e,r:t.depth/2})))],Au=[...zu,...Tn.sides.flatMap(t=>zc(t,t.hedges))],Iu=Tn.sides.flatMap(t=>{const o=M1(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),cd=Tn.sides.flatMap(t=>"path"in t?[{line:t.path,width:t.pathWidth},...t.links].map(o=>({line:fl(o.line),half:o.width/2})):[]),_u=(t,o)=>cd.some(e=>gs(t,o,e.line)<e.half-.12),Gu=([t,o])=>[-118.05+.8627*t+.5057*o,84.87-.5057*t+.8627*o],Ki=(t,o,e)=>[[t,-e],[o,-e],[o,e],[t,e]].map(Gu),Sc=.3,er=t=>[[...t,t[0]]],Eu=[[-126.9,101.6],[-125,100.9],[-125.8,102.3],[-126.02,103.8],[-127,103.4]],L2=Tn.sides.find(t=>"gateStone"in t),Tu=g1.union(g1.difference(Xd([...gu,...cd.map(t=>pl(t.line,t.half)),Ki(-.75,Sc,.86),Eu],1.1,.2).map(t=>t.map(o=>[...o,o[0]])),er(Ki(Sc,3,1.8)),er(gr)),er(L2.gateStone.map(M1(L2)))),ju=g1.difference(er([[-134.3,95.15],[-134.05,97.6],[-133.96,98.33],[-133.8,99.06],[-133.24,99.63],[-132.6,100.9],[-129.4,102.1],[-127.6,102.3],[-125.4,100.55],[-122.6,98.92],[-119.8,97.35],[-117.3,95.55],[-116.6,93.2],[-117.55,90.5],[-118,86.2],[-118.4,85.2],[-120.3,84.3],[-124,90]]),er(gr)),qu=Tn.sides.flatMap(t=>{const o=M1(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Du(t){const o=new Ao;o.name="MP1-patios";const e=new Be,n=new Be,r=new Be,s=new Be,a=new Be,h=new Be,c=new Be,u=new Be,g=new Be,p=new Be,l=new Be;for(const[m,...x]of vu)r.horizontal(m,.012,!0,void 0,x);r.horizontal(wu,.012),e.horizontal(xu,.022);const i=(m,x,z)=>{for(const P of x){const[_,...j]=P.map(I=>I.slice(0,-1));m.horizontal(_,z,!0,void 0,j)}};i(n,Tu,.024),i(r,ju,.014),g.horizontal(Ki(Sc,Sc+.14,.72),.024),s.horizontal(Ns.ring,Ns.level),Ns.ring.forEach(([m,x],z)=>{const[P,_]=Ns.ring[(z+1)%Ns.ring.length],j=Ns.level;a.quad([m,0,x],[m,j,x],[P,j,_],[P,0,_]),a.quad([P,0,_],[P,j,_],[m,j,x],[m,0,x])});const f=Ns.wall,w=sc(f,Ns.wallThickness),d=sc(f,-Ns.wallThickness),v=w[2][1]<d[2][1]?w:d;La(a,f.map((m,x)=>({left:v===w?v[x]:m,right:v===w?m:v[x],base:0,top:Ns.wallHeight})));for(const m of Tn.sides){const x=M1(m),z=m.level;for(const P of m.patios){const _=P.ring.map(x);(P.paving==="stone"?n:e).horizontal(_,z),z>.1&&_.forEach(([j,I],G)=>{const[E,T]=_[(G+1)%_.length];a.quad([j,0,I],[j,z,I],[E,z,T],[E,0,T]),a.quad([E,0,T],[E,z,T],[j,z,I],[j,0,I])})}for(const P of m.lawns)r.horizontal(P.map(x),z-.008);if("path"in m&&r.horizontal(pl(fl(m.path).slice(3,-4),1.6),z-.012),"kerbs"in m)for(const P of m.kerbs){const[[_,j],[I,G]]=P.line.map(x),E=Math.hypot(I-_,G-j);l.obox((_+I)/2,(j+G)/2,(I-_)/E,(G-j)/E,E,P.width,0,P.height)}for(const P of m.walls){const _=P.points.map(x),j=P.thickness/2;La(a,_.map(([I,G],E)=>{const[T,R]=_[Math.max(0,E-1)],[q,W]=_[Math.min(_.length-1,E+1)],C=Math.hypot(q-T,W-R),F=-(W-R)/C*j,V=(q-T)/C*j;return{left:[I-F,G-V],right:[I+F,G+V],base:0,top:P.height}}))}for(const P of m.furniture){const[_,j]=x(P.at),[I,G]=x([P.at[0]+1,P.at[1]]);y(P,_,z,j,Math.atan2(G-j,I-_)+(P.turn??0))}}function y(m,x,z,P,_){const j=Math.cos(_),I=Math.sin(_),G=(R,q)=>[x+j*R-I*q,P+I*R+j*q],E=(R,q,W)=>{const[C,F]=G(R,q);return new at(C,z+W,F)},T=(R,q,W,C,F,V,B,N=0)=>R.obox(...G(q,W),Math.cos(_+N),Math.sin(_+N),C,F,z+V,z+B);if(m.kind==="table"){T(u,0,0,1.3,.8,.71,.745);for(const q of[-.57,.57])for(const W of[-.33,.33])T(c,q,W,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,m.chairs).forEach(([q,W,C])=>{const F=Math.cos(C);T(u,q,W,.45,.42,.42,.45);for(const V of[-.21,.21])T(c,q+V,W+.19*F,.035,.035,0,.42),T(c,q+V,W-.2*F,.035,.035,0,.88),T(c,q+V,W,.045,.42,.62,.65);for(const V of[.58,.7,.8])T(u,q,W-.2*F,.4,.022,V,V+.075)})}else if(m.kind==="recliner"){h.seed=.3;const R=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let q=1;q<R.length;q++){const[W,C]=R[q-1],[F,V]=R[q],B=[E(W,-.24,C),E(W,.24,C),E(F,.24,V),E(F,-.24,V)].map(N=>[N.x,N.y,N.z]);h.quad(B[0],B[1],B[2],B[3]),h.quad(B[3],B[2],B[1],B[0]);for(const N of[-.26,.26])Xt(c,E(W,N,C),E(F,N,V),.014)}for(const q of[-.28,.28])Xt(c,E(-.42,q,.01),E(.3,q,.62),.014),Xt(c,E(.4,q,.01),E(-.4,q,.62),.014),Xt(c,E(-.42,q,.63),E(.32,q,.63),.02)}else if(m.kind==="covered"){const[R,q,W]=m.size,C=h;C.seed=m.color==="green"?2:.3;const F=(N,H)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([K,ft])=>{const gt=E(K*R*N/2,ft*q*N/2,H);return[gt.x,gt.y,gt.z]}),V=[F(.97,.02),F(1.03,W*.45),F(1,W-.04),F(.9,W)],B=N=>{C.quad(N[0],N[1],N[2],N[3]),C.quad(N[3],N[2],N[1],N[0])};for(let N=1;N<V.length;N++)for(let H=0;H<4;H++)B([V[N-1][H],V[N-1][(H+1)%4],V[N][(H+1)%4],V[N][H]]);B(V[3])}else if(m.kind==="mat")for(let R=0;R<12;R++)h.seed=R%2?1:0,T(h,-.55+R*.1,0,.1,.85,.004,.016);else if(m.kind==="light")T(c,0,0,.11,.11,0,.3),T(a,0,0,.13,.13,.3,.44),T(c,0,0,.17,.17,.44,.475);else if(m.kind==="meter-box")T(a,0,0,.95,.42,0,.98),T(e,0,0,1.05,.52,.98,1.03),T(c,0,.215,.4,.012,.5,.72);else if(m.kind==="bin"){for(let R=0;R<16;R++){const q=R/16*Math.PI*2;T(p,Math.cos(q)*.24,Math.sin(q)*.24,.025,.07,.1,.84,q)}Xt(p,E(0,0,.06),E(0,0,.8),.215),h.seed=4,Xt(p,E(0,0,.8),E(0,0,.83),.24);for(const R of[-.18,-.09,0,.09,.18]){const q=2*Math.sqrt(.0576-R*R);T(h,R,0,.03,q,.85,.87),T(h,0,R,q,.03,.85,.87)}for(let R=0;R<24;R++){const q=R/24*Math.PI*2;T(h,Math.cos(q)*.255,Math.sin(q)*.255,.035,.07,.83,.875,q)}}else if(m.kind==="parasol"){h.seed=m.color==="orange"?3:m.color==="dark"?0:m.color==="cream"?.7:1;const R=8,q=2.62;T(c,0,0,.42,.42,0,.07),Xt(u,E(0,0,.05),E(0,0,q+.06),.021);const W=(F,V)=>Array.from({length:R+1},(B,N)=>{const H=E(Math.cos(N*2*Math.PI/R)*F,Math.sin(N*2*Math.PI/R)*F,V);return[H.x,H.y,H.z]}),C=m.closed?[W(.03,q),W(.1,2.2),W(.14,1.45),W(.07,1.3)]:[W(.03,q),W(1.4,2.12),W(1.4,1.98)];for(let F=1;F<C.length;F++)for(let V=0;V<R;V++){const[B,N,H,K]=[C[F-1][V],C[F-1][V+1],C[F][V+1],C[F][V]];h.quad(B,N,H,K),h.quad(K,H,N,B)}if(!m.closed)for(let F=0;F<R;F++){const[V,B,N]=C[1][F];Xt(u,E(0,0,1.95),new at(V,B-.02,N).lerp(E(0,0,q-.04),.45),.009)}}}const M=Ne({key:"patio-stone",surface:`${Dc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),A=Ne({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  if(vPSeed>3.5) s.albedo=vec3(.022,.034,.03); // painted iron
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),k=Ne({key:"patio-kerb",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.47,.44,.37)*(.86+.2*vnoise(wp*9.)+.1*vnoise(wp*70.));
  s.rough=.92;
  return s;
}`}),S=(m,x,z,P=!0)=>{if(!x.idx.length)return;const _=new l0(x.build(),z);_.name="MP1-patio-"+m,_.castShadow=P,_.receiveShadow=!0,o.add(_)};return S("tiles",e,t.terracotta,!1),S("stone",n,M,!1),S("lawns",r,t.lawn,!1),S("walls",a,t.painted),S("soil",s,_l(),!1),S("cloth",h,A),S("frames",c,t.lounger),S("wood",u,t.timber),S("bin",p,t.timberBench),S("kerbs",l,k),S("pebble",g,t.junctionStone,!1),o}const Wu="6265801UF1366N_part5",Lu=.515,Ru=.17,Cu=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Nu=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Fu={u:[.35,1.85],top:7.5,over:{y:6}},Vu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Bu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],nn={building:Wu,patio:Lu,recess:Ru,fronts:Cu,steps:Nu,corner:Fu,balcony:Vu,vines:Bu},$u=nn.fronts,Uu=An.find(t=>t.id===nn.building).ring,Pc=t=>Uu[t];function V1([t,o]){const[e,n]=Pc(t),[r,s]=Pc(o),a=Math.hypot(r-e,s-n),h=(r-e)/a,c=(s-n)/a,u=t<o?1:-1;return{len:a,at:(g,p,l)=>[e+h*g+c*u*l,p,n+c*g-h*u*l]}}const Vr=(t,o,e)=>{const[n,r]=Pc(o),[s,a]=Pc(e),h=(s-n)**2+(a-r)**2,c=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/h;return c>-.02&&c<1.02&&Math.hypot(t[0]-n-c*(s-n),t[1]-r-c*(a-r))<.06},Ou=[...nn.fronts,...nn.steps].map(t=>t.corners),Hu=[[44,45],[53,55]];function id(t,o){const e=n=>Vr(t,n[0],n[1])&&Vr(o,n[0],n[1]);return Ou.some(e)?"traced":Hu.some(e)||Vr(t,54,52)&&!Vr(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const Yu=nn.vines.map(t=>{const o=V1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,h])=>o.at(a,h,.06)),out:[r-e,s-n]}});function Xu([t,o,,e],n,r=0){const a=(t+o)/2,h=(o-t)/2;return Array.from({length:15},(c,u)=>{const g=1-2*u/14;return[a+(h-r)*g,e-r-n*g*g]})}function Zu(t){var S;const o=new Ao;o.name="MP1-west-fronts";const e=new Be,n=new Be,r=new Be,s=new Be,a=new Be,h=new Be,c=new Be,u=new Be,g=new Be,p=(m,x,z,P,_,j,I,G)=>{const[E,,T]=x.at((z+P)/2,0,(_+j)/2),[R,,q]=x.at(0,0,0),[W,,C]=x.at(1,0,0);m.obox(E,T,W-R,C-q,P-z,Math.abs(j-_),I,G);const F=[[z,_],[P,_],[P,j],[z,j]].map(([K,ft])=>x.at(K,I,ft)),[V,B,,N]=F;(B[2]-V[2])*(N[0]-V[0])-(B[0]-V[0])*(N[2]-V[2])<0||F.reverse(),m.quad(F[0],F[1],F[2],F[3])},l=(m,x,z,P,_=[])=>{const j=[z,..._].flat(),I=q=>q.map(([W,C])=>new L0(W,C)),G=x.at(0,0,0),E=x.at(0,0,1),T=[E[0]-G[0],0,E[2]-G[2]],R=j.map(([q,W])=>m.vertex(x.at(q,W,P),T,q,W));for(const[q,W,C]of ca.triangulateShape(I(z),_.map(I))){const[F,V,B]=[q,W,C].map(H=>new at(...x.at(j[H][0],j[H][1],P))),N=V.sub(F).cross(B.sub(F)).dot(new at(...T))>0;m.tri(R[q],R[N?W:C],R[N?C:W])}},i=(m,x,z)=>{for(let P=1;P<x.length;P++)m.quad(x[P-1],x[P],z[P],z[P-1]),m.quad(z[P-1],z[P],x[P],x[P-1])},f=m=>{const[x,z,P]=m.opening;return[[x,P],[z,P],...Xu(m.opening,m.sag)]},w=(m,x,z)=>{const[P,_,j,I]=x.opening,G=(P+_)/2,E=(_-P)/2,T=W=>I-x.sag*((W-G)/E)**2;if(l(s,m,f(x),-z+.005),x.kind==="window"){for(const W of[P,_-.045])p(r,m,W,W+.045,-z,-z+.05,j,T(W+.02));p(r,m,P,_,-z,-z+.05,j,j+.05),p(r,m,P,_,-z,-z+.05,I-x.sag-.02,I-.01),p(c,m,P-.03,_+.03,-z,.03,j-.045,j);return}const R=x.leaves??2,q=(_-P)/R;for(let W=0;W<R;W++){if(x.ajar&&W>0&&W<R-1||x.ajar&&R===2&&W===0)continue;const C=P+W*q+.008,F=C+q-.016,V=-z+.02,B=.04,N=Math.min(T(C),T(F));for(const gt of[C,F-.06])p(r,m,gt,gt+.06,V,V+B,j+.01,Math.min(T(gt),T(gt+.06)));const H=Array.from({length:7},(gt,Wt)=>C+(F-C)*Wt/6);l(r,m,[[C,N-.1],[F,N-.1],...H.slice().reverse().map(gt=>[gt,T(gt)])],V+B);const K=N-j,ft=K>1.6?[.01,K*.42,K-.12]:[.01,K*.5,K-.12];for(const gt of ft)p(r,m,C,F,V,V+B,j+gt,j+gt+.08);for(let gt=j+.12;gt<N-.1;gt+=.055)p(r,m,C+.05,F-.05,V+.004,V+B-.01,gt,gt+.037)}},d=(m,x,z,P)=>{const _=(j,I,G)=>Array.from({length:17},(E,T)=>{const R=2*T/16-1;return m.at((x[0]+x[1])/2+R*((x[1]-x[0])/2+G),z+j+P*(1-R*R),I)});for(const[j,I,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])i(n,_(j,G,G),_(I,G,G)),i(n,_(j,0,G),_(j,G,G)),i(n,_(I,0,G),_(I,G,G))},v=(m,x,z,P)=>{const _=(I,G,E)=>new at(...m.at(I,E,G));p(n,m,x[0],x[1],0,P+.03,z[0]-.09,z[0]),p(c,m,x[0]-.01,x[1]+.01,0,P+.04,z[0],z[0]+.02);for(const I of[z[0]+.08,z[1]]){Xt(a,_(x[0],P,I),_(x[1],P,I),.011);for(const G of x)Xt(a,_(G,0,I),_(G,P,I),.011)}const j=Math.round((x[1]-x[0])/.1);for(let I=0;I<=j;I++){const G=x[0]+(x[1]-x[0])*I/j;Xt(a,_(G,P,z[0]+.02),_(G,P,z[1]),.007)}},y=(m,x,z)=>{p(n,m,x-.055,x+.055,0,.03,z-.05,z+.42),p(g,m,x-.06,x+.06,.06,.18,z+.04,z+.28);for(const P of[-.065,.05])for(const _ of[.055,.17])p(n,m,x+P,x+P+.015,_,_+.015,z+.02,z+.3);p(n,m,x-.08,x+.08,.03,.2,z+.28,z+.32),p(n,m,x-.045,x+.045,.07,.165,z+.32,z+.38),p(n,m,x-.075,x+.075,.03,.195,z,z+.035)};for(const m of $u){const x=V1(m.corners),z=m.from??0,P=(S=m.panels)==null?void 0:S[0],_=I=>P&&I.opening[3]<P.y[1]?P.out:0,j=m.openings.filter(I=>!_(I));if(e.seed=.4,l(e,x,[[z,-.02],[x.len,-.02],[x.len,m.top],[z,m.top]],0,j.map(f)),p(e,x,z,x.len,-.28,-.005,Math.max(5.6,...m.openings.map(I=>I.opening[3]+.04)),m.top-.001),P){const I=m.openings.filter(T=>_(T)>0),[G,E]=P.u;l(e,x,[[G,P.y[0]],[E,P.y[0]],[E,P.y[1]],[G,P.y[1]]],P.out,I.map(f)),i(e,[x.at(E,P.y[0],0),x.at(E,P.y[1],0),x.at(G,P.y[1],0),x.at(G,P.y[0],0)],[x.at(E,P.y[0],P.out),x.at(E,P.y[1],P.out),x.at(G,P.y[1],P.out),x.at(G,P.y[0],P.out)]);for(const T of P.bands)p(n,x,G,E+.05,0,P.out+.05,T,T+.05),p(n,x,G,E+.03,0,P.out+.025,T-.035,T)}for(const I of m.openings){const G=_(I),E=nn.recess,T=[...f(I),f(I)[0]],R=G?G-.012:E;i(e,T.map(([q,W])=>x.at(q,W,G)),T.map(([q,W])=>x.at(q,W,G-R))),w({len:x.len,at:(q,W,C)=>x.at(q,W,C+G)},I,R)}if(m.windowHood){const{u:[I,G],y:E,cornice:T,top:R}=m.windowHood,q=m.openings[0].opening;for(const[F,V]of[[I,q[0]-.03],[q[1]+.03,G]])p(n,x,F,V,0,.06,E[0],E[1]);p(n,x,I,G,0,.06,q[3]+.05,E[1]),p(n,x,I-.04,G+.04,0,.1,E[1],E[1]+.05),p(n,x,I-.03,G+.03,0,.05,E[1]+.05,T),p(n,x,I-.17,G+.17,0,.22,T,T+.05);const W=(F,V)=>x.at(F,T+.05,V),C=(F,V)=>x.at(F,R,V);i(n,[W(I-.13,0),W(I-.13,.18),W(G+.13,.18),W(G+.13,0)],[C(I,0),C(I,.05),C(G,.05),C(G,0)]),p(n,x,I-.02,G+.02,0,.08,R,R+.04)}if(m.awning){const{u:[I,G],y:E,drop:T,out:R}=m.awning,q=(P==null?void 0:P.out)??0;p(n,x,I,G,q,q+.12,E-.02,E+.08);const W=(F,V,B)=>x.at(F,B,V);i(u,[W(I,q+.04,E),W(G,q+.04,E)],[W(I,q+R,E-T*.5),W(G,q+R,E-T*.5)]);const C=Array.from({length:57},(F,V)=>I+(G-I)*V/56);i(u,C.map(F=>W(F,q+R,E-T*.5)),C.map((F,V)=>W(F,q+R,E-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(m.column){const{u:I,y:[G,E]}=m.column,T=R=>new at(...x.at(I,R,.02));Xt(n,T(G),T(E-.1),.085,.075,14);for(const[R,q]of[[0,.1],[E-G-.16,.095],[E-G-.08,.115]])Xt(n,T(G+R),T(G+R+.05),q,q,14)}m.sill&&p(c,x,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const I of m.doorHoods??[]){d(x,I.u,I.y,I.rise);const G=m.openings[m.openings.length-1].opening;for(const[E,T]of[[I.u[0]+.06,G[0]-.04],[G[1]+.04,I.u[1]-.06]])p(n,x,E,T,0,.045,nn.patio,I.y+.02)}for(const I of m.railings??[])v(x,I.u,I.y,I.out);if(m.cornice){const{u:[I,G],y:E,out:T}=m.cornice;for(const[R,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])p(n,x,I,G,0,T+q-.06,E+R,E+R+.06)}for(const[I,G]of m.lanterns??[])y({len:x.len,at:(E,T,R)=>x.at(E,T,R+((P==null?void 0:P.out)??0))},I,G)}for(const m of nn.steps){const x=V1(m.corners);l(e,x,[[0,-.02],[x.len,-.02],[x.len,m.top],[0,m.top]],0);const z=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,x.len]:[0,1.2];p(e,x,z[0],z[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,x],top:z,over:P}=nn.corner,_=V1([54,52]);p(e,_,m,x,-2.1,-.004,-.02,z-.002),p(e,_,m,x,-4.2,-2.1,P.y,z-.002)}{const m=nn.balcony,x=V1(m.corners),[z,P]=m.u,_=(N,H,K)=>new at(...x.at(N,H,K)),j=-.68;p(n,x,z,P,j,m.out+.06,m.deck[0],m.deck[1]),p(n,x,z-.02,P+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)p(r,x,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),p(r,x,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),p(r,x,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);p(r,x,z-.05,P+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),p(r,x,z,P,m.out-.09,m.out-.01,m.rail-.06,m.rail),p(r,x,z,P,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=z+.13;N<P-.05;N+=.135)p(r,x,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[z+.03,P-.03]){p(r,x,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),p(r,x,N-.05,N+.05,j,m.out,m.beam,m.beam+.13);for(let H=.1;H<m.out-.12;H+=.135)p(r,x,N-.02,N+.02,H,H+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)Xt(r,_(N,m.braceFoot,j+.03),_(N,m.deck[0]+.02,.1),.05,.05,6);const I=m.roof,[G,E]=I.u,[T,R]=I.eave,q=j-.02,W=Math.hypot(T-q,I.ridge-R),C=(N,H,K)=>x.at(N,K,H),F=.21,V=Math.round((E-G)/F),B=7;for(let N=0;N<V;N++){const H=G+(N+.5)*(E-G)/V;for(let K=0;K<B;K++){const ft=K/B,gt=(K+1.12)/B,Wt=(Tt,Ct)=>_(H,R+(I.ridge-R)*Tt+Ct,T+(q-T)*Tt);h.seed=(N*7+K*13)%17/17,Xt(h,Wt(ft,.05),Wt(Math.min(1,gt),.02),.088,.07,10)}}h.quadUV(C(G,T,R),C(E,T,R),C(E,q,I.ridge),C(G,q,I.ridge),[0,0],[E-G,0],[E-G,W],[0,W]),h.quadUV(C(E,T,R),C(G,T,R),C(G,q,I.ridge),C(E,q,I.ridge),[0,0],[E-G,0],[E-G,W],[0,W]),i(n,[C(G,T-.04,R-.03),C(E,T-.04,R-.03)],[C(G,j,m.beam+.1),C(E,j,m.beam+.1)]),p(n,x,G,E,T-.08,T-.02,R-.09,R);for(const N of[G,E])i(n,[C(N,T-.02,R-.09),C(N,q,R-.09)],[C(N,T-.02,R),C(N,q,I.ridge)]);Xt(h,_(G,I.ridge+.03,q+.04),_(E,I.ridge+.03,q+.04),.1,.1,10)}const M=Ne({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});M.side=Do;const A=Ne({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(m,x,z,P=!0)=>{if(!x.idx.length)return;const _=new l0(x.build(),z);_.name="MP1-west-"+m,_.castShadow=P,_.receiveShadow=!0,o.add(_)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",h,A),k("sills",c,t.terracotta),k("awning",u,M),k("lanterns",g,t.glass,!1),o}const R2=new at,C2=new at,N2=new at;function oa(t,o,e,n){const r=(a,h)=>h.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new at);r(e,R2).sub(s),r(n,C2).sub(s),N2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),R2.cross(C2).dot(N2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Br(t,[o,e],n,r,s=14,a=0,h=Math.PI*2){const c=t.vertexCount;let u=0;r.forEach(([p,l],i)=>{const[f,w]=r[Math.max(0,i-1)],[d,v]=r[Math.min(r.length-1,i+1)],y=Math.hypot(d-f,v-w)||1,M=(v-w)/y,A=-(d-f)/y;i&&(u+=Math.hypot(p-f,l-w));for(let k=0;k<=s;k++){const S=a+(h-a)*k/s;t.vertex([o+Math.cos(S)*p,n+l,e+Math.sin(S)*p],[Math.cos(S)*M,A,Math.sin(S)*M],(p||.01)*S,u)}});const g=s+1;for(let p=1;p<r.length;p++)for(let l=0;l<s;l++){const i=c+(p-1)*g+l,f=c+p*g+l;r[p-1][0]>0&&oa(t,i,i+1,f),r[p][0]>0&&oa(t,i+1,f+1,f)}}function F2(t,o,e,n,r,s){const h=[0,1,2,3].map(i=>{const f=i*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),c=[[0,n],...h,...h.map(([i,f])=>[e-i,f]).reverse(),[e,n]],u=o.slice(1).map((i,f)=>{const w=o[f],d=Math.hypot(i[0]-w[0],i[1]-w[1]);return[(i[0]-w[0])/d,(i[1]-w[1])/d]}),g=([i,f])=>[-f*s,i*s];let p=0;const l=[];u.forEach((i,f)=>{const w=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),d=[f,f+1].map((v,y)=>{const M=y?u[f+1]:u[f-1],A=g(i),k=M?g(M):A,S=M&&i[0]*M[0]+i[1]*M[1]>.8,m=[A[0]+k[0],A[1]+k[1]],x=2/Math.max(m[0]**2+m[1]**2,.8),z=[m[0]*x,m[1]*x],P=Math.hypot(...m),_=S?[m[0]/P,m[1]/P]:A;return c.map(([j,I],G)=>{const[E,T]=c[Math.max(0,G-1)],[R,q]=c[Math.min(c.length-1,G+1)],W=Math.hypot(R-E,q-T),C=-(q-T)/W,F=(R-E)/W,V=[o[v][0]+z[0]*j,I,o[v][1]+z[1]*j];return{at:V,id:t.vertex(V,[_[0]*C,F,_[1]*C],p+y*w,I)}})});f||l.push(d[0].map(v=>v.at)),f===u.length-1&&l.push(d[1].map(v=>v.at));for(let v=1;v<c.length;v++){const[y,M,A,k]=[d[0][v-1].id,d[1][v-1].id,d[1][v].id,d[0][v].id];oa(t,y,M,A),oa(t,y,A,k)}p+=w}),l.forEach((i,f)=>{const w=f?u[u.length-1]:[-u[0][0],-u[0][1]],d=i.map(v=>t.vertex(v,[w[0],0,w[1]],0,v[1]));for(let v=1;v<d.length-1;v++)oa(t,d[0],d[v],d[v+1])})}function Ku(t,o,e,n){const r=o.reduce((p,l)=>p+l[0],0)/o.length,s=o.reduce((p,l)=>p+l[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],h=t.vertexCount;for(const[p,l,i]of a)o.forEach(([f,w],d)=>{const[v,y]=o[(d+o.length-1)%o.length],[M,A]=o[(d+1)%o.length];let k=A-y,S=-(M-v);const m=Math.hypot(k,S);k*(f-r)+S*(w-s)<0&&(k=-k,S=-S);const x=Math.sqrt(1-i*i);t.vertex([f-k/m*p,l,w-S/m*p],[k/m*x,i,S/m*x],d*.03,l)});const c=o.length;for(let p=1;p<a.length;p++)for(let l=0;l<c;l++){const i=(l+1)%c,f=h+(p-1)*c,w=h+p*c;oa(t,f+l,f+i,w+l),oa(t,f+i,w+i,w+l)}const u=t.vertex([r,n,s],[0,1,0],0,0),g=h+(a.length-1)*c;for(let p=0;p<c;p++)oa(t,u,g+p,g+(p+1)%c)}function po(t,o,e,n,r,s,a,h){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,h)}function Gs(t,o,e,n,r,s=0){const a=e/2+s,h=o+n+s,c=(a*a+r*r)/(2*r),u=Math.asin(a/c);return[[t-a,o],...Array.from({length:15},(g,p)=>{const l=-u+2*u*p/14;return[t+Math.sin(l)*c,h-c+Math.cos(l)*c]}),[t+a,o]]}function Ju(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),h=Math.asin(s/a),c=u=>Array.from({length:17},(g,p)=>{const l=-h+2*h*p/16;return[t+Math.sin(l)*u,o-a+Math.cos(l)*u]});return[...c(a),...c(a+r).reverse()]}function Xr(t,o,e,n,r,s,a,h){const u=[[r,r+.1],...h?[[h-.045,h+.045]]:[],[s-.06,s]];for(const[p,l]of[[e,e+.055],[n-.055,n]])po(t,o,p,l,a,a+.035,r,s);for(const[p,l]of u)po(t,o,e+.055,n-.055,a+.003,a+.035,p,l);const g=(p,l,i)=>{const[f,w]=pt(o,p,l);return[f,i,w]};for(let p=1;p<u.length;p++){const l=u[p-1][1],i=u[p][0],f=Math.round((i-l)/.046),w=(i-l)/f;for(let d=0;d<f;d++){const v=l+d*w,y=e+.055,M=n-.055;t.quad(g(M,a+.006,v),g(y,a+.006,v),g(y,a+.03,v+w*1.05),g(M,a+.03,v+w*1.05)),t.quad(g(M,a+.016,v-.011),g(y,a+.016,v-.011),g(y,a+.006,v),g(M,a+.006,v))}}}function Qu(t,o,e,n){const{frame:r,width:s,depth:a}=of,h=ko+2.72,c=.27,u=k=>6.09+.56*k,g=(k,S,m,x)=>[[k,m],[S,m],[S,x],[k,x]],p=(k,S,m)=>{const[x,z]=pt(r,k,S);return[x,m,z]};function l(k,S,m,x,z,P){const I=Array.from({length:k},(E,T)=>s*(T+.5)/k),G=I.map(E=>Gs(E,z,.91,P,.14));no(t,r,S,S+.26,g(0,s,m,x),G);for(const E of I){no(o,r,S+.14,S+.19,Gs(E,z,.91,P,.14,.01));for(const[T,R]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])Xr(o,r,T,R,z+.01,z+P-.14,S+.1,z+P*.52)}}l(2,0,-.02,h-.18,ko,2.14),l(3,c,h-.02,u(c)-.035,h+.035,2.6),no(t,r,-.22,a+.12,g(-.025,s+.025,h-.21,h)),no(t,r,-.265,-.205,g(-.06,s+.06,h-.11,h-.035));const i=a0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])no(t,i,k,k+.105,[[.02,h],[c+.02,h],[c+.02,u(c)],[.02,u(.02)]]);no(t,i,-.08,.06,g(c,1.05,h-.02,u(c)-.055));for(const k of[.11,s/2,s-.11])no(o,i,k-.035,k+.035,[[-.2,h-.21],[0,h-.77],[0,h-.21]]);const f=-.105;for(const k of[h+.09,h+1.01]){no(o,r,f-.038,f+.038,g(.055,s-.055,k,k+.055));for(const S of[.09,s-.09])po(o,r,S-.032,S+.032,f,.06,k,k+.055)}for(let k=0;k<=24;k++){const S=.09+(s-.18)*k/24,m=k%8===0,x=m?.043:.022;po(o,r,S-x,S+x,f-x,f+x,m?h:h+.13,m?u(f)-.12:h+1.02)}const w=-.34,d=(k,S,m,x,z,P)=>no(o,i,m,x,[[k,u(k)+P-z],[S,u(S)+P-z],[S,u(S)+P],[k,u(k)+P]]);d(w,c+.035,-.09,s+.09,.085,0),d(f-.065,f+.065,.015,s-.015,.12,-.08),no(t,r,w-.025,w+.02,g(-.1,s+.1,u(w)-.09,u(w)+.01));const v=e.seed;e.seed=n;const y=16,M=2,A=(c-w)/M;for(let k=0;k<y;k++){const S=(s+.18)*(k+.5)/y-.09;for(let m=0;m<M;m++){const x=(z,P,_)=>{const j=Math.PI*P/8,I=(z?.088:.111)-_,G=w+m*A+(z?A+.012:-.053);return p(S-I*Math.cos(j),G,u(G)+.003+I*Math.sin(j))};for(let z=0;z<8;z++)e.quad(x(!1,z,0),x(!0,z,0),x(!0,z+1,0),x(!1,z+1,0)),e.quad(x(!1,z,0),x(!1,z+1,0),x(!1,z+1,.016),x(!1,z,.016)),m===0&&e.quad(x(!1,z,.016),x(!1,z+1,.016),x(!0,z+1,.016),x(!0,z,.016))}}e.seed=v}const t4=0,ki=1,e4=2,o4=3,zi=4,Si=5,V2=6,Zr=[];function s4(t,o,e){return Sh(t,o)?(Zr.push({p:t,q:o,height:e}),!0):!1}function Pi(t,o,e,n){const r=a=>n*ve(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const h=t[a],c=t[(a+1)%t.length],u=r(h),g=r(c);if(u>=0&&s.push(h),u*g<0){const p=u/(u-g);s.push([h[0]+(c[0]-h[0])*p,h[1]+(c[1]-h[1])*p])}}return s}function n4(t){const o=new Ao;o.name="NP1-gateway-patio";const e=new Be,n=new Be,r=new Be,s=new Be,a=new Be,h=new Be,c=new Be;n.horizontal(ur,.012);for(const k of[H0,bn])n.horizontal(k.outline,.008);n.horizontal(Zd(H0),ko);const u=r.seed;r.seed=3172,r.horizontal(Pi(bn.outline,qo,fs.width/2,-1),bn.rise+.012),r.seed=u;for(const k of kh(H0)){const S=C1(H0),m=H0.face.thickness,x=[...K1(k,S*(m-.02)),...K1(k,S*1.12).reverse()],z=Pi(x,qo,js.across,1),P=Math.sign(ve(Yr,...k[0])[1]);r.horizontal(Pi(z,Yr,Hs.width/2,P),ko+.012)}const g=.055;e.seed=3171,p(qo,fs.stair.risers,fs.stair.tread,fs.width,0),p(Yr,Hs.risers,Hs.tread,Hs.width,.01),e.seed=3170;for(const k of[H0,bn])for(const S of Ai(k))k===H0&&Math.hypot(S[0][0]-k.outline[1][0],S[0][1]-k.outline[1][1])<.001&&(S[0]=pt(qo,.025,js.across)),F2(e,S,k.face.thickness,-.03,ii(k),C1(k));{const{r:k,across:S,front:m,back:x}=js,z=m+k,P=ii(H0),_=(G,E)=>pt(qo,G,S+E),j=e.vertexCount,I=Array.from({length:17},(G,E)=>_(z-k*Math.sin(E*Math.PI/16),-k*Math.cos(E*Math.PI/16)));Ku(e,[...I,_(x,k),_(x,-k)],-.03,P);for(let G=3*j;G<e.pos.length;G+=3){const E=ve(qo,e.pos[G],e.pos[G+2])[0];if(E>=z||e.pos[G+1]<0)continue;const T=Math.min(1,(z-E)/k),R=Math.sqrt(1-T*T);e.pos[G+1]-=k*(1-R);const q=new at(e.nor[G],e.nor[G+1],e.nor[G+2]),W=T/Math.max(R,.01);q.set(q.x-W*q.y*qo.ax,q.y,q.z-W*q.y*qo.az).normalize(),e.nor[G]=q.x,e.nor[G+1]=q.y,e.nor[G+2]=q.z}}{const k=ta,[S,m,x,z]=k.outline,P=k.face.thickness;F2(e,[S,m],P,-.03,ii(k),C1(k));const _=K1([S,m],C1(k)*(P-.02)),j=k.rise+.012;r.horizontal([..._,x,z],j);for(const[I,G]of[[_[1],x],[x,z],[z,_[0]]])e.quad([I[0],-.03,I[1]],[G[0],-.03,G[1]],[G[0],j,G[1]],[I[0],j,I[1]])}H0.edges.forEach((k,S)=>{if(k.kind!=="end"||k.open||S===Hs.edge)return;const{a:m,b:x,n:z}=ll(H0,S),P=H0.face.thickness;e.obox((m[0]+x[0])/2+z[0]*P/2,(m[1]+x[1])/2+z[1]*P/2,(x[0]-m[0])/Math.hypot(x[0]-m[0],x[1]-m[1]),(x[1]-m[1])/Math.hypot(x[0]-m[0],x[1]-m[1]),Math.hypot(x[0]-m[0],x[1]-m[1]),P,-.03,ko-.004)}),e.seed=0;for(const{p:k,q:S,height:m}of Zr)!zh(k,S)&&!$i.some(x=>Ya(x,k)&&Ya(x,S))&&no(e,a0(k,[S[0]-k[0],S[1]-k[1]]),0,.2,ma(0,Math.hypot(S[0]-k[0],S[1]-k[1])+.15,-.02,m));$i.forEach(l),Qu(e,s,c,ki);for(const k of Bi)f(k);function p(k,S,m,x,z){const P=x/2-z,_=ko/S,j=(S-1)*m;for(let I=0;I<S;I++){const G=I*m,E=_*(I+1),T=I===S-1,R=k===qo&&I===0,q=T?j+.001:G+m+.02,W=Array.from({length:9},(F,V)=>[G-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-P+2*P*V/8]);if(R){const F=[[q,-P],[.21,-P-.055],[.105,-P-.12]];for(let B=0;B<=6;B++){const N=Math.PI*B/12;F.push([.068-.085*Math.sin(N),-P-.065-.085*Math.cos(N)])}W.unshift(...F);const V=[...W,[q,P]].map(([B,N])=>pt(k,B+.012,N));for(let B=1;B<V.length;B++){const[N,H]=V[B-1],[K,ft]=V[B];e.quad([N,-.03,H],[K,-.03,ft],[K,E-g,ft],[N,E-g,H])}n.horizontal([[.22,-P],[-.11,-P],[-.11,-P-.28],[.22,-P-.28]].map(([B,N])=>pt(k,B,N)),.014)}else po(e,k,G,T?j+.05:j,-P,P,I?_*I-.01:-.03,E-g);const C=[...W,[q,P],...R?[]:[[q,-P]]].map(([F,V])=>pt(k,F,V));n.horizontal(C,E),R&&n.horizontal(C,E-g,!1);for(let F=0;F<(R?W.length:W.length-1);F++){const[V,B]=[C[F],C[F+1]];n.quad([V[0],E-g,V[1]],[B[0],E-g,B[1]],[B[0],E,B[1]],[V[0],E,V[1]]),n.quad([B[0],E-g,B[1]],[V[0],E-g,V[1]],[V[0],E,V[1]],[B[0],E,B[1]])}}}function l(k,S){const{length:m,door:x}=k,{ax:z,az:P,cx:_,cz:j,ox:I,oz:G}=k.frame,E=a0([I-_*mc,G-j*mc],[z,P]),T=Zr.find(jt=>Ya(k,jt.p)&&Ya(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),q=.34,W=Math.min(0,...Zr.filter(jt=>Ya(k,jt.p)&&Ya(k,jt.q)).map(jt=>ve(E,...jt.p)[0])),C=ko+3.88,F=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=F.map(jt=>Gs(jt.at,C,jt.width,jt.height,jt.rise));let B=ko,N=0;x&&(N=ve(E,...x.at)[0],B=ko+(x.step??0),V.push(Gs(N,B,x.width,x.height,x.rise))),no(e,E,0,q,ma(W,m,-.02,R),V),po(e,E,W,m,-.03,q+.02,R,R+.05);for(const jt of F){const[Ot,he,Et]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];no(s,E,.11,.16,Gs(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[re,ye]of[[Ot,jt.at-.004],[jt.at+.004,he]])Xr(s,E,re,ye,C+.01,Et+.02,.07,C+.6);c.seed=ki,po(c,E,Ot-.06,he+.06,-.03,.1,C-.025,C)}if(F.length===2){const jt=(F[0].at+F[1].at)/2,Ot=pt(E,jt,.015);Br(e,Ot,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),po(e,E,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!x)return;const H=F.length===1,K=H?-.12:0,ft=x.lanterns.map(jt=>N-jt);if(H){const jt=Math.min(...ft)-.2,Ot=Math.max(...ft)+.2,he=F[0];no(e,E,K,0,ma(jt,Ot,-.02,C-.1),[Gs(N,B,x.width,x.height,x.rise)]);for(const[ye,Qt,Ht]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])no(e,E,K-Ht,.004,ma(jt-Ht,Ot+Ht,C+ye,C+Qt));const Et=he.width/2,re=C+he.height;no(e,E,-.045,0,ma(he.at-Et-.13,he.at+Et+.13,C-.04,re+.52),[Gs(he.at,C,he.width,he.height,he.rise)]);for(const[ye,Qt,Ht]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])no(e,E,-.045-Ht,.004,ma(he.at-Et-.13-Ht,he.at+Et+.13+Ht,re+ye,re+Qt))}x.surround&&no(e,E,-.04,0,Gs(N,ko,x.width,x.height,x.rise,x.surround),[Gs(N,B,x.width,x.height,x.rise)]),x.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ot],he)=>no(e,E,-.04-jt,0,Ju(N,B+x.height+(x.surround??0)+.1+Ot,x.hood+he*.05,x.rise,he===2?.045:.052)));const gt=N-x.width/2,Wt=N+x.width/2,Tt=B+x.height-x.rise,Ct=.2;if(x.leaves==="louvred"){no(s,E,Ct,Ct+.05,Gs(N,B,x.width,x.height,x.rise,.01));for(let jt=0;jt<4;jt++)Xr(s,E,gt+x.width*jt/4+.003,gt+x.width*(jt+1)/4-.003,B+.015,Tt+.02,Ct-.04,B+.96);po(s,E,gt,Wt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{no(h,E,Ct+.06,Ct+.1,Gs(N,B,x.width,x.height,x.rise,.01)),no(a,E,Ct,Ct+.055,Gs(N,B,x.width,x.height,x.rise,.01),[ma(gt+.08,Wt-.08,B+.005,Tt-.05)]);for(const[jt,Ot]of[[gt+.08,N-.004],[N+.004,Wt-.08]]){for(const[he,Et]of[[jt,jt+.085],[Ot-.085,Ot]])po(a,E,he,Et,Ct+.012,Ct+.06,B+.02,Tt-.05);for(const[he,Et]of[[B+.02,B+.3],[B+.95,B+1.01],[Tt-.14,Tt-.05]])po(a,E,jt,Ot,Ct+.016,Ct+.06,he,Et)}c.seed=Si;for(const jt of[N-.05,N+.05])po(c,E,jt-.012,jt+.012,Ct-.03,Ct+.012,B+.98,B+1.1);for(const jt of[-1,1]){const Ot=pt(E,jt<0?gt+.045:Wt-.045,Ct-.02),he=pt(E,jt<0?gt+.19:Wt-.19,K-.16),Et=a0(jt<0?Ot:he,jt<0?[he[0]-Ot[0],he[1]-Ot[1]]:[Ot[0]-he[0],Ot[1]-he[1]]),re=Math.hypot(he[0]-Ot[0],he[1]-Ot[1]),ye=a0(pt(Et,re,0),[-Et.ax,-Et.az]);for(const Qt of[Et,ye])Xr(a,Qt,0,re,B+.015,Tt-.04,-.04,B+.86);po(a,Et,.01,re-.01,-.005,.005,B+.015,Tt-.04)}}if(x.step){const jt=x.width/2+.08;po(e,E,N-jt,N+jt,-.34,.02,ko-.01,B-.03),c.seed=t4,po(c,E,N-jt-.01,N+jt+.01,-.36,Ct+.05,B-.03,B+.006)}for(const jt of ft)i(E,jt,H&&jt>Math.min(...ft)-.2?K:0,ko+1.62);S===0&&Br(e,pt(E,m-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function i(k,S,m,x){const z=pt(k,S,m-.115);po(e,k,S-.03,S+.03,m-.08,m,x+.06,x+.12),po(e,k,S-.045,S+.045,m-.015,m,x-.12,x+.2),Br(e,z,x,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),c.seed=Si;for(let P=0;P<8;P++){const _=(P+.5)*Math.PI/4;c.obox(z[0]+Math.cos(_)*.0705,z[1]+Math.sin(_)*.0705,-Math.sin(_),Math.cos(_),.024,.008,x-.12,x+.1)}}function f(k){const S=a0(k.at,Ah(k.turn??0)),m=ko,x=(P,_,j)=>{const[I,G]=pt(S,P,_);return new at(I,m+j,G)},z=(P,_,j,I)=>{const[G,E,T,R]=[P,_,j,I].map(q=>[q.x,q.y,q.z]);c.quad(G,E,T,R),c.quad(R,T,E,G)};if(k.kind==="dining-set"){const P=r1.length/2,_=r1.width/2;for(let I=0;I<7;I++){const G=-_+r1.width*I/7+.0025,E=-_+r1.width*(I+1)/7-.0025;c.seed=o4+I*.05,po(c,S,-P,P,G,E,m+.713,m+.74);const T=(R,q)=>x(R,q,.713).toArray();c.quad(T(-P,G),T(P,G),T(P,E),T(-P,E))}c.seed=zi;for(const I of[-_+.09,_-.09])po(c,S,-P+.05,P-.05,I-.02,I+.02,m+.66,m+.714);for(const I of[-P+.08,P-.08]){po(c,S,I-.02,I+.02,-_+.09,_-.09,m+.66,m+.714);for(const G of[-_+.09,_-.09])po(c,S,I-.025,I+.025,G-.025,G+.025,m,m+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let G=0;G<j;G++){const E=(G-(j-1)/2)*.6,T=W=>I*(_+.06+W),R=.24,q=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<q.length;W++){const[C,F]=q[W-1],[V,B]=q[W];c.seed=V2,z(x(E-R+.02,T(C),F),x(E+R-.02,T(C),F),x(E+R-.02,T(V),B),x(E-R+.02,T(V),B)),c.seed=zi;for(const N of[-R,R])Xt(c,x(E+N,T(C),F),x(E+N,T(V),B),.013)}c.seed=zi,Xt(c,x(E-R,T(.56),.95),x(E+R,T(.56),.95),.013);for(const W of[-R,R])Xt(c,x(E+W,T(.02),0),x(E+W,T(.03),.64),.014),Xt(c,x(E+W,T(.5),0),x(E+W,T(.4),.42),.014),Xt(c,x(E+W,T(0),.64),x(E+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){c.seed=e4,po(c,S,-.25,.25,-.25,.25,m,m+.09),po(c,S,-.21,.21,-.21,.21,m+.09,m+.14),c.seed=V2;const P=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],_=18,j=([I,G],E)=>Array.from({length:_+1},(T,R)=>{const q=R*2*Math.PI/_,W=G*(1+.1*Math.sin(q*5+E*.5)+.05*Math.sin(q*3-E));return x(Math.cos(q)*W,Math.sin(q)*W,I)});for(let I=1;I<P.length;I++){const G=j(P[I-1],I-1),E=j(P[I],I);for(let T=0;T<_;T++)z(G[T+1],G[T],E[T],E[T+1])}}else if(k.kind==="chiminea"){const P=k.at;c.seed=ki,Br(c,P,m,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),c.seed=Si;for(let E=0;E<3;E++){const T=E*2*Math.PI/3+.4;Xt(c,x(Math.cos(T)*.12,Math.sin(T)*.12,.25),x(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const _=Bi.find(E=>E.kind==="dining-set").at,j=Math.hypot(_[0]-P[0],_[1]-P[1]),I=[(_[0]-P[0])/j,(_[1]-P[1])/j],G=a0([P[0]+I[0]*.205,P[1]+I[1]*.205],[-I[1],I[0]]);no(c,G,-.03,.03,Gs(0,m+.3,.2,.22,.09))}}function w(k){const S=k[0],m=k[k.length-1],x=k.map(P=>na(...P,...S,...m)),z=Math.max(...x);if(z>.015){const P=x.indexOf(z);return w(k.slice(0,P+1))+w(k.slice(P))}return`{
      vec2 a=vec2(${S.join(",")}), d=vec2(${m.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const d=ko/fs.stair.risers,v=Ne({key:"gateway-lime",surface:`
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
    float under=riser ? 1.-smoothstep(0.,.032,${d-g}-foot) : 0.;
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
}`}),y=Ne({key:"gateway-stone",surface:`${Dc}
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
    float edge=${g}-down;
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
  s.albedo=gateStone(stone,pixel,step(${ko-.01},level),s.rough,s.height);
  if(level<${ko-.01}){
    vec2 flight=mat2(${qo.ax},${qo.cx},${qo.az},${qo.cz})*
                (wp.xz-vec2(${qo.ox},${qo.oz}));
    float toe=length(vec2(flight.x-${fs.stair.tread}*level/${d},max(abs(flight.y)-${fs.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${js.front+js.r}),flight.y-${js.across}))-${js.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${Ai(bn).map(w).join("")}
    } else {
      ${Ai(H0).map(w).join("")}
    }
    float grit=vnoise2(wp.xz*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
    s.albedo*=1.-dust*vec3(.38,.44,.52);
    s.rough=mix(s.rough,.98,dust);
    s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    // Continue the adjoining lawn's yucca and flower contact across the apron.
    vec2 g=mat2(${qe.ax},${qe.cx},${qe.az},${qe.cz})*(wp.xz-vec2(${qe.ox},${qe.oz}));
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
}`}),M=Ne({key:"gateway-pieces",surface:`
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
}`}),A=(k,S,m,x=!0)=>{if(!S.idx.length)return;const z=new l0(S.build(),m);z.name="NP1-"+k,z.castShadow=x,z.receiveShadow=!0,o.add(z)};return A("paving",n,y,!1),A("soil",r,t.soilMound,!1),A("white",e,v),A("shutters",s,t.timberDark),A("doors",a,t.timberDark),A("glass",h,t.glass,!1),A("pieces",c,M),o}const ma=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Ya=(t,o)=>{const[e,n]=ve(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function Ai(t){const o=[],e=t.edges.map((a,h)=>a.kind==="face"&&!t.openings.some(c=>c.edge===h)),n=e.length,r=e.findIndex((a,h)=>a&&!e[(h+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const h=(r+a)%n;if(!e[h]){s=!1;continue}const{a:c,b:u}=ll(t,h);s||o.push([c]),o[o.length-1].push(u),s=!0}return o}const Ji=.026,ld=46,Jn=ld*Ji/2;function a4(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new fr(e);r.colorSpace=wl;const s=xc(r,new me(.95,.94,.89),"W1-letters"),a=[],h=[],c=[];let u=13.21,g=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){u-=.09;continue}n.fillText(i,(g+.5)*116,149,88),o("ironBlack",u-.04,u+.04,.97,.991,1.976,2.15);for(const[w,d]of[[0,1],[1,1],[0,0],[1,0]])a.push(...F0(h0(u+(.5-w)*.079,.968,2.063+(d-.5)*.167))),h.push((g+w)*116/1536,d);const f=g*4;c.push(f,f+2,f+1,f+2,f+3,f+1),u-=.085,g++}const p=new go;p.setAttribute("position",new P0(a,3)),p.setAttribute("uv",new P0(h,2)),p.setAttribute("aSeed",new P0(new Array(a.length/3).fill(0),1)),p.setIndex(c),p.computeVertexNormals(),s.side=Do;const l=new l0(p,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function r4(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(u,g,p,l){const i=l/2;o("lanternPane",u-i*.82,u+i*.82,g-i*.82,g+i*.82,p,p+l*1.32);for(const w of[-1,1])for(const d of[-1,1]){const v=h0(u+w*i*.78,g+d*i*.78,p),y=h0(u+w*i,g+d*i,p+l*1.35);Xt(r,v,y,.01),Xt(r,y,h0(u,g,p+l*1.87),.018)}o("ironBlack",u-i*.86,u+i*.86,g-i*.86,g+i*.86,p-.014,p+.014),o("ironBlack",u-i*1.15,u+i*1.15,g-i*1.15,g+i*1.15,p+l*1.31,p+l*1.36);const f=(w,d,v)=>F0(h0(u+(w===0||w===3?-d:d),g+(w<2?-d:d),p+l*v));for(let w=0;w<4;w++){const d=(w+1)%4;r.quad(f(d,i*1.15,1.36),f(w,i*1.15,1.36),f(w,.018,1.86),f(d,.018,1.86))}Xt(r,h0(u,g,p+l*1.72),h0(u,g,p+l*2.07),.035,.012)}function h(u,g,p,l,i){const f=u-p/2,w=u+p/2;o("painted",f-.055,w+.055,g-.19,g+.08,l-.19,l),o("terracotta",f-.05,w+.05,g-.205,g+.12,l,l+.032),o("painted",f-.07,w+.07,g-.18,g+.08,i,i+.085),o("painted",f-.105,w+.105,g-.21,g+.04,i+.085,i+.14);const d=Math.round(p/.109);for(let v=0;v<=d;v++){const y=f+v*p/d;o("ironGreen",y-.009,y+.009,g-.169,g-.15,l+.03,i)}for(const v of[l+.08,l+.48,l+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,w+.012,g-.178,g-.153,v,v+.021);for(const y of[f,w])o("ironGreen",y-.011,y+.011,g-.16,g+.06,v,v+.021)}}n.forEach(({s:u,face:g,width:p,sill:l,head:i},f)=>{if(f)for(const d of[-1,1]){const v=u+d*p*.25;o("timberBench",v-p*.245,v+p*.245,g+.077,g+.122,l,i);for(const y of[-1,1]){const M=v+y*(p*.25-.032);o("timberDark",M-.029,M+.029,g+.047,g+.079,l,i)}for(let y=l+.09;y<i-.05;y+=.055)o("timberDark",v-p*.25+.061,v+p*.25-.061,g+.064,g+.08,y,y+.043)}if(!f){o("timberBench",u-.405,u+.405,g+.092,g+.122,l,i),o("timber",u-.322,u+.322,g+.07,g+.092,l+.092,i-.1),o("timberBench",u-.295,u+.295,g+.062,g+.07,l+.123,i-.128);for(const v of[-1,1]){const y=u+v*.37;o("timberDark",y-.036,y+.036,g+.035,g+.1,l,i)}for(let v=0;v<48;v++){const y=u-.48+v*.02;o("painted",y,y+.02,g-.064,g+.014,l-.15-.045*Math.sin(Math.PI*(v%12)/12),l)}o("terracotta",u-.5,u+.5,g-.052,g+.119,l-.044,l+.011);for(const v of[-1,1]){const y=u+v*(p/2+.055);o("painted",y-.055,y+.055,g-.047,g+.02,l-.14,i+.043)}const d=[[u-Jn,i]];for(let v=0;v<ld;v++){const y=v*Ji-Jn,M=u+((v+1)*Ji-Jn),A=2.59+.122*Math.cos(5.1*y);d.push([u+y,A],[M,A]),o("painted",u+y,M,.804,1.32,A-.006,A+.065),o("coping",u+y,M,.846,.99,A-.043,A-.005)}d.push([u+Jn,i]),no(e("stucco"),Ys,.985,1.26,d);return}o("stucco",u-p/2,u+p/2,g,g+.047,l,l+.49),o("stucco",u-p/2,u+p/2,g,g+.047,i-.23,i),o("terracotta",u-p/2,u+p/2,g-.02,g+.06,l+.49,l+.515),o("stucco",u-p/2-.035,u+p/2+.035,g-.148,g+.005,0,l-.19),o("painted",u-p/2-.05,u+p/2+.05,g-.175,g-.14,0,.756),h(u,g,p,l,i),o("timberDark",u-.48,u+.48,g-.011,g+.025,4.18,5.54),h(u,g,.96,4.18,5.54);const w=u+.99;o("ironBlack",w-.05,w+.05,g-.045,g+.02,2.42,2.86),Xt(r,h0(w,g,2.56),h0(w,g-.45,2.56),.017);for(let d=0;d<22;d++){const v=y=>h0(w,g-.22+.17*Math.cos(y),2.44+.12*Math.sin(y));Xt(r,v(d*.237),v((d+1)*.237),.008)}for(const d of[.093,.303]){const v=y=>h0(w,g-d+.072*Math.cos(y)*(1-y/10),2.485+.067*Math.sin(y)*(1-y/10));for(let y=0;y<20;y++)Xt(r,v(.3*y),v(.3*(y+1)),.006)}a(w,g-.44,2.565,.225)}),a4(t,o);for(const[u,g,p]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",u,g,p-.032,p,3.52,3.6),o("stucco",u,g,p-.12,1.93,6.23,6.36),o("coping",u,g,p-.19,p-.12,6.29,6.36);const l=Math.ceil((g-u)/.166);for(let i=0;i<l;i++){const f=u+(i+.5)*(g-u)/l;Xt(e("roof"),h0(f,p-.2,6.39),h0(f,1.95,6.54),.083,.071,10)}}Xt(e("painted"),h0(19.63,1.046,.59),h0(19.63,1.046,6.28),.044);for(const u of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,u,u+.029),Xt(s,h0(19.63,1.046,u),h0(19.63,1.046,u+.029),.05,.05,10);for(let u=0;u<30;u++){const g=-1.93+u*.031,p=2.02+.14*Math.sin(u*Math.PI/30);o("stucco",8.84,9.16,g,g+.031,1.97,p),o("painted",8.8,9.2,g,g+.031,p-.01,p+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Xt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,3.58),.057,.034,10),Xt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let u=0;u<=30;u++){const g=-.905+u*.0314;o("steel",10.046,10.152,g,g+.006,.577,.581)}for(let u=0;u<3;u++)for(let g=0;g<2;g++)o("ironBlack",10.11+u*.06,10.14+u*.06,-1.26+.11*g,-1.17+.11*g,.578,.581);function c(u,g,p,l,i,f){const w=(y,M)=>F0(h0(y,M,e1(y)+f)),d=[w(g,l),w(g,i),w(p,i),w(p,l)];e(u).quad(d[0],d[1],d[2],d[3]);const v=f<=.005?f+.001:f-.0049;for(let y=0;y<4;y++){const M=d[y],A=d[(y+1)%4];e(u).quad([M[0],M[1]-v,M[2]],[A[0],A[1]-v,A[2]],A,M)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let u=0;u<19;u++)c("terracotta",8.535+.018*u,8.539+.018*u,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[u,g,p,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=g-l/2,f=g+l/2,w=u-p/2,d=u+p/2;if(c("ironBlack",w,d,i,f,.003),c(u<15?"coping":"ironGreen",w+.012,d-.012,i+.012,f-.012,.005),u>15){for(let v=i+.025;v<f-.018;v+=.016)c("ironBlack",w+.018,d-.018,v,v+.005,.0065);if(u<29)for(let v=w+.025;v<d-.018;v+=.022)c("ironBlack",v,v+.004,i+.018,f-.018,.0075);for(const v of[-.019,.019])c("ironBlack",u-.01,u+.01,g+v-.015,g+v+.015,.009)}else c("ironBlack",u-.013,u+.013,g-.011,g+.011,.007)}}const B2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function c4(t,o){const e=new Ao;e.name="W1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Be),n.get(f)}const s=(f,w,d)=>{const[v,y]=f===Wc?xl(w):k0(f,w);return[v,d,y]},a=(f,w,d,v,y,M,A)=>{if(f==="coping"){$o(r(f),[s(w,v,A),s(w,y,A),s(d,y,A),s(d,v,A)],A-M);return}const[k,S]=k0((w+d)/2,(v+y)/2);M>0&&r(f).quad(s(w,v,M),s(d,v,M),s(d,y,M),s(w,y,M)),r(f).obox(k,S,Ys.ax,Ys.az,d-w,y-v,M,A)};function h(f,w,d,v=!0){const y=new l0(w.build(),d);y.name=f,y.receiveShadow=!0,y.castShadow=v,e.add(y)}const c=new Be;for(let f=1;f<h1.length;f++){const[w,d]=h1[f-1],[v,y]=h1[f],M=f===4?1.12:1.03;c.quad(s(w,-M,d),s(w,M,d),s(v,M,y),s(v,-M,y));for(const A of[-1,1]){if(A<0&&w===10.1)continue;const k=M*A,S=[s(w,k,0),s(v,k,0),s(v,k,y),s(w,k,d)];A<0&&S.reverse(),r("stucco").quad(S[0],S[1],S[2],S[3])}}const u=r("stucco");c.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),u.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function g(f,w,d,v){u.quad(s(f,w,0),s(f,d,0),s(f,d,v),s(f,w,v))}g(2,-1.03,1.03,.85),g(11.5,-1.12,-1.5,.57),g(11.5,1.03,1.12,.57),h("W1-paving",c,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const w=f<0?-1.08:.99,d=w+.09,v=r("painted"),y=e1(2)+.023,M=e1(6.4)+.023;v.quad(s(2,w,y),s(2,d,y),s(6.4,d,M),s(6.4,w,M));for(const[A,k,S]of[[2,6.4,d],[6.4,2,w]])v.quad(s(A,S,0),s(k,S,0),s(k,S,e1(k)+.023),s(A,S,e1(A)+.023));v.quad(s(2,w,0),s(2,d,0),s(2,d,y),s(2,w,y)),v.quad(s(6.4,d,0),s(6.4,w,0),s(6.4,w,M),s(6.4,d,M))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const p=(f,w,d,v)=>({left:k0(f,w),right:k0(f,d),base:0,top:v});La(r("painted"),[p(11.5,-.99,-.91,.707),p(24.95,-.99,-.91,.707),p(25.78,-.878,-.758,.8)]),La(r("soil"),[p(11.5,-1.9,-.94,.69),p(24.95,-1.9,-.94,.69),p(25.78,-1.9,-.82,.69),p(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,w,d,v){const{s:y,face:M,width:A,sill:k,head:S}=B2[f],m=y-A/2,x=y+A/2,z=f===0?1.26:1.91;f===0?no(r("stucco"),Ys,M,z,[[w,0],[d,0],[d,v],[y+Jn,v],[y+Jn,S],[x,S],[x,k],[m,k],[m,S],[y-Jn,S],[y-Jn,v],[w,v]]):no(r("stucco"),Ys,M,z,[[w,0],[d,0],[d,v],[w,v]],[[[m,k],[x,k],[x,S],[m,S]]]),a("timberDark",m,x,M+.12,M+.18,k,S),f&&a("painted",w,d,M-.05,M,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new l0(new No(.48,1.05,Zn.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(Zn.x,Zn.soil/2,Zn.z),i.receiveShadow=!0,e.add(i),r4(e,a,r,B2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var w;f instanceof l0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((w=f.material.map)==null||w.dispose(),f.material.dispose()))})};for(const[f,w]of n)h("W1-"+f,w,t[f]);return e}const xa=.051;function i4(t){const o=new Ao;o.name="Eva-steps",o.position.set(zs.ox,0,zs.oz),o.rotation.y=Math.atan2(-zs.az,zs.ax);const e=new Be,n=new Be,[r,s]=z0.across;z0.risers.forEach((c,u)=>{const g=z0.risers[u+1]??z0.end,p=.5*(u+1)/z0.risers.length,l=p-xa;e.box(c,0,r,g,l,s),n.box(c,l,r,c+xa,p,s),n.quad([c+xa,l,r],[c+xa,p,r],[g,p,r],[g,l,r]),n.quad([g,l,s],[g,p,s],[c+xa,p,s],[c+xa,l,s]),n.quad([g,l,r],[g,p,r],[g,p,s],[g,l,s])});function a(c,u,g){const p=(w,d)=>e.vertex([w,d,c],[0,0,g],w,d),l=p(0,0),i=p(u,0),f=p(u,.5*u/z0.end);e.tri(l,g>0?i:f,g>0?f:i)}a(-.64,z0.end,-1),a(r,z0.risers[0],1);for(const[c,u]of[[-1.05,-.64],[s,1.05]])e.quad([z0.end,0,c],[z0.end,0,u],[z0.end,.5,u],[z0.end,.5,c]);const h=Ne({key:"eva-stone",surface:`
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
}`});for(const c of[new l0(e.build(),t.painted),new l0(n.build(),h)])c.name=c.material===h?"Eva-stone":"Eva-risers",c.castShadow=c.receiveShadow=!0,o.add(c);return o}const Ac=Wi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),l4="elena-south-lawn-west-wall",Rn=(t,o)=>a0(t,[o[0]-t[0],o[1]-t[1]]),Kr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Cn(t){return(o,e,n,r,s,a,h)=>{const[c,u]=pt(t,(e+n)/2,(r+s)/2);o.obox(c,u,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,h)}}function Ii(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];Cn(Rn(s,a))(t,-.012,Kr(s,a)+.012,-e/2,e/2,0,n)}}function $r(t,o,e,n,r=!1,s=!1,a,h){const c=e/2,u=Math.min(.02,c*.68),g=o.map(([f,w])=>new L0(f,w)),p=[],l=(f,w,d=0,v=0)=>{const y=kt(c,.06,v),M=kt(u,.001,v),A=[];a!==void 0&&(d=Math.max(d,a-n));const k=(S,m,x,z)=>A.push(t.vertex([f.x-w.y*S,m>0?m+d:0,f.y+w.x*S],[-w.y*x,z,w.x*x],S,m));k(-y,0,-1,0);for(const S of[-1,1])for(let m=0;m<=5;m++){const x=(S<0?m:5-m)*Math.PI/10;k(S*(y-M+M*Math.cos(x)),n-M+M*Math.sin(x),S*Math.cos(x),Math.sin(x))}k(y,0,1,0),p.push(A)},i=g.length;if(g.forEach((f,w)=>{const d=f.clone().sub(g[(w+i-1)%i]).normalize(),v=g[(w+1)%i].clone().sub(f).normalize();if(!r&&(w===0||w===i-1)){if(l(f,w===0?v:d,s&&w===0?b0:0),s&&w===0){const S=ve(g0,f.x,f.y)[0],m=v.x*g0.ax+v.y*g0.az;l(f.clone().addScaledVector(v,(Bo-S)/m),v,b0)}return}const y=Math.atan2(d.cross(v),d.dot(v));if(Math.abs(y)<.001){l(f,v);return}const M=c+.006,A=f.clone().addScaledVector(d,-M*Math.tan(Math.abs(y)/2)),k=A.clone().addScaledVector(new L0(-d.y,d.x),Math.sign(y)*M);for(let S=0;S<=10;S++){const m=y*S/10,x=A.clone().rotateAround(k,m),z=s&&w===1?b0*ve(g0,x.x,x.y)[0]/Bo:0;l(x,new L0(Math.cos(d.angle()+m),Math.sin(d.angle()+m)),z)}}),h){const f=new L0(...h),w=g[i-1],d=w.clone().sub(g[i-2]).normalize(),v=f.clone().sub(w).dot(d),y=f.clone().sub(w).addScaledVector(d,-v);for(let M=1;M<=12;M++){const A=M/12,k=Qs(0,1,A);l(w.clone().addScaledVector(d,v*A).addScaledVector(y,k),d,(.2-n)*k,k)}}r&&p.push(p[0]);for(let f=1;f<p.length;f++){const w=p[f-1],d=p[f];for(let v=1;v<w.length;v++)t.tri(w[v-1],w[v],d[v]),t.tri(w[v-1],d[v],d[v-1])}if(!r){const f=[p[0].slice().reverse()];h||f.push(p[p.length-1]);for(const w of f){const d=w.map(M=>t.pos.slice(M*3,M*3+3)),v=new at().subVectors(new at(...d[1]),new at(...d[0])).cross(new at().subVectors(new at(...d[d.length-1]),new at(...d[0]))).normalize(),y=d.map(M=>t.vertex(M,[v.x,v.y,v.z],0,M[1]));for(let M=2;M<y.length;M++)t.tri(y[0],y[M-1],y[M])}}}function h4(t){const{s:o,o:e}=Xn.lamp,n=(s,a)=>pt(xo,o+s,e+a),r=(s,a,h=16,c=[0,0])=>{const u=a.map(([p,l])=>Array.from({length:h},(i,f)=>{const w=.081+(p-2.802)*.045/.333,d=(f+.5)*2*Math.PI/h,v=h===4?Math.SQRT2:1,[y,M]=n(l*v*Math.cos(d)+c[0]*w,l*v*Math.sin(d)+c[1]*w);return[y,p,M]})),g=(p,l)=>s.horizontal(u[p].map(([i,,f])=>[i,f]),a[p][0],l);g(0,!1);for(let p=1;p<u.length;p++)for(let l=0;l<h;l++){const i=(l+1)%h;s.quad(u[p-1][l],u[p][l],u[p][i],u[p-1][i])}g(u.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function d4(t,o,e,n,r){const s=new Be;for(const Et of Ac)s.horizontal(Et,.098);const a=new l0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Be;for(const Et of Wi.borders){const re=Et.id==="cervantes-elena-lawn-1-curb",ye=re?[Ac[0][3],...Et.points]:Et.points;$r(h,ye,.106,.145,!1,re)}const c=Wi.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(c.ring,.006);for(const Et of ja.planters){if(Et.id!=="elena-south-east-bed-house"){$r(h,Et.ring,Et.wall,Et.height,!0);continue}const re=Rn(_a.pts[0],_a.pts[1]),ye=-(_a.hw+.06),Qt=pt(re,9.9,ye),Ht=[pt(re,Et.s[1],ye),Et.ring[2],Et.ring[3],Et.ring[0],pt(re,9.2,Et.o[0])];$r(h,Ht,Et.wall,Et.height,!1,!1,void 0,Qt)}const u=a0(O0.origin,O0.along),g=O0.steps[0],[p,l]=ve(g0,...pt(u,g.width/2+.07,g.back)),i=.235,f=(O0.bed.height-i)*Bo/b0;$r(h,[[5.02,.85],[f,.85],[p,.85],[p,l]].map(([Et,re])=>pt(g0,Et,re)),.14,i,!1,!0,O0.bed.height);const d=new l0(h.build(),o.lawnLime);d.name="elena-lawn-lime",d.receiveShadow=d.castShadow=!0,e.add(d);const v=(Et,re,ye,Qt,Ht)=>{const Ae=Cn(Et),$t=re-ye/2,se=re+ye/2,De=Math.sign(Ht);for(let Fe=0;Fe<10;Fe++){const Re=$t+ye*Fe/10;Ae(t.timberDark,Re,Re+ye/10-.004,Ht,Ht+De*.033,.07,Qt)}for(const Fe of[$t-.09,se])Ae(t.painted,Fe,Fe+.09,Ht,Ht+De*.085,0,Qt+.12);Ae(t.painted,$t-.1,se+.1,Ht,Ht+De*.12,Qt,Qt+.12),Ae(t.terra,$t-.04,se+.04,Ht,Ht+De*.2,0,.1),Ae(t.ironB,se-.17,se-.08,Ht+De*.03,Ht+De*.094,1,1.046)};for(const Et of nc.walls.filter(re=>re.id.startsWith("elena-south-")))for(let re=1;re<Et.points.length;re++){const ye=Et.points[re-1],Qt=Et.points[re],Ht=Rn(ye,Qt),Ae=Kr(ye,Qt),$t=Et.thickness/2,se=Cn(Ht),De=Et.id==="elena-south-mouth-patio-wall"&&re===1,Fe=De?.765:0,Re=De?.142:0;if(De&&se(t.painted,0,Ae,-$t,$t,0,Re),se(t.painted,Fe,Ae,-$t,$t,Re,Et.height),se(t.painted,Fe-.025,Ae+.025,-$t-.03,$t+.03,Et.height,Et.height+.065),De){const Kt=$t+.03;t.painted.horizontal([pt(Ht,Fe-.025,-Kt),pt(Ht,Ae+.025,-Kt),pt(Ht,Ae+.025,Kt),pt(Ht,Fe-.025,Kt)],Et.height,!1)}for(const Kt of Et.doors){const[Ut]=ve(Ht,Kt.at[0],Kt.at[1]);Ut>0&&Ut<Ae&&v(Ht,Ut,Kt.width,Kt.height,-$t)}for(const Kt of Xn.climbers.filter(Ut=>Ut.wall===Et.id&&Ut.segment===re-1)){const Ut=Kt.side==="west"?1:-1;r.push({p:pt(Ht,Kt.from,Ut*$t),q:pt(Ht,Kt.to,Ut*$t),n:[Ut*Ht.cx,Ut*Ht.cz],top:Kt.height+.24,base:Kt.height*.46})}if(Et.id===l4&&re===1){const Kt=Xn.sign;[...Kt.plaques].reverse().forEach((Ut,st)=>{const[yt,vt]=pt(Ht,Kt.from+Kt.plaqueWidth/2+st*(Kt.plaqueWidth+Kt.gap),-$t);n.push({x:yt,z:vt,y:Kt.y,nx:-Ht.cx,nz:-Ht.cz,text:Ut,w:Kt.plaqueWidth,h:Kt.plaqueHeight,darkTiles:!0})})}}for(const Et of Xn.facade){const re=Cn(Rn(Et.face[0],Et.face[1]));for(const ye of Et.boxes)re(t.painted,ye.along[0],ye.along[1],-ye.out[1],-ye.out[0],ye.y[0],ye.y[1])}const y=ja.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),h4(t);const{wall:M,pergola:A,steps:k}=rn,[S,m]=M.points,x=Rn(S,m);Ii(t.painted,M.points,M.thickness,M.height),Ii(t.painted,M.points,M.thickness+.05,.14),v(x,M.door.along,M.door.width,M.door.height,M.thickness/2);const[z,P]=A.points,_=Rn(z,P),j=Kr(z,P),I=Cn(_),G=A.depth/2,E=A.width/2;for(const Et of[0,j])I(t.ironG,Et-E/2,Et+E/2,-.05,.05,0,A.height),I(t.ironG,Et-E,Et+E,-.08,.08,0,.18),I(t.painted,Et-E,Et+E,-G,G,A.height-.1,A.height+.04);const T=new wn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new Fn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(_.az,_.ax));for(const Et of[-G,0,G-.094]){const re=new l0(R,o.painted),[ye,Qt]=pt(_,0,Et);re.position.set(ye,A.height,Qt),re.castShadow=re.receiveShadow=!0,e.add(re)}for(let Et=0;Et<=12;Et++){const re=Et/12,ye=A.height+.105+.18*(1-(2*re-1)**2);I(t.timberDark,re*j-.022,re*j+.022,-G-.06,G+.06,ye,ye+.05)}const q=t1.planter,W=Qi;Ii(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=Cn(vr);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,re)=>{const ye=k.risers[re+1]??k.end,Qt=vn*(re+1)/k.count;C(t.painted,Et,ye,-.41,.41,0,Qt),C(t.terra,Et+.065,ye,-.39,.39,Qt,Qt+.004)});const F=Cn(zs),V=fn.gatewayAlong,B=fn.opening/2,N=.51+fn.height;for(const Et of[-1,1]){F(t.painted,V-.15,V+.15,Et*B,Et*(B+fn.pierWidth),0,N);for(let re=0;re<=9;re++){const ye=V-.95+re*.09;F(t.ironG,ye-.01,ye+.01,Et*.816,Et*.842,.54,N-.08)}for(const re of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,V-.97,V-.12,Et*.807,Et*.85,re,re+.03)}F(t.painted,V-.15,V+.15,-B-fn.pierWidth,B+fn.pierWidth,N,N+fn.headHeight),F(t.painted,V-.2,V+.2,-B-.33,B+.33,N+fn.headHeight,N+fn.headHeight+.07);const H=t1.gateway,[K,ft]=H.points,gt=Rn(K,ft),Wt=Cn(gt),Tt=Rn(t1.lane.from,t1.lane.to),Ct=-ve(Tt,...K)[1]/(gt.ax*Tt.cx+gt.az*Tt.cz),[jt,Ot]=H.opening.map(Et=>Ct+Et),he=H.pier;Wt(t.painted,0,jt,-.125,.125,0,H.height),Wt(t.painted,Ot,Kr(K,ft),-.125,.125,0,H.height);for(const Et of[jt-he.width,Ot])Wt(t.painted,Et,Et+he.width,-.37/2,he.depth/2,0,he.height);Wt(t.painted,jt,Ot,-.125,.125,H.height,he.height),Wt(t.painted,jt-.46,Ot+.46,-.23,.23,he.height,he.height+.1);for(let Et=0;Et<14;Et++)Wt(t.ironB,Ot-.042,Ot,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])Wt(t.ironB,Ot-.046,Ot,.11,1.51,Et,Et+.04)}const Qi=[...t1.planter.ring,...rn.cap.ring.slice(1,-1).reverse()];function f4(t){const o=i0+.3,e=i0+lr+.12,n=Wa/2+.04;for(const{side:u,bays:g}of w1){const p=(l,i,f,w,d,v,y)=>{const[M,A]=pt(ke,(i+f)/2,u*(w+d)/2);l.obox(M,A,ke.ax,ke.az,f-i,d-w,v,y),v>0&&l.horizontal(G0(ke,i,f,u*w,u*d),v,!1)};for(const l of g)p(t.stucco,l-n-.005,l+n+.005,o-.005,e+.005,Sn-.005,5.8),p(t.stucco,l-n-.005,l+n+.005,e-.06,e+.005,0,Sn);p(t.stucco,.003,1.02,o-.005,i0+1.005,Sn-.005,5.76),p(t.painted,-.32,.035,i0-.115,o+.018,0,.74),p(t.painted,-.33,.048,i0-.126,o+.028,.74,.776)}const[r,s]=ms.find(u=>u.id==="elena-north").pts,a=a0(r,[s[0]-r[0],s[1]-r[1]]),[h,c]=pt(a,23.7+.06,(.87+1.12)/2);t.painted.obox(h,c,a.ax,a.az,.12,1.12-.87,0,.2)}const $2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],_i=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],p4=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:$2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:$2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:_i},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:_i},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:_i}],u4=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function m4(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],h=n.to[1]-n.from[1],c=Math.hypot(a,h),u=((r-n.from[0])*a+(s-n.from[1])*h)/c;return u>-.05&&u<c+.05&&Math.abs((r-n.from[0])*h-(s-n.from[1])*a)/c<.12};return p4.find(n=>e(n,t)&&e(n,o))}function g4(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,h=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],c=d=>h+(a?d:-d),u=(d,v,y)=>[o.p[0]+o.d[0]*d+o.n[0]*v,y,o.p[1]+o.d[1]*d+o.n[1]*v],g=(d,v,y,M,A,k,S)=>{const[m,,x]=u((v+y)/2,(M+A)/2,0);d.obox(m,x,o.d[0],o.d[1],Math.abs(y-v),Math.abs(A-M),k,S)},p=(d,v,y,M=[])=>{const A=d.vertexCount,k=[v,...M].flat(),S=[o.n[0],0,o.n[1]];for(const[x,z]of k)d.vertex(u(x,y,z),S,x,z);const m=x=>x.map(([z,P])=>new L0(z,P));for(const[x,z,P]of ca.triangulateShape(m(v),M.map(m))){const[_,j,I]=[k[x],k[z],k[P]];(j[0]-_[0])*(I[1]-_[1])-(j[1]-_[1])*(I[0]-_[0])>0?d.tri(A+x,A+P,A+z):d.tri(A+x,A+z,A+P)}},l=d=>Math.min(.24,d*.16),i=(d,v=0)=>{const y=c(d.u),M=d.width/2+v,A=l(d.width),k=[[y-M,d.y],[y+M,d.y]];for(let S=0;S<=14;S++){const m=1-S/7;k.push([y+m*M,d.top+v-A*m*m])}return k},f=d=>c(d)>=0&&c(d)<o.len,w=e.openings.filter(d=>c(d.u)-d.width/2>0&&c(d.u)+d.width/2<o.len);p(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,w.map(d=>i(d)));for(const d of w){const v=i(d),y=c(d.u),M=d.width/2,A=l(d.width);v.forEach(([m,x],z)=>{const[P,_]=v[(z+1)%v.length],j=[u(m,0,x),u(P,0,_),u(P,-.17,_),u(m,-.17,x)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),p(d.kind==="window"?t.glass:t.timberDark,v,-.17+.01);const k=m=>d.top-A*((m-y)/M)**2,S=-.17+.02;if(d.kind==="window"){g(t.timberDark,y-.03,y+.03,S,S+.03,d.y,d.top-.01);for(const m of[.28,.54,.8])g(t.timberDark,y-M,y+M,S,S+.025,d.y+(d.top-d.y)*m,d.y+(d.top-d.y)*m+.03);for(const m of[-1,1])g(t.timberDark,y+m*(M+.02)-.02,y+m*(M+.02)+.02,0,.42,d.y+.02,d.top-A),g(t.timberDark,y+m*(M-.03)-.03,y+m*(M-.03)+.03,S,S+.04,d.y,d.top-A);g(t.timberDark,y-M-.05,y+M+.05,0,.09,d.y-.06,d.y)}else{const m=d.width>1.4?4:2,x=d.width/m;for(let z=0;z<m;z++){const P=y-M+z*x+.012,_=P+x-.024,j=Math.min(k(P),k(_))-.03;for(const[I,G]of[[P,P+.055],[_-.055,_]])g(t.timber,I,G,S,S+.04,d.y+.02,j);for(const I of[d.y+.02,d.y+(j-d.y)*.46,j-.08])g(t.timber,P,_,S,S+.038,I,I+.08);if(d.kind==="door")for(const[I,G]of[[.12,.44],[.55,.94]])g(t.timber,P+.1,_-.1,S,S+.03,d.y+(j-d.y)*I,d.y+(j-d.y)*G);else for(let I=d.y+.13;I<j-.09;I+=.058)g(t.timber,P+.05,_-.05,S+.004,S+.03,I,I+.036)}d.y<.3&&g(t.timberDark,y+.03,y+.06,S+.04,S+.08,1.02,1.12),d.y<.3?g(t.terra,y-M,y+M,-.17,.02,0,d.y+.005):g(t.painted,y-M-.08,y+M+.08,0,.09,d.y-.07,d.y)}if(d.hood){const x=M+.3,z=Array.from({length:17},(P,_)=>{const j=2*_/16-1;return[y+j*x,d.top+.36-A*1.1*j*j]});for(let P=0;P<16;P++)for(const[_,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,E]=z[P],[T,R]=z[P+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([u(G,_,E+j),u(T,_,R+j),u(T,_,R+I),u(G,_,E+I)]),q([u(G,0,E+I),u(T,0,R+I),u(T,_,R+I),u(G,_,E+I)]),q([u(G,0,E+j),u(T,0,R+j),u(T,_,R+j),u(G,_,E+j)])}}if(d.rail){const m=d.y,x=M+.12;g(t.painted,y-x,y+x,0,.24,m-.09,m),g(t.ironB,y-x,y+x,.2,.23,m+.93,m+.96);for(let z=y-x;z<=y+x+.01;z+=.115)g(t.ironB,z-.007,z+.007,.208,.222,m,m+.93);for(const z of[-1,1])g(t.ironB,y+z*x-.01,y+z*x+.01,0,.23,m+.93,m+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:d,to:v,top:y}=e.bay,[M,A]=[c(d),c(v)].sort((x,z)=>x-z),k=e.openings.find(x=>x.y<.3&&x.u>d&&x.u<v),S=[[M,0],[M,y],[A,y],[A,0]],m=i(k,.02).slice(2);p(t.stucco,[...S,[c(k.u)+k.width/2+.02,0],...m,[c(k.u)-k.width/2-.02,0]],.09);for(const x of[M,A])for(const z of[!1,!0]){const P=[u(x,0,0),u(x,.09,0),u(x,.09,y),u(x,0,y)];z&&P.reverse(),t.stucco.quad(P[0],P[1],P[2],P[3])}for(const[x,z,P]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])g(t.painted,M-x+.09,A+x-.09,0,x,y+z,y+P)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:d,to:v,floor:y,depth:M}=e.balcony,[A,k]=[c(d),c(v)].sort((E,T)=>E-T);g(t.timberDark,A,k,0,M,y-.1,y),g(t.painted,A-.04,k+.04,0,M+.05,y-.2,y-.1);const S=o.H-.42;for(const E of[A+.07,k-.07]){g(t.timberDark,E-.055,E+.055,M-.13,M-.02,y,S),Xt(t.timberDark,new at(...u(E,.01,y-.95)),new at(...u(E,M*.62,y-.2)),.05),g(t.timberDark,E-.03,E+.03,0,M-.1,y+.88,y+.94);for(let T=.1;T<M-.15;T+=.125)g(t.timberDark,E-.016,E+.016,T,T+.032,y,y+.88)}g(t.timberDark,A,k,M-.11,M-.04,y+.88,y+.94);for(let E=A+.17;E<k-.12;E+=.125)g(t.timberDark,E-.016,E+.016,M-.09,M-.058,y,y+.88);g(t.timberDark,A,k,M-.14,M,S,S+.14);const m=M+.3,x=S+.16,z=o.H+.02,P=Math.hypot(m,z-x),_=k-A+.3,j=[u(A-.15,m,x),u(k+.15,m,x)],I=[u(k+.15,0,z),u(A-.15,0,z)];t.roof.quadUV(j[1],j[0],I[1],I[0],[_,0],[0,0],[0,P],[_,P]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[_,0],[_,P],[0,P]);const G=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(G(j[0]),G(j[1]),G(I[0]),G(I[1])),t.soffit.quad(G(I[1]),G(I[0]),G(j[1]),G(j[0])),g(t.eaveClay,A-.15,k+.15,m-.05,m+.03,x-.07,x+.05)}for(const[d,v]of e.lamps){if(!f(d))continue;const y=c(d);g(t.painted,y-.07,y+.07,0,.03,v-.02,v+.34),g(t.lantern,y-.055,y+.055,.04,.15,v+.03,v+.27);for(const k of[-1,1])for(const S of[.035,.145])g(t.painted,y+k*.06-.01,y+k*.06+.01,S,S+.018,v,v+.3);g(t.painted,y-.085,y+.085,.02,.18,v+.29,v+.33),g(t.painted,y-.075,y+.075,.025,.17,v-.02,v+.02);const[M,,A]=u(y,.1,0);n.push({x:M,y:v+.15,z:A,hanging:!1})}}function v4(t,o,e,n){const r=Math.min(1,o),s=new Y0,a=new at,h=new ac,c=new Ds,u=new at,g=new me;function p(q,W,C,F,V,B){const N=B();for(let H=0;H<5;H++){const K=H%2?-1:1,ft=C+(H<2?.38:H<4?.02:-.46),gt=W+K*(H<2?1.25:H<4?.59:.13);h.set(ft,gt,K*b(B,.12,.56),"YXZ");const Wt=F*b(B,.82,1.12)*(H===4?.78:1);s.compose(q,c.setFromEuler(h),a.set(1.16*Wt,Wt,Wt)),g.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(s,g.multiplyScalar(V*(.74+.13*H)*b(B,.84,1.14)))}}const l=Zt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){u.fromBufferAttribute(W,Math.floor(l()*W.count));const[F,V]=ve(ke,u.x,u.z),B=u.y-Ye;if(F>8.43||B<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const N=Ve.smoothstep(B,.73,1.26),H=Math.atan2(u.x-ke.ox-ke.ax*8.25-ke.cx*Math.sign(V),u.z-ke.oz-ke.az*8.25-ke.cz*Math.sign(V));p(u,H,1.45-.77*N,b(l,.058,.093),.46+.84*N,l)}}const{from:i,to:f}=fo.lane,w=a0(i,[f[0]-i[0],f[1]-i[1]]),d=Zt(2974),v=Math.atan2(-w.cx,-w.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,V]=pt(w,W,C);for(let B=0;B<9*r;B++){const N=.29+.345*((B*.618+d()*.23)%1),H=b(d,.105,.177)*(N>.56?.67:1),[K,ft]=pt(w,W+b(d,-.065,.065),C-H);n(F,Math.min(.32,N-.024),V,K,N,ft,.004,.0015);const gt=v+b(d,-.54,.54);p(u.set(K,N,ft),gt,1.88-1.78*N,b(d,.061,.087),.22+1.52*N,d),p(u.lerp(new at(F,Math.min(.32,N-.024),V),.25),gt+.68,1.34,.074,.23+.88*N,d)}}const y=Zt(297419),[M,A]=pt(w,19.85,1.04),k=Math.atan2(w.ax,w.az),S=new at(M,.265,A);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+y()*.14)%1,C=.255+.338*W,F=b(y,.89,1.005),V=b(y,19.936,19.98)-.045*W*W,[B,N]=pt(w,V,F);n(M,S.y,A,B,C,N,.005,.0017),p(u.set(B,C,N),k,1.46-.81*W,b(y,.071,.087),.67+.67*W,y),p(u.lerp(S,.32),v,1.26,.079,.53+.41*W,y)}const m=fo.walls.find(q=>q.id==="elena-north-patio-east"),x=m.doors[0],z=a0([qe.ox,qe.oz],[w.ax,w.az]),P=ve(z,x.at[0],x.at[1])[0],_=(q,W,C)=>{const[F,V]=pt(z,P+q,-W);return new at(F,m.height+C,V)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),I=Zt(297418),G=Zt(297436),E=[_(-.68,1.18,.43),_(-.21,1.13,.5),_(.27,1.17,.433),_(.65,1.15,.435),_(1.14,1.13,.245),_(1.58,1.14,.35),_(1.97,1.15,.23),_(2.41,1.13,.37)];j(_(1.27,1.17,-.19),E[4],.034);for(let q=1;q<E.length;q++){j(E[q-1],E[q],.022);for(let W=0;W<7;W++){const C=E[q-1].clone().lerp(E[q],(W+I())/7),F=q<=4,V=C.clone().addScaledVector(new at(w.ax,0,w.az),b(I,-.12,.12));V.y+=b(I,.035,.18);const B=V.clone().addScaledVector(new at(w.cx,0,w.cz),b(I,.08,.245));B.y=Math.max(m.height+(F?.435:.19),V.y+b(I,-.27,.18)),j(C,V,.009),j(V,B,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){u.copy(V).lerp(B,G());const H=Ve.smoothstep(u.y-m.height,.24,.69);p(u,v+Math.PI+b(G,-1.54,1.54),b(G,.78,1.99),b(G,.085,.118),.72+.9*H,G)}}}const T=Zt(297419),R=[_(-1.7,1.04,.391),_(-1.13,1.01,.46),_(-.73,1.04,.405),_(-.22,1.06,.42),_(.29,1.015,.401),_(.796,1.02,.39),_(.87,.98,.16),_(1.18,.96,.111),_(1.51,1.035,.189),_(1.94,.955,.12),_(2.22,.96,.192),_(2.53,1.028,.117)];j(E[4],R[7],.029);for(let q=1;q<R.length;q++){const W=R[q-1],C=R[q];j(W,C,.015);for(let F=0;F<7;F++){const V=W.clone().lerp(C,(F+.5)/7),[B]=ve(z,V.x,V.z),N=B<P+.795,H=N?.38:.123,K=_(B-P+b(T,-.039,.039),b(T,.912,1.22),H+b(T,0,N?.125:.207));j(V,K,.007);for(let ft=0;ft<Math.ceil(5*Math.sqrt(r));ft++){u.copy(V).lerp(K,(ft+1)/5);const gt=Math.min(.093,(u.y-m.height-(N?.3:.055))*.8);p(u,v+Math.PI+b(T,-1.25,1.25),b(T,.61,2.21),gt,b(T,.75,1.4),T)}}}}function w4(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,h=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];c(y4(h,2),.09,.82,Zt(31671),0,!0);function c(u,g,p,l,i,f=!1){const w=M4(u,.17),d=w.length,v=9,y=.13,M=N=>{if(N>v-4){const K=(N-v+4)*Math.PI/6;return[p-y+Math.sin(K)*y,(1-Math.cos(K))*y]}const H=N/(v-3);return[g+(p-y-g)*H,.13*(1-Ve.smoothstep(H,0,.45))]},A=(N,H)=>{const[K,ft]=M(N),[gt,Wt]=w[H%d],[Tt,Ct]=Qr(w,H%d),jt=.024*Math.sin(gt*4.1+K*3.4)+.02*Math.sin(Wt*6.3-K*5)+.012*Math.sin((gt+Wt)*13+K*9);return new at(gt-Tt*(ft+jt),K+(N?jt*.8:0),Wt-Ct*(ft+jt))},k=[],S=(N,H,K)=>k.push(...N.toArray(),...H.toArray(),...K.toArray()),m=Jr(w)>0;for(let N=0;N<v-1;N++)for(let H=0;H<d;H++){const[K,ft,gt,Wt]=[A(N,H),A(N,H+1),A(N+1,H+1),A(N+1,H)];m?(S(K,gt,ft),S(K,Wt,gt)):(S(K,ft,gt),S(K,gt,Wt))}const x=w.map((N,H)=>A(v-1,H));for(const[N,H,K]of ca.triangulateShape(x.map(ft=>new L0(ft.x,ft.z)),[]))(x[H].z-x[N].z)*(x[K].x-x[N].x)-(x[H].x-x[N].x)*(x[K].z-x[N].z)>0?S(x[N],x[H],x[K]):S(x[N],x[K],x[H]);const z=new go;z.setAttribute("position",new P0(k,3)),z.computeVertexNormals();const P=z.clone(),_=P.getAttribute("position"),j=P.getAttribute("normal");for(let N=0;N<_.count;N++)_.setXYZ(N,_.getX(N)-j.getX(N)*.03,_.getY(N)-j.getY(N)*.03,_.getZ(N)-j.getZ(N)*.03);t.cores.push(P);const I=new Is,G=new at,E=new at,T=new at,R=new at,q=new at,W=new at,C=new Y0,F=new me;for(let N=0;N<k.length;N+=9){I.a.fromArray(k,N),I.b.fromArray(k,N+3),I.c.fromArray(k,N+6),I.getNormal(G);const H=Math.floor(I.getArea()*(f?180:720)*n+l());for(let K=0;K<H;K++){E.lerpVectors(I.a,I.b,l()).lerp(I.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(G.y)>.9&&T.set(1,0,0),T.cross(G).normalize().applyAxisAngle(G,l()*Math.PI);const ft=Ve.smoothstep(E.y,g+.15,p),gt=l()<.1+.3*ft*(.4+G.y);F.setRGB(b(l,.045,.085),b(l,.13,.215),b(l,.03,.055)).multiplyScalar((.42+.42*ft+.12*i)*(.75+.5*x4(E))),gt&&F.multiply(new me(1.75,1.4,.95));for(const Wt of[-1,1]){R.copy(T).multiplyScalar(Wt).addScaledVector(G,b(l,.18,.75)),R.y+=b(l,-.45,.2)*(1-Math.abs(G.y)),R.normalize(),q.crossVectors(R,G).normalize().applyAxisAngle(R,b(l,-.6,.6)),C.makeBasis(q,R,W.crossVectors(q,R));const Tt=b(l,.045,.074)+b(l,.008,.032)*i;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(E),t.hedge.add(C,F.clone().multiplyScalar(b(l,.8,1.2)))}}}for(let N=0;N<Math.abs(Jr(w))*26*n;N++){const H=Math.floor(l()*d),K=A(v-1,H),[ft,gt]=Qr(w,H),Wt=b(l,-.05,.5),Tt=b(l,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,K.x-ft*Wt,K.y+Tt*Ct/5,K.z-gt*Wt,b(l,-.9,.9),Ct*2.4+N,b(l,-.7,.7),b(l,.035,.06),new me(.1,.2,.05).multiplyScalar(b(l,.6,1.1)))}const V=b4(w,-.22);for(let N=0;N<d;N+=2){const[H,K]=V[N],[ft,gt]=w[(N+1)%d];e(H+b(l,-.04,.04),g-.12,K+b(l,-.04,.04),(H+ft)/2,g+b(l,.1,.24),(K+gt)/2,b(l,.008,.017),.005)}if(f)return;const B=Math.round(Jr(w)*(m?1:-1)*1.6);for(let N=0;N<B;N++){const H=Math.floor(l()*d),K=l()<.6,ft=A(K?v-1:v-4,H),[gt,Wt]=Qr(w,H),Tt=K?b(l,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,ft.x-gt*Tt,ft.y+(K?.035:0),ft.z-Wt*Tt,b(l,-.5,.5)+(K?-1.2:0),Math.atan2(gt,Wt),l()*6,b(l,.045,.062),new me(.68,.018,.022))}}}const x4=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Jr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function Qr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,h=Jr(t)>0?1:-1;return[(s-n)/a*h,-(r-e)/a*h]}const b4=(t,o)=>t.map(([e,n],r)=>{const[s,a]=Qr(t,r);return[e+s*o,n+a*o]});function y4(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,h]=t[(s+1)%t.length],c=Math.min(.25,.14/Math.hypot(a-n,h-r));return[[n+(a-n)*c,r+(h-r)*c],[a+(n-a)*c,h+(r-h)*c]]});return t}function M4(t,o){const e=t.map(([c,u],g)=>{const[p,l]=t[(g+1)%t.length];return Math.hypot(p-c,l-u)}),n=e.reduce((c,u)=>c+u,0),r=Math.round(n/o),s=[];let a=0,h=0;for(let c=0;c<r;c++){const u=c*n/r;for(;h+e[a]<u;)h+=e[a++];const g=(u-h)/e[a],[p,l]=t[a],[i,f]=t[(a+1)%t.length];s.push([p+(i-p)*g,l+(f-l)*g])}return s}const k4=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(qe,o,e))),hd=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function z4(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let u=1;u<h;u++)a.beginPath(),a.moveTo(u/h*512,0),a.lineTo(u/h*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let u=0;for(const g of t.split(" ")){const p=g.length*34;a.fillStyle="#14181e",a.fillRect(u,15,p,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(g,u+p/2,50,p-6),u+=p+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const u=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((g,p)=>{g!==" "&&(a.fillStyle="#181923",a.fillRect(p*u+1,0,u-2,r),a.fillStyle="#fffced",a.fillText(g,(p+.5)*u,r*.54,u-5))})}const c=new fr(s);return c.colorSpace=wl,c.anisotropy=4,c}function yn(t,o=18){return new jc(t.map(([e,n])=>new L0(e,n)),o)}const Ic=[-.57,-.834];function S4(t,o,e){const n=(l,i,f,w,...d)=>{const v=new Ao;v.name=l,v.position.set(i,Il(i,f),f);for(const y of d)y.castShadow=y.receiveShadow=!0,v.add(y);o.add(v),e.push({x:i,z:f,r:w})},r=vo.bollards.find(l=>l.id==="np-bollard-east"),s=yn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=yn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new l0(s,t.ironGreen),new l0(a,t.ceramicWhite));const c=hd.find(l=>l.id==="o13"),u=new Be;for(let l=0;l<27;l++){const i=l*2*Math.PI/27,f=Math.sin(i),w=-Math.cos(i);u.seed=l/27,u.obox(.22*f,.22*w,-w,f,.039,.028,l%9===0?-.015:.16,.747)}const g=yn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),p=yn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",c.x+Ic[0],c.z+Ic[1],.24,new l0(u.build(),t.timberBench),new l0(g,t.ironBlack),new l0(p,t.steel))}function P4(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Be,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[c,u,g]of t){const p=g*Math.PI/180,l=Array.from({length:e},(i,f)=>{const w=2*Math.PI*f/e,d=Math.cos(w),v=Math.sin(w),y=d*c/1e3,M=v*c/1e3;return o.vertex([y,u/1e3,M],[d*Math.sin(p),Math.cos(p),v*Math.sin(p)],y,M)});for(let i=0;i<e;i++){const f=(i+1)%e;s.length?(o.tri(s[i],l[i],l[f]),o.tri(s[i],l[f],s[f])):o.tri(n,l[i],l[f])}s=l}for(let c=0;c<e;c++)o.tri(r,s[(c+1)%e],s[c]);const a=Ne({key:"elena-lawn-cover",surface:`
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
}`}),h=new l0(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function A4(t,o){const e=(g,p,l=t.painted)=>{const i=vo.furniture.find(w=>w.id===g),f=new l0(p.build(),l);f.name=g+(l===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],ra,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(g,p,l,i,f=!1){const w=l+i*.21;for(const d of[p-.21,p+.21]){for(const v of[w,l-i*.21])g.box(d-.015,0,v-.015,d+.015,v===w?.85:f?.62:.42,v+.015);f&&g.box(d-.02,.62,l-.23,d+.02,.66,l+.23)}g.box(p-.23,.42,l-.23,p+.23,.46,l+.23);for(let d=0;d<4;d++){const v=.515+.097*d;g.box(p-.225,v,w-.016,p+.225,v+.072,w+.016)}}const r=new Be,s=new Be;r.box(-.9,.725,-.45,.9,.755,.45);for(const g of[-1,1]){for(const p of[-.84,.84])r.box(p-.02,0,g*.39-.02,p+.02,.725,g*.39+.02);for(const p of[-.55,0,.55])n(r,p,g*.75,g)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Be,h=new Be;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const c=.79;for(let g=0;g<4;g++){const p=g*Math.PI/2,l=Math.cos(p),i=Math.sin(p),f=(w,d,v)=>[w*l-v*i,d,w*i+v*l];h.quad(f(-c,2.33,c),f(c,2.33,c),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-c,2.24,c),f(c,2.24,c),f(c,2.33,c),f(-c,2.33,c))}e("np-patio-parasol",a);const u=Ne({key:"np-patio-canvas",params:{side:Do},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,u)}function I4(t,o){const e=new Ao;e.name="props";const n=[],r=[];for(const M of o.signs){const A=M.h??(M.text.length<=3?.18:.22),k=new rc(M.w,A),S=xc(z4(M.text,M.w,M.darkTiles),new me(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),m=new l0(k,S);m.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),m.lookAt(M.x+M.nx,M.y,M.z+M.nz),e.add(m)}const s=yn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=yn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=yn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=yn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],g=yn(u,32),p=g.getIndex().array,l=(u.length-1)*6,i=[],f=[];for(let M=0;M<p.length;M+=l){const A=M+l;i.push(...p.subarray(M,A-6)),f.push(...p.subarray(A-6,A))}g.setIndex(i.concat(f)),g.clearGroups(),g.addGroup(0,i.length,0),g.addGroup(i.length,f.length,1);const w=Ne({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Ye.toFixed(4)};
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
    }`}),d=(M,A,k,S,m="none",x=!1,z=0)=>{const P=z?new l0(g,[w,t.soil]):new l0(x?h:S?s:a,x?t.ceramicBlue:t.pot);z&&!S&&P.scale.set(.66,.64,.66),P.position.set(M,A+(z?.012*(S?1:.7):.03),k);const _=new l0(c,z?w:t.pot);_.position.set(M,A,k),_.scale.setScalar(S?1:.7),_.receiveShadow=!0,e.add(_),P.rotation.y=M*3.1,P.castShadow=!0,P.receiveShadow=!0,e.add(P);const j=S?.5:x?.55:.31;n.push({x:M,y:A+j+(z&&S?.47-z*.055:S?.45:.26),z:k,r:z&&S?.46:S?.48:.28,n:S?520:180,flower:m,hall:!!z}),r.push({x:M,z:k,r:S?.38:.25})};for(const M of[-1,1]){const[A,k]=pt(ke,8.25,M);d(A,Ye,k,!0,"none",!1,M)}const v=new Be,y=new Be;for(const[M,A]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,S]=pt(ke,M,A),m=(x,z,P,_,j,I,G)=>{const[E,T]=pt(ke,M+z,A+P);x.obox(E,T,ke.ax,ke.az,_,j,Ye+I,Ye+G)};m(v,0,0,.677,.395,0,.255),m(y,0,0,.636,.357,.255,.292);for(const x of[-1,1])m(v,x*.33,0,.04,.42,.255,.314),m(v,0,x*.19,.62,.04,.255,.314);r.push({x:k,z:S,r:.25}),n.push({x:k,y:Ye+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[z,P]=pt(ke,M+.24*x,A);n.push({x:z,y:Ye+.81+x*.23+(A>0?.12:0),z:P,r:.34+.03*x,n:235,hall:!0})}}for(const M of[new l0(v.build(),t.painted),new l0(y.build(),t.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",e.add(M);for(const[M,A,k]of[[1.78,-V0+.35,!0],[1.68,V0-.35,!0],[5.6,-V0+.3,!1]]){const[S,m]=pt(mo,M,A);d(S,b0,m,k,"none",!k)}for(const M of[-1,1]){const[A,k]=pt(eo,ps-1.72,M*.86);d(A,b0,k,!1,"red")}d(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),d(-146,0,47.6,!1,"red");{const M=new Be,[A,k]=pt(mo,5.75,V0-.28),S=mo.ax,m=mo.az;for(let z=-2;z<=2;z++)M.obox(A+mo.cx*z*.082,k+mo.cz*z*.082,S,m,1.5,.074,.42,.46);for(const z of[.55,.67,.79])M.obox(A+mo.cx*.17,k+mo.cz*.17,S,m,1.5,.045,z,z+.105);for(const z of[-.65,.65])M.obox(A+S*z,k+m*z,S,m,.06,.4,0,.42),M.obox(A+S*z+mo.cx*.17,k+m*z+mo.cz*.17,S,m,.05,.05,.42,.9);const x=new l0(M.build().translate(0,b0,0),t.timberBench);x.castShadow=!0,x.receiveShadow=!0,e.add(x),r.push({x:A+S*.5,z:k+m*.5,r:.35},{x:A-S*.5,z:k-m*.5,r:.35})}return A4(t,e),e.add(P4()),S4(t,e,r),{group:e,balls:n,obstacles:r}}const tl=.45;function _4(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*tl)return;const e=new Y0().makeBasis(new at(t.nz,0,-t.nx),new at(0,1,0),new at(t.nx,0,t.nz)).setPosition(t.x,0,t.z),n=e.clone().invert();if(o){const c=t.nx>0&&t.s>39;c&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const u=g=>e.clone().scale(new at(1,1,(c?.38:.455)/g)).multiply(n);return{cover:u(.8),fan:u(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=s?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const h=c=>e.clone().scale(new at(s?.62:1,1,(t.width-r)/(2*c))).multiply(n);return{cover:h(tl),fan:h(1.02)}}function G4(t,o,e,n){const r=n?-.005:.08,s=new Ma(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,tl),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class so{constructor(o,e,n=!0){Se(this,"mats",[]);Se(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new vl(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,c=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let u=s.get(c);u||s.set(c,u=[]),u.push(a)}for(const a of s.values()){const h=this.geo.clone();h.setAttribute("aSeed",new ch(Float32Array.from(a,g=>g+1),1));const c=new so(h,this.mat,this.cast);for(const g of a)c.mats.push(this.mats[g]),c.cols.push(this.cols[g]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const u=c.build(o);n&&E4(u,n),r.push(u)}}else{const s=this.build(o);s&&r.push(s)}return r}}const y1=new Y0,sa=new m3;function E4(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new at;t.onBeforeRender=(c,u,g)=>{if(y1.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),sa.setFromProjectionMatrix(y1),!sa.intersectsBox(s)){t.count=0;return}const p=t.boundingSphere;h.setFromMatrixPosition(g.matrixWorld),h.distanceToSquared(p.center)>(p.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function T4(t){const o=new Map,e=new Yl,n=new at;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),h=Math.floor(n.z/4),u=4*(Math.floor(a/2)*1024+Math.floor(h/2))+2*(a&1)+(h&1);let g=o.get(u);g||(g={box:new Yl,pieces:[]},o.set(u,g)),g.box.union(e),g.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:h}=o.get(s),c=r;for(const u of h)t.push(u),r+=(u.index??u.getAttribute("position")).count;return{start:c,end:r,box:a.expandByScalar(.001)}})}function j4(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{y1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),sa.setFromProjectionMatrix(y1);let h=0,c=o.length-1;for(;h<=c&&!sa.intersectsBox(o[h].box);)h++;if(h>c){e.setDrawRange(0,0);return}for(;c>h&&!sa.intersectsBox(o[c].box);)c--;const u=o[h].start;e.setDrawRange(u,o[c].end-u)}}function q4(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(g,p)=>{const l=new go;return l.setAttribute("position",new cc(s.subarray(g,p),3)),l.computeBoundingSphere(),l.boundingSphere},h=a(0,o*3),c=a(o*3,s.length),u=()=>n.setDrawRange(0,r);u(),t.onBeforeShadow=u,t.onAfterRender=u,t.onBeforeRender=(g,p,l)=>{y1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),sa.setFromProjectionMatrix(y1);const i=sa.intersectsSphere(h)?0:e,f=sa.intersectsSphere(c)?r:e;n.setDrawRange(i,f-i)}}function Ur(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[h,c]of o)e.push(h,c,-Math.abs(h)*.35),n.push(h/t+.5,c),r.push(0,0,1);const s=[];for(let h=1;h<o.length-1;h++)s.push(0,h,h+1);const a=new go;return a.setAttribute("position",new P0(e,3)),a.setAttribute("normal",new P0(r,3)),a.setAttribute("uv",new P0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function Gi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[h,c]of e)n.push(h,c,-Math.abs(h)*o-c*c*.12),r.push(h/t+.5,c);const s=[];for(let h=1;h<e.length-1;h++)s.push(0,h,h+1);const a=new go;return a.setAttribute("position",new P0(n,3)),a.setAttribute("uv",new P0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function D4(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,h,c]]of n.entries())for(let u=0;u<=6;u++){const g=u/3-1,p=h*g+a*.19,l=a*(1-.15*g*g*a+.019*Math.sin(8*g)*a),i=c+a*(.066*g+.085*g*g+.033*Math.cos(9*g)*a);if(t.push(Math.cos(p)*l,i,Math.sin(p)*l),o.push(u/6,a),s&&u){const f=s*7+u;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new go;return r.setAttribute("position",new P0(t,3)),r.setAttribute("uv",new P0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function Ei(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,h=o.length/3,c=[[0,0,0]];for(let u=0;u<=6;u++){const g=(u/6-.5)*1.6,p=1-Math.abs(g)*.3,l=a+g*.55;c.push([Math.cos(l)*p,Math.sin(l)*p,.25+Math.abs(g)*.1])}for(const u of c)o.push(u[0],u[2],u[1]),e.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<c.length-1;u++)n.push(h,h+u,h+u+1)}const r=new go;return r.setAttribute("position",new P0(o,3)),r.setAttribute("uv",new P0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function W4(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let c=0;c<t;c++){const u=(c/(t-1)-.5)*Math.PI*1.25,g=Math.sin(u),p=Math.cos(u),l=o*(.94+.06*Math.cos(8.4*c)),i=e.length/3,f=d=>-d*d*(.14+.04*Math.sin(4*c))*(.6+Math.abs(u)),w=4;for(let d=0;d<=w;d++){const v=d/w,y=v*l,M=[.003,.021,.018,.014,.004][d],A=g*y,k=.55+p*y,S=f(v)+Math.abs(g)*.05*v;e.push(A-p*M,k+g*M,S,A,k,S+M*.52,A+p*M,k-g*M,S-M*.15),n.push(0,v,.5,v,1,v)}for(let d=0;d<w;d++)for(let v=0;v<2;v++){const y=i+d*3+v;r.push(y,y+1,y+4,y,y+4,y+3)}}const h=new go;return h.setAttribute("position",new P0(e,3)),h.setAttribute("uv",new P0(n,2)),h.setIndex(r),h.computeVertexNormals(),h}function L4(t=2.6,o=34){const e=[],n=[],r=[],s=u=>new at(0,t*(.42*Math.sin(u*Math.PI*.62)-.3*u*u),-u*t),a=u=>s(Math.min(1,u+.01)).sub(s(Math.max(0,u-.01))).normalize();{const g=e.length/3;for(let p=0;p<=14;p++){const l=p/14,i=s(l),f=.035*(1-l*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,l,.55,l)}for(let p=0;p<14;p++){const l=g+p*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const h=new at(0,1,0);for(let u=0;u<o;u++){const g=.1+u/o*.88,p=s(g),l=a(g);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,g*1.05+.08)*Math.PI)+.14)*(.9+.2*((u*7+(i>0?3:0))%5)/5),w=new at(i*.78,.3-g*.35,0).addScaledVector(l,.5).normalize(),d=e.length/3,v=3;for(let y=0;y<=v;y++){const M=y/v,A=p.clone().addScaledVector(w,f*M).addScaledVector(h,-.22*f*M*M),k=.042*(1-M*.75);e.push(A.x-l.x*k,A.y-l.y*k,A.z-l.z*k,A.x+l.x*k,A.y+l.y*k+.004,A.z+l.z*k),n.push(0,M,1,M)}for(let y=0;y<v;y++){const M=d+y*2;r.push(M,M+1,M+3,M,M+3,M+2)}}}const c=new go;return c.setAttribute("position",new P0(e,3)),c.setAttribute("uv",new P0(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function R4(){const t=[],o=[],e=[],n=a=>new at(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new at(0,1,0);for(let a=0;a<6;a++){const h=a===5?.12:a%2?1:-1,c=n(.12+a*.176),u=new at(h*.85,.12,a===5?-1:-.55).normalize(),g=.3-.012*a,p=new at().crossVectors(u,r).normalize();for(let l=0;l<6;l++){const i=(l+1)/6,f=c.clone().addScaledVector(u,g*i).addScaledVector(r,-.17*i*i),w=.098*(1-.45*Math.abs(i-.45));for(const d of[-1,1]){const v=p.clone().multiplyScalar(d).addScaledVector(u,.35).addScaledVector(r,-.22).normalize(),y=u.clone().multiplyScalar(w*.24),M=t.length/3,A=f.clone().addScaledVector(v,w*.5),k=f.clone().addScaledVector(v,w);for(const S of[f,A.clone().add(y),k,A.clone().sub(y)])t.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(M,M+1,M+2,M,M+2,M+3)}}}const s=new go;return s.setAttribute("position",new P0(t,3)),s.setAttribute("uv",new P0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const J0=new Y0,ns=new Ds,Xo=new ac,jo=new at,Q0=new at;function Me(t,o,e,n,r,s,a,h,c){Xo.set(r,s,a,"YXZ"),ns.setFromEuler(Xo),jo.set(o,e,n),Q0.set(h,h,h),J0.compose(jo,ns,Q0),t.add(J0,c)}function t0(t,o=0){return o===1?new me(b(t,.04,.075),b(t,.12,.2),b(t,.03,.055)):o===2?new me(b(t,.09,.15),b(t,.18,.27),b(t,.045,.08)):new me(b(t,.05,.11),b(t,.15,.27),b(t,.03,.065))}function Co(t){return new me(b(t,.55,.78),b(t,.015,.05),b(t,.2,.36))}function C4(t,o,e,n,r=[]){var Bl;const s=new Ao;s.name="foliage";const a=Zt(20261212),h=new so(Ur(),t.leaves),c=new so(Ur(.55),t.leaves),u=new so(Ur(.7),t.leaves),g=new so(Ei(3),t.bracts),p=new so(Ei(5),t.bracts,!1),l=new so(W4(),t.fronds),i=new so(L4(),t.fronds),f=new so(Gi(.16),t.fronds),w=new so(R4(),t.leaves),d=new so(Gi(.05,.2),t.leaves,!1),v=[],y=[],M=new so(Ei(3),t.bracts,!1),A=new so(Ur(.5),t.bark,!1),k=new so(Gi(.035,.15),t.leaves,!0),S=Zt(4242),m=new Be,x=[],z=[],P=[],_=[],j=[],I=[],G=Math.max(.3,e),E=G===.5;if(E)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,L,X,J,Y,et,$,U,Q=x)=>{const Z=Math.hypot(J-D,Y-L,et-X),lt=new No(U,$,Z,7,1,!0);lt.translate(0,Z/2,0);const ht=new at(J-D,Y-L,et-X).normalize();lt.applyQuaternion(new Ds().setFromUnitVectors(new at(0,1,0),ht)),lt.translate(D,L,X),Q.push(lt)},R=(D,L)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+L),q=(D,L,X,J,Y)=>{const et=new _s(J,J>.3?2:1),$=et.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new at().fromBufferAttribute($,U),Z=1+R(Q,D);$.setXYZ(U,Q.x*Z,Q.y*Z*Y,Q.z*Z)}et.translate(D,L,X),v.push(et)},W=(D,L,X,J,Y,et,$=h,U=.09,Q,Z=a)=>{q(D,L,X,J*.94,.85);const lt=Math.round(Y*G);for(let ht=0;ht<lt;ht++){const nt=Z()*2-1,ot=Z()*Math.PI*2,O=J*(.79+.14*Math.cbrt(Z())),tt=Math.sqrt(1-nt*nt)*Math.cos(ot),it=Math.sqrt(1-nt*nt)*Math.sin(ot),rt=D+tt*O,ct=L+nt*O*.85,dt=X+it*O;if(!(ct<.02))if(Q&&Z()<Q.frac)Me(Q.sc,rt,ct,dt,Z()*6,Z()*6,Z()*6,Q.size*b(Z,.7,1.3),Q.col());else{const mt=Math.atan2(tt,it);Me($,rt,ct,dt,Math.acos(Math.max(-1,Math.min(1,nt)))+b(Z,-.5,.5),mt+b(Z,-.6,.6),b(Z,-.6,.6),U*b(Z,.75,1.25),t0(Z,et))}}};for(const D of r){const L=D.hall||D.retired?cs([h.mats,h.cols,p.mats,p.cols,v]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,h,.092,D.flower==="red"?{col:()=>new me(.72,b(a,.01,.05),.03),frac:.14,sc:p,size:.032}:void 0),L==null||L()}const C=Zt(2520),F=(D,L,X,J,Y,et,$,U)=>{const Q=Ye+(J+X)/2,[Z,lt]=pt(ke,D,L),ht=Ye+X+.04;T(Z,Ye+(D===8.25?.43:.28),lt,Z,ht,lt,.029,.019);for(const rt of[-1,1]){const[ct,dt]=pt(ke,D+Y*rt*.45,L+et*rt*.4);T(Z,ht,lt,ct,Q,dt,.017,.007)}const nt=new _s(1,4),ot=nt.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),D===8.25?.72:.51);for(let rt=0;rt<ot.count;rt++){const ct=ot.getX(rt),dt=ot.getY(rt),mt=ot.getZ(rt),xt=Math.sin(ct*7+dt*6+mt*5+D*L),bt=D===8.25?1+.095*xt+.075*Math.cos(10*mt-5*ct+L)+.08*dt:1+.047*xt,[Gt,Mt]=pt(ke,D+O(ct)*Y*bt,L+$*dt+O(mt)*et*bt*(.94+.1*dt));ot.setXYZ(rt,Gt,Q+(O(dt)*bt+$*mt*2)*(J-X)/2,Mt)}nt.computeVertexNormals(),v.push(nt);const tt=new at,it=new at;for(let rt=0;rt<U*G;rt++){const ct=Math.floor(C()*ot.count/3)*3;tt.fromBufferAttribute(ot,ct).lerp(it.fromBufferAttribute(ot,ct+1),C()),tt.lerp(it.fromBufferAttribute(ot,ct+2),C()**2);const dt=Math.atan2(tt.x-Z,tt.z-lt)+b(C,-.85,.85),mt=Math.PI/2-(tt.y-Q)*1.8+b(C,-.7,.7),xt=Ve.smoothstep((tt.y-Q)/(J-X),.11,.46),bt=t0(C,1).multiplyScalar(b(C,.55,1.22)+(tt.y-Q)*.45);D===8.25&&bt.multiplyScalar(.57+.23*xt),bt.multiply(new me(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),Me(h,tt.x,tt.y,tt.z,mt,dt,C()*6.28,b(C,.055,rt%9===0?.19:.12),bt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),v4(c,G,v,T);const V=Zt(2202),[B,N]=pt(ke,9.66,-.94),H=Ye+1.99,[K,ft]=pt(ke,9.636,-.93);T(K,Ye+.28,ft,B,H,N,.055,.034);const gt=new rc(1,1,1,9),Wt=gt.getAttribute("position");for(let D=0;D<Wt.count;D++){const L=Math.floor(D/2)/9;Wt.setXYZ(D,Wt.getX(D)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}gt.computeVertexNormals();const Tt=new so(gt,t.fronds),Ct=Zt(2519);for(let D=0;D<86;D++){const L=D%5===0,X=L?b(Ct,-1.65,-1.16):b(Ct,-.41,.18),J=D*2.4,Y=b(Ct,-.42,.42),et=L?b(Ct,.39,.69):b(Ct,.7,1.14),U=-(ke.cx*Math.sin(J)+ke.cz*Math.cos(J))*(.45*Math.cos(X)-.8*Math.sin(X)),Q=(oo.hw-.97)/Math.max(.01,U);Me(Tt,B,H,N,X,J,Y,Math.min(et,Q),t0(Ct,2).multiplyScalar(b(Ct,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[L,X]=pt(ke,D<0?11.15:11.55,D*.94),J=Ye+2.44;T(L,Ye+.25,X,L,J,X,.046,.025);for(let Y=0;Y<8;Y++){const et=Y===0,$=b(V,10,12.8),U=D*b(V,.23,1),Q=b(V,3.24,3.61),[Z,lt]=et?pt(ke,D<0?10.48:11.06,D<0?-.17:.09):pt(ke,$,U),ht=et?D<0?3.5:3.38:Q;T(L,J,X,Z,ht,lt,.021,.006),W(Z,ht,lt,b(V,.24,.43),240,2,h,.12,{col:()=>Co(V),frac:.027,sc:g,size:.054},V)}}const jt=Zt(2521);for(const D of[-1,1]){const[L,X]=pt(ke,D<0?11.15:11.55,D*.94),[J,Y]=pt(ke,D<0?10.35:10.83,D*.17),et=Ye+2.75;T(L,Ye+2.44,X,J,et,Y,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[L+(J-L)*U,et-.31*(1-U),X+(Y-X)*U],Z=D<0?10.5:11,[lt,ht]=pt(ke,Z+b(jt,-.32,.32),D*(.64-.79*U+b(jt,-.14,.14))),nt=b(jt,2.82,3.13);T(...Q,lt,nt,ht,.008,.002);for(let ot=0;ot<56*G;ot++){const O=b(jt,.18,1);Me(h,Q[0]+O*(lt-Q[0]),Q[1]+O*(nt-Q[1]),Q[2]+O*(ht-Q[2]),b(jt,.3,2.95),ot*2.4,jt()*6.28,b(jt,.068,.145),t0(jt,2).multiplyScalar(b(jt,.7,1.65)))}}}for(const D of[-1,1]){const L=Po.a0+(D<0?1.7:1.1),[X,J]=pt(ke,L,D*(Po.path+.14)),Y=Ye+.49;T(X,Ye,J,X,Y,J,.032,.019);for(let et=0;et<5;et++){const[$,U]=pt(ke,L+b(V,-.35,.35),D*b(V,.5,1.02)),Q=Y+b(V,.08,D<0?.86:.49);T(X,Y,J,$,Q,U,.014,.005),W($,Q,U,b(V,.18,.32),118,2,h,.115,void 0,V)}}const Ot=Zt(3164),{from:he,to:Et}=fo.lane,re=a0(Et,[Et[0]-he[0],Et[1]-he[1]]),ye=a0(he,[Et[0]-he[0],Et[1]-he[1]]),Qt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ht=[];for(const[D,[L,X,J,Y]]of Qt.entries()){const[et,$]=pt(re,-L,X),U=J+b(Ot,-.04,.04);T(et,0,$,et,U,$,.078,.055);const Q=D===1||D===3;if(Q){Ht.push(new at(et,U,$));const Z=new Ol(.055,7,-Math.PI/2);x.push(Z.rotateX(-Math.PI/2).translate(et,U,$))}for(let Z=0;Z<19;Z++){const lt=(Z<6?.15:.66)+Ot()*.61,ht=Y*b(Ot,.64,1.04),nt=t0(Ot,2);Q&&nt.multiplyScalar(Z<6?.71:.52),Me(l,et,U,$,-lt,2.4*Z+D,.19*Math.sin(3*D+Z),ht,nt)}}const Ae=Zt(28002967);for(const{x:D,y:L,z:X}of Ht){const J=Ae()*Math.PI*2;for(let Y=0;Y<24;Y++){const et=Y/23,$=1.07+1.43*et+b(Ae,-.18,.18),U=J+2.4*Y+b(Ae,-.24,.24),Q=b(Ae,-.5,.5),Z=b(Ae,.33,.435),lt=t0(Ae,2).multiplyScalar(b(Ae,.37,.65));lt.r*=1+.37*et,Me(l,D,L,X,-$,U,Q,Z,lt)}}const $t=2*bc.length*3*32;for(let D=0;D<$t*5;D++)Ot();const se=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new cc(se.fill(384),1));const De=Xl.trees[0],[Fe,Re]=De.point,Kt=cs([h.mats,h.cols,v]);W(Fe,1.65,Re,.65,820,1,h,.08),Kt(),j.push({x:Fe,z:Re,r:.14});const Ut=(D=!1)=>cs([...[h,c,u,g,p,l,i,f,d,M,A,k].flatMap(L=>[L.mats,L.cols]),...D?[]:[j,I],v,y,x,P,_,m.idx]),st=a0(O0.origin,O0.along),yt=o.beds;let vt=!1,_t=!1;for(let D=0;D<yt.length;D++){const L=yt[D];if(L.width<.3)continue;const[X,J]=ve(xo,L.x,L.z),Y=X>.7&&X<2.2&&J<0&&J>-1.55,[et,$]=ve(ke,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(et+2.86)<.12&&Math.abs($)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,Z]=ve(st,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(Z+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(Z+.6)<.1,nt=Math.abs(J+1.643)<.04,ot=L.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(nt||Math.abs(J+2.243)<.04),[O,tt]=ve(g0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(tt-1.397)<.01;it&&(vt=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(tt+1.403)<.01;rt&&(_t=!0);const ct=it||rt?cs([v,h.mats,h.cols,u.mats,u.cols,p.mats,p.cols,f.mats,f.cols]):ot?cs([v,h.mats,h.cols,p.mats,p.cols]):lt||ht?cs([v,y,h.mats,h.cols,p.mats,p.cols]):U?Ut(!0):L.lane==="cervantes"&&(Y||Ri(L.x,L.z))?Ut():void 0,mt=L.lane==="cervantes"&&Math.abs(Z+.6)<.1&&Q>-1.8&&Q<-1.4?cs([v,y,h.mats,h.cols,p.mats,p.cols]):void 0,xt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,bt=_4(L),Gt=xt||bt?{cores:v.length,soil:y.length,batches:[h,c,u,f,p,k].map(ut=>({batch:ut,first:ut.mats.length}))}:void 0,Mt=yt[D-1];Mt&&Mt.lane===L.lane&&Math.hypot(Mt.x-L.x,Mt.z-L.z)<.9;const wt=Math.floor(L.s/6.5)+(L.nx>0?100:0),qt=Zt(wt*7919+L.lane.length*31)(),Dt=L.width;{const ut=Math.min(.42,Dt*.55),St=[new me(.85,.8,.72),new me(.75,.22,.42),new me(.45,.3,.75),new me(.9,.55,.08)][Math.floor(Zt(wt*31+7)()*4)];Dt>.8&&D%3===1&&W(L.x,.45,L.z,Math.min(.5,Dt*.4),180,0,h,.08),W(L.x,.18,L.z,ut,150,0,h,.07,{col:()=>St.clone().multiplyScalar(b(a,.8,1.1)),frac:.16,sc:p,size:.026})}{const ut=L.lane==="garden"?Ye:0,St=-L.nz,zt=L.nx;if(D%2===0&&Dt>.35){y.push(G4(L,ut,.2+.06*S(),bt));const Lt=Zt(D*977+wt)();if(Lt<.5){const Yt=Math.min(.62,Dt*.5)*b(S,.85,1.15);if(W(L.x,ut+.14+Yt*.75,L.z,Yt,560,0,h,.095,S()<.35?{col:()=>new me(.9,.86,.8),frac:.06,sc:p,size:.02}:void 0,S),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const le=Zt(2461),ie=new at(0,1,0);for(let je=0;je<Math.round(560*Math.sqrt(G));je++){const $e=b(le,-.63,1),Ke=le()*Math.PI*2,ze=Math.sqrt(1-$e*$e),Oe=new at(ze*Math.cos(Ke),$e,ze*Math.sin(Ke)),s0=Oe.clone().multiplyScalar(.94*Yt);s0.multiplyScalar(.94+R(s0,L.x));const d0=new at(L.x+s0.x,ut+.14+Yt*.75+.85*s0.y,L.z+s0.z);for(let c0=0;c0<4;c0++){const f0=Ke+2.4*c0,w0=Oe.clone().add(new at(.71*Math.cos(f0),b(le,-.28,.68),.71*Math.sin(f0))).normalize();ns.setFromUnitVectors(ie,w0).multiply(new Ds().setFromAxisAngle(ie,le()*Math.PI)),Q0.setScalar(b(le,.082,.132)),c.add(J0.compose(d0,ns,Q0),t0(le,1).multiplyScalar(b(le,.72,1.62)))}}}}else if(Lt<.72){const Yt=Lt>.56,le=Math.round(120*G);for(let ie=0;ie<le;ie++){const je=S()*Math.PI*2,$e=Math.sqrt(S())*Math.min(.32,Dt*.4);let Ke=L.x+Math.cos(je)*$e,ze=L.z+Math.sin(je)*$e;if(L.lane==="elena-north"&&Math.abs(et)<.3&&$>1.95&&$<2.6){const d0=Math.max(0,2.18-ve(ke,Ke,ze)[1]);Ke+=d0*ke.cx,ze+=d0*ke.cz}const Oe=b(S,.5,.9)*(1-$e*.8),s0=new me(b(S,.12,.2),b(S,.2,.28),b(S,.12,.18));Me(k,Ke,ut+.1,ze,b(S,-.35,.35)+($e>.2?.2:0),S()*6.3,b(S,-.3,.3),Oe,s0),Yt&&S()<.45&&Me(p,Ke+b(S,-.03,.03),ut+.1+Oe*.95,ze+b(S,-.03,.03),S()*6,S()*6,S()*6,.022,new me(b(S,.32,.42),b(S,.2,.26),b(S,.62,.78)))}}else{const Yt=L.lane==="miguel-inner"&&L.s<9.5,le=16;for(let ie=0;ie<le;ie++){const je=ie/le*Math.PI*2+S()*.3,$e=ie<5?b(S,.15,.4):b(S,.6,1.15),Ke=new me(b(S,.17,.22),b(S,.26,.32),b(S,.22,.27));Me(f,L.x,ut+.16,L.z,Yt?-$e*.44:-$e,je,0,b(S,.75,1),Ke)}j.push({x:L.x,z:L.z,r:.3})}}const Bt=Math.round(b(S,2,6)*G);for(let Lt=0;Lt<Bt;Lt++){const Yt=Dt/2+.16+Math.pow(S(),2)*.4,le=b(S,-.35,.35),ie=L.x-L.nx*Yt+St*le,je=L.z-L.nz*Yt+zt*le;S()<.7?Me(M,ie,ut+.004,je,-Math.PI/2+b(S,-.2,.2),S()*6.3,0,b(S,.025,.04),Co(S)):Me(A,ie,ut+.006,je,-Math.PI/2+b(S,-.25,.25),S()*6.3,0,b(S,.05,.08),new me(b(S,.45,.6),b(S,.3,.4),b(S,.12,.18)))}}if(qt<.2){const ut=.75+.35*Zt(wt*13)(),St=new as(.62,ut,Math.min(Dt,.95)*.9);St.lookAt(new at(L.nx,0,L.nz)),St.translate(L.x,ut/2,L.z),v.push(St);const zt=340;for(let Bt=0;Bt<zt*G;Bt++){const Lt=a(),Yt=b(a,-.3,.3),le=Math.min(Dt,.95)*.45,ie=Lt<.35?b(a,-le,le):(Lt<.7?-1:1)*(le-.002),je=L.x-L.nz*Yt+L.nx*ie,$e=L.z+L.nx*Yt+L.nz*ie,Ke=Lt<.35?ut-.002:b(a,.05,ut);Me(c,je,Ke,$e,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.065*b(a,.8,1.2),t0(a,1))}}else if(qt<.62){if(D%2===0){const ut=Math.min(.55,Dt*.55),St=qt<.52;W(L.x,ut*.95,L.z,ut,160,0,h,.07,St?{col:()=>new me(b(a,.3,.4),b(a,.45,.55),b(a,.75,.9)),frac:.22,sc:p,size:.018}:{col:()=>new me(.75,b(a,.02,.06),.04),frac:.08,sc:p,size:.025})}}else if(qt<.8){if(D%2===0){const ut=Math.round(16*G);for(let St=0;St<ut;St++){const zt=a()*Math.PI*2,Bt=b(a,.3,1.1);Me(u,L.x+b(a,-.2,.2),b(a,.05,.3),L.z+b(a,-.2,.2),-Bt,zt,0,b(a,.22,.38),t0(a,0))}}}else if(qt<.88&&D%6===0&&Dt>.6){for(let ut=0;ut<3;ut++){const St=ut/3*Math.PI*2+a(),zt=b(a,.38,.5);W(L.x+Math.cos(St)*.22,zt*.95+b(a,0,.25),L.z+Math.sin(St)*.22,zt,200,0,h,.075,{col:()=>new me(.9,.86,.78),frac:.05,sc:p,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,h,.07);if(Gt){const{cover:ut,fan:St}=bt??(()=>{const zt=new Y0().makeBasis(new at(ye.ax,0,ye.az),new at(0,1,0),new at(ye.cx,0,ye.cz)),Bt=zt.clone().setPosition(L.x,0,L.z).invert(),Lt=L.s<25,Yt=L.s<20?-1:L.s<24?1:0,[le,ie]=pt(ye,L.s+Yt*.41,Lt?1.13:1.2),je=$e=>zt.clone().setPosition(le,0,ie).scale(new at(Yt?.52:Lt?.82:1,1,$e)).multiply(Bt);return{cover:je(Lt?.3:.4),fan:je(Lt?.21:.28)}})();for(const{batch:zt,first:Bt}of Gt.batches)for(let Lt=Bt;Lt<zt.mats.length;Lt++)zt.mats[Lt].premultiply(zt===f?St:ut);for(let zt=Gt.cores;zt<v.length;zt++)v[zt].applyMatrix4(ut);if(xt)for(let zt=Gt.soil;zt<y.length;zt++)y[zt].applyMatrix4(ut)}if(mt){mt();const ut=Zt(25392463),St=Zt(24632539),zt=(Ke,ze,Oe)=>{const[s0,d0]=pt(st,Ke,ze);return new at(s0,Oe,d0)},Bt=new as(2,2,2,12,9,6).toNonIndexed(),Lt=Bt.getAttribute("position"),Yt=new at,le=new at;for(let Ke=0;Ke<Lt.count;Ke++){Yt.fromBufferAttribute(Lt,Ke),le.copy(Yt).clampScalar(-.73,.73),Yt.sub(le).setLength(.27).add(le);const{x:ze,y:Oe,z:s0}=Yt,c0=.356+(1.125-.071*ze+.029*Math.sin(6*ze+2*s0)+.015*Math.sin(13*ze-4*s0)-.356)*(.5+.5*Oe),f0=Ve.smoothstep(c0,.51,.67),w0=-.872+.153*s0+f0*(.061*s0-.055+.013*Math.sin(8*ze+5*Oe)),D0=zt(-2.074+.49*ze+.008*Math.sin(5*Oe+3*s0),w0,c0);Lt.setXYZ(Ke,D0.x,D0.y,D0.z)}Bt.computeVertexNormals(),v.push(Bt);const ie=new Is,je=new at,$e=new at;for(let Ke=0;Ke<Lt.count;Ke+=3){ie.setFromAttributeAndIndices(Lt,Ke,Ke+1,Ke+2).getNormal(je);const Oe=-(je.x*st.cx+je.z*st.cz)<-.65?530:2450,s0=Math.floor(ie.getArea()*Oe*Math.sqrt(G)+ut());for(let d0=0;d0<s0;d0++){if($e.lerpVectors(ie.a,ie.b,ut()).lerp(ie.c,1-Math.sqrt(ut())),$e.y<.54)continue;const c0=t0(ut,1).multiplyScalar(b(ut,.78,1.52)+.43*je.y);c0.r*=1.45,c0.b*=.78;const f0=b(ut,.038,.067)*Ve.smoothstep($e.y,.53,.613);Me(c,$e.x,$e.y,$e.z,b(ut,.25,2.7),ut()*6.28,ut()*6.28,f0,c0)}}for(const Ke of[-1.76,-1.974,-2.21,-2.406]){const ze=zt(Ke,-.473,.369),Oe=zt(Ke-.03,-.527,.908);T(ze.x,ze.y,ze.z,Oe.x,Oe.y,Oe.z,.014,.008);for(let s0=0;s0<5;s0++){const d0=zt(Ke+b(St,-.114,.106),b(St,-.639,-.412),b(St,1.102,1.316));T(Oe.x,Oe.y,Oe.z,d0.x,d0.y,d0.z,.006,.002);for(let c0=0;c0<40*G;c0++)$e.lerpVectors(Oe,d0,Math.sqrt(St())),Me(h,$e.x,$e.y,$e.z,b(St,.18,2.4),c0*2.4,St()*6.28,b(St,.045,.083),t0(St,2).multiplyScalar(b(St,.73,1.37)));if(s0%2===0)for(let c0=0;c0<5;c0++)$e.lerpVectors(Oe,d0,b(St,.91,1)),Me(p,$e.x,$e.y,$e.z,St()*3,c0*2.4,St()*6.28,b(St,.016,.026),new me(.39,.51,.92))}}}if(ct==null||ct(),ot){const ut=Zt(nt?22652539:25392265),St=new _s(1,3),zt=St.getAttribute("position"),Bt=ze=>Math.sign(ze)*Math.pow(Math.abs(ze),.69);for(let ze=0;ze<zt.count;ze++){const Oe=Bt(zt.getX(ze)),s0=Bt(zt.getY(ze)),d0=Bt(zt.getZ(ze)),c0=.013*Math.sin(10*d0+4*Oe)+.009*Math.cos(9*Oe-3*d0),f0=(nt?.248-.094*d0:.435-.047*d0)+c0,w0=nt?-.122+d0*.198:d0*.368,D0=nt?-.012:.096,[Z0,lo]=pt(xo,X+Oe*((nt?.327:.389)+c0),J+w0);zt.setXYZ(ze,Z0,D0+(.5+.5*s0)*(f0-D0),lo)}St.computeVertexNormals(),v.push(St);const Lt=new Is,Yt=new at,le=new at,ie=new at,je=new at,$e=new at,Ke=new Y0;for(let ze=0;ze<zt.count;ze+=3){Lt.setFromAttributeAndIndices(zt,ze,ze+1,ze+2).getNormal(Yt);const Oe=-Yt.x*xo.ax-Yt.z*xo.az,s0=Math.floor(2350*Math.sqrt(G)*Lt.getArea()*Math.max(.12,Oe,.88*Yt.y)+ut());for(let d0=0;d0<s0;d0++){if(le.lerpVectors(Lt.a,Lt.b,ut()).lerp(Lt.c,1-Math.sqrt(ut())),le.y<(nt?.124:.185))continue;ie.set(0,1,0),Math.abs(Yt.y)>.94&&ie.set(1,0,0),ie.cross(Yt).normalize().applyAxisAngle(Yt,ut()*6.28).addScaledVector(Yt,b(ut,.31,1.03)).normalize(),je.crossVectors(ie,Yt).normalize().applyAxisAngle(ie,b(ut,-.68,.68)),Ke.makeBasis(je,ie,$e.crossVectors(je,ie));const c0=t0(ut,2).multiplyScalar(b(ut,1.05,1.93)+.55*Math.max(0,Yt.y));c0.r*=1.38,c0.b*=.71;const[,f0]=ve(xo,le.x,le.z),w0=Math.min(b(ut,.048,.076),.82*(-1.53-f0));c.add(Ke.scale($e.set(1.18*w0,w0,w0)).setPosition(le),c0)}}}}if(vt){const D=Zt(24632539),L=new as(2,2,2,22,8,6).toNonIndexed(),X=L.getAttribute("position"),J=new at,Y=new at;for(let Z=0;Z<X.count;Z++){J.fromBufferAttribute(X,Z),Y.copy(J).clampScalar(-.73,.73),J.sub(Y).setLength(.27).add(Y);const{x:lt,y:ht,z:nt}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*nt)+.026*Math.sin(14*lt-3*nt)-.36)*(.5+.5*ht),tt=Ve.smoothstep(O,.515,.695),it=1.172+.202*nt+tt*(.043*nt-.036+.018*Math.sin(9*lt+4*ht)),[rt,ct]=pt(g0,-5.55+1.285*lt,it);X.setXYZ(Z,rt,O,ct)}L.computeVertexNormals(),v.push(L);const et=new Is,$=new at;for(let Z=0;Z<X.count;Z+=3){et.setFromAttributeAndIndices(X,Z,Z+1,Z+2).getNormal($);const ht=-$.x*g0.cx-$.z*g0.cz<-.6?320:1900,nt=Math.floor(ht*et.getArea()*Math.sqrt(G)+D());for(let ot=0;ot<nt;ot++){if(J.lerpVectors(et.a,et.b,D()).lerp(et.c,1-Math.sqrt(D())),J.y<.528)continue;const O=t0(D,2).multiplyScalar(b(D,.63,1.31)+.26*$.y);O.b*=.76;const tt=b(D,.042,.074)*Ve.smoothstep(J.y,.52,.61);Me(c,J.x,J.y,J.z,b(D,.24,2.58),D()*6.28,D()*6.28,tt,O)}}const U=Zt(28002463),Q=Zt(24552463);for(const Z of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(g0,Z,1.56),[nt,ot]=pt(g0,Z+.026,1.48);T(lt,.364,ht,nt,1.018,ot,.016,.009);for(let O=0;O<5;O++){const[tt,it]=pt(g0,Z+b(U,-.145,.114),b(U,1.34,1.56)),rt=b(U,1.23,1.446);T(nt,1.018,ot,tt,rt,it,.006,.002);for(let ct=0;ct<Math.round(31*G);ct++){const dt=Math.sqrt(Q());Me(h,nt+dt*(tt-nt),1.018+dt*(rt-1.018),ot+dt*(it-ot),b(Q,.2,2.41),ct*2.4,Q()*6,b(Q,.041,.079),t0(Q,2))}if(O===1||O===4)for(let ct=0;ct<4;ct++)Me(p,tt,rt,it,U()*6,ct*2.4,U()*6,b(U,.014,.024),new me(.37,.49,.85))}}}if(_t){const D=Zt(24642265),L=Zt(25392464),X=new as(2,2,2,30,7,6).toNonIndexed(),J=X.getAttribute("position"),Y=new at,et=new at,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){Y.fromBufferAttribute(J,O),et.copy(Y).clampScalar(-.62,.62),Y.sub(et).setLength(.38).add(et);const{x:tt,y:it,z:rt}=Y,ct=-5.635+1.96*tt,dt=$(ct)+.041*Math.sin(8*ct+3*rt)+.019*Math.cos(13*ct-7*rt),mt=-.013+(.5+.5*it)*(dt+.013),xt=-1.363+.294*rt+.048*Math.sin(4*ct+it)+.023*Math.sin(10*ct+4*it)-.04*it*it,[bt,Gt]=pt(g0,ct,xt);J.setXYZ(O,bt,mt,Gt)}X.computeVertexNormals(),v.push(X);const U=new Is,Q=new at,Z=new at,lt=new at,ht=new at,nt=new Y0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const tt=Q.x*g0.cx+Q.z*g0.cz,it=1730*Math.max(.125,tt,.86*Q.y),rt=Math.floor(U.getArea()*it*Math.sqrt(G)+L());for(let ct=0;ct<rt;ct++){if(Y.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),Y.y<.128)continue;Z.set(0,1,0),Math.abs(Q.y)>.94&&Z.set(1,0,0),Z.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,b(L,.29,1.19)).normalize(),lt.crossVectors(Z,Q).normalize().applyAxisAngle(Z,b(L,-.68,.68)),nt.makeBasis(lt,Z,ht.crossVectors(lt,Z));const dt=b(L,.056,.092),mt=t0(L,2).multiplyScalar(b(L,.85,1.57)+.43*Q.y);mt.b*=.81,c.add(nt.scale(ht.set(1.18*dt,dt,dt)).setPosition(Y),mt)}}const ot=Zt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,it]=pt(g0,O,-1.402),[rt,ct]=pt(g0,O+.023,-1.264),dt=.67*$(O);T(tt,-.012,it,rt,dt,ct,.014,.008);for(let mt=0;mt<5;mt++){const xt=O+b(D,-.17,.16),[bt,Gt]=pt(g0,xt,b(D,-1.325,-1.018)),Mt=$(xt)+b(D,.02,.168);T(rt,dt,ct,bt,Mt,Gt,.006,.002);for(let wt=0;wt<Math.round(24*G);wt++){const qt=Math.sqrt(ot());Me(h,rt+qt*(bt-rt),dt+qt*(Mt-dt),ct+qt*(Gt-ct),b(ot,.18,2.24),wt*2.4,ot()*6,b(ot,.046,.085),t0(ot,2).multiplyScalar(b(ot,.91,1.57)))}if(mt===1||mt===4)for(let wt=0;wt<5;wt++)Me(p,bt,Mt,Gt,D()*6,wt*2.4,D()*6,b(D,.014,.025),new me(.75,b(D,.059,.153),.034))}}}const Nt=(D,L=z,X=!1)=>{const J=new Fs(D.map(([ht,nt,ot])=>{const[O,tt]=pt(ke,ht,nt);return new at(O,ot,tt)})),Y=J.getLength(),et=D.length*(X?6:3),$=X?32:10,U=new Gn(J,et,1,$),Q=U.getAttribute("position"),Z=U.getAttribute("normal"),lt=new at;for(let ht=0;ht<=et;ht++){const nt=ht/et;J.getPointAt(nt,lt);const ot=J.getUtoTmapping(nt,nt*Y)*(D.length-1),O=Math.min(D.length-2,Math.floor(ot)),tt=Ve.lerp(D[O][3],D[O+1][3],ot-O);for(let it=0;it<=$;it++){const rt=ht*($+1)+it,ct=2*Math.PI*it/$,dt=X?.04*Math.sin(7*ct+4*nt+.32*Math.sin(18*nt))+.022*Math.cos(13*ct-5*nt)+.013*Math.sin(8*ct+61*nt):0,mt=tt*(1+.075*Math.sin(6*Math.PI*it/$+3*nt)+dt);Q.setXYZ(rt,lt.x+mt*Z.getX(rt),lt.y+mt*Z.getY(rt),lt.z+mt*Z.getZ(rt))}}if(X){U.computeVertexNormals();for(let ht=0;ht<=et;ht++){const nt=ht*($+1);lt.fromBufferAttribute(Z,nt).add(new at().fromBufferAttribute(Z,nt+$)).normalize();for(const ot of[nt,nt+$])Z.setXYZ(ot,lt.x,lt.y,lt.z)}}return L.push(U),J},Rt=[],Ft=D=>Nt(D.map(([L,X,J,Y])=>{const[et,$]=ve(ke,Fe+L,Re+X);return[et,$,J,Y]}),Rt);Ft([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ae=[],Jt=(D,L,X,J)=>{const Y=new _s(1,1),et=Y.getAttribute("position");for(let $=0;$<et.count;$++){const U=et.getX($),Q=et.getZ($),Z=et.getY($),lt=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*Z));et.setXYZ($,Fe+D+U*lt,X+Z*lt*1.25,Re+L+Q*lt)}ae.push(Y),v.push(Y)};Jt(.013,.014,1.83,.175);const ce=Zt(23422540);for(let D=0;D<7;D++){const L=D*2.4,X=Math.sin(L),J=Math.cos(L);D<3&&Ft([[0,.006,.228,.028],[X*.075,J*.075,.119,.026],[X*.125,J*.125,.067,.009]]);const Y=b(ce,1.42,1.68);Ft([[.014,.01,1.01+D*.018,.033],[X*.148,J*.148,1.18+D*.024,.021],[X*.32,J*.32,Y,.008]]),Jt(X*.302,J*.302,Y+.106,.127+.01*Math.cos(3*L))}const oe=new _s(1,5).getAttribute("position");for(let D=0;D<oe.count;D++){const L=oe.getX(D),X=oe.getY(D),J=oe.getZ(D),Y=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*X)+.03*X;oe.setXYZ(D,Fe+L*Y,1.71+X*Y*.91,Re+J*Y)}const we=new Is,de=new at,Ue=new at,xe=Math.min(1,Math.sqrt(.5/G)),te=new at,We=new at;for(let D=0;D<Math.round(650*G);D++){const L=3*Math.floor(ce()*oe.count/3);te.fromBufferAttribute(oe,L).lerp(We.fromBufferAttribute(oe,L+1),ce()),te.lerp(We.fromBufferAttribute(oe,L+2),1-Math.sqrt(ce()));const X=Math.atan2(te.x-Fe,te.z-Re),J=Math.acos(Ve.clamp((te.y-1.71)/.48,-1,1)),Y=te.clone().add(new at(te.x-Fe,te.y-1.71,te.z-Re).normalize().multiplyScalar(b(ce,.044,.103)));let et=1/0;for(const $ of ae){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){we.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(Y,de);const Z=de.distanceToSquared(Y);Z<et&&(et=Z,Ue.copy(de))}}Y.sub(Ue).clampLength(0,.142).add(Ue),T(Ue.x,Ue.y,Ue.z,Y.x,Y.y,Y.z,.0035,.0016,Rt);for(let $=0;$<4;$++){We.lerpVectors(Ue,Y,($+1)/4);const U=t0(ce,2).multiplyScalar(b(ce,.61,1.44));U.r*=1.38,Me(h,We.x,We.y,We.z,J*.4+b(ce,-1.02,1.02),X+b(ce,-1.1,1.1),ce()*6.28,b(ce,.056,.091)*xe,U)}}const o0=Zt(268623);for(const[D,L,X,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Y,et]=pt(ye,D,L);T(Y,0,et,Y,X,et,.018,.008,z),W(Y,X,et,J,155,1,c,.071,void 0,o0)}const Je=Zt(268625);for(let D=0;D<12;D++){const[L,X]=pt(ye,24.83+.2*D,b(Je,-1.24,-1.19));for(let J=0;J<24;J++){const Y=2.4*J+D,et=b(Je,-2.39,-1.68),$=Math.sin(Y)*ye.cx+Math.cos(Y)*ye.cz,U=b(Je,.39,.53)*(1-.29*Math.max(0,$)),Q=new me(.24,.31,.088).multiplyScalar(b(Je,.65,1.36));Me(Tt,L,.01,X,et,Y,b(Je,-.2,.2),U,Q)}}{const D=Zt(2538),L=Zt(2456),X=Zt(24581),J=Zt(24582),Y=(Q,Z,lt)=>{const ht=Q+b(X,-.026,.026),nt=Z?-2.522+b(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+b(X,-.009,.011),[ot,O]=pt(ke,nt+.009*ht,ht),tt=Z?b(D,.158,.177):b(D,.135,.235),it=Z?tt*lt:.053+.086*lt;T(ot,0,O,ot,it,O,.012,.006,z);const rt=Z?c:h,ct=rt.mats.length,dt=Z?.58:.4,mt=Z?.89:.84;W(ot,tt,O,Z?b(L,.146,.162):.17,Z?91:48,1,rt,.048,void 0,D);const xt=Math.atan2(ke.az,ke.ax);v[v.length-1].translate(-ot,-tt,-O).rotateY(xt).scale(dt,Z?lt*.87:.34,mt).rotateY(-xt).translate(ot,it,O);const bt=[];for(const Mt of[-1,1]){const wt=new at(ot,it*b(X,.54,.81),O),qt=Math.min(b(X,.131,.178),2.48-Mt*ht),Dt=(zt,Bt,Lt)=>new at(ot+zt*ke.ax+Mt*Bt*ke.cx,Lt,O+zt*ke.az+Mt*Bt*ke.cz),ut=Dt(Z?.058+Mt*.015:Mt*.023,qt*.53,it*b(X,1.02,1.35)),St=Dt(Z?.046:Mt*.017,qt,it*b(X,1.14,1.52));for(const zt of[new Hl(wt,ut),new Hl(ut,St)]){const{start:Bt,end:Lt}=zt;T(Bt.x,Bt.y,Bt.z,Lt.x,Lt.y,Lt.z,Bt===wt?.005:.003,Bt===wt?.003:.0013,z),bt.push(zt)}}const Gt=new at;for(let Mt=ct;Mt<rt.mats.length;Mt++){const wt=rt.mats[Mt],qt=Mt-ct;qt%9===8?Gt.set(ot,it*b(J,.76,1),O):bt[qt%4].at(b(J,.08,1),Gt),wt.setPosition(Gt);const Dt=Math.min(Z?1.03:1.2,Gt.y/.066);wt.scale(Gt.setScalar(Dt));const ut=Ve.smoothstep(wt.elements[13],it*.65,it*1.28);rt.cols[Mt].multiplyScalar(.57+.82*ut),rt.cols[Mt].r*=1.21+.55*ut}};for(let Q=0;Q<22;Q++){const Z=2.39-Q*.226+b(L,-.016,.016),lt=Ve.smoothstep(Math.abs(Z),.54,1.64);Y(Z,!0,b(L,.15,.34)+.42*lt),Y(Z,!1,b(L,.28,.62))}const et=Zt(22032),$=Zt(25381),U=new at;for(const[Q,Z,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,nt]=pt(ke,b(et,-2.955,-2.84),.36+(Z-.36)*.36),[ot,O]=pt(ke,Q,Z);T(ht,0,nt,ot,lt,O,.014,.003,z);for(let tt=0;tt<6;tt++){const it=.38+tt*.101,rt=new at(ht+(ot-ht)*it,lt*it,nt+(O-nt)*it),ct=b(et,-.115,.095),dt=(tt%2?-1:1)*b(et,.085,.19),mt=rt.clone().add(new at(ct*ke.ax+dt*ke.cx,b(et,.075,.185),ct*ke.az+dt*ke.cz));T(rt.x,rt.y,rt.z,mt.x,mt.y,mt.z,.004,.0015,z);for(let xt=0;xt<Math.round(52*G);xt++){U.lerpVectors(rt,mt,b($,.17,1));const bt=t0($,2).multiplyScalar(b($,.53,1.14));bt.b*=1.29,Me(h,U.x,U.y,U.z,b($,.35,2.18),xt*2.4+tt,b($,-.65,.65),b($,.046,.093),bt)}}}}{((J,Y,et,$,U)=>{for(let Q=0;Q<U*G;Q++){const Z=S()*Y,ht=(S()<.5?-1:1)*(et-.03-Math.pow(S(),3)*.4),nt=J.ox+J.ax*Z+J.cx*ht,ot=J.oz+J.az*Z+J.cz*ht;S()<.62?Me(M,nt,$+.006,ot,-Math.PI/2+b(S,-.45,.45),S()*6.3,b(S,-.3,.3),b(S,.04,.065),Co(S).multiplyScalar(b(S,.85,1.25))):Me(A,nt,$+.012,ot,-Math.PI/2+b(S,-.6,.6),S()*6.3,b(S,-.6,.6),b(S,.07,.11),new me(b(S,.42,.58),b(S,.28,.38),b(S,.1,.16)))}})(mo,us,V0,b0,64);const L=Zt(60613);((J,Y,et,$,U,Q)=>{for(let Z=0;Z<Q;Z++){const lt=b(L,Y,et),nt=(Z%2===0?-1:1)*($-b(L,.28,.8)),ot=Math.round(b(L,7,15));for(let O=0;O<ot;O++){const tt=Math.pow(L(),.7)*b(L,.16,.32),it=L()*Math.PI*2,rt=lt+Math.cos(it)*tt*1.6,ct=Math.max(-$+.22,Math.min($-.22,nt+Math.sin(it)*tt)),dt=J.ox+J.ax*rt+J.cx*ct,mt=J.oz+J.az*rt+J.cz*ct;if(L()<.72)Me(M,dt,U+.006+O*4e-4,mt,-Math.PI/2+b(L,-.3,.3),L()*6.3,b(L,-.25,.25),b(L,.075,.11),Co(L).multiplyScalar(b(L,1,1.3)));else{const bt=L()<.5?new me(b(L,.5,.62),b(L,.33,.42),b(L,.1,.15)):new me(b(L,.32,.42),b(L,.2,.26),b(L,.08,.12));Me(A,dt,U+.02,mt,-Math.PI/2+b(L,-.7,.7),L()*6.3,b(L,-.9,.9),b(L,.11,.16),bt)}}}})(mo,1,us-.3,V0,b0,3)}const v0=[],ne=()=>{if(!v0.length)return;const D=Zt(31702974),L=new at,X=Math.atan2(-qe.ax,-qe.az);for(let J=0;J<Math.round(1888*G);J++){const[Y,et]=v0[J%v0.length];L.lerpVectors(Y,et,b(D,.06,1));const[$,U]=ve(qe,L.x,L.z),Q=Math.min(.79+$,-.18-$,-U-.97),Z=Math.min(b(D,.122,.202),.83*Q),lt=(D()<.21?new me(.117,.17,.072):new me(.057,.094,.053)).multiplyScalar(b(D,.72,1.56)),ht=X+b(D,-1.3,1.3);Xo.set(b(D,.92,2.97),ht,b(D,-1.06,1.06),"YXZ"),Q0.set(Z*b(D,1.46,1.87),Z,Z),h.add(J0.compose(L,ns.setFromEuler(Xo),Q0),lt)}},be=(D,L,X)=>{const J=D<0,Y=Zt(J?2363:2974),et=Zt(J?29742363:23632974),$=(lt,ht,nt)=>{const[ot,O]=pt(qe,lt,D*ht);return new at(ot,nt,O)},U=[],Q=(lt,ht,nt,ot=0)=>{T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.72);for(let O=0;O<ot;O++){const tt=lt.clone().lerp(ht,(O+b(Y,.27,.99))/ot),[it,rt]=ve(qe,tt.x,tt.z),ct=it>.301,dt=rt*D<1.048,mt=rt*D+b(Y,dt?-.185:-.121,.132),xt=!J&&tt.y<2.64&&!dt?Math.max(1.159,mt):mt,bt=it+b(Y,-.087,.104),Gt=ct?tt.y-b(Y,.05,.151):dt?Math.max(fo.gateway.top+.155-.145*(xt/.98)**2,tt.y+b(Y,.036,.104)+.065*Math.sin(8*rt)**4):tt.y+b(Y,-.108,.143),Mt=$(ct?b(Y,.32,.383):!J&&xt>1.19?Math.min(bt,-.03):bt,xt,Gt);T(tt.x,tt.y,tt.z,Mt.x,Mt.y,Mt.z,.0034,.0014),U.push([tt,Mt,Y()<.4&&Mt.y>2.25])}return ht};if(J){const lt=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),ht=Q(lt,$(-.216,1.762,.937),.031),nt=Q(ht,$(-.213,1.32,1.32),.021),ot=Q(nt,$(-.223,1.22,1.87),.013),O=Q(ot,$(-.152,1.31,2.285),.011),tt=Q(ht,$(-.224,1.914,1.56),.022),it=Q(tt,$(-.205,1.745,2.285),.013),rt=Zt(31702363),ct=(wt,qt,Dt)=>{const ut=Q(wt,$(b(rt,-.509,-.431),qt,Dt),.011);for(let St=0;St<8;St++){const zt=St*2.4+rt(),Bt=$(b(rt,-.611,-.376),Math.max(1.089,qt+b(rt,.184,.342)*Math.cos(zt)),Dt+b(rt,.174,.331)*Math.sin(zt)),Lt=wt.clone().lerp(ut,b(rt,.71,1));v0.push([Lt,Q(Lt,Bt,.005)])}};ct(nt,1.41,1.597),ct(ot,1.306,1.911),ct(O,1.772,2.134),ct(it,2.254,2.112),ct(tt,1.858,1.711),ct(tt,2.276,1.473),ct(tt,2.649,1.884),ct(ht,2.115,1.034);const dt=Q(lt,$(-.291,2.11,.753),.023),mt=Q(dt,$(-.32,2.387,1.052),.015),xt=Q(mt,$(-.244,2.566,1.665),.011);ct(mt,2.37,1.085),ct(xt,2.535,1.637),ct(it,2.034,1.927),ct(nt,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const bt=Q(O,$(.064,1.128,2.62),.01,6),Gt=Q(bt,$(.241,1.462,2.435),.008,6);Q(Gt,$(.277,1.124,2.205),.006,7),Q(bt,$(-.021,1.345,2.712),.007,5);let Mt=bt;for(const wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=fo.gateway.top+.08-.145*(wt/.98)**2;Mt=Q(Mt,$(.187+.012*Math.sin(wt*6),wt,qt+.009),.009,3),wt===.745&&Q(Mt,$(.383,.619,2.629),.004,3)}}else{const lt=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),ht=Q(lt,$(-.193,1.536,1.53),.018),nt=Q(ht,$(-.22,1.295,2.231),.013),ot=Q(nt,$(.005,1.16,2.555),.011,8);Q(ot,$(.091,1.167,2.353),.008,5),Q(ot,$(.015,1.576,2.68),.009,6);const O=Q(ot,$(.176,.924,2.516),.007,2),tt=Q(O,$(.197,.705,2.567),.006,3);Q(tt,$(.337,.34,2.65),.005,2),Q(nt,$(-.122,1.77,2.448),.008,6),Q(nt,$(.025,1.181,2.289),.007,6)}const Z=new at;for(let lt=0;lt<L;lt++){const[ht,nt]=U[lt%U.length];Z.lerpVectors(ht,nt,b(et,.195,1));const ot=t0(et,lt%5?1:2).multiplyScalar(b(et,.62,1.28)),[O,tt]=ve(qe,Z.x,Z.z),it=Math.abs(tt)<1.106&&O<.329,rt=it?b(et,.66,1.257):b(et,.45,2.67);Me(h,Z.x,Z.y,Z.z,rt,lt*2.4,b(et,-.39,.39),b(et,.059,it?.105:.128),ot)}for(let lt=0;lt<X;lt++){const[ht,nt,ot]=U[lt%U.length],O=ot&&et()<(J?.67:.48);Z.lerpVectors(ht,nt,b(et,O?.78:.68,1));const tt=O?new me(b(et,.26,.55),b(et,.012,.04),b(et,.17,.38)):t0(et,1).multiplyScalar(b(et,.44,1));Me(g,Z.x,Z.y,Z.z,et()*6,et()*6,et()*6,b(et,.021,O?.043:.05),tt)}},Te=[];for(const D of o.climbers){const L=D.q[0]-D.p[0],X=D.q[1]-D.p[1],J=Math.hypot(L,X);if(J<1)continue;const Y=L/J,et=X/J,[$,U]=xs(...D.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,Z=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const ct=vo.climbers.find(St=>St.id==="np-bougainvillea-3"),[dt,mt]=ct.at,xt=(St,zt,Bt)=>new at(dt+Y*St+D.n[0]*Bt,zt,mt+et*St+D.n[1]*Bt),bt=(St,zt,Bt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,.8*Bt),Gt=Zt(42205),Mt=Zt(42204);let wt=xt(0,ra-.05,.08);const qt=xt(-.04,1.04,.41);bt(wt,qt,.039),wt=qt;const Dt=ct.from,ut=19;for(let St=0;St<=ut;St++){const zt=St/ut,Bt=Dt+zt*(ct.height-Dt-.19),Lt=xt(.102*Math.sin(9*zt),Bt,.425+.028*Math.sin(19*zt));bt(wt,Lt,.037-.027*zt),wt=Lt;for(const Yt of[-1,1]){const le=Ve.smoothstep(Bt,3.69,4.15),ie=Yt<0?.52:.58,je=Ve.lerp(ie,ct.spread*.5-.11,le),$e=b(Gt,-.12,.18),Ke=xt(Yt*b(Gt,.04,je*.57),Bt+$e,.49);bt(Lt,Ke,.012);const ze=Bt>3.7?.63:.23;for(let Oe=0;Oe<7;Oe++){const s0=Math.min(.14+le*.15,ct.height-Bt-.03),d0=xt(Yt*b(Gt,.02,je),Bt+b(Gt,-.21,s0),b(Gt,.49,.8));bt(Ke,d0,.005);const c0=Gt()<ze;for(let f0=0;f0<Math.ceil(14*G);f0++){const w0=f0%4===0?Lt.clone().lerp(Ke,Mt()):Ke.clone().lerp(d0,Mt());Me(h,w0.x,w0.y,w0.z,Mt()*6,f0*2.4,Mt()*6,b(Mt,.082,.152),t0(Mt,1)),c0&&f0%2===0&&(w0.lerp(d0,b(Mt,.72,.97)),Me(g,w0.x,w0.y,w0.z,Mt()*6,f0*2.4,Mt()*6,b(Mt,.041,.069),Co(Mt)))}}}}}const lt=D.shadeHost||Z||$>8&&$<26.1&&Math.abs(U)<2.3||Q||D.hidden||Sh(D.p,D.q)||id(D.p,D.q)==="traced"?Ut():void 0,[ht,nt]=ve(ke,...D.p),ot=Math.hypot(ht+3.384,nt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,tt]=ve(xo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,rt=Math.max(1,Math.floor(J/3.2));for(let ct=0;ct<rt;ct++){if(a()>.8&&D.base===void 0)continue;const dt=(ct+.5)*(J/rt)+(D.base===void 0?b(a,-.6,.6):0),mt=D.base===void 0?b(a,1.4,2.6):J,xt=D.p[0]+Y*(D.stemAt??dt)+D.n[0]*.12,bt=D.p[1]+et*(D.stemAt??dt)+D.n[1]*.12;if(n(xt,bt,.05))continue;const Gt=ot&&ct===0?Ut():void 0,Mt=D.top===2.42&&D.base===1.65&&Math.abs(ve(qe,...D.p)[0]-.16)<.001,wt=h.mats.length,qt=g.mats.length,Dt=Mt?cs([x,h.mats,h.cols,g.mats,g.cols]):void 0,ut=0;T(xt-D.n[0]*.06,ut,bt-D.n[1]*.06,xt-D.n[0]*.04,D.top*.7,bt-D.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const Bt=b(a,-.5,.5);a(),T(xt-D.n[0]*.04,D.top*.45,bt-D.n[1]*.04,xt+Y*Bt-D.n[0]*.03,D.top-b(a,.3,.6),bt+et*Bt-D.n[1]*.03,.018,.01)}const St=Math.round(mt*62*G);for(let zt=0;zt<St;zt++){const Bt=b(a,-.5,.5)*mt,Lt=Math.pow(a(),.7),Yt=D.top+.2-Lt*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Bt*1.4));if(Yt<.25)continue;const le=.08+b(a,0,.3)*(1-Lt*.6)+(Yt>D.top-.25?b(a,-.35,.05):0),ie=b(a,.14,.26),je=a(),$e=Math.round(b(a,14,26)),Ke=Co(a);je<.25&&Ke.setRGB(b(a,.42,.55),b(a,.01,.03),b(a,.08,.14));for(let ze=0;ze<$e+14;ze++){const Oe=b(a,-1,1)*ie,s0=b(a,-1,.6)*ie,d0=b(a,-.4,1)*ie;let c0=D.p[0]+Y*(dt+Bt+Oe)+D.n[0]*(le+d0);const f0=Yt+s0;let w0=D.p[1]+et*(dt+Bt+Oe)+D.n[1]*(le+d0);if(f0<.15||n(c0,w0,-.05)&&f0<2)continue;if(D.copingTop!==void 0&&f0<D.copingTop+.13){const Z0=le+d0-.15,lo=(Math.hypot(Z0,.05)-Z0)/2;c0+=D.n[0]*lo,w0+=D.n[1]*lo}const D0=it&&ve(xo,c0,w0)[0]<1.99?cs([h.mats,h.cols,g.mats,g.cols]):void 0;if(ze<$e){const Z0=Ke.clone().multiplyScalar(b(a,.8,1.15));Me(g,c0,f0,w0,a()*6,a()*6,a()*6,b(a,.045,.07),Z0)}else Me(h,c0,f0,w0,a()*6,a()*6,a()*6,b(a,.08,.12),t0(a,1));D0==null||D0()}}if(Dt){const zt=h.mats.length-wt,Bt=g.mats.length-qt;Dt(),be(Math.sign(ve(qe,...D.p)[1]),zt,Bt)}for(const zt of[1.2,2,2.8]){if(D.base!==void 0||zt>D.top-.15||zt<ut+.3)continue;const Bt=D.p[0]+Y*dt+D.n[0]*.035,Lt=D.p[1]+et*dt+D.n[1]*.035,[Yt,le]=ve(ye,Bt,Lt),ie=Math.abs(Y*ye.ax+et*ye.az)*(mt/2+.2);le>1.5&&le<2.6&&Yt+ie>26.8&&Yt-ie<31.1||m.obox(Bt,Lt,Y,et,mt+.4,.008,zt-.004,zt+.004)}Gt==null||Gt(),I.push({x:xt,z:bt,kind:"cicada"})}if(ot){const ct=Zt(2203),dt=Zt(22033),mt=Math.atan2(D.n[0],D.n[1]),xt=(bt,Gt,Mt,wt=!1)=>{const qt=Nt(bt.map(([ut,St],zt)=>{const[Bt,Lt]=ve(ke,D.p[0]+Y*ut+D.n[0]*.094,D.p[1]+et*ut+D.n[1]*.094);return[Bt,Lt,St,Gt*.79**zt]})),Dt=bt[0][0]>2.5;for(let ut=Mt;ut<bt.length;ut++)for(let St=0;St<4;St++){const zt=qt.getPoint((ut-1+(St+.85)/4)/(bt.length-1)),Bt=(St%2?-1:1)*b(dt,.041,.133),Lt=b(dt,.014,.06),Yt=zt.clone().add(new at(Y*Bt+D.n[0]*Lt,b(dt,-.17,.08),et*Bt+D.n[1]*Lt));T(zt.x,zt.y,zt.z,Yt.x,Yt.y,Yt.z,.005,.0018,z);for(let le=0;le<Math.round(17*G);le++){const{x:ie,y:je,z:$e}=zt.clone().lerp(Yt,ct());wt&&le%5===0&&Me(g,ie,je,$e,ct()*6,ct()*6,ct()*6,.051,Co(ct));const Ke=le%3?2.68:.42;Me(h,ie,je,$e,Ke+b(ct,-.24,.24),mt+b(ct,-.42,.42),b(ct,-1.18,1.18),b(ct,.094,Dt?.188:.158),t0(ct,1).multiplyScalar(b(ct,.21,Dt?.57:.76)))}}};xt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),xt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),xt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),xt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),xt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),xt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),xt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),xt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),xt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),xt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),xt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),xt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),Z)for(const ct of[1,-1]){const dt=ct<0,mt=dt?"np-bougainvillea-1":"np-bougainvillea-2",xt=vo.climbers.find(zt=>zt.id===mt),[bt,Gt]=xt.at,Mt=Zt(xn(mt)),wt=Zt(xn(mt+"-leaves")),qt=(zt,Bt,Lt)=>new at(bt+Y*ct*zt+D.n[0]*Lt,Bt,Gt+et*ct*zt+D.n[1]*Lt),Dt=(zt,Bt,Lt)=>T(zt.x,zt.y,zt.z,Bt.x,Bt.y,Bt.z,Lt,.78*Lt);let ut=qt(0,Io-.04,.108);const St=22;for(let zt=0;zt<St;zt++){const Bt=.58+(xt.height-.72)*zt/(St-1);if(Bt<Io+.32)continue;const Lt=Bt>2.67&&Bt<3.98,Yt=Lt?(dt?.024:-.114)+.018*Math.sin(zt*1.44):.095+.05*Math.sin(zt*.81),le=qt(Yt,Bt,.12+.02*Math.cos(zt));if(Dt(ut,le,.038-.025*zt/St),ut=le,Lt){Te.push({joint:le,side:ct,node:qt});continue}const ie=Bt>3.98,je=ie?dt?.98:.85:.52,$e=qt(b(Mt,.08,je*.67),Bt+.05,ie?.35:.28);Dt(le,$e,.011);const Ke=Bt>(dt?3.9:3.1)||Bt>1.7&&Mt()<.19;for(let ze=0;ze<(ie?28:14);ze++){const Oe=qt(b(Mt,.03,je),Bt+b(Mt,-.17,ie?.23:.14),ie?b(Mt,.46,.82):b(Mt,.32,.67));Dt($e,Oe,.004);for(let s0=0;s0<Math.ceil(10*G);s0++){const d0=$e.clone().lerp(Oe,wt());if(Me(h,d0.x,d0.y,d0.z,wt()*6,wt()*6,wt()*6,b(wt,.075,.124),t0(wt,1)),Ke&&s0%2===0){const c0=$e.clone().lerp(Oe,b(wt,.72,1));Me(g,c0.x,c0.y,c0.z,wt()*6,wt()*6,wt()*6,b(wt,.044,.061),Co(wt))}}}}}}const Ie=(D,L,X,J,Y)=>{const et=D===-168.46&&L===11.7&&!gc(D,L);if(!et&&n(D,L,.3))return;const $=Zt(Math.round(D*1009+L*1709)),U=Zt(Math.round(L*1777+D*379)),Q=new at(D+b($,-.14,.14),X*.49,L+b($,-.14,.14)),Z=D===-193.2&&L===20.6?Io-.04:et?-.02:0;T(D,Z,L,Q.x,Q.y,Q.z,.16,.11);const lt=Y?6:5;for(let ht=0;ht<=lt;ht++){const nt=ht*2*Math.PI/lt+b($,-.25,.25),ot=ht===lt?0:J*b($,.36,.52),O=new at(D+Math.cos(nt)*ot,X*(ht===lt?.87:b($,.65,.78)),L+Math.sin(nt)*ot);et&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const it=nt+tt*2.4,rt=J*b($,.11,.27),ct=O.clone().add(new at(rt*Math.cos(it),J*b($,-.025,.21),rt*Math.sin(it)));T(O.x,O.y,O.z,ct.x,ct.y,ct.z,.034,.012);const dt=J*b($,.14,.21);q(ct.x,ct.y,ct.z,dt*(et?.68:.82),et?.71:.84);for(let mt=0;mt<18;mt++){const xt=mt*2.4+it,bt=(mt+.5)/9-1,Gt=Math.sqrt(1-bt*bt),Mt=new at(Math.cos(xt)*Gt,bt*.84,Math.sin(xt)*Gt).multiplyScalar(dt),wt=ct.clone().addScaledVector(Mt,.53),qt=ct.clone().add(Mt);et&&(qt.y-=.19*Gt*Gt),T(ct.x,ct.y,ct.z,qt.x,qt.y,qt.z,.011,.004);for(let Dt=0;Dt<Math.ceil(6+6*G);Dt++){const ut=qt.clone().lerp(wt,U()*.42);Me(h,ut.x,ut.y,ut.z,b(U,.55,2.25),Math.PI/2-xt+b(U,-1.35,1.35),b(U,-.75,.75),b(U,.1,.18),et?t0(U,2).multiplyScalar(1.28):t0(U,tt%3===0?2:0))}}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},_e=(D,L,X,J,Y)=>{const et=Zt(Math.round(D*1009+L*1709)),$=Zt(Math.round(L*1777+D*379)),U=(ot,O,tt,it)=>T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it,z),Q=new at(D,0,L),Z=new at(D+Y[0],X*.4,L+Y[1]),lt=Q.clone().lerp(Z,.5).add(new at(-Y[0]*.12,0,-Y[1]*.12));U(Q,lt,.17,.145),U(lt,Z,.145,.125);const ht=(ot,O,tt,it,rt)=>{const ct=t0($,rt?0:2).multiplyScalar(1.4);Me(w,ot.x,ot.y,ot.z,tt,O,b($,-.45,.45),it*b($,.85,1.25),ct)},nt=7;for(let ot=0;ot<nt;ot++){const O=ot===nt-1,tt=ot*2*Math.PI/(nt-1)+b(et,-.25,.25),it=(dt,mt,xt=tt)=>new at(Z.x+Math.cos(xt)*dt*J,mt*X,Z.z+Math.sin(xt)*dt*J),rt=it(O?.05:.2,b(et,.56,.61)),ct=it(O?.1:b(et,.42,.5),b(et,.72,.8));U(Z,rt,.082,.056),U(rt,ct,.056,.032);for(let dt=0;dt<7;dt++){const mt=tt+(O?dt*.9:(dt-3)*.23)+b(et,-.1,.1),xt=O?b(et,.12,.4):dt%2?b(et,.52,.72):b(et,.74,.93),bt=it(xt,.97-.4*xt*xt+b(et,-.07,.06),mt),Gt=rt.clone().lerp(ct,b(et,.45,1)),Mt=Gt.clone().lerp(bt,.55).add(new at(0,.05*X,0));U(Gt,Mt,.024,.015),U(Mt,bt,.015,.006);const wt=Math.ceil(10+8*G);for(let qt=0;qt<wt;qt++){const Dt=Math.sqrt((qt+.5)/wt),ut=Dt<.5?Gt.clone().lerp(Mt,Dt*2):Mt.clone().lerp(bt,Dt*2-1);ht(ut,-Math.PI/2-mt+b($,-1.5,1.5)*(1.25-.6*Dt),b($,-.55,.3)-.4*Dt,1.55,qt%3===0)}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},Ge=(D,L,X)=>{const J=D+b(a,-.4,.4),Y=L+b(a,-.4,.4);T(D,0,L,J,X,Y,.26,.2,P),T(J,X-.6,Y,J,X+.15,Y,.3,.34,P);const et=26;for(let $=0;$<et;$++){const U=$%3===0,Q=U?b(a,.35,.75):b(a,-.45,.1),Z=$*2.399+a()*.25;Me(i,J,X+(U?.12:0),Y,Q,Z,b(a,-.15,.15),(U?.75:1)*b(a,.9,1.15),t0(a,2))}j.push({x:D,z:L,r:.35})},Ee=(D,L,X)=>{T(D,0,L,D,X*.3,L,.12,.1);const J=new No(.06,.5,X-.7,10,6),Y=J.getAttribute("position");for(let $=0;$<Y.count;$++){const U=Y.getY($)/(X-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Z=Math.atan2(Y.getZ($),Y.getX($)),lt=Q*(.9+.15*Math.sin(Z*5+U*9));Y.setXYZ($,Math.cos(Z)*lt,Y.getY($),Math.sin(Z)*lt)}J.computeVertexNormals(),J.translate(D,.7+(X-.7)/2,L),v.push(J);const et=Math.round(1700*G);for(let $=0;$<et;$++){const U=a(),Q=.6+U*(X-.6),Z=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;Me(c,D+Math.cos(lt)*Z,Q,L+Math.sin(lt)*Z,b(a,-1.2,0),lt+Math.PI/2,b(a,-.5,.5),b(a,.13,.18),t0(a,1))}},[Ce,Ze]=pt(ke,-2.93,-.24);if(!n(Ce,Ze,.3)){const D=Zt(22031),L=Z=>{const lt=Nt(Z),ht=z[z.length-1],{radialSegments:nt,tubularSegments:ot}=ht.parameters,O=ht.getAttribute("position"),tt=O.count-nt-1,it=new go,rt=[];for(let ct=1;ct<nt-1;ct++)rt.push(0,ct+1,ct);return it.setFromPoints(Array.from({length:nt},(ct,dt)=>new at().fromBufferAttribute(O,tt+dt))),it.setIndex(rt),it.computeVertexNormals(),z.push(it),{limb:lt,steps:ot,tube:ht}},{tube:X}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=X.getAttribute("position"),Y=X.getAttribute("normal"),et=X.getAttribute("uv");for(let Z=0;Z<J.count;Z++){const lt=J.getY(Z),ht=Y.getX(Z),nt=Y.getZ(Z),ot=ht*ke.cx+nt*ke.cz,O=ht*ke.ax+nt*ke.az;if(et.setXY(Z,-2+.112*O,.112*ot),lt<=.01||lt>=1.95)continue;const tt=(ct,dt)=>1-Ve.smoothstep(Math.abs(lt-ct),0,dt),it=.025*tt(.68,.66)-.017*tt(1.42,.49),rt=.021*tt(.11,.21)+.009*tt(.79,.17)+(.009+.021*Math.max(0,O+.35*ot))*tt(1.26,.24)+.012*tt(1.8,.15);J.setXYZ(Z,J.getX(Z)+ht*rt+ke.cx*it,lt,J.getZ(Z)+nt*rt+ke.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Zt(22034),U=new at,Q=(Z,lt,ht)=>{const{limb:nt,steps:ot}=L([Z,lt,ht]),O=[];for(let it=0;it<11;it++){const rt=nt.getPointAt(1-Math.floor((10-it)/2)/ot),ct=it*2.4+D(),dt=b(D,.083,.235),mt=rt.clone().add(new at(dt*Math.sin(ct),b(D,-.08,.2),dt*Math.cos(ct)));T(rt.x,rt.y,rt.z,mt.x,mt.y,mt.z,.009,.003,z),O.push([rt,mt])}const tt=Math.round(162*G)+Math.round(59*G);for(let it=0;it<tt;it++){const[rt,ct]=O[it%O.length];U.lerpVectors(rt,ct,b($,.56,1));const dt=Math.atan2(ct.x-rt.x,ct.z-rt.z)+2.4*Math.floor(it/O.length),mt=Ve.smoothstep(U.y,2.58,3.32),xt=t0($,1).multiplyScalar(b($,.24,.55)+.19*mt);xt.r*=1.1,xt.b*=1.94,Me(h,U.x,U.y,U.z,b($,.9,2.67),dt,b($,-.72,.72),b($,.13,.222),xt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Ie(-149.3,37,4.6,2.6,!0),Ie(-147.2,42.8,4.2,2.4,!0),Ie(-168.46,11.7,6,3.4,!1),Ie(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,J=($,U,Q)=>new at(-175.35+$*Math.cos(X)+Q*Math.sin(X),ra+U,7-$*Math.sin(X)+Q*Math.cos(X)),Y=($,U=!1)=>{const Q=$.map(([xt,bt,Gt])=>J(xt,bt,Gt)),Z=Q.length-1,lt=24,ht=[],nt=[],ot=new at,O=new at(0,1,0),tt=(xt,bt,Gt,Mt,wt=!1)=>{const qt=new at(1,0,0).cross(bt).normalize(),Dt=bt.clone().cross(qt),ut=ht.length;for(let St=0;St<lt;St++){const zt=2*Math.PI*St/lt,Bt=zt+.24*Mt+.09*Math.sin(3*Mt);ot.copy(Dt).multiplyScalar(Math.cos(zt)).addScaledVector(qt,Math.sin(zt));const Lt=Math.pow(.5+.5*Math.cos(7*Bt+Math.sin(3*zt)),4),Yt=Math.hypot(2.65*Math.sin(.5*(zt-1.25-.42*Math.sin(Mt))),4.3*(Mt-Z*.62)),le=.16*(1-Ve.smoothstep(Yt,.05,.59)),ie=.037*Math.sin(3*Bt)+.023*Math.sin(5*Bt+.8),je=U?(1-Ve.smoothstep(Mt,.12,.97))*(.14+.105*Math.cos(5*Bt)):0,$e=U?0:Ve.smoothstep(Mt,Z-.95,Z-.1)*(1-Ve.smoothstep(Mt,Z+.22,Z+.75))*(.36+.115*Math.sin(4*zt+Q[Z].x)+.08*Math.cos(7*Bt))*Math.max(0,1+Math.min(0,ot.z)*3),Ke=Gt*((wt?1:.935+ie-.128*Lt-le)+je+$e);if(ht.push(xt.clone().addScaledVector(ot,Ke)),!ut)continue;const ze=ut+St,Oe=ut+(St+1)%lt;nt.push(ze-lt,ze,Oe,ze-lt,Oe,Oe-lt)}};for(let xt=0;xt<=Z*6;xt++){const bt=xt/6,Gt=Math.min(Z-1,Math.floor(bt)),Mt=Q[Gt].clone().lerp(Q[Gt+1],bt-Gt),wt=Q[Gt+1].clone().sub(Q[Gt]).normalize();xt===Z*6?wt.copy(O):Gt>0&&xt%6===0&&wt.add(Q[Gt].clone().sub(Q[Gt-1]).normalize()).normalize();const qt=Ve.lerp($[Gt][3],$[Gt+1][3],bt-Gt);tt(Mt,wt,qt,bt)}const it=Q[Z],rt=$[Z][3],ct=(xt,bt)=>tt(it.clone().addScaledVector(O,xt*rt),O,bt*rt,Z+xt,!0);U?(ct(.45,.835),ct(.86,.49)):(ct(.38,.9),ct(.7,.71),ct(.77,.59),ct(.69,.49));const dt=new go().setFromPoints(ht);dt.setIndex(nt),dt.computeVertexNormals(),x.push(dt);const mt=(xt,bt)=>{const Gt=new go().setFromPoints(xt),Mt=[];for(let wt=1;wt<lt-1;wt++)Mt.push(0,bt?wt:wt+1,bt?wt+1:wt);return Gt.setIndex(Mt),Gt.computeVertexNormals(),Gt};if(x.push(mt(ht.slice(0,lt),!0)),(U?x:Rt).push(mt(ht.slice(-lt),!1)),!U&&rt>.12){const xt=it.x<-175.35,bt=new at(xt?-.62:.37,xt?.04:.21,1).normalize(),Gt=it.clone().lerp(Q[Z-1],xt?.28:.13),Mt=Gt.clone().addScaledVector(bt,1.59*rt),wt=Mt.clone().addScaledVector(bt,.13*rt);T(Gt.x,Gt.y,Gt.z,Mt.x,Mt.y,Mt.z,.86*rt,.61*rt),T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,.61*rt,.44*rt);const qt=new Ol(.53*rt,14);qt.applyQuaternion(new Ds().setFromUnitVectors(new at(0,0,1),bt));const Dt=Mt.clone().addScaledVector(bt,.09*rt);Rt.push(qt.translate(Dt.x,Dt.y,Dt.z))}};Y([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Y([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Y([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Y([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Y([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const et=Zt(122205);for(const[$,U,Q,Z]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J($,U,Q);for(let ht=0;ht<16;ht++){const nt=ht*2.4;Me(h,lt.x+Z*.68*Math.cos(nt),lt.y+Z*.68,lt.z+Z*.68*Math.sin(nt),b(et,.2,1.4),nt,0,b(et,.07,.14),t0(et,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}Ie(-158.37,62.56,4,2.2,!0),Ie(-139,47,5,3,!1),Ie(-166.5,79.7,4.2,2.4,!0);const Le=Ut();Ge(-188.4,75.6,9),Le();for(const[D,L,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]])Ge(D,L,X);const He=Ut();Ge(-190,12,10),Ee(-187.5,22,9),Ee(-187,18,8.5),He(),Ie(-193.2,20.6,5.7,3.6,!1);for(const[D,L,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ee(D,L,X);const Pt=(D,L,X)=>{for(let Y=0;Y<34;Y++){const et=Y/34,$=.15+et*1.15,U=new me(b(a,.1,.14),b(a,.2,.25),b(a,.15,.19));Me(f,D,.04,L,-$,Y*2.399+a()*.2,0,X*(1.05-et*.45)*b(a,.9,1.1),U)}j.push({x:D,z:L,r:.35*X+.2})},ee=new go;{const D=[],L=[],X=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Y=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const et of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],Z=et<0?U===4||U===8:U===6||U===9;for(const lt of Z?[-1,1]:[0]){const ht=D.length/3;for(const nt of[0,.48,1]){const ot=et*nt,O=ot*Y[U],tt=Q*(1-Q),it=Q+tt*nt*.18+lt*nt*nt*.014,rt=.39*Q*Q*Q+tt*(.23*nt*nt+.07*ot*Math.sin(19*Q))+.014*lt*nt*nt+.007*(1-nt)*Q;D.push(O,it,rt),L.push(2.5+.5*ot,Q)}if($>=0&&lt!==1)for(let nt=0;nt<2;nt++){const ot=$+nt,O=ht+nt;et>0?X.push(ot,ot+1,O,O,ot+1,O+1):X.push(ot,O,ot+1,O,O+1,ot+1)}$=ht}}}ee.setAttribute("position",new P0(D,3)),ee.setAttribute("uv",new P0(L,2)),ee.setIndex(X),ee.computeVertexNormals(),ee.computeBoundingSphere(),ee.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const Pe=new so(ee,t.leaves),ge=[],fe=(D,L,X=1,J=!1)=>{J&&ge.push([D,L]);for(let Y=0;Y<12;Y++){const et=a()*6.3,$=b(a,.1,.6);if(J){const U=b(a,-.3,.3),Q=b(a,.5,.75)*X,Z=t0(a,0),lt=Y/11,ht=.29*$+.42*lt,nt=(.73-.45*lt+.19*U)*X*(D===-178.87?1:.77),ot=Math.sin(ht)*nt,O=D+Math.sin(et)*ot,tt=Math.cos(ht)*nt,it=L+Math.cos(et)*ot;if(T(D,0,L,O,tt,it,.012*X,.005*X),Me(f,D,.01,L,ht+.11,et,0,nt*.75,Z.clone().lerp(new me(.18,.13,.045),lt).multiplyScalar(.68)),Y===7||Y===10)continue;Xo.set(ht+.65*lt*lt,et+1.5*U,U,"YXZ"),Q0.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new me(.37,.43,.23).lerp(new me(.51,.45,.16),lt);Pe.add(J0.compose(jo.set(O,tt,it),ns.setFromEuler(Xo),Q0),Z.lerp(rt,.81).multiplyScalar(.87+U));continue}T(D,0,L,D+Math.sin(et)*Math.sin($)*.5*X,Math.cos($)*.5*X,L+Math.cos(et)*Math.sin($)*.5*X,.012*X,.01*X),Me(f,D+Math.sin(et)*Math.sin($)*.5*X,Math.cos($)*.5*X,L+Math.cos(et)*Math.sin($)*.5*X,-$-.2,et,b(a,-.3,.3),b(a,.5,.75)*X,t0(a,0))}for(let Y=0;Y<4;Y++){const et=D+b(a,-.25,.25),$=b(a,.85,1.1)*X,U=L+b(a,-.25,.25);T(D,0,L,et,$,U,.009*X,.005*X),Me(p,et,$,U,0,a()*6,1.4,.06,new me(.8,.28,.03))}j.push({x:D,z:L,r:.4})},ue=Ut();Ge(-169.9,11.6,5.4),ue();const Qe=Ut();Ge(-169.7,28.4,4.3),Qe(),fe(-178.87,26.5,2.4,!0),fe(-178.15,26.19,2.1,!0);const m0=Ut();fe(-172.2,28.4),m0(),Pt(-178,28.1,.75);const u0=Ut();Pt(-183.1,12.5,.9),u0(),Pt(-169.4,12.2,.7);const R0=(D,L)=>.75*Math.max(0,Math.abs(D)-.27)+.625*Math.max(0,L-1.28),n0=(D,L,X,J,Y,et,$=0,U=0,Q=!1)=>{const Z=Math.hypot(X-D,J-L),lt=(X-D)/Z,ht=(J-L)/Z,nt=new as(Z-$,Y-.08,et-.1,1,Q?2:1,Q?3:1);if(Q){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++){const it=Math.abs(O.getZ(tt));O.getY(tt)===0&&O.setY(tt,.6),it<.3&&O.setZ(tt,Math.sign(O.getZ(tt))*.27),O.getX(tt)<0&&O.setX(tt,-Z/2+R0(O.getZ(tt),O.getY(tt)+(Y-.08)/2))}nt.computeVertexNormals()}if(U>0){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++)O.getX(tt)<0&&O.setX(tt,O.getX(tt)+U)}nt.rotateY(-Math.atan2(ht,lt)),nt.translate((D+X-$*lt)/2,(Y-.08)/2,(L+J-$*ht)/2),v.push(nt);const ot=Math.round(Z*et*260*G);for(let O=0;O<ot;O++){const tt=b(a,0,Z-$),it=a();let rt=b(a,-.5,.5)*et,ct=b(a,.05,Y);it<.4?ct=Y+b(a,-.04,.02):rt=(it<.7?-.5:.5)*et+b(a,-.03,.03);let dt=tt;Q&&tt<.45&&(dt=.115+tt*(.45-.115)/.45,ct=Math.min(ct,Y-.083),rt=Ve.clamp(rt,-.347,.347));const mt=tt<U?cs([c.mats,c.cols]):void 0;Me(c,D+lt*dt-ht*rt,ct,L+ht*dt+lt*rt,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.07*b(a,.8,1.2),t0(a,1)),mt==null||mt()}for(let O=.3;O<Z-$;O+=.6)j.push({x:D+lt*O,z:L+ht*O,r:et*.5+.05})};for(const[D,L,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?Ut(!0):void 0,Y=D===3.1?4.75-D:0;n0(...pt(g0,D,1.23),...pt(g0,L,1.23),X,.59,0,Y);for(let et=D+.28;et<L;et+=.47){const[$,U]=pt(g0,et,1.11),Q=et<D+Y?Ut(!0):void 0;W($,X-.1,U,.24,95,0,h,.072,{col:()=>new me(.36,.45,.84),frac:.24,sc:p,size:.043}),Q==null||Q()}J==null||J()}{const D=Zt(22862540),L=new as(2,2,2,27,9,6).toNonIndexed(),X=L.getAttribute("position");for(let mt=0;mt<X.count;mt++){const xt=X.getX(mt),bt=X.getY(mt),Gt=X.getZ(mt),Mt=Ve.smoothstep(bt,.35,1),wt=1-Ve.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+wt*(.093*Gt*Gt+.06*Mt),Dt=Ve.smoothstep(qt,2.02,3.1),ut=1.29-.15*wt+.044*Math.sin(qt*5+Gt)+.024*Math.cos(13*qt-Gt)-.047*Gt*Gt,St=Ve.lerp(ut,1.46,Dt),zt=bt===-1?-.01:.24+(St-.24)*(.5+.5*bt),Bt=Ve.clamp(.235+.2*qt,.425,.835),Lt=1-Ve.smoothstep(zt-Bt,.03,.35),Yt=1.284+Gt*(.235-.042*Mt-.046*wt)+.013*Math.sin(9*qt+bt),le=Ve.lerp(Yt,1.23+.245*Gt,Dt),ie=Ve.lerp(le,.984+.009*Math.sin(13*qt),Lt*Math.max(0,-Gt)),[je,$e]=pt(g0,qt,ie);X.setXYZ(mt,je,zt,$e)}L.computeVertexNormals(),v.push(L);const J=new at,Y=new at,et=new at,$=new at,U=new at,Q=new at,Z=new at,lt=new Y0,ht=new at,nt=new at,ot=Zt(25402286),O=Zt(22862541),tt=new Is(J,Y,et);for(let mt=0;mt<X.count;mt+=3){J.fromBufferAttribute(X,mt),Y.fromBufferAttribute(X,mt+1),et.fromBufferAttribute(X,mt+2),tt.getNormal($);const xt=-$.x*g0.cx-$.z*g0.cz,bt=-$.x*g0.ax-$.z*g0.az,Gt=Math.max(.08,xt,bt*1.52,$.y*.55),Mt=Math.floor(685*Math.sqrt(G)*tt.getArea()*Gt+D());for(let wt=0;wt<Mt;wt++){Z.lerpVectors(J,Y,D()).lerp(et,1-Math.sqrt(D()));const[qt,Dt]=ve(g0,Z.x,Z.z);if(Z.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ot()*Math.PI);const ut=Ve.smoothstep(Z.y,.58,1.37),St=Ve.smoothstep(qt,2.16,3.1),zt=Ve.smoothstep(qt,.31,2.95)*(.36+.64*ut),Bt=t0(ot,ot()<.26+.55*zt?2:1).multiplyScalar((b(ot,.86,1.51)+.28*ut)*(1+.19*zt));Bt.r*=1+.28*ut+.21*zt,Bt.b*=1-.14*ut-.17*zt;for(const Lt of[-1,1]){U.copy(Q).multiplyScalar(Lt).addScaledVector($,b(ot,.27,.83)),U.y+=b(ot,-.21,.16)+.25*ut,U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,b(ot,-.62,.62)),lt.makeBasis(ht,U,nt.crossVectors(ht,U));const Yt=.89*(Dt-.921);lt.scale(nt.setScalar(Math.min(Yt,b(ot,.049-.01*St,.09-.025*St)))).setPosition(Z),c.add(lt,Bt.clone().multiplyScalar(b(ot,.79,1.18)))}if(Z.y>1.01&&Dt<1.26&&O()<.031){const Lt=new me(.35,.48,.91).multiplyScalar(b(O,.81,1.13));for(let Yt=0;Yt<4;Yt++)Me(p,Z.x,Z.y,Z.z,O()*6,Yt*2.4,O()*6,b(O,.024,.043),Lt)}}}const it=new as(2,2,2,20,9,5).toNonIndexed(),rt=it.getAttribute("position");for(let mt=0;mt<rt.count;mt++){const xt=rt.getX(mt),bt=rt.getY(mt),Gt=rt.getZ(mt),Mt=4.033+.941*xt,wt=Ve.smoothstep(Mt,3.1,3.44),qt=Ve.smoothstep(Mt,3.77,4.38),Dt=qt*Math.sin(Math.PI*Ve.clamp((Mt-3.77)/1.31,0,1)),ut=Gt*Gt*Ve.smoothstep(bt,.48,1),zt=.588+(1.46+wt*(.029+.019*Math.sin(Mt*9+Gt)-.043*ut)+Dt*(.21-.109*ut+.016*Math.cos(21*Mt))-.588)*(.5+.5*bt),Bt=Ve.smoothstep(zt,.845,1.22),Yt=1.23+(.245+wt*(.009*Math.sin(Mt*11+bt)-.046*ut)+Dt*(.02-.08*bt*bt))*Gt+wt*(.042-.018*qt)*(1-Bt),[le,ie]=pt(g0,Mt,Yt);rt.setXYZ(mt,le,zt,ie)}it.computeVertexNormals(),v.push(it);const ct=Zt(22862544),dt=Zt(22862555);for(let mt=0;mt<rt.count;mt+=3){tt.setFromAttributeAndIndices(rt,mt,mt+1,mt+2),tt.getNormal($);const xt=-$.x*g0.cx-$.z*g0.cz,bt=Math.max(0,xt,$.y*.36),Gt=Math.floor(1990*Math.sqrt(G)*tt.getArea()*bt+ct());for(let Mt=0;Mt<Gt;Mt++){Z.lerpVectors(J,Y,ct()).lerp(et,1-Math.sqrt(ct()));const[wt,qt]=ve(g0,Z.x,Z.z);if(Z.y<.865)continue;const Dt=Ve.smoothstep(wt,3.82,4.49),ut=b(ct,.042,.067)+Dt*b(ct,.009,.032),St=Math.min(ut,.88*(5.02-wt),.88*(qt-.922));if(St<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ct()*6.28),U.copy(Q).addScaledVector($,b(ct,.36,1.12)),U.y+=b(ct,-.17,.56),U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,b(ct,-.58,.58)),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St)).setPosition(Z);const zt=Ve.smoothstep(Z.y,.86,1.45),Bt=Ve.smoothstep(wt+.055*Math.sin(18*Z.y),4.13,4.97),Lt=t0(ct,ct()<.81-.19*Dt?2:0);Lt.r*=1.31+.19*zt-.09*Dt,Lt.b*=.78-.09*zt+.12*Dt,Lt.multiplyScalar((b(ct,.94,1.82)+zt*.42)*(.8+.2*zt)*(1-.35*Bt)),c.add(lt,Lt),xt>.55&&dt()<Dt*(.13+.32*Bt)*zt&&(U.applyAxisAngle($,b(dt,1.45,3.17)),ht.crossVectors(U,$).normalize(),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St*b(dt,.72,.98))).setPosition(Z),c.add(lt,Lt.multiplyScalar(b(dt,1.15,1.45))))}}}const C0=D=>.091+.51*Ve.smoothstep(D,2.02,4.04),_0=Zt(31702363),B0=[],A0=new so(new go,t.leaves),I0=new so(A0.geo,t.leaves),Oo=(D,L,X,J,Y)=>{const et=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),$=Ve.smoothstep(.54*X-.46*et,.31,.91),U=J?new me(.083,.117,.068):new me(.068,.093,.045);if(L?U.lerp(J?new me(.222,.272,.108):new me(.184,.213,.076),.49+.34*X+.15*et):(U.lerp(J?new me(.135,.147,.071):new me(.099,.102,.048),$),X<.17&&U.multiplyScalar(.66)),Y!==void 0){const Q=Ve.smoothstep(Y,.012,.059),Z=(L?.79:.51)+(L?.38:.71)*Q;U.r*=Z*(.88+.12*Q),U.g*=Z,U.b*=Z*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*X+.15*et)},Go=D=>Ve.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),j0=Zt(317016),y0=Zt(316716),q0=Zt(317018),Ls=new so(A0.geo,t.leaves),Ho=(D,L,X,J,Y=1)=>{const et=(ht,nt,ot,O)=>{T(ht.x,ht.y,ht.z,nt.x,nt.y,nt.z,ot,O,z);const tt=z[z.length-1].getAttribute("uv");for(let it=0;it<tt.count;it++)tt.setX(it,tt.getX(it)+2)},$=new at(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,b(J,-1.42,1.42)),U=D.clone().addScaledVector($,Y*b(J,.023,.057)).addScaledVector(L,Y*b(J,.026,.043)),Q=Y*b(j0,.48,1.06),Z=D.clone().lerp(U,b(j0,.29,.73)).addScaledVector(L,Y*b(j0,-.007,.012));et(D,Z,.0048*Q,.0037*Q),et(Z,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const ht of[lt,-lt]){const nt=$.clone().applyAxisAngle(L,ht*b(J,.25,1.2)),ot=U.clone().addScaledVector(nt,Y*b(J,.022,.052)).addScaledVector(L,Y*b(J,.001,.014)),O=ht===lt?U:Z.clone().lerp(U,b(j0,0,1));et(O,ot,.00275*Q,.0011*Q);const tt=nt.applyAxisAngle(L,ht*b(J,-.68,.92)).addScaledVector(L,b(J,.18,.66)).normalize(),it=new at().crossVectors(tt,L).normalize().applyAxisAngle(tt,b(J,-.61,.61)),rt=Y*b(J,.032,.064);if(J0.makeBasis(it,tt,it.clone().cross(tt)).scale(Q0.set(rt*b(J,.78,1.19),rt,rt)).setPosition(ot),I0.add(J0,Oo(ot,J()<.31,J(),X)),j0()<.74){const ct=O.clone().lerp(ot,b(j0,.14,.74)),dt=tt.clone().applyAxisAngle(L,ht*b(j0,.92,2.46)),mt=ct.clone().addScaledVector(dt,Y*b(j0,.004,.016));et(ct,mt,.00155*Q,84e-5*Q),it.crossVectors(dt,L).normalize().applyAxisAngle(dt,b(j0,-1,1));const xt=Y*b(j0,.026,.056);J0.makeBasis(it,dt,it.clone().cross(dt)).scale(Q0.set(xt*b(j0,.79,1.35),xt,xt)).setPosition(mt),I0.add(J0,Oo(mt,j0()<.23,j0(),X).multiplyScalar(.83))}}};{const D=A0.geo,L=[0,0,0],X=[-.008,.361,.061],J=[.009,.696,.013],Y=[.023,1,-.174],et=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],Y],$=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],Y],U=[],Q=[],Z=[];for(const Mt of[et,$]){const wt=U.length/3;for(const ut of[...Mt,X,J]){const St=ut===L||ut===X||ut===J||ut===Y;U.push(...ut),Q.push(St?2.5:Mt===et?2:3,ut[1])}const qt=wt+Mt.length;for(const[ut,St,zt]of[[qt,wt,wt+3],[qt,wt+3,wt+7],[qt,wt+7,qt+1],[qt+1,wt+7,wt+10]])Mt===et?B0.push(ut,zt,St):B0.push(ut,St,zt);const Dt=(ut,St,zt)=>{Mt===et?Z.push(ut,zt,St):Z.push(ut,St,zt)};for(let ut=wt;ut<qt-1;ut++){const St=Mt[ut-wt][1]<.5;Dt(St?qt:qt+1,ut,ut+1),St&&Mt[ut-wt+1][1]>=.5&&Dt(qt,ut+1,qt+1)}}D.setAttribute("position",new P0(U,3)),D.setAttribute("uv",new P0(Q,2)),D.setIndex(Z),D.computeVertexNormals();const lt=Ut();n0(...pt(qe,-.3,-1.6),...pt(qe,-3.7,-1.6),.74,.68),lt();const[ht,nt]=pt(qe,-.44,-1.79);j.push({x:ht,z:nt,r:.31});const ot=c.mats.length;n0(...pt(qe,-.3,1.6),...pt(qe,-3.7,1.6),1.1,.68),(Bl=v.pop())==null||Bl.dispose();const O=new as(2,2,2,32,7,8).toNonIndexed(),tt=O.getAttribute("position");for(let Mt=0;Mt<tt.count;Mt++){const wt=tt.getX(Mt),qt=tt.getY(Mt),Dt=tt.getZ(Mt),ut=.5+.5*qt,St=Ve.smoothstep(wt,.76,1),Bt=(.292+.08*Ve.smoothstep(ut,.03,.21)+.021*Math.sin(31*wt+7*Dt-6*qt)*Math.cos(15*qt+9*Dt))*(1-.19*ut**7),Lt=(.375-.156*Ve.smoothstep(ut,.07,.27))*(1-wt)/2+1.8*(1+wt)+St*Bt*Math.sqrt(Math.max(0,1-Dt*Dt)),Yt=1.84-.047*Lt-.074*Dt*Dt+.042*Math.sin(5*Lt+Dt)-.038*St,le=.572+.043*Math.cos(6*Lt+2*Dt)+.066*St+.02*Math.sin(17*Lt+3*Dt),ie=Ve.lerp(le,Yt,ut),[je,$e]=pt(qe,-Lt,1.775+C0(Lt)-Dt*Bt+.008*Math.sin(11*Lt+qt));tt.setXYZ(Mt,je,ie,$e)}O.computeVertexNormals(),v.push(O);const it=new Is,rt=new at,ct=new at,dt=new at,mt=new at,xt=new at(0,1,0),bt=Zt(3170024);let Gt=ot;for(let Mt=0;Mt<tt.count;Mt+=3){if(it.a.fromBufferAttribute(tt,Mt),it.b.fromBufferAttribute(tt,Mt+1),it.c.fromBufferAttribute(tt,Mt+2),it.getNormal(rt),rt.y<-.6)continue;const wt=-(rt.x*qe.cx+rt.z*qe.cz),qt=-(rt.x*qe.ax+rt.z*qe.az),Dt=Math.max(.28,wt,qt,rt.y*.73),ut=Math.floor(1080*Math.sqrt(G)*Dt*it.getArea()+_0());for(let St=0;St<ut;St++){if(ct.lerpVectors(it.a,it.b,_0()).lerp(it.c,1-Math.sqrt(_0())),ct.y<.542)continue;const[zt,Bt]=ve(qe,ct.x,ct.z),Lt=Bt-C0(-zt);if(zt>-.32)continue;const Yt=Math.sin(12*zt+7*Lt-9*ct.y)*Math.cos(14*ct.y+7*zt)+.46*Math.sin(25*zt+18*Lt+13*ct.y),le=_0()<.145+.095*Yt;mt.copy(Math.abs(rt.y)>.95?new at(1,0,0):xt).cross(rt).normalize().applyAxisAngle(rt,Yt*2.1+b(_0,-1.46,1.46)),dt.copy(mt).addScaledVector(rt,b(_0,.45,1.35)),dt.y+=le?.68:b(_0,-.89,.07),dt.normalize(),mt.crossVectors(dt,rt).normalize().applyAxisAngle(dt,b(_0,-.58,.58));const ie=Math.min(.14,Lt-1.26,2.32-Lt),je=Go(ct),$e=Math.min((le?b(_0,.023,.061):b(_0,.038,.1))*(1-.48*je),Math.max(0,ie)/1.1,(ct.y-.508)/1.1),Ke=new Y0().makeBasis(mt,dt,mt.clone().cross(dt)).scale(new at($e*b(_0,.71,1.32),$e,$e*b(_0,.59,1.36))).setPosition(ct),ze=Oo(ct,le,_0(),!1,$e*dt.dot(rt)),Oe=Ve.smoothstep(Lt,1.66,2.04)*(1-Math.max(0,rt.y));if(ze.multiplyScalar((.86+.27*Yt+.19*(ct.y-1))*(1-.33*Oe)*(1-.42*je)),wt>.52&&ct.y>.65&&ct.y<1.58&&q0()<.48+.38*je){const s0=dt.clone().projectOnPlane(rt).normalize(),d0=Math.min(.068,ie*.85);for(let c0=0;c0<2;c0++){s0.applyAxisAngle(rt,b(q0,1.76,3.52));const f0=s0.clone().addScaledVector(rt,b(q0,.14,.42)).normalize(),w0=f0.clone().cross(rt).normalize().applyAxisAngle(f0,b(q0,-.66,.66)),D0=d0*b(q0,.54,1);J0.makeBasis(w0,f0,w0.clone().cross(f0)).scale(Q0.set(D0*b(q0,.56,.97),D0,D0*.65)).setPosition(ct),Ls.add(J0,Oo(ct,!1,q0(),!1).multiplyScalar(b(q0,.31,.73)))}}Gt<c.mats.length?(I0.add(Ke,ze),c.mats[Gt]=Ke.scale(Q0.set(.54,.46,.54)).setPosition(ct.clone().addScaledVector(rt,-.013)),c.cols[Gt++]=ze.multiplyScalar(.36)):A0.add(Ke,ze),(wt>.66||qt>.66)&&ct.y>.71&&ct.y<1.48&&zt<-.54&&Lt>1.34&&Lt<2.15&&bt()<.027+.16*je&&Ho(ct,rt,!1,bt,Math.min(1,(Lt-1.26)/.2,(2.32-Lt)/.2))}}}const jn=Ut(!0);n0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-m2),jn();const k1=Ut();n0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),k1();const kd=Ut();n0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),kd();const zd=(D,L,X)=>{const{point:J,rise:Y,dx:et,dz:$}=tn[D],{inset:U,depth:Q=.7,height:Z=.9}=Lr,lt=X-L,ht=2.31*D,nt=dt=>{const mt=dt+ht;return Z+.047*Math.sin(4.1*mt)+.039*Math.sin(7.6*mt+ht)+.024*Math.sin(15.1*mt)+(D>=4?.047:0)},ot=(dt,mt)=>Q*.41+Math.sin(Math.PI*mt)*(.072+.044*Math.sin(5.1*dt+ht)+.021*Math.cos(12*dt+3*mt))-.072*mt**6,O=new as(lt,1,1,Math.ceil(lt/.14),5,4),tt=O.getAttribute("position");for(let dt=0;dt<tt.count;dt++){const mt=tt.getX(dt)+lt/2+L,xt=tt.getY(dt)+.5,bt=tt.getZ(dt)*2,Gt=bt>0?ot(mt,xt):Q*.41-.039*xt**5;tt.setY(dt,xt*(nt(mt)-.044-.072*bt**4)),tt.setZ(dt,bt*Gt)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,et));const[it,rt]=J((L+X)/2,U);v.push(O.translate(it,Y,rt));const ct=Zt(2206e3+D);for(let dt=0;dt<lt*650*G;dt++){const mt=b(ct,L,X),xt=ct(),bt=xt<.32,Gt=bt?1:b(ct,.14,.98),Mt=bt?b(ct,-1,1):xt<.86?1:-1,wt=Mt*(Mt>0?ot(mt,Gt):Q*.41-.039*Gt**5),[qt,Dt]=J(mt,U-wt-b(ct,-.012,.049)),ut=Gt*(nt(mt)-.072*Mt**4)+b(ct,-.032,.021),St=.5+.3*Math.sin(3.8*mt+ht)+.2*Math.sin(10.9*mt+ht),zt=t0(ct,ct()<.13+.52*St?2:1);zt.r*=1.23+.32*St,zt.g*=.68+.21*St,zt.multiplyScalar((.54+.68*Gt)*(.68+.69*St)),Me(c,qt,Y+ut,Dt,ct()*6,dt*2.4,ct()*6,b(ct,.064,.11),zt)}};for(const[D,L]of[[rp,Hh],[Lr,tn]]){const X=L===tn,J=Zt(X?22062204:22052204),{inset:Y,depth:et=.7,height:$=.9}=D;for(const U of D.edges){const{solid:Q,len:Z,dx:lt,dz:ht,rise:nt,point:ot}=L[U];for(const[O,tt]of Q){const it=O+(X&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=tt-(X?U===2?.48:U===8?.84:-.08:tt<Z||U===1?.12:U===6?.15:-.08);if(X){zd(U,it,rt);continue}const[ct,dt]=ot((it+rt)/2,Y),mt=new as(rt-it,$-.075,et-.12);mt.rotateY(-Math.atan2(ht,lt)),v.push(mt.translate(ct,nt+($-.075)/2,dt));for(let xt=0;xt<(rt-it)*650*G;xt++){const bt=b(J,it,rt),Gt=J(),Mt=$+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),wt=Gt<.38?Mt+b(J,-.036,.02):b(J,.09,Mt),qt=Gt<.38?b(J,-.5,.5):Gt<.82?-.46:.46,[Dt,ut]=ot(bt,Y+et*qt+b(J,-.025,.025)),St=t0(J,J()<.22?2:1).multiplyScalar(.64+.52*wt);Me(c,Dt,nt+wt,ut,J()*6,xt*2.4,J()*6,b(J,.052,.092),St)}}}}{const D=(wt,qt,Dt)=>{const[ut,St]=pt(qe,wt,qt);return new at(ut,Dt,St)},L=(wt,qt,Dt)=>{const ut=new Fs(wt),St=Math.max(48,3*Dt),zt=[{p:wt[0],radius:qt[0]}];for(let ze=1;ze<wt.length;ze++){const Oe=Math.max(1,Math.ceil(wt[ze].distanceTo(wt[ze-1])/.076));for(let s0=1;s0<=Oe;s0++)zt.push({p:ut.getPoint((ze-1+s0/Oe)/(wt.length-1)),radius:Ve.lerp(qt[ze-1],qt[ze],s0/Oe)})}const Bt=zt.length-1,Lt=[],Yt=[],le=[],ie=(qt[0]+qt[qt.length-1])*.5;for(let ze=0;ze<=Bt;ze++){const{p:Oe,radius:s0}=zt[ze],d0=ze===0||ze===Bt?0:Math.max(0,Math.min(.008,.22*(Oe.y-zt[ze-1].p.y),.22*(zt[ze+1].p.y-Oe.y)));for(let c0=0;c0<St;c0++){const f0=c0*2*Math.PI/St,w0=Oe.y+d0*Math.sin(3*f0+ze*.5),D0=.047*Math.sin(5*f0+w0*1.1)+.034*Math.cos(9*f0-w0*1.2),Z0=Math.max(0,Math.sin(16*w0+2*f0))**3,lo=12*f0+1.24*Math.sin(4*f0+w0*1.61)+.63*Math.cos(7*f0-w0*2.4),os=Ve.smoothstep(Math.cos(lo),-.22,.95),pa=Math.sin(6*f0+31*w0+1.25*Math.sin(9*f0-w0*4.3)),kr=Math.min(.011,.082*s0)*os*(.8+.2*Math.sin(5*f0+3*w0)),zr=s0*(1+D0+.064*Z0-.018)-kr-.0035*Math.max(0,pa)**4;if(le.push(-2+ie*Math.cos(f0),ie*Math.sin(f0)),Lt.push(Oe.x+zr*Math.cos(f0),w0,Oe.z+zr*Math.sin(f0)),ze===Bt)continue;const ua=ze*St+c0,dn=ze*St+(c0+1)%St;Yt.push(ua,ua+St,dn,dn,ua+St,dn+St)}}const je=Bt*St,$e=je+St;Lt.push(...wt[0].toArray(),...wt[wt.length-1].toArray());for(let ze=0;ze<St;ze++){const Oe=(ze+1)%St;Yt.push($e,ze,Oe,$e+1,je+Oe,je+ze)}const Ke=new go;Ke.setAttribute("position",new P0(Lt,3)),le.push(-2,0,-2,0),Ke.setAttribute("uv",new P0(le,2)),Ke.setIndex(Yt),Ke.computeVertexNormals(),x.push(Ke)},X=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),Y=D(-5.75,.55,3.5),et=D(-5.88,.046,4.39),$=D(-5.49,1.26,3.946);L([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),X,J,Y],[.202,.177,.161,.146,.142,.123,.109],20),L([J,D(-5.993,.71,3.491),et],[.086,.072,.054],12),L([X,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),Z=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),ht=D(-7.82,1.97,1.56),nt=D(-7.88,2.49,2.997);L([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,D(-7.72,2.02,2.72),Z],[.088,.074,.053],12),L([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([D(-7.59,1.75,.17),D(-7.77,1.84,.73),ht,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),L([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,D(-7.749,2.224,2.215),nt],[.097,.085,.057],12);const ot=[],O=[],tt=[],it=[.016,.031,.038,.03,.014,5e-4],rt=it.length-1,ct=(rt+1)*3;for(let wt=0;wt<=rt;wt++){const qt=wt/rt,Dt=qt*1.06,ut=it[wt],St=Math.sin(Dt)/1.06,zt=(1-Math.cos(Dt))/1.06,Bt=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const ie of[-1,0,1]){const je=ut*((.84-.61*qt)*Math.abs(ie)+ie*Bt),$e=ut*(1-.22*Math.max(0,ie*Bt)+.085*ie*Math.sin(9.5*qt));ot.push(ie*$e,St+je*Math.sin(Dt),zt-je*Math.cos(Dt)),O.push(2.5+ie*.5,qt)}if(wt===rt)continue;const Lt=wt*3,Yt=Lt+2,le=ct+wt;tt.push(Lt,Lt+1,Lt+4,Lt,Lt+4,Lt+3,le,Yt,Yt+3,le,Yt+3,le+1)}for(let wt=0;wt<=rt;wt++){const qt=wt*9+3;ot.push(ot[qt],ot[qt+1],ot[qt+2]),O.push(2.5,wt/rt)}const dt=new go;dt.setAttribute("position",new P0(ot,3)),dt.setAttribute("uv",new P0(O,2)),dt.setIndex(tt),dt.computeVertexNormals();const mt=new so(dt,t.fronds),xt=Zt(31702974),bt=Zt(31690317),Gt=Math.max(.8,G),Mt=(wt,qt,Dt,ut)=>{const St=xt()*6.28;Dt=Math.ceil(Dt*(1.22+.26*Gt));for(let zt=0;zt<Dt;zt++){const Bt=zt/(Dt-1),Lt=Ve.smoothstep(Bt,.45,.83),Yt=St+zt*2.39996+b(xt,-.095,.095),le=b(xt,-.19,.19)+.079+1.96*Bt+.63*Lt,ie=.18+.82*Ve.smoothstep(Bt,.06,.54)-.43*Lt,je=Math.min(1,ut*1.18)*b(xt,.74,1.16),$e=Ve.smoothstep(Bt+b(bt,-.119,.119),.3,.96),ze=Bt>.94&&xt()<.17?new me(.092,.061,.034):new me(.14,.205,.053).lerp(new me(.03,.045,.026),$e);ze.multiplyScalar(b(xt,.57,1.55)*(1-.28*Bt));const Oe=.022*je;jo.lerpVectors(wt,qt,.18*Bt*Bt*je/wt.distanceTo(qt)),jo.x+=Math.sin(Yt)*Oe,jo.z+=Math.cos(Yt)*Oe;let s0=ut*b(xt,.83,1.12)*(1-.25*(1-Bt)**5+.28*Lt);if(Xo.set(le,Yt,b(xt,-.28,.28),"YXZ"),ns.setFromEuler(Xo),wt!==ht&&jo.y-s0<2.09&&Lt>.35){const d0=new at;for(let c0=0;c0<=rt;c0++){d0.fromArray(ot,c0*9+3).multiply(Q0.set(je,s0,s0*ie)).applyQuaternion(ns).add(jo);const[f0,w0]=ve(qe,d0.x,d0.z);if(f0>-6.64-.75*Math.max(0,w0-2.4)||f0<-8.58||w0<2.05||w0>3.23){s0=jo.y-2.09;break}}}J0.compose(jo,ns,Q0.set(je,s0,s0*ie)),mt.add(J0,ze)}};Mt(Y,J,159,1.16),Mt(et,D(-5.993,.71,3.491),154,1.19),Mt($,D(-5.638,1.463,3.268),131,1.06),Mt(Q,D(-7.53,2.35,2.49),165,1.17),Mt(Z,D(-7.72,2.02,2.72),148,1.19),Mt(lt,D(-7.86,1.53,2.13),146,1.079),Mt(nt,D(-7.749,2.224,2.215),104,.846),Mt(ht,D(-7.77,1.84,.73),30,.46),s.add(mt.build("north-garden-yucca"))}const xr=[];let Uc=0;{const D=20*Math.PI/180,L=Math.cos(D),X=Math.sin(D),J=ms.find(et=>et.id==="pool-link"),Y=Math.round(9e3*G);for(let et=0;et<Y;et++){const $=b(a,x0.x0+.9,x0.x1-.3),U=b(a,x0.z0+.9,x0.z1-1);if(gc($,U))continue;const Q=new me(b(a,.05,.1),b(a,.12,.2),b(a,.025,.045)),Z=b(a,-.35,.35),lt=a()*6.3,ht=b(a,-.3,.3),nt=b(a,.06,.11);if(nf($,U))continue;const ot=$+169.65,O=U-18.1;if(Math.abs(L*ot-X*O)<.59+.06&&Math.abs(X*ot+L*O)<.42+.06)continue;const tt=Ve.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,rt]=ve(qe,$,U),ct=Ve.smoothstep(Math.max(it+6.4,-it-10.7,rt-15.9,1.7-rt),0,1.7),dt=nt*Math.min(.36+.64*tt,.13+.87*ct);Uc++,!(_n(J,$,U).d<J.hw+.36+.7*dt)&&(xr.push(Uc),Me(d,$,0,U,Z,lt,ht,dt,Q))}}for(const D of Xl.trees.slice(1)){const[L,X]=D.point;T(L,0,X,L,D.trunk+.54,X,.065,.04),W(L,D.trunk+D.crownHeight/2,X,D.crown/2,960,1,h,.076),j.push({x:L,z:X,r:.15})}for(const D of Xn.cypresses)Ee(D.at[0],D.at[1],D.height);for(const D of ja.planters){const L=D.id===Xn.lamp.bed?Ut(!0):void 0,X=(D.o[0]+D.o[1])/2;n0(...pt(xo,D.s[0],X),...pt(xo,D.s[1],X),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[Y,et]=pt(xo,J,X),$=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=b(Ot,1.14,1.38);W(Y,$?U-.075:U,et,$?.159:.245,126,0,h,.068,{col:()=>new me(.85,.15,.025),frac:.12,sc:p,size:.044})}L==null||L()}{const D=Zt(23302358),L=Zt(23302367),X=new as(2,2,2,32,10,4).toNonIndexed(),J=X.getAttribute("position");for(let Mt=0;Mt<J.count;Mt++){const wt=J.getX(Mt),qt=J.getY(Mt),Dt=J.getZ(Mt),ut=1-Ve.smoothstep(wt,-1,-.72),St=Ve.smoothstep(qt,.38,1),zt=3.51+1.64*wt+ut*.07*Dt*Dt-.035*(1-ut)*St,Lt=.097+(1.28-.94*ut+.042*Math.cos(6*zt+Dt)+.026*Math.sin(15*zt)-.042*Dt*Dt-.097)*(.5+.5*qt),Yt=Ve.smoothstep(Lt,.16,.39),le=.012*Math.sin(11*zt+5*qt),ie=-1.125+.072*Dt+Yt*(.041-.014*St+le+Dt*(.047-.021*St-.021*ut)),[je,$e]=pt(xo,zt,ie);J.setXYZ(Mt,je,Lt,$e)}X.computeVertexNormals(),v.push(X);const Y=new Is,et=new at,$=new at;for(let Mt=0;Mt<J.count;Mt+=3){Y.setFromAttributeAndIndices(J,Mt,Mt+1,Mt+2),Y.getNormal(et);const wt=et.x*xo.cx+et.z*xo.cz,qt=Math.max(wt,Math.abs(et.x*xo.ax+et.z*xo.az),et.y,0),Dt=Math.floor(Y.getArea()*qt*2130*Math.sqrt(G)+D());for(let ut=0;ut<Dt;ut++){$.lerpVectors(Y.a,Y.b,D()).lerp(Y.c,1-Math.sqrt(D()));const[,St]=ve(xo,$.x,$.z),zt=Math.min(b(D,.052,.085),.87*(St+1.222),.87*($.y-.153));if(zt<.036)continue;const Bt=t0(D,D()<.24?2:0).multiplyScalar(b(D,.86,1.53)+.32*$.y);if(Me(c,$.x,$.y,$.z,b(D,.34,2.57),D()*6.28,D()*6.28,zt,Bt),$.y>1.13&&wt>.2&&L()<.012)for(let Lt=0;Lt<4;Lt++)Me(p,$.x,$.y,$.z,L()*6,Lt*2.4,L()*6,.036,new me(.87,.081,.018))}}const U=Zt(23302196),Q=Xn.lamp,Z=f.geo.getAttribute("position");for(const[Mt,wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Dt=0;Dt<46;Dt++){const[ut,St]=pt(xo,Mt+b(U,-.036,.036),wt+b(U,-.018,.018)),zt=b(U,.54,1.18)*qt;Xo.set(-b(U,.16,1.08),2.4*Dt,b(U,-.3,.3),"YXZ"),J0.compose(jo.set(ut,.104,St),ns.setFromEuler(Xo),Q0.setScalar(zt));let Bt=!0;for(let Lt=0;Lt<Z.count;Lt++){$.fromBufferAttribute(Z,Lt).applyMatrix4(J0);const[Yt,le]=ve(xo,$.x,$.z),ie=.094*zt*Math.abs(Z.getY(Lt));if(le-ie<-1.239||le+ie>-.856||Math.hypot(Yt-Q.s,le-Q.o)<.096+ie||$.y-ie<.168&&(Yt-ie<.982||le-ie<-1.218||le+ie>-1.032)){Bt=!1;break}}Bt&&f.add(J0,t0(U,2).multiplyScalar(b(U,.71,1.85)))}const lt=Zt(2265067);for(let Mt=0;Mt<24;Mt++){const[wt,qt]=pt(xo,1.143+b(lt,-.012,.012),-1.541+b(lt,-.012,.012)),Dt=b(lt,.19,1.03);Me(f,wt,-.001,qt,-Dt,.55+b(lt,-.23,.305),b(lt,-.09,.09),b(lt,.073,.114)+.033*Dt,t0(lt,2).multiplyScalar(b(lt,.82,1.68)))}const ht=(Mt,wt,qt)=>{const[Dt,ut]=pt(xo,Mt,wt);return new at(Dt,qt,ut)},nt=Zt(22872330),ot=new at,O=(Mt,wt,qt,Dt)=>T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,qt,Dt),tt=[1.848,-1.073,1.288];let it=ht(1.88,-1.146,.096);for(const[Mt,wt,qt,Dt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...tt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const ut=ht(Mt,wt,qt);O(it,ut,.015,.011),it=ut;for(let St=0;St<4;St++){const zt=Mt-Dt*(1-.45*St),Bt=St===0?-.963:b(nt,-1.09,-.976),Lt=ht(zt,Bt,qt+b(nt,-.075,.156));O(ut,Lt,.007,.003);for(let Yt=0;Yt<Math.round(48*G);Yt++)ot.lerpVectors(ut,Lt,nt()),Me(h,ot.x,ot.y,ot.z,nt()*3,2.4*Yt,nt()*6,b(nt,.038,.081),t0(nt).multiplyScalar(b(nt,.92,1.64)));if(St===0&&(qt<.4||qt>1.2))for(let Yt=0;Yt<9;Yt++)ot.lerpVectors(ut,Lt,b(nt,.7,1)),Me(p,ot.x,ot.y,ot.z,2.4*Yt,nt()*6,nt()*6,b(nt,.023,.043),new me(.92,b(nt,.035,.14),.012))}}const rt=Zt(22872358),ct=(Mt,wt,qt,Dt=1)=>{const ut=new at,St=new at,zt=new at,Bt=new at,Lt=new at,Yt=new Y0;let le=rt()*Math.PI;for(const[ie,je,$e]of wt){const Ke=ht(ie,je,$e);O(Mt,Ke,qt,.76*qt),qt*=.76,ut.subVectors(Ke,Mt).normalize();const ze=.011/(G*Mt.distanceTo(Ke));for(let Oe=ze*rt();Oe<1;Oe+=ze*b(rt,.49,1.69)){ot.lerpVectors(Mt,Ke,Oe),le+=b(rt,.88,2.18),St.set(0,1,0),Math.abs(ut.y)>.93&&St.set(1,0,0),St.cross(ut).normalize().applyAxisAngle(ut,le);const s0=Dt*b(rt,.039,.067)*(.83+Math.min(.25,55*qt));for(const d0 of[-1,1]){zt.copy(St).multiplyScalar(d0).applyAxisAngle(ut,b(rt,-.35,.35)),zt.addScaledVector(ut,b(rt,.16,.85)),zt.y+=b(rt,-.24,.42),zt.normalize(),Bt.crossVectors(zt,ut).normalize().applyAxisAngle(zt,b(rt,-.89,.89)),Yt.makeBasis(Bt,zt,Lt.crossVectors(Bt,zt)),Yt.scale(Lt.setScalar(s0*b(rt,.72,1.07))).setPosition(ot);const c0=t0(rt,rt()<.3?2:0).multiplyScalar(b(rt,.79,1.53));h.add(Yt,c0)}}Mt=Ke}return Mt},dt=ct(ht(...tt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),mt=ct(dt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=ct(dt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ct(mt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ct(mt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=ct(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Gt=ct(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ct(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ct(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ct(Gt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ct(Gt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ct(Gt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ct(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ct(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of Ac){const[L,X,J,Y]=D;for(let et=0;et<3800*G;et++){const $=a(),U=a(),Q=tt=>(1-U)*(L[tt]+(X[tt]-L[tt])*$)+U*(Y[tt]+(J[tt]-Y[tt])*$),Z=Q(0),lt=Q(1),ht=b(a,-.38,.38),nt=a()*6.28,ot=b(a,.035,.076),O=t0(a,2);Math.hypot(Z+154.68,lt-61.42)<.445||Me(d,Z,.098,lt,ht,nt,0,ot,O)}}{const D=Zt(23422539);for(let L=0;L<3;L++){const X=L*2.4;for(let J=0;J<5;J++){const Y=X+b(D,-.35,.39),et=.094+.016*J+b(D,-.007,.007),$=new _s(1,0);$.scale(b(D,.013,.027),b(D,.007,.014),b(D,.021,.043)),$.rotateY(Y+b(D,-.82,.82)),$.translate(Fe+et*Math.sin(Y),.095,Re+et*Math.cos(Y)),y.push($)}}for(let L=0;L<37;L++){const X=D()*Math.PI*2,J=b(D,.137,.257),Y=Fe+J*Math.sin(X),et=Re+J*Math.cos(X),$=D()<.39,U=Math.floor(b(D,3,8));for(let Q=0;Q<U;Q++){const Z=$?new me(.29,.19,.058):t0(D,2),lt=b(D,.022,.047);Xo.set(b(D,.43,1.26),X+Q*2.4,b(D,-.21,.21),"YXZ"),jo.set(Y+b(D,-.009,.009),.097,et+b(D,-.009,.009)),Q0.set(lt*b(D,1.55,2.65),lt,lt),d.add(J0.compose(jo,ns.setFromEuler(Xo),Q0),Z.multiplyScalar(b(D,.61,1.32)))}}}for(const D of[-1,1]){const[L,X]=pt(eo,-1.55,D*1.34);for(let et=0;et<24;et++)Me(u,L,b0+.08,X,-b(Ot,.14,.83),et*2.4,0,b(Ot,.65,1.42),t0(Ot,0));const[J,Y]=pt(eo,ps-1.65,D*.83);m.obox(J,Y,1,0,.013,.013,2.82,3.46),W(J,2.78,Y,.36,325,1,h,.075);for(let et=0;et<6;et++){const $=et*2.39;for(let U=0;U<11;U++)Me(h,J+Math.cos($)*.22,2.73-U*.05,Y+Math.sin($)*.22,2.1,$+U,0,.135,t0(Ot,0))}}Ge(-122.57,81.95,7.1),Ie(-138.07,82.45,4.3,2.2,!0),Ie(-142.07,86.45,5.7,3.4,!1),Ie(-139.07,98.45,5.5,2.6,!1);for(const[D,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])fe(D,L,2.6);n0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const L=D/32,X=-138.39+L*3.68,J=90.36+L*8.22;W(X,b(Ot,1.27,1.48),J,b(Ot,.21,.32),90,1,h,.085,{col:()=>new me(.71,.024,.04),frac:.085,sc:p,size:.057})}n0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,h,.08,{col:()=>new me(.71,.024,.04),frac:.09,sc:p,size:.055});const Sd=Ut();n0(-135.95,83.3,-125,82.1,1.15,.65),n0(-124.9,82.1,-118.3,83.5,1.14,.69),Sd();const Pd=Ut();n0(-118.2,86.22,-117.1,93.57,1.04,.85),Pd();const Ad=Ut();n0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Ad();for(const[D,L]of[[-123.85,81.3],[-121.22,81.9]])fe(D,L,2.38);const Id=Ut();for(const[D,L]of[[-118.35,87.51],[-118.17,88.23]])fe(D,L,2.38);Id();const _d=Ut();Ie(-112.4,84.9,5.7,3.3,!1),Ge(-111.8,89.3,8.7),Ee(-115.2,86.8,5.4),_d();const Ps=Zt(23612202);for(const D of[-1,1]){const L=($,U,Q)=>{const[Z,lt]=pt(ke,Po.a0+$,D*U);return[Z,Ye+Q,lt]},X=L(.58,1.18,0),J=L(.26,1.09,1.19),Y=L(.205,.99,2.28);T(...X,...J,.031,.019),T(...J,...Y,.019,.013);const et=D>0?6:3;for(let $=0;$<et;$++){const U=.24+.77*$/(et-1),Q=D>0&&($===2||$===4||$===5),Z=L(.095,U+.08,2.47+Ps()*.055),lt=L(-.21,U,Q?2.74+Ps()*.26:2.45+Ps()*.12);T(...Y,...Z,.01,.007),T(...Z,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-Ye-.16);T(...lt,...ht,.004,.002);for(const[nt,ot]of[[Z,lt],[lt,ht]])for(let O=0;O<29*G;O++){const tt=Ps(),it=nt[0]+tt*(ot[0]-nt[0]),rt=nt[1]+tt*(ot[1]-nt[1]),ct=nt[2]+tt*(ot[2]-nt[2]);Me(h,it,rt,ct,Ps()*3,O*2.4,Ps()*6,b(Ps,.064,.125),t0(Ps,1).multiplyScalar(b(Ps,.78,1.68))),Q&&O%4===0&&Me(g,it,rt,ct,Ps()*6,Ps()*6,Ps()*6,.078,Co(Ps))}}}const ia=Zt(2361),z1=(D,L,X=.065)=>{const[J,Y]=pt(ke,Po.a1-X,D);return[J,Ye+L,Y]},ql=z1(-.74,.65),Dl=z1(-.49,1.06);T(...z1(-1.09,0,.2),...ql,.026,.018),T(...ql,...Dl,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=z1(D*.78-.13,b(ia,1.43,1.89)),X=z1(D,b(ia,1.94,2.24),.1);T(...Dl,...L,.008,.005),T(...L,...X,.005,.002);for(let J=0;J<42*G;J++){const Y=ia(),et=L[0]+Y*(X[0]-L[0]),$=L[1]+Y*(X[1]-L[1]),U=L[2]+Y*(X[2]-L[2]);Me(h,et,$,U,ia()*3,J*2.4,ia()*6,b(ia,.055,.098),t0(ia,1))}}const Ra=(D,L,X,J,Y,et,$)=>{const U=L<0||D<0,Q=U?.138:.385,Z=Zt($),lt=new _s(1,3),ht=lt.getAttribute("position"),nt=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),ot=Q+Y*.42;for(let it=0;it<ht.count;it++){const rt=ht.getX(it),ct=ht.getY(it),dt=ht.getZ(it),mt=Math.sin(8*rt+4*ct+12*dt+$),xt=L+J*nt(dt),[bt,Gt]=pt(re,-D+X*nt(rt)+.0101*xt,xt);ht.setXYZ(it,bt,ot+Y*nt(ct)*(.58+.045*mt),Gt)}lt.computeVertexNormals(),v.push(lt);const O=new at,tt=new at;for(let it=0;it<et*G;it++){const rt=3*Math.floor(Z()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(tt.fromBufferAttribute(ht,rt+1),Z()),O.lerp(tt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(Z())),O.y<(U?.198:Q+.004))continue;const ct=Ve.smoothstep(O.y,ot,Q+Y),dt=t0(Z,1).multiplyScalar(b(Z,.65,1.28)+.46*ct);U||dt.multiplyScalar(.68),dt.r*=1.18+.3*ct,Me(c,O.x,O.y,O.z,b(Z,.25,1.82),it*2.4,Z()*6.28,b(Z,.036,U?.063:.074),dt)}};Ra(1.128,-1.347,.162,.382,.235,2950,28001),Ra(1.38,-1.128,.205,.161,.224,1820,28002),Ra(1.17,1.27,.16,.22,.13,400,29671),Ra(1.46,1.55,.21,.18,.16,460,29672),Ra(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[L,X,J,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ra(-1.15,L,J,X,Y,610,21970+D);const hn=Zt(2197),la=Zt(2799),ha=[],da=(D,L,X)=>{const[J,Y]=pt(re,D+.0101*L,L);return new at(J,X,Y)},br=(D,L,X)=>{T(D.x,D.y,D.z,L.x,L.y,L.z,X?.005:.009,.002,X?x:ha);const J=new at,Y=Math.round((X?16:24)*G);for(let et=0;et<Y;et++){J.lerpVectors(D,L,.09+.91*(et+1)/Y);const $=X?b(la,.22,1.44):b(la,1.32,2.68),U=X?b(la,.031,.068):b(la,.075,.148),Q=t0(la,1).multiplyScalar(b(la,.54,1.26));X?Q.multiply(new me(1.74,1.11,1.44)):Q.multiply(new me(1.48,1.23,1.06)),Me(X?c:h,J.x,J.y,J.z,$,2.4*et,la()*6.28,U,Q)}};for(let D=0;D<28;D++){const L=-1.53+D*.112,X=da(1.15,L,.115),J=da(b(hn,1.1,1.19),L,b(hn,.19,.28));T(X.x,X.y,X.z,J.x,J.y,J.z,.014,.009);for(let Y=0;Y<6;Y++){const et=da(b(hn,1.01,1.3),L+b(hn,-.096,.096),b(hn,.34,.43)+.027*Math.cos(D*.45));br(J,et,!0)}}const Ca=D=>Nt(D.map(([L,X,J,Y])=>{const et=da(L,X,J),[$,U]=ve(ke,et.x,et.z);return[$,U,J,Y]}),ha),Gd=[Ca([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ca([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ca([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ca([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ca([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ca([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const S1=Zt(21972799);for(const[D,L]of Gd.entries()){const X=D===0?11:31;for(let J=0;J<X;J++){const Y=L.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(X-1)),[et,$]=ve(re,Y.x,Y.z),U=da(b(hn,1.38,1.66),$+b(hn,-.13,.13),Y.y+b(hn,-.33,.26));br(Y,U,!1);const Q=Y.clone().lerp(U,.64);br(Q,da(et-.0101*$-.12,$+b(hn,-.16,.16),U.y+.14),!1);const Z=2+Math.floor(4*S1());for(let lt=0;lt<Z;lt++){const ht=Y.clone().lerp(U,b(S1,.22,.98)),nt=da(b(S1,1.26,1.62),$+b(S1,-.12,.12),ht.y+b(S1,-.23,.09));br(ht,nt,!1)}}}{const D=nc.walls.find(ot=>ot.id===Xn.sign.wall),[L,X]=D.points,J=a0(L,[X[0]-L[0],X[1]-L[1]]),Y=(ot,O,tt)=>{const[it,rt]=pt(J,ot,-D.thickness/2-tt);return new at(it,O,rt)},et=Zt(23422286),$=Zt(22862342),U=(ot,O,tt,it,rt)=>{T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it);const ct=new at;for(let dt=0;dt<Math.round(rt*G);dt++){ct.lerpVectors(ot,O,et());const mt=t0(et,1).multiplyScalar(b(et,.85,1.72));Me(h,ct.x,ct.y,ct.z,b(et,.44,2.62),dt*2.4,b(et,-.8,.8),b(et,.041,.083),mt)}},Q=Y(1.76,.064,.29),Z=Y(1.65,.52,.139),lt=Y(1.71,.93,.115),ht=Y(1.44,1.34,.136);U(Q,Z,.026,.019,8),U(Z,lt,.019,.014,16),U(lt,ht,.014,.009,25);const nt=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Z,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ot,O]of nt){let tt=ot;for(const[it,[rt,ct]]of O.entries()){const dt=Y(rt,ct,b(et,.11,.195));U(tt,dt,.009-.0014*it,.006-.001*it,it===0?19:10);const mt=Y(rt+.04,ct+b(et,-.07,.054),b(et,.2,.26));U(dt,mt,.003,.001,12);const xt=ct>1?5:3;for(let bt=0;bt<xt;bt++){const Gt=tt.clone().lerp(dt,(bt+.5)/xt),[Mt]=ve(J,Gt.x,Gt.z),wt=Y(Mt+b($,-.035,.075),Math.min(1.51,Gt.y+b($,-.108,.072)),b($,.206,.312));U(Gt,wt,.003,.001,29)}tt=dt}}for(let ot=0;ot<52;ot++){const O=Y(b(et,1.42,1.95),.07,b(et,.255,.36)),tt=Y(b(et,1.16,2.17),b(et,.24,.56),b(et,.15,.56));U(O,tt,.007,.002,23)}}{const D=Zt(228719),L=Zt(228759),X=new _s(1,2),J=X.getAttribute("position"),Y=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.65);for(let ot=0;ot<J.count;ot++){const O=Y(J.getX(ot)),tt=Y(J.getY(ot)),it=Y(J.getZ(ot)),[rt,ct]=pt(st,-1.014+.29*O,-.952+.052*it),dt=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(ot,rt,.052+(.5+.5*tt)*(dt-.052),ct)}X.computeVertexNormals(),v.push(X);for(const[ot,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let tt=0;tt<9;tt++){const[it,rt]=pt(st,ot+b(D,-.021,.021),b(D,-.974,-.935)),ct=tt%3-1,[dt,mt]=pt(st,ot+b(D,-.038,.043),-.948+ct*.047+b(D,-.013,.013)),xt=O+b(D,-.032,.023)-.022*Math.abs(ct);T(it,0,rt,dt,xt,mt,.003,.001);for(let bt=0;bt<3;bt++)Me(h,dt,xt,mt,b(D,.46,1.37),tt*1.84+bt*2.14,b(D,-.49,.49),b(D,.029,.048),t0(D,2))}const et=new Is,$=new at,U=new at,Q=new at,Z=new at,lt=new at,ht=new Y0,nt=Zt(228764);for(let ot=0;ot<J.count;ot+=3){et.setFromAttributeAndIndices(J,ot,ot+1,ot+2).getNormal(U);const O=-U.x*st.cx-U.z*st.cz,tt=U.x*st.ax+U.z*st.az,it=Math.max(.09,O,-tt,.87*U.y),rt=Math.floor(5400*Math.sqrt(G)*et.getArea()*it+L());for(let ct=0;ct<rt;ct++){$.lerpVectors(et.a,et.b,L()).lerp(et.c,1-Math.sqrt(L()));const dt=$.y<.177;if(dt&&($.y<.074||O<.15))continue;const mt=dt?nt:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,mt()*6.28).addScaledVector(U,b(mt,.29,.96)).normalize(),Z.crossVectors(Q,U).normalize().applyAxisAngle(Q,b(mt,-.64,.64)),ht.makeBasis(Z,Q,lt.crossVectors(Z,Q));const[xt,bt]=ve(st,$.x,$.z),Gt=Math.min(b(mt,.037,.059),.88*(xt+1.356),.88*(-.818-bt)),Mt=t0(mt,2).multiplyScalar(b(mt,.65,1.31)+.48*Ve.smoothstep($.y,.21,.39));Mt.r*=1.23,Mt.b*=.63,h.add(ht.scale(lt.setScalar(Gt)).setPosition($),Mt)}}}{const D=Zt(23582367),L=Zt(21962245),X=(O,tt,it)=>{const[rt,ct]=pt(st,O,tt);return new at(rt,it,ct)},J=O=>{Nt(O.map(([ct,dt,mt,xt])=>{const[bt,Gt]=ve(ke,...pt(st,ct,dt));return[bt,Gt,mt,xt]}),ha);const[tt,it,rt]=O[O.length-1];return X(tt,it,rt)},Y=(O,tt,it,rt)=>T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,rt,ha);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const et=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[et,-.862,.51,2.72],[et,-.96,.73,2.98],[et,-1.18,.64,3.18],[et,-1.29,.91,2.92],[et,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[et,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],Z=new at;for(const[O,tt,it,rt]of Q){const ct=X(tt,it,rt);Y(O,ct,b(D,.009,.015),.006);for(let dt=0;dt<12;dt++){const mt=dt*2.4+b(D,-.44,.44),xt=b(D,.072,.213),bt=O.clone().lerp(ct,b(D,.26,.98)),Gt=rt+b(D,-.12,.186),Mt=Math.max(Math.min(Gt,bt.y)<2.98?.444:.22,it+xt*Math.cos(mt)),wt=X(tt+xt*Math.sin(mt),Mt,Gt);Y(bt,wt,.004,.002);const qt=Ve.smoothstep(Gt,2.68,3.49),Dt=Math.round(42*G);for(let ut=0;ut<Dt;ut++){const St=Math.sqrt((ut+L())/Dt);Z.lerpVectors(bt,wt,St);const zt=qt*St,Bt=t0(L,L()<.39+.61*zt?2:1).multiplyScalar(b(L,.73,1.48)+zt*1.17);Bt.r*=1.05+.51*zt,Me(h,Z.x,Z.y,Z.z,b(L,.38,2.65)-.29*zt,mt+2.4*ut,L()*6.28,b(L,.05,.091),Bt)}}}const lt=X(-1.64,.36,3.124),ht=X(-1.48,-.05,3.018),nt=X(-1.454,-.247,2.862);Y(U,lt,.014,.011),Y(lt,ht,.011,.009),Y(ht,nt,.009,.008);const ot=Zt(21962248);for(const[O,tt,it,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ct=X(O,tt,it);Y(nt,ct,.007,.004);for(let dt=0;dt<7;dt++){const mt=2.4*dt,xt=nt.clone().lerp(ct,b(ot,.31,.98)),bt=X(O+rt*Math.cos(mt),tt+.038*Math.sin(mt),it+b(ot,-.107,.073));Y(xt,bt,.003,.0015);const Gt=Math.round(34*G);for(let Mt=0;Mt<Gt;Mt++){Z.lerpVectors(xt,bt,Math.sqrt((Mt+ot())/Gt));const wt=t0(ot,ot()<.39?2:1).multiplyScalar(b(ot,.73,1.48));Me(h,Z.x,Z.y,Z.z,b(ot,.87,2.73),mt+Mt*2.4,ot()*6.28,b(ot,.043,.079),wt)}}}}{const D=Zt(21962287),L=Zt(22872197),X=(nt,ot,O)=>{const[tt,it]=pt(st,nt,-O);return new at(tt,ot,it)},J=(nt,ot,O,tt)=>T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,tt),Y=X(1.13,.31,.34),et=X(1.19,1.39,.27),$=X(1.04,1.67,.236),U=X(.82,2.08,.268);J(Y,et,.032,.022),J(et,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[et,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[nt,ot]of Q){let O=nt;for(const[tt,[it,rt]]of ot.entries()){const ct=X(it,rt,b(D,.295,.359));J(O,ct,.011-.0015*tt,.009-.0014*tt);const dt=rt>2.3?10:4;for(let mt=0;mt<dt;mt++){const xt=O.clone().lerp(ct,(mt+.5)/dt),bt=X(it+b(D,-.018,.098),rt+b(D,Math.abs(it)<.46?-.01:-.075,.132),b(D,.326,.459));J(xt,bt,.004,.0018);const Gt=new at;for(let wt=0;wt<Math.round(9*G);wt++)Gt.lerpVectors(xt,bt,L()),Me(h,Gt.x,Gt.y,Gt.z,b(L,.42,2.41),wt*2.4,L()*6.28,b(L,.048,.103),t0(L,1));if(mt%4===0)continue;const Mt=Co(L);for(let wt=0;wt<Math.round(13*G);wt++)Gt.lerpVectors(xt,bt,b(L,.42,1)),Me(g,Gt.x,Gt.y,Gt.z,L()*6,L()*6,L()*6,b(L,.027,.059),Mt.clone().multiplyScalar(b(L,.65,1.34)))}O=ct}}const Z=Zt(228741),lt=Zt(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[nt,ot]of ht){let O=nt;for(const[tt,it]of ot){const rt=X(tt,it,b(Z,.355,.452));J(O,rt,O===nt?.016:.01,.007);for(let ct=0;ct<8;ct++){const dt=O.clone().lerp(rt,(ct+.5)/8),[mt]=ve(st,dt.x,dt.z),xt=b(Z,-.132,.205),bt=X(mt+b(Z,-.094,.094),Math.max(Math.abs(mt)<.6?2.56:0,dt.y+xt),b(Z,.367,.592));J(dt,bt,.004,.0015);const Gt=new at;for(let Mt=0;Mt<Math.round(24*G);Mt++)Gt.lerpVectors(dt,bt,lt()),Me(h,Gt.x,Gt.y,Gt.z,b(lt,.32,2.7),Mt*2.4,lt()*6,b(lt,.046,.091),t0(lt).multiplyScalar(b(lt,.86,1.72)));if(Z()<.17)for(let Mt=0;Mt<6;Mt++)Gt.lerpVectors(dt,bt,b(lt,.7,1)),Me(g,Gt.x,Gt.y,Gt.z,lt()*6,lt()*6,lt()*6,b(lt,.026,.051),Co(lt))}O=rt}}}{const D=Zt(22872196),L=new _s(1,7),X=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<X.count;O++){const tt=X.getX(O),it=X.getY(O),rt=X.getZ(O),ct=.014*Math.sin(13*tt+9*rt+8*it),dt=J(it),mt=.068*Math.sin(5*tt+1.7*rt)+.044*Math.cos(8*rt-3*tt),xt=.86+.545*dt+(.5+.5*dt)*mt,bt=Ve.smoothstep(dt,-.96,-.08),Gt=Ve.smoothstep(xt,.427,.62),Mt=Gt*Ve.smoothstep(tt,-.14,.75),wt=1.145+.125*bt+J(tt)*(.47+.111*bt+ct-.055*dt*dt)+Mt*(.269-.062*dt+.026*Math.cos(8*rt+4*it)),qt=-.56-.04*bt+J(rt)*(.291+.024*bt+ct-.052*dt*dt)-Gt*(.042+.029*Math.max(0,-rt))-.026*Mt,[Dt,ut]=pt(st,wt,qt);X.setXYZ(O,Dt,xt,ut)}L.computeVertexNormals(),v.push(L);const Y=new at,et=new at,$=O=>{const tt=3*Math.floor(O()*X.count/3);Y.fromBufferAttribute(X,tt).lerp(et.fromBufferAttribute(X,tt+1),O()),Y.lerp(et.fromBufferAttribute(X,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*G);O++){if($(D),Y.y<.522)continue;const tt=Ve.smoothstep(Y.y,.34,1.4),it=t0(D,2).multiplyScalar(b(D,.75,1.46)+tt*.69);Me(h,Y.x,Y.y,Y.z,b(D,.12,2.36),O*2.4,D()*6.28,b(D,.052,.082),it)}const U=Zt(22872143);for(let O=0;O<38;O++){const tt=.783+.835*(O+U())/38,it=.303*Ve.smoothstep(tt,1.4,1.61),[rt,ct]=pt(st,tt,b(U,-.909,-.849)),[dt,mt]=pt(st,tt+it+b(U,-.07,.117),b(U,-.995,-.944)),xt=b(U,.524,.736),bt=.471;T(rt,.349,ct,rt,bt,ct,.006,.004),T(rt,bt,ct,dt,xt,mt,.004,.002);for(let Gt=0;Gt<Math.round(37*G);Gt++){const Mt=U(),wt=t0(U,U()<.44?2:0).multiplyScalar(b(U,.82,1.51));Me(c,rt+Mt*(dt-rt),bt+Mt*(xt-bt),ct+Mt*(mt-ct),b(U,.31,2.24),Gt*2.4,U()*6,Math.min(.82*(bt+Mt*(xt-bt)-.425),b(U,.043,.079)),wt)}}const Q=Zt(25402196),Z=Zt(21962286);for(let O=0;O<340;O++){$(Z);const[tt,it]=ve(st,Y.x,Y.z);if(Y.y<.76||tt>.89||it>-.51)continue;const[rt,ct]=pt(st,Math.max(.592,tt-b(Z,.08,.175)),it-.066),dt=Y.y+b(Z,-.018,.131);T(Y.x,Y.y,Y.z,rt,dt,ct,.005,.002);for(let mt=0;mt<Math.round(15*G);mt++){const xt=Z();Me(c,Y.x+(rt-Y.x)*xt,Y.y+(dt-Y.y)*xt,Y.z+(ct-Y.z)*xt,b(Z,.27,2.1),mt*2.4,Z()*6,b(Z,.045,.073),t0(Z,2))}if(O%2)for(let mt=0;mt<5;mt++)Me(c,rt,dt,ct,Z()*6,mt*2.4,Z()*6,b(Z,.023,.045),t0(Q,2))}const lt=Zt(21962327);for(let O=0;O<192;O++){$(lt);const[tt,it]=ve(st,Y.x,Y.z);if(Y.y<.55||it>-.77&&Y.y<1.25)continue;const[rt,ct]=pt(st,tt+b(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),dt=Y.y+b(lt,.012,.061);T(Y.x,Y.y,Y.z,rt,dt,ct,.004,.002);const mt=3+Math.floor(lt()*4),xt=it<-.83&&tt>.89&&dt>.77&&dt<1.24&&(tt>1.58||O%2===0),bt=Math.abs(tt-.85)<.035&&dt>1.3&&dt<1.4&&it>-.86&&it<-.68||Math.abs(tt-1.71)<.08&&dt>1.37&&it>-.8&&it<-.71;for(let Gt=0;Gt<mt;Gt++){const Mt=b(lt,.68,1.25),wt=xt?new me(.49*Mt,.63*Mt,.99*Mt):t0(Q,2).multiplyScalar(Mt);bt&&wt.setRGB(.42*Mt,.56*Mt,.95*Mt),Me(xt?p:c,rt,dt,ct,b(lt,.15,2.45),Gt*2.4+O,lt()*6.28,b(lt,.021,.044),wt)}}const ht=Zt(22872146),nt=new g3,ot=new Is;nt.direction.set(st.cx,0,st.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,rt]=pt(st,O+b(ht,-.036,.051),-1.12);nt.origin.set(it,tt-.052,rt);let ct=1/0;for(let bt=0;bt<X.count;bt+=3)ot.setFromAttributeAndIndices(X,bt,bt+1,bt+2),nt.intersectTriangle(ot.a,ot.b,ot.c,!1,et)&&(ct=Math.min(ct,et.distanceTo(nt.origin)));if(!Number.isFinite(ct))continue;nt.at(ct,Y);const[dt,mt]=pt(st,O,b(ht,-1.026,-1.011));T(Y.x,Y.y,Y.z,dt,tt,mt,.0038,.002);for(let bt=0;bt<8;bt++){const Gt=(bt+ht())*.096,Mt=t0(ht,2).multiplyScalar(b(ht,.83,1.38));Me(c,Y.x+Gt*(dt-Y.x),Y.y+Gt*(tt-Y.y),Y.z+Gt*(mt-Y.z),b(ht,.33,2.18),bt*2.4,ht()*6,b(ht,.029,.046),Mt)}const xt=4+Math.floor(4*ht());for(let bt=0;bt<xt;bt++){const Gt=2.4*bt,Mt=.025*Math.sqrt(bt/xt),[wt,qt]=pt(st,O+Mt*Math.cos(Gt),-1.036),Dt=tt+Mt*Math.sin(Gt);T(dt,tt,mt,wt,Dt,qt,.0016,.001);const ut=b(ht,.89,1.38);Me(p,wt,Dt,qt,b(ht,.69,1.84),b(ht,-.43,1.44),Gt,b(ht,.016,.027),new me(.46*ut,.61*ut,1.04*ut))}}}{const D=st,L=Zt(21962287),X=Zt(2287591),J=new _s(1,4),Y=J.getAttribute("position"),et=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.66);for(let tt=0;tt<Y.count;tt++){const it=Y.getX(tt),rt=Y.getY(tt),ct=Y.getZ(tt),dt=.018*Math.sin(7*it+9*ct+5*rt),mt=1-.24*Ve.smoothstep(rt,-.36,.91),[xt,bt]=pt(D,-1-.035*rt+et(it)*(.251+dt)*mt,-.43+et(ct)*(.134+dt)*mt);Y.setXYZ(tt,xt,.815+et(rt)*(.462+dt)-.044*it+.028*ct,bt)}J.computeVertexNormals(),v.push(J);const $=J.getAttribute("normal"),U=new at,Q=new at,Z=new at,lt=new at,ht=new at,nt=new at,ot=new Y0,O=new Is;for(let tt=0;tt<Y.count;tt+=3){O.setFromAttributeAndIndices(Y,tt,tt+1,tt+2),Z.fromBufferAttribute($,tt);const it=-Z.x*D.cx-Z.z*D.cz,rt=.18+.82*Ve.smoothstep(it,-.45,.68),ct=Math.floor(O.getArea()*rt*2950*Math.sqrt(G)+L());for(let dt=0;dt<ct;dt++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(Z.y)>.94&&lt.set(1,0,0),lt.cross(Z).normalize().applyAxisAngle(Z,L()*Math.PI);const mt=Ve.smoothstep(U.y+b(L,-.108,.108),.68,1.32),xt=Ve.smoothstep(.55*Z.y+.36*it+b(X,-.42,.42),-.25,.93),bt=t0(L,2).multiplyScalar(b(L,.58,1.12)+.72*xt+.19*mt);bt.r*=1.08+.34*xt,bt.b*=.61,U.y>1.17&&L()<.1&&bt.setRGB(.37,.13,.036);for(const Gt of[-1,1]){ht.copy(lt).multiplyScalar(Gt).applyAxisAngle(Z,b(X,-.51,.51)).addScaledVector(Z,b(L,.26,1.08)),ht.y+=b(L,-.27,.31)+.54*mt,ht.normalize(),nt.crossVectors(ht,Z).normalize().applyAxisAngle(ht,b(L,-.78,.78)),ot.makeBasis(nt,ht,Q.crossVectors(nt,ht));const Mt=b(L,.03,.051+.007*mt)*(.93+.18*xt)*Ve.smoothstep(U.y,.39,.49);ot.scale(Q.set(Mt*b(X,.68,1.05),Mt,Mt)).setPosition(U),c.add(ot,bt.clone().multiplyScalar(b(L,.64,1.26)))}}}}const P1=[-138.08,90.62],Oc=[-137.92,92.25];n0(...P1,...Oc,1.44,.8,0,0,!0);for(const D of Au)n0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,L],radius:X,height:J}of qu){const Y=Math.max(2,Math.round((J-X)/(X*.4)));for(let et=0;et<Y;et++)W(D,X*.8+(J-X*1.65)*et/(Y-1),L,X*(.88+.12*Math.sin(Math.PI*(et+.6)/Y)),230,0,h,.085);j.push({x:D,z:L,r:X*.8})}for(const D of Iu)D.pollard?Ie(...D.at,D.height,D.crown,!0):_e(...D.at,D.height,D.crown,D.lean);for(const D of Su)n0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,L],radius:X,height:J}of Fr.cypresses){const Y=Fr.soil,et=Math.round(J/(X*.55));T(D,Y,L,D,Y+J*.5,L,.05,.035);for(let $=0;$<et;$++){const U=$/(et-1);W(D,Y+X+(J-X*1.8)*U,L,X*(.8+.3*Math.sin(Math.PI*Math.min(1,U*.9+.12))),420,0,c,.055)}}for(const{at:[D,L],radius:X}of Fr.geraniums)W(D,Fr.soil+X*.75,L,X,190,0,h,.1);const es=Zt(2680);for(const D of Yu){const L=new Fs(D.path.map(Y=>new at(...Y)));for(let Y=0;Y<12;Y++){const et=L.getPoint(Y/12),$=L.getPoint((Y+1)/12);T(et.x,et.y,et.z,$.x,$.y,$.z,.03-Y*.0018,.0282-Y*.0018)}const[X,J]=D.out;for(let Y=0;Y<D.leaves*G;Y++){const et=Math.pow(es(),.75),$=L.getPoint(et),U=es()*Math.PI*2,Q=D.spread*Math.sqrt(es())*(.65+.35*Math.sin(et*23)),Z=Math.cos(U)*Q,lt=es()*Math.min(.42,D.spread*.7),ht=$.x-J*Z+X*lt,nt=$.y+Math.sin(U)*Q,ot=$.z+X*Z+J*lt;nt<.55||(es()<D.pink?Me(g,ht,nt,ot,es()*6,es()*6,es()*6,b(es,.05,.08),Co(es)):Me(h,ht,nt,ot,es()*6,es()*6,es()*6,b(es,.1,.16),t0(es)))}}{const D=Zt(220654),L=Zt(220454),X=(U,Q,Z)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,Z,Z*.5),Q),J=new at,Y=(U,Q,Z=!1,lt=1)=>{X(U,Q,.004);const ht=L()*Math.PI*2,nt=Math.ceil(5*Math.sqrt(G));for(let ot=0;ot<nt;ot++){J.lerpVectors(U,Q,(ot+.55)/nt);for(let O=0;O<3;O++){const tt=t0(L,2).multiplyScalar(lt*b(L,.86,1.48));tt.r*=1.18,Me(h,J.x,J.y,J.z,b(L,.51,1.83),ht+2.094*O+1.04*ot,b(L,-.54,.54),b(L,.075,.138),tt)}}if(Z){const ot=new me(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),Me(p,J.x,J.y,J.z,b(L,.4,1.6),ht+2.4*O,.18,b(L,.023,.035),ot.clone().multiplyScalar(b(L,.81,1.25)))}},{inset:et,height:$=.9}=Lr;for(const U of Lr.edges){const{len:Q,point:Z}=tn[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=b(D,.12,.28)){const[nt,ot]=Z(ht,et+b(D,-.16,.16)),O=new at(nt,Io+$-.17,ot),tt=U===6?Q-ht:U===7?ht:2,it=.27+.73*Ve.smoothstep(tt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*D(),ct=X(O,O.clone().add(new at(.03,(.16+rt)*it,.01)),.009);for(let dt=0;dt<6;dt++){const mt=dt*2.4+ht,xt=dt%2===0,bt=xt?O.clone().lerp(ct,.26+.1*dt):ct,Gt=bt.clone().add(new at(.13*Math.cos(mt),(b(D,.04,.19)+(xt?.06:0))*it,.13*Math.sin(mt)));Y(bt,Gt,!1,xt?.66:.93)}}}for(const U of vo.shrubs){if(U.kind!=="oleander")continue;const[Q,Z]=U.at,lt=U.scale,ht=new at(Q,Io-.02,Z);for(let nt=0;nt<11;nt++){const ot=nt*2.4,O=lt*b(D,.06,.36),tt=X(ht,new at(Q+O*Math.cos(ot),Io+lt*b(D,.89,1.33),Z+O*Math.sin(ot)),.017);q(tt.x,tt.y,tt.z,.16*lt,1.15);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=lt*b(D,.09,.27),dt=tt.clone().add(new at(ct*Math.cos(rt),lt*b(D,.05,.3),ct*Math.sin(rt)));Y(tt,dt,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:Z}=tn[U],lt=Zt(220600+U),ht=(nt,ot,O)=>{const[tt,it]=Q(U===2?Z-nt:nt,et+ot);return new at(tt,Io+O,it)};for(let nt=0;nt<15;nt++){const ot=nt*2.4,O=.2+.046*nt,tt=X(ht(.62,0,O-.09),ht(.5,.14*Math.sin(ot),O+.052),.008);for(let it=0;it<6;it++){const rt=O+b(lt,.08,.23);Y(tt,ht(b(lt,.43,.55),b(lt,-.21,.21),rt))}}}}{const D=Zt(22060409),L=Zt(22060410),X=(wt,qt,Dt,ut)=>{const[St,zt]=tn[wt].point(qt,Dt);return new at(St,Io+ut,zt)},J=(wt,qt,Dt)=>(T(wt.x,wt.y,wt.z,qt.x,qt.y,qt.z,Dt,Dt*.65),qt),Y=new me(.75,.031,.038),et=new me(.51,.57,.96),$=(wt,qt,Dt,ut,St)=>{J(wt,qt,.0045);const zt=Math.ceil(5*Math.sqrt(G)),Bt=new at,Lt=t0(L,L()<.55?2:1).multiplyScalar(b(L,.79,1.46));Lt.r*=1.31,Lt.g*=.77;for(let Yt=0;Yt<zt;Yt++){Bt.lerpVectors(wt,qt,(Yt+.7)/zt);for(const le of[-1,1])Me(c,Bt.x,Bt.y,Bt.z,ut+b(L,-.46,.46),Dt+le*b(L,.31,1.22),b(L,-.55,.55),b(L,.068,.099),Lt.clone().multiplyScalar(b(L,.83,1.32)));St&&Yt>=zt-3&&Me(p,Bt.x,Bt.y,Bt.z,b(L,.64,1.66),Dt+b(L,-1.3,1.3),Yt*1.4,b(L,.025,.046),St)}};for(const[wt,qt,Dt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:ut,dz:St}=tn[wt],zt=Math.atan2(-St,ut),Bt=X(wt,qt,.43,b(D,.27,.51)),Lt=J(Bt,X(wt,qt,.075,b(D,.213,.285)),.011),Yt=b(D,-.074,.074),le=J(Lt,X(wt,qt+Yt,-.104,.182),.008);for(const ie of[-1,0,1]){const je=qt+Yt+ie*b(D,.062,.126),$e=.06+Dt+(ie===0?0:b(D,.015,.074));$(le,X(wt,je,-.15,$e),zt+ie*.75,b(D,1.43,2.46)+(.075-Dt)*4)}}const U=vo.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[Q,Z]=U.at,lt=Zt(22061125),ht=new at(Q,Io-.02,Z);for(let wt=0;wt<11;wt++){const qt=wt*2.4,Dt=b(lt,.1,.355),ut=b(lt,1.31,1.87),St=(Yt,le)=>new at(Q+Yt*Math.cos(qt),Io+le,Z+Yt*Math.sin(qt)),zt=J(ht,St(Dt*.45,.79),.023),Bt=J(zt,St(Dt,ut-.3),.015),Lt=J(Bt,St(Dt*.91,ut),.009);for(let Yt=0;Yt<12;Yt++){const le=Bt.clone().lerp(Lt,Yt/11),ie=qt+Yt*2.4,je=b(lt,.1,.207),$e=le.clone().add(new at(je*Math.cos(ie),b(lt,.033,.208),je*Math.sin(ie)));$(le,$e,Math.PI/2-ie,b(lt,.46,1.53),Yt>5&&lt()<.26?Y:void 0)}}const nt=tn[16],ot=Math.atan2(nt.dz,-nt.dx),O=(wt,qt,Dt=.32)=>X(16,nt.len+wt,Dt,qt);let tt=O(.37,-.02);const it=Zt(22060438);for(let wt=1;wt<=11;wt++){const qt=1.91*(wt+b(it,-.23,.16))/11,Dt=tt;tt=J(Dt,O(.37+.063*Math.sin(wt*1.6),qt),.026-.0014*wt);for(let ut=0;ut<5;ut++){const St=(wt*5+ut)*2.4,zt=b(it,.68,1),Bt=Dt.clone().lerp(tt,b(it,.08,.97)),Lt=.37+.215*zt*Math.cos(St),Yt=.39+.133*zt*Math.sin(St),le=Math.min(1.95,Bt.y-Io+b(it,.06,.26)),ie=O(Lt,le,Yt);$(Bt,ie,ot+St,.81);for(const je of[-1,1]){const $e=O(Lt+je*b(it,.036,.084),Math.min(2.04,le+b(it,-.075,.174)),Yt+b(it,-.035,.047));$(ie,$e,ot+St+je*.83,b(it,.48,1.88),wt>3&&it()<.44?et:void 0)}}}for(let wt=1;wt<=9;wt++){const qt=.37-.16*wt;tt=J(tt,O(qt,2.025+.024*Math.sin(wt)),.011);for(let Dt=0;Dt<5;Dt++){const ut=O(qt+b(D,-.11,.08),b(D,1.78,2.04),b(D,.285,.47));$(tt,ut,ot+b(D,-1.51,1.51),2.16,D()<.24?et:void 0)}}const rt=Zt(22060960),ct=Zt(22060961),dt=O(.54,-.025,.59),mt=new me(.93,.92,.92);for(const[wt,qt,Dt,ut]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=J(dt,O(wt,qt,Dt),.012+.018*ut);q(St.x,St.y,St.z,ut*.72,1.23);const zt=b(rt,-.087,.085);for(let Bt=0;Bt<17;Bt++){const Lt=Bt*2.4+qt*7,Yt=b(rt,-.6,1),le=ut*Math.sqrt(1-Yt*Yt)*b(rt,1.04,1.38),ie=O(wt+le*Math.cos(Lt)+zt*Yt,qt+ut*Yt*1.38,Dt+le*Math.sin(Lt)),je=qt>.36&&rt()<(qt>1?.64:.29);if($(St,ie,ot+Lt,b(rt,.48,1.54),je?rt()<.35?mt:et:void 0),je&&Yt>-.35){const $e=ie.clone().sub(St).normalize(),Ke=ct()<.42?4:2;for(let ze=0;ze<Ke;ze++){const Oe=Lt+ze*2.4,s0=ie.clone().addScaledVector($e,b(ct,.024,.041));s0.x+=.021*Math.cos(Oe),s0.z+=.021*Math.sin(Oe),s0.y+=b(ct,-.012,.012),J(ie,s0,.0018),Me(p,s0.x,s0.y,s0.z,b(ct,.62,1.63),Oe,b(ct,-.55,.55),b(ct,.028,.042),ct()<.49?mt:et)}}}}const xt=Zt(22040670);for(const{joint:wt,side:qt,node:Dt}of Te){const ut=wt.y>3.81,St=wt.y<2.87,zt=qt<0?.024:-.114,Bt=J(wt,Dt(zt,wt.y+.063,.28),.013);if(ut||St){const Lt=J(Bt,Dt(.16,wt.y+.034,.47),.009),Yt=ut?.134:.107;q(Lt.x,Lt.y,Lt.z,Yt,.92);for(let le=0;le<19;le++){const ie=le*2.4,je=Dt(.21+.162*Math.cos(ie),wt.y+b(xt,-.034,.144),.52+.172*Math.sin(ie));$(Lt,je,ie,b(xt,.5,1.79))}}for(let Lt=0;Lt<12;Lt++){const Yt=b(xt,-.052,.207),le=ut||St?b(xt,.064,.42):zt+b(xt,-.032,.022),ie=Dt(le,wt.y+Yt,b(xt,.35,.62));J(Bt,ie,.005);const je=Math.ceil(8*Math.sqrt(G)),$e=(ut||wt.y>3.46||St)&&xt()<(ut?.72:.28),Ke=Lt*2.4;for(let ze=0;ze<je;ze++){const Oe=Bt.clone().lerp(ie,(ze+.72)/je);Me(c,Oe.x,Oe.y,Oe.z,b(L,.48,1.91),Ke+2.4*ze,b(L,-.63,.63),b(L,.058,.088),t0(L,1)),ze%2===0&&Me(c,Oe.x,Oe.y,Oe.z,b(L,.9,2.19),Ke+2.4*ze+Math.PI,b(L,-.55,.55),b(L,.059,.087),t0(L,2)),$e&&ze>=je-3&&Me(g,Oe.x,Oe.y,Oe.z,L()*6,Ke+2.4*ze,L()*6,b(L,.04,.059),Co(L))}}}const bt=Zt(22060755),Gt=X(0,.47,.48,-.025),Mt=J(Gt,X(0,.38,.44,.31),.024);for(const[wt,qt,Dt,ut]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=J(Mt,X(0,Math.max(.09,wt*.82),.22,Math.max(.3,Dt*.83)),.014),zt=J(St,X(0,wt,qt,.27+Math.max(0,Dt*.66)),.009),Bt=J(zt,X(0,wt,qt,Dt),.007);for(let Lt=0;Lt<12;Lt++){const Yt=Lt<4?St.clone().lerp(zt,(Lt+1)/4):zt.clone().lerp(Bt,(Lt-3)/8),le=Lt*2.4+wt*3,ie=b(bt,.086,.164),je=Yt.clone().add(new at(ie*Math.cos(le),b(bt,-.095,.17),ie*Math.sin(le)));if(je.y<Io+.17&&(qt<0?je.x=Math.max(je.x,X(0,wt,-.085,0).x):je.z=Math.max(je.z,X(0,-.09,qt,0).z)),$(Yt,je,le,b(bt,.46,2.43)),bt()<ut){const $e=Co(bt);for(let Ke=0;Ke<5;Ke++){const ze=Yt.clone().lerp(je,.6+.1*Ke);Me(g,ze.x,ze.y,ze.z,bt()*6,Ke*2.4,bt()*6,b(bt,.038,.064),$e)}}}}}const Hc=new rc(1,1,2,6),Yc=Hc.getAttribute("position");for(let D=0;D<Yc.count;D++){const L=Math.floor(D/3)/6,X=Yc.getX(D)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Yc.setXYZ(D,X,L,-.19*L*L+.018*Math.abs(X))}Hc.computeVertexNormals();{const D=Zt(29742363),L=Zt(22012972),X=(it,rt,ct)=>{const[dt,mt]=pt(qe,it,rt);return new at(dt,ct,mt)},J=(it,rt)=>it+rt>2.45&&it-rt<4.27||it+rt>6.31&&it-rt<8.11,Y=new at,et=Math.round(6+7*G);for(const it of bc){const rt=it>6?.713:it<3?.69:.644;for(const ct of[-.3,0,.3]){const dt=it+ct,mt=J(dt,.32)?.968:1.015,xt=X(dt,mt,.316),bt=X(dt,mt,b(D,.363,.384)),Gt=X(dt+b(D,-.033,.033),mt,b(D,.495,.527));T(xt.x,xt.y,xt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Gt.x,Gt.y,Gt.z,.012,.007);const Mt=b(D,.83,1.27),wt=rt+b(D,-.018,.023)+(dt>7.59?.084:0);for(const[qt,Dt,ut]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[wt,.975,2]]){const St=qt<.48?bt:Gt;for(const zt of[-.154,-.052,.052,.154]){const Bt=dt+zt+b(D,-.022,.022),Lt=X(Bt,Dt+b(D,-.014,.014),qt+b(D,-1,1)*(ut?.031:.008));T(St.x,St.y,St.z,Lt.x,Lt.y,Lt.z,.0045,.0017);const Yt=L()*Math.PI*2;for(let le=0;le<et;le++){Y.lerpVectors(St,Lt,b(L,.59,1));const[ie,je]=ve(qe,Y.x,Y.z),Ke=J(ie,.17)?Dt>1.1?.498-Y.y:1.111-je:1.34-je,ze=.89*Math.min(je-.797,Ke),Oe=b(L,.095,.133)*Math.pow(.5/G,.27),s0=t0(L,2).multiplyScalar(Mt*(.77+.21*ut)*b(L,.78,1.33));s0.r*=1.27;const d0=ut?b(L,.61,1.98)-.14*ut:b(L,.62,1.69);Me(c,Y.x,Y.y,Y.z,d0,Yt+le*2.4,b(L,-.44,.44),Math.min(Oe,ze,(Y.y-.322)*(ut?2.35:4.45)),s0)}}}}}const $=(it,rt,ct,dt,mt)=>{const xt=X(rt,ct,dt);return T(it.x,it.y,it.z,xt.x,xt.y,xt.z,mt,mt*.72),xt},U=Zt(31722974),Q=Zt(31712363),Z=(it,rt,ct,dt,mt)=>{const xt=$(it,rt,ct,dt,.014);for(let bt=0;bt<10;bt++){const Gt=it.clone().lerp(xt,b(U,.44,1)),[Mt,wt]=ve(qe,Gt.x,Gt.z),qt=bt*2.4+b(U,-.4,.4),Dt=$(Gt,Mt+Math.cos(qt)*mt,Ve.clamp(wt+Math.sin(qt)*.096,.948,J(Mt,.32)?.961:1.159),Gt.y+b(U,-.09,.155),.004),ut=Dt.y>1.41&&Q()<.33,St=b(Q,.109,.151)*(ut?.82:1),zt=b(Q,.69,1.22),Bt=7+Math.round(2*G);for(let Lt=0;Lt<Bt;Lt++){const Yt=qt+(Lt+b(Q,-.17,.17))*Math.PI*2/Bt,le=ut?t0(Q,2).multiplyScalar(1.63):new me(.039,.095,.058);le.multiplyScalar(zt*b(Q,.78,1.25));const ie=b(Q,1.05,2.07)-(ut?.54:0);Me(u,Dt.x,Dt.y,Dt.z,ie,Yt,b(Q,-.19,.19),St*b(Q,.81,1),le)}}},lt=$(X(5.773,1.144,.316),5.773,1.144,.64,.047),ht=$(lt,6.045,.942,.918,.037),nt=$(ht,5.893,1.104,1.18,.028),ot=$(nt,5.985,1.077,1.57,.022),O=$(ht,6.264,.96,1.21,.025),tt=$(O,6.372,.951,1.568,.019);Z(lt,5.59,1.079,.844,.134),Z(ht,5.648,1.04,.939,.121),Z(nt,5.664,1.096,1.369,.134),Z(ot,5.728,1.109,1.765,.134),Z(ot,6.111,1.026,1.685,.143),Z(tt,6.243,.954,1.831,.132),Z(tt,6.521,.958,1.725,.135),Z(O,6.495,.948,1.324,.127),Z(O,6.124,1.022,1.323,.141)}ne();const yr=hd.find(D=>D.id==="o13");j.push({x:yr.x,z:yr.z,r:.3});const[Ed,Td]=ve(qe,yr.x+Ic[0],yr.z+Ic[1]),Wl=(D,L)=>Math.hypot(D+Ed,L-Td)-.28,Xc=(D,L)=>D-6.46-.75*Math.max(0,L-2.4);(()=>{const D=Zt(3170755),L=Zt(3170756),X=(Q,Z,lt)=>{const[ht,nt]=pt(qe,-Q,Z);return new at(ht,lt,nt)},J=(Q,Z,lt)=>(T(Q.x,Q.y,Q.z,Z.x,Z.y,Z.z,lt,lt*.43),Z),Y=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],et=Zt(3170180),$=Zt(3169075),U=new at;for(const[Q,Z,lt]of Y){const ht=Z>2.2,nt=J(X(Q,Z,-.009),X(Q,Z,lt*.21),.008),ot=D()*Math.PI*2,O=D()>.45,tt=(it,rt)=>Math.min(rt-1.185-.038*it,Xc(it,rt)*.8,Wl(it,rt),3.36-rt,8.78-it,ht?rt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-rt))-.255);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=b($,.145,.224),dt=Q+Math.cos(rt)*ct,mt=Z+Math.sin(rt)*ct;if(tt(dt,mt)<.044)continue;const xt=J(nt,X(.38*Q+.62*dt,.38*Z+.62*mt,lt*b($,.28,.56)),.005),bt=J(xt,X(dt,mt,b($,.016,.082)),.003),Gt=Math.ceil(12*Math.sqrt(G));for(let Mt=0;Mt<Gt;Mt++){U.lerpVectors(xt,bt,(Mt+$())/Gt);const[wt,qt]=ve(qe,U.x,U.z),Dt=Math.min(.85*tt(-wt,qt),U.y+.024,b($,.072,.127));if(Dt<.023)continue;const ut=t0($,2).multiplyScalar(b($,.36,.73));ut.g*=.79,Me(u,U.x,U.y,U.z,b($,.75,2.61),rt+Mt*2.4,$()-.5,Dt,ut)}}for(let it=0;it<10;it++){const rt=ot+it*2.4,ct=Q<7&&Z<1.68&&it%3===1,dt=b(D,.128,.215)+(ct?.058:0),mt=Q+dt*Math.cos(rt),xt=Math.max(6.53,ht?mt:Math.min(ct?7.012:6.964,mt)),bt=Math.max(ht?2.17:1.221+.038*xt,Z+dt*Math.sin(rt));if(Wl(xt,bt)<.087||Xc(xt,bt)<.095)continue;const Gt=it%3!==0,Mt=lt*b(D,Gt?.84:.34,Gt?1.09:.71)+(Gt?.031:0),wt=J(nt,X(xt,bt,Mt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(nt,wt,b(L,.19,Gt?.93:.99));const[Dt,ut]=ve(qe,U.x,U.z),St=Math.min(tt(-Dt,ut),U.y);if(St<=.018)continue;const zt=t0(L,1).multiplyScalar(b(L,.81,1.54));zt.r*=1.61,zt.g*=.81,zt.b*=1.22,Me(u,U.x,U.y,U.z,b(L,.51,2.13),rt+qt*2.4,b(L,-.65,.65),Math.min(.86*St,b(L,.082,.143)),zt)}if(L()<(Gt?O?.97:.82:.45)){const qt=(O?new me(1.35,.238,1.34):new me(.89,.104,.91)).multiplyScalar(b(L,.78,1.04)),Dt=b(L,.024,.037);Me(p,wt.x,wt.y,wt.z,b(L,.12,.66),rt,b(L,-.46,.46),Dt,qt.clone().multiplyScalar(.31));for(let ut=0;ut<4;ut++){const St=rt+1.57*ut,zt=Dt*.44,Bt=Ve.smoothstep(Math.cos(St+3*xt-2*bt),.12,.92),Lt=qt.clone().lerp(new me(1.92,.94,1.72),.86*Bt);Me(p,wt.x+zt*Math.sin(St),wt.y+.011,wt.z+zt*Math.cos(St),b(et,.41,1.19),St,.25,Dt*.66,Lt.multiplyScalar(b(et,.76,1.35)))}(ct||it%4===1)&&et()>.29&&(U.lerpVectors(nt,wt,b(et,.68,.83)),Me(p,U.x,U.y,U.z,b(et,.21,.73),rt,.35,b(et,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Zt(31692207);for(const[L,X,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[Y,et]=pt(qe,-L,X);T(Y,-.018,et,Y,.11,et,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+b(D,.12,.24),Z=$*2.4,lt=qe.cx*Math.sin(Z)+qe.cz*Math.cos(Z),ht=-qe.ax*Math.sin(Z)-qe.az*Math.cos(Z),nt=Math.min(lt<0?(X-2.13)/-lt:1,ht<.75*Math.max(lt,0)?Xc(L,X)/(.75*Math.max(lt,0)-ht):1),ot=Math.min(J*b(D,.81,1.06),nt*.81);Xo.set(Q,Z,b(D,-.24,.24),"YXZ"),J0.compose(jo.set(Y,.104-.06*U,et),ns.setFromEuler(Xo),Q0.set(ot*1.94,ot,ot));const O=new me(.126,.227,.181).lerp(new me(.095,.12,.048),U**3);f.add(J0,O.multiplyScalar(b(D,.68,1.34)))}}}const Ll=new so(A0.geo,t.leaves),Rl=new so(A0.geo,t.leaves),Cl=new so(D4(),t.bracts,!1),Mr=new so(new _s(1),t.bracts,!1),jd=(D,L,X,J)=>{const Y=new Ds().setFromEuler(new ac(L,X,0,"YXZ")),et=D.x*11+D.z*7,$=(U,Q,Z,lt,ht,nt,ot,O,tt)=>{jo.set(Q,Z,lt).multiplyScalar(J).applyQuaternion(Y).add(D),ns.setFromAxisAngle(Q0.set(0,1,0),ht).premultiply(Y),U.add(J0.compose(jo,ns,Q0.set(nt,ot,O).multiplyScalar(J)),tt)};$(p,0,.11,0,et,.29,.2,.29,new me(.187,.004,.018));for(let U=0;U<5;U++){const Q=et+U*Math.PI*2/5,Z=Math.sin(3*Q);$(Cl,0,0,0,Q,.953+.047*Z,.95+.21*Math.cos(Q),.98+.063*Z,new me(.8,.017,.032).multiplyScalar(.93+.21*Z))}$(Mr,0,.016,0,0,.143,.097,.143,new me(.18,.003,.012)),$(Mr,0,.397,0,0,.046,.47,.046,new me(.97,.12,.043));for(let U=0;U<12;U++){const Q=et+U*2.4;$(Mr,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new me(1.26,.13,.034):new me(1.42,.77,.088))}};for(const[D,L]of k4.entries()){const X=E?.8:G,J=Zt(31692017+D),Y=St=>.29+.71*Ve.smoothstep(St,.55,1.13),et=Zt(31692207+D),$=Zt(22073169+D),U=Zt(31691701+D),Q=Zt(3169123+D),Z=new at,lt=new at,ht=new at,nt=L.map(([St,zt])=>new L0(St,zt)),ot=nt.slice(1).map((St,zt)=>St.clone().sub(nt[zt]).normalize()),O=nt.map((St,zt)=>{const Bt=ot[Math.max(zt-1,0)],Lt=ot[Math.min(zt,ot.length-1)],Yt=1/(1+Bt.dot(Lt));return new L0(-Bt.y-Lt.y,Bt.x+Lt.x).multiplyScalar(Yt)}),tt=[{p:nt[0],offset:O[0],s:0}];let it=0;for(let St=0;St<ot.length;St++){const zt=nt[St].distanceTo(nt[St+1]),Bt=Math.ceil(zt/.094);for(let Lt=1;Lt<=Bt;Lt++)tt.push({p:nt[St].clone().lerp(nt[St+1],Lt/Bt),offset:O[St].clone().lerp(O[St+1],Lt/Bt),s:it+zt*Lt/Bt});it+=zt}const rt=Zt(31690344+D),ct=Array.from({length:Math.ceil(it/.54)+2},()=>rt()),dt=tt.map(({s:St})=>{const zt=St/.54,Bt=Math.floor(zt),Lt=Ve.lerp(ct[Bt],ct[Bt+1],Ve.smoothstep(zt-Bt,0,1));return{open:Lt,height:.491+Lt**3*(D?.104:.152)+b(rt,-.014,.024),lean:b(rt,-.025,.025)}}),mt=Zt(31690917+D),xt=Zt(31690918+D),bt=(St,zt,Bt,Lt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,Lt,z);for(let St=1;St<tt.length;St+=2+Math.floor(3*mt())){const{p:zt,offset:Bt,s:Lt}=tt[St],Yt=Bt.clone().normalize(),le=(Oe,s0,d0)=>{const c0=Ve.clamp(Oe,-Lt-.038,it-Lt+.038);return new at(zt.x+c0*Yt.y+s0*Yt.x,d0,zt.y-c0*Yt.x+s0*Yt.y)},ie=le(0,b(mt,-.072,.072),.442),je=le(b(mt,-.057,.057),b(mt,-.082,.082),b(mt,.5,.6)),$e=b(mt,.025,.041);bt(ie,je,$e,$e*.84);const{open:Ke,height:ze}=dt[St];for(let Oe=0;Oe<5;Oe++){const s0=Oe*2.4+Lt+b(mt,-.52,.52),d0=Math.sin(s0),c0=Math.cos(s0),f0=le(d0*.146,c0*.138,b(mt,.558,.711)),w0=le(d0*.251,c0*.164,b(mt,.946,1.075));bt(je,f0,$e*.53,.011),bt(f0,w0,.011,.006);const D0=le(d0*.32-c0*.091,c0*.22+d0*.063,Math.max(.539,ze+b(xt,-.04,.226)));bt(f0,D0,.009,.004);for(let Z0=0;Z0<2;Z0++){const lo=f0.clone().lerp(D0,b(xt,.48,1)),os=b(xt,.155,.262)*(Z0===0||c0>0?1:-1),pa=d0*.287+b(xt,-.19,.18),kr=le(pa,os,Math.max(.515,D0.y+b(xt,-.166,.123)));if(bt(lo,kr,.005,.002),xt()<Ke*.37)continue;const zr=Math.ceil((16-5*Ke)*Math.sqrt(X));for(let ua=0;ua<zr;ua++){const dn=lo.clone().lerp(kr,b(xt,.29,1)),Wd=Math.min(dn.y-.468,b(xt,.061,.103)),Ld=b(xt,.48,2.79),Rd=xt()-.5,$l=t0(xt,2).multiplyScalar(b(xt,.18,.47)).lerp(new me(.036,.039,.027),.41);if(E){const Cd=-(Yt.x*qe.ax+Yt.y*qe.az)*os;if(J()>(Cd>.02?1:.61))continue;$l.multiplyScalar(Y(dn.y))}Me(c,dn.x,dn.y,dn.z,Ld,s0+ua*2.4,Rd,Wd,$l)}}}}const Gt=new as(2,2,2,tt.length-1,8,8).toNonIndexed(),Mt=Gt.getAttribute("position"),wt=new Float32Array(Mt.count);for(let St=0;St<Mt.count;St++){const zt=Math.round((Mt.getX(St)+1)*.5*(tt.length-1)),{p:Bt,offset:Lt,s:Yt}=tt[zt],le=.5*(Mt.getY(St)+1),ie=Mt.getZ(St),je=Math.min(Yt,it-Yt);wt[St]=je;const $e=1-Ve.smoothstep(je,0,.32),Ke=Ve.smoothstep(le,0,.28),{height:ze,lean:Oe,open:s0}=dt[zt],d0=ze+.042*ie*ie+ie*(Oe+.034*s0),c0=.134+Oe*(1-le)+Ke*(.109+.015*Math.sin(8*Yt+2*ie)+.012*Math.sin(25*Yt+9*le)-.029*le**7),f0=c0*Math.sqrt(Math.max(0,1-ie*ie))*$e,w0=(D===0&&Yt<it*.5?.098:.153)*(1-Ve.smoothstep(je,0,.68)),D0=Yt<it*.5?w0-f0:f0-w0,Z0=Yt<it*.5?ot[0]:ot[ot.length-1],lo=1.382+.031*Math.sin(3.42*Yt+D)+.022*Math.cos(10*Yt+ie)-.054*ie**6-.046*$e;Mt.setXYZ(St,Bt.x+Z0.x*D0+Lt.x*ie*c0,d0+(lo-d0)*le,Bt.y+Z0.y*D0+Lt.y*ie*c0)}Gt.computeVertexNormals(),v.push(Gt);const qt=new Is,Dt=new at,ut=new at;for(let St=0;St<Mt.count;St+=3){qt.setFromAttributeAndIndices(Mt,St,St+1,St+2),qt.getNormal(Dt);const zt=-(Dt.x*qe.ax+Dt.z*qe.az),Bt=zt>.63&&Math.abs(Dt.y)<.69&&Math.min(wt[St],wt[St+1],wt[St+2])>.28,Lt=Math.floor(qt.getArea()*(Dt.y<-.6||zt<-.33?154:694)*X+et());for(let Yt=0;Yt<Lt;Yt++){ut.lerpVectors(qt.a,qt.b,et()).lerp(qt.c,1-Math.sqrt(et()));const le=.5+.3*Math.sin(4*ut.x+6*ut.z)+.2*Math.cos(10*ut.z+7*ut.x),ie=Math.sin(14*ut.x+7*ut.z-13*ut.y),je=et()<.067+.12*le+.163*Math.max(0,Dt.y),$e=Oo(ut,je,et(),!0),Ke=Bt?Go(ut):0;$e.multiplyScalar((.27+.47*ut.y)*(.52+.86*le)*(.92+.15*ie)*(1-.44*Ke));const ze=Bt?Math.cos(8*ut.x-10*ut.z+5*ut.y)*Math.sin(14*ut.y+6*ut.z):0,Oe=(je?.84:1.79)+.44*ie+b(et,-.61,.61)+ze*.45,s0=Math.atan2(Dt.x,Dt.z)+.78*ie+b(et,-.89,.89),d0=Math.min(ut.y-.47,(je?b(et,.028,.066):b(et,.039,.087))*(1-.39*Ke)),c0=b(et,-.93,.93);if(E&&$e.multiplyScalar(Y(ut.y)),(!E||je||zt>.43||Dt.y>.46||J()<.36)&&Me(zt>.43||je?A0:c,ut.x,ut.y,ut.z,Oe,s0,c0,d0,$e),Bt&&ut.y>.604&&ut.y<1.34){ut.y>.68&&ut.y<1.23&&Q()<.048+.19*Ke&&Ho(ut,Dt,!0,Q);const f0=U()<.5?-1:1,w0=U()<.41?2:1;for(let D0=0;D0<w0;D0++){const Z0=f0*(D0?-1:1)*b(U,1.08,2.77);Z.set(0,1,0).projectOnPlane(Dt).normalize().applyAxisAngle(Dt,Z0).addScaledVector(Dt,b(U,.44,.91)).normalize(),lt.crossVectors(Z,Dt).normalize().applyAxisAngle(Z,b(U,-.52,.52)),ht.crossVectors(lt,Z);const lo=b(U,.044,.093)*(1-.47*Ke)*(1+.21*ze);J0.makeBasis(lt,Z,ht).scale(Q0.set(lo*b(U,.76,1.34),lo,lo*(1+.38*ie))).setPosition(ut);const os=Oo(ut,U()<.11,U(),!0);if(E){if(D0&&lo<.079)continue;os.multiplyScalar(Y(ut.y))}Ll.add(J0,os.multiplyScalar((.38+.4*ut.y)*(.61+.67*le)*(1-.37*Ke)))}}if(Bt&&ut.y>.68&&ut.y<.87&&y0()<.12+.23*ze){const f0=new at(Dt.x*.47,-1,Dt.z*.47).addScaledVector(new at(Dt.z,0,-Dt.x),b(y0,-.69,.69)).normalize(),w0=ut.clone().addScaledVector(f0,b(y0,.068,.139));bt(ut,w0,.0033,.0012);for(let D0=0;D0<6;D0++){const Z0=ut.clone().lerp(w0,(D0+1)/6),lo=f0.clone().applyAxisAngle(Dt,(D0%2?1:-1)*b(y0,.24,1.36)),os=lo.clone().cross(Dt).normalize().applyAxisAngle(lo,b(y0,-.67,.67)),pa=Math.min(b(y0,.042,.086),(Z0.y-.478)*.88);J0.makeBasis(os,lo,os.clone().cross(lo)).scale(Q0.set(pa*b(y0,.84,1.18),pa,pa)).setPosition(Z0),Ls.add(J0,Oo(Z0,!1,y0(),!0).multiplyScalar(E?.78*Y(Z0.y):.78))}}if(!D&&ut.y>1.09&&Dt.y>.26&&$()<.008){const f0=ut.clone().addScaledVector(Dt,.065),w0=Math.atan2(Dt.x,Dt.z),D0=new at(Math.cos(w0),0,-Math.sin(w0)),Z0=ut.clone().lerp(f0,.48).addScaledVector(D0,.009);bt(ut,Z0,.005,.004),bt(Z0,f0,.004,.003);for(const lo of[-1,1]){const os=Z0.clone().addScaledVector(D0,.023*lo).addScaledVector(Dt,.011);bt(Z0,os,.0027,.0014),Me(Rl,os.x,os.y,os.z,1.29,w0+lo*1.24,.18*lo,.043,new me(.092,.137,.046))}jd(f0,b($,.48,1.37),w0,b($,.044,.062))}}}}{const D=a0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,nt,ot)=>[...ve(ke,...pt(D,lt,-nt)),ht,ot],X=Nt([L(3.49,ko-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Zt(31673169),Y=Zt(31673170),et=(lt,ht,nt)=>T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.48,z),$=X.getPoint(.25),U=Nt([[...ve(ke,$.x,$.z),$.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Zt(31672207),Z=Zt(3167391);for(const[lt,ht]of[[X.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[X.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[X.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const nt=Nt([[...ve(ke,lt.x,lt.z),lt.y,.019],...ht.map(([ot,O,tt],it)=>L(ot,O,tt,.016-.003*it))]);for(let ot=0;ot<13;ot++){const O=nt.getPoint((ot+.6)/13),[tt,it]=ve(D,O.x,O.z),[rt,ct]=pt(D,Math.max(1.31,tt+b(Z,-.225,.17)),it-b(Z,.01,.178)),dt=new at(rt,O.y+b(Z,-.1,.236),ct);if(et(O,dt,.005),!(ot<3||Z()<.23))for(let mt=0;mt<Math.ceil(23*G);mt++){const xt=O.clone().lerp(dt,b(Z,.23,1));Me(u,xt.x,xt.y,xt.z,b(Z,.55,2.6),mt*2.4+ot,Z()-.5,b(Z,.056,.108),t0(Z,1).multiplyScalar(b(Z,.58,1.16)))}}}Nt([L(3.57,ko-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...ve(ke,$.x,$.z),$.y,.027]]);for(const[lt,ht]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[X.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[X.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[X.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[X.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const nt=lt.y>2.4,ot=Nt([[...ve(ke,lt.x,lt.z),lt.y,nt?.019:.008],...ht.map(([O,tt],it)=>L(O,tt,tt>3.3?.448:.312,.004+(nt?.014:.004)*(1-(it+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const tt=ot.getPoint((O+1)/(2*ht.length)),[it,rt]=ve(D,tt.x,tt.z),[ct,dt]=pt(D,Math.min(4.47,Math.max(nt?1.27:3.58,it+(O%2?1:-1)*b(Q,.095,.273))),rt-b(Q,.043,.109)),mt=new at(ct,Math.min(4.02,tt.y+b(Q,-.084,.23)),dt);if(et(tt,mt,nt?.006:.003),!nt)continue;const xt=Math.ceil(14*G);for(let bt=0;bt<xt;bt++){const Gt=tt.clone().lerp(mt,(bt+.5)/xt);Me(c,Gt.x,Gt.y,Gt.z,b(Q,.43,2.5),O+bt*2.4,Q()*6,b(Q,.054,.104),t0(Q,1).multiplyScalar(.73)),it<1.72&&bt>=xt-4&&Me(g,Gt.x,Gt.y,Gt.z,Q()*6,bt*2.4,Q()*6,b(Q,.039,.064),Co(Q).multiplyScalar(.68))}}}for(const[lt,ht,nt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const ot=U.getPoint(lt),[O,tt]=ve(D,ot.x,ot.z),it=(ct,dt,mt)=>{const[xt,bt]=pt(D,O+ct,tt-mt);return new at(xt,Math.min(3.34,ot.y+dt),bt)},rt=it(.66*ht,.45*nt,.044);et(ot,rt,.005);for(let ct=0;ct<6;ct++){const dt=it(ht+b(Q,-.11,.11),nt+b(Q,-.13,.09),b(Q,.05,.17));et(rt,dt,.003);for(let mt=0;mt<Math.ceil(9*G);mt++){const xt=rt.clone().lerp(dt,Q());Me(h,xt.x,xt.y,xt.z,b(Q,.78,2.4),mt*2.4+ct,Q()*6.28,b(Q,.067,.106),t0(Q,1))}if(lt>.84)for(let mt=0;mt<5;mt++){const xt=dt.clone().lerp(rt,b(Q,0,.29));Me(g,xt.x,xt.y,xt.z,Q()*6,2.4*mt,Q()*6,b(Q,.041,.063),new me(.58,.038,.171).multiplyScalar(b(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=X.getPoint(.46+.54*lt/22),[nt,ot]=ve(D,ht.x,ht.z),O=(dt,mt,xt)=>{const[bt,Gt]=pt(D,Math.min(4.24,nt+dt),ot-xt);return new at(bt,Math.min(3.36,ht.y+mt),Gt)},tt=lt%3===0?1:-1,it=nt>3.72?.21:.45,rt=O(tt*b(J,.04,.18),b(J,.055,.27),b(J,.025,.075));et(ht,rt,.006);const ct=lt>7&&J()<.35;for(let dt=0;dt<4;dt++){const mt=O(tt*b(J,.13,it),b(J,nt>3?.15:-.14,.52),b(J,.045,.171));et(rt,mt,.003);const xt=Math.ceil(10*G);for(let bt=0;bt<xt;bt++){const Gt=rt.clone().lerp(mt,(bt+.72)/xt);Me(h,Gt.x,Gt.y,Gt.z,b(Y,.45,2.57),bt*2.4+lt,Y()*6.28,b(Y,.064,.105),t0(Y,1)),ct&&bt>=xt-2&&Me(g,Gt.x,Gt.y,Gt.z,Y()*6,bt*2.4,Y()*6,b(Y,.033,.054),Co(Y))}}}}{const D=Zt(317029740),L=(nt,ot,O)=>{const[tt,it]=pt(qe,nt,ot);return new at(tt,O,it)},X=(nt,ot,O)=>(T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,O*.57),ot),J=(nt,ot,O)=>{const tt=D()*Math.PI*2;for(let it=0;it<5;it++){const rt=O?new me(.145,.196,.057):new me(.04,.086,.041);Me(u,nt.x,nt.y,nt.z,b(D,.68,2.19),tt+it*2.4,b(D,-.68,.68),ot*b(D,.67,1.19),rt.multiplyScalar(b(D,.68,1.43)))}},Y=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.58);tt.y+=.082,X(nt,tt,.009),X(tt,ot,.006);for(let it=0;it<9;it++){const rt=it<4?nt.clone().lerp(tt,.19+.2*it):tt.clone().lerp(ot,(it-4)*.25),ct=it*2.4+D(),dt=rt.clone().add(new at(O*Math.cos(ct),b(D,-.105,.146),O*Math.sin(ct)));if(X(rt,dt,.003),J(dt,.125,it>6),J(dt.clone().lerp(rt,.52),.103,!1),it<3||D()<.2)continue;const mt=new me(b(D,.42,.78),.021,b(D,.3,.62));for(let xt=0;xt<Math.ceil(6*Math.sqrt(G));xt++){const bt=dt.clone().lerp(rt,b(D,0,.46));bt.x+=b(D,-.033,.033),bt.z+=b(D,-.032,.032),Me(g,bt.x,bt.y,bt.z,b(D,.33,2.66),xt*2.4,D()*6,b(D,.029,.055),mt.clone().multiplyScalar(b(D,.66,1.34)))}}},et=L(-.152,-1.31,2.285),$=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[nt,ot,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])Y(ot<-1.69?U:et,L(nt,ot,O),.139);for(const[nt,ot,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])Y($,L(nt,ot,O),.115);Y(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let nt=0;nt<17;nt++){const ot=2.4*nt,O=L(-.38,-1.79,.013),tt=X(O,L(-.44-.173*Math.cos(ot),-1.79+.27*Math.sin(ot),b(D,.119,.314)),.007);J(tt,.112,!0),J(tt.clone().lerp(O,.36),.1,!1)}const Q=(nt,ot,O,tt,it)=>{const rt=L(nt,ot,O),ct=X(rt,L(nt+.019,ot-.035,O+.36*it),.023);for(let dt=0;dt<23;dt++){const mt=dt*2.4,xt=tt*b(D,.36,1),bt=L(nt+xt*Math.sin(mt),ot+xt*Math.cos(mt),O+it*b(D,.45,1));X(ct,bt,.006);for(let Gt=0;Gt<4;Gt++)J(bt.clone().lerp(ct,.19*Gt),.105,dt%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),Y(U,L(-.345,-2.351,2.139),.123),Y(U,L(-.426,-1.958,2.43),.154),Y($,L(.224,-.465,2.736),.099);const Z=(nt,ot,O)=>L(nt,ot+C0(-nt),O),lt=Zt(3170175),ht=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.61);tt.y+=b(lt,.024,.079),X(nt,tt,.009),X(tt,ot,.005);const it=Math.ceil(19*Math.sqrt(G));for(let rt=0;rt<it;rt++){const ct=tt.clone().lerp(ot,lt()),dt=Math.min(ct.y-.51,b(lt,.043,.082)),mt=new me(.058,.078,.043).multiplyScalar(b(lt,.27,.94));Me(A0,ct.x,ct.y,ct.z,b(lt,1.37,2.66),O+b(lt,-1.25,1.25),lt()-.5,dt,mt)}};for(let nt=0;nt<9;nt++){const ot=-.52-.371*nt,O=1.77+b(D,-.045,.045),tt=X(Z(ot,O,.455),Z(ot+.05,O-.026,.637),b(D,.021,.038));for(let it=0;it<(nt===5?1:4);it++){const rt=Z(ot+b(lt,-.16,.1),b(lt,1.368,1.465),b(lt,.558,.686));ht(tt,rt,Math.atan2(-qe.cx,-qe.cz))}for(let it=0;it<5;it++){const rt=Z(ot+b(D,-.2,.2),O+b(D,-.22,.24),b(D,.73,.88));X(tt,rt,.014),it%2===0&&J(rt,.078,!1)}}for(let nt=0;nt<5;nt++){const ot=1.57+nt*.099,O=Z(-3.55-.107*Math.sin(nt*.79),ot,.45),tt=X(O,Z(-3.671,ot+b(D,-.074,.074),b(D,.53,.608)),.028);for(let it=0;it<4;it++){const rt=X(tt,Z(b(D,-3.88,-3.61),ot+b(D,-.122,.122),b(D,.69,.79)),.016);it%2&&J(rt,.084,!1);const ct=(nt+D())*Math.PI/5,dt=Z(-3.6-.318*Math.sin(ct),1.775-.315*Math.cos(ct),b(D,.55,.68));X(tt,dt,.007),nt!==2&&it%2&&ht(tt,dt,Math.atan2(-qe.ax,-qe.az));const mt=Math.ceil((nt===2?5:16)*Math.sqrt(G));for(let xt=0;xt<mt;xt++){const bt=dt.clone().lerp(tt,b(D,0,.56));Me(A0,bt.x,bt.y,bt.z,b(D,.32,2.46),xt*2.4,D()-.5,Math.min(b(D,.056,.09),bt.y-.51),t0(D,1).multiplyScalar(b(D,.37,.83)))}}}}for(const D of[Ll,Rl,I0,Ls])for(let L=0;L<D.mats.length;L++)A0.mats.push(D.mats[L]),A0.cols.push(D.cols[L]);w4({deckRow:[x0.x0+.6,m2,x0.z1-.55],hedge:c,flower:p,cores:v,density:G,place:Me,trunk:T});const Nl=new so(Hc,t.fronds);{const D=Zt(22040816),L=(Y,et,$,U,Q)=>{const Z=tn[10],lt=Nt([0,.43,1].map(ht=>{const[nt,ot]=Z.point(Y+Q*ht*ht,et+.065*ht),[O,tt]=ve(ke,nt,ot);return[O,tt,Io-.04+($+.04)*ht,.049-.022*ht]}),x);for(let ht=0;ht<102;ht++){const nt=ht/102,ot=U*b(D,.74,1.05)*(.77+.23*Math.sin(nt*Math.PI)),O=new Y0().makeRotationFromEuler(new ac(-nt*2.68+b(D,-.13,.09),2.4*ht+D()*.19,b(D,-.18,.18),"YXZ"));O.scale(new at(ot*.082,ot,ot)),O.setPosition(lt.getPointAt(1-.18*nt/$));const tt=new me(.27,.32,.085).multiplyScalar(b(D,.71,1.26)*(1-.48*nt));Nl.add(O,tt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const X=Zt(22060625),J=Zt(22040813);for(const Y of[-1,1]){const et=Te.filter(O=>O.side===Y).pop();if(!et)continue;const{joint:$,node:U}=et,Q=Y<0,Z=(O,tt,it)=>(T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,it*.66),tt),lt=Z($,U(-.08,4.03,.54),.021),ht=new at,nt=(O,tt,it)=>{let rt=O;for(const[ct,dt,mt]of tt){const xt=Z(rt,U(ct,dt,mt),it);it*=.76;const bt=8+Math.floor(X()*5);for(let Gt=0;Gt<bt;Gt++){const Mt=rt.clone().lerp(xt,(Gt+X())/bt),wt=(Gt%2?1:-1)*b(X,.11,.26),qt=X()<.35,Dt=dt+b(X,-.17,.17),ut=b(X,.61,.96),St=Z(Mt,U(ct+wt*.42,Math.max(3.92,Dt),ut),.005),zt=Z(St,U(Ve.clamp(ct+wt,Q?-1.1:-.74,.65),Math.max(3.85,Dt+(qt?-.2:.13)),ut+b(X,-.13,.14)),.003),Bt=X()<(Q?.73:.49),Lt=Math.ceil(9*Math.sqrt(G));for(let Yt=0;Yt<Lt;Yt++){const le=(Yt+.83)/Lt;le<.5?ht.lerpVectors(Mt,St,le*2):ht.lerpVectors(St,zt,le*2-1);const ie=2.4*Yt+Gt;for(const je of[ie,ie+Math.PI])Me(h,ht.x,ht.y,ht.z,b(J,.72,2.36),je,b(J,-.61,.61),b(J,.082,.138),t0(J,Yt<Lt/2?1:0));Bt&&Yt>=Lt-3&&Me(g,ht.x,ht.y,ht.z,J()*6,ie,J()*6,b(J,.054,.083),Co(J))}}rt=xt}return rt},ot=nt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=nt(ot,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);nt(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),nt(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),nt(ot,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),nt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else nt(ot,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),nt(ot,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),nt(ot,[[-.08,4.54,.77],[.03,4.79,.68]],.009),nt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const Fl=[0,2,3,0,3,4,0,4,5,0,5,6],Vl=D=>{const L=[];for(let X=0;X<8*D;X+=8)L.push(X,X+1,X+3,X,X+3,X+5,X,X+5,X+7);return L};s.add(Pe.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",E?2:0,B0));const qd=y.reduce((D,L)=>D+L.getAttribute("position").count,0),Zc=y.reduce((D,L)=>D+(L.index??L.getAttribute("position")).count,0);{const D=Zt(22042206);for(const[L,X]of ge){const J=L===-178.87?1:-1,Y=new Ma(1,12,3,0,Math.PI*2,0,Math.PI/2),et=Y.getAttribute("position");for(let $=0;$<et.count;$++){const U=et.getX($),Q=et.getZ($),Z=et.getY($),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*J>0?.335:.224)*U*(1+lt),nt=(Q<0?.157:.216)*Q*(1-lt),ot=.023*Z*Z-.005+.035*lt*(1-Z);et.setXYZ($,.919*ht+.395*nt,ot,-.395*ht+.919*nt)}Y.computeVertexNormals(),Y.translate(L,0,X),y.push(Y),T(L,-.012,X,L+.018,.24,X+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+b(D,-.18,.18),Q=$/17,Z=.045+.061*Q,lt=new me(.16,.21,.071).lerp(new me(.58,.36,.18),Q);jo.set(L+Z*Math.sin(U),.005,X+Z*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Xo.set(ht,U,b(D,-.42,.42),"YXZ"),Q0.set(b(D,.32,.6),(.49-.35*Q)*b(D,.79,1.18),.24),J<0&&Q0.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(J0.compose(jo,ns.setFromEuler(Xo),Q0),lt.multiplyScalar(b(D,.62,1.23)))}}}{const D=Zt(22452679),L=new at(Oc[0]-P1[0],0,Oc[1]-P1[1]).normalize(),X=new at(-L.z,0,L.x),J=new at,Y=new at,et=new at,$=Math.round(17*Math.sqrt(G));for(let U=0;U<$;U++)for(let Q=0;Q<$;Q++){const Z=.656*((Q+b(D,.08,.92))/$-.5),lt=.67+.67*(U+b(D,.08,.92))/$,ht=.003+R0(Z,lt);J.set(P1[0],lt,P1[1]).addScaledVector(X,Z).addScaledVector(L,ht);const nt=D()*Math.PI*2,ot=t0(D,1).multiplyScalar(.75+.58*(lt-.67));for(let O=0;O<3;O++){const tt=nt+O*2.094;Y.copy(X).multiplyScalar(Math.cos(tt)).addScaledVector(L,-b(D,.34,.97)),Y.y=Math.sin(tt)+.22,lt<.74&&(Y.y=Math.abs(Y.y)),Y.normalize(),et.crossVectors(L,Y).normalize().applyAxisAngle(Y,b(D,-.54,.54));const it=b(D,.068,.107);J0.makeBasis(et,Y,Q0.crossVectors(et,Y)).scale(Q0.setScalar(it)).setPosition(J),c.add(J0,ot.clone().multiplyScalar(b(D,.72,1.46)))}}}for(;xr.length<d.mats.length;)xr.push(++Uc);d.geo.setAttribute("aSeed",new ch(Uint16Array.from(xr),1));const Dd=[Cl.build("patio-hibiscus-petals"),Mr.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",E?20:0,Fl),...c.leafBatches("hedge-leaves",E?16:0,Fl),u.build("big-leaves"),...g.leafBatches("bougainvillea",E?20:0,Vl(3)),...p.leafBatches("flowers",E?24:0,Vl(5)),l.build("fan-palms"),i.build("feather-palms"),w.build("feathery-trees"),f.build("blades"),d.build("lawn-tufts"),M.build("fallen-petals"),A.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),Nl.build("north-terrace-yuccas")];if(m.vertexCount){const D=new l0(m.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of Dd)D&&s.add(D);const fa=(D,L,X)=>{if(!D.length)return;const Y=E&&(D===x||D===v||D===z||D===ha)?T4(D):void 0,et=an(D),$=new l0(et,L);return Y&&j4($,Y),$.castShadow=!0,$.receiveShadow=!0,$.name=X,s.add($),$};fa(x,t.bark,"trunks"),z.length&&fa(z,wc(new me(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ha.push(...Rt),fa(ha,wc(new me(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),fa(P,t.palmBark,"palm-trunks"),fa(_,t.foliageCore,"hedge-cores"),fa(v,t.foliageCore,"foliage-cores");const Kc=fa(y,t.soilMound,"soil-mounds");return Kc&&Zc&&Zc<Kc.geometry.index.count&&q4(Kc,qd,Zc),{group:s,obstacles:j,emitters:I}}function an(t){const o=[],e=[],n=[],r=[];for(const a of t){const h=(a.index,a),c=o.length/3,u=h.getAttribute("position"),g=h.getAttribute("normal"),p=h.getAttribute("uv");for(let l=0;l<u.count;l++)o.push(u.getX(l),u.getY(l),u.getZ(l)),g?e.push(g.getX(l),g.getY(l),g.getZ(l)):e.push(0,1,0),p?n.push(p.getX(l),p.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)r.push(h.index.getX(l)+c);else for(let l=0;l<u.count;l++)r.push(c+l);a.dispose()}const s=new go;return s.setAttribute("position",new P0(o,3)),s.setAttribute("normal",new P0(e,3)),s.setAttribute("uv",new P0(n,2)),s.setIndex(o.length/3>65535?new ah(r,1):new rh(r,1)),s.computeBoundingSphere(),s}let to=[],Qa=[];function qs(t,o,e,n,r=28){const s=new jc(t.map(([a,h])=>new L0(a,h)),r);return s.translate(o,e,n),s}function el(t,o,e=0){for(const n of ms)if(_n(n,t,o).d<=n.hw+e)return!0;for(const n of Ko)if(ls(n,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function N4(){const t=[];for(const e of ms)for(const n of kf(e,e.front))t.push([Zo(n)]);t.push([Zo(G0(ke,-2.6,ys+.01,-i0-.3,i0+.3))]);for(const{side:e,bays:n}of w1)for(const r of n)t.push([Zo(G0(ke,r-Wa/2-.04,r+Wa/2+.04,e*(i0+.25),e*(i0+lr+.12)))]);t.push([Zo(G0(ke,oo.a0,oo.a1,-oo.hw,oo.hw))]),t.push([Zo(G0(ke,Po.a0-.01,Po.a1+.3,-1.7-.32,Po.hw+.32))]),t.push([Zo(G0(mo,-1,us+1.05,-V0-.3,V0+.3))]),t.push([Zo([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of Ac)t.push([Zo(e)]);t.push([Zo(gr)]),t.push([Zo(G0(vr,-.4,4.55,-.6,.6))]),t.push([Zo(G0(eo,-1.2,ps+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Zo(o)]),t}function Zo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function U2(t,o,e){for(const n of t){if(!$0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)$0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function Lo(t){return(o,e,n,r,s,a,h)=>{const c=(e+n)/2,u=(r+s)/2,g=t.p[0]+t.d[0]*c+t.n[0]*u,p=t.p[1]+t.d[1]*c+t.n[1]*u;o.obox(g,p,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,h)}}function F4(t){const o=vo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),h=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,h+.14);const c=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],u=(l,i)=>new at(e+s*l+a*i,h+.3,n-a*l+s*i),g=18;for(const l of[-.48,.48]){const i=u(l,0),f=qs(c,i.x,h,i.z,g),{position:w,normal:d,uv:v}=f.attributes,y=t.painted.vertexCount;for(let A=0;A<w.count;A++)t.painted.vertex([w.getX(A),w.getY(A),w.getZ(A)],[d.getX(A),d.getY(A),d.getZ(A)],v.getX(A),v.getY(A));const M=f.index;for(let A=0;A<M.count;A+=3)t.painted.tri(y+M.getX(A),y+M.getX(A+1),y+M.getX(A+2));f.dispose();for(const[A,k,S]of[[.41,.14,!1],[.15,1.29,!0]]){const m=Array.from({length:g},(x,z)=>{const P=2*Math.PI*z/g;return[i.x+A*Math.sin(P),i.z+A*Math.cos(P)]});t.painted.horizontal(m,h+k,S)}}const p=[u(-.48,.41),u(-.48,.5),u(.48,.5),u(.48,.41)];for(const l of p.slice(1,3))to.push(new Ma(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<p.length;l++)to.push(new Gn(new ih(p[l-1],p[l]),1,.022,8,!1))}function V4(t,o,e,n,r,s){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],h=a(e,.02),c=a(n,.02),u=a(n,s),g=a(e,s),p=r-s*.38;t.awning.quad([h[0],r,h[1]],[g[0],p,g[1]],[u[0],p,u[1]],[c[0],r,c[1]]),t.awning.quad([g[0],p,g[1]],[g[0],p-.2,g[1]],[u[0],p-.2,u[1]],[u[0],p,u[1]]);const l=Lo(o);for(const i of[e+.05,n-.05])l(t.ironB,i-.01,i+.01,0,s,p-.02,p)}function B4(t,o,e,n,r){const s=Lo(o),a=r/2;Ms(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])s(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)s(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){s(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let w=.08;w<.9;w+=.12)s(t.ironB,e+f*a-.009,e+f*a+.009,w-.009,w+.009,n,n+.95)}if($c(o))return;const h=(f,w)=>[o.p[0]+o.d[0]*f+o.n[0]*w,o.p[1]+o.d[1]*f+o.n[1]*w],c=n+2.55,u=h(e-a-.15,0),g=h(e+a+.15,0),p=h(e+a+.15,1.15),l=h(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([l[0],c-.42,l[1]],[p[0],c-.42,p[1]],[g[0],c,g[1]],[u[0],c,u[1]],[0,0],[r+.3,0],[r+.3,i],[0,i]),t.soffit.quad([u[0],c-.05,u[1]],[g[0],c-.05,g[1]],[p[0],c-.46,p[1]],[l[0],c-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,c-.5,c-.42);for(const f of[-1,1])s(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,c-.5,c-.42),s(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,c-1.1,c-.42)}function $4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new fr(t);return e.colorSpace=wl,e.anisotropy=4,Ne({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ti(t,o,e,n,r=t.pane){const s=n-.51,[a,h]=pt(o,e,0);for(const c of[-.077,.077])for(const u of[-.077,.077])r0(t.ironB,o,e+c-.006,e+c+.006,u-.006,u+.006,s,s+.245);if(o===ke){to.push(qs([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,h));for(const[p,l]of[[.252,.132],[.28,.084],[.345,.019]])to.push(new Mn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+p,h));const c=G0(o,e-.074,e+.074,-.074,.074);for(let p=0;p<c.length;p++){const[l,i]=c[p],[f,w]=c[(p+1)%c.length];r.quad([l,s,i],[f,s,w],[f,s+.244,w],[l,s+.244,i])}t.ironB.horizontal(G0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let u=G0(o,e-.09,e+.09,-.09,.09),g=s-.012;for(const[p,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=G0(o,e-p,e+p,-p,p);for(let f=0;f<4;++f){const w=(f+1)%4;t.ironB.quad([u[f][0],g,u[f][1]],[u[w][0],g,u[w][1]],[i[w][0],s-l,i[w][1]],[i[f][0],s-l,i[f][1]])}u=i,g=s-l}t.ironB.horizontal(u,g,!1)}else r0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);r0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),to.push(qs([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,h)),o===ke?to.push(qs([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,h)):to.push(qs([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,h))}function O2(t,o,e,n,r,s,a,h){const c=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],u=o.p[0]+o.d[0]*e+o.n[0]*.03,g=o.p[1]+o.d[1]*e+o.n[1]*.03,p=u+c[0]*(n/2),l=g+c[1]*(n/2),i=[c[0]*h,c[1]*h];t.timber.obox(p,l,i[0],i[1],n,.035,r,r+.06),t.timber.obox(p,l,i[0],i[1],n,.035,s-.06,s);for(const f of[-1,1])t.timber.obox(p+c[0]*f*(n/2-.025),l+c[1]*f*(n/2-.025),i[0],i[1],.05,.035,r,s);for(let f=r+.08;f<s-.08;f+=.055)t.timber.obox(p,l,i[0],i[1],n-.08,.026,f,f+.035)}function _o(t,o,e,n,r,s,a,h=t.timber){o(h,e,e+.05,a,a+.035,r,s),o(h,n-.05,n,a,a+.035,r,s),o(h,e,n,a,a+.035,r,r+.06),o(h,e,n,a,a+.035,s-.06,s);for(let u=r+.08;u<s-.08;u+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,u,u+.035)}function _c(t,o,e,n,r,s,a,h=!1){const c=n/2+.06,u=.016,g=h?-.005:.01;for(let p=e-c+.05;p<=e+c-.04;p+=.105)o(t.ironG,p-u/2,p+u/2,a-u,a,r-.02,s+.02);for(const p of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-c,e+c,a-u*1.4,a+.004,p-.012,p+.012),o(t.ironG,e-c-.01,e-c+.01,g,a,p-.01,p+.01),o(t.ironG,e+c-.01,e+c+.01,g,a,p-.01,p+.01);if(h)for(const p of[e-c,e+c])o(t.ironG,p-.008,p+.008,a-u,a,r-.02,s+.02);else for(let p=r+.2;p<s-.1;p+=.3)o(t.ironG,e-c-.008,e-c+.008,.02,a,p-.008,p+.008),o(t.ironG,e+c-.008,e+c+.008,.02,a,p-.008,p+.008);o(t.painted,e-c-.08,e+c+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-c-.04,e+c+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-c-.05,e+c+.05,0,a+.05,r-.1,r-.03)}function Ms(t,o,e,n,r,s){const a=n/2,h=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,h,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,h,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,h,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,h-.02,r-.11,r-.06)}function U4(t,o,e,n,r){const s=n/2,a=2.12,h=r()<.7?t.timber:t.timberDark;o(h,e-s,e+s,-.04,0,0,a);const c=n>1.15?2:1,u=n/c;for(let g=0;g<c;g++){const p=e-s+g*u;for(let l=0;l<3;l++){const i=.18+l*.64;o(h,p+.09,p+u-.09,0,.022,i,i+.52)}o(t.ironB,p+u*(g===0?.85:.15)-.015,p+u*(g===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function dd(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function ol(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function fd(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function O4(t,o,e){const n=Lo(o),r=(i,f,w=0)=>[o.p[0]+i*o.d[0]+w*o.n[0],f,o.p[1]+i*o.d[1]+w*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,h=.1,c=-.17,u=e?.84:.76,g=e?.11:.98,p=g+u+(e?.3:.18),l=(i,f,w,d=w,v=o.H)=>{t.stucco.quadUV(r(f,d),r(i,w),r(i,v),r(f,v),[o.len-f,d],[o.len-i,w],[o.len-i,v],[o.len-f,v])};l(0,o.len,-.02,-.02,s),l(0,g,s),l(g+u,p,s),l(p+u,o.len,s);for(const i of[g,p]){const f=i+u;t.stucco.quad(r(i,s,c),r(i,s),r(i,a),r(i,a,c)),t.stucco.quad(r(f,s),r(f,s,c),r(f,a,c),r(f,a)),n(t.painted,i,f,c,.018,s-.036,s),t.painted.quad(r(i,s-.036),r(i,s-.036,.018),r(f,s-.036,.018),r(f,s-.036));const w=M=>a+4*h*M*(1-M);for(let M=0;M<12;M++){const A=i+u*M/12,k=i+u*(M+1)/12,S=w(M/12),m=w((M+1)/12);l(A,k,S,m),t.stucco.quad(r(A,S,c),r(A,S),r(k,m),r(k,m,c)),t.timberDark.quad(r(k,a-.04,c),r(A,a-.04,c),r(A,S,c),r(k,m,c))}t.glass.quad(r(f,s,c),r(i,s,c),r(i,a-.04,c),r(f,a-.04,c)),n(t.timberDark,i,f,c,-.08,a-.055,a-.024),t.timberDark.quad(r(i,a-.055,c),r(i,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,c));for(const M of[i,f-.032])n(t.timberDark,M,M+.032,c,-.08,s,a-.055);const d=e?.385:.345,v=s+.014,y=a-.059;for(const M of[!1,!0]){const A=!e&&M&&i===g?80*Math.PI/180:0,k=Math.cos(A),S=Math.sin(A),m=M?f-.033-d*k:i+.033,x=-.073+d*S,z=(q,W,C)=>r(m+q*k+C*S,W,x-q*S+C*k),[P,,_]=z(0,0,0),j=Lo({p:[P,_],d:[o.d[0]*k-o.n[0]*S,o.d[1]*k-o.n[1]*S],n:[o.n[0]*k+o.d[0]*S,o.n[1]*k+o.d[1]*S]}),I=M?f-.033:i+.033;for(const q of[v+.12,y-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,q,q+.05);const G=.036,E=(q,W,C,F)=>{j(t.timber,q,W,-.019,.019,C,F),t.timber.quad(z(q,C,-.019),z(q,C,.019),z(W,C,.019),z(W,C,-.019))};E(0,G,v,y),E(d-G,d,v,y);const T=(v+y)/2,R=e?21:11;for(const[q,W]of[[v,v+.05],[T-.03,T+.03],[y-.05,y]])E(G,d-G,q,W);for(const q of[v+.05,T+.03])for(let W=0;W<R;W++){const C=q+.003+W*(e?.0425:.041),F=G,V=d-G;t.timber.quad(z(V,C,.015),z(F,C,.015),z(F,C+.032,-.014),z(V,C+.032,-.014)),t.timberDark.quad(z(F,C,.015),z(V,C,.015),z(V,C+.026,-.014),z(F,C+.026,-.014)),t.timberDark.quad(z(F,C+.026,-.014),z(V,C+.026,-.014),z(V,C+.032,-.014),z(F,C+.032,-.014))}}}}function H4(t,o){const e=Lo(o),n=(y,M,A)=>[o.p[0]+y*o.d[0]+A*o.n[0],M,o.p[1]+y*o.d[1]+A*o.n[1]],r=(y,M,A,k,S,m,x)=>{e(y,M,A,k,S,m,x),y.quad(n(M,m,k),n(M,m,S),n(A,m,S),n(A,m,k))},s=2.96,a=5.16,h=o.len-.095,c=y=>o.len-.126*y,u=(y,M,A)=>{const k=G=>[n(0,G,0),n(o.len,G,0),n(c(.945),G,.945),n(0,G,.945)],[S,m,x,z]=k(M),[P,_,j,I]=k(A);y.quad(S,z,x,m),y.quad(P,_,j,I),y.quad(x,z,I,j),y.quad(z,S,P,I),y.quad(m,x,j,_)};u(t.painted,s-.17,s-.025),u(t.terra,s-.025,s),r(t.timberDark,0,h,.77,.895,a,a+.105),r(t.painted,0,h,.79,.946,a+.105,a+.21),r(t.painted,0,h,.93,.967,a+.116,a+.139);const g=[.19,1.31,2.52,h-.19];for(const y of g){r(t.timber,y-.05,y+.05,.78,.88,s,a-.068);for(const[M,A]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,y-A,y+A,.763,.895,a+M,a+Math.min(0,M+.025))}const p=(y,M)=>{r(t.timber,y,M,.803,.863,s+.845,s+.89),r(t.timber,y,M,.807,.859,s+.055,s+.09);const A=Math.ceil((M-y)/.115);for(let k=1;k<A;k++){const S=y+(M-y)*k/A;e(t.timberDark,S-.012,S+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const y of g)p(l,y-.05),l=y+.05;p(l,h);const i=.99,f=o.H-.09,w=a+.21,d=y=>n(y*o.len/c(i),f-.085,0),v=y=>n(y,w-.085,i);t.soffit.quad(d(0),v(0),v(c(i)),d(c(i)));for(let y=0;y<17;y++){const M=c(i)/17,A=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const S=(y+k/6)*M,m=(y+(k+1)/6)*M,x=A(k),z=A(k+1),P=n(S*o.len/c(i),f+x,0),_=n(m*o.len/c(i),f+z,0),j=n(m,w+z,i),I=n(S,w+x,i);t.eaveClay.quad(P,_,j,I);const G=n(S,w+x-.032,i),E=n(m,w+z-.032,i);t.eaveClay.quad(E,G,I,j),t.painted.quad(v(m),v(S),G,E),!y&&!k&&t.painted.quad(v(S),d(S),P,I),y===16&&k===5&&t.painted.quad(d(m),v(m),j,_)}}}function Y4(t,o,e){const n=Lo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,h=bh.some(({facade:u})=>[o.p,o.q].every(([g,p])=>u.some(([l,i])=>Math.hypot(g-l,p-i)<.001))),c=o.H>4.5;for(let u=0;u<s;u++){const g=a*(u+.5),p=e(),l=p<.62&&e()<.55;if(!h&&p<.62?(Ms(t,n,g,.8,1,2),l?(_o(t,n,g-.41,g-.01,1.01,1.99,.03,t.shutterG),_o(t,n,g+.01,g+.41,1.01,1.99,.03,t.shutterG)):(_o(t,n,g-.98,g-.56,1.01,1.99,0,t.shutterG),_o(t,n,g+.56,g+.98,1.01,1.99,0,t.shutterG))):!h&&p<.8&&(Ms(t,n,g,.5,1.45,1.95),_c(t,n,g,.5,1.45,1.95,.1)),c&&e()<.85){const i=e()<.5;fd(o.p,o.q)||(Ms(t,n,g,.8,3.55,4.75),i?(_o(t,n,g-.98,g-.56,3.56,4.74,0,t.shutterG),_o(t,n,g+.56,g+.98,3.56,4.74,0,t.shutterG)):(_o(t,n,g-.41,g-.01,3.56,4.74,.03,t.timber),_o(t,n,g+.01,g+.41,3.56,4.74,.03,t.timber)))}e()<.3&&dd(t,n,g+.9,.3)}r>3&&e()<.6&&ol(t,n,r-.25,o.H)}function X4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function Z4(t,o,e,n){Ms(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function K4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,h=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:h,hanging:!1})}function J4(t,o,e,n,r,s){const{at:a,y:h}=Hr.lamp,c=h-.12,u=h+.27,g=Lo(o),p=(m,x,z)=>[o.p[0]+o.d[0]*(a+m)+o.n[0]*x,z,o.p[1]+o.d[1]*(a+m)+o.n[1]*x],[l,,i]=p(0,s,c);g(t.ironB,a-.05,a+.05,0,.025,c-.32,c-.035),g(t.ironB,a-.014,a+.014,.022,s+.012,c-.109,c-.085);const f=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([m,x])=>new at(...p(0,m,c+x)));to.push(new Gn(new Fs(f),24,.011,6,!1)),to.push(qs([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,c-.104,i));const w=new Be,d=(m,x)=>[p(-m,s-m,x),p(m,s-m,x),p(m,s+m,x),p(-m,s+m,x)],v=d(.079,c),y=d(.142,u),M=d(.167,u+.03),A=d(.063,u+.164);for(let m=0;m<4;m++){const x=(m+1)%4;w.quad(v[m],v[x],y[x],y[m]),t.ironB.quad(M[m],M[x],A[x],A[m]);const z=new ih(new at(...v[m]),new at(...y[m]));to.push(new Gn(z,1,.012,6,!1))}for(const[m,x,z]of[[.092,c-.026,c],[.17,u,u+.03],[.066,u+.164,u+.195]])g(t.ironB,a-m,a+m,s-m,s+m,x,z);to.push(qs([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,u+.195,i));const k=new l0(w.build(),Ne({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Do},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const S=new l0(qs([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,c,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(k,S),r.push({x:l,y:c+.11,z:i,hanging:!1})}const Q4=S3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function sl({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function t6(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function pd(t,o,e,n){const r=(s,a)=>new at(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),h=new Fs([r(0,-.094),a,r(0,.094)]);to.push(new Gn(h,2,.008,6,!1))}}function e6(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function o6(t,o,e){const n=Io,r=n+2.035,s=.6,a=.495,h=.58,c=(p,l,i)=>[o.p[0]+p*o.d[0]+l*o.n[0],i,o.p[1]+p*o.d[1]+l*o.n[1]],u=(p,l,i,f,w)=>t.painted.quad(c(p,i,w),c(p,f,w),c(l,f,w),c(l,i,w)),g=t.timberDark.seed;for(const p of[.4,2.3]){const l=Math.min(Math.max(p,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,r),t.timberDark.seed=10;for(const f of[-1,1]){const w=l+f*a*.5;_o(t,e,w-a*.5+.004,w+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,w-.242,w+.242,.058,.069,n+.87,n+.928);const d=l+f*(a+h)*.5;e(t.painted,d-.0425,d+.0425,-.006,.11,n,r+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const i=f=>r-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const w=l-a+f*a/8,d=w+a/8,v=i(w),y=i(d);t.painted.quad(c(d,.11,y),c(w,.11,v),c(w,.11,r+.075),c(d,.11,r+.075)),t.painted.quad(c(d,.11,y),c(d,0,y),c(w,0,v),c(w,.11,v))}e(t.painted,l-h,l+h,-.006,.145,r+.075,r+.115),u(l-h,l+h,.11,.145,r+.075)}t.timberDark.seed=g}const nl=An.find(t=>t.id==="6165501UF1366N_part5").ring,tc=nl.slice(38,42),Pa=An.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Gc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function s6(t){for(let o=32;o<=36;o++)if(Gc(t.p,nl[o])&&Gc(t.q,nl[o+1]))return!0;return!1}const ud=3.26;function n6(t,o){const e=ud,n=e+.14,r=(d,v)=>{const y=Math.hypot(v[0]-d[0],v[1]-d[1]),M=[(v[0]-d[0])/y,(v[1]-d[1])/y],A=[M[1],-M[0]];return{p:d,q:v,d:M,n:A,len:y,H:o,kind:"pool"}},[s,a,h,c]=tc;for(const d of[r(s,a),r(a,h),r(h,c)])t.stucco.quad([d.q[0],e,d.q[1]],[d.p[0],e,d.p[1]],[d.p[0],o,d.p[1]],[d.q[0],o,d.q[1]]),al(t,d);const u=r(a,h),g=Lo(u),p=(d,v)=>[a[0]+d*u.d[0]+v*u.n[0],a[1]+d*u.d[1]+v*u.n[1]],l=(d,v,y)=>{const[M,A]=p(d,v);return[M,y,A]},i=(d,v,y,M,A,k)=>d.quad(l(v,M,k),l(v,A,k),l(y,A,k),l(y,M,k)),f=[s,a,h,c,p(4.18,1.94),p(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let d=3;d<f.length;d++){const[v,y]=f[d],[M,A]=f[(d+1)%f.length];t.painted.quad([v,e,y],[M,e,A],[M,n,A],[v,n,y])}const w=(d,v,y,M,A)=>{const k=(P,_,j,I)=>[[P-.036,j],[P+.036,j],[P+.036,I],[P-.036,I]].map(([G,E])=>[d.p[0]+G*d.d[0]+E*d.n[0],_,d.p[1]+G*d.d[1]+E*d.n[1]]),S=k(v,e-.72,M+.021,M+.067),m=k(y,e,A-.021,A),x=t.timberDark,z=k(v,e-.774,M,M+.067);Lo(d)(x,v-.036,v+.036,M,M+.067,e-.774,e-.72),x.quad(z[0],z[3],z[2],z[1]),x.quad(S[0],S[3],S[2],S[1]),x.quad(m[0],m[1],m[2],m[3]);for(let P=0;P<4;P++){const _=(P+1)%4;x.quad(S[P],S[_],m[_],m[P])}};w(r(Pa[1],Pa[2]),.0625,.306,.11,.173),w(r(Pa[2],Pa[3]),1.24,1.046,0,.203),g(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const d of[1,2.8]){const v=n+2.04;g(t.timberDark,d-.47,d+.47,-.003,.027,n,v);for(const y of[-1,1]){const M=d+.235*y;_o(t,g,M-.231,M+.231,n+.015,v-.012,.026,t.timberDark),g(t.timberDark,M-.23,M+.23,.059,.072,n+.86,n+.919);const A=d+y*.5;g(t.painted,A-.03,A+.03,0,.081,n,v+.06)}g(t.painted,d-.47,d+.47,0,.081,v,v+.06),i(t.painted,d-.47,d+.47,.027,.081,v)}md(t,u,n,1.82,.18,[.3,2,3.81])}function md(t,o,e,n,r,s){const a=Lo(o),h=(A,k,S)=>[o.p[0]+A*o.d[0]+k*o.n[0],S,o.p[1]+A*o.d[1]+k*o.n[1]],c=(A,k,S,m,x,z)=>A.quad(h(k,m,z),h(k,x,z),h(S,x,z),h(S,m,z)),u=e+2.08,g=e+2.7,p=e+2.22,l=n+.24,i=A=>g+(p-g)*A/l,f=e+.055,w=e+.83;for(const A of s)a(t.timberDark,A-.053,A+.053,n-.053,n+.053,e,u);const d=(A,k,S,m)=>{for(const x of[f,w])a(t.timberDark,A,k,S,m,x,x+.053),c(t.timberDark,A,k,S,m,x);for(let x=1;x<=9;x++){const z=m-S>k-A?(A+k)/2:A+(k-A)*x/10,P=m-S>k-A?S+(m-S)*x/10:(S+m)/2;a(t.timberDark,z-.019,z+.019,P-.019,P+.019,f+.053,w)}};for(let A=1;A<s.length;A++)d(s[A-1]+.053,s[A]-.053,n-.032,n+.032);for(const A of[s[0],s[2]])d(A-.032,A+.032,0,n-.053);const v=r+18*.21,y=A=>i(A)-.08,M=(A,k,S,m,x,z,P)=>{const _=[[k,m],[S,m],[S,x],[k,x]],j=_.map(([E,T])=>h(E,T,z(T))),I=_.map(([E,T])=>h(E,T,P(T)));A===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const G=A===t.roof?t.painted:A;G.quad(I[0],I[3],I[2],I[1]);for(let E=0;E<4;E++){const T=(E+1)%4;G.quad(I[E],I[T],j[T],j[E])}};M(t.roof,r,v,0,l,i,y),M(t.timberDark,r,v,n-.07,n+.07,y,()=>u);for(let A=0;A<7;A++){const k=s[0]+(s[2]-s[0])*A/6,S=m=>y(m)-.082;M(t.timber,k-.043,k+.043,0,n-.07,y,S),M(t.timber,k-.043,k+.043,n+.07,l-.018,y,S)}for(let A=0;A<18;A++){const k=r+(A+.5)*.21,S=l+.096+.008*Math.sin(4.1*A),m=(x,z,P=0)=>{const _=Math.PI*x/8;return h(k-(.098-P)*Math.cos(_),z,i(z)-.012+(.089-P)*Math.sin(_))};for(let x=0;x<8;x++){const z=m(x,S),P=m(x+1,S),_=m(x,S,.021),j=m(x+1,S,.021),I=l-.25;t.eaveClay.quad(m(x,I),m(x+1,I),P,z),t.eaveClay.quad(_,j,m(x+1,I,.021),m(x,I,.021)),t.eaveClay.quad(z,P,j,_),t.eaveClay.quad(m(x,I,.021),m(x+1,I,.021),m(x+1,I),m(x,I))}for(const x of[0,8]){const z=m(x,S),P=m(x,S,.021),_=m(x,l),j=m(x,l,.021);x===0?t.eaveClay.quad(_,z,P,j):t.eaveClay.quad(j,P,z,_)}}}function ji(t){const[,o]=vo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function a6(t,o){const e=Lo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const h=(c,u)=>[o.p[0]+c*o.d[0]+u*o.n[0],n-.15,o.p[1]+c*o.d[1]+u*o.n[1]];t.painted.quad(h(s,0),h(s,r),h(a,r),h(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const c of[o.len/2-1.16,o.len/2,o.len/2+1.16]){Ms(t,e,c,.79,n,n+2.05);for(const u of[-1,1]){const g=c+u*.39;e(t.timberDark,g-.032,g+.032,0,.089,n,n+2.06)}e(t.timberDark,c-.02,c+.02,.025,.083,n,n+2.03),e(t.timberDark,c-.38,c+.38,.025,.083,n+.94,n+.98)}md(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function $c(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function r6(t,o,e,n){const r=Io,s=2.91,a=.715,h=.935,c=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*i],u=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const i=n-a+l*a/2;_o(t,e,i+.004,i+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=u;for(const l of[-1,1]){const i=n+l*a,f=n+l*h;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,r,3)}const g=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const i=a*(l/8-1),f=a*((l+1)/8-1),w=g(i),d=g(f);t.painted.quad(c(f,.345,d),c(i,.345,w),c(i,.345,3),c(f,.345,3)),t.painted.quad(c(f,.345,d),c(f,0,d),c(i,0,w),c(i,.345,w))}const p=(l,i,f,w)=>{e(t.painted,n-l,n+l,0,i,f,w),t.painted.quad(c(-l,0,f),c(-l,i,f),c(l,i,f),c(l,0,f))};p(1.04,.915,3,3.105),p(1.165,1.018,3.105,3.18)}function c6(t,o,e,n){if(!$c(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const l of[-1,1]){const i=n+l*.212;_o(t,e,i-.206,i+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,r+1.29,r+1.35)}const a=(l,i,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const i=.85*(l/13-.5),f=.85*((l+1)/13-.5),w=h(i),d=h(f);t.painted.quad(a(f,d,.17),a(i,w,.17),a(i,s,.17),a(f,s,.17)),t.painted.quad(a(f,d,.17),a(f,d,0),a(i,w,0),a(i,w,.17))}const c=(l,i,f,w)=>{e(t.painted,n-l,n+l,0,i,f,w),t.painted.quad(a(-l,f,0),a(-l,f,i),a(l,f,i),a(l,f,0))};c(.61,.25,s+.17,s+.228),c(.533,.182,s+.228,s+.352),c(.688,.32,s+.352,s+.422);const u=(l,i,f)=>[a(-l,f,0),a(l,f,0),a(l,f,i),a(-l,f,i)],g=u(.56,.226,s+.422),p=u(.406,.136,s+.623);for(let l=1;l<4;l++){const i=(l+1)%4;t.painted.quad(g[l],g[i],p[i],p[l])}t.painted.quad(p[0],p[1],p[2],p[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)pd(o,n-.91+l*.12,3.755,.91)}function i6(t,o){const e=vo.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=Lo(o),r=o.len/2,s=o.len*75/328,a=(l,i,f)=>[o.p[0]+o.d[0]*l+o.n[0]*i,f,o.p[1]+o.d[1]*l+o.n[1]*i],h=Io,c=h+e.height+e.drop,u=c+.17,g=Math.min(o.H-.35,5.54);for(const[l,i]of[[h,c-.44],[u,g]]){n(t.timberDark,r-s,r+s,-.01,.024,l,i+.105);for(let y=0;y<4;y++){const M=r-s+y*s/2;_o(t,n,M+.005,M+s/2-.005,l,i,.022)}for(const y of[-1,1]){const M=r+y*(s+.105);n(t.painted,M-.105,M+.105,-.01,.155,l,i+.12)}const f=s+.21,w=y=>i+.095*(1-((y-r)/f)**2),d=l===u?.32:.21,v=l===u?.224:.2;for(let y=0;y<16;y++){const M=r-f+y*f/8,A=M+f/8,k=w(M),S=w(A),m=t.painted;m.quad(a(A,.16,S),a(M,.16,k),a(M,.16,k+.15),a(A,.16,S+.15)),m.quad(a(A,.16,S),a(A,0,S),a(M,0,k),a(M,.16,k)),m.quad(a(A,d,S+.15),a(M,d,k+.15),a(M,d,k+v),a(A,d,S+v)),m.quad(a(A,d,S+v),a(M,d,k+v),a(M,0,k+v),a(A,0,S+v)),m.quad(a(A,d,S+.15),a(A,.16,S+.15),a(M,.16,k+.15),a(M,d,k+.15))}for(const y of[-1,1]){const M=r+y*f;if(l===u){const A=(k,S,m)=>{const[x,z]=y>0?[0,k]:[k,0];t.painted.quad(a(M,x,S),a(M,z,S),a(M,z,m),a(M,x,m))};A(.16,i,i+.15),A(d,i+.15,i+v)}else n(t.painted,M-.006,M+.006,0,.21,i,i+.2)}}const p=(l,i,f,w,d,v,y)=>{n(l,i-f,i+f,w,d,v,y),l.quad(a(i-f,w,v),a(i-f,d,v),a(i+f,d,v),a(i+f,w,v))};for(const l of[-1,1]){const i=r+l*(s+.105),f=h+1.69;p(t.painted,i,.045,.15,.182,f-.02,f+.22),p(t.painted,i,.017,.18,.3,f+.18,f+.21),p(t.painted,i,.018,.271,.303,f+.14,f+.19),p(t.painted,i,.087,.202,.372,f+.112,f+.15),p(t.pane,i,.062,.225,.349,f-.107,f+.112);for(const w of[-1,1])for(const d of[-1,1]){const v=.287+d*.063;p(t.painted,i+w*.063,.009,v-.009,v+.009,f-.107,f+.112)}p(t.painted,i,.078,.21,.364,f-.14,f-.107),p(t.painted,i,.024,.263,.311,f-.19,f-.14)}p(t.painted,r,s+.26,-.01,.275,u-.1,u);for(const l of[u+.06,u+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,l,l+.026);for(const i of[-1,1]){const f=r+i*(s+.07);n(t.ironB,f-.012,f+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const i=r+l*s/8;n(t.ironB,i-.009,i+.009,.219,.237,u,u+.78),l%2===0&&Math.abs(l)<8&&pd(o,i,u+.39,.228)}}function l6(t){const o=vo.arches.find(A=>A.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),h=a/2,c=o.depth/2,u=(r-e)/a,g=(s-n)/a,p=(h*h+o.rise*o.rise)/(2*o.rise),l=A=>o.height+o.rise-p+Math.sqrt(p*p-A*A),i=(u*(-184.11-r)+g*(4.2-s))/(-g*(-184.11-r)+u*(4.2-s)),f=A=>Math.max(-c,(A-h+.002)/i),w=(A,k,S)=>[e+u*(A+h)-g*k,S,n+g*(A+h)+u*k],d=t.painted,v=A=>[w(A,f(A),l(A)),w(A,c,l(A)),w(A,c,l(A)-.04),w(A,f(A),l(A)-.04)],y=Array.from({length:33},(A,k)=>a*k/32-h);y.push(h-.002-c*i),y.sort((A,k)=>A-k);let M=v(-h);d.quad(M[3],M[2],M[1],M[0]);for(const A of y.slice(1)){const k=v(A);for(let S=0;S<4;S++){const m=(S+1)%4;d.quad(M[S],M[m],k[m],k[S])}M=k}d.quad(M[0],M[1],M[2],M[3]);for(const A of[-1,1]){const k=A*(h-.05),S=.037,m=[[-S,-S],[-S,S],[S,S],[S,-S]],x=m.map(([P,_])=>w(k+P,_,-.03)),z=m.map(([P,_])=>w(k+P,_,l(k+P)-.035));for(let P=0;P<4;P++){const _=(P+1)%4;d.quad(x[P],x[_],z[_],z[P])}d.quad(z[0],z[1],z[2],z[3])}}function qi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=vo.awnings.find(y=>y.id===n),[s,a]=r.wall,h=Math.hypot(a[0]-s[0],a[1]-s[1]),c=[(a[0]-s[0])/h,(a[1]-s[1])/h],u=r.out,g=Lo({p:s,d:c,n:u}),p=o||e?r.depth:Math.min(1.85,r.depth),l=(o?Io:1.22-.82)+r.height+r.drop,i=l-r.drop*p/r.depth,f=new Be,w=(y,M,A)=>[s[0]+c[0]*y+u[0]*M,A,s[1]+c[1]*y+u[1]*M],d=w(0,p,i),v=w(h,p,i);if(f.quad(d,v,w(h,0,l),w(0,0,l)),o){const M=A=>.205-.015*Math.cos(A*Math.PI/4);for(let A=0;A<120;A++){const k=h*A/120,S=h*(A+1)/120;f.quadUV(w(k,p,i-M(A)),w(S,p,i-M(A+1)),w(S,p,i),w(k,p,i),[k,-M(A)],[S,-M(A+1)],[S,0],[k,0])}}else f.quad(w(0,p,i-.22),w(h,p,i-.22),v,d);g(t.painted,0,h,-.018,.065,l-.055,l+.028),g(t.painted,0,h,p-.072,p+.008,i-.04,i+.02);for(const y of[.06,h-.06])g(t.ironB,y-.014,y+.014,-.01,.046,i-.04,l),g(t.ironB,y-.014,y+.014,.045,p-.06,i-.035,i-.008);return f}function gd(t,o,e,n,r,s,a,h){for(const f of[e,n-.05])o(h,f,f+.05,a,a+.035,r,s);for(const f of[r,s-.06])o(h,e+.05,n-.05,a,a+.035,f,f+.06);const c=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,u=e+.046,g=n-.046,p=(f,w,d)=>[t.p[0]+f*t.d[0]+(a+w)*t.n[0],d,t.p[1]+f*t.d[1]+(a+w)*t.n[1]],l=Math.round((s-r-.12)/.055),i=(s-r-.12)/l;for(let f=0;f<l;f++){const w=r+.06+f*i,d=[[.033,w],[.011,w+i],[.002,w+i],[.024,w]];for(let v=0;v<4;v++){const[y,M]=d[v],[A,k]=d[(v+1)%4],S=c?u:g,m=c?g:u;h.quad(p(S,y,M),p(m,y,M),p(m,A,k),p(S,A,k))}}}function h6(t,o,e){const[n,r]=vo.awnings.find(u=>u.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,h=ra,c=h+2.21;e(t.glass,s-a,s+a,-.01,.012,h,c),e(t.timberDark,s-.028,s+.028,.008,.052,h,c),e(t.timberDark,s-a,s+a,.008,.05,h,h+.095),e(t.timberDark,s-a,s+a,.008,.05,c-.074,c),e(t.painted,s-a-.08,s+a+.08,-.008,.135,h,h+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,c,c+.093);for(const u of[-1,1]){const g=s+u*a;e(t.timberDark,g-.04,g+.04,-.008,.077,h+.03,c);const p=g-u*.05;e(t.timber,p-.012,p+.012,.01,.038,h+.095,c-.074),e(t.timberDark,p-.009,p+.009,.037,.048,h+.095,c-.074);const l=g+u*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,c-.02),gd(o,e,l-.184,l+.184,h+.05,c-.02,.022,t.timber);for(const i of[h+.26,c-.26])e(t.ironB,g-.054,g+.054,.036,.086,i,i+.047)}}function d6(t,o,e,n,r){const s=a=>{const h=a.map(([i,f,w])=>{const d=(v,y)=>[o.p[0]+o.d[0]*(e+v)+o.n[0]*y,i,o.p[1]+o.d[1]*(e+v)+o.n[1]*y];return[d(f,w),d(-f,w),d(-f,-.008),d(f,-.008)]}),c=t.painted,[u,g,p,l]=h[0];c.quad(l,p,g,u);for(let i=1;i<h.length;i++){const f=h[i-1],w=h[i];for(let d=0;d<3;d++)c.quad(f[d],f[d+1],w[d+1],w[d])}c.quad(...h[h.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function f6(t,o,e,n){const r=Lo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,c=Q4.some(({box:[l,i,f,w],facing:d})=>a>=l&&a<=f&&h>=i&&h<=w&&d[0]*o.n[0]+d[1]*o.n[1]>.5),u=Math.max(1,Math.floor((s-.6)/2.5)),g=s/u,p=o.H>4.5;for(let l=0;l<u;l++){const i=g*(l+.5),f=sl(o),w=l===0&&f?3.62:3.4,d=e6(o),v=o.kind==="pool"&&$c(o),y=f&&l===0||d||v?cs([...Object.values(t).map(k=>k.idx),to]):void 0,M=e();if(M<.42?(Ms(t,r,i,.95,.85,1.95),e()<.6&&(_o(t,r,i-.46,i-.01,.86,1.94,.008),_o(t,r,i+.01,i+.46,.86,1.94,.008)),_c(t,r,i,.95,.85,1.95,.26),e()<.5&&dd(t,r,i+.85,.32)):M<.62?U4(t,r,i,e()<.5?1:1.4,e):M<.78&&(Ms(t,r,i,.6,1.25,1.85),_c(t,r,i,.6,1.25,1.85,.12)),o.kind==="pool"&&M<.78&&e()<.6&&!c&&!d){const k=Math.min(1,g*.42);V4(t,o,i-k,i+k,2.45,1.15)}y&&(y(),v?r6(t,o,r,i):d?o6(t,o,r):h6(t,o,r));const A=f||d?cs([...Object.values(t).map(k=>k.idx),to]):void 0;if(p&&o.kind==="pool"&&e()<.5)c?Ms(t,r,i,.85,w,5.45):B4(t,o,i,3.3,Math.min(1.9,g*.8));else if(p){const k=e();if(k<.55){Ms(t,r,i,.9,3.55,4.85);const S=H2(e)*1.3+.15,m=H2(e)*1.3+.15;O2(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),O2(t,o,i+.58,.46,3.55,4.85,m,1)}else k<.75?c?Ms(t,r,i,.85,w,5.45):Z4(t,r,i,3.3):k<.85&&(Ms(t,r,i,.9,3.55,4.85),_o(t,r,i-.46,i-.01,3.56,4.84,.06),_o(t,r,i+.01,i+.46,3.56,4.84,.06))}if(A==null||A(),p&&f&&l!==1){const k=l===0?s*39/355:.75,S=w+1.24;Ms(t,r,i,k*2,w,S);for(const m of[-1,1])if(l===0){for(const z of[0,1]){const P=i+m*(z*k/2+.006),_=i+m*((z+1)*k/2-.006);gd(o,r,Math.min(P,_),Math.max(P,_),w+.012,S-.005,.026,t.timberDark)}const x=i+m*k;r(t.timberDark,Math.min(i,x),Math.max(i,x),.056,.071,w+.58,w+.64)}else{const x=i+m*(k+.12),z=x+m*.32;r(t.timberDark,Math.min(x,z),Math.max(x,z),-.005,.012,w,S),_o(t,r,Math.min(x,z),Math.max(x,z),w,S,.012,t.timberDark)}l===2&&d6(t,o,i,w,S)}p&&o.kind==="pool"&&c6(t,o,r,i),l%3===1&&e()<.7&&K4(t,r,Math.min(s-.3,i+g*.5),2.25,n,o)}s>3&&e()<.75&&ol(t,r,.25,o.H),s>7&&e()<.5&&ol(t,r,s-.25,o.H)}function H2(t){return t()}function al(t,o){const e=Lo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function G1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,h=(f,w)=>[o.p[0]+o.d[0]*f+o.n[0]*w,o.p[1]+o.d[1]*f+o.n[1]*w],c=h(-.05,.55),u=h(o.len+.05,.55),g=h(o.len+.05,-r),p=h(-.05,-r),l=Math.hypot(.55+r,s);t.roof.quadUV([c[0],a,c[1]],[u[0],a,u[1]],[g[0],a+s,g[1]],[p[0],a+s,p[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([u[0],a-.05,u[1]],[c[0],a-.05,c[1]],[p[0],a+s-.05,p[1]],[g[0],a+s-.05,g[1]]),t.soffit.quad([c[0],a-.05,c[1]],[u[0],a-.05,u[1]],[g[0],a+s-.05,g[1]],[p[0],a+s-.05,p[1]]);const i=Lo(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,w]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let d=.1;d<0;d+=.21){const v=new No(.036,.04,.05,12,1,!1);v.rotateX(Math.PI/2),v.rotateY(Math.atan2(o.n[0],o.n[1])),v.translate(f+o.d[0]*d-o.n[0]*.028,a+.018,w+o.d[1]*d-o.n[1]*.028),Qa.push(v)}}i(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),i(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),i(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const f of[-.05,o.len+.05]){const w=h(f,.55),d=h(f,-r);t.stucco.quad([w[0],a-.05,w[1]],[d[0],a-.05,d[1]],[d[0],a+s-.03,d[1]],[w[0],a-.03,w[1]]),t.stucco.quad([w[0],a-.03,w[1]],[d[0],a+s-.03,d[1]],[d[0],a-.05,d[1]],[w[0],a-.05,w[1]])}}function ga(t,o,e,n,r,s,a,h){const c=new wn;c.moveTo(-e,n),c.lineTo(-s,n),c.lineTo(-s,a),c.absarc(0,a,s,Math.PI,0,!0),c.lineTo(s,n),c.lineTo(e,n),c.lineTo(e,r),c.lineTo(-e,r),c.lineTo(-e,n);const u=new Fn(c,{depth:h,bevelEnabled:!1,curveSegments:28}),[g,p]=pt(t,o,0),l=new Y0().makeBasis(new at(t.az,0,-t.ax),new at(0,1,0),new at(t.ax,0,t.az));return l.setPosition(g,0,p),u.applyMatrix4(l),u}function r0(t,o,e,n,r,s,a,h){const[c,u]=pt(o,(e+n)/2,(r+s)/2);t.obox(c,u,o.ax,o.az,n-e,s-r,a,h)}function p6(t){const e=new Be,n=new Ao;n.name="architecture";const r=new Be,s={stucco:new Be,painted:new Be,glass:new Be,timber:new Be,timberDark:new Be,ironG:new Be,ironB:new Be,terra:new Be,eaveClay:new Be,roof:new Be,lantern:new Be,ceramic:new Be,rubber:new Be,soffit:new Be,pane:new Be,awning:new Be,shutterG:new Be,coir:new Be,hose:new Be},a=[],h=[],c=[],u=[],g=a0(O0.origin,O0.along),p=[];to=[],Qa=[];const l=N4();for(const st of a5)l.push([Zo(st)]);l.push([Zo(u4)]);const i=An.filter(st=>!st.passage||st.passage==="Calle Elena covered walkway").map(st=>[Zo(st.ring),...st.holes.map(Zo)]);let f=[];try{f=g1.difference(g1.union(i[0],...i.slice(1)),...l)}catch(st){console.warn("pilot: clipping failed",st),f=i.map(yt=>yt)}const w=(st,yt)=>{for(const vt of An)if($0(st,yt,vt.ring)){const _t=xn(vt.id)/4294967296;return vt.floors>=2?5.75+_t*.5:vt.floors===1?3.15+_t*.3:2.6}return 5.9};for(const st of f){const yt=st[0];if(Math.abs(Uo(yt))<1.5)continue;let vt=0,_t=0;for(const oe of yt)vt+=oe[0],_t+=oe[1];vt/=yt.length,_t/=yt.length;let Nt=w(vt,_t);if(!$0(vt,_t,yt)){const oe=yt[0],we=yt[1];Nt=w((oe[0]+we[0])/2+.01,(oe[1]+we[1])/2+.01)}s.stucco.seed=xn(String(vt.toFixed(1)))%997/997;const Rt=Zt(xn(vt.toFixed(1)+"/"+_t.toFixed(1)))()<.62,Ft=st.map((oe,we)=>{const de=oe.slice(0,-1),Ue=Uo(de);return(we===0?Ue>0:Ue<0)?de:de.slice().reverse()}),ae=Ft[0],Jt=ae.findIndex(oe=>Gc(oe,tc[0])),ce=Jt>=0&&[...Pa,tc[3]].every((oe,we)=>Gc(oe,ae[(Jt+we)%ae.length]));ce&&n6(s,Nt);for(const oe of Ft)for(let we=0;we<oe.length;we++){const de=ce&&oe===ae&&(we-Jt+oe.length)%oe.length<Pa.length,Ue=de?ud:Nt,xe=oe[we],te=oe[(we+1)%oe.length],We=te[0]-xe[0],o0=te[1]-xe[1],Je=Math.hypot(We,o0);if(Je<.05)continue;const v0=[We/Je,o0/Je],ne=[v0[1],-v0[0]],[be,Te]=ve(Mo,(xe[0]+te[0])/2,(xe[1]+te[1])/2),Ie=be>-2&&be<32&&Math.abs(Te)<12?r:s.stucco,_e=fd(xe,te),Ge=s4(xe,te,Nt),Ee=id(xe,te),Ce=m4(xe,te);Ce?g4(s,{p:xe,d:v0,n:ne,len:Je,H:Nt},Ce,h):_e?O4(s,{p:xe,d:v0,n:ne,len:Je,H:Nt},_e==="loggia"):!Ge&&Ee!=="traced"&&Ie.quad([te[0],-.02,te[1]],[xe[0],-.02,xe[1]],[xe[0],Ue,xe[1]],[te[0],Ue,te[1]],0,-.02);const Ze=(xe[0]+te[0])/2+ne[0]*.5,Le=(xe[1]+te[1])/2+ne[1]*.5;if(r5(Ze,Le))continue;let He="back";for(const ue of ms)_n(ue,Ze,Le).d<ue.front+.6&&(He="lane");Ze>x0.x0&&Ze<x0.x1&&Le>x0.z0&&Le<x0.z1&&(He="pool");{const ue=Le>68?Yi:Hi,Qe=ue[0]-Ze,m0=ue[1]-Le,u0=Math.hypot(Qe,m0);He==="back"&&u0<30&&(Qe*ne[0]+m0*ne[1])/u0>.55&&Je>2.5&&(He="pool")}const Pt=ls(Ko[0],Ze,Le,.6)||ls(Ko[1],Ze,Le,.8)||ls(Ko[3],Ze,Le,.8);Pt&&(He="back");const Pe=R3(Ze,Le)||Ge||Ee==="traced"?cs([...Object.values(s).map(ue=>ue.idx),to,Qa,h]):void 0,ge={p:xe,q:te,d:v0,n:ne,len:Je,H:Nt,kind:He};let fe=.2;{const ue=(xe[0]+te[0])/2,Qe=(xe[1]+te[1])/2;for(;fe<8&&$0(ue-ne[0]*fe,Qe-ne[1]*fe,yt);)fe+=.2}if(He==="back"&&!Pt&&oe===Ft[0]&&Je>2.4){const ue=(xe[0]+te[0])/2+ne[0]*1.6,Qe=(xe[1]+te[1])/2+ne[1]*1.6;let u0=ue>R1.x0-12&&ue<R1.x1+12&&Qe>R1.z0-12&&Qe<R1.z1+12&&!U2(f,ue,Qe);for(const R0 of Ko)ls(R0,ue,Qe,.6)&&(u0=!1);u0&&Y4(s,ge,Zt(xn("b"+xe[0].toFixed(2)+","+xe[1].toFixed(2))))}if(t6(ge))i6(s,ge),c.push({p:xe,q:te,n:ne,top:Math.min(Nt,3.2)});else if(He==="lane"||He==="pool"){const ue=Zt(xn(xe[0].toFixed(2)+","+xe[1].toFixed(2))),Qe=Ce||ji(ge)?cs([...Object.values(s).map(m0=>m0.idx),to,h]):void 0;f6(s,ge,ue,h),Qe==null||Qe(),ji(ge)&&(Ms(s,Lo(ge),ge.len/2,1.7,ra,ra+2.19),a6(s,ge)),ue()<.35&&Je>2&&c.push({p:xe,q:te,n:ne,top:Math.min(Nt,3.2),hidden:!!Ce,shadeHost:sl(ge)})}de||oe!==Ft[0]||(Ee||ji(ge)||sl(ge)||s6(ge)||$c(ge)?al(s,ge):Rt||He==="lane"||He==="pool"?Je>.8&&G1(s,ge,fe/2-.05):_e==="loggia"?H4(s,ge):Je>.3&&al(s,ge)),Pe==null||Pe()}if(Rt&&Math.abs(Uo(yt))>28&&$0(vt,_t,yt)){const oe=Zt(xn("ch"+vt.toFixed(1))),we=vt+(oe()-.5)*1.5,de=_t+(oe()-.5)*1.5;$0(we,de,yt)&&X4(s,we,de,Nt-.1,1.7+oe()*.5)}try{const oe=ce?tc.slice(0,3).concat([...ae.slice(Jt),...ae.slice(0,Jt)].slice(Pa.length)):ae;s.painted.horizontal(oe,Nt,!0,void 0,Ft.slice(1))}catch{}}const d=ke,v=6.15,y=ys;s.painted.horizontal(G0(d,0,y,-i0-.26,i0+.26),Sn,!1),r0(s.stucco,d,0,y,-i0-.3,i0+.3,Sn,v);const{risers:M,rampLength:A,rampAcross:k}=io.level,S=(st,yt,vt,_t)=>{const Nt=G0(d,st,yt,vt,_t);for(let Rt=0;Rt<4;Rt++){const[Ft,ae]=Nt[Rt],[Jt,ce]=Nt[(Rt+1)%4];s.terra.quad([Ft,0,ae],[Ft,Ye,ae],[Jt,Ye,ce],[Jt,0,ce])}s.terra.horizontal(Nt,0,!1)};S(M[2]+.04,y,-i0,k[0]),S(io.level.rampLength,y,k[0],i0),S(oo.a0,oo.a1,-oo.hw,oo.hw);const m=Ye/M.length;for(let st=0;st<2;st++){const yt=M[st];r0(s.painted,d,yt,M[st+1],-i0,k[0],0,(st+1)*m-.03),r0(s.terra,d,yt+.04,M[st+1],-i0,k[0],(st+1)*m-.03,(st+1)*m),r0(s.painted,d,yt,yt+.04,-i0,k[0],(st+1)*m-.03,(st+1)*m+.004)}r0(s.painted,d,M[2],M[2]+.04,-i0,k[0],0,Ye+.004);{const st=k[0],yt=i0,vt=pt(d,0,st),_t=pt(d,0,yt),Nt=pt(d,A,st),Rt=pt(d,A,yt);s.rubber.quad([vt[0],.005,vt[1]],[_t[0],.005,_t[1]],[Rt[0],Ye,Rt[1]],[Nt[0],Ye,Nt[1]]),s.painted.quad([vt[0],0,vt[1]],[Nt[0],0,Nt[1]],[Nt[0],Ye,Nt[1]],[vt[0],.005,vt[1]])}const x=new Set,z=[];z.push(ga(d,-.3,i0+.3,0,v,i0-.05,1.72,.3)),z.push(ga(d,y-.3,i0+.3,Ye-.01,v,1.15,Ye+1.42,.32));for(const[st,yt]of[[y-.36,y-.3],[y+.02,y+.08]])for(const vt of[-1,1]){const _t=vt<0?-i0:1.15,Nt=vt<0?-1.15:i0;r0(s.painted,d,st,yt,_t,Nt,Ye+1.37,Ye+1.45),s.painted.horizontal(G0(d,st,yt,_t,Nt),Ye+1.37,!1)}for(const st of[-1,1])r0(s.painted,d,y-.36,y+.08,st*1.15-.04,st*1.15+.04,Ye+1.37,Ye+1.45);for(const st of[-1,1])r0(s.painted,d,-.36,-.28,st*(i0-.05),st*(i0+.3),1.67,1.75);const P=oo;r0(s.stucco,d,P.a0,P.a1+.3,-P.hw-.3,-P.hw,0,3.4);const _=(st,yt,vt,_t,Nt,Rt,Ft)=>{const ae=Nt>0?Math.min(vt,P.a1-.205):vt;r0(st,d,yt,ae,P.hw-Nt,P.hw-_t,Rt,Ft),Rt>0&&st.horizontal(G0(d,yt,ae,P.hw-Nt,P.hw-_t),Rt,!1)},j=.165;_(s.stucco,P.a0,P.a1+.3,-.3,-j,0,3.4);let I=P.a0;for(const[st,yt,vt,_t]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Nt=st-yt,Rt=st+yt;_(s.stucco,I,Nt,-j,0,0,3.4),_(s.terra,Nt,Rt,-j,0,0,Ye+.04);const Ft=new wn;Ft.moveTo(-yt,vt),Ft.quadraticCurveTo(0,vt+2*_t,yt,vt),Ft.lineTo(yt,3.4),Ft.lineTo(-yt,3.4),Ft.closePath();const ae=new Fn(Ft,{depth:j,bevelEnabled:!1,curveSegments:16}),[Jt,ce]=pt(d,st,P.hw);ae.applyMatrix4(new Y0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(Jt,0,ce)),z.push(ae);for(let oe=0;oe<8;oe++){const we=1.38+.084*oe;_(s.ceramic,st-.04,st+.04,-j,-j+.012,we,we+.081)}I=Rt}_(s.painted,11.4,12.16,0,.07,2.52,2.63),_(s.painted,11.36,12.17,0,.1,2.63,2.68),_(s.stucco,I,12.33,-j,0,0,3.4),_(s.stucco,12.71,P.a1+.3,-j,0,0,3.4),_(s.stucco,12.33,12.71,-j,0,0,.82),_(s.stucco,12.33,12.71,-j,0,2.46,3.4),_(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),_c(s,_,12.52,.38,.85,2.43,.095,!0);const G=j1.opening/2+j1.pierWidth/2,E=.075,T=G-j1.pierWidth/2,R=(T+E)/2,q=Ye+2,W=q-Ye-.06,C=W/2,F=P.a1;for(const st of[-G,0,G]){const yt=st===0?E:j1.pierWidth/2;r0(s.painted,d,F-.13,F+.13,st-yt,st+yt,Ye,q),r0(s.painted,d,F-.17,F+.17,st-yt-.04,st+yt+.04,q-.055,q)}const V=(st,yt,vt,_t,Nt,Rt,Ft=d)=>{const ae=Jt=>{const ce=Math.abs(Jt),oe=ce<_t?ce/_t:1+(ce-_t)/(vt-_t);return Nt+Rt*(.74-.26*Math.cos(oe*Math.PI))};for(const Jt of[!1,!0]){const ce=new wn,oe=Jt?.36:.28;ce.moveTo(-vt,Jt?ae(-vt)-.044:Nt);for(let xe=1;xe<=24;xe++){const te=vt*(xe/12-1);ce.lineTo(te,Jt?ae(te)-.044:Nt)}for(let xe=24;xe>=0;xe--){const te=vt*(xe/12-1);ce.lineTo(te,ae(te)-(Jt?0:.044))}ce.closePath();const we=new Fn(ce,{depth:oe,bevelEnabled:!1}),[de,Ue]=pt(Ft,st-oe/2,yt);we.applyMatrix4(new Y0().makeBasis(new at(-Ft.cx,0,-Ft.cz),new at(0,1,0),new at(Ft.ax,0,Ft.az)).setPosition(de,0,Ue)),z.push(we)}};V(F,0,P.hw,R,q,.16);for(const st of[-1,1]){const yt=st*R,vt=(T-E)/2,_t=yt-.0425,Nt=yt+.0425,Rt=q+.014;r0(s.ironB,d,F-.151,F-.138,_t,Nt,Rt,Rt+.08),s.ironB.horizontal(G0(d,F-.151,F-.138,_t,Nt),Rt,!1);const Ft=(ce,oe,we,de)=>r0(s.ironB,d,F-oe,F+oe,yt+ce-oe,yt+ce+oe,Ye+we,Ye+de);for(const ce of[-1,1]){Ft(ce*(vt-.02),.019,.05,W);const oe=ce*(vt-.02)*.63;Ft(oe,.011,.05,C-.042),Ft(oe,.011,C+.042,W);const[we,de]=pt(d,F,yt+oe),Ue=new Mn(.045,.01,6,16);Ue.rotateY(Math.atan2(-d.cz,d.cx)).translate(we,Ye+C,de),to.push(Ue),Ft(ce*(vt-.02)*.31,.009,.05,W);for(const xe of[-1,1]){const te=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([We,o0])=>{const[Je,v0]=pt(d,F,yt+ce*We);return new at(Je,Ye+C+xe*o0,v0)});to.push(new Gn(new Fs(te),14,.007,5,!1))}}Ft(0,.01,.05,W);const ae=yt+st*(vt-.02),Jt=yt-st*(vt-.055);r0(s.ironB,d,F-.041,F+.029,Jt-.05,Jt+.05,Ye+C-.15,Ye+C+.025);for(const ce of[.17,W-.405]){r0(s.ironB,d,F-.031,F+.031,ae-.049,ae+.049,Ye+ce,Ye+ce+.045);const[oe,we]=pt(d,F-.028,ae);to.push(qs([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,Ye+ce-.02,we,10))}for(const ce of[.05,W-.045])r0(s.ironB,d,F-.034,F+.034,yt-vt,yt+vt,Ye+ce,Ye+ce+.045)}const B=Po,N=Ye+2.25;for(const st of[-1,1]){const yt=(Nt,Rt,Ft,ae,Jt,ce,oe)=>r0(Nt,d,Rt,Ft,st>0?ae:-Jt,st>0?Jt:-ae,ce,oe);yt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,N),yt(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,N,N+.07),yt(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,Ye,Ye+.16);const vt=pt(d,st>0?B.a0+.4:B.a1-.4,st*B.hw),_t=pt(d,st>0?B.a1-.4:B.a0+.4,st*B.hw);c.push({p:vt,q:_t,n:[-d.cx*st,-d.cz*st],top:N+.05});for(let Nt=B.a0+.6;Nt<B.a1-.4;Nt+=.6){const[Rt,Ft]=pt(d,Nt,st*(B.path+B.hw)/2+st*.05);u.push({x:Rt,z:Ft,nx:d.cx*st,nz:d.cz*st,width:B.hw-B.path-.12,lane:"garden",s:Nt})}}for(const st of[-1,1]){const yt=(Nt,Rt,Ft,ae,Jt,ce,oe)=>r0(Nt,d,Rt,Ft,st>0?ae:-Jt,st>0?Jt:-ae,ce,oe);yt(s.stucco,P.a0,P.a1+.3,P.hw,P.hw+.3,3.4,6.14),yt(s.painted,P.a0,P.a1+.32,P.hw-.025,P.hw+.32,6.14,6.22),yt(s.stucco,P.a1+.1,P.a1+.3,P.hw+.3,B.hw,0,6.14),yt(s.painted,P.a1+.08,P.a1+.32,P.hw+.32,B.hw,6.14,6.22),yt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,N+.07,6.14),yt(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const vt=P.a1-(st>0?.98:1.38),_t=st>0?3.63:3.82;yt(s.timberDark,vt-.44,vt+.44,P.hw-.055,P.hw,_t,5.25);for(let Nt=0;Nt<2;Nt++){const Rt=vt-.395+.405*Nt;yt(s.shutterG,Rt,Rt+.385,P.hw-.071,P.hw-.055,_t+.04,5.21)}yt(s.terra,vt-.5,vt+.5,P.hw-.2,P.hw,_t-.065,_t),s.painted.horizontal(G0(d,vt-.5,vt+.5,st*P.hw,st*(P.hw-.2)),_t-.065,!1);for(let Nt=-4;Nt<=4;Nt++)yt(s.ironB,vt+Nt*.11-.009,vt+Nt*.11+.009,P.hw-.168,P.hw-.15,_t,_t+.88);yt(s.ironB,vt-.46,vt+.46,P.hw-.18,P.hw-.14,_t+.88,_t+.915);for(const Nt of[vt-.46,vt+.44])yt(s.ironB,Nt,Nt+.02,P.hw-.14,P.hw,_t+.88,_t+.915)}{const vt=(_t,Nt,Rt,Ft,ae,Jt)=>r0(_t,d,27.85-Ft,27.85+Ft,-.52+Nt,-.52+Rt,ae,Jt);for(const _t of[-1,1]){const Nt=_t*.575;vt(s.painted,Math.min(.99*_t,1.54*_t),Math.max(.99*_t,1.54*_t),.14,0,2.56);for(let Rt=-3;Rt<=3;Rt++){const Ft=Nt+Rt*.135;vt(s.ironB,Ft-.013,Ft+.013,.017,.04,2.3)}for(const Rt of[.04,2.26])vt(s.ironB,Nt-.415,Nt+.415,.021,Rt,Rt+.04);if(_t<0)for(let Rt=0;Rt<6;Rt++){const Ft=Nt-.405+Rt*.135;r0(s.timber,d,27.85+.028,27.85+.075,-.52+Ft,-.52+Ft+.133,0,2.3)}}vt(s.painted,-.16,.16,.14,0,2.3),vt(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),r0(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),r0(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=An.find(st=>st.id==="6265201UF1366N_part2");if(H){const[st,yt]=[...H.ring].sort((xe,te)=>ve(d,...xe)[0]-ve(d,...te)[0]).slice(0,2).sort((xe,te)=>ve(d,...xe)[1]-ve(d,...te)[1]),vt=yt[0]-st[0],_t=yt[1]-st[1],Nt=Math.hypot(vt,_t),Rt=Nt/2,Ft=a0([(st[0]+yt[0])/2,(st[1]+yt[1])/2],[_t,-vt]),ae=(xe,te,We,o0,Je,v0,ne)=>r0(xe,Ft,te,We,o0,Je,v0,ne),Jt=2.17,ce=1.08,oe=4.22,we=5.7,de=6.06,Ue=2.2;z.push(ga(Ft,0,Rt,0,oe,ce,Jt,.32)),ae(s.stucco,.32,Ue,-Rt,Rt,Jt+ce,de),s.soffit.horizontal(G0(Ft,.32,Ue,-ce,ce),Jt+ce,!1),ae(s.painted,0,.32,-Rt,Rt,we,de),ae(s.painted,-.035,.32,-.083,.083,oe,we),ae(s.painted,-.055,0,-Rt,Rt,we,we+.07),ae(s.painted,-.052,0,-Rt,Rt,oe-.1,oe),ae(s.ironB,-.065,0,-.054,.054,3.55,3.92),ae(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ae(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ae(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ae(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const xe of[-.092,.092])ae(s.ironB,-.353,-.329,xe-.012,xe+.012,3.51,3.83);for(const xe of[-1,1]){const te=(We,o0,Je,v0,ne,be,Te)=>ae(We,o0,Je,xe>0?v0:-ne,xe>0?ne:-v0,be,Te);te(s.stucco,.32,Ue,ce,Rt,0,Jt+ce),te(s.painted,0,.32,Rt-.16,Rt,oe,we),te(s.timberDark,.12,.32,.083,Rt-.16,oe,we);for(let We=0;We<3;We++){const o0=(Rt-.3)/3,Je=.12+We*o0;if(We===2){te(s.timberDark,.065,.12,Je,Je+o0-.035,oe+.06,we-.065);for(let v0=0;v0<18;v0++){const ne=oe+.092+.074*v0;te(s.timber,.043,.065,Je+.023,Je+o0-.058,ne,ne+.042)}}else te(s.glass,.1,.12,Je,Je+o0-.035,oe+.06,we-.065);We<2&&te(s.timberDark,.085,.1,Je,Je+o0-.035,oe+.67,oe+.703)}}for(const xe of[-1,1]){const te=xe<0?-Rt+.16:.083,We=xe<0?-.083:Rt-.16;ae(s.painted,-.075,.12,te,We,oe,oe+.045),s.painted.horizontal(G0(Ft,-.075,0,te,We),oe,!1)}for(let xe=0;xe<16;xe++){const[te,We]=pt(Ft,-.589,(xe-7.5)*Nt/16),o0=new Mn(.074,.012,5,9,Math.PI);o0.rotateY(Math.atan2(-Ft.cz,Ft.cx)).translate(te,de-.081,We),Qa.push(o0)}G1(s,{p:yt,d:[-Ft.cx,-Ft.cz],n:[-Ft.ax,-Ft.az],len:Nt,H:de},1.7)}r0(s.painted,d,B.a1-.032,B.a1+.232,-1.7,B.hw,N,N+.055),S(B.a0,B.a1+.3,-1.7,B.hw),r0(s.painted,d,B.a1,B.a1+.2,-1.7,B.hw,Ye,N),c.push({p:pt(d,P.a0+.2,P.hw),q:pt(d,P.a1-.2,P.hw),n:[-d.cx,-d.cz],top:3.4}),c.push({p:pt(d,P.a1-.2,-P.hw),q:pt(d,P.a0+.2,-P.hw),n:[d.cx,d.cz],top:3.4});const K=[],ft=[],gt=new Be,Wt=new Be,Tt=(st,yt,vt,_t)=>{const[Nt,Rt]=pt(d,st,yt),Ft=new at(-Math.sign(yt)*d.cx,0,-Math.sign(yt)*d.cz),ae=new Ds().setFromUnitVectors(new at(0,1,0),Ft),Jt=qs([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);K.push(Jt.applyQuaternion(ae).translate(Nt,Ye+vt,Rt)),K.push(new Ma(_t,14,10).translate(Nt+.045*Ft.x,Ye+vt,Rt+.045*Ft.z))};for(const{side:st,along:yt,width:vt,height:_t,bays:Nt}of w1){const Rt=(de,Ue,xe,te,We,o0,Je)=>r0(de,d,Ue,xe,st*i0-Math.max(st*te,st*We),st*i0-Math.min(st*te,st*We),Ye+o0,Ye+Je),Ft=yt-vt/2,ae=yt+vt/2,Jt=6.55,ce=Wa/2,oe=Nt[0]-ce,we=Nt[1]+ce;for(const[de,Ue]of[[0,oe],[Nt[0]+ce,Ft-.1],[ae+.1,Nt[1]-ce],[we,Jt-.44],[Jt+.44,y]])Rt(s.painted,de,Ue,-lr-.06,0,-Ye,2.65);Rt(gt,oe,we,-.025,.016,-.04,Ts),Rt(s.painted,Ft-.1,ae+.1,-.3,0,_t+.08,2.65),s.painted.horizontal(G0(d,Ft-.1,ae+.1,st*i0,st*(i0+.27)),Ye+_t+.08,!1),Rt(s.terra,Ft-.1,ae+.1,-.26,-.025,0,Ts);for(const de of Nt){const Ue=de-ce,xe=de+ce,te=lr,We=Ts;Rt(s.terra,Ue,xe,-te-.04,-.025,0,We);const o0=new wn;o0.moveTo(-ce,2.1),o0.quadraticCurveTo(0,2.32,ce,2.1),o0.lineTo(ce,2.65),o0.lineTo(-ce,2.65),o0.closePath();const Je=new Fn(o0,{depth:te+.05,bevelEnabled:!1,curveSegments:18}),[v0,ne]=pt(d,de,st*i0+Math.min(st,0)*(te+.05));Je.applyMatrix4(new Y0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(v0,Ye,ne));const be=new l0(Je,t.painted);be.castShadow=be.receiveShadow=!0,n.add(be);const Te=st>0&&de===Nt[1],Ie=Te?s.timberDark:s.timber,_e=(Ge,Ee,Ce,Ze,Le,He,Pt)=>Rt(Ge,de+Ee,de+Ce,Ze-te,Le-te,We+He,We+Pt);_e(s.timberDark,-ce,ce,-.07,-.015,0,2.14),_e(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ge of[-1,1])_e(s.timberDark,Ge*.438-.023,Ge*.438+.023,-.016,.036,0,2.045),_e(Ie,Ge*.373-.036,Ge*.373+.036,.007,.026,.02,1.98);for(const Ge of[.02,.82,1.9])_e(Ie,-.34,.34,.007,.026,Ge,Ge+.08);for(let Ge=0;Ge<6;Ge++){const Ee=-.33+Ge*.11,Ce=Ie.seed;for(const[Ze,Le]of[[.1,.82],[.9,1.9]])Te&&(Ie.seed=-(Le-Ze)),_e(Ie,Ee,Ee+.106,.008,.017,Ze,Le);Ie.seed=Ce}_e(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ge of[-.11,0,.11]){const[Ee,Ce]=pt(d,de+Ge,st*(i0+te-.034));ft.push(new No(.011,.011,.36,10).translate(Ee,Ye+We+1.36,Ce));for(const Pt of[1.19,1.53]){const[ee,Pe]=pt(d,de+Ge,st*(i0+te-.023));to.push(new Ma(.017,10,6).translate(ee,Ye+We+Pt,Pe))}const[Ze,Le]=pt(d,de,st*(i0+te-.051)),He=new Ds().setFromUnitVectors(new at(0,1,0),new at(d.ax,0,d.az));ft.push(new No(.01,.01,.36,10).applyQuaternion(He).translate(Ze,Ye+We+1.36+Ge,Le))}if(Tt(de-.32,st*(i0+te-.025),We+.86,.03),Te)Rt(s.terra,de-.307,de+.307,-.82,-.203,We,We+.004);else{Rt(s.painted,de-.37,de+.37,-.82,-.14,We,We+.004);const Ge=(Ee,Ce)=>{const Ze=st*(i0+Ce);Wt.horizontal(G0(d,Ee-.035,Ee+.035,Ze-.035,Ze+.035),Ye+We+.006,!0,(Le,He)=>{const[Pt,ee]=ve(d,Le,He);return[.5-st*(Pt-Ee)/.07,.5+st*(ee-Ze)/.07]})};for(let Ee=0;Ee<10;Ee++)Ge(de+(Ee-4.5)*.073,.18);for(const Ee of[-1,1])for(let Ce=1;Ce<=8;Ce++)Ge(de+Ee*.3285,.18+Ce*.073)}Rt(s.coir,de-.29,de+.29,-.81,-.22,We+.004,We+.019),Rt(s.painted,Ue,Ue+.022,-.46,-.38,1.16,1.25)}Rt(s.timberDark,Ft-.1,ae+.1,-.25,-.19,Ts,_t+.08);for(const de of[Ft-.1,ae])Rt(s.timberDark,de,de+.1,-.19,-.135,Ts,_t),Rt(s.timber,de+.016,de+.084,-.135,-.128,Ts,_t);Rt(s.timberDark,Ft-.1,ae+.1,-.19,-.135,_t,_t+.08),Rt(s.timber,Ft-.084,ae+.084,-.135,-.128,_t,_t+.064);for(const de of[Ft,yt]){const Ue=de+vt/2;Rt(s.timberDark,de+.004,Ue-.004,-.19,-.16,Ts+.004,_t);for(const[xe,te]of[[.12,.79],[.9,_t-.1]]){const We=(Je,v0)=>{const ne=de+.06+Je,be=Ue-.06-Je,Te=xe+Je,Ie=te-Je,_e=(Ee,Ce)=>{const[Ze,Le]=pt(d,Ee,st*(i0+v0));return[Ze,Ye+Ce,Le]},Ge=[_e(ne,Te),_e(be,Te),_e(be,Ie),_e(ne,Ie)];return st===1?Ge.reverse():Ge};let o0=We(0,.16);for(const[Je,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ne=We(Je,v0);for(let be=0;be<4;++be){const Te=(be+1)%4;(Je===.028||Je===.037?s.timber:s.timberDark).quad(o0[be],o0[Te],ne[Te],ne[be])}o0=ne}s.timber.quad(o0[0],o0[1],o0[2],o0[3],de,xe)}}for(const de of[-.042,.042])for(const Ue of[.24,.85,1.81]){const[xe,te]=pt(d,yt+de,st*(i0+.154));K.push(qs([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],xe,Ye+Ue-.03,te,10))}Tt(yt+st*(vt/2-.042),st*(i0+.16),.85,.021),Rt(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),Rt(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(G0(d,Jt-.44,Jt+.44,st*i0,st*(i0+.17)),Ye+2.08,!1),Rt(s.terra,Jt-.46,Jt+.46,-.25,.065,.96,1),s.terra.horizontal(G0(d,Jt-.46,Jt+.46,st*i0,st*(i0-.065)),Ye+.96,!1),Rt(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),_o(s,Rt,Jt-.44,Jt,1,2.08,-.16,s.timberDark),_o(s,Rt,Jt,Jt+.44,1,2.08,-.16,s.timberDark),Rt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const de of[5.575,5.876])Rt(s.painted,de,de+.029,0,.019,.17,.45);for(const de of[.17,.422])Rt(s.painted,5.604,5.876,0,.019,de,de+.028);for(let de=0;de<10;de++){const Ue=.198+.0224*de;Rt(s.painted,5.604,5.876,.004,.014,Ue,Ue+.019)}}const Ct=new l0(an(ft),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,n.add(Ct);const jt=new l0(an(K),t.brass);jt.name="elena-brass-knobs",n.add(jt);const Ot=io.signs[0],[he,Et]=pt(d,Math.min(Ot.along,A-Ot.width/2-.05),i0);p.push({x:he,z:Et,y:Ye+Ot.up,nx:-d.cx,nz:-d.cz,text:Ot.text.join(" "),w:Ot.width});const re=io.hatch;r0(s.painted,d,re.along-re.width/2,re.along+re.width/2,i0-.025,i0,re.up-re.height/2,re.up+re.height/2);const ye=new Be;Ti(s,d,io.lantern.along,Sn,ye);const[Qt,Ht]=pt(d,io.lantern.along,0),Ae=new l0(qs([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Qt,Sn-.386,Ht,16),t.ceramicWhite);Ae.name="elena-unlit-globe",n.add(Ae);{const st=pt(d,-.3,i0+.3),yt=pt(d,-.3,-i0-.3),vt=yt[0]-st[0],_t=yt[1]-st[1],Nt=Math.hypot(vt,_t),Rt=[vt/Nt,_t/Nt];G1(s,{p:st,d:Rt,n:[Rt[1],-Rt[0]],len:Nt,H:v})}{const st=fo.gateway,yt=st.opening[1],vt=st.thickness/2,_t=new wn;_t.moveTo(-yt-.16,0),_t.lineTo(-yt,0);const Nt=st.archCrown+.033;_t.lineTo(-yt,Nt),_t.lineTo(yt,Nt),_t.lineTo(yt,0),_t.lineTo(yt+.16,0),_t.lineTo(yt+.16,st.top-.13),_t.quadraticCurveTo(0,st.top+.13,-yt-.16,st.top-.13);const Rt=new Fn(_t,{depth:st.thickness,bevelEnabled:!1,curveSegments:24});Rt.rotateY(Math.atan2(qe.ax,qe.az));const[Ft,ae]=pt(qe,-vt,0);Rt.translate(Ft,0,ae),x.add(Rt),z.push(Rt);const Jt=(ne,be,Te,Ie)=>{const _e=new wn,Ge=.145*(ne/.98)**2,Ee=st.top-.005-Ge-Te;_e.moveTo(-ne,Ee),_e.quadraticCurveTo(0,Ee+2*Ge,ne,Ee),_e.lineTo(ne,Ee+Ie),_e.quadraticCurveTo(0,Ee+Ie+2*Ge,-ne,Ee+Ie);const Ce=new Fn(_e,{depth:2*be,bevelEnabled:!1,curveSegments:24}),[Ze,Le]=pt(qe,-be,0);return Ce.rotateY(Math.atan2(qe.ax,qe.az)).translate(Ze,0,Le)},ce=an([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);x.add(ce),z.push(ce),r0(s.ironB,qe,-.141,.01,-yt,yt,st.archCrown,Nt+.002),s.ironB.horizontal(G0(qe,-.141,.01,-yt,yt),st.archCrown,!1);const oe=s.ironB.seed;for(const[ne,be,Te,Ie]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const _e=Ie/2,Ge=_e-Te;r0(s.ironB,qe,ne-_e,ne+_e,be-_e,be+_e,-.004,.002),s.ironB.seed=-3170,r0(s.ironB,qe,ne-Ge,ne+Ge,be-Ge,be+Ge,.002,.004),s.ironB.seed=oe;for(const Ee of[-1,1]){const Ce=ne+Ee*(Ge-.045);r0(s.ironB,qe,Ce-.018,Ce+.018,be-.006,be+.006,.004,.005)}}r0(s.ironB,qe,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const ne of[-.39,-.164])r0(s.ironB,qe,-3.45,-3.19,ne,ne+.014,.002,.005);for(let ne=0;ne<9;ne++){const be=-3.45+.03*ne;r0(s.ironB,qe,be,be+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const ne=yt+.146,be=vt+.005;r0(s.ceramic,qe,vt-.001,be,ne-.11,ne+.11,1.575,1.935);const Te=(Ie,_e,Ge)=>{const[Ee,Ce]=pt(qe,be+.002,ne+.081),[Ze,Le]=pt(qe,be+.002,ne+.081-_e);s.glass.quad([Ee,Ie,Ce],[Ze,Ie,Le],[Ze,Ie+Ge,Le],[Ee,Ie+Ge,Ce])};Te(1.892,.157,.014);for(const[Ie,_e]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Te(Ie,_e,.009),Te(Ie-.019,_e*.81,.008);Te(1.611,.169,.009)}for(const ne of st.points){const be=ve(qe,ne[0],ne[1])[1],Te=Math.sign(be),Ie=(fe,ue,Qe,m0,u0,R0,n0)=>r0(fe,qe,ue,Qe,Math.min(m0*Te,u0*Te),Math.max(m0*Te,u0*Te),R0,n0);Ie(s.painted,-vt,vt,yt+.16,Math.abs(be),0,st.height),Ie(s.painted,-vt-.025,vt+.025,yt+.14,Math.abs(be),1.99,2.06);for(const fe of[-vt-.025,vt])s.painted.horizontal(G0(qe,fe,fe+.025,Te*(yt+.14),be),1.99,!1);const _e=td(Te),Ge=pt(qe,_e.a,_e.c),Ee=a0(Ge,[_e.da*qe.ax+_e.dc*qe.cx,_e.da*qe.az+_e.dc*qe.cz]),Ce=(fe,ue,Qe,m0,u0)=>{r0(s.ironB,Ee,fe,ue,-Qe,Qe,m0,u0),s.ironB.horizontal(G0(Ee,fe,ue,-Qe,Qe),m0,!1)},Ze=.72/6,Le=1.085;Ce(0,.75,.014,.045,.076),Ce(0,.75,.014,2.094,2.125);for(const fe of[.015,.735])Ce(fe-.014,fe+.014,.015,.073,2.097);for(const fe of[Le-.335,Le+.335])Ce(.026,.724,.009,fe-.006,fe+.006);for(let fe=1;fe<=5;fe++){const ue=.015+Ze*fe;if(fe===1||fe===5){Ce(ue-.007,ue+.007,.0055,.074,Le-.041),Ce(ue-.007,ue+.007,.0055,Le+.041,2.096);const[Qe,m0]=pt(Ee,ue,0);to.push(new Mn(.041,.007,6,16).rotateY(-Math.atan2(Ee.az,Ee.ax)).translate(Qe,Le,m0))}else Ce(ue-.006,ue+.006,.005,.074,2.096)}for(const fe of[-1,1])for(const ue of[-1,1]){const Qe=m0=>{const u0=m0.map(([R0,n0])=>{const[C0,_0]=pt(Ee,.375+fe*R0,0);return new at(C0,Le+ue*n0,_0)});to.push(new Gn(new Fs(u0),20,.0045,5,!1))};Qe([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Qe([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const fe of[-1,1])Ce(.363,.387,.009,Le+fe*.244-.017,Le+fe*.244+.017);Ie(s.ironB,-.14,-.101,yt-.026,yt+.002,0,st.archCrown+.003);for(const fe of[.23,1.54])Ie(s.ironB,-.22,-.112,yt-.037,yt+.04,fe,fe+.07),s.ironB.horizontal(G0(qe,-.22,-.112,Te*(yt-.037),Te*(yt+.04)),fe,!1);const[He,Pt]=pt(qe,.16,Te*1.01),[ee,Pe]=pt(qe,.16,Te*2.38);if(c.push({p:[He,Pt],q:[ee,Pe],n:[-qe.ax,-qe.az],top:2.42,base:1.65}),Te<0){const fe=fo.walls.find(j0=>j0.id==="elena-north-patio-east"),ue=fe.doors[0],{from:Qe,to:m0}=fo.lane,u0=a0([qe.ox,qe.oz],[m0[0]-Qe[0],m0[1]-Qe[1]]),R0=ve(u0,ue.at[0],ue.at[1])[0],n0=.87,C0=n0+fe.thickness,_0=8.75,B0=ue.width+.18,A0=R0-B0/2,I0=(j0,y0,q0,Ls,Ho,jn,k1)=>r0(j0,u0,y0,q0,-Ho,-Ls,jn,k1);I0(s.stucco,.12,_0,n0,C0,-.012,fe.height),I0(s.painted,.12,_0,n0-.012,C0+.014,fe.height,fe.height+.045),s.painted.horizontal(G0(u0,.12,_0,-n0,.012-n0),fe.height,!1),I0(e,.14,_0,.748,n0+.01,-.005,.003);for(const j0 of[R0-B0,R0]){const y0=j0-ue.width/2,q0=j0+ue.width/2;I0(s.timberDark,y0,q0,n0-.014,n0+.012,0,ue.height);for(let Ho=0;Ho<9;Ho++){const jn=y0+Ho*ue.width/9;I0(s.timberDark,jn+.002,jn+ue.width/9-.002,n0-.023,n0-.014,.018,ue.height)}for(const Ho of[y0,q0-.055])I0(s.timberDark,Ho,Ho+.055,n0-.036,n0-.023,.008,ue.height);for(const Ho of[.015,.74,ue.height-.065])I0(s.timberDark,y0+.055,q0-.055,n0-.036,n0-.023,Ho,Ho+.058);const Ls=j0<A0?y0+.08:q0-.08;I0(s.ironB,Ls-.015,Ls+.015,n0-.068,n0-.022,.916,.95),I0(s.ironB,Ls-.028,Ls+.028,n0-.095,n0-.066,.905,.961)}for(const j0 of[A0-B0,A0,A0+B0])I0(s.painted,j0-.09,j0+.09,n0-.082,n0+.02,0,fe.height+.065);I0(s.painted,A0-B0-.09,A0+B0+.09,n0-.079,n0+.03,ue.height,fe.height+.065),s.painted.horizontal(G0(u0,A0-B0-.09,A0+B0+.09,-n0,.079-n0),ue.height,!1);const Oo=a0(pt(u0,A0,-.915),[u0.cx,u0.cz]);V(0,0,B0+.14,B0/2,fe.height+.045,.25,Oo);const Go=A0+B0+.27;for(const[j0,y0,q0]of[[1.64,.105,.16],[1.38,.22,.113]])I0(s.ironB,Go-y0/2,Go+y0/2,n0-.014,n0+.003,j0-q0/2,j0+q0/2),I0(s.painted,Go-y0/2+.012,Go+y0/2-.012,n0-.018,n0-.014,j0-q0/2+.012,j0+q0/2-.012);I0(s.painted,Go-.034,Go+.034,n0-.025,n0+.002,1.035,1.145),I0(s.ironB,Go-.014,Go+.014,n0-.034,n0-.025,1.076,1.104);continue}const ge=1.36;Ie(s.painted,.13,8.75,ge,ge+.18,0,2.78),Ie(s.painted,.13,8.75,ge-.025,ge+.205,1.87,1.94);for(const fe of[ge-.025,ge+.18])s.painted.horizontal(G0(qe,.13,8.75,fe,fe+.025),1.87,!1);{const u0=(y0,q0,Ls,Ho,jn,k1)=>y0.horizontal(G0(qe,q0,Ls,Ho,jn),k1,!1);Ie(s.timberDark,2.55,4.17,ge-.03,ge,.62,2.02);const R0=Math.round((2.02-.65)/.049),n0=(2.02-.65)/R0;for(let y0=0;y0<R0;y0++){const q0=.635+y0*n0;Ie(s.timber,2.55,4.17,ge-.045,ge-.03,q0,q0+n0-.009),u0(s.timber,2.55,4.17,ge-.045,ge-.03,q0)}const C0=2.55-.065,_0=4.17+.065;Ie(s.painted,C0,_0,ge-.22,ge,.51,.6),Ie(s.terra,2.55-.08,4.17+.08,ge-.24,ge,.6,.635),u0(s.painted,C0,_0,ge-.22,ge,.51),u0(s.terra,C0,_0,ge-.24,ge-.22,.6);for(const[y0,q0]of[[2.55-.08,C0],[_0,4.17+.08]])u0(s.terra,y0,q0,ge-.24,ge,.6);const B0=12,A0=.011,I0=s.ironG,Oo=2.02+.05;for(let y0=0;y0<=B0;y0++){const q0=2.55+1.62*y0/B0;Ie(I0,q0-A0,q0+A0,ge-.212,ge-.19,.63,Oo)}const Go=[.7,1.46,2.04],j0=.028;for(const y0 of Go){Ie(I0,2.55,4.17,ge-.22,ge-.185,y0,y0+j0),u0(I0,2.55,4.17,ge-.22,ge-.185,y0);for(const q0 of[2.55,4.17])Ie(I0,q0-.01,q0+.01,ge-.185,ge,y0,y0+j0),u0(I0,q0-.01,q0+.01,ge-.185,ge,y0)}}for(const fe of bc)Ie(s.painted,fe-.4,fe+.4,.79,ge,0,.31),Ie(s.coir,fe-.36,fe+.36,.84,ge-.05,.31,.32)}{const be=(Ge,Ee,Ce,Ze,Le,He,Pt)=>r0(Ge,qe,-Le,-Ze,-3.182+Ee,-3.182+Ce,He,Pt);be(s.painted,-.503,.503,.146,.204,0,2.035),be(s.ironB,-.405,.405,.201,.21,.025,1.967);const Te=s.timberDark.seed;s.timberDark.seed=15,be(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ge of[-1,1]){const Ee=Ge*.346;be(s.timberDark,Ee-.034,Ee+.034,.227,.249,.05,1.93);const Ce=Ge*.447;be(s.painted,Ce-.043,Ce+.043,.202,.276,0,2.012)}for(const[Ge,Ee]of[[.05,.149],[.699,.788],[1.826,1.93]])be(s.timberDark,-.313,.313,.228,.249,Ge,Ee);s.timberDark.seed=Te,be(s.terra,-.429,.429,.188,.359,.004,.041),be(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[Ie,_e]=pt(qe,-.278,-3.182-.327);to.push(new Ma(.031,10,8).translate(Ie,.969,_e));for(const[Ge,Ee,Ce,Ze]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Le=new wn;Le.moveTo(-Ge,Ce),Le.quadraticCurveTo(0,Ce+.154,Ge,Ce),Le.lineTo(Ge,Ce+Ze),Le.quadraticCurveTo(0,Ce+Ze+.154,-Ge,Ce+Ze),Le.closePath();const He=new Fn(Le,{depth:Ee+.164,bevelEnabled:!1,curveSegments:18}),[Pt,ee]=pt(qe,-Ee,-3.182);He.rotateY(Math.atan2(qe.ax,qe.az)).translate(Pt,0,ee),x.add(He),z.push(He)}be(s.painted,-.452,.452,.152,.24,1.97,2.084)}const we=nc.walls.find(ne=>ne.id==="elena-north-corner-patio-wall");for(let ne=0;ne<2;ne++){const be=we.points[ne],Te=we.points[ne+1],Ie=Math.hypot(Te[0]-be[0],Te[1]-be[1]),_e=[(Te[0]-be[0])/Ie,(Te[1]-be[1])/Ie],Ge=[_e[1],-_e[0]],Ee={p:be,d:_e,n:Ge,H:we.height},Ce=Lo(Ee);Ce(s.stucco,ne===1?.012:-.12,Ie,-we.thickness,0,0,we.height),Ce(s.painted,-.14,Ie+.14,-we.thickness-.03,.04,we.height,we.height+.065);const Ze=(Le,He=0)=>[be[0]+Le*_e[0]+He*Ge[0],be[1]+Le*_e[1]+He*Ge[1]];if(ne)J4(s,Ee,n,t,h,Hr.lamp.out+we.thickness/2);else{const{centre:Le,y:He,tileW:Pt,words:ee,gap:Pe}=Hr.sign,[ge,fe]=Ze(Le-.04);p.push({x:ge,z:fe,y:He,nx:Ge[0],nz:Ge[1],text:ee.join(" "),w:ee.join("").length*Pt+2*Pe});const ue=we.doors[0],Qe=Math.hypot(ue.at[0]-be[0],ue.at[1]-be[1]);for(let m0=0;m0<10;m0++){const u0=Qe+ue.width*(m0/10-.5);Ce(s.timberDark,u0,u0+ue.width/10-.003,0,.046,0,ue.height)}Ce(s.ironB,Qe-.07,Qe-.035,.04,.1,1.07,1.14)}for(const Le of Hr.climbers.filter(He=>He.segment===ne))c.push({p:Ze(Le.from),q:Ze(Le.to),n:Ge,top:Le.base+Le.height-.17,base:Le.base,stemAt:ne===0?.36:void 0})}const de=O0.doorWidth/2;r0(s.painted,g,-2.5/2,O0.wallWidth/2,-.09,.09,0,O0.wallHeight+O0.rise);const Ue=s.painted.seed,xe=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const ne of O0.steps){r0(s.painted,g,-ne.width/2,ne.width/2,ne.front,ne.back,0,ne.top-.02),r0(s.painted,g,-ne.width/2+.001,ne.width/2-.001,ne.front+.002,ne.back-.001,ne.top-.02,ne.top-.003);for(let be=0;be<6;be++){const Te=ne.width*(be/6-.5);r0(s.terra,g,Te,Te+ne.width/6-.004,ne.front,ne.back-.004,ne.top-.02,ne.top)}}s.painted.seed=Ue,s.terra.seed=xe;{const{height:ne,ring:be}=O0.bed,[Te,Ie]=O0.steps,[_e,Ge]=ve(g,be[0][0],be[0][1]),[Ee,Ce]=ve(g,...pt(g0,0,.92)),Ze=Ie.width/2,Le=Te.width/2+.14,He=-.18/2,Pt=(ue,Qe)=>pt(g,ue,Qe),ee=[Pt(Ze,He),Pt(Ze,Ie.back),Pt(Ze,Te.back),Pt(Le-.003,Te.back),Pt(Le-.003,Ce-.003),Pt(Ee,Ce-.003),Pt(Ee,He)],Pe=(ue,Qe,m0)=>s.painted.quad([Qe[0],m0,Qe[1]],[ue[0],m0,ue[1]],[ue[0],ne,ue[1]],[Qe[0],ne,Qe[1]]);Pe(ee[1],ee[2],Ie.top-.02);for(let ue=2;ue<ee.length-1;ue++)Pe(ee[ue],ee[ue+1],ue===2?Te.top-.02:-.012);const ge=ne-.06,fe=[Pt(Le+.035,Ge+.105),Pt(Le+.035,Te.back+.035),Pt(_e+.014,Te.back+.035),Pt(_e+.014,He-.11),Pt(Ee-.06,He-.11),Pt(Ee-.06,Ge+.105)];s.painted.horizontal(ee,ne,!0,void 0,[fe]);for(let ue=0;ue<fe.length;ue++)Pe(fe[ue],fe[(ue+1)%fe.length],ge);s.coir.horizontal(fe,ge)}{const{ring:ne,height:be}=O0.eastPlanter,[,,[Te],[,Ie],[_e]]=ne.map(([ue,Qe])=>ve(g,ue,Qe)),[Ge,Ee,Ce]=O0.steps,Ze=-Ee.width/2,Le=-.18/2,He=(ue,Qe)=>pt(g,ue,Qe),Pt=_e+.12,ee=[He(Ze,Le),He(Ze,Ce.front),He(Ze,Ee.back-.004),He(Ze,Ge.back),He(-Ge.width/2,Ge.back),He(Te,Ge.back),He(Te,Ie+.03),He(Te-.009,Ie+.009),He(Te-.03,Ie),He(Pt,Ie),He(Pt,-1.119),He(_e-.018,-1.119),He(_e-.018,Le),He(-2.5/2,Le)],Pe=(ue,Qe,m0)=>{for(let u0=0;u0<m0;u0++){const[R0,n0]=ue[u0],[C0,_0]=ue[(u0+1)%ue.length],B0=Qe[u0]??-.012;B0>=be||s.painted.quad([R0,B0,n0],[C0,B0,_0],[C0,be,_0],[R0,be,n0])}};Pe(ee,[Ce.top,Ee.top-.02,Ee.top,Ge.top-.02],ee.length-1);const ge=[He(_e+.1,Ie+.12),He(Te,Ie+.12),He(Te,Le-.09),He(_e+.1,Le-.09)];s.painted.horizontal(ee,be,!0,void 0,[ge]);const fe=be-.065;Pe(ge,ge.map(()=>fe),ge.length),s.coir.horizontal(ge,fe)}{const ne=O0.rise,be=ne+O0.doorHeight,Te=de-.054,Ie=Te-.077,_e=s.timberDark,Ge=_e.seed,Ee=(ue,Qe,m0)=>{const[u0,R0]=pt(g,ue,Qe);return[u0,m0,R0]},Ce=[[ne+.009,ne+.124],[ne+.67,ne+.819],[be-.168,be-.079]];r0(_e,g,-de,de,-.098,-.086,ne,be);for(const[ue,Qe]of[[Ce[0][1],Ce[1][0]],[Ce[1][1],Ce[2][0]]]){const m0=Qe-ue,u0=Ye+Ts+.1;_e.seed=-m0;for(let R0=0;R0<4;R0++){const n0=Ie*(R0*.5-1),C0=n0+Ie*.5,_0=(A0,I0)=>[R0%2?.106-A0:A0,u0+(R0<2?I0:m0-I0)],B0=(A0,I0,Oo,Go,j0,y0)=>_e.quadUV(Ee(A0,I0,ue),Ee(A0,I0,Qe),Ee(Go,j0,Qe),Ee(Go,j0,ue),_0(Oo,0),_0(Oo,m0),_0(y0,m0),_0(y0,0));B0(n0,-.098,0,n0+.005,-.108,.003),B0(n0+.005,-.108,.003,C0-.005,-.108,.103),B0(C0-.005,-.108,.103,C0,-.098,.106)}}_e.seed=Ge;for(const ue of[-1,1]){const Qe=(m0,u0,R0,n0)=>r0(_e,g,ue>0?m0:-u0,ue>0?u0:-m0,R0,-.097,ne,n0);Qe(Ie,Te,-.13,be-.079),Qe(Te+.009,de,-.125,be-.046),Qe(Te+.017,Te+.032,-.142,be-.061)}r0(_e,g,-de,de,-.125,-.097,be-.046,be),r0(_e,g,-Te-.032,Te+.032,-.142,-.097,be-.061,be-.046),_e.horizontal(G0(g,-Te-.032,Te+.032,-.142,-.098),be-.061,!1);for(const[ue,Qe]of Ce){const m0=(u0,R0,n0,C0)=>_e.quadUV(Ee(-Ie,R0,u0),Ee(-Ie,C0,n0),Ee(Ie,C0,n0),Ee(Ie,R0,u0),[u0,0],[n0,0],[n0,2*Ie],[u0,2*Ie]);m0(ue,-.098,ue,-.124),m0(ue,-.124,ue+.007,-.13),m0(ue+.007,-.13,Qe-.007,-.13),m0(Qe-.007,-.13,Qe,-.124),m0(Qe,-.124,Qe,-.098)}const Ze=-Te+.041,Le=ne+.81;r0(s.ironB,g,Ze-.017,Ze+.017,-.141,-.128,Le-.126,Le+.058),r0(s.ironB,g,Ze-.009,Ze+.009,-.18,-.139,Le-.009,Le+.009),r0(s.ironB,g,Ze-.012,Ze+.079,-.184,-.17,Le-.009,Le+.009);const[He,Pt]=pt(g,Ze+.049,-.129),ee=new at(-g.cx,0,-g.cz),Pe=new Ds().setFromUnitVectors(new at(0,1,0),ee),ge=qs([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);to.push(ge.applyQuaternion(Pe).translate(He,Le-.091,Pt));for(const ue of[-de-O0.frame.width,de])r0(s.painted,g,ue,ue+O0.frame.width,-.15,.1,0,2.36);r0(s.painted,g,-de,de,-.15,.1,be,2.36),s.painted.horizontal(G0(g,-de,de,-.15,-.125),be,!1);const fe=(ue,Qe,m0,u0,R0)=>{const n0=_0=>{const B0=ue*(_0/8-1),A0=.0275*(1+Math.cos(Math.PI*B0/ue)),I0=(Oo,Go)=>{const[j0,y0]=pt(g,B0,Oo);return[j0,Go+A0,y0]};return[I0(Qe-.06,u0),I0(-Qe,u0),I0(-Qe,m0),I0(Qe-.06,m0)]};let C0=n0(0);s.painted.quad(C0[0],C0[1],C0[2],C0[3]);for(let _0=1;_0<=16;_0++){const B0=n0(_0);for(let A0=R0?0:1;A0<4;A0++){const I0=(A0+1)%4;s.painted.quad(C0[A0],B0[A0],B0[I0],C0[I0])}C0=B0}s.painted.quad(C0[3],C0[2],C0[1],C0[0])};fe(O0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),fe(O0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const te=nc.walls.find(ne=>ne.id==="cervantes-north-garden-wall-west"),[We,o0]=te.points,Je=a0(o0,[We[0]-o0[0],We[1]-o0[1]]),v0=Math.hypot(We[0]-o0[0],We[1]-o0[1]);r0(s.painted,Je,0,v0,-.11,.11,0,te.height+b0),r0(s.painted,Je,0,v0,-.14,.14,te.height+b0,te.height+b0+.065);for(const ne of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])c.push({p:pt(Je,ne,-.13),q:pt(Je,ne+2.12,-.13),n:[-Je.cx,-Je.cz],top:2.75,base:1.25,copingTop:te.height+b0+.065});for(const ne of[-.535,-.175])r0(s.ironB,g0,-1.015,-.665,ne-.175,ne+.175,0,.004),r0(e,g0,-1.004,-.676,ne-.164,ne+.164,.004,.006);Qo.forEach((ne,be)=>{const Te=b0*(be+1)/Qo.length,[Ie,_e,Ge,Ee]=G0(g0,ne,Qo[be+1]??Bo,.02,.78),Ce=(Ze,Le,He=0)=>s.painted.quad([Ze[0],He,Ze[1]],[Le[0],He,Le[1]],[Le[0],Te,Le[1]],[Ze[0],Te,Ze[1]],0,He);Ce(_e,Ie),Ce(Ee,Ge),Ce(Ie,Ee,b0*be/Qo.length),be===Qo.length-1&&Ce(Ge,_e),r0(e,g0,ne-.016,ne+.095,.01,.78,Te-.043,Te+.004)})}d4(s,t,n,p,c);const $t=mo,se=6.05;r0(s.stucco,$t,Es,us,-V0-.3,-V0,0,se),r0(s.stucco,$t,Es,us,V0,V0+.3,0,se),r0(s.painted,$t,Es,us,-V0,V0,Cs,Cs+.25),r0(s.stucco,$t,Es,us,-V0-.3,V0+.3,se-.2,se),s.soffit.horizontal(G0($t,Es,us,-V0,V0),Cs,!1),z.push(ga($t,Es-.3,V0+.3,0,se,V0-.1,b0+1.48,.3)),z.push(ga($t,us-.3,V0+.3,0,se,1.1,b0+1.73,.3));{const[st,yt]=pt($t,3.4,0);Ti(s,$t,3.4,Cs),a.push({x:st,y:Cs-.39,z:yt}),h.push({x:st,y:Cs-.39,z:yt,hanging:!0});const vt=pt($t,Es-.3,-V0-.3),_t=pt($t,Es-.3,V0+.3),Nt=_t[0]-vt[0],Rt=_t[1]-vt[1],Ft=Math.hypot(Nt,Rt),ae=[Nt/Ft,Rt/Ft];G1(s,{p:vt,d:ae,n:[-$t.ax,-$t.az],len:Ft,H:se});const Jt=pt($t,1.68,V0-.01);p.push({x:Jt[0],y:b0+1.74,z:Jt[1],nx:-$t.cx,nz:-$t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ce of[-1,1]){const oe=(we,de,Ue,xe,te,We,o0)=>r0(we,$t,de,Ue,ce*V0-Math.max(ce*xe,ce*te),ce*V0-Math.min(ce*xe,ce*te),b0+We,b0+o0);oe(s.painted,Es,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const we of[2.33,3.11]){oe(s.timber,we,we+.76,.084,.11,.11,2.22);for(const[de,Ue]of[[.2,.86],[.97,2.13]])oe(s.timberDark,we+.08,we+.68,.11,.132,de,Ue),oe(s.timber,we+.11,we+.65,.132,.145,de+.035,Ue-.035)}for(const we of[3.02,3.16])oe(s.ironB,we,we+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let we=0;we<18;we++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*we,1.08+.055*we);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const st=ms.find(we=>we.id==="miguel-inner"),yt=st.pts[st.pts.length-2],vt=st.pts[st.pts.length-1],_t=a0(yt,[vt[0]-yt[0],vt[1]-yt[1]]),Nt=Math.hypot(vt[0]-yt[0],vt[1]-yt[1]);z.push(ga(_t,Nt-.6,2.6,0,3.6,.85,b0+2,.35));for(const we of[-1,1]){const de=(te,We,o0,Je,v0,ne,be)=>r0(te,eo,We,o0,we>0?Je:-v0,we>0?v0:-Je,b0+ne,b0+be);de(s.painted,-.36,ps-.94,1.27,1.55,0,3.4),de(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const te of[1.14,1.85]){for(const[We,o0]of[[.12,.84],[.95,2.15]])de(s.timber,te,te+.65,1.18,1.2,We,o0);de(s.ironB,te+.53,te+.58,1.13,1.19,.89,.95)}de(s.painted,1.03,2.63,1.03,1.265,0,.08);const Ue=pt(eo,ps-1,we*.54),xe=pt(eo,ps-1,we*1.7);c.push({p:Ue,q:xe,n:[-eo.ax,-eo.az],top:3.28,base:2.48})}s.soffit.horizontal(G0(eo,-.35,ps,-1.27,1.27),Cs,!1),r0(s.painted,eo,-.35,ps,-1.4,1.4,Cs,Cs+.24);for(const we of[2.55,7.35])Ti(s,eo,we,Cs);for(const we of[-1,1]){const de=1.27*we,Ue=Math.min(de,de-we*.05),xe=Math.max(de,de-we*.05);r0(s.timberDark,eo,6.35,7.26,Ue,xe,b0,b0+2.14);for(let te=0;te<3;te++)r0(s.timber,eo,6.43,7.18,Ue-.02,xe+.02,b0+.16+te*.63,b0+.71+te*.63)}z.push(ga(eo,ps-1.18,1.55,0,4,1.05,b0+1.68,.24));const Rt=pt(_t,Nt-.6,2.6),Ft=pt(_t,Nt-.6,-2.6),ae=Ft[0]-Rt[0],Jt=Ft[1]-Rt[1],ce=Math.hypot(ae,Jt),oe=[ae/ce,Jt/ce];G1(s,{p:Rt,d:oe,n:[oe[1],-oe[0]],len:ce,H:3.6})}const De=(st,yt)=>{const[vt,_t]=ve(g0,st,yt);return vt>-.95&&vt<4.3&&_t<0},Fe=(st,yt)=>U2(f,st,yt),Re=(st,yt)=>ls(Ko[1],st,yt,.35)||ls(Ko[2],st,yt,.35)||ls(Ko[3],st,yt,.35)||ls(Ko[0],st,yt,.1);for(const st of ms){let yt=0;for(let vt=0;vt+1<st.pts.length;vt++){const _t=st.pts[vt],Nt=st.pts[vt+1],Rt=Math.hypot(Nt[0]-_t[0],Nt[1]-_t[1]),Ft=[(Nt[0]-_t[0])/Rt,(Nt[1]-_t[1])/Rt];for(const ae of[-1,1]){const Jt=[-Ft[1]*ae,Ft[0]*ae],ce=.3;let oe=null,we=null;const de=xe=>{if(oe===null)return;const te=oe,We=xe,o0=_t[0]+Ft[0]*((te+We)/2)+Jt[0]*(st.hw+.06),Je=_t[1]+Ft[1]*((te+We)/2)+Jt[1]*(st.hw+.06),v0=Il(o0,Je);if(st.id==="cervantes"&&ae>0&&(vt===2||vt===1&&te>Rt-1.3)){oe=null;return}if(st.id==="cervantes"&&vt===1&&ae<0&&Math.abs(We-12.6)<.01&&te<11.28){const ne=(He,Pt,ee)=>[_t[0]+Ft[0]*He+Jt[0]*Pt,ee,_t[1]+Ft[1]*He+Jt[1]*Pt],be=[[te,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([He,Pt,ee,Pe])=>[ne(He,Pt,0),ne(He,ee,0),ne(He,Pt,Pe),ne(He,ee,Pe)]),[Te,Ie,_e,Ge]=be[0];s.painted.quad(Ie,Te,_e,Ge);for(let He=1;He<be.length;He++){const[Pt,ee,Pe,ge]=be[He-1],[fe,ue,Qe,m0]=be[He];s.painted.quad(Pt,fe,Qe,Pe),s.painted.quad(ue,ee,ge,m0),s.painted.quad(ge,Pe,Qe,m0)}const[Ee,Ce,Ze,Le]=be[be.length-1];s.painted.quad(Ee,Ce,Le,Ze),oe=null;return}if(st.id==="cervantes"&&vt===2){const ne=(Te,Ie,_e)=>[_t[0]+Ft[0]*Te+Jt[0]*Ie,_e,_t[1]+Ft[1]*Te+Jt[1]*Ie],be=[te,...te<Bo&&We>Bo?[Bo]:[],We];for(let Te=1;Te<be.length;Te++){const Ie=be[Te-1],_e=be[Te],Ge=.18+b0*Math.min(1,Ie/Bo),Ee=.18+b0*Math.min(1,_e/Bo),Ce=ae>0?.75:.87,Ze=1.62-Ce;s.painted.quad(ne(Ie,Ce,Ge),ne(Ie,Ze,Ge),ne(_e,Ze,Ee),ne(_e,Ce,Ee)),s.painted.quad(ne(Ie,Ce,0),ne(Ie,Ce,Ge),ne(_e,Ce,Ee),ne(_e,Ce,0)),s.painted.quad(ne(_e,Ze,0),ne(_e,Ze,Ee),ne(Ie,Ze,Ge),ne(Ie,Ze,0))}oe=null;return}s.painted.obox(o0,Je,Ft[0],Ft[1],We-te,.12,0,v0+.2),oe=null},Ue=xe=>{if(we===null)return;const te=we,We=xe;if(We-te>.5){const o0=st.front+.13,Je=_t[0]+Ft[0]*((te+We)/2)+Jt[0]*o0,v0=_t[1]+Ft[1]*((te+We)/2)+Jt[1]*o0,ne=vt===2&&ae<0&&Math.abs(te-4.2)<.01&&We===Rt,be=st.id==="cervantes"&&(ne||Ri(Je,v0))?cs([s.stucco.idx,s.painted.idx]):void 0,Te=1.85;s.stucco.obox(Je,v0,Ft[0],Ft[1],We-te,.26,-.02,Te),s.painted.obox(Je,v0,Ft[0],Ft[1],We-te+.02,.32,Te,Te+.06),s.painted.obox(Je,v0,Ft[0],Ft[1],We-te,.2,Te+.06,Te+.12),be==null||be();const Ie=[_t[0]+Ft[0]*te+Jt[0]*st.front,_t[1]+Ft[1]*te+Jt[1]*st.front],_e=[_t[0]+Ft[0]*We+Jt[0]*st.front,_t[1]+Ft[1]*We+Jt[1]*st.front];c.push({p:Ie,q:_e,n:[-Jt[0],-Jt[1]],top:Te+.1})}we=null};for(let xe=0;xe<Rt;xe+=ce){const te=xe+ce/2,We=_t[0]+Ft[0]*te+Jt[0]*(st.hw+.06),o0=_t[1]+Ft[1]*te+Jt[1]*(st.hw+.06);let Je=!Fe(We,o0)&&!Re(We,o0);for(const Pe of ms)Pe!==st&&_n(Pe,We,o0).d<Pe.hw+.1&&(Je=!1);for(const Pe of Ko)ls(Pe,We,o0,.05)&&(Je=!1);We>x0.x0&&We<x0.x1&&o0>x0.z0&&o0<x0.z1&&(Je=!1);const v0=st.id==="pool-link"||st.id==="elena-north"&&te<Th+8.8,ne=st.id==="cervantes"&&ae>0&&Math.abs(ve(g,We,o0)[0])<.72,be=st===qh||st===_a&&(yt+te>27.4||yt+te<(ae>0?18.6:10)),Te=st.id==="cervantes"&&ae<0&&De(We,o0);(ne||v0||be||Te)&&(Je=!1);const Ie=st.id==="cervantes"&&Ri(We,o0);Je&&!Ie&&oe===null&&(oe=xe),(!Je||Ie)&&de(xe);const _e=_t[0]+Ft[0]*te+Jt[0]*(st.front+.15),Ge=_t[1]+Ft[1]*te+Jt[1]*(st.front+.15);let Ee=!Fe(_e,Ge)&&!Re(_e,Ge)&&!el(_e,Ge,.3);for(const Pe of ms)Pe!==st&&_n(Pe,_e,Ge).d<Pe.front+.05&&(Ee=!1);Math.hypot(_e+145.08,Ge-52.69)<3.3&&(Ee=!1),(be||Te||v0||st.id==="elena-north"&&ae>0&&te>33||st.id==="cervantes"&&ae>0&&yt+te>12.5)&&(Ee=!1),Ee&&we===null&&(we=xe),Ee||Ue(xe);const Ce=(st.hw+.15+st.front)/2,Ze=_t[0]+Ft[0]*te+Jt[0]*Ce,Le=_t[1]+Ft[1]*te+Jt[1]*Ce,[He,Pt]=ve(g0,Ze,Le);!(He>-.8&&He<4.2&&Pt<-.7&&Pt>-3)&&Je&&!Fe(Ze,Le)&&!el(Ze,Le,.1)&&Math.round(te/ce)%2===0&&u.push({x:Ze,z:Le,nx:Jt[0],nz:Jt[1],width:st.front-st.hw-.2,lane:st.id,s:yt+te})}de(Rt),Ue(Rt)}yt+=Rt}}{const[st,yt]=ta.outline,vt=Ft=>st[0]+(Ft-st[1])*(yt[0]-st[0])/(yt[1]-st[1]),_t=x0.z1,Nt=_t+.2,Rt=[[x0.x0,_t],[x0.x0,Nt],[vt(Nt),Nt],[vt(_t),_t]];s.painted.horizontal(Rt,.5),Rt.forEach(([Ft,ae],Jt)=>{const[ce,oe]=Rt[(Jt+1)%Rt.length];s.painted.quad([Ft,0,ae],[ce,0,oe],[ce,.5,oe],[Ft,.5,ae])})}f4(s),wp(s),yp(n,t);const Kt=(st,yt,vt=!0,_t="")=>{if(!st.vertexCount)return;const Nt=new l0(st.build(),yt);Nt.castShadow=vt,Nt.receiveShadow=!0,Nt.name=_t,n.add(Nt)};Kt(gt,Ne({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Kt(ye,Ne({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Do},surface:`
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
  vec2 centre = axis*(${io.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Kt(r,Vh(),!0,"eva-whitewash"),F4(s),l6(s);const Ut=ip(s);Ut.seed=3170;for(const[st,yt,vt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const _t=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Ut.horizontal(_t.map(([Nt,Rt])=>pt(qe,-st-Rt*vt,-3.182+Nt*yt)),.005)}Kt(Ut,lp(),!0,"north-pool-north-patios"),Kt(qi(s,!0),Ne({key:"np-awning-blue-stripes",params:{side:Do},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Kt(qi(s),Ne({key:"np-awning-grey",params:{side:Do},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Kt(qi(s,!1,!0),Ne({key:"np-awning-white",params:{side:Do},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Kt(s.stucco,t.stucco,!0,"stucco"),Kt(s.painted,t.painted,!0,"painted"),Kt(s.glass,t.glass,!1,"glass"),Kt(s.timber,t.timber,!0,"timber"),Kt(s.timberDark,t.timberDark,!0,"timberDark"),Kt(s.ironG,t.ironGreen,!0,"ironG"),Kt(s.ironB,t.ironBlack,!0,"ironB"),Kt(s.terra,t.terracotta,!0,"terra"),Kt(s.eaveClay,t.pot,!0,"eave-course"),Kt(s.roof,t.roof,!0,"roof"),Kt(s.soffit,t.painted,!1,"soffit"),Kt(s.lantern,t.lanternPane,!1,"lantern"),Kt(s.pane,t.lanternPane,!1,"lantern-panes");{const st=new Ma(.032,12,8);for(const yt of a){const vt=new l0(st,t.bulb);vt.position.set(yt.x,yt.y,yt.z),vt.scale.set(1,1.35,1),n.add(vt)}}if(to.length){const st=new l0(an(to),t.ironBlack);st.castShadow=!0,st.receiveShadow=!0,st.name="lantern-iron",n.add(st)}if(Qa.length){const st=new l0(an(Qa),t.terracotta);st.castShadow=!0,st.receiveShadow=!0,st.name="tile-mouths",n.add(st)}Kt(e,t.junctionStone,!0,"elena-inserts"),Kt(Wt,$4(),!1,"elena-lion-border"),Kt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Kt(s.awning,t.awning,!0,"awnings"),Kt(s.shutterG,t.timberGreen,!0,"shutters-green"),Kt(s.coir,t.coir,!1,"doormats"),Kt(s.hose,t.hose,!0,"hose"),Kt(s.rubber,t.rubber,!1,"rubber");for(const[st,yt]of z.entries()){const vt=new l0(yt,st<2||x.has(yt)?t.painted:t.stucco);vt.castShadow=!0,vt.receiveShadow=!0,n.add(vt)}return{group:n,masses:f,lanterns:h,climbers:c,beds:u,signs:p,bulbs:a}}function u6(){return{stucco:y2(),stuccoWarm:y2(new me(1,.97,.92),"stuccoWarm"),painted:jf(),glass:Rf(),timber:qr(new me(.3,.15,.07),"timber"),timberDark:qr(new me(.16,.085,.045),"timberDark"),timberBench:qr(new me(.11,.07,.045),"timberBench"),ironGreen:Xi(new me(.035,.085,.055),"ironGreen"),ironBlack:Xi(new me(.018,.018,.02),"ironBlack"),terracotta:Df(),rubber:Wf(),roof:Lf(),leaves:mi("leaves",.72),bracts:mi("bracts",.6),fronds:mi("fronds",.5),bark:wc(),palmBark:wc(new me(.24,.19,.13),"palmbark"),pot:Nf(),ceramicBlue:xc(null,new me(.55,.62,.78),"ceramicBlue"),ceramicWhite:xc(null,new me(.8,.8,.76),"ceramicWhite"),coping:Ff(),steel:$f(),poolTile:Of(),awning:Cf(),lantern:M2(7),lanternPane:Hf(),bulb:M2(55),foliageCore:Bf(),brass:Vf(),lawnLime:Ne({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ne({key:"elena-aggregate",surface:Ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${g0.ox},${g0.oz});
  vec2 axis = vec2(${g0.ax},${g0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Qo[0]} : (course < 2.5 ? ${Qo[1]} : ${Qo[2]});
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
}`}),lawn:Ne({key:"elena-turf",uniforms:{uPoolPlan:{value:Eh()}},surface:`
${Gh}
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
}`}),cushion:Ba(new me(.72,.68,.6),"cushion"),lounger:Ba(new me(.75,.74,.72),"loungerframe"),lifeRing:Ba(new me(.75,.12,.06),"lifering"),lifeRingWhite:Ba(new me(.8,.8,.78),"liferingw"),soil:Ba(new me(.12,.08,.05),"soil"),timberGreen:qr(new me(.035,.11,.06),"timberGreen"),coir:Yf(),hose:Ba(new me(.03,.22,.06),"hose"),soilMound:Xf()}}const rl=.104,or=.287,vd=.066;function m6(){return Ne({key:"north-pool-coping",surface:`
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
}`})}function g6(t,o,e){const{water:n,id:r}=o,s=new Be,a=new Be,h=new Be;h.horizontal(n,bf);const c=n.map(([g,p],l)=>{const[i,f]=n[(l+n.length-1)%n.length],[w,d]=n[(l+1)%n.length],v=Math.hypot(d-f,w-i);return(y,M)=>[g+(d-f)*y/v,M,p-(w-i)*y/v]});let u=0;for(let g=0;g<n.length;g++){const p=(g+1)%n.length,l=c[g],i=c[p],f=u+Math.hypot(n[g][0]-n[p][0],n[g][1]-n[p][1]);a.quadUV(l(0,-.4),i(0,-.4),i(0,0),l(0,0),[u,-.4],[f,-.4],[f,0],[u,0]);const w=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<w.length;d++){const v=w[d-1],y=w[d];s.quadUV(l(...v),i(...v),i(...y),l(...y),[u,0],[f,0],[f,.03],[u,.03])}u=f}for(const[g,p,l]of[[a,e.poolTile,"mosaic"],[s,r==="north"?m6():e.coping,"coping"],[h,Uf(o),"water"]]){const i=new l0(g.build(),p);i.name=r+"-"+l,i.receiveShadow=!0,i.castShadow=l==="coping",t.add(i)}}function v6(){const t=Ne({key:"north-pool-steel",uniforms:{uCourtSkyGain:p0.uSkyGain,uCourtSun:p0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}const Y2=[0,1,3.79,4.77,5.46,5.91,6.37,6.87,7.66,8.64,9.78,10.95,12,13,14.08,15.14,16.11,17,17.83,18.56,19.29,19.94,20.75,21.79,23.15,25];class w6 extends Fs{getUtoTmapping(o,e){const n=o*35,r=Math.floor(n);return n>1&&n<25&&(o=Ve.lerp(Y2[r],Y2[r+1],n-r)/35),super.getUtoTmapping(o,e)}}function x6(t,o,e=t.steel){const n=new Ao;n.name="pool-gardens";const r=[];for(const w of o)g6(n,w,t);const s=[],a=[],h=w=>w.id==="north"?a:s,c=(w,d,v=.022,y=Fs)=>{const M=new y(d.map(k=>new at(...k))),A=new Gn(M,d.length*7,v,10,!1);return w.push(A),A},u=(w,d,v)=>{if(w===a){const y=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];w.push(new jc(y.map(([M,A])=>new L0(M,A)),24).translate(d,0,v));return}w.push(new No(.055,.07,.028,16).translate(d,.014,v))};function g(w,d,v,y){const[M,A]=y,k=v[0]-d[0],S=v[1]-d[1],m=Math.hypot(k,S);let x=[];for(const P of[-1,1]){const[_,j]=P<0?d:v,I=M+k*P/2,G=A+S*P/2;u(w,_,j);const E=w===a?w6:Fs,T=c(w,[[_,0,j],[_,.59,j],[(_+I)/2,.79,(j+G)/2],[I,.56,G],[I,-.96,G]],.022,E);w===a&&P<0&&(x=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:_,z:j,r:.09})}const z=w===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const P of z){let _=M,j=A;if(w===a){const I=x.findIndex(R=>R.y<=P),G=x[I-1],E=x[I],T=G.clone().lerp(E,(P-G.y)/(E.y-G.y));_=T.x+k/2,j=T.z+S/2}w.push(new as(m,.028,.1).rotateY(-Math.atan2(S,k)).translate(_,P,j))}}for(const w of o)for(const d of w.ladders??[])g(h(w),...d);for(const w of o){const{steps:d}=w;if(!d)continue;const{start:[v,y],forward:[M,A]}=d;for(const k of[-.35,.35]){const S=(x,z)=>[v+x*M-k*A,z,y+x*A+k*M],m=S(-.35,0);u(h(w),m[0],m[2]),c(h(w),[m,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),r.push({x:m[0],z:m[2],r:.08})}}for(const[w,d]of o.flatMap(v=>v.showers??[]))u(s,w,d),c(s,[[w,0,d],[w,1.8,d],[w-.03,1.99,d],[w-.19,2.13,d],[w-.33,2.13,d],[w-.36,2.09,d]],.024),s.push(new No(.031,.068,.046,20).translate(w-.36,2.07,d)),s.push(new No(.027,.03,.07,16).rotateZ(Math.PI/2).translate(w-.041,1.04,d)),r.push({x:w,z:d,r:.07});const p=[],l=[];for(const[w,d]of o.flatMap(v=>v.covers??[]))p.push(new No(.14,.14,.008,48).translate(w,.004,d)),l.push(new No(.012,.012,.003,12).translate(w+.08,.009,d));for(const[w,d]of o.flatMap(v=>v.drains??[])){const v=new Be;v.box(w-.19,0,d-.19,w+.19,.006,d+.19),p.push(v.build()),l.push(new No(.15,.15,.006,48).translate(w,.009,d));for(const y of[.054,.079,.104,.129])s.push(new Mn(y,.004,6,48).rotateX(Math.PI/2).translate(w,.013,d));for(let y=0;y<4;y++)s.push(new as(.27,.005,.008).rotateY(y*Math.PI/4).translate(w,.014,d));s.push(new No(.042,.042,.01,24).translate(w,.015,d))}for(const[w,d]of[[p,t.coping],[l,t.ironBlack]]){if(!w.length)continue;const v=new l0(an(w),d);v.receiveShadow=!0,n.add(v)}const i=[],f=[];for(const w of o)for(const[d,v]of w.rings??[]){const{centre:y}=w,M=h(w),A=Math.atan2(y[0]-d,y[1]-v);u(M,d,v),M.push(new No(.025,.031,1.23,12).translate(d,.615,v));const k=S=>S.translate(0,0,rl).rotateY(A).translate(d,.92,v);M.push(new as(.042,.04,.21).rotateY(A).translate(d+.08*Math.sin(A),1.135,v+.08*Math.cos(A))),i.push(k(new Mn(or,.064,14,56)));for(let S=0;S<4;S++)f.push(k(new Mn(or,vd,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(k(new Mn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));r.push({x:d,z:v,r:.13})}for(const[w,d]of[[s,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!w.length)continue;const v=new l0(an(w),d);v.castShadow=v.receiveShadow=!0,n.add(v)}return{group:n,obstacles:r}}const b6=(In.rings??[]).map(([t,o])=>{const e=Math.atan2(In.centre[0]-t,In.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+rl*n,z:o+rl*r,ax:r,az:-n}});function X2(t,o){const e=vd+.2;for(const n of b6){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=or+e)continue;const a=yo(r*n.ax+s*n.az,-or,or),h=r-a*n.ax,c=s-a*n.az,u=Math.hypot(h,c);if(u>=e)continue;if(u===0)return[t,o];const g=(e+1e-6)/u-1;return[t+h*g,o+c*g]}}function y6(t){const o=v6(),{group:e,obstacles:n}=x6(t,[In,Nc],o);M6({group:e,obstacles:n},t,o);const r=new Be;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const g of[-.55,.48])r.box(g,.14,.402,g+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let g=0;g<9;g++){const p=.159+.038*g,l=w=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([d,v])=>[w,p+s*d-a*v,.4275+a*d+s*v]),i=l(-.481),f=l(.481);for(let w=0;w<4;w++){const d=(w+1)%4;r.quad(i[w],f[w],f[d],i[d])}}const h=Ne({key:"north-pump",uniforms:{uApronSun:p0.uSunIntensity},surface:`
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
}`}),c=h.onBeforeCompile;h.onBeforeCompile=function(g,p){c.call(this,g,p),g.fragmentShader=g.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const u=new l0(r.build(),h);return u.position.set(-171.28,0,19.6),u.rotation.y=Ve.degToRad(40.1),u.castShadow=u.receiveShadow=!0,e.add(u),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function M6(t,o,e){const n=[],r=(f,w,d,v=0)=>new No(f,f,d-w,16).translate(0,(w+d)/2,v);n.push(new No(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new No(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Gn(new Fs([new at(0,.36,.02),new at(0,.36,.1),new at(0,.35,.118),new at(0,.31,.13)]),10,.012,10,!1));const s=new Mn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new jc([new L0(.05,1.9),new L0(.058,1.9),new L0(.048,1.94),new L0(.026,1.98),new L0(.024,1.98)],20).translate(0,0,.38),h=an([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),c=r(.052,1.895,1.901,.38);for(const f of vo.showers.filter(w=>w.id.startsWith("np-shower-north-"))){const[w,d]=f.at,v=new Ao,y=Ve.degToRad(f.id==="np-shower-north-w"?-27:27),M=new l0(an([...n,h.clone().rotateY(y)]),e),A=new l0(c.clone().rotateY(y),o.ironBlack);for(const k of[M,A])k.castShadow=k.receiveShadow=!0,v.add(k);v.name=f.id,v.position.set(w,0,d),v.rotation.y=Ve.degToRad(f.turn),t.group.add(v),t.obstacles.push({x:w,z:d,r:.085})}const u=vo.hatches.find(f=>f.id==="np-east-deck-hatch"),[g,p]=u.size,l=Ne({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${p});
  vec2 edge = vec2(${g},${p})*.5-abs(q);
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
}`}),i=new l0(new rc(g,p).rotateX(-Math.PI/2),l);i.name=u.id,i.rotation.y=Ve.degToRad(u.turn),i.position.set(u.at[0],0,u.at[1]),i.receiveShadow=!0,t.group.add(i)}const k6=`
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
}`,z6=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function S6(t){const o=new Ao;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new go;h.setAttribute("position",new cc(s,3)),h.setAttribute("aSeed",new cc(a,4));const c=r.a1-r.a0,u=r.c1-r.c0,g=new gl({vertexShader:k6,fragmentShader:z6,uniforms:{uTime:p0.uTime,uSunColor:p0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Y0},uBoxMin:{value:new at(0,r.y0,0)},uBoxSize:{value:new at(c,r.y1-r.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:v3,depthWrite:!1,transparent:!0}),p=new w3(h,g);p.frustumCulled=!1;const[l,i]=pt(r.f,r.a0,r.c0);p.matrixAutoUpdate=!1,p.matrix.makeBasis(new at(r.f.ax,0,r.f.az),new at(0,1,0),new at(r.f.cx,0,r.f.cz)),p.matrix.setPosition(l,0,i),p.renderOrder=20,o.add(p),e.push(g)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(r.shadow.matrix),h.uniforms.uPx.value=s,h.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function P6(t,o,e){const n=new Ao;n.name="world";const r=u6(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=qf(Qf(ep)),h=new l0(iu(Uh),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const q=new go,W=[[1,ys,-i0,.12],[io.level.rampLength,ys,.12,i0],[ys,oo.a1,-oo.hw,oo.hw],[Po.a0,Po.a1+.3,-1.7,Po.hw]],C=[],F=[];for(const[N,H,K,ft]of W){const gt=C.length/3;for(const[Wt,Tt]of[[N,K],[H,K],[H,ft],[N,ft]]){const[Ct,jt]=pt(ke,Wt,Tt);C.push(Ct,Ye,jt)}F.push(gt,gt+2,gt+1,gt,gt+3,gt+2)}if(q.setAttribute("position",new P0(C,3)),q.setAttribute("normal",new P0(C.map((N,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new P0(new Array(C.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];q.setIndex(F),q.computeVertexNormals()}const B=new l0(q,a);B.receiveShadow=!0,n.add(B)}await s();const c=new Be,u=(q,W,C,F,V,B,N=B)=>{const H=(K,ft,gt)=>{const[Wt,Tt]=pt(q,K,ft);return[Wt,gt,Tt]};c.quad(H(W,F,B),H(W,V,B),H(C,V,N),H(C,F,N))},g=-1.075;u(g0,0,Bo,g,.02,0,b0);const[p,l]=pt(g0,0,g),[i,f]=pt(g0,Bo,g),w=[-g0.cx,0,-g0.cz];c.tri(c.vertex([p,0,l],w,0,0),c.vertex([i,b0,f],w,Bo,b0),c.vertex([i,0,f],w,Bo,0)),Qo.forEach((q,W)=>u(g0,q,Qo[W+1]??Bo,.02,.78,b0*(W+1)/Qo.length)),n.add(c4(r,a)),n.add(lu(r)),n.add(cu(r,a)),n.add(mu(r,e.foliageDensity)),n.add(Du(r)),n.add(Zu(r)),u(g0,Bo,dh,-1.12,1.12,b0);const d=(q,W=!1)=>{const C=N=>ve(g0,...pt(mo,N,q))[1],F=W?us:(-1.12-C(0))/(C(1)-C(0)),[V,B]=pt(mo,F,q);return[V,b0+(W?.001:0),B]};c.quad(d(-V0),d(V0),d(V0,!0),d(-V0,!0)),u(zs,0,z0.end,-.64,z0.across[0],0,.5),z0.risers.forEach((q,W)=>u(zs,q+xa,z0.risers[W+1]??z0.end,z0.across[0],z0.across[1],.5*(W+1)/z0.risers.length)),n.add(i4(r));const v=ms.find(q=>q.id==="miguel-inner");for(let q=1;q<v.pts.length;q++){const[W,C]=v.pts[q-1],[F,V]=v.pts[q],B=a0([W,C],[F-W,V-C]);u(B,-.07,Math.hypot(F-W,V-C)+.07,-1.15,1.15,b0+5e-4*q)}const y=(q,W)=>{const[C,F]=pt(eo,-.35,q);if(W)return[C,b0+.002,F];const B=(-1.5-ve(Mo,C,F)[1])/(eo.ax*Mo.cx+eo.az*Mo.cz);return[C+eo.ax*B,b0,F+eo.az*B]};c.quad(y(-1.27,!0),y(1.27,!0),y(1.27,!1),y(-1.27,!1)),jh.draw(c);const M=new l0(c.build(),a);M.receiveShadow=!0,M.name="cervantes-upper-lane",n.add(M),o(.2,"Raising the walls");const A=p6(r);A.signs.push(...i5),n.add(A.group),n.add(n4(r)),n.add(Kf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=y6(r);n.add(k.group);const S=I4(r,A);n.add(S.group),await s();const m=[...k.obstacles,...S.obstacles,...Pu,...du],x=(q,W)=>{if(up(q,W))return!1;const C=hf(q,W);if(C!==void 0)return C;const[F,V]=ve(ke,q,W);if(F>=oo.a1-.34&&F<=Po.a1&&Math.abs(V)<Po.hw)return!1;const B=F>ys-.55?1.15:i0;let N=F>=-1.38&&F<oo.a1-.34&&Math.abs(V)<B-.22;if(Oi(F,V,.22)&&(N=!0),F>=0&&F<oo.a1&&Math.abs(V)<i0&&!N)return!1;for(const Et of ms){const re=_n(Et,q,W);re.d<=Et.hw-.05&&re.s>=Et.walk[0]&&re.s<=Et.walk[1]&&(N=!0)}if(!N)for(const Et of Ko)ls(Et,q,W,-.22)&&(N=!0);!N&&q>x0.x0+.25&&q<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(N=gc(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),(bu(q,W)||_u(q,W))&&(N=!0);const[H,K]=ve(vr,q,W);H>=-.56&&H<va-.22&&Math.abs(K)<.31&&(N=!0);const[ft,gt]=ve(zs,q,W);if(ft>=0&&ft<z0.end&&(gt<-.6||gt>z0.across[1])&&Math.abs(gt)<1.4||ft>2.4&&ft<3.7&&Math.abs(gt)>.61&&Math.abs(gt)<1.4||(N=Q3(q,W)||J5(q,W)||i2(q,W)||(n5(q,W)??N),C3(q,W)||!N&&!L3(q,W))||q<-181&&W>9&&W<25.3&&($0(q,W,S2)||gs(q,W,S2)<.25)||W>89&&W<101&&q<-134&&q>-140&&($0(q,W,Qi)||gs(q,W,Qi)<.22))return!1;const[Wt,Tt]=ve(eo,q,W);if(Wt>ps-1.39&&Wt<ps-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Wt>-.78&&Wt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=ve(qe,q,W);if(fp(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ot,he]=ve(mo,q,W);if(Math.abs(Ot-us+.15)<.36&&Math.abs(he)>.9&&Math.abs(he)<V0+.3||Ot>Es-.48&&Ot<Es+.15&&Math.abs(he)>1.14&&Math.abs(he)<1.94||vf(q,W,.38)||gf(q,W,.38)||X2(q,W))return!1;for(const Et of m)if(Math.hypot(q-Et.x,W-Et.z)<Et.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const z=C4(r,A,e.foliageDensity,(q,W,C)=>el(q,W,C),S.balls);n.add(z.group);const P=op(z.group,r,e.foliageDensity);for(const q of z.obstacles)m.push(q);await s();const _=[];for(const q of A.lanterns.filter(W=>W.hanging)){const W=new x3(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),_.push(W)}const j=[];{const[q,W]=pt(ke,ys/2,0);j.push([q,W,ke.ax,ke.az,ys/2,i0,Sn,2.4]);const[C,F]=pt(mo,(us+Es)/2,0),[V,B]=pt(eo,ps/2,0);j.push([V,B,eo.ax,eo.az,ps/2,1.27,Cs,1.5]),j.push([C,F,mo.ax,mo.az,(us-Es)/2,V0,Cs,2.2])}u1("covered passages",j.length,p0.uCoverA.value.length),j.forEach((q,W)=>{p0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),p0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const I=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=oo.a0,W=Po.a1,[C,F]=pt(ke,(q+W)/2,0);I.push({cx:C,cz:F,ax:ke.ax,az:ke.az,halfLen:(W-q)/2,halfWidth:oo.hw+.2,height:3.6,density:.18})}u1("shaft air boxes",I.length,co.air);const G=(q,W)=>{for(const C of j){const F=q-C[0],V=W-C[1],B=F*C[2]+V*C[3],N=-F*C[3]+V*C[2];if(Math.abs(B)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},E=(q,W)=>{for(const V of Bh.mats){const B=q-V.x,N=W-V.z,H=Math.cos(V.angle),K=Math.sin(V.angle);if(Math.abs(H*B+K*N)<V.along&&Math.abs(-K*B+H*N)<V.across)return"pebble"}const[C,F]=ve(ke,q,W);if(Oi(C,F)&&Math.abs(F)>i0)return"tile";if(C>0&&C<1.65&&F>.12&&F<i0)return"rubber";for(const V of Ko)if(ls(V,q,W)&&V.kind===2)return"glaze";if(i2(q,W)&&bl(q,W)[0]>=Ia[0].a)return"tile";if(gc(q,W)||W>85&&q>-139)return"deck";for(const V of ms)if(_n(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=S6([{f:ke,a0:.2,a1:ys,c0:-i0+.05,c1:i0-.05,y0:Ye+.1,y1:Sn-.1,n:1400},{f:ke,a0:ys,a1:Po.a1,c0:-1.7,c1:Po.hw,y0:Ye+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...z.emitters,{x:Yi[0],z:Yi[1],kind:"pool"},{x:Hi[0],z:Hi[1],kind:"pool"}];return{group:n,sections:P,mats:r,arch:A,walkable:x,slide:X2,groundY:Il,surfaceAt:E,coverAt:G,airs:I,lights:_,emitters:R,motes:T}}const A6=2.1,Z2=3.8,I6=.75;class _6{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var S,m,x;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?I6:e.run?Z2:A6,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),c=Math.cos(this.yaw),u=Math.sin(this.yaw);let g=a*e.move.y+c*e.move.x,p=h*e.move.y+u*e.move.x;const l=Math.hypot(g,p);l>1&&(g/=l,p/=l);const i=g*s,f=p*s,w=l>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*w),this.vz+=(f-this.vz)*Math.min(1,o*w);const d=this.x,v=this.z,y=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<y;z++){const P=this.vx*o/y,_=this.vz*o/y,j=this.x+P,I=this.z+_;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const G=(m=(S=this.env).slide)==null?void 0:m.call(S,j,I);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-d,this.z-v);this.speed=o>0?M/o:0;const A=this.env.groundY(this.x,this.z);Math.abs(A-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=A,this.y+=(A-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/Z2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),u=Math.sin(n*1.6)*.004*s,g=Math.cos(this.yaw),p=Math.sin(this.yaw);o.position.set(this.x+g*c,this.y+r+h+u-this.dip*s,this.z+p*c),o.rotation.order="YXZ";const l=Ve.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function K2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let h=0,c=0,u=0;for(let g=0;g<n;g++){const p=Math.random()*2-1;e?(h=.99765*h+p*.099,c=.963*c+p*.2965,u=.57*u+p*1.0526,a[g]=(h+c+u+p*.1848)*.18):a[g]=p}}return r}function G6(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),h=Math.floor(e*n*.25),c=.96+.08*Math.random(),u=.038+.023*Math.random();function g(y,M,A){const k=Math.floor(y*n),S=[[A?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[m,x,z]of S){const P=Math.random()*Math.PI*2,_=2*Math.PI*m*c/n,j=Math.exp(-1/(n*x)),I=2*j*Math.cos(_);let G=M*z*Math.sin(P-_)/j,E=M*z*Math.sin(P);const T=Math.min(s.length,k+8*x*n);for(let R=k;R<T;R++){s[R]+=E*Math.min(1,(R-k)/(.001*n));const q=I*E-j*j*G;G=E,E=q}}}g(0,1,!0),g(u,.48+.15*Math.random(),!1);let p=0;const l=1-Math.exp(-2*Math.PI*2300/n),i=Math.exp(-1/(n*.009)),f=Math.exp(-1/(n*.018)),w=Math.round((u-.012)*n);let d=.16,v=.092;for(let y=0;y<s.length;y++)p+=l*(a[h+y]-p),s[y]+=p*d*Math.min(1,y/(.0015*n)),d*=i,y>=w&&(s[y]+=p*v*(y-w)/(.018*n),v*=f);return r}function J2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let h=0;h<n;h++){const c=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-c/o,3)*.5}for(const h of e){const c=Math.floor((h+s*.0031)*t.sampleRate);c<n&&(a[c]+=.6*(1-h/o))}}return r}class E6{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=K2(e,3),this.pink=K2(e,6,!0),this.tiles=Array.from({length:6},(h,c)=>G6(e,this.noise,c));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=J2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=J2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const c=o.createGain();c.gain.value=.022,h.connect(c).connect(a.gain);const u=o.createGain();u.gain.value=420,h.connect(u).connect(s.frequency),h.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=e.createGain();h.gain.value=0;const c=e.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const u=e.createGain();u.gain.value=.5,c.connect(u).connect(h.gain),c.start();const g=e.createGain();g.gain.value=0;const p=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(h).connect(g).connect(p),p.connect(this.dry),p.connect(this.wetIn),this.cicadas.push({g,p,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(p=>{const l=Math.hypot(o-p.x,e-p.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const c=.91+Math.random()*.18;let u=n.currentTime+.04;const g=(p,l,i,f,w)=>{const d=n.createOscillator();d.setPeriodicWave(this.whistle);const v=p*(.9+Math.random()*.2);d.frequency.setValueAtTime(l*c,u),d.frequency.exponentialRampToValueAtTime(i*c,u+v*.32),d.frequency.exponentialRampToValueAtTime(f*c,u+v*.86),d.frequency.exponentialRampToValueAtTime(f*c*.92,u+v);const y=n.createGain();y.gain.setValueAtTime(0,u);const M=w*(2+Math.random()*.5);y.gain.linearRampToValueAtTime(M,u+.012),y.gain.exponentialRampToValueAtTime(M*.65,u+v*.62),y.gain.linearRampToValueAtTime(0,u+v),d.connect(y).connect(h),d.start(u),d.stop(u+v),u+=v+.008+Math.random()*.014};if(!r)g(.19,1740,2310,2100,.021),g(.1,2040,1790,1590,.016),u+=.08+Math.random()*.12,g(.13,1470,1690,2590,.019),Math.random()<.7&&g(.15,2610,2490,1780,.014);else{g(.095,2980,3550,2460,.012),u+=.1;const p=3+Math.floor(Math.random()*4);for(let l=0;l<p;l++){const i=3420-l*95;g(.062,i,i*1.15,i*.75,.012-l*.001)}}this.nextSong=u+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),h=r.createGain(),c=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,h.gain.value=.54*c,a.connect(h).connect(this.dry),h.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const u=r.createBiquadFilter(),g=r.createBiquadFilter();let p=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,p=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,p=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,p=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,p=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,p=.06}if(g.type="peaking",g.frequency.value=350,g.gain.value=8,h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.32*c,s+.004),h.gain.exponentialRampToValueAtTime(.001,s+p),a.playbackRate.value=.94+Math.random()*.12,a.connect(u).connect(g).connect(h),h.connect(this.dry),h.connect(this.wetIn),a.start(s,Math.random()*2,p+.02),o==="pebble")for(let l=1;l<3;l++){const i=r.createBufferSource();i.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,s+l*.025),f.gain.linearRampToValueAtTime(.12*c,s+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),i.connect(u),i.connect(f).connect(this.dry),i.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const h=this.ctx,c=h.listener,u=h.currentTime;c.positionX&&(c.positionX.setTargetAtTime(o,u,.05),c.positionY.setTargetAtTime(e,u,.05),c.positionZ.setTargetAtTime(n,u,.05),c.forwardX.setTargetAtTime(Math.sin(r),u,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(r),u,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),u,.3),this.cicadas.forEach((l,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*s),u,.5)});let g=1/0,p;for(const l of this.pools){const i=Math.hypot(o-l.x,n-l.z);i<g&&(g=i,p=l)}p&&(this.poolPanner.positionX.value=p.x,this.poolPanner.positionZ.value=p.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-g/14),u,.4),this.outside.gain.setTargetAtTime(1-s*.59,u,.32),this.enabled&&u>=this.nextSong&&this.song(o,n)}}const wd=a0([-100.46,74.56],[45.08,-26.42]),Nn=(t,o)=>pt(wd,t,o),o8=(t,o)=>ve(wd,t,o),T6={x0:-125,x1:-46,z0:38,z1:154};function Xa(t,o,e,n,r,s,a){const[h,c]=Nn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:c,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const xd=[Xa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Xa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Xa("E2B","Eva · bench",2727,38.4,0,235,-20),Xa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Xa("E2D","Eva · paving",2732,18.8,0,218,-45),Xa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Or,Q2]=oh.find(t=>t.id==="jorge").points,j6=a0([Or[0],Or[1]],[Q2[0]-Or[0],Q2[1]-Or[1]]),B1=(t,o)=>pt(j6,t,o),q6={x0:-140,x1:-15,z0:100,z1:198};function Za(t,o,e,n,r,s,a,h){const[c,u]=B1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:c,z:u,yaw:s,pitch:a,fov:62,note:h}}const bd=[Za("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Za("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Za("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Za("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Za("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Za("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],D6=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),W6=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],L6={x0:-130,x1:49,z0:90,z1:245},yd=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...W6,...D6],Ec=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:At(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function R6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Ec[0]:Ec.find(e=>e.id===o)??null}function E1(t,o,e,n,r,s,a=s+.3){const h=a0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:h,strip:s,mouth:a,length:ve(h,...n)[0],cross:ve(h,...r)[0]}}const Md=[E1("elena",Nn(-20.4,0),"eva",Nn(-13,0),Nn(-16.9,0),.5),E1("elena",Nn(56,0),"eva",Nn(47,0),Nn(51.4,0),.36),E1("eva",Nn(0,76),"jorge",B1(93.415,-2),[-60.1,142.8],.34),E1("jorge",B1(39,0),"coast",B1(39,6),B1(39,2.4),4),E1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],th=.7,C6=.4;function N6(t,o,e){return Md.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=ve(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+th:r>=n.cross-th&&r<=n.length})}function F6(t,o,e){for(const n of Md){if(t!==n.a&&t!==n.b)continue;const[r,s]=ve(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<C6)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,h),back:pt(n.frame,n.cross-a*.8,h)}}return null}const N0=t=>document.getElementById(t);function T1(t,o){N0("loader-bar").style.width=Math.round(t*100)+"%",N0("loader-text").textContent=o}function cl(t){const o=N0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",N0("loader").hidden=!0}const V6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function B6(t,o){if(ls(Ko[1],t,o)||ls(Ko[2],t,o))return"Calle Elena · covered walkway";if(ls(Ko[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if($0(t,o,d1)||$0(t,o,f1))return"Main car park · provisional";if(t>-92&&nr(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ms){const s=_n(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const Rs={elena:{views:[...yl,...Ec],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:xd,bounds:T6,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:bd,bounds:q6,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:yd,bounds:L6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function $6(){var He;A3(),I3();const t=v5(),o=(He=t.cam)==null?void 0:He.toUpperCase();let e=["eva","jorge","coast"].find(Pt=>Rs[Pt].views.some(ee=>ee.id===o))??"elena";const n=()=>Rs[e].views[0];sp();{const Pt=new URLSearchParams(location.search);Pt.get("el")&&(a1.el=Number(Pt.get("el"))),Pt.get("az")&&(a1.az=Number(Pt.get("az")))}A1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=N0("view"),s=new z2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:A1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=z2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new R5(r,()=>s.value)}catch(Pt){cl("WebGL 2 is required. "+Pt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){cl("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const h=a.renderer,c=new ml,u=new b3(62,16/9,.05,400);c.add(u),T1(.05,"Lighting the sky");const g=new U5(h);c.add(g.dome);const p=new y3(16777215,1);p.castShadow=!0,c.add(p,p.target),a.sun=p;const l=new M3(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),u.add(l,l.target);let i=n().shafts??1,f=n().warm??0;const w={x0:-203,x1:-137,z0:-4,z1:47};let d=!1,v=0;a.viewEV=n().ev??0;let y=h2(s.value.time);const M=()=>Rs[e].bounds??(d?w:[void 0,N3,F3][v]),A=()=>{np(p,y.dir,Hn[s.value.quality].shadowSize,M()),h.shadowMap.needsUpdate=!0},k=()=>v>0&&s.value.time==="golden"?.85:f,S=()=>{p0.uSkyWarm.value=k(),y=h2(s.value.time),p.color.copy(y.colour),p.intensity=p0.uSunIntensity.value,a.sunColor.copy(y.colour).multiplyScalar(p0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*i,a.flare=s.value.time==="midday"?.5:1,A(),g.refreshEnvironment(c);const Pt=Math.max(.1,Math.sin(y.sun.elevation*Math.PI/180)),ee=p0.uSunIntensity.value*Math.pow(Pt,.6)*.42*(1+.9*p0.uSkyWarm.value);p0.uGroundBounce.value.setRGB(y.colour.r*.4*ee,y.colour.g*.26*ee,y.colour.b*.17*ee)},m=Hn[s.value.quality];a.setQuality(m);const x=()=>Math.min(window.devicePixelRatio||1,2),z=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],P=()=>{const[Pt,ee]=z();a.fit(Pt,ee,t.w?1:x()),u.aspect=Pt/ee,u.fov=Pt<ee?78:62,u.updateProjectionMatrix()};P(),S(),T1(.15,"Building "+Rs[e].name),await V6();const j={elena:async()=>{var ge;const Pt=ap().catch(fe=>(console.warn("Miguel banana unavailable",fe),null)),ee=await P6(c,(fe,ue)=>T1(.15+.7*fe,ue),Hn[s.value.quality]),Pe=await Pt;return Pe&&((ge=ee.group.getObjectByName("W1"))==null||ge.add(Pe)),ee},eva:async()=>(await $1(async()=>{const{buildEva:Pt}=await import("./index-BW4qo0e1.js");return{buildEva:Pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(c),jorge:async()=>(await $1(async()=>{const{buildJorge:Pt}=await import("./index-DFsuToLS.js");return{buildJorge:Pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(c),coast:async()=>(await $1(async()=>{const{buildCoast:Pt}=await import("./index-BQOyALFe.js");return{buildCoast:Pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(c)},I={},G=async Pt=>{const ee=I[Pt];if(ee)return ee;const Pe=await j[Pt](),ge=Pe.walkable;return Pe.walkable=(fe,ue)=>ge(fe,ue)||N6(Pt,fe,ue),I[Pt]=Pe};let E=await G(e);a.setAirBoxes(E.airs),h.shadowMap.needsUpdate=!0;const T=new _6({walkable:(Pt,ee)=>E.walkable(Pt,ee),groundY:(Pt,ee)=>E.groundY(Pt,ee),slide:(Pt,ee)=>{var Pe;return(Pe=E.slide)==null?void 0:Pe.call(E,Pt,ee)}});function R(Pt=!1){var Qe;const ee=e==="elena"&&(v>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),Pe=v===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,ge=ee?Pe?2:1:0,fe=d?3:0,ue=e==="elena"&&!ee&&T.x>-195-fe&&T.x<-143+fe&&T.z>1-fe&&T.z<37+fe;(ge!==v||ue!==d)&&(d=ue,v=ge,p0.uSkyWarm.value!==k()?S():A()),(Qe=E.sections)!=null&&Qe.update(T.x,T.z,Pt)&&(h.shadowMap.needsUpdate=!0)}const q=new E6(E.emitters);q.setEnabled(s.value.sound);let W=Rs[e].bounds?Rs[e].views.find(Pt=>Pt.id===o):g5(t.cam)??R6(t.cam)??null;const C=(Pt,ee=!0)=>{T.teleport(Pt.x,Pt.z,Pt.yaw,Pt.pitch,Pt.y),R(!0);const Pe=Pt.time??"golden";ee&&(a.viewEV=Pt.ev??0);const ge=Pt.sunEl??NaN,fe=Pt.sunAz??NaN;ee&&(f=Pt.warm??0);const ue=ee?k():p0.uSkyWarm.value,Qe=!(Object.is(Kn.el,ge)&&Object.is(Kn.az,fe))||ue!==p0.uSkyWarm.value;if(p0.uSkyWarm.value=ue,ee&&(i=Pt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*i,Kn.el=ge,Kn.az=fe),ee&&(!t.time&&s.value.time!==Pe||Qe)){t.time||(s.value.time=Pe),S();const u0=document.getElementById("s-time");u0&&(u0.value=Pe)}if(a.glareWorld=null,a.glareAmt=0,ee&&Pt.glare){T.apply(u,0,0),u.updateMatrixWorld();const R0=new at(Pt.glare[0]*2-1,Pt.glare[1]*2-1,.5).unproject(u).sub(u.position).normalize();a.glareWorld=u.position.clone().addScaledVector(R0,11),a.glareAmt=Pt.glare[2]}const m0=N0("compare");m0.src="photos-ref/"+Pt.photo+".jpg"},F=W??n();C(F,!!W);const V=_3(location.search),B=!!V&&E.walkable(V[0],V[1]);B&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const Pt of document.querySelectorAll(".to-base")){const ee=()=>{Pt.href=Zl(T,(W==null?void 0:W.id)??null)};for(const Pe of["pointerdown","contextmenu","focus","click"])Pt.addEventListener(Pe,ee)}T.apply(u,0,0),T1(.92,"Compiling shaders"),await h.compileAsync(c,u),T1(1,"Ready"),N0("loader").hidden=!0;let N=t.autostart||!t.hud?"play":"title",K=!!W&&(!t.hud||t.autostart)&&!t.hud;const ft=new Set,gt={move:new L0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Wt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ot=!1,he=0,Et=0;const re=.0022,ye=N0("hud"),Qt=N0("panel"),Ht=N0("title"),Ae=Pt=>{const ee=N0("toast");ee.textContent=Pt,ee.classList.add("show"),clearTimeout(Ae.h),Ae.h=window.setTimeout(()=>ee.classList.remove("show"),1800)};let $t;const se=Pt=>{N=Pt,$t==null||$t.setEnabled(Pt==="play"&&t.hud),Ht.hidden=Pt!=="title",ye.hidden=Pt==="title"||!t.hud,Qt.hidden=Pt!=="pause",Pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};se(N);const De=new URLSearchParams(location.search);if(t.hud&&De.get("coverageView")==="1"){const Pt=De.has("pose")?"pose":o||F.id,ee=B?V:[F.x,F.z],ge=Math.hypot(T.x-ee[0],T.z-ee[1])>.05||(De.has("pose")?!B:!!o&&!W),fe=document.createElement("button");fe.id="coverage-replay",fe.textContent=`${ge?"Fallback":"Replay"} · ${Pt.slice(0,24)} → ${B?"pose":F.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,fe.onclick=()=>fe.remove(),ye.append(fe)}V&&!B&&Ae("You can't stand at that spot in Afterlight yet");const Fe=()=>{N==="play"&&s.value.sound&&q.start()};window.addEventListener("click",Fe),window.addEventListener("pointerdown",Fe),window.addEventListener("touchend",Fe,{passive:!0});const Re=()=>{if(!(A1||!t.hud))try{const Pt=r.requestPointerLock();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}};N0("explore").addEventListener("click",()=>{K=!1,se("play"),Re()});const Kt=()=>se("pause");N0("title-gear").addEventListener("click",Kt),N0("btn-pause").addEventListener("click",Kt),N0("panel-close").addEventListener("click",()=>se(Ht.hidden||N!=="title"?"play":"title")),N0("btn-resume").addEventListener("click",()=>{se("play"),Re()}),N0("btn-restart").addEventListener("click",()=>{C(n()),se("play"),Re(),Ae(Rs[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!A1&&!($t!=null&&$t.isBusy())&&se("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&Re()}),window.addEventListener("keydown",Pt=>{var ee,Pe;N==="map"||$t!=null&&$t.isBusy()||(Pt.repeat||Fe(),ft.add(Pt.code),Pt.code==="Escape"&&(N==="pause"?(se("play"),Re()):N==="play"&&se("pause")),N==="play"&&(Pt.code==="KeyF"&&!Pt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ae(s.value.flashlight?"Torch on":"Torch off")),Pt.code==="KeyF"&&Pt.shiftKey&&((Pe=(ee=document.documentElement).requestFullscreen)==null||Pe.call(ee)),Pt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ae(s.value.bounce?"Bounced light on":"Bounced light off")),Pt.code==="KeyC"&&(Wt=!Wt),Pt.code==="KeyP"&&oe()))}),window.addEventListener("keyup",Pt=>ft.delete(Pt.code)),window.addEventListener("blur",()=>ft.clear()),document.addEventListener("mousemove",Pt=>{N==="play"&&(document.pointerLockElement===r?(gt.lookDX+=Pt.movementX*re,gt.lookDY+=Pt.movementY*re):Ot&&(gt.lookDX+=(Pt.clientX-he)*re*1.4,gt.lookDY+=(Pt.clientY-Et)*re*1.4,he=Pt.clientX,Et=Pt.clientY))}),r.addEventListener("mousedown",Pt=>{Ot=!0,he=Pt.clientX,Et=Pt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const Ut=N0("stick"),st=Ut.querySelector("i");Ut.addEventListener("touchstart",Pt=>{const ee=Pt.changedTouches[0],Pe=Ut.getBoundingClientRect();Ct.id=ee.identifier,Ct.cx=Pe.left+Pe.width/2,Ct.cy=Pe.top+Pe.height/2,Ct.x=(ee.clientX-Ct.cx)/(Pe.width/2),Ct.y=(ee.clientY-Ct.cy)/(Pe.height/2),Pt.preventDefault()},{passive:!1});const yt=Pt=>{for(const ee of Array.from(Pt.changedTouches))if(ee.identifier===Ct.id){const Pe=Ut.getBoundingClientRect();let ge=(ee.clientX-Ct.cx)/(Pe.width/2),fe=(ee.clientY-Ct.cy)/(Pe.height/2);const ue=Math.hypot(ge,fe);ue>1&&(ge/=ue,fe/=ue),Ct.x=ge,Ct.y=fe,st.style.transform="translate("+ge*34+"px,"+fe*34+"px)"}else ee.identifier===jt.id&&(gt.lookDX+=(ee.clientX-jt.x)*.0048,gt.lookDY+=(ee.clientY-jt.y)*.0048,jt.x=ee.clientX,jt.y=ee.clientY);Pt.preventDefault()},vt=Pt=>{for(const ee of Array.from(Pt.changedTouches))ee.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,st.style.transform=""),ee.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",Pt=>{if(N!=="play")return;const ee=Pt.changedTouches[0];jt.id<0&&(jt.id=ee.identifier,jt.x=ee.clientX,jt.y=ee.clientY),Pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",yt,{passive:!1}),window.addEventListener("touchend",vt),window.addEventListener("touchcancel",vt),N0("btn-crouch").addEventListener("click",()=>Wt=!Wt),N0("btn-run").addEventListener("click",()=>{Tt=!Tt,N0("btn-run").classList.toggle("on",Tt)}),N0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const _t=[["exposure",Pt=>(Pt>=0?"+":"")+Pt.toFixed(1)+" EV"],["bodycam",Pt=>Math.round(Pt*100)+"%"],["motion",Pt=>Math.round(Pt*100)+"%"],["sharpness",Pt=>Math.round(Pt*100)+"%"]];for(const[Pt,ee]of _t){const Pe=N0("s-"+Pt),ge=N0("o-"+Pt);Pe.value=String(s.value[Pt]),ge.textContent=ee(Number(Pe.value)),Pe.addEventListener("input",()=>{s.set(Pt,Number(Pe.value)),ge.textContent=ee(Number(Pe.value))})}const Nt=N0("s-quality"),Rt=()=>Nt.querySelectorAll("button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.q===s.value.quality));Rt(),Nt.querySelectorAll("button").forEach(Pt=>Pt.addEventListener("click",()=>{const ee=Pt.dataset.q;s.set("quality",ee),a.setQuality(Hn[ee]),P(),S(),Rt(),Ae(Hn[ee].label)}));const Ft=N0("s-time");Ft.value=s.value.time,Ft.addEventListener("change",()=>{s.set("time",Ft.value),S()});const ae=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[Pt,ee]of ae){const Pe=N0(Pt);Pe.checked=!!s.value[ee],Pe.addEventListener("change",()=>s.set(ee,Pe.checked))}s.on((Pt,ee)=>{for(const[Pe,ge]of ae)ge===ee&&(N0(Pe).checked=!!Pt[ge]);ee==="sound"&&(q.setEnabled(Pt.sound),Pt.sound&&q.start())});const Jt=N0("photo-views");for(const Pt of[...yl,...Ec,...yd,...bd,...xd]){const ee=document.createElement("button");ee.innerHTML="<b>"+Pt.id+"</b>"+Pt.label,ee.title=Pt.note+" ("+Pt.photo+")",ee.addEventListener("click",()=>{se("play"),Re();const Pe=Object.keys(Rs).find(ge=>Rs[ge].views.includes(Pt));Pe===e?C(Pt):Je(Pe,()=>C(Pt))}),Jt.appendChild(ee)}const ce=N0("t-compare");ce.addEventListener("change",()=>N0("compare").hidden=!ce.checked);const oe=()=>{a.render(c,u,{time:performance.now()/1e3,dt:1/60});const Pt=r.toDataURL("image/jpeg",.92),ee=document.createElement("a"),Pe=new Date,ge=fe=>String(fe).padStart(2,"0");ee.download="villacana-"+Pe.getFullYear()+"-"+ge(Pe.getMonth()+1)+"-"+ge(Pe.getDate())+"T"+ge(Pe.getHours())+"-"+ge(Pe.getMinutes())+"-"+ge(Pe.getSeconds())+".jpg",ee.href=Pt,ee.click(),Ae("Still saved")};N0("btn-save").addEventListener("click",oe);const we=()=>{ft.clear(),Ot=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=gt.lookDX=gt.lookDY=0,st.style.transform=""},de=t.hud&&T3(()=>{if(xe||$t!=null&&$t.isBusy()||N!=="play"&&N!=="pause")return;const Pt=N;if(we(),T.speed){const{x:ee,y:Pe,z:ge,yaw:fe,pitch:ue}=T;T.teleport(ee,ge,0,0),Object.assign(T,{y:Pe,yaw:fe,pitch:ue,speed:0})}return se("map"),()=>se(Pt)});t.hud&&($t=P3({source:"afterlight",scene:c,camera:u,canvas:r,ignoreObject:g.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(G3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Zl(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:we,draw:()=>a.render(c,u,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Pt=>{Pt&&document.pointerLockElement&&document.exitPointerLock()}}),$t.setEnabled(N==="play")),window.addEventListener("resize",P);const Ue=N0("veil");let xe=!1,te=0;const We=Pt=>new Promise(ee=>setTimeout(ee,Pt)),o0=async(Pt,ee)=>{if(!xe){xe=!0,te=performance.now(),Ue.textContent=Pt,Ue.classList.add("on");try{await We(200),await ee()}finally{xe=!1,Ue.classList.remove("on")}}},Je=(Pt,ee,Pe)=>o0(I[Pt]?"":"Opening "+Rs[Pt].name,async()=>{let ge;try{const fe=!I[Pt];ge=await G(Pt),fe&&q.add(ge.emitters)}catch(fe){console.warn("Could not open "+Pt,fe),Pe==null||Pe(),Ae("Could not open "+Rs[Pt].name+". Check your connection");return}c.remove(E.group),c.add(ge.group),E=ge,e=Pt,W=n(),d=!1,v=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(E.airs),S(),ee(),R(!0),T.apply(u,0,0),await h.compileAsync(c,u),h.shadowMap.needsUpdate=!0}),v0=(Pt,ee)=>T.teleport(Pt,ee,T.yaw*180/Math.PI,T.pitch*180/Math.PI),ne=()=>{if(xe)return;const Pt=F6(e,T.x,T.z);Pt&&Je(Pt.to,()=>v0(...Pt.spot),()=>v0(...Pt.back))};let be=performance.now(),Te=0,Ie=0,_e=0,Ge=0,Ee="",Ce=0;const Ze={camera:u,pipeline:a,scene:c,store:s,player:T,frames:0,fps:0,openPanel:Kt,goHero:C,updateSections:R,get world(){return E},get region(){return e},get moving(){return xe},builds:()=>I};window.__pilot=Ze;const Le=Pt=>{const ee=Math.min(.1,(Pt-be)/1e3);if(be=Pt,N==="map"||xe&&Ue.classList.contains("on")&&Pt-te>200){requestAnimationFrame(Le);return}const Pe=Pt/1e3;p0.uTime.value=Pe;const ge=s.value;if(p0.uBounce.value+=((ge.bounce?1:0)-p0.uBounce.value)*Math.min(1,ee*6),l.intensity=ge.flashlight?14:0,xe)T.speed=0;else if(N==="play"&&!K){const fe=ue=>ft.has(ue)?1:0;gt.move.set(fe("KeyD")-fe("KeyA")+Ct.x,fe("KeyW")+fe("ArrowUp")-fe("KeyS")-fe("ArrowDown")-Ct.y),gt.lookDX+=(fe("ArrowRight")-fe("ArrowLeft"))*ee*1.8,gt.run=ft.has("ShiftLeft")||ft.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,gt.crouch=Wt,T.update(ee,gt,ge.motion),ne()}else N==="title"&&(gt.lookDX=Math.sin(Pe*.15)*6e-4,gt.lookDY=0,gt.move.set(0,0),T.update(ee,gt,ge.motion));if(gt.lookDX=0,gt.lookDY=0,T.apply(u,K?0:ge.motion,Pe),R(),g.follow(u),q.update(u.position.x,u.position.y,u.position.z,T.yaw,E.coverAt(T.x,T.z),Pe),de&&de(ge.coverage===!0&&N!=="title",T.x,T.z),N==="play"&&t.hud){const fe=Rs[e].place??B6(T.x,T.z);fe!==Ee&&(Ee=fe,Ce=Pe,N0("place").textContent=fe),N0("place").style.opacity=Pe-Ce<3.5?"1":"0"}E.motes.group.visible=ge.shafts,E.motes.bind(p,a.height/(2*Math.tan(u.fov*Math.PI/360))),a.render(c,u,{time:Pe,dt:ee}),Te++,Ge++,_e+=ee,_e>1&&(Ie=Ge/_e,Ge=0,_e=0),Ze.frames=Te,Ze.fps=Math.round(Ie),requestAnimationFrame(Le)};T.onStep=Pt=>q.step(E.surfaceAt(T.x,T.z),Pt,gt.crouch),requestAnimationFrame(Le)}$6().catch(t=>cl(String(t&&t.message?t.message:t)));export{Be as M,wd as a,S6 as b,j6 as c,B1 as d,Ih as e,x6 as f,u6 as g,o8 as l,Zt as m,Cc as p,Xt as r,F0 as x};
