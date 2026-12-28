const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CYGT-tU2.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-BDFqw3q0.js","./geom-nXPzhRTs.js","./materials-BmewwxFY.js","./slice-buildings-BucuqYLE.js","./main-pool-lawn-BBuc5OkQ.js","./silvia-paving-DPrsZBep.js","./notes-tool-CqwpIPtx.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-D_oKMJO7.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-DOMPfC43.js","./index-BM4b8O1x.js","./ground_plan_main_pool-DdH2ODlo.js","./dali_car_park_details-2U1gmpIx.js"])))=>i.map(i=>d[i]);
var Wd=Object.defineProperty;var Ld=(t,o,e)=>o in t?Wd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Pe=(t,o,e)=>Ld(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as j1,N as nl,O as S0,P as i0,Q as pt,R as ve,S as Zo,T as q1,U as Z2,s as Rd,V as B0,W as ws,X as xn,Y as xo,K as Ja,Z as Cd,$ as Ma,a0 as co,a1 as Q1,a2 as Hr,a3 as Nd,a4 as Fd,a5 as al,a6 as Vo,a7 as Yn,m as Ba,a8 as Qs,a9 as rl,n as ho,aa as K2,ab as ro,ac as M1,ad as U0,ae as Vd,af as Bd,ag as Mt,ah as ka,ai as ps,aj as wo,ak as cl,al as Hc,am as D1,an as Ei,ao as cn,ap as J2,aq as Os,ar as Q2,as as $d,at as th,au as Ti,av as Ud,aw as Od,ax as Yr,ay as Hd,az as ji,aA as Xr,aB as nn,t as Yd}from"./middle_pool-BDFqw3q0.js";import{C as ge,V as ds,a as at,D as Xd,R as il,H as zc,B as mo,F as A0,O as Zd,S as ll,M as d0,b as hl,W as eh,L as U1,c as R0,d as H0,U as qi,A as Kd,e as Jd,f as Qd,N as t3,g as e3,P as o3,h as s3,i as n3,I as zs,j as a3,k as r3,l as c3,m as i3,n as Kn,o as oh,p as sh,q as l3,r as h3,s as jo,G as So,t as tr,u as Ne,v as Nl,w as dl,x as Ws,Q as Gs,y as dn,z as d3,E as f3,J as fl,K as Lo,T as jn,X as Zr,Y as ks,Z as Kr,_ as Sc,$ as fa,a0 as p3,a1 as Fl,a2 as Jr,a3 as Qo,a4 as u3,a5 as nh,a6 as Vl,a7 as kn,a8 as Bl,a9 as mn,aa as ah,ab as m3,ac as g3,ad as v3,ae as w3,af as x3,ag as b3}from"./materials-DZcirYF4.js";import{a as rh}from"./asset-DmZE65Zp.js";import{c as ko,d as ln,a as os,b as Pc,t as y3,e as va,p as M3,f as Yc,g as Cn,l as $l,h as k3,i as Lr,m as z3}from"./notes-tool-CqwpIPtx.js";import{b as S3}from"./play-notes-store-C9-3gUoS.js";import{m as P3,r as A3,b as Ul,a as I3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function _3(){const[t,o,e]=await Promise.all([fetch(rh("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),j1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),j1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),n=t.grid;if(!(n!=null&&n.rows)||!n.areas||!(n.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:n,areas:o.areas,status:e}}const Ol={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function G3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),n=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),s=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const c of[s,a])c.onclick=d=>{if(!c.href||d.ctrlKey||d.metaKey||d.shiftKey||d.altKey)return;d.preventDefault();const p=t();if(!p)return;const i=document.createElement("iframe");i.title="Resort coverage map",i.src=c.href,r.append(i);const u=b=>{var x;b.origin===location.origin&&b.source===i.contentWindow&&((x=b.data)==null?void 0:x.type)==="coverage-close"&&r.close()};window.addEventListener("message",u),r.onclose=()=>{window.removeEventListener("message",u),i.remove(),p(),c.focus({preventScroll:!0})},r.showModal()};let f,h=!1,m=NaN,g=NaN,v;function l(c,d){const p=f==null?void 0:f.areas.find(b=>b.area===c);e.textContent=c?c.replaceAll("-"," ").replace(/\b\w/g,b=>b.toUpperCase()).replace("Dali","Dalí"):"Unknown area",n.textContent=d;const i=p&&f?f.status.accessStatus(p):"unknown",u=p&&f?f.status.finishStatus(p):"unknown";s.textContent="Access "+(i==="green"?"✓ Reached and returned":i==="red"?"× Blocked or disconnected":Ol[i]),a.textContent="Finish "+(u==="green"?"✓ Elena approved":u==="red"?"× Missing or incorrect":Ol[u]),p?(s.href="./coverage.html?layer=access#"+encodeURIComponent(c),a.href="./coverage.html?layer=finish#"+encodeURIComponent(c)):(s.removeAttribute("href"),a.removeAttribute("href"))}return(c,d,p)=>{var k;if(!c){o.hidden||(o.hidden=!0,m=g=NaN);return}if(o.hidden&&(o.hidden=!1,!f&&!h&&(h=!0,l("","Loading…"),_3().then(z=>{f=z}).catch(()=>l("","Data unavailable")).finally(()=>{h=!1}))),!f)return;const i=f.grid,u=d-i.x0,b=p-i.z0;if(u>=m*i.step-.25&&u<(m+1)*i.step+.25&&b>=g*i.step-.25&&b<(g+1)*i.step+.25)return;m=Math.floor(u/i.step),g=Math.floor(b/i.step);const x=m>=0&&m<i.nx&&g>=0&&g<i.nz?(k=i.rows[g])==null?void 0:k[m]:void 0,S=x&&x!=="."?i.areas[x.charCodeAt(0)-97]??"":"";S!==v&&(v=S,l(S,f.status.current?"":"Stale evidence"))}}const as={axis:nl.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},j0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:S0.end,stoneFrom:S0.across[0]}},Hl={along:8*j0.ramp.pitch-j0.gate,across:2*j0.ramp.pitch-(j0.ramp.crossPhase+1.5*j0.ramp.pitch)},fe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Yl,apron:Xc,lane:Zc}=as,ch=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Yl.along.map(fe)}));
  vec2 d = p - vec2(${Yl.origin.map(fe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${fe(as.crossing)};
  pitch = apron ? ${fe(Xc.pitch)} : ${fe(Zc.pitch)};
  edge = (apron ? ${fe(Xc.edge)} : ${fe(Zc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${fe(as.slot)} : ${fe(as.crossing)}),
              w.y + (apron ? ${fe(Xc.crossPhase)} : ${fe(Zc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${fe(as.slot)}) < ${fe(as.slotHalfBand)}
      || abs(w.x-${fe(as.crossing)}) < ${fe(as.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Xl,ramp:E3,porch:Zl}=j0,T3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${fe(Xl.phase)},0.);
  vec2 landing = (p + vec2(${fe(Hl.along)},${fe(Hl.across)}))
                  * (${fe(Xl.pitch)}/${fe(E3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${fe(Zl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${fe(Zl.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ac=`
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
`,Vs=i0(as.axis.origin,as.axis.along),fs=(t,o)=>ve(Vs,t,o),z0=(t,o)=>pt(Vs,t,o),ih=30,j3=i0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),pl=t=>pt(j3,ih,-t),Ic=fs(...pl(0))[0],Qa=[[2,.85],[6.4,.95],[as.slot,.57],[as.crossing,.57],[Ic,.6]];function $a(t){for(let o=1;o<Qa.length;o++){const[e,n]=Qa[o-1],[r,s]=Qa[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function q3(t,o){const[e,n]=fs(t,o);return e>=2&&e<Ic&&Math.abs(n)<1.15?$a(e):void 0}function D3(t,o){const[e,n]=fs(t,o);return e>=2.2&&e<Ic+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Di(t,o){const[e,n]=fs(t,o);return e<25.6&&Math.abs(n)<2.3}function W3(t,o){const[e,n]=fs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function L3(t,o){const[e,n]=fs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function es(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Nn={x:-170.47,z:63.99,turn:-45,soil:.6};function lh(){const t=nl.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const hh=-.54,gs=t=>t+hh,Ro={x0:-125,x1:36,z0:-86,z1:103},R3={x0:-124,x1:-14,z0:-84,z1:52},C3={x0:-56,x1:36,z0:4,z1:104},[Qr,W1]=Zo.wall.points,k1=Math.hypot(W1[0]-Qr[0],W1[1]-Qr[1]),hs=i0(W1,[W1[0]-Qr[0],W1[1]-Qr[1]]);function lo(t,o){return pt(hs,t,-o)}function O1(t,o){const[e,n]=ve(hs,t,o);return[e,-n]}const Kc=q1.frame.origin,Kl=q1.frame.toward,Xn=i0(Kc,[Kl[0]-Kc[0],Kl[1]-Kc[1]]);function gn(t,o){return pt(Xn,t,o)}function N3(t,o){return ve(Xn,t,o)}const _c=t=>{const o=Z2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},t1=Z2.mainParkingRing,tc=_c("picasso"),H1=_c("picasso-beach-lane"),Bn=_c("picasso-access"),ec=_c("bolivia"),L1=H1[0],oc=H1[H1.length-1],Ua=Math.hypot(oc[0]-L1[0],oc[1]-L1[1]),Oa=i0(L1,[oc[0]-L1[0],oc[1]-L1[1]]);function Ns(t,o){return pt(Oa,t,-o)}function dh(t,o){const[e,n]=ve(Oa,t,o);return[e,-n]}const e1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Ys=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],sc=Zo.island.centre,fh=Zo.island.radius,Jl=Math.atan2(-Xn.cz,-Xn.cx),Ql=Math.atan2(-hs.az,-hs.ax),[Jc,t2]=Zo.centreRow.points,Wi=i0(Jc,[t2[0]-Jc[0],t2[1]-Jc[1]]),F3=Math.atan2(Wi.az,Wi.ax),[Qc,e2]=Zo.southRow.points,V3=i0(Qc,[e2[0]-Qc[0],e2[1]-Qc[1]]),ph=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Jl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Jl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Wi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:F3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ql,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ql,length:3.9,width:1.72,height:1.46,seed:.78}],Y1=ln.centreRowPalms.items.map(t=>t.at),B3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],$3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],U3=os.parterre.corners,Li=xn.mouth.bollard;function At(t,o){let e=Rd(t,o)+hh;const[n,r]=fs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=xo((128-n)/5,0,1);e=e+(-.27-e)*s*xo((4-Math.abs(r))/1.5,0,1)}return e}function O3(t,o){const[e,n]=fs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(B0(t,o,t1)||B0(t,o,e1)||B0(t,o,Ys)||ws(t,o,Bn)<=5.5||ws(t,o,tc)<=7.5||ws(t,o,H1)<=6.5||ws(t,o,ec)<=6))}function H3(t,o){if(!O3(t,o))return;let e=At(t,o);const[n,r]=O1(t,o);if(n>=-.8&&n<=27){const f=n>=2&&n<=10.2?-2.4:0,h=n>=14?2.6:1.65;r>=f&&r<=h&&(e+=.12*xo((27-n)/2.2,0,1))}const[s,a]=dh(t,o);if(s>=0&&s<=Ua&&a>=-2.95&&a<=-1.65&&(e+=.12),B0(t,o,Ys)){const[,f]=ve(V3,t,o);if(f>=1.95&&f<=3.25)e+=.28*xo((f-1.95)/1.3,0,1);else if(f>3.25){const h=xo((f-3.25)/2.4,0,1);e+=.28*(1-h)+.02*h}}return e}function Y3(t,o,e=.28){for(const n of ph){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),f=Math.sin(n.angle),h=r*a+s*f,m=-r*f+s*a;if(Math.abs(h)<n.length*.5+e&&Math.abs(m)<n.width*.5+e)return!0}return!1}function X3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[n,r]=fs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&ws(t,o,Bn)<=.85&&(e=!0),!e&&(B0(t,o,t1)||B0(t,o,e1))&&(e=!0),!e&&B0(t,o,Ys)&&(e=!0),!e&&(ws(t,o,ec)<=2.3||ws(t,o,tc)<=2.75)&&(e=!0);const[s,a]=dh(t,o);if(!e&&s>=-1.5&&s<=Ua+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[f,h]=O1(t,o);if(f>=-k1-.25&&f<=.35&&Math.abs(h)<.45)return!1;const[m,g]=N3(t,o);if(!(m>=74.7&&m<=78.3)&&m>=.5&&m<=105.5&&Math.abs(g-3.2)<.42||Math.hypot(t-sc[0],o-sc[1])<fh+.35)return!1;for(const[l,c]of Y1)if(Math.hypot(t-l,o-c)<.85)return!1;if(B0(t,o,B3)||B0(t,o,$3)||B0(t,o,U3)||Y3(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-l,p=o-c,i=d*hs.ax+p*hs.az,u=-d*hs.az+p*hs.ax;if(Math.abs(i)<.78+.28&&Math.abs(u)<.56+.28)return!1}return!(Math.hypot(t-Li[0],o-Li[1])<.48)}const R1=93.6,z1=R1-Pc.end,k0=-.27,S1=-Pc.across[0],ha=Pc.risers.map(t=>R1-t),Ha=71.7,o1=123;function Na(t,o){return o<S1?k0*ha.filter(e=>t>e).length/ha.length:k0*xo((t-z1)/Pc.end,0,1)}function Z3(t,o){const[e,n]=fs(t,o);return e>=Ha&&e<=o1&&Math.abs(n)<=.95?Na(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?k0:H3(t,o)}function K3(t,o){const[e,n]=fs(t,o);return e>=64&&e<=o1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||X3(t,o)}function ti(t,o){const[e,n]=z0(t,o);return{x:e,z:n}}const J3=[[26,-.45,1.5],[29.7,-.45,1.5]],qn=i0(Ja.center,Ja.forward),vn=(t,o)=>pt(qn,t,o),uh=(t,o)=>ve(qn,t,o),{beds:Q3,openings:t5,doorway:ei,paving:Ri}=Cd,Ci=[...Ri.sections,...J3],s1=Ci.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Ci[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function o2(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=uh(t,o),r=.23;if(e<-7.6||e>Ci.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Ja.opening/2-r;const s=s1.find(f=>e<=f.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const mh=t5.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=i0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=i0([...j0.origin],[...j0.along]),po=j0.end,P1=[0,10,18,20.78,22.212226,23.61,29.5,po],ts=t=>-.88552083*Math.max(0,(t-29.5)/(po-29.5)),X1=-2.1,fr=t=>(X1+ts(t)-1.081)/2,tn=(t,o=0)=>pt(bo,t,o+ts(t)),oi=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(j0.gate-j0.ramp.end)/13.2];function L0(t){const o=Math.max(1,P1.findIndex(e=>e>=t));return oi[o-1]+(oi[o]-oi[o-1])*(t-P1[o-1])/(P1[o]-P1[o-1])}function Gc(t,o){const[e,n]=ve(bo,t,o);return[e,n-ts(e)]}function e5(t,o){const[e,n]=Gc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=po&&Math.abs(n)<=1)return L0(e)}function o5(t,o){const[e,n]=Gc(t,o);if(!(e<-.5||e>po||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>po-.45?.61:.77)}const s5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(bo,r,s)));function n5(t,o){const[e,n]=ve(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const a5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=tn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),r5=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),A1={x0:-186,x1:-117,z0:10,z1:126},c5={x0:-250,x1:-100,z0:-20,z1:140},i5=36.4552,l5=-5.05,[h5,d5]=vn(-1.45,0),[f5,p5]=vn(12,.14),ul=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...a5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ti(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ti(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ti(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:h5,z:d5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:f5,z:p5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function u5(t){if(!t)return null;const o=t.toUpperCase();return ul.find(e=>e.id===o)??null}const Rn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},pr={grain:.019,halo:.032,fringe:0,distort:.103},s2={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function m5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Rn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const g1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ur(){const t=new Xd(new Uint16Array(4),1,1,1);return t.format=il,t.type=zc,t.needsUpdate=!0,t}const m0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ur()},uProbeB:{value:ur()},uProbeC:{value:ur()},uProbeD:{value:ur()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ds(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ds(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ds(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uSkyWarm:{value:0}},ml=new mo;ml.setAttribute("position",new A0([-1,-1,0,3,-1,0,-1,3,0],3));ml.setAttribute("uv",new A0([0,0,2,0,0,2],2));const g5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",er=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,v5=new Zd(-1,1,1,-1,0,1),gh=new ll,gl=new d0(ml,void 0);gl.frustumCulled=!1;gh.add(gl);function $s(t,o,e={}){return new hl({vertexShader:g5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Us(t,o,e){gl.material=o,t.setRenderTarget(e),t.render(gh,v5)}function en(t,o,e={}){return new eh(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:zc,format:il,minFilter:U1,magFilter:U1,depthBuffer:!1,generateMipmaps:!1,...e})}const w5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${er}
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
}`,x5=`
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
}`;class b5{constructor(o,e){Pe(this,"rt");Pe(this,"tmp");Pe(this,"gtao");Pe(this,"blur");Pe(this,"frame",0);this.rt=en(o,e,{type:qi}),this.tmp=en(o,e,{type:qi}),this.gtao=$s(w5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new H0},uProj:{value:new H0},uRes:{value:new R0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$s(x5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new R0(1/o,1/e)},uProjInv:{value:new H0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Us(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Us(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const y5=`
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
}`,M5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class k5{constructor(o,e){Pe(this,"down",[]);Pe(this,"up",[]);Pe(this,"downMat");Pe(this,"upMat");Pe(this,"levels",5);this.downMat=$s(y5,{tSrc:{value:null},uTexel:{value:new R0},uClamp:{value:40}}),this.upMat=$s(M5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new R0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(en(o/r,e/r)),this.up.push(en(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,f=r;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/f),Us(o,this.downMat,this.down[v]),s=this.down[v].texture,a=this.down[v].width,f=this.down[v].height;let h=this.down[this.levels-1].texture,m=this.down[this.levels-1].width,g=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=h,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/m,1/g),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,Us(o,this.upMat,this.up[v]),h=this.up[v].texture,m=this.up[v].width,g=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const z5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${er}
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
}`,S5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${er}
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
}`,P5=`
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
}`;class A5{constructor(o,e){Pe(this,"merged");Pe(this,"ldr");Pe(this,"fxaa");Pe(this,"merge");Pe(this,"comp");this.merged=en(o,e,{generateMipmaps:!0,minFilter:Jd}),this.ldr=en(o,e,{type:qi}),this.fxaa=$s(P5,{tSrc:{value:null},uRes:{value:new R0(o,e)}}),this.merge=$s(z5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new H0},uShaftRes:{value:new R0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ds(0,0,0,0)},uGRes:{value:new R0(o,e)}}),this.comp=$s(S5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new R0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:pr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:pr.halo},uFringe:{value:pr.fringe},uDistort:{value:pr.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new at},uWarm:m0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,f,h,m,g=!1){const v=this.merge.uniforms;v.tDepth.value=f??null,v.uLocalDaylight.value=!!(g&&f&&(h!=null&&h.isPerspectiveCamera)&&!(h instanceof Kd)&&!o.xr.isPresenting),h&&v.uLocalDaylight.value&&v.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(h.matrixWorld).multiply(h.projectionMatrixInverse),h&&(v.uNear.value=h.near,v.uFar.value=h.far),m&&v.uShaftRes.value.copy(m),v.tColor.value=e,v.tG.value=n,v.tAO.value=r,v.tShaft.value=s,v.tSSR.value=a,v.uAO.value=r?1:0,v.uShaft.value=s?1:0,v.uSSR.value=a?1:0,Us(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Us(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Us(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const I5=`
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
}`;class _5{constructor(){Pe(this,"a",en(1,1));Pe(this,"b",en(1,1));Pe(this,"mat");Pe(this,"first",1);this.mat=$s(I5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new R0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(s,.1),f.uFirst.value=this.first,f.uSize.value.set(n,r),this.first=0,Us(o,this.mat,this.b);const h=this.a;this.a=this.b,this.b=h}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ao={segments:24,rectangles:8,mats:4,air:4};function n1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ia(t){return{value:Array.from({length:t},()=>new ds(0,0,0,0))}}function mr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function G5(t){const o=mr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const u of o.values()){e.set(u.id,mr(u.lanes,u.id+" lane")),mr(u.rectangles,u.id+" rectangle"),mr(u.mats,u.id+" mat");for(const b of u.lanes){if(b.pts.length<2)throw Error(`Empty lane ${u.id}/${b.id}`);n+=b.pts.length-1}r+=u.rectangles.length,s+=u.mats.length}n1("lane segments",n,ao.segments),n1("rectangles",r,ao.rectangles),n1("mats",s,ao.mats);const a=Ia(ao.segments),f=Ia(ao.segments),h=Ia(ao.rectangles),m=Ia(ao.rectangles),g=Ia(ao.rectangles),v=Ia(ao.mats),l={value:new ds(0,0,0,0)};let c=0,d=0,p=0;for(const u of o.values()){const b=e.get(u.id);for(const x of[...b.keys()].sort()){const S=b.get(x);let k=0;for(let z=1;z<S.pts.length;z++){const[w,y]=S.pts[z-1],[P,A]=S.pts[z],G=Math.hypot(P-w,A-y);if(!(G>0&&Number.isFinite(G)&&S.hw>0))throw Error(`Invalid segment ${u.id}/${x}/${z-1}`);a.value[c].set(w,y,P,A),f.value[c++].set(S.hw,S.front,k,S.kind),k+=G}}for(const x of u.rectangles)h.value[d].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),m.value[d].set(x.a0,x.a1,x.c0,x.c1),g.value[d++].set(x.kind,x.y,0,0);for(const x of u.mats)v.value[p].set(x.x,x.z,x.along,x.angle),l.value.setComponent(p++,x.across)}function i(u,b,x){var k,z;const S=(z=(k=e.get(u))==null?void 0:k.get(b))==null?void 0:z.pts;if(!(S!=null&&S[x])||!S[x+1])throw Error(`Missing paving axis ${u}/${b}/${x}`);return{value:new ds(...S[x],...S[x+1])}}return{segment:i,uniforms:{uLaneA:a,uLaneB:f,uRectA:h,uRectB:m,uRectC:g,uMatA:v,uMatAcross:l}}}const E5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${ao.air}]; uniform vec4 uAirB[${ao.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${er}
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
}`;class T5{constructor(o,e,n,r){Pe(this,"rt");Pe(this,"mat");Pe(this,"frame",0);Pe(this,"invVP",new H0);n1("shaft air boxes",r.length,ao.air),this.rt=en(o,e);const s=Array.from({length:ao.air},()=>new ds),a=Array.from({length:ao.air},()=>new ds);r.forEach((f,h)=>{s[h].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[h].set(f.ax,f.az,f.density,f.height)}),this.mat=$s(E5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new H0},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const f=r.shadow.map;if(!f)return!1;const h=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),h.tDepth.value=n,h.tShadow.value=f.texture,h.uShadowMat.value.copy(r.shadow.matrix),h.uCam.value.copy(e.position),h.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),h.uSunColor.value.copy(s),h.uFrame.value=this.frame++%32,h.uTime.value=performance.now()/1e3,h.uNear.value=e.near,h.uFar.value=e.far,h.uGain.value=a,h.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Us(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const j5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${er}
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
}`;class q5{constructor(o,e,n){Pe(this,"rt");Pe(this,"mat");Pe(this,"frame",0);this.rt=en(o,e),this.mat=$s(j5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new H0},uProjInv:{value:new H0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Us(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const D5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class W5{constructor(o,e){Pe(this,"renderer");Pe(this,"sceneRT");Pe(this,"width",2);Pe(this,"height",2);Pe(this,"preset",Rn.balanced);Pe(this,"caps");Pe(this,"ao",null);Pe(this,"shafts",null);Pe(this,"ssr",null);Pe(this,"bloom");Pe(this,"exposure",new _5);Pe(this,"comp");Pe(this,"debugMat",$s(D5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Pe(this,"airs",[]);Pe(this,"sun",null);Pe(this,"sunColor",new ge(1,1,1));Pe(this,"shaftGain",1);Pe(this,"flare",1);Pe(this,"glareWorld",null);Pe(this,"glareAmt",0);Pe(this,"glareV",new at);Pe(this,"hazeDensity",.03);Pe(this,"hazeScale",1.1);Pe(this,"preRender",[]);Pe(this,"debug",null);Pe(this,"fixedExposure",null);Pe(this,"viewEV",0);Pe(this,"sunUV",new at);Pe(this,"sunTmp",new at);Pe(this,"camera",null);Pe(this,"shaftResV",new R0(1,1));this.settings=e;const n=new Qd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=t3,n.outputColorSpace=e3,n.shadowMap.enabled=!0,n.shadowMap.type=o3,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=m0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const f=this.preset.maxPixels,h=Math.min(1,Math.sqrt(f/(s*a)))*r;s=Math.max(2,Math.round(s*h)),a=Math.max(2,Math.round(a*h)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var m,g,v,l;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(m=this.sceneRT)==null||m.dispose();const s=new s3(o,e);s.type=n3,this.sceneRT=new eh(o,e,{type:zc,format:il,count:2,samples:r,minFilter:U1,magFilter:U1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((g=this.ao)==null||g.dispose(),this.ao=null,n.gtao!=="off"){const[c,d]=a(n.gtao==="half"?.5:1);this.ao=new b5(c,d)}(v=this.shafts)==null||v.dispose();const[f,h]=a(n.rayScale);if(this.shafts=new T5(f,h,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[c,d]=a(n.ssr==="half"?.5:1);this.ssr=new q5(c,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new k5(o,e),this.comp?this.comp.resize(o,e):this.comp=new A5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,m0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let m=null;this.ao&&s.ao&&(this.ao.render(r,e,a,h),m=this.ao.rt.texture);let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let v=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,f,a,h),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,f,h,m,g,v,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Us(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),f=new at(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(f)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const v of this.preRender)v(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let h=null;this.ao&&r.ao&&(this.ao.render(n,e,s,f),h=this.ao.rt.texture);let m=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let g=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,f),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,f,h,m,g,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Xs=Math.PI/180;function L5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Xs,f=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Xs,h=(23.439-4e-7*r)*Xs,m=Math.asin(Math.sin(h)*Math.sin(f)),g=Math.atan2(Math.cos(h)*Math.sin(f),Math.cos(f)),l=((280.46061837+360.98564736629*r)%360+e)*Xs-g,c=o*Xs,d=Math.sin(c)*Math.sin(m)+Math.cos(c)*Math.cos(m)*Math.cos(l),p=Math.asin(d),i=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(m)*Math.cos(c))+Math.PI;return{elevation:p/Xs,azimuth:(i/Xs%360+360)%360}}function R5(t){const o=t.elevation*Xs,e=t.azimuth*Xs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function C5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Xs)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const N5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ya={el:NaN,az:NaN},Fn={el:NaN,az:NaN};function n2(t){const o=N5[t],e=L5(new Date(o.when),i5,l5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Fn.el)&&Number.isFinite(Fn.az)&&(e.elevation=Fn.el,e.azimuth=Fn.az),Number.isFinite(Ya.el)&&(e.elevation=Ya.el),Number.isFinite(Ya.az)&&(e.azimuth=Ya.az);const n=R5(e),r=new at(n[0],n[1],n[2]).normalize(),s=C5(t==="golden"?Math.min(e.elevation,m0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ge(s[0],s[1],s[2]);return m0.uSunDir.value.copy(r),m0.uSunColor.value.copy(a),m0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),m0.uSkyHorizon.value.setRGB(...o.horizon),m0.uSkyMid.value.setRGB(...o.mid),m0.uSkyZenith.value.setRGB(...o.zenith),m0.uSkyGlow.value.setRGB(...o.glow),m0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const F5=`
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
}`,V5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,a2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${F5}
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
}`;function r2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?a2:a2.replace("layout(location = 1) out highp vec4 gNormal;","");return new hl({vertexShader:V5,fragmentShader:n,defines:e,uniforms:{uSunDir:m0.uSunDir,uSunColor:m0.uSunColor,uSkyHorizon:m0.uSkyHorizon,uSkyMid:m0.uSkyMid,uSkyGain:t?m0.uSkyGain:{value:1},uExpTex:m0.uExpTex,uSkyZenith:m0.uSkyZenith,uSkyGlow:m0.uSkyGlow,uSkyGround:m0.uSkyGround,uSkyWarm:m0.uSkyWarm,uDisc:{value:60}},side:i3,depthWrite:!1,depthTest:!1,toneMapped:!1})}class B5{constructor(o){Pe(this,"dome");Pe(this,"cubeRT");Pe(this,"cubeCam");Pe(this,"capScene",new ll);Pe(this,"pmrem");Pe(this,"envRT",null);this.renderer=o;const e=new zs(1,3);this.dome=new d0(e,r2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new d0(e,r2(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new a3(128,{type:zc,generateMipmaps:!1}),this.cubeCam=new r3(.1,10,this.cubeRT),this.pmrem=new c3(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Fe{constructor(){Pe(this,"pos",[]);Pe(this,"nor",[]);Pe(this,"uv",[]);Pe(this,"idx",[]);Pe(this,"seeds",[]);Pe(this,"seed",0);Pe(this,"extra",{});Pe(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const h=this.extraSize[f],m=s&&s[f]?s[f]:new Array(h).fill(0);for(let g=0;g<h;g++)this.extra[f].push(m[g])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,f){const h=r1(o,e,r),m=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),g=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),v=this.vertex(o,h,s,a,f),l=this.vertex(e,h,s+m,a,f),c=this.vertex(n,h,s+m,a+g,f),d=this.vertex(r,h,s,a+g,f);this.tri(v,l,c),this.tri(v,c,d)}quadUV(o,e,n,r,s,a,f,h){const m=r1(o,e,r),g=this.vertex(o,m,s[0],s[1]),v=this.vertex(e,m,a[0],a[1]),l=this.vertex(n,m,f[0],f[1]),c=this.vertex(r,m,h[0],h[1]);this.tri(g,v,l),this.tri(g,l,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,f,h){const m=-r,g=n,v=s/2,l=a/2,c=(x,S)=>[o+n*x+m*S,e+r*x+g*S],d=c(-v,-l),p=c(v,-l),i=c(v,l),u=c(-v,l),b=(x,S)=>this.quad([x[0],f,x[1]],[S[0],f,S[1]],[S[0],h,S[1]],[x[0],h,x[1]],0,f);b(p,d),b(i,p),b(u,i),b(d,u),this.quad([d[0],h,d[1]],[u[0],h,u[1]],[i[0],h,i[1]],[p[0],h,p[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const l of s)a.push(...l);const f=o.map(l=>new R0(l[0],l[1])),h=s.map(l=>l.map(c=>new R0(c[0],c[1]))),m=Kn.triangulateShape(f,h),g=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const l of a){const c=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],g,c[0],c[1])}for(const l of m){const c=a[l[0]],d=a[l[1]],p=a[l[2]];(d[0]-c[0])*(p[1]-c[1])-(d[1]-c[1])*(p[0]-c[0])<0===n?this.tri(v+l[0],v+l[1],v+l[2]):this.tri(v+l[0],v+l[2],v+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new mo;o.setAttribute("position",new A0(this.pos,3)),o.setAttribute("normal",new A0(this.nor,3)),o.setAttribute("uv",new A0(this.uv,2)),o.setAttribute("aSeed",new A0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new A0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new oh(this.idx,1):new sh(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function r1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],f=e[1]-t[1],h=e[2]-t[2];let m=r*h-s*f,g=s*a-n*h,v=n*f-r*a;const l=Math.hypot(m,g,v)||1;return m/=l,g/=l,v/=l,[m,g,v]}const $5=`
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
`,U5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function vl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=co.awnings.find(c=>c.id===e),r=Q1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,f=a[0]-s[0],h=a[1]-s[1],m=Math.hypot(f,h),g=r+n.height+n.drop,v=t||o?n.depth:Math.min(1.85,n.depth),l=g-n.drop*v/n.depth;return{start:`vec2(${s.map(fe).join(",")})`,along:`vec2(${fe(f/m)},${fe(h/m)})`,width:fe(m),top:fe(g),reach:fe(v),lip:fe(l)}}const _a=vl(!0),Ga=vl(!1),Zs=vl(!1,!0),O5=`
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
  vec2 start = west ? ${_a.start} : (porch ? ${Zs.start} : ${Ga.start});
  vec2 along = west ? ${_a.along} : (porch ? ${Zs.along} : ${Ga.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${_a.width} : (porch ? ${Zs.width} : ${Ga.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${_a.top} : (porch ? ${Zs.top} : ${Ga.top});
  float lip = west ? ${_a.lip} : (porch ? ${Zs.lip} : ${Ga.lip});
  float reach = west ? ${_a.reach} : (porch ? ${Zs.reach} : ${Ga.reach});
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
`,H5=`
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
`;function Ue(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new l3({...o,clearcoat:1}):new h3(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=m0.uTime,n.uniforms.uWind=m0.uWind,n.uniforms.uSunDir=m0.uSunDir,n.uniforms.uSunColor=m0.uSunColor,n.uniforms.uBounce=m0.uBounce,n.uniforms.uProbeOn=m0.uProbeOn,n.uniforms.uProbeA=m0.uProbeA,n.uniforms.uProbeB=m0.uProbeB,n.uniforms.uProbeC=m0.uProbeC,n.uniforms.uProbeD=m0.uProbeD,n.uniforms.uProbeOrigin=m0.uProbeOrigin,n.uniforms.uProbeSize=m0.uProbeSize,n.uniforms.uPcss=m0.uPcss,n.uniforms.uFlash=m0.uFlash,n.uniforms.uCoverA=m0.uCoverA,n.uniforms.uCoverB=m0.uCoverB,n.uniforms.uGroundBounce=m0.uGroundBounce,n.uniforms.uSkyWarm=m0.uSkyWarm,t.uniforms)for(const g of Object.keys(t.uniforms))n.uniforms[g]=t.uniforms[g];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${U5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?O5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${$5}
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
      #endif`);const f=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",m=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+H5;a=a.replace("#include <lights_fragment_maps>",f?`#define ${f}
`+m:m),a=a.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Yt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function M(t,o,e){return o+(e-o)*t()}function f0(t,o,e){const[n,r]=z0(t,o);return new at(n,e,r)}const N0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),h=a.clone().cross(f),m=g=>f.clone().multiplyScalar(Math.cos(g*2*Math.PI/s)).addScaledVector(h,Math.sin(g*2*Math.PI/s));for(let g=0;g<s;g++){const v=m(g),l=m(g+1);if(s>=6&&n>=.01)for(const[c,d,p]of[[o,n,-1],[e,r,1]]){const i=N0(a.clone().multiplyScalar(p)),u=t.vertex(N0(c),i,0,0),b=x=>t.vertex(N0(c.clone().addScaledVector(x,d)),i,x.dot(f)*d,x.dot(h)*d);t.tri(u,b(p>0?v:l),b(p>0?l:v))}t.quad(N0(o.clone().addScaledVector(v,n)),N0(o.clone().addScaledVector(l,n)),N0(e.clone().addScaledVector(l,r)),N0(e.clone().addScaledVector(v,r)))}}const Pn=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function Ec(t,o,e,n){function r(h,m,g){e(h,m,.005,.0015,3);const v=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+m.x*.9,d=l%2===0||o>=.75,p=.06+t()*.085,i=.023+t()*.025,u=.035+t()*.086,b=.045+t()*.075,x=v+.18*t();d&&n(h.clone().lerp(m,l/10),c,p,i,u,b,x)}if(g&&t()<.34)for(let l=0;l<6;l++)n(m,l*1.047,.044,.03,.055+t()*.029,.025,g)}function s(h,m,g,v,l=0){for(let c=0;c<8;c++){const d=c*2.4+m,p=h.clone().add(Pn(d,v*.58,g*(.34+t()*.31)));e(h,p,.017,.006,5);for(let i=0;i<5;i++){const u=d+i*.91-1.82,b=p.clone().add(Pn(u,v*(.34+t()*.45),g*(.08+t()*.35)));r(p,b,l)}}}function a(h,m,g,v){e(h,m,.026,.017),e(m,g,.018,.009);for(let l=0;l<8;l++){const c=g.clone().lerp(m,t()**2),d=c.clone().add(Pn(2.4*l,.19+t()*.24,t()*.45-.12));e(c,d,.009,.004,4);for(let p=0;p<4;p++)r(d,d.clone().add(Pn(p*1.57,.12+t()*.15,t()*.43-.22)),v)}}function f(h,m,g){e(h,m,.133,.085,9);for(const v of g)e(m,v,.078,.051,9);for(let v=0;v<13;v++){const l=g[v%g.length],c=l.clone().add(Pn(v*2.4,.23+t()*.23,.04+t()*.2)),d=c.clone().add(Pn(v*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,d,.03,.013);for(let p=0;p<12;p++){const i=d.clone().add(Pn(p*2.4,.52,t()*.83-.31));e(d,i,.014,.004,4);for(let u=0;u<6;u++)r(i,i.clone().add(Pn(u,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:f}}const c2=new at(0,1,0),gr=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function Y5(t,o){const e=new So;e.name="W1-planting";let n=Yt(3090);const r=new Fe,s=new Fe,a=new Fe;function f(u){const[b,x]=fs(u.x,u.z);if(b<10.1){if(b<=8.5)return u;const z=b-8.5-.3*Math.tanh((b-8.5)/.3);return new at(u.x-Vs.ax*z,u.y,u.z-Vs.az*z)}const S=-x-1.55;if(S<=0)return u;const k=S-.3*Math.tanh(S/.3);return new at(u.x+Vs.cx*k,u.y,u.z+Vs.cz*k)}function h(u,b,x,S,k,z,w,y=2){const P=gr(b+Math.PI/2,1,0),A=gr(b,x,k);r.seed=w;const G=P.clone().multiplyScalar(8e-4);let j=[u.clone().sub(G),u,u.clone().add(G)];for(let I=1;I<=y;I++){const _=I/y,E=u.clone().addScaledVector(A,_).addScaledVector(c2,-z*_*_),T=S*(.035+.965*Math.sin(_*Math.PI)**.64),R=E.clone().addScaledVector(c2,-.24*T),q=[R.clone().addScaledVector(P,-T),E,R.clone().addScaledVector(P,T)];for(let W=0;W<2;W++)r.quadUV(N0(f(j[W])),N0(f(q[W])),N0(f(q[W+1])),N0(f(j[W+1])),[W/2,(I-1)/y],[W/2,_],[(W+1)/2,_],[(W+1)/2,(I-1)/y]);j=q}}const{climber:m,shrub:g,tree:v}=Ec(()=>n(),o,(u,b,x,S,k)=>{if(Zt(s,f(u),f(b),Math.max(x,.007),Math.max(S,.0035),k),k===5&&u.y<.69)for(let z=1;z<=6;z++)h(u.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(u,b,x,S,k,z,w)=>{const y=w>.7?.93:u.y>1.55?1.57:1.17;h(u,b,x*y,S*y,k,z*y,w)});for(let u=11.82;u<25.6;u+=.245+n()*.1)g(f0(u,-1.31,.678),u,.59+.19*n(),.22);n=Yt(4094428816);for(const[u,b,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const S=f0(u,-1.76,.67);for(let k=-2;k<=2;k++){const z=S.clone().lerp(f0(u+k*.38,-1.68,.69+b),.62),w=f0(u+k*.43,-1.73+n()*.14,.67+b+n()*.37);m(S,z,w,x)}}n=Yt(3092);for(let u=-3;u<=3;u++)m(f0(28.25,-1.76,.68),f0(28.25+u*.18,-1.8,1.46),f0(28.25+u*.41,-1.69,1.87+.17*n()),.91);n=Yt(3685289768);for(const u of[19.13,23.93,24.33]){const b=f0(u,-1.4,1.43+n()*.35);Zt(s,f0(u+.09,-1.39,.67),b,.038,.023);for(let x=0;x<23;x++)h(b,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=Yt(687629809);const l=f0(7.5,-2.03,2.36);Zt(a,f0(7.26,-1.85,1.37),l,.165,.121,9);for(let u=0;u<17;u++){const b=u*2.4,x=l.clone().add(gr(b,.48,.71-u*.056));Zt(s,l,x,.026,.015);for(let S=-8;S<=8;S++)h(x,b+S*.123,.69-.003*S*S,.047,.75-u*.044,.25+n()*.31,.33+n()*.29,4)}n=Yt(2770714907);for(let u=6.57;u<8.82;u+=.31)g(f0(u,-1.3,1.38),u,.19,.24,.81);n=Yt(724199201);const c=f0(11.84,-1.65,1.31);Zt(a,f0(11.82,-1.54,.684),f(c),.14,.109,9);for(let u=0;u<19;u++){const b=u*2.4,x=.63+.15*n(),S=.95-.032*u;let k=c;for(let z=1;z<=20;z++){const w=z/20,y=c.clone().add(gr(b,x*w,S*w-.38*w*w));if(Zt(s,f(k),f(y),.009,.007,3),z>=3)for(const P of[-1,1])h(y,b+P*1.12,.176*Math.sin(w*2.99),.011,.088,.045,.24);k=y}}n=Yt(1164211280);for(const u of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(f0(u,-1.53,.68),u,(u<14?1.51:.91)+.39*n(),.35,u<13?.81:.91);n=Yt(3090);for(const u of[12.03,12.57,13.07,13.62,14.07])g(f0(u,-1.43,.68),u,1.39+n()*.38,.29);n=Yt(1925033327);const d=f0(13.43,2.26,2.57);v(f0(13.75,2.33,0),d,[f0(13.04,2.37,3.15),f0(13.79,2.13,2.96),f0(13.39,1.76,3.34)]);const p=Ue({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=jo;const i=new d0(r.build(),p);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,e.add(i);for(const[u,b,x]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const S=new d0(b.build(),x);S.name=u,S.castShadow=S.receiveShadow=!0,e.add(S)}return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof d0&&u.geometry.dispose();p.dispose()},e}const nc=i0(z0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(nc,t,-o);function Dn(t,o){const[e,n]=ve(nc,t,o);return[e,-n]}const Wn=t=>.85-.04*xo((t-2)/42,0,1),zn=[1.35,2.8],c1=zn[0]-.38,ac=t=>{const o=xo((1.56-t)/.56,0,1);return zn[0]-(zn[0]-c1)*o*o},vh=(t,o)=>L0(t)-.39*xo((o-1)/4.3,0,1);function X5(t,o){const[e,n]=Dn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=Gc(t,o);if(r>=ac(s)&&r<=zn[1]&&s>=1&&s<=5.3)return vh(r,s);if(r<=0&&Math.abs(s)<=1)return Wn(e)}if(n<=1.85||fs(t,o)[0]<=2&&e<2)return Wn(e)}}function Z5(t,o){const[e,n]=Dn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,f]=fs(t,o);return a<2.35&&Math.abs(f)<.77}if(e<44)return!1;const[r,s]=Gc(t,o);return r<=.05&&Math.abs(s)<.76||r>ac(s)+.2&&r<zn[1]-.2&&s>.65&&s<5.05}const bn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],K5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],wl=t=>Fd.find(o=>o.id===t),O0=wl("north-pool-gateway-patio"),pn=wl("north-pool-gateway-planter"),$n=wl("north-pool-gateway-west-bed"),yo=O0.rise,i2=O0.face.thickness,si=t=>(t.face.height??t.rise)+t.face.coping.height,or=Hr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,I1=t=>Vo(t.outline)>0?1:-1,sr=(t,o)=>al(t,o),rs=Nd(O0)[0],To=i0(rs.foot,rs.up),Is={r:.14,across:rs.width/2+.14,front:-.06,back:rs.run+.05},C1=O0.insetSteps[0],In=sr(O0,C1.edge),Fs={...C1,run:(C1.risers-1)*C1.tread,width:In.length},Rr=i0([(In.a[0]+In.b[0])/2-In.n[0]*Fs.run,(In.a[1]+In.b[1])/2-In.n[1]*Fs.run],In.n);function wh(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=sr(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function N1(t,o){const e=n=>{const[r,s]=t[n],[a,f]=t[n+1],h=Math.hypot(a-r,f-s);return[-(f-s)/h,(a-r)/h]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),f=e(Math.min(t.length-2,s)),h=[a[0]+f[0],a[1]+f[1]],m=o*2/Math.max(h[0]**2+h[1]**2,.8);return[n+h[0]*m,r+h[1]*m]})}const J5=wh(O0).map(t=>{const{inset:o,depth:e}=O0.planting,n=I1(O0),r=.1,s=(m,g)=>{const v=Math.hypot(g[0]-m[0],g[1]-m[1]);return[m[0]+(g[0]-m[0])*r/v,m[1]+(g[1]-m[1])*r/v]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const f=t.length,h=[s(t[0],t[1]),...t.slice(1,-1),s(t[f-1],t[f-2])];return[...N1(h,n*(o-e/2)),...N1(h,n*(o+e/2)).reverse()]}),Ni=co.furniture.filter(t=>t.id.startsWith("station-"));co.climbers.find(t=>t.id==="gateway-patio-climber");const rc=.14,Xa={length:1.8,width:.9},Q5=co.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Fi=y3.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=bn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=i0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:Q5.find(a=>{const[f,h]=ve(r,...a.at);return Math.abs(h)<.1&&f>0&&f<s})}}),Vi=bn.find(t=>t.id==="6265201UF1366N_part1").ring,[,F1,Z1]=Vi,vr=i0(F1,[Z1[0]-F1[0],Z1[1]-F1[1]]),tf={frame:vr,width:ve(vr,...Z1)[0],depth:(ve(vr,...Vi[5])[1]+ve(vr,...Vi[6])[1])/2},xh=(t,o)=>Math.hypot(t[0]-F1[0],t[1]-F1[1])<.001&&Math.hypot(o[0]-Z1[0],o[1]-Z1[1])<.001,ef=O0.edges.flatMap((t,o)=>t.kind==="house"?[sr(O0,o)]:[]),bh=(t,o)=>xh(t,o)||ef.some(e=>Yn(...t,...e.a,...e.b)<.05&&Yn(...o,...e.a,...e.b)<.05),wr=[...O0.outline,...pn.outline,...$n.outline,...or].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),xl=(t,o)=>t>wr[0]-.5&&t<wr[2]+.5&&o>wr[1]-.5&&o<wr[3]+.5,l2=Math.min(...or.map(t=>t[0]))-.3,of=(t,o)=>xl(t,o)&&(B0(t,o,O0.outline)||B0(t,o,pn.outline)||B0(t,o,$n.outline)||B0(t,o,or)),yh=(t,o)=>{const[e,n]=ve(Rr,t,o);return e>=0&&e<Fs.run&&Math.abs(n)<=Fs.width/2?e:void 0};function sf(t,o){if(!xl(t,o))return;const e=yh(t,o);if(e!==void 0)return yo*(Math.floor(e/Fs.tread)+1)/Fs.risers;if(!B0(t,o,O0.outline))return;const[n,r]=ve(To,t,o);if(n>=0&&n<rs.run&&Math.abs(r)<=rs.width/2)return rs.riser*(Math.floor(n/rs.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Fi)if(a!=null&&a.step){const[f,h]=ve(s,t,o),[m]=ve(s,...a.at);if(h>-.36-rc&&Math.abs(f-m)<a.width/2+.1)return yo+a.step}return yo}const Ln=.2,nf=O0.edges.flatMap((t,o)=>{if(t.open||o===O0.openings[0].edge||o===C1.edge)return[];const{a:e,b:n,n:r}=sr(O0,o),s=t.kind==="house"?0:i2/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+rc:i2/2)+Ln}]}),af={a:pt(To,Is.front+Is.r,Is.across),b:pt(To,Is.back,Is.across),r:Is.r+Ln},rf=[...nf,af],ni=(t,o,e,n)=>B0(t,o,e)||e.some((r,s)=>Yn(t,o,...r,...e[(s+1)%e.length])<n);function cf(t,o){if(!xl(t,o))return;const e=B0(t,o,O0.outline)||yh(t,o)!==void 0;if(ni(t,o,$n.outline,Ln)||ni(t,o,pn.outline,Ln)||rf.some(n=>Yn(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return lf(t,o)?!0:void 0;if(J5.some(n=>ni(t,o,n,Ln-.05)))return!1;for(const n of Ni){const[r,s]=ve(i0(n.at,Mh(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Xa.length/2+.1+Ln&&Math.abs(s)<Xa.width/2+.6+Ln)return!1}else if(Math.hypot(r,s)<.28+Ln)return!1}return!0}const Mh=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],h2=sr(pn,35),lf=(t,o)=>B0(t,o,or)&&Yn(t,o,...h2.a,...h2.b)>1.2,hn=.5,ca=6.19;function hf(t,o){const e=[],n=([E,T],R)=>[E,R,T],r=(E,T,R)=>n(pt(t,E,T),R),s=(E,T,R)=>n(pt(o,E,T),R),a=Qs.steps.width/2,f=Qs.steps.risers[0],h=Qs.steps.end,m=Ba.planter.ring,g=m.reduce((E,T,R)=>T[1]>m[E][1]?R:E,0),v=m.slice(g+1).map(E=>n(E,0)),l=v[0],c=v[v.length-1],d=r(f,-a,0),p=r(h,-a,hn),i=r(ca,-a,hn),u=r(ca,a,hn),b=s(S0.end,S0.across[1],hn),x=s(S0.end,1.05,hn),S=[-139.4,hn,99.8],k=[-141.1,0,99.8],z=r(ca+1.6,-a,0),w=(E,T,R,q)=>e.push([E,T,R],[E,R,q]);w(d,p,S,c);for(let E=1;E<v.length;E++)e.push([v[E],S,v[E-1]]);e.push([l,S,x]),w(p,i,k,S),e.push([i,z,k],[k,x,S]);const y=n(tn(po,-1),L0(po)),P=34.18,A=n(tn(P,-1),L0(P)),G=n(tn(P,-1.45),0);e.push([k,y,x],[k,G,y],[y,G,A]),w(l,x,b,s(.62,S0.across[1],0));const j=r(h,a,hn),I=r(ca,1.6,0);w(p,j,u,i),w(i,u,r(ca+1.6,a,0),z),w(j,u,I,r(f,a,0)),e.push([u,I,r(ca+1.6,a,0)]);const _=e.map(([E,T,R])=>{const q=T[0]-E[0],W=T[2]-E[2],C=R[0]-E[0],F=R[2]-E[2],V=q*F-W*C,$=T[1]-E[1],N=R[1]-E[1],H=(W*N-$*F)/V,J=($*C-q*N)/V,dt=Math.hypot(H,1,J),mt=[H/dt,1/dt,J/dt];return{a:E,b:T,c:R,dx:q,dz:W,ex:C,ez:F,det:V,normal:mt}});return{height(E,T){if(!(E<-146||E>-135||T<87||T>102))for(const{a:R,b:q,c:W,dx:C,dz:F,ex:V,ez:$,det:N}of _){const H=((E-R[0])*$-(T-R[2])*V)/N,J=((T-R[2])*C-(E-R[0])*F)/N;if(H>=-1e-8&&J>=-1e-8&&H+J<=1+1e-8)return(1-H-J)*R[1]+H*q[1]+J*W[1]}},draw(E){for(const{a:T,b:R,c:q,det:W,normal:C}of _){const F=V=>E.vertex(V,C,V[0],V[2]);E.tri(F(T),F(W<0?R:q),F(W<0?q:R))}}}}const df=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ff=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],bl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],pf=K5;function d2(t){const[o,e,n,r]=rl(t);return(s,a,f=0)=>{if(s<o-f||s>n+f||a<e-f||a>r+f)return!1;if(B0(s,a,t))return!0;if(f>0){for(let h=0,m=t.length-1;h<t.length;m=h++)if(Yn(s,a,...t[m],...t[h])<f)return!0}return!1}}function kh(t){const o=t.water,e=Kn.area(o.map(([r,s])=>new R0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[f,h]=o[(a+1)%o.length],[m,g]=o[(a+2)%o.length];return f===r&&h===s||m===r&&g===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:d2(n),apron:d2(t.deck)}}const yn=kh({id:"north",centre:[-176.66,20.09],water:pf,deck:df,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Tc=kh({id:"middle",centre:[-128.57,91.95],water:ff,deck:bl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),uf=yn.wet,mf=Tc.wet;function cc(t,o){return yn.apron(t,o)||Tc.apron(t,o)}function zh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function gf(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=zh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let ai;const Sh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Ph(){if(ai)return ai;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=zh(o);for(const[a,f,h,m]of[[0,-189,8,yn],[1024,-141,80,Tc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-f*e,-h*e),o.lineJoin="round",!a){const g=Hr.surfaces.find(v=>v.id==="north-pool-lawn");n(g.outline,"#004000");for(const v of Hr.surfaces)if(v.finish==="crazy-paving"){v.outline&&n(v.outline,"#400000");for(const l of v.lines??[]){o.beginPath();for(const[c,d]of l)o.lineTo(c,d);r(v.width,"#400000")}}}gf(o,m),o.restore()}const s=new tr(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=U1,ai=s,s}const[ri,f2]=ho.gateway.points,_1=i0(ho.lane.from,[ho.lane.to[0]-ho.lane.from[0],ho.lane.to[1]-ho.lane.from[1]]),V1=i0(ri,[f2[0]-ri[0],f2[1]-ri[1]]),Ah=-ve(V1,_1.ox,_1.oz)[1]/(V1.cx*_1.ax+V1.cz*_1.az),qe=i0(pt(_1,Ah,0),[V1.cx,V1.cz]),g0=i0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),b0=.6,No=ko.end,Yo=ko.risers,{foot:ci,toward:p2}=Qs.steps,nr=i0(ci,[p2[0]-ci[0],p2[1]-ci[1]]),vo=i0(Ma.axis.origin,Ma.axis.along),wa={id:"elena-south",name:"Calle Elena (south)",pts:K2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},xs=i0(S0.foot,[S0.toward[0]-S0.foot[0],S0.toward[1]-S0.foot[1]]),Ih=hf(nr,xs),yl=15.8,a1=[-154.45,99.4],ic=pt(xs,yl,0),to=i0(a1,[ic[0]-a1[0],ic[1]-a1[1]]),cs=Math.hypot(ic[0]-a1[0],ic[1]-a1[1]),_h={id:"eva-west",name:"Calle Eva",pts:[wa.pts[wa.pts.length-1],S0.foot,pt(xs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Gh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],a1],hw:.85,front:2.3,walk:[0,99],kind:2},vs=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ho.lane.from,ho.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},wa,Gh,_h],Me=i0(ro.frame.origin,ro.frame.along),us=ro.frame.length,h0=ro.frame.halfWidth,He=ro.level.rise,wn=He+2.65,As=.087,K1=.94,za=.94,i1=ro.doors.map(t=>{const o=Math.max(t.along,ro.level.rampLength+za+.26+t.width/2),e=t.width/2+.26+za/2;return{...t,along:o,bays:[o-e,o+e]}});function Bi(t,o,e=0){return Math.abs(o)<=h0+K1-e&&i1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<za/2-e))}const xr=M1.points.map(([t,o])=>ve(Me,t,o)),eo={a0:us,a1:(xr[0][0]+xr[1][0])/2,hw:Math.abs(xr[0][1]-xr[1][1])/2},vf={a0:-1.6},zo={a0:eo.a1,a1:eo.a1+5,hw:1.7,path:.95},uo=i0([-170.75,68.45],[.3,.954]),Ps=1.15,is=7.4,F0=1.45,qs=b0+2.85,$i=[-176.66,20.09],Ui=[-128.57,91.95],wf=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Ho=[{id:"walk-apron",f:Me,a0:vf.a0,a1:.02,c0:-h0,c1:h0,kind:1,y:0},{id:"walkway",f:Me,a0:0,a1:us,c0:-h0,c1:h0,kind:2,y:He},{id:"walk-court",f:Me,a0:eo.a0,a1:eo.a1,c0:-eo.hw,c1:eo.hw,kind:2,y:He},{id:"miguel",f:uo,a0:0,a1:is,c0:-F0,c1:F0,kind:2,y:b0},{id:"junction",f:i0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Me,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:He},{id:"miguel-return",f:to,a0:-.25,a1:cs,c0:-1.27,c1:1.27,kind:2,y:b0}];function xf(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=ro.level;return o>e[0]?Math.min(1,t/n)*He:He*r.filter(s=>t>=s).length/r.length}function bf(t,o){return t<0?0:t>=S0.end?.5+(b0-.5)*Math.min(1,(t-S0.end)/(yl-S0.end)):o>=S0.across[0]&&o<=S0.across[1]?.5*S0.risers.filter(e=>t>=e).length/S0.risers.length:.5*t/S0.end}function Ml(t,o){const e=sf(t,o);if(e!==void 0)return e;const n=Z3(t,o);if(n!==void 0)return n;const r=q3(t,o);if(r!==void 0)return r;const s=e5(t,o);if(s!==void 0)return s;const a=X5(t,o);if(a!==void 0)return a;const[f,h]=ve(Me,t,o);if(f>=0&&f<=us&&Math.abs(h)<=h0)return xf(f,h);if(Bi(f,h))return He+As;if(f>us&&f<=eo.a1&&Math.abs(h)<=eo.hw||f>eo.a1&&f<=zo.a1+.3&&Math.abs(h)<=zo.hw+.3)return He;const[m,g]=ve(nr,t,o);if(m>=0&&m<=Qs.steps.end&&Math.abs(g)<=Qs.steps.width/2)return hn*Qs.steps.risers.filter(S=>m>=S).length/Qs.steps.count;const v=Ih.height(t,o);if(v!==void 0)return v;const[l,c]=ve(g0,t,o);if(l>0&&Math.abs(c)<2.2)return l>=No?b0:c>=ko.across[0]?b0*Yo.filter(S=>l>=S).length/Yo.length:b0*l/No;const[d,p]=ve(xs,t,o);if(d>=0&&d<yl+1.1&&Math.abs(p)<1.1)return bf(d,p);const[i,u]=ve(to,t,o);if(i>-.5&&i<=cs&&Math.abs(u)<1.4)return b0;const[b,x]=ve(uo,t,o);return b>-1&&b<is+1&&Math.abs(x)<2||Mn(Gh,t,o).d<2?b0:0}function Mn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],f=t.pts[s+1],h=f[0]-a[0],m=f[1]-a[1],g=Math.hypot(h,m);let v=((o-a[0])*h+(e-a[1])*m)/(g*g);v=Math.max(0,Math.min(1,v));const l=a[0]+h*v,c=a[1]+m*v,d=Math.hypot(o-l,e-c);d<n.d&&(n={d,s:r+v*g,side:Math.sign(h*(e-a[1])-m*(o-a[0]))}),r+=g}return n}function ss(t,o,e,n=0){const[r,s]=ve(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function T0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function yf(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],f=s[1]-r[1],h=Math.hypot(a,f),m=a/h,g=f/h,v=-g*o,l=m*o,c=.02;if(e.push([[r[0]-m*c+v,r[1]-g*c+l],[s[0]+m*c+v,s[1]+g*c+l],[s[0]+m*c-v,s[1]+g*c-l],[r[0]-m*c-v,r[1]-g*c-l]]),n>0){const d=[];for(let p=0;p<16;p++){const i=p/16*Math.PI*2;d.push([r[0]+Math.cos(i)*o,r[1]+Math.sin(i)*o])}e.push(d)}}return e}function Fo(t,o,e,n){const r=o.map(([s,a,f])=>[s,n??a-e,f]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function l1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let v=1;v<=e;v++){const l=o[v-1],c=o[v];for(let d=0;d<4;d++){const p=(d+1)%4;t.quad(l[d],l[p],c[p],c[d])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[f,h,m,g]=o[e];t.quad(f,h,m,g)}function Sa(t,o){l1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function so(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((v,l)=>{const c=v[0],d=v.at(-1);d&&c[0]===d[0]&&c[1]===d[1]&&(v=v.slice(0,-1));const p=Vo(v);if(!p)throw Error("Empty wall contour");return p>0==(l===0)?v:[...v].reverse()}),f=([v,l],c)=>{const[d,p]=pt(o,v,c);return[d,l,p]},h=a.map(v=>v.map(([l,c])=>new R0(l,c))),m=Kn.triangulateShape(h[0],h.slice(1)),g=a.flat();for(const v of[-1,1]){const l=t.vertexCount,c=[o.cx*v,0,o.cz*v];for(const d of g)t.vertex(f(d,v<0?e:n),c,...d);for(const[d,p,i]of m)v>0?t.tri(l+d,l+p,l+i):t.tri(l+d,l+i,l+p)}for(const v of a)v.forEach((l,c)=>{const d=v[(c+1)%v.length];t.quad(f(l,e),f(d,e),f(d,n),f(l,n))})}const Mf=()=>Ue({key:"eva-mat",surface:`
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
}`}),kf=()=>Ue({key:"eva-cover",surface:`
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
}`});function Eh(t,o,e){const n=Yt(2708),r=t(Ue({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new at(0,1,0),f=y=>y.toArray();function h(y,P,A,G=A*.65){G=Math.max(G,.0035);const j=P.clone().sub(y).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new at(1,0,0):a).normalize(),_=j.clone().cross(I),E=A>.036?8:3;let T=y.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,G);for(let q=1;q<=E;q++){const W=Math.PI*2*q/E,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),F=y.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,G);s.quad(f(T),f(F),f(V),f(R)),A>.024&&(s.quad(f(y),f(F),f(F),f(T)),s.quad(f(P),f(R),f(R),f(V))),T=F,R=V}}function m(y,P,A,G,j,I=0,_=n,E=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),q=y.clone().add(new at(T*A,G,R*A*E)),W=y.clone().lerp(q,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const F=W.clone().add(new at(R*j*C,-j*.38,-T*j*C*E)),V=y.clone().lerp(q,.81).add(new at(R*j*C*.66,A*.08,-T*j*C*E*.66));r.quadUV(f(y),f(F),f(V),f(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function g(y,P,A,G=0,j=1){const I=n()*6;for(let _=0;_<A;_++){const E=P*(.51+.6*n());m(y,I+_*2.4,E,E*(n()*1.9-.96),E*(G?.43:.24),G,n,j)}}function v(y,P,A,G,j=0,I=1){const _=s.idx.length,E=r.idx.length;for(let T=0;T<G*(.55+e*.45);T++){const R=T*2.4,q=A*Math.sqrt(n()),W=y.clone().add(new at(Math.cos(R)*q,P*(.5+n()*.51),Math.sin(R)*q*I));h(y,W,.009,.003);for(let C=1;C<=3;C++)g(y.clone().lerp(W,C/3),.089+A*.13,6,0,I);j&&n()<.23&&g(W,.048,7,j,I)}y.x>c1-A-.12&&y.x<zn[1]+A+.12&&y.z>1&&(s.idx.length=_,r.idx.length=E)}for(const[y,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=y;A<P;A+=.14)v(new at(A,L0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=y+.51;A<P;A+=1.26+n()*.75)v(new at(A,L0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=y;A<P;A+=.26){const G=y>32?y+(A-y)*.9:Math.max(y+.15,Math.min(A,P-.22));v(new at(G,y>32?L0(G)+.17:L0(y)+.26,y>32?fr(G):-1.26),.46+n()*.36,.17,14,n()<.5?2:1,y>32?(fr(G)-X1)/.32:.72)}function l(y,P,A,G,j){const I=y.clone().add(new at(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(y.x<22?(G===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const _=y.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),h(y,_,j,j*.83),h(_,I,j*.83,j*.64)}else h(y,I,j,j*.64);if(G)for(let _=0;_<3;_++)l(I,P+_*2.1+n(),A*.66,G-1,j*.56);else{const _=y.x<22?.315:.263;for(let E=0;E<4;E++)g(y.clone().lerp(I,.25*(E+1)),_,9)}}const c=new at(31.47,.82,-3.05),d=t(o.pot);for(let y=0;y<20;y++){const P=(A,G,j)=>[c.x+Math.cos(A*Math.PI/10)*G,j,c.z+Math.sin(A*Math.PI/10)*G];d.quad(P(y,.18,.82),P(y,.265,1.24),P(y+1,.265,1.24),P(y+1,.18,.82)),d.quad(P(y,.27,1.19),P(y,.27,1.26),P(y+1,.27,1.26),P(y+1,.27,1.19)),t(o.soil).quad(P(y,0,1.24),P(y+1,.27,1.24),P(y+1,.27,1.24),P(y,.27,1.24))}const p=new at(31.31,2.14,-2.91);h(c,p,.042);for(let y=0;y<8;y++)l(p,y*2.4,.23+.03*y,1,.018);v(new at(31.47,1.21,-3.05),.32,.21,14);const i=new at(17.34,.87,-1.31),u=new at(17.04,2.73,-1.03),b=new at(17.37,1.63,-1.26),x=[[i,.135],[i.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(u,.22),.099],[u,.078]];for(let y=0;y<12;y++){let P=function(A,G){const[j,I]=x[A],_=G*Math.PI/6;return f(j.clone().add(new at(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<x.length;A++)s.quad(P(A-1,y),P(A,y),P(A,y+1),P(A-1,y+1));s.quad(f(u),P(4,y+1),P(4,y+1),P(4,y))}for(const y of[-1,1]){const P=b.clone().lerp(u,y<0?.39:.68),A=P.clone().add(new at(y*.24,.32,.055)),G=A.clone().add(new at(y*.46,.43,.19));h(P,A,.069,.054),h(A,G,.057,.039),l(G,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)l(u,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)l(u,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const P=new at(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));h(P,A,.094,.063);for(let G=0;G<9;G++){const j=.5+y*.82+G*Math.PI+.24*n(),I=A.clone().add(new at(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));h(A,I,.03,.015);const _=.29+n()*.73,E=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=I,F=I.clone().add(new at(q*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const $=V/9,N=T*Math.pow(Math.sin(Math.PI*$),.56),H=.24*Math.sin($*Math.PI),J=I.clone().add(new at(R*_*$,E*$+H,q*_*$)),dt=J.clone().add(new at(q*N*W,-N*(.35+.27*Math.sin($*11+y)),-R*N*W)),mt=(V-1)/9;if(V===1||V===9||(G+3*y+V*2+W)%13!==0)r.quadUV(f(C),f(J),f(dt),f(F),[.5,mt],[.5,$],[.5+.5*W,$],[.5+.5*W,mt]);else{const Dt=F.clone().lerp(dt,.8);r.quadUV(f(C),f(J),f(Dt),f(F),[.5,mt],[.5,$],[.5+.5*W,$],[.5+.5*W,mt])}C=J,F=dt}}}}const S=Yt(2706);function k(y){let P=y;const A=3+Math.floor(S()*5);for(let G=0;G<A;G++){const j=P.clone().add(new at(S()*.13-.065,-.108,-.027));h(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;m(j,I*2.4+G,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(y,P,A,G,j=1){const I=(E,T,R,q=0)=>g(E,T,R,q,j),_=y.clone().lerp(P,.68);y.x>33&&_.set(34.25,2.98,-1.68),_.x-=.16,h(y,_,.032),h(_,P,.024);for(let E=0;E<6;E++){const T=.28+.12*E,R=y.clone().lerp(_,T),q=E%2?1:-1,W=R.clone().add(new at((.09+n()*.21)*q,.21+n()*.19,(y.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=R.clone().lerp(W,C/4),V=F.clone().add(new at(q*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*j));h(F,V,.005,.002),I(V,.165,6),G&&E>2&&n()<.42&&I(V,.065,6,G)}h(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const E of[-1,1]){let T=P;for(let R=1;R<=12;R++){const q=P.clone().addScaledVector(A,R*E/12);q.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+y.x)-.095*n(),h(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&R%2===0&&k(q);for(let W=0;W<6;W++){const C=q.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));h(q,C,.004),I(C,.194,8),I(q.clone().lerp(C,.49),.154,5),G&&n()<.71&&I(C,.099,9,G)}T=q}}}for(const[y,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new at(y,L0(y),P),new at(y,L0(y)+2.06,P-.04),new at(y===16.63?1.34:y===22?1.02:1.81,0,0),A);z(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),z(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),z(new at(33.73,L0(33.73)+.17,fr(33.73)),new at(34.33,3.38,-.89),new at(0,0,.96),1,.52),z(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),z(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let y=0;y<15;y++){const P=32.2+y*.108,A=new at(P,L0(P)+.185,fr(P));for(let G=0;G<13;G++)m(A,G*2.4,.18+n()*.21,.08+n()*.36,.019,0,n,(A.z-X1)/.4)}for(let y=16.58;y<20.63;y+=.3){const P=new at(y,L0(16.3)+.295,-1.13);for(let A=0;A<9;A++)m(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const P=new at(y,.65,4.1);h(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)v(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const w=new at(17.86,3.17,3.82);h(new at(18,.65,3.82),w,.103,.082);for(let y=0;y<14;y++){const P=y*2.4,A=Math.cos(P),G=Math.sin(P);let j=w;for(let I=1;I<=17;I++){const _=I/17,E=w.clone().add(new at(A*_*1.43,2.37*_-(1.1+y*.128)*_*_,G*_*1.43));h(j,E,.013*(1-_*.8));for(const T of[-1,1])m(E,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=E}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new at(y,L0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)v(new at(y,L0(y)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const zf=`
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
`,[Sf,br]=s1,Pf=`
  vec2 offsetMP=wp.xz-vec2(${fe(qn.ox)},${fe(qn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${fe(qn.ax)},${fe(qn.az)})),
               dot(offsetMP,vec2(${fe(qn.cx)},${fe(qn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${fe(Ja.paving.along[0])} && mp.x<${fe(s1[0].a)} &&
       mp.y>=${fe(Ja.paving.across[0])} && mp.y<=${fe(Ja.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${s1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${fe(t)} && mp.x<${fe(o)}) bounds=mix(vec2(${fe(e)},${fe(r)}),vec2(${fe(n)},${fe(s)}),(mp.x-${fe(t)})/${fe(o-t)});`).join("")}
    bool apron=mp.x>=${fe(ei.along[0])} && mp.x<${fe(ei.along[1])} && mp.y<${fe(ei.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${fe(Ri.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${fe(br.a)} && mp.x<${fe(br.b)})
        right=mix(${fe(Sf.s)},right,smoothstep(${fe(br.a)},${fe(br.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${fe(Ri.columns)}*pitch/(right-bounds.x),mp.x-${fe(s1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function ii(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${fe(+(e-s).toFixed(4))} * westRamp(${fe(a)},${fe(n)},p.y))`},fe(t[0][0]))}const B1=Q1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Th=Hr.surfaces.find(t=>t.id==="north-pool-lawn-path"),Af=Th.lines[0].slice(7,17),li=B1.slice(1).map(([t,o],e)=>{const n=t-B1[e][0],r=o-B1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),If=B1.map(([t,o],e)=>{const[n,r]=li[Math.max(0,e-1)],[s,a]=li[Math.min(e,li.length-1)],f=Th.width/(1+n*s+r*a);return[t+f*(n+s),o+f*(r+a)]}),_f=new ds(Me.ox,Me.oz,Me.ax,Me.az),jh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function u2(t=new ge(1,1,1),o="stucco"){return Ue({key:o,uniforms:{uTint:{value:t},uWalkF:{value:_f}},surface:jh+`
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
}`})}const qh=`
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
`;function Gf(){const{risers:t,stepAcross:o}=ro.level;return Ue({key:"painted",surface:jh+qh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${fe(g0.ax)},${fe(g0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${fe(g0.ox)},${fe(g0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${fe(Yo[0])} : (course < 1.5 ? ${fe(Yo[1])} : ${fe(Yo[2])});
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

  vec2 axis = vec2(${fe(Me.ax)},${fe(Me.az)});
  vec2 rel = wp.xz - vec2(${fe(Me.ox)},${fe(Me.oz)});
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
}`})}const Dh=`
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
`;function Ef(t){const o=co.hatches.find(s=>s.id==="np-east-deck-hatch"),n=yn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(fe).join(",")})`).join(","),r=Ne.degToRad(o.turn);return Ue({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Ph()}},surface:Dh+ch+Ac+`
uniform vec4 uLaneA[${ao.segments}]; uniform vec4 uLaneB[${ao.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ao.rectangles}]; uniform vec4 uRectB[${ao.rectangles}]; uniform vec4 uRectC[${ao.rectangles}];
uniform vec4 uMatA[${ao.mats}];
${Sh}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${fe(Me.ox)},${fe(Me.oz)})) < 0.01;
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
    float wallX = ${ii(B1)};
    float pathX = ${ii(Af)};
    float vergeX = ${ii(If)};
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
    kind=eva.x<${fe(j0.ramp.end)} && eva.y>=${fe(j0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${fe(j0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${fe(as.miguelInset)};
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
    float pitch = upperEva ? ${fe(j0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${fe(as.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${fe(as.aggregate)} : 0.115;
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
  ${zf}
  ${Pf}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Tf(t="terracotta"){const o=U0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(fe).join(",")})`);return Ue({key:t,surface:Dh+`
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
}`})}function jf(){return Ue({key:"rubber",surface:`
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
      local.y>=${fe(ro.level.rampAcross[0])}-.001 && local.y<=${fe(h0)}+.001) {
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
}`})}function qf(){return Ue({key:"roof",surface:`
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
}`})}function yr(t=new ge(.28,.14,.07),o="timber"){return Ue({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
}`})}function Oi(t,o){return Ue({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function Df(){return Ue({key:"glass",physical:!0,surface:`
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
}`})}function Wf(){const t=Ue({key:"awning",surface:`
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
}`});return t.side=jo,t}function hi(t="leaves",o=.55){const e=Ue({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function lc(t=new ge(.2,.15,.11),o="bark"){return Ue({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function Lf(){return Ue({key:"pot",surface:`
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
}`})}function hc(t=null,o=new ge(.78,.78,.74),e="ceramic"){return Ue({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Rf(){return Ue({key:"coping",surface:`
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
}`})}function Cf(){return Ue({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Nf(){return Ue({key:"foliagecore",surface:`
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
}`})}function Ff(){return Ue({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Vf({id:t,centre:o,depths:e,steps:n}){function r(f,h,m){const[g,v,l]=yn.ladders[f],c=(d,p)=>`vec2(${d.toFixed(5)},${p.toFixed(5)})`;return{centre:c(l[0]+h,l[1]+m),halfSpan:c((v[0]-g[0])/2,(v[1]-g[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ue({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ds(...o,...e)},uFlight:{value:n?new ds(...n.start,...n.forward):new ds},uBend:{value:new at(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function Bf(){return Ue({key:"pooltile",physical:!0,surface:`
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
}`})}function m2(t=6){return Ue({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function $f(){const t=Ue({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ea(t,o){return Ue({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Uf(){return Ue({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${fe(Me.ox)},${fe(Me.oz)});
  vec2 axis = vec2(${fe(Me.ax)},${fe(Me.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${fe(i1.find(t=>t.side>0).bays[1])}
                          : ${fe(i1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${fe(h0+.515)});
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
}`})}function Of(){return Ue({key:"soilmound",surface:`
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
}`})}function Hf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),l1(o(n),Array.from({length:25},(g,v)=>{const l=-5.22+v*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let g=0;g<12;g++){const v=-5.074+g*.079;e(s,11.51,11.55,v,v+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const g of[-5.66,-3.39]){e(n,11.65,11.78,g-.63,g+.63,4,5.92),e(s,11.63,11.66,g-.5,g+.5,4.1,5.72);for(let v=0;v<24;v++)e(s,11.592,11.633,g-.48,g+.48,4.11+v*.066,4.161+v*.066);e(n,11.55,11.79,g-.66,g+.66,5.73,5.85)}function a(g,v,l,c,d,p,i){const u=g-l/2,b=g+l/2,x=(z,w,y,P,A,G,j)=>e(z,w,y,v+(p>0?P:-A),v+(p>0?A:-P),c+G,c+j),S=i==="gate";S||x(t.glass,u,b,0,.035,0,d);for(const z of[u-.06,b])x(n,z,z+.06,-.012,S?.11:.122,-.04,d+.065);if(x(n,u-.09,b+.09,0,.11,d,d+.085),x(t.terracotta,u-.08,b+.08,0,.14,-.04,0),i==="grille"){for(let z=u;z<=b;z+=.106)x(r,z,z+.016,.118,.134,0,d);for(const z of[0,.19,d*.53,d-.18,d-.025])x(r,u,b,.104,.126,z,z+.024);for(const z of[u,b-.032])x(r,z,z+.032,.035,.14,0,d);x(s,g-.024,g+.024,.034,.06,0,d);return}const k=Math.ceil(l/.088);for(let z=0;z<k;z++){const w=u+z*l/k;x(z%5===1?t.timberBench:s,w,w+l/k-.003,.034,.063,.01,d)}for(const z of[u,g-.024,b-.048])x(s,z,z+.048,.06,.081,0,d);if(S){for(const z of[.01,d-.13])x(s,u,b,.064,.085,z,z+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let z=.07;z<d-.06;z+=.06)x(s,u+.04,b-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[g,v,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(g,v,l,1.58,1.55,1,"grille");for(const[g,v,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(g,v,l,4.19,1.56,1,"shutter");for(const[g,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(g,v,1.38,4.05,1.63,-1,"shutter");for(const[g,v,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,g,v,l-.22,l+.108,6.18,6.36),e(n,g,v,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const g of[11.87,12.91])e(s,g,g+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const g of[29.55,31.97]){const v=g<31;e(n,v?g-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,v?g:32,v?29.68:g+.17,-1.86,-1.67,1.15,3.2),e(n,g-.03,g+.2,-1.9,-1.64,1.57,1.606)}l1(o(n),Array.from({length:43},(g,v)=>{const l=Math.cos(Math.PI*(1-v/42)),c=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,d,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const g of[27.19,27.94])e(n,g,g+.06,.875,1.035,.42,.998);for(const[g,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,g,v,.947,1.08,.41,.91),e(n,g,v,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const g of[31.86,32.056])for(const v of[-1.44,-1.226])e(r,g,g+.02,v,v+.02,2.58,2.89);const f=Oi(new ge(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const h=kf();h.name="cast-lid";const m=o(h);for(let g=0;g<48;g++){let v=function(d,p){const i=29.99+Math.cos(d)*.192;return[i,L0(i)+p,-.63+Math.sin(d)*.192]};const l=g*Math.PI/24,c=(g+1)*Math.PI/24;for(const d of[1,-1]){const p=d>0?.004:-.01,i=[0,d,0],u=m.vertex([29.99,L0(29.99)+p,-.63],i,0,0),b=x=>m.vertex(v(x,p),i,.192*Math.cos(x),.192*Math.sin(x));m.tri(u,b(d>0?c:l),b(d>0?l:c))}m.quad(v(l,-.01),v(l,.004),v(c,.004),v(c,-.01))}for(const[g,v,l]of[[0,9.79,-1.06],[0,c1,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=g;c<v;c+=.54){const d=Math.min(v,c+.54);e(n,c,d,l-.06,l+.06,.21,L0(c)+.114),e(n,c,d,l-.049,l+.049,L0(c)+.112,L0(c)+.124)}for(const g of[.45,26.08]){const v=L0(g);for(let l=0;l<57;l++)e(f,g-.055,g+.055,-1+l*.035,-.982+l*.035,v-.004,v+.007);for(const l of[g-.066,g+.055])e(f,l,l+.011,-1,1,v-.008,v+.008)}for(const[g,v,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=L0(g)+(g<4?.075:.007);e(f,g-l/2,g+l/2,v-l*.42,v+l*.42,c-.03,c),e(f,g-l*.46,g+l*.46,v-l*.38,v+l*.38,c,c+.004);for(let d=-5;d<=5;d++){const p=g+d*l*.075;e(f,p-.004,p+.004,v-l*.34,v+l*.34,c+.004,c+.006)}}for(const[g,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=L0(g),c=g===1.8?2.83:.61;if(e(t.ironGreen,g-.065,g+.065,v-.065,v+.065,l,l+c),e(t.lanternPane,g-.11,g+.11,v-.11,v+.11,l+c-.16,l+c+.042),e(r,g-.133,g+.133,v-.133,v+.133,l+c+.04,l+c+.086),c>1){for(let d=0;d<9;d++){const p=.18-.017*d;e(r,g-p,g+p,v-p,v+p,l+c+.086+d*.02,l+c+.106+d*.02)}e(t.steel,g-.16,g+.16,v-.02,v+.086,l+2.28,l+2.39)}}}const Wh=()=>Ue({key:"eva-pressed-clay",surface:T3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${fe(j0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${fe(j0.face.porch)};
  bool tread=face==${fe(j0.face.tread)};
  float approach=smoothstep(${fe(j0.blendStart)},${fe(j0.end)},uv.x);
  float pitch=(porch||tread)?${fe(j0.porch.pitch)}:${fe(j0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${fe(j0.porch.halfJoint)}:mix(${fe(j0.clay.halfJoint)},${fe(j0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${fe(j0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Lh=()=>Ue({key:"eva-lime",surface:`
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
}`}),kl=()=>Ue({key:"eva-earth",surface:`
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
}`});function Yf(t,o=1,e=!0){const n=new So;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=Wh(),s=Lh(),a=kl(),f=new Map;function h(w){return f.has(w)||f.set(w,new Fe),f.get(w)}function m(w,y,P,A,G,j,I){h(w).box(y,j,A,P,I,G)}function g(w,y,P,A,G,j=0,I=!1){const _=[y,...P1.filter(T=>T>y&&T<P),P];function E(T,R){return[T,L0(T)+j,R+(I?ts(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],q=_[T];h(w).quadUV(E(R,A),E(R,G),E(q,G),E(q,A),[R,A],[R,G],[q,G],[q,A])}}let v=0;for(const w of j0.drains)g(r,v,w-j0.drainHalfWidth,-1,1),g(t.ironBlack,w-j0.drainHalfWidth,w+j0.drainHalfWidth,-1,1),v=w+j0.drainHalfWidth;g(r,v,po,-1,1,0,!0);const l=w=>{const[y,P]=ve(bo,...pt(xs,j0.ramp.end,-w));return[y,.5,P]};h(r).quadUV([po,L0(po),ts(po)-1],[po,L0(po),ts(po)+1],l(1.05),l(-1.05),[po,-1],[po,1],[po+j0.gate-j0.ramp.end,1.05],[po+j0.gate-j0.ramp.end,-1.05]),g(t.lawn,0,9.9,-6,-1,.07);for(const[w,y,P]of[[0,c1,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])g(a,w,y,1,P,.06);for(const[w,y,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){g(r,w,y,1,P);for(const A of[w-.11,y])m(s,A,A+.11,1.1,P,.25,L0(A)+.115)}g(r,20.78,23.61,-1.5,-1),g(r,11.45,16.3,-1.82,-1),g(r,9.9,11.45,-5.15,-1),m(s,9.79,9.9,-6,-1,.26,L0(9.9)+.12),g(a,9.9,11.45,-6,-5.15,.06),m(s,9.9,11.45,-5.25,-5.15,.26,.918),g(r,24.24,29.5,1,1.24),m(s,24.32,28.55,1.21,3.24,.3,.67);function c(w,y,P,A,G=2){m(s,w,y,P,A,0,L0((w+y)/2)+G)}c(2.9,3.12,3.6,10.1);for(const w of[6.5,10.84,15.19])c(w,w+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),m(t.timber,6.025,6.975,3.58,3.67,.73,2.69),m(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),m(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),m(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),m(s,11.92,12.94,-3.52,-1.8,2.91,6.45),m(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),m(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[w,y]of[[16.3,20.78],[23.61,29.54]]){m(t.painted,w,y,-1.5,-1,0,L0(w)+.29);const A=L0(w)+.29;m(a,w+.066,y-.066,-1.5+.01,-1.078,A,A+.022),m(s,w,y,-1.078,-.992,A,A+.067);for(const G of[w,y-.066])m(s,G,G+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),m(s,29.68,32,-3.51,-1.8,3.13,6.31);function d(w,y,P,A,G,j,I=j0.face.tread){const _=h(t.terracotta),E=[[w,j,P],[w,j,A],[y,j,A],[y,j,P]],T=E.map(([q,,W])=>[q,G,W]);_.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;_.quad(T[q],T[W],E[W],E[q])}const R=h(r);R.seed=I,R.quadUV([w,j,P],[w,j,A],[y,j,A],[y,j,P],[w,P],[w,A],[y,A],[y,P]),R.seed=j0.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,j0.face.porch),m(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),m(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const p=(w,y)=>[w,L0(w)+y,ts(w)-1],i=(w,y)=>[[30.82,y,-1.8],p(30.82,w),p(32,w),[32,y,-1.8]];Fo(h(t.painted),i(0,.805),0,.32);const u=Mf();u.name="porch-mat",Fo(h(u),i(.015,.82),.015);for(const[w,y,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,L0(j),I],G=j=>ts(j)-1;h(r).quadUV(A(w,P),A(w,G(w)),A(y,G(y)),A(y,P),[w,P-ts(w)],[w,-1],[y,-1],[y,P-ts(y)])}function b(w,y,P,A,G,j){const I=(_,E)=>[_,L0(_)+G,E];Fo(h(j),[I(w,A),I(w,ts(w)-1-P),I(y,ts(y)-1-P),I(y,A)],0,.25)}const x=34.18,S=(w,y)=>[w,L0(w)+.19,y];b(32.08,x-.08,0,-2.27,.17,s),Fo(h(a),[S(32.08,X1),S(32.08,ts(32.08)-1.081),S(x-.08,ts(x-.08)-1.081),S(x-.08,X1)],.02);for(const w of[32,x-.08])b(w,w+.08,0,-2.27,.24,s);const k=(w,y)=>[w,L0(w)+.24,ts(w)-1-y];Fo(h(s),[k(32.08,.081),k(32.08,0),k(x-.08,0),k(x-.08,.081)],.07),b(x,po,0,-1.96,.17,s),c(34.18,po,-2.32,-1.91,2.27);const z=po-32.94;h(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),g(r,29.5,po,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),m(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),l1(h(t.painted),Array.from({length:31},(w,y)=>{const P=24.82+y*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const w of[24.9,26.02])m(s,w,w+.11,.986,1.31,.32,2.69);for(const[w,y]of[[24.24,24.9],[26.13,28.42]])m(s,w,y,1.006,1.262,2.61,2.716);m(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),m(s,28.65,29.84,1.04,3.42,3.01,6.26),m(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),m(t.painted,28.65,29.84,.93,1.96,.45,.71),m(t.painted,28.65,29.84,1.22,1.96,.71,.87),m(s,28.42,28.65,1.04,3.43,.42,6.26),m(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),m(s,32.04,32.94,.46,3.42,2.7,6.26),m(t.terracotta,32.04,32.94,.43,.66,.4,.57),m(s,31.91,32.04,.46,1.02,.31,6.26),m(s,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),Hf(t,h,m),e&&Eh(h,t,o);for(const[w,y]of f){const P=new d0(y.build(),w);P.name=w===r?"W2-clay":w===s?"W2-lime":w===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===w)??(w.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function Xf(t,o){const e=new So;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;Eh(a=>(n.has(a)||n.set(a,new Fe),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,f])=>{const h=new d0(f.build(),a);return h.name="W2-"+(Object.keys(t).find(m=>t[m]===a)??"leaves"),h.castShadow=h.receiveShadow=!0,e.add(h),h});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function di(t,o,e,n,r,s=r*.86){const[a,f]=pt(o,e,n);return{id:t,x:a,z:f,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:Mr,across:kr}=ro.pebbleMat,Rh={id:"B0",lanes:vs,rectangles:Ho,mats:[di("walkway",Me,(Mr[0]+Mr[1])/2,(kr[0]+kr[1])/2,(Mr[1]-Mr[0])/2,(kr[1]-kr[0])/2),di("inner",to,4.85,0,.76),di("miguel",uo,4.9,0,.8)]};function fi(t){return{value:new ds(t.ox,t.oz,t.ax,t.az)}}function Zf(t){const o=G5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:fi(xs),uSouth:fi(vo),uGateway:fi(qe),uDeck:{value:new ds(x0.x0,x0.x1,x0.z0,x0.z1)}}}function da(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Ch(t){return da(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const _n={cervantes:pl(0),west:z0(2,0),eva:tn(0),east:tn(po),south:vn(0,0),alberto:z0(Ha,0)},ua=[{id:"B0",bounds:A1,joins:["cervantes","east","south","alberto"],surface:Rh},{id:"E1",bounds:da([_n.alberto,z0(o1,0)],6),joins:["alberto"]},{id:"W1",bounds:da([_n.west,_n.cervantes,z0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:da([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),_n.west,_n.eva],3),joins:["west","eva"]},{id:"W2",bounds:da([_n.eva,_n.east],4),joins:["eva","east"]},{id:"MP2",bounds:da(s1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[vn(t,e),vn(t,r),vn(o,n),vn(o,s)]),4),joins:["south"]}],G1=Ch(ua.map(t=>t.bounds)),Kf={x0:-245,x1:-75,z0:-35,z1:135},Nh=Ch([Kf,c5,da([[G1.x0,G1.z0],[G1.x1,G1.z1]],12)]),Jf=ua.flatMap(t=>t.surface?[t.surface]:[]);function Qf(t,o,e){const n=[{id:"W1",build:()=>Y5(o,e)},{id:"W2",build:()=>Xf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[f,h]]of Object.entries(_n)){const m=ua.filter(g=>g.joins.includes(a));if(m.length!==2||m.some(({bounds:g})=>f<g.x0||f>g.x1||h<g.z0||h>g.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:f})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const h=ua.find(l=>l.id===a).bounds;let m;function g(){m==null||m.userData.dispose(),m=void 0}function v(l,c,d){const p=Math.hypot(Math.max(0,h.x0-l,l-h.x1),Math.max(0,h.z0-c,c-h.z1));if(!m&&p<=26)m=f(),t.add(m),m.updateWorldMatrix(!0,!0);else if(m&&p>(d?26:32))g();else return!1;return!0}return{update:v,release:g}});return{update(a,f,h=!1){let m=!1;for(const g of s)g.update(a,f,h)&&(m=!0);return m},dispose(){for(const a of s)a.release()}}}function tp(){const t=Nl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;Nl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function ep(t,o,e,n){const r=n??G1,s=n??Nh,a=new at((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const f=a.clone().addScaledVector(o,200);t.position.copy(f),t.updateMatrixWorld();const h=t.shadow.camera;h.position.copy(f),h.lookAt(a),h.updateMatrixWorld(!0);const m=h.matrixWorldInverse.copy(h.matrixWorld).invert(),g=n?[n]:ua.map(P=>P.bounds);let v=1/0,l=-1/0,c=1/0,d=-1/0;const p=new at;for(const P of g)for(const A of[P.x0-3,P.x1+3])for(const G of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])p.set(A,j,G).applyMatrix4(m),v=Math.min(v,p.x),l=Math.max(l,p.x),c=Math.min(c,p.y),d=Math.max(d,p.y);let i=1/0,u=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const G of[n?-4:-1,14])p.set(P,G,A).applyMatrix4(m),i=Math.min(i,-p.z),u=Math.max(u,-p.z);h.left=v,h.right=l,h.bottom=c,h.top=d,h.near=Math.max(.5,i-5),h.far=u+5,h.updateProjectionMatrix();const b=l-v,x=d-c,S=e/Math.max(b,x),k=Math.min(e,Math.max(256,Math.ceil(b*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(x*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const w=h.far-h.near,y=Math.max(b,x)/e;return t.shadow.bias=-.05/w,t.shadow.normalBias=y*2.6,t.shadow.radius=1,m0.uPcss.value.set(w,y,2*Math.tan(.265*Math.PI/180),14),{range:w,texelM:y}}const g2="villacana-pilot-settings-v2";class v2{constructor(o={}){Pe(this,"value");Pe(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(g2)??"{}")}catch{}this.value={...s2,...e,...o},this.value.quality in Rn||(this.value.quality=s2.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(g2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function op(){const{scene:t}=await new Vd().loadAsync(rh("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Nn.x,Nn.soil-.012,Nn.z),t.rotation.y=Nn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof d0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ue({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const jc=Q1.terraces.find(t=>t.id==="north-pool-north-patios"),ar=Q1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=ar.rise,w2=ar.outline,zr=ar.planting,Zn=jc.rise,sp=jc.planting;function Fh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],f=t[(s+1)%t.length],h=Math.hypot(f[0]-a[0],f[1]-a[1]),m=(f[0]-a[0])/h,g=(f[1]-a[1])/h,v=(d,p=0)=>[a[0]+m*d+g*p,a[1]+g*d-m*p],l=o.find(d=>d.edge===s),c=l?[[0,l.at],[l.at+l.width,h]]:[[0,h]];return{kind:r,point:v,dx:m,dz:g,len:h,solid:c,cut:l,rise:e}})}const Vh=Fh(jc),Hs=Fh(ar);function np(t,o){const e=[],{thickness:n,coping:r}=ar.face;for(const{point:s,kind:a,dx:f,dz:h,len:m,cut:g,rise:v}of Hs){const l=(G,j,I,_,E,T,R)=>{const[q,W]=s((j+I)/2,(_+E)/2);G.obox(q,W,f,h,I-j,E-_,T,R)};if(!g){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,m+.04,0,n,-.06,v-.005),a==="face"&&l(t.painted,-.04,m+.04,-r.overhang,n,v-.005,v+r.height);continue}const{stair:c,width:d}=g,p=v/c.risers,i=(c.risers-1)*c.tread;e.push(s(0),s(0,i),s(d,i),s(d));for(const G of[-n,d])l(t.stucco,G,G+n,0,i,-.06,v-.005),l(t.painted,G,G+n,0,i,v-.005,v+r.height);const u=(G,j,I)=>{const[_,E]=s(G,j);return[_,I,E]};for(let G=0;G<c.risers;G++){const j=G*c.tread,I=G*p,_=G===c.risers-1;l(t.terra,0,d,j,_?j+.04:i,I,I+p-(_?.004:0));const E=Math.round(d/(p*.8));o.quadUV(u(0,j-.002,I),u(d,j-.002,I),u(d,j-.002,I+p),u(0,j-.002,I+p),[0,0],[E,0],[E,1],[0,1])}const b=d-.08,x=.12,S=i+.35,k=G=>p+.9+(v-p)*(G-x)/(S-x);for(const G of[x,i/2,S]){const j=p*Math.min(c.risers,1+Math.floor(G/c.tread));l(t.ironB,b-.02,b+.02,G-.02,G+.02,j-.004,k(G)),l(t.ironB,b-.049,b+.049,G-.05,G+.05,j-.003,j+.012),l(t.ironB,b-.031,b+.031,G-.031,G+.031,j+.011,j+.037),l(t.ironB,b-.025,b+.025,G-.025,G+.025,k(G)-.067,k(G)-.036)}const z=t.ironB,w=.0225,y=G=>[u(b-w,G,k(G)-w),u(b+w,G,k(G)-w),u(b+w,G,k(G)+w),u(b-w,G,k(G)+w)],P=y(x-w),A=y(S+w);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let G=0;G<4;G++){const j=(G+1)%4;z.quad(P[G],A[G],A[j],P[j])}}o.horizontal(e,Po),cp(t,Po,o)}function ap(t){const o=new Fe,e=[],{thickness:n,coping:r}=jc.face,s=Zn;for(const{kind:a,point:f,dx:h,dz:m,solid:g,cut:v}of Vh){const l=(x,S,k,z,w,y,P)=>{const[A,G]=f((S+k)/2,(z+w)/2);x.obox(A,G,h,m,k-S,w-z,y,P)};if(e.push(f(0)),a==="house")continue;for(const[x,S]of g){const k=x===0?x-.02:x,z=v&&x===0?S:S+.02;l(t.stucco,k,z,0,n,-.06,s-.005),a==="face"&&l(t.painted,k,z,-r.overhang,n,s-.005,s+r.height)}if(!v)continue;const{at:c,width:d,stair:p}=v,i=c+d,u=p.tread,b=s/p.risers;e.push(f(c),f(c,u),f(i,u),f(i)),l(t.stucco,c,i,0,u,-.06,b-.004),l(t.stucco,c,i,u,u+.04,b-.006,s-.004),o.horizontal([f(c),f(c,u),f(i,u),f(i)],b);for(const x of[0,u]){const S=x===0?b:s;l(t.painted,c,i,x-.004,x+.052,S-.018,S+.006)}for(const x of[c-n,i])l(t.stucco,x,x+n,n-.002,u,-.06,s-.005),l(t.painted,x,x+n,n,u,s-.005,s+r.height)}return o.horizontal(e,s),np(t,o),o}const Bh=[0,.2,.7,.7],$h=[.86,.2,1,.9],Uh=[0,0,.7,.7];function pi(t,o,e){const{at:n,turn:r=0}=co.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,f=Math.cos(a),h=Math.sin(a),[m,g,v,l]=o;return`{
    vec2 q=mat2(${f},${h},${-h},${f})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${m},${g}),vec2(${v/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,d])=>`contact*=footprint(q-vec2(${c},${d}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ui(t,o){const{at:e,turn:n=0}=co.furniture.find(f=>f.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function rp(){return Ue({key:"north-patio-stone",surface:Ac+`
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
    ${ui("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${ui("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${ui("np-patio-dining-a",`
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
    ${pi("nw-terrace-table",Bh,[[0,-.42]])}
    ${pi("nw-terrace-dining",$h,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${pi("nw-terrace-bistro",Uh,[[-.62,0],[.62,0]])}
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
}`})}function cp(t,o,e){const n=t.painted;function r(d){const{at:p,turn:i=0}=co.furniture.find(w=>w.id===d),u=i*Math.PI/180,b=Math.cos(u),x=Math.sin(u);function S(w,y,P,A,G,j){const I=p[0]+b*w+x*y,_=p[1]-x*w+b*y;if(n.obox(I,_,b,-x,P,A,o+G,o+j),G>0){const E=(T,R)=>[I+(T*b*P+R*x*A)/2,o+G,_+(R*b*A-T*x*P)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function k(w,y,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(w+I*(P/2-.048),y+_*(A/2-.048),.041,.041,0,.728);S(w,y+I*(A/2-.048),P-.112,.032,.667,.725),S(w+I*(P/2-.048),y,.032,A-.112,.667,.725)}const G=8,j=(P-.06)/G;for(const I of[-1,1])S(w+I*(P/2-.015),y,.03,A,.725,.755),S(w,y+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<G;I++)S(w+(I-3.5)*j,y,j-.004,A-.06,.726,.754)}function z(w,y,P,A=!1){const G=(j,I,_,E,T,R)=>A?S(w+I*P,y+j,E,_,T,R):S(w+j,y+I*P,_,E,T,R);for(const j of[-1,1])G(j*.205,-.2,.03,.03,0,.42),G(j*.205,.2,.03,.03,0,.865);G(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;G(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const s=r("nw-terrace-table");s.table(...Bh),s.chair(0,-.42,-1);const[a,f]=co.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(a,f,1,0,.43,.43,o,o+.075),n.obox(a,f,1,0,.042,.042,o+.075,o+2.54),n.obox(a,f,1,0,.076,.076,o+2.51,o+2.56);const h=(d,p,i)=>{const u=d*Math.PI/8;return[a+i*Math.cos(u),o+p,f+i*Math.sin(u)]},m=d=>h(d,d%2?1.17:1.08,d%2?.117:.169),g=d=>h(d,2.2,d%2?.054:.08),v=d=>h(d,2.52,.032);for(let d=0;d<16;d++)e.quad(m(d),m(d+1),h(d+1,1.26,.02),h(d,1.26,.02)),e.quad(m(d),g(d),g(d+1),m(d+1)),e.quad(g(d),v(d),v(d+1),g(d+1));const l=r("nw-terrace-dining");l.table(...$h);for(const d of[-1,1])for(const p of[-.25,.25])l.chair(.86+p,.2+d*.75,d);const c=r("nw-terrace-bistro");c.table(...Uh);for(const d of[-1,1])c.chair(.62*d,0,d,!0)}const{grilleStation:Oh,lantern:ip,shoulderStations:Za}=Bd,Hh=-.36,Yh=[{centre:Za[0],shift:Hh},{centre:Za[1],shift:0},{centre:Oh,shift:0}],dc=[1.3,2.2,4.7,5.6,6.5,7.4];function Xh(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(ho.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function lp(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const f=Math.max(n-t,0,t-r),h=Math.max(s-o,0,o-a);return f*f+h*h<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Xh(o<0?-1:1),f=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-f*s,o-r-f*a)<.216}if(o<0)return!1;for(const n of dc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const xa=i0(ho.lane.to,[ho.lane.to[0]-ho.lane.from[0],ho.lane.to[1]-ho.lane.from[1]]),Zh=.0101,Cs=.742,hp=(t,o)=>pt(xa,-t+Zh*o,o);function dp(t,o){if(Math.abs(t-xa.ox)>2.1||Math.abs(o-xa.oz)>2.1)return!1;const[e,n]=ve(xa,t,o),r=-e+Zh*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function fp(t){const o=(e,n,r,s)=>{const a=s.map(([f,h])=>hp(f,n*h));n<0&&a.reverse(),e.horizontal(a,r);for(let f=0;f<a.length;f++){const[h,m]=a[f],[g,v]=a[(f+1)%a.length];e.quad([h,-.012,m],[g,-.012,v],[g,r,v],[h,r,m])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Cs,f=.886,h=f-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,f],[f,f],[f,s],[a,s]]),n?o(t.coir,e,.385,[[h,h],[r,h],[r,2.09],[1.93,2.09],[1.93,s],[h,s]]):o(t.coir,e,.138,[[h,h],[r,h],[r,s],[h,s]])}}function pp(t){const[,o,e]=vs.find(f=>f.id==="cervantes").pts,n=i0(o,[e[0]-o[0],e[1]-o[1]]),r=(f,h,m,g,v,l,c)=>{const[d,p,i,u]=T0(n,h,m,-v,-g),b=([x,S],k)=>[x,k,S];f.quad(b(u,l),b(i,l),b(i,c),b(u,c)),f.quad(b(p,l),b(d,l),b(d,c),b(p,c)),f.horizontal([d,p,i,u],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),bs(t.painted,n,1.85,.91,5.99,-1.9,-1.87),bs(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function up(t){const o=new Fe,e=(s,a,f,h,m,g)=>{const[v,l]=pt(xa,-(s+a)/2,(f+h)/2);o.obox(v,l,xa.ax,xa.az,a-s,h-f,m,g)};o.seed=-1,e(.768,1.205,-Cs,Cs,-.006,.0015),o.seed=0,e(.9,1.06,-Cs,Cs,.0015,.003),o.seed=1,e(.9,.914,-Cs,Cs,.003,.006),e(1.046,1.06,-Cs,Cs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Cs,a-.008),Math.min(Cs,a+.008),.003,.006)}const n=Ue({key:"elena-corner-drain",surface:`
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
}`}),r=new d0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function bs(t,o,e,n,r,s,a){t.horizontal(T0(o,n,r,s,a),e,!1)}function Kh(t){const o=(n,r,s,a,f,h,m)=>{const[g,v]=pt(t,(r+s)/2,(a+f)/2);n.obox(g,v,t.ax,t.az,s-r,f-a,h,m)};return{box:o,cap:(n,r,s,[a,f,h,m],[g,v,l,c])=>{o(n,a,f,h,m,r,s),a<g&&bs(n,t,r,a,g,h,m),v<f&&bs(n,t,r,v,f,h,m),h<l&&bs(n,t,r,g,v,h,l),c<m&&bs(n,t,r,g,v,c,m)}}}function mp(t){const{from:o,to:e}=ho.lane,n=i0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=Kh(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:f,width:h}=ho.gardenWindow,m=-1.5-h/2,g=-1.5+h/2,v=a+f;r(t.timberDark,19.675,19.715,m,g,a,v);for(let w=0;w<24;w++){const y=a+w*f/24;r(t.timberDark,19.713,19.73,m+.025,g-.025,y,y+f/24-.007),w>0&&bs(t.timberDark,n,y,19.715,19.73,m+.025,g-.025)}r(t.painted,19.66,19.84,m-.045,g+.045,a-.075,a-.021),bs(t.painted,n,a-.075,19.68,19.84,m-.045,g+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,m-.053,g+.053],[19.66,19.84,m-.045,g+.045]);for(let w=0;w<=6;w++){const y=m+.02+w*(h-.04)/6;r(t.ironG,19.782,19.802,y-.009,y+.009,a,v)}for(const w of[a+.05,v-.055]){r(t.ironG,19.798,19.822,m,g,w,w+.023);for(const y of[m+.02,g-.02])r(t.ironG,19.672,19.8,y-.012,y+.012,w,w+.023)}const l=pt(n,18.55,1.16),c=pt(n,19.55,.819),d=c[0]-l[0],p=c[1]-l[1],i=Math.hypot(d,p);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,d/i,p/i,i,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const w of[-1,1]){const y=w*(h0+.125),P=(A,G,j,I,_)=>{const[E,T]=pt(Me,(A+G)/2,y);t.painted.obox(E,T,Me.ax,Me.az,G-A,2*j,I,_),bs(t.painted,Me,I,A,G,y-j,y+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:u,offset:b}=ip,x=(w,y,P,A,G,j)=>{r(t.ironB,w,y,P,A,G,j),bs(t.ironB,n,G,w,y,P,A)};x(u-.044,u+.044,1.333,1.373,1.816,2.112);for(const w of[1.86,2.046])x(u-.018,20.076,1.35,1.389,w,w+.032);x(u-.016,u+.016,b-.016,1.35,1.971,2.001),x(u-.021,u+.021,b-.021,b+.021,1.95,2.04);const S=(w,y)=>{const P=w/28,A=P*Math.PI*1.7,G=.128-.105*P+(y<2?.009:-.009),[j,I]=pt(n,u+(y===0||y===3?.011:-.011),1.208+G*Math.cos(A));return[j,1.93-G*Math.sin(A),I]};for(let w=0;w<28;w++)for(let y=0;y<4;y++){const P=(y+1)%4;t.ironB.quad(S(w,y),S(w,P),S(w+1,P),S(w+1,y))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(w,y,P)=>x(u-w,u+w,b-w,b+w,y,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(w,y,P,A,G,j)=>{const I=(_,E,T,R=0)=>{const q=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,F]=pt(n,u+q*E-W*R,b+W*E+q*R);return[C,T,F]};for(let _=0;_<4;_++)if(w.quad(I(_,P,y),I(_+1,P,y),I(_+1,G,A),I(_,G,A)),j)for(const E of[_,_+1]){const T=E===_?j:-j,R=I(E,P+.002,y),q=I(E,P+.002,y,T),W=I(E,G+.002,A,T),C=I(E,G+.002,A);T>0?t.ironB.quad(R,q,W,C):t.ironB.quad(q,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+c[0])/2+.15*n.cx,(l[1]+c[1])/2+.15*n.cz,d/i,p/i,i,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:w,shift:y}of Yh){const[P,A]=pt(n,0,y);gp(t,{...n,ox:P,oz:A},w,y?2.24:2.04)}fp(t),pp(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function gp(t,o,e,n){const{box:r,cap:s}=Kh(o),a=(h,m,g,v,l,c,d)=>r(h,e+m,e+g,v,l,c,d);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),bs(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),bs(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),bs(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const h of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,h,h+.018);for(const m of[-.548,.548])a(t.ironG,m-.01,m+.01,1.615,1.932,h,h+.018)}const f=(h,m,g)=>{const[v,l]=pt(o,e+h,m);return[v,g,l]};for(let h=0;h<11;h++){const m=(h-5)*.109,g=h%2===1,v=(c,d)=>{const p=g?20:1,i=(u,b)=>{const x=Math.PI*(4*u/p+b/2+.25);return f(m+.013*Math.cos(x),1.608+.013*Math.sin(x),c+(d-c)*u/p)};for(let u=0;u<p;u++)for(let b=0;b<4;b++)t.ironG.quad(i(u,b),i(u+1,b),i(u+1,b+1),i(u,b+1))};if(!g){v(.4,2.409);continue}v(.4,1.526),v(1.654,2.409);const l=(c,d,p)=>{const i=Math.PI*c/8;return f(m+(.045+d)*Math.cos(i),p,1.59+(.069+d)*Math.sin(i))};for(let c=0;c<16;c++){for(const d of[1.598,1.618]){const p=d===1.618?c:c+1,i=2*c+1-p;t.ironG.quad(l(p,.008,d),l(i,.008,d),l(i,-.008,d),l(p,-.008,d))}for(const d of[-.008,.008]){const p=d<0?c:c+1,i=2*c+1-p;t.ironG.quad(l(p,d,1.618),l(i,d,1.618),l(i,d,1.598),l(p,d,1.598))}}}}function vp(t,o){const e=new Fe;for(const{centre:s,shift:a}of Yh){const[f,h]=pt(o,0,a),m={...o,ox:f,oz:h},g=(v,l,c,d,p,i)=>{const[u,b]=pt(m,s+v,(c+d)/2);e.obox(u,b,m.ax,m.az,l,d-c,p,i)};e.seed=-1,g(0,.88,1.896,1.95,1.4,2.425);for(const v of[-.22,.22]){e.seed=0;for(const l of[v-.194,v+.194])g(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){g(v,.35,1.852,1.905,l,l+.052);const c=s+v;l>1.404&&bs(e,m,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(v>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),d=(i,u,b)=>{const[x,S]=pt(m,s+v+i*.174,1.852+u);return[x,c+b,S]},p=(i,u,b,x)=>e.quad(d(1,i,u),d(-1,i,u),d(-1,b,x),d(1,b,x));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}}const n=Ue({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Za[0]}) < 1.;
  float u = gate ? station - ${Za[0]} :
    (abs(station - ${Za[1]}) < 1. ? station - ${Za[1]} : station - ${Oh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Hh} : 0.);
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
}`}),r=new d0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function wp(t,o){const{from:e,to:n}=ho.lane,r=i0(e,[n[0]-e[0],n[1]-e[1]]);vp(t,r),up(t);const s=(P,A,G)=>{const[j,I]=pt(r,P,A);return new at(j,G,I)},a=Yt(2461),f=new Fe,h=[],m=[],g=new at(0,1,0),v=(P,A,G,j)=>{const I=A.clone().sub(P).normalize(),_=new at(-r.cx,0,-r.cz).cross(I).normalize(),E=I.clone().cross(_),T=(W,C,F)=>{const V=F*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(V)).addScaledVector(E,C*Math.sin(V)).toArray()},R=P.clone().addScaledVector(I,-G*.55),q=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)f.quad(T(R,G,W),T(R,G,W+1),T(q,j,W+1),T(q,j,W))},l=(P,A)=>{v(P,A,.007,.002);for(let G=0;G<9;G++){const j=P.clone().lerp(A,.2+.1*G),I=G*2.4+a()*.5,_=new at(Math.cos(I),a()-.53,Math.sin(I)).normalize(),E=new Gs().setFromUnitVectors(g,_);E.multiply(new Gs().setFromAxisAngle(g,a()*Math.PI));const T=.061+.047*a();h.push(new H0().compose(j,E,new at(T,T,T))),m.push(new ge(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,G)=>{const j=new Ws(P),I=6*(P.length-1),_=j.getPoints(I),E=new at(-r.cx,0,-r.cz),T=_.map((R,q)=>{const W=j.getTangent(q/I),C=E.clone().cross(W).normalize(),F=W.clone().cross(C),V=Ne.lerp(A,G,q/I)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},($,N)=>{const H=N*Math.PI/5+.016*q,J=V*(1+.09*Math.cos(3*H+.13*q));return R.clone().addScaledVector(C,J*Math.cos(H)).addScaledVector(F,J*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const q=T[R-1],W=T[R];for(let C=0;C<10;C++)f.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return _},d=s(28.33,1.875,1.015),p=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),d,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),i=[c([d,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([p[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([p[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([p[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([p[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of i)for(let A=0;A<7;A++){const G=P[Math.round((P.length-1)*(.13+.14*A))],j=new at((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(G,G.clone().add(j).addScaledVector(new at(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,G=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,G,.15),I=s(A,G,.35+a()*.09);v(j,I,.016,.011);for(let _=0;_<11;_++){const E=_*2.4+a()*.3,T=s(A+.105*Math.cos(E),G+.15*Math.sin(E),.43+a()*.21);l(j.clone().lerp(I,.35+.065*_),T)}}const u=[c([i[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([i[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),i[2][15]],.028,.008),c([i[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new at(-r.cx,0,-r.cz),x=new at(r.ax,0,r.az),S=(P,A,G,j,I)=>{const _=new Gs().setFromUnitVectors(g,A.normalize());_.multiply(new Gs().setFromAxisAngle(g,a()*Math.PI)),h.push(new H0().compose(P,_,new at(G*j,G,G))),m.push(I)};for(const P of[...u,i[0],i[2],i[3],p.slice(15)])for(let A=2;A<P.length;A+=3){const G=P[A],j=a()*.18+.055,I=G.clone().addScaledVector(x,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(g,j);v(G,I,.005,.0018);for(let _=0;_<8;_++){const E=_*2.4+A,T=x.clone().multiplyScalar(Math.cos(E)).addScaledVector(b,.4+.65*Math.sin(E)).addScaledVector(g,a()-.9),R=new ge(.042,.087,.027).lerp(new ge(.145,.182,.044),a()**3);S(G.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,G,j)=>{const I=s(P,1.45,A);for(let _=0;_<212;_++){const E=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*E-.36,q=Math.sqrt(1-R*R),W=x.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(b,q*Math.cos(T)).addScaledVector(g,.85*R),C=I.clone().addScaledVector(W,G*.87),F=I.clone().addScaledVector(W,G*(.96+.12*a())).addScaledVector(g,.015+a()*.032);v(C,F,.003,.0016);const $=j&&a()<.29?new ge(.32,.35,.076):new ge(.059,.126,.038);for(let N=0;N<5;N++){const H=2.4*N+_,J=W.clone().multiplyScalar(.6).addScaledVector(g,.24+a()*.56).addScaledVector(b,.85*Math.cos(H)).addScaledVector(x,.85*Math.sin(H)),dt=$.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));S(C.clone().lerp(F,.32+.17*N),J,.071+a()*.043,1.08,dt)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new mo;z.setAttribute("position",new A0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new A0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const w=new dl(z,o.leaves,h.length);h.forEach((P,A)=>{w.setMatrixAt(A,P),w.setColorAt(A,m[A])});const y=new d0(f.build(),o.bark);y.name="elena-grille-cane",w.name="elena-grille-leaves";for(const P of[y,w])P.castShadow=P.receiveShadow=!0,t.add(P)}const xp=new Set(bn.map(t=>t.id)),bp=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ye=(t,o,e)=>[t,o,e],o0=(t,o,e)=>new at(t,o,e);function yp(){const t=Ue({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Es(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ls(t,o){return Vo(t)>0===o?t:[...t].reverse()}function Mp(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const f=a>0?1:-1;if(o===0)o=f;else if(o!==f)return!1}return o!==0}function Bs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,At(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,f,h,m=f){if(s<=1e-4||a<=1e-4||h<=f)return;const g=-r,v=n,l=s*.5,c=a*.5,d=(k,z)=>[o+n*k+g*z,e+r*k+v*z],p=d(-l,-c),i=d(l,-c),u=d(l,c),b=d(-l,c),x=f-m,S=(k,z)=>t.quad(Ye(k[0],f,k[1]),Ye(z[0],f,z[1]),Ye(z[0],h,z[1]),Ye(k[0],h,k[1]),0,x);S(i,p),S(u,i),S(b,u),S(p,b),t.quad(Ye(p[0],h,p[1]),Ye(b[0],h,b[1]),Ye(u[0],h,u[1]),Ye(i[0],h,i[1])),t.quad(Ye(i[0],f,i[1]),Ye(u[0],f,u[1]),Ye(b[0],f,b[1]),Ye(p[0],f,p[1]))}function P0(t,o,e,n,r,s,a=r,f=s,h=Math.min(r,a),m=t,g=t){const v=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(v,l);if(c<.01||s<=r||f<=a)return;const d=v/c,i=-(l/c)*n*.5,u=d*n*.5,b=[o[0]-i,o[1]-u],x=[o[0]+i,o[1]+u],S=[e[0]-i,e[1]-u],k=[e[0]+i,e[1]+u],z=r-h,w=a-h;m.quadUV(Ye(S[0],a,S[1]),Ye(b[0],r,b[1]),Ye(b[0],s,b[1]),Ye(S[0],f,S[1]),[0,w],[c,z],[c,s-h],[0,f-h]),g.quadUV(Ye(x[0],r,x[1]),Ye(k[0],a,k[1]),Ye(k[0],f,k[1]),Ye(x[0],s,x[1]),[0,z],[c,w],[c,f-h],[0,s-h]),t.quadUV(Ye(b[0],r,b[1]),Ye(x[0],r,x[1]),Ye(x[0],s,x[1]),Ye(b[0],s,b[1]),[0,z],[n,z],[n,s-h],[0,s-h]),t.quadUV(Ye(k[0],a,k[1]),Ye(S[0],a,S[1]),Ye(S[0],f,S[1]),Ye(k[0],f,k[1]),[0,w],[n,w],[n,f-h],[0,f-h]),t.quad(Ye(b[0],s,b[1]),Ye(x[0],s,x[1]),Ye(k[0],f,k[1]),Ye(S[0],f,S[1])),t.quad(Ye(S[0],a,S[1]),Ye(k[0],a,k[1]),Ye(x[0],r,x[1]),Ye(b[0],r,b[1]))}function $0(t,o,e,n,r,s=r,a=.08){const f=e[0]-o[0],h=e[1]-o[1],m=Math.hypot(f,h);if(m<.01)return;const g=f/m,v=h/m,l=-v,c=g,d=.02,p=[o[0]-g*d,o[1]-v*d],i=[e[0]+g*d,e[1]+v*d],u=n*.5,b=n*.34,x=a*.42;l1(t,[[Ye(p[0]-l*u,r,p[1]-c*u),Ye(p[0]-l*u,r+x,p[1]-c*u),Ye(p[0]+l*u,r+x,p[1]+c*u),Ye(p[0]+l*u,r,p[1]+c*u)],[Ye(i[0]-l*u,s,i[1]-c*u),Ye(i[0]-l*u,s+x,i[1]-c*u),Ye(i[0]+l*u,s+x,i[1]+c*u),Ye(i[0]+l*u,s,i[1]+c*u)]]),l1(t,[[Ye(p[0]-l*u,r+x,p[1]-c*u),Ye(p[0]-l*b,r+a,p[1]-c*b),Ye(p[0]+l*b,r+a,p[1]+c*b),Ye(p[0]+l*u,r+x,p[1]+c*u)],[Ye(i[0]-l*u,s+x,i[1]-c*u),Ye(i[0]-l*b,s+a,i[1]-c*b),Ye(i[0]+l*b,s+a,i[1]+c*b),Ye(i[0]+l*u,s+x,i[1]+c*u)]])}function Xo(t,o,e,n,r,s=[],a=n){const f=Es(e),h=Vo(f);if(f.length<3||Math.abs(h)<.1||r<=n)return;const m=h>0?f:[...f].reverse(),g=s.map(Es).filter(c=>c.length>=3&&Math.abs(Vo(c))>.05).map(c=>Vo(c)<0?c:[...c].reverse());o.horizontal(m,r,!0,void 0,g),t.horizontal(m,n,!1,void 0,g);const v=n-a,l=(c,d)=>{const i=Vo(c)>0===d?c:[...c].reverse();for(let u=0;u<i.length;u++){const b=i[u],x=i[(u+1)%i.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(Ye(x[0],n,x[1]),Ye(b[0],n,b[1]),Ye(b[0],r,b[1]),Ye(x[0],r,x[1]),0,v)}};l(m,!0);for(const c of g)l(c,!1)}function kp(t,o,e,n,r=[]){const s=Es(e);if(s.length<3||Math.abs(Vo(s))<.25)return;const a=Ls(s,!0),f=r.map(Es).filter(h=>h.length>=3&&Math.abs(Vo(h))>.1).map(h=>Ls(h,!1));for(let h=0;h<a.length;h++){const m=a[h],g=a[(h+1)%a.length],v=g[0]-m[0],l=g[1]-m[1],c=Math.hypot(v,l);if(c<.1)continue;const d=l/c,p=-v/c,i=(m[0]+g[0])*.5+d*.06,u=(m[1]+g[1])*.5+p*.06;Vt(o,i,u,v/c,l/c,c+.16,.24,n-.06,n+.14)}if(f.length===0&&Mp(a)){const[h,m]=ka(a),g=n+.12,v=n+.72,l=a.map(([d,p])=>[Mt(d,h,.34),Mt(p,m,.34)]),c=a.map(([d,p])=>{const i=d-h,u=p-m,b=Math.hypot(i,u)||1;return[d+i/b*.14,p+u/b*.14]});for(let d=0;d<a.length;d++){const p=(d+1)%a.length;t.quad(Ye(c[p][0],g,c[p][1]),Ye(c[d][0],g,c[d][1]),Ye(l[d][0],v,l[d][1]),Ye(l[p][0],v,l[p][1]))}t.horizontal(l,v,!0)}else Xo(t,t,a,n+.02,n+.24,f)}function x2(t,o,e,n,r,s,a,f,h,m,g,v=!0){const l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.plaster);Vt(l,e+a*.02,n+f*.02,r,s,m,.04,h+.04,h+g-.04),Vt(c,e+a*.032,n+f*.032,r,s,m+.06,.05,h,h+.05),Vt(c,e+a*.032,n+f*.032,r,s,m+.06,.05,h+g-.05,h+g);for(const p of[-.5,0,.5])Vt(c,e+r*(p*m)+a*.035,n+s*(p*m)+f*.035,r,s,.045,.05,h+.04,h+g-.04);if(Vt(d,e+a*.055,n+f*.055,r,s,m+.14,.11,h-.05,h+.01),v){const p=m*.44;for(const i of[-1,1]){const u=i*(m*.5+p*.5+.03);Vt(c,e+r*u+a*.04,n+s*u+f*.04,r,s,p,.04,h+.02,h+g-.02)}}}function ba(t,o,e,n,r,s,a,f,h,m,g,v,l=.035){Vt(e(t),n+f*(l*.5),r+h*(l*.5),s,a,g+.05,l,m-v*.5-.025,m+v*.5+.025),Vt(e(o),n+f*(l+.012),r+h*(l+.012),s,a,g,.024,m-v*.5,m+v*.5)}function Mo(t,o,e,n,r,s,a=r,f=s){const h=e[0]-o[0],m=e[1]-o[1],g=Math.hypot(h,m);if(g<.16)return;const v=s-.08,l=f-.08;if(v<=r+.05||l<=a+.05)return;const c=Math.min(.06,g*.15),d=h/g,p=m/g,i=[o[0]+d*c,o[1]+p*c],u=[e[0]-d*c,e[1]-p*c],b=Math.max(.02,n-.22);P0(t,i,u,b,r,v,a,l)}function b2(t,o){const e=Es(t),n=Math.abs(Vo(e));if(e.length<3||n<1)return null;const r=Ls(e,!0),s=r.length,a=[];for(let h=0;h<s;h++){const m=r[(h-1+s)%s],g=r[h],v=r[(h+1)%s],l=g[0]-m[0],c=g[1]-m[1],d=Math.hypot(l,c),p=v[0]-g[0],i=v[1]-g[1],u=Math.hypot(p,i);if(d<1e-4||u<1e-4)return null;const b=-c/d,x=l/d,S=-i/u,k=p/u,z=b+S,w=x+k,y=Math.hypot(z,w);if(y<.001)a.push([g[0]+b*o,g[1]+x*o]);else{const P=z/y,A=w/y,G=P*b+A*x,j=xo(o/Math.max(.35,G),o*.5,o*2.4);a.push([g[0]+P*j,g[1]+A*j])}}if(Vo(a)<Math.max(.25,n*.2))return null;for(const h of a)if(!B0(h[0],h[1],r))return null;return a}function ya(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=b2(o,r)??b2(o,r*.65);if(a){Xo(t,t,a,e,s);return}const f=Ls(Es(o),!0);for(let h=0;h<f.length;h++){const m=f[h],g=f[(h+1)%f.length],v=g[0]-m[0],l=g[1]-m[1],c=Math.hypot(v,l);if(c<.6)continue;const d=-l/c,p=v/c,i=v/c,u=l/c,b=[m[0]+i*.2+d*r,m[1]+u*.2+p*r],x=[g[0]-i*.2+d*r,g[1]-u*.2+p*r];B0((b[0]+x[0])*.5,(b[1]+x[1])*.5,f)&&P0(t,b,x,.04,e,s)}}function zp(t,o,e,n,r,s,a,f){const h=Math.hypot(n,r)||1,m=n/h,v=r/h,l=-m,c=a*.5,d=f*.5,p=Ye(o-v*c,s-d,e-l*c),i=Ye(o+v*c,s-d,e+l*c),u=Ye(o+v*c,s+d,e+l*c),b=Ye(o-v*c,s+d,e-l*c);t.quadUV(p,i,u,b,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,f,h,m,g=.024,v,l=.025){const c=Math.hypot(s,a)||1,d=s/c,p=a/c,i=p,u=-d;if(v){const b=Math.max(.014,g-.004);Vt(o(v),n+d*(b*.5+.002),r+p*(b*.5+.002),i,u,h+l*2,b,f-m*.5-l,f+m*.5+l)}zp(o(t.sign(e)),n+d*g,r+p*g,d,p,f,h,m)}function Sp(t,o,e,n,r,s,a){const f=Math.hypot(r,s)||1,h=r/f,m=s/f,g=-m,v=h,l=o(t.base.ironBlack),c=o(t.base.timberDark),d=1.65;for(const p of[-.72,.72]){const i=e+g*p,u=n+v*p;Vt(l,i+h*.2,u+m*.2,g,v,.055,.06,a-.06,a+.44),Vt(l,i-h*.22,u-m*.22,g,v,.055,.06,a-.06,a+.44),Vt(l,i-h*.01,u-m*.01,g,v,.05,.48,a+.41,a+.46),Vt(l,i+h*.02,u+m*.02,g,v,.045,.42,a+.61,a+.65),Vt(l,i+h*.2,u+m*.2,g,v,.045,.045,a+.44,a+.63),Zt(l,o0(i-h*.22,a+.42,u-m*.22),o0(i-h*.31,a+.86,u-m*.31),.022,.018,6)}Vt(l,e,n,g,v,d-.16,.04,a+.38,a+.42);for(const p of[.18,.06,-.06,-.18])Vt(c,e+h*p,n+m*p,g,v,d,.085,a+.44,a+.475);for(const[p,i]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(c,e+h*p,n+m*p,g,v,d,.045,a+i-.04,a+i+.04)}function y2(t,o,e,n,r,s,a=1.36,f=1.02,h=1.32){const m=o(t.greyBin),g=o(t.base.ironBlack),v=o(t.base.steel),l=At(e,n),c=-s,d=r,p=.1;for(const b of[-a*.38,a*.38])for(const x of[-f*.36,f*.36]){const S=e+r*b+c*x,k=n+s*b+d*x;Vt(g,S,k,r,s,.18,.08,l-.01,l+p*2)}const i=l+p*1.8,u=l+h-.14;Vt(m,e,n,r,s,a,f,i,u,l),Vt(m,e,n,r,s,a+.08,f+.08,u-.08,u+.02,l);for(const b of[-a*.28,0,a*.28])Vt(m,e+r*b,n+s*b,r,s,.06,f+.05,i+.08,u-.08,l);Vt(g,e,n,r,s,a+.04,f+.04,u+.02,u+.12),Vt(g,e,n,r,s,a-.08,f-.14,u+.12,l+h);for(const b of[-1,1])Vt(v,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,u-.24,u-.16)}function Pp(t,o,e,n,r,s,a,f,h,m,g){const v=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.base.ironGreen),p=m*.5,i=h+g-p,u=10;for(let x=0;x<u;x++){const S=-p+m*x/u,k=-p+m*(x+1)/u,z=(S+k)*.5,w=Math.sqrt(Math.max(0,p*p-z*z)),y=k-S+.004;Vt(l,e+r*z+a*.02,n+s*z+f*.02,r,s,y,.04,h+.03,i+w);const P=p+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Vt(v,e+r*z+a*.04,n+s*z+f*.04,r,s,y+.01,.06,i+w,i+A)}Vt(v,e+a*.06,n+f*.06,r,s,m+.2,.12,h-.07,h+.02);for(const x of[-1,1])Vt(c,e+r*(x*(p+.02))+a*.03,n+s*(x*(p+.02))+f*.03,r,s,.05,.05,h,i);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const S=x*p,k=i+Math.sqrt(Math.max(0,p*p-S*S))-.02;Zt(d,o0(e+r*S+a*b,h+.01,n+s*S+f*b),o0(e+r*S+a*b,k,n+s*S+f*b),.012,.012,6)}for(const x of[h+.35,i])Zt(d,o0(e-r*p+a*b,x,n-s*p+f*b),o0(e+r*p+a*b,x,n+s*p+f*b),.012,.012,6)}function Fa(t,o,e,n,r,s,a,f,h,m,g,v=.22){const l=o(t.plaster),c=o(t.base.glass),d=o(t.base.ironBlack),p=o(t.base.timberDark),i=m*.5,u=Math.min(i,g*v),b=h+g-u,x=10;for(let S=0;S<x;S++){const k=-i+m*S/x,z=-i+m*(S+1)/x,w=(k+z)*.5,y=z-k+.004,P=w/i,A=b+u*Math.sqrt(Math.max(0,1-P*P));Vt(d,e+r*w+a*.018,n+s*w+f*.018,r,s,y,.036,h+.02,A),Vt(c,e+r*w+a*.032,n+s*w+f*.032,r,s,y,.022,h+.05,A-.03);const G=i+.08,j=w/G,I=b+(u+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(l,e+r*w+a*.048,n+s*w+f*.048,r,s,y+.012,.08,A,I)}for(const S of[-1,1])Vt(l,e+r*(S*(i+.045))+a*.042,n+s*(S*(i+.045))+f*.042,r,s,.09,.075,h,b+.02),Vt(p,e+r*(S*(i-.02))+a*.038,n+s*(S*(i-.02))+f*.038,r,s,.036,.035,h+.03,b);Vt(p,e+a*.04,n+f*.04,r,s,.036,.035,h+.03,h+g-.04),Vt(l,e+a*.06,n+f*.06,r,s,m+.2,.12,h-.055,h+.015),Vt(d,e+a*.04,n+f*.04,r,s,m+.14,.04,h-.075,h-.055)}function Ap(t,o){const e=lh(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,f=e.wall*.5,h=e.o[0]-f,m=e.o[1]+f,g=(h+m)*.5,v=(l,c,d,p,i)=>{const u=z0(l[0],l[1]),b=z0(c[0],c[1]),x=At(u[0],u[1]),S=At(b[0],b[1]);P0(d,u,b,p,x-.3,x+i,S-.3,S+i)};v([s,h],[a,h],n,e.wall,e.height),v([s,m],[a,m],n,e.wall,e.height),v([s+f,h-f],[s+f,m+f],n,e.wall,e.height),v([a-f,h-f],[a-f,m+f],n,e.wall,e.height),v([s+f,g],[a-f,g],r,Math.abs(h-m)-e.wall,e.height-.06)}function Ip(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Zo.wall.points,f=gs(Zo.wall.top),h=.26,m=Math.max(1,Math.round(k1/12)),g=(a[0]-s[0])/k1,v=(a[1]-s[1])/k1,l=Array.from({length:m+1},(k,z)=>{const w=z/m,y=Mt(s[0],a[0],w),P=Mt(s[1],a[1],w),A=h*.5;return{u:w*k1,g:At(y,P),left:[y+v*A,P-g*A],right:[y-v*A,P+g*A]}}),c=(k,z,w,y,P,A)=>e.quadUV(Ye(k[0],z-.3,k[1]),Ye(y[0],P-.3,y[1]),Ye(y[0],f,y[1]),Ye(k[0],f,k[1]),[w,-.3],[A,-.3],[A,f-P],[w,f-z]);for(let k=0;k<m;k++){const z=l[k],w=l[k+1];c(w.left,w.g,w.u,z.left,z.g,z.u),c(z.right,z.g,z.u,w.right,w.g,w.u)}const d=l[0],p=l[m];c(d.left,d.g,0,d.right,d.g,h),c(p.right,p.g,0,p.left,p.g,h),$0(e,s,a,h+.08,f,f,.09);const i=Math.min(...l.map(k=>k.g))-.3;Mo(o(t.plaster),s,a,h,i,f);const u=hs.ax,b=hs.az,x=-hs.cx,S=-hs.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,w]=lo(k,h*.5),P=At(z,w)+.16,A=.24;Vt(e,z+x*.01,w+S*.01,u,b,A+.07,.03,P-.035,P+A+.035),Vt(n,z+x*.022,w+S*.022,u,b,A,.024,P,P+A);for(const G of[.33,.67])Vt(r,z+x*.034,w+S*.034,u,b,A-.02,.014,P+A*G-.01,P+A*G+.01)}}function _p(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Zo.gatehouse.ring,[a,f]=ka(s),h=At(a,f),m=Bs(s),g=h+Zo.gatehouse.height;Xo(e,e,s,m-.3,g,[],h),ya(n,s,m-.3,g,.14);const v=Ls(Es(s),!0);for(let l=0;l<v.length;l++){const c=v[l],d=v[(l+1)%v.length],p=d[0]-c[0],i=d[1]-c[1],u=Math.hypot(p,i),b=i/u,x=-p/u;Vt(r,(c[0]+d[0])*.5+b*.05,(c[1]+d[1])*.5+x*.05,p/u,i/u,u+.16,.16,g-.14,g-.03),$0(e,c,d,.3,g,g,.1)}for(const l of ps.windows){const c=s[l.face[0]],d=s[l.face[1]],p=d[0]-c[0],i=d[1]-c[1],u=Math.hypot(p,i),b=p/u,x=i/u;let S=i/u,k=-p/u;const z=Mt(c[0],d[0],l.along),w=Mt(c[1],d[1],l.along);(z-a)*S+(w-f)*k<0&&(S=-S,k=-k),Pp(t,o,z,w,b,x,S,k,h+l.sill,l.width,l.height)}{const l=ps.plaque,c=s[l.face[0]],d=s[l.face[1]],p=d[0]-c[0],i=d[1]-c[1],u=Math.hypot(p,i),b=p/u,x=i/u;let S=i/u,k=-p/u;const z=Mt(c[0],d[0],l.along),w=Mt(c[1],d[1],l.along);(z-a)*S+(w-f)*k<0&&(S=-S,k=-k),ba(t.base.ceramicWhite,t.base.ceramicBlue,o,z,w,b,x,S,k,h+l.y,l.width,l.height)}for(const l of ps.wings){const c=l.from,d=l.to,p=At(c[0],c[1]),i=At(d[0],d[1]);P0(e,c,d,l.thickness,p-.3,p+l.heights[0],i-.3,i+l.heights[1],Math.min(p,i)),$0(e,c,d,l.thickness+.06,p+l.heights[0],i+l.heights[1],.07),Mo(n,c,d,l.thickness,p-.3,p+l.heights[0],i-.3,i+l.heights[1])}{const[l,c]=ps.plinth.at,[d,p]=ps.plinth.face,i=Math.hypot(d,p)||1,u=d/i,b=p/i,x=-b,S=u,k=At(l,c),z=ps.plinth.width,w=ps.plinth.height,y=ps.plinth.depth;Vt(e,l,c,x,S,z,y,k-.3,k+w,k),Vt(n,l,c,x,S,z-.16,y-.16,k-.3,k+w-.06,k),Vt(e,l,c,x,S,z+.08,y+.08,k+w,k+w+.06,k),Un(t,o,"picasso",l+u*(y*.5),c+b*(y*.5),u,b,k+w-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=ps.pillar,[c,d]=[-111.8,-64.1],[p,i]=l.face,u=Math.hypot(p,i)||1,b=p/u,x=i/u,S=-x,k=b,z=At(c,d)+.22,w=.38,y=1.55;Vt(n,c,d,S,k,w,w,z-.5,z+y,z),Vt(n,c,d,S,k,w+.07,w+.07,z+y,z+y+.055,z);const P=c+b*(w*.5),A=d+x*(w*.5);ba(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,b,x,z+y*.68,w*.72,.22,.018),ba(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,b,x,z+y*.48,w*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const I=l[j],_=l[j+1],E=At(I[0],I[1]),T=At(_[0],_[1]),R=E+2.05,q=T+2.05;P0(e,I,_,.26,E-.35,R,T-.35,q,Math.min(E,T)),$0(e,I,_,.32,R,q,.07),Mo(n,I,_,.26,E-.35,R,T-.35,q)}const c=ps.juanGrisMouth,[d,p]=c.plaque.face,i=-p,u=d,[b,x]=c.plaque.at,S=At(b,x);Un(t,o,"juangris",b+d*.13,x+p*.13,d,p,S+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=c.planter.at,w=At(k,z);Vt(e,k,z,i,u,c.planter.width,c.planter.depth,w-.25,w+c.planter.height,w),Vt(o(t.base.soil),k,z,i,u,c.planter.width-.14,c.planter.depth-.14,w+c.planter.height-.04,w+c.planter.height+.02);const[y,P]=c.cctv.at,A=At(y,P),G=o(t.base.steel);Zt(G,o0(y,A-.2,P),o0(y,A+c.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),y+d*.1,P+p*.1,i,u,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),d=[-108.34,-73.47],p=.918,i=-.397,u=-.397,b=-.918,x=-u,S=-b,k=(J,dt)=>[d[0]+p*J+u*dt,d[1]+i*J+b*dt],z=k(4,4.4),w=k(30.5,4.4),y=At(z[0],z[1]),P=At(w[0],w[1]);P0(e,z,w,.26,y-.7,y+1.25,P-.7,P+1.25,Math.min(y,P)),$0(e,z,w,.32,y+1.25,P+1.25,.06),Mo(n,z,w,.26,y-.7,y+1.25,P-.7,P+1.25);const A=k(17.5,11.05),G=At(A[0],A[1]),j=24,I=8.5,_=7.4;Vt(e,A[0],A[1],p,i,j,I,G-1,G+_,G),Vt(n,A[0],A[1],p,i,j-.32,I-.32,G-1,G+_-.1,G);const E=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),q=k(17.5+j*.5,15.3),W=G+_+.42;for(const[J,dt]of[[E,T],[T,q],[q,R],[R,E]])P0(e,J,dt,.3,G+_-.05,W),$0(e,J,dt,.38,W,W,.07);const C=k(25.2,11.4),F=_+1.35;Vt(e,C[0],C[1],p,i,7.2,7.6,G+_-.2,G+F,G),Vt(e,C[0],C[1],p,i,7.46,7.86,G+F,G+F+.08,G);const V=k(22.6,6.8),$=At(V[0],V[1]);Vt(l,V[0]+x*.03,V[1]+S*.03,p,i,2.35,.08,$-.05,$+2.55),Vt(e,V[0]+x*.08,V[1]+S*.08,p,i,2.65,.14,$+2.55,$+2.75),Vt(l,V[0]+x*.03,V[1]+S*.03,p,i,1.85,.08,$+3.45,$+5.75),Vt(c,V[0]+x*.05,V[1]+S*.05,p,i,1.68,.04,$+3.5,$+5.68),Vt(e,V[0]+x*.34,V[1]+S*.34,p,i,2.25,.68,$+3.28,$+3.45);const N=[V[0]-p*1.05+x*.62,V[1]-i*1.05+S*.62],H=[V[0]+p*1.05+x*.62,V[1]+i*1.05+S*.62];Zt(l,o0(N[0],$+4.42,N[1]),o0(H[0],$+4.42,H[1]),.022,.022,6);for(let J=0;J<=6;J++){const dt=J/6,mt=Mt(N[0],H[0],dt),Dt=Mt(N[1],H[1],dt);Zt(l,o0(mt,$+3.45,Dt),o0(mt,$+4.42,Dt),.012,.012,5)}for(const J of[10.5,16.5]){const dt=k(J,6.8);Fa(t,o,dt[0],dt[1],p,i,x,S,G+4.15,1.25,1.35,.16)}}}function Gp(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),f=o(t.base.ironGreen),h=o(t.base.ironBlack),m=o(t.base.steel),g=o(t.base.lifeRing),v=o(t.base.glass),l=o(t.base.painted),c=wo.binYard,d=c.front[0],p=c.front[1],i=c.northEnd[1],u=c.southEnd[1],b=c.roadFace[0],x=c.roadFace[1],S=At((d[0]+p[0])*.5,(d[1]+p[1])*.5),k=S+2.65,z=c.thickness;Xo(s,s,[d,p,i,b,x],S-.3,S+.02,[],S);{const[P,A]=lo(-11,-1.6),[G,j]=lo(-3,-1.6);P0(h,[P,A],[G,j],.12,S-.02,S+.03)}const y=(P,A,G)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*G/j,P[1]+(A[1]-P[1])*G/j]};{const P=Math.hypot(p[0]-d[0],p[1]-d[1]),A=(p[0]-d[0])/P,G=(p[1]-d[1])/P,j=G,I=-A,_=c.doorway.at-c.doorway.width*.5,E=c.doorway.at+c.doorway.width*.5,T=S+c.doorway.height,R=y(d,p,_),q=y(d,p,E);P0(e,d,R,z,S-.3,k,S-.3,k,S,e,r),P0(e,q,p,z,S-.3,k,S-.3,k,S,e,r),P0(e,R,q,z,T,k,T,k,S,e,r),$0(e,d,p,z+.06,k,k,.07),Mo(n,d,R,z,S-.3,k),Mo(n,q,p,z,S-.3,k),Mo(n,R,q,z,T,k);const W=y(d,p,c.doorway.at);Vt(h,W[0],W[1],A,G,c.doorway.width,.08,S-.05,T);for(const F of[-1,1]){const V=F*(c.doorway.width*.25);Vt(a,W[0]+A*V+j*.03,W[1]+G*V+I*.03,A,G,c.doorway.width*.48,.05,S+.02,T-.02),Vt(m,W[0]+A*(F*.08)+j*.065,W[1]+G*(F*.08)+I*.065,A,G,.025,.035,S+.95,S+1.15)}const C=(F,V)=>{const[$,N]=y(d,p,F);return[$+j*(z*.5),N+I*(z*.5),S+V]};{const[F,V,$]=C(5.5,1.93);Un(t,o,"rubbish",F,V,j,I,$,.72,.92,.026,t.base.steel,.018)}{const[F,V,$]=C(7.6,1.69);Un(t,o,"moto-p",F,V,j,I,$,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,V,$]=C(8.9,1.28);Vt(g,F+j*.09,V+I*.09,A,G,.37,.18,$-.38,$+.38),Vt(v,F+j*.185,V+I*.185,A,G,.16,.02,$+.04,$+.24);const[N,H,J]=C(8.95,2.06);Un(t,o,"extintor",N,H,j,I,J,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[V,$]=y(d,p,F),N=At(V,$),H=.76,J=.16,dt=V+j*(z*.5),mt=$+I*(z*.5);Vt(h,dt+j*.009,mt+I*.009,A,G,H,.02,N+.005,N+J),Vt(e,dt+j*.02,mt+I*.02,A,G,H+.16,.032,N+J,N+J+.04);for(const Dt of[-1,1])Vt(e,dt+A*(Dt*(H*.5+.045))+j*.02,mt+G*(Dt*(H*.5+.045))+I*.02,A,G,.09,.032,N-.02,N+J+.04)}{const[F,V,$]=C(3.24,1.97);Vt(l,F+j*.06,V+I*.06,A,G,.3,.12,$-.23,$+.23),Vt(g,F+j*.115,V+I*.115,A,G,.2,.02,$-.15,$+.15)}{const[F,V]=y(d,p,9.1);Vt(e,F+j*(z*.5+.25),V+I*(z*.5+.25),A,G,1,.5,S-.25,S+.45,S),Vt(o(t.base.soil),F+j*(z*.5+.25),V+I*(z*.5+.25),A,G,.86,.36,S+.41,S+.46)}}{const P=Math.min(At(p[0],p[1]),At(i[0],i[1]));P0(e,p,i,z,P-.3,k,P-.3,k,S,e,r),$0(e,p,i,z+.06,k,k,.07),Mo(n,p,i,z,P-.3,k)}{const P=At(d[0],d[1]),A=At(u[0],u[1]);P0(e,d,u,z,P-.3,k,A-.3,k,S,r,e),$0(e,d,u,z+.06,k,k,.07),Mo(n,d,u,z,P-.3,k,A-.3,k)}{const P=b[0]-i[0],A=b[1]-i[1],G=Math.hypot(P,A),j=P/G,I=A/G,_=-I,E=j,T=[i[0]+_*.16,i[1]+E*.16],R=[b[0]+_*.16,b[1]+E*.16];P0(r,T,R,.06,S-.05,Math.min(k,gs(Zo.wall.top)),S-.05,Math.min(k,gs(Zo.wall.top)),S,r,r);const[q,W]=lo(-.75,-.2);ba(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,I,_,E,S+1.45,.7,.68)}{const P=Math.hypot(x[0]-b[0],x[1]-b[1]),A=(x[0]-b[0])/P,G=(x[1]-b[1])/P,j=G,I=-A,_=Math.min(At(b[0],b[1]),At(x[0],x[1])),E=c.streetDoor,T=Math.max(.02,E.at-E.width*.5),R=Math.min(P-.02,E.at+E.width*.5),q=y(b,x,T),W=y(b,x,R),C=_+E.height;T>.05&&(P0(e,b,q,z,_-.3,k,_-.3,k,S,e,r),Mo(n,b,q,z,_-.3,k)),P-R>.05&&(P0(e,W,x,z,_-.3,k,_-.3,k,S,e,r),Mo(n,W,x,z,_-.3,k)),P0(e,q,W,z,C,k,C,k,S,e,r),$0(e,b,x,z+.06,k,k,.07),Mo(n,q,W,z,C,k);const F=y(b,x,E.at);Vt(h,F[0],F[1],A,G,E.width,.08,_-.05,C),Vt(a,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,G,E.width+.1,.06,_+.02,C+.02);for(let H=-3;H<=3;H++){const J=H*(E.width/7);Vt(f,F[0]+A*J+j*(z*.5+.075),F[1]+G*J+I*(z*.5+.075),A,G,.03,.018,_+.04,C)}const V=[b[0]-A*1.65+j*(z*.5+.09),b[1]-G*1.65+I*(z*.5+.09)],$=[x[0]-A*.35+j*(z*.5+.09),x[1]-G*.35+I*(z*.5+.09)];P0(h,V,$,.14,C+.02,C+.14);for(const H of[-.52,.52])Vt(m,F[0]+A*H+j*(z*.5+.08),F[1]+G*H+I*(z*.5+.08),A,G,.09,.08,C-.04,C+.09);const N=y(b,x,1.9);Vt(l,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,G,.14,.08,_+1.15,_+1.38),Vt(h,N[0]+j*(z*.5+.07),N[1]+I*(z*.5+.07),A,G,.16,.14,_+2.38,_+2.52)}{const P=d,A=[-41.6,30.35],G=At(P[0],P[1]),j=At(A[0],A[1]),I=2.05,_=1.55;P0(e,P,A,.24,G-.3,G+I,j-.3,j+_,Math.min(G,j)),$0(e,P,A,.3,G+I,j+_,.07),Mo(n,P,A,.24,G-.3,G+I,j-.3,j+_);const E=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(E,T),q=E/R,W=T/R,C=-W,F=q,V=o(t.base.pot),$=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let H=0;H<5;H++){const J=.14+H*.18,dt=Mt(P[0],A[0],J)+C*.2,mt=Mt(P[1],A[1],J)+F*.2,Tt=At(dt,mt)+1.05+H%2*.26;Vt(V,dt,mt,q,W,.2,.16,Tt-.16,Tt-.04),Vt(V,dt,mt,q,W,.26,.2,Tt-.04,Tt+.06),Vt($,dt,mt,q,W,.21,.15,Tt+.04,Tt+.08),Vt(N,dt+C*.02,mt+F*.02,q,W,.24,.18,Tt+.07,Tt+.24)}}}function Ep(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),f=o(t.base.ironGreen),h=o(t.greyBin),m=o(t.base.steel),g=o(t.base.timberDark),v=o(t.base.timberBench),l=o(t.base.painted),c=wo.recess.points,d=gs(wo.recess.top);for(let p=0;p+1<c.length;p++){const i=c[p],u=c[p+1],b=At(i[0],i[1]),x=At(u[0],u[1]);P0(e,i,u,wo.recess.thickness,b-.3,d,x-.3,d,Math.min(b,x)),$0(e,i,u,wo.recess.thickness+.06,d,d,.07)}{const p=c[0],i=c[1],u=i[0]-p[0],b=i[1]-p[1],x=Math.hypot(u,b),S=u/x,k=b/x,z=k,w=-S,y=[p[0]+S*.65+z*.34,p[1]+k*.65+w*.34],P=[i[0]-S*.75+z*.34,i[1]-k*.75+w*.34],A=At(y[0],y[1])+.12,G=At(P[0],P[1])+.12,j=.44;P0(e,y,P,.42,A-.3,A+j,G-.3,G+j,Math.min(A,G)),$0(e,y,P,.5,A+j,G+j,.07),Mo(n,y,P,.42,A-.3,A+j,G-.3,G+j);for(const I of[.16,.22]){const _=p[0]+S*.155+z*I,E=p[1]+k*.155+w*I;Zt(l,o0(_,A-.1,E),o0(_,d-.04,E),.02,.02,8)}}{const p=wo.buildings[0],i=p.ring,u=gs(p.top),b=Bs(i),[x,S]=ka(i),k=At(x,S)+.12;Xo(n,n,i,b-.3,u,[],k);const z=Ls(Es(i),!0),w=z.map(([J,dt])=>{const mt=J-x,Dt=dt-S,Tt=Math.hypot(mt,Dt)||1;return[J+mt/Tt*.18,dt+Dt/Tt*.18]}),y=z.map(([J,dt])=>[Mt(J,x,.32),Mt(dt,S,.32)]);Xo(r,r,w,u-.06,u+.05);for(let J=0;J<w.length;J++){const dt=(J+1)%w.length;r.quad(Ye(w[dt][0],u+.05,w[dt][1]),Ye(w[J][0],u+.05,w[J][1]),Ye(y[J][0],u+.24,y[J][1]),Ye(y[dt][0],u+.24,y[dt][1]))}r.horizontal(y,u+.24,!0);const P=i[3],A=i[2],G=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(G,j),_=G/I,E=j/I,T=E,R=-_,q=Math.min(At(P[0],P[1]),At(A[0],A[1]))+.12,W=(J,dt,mt,Dt)=>{const Tt=P[0]+_*J,Ct=P[1]+E*J,jt=Math.min(q+mt,u-.16);Vt(a,Tt+T*.02,Ct+R*.02,_,E,dt+.08,.05,q,jt+.04,q),Vt(s,Tt+T*.036,Ct+R*.036,_,E,dt,.04,q+.02,jt,q),Dt&&Vt(a,Tt+T*.058,Ct+R*.058,_,E,.03,.02,q+.02,jt),ba(t.base.ironBlack,t.yellowBin,o,Tt+_*(dt*.26)+T*.055,Ct+E*(dt*.26)+R*.055,_,E,T,R,(q+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=i[0],F=i[1],V=1.15,$=8,N=[.06,.35,.65,.94],H=[];for(const J of N){const dt=[Mt(P[0],A[0],J),Mt(P[1],A[1],J)],mt=[Mt(C[0],F[0],J),Mt(C[1],F[1],J)],Dt=[];for(let Tt=0;Tt<=$;Tt++){const Ct=Tt/$,jt=u+.1+Math.sin(Ct*Math.PI)*V;Dt.push(o0(Mt(dt[0],mt[0],Ct),jt,Mt(dt[1],mt[1],Ct)))}H.push(Dt);for(let Tt=0;Tt<$;Tt++)Zt(f,Dt[Tt],Dt[Tt+1],.018,.018,6)}for(let J=1;J<$;J++)for(let dt=0;dt+1<H.length;dt++)Zt(f,H[dt][J],H[dt+1][J],.01,.01,5)}{const[p,i]=wo.serviceGate.points,u=Math.min(At(p[0],p[1]),At(i[0],i[1]))+.12,b=u+wo.serviceGate.height,x=i[0]-p[0],S=i[1]-p[1],k=Math.hypot(x,S),z=x/k,w=S/k,y=w,P=-z,A=(p[0]+i[0])*.5,G=(p[1]+i[1])*.5;Vt(h,A,G,z,w,k,.08,u-.2,b),Vt(a,A+y*.045,G+P*.045,z,w,.035,.025,u,b),Vt(m,A+y*.045,G+P*.045,z,w,k+.06,.03,b-.05,b+.02)}{const p=wo.buildings[1],i=p.ring,u=gs(p.top),b=Bs(i),[x,S]=ka(i),k=At(x,S)+.12;Xo(n,n,i,b-.3,u,[],k);const z=Ls(Es(i),!0);for(let q=0;q<z.length;q++)$0(n,z[q],z[(q+1)%z.length],.24,u,u,.06);const w=i[3],y=i[2],P=y[0]-w[0],A=y[1]-w[1],G=Math.hypot(P,A),j=P/G,I=A/G,_=I,E=-j,T=(w[0]+y[0])*.5,R=(w[1]+y[1])*.5;Vt(a,T+_*.02,R+E*.02,j,I,.86,.04,k+.4,u-.25),Vt(h,T+_*.036,R+E*.036,j,I,.78,.03,k+.44,u-.29)}{const[p,i]=wo.slattedGate.points,u=At(p[0],p[1]),b=At(i[0],i[1]),x=wo.slattedGate.height,S=i[0]-p[0],k=i[1]-p[1],z=Math.hypot(S,k),w=S/z,y=k/z,P=y,A=-w;P0(g,p,i,.08,u-.3,u+x,b-.3,b+x);const G=4;for(let I=0;I<=G;I++){const _=I/G,E=Mt(p[0],i[0],_),T=Mt(p[1],i[1],_),R=Mt(u,b,_);Vt(a,E,T,w,y,.09,.14,R-.3,R+x+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(x-.2),E=[p[0]+P*.055,p[1]+A*.055],T=[i[0]+P*.055,i[1]+A*.055];P0(v,E,T,.03,u+_,u+_+.09,b+_,b+_+.09)}}}function Tp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),f=o(t.concrete),h=o(t.base.ironBlack),m=o(t.base.ironGreen),g=o(t.base.steel),v=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),d=cl.buildings,p=k=>d.find(z=>z.id===k),i=wo.hotelWing.ring,u=gs(wo.hotelWing.top),b=Bs(i);Xo(e,r,i,b-.35,u,[],b),ya(n,i,b-.35,u,.14);{const k=i[2],z=i[1],w=z[0]-k[0],y=z[1]-k[1],P=Math.hypot(w,y),A=w/P,G=y/P,j=-G,I=A;Vt(s,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,G,P+.2,.24,u-.14,u+.08);{const R=[k[0]+A*6+j*.14,k[1]+G*6+I*.14],q=[k[0]+A*27+j*.14,k[1]+G*27+I*.14],W=At(R[0],R[1]),C=At(q[0],q[1]);P0(a,R,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),$0(f,R,q,.32,W+.72,C+.72,.05)}const _=Hc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,q]=_.points,W=At(R[0],R[1]),C=At(q[0],q[1]);P0(a,R,q,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),$0(f,R,q,.3,W+_.height,C+_.height,.05)}{const R=Hc.ramp.ring,q=Bs(R),W=q+Hc.ramp.rise,C=R[0],F=R[1],V=R[3],$=4;for(let J=0;J<$;J++){const dt=J/$,mt=(J+1)/$,Dt=Mt(q+.16,W,mt),Tt=[Mt(C[0],F[0],dt),Mt(C[1],F[1],dt)],Ct=[Mt(C[0],F[0],mt),Mt(C[1],F[1],mt)],jt=[Mt(V[0],R[2][0],mt),Mt(V[1],R[2][1],mt)],Ot=[Mt(V[0],R[2][0],dt),Mt(V[1],R[2][1],dt)];Fo(f,[Ye(Tt[0],Dt,Tt[1]),Ye(Ot[0],Dt,Ot[1]),Ye(jt[0],Dt,jt[1]),Ye(Ct[0],Dt,Ct[1])],0,q-.25)}const N=o0(C[0],q+.96,C[1]),H=o0(F[0],W+.96,F[1]);Zt(h,N,H,.02,.02,8),Zt(h,o0(C[0],q+.52,C[1]),o0(F[0],W+.52,F[1]),.014,.014,6);for(let J=0;J<=3;J++){const dt=J/3,mt=Mt(C[0],F[0],dt),Dt=Mt(C[1],F[1],dt),Tt=Mt(q,W,dt);Zt(h,o0(mt,Tt-.1,Dt),o0(mt,Tt+.96,Dt),.018,.018,6)}}const E=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=k[0]+A*R,W=k[1]+G*R,C=u-1.06,F=1.65,V=1.1,$=F*.5,N=V*.5;Vt(e,q+j*.032,W+I*.032,A,G,F+.14,.06,C+N,C+N+.055),Vt(e,q+j*.032,W+I*.032,A,G,F+.14,.06,C-N-.055,C-N);for(const dt of[-1,1])Vt(e,q+A*(dt*($+.035))+j*.032,W+G*(dt*($+.035))+I*.032,A,G,.07,.06,C-N,C+N);const H=q+j*.024,J=W+I*.024;c.quadUV(Ye(H-E*$,C-N,J-T*$),Ye(H+E*$,C-N,J+T*$),Ye(H+E*$,C+N,J+T*$),Ye(H-E*$,C+N,J-T*$),[0,0],[F,0],[F,V],[0,V])}{const W=At(-18.6,36.2),C=5.25;Vt(f,-18.6,36.2,A,G,.34,.34,W-.2,W+.18),Zt(m,o0(-18.6,W+.14,36.2),o0(-18.6,W+1.4,36.2),.07,.056,8),Zt(g,o0(-18.6,W+1.38,36.2),o0(-18.6,W+C,36.2),.054,.038,8);const F=o0(-18.6+j*.85,W+C+.24,36.2+I*.85);Zt(g,o0(-18.6,W+C-.06,36.2),F,.024,.018,6),Vt(h,F.x+j*.14,F.z+I*.14,A,G,.22,.36,F.y-.04,F.y+.06),Vt(o(t.base.ceramicWhite),F.x+j*.14,F.z+I*.14,A,G,.16,.26,F.y-.06,F.y-.035)}}const x=p("6465301UF1366N_part2");if(x){const k=x.ring,z=Bs(k),w=gs(3.15);Xo(e,e,k,z-.35,w,[],z),ya(n,k,z-.35,w,.14);const y=Ls(Es(k),!0),[P,A]=ka(y),G=y.map(([_,E])=>{const T=_-P,R=E-A,q=Math.hypot(T,R)||1;return[_+T/q*.34,E+R/q*.34]});Xo(e,f,G,w-.18,w+.06);const j=k[7],I=k[0];Zt(g,o0(j[0],w+.95,j[1]),o0(I[0],w+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const E=_/5,T=Mt(j[0],I[0],E),R=Mt(j[1],I[1],E);Zt(g,o0(T,w,R),o0(T,w+.95,R),.016,.016,6)}if(y.length>=4){const _=y[2],E=y[3],T=E[0]-_[0],R=E[1]-_[1],q=Math.hypot(T,R)||1,W=T/q,C=R/q,F=R/q,V=-T/q;{const $=Mt(_[0],E[0],.35),N=Mt(_[1],E[1],.35),H=At($,N),J=1.56,dt=2.08;Vt(h,$+F*.018,N+V*.018,W,C,J+.08,.036,H-.05,H+dt+.04),Vt(g,$+F*.032,N+V*.032,W,C,J,.032,H+.01,H+dt-.01);const mt=11;for(let Dt=0;Dt<mt;Dt++){const Tt=Mt(-J*.46,J*.46,Dt/(mt-1));Vt(Dt%2===0?o(t.base.painted):g,$+W*Tt+F*.052,N+C*Tt+V*.052,W,C,.045,.016,H+.03,H+dt-.03)}Vt(h,$+F*.058,N+V*.058,W,C,.024,.016,H+.02,H+dt-.02),Vt(h,$+W*.08+F*.068,N+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const $=Mt(_[0],E[0],.78),N=Mt(_[1],E[1],.78),H=At($,N),J=.72,dt=.86,mt=H+.52;Vt(h,$+F*.018,N+V*.018,W,C,J+.05,.034,mt-.025,mt+dt+.025);for(let Dt=0;Dt<9;Dt++){const Tt=Mt(mt+.05,mt+dt-.05,Dt/8);Vt(g,$+F*.038,N+V*.038,W,C,J-.02,.022,Tt-.018,Tt+.018)}}}{const _=hs.ax,E=hs.az;y2(t,o,-10.1,49.2,_,E,1.38,1.04,1.34),y2(t,o,-9.1,50.6,_,E,1.38,1.04,1.34)}}const S=p("6465301UF1366N_part4");if(S){const k=S.ring,z=Bs(k),w=gs(12.8);Xo(e,f,k,z-.4,w,[],z),ya(n,k,z-.4,w,.16);const y=Ls(Es(k),!0);for(let T=0;T<y.length;T++){const R=y[T],q=y[(T+1)%y.length];P0(e,R,q,.32,w-.05,w+.55),$0(s,R,q,.4,w+.55,w+.55,.08)}const P=(T,R,q,W,C,F)=>{const V=R[0]-T[0],$=R[1]-T[1],N=Math.hypot(V,$),H=V/N,J=$/N,dt=[gs(4.1),gs(6.95),gs(9.8)],mt=(N-1.6)/C;for(const Ct of dt){const jt=(T[0]+R[0])*.5+q*(F*.5),Ot=(T[1]+R[1])*.5+W*(F*.5);Vt(e,jt,Ot,H,J,N-.25,F,Ct-.24,Ct),Vt(f,jt,Ot,H,J,N-.4,F-.08,Ct-.27,Ct-.235);const he=Ct+.09,Et=Ct+1.04,ae=T[0]+H*.3+q*(F-.06),xe=T[1]+J*.3+W*(F-.06),ee=R[0]-H*.3+q*(F-.06),Ut=R[1]-J*.3+W*(F-.06);Zt(g,o0(ae,Et,xe),o0(ee,Et,Ut),.024,.024,6),Zt(g,o0(ae,he,xe),o0(ee,he,Ut),.016,.016,6);const Ae=Math.floor((N-.6)/.28);for(let ce=0;ce<=Ae;ce++){const Kt=ce/Ae,_e=Mt(ae,ee,Kt),De=Mt(xe,Ut,Kt),Xe=ce%12===0?.02:.01;Zt(g,o0(_e,Ct,De),o0(_e,Et,De),Xe,Xe,4)}for(let ce=0;ce<=C;ce++){const Kt=.8+ce*mt,_e=T[0]+H*Kt+q*(F*.48),De=T[1]+J*Kt+W*(F*.48);if(Vt(e,_e,De,H,J,.2,F*.94,Ct,Ct+2.68),Vt(n,_e,De,H,J,.05,F*.75,Ct+.06,Ct+2.55),ce<C){const Xe=.8+(ce+.5)*mt,te=T[0]+H*Xe,$t=T[1]+J*Xe,et=mt*.74;Vt(f,te+q*.018,$t+W*.018,H,J,mt-.22,.035,Ct,Ct+2.64),Vt(h,te+q*.032,$t+W*.032,H,J,et+.04,.04,Ct+.01,Ct+2.24),Vt(v,te+q*.056,$t+W*.056,H,J,et-.04,.025,Ct+.04,Ct+2.19),Vt(l,te+q*.072,$t+W*.072,H,J,et+.06,.055,Ct+2.18,Ct+2.25),Vt(l,te+q*.072,$t+W*.072,H,J,et+.06,.055,Ct,Ct+.05);for(const kt of[-.5,-.16,.16,.5])Vt(l,te+H*(kt*et)+q*.074,$t+J*(kt*et)+W*.074,H,J,.052,.055,Ct+.04,Ct+2.2)}}}const Dt=(T[0]+R[0])*.5+q*(F*.52),Tt=(T[1]+R[1])*.5+W*(F*.52);Vt(e,Dt,Tt,H,J,N-.15,F+.12,w-.26,w),Vt(f,Dt,Tt,H,J,N-.3,F,w-.29,w-.255)},A=[-20.86,10.89],G=[11.55,48.76],j=Math.hypot(G[0]-A[0],G[1]-A[1]);P(A,G,-37.87/j,(G[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],E=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/E,-10.66/E,3,1.35)}}function jp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),f=o(t.base.painted),h=o(t.base.timberDark),m=o(t.base.awning);{const[g,v]=xn.tower.centre,l=xn.tower.turn*Math.PI/180,c=Math.cos(l),d=Math.sin(l),p=gs(xn.tower.top),i=At(g,v),u=i-.55,b=2.7*.5,x=2.15*.5,S=(E,T,R)=>[g+E*c-T*d,R,v+E*d+T*c],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([E,T])=>S(E*b,T*b,u)),w=k.map(([E,T])=>S(E*x,T*x,p));for(let E=0;E<4;E++){const T=(E+1)%4;e.quadUV(z[T],z[E],w[E],w[T],[0,u-i],[2.7,u-i],[2.42,p-i],[.28,p-i])}e.quad(w[0],w[3],w[2],w[1]),e.quad(z[0],z[1],z[2],z[3]),Vt(n,g,v,c,d,1.85,1.85,u,p-.12,i),Vt(e,g,v,c,d,2.3,2.3,p-.16,p+.06);const y=p-1.56,P=p-.34,A=((y+P)*.5-u)/(p-u),G=Mt(b,x,A),j=[{nx:d,nz:-c,tx:c,tz:d},{nx:c,nz:d,tx:-d,tz:c},{nx:-d,nz:c,tx:-c,tz:-d},{nx:-c,nz:-d,tx:d,tz:-c}];for(const E of j)for(const T of[-.36,0,.36]){const R=g+E.nx*(G+.012)+E.tx*T,q=v+E.nz*(G+.012)+E.tz*T;Vt(s,R+E.nx*.008,q+E.nz*.008,E.tx,E.tz,.13,.036,y,P);for(const W of[-1,1])Vt(e,R+E.tx*(W*.088)+E.nx*.032,q+E.tz*(W*.088)+E.nz*.032,E.tx,E.tz,.048,.075,y-.04,P+.04);Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,y-.05,y)}const I=p+2.85;Vt(a,g,v,c,d,.24,.24,p+.04,p+.12),Zt(a,o0(g,p+.06,v),o0(g,I,v),.032,.018,8);const _=(E,T,R,q,W)=>{const C=-R,F=T;Zt(a,o0(g-T*q*.4,E,v-R*q*.4),o0(g+T*q*.6,E,v+R*q*.6),.014,.012,6);for(let V=0;V<W;V++){const $=V/(W-1),N=g+T*Mt(-q*.38,q*.56,$),H=v+R*Mt(-q*.38,q*.56,$),J=Mt(.44,.19,$);Zt(a,o0(N-C*J,E,H-F*J),o0(N+C*J,E,H+F*J),.009,.009,5)}};_(p+1.88,c,d,1.35,6),_(p+2.58,-d,c,1.05,5)}{const g=D1.ninetyMiles,v=g.ring,l=gs(g.top),c=Bs(v);Xo(e,e,v,c-.55,l,[],c),ya(n,v,c-.55,l,.14);const d=Ls(Es(v),!0);for(let E=0;E<d.length;E++){const T=d[E],R=d[(E+1)%d.length];$0(e,T,R,.28,l,l,.08)}const p=v[0],i=v[1],u=i[0]-p[0],b=i[1]-p[1],x=Math.hypot(u,b),S=u/x,k=b/x,[z,w]=ka(v);let y=b/x,P=-u/x;((p[0]+i[0])*.5-z)*y+((p[1]+i[1])*.5-w)*P<0&&(y=-y,P=-P);const A=D1.sign,G=p[0]+S*A.along,j=p[1]+k*A.along;Un(t,o,"90miles",G,j,y,P,l-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let E=0;E+1<I.length;E++){const T=I[E],R=I[E+1],q=At(T[0],T[1]),W=At(R[0],R[1]),C=_[E];P0(e,T,R,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),$0(e,T,R,.32,q+C,W+C,.07),Mo(n,T,R,.26,q-.55,q+C,W-.55,W+C);const F=R[0]-T[0],V=R[1]-T[1],$=Math.hypot(F,V),N=F/$,H=V/$,J=H,dt=-N,mt=(T[0]+R[0])*.5,Dt=(T[1]+R[1])*.5,Tt=(q+W)*.5;if(E===0){Vt(s,mt+J*.132,Dt+dt*.132,N,H,1.42,.045,Tt-.08,Tt+2.1);for(const xe of[-1,1])Vt(f,mt+N*(xe*.33)+J*.15,Dt+H*(xe*.33)+dt*.15,N,H,.62,.036,Tt-.02,Tt+2.04);Vt(e,mt+J*.165,Dt+dt*.165,N,H,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ot=[mt-N*Ct+J*.14,Dt-H*Ct+dt*.14],he=[mt+N*Ct+J*.14,Dt+H*Ct+dt*.14],Et=[he[0]+J*jt,he[1]+dt*jt],ae=[Ot[0]+J*jt,Ot[1]+dt*jt];Fo(m,[Ye(Ot[0],Tt+2.38,Ot[1]),Ye(he[0],Tt+2.38,he[1]),Ye(Et[0],Tt+2.04,Et[1]),Ye(ae[0],Tt+2.04,ae[1])],.055),P0(m,ae,Et,.035,Tt+1.88,Tt+2.04),Zt(s,o0(ae[0],Tt+2,ae[1]),o0(Et[0],Tt+2,Et[1]),.018,.018,6);for(const[xe,ee]of[[Ot,ae],[he,Et]])Zt(s,o0(xe[0],Tt+2.06,xe[1]),o0(ee[0],Tt+2,ee[1]),.014,.014,6),Zt(s,o0(xe[0],Tt+1.72,xe[1]),o0(ee[0],Tt+2,ee[1]),.012,.012,6)}else E===1&&(Vt(s,mt+J*.132,Dt+dt*.132,N,H,1.08,.05,Tt-.08,Tt+1.92),Vt(h,mt+J*.15,Dt+dt*.15,N,H,.98,.04,Tt-.02,Tt+1.88))}}{const g=D1.gardenWall,v=g.points;for(let l=0;l+1<v.length;l++){const c=v[l],d=v[l+1],p=At(c[0],c[1]),i=At(d[0],d[1]);P0(e,c,d,g.thickness,p-.45,p+g.height,i-.45,i+g.height,Math.min(p,i)),$0(e,c,d,g.thickness+.06,p+g.height,i+g.height,.07),Mo(n,c,d,g.thickness,p-.45,p+g.height,i-.45,i+g.height)}for(const l of[v[0],v[v.length-1]]){const c=At(l[0],l[1]);Vt(e,l[0],l[1],1,0,.34,.34,c-.45,c+g.height+.12,c),Vt(r,l[0],l[1],1,0,.4,.4,c+g.height+.12,c+g.height+.18)}}}function qp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),f=o(t.base.ironGreen),h=o(t.base.ironBlack),m=o(t.base.painted);{const v=xn.eastTerrace,l=v.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(F/5));for(let $=0;$<V;$++){const N=[Mt(W[0],C[0],$/V),Mt(W[1],C[1],$/V)],H=[Mt(W[0],C[0],($+1)/V),Mt(W[1],C[1],($+1)/V)],J=At(N[0],N[1]),dt=At(H[0],H[1]);P0(e,N,H,v.wallThickness,J-.35,J+v.wallHeight,dt-.35,dt+v.wallHeight,Math.min(J,dt)),$0(r,N,H,v.wallThickness+.08,J+v.wallHeight,dt+v.wallHeight,.07),Mo(n,N,H,v.wallThickness,J-.35,J+v.wallHeight,dt-.35,dt+v.wallHeight)}}const d=Bs(l);Xo(s,s,l,d-.3,d+.14);const p=cl.buildings.find(q=>q.id==="6465801UF1366N_part3"),i=l[3],u=l[4],x=(At(i[0],i[1])+At(u[0],u[1]))*.5+3.6;if(p){const q=Bs(p.ring);Xo(e,e,p.ring,q-.35,x,[],q),ya(n,p.ring,q-.35,x,.14)}const S=u[0]-i[0],k=u[1]-i[1],z=Math.hypot(S,k),w=S/z,y=k/z,P=-y,A=w,G=1.8,j=.2,I=[i[0]-w*.2,i[1]-y*.2],_=[u[0]+w*.2,u[1]+y*.2],E=[_[0]+P*G,_[1]+A*G],T=[I[0]+P*G,I[1]+A*G];Fo(n,[Ye(I[0],x,I[1]),Ye(T[0],x,T[1]),Ye(E[0],x,E[1]),Ye(_[0],x,_[1])],j);const R=x-j;for(let q=.9;q<=z-.5;q+=2.6){const W=[i[0]+w*q-P*.08,i[1]+y*q-A*.08],C=[i[0]+w*q+P*(G-.14),i[1]+y*q+A*(G-.14)];P0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const g=Ns(34.65,-2.78);{const v=Ei.points,l=[v[0],v[1],g],c=Ei.thickness,d=(p,i,u,b,x,S,k)=>{const z=At(p[0],p[1])+.12,w=p[0]+b*(c*.5),y=p[1]+x*(c*.5);Vt(h,w+b*.012,y+x*.012,i,u,S+.08,.03,z-.04,z+k+.04),Vt(e,w+b*.04,y+x*.04,i,u,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Vt(e,w+i*(P*(S*.5+.065))+b*.038,y+u*(P*(S*.5+.065))+x*.038,i,u,.09,.07,z-.04,z+k+.06);const A=w+i*(P*S*.25)+b*.025,G=y+u*(P*S*.25)+x*.025;Vt(m,A,G,i,u,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(h,A+b*.018,G+x*.018,i,u,S*.34,.012,z+j,z+I),Vt(m,A+b*.022,G+x*.022,i,u,S*.3,.014,z+j+.025,z+I-.025)}Vt(h,w+b*.044,y+x*.044,i,u,.018,.012,z,z+k)};for(let p=0;p+1<l.length;p++){const i=l[p],u=l[p+1],b=u[0]-i[0],x=u[1]-i[1],S=Math.hypot(b,x),k=b/S,z=x/S,w=z,y=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const G=[Mt(i[0],u[0],A/P),Mt(i[1],u[1],A/P)],j=[Mt(i[0],u[0],(A+1)/P),Mt(i[1],u[1],(A+1)/P)],I=At((G[0]+j[0])*.5,(G[1]+j[1])*.5),_=p===1&&A===P-1?2.38:p===1?2.22:2.12,E=I+_,T=Math.min(At(G[0],G[1]),At(j[0],j[1]));P0(e,G,j,c,T-.45,E,T-.45,E,T),$0(e,G,j,c+.08,E,E,.08),Mo(n,G,j,c,T-.45,E);const R=At(G[0],G[1]);Vt(e,G[0]+w*.09,G[1]+y*.09,k,z,.38,c+.2,R-.45,E+.1,R),Vt(e,G[0]+w*.09,G[1]+y*.09,k,z,.44,c+.26,E+.1,E+.16)}if(p===l.length-2){const A=At(u[0],u[1]),G=2.46;Vt(e,u[0]+w*.08,u[1]+y*.08,k,z,.46,c+.24,A-.45,A+G,A),Vt(e,u[0]+w*.08,u[1]+y*.08,k,z,.52,c+.3,A+G,A+G+.08,A);const j=[u[0]-w*4.2,u[1]-y*4.2],I=At(j[0],j[1]);P0(e,u,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),$0(e,u,j,.34,A+2.25,I+2.25,.07),Mo(n,u,j,.28,A-.45,A+2.25,I-.45,I+2.25)}p===1&&(d([Mt(i[0],u[0],.72),Mt(i[1],u[1],.72)],k,z,w,y,1.62,1.98),d([Mt(i[0],u[0],.28),Mt(i[1],u[1],.28)],k,z,w,y,1.5,1.88))}}{const v=Ns(35.65,-2.92),l=[g,v,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,d=1.38;for(let p=0;p+1<l.length;p++){const i=l[p],u=l[p+1],b=At(i[0],i[1]),x=At(u[0],u[1]),S=Math.min(b,x);P0(a,i,u,.34,b-.4,b+c,x-.4,x+c,S),$0(s,i,u,.4,b+c,x+c,.06);const k=Math.hypot(u[0]-i[0],u[1]-i[1]),z=b+c+.06+d,w=x+c+.06+d,y=b+c+.14,P=x+c+.14;Zt(f,o0(i[0],z,i[1]),o0(u[0],w,u[1]),.022,.022,6),Zt(f,o0(i[0],y,i[1]),o0(u[0],P,u[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=Mt(i[0],u[0],I),E=Mt(i[1],u[1],I),T=Mt(b+c+.04,x+c+.04,I),R=Mt(z+.04,w+.04,I);Vt(f,_,E,1,0,.055,.055,T,R)}const G=Math.max(2,Math.floor(k/.15));for(let j=1;j<G;j++){const I=j/G,_=Mt(i[0],u[0],I),E=Mt(i[1],u[1],I),T=Mt(y,P,I),R=Mt(z,w,I);Zt(f,o0(_,T,E),o0(_,R,E),.01,.01,4)}}}}function Dp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),f=o(t.greyBin),h=o(t.base.glass),m=o(t.base.timberDark),g=o(t.base.timber),v=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),d=o(t.base.steel),p=o(t.base.lawn),i=cl.buildings;for(const u of i){if(!u.floors||u.floors<=0||!u.ring||u.ring.length<3||xp.has(u.id)||bp.has(u.id))continue;const b=Es(u.ring);if(b.length<3||Math.abs(Vo(b))<1)continue;const[x,S,k,z]=rl(b),[w,y]=ka(b),P=w>=-118&&k>=-118,A=w>=-136&&y<=-25;if(!P&&!A||x>44||z<-85||S>106)continue;const G=Bs(b),j=At(w,y),I=u.floors>=5,_=u.id==="6364501UF1366S_part5",E=u.id==="6365201UF1366N_part2",T=u.id==="6265501UF1366N_part4",R=u.id==="6265501UF1366N_part5",q=I?xo(u.floors,5,11)*3.05:T?3.45:u.floors===1?3.25:6.15,W=j+q,C=_||T||R,F=T||R||_||E||I,V=F?e:n;if(Xo(V,I?a:C?V:r,b,G-.45,W,u.holes??[],G),F&&ya(n,b,G-.45,W,.14),I){const $=Ls(b,!0);for(let N=0;N<$.length;N++){const H=$[N],J=$[(N+1)%$.length];P0(e,H,J,.34,W-.05,W+.7),$0(e,H,J,.4,W+.7,W+.7,.07);const dt=J[0]-H[0],mt=J[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<4.5)continue;const Tt=dt/Dt,Ct=mt/Dt,jt=mt/Dt,Ot=-dt/Dt,he=Math.min(u.floors,10),Et=1.25,ae=Math.max(2,Math.floor((Dt-1.2)/3.8)),xe=(Dt-1.2)/ae;for(let ee=1;ee<he;ee++){const Ut=j+ee*3.05;Vt(e,(H[0]+J[0])*.5+jt*(Et*.5),(H[1]+J[1])*.5+Ot*(Et*.5),Tt,Ct,Dt-.5,Et,Ut-.2,Ut+.04),Vt(a,(H[0]+J[0])*.5+jt*(Et*.5),(H[1]+J[1])*.5+Ot*(Et*.5),Tt,Ct,Dt-.65,Et-.08,Ut-.23,Ut-.195);const Ae=H[0]+Tt*.45+jt*(Et-.06),ce=H[1]+Ct*.45+Ot*(Et-.06),Kt=J[0]-Tt*.45+jt*(Et-.06),_e=J[1]-Ct*.45+Ot*(Et-.06);Zt(d,o0(Ae,Ut+1.04,ce),o0(Kt,Ut+1.04,_e),.022,.022,5),Zt(d,o0(Ae,Ut+.12,ce),o0(Kt,Ut+.12,_e),.015,.015,5);const De=Math.max(4,Math.floor((Dt-.9)/.55));for(let Xe=0;Xe<=De;Xe++){const te=Xe/De,$t=Mt(Ae,Kt,te),et=Mt(ce,_e,te);Zt(d,o0($t,Ut+.04,et),o0($t,Ut+1.04,et),.011,.011,4)}for(let Xe=0;Xe<=ae;Xe++){const te=.6+Xe*xe;if(Vt(e,H[0]+Tt*te+jt*(Et*.48),H[1]+Ct*te+Ot*(Et*.48),Tt,Ct,.18,Et*.92,Ut+.04,Ut+2.86),Xe<ae){const $t=.6+(Xe+.5)*xe,et=H[0]+Tt*$t,kt=H[1]+Ct*$t,ut=xe*.72;Vt(a,et+jt*.016,kt+Ot*.016,Tt,Ct,xe-.2,.032,Ut+.04,Ut+2.8),Vt(l,et+jt*.03,kt+Ot*.03,Tt,Ct,ut,.036,Ut+.06,Ut+2.26),Vt(h,et+jt*.052,kt+Ot*.052,Tt,Ct,ut-.08,.024,Ut+.1,Ut+2.22),Vt(m,et+jt*.066,kt+Ot*.066,Tt,Ct,ut+.04,.045,Ut+2.2,Ut+2.27);for(const It of[-.5,0,.5])Vt(m,et+Tt*(It*ut)+jt*.066,kt+Ct*(It*ut)+Ot*.066,Tt,Ct,.05,.045,Ut+.08,Ut+2.22)}}}}}else{const $=Ls(b,!0);if(C)for(let N=0;N<$.length;N++){const H=$[N],J=$[(N+1)%$.length];P0(e,H,J,.28,W-.05,W+.34),$0(e,H,J,.34,W+.34,W+.34,.07)}else kp(r,s,b,W,u.holes??[]);for(let N=0;N<$.length;N++){if(_&&(N===4||N===8||N===19)||E&&(N===0||N===6)||T||R)continue;const H=$[N],J=$[(N+1)%$.length],dt=J[0]-H[0],mt=J[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<3.6)continue;const Tt=(H[0]+J[0])*.5,Ct=(H[1]+J[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=dt/Dt,Ot=mt/Dt,he=mt/Dt,Et=-dt/Dt,ae=At(Tt,Ct),xe=Math.min(3,Math.max(1,Math.floor((Dt-1.2)/3.4)));for(let ee=0;ee<xe;ee++){const Ut=(ee+.5)/xe,Ae=Mt(H[0],J[0],Ut),ce=Mt(H[1],J[1],Ut),Kt=At(Ae,ce);x2(t,o,Ae,ce,jt,Ot,he,Et,Kt+1.05,1.05,1.2,!0),u.floors>=2&&x2(t,o,Ae,ce,jt,Ot,he,Et,Kt+3.95,1.05,1.2,!0)}Dt>5&&N===0&&ba(t.base.timberDark,t.base.ceramicWhite,o,H[0]+jt*.75,H[1]+Ot*.75,jt,Ot,he,Et,ae+1.55,.24,.18,.025)}if(T){const N=$[0],H=$[1],J=H[0]-N[0],dt=H[1]-N[1],mt=Math.hypot(J,dt)||1,Dt=J/mt,Tt=dt/mt,Ct=dt/mt,jt=-J/mt;{const Ot=Mt(N[0],H[0],.84),he=Mt(N[1],H[1],.84),Et=At(Ot,he),ae=1.02,xe=2.08;Vt(l,Ot+Ct*.02,he+jt*.02,Dt,Tt,ae+.08,.04,Et-.05,Et+xe+.04),Vt(g,Ot+Ct*.036,he+jt*.036,Dt,Tt,ae,.04,Et,Et+xe);for(const ee of[-.46,0,.46])Vt(m,Ot+Dt*(ee*ae)+Ct*.056,he+Tt*(ee*ae)+jt*.056,Dt,Tt,.045,.018,Et+.02,Et+xe-.02);Vt(d,Ot-Dt*.36+Ct*.068,he-Tt*.36+jt*.068,Dt,Tt,.03,.035,Et+.98,Et+1.12),ba(t.base.ironBlack,t.base.ceramicWhite,o,Ot-Dt*.72,he-Tt*.72,Dt,Tt,Ct,jt,Et+1.56,.22,.16,.02),Vt(l,Ot-Dt*.72+Ct*.08,he-Tt*.72+jt*.08,Dt,Tt,.14,.14,Et+1.78,Et+2.04)}{const Ot=Mt(N[0],H[0],.48),he=Mt(N[1],H[1],.48);Fa(t,o,Ot,he,Dt,Tt,Ct,jt,At(Ot,he)+1.02,1.56,1.16,.16);const Et=Mt(N[0],H[0],.16),ae=Mt(N[1],H[1],.16);Fa(t,o,Et,ae,Dt,Tt,Ct,jt,At(Et,ae)+1.04,.9,1.08,.24)}{const Ot=Mt(N[0],H[0],.52)-Ct*1.4,he=Mt(N[1],H[1],.52)-jt*1.4,Et=2.45;Vt(e,Ot,he,Dt,Tt,3.6,3.2,W-.1,W+Et,j),Vt(n,Ot,he,Dt,Tt,3.3,2.9,W-.1,W+Et-.08,j),Vt(e,Ot,he,Dt,Tt,3.74,3.34,W+Et,W+Et+.07,j),Fa(t,o,Ot+Ct*1.6,he+jt*1.6,Dt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if($.length>=8){const Ot=$[7],he=$[0],Et=he[0]-Ot[0],ae=he[1]-Ot[1],xe=Math.hypot(Et,ae)||1,ee=Et/xe,Ut=ae/xe,Ae=ae/xe,ce=-Et/xe,Kt=(Ot[0]+he[0])*.5,_e=(Ot[1]+he[1])*.5;Fa(t,o,Kt,_e,ee,Ut,Ae,ce,At(Kt,_e)+1.05,1.15,1.12,.22)}}if(R)for(let N=0;N<$.length;N++){const H=$[N],J=$[(N+1)%$.length],dt=J[0]-H[0],mt=J[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<3)continue;const Tt=dt/Dt,Ct=mt/Dt,jt=mt/Dt,Ot=-dt/Dt;if(jt<.25&&Ot>-.25)continue;const he=(H[0]+J[0])*.5,Et=(H[1]+J[1])*.5,ae=At(he,Et);Fa(t,o,he,Et,Tt,Ct,jt,Ot,ae+3.85,1.05,1.18,.24)}if(E){const N=va.southGableWall,[H,J]=N.wallStart,[dt,mt]=N.wallEnd,Dt=dt-H,Tt=mt-J,Ct=Math.hypot(Dt,Tt)||1,jt=Dt/Ct,Ot=Tt/Ct,he=Tt/Ct,Et=-Dt/Ct,ae=-he,xe=-Et,ee=o(t.base.painted),Ut=N.window,Ae=Mt(H,dt,Ut.t),ce=Mt(J,mt,Ut.t),Kt=At(Ae,ce),_e=Ut.width*.5,De=Kt+Ut.sillHeight,Xe=Kt+Ut.springHeight,te=Ut.archTopHeight-Ut.springHeight,$t=10;for(let ut=0;ut<$t;ut++){const It=-_e+Ut.width*ut/$t,Nt=-_e+Ut.width*(ut+1)/$t,Lt=(It+Nt)*.5,Ft=Nt-It+.004,ne=Lt/_e,Jt=Xe+te*Math.sqrt(Math.max(0,1-ne*ne));Vt(h,Ae+jt*Lt+he*.015,ce+Ot*Lt+Et*.015,jt,Ot,Ft,.03,De+.01,Jt);const re=_e+.07,oe=Lt/re,pe=Xe+(te+.08)*Math.sqrt(Math.max(0,1-oe*oe));Vt(e,Ae+jt*Lt+he*.025,ce+Ot*Lt+Et*.025,jt,Ot,Ft+.012,.05,Jt,pe)}Vt(e,Ae+he*.045,ce+Et*.045,jt,Ot,Ut.width+.14,.09,De-.05,De+.01);const et=Ut.grilleDepth,kt=Xe+.04;for(let ut=0;ut<Ut.verticalBars;ut++){const It=Mt(-_e,_e,ut/(Ut.verticalBars-1)),Nt=Ae+jt*It+he*et,Lt=ce+Ot*It+Et*et;Zt(l,o0(Nt,De+.01,Lt),o0(Nt,kt,Lt),.01,.01,6)}for(let ut=0;ut<Ut.horizontalBars;ut++){const It=Mt(De+.06,kt-.06,ut/(Ut.horizontalBars-1));Zt(l,o0(Ae-jt*(_e+.015)+he*et,It,ce-Ot*(_e+.015)+Et*et),o0(Ae+jt*(_e+.015)+he*et,It,ce+Ot*(_e+.015)+Et*et),.011,.011,6)}for(const ut of[-1,1])for(const It of[De+.12,kt-.1]){const Nt=Ae+jt*(ut*_e),Lt=ce+Ot*(ut*_e);Zt(l,o0(Nt,It,Lt),o0(Nt+he*et,It,Lt+Et*et),.009,.009,5)}{const ut=Mt(H,dt,.91),It=Mt(J,mt,.91),Nt=At(ut,It),Lt=Nt+.44,Ft=Nt+1.04;Vt(ee,ut+he*.011,It+Et*.011,jt,Ot,.44,.022,Lt-.01,Ft+.01),Vt(l,ut+he*.014,It+Et*.014,jt,Ot,.38,.024,Lt+.025,Ft-.025),Vt(ee,ut+he*.018,It+Et*.018,jt,Ot,.35,.028,Lt+.038,Ft-.038),Vt(d,ut-jt*.12+he*.033,It-Ot*.12+Et*.033,jt,Ot,.03,.01,(Lt+Ft)*.5-.028,(Lt+Ft)*.5+.028)}{const ut=N.downpipe,It=Mt(H,dt,ut.t)+he*ut.offsetFromWall,Nt=Mt(J,mt,ut.t)+Et*ut.offsetFromWall,Lt=At(It,Nt);Zt(ee,o0(It,Lt+ut.bottomHeight,Nt),o0(It,Lt+ut.topHeight,Nt),ut.radius,ut.radius,10),Zt(ee,o0(It,Lt+ut.topHeight-.1,Nt),o0(It,Lt+ut.topHeight+.02,Nt),ut.radius*1.15,ut.radius*1.55,10);for(const Ft of[.14,.52,.88]){const ne=Lt+Mt(ut.bottomHeight,ut.topHeight,Ft);Zt(ee,o0(It,ne-.015,Nt),o0(It,ne+.015,Nt),ut.radius*1.18,ut.radius*1.18,10)}}for(let It=0;It<6;It++){const Nt=[Mt(H,dt,It/6)+he*.015,Mt(J,mt,It/6)+Et*.015],Lt=[Mt(H,dt,(It+1)/6)+he*.015,Mt(J,mt,(It+1)/6)+Et*.015],Ft=At(Nt[0],Nt[1]),ne=At(Lt[0],Lt[1]);P0(f,Nt,Lt,.03,Ft-.06,Ft+.14,ne-.06,ne+.14,Math.min(Ft,ne))}{const ut=[H+ae*.14,J+xe*.14],It=[dt+ae*.14,mt+xe*.14];$0(e,ut,It,.34,W+.06,W+.06,.14);const Nt=Math.floor((Ct-.6)/.22);for(let Lt=0;Lt<=Nt;Lt++){const Ft=.04+.92*(Lt/Math.max(1,Nt)),ne=Mt(H,dt,Ft),Jt=Mt(J,mt,Ft);Zt(s,o0(ne+ae*.24,W+.14,Jt+xe*.24),o0(ne+ae*.95,W+.34,Jt+xe*.95),.085,.08,6)}}{const ut=Mt(H,dt,.56)+ae*1.15,It=Mt(J,mt,.56)+xe*1.15,Nt=W-.05,Lt=W+1.08;Vt(e,ut,It,jt,Ot,1.18,.64,Nt,Lt,j),Vt(n,ut,It,jt,Ot,.9,.36,Nt,Lt-.08,j),Vt(e,ut,It,jt,Ot,1.24,.7,Lt-.08,Lt+.04,j);const Ft=Lt+.04,ne=Ft+.36,Jt=.44,re=.52;Vt(l,ut,It,jt,Ot,Jt*.62,re*.78,Ft,Ft+.22);const oe=6;for(let pe=0;pe<oe;pe++){const ue=pe/oe,Be=(pe+1)/oe,we=(ue+Be)*.5,Qt=Jt*(1-we*.85),Le=Mt(Ft,ne,ue),e0=Mt(Ft,ne,Be)+.015;for(const Ke of[-1,1]){const v0=Ke*(Qt*.5);Vt(s,ut+jt*v0,It+Ot*v0,jt,Ot,.075,re,Le,e0)}}Zt(s,o0(ut-ae*(re*.52),ne+.02,It-xe*(re*.52)),o0(ut+ae*(re*.52),ne+.02,It+xe*(re*.52)),.055,.055,6)}{const ut=z0(136.15,-1.9),It=z0(139.55,-1.9),Nt=z0(136.15,-4.1),Lt=z0(139.55,-4.1),Ft=.44,ne=At(ut[0],ut[1]),Jt=At(It[0],It[1]),re=At(Nt[0],Nt[1]);P0(e,ut,It,.28,ne-.35,ne+Ft,Jt-.35,Jt+Ft,Math.min(ne,Jt)),$0(e,ut,It,.34,ne+Ft,Jt+Ft,.055),Mo(n,ut,It,.28,ne-.35,ne+Ft,Jt-.35,Jt+Ft),P0(e,ut,Nt,.28,ne-.35,ne+Ft,re-.35,re+Ft,Math.min(ne,re)),$0(e,ut,Nt,.34,ne+Ft,re+Ft,.055),Mo(n,ut,Nt,.28,ne-.35,ne+Ft,re-.35,re+Ft);const oe=Math.min(ne,Jt,re)+Ft-.04;Xo(p,p,[ut,It,Lt,Nt],oe-.35,oe);const[pe,ue]=va.junctionLantern.at,Be=At(pe,ue);Vt(e,pe,ue,jt,Ot,.54,.54,Be-.3,Be+Ft+.02,Be),Vt(c,pe,ue,jt,Ot,.28,.28,Be+Ft+.01,Be+Ft+.06);for(const we of[-.1,.1])for(const Qt of[-.1,.1]){const Le=pe+jt*we-Ot*Qt,e0=ue+Ot*we+jt*Qt;Zt(d,o0(Le,Be+Ft+.05,e0),o0(Le,Be+Ft+.085,e0),.013,.013,6)}}}}}{const u=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-u[0],S=b[1]-u[1],k=Math.hypot(x,S),z=x/k,w=S/k,y=w,P=-z,A=Mt(u[0],b[0],.72),G=Mt(u[1],b[1],.72),j=At(A,G),I=2.6,_=.55,E=j+2.05,T=.98;for(const Et of[-1,1]){const ae=A+z*(Et*(T+.24))+y*(_*.5),xe=G+w*(Et*(T+.24))+P*(_*.5);Vt(e,ae,xe,z,w,.48,_,j-.3,j+3.2,j)}const R=10;for(let Et=0;Et<R;Et++){const ae=Mt(-T,T,Et/R),xe=Mt(-T,T,(Et+1)/R),ee=(ae+xe)*.5,Ut=E+Math.sqrt(Math.max(0,T*T-ee*ee));Vt(e,A+z*ee+y*(_*.5),G+w*ee+P*(_*.5),z,w,xe-ae+.02,_,Ut,j+3.2,j)}Vt(e,A+y*(_*.52),G+P*(_*.52),z,w,I+.14,_+.1,j+3.18,j+3.3,j),Vt(h,A+y*.06,G+P*.06,z,w,1.72,.05,j+.04,j+2.38),Vt(m,A+y*.09,G+P*.09,z,w,.07,.06,j+.04,j+2.38),Vt(m,A+y*.09,G+P*.09,z,w,1.8,.06,j+2.36,j+2.44);for(const Et of[-1,1])Vt(m,A+z*(Et*.88)+y*.09,G+w*(Et*.88)+P*.09,z,w,.07,.06,j+.04,j+2.38);const q=Mt(u[0],b[0],.48),W=Mt(u[1],b[1],.48),C=At(q,W);Un(t,o,"oficinas-board",q,W,y,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Et,ae,xe,ee]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ut=Mt(u[0],b[0],Et),Ae=Mt(u[1],b[1],Et),ce=At(Ut,Ae);Vt(h,Ut+y*.03,Ae+P*.03,z,w,ae-.14,.04,ce+xe+.06,ce+ee-.06),Vt(m,Ut+y*.05,Ae+P*.05,z,w,ae,.06,ce+ee-.08,ce+ee),Vt(m,Ut+y*.05,Ae+P*.05,z,w,ae,.06,ce+xe,ce+xe+.08);for(const Kt of[-1,1])Vt(m,Ut+z*(Kt*(ae*.5-.04))+y*.05,Ae+w*(Kt*(ae*.5-.04))+P*.05,z,w,.08,.06,ce+xe,ce+ee);Vt(e,Ut+y*.16,Ae+P*.16,z,w,ae+.36,.26,ce+ee+.04,ce+ee+.16,ce)}const F=[-49.37,46.04],V=[-45.29,43.53],$=V[0]-F[0],N=V[1]-F[1],H=Math.hypot($,N),J=$/H,dt=N/H,mt=dt,Dt=-J,Tt=Mt(F[0],V[0],.5),Ct=Mt(F[1],V[1],.5),jt=At(Tt,Ct);Vt(h,Tt+mt*.04,Ct+Dt*.04,J,dt,1.45,.05,jt+.05,jt+2.25),Vt(m,Tt+mt*.06,Ct+Dt*.06,J,dt,1.55,.06,jt+2.22,jt+2.3),Vt(m,Tt+mt*.06,Ct+Dt*.06,J,dt,.07,.06,jt+.05,jt+2.25),Un(t,o,"comunidad",Tt,Ct,mt,Dt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ot=-47.6,he=35.8;Sp(t,o,Ot,he,-.45,-.89,At(Ot,he)+.04)}{const u=cn.frame.origin,b=cn.frame.toward,x=i0(u,[b[0]-u[0],b[1]-u[1]]),S=(I,_)=>pt(x,I,-_),k=x.ax,z=x.az,w=.62,y=1.05,P=cn.wall.thickness,A=cn.wall.pierWidth,G=(I,_)=>{const[E,T]=S(I,_),R=At(E,T);Vt(n,E,T,k,z,A,A,R-.28,R+y,R),Vt(n,E,T,k,z,A+.06,A+.06,R+y,R+y+.05)},j=(I,_,E,T,R,q)=>{const W=S(I,_),C=S(E,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=At(W[0],W[1]),V=At(C[0],C[1]);P0(n,W,C,q,F-.28,F+R,V-.28,V+R,Math.min(F,V)),$0(n,W,C,q+.05,F+R,V+R,.05)};for(const I of cn.patios){const _=I.kind==="verge",E=_?cn.wall.vergeHeight:w,T=_?cn.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[q,W]=R;q-I.s0>.35&&j(I.s0,I.oFront,q-A*.4,I.oFront,E,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,E,T),G(q,I.oFront),G(W,I.oFront);const C=S(q+A*.45,I.oFront),F=S(W-A*.45,I.oFront),V=Math.min(At(C[0],C[1]),At(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){P0(m,C,F,.045,V+.22,V+.29),P0(m,C,F,.045,V+.78,V+.85);const N=7;for(let H=0;H<N;H++){const J=(H+.5)/N,dt=Mt(C[0],F[0],J),mt=Mt(C[1],F[1],J);Vt(g,dt,mt,k,z,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,E,T);if(_||(G(I.s0,I.oFront),G(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,w+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,w+.25,P),I.bench&&R){const q=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(q,I.oFront-.55),F=At(W,C);Vt(n,W,C,k,z,1.15,.42,F-.22,F+.46,F),Vt(v,W,C,k,z,1.18,.44,F+.46,F+.5)}}}}function Wp(t,o){const e=o(yp());Ip(t,o,e),Ap(t,o),_p(t,o,e),Gp(t,o,e),Ep(t,o,e),Tp(t,o,e),jp(t,o,e),qp(t,o,e),Dp(t,o,e)}const Jh=()=>Ue({key:"e1-clay",surface:ch+`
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
}`});function An(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function fc(t,o,e,n,r,s,a,f,h){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,f,h):t.quadUV(o,r,n,e,s,h,f,a)}function ma(t,o,e,n,r,s,a,f,h,m){const g=r1(o,e,r);g[0]*m[0]+g[1]*m[1]+g[2]*m[2]>=0?t.quadUV(o,e,n,r,s,a,f,h):t.quadUV(o,r,n,e,s,h,f,a)}function Z0(t,o,e,n){const[r,s,a,f]=o,m=(s[2]-r[2])*(f[0]-r[0])-(s[0]-r[0])*(f[2]-r[2])>=0?[r,s,a,f]:[r,f,a,s],g=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),v=n!==void 0?Math.min(n,g-.02):void 0;Fo(t,m,Math.max(.02,e),v)}function Hi(t,o,e,n,r,s,a){const f=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(f)<1e-8)return;const[h,m,g,v,l,c]=f>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],d=r1(h,m,g),p=t.vertex(h,d,v[0],v[1]),i=t.vertex(m,d,l[0],l[1]),u=t.vertex(g,d,c[0],c[1]);t.tri(p,i,u)}function Sr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const f=t[a],h=t[(a+t.length-1)%t.length],m=s(f),g=s(h);if(m!==g){const v=f[o]-h[o],l=Math.abs(v)>1e-12?(e-h[o])/v:0,c=o===0?1:0,d=[0,0];d[o]=e,d[c]=h[c]+l*(f[c]-h[c]),r.push(d)}m&&r.push(f)}return r}function _o(t,o,e,n,r=[],s=(a,f)=>[a,f]){const a=p=>p.length>1&&p[0][0]===p[p.length-1][0]&&p[0][1]===p[p.length-1][1]?p.slice(0,-1):[...p],f=a(o);if(f.length<3)return;const h=r.map(a).filter(p=>p.length>=3),m=[...f,...h.flat()],g=Kn.triangulateShape(f.map(([p,i])=>new R0(p,i)),h.map(p=>p.map(([i,u])=>new R0(i,u)))),[v,l]=rl(f),c=Math.floor(v/e)*e,d=Math.floor(l/e)*e;for(const[p,i,u]of g){const b=[m[p],m[i],m[u]],x=Math.min(b[0][0],b[1][0],b[2][0]),S=Math.max(b[0][0],b[1][0],b[2][0]),k=Math.min(b[0][1],b[1][1],b[2][1]),z=Math.max(b[0][1],b[1][1],b[2][1]),w=Math.floor((x-c)/e),y=Math.floor((S-c)/e),P=Math.floor((k-d)/e),A=Math.floor((z-d)/e);for(let G=w;G<=y;G++){const j=c+G*e,I=j+e;let _=Sr(b,0,j,!0);if(_=Sr(_,0,I,!1),!(_.length<3))for(let E=P;E<=A;E++){const T=d+E*e,R=T+e;let q=Sr(_,1,T,!0);if(q=Sr(q,1,R,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const V=q[F],$=q[F+1],N=[V[0],n(V[0],V[1]),V[1]],H=[$[0],n($[0],$[1]),$[1]];Hi(t,W,N,H,C,s(V[0],V[1]),s($[0],$[1]))}}}}}function Go(t,o,e,n,r,s,a,f,h,m){const g=Math.max(1,Math.ceil(Math.abs(n-e)/a)),v=Math.max(1,Math.ceil(Math.abs(s-r)/f));for(let l=0;l<g;l++){const c=Mt(e,n,l/g),d=Mt(e,n,(l+1)/g);for(let p=0;p<v;p++){const i=Mt(r,s,p/v),u=Mt(r,s,(p+1)/v),[b,x]=pt(o,c,i),[S,k]=pt(o,c,u),[z,w]=pt(o,d,u),[y,P]=pt(o,d,i),A=[b,h(b,x),x],G=[S,h(S,k),k],j=[z,h(z,w),w],I=[y,h(y,P),P],_=m?m(c,i,b,x):[c,i],E=m?m(c,u,S,k):[c,u],T=m?m(d,u,z,w):[d,u],R=m?m(d,i,y,P):[d,i];fc(t,A,G,j,I,_,E,T,R)}}}function J1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const f=t[a],h=t[(a+1)%t.length],m=Math.hypot(h[0]-f[0],h[1]-f[1]);if(m<1e-5)continue;const g=Math.max(1,Math.ceil(m/o));for(let v=0;v<g;v++){const l=v/g;n.push({p:[Mt(f[0],h[0],l),Mt(f[1],h[1],l)],s:s+m*l})}s+=m}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function qc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],f=t[o?(r+1)%e:Math.min(e-1,r+1)];let h=a[0]-s[0],m=a[1]-s[1];const g=Math.hypot(h,m);g>1e-6&&(h/=g,m/=g);let v=f[0]-a[0],l=f[1]-a[1];const c=Math.hypot(v,l);c>1e-6&&(v/=c,l/=c);let d=g>1e-6&&c>1e-6?h+v:c>1e-6?v:h,p=g>1e-6&&c>1e-6?m+l:c>1e-6?l:m;const i=Math.hypot(d,p)||1;d/=i,p/=i;const u=-p,b=d;let x=1;if(g>1e-6&&c>1e-6){const S=-m,k=h,z=u*S+b*k;x=z>.35?xo(1/z,1,1.4):1.4}n.push({nx:u,nz:b,scale:x})}return n}function M2(t,o,e,n,r,s,a,f=0,h){const m=J1(o,r,!1);if(m.length<2)return;const g=qc(m.map(c=>c.p),!1),v=[];for(let c=0;c<=s;c++)v.push(Mt(-e,n,c/s));const l=m.map((c,d)=>{const p=g[d];return v.map(i=>{const u=c.p[0]+p.nx*i*p.scale,b=c.p[1]+p.nz*i*p.scale;return[u,a(u,b),b]})});for(let c=0;c+1<l.length;c++){const d=m[c].s,p=m[c+1].s;for(let i=0;i<s;i++){const u=v[i],b=v[i+1];fc(t,l[c][i],l[c][i+1],l[c+1][i+1],l[c+1][i],[d,u],[d,b],[p,b],[p,u])}if(f>0){const i=h??t,u=l[c][0],b=l[c+1][0],x=g[c],S=[-x.nx,0,-x.nz];ma(i,[u[0],u[1]-f,u[2]],[b[0],b[1]-f,b[2]],b,u,[d,0],[p,0],[p,f],[d,f],S);const k=l[c][s],z=l[c+1][s],w=[x.nx,0,x.nz];ma(i,[k[0],k[1]-f,k[2]],[z[0],z[1]-f,z[2]],z,k,[d,0],[p,0],[p,f],[d,f],w)}}}function Qh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:f})=>{const h=Math.max(f,a+.04);return[[r[0],a,r[1]],[r[0],h,r[1]],[s[0],h,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let f=0;f<4;f++){const h=(f+1)%4;t.quad(s[f],s[h],a[h],a[f])}}}function Ms(t,o,e,n,r,s,a,f=.85){const h=J1(o,f,a);if(h.length<(a?3:2))return;const m=h.map(c=>c.p),g=qc(m,a),v=e*.5,l=m.map((c,d)=>{const p=g[d],i=p.nx*v*p.scale,u=p.nz*v*p.scale,b=[c[0]-i,c[1]-u],x=[c[0]+i,c[1]+u],S=s(b[0],b[1]),k=s(x[0],x[1]),z=Math.min(S,k)-r,w=Math.max(Math.max(S,k)+n,z+.04);return{left:b,right:x,base:z,top:w}});a?Qh(t,l):Sa(t,l)}function k2(t,o,e,n,r,s){for(let a=0;a<s;a++){const f=a/s*Math.PI*2,h=(a+1)/s*Math.PI*2,m=Math.cos(f),g=Math.sin(f),v=Math.cos(h),l=Math.sin(h);for(let c=0;c+1<r.length;c++){const[d,p]=r[c],[i,u]=r[c+1];if(Math.hypot(i-d,u-p)<1e-5)continue;const b=[o+d*m,e+p,n+d*g],x=[o+i*m,e+u,n+i*g],S=[o+i*v,e+u,n+i*l],k=[o+d*v,e+p,n+d*l];if(d<1e-5&&i>1e-5){const z=r1(b,S,x),w=t.vertex(b,z,0,p),y=t.vertex(S,z,h*i,u),P=t.vertex(x,z,f*i,u);t.tri(w,y,P)}else if(i<1e-5&&d>1e-5){const z=r1(b,x,k),w=t.vertex(b,z,f*d,p),y=t.vertex(x,z,0,u),P=t.vertex(k,z,h*d,p);t.tri(w,y,P)}else t.quadUV(b,x,S,k,[f*d,p],[f*i,u],[h*i,u],[h*d,p])}}}function z2(t,o,e,n,r,s){const a=[0,1,0],f=t.vertex([o,e,n],a,o,n),h=t.vertexCount;for(let m=0;m<s;m++){const g=m/s*Math.PI*2,v=o+Math.cos(g)*r,l=n+Math.sin(g)*r;t.vertex([v,e,l],a,v,l)}for(let m=0;m<s;m++){const g=(m+1)%s;t.tri(f,h+g,h+m)}}function Do(t){const o=J2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function mi(t,o){const e=Vo(t)<0,n=qc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Rs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Vo(s)<0,f=J1(s,e,!0),h=f.length;for(let m=0;m<h;m++){const g=f[m].p,v=f[(m+1)%h].p,l=v[0]-g[0],c=v[1]-g[1],d=Math.hypot(l,c);if(d<1e-5)continue;const p=a?1:-1,i=[-c/d*p,0,l/d*p],u=n(g[0],g[1]),b=n(v[0],v[1]),x=f[m].s,S=m+1<h?f[m+1].s:x+d;ma(t,[g[0],u-r,g[1]],[v[0],b-r,v[1]],[v[0],b,v[1]],[g[0],u,g[1]],[x,0],[S,0],[S,r],[x,r],i)}}function Lp(t,o,e){if(B0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],f=e[(s+1)%r];n=Math.min(n,Yn(t,o,a[0],a[1],f[0],f[1]))}return n}function Rp(t){const[o,e]=gn(t,0),n=Xn.cx,r=Xn.cz;for(let s=0;s+1<Bn.length;s++){const[a,f]=Bn[s],[h,m]=Bn[s+1],g=h-a,v=m-f,l=n*v-r*g;if(Math.abs(l)<1e-9)continue;const c=((a-o)*v-(f-e)*g)/l,d=((a-o)*r-(f-e)*n)/l;if(d>=-1e-4&&d<=1+1e-4)return c}return 8}function Cp(t,o,e){const n=Jh(),r=Y1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?Y1:ln.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),f=o(t.base.ironBlack),h=o(t.concrete),m=o(t.base.lawn),g=x=>x<=134.58?-.95:x<=135.8?Mt(-.95,-2.18,Os(134.58,135.8,x)):x<=140.1?-2.18:Mt(-2.18,-2.02,Os(140.1,140.5,x)),v=x=>x<=134?.95:x<=135.8?Mt(.95,2.02,Os(134,135.8,x)):x<=140.1?2.02:Mt(2.02,1.9,Os(140.1,140.5,x)),l=x=>Mt(0,.006,Os(123,124.2,x)),c=(x,S,k=0)=>{const[z,w]=z0(x,S);return[z,At(z,w)+k,w]},d=[],p=(x,S,k)=>{const z=Math.max(1,Math.ceil((S-x)/k));for(let w=0;w<z;w++)d.push(Mt(x,S,w/z))};p(123,134,.5),p(134,134.58,.3),p(134.58,135.8,.3),p(135.8,140.1,.45),p(140.1,140.5,.25),d.push(140.5);for(let x=0;x+1<d.length;x++){const S=d[x],k=d[x+1],z=g(S),w=v(S),y=g(k),P=v(k),A=l(S),G=l(k),j=[z,z*.5,0,w*.5,w],I=[y,y*.5,0,P*.5,P];for(let q=0;q<4;q++)An(s,c(S,j[q],A),c(S,j[q+1],A),c(k,I[q+1],G),c(k,I[q],G));const _=c(S,z,A),E=c(k,y,G),T=c(S,w,A),R=c(k,P,G);s.quad([E[0],E[1]-.45,E[2]],[_[0],_[1]-.45,_[2]],_,E),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=l(140.5),k=c(140.5,g(140.5),S),z=c(140.5,v(140.5),S);s.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const i=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of i)for(let S=0;S<x.segs;S++){const k=Mt(x.o0,x.o1,S/x.segs),z=Mt(x.o0,x.o1,(S+1)/x.segs);Z0(a,[c(x.s0,k,.011),c(x.s0,z,.011),c(x.s1,z,.011),c(x.s1,k,.011)],.04)}const u=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of u){const S=x.ls*.5,k=x.lo*.5;Z0(f,[c(x.s-S,x.o-k,.012),c(x.s-S,x.o+k,.012),c(x.s+S,x.o+k,.012),c(x.s+S,x.o-k,.012)],.03);const z=S-.035,w=k-.035,y=x.kind==="concrete"?h:f,P=x.kind==="concrete"?.015:.014;Z0(y,[c(x.s-z,x.o-w,P),c(x.s-z,x.o+w,P),c(x.s+z,x.o+w,P),c(x.s+z,x.o-w,P)],.025)}const b=(x,S,k,z,w,y)=>{for(let P=0;P<w;P++){const A=Mt(x,S,P/w),G=Mt(x,S,(P+1)/w);for(let j=0;j<y;j++){const I=Mt(k,z,j/y),_=Mt(k,z,(j+1)/y);An(m,c(A,I,.004),c(A,_,.004),c(G,_,.004),c(G,I,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),f=o(t.base.junctionStone),h=o(t.base.lawn),m=o(t.plaster);M2(s,Bn,.95,.95,1,2,(b,x)=>At(b,x)+.003,.45,m);for(const b of M3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,S=b.toward,k=i0(x,[S[0]-x[0],S[1]-x[1]]),z=0,w=b.risers,[y,P]=pt(k,z,0),[A,G]=pt(k,b.end,0),j=At(y,P),I=At(A,G),_=Math.max(.05,I-j),E=Math.min(j,I)-.25,T=-.95,R=b.across[1],q=(N,H,J)=>{const[dt,mt]=pt(k,N,H);return[dt,J,mt]};if(w[0]>z+.02){const N=j+.006;Z0(s,[q(z,T,N),q(z,R,N),q(w[0],R,N),q(w[0],T,N)],.032,N-.032),Z0(a,[q(z,T,N-.032),q(z,R,N-.032),q(w[0],R,N-.032),q(w[0],T,N-.032)],.1,E)}w.forEach((N,H)=>{const J=H+1<w.length?w[H+1]:b.end,[dt,mt]=pt(k,J,(T+R)*.5),Dt=j+_*(H+1)/w.length+.008,Tt=H+1===w.length?I+.008:Math.max(Dt,At(dt,mt)+.008),Ct=Tt-.032;Z0(a,[q(N,T,Ct),q(N,R,Ct),q(J,R,Ct),q(J,T,Ct)],.1,E);const jt=Math.min(N+.085,J);Z0(f,[q(N,T,Tt),q(N,R,Tt),q(jt,R,Tt),q(jt,T,Tt)],.032,Ct),J>jt+.005&&Z0(s,[q(jt,T,Tt),q(jt,R,Tt),q(J,R,Tt),q(J,T,Tt)],.032,Ct)});const W=R,C=.95,F=8,V=Math.max(.1,b.end-z),$=N=>{const H=xo((N-z)/V,0,1),[J,dt]=pt(k,N,(W+C)*.5),mt=Mt(j,I,H);return H<=.001||H>=.999?mt+.006:Math.max(mt,At(J,dt))+.008};for(let N=0;N<F;N++){const H=Mt(z,b.end,N/F),J=Mt(z,b.end,(N+1)/F),dt=$(H),mt=$(J);Z0(s,[q(H,W,dt),q(H,C,dt),q(J,C,mt),q(J,W,mt)],.038),Z0(a,[q(H,W,dt-.038),q(H,C,dt-.038),q(J,C,mt-.038),q(J,W,mt-.038)],.1,E)}}const{offset:g,thickness:v,coping:l,below:c}=q1.wall,d=q1.lawnBelowPath;for(const[b,x]of q1.spans){const S=Math.max(2,Math.ceil((x-b)/1)),k=Array.from({length:S+1},(z,w)=>{const y=Mt(b,x,w/S),P=Rp(y),A=gn(y,P),G=gn(y,g),j=gn(y,g+v),I=gn(y,Math.max(g+v+.3,P-.95)),_=At(A[0],A[1])-d,E=At(G[0],G[1]),T=Math.min(E,_)-c,R=Math.max(_,E+.08)+l;return{outer:G,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Sa(m,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const w=k[z],y=k[z+1],P=[(w.inner[0]+w.edge[0])*.5,(w.inner[1]+w.edge[1])*.5],A=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];An(h,[w.inner[0],w.lawnY,w.inner[1]],[P[0],w.lawnY,P[1]],[A[0],y.lawnY,A[1]],[y.inner[0],y.lawnY,y.inner[1]]),An(h,[P[0],w.lawnY,P[1]],[w.edge[0],w.lawnY,w.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[A[0],y.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const w=J1([z.inner,z.edge],1,!1).map(P=>P.p),y=qc(w,!1);Sa(m,w.map((P,A)=>{const G=y[A].nx*.09,j=y[A].nz*.09,I=Math.min(At(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-G,P[1]-j],right:[P[0]+G,P[1]+j],base:I,top:Math.max(z.lawnY+l,I+.08)}}))}}const p=Do("picasso-west-lawn-strip");_o(h,p,1.5,(b,x)=>At(b,x)+.04),Ms(m,p,.12,.06,.45,At,!0,1);const i=Do("picasso-west-brick-path"),u=o(t.base.terracotta);_o(u,i,1.5,(b,x)=>At(b,x)+.012),Rs(u,i,1.5,(b,x)=>At(b,x)+.012,.45);{const b=[i[1],i[2],i[3]],x=o(t.concrete),S=o(t.base.pot);Ms(x,b,.18,.018,.22,At,!1,.8);const k=.09,z=.11,w=.094;for(let y=0;y+1<b.length;y++){const P=b[y],A=b[y+1],G=Math.hypot(A[0]-P[0],A[1]-P[1]);if(G<.05)continue;const j=i0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(G/z));for(let _=0;_<I;_++){const E=(_+.5)*(G/I)-w*.5,T=E+w,R=(q,W)=>{const[C,F]=pt(j,q,W);return[C,At(C,F)+.03,F]};Z0(S,[R(E,-k),R(E,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),f=o(t.disabledBlue),h=o(t.concrete),m=o(t.plaster),g=o(t.base.soil),v=o(t.base.lawn),l=o(t.base.terracotta);_o(s,t1,2,(G,j)=>At(G,j)),Rs(s,t1,2,(G,j)=>At(G,j),.45),_o(s,e1,2,(G,j)=>At(G,j)-.002),Rs(s,e1,2,(G,j)=>At(G,j)-.002,.45);const c=(G,j)=>At(G,j)+.016,d=.11;for(const[G,j]of[[2,74],[79,97.5]]){Go(a,Xn,G,j,2.95-d*.5,2.95+d*.5,1.2,.2,c);const I=Math.round((j-G)/2.5);for(let _=0;_<=I;_++){const E=_===I?j:G+_*2.5;Go(a,Xn,E-d*.5,E+d*.5,2.95-4.8,2.95,.2,1.2,c)}}const[p,i]=Zo.centreRow.points,u=Math.hypot(i[0]-p[0],i[1]-p[1]),b=i0(p,[i[0]-p[0],i[1]-p[1]]),x=r.map(([G,j])=>ve(b,G,j)[0]),S=(G,j)=>x.some(I=>Math.abs(G-I)<j),k=Math.ceil(u/1);for(let G=0;G<k;G++){const j=Mt(0,u,G/k),I=Mt(0,u,(G+1)/k);S((j+I)*.5,.65)||Go(a,b,j,I,-.06,.06,1,.2,c)}const z=Math.floor(u/2.5);for(let G=0;G<=z;G++){const j=Math.min(u,G*2.5);S(j,.85)||(Go(a,b,j-d*.5,j+d*.5,-4.8,0,.2,1.2,c),Go(a,b,j-d*.5,j+d*.5,0,4.8,.2,1.2,c))}const[w,y]=Zo.southRow.points,P=i0(w,[y[0]-w[0],y[1]-w[1]]),A=[0,3.2,6.4,8.9,11.4,14];Go(a,P,0,14,2.2-d*.5,2.2+d*.5,1,.2,c);for(const G of A)Go(a,P,G-d*.5,G+d*.5,-2.5,2.2,.2,1.2,c);for(const[G,j]of[[0,3.2],[3.2,6.4]]){const I=(G+j)*.5,_=-.25,E=.68;Go(f,P,I-E,I+E,_-E,_+E,E,E,c);const T=(C,F)=>At(C,F)+.02,R=.09;Go(a,P,I-E-R,I+E+R,_-E-R,_-E,E,.1,T),Go(a,P,I-E-R,I+E+R,_+E,_+E+R,E,.1,T),Go(a,P,I-E-R,I-E,_-E,_+E,.1,E,T),Go(a,P,I+E,I+E+R,_-E,_+E,.1,E,T);const q=(C,F)=>{const[V,$]=pt(P,I-C,_+F);return[V,T(V,$),$]},W=(C,F,V,$)=>{An(a,q(C,V),q(F,V),q(F,$),q(C,$))};{const N=q(-.1,.34);for(let H=0;H<8;H++){const J=H/8*Math.PI*2,dt=(H+1)/8*Math.PI*2,mt=q(-.1+Math.cos(J)*.075,.34+Math.sin(J)*.075),Dt=q(-.1+Math.cos(dt)*.075,.34+Math.sin(dt)*.075);Hi(a,N,mt,Dt,[N[0],N[2]],[mt[0],mt[2]],[Dt[0],Dt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),An(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,H=348*Math.PI/180,J=12;for(let dt=0;dt<J;dt++){const mt=Mt(N,H,dt/J),Dt=Mt(N,H,(dt+1)/J),Tt=Math.cos(mt),Ct=Math.sin(mt),jt=Math.cos(Dt),Ot=Math.sin(Dt);An(a,q(-.1+Tt*.14,-.17+Ct*.14),q(-.1+Tt*.22,-.17+Ct*.22),q(-.1+jt*.22,-.17+Ot*.22),q(-.1+jt*.14,-.17+Ot*.14))}}}{const E=V=>-.32*Math.sin(xo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[$,N]=pt(P,V,1.95),H=At($,N)+.008,J=2.38+E(V),dt=Math.max(J+.92,3.28),[mt,Dt]=pt(P,V,J),[Tt,Ct]=pt(P,V,dt),jt=Math.max(At(mt,Dt)+.28,At(Tt,Ct)+.16);return{yFoot:H,yTop:jt}},R=T(2.452),q=T(3.948),W=Math.min(R.yFoot,q.yFoot)-.14,C=(V,$,N,H)=>{const[J,dt]=pt(P,V,$);return[J,Mt(H.yFoot,H.yTop,N),dt]},F=4;for(let V=0;V<F;V++){const $=V/F,N=(V+1)/F,H=Mt(1.95,3.25,$),J=Mt(1.95,3.25,N);Z0(h,[C(2.452,H,$,R),C(2.452,J,N,R),C(3.948,J,N,q),C(3.948,H,$,q)],.14,W)}}{const[G,j]=wo.binYard.front,I=i0(G,[j[0]-G[0],j[1]-G[1]]);Go(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Go(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=fh,_=j-.24,[E,T]=sc,R=Array.from({length:36},(F,V)=>{const $=V/36*Math.PI*2,N=Math.cos($),H=Math.sin($),J=[E+N*j,T+H*j],dt=[E+N*_,T+H*_],mt=At(J[0],J[1]),Dt=At(dt[0],dt[1]);return{left:J,right:dt,base:Math.min(mt,Dt)-.12,top:Math.max(mt,Dt)+.18}});Qh(m,R);const q=3,W=(F,V)=>{const $=V/36*Math.PI*2,N=E+Math.cos($)*F,H=T+Math.sin($)*F;return[N,At(N,H)+.14,H]},C=[E,At(E,T)+.14,T];for(let F=0;F<36;F++){const V=(F+1)%36,$=(_+.02)/q,N=W($,F),H=W($,V);Hi(g,C,H,N,[E,T],[H[0],H[2]],[N[0],N[2]]);for(let J=1;J<q;J++){const dt=(_+.02)*J/q,mt=(_+.02)*(J+1)/q;An(g,W(dt,F),W(mt,F),W(mt,V),W(dt,V))}}}for(const[G,j]of r){const I={ox:G,oz:j,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,E=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];Ms(m,E,.12,.16,.1,At,!0,.5);const T=.4,R=At(G,j)+.13,q=(W,C)=>{const[F,V]=pt(I,W,C);return[F,R,V]};Z0(g,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const G=Do("picasso-gatehouse-island"),j=Do("picasso-gatehouse-lawn");_o(l,G,1.5,(_,E)=>At(_,E)+.15),Ms(m,G,.18,.165,.12,At,!0,.8),_o(v,j,1.2,(_,E)=>At(_,E)+.195),Ms(m,j,.14,.215,.08,At,!0,.8);const I=Do("picasso-entry-planter");_o(g,I,1,(_,E)=>At(_,E)+.22),Ms(m,I,.18,.25,.12,At,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),f=o(t.plaster),h=o(t.base.soil),m=o(t.gravel),g=o(t.base.coping),v=o(t.base.poolTile),[l,c]=Zo.southRow.points,d=i0(l,[c[0]-l[0],c[1]-l[1]]),p=[-d.cx,0,-d.cz],i=-1.2,u=2.45,b=3.95,x=13.4,S=E=>{const T=xo((E-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=E=>{const T=2.38+S(E),R=T+.44,q=Math.max(R+.48,3.28),[W,C]=pt(d,E,T),[F,V]=pt(d,E,R),[$,N]=pt(d,E,q),H=At(W,C),J=Math.max(H+.28,At($,N)+.16),dt=(H+J)*.5;return{c1:T,c2:R,c3:q,x1:W,z1:C,x2:F,z2:V,x3:$,z3:N,y0:H,y1:dt,y2:J}},z=[[i,u,8],[b,x,20]];for(const[E,T,R]of z){for(let q=0;q<R;q++){const W=Mt(E,T,q/R),C=Mt(E,T,(q+1)/R),F=k(W),V=k(C);ma(s,[F.x1,F.y0-.02,F.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],p);const[$,N]=pt(d,W,F.c1-.02),[H,J]=pt(d,C,V.c1-.02);Z0(a,[[$,F.y1,N],[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[H,V.y1,J]],.032),ma(s,[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],p);const[dt,mt]=pt(d,W,F.c2-.02),[Dt,Tt]=pt(d,C,V.c2-.02);Z0(a,[[dt,F.y2,mt],[F.x3,F.y2,F.z3],[V.x3,V.y2,V.z3],[Dt,V.y2,Tt]],.035)}for(const[q,W]of[[E,E+.06],[T-.06,T]]){const C=k(q),F=k(W),V=Math.min(C.y0,F.y0)-.14,$=(N,H,J)=>{const[dt,mt]=pt(d,N,H);return[dt,J,mt]};Z0(f,[$(q,C.c1+.004,C.y1-.025),$(q,C.c2+.004,C.y1-.025),$(W,F.c2+.004,F.y1-.025),$(W,F.c1+.004,F.y1-.025)],.12,V),Z0(f,[$(q,C.c2+.004,C.y2-.025),$(q,C.c3,C.y2-.025),$(W,F.c3,F.y2-.025),$(W,F.c2+.004,F.y2-.025)],.14,V)}}const w=os.parterre.corners,y=Do("picasso-formal-garden-courtyard"),[P]=ve(d,Ys[0][0],Ys[0][1]),[A]=ve(d,Ys[1][0],Ys[1][1]),G=[pt(d,P,3.25),pt(d,A,3.25),y[1],y[0],y[10],y[9],Ys[3],Ys[4]],j=(E,T)=>{const[R,q]=ve(d,E,T),W=At(E,T);if(R>=i-.5&&R<=x+.5&&q<5.65){const C=k(xo(R,i,x)),F=Math.max(.02,C.y2-At(C.x3,C.z3));return W+Mt(F,.02,Os(3.25,5.65,q))}return W+.02};_o(a,G,1.8,j),Rs(a,G,1.8,j,.45),_o(a,y,1.8,(E,T)=>At(E,T)+.02,[w]),Rs(a,y,1.8,(E,T)=>At(E,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ms(f,I,.2,.24,.12,At,!0,.7),_o(h,mi(I,.08),1,(E,T)=>At(E,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ms(f,_,.2,.24,.12,At,!0,.7),_o(h,mi(_,.08),1,(E,T)=>At(E,T)+.18),Ms(f,w,os.parterre.kerb.width,os.parterre.kerb.height,.14,At,!0,.9),_o(m,mi(w,os.parterre.kerb.width*.45),1.5,(E,T)=>At(E,T)+.04);{const{centre:E,outerRadius:T,rimHeight:R,tierHeight:q}=os.parterre.fountain,[W,C]=E,F=At(W,C)+.04,V=T-.2,$=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];k2(g,W,F,C,$,32),z2(v,W,F+R-.08,C,V-.01,32),k2(g,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),z2(v,W,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),f=o(t.laneConcrete),h=o(t.base.junctionStone),m=o(t.base.ironBlack),g=o(t.castIronGrate),v=o(t.base.terracotta),l=[ec[0],...tc];M2(s,l,3.2,3.2,1.5,4,At,.45),Go(s,hs,0,24,-12,-3,2,2.25,(x,S)=>At(x,S)-.005,(x,S,k,z)=>[k,z]);const c=Do("picasso-hotel-apron");_o(s,c,2,(x,S)=>At(x,S)-.004),Rs(s,c,2,(x,S)=>At(x,S)-.004,.45);const d=Do("picasso-beach-road-forecourt");_o(s,d,2,(x,S)=>At(x,S)-.004),Rs(s,d,2,(x,S)=>At(x,S)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[w]=O1(k,z),[y,P]=lo(xo(w,24,68),7.2);return Math.min(At(k,z),At(y,P)+.08)-.007};_o(s,x,1.5,S),Rs(s,x,1.5,S,.55)}const p=Do("picasso-service-pavement");_o(a,p,1.2,(x,S)=>At(x,S)+.12),Rs(a,p,1.2,(x,S)=>At(x,S)+.12,.48);const i=[p[0],p[14],p[13],p[12]];Ms(h,i,.14,.125,.45,At,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let w=0;w+1<x.length;w++){const[y,P,A,G]=x[w],[j,I,_,E]=x[w+1],T=Math.max(2,Math.ceil((j-y)/1.4));for(let R=0;R<T;R++){const q=R/T,W=(R+1)/T,C=Mt(y,j,q),F=Mt(y,j,W),V=Mt(P,I,q),$=Mt(P,I,W),N=Mt(A,_,q),H=Mt(A,_,W),J=At(...lo(C,V))+Mt(G,E,q),dt=At(...lo(F,$))+Mt(G,E,W),[mt,Dt]=lo(C,V),[Tt,Ct]=lo(F,$),[jt,Ot]=lo(C,N),[he,Et]=lo(F,H);w===0&&R===0&&S.push([mt,Dt]),S.push([Tt,Ct]),Z0(a,[[jt,J,Ot],[mt,J,Dt],[Tt,dt,Ct],[he,dt,Et]],.52)}}Ms(h,S,.14,.09,.48,At,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let w=0;w+1<k.length;w++){const y=k[w],P=k[w+1],A=Math.hypot(P[0]-y[0],P[1]-y[1]);if(A<.05)continue;const G=i0(y,[P[0]-y[0],P[1]-y[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=Mt(0,A,I/j),E=Mt(0,A,(I+1)/j),[T,R]=pt(G,_,-.78),[q,W]=pt(G,E,-.78),[C,F]=pt(G,_,.3),[V,$]=pt(G,E,.3),N=At(T,R)+.06,H=At(q,W)+.06;I===0&&z.push([T,R]),z.push([q,W]),Z0(a,[[C,N,F],[T,N,R],[q,H,W],[V,H,$]],.52)}}Ms(h,z,.14,.07,.48,At,!1,.8)}{const x=wo.binStoreDetails.street.ramp,S=.13,k=S+x.width,z=4,w=(y,P,A)=>{const[G,j]=lo(y,P);return[G,At(G,j)+A,j]};for(let y=0;y<z;y++){const P=Mt(x.to,x.from,y/z),A=Mt(x.to,x.from,(y+1)/z),G=Mt(.01,x.rise,y/z),j=Mt(.01,x.rise,(y+1)/z);Z0(a,[w(P,k,G),w(P,S,G),w(A,S,j),w(A,k,j)],.14)}Z0(a,[w(0,k,x.rise),w(0,S,x.rise),w(1.55,S,x.rise),w(1.55,k,x.rise)],.14)}const u=Do("picasso-beach-lane-concrete");_o(a,u,1.6,(x,S)=>At(x,S)-.008),Rs(a,u,1.6,(x,S)=>At(x,S)-.008,.45),Go(f,Oa,0,Ua,-1.7,1.7,1,.85,(x,S)=>At(x,S)+.004,(x,S)=>[x,-S]);{const x=Ua-.55,S=Math.ceil(x/1),k=(z,w,y)=>{const[P,A]=Ns(z,w);return[P,At(P,A)+y,A]};for(let z=0;z<S;z++){const w=Mt(0,x,z/S),y=Mt(0,x,(z+1)/S);Z0(a,[k(w,-1.65,.12),k(w,-2.95,.12),k(y,-2.95,.12),k(y,-1.65,.12)],.48)}Ms(h,[Ns(0,-1.65),Ns(x,-1.65)],.14,.125,.45,At,!1,1)}const b=(x,S,k,z)=>{const w=k*.5,y=z*.5,P=S-w,A=S+w,G=x-y,j=x+y,I=(H,J)=>At(...Ns(H,J)),[_,E,T,R]=[I(G,P),I(G,A),I(j,P),I(j,A)],q=(H,J,dt)=>{const[mt,Dt]=Ns(H,J),Tt=(J-P)/(A-P);return[mt,Mt(Mt(_,E,Tt),Mt(T,R,Tt),(H-G)/(j-G))+dt,Dt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(m,[q(G,A,.008),q(G,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(m,[q(G,A,.015),q(G,P,.015),q(G+W,P,.015),q(G+W,A,.015)],.04),Z0(m,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(m,[q(G,P+W,.015),q(G,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(m,[q(G,A,.015),q(G,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const F=P+W,V=A-W,$=G+W,N=j-W;for(let H=0;H<C;H++){const J=Mt(F,V,H/C),dt=Mt(F,V,(H+1)/C),mt=H/C*k,Dt=(H+1)/C*k;fc(g,q($,J,.016),q($,dt,.016),q(N,dt,.016),q(N,J,.016),[mt,0],[Dt,0],[Dt,.5],[mt,.5])}};b(16,0,3.3,.38);{const[x,S]=xn.mouth.grate.centre,[k,z]=ve(Oa,x,S);b(k,-z,xn.mouth.grate.length,xn.mouth.grate.width)}Go(v,Oa,34.95,Ua,-5.5,6.5,.55,.85,(x,S)=>At(x,S)-.02,(x,S,k,z)=>[k,z]),Go(v,Oa,Ua,40,-5.5,6.5,.85,.85,(x,S)=>At(x,S)+.003,(x,S,k,z)=>[k,z]),Rs(v,[Ns(34.95,5.5),Ns(34.95,-6.5),Ns(40,-6.5),Ns(40,5.5)],1.5,(x,S)=>At(x,S)-.02,.45)}{const s=o(e),a=[ec[0],...tc],f=[z0(123,0),z0(140.5,0)],h=Do("picasso-service-pavement"),m=[t1,e1,Ys,Do("picasso-formal-garden-courtyard"),h,Do("picasso-hotel-apron"),Do("picasso-beach-road-forecourt"),Do("picasso-beach-lane-concrete"),Do("picasso-west-lawn-strip"),Do("picasso-west-brick-path")],g=(S,k)=>{let z=Math.min(Math.max(0,ws(S,k,a)-3.2),Math.max(0,ws(S,k,Bn)-1),Math.max(0,ws(S,k,H1)-3),Math.max(0,ws(S,k,f)-2.2));if(z>0){for(const T of m)if(z=Math.min(z,Lp(S,k,T)),z===0)break}const w=Os(-112,-118,S)*Os(-32,-38,k),y=Mt(.1,.12,w);let P=z<=4?.35:Mt(.35,y,Os(4,8,z)),A=At(S,k);const[G,j]=O1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=G>=20&&G<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=lo(xo(G,20,74),7.5);A=Math.min(A,At(T,R))}let E=A-P;return k>=100&&S>=10?E=Math.min(E,-2.65):k>=102.5&&S>=-60&&(E=Math.min(E,-2.05)),E},v=z0(123,-6),l=z0(123,3),c=Math.max(-75,z0(123,0)[0]+18),d=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],l];_o(s,d,2,g,[h]);const p=(S,k,z)=>{const w=J1(S,k,!1),y=(P,A,G,j,I,_,E,T,R)=>{const q=Math.max(I,E),W=Math.max(_,T),C=Math.min(I,E)-.04,F=Math.min(_,T)-.04,$=I+_>=E+T?R:[-R[0],0,-R[2]];ma(s,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[G,C],[j,F],[j,W],[G,q],$)};for(let P=0;P+1<w.length;P++){const A=w[P].p,G=w[P+1].p,j=w[P].s,I=w[P+1].s,_=G[0]-A[0],E=G[1]-A[1],T=Math.hypot(_,E);if(T<1e-5)continue;const R=[-E/T,0,_/T],q=g(A[0],A[1]),W=g(G[0],G[1]),C=z(A[0],A[1]),F=z(G[0],G[1]),V=q-C,$=W-F;if(V*$<-1e-6){const N=-V/($-V),H=[Mt(A[0],G[0],N),Mt(A[1],G[1],N)],J=Mt(j,I,N),dt=Mt(q,W,N);y(A,H,j,J,q,dt,C,dt,R),y(H,G,J,I,dt,W,dt,F,R)}else y(A,G,j,I,q,W,C,F,R)}};p([[-145,-35],[-118,-35],v],1,()=>0),p([l,[-84,34],[-84,Ro.z1],[c,Ro.z1]],1,()=>0);const i=-.27-.014,u=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=u.map(S=>z0(123,S)),x=S=>S<=-5?Mt(0,i,xo(S+6,0,1)):S>=2?Mt(i,0,xo(S-2,0,1)):i;for(let S=0;S+1<u.length;S++){const k=u[S],z=u[S+1],w=b[S],y=b[S+1],P=y[0]-w[0],A=y[1]-w[1],G=Math.hypot(P,A);if(G<1e-5)continue;const j=[-A/G,0,P/G],I=g(w[0],w[1]),_=g(y[0],y[1]),E=x(k),T=x(z),R=I-E,q=_-T,W=(C,F,V,$,N,H,J,dt)=>{const mt=Math.max(N,J),Dt=Math.max(H,dt),Tt=Math.min(N,J)-.04,Ct=Math.min(H,dt)-.04,jt=N+H>=J+dt?j:[-j[0],0,-j[2]];ma(s,[C[0],Tt,C[1]],[F[0],Ct,F[1]],[F[0],Dt,F[1]],[C[0],mt,C[1]],[V,Tt],[$,Ct],[$,Dt],[V,mt],jt)};if(R*q<-1e-6){const C=-R/(q-R),F=[Mt(w[0],y[0],C),Mt(w[1],y[1],C)],V=Mt(k,z,C),$=Mt(I,_,C);W(w,F,k,V,I,$,E,$),W(F,y,V,z,$,_,$,T)}else W(w,y,k,z,I,_,E,T)}}{const s=o(t.sea),a=-120,f=220,h=106,m=330,g=-2.6,v=1.2,l=12,c=8;for(let d=0;d<l;d++){const p=Mt(a,f,d/l),i=Mt(a,f,(d+1)/l);for(let u=0;u<c;u++){const b=Mt(h,m,u/c),x=Mt(h,m,(u+1)/c),S=Mt(g,v,u/c),k=Mt(g,v,(u+1)/c);fc(s,[p,S,b],[i,S,b],[i,k,x],[p,k,x],[p,b],[i,b],[i,x],[p,x])}}}}const go=`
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
`;function Np(t){if(typeof document>"u")return Ue({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let f=64;f<o.width;f+=64)n.beginPath(),n.moveTo(f,8),n.lineTo(f,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new tr(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ue({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function Fp(t){const o=new Map,e=A=>{let G=o.get(A);return G||(G=Np(A),o.set(A,G)),G},n=Ue({key:"x3-asphalt",surface:go+`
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
}`}),f=Ue({key:"x3-lane-concrete",surface:go+`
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
}`}),h=Ue({key:"x3-azulejo",surface:go+`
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
}`}),m=Ue({key:"x3-gravel",surface:go+`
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
}`}),g=Ue({key:"x3-bin-dado",surface:go+`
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
}`}),v=Ue({key:"x3-plaster",surface:go+`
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
}`}),l=Ue({key:"x3-sandstone",surface:go+`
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
}`}),c=Ue({key:"x3-red-stripe",surface:go+`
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
}`}),d=Ue({key:"x3-blue-bollard",surface:go+`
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
}`}),p=Ue({key:"x3-car-paint",surface:go+`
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
}`}),i=Ue({key:"x3-car-glass",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),u=Ue({key:"x3-tyre",surface:`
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
}`}),x=Ue({key:"x3-green-igloo",surface:go+`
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
}`}),y=Ue({key:"x3-breeze-block",surface:go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:f,azulejo:h,gravel:m,binDado:g,plaster:v,sandstone:l,redStripe:c,blueBollard:d,carPaint:p,carGlass:i,tyre:u,yellowBin:b,greenIgloo:x,greyBin:S,maroonMetal:k,leaf:z,sea:w,breezeBlock:y,castIronGrate:P,sign:e}}const _t=(t,o,e)=>new at(t,o,e);function Vp(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,f]=e[s],[h,m]=e[s+1],g=h-a,v=m-f,l=g*g+v*v,c=l>1e-9?Math.max(0,Math.min(1,((t-a)*g+(o-f)*v)/l)):0,d=a+g*c,p=f+v*c,i=(t-d)*(t-d)+(o-p)*(o-p);i<r&&(r=i,n=[d,p])}return n}function gi(t,o){const[e,n]=Vp(t,o,Bn);return At(e,n)-.03}function Y0(t,o,e,n,r,s,a,f,h,m,g){const v=-r,l=n,c=(d,p,i)=>[o+n*d+v*i,p,e+r*d+l*i];t.quad(c(s,m,h),c(a,m,h),c(a,g,h),c(s,g,h)),t.quad(c(a,m,f),c(s,m,f),c(s,g,f),c(a,g,f)),t.quad(c(a,m,h),c(a,m,f),c(a,g,f),c(a,g,h)),t.quad(c(s,m,f),c(s,m,h),c(s,g,h),c(s,g,f)),t.quad(c(s,g,h),c(a,g,h),c(a,g,f),c(s,g,f)),t.quad(c(s,m,f),c(a,m,f),c(a,m,h),c(s,m,h))}function ns(t,o,e){const[n,r,s,a]=o,[f,h,m,g]=e;t.quad(a,s,m,g),t.quad(r,n,f,h),t.quad(s,r,h,m),t.quad(n,a,g,f),t.quad(g,m,h,f),t.quad(n,r,s,a)}function Dc(t,o,e,n,r,s,a,f){const h=new at(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),m=o.clone().add(new at(Math.cos(e)*n,s-a,Math.sin(e)*n)),g=o.clone().lerp(m,.48);g.y+=a*.28,t.seed=f,t.quad(N0(o),N0(g.clone().add(h)),N0(m),N0(g.sub(h)))}function no(t,o,e,n,r,s,a,f){const h=e.clone().normalize(),m=Math.abs(h.y)>.92?_t(1,0,0):_t(0,1,0),g=h.clone().cross(m).normalize(),v=g.clone().cross(h).normalize(),l=Math.cos(s),c=Math.sin(s),d=g.clone().multiplyScalar(l).addScaledVector(v,c).multiplyScalar(r*.5),p=v.clone().multiplyScalar(l).addScaledVector(g,-c),i=o.clone().addScaledVector(h,n),u=o.clone().addScaledVector(h,n*.48).addScaledVector(p,a);t.seed=f,t.quad(N0(o),N0(u.clone().add(d)),N0(i),N0(u.clone().sub(d)))}function pc(t,o,e,n,r,s,a,f,h,m,g){const v=n.clone().addScaledVector(r,s);Zt(t,n,v,.011,.004,4);for(let l=0;l<h;l++){const c=.25+.75*l/Math.max(1,h-1),d=n.clone().lerp(v,c),p=l*2.39996+e()*.55,i=a*M(e,.78,1.22),u=f*M(e,.8,1.2),b=i*M(e,.22,.65),x=i*M(e,.16,.44);Dc(o,d,p,i,u,b,x,M(e,m,g))}}function an(t,o,e,n,r,s,a,f=18,h){const m=h??At(r,s),g=n()*Math.PI*2,v=M(n,.18,.52),l=11;let c=_t(r,m-.18,s);for(let i=1;i<=l;i++){const u=i/l,b=Math.sin(u*Math.PI*.78)*v,x=_t(r+Math.cos(g)*b,m-.18+(a+.18)*u,s+Math.sin(g)*b),S=Mt(.29,.145,(i-1)/l)*(i===1?1.12:1),k=Mt(.29,.145,u)*(1+.05*(i%2*2-1));Zt(t,c,x,S,k,7),c=x}const d=c.clone().add(_t(0,.34,0));Zt(t,c.clone().add(_t(0,-.18,0)),d,.21,.16,7);for(let i=0;i<6;i++){const u=i/6*Math.PI*2+n()*.3,b=c.clone().add(_t(Math.cos(u)*.14,-.08,Math.sin(u)*.14)),x=c.clone().add(_t(Math.cos(u)*.44,-.68-n()*.28,Math.sin(u)*.44));Zt(t,b,x,.036,.012,4)}const p=c.clone().add(_t(0,.18,0));for(let i=0;i<f;i++){const u=i<5?0:i<12?1:2,b=i*2.39996+n()*.28,x=Math.cos(b),S=Math.sin(b),k=-S,z=x,w=(u===0?1.85:u===1?2.55:2.35)*M(n,.88,1.14),y=u===0?1.35:u===1?.72:.12,P=u===0?-.15:u===1?-.85:-1.55,A=5;let G=p.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*y+I*I*P,E=p.clone().add(_t(x*w*I,_,S*w*I));Zt(o,G,E,Mt(.028,.008,(j-1)/A),Mt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const q=(R+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=G.clone().lerp(E,q),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*F)*M(n,.88,1.12),$=.055+.03*F,N=M(n,.55,.88);for(const H of[-1,1]){const J=_t(k*H*.76+x*.48,.24-.55*W,z*H*.76+S*.48).normalize(),dt=C.clone().addScaledVector(J,V*.52);dt.y+=.05;const mt=C.clone().addScaledVector(J,V);mt.y-=V*.36;const Dt=_t(x*$*.5,.02,S*$*.5);e.seed=N,e.quad(N0(C),N0(dt.clone().add(Dt)),N0(mt),N0(dt.clone().sub(Dt)))}}G=E}}}function Ta(t,o,e,n,r,s,a,f=0){const h=At(r,s)+f,m=1.05*a,g=_t(r,h-.16-f,s),v=_t(r+M(n,-.06,.06),h+m,s+M(n,-.06,.06));Zt(t,g,v,.19*a,.15*a,7);const l=13;for(let c=0;c<l;c++){const d=c*2.39996+n()*.25,p=c<4?.88:c<9?.52:.16,i=(.72+n()*.28)*a,u=Math.cos(d),b=Math.sin(d),x=v.clone().add(_t(u*i*Math.cos(p),Math.sin(p)*i,b*i*Math.cos(p)));Zt(o,v,x,.022*a,.014*a,4);const S=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const z=d+k*.26,w=S*(1-Math.abs(k)*.07),y=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;Dc(e,x,z,w,.095*a,y,P,M(n,.42,.78))}}}function Bp(t,o,e,n,r,s,a=.16){const f=At(n,r),h=f+a,m=_t(n,h+.68,r);Zt(t,_t(n,f-.15,r),m,.19,.135,8);const g=_t(n,h+s,r);Zt(o,m.clone().add(_t(0,-.06,0)),g,.115,.062,6);for(let v=0;v<18;v++){const l=v*2.39996+M(e,-.18,.18),c=v/18,d=_t(n+Math.cos(l)*.05,h+.56+c*.55,r+Math.sin(l)*.05),p=.28+M(e,.14,.62),i=n+Math.cos(l)*p,u=r+Math.sin(l)*p,b=_t(i,d.y+M(e,.16,.34),u),x=h+s*M(e,.62,.98),S=_t(i+Math.cos(l)*.05,x,u+Math.sin(l)*.05);if(Zt(o,d,b,.088,.072,6),Zt(o,b,S,.074,.042,6),v%2===0){const k=b.clone().lerp(S,.38),z=k.x+Math.cos(l+.35)*.22,w=k.z+Math.sin(l+.35)*.22,y=_t(z,k.y+.16,w),P=_t(z,x-M(e,.12,.36),w);Zt(o,k,y,.058,.048,6),Zt(o,y,P,.05,.03,6)}}}function vi(t,o,e,n,r,s,a=0){const f=At(n,r),h=_t(n,f+a+.42*s,r);Zt(t,_t(n,f-.14,r),h,.085*s,.065*s,6);for(let m=0;m<20;m++){const g=m/20,v=m*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(g-.5)))*s,c=(.58*g-.06)*s,d=.07*s,p=h.clone().add(_t(0,(g-.5)*.14*s,0));Dc(o,p,v,l,.075*s,c,d,M(e,.32,.65))}}function uc(t,o,e,n,r,s=20,a=1,f=1){const h=r.length;if(h<2)return;const m=[];for(let l=0;l<h;l++){const c=r[Math.max(0,l-1)],d=r[Math.min(h-1,l+1)],p=d[0]-c[0],i=d[1]-c[1],u=Math.hypot(p,i)||1;m.push([i/u,-p/u])}const g=s+1,v=t.vertexCount;for(let l=0;l<h;l++){const[c,d]=r[l],[p,i]=m[l],u=f>1e-6?Math.max(0,Math.min(1,d/f)):0;for(let b=0;b<=s;b++){const x=b/s*Math.PI*2,S=Math.cos(x),k=Math.sin(x),z=b/s*a;t.vertex([o+S*c,e+d,n+k*c],c<1e-5?[0,i>=0?1:-1,0]:[S*p,i,k*p],z,u)}}for(let l=0;l+1<h;l++)for(let c=0;c<s;c++){const d=v+l*g+c,p=v+l*g+c+1,i=v+(l+1)*g+c,u=v+(l+1)*g+c+1;t.tri(p,d,i),t.tri(p,i,u)}}function ja(t,o,e,n,r,s,a,f=10,h=6){const m=f+1,g=t.vertexCount;for(let v=0;v<=h;v++){const l=-Math.PI*.5+v/h*Math.PI,c=Math.cos(l),d=Math.sin(l);for(let p=0;p<=f;p++){const i=p/f*Math.PI*2,u=Math.cos(i),b=Math.sin(i),x=u*c,S=d,k=b*c;t.vertex([o+x*r,e+S*s,n+k*a],[x,S,k],p/f,v/h)}}for(let v=0;v<h;v++)for(let l=0;l<f;l++){const c=g+v*m+l,d=g+v*m+l+1,p=g+(v+1)*m+l,i=g+(v+1)*m+l+1;t.tri(d,c,p),t.tri(d,p,i)}}function $p(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let f=0;f<a;f++){const h=n[f],m=n[(f+1)%n.length];s.push([h[0]*.75+m[0]*.25,h[1]*.75+m[1]*.25]),s.push([h[0]*.25+m[0]*.75,h[1]*.25+m[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Ka(t,o,e,n,r,s,a,f=0,h=.12,m=.38,g=2,v){const l=g>0?$p(n,a,g):[...n],c=l.length;if(c<(a?3:2))return;const p=r*.82*.5,i=s*.93,u=Math.min(.1,i*.2),b=Math.min(.075,p*.28),x=[];for(let w=0;w<c;w++){const y=l[a?(w-1+c)%c:Math.max(0,w-1)],P=l[w],A=l[a?(w+1)%c:Math.min(c-1,w+1)];let G=P[0]-y[0],j=P[1]-y[1];const I=Math.hypot(G,j);I>1e-6&&(G/=I,j/=I);let _=A[0]-P[0],E=A[1]-P[1];const T=Math.hypot(_,E);T>1e-6&&(_/=T,E/=T);let R=I>1e-6&&T>1e-6?G+_:T>1e-6?_:G,q=I>1e-6&&T>1e-6?j+E:T>1e-6?E:j;const W=Math.hypot(R,q)||1;R/=W,q/=W;const C=-q,F=R;let V=1;if(I>1e-6&&T>1e-6){const $=C*-j+F*G;V=$>.4?Math.min(1.35,1/$):1.35}x.push({rx:C,rz:F,scale:V})}const S=l.map(([w,y])=>At(w,y)),k=(w,y,P)=>[l[w][0]+x[w].rx*y*x[w].scale,P,l[w][1]+x[w].rz*y*x[w].scale],z=a?c:c-1;for(let w=0;w<z;w++){const y=(w+1)%c,P=S[w]-.14,A=S[y]-.14,G=S[w]+f+i,j=S[y]+f+i,I=G-u,_=j-u;t.quad(k(w,p,P),k(y,p,A),k(y,p*.96,_),k(w,p*.96,I)),t.quad(k(w,p*.96,I),k(y,p*.96,_),k(y,p-b,j),k(w,p-b,G)),t.quad(k(y,-p,A),k(w,-p,P),k(w,-p*.96,I),k(y,-p*.96,_)),t.quad(k(y,-p*.96,_),k(w,-p*.96,I),k(w,-(p-b),G),k(y,-(p-b),j)),t.quad(k(w,-(p-b),G),k(w,p-b,G),k(y,p-b,j),k(y,-(p-b),j)),t.quad(k(w,p,P),k(w,-p,P),k(y,-p,A),k(y,p,A))}if(!a)for(const w of[0,c-1]){const y=w===0?p:-p,P=S[w]-.14,A=S[w]+f+i,G=A-u,j=Math.sign(y)*(p-b);t.quad(k(w,-y,P),k(w,y,P),k(w,y*.96,G),k(w,-y*.96,G)),t.quad(k(w,-y*.96,G),k(w,y*.96,G),k(w,j,A),k(w,-j,A))}for(let w=0;w<z;w++){const y=l[w],P=l[(w+1)%c],A=P[0]-y[0],G=P[1]-y[1],j=Math.hypot(A,G);if(j<.04)continue;const I=A/j,_=G/j,E=-_,T=I,R=(v==null?void 0:v.columns[w])??Math.max(1,Math.round(j/.19)),q=(v==null?void 0:v.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+M(e,-.22,.22))/R,F=y[0]+A*C,V=y[1]+G*C,$=At(F,V)+f,N=s>.9?4:3;for(const H of[-1,1])for(let J=0;J<N;J++){const dt=(J+.5+M(e,-.2,.2))/N,mt=$+s*(.08+.84*dt),Dt=H*p*(J===N-1?.88:.98),Tt=_t(F+E*Dt,mt,V+T*Dt),Ct=_t(E*H*M(e,.45,.95)+I*M(e,-.75,.75),M(e,-.22,.62),T*H*M(e,.45,.95)+_*M(e,-.75,.75));no(o,Tt,Ct,M(e,.12,.19)*q,M(e,.08,.13)*q,M(e,-1.1,1.1),.02,M(e,h,m))}for(const H of[-.6,0,.6]){const J=H*p+M(e,-.04,.04),dt=_t(F+E*J,$+s*M(e,.88,.97),V+T*J),mt=_t(E*M(e,-.65,.65)+I*M(e,-.75,.75),M(e,.28,.8),T*M(e,-.65,.65)+_*M(e,-.75,.75));no(o,dt,mt,M(e,.13,.2)*q,M(e,.09,.14)*q,M(e,-1.2,1.2),.022,M(e,h,m))}}}}function Up(t,o,e){const n=lh(),[r,s]=n.s,[a,f]=n.o,h=(a+f)/2,m=(a-f)/2,g=s-m,v=(a-f)*.8,l=n.height-.04;Ka(t,o,e,[z0(r+n.wall,h),z0((r+s)/2,h),z0(s-n.wall,h)],v,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),Ka(t,o,e,[z0(g,h),z0(g,-3.1),z0(g,-4.85)],v,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function qa(t,o,e,n,r,s,a=0){const f=At(n,r)+a,h=_t(n,f-.14,r),m=16;for(let g=0;g<m;g++){const v=g<6?0:g<12?1:2,l=g*2.39996+M(e,-.22,.22),c=(v===0?.22:v===1?.52:.76)*s*M(e,.82,1.18),d=(v===0?1.42:v===1?1.12:.78)*s*M(e,.86,1.14),p=Math.cos(l),i=Math.sin(l),u=_t(n+p*c,f+d,r+i*c);Zt(t,h,u,.026*s,.015*s,5);const b=(v===0?.78:v===1?.88:.74)*s*M(e,.88,1.14),x=(.28+.08*(1-v*.2))*s*M(e,.88,1.14),S=_t(p*.82,v===0?.72:v===1?.42:.16,i*.82).normalize(),k=u.clone().addScaledVector(S,b*.54),z=_t(p*.94,v===0?.24:v===1?-.14:-.36,i*.94).normalize(),w=M(e,.44,.82);no(o,u,S,b*.62,x,M(e,-.35,.35),.045*s,w),no(o,k,z,b*.58,x*.86,M(e,-.45,.45),.035*s,w+.04)}}function Pr(t,o,e,n,r,s,a,f,h=0,m=.14,g=.38,v=At,l){const c=f?r.length:r.length-1,d=s*.76,p=a*.9;for(let i=0;i<c;i++){const u=r[i],b=r[(i+1)%r.length],x=b[0]-u[0],S=b[1]-u[1],k=Math.hypot(x,S);if(k<.05)continue;const z=x/k,y=-(S/k),P=z,A=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<A;I++){const _=I/A,E=(I+1)/A,T=u[0]+x*_,R=u[1]+S*_,q=u[0]+x*E,W=u[1]+S*E,C=v(T,R),F=v(q,W),V=d*.5,$=[[T-y*V,C-.12,R-P*V],[q-y*V,F-.12,W-P*V],[q+y*V,F-.12,W+P*V],[T+y*V,C-.12,R+P*V]],N=[[T-y*V*.94,C+h+p,R-P*V*.94],[q-y*V*.94,F+h+p,W-P*V*.94],[q+y*V*.94,F+h+p,W+P*V*.94],[T+y*V*.94,C+h+p,R+P*V*.94]];ns(t,$,N)}const j=Math.max(1,Math.round(((l==null?void 0:l[i])??k)/.42));for(let I=0;I<j;I++){const _=(I+.5)/j,E=u[0]+x*_+(n()-.5)*.06,T=u[1]+S*_+(n()-.5)*.06,R=v(E,T),q=R+h,W=_t(E,R-.12,T),C=_t(E,q+a*M(n,.78,.88),T);Zt(o,W,C,.018,.008,4),pc(o,e,n,C.clone(),_t((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,m,g);for(const F of[-1,1]){const V=q+a*M(n,.36,.72),$=_t(E,V,T),N=_t(y*F,M(n,.08,.45),P*F).normalize();pc(o,e,n,$,N,s*.44,.21,.11,4,m,g)}}}}function S2(t,o,e,n,r,s,a,f,h=36,m=0,g=.14,v=.4){const c=a*.84*.5,d=f*.94,p=Math.min(.11,d*.18),i=Math.min(.085,c*.24),u=[],b=[],x=[];for(let I=0;I<h;I++){const _=I/h*Math.PI*2,E=Math.cos(_),T=Math.sin(_);u.push(E),b.push(T),x.push(At(n+E*s,r+T*s))}const S=(I,_,E)=>[n+u[I]*_,E,r+b[I]*_],k=s+c,z=s+c*.98,w=s+c-i,y=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+i);for(let I=0;I<h;I++){const _=(I+1)%h,E=x[I]-.12,T=x[_]-.12,R=x[I]+m+d,q=x[_]+m+d,W=R-p,C=q-p;t.quad(S(_,k,T),S(I,k,E),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,w,R),S(_,w,q)),t.quad(S(I,y,E),S(_,y,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,q),S(I,A,R)),t.quad(S(I,A,R),S(_,A,q),S(_,w,q),S(I,w,R)),t.quad(S(_,y,T),S(I,y,E),S(I,k,E),S(_,k,T))}const G=2*Math.PI*s,j=Math.max(h*2,Math.round(G/.21));for(let I=0;I<j;I++){const _=(I+M(e,-.25,.25))/j*Math.PI*2,E=Math.cos(_),T=Math.sin(_),R=-T,q=E,W=At(n+E*s,r+T*s)+m;for(let C=0;C<3;C++){const F=(C+.5+M(e,-.18,.18))/3,V=W+f*(.14+.78*F),$=s+c*(C===2?.88:.96),N=_t(n+E*$,V,r+T*$);for(let H=0;H<2;H++){const J=M(e,-.85,.85),dt=_t(E*M(e,.45,.95)+R*J,M(e,-.25,.65),T*M(e,.45,.95)+q*J);no(o,N,dt,M(e,.16,.24),M(e,.11,.16),M(e,-1.1,1.1),M(e,.015,.035),M(e,g,v))}}for(let C=0;C<2;C++){const F=W+f*(.34+.42*C+M(e,-.06,.06)),V=Math.max(.2,s-c*.94),$=_t(n+E*V,F,r+T*V),N=M(e,-.75,.75),H=_t(-E*M(e,.45,.9)+R*N,M(e,-.15,.55),-T*M(e,.45,.9)+q*N);no(o,$,H,M(e,.16,.23),M(e,.11,.16),M(e,-1,1),.025,M(e,g,v))}for(const C of[-c*.62,0,c*.62]){const F=s+C+M(e,-.05,.05),V=_t(n+E*F,W+f*M(e,.88,.96),r+T*F),$=_t(E*M(e,-.65,.65)+R*M(e,-.75,.75),M(e,.28,.78),T*M(e,-.65,.65)+q*M(e,-.75,.75));no(o,V,$,M(e,.17,.25),M(e,.12,.17),M(e,-1.2,1.2),.025,M(e,g,v))}}}function rn(t,o,e,n,r,s,a,f,h,m=.24,g=5,v){const l=v??At(n,r),c=s*M(e,.34,.42),d=_t(n,l-.18,r),p=_t(n+M(e,-.14,.14),l+c*.55,r+M(e,-.14,.14)),i=_t(n+M(e,-.22,.22),l+c,r+M(e,-.22,.22));Zt(t,d,p,m*1.15,m*.92,8),Zt(t,p,i,m*.92,m*.74,8);for(let u=0;u<g;u++){const b=u/g*Math.PI*2+M(e,-.35,.35),x=a*M(e,.35,.56),S=(s-c)*M(e,.44,.65),k=i.clone().add(_t(Math.cos(b)*x,S,Math.sin(b)*x));Zt(t,i,k,m*.52,m*.32,7);for(let z=0;z<3;z++){const w=b+(z-1)*.65+M(e,-.22,.22),y=a*M(e,.32,.55),P=(s-c)*M(e,.18,.46),A=k.clone().add(_t(Math.cos(w)*y,P,Math.sin(w)*y));Zt(t,k,A,m*.28,m*.11,5);for(let G=0;G<4;G++){const j=w+(G-1.5)*.85+e()*.3,I=_t(Math.cos(j),M(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(G/3));pc(t,o,e,_,I,M(e,.65,1.15),M(e,.42,.68),M(e,.24,.38),7,f,h)}}}}function Op(t,o,e,n,r,s,a,f=.34){const h=At(n,r),m=s*M(e,.33,.39),g=_t(n,h-.22,r),v=_t(n+M(e,-.12,.12),h+m*.54,r+M(e,-.12,.12)),l=_t(n+M(e,-.18,.18),h+m,r+M(e,-.18,.18));Zt(t,g,v,f*1.18,f*.94,8),Zt(t,v,l,f*.94,f*.78,8);const c=(i,u,b)=>{for(let x=0;x<b;x++){const S=x*2.39996+e()*.65,k=M(e,-.45,.72),z=u*M(e,.08,.68),w=Math.cos(k),y=_t(Math.cos(S)*w,Math.sin(k),Math.sin(S)*w),P=i.clone().addScaledVector(y,z),A=y.clone().add(_t(M(e,-.35,.35),M(e,-.25,.42),M(e,-.35,.35))),G=M(e,.45,.75),j=G*M(e,.68,.86);no(o,P,A,G,j,M(e,-1.25,1.25),G*M(e,.08,.18),M(e,1.55,1.98))}},d=7;for(let i=0;i<d;i++){const u=i/d*Math.PI*2+M(e,-.24,.24),b=i%3===0,x=a*M(e,b?.3:.42,b?.5:.64),S=(s-m)*M(e,b?.48:.28,b?.68:.52),k=l.clone().add(_t(Math.cos(u)*x,S,Math.sin(u)*x));Zt(t,l,k,f*.54,f*.32,7);for(let z=0;z<4;z++){const w=u+(z-1.5)*.54+M(e,-.18,.18),y=a*M(e,.32,.56),P=(s-m)*M(e,b?.16:.04,b?.44:.34),A=k.clone().add(_t(Math.cos(w)*y,P,Math.sin(w)*y));A.y=Math.max(h+4.35,A.y),Zt(t,k,A,f*.28,f*.11,5);const G=k.clone().lerp(A,.58);c(G,.95,10);for(let j=0;j<3;j++){const I=w+(j-1)*.72+M(e,-.22,.22),_=M(e,.85,1.45),E=M(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(_t(Math.cos(I)*_,E,Math.sin(I)*_));R.y=Math.max(h+4.15,R.y),Zt(t,T,R,.036,.012,4),c(R,1.05,14)}}}const p=h+s*.76;for(let i=0;i<18;i++){const u=i*2.39996+e()*.4,b=a*M(e,.14,.72),x=p+(1-b/(a*.85)*.55)*s*.19+M(e,-.4,.45);c(_t(n+Math.cos(u)*b,x,r+Math.sin(u)*b),1.15,10)}}function Co(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const f=[],h=[],m=o.length;for(let w=0;w+1<m;w++){const y=o[Math.max(0,w-1)],P=o[w],A=o[w+1],G=o[Math.min(m-1,w+2)],j=e[Math.max(0,w-1)],I=e[w],_=e[w+1],E=e[Math.min(m-1,w+2)],T=w===m-2?r+1:r;for(let R=0;R<T;R++){const q=R/r,W=q*q,C=W*q,F=(V,$,N,H)=>.5*(2*$+(-V+N)*q+(2*V-5*$+4*N-H)*W+(-V+3*$-3*N+H)*C);f.push(_t(F(y.x,P.x,A.x,G.x),F(y.y,P.y,A.y,G.y),F(y.z,P.z,A.z,G.z))),h.push(Math.max(.004,F(j,I,_,E)))}}const g=f.length,v=n+1,l=[];for(let w=0;w<g;w++){const y=f[Math.max(0,w-1)],P=f[Math.min(g-1,w+1)];l.push(P.clone().sub(y).normalize())}const c=[],d=[],p=l[0],i=Math.abs(p.y)>.92?_t(1,0,0):_t(0,1,0);let u=p.clone().cross(i).normalize();for(let w=0;w<g;w++){const y=l[w],P=u.clone().addScaledVector(y,-u.dot(y));u=P.lengthSq()>1e-8?P.normalize():y.clone().cross(Math.abs(y.y)>.9?_t(1,0,0):_t(0,1,0)).normalize();const A=y.clone().cross(u).normalize();c.push(u.clone()),d.push(A)}const b=[],x=[],S=[0];for(let w=1;w<g;w++)S.push(S[w-1]+f[w].distanceTo(f[w-1]));for(let w=0;w<g;w++){const y=w/Math.max(1,g-1),P=w===0?h[1]-h[0]:w===g-1?h[g-1]-h[g-2]:(h[w+1]-h[w-1])*.5,A=w===0?Math.max(1e-4,S[1]-S[0]):w===g-1?Math.max(1e-4,S[g-1]-S[g-2]):Math.max(1e-4,(S[w+1]-S[w-1])*.5),G=P/A,j=[],I=[];for(let _=0;_<=n;_++){const E=_/n*Math.PI*2,T=Math.cos(E),R=Math.sin(E),q=c[w].clone().multiplyScalar(T).addScaledVector(d[w],R),W=s>0?1+s*(.62*Math.sin(E*5+a+y*4.2)+.38*Math.cos(E*3-a*1.3+y*6.5)):1,C=h[w]*W,F=f[w].clone().addScaledVector(q,C),V=q.clone().addScaledVector(l[w],-G).normalize();j.push(N0(F)),I.push(N0(V))}b.push(j),x.push(I)}const k=t.vertexCount;for(let w=0;w<g;w++){const y=S[w];for(let P=0;P<=n;P++)t.vertex(b[w][P],x[w][P],P/n*(2*Math.PI*h[w]),y)}for(let w=0;w+1<g;w++)for(let y=0;y<n;y++){const P=k+w*v+y,A=k+w*v+y+1,G=k+(w+1)*v+y,j=k+(w+1)*v+y+1;t.tri(P,A,j),t.tri(P,j,G)}const z=(w,y)=>{const P=y?l[w]:l[w].clone().negate(),A=N0(P),G=f[w].clone().addScaledVector(P,y?h[w]*.25:0),j=t.vertex(N0(G),A,0,0),I=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[w][_],A,0,0);for(let _=0;_<n;_++){const E=(_+1)%n;y?t.tri(j,I+_,I+E):t.tri(j,I+E,I+_)}};z(0,!1),z(g-1,!0)}function v1(t,o,e,n,r,s,a){const f=n.clone().normalize(),h=e.clone(),m=e.clone().addScaledVector(f,.1),g=e.clone().addScaledVector(f,.23),v=e.clone().addScaledVector(f,.34),l=e.clone().addScaledVector(f,.41);Co(t,[h,m,g,v,l],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const d=c/5*Math.PI*2+M(o,-.28,.28),p=g.clone().add(_t(Math.cos(d)*s*.32,-.03,Math.sin(d)*s*.32)),i=p.clone().add(_t(Math.cos(d)*s*.56,M(o,.02,.09),Math.sin(d)*s*.56)),u=i.clone().add(_t(Math.cos(d)*s*.22,.05,Math.sin(d)*s*.22));Co(t,[p,i,u],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const d=c/a*Math.PI*2+M(o,-.32,.32),p=s*M(o,.22,.68),i=v.clone().add(_t(Math.cos(d)*p,M(o,-.05,.04),Math.sin(d)*p)),u=M(o,.22,.42),b=M(o,.06,.18),x=i.clone().add(_t(Math.cos(d)*b*.68,u*.52,Math.sin(d)*b*.68)),S=x.clone().add(_t(Math.cos(d+M(o,-.3,.3))*b*.36,u*.48,Math.sin(d+M(o,-.3,.3))*b*.36)),k=M(o,.02,.03);if(Co(t,[i,x,S],[k,k*.58,.007],8,2),c%2===0){const z=d+(c%4===0?.65:-.65),w=M(o,.14,.24),y=x.clone().add(_t(Math.cos(z)*w*.55,w*.84,Math.sin(z)*w*.55));Co(t,[x,x.clone().lerp(y,.55),y],[k*.55,k*.35,.006],6,1)}}}function Hp(t,o,e,n){const r=At(e,n),s=(d,p,i)=>_t(e+d,r+p,n+i),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const p=d/5*Math.PI*2+M(o,-.22,.22),i=s(Math.cos(p)*.26,-.18,Math.sin(p)*.26),u=s(Math.cos(p)*.18,.12,Math.sin(p)*.18),b=s(Math.cos(p)*.09,.48,Math.sin(p)*.09);Co(t,[i,u,b],[.105,.078,.032],10,2)}const h=a[a.length-1];Co(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const m=[h.clone().add(_t(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Co(t,m,[.158,.136,.122,.114,.124],12,3,.05,.9),v1(t,o,m[4],_t(.06,1,-.05),.124,.182,8);const g=[m[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Co(t,g,[.106,.092,.1],12,2,.06,2.1),v1(t,o,g[2],_t(.26,.95,.14),.1,.154,7);const v=[h.clone().add(_t(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Co(t,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),v1(t,o,v[4],_t(-.08,1,.06),.12,.176,8);const l=[h.clone().add(_t(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Co(t,l,[.122,.102,.092,.1],12,3,.06,2.8),v1(t,o,l[3],_t(-.18,.98,.12),.1,.152,7);const c=[h.clone().add(_t(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Co(t,c,[.132,.112,.1,.108],12,3,.05,3.6),v1(t,o,c[3],_t(-.04,.98,-.18),.108,.156,7)}function Yp(t,o,e,n,r,s,a){const f=At(r,s),h=[_t(r,f-.2,s),_t(r,f+a*.35,s),_t(r,f+a*.72,s),_t(r,f+a,s)];Co(t,h,[.3,.22,.12,.028],12,3);const m=19;for(let v=0;v<m;v++){const l=v/(m-1),c=f+Mt(2.4,a-.18,l),d=Mt(3.45,.38,Math.pow(l,.9)),p=v<7?8:v<14?7:6,i=v*.68;for(let u=0;u<6;u++){const b=i+u/6*Math.PI*2+M(n,-.18,.18),x=_t(r+Math.cos(b)*.14,c-.04,s+Math.sin(b)*.14),S=_t(Math.cos(b)*.85,.52,Math.sin(b)*.85);no(e,x,S,Mt(.64,.28,l),Mt(.24,.13,l),M(n,-.45,.45),.035,M(n,.08,.24))}for(let u=0;u<p;u++){const b=i+u/p*Math.PI*2+M(n,-.07,.07),x=Math.cos(b),S=Math.sin(b),k=-S,z=x,w=_t(r,c,s),y=_t(r+x*d*.56,c-d*.06,s+S*d*.56),P=_t(r+x*d,c+d*.19,s+S*d);Zt(t,w,y,Mt(.052,.02,l),Mt(.032,.012,l),5),Zt(o,w.clone().lerp(y,.18),y.clone().add(_t(0,.03,0)),Mt(.14,.06,l),Mt(.11,.045,l),6),Zt(o,y.clone().add(_t(0,.03,0)),P.clone().add(_t(0,.04,0)),Mt(.11,.045,l),Mt(.042,.018,l),6);const A=Math.max(5,Math.round(d*4.2));for(let G=1;G<=A;G++){const j=G/A,I=j<.56?w.clone().lerp(y,j/.56):y.clone().lerp(P,(j-.56)/.44),_=Mt(1,.58,j*.72)*Mt(1,.48,l);for(const E of[-1,1]){const T=_t(x*.64+k*E*.74,M(n,.24,.58),S*.64+z*E*.74);no(e,I,T,M(n,.34,.48)*_,M(n,.14,.2)*_,M(n,-.55,.55),.03,M(n,.08,.3));const R=_t(x*.42+k*E*.46,M(n,.72,1.08),S*.42+z*E*.46);no(e,I.clone().add(_t(0,.03,0)),R,M(n,.24,.36)*_,M(n,.11,.16)*_,M(n,-.7,.7),.025,M(n,.1,.34))}}for(let G=0;G<4;G++){const j=_t(x*.78+k*(G-1.5)*.36,M(n,.55,.98),S*.78+z*(G-1.5)*.36);no(e,P,j,Mt(.38,.2,l),Mt(.15,.09,l),M(n,-.45,.45),.025,M(n,.1,.32))}}}const g=_t(r,f+a-.22,s);Zt(o,g,g.clone().add(_t(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const l=v*2.39996+n()*.22,c=g.clone().add(_t(Math.cos(l)*.05,v*.06,Math.sin(l)*.05)),d=_t(Math.cos(l)*.32,1,Math.sin(l)*.32);no(e,c,d,M(n,.26,.38),M(n,.1,.15),M(n,-.45,.45),.02,M(n,.08,.28))}}function Xp(t,o,e,n,r,s,a,f,h){const m=At(n,r),g=M(e,-.07,.07),v=M(e,-.07,.07),l=e()*Math.PI*2,c=10,d=[0,.16,.38,.58,.75,.87,.94],p=[.94,.98,.94,.82,.64,.38,.18],i=[];for(let w=0;w<d.length;w++){const y=d[w],P=w===0?m-.22:m+s*y,A=n+g*y,G=r+v*y,j=a*p[w],I=[];for(let _=0;_<c;_++){const E=_/c*Math.PI*2+l*.25,T=1+.08*Math.sin(E*2+l+y*3.1)+.05*Math.cos(E*3-l*1.4+y*4.5),R=j*T;I.push([A+Math.cos(E)*R,P,G+Math.sin(E)*R])}i.push(I)}for(let w=0;w+1<i.length;w++){const y=i[w],P=i[w+1];for(let A=0;A<c;A++){const G=(A+1)%c;t.quad(y[G],y[A],P[A],P[G])}}const u=[n+g*.97,m+s*.97,r+v*.97],b=i[i.length-1],x=[0,1,0],S=t.vertex(u,x,0,0);for(let w=0;w<c;w++){const y=(w+1)%c,P=t.vertex(b[y],x,0,0),A=t.vertex(b[w],x,0,0);t.tri(S,P,A)}const k=12;for(let w=0;w<k;w++){const y=.06+w/(k-1)*.88,P=m+s*y,A=n+g*y,G=r+v*y,j=y<.36?Mt(.95,.98,y/.36):Mt(.98,.22,Math.pow((y-.36)/.64,1.25)),I=a*j,_=8;for(let E=0;E<_;E++){const T=l+w*.48+E/_*Math.PI*2+M(e,-.18,.18),R=Math.cos(T),q=Math.sin(T),C=R*f+q*h>-.15?4:1,F=_t(A+R*I*.9,P,G+q*I*.9),V=-q,$=R;for(let N=0;N<C;N++){const H=F.clone().add(_t(V*M(e,-.16,.16)+R*M(e,-.04,.05),M(e,-.2,.22),$*M(e,-.16,.16)+q*M(e,-.04,.05))),J=_t(R*M(e,.36,.72)+V*M(e,-.34,.34),M(e,.65,1.08),q*M(e,.36,.72)+$*M(e,-.34,.34)),dt=Mt(.37,.23,y)*M(e,.84,1.18),mt=dt*M(e,.44,.58);no(o,H,J,dt,mt,M(e,-.75,.75),dt*.09,M(e,.1,.46))}}}const z=_t(n+g*.94,m+s*.92,r+v*.94);for(let w=0;w<12;w++){const y=w*2.39996+e()*.35,P=a*M(e,.06,.24),A=z.clone().add(_t(Math.cos(y)*P,M(e,-.14,.16),Math.sin(y)*P)),G=_t(Math.cos(y)*M(e,.28,.55),M(e,.75,1.05),Math.sin(y)*M(e,.28,.55)),j=M(e,.23,.33);no(o,A,G,j,j*M(e,.46,.6),M(e,-.8,.8),j*.09,M(e,.12,.44))}}function P2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),f=o(t.base.steel),h=o(t.base.ceramicWhite),m=At(e,n)+s;Zt(a,_t(e,m-.18-s,n),_t(e,m+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,m-.02,m+.035);for(const d of[-.1,.1])for(const p of[-.1,.1])Zt(f,_t(e+d,m+.03,n+p),_t(e+d,m+.055,n+p),.012,.012,6);const g=m+r-.56;Zt(a,_t(e,m+.035,n),_t(e,m+.52,n),.095,.068,10),Zt(a,_t(e,m+.52,n),_t(e,g,n),.056,.038,10),Zt(a,_t(e,m+.49,n),_t(e,m+.55,n),.088,.078,10);const v=g+.09,l=v+.28,c=l+.19;Zt(a,_t(e,g,n),_t(e,v,n),.065,.14,6),Zt(h,_t(e,v,n),_t(e,l,n),.135,.195,6);for(let d=0;d<6;d++){const p=d/6*Math.PI*2;Zt(a,_t(e+Math.cos(p)*.142,v,n+Math.sin(p)*.142),_t(e+Math.cos(p)*.202,l,n+Math.sin(p)*.202),.011,.011,4)}Zt(a,_t(e,l,n),_t(e,c,n),.25,.025,6),Zt(a,_t(e,c,n),_t(e,c+.08,n),.024,.008,6)}function A2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),f=At(e,n);uc(a,e,f,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const h=.074;uc(s,e,f,n,[[h,.01],[h,r*.34],[h,r*.69],[h,r-.042],[h*.94,r-.022],[h*.72,r-.007],[h*.36,r],[0,r+.004]],20,1,r)}function I2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),f=o(t.redStripe),h=o(t.base.ironBlack),m=o(t.base.steel),g=n[0]-e[0],v=n[1]-e[1],l=Math.hypot(g,v)||1,c=g/l,d=v/l,p=At(e[0],e[1]),i=At(n[0],n[1]);Y0(h,e[0],e[1],c,d,-.21,.21,-.19,.19,p-.12,p+.08),Y0(s,e[0],e[1],c,d,-.19,.19,-.17,.17,p+.08,p+1.04),Y0(a,e[0],e[1],c,d,-.2,.2,-.18,.18,p+1.04,p+1.12),Zt(m,_t(e[0]-d*.17,p+.95,e[1]+c*.17),_t(e[0]-d*.25,p+.95,e[1]+c*.25),.075,.068,12);const u=-d,b=c,x=.21,S=_t(e[0]+u*x+c*.05,p+.95,e[1]+b*x+d*.05),k=_t(n[0]+u*x-c*.02,i+.95,n[1]+b*x-d*.02),z=S.distanceTo(k),w=e[0]+u*x,y=p+.95,P=e[1]+b*x,A=r*Math.PI/180,G=Math.cos(A),j=Math.sin(A),I=r>0?0:(i-p)/Math.max(.1,z),_=(mt,Dt,Tt)=>[w+c*(mt*G-Dt*j)+u*Tt,y+mt*j+Dt*G+mt*I,P+d*(mt*G-Dt*j)+b*Tt],E=2,T=2+z+.04,R=_(-.04,-.045,-.024),q=_(z,-.045,-.024),W=_(z,-.045,.024),C=_(-.04,-.045,.024),F=_(-.04,.045,-.024),V=_(z,.045,-.024),$=_(z,.045,.024),N=_(-.04,.045,.024);f.quadUV(C,W,$,N,[E,0],[T,0],[T,.09],[E,.09]),f.quadUV(q,R,F,V,[T,0],[E,0],[E,.09],[T,.09]),f.quadUV(N,$,V,F,[E,0],[T,0],[T,.05],[E,.05]),f.quadUV(R,q,W,C,[E,0],[T,0],[T,.05],[E,.05]),f.quadUV(W,q,V,$,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),f.quadUV(R,C,N,F,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const H=n[0]+u*x,J=n[1]+b*x,dt=At(H,J);Y0(m,H,J,c,d,-.11,.11,-.11,.11,dt-.1,dt+.025),Y0(a,H,J,c,d,-.04,.04,-.04,.04,dt+.025,dt+.91),Zt(a,_t(H,dt+.9,J),_t(H+u*.075,dt+1.03,J+b*.075),.018,.014,6),Zt(a,_t(H,dt+.9,J),_t(H-u*.075,dt+1.03,J-b*.075),.018,.014,6),Y0(h,H,J,c,d,-.09,-.04,-.04,.04,dt+.52,dt+.64)}function Zp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),f=o(t.base.ironBlack),h=o(t.base.ceramicWhite),m=o(t.base.lifeRing),g=e.length,v=e.width,l=e.height,c=Math.cos(e.angle),d=Math.sin(e.angle),p=-d,i=c,u=g*.31,b=At(e.x-c*u,e.z-d*u),x=At(e.x+c*u,e.z+d*u),S=ee=>Mt(b,x,ee/(2*u)+.5),k=(ee,Ut,Ae)=>[e.x+c*ee+p*Ae,S(ee)+Ut,e.z+d*ee+i*Ae],z=(ee,Ut,Ae,ce,Kt)=>[k(ee,Kt,Ae),k(Ut,Kt,Ae),k(Ut,Kt,ce),k(ee,Kt,ce)],w=(ee,Ut,Ae=!0)=>{const ce=Ut.length,Kt=Ut[0].length,_e=Array.from({length:ce},()=>Array.from({length:Kt},()=>[0,0,0])),De=($t,et,kt)=>{const ut=Ut[$t+1][et],It=Ut[$t][et],Nt=Ut[$t+1][kt],Lt=It[0]-ut[0],Ft=It[1]-ut[1],ne=It[2]-ut[2],Jt=Nt[0]-ut[0],re=Nt[1]-ut[1],oe=Nt[2]-ut[2],pe=Ft*oe-ne*re,ue=ne*Jt-Lt*oe,Be=Lt*re-Ft*Jt;for(const[we,Qt]of[[$t+1,et],[$t,et],[$t,kt],[$t+1,kt]])_e[we][Qt][0]+=pe,_e[we][Qt][1]+=ue,_e[we][Qt][2]+=Be};for(let $t=0;$t+1<ce;$t++)for(let et=0;et+1<Kt;et++)De($t,et,et+1);const Xe=ee.vertexCount;for(let $t=0;$t<ce;$t++)for(let et=0;et<Kt;et++){const kt=_e[$t][et],ut=Math.hypot(kt[0],kt[1],kt[2])||1;ee.vertex(Ut[$t][et],[kt[0]/ut,kt[1]/ut,kt[2]/ut],$t/Math.max(1,ce-1),et/Math.max(1,Kt-1))}for(let $t=0;$t+1<ce;$t++)for(let et=0;et+1<Kt;et++){const kt=Xe+($t+1)*Kt+et,ut=Xe+$t*Kt+et,It=Xe+$t*Kt+(et+1),Nt=Xe+($t+1)*Kt+(et+1);ee.tri(kt,ut,It),ee.tri(kt,It,Nt)}if(Ae)for(let $t=0;$t+1<ce;$t++)ee.quad(Ut[$t+1][Kt-1],Ut[$t][Kt-1],Ut[$t][0],Ut[$t+1][0]);const te=($t,et)=>{let kt=0,ut=0,It=0;for(const Jt of $t)kt+=Jt[0],ut+=Jt[1],It+=Jt[2];const Nt=[kt/Kt,ut/Kt,It/Kt],Lt=et?[c,0,d]:[-c,0,-d],Ft=ee.vertex(Nt,Lt,0,0),ne=ee.vertexCount;for(let Jt=0;Jt<Kt;Jt++){const re=et?ce-1:0,oe=_e[re][Jt],pe=Math.hypot(oe[0],oe[1],oe[2])||1;let ue=Lt[0]*.65+oe[0]/pe*.35,Be=Lt[1]*.65+oe[1]/pe*.35,we=Lt[2]*.65+oe[2]/pe*.35;const Qt=Math.hypot(ue,Be,we)||1;ee.vertex($t[Jt],[ue/Qt,Be/Qt,we/Qt],0,0)}for(let Jt=0;Jt<Kt;Jt++){const re=(Jt+1)%Kt;et?ee.tri(Ft,ne+Jt,ne+re):ee.tri(Ft,ne+re,ne+Jt)}};te(Ut[0],!1),te(Ut[ce-1],!0)},y=(ee,Ut,Ae,ce,Kt,_e,De,Xe,te,$t,et,kt,ut)=>[k(ee,Ut,-Ae),k(ee,ce,-Kt),k(ee,_e,-De),k(ee,Xe,-te),k(ee,$t,-et),k(ee,kt,-ut),k(ee,kt,ut),k(ee,$t,et),k(ee,Xe,te),k(ee,_e,De),k(ee,ce,Kt),k(ee,Ut,Ae)],P=l>1.53,A=l<=1.47,G=P?.325:.295,j=.2,I=v*.5,_=g*.5,E=P?.24:.2,T=P?.92:.83,R=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const ee of[-1,1]){const Ut=ee*u,Ae=S(Ut)+G;for(const ce of[-1,1]){const Kt=ce*(I-.018),_e=Kt-ce*j,De=_t(e.x+c*Ut+p*_e,Ae,e.z+d*Ut+i*_e),Xe=_t(e.x+c*Ut+p*Kt,Ae,e.z+d*Ut+i*Kt);Zt(s,De,Xe,G,G,18);const te=Kt+ce*.016,$t=_e-ce*.035;Zt(f,_t(e.x+c*Ut+p*$t,Ae+.022,e.z+d*Ut+i*$t),_t(e.x+c*Ut+p*te,Ae+.022,e.z+d*Ut+i*te),G*1.13,G*1.09,16);const et=_t(e.x+c*Ut+p*(Kt-ce*.006),Ae,e.z+d*Ut+i*(Kt-ce*.006)),kt=_t(e.x+c*Ut+p*(Kt+ce*.015),Ae,e.z+d*Ut+i*(Kt+ce*.015));Zt(a,et,kt,G*.68,G*.6,16);const ut=_t(e.x+c*Ut+p*(Kt+ce*.022),Ae,e.z+d*Ut+i*(Kt+ce*.022));Zt(f,kt,ut,G*.22,G*.16,10)}}ns(f,z(-_+.14,_-.14,-I+.16,I-.16,E-.04),z(-_+.1,_-.1,-I+.1,I-.1,E+.08)),n.seed=e.seed;const C=_*.43,F=A||P?-_+.28:-_*.64,V=Mt(C,_-.22,.38),$=Mt(C,_-.16,.74),N=[y(-_,E+.1,I*.64,E+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),y(-_+.13,E+.03,I*.82,E+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),y(F,E,I*.89,E+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),y(Mt(F,C,.34),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),y(Mt(F,C,.72),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),y(C,E,I*.89,E+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),y(V,E+.01,I*.88,E+.07,I*.96,.51,I*.98,Mt(R,q,.3)-.05,I*.93,Mt(R,q,.28),I*.84,Mt(R,q,.24)+.048,I*.56),y($,E+.02,I*.84,E+.08,I*.92,.47,I*.94,Mt(R,q,.74)-.04,I*.88,Mt(R,q,.74)+.01,I*.78,Mt(R,q,.72)+.045,I*.5),y(_-.13,E+.04,I*.76,E+.1,I*.86,.44,I*.89,q-.02,I*.82,q+.025,I*.72,q+.04,I*.44),y(_,E+.09,I*.58,E+.15,I*.69,.41,I*.74,q-.07,I*.68,q-.03,I*.58,q-.015,I*.34)];w(n,N,!0);const H=_*.06,J=P?-_+.34:A?-_+.42:-_*.44,dt=Mt(J,H,.52),mt=P?-_+.14:A?-_+.16:-_*.64,Dt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ot=l-.06,he=(ee,Ut,Ae,ce,Kt,_e,De)=>[k(ee,Ut,-Kt),k(ee,Ae,-_e),k(ee,ce,-De),k(ee,ce,De),k(ee,Ae,_e),k(ee,Ut,Kt)],Et=Mt(T,Ot,.54),ae=Mt(Tt,Ct,.46)+.025;w(r,[he(mt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),he(Mt(mt,J,.65),T-.02,Mt(T,Ot,.48),Mt(T,Ot,.82),Tt*.94,ae*.94,Ct*.96),he(J+.06,T-.02,Et,Ot-.008,Tt,ae,Ct),he(dt,T-.02,Et+.01,Ot+.006,Tt,ae+.01,Ct+.008),he(H-.04,T-.02,Et,Ot-.01,Tt*.98,ae*.98,Ct*.98),he(Mt(H,Dt,.58),T-.02,Mt(T,Ot,.36),Mt(T,Ot,.56),Tt*.94,Tt*.86,Ct*.95),he(Dt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const xe=(ee,Ut,Ae,ce,Kt)=>[k(ee,Ut-.018,-ce),k(ee,Ut,-ce*.94),k(ee,Mt(Ut,Ae,.68),-Mt(ce,Kt,.55)),k(ee,Ae,-Kt),k(ee,Ae,Kt),k(ee,Mt(Ut,Ae,.68),Mt(ce,Kt,.55)),k(ee,Ut,ce*.94),k(ee,Ut-.018,ce)];w(n,[xe(J-.04,Ot-.018,l-.038,Ct*.98,jt*.92),xe(J+.18,Ot+.002,l-.006,Ct+.014,jt+.02),xe(dt,Ot+.012,l+.008,Ct+.018,jt+.025),xe(H-.16,Ot+.004,l-.008,Ct+.012,jt+.015),xe(H+.04,Ot-.02,l-.044,Ct*.97,jt*.9)],!0);for(const ee of[-1,1]){const Ut=ee*(Tt*.85),Ae=ee*(Ct*.96),ce=ee*(Tt*.96),Kt=ee*(Ct*.98);Zt(n,_t(...k(Dt,T-.01,Ut)),_t(...k(H,Ot,Ae)),.032,.026,8);const _e=Mt(J,H,.5);Zt(f,_t(...k(_e,T-.01,ce)),_t(...k(_e,Ot,Kt)),.03,.026,8),Zt(n,_t(...k(mt+.05,T-.01,ce)),_t(...k(J+.04,Ot,Kt)),.052,.042,8);const De=C-.16,Xe=_t(...k(De,T+.01,ee*(I*.91))),te=_t(...k(De-.03,T+.048,ee*(I+.1)));Zt(f,Xe,te,.016,.014,6);const $t=Math.min(ee*(I+.03),ee*(I+.14)),et=Math.max(ee*(I+.03),ee*(I+.14)),kt=Math.min(ee*(I+.045),ee*(I+.125)),ut=Math.max(ee*(I+.045),ee*(I+.125));ns(n,z(De-.08,De+.02,$t,et,T+.018),z(De-.06,De+.01,kt,ut,T+.095))}ns(f,z(_-.09,_-.002,-.44,.44,E+.08),z(_-.1,_+.004,-.4,.4,E+.18)),ns(f,z(_-.09,_+.005,-.33,.33,q-.155),z(_-.11,_-.008,-.3,.3,q-.055));for(const ee of[-1,1]){const Ut=ee*.33,Ae=ee*(I*.77),ce=ee*(I*.95),Kt=Math.min(Ut,Ae),_e=Math.max(Ut,Ae),De=q-.135,Xe=q-.048;ns(f,z(_-.11,_+.002,Kt,_e,De-.014),z(_-.13,_-.012,Kt,_e,Xe+.014));const te=ee>0?[k(_+.008,De,Ut),k(_-.045,De+.01,Ae)]:[k(_-.045,De+.01,Ae),k(_+.008,De,Ut)],$t=ee>0?[k(_-.012,Xe,Ut),k(_-.07,Xe+.015,Ae)]:[k(_-.07,Xe+.015,Ae),k(_-.012,Xe,Ut)];h.quad(te[1],te[0],$t[0],$t[1]);const et=k(_-.045,De+.01,Ae),kt=k(_-.23,De+.042,ce),ut=k(_-.07,Xe+.015,Ae),It=k(_-.26,Xe+.048,ce);ee>0?h.quad(kt,et,ut,It):h.quad(et,kt,It,ut);const Nt=ee*(I*.81),Lt=ee*(I*.965),Ft=W-.21,ne=W-.09,Jt=Math.min(Ut,Nt),re=Math.max(Ut,Nt);ns(f,z(-_-.006,-_+.08,Jt,re,Ft-.012),z(-_+.006,-_+.095,Jt,re,ne+.012));const oe=k(-_-.01,Ft,Ut),pe=k(-_+.042,Ft+.01,Nt),ue=k(-_+.01,ne,Ut),Be=k(-_+.064,ne+.01,Nt);ee>0?m.quad(oe,pe,Be,ue):m.quad(pe,oe,ue,Be);const we=k(-_+.23,Ft+.025,Lt),Qt=k(-_+.24,ne+.025,Lt);ee>0?m.quad(pe,we,Qt,Be):m.quad(we,pe,Be,Qt)}ns(f,z(-_-.002,-_+.09,-I*.6,I*.6,E+.08),z(-_+.008,-_+.1,-I*.64,I*.64,E+.17)),ns(h,z(_-.025,_+.01,-.23,.23,E+.16),z(_-.03,_+.008,-.23,.23,E+.255)),ns(h,z(-_-.01,-_+.025,-.23,.23,E+.2),z(-_-.008,-_+.03,-.23,.23,E+.295))}function Ar(t,o,e,n,r,s,a,f,h,m,g){const v=e(t),l=e(o.base.ironBlack),c=e(o.tyre),d=-a,p=s,i=g??At(n,r),u=f*.5,b=h*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=n+s*S*(u-.16)+d*k*(b-.16),w=r+a*S*(u-.16)+p*k*(b-.16);Zt(c,_t(z-s*.03,i+.1,w-a*.03),_t(z+s*.03,i+.1,w+a*.03),.1,.1,8)}const x=(S,k,z)=>[n+s*S+d*z,i+k,r+a*S+p*z];ns(v,[x(-u+.07,.18,-b+.07),x(u-.07,.18,-b+.07),x(u-.07,.18,b-.07),x(-u+.07,.18,b-.07)],[x(-u+.02,m-.16,-b+.02),x(u-.02,m-.16,-b+.02),x(u-.02,m-.16,b-.02),x(-u+.02,m-.16,b-.02)]),Y0(v,n,r,s,a,-u-.02,u+.02,-b-.02,b+.02,i+m-.16,i+m-.08),ns(v,[x(-u,m-.08,-b),x(u,m-.08,-b),x(u,m-.08,b),x(-u,m-.08,b)],[x(-u+.1,m,-b+.08),x(u-.1,m,-b+.08),x(u-.1,m,b-.08),x(-u+.1,m,b-.08)]);for(const S of[-1,1])Zt(l,_t(n+s*S*(u-.02),i+m*.56,r+a*S*(u-.02)),_t(n+s*S*(u+.07),i+m*.56,r+a*S*(u+.07)),.032,.028,6);Y0(l,n,r,s,a,-u*.6,u*.6,b+.01,b+.05,i+m-.14,i+m-.1)}function Kp(t,o,e,n,r,s){const a=o(t.greenIgloo),f=o(t.base.ironBlack),h=o(t.base.steel),m=At(e,n);Zt(f,_t(e,m-.08,n),_t(e,m+.1,n),.74,.72,12);const g=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<g.length;d++)Zt(a,_t(e,m+g[d][0],n),_t(e,m+g[d+1][0],n),g[d][1],g[d+1][1],12);Zt(h,_t(e,m+1.63,n),_t(e,m+1.78,n),.06,.04,8);const v=Math.hypot(r,s)||1,l=r/v,c=s/v;Zt(f,_t(e+l*.56,m+1.16,n+c*.56),_t(e+l*.69,m+1.2,n+c*.69),.14,.13,10)}function Jp(t,o,e,n,r,s){const a=o(t.base.timberBench),f=o(t.base.ironBlack),h=At(e,n),m=Math.hypot(r,s)||1,g=r/m,l=s/m,c=-g,d=1.55;for(let p=0;p<4;p++){const i=-.15+p*.105;Y0(a,e,n,l,c,-d*.5,d*.5,i-.044,i+.044,h+.425,h+.458)}for(let p=0;p<3;p++){const i=-.22-p*.025,u=h+.54+p*.115;Y0(a,e,n,l,c,-d*.5,d*.5,i-.016,i+.016,u,u+.088)}for(const p of[-d*.5+.14,d*.5-.14])Y0(f,e,n,l,c,p-.024,p+.024,.15,.2,h-.08,h+.44),Y0(f,e,n,l,c,p-.024,p+.024,-.25,-.2,h-.08,h+.86),Y0(f,e,n,l,c,p-.02,p+.02,-.22,.19,h+.39,h+.43),Y0(f,e,n,l,c,p-.022,p+.022,-.22,.18,h+.61,h+.645),Y0(f,e,n,l,c,p-.018,p+.018,.14,.18,h+.43,h+.62)}function Qp(t,o,e,n,r,s){const a=o(t.base.steel),f=o(t.base.ceramicWhite),h=o(t.base.ironBlack),m=o(t.carGlass),g=At(e,n),v=Math.hypot(r,s)||1,l=r/v,c=s/v,d=c,p=-l,i=3.25;Zt(a,_t(e,g-.15,n),_t(e,g+i,n),.042,.036,10);const u=g+.84,b=g+2.28;Y0(a,e,n,d,p,-.37,.37,.04,.072,u-.02,b+.02),Y0(f,e,n,d,p,-.34,.34,.072,.08,u,b),Y0(f,e,n,d,p,-.34,.34,.032,.04,u,b),Y0(h,e,n,d,p,-.055,.055,.02,.14,g+2.7,g+2.79);const x=g+i;Zt(h,_t(e,x-.02,n),_t(e+l*.42,x+.13,n+c*.42),.034,.028,6);const S=e+l*.44,k=n+c*.44,z=x+.14,w=(y,P,A)=>[S+d*y+l*A,z+P+A*.3,k+p*y+c*A];ns(h,[w(-.14,-.025,-.34),w(.14,-.025,-.34),w(.14,-.025,.34),w(-.14,-.025,.34)],[w(-.14,.025,-.34),w(.14,.025,-.34),w(.14,.025,.34),w(-.14,.025,.34)]),ns(m,[w(-.12,.025,-.31),w(.12,.025,-.31),w(.12,.025,.31),w(-.12,.025,.31)],[w(-.12,.034,-.31),w(.12,.034,-.31),w(.12,.034,.31),w(-.12,.034,.31)]),ns(f,[w(-.1,-.034,.02),w(.1,-.034,.02),w(.1,-.034,.3),w(-.1,-.034,.3)],[w(-.1,-.024,.02),w(.1,-.024,.02),w(.1,-.024,.3),w(-.1,-.024,.3)])}function tu(t,o,e,n,r,s){const a=o(t.base.steel),f=o(t.disabledBlue),h=o(t.sign("wheelchair")),m=At(e,n),g=Math.hypot(r,s)||1,v=r/g,l=s/g,c=l,d=-v,p=2.15;Zt(a,_t(e,m-.14,n),_t(e,m+p,n),.032,.03,12);const i=.25,u=m+p-.5,b=m+p;Y0(a,e,n,c,d,-i,i,.024,.042,u,b),Y0(f,e,n,c,d,-.242,i-.008,.042,.05,u+.008,b-.008);const x=(k,z,w)=>[e+c*k+v*w,z,n+d*k+l*w],S=i-.008;h.quadUV(x(-S,u+.008,.052),x(S,u+.008,.052),x(S,b-.008,.052),x(-S,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function eu(t,o){var m;const e=Yt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),f=o(t.leaf),h=Ec(e,.55,(g,v,l,c,d)=>Zt(n,g,v,l,c,d),(g,v,l,c,d,p,i)=>Dc(f,g,v,l,c,d,p,i));{const[g,v]=sc,l=.16;S2(a,f,e,g,v,4.45,.85,.78,36,l,.14,.4);const c=ln.island.tallPalm;an(r,s,f,e,c.x,c.z,c.height,18);const d=ln.island.euphorbia;Bp(n,s,e,d.x,d.z,d.height,l);for(const p of ln.island.plants){const[i,u]=p.at;Ta(r,s,f,e,i,u,p.scale,l)}for(const[p,i,u]of[[g+1.55,v-1.25,.95],[g-1.35,v+1.85,.85],[g+2,v+.15,.8]])vi(n,f,e,p,i,u,l)}{const g=ln.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<Y1.length;z++){const[w,y]=Y1[z],P=(m=g[z])==null?void 0:m.at,A=Number.isFinite(w)?w:P?P[0]:-80,G=Number.isFinite(y)?y:P?P[1]:-30;an(r,s,f,e,A,G,v[z%v.length],16)}Up(a,f,e);const l=va.junctionLawn,[c,d]=z0(l.pollardedTree.s,l.pollardedTree.o);Hp(n,e,c,d);{const[z,w]=z0(129.6,-6.4),y=At(z,w),P=(_,E,T)=>_t(z+_,y+E,w+T);Co(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const _ of G){const E=M(e,.95,1.35),T=A.clone().add(_t(Math.cos(_)*E*.55,M(e,.45,.72),Math.sin(_)*E*.55)),R=A.clone().add(_t(Math.cos(_)*E,M(e,.95,1.32),Math.sin(_)*E));Co(n,[A,T,R],[.095,.062,.028],8,2),ja(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=M(e,-.25,.85),F=Math.cos(C),V=_t(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),$=R.clone().addScaledVector(V,M(e,.12,.58)),N=M(e,.24,.36);no(f,$,V,N,N*.58,M(e,-1,1),.03,M(e,.38,.78))}}ja(a,z,y+3.2,w,.92,.42,.92,10,6);for(let _=0;_<26;_++){const E=_*2.39996+e()*.35,T=M(e,.15,1.45),R=_t(z+Math.cos(E)*T,y+M(e,2.85,3.68),w+Math.sin(E)*T),q=_t(Math.cos(E)*.75,M(e,.1,.85),Math.sin(E)*.75),W=M(e,.24,.38);no(f,R,q,W,W*.56,M(e,-1.1,1.1),.03,M(e,.4,.8))}const[j,I]=z0(129.1,-7.2);qa(s,f,e,j,I,.52)}const[p,i]=z0(l.featheryTree.s,l.featheryTree.o);rn(n,f,e,p,i,4.6,2.1,.34,.74,.18,5);const[u,b]=z0(l.birdOfParadise.s,l.birdOfParadise.o);qa(s,f,e,u,b,.8);const[x,S]=va.junctionLantern.at,k=Math.max(.14,gi(x,S)+.055-At(x,S));P2(t,o,x,S,va.junctionLantern.height,k);for(const z of ln.westStripTrees.items){const[w,y]=z.at,P=gi(w,y);z.kind==="palm"?an(r,s,f,e,w,y,9.4*z.scale,16,P):rn(n,f,e,w,y,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,w]of[[10,24],[32,46],[54,68],[82,95]])Pr(a,n,f,e,[gn(z,3.65),gn(w,3.65)],.55,.65,!1,0,.16,.38,gi)}{const g=o(t.plaster),v=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,d=-41.25,p=7.75,[i,u]=lo(0,0),[b,x]=lo(0,-1),S=Math.hypot(b-i,x-u)||1,k=(b-i)/S,z=(x-u)/S,w=(E,T)=>{const R=Math.abs(T-E),q=[],W=Math.max(2,Math.round(R/4));for(let N=0;N<=W;N++)q.push(lo(Mt(E,T,N/W),p));Ka(a,f,e,q,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,F=T-.4;if(F<=C)return;const $=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<$;N++){const H=$>1?N/($-1):.5,J=Mt(C,F,H),dt=N===0||N===$-1,mt=dt?.04:M(e,0,.16),[Dt,Tt]=lo(J,p+mt),Ct=5.1+.55*Math.sin(J*.14+.5)+.32*Math.cos(J*.33)+M(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ot=dt?.6:M(e,.6,.7);Xp(a,f,e,Dt,Tt,jt,Ot,k,z)}};w(-98,c-.38),w(d+.38,-11.2);{const E=lo(c,p),T=lo(d,p),R=T[0]-E[0],q=T[1]-E[1],W=Math.hypot(R,q)||1,C=R/W,F=q/W,V=lo((c+d)*.5,p),$=At(V[0],V[1]);for(const H of[c-.18,d+.18]){const[J,dt]=lo(H,p-.1),mt=At(J,dt);Y0(g,J,dt,C,F,-.18,.18,-.2,.2,mt-.16,mt+2.28),Y0(g,J,dt,C,F,-.22,.22,-.24,.24,mt+2.28,mt+2.36)}const N=9;for(let H=0;H<N;H++){const J=Mt(-W*.48,W*.48,H/N),dt=Mt(-W*.48,W*.48,(H+.86)/N);Y0(v,V[0],V[1],C,F,J,dt,-.028,.028,$+.05,$+2.02)}Y0(v,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+.35,$+.47),Y0(v,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+1.56,$+1.68),Y0(l,V[0],V[1],C,F,W*.34,W*.46,-.06,.06,$+1.02,$+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,T,R,q]of y)Op(n,f,e,E,T,R,q,.34);for(const E of ln.eastRoadTrees.items.slice(0,4)){const[T,R]=E.at;rn(n,f,e,T,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];an(r,s,f,e,P,A,11.2,18,At(P,A)+.195);const[G,j]=lo(3.45,-5.6),[I,_]=lo(8.2,-4.4);an(r,s,f,e,G,j,11.8,18),an(r,s,f,e,I,_,10.6,16)}{const g=os.parterre.corners,[v,l,c,d]=g,p=(v[0]+l[0]+c[0]+d[0])/4,i=(v[1]+l[1]+c[1]+d[1])/4,u=l[0]-v[0],b=l[1]-v[1],x=Math.hypot(u,b)||1,S=u/x,k=b/x,z=d[0]-v[0],w=d[1]-v[1],y=Math.hypot(z,w)||1,P=z/y,A=w/y,G=x*.5,j=y*.5,I=(te,$t)=>[p+S*te+P*$t,i+k*te+A*$t],_=os.parterre.hedge.inset,E=G-_,T=j-_,R=-j+1.2;Pr(a,n,f,e,[I(-E,R),I(E,R),I(E,T),I(-E,T)],.55,.65,!0,.04,.14,.36,At,[2*E,2*T,2*E,2*T]);const[q,W]=os.parterre.fountain.centre;S2(a,f,e,q,W,os.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const te of[-1,1])for(const $t of[-1,1]){const et=[I(te*(E-1.15),$t*(T-1.25)),I(te*.9,$t*(T-1.25)),I(te*.9,$t*3.8),I(te*(E-1.15),$t*1.6)];Pr(a,n,f,e,et,.32,.44,!0,.04,.14,.38);const[kt,ut]=I(te*(E-2),$t*(T-2.3));h.shrub(_t(kt,At(kt,ut)-.1,ut),te*2+$t,.52,.55,1.68)}const[C,F]=os.parterre.nwCorner.topiaryAt,V=At(C,F);Zt(n,_t(C,V-.14,F),_t(C,V+.55,F),.13,.1,8),Zt(a,_t(C,V+.42,F),_t(C,V+1.38,F),.56,.54,12);for(let te=0;te<18;te++){const $t=te/18*Math.PI*2,et=V+.48+te%3*.32;pc(n,f,e,_t(C,et,F),_t(Math.cos($t),.25,Math.sin($t)).normalize(),.52,.22,.12,4,.12,.34)}const[$,N]=os.parterre.nwCorner.yuccaAt;vi(n,f,e,$,N,.72);const H=.18;Ka(a,f,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,H,.12,.38,2),Ka(a,f,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,H,.12,.38,2);for(const te of ln.southEnd.plants){const[$t,et]=te.at;te.kind==="norfolk_pine"?Yp(n,a,f,e,$t,et,13.5):te.kind==="fan_palm"?Ta(r,s,f,e,$t,et,te.scale,H):te.kind==="bird_of_paradise"?qa(s,f,e,$t,et,te.scale*1.12,H):an(r,s,f,e,$t,et,9.2*te.scale,16,At($t,et)+H)}qa(s,f,e,-47.4,32.2,1.18,H),qa(s,f,e,-48.6,33.3,1.05,H),Ta(r,s,f,e,-49.7,33.6,.88,H),Ta(r,s,f,e,-55.4,34.6,.86,H),vi(n,f,e,-47,32.5,.78,H);const mt=os.courtyard;rn(n,f,e,mt.shadeTree.at[0],mt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),an(r,s,f,e,mt.officePalm.at[0],mt.officePalm.at[1],10.6,16);for(const te of mt.southPalms)Ta(r,s,f,e,te.at[0],te.at[1],te.scale);const[Dt,Tt]=wo.binYard.front,Ct=Tt[0]-Dt[0],jt=Tt[1]-Dt[1],Ot=Math.hypot(Ct,jt)||1,he=Ct/Ot,Et=jt/Ot,ae=-.8547,xe=.5191,ee=(te,$t)=>[Dt[0]+he*te+ae*$t,Dt[1]+Et*te+xe*$t],Ut=At((Dt[0]+Tt[0])*.5,(Dt[1]+Tt[1])*.5),Ae=Ut+2.72;for(const[te,$t]of[[3.75,.34],[10.4,-.32]]){const[et,kt]=ee(te,$t),[ut,It]=ee(te+.15,$t*.6),[Nt,Lt]=ee(te+.3,.02),Ft=_t(et,At(et,kt)-.16,kt),ne=_t(ut,Ut+1.35,It),Jt=_t(Nt,Ae+.12,Lt);Co(n,[Ft,ne,Jt],[.09,.068,.05],10,2)}{const[$t,et]=ee(.25,.04);let kt=_t($t,Ae+.12,et);for(let ut=1;ut<=12;ut++){const It=Mt(.25,13.85,ut/12),[Nt,Lt]=ee(It,.05+.08*Math.sin(It*1.1)),Ft=_t(Nt,Ae+.12+.07*Math.cos(It*1.4),Lt);Zt(n,kt,Ft,.042,.034,6),kt=Ft}}const ce=36;for(let te=0;te<ce;te++){const $t=te/(ce-1),et=Mt(.28,13.82,$t),[kt,ut]=ee(et,.1+.07*Math.sin(et*1.35)),It=Math.exp(-Math.pow((et-4.8)/2.6,2))*.14,Nt=.8+.15*Math.sin(et*.85+.3)+.1*Math.cos(et*1.95-.6)+It+M(e,-.05,.05),Lt=Math.max(.62,Math.min(1.12,Nt)),Ft=M(e,.44,.62);ja(a,kt+ae*.06,Ae+Lt*.36,ut+xe*.06,.34,Lt*.42,.34,8,5);for(let Jt=0;Jt<32;Jt++){const re=Jt*2.39996+e()*.45,oe=M(e,-.12,.96),pe=Math.cos(oe),ue=_t(Math.cos(re)*pe,Math.sin(oe),Math.sin(re)*pe),Be=M(e,-.34,.34),we=M(e,-.32,Ft*.82),Qt=M(e,.02,Lt*.92),Le=_t(kt+he*Be+ae*we,Ae+Qt,ut+Et*Be+xe*we),e0=Jt%6===0,Ke=e0?M(e,.12,.17):M(e,.14,.2);no(f,Le,ue,Ke,Ke*M(e,.62,.78),M(e,-1.3,1.3),Ke*.13,e0?M(e,1.06,1.44):M(e,.22,.62))}const ne=.44+.08*Math.sin(et*1.4+.9)+M(e,-.05,.06);for(let Jt=0;Jt<16;Jt++){const re=(Jt+M(e,.05,.95))/16,oe=-re*ne,pe=Mt(.4,.16,re)+M(e,-.05,.07),ue=M(e,-.26,.26),Be=_t(kt+he*ue+ae*pe,Ae+.14+oe,ut+Et*ue+xe*pe),we=_t(ae*M(e,.32,.78)+he*M(e,-.45,.45),M(e,-.96,-.22),xe*M(e,.32,.78)+Et*M(e,-.45,.45)),Qt=Jt%6===1,Le=Qt?M(e,.11,.16):M(e,.13,.19);no(f,Be,we,Le,Le*M(e,.6,.76),M(e,-1.1,1.1),Le*.13,Qt?M(e,1.06,1.44):M(e,.22,.6))}for(let Jt=0;Jt<7;Jt++){const re=(Jt+.5)/7,oe=_t(kt-ae*M(e,.18,.36)+he*M(e,-.22,.22),Ae+.14-re*.36,ut-xe*M(e,.18,.36)+Et*M(e,-.22,.22)),pe=_t(-ae*.55+he*M(e,-.35,.35),M(e,-.75,.15),-xe*.55+Et*M(e,-.35,.35)),ue=Jt===0,Be=M(e,.13,.19);no(f,oe,pe,Be,Be*.68,M(e,-1,1),Be*.12,ue?M(e,1.08,1.42):M(e,.24,.56))}}const Kt=wo.binStoreDetails.front.shrub;Pr(a,n,f,e,[ee(Kt.from,.48),ee(Kt.to,.48)],Kt.depth,Kt.height,!1,0,.12,.34);const _e=wo.binStoreDetails.front.planter,[De,Xe]=ee(_e.t,.375);h.shrub(_t(De,Ut+.42,Xe),9.1,_e.plantHeight,.42,1.24)}{const[g,v]=Zo.barriers;I2(t,o,g.pivot,g.restPost,0),g.bollard&&A2(t,o,g.bollard[0],g.bollard[1],.87),I2(t,o,v.pivot,v.restPost,68);const[l,c]=ps.lantern.at;P2(t,o,l,c,3.55,.05);{const Kt=cn.frame.origin,_e=cn.frame.toward,De=i0(Kt,[_e[0]-Kt[0],_e[1]-Kt[1]]),Xe=(te,$t)=>pt(De,te,1.25);Ka(a,f,e,[Xe(.85),Xe(3.55),Xe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Kt=ps.juanGrisMouth.planter,[_e,De]=Kt.at,Xe=At(_e,De);h.climber(_t(_e,Xe+Kt.height-.12,De),_t(_e-.15,Xe+1.05,De-.1),_t(_e-.42,Xe+1.78,De-.2),1.26);for(let te=0;te<26;te++){const $t=te/26,et=_t(_e-$t*.48+M(e,-.18,.18),Xe+Kt.height+.16+$t*1.18,De-$t*.22+M(e,-.12,.18)),kt=_t(M(e,-.6,.6),M(e,-.35,.75),M(e,.2,.9)),ut=te%4===0,It=ut?M(e,.11,.16):M(e,.12,.18);no(f,et,kt,It,It*.68,M(e,-1.1,1.1),.02,ut?M(e,1.06,1.44):M(e,.24,.58))}}{rn(n,f,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Kt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[_e,De]=ps.juanGrisMouth.plaque.face;for(let te=0;te+1<Kt.length;te++){const $t=Kt[te],et=Kt[te+1],kt=4;for(let ut=0;ut<kt;ut++){const It=(ut+.5)/kt,Nt=Mt($t[0],et[0],It)-_e*.14,Lt=Mt($t[1],et[1],It)-De*.14,Ft=At(Nt,Lt)+1.96;ja(a,Nt,Ft+.18,Lt,.28,.22,.28,7,4);for(let ne=0;ne<19;ne++){const Jt=ne%4===0,re=_t(Nt+M(e,-.35,.35)+_e*M(e,-.22,.28),Ft+M(e,-.22,.52),Lt+M(e,-.35,.35)+De*M(e,-.22,.28)),oe=_t(_e*M(e,-.2,.85)+M(e,-.4,.4),M(e,-.45,.85),De*M(e,-.2,.85)+M(e,-.4,.4)),pe=Jt?M(e,.12,.17):M(e,.13,.2);no(f,re,oe,pe,pe*.7,M(e,-1.2,1.2),pe*.12,Jt?M(e,1.06,1.44):M(e,.22,.6))}}}const Xe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[te,$t,et]of Xe)an(r,s,f,e,te,$t,et,16);rn(n,f,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),rn(n,f,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,p=.22;for(const Kt of ps.planting){const[_e,De]=Kt.at;Kt.kind==="bird_of_paradise"?qa(s,f,e,_e,De,Kt.scale,d):Kt.kind==="cycad"?Ta(r,s,f,e,_e,De,Kt.scale*.65,d):Kt.kind==="feathery_tree"?rn(n,f,e,_e,De,5.4*Kt.scale,2.3*Kt.scale,.32,.68,.17,4,At(_e,De)+d):Kt.kind==="bougainvillea"&&h.shrub(_t(_e,At(_e,De)+p-.04,De),_e,1.2*Kt.scale,.85*Kt.scale,1.28)}{const Kt=J2.surfaces.find(te=>te.id==="picasso-entry-planter"),_e=(Kt==null?void 0:Kt.outline)??[],De=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Xe=o(t.base.bark);for(const[te,$t,et]of De){const kt=At(te,$t)+p;ja(Xe,te,kt+.02,$t,et*.92,.075,et*.92,8,4),ja(a,te,kt+et*.32,$t,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const It=ut*2.39996+e()*.5,Nt=et*M(e,.1,.95),Lt=kt+M(e,.05,et*.88),Ft=_t(te+Math.cos(It)*Nt,Lt,$t+Math.sin(It)*Nt),ne=_t(Math.cos(It)*M(e,.35,.95),M(e,.25,.95),Math.sin(It)*M(e,.35,.95)),Jt=ut%5===0,re=Jt?M(e,.09,.14):M(e,.11,.18);no(f,Ft,ne,re,re*.72,M(e,-1.1,1.1),.02,Jt?M(e,1.08,1.44):M(e,.16,.56))}}for(const[te,$t]of _e){const et=Mt(te,-112,.28),kt=Mt($t,-64.3,.28);if(Math.hypot(et- -111.8,kt- -64.1)<.42)continue;const ut=At(et,kt)+p;for(let It=0;It<8;It++){const Nt=It*2.39996+e()*.4,Lt=_t(et+Math.cos(Nt)*.14,ut+M(e,.04,.18),kt+Math.sin(Nt)*.14),Ft=_t(Math.cos(Nt)*.7,M(e,.3,.9),Math.sin(Nt)*.7),ne=M(e,.1,.16);no(f,Lt,Ft,ne,ne*.7,M(e,-1,1),.018,It===0?M(e,1.1,1.42):M(e,.18,.54))}}}for(const Kt of ph)Zp(t,o,Kt);const[i,u]=Zo.southRow.points,b=i0(i,[u[0]-i[0],u[1]-i[1]]),[x,S]=pt(b,6.35,2.05);tu(t,o,x,S,-b.cx,-b.cz);const[k,z]=pt(b,-1.55,1.85);A2(t,o,k,z,.87);const[w,y]=os.parterre.nwCorner.benchAt;Jp(t,o,w,y,-.85,.52);const[P,A]=os.parterre.nwCorner.signAt;Qp(t,o,P,A,-.52,-.85);const[G,j]=wo.binYard.front,I=j[0]-G[0],_=j[1]-G[1],E=Math.hypot(I,_)||1,T=I/E,R=_/E,q=wo.frame.east,W=At((G[0]+j[0])*.5,(G[1]+j[1])*.5)+.02,C=wo.binStoreDetails.containers,[F,V,$]=C.size;for(let Kt=0;Kt<C.count;Kt++){const _e=Mt(C.from,C.to,Kt/Math.max(1,C.count-1)),De=G[0]+T*_e+q[0]*C.inward,Xe=G[1]+R*_e+q[1]*C.inward;Ar(t.yellowBin,t,o,De,Xe,T,R,F,V,$,W)}{const Kt=o(t.base.ironBlack),_e=o(t.base.ceramicWhite),De=wo.binStoreDetails.inside.lantern,Xe=-11.5+De.fromNorthWall,[te,$t]=lo(Xe,-.14),[et,kt]=lo(Xe,-.14-De.out),ut=Math.min(W+De.y,W+2.35);Y0(Kt,te,$t,T,R,-.05,.05,-.02,.02,ut-.34,ut+.08),Zt(Kt,_t(te,ut,$t),_t(et,ut,kt),.018,.016,6),Zt(Kt,_t(te,ut-.3,$t),_t(Mt(te,et,.72),ut,Mt($t,kt,.72)),.013,.012,5),Zt(Kt,_t(et,ut,kt),_t(et,ut+.08,kt),.04,.1,6),Zt(_e,_t(et,ut+.08,kt),_t(et,ut+.32,kt),.1,.15,6),Zt(Kt,_t(et,ut+.32,kt),_t(et,ut+.48,kt),.19,.02,6)}const N=[-34.24,9.81],H=[-5.33,43.75],J=Math.hypot(H[0]-N[0],H[1]-N[1])||1,dt=(H[0]-N[0])/J,mt=(H[1]-N[1])/J,Dt=-mt,Tt=dt,Ct=(Kt,_e)=>[N[0]+dt*Kt+Dt*_e,N[1]+mt*Kt+Tt*_e];for(const Kt of[17.4,19.3]){const[_e,De]=Ct(Kt,1.05);Kp(t,o,_e,De,Dt,Tt)}const[jt,Ot]=Ct(21.4,1);Ar(t.disabledBlue,t,o,jt,Ot,dt,mt,1.32,1.04,1.44);const[he,Et]=Ct(23.1,1);Ar(t.yellowBin,t,o,he,Et,dt,mt,1.32,1.04,1.44);const[ae,xe,ee]=D1.containers.size,Ut=Math.atan2(49.6-48.9,-6.6- -8),Ae=Math.cos(Ut),ce=Math.sin(Ut);for(const[Kt,_e]of D1.containers.centres)Ar(t.greyBin,t,o,Kt,_e,Ae,ce,ae,xe,ee);{const[Kt,_e]=Li,De=At(Kt,_e),Xe=o(t.blueBollard),te=o(t.base.ironBlack);uc(te,Kt,De,_e,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const $t=.78,et=.136;uc(Xe,Kt,De,_e,[[et,.015],[et,$t*.36],[et,$t*.52],[et,$t*.64],[et,$t*.8],[et,$t-.048],[et*.94,$t-.024],[et*.72,$t-.008],[et*.36,$t],[0,$t+.004]],20,1,$t);const kt=xn.eastTerrace.ring,ut=kt[3],It=kt[4],Nt=It[0]-ut[0],Lt=It[1]-ut[1],Ft=Math.hypot(Nt,Lt)||1,ne=Nt/Ft,Jt=Lt/Ft,re=-Jt,oe=ne,pe=(At(ut[0],ut[1])+At(It[0],It[1]))*.5,ue=pe+3.6,Be=[.81,.84,.87,.9,.93,.955,.98];for(let Ie=0;Ie<Be.length;Ie++){const Te=Be[Ie],We=ut[0]+Nt*Te+re*1.45,Je=ut[1]+Lt*Te+oe*1.45,Ce=_t(We,ue+M(e,.05,.28),Je),Oe=M(e,.85,1.55),Pt=M(e,.25,.82),Xt=M(e,-.4,.4),ze=_t(We+re*Oe*.52+ne*Xt*.5,Ce.y-Pt*.32,Je+oe*Oe*.52+Jt*Xt*.5),Ge=_t(We+re*Oe+ne*Xt,Math.max(pe+2.65,Ce.y-Pt),Je+oe*Oe+Jt*Xt);Co(n,[Ce,ze,Ge],[.016,.01,.005],6,2);for(let me=0;me<18;me++){const de=.16+.84*(me/17),a0=de<.5?Ce.clone().lerp(ze,de*2):ze.clone().lerp(Ge,(de-.5)*2),s0=me%2===0?1:-1,r0=_t(re*M(e,.45,.9)+ne*s0*M(e,.25,.72),M(e,-.75,.15),oe*M(e,.45,.9)+Jt*s0*M(e,.25,.72)),y0=M(e,.12,.19);no(f,a0,r0,y0,y0*M(e,.24,.34),M(e,-.9,.9),.014,M(e,.34,.68))}}{const Ie=ut[0]+Nt*.68-re*2.8,Te=ut[1]+Lt*.68-oe*2.8;rn(n,f,e,Ie,Te,7.6,2.5,.1,.34,.24,5)}const we=Ei.points,Qt=we[1],Le=we[2],e0=Le[0]-Qt[0],Ke=Le[1]-Qt[1],v0=Math.hypot(e0,Ke)||1,se=e0/v0,be=Ke/v0,Ee=be,ke=-se,Re=1.95;for(let Ie=0;Ie<12;Ie++){const Te=Mt(.42,.94,Ie/11),We=Qt[0]+e0*Te-Ee*.48,Je=Qt[1]+Ke*Te-ke*.48,Oe=At(We,Je)+Re,Pt=M(e,.32,.86),Xt=_t(We+Ee*.26,Oe+Pt*.55,Je+ke*.26);Zt(n,_t(We,Oe-.5,Je),Xt,.022,.01,5);for(let ze=0;ze<14;ze++){const Ge=ze*2.39996+e()*.5,me=_t(We+se*M(e,-.35,.35)+Ee*M(e,-.05,.42),Oe+M(e,-.04,Pt),Je+be*M(e,-.35,.35)+ke*M(e,-.05,.42)),de=_t(Ee*M(e,.2,.85)+se*Math.cos(Ge)*.55,M(e,.15,.95),ke*M(e,.2,.85)+be*Math.cos(Ge)*.55),a0=ze===0&&Ie%2===0,s0=M(e,.11,.18);no(f,me,de,s0,s0*M(e,.42,.64),M(e,-1,1),.018,a0?M(e,1.08,1.42):M(e,.18,.58))}}}}}function ou(t,o){const e=new So;e.name="X3";const n=Fp(t),r=new Map;function s(a){let f=r.get(a);return f||(f=new Fe,r.set(a,f)),f}Cp(n,s,o),Wp(n,s),eu(n,s);for(const[a,f]of r){if(f.vertexCount===0)continue;const h=new d0(f.build(),a);h.receiveShadow=!0,h.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",h.name="X3-"+(a.name||"mesh"),e.add(h)}return e}function su(t,o){const e=Yt(2446),n=o(t.bark),r=o(Ue({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=Ec(e,.65,(l,c,d,p,i)=>Zt(n,l,c,d,p,i),(l,c,d,p,i,u,b)=>{const x=new at(-Math.sin(c),0,Math.cos(c)).multiplyScalar(p*.5),S=l.clone().add(new at(Math.cos(c)*d,i-u,Math.sin(c)*d)),k=l.clone().lerp(S,.48);k.y+=u*.26,r.seed=b,r.quad(N0(l),N0(k.clone().add(x)),N0(S),N0(k.sub(x)))}),{pollardedTree:a,floweringShrub:f,lantern:h}=va.furtherNorthLawn,m=f0(a.s,a.o,k0+1.78);Zt(n,f0(a.s,a.o,k0),m,.21,.16,9);for(let l=0;l<7;l++){const c=f0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),k0+2.25+e()*.44);Zt(n,m,c,.11,.064,8),s.shrub(c,l,.42,.21)}s.shrub(f0(f.s,f.o,k0),f.s,f.height,f.radius,1.2);for(const l of[-1,1])s.climber(f0(104.2+l*.83,-4.35,k0),f0(104.2+l*.76,-4.38,1.43),f0(104.2+l*1.63,-4.39,1.83),1.25);const g=o(t.ironGreen);Zt(g,f0(h.s,h.o,k0),f0(h.s,h.o,h.height+k0),.048,.033,10),Zt(g,f0(h.s,h.o,h.height+k0),f0(h.s,h.o,h.height+k0+.08),.09,.2,8),Zt(o(t.ceramicWhite),f0(h.s,h.o,h.height+k0+.08),f0(h.s,h.o,h.height+k0+.35),.15,.21,8),Zt(g,f0(h.s,h.o,h.height+k0+.35),f0(h.s,h.o,h.height+k0+.55),.26,.017,8);const v=o(t.timberGreen);for(const l of va.candelabraCacti.items){const c=f0(l.s,l.o,.88);Zt(n,f0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const p=d*2.4,i=(.12+.32*e())*l.spread,u=l.s+Math.cos(p)*i,b=l.o+Math.sin(p)*i*.68,x=f0(u,b,1.5+e()*.61),S=f0(u,b,l.height-.9*e());Zt(v,c,x,.105,.086,6),Zt(v,x,S,.091,.045,6);const k=f0(u+.19*Math.cos(p),b+.19*Math.sin(p),x.y+.35);Zt(v,x,k,.071,.056,6),Zt(v,k,f0(u+.19*Math.cos(p),b+.19*Math.sin(p),S.y-.26),.055,.027,6)}}return s}function nu(t,o){const e=new So;e.name="E1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Fe),n.get(d)}function s(d,p,i){const[u,b]=z0(d,p);return[u,i,b]}function a(d,p,i,u,b,x,S,k=S){Fo(r(d),[s(p,u,S),s(p,b,S),s(i,b,k),s(i,u,k)],0,x)}const f=r(o),h=[[Ha,0],[Ha+.5,-.012],[90.8,-.012],[93.1,k0-.014],[o1,k0-.014]];for(let d=1;d<h.length;d++){const[p,i]=h[d-1],[u,b]=h[d];f.quad(s(p,-6,0),s(p,-5,i),s(u,-5,b),s(u,-6,0)),f.quad(s(p,-5,i),s(p,2,i),s(u,2,b),s(u,-5,b)),f.quad(s(p,2,i),s(p,3,0),s(u,3,0),s(u,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const m=Jh();a(m,Ha,z1,-.95,.95,-.4,0),a(m,z1,R1,S1,.95,-.4,0,k0);for(const[d,p]of[z1,ha[1],ha[0]].entries()){const i=[ha[1],ha[0],R1][d],u=Na((p+i)/2,-.4);a(t.stucco,p,i,-.95,S1,-.4,u-.032);const b=d===2?i:i-.085;a(m,p,b,-.95,S1,u-.032,u),b<i&&a(t.junctionStone,b,i,-.95,S1,u-.032,u)}a(m,R1,96.6,-.95,.95,-.4,k0),a(m,94.6,96.6,-2,-.95,-.4,k0),a(m,96.6,o1,-.95,.95,-.4,k0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,k0);const g=Yc.gardenWall;a(t.stucco,...Da(g.s),-4.76,-4.54,-.4,k0+g.heightStart,k0+g.heightEnd),a(t.stucco,...Da(g.s),-4.23,-4.07,-.4,k0+.15,k0+.38),a(t.stucco,Ha,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Na(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let p=0;p<8;p++)a(t.timber,d-.45+p*.114,d-.344+p*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const p=g.door.s-.575+d*.048,i=u=>Math.sqrt(Math.max(0,u*u-(p+.024-g.door.s)**2));a(t.painted,p,p+.048,-4.55,-4.46,k0,k0+1.58+i(.58)),Math.abs(p+.024-g.door.s)<.46&&a(t.timberDark,p,p+.047,-4.47,-4.44,k0,k0+1.49+i(.46))}const v=su(t,r);for(const d of nl.planters){const[p,i]=d.s;if(p<71||i>o1)continue;const[u,b]=[...d.o].sort((k,z)=>k-z),x=k=>Math.max(Na(k,u),Na(k,b),Na(k,.5))+d.height,S=[p,z1,...ha.slice().reverse(),i].filter(k=>k>=p&&k<=i);for(let k=1;k<S.length;k++){const z=S[k-1],w=S[k];a(t.painted,z,w,u,b,-.4,x(z),x(w));const y=Math.min(.055,(b-u)*.2);a(t.soil,z+.025,w-.025,u+y,b-y,-.38,x(z)+.006,x(w)+.006);const P=d.height>.3||d.id==="cervantes-alberto-corner-bed";P&&d.coping!=="brick"&&a(t.foliageCore,z+.008,w-.008,u+.074,b-.074,Math.min(x(z),x(w)),x(z)+.89,x(w)+.89);const A=Math.ceil((w-z)/.5);for(let G=0;G<A;G++){const j=(G+.5)/A,I=z+(w-z)*j,_=f0(I,(u+b)/2,x(z)*(1-j)+x(w)*j);v.shrub(_,I,d.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-u)*.4),P?0:1.25)}}d.coping==="brick"&&a(t.terracotta,p,i,u-.015,u+.135,x(p),x(p)+.038)}const l=Yc.seatPillar;a(t.stucco,...Da(l.s),-1.8,-.95,-.4,k0+l.seatHeight),a(t.stucco,...Da(l.s),-1.8,-1.37,k0+l.seatHeight,k0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,k0+l.pillarHeight,k0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,k0+.54,k0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,k0+.57,k0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,k0+1.15,k0+1.36);const c=Yc.brickSteps;for(let d=0;d<c.risers;d++){const p=-.95-d*.28,i=k0+c.totalRise*(d+1)/c.risers;a(t.painted,...Da(c.s),p-.28,p,-.4,i-.036);for(let u=0;u<6;u++){const b=c.s[0]+u*.126;a(t.terracotta,b,b+.124,p-.28,p+.015,i-.036,i)}}a(t.terracotta,...Da(c.s),-2.18,-1.79,-.4,k0+c.totalRise);for(const[d,p]of n){const i=new d0(p.build(),d);i.receiveShadow=!0,i.castShadow=d!==o,i.name="E1-"+d.name,e.add(i)}return e.add(ou(t,o)),e}function Da(t){return[t[0],t[1]]}function au({x0:t,x1:o,z0:e,z1:n}){const[r,s]=z0(71.7,-6),[a,f]=z0(123,-6),[h,m]=z0(123,3),[g,v]=z0(71.7,3),l=Math.min(n,Ro.z1),c=new dn([[t,-n],[t,-e],[-118,-e],[a,-f],[r,-s],[g,-v],[h,-m],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([d,p])=>new R0(d,p)));return new d3(c).rotateX(-Math.PI/2)}function ru(t){const o=new So;o.name="D2";const e=Ue({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new Fe),n.get(b)}function s(b,x,S=Wn(b)){const[k,z]=pa(b,x);return[k,S,z]}const a=[[-70,2],[-2,2],[...Dn(...z0(2,-1.03))],[...Dn(...z0(2,1.03))],[2,6.49],[44,6.49],[...Dn(...tn(0,-1))],[...Dn(...tn(0,1))],[...Dn(...tn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,S]=a[b-1],[k,z]=a[b];r(e).quadUV(s(x,-2.4),s(k,-2.4),s(k,z),s(x,S),[x,-2.4],[k,-2.4],[k,z],[x,S]),r(t.stucco).quad(s(x,S),s(k,z),s(k,z,0),s(x,S,0))}function f(b,x,S,k,z,w,y){const[P,A]=pa((x+S)/2,(k+z)/2);r(b).obox(P,A,nc.ax,nc.az,S-x,z-k,w,y)}for(let b=-70;b<105;b++){const x=Wn(b);f(t.painted,b,b+1,-2.46,-2.19,0,x+.12),f(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),f(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const h=Yt(2269),m=new dl(new zs(1,1),t.foliageCore,352),g=new f3;for(let b=0;b<16;b++){const x=-64+b*11+h()*3,S=6+h()*5;f(t.bark,x-.17,x+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[w,y]=pa(x+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));g.position.set(w,S-1.6+h()*3.6,y),g.scale.set(1.1+h(),1.35+h()*1.7,1.1+h()),g.rotation.set(.22*h(),z,.33*h()),g.updateMatrix(),m.setMatrixAt(b*22+k,g.matrix)}}m.name="D2-west-screen",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[b,x]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(x,-35,-.12),s(x,48,-.12),s(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(x,2),s(x,6.5),s(b,6.5));for(const b of[-69,103])f(t.lawn,b-1,b+1,2,14,0,.78),f(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=Wn(b);if(f(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const S=k=>Wn(k)-.23*xo((35.5-k)/16,0,1);Fo(r(t.lawn),[s(b,6.58,x+.04),s(b+1,6.58,Wn(b+1)+.04),s(b+1,9.1,S(b+1)),s(b,9.1,S(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Dn(b,x),k=6.78,z=Wn(S);f(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const w=(y,P,A,G)=>f(y,S-P,S+P,k-P,k+P,z+A,z+G);w(t.ironBlack,.1,0,.29),w(t.ironBlack,.049,.27,2.65),w(t.ironBlack,.17,2.65,2.72),w(t.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const P of[-.14,.14])f(t.ironBlack,S+y-.013,S+y+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);w(t.ironBlack,.2,3.09,3.15),w(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(P,A,G)=>{const[j,I]=z0(P,A*b);return[j,G,I]},S=b<0?-2:2,k=x(2,1.08,.87),z=x(6.4,1.1,.94),w=s(S,6.49,.89),y=s(S,2,.87);if(b>0){const P=x(6.4,2.22,.938);Fo(r(t.lawn),[k,w,P,z],0,0)}else Fo(r(t.lawn),[y,k,z,w],0,0)}const[v,l]=zn,c=r(Wh());function d(b,x,S=vh(b,x)){const[k,z]=tn(b,x);return[k,S,z]}const p=r(t.painted),i=r(kl()),u=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<u.length;b++){const x=u[b-1],S=u[b],k=ac(x),z=ac(S);if(c.quadUV(d(k,x),d(z,S),d(l,S),d(l,x),[k,x],[z,S],[l,S],[l,x]),S<=3.6){const w=(y,P)=>d(y,P,.88-.001*y);i.quad(w(c1,x),w(c1,S),w(z,S),b===1?w(z,S):w(k,x))}for(const[w,y]of[[k-.1,z-.1],[l,l]]){const P=(A,G)=>d(A,G,.93);p.quad(P(w,x),P(y,S),P(y+.1,S),P(w+.1,x)),p.quad(d(w,x,0),d(y,S,0),P(y,S),P(w,x)),p.quad(P(w+.1,x),P(y+.1,S),d(y+.1,S,0),d(w+.1,x,0)),b===1&&p.quad(d(w,x,0),P(w,x),P(w+.1,x),d(w+.1,x,0)),b===u.length-1&&p.quad(P(y,S),d(y,S,0),d(y+.1,S,0),P(y+.1,S))}}Fo(r(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Fo(r(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(v-.1,5.3,.83),d(v-.1,3.6,.83)],0,0),r(t.stucco).quad(d(v,5.3),d(v,5.3,0),d(l,5.3,0),d(l,5.3)),i.quad(d(0,3.6,.88),d(0,3.6,0),d(v-.1,3.6,0),d(v-.1,3.6,.88)),i.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[b,x]of n){const S=new d0(x.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==e&&x!==c,o.add(S)}return o}function cu(t,o,e,n){const r=t.outline,s=r.length;function a(b,x){return r.map(([S,k],z)=>{const w=r[(z+s-1)%s],y=r[(z+1)%s],[P,A]=vn(S-b*Math.sign(y[1]-w[1]),k+b*Math.sign(y[0]-w[0]));return[P,x,A]})}const f=t.height,h=t.wall,m=f-.052,g=a(.012,0),v=a(.012,f-.04),l=a(0,f-.04),c=a(0,f),d=a(h,f),p=a(h,m);function i(b,x,S){for(let k=0;k<s;k++){const z=(k+1)%s;b.quad(x[k],S[k],S[z],x[z])}}i(o,g,v),i(e,v,l),i(e,l,c),i(e,c,d),i(o,d,p);function u(b,x,S){const k=x.map(z=>b.vertex(z,[0,S,0],z[0],z[2]));for(const[z,w,y]of Kn.triangulateShape(x.map(([P,,A])=>new R0(P,A)),[]))b.tri(k[z],k[S>0?y:w],k[S>0?w:y])}return u(n,p,1),u(o,g,-1),m}function iu(t,o,e,n){const{width:r,bottom:s,height:a,projection:f,bars:h,mid:m,frame:g}=t;function v(p,i,u,b,x,S,k){const z=(w,y)=>{const[P,A]=pt(g,m+w,-y);return[P,k,A]};Fo(p,[z(i,x),z(i,b),z(u,b),z(u,x)],k-S)}const l=r/2,c=f,d=s+a;v(n,-l-.07,l+.07,0,c+.035,s-.055,s),v(o,-l,l,0,.038,s,d);for(const p of[-l,0,l])v(o,p-.025,p+.025,.038,.073,s,d);for(let p=s+.045;p<d-.05;p+=.088)for(const i of[-1,1]){const u=i*l/2;v(o,u-l/2+.028,u+l/2-.028,.038,.06,p,p+.078)}for(let p=0;p<h;p++){const i=-l+p*r/(h-1);v(e,i-.012,i+.012,c-.012,c+.012,s,d)}for(const p of[-1,1]){const i=p*l;v(e,i-.012,i+.012,c/2-.012,c/2+.012,s,d);for(const u of[s+.04,s+.48,d-.1])v(e,i-.016,i+.016,.065,c-.012,u,u+.03)}for(const p of[s+.04,s+.48,d-.1])v(e,-l-.025,l+.025,c+.012,c+.04,p,p+.03)}function lu(t,o){const e=new So;e.name="MP2";const n=new Map;function r(g){return n.has(g)||n.set(g,new Fe),n.get(g)}const s=new Fe,a=r("bark");function f(g,v,l,c,d,p,i){const u=new at(Math.cos(v),0,Math.sin(v)),b=new at(-u.z,0,u.x);s.seed=i;const x=(S,k)=>N0(g.clone().addScaledVector(u,l*S).addScaledVector(b,c*k).add(new at(0,d*S-p*S*S-.26*c*Math.abs(k),0)));for(const S of[-1,1])s.quad(x(0,0),x(.48,0),x(.48,S),x(0,S*.03)),s.quad(x(.48,0),x(1,0),x(1,S*.035),x(.48,S))}for(const g of Q3){const v=cu(g,r("stucco"),r("coping"),r("soilMound")),l=g.planting;for(let c=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,c++){const p=Yt(fn(g.id+"-"+c)),[i,u]=vn(d,l.across),b=new at(i,v-.009,u);if(l.kind==="mixed"&&c%2)for(let x=0;x<30;x++)f(b,x*2.4,.09+.16*p(),.012+.015*p(),.34+.37*p(),.075+.22*p(),.35+.35*p());else{const x=Ec(p,o,(k,z,w,y,P)=>Zt(a,k,z,w,y,P),f),S=l.scale*(g.id==="south-lane-right-far-bed"&&c===0?.42:.68);x.shrub(b,p()*6.28,l.scale*l.heightScale*(.93+.16*p()),S)}}}for(const g of mh)iu(g,r("timberDark"),r("ironBlack"),r("terracotta"));const h=Ue({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});h.side=jo;function m(g,v,l){const c=new d0(v.build(),l);c.name="MP2-"+g,c.castShadow=c.receiveShadow=!0,e.add(c)}m("leaves",s,h);for(const[g,v]of n)m(g,v,t[g]);return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof d0&&g.geometry.dispose();h.dispose()},e}const td=t=>{const o=Ud.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},zl=t=>{const o=td(t),e=o.outline;return o.hard?e:Od(e,!0,o.corners??.3,o.corners??.3)},_2=t=>[...t,t[0]],Wc=td("middle-pool-north-path"),Sl=Wc.lines.map(t=>Q2(t)),Pl=Wc.width/2,hu=$d(Sl.map(t=>th(t,Pl)),Wc.joins,.2),du=Ti.difference([_2(zl("middle-pool-north-lawn"))],[_2(bl)]).map(t=>t.map(o=>o.slice(0,-1))),fu=zl("middle-pool-north-garden"),pu=zl("middle-pool-north-front-patio"),uu=(t,o)=>Sl.some(e=>ws(t,o,e)<Pl-.12),ia=Q1.terraces.find(t=>t.id==="middle-pool-north-terrace"),Ds={ring:ia.outline,level:ia.rise,wall:ia.outline.slice(0,ia.planting.edges.length+1),wallHeight:ia.face.height,wallThickness:ia.face.thickness};function mu(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function ed(t,o){const e=Yr(t,o),n=Yr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const gu=Wc.edges.filter(t=>t.kind==="hedge").map(t=>({line:ed(mu(Sl[t.line],t.span[0],t.span[1]),Pl+t.width/2),height:t.height,depth:t.width})),vu={line:ed(Ds.wall,ia.planting.inset),height:Ds.wallHeight+.45,depth:.8},wu=[...gu,vu].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const f=r[a],h=Math.hypot(s[0]-f[0],s[1]-f[1]),m=(s[0]-f[0])/h*.15,g=(s[1]-f[1])/h*.15,v=a===0?0:1,l=a===r.length-2?0:1;return{from:[f[0]-m*v,f[1]-g*v],to:[s[0]+m*l,s[1]+g*l],height:o,depth:e}})}),Lc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Rc(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,f=(r-e)/s,h="mirror"in t&&t.mirror?-1:1;return([m,g])=>[o+a*m-f*g*h,e+f*m+a*g*h]}const xu=[...wu,...Lc.sides.flatMap(t=>{const o=Rc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],bu=Lc.sides.flatMap(t=>{const o=Rc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),yu=Lc.sides.flatMap(t=>{const o=Rc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Yi({cloth:t,frame:o,wood:e,white:n,tiles:r}){return(s,a,f,h,m)=>{const g=Math.cos(m),v=Math.sin(m),l=(p,i)=>[a+g*p-v*i,h+v*p+g*i],c=(p,i,u)=>{const[b,x]=l(p,i);return new at(b,f+u,x)},d=(p,i,u,b,x,S,k,z=0)=>p.obox(...l(i,u),Math.cos(m+z),Math.sin(m+z),b,x,f+S,f+k);if(s.kind==="table"){const p=(s.chairs??4)>4?1.95:1.3,i=p/2-.08;d(e,0,0,p,.8,.71,.745);for(const b of[-i,i])for(const x of[-.33,.33])d(o,b,x,.05,.05,0,.71);(p>1.5?[-.62,0,.62].flatMap(b=>[[b,-.72,0],[b,.72,Math.PI]]):[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]]).slice(0,s.chairs).forEach(([b,x,S])=>{const k=Math.cos(S);d(e,b,x,.45,.42,.42,.45);for(const z of[-.21,.21])d(o,b+z,x+.19*k,.035,.035,0,.42),d(o,b+z,x-.2*k,.035,.035,0,.88),d(o,b+z,x,.045,.42,.62,.65);for(const z of[.58,.7,.8])d(e,b,x-.2*k,.4,.022,z,z+.075)})}else if(s.kind==="bistro"){d(e,0,0,.8,.8,.71,.74),d(o,0,0,.06,.06,0,.71),d(o,0,0,.45,.45,0,.03);for(const p of[-1,1]){d(e,p*.72,0,.42,.44,.42,.45),d(e,p*.92,0,.025,.42,.55,.88);for(const i of[-.2,.2])d(o,p*.53,i,.03,.03,0,.42),d(o,p*.92,i,.03,.03,0,.88)}}else if(s.kind==="armchair"){t.seed=.55,d(o,0,0,.72,.7,.24,.3),d(t,0,.03,.58,.58,.3,.43),d(t,0,-.28,.58,.12,.43,.8),d(o,0,-.36,.72,.04,.3,.82);for(const p of[-.35,.35]){d(o,p,0,.05,.7,.56,.61);for(const i of[-.32,.32])d(o,p,i,.05,.05,0,.58)}}else if(s.kind==="lounger"){t.seed=o===n?.6:.1;const p=i=>{const u=i.map(b=>[b.x,b.y,b.z]);t.quad(u[0],u[1],u[2],u[3]),t.quad(u[3],u[2],u[1],u[0])};for(const[i,u,b,x]of[[-.95,.34,.35,.36],[.35,.36,.92,.8]]){p([c(i,-.29,u),c(b,-.29,x),c(b,.29,x),c(i,.29,u)]);for(const S of[-.31,.31])Zt(o,c(i,S,u),c(b,S,x),.02)}for(const i of[-.8,.45])for(const u of[-.31,.31])Zt(o,c(i,u,0),c(i,u,.35),.018)}else if(s.kind==="side-table"){d(e,0,0,.45,.45,.42,.45);for(const p of[-.18,.18])for(const i of[-.18,.18])d(o,p,i,.03,.03,0,.42)}else if(s.kind==="recliner"){t.seed=.3;const p=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let i=1;i<p.length;i++){const[u,b]=p[i-1],[x,S]=p[i],k=[c(u,-.24,b),c(u,.24,b),c(x,.24,S),c(x,-.24,S)].map(z=>[z.x,z.y,z.z]);t.quad(k[0],k[1],k[2],k[3]),t.quad(k[3],k[2],k[1],k[0]);for(const z of[-.26,.26])Zt(o,c(u,z,b),c(x,z,S),.014)}for(const i of[-.28,.28])Zt(o,c(-.42,i,.01),c(.3,i,.62),.014),Zt(o,c(.4,i,.01),c(-.4,i,.62),.014),Zt(o,c(-.42,i,.63),c(.32,i,.63),.02)}else if(s.kind==="covered"){const[p,i,u]=s.size,b=t;b.seed=s.color==="green"?2:.3;const x=(z,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y,P])=>{const A=c(y*p*z/2,P*i*z/2,w);return[A.x,A.y,A.z]}),S=[x(.97,.02),x(1.03,u*.45),x(1,u-.04),x(.9,u)],k=z=>{b.quad(z[0],z[1],z[2],z[3]),b.quad(z[3],z[2],z[1],z[0])};for(let z=1;z<S.length;z++)for(let w=0;w<4;w++)k([S[z-1][w],S[z-1][(w+1)%4],S[z][(w+1)%4],S[z][w]]);k(S[3])}else if(s.kind==="mat")for(let p=0;p<12;p++)t.seed=p%2?1:0,d(t,-.55+p*.1,0,.1,.85,.004,.016);else if(s.kind==="light")d(o,0,0,.11,.11,0,.3),d(n,0,0,.13,.13,.3,.44),d(o,0,0,.17,.17,.44,.475);else if(s.kind==="meter-box")d(n,0,0,.95,.42,0,.98),d(r,0,0,1.05,.52,.98,1.03),d(o,0,.215,.4,.012,.5,.72);else if(s.kind==="parasol"){t.seed=s.color==="orange"?3:s.color==="dark"?0:s.color==="cream"?.7:s.color==="grey"?.55:s.color==="lilac"?4:1;const p=8,i=2.62;d(o,0,0,.42,.42,0,.07),Zt(e,c(0,0,.05),c(0,0,i+.06),.021);const u=(x,S)=>Array.from({length:p+1},(k,z)=>{const w=c(Math.cos(z*2*Math.PI/p)*x,Math.sin(z*2*Math.PI/p)*x,S);return[w.x,w.y,w.z]}),b=s.closed?[u(.03,i),u(.1,2.2),u(.14,1.45),u(.07,1.3)]:[u(.03,i),u(1.4,2.12),u(1.4,1.98)];for(let x=1;x<b.length;x++)for(let S=0;S<p;S++){const[k,z,w,y]=[b[x-1][S],b[x-1][S+1],b[x][S+1],b[x][S]];t.quad(k,z,w,y),t.quad(y,w,z,k)}if(!s.closed)for(let x=0;x<p;x++){const[S,k,z]=b[1][x];Zt(e,c(0,0,1.95),new at(S,k-.02,z).lerp(c(0,0,i-.04),.45),.009)}}}}const od=()=>Ue({key:"patio-stone",surface:`${Ac}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),sd=()=>Ue({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>4.5 ? vec3(.03,.08,.24) : vPSeed>3.5 ? vec3(.46,.42,.58) : vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`});function Mu(t){const o=new So;o.name="MP1-patios";const e=new Fe,n=new Fe,r=new Fe,s=new Fe,a=new Fe,f=new Fe,h=new Fe,m=new Fe;for(const[i,...u]of du)r.horizontal(i,.012,!0,void 0,u);r.horizontal(fu,.012),e.horizontal(pu,.022);for(const[i,...u]of hu)n.horizontal(i,.022,!0,void 0,u);s.horizontal(Ds.ring,Ds.level),Ds.ring.forEach(([i,u],b)=>{const[x,S]=Ds.ring[(b+1)%Ds.ring.length],k=Ds.level;a.quad([i,0,u],[i,k,u],[x,k,S],[x,0,S]),a.quad([x,0,S],[x,k,S],[i,k,u],[i,0,u])});const g=Ds.wall,v=Yr(g,Ds.wallThickness),l=Yr(g,-Ds.wallThickness),c=v[2][1]<l[2][1]?v:l;Sa(a,g.map((i,u)=>({left:c===v?c[u]:i,right:c===v?i:c[u],base:0,top:Ds.wallHeight})));const d=Yi({cloth:f,frame:h,wood:m,white:a,tiles:e});for(const i of Lc.sides){const u=Rc(i),b=i.level;for(const x of i.patios){const S=x.ring.map(u);(x.paving==="stone"?n:e).horizontal(S,b),b>.1&&S.forEach(([k,z],w)=>{const[y,P]=S[(w+1)%S.length];a.quad([k,0,z],[k,b,z],[y,b,P],[y,0,P]),a.quad([y,0,P],[y,b,P],[k,b,z],[k,0,z])})}for(const x of i.lawns)r.horizontal(x.map(u),b-.008);"path"in i&&n.horizontal(th(Q2(i.path),i.pathWidth/2),b+.004);for(const x of i.walls){const S=x.points.map(u),k=x.thickness/2;Sa(a,S.map(([z,w],y)=>{const[P,A]=S[Math.max(0,y-1)],[G,j]=S[Math.min(S.length-1,y+1)],I=Math.hypot(G-P,j-A),_=-(j-A)/I*k,E=(G-P)/I*k;return{left:[z-_,w-E],right:[z+_,w+E],base:0,top:x.height}}))}for(const x of i.furniture){const[S,k]=u(x.at),[z,w]=u([x.at[0]+1,x.at[1]]);d(x,S,b,k,Math.atan2(w-k,z-S)+(x.turn??0))}}const p=(i,u,b,x=!0)=>{if(!u.idx.length)return;const S=new d0(u.build(),b);S.name="MP1-patio-"+i,S.castShadow=x,S.receiveShadow=!0,o.add(S)};return p("tiles",e,t.terracotta,!1),p("stone",n,od(),!1),p("lawns",r,t.lawn,!1),p("walls",a,t.painted),p("soil",s,kl(),!1),p("cloth",f,sd()),p("frames",h,t.lounger),p("wood",m,t.timber),o}const ku="6265801UF1366N_part5",zu=.515,Su=.17,Pu=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Au=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Iu={u:[.35,1.85],top:7.5,over:{y:6}},_u={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Gu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Ks={building:ku,patio:zu,recess:Su,fronts:Pu,steps:Au,corner:Iu,balcony:_u,vines:Gu},Eu=Ks.fronts,Tu=bn.find(t=>t.id===Ks.building).ring,mc=t=>Tu[t];function E1([t,o]){const[e,n]=mc(t),[r,s]=mc(o),a=Math.hypot(r-e,s-n),f=(r-e)/a,h=(s-n)/a,m=t<o?1:-1;return{len:a,at:(g,v,l)=>[e+f*g+h*m*l,v,n+h*g-f*m*l]}}const Ir=(t,o,e)=>{const[n,r]=mc(o),[s,a]=mc(e),f=(s-n)**2+(a-r)**2,h=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/f;return h>-.02&&h<1.02&&Math.hypot(t[0]-n-h*(s-n),t[1]-r-h*(a-r))<.06},ju=[...Ks.fronts,...Ks.steps].map(t=>t.corners),qu=[[44,45],[53,55]];function nd(t,o){const e=n=>Ir(t,n[0],n[1])&&Ir(o,n[0],n[1]);return ju.some(e)?"traced":qu.some(e)||Ir(t,54,52)&&!Ir(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const Du=Ks.vines.map(t=>{const o=E1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,f])=>o.at(a,f,.06)),out:[r-e,s-n]}});function Wu([t,o,,e],n,r=0){const a=(t+o)/2,f=(o-t)/2;return Array.from({length:15},(h,m)=>{const g=1-2*m/14;return[a+(f-r)*g,e-r-n*g*g]})}function Lu(t){var z;const o=new So;o.name="MP1-west-fronts";const e=new Fe,n=new Fe,r=new Fe,s=new Fe,a=new Fe,f=new Fe,h=new Fe,m=new Fe,g=new Fe,v=(w,y,P,A,G,j,I,_)=>{const[E,,T]=y.at((P+A)/2,0,(G+j)/2),[R,,q]=y.at(0,0,0),[W,,C]=y.at(1,0,0);w.obox(E,T,W-R,C-q,A-P,Math.abs(j-G),I,_);const F=[[P,G],[A,G],[A,j],[P,j]].map(([J,dt])=>y.at(J,I,dt)),[V,$,,N]=F;($[2]-V[2])*(N[0]-V[0])-($[0]-V[0])*(N[2]-V[2])<0||F.reverse(),w.quad(F[0],F[1],F[2],F[3])},l=(w,y,P,A,G=[])=>{const j=[P,...G].flat(),I=q=>q.map(([W,C])=>new R0(W,C)),_=y.at(0,0,0),E=y.at(0,0,1),T=[E[0]-_[0],0,E[2]-_[2]],R=j.map(([q,W])=>w.vertex(y.at(q,W,A),T,q,W));for(const[q,W,C]of Kn.triangulateShape(I(P),G.map(I))){const[F,V,$]=[q,W,C].map(H=>new at(...y.at(j[H][0],j[H][1],A))),N=V.sub(F).cross($.sub(F)).dot(new at(...T))>0;w.tri(R[q],R[N?W:C],R[N?C:W])}},c=(w,y,P)=>{for(let A=1;A<y.length;A++)w.quad(y[A-1],y[A],P[A],P[A-1]),w.quad(P[A-1],P[A],y[A],y[A-1])},d=w=>{const[y,P,A]=w.opening;return[[y,A],[P,A],...Wu(w.opening,w.sag)]},p=(w,y,P)=>{const[A,G,j,I]=y.opening,_=(A+G)/2,E=(G-A)/2,T=W=>I-y.sag*((W-_)/E)**2;if(l(s,w,d(y),-P+.005),y.kind==="window"){for(const W of[A,G-.045])v(r,w,W,W+.045,-P,-P+.05,j,T(W+.02));v(r,w,A,G,-P,-P+.05,j,j+.05),v(r,w,A,G,-P,-P+.05,I-y.sag-.02,I-.01),v(h,w,A-.03,G+.03,-P,.03,j-.045,j);return}const R=y.leaves??2,q=(G-A)/R;for(let W=0;W<R;W++){if(y.ajar&&W>0&&W<R-1||y.ajar&&R===2&&W===0)continue;const C=A+W*q+.008,F=C+q-.016,V=-P+.02,$=.04,N=Math.min(T(C),T(F));for(const mt of[C,F-.06])v(r,w,mt,mt+.06,V,V+$,j+.01,Math.min(T(mt),T(mt+.06)));const H=Array.from({length:7},(mt,Dt)=>C+(F-C)*Dt/6);l(r,w,[[C,N-.1],[F,N-.1],...H.slice().reverse().map(mt=>[mt,T(mt)])],V+$);const J=N-j,dt=J>1.6?[.01,J*.42,J-.12]:[.01,J*.5,J-.12];for(const mt of dt)v(r,w,C,F,V,V+$,j+mt,j+mt+.08);for(let mt=j+.12;mt<N-.1;mt+=.055)v(r,w,C+.05,F-.05,V+.004,V+$-.01,mt,mt+.037)}},i=(w,y,P,A)=>{const G=(j,I,_)=>Array.from({length:17},(E,T)=>{const R=2*T/16-1;return w.at((y[0]+y[1])/2+R*((y[1]-y[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,G(j,_,_),G(I,_,_)),c(n,G(j,0,_),G(j,_,_)),c(n,G(I,0,_),G(I,_,_))},u=(w,y,P,A)=>{const G=(I,_,E)=>new at(...w.at(I,E,_));v(n,w,y[0],y[1],0,A+.03,P[0]-.09,P[0]),v(h,w,y[0]-.01,y[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Zt(a,G(y[0],A,I),G(y[1],A,I),.011);for(const _ of y)Zt(a,G(_,0,I),G(_,A,I),.011)}const j=Math.round((y[1]-y[0])/.1);for(let I=0;I<=j;I++){const _=y[0]+(y[1]-y[0])*I/j;Zt(a,G(_,A,P[0]+.02),G(_,A,P[1]),.007)}},b=(w,y,P)=>{v(n,w,y-.055,y+.055,0,.03,P-.05,P+.42),v(g,w,y-.06,y+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const G of[.055,.17])v(n,w,y+A,y+A+.015,G,G+.015,P+.02,P+.3);v(n,w,y-.08,y+.08,.03,.2,P+.28,P+.32),v(n,w,y-.045,y+.045,.07,.165,P+.32,P+.38),v(n,w,y-.075,y+.075,.03,.195,P,P+.035)};for(const w of Eu){const y=E1(w.corners),P=w.from??0,A=(z=w.panels)==null?void 0:z[0],G=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=w.openings.filter(I=>!G(I));if(e.seed=.4,l(e,y,[[P,-.02],[y.len,-.02],[y.len,w.top],[P,w.top]],0,j.map(d)),v(e,y,P,y.len,-.28,-.005,Math.max(5.6,...w.openings.map(I=>I.opening[3]+.04)),w.top-.001),A){const I=w.openings.filter(T=>G(T)>0),[_,E]=A.u;l(e,y,[[_,A.y[0]],[E,A.y[0]],[E,A.y[1]],[_,A.y[1]]],A.out,I.map(d)),c(e,[y.at(E,A.y[0],0),y.at(E,A.y[1],0),y.at(_,A.y[1],0),y.at(_,A.y[0],0)],[y.at(E,A.y[0],A.out),y.at(E,A.y[1],A.out),y.at(_,A.y[1],A.out),y.at(_,A.y[0],A.out)]);for(const T of A.bands)v(n,y,_,E+.05,0,A.out+.05,T,T+.05),v(n,y,_,E+.03,0,A.out+.025,T-.035,T)}for(const I of w.openings){const _=G(I),E=Ks.recess,T=[...d(I),d(I)[0]],R=_?_-.012:E;c(e,T.map(([q,W])=>y.at(q,W,_)),T.map(([q,W])=>y.at(q,W,_-R))),p({len:y.len,at:(q,W,C)=>y.at(q,W,C+_)},I,R)}if(w.windowHood){const{u:[I,_],y:E,cornice:T,top:R}=w.windowHood,q=w.openings[0].opening;for(const[F,V]of[[I,q[0]-.03],[q[1]+.03,_]])v(n,y,F,V,0,.06,E[0],E[1]);v(n,y,I,_,0,.06,q[3]+.05,E[1]),v(n,y,I-.04,_+.04,0,.1,E[1],E[1]+.05),v(n,y,I-.03,_+.03,0,.05,E[1]+.05,T),v(n,y,I-.17,_+.17,0,.22,T,T+.05);const W=(F,V)=>y.at(F,T+.05,V),C=(F,V)=>y.at(F,R,V);c(n,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),v(n,y,I-.02,_+.02,0,.08,R,R+.04)}if(w.awning){const{u:[I,_],y:E,drop:T,out:R}=w.awning,q=(A==null?void 0:A.out)??0;v(n,y,I,_,q,q+.12,E-.02,E+.08);const W=(F,V,$)=>y.at(F,$,V);c(m,[W(I,q+.04,E),W(_,q+.04,E)],[W(I,q+R,E-T*.5),W(_,q+R,E-T*.5)]);const C=Array.from({length:57},(F,V)=>I+(_-I)*V/56);c(m,C.map(F=>W(F,q+R,E-T*.5)),C.map((F,V)=>W(F,q+R,E-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(w.column){const{u:I,y:[_,E]}=w.column,T=R=>new at(...y.at(I,R,.02));Zt(n,T(_),T(E-.1),.085,.075,14);for(const[R,q]of[[0,.1],[E-_-.16,.095],[E-_-.08,.115]])Zt(n,T(_+R),T(_+R+.05),q,q,14)}w.sill&&v(h,y,w.sill.u[0],w.sill.u[1],-.1,.05,w.sill.y-.05,w.sill.y);for(const I of w.doorHoods??[]){i(y,I.u,I.y,I.rise);const _=w.openings[w.openings.length-1].opening;for(const[E,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])v(n,y,E,T,0,.045,Ks.patio,I.y+.02)}for(const I of w.railings??[])u(y,I.u,I.y,I.out);if(w.cornice){const{u:[I,_],y:E,out:T}=w.cornice;for(const[R,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(n,y,I,_,0,T+q-.06,E+R,E+R+.06)}for(const[I,_]of w.lanterns??[])b({len:y.len,at:(E,T,R)=>y.at(E,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const w of Ks.steps){const y=E1(w.corners);l(e,y,[[0,-.02],[y.len,-.02],[y.len,w.top],[0,w.top]],0);const P=w.corners[0]===50?[0,2.6]:w.corners[0]===48?[-1.9,y.len]:[0,1.2];v(e,y,P[0],P[1],-.26,-.002,5.6,w.top-.002)}{const{u:[w,y],top:P,over:A}=Ks.corner,G=E1([54,52]);v(e,G,w,y,-2.1,-.004,-.02,P-.002),v(e,G,w,y,-4.2,-2.1,A.y,P-.002)}{const w=Ks.balcony,y=E1(w.corners),[P,A]=w.u,G=(N,H,J)=>new at(...y.at(N,H,J)),j=-.68;v(n,y,P,A,j,w.out+.06,w.deck[0],w.deck[1]),v(n,y,P-.02,A+.02,.02,w.out+.1,w.deck[1]-.06,w.deck[1]-.005);for(const N of w.posts)v(r,y,N-.05,N+.05,w.out-.1,w.out,w.deck[1],w.beam),v(r,y,N-.18,N+.18,w.out-.095,w.out-.005,w.beam-.09,w.beam),v(r,y,N-.11,N+.11,w.out-.095,w.out-.005,w.beam-.17,w.beam-.09);v(r,y,P-.05,A+.05,w.out-.12,w.out+.02,w.beam,w.beam+.13),v(r,y,P,A,w.out-.09,w.out-.01,w.rail-.06,w.rail),v(r,y,P,A,w.out-.08,w.out-.02,w.deck[1]+.07,w.deck[1]+.12);for(let N=P+.13;N<A-.05;N+=.135)v(r,y,N-.02,N+.02,w.out-.07,w.out-.03,w.deck[1]+.1,w.rail-.04);for(const N of[P+.03,A-.03]){v(r,y,N-.03,N+.03,0,w.out-.05,w.rail-.06,w.rail),v(r,y,N-.05,N+.05,j,w.out,w.beam,w.beam+.13);for(let H=.1;H<w.out-.12;H+=.135)v(r,y,N-.02,N+.02,H,H+.04,w.deck[1],w.rail-.04)}for(const N of w.braces)Zt(r,G(N,w.braceFoot,j+.03),G(N,w.deck[0]+.02,.1),.05,.05,6);const I=w.roof,[_,E]=I.u,[T,R]=I.eave,q=j-.02,W=Math.hypot(T-q,I.ridge-R),C=(N,H,J)=>y.at(N,J,H),F=.21,V=Math.round((E-_)/F),$=7;for(let N=0;N<V;N++){const H=_+(N+.5)*(E-_)/V;for(let J=0;J<$;J++){const dt=J/$,mt=(J+1.12)/$,Dt=(Tt,Ct)=>G(H,R+(I.ridge-R)*Tt+Ct,T+(q-T)*Tt);f.seed=(N*7+J*13)%17/17,Zt(f,Dt(dt,.05),Dt(Math.min(1,mt),.02),.088,.07,10)}}f.quadUV(C(_,T,R),C(E,T,R),C(E,q,I.ridge),C(_,q,I.ridge),[0,0],[E-_,0],[E-_,W],[0,W]),f.quadUV(C(E,T,R),C(_,T,R),C(_,q,I.ridge),C(E,q,I.ridge),[0,0],[E-_,0],[E-_,W],[0,W]),c(n,[C(_,T-.04,R-.03),C(E,T-.04,R-.03)],[C(_,j,w.beam+.1),C(E,j,w.beam+.1)]),v(n,y,_,E,T-.08,T-.02,R-.09,R);for(const N of[_,E])c(n,[C(N,T-.02,R-.09),C(N,q,R-.09)],[C(N,T-.02,R),C(N,q,I.ridge)]);Zt(f,G(_,I.ridge+.03,q+.04),G(E,I.ridge+.03,q+.04),.1,.1,10)}const x=Ue({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});x.side=jo;const S=Ue({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(w,y,P,A=!0)=>{if(!y.idx.length)return;const G=new d0(y.build(),P);G.name="MP1-west-"+w,G.castShadow=A,G.receiveShadow=!0,o.add(G)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",f,S),k("sills",h,t.terracotta),k("awning",m,x),k("lanterns",g,t.glass,!1),o}const G2=new at,E2=new at,T2=new at;function On(t,o,e,n){const r=(a,f)=>f.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new at);r(e,G2).sub(s),r(n,E2).sub(s),T2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),G2.cross(E2).dot(T2)<0?t.tri(o,n,e):t.tri(o,e,n)}function _r(t,[o,e],n,r,s=14,a=0,f=Math.PI*2){const h=t.vertexCount;let m=0;r.forEach(([v,l],c)=>{const[d,p]=r[Math.max(0,c-1)],[i,u]=r[Math.min(r.length-1,c+1)],b=Math.hypot(i-d,u-p)||1,x=(u-p)/b,S=-(i-d)/b;c&&(m+=Math.hypot(v-d,l-p));for(let k=0;k<=s;k++){const z=a+(f-a)*k/s;t.vertex([o+Math.cos(z)*v,n+l,e+Math.sin(z)*v],[Math.cos(z)*x,S,Math.sin(z)*x],(v||.01)*z,m)}});const g=s+1;for(let v=1;v<r.length;v++)for(let l=0;l<s;l++){const c=h+(v-1)*g+l,d=h+v*g+l;r[v-1][0]>0&&On(t,c,c+1,d),r[v][0]>0&&On(t,c+1,d+1,d)}}function j2(t,o,e,n,r,s){const f=[0,1,2,3].map(c=>{const d=c*Math.PI/6;return[.03-Math.cos(d)*.03,r-.03+Math.sin(d)*.03]}),h=[[0,n],...f,...f.map(([c,d])=>[e-c,d]).reverse(),[e,n]],m=o.slice(1).map((c,d)=>{const p=o[d],i=Math.hypot(c[0]-p[0],c[1]-p[1]);return[(c[0]-p[0])/i,(c[1]-p[1])/i]}),g=([c,d])=>[-d*s,c*s];let v=0;const l=[];m.forEach((c,d)=>{const p=Math.hypot(o[d+1][0]-o[d][0],o[d+1][1]-o[d][1]),i=[d,d+1].map((u,b)=>{const x=b?m[d+1]:m[d-1],S=g(c),k=x?g(x):S,z=x&&c[0]*x[0]+c[1]*x[1]>.8,w=[S[0]+k[0],S[1]+k[1]],y=2/Math.max(w[0]**2+w[1]**2,.8),P=[w[0]*y,w[1]*y],A=Math.hypot(...w),G=z?[w[0]/A,w[1]/A]:S;return h.map(([j,I],_)=>{const[E,T]=h[Math.max(0,_-1)],[R,q]=h[Math.min(h.length-1,_+1)],W=Math.hypot(R-E,q-T),C=-(q-T)/W,F=(R-E)/W,V=[o[u][0]+P[0]*j,I,o[u][1]+P[1]*j];return{at:V,id:t.vertex(V,[G[0]*C,F,G[1]*C],v+b*p,I)}})});d||l.push(i[0].map(u=>u.at)),d===m.length-1&&l.push(i[1].map(u=>u.at));for(let u=1;u<h.length;u++){const[b,x,S,k]=[i[0][u-1].id,i[1][u-1].id,i[1][u].id,i[0][u].id];On(t,b,x,S),On(t,b,S,k)}v+=p}),l.forEach((c,d)=>{const p=d?m[m.length-1]:[-m[0][0],-m[0][1]],i=c.map(u=>t.vertex(u,[p[0],0,p[1]],0,u[1]));for(let u=1;u<i.length-1;u++)On(t,i[0],i[u],i[u+1])})}function Ru(t,o,e,n){const r=o.reduce((v,l)=>v+l[0],0)/o.length,s=o.reduce((v,l)=>v+l[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],f=t.vertexCount;for(const[v,l,c]of a)o.forEach(([d,p],i)=>{const[u,b]=o[(i+o.length-1)%o.length],[x,S]=o[(i+1)%o.length];let k=S-b,z=-(x-u);const w=Math.hypot(k,z);k*(d-r)+z*(p-s)<0&&(k=-k,z=-z);const y=Math.sqrt(1-c*c);t.vertex([d-k/w*v,l,p-z/w*v],[k/w*y,c,z/w*y],i*.03,l)});const h=o.length;for(let v=1;v<a.length;v++)for(let l=0;l<h;l++){const c=(l+1)%h,d=f+(v-1)*h,p=f+v*h;On(t,d+l,d+c,p+l),On(t,d+c,p+c,p+l)}const m=t.vertex([r,n,s],[0,1,0],0,0),g=f+(a.length-1)*h;for(let v=0;v<h;v++)On(t,m,g+v,g+(v+1)%h)}function fo(t,o,e,n,r,s,a,f){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,f)}function Ss(t,o,e,n,r,s=0){const a=e/2+s,f=o+n+s,h=(a*a+r*r)/(2*r),m=Math.asin(a/h);return[[t-a,o],...Array.from({length:15},(g,v)=>{const l=-m+2*m*v/14;return[t+Math.sin(l)*h,f-h+Math.cos(l)*h]}),[t+a,o]]}function Cu(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),f=Math.asin(s/a),h=m=>Array.from({length:17},(g,v)=>{const l=-f+2*f*v/16;return[t+Math.sin(l)*m,o-a+Math.cos(l)*m]});return[...h(a),...h(a+r).reverse()]}function Cr(t,o,e,n,r,s,a,f){const m=[[r,r+.1],...f?[[f-.045,f+.045]]:[],[s-.06,s]];for(const[v,l]of[[e,e+.055],[n-.055,n]])fo(t,o,v,l,a,a+.035,r,s);for(const[v,l]of m)fo(t,o,e+.055,n-.055,a+.003,a+.035,v,l);const g=(v,l,c)=>{const[d,p]=pt(o,v,l);return[d,c,p]};for(let v=1;v<m.length;v++){const l=m[v-1][1],c=m[v][0],d=Math.round((c-l)/.046),p=(c-l)/d;for(let i=0;i<d;i++){const u=l+i*p,b=e+.055,x=n-.055;t.quad(g(x,a+.006,u),g(b,a+.006,u),g(b,a+.03,u+p*1.05),g(x,a+.03,u+p*1.05)),t.quad(g(x,a+.016,u-.011),g(b,a+.016,u-.011),g(b,a+.006,u),g(x,a+.006,u))}}}function Nu(t,o,e,n){const{frame:r,width:s,depth:a}=tf,f=yo+2.72,h=.27,m=k=>6.09+.56*k,g=(k,z,w,y)=>[[k,w],[z,w],[z,y],[k,y]],v=(k,z,w)=>{const[y,P]=pt(r,k,z);return[y,w,P]};function l(k,z,w,y,P,A){const I=Array.from({length:k},(E,T)=>s*(T+.5)/k),_=I.map(E=>Ss(E,P,.91,A,.14));so(t,r,z,z+.26,g(0,s,w,y),_);for(const E of I){so(o,r,z+.14,z+.19,Ss(E,P,.91,A,.14,.01));for(const[T,R]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])Cr(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}l(2,0,-.02,f-.18,yo,2.14),l(3,h,f-.02,m(h)-.035,f+.035,2.6),so(t,r,-.22,a+.12,g(-.025,s+.025,f-.21,f)),so(t,r,-.265,-.205,g(-.06,s+.06,f-.11,f-.035));const c=i0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])so(t,c,k,k+.105,[[.02,f],[h+.02,f],[h+.02,m(h)],[.02,m(.02)]]);so(t,c,-.08,.06,g(h,1.05,f-.02,m(h)-.055));for(const k of[.11,s/2,s-.11])so(o,c,k-.035,k+.035,[[-.2,f-.21],[0,f-.77],[0,f-.21]]);const d=-.105;for(const k of[f+.09,f+1.01]){so(o,r,d-.038,d+.038,g(.055,s-.055,k,k+.055));for(const z of[.09,s-.09])fo(o,r,z-.032,z+.032,d,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(s-.18)*k/24,w=k%8===0,y=w?.043:.022;fo(o,r,z-y,z+y,d-y,d+y,w?f:f+.13,w?m(d)-.12:f+1.02)}const p=-.34,i=(k,z,w,y,P,A)=>so(o,c,w,y,[[k,m(k)+A-P],[z,m(z)+A-P],[z,m(z)+A],[k,m(k)+A]]);i(p,h+.035,-.09,s+.09,.085,0),i(d-.065,d+.065,.015,s-.015,.12,-.08),so(t,r,p-.025,p+.02,g(-.1,s+.1,m(p)-.09,m(p)+.01));const u=e.seed;e.seed=n;const b=16,x=2,S=(h-p)/x;for(let k=0;k<b;k++){const z=(s+.18)*(k+.5)/b-.09;for(let w=0;w<x;w++){const y=(P,A,G)=>{const j=Math.PI*A/8,I=(P?.088:.111)-G,_=p+w*S+(P?S+.012:-.053);return v(z-I*Math.cos(j),_,m(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(y(!1,P,0),y(!0,P,0),y(!0,P+1,0),y(!1,P+1,0)),e.quad(y(!1,P,0),y(!1,P+1,0),y(!1,P+1,.016),y(!1,P,.016)),w===0&&e.quad(y(!1,P,.016),y(!1,P+1,.016),y(!0,P+1,.016),y(!0,P,.016))}}e.seed=u}const Fu=0,wi=1,Vu=2,Bu=3,xi=4,bi=5,q2=6,Nr=[];function $u(t,o,e){return bh(t,o)?(Nr.push({p:t,q:o,height:e}),!0):!1}function yi(t,o,e,n){const r=a=>n*ve(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const f=t[a],h=t[(a+1)%t.length],m=r(f),g=r(h);if(m>=0&&s.push(f),m*g<0){const v=m/(m-g);s.push([f[0]+(h[0]-f[0])*v,f[1]+(h[1]-f[1])*v])}}return s}function Uu(t){const o=new So;o.name="NP1-gateway-patio";const e=new Fe,n=new Fe,r=new Fe,s=new Fe,a=new Fe,f=new Fe,h=new Fe;n.horizontal(or,.012);for(const k of[O0,pn])n.horizontal(k.outline,.008);n.horizontal(Hd(O0),yo);const m=r.seed;r.seed=3172,r.horizontal(yi(pn.outline,To,rs.width/2,-1),pn.rise+.012),r.seed=m;for(const k of wh(O0)){const z=I1(O0),w=O0.face.thickness,y=[...N1(k,z*(w-.02)),...N1(k,z*1.12).reverse()],P=yi(y,To,Is.across,1),A=Math.sign(ve(Rr,...k[0])[1]);r.horizontal(yi(P,Rr,Fs.width/2,A),yo+.012)}const g=.055;e.seed=3171,v(To,rs.stair.risers,rs.stair.tread,rs.width,0),v(Rr,Fs.risers,Fs.tread,Fs.width,.01),e.seed=3170;for(const k of[O0,pn])for(const z of Mi(k))k===O0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,Is.across)),j2(e,z,k.face.thickness,-.03,si(k),I1(k));{const{r:k,across:z,front:w,back:y}=Is,P=w+k,A=si(O0),G=(_,E)=>pt(To,_,z+E),j=e.vertexCount,I=Array.from({length:17},(_,E)=>G(P-k*Math.sin(E*Math.PI/16),-k*Math.cos(E*Math.PI/16)));Ru(e,[...I,G(y,k),G(y,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const E=ve(To,e.pos[_],e.pos[_+2])[0];if(E>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-E)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const q=new at(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);q.set(q.x-W*q.y*To.ax,q.y,q.z-W*q.y*To.az).normalize(),e.nor[_]=q.x,e.nor[_+1]=q.y,e.nor[_+2]=q.z}}{const k=$n,[z,w,y,P]=k.outline,A=k.face.thickness;j2(e,[z,w],A,-.03,si(k),I1(k));const G=N1([z,w],I1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...G,y,P],j);for(const[I,_]of[[G[1],y],[y,P],[P,G[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}O0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Fs.edge)return;const{a:w,b:y,n:P}=al(O0,z),A=O0.face.thickness;e.obox((w[0]+y[0])/2+P[0]*A/2,(w[1]+y[1])/2+P[1]*A/2,(y[0]-w[0])/Math.hypot(y[0]-w[0],y[1]-w[1]),(y[1]-w[1])/Math.hypot(y[0]-w[0],y[1]-w[1]),Math.hypot(y[0]-w[0],y[1]-w[1]),A,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:w}of Nr)!xh(k,z)&&!Fi.some(y=>Wa(y,k)&&Wa(y,z))&&so(e,i0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,aa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,w));Fi.forEach(l),Nu(e,s,h,wi);for(const k of Ni)d(k);function v(k,z,w,y,P){const A=y/2-P,G=yo/z,j=(z-1)*w;for(let I=0;I<z;I++){const _=I*w,E=G*(I+1),T=I===z-1,R=k===To&&I===0,q=T?j+.001:_+w+.02,W=Array.from({length:9},(F,V)=>[_-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-A+2*A*V/8]);if(R){const F=[[q,-A],[.21,-A-.055],[.105,-A-.12]];for(let $=0;$<=6;$++){const N=Math.PI*$/12;F.push([.068-.085*Math.sin(N),-A-.065-.085*Math.cos(N)])}W.unshift(...F);const V=[...W,[q,A]].map(([$,N])=>pt(k,$+.012,N));for(let $=1;$<V.length;$++){const[N,H]=V[$-1],[J,dt]=V[$];e.quad([N,-.03,H],[J,-.03,dt],[J,E-g,dt],[N,E-g,H])}n.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([$,N])=>pt(k,$,N)),.014)}else fo(e,k,_,T?j+.05:j,-A,A,I?G*I-.01:-.03,E-g);const C=[...W,[q,A],...R?[]:[[q,-A]]].map(([F,V])=>pt(k,F,V));n.horizontal(C,E),R&&n.horizontal(C,E-g,!1);for(let F=0;F<(R?W.length:W.length-1);F++){const[V,$]=[C[F],C[F+1]];n.quad([V[0],E-g,V[1]],[$[0],E-g,$[1]],[$[0],E,$[1]],[V[0],E,V[1]]),n.quad([$[0],E-g,$[1]],[V[0],E-g,V[1]],[V[0],E,V[1]],[$[0],E,$[1]])}}}function l(k,z){const{length:w,door:y}=k,{ax:P,az:A,cx:G,cz:j,ox:I,oz:_}=k.frame,E=i0([I-G*rc,_-j*rc],[P,A]),T=Nr.find(jt=>Wa(k,jt.p)&&Wa(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),q=.34,W=Math.min(0,...Nr.filter(jt=>Wa(k,jt.p)&&Wa(k,jt.q)).map(jt=>ve(E,...jt.p)[0])),C=yo+3.88,F=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=F.map(jt=>Ss(jt.at,C,jt.width,jt.height,jt.rise));let $=yo,N=0;y&&(N=ve(E,...y.at)[0],$=yo+(y.step??0),V.push(Ss(N,$,y.width,y.height,y.rise))),so(e,E,0,q,aa(W,w,-.02,R),V),fo(e,E,W,w,-.03,q+.02,R,R+.05);for(const jt of F){const[Ot,he,Et]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];so(s,E,.11,.16,Ss(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[ae,xe]of[[Ot,jt.at-.004],[jt.at+.004,he]])Cr(s,E,ae,xe,C+.01,Et+.02,.07,C+.6);h.seed=wi,fo(h,E,Ot-.06,he+.06,-.03,.1,C-.025,C)}if(F.length===2){const jt=(F[0].at+F[1].at)/2,Ot=pt(E,jt,.015);_r(e,Ot,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),fo(e,E,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!y)return;const H=F.length===1,J=H?-.12:0,dt=y.lanterns.map(jt=>N-jt);if(H){const jt=Math.min(...dt)-.2,Ot=Math.max(...dt)+.2,he=F[0];so(e,E,J,0,aa(jt,Ot,-.02,C-.1),[Ss(N,$,y.width,y.height,y.rise)]);for(const[xe,ee,Ut]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])so(e,E,J-Ut,.004,aa(jt-Ut,Ot+Ut,C+xe,C+ee));const Et=he.width/2,ae=C+he.height;so(e,E,-.045,0,aa(he.at-Et-.13,he.at+Et+.13,C-.04,ae+.52),[Ss(he.at,C,he.width,he.height,he.rise)]);for(const[xe,ee,Ut]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])so(e,E,-.045-Ut,.004,aa(he.at-Et-.13-Ut,he.at+Et+.13+Ut,ae+xe,ae+ee))}y.surround&&so(e,E,-.04,0,Ss(N,yo,y.width,y.height,y.rise,y.surround),[Ss(N,$,y.width,y.height,y.rise)]),y.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ot],he)=>so(e,E,-.04-jt,0,Cu(N,$+y.height+(y.surround??0)+.1+Ot,y.hood+he*.05,y.rise,he===2?.045:.052)));const mt=N-y.width/2,Dt=N+y.width/2,Tt=$+y.height-y.rise,Ct=.2;if(y.leaves==="louvred"){so(s,E,Ct,Ct+.05,Ss(N,$,y.width,y.height,y.rise,.01));for(let jt=0;jt<4;jt++)Cr(s,E,mt+y.width*jt/4+.003,mt+y.width*(jt+1)/4-.003,$+.015,Tt+.02,Ct-.04,$+.96);fo(s,E,mt,Dt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{so(f,E,Ct+.06,Ct+.1,Ss(N,$,y.width,y.height,y.rise,.01)),so(a,E,Ct,Ct+.055,Ss(N,$,y.width,y.height,y.rise,.01),[aa(mt+.08,Dt-.08,$+.005,Tt-.05)]);for(const[jt,Ot]of[[mt+.08,N-.004],[N+.004,Dt-.08]]){for(const[he,Et]of[[jt,jt+.085],[Ot-.085,Ot]])fo(a,E,he,Et,Ct+.012,Ct+.06,$+.02,Tt-.05);for(const[he,Et]of[[$+.02,$+.3],[$+.95,$+1.01],[Tt-.14,Tt-.05]])fo(a,E,jt,Ot,Ct+.016,Ct+.06,he,Et)}h.seed=bi;for(const jt of[N-.05,N+.05])fo(h,E,jt-.012,jt+.012,Ct-.03,Ct+.012,$+.98,$+1.1);for(const jt of[-1,1]){const Ot=pt(E,jt<0?mt+.045:Dt-.045,Ct-.02),he=pt(E,jt<0?mt+.19:Dt-.19,J-.16),Et=i0(jt<0?Ot:he,jt<0?[he[0]-Ot[0],he[1]-Ot[1]]:[Ot[0]-he[0],Ot[1]-he[1]]),ae=Math.hypot(he[0]-Ot[0],he[1]-Ot[1]),xe=i0(pt(Et,ae,0),[-Et.ax,-Et.az]);for(const ee of[Et,xe])Cr(a,ee,0,ae,$+.015,Tt-.04,-.04,$+.86);fo(a,Et,.01,ae-.01,-.005,.005,$+.015,Tt-.04)}}if(y.step){const jt=y.width/2+.08;fo(e,E,N-jt,N+jt,-.34,.02,yo-.01,$-.03),h.seed=Fu,fo(h,E,N-jt-.01,N+jt+.01,-.36,Ct+.05,$-.03,$+.006)}for(const jt of dt)c(E,jt,H&&jt>Math.min(...dt)-.2?J:0,yo+1.62);z===0&&_r(e,pt(E,w-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,w,y){const P=pt(k,z,w-.115);fo(e,k,z-.03,z+.03,w-.08,w,y+.06,y+.12),fo(e,k,z-.045,z+.045,w-.015,w,y-.12,y+.2),_r(e,P,y,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),h.seed=bi;for(let A=0;A<8;A++){const G=(A+.5)*Math.PI/4;h.obox(P[0]+Math.cos(G)*.0705,P[1]+Math.sin(G)*.0705,-Math.sin(G),Math.cos(G),.024,.008,y-.12,y+.1)}}function d(k){const z=i0(k.at,Mh(k.turn??0)),w=yo,y=(A,G,j)=>{const[I,_]=pt(z,A,G);return new at(I,w+j,_)},P=(A,G,j,I)=>{const[_,E,T,R]=[A,G,j,I].map(q=>[q.x,q.y,q.z]);h.quad(_,E,T,R),h.quad(R,T,E,_)};if(k.kind==="dining-set"){const A=Xa.length/2,G=Xa.width/2;for(let I=0;I<7;I++){const _=-G+Xa.width*I/7+.0025,E=-G+Xa.width*(I+1)/7-.0025;h.seed=Bu+I*.05,fo(h,z,-A,A,_,E,w+.713,w+.74);const T=(R,q)=>y(R,q,.713).toArray();h.quad(T(-A,_),T(A,_),T(A,E),T(-A,E))}h.seed=xi;for(const I of[-G+.09,G-.09])fo(h,z,-A+.05,A-.05,I-.02,I+.02,w+.66,w+.714);for(const I of[-A+.08,A-.08]){fo(h,z,I-.02,I+.02,-G+.09,G-.09,w+.66,w+.714);for(const _ of[-G+.09,G-.09])fo(h,z,I-.025,I+.025,_-.025,_+.025,w,w+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const E=(_-(j-1)/2)*.6,T=W=>I*(G+.06+W),R=.24,q=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<q.length;W++){const[C,F]=q[W-1],[V,$]=q[W];h.seed=q2,P(y(E-R+.02,T(C),F),y(E+R-.02,T(C),F),y(E+R-.02,T(V),$),y(E-R+.02,T(V),$)),h.seed=xi;for(const N of[-R,R])Zt(h,y(E+N,T(C),F),y(E+N,T(V),$),.013)}h.seed=xi,Zt(h,y(E-R,T(.56),.95),y(E+R,T(.56),.95),.013);for(const W of[-R,R])Zt(h,y(E+W,T(.02),0),y(E+W,T(.03),.64),.014),Zt(h,y(E+W,T(.5),0),y(E+W,T(.4),.42),.014),Zt(h,y(E+W,T(0),.64),y(E+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){h.seed=Vu,fo(h,z,-.25,.25,-.25,.25,w,w+.09),fo(h,z,-.21,.21,-.21,.21,w+.09,w+.14),h.seed=q2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],G=18,j=([I,_],E)=>Array.from({length:G+1},(T,R)=>{const q=R*2*Math.PI/G,W=_*(1+.1*Math.sin(q*5+E*.5)+.05*Math.sin(q*3-E));return y(Math.cos(q)*W,Math.sin(q)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),E=j(A[I],I);for(let T=0;T<G;T++)P(_[T+1],_[T],E[T],E[T+1])}}else if(k.kind==="chiminea"){const A=k.at;h.seed=wi,_r(h,A,w,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),h.seed=bi;for(let E=0;E<3;E++){const T=E*2*Math.PI/3+.4;Zt(h,y(Math.cos(T)*.12,Math.sin(T)*.12,.25),y(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const G=Ni.find(E=>E.kind==="dining-set").at,j=Math.hypot(G[0]-A[0],G[1]-A[1]),I=[(G[0]-A[0])/j,(G[1]-A[1])/j],_=i0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);so(h,_,-.03,.03,Ss(0,w+.3,.2,.22,.09))}}function p(k){const z=k[0],w=k[k.length-1],y=k.map(A=>Yn(...A,...z,...w)),P=Math.max(...y);if(P>.015){const A=y.indexOf(P);return p(k.slice(0,A+1))+p(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${w.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const i=yo/rs.stair.risers,u=Ue({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${i})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${i-g}-foot) : 0.;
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
}`}),b=Ue({key:"gateway-stone",surface:`${Ac}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${i}*floor(wp.y/${i}+.5);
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
  s.albedo=gateStone(stone,pixel,step(${yo-.01},level),s.rough,s.height);
  if(level<${yo-.01}){
    vec2 flight=mat2(${To.ax},${To.cx},${To.az},${To.cz})*
                (wp.xz-vec2(${To.ox},${To.oz}));
    float toe=length(vec2(flight.x-${rs.stair.tread}*level/${i},max(abs(flight.y)-${rs.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${Is.front+Is.r}),flight.y-${Is.across}))-${Is.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${Mi(pn).map(p).join("")}
    } else {
      ${Mi(O0).map(p).join("")}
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
}`}),x=Ue({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,w,y=!0)=>{if(!z.idx.length)return;const P=new d0(z.build(),w);P.name="NP1-"+k,P.castShadow=y,P.receiveShadow=!0,o.add(P)};return S("paving",n,b,!1),S("soil",r,t.soilMound,!1),S("white",e,u),S("shutters",s,t.timberDark),S("doors",a,t.timberDark),S("glass",f,t.glass,!1),S("pieces",h,x),o}const aa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Wa=(t,o)=>{const[e,n]=ve(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function Mi(t){const o=[],e=t.edges.map((a,f)=>a.kind==="face"&&!t.openings.some(h=>h.edge===f)),n=e.length,r=e.findIndex((a,f)=>a&&!e[(f+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const f=(r+a)%n;if(!e[f]){s=!1;continue}const{a:h,b:m}=al(t,f);s||o.push([h]),o[o.length-1].push(m),s=!0}return o}const D2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],ki=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Ou=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:D2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:D2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:ki},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:ki},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:ki}],Hu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function ad(t,o,e=Ou){const n=(r,[s,a])=>{const f=r.to[0]-r.from[0],h=r.to[1]-r.from[1],m=Math.hypot(f,h),g=((s-r.from[0])*f+(a-r.from[1])*h)/m;return g>-.05&&g<m+.05&&Math.abs((s-r.from[0])*h-(a-r.from[1])*f)/m<.12};return e.find(r=>n(r,t)&&n(r,o))}const Fr=["IMG_3168.jpg","IMG_3167.jpg"],zi={id:"north-pool-east-front-balcony",from:[-156.05,16.44],to:[-153.87,19.79],openings:[{u:1.1,width:.75,y:.06,top:2.15,kind:"shutters"},{u:2.9,width:.78,y:.06,top:2.15,kind:"shutters"},{u:.75,width:.7,y:2.78,top:4.95,kind:"shutters"},{u:2,width:.75,y:2.78,top:4.95,kind:"shutters"},{u:3.2,width:.72,y:2.78,top:4.95,kind:"shutters"}],balcony:{from:.05,to:3.95,floor:2.75,depth:.95},lamps:[],confidence:"estimated",evidence:Fr},Yu=[{id:"north-pool-east-front-bays",from:[-160.67,8.75],to:[-156.05,16.44],openings:[{u:2.1,width:1.55,y:.06,top:2.5,kind:"shutters"},{u:2.3,width:.95,y:4.46,top:5.5,kind:"shutters"},{u:6.65,width:1.78,y:.06,top:2.35,kind:"shutters",hood:!0},{u:6.05,width:.85,y:4,top:5.35,kind:"shutters"},{u:7.3,width:.85,y:4,top:5.35,kind:"shutters"}],bay:{from:.5,to:4,top:4.4},lamps:[[5.2,1.9],[8.2,1.85]],confidence:"estimated",evidence:Fr},{id:"north-pool-east-front-end",from:[-153.87,19.79],to:[-151.61,23.59],openings:[{u:1.85,width:.85,y:2.75,top:4.95,kind:"shutters",rail:!0},{u:1.8,width:1.45,y:.9,top:2.1,kind:"shutters",hood:!0}],lamps:[[.45,1.75]],confidence:"estimated",evidence:Fr},{id:"north-pool-east-side-wall",from:[-151.46,23.88],to:[-155.95,26.52],openings:[{u:1.85,width:.5,y:4.2,top:4.8,kind:"shutters"},{u:3.4,width:.95,y:.7,top:1.95,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Fr},{id:"north-pool-west-front",from:[-194.47,24.95],to:[-189.97,32.55],openings:[{u:.95,width:1.4,y:.06,top:2.2,kind:"shutters"},{u:3.27,width:.85,y:1.1,top:2.1,kind:"shutters"},{u:6.1,width:.85,y:.06,top:2.15,kind:"shutters"},{u:.95,width:.9,y:3.15,top:5.1,kind:"shutters",rail:!0},{u:6.3,width:.85,y:3.15,top:5.1,kind:"shutters",rail:!0}],lamps:[],confidence:"estimated",evidence:["IMG_2206.jpg"]}],W2=[[-156.05,16.44],[-156.79,16.88],[-154.74,20.31],[-153.87,19.79]],L2=(t,o)=>Math.hypot(t[0]-o[0],t[1]-o[1])<.05;function Xu(t,o){const e=W2.findIndex(s=>L2(s,t)),n=W2.findIndex(s=>L2(s,o));if(e>=0&&n>=0&&Math.abs(e-n)===1){if(Math.min(e,n)!==1)return"open";const s=[zi.from,zi.to];return{front:zi,wall:e<n?s:[s[1],s[0]]}}const r=ad(t,o,Yu);return r&&{front:r}}const h1=[-160.67,8.75],gc=[-151.61,23.59],rd=Math.hypot(gc[0]-h1[0],gc[1]-h1[1]),vc=(gc[0]-h1[0])/rd,wc=(gc[1]-h1[1])/rd,ls=([t,o])=>[h1[0]+vc*t-wc*o,h1[1]+wc*t+vc*o],w1=Math.atan2(wc,vc),Zu=[[.4,-.1],[17.2,-.1],[17.2,2.4],[15.6,3],[9.8,2.95],[4.2,2.95],[.4,2.75]].map(ls),Ku=[[.6,2.6],[17.2,2.2],[17.2,4.1],[9.8,4.4],[.6,4.1]].map(ls),Ju=[[-183.3,30.08],[-180.4,34.3],[-183.22,36.04],[-187,38.3],[-187,29.75],[-184,29.8]],Qu=[{from:[-187,38.25],to:[-187,29.75],gate:co.gates.find(t=>t.id==="west-patio-gate-1")},{from:[-187,29.75],to:[-184,29.8],gate:void 0},{from:[-184,29.8],to:[-183.3,30.08],gate:void 0},{from:[-183.3,30.08],to:[-180.5,34.15],gate:co.gates.find(t=>t.id==="west-patio-gate-2")}],t4=[[-194.4,25.05],[-190,32.5],[-187.12,32.3],[-187.12,29.9],[-190.6,25.05]],e4=[[[-190.2,25.05],[-188.1,25],[-187,25.9],[-186.2,27],[-184.3,28.65],[-182.5,28.95],[-181.2,29.4],[-183.4,29.95],[-184,29.7],[-186.9,29.65],[-187.3,29.75]],[[-183.1,29.65],[-180.3,29.65],[-179.95,31.4],[-180.35,34.1]]],o4=co.furniture.find(t=>t.id==="west-patio-parasol"),s4=[{kind:"parasol",at:o4.at,angle:0,color:"lilac"},{kind:"bistro",at:[-190.7,27.2],angle:.5,dark:!0},{kind:"parasol",at:[-191.9,26.3],angle:0,closed:!0,color:"white"},{kind:"table",at:ls([2.3,1.75]),angle:w1+.2,chairs:6,dark:!0},{kind:"lounger",at:ls([.95,2.1]),angle:w1+1.3,dark:!0},{kind:"lounger",at:ls([6.2,1.25]),angle:w1+1.4,dark:!0},{kind:"lounger",at:ls([7.1,1.2]),angle:w1+1.4,dark:!0},{kind:"table",at:ls([14.9,1.35]),angle:w1,chairs:4,dark:!0}],n4=[...[[3.35,5.6],[7.75,9.95],[10.75,13.8]].map(([t,o])=>({from:ls([t,2.15]),to:ls([o,2.15]),height:1.5,depth:.85})),{from:[-190,25.75],to:[-187.65,29.2],height:1.15,depth:.7}],a4=[{at:[-181.85,33.55],radius:.75,height:2.3},{at:[-182.5,29.9],radius:.45,height:1.05}],r4=[{at:ls([5.2,2.85]),height:4.2,crown:1.7},{at:ls([15.9,2.75]),height:4.2,crown:1.7}],c4=(t,o)=>t>-188&&t<-180&&o>29&&o<38,Gr=[-wc,vc],La=(t,o,e,n,r,s,a)=>({path:[0,.35,.7,1].map((f,h)=>{const m=h%2?.16:-.08;return[t[0]+o[0]*.08-o[1]*m,e+(n-e)*f,t[1]+o[1]*.08+o[0]*m]}),out:o,spread:r,leaves:s,pink:a}),i4=[La([-183.35,29.95],[.5,-.86],.9,2.4,.95,1300,.6),La([-193.36,26.84],[.86,-.51],.1,3,.5,520,0),La(ls([.75,0]),Gr,.1,3.1,.5,420,0),La(ls([3.75,0]),Gr,.1,3,.5,420,0),La(ls([8.6,0]),Gr,.1,2.9,.6,520,.06),La(ls([15.9,0]),Gr,.1,2.6,.7,600,0)];function l4(t){const o=new So;o.name="NP2-patios";const e=new Fe,n=new Fe,r=new Fe,s=new Fe,a=new Fe,f=new Fe,h=new Fe;e.horizontal(Zu,.022),r.horizontal(Ku,.016),e.horizontal(t4,.022),n.horizontal(Ju,.022);for(const l of e4)r.horizontal(l,.012);for(const{from:l,to:c,gate:d}of Qu){const p=Math.hypot(c[0]-l[0],c[1]-l[1]),i=(c[0]-l[0])/p,u=(c[1]-l[1])/p,b=(y,P,A,G,j,I)=>y.obox(l[0]+i*(P+A)/2,l[1]+u*(P+A)/2,i,u,A-P,G*2,j,I);if(!d){b(s,-.1,p+.1,.1,0,1.7),b(s,-.13,p+.13,.13,1.7,1.76);continue}const x=d.wall,S=x+d.rise,k=d.width/2,z=(d.at[0]-l[0])*i+(d.at[1]-l[1])*u;b(s,-.1,z-k,.1,0,x),b(s,z+k,p,.1,0,x),b(s,-.13,z-k-.2,.13,x,x+.06),b(s,z+k+.2,p+.03,.13,x,x+.06),b(s,z-k-.2,z+k+.2,.13,d.height,S),b(s,z-k-.26,z+k+.26,.17,S,S+.06);const w=d.width/6;for(let y=0;y<6;y++)b(a,z-k+w*y+.006,z-k+w*(y+1)-.006,.025,.05,d.height);for(const y of[.3,d.height-.3])b(a,z-k,z+k,.045,y,y+.1)}const m=Yi({cloth:f,tiles:n,white:s,frame:s,wood:s}),g=Yi({cloth:f,tiles:n,white:s,frame:h,wood:h});for(const l of s4)(l.dark?g:m)(l,l.at[0],.022,l.at[1],l.angle);const v=(l,c,d,p=!0)=>{const i=new d0(c.build(),d);i.name="NP2-patio-"+l,i.castShadow=p,i.receiveShadow=!0,o.add(i)};return v("stone",e,od(),!1),v("tiles",n,t.terracotta,!1),v("lawn",r,t.lawn,!1),v("white",s,t.painted),v("gates",a,t.timberDark),v("cloth",f,sd()),v("iron",h,t.ironBlack),o}const Xi=.026,cd=46,Vn=cd*Xi/2;function h4(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new tr(e);r.colorSpace=fl;const s=hc(r,new ge(.95,.94,.89),"W1-letters"),a=[],f=[],h=[];let m=13.21,g=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){m-=.09;continue}n.fillText(c,(g+.5)*116,149,88),o("ironBlack",m-.04,m+.04,.97,.991,1.976,2.15);for(const[p,i]of[[0,1],[1,1],[0,0],[1,0]])a.push(...N0(f0(m+(.5-p)*.079,.968,2.063+(i-.5)*.167))),f.push((g+p)*116/1536,i);const d=g*4;h.push(d,d+2,d+1,d+2,d+3,d+1),m-=.085,g++}const v=new mo;v.setAttribute("position",new A0(a,3)),v.setAttribute("uv",new A0(f,2)),v.setAttribute("aSeed",new A0(new Array(a.length/3).fill(0),1)),v.setIndex(h),v.computeVertexNormals(),s.side=jo;const l=new d0(v,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function d4(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(m,g,v,l){const c=l/2;o("lanternPane",m-c*.82,m+c*.82,g-c*.82,g+c*.82,v,v+l*1.32);for(const p of[-1,1])for(const i of[-1,1]){const u=f0(m+p*c*.78,g+i*c*.78,v),b=f0(m+p*c,g+i*c,v+l*1.35);Zt(r,u,b,.01),Zt(r,b,f0(m,g,v+l*1.87),.018)}o("ironBlack",m-c*.86,m+c*.86,g-c*.86,g+c*.86,v-.014,v+.014),o("ironBlack",m-c*1.15,m+c*1.15,g-c*1.15,g+c*1.15,v+l*1.31,v+l*1.36);const d=(p,i,u)=>N0(f0(m+(p===0||p===3?-i:i),g+(p<2?-i:i),v+l*u));for(let p=0;p<4;p++){const i=(p+1)%4;r.quad(d(i,c*1.15,1.36),d(p,c*1.15,1.36),d(p,.018,1.86),d(i,.018,1.86))}Zt(r,f0(m,g,v+l*1.72),f0(m,g,v+l*2.07),.035,.012)}function f(m,g,v,l,c){const d=m-v/2,p=m+v/2;o("painted",d-.055,p+.055,g-.19,g+.08,l-.19,l),o("terracotta",d-.05,p+.05,g-.205,g+.12,l,l+.032),o("painted",d-.07,p+.07,g-.18,g+.08,c,c+.085),o("painted",d-.105,p+.105,g-.21,g+.04,c+.085,c+.14);const i=Math.round(v/.109);for(let u=0;u<=i;u++){const b=d+u*v/i;o("ironGreen",b-.009,b+.009,g-.169,g-.15,l+.03,c)}for(const u of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",d-.012,p+.012,g-.178,g-.153,u,u+.021);for(const b of[d,p])o("ironGreen",b-.011,b+.011,g-.16,g+.06,u,u+.021)}}n.forEach(({s:m,face:g,width:v,sill:l,head:c},d)=>{if(d)for(const i of[-1,1]){const u=m+i*v*.25;o("timberBench",u-v*.245,u+v*.245,g+.077,g+.122,l,c);for(const b of[-1,1]){const x=u+b*(v*.25-.032);o("timberDark",x-.029,x+.029,g+.047,g+.079,l,c)}for(let b=l+.09;b<c-.05;b+=.055)o("timberDark",u-v*.25+.061,u+v*.25-.061,g+.064,g+.08,b,b+.043)}if(!d){o("timberBench",m-.405,m+.405,g+.092,g+.122,l,c),o("timber",m-.322,m+.322,g+.07,g+.092,l+.092,c-.1),o("timberBench",m-.295,m+.295,g+.062,g+.07,l+.123,c-.128);for(const u of[-1,1]){const b=m+u*.37;o("timberDark",b-.036,b+.036,g+.035,g+.1,l,c)}for(let u=0;u<48;u++){const b=m-.48+u*.02;o("painted",b,b+.02,g-.064,g+.014,l-.15-.045*Math.sin(Math.PI*(u%12)/12),l)}o("terracotta",m-.5,m+.5,g-.052,g+.119,l-.044,l+.011);for(const u of[-1,1]){const b=m+u*(v/2+.055);o("painted",b-.055,b+.055,g-.047,g+.02,l-.14,c+.043)}const i=[[m-Vn,c]];for(let u=0;u<cd;u++){const b=u*Xi-Vn,x=m+((u+1)*Xi-Vn),S=2.59+.122*Math.cos(5.1*b);i.push([m+b,S],[x,S]),o("painted",m+b,x,.804,1.32,S-.006,S+.065),o("coping",m+b,x,.846,.99,S-.043,S-.005)}i.push([m+Vn,c]),so(e("stucco"),Vs,.985,1.26,i);return}o("stucco",m-v/2,m+v/2,g,g+.047,l,l+.49),o("stucco",m-v/2,m+v/2,g,g+.047,c-.23,c),o("terracotta",m-v/2,m+v/2,g-.02,g+.06,l+.49,l+.515),o("stucco",m-v/2-.035,m+v/2+.035,g-.148,g+.005,0,l-.19),o("painted",m-v/2-.05,m+v/2+.05,g-.175,g-.14,0,.756),f(m,g,v,l,c),o("timberDark",m-.48,m+.48,g-.011,g+.025,4.18,5.54),f(m,g,.96,4.18,5.54);const p=m+.99;o("ironBlack",p-.05,p+.05,g-.045,g+.02,2.42,2.86),Zt(r,f0(p,g,2.56),f0(p,g-.45,2.56),.017);for(let i=0;i<22;i++){const u=b=>f0(p,g-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Zt(r,u(i*.237),u((i+1)*.237),.008)}for(const i of[.093,.303]){const u=b=>f0(p,g-i+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Zt(r,u(.3*b),u(.3*(b+1)),.006)}a(p,g-.44,2.565,.225)}),h4(t,o);for(const[m,g,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",m,g,v-.032,v,3.52,3.6),o("stucco",m,g,v-.12,1.93,6.23,6.36),o("coping",m,g,v-.19,v-.12,6.29,6.36);const l=Math.ceil((g-m)/.166);for(let c=0;c<l;c++){const d=m+(c+.5)*(g-m)/l;Zt(e("roof"),f0(d,v-.2,6.39),f0(d,1.95,6.54),.083,.071,10)}}Zt(e("painted"),f0(19.63,1.046,.59),f0(19.63,1.046,6.28),.044);for(const m of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,m,m+.029),Zt(s,f0(19.63,1.046,m),f0(19.63,1.046,m+.029),.05,.05,10);for(let m=0;m<30;m++){const g=-1.93+m*.031,v=2.02+.14*Math.sin(m*Math.PI/30);o("stucco",8.84,9.16,g,g+.031,1.97,v),o("painted",8.8,9.2,g,g+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,f0(9.58,-1.88,1.05),f0(9.58,-1.88,3.58),.057,.034,10),Zt(s,f0(9.58,-1.88,1.05),f0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let m=0;m<=30;m++){const g=-.905+m*.0314;o("steel",10.046,10.152,g,g+.006,.577,.581)}for(let m=0;m<3;m++)for(let g=0;g<2;g++)o("ironBlack",10.11+m*.06,10.14+m*.06,-1.26+.11*g,-1.17+.11*g,.578,.581);function h(m,g,v,l,c,d){const p=(b,x)=>N0(f0(b,x,$a(b)+d)),i=[p(g,l),p(g,c),p(v,c),p(v,l)];e(m).quad(i[0],i[1],i[2],i[3]);const u=d<=.005?d+.001:d-.0049;for(let b=0;b<4;b++){const x=i[b],S=i[(b+1)%4];e(m).quad([x[0],x[1]-u,x[2]],[S[0],S[1]-u,S[2]],S,x)}}h("ironBlack",8.51,8.89,-.514,-.124,.003),h("pot",8.52,8.88,-.503,-.137,.005);for(let m=0;m<19;m++)h("terracotta",8.535+.018*m,8.539+.018*m,-.49,-.15,.006);h("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[m,g,v,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=g-l/2,d=g+l/2,p=m-v/2,i=m+v/2;if(h("ironBlack",p,i,c,d,.003),h(m<15?"coping":"ironGreen",p+.012,i-.012,c+.012,d-.012,.005),m>15){for(let u=c+.025;u<d-.018;u+=.016)h("ironBlack",p+.018,i-.018,u,u+.005,.0065);if(m<29)for(let u=p+.025;u<i-.018;u+=.022)h("ironBlack",u,u+.004,c+.018,d-.018,.0075);for(const u of[-.019,.019])h("ironBlack",m-.01,m+.01,g+u-.015,g+u+.015,.009)}else h("ironBlack",m-.013,m+.013,g-.011,g+.011,.007)}}const R2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function f4(t,o){const e=new So;e.name="W1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Fe),n.get(d)}const s=(d,p,i)=>{const[u,b]=d===Ic?pl(p):z0(d,p);return[u,i,b]},a=(d,p,i,u,b,x,S)=>{if(d==="coping"){Fo(r(d),[s(p,u,S),s(p,b,S),s(i,b,S),s(i,u,S)],S-x);return}const[k,z]=z0((p+i)/2,(u+b)/2);x>0&&r(d).quad(s(p,u,x),s(i,u,x),s(i,b,x),s(p,b,x)),r(d).obox(k,z,Vs.ax,Vs.az,i-p,b-u,x,S)};function f(d,p,i,u=!0){const b=new d0(p.build(),i);b.name=d,b.receiveShadow=!0,b.castShadow=u,e.add(b)}const h=new Fe;for(let d=1;d<Qa.length;d++){const[p,i]=Qa[d-1],[u,b]=Qa[d],x=d===4?1.12:1.03;h.quad(s(p,-x,i),s(p,x,i),s(u,x,b),s(u,-x,b));for(const S of[-1,1]){if(S<0&&p===10.1)continue;const k=x*S,z=[s(p,k,0),s(u,k,0),s(u,k,b),s(p,k,i)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const m=r("stucco");h.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),m.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function g(d,p,i,u){m.quad(s(d,p,0),s(d,i,0),s(d,i,u),s(d,p,u))}g(2,-1.03,1.03,.85),g(11.5,-1.12,-1.5,.57),g(11.5,1.03,1.12,.57),f("W1-paving",h,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const p=d<0?-1.08:.99,i=p+.09,u=r("painted"),b=$a(2)+.023,x=$a(6.4)+.023;u.quad(s(2,p,b),s(2,i,b),s(6.4,i,x),s(6.4,p,x));for(const[S,k,z]of[[2,6.4,i],[6.4,2,p]])u.quad(s(S,z,0),s(k,z,0),s(k,z,$a(k)+.023),s(S,z,$a(S)+.023));u.quad(s(2,p,0),s(2,i,0),s(2,i,b),s(2,p,b)),u.quad(s(6.4,i,0),s(6.4,p,0),s(6.4,p,x),s(6.4,i,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(d,p,i,u)=>({left:z0(d,p),right:z0(d,i),base:0,top:u});Sa(r("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),Sa(r("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,p,i,u){const{s:b,face:x,width:S,sill:k,head:z}=R2[d],w=b-S/2,y=b+S/2,P=d===0?1.26:1.91;d===0?so(r("stucco"),Vs,x,P,[[p,0],[i,0],[i,u],[b+Vn,u],[b+Vn,z],[y,z],[y,k],[w,k],[w,z],[b-Vn,z],[b-Vn,u],[p,u]]):so(r("stucco"),Vs,x,P,[[p,0],[i,0],[i,u],[p,u]],[[[w,k],[y,k],[y,z],[w,z]]]),a("timberDark",w,y,x+.12,x+.18,k,z),d&&a("painted",p,i,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new d0(new Lo(.48,1.05,Nn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Nn.x,Nn.soil/2,Nn.z),c.receiveShadow=!0,e.add(c),d4(e,a,r,R2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var p;d instanceof d0&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((p=d.material.map)==null||p.dispose(),d.material.dispose()))})};for(const[d,p]of n)f("W1-"+d,p,t[d]);return e}const la=.051;function p4(t){const o=new So;o.name="Eva-steps",o.position.set(xs.ox,0,xs.oz),o.rotation.y=Math.atan2(-xs.az,xs.ax);const e=new Fe,n=new Fe,[r,s]=S0.across;S0.risers.forEach((h,m)=>{const g=S0.risers[m+1]??S0.end,v=.5*(m+1)/S0.risers.length,l=v-la;e.box(h,0,r,g,l,s),n.box(h,l,r,h+la,v,s),n.quad([h+la,l,r],[h+la,v,r],[g,v,r],[g,l,r]),n.quad([g,l,s],[g,v,s],[h+la,v,s],[h+la,l,s]),n.quad([g,l,r],[g,v,r],[g,v,s],[g,l,s])});function a(h,m,g){const v=(p,i)=>e.vertex([p,i,h],[0,0,g],p,i),l=v(0,0),c=v(m,0),d=v(m,.5*m/S0.end);e.tri(l,g>0?c:d,g>0?d:c)}a(-.64,S0.end,-1),a(r,S0.risers[0],1);for(const[h,m]of[[-1.05,-.64],[s,1.05]])e.quad([S0.end,0,h],[S0.end,0,m],[S0.end,.5,m],[S0.end,.5,h]);const f=Ue({key:"eva-stone",surface:`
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
}`});for(const h of[new d0(e.build(),t.painted),new d0(n.build(),f)])h.name=h.material===f?"Eva-stone":"Eva-risers",h.castShadow=h.receiveShadow=!0,o.add(h);return o}const xc=ji.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),u4="elena-south-lawn-west-wall",Gn=(t,o)=>i0(t,[o[0]-t[0],o[1]-t[1]]),Vr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function En(t){return(o,e,n,r,s,a,f)=>{const[h,m]=pt(t,(e+n)/2,(r+s)/2);o.obox(h,m,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,f)}}function Si(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];En(Gn(s,a))(t,-.012,Vr(s,a)+.012,-e/2,e/2,0,n)}}function Er(t,o,e,n,r=!1,s=!1,a,f){const h=e/2,m=Math.min(.02,h*.68),g=o.map(([d,p])=>new R0(d,p)),v=[],l=(d,p,i=0,u=0)=>{const b=Mt(h,.06,u),x=Mt(m,.001,u),S=[];a!==void 0&&(i=Math.max(i,a-n));const k=(z,w,y,P)=>S.push(t.vertex([d.x-p.y*z,w>0?w+i:0,d.y+p.x*z],[-p.y*y,P,p.x*y],z,w));k(-b,0,-1,0);for(const z of[-1,1])for(let w=0;w<=5;w++){const y=(z<0?w:5-w)*Math.PI/10;k(z*(b-x+x*Math.cos(y)),n-x+x*Math.sin(y),z*Math.cos(y),Math.sin(y))}k(b,0,1,0),v.push(S)},c=g.length;if(g.forEach((d,p)=>{const i=d.clone().sub(g[(p+c-1)%c]).normalize(),u=g[(p+1)%c].clone().sub(d).normalize();if(!r&&(p===0||p===c-1)){if(l(d,p===0?u:i,s&&p===0?b0:0),s&&p===0){const z=ve(g0,d.x,d.y)[0],w=u.x*g0.ax+u.y*g0.az;l(d.clone().addScaledVector(u,(No-z)/w),u,b0)}return}const b=Math.atan2(i.cross(u),i.dot(u));if(Math.abs(b)<.001){l(d,u);return}const x=h+.006,S=d.clone().addScaledVector(i,-x*Math.tan(Math.abs(b)/2)),k=S.clone().addScaledVector(new R0(-i.y,i.x),Math.sign(b)*x);for(let z=0;z<=10;z++){const w=b*z/10,y=S.clone().rotateAround(k,w),P=s&&p===1?b0*ve(g0,y.x,y.y)[0]/No:0;l(y,new R0(Math.cos(i.angle()+w),Math.sin(i.angle()+w)),P)}}),f){const d=new R0(...f),p=g[c-1],i=p.clone().sub(g[c-2]).normalize(),u=d.clone().sub(p).dot(i),b=d.clone().sub(p).addScaledVector(i,-u);for(let x=1;x<=12;x++){const S=x/12,k=Os(0,1,S);l(p.clone().addScaledVector(i,u*S).addScaledVector(b,k),i,(.2-n)*k,k)}}r&&v.push(v[0]);for(let d=1;d<v.length;d++){const p=v[d-1],i=v[d];for(let u=1;u<p.length;u++)t.tri(p[u-1],p[u],i[u]),t.tri(p[u-1],i[u],i[u-1])}if(!r){const d=[v[0].slice().reverse()];f||d.push(v[v.length-1]);for(const p of d){const i=p.map(x=>t.pos.slice(x*3,x*3+3)),u=new at().subVectors(new at(...i[1]),new at(...i[0])).cross(new at().subVectors(new at(...i[i.length-1]),new at(...i[0]))).normalize(),b=i.map(x=>t.vertex(x,[u.x,u.y,u.z],0,x[1]));for(let x=2;x<b.length;x++)t.tri(b[0],b[x-1],b[x])}}}function m4(t){const{s:o,o:e}=Cn.lamp,n=(s,a)=>pt(vo,o+s,e+a),r=(s,a,f=16,h=[0,0])=>{const m=a.map(([v,l])=>Array.from({length:f},(c,d)=>{const p=.081+(v-2.802)*.045/.333,i=(d+.5)*2*Math.PI/f,u=f===4?Math.SQRT2:1,[b,x]=n(l*u*Math.cos(i)+h[0]*p,l*u*Math.sin(i)+h[1]*p);return[b,v,x]})),g=(v,l)=>s.horizontal(m[v].map(([c,,d])=>[c,d]),a[v][0],l);g(0,!1);for(let v=1;v<m.length;v++)for(let l=0;l<f;l++){const c=(l+1)%f;s.quad(m[v-1][l],m[v][l],m[v][c],m[v-1][c])}g(m.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function g4(t,o,e,n,r){const s=new Fe;for(const Et of xc)s.horizontal(Et,.098);const a=new d0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const f=new Fe;for(const Et of ji.borders){const ae=Et.id==="cervantes-elena-lawn-1-curb",xe=ae?[xc[0][3],...Et.points]:Et.points;Er(f,xe,.106,.145,!1,ae)}const h=ji.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(h.ring,.006);for(const Et of Ma.planters){if(Et.id!=="elena-south-east-bed-house"){Er(f,Et.ring,Et.wall,Et.height,!0);continue}const ae=Gn(wa.pts[0],wa.pts[1]),xe=-(wa.hw+.06),ee=pt(ae,9.9,xe),Ut=[pt(ae,Et.s[1],xe),Et.ring[2],Et.ring[3],Et.ring[0],pt(ae,9.2,Et.o[0])];Er(f,Ut,Et.wall,Et.height,!1,!1,void 0,ee)}const m=i0(U0.origin,U0.along),g=U0.steps[0],[v,l]=ve(g0,...pt(m,g.width/2+.07,g.back)),c=.235,d=(U0.bed.height-c)*No/b0;Er(f,[[5.02,.85],[d,.85],[v,.85],[v,l]].map(([Et,ae])=>pt(g0,Et,ae)),.14,c,!1,!0,U0.bed.height);const i=new d0(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,e.add(i);const u=(Et,ae,xe,ee,Ut)=>{const Ae=En(Et),ce=ae-xe/2,Kt=ae+xe/2,_e=Math.sign(Ut);for(let De=0;De<10;De++){const Xe=ce+xe*De/10;Ae(t.timberDark,Xe,Xe+xe/10-.004,Ut,Ut+_e*.033,.07,ee)}for(const De of[ce-.09,Kt])Ae(t.painted,De,De+.09,Ut,Ut+_e*.085,0,ee+.12);Ae(t.painted,ce-.1,Kt+.1,Ut,Ut+_e*.12,ee,ee+.12),Ae(t.terra,ce-.04,Kt+.04,Ut,Ut+_e*.2,0,.1),Ae(t.ironB,Kt-.17,Kt-.08,Ut+_e*.03,Ut+_e*.094,1,1.046)};for(const Et of Xr.walls.filter(ae=>ae.id.startsWith("elena-south-")))for(let ae=1;ae<Et.points.length;ae++){const xe=Et.points[ae-1],ee=Et.points[ae],Ut=Gn(xe,ee),Ae=Vr(xe,ee),ce=Et.thickness/2,Kt=En(Ut),_e=Et.id==="elena-south-mouth-patio-wall"&&ae===1,De=_e?.765:0,Xe=_e?.142:0;if(_e&&Kt(t.painted,0,Ae,-ce,ce,0,Xe),Kt(t.painted,De,Ae,-ce,ce,Xe,Et.height),Kt(t.painted,De-.025,Ae+.025,-ce-.03,ce+.03,Et.height,Et.height+.065),_e){const te=ce+.03;t.painted.horizontal([pt(Ut,De-.025,-te),pt(Ut,Ae+.025,-te),pt(Ut,Ae+.025,te),pt(Ut,De-.025,te)],Et.height,!1)}for(const te of Et.doors){const[$t]=ve(Ut,te.at[0],te.at[1]);$t>0&&$t<Ae&&u(Ut,$t,te.width,te.height,-ce)}for(const te of Cn.climbers.filter($t=>$t.wall===Et.id&&$t.segment===ae-1)){const $t=te.side==="west"?1:-1;r.push({p:pt(Ut,te.from,$t*ce),q:pt(Ut,te.to,$t*ce),n:[$t*Ut.cx,$t*Ut.cz],top:te.height+.24,base:te.height*.46})}if(Et.id===u4&&ae===1){const te=Cn.sign;[...te.plaques].reverse().forEach(($t,et)=>{const[kt,ut]=pt(Ut,te.from+te.plaqueWidth/2+et*(te.plaqueWidth+te.gap),-ce);n.push({x:kt,z:ut,y:te.y,nx:-Ut.cx,nz:-Ut.cz,text:$t,w:te.plaqueWidth,h:te.plaqueHeight,darkTiles:!0})})}}for(const Et of Cn.facade){const ae=En(Gn(Et.face[0],Et.face[1]));for(const xe of Et.boxes)ae(t.painted,xe.along[0],xe.along[1],-xe.out[1],-xe.out[0],xe.y[0],xe.y[1])}const b=Ma.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),m4(t);const{wall:x,pergola:S,steps:k}=Qs,[z,w]=x.points,y=Gn(z,w);Si(t.painted,x.points,x.thickness,x.height),Si(t.painted,x.points,x.thickness+.05,.14),u(y,x.door.along,x.door.width,x.door.height,x.thickness/2);const[P,A]=S.points,G=Gn(P,A),j=Vr(P,A),I=En(G),_=S.depth/2,E=S.width/2;for(const Et of[0,j])I(t.ironG,Et-E/2,Et+E/2,-.05,.05,0,S.height),I(t.ironG,Et-E,Et+E,-.08,.08,0,.18),I(t.painted,Et-E,Et+E,-_,_,S.height-.1,S.height+.04);const T=new dn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new jn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(G.az,G.ax));for(const Et of[-_,0,_-.094]){const ae=new d0(R,o.painted),[xe,ee]=pt(G,0,Et);ae.position.set(xe,S.height,ee),ae.castShadow=ae.receiveShadow=!0,e.add(ae)}for(let Et=0;Et<=12;Et++){const ae=Et/12,xe=S.height+.105+.18*(1-(2*ae-1)**2);I(t.timberDark,ae*j-.022,ae*j+.022,-_-.06,_+.06,xe,xe+.05)}const q=Ba.planter,W=Zi;Si(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=En(nr);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,ae)=>{const xe=k.risers[ae+1]??k.end,ee=hn*(ae+1)/k.count;C(t.painted,Et,xe,-.41,.41,0,ee),C(t.terra,Et+.065,xe,-.39,.39,ee,ee+.004)});const F=En(xs),V=nn.gatewayAlong,$=nn.opening/2,N=.51+nn.height;for(const Et of[-1,1]){F(t.painted,V-.15,V+.15,Et*$,Et*($+nn.pierWidth),0,N);for(let ae=0;ae<=9;ae++){const xe=V-.95+ae*.09;F(t.ironG,xe-.01,xe+.01,Et*.816,Et*.842,.54,N-.08)}for(const ae of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,V-.97,V-.12,Et*.807,Et*.85,ae,ae+.03)}F(t.painted,V-.15,V+.15,-$-nn.pierWidth,$+nn.pierWidth,N,N+nn.headHeight),F(t.painted,V-.2,V+.2,-$-.33,$+.33,N+nn.headHeight,N+nn.headHeight+.07);const H=Ba.gateway,[J,dt]=H.points,mt=Gn(J,dt),Dt=En(mt),Tt=Gn(Ba.lane.from,Ba.lane.to),Ct=-ve(Tt,...J)[1]/(mt.ax*Tt.cx+mt.az*Tt.cz),[jt,Ot]=H.opening.map(Et=>Ct+Et),he=H.pier;Dt(t.painted,0,jt,-.125,.125,0,H.height),Dt(t.painted,Ot,Vr(J,dt),-.125,.125,0,H.height);for(const Et of[jt-he.width,Ot])Dt(t.painted,Et,Et+he.width,-.37/2,he.depth/2,0,he.height);Dt(t.painted,jt,Ot,-.125,.125,H.height,he.height),Dt(t.painted,jt-.46,Ot+.46,-.23,.23,he.height,he.height+.1);for(let Et=0;Et<14;Et++)Dt(t.ironB,Ot-.042,Ot,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])Dt(t.ironB,Ot-.046,Ot,.11,1.51,Et,Et+.04)}const Zi=[...Ba.planter.ring,...Qs.cap.ring.slice(1,-1).reverse()];function v4(t){const o=h0+.3,e=h0+K1+.12,n=za/2+.04;for(const{side:r,bays:s}of i1){const a=(f,h,m,g,v,l,c)=>{const[d,p]=pt(Me,(h+m)/2,r*(g+v)/2);f.obox(d,p,Me.ax,Me.az,m-h,v-g,l,c),l>0&&f.horizontal(T0(Me,h,m,r*g,r*v),l,!1)};for(const f of s)a(t.stucco,f-n-.005,f+n+.005,o-.005,e+.005,wn-.005,5.8),a(t.stucco,f-n-.005,f+n+.005,e-.06,e+.005,0,wn);a(t.stucco,.003,1.02,o-.005,h0+1.005,wn-.005,5.76),a(t.painted,-.32,.035,h0-.115,o+.018,0,.74),a(t.painted,-.33,.048,h0-.126,o+.028,.74,.776)}}function C2(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,f=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],h=i=>f+(a?i:-i),m=(i,u,b)=>[o.p[0]+o.d[0]*i+o.n[0]*u,b,o.p[1]+o.d[1]*i+o.n[1]*u],g=(i,u,b,x,S,k,z)=>{const[w,,y]=m((u+b)/2,(x+S)/2,0);i.obox(w,y,o.d[0],o.d[1],Math.abs(b-u),Math.abs(S-x),k,z)},v=(i,u,b,x=[])=>{const S=i.vertexCount,k=[u,...x].flat(),z=[o.n[0],0,o.n[1]];for(const[y,P]of k)i.vertex(m(y,b,P),z,y,P);const w=y=>y.map(([P,A])=>new R0(P,A));for(const[y,P,A]of Kn.triangulateShape(w(u),x.map(w))){const[G,j,I]=[k[y],k[P],k[A]];(j[0]-G[0])*(I[1]-G[1])-(j[1]-G[1])*(I[0]-G[0])>0?i.tri(S+y,S+A,S+P):i.tri(S+y,S+P,S+A)}},l=i=>Math.min(.24,i*.16),c=(i,u=0)=>{const b=h(i.u),x=i.width/2+u,S=l(i.width),k=[[b-x,i.y],[b+x,i.y]];for(let z=0;z<=14;z++){const w=1-z/7;k.push([b+w*x,i.top+u-S*w*w])}return k},d=i=>h(i)>=0&&h(i)<o.len,p=e.openings.filter(i=>h(i.u)-i.width/2>0&&h(i.u)+i.width/2<o.len);v(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,p.map(i=>c(i)));for(const i of p){const u=c(i),b=h(i.u),x=i.width/2,S=l(i.width);u.forEach(([w,y],P)=>{const[A,G]=u[(P+1)%u.length],j=[m(w,0,y),m(A,0,G),m(A,-.17,G),m(w,-.17,y)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),v(i.kind==="window"?t.glass:t.timberDark,u,-.17+.01);const k=w=>i.top-S*((w-b)/x)**2,z=-.17+.02;if(i.kind==="window"){g(t.timberDark,b-.03,b+.03,z,z+.03,i.y,i.top-.01);for(const w of[.28,.54,.8])g(t.timberDark,b-x,b+x,z,z+.025,i.y+(i.top-i.y)*w,i.y+(i.top-i.y)*w+.03);for(const w of[-1,1])g(t.timberDark,b+w*(x+.02)-.02,b+w*(x+.02)+.02,0,.42,i.y+.02,i.top-S),g(t.timberDark,b+w*(x-.03)-.03,b+w*(x-.03)+.03,z,z+.04,i.y,i.top-S);g(t.timberDark,b-x-.05,b+x+.05,0,.09,i.y-.06,i.y)}else{const w=i.width>1.4?4:2,y=i.width/w;for(let P=0;P<w;P++){const A=b-x+P*y+.012,G=A+y-.024,j=Math.min(k(A),k(G))-.03;for(const[I,_]of[[A,A+.055],[G-.055,G]])g(t.timber,I,_,z,z+.04,i.y+.02,j);for(const I of[i.y+.02,i.y+(j-i.y)*.46,j-.08])g(t.timber,A,G,z,z+.038,I,I+.08);if(i.kind==="door")for(const[I,_]of[[.12,.44],[.55,.94]])g(t.timber,A+.1,G-.1,z,z+.03,i.y+(j-i.y)*I,i.y+(j-i.y)*_);else for(let I=i.y+.13;I<j-.09;I+=.058)g(t.timber,A+.05,G-.05,z+.004,z+.03,I,I+.036)}i.y<.3&&g(t.timberDark,b+.03,b+.06,z+.04,z+.08,1.02,1.12),i.y<.3?g(t.terra,b-x,b+x,-.17,.02,0,i.y+.005):g(t.painted,b-x-.08,b+x+.08,0,.09,i.y-.07,i.y)}if(i.hood){const y=x+.3,P=Array.from({length:17},(A,G)=>{const j=2*G/16-1;return[b+j*y,i.top+.36-S*1.1*j*j]});for(let A=0;A<16;A++)for(const[G,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,E]=P[A],[T,R]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([m(_,G,E+j),m(T,G,R+j),m(T,G,R+I),m(_,G,E+I)]),q([m(_,0,E+I),m(T,0,R+I),m(T,G,R+I),m(_,G,E+I)]),q([m(_,0,E+j),m(T,0,R+j),m(T,G,R+j),m(_,G,E+j)])}}if(i.rail){const w=i.y,y=x+.12;g(t.painted,b-y,b+y,0,.24,w-.09,w),g(t.ironB,b-y,b+y,.2,.23,w+.93,w+.96);for(let P=b-y;P<=b+y+.01;P+=.115)g(t.ironB,P-.007,P+.007,.208,.222,w,w+.93);for(const P of[-1,1])g(t.ironB,b+P*y-.01,b+P*y+.01,0,.23,w+.93,w+.96)}}if(e.bay&&d((e.bay.from+e.bay.to)/2)){const{from:i,to:u,top:b}=e.bay,[x,S]=[h(i),h(u)].sort((y,P)=>y-P),k=e.openings.find(y=>y.y<.3&&y.u>i&&y.u<u),z=[[x,0],[x,b],[S,b],[S,0]],w=c(k,.02).slice(2);v(t.stucco,[...z,[h(k.u)+k.width/2+.02,0],...w,[h(k.u)-k.width/2-.02,0]],.09);for(const y of[x,S])for(const P of[!1,!0]){const A=[m(y,0,0),m(y,.09,0),m(y,.09,b),m(y,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[y,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])g(t.painted,x-y+.09,S+y-.09,0,y,b+P,b+A)}if(e.balcony&&d((e.balcony.from+e.balcony.to)/2)){const{from:i,to:u,floor:b,depth:x}=e.balcony,[S,k]=[h(i),h(u)].sort((E,T)=>E-T);g(t.timberDark,S,k,0,x,b-.1,b),g(t.painted,S-.04,k+.04,0,x+.05,b-.2,b-.1);const z=o.H-.42;for(const E of[S+.07,k-.07]){g(t.timberDark,E-.055,E+.055,x-.13,x-.02,b,z),Zt(t.timberDark,new at(...m(E,.01,b-.95)),new at(...m(E,x*.62,b-.2)),.05),g(t.timberDark,E-.03,E+.03,0,x-.1,b+.88,b+.94);for(let T=.1;T<x-.15;T+=.125)g(t.timberDark,E-.016,E+.016,T,T+.032,b,b+.88)}g(t.timberDark,S,k,x-.11,x-.04,b+.88,b+.94);for(let E=S+.17;E<k-.12;E+=.125)g(t.timberDark,E-.016,E+.016,x-.09,x-.058,b,b+.88);g(t.timberDark,S,k,x-.14,x,z,z+.14);const w=x+.3,y=z+.16,P=o.H+.02,A=Math.hypot(w,P-y),G=k-S+.3,j=[m(S-.15,w,y),m(k+.15,w,y)],I=[m(k+.15,0,P),m(S-.15,0,P)];t.roof.quadUV(j[1],j[0],I[1],I[0],[G,0],[0,0],[0,A],[G,A]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[G,0],[G,A],[0,A]);const _=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(_(j[0]),_(j[1]),_(I[0]),_(I[1])),t.soffit.quad(_(I[1]),_(I[0]),_(j[1]),_(j[0])),g(t.eaveClay,S-.15,k+.15,w-.05,w+.03,y-.07,y+.05)}for(const[i,u]of e.lamps){if(!d(i))continue;const b=h(i);g(t.painted,b-.07,b+.07,0,.03,u-.02,u+.34),g(t.lantern,b-.055,b+.055,.04,.15,u+.03,u+.27);for(const k of[-1,1])for(const z of[.035,.145])g(t.painted,b+k*.06-.01,b+k*.06+.01,z,z+.018,u,u+.3);g(t.painted,b-.085,b+.085,.02,.18,u+.29,u+.33),g(t.painted,b-.075,b+.075,.025,.17,u-.02,u+.02);const[x,,S]=m(b,.1,0);n.push({x,y:u+.15,z:S,hanging:!1})}}function w4(t,o,e,n){const r=Math.min(1,o),s=new H0,a=new at,f=new Zr,h=new Gs,m=new at,g=new ge;function v(q,W,C,F,V,$){const N=$();for(let H=0;H<5;H++){const J=H%2?-1:1,dt=C+(H<2?.38:H<4?.02:-.46),mt=W+J*(H<2?1.25:H<4?.59:.13);f.set(dt,mt,J*M($,.12,.56),"YXZ");const Dt=F*M($,.82,1.12)*(H===4?.78:1);s.compose(q,h.setFromEuler(f),a.set(1.16*Dt,Dt,Dt)),g.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(s,g.multiplyScalar(V*(.74+.13*H)*M($,.84,1.14)))}}const l=Yt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){m.fromBufferAttribute(W,Math.floor(l()*W.count));const[F,V]=ve(Me,m.x,m.z),$=m.y-He;if(F>8.43||$<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const N=Ne.smoothstep($,.73,1.26),H=Math.atan2(m.x-Me.ox-Me.ax*8.25-Me.cx*Math.sign(V),m.z-Me.oz-Me.az*8.25-Me.cz*Math.sign(V));v(m,H,1.45-.77*N,M(l,.058,.093),.46+.84*N,l)}}const{from:c,to:d}=ho.lane,p=i0(c,[d[0]-c[0],d[1]-c[1]]),i=Yt(2974),u=Math.atan2(-p.cx,-p.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,V]=pt(p,W,C);for(let $=0;$<9*r;$++){const N=.29+.345*(($*.618+i()*.23)%1),H=M(i,.105,.177)*(N>.56?.67:1),[J,dt]=pt(p,W+M(i,-.065,.065),C-H);n(F,Math.min(.32,N-.024),V,J,N,dt,.004,.0015);const mt=u+M(i,-.54,.54);v(m.set(J,N,dt),mt,1.88-1.78*N,M(i,.061,.087),.22+1.52*N,i),v(m.lerp(new at(F,Math.min(.32,N-.024),V),.25),mt+.68,1.34,.074,.23+.88*N,i)}}const b=Yt(297419),[x,S]=pt(p,19.85,1.04),k=Math.atan2(p.ax,p.az),z=new at(x,.265,S);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+b()*.14)%1,C=.255+.338*W,F=M(b,.89,1.005),V=M(b,19.936,19.98)-.045*W*W,[$,N]=pt(p,V,F);n(x,z.y,S,$,C,N,.005,.0017),v(m.set($,C,N),k,1.46-.81*W,M(b,.071,.087),.67+.67*W,b),v(m.lerp(z,.32),u,1.26,.079,.53+.41*W,b)}const w=ho.walls.find(q=>q.id==="elena-north-patio-east"),y=w.doors[0],P=i0([qe.ox,qe.oz],[p.ax,p.az]),A=ve(P,y.at[0],y.at[1])[0],G=(q,W,C)=>{const[F,V]=pt(P,A+q,-W);return new at(F,w.height+C,V)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),I=Yt(297418),_=Yt(297436),E=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];j(G(1.27,1.17,-.19),E[4],.034);for(let q=1;q<E.length;q++){j(E[q-1],E[q],.022);for(let W=0;W<7;W++){const C=E[q-1].clone().lerp(E[q],(W+I())/7),F=q<=4,V=C.clone().addScaledVector(new at(p.ax,0,p.az),M(I,-.12,.12));V.y+=M(I,.035,.18);const $=V.clone().addScaledVector(new at(p.cx,0,p.cz),M(I,.08,.245));$.y=Math.max(w.height+(F?.435:.19),V.y+M(I,-.27,.18)),j(C,V,.009),j(V,$,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){m.copy(V).lerp($,_());const H=Ne.smoothstep(m.y-w.height,.24,.69);v(m,u+Math.PI+M(_,-1.54,1.54),M(_,.78,1.99),M(_,.085,.118),.72+.9*H,_)}}}const T=Yt(297419),R=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];j(E[4],R[7],.029);for(let q=1;q<R.length;q++){const W=R[q-1],C=R[q];j(W,C,.015);for(let F=0;F<7;F++){const V=W.clone().lerp(C,(F+.5)/7),[$]=ve(P,V.x,V.z),N=$<A+.795,H=N?.38:.123,J=G($-A+M(T,-.039,.039),M(T,.912,1.22),H+M(T,0,N?.125:.207));j(V,J,.007);for(let dt=0;dt<Math.ceil(5*Math.sqrt(r));dt++){m.copy(V).lerp(J,(dt+1)/5);const mt=Math.min(.093,(m.y-w.height-(N?.3:.055))*.8);v(m,u+Math.PI+M(T,-1.25,1.25),M(T,.61,2.21),mt,M(T,.75,1.4),T)}}}}function x4(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,f=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];h(M4(f,2),.09,.82,Yt(31671),0,!0);function h(m,g,v,l,c,d=!1){const p=k4(m,.17),i=p.length,u=9,b=.13,x=N=>{if(N>u-4){const J=(N-u+4)*Math.PI/6;return[v-b+Math.sin(J)*b,(1-Math.cos(J))*b]}const H=N/(u-3);return[g+(v-b-g)*H,.13*(1-Ne.smoothstep(H,0,.45))]},S=(N,H)=>{const[J,dt]=x(N),[mt,Dt]=p[H%i],[Tt,Ct]=$r(p,H%i),jt=.024*Math.sin(mt*4.1+J*3.4)+.02*Math.sin(Dt*6.3-J*5)+.012*Math.sin((mt+Dt)*13+J*9);return new at(mt-Tt*(dt+jt),J+(N?jt*.8:0),Dt-Ct*(dt+jt))},k=[],z=(N,H,J)=>k.push(...N.toArray(),...H.toArray(),...J.toArray()),w=Br(p)>0;for(let N=0;N<u-1;N++)for(let H=0;H<i;H++){const[J,dt,mt,Dt]=[S(N,H),S(N,H+1),S(N+1,H+1),S(N+1,H)];w?(z(J,mt,dt),z(J,Dt,mt)):(z(J,dt,mt),z(J,mt,Dt))}const y=p.map((N,H)=>S(u-1,H));for(const[N,H,J]of Kn.triangulateShape(y.map(dt=>new R0(dt.x,dt.z)),[]))(y[H].z-y[N].z)*(y[J].x-y[N].x)-(y[H].x-y[N].x)*(y[J].z-y[N].z)>0?z(y[N],y[H],y[J]):z(y[N],y[J],y[H]);const P=new mo;P.setAttribute("position",new A0(k,3)),P.computeVertexNormals();const A=P.clone(),G=A.getAttribute("position"),j=A.getAttribute("normal");for(let N=0;N<G.count;N++)G.setXYZ(N,G.getX(N)-j.getX(N)*.03,G.getY(N)-j.getY(N)*.03,G.getZ(N)-j.getZ(N)*.03);t.cores.push(A);const I=new ks,_=new at,E=new at,T=new at,R=new at,q=new at,W=new at,C=new H0,F=new ge;for(let N=0;N<k.length;N+=9){I.a.fromArray(k,N),I.b.fromArray(k,N+3),I.c.fromArray(k,N+6),I.getNormal(_);const H=Math.floor(I.getArea()*(d?180:720)*n+l());for(let J=0;J<H;J++){E.lerpVectors(I.a,I.b,l()).lerp(I.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,l()*Math.PI);const dt=Ne.smoothstep(E.y,g+.15,v),mt=l()<.1+.3*dt*(.4+_.y);F.setRGB(M(l,.045,.085),M(l,.13,.215),M(l,.03,.055)).multiplyScalar((.42+.42*dt+.12*c)*(.75+.5*b4(E))),mt&&F.multiply(new ge(1.75,1.4,.95));for(const Dt of[-1,1]){R.copy(T).multiplyScalar(Dt).addScaledVector(_,M(l,.18,.75)),R.y+=M(l,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),q.crossVectors(R,_).normalize().applyAxisAngle(R,M(l,-.6,.6)),C.makeBasis(q,R,W.crossVectors(q,R));const Tt=M(l,.045,.074)+M(l,.008,.032)*c;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(E),t.hedge.add(C,F.clone().multiplyScalar(M(l,.8,1.2)))}}}for(let N=0;N<Math.abs(Br(p))*26*n;N++){const H=Math.floor(l()*i),J=S(u-1,H),[dt,mt]=$r(p,H),Dt=M(l,-.05,.5),Tt=M(l,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,J.x-dt*Dt,J.y+Tt*Ct/5,J.z-mt*Dt,M(l,-.9,.9),Ct*2.4+N,M(l,-.7,.7),M(l,.035,.06),new ge(.1,.2,.05).multiplyScalar(M(l,.6,1.1)))}const V=y4(p,-.22);for(let N=0;N<i;N+=2){const[H,J]=V[N],[dt,mt]=p[(N+1)%i];e(H+M(l,-.04,.04),g-.12,J+M(l,-.04,.04),(H+dt)/2,g+M(l,.1,.24),(J+mt)/2,M(l,.008,.017),.005)}if(d)return;const $=Math.round(Br(p)*(w?1:-1)*1.6);for(let N=0;N<$;N++){const H=Math.floor(l()*i),J=l()<.6,dt=S(J?u-1:u-4,H),[mt,Dt]=$r(p,H),Tt=J?M(l,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,dt.x-mt*Tt,dt.y+(J?.035:0),dt.z-Dt*Tt,M(l,-.5,.5)+(J?-1.2:0),Math.atan2(mt,Dt),l()*6,M(l,.045,.062),new ge(.68,.018,.022))}}}const b4=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Br=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function $r(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,f=Br(t)>0?1:-1;return[(s-n)/a*f,-(r-e)/a*f]}const y4=(t,o)=>t.map(([e,n],r)=>{const[s,a]=$r(t,r);return[e+s*o,n+a*o]});function M4(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,f]=t[(s+1)%t.length],h=Math.min(.25,.14/Math.hypot(a-n,f-r));return[[n+(a-n)*h,r+(f-r)*h],[a+(n-a)*h,f+(r-f)*h]]});return t}function k4(t,o){const e=t.map(([h,m],g)=>{const[v,l]=t[(g+1)%t.length];return Math.hypot(v-h,l-m)}),n=e.reduce((h,m)=>h+m,0),r=Math.round(n/o),s=[];let a=0,f=0;for(let h=0;h<r;h++){const m=h*n/r;for(;f+e[a]<m;)f+=e[a++];const g=(m-f)/e[a],[v,l]=t[a],[c,d]=t[(a+1)%t.length];s.push([v+(c-v)*g,l+(d-l)*g])}return s}const z4=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(qe,o,e))),id=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function S4(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const f=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let m=1;m<f;m++)a.beginPath(),a.moveTo(m/f*512,0),a.lineTo(m/f*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let m=0;for(const g of t.split(" ")){const v=g.length*34;a.fillStyle="#14181e",a.fillRect(m,15,v,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(g,m+v/2,50,v-6),m+=v+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const m=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((g,v)=>{g!==" "&&(a.fillStyle="#181923",a.fillRect(v*m+1,0,m-2,r),a.fillStyle="#fffced",a.fillText(g,(v+.5)*m,r*.54,m-5))})}const h=new tr(s);return h.colorSpace=fl,h.anisotropy=4,h}function un(t,o=18){return new Sc(t.map(([e,n])=>new R0(e,n)),o)}const bc=[-.57,-.834];function P4(t,o,e){const n=(l,c,d,p,...i)=>{const u=new So;u.name=l,u.position.set(c,Ml(c,d),d);for(const b of i)b.castShadow=b.receiveShadow=!0,u.add(b);o.add(u),e.push({x:c,z:d,r:p})},r=co.bollards.find(l=>l.id==="np-bollard-east"),s=un([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=un([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new d0(s,t.ironGreen),new d0(a,t.ceramicWhite));const h=id.find(l=>l.id==="o13"),m=new Fe;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,d=Math.sin(c),p=-Math.cos(c);m.seed=l/27,m.obox(.22*d,.22*p,-p,d,.039,.028,l%9===0?-.015:.16,.747)}const g=un([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),v=un([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",h.x+bc[0],h.z+bc[1],.24,new d0(m.build(),t.timberBench),new d0(g,t.ironBlack),new d0(v,t.steel))}function A4(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Fe,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[h,m,g]of t){const v=g*Math.PI/180,l=Array.from({length:e},(c,d)=>{const p=2*Math.PI*d/e,i=Math.cos(p),u=Math.sin(p),b=i*h/1e3,x=u*h/1e3;return o.vertex([b,m/1e3,x],[i*Math.sin(v),Math.cos(v),u*Math.sin(v)],b,x)});for(let c=0;c<e;c++){const d=(c+1)%e;s.length?(o.tri(s[c],l[c],l[d]),o.tri(s[c],l[d],s[d])):o.tri(n,l[c],l[d])}s=l}for(let h=0;h<e;h++)o.tri(r,s[(h+1)%e],s[h]);const a=Ue({key:"elena-lawn-cover",surface:`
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
}`}),f=new d0(o.build(),a);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function I4(t,o){const e=(g,v,l=t.painted)=>{const c=co.furniture.find(p=>p.id===g),d=new d0(v.build(),l);d.name=g+(l===t.painted?"":"-canopy"),d.rotation.y=(c.turn??0)*Math.PI/180,d.position.set(c.at[0],Zn,c.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function n(g,v,l,c,d=!1){const p=l+c*.21;for(const i of[v-.21,v+.21]){for(const u of[p,l-c*.21])g.box(i-.015,0,u-.015,i+.015,u===p?.85:d?.62:.42,u+.015);d&&g.box(i-.02,.62,l-.23,i+.02,.66,l+.23)}g.box(v-.23,.42,l-.23,v+.23,.46,l+.23);for(let i=0;i<4;i++){const u=.515+.097*i;g.box(v-.225,u,p-.016,v+.225,u+.072,p+.016)}}const r=new Fe,s=new Fe;r.box(-.9,.725,-.45,.9,.755,.45);for(const g of[-1,1]){for(const v of[-.84,.84])r.box(v-.02,0,g*.39-.02,v+.02,.725,g*.39+.02);for(const v of[-.55,0,.55])n(r,v,g*.75,g)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Fe,f=new Fe;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const h=.79;for(let g=0;g<4;g++){const v=g*Math.PI/2,l=Math.cos(v),c=Math.sin(v),d=(p,i,u)=>[p*l-u*c,i,p*c+u*l];f.quad(d(-h,2.33,h),d(h,2.33,h),d(.03,2.77,.03),d(-.03,2.77,.03)),f.quad(d(-h,2.24,h),d(h,2.24,h),d(h,2.33,h),d(-h,2.33,h))}e("np-patio-parasol",a);const m=Ue({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",f,m)}function _4(t,o){const e=new So;e.name="props";const n=[],r=[];for(const x of o.signs){const S=x.h??(x.text.length<=3?.18:.22),k=new Kr(x.w,S),z=hc(S4(x.text,x.w,x.darkTiles),new ge(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),w=new d0(k,z);w.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),w.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(w)}const s=un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),h=un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),m=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],g=un(m,32),v=g.getIndex().array,l=(m.length-1)*6,c=[],d=[];for(let x=0;x<v.length;x+=l){const S=x+l;c.push(...v.subarray(x,S-6)),d.push(...v.subarray(S-6,S))}g.setIndex(c.concat(d)),g.clearGroups(),g.addGroup(0,c.length,0),g.addGroup(c.length,d.length,1);const p=Ue({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Me.ox},${Me.oz}), vec2(${Me.cx},${Me.cz})));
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
    }`}),i=(x,S,k,z,w="none",y=!1,P=0)=>{const A=P?new d0(g,[p,t.soil]):new d0(y?f:z?s:a,y?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(x,S+(P?.012*(z?1:.7):.03),k);const G=new d0(h,P?p:t.pot);G.position.set(x,S,k),G.scale.setScalar(z?1:.7),G.receiveShadow=!0,e.add(G),A.rotation.y=x*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:y?.55:.31;n.push({x,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:w,hall:!!P}),r.push({x,z:k,r:z?.38:.25})};for(const x of[-1,1]){const[S,k]=pt(Me,8.25,x);i(S,He,k,!0,"none",!1,x)}const u=new Fe,b=new Fe;for(const[x,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(Me,x,S),w=(y,P,A,G,j,I,_)=>{const[E,T]=pt(Me,x+P,S+A);y.obox(E,T,Me.ax,Me.az,G,j,He+I,He+_)};w(u,0,0,.677,.395,0,.255),w(b,0,0,.636,.357,.255,.292);for(const y of[-1,1])w(u,y*.33,0,.04,.42,.255,.314),w(u,0,y*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),n.push({x:k,y:He+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[P,A]=pt(Me,x+.24*y,S);n.push({x:P,y:He+.81+y*.23+(S>0?.12:0),z:A,r:.34+.03*y,n:235,hall:!0})}}for(const x of[new d0(u.build(),t.painted),new d0(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,S,k]of[[1.78,-F0+.35,!0],[1.68,F0-.35,!0],[5.6,-F0+.3,!1]]){const[z,w]=pt(uo,x,S);i(z,b0,w,k,"none",!k)}for(const x of[-1,1]){const[S,k]=pt(to,cs-1.72,x*.86);i(S,b0,k,!1,"red")}i(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),i(-146,0,47.6,!1,"red");{const x=new Fe,[S,k]=pt(uo,5.75,F0-.28),z=uo.ax,w=uo.az;for(let P=-2;P<=2;P++)x.obox(S+uo.cx*P*.082,k+uo.cz*P*.082,z,w,1.5,.074,.42,.46);for(const P of[.55,.67,.79])x.obox(S+uo.cx*.17,k+uo.cz*.17,z,w,1.5,.045,P,P+.105);for(const P of[-.65,.65])x.obox(S+z*P,k+w*P,z,w,.06,.4,0,.42),x.obox(S+z*P+uo.cx*.17,k+w*P+uo.cz*.17,z,w,.05,.05,.42,.9);const y=new d0(x.build().translate(0,b0,0),t.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),r.push({x:S+z*.5,z:k+w*.5,r:.35},{x:S-z*.5,z:k-w*.5,r:.35})}return I4(t,e),e.add(A4()),P4(t,e,r),{group:e,balls:n,obstacles:r}}const Ki=.45;function G4(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*Ki)return;const e=new H0().makeBasis(new at(t.nz,0,-t.nx),new at(0,1,0),new at(t.nx,0,t.nz)).setPosition(t.x,0,t.z),n=e.clone().invert();if(o){const h=t.nx>0&&t.s>39;h&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const m=g=>e.clone().scale(new at(1,1,(h?.38:.455)/g)).multiply(n);return{cover:m(.8),fan:m(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=s?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const f=h=>e.clone().scale(new at(s?.62:1,1,(t.width-r)/(2*h))).multiply(n);return{cover:f(Ki),fan:f(1.02)}}function E4(t,o,e,n){const r=n?-.005:.08,s=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,Ki),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class oo{constructor(o,e,n=!0){Pe(this,"mats",[]);Pe(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new dl(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const f=this.mats[a].elements,h=Math.floor(f[12]/e)+","+Math.floor(f[14]/e);let m=s.get(h);m||s.set(h,m=[]),m.push(a)}for(const a of s.values()){const f=this.geo.clone();f.setAttribute("aSeed",new nh(Float32Array.from(a,g=>g+1),1));const h=new oo(f,this.mat,this.cast);for(const g of a)h.mats.push(this.mats[g]),h.cols.push(this.cols[g]);f.computeBoundingSphere(),f.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const m=h.build(o);n&&T4(m,n),r.push(m)}}else{const s=this.build(o);s&&r.push(s)}return r}}const d1=new H0,Hn=new p3;function T4(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const f=new at;t.onBeforeRender=(h,m,g)=>{if(d1.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),Hn.setFromProjectionMatrix(d1),!Hn.intersectsBox(s)){t.count=0;return}const v=t.boundingSphere;f.setFromMatrixPosition(g.matrixWorld),f.distanceToSquared(v.center)>(v.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function j4(t){const o=new Map,e=new Bl,n=new at;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),f=Math.floor(n.z/4),m=4*(Math.floor(a/2)*1024+Math.floor(f/2))+2*(a&1)+(f&1);let g=o.get(m);g||(g={box:new Bl,pieces:[]},o.set(m,g)),g.box.union(e),g.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:f}=o.get(s),h=r;for(const m of f)t.push(m),r+=(m.index??m.getAttribute("position")).count;return{start:h,end:r,box:a.expandByScalar(.001)}})}function q4(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{d1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(d1);let f=0,h=o.length-1;for(;f<=h&&!Hn.intersectsBox(o[f].box);)f++;if(f>h){e.setDrawRange(0,0);return}for(;h>f&&!Hn.intersectsBox(o[h].box);)h--;const m=o[f].start;e.setDrawRange(m,o[h].end-m)}}function D4(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(g,v)=>{const l=new mo;return l.setAttribute("position",new Jr(s.subarray(g,v),3)),l.computeBoundingSphere(),l.boundingSphere},f=a(0,o*3),h=a(o*3,s.length),m=()=>n.setDrawRange(0,r);m(),t.onBeforeShadow=m,t.onAfterRender=m,t.onBeforeRender=(g,v,l)=>{d1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(d1);const c=Hn.intersectsSphere(f)?0:e,d=Hn.intersectsSphere(h)?r:e;n.setDrawRange(c,d-c)}}function Tr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[f,h]of o)e.push(f,h,-Math.abs(f)*.35),n.push(f/t+.5,h),r.push(0,0,1);const s=[];for(let f=1;f<o.length-1;f++)s.push(0,f,f+1);const a=new mo;return a.setAttribute("position",new A0(e,3)),a.setAttribute("normal",new A0(r,3)),a.setAttribute("uv",new A0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function Pi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[f,h]of e)n.push(f,h,-Math.abs(f)*o-h*h*.12),r.push(f/t+.5,h);const s=[];for(let f=1;f<e.length-1;f++)s.push(0,f,f+1);const a=new mo;return a.setAttribute("position",new A0(n,3)),a.setAttribute("uv",new A0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function W4(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,f,h]]of n.entries())for(let m=0;m<=6;m++){const g=m/3-1,v=f*g+a*.19,l=a*(1-.15*g*g*a+.019*Math.sin(8*g)*a),c=h+a*(.066*g+.085*g*g+.033*Math.cos(9*g)*a);if(t.push(Math.cos(v)*l,c,Math.sin(v)*l),o.push(m/6,a),s&&m){const d=s*7+m;e.push(d-8,d-7,d,d-8,d,d-1)}}const r=new mo;return r.setAttribute("position",new A0(t,3)),r.setAttribute("uv",new A0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function Ai(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,f=o.length/3,h=[[0,0,0]];for(let m=0;m<=6;m++){const g=(m/6-.5)*1.6,v=1-Math.abs(g)*.3,l=a+g*.55;h.push([Math.cos(l)*v,Math.sin(l)*v,.25+Math.abs(g)*.1])}for(const m of h)o.push(m[0],m[2],m[1]),e.push(.5+m[0]*.5,.5+m[1]*.5);for(let m=1;m<h.length-1;m++)n.push(f,f+m,f+m+1)}const r=new mo;return r.setAttribute("position",new A0(o,3)),r.setAttribute("uv",new A0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function L4(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let h=0;h<t;h++){const m=(h/(t-1)-.5)*Math.PI*1.25,g=Math.sin(m),v=Math.cos(m),l=o*(.94+.06*Math.cos(8.4*h)),c=e.length/3,d=i=>-i*i*(.14+.04*Math.sin(4*h))*(.6+Math.abs(m)),p=4;for(let i=0;i<=p;i++){const u=i/p,b=u*l,x=[.003,.021,.018,.014,.004][i],S=g*b,k=.55+v*b,z=d(u)+Math.abs(g)*.05*u;e.push(S-v*x,k+g*x,z,S,k,z+x*.52,S+v*x,k-g*x,z-x*.15),n.push(0,u,.5,u,1,u)}for(let i=0;i<p;i++)for(let u=0;u<2;u++){const b=c+i*3+u;r.push(b,b+1,b+4,b,b+4,b+3)}}const f=new mo;return f.setAttribute("position",new A0(e,3)),f.setAttribute("uv",new A0(n,2)),f.setIndex(r),f.computeVertexNormals(),f}function R4(t=2.6,o=34){const e=[],n=[],r=[],s=m=>new at(0,t*(.42*Math.sin(m*Math.PI*.62)-.3*m*m),-m*t),a=m=>s(Math.min(1,m+.01)).sub(s(Math.max(0,m-.01))).normalize();{const g=e.length/3;for(let v=0;v<=14;v++){const l=v/14,c=s(l),d=.035*(1-l*.8);e.push(c.x-d,c.y+.01,c.z,c.x+d,c.y+.01,c.z),n.push(.45,l,.55,l)}for(let v=0;v<14;v++){const l=g+v*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const f=new at(0,1,0);for(let m=0;m<o;m++){const g=.1+m/o*.88,v=s(g),l=a(g);for(const c of[-1,1]){const d=(.7*Math.sin(Math.min(1,g*1.05+.08)*Math.PI)+.14)*(.9+.2*((m*7+(c>0?3:0))%5)/5),p=new at(c*.78,.3-g*.35,0).addScaledVector(l,.5).normalize(),i=e.length/3,u=3;for(let b=0;b<=u;b++){const x=b/u,S=v.clone().addScaledVector(p,d*x).addScaledVector(f,-.22*d*x*x),k=.042*(1-x*.75);e.push(S.x-l.x*k,S.y-l.y*k,S.z-l.z*k,S.x+l.x*k,S.y+l.y*k+.004,S.z+l.z*k),n.push(0,x,1,x)}for(let b=0;b<u;b++){const x=i+b*2;r.push(x,x+1,x+3,x,x+3,x+2)}}}const h=new mo;return h.setAttribute("position",new A0(e,3)),h.setAttribute("uv",new A0(n,2)),h.setIndex(r),h.computeVertexNormals(),h}function C4(){const t=[],o=[],e=[],n=a=>new at(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new at(0,1,0);for(let a=0;a<6;a++){const f=a===5?.12:a%2?1:-1,h=n(.12+a*.176),m=new at(f*.85,.12,a===5?-1:-.55).normalize(),g=.3-.012*a,v=new at().crossVectors(m,r).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,d=h.clone().addScaledVector(m,g*c).addScaledVector(r,-.17*c*c),p=.098*(1-.45*Math.abs(c-.45));for(const i of[-1,1]){const u=v.clone().multiplyScalar(i).addScaledVector(m,.35).addScaledVector(r,-.22).normalize(),b=m.clone().multiplyScalar(p*.24),x=t.length/3,S=d.clone().addScaledVector(u,p*.5),k=d.clone().addScaledVector(u,p);for(const z of[d,S.clone().add(b),k,S.clone().sub(b)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(x,x+1,x+2,x,x+2,x+3)}}}const s=new mo;return s.setAttribute("position",new A0(t,3)),s.setAttribute("uv",new A0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const K0=new H0,Jo=new Gs,Uo=new Zr,Eo=new at,J0=new at;function ye(t,o,e,n,r,s,a,f,h){Uo.set(r,s,a,"YXZ"),Jo.setFromEuler(Uo),Eo.set(o,e,n),J0.set(f,f,f),K0.compose(Eo,Jo,J0),t.add(K0,h)}function t0(t,o=0){return o===1?new ge(M(t,.04,.075),M(t,.12,.2),M(t,.03,.055)):o===2?new ge(M(t,.09,.15),M(t,.18,.27),M(t,.045,.08)):new ge(M(t,.05,.11),M(t,.15,.27),M(t,.03,.065))}function Wo(t){return new ge(M(t,.55,.78),M(t,.015,.05),M(t,.2,.36))}function N4(t,o,e,n,r=[]){var Rl;const s=new So;s.name="foliage";const a=Yt(20261212),f=new oo(Tr(),t.leaves),h=new oo(Tr(.55),t.leaves),m=new oo(Tr(.7),t.leaves),g=new oo(Ai(3),t.bracts),v=new oo(Ai(5),t.bracts,!1),l=new oo(L4(),t.fronds),c=new oo(R4(),t.fronds),d=new oo(Pi(.16),t.fronds),p=new oo(C4(),t.leaves),i=new oo(Pi(.05,.2),t.leaves,!1),u=[],b=[],x=new oo(Ai(3),t.bracts,!1),S=new oo(Tr(.5),t.bark,!1),k=new oo(Pi(.035,.15),t.leaves,!0),z=Yt(4242),w=new Fe,y=[],P=[],A=[],G=[],j=[],I=[],_=Math.max(.3,e),E=_===.5;if(E)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,L,X,Z,K,nt,B,U,Q=y)=>{const Y=Math.hypot(Z-D,K-L,nt-X),lt=new Lo(U,B,Y,7,1,!0);lt.translate(0,Y/2,0);const ht=new at(Z-D,K-L,nt-X).normalize();lt.applyQuaternion(new Gs().setFromUnitVectors(new at(0,1,0),ht)),lt.translate(D,L,X),Q.push(lt)},R=(D,L)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+L),q=(D,L,X,Z,K)=>{const nt=new zs(Z,Z>.3?2:1),B=nt.getAttribute("position");for(let U=0;U<B.count;U++){const Q=new at().fromBufferAttribute(B,U),Y=1+R(Q,D);B.setXYZ(U,Q.x*Y,Q.y*Y*K,Q.z*Y)}nt.translate(D,L,X),u.push(nt)},W=(D,L,X,Z,K,nt,B=f,U=.09,Q,Y=a)=>{q(D,L,X,Z*.94,.85);const lt=Math.round(K*_);for(let ht=0;ht<lt;ht++){const st=Y()*2-1,ot=Y()*Math.PI*2,O=Z*(.79+.14*Math.cbrt(Y())),tt=Math.sqrt(1-st*st)*Math.cos(ot),it=Math.sqrt(1-st*st)*Math.sin(ot),rt=D+tt*O,ct=L+st*O*.85,ft=X+it*O;if(!(ct<.02))if(Q&&Y()<Q.frac)ye(Q.sc,rt,ct,ft,Y()*6,Y()*6,Y()*6,Q.size*M(Y,.7,1.3),Q.col());else{const vt=Math.atan2(tt,it);ye(B,rt,ct,ft,Math.acos(Math.max(-1,Math.min(1,st)))+M(Y,-.5,.5),vt+M(Y,-.6,.6),M(Y,-.6,.6),U*M(Y,.75,1.25),t0(Y,nt))}}};for(const D of r){const L=D.hall||D.retired?es([f.mats,f.cols,v.mats,v.cols,u]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,f,.092,D.flower==="red"?{col:()=>new ge(.72,M(a,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),L==null||L()}const C=Yt(2520),F=(D,L,X,Z,K,nt,B,U)=>{const Q=He+(Z+X)/2,[Y,lt]=pt(Me,D,L),ht=He+X+.04;T(Y,He+(D===8.25?.43:.28),lt,Y,ht,lt,.029,.019);for(const rt of[-1,1]){const[ct,ft]=pt(Me,D+K*rt*.45,L+nt*rt*.4);T(Y,ht,lt,ct,Q,ft,.017,.007)}const st=new zs(1,4),ot=st.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),D===8.25?.72:.51);for(let rt=0;rt<ot.count;rt++){const ct=ot.getX(rt),ft=ot.getY(rt),vt=ot.getZ(rt),xt=Math.sin(ct*7+ft*6+vt*5+D*L),bt=D===8.25?1+.095*xt+.075*Math.cos(10*vt-5*ct+L)+.08*ft:1+.047*xt,[Gt,yt]=pt(Me,D+O(ct)*K*bt,L+B*ft+O(vt)*nt*bt*(.94+.1*ft));ot.setXYZ(rt,Gt,Q+(O(ft)*bt+B*vt*2)*(Z-X)/2,yt)}st.computeVertexNormals(),u.push(st);const tt=new at,it=new at;for(let rt=0;rt<U*_;rt++){const ct=Math.floor(C()*ot.count/3)*3;tt.fromBufferAttribute(ot,ct).lerp(it.fromBufferAttribute(ot,ct+1),C()),tt.lerp(it.fromBufferAttribute(ot,ct+2),C()**2);const ft=Math.atan2(tt.x-Y,tt.z-lt)+M(C,-.85,.85),vt=Math.PI/2-(tt.y-Q)*1.8+M(C,-.7,.7),xt=Ne.smoothstep((tt.y-Q)/(Z-X),.11,.46),bt=t0(C,1).multiplyScalar(M(C,.55,1.22)+(tt.y-Q)*.45);D===8.25&&bt.multiplyScalar(.57+.23*xt),bt.multiply(new ge(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),ye(f,tt.x,tt.y,tt.z,vt,ft,C()*6.28,M(C,.055,rt%9===0?.19:.12),bt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),w4(h,_,u,T);const V=Yt(2202),[$,N]=pt(Me,9.66,-.94),H=He+1.99,[J,dt]=pt(Me,9.636,-.93);T(J,He+.28,dt,$,H,N,.055,.034);const mt=new Kr(1,1,1,9),Dt=mt.getAttribute("position");for(let D=0;D<Dt.count;D++){const L=Math.floor(D/2)/9;Dt.setXYZ(D,Dt.getX(D)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}mt.computeVertexNormals();const Tt=new oo(mt,t.fronds),Ct=Yt(2519);for(let D=0;D<86;D++){const L=D%5===0,X=L?M(Ct,-1.65,-1.16):M(Ct,-.41,.18),Z=D*2.4,K=M(Ct,-.42,.42),nt=L?M(Ct,.39,.69):M(Ct,.7,1.14),U=-(Me.cx*Math.sin(Z)+Me.cz*Math.cos(Z))*(.45*Math.cos(X)-.8*Math.sin(X)),Q=(eo.hw-.97)/Math.max(.01,U);ye(Tt,$,H,N,X,Z,K,Math.min(nt,Q),t0(Ct,2).multiplyScalar(M(Ct,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[L,X]=pt(Me,D<0?11.15:11.55,D*.94),Z=He+2.44;T(L,He+.25,X,L,Z,X,.046,.025);for(let K=0;K<8;K++){const nt=K===0,B=M(V,10,12.8),U=D*M(V,.23,1),Q=M(V,3.24,3.61),[Y,lt]=nt?pt(Me,D<0?10.48:11.06,D<0?-.17:.09):pt(Me,B,U),ht=nt?D<0?3.5:3.38:Q;T(L,Z,X,Y,ht,lt,.021,.006),W(Y,ht,lt,M(V,.24,.43),240,2,f,.12,{col:()=>Wo(V),frac:.027,sc:g,size:.054},V)}}const jt=Yt(2521);for(const D of[-1,1]){const[L,X]=pt(Me,D<0?11.15:11.55,D*.94),[Z,K]=pt(Me,D<0?10.35:10.83,D*.17),nt=He+2.75;T(L,He+2.44,X,Z,nt,K,.018,.009);for(let B=0;B<7;B++){const U=.22+.13*B,Q=[L+(Z-L)*U,nt-.31*(1-U),X+(K-X)*U],Y=D<0?10.5:11,[lt,ht]=pt(Me,Y+M(jt,-.32,.32),D*(.64-.79*U+M(jt,-.14,.14))),st=M(jt,2.82,3.13);T(...Q,lt,st,ht,.008,.002);for(let ot=0;ot<56*_;ot++){const O=M(jt,.18,1);ye(f,Q[0]+O*(lt-Q[0]),Q[1]+O*(st-Q[1]),Q[2]+O*(ht-Q[2]),M(jt,.3,2.95),ot*2.4,jt()*6.28,M(jt,.068,.145),t0(jt,2).multiplyScalar(M(jt,.7,1.65)))}}}for(const D of[-1,1]){const L=zo.a0+(D<0?1.7:1.1),[X,Z]=pt(Me,L,D*(zo.path+.14)),K=He+.49;T(X,He,Z,X,K,Z,.032,.019);for(let nt=0;nt<5;nt++){const[B,U]=pt(Me,L+M(V,-.35,.35),D*M(V,.5,1.02)),Q=K+M(V,.08,D<0?.86:.49);T(X,K,Z,B,Q,U,.014,.005),W(B,Q,U,M(V,.18,.32),118,2,f,.115,void 0,V)}}const Ot=Yt(3164),{from:he,to:Et}=ho.lane,ae=i0(Et,[Et[0]-he[0],Et[1]-he[1]]),xe=i0(he,[Et[0]-he[0],Et[1]-he[1]]),ee=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ut=[];for(const[D,[L,X,Z,K]]of ee.entries()){const[nt,B]=pt(ae,-L,X),U=Z+M(Ot,-.04,.04);T(nt,0,B,nt,U,B,.078,.055);const Q=D===1||D===3;if(Q){Ut.push(new at(nt,U,B));const Y=new Fl(.055,7,-Math.PI/2);y.push(Y.rotateX(-Math.PI/2).translate(nt,U,B))}for(let Y=0;Y<19;Y++){const lt=(Y<6?.15:.66)+Ot()*.61,ht=K*M(Ot,.64,1.04),st=t0(Ot,2);Q&&st.multiplyScalar(Y<6?.71:.52),ye(l,nt,U,B,-lt,2.4*Y+D,.19*Math.sin(3*D+Y),ht,st)}}const Ae=Yt(28002967);for(const{x:D,y:L,z:X}of Ut){const Z=Ae()*Math.PI*2;for(let K=0;K<24;K++){const nt=K/23,B=1.07+1.43*nt+M(Ae,-.18,.18),U=Z+2.4*K+M(Ae,-.24,.24),Q=M(Ae,-.5,.5),Y=M(Ae,.33,.435),lt=t0(Ae,2).multiplyScalar(M(Ae,.37,.65));lt.r*=1+.37*nt,ye(l,D,L,X,-B,U,Q,Y,lt)}}const ce=2*dc.length*3*32;for(let D=0;D<ce*5;D++)Ot();const Kt=new Float32Array(d.geo.getAttribute("position").count);d.geo.setAttribute("aSeed",new Jr(Kt.fill(384),1));const _e=$l.trees[0],[De,Xe]=_e.point,te=es([f.mats,f.cols,u]);W(De,1.65,Xe,.65,820,1,f,.08),te(),j.push({x:De,z:Xe,r:.14});const $t=(D=!1)=>es([...[f,h,m,g,v,l,c,d,i,x,S,k].flatMap(L=>[L.mats,L.cols]),...D?[]:[j,I],u,b,y,A,G,w.idx]),et=i0(U0.origin,U0.along),kt=o.beds;let ut=!1,It=!1;for(let D=0;D<kt.length;D++){const L=kt[D];if(L.width<.3)continue;const[X,Z]=ve(vo,L.x,L.z),K=X>.7&&X<2.2&&Z<0&&Z>-1.55,[nt,B]=ve(Me,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(nt+2.86)<.12&&Math.abs(B)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,Y]=ve(et,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(Y+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(Y+.6)<.1,st=Math.abs(Z+1.643)<.04,ot=L.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(st||Math.abs(Z+2.243)<.04),[O,tt]=ve(g0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(tt-1.397)<.01;it&&(ut=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(tt+1.403)<.01;rt&&(It=!0);const ct=it||rt?es([u,f.mats,f.cols,m.mats,m.cols,v.mats,v.cols,d.mats,d.cols]):ot?es([u,f.mats,f.cols,v.mats,v.cols]):lt||ht?es([u,b,f.mats,f.cols,v.mats,v.cols]):U?$t(!0):L.lane==="cervantes"&&(K||Di(L.x,L.z))?$t():void 0,vt=L.lane==="cervantes"&&Math.abs(Y+.6)<.1&&Q>-1.8&&Q<-1.4?es([u,b,f.mats,f.cols,v.mats,v.cols]):void 0,xt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,bt=G4(L),Gt=xt||bt?{cores:u.length,soil:b.length,batches:[f,h,m,d,v,k].map(gt=>({batch:gt,first:gt.mats.length}))}:void 0,yt=kt[D-1];yt&&yt.lane===L.lane&&Math.hypot(yt.x-L.x,yt.z-L.z)<.9;const wt=Math.floor(L.s/6.5)+(L.nx>0?100:0),qt=Yt(wt*7919+L.lane.length*31)(),Wt=L.width;{const gt=Math.min(.42,Wt*.55),St=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(Yt(wt*31+7)()*4)];Wt>.8&&D%3===1&&W(L.x,.45,L.z,Math.min(.5,Wt*.4),180,0,f,.08),W(L.x,.18,L.z,gt,150,0,f,.07,{col:()=>St.clone().multiplyScalar(M(a,.8,1.1)),frac:.16,sc:v,size:.026})}{const gt=L.lane==="garden"?He:0,St=-L.nz,zt=L.nx;if(D%2===0&&Wt>.35){b.push(E4(L,gt,.2+.06*z(),bt));const Rt=Yt(D*977+wt)();if(Rt<.5){const Ht=Math.min(.62,Wt*.5)*M(z,.85,1.15);if(W(L.x,gt+.14+Ht*.75,L.z,Ht,560,0,f,.095,z()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const le=Yt(2461),ie=new at(0,1,0);for(let je=0;je<Math.round(560*Math.sqrt(_));je++){const Ve=M(le,-.63,1),Ze=le()*Math.PI*2,Se=Math.sqrt(1-Ve*Ve),$e=new at(Se*Math.cos(Ze),Ve,Se*Math.sin(Ze)),n0=$e.clone().multiplyScalar(.94*Ht);n0.multiplyScalar(.94+R(n0,L.x));const p0=new at(L.x+n0.x,gt+.14+Ht*.75+.85*n0.y,L.z+n0.z);for(let l0=0;l0<4;l0++){const u0=Ze+2.4*l0,w0=$e.clone().add(new at(.71*Math.cos(u0),M(le,-.28,.68),.71*Math.sin(u0))).normalize();Jo.setFromUnitVectors(ie,w0).multiply(new Gs().setFromAxisAngle(ie,le()*Math.PI)),J0.setScalar(M(le,.082,.132)),h.add(K0.compose(p0,Jo,J0),t0(le,1).multiplyScalar(M(le,.72,1.62)))}}}}else if(Rt<.72){const Ht=Rt>.56,le=Math.round(120*_);for(let ie=0;ie<le;ie++){const je=z()*Math.PI*2,Ve=Math.sqrt(z())*Math.min(.32,Wt*.4);let Ze=L.x+Math.cos(je)*Ve,Se=L.z+Math.sin(je)*Ve;if(L.lane==="elena-north"&&Math.abs(nt)<.3&&B>1.95&&B<2.6){const p0=Math.max(0,2.18-ve(Me,Ze,Se)[1]);Ze+=p0*Me.cx,Se+=p0*Me.cz}const $e=M(z,.5,.9)*(1-Ve*.8),n0=new ge(M(z,.12,.2),M(z,.2,.28),M(z,.12,.18));ye(k,Ze,gt+.1,Se,M(z,-.35,.35)+(Ve>.2?.2:0),z()*6.3,M(z,-.3,.3),$e,n0),Ht&&z()<.45&&ye(v,Ze+M(z,-.03,.03),gt+.1+$e*.95,Se+M(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ge(M(z,.32,.42),M(z,.2,.26),M(z,.62,.78)))}}else{const Ht=L.lane==="miguel-inner"&&L.s<9.5,le=16;for(let ie=0;ie<le;ie++){const je=ie/le*Math.PI*2+z()*.3,Ve=ie<5?M(z,.15,.4):M(z,.6,1.15),Ze=new ge(M(z,.17,.22),M(z,.26,.32),M(z,.22,.27));ye(d,L.x,gt+.16,L.z,Ht?-Ve*.44:-Ve,je,0,M(z,.75,1),Ze)}j.push({x:L.x,z:L.z,r:.3})}}const Bt=Math.round(M(z,2,6)*_);for(let Rt=0;Rt<Bt;Rt++){const Ht=Wt/2+.16+Math.pow(z(),2)*.4,le=M(z,-.35,.35),ie=L.x-L.nx*Ht+St*le,je=L.z-L.nz*Ht+zt*le;z()<.7?ye(x,ie,gt+.004,je,-Math.PI/2+M(z,-.2,.2),z()*6.3,0,M(z,.025,.04),Wo(z)):ye(S,ie,gt+.006,je,-Math.PI/2+M(z,-.25,.25),z()*6.3,0,M(z,.05,.08),new ge(M(z,.45,.6),M(z,.3,.4),M(z,.12,.18)))}}if(qt<.2){const gt=.75+.35*Yt(wt*13)(),St=new Qo(.62,gt,Math.min(Wt,.95)*.9);St.lookAt(new at(L.nx,0,L.nz)),St.translate(L.x,gt/2,L.z),u.push(St);const zt=340;for(let Bt=0;Bt<zt*_;Bt++){const Rt=a(),Ht=M(a,-.3,.3),le=Math.min(Wt,.95)*.45,ie=Rt<.35?M(a,-le,le):(Rt<.7?-1:1)*(le-.002),je=L.x-L.nz*Ht+L.nx*ie,Ve=L.z+L.nx*Ht+L.nz*ie,Ze=Rt<.35?gt-.002:M(a,.05,gt);ye(h,je,Ze,Ve,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.065*M(a,.8,1.2),t0(a,1))}}else if(qt<.62){if(D%2===0){const gt=Math.min(.55,Wt*.55),St=qt<.52;W(L.x,gt*.95,L.z,gt,160,0,f,.07,St?{col:()=>new ge(M(a,.3,.4),M(a,.45,.55),M(a,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new ge(.75,M(a,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(qt<.8){if(D%2===0){const gt=Math.round(16*_);for(let St=0;St<gt;St++){const zt=a()*Math.PI*2,Bt=M(a,.3,1.1);ye(m,L.x+M(a,-.2,.2),M(a,.05,.3),L.z+M(a,-.2,.2),-Bt,zt,0,M(a,.22,.38),t0(a,0))}}}else if(qt<.88&&D%6===0&&Wt>.6){for(let gt=0;gt<3;gt++){const St=gt/3*Math.PI*2+a(),zt=M(a,.38,.5);W(L.x+Math.cos(St)*.22,zt*.95+M(a,0,.25),L.z+Math.sin(St)*.22,zt,200,0,f,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:v,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,f,.07);if(Gt){const{cover:gt,fan:St}=bt??(()=>{const zt=new H0().makeBasis(new at(xe.ax,0,xe.az),new at(0,1,0),new at(xe.cx,0,xe.cz)),Bt=zt.clone().setPosition(L.x,0,L.z).invert(),Rt=L.s<25,Ht=L.s<20?-1:L.s<24?1:0,[le,ie]=pt(xe,L.s+Ht*.41,Rt?1.13:1.2),je=Ve=>zt.clone().setPosition(le,0,ie).scale(new at(Ht?.52:Rt?.82:1,1,Ve)).multiply(Bt);return{cover:je(Rt?.3:.4),fan:je(Rt?.21:.28)}})();for(const{batch:zt,first:Bt}of Gt.batches)for(let Rt=Bt;Rt<zt.mats.length;Rt++)zt.mats[Rt].premultiply(zt===d?St:gt);for(let zt=Gt.cores;zt<u.length;zt++)u[zt].applyMatrix4(gt);if(xt)for(let zt=Gt.soil;zt<b.length;zt++)b[zt].applyMatrix4(gt)}if(vt){vt();const gt=Yt(25392463),St=Yt(24632539),zt=(Ze,Se,$e)=>{const[n0,p0]=pt(et,Ze,Se);return new at(n0,$e,p0)},Bt=new Qo(2,2,2,12,9,6).toNonIndexed(),Rt=Bt.getAttribute("position"),Ht=new at,le=new at;for(let Ze=0;Ze<Rt.count;Ze++){Ht.fromBufferAttribute(Rt,Ze),le.copy(Ht).clampScalar(-.73,.73),Ht.sub(le).setLength(.27).add(le);const{x:Se,y:$e,z:n0}=Ht,l0=.356+(1.125-.071*Se+.029*Math.sin(6*Se+2*n0)+.015*Math.sin(13*Se-4*n0)-.356)*(.5+.5*$e),u0=Ne.smoothstep(l0,.51,.67),w0=-.872+.153*n0+u0*(.061*n0-.055+.013*Math.sin(8*Se+5*$e)),W0=zt(-2.074+.49*Se+.008*Math.sin(5*$e+3*n0),w0,l0);Rt.setXYZ(Ze,W0.x,W0.y,W0.z)}Bt.computeVertexNormals(),u.push(Bt);const ie=new ks,je=new at,Ve=new at;for(let Ze=0;Ze<Rt.count;Ze+=3){ie.setFromAttributeAndIndices(Rt,Ze,Ze+1,Ze+2).getNormal(je);const $e=-(je.x*et.cx+je.z*et.cz)<-.65?530:2450,n0=Math.floor(ie.getArea()*$e*Math.sqrt(_)+gt());for(let p0=0;p0<n0;p0++){if(Ve.lerpVectors(ie.a,ie.b,gt()).lerp(ie.c,1-Math.sqrt(gt())),Ve.y<.54)continue;const l0=t0(gt,1).multiplyScalar(M(gt,.78,1.52)+.43*je.y);l0.r*=1.45,l0.b*=.78;const u0=M(gt,.038,.067)*Ne.smoothstep(Ve.y,.53,.613);ye(h,Ve.x,Ve.y,Ve.z,M(gt,.25,2.7),gt()*6.28,gt()*6.28,u0,l0)}}for(const Ze of[-1.76,-1.974,-2.21,-2.406]){const Se=zt(Ze,-.473,.369),$e=zt(Ze-.03,-.527,.908);T(Se.x,Se.y,Se.z,$e.x,$e.y,$e.z,.014,.008);for(let n0=0;n0<5;n0++){const p0=zt(Ze+M(St,-.114,.106),M(St,-.639,-.412),M(St,1.102,1.316));T($e.x,$e.y,$e.z,p0.x,p0.y,p0.z,.006,.002);for(let l0=0;l0<40*_;l0++)Ve.lerpVectors($e,p0,Math.sqrt(St())),ye(f,Ve.x,Ve.y,Ve.z,M(St,.18,2.4),l0*2.4,St()*6.28,M(St,.045,.083),t0(St,2).multiplyScalar(M(St,.73,1.37)));if(n0%2===0)for(let l0=0;l0<5;l0++)Ve.lerpVectors($e,p0,M(St,.91,1)),ye(v,Ve.x,Ve.y,Ve.z,St()*3,l0*2.4,St()*6.28,M(St,.016,.026),new ge(.39,.51,.92))}}}if(ct==null||ct(),ot){const gt=Yt(st?22652539:25392265),St=new zs(1,3),zt=St.getAttribute("position"),Bt=Se=>Math.sign(Se)*Math.pow(Math.abs(Se),.69);for(let Se=0;Se<zt.count;Se++){const $e=Bt(zt.getX(Se)),n0=Bt(zt.getY(Se)),p0=Bt(zt.getZ(Se)),l0=.013*Math.sin(10*p0+4*$e)+.009*Math.cos(9*$e-3*p0),u0=(st?.248-.094*p0:.435-.047*p0)+l0,w0=st?-.122+p0*.198:p0*.368,W0=st?-.012:.096,[X0,io]=pt(vo,X+$e*((st?.327:.389)+l0),Z+w0);zt.setXYZ(Se,X0,W0+(.5+.5*n0)*(u0-W0),io)}St.computeVertexNormals(),u.push(St);const Rt=new ks,Ht=new at,le=new at,ie=new at,je=new at,Ve=new at,Ze=new H0;for(let Se=0;Se<zt.count;Se+=3){Rt.setFromAttributeAndIndices(zt,Se,Se+1,Se+2).getNormal(Ht);const $e=-Ht.x*vo.ax-Ht.z*vo.az,n0=Math.floor(2350*Math.sqrt(_)*Rt.getArea()*Math.max(.12,$e,.88*Ht.y)+gt());for(let p0=0;p0<n0;p0++){if(le.lerpVectors(Rt.a,Rt.b,gt()).lerp(Rt.c,1-Math.sqrt(gt())),le.y<(st?.124:.185))continue;ie.set(0,1,0),Math.abs(Ht.y)>.94&&ie.set(1,0,0),ie.cross(Ht).normalize().applyAxisAngle(Ht,gt()*6.28).addScaledVector(Ht,M(gt,.31,1.03)).normalize(),je.crossVectors(ie,Ht).normalize().applyAxisAngle(ie,M(gt,-.68,.68)),Ze.makeBasis(je,ie,Ve.crossVectors(je,ie));const l0=t0(gt,2).multiplyScalar(M(gt,1.05,1.93)+.55*Math.max(0,Ht.y));l0.r*=1.38,l0.b*=.71;const[,u0]=ve(vo,le.x,le.z),w0=Math.min(M(gt,.048,.076),.82*(-1.53-u0));h.add(Ze.scale(Ve.set(1.18*w0,w0,w0)).setPosition(le),l0)}}}}if(ut){const D=Yt(24632539),L=new Qo(2,2,2,22,8,6).toNonIndexed(),X=L.getAttribute("position"),Z=new at,K=new at;for(let Y=0;Y<X.count;Y++){Z.fromBufferAttribute(X,Y),K.copy(Z).clampScalar(-.73,.73),Z.sub(K).setLength(.27).add(K);const{x:lt,y:ht,z:st}=Z,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*st)+.026*Math.sin(14*lt-3*st)-.36)*(.5+.5*ht),tt=Ne.smoothstep(O,.515,.695),it=1.172+.202*st+tt*(.043*st-.036+.018*Math.sin(9*lt+4*ht)),[rt,ct]=pt(g0,-5.55+1.285*lt,it);X.setXYZ(Y,rt,O,ct)}L.computeVertexNormals(),u.push(L);const nt=new ks,B=new at;for(let Y=0;Y<X.count;Y+=3){nt.setFromAttributeAndIndices(X,Y,Y+1,Y+2).getNormal(B);const ht=-B.x*g0.cx-B.z*g0.cz<-.6?320:1900,st=Math.floor(ht*nt.getArea()*Math.sqrt(_)+D());for(let ot=0;ot<st;ot++){if(Z.lerpVectors(nt.a,nt.b,D()).lerp(nt.c,1-Math.sqrt(D())),Z.y<.528)continue;const O=t0(D,2).multiplyScalar(M(D,.63,1.31)+.26*B.y);O.b*=.76;const tt=M(D,.042,.074)*Ne.smoothstep(Z.y,.52,.61);ye(h,Z.x,Z.y,Z.z,M(D,.24,2.58),D()*6.28,D()*6.28,tt,O)}}const U=Yt(28002463),Q=Yt(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(g0,Y,1.56),[st,ot]=pt(g0,Y+.026,1.48);T(lt,.364,ht,st,1.018,ot,.016,.009);for(let O=0;O<5;O++){const[tt,it]=pt(g0,Y+M(U,-.145,.114),M(U,1.34,1.56)),rt=M(U,1.23,1.446);T(st,1.018,ot,tt,rt,it,.006,.002);for(let ct=0;ct<Math.round(31*_);ct++){const ft=Math.sqrt(Q());ye(f,st+ft*(tt-st),1.018+ft*(rt-1.018),ot+ft*(it-ot),M(Q,.2,2.41),ct*2.4,Q()*6,M(Q,.041,.079),t0(Q,2))}if(O===1||O===4)for(let ct=0;ct<4;ct++)ye(v,tt,rt,it,U()*6,ct*2.4,U()*6,M(U,.014,.024),new ge(.37,.49,.85))}}}if(It){const D=Yt(24642265),L=Yt(25392464),X=new Qo(2,2,2,30,7,6).toNonIndexed(),Z=X.getAttribute("position"),K=new at,nt=new at,B=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<Z.count;O++){K.fromBufferAttribute(Z,O),nt.copy(K).clampScalar(-.62,.62),K.sub(nt).setLength(.38).add(nt);const{x:tt,y:it,z:rt}=K,ct=-5.635+1.96*tt,ft=B(ct)+.041*Math.sin(8*ct+3*rt)+.019*Math.cos(13*ct-7*rt),vt=-.013+(.5+.5*it)*(ft+.013),xt=-1.363+.294*rt+.048*Math.sin(4*ct+it)+.023*Math.sin(10*ct+4*it)-.04*it*it,[bt,Gt]=pt(g0,ct,xt);Z.setXYZ(O,bt,vt,Gt)}X.computeVertexNormals(),u.push(X);const U=new ks,Q=new at,Y=new at,lt=new at,ht=new at,st=new H0;for(let O=0;O<Z.count;O+=3){U.setFromAttributeAndIndices(Z,O,O+1,O+2).getNormal(Q);const tt=Q.x*g0.cx+Q.z*g0.cz,it=1730*Math.max(.125,tt,.86*Q.y),rt=Math.floor(U.getArea()*it*Math.sqrt(_)+L());for(let ct=0;ct<rt;ct++){if(K.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),K.y<.128)continue;Y.set(0,1,0),Math.abs(Q.y)>.94&&Y.set(1,0,0),Y.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,M(L,.29,1.19)).normalize(),lt.crossVectors(Y,Q).normalize().applyAxisAngle(Y,M(L,-.68,.68)),st.makeBasis(lt,Y,ht.crossVectors(lt,Y));const ft=M(L,.056,.092),vt=t0(L,2).multiplyScalar(M(L,.85,1.57)+.43*Q.y);vt.b*=.81,h.add(st.scale(ht.set(1.18*ft,ft,ft)).setPosition(K),vt)}}const ot=Yt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,it]=pt(g0,O,-1.402),[rt,ct]=pt(g0,O+.023,-1.264),ft=.67*B(O);T(tt,-.012,it,rt,ft,ct,.014,.008);for(let vt=0;vt<5;vt++){const xt=O+M(D,-.17,.16),[bt,Gt]=pt(g0,xt,M(D,-1.325,-1.018)),yt=B(xt)+M(D,.02,.168);T(rt,ft,ct,bt,yt,Gt,.006,.002);for(let wt=0;wt<Math.round(24*_);wt++){const qt=Math.sqrt(ot());ye(f,rt+qt*(bt-rt),ft+qt*(yt-ft),ct+qt*(Gt-ct),M(ot,.18,2.24),wt*2.4,ot()*6,M(ot,.046,.085),t0(ot,2).multiplyScalar(M(ot,.91,1.57)))}if(vt===1||vt===4)for(let wt=0;wt<5;wt++)ye(v,bt,yt,Gt,D()*6,wt*2.4,D()*6,M(D,.014,.025),new ge(.75,M(D,.059,.153),.034))}}}const Nt=(D,L=P,X=!1)=>{const Z=new Ws(D.map(([ht,st,ot])=>{const[O,tt]=pt(Me,ht,st);return new at(O,ot,tt)})),K=Z.getLength(),nt=D.length*(X?6:3),B=X?32:10,U=new kn(Z,nt,1,B),Q=U.getAttribute("position"),Y=U.getAttribute("normal"),lt=new at;for(let ht=0;ht<=nt;ht++){const st=ht/nt;Z.getPointAt(st,lt);const ot=Z.getUtoTmapping(st,st*K)*(D.length-1),O=Math.min(D.length-2,Math.floor(ot)),tt=Ne.lerp(D[O][3],D[O+1][3],ot-O);for(let it=0;it<=B;it++){const rt=ht*(B+1)+it,ct=2*Math.PI*it/B,ft=X?.04*Math.sin(7*ct+4*st+.32*Math.sin(18*st))+.022*Math.cos(13*ct-5*st)+.013*Math.sin(8*ct+61*st):0,vt=tt*(1+.075*Math.sin(6*Math.PI*it/B+3*st)+ft);Q.setXYZ(rt,lt.x+vt*Y.getX(rt),lt.y+vt*Y.getY(rt),lt.z+vt*Y.getZ(rt))}}if(X){U.computeVertexNormals();for(let ht=0;ht<=nt;ht++){const st=ht*(B+1);lt.fromBufferAttribute(Y,st).add(new at().fromBufferAttribute(Y,st+B)).normalize();for(const ot of[st,st+B])Y.setXYZ(ot,lt.x,lt.y,lt.z)}}return L.push(U),Z},Lt=[],Ft=D=>Nt(D.map(([L,X,Z,K])=>{const[nt,B]=ve(Me,De+L,Xe+X);return[nt,B,Z,K]}),Lt);Ft([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ne=[],Jt=(D,L,X,Z)=>{const K=new zs(1,1),nt=K.getAttribute("position");for(let B=0;B<nt.count;B++){const U=nt.getX(B),Q=nt.getZ(B),Y=nt.getY(B),lt=Z*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*Y));nt.setXYZ(B,De+D+U*lt,X+Y*lt*1.25,Xe+L+Q*lt)}ne.push(K),u.push(K)};Jt(.013,.014,1.83,.175);const re=Yt(23422540);for(let D=0;D<7;D++){const L=D*2.4,X=Math.sin(L),Z=Math.cos(L);D<3&&Ft([[0,.006,.228,.028],[X*.075,Z*.075,.119,.026],[X*.125,Z*.125,.067,.009]]);const K=M(re,1.42,1.68);Ft([[.014,.01,1.01+D*.018,.033],[X*.148,Z*.148,1.18+D*.024,.021],[X*.32,Z*.32,K,.008]]),Jt(X*.302,Z*.302,K+.106,.127+.01*Math.cos(3*L))}const oe=new zs(1,5).getAttribute("position");for(let D=0;D<oe.count;D++){const L=oe.getX(D),X=oe.getY(D),Z=oe.getZ(D),K=.475+.024*Math.sin(10*L+4*Z)+.017*Math.cos(13*Z-7*X)+.03*X;oe.setXYZ(D,De+L*K,1.71+X*K*.91,Xe+Z*K)}const pe=new ks,ue=new at,Be=new at,we=Math.min(1,Math.sqrt(.5/_)),Qt=new at,Le=new at;for(let D=0;D<Math.round(650*_);D++){const L=3*Math.floor(re()*oe.count/3);Qt.fromBufferAttribute(oe,L).lerp(Le.fromBufferAttribute(oe,L+1),re()),Qt.lerp(Le.fromBufferAttribute(oe,L+2),1-Math.sqrt(re()));const X=Math.atan2(Qt.x-De,Qt.z-Xe),Z=Math.acos(Ne.clamp((Qt.y-1.71)/.48,-1,1)),K=Qt.clone().add(new at(Qt.x-De,Qt.y-1.71,Qt.z-Xe).normalize().multiplyScalar(M(re,.044,.103)));let nt=1/0;for(const B of ne){const U=B.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){pe.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(K,ue);const Y=ue.distanceToSquared(K);Y<nt&&(nt=Y,Be.copy(ue))}}K.sub(Be).clampLength(0,.142).add(Be),T(Be.x,Be.y,Be.z,K.x,K.y,K.z,.0035,.0016,Lt);for(let B=0;B<4;B++){Le.lerpVectors(Be,K,(B+1)/4);const U=t0(re,2).multiplyScalar(M(re,.61,1.44));U.r*=1.38,ye(f,Le.x,Le.y,Le.z,Z*.4+M(re,-1.02,1.02),X+M(re,-1.1,1.1),re()*6.28,M(re,.056,.091)*we,U)}}const e0=Yt(268623);for(const[D,L,X,Z]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[K,nt]=pt(xe,D,L);T(K,0,nt,K,X,nt,.018,.008,P),W(K,X,nt,Z,155,1,h,.071,void 0,e0)}const Ke=Yt(268625);for(let D=0;D<12;D++){const[L,X]=pt(xe,24.83+.2*D,M(Ke,-1.24,-1.19));for(let Z=0;Z<24;Z++){const K=2.4*Z+D,nt=M(Ke,-2.39,-1.68),B=Math.sin(K)*xe.cx+Math.cos(K)*xe.cz,U=M(Ke,.39,.53)*(1-.29*Math.max(0,B)),Q=new ge(.24,.31,.088).multiplyScalar(M(Ke,.65,1.36));ye(Tt,L,.01,X,nt,K,M(Ke,-.2,.2),U,Q)}}{const D=Yt(2538),L=Yt(2456),X=Yt(24581),Z=Yt(24582),K=(Q,Y,lt)=>{const ht=Q+M(X,-.026,.026),st=Y?-2.522+M(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+M(X,-.009,.011),[ot,O]=pt(Me,st+.009*ht,ht),tt=Y?M(D,.158,.177):M(D,.135,.235),it=Y?tt*lt:.053+.086*lt;T(ot,0,O,ot,it,O,.012,.006,P);const rt=Y?h:f,ct=rt.mats.length,ft=Y?.58:.4,vt=Y?.89:.84;W(ot,tt,O,Y?M(L,.146,.162):.17,Y?91:48,1,rt,.048,void 0,D);const xt=Math.atan2(Me.az,Me.ax);u[u.length-1].translate(-ot,-tt,-O).rotateY(xt).scale(ft,Y?lt*.87:.34,vt).rotateY(-xt).translate(ot,it,O);const bt=[];for(const yt of[-1,1]){const wt=new at(ot,it*M(X,.54,.81),O),qt=Math.min(M(X,.131,.178),2.48-yt*ht),Wt=(zt,Bt,Rt)=>new at(ot+zt*Me.ax+yt*Bt*Me.cx,Rt,O+zt*Me.az+yt*Bt*Me.cz),gt=Wt(Y?.058+yt*.015:yt*.023,qt*.53,it*M(X,1.02,1.35)),St=Wt(Y?.046:yt*.017,qt,it*M(X,1.14,1.52));for(const zt of[new Vl(wt,gt),new Vl(gt,St)]){const{start:Bt,end:Rt}=zt;T(Bt.x,Bt.y,Bt.z,Rt.x,Rt.y,Rt.z,Bt===wt?.005:.003,Bt===wt?.003:.0013,P),bt.push(zt)}}const Gt=new at;for(let yt=ct;yt<rt.mats.length;yt++){const wt=rt.mats[yt],qt=yt-ct;qt%9===8?Gt.set(ot,it*M(Z,.76,1),O):bt[qt%4].at(M(Z,.08,1),Gt),wt.setPosition(Gt);const Wt=Math.min(Y?1.03:1.2,Gt.y/.066);wt.scale(Gt.setScalar(Wt));const gt=Ne.smoothstep(wt.elements[13],it*.65,it*1.28);rt.cols[yt].multiplyScalar(.57+.82*gt),rt.cols[yt].r*=1.21+.55*gt}};for(let Q=0;Q<22;Q++){const Y=2.39-Q*.226+M(L,-.016,.016),lt=Ne.smoothstep(Math.abs(Y),.54,1.64);K(Y,!0,M(L,.15,.34)+.42*lt),K(Y,!1,M(L,.28,.62))}const nt=Yt(22032),B=Yt(25381),U=new at;for(const[Q,Y,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,st]=pt(Me,M(nt,-2.955,-2.84),.36+(Y-.36)*.36),[ot,O]=pt(Me,Q,Y);T(ht,0,st,ot,lt,O,.014,.003,P);for(let tt=0;tt<6;tt++){const it=.38+tt*.101,rt=new at(ht+(ot-ht)*it,lt*it,st+(O-st)*it),ct=M(nt,-.115,.095),ft=(tt%2?-1:1)*M(nt,.085,.19),vt=rt.clone().add(new at(ct*Me.ax+ft*Me.cx,M(nt,.075,.185),ct*Me.az+ft*Me.cz));T(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.004,.0015,P);for(let xt=0;xt<Math.round(52*_);xt++){U.lerpVectors(rt,vt,M(B,.17,1));const bt=t0(B,2).multiplyScalar(M(B,.53,1.14));bt.b*=1.29,ye(f,U.x,U.y,U.z,M(B,.35,2.18),xt*2.4+tt,M(B,-.65,.65),M(B,.046,.093),bt)}}}}{((Z,K,nt,B,U)=>{for(let Q=0;Q<U*_;Q++){const Y=z()*K,ht=(z()<.5?-1:1)*(nt-.03-Math.pow(z(),3)*.4),st=Z.ox+Z.ax*Y+Z.cx*ht,ot=Z.oz+Z.az*Y+Z.cz*ht;z()<.62?ye(x,st,B+.006,ot,-Math.PI/2+M(z,-.45,.45),z()*6.3,M(z,-.3,.3),M(z,.04,.065),Wo(z).multiplyScalar(M(z,.85,1.25))):ye(S,st,B+.012,ot,-Math.PI/2+M(z,-.6,.6),z()*6.3,M(z,-.6,.6),M(z,.07,.11),new ge(M(z,.42,.58),M(z,.28,.38),M(z,.1,.16)))}})(uo,is,F0,b0,64);const L=Yt(60613);((Z,K,nt,B,U,Q)=>{for(let Y=0;Y<Q;Y++){const lt=M(L,K,nt),st=(Y%2===0?-1:1)*(B-M(L,.28,.8)),ot=Math.round(M(L,7,15));for(let O=0;O<ot;O++){const tt=Math.pow(L(),.7)*M(L,.16,.32),it=L()*Math.PI*2,rt=lt+Math.cos(it)*tt*1.6,ct=Math.max(-B+.22,Math.min(B-.22,st+Math.sin(it)*tt)),ft=Z.ox+Z.ax*rt+Z.cx*ct,vt=Z.oz+Z.az*rt+Z.cz*ct;if(L()<.72)ye(x,ft,U+.006+O*4e-4,vt,-Math.PI/2+M(L,-.3,.3),L()*6.3,M(L,-.25,.25),M(L,.075,.11),Wo(L).multiplyScalar(M(L,1,1.3)));else{const bt=L()<.5?new ge(M(L,.5,.62),M(L,.33,.42),M(L,.1,.15)):new ge(M(L,.32,.42),M(L,.2,.26),M(L,.08,.12));ye(S,ft,U+.02,vt,-Math.PI/2+M(L,-.7,.7),L()*6.3,M(L,-.9,.9),M(L,.11,.16),bt)}}}})(uo,1,is-.3,F0,b0,3)}const v0=[],se=()=>{if(!v0.length)return;const D=Yt(31702974),L=new at,X=Math.atan2(-qe.ax,-qe.az);for(let Z=0;Z<Math.round(1888*_);Z++){const[K,nt]=v0[Z%v0.length];L.lerpVectors(K,nt,M(D,.06,1));const[B,U]=ve(qe,L.x,L.z),Q=Math.min(.79+B,-.18-B,-U-.97),Y=Math.min(M(D,.122,.202),.83*Q),lt=(D()<.21?new ge(.117,.17,.072):new ge(.057,.094,.053)).multiplyScalar(M(D,.72,1.56)),ht=X+M(D,-1.3,1.3);Uo.set(M(D,.92,2.97),ht,M(D,-1.06,1.06),"YXZ"),J0.set(Y*M(D,1.46,1.87),Y,Y),f.add(K0.compose(L,Jo.setFromEuler(Uo),J0),lt)}},be=(D,L,X)=>{const Z=D<0,K=Yt(Z?2363:2974),nt=Yt(Z?29742363:23632974),B=(lt,ht,st)=>{const[ot,O]=pt(qe,lt,D*ht);return new at(ot,st,O)},U=[],Q=(lt,ht,st,ot=0)=>{T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,st,st*.72);for(let O=0;O<ot;O++){const tt=lt.clone().lerp(ht,(O+M(K,.27,.99))/ot),[it,rt]=ve(qe,tt.x,tt.z),ct=it>.301,ft=rt*D<1.048,vt=rt*D+M(K,ft?-.185:-.121,.132),xt=!Z&&tt.y<2.64&&!ft?Math.max(1.159,vt):vt,bt=it+M(K,-.087,.104),Gt=ct?tt.y-M(K,.05,.151):ft?Math.max(ho.gateway.top+.155-.145*(xt/.98)**2,tt.y+M(K,.036,.104)+.065*Math.sin(8*rt)**4):tt.y+M(K,-.108,.143),yt=B(ct?M(K,.32,.383):!Z&&xt>1.19?Math.min(bt,-.03):bt,xt,Gt);T(tt.x,tt.y,tt.z,yt.x,yt.y,yt.z,.0034,.0014),U.push([tt,yt,K()<.4&&yt.y>2.25])}return ht};if(Z){const lt=Q(B(-.198,1.74,0),B(-.202,1.81,.52),.043),ht=Q(lt,B(-.216,1.762,.937),.031),st=Q(ht,B(-.213,1.32,1.32),.021),ot=Q(st,B(-.223,1.22,1.87),.013),O=Q(ot,B(-.152,1.31,2.285),.011),tt=Q(ht,B(-.224,1.914,1.56),.022),it=Q(tt,B(-.205,1.745,2.285),.013),rt=Yt(31702363),ct=(wt,qt,Wt)=>{const gt=Q(wt,B(M(rt,-.509,-.431),qt,Wt),.011);for(let St=0;St<8;St++){const zt=St*2.4+rt(),Bt=B(M(rt,-.611,-.376),Math.max(1.089,qt+M(rt,.184,.342)*Math.cos(zt)),Wt+M(rt,.174,.331)*Math.sin(zt)),Rt=wt.clone().lerp(gt,M(rt,.71,1));v0.push([Rt,Q(Rt,Bt,.005)])}};ct(st,1.41,1.597),ct(ot,1.306,1.911),ct(O,1.772,2.134),ct(it,2.254,2.112),ct(tt,1.858,1.711),ct(tt,2.276,1.473),ct(tt,2.649,1.884),ct(ht,2.115,1.034);const ft=Q(lt,B(-.291,2.11,.753),.023),vt=Q(ft,B(-.32,2.387,1.052),.015),xt=Q(vt,B(-.244,2.566,1.665),.011);ct(vt,2.37,1.085),ct(xt,2.535,1.637),ct(it,2.034,1.927),ct(st,1.706,1.551),Q(it,B(.05,1.376,2.37),.009,8),Q(it,B(.13,2.153,2.28),.008,7);const bt=Q(O,B(.064,1.128,2.62),.01,6),Gt=Q(bt,B(.241,1.462,2.435),.008,6);Q(Gt,B(.277,1.124,2.205),.006,7),Q(bt,B(-.021,1.345,2.712),.007,5);let yt=bt;for(const wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=ho.gateway.top+.08-.145*(wt/.98)**2;yt=Q(yt,B(.187+.012*Math.sin(wt*6),wt,qt+.009),.009,3),wt===.745&&Q(yt,B(.383,.619,2.629),.004,3)}}else{const lt=Q(B(-.191,1.43,0),B(-.192,1.356,.72),.023),ht=Q(lt,B(-.193,1.536,1.53),.018),st=Q(ht,B(-.22,1.295,2.231),.013),ot=Q(st,B(.005,1.16,2.555),.011,8);Q(ot,B(.091,1.167,2.353),.008,5),Q(ot,B(.015,1.576,2.68),.009,6);const O=Q(ot,B(.176,.924,2.516),.007,2),tt=Q(O,B(.197,.705,2.567),.006,3);Q(tt,B(.337,.34,2.65),.005,2),Q(st,B(-.122,1.77,2.448),.008,6),Q(st,B(.025,1.181,2.289),.007,6)}const Y=new at;for(let lt=0;lt<L;lt++){const[ht,st]=U[lt%U.length];Y.lerpVectors(ht,st,M(nt,.195,1));const ot=t0(nt,lt%5?1:2).multiplyScalar(M(nt,.62,1.28)),[O,tt]=ve(qe,Y.x,Y.z),it=Math.abs(tt)<1.106&&O<.329,rt=it?M(nt,.66,1.257):M(nt,.45,2.67);ye(f,Y.x,Y.y,Y.z,rt,lt*2.4,M(nt,-.39,.39),M(nt,.059,it?.105:.128),ot)}for(let lt=0;lt<X;lt++){const[ht,st,ot]=U[lt%U.length],O=ot&&nt()<(Z?.67:.48);Y.lerpVectors(ht,st,M(nt,O?.78:.68,1));const tt=O?new ge(M(nt,.26,.55),M(nt,.012,.04),M(nt,.17,.38)):t0(nt,1).multiplyScalar(M(nt,.44,1));ye(g,Y.x,Y.y,Y.z,nt()*6,nt()*6,nt()*6,M(nt,.021,O?.043:.05),tt)}},Ee=[];for(const D of o.climbers){const L=D.q[0]-D.p[0],X=D.q[1]-D.p[1],Z=Math.hypot(L,X);if(Z<1)continue;const K=L/Z,nt=X/Z,[B,U]=fs(...D.p),Q=B>29&&B<29.6&&U<-1.7&&U>-2.1,Y=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const ct=co.climbers.find(St=>St.id==="np-bougainvillea-3"),[ft,vt]=ct.at,xt=(St,zt,Bt)=>new at(ft+K*St+D.n[0]*Bt,zt,vt+nt*St+D.n[1]*Bt),bt=(St,zt,Bt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,.8*Bt),Gt=Yt(42205),yt=Yt(42204);let wt=xt(0,Zn-.05,.08);const qt=xt(-.04,1.04,.41);bt(wt,qt,.039),wt=qt;const Wt=ct.from,gt=19;for(let St=0;St<=gt;St++){const zt=St/gt,Bt=Wt+zt*(ct.height-Wt-.19),Rt=xt(.102*Math.sin(9*zt),Bt,.425+.028*Math.sin(19*zt));bt(wt,Rt,.037-.027*zt),wt=Rt;for(const Ht of[-1,1]){const le=Ne.smoothstep(Bt,3.69,4.15),ie=Ht<0?.52:.58,je=Ne.lerp(ie,ct.spread*.5-.11,le),Ve=M(Gt,-.12,.18),Ze=xt(Ht*M(Gt,.04,je*.57),Bt+Ve,.49);bt(Rt,Ze,.012);const Se=Bt>3.7?.63:.23;for(let $e=0;$e<7;$e++){const n0=Math.min(.14+le*.15,ct.height-Bt-.03),p0=xt(Ht*M(Gt,.02,je),Bt+M(Gt,-.21,n0),M(Gt,.49,.8));bt(Ze,p0,.005);const l0=Gt()<Se;for(let u0=0;u0<Math.ceil(14*_);u0++){const w0=u0%4===0?Rt.clone().lerp(Ze,yt()):Ze.clone().lerp(p0,yt());ye(f,w0.x,w0.y,w0.z,yt()*6,u0*2.4,yt()*6,M(yt,.082,.152),t0(yt,1)),l0&&u0%2===0&&(w0.lerp(p0,M(yt,.72,.97)),ye(g,w0.x,w0.y,w0.z,yt()*6,u0*2.4,yt()*6,M(yt,.041,.069),Wo(yt)))}}}}}const lt=D.shadeHost||Y||B>8&&B<26.1&&Math.abs(U)<2.3||Q||D.hidden||bh(D.p,D.q)||nd(D.p,D.q)==="traced"?$t():void 0,[ht,st]=ve(Me,...D.p),ot=Math.hypot(ht+3.384,st-2.459)<.05&&Math.abs(Z-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,tt]=ve(vo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,rt=Math.max(1,Math.floor(Z/3.2));for(let ct=0;ct<rt;ct++){if(a()>.8&&D.base===void 0)continue;const ft=(ct+.5)*(Z/rt)+(D.base===void 0?M(a,-.6,.6):0),vt=D.base===void 0?M(a,1.4,2.6):Z,xt=D.p[0]+K*(D.stemAt??ft)+D.n[0]*.12,bt=D.p[1]+nt*(D.stemAt??ft)+D.n[1]*.12;if(n(xt,bt,.05))continue;const Gt=ot&&ct===0?$t():void 0,yt=D.top===2.42&&D.base===1.65&&Math.abs(ve(qe,...D.p)[0]-.16)<.001,wt=f.mats.length,qt=g.mats.length,Wt=yt?es([y,f.mats,f.cols,g.mats,g.cols]):void 0,gt=0;T(xt-D.n[0]*.06,gt,bt-D.n[1]*.06,xt-D.n[0]*.04,D.top*.7,bt-D.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const Bt=M(a,-.5,.5);a(),T(xt-D.n[0]*.04,D.top*.45,bt-D.n[1]*.04,xt+K*Bt-D.n[0]*.03,D.top-M(a,.3,.6),bt+nt*Bt-D.n[1]*.03,.018,.01)}const St=Math.round(vt*62*_);for(let zt=0;zt<St;zt++){const Bt=M(a,-.5,.5)*vt,Rt=Math.pow(a(),.7),Ht=D.top+.2-Rt*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Bt*1.4));if(Ht<.25)continue;const le=.08+M(a,0,.3)*(1-Rt*.6)+(Ht>D.top-.25?M(a,-.35,.05):0),ie=M(a,.14,.26),je=a(),Ve=Math.round(M(a,14,26)),Ze=Wo(a);je<.25&&Ze.setRGB(M(a,.42,.55),M(a,.01,.03),M(a,.08,.14));for(let Se=0;Se<Ve+14;Se++){const $e=M(a,-1,1)*ie,n0=M(a,-1,.6)*ie,p0=M(a,-.4,1)*ie;let l0=D.p[0]+K*(ft+Bt+$e)+D.n[0]*(le+p0);const u0=Ht+n0;let w0=D.p[1]+nt*(ft+Bt+$e)+D.n[1]*(le+p0);if(u0<.15||n(l0,w0,-.05)&&u0<2)continue;if(D.copingTop!==void 0&&u0<D.copingTop+.13){const X0=le+p0-.15,io=(Math.hypot(X0,.05)-X0)/2;l0+=D.n[0]*io,w0+=D.n[1]*io}const W0=it&&ve(vo,l0,w0)[0]<1.99?es([f.mats,f.cols,g.mats,g.cols]):void 0;if(Se<Ve){const X0=Ze.clone().multiplyScalar(M(a,.8,1.15));ye(g,l0,u0,w0,a()*6,a()*6,a()*6,M(a,.045,.07),X0)}else ye(f,l0,u0,w0,a()*6,a()*6,a()*6,M(a,.08,.12),t0(a,1));W0==null||W0()}}if(Wt){const zt=f.mats.length-wt,Bt=g.mats.length-qt;Wt(),be(Math.sign(ve(qe,...D.p)[1]),zt,Bt)}for(const zt of[1.2,2,2.8]){if(D.base!==void 0||zt>D.top-.15||zt<gt+.3)continue;const Bt=D.p[0]+K*ft+D.n[0]*.035,Rt=D.p[1]+nt*ft+D.n[1]*.035,[Ht,le]=ve(xe,Bt,Rt),ie=Math.abs(K*xe.ax+nt*xe.az)*(vt/2+.2);le>1.5&&le<2.6&&Ht+ie>26.8&&Ht-ie<31.1||w.obox(Bt,Rt,K,nt,vt+.4,.008,zt-.004,zt+.004)}Gt==null||Gt(),I.push({x:xt,z:bt,kind:"cicada"})}if(ot){const ct=Yt(2203),ft=Yt(22033),vt=Math.atan2(D.n[0],D.n[1]),xt=(bt,Gt,yt,wt=!1)=>{const qt=Nt(bt.map(([gt,St],zt)=>{const[Bt,Rt]=ve(Me,D.p[0]+K*gt+D.n[0]*.094,D.p[1]+nt*gt+D.n[1]*.094);return[Bt,Rt,St,Gt*.79**zt]})),Wt=bt[0][0]>2.5;for(let gt=yt;gt<bt.length;gt++)for(let St=0;St<4;St++){const zt=qt.getPoint((gt-1+(St+.85)/4)/(bt.length-1)),Bt=(St%2?-1:1)*M(ft,.041,.133),Rt=M(ft,.014,.06),Ht=zt.clone().add(new at(K*Bt+D.n[0]*Rt,M(ft,-.17,.08),nt*Bt+D.n[1]*Rt));T(zt.x,zt.y,zt.z,Ht.x,Ht.y,Ht.z,.005,.0018,P);for(let le=0;le<Math.round(17*_);le++){const{x:ie,y:je,z:Ve}=zt.clone().lerp(Ht,ct());wt&&le%5===0&&ye(g,ie,je,Ve,ct()*6,ct()*6,ct()*6,.051,Wo(ct));const Ze=le%3?2.68:.42;ye(f,ie,je,Ve,Ze+M(ct,-.24,.24),vt+M(ct,-.42,.42),M(ct,-1.18,1.18),M(ct,.094,Wt?.188:.158),t0(ct,1).multiplyScalar(M(ct,.21,Wt?.57:.76)))}}};xt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),xt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),xt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),xt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),xt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),xt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),xt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),xt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),xt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),xt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),xt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),xt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),Y)for(const ct of[1,-1]){const ft=ct<0,vt=ft?"np-bougainvillea-1":"np-bougainvillea-2",xt=co.climbers.find(zt=>zt.id===vt),[bt,Gt]=xt.at,yt=Yt(fn(vt)),wt=Yt(fn(vt+"-leaves")),qt=(zt,Bt,Rt)=>new at(bt+K*ct*zt+D.n[0]*Rt,Bt,Gt+nt*ct*zt+D.n[1]*Rt),Wt=(zt,Bt,Rt)=>T(zt.x,zt.y,zt.z,Bt.x,Bt.y,Bt.z,Rt,.78*Rt);let gt=qt(0,Po-.04,.108);const St=22;for(let zt=0;zt<St;zt++){const Bt=.58+(xt.height-.72)*zt/(St-1);if(Bt<Po+.32)continue;const Rt=Bt>2.67&&Bt<3.98,Ht=Rt?(ft?.024:-.114)+.018*Math.sin(zt*1.44):.095+.05*Math.sin(zt*.81),le=qt(Ht,Bt,.12+.02*Math.cos(zt));if(Wt(gt,le,.038-.025*zt/St),gt=le,Rt){Ee.push({joint:le,side:ct,node:qt});continue}const ie=Bt>3.98,je=ie?ft?.98:.85:.52,Ve=qt(M(yt,.08,je*.67),Bt+.05,ie?.35:.28);Wt(le,Ve,.011);const Ze=Bt>(ft?3.9:3.1)||Bt>1.7&&yt()<.19;for(let Se=0;Se<(ie?28:14);Se++){const $e=qt(M(yt,.03,je),Bt+M(yt,-.17,ie?.23:.14),ie?M(yt,.46,.82):M(yt,.32,.67));Wt(Ve,$e,.004);for(let n0=0;n0<Math.ceil(10*_);n0++){const p0=Ve.clone().lerp($e,wt());if(ye(f,p0.x,p0.y,p0.z,wt()*6,wt()*6,wt()*6,M(wt,.075,.124),t0(wt,1)),Ze&&n0%2===0){const l0=Ve.clone().lerp($e,M(wt,.72,1));ye(g,l0.x,l0.y,l0.z,wt()*6,wt()*6,wt()*6,M(wt,.044,.061),Wo(wt))}}}}}}const ke=(D,L,X,Z,K)=>{const nt=D===-168.46&&L===11.7&&!cc(D,L);if(!nt&&n(D,L,.3))return;const B=Yt(Math.round(D*1009+L*1709)),U=Yt(Math.round(L*1777+D*379)),Q=new at(D+M(B,-.14,.14),X*.49,L+M(B,-.14,.14)),Y=D===-193.2&&L===20.6?Po-.04:nt?-.02:0;T(D,Y,L,Q.x,Q.y,Q.z,.16,.11);const lt=K?6:5;for(let ht=0;ht<=lt;ht++){const st=ht*2*Math.PI/lt+M(B,-.25,.25),ot=ht===lt?0:Z*M(B,.36,.52),O=new at(D+Math.cos(st)*ot,X*(ht===lt?.87:M(B,.65,.78)),L+Math.sin(st)*ot);nt&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const it=st+tt*2.4,rt=Z*M(B,.11,.27),ct=O.clone().add(new at(rt*Math.cos(it),Z*M(B,-.025,.21),rt*Math.sin(it)));T(O.x,O.y,O.z,ct.x,ct.y,ct.z,.034,.012);const ft=Z*M(B,.14,.21);q(ct.x,ct.y,ct.z,ft*(nt?.68:.82),nt?.71:.84);for(let vt=0;vt<18;vt++){const xt=vt*2.4+it,bt=(vt+.5)/9-1,Gt=Math.sqrt(1-bt*bt),yt=new at(Math.cos(xt)*Gt,bt*.84,Math.sin(xt)*Gt).multiplyScalar(ft),wt=ct.clone().addScaledVector(yt,.53),qt=ct.clone().add(yt);nt&&(qt.y-=.19*Gt*Gt),T(ct.x,ct.y,ct.z,qt.x,qt.y,qt.z,.011,.004);for(let Wt=0;Wt<Math.ceil(6+6*_);Wt++){const gt=qt.clone().lerp(wt,U()*.42);ye(f,gt.x,gt.y,gt.z,M(U,.55,2.25),Math.PI/2-xt+M(U,-1.35,1.35),M(U,-.75,.75),M(U,.1,.18),nt?t0(U,2).multiplyScalar(1.28):t0(U,tt%3===0?2:0))}}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},Re=(D,L,X,Z,K)=>{const nt=Yt(Math.round(D*1009+L*1709)),B=Yt(Math.round(L*1777+D*379)),U=(ot,O,tt,it)=>T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it,P),Q=new at(D,0,L),Y=new at(D+K[0],X*.4,L+K[1]),lt=Q.clone().lerp(Y,.5).add(new at(-K[0]*.12,0,-K[1]*.12));U(Q,lt,.17,.145),U(lt,Y,.145,.125);const ht=(ot,O,tt,it,rt)=>{const ct=t0(B,rt?0:2).multiplyScalar(1.4);ye(p,ot.x,ot.y,ot.z,tt,O,M(B,-.45,.45),it*M(B,.85,1.25),ct)},st=7;for(let ot=0;ot<st;ot++){const O=ot===st-1,tt=ot*2*Math.PI/(st-1)+M(nt,-.25,.25),it=(ft,vt,xt=tt)=>new at(Y.x+Math.cos(xt)*ft*Z,vt*X,Y.z+Math.sin(xt)*ft*Z),rt=it(O?.05:.2,M(nt,.56,.61)),ct=it(O?.1:M(nt,.42,.5),M(nt,.72,.8));U(Y,rt,.082,.056),U(rt,ct,.056,.032);for(let ft=0;ft<7;ft++){const vt=tt+(O?ft*.9:(ft-3)*.23)+M(nt,-.1,.1),xt=O?M(nt,.12,.4):ft%2?M(nt,.52,.72):M(nt,.74,.93),bt=it(xt,.97-.4*xt*xt+M(nt,-.07,.06),vt),Gt=rt.clone().lerp(ct,M(nt,.45,1)),yt=Gt.clone().lerp(bt,.55).add(new at(0,.05*X,0));U(Gt,yt,.024,.015),U(yt,bt,.015,.006);const wt=Math.ceil(10+8*_);for(let qt=0;qt<wt;qt++){const Wt=Math.sqrt((qt+.5)/wt),gt=Wt<.5?Gt.clone().lerp(yt,Wt*2):yt.clone().lerp(bt,Wt*2-1);ht(gt,-Math.PI/2-vt+M(B,-1.5,1.5)*(1.25-.6*Wt),M(B,-.55,.3)-.4*Wt,1.55,qt%3===0)}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},Ie=(D,L,X)=>{const Z=D+M(a,-.4,.4),K=L+M(a,-.4,.4);T(D,0,L,Z,X,K,.26,.2,A),T(Z,X-.6,K,Z,X+.15,K,.3,.34,A);const nt=26;for(let B=0;B<nt;B++){const U=B%3===0,Q=U?M(a,.35,.75):M(a,-.45,.1),Y=B*2.399+a()*.25;ye(c,Z,X+(U?.12:0),K,Q,Y,M(a,-.15,.15),(U?.75:1)*M(a,.9,1.15),t0(a,2))}j.push({x:D,z:L,r:.35})},Te=(D,L,X)=>{T(D,0,L,D,X*.3,L,.12,.1);const Z=new Lo(.06,.5,X-.7,10,6),K=Z.getAttribute("position");for(let B=0;B<K.count;B++){const U=K.getY(B)/(X-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(K.getZ(B),K.getX(B)),lt=Q*(.9+.15*Math.sin(Y*5+U*9));K.setXYZ(B,Math.cos(Y)*lt,K.getY(B),Math.sin(Y)*lt)}Z.computeVertexNormals(),Z.translate(D,.7+(X-.7)/2,L),u.push(Z);const nt=Math.round(1700*_);for(let B=0;B<nt;B++){const U=a(),Q=.6+U*(X-.6),Y=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;ye(h,D+Math.cos(lt)*Y,Q,L+Math.sin(lt)*Y,M(a,-1.2,0),lt+Math.PI/2,M(a,-.5,.5),M(a,.13,.18),t0(a,1))}},[We,Je]=pt(Me,-2.93,-.24);if(!n(We,Je,.3)){const D=Yt(22031),L=Y=>{const lt=Nt(Y),ht=P[P.length-1],{radialSegments:st,tubularSegments:ot}=ht.parameters,O=ht.getAttribute("position"),tt=O.count-st-1,it=new mo,rt=[];for(let ct=1;ct<st-1;ct++)rt.push(0,ct+1,ct);return it.setFromPoints(Array.from({length:st},(ct,ft)=>new at().fromBufferAttribute(O,tt+ft))),it.setIndex(rt),it.computeVertexNormals(),P.push(it),{limb:lt,steps:ot,tube:ht}},{tube:X}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),Z=X.getAttribute("position"),K=X.getAttribute("normal"),nt=X.getAttribute("uv");for(let Y=0;Y<Z.count;Y++){const lt=Z.getY(Y),ht=K.getX(Y),st=K.getZ(Y),ot=ht*Me.cx+st*Me.cz,O=ht*Me.ax+st*Me.az;if(nt.setXY(Y,-2+.112*O,.112*ot),lt<=.01||lt>=1.95)continue;const tt=(ct,ft)=>1-Ne.smoothstep(Math.abs(lt-ct),0,ft),it=.025*tt(.68,.66)-.017*tt(1.42,.49),rt=.021*tt(.11,.21)+.009*tt(.79,.17)+(.009+.021*Math.max(0,O+.35*ot))*tt(1.26,.24)+.012*tt(1.8,.15);Z.setXYZ(Y,Z.getX(Y)+ht*rt+Me.cx*it,lt,Z.getZ(Y)+st*rt+Me.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Yt(22034),U=new at,Q=(Y,lt,ht)=>{const{limb:st,steps:ot}=L([Y,lt,ht]),O=[];for(let it=0;it<11;it++){const rt=st.getPointAt(1-Math.floor((10-it)/2)/ot),ct=it*2.4+D(),ft=M(D,.083,.235),vt=rt.clone().add(new at(ft*Math.sin(ct),M(D,-.08,.2),ft*Math.cos(ct)));T(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.009,.003,P),O.push([rt,vt])}const tt=Math.round(162*_)+Math.round(59*_);for(let it=0;it<tt;it++){const[rt,ct]=O[it%O.length];U.lerpVectors(rt,ct,M(B,.56,1));const ft=Math.atan2(ct.x-rt.x,ct.z-rt.z)+2.4*Math.floor(it/O.length),vt=Ne.smoothstep(U.y,2.58,3.32),xt=t0(B,1).multiplyScalar(M(B,.24,.55)+.19*vt);xt.r*=1.1,xt.b*=1.94,ye(f,U.x,U.y,U.z,M(B,.9,2.67),ft,M(B,-.72,.72),M(B,.13,.222),xt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}ke(-149.3,37,4.6,2.6,!0),ke(-147.2,42.8,4.2,2.4,!0),ke(-168.46,11.7,6,3.4,!1),ke(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,Z=(B,U,Q)=>new at(-175.35+B*Math.cos(X)+Q*Math.sin(X),Zn+U,7-B*Math.sin(X)+Q*Math.cos(X)),K=(B,U=!1)=>{const Q=B.map(([xt,bt,Gt])=>Z(xt,bt,Gt)),Y=Q.length-1,lt=24,ht=[],st=[],ot=new at,O=new at(0,1,0),tt=(xt,bt,Gt,yt,wt=!1)=>{const qt=new at(1,0,0).cross(bt).normalize(),Wt=bt.clone().cross(qt),gt=ht.length;for(let St=0;St<lt;St++){const zt=2*Math.PI*St/lt,Bt=zt+.24*yt+.09*Math.sin(3*yt);ot.copy(Wt).multiplyScalar(Math.cos(zt)).addScaledVector(qt,Math.sin(zt));const Rt=Math.pow(.5+.5*Math.cos(7*Bt+Math.sin(3*zt)),4),Ht=Math.hypot(2.65*Math.sin(.5*(zt-1.25-.42*Math.sin(yt))),4.3*(yt-Y*.62)),le=.16*(1-Ne.smoothstep(Ht,.05,.59)),ie=.037*Math.sin(3*Bt)+.023*Math.sin(5*Bt+.8),je=U?(1-Ne.smoothstep(yt,.12,.97))*(.14+.105*Math.cos(5*Bt)):0,Ve=U?0:Ne.smoothstep(yt,Y-.95,Y-.1)*(1-Ne.smoothstep(yt,Y+.22,Y+.75))*(.36+.115*Math.sin(4*zt+Q[Y].x)+.08*Math.cos(7*Bt))*Math.max(0,1+Math.min(0,ot.z)*3),Ze=Gt*((wt?1:.935+ie-.128*Rt-le)+je+Ve);if(ht.push(xt.clone().addScaledVector(ot,Ze)),!gt)continue;const Se=gt+St,$e=gt+(St+1)%lt;st.push(Se-lt,Se,$e,Se-lt,$e,$e-lt)}};for(let xt=0;xt<=Y*6;xt++){const bt=xt/6,Gt=Math.min(Y-1,Math.floor(bt)),yt=Q[Gt].clone().lerp(Q[Gt+1],bt-Gt),wt=Q[Gt+1].clone().sub(Q[Gt]).normalize();xt===Y*6?wt.copy(O):Gt>0&&xt%6===0&&wt.add(Q[Gt].clone().sub(Q[Gt-1]).normalize()).normalize();const qt=Ne.lerp(B[Gt][3],B[Gt+1][3],bt-Gt);tt(yt,wt,qt,bt)}const it=Q[Y],rt=B[Y][3],ct=(xt,bt)=>tt(it.clone().addScaledVector(O,xt*rt),O,bt*rt,Y+xt,!0);U?(ct(.45,.835),ct(.86,.49)):(ct(.38,.9),ct(.7,.71),ct(.77,.59),ct(.69,.49));const ft=new mo().setFromPoints(ht);ft.setIndex(st),ft.computeVertexNormals(),y.push(ft);const vt=(xt,bt)=>{const Gt=new mo().setFromPoints(xt),yt=[];for(let wt=1;wt<lt-1;wt++)yt.push(0,bt?wt:wt+1,bt?wt+1:wt);return Gt.setIndex(yt),Gt.computeVertexNormals(),Gt};if(y.push(vt(ht.slice(0,lt),!0)),(U?y:Lt).push(vt(ht.slice(-lt),!1)),!U&&rt>.12){const xt=it.x<-175.35,bt=new at(xt?-.62:.37,xt?.04:.21,1).normalize(),Gt=it.clone().lerp(Q[Y-1],xt?.28:.13),yt=Gt.clone().addScaledVector(bt,1.59*rt),wt=yt.clone().addScaledVector(bt,.13*rt);T(Gt.x,Gt.y,Gt.z,yt.x,yt.y,yt.z,.86*rt,.61*rt),T(yt.x,yt.y,yt.z,wt.x,wt.y,wt.z,.61*rt,.44*rt);const qt=new Fl(.53*rt,14);qt.applyQuaternion(new Gs().setFromUnitVectors(new at(0,0,1),bt));const Wt=yt.clone().addScaledVector(bt,.09*rt);Lt.push(qt.translate(Wt.x,Wt.y,Wt.z))}};K([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),K([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),K([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),K([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),K([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const nt=Yt(122205);for(const[B,U,Q,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=Z(B,U,Q);for(let ht=0;ht<16;ht++){const st=ht*2.4;ye(f,lt.x+Y*.68*Math.cos(st),lt.y+Y*.68,lt.z+Y*.68*Math.sin(st),M(nt,.2,1.4),st,0,M(nt,.07,.14),t0(nt,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}ke(-158.37,62.56,4,2.2,!0),ke(-139,47,5,3,!1),ke(-166.5,79.7,4.2,2.4,!0);const Ce=$t();Ie(-188.4,75.6,9),Ce();for(const[D,L,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]]){const Z=c4(D,L)?$t():void 0;Ie(D,L,X),Z==null||Z()}const Oe=$t();Ie(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),Oe(),ke(-193.2,20.6,5.7,3.6,!1);for(const[D,L,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(D,L,X);const Pt=(D,L,X)=>{for(let K=0;K<34;K++){const nt=K/34,B=.15+nt*1.15,U=new ge(M(a,.1,.14),M(a,.2,.25),M(a,.15,.19));ye(d,D,.04,L,-B,K*2.399+a()*.2,0,X*(1.05-nt*.45)*M(a,.9,1.1),U)}j.push({x:D,z:L,r:.35*X+.2})},Xt=new mo;{const D=[],L=[],X=[],Z=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],K=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const nt of[-1,1]){let B=-1;for(let U=0;U<Z.length;U++){const Q=Z[U],Y=nt<0?U===4||U===8:U===6||U===9;for(const lt of Y?[-1,1]:[0]){const ht=D.length/3;for(const st of[0,.48,1]){const ot=nt*st,O=ot*K[U],tt=Q*(1-Q),it=Q+tt*st*.18+lt*st*st*.014,rt=.39*Q*Q*Q+tt*(.23*st*st+.07*ot*Math.sin(19*Q))+.014*lt*st*st+.007*(1-st)*Q;D.push(O,it,rt),L.push(2.5+.5*ot,Q)}if(B>=0&&lt!==1)for(let st=0;st<2;st++){const ot=B+st,O=ht+st;nt>0?X.push(ot,ot+1,O,O,ot+1,O+1):X.push(ot,O,ot+1,O,O+1,ot+1)}B=ht}}}Xt.setAttribute("position",new A0(D,3)),Xt.setAttribute("uv",new A0(L,2)),Xt.setIndex(X),Xt.computeVertexNormals(),Xt.computeBoundingSphere(),Xt.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const ze=new oo(Xt,t.leaves),Ge=[],me=(D,L,X=1,Z=!1)=>{Z&&Ge.push([D,L]);for(let K=0;K<12;K++){const nt=a()*6.3,B=M(a,.1,.6);if(Z){const U=M(a,-.3,.3),Q=M(a,.5,.75)*X,Y=t0(a,0),lt=K/11,ht=.29*B+.42*lt,st=(.73-.45*lt+.19*U)*X*(D===-178.87?1:.77),ot=Math.sin(ht)*st,O=D+Math.sin(nt)*ot,tt=Math.cos(ht)*st,it=L+Math.cos(nt)*ot;if(T(D,0,L,O,tt,it,.012*X,.005*X),ye(d,D,.01,L,ht+.11,nt,0,st*.75,Y.clone().lerp(new ge(.18,.13,.045),lt).multiplyScalar(.68)),K===7||K===10)continue;Uo.set(ht+.65*lt*lt,nt+1.5*U,U,"YXZ"),J0.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new ge(.37,.43,.23).lerp(new ge(.51,.45,.16),lt);ze.add(K0.compose(Eo.set(O,tt,it),Jo.setFromEuler(Uo),J0),Y.lerp(rt,.81).multiplyScalar(.87+U));continue}T(D,0,L,D+Math.sin(nt)*Math.sin(B)*.5*X,Math.cos(B)*.5*X,L+Math.cos(nt)*Math.sin(B)*.5*X,.012*X,.01*X),ye(d,D+Math.sin(nt)*Math.sin(B)*.5*X,Math.cos(B)*.5*X,L+Math.cos(nt)*Math.sin(B)*.5*X,-B-.2,nt,M(a,-.3,.3),M(a,.5,.75)*X,t0(a,0))}for(let K=0;K<4;K++){const nt=D+M(a,-.25,.25),B=M(a,.85,1.1)*X,U=L+M(a,-.25,.25);T(D,0,L,nt,B,U,.009*X,.005*X),ye(v,nt,B,U,0,a()*6,1.4,.06,new ge(.8,.28,.03))}j.push({x:D,z:L,r:.4})},de=$t();Ie(-169.9,11.6,5.4),de();const a0=$t();Ie(-169.7,28.4,4.3),a0(),me(-178.87,26.5,2.4,!0),me(-178.15,26.19,2.1,!0);const s0=$t();me(-172.2,28.4),s0(),Pt(-178,28.1,.75);const r0=$t();Pt(-183.1,12.5,.9),r0(),Pt(-169.4,12.2,.7);const y0=(D,L)=>.75*Math.max(0,Math.abs(D)-.27)+.625*Math.max(0,L-1.28),Qe=(D,L,X,Z,K,nt,B=0,U=0,Q=!1)=>{const Y=Math.hypot(X-D,Z-L),lt=(X-D)/Y,ht=(Z-L)/Y,st=new Qo(Y-B,K-.08,nt-.1,1,Q?2:1,Q?3:1);if(Q){const O=st.getAttribute("position");for(let tt=0;tt<O.count;tt++){const it=Math.abs(O.getZ(tt));O.getY(tt)===0&&O.setY(tt,.6),it<.3&&O.setZ(tt,Math.sign(O.getZ(tt))*.27),O.getX(tt)<0&&O.setX(tt,-Y/2+y0(O.getZ(tt),O.getY(tt)+(K-.08)/2))}st.computeVertexNormals()}if(U>0){const O=st.getAttribute("position");for(let tt=0;tt<O.count;tt++)O.getX(tt)<0&&O.setX(tt,O.getX(tt)+U)}st.rotateY(-Math.atan2(ht,lt)),st.translate((D+X-B*lt)/2,(K-.08)/2,(L+Z-B*ht)/2),u.push(st);const ot=Math.round(Y*nt*260*_);for(let O=0;O<ot;O++){const tt=M(a,0,Y-B),it=a();let rt=M(a,-.5,.5)*nt,ct=M(a,.05,K);it<.4?ct=K+M(a,-.04,.02):rt=(it<.7?-.5:.5)*nt+M(a,-.03,.03);let ft=tt;Q&&tt<.45&&(ft=.115+tt*(.45-.115)/.45,ct=Math.min(ct,K-.083),rt=Ne.clamp(rt,-.347,.347));const vt=tt<U?es([h.mats,h.cols]):void 0;ye(h,D+lt*ft-ht*rt,ct,L+ht*ft+lt*rt,M(a,-1.5,1.5),a()*6.3,M(a,-1,1),.07*M(a,.8,1.2),t0(a,1)),vt==null||vt()}for(let O=.3;O<Y-B;O+=.6)j.push({x:D+lt*O,z:L+ht*O,r:nt*.5+.05})};for(const[D,L,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Z=D<=.2?$t(!0):void 0,K=D===3.1?4.75-D:0;Qe(...pt(g0,D,1.23),...pt(g0,L,1.23),X,.59,0,K);for(let nt=D+.28;nt<L;nt+=.47){const[B,U]=pt(g0,nt,1.11),Q=nt<D+K?$t(!0):void 0;W(B,X-.1,U,.24,95,0,f,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:v,size:.043}),Q==null||Q()}Z==null||Z()}{const D=Yt(22862540),L=new Qo(2,2,2,27,9,6).toNonIndexed(),X=L.getAttribute("position");for(let vt=0;vt<X.count;vt++){const xt=X.getX(vt),bt=X.getY(vt),Gt=X.getZ(vt),yt=Ne.smoothstep(bt,.35,1),wt=1-Ne.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+wt*(.093*Gt*Gt+.06*yt),Wt=Ne.smoothstep(qt,2.02,3.1),gt=1.29-.15*wt+.044*Math.sin(qt*5+Gt)+.024*Math.cos(13*qt-Gt)-.047*Gt*Gt,St=Ne.lerp(gt,1.46,Wt),zt=bt===-1?-.01:.24+(St-.24)*(.5+.5*bt),Bt=Ne.clamp(.235+.2*qt,.425,.835),Rt=1-Ne.smoothstep(zt-Bt,.03,.35),Ht=1.284+Gt*(.235-.042*yt-.046*wt)+.013*Math.sin(9*qt+bt),le=Ne.lerp(Ht,1.23+.245*Gt,Wt),ie=Ne.lerp(le,.984+.009*Math.sin(13*qt),Rt*Math.max(0,-Gt)),[je,Ve]=pt(g0,qt,ie);X.setXYZ(vt,je,zt,Ve)}L.computeVertexNormals(),u.push(L);const Z=new at,K=new at,nt=new at,B=new at,U=new at,Q=new at,Y=new at,lt=new H0,ht=new at,st=new at,ot=Yt(25402286),O=Yt(22862541),tt=new ks(Z,K,nt);for(let vt=0;vt<X.count;vt+=3){Z.fromBufferAttribute(X,vt),K.fromBufferAttribute(X,vt+1),nt.fromBufferAttribute(X,vt+2),tt.getNormal(B);const xt=-B.x*g0.cx-B.z*g0.cz,bt=-B.x*g0.ax-B.z*g0.az,Gt=Math.max(.08,xt,bt*1.52,B.y*.55),yt=Math.floor(685*Math.sqrt(_)*tt.getArea()*Gt+D());for(let wt=0;wt<yt;wt++){Y.lerpVectors(Z,K,D()).lerp(nt,1-Math.sqrt(D()));const[qt,Wt]=ve(g0,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,ot()*Math.PI);const gt=Ne.smoothstep(Y.y,.58,1.37),St=Ne.smoothstep(qt,2.16,3.1),zt=Ne.smoothstep(qt,.31,2.95)*(.36+.64*gt),Bt=t0(ot,ot()<.26+.55*zt?2:1).multiplyScalar((M(ot,.86,1.51)+.28*gt)*(1+.19*zt));Bt.r*=1+.28*gt+.21*zt,Bt.b*=1-.14*gt-.17*zt;for(const Rt of[-1,1]){U.copy(Q).multiplyScalar(Rt).addScaledVector(B,M(ot,.27,.83)),U.y+=M(ot,-.21,.16)+.25*gt,U.normalize(),ht.crossVectors(U,B).normalize().applyAxisAngle(U,M(ot,-.62,.62)),lt.makeBasis(ht,U,st.crossVectors(ht,U));const Ht=.89*(Wt-.921);lt.scale(st.setScalar(Math.min(Ht,M(ot,.049-.01*St,.09-.025*St)))).setPosition(Y),h.add(lt,Bt.clone().multiplyScalar(M(ot,.79,1.18)))}if(Y.y>1.01&&Wt<1.26&&O()<.031){const Rt=new ge(.35,.48,.91).multiplyScalar(M(O,.81,1.13));for(let Ht=0;Ht<4;Ht++)ye(v,Y.x,Y.y,Y.z,O()*6,Ht*2.4,O()*6,M(O,.024,.043),Rt)}}}const it=new Qo(2,2,2,20,9,5).toNonIndexed(),rt=it.getAttribute("position");for(let vt=0;vt<rt.count;vt++){const xt=rt.getX(vt),bt=rt.getY(vt),Gt=rt.getZ(vt),yt=4.033+.941*xt,wt=Ne.smoothstep(yt,3.1,3.44),qt=Ne.smoothstep(yt,3.77,4.38),Wt=qt*Math.sin(Math.PI*Ne.clamp((yt-3.77)/1.31,0,1)),gt=Gt*Gt*Ne.smoothstep(bt,.48,1),zt=.588+(1.46+wt*(.029+.019*Math.sin(yt*9+Gt)-.043*gt)+Wt*(.21-.109*gt+.016*Math.cos(21*yt))-.588)*(.5+.5*bt),Bt=Ne.smoothstep(zt,.845,1.22),Ht=1.23+(.245+wt*(.009*Math.sin(yt*11+bt)-.046*gt)+Wt*(.02-.08*bt*bt))*Gt+wt*(.042-.018*qt)*(1-Bt),[le,ie]=pt(g0,yt,Ht);rt.setXYZ(vt,le,zt,ie)}it.computeVertexNormals(),u.push(it);const ct=Yt(22862544),ft=Yt(22862555);for(let vt=0;vt<rt.count;vt+=3){tt.setFromAttributeAndIndices(rt,vt,vt+1,vt+2),tt.getNormal(B);const xt=-B.x*g0.cx-B.z*g0.cz,bt=Math.max(0,xt,B.y*.36),Gt=Math.floor(1990*Math.sqrt(_)*tt.getArea()*bt+ct());for(let yt=0;yt<Gt;yt++){Y.lerpVectors(Z,K,ct()).lerp(nt,1-Math.sqrt(ct()));const[wt,qt]=ve(g0,Y.x,Y.z);if(Y.y<.865)continue;const Wt=Ne.smoothstep(wt,3.82,4.49),gt=M(ct,.042,.067)+Wt*M(ct,.009,.032),St=Math.min(gt,.88*(5.02-wt),.88*(qt-.922));if(St<.029)continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,ct()*6.28),U.copy(Q).addScaledVector(B,M(ct,.36,1.12)),U.y+=M(ct,-.17,.56),U.normalize(),ht.crossVectors(U,B).normalize().applyAxisAngle(U,M(ct,-.58,.58)),lt.makeBasis(ht,U,st.crossVectors(ht,U)),lt.scale(st.setScalar(St)).setPosition(Y);const zt=Ne.smoothstep(Y.y,.86,1.45),Bt=Ne.smoothstep(wt+.055*Math.sin(18*Y.y),4.13,4.97),Rt=t0(ct,ct()<.81-.19*Wt?2:0);Rt.r*=1.31+.19*zt-.09*Wt,Rt.b*=.78-.09*zt+.12*Wt,Rt.multiplyScalar((M(ct,.94,1.82)+zt*.42)*(.8+.2*zt)*(1-.35*Bt)),h.add(lt,Rt),xt>.55&&ft()<Wt*(.13+.32*Bt)*zt&&(U.applyAxisAngle(B,M(ft,1.45,3.17)),ht.crossVectors(U,B).normalize(),lt.makeBasis(ht,U,st.crossVectors(ht,U)),lt.scale(st.setScalar(St*M(ft,.72,.98))).setPosition(Y),h.add(lt,Rt.multiplyScalar(M(ft,1.15,1.45))))}}}const I0=D=>.091+.51*Ne.smoothstep(D,2.02,4.04),E0=Yt(31702363),V0=[],_0=new oo(new mo,t.leaves),G0=new oo(_0.geo,t.leaves),Bo=(D,L,X,Z,K)=>{const nt=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),B=Ne.smoothstep(.54*X-.46*nt,.31,.91),U=Z?new ge(.083,.117,.068):new ge(.068,.093,.045);if(L?U.lerp(Z?new ge(.222,.272,.108):new ge(.184,.213,.076),.49+.34*X+.15*nt):(U.lerp(Z?new ge(.135,.147,.071):new ge(.099,.102,.048),B),X<.17&&U.multiplyScalar(.66)),K!==void 0){const Q=Ne.smoothstep(K,.012,.059),Y=(L?.79:.51)+(L?.38:.71)*Q;U.r*=Y*(.88+.12*Q),U.g*=Y,U.b*=Y*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*X+.15*nt)},Io=D=>Ne.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),q0=Yt(317016),M0=Yt(316716),D0=Yt(317018),Ts=new oo(_0.geo,t.leaves),$o=(D,L,X,Z,K=1)=>{const nt=(ht,st,ot,O)=>{T(ht.x,ht.y,ht.z,st.x,st.y,st.z,ot,O,P);const tt=P[P.length-1].getAttribute("uv");for(let it=0;it<tt.count;it++)tt.setX(it,tt.getX(it)+2)},B=new at(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,M(Z,-1.42,1.42)),U=D.clone().addScaledVector(B,K*M(Z,.023,.057)).addScaledVector(L,K*M(Z,.026,.043)),Q=K*M(q0,.48,1.06),Y=D.clone().lerp(U,M(q0,.29,.73)).addScaledVector(L,K*M(q0,-.007,.012));nt(D,Y,.0048*Q,.0037*Q),nt(Y,U,.0037*Q,.0029*Q);const lt=Z()<.5?-1:1;for(const ht of[lt,-lt]){const st=B.clone().applyAxisAngle(L,ht*M(Z,.25,1.2)),ot=U.clone().addScaledVector(st,K*M(Z,.022,.052)).addScaledVector(L,K*M(Z,.001,.014)),O=ht===lt?U:Y.clone().lerp(U,M(q0,0,1));nt(O,ot,.00275*Q,.0011*Q);const tt=st.applyAxisAngle(L,ht*M(Z,-.68,.92)).addScaledVector(L,M(Z,.18,.66)).normalize(),it=new at().crossVectors(tt,L).normalize().applyAxisAngle(tt,M(Z,-.61,.61)),rt=K*M(Z,.032,.064);if(K0.makeBasis(it,tt,it.clone().cross(tt)).scale(J0.set(rt*M(Z,.78,1.19),rt,rt)).setPosition(ot),G0.add(K0,Bo(ot,Z()<.31,Z(),X)),q0()<.74){const ct=O.clone().lerp(ot,M(q0,.14,.74)),ft=tt.clone().applyAxisAngle(L,ht*M(q0,.92,2.46)),vt=ct.clone().addScaledVector(ft,K*M(q0,.004,.016));nt(ct,vt,.00155*Q,84e-5*Q),it.crossVectors(ft,L).normalize().applyAxisAngle(ft,M(q0,-1,1));const xt=K*M(q0,.026,.056);K0.makeBasis(it,ft,it.clone().cross(ft)).scale(J0.set(xt*M(q0,.79,1.35),xt,xt)).setPosition(vt),G0.add(K0,Bo(vt,q0()<.23,q0(),X).multiplyScalar(.83))}}};{const D=_0.geo,L=[0,0,0],X=[-.008,.361,.061],Z=[.009,.696,.013],K=[.023,1,-.174],nt=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],K],B=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],K],U=[],Q=[],Y=[];for(const yt of[nt,B]){const wt=U.length/3;for(const gt of[...yt,X,Z]){const St=gt===L||gt===X||gt===Z||gt===K;U.push(...gt),Q.push(St?2.5:yt===nt?2:3,gt[1])}const qt=wt+yt.length;for(const[gt,St,zt]of[[qt,wt,wt+3],[qt,wt+3,wt+7],[qt,wt+7,qt+1],[qt+1,wt+7,wt+10]])yt===nt?V0.push(gt,zt,St):V0.push(gt,St,zt);const Wt=(gt,St,zt)=>{yt===nt?Y.push(gt,zt,St):Y.push(gt,St,zt)};for(let gt=wt;gt<qt-1;gt++){const St=yt[gt-wt][1]<.5;Wt(St?qt:qt+1,gt,gt+1),St&&yt[gt-wt+1][1]>=.5&&Wt(qt,gt+1,qt+1)}}D.setAttribute("position",new A0(U,3)),D.setAttribute("uv",new A0(Q,2)),D.setIndex(Y),D.computeVertexNormals();const lt=$t();Qe(...pt(qe,-.3,-1.6),...pt(qe,-3.7,-1.6),.74,.68),lt();const[ht,st]=pt(qe,-.44,-1.79);j.push({x:ht,z:st,r:.31});const ot=h.mats.length;Qe(...pt(qe,-.3,1.6),...pt(qe,-3.7,1.6),1.1,.68),(Rl=u.pop())==null||Rl.dispose();const O=new Qo(2,2,2,32,7,8).toNonIndexed(),tt=O.getAttribute("position");for(let yt=0;yt<tt.count;yt++){const wt=tt.getX(yt),qt=tt.getY(yt),Wt=tt.getZ(yt),gt=.5+.5*qt,St=Ne.smoothstep(wt,.76,1),Bt=(.292+.08*Ne.smoothstep(gt,.03,.21)+.021*Math.sin(31*wt+7*Wt-6*qt)*Math.cos(15*qt+9*Wt))*(1-.19*gt**7),Rt=(.375-.156*Ne.smoothstep(gt,.07,.27))*(1-wt)/2+1.8*(1+wt)+St*Bt*Math.sqrt(Math.max(0,1-Wt*Wt)),Ht=1.84-.047*Rt-.074*Wt*Wt+.042*Math.sin(5*Rt+Wt)-.038*St,le=.572+.043*Math.cos(6*Rt+2*Wt)+.066*St+.02*Math.sin(17*Rt+3*Wt),ie=Ne.lerp(le,Ht,gt),[je,Ve]=pt(qe,-Rt,1.775+I0(Rt)-Wt*Bt+.008*Math.sin(11*Rt+qt));tt.setXYZ(yt,je,ie,Ve)}O.computeVertexNormals(),u.push(O);const it=new ks,rt=new at,ct=new at,ft=new at,vt=new at,xt=new at(0,1,0),bt=Yt(3170024);let Gt=ot;for(let yt=0;yt<tt.count;yt+=3){if(it.a.fromBufferAttribute(tt,yt),it.b.fromBufferAttribute(tt,yt+1),it.c.fromBufferAttribute(tt,yt+2),it.getNormal(rt),rt.y<-.6)continue;const wt=-(rt.x*qe.cx+rt.z*qe.cz),qt=-(rt.x*qe.ax+rt.z*qe.az),Wt=Math.max(.28,wt,qt,rt.y*.73),gt=Math.floor(1080*Math.sqrt(_)*Wt*it.getArea()+E0());for(let St=0;St<gt;St++){if(ct.lerpVectors(it.a,it.b,E0()).lerp(it.c,1-Math.sqrt(E0())),ct.y<.542)continue;const[zt,Bt]=ve(qe,ct.x,ct.z),Rt=Bt-I0(-zt);if(zt>-.32)continue;const Ht=Math.sin(12*zt+7*Rt-9*ct.y)*Math.cos(14*ct.y+7*zt)+.46*Math.sin(25*zt+18*Rt+13*ct.y),le=E0()<.145+.095*Ht;vt.copy(Math.abs(rt.y)>.95?new at(1,0,0):xt).cross(rt).normalize().applyAxisAngle(rt,Ht*2.1+M(E0,-1.46,1.46)),ft.copy(vt).addScaledVector(rt,M(E0,.45,1.35)),ft.y+=le?.68:M(E0,-.89,.07),ft.normalize(),vt.crossVectors(ft,rt).normalize().applyAxisAngle(ft,M(E0,-.58,.58));const ie=Math.min(.14,Rt-1.26,2.32-Rt),je=Io(ct),Ve=Math.min((le?M(E0,.023,.061):M(E0,.038,.1))*(1-.48*je),Math.max(0,ie)/1.1,(ct.y-.508)/1.1),Ze=new H0().makeBasis(vt,ft,vt.clone().cross(ft)).scale(new at(Ve*M(E0,.71,1.32),Ve,Ve*M(E0,.59,1.36))).setPosition(ct),Se=Bo(ct,le,E0(),!1,Ve*ft.dot(rt)),$e=Ne.smoothstep(Rt,1.66,2.04)*(1-Math.max(0,rt.y));if(Se.multiplyScalar((.86+.27*Ht+.19*(ct.y-1))*(1-.33*$e)*(1-.42*je)),wt>.52&&ct.y>.65&&ct.y<1.58&&D0()<.48+.38*je){const n0=ft.clone().projectOnPlane(rt).normalize(),p0=Math.min(.068,ie*.85);for(let l0=0;l0<2;l0++){n0.applyAxisAngle(rt,M(D0,1.76,3.52));const u0=n0.clone().addScaledVector(rt,M(D0,.14,.42)).normalize(),w0=u0.clone().cross(rt).normalize().applyAxisAngle(u0,M(D0,-.66,.66)),W0=p0*M(D0,.54,1);K0.makeBasis(w0,u0,w0.clone().cross(u0)).scale(J0.set(W0*M(D0,.56,.97),W0,W0*.65)).setPosition(ct),Ts.add(K0,Bo(ct,!1,D0(),!1).multiplyScalar(M(D0,.31,.73)))}}Gt<h.mats.length?(G0.add(Ze,Se),h.mats[Gt]=Ze.scale(J0.set(.54,.46,.54)).setPosition(ct.clone().addScaledVector(rt,-.013)),h.cols[Gt++]=Se.multiplyScalar(.36)):_0.add(Ze,Se),(wt>.66||qt>.66)&&ct.y>.71&&ct.y<1.48&&zt<-.54&&Rt>1.34&&Rt<2.15&&bt()<.027+.16*je&&$o(ct,rt,!1,bt,Math.min(1,(Rt-1.26)/.2,(2.32-Rt)/.2))}}}const Sn=$t(!0);Qe(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-l2),Sn();const f1=$t();Qe(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),f1();const yd=$t();Qe(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),yd();const Md=(D,L,X)=>{const{point:Z,rise:K,dx:nt,dz:B}=Hs[D],{inset:U,depth:Q=.7,height:Y=.9}=zr,lt=X-L,ht=2.31*D,st=ft=>{const vt=ft+ht;return Y+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+ht)+.024*Math.sin(15.1*vt)+(D>=4?.047:0)},ot=(ft,vt)=>Q*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*ft+ht)+.021*Math.cos(12*ft+3*vt))-.072*vt**6,O=new Qo(lt,1,1,Math.ceil(lt/.14),5,4),tt=O.getAttribute("position");for(let ft=0;ft<tt.count;ft++){const vt=tt.getX(ft)+lt/2+L,xt=tt.getY(ft)+.5,bt=tt.getZ(ft)*2,Gt=bt>0?ot(vt,xt):Q*.41-.039*xt**5;tt.setY(ft,xt*(st(vt)-.044-.072*bt**4)),tt.setZ(ft,bt*Gt)}O.computeVertexNormals(),O.rotateY(-Math.atan2(B,nt));const[it,rt]=Z((L+X)/2,U);u.push(O.translate(it,K,rt));const ct=Yt(2206e3+D);for(let ft=0;ft<lt*650*_;ft++){const vt=M(ct,L,X),xt=ct(),bt=xt<.32,Gt=bt?1:M(ct,.14,.98),yt=bt?M(ct,-1,1):xt<.86?1:-1,wt=yt*(yt>0?ot(vt,Gt):Q*.41-.039*Gt**5),[qt,Wt]=Z(vt,U-wt-M(ct,-.012,.049)),gt=Gt*(st(vt)-.072*yt**4)+M(ct,-.032,.021),St=.5+.3*Math.sin(3.8*vt+ht)+.2*Math.sin(10.9*vt+ht),zt=t0(ct,ct()<.13+.52*St?2:1);zt.r*=1.23+.32*St,zt.g*=.68+.21*St,zt.multiplyScalar((.54+.68*Gt)*(.68+.69*St)),ye(h,qt,K+gt,Wt,ct()*6,ft*2.4,ct()*6,M(ct,.064,.11),zt)}};for(const[D,L]of[[sp,Vh],[zr,Hs]]){const X=L===Hs,Z=Yt(X?22062204:22052204),{inset:K,depth:nt=.7,height:B=.9}=D;for(const U of D.edges){const{solid:Q,len:Y,dx:lt,dz:ht,rise:st,point:ot}=L[U];for(const[O,tt]of Q){const it=O+(X&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=tt-(X?U===2?.48:U===8?.84:-.08:tt<Y||U===1?.12:U===6?.15:-.08);if(X){Md(U,it,rt);continue}const[ct,ft]=ot((it+rt)/2,K),vt=new Qo(rt-it,B-.075,nt-.12);vt.rotateY(-Math.atan2(ht,lt)),u.push(vt.translate(ct,st+(B-.075)/2,ft));for(let xt=0;xt<(rt-it)*650*_;xt++){const bt=M(Z,it,rt),Gt=Z(),yt=B+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),wt=Gt<.38?yt+M(Z,-.036,.02):M(Z,.09,yt),qt=Gt<.38?M(Z,-.5,.5):Gt<.82?-.46:.46,[Wt,gt]=ot(bt,K+nt*qt+M(Z,-.025,.025)),St=t0(Z,Z()<.22?2:1).multiplyScalar(.64+.52*wt);ye(h,Wt,st+wt,gt,Z()*6,xt*2.4,Z()*6,M(Z,.052,.092),St)}}}}{const D=(wt,qt,Wt)=>{const[gt,St]=pt(qe,wt,qt);return new at(gt,Wt,St)},L=(wt,qt,Wt)=>{const gt=new Ws(wt),St=Math.max(48,3*Wt),zt=[{p:wt[0],radius:qt[0]}];for(let Se=1;Se<wt.length;Se++){const $e=Math.max(1,Math.ceil(wt[Se].distanceTo(wt[Se-1])/.076));for(let n0=1;n0<=$e;n0++)zt.push({p:gt.getPoint((Se-1+n0/$e)/(wt.length-1)),radius:Ne.lerp(qt[Se-1],qt[Se],n0/$e)})}const Bt=zt.length-1,Rt=[],Ht=[],le=[],ie=(qt[0]+qt[qt.length-1])*.5;for(let Se=0;Se<=Bt;Se++){const{p:$e,radius:n0}=zt[Se],p0=Se===0||Se===Bt?0:Math.max(0,Math.min(.008,.22*($e.y-zt[Se-1].p.y),.22*(zt[Se+1].p.y-$e.y)));for(let l0=0;l0<St;l0++){const u0=l0*2*Math.PI/St,w0=$e.y+p0*Math.sin(3*u0+Se*.5),W0=.047*Math.sin(5*u0+w0*1.1)+.034*Math.cos(9*u0-w0*1.2),X0=Math.max(0,Math.sin(16*w0+2*u0))**3,io=12*u0+1.24*Math.sin(4*u0+w0*1.61)+.63*Math.cos(7*u0-w0*2.4),Ko=Ne.smoothstep(Math.cos(io),-.22,.95),sa=Math.sin(6*u0+31*w0+1.25*Math.sin(9*u0-w0*4.3)),hr=Math.min(.011,.082*n0)*Ko*(.8+.2*Math.sin(5*u0+3*w0)),dr=n0*(1+W0+.064*X0-.018)-hr-.0035*Math.max(0,sa)**4;if(le.push(-2+ie*Math.cos(u0),ie*Math.sin(u0)),Rt.push($e.x+dr*Math.cos(u0),w0,$e.z+dr*Math.sin(u0)),Se===Bt)continue;const na=Se*St+l0,sn=Se*St+(l0+1)%St;Ht.push(na,na+St,sn,sn,na+St,sn+St)}}const je=Bt*St,Ve=je+St;Rt.push(...wt[0].toArray(),...wt[wt.length-1].toArray());for(let Se=0;Se<St;Se++){const $e=(Se+1)%St;Ht.push(Ve,Se,$e,Ve+1,je+$e,je+Se)}const Ze=new mo;Ze.setAttribute("position",new A0(Rt,3)),le.push(-2,0,-2,0),Ze.setAttribute("uv",new A0(le,2)),Ze.setIndex(Ht),Ze.computeVertexNormals(),y.push(Ze)},X=D(-6.022,1.554,2.236),Z=D(-5.93,1.078,2.84),K=D(-5.75,.55,3.5),nt=D(-5.88,.046,4.39),B=D(-5.49,1.26,3.946);L([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),X,Z,K],[.202,.177,.161,.146,.142,.123,.109],20),L([Z,D(-5.993,.71,3.491),nt],[.086,.072,.054],12),L([X,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),Y=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),ht=D(-7.82,1.97,1.56),st=D(-7.88,2.49,2.997);L([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,D(-7.72,2.02,2.72),Y],[.088,.074,.053],12),L([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([D(-7.59,1.75,.17),D(-7.77,1.84,.73),ht,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),L([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,D(-7.749,2.224,2.215),st],[.097,.085,.057],12);const ot=[],O=[],tt=[],it=[.016,.031,.038,.03,.014,5e-4],rt=it.length-1,ct=(rt+1)*3;for(let wt=0;wt<=rt;wt++){const qt=wt/rt,Wt=qt*1.06,gt=it[wt],St=Math.sin(Wt)/1.06,zt=(1-Math.cos(Wt))/1.06,Bt=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const ie of[-1,0,1]){const je=gt*((.84-.61*qt)*Math.abs(ie)+ie*Bt),Ve=gt*(1-.22*Math.max(0,ie*Bt)+.085*ie*Math.sin(9.5*qt));ot.push(ie*Ve,St+je*Math.sin(Wt),zt-je*Math.cos(Wt)),O.push(2.5+ie*.5,qt)}if(wt===rt)continue;const Rt=wt*3,Ht=Rt+2,le=ct+wt;tt.push(Rt,Rt+1,Rt+4,Rt,Rt+4,Rt+3,le,Ht,Ht+3,le,Ht+3,le+1)}for(let wt=0;wt<=rt;wt++){const qt=wt*9+3;ot.push(ot[qt],ot[qt+1],ot[qt+2]),O.push(2.5,wt/rt)}const ft=new mo;ft.setAttribute("position",new A0(ot,3)),ft.setAttribute("uv",new A0(O,2)),ft.setIndex(tt),ft.computeVertexNormals();const vt=new oo(ft,t.fronds),xt=Yt(31702974),bt=Yt(31690317),Gt=Math.max(.8,_),yt=(wt,qt,Wt,gt)=>{const St=xt()*6.28;Wt=Math.ceil(Wt*(1.22+.26*Gt));for(let zt=0;zt<Wt;zt++){const Bt=zt/(Wt-1),Rt=Ne.smoothstep(Bt,.45,.83),Ht=St+zt*2.39996+M(xt,-.095,.095),le=M(xt,-.19,.19)+.079+1.96*Bt+.63*Rt,ie=.18+.82*Ne.smoothstep(Bt,.06,.54)-.43*Rt,je=Math.min(1,gt*1.18)*M(xt,.74,1.16),Ve=Ne.smoothstep(Bt+M(bt,-.119,.119),.3,.96),Se=Bt>.94&&xt()<.17?new ge(.092,.061,.034):new ge(.14,.205,.053).lerp(new ge(.03,.045,.026),Ve);Se.multiplyScalar(M(xt,.57,1.55)*(1-.28*Bt));const $e=.022*je;Eo.lerpVectors(wt,qt,.18*Bt*Bt*je/wt.distanceTo(qt)),Eo.x+=Math.sin(Ht)*$e,Eo.z+=Math.cos(Ht)*$e;let n0=gt*M(xt,.83,1.12)*(1-.25*(1-Bt)**5+.28*Rt);if(Uo.set(le,Ht,M(xt,-.28,.28),"YXZ"),Jo.setFromEuler(Uo),wt!==ht&&Eo.y-n0<2.09&&Rt>.35){const p0=new at;for(let l0=0;l0<=rt;l0++){p0.fromArray(ot,l0*9+3).multiply(J0.set(je,n0,n0*ie)).applyQuaternion(Jo).add(Eo);const[u0,w0]=ve(qe,p0.x,p0.z);if(u0>-6.64-.75*Math.max(0,w0-2.4)||u0<-8.58||w0<2.05||w0>3.23){n0=Eo.y-2.09;break}}}K0.compose(Eo,Jo,J0.set(je,n0,n0*ie)),vt.add(K0,Se)}};yt(K,Z,159,1.16),yt(nt,D(-5.993,.71,3.491),154,1.19),yt(B,D(-5.638,1.463,3.268),131,1.06),yt(Q,D(-7.53,2.35,2.49),165,1.17),yt(Y,D(-7.72,2.02,2.72),148,1.19),yt(lt,D(-7.86,1.53,2.13),146,1.079),yt(st,D(-7.749,2.224,2.215),104,.846),yt(ht,D(-7.77,1.84,.73),30,.46),s.add(vt.build("north-garden-yucca"))}const rr=[];let Nc=0;{const D=20*Math.PI/180,L=Math.cos(D),X=Math.sin(D),Z=vs.find(nt=>nt.id==="pool-link"),K=Math.round(9e3*_);for(let nt=0;nt<K;nt++){const B=M(a,x0.x0+.9,x0.x1-.3),U=M(a,x0.z0+.9,x0.z1-1);if(cc(B,U))continue;const Q=new ge(M(a,.05,.1),M(a,.12,.2),M(a,.025,.045)),Y=M(a,-.35,.35),lt=a()*6.3,ht=M(a,-.3,.3),st=M(a,.06,.11);if(of(B,U))continue;const ot=B+169.65,O=U-18.1;if(Math.abs(L*ot-X*O)<.59+.06&&Math.abs(X*ot+L*O)<.42+.06)continue;const tt=Ne.smoothstep(Math.hypot(B+169,U-20),1.6,3.4),[it,rt]=ve(qe,B,U),ct=Ne.smoothstep(Math.max(it+6.4,-it-10.7,rt-15.9,1.7-rt),0,1.7),ft=st*Math.min(.36+.64*tt,.13+.87*ct);Nc++,!(Mn(Z,B,U).d<Z.hw+.36+.7*ft)&&(rr.push(Nc),ye(i,B,0,U,Y,lt,ht,ft,Q))}}for(const D of $l.trees.slice(1)){const[L,X]=D.point;T(L,0,X,L,D.trunk+.54,X,.065,.04),W(L,D.trunk+D.crownHeight/2,X,D.crown/2,960,1,f,.076),j.push({x:L,z:X,r:.15})}for(const D of Cn.cypresses)Te(D.at[0],D.at[1],D.height);for(const D of Ma.planters){const L=D.id===Cn.lamp.bed?$t(!0):void 0,X=(D.o[0]+D.o[1])/2;Qe(...pt(vo,D.s[0],X),...pt(vo,D.s[1],X),D.planting.height,.34);for(let Z=D.s[0]+.2;Z<D.s[1];Z+=.37){const[K,nt]=pt(vo,Z,X),B=D.id==="elena-south-east-bed-mouth"&&Z<1.8,U=M(Ot,1.14,1.38);W(K,B?U-.075:U,nt,B?.159:.245,126,0,f,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:v,size:.044})}L==null||L()}{const D=Yt(23302358),L=Yt(23302367),X=new Qo(2,2,2,32,10,4).toNonIndexed(),Z=X.getAttribute("position");for(let yt=0;yt<Z.count;yt++){const wt=Z.getX(yt),qt=Z.getY(yt),Wt=Z.getZ(yt),gt=1-Ne.smoothstep(wt,-1,-.72),St=Ne.smoothstep(qt,.38,1),zt=3.51+1.64*wt+gt*.07*Wt*Wt-.035*(1-gt)*St,Rt=.097+(1.28-.94*gt+.042*Math.cos(6*zt+Wt)+.026*Math.sin(15*zt)-.042*Wt*Wt-.097)*(.5+.5*qt),Ht=Ne.smoothstep(Rt,.16,.39),le=.012*Math.sin(11*zt+5*qt),ie=-1.125+.072*Wt+Ht*(.041-.014*St+le+Wt*(.047-.021*St-.021*gt)),[je,Ve]=pt(vo,zt,ie);Z.setXYZ(yt,je,Rt,Ve)}X.computeVertexNormals(),u.push(X);const K=new ks,nt=new at,B=new at;for(let yt=0;yt<Z.count;yt+=3){K.setFromAttributeAndIndices(Z,yt,yt+1,yt+2),K.getNormal(nt);const wt=nt.x*vo.cx+nt.z*vo.cz,qt=Math.max(wt,Math.abs(nt.x*vo.ax+nt.z*vo.az),nt.y,0),Wt=Math.floor(K.getArea()*qt*2130*Math.sqrt(_)+D());for(let gt=0;gt<Wt;gt++){B.lerpVectors(K.a,K.b,D()).lerp(K.c,1-Math.sqrt(D()));const[,St]=ve(vo,B.x,B.z),zt=Math.min(M(D,.052,.085),.87*(St+1.222),.87*(B.y-.153));if(zt<.036)continue;const Bt=t0(D,D()<.24?2:0).multiplyScalar(M(D,.86,1.53)+.32*B.y);if(ye(h,B.x,B.y,B.z,M(D,.34,2.57),D()*6.28,D()*6.28,zt,Bt),B.y>1.13&&wt>.2&&L()<.012)for(let Rt=0;Rt<4;Rt++)ye(v,B.x,B.y,B.z,L()*6,Rt*2.4,L()*6,.036,new ge(.87,.081,.018))}}const U=Yt(23302196),Q=Cn.lamp,Y=d.geo.getAttribute("position");for(const[yt,wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Wt=0;Wt<46;Wt++){const[gt,St]=pt(vo,yt+M(U,-.036,.036),wt+M(U,-.018,.018)),zt=M(U,.54,1.18)*qt;Uo.set(-M(U,.16,1.08),2.4*Wt,M(U,-.3,.3),"YXZ"),K0.compose(Eo.set(gt,.104,St),Jo.setFromEuler(Uo),J0.setScalar(zt));let Bt=!0;for(let Rt=0;Rt<Y.count;Rt++){B.fromBufferAttribute(Y,Rt).applyMatrix4(K0);const[Ht,le]=ve(vo,B.x,B.z),ie=.094*zt*Math.abs(Y.getY(Rt));if(le-ie<-1.239||le+ie>-.856||Math.hypot(Ht-Q.s,le-Q.o)<.096+ie||B.y-ie<.168&&(Ht-ie<.982||le-ie<-1.218||le+ie>-1.032)){Bt=!1;break}}Bt&&d.add(K0,t0(U,2).multiplyScalar(M(U,.71,1.85)))}const lt=Yt(2265067);for(let yt=0;yt<24;yt++){const[wt,qt]=pt(vo,1.143+M(lt,-.012,.012),-1.541+M(lt,-.012,.012)),Wt=M(lt,.19,1.03);ye(d,wt,-.001,qt,-Wt,.55+M(lt,-.23,.305),M(lt,-.09,.09),M(lt,.073,.114)+.033*Wt,t0(lt,2).multiplyScalar(M(lt,.82,1.68)))}const ht=(yt,wt,qt)=>{const[Wt,gt]=pt(vo,yt,wt);return new at(Wt,qt,gt)},st=Yt(22872330),ot=new at,O=(yt,wt,qt,Wt)=>T(yt.x,yt.y,yt.z,wt.x,wt.y,wt.z,qt,Wt),tt=[1.848,-1.073,1.288];let it=ht(1.88,-1.146,.096);for(const[yt,wt,qt,Wt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...tt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const gt=ht(yt,wt,qt);O(it,gt,.015,.011),it=gt;for(let St=0;St<4;St++){const zt=yt-Wt*(1-.45*St),Bt=St===0?-.963:M(st,-1.09,-.976),Rt=ht(zt,Bt,qt+M(st,-.075,.156));O(gt,Rt,.007,.003);for(let Ht=0;Ht<Math.round(48*_);Ht++)ot.lerpVectors(gt,Rt,st()),ye(f,ot.x,ot.y,ot.z,st()*3,2.4*Ht,st()*6,M(st,.038,.081),t0(st).multiplyScalar(M(st,.92,1.64)));if(St===0&&(qt<.4||qt>1.2))for(let Ht=0;Ht<9;Ht++)ot.lerpVectors(gt,Rt,M(st,.7,1)),ye(v,ot.x,ot.y,ot.z,2.4*Ht,st()*6,st()*6,M(st,.023,.043),new ge(.92,M(st,.035,.14),.012))}}const rt=Yt(22872358),ct=(yt,wt,qt,Wt=1)=>{const gt=new at,St=new at,zt=new at,Bt=new at,Rt=new at,Ht=new H0;let le=rt()*Math.PI;for(const[ie,je,Ve]of wt){const Ze=ht(ie,je,Ve);O(yt,Ze,qt,.76*qt),qt*=.76,gt.subVectors(Ze,yt).normalize();const Se=.011/(_*yt.distanceTo(Ze));for(let $e=Se*rt();$e<1;$e+=Se*M(rt,.49,1.69)){ot.lerpVectors(yt,Ze,$e),le+=M(rt,.88,2.18),St.set(0,1,0),Math.abs(gt.y)>.93&&St.set(1,0,0),St.cross(gt).normalize().applyAxisAngle(gt,le);const n0=Wt*M(rt,.039,.067)*(.83+Math.min(.25,55*qt));for(const p0 of[-1,1]){zt.copy(St).multiplyScalar(p0).applyAxisAngle(gt,M(rt,-.35,.35)),zt.addScaledVector(gt,M(rt,.16,.85)),zt.y+=M(rt,-.24,.42),zt.normalize(),Bt.crossVectors(zt,gt).normalize().applyAxisAngle(zt,M(rt,-.89,.89)),Ht.makeBasis(Bt,zt,Rt.crossVectors(Bt,zt)),Ht.scale(Rt.setScalar(n0*M(rt,.72,1.07))).setPosition(ot);const l0=t0(rt,rt()<.3?2:0).multiplyScalar(M(rt,.79,1.53));f.add(Ht,l0)}}yt=Ze}return yt},ft=ct(ht(...tt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=ct(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=ct(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ct(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ct(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=ct(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Gt=ct(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ct(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ct(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ct(Gt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ct(Gt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ct(Gt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ct(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ct(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of xc){const[L,X,Z,K]=D;for(let nt=0;nt<3800*_;nt++){const B=a(),U=a(),Q=tt=>(1-U)*(L[tt]+(X[tt]-L[tt])*B)+U*(K[tt]+(Z[tt]-K[tt])*B),Y=Q(0),lt=Q(1),ht=M(a,-.38,.38),st=a()*6.28,ot=M(a,.035,.076),O=t0(a,2);Math.hypot(Y+154.68,lt-61.42)<.445||ye(i,Y,.098,lt,ht,st,0,ot,O)}}{const D=Yt(23422539);for(let L=0;L<3;L++){const X=L*2.4;for(let Z=0;Z<5;Z++){const K=X+M(D,-.35,.39),nt=.094+.016*Z+M(D,-.007,.007),B=new zs(1,0);B.scale(M(D,.013,.027),M(D,.007,.014),M(D,.021,.043)),B.rotateY(K+M(D,-.82,.82)),B.translate(De+nt*Math.sin(K),.095,Xe+nt*Math.cos(K)),b.push(B)}}for(let L=0;L<37;L++){const X=D()*Math.PI*2,Z=M(D,.137,.257),K=De+Z*Math.sin(X),nt=Xe+Z*Math.cos(X),B=D()<.39,U=Math.floor(M(D,3,8));for(let Q=0;Q<U;Q++){const Y=B?new ge(.29,.19,.058):t0(D,2),lt=M(D,.022,.047);Uo.set(M(D,.43,1.26),X+Q*2.4,M(D,-.21,.21),"YXZ"),Eo.set(K+M(D,-.009,.009),.097,nt+M(D,-.009,.009)),J0.set(lt*M(D,1.55,2.65),lt,lt),i.add(K0.compose(Eo,Jo.setFromEuler(Uo),J0),Y.multiplyScalar(M(D,.61,1.32)))}}}for(const D of[-1,1]){const[L,X]=pt(to,-1.55,D*1.34);for(let nt=0;nt<24;nt++)ye(m,L,b0+.08,X,-M(Ot,.14,.83),nt*2.4,0,M(Ot,.65,1.42),t0(Ot,0));const[Z,K]=pt(to,cs-1.65,D*.83);w.obox(Z,K,1,0,.013,.013,2.82,3.46),W(Z,2.78,K,.36,325,1,f,.075);for(let nt=0;nt<6;nt++){const B=nt*2.39;for(let U=0;U<11;U++)ye(f,Z+Math.cos(B)*.22,2.73-U*.05,K+Math.sin(B)*.22,2.1,B+U,0,.135,t0(Ot,0))}}Ie(-122.57,81.95,7.1),ke(-138.07,82.45,4.3,2.2,!0),ke(-142.07,86.45,5.7,3.4,!1),ke(-139.07,98.45,5.5,2.6,!1);for(const[D,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])me(D,L,2.6);Qe(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const L=D/32,X=-138.39+L*3.68,Z=90.36+L*8.22;W(X,M(Ot,1.27,1.48),Z,M(Ot,.21,.32),90,1,f,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:v,size:.057})}Qe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,f,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:v,size:.055});const kd=$t();Qe(-135.95,83.3,-125,82.1,1.15,.65),Qe(-124.9,82.1,-118.3,83.5,1.14,.69),kd(),Qe(-118.2,86.22,-117.1,93.57,1.04,.85);const zd=$t();Qe(-118.6,94.7,-127.7,100.67,.87,.62,.74),zd();for(const[D,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])me(D,L,2.38);const Sd=$t();ke(-112.4,84.9,5.7,3.3,!1),Ie(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),Sd();const ys=Yt(23612202);for(const D of[-1,1]){const L=(B,U,Q)=>{const[Y,lt]=pt(Me,zo.a0+B,D*U);return[Y,He+Q,lt]},X=L(.58,1.18,0),Z=L(.26,1.09,1.19),K=L(.205,.99,2.28);T(...X,...Z,.031,.019),T(...Z,...K,.019,.013);const nt=D>0?6:3;for(let B=0;B<nt;B++){const U=.24+.77*B/(nt-1),Q=D>0&&(B===2||B===4||B===5),Y=L(.095,U+.08,2.47+ys()*.055),lt=L(-.21,U,Q?2.74+ys()*.26:2.45+ys()*.12);T(...K,...Y,.01,.007),T(...Y,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-He-.16);T(...lt,...ht,.004,.002);for(const[st,ot]of[[Y,lt],[lt,ht]])for(let O=0;O<29*_;O++){const tt=ys(),it=st[0]+tt*(ot[0]-st[0]),rt=st[1]+tt*(ot[1]-st[1]),ct=st[2]+tt*(ot[2]-st[2]);ye(f,it,rt,ct,ys()*3,O*2.4,ys()*6,M(ys,.064,.125),t0(ys,1).multiplyScalar(M(ys,.78,1.68))),Q&&O%4===0&&ye(g,it,rt,ct,ys()*6,ys()*6,ys()*6,.078,Wo(ys))}}}const Jn=Yt(2361),p1=(D,L,X=.065)=>{const[Z,K]=pt(Me,zo.a1-X,D);return[Z,He+L,K]},Al=p1(-.74,.65),Il=p1(-.49,1.06);T(...p1(-1.09,0,.2),...Al,.026,.018),T(...Al,...Il,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=p1(D*.78-.13,M(Jn,1.43,1.89)),X=p1(D,M(Jn,1.94,2.24),.1);T(...Il,...L,.008,.005),T(...L,...X,.005,.002);for(let Z=0;Z<42*_;Z++){const K=Jn(),nt=L[0]+K*(X[0]-L[0]),B=L[1]+K*(X[1]-L[1]),U=L[2]+K*(X[2]-L[2]);ye(f,nt,B,U,Jn()*3,Z*2.4,Jn()*6,M(Jn,.055,.098),t0(Jn,1))}}const Pa=(D,L,X,Z,K,nt,B)=>{const U=L<0||D<0,Q=U?.138:.385,Y=Yt(B),lt=new zs(1,3),ht=lt.getAttribute("position"),st=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),ot=Q+K*.42;for(let it=0;it<ht.count;it++){const rt=ht.getX(it),ct=ht.getY(it),ft=ht.getZ(it),vt=Math.sin(8*rt+4*ct+12*ft+B),xt=L+Z*st(ft),[bt,Gt]=pt(ae,-D+X*st(rt)+.0101*xt,xt);ht.setXYZ(it,bt,ot+K*st(ct)*(.58+.045*vt),Gt)}lt.computeVertexNormals(),u.push(lt);const O=new at,tt=new at;for(let it=0;it<nt*_;it++){const rt=3*Math.floor(Y()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(tt.fromBufferAttribute(ht,rt+1),Y()),O.lerp(tt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(Y())),O.y<(U?.198:Q+.004))continue;const ct=Ne.smoothstep(O.y,ot,Q+K),ft=t0(Y,1).multiplyScalar(M(Y,.65,1.28)+.46*ct);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*ct,ye(h,O.x,O.y,O.z,M(Y,.25,1.82),it*2.4,Y()*6.28,M(Y,.036,U?.063:.074),ft)}};Pa(1.128,-1.347,.162,.382,.235,2950,28001),Pa(1.38,-1.128,.205,.161,.224,1820,28002),Pa(1.17,1.27,.16,.22,.13,400,29671),Pa(1.46,1.55,.21,.18,.16,460,29672),Pa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[L,X,Z,K]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Pa(-1.15,L,Z,X,K,610,21970+D);const on=Yt(2197),Qn=Yt(2799),ta=[],ea=(D,L,X)=>{const[Z,K]=pt(ae,D+.0101*L,L);return new at(Z,X,K)},cr=(D,L,X)=>{T(D.x,D.y,D.z,L.x,L.y,L.z,X?.005:.009,.002,X?y:ta);const Z=new at,K=Math.round((X?16:24)*_);for(let nt=0;nt<K;nt++){Z.lerpVectors(D,L,.09+.91*(nt+1)/K);const B=X?M(Qn,.22,1.44):M(Qn,1.32,2.68),U=X?M(Qn,.031,.068):M(Qn,.075,.148),Q=t0(Qn,1).multiplyScalar(M(Qn,.54,1.26));X?Q.multiply(new ge(1.74,1.11,1.44)):Q.multiply(new ge(1.48,1.23,1.06)),ye(X?h:f,Z.x,Z.y,Z.z,B,2.4*nt,Qn()*6.28,U,Q)}};for(let D=0;D<28;D++){const L=-1.53+D*.112,X=ea(1.15,L,.115),Z=ea(M(on,1.1,1.19),L,M(on,.19,.28));T(X.x,X.y,X.z,Z.x,Z.y,Z.z,.014,.009);for(let K=0;K<6;K++){const nt=ea(M(on,1.01,1.3),L+M(on,-.096,.096),M(on,.34,.43)+.027*Math.cos(D*.45));cr(Z,nt,!0)}}const Aa=D=>Nt(D.map(([L,X,Z,K])=>{const nt=ea(L,X,Z),[B,U]=ve(Me,nt.x,nt.z);return[B,U,Z,K]}),ta),Pd=[Aa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Aa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Aa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Aa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Aa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Aa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const u1=Yt(21972799);for(const[D,L]of Pd.entries()){const X=D===0?11:31;for(let Z=0;Z<X;Z++){const K=L.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*Z/(X-1)),[nt,B]=ve(ae,K.x,K.z),U=ea(M(on,1.38,1.66),B+M(on,-.13,.13),K.y+M(on,-.33,.26));cr(K,U,!1);const Q=K.clone().lerp(U,.64);cr(Q,ea(nt-.0101*B-.12,B+M(on,-.16,.16),U.y+.14),!1);const Y=2+Math.floor(4*u1());for(let lt=0;lt<Y;lt++){const ht=K.clone().lerp(U,M(u1,.22,.98)),st=ea(M(u1,1.26,1.62),B+M(u1,-.12,.12),ht.y+M(u1,-.23,.09));cr(ht,st,!1)}}}{const D=Xr.walls.find(ot=>ot.id===Cn.sign.wall),[L,X]=D.points,Z=i0(L,[X[0]-L[0],X[1]-L[1]]),K=(ot,O,tt)=>{const[it,rt]=pt(Z,ot,-D.thickness/2-tt);return new at(it,O,rt)},nt=Yt(23422286),B=Yt(22862342),U=(ot,O,tt,it,rt)=>{T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it);const ct=new at;for(let ft=0;ft<Math.round(rt*_);ft++){ct.lerpVectors(ot,O,nt());const vt=t0(nt,1).multiplyScalar(M(nt,.85,1.72));ye(f,ct.x,ct.y,ct.z,M(nt,.44,2.62),ft*2.4,M(nt,-.8,.8),M(nt,.041,.083),vt)}},Q=K(1.76,.064,.29),Y=K(1.65,.52,.139),lt=K(1.71,.93,.115),ht=K(1.44,1.34,.136);U(Q,Y,.026,.019,8),U(Y,lt,.019,.014,16),U(lt,ht,.014,.009,25);const st=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ot,O]of st){let tt=ot;for(const[it,[rt,ct]]of O.entries()){const ft=K(rt,ct,M(nt,.11,.195));U(tt,ft,.009-.0014*it,.006-.001*it,it===0?19:10);const vt=K(rt+.04,ct+M(nt,-.07,.054),M(nt,.2,.26));U(ft,vt,.003,.001,12);const xt=ct>1?5:3;for(let bt=0;bt<xt;bt++){const Gt=tt.clone().lerp(ft,(bt+.5)/xt),[yt]=ve(Z,Gt.x,Gt.z),wt=K(yt+M(B,-.035,.075),Math.min(1.51,Gt.y+M(B,-.108,.072)),M(B,.206,.312));U(Gt,wt,.003,.001,29)}tt=ft}}for(let ot=0;ot<52;ot++){const O=K(M(nt,1.42,1.95),.07,M(nt,.255,.36)),tt=K(M(nt,1.16,2.17),M(nt,.24,.56),M(nt,.15,.56));U(O,tt,.007,.002,23)}}{const D=Yt(228719),L=Yt(228759),X=new zs(1,2),Z=X.getAttribute("position"),K=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.65);for(let ot=0;ot<Z.count;ot++){const O=K(Z.getX(ot)),tt=K(Z.getY(ot)),it=K(Z.getZ(ot)),[rt,ct]=pt(et,-1.014+.29*O,-.952+.052*it),ft=.348-.045*O+.014*Math.sin(7*O+3*it);Z.setXYZ(ot,rt,.052+(.5+.5*tt)*(ft-.052),ct)}X.computeVertexNormals(),u.push(X);for(const[ot,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let tt=0;tt<9;tt++){const[it,rt]=pt(et,ot+M(D,-.021,.021),M(D,-.974,-.935)),ct=tt%3-1,[ft,vt]=pt(et,ot+M(D,-.038,.043),-.948+ct*.047+M(D,-.013,.013)),xt=O+M(D,-.032,.023)-.022*Math.abs(ct);T(it,0,rt,ft,xt,vt,.003,.001);for(let bt=0;bt<3;bt++)ye(f,ft,xt,vt,M(D,.46,1.37),tt*1.84+bt*2.14,M(D,-.49,.49),M(D,.029,.048),t0(D,2))}const nt=new ks,B=new at,U=new at,Q=new at,Y=new at,lt=new at,ht=new H0,st=Yt(228764);for(let ot=0;ot<Z.count;ot+=3){nt.setFromAttributeAndIndices(Z,ot,ot+1,ot+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,tt=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-tt,.87*U.y),rt=Math.floor(5400*Math.sqrt(_)*nt.getArea()*it+L());for(let ct=0;ct<rt;ct++){B.lerpVectors(nt.a,nt.b,L()).lerp(nt.c,1-Math.sqrt(L()));const ft=B.y<.177;if(ft&&(B.y<.074||O<.15))continue;const vt=ft?st:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,vt()*6.28).addScaledVector(U,M(vt,.29,.96)).normalize(),Y.crossVectors(Q,U).normalize().applyAxisAngle(Q,M(vt,-.64,.64)),ht.makeBasis(Y,Q,lt.crossVectors(Y,Q));const[xt,bt]=ve(et,B.x,B.z),Gt=Math.min(M(vt,.037,.059),.88*(xt+1.356),.88*(-.818-bt)),yt=t0(vt,2).multiplyScalar(M(vt,.65,1.31)+.48*Ne.smoothstep(B.y,.21,.39));yt.r*=1.23,yt.b*=.63,f.add(ht.scale(lt.setScalar(Gt)).setPosition(B),yt)}}}{const D=Yt(23582367),L=Yt(21962245),X=(O,tt,it)=>{const[rt,ct]=pt(et,O,tt);return new at(rt,it,ct)},Z=O=>{Nt(O.map(([ct,ft,vt,xt])=>{const[bt,Gt]=ve(Me,...pt(et,ct,ft));return[bt,Gt,vt,xt]}),ta);const[tt,it,rt]=O[O.length-1];return X(tt,it,rt)},K=(O,tt,it,rt)=>T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,rt,ta);Z([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const nt=Z([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=Z([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=Z([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[nt,-.862,.51,2.72],[nt,-.96,.73,2.98],[nt,-1.18,.64,3.18],[nt,-1.29,.91,2.92],[nt,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[nt,-1.21,.65,2.635],[U,-1.66,.69,3.2],[B,-1.99,.59,3.3]],Y=new at;for(const[O,tt,it,rt]of Q){const ct=X(tt,it,rt);K(O,ct,M(D,.009,.015),.006);for(let ft=0;ft<12;ft++){const vt=ft*2.4+M(D,-.44,.44),xt=M(D,.072,.213),bt=O.clone().lerp(ct,M(D,.26,.98)),Gt=rt+M(D,-.12,.186),yt=Math.max(Math.min(Gt,bt.y)<2.98?.444:.22,it+xt*Math.cos(vt)),wt=X(tt+xt*Math.sin(vt),yt,Gt);K(bt,wt,.004,.002);const qt=Ne.smoothstep(Gt,2.68,3.49),Wt=Math.round(42*_);for(let gt=0;gt<Wt;gt++){const St=Math.sqrt((gt+L())/Wt);Y.lerpVectors(bt,wt,St);const zt=qt*St,Bt=t0(L,L()<.39+.61*zt?2:1).multiplyScalar(M(L,.73,1.48)+zt*1.17);Bt.r*=1.05+.51*zt,ye(f,Y.x,Y.y,Y.z,M(L,.38,2.65)-.29*zt,vt+2.4*gt,L()*6.28,M(L,.05,.091),Bt)}}}const lt=X(-1.64,.36,3.124),ht=X(-1.48,-.05,3.018),st=X(-1.454,-.247,2.862);K(U,lt,.014,.011),K(lt,ht,.011,.009),K(ht,st,.009,.008);const ot=Yt(21962248);for(const[O,tt,it,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ct=X(O,tt,it);K(st,ct,.007,.004);for(let ft=0;ft<7;ft++){const vt=2.4*ft,xt=st.clone().lerp(ct,M(ot,.31,.98)),bt=X(O+rt*Math.cos(vt),tt+.038*Math.sin(vt),it+M(ot,-.107,.073));K(xt,bt,.003,.0015);const Gt=Math.round(34*_);for(let yt=0;yt<Gt;yt++){Y.lerpVectors(xt,bt,Math.sqrt((yt+ot())/Gt));const wt=t0(ot,ot()<.39?2:1).multiplyScalar(M(ot,.73,1.48));ye(f,Y.x,Y.y,Y.z,M(ot,.87,2.73),vt+yt*2.4,ot()*6.28,M(ot,.043,.079),wt)}}}}{const D=Yt(21962287),L=Yt(22872197),X=(st,ot,O)=>{const[tt,it]=pt(et,st,-O);return new at(tt,ot,it)},Z=(st,ot,O,tt)=>T(st.x,st.y,st.z,ot.x,ot.y,ot.z,O,tt),K=X(1.13,.31,.34),nt=X(1.19,1.39,.27),B=X(1.04,1.67,.236),U=X(.82,2.08,.268);Z(K,nt,.032,.022),Z(nt,B,.022,.016),Z(B,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[nt,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[st,ot]of Q){let O=st;for(const[tt,[it,rt]]of ot.entries()){const ct=X(it,rt,M(D,.295,.359));Z(O,ct,.011-.0015*tt,.009-.0014*tt);const ft=rt>2.3?10:4;for(let vt=0;vt<ft;vt++){const xt=O.clone().lerp(ct,(vt+.5)/ft),bt=X(it+M(D,-.018,.098),rt+M(D,Math.abs(it)<.46?-.01:-.075,.132),M(D,.326,.459));Z(xt,bt,.004,.0018);const Gt=new at;for(let wt=0;wt<Math.round(9*_);wt++)Gt.lerpVectors(xt,bt,L()),ye(f,Gt.x,Gt.y,Gt.z,M(L,.42,2.41),wt*2.4,L()*6.28,M(L,.048,.103),t0(L,1));if(vt%4===0)continue;const yt=Wo(L);for(let wt=0;wt<Math.round(13*_);wt++)Gt.lerpVectors(xt,bt,M(L,.42,1)),ye(g,Gt.x,Gt.y,Gt.z,L()*6,L()*6,L()*6,M(L,.027,.059),yt.clone().multiplyScalar(M(L,.65,1.34)))}O=ct}}const Y=Yt(228741),lt=Yt(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[st,ot]of ht){let O=st;for(const[tt,it]of ot){const rt=X(tt,it,M(Y,.355,.452));Z(O,rt,O===st?.016:.01,.007);for(let ct=0;ct<8;ct++){const ft=O.clone().lerp(rt,(ct+.5)/8),[vt]=ve(et,ft.x,ft.z),xt=M(Y,-.132,.205),bt=X(vt+M(Y,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,ft.y+xt),M(Y,.367,.592));Z(ft,bt,.004,.0015);const Gt=new at;for(let yt=0;yt<Math.round(24*_);yt++)Gt.lerpVectors(ft,bt,lt()),ye(f,Gt.x,Gt.y,Gt.z,M(lt,.32,2.7),yt*2.4,lt()*6,M(lt,.046,.091),t0(lt).multiplyScalar(M(lt,.86,1.72)));if(Y()<.17)for(let yt=0;yt<6;yt++)Gt.lerpVectors(ft,bt,M(lt,.7,1)),ye(g,Gt.x,Gt.y,Gt.z,lt()*6,lt()*6,lt()*6,M(lt,.026,.051),Wo(lt))}O=rt}}}{const D=Yt(22872196),L=new zs(1,7),X=L.getAttribute("position"),Z=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<X.count;O++){const tt=X.getX(O),it=X.getY(O),rt=X.getZ(O),ct=.014*Math.sin(13*tt+9*rt+8*it),ft=Z(it),vt=.068*Math.sin(5*tt+1.7*rt)+.044*Math.cos(8*rt-3*tt),xt=.86+.545*ft+(.5+.5*ft)*vt,bt=Ne.smoothstep(ft,-.96,-.08),Gt=Ne.smoothstep(xt,.427,.62),yt=Gt*Ne.smoothstep(tt,-.14,.75),wt=1.145+.125*bt+Z(tt)*(.47+.111*bt+ct-.055*ft*ft)+yt*(.269-.062*ft+.026*Math.cos(8*rt+4*it)),qt=-.56-.04*bt+Z(rt)*(.291+.024*bt+ct-.052*ft*ft)-Gt*(.042+.029*Math.max(0,-rt))-.026*yt,[Wt,gt]=pt(et,wt,qt);X.setXYZ(O,Wt,xt,gt)}L.computeVertexNormals(),u.push(L);const K=new at,nt=new at,B=O=>{const tt=3*Math.floor(O()*X.count/3);K.fromBufferAttribute(X,tt).lerp(nt.fromBufferAttribute(X,tt+1),O()),K.lerp(nt.fromBufferAttribute(X,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*_);O++){if(B(D),K.y<.522)continue;const tt=Ne.smoothstep(K.y,.34,1.4),it=t0(D,2).multiplyScalar(M(D,.75,1.46)+tt*.69);ye(f,K.x,K.y,K.z,M(D,.12,2.36),O*2.4,D()*6.28,M(D,.052,.082),it)}const U=Yt(22872143);for(let O=0;O<38;O++){const tt=.783+.835*(O+U())/38,it=.303*Ne.smoothstep(tt,1.4,1.61),[rt,ct]=pt(et,tt,M(U,-.909,-.849)),[ft,vt]=pt(et,tt+it+M(U,-.07,.117),M(U,-.995,-.944)),xt=M(U,.524,.736),bt=.471;T(rt,.349,ct,rt,bt,ct,.006,.004),T(rt,bt,ct,ft,xt,vt,.004,.002);for(let Gt=0;Gt<Math.round(37*_);Gt++){const yt=U(),wt=t0(U,U()<.44?2:0).multiplyScalar(M(U,.82,1.51));ye(h,rt+yt*(ft-rt),bt+yt*(xt-bt),ct+yt*(vt-ct),M(U,.31,2.24),Gt*2.4,U()*6,Math.min(.82*(bt+yt*(xt-bt)-.425),M(U,.043,.079)),wt)}}const Q=Yt(25402196),Y=Yt(21962286);for(let O=0;O<340;O++){B(Y);const[tt,it]=ve(et,K.x,K.z);if(K.y<.76||tt>.89||it>-.51)continue;const[rt,ct]=pt(et,Math.max(.592,tt-M(Y,.08,.175)),it-.066),ft=K.y+M(Y,-.018,.131);T(K.x,K.y,K.z,rt,ft,ct,.005,.002);for(let vt=0;vt<Math.round(15*_);vt++){const xt=Y();ye(h,K.x+(rt-K.x)*xt,K.y+(ft-K.y)*xt,K.z+(ct-K.z)*xt,M(Y,.27,2.1),vt*2.4,Y()*6,M(Y,.045,.073),t0(Y,2))}if(O%2)for(let vt=0;vt<5;vt++)ye(h,rt,ft,ct,Y()*6,vt*2.4,Y()*6,M(Y,.023,.045),t0(Q,2))}const lt=Yt(21962327);for(let O=0;O<192;O++){B(lt);const[tt,it]=ve(et,K.x,K.z);if(K.y<.55||it>-.77&&K.y<1.25)continue;const[rt,ct]=pt(et,tt+M(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),ft=K.y+M(lt,.012,.061);T(K.x,K.y,K.z,rt,ft,ct,.004,.002);const vt=3+Math.floor(lt()*4),xt=it<-.83&&tt>.89&&ft>.77&&ft<1.24&&(tt>1.58||O%2===0),bt=Math.abs(tt-.85)<.035&&ft>1.3&&ft<1.4&&it>-.86&&it<-.68||Math.abs(tt-1.71)<.08&&ft>1.37&&it>-.8&&it<-.71;for(let Gt=0;Gt<vt;Gt++){const yt=M(lt,.68,1.25),wt=xt?new ge(.49*yt,.63*yt,.99*yt):t0(Q,2).multiplyScalar(yt);bt&&wt.setRGB(.42*yt,.56*yt,.95*yt),ye(xt?v:h,rt,ft,ct,M(lt,.15,2.45),Gt*2.4+O,lt()*6.28,M(lt,.021,.044),wt)}}const ht=Yt(22872146),st=new u3,ot=new ks;st.direction.set(et.cx,0,et.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,rt]=pt(et,O+M(ht,-.036,.051),-1.12);st.origin.set(it,tt-.052,rt);let ct=1/0;for(let bt=0;bt<X.count;bt+=3)ot.setFromAttributeAndIndices(X,bt,bt+1,bt+2),st.intersectTriangle(ot.a,ot.b,ot.c,!1,nt)&&(ct=Math.min(ct,nt.distanceTo(st.origin)));if(!Number.isFinite(ct))continue;st.at(ct,K);const[ft,vt]=pt(et,O,M(ht,-1.026,-1.011));T(K.x,K.y,K.z,ft,tt,vt,.0038,.002);for(let bt=0;bt<8;bt++){const Gt=(bt+ht())*.096,yt=t0(ht,2).multiplyScalar(M(ht,.83,1.38));ye(h,K.x+Gt*(ft-K.x),K.y+Gt*(tt-K.y),K.z+Gt*(vt-K.z),M(ht,.33,2.18),bt*2.4,ht()*6,M(ht,.029,.046),yt)}const xt=4+Math.floor(4*ht());for(let bt=0;bt<xt;bt++){const Gt=2.4*bt,yt=.025*Math.sqrt(bt/xt),[wt,qt]=pt(et,O+yt*Math.cos(Gt),-1.036),Wt=tt+yt*Math.sin(Gt);T(ft,tt,vt,wt,Wt,qt,.0016,.001);const gt=M(ht,.89,1.38);ye(v,wt,Wt,qt,M(ht,.69,1.84),M(ht,-.43,1.44),Gt,M(ht,.016,.027),new ge(.46*gt,.61*gt,1.04*gt))}}}{const D=et,L=Yt(21962287),X=Yt(2287591),Z=new zs(1,4),K=Z.getAttribute("position"),nt=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.66);for(let tt=0;tt<K.count;tt++){const it=K.getX(tt),rt=K.getY(tt),ct=K.getZ(tt),ft=.018*Math.sin(7*it+9*ct+5*rt),vt=1-.24*Ne.smoothstep(rt,-.36,.91),[xt,bt]=pt(D,-1-.035*rt+nt(it)*(.251+ft)*vt,-.43+nt(ct)*(.134+ft)*vt);K.setXYZ(tt,xt,.815+nt(rt)*(.462+ft)-.044*it+.028*ct,bt)}Z.computeVertexNormals(),u.push(Z);const B=Z.getAttribute("normal"),U=new at,Q=new at,Y=new at,lt=new at,ht=new at,st=new at,ot=new H0,O=new ks;for(let tt=0;tt<K.count;tt+=3){O.setFromAttributeAndIndices(K,tt,tt+1,tt+2),Y.fromBufferAttribute(B,tt);const it=-Y.x*D.cx-Y.z*D.cz,rt=.18+.82*Ne.smoothstep(it,-.45,.68),ct=Math.floor(O.getArea()*rt*2950*Math.sqrt(_)+L());for(let ft=0;ft<ct;ft++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(Y.y)>.94&&lt.set(1,0,0),lt.cross(Y).normalize().applyAxisAngle(Y,L()*Math.PI);const vt=Ne.smoothstep(U.y+M(L,-.108,.108),.68,1.32),xt=Ne.smoothstep(.55*Y.y+.36*it+M(X,-.42,.42),-.25,.93),bt=t0(L,2).multiplyScalar(M(L,.58,1.12)+.72*xt+.19*vt);bt.r*=1.08+.34*xt,bt.b*=.61,U.y>1.17&&L()<.1&&bt.setRGB(.37,.13,.036);for(const Gt of[-1,1]){ht.copy(lt).multiplyScalar(Gt).applyAxisAngle(Y,M(X,-.51,.51)).addScaledVector(Y,M(L,.26,1.08)),ht.y+=M(L,-.27,.31)+.54*vt,ht.normalize(),st.crossVectors(ht,Y).normalize().applyAxisAngle(ht,M(L,-.78,.78)),ot.makeBasis(st,ht,Q.crossVectors(st,ht));const yt=M(L,.03,.051+.007*vt)*(.93+.18*xt)*Ne.smoothstep(U.y,.39,.49);ot.scale(Q.set(yt*M(X,.68,1.05),yt,yt)).setPosition(U),h.add(ot,bt.clone().multiplyScalar(M(L,.64,1.26)))}}}}const m1=[-138.08,90.62],Fc=[-137.92,92.25];Qe(...m1,...Fc,1.44,.8,0,0,!0);for(const D of xu)Qe(...D.from,...D.to,D.height,D.depth);const _l=D=>{for(const{at:[L,X],radius:Z,height:K}of D){const nt=Math.max(2,Math.round((K-Z)/(Z*.4)));for(let B=0;B<nt;B++)W(L,Z*.8+(K-Z*1.65)*B/(nt-1),X,Z*(.88+.12*Math.sin(Math.PI*(B+.6)/nt)),230,0,f,.085);j.push({x:L,z:X,r:Z*.8})}};_l(yu);for(const D of bu)D.pollard?ke(...D.at,D.height,D.crown,!0):Re(...D.at,D.height,D.crown,D.lean);const Gl=(D,L)=>{for(const X of D){const Z=new Ws(X.path.map(B=>new at(...B)));for(let B=0;B<12;B++){const U=Z.getPoint(B/12),Q=Z.getPoint((B+1)/12);T(U.x,U.y,U.z,Q.x,Q.y,Q.z,.03-B*.0018,.0282-B*.0018)}const[K,nt]=X.out;for(let B=0;B<X.leaves*_;B++){const U=Math.pow(L(),.75),Q=Z.getPoint(U),Y=L()*Math.PI*2,lt=X.spread*Math.sqrt(L())*(.65+.35*Math.sin(U*23)),ht=Math.cos(Y)*lt,st=L()*Math.min(.42,X.spread*.7),ot=Q.x-nt*ht+K*st,O=Q.y+Math.sin(Y)*lt,tt=Q.z+K*ht+nt*st;O<.55||(L()<X.pink?ye(g,ot,O,tt,L()*6,L()*6,L()*6,M(L,.05,.08),Wo(L)):ye(f,ot,O,tt,L()*6,L()*6,L()*6,M(L,.1,.16),t0(L)))}}};Gl(Du,Yt(2680));{const D=Yt(220654),L=Yt(220454),X=(U,Q,Y)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,Y,Y*.5),Q),Z=new at,K=(U,Q,Y=!1,lt=1)=>{X(U,Q,.004);const ht=L()*Math.PI*2,st=Math.ceil(5*Math.sqrt(_));for(let ot=0;ot<st;ot++){Z.lerpVectors(U,Q,(ot+.55)/st);for(let O=0;O<3;O++){const tt=t0(L,2).multiplyScalar(lt*M(L,.86,1.48));tt.r*=1.18,ye(f,Z.x,Z.y,Z.z,M(L,.51,1.83),ht+2.094*O+1.04*ot,M(L,-.54,.54),M(L,.075,.138),tt)}}if(Y){const ot=new ge(.85,.046,.068);for(let O=0;O<4;O++)Z.lerpVectors(U,Q,1-.053*O),ye(v,Z.x,Z.y,Z.z,M(L,.4,1.6),ht+2.4*O,.18,M(L,.023,.035),ot.clone().multiplyScalar(M(L,.81,1.25)))}},{inset:nt,height:B=.9}=zr;for(const U of zr.edges){const{len:Q,point:Y}=Hs[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=M(D,.12,.28)){const[st,ot]=Y(ht,nt+M(D,-.16,.16)),O=new at(st,Po+B-.17,ot),tt=U===6?Q-ht:U===7?ht:2,it=.27+.73*Ne.smoothstep(tt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*D(),ct=X(O,O.clone().add(new at(.03,(.16+rt)*it,.01)),.009);for(let ft=0;ft<6;ft++){const vt=ft*2.4+ht,xt=ft%2===0,bt=xt?O.clone().lerp(ct,.26+.1*ft):ct,Gt=bt.clone().add(new at(.13*Math.cos(vt),(M(D,.04,.19)+(xt?.06:0))*it,.13*Math.sin(vt)));K(bt,Gt,!1,xt?.66:.93)}}}for(const U of co.shrubs){if(U.kind!=="oleander")continue;const[Q,Y]=U.at,lt=U.scale,ht=new at(Q,Po-.02,Y);for(let st=0;st<11;st++){const ot=st*2.4,O=lt*M(D,.06,.36),tt=X(ht,new at(Q+O*Math.cos(ot),Po+lt*M(D,.89,1.33),Y+O*Math.sin(ot)),.017);q(tt.x,tt.y,tt.z,.16*lt,1.15);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=lt*M(D,.09,.27),ft=tt.clone().add(new at(ct*Math.cos(rt),lt*M(D,.05,.3),ct*Math.sin(rt)));K(tt,ft,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:Y}=Hs[U],lt=Yt(220600+U),ht=(st,ot,O)=>{const[tt,it]=Q(U===2?Y-st:st,nt+ot);return new at(tt,Po+O,it)};for(let st=0;st<15;st++){const ot=st*2.4,O=.2+.046*st,tt=X(ht(.62,0,O-.09),ht(.5,.14*Math.sin(ot),O+.052),.008);for(let it=0;it<6;it++){const rt=O+M(lt,.08,.23);K(tt,ht(M(lt,.43,.55),M(lt,-.21,.21),rt))}}}}{const D=Yt(22060409),L=Yt(22060410),X=(wt,qt,Wt,gt)=>{const[St,zt]=Hs[wt].point(qt,Wt);return new at(St,Po+gt,zt)},Z=(wt,qt,Wt)=>(T(wt.x,wt.y,wt.z,qt.x,qt.y,qt.z,Wt,Wt*.65),qt),K=new ge(.75,.031,.038),nt=new ge(.51,.57,.96),B=(wt,qt,Wt,gt,St)=>{Z(wt,qt,.0045);const zt=Math.ceil(5*Math.sqrt(_)),Bt=new at,Rt=t0(L,L()<.55?2:1).multiplyScalar(M(L,.79,1.46));Rt.r*=1.31,Rt.g*=.77;for(let Ht=0;Ht<zt;Ht++){Bt.lerpVectors(wt,qt,(Ht+.7)/zt);for(const le of[-1,1])ye(h,Bt.x,Bt.y,Bt.z,gt+M(L,-.46,.46),Wt+le*M(L,.31,1.22),M(L,-.55,.55),M(L,.068,.099),Rt.clone().multiplyScalar(M(L,.83,1.32)));St&&Ht>=zt-3&&ye(v,Bt.x,Bt.y,Bt.z,M(L,.64,1.66),Wt+M(L,-1.3,1.3),Ht*1.4,M(L,.025,.046),St)}};for(const[wt,qt,Wt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:gt,dz:St}=Hs[wt],zt=Math.atan2(-St,gt),Bt=X(wt,qt,.43,M(D,.27,.51)),Rt=Z(Bt,X(wt,qt,.075,M(D,.213,.285)),.011),Ht=M(D,-.074,.074),le=Z(Rt,X(wt,qt+Ht,-.104,.182),.008);for(const ie of[-1,0,1]){const je=qt+Ht+ie*M(D,.062,.126),Ve=.06+Wt+(ie===0?0:M(D,.015,.074));B(le,X(wt,je,-.15,Ve),zt+ie*.75,M(D,1.43,2.46)+(.075-Wt)*4)}}const U=co.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[Q,Y]=U.at,lt=Yt(22061125),ht=new at(Q,Po-.02,Y);for(let wt=0;wt<11;wt++){const qt=wt*2.4,Wt=M(lt,.1,.355),gt=M(lt,1.31,1.87),St=(Ht,le)=>new at(Q+Ht*Math.cos(qt),Po+le,Y+Ht*Math.sin(qt)),zt=Z(ht,St(Wt*.45,.79),.023),Bt=Z(zt,St(Wt,gt-.3),.015),Rt=Z(Bt,St(Wt*.91,gt),.009);for(let Ht=0;Ht<12;Ht++){const le=Bt.clone().lerp(Rt,Ht/11),ie=qt+Ht*2.4,je=M(lt,.1,.207),Ve=le.clone().add(new at(je*Math.cos(ie),M(lt,.033,.208),je*Math.sin(ie)));B(le,Ve,Math.PI/2-ie,M(lt,.46,1.53),Ht>5&&lt()<.26?K:void 0)}}const st=Hs[16],ot=Math.atan2(st.dz,-st.dx),O=(wt,qt,Wt=.32)=>X(16,st.len+wt,Wt,qt);let tt=O(.37,-.02);const it=Yt(22060438);for(let wt=1;wt<=11;wt++){const qt=1.91*(wt+M(it,-.23,.16))/11,Wt=tt;tt=Z(Wt,O(.37+.063*Math.sin(wt*1.6),qt),.026-.0014*wt);for(let gt=0;gt<5;gt++){const St=(wt*5+gt)*2.4,zt=M(it,.68,1),Bt=Wt.clone().lerp(tt,M(it,.08,.97)),Rt=.37+.215*zt*Math.cos(St),Ht=.39+.133*zt*Math.sin(St),le=Math.min(1.95,Bt.y-Po+M(it,.06,.26)),ie=O(Rt,le,Ht);B(Bt,ie,ot+St,.81);for(const je of[-1,1]){const Ve=O(Rt+je*M(it,.036,.084),Math.min(2.04,le+M(it,-.075,.174)),Ht+M(it,-.035,.047));B(ie,Ve,ot+St+je*.83,M(it,.48,1.88),wt>3&&it()<.44?nt:void 0)}}}for(let wt=1;wt<=9;wt++){const qt=.37-.16*wt;tt=Z(tt,O(qt,2.025+.024*Math.sin(wt)),.011);for(let Wt=0;Wt<5;Wt++){const gt=O(qt+M(D,-.11,.08),M(D,1.78,2.04),M(D,.285,.47));B(tt,gt,ot+M(D,-1.51,1.51),2.16,D()<.24?nt:void 0)}}const rt=Yt(22060960),ct=Yt(22060961),ft=O(.54,-.025,.59),vt=new ge(.93,.92,.92);for(const[wt,qt,Wt,gt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=Z(ft,O(wt,qt,Wt),.012+.018*gt);q(St.x,St.y,St.z,gt*.72,1.23);const zt=M(rt,-.087,.085);for(let Bt=0;Bt<17;Bt++){const Rt=Bt*2.4+qt*7,Ht=M(rt,-.6,1),le=gt*Math.sqrt(1-Ht*Ht)*M(rt,1.04,1.38),ie=O(wt+le*Math.cos(Rt)+zt*Ht,qt+gt*Ht*1.38,Wt+le*Math.sin(Rt)),je=qt>.36&&rt()<(qt>1?.64:.29);if(B(St,ie,ot+Rt,M(rt,.48,1.54),je?rt()<.35?vt:nt:void 0),je&&Ht>-.35){const Ve=ie.clone().sub(St).normalize(),Ze=ct()<.42?4:2;for(let Se=0;Se<Ze;Se++){const $e=Rt+Se*2.4,n0=ie.clone().addScaledVector(Ve,M(ct,.024,.041));n0.x+=.021*Math.cos($e),n0.z+=.021*Math.sin($e),n0.y+=M(ct,-.012,.012),Z(ie,n0,.0018),ye(v,n0.x,n0.y,n0.z,M(ct,.62,1.63),$e,M(ct,-.55,.55),M(ct,.028,.042),ct()<.49?vt:nt)}}}}const xt=Yt(22040670);for(const{joint:wt,side:qt,node:Wt}of Ee){const gt=wt.y>3.81,St=wt.y<2.87,zt=qt<0?.024:-.114,Bt=Z(wt,Wt(zt,wt.y+.063,.28),.013);if(gt||St){const Rt=Z(Bt,Wt(.16,wt.y+.034,.47),.009),Ht=gt?.134:.107;q(Rt.x,Rt.y,Rt.z,Ht,.92);for(let le=0;le<19;le++){const ie=le*2.4,je=Wt(.21+.162*Math.cos(ie),wt.y+M(xt,-.034,.144),.52+.172*Math.sin(ie));B(Rt,je,ie,M(xt,.5,1.79))}}for(let Rt=0;Rt<12;Rt++){const Ht=M(xt,-.052,.207),le=gt||St?M(xt,.064,.42):zt+M(xt,-.032,.022),ie=Wt(le,wt.y+Ht,M(xt,.35,.62));Z(Bt,ie,.005);const je=Math.ceil(8*Math.sqrt(_)),Ve=(gt||wt.y>3.46||St)&&xt()<(gt?.72:.28),Ze=Rt*2.4;for(let Se=0;Se<je;Se++){const $e=Bt.clone().lerp(ie,(Se+.72)/je);ye(h,$e.x,$e.y,$e.z,M(L,.48,1.91),Ze+2.4*Se,M(L,-.63,.63),M(L,.058,.088),t0(L,1)),Se%2===0&&ye(h,$e.x,$e.y,$e.z,M(L,.9,2.19),Ze+2.4*Se+Math.PI,M(L,-.55,.55),M(L,.059,.087),t0(L,2)),Ve&&Se>=je-3&&ye(g,$e.x,$e.y,$e.z,L()*6,Ze+2.4*Se,L()*6,M(L,.04,.059),Wo(L))}}}const bt=Yt(22060755),Gt=X(0,.47,.48,-.025),yt=Z(Gt,X(0,.38,.44,.31),.024);for(const[wt,qt,Wt,gt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=Z(yt,X(0,Math.max(.09,wt*.82),.22,Math.max(.3,Wt*.83)),.014),zt=Z(St,X(0,wt,qt,.27+Math.max(0,Wt*.66)),.009),Bt=Z(zt,X(0,wt,qt,Wt),.007);for(let Rt=0;Rt<12;Rt++){const Ht=Rt<4?St.clone().lerp(zt,(Rt+1)/4):zt.clone().lerp(Bt,(Rt-3)/8),le=Rt*2.4+wt*3,ie=M(bt,.086,.164),je=Ht.clone().add(new at(ie*Math.cos(le),M(bt,-.095,.17),ie*Math.sin(le)));if(je.y<Po+.17&&(qt<0?je.x=Math.max(je.x,X(0,wt,-.085,0).x):je.z=Math.max(je.z,X(0,-.09,qt,0).z)),B(Ht,je,le,M(bt,.46,2.43)),bt()<gt){const Ve=Wo(bt);for(let Ze=0;Ze<5;Ze++){const Se=Ht.clone().lerp(je,.6+.1*Ze);ye(g,Se.x,Se.y,Se.z,bt()*6,Ze*2.4,bt()*6,M(bt,.038,.064),Ve)}}}}}const Vc=new Kr(1,1,2,6),Bc=Vc.getAttribute("position");for(let D=0;D<Bc.count;D++){const L=Math.floor(D/3)/6,X=Bc.getX(D)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Bc.setXYZ(D,X,L,-.19*L*L+.018*Math.abs(X))}Vc.computeVertexNormals();{const D=Yt(29742363),L=Yt(22012972),X=(it,rt,ct)=>{const[ft,vt]=pt(qe,it,rt);return new at(ft,ct,vt)},Z=(it,rt)=>it+rt>2.45&&it-rt<4.27||it+rt>6.31&&it-rt<8.11,K=new at,nt=Math.round(6+7*_);for(const it of dc){const rt=it>6?.713:it<3?.69:.644;for(const ct of[-.3,0,.3]){const ft=it+ct,vt=Z(ft,.32)?.968:1.015,xt=X(ft,vt,.316),bt=X(ft,vt,M(D,.363,.384)),Gt=X(ft+M(D,-.033,.033),vt,M(D,.495,.527));T(xt.x,xt.y,xt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Gt.x,Gt.y,Gt.z,.012,.007);const yt=M(D,.83,1.27),wt=rt+M(D,-.018,.023)+(ft>7.59?.084:0);for(const[qt,Wt,gt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[wt,.975,2]]){const St=qt<.48?bt:Gt;for(const zt of[-.154,-.052,.052,.154]){const Bt=ft+zt+M(D,-.022,.022),Rt=X(Bt,Wt+M(D,-.014,.014),qt+M(D,-1,1)*(gt?.031:.008));T(St.x,St.y,St.z,Rt.x,Rt.y,Rt.z,.0045,.0017);const Ht=L()*Math.PI*2;for(let le=0;le<nt;le++){K.lerpVectors(St,Rt,M(L,.59,1));const[ie,je]=ve(qe,K.x,K.z),Ze=Z(ie,.17)?Wt>1.1?.498-K.y:1.111-je:1.34-je,Se=.89*Math.min(je-.797,Ze),$e=M(L,.095,.133)*Math.pow(.5/_,.27),n0=t0(L,2).multiplyScalar(yt*(.77+.21*gt)*M(L,.78,1.33));n0.r*=1.27;const p0=gt?M(L,.61,1.98)-.14*gt:M(L,.62,1.69);ye(h,K.x,K.y,K.z,p0,Ht+le*2.4,M(L,-.44,.44),Math.min($e,Se,(K.y-.322)*(gt?2.35:4.45)),n0)}}}}}const B=(it,rt,ct,ft,vt)=>{const xt=X(rt,ct,ft);return T(it.x,it.y,it.z,xt.x,xt.y,xt.z,vt,vt*.72),xt},U=Yt(31722974),Q=Yt(31712363),Y=(it,rt,ct,ft,vt)=>{const xt=B(it,rt,ct,ft,.014);for(let bt=0;bt<10;bt++){const Gt=it.clone().lerp(xt,M(U,.44,1)),[yt,wt]=ve(qe,Gt.x,Gt.z),qt=bt*2.4+M(U,-.4,.4),Wt=B(Gt,yt+Math.cos(qt)*vt,Ne.clamp(wt+Math.sin(qt)*.096,.948,Z(yt,.32)?.961:1.159),Gt.y+M(U,-.09,.155),.004),gt=Wt.y>1.41&&Q()<.33,St=M(Q,.109,.151)*(gt?.82:1),zt=M(Q,.69,1.22),Bt=7+Math.round(2*_);for(let Rt=0;Rt<Bt;Rt++){const Ht=qt+(Rt+M(Q,-.17,.17))*Math.PI*2/Bt,le=gt?t0(Q,2).multiplyScalar(1.63):new ge(.039,.095,.058);le.multiplyScalar(zt*M(Q,.78,1.25));const ie=M(Q,1.05,2.07)-(gt?.54:0);ye(m,Wt.x,Wt.y,Wt.z,ie,Ht,M(Q,-.19,.19),St*M(Q,.81,1),le)}}},lt=B(X(5.773,1.144,.316),5.773,1.144,.64,.047),ht=B(lt,6.045,.942,.918,.037),st=B(ht,5.893,1.104,1.18,.028),ot=B(st,5.985,1.077,1.57,.022),O=B(ht,6.264,.96,1.21,.025),tt=B(O,6.372,.951,1.568,.019);Y(lt,5.59,1.079,.844,.134),Y(ht,5.648,1.04,.939,.121),Y(st,5.664,1.096,1.369,.134),Y(ot,5.728,1.109,1.765,.134),Y(ot,6.111,1.026,1.685,.143),Y(tt,6.243,.954,1.831,.132),Y(tt,6.521,.958,1.725,.135),Y(O,6.495,.948,1.324,.127),Y(O,6.124,1.022,1.323,.141)}se();const ir=id.find(D=>D.id==="o13");j.push({x:ir.x,z:ir.z,r:.3});const[Ad,Id]=ve(qe,ir.x+bc[0],ir.z+bc[1]),El=(D,L)=>Math.hypot(D+Ad,L-Id)-.28,$c=(D,L)=>D-6.46-.75*Math.max(0,L-2.4);(()=>{const D=Yt(3170755),L=Yt(3170756),X=(Q,Y,lt)=>{const[ht,st]=pt(qe,-Q,Y);return new at(ht,lt,st)},Z=(Q,Y,lt)=>(T(Q.x,Q.y,Q.z,Y.x,Y.y,Y.z,lt,lt*.43),Y),K=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],nt=Yt(3170180),B=Yt(3169075),U=new at;for(const[Q,Y,lt]of K){const ht=Y>2.2,st=Z(X(Q,Y,-.009),X(Q,Y,lt*.21),.008),ot=D()*Math.PI*2,O=D()>.45,tt=(it,rt)=>Math.min(rt-1.185-.038*it,$c(it,rt)*.8,El(it,rt),3.36-rt,8.78-it,ht?rt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-rt))-.255);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=M(B,.145,.224),ft=Q+Math.cos(rt)*ct,vt=Y+Math.sin(rt)*ct;if(tt(ft,vt)<.044)continue;const xt=Z(st,X(.38*Q+.62*ft,.38*Y+.62*vt,lt*M(B,.28,.56)),.005),bt=Z(xt,X(ft,vt,M(B,.016,.082)),.003),Gt=Math.ceil(12*Math.sqrt(_));for(let yt=0;yt<Gt;yt++){U.lerpVectors(xt,bt,(yt+B())/Gt);const[wt,qt]=ve(qe,U.x,U.z),Wt=Math.min(.85*tt(-wt,qt),U.y+.024,M(B,.072,.127));if(Wt<.023)continue;const gt=t0(B,2).multiplyScalar(M(B,.36,.73));gt.g*=.79,ye(m,U.x,U.y,U.z,M(B,.75,2.61),rt+yt*2.4,B()-.5,Wt,gt)}}for(let it=0;it<10;it++){const rt=ot+it*2.4,ct=Q<7&&Y<1.68&&it%3===1,ft=M(D,.128,.215)+(ct?.058:0),vt=Q+ft*Math.cos(rt),xt=Math.max(6.53,ht?vt:Math.min(ct?7.012:6.964,vt)),bt=Math.max(ht?2.17:1.221+.038*xt,Y+ft*Math.sin(rt));if(El(xt,bt)<.087||$c(xt,bt)<.095)continue;const Gt=it%3!==0,yt=lt*M(D,Gt?.84:.34,Gt?1.09:.71)+(Gt?.031:0),wt=Z(st,X(xt,bt,yt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(st,wt,M(L,.19,Gt?.93:.99));const[Wt,gt]=ve(qe,U.x,U.z),St=Math.min(tt(-Wt,gt),U.y);if(St<=.018)continue;const zt=t0(L,1).multiplyScalar(M(L,.81,1.54));zt.r*=1.61,zt.g*=.81,zt.b*=1.22,ye(m,U.x,U.y,U.z,M(L,.51,2.13),rt+qt*2.4,M(L,-.65,.65),Math.min(.86*St,M(L,.082,.143)),zt)}if(L()<(Gt?O?.97:.82:.45)){const qt=(O?new ge(1.35,.238,1.34):new ge(.89,.104,.91)).multiplyScalar(M(L,.78,1.04)),Wt=M(L,.024,.037);ye(v,wt.x,wt.y,wt.z,M(L,.12,.66),rt,M(L,-.46,.46),Wt,qt.clone().multiplyScalar(.31));for(let gt=0;gt<4;gt++){const St=rt+1.57*gt,zt=Wt*.44,Bt=Ne.smoothstep(Math.cos(St+3*xt-2*bt),.12,.92),Rt=qt.clone().lerp(new ge(1.92,.94,1.72),.86*Bt);ye(v,wt.x+zt*Math.sin(St),wt.y+.011,wt.z+zt*Math.cos(St),M(nt,.41,1.19),St,.25,Wt*.66,Rt.multiplyScalar(M(nt,.76,1.35)))}(ct||it%4===1)&&nt()>.29&&(U.lerpVectors(st,wt,M(nt,.68,.83)),ye(v,U.x,U.y,U.z,M(nt,.21,.73),rt,.35,M(nt,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Yt(31692207);for(const[L,X,Z]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[K,nt]=pt(qe,-L,X);T(K,-.018,nt,K,.11,nt,.083,.062);for(let B=0;B<33;B++){const U=B/32,Q=U*1.42+M(D,.12,.24),Y=B*2.4,lt=qe.cx*Math.sin(Y)+qe.cz*Math.cos(Y),ht=-qe.ax*Math.sin(Y)-qe.az*Math.cos(Y),st=Math.min(lt<0?(X-2.13)/-lt:1,ht<.75*Math.max(lt,0)?$c(L,X)/(.75*Math.max(lt,0)-ht):1),ot=Math.min(Z*M(D,.81,1.06),st*.81);Uo.set(Q,Y,M(D,-.24,.24),"YXZ"),K0.compose(Eo.set(K,.104-.06*U,nt),Jo.setFromEuler(Uo),J0.set(ot*1.94,ot,ot));const O=new ge(.126,.227,.181).lerp(new ge(.095,.12,.048),U**3);d.add(K0,O.multiplyScalar(M(D,.68,1.34)))}}}const Tl=new oo(_0.geo,t.leaves),jl=new oo(_0.geo,t.leaves),ql=new oo(W4(),t.bracts,!1),lr=new oo(new zs(1),t.bracts,!1),_d=(D,L,X,Z)=>{const K=new Gs().setFromEuler(new Zr(L,X,0,"YXZ")),nt=D.x*11+D.z*7,B=(U,Q,Y,lt,ht,st,ot,O,tt)=>{Eo.set(Q,Y,lt).multiplyScalar(Z).applyQuaternion(K).add(D),Jo.setFromAxisAngle(J0.set(0,1,0),ht).premultiply(K),U.add(K0.compose(Eo,Jo,J0.set(st,ot,O).multiplyScalar(Z)),tt)};B(v,0,.11,0,nt,.29,.2,.29,new ge(.187,.004,.018));for(let U=0;U<5;U++){const Q=nt+U*Math.PI*2/5,Y=Math.sin(3*Q);B(ql,0,0,0,Q,.953+.047*Y,.95+.21*Math.cos(Q),.98+.063*Y,new ge(.8,.017,.032).multiplyScalar(.93+.21*Y))}B(lr,0,.016,0,0,.143,.097,.143,new ge(.18,.003,.012)),B(lr,0,.397,0,0,.046,.47,.046,new ge(.97,.12,.043));for(let U=0;U<12;U++){const Q=nt+U*2.4;B(lr,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new ge(1.26,.13,.034):new ge(1.42,.77,.088))}};for(const[D,L]of z4.entries()){const X=E?.8:_,Z=Yt(31692017+D),K=St=>.29+.71*Ne.smoothstep(St,.55,1.13),nt=Yt(31692207+D),B=Yt(22073169+D),U=Yt(31691701+D),Q=Yt(3169123+D),Y=new at,lt=new at,ht=new at,st=L.map(([St,zt])=>new R0(St,zt)),ot=st.slice(1).map((St,zt)=>St.clone().sub(st[zt]).normalize()),O=st.map((St,zt)=>{const Bt=ot[Math.max(zt-1,0)],Rt=ot[Math.min(zt,ot.length-1)],Ht=1/(1+Bt.dot(Rt));return new R0(-Bt.y-Rt.y,Bt.x+Rt.x).multiplyScalar(Ht)}),tt=[{p:st[0],offset:O[0],s:0}];let it=0;for(let St=0;St<ot.length;St++){const zt=st[St].distanceTo(st[St+1]),Bt=Math.ceil(zt/.094);for(let Rt=1;Rt<=Bt;Rt++)tt.push({p:st[St].clone().lerp(st[St+1],Rt/Bt),offset:O[St].clone().lerp(O[St+1],Rt/Bt),s:it+zt*Rt/Bt});it+=zt}const rt=Yt(31690344+D),ct=Array.from({length:Math.ceil(it/.54)+2},()=>rt()),ft=tt.map(({s:St})=>{const zt=St/.54,Bt=Math.floor(zt),Rt=Ne.lerp(ct[Bt],ct[Bt+1],Ne.smoothstep(zt-Bt,0,1));return{open:Rt,height:.491+Rt**3*(D?.104:.152)+M(rt,-.014,.024),lean:M(rt,-.025,.025)}}),vt=Yt(31690917+D),xt=Yt(31690918+D),bt=(St,zt,Bt,Rt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,Rt,P);for(let St=1;St<tt.length;St+=2+Math.floor(3*vt())){const{p:zt,offset:Bt,s:Rt}=tt[St],Ht=Bt.clone().normalize(),le=($e,n0,p0)=>{const l0=Ne.clamp($e,-Rt-.038,it-Rt+.038);return new at(zt.x+l0*Ht.y+n0*Ht.x,p0,zt.y-l0*Ht.x+n0*Ht.y)},ie=le(0,M(vt,-.072,.072),.442),je=le(M(vt,-.057,.057),M(vt,-.082,.082),M(vt,.5,.6)),Ve=M(vt,.025,.041);bt(ie,je,Ve,Ve*.84);const{open:Ze,height:Se}=ft[St];for(let $e=0;$e<5;$e++){const n0=$e*2.4+Rt+M(vt,-.52,.52),p0=Math.sin(n0),l0=Math.cos(n0),u0=le(p0*.146,l0*.138,M(vt,.558,.711)),w0=le(p0*.251,l0*.164,M(vt,.946,1.075));bt(je,u0,Ve*.53,.011),bt(u0,w0,.011,.006);const W0=le(p0*.32-l0*.091,l0*.22+p0*.063,Math.max(.539,Se+M(xt,-.04,.226)));bt(u0,W0,.009,.004);for(let X0=0;X0<2;X0++){const io=u0.clone().lerp(W0,M(xt,.48,1)),Ko=M(xt,.155,.262)*(X0===0||l0>0?1:-1),sa=p0*.287+M(xt,-.19,.18),hr=le(sa,Ko,Math.max(.515,W0.y+M(xt,-.166,.123)));if(bt(io,hr,.005,.002),xt()<Ze*.37)continue;const dr=Math.ceil((16-5*Ze)*Math.sqrt(X));for(let na=0;na<dr;na++){const sn=io.clone().lerp(hr,M(xt,.29,1)),Td=Math.min(sn.y-.468,M(xt,.061,.103)),jd=M(xt,.48,2.79),qd=xt()-.5,Cl=t0(xt,2).multiplyScalar(M(xt,.18,.47)).lerp(new ge(.036,.039,.027),.41);if(E){const Dd=-(Ht.x*qe.ax+Ht.y*qe.az)*Ko;if(Z()>(Dd>.02?1:.61))continue;Cl.multiplyScalar(K(sn.y))}ye(h,sn.x,sn.y,sn.z,jd,n0+na*2.4,qd,Td,Cl)}}}}const Gt=new Qo(2,2,2,tt.length-1,8,8).toNonIndexed(),yt=Gt.getAttribute("position"),wt=new Float32Array(yt.count);for(let St=0;St<yt.count;St++){const zt=Math.round((yt.getX(St)+1)*.5*(tt.length-1)),{p:Bt,offset:Rt,s:Ht}=tt[zt],le=.5*(yt.getY(St)+1),ie=yt.getZ(St),je=Math.min(Ht,it-Ht);wt[St]=je;const Ve=1-Ne.smoothstep(je,0,.32),Ze=Ne.smoothstep(le,0,.28),{height:Se,lean:$e,open:n0}=ft[zt],p0=Se+.042*ie*ie+ie*($e+.034*n0),l0=.134+$e*(1-le)+Ze*(.109+.015*Math.sin(8*Ht+2*ie)+.012*Math.sin(25*Ht+9*le)-.029*le**7),u0=l0*Math.sqrt(Math.max(0,1-ie*ie))*Ve,w0=(D===0&&Ht<it*.5?.098:.153)*(1-Ne.smoothstep(je,0,.68)),W0=Ht<it*.5?w0-u0:u0-w0,X0=Ht<it*.5?ot[0]:ot[ot.length-1],io=1.382+.031*Math.sin(3.42*Ht+D)+.022*Math.cos(10*Ht+ie)-.054*ie**6-.046*Ve;yt.setXYZ(St,Bt.x+X0.x*W0+Rt.x*ie*l0,p0+(io-p0)*le,Bt.y+X0.y*W0+Rt.y*ie*l0)}Gt.computeVertexNormals(),u.push(Gt);const qt=new ks,Wt=new at,gt=new at;for(let St=0;St<yt.count;St+=3){qt.setFromAttributeAndIndices(yt,St,St+1,St+2),qt.getNormal(Wt);const zt=-(Wt.x*qe.ax+Wt.z*qe.az),Bt=zt>.63&&Math.abs(Wt.y)<.69&&Math.min(wt[St],wt[St+1],wt[St+2])>.28,Rt=Math.floor(qt.getArea()*(Wt.y<-.6||zt<-.33?154:694)*X+nt());for(let Ht=0;Ht<Rt;Ht++){gt.lerpVectors(qt.a,qt.b,nt()).lerp(qt.c,1-Math.sqrt(nt()));const le=.5+.3*Math.sin(4*gt.x+6*gt.z)+.2*Math.cos(10*gt.z+7*gt.x),ie=Math.sin(14*gt.x+7*gt.z-13*gt.y),je=nt()<.067+.12*le+.163*Math.max(0,Wt.y),Ve=Bo(gt,je,nt(),!0),Ze=Bt?Io(gt):0;Ve.multiplyScalar((.27+.47*gt.y)*(.52+.86*le)*(.92+.15*ie)*(1-.44*Ze));const Se=Bt?Math.cos(8*gt.x-10*gt.z+5*gt.y)*Math.sin(14*gt.y+6*gt.z):0,$e=(je?.84:1.79)+.44*ie+M(nt,-.61,.61)+Se*.45,n0=Math.atan2(Wt.x,Wt.z)+.78*ie+M(nt,-.89,.89),p0=Math.min(gt.y-.47,(je?M(nt,.028,.066):M(nt,.039,.087))*(1-.39*Ze)),l0=M(nt,-.93,.93);if(E&&Ve.multiplyScalar(K(gt.y)),(!E||je||zt>.43||Wt.y>.46||Z()<.36)&&ye(zt>.43||je?_0:h,gt.x,gt.y,gt.z,$e,n0,l0,p0,Ve),Bt&&gt.y>.604&&gt.y<1.34){gt.y>.68&&gt.y<1.23&&Q()<.048+.19*Ze&&$o(gt,Wt,!0,Q);const u0=U()<.5?-1:1,w0=U()<.41?2:1;for(let W0=0;W0<w0;W0++){const X0=u0*(W0?-1:1)*M(U,1.08,2.77);Y.set(0,1,0).projectOnPlane(Wt).normalize().applyAxisAngle(Wt,X0).addScaledVector(Wt,M(U,.44,.91)).normalize(),lt.crossVectors(Y,Wt).normalize().applyAxisAngle(Y,M(U,-.52,.52)),ht.crossVectors(lt,Y);const io=M(U,.044,.093)*(1-.47*Ze)*(1+.21*Se);K0.makeBasis(lt,Y,ht).scale(J0.set(io*M(U,.76,1.34),io,io*(1+.38*ie))).setPosition(gt);const Ko=Bo(gt,U()<.11,U(),!0);if(E){if(W0&&io<.079)continue;Ko.multiplyScalar(K(gt.y))}Tl.add(K0,Ko.multiplyScalar((.38+.4*gt.y)*(.61+.67*le)*(1-.37*Ze)))}}if(Bt&&gt.y>.68&&gt.y<.87&&M0()<.12+.23*Se){const u0=new at(Wt.x*.47,-1,Wt.z*.47).addScaledVector(new at(Wt.z,0,-Wt.x),M(M0,-.69,.69)).normalize(),w0=gt.clone().addScaledVector(u0,M(M0,.068,.139));bt(gt,w0,.0033,.0012);for(let W0=0;W0<6;W0++){const X0=gt.clone().lerp(w0,(W0+1)/6),io=u0.clone().applyAxisAngle(Wt,(W0%2?1:-1)*M(M0,.24,1.36)),Ko=io.clone().cross(Wt).normalize().applyAxisAngle(io,M(M0,-.67,.67)),sa=Math.min(M(M0,.042,.086),(X0.y-.478)*.88);K0.makeBasis(Ko,io,Ko.clone().cross(io)).scale(J0.set(sa*M(M0,.84,1.18),sa,sa)).setPosition(X0),Ts.add(K0,Bo(X0,!1,M0(),!0).multiplyScalar(E?.78*K(X0.y):.78))}}if(!D&&gt.y>1.09&&Wt.y>.26&&B()<.008){const u0=gt.clone().addScaledVector(Wt,.065),w0=Math.atan2(Wt.x,Wt.z),W0=new at(Math.cos(w0),0,-Math.sin(w0)),X0=gt.clone().lerp(u0,.48).addScaledVector(W0,.009);bt(gt,X0,.005,.004),bt(X0,u0,.004,.003);for(const io of[-1,1]){const Ko=X0.clone().addScaledVector(W0,.023*io).addScaledVector(Wt,.011);bt(X0,Ko,.0027,.0014),ye(jl,Ko.x,Ko.y,Ko.z,1.29,w0+io*1.24,.18*io,.043,new ge(.092,.137,.046))}_d(u0,M(B,.48,1.37),w0,M(B,.044,.062))}}}}{const D=i0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,st,ot)=>[...ve(Me,...pt(D,lt,-st)),ht,ot],X=Nt([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),Z=Yt(31673169),K=Yt(31673170),nt=(lt,ht,st)=>T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,st,st*.48,P),B=X.getPoint(.25),U=Nt([[...ve(Me,B.x,B.z),B.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Yt(31672207),Y=Yt(3167391);for(const[lt,ht]of[[X.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[X.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[X.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const st=Nt([[...ve(Me,lt.x,lt.z),lt.y,.019],...ht.map(([ot,O,tt],it)=>L(ot,O,tt,.016-.003*it))]);for(let ot=0;ot<13;ot++){const O=st.getPoint((ot+.6)/13),[tt,it]=ve(D,O.x,O.z),[rt,ct]=pt(D,Math.max(1.31,tt+M(Y,-.225,.17)),it-M(Y,.01,.178)),ft=new at(rt,O.y+M(Y,-.1,.236),ct);if(nt(O,ft,.005),!(ot<3||Y()<.23))for(let vt=0;vt<Math.ceil(23*_);vt++){const xt=O.clone().lerp(ft,M(Y,.23,1));ye(m,xt.x,xt.y,xt.z,M(Y,.55,2.6),vt*2.4+ot,Y()-.5,M(Y,.056,.108),t0(Y,1).multiplyScalar(M(Y,.58,1.16)))}}}Nt([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...ve(Me,B.x,B.z),B.y,.027]]);for(const[lt,ht]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[X.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[X.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[X.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[X.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const st=lt.y>2.4,ot=Nt([[...ve(Me,lt.x,lt.z),lt.y,st?.019:.008],...ht.map(([O,tt],it)=>L(O,tt,tt>3.3?.448:.312,.004+(st?.014:.004)*(1-(it+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const tt=ot.getPoint((O+1)/(2*ht.length)),[it,rt]=ve(D,tt.x,tt.z),[ct,ft]=pt(D,Math.min(4.47,Math.max(st?1.27:3.58,it+(O%2?1:-1)*M(Q,.095,.273))),rt-M(Q,.043,.109)),vt=new at(ct,Math.min(4.02,tt.y+M(Q,-.084,.23)),ft);if(nt(tt,vt,st?.006:.003),!st)continue;const xt=Math.ceil(14*_);for(let bt=0;bt<xt;bt++){const Gt=tt.clone().lerp(vt,(bt+.5)/xt);ye(h,Gt.x,Gt.y,Gt.z,M(Q,.43,2.5),O+bt*2.4,Q()*6,M(Q,.054,.104),t0(Q,1).multiplyScalar(.73)),it<1.72&&bt>=xt-4&&ye(g,Gt.x,Gt.y,Gt.z,Q()*6,bt*2.4,Q()*6,M(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,ht,st]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const ot=U.getPoint(lt),[O,tt]=ve(D,ot.x,ot.z),it=(ct,ft,vt)=>{const[xt,bt]=pt(D,O+ct,tt-vt);return new at(xt,Math.min(3.34,ot.y+ft),bt)},rt=it(.66*ht,.45*st,.044);nt(ot,rt,.005);for(let ct=0;ct<6;ct++){const ft=it(ht+M(Q,-.11,.11),st+M(Q,-.13,.09),M(Q,.05,.17));nt(rt,ft,.003);for(let vt=0;vt<Math.ceil(9*_);vt++){const xt=rt.clone().lerp(ft,Q());ye(f,xt.x,xt.y,xt.z,M(Q,.78,2.4),vt*2.4+ct,Q()*6.28,M(Q,.067,.106),t0(Q,1))}if(lt>.84)for(let vt=0;vt<5;vt++){const xt=ft.clone().lerp(rt,M(Q,0,.29));ye(g,xt.x,xt.y,xt.z,Q()*6,2.4*vt,Q()*6,M(Q,.041,.063),new ge(.58,.038,.171).multiplyScalar(M(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=X.getPoint(.46+.54*lt/22),[st,ot]=ve(D,ht.x,ht.z),O=(ft,vt,xt)=>{const[bt,Gt]=pt(D,Math.min(4.24,st+ft),ot-xt);return new at(bt,Math.min(3.36,ht.y+vt),Gt)},tt=lt%3===0?1:-1,it=st>3.72?.21:.45,rt=O(tt*M(Z,.04,.18),M(Z,.055,.27),M(Z,.025,.075));nt(ht,rt,.006);const ct=lt>7&&Z()<.35;for(let ft=0;ft<4;ft++){const vt=O(tt*M(Z,.13,it),M(Z,st>3?.15:-.14,.52),M(Z,.045,.171));nt(rt,vt,.003);const xt=Math.ceil(10*_);for(let bt=0;bt<xt;bt++){const Gt=rt.clone().lerp(vt,(bt+.72)/xt);ye(f,Gt.x,Gt.y,Gt.z,M(K,.45,2.57),bt*2.4+lt,K()*6.28,M(K,.064,.105),t0(K,1)),ct&&bt>=xt-2&&ye(g,Gt.x,Gt.y,Gt.z,K()*6,bt*2.4,K()*6,M(K,.033,.054),Wo(K))}}}}{const D=Yt(317029740),L=(st,ot,O)=>{const[tt,it]=pt(qe,st,ot);return new at(tt,O,it)},X=(st,ot,O)=>(T(st.x,st.y,st.z,ot.x,ot.y,ot.z,O,O*.57),ot),Z=(st,ot,O)=>{const tt=D()*Math.PI*2;for(let it=0;it<5;it++){const rt=O?new ge(.145,.196,.057):new ge(.04,.086,.041);ye(m,st.x,st.y,st.z,M(D,.68,2.19),tt+it*2.4,M(D,-.68,.68),ot*M(D,.67,1.19),rt.multiplyScalar(M(D,.68,1.43)))}},K=(st,ot,O)=>{const tt=st.clone().lerp(ot,.58);tt.y+=.082,X(st,tt,.009),X(tt,ot,.006);for(let it=0;it<9;it++){const rt=it<4?st.clone().lerp(tt,.19+.2*it):tt.clone().lerp(ot,(it-4)*.25),ct=it*2.4+D(),ft=rt.clone().add(new at(O*Math.cos(ct),M(D,-.105,.146),O*Math.sin(ct)));if(X(rt,ft,.003),Z(ft,.125,it>6),Z(ft.clone().lerp(rt,.52),.103,!1),it<3||D()<.2)continue;const vt=new ge(M(D,.42,.78),.021,M(D,.3,.62));for(let xt=0;xt<Math.ceil(6*Math.sqrt(_));xt++){const bt=ft.clone().lerp(rt,M(D,0,.46));bt.x+=M(D,-.033,.033),bt.z+=M(D,-.032,.032),ye(g,bt.x,bt.y,bt.z,M(D,.33,2.66),xt*2.4,D()*6,M(D,.029,.055),vt.clone().multiplyScalar(M(D,.66,1.34)))}}},nt=L(-.152,-1.31,2.285),B=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[st,ot,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])K(ot<-1.69?U:nt,L(st,ot,O),.139);for(const[st,ot,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])K(B,L(st,ot,O),.115);K(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let st=0;st<17;st++){const ot=2.4*st,O=L(-.38,-1.79,.013),tt=X(O,L(-.44-.173*Math.cos(ot),-1.79+.27*Math.sin(ot),M(D,.119,.314)),.007);Z(tt,.112,!0),Z(tt.clone().lerp(O,.36),.1,!1)}const Q=(st,ot,O,tt,it)=>{const rt=L(st,ot,O),ct=X(rt,L(st+.019,ot-.035,O+.36*it),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,xt=tt*M(D,.36,1),bt=L(st+xt*Math.sin(vt),ot+xt*Math.cos(vt),O+it*M(D,.45,1));X(ct,bt,.006);for(let Gt=0;Gt<4;Gt++)Z(bt.clone().lerp(ct,.19*Gt),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),K(U,L(-.345,-2.351,2.139),.123),K(U,L(-.426,-1.958,2.43),.154),K(B,L(.224,-.465,2.736),.099);const Y=(st,ot,O)=>L(st,ot+I0(-st),O),lt=Yt(3170175),ht=(st,ot,O)=>{const tt=st.clone().lerp(ot,.61);tt.y+=M(lt,.024,.079),X(st,tt,.009),X(tt,ot,.005);const it=Math.ceil(19*Math.sqrt(_));for(let rt=0;rt<it;rt++){const ct=tt.clone().lerp(ot,lt()),ft=Math.min(ct.y-.51,M(lt,.043,.082)),vt=new ge(.058,.078,.043).multiplyScalar(M(lt,.27,.94));ye(_0,ct.x,ct.y,ct.z,M(lt,1.37,2.66),O+M(lt,-1.25,1.25),lt()-.5,ft,vt)}};for(let st=0;st<9;st++){const ot=-.52-.371*st,O=1.77+M(D,-.045,.045),tt=X(Y(ot,O,.455),Y(ot+.05,O-.026,.637),M(D,.021,.038));for(let it=0;it<(st===5?1:4);it++){const rt=Y(ot+M(lt,-.16,.1),M(lt,1.368,1.465),M(lt,.558,.686));ht(tt,rt,Math.atan2(-qe.cx,-qe.cz))}for(let it=0;it<5;it++){const rt=Y(ot+M(D,-.2,.2),O+M(D,-.22,.24),M(D,.73,.88));X(tt,rt,.014),it%2===0&&Z(rt,.078,!1)}}for(let st=0;st<5;st++){const ot=1.57+st*.099,O=Y(-3.55-.107*Math.sin(st*.79),ot,.45),tt=X(O,Y(-3.671,ot+M(D,-.074,.074),M(D,.53,.608)),.028);for(let it=0;it<4;it++){const rt=X(tt,Y(M(D,-3.88,-3.61),ot+M(D,-.122,.122),M(D,.69,.79)),.016);it%2&&Z(rt,.084,!1);const ct=(st+D())*Math.PI/5,ft=Y(-3.6-.318*Math.sin(ct),1.775-.315*Math.cos(ct),M(D,.55,.68));X(tt,ft,.007),st!==2&&it%2&&ht(tt,ft,Math.atan2(-qe.ax,-qe.az));const vt=Math.ceil((st===2?5:16)*Math.sqrt(_));for(let xt=0;xt<vt;xt++){const bt=ft.clone().lerp(tt,M(D,0,.56));ye(_0,bt.x,bt.y,bt.z,M(D,.32,2.46),xt*2.4,D()-.5,Math.min(M(D,.056,.09),bt.y-.51),t0(D,1).multiplyScalar(M(D,.37,.83)))}}}}for(const D of[Tl,jl,G0,Ts])for(let L=0;L<D.mats.length;L++)_0.mats.push(D.mats[L]),_0.cols.push(D.cols[L]);x4({deckRow:[x0.x0+.6,l2,x0.z1-.55],hedge:h,flower:v,cores:u,density:_,place:ye,trunk:T});const Dl=new oo(Vc,t.fronds);{const D=Yt(22040816),L=(K,nt,B,U,Q)=>{const Y=Hs[10],lt=Nt([0,.43,1].map(ht=>{const[st,ot]=Y.point(K+Q*ht*ht,nt+.065*ht),[O,tt]=ve(Me,st,ot);return[O,tt,Po-.04+(B+.04)*ht,.049-.022*ht]}),y);for(let ht=0;ht<102;ht++){const st=ht/102,ot=U*M(D,.74,1.05)*(.77+.23*Math.sin(st*Math.PI)),O=new H0().makeRotationFromEuler(new Zr(-st*2.68+M(D,-.13,.09),2.4*ht+D()*.19,M(D,-.18,.18),"YXZ"));O.scale(new at(ot*.082,ot,ot)),O.setPosition(lt.getPointAt(1-.18*st/B));const tt=new ge(.27,.32,.085).multiplyScalar(M(D,.71,1.26)*(1-.48*st));Dl.add(O,tt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const X=Yt(22060625),Z=Yt(22040813);for(const K of[-1,1]){const nt=Ee.filter(O=>O.side===K).pop();if(!nt)continue;const{joint:B,node:U}=nt,Q=K<0,Y=(O,tt,it)=>(T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,it*.66),tt),lt=Y(B,U(-.08,4.03,.54),.021),ht=new at,st=(O,tt,it)=>{let rt=O;for(const[ct,ft,vt]of tt){const xt=Y(rt,U(ct,ft,vt),it);it*=.76;const bt=8+Math.floor(X()*5);for(let Gt=0;Gt<bt;Gt++){const yt=rt.clone().lerp(xt,(Gt+X())/bt),wt=(Gt%2?1:-1)*M(X,.11,.26),qt=X()<.35,Wt=ft+M(X,-.17,.17),gt=M(X,.61,.96),St=Y(yt,U(ct+wt*.42,Math.max(3.92,Wt),gt),.005),zt=Y(St,U(Ne.clamp(ct+wt,Q?-1.1:-.74,.65),Math.max(3.85,Wt+(qt?-.2:.13)),gt+M(X,-.13,.14)),.003),Bt=X()<(Q?.73:.49),Rt=Math.ceil(9*Math.sqrt(_));for(let Ht=0;Ht<Rt;Ht++){const le=(Ht+.83)/Rt;le<.5?ht.lerpVectors(yt,St,le*2):ht.lerpVectors(St,zt,le*2-1);const ie=2.4*Ht+Gt;for(const je of[ie,ie+Math.PI])ye(f,ht.x,ht.y,ht.z,M(Z,.72,2.36),je,M(Z,-.61,.61),M(Z,.082,.138),t0(Z,Ht<Rt/2?1:0));Bt&&Ht>=Rt-3&&ye(g,ht.x,ht.y,ht.z,Z()*6,ie,Z()*6,M(Z,.054,.083),Wo(Z))}}rt=xt}return rt},ot=st(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=st(ot,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);st(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),st(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),st(ot,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),st(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else st(ot,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),st(ot,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),st(ot,[[-.08,4.54,.77],[.03,4.79,.68]],.009),st(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const Wl=[0,2,3,0,3,4,0,4,5,0,5,6],Ll=D=>{const L=[];for(let X=0;X<8*D;X+=8)L.push(X,X+1,X+3,X,X+3,X+5,X,X+5,X+7);return L};s.add(ze.build("pool-strelitzia")),s.add(..._0.leafBatches("elena-gate-hedge",E?2:0,V0));const Gd=b.reduce((D,L)=>D+L.getAttribute("position").count,0),Uc=b.reduce((D,L)=>D+(L.index??L.getAttribute("position")).count,0);{const D=Yt(22042206);for(const[L,X]of Ge){const Z=L===-178.87?1:-1,K=new fa(1,12,3,0,Math.PI*2,0,Math.PI/2),nt=K.getAttribute("position");for(let B=0;B<nt.count;B++){const U=nt.getX(B),Q=nt.getZ(B),Y=nt.getY(B),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*Z>0?.335:.224)*U*(1+lt),st=(Q<0?.157:.216)*Q*(1-lt),ot=.023*Y*Y-.005+.035*lt*(1-Y);nt.setXYZ(B,.919*ht+.395*st,ot,-.395*ht+.919*st)}K.computeVertexNormals(),K.translate(L,0,X),b.push(K),T(L,-.012,X,L+.018,.24,X+.013,.119,.058);for(let B=0;B<18;B++){const U=2.4*B+M(D,-.18,.18),Q=B/17,Y=.045+.061*Q,lt=new ge(.16,.21,.071).lerp(new ge(.58,.36,.18),Q);Eo.set(L+Y*Math.sin(U),.005,X+Y*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Uo.set(ht,U,M(D,-.42,.42),"YXZ"),J0.set(M(D,.32,.6),(.49-.35*Q)*M(D,.79,1.18),.24),Z<0&&J0.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),d.add(K0.compose(Eo,Jo.setFromEuler(Uo),J0),lt.multiplyScalar(M(D,.62,1.23)))}}}{const D=Yt(22452679),L=new at(Fc[0]-m1[0],0,Fc[1]-m1[1]).normalize(),X=new at(-L.z,0,L.x),Z=new at,K=new at,nt=new at,B=Math.round(17*Math.sqrt(_));for(let U=0;U<B;U++)for(let Q=0;Q<B;Q++){const Y=.656*((Q+M(D,.08,.92))/B-.5),lt=.67+.67*(U+M(D,.08,.92))/B,ht=.003+y0(Y,lt);Z.set(m1[0],lt,m1[1]).addScaledVector(X,Y).addScaledVector(L,ht);const st=D()*Math.PI*2,ot=t0(D,1).multiplyScalar(.75+.58*(lt-.67));for(let O=0;O<3;O++){const tt=st+O*2.094;K.copy(X).multiplyScalar(Math.cos(tt)).addScaledVector(L,-M(D,.34,.97)),K.y=Math.sin(tt)+.22,lt<.74&&(K.y=Math.abs(K.y)),K.normalize(),nt.crossVectors(L,K).normalize().applyAxisAngle(K,M(D,-.54,.54));const it=M(D,.068,.107);K0.makeBasis(nt,K,J0.crossVectors(nt,K)).scale(J0.setScalar(it)).setPosition(Z),h.add(K0,ot.clone().multiplyScalar(M(D,.72,1.46)))}}}for(const D of n4)Qe(...D.from,...D.to,D.height,D.depth);_l(a4);for(const D of r4)ke(...D.at,D.height,D.crown,!1);for(Gl(i4,Yt(3168));rr.length<i.mats.length;)rr.push(++Nc);i.geo.setAttribute("aSeed",new nh(Uint16Array.from(rr),1));const Ed=[ql.build("patio-hibiscus-petals"),lr.build("patio-hibiscus-stamens"),...f.leafBatches("leaves",E?20:0,Wl),...h.leafBatches("hedge-leaves",E?16:0,Wl),m.build("big-leaves"),...g.leafBatches("bougainvillea",E?20:0,Ll(3)),...v.leafBatches("flowers",E?24:0,Ll(5)),l.build("fan-palms"),c.build("feather-palms"),p.build("feathery-trees"),d.build("blades"),i.build("lawn-tufts"),x.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),Dl.build("north-terrace-yuccas")];if(w.vertexCount){const D=new d0(w.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of Ed)D&&s.add(D);const oa=(D,L,X)=>{if(!D.length)return;const K=E&&(D===y||D===u||D===P||D===ta)?j4(D):void 0,nt=Js(D),B=new d0(nt,L);return K&&q4(B,K),B.castShadow=!0,B.receiveShadow=!0,B.name=X,s.add(B),B};oa(y,t.bark,"trunks"),P.length&&oa(P,lc(new ge(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ta.push(...Lt),oa(ta,lc(new ge(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),oa(A,t.palmBark,"palm-trunks"),oa(G,t.foliageCore,"hedge-cores"),oa(u,t.foliageCore,"foliage-cores");const Oc=oa(b,t.soilMound,"soil-mounds");return Oc&&Uc&&Uc<Oc.geometry.index.count&&D4(Oc,Gd,Uc),{group:s,obstacles:j,emitters:I}}function Js(t){const o=[],e=[],n=[],r=[];for(const a of t){const f=(a.index,a),h=o.length/3,m=f.getAttribute("position"),g=f.getAttribute("normal"),v=f.getAttribute("uv");for(let l=0;l<m.count;l++)o.push(m.getX(l),m.getY(l),m.getZ(l)),g?e.push(g.getX(l),g.getY(l),g.getZ(l)):e.push(0,1,0),v?n.push(v.getX(l),v.getY(l)):n.push(0,0);if(f.index)for(let l=0;l<f.index.count;l++)r.push(f.index.getX(l)+h);else for(let l=0;l<m.count;l++)r.push(h+l);a.dispose()}const s=new mo;return s.setAttribute("position",new A0(o,3)),s.setAttribute("normal",new A0(e,3)),s.setAttribute("uv",new A0(n,2)),s.setIndex(o.length/3>65535?new oh(r,1):new sh(r,1)),s.computeBoundingSphere(),s}let Q0=[],Va=[];function _s(t,o,e,n,r=28){const s=new Sc(t.map(([a,f])=>new R0(a,f)),r);return s.translate(o,e,n),s}function Ji(t,o,e=0){for(const n of vs)if(Mn(n,t,o).d<=n.hw+e)return!0;for(const n of Ho)if(ss(n,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function F4(){const t=[];for(const e of vs)for(const n of yf(e,e.front))t.push([Oo(n)]);t.push([Oo(T0(Me,-2.6,us+.01,-h0-.3,h0+.3))]);for(const{side:e,bays:n}of i1)for(const r of n)t.push([Oo(T0(Me,r-za/2-.04,r+za/2+.04,e*(h0+.25),e*(h0+K1+.12)))]);t.push([Oo(T0(Me,eo.a0,eo.a1,-eo.hw,eo.hw))]),t.push([Oo(T0(Me,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([Oo(T0(uo,-1,is+1.05,-F0-.3,F0+.3))]),t.push([Oo([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of xc)t.push([Oo(e)]);t.push([Oo(bl)]),t.push([Oo(T0(nr,-.4,4.55,-.6,.6))]),t.push([Oo(T0(to,-1.2,cs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Oo(o)]),t}function Oo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function N2(t,o,e){for(const n of t){if(!B0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)B0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,n,r,s,a,f)=>{const h=(e+n)/2,m=(r+s)/2,g=t.p[0]+t.d[0]*h+t.n[0]*m,v=t.p[1]+t.d[1]*h+t.n[1]*m;o.obox(g,v,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,f)}}function V4(t){const o=co.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),f=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,f+.14);const h=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],m=(l,c)=>new at(e+s*l+a*c,f+.3,n-a*l+s*c),g=18;for(const l of[-.48,.48]){const c=m(l,0),d=_s(h,c.x,f,c.z,g),{position:p,normal:i,uv:u}=d.attributes,b=t.painted.vertexCount;for(let S=0;S<p.count;S++)t.painted.vertex([p.getX(S),p.getY(S),p.getZ(S)],[i.getX(S),i.getY(S),i.getZ(S)],u.getX(S),u.getY(S));const x=d.index;for(let S=0;S<x.count;S+=3)t.painted.tri(b+x.getX(S),b+x.getX(S+1),b+x.getX(S+2));d.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const w=Array.from({length:g},(y,P)=>{const A=2*Math.PI*P/g;return[c.x+S*Math.sin(A),c.z+S*Math.cos(A)]});t.painted.horizontal(w,f+k,z)}}const v=[m(-.48,.41),m(-.48,.5),m(.48,.5),m(.48,.41)];for(const l of v.slice(1,3))Q0.push(new fa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<v.length;l++)Q0.push(new kn(new ah(v[l-1],v[l]),1,.022,8,!1))}function B4(t,o,e,n,r,s){const a=(c,d)=>[o.p[0]+o.d[0]*c+o.n[0]*d,o.p[1]+o.d[1]*c+o.n[1]*d],f=a(e,.02),h=a(n,.02),m=a(n,s),g=a(e,s),v=r-s*.38;t.awning.quad([f[0],r,f[1]],[g[0],v,g[1]],[m[0],v,m[1]],[h[0],r,h[1]]),t.awning.quad([g[0],v,g[1]],[g[0],v-.2,g[1]],[m[0],v-.2,m[1]],[m[0],v,m[1]]);const l=qo(o);for(const c of[e+.05,n-.05])l(t.ironB,c-.01,c+.01,0,s,v-.02,v)}function $4(t,o,e,n,r){const s=qo(o),a=r/2;ms(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const d of[e-a+.1,e,e+a-.1])s(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){s(t.timber,e+d*a-.035,e+d*a+.035,0,.95,n+.95,n+1);for(let p=.08;p<.9;p+=.12)s(t.ironB,e+d*a-.009,e+d*a+.009,p-.009,p+.009,n,n+.95)}if(Cc(o))return;const f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],h=n+2.55,m=f(e-a-.15,0),g=f(e+a+.15,0),v=f(e+a+.15,1.15),l=f(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],h-.42,l[1]],[v[0],h-.42,v[1]],[g[0],h,g[1]],[m[0],h,m[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([m[0],h-.05,m[1]],[g[0],h-.05,g[1]],[v[0],h-.46,v[1]],[l[0],h-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,h-.5,h-.42);for(const d of[-1,1])s(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,h-.5,h-.42),s(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,h-1.1,h-.42)}function U4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new tr(t);return e.colorSpace=fl,e.anisotropy=4,Ue({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ii(t,o,e,n,r=t.pane){const s=n-.51,[a,f]=pt(o,e,0);for(const h of[-.077,.077])for(const m of[-.077,.077])c0(t.ironB,o,e+h-.006,e+h+.006,m-.006,m+.006,s,s+.245);if(o===Me){Q0.push(_s([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,f));for(const[v,l]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new mn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+v,f));const h=T0(o,e-.074,e+.074,-.074,.074);for(let v=0;v<h.length;v++){const[l,c]=h[v],[d,p]=h[(v+1)%h.length];r.quad([l,s,c],[d,s,p],[d,s+.244,p],[l,s+.244,c])}t.ironB.horizontal(T0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let m=T0(o,e-.09,e+.09,-.09,.09),g=s-.012;for(const[v,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=T0(o,e-v,e+v,-v,v);for(let d=0;d<4;++d){const p=(d+1)%4;t.ironB.quad([m[d][0],g,m[d][1]],[m[p][0],g,m[p][1]],[c[p][0],s-l,c[p][1]],[c[d][0],s-l,c[d][1]])}m=c,g=s-l}t.ironB.horizontal(m,g,!1)}else c0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);c0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),Q0.push(_s([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,f)),o===Me?Q0.push(_s([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,f)):Q0.push(_s([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,f))}function F2(t,o,e,n,r,s,a,f){const h=[o.d[0]*Math.cos(a)*f+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*f+o.n[1]*Math.sin(a)],m=o.p[0]+o.d[0]*e+o.n[0]*.03,g=o.p[1]+o.d[1]*e+o.n[1]*.03,v=m+h[0]*(n/2),l=g+h[1]*(n/2),c=[h[0]*f,h[1]*f];t.timber.obox(v,l,c[0],c[1],n,.035,r,r+.06),t.timber.obox(v,l,c[0],c[1],n,.035,s-.06,s);for(const d of[-1,1])t.timber.obox(v+h[0]*d*(n/2-.025),l+h[1]*d*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let d=r+.08;d<s-.08;d+=.055)t.timber.obox(v,l,c[0],c[1],n-.08,.026,d,d+.035)}function Ao(t,o,e,n,r,s,a,f=t.timber){o(f,e,e+.05,a,a+.035,r,s),o(f,n-.05,n,a,a+.035,r,s),o(f,e,n,a,a+.035,r,r+.06),o(f,e,n,a,a+.035,s-.06,s);for(let m=r+.08;m<s-.08;m+=.055)o(f,e+.04,n-.04,a+.005,a+.035-.004,m,m+.035)}function yc(t,o,e,n,r,s,a,f=!1){const h=n/2+.06,m=.016,g=f?-.005:.01;for(let v=e-h+.05;v<=e+h-.04;v+=.105)o(t.ironG,v-m/2,v+m/2,a-m,a,r-.02,s+.02);for(const v of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-h,e+h,a-m*1.4,a+.004,v-.012,v+.012),o(t.ironG,e-h-.01,e-h+.01,g,a,v-.01,v+.01),o(t.ironG,e+h-.01,e+h+.01,g,a,v-.01,v+.01);if(f)for(const v of[e-h,e+h])o(t.ironG,v-.008,v+.008,a-m,a,r-.02,s+.02);else for(let v=r+.2;v<s-.1;v+=.3)o(t.ironG,e-h-.008,e-h+.008,.02,a,v-.008,v+.008),o(t.ironG,e+h-.008,e+h+.008,.02,a,v-.008,v+.008);o(t.painted,e-h-.08,e+h+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-h-.04,e+h+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-h-.05,e+h+.05,0,a+.05,r-.1,r-.03)}function ms(t,o,e,n,r,s){const a=n/2,f=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,f,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,f,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,f,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,f-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,f+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,f-.02,r-.11,r-.06)}function O4(t,o,e,n,r){const s=n/2,a=2.12,f=r()<.7?t.timber:t.timberDark;o(f,e-s,e+s,-.04,0,0,a);const h=n>1.15?2:1,m=n/h;for(let g=0;g<h;g++){const v=e-s+g*m;for(let l=0;l<3;l++){const c=.18+l*.64;o(f,v+.09,v+m-.09,0,.022,c,c+.52)}o(t.ironB,v+m*(g===0?.85:.15)-.015,v+m*(g===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function ld(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Qi(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function hd(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function H4(t,o,e){const n=qo(o),r=(c,d,p=0)=>[o.p[0]+c*o.d[0]+p*o.n[0],d,o.p[1]+c*o.d[1]+p*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,f=.1,h=-.17,m=e?.84:.76,g=e?.11:.98,v=g+m+(e?.3:.18),l=(c,d,p,i=p,u=o.H)=>{t.stucco.quadUV(r(d,i),r(c,p),r(c,u),r(d,u),[o.len-d,i],[o.len-c,p],[o.len-c,u],[o.len-d,u])};l(0,o.len,-.02,-.02,s),l(0,g,s),l(g+m,v,s),l(v+m,o.len,s);for(const c of[g,v]){const d=c+m;t.stucco.quad(r(c,s,h),r(c,s),r(c,a),r(c,a,h)),t.stucco.quad(r(d,s),r(d,s,h),r(d,a,h),r(d,a)),n(t.painted,c,d,h,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(d,s-.036,.018),r(d,s-.036));const p=x=>a+4*f*x*(1-x);for(let x=0;x<12;x++){const S=c+m*x/12,k=c+m*(x+1)/12,z=p(x/12),w=p((x+1)/12);l(S,k,z,w),t.stucco.quad(r(S,z,h),r(S,z),r(k,w),r(k,w,h)),t.timberDark.quad(r(k,a-.04,h),r(S,a-.04,h),r(S,z,h),r(k,w,h))}t.glass.quad(r(d,s,h),r(c,s,h),r(c,a-.04,h),r(d,a-.04,h)),n(t.timberDark,c,d,h,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,h),r(c,a-.055,-.08),r(d,a-.055,-.08),r(d,a-.055,h));for(const x of[c,d-.032])n(t.timberDark,x,x+.032,h,-.08,s,a-.055);const i=e?.385:.345,u=s+.014,b=a-.059;for(const x of[!1,!0]){const S=!e&&x&&c===g?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),w=x?d-.033-i*k:c+.033,y=-.073+i*z,P=(q,W,C)=>r(w+q*k+C*z,W,y-q*z+C*k),[A,,G]=P(0,0,0),j=qo({p:[A,G],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=x?d-.033:c+.033;for(const q of[u+.12,b-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,q,q+.05);const _=.036,E=(q,W,C,F)=>{j(t.timber,q,W,-.019,.019,C,F),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};E(0,_,u,b),E(i-_,i,u,b);const T=(u+b)/2,R=e?21:11;for(const[q,W]of[[u,u+.05],[T-.03,T+.03],[b-.05,b]])E(_,i-_,q,W);for(const q of[u+.05,T+.03])for(let W=0;W<R;W++){const C=q+.003+W*(e?.0425:.041),F=_,V=i-_;t.timber.quad(P(V,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(F,C+.032,-.014))}}}}function Y4(t,o){const e=qo(o),n=(b,x,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],x,o.p[1]+b*o.d[1]+S*o.n[1]],r=(b,x,S,k,z,w,y)=>{e(b,x,S,k,z,w,y),b.quad(n(x,w,k),n(x,w,z),n(S,w,z),n(S,w,k))},s=2.96,a=5.16,f=o.len-.095,h=b=>o.len-.126*b,m=(b,x,S)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(h(.945),_,.945),n(0,_,.945)],[z,w,y,P]=k(x),[A,G,j,I]=k(S);b.quad(z,P,y,w),b.quad(A,G,j,I),b.quad(y,P,I,j),b.quad(P,z,A,I),b.quad(w,y,j,G)};m(t.painted,s-.17,s-.025),m(t.terra,s-.025,s),r(t.timberDark,0,f,.77,.895,a,a+.105),r(t.painted,0,f,.79,.946,a+.105,a+.21),r(t.painted,0,f,.93,.967,a+.116,a+.139);const g=[.19,1.31,2.52,f-.19];for(const b of g){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[x,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-S,b+S,.763,.895,a+x,a+Math.min(0,x+.025))}const v=(b,x)=>{r(t.timber,b,x,.803,.863,s+.845,s+.89),r(t.timber,b,x,.807,.859,s+.055,s+.09);const S=Math.ceil((x-b)/.115);for(let k=1;k<S;k++){const z=b+(x-b)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const b of g)v(l,b-.05),l=b+.05;v(l,f);const c=.99,d=o.H-.09,p=a+.21,i=b=>n(b*o.len/h(c),d-.085,0),u=b=>n(b,p-.085,c);t.soffit.quad(i(0),u(0),u(h(c)),i(h(c)));for(let b=0;b<17;b++){const x=h(c)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(b+k/6)*x,w=(b+(k+1)/6)*x,y=S(k),P=S(k+1),A=n(z*o.len/h(c),d+y,0),G=n(w*o.len/h(c),d+P,0),j=n(w,p+P,c),I=n(z,p+y,c);t.eaveClay.quad(A,G,j,I);const _=n(z,p+y-.032,c),E=n(w,p+P-.032,c);t.eaveClay.quad(E,_,I,j),t.painted.quad(u(w),u(z),_,E),!b&&!k&&t.painted.quad(u(z),i(z),A,I),b===16&&k===5&&t.painted.quad(i(w),u(w),j,G)}}}function X4(t,o,e){const n=qo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,f=mh.some(({facade:m})=>[o.p,o.q].every(([g,v])=>m.some(([l,c])=>Math.hypot(g-l,v-c)<.001))),h=o.H>4.5;for(let m=0;m<s;m++){const g=a*(m+.5),v=e(),l=v<.62&&e()<.55;if(!f&&v<.62?(ms(t,n,g,.8,1,2),l?(Ao(t,n,g-.41,g-.01,1.01,1.99,.03,t.shutterG),Ao(t,n,g+.01,g+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,n,g-.98,g-.56,1.01,1.99,0,t.shutterG),Ao(t,n,g+.56,g+.98,1.01,1.99,0,t.shutterG))):!f&&v<.8&&(ms(t,n,g,.5,1.45,1.95),yc(t,n,g,.5,1.45,1.95,.1)),h&&e()<.85){const c=e()<.5;hd(o.p,o.q)||(ms(t,n,g,.8,3.55,4.75),c?(Ao(t,n,g-.98,g-.56,3.56,4.74,0,t.shutterG),Ao(t,n,g+.56,g+.98,3.56,4.74,0,t.shutterG)):(Ao(t,n,g-.41,g-.01,3.56,4.74,.03,t.timber),Ao(t,n,g+.01,g+.41,3.56,4.74,.03,t.timber)))}e()<.3&&ld(t,n,g+.9,.3)}r>3&&e()<.6&&Qi(t,n,r-.25,o.H)}function Z4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function K4(t,o,e,n){ms(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function J4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,f=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:f,hanging:!1})}function Q4(t,o,e,n,r,s){const{at:a,y:f}=Lr.lamp,h=f-.12,m=f+.27,g=qo(o),v=(w,y,P)=>[o.p[0]+o.d[0]*(a+w)+o.n[0]*y,P,o.p[1]+o.d[1]*(a+w)+o.n[1]*y],[l,,c]=v(0,s,h);g(t.ironB,a-.05,a+.05,0,.025,h-.32,h-.035),g(t.ironB,a-.014,a+.014,.022,s+.012,h-.109,h-.085);const d=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([w,y])=>new at(...v(0,w,h+y)));Q0.push(new kn(new Ws(d),24,.011,6,!1)),Q0.push(_s([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,h-.104,c));const p=new Fe,i=(w,y)=>[v(-w,s-w,y),v(w,s-w,y),v(w,s+w,y),v(-w,s+w,y)],u=i(.079,h),b=i(.142,m),x=i(.167,m+.03),S=i(.063,m+.164);for(let w=0;w<4;w++){const y=(w+1)%4;p.quad(u[w],u[y],b[y],b[w]),t.ironB.quad(x[w],x[y],S[y],S[w]);const P=new ah(new at(...u[w]),new at(...b[w]));Q0.push(new kn(P,1,.012,6,!1))}for(const[w,y,P]of[[.092,h-.026,h],[.17,m,m+.03],[.066,m+.164,m+.195]])g(t.ironB,a-w,a+w,s-w,s+w,y,P);Q0.push(_s([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,m+.195,c));const k=new d0(p.build(),Ue({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new d0(_s([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,h,c,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:l,y:h+.11,z:c,hanging:!1})}const t6=k3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function tl({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function e6(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function dd(t,o,e,n){const r=(s,a)=>new at(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),f=new Ws([r(0,-.094),a,r(0,.094)]);Q0.push(new kn(f,2,.008,6,!1))}}function o6(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function s6(t,o,e){const n=Po,r=n+2.035,s=.6,a=.495,f=.58,h=(v,l,c)=>[o.p[0]+v*o.d[0]+l*o.n[0],c,o.p[1]+v*o.d[1]+l*o.n[1]],m=(v,l,c,d,p)=>t.painted.quad(h(v,c,p),h(v,d,p),h(l,d,p),h(l,c,p)),g=t.timberDark.seed;for(const v of[.4,2.3]){const l=Math.min(Math.max(v,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,r),t.timberDark.seed=10;for(const d of[-1,1]){const p=l+d*a*.5;Ao(t,e,p-a*.5+.004,p+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,p-.242,p+.242,.058,.069,n+.87,n+.928);const i=l+d*(a+f)*.5;e(t.painted,i-.0425,i+.0425,-.006,.11,n,r+.075)}e(t.painted,l-f,l+f,-.006,.132,n,n+.025);const c=d=>r-.105*((d-l)/a)**2;for(let d=0;d<16;d++){const p=l-a+d*a/8,i=p+a/8,u=c(p),b=c(i);t.painted.quad(h(i,.11,b),h(p,.11,u),h(p,.11,r+.075),h(i,.11,r+.075)),t.painted.quad(h(i,.11,b),h(i,0,b),h(p,0,u),h(p,.11,u))}e(t.painted,l-f,l+f,-.006,.145,r+.075,r+.115),m(l-f,l+f,.11,.145,r+.075)}t.timberDark.seed=g}const el=bn.find(t=>t.id==="6165501UF1366N_part5").ring,Ur=el.slice(38,42),ga=bn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Mc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function n6(t){for(let o=32;o<=36;o++)if(Mc(t.p,el[o])&&Mc(t.q,el[o+1]))return!0;return!1}const fd=3.26;function a6(t,o){const e=fd,n=e+.14,r=(i,u)=>{const b=Math.hypot(u[0]-i[0],u[1]-i[1]),x=[(u[0]-i[0])/b,(u[1]-i[1])/b],S=[x[1],-x[0]];return{p:i,q:u,d:x,n:S,len:b,H:o,kind:"pool"}},[s,a,f,h]=Ur;for(const i of[r(s,a),r(a,f),r(f,h)])t.stucco.quad([i.q[0],e,i.q[1]],[i.p[0],e,i.p[1]],[i.p[0],o,i.p[1]],[i.q[0],o,i.q[1]]),Or(t,i);const m=r(a,f),g=qo(m),v=(i,u)=>[a[0]+i*m.d[0]+u*m.n[0],a[1]+i*m.d[1]+u*m.n[1]],l=(i,u,b)=>{const[x,S]=v(i,u);return[x,b,S]},c=(i,u,b,x,S,k)=>i.quad(l(u,x,k),l(u,S,k),l(b,S,k),l(b,x,k)),d=[s,a,f,h,v(4.18,1.94),v(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let i=3;i<d.length;i++){const[u,b]=d[i],[x,S]=d[(i+1)%d.length];t.painted.quad([u,e,b],[x,e,S],[x,n,S],[u,n,b])}const p=(i,u,b,x,S)=>{const k=(A,G,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,E])=>[i.p[0]+_*i.d[0]+E*i.n[0],G,i.p[1]+_*i.d[1]+E*i.n[1]]),z=k(u,e-.72,x+.021,x+.067),w=k(b,e,S-.021,S),y=t.timberDark,P=k(u,e-.774,x,x+.067);qo(i)(y,u-.036,u+.036,x,x+.067,e-.774,e-.72),y.quad(P[0],P[3],P[2],P[1]),y.quad(z[0],z[3],z[2],z[1]),y.quad(w[0],w[1],w[2],w[3]);for(let A=0;A<4;A++){const G=(A+1)%4;y.quad(z[A],z[G],w[G],w[A])}};p(r(ga[1],ga[2]),.0625,.306,.11,.173),p(r(ga[2],ga[3]),1.24,1.046,0,.203),g(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const i of[1,2.8]){const u=n+2.04;g(t.timberDark,i-.47,i+.47,-.003,.027,n,u);for(const b of[-1,1]){const x=i+.235*b;Ao(t,g,x-.231,x+.231,n+.015,u-.012,.026,t.timberDark),g(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const S=i+b*.5;g(t.painted,S-.03,S+.03,0,.081,n,u+.06)}g(t.painted,i-.47,i+.47,0,.081,u,u+.06),c(t.painted,i-.47,i+.47,.027,.081,u)}pd(t,m,n,1.82,.18,[.3,2,3.81])}function pd(t,o,e,n,r,s){const a=qo(o),f=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],h=(S,k,z,w,y,P)=>S.quad(f(k,w,P),f(k,y,P),f(z,y,P),f(z,w,P)),m=e+2.08,g=e+2.7,v=e+2.22,l=n+.24,c=S=>g+(v-g)*S/l,d=e+.055,p=e+.83;for(const S of s)a(t.timberDark,S-.053,S+.053,n-.053,n+.053,e,m);const i=(S,k,z,w)=>{for(const y of[d,p])a(t.timberDark,S,k,z,w,y,y+.053),h(t.timberDark,S,k,z,w,y);for(let y=1;y<=9;y++){const P=w-z>k-S?(S+k)/2:S+(k-S)*y/10,A=w-z>k-S?z+(w-z)*y/10:(z+w)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,d+.053,p)}};for(let S=1;S<s.length;S++)i(s[S-1]+.053,s[S]-.053,n-.032,n+.032);for(const S of[s[0],s[2]])i(S-.032,S+.032,0,n-.053);const u=r+18*.21,b=S=>c(S)-.08,x=(S,k,z,w,y,P,A)=>{const G=[[k,w],[z,w],[z,y],[k,y]],j=G.map(([E,T])=>f(E,T,P(T))),I=G.map(([E,T])=>f(E,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let E=0;E<4;E++){const T=(E+1)%4;_.quad(I[E],I[T],j[T],j[E])}};x(t.roof,r,u,0,l,c,b),x(t.timberDark,r,u,n-.07,n+.07,b,()=>m);for(let S=0;S<7;S++){const k=s[0]+(s[2]-s[0])*S/6,z=w=>b(w)-.082;x(t.timber,k-.043,k+.043,0,n-.07,b,z),x(t.timber,k-.043,k+.043,n+.07,l-.018,b,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=l+.096+.008*Math.sin(4.1*S),w=(y,P,A=0)=>{const G=Math.PI*y/8;return f(k-(.098-A)*Math.cos(G),P,c(P)-.012+(.089-A)*Math.sin(G))};for(let y=0;y<8;y++){const P=w(y,z),A=w(y+1,z),G=w(y,z,.021),j=w(y+1,z,.021),I=l-.25;t.eaveClay.quad(w(y,I),w(y+1,I),A,P),t.eaveClay.quad(G,j,w(y+1,I,.021),w(y,I,.021)),t.eaveClay.quad(P,A,j,G),t.eaveClay.quad(w(y,I,.021),w(y+1,I,.021),w(y+1,I),w(y,I))}for(const y of[0,8]){const P=w(y,z),A=w(y,z,.021),G=w(y,l),j=w(y,l,.021);y===0?t.eaveClay.quad(G,P,A,j):t.eaveClay.quad(j,A,P,G)}}}function _i(t){const[,o]=co.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function r6(t,o){const e=qo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const f=(h,m)=>[o.p[0]+h*o.d[0]+m*o.n[0],n-.15,o.p[1]+h*o.d[1]+m*o.n[1]];t.painted.quad(f(s,0),f(s,r),f(a,r),f(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const h of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ms(t,e,h,.79,n,n+2.05);for(const m of[-1,1]){const g=h+m*.39;e(t.timberDark,g-.032,g+.032,0,.089,n,n+2.06)}e(t.timberDark,h-.02,h+.02,.025,.083,n,n+2.03),e(t.timberDark,h-.38,h+.38,.025,.083,n+.94,n+.98)}pd(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Cc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function c6(t,o,e,n){const r=Po,s=2.91,a=.715,f=.935,h=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*c,d,o.p[1]+o.d[1]*(n+l)+o.n[1]*c],m=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=n-a+l*a/2;Ao(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=m;for(const l of[-1,1]){const c=n+l*a,d=n+l*f;e(t.painted,Math.min(c,d),Math.max(c,d),-.006,.345,r,3)}const g=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const c=a*(l/8-1),d=a*((l+1)/8-1),p=g(c),i=g(d);t.painted.quad(h(d,.345,i),h(c,.345,p),h(c,.345,3),h(d,.345,3)),t.painted.quad(h(d,.345,i),h(d,0,i),h(c,0,p),h(c,.345,p))}const v=(l,c,d,p)=>{e(t.painted,n-l,n+l,0,c,d,p),t.painted.quad(h(-l,0,d),h(-l,c,d),h(l,c,d),h(l,0,d))};v(1.04,.915,3,3.105),v(1.165,1.018,3.105,3.18)}function i6(t,o,e,n){if(!Cc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const l of[-1,1]){const c=n+l*.212;Ao(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*d,c,o.p[1]+o.d[1]*(n+l)+o.n[1]*d],f=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),d=.85*((l+1)/13-.5),p=f(c),i=f(d);t.painted.quad(a(d,i,.17),a(c,p,.17),a(c,s,.17),a(d,s,.17)),t.painted.quad(a(d,i,.17),a(d,i,0),a(c,p,0),a(c,p,.17))}const h=(l,c,d,p)=>{e(t.painted,n-l,n+l,0,c,d,p),t.painted.quad(a(-l,d,0),a(-l,d,c),a(l,d,c),a(l,d,0))};h(.61,.25,s+.17,s+.228),h(.533,.182,s+.228,s+.352),h(.688,.32,s+.352,s+.422);const m=(l,c,d)=>[a(-l,d,0),a(l,d,0),a(l,d,c),a(-l,d,c)],g=m(.56,.226,s+.422),v=m(.406,.136,s+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(g[l],g[c],v[c],v[l])}t.painted.quad(v[0],v[1],v[2],v[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)dd(o,n-.91+l*.12,3.755,.91)}function l6(t,o){const e=co.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=qo(o),r=o.len/2,s=o.len*75/328,a=(l,c,d)=>[o.p[0]+o.d[0]*l+o.n[0]*c,d,o.p[1]+o.d[1]*l+o.n[1]*c],f=Po,h=f+e.height+e.drop,m=h+.17,g=Math.min(o.H-.35,5.54);for(const[l,c]of[[f,h-.44],[m,g]]){n(t.timberDark,r-s,r+s,-.01,.024,l,c+.105);for(let b=0;b<4;b++){const x=r-s+b*s/2;Ao(t,n,x+.005,x+s/2-.005,l,c,.022)}for(const b of[-1,1]){const x=r+b*(s+.105);n(t.painted,x-.105,x+.105,-.01,.155,l,c+.12)}const d=s+.21,p=b=>c+.095*(1-((b-r)/d)**2),i=l===m?.32:.21,u=l===m?.224:.2;for(let b=0;b<16;b++){const x=r-d+b*d/8,S=x+d/8,k=p(x),z=p(S),w=t.painted;w.quad(a(S,.16,z),a(x,.16,k),a(x,.16,k+.15),a(S,.16,z+.15)),w.quad(a(S,.16,z),a(S,0,z),a(x,0,k),a(x,.16,k)),w.quad(a(S,i,z+.15),a(x,i,k+.15),a(x,i,k+u),a(S,i,z+u)),w.quad(a(S,i,z+u),a(x,i,k+u),a(x,0,k+u),a(S,0,z+u)),w.quad(a(S,i,z+.15),a(S,.16,z+.15),a(x,.16,k+.15),a(x,i,k+.15))}for(const b of[-1,1]){const x=r+b*d;if(l===m){const S=(k,z,w)=>{const[y,P]=b>0?[0,k]:[k,0];t.painted.quad(a(x,y,z),a(x,P,z),a(x,P,w),a(x,y,w))};S(.16,c,c+.15),S(i,c+.15,c+u)}else n(t.painted,x-.006,x+.006,0,.21,c,c+.2)}}const v=(l,c,d,p,i,u,b)=>{n(l,c-d,c+d,p,i,u,b),l.quad(a(c-d,p,u),a(c-d,i,u),a(c+d,i,u),a(c+d,p,u))};for(const l of[-1,1]){const c=r+l*(s+.105),d=f+1.69;v(t.painted,c,.045,.15,.182,d-.02,d+.22),v(t.painted,c,.017,.18,.3,d+.18,d+.21),v(t.painted,c,.018,.271,.303,d+.14,d+.19),v(t.painted,c,.087,.202,.372,d+.112,d+.15),v(t.pane,c,.062,.225,.349,d-.107,d+.112);for(const p of[-1,1])for(const i of[-1,1]){const u=.287+i*.063;v(t.painted,c+p*.063,.009,u-.009,u+.009,d-.107,d+.112)}v(t.painted,c,.078,.21,.364,d-.14,d-.107),v(t.painted,c,.024,.263,.311,d-.19,d-.14)}v(t.painted,r,s+.26,-.01,.275,m-.1,m);for(const l of[m+.06,m+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const d=r+c*(s+.07);n(t.ironB,d-.012,d+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=r+l*s/8;n(t.ironB,c-.009,c+.009,.219,.237,m,m+.78),l%2===0&&Math.abs(l)<8&&dd(o,c,m+.39,.228)}}function h6(t){const o=co.arches.find(S=>S.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),f=a/2,h=o.depth/2,m=(r-e)/a,g=(s-n)/a,v=(f*f+o.rise*o.rise)/(2*o.rise),l=S=>o.height+o.rise-v+Math.sqrt(v*v-S*S),c=(m*(-184.11-r)+g*(4.2-s))/(-g*(-184.11-r)+m*(4.2-s)),d=S=>Math.max(-h,(S-f+.002)/c),p=(S,k,z)=>[e+m*(S+f)-g*k,z,n+g*(S+f)+m*k],i=t.painted,u=S=>[p(S,d(S),l(S)),p(S,h,l(S)),p(S,h,l(S)-.04),p(S,d(S),l(S)-.04)],b=Array.from({length:33},(S,k)=>a*k/32-f);b.push(f-.002-h*c),b.sort((S,k)=>S-k);let x=u(-f);i.quad(x[3],x[2],x[1],x[0]);for(const S of b.slice(1)){const k=u(S);for(let z=0;z<4;z++){const w=(z+1)%4;i.quad(x[z],x[w],k[w],k[z])}x=k}i.quad(x[0],x[1],x[2],x[3]);for(const S of[-1,1]){const k=S*(f-.05),z=.037,w=[[-z,-z],[-z,z],[z,z],[z,-z]],y=w.map(([A,G])=>p(k+A,G,-.03)),P=w.map(([A,G])=>p(k+A,G,l(k+A)-.035));for(let A=0;A<4;A++){const G=(A+1)%4;i.quad(y[A],y[G],P[G],P[A])}i.quad(P[0],P[1],P[2],P[3])}}function Gi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=co.awnings.find(b=>b.id===n),[s,a]=r.wall,f=Math.hypot(a[0]-s[0],a[1]-s[1]),h=[(a[0]-s[0])/f,(a[1]-s[1])/f],m=r.out,g=qo({p:s,d:h,n:m}),v=o||e?r.depth:Math.min(1.85,r.depth),l=(o?Po:1.22-.82)+r.height+r.drop,c=l-r.drop*v/r.depth,d=new Fe,p=(b,x,S)=>[s[0]+h[0]*b+m[0]*x,S,s[1]+h[1]*b+m[1]*x],i=p(0,v,c),u=p(f,v,c);if(d.quad(i,u,p(f,0,l),p(0,0,l)),o){const x=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=f*S/120,z=f*(S+1)/120;d.quadUV(p(k,v,c-x(S)),p(z,v,c-x(S+1)),p(z,v,c),p(k,v,c),[k,-x(S)],[z,-x(S+1)],[z,0],[k,0])}}else d.quad(p(0,v,c-.22),p(f,v,c-.22),u,i);g(t.painted,0,f,-.018,.065,l-.055,l+.028),g(t.painted,0,f,v-.072,v+.008,c-.04,c+.02);for(const b of[.06,f-.06])g(t.ironB,b-.014,b+.014,-.01,.046,c-.04,l),g(t.ironB,b-.014,b+.014,.045,v-.06,c-.035,c-.008);return d}function ud(t,o,e,n,r,s,a,f){for(const d of[e,n-.05])o(f,d,d+.05,a,a+.035,r,s);for(const d of[r,s-.06])o(f,e+.05,n-.05,a,a+.035,d,d+.06);const h=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,m=e+.046,g=n-.046,v=(d,p,i)=>[t.p[0]+d*t.d[0]+(a+p)*t.n[0],i,t.p[1]+d*t.d[1]+(a+p)*t.n[1]],l=Math.round((s-r-.12)/.055),c=(s-r-.12)/l;for(let d=0;d<l;d++){const p=r+.06+d*c,i=[[.033,p],[.011,p+c],[.002,p+c],[.024,p]];for(let u=0;u<4;u++){const[b,x]=i[u],[S,k]=i[(u+1)%4],z=h?m:g,w=h?g:m;f.quad(v(z,b,x),v(w,b,x),v(w,S,k),v(z,S,k))}}}function d6(t,o,e){const[n,r]=co.awnings.find(m=>m.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,f=Zn,h=f+2.21;e(t.glass,s-a,s+a,-.01,.012,f,h),e(t.timberDark,s-.028,s+.028,.008,.052,f,h),e(t.timberDark,s-a,s+a,.008,.05,f,f+.095),e(t.timberDark,s-a,s+a,.008,.05,h-.074,h),e(t.painted,s-a-.08,s+a+.08,-.008,.135,f,f+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,h,h+.093);for(const m of[-1,1]){const g=s+m*a;e(t.timberDark,g-.04,g+.04,-.008,.077,f+.03,h);const v=g-m*.05;e(t.timber,v-.012,v+.012,.01,.038,f+.095,h-.074),e(t.timberDark,v-.009,v+.009,.037,.048,f+.095,h-.074);const l=g+m*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,f+.05,h-.02),ud(o,e,l-.184,l+.184,f+.05,h-.02,.022,t.timber);for(const c of[f+.26,h-.26])e(t.ironB,g-.054,g+.054,.036,.086,c,c+.047)}}function f6(t,o,e,n,r){const s=a=>{const f=a.map(([c,d,p])=>{const i=(u,b)=>[o.p[0]+o.d[0]*(e+u)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+u)+o.n[1]*b];return[i(d,p),i(-d,p),i(-d,-.008),i(d,-.008)]}),h=t.painted,[m,g,v,l]=f[0];h.quad(l,v,g,m);for(let c=1;c<f.length;c++){const d=f[c-1],p=f[c];for(let i=0;i<3;i++)h.quad(d[i],d[i+1],p[i+1],p[i])}h.quad(...f[f.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function p6(t,o,e,n){const r=qo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,f=(o.p[1]+o.q[1])/2,h=t6.some(({box:[l,c,d,p],facing:i})=>a>=l&&a<=d&&f>=c&&f<=p&&i[0]*o.n[0]+i[1]*o.n[1]>.5),m=Math.max(1,Math.floor((s-.6)/2.5)),g=s/m,v=o.H>4.5;for(let l=0;l<m;l++){const c=g*(l+.5),d=tl(o),p=l===0&&d?3.62:3.4,i=o6(o),u=o.kind==="pool"&&Cc(o),b=d&&l===0||i||u?es([...Object.values(t).map(k=>k.idx),Q0]):void 0,x=e();if(x<.42?(ms(t,r,c,.95,.85,1.95),e()<.6&&(Ao(t,r,c-.46,c-.01,.86,1.94,.008),Ao(t,r,c+.01,c+.46,.86,1.94,.008)),yc(t,r,c,.95,.85,1.95,.26),e()<.5&&ld(t,r,c+.85,.32)):x<.62?O4(t,r,c,e()<.5?1:1.4,e):x<.78&&(ms(t,r,c,.6,1.25,1.85),yc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!h&&!i){const k=Math.min(1,g*.42);B4(t,o,c-k,c+k,2.45,1.15)}b&&(b(),u?c6(t,o,r,c):i?s6(t,o,r):d6(t,o,r));const S=d||i?es([...Object.values(t).map(k=>k.idx),Q0]):void 0;if(v&&o.kind==="pool"&&e()<.5)h?ms(t,r,c,.85,p,5.45):$4(t,o,c,3.3,Math.min(1.9,g*.8));else if(v){const k=e();if(k<.55){ms(t,r,c,.9,3.55,4.85);const z=V2(e)*1.3+.15,w=V2(e)*1.3+.15;F2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),F2(t,o,c+.58,.46,3.55,4.85,w,1)}else k<.75?h?ms(t,r,c,.85,p,5.45):K4(t,r,c,3.3):k<.85&&(ms(t,r,c,.9,3.55,4.85),Ao(t,r,c-.46,c-.01,3.56,4.84,.06),Ao(t,r,c+.01,c+.46,3.56,4.84,.06))}if(S==null||S(),v&&d&&l!==1){const k=l===0?s*39/355:.75,z=p+1.24;ms(t,r,c,k*2,p,z);for(const w of[-1,1])if(l===0){for(const P of[0,1]){const A=c+w*(P*k/2+.006),G=c+w*((P+1)*k/2-.006);ud(o,r,Math.min(A,G),Math.max(A,G),p+.012,z-.005,.026,t.timberDark)}const y=c+w*k;r(t.timberDark,Math.min(c,y),Math.max(c,y),.056,.071,p+.58,p+.64)}else{const y=c+w*(k+.12),P=y+w*.32;r(t.timberDark,Math.min(y,P),Math.max(y,P),-.005,.012,p,z),Ao(t,r,Math.min(y,P),Math.max(y,P),p,z,.012,t.timberDark)}l===2&&f6(t,o,c,p,z)}v&&o.kind==="pool"&&i6(t,o,r,c),l%3===1&&e()<.7&&J4(t,r,Math.min(s-.3,c+g*.5),2.25,n,o)}s>3&&e()<.75&&Qi(t,r,.25,o.H),s>7&&e()<.5&&Qi(t,r,s-.25,o.H)}function V2(t){return t()}function Or(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function x1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,f=(d,p)=>[o.p[0]+o.d[0]*d+o.n[0]*p,o.p[1]+o.d[1]*d+o.n[1]*p],h=f(-.05,.55),m=f(o.len+.05,.55),g=f(o.len+.05,-r),v=f(-.05,-r),l=Math.hypot(.55+r,s);t.roof.quadUV([h[0],a,h[1]],[m[0],a,m[1]],[g[0],a+s,g[1]],[v[0],a+s,v[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([m[0],a-.05,m[1]],[h[0],a-.05,h[1]],[v[0],a+s-.05,v[1]],[g[0],a+s-.05,g[1]]),t.soffit.quad([h[0],a-.05,h[1]],[m[0],a-.05,m[1]],[g[0],a+s-.05,g[1]],[v[0],a+s-.05,v[1]]);const c=qo(o);for(let d=.18;d<o.len-.1;d+=.5)c(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,p]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let i=.1;i<0;i+=.21){const u=new Lo(.036,.04,.05,12,1,!1);u.rotateX(Math.PI/2),u.rotateY(Math.atan2(o.n[0],o.n[1])),u.translate(d+o.d[0]*i-o.n[0]*.028,a+.018,p+o.d[1]*i-o.n[1]*.028),Va.push(u)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const d of[-.05,o.len+.05]){const p=f(d,.55),i=f(d,-r);t.stucco.quad([p[0],a-.05,p[1]],[i[0],a-.05,i[1]],[i[0],a+s-.03,i[1]],[p[0],a-.03,p[1]]),t.stucco.quad([p[0],a-.03,p[1]],[i[0],a+s-.03,i[1]],[i[0],a-.05,i[1]],[p[0],a-.05,p[1]])}}function ra(t,o,e,n,r,s,a,f){const h=new dn;h.moveTo(-e,n),h.lineTo(-s,n),h.lineTo(-s,a),h.absarc(0,a,s,Math.PI,0,!0),h.lineTo(s,n),h.lineTo(e,n),h.lineTo(e,r),h.lineTo(-e,r),h.lineTo(-e,n);const m=new jn(h,{depth:f,bevelEnabled:!1,curveSegments:28}),[g,v]=pt(t,o,0),l=new H0().makeBasis(new at(t.az,0,-t.ax),new at(0,1,0),new at(t.ax,0,t.az));return l.setPosition(g,0,v),m.applyMatrix4(l),m}function c0(t,o,e,n,r,s,a,f){const[h,m]=pt(o,(e+n)/2,(r+s)/2);t.obox(h,m,o.ax,o.az,n-e,s-r,a,f)}function u6(t){const e=new Fe,n=new So;n.name="architecture";const r=new Fe,s={stucco:new Fe,painted:new Fe,glass:new Fe,timber:new Fe,timberDark:new Fe,ironG:new Fe,ironB:new Fe,terra:new Fe,eaveClay:new Fe,roof:new Fe,lantern:new Fe,ceramic:new Fe,rubber:new Fe,soffit:new Fe,pane:new Fe,awning:new Fe,shutterG:new Fe,coir:new Fe,hose:new Fe},a=[],f=[],h=[],m=[],g=i0(U0.origin,U0.along),v=[];Q0=[],Va=[];const l=F4();for(const et of s5)l.push([Oo(et)]);l.push([Oo(Hu)]);const c=bn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[Oo(et.ring),...et.holes.map(Oo)]);let d=[];try{d=Ti.difference(Ti.union(c[0],...c.slice(1)),...l)}catch(et){console.warn("pilot: clipping failed",et),d=c.map(kt=>kt)}const p=(et,kt)=>{for(const ut of bn)if(B0(et,kt,ut.ring)){const It=fn(ut.id)/4294967296;return ut.floors>=2?5.75+It*.5:ut.floors===1?3.15+It*.3:2.6}return 5.9};for(const et of d){const kt=et[0];if(Math.abs(Vo(kt))<1.5)continue;let ut=0,It=0;for(const oe of kt)ut+=oe[0],It+=oe[1];ut/=kt.length,It/=kt.length;let Nt=p(ut,It);if(!B0(ut,It,kt)){const oe=kt[0],pe=kt[1];Nt=p((oe[0]+pe[0])/2+.01,(oe[1]+pe[1])/2+.01)}s.stucco.seed=fn(String(ut.toFixed(1)))%997/997;const Lt=Yt(fn(ut.toFixed(1)+"/"+It.toFixed(1)))()<.62,Ft=et.map((oe,pe)=>{const ue=oe.slice(0,-1),Be=Vo(ue);return(pe===0?Be>0:Be<0)?ue:ue.slice().reverse()}),ne=Ft[0],Jt=ne.findIndex(oe=>Mc(oe,Ur[0])),re=Jt>=0&&[...ga,Ur[3]].every((oe,pe)=>Mc(oe,ne[(Jt+pe)%ne.length]));re&&a6(s,Nt);for(const oe of Ft)for(let pe=0;pe<oe.length;pe++){const ue=re&&oe===ne&&(pe-Jt+oe.length)%oe.length<ga.length,Be=ue?fd:Nt,we=oe[pe],Qt=oe[(pe+1)%oe.length],Le=Qt[0]-we[0],e0=Qt[1]-we[1],Ke=Math.hypot(Le,e0);if(Ke<.05)continue;const v0=[Le/Ke,e0/Ke],se=[v0[1],-v0[0]],[be,Ee]=ve(bo,(we[0]+Qt[0])/2,(we[1]+Qt[1])/2),ke=be>-2&&be<32&&Math.abs(Ee)<12?r:s.stucco,Re=hd(we,Qt),Ie=$u(we,Qt,Nt),Te=nd(we,Qt),We=Xu(we,Qt),Je=We!=="open"?We==null?void 0:We.wall:void 0,Ce=ad(we,Qt)??(We!=="open"?We==null?void 0:We.front:void 0);if(Je){const[s0,r0]=Je,y0=Math.hypot(r0[0]-s0[0],r0[1]-s0[1]),Qe=[(r0[0]-s0[0])/y0,(r0[1]-s0[1])/y0],I0={p:s0,d:Qe,n:[Qe[1],-Qe[0]],len:y0,H:Nt};C2(s,I0,Ce,f),Or(s,I0)}else We==="open"||(Ce?C2(s,{p:we,d:v0,n:se,len:Ke,H:Nt},Ce,f):Re?H4(s,{p:we,d:v0,n:se,len:Ke,H:Nt},Re==="loggia"):!Ie&&Te!=="traced"&&ke.quad([Qt[0],-.02,Qt[1]],[we[0],-.02,we[1]],[we[0],Be,we[1]],[Qt[0],Be,Qt[1]],0,-.02));const Oe=(we[0]+Qt[0])/2+se[0]*.5,Pt=(we[1]+Qt[1])/2+se[1]*.5;if(n5(Oe,Pt))continue;let Xt="back";for(const s0 of vs)Mn(s0,Oe,Pt).d<s0.front+.6&&(Xt="lane");Oe>x0.x0&&Oe<x0.x1&&Pt>x0.z0&&Pt<x0.z1&&(Xt="pool");{const s0=Pt>68?Ui:$i,r0=s0[0]-Oe,y0=s0[1]-Pt,Qe=Math.hypot(r0,y0);Xt==="back"&&Qe<30&&(r0*se[0]+y0*se[1])/Qe>.55&&Ke>2.5&&(Xt="pool")}const ze=ss(Ho[0],Oe,Pt,.6)||ss(Ho[1],Oe,Pt,.8)||ss(Ho[3],Oe,Pt,.8);ze&&(Xt="back");const me=W3(Oe,Pt)||Ie||Te==="traced"||Je||We==="open"?es([...Object.values(s).map(s0=>s0.idx),Q0,Va,f]):void 0,de={p:we,q:Qt,d:v0,n:se,len:Ke,H:Nt,kind:Xt};let a0=.2;{const s0=(we[0]+Qt[0])/2,r0=(we[1]+Qt[1])/2;for(;a0<8&&B0(s0-se[0]*a0,r0-se[1]*a0,kt);)a0+=.2}if(Xt==="back"&&!ze&&oe===Ft[0]&&Ke>2.4){const s0=(we[0]+Qt[0])/2+se[0]*1.6,r0=(we[1]+Qt[1])/2+se[1]*1.6;let Qe=s0>A1.x0-12&&s0<A1.x1+12&&r0>A1.z0-12&&r0<A1.z1+12&&!N2(d,s0,r0);for(const I0 of Ho)ss(I0,s0,r0,.6)&&(Qe=!1);Qe&&X4(s,de,Yt(fn("b"+we[0].toFixed(2)+","+we[1].toFixed(2))))}if(e6(de))l6(s,de),h.push({p:we,q:Qt,n:se,top:Math.min(Nt,3.2)});else if(Xt==="lane"||Xt==="pool"){const s0=Yt(fn(we[0].toFixed(2)+","+we[1].toFixed(2))),r0=Ce||_i(de)?es([...Object.values(s).map(y0=>y0.idx),Q0,f]):void 0;p6(s,de,s0,f),r0==null||r0(),_i(de)&&(ms(s,qo(de),de.len/2,1.7,Zn,Zn+2.19),r6(s,de)),s0()<.35&&Ke>2&&h.push({p:we,q:Qt,n:se,top:Math.min(Nt,3.2),hidden:!!Ce||!!We,shadeHost:tl(de)})}ue||oe!==Ft[0]||(Te||We||_i(de)||tl(de)||n6(de)||Cc(de)?Or(s,de):Lt||Xt==="lane"||Xt==="pool"?Ke>.8&&x1(s,de,a0/2-.05):Re==="loggia"?Y4(s,de):Ke>.3&&Or(s,de)),me==null||me()}if(Lt&&Math.abs(Vo(kt))>28&&B0(ut,It,kt)){const oe=Yt(fn("ch"+ut.toFixed(1))),pe=ut+(oe()-.5)*1.5,ue=It+(oe()-.5)*1.5;B0(pe,ue,kt)&&Z4(s,pe,ue,Nt-.1,1.7+oe()*.5)}try{const oe=re?Ur.slice(0,3).concat([...ne.slice(Jt),...ne.slice(0,Jt)].slice(ga.length)):ne;s.painted.horizontal(oe,Nt,!0,void 0,Ft.slice(1))}catch{}}const i=Me,u=6.15,b=us;s.painted.horizontal(T0(i,0,b,-h0-.26,h0+.26),wn,!1),c0(s.stucco,i,0,b,-h0-.3,h0+.3,wn,u);const{risers:x,rampLength:S,rampAcross:k}=ro.level,z=(et,kt,ut,It)=>{const Nt=T0(i,et,kt,ut,It);for(let Lt=0;Lt<4;Lt++){const[Ft,ne]=Nt[Lt],[Jt,re]=Nt[(Lt+1)%4];s.terra.quad([Ft,0,ne],[Ft,He,ne],[Jt,He,re],[Jt,0,re])}s.terra.horizontal(Nt,0,!1)};z(x[2]+.04,b,-h0,k[0]),z(ro.level.rampLength,b,k[0],h0),z(eo.a0,eo.a1,-eo.hw,eo.hw);const w=He/x.length;for(let et=0;et<2;et++){const kt=x[et];c0(s.painted,i,kt,x[et+1],-h0,k[0],0,(et+1)*w-.03),c0(s.terra,i,kt+.04,x[et+1],-h0,k[0],(et+1)*w-.03,(et+1)*w),c0(s.painted,i,kt,kt+.04,-h0,k[0],(et+1)*w-.03,(et+1)*w+.004)}c0(s.painted,i,x[2],x[2]+.04,-h0,k[0],0,He+.004);{const et=k[0],kt=h0,ut=pt(i,0,et),It=pt(i,0,kt),Nt=pt(i,S,et),Lt=pt(i,S,kt);s.rubber.quad([ut[0],.005,ut[1]],[It[0],.005,It[1]],[Lt[0],He,Lt[1]],[Nt[0],He,Nt[1]]),s.painted.quad([ut[0],0,ut[1]],[Nt[0],0,Nt[1]],[Nt[0],He,Nt[1]],[ut[0],.005,ut[1]])}const y=new Set,P=[];P.push(ra(i,-.3,h0+.3,0,u,h0-.05,1.72,.3)),P.push(ra(i,b-.3,h0+.3,He-.01,u,1.15,He+1.42,.32));for(const[et,kt]of[[b-.36,b-.3],[b+.02,b+.08]])for(const ut of[-1,1]){const It=ut<0?-h0:1.15,Nt=ut<0?-1.15:h0;c0(s.painted,i,et,kt,It,Nt,He+1.37,He+1.45),s.painted.horizontal(T0(i,et,kt,It,Nt),He+1.37,!1)}for(const et of[-1,1])c0(s.painted,i,b-.36,b+.08,et*1.15-.04,et*1.15+.04,He+1.37,He+1.45);for(const et of[-1,1])c0(s.painted,i,-.36,-.28,et*(h0-.05),et*(h0+.3),1.67,1.75);const A=eo;c0(s.stucco,i,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const G=(et,kt,ut,It,Nt,Lt,Ft)=>{const ne=Nt>0?Math.min(ut,A.a1-.205):ut;c0(et,i,kt,ne,A.hw-Nt,A.hw-It,Lt,Ft),Lt>0&&et.horizontal(T0(i,kt,ne,A.hw-Nt,A.hw-It),Lt,!1)},j=.165;G(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[et,kt,ut,It]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Nt=et-kt,Lt=et+kt;G(s.stucco,I,Nt,-j,0,0,3.4),G(s.terra,Nt,Lt,-j,0,0,He+.04);const Ft=new dn;Ft.moveTo(-kt,ut),Ft.quadraticCurveTo(0,ut+2*It,kt,ut),Ft.lineTo(kt,3.4),Ft.lineTo(-kt,3.4),Ft.closePath();const ne=new jn(Ft,{depth:j,bevelEnabled:!1,curveSegments:16}),[Jt,re]=pt(i,et,A.hw);ne.applyMatrix4(new H0().makeBasis(new at(i.ax,0,i.az),new at(0,1,0),new at(i.cx,0,i.cz)).setPosition(Jt,0,re)),P.push(ne);for(let oe=0;oe<8;oe++){const pe=1.38+.084*oe;G(s.ceramic,et-.04,et+.04,-j,-j+.012,pe,pe+.081)}I=Lt}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,I,12.33,-j,0,0,3.4),G(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),G(s.stucco,12.33,12.71,-j,0,0,.82),G(s.stucco,12.33,12.71,-j,0,2.46,3.4),G(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),yc(s,G,12.52,.38,.85,2.43,.095,!0);const _=M1.opening/2+M1.pierWidth/2,E=.075,T=_-M1.pierWidth/2,R=(T+E)/2,q=He+2,W=q-He-.06,C=W/2,F=A.a1;for(const et of[-_,0,_]){const kt=et===0?E:M1.pierWidth/2;c0(s.painted,i,F-.13,F+.13,et-kt,et+kt,He,q),c0(s.painted,i,F-.17,F+.17,et-kt-.04,et+kt+.04,q-.055,q)}const V=(et,kt,ut,It,Nt,Lt,Ft=i)=>{const ne=Jt=>{const re=Math.abs(Jt),oe=re<It?re/It:1+(re-It)/(ut-It);return Nt+Lt*(.74-.26*Math.cos(oe*Math.PI))};for(const Jt of[!1,!0]){const re=new dn,oe=Jt?.36:.28;re.moveTo(-ut,Jt?ne(-ut)-.044:Nt);for(let we=1;we<=24;we++){const Qt=ut*(we/12-1);re.lineTo(Qt,Jt?ne(Qt)-.044:Nt)}for(let we=24;we>=0;we--){const Qt=ut*(we/12-1);re.lineTo(Qt,ne(Qt)-(Jt?0:.044))}re.closePath();const pe=new jn(re,{depth:oe,bevelEnabled:!1}),[ue,Be]=pt(Ft,et-oe/2,kt);pe.applyMatrix4(new H0().makeBasis(new at(-Ft.cx,0,-Ft.cz),new at(0,1,0),new at(Ft.ax,0,Ft.az)).setPosition(ue,0,Be)),P.push(pe)}};V(F,0,A.hw,R,q,.16);for(const et of[-1,1]){const kt=et*R,ut=(T-E)/2,It=kt-.0425,Nt=kt+.0425,Lt=q+.014;c0(s.ironB,i,F-.151,F-.138,It,Nt,Lt,Lt+.08),s.ironB.horizontal(T0(i,F-.151,F-.138,It,Nt),Lt,!1);const Ft=(re,oe,pe,ue)=>c0(s.ironB,i,F-oe,F+oe,kt+re-oe,kt+re+oe,He+pe,He+ue);for(const re of[-1,1]){Ft(re*(ut-.02),.019,.05,W);const oe=re*(ut-.02)*.63;Ft(oe,.011,.05,C-.042),Ft(oe,.011,C+.042,W);const[pe,ue]=pt(i,F,kt+oe),Be=new mn(.045,.01,6,16);Be.rotateY(Math.atan2(-i.cz,i.cx)).translate(pe,He+C,ue),Q0.push(Be),Ft(re*(ut-.02)*.31,.009,.05,W);for(const we of[-1,1]){const Qt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Le,e0])=>{const[Ke,v0]=pt(i,F,kt+re*Le);return new at(Ke,He+C+we*e0,v0)});Q0.push(new kn(new Ws(Qt),14,.007,5,!1))}}Ft(0,.01,.05,W);const ne=kt+et*(ut-.02),Jt=kt-et*(ut-.055);c0(s.ironB,i,F-.041,F+.029,Jt-.05,Jt+.05,He+C-.15,He+C+.025);for(const re of[.17,W-.405]){c0(s.ironB,i,F-.031,F+.031,ne-.049,ne+.049,He+re,He+re+.045);const[oe,pe]=pt(i,F-.028,ne);Q0.push(_s([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,He+re-.02,pe,10))}for(const re of[.05,W-.045])c0(s.ironB,i,F-.034,F+.034,kt-ut,kt+ut,He+re,He+re+.045)}const $=zo,N=He+2.25;for(const et of[-1,1]){const kt=(Nt,Lt,Ft,ne,Jt,re,oe)=>c0(Nt,i,Lt,Ft,et>0?ne:-Jt,et>0?Jt:-ne,re,oe);kt(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,0,N),kt(s.painted,$.a0,$.a1+.3,$.hw-.04,$.hw+.34,N,N+.07),kt(s.painted,$.a0+.3,$.a1-.3,$.path,$.path+.1,He,He+.16);const ut=pt(i,et>0?$.a0+.4:$.a1-.4,et*$.hw),It=pt(i,et>0?$.a1-.4:$.a0+.4,et*$.hw);h.push({p:ut,q:It,n:[-i.cx*et,-i.cz*et],top:N+.05});for(let Nt=$.a0+.6;Nt<$.a1-.4;Nt+=.6){const[Lt,Ft]=pt(i,Nt,et*($.path+$.hw)/2+et*.05);m.push({x:Lt,z:Ft,nx:i.cx*et,nz:i.cz*et,width:$.hw-$.path-.12,lane:"garden",s:Nt})}}for(const et of[-1,1]){const kt=(Nt,Lt,Ft,ne,Jt,re,oe)=>c0(Nt,i,Lt,Ft,et>0?ne:-Jt,et>0?Jt:-ne,re,oe);kt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),kt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),kt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,$.hw,0,6.14),kt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,$.hw,6.14,6.22),kt(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,N+.07,6.14),kt(s.painted,$.a0,$.a1+.3,$.hw-.025,$.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),It=et>0?3.63:3.82;kt(s.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,It,5.25);for(let Nt=0;Nt<2;Nt++){const Lt=ut-.395+.405*Nt;kt(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,It+.04,5.21)}kt(s.terra,ut-.5,ut+.5,A.hw-.2,A.hw,It-.065,It),s.painted.horizontal(T0(i,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),It-.065,!1);for(let Nt=-4;Nt<=4;Nt++)kt(s.ironB,ut+Nt*.11-.009,ut+Nt*.11+.009,A.hw-.168,A.hw-.15,It,It+.88);kt(s.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,It+.88,It+.915);for(const Nt of[ut-.46,ut+.44])kt(s.ironB,Nt,Nt+.02,A.hw-.14,A.hw,It+.88,It+.915)}{const ut=(It,Nt,Lt,Ft,ne,Jt)=>c0(It,i,27.85-Ft,27.85+Ft,-.52+Nt,-.52+Lt,ne,Jt);for(const It of[-1,1]){const Nt=It*.575;ut(s.painted,Math.min(.99*It,1.54*It),Math.max(.99*It,1.54*It),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Ft=Nt+Lt*.135;ut(s.ironB,Ft-.013,Ft+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(s.ironB,Nt-.415,Nt+.415,.021,Lt,Lt+.04);if(It<0)for(let Lt=0;Lt<6;Lt++){const Ft=Nt-.405+Lt*.135;c0(s.timber,i,27.85+.028,27.85+.075,-.52+Ft,-.52+Ft+.133,0,2.3)}}ut(s.painted,-.16,.16,.14,0,2.3),ut(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),c0(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),c0(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=bn.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,kt]=[...H.ring].sort((we,Qt)=>ve(i,...we)[0]-ve(i,...Qt)[0]).slice(0,2).sort((we,Qt)=>ve(i,...we)[1]-ve(i,...Qt)[1]),ut=kt[0]-et[0],It=kt[1]-et[1],Nt=Math.hypot(ut,It),Lt=Nt/2,Ft=i0([(et[0]+kt[0])/2,(et[1]+kt[1])/2],[It,-ut]),ne=(we,Qt,Le,e0,Ke,v0,se)=>c0(we,Ft,Qt,Le,e0,Ke,v0,se),Jt=2.17,re=1.08,oe=4.22,pe=5.7,ue=6.06,Be=2.2;P.push(ra(Ft,0,Lt,0,oe,re,Jt,.32)),ne(s.stucco,.32,Be,-Lt,Lt,Jt+re,ue),s.soffit.horizontal(T0(Ft,.32,Be,-re,re),Jt+re,!1),ne(s.painted,0,.32,-Lt,Lt,pe,ue),ne(s.painted,-.035,.32,-.083,.083,oe,pe),ne(s.painted,-.055,0,-Lt,Lt,pe,pe+.07),ne(s.painted,-.052,0,-Lt,Lt,oe-.1,oe),ne(s.ironB,-.065,0,-.054,.054,3.55,3.92),ne(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ne(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ne(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ne(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const we of[-.092,.092])ne(s.ironB,-.353,-.329,we-.012,we+.012,3.51,3.83);for(const we of[-1,1]){const Qt=(Le,e0,Ke,v0,se,be,Ee)=>ne(Le,e0,Ke,we>0?v0:-se,we>0?se:-v0,be,Ee);Qt(s.stucco,.32,Be,re,Lt,0,Jt+re),Qt(s.painted,0,.32,Lt-.16,Lt,oe,pe),Qt(s.timberDark,.12,.32,.083,Lt-.16,oe,pe);for(let Le=0;Le<3;Le++){const e0=(Lt-.3)/3,Ke=.12+Le*e0;if(Le===2){Qt(s.timberDark,.065,.12,Ke,Ke+e0-.035,oe+.06,pe-.065);for(let v0=0;v0<18;v0++){const se=oe+.092+.074*v0;Qt(s.timber,.043,.065,Ke+.023,Ke+e0-.058,se,se+.042)}}else Qt(s.glass,.1,.12,Ke,Ke+e0-.035,oe+.06,pe-.065);Le<2&&Qt(s.timberDark,.085,.1,Ke,Ke+e0-.035,oe+.67,oe+.703)}}for(const we of[-1,1]){const Qt=we<0?-Lt+.16:.083,Le=we<0?-.083:Lt-.16;ne(s.painted,-.075,.12,Qt,Le,oe,oe+.045),s.painted.horizontal(T0(Ft,-.075,0,Qt,Le),oe,!1)}for(let we=0;we<16;we++){const[Qt,Le]=pt(Ft,-.589,(we-7.5)*Nt/16),e0=new mn(.074,.012,5,9,Math.PI);e0.rotateY(Math.atan2(-Ft.cz,Ft.cx)).translate(Qt,ue-.081,Le),Va.push(e0)}x1(s,{p:kt,d:[-Ft.cx,-Ft.cz],n:[-Ft.ax,-Ft.az],len:Nt,H:ue},1.7)}c0(s.painted,i,$.a1-.032,$.a1+.232,-1.7,$.hw,N,N+.055),z($.a0,$.a1+.3,-1.7,$.hw),c0(s.painted,i,$.a1,$.a1+.2,-1.7,$.hw,He,N),h.push({p:pt(i,A.a0+.2,A.hw),q:pt(i,A.a1-.2,A.hw),n:[-i.cx,-i.cz],top:3.4}),h.push({p:pt(i,A.a1-.2,-A.hw),q:pt(i,A.a0+.2,-A.hw),n:[i.cx,i.cz],top:3.4});const J=[],dt=[],mt=new Fe,Dt=new Fe,Tt=(et,kt,ut,It)=>{const[Nt,Lt]=pt(i,et,kt),Ft=new at(-Math.sign(kt)*i.cx,0,-Math.sign(kt)*i.cz),ne=new Gs().setFromUnitVectors(new at(0,1,0),Ft),Jt=_s([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);J.push(Jt.applyQuaternion(ne).translate(Nt,He+ut,Lt)),J.push(new fa(It,14,10).translate(Nt+.045*Ft.x,He+ut,Lt+.045*Ft.z))};for(const{side:et,along:kt,width:ut,height:It,bays:Nt}of i1){const Lt=(ue,Be,we,Qt,Le,e0,Ke)=>c0(ue,i,Be,we,et*h0-Math.max(et*Qt,et*Le),et*h0-Math.min(et*Qt,et*Le),He+e0,He+Ke),Ft=kt-ut/2,ne=kt+ut/2,Jt=6.55,re=za/2,oe=Nt[0]-re,pe=Nt[1]+re;for(const[ue,Be]of[[0,oe],[Nt[0]+re,Ft-.1],[ne+.1,Nt[1]-re],[pe,Jt-.44],[Jt+.44,b]])Lt(s.painted,ue,Be,-K1-.06,0,-He,2.65);Lt(mt,oe,pe,-.025,.016,-.04,As),Lt(s.painted,Ft-.1,ne+.1,-.3,0,It+.08,2.65),s.painted.horizontal(T0(i,Ft-.1,ne+.1,et*h0,et*(h0+.27)),He+It+.08,!1),Lt(s.terra,Ft-.1,ne+.1,-.26,-.025,0,As);for(const ue of Nt){const Be=ue-re,we=ue+re,Qt=K1,Le=As;Lt(s.terra,Be,we,-Qt-.04,-.025,0,Le);const e0=new dn;e0.moveTo(-re,2.1),e0.quadraticCurveTo(0,2.32,re,2.1),e0.lineTo(re,2.65),e0.lineTo(-re,2.65),e0.closePath();const Ke=new jn(e0,{depth:Qt+.05,bevelEnabled:!1,curveSegments:18}),[v0,se]=pt(i,ue,et*h0+Math.min(et,0)*(Qt+.05));Ke.applyMatrix4(new H0().makeBasis(new at(i.ax,0,i.az),new at(0,1,0),new at(i.cx,0,i.cz)).setPosition(v0,He,se));const be=new d0(Ke,t.painted);be.castShadow=be.receiveShadow=!0,n.add(be);const Ee=et>0&&ue===Nt[1],ke=Ee?s.timberDark:s.timber,Re=(Ie,Te,We,Je,Ce,Oe,Pt)=>Lt(Ie,ue+Te,ue+We,Je-Qt,Ce-Qt,Le+Oe,Le+Pt);Re(s.timberDark,-re,re,-.07,-.015,0,2.14),Re(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ie of[-1,1])Re(s.timberDark,Ie*.438-.023,Ie*.438+.023,-.016,.036,0,2.045),Re(ke,Ie*.373-.036,Ie*.373+.036,.007,.026,.02,1.98);for(const Ie of[.02,.82,1.9])Re(ke,-.34,.34,.007,.026,Ie,Ie+.08);for(let Ie=0;Ie<6;Ie++){const Te=-.33+Ie*.11,We=ke.seed;for(const[Je,Ce]of[[.1,.82],[.9,1.9]])Ee&&(ke.seed=-(Ce-Je)),Re(ke,Te,Te+.106,.008,.017,Je,Ce);ke.seed=We}Re(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ie of[-.11,0,.11]){const[Te,We]=pt(i,ue+Ie,et*(h0+Qt-.034));dt.push(new Lo(.011,.011,.36,10).translate(Te,He+Le+1.36,We));for(const Pt of[1.19,1.53]){const[Xt,ze]=pt(i,ue+Ie,et*(h0+Qt-.023));Q0.push(new fa(.017,10,6).translate(Xt,He+Le+Pt,ze))}const[Je,Ce]=pt(i,ue,et*(h0+Qt-.051)),Oe=new Gs().setFromUnitVectors(new at(0,1,0),new at(i.ax,0,i.az));dt.push(new Lo(.01,.01,.36,10).applyQuaternion(Oe).translate(Je,He+Le+1.36+Ie,Ce))}if(Tt(ue-.32,et*(h0+Qt-.025),Le+.86,.03),Ee)Lt(s.terra,ue-.307,ue+.307,-.82,-.203,Le,Le+.004);else{Lt(s.painted,ue-.37,ue+.37,-.82,-.14,Le,Le+.004);const Ie=(Te,We)=>{const Je=et*(h0+We);Dt.horizontal(T0(i,Te-.035,Te+.035,Je-.035,Je+.035),He+Le+.006,!0,(Ce,Oe)=>{const[Pt,Xt]=ve(i,Ce,Oe);return[.5-et*(Pt-Te)/.07,.5+et*(Xt-Je)/.07]})};for(let Te=0;Te<10;Te++)Ie(ue+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let We=1;We<=8;We++)Ie(ue+Te*.3285,.18+We*.073)}Lt(s.coir,ue-.29,ue+.29,-.81,-.22,Le+.004,Le+.019),Lt(s.painted,Be,Be+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Ft-.1,ne+.1,-.25,-.19,As,It+.08);for(const ue of[Ft-.1,ne])Lt(s.timberDark,ue,ue+.1,-.19,-.135,As,It),Lt(s.timber,ue+.016,ue+.084,-.135,-.128,As,It);Lt(s.timberDark,Ft-.1,ne+.1,-.19,-.135,It,It+.08),Lt(s.timber,Ft-.084,ne+.084,-.135,-.128,It,It+.064);for(const ue of[Ft,kt]){const Be=ue+ut/2;Lt(s.timberDark,ue+.004,Be-.004,-.19,-.16,As+.004,It);for(const[we,Qt]of[[.12,.79],[.9,It-.1]]){const Le=(Ke,v0)=>{const se=ue+.06+Ke,be=Be-.06-Ke,Ee=we+Ke,ke=Qt-Ke,Re=(Te,We)=>{const[Je,Ce]=pt(i,Te,et*(h0+v0));return[Je,He+We,Ce]},Ie=[Re(se,Ee),Re(be,Ee),Re(be,ke),Re(se,ke)];return et===1?Ie.reverse():Ie};let e0=Le(0,.16);for(const[Ke,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const se=Le(Ke,v0);for(let be=0;be<4;++be){const Ee=(be+1)%4;(Ke===.028||Ke===.037?s.timber:s.timberDark).quad(e0[be],e0[Ee],se[Ee],se[be])}e0=se}s.timber.quad(e0[0],e0[1],e0[2],e0[3],ue,we)}}for(const ue of[-.042,.042])for(const Be of[.24,.85,1.81]){const[we,Qt]=pt(i,kt+ue,et*(h0+.154));J.push(_s([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],we,He+Be-.03,Qt,10))}Tt(kt+et*(ut/2-.042),et*(h0+.16),.85,.021),Lt(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),Lt(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(T0(i,Jt-.44,Jt+.44,et*h0,et*(h0+.17)),He+2.08,!1),Lt(s.terra,Jt-.46,Jt+.46,-.25,.065,.96,1),s.terra.horizontal(T0(i,Jt-.46,Jt+.46,et*h0,et*(h0-.065)),He+.96,!1),Lt(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),Ao(s,Lt,Jt-.44,Jt,1,2.08,-.16,s.timberDark),Ao(s,Lt,Jt,Jt+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const ue of[5.575,5.876])Lt(s.painted,ue,ue+.029,0,.019,.17,.45);for(const ue of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,ue,ue+.028);for(let ue=0;ue<10;ue++){const Be=.198+.0224*ue;Lt(s.painted,5.604,5.876,.004,.014,Be,Be+.019)}}const Ct=new d0(Js(dt),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,n.add(Ct);const jt=new d0(Js(J),t.brass);jt.name="elena-brass-knobs",n.add(jt);const Ot=ro.signs[0],[he,Et]=pt(i,Math.min(Ot.along,S-Ot.width/2-.05),h0);v.push({x:he,z:Et,y:He+Ot.up,nx:-i.cx,nz:-i.cz,text:Ot.text.join(" "),w:Ot.width});const ae=ro.hatch;c0(s.painted,i,ae.along-ae.width/2,ae.along+ae.width/2,h0-.025,h0,ae.up-ae.height/2,ae.up+ae.height/2);const xe=new Fe;Ii(s,i,ro.lantern.along,wn,xe);const[ee,Ut]=pt(i,ro.lantern.along,0),Ae=new d0(_s([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ee,wn-.386,Ut,16),t.ceramicWhite);Ae.name="elena-unlit-globe",n.add(Ae);{const et=pt(i,-.3,h0+.3),kt=pt(i,-.3,-h0-.3),ut=kt[0]-et[0],It=kt[1]-et[1],Nt=Math.hypot(ut,It),Lt=[ut/Nt,It/Nt];x1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Nt,H:u})}{const et=ho.gateway,kt=et.opening[1],ut=et.thickness/2,It=new dn;It.moveTo(-kt-.16,0),It.lineTo(-kt,0);const Nt=et.archCrown+.033;It.lineTo(-kt,Nt),It.lineTo(kt,Nt),It.lineTo(kt,0),It.lineTo(kt+.16,0),It.lineTo(kt+.16,et.top-.13),It.quadraticCurveTo(0,et.top+.13,-kt-.16,et.top-.13);const Lt=new jn(It,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(qe.ax,qe.az));const[Ft,ne]=pt(qe,-ut,0);Lt.translate(Ft,0,ne),y.add(Lt),P.push(Lt);const Jt=(se,be,Ee,ke)=>{const Re=new dn,Ie=.145*(se/.98)**2,Te=et.top-.005-Ie-Ee;Re.moveTo(-se,Te),Re.quadraticCurveTo(0,Te+2*Ie,se,Te),Re.lineTo(se,Te+ke),Re.quadraticCurveTo(0,Te+ke+2*Ie,-se,Te+ke);const We=new jn(Re,{depth:2*be,bevelEnabled:!1,curveSegments:24}),[Je,Ce]=pt(qe,-be,0);return We.rotateY(Math.atan2(qe.ax,qe.az)).translate(Je,0,Ce)},re=Js([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);y.add(re),P.push(re),c0(s.ironB,qe,-.141,.01,-kt,kt,et.archCrown,Nt+.002),s.ironB.horizontal(T0(qe,-.141,.01,-kt,kt),et.archCrown,!1);const oe=s.ironB.seed;for(const[se,be,Ee,ke]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Re=ke/2,Ie=Re-Ee;c0(s.ironB,qe,se-Re,se+Re,be-Re,be+Re,-.004,.002),s.ironB.seed=-3170,c0(s.ironB,qe,se-Ie,se+Ie,be-Ie,be+Ie,.002,.004),s.ironB.seed=oe;for(const Te of[-1,1]){const We=se+Te*(Ie-.045);c0(s.ironB,qe,We-.018,We+.018,be-.006,be+.006,.004,.005)}}c0(s.ironB,qe,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const se of[-.39,-.164])c0(s.ironB,qe,-3.45,-3.19,se,se+.014,.002,.005);for(let se=0;se<9;se++){const be=-3.45+.03*se;c0(s.ironB,qe,be,be+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const se=kt+.146,be=ut+.005;c0(s.ceramic,qe,ut-.001,be,se-.11,se+.11,1.575,1.935);const Ee=(ke,Re,Ie)=>{const[Te,We]=pt(qe,be+.002,se+.081),[Je,Ce]=pt(qe,be+.002,se+.081-Re);s.glass.quad([Te,ke,We],[Je,ke,Ce],[Je,ke+Ie,Ce],[Te,ke+Ie,We])};Ee(1.892,.157,.014);for(const[ke,Re]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ee(ke,Re,.009),Ee(ke-.019,Re*.81,.008);Ee(1.611,.169,.009)}for(const se of et.points){const be=ve(qe,se[0],se[1])[1],Ee=Math.sign(be),ke=(me,de,a0,s0,r0,y0,Qe)=>c0(me,qe,de,a0,Math.min(s0*Ee,r0*Ee),Math.max(s0*Ee,r0*Ee),y0,Qe);ke(s.painted,-ut,ut,kt+.16,Math.abs(be),0,et.height),ke(s.painted,-ut-.025,ut+.025,kt+.14,Math.abs(be),1.99,2.06);for(const me of[-ut-.025,ut])s.painted.horizontal(T0(qe,me,me+.025,Ee*(kt+.14),be),1.99,!1);const Re=Xh(Ee),Ie=pt(qe,Re.a,Re.c),Te=i0(Ie,[Re.da*qe.ax+Re.dc*qe.cx,Re.da*qe.az+Re.dc*qe.cz]),We=(me,de,a0,s0,r0)=>{c0(s.ironB,Te,me,de,-a0,a0,s0,r0),s.ironB.horizontal(T0(Te,me,de,-a0,a0),s0,!1)},Je=.72/6,Ce=1.085;We(0,.75,.014,.045,.076),We(0,.75,.014,2.094,2.125);for(const me of[.015,.735])We(me-.014,me+.014,.015,.073,2.097);for(const me of[Ce-.335,Ce+.335])We(.026,.724,.009,me-.006,me+.006);for(let me=1;me<=5;me++){const de=.015+Je*me;if(me===1||me===5){We(de-.007,de+.007,.0055,.074,Ce-.041),We(de-.007,de+.007,.0055,Ce+.041,2.096);const[a0,s0]=pt(Te,de,0);Q0.push(new mn(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(a0,Ce,s0))}else We(de-.006,de+.006,.005,.074,2.096)}for(const me of[-1,1])for(const de of[-1,1]){const a0=s0=>{const r0=s0.map(([y0,Qe])=>{const[I0,E0]=pt(Te,.375+me*y0,0);return new at(I0,Ce+de*Qe,E0)});Q0.push(new kn(new Ws(r0),20,.0045,5,!1))};a0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),a0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const me of[-1,1])We(.363,.387,.009,Ce+me*.244-.017,Ce+me*.244+.017);ke(s.ironB,-.14,-.101,kt-.026,kt+.002,0,et.archCrown+.003);for(const me of[.23,1.54])ke(s.ironB,-.22,-.112,kt-.037,kt+.04,me,me+.07),s.ironB.horizontal(T0(qe,-.22,-.112,Ee*(kt-.037),Ee*(kt+.04)),me,!1);const[Oe,Pt]=pt(qe,.16,Ee*1.01),[Xt,ze]=pt(qe,.16,Ee*2.38);if(h.push({p:[Oe,Pt],q:[Xt,ze],n:[-qe.ax,-qe.az],top:2.42,base:1.65}),Ee<0){const me=ho.walls.find(q0=>q0.id==="elena-north-patio-east"),de=me.doors[0],{from:a0,to:s0}=ho.lane,r0=i0([qe.ox,qe.oz],[s0[0]-a0[0],s0[1]-a0[1]]),y0=ve(r0,de.at[0],de.at[1])[0],Qe=.87,I0=Qe+me.thickness,E0=8.75,V0=de.width+.18,_0=y0-V0/2,G0=(q0,M0,D0,Ts,$o,Sn,f1)=>c0(q0,r0,M0,D0,-$o,-Ts,Sn,f1);G0(s.stucco,.12,E0,Qe,I0,-.012,me.height),G0(s.painted,.12,E0,Qe-.012,I0+.014,me.height,me.height+.045),s.painted.horizontal(T0(r0,.12,E0,-Qe,.012-Qe),me.height,!1),G0(e,.14,E0,.748,Qe+.01,-.005,.003);for(const q0 of[y0-V0,y0]){const M0=q0-de.width/2,D0=q0+de.width/2;G0(s.timberDark,M0,D0,Qe-.014,Qe+.012,0,de.height);for(let $o=0;$o<9;$o++){const Sn=M0+$o*de.width/9;G0(s.timberDark,Sn+.002,Sn+de.width/9-.002,Qe-.023,Qe-.014,.018,de.height)}for(const $o of[M0,D0-.055])G0(s.timberDark,$o,$o+.055,Qe-.036,Qe-.023,.008,de.height);for(const $o of[.015,.74,de.height-.065])G0(s.timberDark,M0+.055,D0-.055,Qe-.036,Qe-.023,$o,$o+.058);const Ts=q0<_0?M0+.08:D0-.08;G0(s.ironB,Ts-.015,Ts+.015,Qe-.068,Qe-.022,.916,.95),G0(s.ironB,Ts-.028,Ts+.028,Qe-.095,Qe-.066,.905,.961)}for(const q0 of[_0-V0,_0,_0+V0])G0(s.painted,q0-.09,q0+.09,Qe-.082,Qe+.02,0,me.height+.065);G0(s.painted,_0-V0-.09,_0+V0+.09,Qe-.079,Qe+.03,de.height,me.height+.065),s.painted.horizontal(T0(r0,_0-V0-.09,_0+V0+.09,-Qe,.079-Qe),de.height,!1);const Bo=i0(pt(r0,_0,-.915),[r0.cx,r0.cz]);V(0,0,V0+.14,V0/2,me.height+.045,.25,Bo);const Io=_0+V0+.27;for(const[q0,M0,D0]of[[1.64,.105,.16],[1.38,.22,.113]])G0(s.ironB,Io-M0/2,Io+M0/2,Qe-.014,Qe+.003,q0-D0/2,q0+D0/2),G0(s.painted,Io-M0/2+.012,Io+M0/2-.012,Qe-.018,Qe-.014,q0-D0/2+.012,q0+D0/2-.012);G0(s.painted,Io-.034,Io+.034,Qe-.025,Qe+.002,1.035,1.145),G0(s.ironB,Io-.014,Io+.014,Qe-.034,Qe-.025,1.076,1.104);continue}const Ge=1.36;ke(s.painted,.13,8.75,Ge,Ge+.18,0,2.78),ke(s.painted,.13,8.75,Ge-.025,Ge+.205,1.87,1.94);for(const me of[Ge-.025,Ge+.18])s.painted.horizontal(T0(qe,.13,8.75,me,me+.025),1.87,!1);{const r0=(M0,D0,Ts,$o,Sn,f1)=>M0.horizontal(T0(qe,D0,Ts,$o,Sn),f1,!1);ke(s.timberDark,2.55,4.17,Ge-.03,Ge,.62,2.02);const y0=Math.round((2.02-.65)/.049),Qe=(2.02-.65)/y0;for(let M0=0;M0<y0;M0++){const D0=.635+M0*Qe;ke(s.timber,2.55,4.17,Ge-.045,Ge-.03,D0,D0+Qe-.009),r0(s.timber,2.55,4.17,Ge-.045,Ge-.03,D0)}const I0=2.55-.065,E0=4.17+.065;ke(s.painted,I0,E0,Ge-.22,Ge,.51,.6),ke(s.terra,2.55-.08,4.17+.08,Ge-.24,Ge,.6,.635),r0(s.painted,I0,E0,Ge-.22,Ge,.51),r0(s.terra,I0,E0,Ge-.24,Ge-.22,.6);for(const[M0,D0]of[[2.55-.08,I0],[E0,4.17+.08]])r0(s.terra,M0,D0,Ge-.24,Ge,.6);const V0=12,_0=.011,G0=s.ironG,Bo=2.02+.05;for(let M0=0;M0<=V0;M0++){const D0=2.55+1.62*M0/V0;ke(G0,D0-_0,D0+_0,Ge-.212,Ge-.19,.63,Bo)}const Io=[.7,1.46,2.04],q0=.028;for(const M0 of Io){ke(G0,2.55,4.17,Ge-.22,Ge-.185,M0,M0+q0),r0(G0,2.55,4.17,Ge-.22,Ge-.185,M0);for(const D0 of[2.55,4.17])ke(G0,D0-.01,D0+.01,Ge-.185,Ge,M0,M0+q0),r0(G0,D0-.01,D0+.01,Ge-.185,Ge,M0)}}for(const me of dc)ke(s.painted,me-.4,me+.4,.79,Ge,0,.31),ke(s.coir,me-.36,me+.36,.84,Ge-.05,.31,.32)}{const be=(Ie,Te,We,Je,Ce,Oe,Pt)=>c0(Ie,qe,-Ce,-Je,-3.182+Te,-3.182+We,Oe,Pt);be(s.painted,-.503,.503,.146,.204,0,2.035),be(s.ironB,-.405,.405,.201,.21,.025,1.967);const Ee=s.timberDark.seed;s.timberDark.seed=15,be(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ie of[-1,1]){const Te=Ie*.346;be(s.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const We=Ie*.447;be(s.painted,We-.043,We+.043,.202,.276,0,2.012)}for(const[Ie,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])be(s.timberDark,-.313,.313,.228,.249,Ie,Te);s.timberDark.seed=Ee,be(s.terra,-.429,.429,.188,.359,.004,.041),be(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[ke,Re]=pt(qe,-.278,-3.182-.327);Q0.push(new fa(.031,10,8).translate(ke,.969,Re));for(const[Ie,Te,We,Je]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Ce=new dn;Ce.moveTo(-Ie,We),Ce.quadraticCurveTo(0,We+.154,Ie,We),Ce.lineTo(Ie,We+Je),Ce.quadraticCurveTo(0,We+Je+.154,-Ie,We+Je),Ce.closePath();const Oe=new jn(Ce,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[Pt,Xt]=pt(qe,-Te,-3.182);Oe.rotateY(Math.atan2(qe.ax,qe.az)).translate(Pt,0,Xt),y.add(Oe),P.push(Oe)}be(s.painted,-.452,.452,.152,.24,1.97,2.084)}const pe=Xr.walls.find(se=>se.id==="elena-north-corner-patio-wall");for(let se=0;se<2;se++){const be=pe.points[se],Ee=pe.points[se+1],ke=Math.hypot(Ee[0]-be[0],Ee[1]-be[1]),Re=[(Ee[0]-be[0])/ke,(Ee[1]-be[1])/ke],Ie=[Re[1],-Re[0]],Te={p:be,d:Re,n:Ie,H:pe.height},We=qo(Te);We(s.stucco,se===1?.012:-.12,ke,-pe.thickness,0,0,pe.height),We(s.painted,-.14,ke+.14,-pe.thickness-.03,.04,pe.height,pe.height+.065);const Je=(Ce,Oe=0)=>[be[0]+Ce*Re[0]+Oe*Ie[0],be[1]+Ce*Re[1]+Oe*Ie[1]];if(se)Q4(s,Te,n,t,f,Lr.lamp.out+pe.thickness/2);else{const{centre:Ce,y:Oe,tileW:Pt,words:Xt,gap:ze}=Lr.sign,[Ge,me]=Je(Ce-.04);v.push({x:Ge,z:me,y:Oe,nx:Ie[0],nz:Ie[1],text:Xt.join(" "),w:Xt.join("").length*Pt+2*ze});const de=pe.doors[0],a0=Math.hypot(de.at[0]-be[0],de.at[1]-be[1]);for(let s0=0;s0<10;s0++){const r0=a0+de.width*(s0/10-.5);We(s.timberDark,r0,r0+de.width/10-.003,0,.046,0,de.height)}We(s.ironB,a0-.07,a0-.035,.04,.1,1.07,1.14)}for(const Ce of Lr.climbers.filter(Oe=>Oe.segment===se))h.push({p:Je(Ce.from),q:Je(Ce.to),n:Ie,top:Ce.base+Ce.height-.17,base:Ce.base,stemAt:se===0?.36:void 0})}const ue=U0.doorWidth/2;c0(s.painted,g,-2.5/2,U0.wallWidth/2,-.09,.09,0,U0.wallHeight+U0.rise);const Be=s.painted.seed,we=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const se of U0.steps){c0(s.painted,g,-se.width/2,se.width/2,se.front,se.back,0,se.top-.02),c0(s.painted,g,-se.width/2+.001,se.width/2-.001,se.front+.002,se.back-.001,se.top-.02,se.top-.003);for(let be=0;be<6;be++){const Ee=se.width*(be/6-.5);c0(s.terra,g,Ee,Ee+se.width/6-.004,se.front,se.back-.004,se.top-.02,se.top)}}s.painted.seed=Be,s.terra.seed=we;{const{height:se,ring:be}=U0.bed,[Ee,ke]=U0.steps,[Re,Ie]=ve(g,be[0][0],be[0][1]),[Te,We]=ve(g,...pt(g0,0,.92)),Je=ke.width/2,Ce=Ee.width/2+.14,Oe=-.18/2,Pt=(de,a0)=>pt(g,de,a0),Xt=[Pt(Je,Oe),Pt(Je,ke.back),Pt(Je,Ee.back),Pt(Ce-.003,Ee.back),Pt(Ce-.003,We-.003),Pt(Te,We-.003),Pt(Te,Oe)],ze=(de,a0,s0)=>s.painted.quad([a0[0],s0,a0[1]],[de[0],s0,de[1]],[de[0],se,de[1]],[a0[0],se,a0[1]]);ze(Xt[1],Xt[2],ke.top-.02);for(let de=2;de<Xt.length-1;de++)ze(Xt[de],Xt[de+1],de===2?Ee.top-.02:-.012);const Ge=se-.06,me=[Pt(Ce+.035,Ie+.105),Pt(Ce+.035,Ee.back+.035),Pt(Re+.014,Ee.back+.035),Pt(Re+.014,Oe-.11),Pt(Te-.06,Oe-.11),Pt(Te-.06,Ie+.105)];s.painted.horizontal(Xt,se,!0,void 0,[me]);for(let de=0;de<me.length;de++)ze(me[de],me[(de+1)%me.length],Ge);s.coir.horizontal(me,Ge)}{const{ring:se,height:be}=U0.eastPlanter,[,,[Ee],[,ke],[Re]]=se.map(([de,a0])=>ve(g,de,a0)),[Ie,Te,We]=U0.steps,Je=-Te.width/2,Ce=-.18/2,Oe=(de,a0)=>pt(g,de,a0),Pt=Re+.12,Xt=[Oe(Je,Ce),Oe(Je,We.front),Oe(Je,Te.back-.004),Oe(Je,Ie.back),Oe(-Ie.width/2,Ie.back),Oe(Ee,Ie.back),Oe(Ee,ke+.03),Oe(Ee-.009,ke+.009),Oe(Ee-.03,ke),Oe(Pt,ke),Oe(Pt,-1.119),Oe(Re-.018,-1.119),Oe(Re-.018,Ce),Oe(-2.5/2,Ce)],ze=(de,a0,s0)=>{for(let r0=0;r0<s0;r0++){const[y0,Qe]=de[r0],[I0,E0]=de[(r0+1)%de.length],V0=a0[r0]??-.012;V0>=be||s.painted.quad([y0,V0,Qe],[I0,V0,E0],[I0,be,E0],[y0,be,Qe])}};ze(Xt,[We.top,Te.top-.02,Te.top,Ie.top-.02],Xt.length-1);const Ge=[Oe(Re+.1,ke+.12),Oe(Ee,ke+.12),Oe(Ee,Ce-.09),Oe(Re+.1,Ce-.09)];s.painted.horizontal(Xt,be,!0,void 0,[Ge]);const me=be-.065;ze(Ge,Ge.map(()=>me),Ge.length),s.coir.horizontal(Ge,me)}{const se=U0.rise,be=se+U0.doorHeight,Ee=ue-.054,ke=Ee-.077,Re=s.timberDark,Ie=Re.seed,Te=(de,a0,s0)=>{const[r0,y0]=pt(g,de,a0);return[r0,s0,y0]},We=[[se+.009,se+.124],[se+.67,se+.819],[be-.168,be-.079]];c0(Re,g,-ue,ue,-.098,-.086,se,be);for(const[de,a0]of[[We[0][1],We[1][0]],[We[1][1],We[2][0]]]){const s0=a0-de,r0=He+As+.1;Re.seed=-s0;for(let y0=0;y0<4;y0++){const Qe=ke*(y0*.5-1),I0=Qe+ke*.5,E0=(_0,G0)=>[y0%2?.106-_0:_0,r0+(y0<2?G0:s0-G0)],V0=(_0,G0,Bo,Io,q0,M0)=>Re.quadUV(Te(_0,G0,de),Te(_0,G0,a0),Te(Io,q0,a0),Te(Io,q0,de),E0(Bo,0),E0(Bo,s0),E0(M0,s0),E0(M0,0));V0(Qe,-.098,0,Qe+.005,-.108,.003),V0(Qe+.005,-.108,.003,I0-.005,-.108,.103),V0(I0-.005,-.108,.103,I0,-.098,.106)}}Re.seed=Ie;for(const de of[-1,1]){const a0=(s0,r0,y0,Qe)=>c0(Re,g,de>0?s0:-r0,de>0?r0:-s0,y0,-.097,se,Qe);a0(ke,Ee,-.13,be-.079),a0(Ee+.009,ue,-.125,be-.046),a0(Ee+.017,Ee+.032,-.142,be-.061)}c0(Re,g,-ue,ue,-.125,-.097,be-.046,be),c0(Re,g,-Ee-.032,Ee+.032,-.142,-.097,be-.061,be-.046),Re.horizontal(T0(g,-Ee-.032,Ee+.032,-.142,-.098),be-.061,!1);for(const[de,a0]of We){const s0=(r0,y0,Qe,I0)=>Re.quadUV(Te(-ke,y0,r0),Te(-ke,I0,Qe),Te(ke,I0,Qe),Te(ke,y0,r0),[r0,0],[Qe,0],[Qe,2*ke],[r0,2*ke]);s0(de,-.098,de,-.124),s0(de,-.124,de+.007,-.13),s0(de+.007,-.13,a0-.007,-.13),s0(a0-.007,-.13,a0,-.124),s0(a0,-.124,a0,-.098)}const Je=-Ee+.041,Ce=se+.81;c0(s.ironB,g,Je-.017,Je+.017,-.141,-.128,Ce-.126,Ce+.058),c0(s.ironB,g,Je-.009,Je+.009,-.18,-.139,Ce-.009,Ce+.009),c0(s.ironB,g,Je-.012,Je+.079,-.184,-.17,Ce-.009,Ce+.009);const[Oe,Pt]=pt(g,Je+.049,-.129),Xt=new at(-g.cx,0,-g.cz),ze=new Gs().setFromUnitVectors(new at(0,1,0),Xt),Ge=_s([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(Ge.applyQuaternion(ze).translate(Oe,Ce-.091,Pt));for(const de of[-ue-U0.frame.width,ue])c0(s.painted,g,de,de+U0.frame.width,-.15,.1,0,2.36);c0(s.painted,g,-ue,ue,-.15,.1,be,2.36),s.painted.horizontal(T0(g,-ue,ue,-.15,-.125),be,!1);const me=(de,a0,s0,r0,y0)=>{const Qe=E0=>{const V0=de*(E0/8-1),_0=.0275*(1+Math.cos(Math.PI*V0/de)),G0=(Bo,Io)=>{const[q0,M0]=pt(g,V0,Bo);return[q0,Io+_0,M0]};return[G0(a0-.06,r0),G0(-a0,r0),G0(-a0,s0),G0(a0-.06,s0)]};let I0=Qe(0);s.painted.quad(I0[0],I0[1],I0[2],I0[3]);for(let E0=1;E0<=16;E0++){const V0=Qe(E0);for(let _0=y0?0:1;_0<4;_0++){const G0=(_0+1)%4;s.painted.quad(I0[_0],V0[_0],V0[G0],I0[G0])}I0=V0}s.painted.quad(I0[3],I0[2],I0[1],I0[0])};me(U0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),me(U0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Qt=Xr.walls.find(se=>se.id==="cervantes-north-garden-wall-west"),[Le,e0]=Qt.points,Ke=i0(e0,[Le[0]-e0[0],Le[1]-e0[1]]),v0=Math.hypot(Le[0]-e0[0],Le[1]-e0[1]);c0(s.painted,Ke,0,v0,-.11,.11,0,Qt.height+b0),c0(s.painted,Ke,0,v0,-.14,.14,Qt.height+b0,Qt.height+b0+.065);for(const se of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:pt(Ke,se,-.13),q:pt(Ke,se+2.12,-.13),n:[-Ke.cx,-Ke.cz],top:2.75,base:1.25,copingTop:Qt.height+b0+.065});for(const se of[-.535,-.175])c0(s.ironB,g0,-1.015,-.665,se-.175,se+.175,0,.004),c0(e,g0,-1.004,-.676,se-.164,se+.164,.004,.006);Yo.forEach((se,be)=>{const Ee=b0*(be+1)/Yo.length,[ke,Re,Ie,Te]=T0(g0,se,Yo[be+1]??No,.02,.78),We=(Je,Ce,Oe=0)=>s.painted.quad([Je[0],Oe,Je[1]],[Ce[0],Oe,Ce[1]],[Ce[0],Ee,Ce[1]],[Je[0],Ee,Je[1]],0,Oe);We(Re,ke),We(Te,Ie),We(ke,Te,b0*be/Yo.length),be===Yo.length-1&&We(Ie,Re),c0(e,g0,se-.016,se+.095,.01,.78,Ee-.043,Ee+.004)})}g4(s,t,n,v,h);const ce=uo,Kt=6.05;c0(s.stucco,ce,Ps,is,-F0-.3,-F0,0,Kt),c0(s.stucco,ce,Ps,is,F0,F0+.3,0,Kt),c0(s.painted,ce,Ps,is,-F0,F0,qs,qs+.25),c0(s.stucco,ce,Ps,is,-F0-.3,F0+.3,Kt-.2,Kt),s.soffit.horizontal(T0(ce,Ps,is,-F0,F0),qs,!1),P.push(ra(ce,Ps-.3,F0+.3,0,Kt,F0-.1,b0+1.48,.3)),P.push(ra(ce,is-.3,F0+.3,0,Kt,1.1,b0+1.73,.3));{const[et,kt]=pt(ce,3.4,0);Ii(s,ce,3.4,qs),a.push({x:et,y:qs-.39,z:kt}),f.push({x:et,y:qs-.39,z:kt,hanging:!0});const ut=pt(ce,Ps-.3,-F0-.3),It=pt(ce,Ps-.3,F0+.3),Nt=It[0]-ut[0],Lt=It[1]-ut[1],Ft=Math.hypot(Nt,Lt),ne=[Nt/Ft,Lt/Ft];x1(s,{p:ut,d:ne,n:[-ce.ax,-ce.az],len:Ft,H:Kt});const Jt=pt(ce,1.68,F0-.01);v.push({x:Jt[0],y:b0+1.74,z:Jt[1],nx:-ce.cx,nz:-ce.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const oe=(pe,ue,Be,we,Qt,Le,e0)=>c0(pe,ce,ue,Be,re*F0-Math.max(re*we,re*Qt),re*F0-Math.min(re*we,re*Qt),b0+Le,b0+e0);oe(s.painted,Ps,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const pe of[2.33,3.11]){oe(s.timber,pe,pe+.76,.084,.11,.11,2.22);for(const[ue,Be]of[[.2,.86],[.97,2.13]])oe(s.timberDark,pe+.08,pe+.68,.11,.132,ue,Be),oe(s.timber,pe+.11,pe+.65,.132,.145,ue+.035,Be-.035)}for(const pe of[3.02,3.16])oe(s.ironB,pe,pe+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let pe=0;pe<18;pe++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*pe,1.08+.055*pe);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=vs.find(pe=>pe.id==="miguel-inner"),kt=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],It=i0(kt,[ut[0]-kt[0],ut[1]-kt[1]]),Nt=Math.hypot(ut[0]-kt[0],ut[1]-kt[1]);P.push(ra(It,Nt-.6,2.6,0,3.6,.85,b0+2,.35));for(const pe of[-1,1]){const ue=(Qt,Le,e0,Ke,v0,se,be)=>c0(Qt,to,Le,e0,pe>0?Ke:-v0,pe>0?v0:-Ke,b0+se,b0+be);ue(s.painted,-.36,cs-.94,1.27,1.55,0,3.4),ue(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Qt of[1.14,1.85]){for(const[Le,e0]of[[.12,.84],[.95,2.15]])ue(s.timber,Qt,Qt+.65,1.18,1.2,Le,e0);ue(s.ironB,Qt+.53,Qt+.58,1.13,1.19,.89,.95)}ue(s.painted,1.03,2.63,1.03,1.265,0,.08);const Be=pt(to,cs-1,pe*.54),we=pt(to,cs-1,pe*1.7);h.push({p:Be,q:we,n:[-to.ax,-to.az],top:3.28,base:2.48})}s.soffit.horizontal(T0(to,-.35,cs,-1.27,1.27),qs,!1),c0(s.painted,to,-.35,cs,-1.4,1.4,qs,qs+.24);for(const pe of[2.55,7.35])Ii(s,to,pe,qs);for(const pe of[-1,1]){const ue=1.27*pe,Be=Math.min(ue,ue-pe*.05),we=Math.max(ue,ue-pe*.05);c0(s.timberDark,to,6.35,7.26,Be,we,b0,b0+2.14);for(let Qt=0;Qt<3;Qt++)c0(s.timber,to,6.43,7.18,Be-.02,we+.02,b0+.16+Qt*.63,b0+.71+Qt*.63)}P.push(ra(to,cs-1.18,1.55,0,4,1.05,b0+1.68,.24));const Lt=pt(It,Nt-.6,2.6),Ft=pt(It,Nt-.6,-2.6),ne=Ft[0]-Lt[0],Jt=Ft[1]-Lt[1],re=Math.hypot(ne,Jt),oe=[ne/re,Jt/re];x1(s,{p:Lt,d:oe,n:[oe[1],-oe[0]],len:re,H:3.6})}const _e=(et,kt)=>{const[ut,It]=ve(g0,et,kt);return ut>-.95&&ut<4.3&&It<0},De=(et,kt)=>N2(d,et,kt),Xe=(et,kt)=>ss(Ho[1],et,kt,.35)||ss(Ho[2],et,kt,.35)||ss(Ho[3],et,kt,.35)||ss(Ho[0],et,kt,.1);for(const et of vs){let kt=0;for(let ut=0;ut+1<et.pts.length;ut++){const It=et.pts[ut],Nt=et.pts[ut+1],Lt=Math.hypot(Nt[0]-It[0],Nt[1]-It[1]),Ft=[(Nt[0]-It[0])/Lt,(Nt[1]-It[1])/Lt];for(const ne of[-1,1]){const Jt=[-Ft[1]*ne,Ft[0]*ne],re=.3;let oe=null,pe=null;const ue=we=>{if(oe===null)return;const Qt=oe,Le=we,e0=It[0]+Ft[0]*((Qt+Le)/2)+Jt[0]*(et.hw+.06),Ke=It[1]+Ft[1]*((Qt+Le)/2)+Jt[1]*(et.hw+.06),v0=Ml(e0,Ke);if(et.id==="cervantes"&&ne>0&&(ut===2||ut===1&&Qt>Lt-1.3)){oe=null;return}if(et.id==="cervantes"&&ut===1&&ne<0&&Math.abs(Le-12.6)<.01&&Qt<11.28){const se=(Oe,Pt,Xt)=>[It[0]+Ft[0]*Oe+Jt[0]*Pt,Xt,It[1]+Ft[1]*Oe+Jt[1]*Pt],be=[[Qt,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Oe,Pt,Xt,ze])=>[se(Oe,Pt,0),se(Oe,Xt,0),se(Oe,Pt,ze),se(Oe,Xt,ze)]),[Ee,ke,Re,Ie]=be[0];s.painted.quad(ke,Ee,Re,Ie);for(let Oe=1;Oe<be.length;Oe++){const[Pt,Xt,ze,Ge]=be[Oe-1],[me,de,a0,s0]=be[Oe];s.painted.quad(Pt,me,a0,ze),s.painted.quad(de,Xt,Ge,s0),s.painted.quad(Ge,ze,a0,s0)}const[Te,We,Je,Ce]=be[be.length-1];s.painted.quad(Te,We,Ce,Je),oe=null;return}if(et.id==="cervantes"&&ut===2){const se=(Ee,ke,Re)=>[It[0]+Ft[0]*Ee+Jt[0]*ke,Re,It[1]+Ft[1]*Ee+Jt[1]*ke],be=[Qt,...Qt<No&&Le>No?[No]:[],Le];for(let Ee=1;Ee<be.length;Ee++){const ke=be[Ee-1],Re=be[Ee],Ie=.18+b0*Math.min(1,ke/No),Te=.18+b0*Math.min(1,Re/No),We=ne>0?.75:.87,Je=1.62-We;s.painted.quad(se(ke,We,Ie),se(ke,Je,Ie),se(Re,Je,Te),se(Re,We,Te)),s.painted.quad(se(ke,We,0),se(ke,We,Ie),se(Re,We,Te),se(Re,We,0)),s.painted.quad(se(Re,Je,0),se(Re,Je,Te),se(ke,Je,Ie),se(ke,Je,0))}oe=null;return}s.painted.obox(e0,Ke,Ft[0],Ft[1],Le-Qt,.12,0,v0+.2),oe=null},Be=we=>{if(pe===null)return;const Qt=pe,Le=we;if(Le-Qt>.5){const e0=et.front+.13,Ke=It[0]+Ft[0]*((Qt+Le)/2)+Jt[0]*e0,v0=It[1]+Ft[1]*((Qt+Le)/2)+Jt[1]*e0,se=ut===2&&ne<0&&Math.abs(Qt-4.2)<.01&&Le===Lt,be=et.id==="cervantes"&&(se||Di(Ke,v0))?es([s.stucco.idx,s.painted.idx]):void 0,Ee=1.85;s.stucco.obox(Ke,v0,Ft[0],Ft[1],Le-Qt,.26,-.02,Ee),s.painted.obox(Ke,v0,Ft[0],Ft[1],Le-Qt+.02,.32,Ee,Ee+.06),s.painted.obox(Ke,v0,Ft[0],Ft[1],Le-Qt,.2,Ee+.06,Ee+.12),be==null||be();const ke=[It[0]+Ft[0]*Qt+Jt[0]*et.front,It[1]+Ft[1]*Qt+Jt[1]*et.front],Re=[It[0]+Ft[0]*Le+Jt[0]*et.front,It[1]+Ft[1]*Le+Jt[1]*et.front];h.push({p:ke,q:Re,n:[-Jt[0],-Jt[1]],top:Ee+.1})}pe=null};for(let we=0;we<Lt;we+=re){const Qt=we+re/2,Le=It[0]+Ft[0]*Qt+Jt[0]*(et.hw+.06),e0=It[1]+Ft[1]*Qt+Jt[1]*(et.hw+.06);let Ke=!De(Le,e0)&&!Xe(Le,e0);for(const ze of vs)ze!==et&&Mn(ze,Le,e0).d<ze.hw+.1&&(Ke=!1);for(const ze of Ho)ss(ze,Le,e0,.05)&&(Ke=!1);Le>x0.x0&&Le<x0.x1&&e0>x0.z0&&e0<x0.z1&&(Ke=!1);const v0=et.id==="pool-link"||et.id==="elena-north"&&Qt<Ah+8.8,se=et.id==="cervantes"&&ne>0&&Math.abs(ve(g,Le,e0)[0])<.72,be=et===_h||et===wa&&(kt+Qt>27.4||kt+Qt<(ne>0?18.6:10)),Ee=et.id==="cervantes"&&ne<0&&_e(Le,e0);(se||v0||be||Ee)&&(Ke=!1);const ke=et.id==="cervantes"&&Di(Le,e0);Ke&&!ke&&oe===null&&(oe=we),(!Ke||ke)&&ue(we);const Re=It[0]+Ft[0]*Qt+Jt[0]*(et.front+.15),Ie=It[1]+Ft[1]*Qt+Jt[1]*(et.front+.15);let Te=!De(Re,Ie)&&!Xe(Re,Ie)&&!Ji(Re,Ie,.3);for(const ze of vs)ze!==et&&Mn(ze,Re,Ie).d<ze.front+.05&&(Te=!1);Math.hypot(Re+145.08,Ie-52.69)<3.3&&(Te=!1),(be||Ee||v0||et.id==="elena-north"&&ne>0&&Qt>33||et.id==="cervantes"&&ne>0&&kt+Qt>12.5)&&(Te=!1),Te&&pe===null&&(pe=we),Te||Be(we);const We=(et.hw+.15+et.front)/2,Je=It[0]+Ft[0]*Qt+Jt[0]*We,Ce=It[1]+Ft[1]*Qt+Jt[1]*We,[Oe,Pt]=ve(g0,Je,Ce);!(Oe>-.8&&Oe<4.2&&Pt<-.7&&Pt>-3)&&Ke&&!De(Je,Ce)&&!Ji(Je,Ce,.1)&&Math.round(Qt/re)%2===0&&m.push({x:Je,z:Ce,nx:Jt[0],nz:Jt[1],width:et.front-et.hw-.2,lane:et.id,s:kt+Qt})}ue(Lt),Be(Lt)}kt+=Lt}}{const[et,kt]=$n.outline,ut=Ft=>et[0]+(Ft-et[1])*(kt[0]-et[0])/(kt[1]-et[1]),It=x0.z1,Nt=It+.2,Lt=[[x0.x0,It],[x0.x0,Nt],[ut(Nt),Nt],[ut(It),It]];s.painted.horizontal(Lt,.5),Lt.forEach(([Ft,ne],Jt)=>{const[re,oe]=Lt[(Jt+1)%Lt.length];s.painted.quad([Ft,0,ne],[re,0,oe],[re,.5,oe],[Ft,.5,ne])})}v4(s),mp(s),wp(n,t);const te=(et,kt,ut=!0,It="")=>{if(!et.vertexCount)return;const Nt=new d0(et.build(),kt);Nt.castShadow=ut,Nt.receiveShadow=!0,Nt.name=It,n.add(Nt)};te(mt,Ue({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),te(xe,Ue({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
}`}),!1,"elena-pendant-glass"),te(r,Lh(),!0,"eva-whitewash"),V4(s),h6(s);const $t=ap(s);$t.seed=3170;for(const[et,kt,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const It=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];$t.horizontal(It.map(([Nt,Lt])=>pt(qe,-et-Lt*ut,-3.182+Nt*kt)),.005)}te($t,rp(),!0,"north-pool-north-patios"),te(Gi(s,!0),Ue({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),te(Gi(s),Ue({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),te(Gi(s,!1,!0),Ue({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),te(s.stucco,t.stucco,!0,"stucco"),te(s.painted,t.painted,!0,"painted"),te(s.glass,t.glass,!1,"glass"),te(s.timber,t.timber,!0,"timber"),te(s.timberDark,t.timberDark,!0,"timberDark"),te(s.ironG,t.ironGreen,!0,"ironG"),te(s.ironB,t.ironBlack,!0,"ironB"),te(s.terra,t.terracotta,!0,"terra"),te(s.eaveClay,t.pot,!0,"eave-course"),te(s.roof,t.roof,!0,"roof"),te(s.soffit,t.painted,!1,"soffit"),te(s.lantern,t.lanternPane,!1,"lantern"),te(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new fa(.032,12,8);for(const kt of a){const ut=new d0(et,t.bulb);ut.position.set(kt.x,kt.y,kt.z),ut.scale.set(1,1.35,1),n.add(ut)}}if(Q0.length){const et=new d0(Js(Q0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Va.length){const et=new d0(Js(Va),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}te(e,t.junctionStone,!0,"elena-inserts"),te(Dt,U4(),!1,"elena-lion-border"),te(s.ceramic,t.ceramicBlue,!1,"ceramic"),te(s.awning,t.awning,!0,"awnings"),te(s.shutterG,t.timberGreen,!0,"shutters-green"),te(s.coir,t.coir,!1,"doormats"),te(s.hose,t.hose,!0,"hose"),te(s.rubber,t.rubber,!1,"rubber");for(const[et,kt]of P.entries()){const ut=new d0(kt,et<2||y.has(kt)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}return{group:n,masses:d,lanterns:f,climbers:h,beds:m,signs:v,bulbs:a}}function m6(){return{stucco:u2(),stuccoWarm:u2(new ge(1,.97,.92),"stuccoWarm"),painted:Gf(),glass:Df(),timber:yr(new ge(.3,.15,.07),"timber"),timberDark:yr(new ge(.16,.085,.045),"timberDark"),timberBench:yr(new ge(.11,.07,.045),"timberBench"),ironGreen:Oi(new ge(.035,.085,.055),"ironGreen"),ironBlack:Oi(new ge(.018,.018,.02),"ironBlack"),terracotta:Tf(),rubber:jf(),roof:qf(),leaves:hi("leaves",.72),bracts:hi("bracts",.6),fronds:hi("fronds",.5),bark:lc(),palmBark:lc(new ge(.24,.19,.13),"palmbark"),pot:Lf(),ceramicBlue:hc(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:hc(null,new ge(.8,.8,.76),"ceramicWhite"),coping:Rf(),steel:Ff(),poolTile:Bf(),awning:Wf(),lantern:m2(7),lanternPane:$f(),bulb:m2(55),foliageCore:Nf(),brass:Cf(),lawnLime:Ue({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ue({key:"elena-aggregate",surface:qh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${g0.ox},${g0.oz});
  vec2 axis = vec2(${g0.ax},${g0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Yo[0]} : (course < 2.5 ? ${Yo[1]} : ${Yo[2]});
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
}`}),lawn:Ue({key:"elena-turf",uniforms:{uPoolPlan:{value:Ph()}},surface:`
${Sh}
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
}`}),cushion:Ea(new ge(.72,.68,.6),"cushion"),lounger:Ea(new ge(.75,.74,.72),"loungerframe"),lifeRing:Ea(new ge(.75,.12,.06),"lifering"),lifeRingWhite:Ea(new ge(.8,.8,.78),"liferingw"),soil:Ea(new ge(.12,.08,.05),"soil"),timberGreen:yr(new ge(.035,.11,.06),"timberGreen"),coir:Uf(),hose:Ea(new ge(.03,.22,.06),"hose"),soilMound:Of()}}const ol=.104,$1=.287,md=.066;function g6(){return Ue({key:"north-pool-coping",surface:`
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
}`})}function v6(t,o,e){const{water:n,id:r}=o,s=new Fe,a=new Fe,f=new Fe;f.horizontal(n,wf);const h=n.map(([g,v],l)=>{const[c,d]=n[(l+n.length-1)%n.length],[p,i]=n[(l+1)%n.length],u=Math.hypot(i-d,p-c);return(b,x)=>[g+(i-d)*b/u,x,v-(p-c)*b/u]});let m=0;for(let g=0;g<n.length;g++){const v=(g+1)%n.length,l=h[g],c=h[v],d=m+Math.hypot(n[g][0]-n[v][0],n[g][1]-n[v][1]);a.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[m,-.4],[d,-.4],[d,0],[m,0]);const p=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let i=1;i<p.length;i++){const u=p[i-1],b=p[i];s.quadUV(l(...u),c(...u),c(...b),l(...b),[m,0],[d,0],[d,.03],[m,.03])}m=d}for(const[g,v,l]of[[a,e.poolTile,"mosaic"],[s,r==="north"?g6():e.coping,"coping"],[f,Vf(o),"water"]]){const c=new d0(g.build(),v);c.name=r+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function w6(){const t=Ue({key:"north-pool-steel",uniforms:{uCourtSkyGain:m0.uSkyGain,uCourtSun:m0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}const B2=[0,1,3.79,4.77,5.46,5.91,6.37,6.87,7.66,8.64,9.78,10.95,12,13,14.08,15.14,16.11,17,17.83,18.56,19.29,19.94,20.75,21.79,23.15,25];class x6 extends Ws{getUtoTmapping(o,e){const n=o*35,r=Math.floor(n);return n>1&&n<25&&(o=Ne.lerp(B2[r],B2[r+1],n-r)/35),super.getUtoTmapping(o,e)}}function b6(t,o,e=t.steel){const n=new So;n.name="pool-gardens";const r=[];for(const p of o)v6(n,p,t);const s=[],a=[],f=p=>p.id==="north"?a:s,h=(p,i,u=.022,b=Ws)=>{const x=new b(i.map(k=>new at(...k))),S=new kn(x,i.length*7,u,10,!1);return p.push(S),S},m=(p,i,u)=>{if(p===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];p.push(new Sc(b.map(([x,S])=>new R0(x,S)),24).translate(i,0,u));return}p.push(new Lo(.055,.07,.028,16).translate(i,.014,u))};function g(p,i,u,b){const[x,S]=b,k=u[0]-i[0],z=u[1]-i[1],w=Math.hypot(k,z);let y=[];for(const A of[-1,1]){const[G,j]=A<0?i:u,I=x+k*A/2,_=S+z*A/2;m(p,G,j);const E=p===a?x6:Ws,T=h(p,[[G,0,j],[G,.59,j],[(G+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]],.022,E);p===a&&A<0&&(y=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:G,z:j,r:.09})}const P=p===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let G=x,j=S;if(p===a){const I=y.findIndex(R=>R.y<=A),_=y[I-1],E=y[I],T=_.clone().lerp(E,(A-_.y)/(E.y-_.y));G=T.x+k/2,j=T.z+z/2}p.push(new Qo(w,.028,.1).rotateY(-Math.atan2(z,k)).translate(G,A,j))}}for(const p of o)for(const i of p.ladders??[])g(f(p),...i);for(const p of o){const{steps:i}=p;if(!i)continue;const{start:[u,b],forward:[x,S]}=i;for(const k of[-.35,.35]){const z=(y,P)=>[u+y*x-k*S,P,b+y*S+k*x],w=z(-.35,0);m(f(p),w[0],w[2]),h(f(p),[w,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:w[0],z:w[2],r:.08})}}for(const[p,i]of o.flatMap(u=>u.showers??[]))m(s,p,i),h(s,[[p,0,i],[p,1.8,i],[p-.03,1.99,i],[p-.19,2.13,i],[p-.33,2.13,i],[p-.36,2.09,i]],.024),s.push(new Lo(.031,.068,.046,20).translate(p-.36,2.07,i)),s.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(p-.041,1.04,i)),r.push({x:p,z:i,r:.07});const v=[],l=[];for(const[p,i]of o.flatMap(u=>u.covers??[]))v.push(new Lo(.14,.14,.008,48).translate(p,.004,i)),l.push(new Lo(.012,.012,.003,12).translate(p+.08,.009,i));for(const[p,i]of o.flatMap(u=>u.drains??[])){const u=new Fe;u.box(p-.19,0,i-.19,p+.19,.006,i+.19),v.push(u.build()),l.push(new Lo(.15,.15,.006,48).translate(p,.009,i));for(const b of[.054,.079,.104,.129])s.push(new mn(b,.004,6,48).rotateX(Math.PI/2).translate(p,.013,i));for(let b=0;b<4;b++)s.push(new Qo(.27,.005,.008).rotateY(b*Math.PI/4).translate(p,.014,i));s.push(new Lo(.042,.042,.01,24).translate(p,.015,i))}for(const[p,i]of[[v,t.coping],[l,t.ironBlack]]){if(!p.length)continue;const u=new d0(Js(p),i);u.receiveShadow=!0,n.add(u)}const c=[],d=[];for(const p of o)for(const[i,u]of p.rings??[]){const{centre:b}=p,x=f(p),S=Math.atan2(b[0]-i,b[1]-u);m(x,i,u),x.push(new Lo(.025,.031,1.23,12).translate(i,.615,u));const k=z=>z.translate(0,0,ol).rotateY(S).translate(i,.92,u);x.push(new Qo(.042,.04,.21).rotateY(S).translate(i+.08*Math.sin(S),1.135,u+.08*Math.cos(S))),c.push(k(new mn($1,.064,14,56)));for(let z=0;z<4;z++)d.push(k(new mn($1,md,14,6,.32).rotateZ(z*Math.PI/2-.16))),d.push(k(new mn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:i,z:u,r:.13})}for(const[p,i]of[[s,t.steel],[a,e],[c,t.lifeRing],[d,t.lifeRingWhite]]){if(!p.length)continue;const u=new d0(Js(p),i);u.castShadow=u.receiveShadow=!0,n.add(u)}return{group:n,obstacles:r}}const y6=(yn.rings??[]).map(([t,o])=>{const e=Math.atan2(yn.centre[0]-t,yn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+ol*n,z:o+ol*r,ax:r,az:-n}});function $2(t,o){const e=md+.2;for(const n of y6){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=$1+e)continue;const a=xo(r*n.ax+s*n.az,-$1,$1),f=r-a*n.ax,h=s-a*n.az,m=Math.hypot(f,h);if(m>=e)continue;if(m===0)return[t,o];const g=(e+1e-6)/m-1;return[t+f*g,o+h*g]}}function M6(t){const o=w6(),{group:e,obstacles:n}=b6(t,[yn,Tc],o);k6({group:e,obstacles:n},t,o);const r=new Fe;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const g of[-.55,.48])r.box(g,.14,.402,g+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let g=0;g<9;g++){const v=.159+.038*g,l=p=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([i,u])=>[p,v+s*i-a*u,.4275+a*i+s*u]),c=l(-.481),d=l(.481);for(let p=0;p<4;p++){const i=(p+1)%4;r.quad(c[p],d[p],d[i],c[i])}}const f=Ue({key:"north-pump",uniforms:{uApronSun:m0.uSunIntensity},surface:`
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
}`}),h=f.onBeforeCompile;f.onBeforeCompile=function(g,v){h.call(this,g,v),g.fragmentShader=g.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const m=new d0(r.build(),f);return m.position.set(-171.28,0,19.6),m.rotation.y=Ne.degToRad(40.1),m.castShadow=m.receiveShadow=!0,e.add(m),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function k6(t,o,e){const n=[],r=(d,p,i,u=0)=>new Lo(d,d,i-p,16).translate(0,(p+i)/2,u);n.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new kn(new Ws([new at(0,.36,.02),new at(0,.36,.1),new at(0,.35,.118),new at(0,.31,.13)]),10,.012,10,!1));const s=new mn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new Sc([new R0(.05,1.9),new R0(.058,1.9),new R0(.048,1.94),new R0(.026,1.98),new R0(.024,1.98)],20).translate(0,0,.38),f=Js([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),h=r(.052,1.895,1.901,.38);for(const d of co.showers.filter(p=>p.id.startsWith("np-shower-north-"))){const[p,i]=d.at,u=new So,b=Ne.degToRad(d.id==="np-shower-north-w"?-27:27),x=new d0(Js([...n,f.clone().rotateY(b)]),e),S=new d0(h.clone().rotateY(b),o.ironBlack);for(const k of[x,S])k.castShadow=k.receiveShadow=!0,u.add(k);u.name=d.id,u.position.set(p,0,i),u.rotation.y=Ne.degToRad(d.turn),t.group.add(u),t.obstacles.push({x:p,z:i,r:.085})}const m=co.hatches.find(d=>d.id==="np-east-deck-hatch"),[g,v]=m.size,l=Ue({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${v});
  vec2 edge = vec2(${g},${v})*.5-abs(q);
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
}`}),c=new d0(new Kr(g,v).rotateX(-Math.PI/2),l);c.name=m.id,c.rotation.y=Ne.degToRad(m.turn),c.position.set(m.at[0],0,m.at[1]),c.receiveShadow=!0,t.group.add(c)}const z6=`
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
}`,S6=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function P6(t){const o=new So;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const f=new mo;f.setAttribute("position",new Jr(s,3)),f.setAttribute("aSeed",new Jr(a,4));const h=r.a1-r.a0,m=r.c1-r.c0,g=new hl({vertexShader:z6,fragmentShader:S6,uniforms:{uTime:m0.uTime,uSunColor:m0.uSunColor,tShadow:{value:null},uShadowMat:{value:new H0},uBoxMin:{value:new at(0,r.y0,0)},uBoxSize:{value:new at(h,r.y1-r.y0,m)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:m3,depthWrite:!1,transparent:!0}),v=new g3(f,g);v.frustumCulled=!1;const[l,c]=pt(r.f,r.a0,r.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new at(r.f.ax,0,r.f.az),new at(0,1,0),new at(r.f.cx,0,r.f.cz)),v.matrix.setPosition(l,0,c),v.renderOrder=20,o.add(v),e.push(g)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(r.shadow.matrix),f.uniforms.uPx.value=s,f.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,f.visible=!!a}}}async function A6(t,o,e){const n=new So;n.name="world";const r=m6(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=Ef(Zf(Jf)),f=new d0(au(Nh),a);f.receiveShadow=!0,f.name="ground",n.add(f);{const q=new mo,W=[[1,us,-h0,.12],[ro.level.rampLength,us,.12,h0],[us,eo.a1,-eo.hw,eo.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],F=[];for(const[N,H,J,dt]of W){const mt=C.length/3;for(const[Dt,Tt]of[[N,J],[H,J],[H,dt],[N,dt]]){const[Ct,jt]=pt(Me,Dt,Tt);C.push(Ct,He,jt)}F.push(mt,mt+2,mt+1,mt,mt+3,mt+2)}if(q.setAttribute("position",new A0(C,3)),q.setAttribute("normal",new A0(C.map((N,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new A0(new Array(C.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];q.setIndex(F),q.computeVertexNormals()}const $=new d0(q,a);$.receiveShadow=!0,n.add($)}await s();const h=new Fe,m=(q,W,C,F,V,$,N=$)=>{const H=(J,dt,mt)=>{const[Dt,Tt]=pt(q,J,dt);return[Dt,mt,Tt]};h.quad(H(W,F,$),H(W,V,$),H(C,V,N),H(C,F,N))},g=-1.075;m(g0,0,No,g,.02,0,b0);const[v,l]=pt(g0,0,g),[c,d]=pt(g0,No,g),p=[-g0.cx,0,-g0.cz];h.tri(h.vertex([v,0,l],p,0,0),h.vertex([c,b0,d],p,No,b0),h.vertex([c,0,d],p,No,0)),Yo.forEach((q,W)=>m(g0,q,Yo[W+1]??No,.02,.78,b0*(W+1)/Yo.length)),n.add(f4(r,a)),n.add(ru(r)),n.add(nu(r,a)),n.add(lu(r,e.foliageDensity)),n.add(Mu(r)),n.add(l4(r)),n.add(Lu(r)),m(g0,No,ih,-1.12,1.12,b0);const i=(q,W=!1)=>{const C=N=>ve(g0,...pt(uo,N,q))[1],F=W?is:(-1.12-C(0))/(C(1)-C(0)),[V,$]=pt(uo,F,q);return[V,b0+(W?.001:0),$]};h.quad(i(-F0),i(F0),i(F0,!0),i(-F0,!0)),m(xs,0,S0.end,-.64,S0.across[0],0,.5),S0.risers.forEach((q,W)=>m(xs,q+la,S0.risers[W+1]??S0.end,S0.across[0],S0.across[1],.5*(W+1)/S0.risers.length)),n.add(p4(r));const u=vs.find(q=>q.id==="miguel-inner");for(let q=1;q<u.pts.length;q++){const[W,C]=u.pts[q-1],[F,V]=u.pts[q],$=i0([W,C],[F-W,V-C]);m($,-.07,Math.hypot(F-W,V-C)+.07,-1.15,1.15,b0+5e-4*q)}const b=(q,W)=>{const[C,F]=pt(to,-.35,q);if(W)return[C,b0+.002,F];const $=(-1.5-ve(bo,C,F)[1])/(to.ax*bo.cx+to.az*bo.cz);return[C+to.ax*$,b0,F+to.az*$]};h.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),Ih.draw(h);const x=new d0(h.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const S=u6(r);S.signs.push(...r5),n.add(S.group),n.add(Uu(r)),n.add(Yf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=M6(r);n.add(k.group);const z=_4(r,S);n.add(z.group),await s();const w=[...k.obstacles,...z.obstacles],y=(q,W)=>{if(dp(q,W))return!1;const C=cf(q,W);if(C!==void 0)return C;const[F,V]=ve(Me,q,W);if(F>=eo.a1-.34&&F<=zo.a1&&Math.abs(V)<zo.hw)return!1;const $=F>us-.55?1.15:h0;let N=F>=-1.38&&F<eo.a1-.34&&Math.abs(V)<$-.22;if(Bi(F,V,.22)&&(N=!0),F>=0&&F<eo.a1&&Math.abs(V)<h0&&!N)return!1;for(const Et of vs){const ae=Mn(Et,q,W);ae.d<=Et.hw-.05&&ae.s>=Et.walk[0]&&ae.s<=Et.walk[1]&&(N=!0)}if(!N)for(const Et of Ho)ss(Et,q,W,-.22)&&(N=!0);!N&&q>x0.x0+.25&&q<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(N=cc(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),uu(q,W)&&(N=!0);const[H,J]=ve(nr,q,W);H>=-.56&&H<ca-.22&&Math.abs(J)<.31&&(N=!0);const[dt,mt]=ve(xs,q,W);if(dt>=0&&dt<S0.end&&(mt<-.6||mt>S0.across[1])&&Math.abs(mt)<1.4||dt>2.4&&dt<3.7&&Math.abs(mt)>.61&&Math.abs(mt)<1.4||(N=K3(q,W)||Z5(q,W)||o2(q,W)||(o5(q,W)??N),L3(q,W)||!N&&!D3(q,W))||q<-181&&W>9&&W<25.3&&(B0(q,W,w2)||ws(q,W,w2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(B0(q,W,Zi)||ws(q,W,Zi)<.22))return!1;const[Dt,Tt]=ve(to,q,W);if(Dt>cs-1.39&&Dt<cs-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Dt>-.78&&Dt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=ve(qe,q,W);if(lp(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ot,he]=ve(uo,q,W);if(Math.abs(Ot-is+.15)<.36&&Math.abs(he)>.9&&Math.abs(he)<F0+.3||Ot>Ps-.48&&Ot<Ps+.15&&Math.abs(he)>1.14&&Math.abs(he)<1.94||mf(q,W,.38)||uf(q,W,.38)||$2(q,W))return!1;for(const Et of w)if(Math.hypot(q-Et.x,W-Et.z)<Et.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=N4(r,S,e.foliageDensity,(q,W,C)=>Ji(q,W,C),z.balls);n.add(P.group);const A=Qf(P.group,r,e.foliageDensity);for(const q of P.obstacles)w.push(q);await s();const G=[];for(const q of S.lanterns.filter(W=>W.hanging)){const W=new v3(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),G.push(W)}const j=[];{const[q,W]=pt(Me,us/2,0);j.push([q,W,Me.ax,Me.az,us/2,h0,wn,2.4]);const[C,F]=pt(uo,(is+Ps)/2,0),[V,$]=pt(to,cs/2,0);j.push([V,$,to.ax,to.az,cs/2,1.27,qs,1.5]),j.push([C,F,uo.ax,uo.az,(is-Ps)/2,F0,qs,2.2])}n1("covered passages",j.length,m0.uCoverA.value.length),j.forEach((q,W)=>{m0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),m0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const I=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=eo.a0,W=zo.a1,[C,F]=pt(Me,(q+W)/2,0);I.push({cx:C,cz:F,ax:Me.ax,az:Me.az,halfLen:(W-q)/2,halfWidth:eo.hw+.2,height:3.6,density:.18})}n1("shaft air boxes",I.length,ao.air);const _=(q,W)=>{for(const C of j){const F=q-C[0],V=W-C[1],$=F*C[2]+V*C[3],N=-F*C[3]+V*C[2];if(Math.abs($)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs($))/2)}return 0},E=(q,W)=>{for(const V of Rh.mats){const $=q-V.x,N=W-V.z,H=Math.cos(V.angle),J=Math.sin(V.angle);if(Math.abs(H*$+J*N)<V.along&&Math.abs(-J*$+H*N)<V.across)return"pebble"}const[C,F]=ve(Me,q,W);if(Bi(C,F)&&Math.abs(F)>h0)return"tile";if(C>0&&C<1.65&&F>.12&&F<h0)return"rubber";for(const V of Ho)if(ss(V,q,W)&&V.kind===2)return"glaze";if(o2(q,W)&&uh(q,W)[0]>=.15)return"tile";if(cc(q,W)||W>85&&q>-139)return"deck";for(const V of vs)if(Mn(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=P6([{f:Me,a0:.2,a1:us,c0:-h0+.05,c1:h0-.05,y0:He+.1,y1:wn-.1,n:1400},{f:Me,a0:us,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:Ui[0],z:Ui[1],kind:"pool"},{x:$i[0],z:$i[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:S,walkable:y,slide:$2,groundY:Ml,surfaceAt:E,coverAt:_,airs:I,lights:G,emitters:R,motes:T}}const I6=2.1,U2=3.8,_6=.75;class G6{constructor(o){Pe(this,"x",0);Pe(this,"z",0);Pe(this,"yaw",0);Pe(this,"pitch",0);Pe(this,"eye",1.62);Pe(this,"y",0);Pe(this,"vx",0);Pe(this,"vz",0);Pe(this,"phase",0);Pe(this,"crouchT",0);Pe(this,"yawVel",0);Pe(this,"dip",0);Pe(this,"lastGround",0);Pe(this,"onStep",null);Pe(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,w,y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?_6:e.run?U2:I6,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),h=Math.cos(this.yaw),m=Math.sin(this.yaw);let g=a*e.move.y+h*e.move.x,v=f*e.move.y+m*e.move.x;const l=Math.hypot(g,v);l>1&&(g/=l,v/=l);const c=g*s,d=v*s,p=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*p),this.vz+=(d-this.vz)*Math.min(1,o*p);const i=this.x,u=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,G=this.vz*o/b,j=this.x+A,I=this.z+G;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(w=(z=this.env).slide)==null?void 0:w.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-i,this.z-u);this.speed=o>0?x/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/U2),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),h=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),m=Math.sin(n*1.6)*.004*s,g=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+g*h,this.y+r+f+m-this.dip*s,this.z+v*h),o.rotation.order="YXZ";const l=Ne.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function O2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let f=0,h=0,m=0;for(let g=0;g<n;g++){const v=Math.random()*2-1;e?(f=.99765*f+v*.099,h=.963*h+v*.2965,m=.57*m+v*1.0526,a[g]=(f+h+m+v*.1848)*.18):a[g]=v}}return r}function E6(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),f=Math.floor(e*n*.25),h=.96+.08*Math.random(),m=.038+.023*Math.random();function g(b,x,S){const k=Math.floor(b*n),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[w,y,P]of z){const A=Math.random()*Math.PI*2,G=2*Math.PI*w*h/n,j=Math.exp(-1/(n*y)),I=2*j*Math.cos(G);let _=x*P*Math.sin(A-G)/j,E=x*P*Math.sin(A);const T=Math.min(s.length,k+8*y*n);for(let R=k;R<T;R++){s[R]+=E*Math.min(1,(R-k)/(.001*n));const q=I*E-j*j*_;_=E,E=q}}}g(0,1,!0),g(m,.48+.15*Math.random(),!1);let v=0;const l=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),d=Math.exp(-1/(n*.018)),p=Math.round((m-.012)*n);let i=.16,u=.092;for(let b=0;b<s.length;b++)v+=l*(a[f+b]-v),s[b]+=v*i*Math.min(1,b/(.0015*n)),i*=c,b>=p&&(s[b]+=v*u*(b-p)/(.018*n),u*=d);return r}function H2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let f=0;f<n;f++){const h=f/t.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-h/o,3)*.5}for(const f of e){const h=Math.floor((f+s*.0031)*t.sampleRate);h<n&&(a[h]+=.6*(1-f/o))}}return r}class T6{constructor(o){Pe(this,"ctx",null);Pe(this,"master");Pe(this,"dry");Pe(this,"wetIn");Pe(this,"wetOut");Pe(this,"passageSend");Pe(this,"courtSend");Pe(this,"noise");Pe(this,"pink");Pe(this,"tiles",[]);Pe(this,"lastTile",0);Pe(this,"cicadas",[]);Pe(this,"pools");Pe(this,"poolGain");Pe(this,"poolPanner");Pe(this,"outside");Pe(this,"nextSong",0);Pe(this,"nextVoice",0);Pe(this,"birds");Pe(this,"whistle");Pe(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=O2(e,3),this.pink=O2(e,6,!0),this.tiles=Array.from({length:6},(f,h)=>E6(e,this.noise,h));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=H2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=H2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/n;const h=o.createGain();h.gain.value=.022,f.connect(h).connect(a.gain);const m=o.createGain();m.gain.value=420,f.connect(m).connect(s.frequency),f.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=e.createGain();f.gain.value=0;const h=e.createOscillator();h.type="square",h.frequency.value=55+Math.random()*60;const m=e.createGain();m.gain.value=.5,h.connect(m).connect(f.gain),h.start();const g=e.createGain();g.gain.value=0;const v=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(f).connect(g).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g,p:v,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(v=>{const l=Math.hypot(o-v.x,e-v.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const h=.91+Math.random()*.18;let m=n.currentTime+.04;const g=(v,l,c,d,p)=>{const i=n.createOscillator();i.setPeriodicWave(this.whistle);const u=v*(.9+Math.random()*.2);i.frequency.setValueAtTime(l*h,m),i.frequency.exponentialRampToValueAtTime(c*h,m+u*.32),i.frequency.exponentialRampToValueAtTime(d*h,m+u*.86),i.frequency.exponentialRampToValueAtTime(d*h*.92,m+u);const b=n.createGain();b.gain.setValueAtTime(0,m);const x=p*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,m+.012),b.gain.exponentialRampToValueAtTime(x*.65,m+u*.62),b.gain.linearRampToValueAtTime(0,m+u),i.connect(b).connect(f),i.start(m),i.stop(m+u),m+=u+.008+Math.random()*.014};if(!r)g(.19,1740,2310,2100,.021),g(.1,2040,1790,1590,.016),m+=.08+Math.random()*.12,g(.13,1470,1690,2590,.019),Math.random()<.7&&g(.15,2610,2490,1780,.014);else{g(.095,2980,3550,2460,.012),m+=.1;const v=3+Math.floor(Math.random()*4);for(let l=0;l<v;l++){const c=3420-l*95;g(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=m+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),f=r.createGain(),h=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,f.gain.value=.54*h,a.connect(f).connect(this.dry),f.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const m=r.createBiquadFilter(),g=r.createBiquadFilter();let v=.06;switch(o){case"glaze":m.type="bandpass",m.frequency.value=3200,m.Q.value=1.5,v=.09;break;case"pebble":m.type="bandpass",m.frequency.value=2200,m.Q.value=.6,v=.12;break;case"rubber":m.type="lowpass",m.frequency.value=320,m.Q.value=.7,v=.08;break;case"deck":m.type="bandpass",m.frequency.value=1500,m.Q.value=1,v=.05;break;default:m.type="bandpass",m.frequency.value=2400,m.Q.value=1.1,v=.06}if(g.type="peaking",g.frequency.value=350,g.gain.value=8,f.gain.setValueAtTime(0,s),f.gain.linearRampToValueAtTime(.32*h,s+.004),f.gain.exponentialRampToValueAtTime(.001,s+v),a.playbackRate.value=.94+Math.random()*.12,a.connect(m).connect(g).connect(f),f.connect(this.dry),f.connect(this.wetIn),a.start(s,Math.random()*2,v+.02),o==="pebble")for(let l=1;l<3;l++){const c=r.createBufferSource();c.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,s+l*.025),d.gain.linearRampToValueAtTime(.12*h,s+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),c.connect(m),c.connect(d).connect(this.dry),c.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const f=this.ctx,h=f.listener,m=f.currentTime;h.positionX&&(h.positionX.setTargetAtTime(o,m,.05),h.positionY.setTargetAtTime(e,m,.05),h.positionZ.setTargetAtTime(n,m,.05),h.forwardX.setTargetAtTime(Math.sin(r),m,.05),h.forwardY.value=0,h.forwardZ.setTargetAtTime(-Math.cos(r),m,.05),h.upX.value=0,h.upY.value=1,h.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,m,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),m,.3),this.cicadas.forEach((l,c)=>{const d=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),m,.5)});let g=1/0,v;for(const l of this.pools){const c=Math.hypot(o-l.x,n-l.z);c<g&&(g=c,v=l)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-g/14),m,.4),this.outside.gain.setTargetAtTime(1-s*.59,m,.32),this.enabled&&m>=this.nextSong&&this.song(o,n)}}const gd=i0([-100.46,74.56],[45.08,-26.42]),Tn=(t,o)=>pt(gd,t,o),n8=(t,o)=>ve(gd,t,o),j6={x0:-125,x1:-46,z0:38,z1:154};function Ra(t,o,e,n,r,s,a){const[f,h]=Tn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:f,z:h,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const vd=[Ra("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ra("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ra("E2B","Eva · bench",2727,38.4,0,235,-20),Ra("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ra("E2D","Eva · paving",2732,18.8,0,218,-45),Ra("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[jr,Y2]=K2.find(t=>t.id==="jorge").points,q6=i0([jr[0],jr[1]],[Y2[0]-jr[0],Y2[1]-jr[1]]),T1=(t,o)=>pt(q6,t,o),D6={x0:-140,x1:-15,z0:100,z1:198};function Ca(t,o,e,n,r,s,a,f){const[h,m]=T1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:m,yaw:s,pitch:a,fov:62,note:f}}const wd=[Ca("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ca("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ca("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ca("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ca("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ca("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],W6=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),L6=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],R6={x0:-130,x1:49,z0:90,z1:245},xd=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...L6,...W6],kc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:At(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function C6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?kc[0]:kc.find(e=>e.id===o)??null}function b1(t,o,e,n,r,s,a=s+.3){const f=i0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:f,strip:s,mouth:a,length:ve(f,...n)[0],cross:ve(f,...r)[0]}}const bd=[b1("elena",Tn(-24.5,0),"eva",Tn(-13,0),Tn(-16.9,0),.5),b1("elena",Tn(56,0),"eva",Tn(47,0),Tn(51.4,0),.36),b1("eva",Tn(0,76),"jorge",T1(93.415,-2),[-60.1,142.8],.34),b1("jorge",T1(39,0),"coast",T1(39,6),T1(39,2.4),4),b1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],X2=.7,N6=.4;function F6(t,o,e){return bd.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=ve(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+X2:r>=n.cross-X2&&r<=n.length})}function V6(t,o,e){for(const n of bd){if(t!==n.a&&t!==n.b)continue;const[r,s]=ve(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<N6)continue;const f=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,f),back:pt(n.frame,n.cross-a*.8,f)}}return null}const[qr,Dr]=Yd.points,Wr=i0([(qr[0]+Dr[0])/2,(qr[1]+Dr[1])/2],[Dr[1]-qr[1],qr[0]-Dr[0]]);function B6(t,o,e,n){if(t!=="coast")return null;const[r,s]=ve(Wr,o,e),a=Math.sin(n)*Wr.ax-Math.cos(n)*Wr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(Wr,-Math.sign(r)*1.1,0)}const C0=t=>document.getElementById(t);function y1(t,o){C0("loader-bar").style.width=Math.round(t*100)+"%",C0("loader-text").textContent=o}function sl(t){const o=C0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",C0("loader").hidden=!0}const $6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function U6(t,o){if(ss(Ho[1],t,o)||ss(Ho[2],t,o))return"Calle Elena · covered walkway";if(ss(Ho[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(B0(t,o,t1)||B0(t,o,e1))return"Main car park · provisional";if(t>-92&&O1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of vs){const s=Mn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const js={elena:{views:[...ul,...kc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:vd,bounds:j6,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:wd,bounds:D6,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:xd,bounds:R6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function O6(){var Oe;S3(),P3();const t=m5(),o=(Oe=t.cam)==null?void 0:Oe.toUpperCase();let e=["eva","jorge","coast"].find(Pt=>js[Pt].views.some(Xt=>Xt.id===o))??"elena";const n=()=>js[e].views[0];tp();{const Pt=new URLSearchParams(location.search);Pt.get("el")&&(Ya.el=Number(Pt.get("el"))),Pt.get("az")&&(Ya.az=Number(Pt.get("az")))}g1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=C0("view"),s=new v2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:g1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=v2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new W5(r,()=>s.value)}catch(Pt){sl("WebGL 2 is required. "+Pt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){sl("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const f=a.renderer,h=new ll,m=new w3(62,16/9,.05,400);h.add(m),y1(.05,"Lighting the sky");const g=new B5(f);h.add(g.dome);const v=new x3(16777215,1);v.castShadow=!0,h.add(v,v.target),a.sun=v;const l=new b3(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),m.add(l,l.target);let c=n().shafts??1,d=n().warm??0;const p={x0:-203,x1:-137,z0:-4,z1:47};let i=!1,u=0;a.viewEV=n().ev??0;let b=n2(s.value.time);const x=()=>js[e].bounds??(i?p:[void 0,R3,C3][u]),S=()=>{ep(v,b.dir,Rn[s.value.quality].shadowSize,x()),f.shadowMap.needsUpdate=!0},k=()=>u>0&&s.value.time==="golden"?.85:d,z=()=>{m0.uSkyWarm.value=k(),b=n2(s.value.time),v.color.copy(b.colour),v.intensity=m0.uSunIntensity.value,a.sunColor.copy(b.colour).multiplyScalar(m0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,S(),g.refreshEnvironment(h);const Pt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),Xt=m0.uSunIntensity.value*Math.pow(Pt,.6)*.42*(1+.9*m0.uSkyWarm.value);m0.uGroundBounce.value.setRGB(b.colour.r*.4*Xt,b.colour.g*.26*Xt,b.colour.b*.17*Xt)},w=Rn[s.value.quality];a.setQuality(w);const y=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[Pt,Xt]=P();a.fit(Pt,Xt,t.w?1:y()),m.aspect=Pt/Xt,m.fov=Pt<Xt?78:62,m.updateProjectionMatrix()};A(),z(),y1(.15,"Building "+js[e].name),await $6();const j={elena:async()=>{var Ge;const Pt=op().catch(me=>(console.warn("Miguel banana unavailable",me),null)),Xt=await A6(h,(me,de)=>y1(.15+.7*me,de),Rn[s.value.quality]),ze=await Pt;return ze&&((Ge=Xt.group.getObjectByName("W1"))==null||Ge.add(ze)),Xt},eva:async()=>(await j1(async()=>{const{buildEva:Pt}=await import("./index-CYGT-tU2.js");return{buildEva:Pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(h),jorge:async()=>(await j1(async()=>{const{buildJorge:Pt}=await import("./index-DOMPfC43.js");return{buildJorge:Pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(h),coast:async()=>(await j1(async()=>{const{buildCoast:Pt}=await import("./index-BM4b8O1x.js");return{buildCoast:Pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(h)},I={},_=async Pt=>{const Xt=I[Pt];if(Xt)return Xt;const ze=await j[Pt](),Ge=ze.walkable;return ze.walkable=(me,de)=>Ge(me,de)||F6(Pt,me,de),I[Pt]=ze};let E=await _(e);a.setAirBoxes(E.airs),f.shadowMap.needsUpdate=!0;const T=new G6({walkable:(Pt,Xt)=>E.walkable(Pt,Xt),groundY:(Pt,Xt)=>E.groundY(Pt,Xt),slide:(Pt,Xt)=>{var ze;return(ze=E.slide)==null?void 0:ze.call(E,Pt,Xt)}});function R(Pt=!1){var a0;const Xt=e==="elena"&&(u>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),ze=u===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,Ge=Xt?ze?2:1:0,me=i?3:0,de=e==="elena"&&!Xt&&T.x>-195-me&&T.x<-143+me&&T.z>1-me&&T.z<37+me;(Ge!==u||de!==i)&&(i=de,u=Ge,m0.uSkyWarm.value!==k()?z():S()),(a0=E.sections)!=null&&a0.update(T.x,T.z,Pt)&&(f.shadowMap.needsUpdate=!0)}const q=new T6(E.emitters);q.setEnabled(s.value.sound);let W=js[e].bounds?js[e].views.find(Pt=>Pt.id===o):u5(t.cam)??C6(t.cam)??null;const C=(Pt,Xt=!0)=>{T.teleport(Pt.x,Pt.z,Pt.yaw,Pt.pitch,Pt.y),R(!0);const ze=Pt.time??"golden";Xt&&(a.viewEV=Pt.ev??0);const Ge=Pt.sunEl??NaN,me=Pt.sunAz??NaN;Xt&&(d=Pt.warm??0);const de=Xt?k():m0.uSkyWarm.value,a0=!(Object.is(Fn.el,Ge)&&Object.is(Fn.az,me))||de!==m0.uSkyWarm.value;if(m0.uSkyWarm.value=de,Xt&&(c=Pt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Fn.el=Ge,Fn.az=me),Xt&&(!t.time&&s.value.time!==ze||a0)){t.time||(s.value.time=ze),z();const r0=document.getElementById("s-time");r0&&(r0.value=ze)}if(a.glareWorld=null,a.glareAmt=0,Xt&&Pt.glare){T.apply(m,0,0),m.updateMatrixWorld();const y0=new at(Pt.glare[0]*2-1,Pt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();a.glareWorld=m.position.clone().addScaledVector(y0,11),a.glareAmt=Pt.glare[2]}const s0=C0("compare");s0.src="photos-ref/"+Pt.photo+".jpg"},F=W??n();C(F,!!W);const V=A3(location.search),$=!!V&&E.walkable(V[0],V[1]);$&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const Pt of document.querySelectorAll(".to-base")){const Xt=()=>{Pt.href=Ul(T,(W==null?void 0:W.id)??null)};for(const ze of["pointerdown","contextmenu","focus","click"])Pt.addEventListener(ze,Xt)}T.apply(m,0,0),y1(.92,"Compiling shaders"),await f.compileAsync(h,m),y1(1,"Ready"),C0("loader").hidden=!0;let N=t.autostart||!t.hud?"play":"title",J=!!W&&(!t.hud||t.autostart)&&!t.hud;const dt=new Set,mt={move:new R0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Dt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ot=!1,he=0,Et=0;const ae=.0022,xe=C0("hud"),ee=C0("panel"),Ut=C0("title"),Ae=Pt=>{const Xt=C0("toast");Xt.textContent=Pt,Xt.classList.add("show"),clearTimeout(Ae.h),Ae.h=window.setTimeout(()=>Xt.classList.remove("show"),1800)};let ce;const Kt=Pt=>{N=Pt,ce==null||ce.setEnabled(Pt==="play"&&t.hud),Ut.hidden=Pt!=="title",xe.hidden=Pt==="title"||!t.hud,ee.hidden=Pt!=="pause",Pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Kt(N);const _e=new URLSearchParams(location.search);if(t.hud&&_e.get("coverageView")==="1"){const Pt=_e.has("pose")?"pose":o||F.id,Xt=$?V:[F.x,F.z],Ge=Math.hypot(T.x-Xt[0],T.z-Xt[1])>.05||(_e.has("pose")?!$:!!o&&!W),me=document.createElement("button");me.id="coverage-replay",me.textContent=`${Ge?"Fallback":"Replay"} · ${Pt.slice(0,24)} → ${$?"pose":F.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,me.onclick=()=>me.remove(),xe.append(me)}V&&!$&&Ae("You can't stand at that spot in Afterlight yet");const De=()=>{N==="play"&&s.value.sound&&q.start()};window.addEventListener("click",De),window.addEventListener("pointerdown",De),window.addEventListener("touchend",De,{passive:!0});const Xe=()=>{if(!(g1||!t.hud))try{const Pt=r.requestPointerLock();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}};C0("explore").addEventListener("click",()=>{J=!1,Kt("play"),Xe()});const te=()=>Kt("pause");C0("title-gear").addEventListener("click",te),C0("btn-pause").addEventListener("click",te),C0("panel-close").addEventListener("click",()=>Kt(Ut.hidden||N!=="title"?"play":"title")),C0("btn-resume").addEventListener("click",()=>{Kt("play"),Xe()}),C0("btn-restart").addEventListener("click",()=>{C(n()),Kt("play"),Xe(),Ae(js[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!g1&&!(ce!=null&&ce.isBusy())&&Kt("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&Xe()}),window.addEventListener("keydown",Pt=>{var Xt,ze;N==="map"||ce!=null&&ce.isBusy()||(Pt.repeat||De(),dt.add(Pt.code),Pt.code==="Escape"&&(N==="pause"?(Kt("play"),Xe()):N==="play"&&Kt("pause")),N==="play"&&(Pt.code==="KeyF"&&!Pt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ae(s.value.flashlight?"Torch on":"Torch off")),Pt.code==="KeyF"&&Pt.shiftKey&&((ze=(Xt=document.documentElement).requestFullscreen)==null||ze.call(Xt)),Pt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ae(s.value.bounce?"Bounced light on":"Bounced light off")),Pt.code==="KeyC"&&(Dt=!Dt),Pt.code==="KeyP"&&oe()))}),window.addEventListener("keyup",Pt=>dt.delete(Pt.code)),window.addEventListener("blur",()=>dt.clear()),document.addEventListener("mousemove",Pt=>{N==="play"&&(document.pointerLockElement===r?(mt.lookDX+=Pt.movementX*ae,mt.lookDY+=Pt.movementY*ae):Ot&&(mt.lookDX+=(Pt.clientX-he)*ae*1.4,mt.lookDY+=(Pt.clientY-Et)*ae*1.4,he=Pt.clientX,Et=Pt.clientY))}),r.addEventListener("mousedown",Pt=>{Ot=!0,he=Pt.clientX,Et=Pt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const $t=C0("stick"),et=$t.querySelector("i");$t.addEventListener("touchstart",Pt=>{const Xt=Pt.changedTouches[0],ze=$t.getBoundingClientRect();Ct.id=Xt.identifier,Ct.cx=ze.left+ze.width/2,Ct.cy=ze.top+ze.height/2,Ct.x=(Xt.clientX-Ct.cx)/(ze.width/2),Ct.y=(Xt.clientY-Ct.cy)/(ze.height/2),Pt.preventDefault()},{passive:!1});const kt=Pt=>{for(const Xt of Array.from(Pt.changedTouches))if(Xt.identifier===Ct.id){const ze=$t.getBoundingClientRect();let Ge=(Xt.clientX-Ct.cx)/(ze.width/2),me=(Xt.clientY-Ct.cy)/(ze.height/2);const de=Math.hypot(Ge,me);de>1&&(Ge/=de,me/=de),Ct.x=Ge,Ct.y=me,et.style.transform="translate("+Ge*34+"px,"+me*34+"px)"}else Xt.identifier===jt.id&&(mt.lookDX+=(Xt.clientX-jt.x)*.0048,mt.lookDY+=(Xt.clientY-jt.y)*.0048,jt.x=Xt.clientX,jt.y=Xt.clientY);Pt.preventDefault()},ut=Pt=>{for(const Xt of Array.from(Pt.changedTouches))Xt.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,et.style.transform=""),Xt.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",Pt=>{if(N!=="play")return;const Xt=Pt.changedTouches[0];jt.id<0&&(jt.id=Xt.identifier,jt.x=Xt.clientX,jt.y=Xt.clientY),Pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",kt,{passive:!1}),window.addEventListener("touchend",ut),window.addEventListener("touchcancel",ut),C0("btn-crouch").addEventListener("click",()=>Dt=!Dt),C0("btn-run").addEventListener("click",()=>{Tt=!Tt,C0("btn-run").classList.toggle("on",Tt)}),C0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const It=[["exposure",Pt=>(Pt>=0?"+":"")+Pt.toFixed(1)+" EV"],["bodycam",Pt=>Math.round(Pt*100)+"%"],["motion",Pt=>Math.round(Pt*100)+"%"],["sharpness",Pt=>Math.round(Pt*100)+"%"]];for(const[Pt,Xt]of It){const ze=C0("s-"+Pt),Ge=C0("o-"+Pt);ze.value=String(s.value[Pt]),Ge.textContent=Xt(Number(ze.value)),ze.addEventListener("input",()=>{s.set(Pt,Number(ze.value)),Ge.textContent=Xt(Number(ze.value))})}const Nt=C0("s-quality"),Lt=()=>Nt.querySelectorAll("button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.q===s.value.quality));Lt(),Nt.querySelectorAll("button").forEach(Pt=>Pt.addEventListener("click",()=>{const Xt=Pt.dataset.q;s.set("quality",Xt),a.setQuality(Rn[Xt]),A(),z(),Lt(),Ae(Rn[Xt].label)}));const Ft=C0("s-time");Ft.value=s.value.time,Ft.addEventListener("change",()=>{s.set("time",Ft.value),z()});const ne=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[Pt,Xt]of ne){const ze=C0(Pt);ze.checked=!!s.value[Xt],ze.addEventListener("change",()=>s.set(Xt,ze.checked))}s.on((Pt,Xt)=>{for(const[ze,Ge]of ne)Ge===Xt&&(C0(ze).checked=!!Pt[Ge]);Xt==="sound"&&(q.setEnabled(Pt.sound),Pt.sound&&q.start())});const Jt=C0("photo-views");for(const Pt of[...ul,...kc,...xd,...wd,...vd]){const Xt=document.createElement("button");Xt.innerHTML="<b>"+Pt.id+"</b>"+Pt.label,Xt.title=Pt.note+" ("+Pt.photo+")",Xt.addEventListener("click",()=>{Kt("play"),Xe();const ze=Object.keys(js).find(Ge=>js[Ge].views.includes(Pt));ze===e?C(Pt):Ke(ze,()=>C(Pt))}),Jt.appendChild(Xt)}const re=C0("t-compare");re.addEventListener("change",()=>C0("compare").hidden=!re.checked);const oe=()=>{a.render(h,m,{time:performance.now()/1e3,dt:1/60});const Pt=r.toDataURL("image/jpeg",.92),Xt=document.createElement("a"),ze=new Date,Ge=me=>String(me).padStart(2,"0");Xt.download="villacana-"+ze.getFullYear()+"-"+Ge(ze.getMonth()+1)+"-"+Ge(ze.getDate())+"T"+Ge(ze.getHours())+"-"+Ge(ze.getMinutes())+"-"+Ge(ze.getSeconds())+".jpg",Xt.href=Pt,Xt.click(),Ae("Still saved")};C0("btn-save").addEventListener("click",oe);const pe=()=>{dt.clear(),Ot=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=mt.lookDX=mt.lookDY=0,et.style.transform=""},ue=t.hud&&G3(()=>{if(we||ce!=null&&ce.isBusy()||N!=="play"&&N!=="pause")return;const Pt=N;if(pe(),T.speed){const{x:Xt,y:ze,z:Ge,yaw:me,pitch:de}=T;T.teleport(Xt,Ge,0,0),Object.assign(T,{y:ze,yaw:me,pitch:de,speed:0})}return Kt("map"),()=>Kt(Pt)});t.hud&&(ce=z3({source:"afterlight",scene:h,camera:m,canvas:r,ignoreObject:g.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(I3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Ul(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:pe,draw:()=>a.render(h,m,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Pt=>{Pt&&document.pointerLockElement&&document.exitPointerLock()}}),ce.setEnabled(N==="play")),window.addEventListener("resize",A);const Be=C0("veil");let we=!1,Qt=0;const Le=Pt=>new Promise(Xt=>setTimeout(Xt,Pt)),e0=async(Pt,Xt)=>{if(!we){we=!0,Qt=performance.now(),Be.textContent=Pt,Be.classList.add("on");try{await Le(200),await Xt()}finally{we=!1,Be.classList.remove("on")}}},Ke=(Pt,Xt,ze)=>e0(I[Pt]?"":"Opening "+js[Pt].name,async()=>{let Ge;try{const me=!I[Pt];Ge=await _(Pt),me&&q.add(Ge.emitters)}catch(me){console.warn("Could not open "+Pt,me),ze==null||ze(),Ae("Could not open "+js[Pt].name+". Check your connection");return}h.remove(E.group),h.add(Ge.group),E=Ge,e=Pt,W=n(),i=!1,u=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(E.airs),z(),Xt(),R(!0),T.apply(m,0,0),await f.compileAsync(h,m),f.shadowMap.needsUpdate=!0}),v0=(Pt,Xt)=>T.teleport(Pt,Xt,T.yaw*180/Math.PI,T.pitch*180/Math.PI),se=()=>{if(we)return;const Pt=V6(e,T.x,T.z);if(Pt){Ke(Pt.to,()=>v0(...Pt.spot),()=>v0(...Pt.back));return}const Xt=B6(e,T.x,T.z,T.yaw);Xt&&e0("",()=>v0(...Xt))};let be=performance.now(),Ee=0,ke=0,Re=0,Ie=0,Te="",We=0;const Je={camera:m,pipeline:a,scene:h,store:s,player:T,frames:0,fps:0,openPanel:te,goHero:C,updateSections:R,get world(){return E},get region(){return e},get moving(){return we},builds:()=>I};window.__pilot=Je;const Ce=Pt=>{const Xt=Math.min(.1,(Pt-be)/1e3);if(be=Pt,N==="map"||we&&Be.classList.contains("on")&&Pt-Qt>200){requestAnimationFrame(Ce);return}const ze=Pt/1e3;m0.uTime.value=ze;const Ge=s.value;if(m0.uBounce.value+=((Ge.bounce?1:0)-m0.uBounce.value)*Math.min(1,Xt*6),l.intensity=Ge.flashlight?14:0,we)T.speed=0;else if(N==="play"&&!J){const me=de=>dt.has(de)?1:0;mt.move.set(me("KeyD")-me("KeyA")+Ct.x,me("KeyW")+me("ArrowUp")-me("KeyS")-me("ArrowDown")-Ct.y),mt.lookDX+=(me("ArrowRight")-me("ArrowLeft"))*Xt*1.8,mt.run=dt.has("ShiftLeft")||dt.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,mt.crouch=Dt,T.update(Xt,mt,Ge.motion),se()}else N==="title"&&(mt.lookDX=Math.sin(ze*.15)*6e-4,mt.lookDY=0,mt.move.set(0,0),T.update(Xt,mt,Ge.motion));if(mt.lookDX=0,mt.lookDY=0,T.apply(m,J?0:Ge.motion,ze),R(),g.follow(m),q.update(m.position.x,m.position.y,m.position.z,T.yaw,E.coverAt(T.x,T.z),ze),ue&&ue(Ge.coverage===!0&&N!=="title",T.x,T.z),N==="play"&&t.hud){const me=js[e].place??U6(T.x,T.z);me!==Te&&(Te=me,We=ze,C0("place").textContent=me),C0("place").style.opacity=ze-We<3.5?"1":"0"}E.motes.group.visible=Ge.shafts,E.motes.bind(v,a.height/(2*Math.tan(m.fov*Math.PI/360))),a.render(h,m,{time:ze,dt:Xt}),Ee++,Ie++,Re+=Xt,Re>1&&(ke=Ie/Re,Ie=0,Re=0),Je.frames=Ee,Je.fps=Math.round(ke),requestAnimationFrame(Ce)};T.onStep=Pt=>q.step(E.surfaceAt(T.x,T.z),Pt,mt.crouch),requestAnimationFrame(Ce)}O6().catch(t=>sl(String(t&&t.message?t.message:t)));export{Fe as M,gd as a,P6 as b,q6 as c,T1 as d,kh as e,b6 as f,m6 as g,n8 as l,Yt as m,Ec as p,Zt as r,N0 as x};
